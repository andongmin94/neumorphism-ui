import { test, expect } from "@playwright/test";

test("collapsed template and chart sources keep the original code without syntax tokens", async ({
  page,
}) => {
  for (const [route, selector] of [
    ["/en/templates/data-manager", "#installed-source details"],
    ["/en/charts", ".chart-reference-card details:last-of-type"],
  ]) {
    await page.goto(route);
    const files = page.locator(selector);
    const first = files.first();
    const code = first.locator("pre").first();
    await expect(code).not.toBeEmpty();
    const original = await code.textContent();
    await expect(files.locator("pre span")).toHaveCount(0);
    await first.locator("summary").click();
    await expect(first.locator("pre.shiki")).toBeVisible();
    expect(await code.textContent()).toBe(original);
    await expect(files.locator("pre.shiki")).toHaveCount(1);
    await first.locator("summary").click();
    await expect(files.locator("pre span")).toHaveCount(0);
    expect(await code.textContent()).toBe(original);
  }
});

for (const locale of ["ko", "en", "ja", "zh"]) {
  test(`${locale}: template gallery and installed-source previews`, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`/${locale}/templates`);
    await expect(page.locator(".template-gallery-header h1")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: info.outputPath("gallery.png"), fullPage: true });
    for (const slug of [
      "settings",
      "data-manager",
      "link-hub",
      "portfolio",
      "blog",
      "blog-post",
      "cms",
    ]) {
      await page.goto(`/${locale}/templates/${slug}`);
      await expect(page.locator(`[data-template="${slug}"]`)).toBeVisible();
      if (slug === "portfolio") await expect(page.locator("main")).toHaveCount(1);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
      await page.locator("#installed-source details").first().locator("summary").click();
      await expect(page.locator("#installed-source pre").first()).toContainText(
        slug === "portfolio" || slug === "blog-post" ? "export function" : '"use client"',
      );
      await page.locator("#installed-source details").first().locator("summary").click();
      await page.locator(".docs-page-header h1").click();
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: info.outputPath(`${slug}.png`), fullPage: true });
    }
    expect(errors).toEqual([]);
  });
  test(`${locale}: blog articles open their matching reader and return to the archive`, async ({
    page,
  }) => {
    const archivePath = `/${locale}/templates/blog`;
    const slugs = ["draft-after-failed-save", "dialog-keyboard-focus", "compact-control-icons"];
    await page.goto(archivePath);
    for (const [index, slug] of slugs.entries()) {
      const card = page.locator('[data-template="blog"] ol > li').nth(index);
      const titleLink = card.getByRole("link");
      const title = await titleLink.innerText();
      const summary = await card.locator("p").innerText();
      const publishedAt = await card.locator("time").getAttribute("datetime");
      const publishedLabel = await card.locator("time").innerText();
      const articlePath = `${archivePath}/${slug}`;
      await expect(titleLink).toHaveAttribute("href", articlePath);
      await titleLink.click();
      await expect(page).toHaveURL(articlePath);
      await expect(page).toHaveTitle(`${title} | Neumorphism UI`);
      const reader = page.locator('[data-slot="blog-post"]');
      await expect(
        reader.getByRole("heading", { level: 1, name: title, exact: true }),
      ).toBeVisible();
      await expect(reader.getByText(summary, { exact: true })).toBeVisible();
      await expect(reader.locator("time")).toHaveAttribute("datetime", publishedAt!);
      await expect(reader.locator("time")).toHaveText(publishedLabel);
      await expect(reader.locator('[data-slot="blog-post-lead"]')).not.toBeEmpty();
      const returnLinks = reader.locator(`a[href="${archivePath}"]`);
      await expect(returnLinks).toHaveCount(2);
      await returnLinks.nth(index % 2).click();
      await expect(page).toHaveURL(archivePath);
      await expect(page.locator('[data-template="blog"] ol > li')).toHaveCount(3);
    }
    await page.goto(`/${locale}/templates/blog-post`);
    await page.locator(`[data-template="blog-post"] a[href="${archivePath}"]`).first().click();
    await expect(page).toHaveURL(archivePath);
  });
  for (const slug of ["navigation-menu", "menubar"])
    test(`${locale}/${slug}: preview and source`, async ({ page }) => {
      await page.goto(`/${locale}/components/${slug}`);
      const preview = page.locator("#preview");
      await expect(preview.getByRole("tabpanel")).toBeVisible();
      await preview.getByRole("tab").nth(1).click();
      await expect(preview.locator("pre")).toContainText("export default function Example");
      await preview.getByRole("tab").nth(0).click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
    });
}

