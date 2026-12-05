import { test, expect } from "@playwright/test";
import { getCalculatorPage } from "@/data/calculator-pages";
import { allCalculatorTools } from "@/data/calculator-tools";

const calculatorRoutes = allCalculatorTools.map((tool) => tool.href);

test.describe("Unified calculator pages", () => {
  test("every calculator uses the shared page structure", async ({ page }) => {
    test.setTimeout(120000);

    for (const route of calculatorRoutes) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await expect(page.locator("main [data-scientific-desk]"), `Duplicate scientific keypad on ${route}`).toHaveCount(0);
      await expect(page.getByRole("button", { name: "Calculate result", exact: true })).toHaveCount(1);
      if (route === "/derivative-calculator") {
        await expect(page, `Incorrect title format on ${route}`).toHaveTitle(/^Derivative Calculator – Find Derivatives with Steps \| Calculus Solver$/);
        await expect(page.getByText("Free derivative calculator", { exact: true }), `Missing intent-matched hero on ${route}`).toBeVisible();
        await expect(page.getByRole("navigation", { name: "Related calculators" }), `Missing related calculator links on ${route}`).toBeVisible();
      } else if (route === "/limit-calculator") {
        await expect(page, `Incorrect title format on ${route}`).toHaveTitle(/^Limit Calculator – Evaluate Limits with Steps \| Calculus Solver$/);
        await expect(page.getByText("Free limit calculator", { exact: true }), `Missing intent-matched hero on ${route}`).toBeVisible();
        await expect(page.getByRole("navigation", { name: "Related calculators" }), `Missing related calculator links on ${route}`).toBeVisible();
      } else {
        const title = getCalculatorPage(route.slice(1))?.metadata.title ?? "Calculus Calculator for Derivatives, Integrals and Limits | Calculus Solver";
        await expect(page, `Incorrect topic title on ${route}`).toHaveTitle(title);
      }
      await expect(page.locator("#main-content").getByRole("heading", { level: 1 }), `Missing shared hero on ${route}`).toBeVisible();
      await expect(page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Calculators" }), `Missing calculator breadcrumb on ${route}`).toBeVisible();
      await expect(page.getByRole("heading", { name: /How to Use the/ }), `Missing shared instructions on ${route}`).toBeVisible();
      await expect(page.getByRole("heading", { name: "Frequently Asked Questions" }), `Missing shared FAQ on ${route}`).toBeVisible();
      const moreCalculators = page.getByRole("heading", { name: "More Calculators" }).locator("xpath=ancestor::section[1]");
      await expect(moreCalculators, `Missing related tools on ${route}`).toBeVisible();
      const relatedCount = await moreCalculators.locator('a[href^="/"]:not([href="/calculators"])').count();
      expect(relatedCount, `Expected a focused related-calculator set on ${route}`).toBeGreaterThanOrEqual(4);
      expect(relatedCount, `Too many non-contextual calculator links on ${route}`).toBeLessThanOrEqual(7);
      await expect(page.getByRole("contentinfo"), `Missing shared footer on ${route}`).toBeVisible();
    }
  });

  test("calculator directory links to every calculator route", async ({ page }) => {
    await page.goto("/calculators");
    for (const route of calculatorRoutes) {
      await expect(page.locator("#main-content").locator(`a[href="${route}"]`), `Missing directory link to ${route}`).toBeVisible();
    }
  });

  test("specialized calculator workspaces return real answers", async ({ page }) => {
    test.setTimeout(240000);
    const representativeRoutes = calculatorRoutes.filter((route) => route !== "/calculus-calculator");
    const warmup = await page.request.post("/api/calculus", {
      data: { input: "x^2", operation: "derivative" },
      headers: { "x-forwarded-for": "198.51.100.250" },
      timeout: 120000
    });
    expect(warmup.ok(), "Calculus API warmup failed").toBe(true);
    let requestIndex = 0;
    for (const endpoint of ["**/api/solve", "**/api/calculus"]) {
      await page.route(endpoint, async (route) => {
        requestIndex += 1;
        await route.continue({
          headers: { ...route.request().headers(), "x-forwarded-for": `198.51.100.${requestIndex}` }
        });
      });
    }

    for (const route of representativeRoutes) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await page.waitForLoadState("networkidle");
      await page.getByRole("button", { name: "Calculate result", exact: true }).click();
      await expect(page.getByText("Solved", { exact: true }), `Calculator failed on ${route}`).toBeVisible({ timeout: 60000 });
    }
  });
});

test("CalcSolver executes a worksheet offline and computes a matrix determinant", async ({ page, context }) => {
  await page.goto("/calcsolver");
  const expr = page.getByLabel("Basic expression");
  await expr.fill("2+3*4");
  await expr.press("Enter");
  await expect(page.getByLabel("Basic result")).toHaveText("14");
  await page.getByRole("button", { name: /15% of 80/ }).click();
  await expect(expr).toBeFocused();
  await expr.press("Enter");
  await expect(page.getByLabel("Basic result")).toHaveText("12");
  await page.getByRole("switch", { name: "Code Mode" }).click();
  await context.setOffline(true);
  try {
    await page.getByRole("button", { name: "Run expressions" }).click();
    await expect(page.getByLabel("Worksheet results")).toContainText("13");
    await page.getByRole("button", { name: /Floor area in square metres/ }).click();
    await page.getByRole("button", { name: "Run expressions" }).click();
    await expect(page.getByLabel("Worksheet results")).toContainText("15.12");
  } finally {
    await context.setOffline(false);
  }
  await page.getByRole("button", { name: "Scientific", exact: true }).click();
  await page.getByRole("button", { name: "SHIFT", exact: true }).click();
  await page.getByRole("button", { name: "MATRIX", exact: true }).click();
  await page.getByRole("button", { name: "Calculate", exact: true }).click();
  await expect(page.locator("#res-value")).toHaveText("-2");
});

test("Variables stores a formula and inserts the saved value by name", async ({ page }) => {
  await page.goto("/");
  const toolbar = page.getByRole("navigation", { name: "Scientific tool panels" });
  await toolbar.getByRole("button", { name: "Variables", exact: true }).click();
  const field = page.getByRole("textbox", { name: "Value for t", exact: true });
  await page.getByRole("button", { name: "Insert t into expression" }).click();
  await expect(field).toBeFocused();
  await field.fill("2+3");
  await field.press("Enter");
  await expect(field).toHaveValue("5");
  await page.getByRole("button", { name: "Insert t into expression" }).click();
  const expression = page.getByRole("textbox", { name: "Scientific expression" });
  await expect(expression).toHaveValue("t");
  await expression.press("Enter");
  await expect(page.getByLabel("Scientific result")).toHaveText("5");
  await page.reload();
  await toolbar.getByRole("button", { name: "Variables", exact: true }).click();
  await expect(field).toHaveValue("5");
});

test("server-rendered controls wait for JavaScript before accepting input", async ({ browser, baseURL }) => {
  const reader = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const page = await reader.newPage();
    await page.goto("/calcsolver");
    await expect(page.getByRole("button", { name: "2", exact: true })).toBeDisabled();
    await page.goto("/examples");
    const strip = page.locator("#two-thirds figure");
    await expect(strip.getByRole("button", { name: "12", exact: true })).toBeDisabled();
    await expect(strip.locator("figcaption")).toContainText("2 of 3");
  } finally {
    await reader.close();
  }
});
