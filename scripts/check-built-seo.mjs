import fs from "node:fs";
import path from "node:path";

const appDir = path.resolve(".next/server/app");
const sitemapPath = path.join(appDir, "sitemap.xml.body");
const failures = [];

if (!fs.existsSync(sitemapPath)) {
  throw new Error("Built sitemap is missing. Run next build before the SEO output check.");
}

const sitemapXml = fs.readFileSync(sitemapPath, "utf8");
const locations = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const maps = locations(sitemapXml).map((url) => new URL(url));
if (!sitemapXml.includes("<sitemapindex") || maps.length !== 4 || new Set(maps.map((map) => map.pathname)).size !== 4) {
  throw new Error("Expected four distinct child sitemaps.");
}
const urls = maps.flatMap((map) => {
  if (map.origin !== maps[0].origin || !/^\/sitemap-(tools|learning|equivalents|percentages)\.xml$/.test(map.pathname)) {
    throw new Error(`Unexpected sitemap reference ${map.href}`);
  }
  const body = fs.readFileSync(path.join(appDir, map.pathname.slice(1) + ".body"), "utf8");
  const entries = locations(body);
  if (!body.includes("<urlset") || !entries.length || entries.some((url) => new URL(url).origin !== map.origin)) {
    throw new Error(`Invalid child sitemap ${map.pathname}`);
  }
  return entries;
});
const fractionCandidates = JSON.parse(fs.readFileSync(path.resolve("data/fraction-page-candidates.json"), "utf8"));
const indexableFractionCount = fractionCandidates.filter((candidate) => candidate.priority !== "C").length;
if (!urls.length || new Set(urls).size !== urls.length) throw new Error("Sitemap is empty or contains duplicate URLs.");
const origin = new URL(urls[0]).origin;
const links = new Map();
const titles = new Map();
const descriptions = new Map();
const indexedContent = [];

function htmlPathFor(pathname) {
  return pathname === "/" ? path.join(appDir, "index.html") : path.join(appDir, `${pathname.slice(1)}.html`);
}

function decodeEntities(value) {
  return value.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#x27;", "'");
}

function recordUnique(map, value, route, label) {
  if (!value) return;
  const previous = map.get(value);
  if (previous) failures.push(`${route}: duplicate ${label} also used by ${previous}`);
  else map.set(value, route);
}

function routeForHtml(filePath) {
  const relative = path.relative(appDir, filePath).replaceAll("\\", "/").replace(/\.html$/, "");
  return relative === "index" ? "/" : `/${relative}`;
}

function collectHtml(directory) {
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...collectHtml(fullPath));
    else if (entry.name.endsWith(".html")) files.push(fullPath);
  }
  return files;
}