test("blog post documentation renders article sections", async ({ page }) => {
  await page.goto("/en/templates/blog-post");
  const preview = page.locator('[data-template="blog-post"]');
  await expect(
    preview.getByRole("heading", { name: "Recover a draft after a failed save", exact: true }),
  ).toBeVisible();
  await expect(
    preview.getByRole("heading", { name: "Separate the draft from the saved copy", exact: true }),
  ).toBeVisible();
  await expect(preview.getByRole("listitem")).toHaveCount(3);
});

test("blog documentation filters by topic and search", async ({ page }) => {
  await page.goto("/en/templates/blog");
  const preview = page.locator('[data-template="blog"]');
  await expect(preview.getByRole("status")).toContainText("3 posts");
  await preview.getByRole("button", { name: "Engineering", exact: true }).click();
  await expect(preview.getByRole("status")).toContainText("1 post");
  const search = preview.getByRole("searchbox", { name: "Search posts" });
  await search.fill("keyboard");
  await expect(
    preview.getByRole("link", { name: "Return keyboard focus after closing a dialog" }),
  ).toBeVisible();
});

test("CMS documentation preserves edits through a failed save", async ({ page }) => {
  await page.goto("/en/templates/cms");
  const preview = page.locator('[data-template="cms"]');
  const fail = preview.getByRole("checkbox", { name: "Fail the next save", exact: true });
  await fail.check();
  const title = preview.getByLabel("Title", { exact: true });
  await title.fill("Edited title");
  const save = preview.getByRole("button", { name: "Save", exact: true });
  await save.evaluate((button) => button.scrollIntoView({ block: "center" }));
  await save.press("Enter");
  await expect(preview.getByRole("alert")).toBeInViewport();
  await expect(title).toHaveValue("Edited title");
  await expect(save).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(preview.getByRole("status")).toHaveText("Saved.");
});

test("CMS documentation disables editing while saving and allows the next edit afterward", async ({
  page,
}) => {
  await page.goto("/en/templates/cms");
  const preview = page.locator('[data-template="cms"]');
  const title = preview.getByLabel("Title", { exact: true });
  await title.fill("Saved snapshot");
  await page.clock.install();
  await page.clock.pauseAt(Date.now() + 1000);
  await preview.getByRole("button", { name: "Save", exact: true }).click();
  await expect(title).toBeDisabled();
  await expect(preview.getByRole("textbox", { name: "Summary", exact: true })).toBeDisabled();
  await expect(preview.getByRole("textbox", { name: "Content", exact: true })).toBeDisabled();
  await expect(preview.getByRole("switch", { name: "Published", exact: true })).toBeDisabled();
  await page.clock.runFor(250);
  await expect(preview.getByRole("status")).toHaveText("Saved.");
  await expect(title).toHaveValue("Saved snapshot");
  await title.fill("Next edit");
  await expect(preview.getByRole("button", { name: "Save", exact: true })).toBeEnabled();
});

test("CMS documentation removes an unsaved new post when discarded", async ({ page }) => {
  await page.goto("/en/templates/cms");
  const preview = page.locator('[data-template="cms"]');
  await preview.getByRole("button", { name: "New post", exact: true }).click();
  await preview.getByLabel("Title", { exact: true }).fill("Throwaway draft");
  await preview.getByRole("button", { name: "Discard", exact: true }).click();
  await expect(preview.getByLabel("Title", { exact: true })).toHaveValue("September editor update");
  await expect(preview.getByText("Throwaway draft", { exact: true })).toHaveCount(0);
  await expect(preview.getByRole("status")).toHaveText("Discarded the unsaved post.");
  await expect(preview.locator('[data-slot="workspace-metrics"] dd')).toHaveText(["3", "2", "0"]);
});

