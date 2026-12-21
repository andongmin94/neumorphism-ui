import { exerciseControlStates } from "./state-checks.mjs";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const { expect } = createRequire(path.join(root, "../docs/package.json"))("@playwright/test");
export const expandedItems = [
  "alert-dialog",
  "popover",
  "hover-card",
  "sheet",
  "collapsible",
  "toggle",
  "toggle-group",
  "toolbar",
  "field",
  "fieldset",
  "form",
  "number-field",
  "meter",
  "combobox",
  "command",
  "context-menu",
  "drawer",
  "input-otp",
  "carousel",
  "resizable",
  "sidebar",
  "image-card",
  "marquee",
  "slider",
];

export function decorateFixture(directory) {
  const source = fs.readFileSync(
    path.join(root, "../docs/components/docs/expanded-component-preview.tsx"),
    "utf8",
  );
  fs.writeFileSync(
    path.join(directory, "src/expanded-preview.tsx"),
    source.replaceAll("@neumorphism-ui/registry/ui/", "@/design-system/ui/"),
  );
  fs.copyFileSync(
    path.join(root, "../docs/components/docs/component-preview-slugs.ts"),
    path.join(directory, "src/component-preview-slugs.ts"),
  );
  fs.writeFileSync(
    path.join(directory, "src/ref-cleanup-fixture.tsx"),
    `"use client";
import * as React from "react";
import { Button } from "@/design-system/ui/button";
import { Checkbox } from "@/design-system/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/design-system/ui/radio-group";
export function RefCleanupFixture() {
  const [mounted, setMounted] = React.useState(true);
  const [cleanups, setCleanups] = React.useState({ checkbox: 0, radio: 0 });
  const checkboxRef = React.useCallback<React.RefCallback<HTMLInputElement>>(node => {
    if (node) return () => setCleanups(current => ({ ...current, checkbox: current.checkbox + 1 }));
  }, []);
  const radioRef = React.useCallback<React.RefCallback<HTMLDivElement>>(node => {
    if (node) return () => setCleanups(current => ({ ...current, radio: current.radio + 1 }));
  }, []);
  return <section data-example="ref-cleanup" className="grid gap-4 p-5">
    <h3>Installed ref cleanup</h3>
    <Button onClick={() => setMounted(current => !current)}>{mounted ? "Unmount ref controls" : "Mount ref controls"}</Button>
    <output aria-label="Ref cleanup counts">{cleanups.checkbox} / {cleanups.radio}</output>
    {mounted ? <>
      <label><Checkbox ref={checkboxRef} />Ref checkbox</label>
      <RadioGroup ref={radioRef} defaultValue="a" aria-label="Ref choices">
        <label><RadioGroupItem value="a" />Ref option A</label>
        <label><RadioGroupItem value="b" />Ref option B</label>
      </RadioGroup>
    </> : null}
  </section>;
}
`,
  );
  fs.writeFileSync(
    path.join(directory, "src/carousel-keyboard-fixture.tsx"),
    `"use client";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/design-system/ui/carousel";
import { Input } from "@/design-system/ui/input";
import { Slider } from "@/design-system/ui/slider";
export function CarouselKeyboardFixture() {
  return <section data-example="carousel-keyboard" className="min-w-0 p-12">
    <Carousel aria-label="Editable carousel" className="mx-auto w-full max-w-sm">
      <CarouselContent>
        <CarouselItem><div className="grid gap-6 p-3"><Input aria-label="Carousel note" defaultValue="ABCDE" /><Slider defaultValue={[25]} thumbLabels={["Carousel amount"]} /></div></CarouselItem>
        <CarouselItem><p className="p-3">Second editable workspace</p></CarouselItem>
      </CarouselContent>
      <CarouselPrevious /><CarouselNext />
    </Carousel>
  </section>;
}
`,
  );
  const file = path.join(directory, "src/consumer.tsx");
  let consumer = fs.readFileSync(file, "utf8");
  consumer = consumer.replace(
    "export default function Consumer()",
    'import { ExpandedComponentPreview } from "./expanded-preview";\nimport { expandedSlugs } from "./component-preview-slugs";\nimport { CarouselKeyboardFixture } from "./carousel-keyboard-fixture";\nimport { RefCleanupFixture } from "./ref-cleanup-fixture";\nexport default function Consumer()',
  );
  consumer = consumer.replace("maxWidth: 800", "maxWidth: 1120");
  consumer = consumer.replace(
    "  </main>;",
    `
    <section className="mt-12 grid gap-6" aria-label="Interaction collection">
      <header className="grid gap-2 border-b border-[var(--border)] pb-6">
        <p className="text-xs font-semibold tracking-[0.18em] text-[var(--muted-foreground)]">NEUMORPHISM UI · INTERACTION COLLECTION</p>
        <h2 className="text-3xl font-semibold tracking-tight">Soft surfaces. Clear states.</h2>
        <p className="max-w-xl text-sm leading-relaxed text-[var(--muted-foreground)]">Raised actions, inset selection, and focused overlays. Installed source with no documentation CSS.</p>
      </header>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {expandedSlugs.map((slug, index) => <section key={slug} data-example={slug} className="flex min-h-44 min-w-0 flex-col gap-5 rounded-[var(--neu-radius-surface)] border border-[var(--border)] bg-[var(--neu-surface)] p-5 sm:p-6">
          <header className="flex items-center justify-between gap-4"><h3 className="text-sm font-semibold capitalize">{slug.replaceAll("-", " ")}</h3><span className="text-xs tabular-nums text-[var(--muted-foreground)]">{String(index + 1).padStart(2, "0")}</span></header>
          <div className="flex min-w-0 flex-1 items-center"><ExpandedComponentPreview slug={slug} /></div>
        </section>)}
      </div>
      <CarouselKeyboardFixture />
      <RefCleanupFixture />
    </section>
  </main>;`,
  );
  fs.writeFileSync(file, consumer);
}