function plainText(html) {
  return decodeEntities(html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}

function shingles(text, size = 5) {
  const words = text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
  const result = new Set();
  for (let index = 0; index <= words.length - size; index += 1) result.add(words.slice(index, index + size).join(" "));
  return result;
}

function jaccard(left, right) {
  let intersection = 0;
  for (const item of left) if (right.has(item)) intersection += 1;
  return intersection / Math.max(1, left.size + right.size - intersection);
}

for (const url of urls) {
  const parsedUrl = new URL(url);
  const route = parsedUrl.pathname;
  if (parsedUrl.origin !== origin || parsedUrl.search || parsedUrl.hash) failures.push(`${url}: invalid sitemap target`);
  const filePath = htmlPathFor(route);
  if (!fs.existsSync(filePath)) {
    failures.push(`${route}: sitemap URL has no generated HTML at ${path.relative(process.cwd(), filePath)}`);
    continue;
  }

  const html = fs.readFileSync(filePath, "utf8");
  const title = decodeEntities(html.match(/<title>(.*?)<\/title>/)?.[1] ?? "");
  const description = decodeEntities(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  const canonical = decodeEntities(html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "");
  const h1Count = (html.match(/<h1\b/g) ?? []).length;
  const text = plainText(html.match(/<main\b[\s\S]*?<\/main>/)?.[0] ?? "");
  const textLength = text.length;

  if (!title) failures.push(`${route}: title is missing`);
  if (!description) failures.push(`${route}: meta description is missing`);
  if (h1Count !== 1) failures.push(`${route}: expected one server-rendered H1, found ${h1Count}`);
  if (canonical !== url.replace(/\/$/, "")) {
    failures.push(`${route}: canonical ${canonical || "(missing)"} does not match sitemap URL ${url}`);
  }
  if (textLength < 300) failures.push(`${route}: server-rendered text is too thin (${textLength} characters)`);
  if (/\uFFFD|Ã|Â|脳|鈥|馃/.test(html)) failures.push(`${route}: encoding-corruption marker found in HTML`);
  if (/<meta name="robots" content="[^"]*noindex/i.test(html)) failures.push(`${route}: sitemap URL is marked noindex`);

  recordUnique(titles, title, route, "title");
  recordUnique(descriptions, description, route, "description");

  if (route === "/" && !/<textarea\b/.test(html)) failures.push("Homepage solver was replaced by a loading fallback");
  const jsonLdBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => match[1]);
  if (jsonLdBlocks.length === 0) failures.push(`${route}: JSON-LD is missing`);
  let faqCount = 0;
  for (const block of jsonLdBlocks) {
    try {
      const parsed = JSON.parse(block);
      for (const schema of Array.isArray(parsed) ? parsed : [parsed]) {
        const types = Array.isArray(schema["@type"]) ? schema["@type"] : [schema["@type"]];
        if (types.includes("FAQPage")) {
          faqCount++;
          if (schema.mainEntity?.length !== 5) failures.push(`${route}: expected five FAQ entries`);
        }
        if (types.some((type) => ["WebPage", "WebApplication", "Article", "LearningResource", "CollectionPage"].includes(type)) && schema.url && schema.url !== canonical) {
          failures.push(`${route}: schema URL ${schema.url} does not match canonical ${canonical}`);
        }
      }
    } catch { failures.push(`${route}: JSON-LD is not valid JSON`); }
  }
  const toolPage = /-(calculator|solver)$/.test(route) ||
    ["/", "/calcsolver", "/daily-challenge", "/equivalent-fractions", "/percent-and-decimal"].includes(route);
  if (toolPage && (faqCount !== 1 || !text.includes("What to remember") || !text.includes("Key Features"))) {
    failures.push(`${route}: missing tool content or FAQ in the initial HTML`);
  }
  const fractionFamily = /^\/\d+-\d+-as-a-percent-and-decimal$/.test(route)
    ? "percent-decimal"
    : /^\/what-is-equivalent-to-\d+-\d+-fraction$/.test(route)
      ? "equivalent-fractions"
      : null;
  indexedContent.push({ route, shingles: shingles(text), fractionFamily });
}

const sitemapRoutes = new Set(urls.map((url) => new URL(url).pathname));
const htmlFiles = collectHtml(appDir);
const generatedRoutes = new Set(htmlFiles.map(routeForHtml));

const generatedFractionCounts = {
  "percent-decimal": [...generatedRoutes].filter((route) => /^\/\d+-\d+-as-a-percent-and-decimal$/.test(route)).length,
  "equivalent-fractions": [...generatedRoutes].filter((route) => /^\/what-is-equivalent-to-\d+-\d+-fraction$/.test(route)).length
};

for (const filePath of htmlFiles) {
  const route = routeForHtml(filePath);
  if (route.startsWith("/_") || route === "/404" || route === "/500") continue;
  const html = fs.readFileSync(filePath, "utf8");
  const isNoindex = /<meta name="robots" content="[^"]*noindex/i.test(html);
  if (!sitemapRoutes.has(route) && !isNoindex) failures.push(`${route}: generated page is indexable but missing from sitemap`);

  if (isNoindex) {
    const title = decodeEntities(html.match(/<title>(.*?)<\/title>/)?.[1] ?? "");
    if (!title || !html.includes('name="description"') || !html.includes(`rel="canonical" href="${origin}${route}"`)) {
      failures.push(`${route}: missing or incorrect metadata`);
    }
    recordUnique(titles, title, route, "title");
  }
  const targets = new Set();
  links.set(route, targets);
  for (const match of html.matchAll(/<a\b[^>]*href="(\/[^"]*)"/g)) {
    const target = match[1].split(/[?#]/)[0].replace(/\/$/, "") || "/";
    if (target.startsWith("/api/") || target.startsWith("/_next/")) continue;
    if (sitemapRoutes.has(target)) targets.add(target);
    if (route === "/calcsolver" && /(?:-fraction$|-as-a-percent-and-decimal$)/.test(target) && !sitemapRoutes.has(target)) {
      failures.push(`CalcSolver recommends an excluded fraction page: ${target}`);
    }
    if (!generatedRoutes.has(target)) failures.push(`${route}: broken internal link to ${target}`);
  }
}

