import { expect, test } from "@playwright/test";

for (const preset of ["air", "lavender", "sage", "clay", "graphite"])
  for (const mode of ["light", "dark"]) {
    test(`material specimen: ${preset} ${mode}`, async ({ page }, info) => {
      await page.goto("/");
      await page.getByLabel("Preset").selectOption(preset);
      if (mode === "dark") await page.getByRole("button", { name: "Change mode" }).click();
      await expect(page.locator("html")).toHaveAttribute("data-material", `${preset}-${mode}`);
      await page.evaluate(() => document.fonts.ready);
      await expect(
        page.locator("#family-anatomy [data-slot=checkbox-root] > [aria-hidden=true]").first(),
      ).toHaveCSS("border-top-left-radius", "4px");
      await page.mouse.move(0, 0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
      await page.screenshot({
        path: info.outputPath(`material-${preset}-${mode}.png`),
        fullPage: true,
      });
    });
  }

for (const mode of ["light", "dark"]) {
  test(`action and input states: ${mode}`, async ({ page }, info) => {
    await page.goto("/");
    if (mode === "dark") await page.getByRole("button", { name: "Change mode" }).click();
    const primary = page.getByTestId("primary");
    const read = () =>
      primary.evaluate((e) => {
        const s = getComputedStyle(e);
        return {
          shadow: s.boxShadow,
          color: s.color,
          fill: s.backgroundImage,
          filter: s.filter,
          outline: s.outlineWidth,
          outlineStyle: s.outlineStyle,
          outlineColor: s.outlineColor,
          focusVisible: e.matches(":focus-visible"),
        };
      });
    const resting = await read();
    await primary.hover();
    const hovered = await read();
    expect(hovered.shadow).not.toBe(resting.shadow);
    expect(hovered.color).toBe(resting.color);
    expect(hovered.fill).toBe(resting.fill);
    expect(hovered.filter).toBe("none");
    await page.mouse.down();
    expect((await read()).shadow).toContain("inset");
    await page.locator("#actions").screenshot({ path: info.outputPath(`pressed-${mode}.png`) });
    await page.mouse.up();
    await page.mouse.move(0, 0);
    await primary.focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Shift+Tab");
    await expect(primary).toBeFocused();
    const focused = await read();
    expect(parseFloat(focused.outline)).toBeGreaterThanOrEqual(2);
    expect(focused.outlineStyle).toBe("solid");
    expect(focused.outlineColor).not.toBe("rgba(0, 0, 0, 0)");
    expect(focused.focusVisible).toBe(true);
    expect(focused.shadow).not.toBe("none");
    expect(await primary.evaluate((e) => getComputedStyle(e).transitionProperty)).toBe("none");
    await page.locator("#actions").screenshot({ path: info.outputPath(`focus-${mode}.png`) });
    const input = page.getByRole("textbox", { name: "Workspace name" });
    await input.fill("");
    await page.getByRole("button", { name: "Apply workspace" }).click();
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByRole("alert")).toBeVisible();
    await input.focus();
    await expect(input).toHaveCSS("outline-style", "solid");
    expect(await input.evaluate((e) => getComputedStyle(e).boxShadow)).toContain("inset");
    await page.locator("#workspace").screenshot({ path: info.outputPath(`invalid-${mode}.png`) });
    await input.fill("Recovered");
    await page.getByRole("button", { name: "Apply workspace" }).click();
    await expect(page.getByRole("status")).toHaveText("Saved locally");
  });
}

