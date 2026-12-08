import { test, expect } from "@playwright/test";
import { allCalculatorTools } from "@/data/calculator-tools";
import { calculatorPages } from "@/data/calculator-pages";
import { exampleDetails } from "@/data/example-details";
import { guides } from "@/data/guides";

const routes = [
  "/",
  "/daily-challenge",
  ...allCalculatorTools.map((tool) => tool.href),
  "/calcsolver",
  "/examples",
  "/calculators",
  "/guides",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  ...exampleDetails.map((example) => `/examples/${example.slug}`)
];

const sampleRoutes = ["/", "/calculus-calculator", "/derivative-calculator"];

async function getMetaContent(page: import("@playwright/test").Page, name: string): Promise<string | null> {
  return page.evaluate((n) => {
    const el = document.querySelector(`meta[name="${n}"]`);
    return el?.getAttribute("content") ?? null;
  }, name);
}

async function getOgContent(page: import("@playwright/test").Page, property: string): Promise<string | null> {
  return page.evaluate((p) => {
    const el = document.querySelector(`meta[property="og:${p}"]`);
    return el?.getAttribute("content") ?? null;
  }, property);
}

async function getTwitterContent(page: import("@playwright/test").Page, name: string): Promise<string | null> {
  return page.evaluate((n) => {
    const el = document.querySelector(`meta[name="twitter:${n}"]`);
    return el?.getAttribute("content") ?? null;
  }, name);
}

async function waitForMetaTags(page: import("@playwright/test").Page): Promise<void> {
  await page.waitForFunction(() => {
    const title = document.title?.trim();
    const desc = document.querySelector('meta[name="description"]')?.getAttribute("content")?.trim();
    return title && title.length > 0 && desc && desc.length > 0;
  }, { timeout: 15000 });
}