for (const value of ["1-6", "5-4", "9-10"]) {
  for (const source of ["/calcsolver", "/fraction-calculator", "/equivalent-fractions"]) {
    if (!links.get(source)?.has(`/what-is-equivalent-to-${value}-fraction`)) failures.push(`${source}: missing equivalent example ${value}`);
  }
  for (const source of ["/calcsolver", "/percentage-calculator", "/percent-and-decimal"]) {
    if (!links.get(source)?.has(`/${value}-as-a-percent-and-decimal`)) failures.push(`${source}: missing percentage example ${value}`);
  }
}

// Follow only crawlable links delivered in HTML, starting at the canonical homepage.
const reachable = new Set(["/"]);
for (const route of reachable) {
  for (const target of links.get(route) ?? []) reachable.add(target);
}
for (const route of sitemapRoutes) {
  if (!reachable.has(route)) failures.push(`${route}: no internal HTML link path from the homepage`);
  if (route.startsWith("/examples/") && !links.get("/examples")?.has(route)) {
    failures.push(`${route}: missing from the static examples directory`);
  }
}

const fractionHubs = new Set(["/percent-and-decimal", "/equivalent-fractions"]);
const standardContent = indexedContent.filter((item) => !item.fractionFamily && !fractionHubs.has(item.route));
for (let left = 0; left < standardContent.length; left += 1) {
  for (let right = left + 1; right < standardContent.length; right += 1) {
    const similarity = jaccard(standardContent[left].shingles, standardContent[right].shingles);
    if (similarity >= 0.65) failures.push(`${standardContent[left].route} and ${standardContent[right].route}: high template similarity (${similarity.toFixed(2)})`);
  }
}

for (const family of ["percent-decimal", "equivalent-fractions"]) {
  const familyContent = indexedContent.filter((item) => item.fractionFamily === family);
  if (generatedFractionCounts[family] !== fractionCandidates.length) {
    failures.push(`${family}: expected ${fractionCandidates.length} generated pages, found ${generatedFractionCounts[family]}`);
  }
  if (familyContent.length !== indexableFractionCount) {
    failures.push(`${family}: expected ${indexableFractionCount} indexable sitemap pages, found ${familyContent.length}`);
  }
  const step = Math.max(1, Math.floor(familyContent.length / 100));
  const sample = familyContent.filter((_, index) => index % step === 0).slice(0, 100);
  if (sample.length < 100) failures.push(`${family}: quality sample contains only ${sample.length} pages`);
  for (let left = 0; left < sample.length; left += 1) {
    for (let right = left + 1; right < sample.length; right += 1) {
      const similarity = jaccard(sample[left].shingles, sample[right].shingles);
      if (similarity >= 0.92) failures.push(`${sample[left].route} and ${sample[right].route}: extreme fraction-template similarity (${similarity.toFixed(2)})`);
    }
  }
}

const homeHtml = fs.readFileSync(htmlPathFor("/"), "utf8");
for (const href of ["/derivative-calculator", "/limit-calculator", "/integral-calculator", "/calculus-calculator"]) {
  if (!homeHtml.includes(`href="${href}"`)) failures.push(`/: missing homepage link to ${href}`);
}

if (failures.length) {
  console.error(`SEO output check failed with ${failures.length} issue(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`SEO output check passed for ${urls.length} sitemap URLs.`);