test("switch target, keyboard, form value and tabs retain native behavior", async ({
  page,
}, info) => {
  await page.goto("/");
  const toggle = page.getByRole("switch", { name: "Notifications" });
  const box = await toggle.boundingBox();
  expect(box!.height).toBeGreaterThanOrEqual(44);
  expect(box!.width).toBeGreaterThanOrEqual(44);
  await toggle.focus();
  await page.keyboard.press("Space");
  await expect(toggle).not.toBeChecked();
  expect(
    await page
      .locator("#workspace")
      .evaluate((e) => new FormData(e as HTMLFormElement).has("notifications")),
  ).toBe(false);
  await page.keyboard.press("Space");
  await expect(toggle).toBeChecked();
  const track = page.locator('#workspace [data-slot="switch-track"]');
  const thumb = page.locator('#workspace [data-slot="switch-thumb"]');
  const t = await track.boundingBox();
  const h = await thumb.boundingBox();
  expect(h!.y - t!.y).toBeGreaterThanOrEqual(2);
  expect(t!.y + t!.height - h!.y - h!.height).toBeGreaterThanOrEqual(2);
  const profile = page.getByRole("tab", { name: "Profile", exact: true });
  await profile.focus();
  await page.keyboard.press("ArrowRight");
  // Base UI deliberately keeps disabled tabs discoverable. Focus does not select.
  const blocked = page.getByRole("tab", { name: "Access", exact: true });
  await expect(blocked).toBeFocused();
  await expect(blocked).toHaveAttribute("aria-disabled", "true");
  await expect(blocked).toHaveCSS("opacity", "0.5");
  await page.keyboard.press("Enter");
  await expect(profile).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowRight");
  const activity = page.getByRole("tab", { name: "Activity", exact: true });
  await expect(activity).toBeFocused();
  await expect(activity).toHaveAttribute("aria-selected", "false");
  await page.keyboard.press("Enter");
  await expect(activity).toHaveAttribute("aria-selected", "true");
  // The outgoing panel can remain mounted briefly while its exit state settles.
  // Address the selected panel by its accessible name, then check the old one closes.
  const activityPanel = page.getByRole("tabpanel", { name: "Activity", exact: true });
  await expect(activityPanel).toBeVisible();
  await expect(activityPanel).toContainText("recent workspace activity");
  await expect(page.getByRole("tabpanel", { name: "Profile", exact: true })).toBeHidden();
  await page.screenshot({ path: info.outputPath("keyboard-controls.png"), fullPage: true });
});

