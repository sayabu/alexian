import { test, expect } from "@playwright/test";
const routes = ["/", "/evidence", "/why-mca"];
for (const route of routes)
  test(`route ${route} has accessible structure and fits viewport`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(route);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    expect(errors).toEqual([]);
    if (route !== "/why-mca") {
      for (const href of await page
        .locator("sup a")
        .evaluateAll((links) => links.map((a) => a.getAttribute("href")!))) {
        if (href.startsWith("#"))
          await expect(page.locator(href)).toHaveCount(1);
        else expect(href).toMatch(/^\/evidence#source-\d$/);
      }
    }
  });
test("five-section briefing shows the estimate and its inputs", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("main>section")).toHaveCount(5);
  await expect(page.locator("#briefing")).toContainText("$3.6M");
  await expect(page.locator("#the-number")).toContainText("$3,552,189");
  await expect(page.locator("#the-number")).toContainText("$17,760,944");
  await expect(page.locator("#the-number")).toContainText(
    "How to read this number.",
  );
  await expect(page.locator("#briefing")).toContainText(
    "800 Biesterfield Rd, Elk Grove Village, IL 60007",
  );
  await expect(page.locator("#contact h2")).toHaveText("Request a low-cost Signal Survey");
  await expect(page.locator("#contact h3")).toHaveCount(0);
  await expect(page.locator("#contact")).toContainText("about a week");
  await expect(page.locator("#briefing")).toContainText("The loss isn’t.");
  await expect(page.locator("#technical-paths")).toContainText(
    "decide with confidence before committing to equipment",
  );
  await expect(page.locator("main")).not.toContainText(/demonstration/i);
});
test("old research routes redirect to evidence", async ({ page }) => {
  for (const route of ["/science", "/methodology", "/human-cost"]) {
    await page.goto(route);
    await expect(page).toHaveURL(/\/evidence$/);
  }
});
test("contact remains honest and server rejects unconfigured delivery", async ({
  page,
  request,
}) => {
  await page.goto("/#contact");
  await expect(
    page.getByRole("button", { name: /Online requests not yet available/ }),
  ).toBeDisabled();
  const result = await request.post("/api/contact", {
    data: {
      name: "QA User",
      company: "QA Hospital",
      email: "test@example.org",
      message: "",
      website: "",
      intent: "assessment",
    },
  });
  expect(result.status()).toBe(503);
});
test("navigation and research notes", async ({ page }) => {
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Toggle navigation" });
  if (await menu.isVisible()) await menu.click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Evidence & Method" })
    .click();
  await expect(page).toHaveURL(/evidence/);
  await page.locator("#source-2 summary").click();
  await expect(page.locator("#source-2 a")).toBeVisible();
});
test("reduced motion and keyboard skip link", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByText("Skip to content")).toBeFocused();
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
});
test("why MCA shows the company profile", async ({ page }) => {
  await page.goto("/why-mca");
  await expect(page.locator("h1")).toContainText("A proven healthcare DAS partner.");
  await expect(page.locator("#proven-at-scale")).toContainText("41 buildings");
  await expect(page.locator("main")).toContainText("20,000+");
  await expect(page.locator("main")).not.toContainText(/pending|awaiting|PQX|DLT/);
  for (const img of await page.locator("#proven-at-scale img").all()) {
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() => img.evaluate((i: HTMLImageElement) => i.naturalWidth))
      .toBeGreaterThan(0);
  }
});
test("evidence page shows the Alexian calculation", async ({ page }) => {
  await page.goto("/evidence");
  const calc = page.locator("#calculation");
  for (const t of ["1,752", "100%", "44 hrs", "$46.09", "$3,552,189", "$17,760,944"])
    await expect(calc).toContainText(t);
  await expect(page.locator("#conservative")).toContainText("$5,231,405");
  await expect(page.locator("#voices figure")).toHaveCount(3);
  await expect(page.locator("main")).not.toContainText(/not confirmed|secondary summaries/);
});