export function assertExpandedFiles(directory, aliases) {
  for (const name of expandedItems)
    assert.ok(
      fs.existsSync(path.join(directory, aliases.ui.replace(/^@\//, "src/"), `${name}.tsx`)),
      `Installation did not finish: missing ${name}`,
    );
  assert.ok(
    fs.existsSync(path.join(directory, aliases.hooks.replace(/^@\//, "src/"), "use-mobile.ts")),
    "Installation did not finish: missing sidebar mobile hook",
  );
}

export async function exerciseExpanded(page, { target, scenario, engineName, mode, evidenceRoot }) {
  const card = (slug) => page.locator(`[data-example="${slug}"]`);
  const screenshot = async (label) => {
    const overlays = page.locator(
      "[data-slot=popover-content], [data-slot=alert-dialog-content], [data-slot=sheet-content], [data-slot=combobox-content], [data-slot=hover-card-content], [data-slot=context-menu-content], [data-slot=drawer-content]",
    );
    for (const overlay of await overlays.all())
      if (await overlay.isVisible()) await expect(overlay).toHaveCSS("opacity", "1");
    fs.mkdirSync(evidenceRoot, { recursive: true });
    await page.screenshot({
      path: path.join(evidenceRoot, `${target}-${scenario}-${engineName}-${mode}-${label}.png`),
      fullPage: false,
    });
  };
  await exerciseControlStates(page, screenshot);
  const toggle = card("toggle").getByRole("button", { name: "Pin", exact: true }).first();
  await toggle.click();
  assert.equal(await toggle.getAttribute("aria-pressed"), "true");
  await toggle.press("Space");
  assert.equal(await toggle.getAttribute("aria-pressed"), "false");
  assert.ok(await card("toggle").getByRole("button", { name: "Locked" }).isDisabled());
  const group = card("toggle-group");
  await group.getByRole("button", { name: "Left", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(group.getByRole("button", { name: "Center", exact: true })).toBeFocused();
  await page.keyboard.press("Space");
  assert.equal(
    await group.getByRole("button", { name: "Center", exact: true }).getAttribute("aria-pressed"),
    "true",
  );
  const disclosure = card("collapsible").getByRole("button");
  await disclosure.press("Enter");
  assert.equal(await disclosure.getAttribute("aria-expanded"), "true");
  assert.ok(
    await card("collapsible")
      .getByText("Reveal optional settings without changing the defaults.")
      .isVisible(),
  );
  await disclosure.press("Space");
  assert.equal(await disclosure.getAttribute("aria-expanded"), "false");

  const popoverTrigger = card("popover").getByRole("button");
  await popoverTrigger.press("Enter");
  await page.locator('[data-slot="popover-content"]').waitFor();
  await screenshot("popover");
  await page.keyboard.press("Escape");
  await page.locator('[data-slot="popover-content"]').waitFor({ state: "hidden" });
  await expect(popoverTrigger).toBeFocused();

  await card("alert-dialog").getByRole("button", { name: "Delete draft", exact: true }).click();
  const alert = page.getByRole("alertdialog");
  await alert.waitFor();
  await expect(alert.getByRole("button", { name: "Go back", exact: true })).toBeFocused();
  await page.mouse.click(2, 2);
  assert.ok(await alert.isVisible(), "outside press dismissed a destructive confirmation");
  await screenshot("alert-dialog");
  await alert.getByRole("button", { name: "Delete draft", exact: true }).click();
  await alert.waitFor({ state: "hidden" });
  assert.equal(await card("alert-dialog").getByRole("status").textContent(), "Draft deleted.");

  await card("sheet").getByRole("button").click();
  const sheet = page.locator('[data-slot="sheet-content"]');
  await sheet.waitFor();
  await expect(sheet).not.toHaveAttribute("data-starting-style", "");
  const bounds = await sheet.boundingBox();
  const viewport = page.viewportSize();
  assert.ok(
    bounds &&
      bounds.x >= -1 &&
      bounds.x + bounds.width <= viewport.width + 1 &&
      bounds.height <= viewport.height + 1,
  );
  await screenshot("sheet");
  await page.keyboard.press("Escape");
  await sheet.waitFor({ state: "hidden" });

  const combo = card("combobox").getByRole("combobox");
  await combo.fill("Se");
  await page.getByRole("option", { name: "Seoul", exact: true }).waitFor();
  await combo.press("ArrowDown");
  await combo.press("Enter");
  assert.equal(await combo.inputValue(), "Seoul");
  await combo.fill("zzzz");
  await page.getByText("No matching cities.", { exact: true }).waitFor();
  await screenshot("combobox-empty");
  await combo.press("Escape");

  const command = card("command");
  const commandInput = command.getByRole("combobox", { name: "Search cities" });
  await commandInput.fill("Seo");
  await expect(command.getByRole("option", { name: /Seoul/ })).toBeVisible();
  await commandInput.press("ArrowDown");
  await commandInput.press("Enter");
  await expect(command.getByRole("status")).toHaveText("Seoul");

  const contextMenu = card("context-menu");
  await contextMenu.locator('[data-slot="context-menu-trigger"]').click({ button: "right" });
  const contextPopup = page.locator('[data-slot="context-menu-content"]');
  await contextPopup.waitFor();
  await expect(contextPopup.getByRole("menuitem", { name: "Undo" })).toBeVisible();
  await contextPopup.getByRole("menuitem", { name: "Undo" }).click();
  await expect(contextMenu.getByRole("status")).toHaveText("Undo");

  const drawerTrigger = card("drawer").getByRole("button", {
    name: "Profile settings",
    exact: true,
  });
  await drawerTrigger.click();
  const drawer = page.locator('[data-slot="drawer-content"]');
  await drawer.waitFor();
  // Visibility can precede Base UI's opening-frame transform in WebKit.
  await expect(drawer).not.toHaveAttribute("data-starting-style", "");
  const drawerBounds = await drawer.boundingBox();
  const drawerViewport = page.viewportSize();
  assert.ok(
    drawerBounds &&
      drawerBounds.y >= -1 &&
      drawerBounds.y + drawerBounds.height <= drawerViewport.height + 1,
  );
  await page.keyboard.press("Escape");
  await drawer.waitFor({ state: "hidden" });
  await expect(drawerTrigger).toBeFocused();

  const otpCard = card("input-otp");
  const otpInput = otpCard.getByRole("textbox", { name: "Verification code" });
  await otpInput.fill("654321");
  await expect(otpInput).toHaveValue("654321");

  const carousel = card("carousel");
  const carouselTrack = carousel.locator('[data-slot="carousel-content"] > div');
  const transformBefore = await carouselTrack.evaluate(
    (element) => getComputedStyle(element).transform,
  );
  const nextSlide = carousel.getByRole("button", { name: "Next slide" });
  await expect(nextSlide).toBeEnabled();
  await nextSlide.click();
  await expect
    .poll(async () => carouselTrack.evaluate((element) => getComputedStyle(element).transform))
    .not.toBe(transformBefore);
  await expect(carousel.getByRole("button", { name: "Previous slide" })).toBeEnabled();

  const keyboardCarousel = card("carousel-keyboard");
  const carouselNote = keyboardCarousel.getByRole("textbox", {
    name: "Carousel note",
    exact: true,
  });
  await carouselNote.fill("ABCDE");
  await carouselNote.press("ArrowLeft");
  assert.equal(
    await carouselNote.evaluate((element) => element.selectionStart),
    4,
    "Carousel must preserve text cursor navigation",
  );
  const carouselAmount = keyboardCarousel.getByRole("slider", {
    name: "Carousel amount",
    exact: true,
  });
  await carouselAmount.press("ArrowRight");
  await expect(carouselAmount).toHaveAttribute("aria-valuenow", "26");
  await expect(
    keyboardCarousel.getByRole("button", { name: "Previous slide", exact: true }),
  ).toBeDisabled();
  await keyboardCarousel
    .getByRole("button", { name: "Next slide", exact: true })
    .press("ArrowRight");
  await expect(
    keyboardCarousel.getByRole("button", { name: "Previous slide", exact: true }),
  ).toBeEnabled();

  const resizable = card("resizable");
  const separator = resizable.getByRole("separator");
  const sizeBefore = Number(await separator.getAttribute("aria-valuenow"));
  await separator.focus();
  await page.keyboard.press("ArrowRight");
  await expect
    .poll(async () => Number(await separator.getAttribute("aria-valuenow")))
    .not.toBe(sizeBefore);

  const sidebar = card("sidebar");
  const sidebarTrigger = sidebar.getByRole("button", { name: "Toggle sidebar", exact: true });
  if ((page.viewportSize()?.width ?? 0) < 768) {
    await sidebarTrigger.click();
    const mobileSidebar = page.locator('[data-sidebar="sidebar"][data-mobile="true"]');
    await mobileSidebar.waitFor();
    await expect(mobileSidebar).toHaveCSS("width", "288px");
    await expect(mobileSidebar.locator('[data-slot="sidebar-group-label"]')).not.toHaveClass(
      /sr-only/,
    );
    await page.keyboard.press("Escape");
    await mobileSidebar.waitFor({ state: "hidden" });
    await expect(sidebarTrigger).toBeFocused();
  } else {
    await expect(sidebarTrigger).toHaveAttribute("aria-expanded", "true");
    const desktopSidebar = sidebar.locator('aside[data-slot="sidebar"]');
    const widthBefore = await desktopSidebar.evaluate(
      (element) => element.getBoundingClientRect().width,
    );
    await sidebarTrigger.click();
    await expect(sidebarTrigger).toHaveAttribute("aria-expanded", "false");
    await expect
      .poll(async () => desktopSidebar.evaluate((element) => element.getBoundingClientRect().width))
      .toBeLessThan(widthBefore);
    await sidebarTrigger.click();
    await expect(sidebarTrigger).toHaveAttribute("aria-expanded", "true");
  }

  const refs = card("ref-cleanup");
  await refs.getByRole("checkbox", { name: "Ref checkbox", exact: true }).check();
  await expect(refs.getByRole("checkbox", { name: "Ref checkbox", exact: true })).toBeChecked();
  await refs.getByRole("radio", { name: "Ref option B", exact: true }).check();
  await expect(refs.getByRole("radio", { name: "Ref option B", exact: true })).toBeChecked();
  await refs.getByRole("button", { name: "Unmount ref controls", exact: true }).click();
  await expect(refs.getByRole("status", { name: "Ref cleanup counts", exact: true })).toHaveText(
    "1 / 1",
  );
  await expect(refs.getByRole("checkbox")).toHaveCount(0);
  await expect(refs.getByRole("radiogroup")).toHaveCount(0);

  const imageCard = card("image-card");
  await expect(imageCard.getByRole("img")).toHaveAttribute("alt", /gradient/i);
  await expect(imageCard.locator('[data-slot="image-card-caption"]')).toContainText(
    "12 components",
  );

  const marquee = card("marquee");
  const marqueeToggle = marquee.locator('[data-slot="marquee-toggle"]');
  const originalMotion = await page.evaluate(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(marqueeToggle).toHaveAccessibleName("Pause animation");
  await marqueeToggle.click();
  await expect(marquee.locator('[data-slot="marquee-track"]')).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  await expect(marqueeToggle).not.toHaveAttribute("aria-pressed");
  await expect(marqueeToggle).toHaveAccessibleName("Resume animation");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(marqueeToggle).toBeHidden();
  await expect(marquee.locator('[data-slot="marquee-track"]')).toHaveCSS("animation-name", "none");
  const visibleItems = marquee.locator('[data-slot="marquee-items"] [data-slot="marquee-item"]');
  await expect(visibleItems).toHaveCount(4);
  for (const item of await visibleItems.all()) await expect(item).toBeInViewport();
  await page.emulateMedia({ reducedMotion: originalMotion ? "reduce" : "no-preference" });

  const number = card("number-field");
  await number.getByRole("button", { name: "Increase seats" }).click();
  const numberInput = number.locator('[data-slot="number-field-input"]');
  assert.equal(await numberInput.inputValue(), "4");
  await numberInput.fill("8");
  await numberInput.press("Tab");
  assert.ok(await number.getByRole("button", { name: "Increase seats" }).isDisabled());
  await numberInput.press("ArrowDown");
  assert.equal(await numberInput.inputValue(), "7");

  const form = card("form");
  const input = form.getByRole("textbox");
  await input.fill("");
  await form.getByRole("button", { name: "Save changes" }).click();
  await form.getByText("Enter a name.", { exact: true }).waitFor();
  assert.equal(await input.getAttribute("aria-invalid"), "true");
  await screenshot("form-error");
  await input.fill("Min");
  await form.getByRole("button", { name: "Save changes" }).click();
  await expect(form.getByRole("status")).toHaveText("Local example saved.");
  await input.fill("Uncommitted");
  await form.getByRole("button", { name: "Reset" }).click();
  assert.equal(await input.inputValue(), "Min");

  const toolbar = card("toolbar");
  await toolbar.getByRole("button", { name: "Undo" }).focus();
  await page.keyboard.press("ArrowRight");
  const disabledRedo = toolbar.getByRole("button", { name: "Redo", exact: true });
  await expect(disabledRedo).toBeFocused();
  await expect(disabledRedo).toHaveAttribute("aria-disabled", "true");
  await page.keyboard.press("Space");
  assert.equal(await toolbar.getByRole("status").textContent(), "");
  await page.keyboard.press("ArrowRight");
  await expect(toolbar.getByRole("button", { name: "Save changes", exact: true })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(toolbar.getByRole("status")).toHaveText("Local example saved.");
  assert.equal(await card("meter").getByRole("meter").getAttribute("aria-valuenow"), "64");

  await card("hover-card").getByRole("link").hover();
  await page.locator('[data-slot="hover-card-content"]').waitFor();
  await screenshot("hover-card");
  await page.mouse.move(0, 0);
  await page.locator('[data-slot="hover-card-content"]').waitFor({ state: "hidden" });
  assert.ok(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    "expanded components overflow horizontally",
  );
  await page.evaluate(() => window.scrollTo(0, 0));

  // These captures deliberately cover both modes at the same desktop width too;
  // the main scenarios separately exercise mobile-dark interaction behavior.
  if (target === "vite" && scenario === "fresh" && engineName === "chromium" && mode === "light") {
    const initialTheme = await page.evaluate(() => ({
      css: document.documentElement.style.cssText,
      className: document.documentElement.className,
    }));
    for (const preset of ["air", "lavender", "sage", "clay", "graphite"])
      for (const themeMode of ["light", "dark"]) {
        const item = JSON.parse(
          fs.readFileSync(path.join(root, `public/r/style-${preset}.json`), "utf8"),
        );
        await page.evaluate(
          ({ tokens, dark }) => {
            document.documentElement.classList.toggle("dark", dark);
            for (const [name, value] of Object.entries(tokens))
              document.documentElement.style.setProperty(`--${name}`, value);
          },
          { tokens: item.cssVars[themeMode], dark: themeMode === "dark" },
        );
        await page.screenshot({
          path: path.join(evidenceRoot, `collection-${preset}-${themeMode}.png`),
          fullPage: true,
        });
      }
    await page.evaluate(({ css, className }) => {
      document.documentElement.style.cssText = css;
      document.documentElement.className = className;
    }, initialTheme);
  }
}