test("mobile reflow and short-screen dialog stay reachable", async ({ page }, info) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  for (const mode of ["light", "dark"]) {
    if (mode === "dark") await page.getByRole("button", { name: "Change mode" }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await page.screenshot({ path: info.outputPath(`mobile-${mode}.png`), fullPage: true });
  }
  await page.setViewportSize({ width: 390, height: 400 });
  const trigger = page.getByRole("button", { name: "Open preferences" });
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const b = await dialog.boundingBox();
  expect(b!.y).toBeGreaterThanOrEqual(0);
  expect(b!.y + b!.height).toBeLessThanOrEqual(401);
  const close = dialog.getByRole("button", { name: "Close", exact: true });
  expect((await close.boundingBox())!.width).toBeGreaterThanOrEqual(40);
  await page.screenshot({ path: info.outputPath("dialog-mobile-top.png") });
  await dialog.getByRole("button", { name: "Done", exact: true }).scrollIntoViewIfNeeded();
  await page.screenshot({ path: info.outputPath("dialog-mobile-bottom.png") });
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test("continuous material and borderless depth survive interaction", async ({ page }, info) => {
  await page.goto("/");
  const neutral = page.getByTestId("default");
  const input = page.getByRole("textbox", { name: "Workspace name" });
  const material = await neutral.evaluate((e) => ({
    base: getComputedStyle(document.body).backgroundColor,
    surface: getComputedStyle(e).backgroundColor,
    edge: getComputedStyle(e).borderTopColor,
    shadow: getComputedStyle(e).boxShadow,
  }));
  expect(material.surface).toBe(material.base);
  expect(material.edge).toBe("rgba(0, 0, 0, 0)");
  expect(material.shadow).not.toContain("inset");
  await neutral.hover();
  expect(await neutral.evaluate((e) => getComputedStyle(e).boxShadow)).not.toBe(material.shadow);
  await page.mouse.down();
  expect(await neutral.evaluate((e) => getComputedStyle(e).boxShadow)).toContain("inset");
  await page.mouse.up();
  await page.keyboard.press("Tab");
  await neutral.focus();
  await expect(neutral).toHaveCSS("outline-style", "solid");
  await expect(neutral).toHaveCSS("outline-width", "2px");
  await input.focus();
  expect(await input.evaluate((e) => getComputedStyle(e).boxShadow)).toContain("inset");
  await expect(input).toHaveCSS("outline-style", "solid");
  await page.screenshot({ path: info.outputPath("continuous-material-focus.png"), fullPage: true });
});

test("source-only family anatomy shares physical geometry without docs CSS", async ({
  page,
}, info) => {
  await page.goto("/");
  for (const mode of ["light", "dark"]) {
    if (mode === "dark") await page.getByRole("button", { name: "Change mode" }).click();
    const area = page.locator("#family-anatomy");
    const face = area.locator("[data-slot=checkbox-root] > [aria-hidden=true]").first();
    expect(await face.evaluate((e) => getComputedStyle(e).borderTopLeftRadius)).toBe("4px");
    for (const name of ["Unavailable choice", "Unavailable switch"]) {
      const input = area.getByLabel(name, { exact: true });
      await expect(input).toBeDisabled();
      const face = input.locator("xpath=following-sibling::span");
      // Tailwind's shadow-none preserves transparent ring/shadow slots.
      // Both serializations paint no shadow; a visible layer still fails.
      const transparent = "rgba\\(0, 0, 0, 0\\) 0px 0px 0px 0px";
      await expect(face).toHaveCSS(
        "box-shadow",
        new RegExp(`^(?:none|${transparent}(?:, ${transparent})*)$`),
      );
      expect(await face.evaluate((e) => getComputedStyle(e).borderTopColor)).not.toBe(
        "rgba(0, 0, 0, 0)",
      );
    }
    const seats = area.getByRole("textbox", { name: "Material seats" });
    await expect(seats).toHaveValue(mode === "light" ? "3" : "4");
    await area.getByRole("button", { name: "More seats" }).click();
    await expect(seats).toHaveValue(mode === "light" ? "4" : "5");
    const slider = area.getByRole("slider", { name: "Material volume" });
    await slider.focus();
    await page.keyboard.press("ArrowRight");
    await expect(slider).toHaveAttribute("aria-valuenow", mode === "light" ? "65" : "66");
    await page
      .locator("#family-anatomy")
      .screenshot({ path: info.outputPath(`source-families-${mode}.png`) });
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      390,
    );
    await page
      .locator("#family-anatomy")
      .screenshot({ path: info.outputPath(`source-families-${mode}-mobile.png`) });
    await page.setViewportSize({ width: 1200, height: 1000 });
  }
});

for (const mode of ["light", "dark"] as const) {
  test(`soft raised controls keep their depth independently of documentation CSS: ${mode}`, async ({
    page,
  }, info) => {
    await page.goto("/");
    if (mode === "dark") await page.getByRole("button", { name: "Change mode" }).click();
    const soft = page.locator('#actions [data-slot="button"][data-variant="soft"]');
    const ghost = page.locator('#actions [data-slot="button"][data-variant="ghost"]');
    await expect(soft).toBeVisible();
    await expect(soft).toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)");
    await expect(soft).not.toHaveCSS("box-shadow", "none");
    await expect(ghost).toHaveClass(/shadow-none/);
    await expect(ghost).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    const raised = await soft.evaluate((element) => getComputedStyle(element).boxShadow);
    await soft.hover();
    await expect
      .poll(() => soft.evaluate((element) => getComputedStyle(element).boxShadow))
      .not.toBe(raised);
    await page.mouse.down();
    await expect
      .poll(() => soft.evaluate((element) => getComputedStyle(element).boxShadow.includes("inset")))
      .toBe(true);
    await page.screenshot({
      path: info.outputPath(`soft-pressed-${mode}.png`),
      animations: "disabled",
    });
    await page.mouse.up();
  });
}