test.describe("SEO crawler", () => {
  test("the homepage opens with the calculator and explains the tools below it", async ({ page }) => {
    await page.goto("/");
    const main = page.getByRole("main");
    const keypad = main.locator("#calculator");
    await expect(keypad.getByLabel("Scientific expression")).toBeInViewport();
    await expect(main.getByRole("navigation", { name: "Popular calculators" })).toHaveCount(0);
    await expect(main.getByRole("heading", { name: /^(Example Calculus Problems|Daily Calculus Challenge)$/ })).toHaveCount(0);

    const guide = main.getByRole("article", { name: "Using Calculus Solver" });
    const headings = guide.getByRole("heading", { level: 2 });
    await expect(headings.nth(0)).toHaveText("What is Calculus Solver?");
    await expect(headings.nth(1)).toHaveText("Which calculator fits your problem?");
    await expect(guide.getByRole("link", { name: "Derivative calculator", exact: true })).toHaveAttribute("href", "/derivative-calculator");
    await guide.getByRole("link", { name: "Try this limit in the solver" }).click();
    const limit = page.getByRole("region", { name: "Limit calculator", exact: true });
    await expect(limit.getByRole("textbox")).toHaveValue("lim x->3 (x^2-9)/(x-3)");
    await limit.getByRole("button", { name: "Calculate result" }).click();
    await expect(limit.locator("output")).toHaveText("6", { timeout: 15000 });
  });

  test("home page uses the approved title and description", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await waitForMetaTags(page);

    await expect(page).toHaveTitle("Free Calculus Solver with Steps | Derivatives & Integrals");
    expect(await getMetaContent(page, "description")).toBe(
      "Free Calculus Solver, Scientific Calculator | CalculusSolver.net"
    );
  });

  test("every route has a unique title and description", async ({ page }) => {
    test.setTimeout(120000);
    const seen = new Map<string, string>();

    for (const route of routes) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await waitForMetaTags(page);
      const title = await page.title();
      const description = await getMetaContent(page, "description");

      expect(title.trim().length, `Empty title on ${route}`).toBeGreaterThan(0);
      expect(description?.trim().length ?? 0, `Empty description on ${route}`).toBeGreaterThan(0);
      if (route !== "/") expect(description, `Domain-style brand found in description on ${route}`).not.toMatch(/CalculusSolver\.net/i);

      const key = `${title}::${description}`;
      expect(seen.has(key), `Duplicate title/description on ${route} (already on ${seen.get(key)})`).toBe(false);
      seen.set(key, route);
    }
  });

  test("canonical and Open Graph tags are present on sample routes", async ({ page }) => {
    test.setTimeout(60000);
    for (const route of sampleRoutes) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await waitForMetaTags(page);

      const canonical = page.locator('link[rel="canonical"]');
      await expect(canonical).toBeAttached();
      const canonicalHref = await canonical.getAttribute("href");
      expect(canonicalHref, `Canonical mismatch on ${route}`).toContain(route);

      expect(await getOgContent(page, "title"), `Missing og:title on ${route}`).toBeTruthy();
      expect(await getOgContent(page, "description"), `Missing og:description on ${route}`).toBeTruthy();
      expect(await getOgContent(page, "url"), `Missing og:url on ${route}`).toBeTruthy();
      expect(await getOgContent(page, "image"), `Missing og:image on ${route}`).toContain("/og-image.png");
      expect(await getOgContent(page, "site_name"), `Missing og:site_name on ${route}`).toBeTruthy();
      expect(await getOgContent(page, "type"), `Missing og:type on ${route}`).toBeTruthy();

      expect(await getTwitterContent(page, "card"), `Missing twitter:card on ${route}`).toBeTruthy();
      expect(await getTwitterContent(page, "title"), `Missing twitter:title on ${route}`).toBeTruthy();
      expect(await getTwitterContent(page, "description"), `Missing twitter:description on ${route}`).toBeTruthy();
      expect(await getTwitterContent(page, "image"), `Missing twitter:image on ${route}`).toContain("/og-image.png");
    }
  });

  test("sitemap contains every approved index route and excludes noindex utilities", async ({ page }) => {
    const response = await page.request.get("/sitemap.xml");
    expect(response.status()).toBe(200);
    const xml = await response.text();
    expect(xml).toContain("<sitemapindex");
    const extract = (body: string) => Array.from(body.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]);
    const maps = extract(xml);
    expect(maps).toHaveLength(4);
    const locations: string[] = [];
    for (const map of maps) {
      const child = await page.request.get(new URL(map).pathname);
      expect(child.status()).toBe(200);
      const body = await child.text();
      expect(body).toContain("<urlset");
      locations.push(...extract(body));
    }

    expect(locations.length).toBeGreaterThan(0);
    expect(new Set(locations).size, "Duplicate URLs in sitemap").toBe(locations.length);

    const expectedRoutes = ["/", "/calculus-calculator", "/daily-challenge", "/examples", "/calculators", "/guides", "/about", ...calculatorPages.filter((item) => item.indexable).map((item) => `/${item.slug}`), ...guides.map((guide) => `/guides/${guide.slug}`), ...exampleDetails.map((example) => `/examples/${example.slug}`)];
    for (const route of expectedRoutes) {
      expect(locations.some((url) => url.endsWith(route)), `Missing route ${route} in sitemap`).toBe(true);
    }
    for (const route of ["/contact", "/privacy", "/terms", ...calculatorPages.filter((item) => !item.indexable).map((item) => `/${item.slug}`)]) {
      expect(locations.some((url) => new URL(url).pathname === route), `Noindex route ${route} should not be in sitemap`).toBe(false);
    }

    const origins = new Set(locations.map((url) => new URL(url).origin));
    expect(origins.size, "Sitemap contains mixed origins").toBe(1);
  });

  test("robots meta and robots.txt are crawlable", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const robotsMeta = await getMetaContent(page, "robots");
    expect(robotsMeta?.toLowerCase() ?? "").toContain("index");
    expect(robotsMeta?.toLowerCase() ?? "").toContain("follow");

    const response = await page.request.get("/robots.txt");
    expect(response.status()).toBe(200);
    const text = await response.text();
    expect(text).toContain("Allow: /");
    expect(text).toContain("Disallow: /api/");
    expect(text).toContain("Sitemap:");
  });

  test("structured data includes WebSite and SoftwareApplication", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const structured = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map((script) => {
        try {
          return JSON.parse(script.textContent ?? "");
        } catch {
          return null;
        }
      });
    });

    const types = structured
      .filter((item): item is Record<string, unknown> => item !== null)
      .flatMap((item) => Array.isArray(item["@type"]) ? item["@type"] : [item["@type"]]);

    expect(types).toContain("WebSite");
    expect(types).toContain("SoftwareApplication");
    expect(types).toContain("FAQPage");
    expect(types).toContain("HowTo");
    expect(types).toContain("MathSolver");
    expect(types).toContain("LearningResource");

    const app = structured.find(
      (item): item is Record<string, unknown> => item !== null && item["@type"] === "SoftwareApplication"
    );
    expect(app).toBeDefined();
    expect(app).toHaveProperty("applicationCategory");
    expect(app).toHaveProperty("applicationSubCategory");
    expect(app).toHaveProperty("operatingSystem");
    expect(app).toHaveProperty("offers");
    expect(app).toHaveProperty("featureList");
    expect(app).not.toHaveProperty("aggregateRating");
  });
});
