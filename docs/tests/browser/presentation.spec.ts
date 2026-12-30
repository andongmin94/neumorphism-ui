import { test, expect } from "@playwright/test";

const pages = [
  { name: "home", path: "/en", heading: "Neumorphic UI for React", sidebar: false },
  { name: "docs", path: "/en/docs", heading: "Introduction", sidebar: true },
  { name: "components", path: "/en/components", heading: "Components", sidebar: false },
  { name: "templates", path: "/en/templates", heading: "Templates", sidebar: false },
  { name: "charts", path: "/en/charts", heading: "Charts", sidebar: false },
  { name: "theme-studio", path: "/en/customize", heading: "Theme Studio", sidebar: false },
  { name: "button-detail", path: "/en/components/button", heading: "Button", sidebar: true },
  {
    name: "verification",
    path: "/en/docs/verification",
    heading: "Verification & release",
    sidebar: true,
  },
] as const;

for (const entry of pages) {
  test(`presentation: ${entry.name}`, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const response = await page.goto(entry.path);
    expect(response?.status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);
    await expect(
      page.getByRole("heading", { level: 1, name: entry.heading, exact: true }),
    ).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await expect(page.locator("[data-github-repository]")).toHaveAttribute(
      "data-state",
      /ready|unavailable/,
    );
    await expect(page.locator("[data-github-stars]")).toBeVisible();

    if (info.project.name === "desktop-light") {
      await expect(page.locator(".site-header .primary-nav")).toBeVisible();
      await expect(page.locator(".site-brand")).toBeVisible();
      await expect(page.locator(".site-actions")).toBeVisible();
      if (entry.sidebar) await expect(page.locator(".docs-site-sidebar")).toBeVisible();
      else await expect(page.locator(".docs-site-sidebar")).toHaveCount(0);
    } else {
      await expect(page.locator(".mobile-nav-trigger")).toBeVisible();
      if (entry.sidebar) await expect(page.locator(".docs-site-sidebar")).toBeHidden();
      else await expect(page.locator(".docs-site-sidebar")).toHaveCount(0);
    }

    await page.evaluate(() => {
      window.scrollTo(0, 0);
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    });
    await expect(page.locator(".site-header")).toBeVisible();
    await page.screenshot({
      path: info.outputPath(`presentation-${entry.name}-top.png`),
      fullPage: false,
    });
    await page.screenshot({
      path: info.outputPath(`presentation-${entry.name}.png`),
      fullPage: true,
    });
    expect(errors).toEqual([]);
  });
}

test("the root uses the first supported browser language and respects explicit links", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "languages", { value: ["fr-FR", "ko-KR", "ja-JP"] });
  });
  await page.goto("/?from=works#main-content");
  await expect(page).toHaveURL("/ko?from=works#main-content");
  await expect(page.locator("html")).toHaveAttribute("lang", "ko");

  await page.goto("/ja");
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
});

test("the root falls back to English for unsupported browser languages", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "languages", { value: ["de-DE", "fr"] });
  });
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveURL("/en");
  await expect(
    page.getByRole("heading", { level: 1, name: "Neumorphic UI for React", exact: true }),
  ).toBeVisible();
});

test("presentation: tablet shell and drawer", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop-light", "single tablet presentation pass");
  await page.setViewportSize({ width: 820, height: 1180 });
  const tabletPages = [
    { name: "home", path: "/en", sidebar: false },
    { name: "components", path: "/en/components", sidebar: false },
    { name: "docs", path: "/en/docs", sidebar: true },
    { name: "templates", path: "/en/templates", sidebar: false },
    { name: "button-detail", path: "/en/components/button", sidebar: true },
    { name: "verification", path: "/en/docs/verification", sidebar: true },
  ] as const;
  for (const entry of tabletPages) {
    const response = await page.goto(entry.path);
    expect(response?.status()).toBe(200);
    await page.evaluate(() => {
      window.scrollTo(0, 0);
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    const mainBox = await page.locator(".docs-site-main").boundingBox();
    expect(mainBox?.width ?? 0).toBeGreaterThan(700);
    await expect(page.locator(".mobile-nav-trigger")).toBeVisible();
    await expect(page.locator(".primary-nav")).toBeHidden();
    if (entry.sidebar) await expect(page.locator(".docs-site-sidebar")).toBeHidden();
    else await expect(page.locator(".docs-site-sidebar")).toHaveCount(0);
    await page.screenshot({
      path: info.outputPath(`presentation-tablet-${entry.name}.png`),
      fullPage: false,
    });
  }
  await page.getByRole("button", { name: "Open docs menu" }).click();
  const dialog = page.getByRole("dialog", { name: "Mobile documentation navigation" });
  await expect(dialog).toBeVisible();
  const box = await dialog.boundingBox();
  expect(box?.width ?? 0).toBeGreaterThan(300);
  expect(box?.x ?? -999).toBeGreaterThanOrEqual(-1);
  expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(821);
  await page.screenshot({
    path: info.outputPath("presentation-tablet-docs-navigation.png"),
    fullPage: false,
  });
});

test("presentation: search-dialog", async ({ page }, info) => {
  await page.goto("/en");
  await page.getByRole("button", { name: /Search documentation/i }).click();
  await expect(page.getByRole("dialog", { name: /Search documentation/i })).toBeVisible();
  await page.screenshot({
    path: info.outputPath("presentation-search-dialog.png"),
    fullPage: false,
  });
});

test("presentation: mobile-docs-navigation", async ({ page }, info) => {
  test.skip(info.project.name === "desktop-light", "mobile presentation only");
  await page.goto("/en/components/button");
  await page.getByRole("button", { name: "Open docs menu" }).click();
  const dialog = page.getByRole("dialog", { name: "Mobile documentation navigation" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText("Getting started", { exact: true })).toBeVisible();
  await expect(dialog.locator('a[href="/en/components"]')).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Button", exact: true })).toBeVisible();
  const box = await dialog.boundingBox();
  expect(box?.width ?? 0).toBeGreaterThan(300);
  expect(box?.x ?? -999).toBeGreaterThanOrEqual(-1);
  expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(391);
  await page.screenshot({
    path: info.outputPath("presentation-mobile-docs-navigation.png"),
    fullPage: false,
  });
});

test("presentation: home mirrors the sibling directory skeleton", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator(".directory-hero")).toBeVisible();
  await expect(page.locator(".home-showcase")).toBeVisible();
  await expect(page.locator(".component-directory")).toBeVisible();
  await expect(page.locator(".component-directory-categories")).toBeVisible();
  await expect(page.locator(".component-directory-grid")).toBeVisible();
  expect(await page.locator(".component-directory-card").count()).toBeGreaterThan(40);
});