test("portfolio documentation exposes case study detail", async ({ page }) => {
  await page.goto("/en/templates/portfolio");
  const preview = page.locator('[data-template="portfolio"]');
  const project = preview.locator("details").first();
  await project.locator("summary").click();
  await expect(project.getByText("The challenge", { exact: true })).toBeVisible();
  await expect(project.getByText("The outcome", { exact: true })).toBeVisible();
});

test("link hub documentation filters destinations", async ({ page }) => {
  await page.goto("/en/templates/link-hub");
  const preview = page.locator('[data-template="link-hub"]');
  await expect(preview.getByRole("link")).toHaveCount(5);
  await preview.getByRole("button", { name: "Guides", exact: true }).click();
  await expect(preview.getByRole("link")).toHaveCount(2);
  await expect(preview.getByRole("status").first()).toContainText("2 links");
});

test("settings documentation exercises failed save and retry", async ({ page }) => {
  await page.goto("/en/templates/settings");
  const preview = page.locator('[data-template="settings"]');
  const updates = preview.getByRole("switch", { name: "Project updates", exact: true });
  await expect(updates).toBeEnabled();
  await expect(updates).toBeChecked();
  await preview.getByText("Project updates", { exact: true }).click();
  await expect(updates).not.toBeChecked();
  const input = preview.getByRole("textbox", { name: "Display name", exact: true });
  await input.fill("Preview User");
  await preview.getByRole("checkbox", { name: "Fail the next save", exact: true }).check();
  const save = preview.getByRole("button", { name: "Save changes", exact: true });
  await page.clock.install();
  await page.clock.pauseAt(Date.now() + 1000);
  await save.focus();
  const before = await save.boundingBox();
  await page.keyboard.press("Enter");
  const saving = preview.getByRole("button", { name: "Saving…", exact: true });
  await expect(saving).toBeDisabled();
  expect(await saving.boundingBox()).toEqual(before);
  await page.clock.runFor(350);
  await expect(preview.getByRole("alert")).toBeInViewport();
  await expect(input).toHaveValue("Preview User");
  await expect(save).toBeFocused();
  await page.keyboard.press("Enter");
  await page.clock.runFor(350);
  await expect(preview.getByRole("status")).toHaveText("All changes saved");
});

test("data manager keeps a failed deletion ready for keyboard retry", async ({ page }) => {
  await page.goto("/en/templates/data-manager");
  const preview = page.locator('[data-template="data-manager"]');
  await preview.getByRole("searchbox").fill("Profile settings");
  await preview.getByRole("checkbox", { name: "Select Profile settings" }).check();
  await preview.getByRole("checkbox", { name: "Fail the next operation" }).check();
  const records = preview.locator('[data-slot="menubar-trigger"]').filter({ hasText: /^Records$/ });
  await records.press("ArrowDown");
  await page.getByRole("menuitem", { name: /^Delete selected/ }).click();
  const dialog = page.getByRole("alertdialog");
  const confirm = dialog.getByRole("button", { name: "Delete selected", exact: true });
  const deleting = dialog.getByRole("button", { name: "Deleting…", exact: true });
  await page.clock.install();
  await page.clock.pauseAt(Date.now() + 1000);
  await confirm.focus();
  const before = await confirm.boundingBox();
  await page.keyboard.press("Enter");
  await expect(deleting).toBeDisabled();
  expect(await deleting.boundingBox()).toEqual(before);
  await page.clock.runFor(350);
  await expect(dialog.getByRole("alert")).toBeInViewport();
  await expect(confirm).toBeFocused();
  const retry = await confirm.boundingBox();
  await page.keyboard.press("Enter");
  await expect(deleting).toBeDisabled();
  expect(await deleting.boundingBox()).toEqual(retry);
  await page.clock.resume();
  await expect(dialog).toBeHidden();
  await expect(records).toBeFocused();
  await expect(
    preview.getByText("No matching records. Change or reset your filters."),
  ).toBeVisible();
});
