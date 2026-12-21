import { expect, test, type Locator } from "@playwright/test";

test("runtime regressions: nested accordion styling follows each item's own open state", async ({
  page,
}) => {
  await page.goto("/runtime-controls.html?mode=light");
  const fixture = page.getByTestId("nested-accordion");
  const outer = fixture.getByTestId("outer-accordion-item");
  const outerTrigger = fixture.getByRole("button", { name: "Outer details", exact: true });
  const innerTrigger = fixture.getByRole("button", {
    name: "Inner details",
    exact: true,
    includeHidden: true,
  });
  await expect(outerTrigger).toHaveAttribute("aria-expanded", "false");
  await expect(innerTrigger).toHaveAttribute("aria-expanded", "true");
  await expect(innerTrigger).toBeHidden();
  await expect(outer).toHaveCSS("box-shadow", "none");
  await expect(outer).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");

  await outerTrigger.click();
  await expect(outerTrigger).toHaveAttribute("aria-expanded", "true");
  await expect(innerTrigger).toBeVisible();
  await expect(outer).not.toHaveCSS("box-shadow", "none");
  await expect(outer).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");

  await outerTrigger.click();
  await expect(outerTrigger).toHaveAttribute("aria-expanded", "false");
  await expect(innerTrigger).toHaveAttribute("aria-expanded", "true");
  await expect(innerTrigger).toBeHidden();
  await expect(outer).toHaveCSS("box-shadow", "none");
  await expect(outer).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");

  await outerTrigger.click();
  await expect(innerTrigger).toBeVisible();
  await expect(innerTrigger).toHaveAttribute("aria-expanded", "true");
  await innerTrigger.click();
  await expect(innerTrigger).toHaveAttribute("aria-expanded", "false");
  await expect(outerTrigger).toHaveAttribute("aria-expanded", "true");
  await expect(outer).not.toHaveCSS("box-shadow", "none");
});

for (const direction of ["ltr", "rtl"] as const) {
  test(`runtime regressions: Calendar around ${direction} keeps navigation beside its caption`, async ({
    page,
  }) => {
    await page.goto("/runtime-controls.html?mode=light");
    const fixture = page.getByTestId(`calendar-around-${direction}`);
    const calendar = fixture.locator('[data-slot="calendar"]');
    const caption = calendar.getByRole("status");
    const previous = calendar.getByRole("button", {
      name: "Go to the Previous Month",
      exact: true,
    });
    const next = calendar.getByRole("button", { name: "Go to the Next Month", exact: true });
    await expect(caption).toHaveText("November 2026");
    const captionBox = (await caption.boundingBox())!;
    const previousBox = (await previous.boundingBox())!;
    const nextBox = (await next.boundingBox())!;
    for (const button of [previousBox, nextBox]) {
      expect(
        Math.abs(button.y + button.height / 2 - captionBox.y - captionBox.height / 2),
      ).toBeLessThanOrEqual(3);
    }
    const start = direction === "ltr" ? previousBox : nextBox;
    const end = direction === "ltr" ? nextBox : previousBox;
    expect(start.x + start.width).toBeLessThanOrEqual(captionBox.x);
    expect(end.x).toBeGreaterThanOrEqual(captionBox.x + captionBox.width);

    await next.click();
    await expect(caption).toHaveText("December 2026");
    await previous.click();
    await expect(caption).toHaveText("November 2026");
    const selected = calendar.locator('[data-day="2026-11-23"] button');
    const following = calendar.locator('[data-day="2026-11-24"] button');
    await selected.focus();
    await selected.press(direction === "rtl" ? "ArrowLeft" : "ArrowRight");
    await expect(following).toBeFocused();
    await following.press("Enter");
    await expect(calendar.locator('[data-day="2026-11-24"]')).toHaveAttribute(
      "data-selected",
      "true",
    );
    await expect(fixture.getByTestId("calendar-selection")).toHaveText("24");
  });
}

for (const direction of ["ltr", "rtl"] as const) {
  for (const navLayout of ["default", "after"] as const) {
    test(`runtime regressions: Calendar ${navLayout} ${direction} follows visual navigation order`, async ({
      page,
    }) => {
      await page.goto("/runtime-controls.html?mode=light");
      const calendar = page
        .getByTestId(`calendar-${navLayout}-${direction}`)
        .locator('[data-slot="calendar"]');
      const previous = calendar.getByRole("button", {
        name: "Go to the Previous Month",
        exact: true,
      });
      const next = calendar.getByRole("button", { name: "Go to the Next Month", exact: true });
      await expect(calendar.getByRole("status")).toHaveText("November 2026");
      for (const [button, pointsRight] of [
        [previous, direction === "rtl"],
        [next, direction === "ltr"],
      ] as const) {
        const delta = await button.locator("svg polygon").evaluate((polygon: SVGPolygonElement) => {
          const transform = polygon.getScreenCTM()!;
          const edge = polygon.points.getItem(0).matrixTransform(transform);
          const tip = polygon.points.getItem(1).matrixTransform(transform);
          return tip.x - edge.x;
        });
        expect(Math.abs(delta)).toBeGreaterThan(0);
        expect(delta > 0).toBe(pointsRight);
      }
      if (navLayout === "after") {
        const month = calendar.getByRole("combobox", { name: "Choose the Month", exact: true });
        const year = calendar.getByRole("combobox", { name: "Choose the Year", exact: true });
        const controls = await Promise.all(
          [month, year, previous, next].map((control) => control.boundingBox()),
        );
        for (let i = 1; i < controls.length; i++) {
          const before = controls[i - 1]!;
          const after = controls[i]!;
          expect(
            direction === "ltr"
              ? after.x - before.x - before.width
              : before.x - after.x - after.width,
          ).toBeGreaterThanOrEqual(-1);
          expect(
            Math.abs(before.y + before.height / 2 - after.y - after.height / 2),
          ).toBeLessThanOrEqual(3);
        }
        await month.focus();
        for (const control of [year, previous, next]) {
          await page.keyboard.press("Tab");
          await expect(control).toBeFocused();
        }
        await page.keyboard.press("Enter");
      } else {
        await next.click();
      }
      await expect(calendar.getByRole("status")).toHaveText("December 2026");
      await previous.click();
      await expect(calendar.getByRole("status")).toHaveText("November 2026");
    });
  }
}

for (const { locale, label, initial, next, caption, direction } of [
  {
    locale: "fa-IR",
    direction: "rtl",
    label: "Persian date",
    initial: "۲۳ نوامبر ۲۰۲۶",
    next: "۲۴ نوامبر ۲۰۲۶",
    caption: "نوامبر 2026",
  },
  {
    locale: "th",
    direction: "ltr",
    label: "Thai date",
    initial: "23 พ.ย. 2026",
    next: "24 พ.ย. 2026",
    caption: "พฤศจิกายน 2026",
  },
]) {
  test(`runtime regressions: ${locale} DatePicker keeps its label, calendar and form date Gregorian`, async ({
    page,
  }) => {
    await page.goto("/runtime-controls.html?mode=light");
    await expect(page.locator("body")).toHaveCSS("direction", "ltr");
    const fixture = page.getByTestId(`date-picker-${locale}`);
    await expect(fixture).toHaveCSS("direction", direction);
    const trigger = fixture.getByRole("button", { name: `${label}: ${initial}`, exact: true });
    await expect(trigger).toBeVisible();
    await expect(fixture.locator('input[name="date"]')).toHaveValue("2026-11-23");
    await trigger.click();
    const popup = page.locator('[data-slot="popover-content"]');
    await expect(popup).toHaveCSS("direction", direction);
    await expect(popup.getByText(caption, { exact: true })).toBeVisible();
    await expect(popup.locator('[data-day="2026-11-23"]')).toHaveAttribute("data-selected", "true");
    const selectedDay = popup.locator('[data-day="2026-11-23"] button');
    const nextDay = popup.locator('[data-day="2026-11-24"] button');
    await selectedDay.focus();
    await selectedDay.press(direction === "rtl" ? "ArrowLeft" : "ArrowRight");
    await expect(nextDay).toBeFocused();
    await nextDay.click();
    await expect(
      fixture.getByRole("button", { name: `${label}: ${next}`, exact: true }),
    ).toBeVisible();
    await expect(fixture.locator('input[name="date"]')).toHaveValue("2026-11-24");
    expect(
      await fixture.evaluate((form) => new FormData(form as HTMLFormElement).get("date")),
    ).toBe("2026-11-24");
    const currentTrigger = fixture.getByRole("button", { name: `${label}: ${next}`, exact: true });
    const disable = fixture.getByRole("checkbox", { name: "Disable date picker" });
    await currentTrigger.click();
    await expect(popup).toBeVisible();
    await disable.evaluate((element: HTMLInputElement) => element.click());
    await expect(currentTrigger).toBeDisabled();
    await expect(popup).toBeHidden();
    expect(
      await fixture.evaluate((form) => new FormData(form as HTMLFormElement).get("date")),
    ).toBeNull();
    await disable.uncheck();
    await expect(currentTrigger).toBeEnabled();
    await expect(popup).toBeHidden();
    await expect(fixture.locator('input[name="date"]')).toHaveValue("2026-11-24");
  });
}

test("runtime regressions: InputOTP preserves read-only codes and editable transformed paste", async ({
  page,
}) => {
  await page.goto("/runtime-controls.html?mode=light");
  for (const [testId, value, changes] of [
    ["otp-readonly-paste", "1234", "0"],
    ["otp-editable-paste", "9876", "1"],
  ] as const) {
    const fixture = page.getByTestId(testId);
    const input = fixture.getByRole("textbox");
    await input.evaluate((element) => {
      const control = element as HTMLInputElement;
      control.focus();
      control.setSelectionRange(0, control.value.length);
      const clipboardData = new DataTransfer();
      clipboardData.setData("text/plain", "98-76");
      control.dispatchEvent(
        new ClipboardEvent("paste", { clipboardData, bubbles: true, cancelable: true }),
      );
    });
    await expect(input).toHaveValue(value);
    await expect(fixture.locator('[data-slot="input-otp-slot"]')).toHaveText([...value]);
    await expect(fixture.getByTestId("code-changes")).toHaveText(changes);
    await expect(fixture.getByTestId("paste-captures")).toHaveText("1");
  }
});

test("runtime regressions: InputOTP shows its placeholder only while empty", async ({ page }) => {
  await page.goto("/runtime-controls.html?mode=light");
  const fixture = page.getByTestId("otp-placeholder");
  const input = fixture.getByRole("textbox", { name: "Verification code" });
  const slots = fixture.locator('[data-slot="input-otp-slot"]');
  await expect(input).toHaveValue("");
  await expect(input).toHaveAttribute("aria-placeholder", "1234");
  await expect(slots).toHaveText(["1", "2", "3", "4"]);
  await input.fill("98");
  await expect(input).toHaveValue("98");
  await expect(slots).toHaveText(["9", "8", "", ""]);
  await input.fill("");
  await expect(slots).toHaveText(["1", "2", "3", "4"]);
});

test("runtime regressions: Toolbar groups align with their arrow-key navigation", async ({
  page,
}) => {
  await page.goto("/runtime-controls.html?mode=light");
  for (const orientation of ["horizontal", "vertical"] as const) {
    const toolbar = page.getByRole("toolbar", { name: `${orientation} actions` });
    const first = toolbar.getByRole("button", { name: "First action", exact: true });
    const second = toolbar.getByRole("button", { name: "Second action", exact: true });
    const third = toolbar.getByRole("button", { name: "Third action", exact: true });
    await expect(first).toBeVisible();
    await expect(second).toBeVisible();
    const firstBounds = (await first.boundingBox())!;
    const secondBounds = (await second.boundingBox())!;
    if (orientation === "vertical") {
      expect(secondBounds.y).toBeGreaterThanOrEqual(firstBounds.y + firstBounds.height);
      expect(
        Math.abs(secondBounds.x + secondBounds.width / 2 - firstBounds.x - firstBounds.width / 2),
      ).toBeLessThan(1);
    } else {
      expect(secondBounds.x).toBeGreaterThanOrEqual(firstBounds.x + firstBounds.width);
      expect(Math.abs(secondBounds.y - firstBounds.y)).toBeLessThan(1);
    }

    const nextKey = orientation === "vertical" ? "ArrowDown" : "ArrowRight";
    const previousKey = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
    await first.focus();
    await first.press(nextKey);
    await expect(second).toBeFocused();
    await second.press(nextKey);
    await expect(third).toBeFocused();
    await third.press(previousKey);
    await expect(second).toBeFocused();
  }
});

test("runtime regressions: ResizableHandle preserves custom children and the optional default grip", async ({
  page,
}) => {
  await page.goto("/runtime-controls.html?mode=light");
  for (const withHandle of [false, true])
    for (const custom of [false, true]) {
      const handle = page.getByTestId(`resizable-${withHandle}-${custom}`).getByRole("separator");
      await expect(handle).toBeVisible();
      if (custom) await expect(handle.getByTestId("custom-handle")).toHaveText("↔");
      else await expect(handle.getByTestId("custom-handle")).toHaveCount(0);
      await expect(handle.locator("svg")).toHaveCount(!custom && withHandle ? 1 : 0);
    }
});

test("runtime regressions: ContextMenu labels name their groups and preserve native composition", async ({
  page,
}) => {
  await page.goto("/refinement.html");
  const trigger = page.getByText("Context options", { exact: true });
  const popup = page.locator('[data-slot="context-menu-content"]');
  await trigger.click({ button: "right" });
  const density = popup.getByRole("group", { name: "Density", exact: true });
  const actions = popup.getByRole("group", { name: "Document actions", exact: true });
  await expect(density).toBeVisible();
  await expect(actions).toBeVisible();
  const generatedId = await density.locator('[data-slot="context-menu-label"]').getAttribute("id");
  expect(generatedId).toBeTruthy();
  expect(generatedId).not.toBe("context-actions-label");
  await expect(density).toHaveAttribute("aria-labelledby", generatedId!);
  await expect(actions).toHaveAttribute("aria-labelledby", "context-actions-label");
  const customLabel = actions.locator("span#context-actions-label");
  await expect(customLabel).toHaveAttribute("data-ref-label", "linked");
  await expect(customLabel).toHaveClass(/font-bold/);
  await density.getByRole("menuitemradio", { name: "Compact", exact: true }).press("Enter");
  await expect(popup).toBeHidden();
  await expect(page.getByTestId("menu-value")).toHaveText("compact / No action");
  await trigger.click({ button: "right" });
  await expect(density).toBeVisible();
  await expect(actions).toBeVisible();
  await expect(
    density.getByRole("menuitemradio", { name: "Compact", exact: true }),
  ).toHaveAttribute("aria-checked", "true");
});

for (const scope of ["global", "local"] as const)
  for (const dir of ["ltr", "rtl"] as const)
    for (const side of ["default", "right"] as const) {
      test(`runtime regressions: ${scope} ${dir} menus respect ${side} placement and keyboard direction`, async ({
        page,
      }) => {
        await page.setViewportSize({ width: 1440, height: 1000 });
        await page.goto(`/refinement.html?dir=${dir}&side=${side}&scope=${scope}`);
        await expect(page.locator("html")).toHaveCSS("direction", scope === "local" ? "ltr" : dir);
        await expect(page.locator("body")).toHaveCSS("direction", scope === "local" ? "ltr" : dir);
        await expect(page.locator("main")).toHaveCSS("direction", dir);
        const opensRight = side === "right" || dir === "ltr";
        const dataSide = side === "right" ? "right" : "inline-end";
        const openKey = dir === "rtl" ? "ArrowLeft" : "ArrowRight";
        const closeKey = dir === "rtl" ? "ArrowRight" : "ArrowLeft";

        for (const kind of ["dropdown", "context"] as const) {
          const popup = page.locator(`[data-slot="${kind}-menu-content"]`);
          if (kind === "dropdown") {
            await page
              .getByRole("button", { name: "Display options", exact: true })
              .press("ArrowDown");
          } else {
            const trigger = page.getByText("Context options", { exact: true });
            const bounds = (await trigger.boundingBox())!;
            const pointerX = bounds.x + bounds.width / 2;
            await trigger.click({
              button: "right",
              position: { x: bounds.width / 2, y: bounds.height / 2 },
            });
            await expect(popup).toBeVisible();
            await expect(popup).toHaveAttribute("data-side", dataSide);
            const menu = (await popup.boundingBox())!;
            // Both sides fit, so collision handling cannot mask the preferred side.
            expect(pointerX).toBeGreaterThan(menu.width + 16);
            expect(1440 - pointerX).toBeGreaterThan(menu.width + 16);
            if (opensRight) expect(menu.x).toBeGreaterThan(pointerX);
            else expect(menu.x + menu.width).toBeLessThan(pointerX);
          }

          await expect(popup).toBeVisible();
          await expect(popup).toHaveCSS("direction", dir);
          await expect(popup.locator("..")).toHaveCSS("direction", dir);
          expect(await popup.evaluate((element) => element.closest("main"))).toBeNull();
          if (kind === "dropdown") {
            const anchor = (await page
              .getByRole("button", { name: "Display options", exact: true })
              .boundingBox())!;
            const menu = (await popup.boundingBox())!;
            expect(Math.abs(anchor.width - menu.width)).toBeGreaterThan(4);
            expect(
              Math.abs(
                dir === "rtl" ? anchor.x + anchor.width - menu.x - menu.width : anchor.x - menu.x,
              ),
            ).toBeLessThanOrEqual(1);
          }
          const selected = popup.getByRole("menuitemradio", { name: "Comfortable", exact: true });
          const row = (await selected.boundingBox())!;
          const mark = (await selected.locator("svg").boundingBox())!;
          expect(
            dir === "rtl" ? mark.x > row.x + row.width / 2 : mark.x < row.x + row.width / 2,
          ).toBe(true);
          const trigger = popup.getByRole("menuitem", { name: "More options", exact: true });
          await expect(trigger.locator("svg")).toHaveCSS(
            "rotate",
            dir === "rtl" ? "180deg" : "none",
          );
          await trigger.focus();
          await trigger.press(openKey);
          const submenu = page.locator(`[data-slot="${kind}-menu-sub-content"]`);
          await expect(submenu).toBeVisible();
          await expect(submenu).toHaveCSS("direction", dir);
          await expect(submenu.locator("..")).toHaveCSS("direction", dir);
          await expect(submenu).toHaveAttribute("data-side", dataSide);
          const anchor = (await trigger.boundingBox())!;
          const menu = (await submenu.boundingBox())!;
          expect(anchor.x).toBeGreaterThan(menu.width + 16);
          expect(1440 - anchor.x - anchor.width).toBeGreaterThan(menu.width + 16);
          if (opensRight) expect(menu.x).toBeGreaterThan(anchor.x + anchor.width);
          else expect(menu.x + menu.width).toBeLessThan(anchor.x);

          const item = submenu.getByRole("menuitem", { name: "Copy link", exact: true });
          await expect(item).toBeFocused();
          await item.press(closeKey);
          await expect(submenu).toBeHidden();
          await expect(trigger).toBeFocused();
          await expect(popup).toBeVisible();
          await trigger.press(openKey);
          await item.press("Enter");
          await expect(popup).toBeHidden();
          await expect(page.getByTestId("menu-value")).toContainText("Copied");
        }
      });
    }

for (const dir of ["ltr", "rtl"] as const) {
  test(`runtime regressions: local ${dir} Combobox preserves popup direction and keyboard choice`, async ({
    page,
  }) => {
    await page.goto(`/refinement.html?dir=${dir}&scope=local`);
    await expect(page.locator("html")).toHaveCSS("direction", "ltr");
    await expect(page.locator("body")).toHaveCSS("direction", "ltr");
    const input = page.getByRole("combobox", { name: "Choose city", exact: true });
    await expect(input).toHaveCSS("direction", dir);
    await input.click();
    const popup = page.locator('[data-slot="combobox-content"]');
    await expect(popup).toBeVisible();
    await expect(popup).toHaveCSS("direction", dir);
    await expect(popup.locator("..")).toHaveCSS("direction", dir);
    expect(await popup.evaluate((element) => element.closest("main"))).toBeNull();
    const selected = popup.getByRole("option", { name: "Seoul", exact: true });
    await expect(selected).toHaveAttribute("aria-selected", "true");
    const row = (await selected.boundingBox())!;
    const mark = (await selected.locator("svg").boundingBox())!;
    expect(dir === "rtl" ? mark.x > row.x + row.width / 2 : mark.x < row.x + row.width / 2).toBe(
      true,
    );
    await input.fill("Tokyo");
    const next = popup.getByRole("option", { name: "Tokyo", exact: true });
    await expect(next).toBeVisible();
    await input.press("ArrowDown");
    await expect(next).toHaveAttribute("data-highlighted", "");
    await input.press("Enter");
    await expect(popup).toBeHidden();
    await expect(input).toHaveValue("Tokyo");
    await expect(input).toBeFocused();
    await expect(page.getByTestId("city-value")).toHaveText("Tokyo");
  });
}

test("runtime regressions: Combobox respects available width below its preferred minimum", async ({
  page,
}) => {
  await page.setViewportSize({ width: 192, height: 840 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/refinement.html?scope=local&overlay=combobox");
  const input = page.getByRole("combobox", { name: "Choose a city", exact: true });
  await input.fill("Tokyo");
  const popup = page.locator('[data-slot="combobox-content"]');
  await expect(popup).toBeVisible();
  await expect
    .poll(() =>
      popup.evaluate((element) => {
        const bounds = element.getBoundingClientRect();
        return Math.max(
          bounds.width - parseFloat(getComputedStyle(element).maxWidth),
          -bounds.left,
          bounds.right - innerWidth,
        );
      }),
    )
    .toBeLessThanOrEqual(1);
  await input.press("ArrowDown");
  await input.press("Enter");
  await expect(input).toHaveValue("Tokyo");
  await expect(popup).toBeHidden();
});

test("runtime regressions: Carousel buttons preserve caller children, compose clicks and honor cancellation", async ({
  page,
}) => {
  await page.goto("/runtime-controls.html?mode=light");
  for (const orientation of ["horizontal", "vertical"] as const) {
    const fixture = page.getByTestId(`carousel-${orientation}`);
    const current = fixture.getByRole("status", { name: "Current slide", exact: true });
    const clicks = fixture.getByRole("status", { name: "Navigation clicks", exact: true });
    const previous = fixture.getByRole("button", { name: "Previous slide", exact: true });
    const next = fixture.getByRole("button", { name: "Next slide", exact: true });
    const cancel = fixture.getByRole("checkbox", {
      name: "Prevent carousel navigation",
      exact: true,
    });
    if (orientation === "horizontal") {
      await expect(previous.getByTestId("custom-previous")).toHaveText("Back");
      await expect(previous.locator("svg")).toHaveCount(0);
      await expect(next.getByTestId("custom-next")).toBeVisible();
      await expect(next.locator("svg")).toHaveCount(1);
    } else {
      await expect(previous.locator('svg[aria-hidden="true"]')).toHaveCount(1);
      await expect(next.locator('svg[aria-hidden="true"]')).toHaveCount(1);
    }
    await expect(previous).toBeDisabled();
    const lock = fixture.getByRole("checkbox", { name: "Lock navigation buttons", exact: true });
    await lock.check();
    await expect(previous).toBeDisabled();
    await expect(next).toBeDisabled();
    await lock.uncheck();
    await expect(previous).toBeDisabled();
    await expect(next).toBeEnabled();
    await next.click();
    await expect(current).toHaveText("1");
    await expect(clicks).toHaveText('{"previous":0,"next":1}');
    await expect(next).toBeDisabled();
    await cancel.check();
    await previous.click();
    await expect(current).toHaveText("1");
    await expect(clicks).toHaveText('{"previous":1,"next":1}');
    await cancel.uncheck();
    await previous.click();
    await expect(current).toHaveText("0");
    await expect(clicks).toHaveText('{"previous":2,"next":1}');
    await cancel.check();
    await next.click();
    await expect(current).toHaveText("0");
    await expect(clicks).toHaveText('{"previous":2,"next":2}');
  }
});

test("runtime regressions: Carousel keeps RTL gutters, controls and slide boundaries aligned", async ({
  page,
}) => {
  await page.goto("/runtime-controls.html?mode=light");
  for (const orientation of ["horizontal", "vertical"] as const)
    for (const direction of ["ltr", "rtl"] as const) {
      const fixture = page.getByTestId(
        `carousel-${orientation}${direction === "rtl" ? "-rtl" : ""}`,
      );
      const carousel = fixture.getByRole("region", {
        name: `${orientation} workspace`,
        exact: true,
      });
      const current = fixture.getByRole("status", { name: "Current slide", exact: true });
      const previous = fixture.getByRole("button", { name: "Previous slide", exact: true });
      const next = fixture.getByRole("button", { name: "Next slide", exact: true });
      const track = carousel.locator(':scope > [data-slot="carousel-content"] > div');
      const firstSlide = track.locator(':scope > [data-slot="carousel-item"]').first();
      const previousBounds = (await previous.boundingBox())!;
      const nextBounds = (await next.boundingBox())!;
      await expect(carousel).toHaveCSS("direction", direction);
      await expect(previous).toBeDisabled();
      await expect(next).toBeEnabled();
      if (orientation === "horizontal") {
        await expect(track).toHaveCSS("margin-inline-start", "-16px");
        await expect(firstSlide).toHaveCSS("padding-inline-start", "16px");
        expect(previousBounds.x < nextBounds.x).toBe(direction === "ltr");
        const nested = carousel.getByRole("region", { name: "Nested slides", exact: true });
        for (const label of ["Nested previous", "Nested next"]) {
          await expect(
            nested.getByRole("button", { name: label, exact: true }).locator("svg"),
          ).toHaveCSS("rotate", direction === "rtl" ? "180deg" : "none");
        }
        await expect(next.getByTestId("custom-next")).toHaveCSS("rotate", "none");
      } else {
        await expect(track).toHaveCSS("margin-top", "-16px");
        await expect(firstSlide).toHaveCSS("padding-top", "16px");
        expect(previousBounds.y).toBeLessThan(nextBounds.y);
        for (const button of [previous, next])
          await expect(button.locator("svg")).toHaveCSS("rotate", "none");
      }
      const previousKey =
        orientation === "vertical" ? "ArrowUp" : direction === "rtl" ? "ArrowRight" : "ArrowLeft";
      const nextKey =
        orientation === "vertical" ? "ArrowDown" : direction === "rtl" ? "ArrowLeft" : "ArrowRight";
      const input = fixture.getByRole("textbox", { name: "Slide input", exact: true });
      await input.fill("ABCDE");
      await input.press(nextKey);
      await expect(current).toHaveText("0");
      await expect(input).toHaveValue("ABCDE");
      await carousel.press(previousKey);
      await expect(current).toHaveText("0");
      await carousel.press(nextKey);
      await expect(current).toHaveText("1");
      await expect(next).toBeDisabled();
      await carousel.press(nextKey);
      await expect(current).toHaveText("1");
      await carousel.press(previousKey);
      await expect(current).toHaveText("0");
      await expect(previous).toBeDisabled();
    }
});

for (const mode of ["light", "dark"] as const)
  for (const width of [390, 1440]) {
    test.describe(`runtime regressions ${mode} ${width}`, () => {
      test.use({ viewport: { width, height: 900 } });
      test.beforeEach(async ({ page }) => {
        await page.goto(`/runtime-controls.html?mode=${mode}`);
        await expect(
          page.getByRole("heading", { name: "Runtime composition regressions" }),
        ).toBeVisible();
      });

      test("CMS freezes editable fields until the saved snapshot is settled", async ({ page }) => {
        const cms = page.getByTestId("cms-fixture");
        const title = cms.getByRole("textbox", { name: "Title", exact: true });
        const summary = cms.getByRole("textbox", { name: "Summary", exact: true });
        const body = cms.getByRole("textbox", { name: "Content", exact: true });
        const published = cms.getByRole("switch", { name: "Published", exact: true });
        await title.fill("Snapshot to persist");
        await summary.fill("Snapshot summary");
        await body.fill("Snapshot body");
        await cms.getByRole("button", { name: "Save", exact: true }).click();
        for (const field of [title, summary, body, published]) await expect(field).toBeDisabled();
        await expect(cms.locator("form")).toHaveAttribute("aria-busy", "true");
        await cms.getByRole("button", { name: "Complete pending save", exact: true }).click();
        await expect(cms.getByRole("status").first()).toHaveText("Saved.");
        await expect(cms.getByTestId("persisted-title")).toHaveText("Snapshot to persist");
        await expect(title).toHaveValue("Snapshot to persist");
        for (const field of [title, summary, body, published]) await expect(field).toBeEnabled();
        await title.fill("Next edit after save");
        await expect(cms.getByRole("button", { name: "Save", exact: true })).toBeEnabled();
      });

      test("CMS discards a new post and supports an empty remaining collection", async ({
        page,
      }) => {
        let cms = page.getByTestId("cms-fixture");
        await cms.getByRole("button", { name: "New post", exact: true }).click();
        await cms.getByRole("textbox", { name: "Title", exact: true }).fill("Throwaway draft");
        await cms.getByRole("button", { name: "Discard", exact: true }).click();
        await expect(cms.getByRole("textbox", { name: "Title", exact: true })).toHaveValue(
          "Saved post",
        );
        await expect(cms.getByText("Throwaway draft", { exact: true })).toHaveCount(0);
        await expect(cms.getByRole("status").first()).toHaveText("Discarded the unsaved post.");
        await expect(cms.locator('[data-slot="workspace-metrics"] dd')).toHaveText(["1", "0", "0"]);

        await page.goto(`/runtime-controls.html?mode=${mode}&empty=1`);
        cms = page.getByTestId("cms-fixture");
        await cms.getByRole("button", { name: "New post", exact: true }).first().click();
        await cms.getByRole("textbox", { name: "Title", exact: true }).fill("Only draft");
        await cms.getByRole("button", { name: "Discard", exact: true }).click();
        await expect(cms.getByRole("textbox", { name: "Title", exact: true })).toHaveCount(0);
        await expect(cms.locator('[data-slot="workspace-metrics"] dd')).toHaveText(["0", "0", "0"]);
        await cms.getByRole("button", { name: "New post", exact: true }).first().click();
        await expect(cms.getByRole("textbox", { name: "Title", exact: true })).toBeVisible();
      });

      test("Carousel leaves editing, slider and nested carousel keys with their owner", async ({
        page,
      }) => {
        const fixture = page.getByTestId("carousel-horizontal");
        const current = fixture.getByRole("status", { name: "Current slide", exact: true });
        for (const name of ["Slide input", "Slide notes"]) {
          const field = fixture.getByRole("textbox", { name, exact: true });
          await field.fill("ABCDE");
          await field.press("ArrowLeft");
          expect(
            await field.evaluate((element) => (element as HTMLInputElement).selectionStart),
          ).toBe(4);
          await expect(current).toHaveText("0");
        }
        const editable = fixture.getByRole("textbox", { name: "Editable slide text", exact: true });
        await editable.press("Home");
        await editable.press("ArrowRight");
        expect(await editable.evaluate(() => window.getSelection()?.anchorOffset)).toBe(1);
        const slider = fixture.getByRole("slider", { name: "Slide amount", exact: true });
        await slider.press("ArrowRight");
        await expect(slider).toHaveAttribute("aria-valuenow", "26");
        const nested = fixture.getByRole("region", { name: "Nested slides", exact: true });
        await nested.press("ArrowRight");
        await expect(
          nested.getByRole("button", { name: "Nested previous", exact: true }),
        ).toBeEnabled();
        await expect(current).toHaveText("0");
      });

      test("Carousel honors caller cancellation, composition and both orientation keys", async ({
        page,
      }) => {
        for (const orientation of ["horizontal", "vertical"] as const)
          for (const direction of ["ltr", "rtl"] as const) {
            const fixture = page.getByTestId(
              `carousel-${orientation}${direction === "rtl" ? "-rtl" : ""}`,
            );
            const carousel = fixture.getByRole("region", {
              name: `${orientation} workspace`,
              exact: true,
            });
            const current = fixture.getByRole("status", { name: "Current slide", exact: true });
            const nextKey =
              orientation === "vertical"
                ? "ArrowDown"
                : direction === "rtl"
                  ? "ArrowLeft"
                  : "ArrowRight";
            await fixture
              .getByRole("checkbox", { name: "Prevent carousel navigation", exact: true })
              .check();
            await carousel.press(nextKey);
            await expect(current).toHaveText("0");
            await fixture
              .getByRole("checkbox", { name: "Prevent carousel navigation", exact: true })
              .uncheck();
            await carousel.evaluate(
              (element, key) =>
                element.dispatchEvent(
                  new KeyboardEvent("keydown", {
                    key,
                    bubbles: true,
                    cancelable: true,
                    isComposing: true,
                  }),
                ),
              nextKey,
            );
            await expect(current).toHaveText("0");
            await carousel.press(nextKey);
            await expect(current).toHaveText("1");
            await carousel.press(
              orientation === "vertical"
                ? "ArrowUp"
                : direction === "rtl"
                  ? "ArrowRight"
                  : "ArrowLeft",
            );
            await expect(current).toHaveText("0");
          }
      });
    });
  }

test.setTimeout(20000);
const phase = process.env.MATERIAL_PHASE ?? "after";
async function fits(locator: Locator) {
  expect(await locator.evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(1);
}
async function visibleTarget(locator: Locator) {
  await expect(locator).toBeInViewport({ ratio: 1 });
  expect(
    await locator.evaluate((e) => {
      const r = e.getBoundingClientRect();
      const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      return !!top && e.contains(top);
    }),
  ).toBe(true);
}
for (const mode of ["light", "dark"] as const)
  for (const width of [390, 1440]) {
    test.describe(`${mode} ${width}`, () => {
      test.use({ viewport: { width, height: 900 } });
      test.beforeEach(async ({ page }) => {
        await page.goto(`/?composition=1&mode=${mode}`);
        await page.evaluate(() => document.fonts.ready);
        await expect(
          page.getByRole("heading", { name: "Details that survive composition." }),
        ).toBeVisible({ timeout: 3000 });
      });
      test.afterEach(async ({ page }, info) => {
        await page.screenshot({
          path: info.outputPath(`${phase}-composition.png`),
          fullPage: true,
          animations: "disabled",
        });
      });
      test("capture real default and open composition states", async ({ page }, info) => {
        await page.screenshot({
          path: info.outputPath(`${phase}-default.png`),
          fullPage: true,
          animations: "disabled",
        });
        await page.getByRole("button", { name: "Open composition", exact: true }).click();
        await expect(page.getByRole("dialog")).toBeVisible();
        await page.screenshot({
          path: info.outputPath(`${phase}-dialog.png`),
          animations: "disabled",
        });
        await page.keyboard.press("Escape");
        await page.getByRole("button", { name: "Open actions", exact: true }).click();
        await expect(page.locator('[data-slot="dropdown-menu-content"]')).toBeVisible();
        await page.screenshot({
          path: info.outputPath(`${phase}-menu.png`),
          animations: "disabled",
        });
        await page.getByRole("menuitem", { name: "More actions", exact: true }).focus();
        await page.keyboard.press("ArrowRight");
        await expect(page.locator('[data-slot="dropdown-menu-sub-content"]')).toBeVisible();
        await page.screenshot({
          path: info.outputPath(`${phase}-submenu.png`),
          animations: "disabled",
        });
        await page.keyboard.press("Escape");
        await page.keyboard.press("Escape");
      });
      test("native select sizes its own indicator and supports listbox and forced colors", async ({
        page,
      }, info) => {
        const single = page.getByLabel("Composition preset");
        expect((await single.boundingBox())!.width).toBe(160);
        await expect(single).toHaveCSS("height", "40px");
        expect(await single.evaluate((e) => getComputedStyle(e).backgroundImage)).toContain(
          "data:image/svg+xml",
        );
        await single.selectOption("sage");
        await expect(single).toHaveValue("sage");
        const list = page.getByRole("listbox", { name: "Review channels", exact: true });
        await list.selectOption(["release", "access"]);
        await expect(list).toHaveValues(["release", "access"]);
        expect(await list.evaluate((e) => getComputedStyle(e).backgroundImage)).not.toContain(
          "data:image/svg+xml",
        );
        await page.screenshot({
          path: info.outputPath(`${phase}-select-sizing.png`),
          fullPage: true,
          animations: "disabled",
        });
        await page.locator("main").evaluate((e) => e.setAttribute("dir", "rtl"));
        const position = await single.evaluate(
          (e) => getComputedStyle(e).backgroundPosition.split(",")[0],
        );
        expect(position).toBe("12px 50%");
        await page.locator("main").evaluate((e) => e.removeAttribute("dir"));
        await page.emulateMedia({ forcedColors: "active" });
        await expect(single).toHaveCSS("appearance", "auto");
        await expect(single).toHaveCSS("background-image", "none");
      });
      test("modal action wrapping preserves small, default and large button sizes", async ({
        page,
      }) => {
        for (const [size, height] of [
          ["sm", 32],
          ["default", 40],
          ["lg", 48],
        ] as const) {
          await page.goto(`/?composition=1&mode=${mode}&actionSize=${size}`);
          await page.getByRole("button", { name: "Open composition", exact: true }).click();
          const dialog = page
            .getByRole("dialog")
            .filter({ has: page.getByRole("textbox", { name: "Dialog name", exact: true }) });
          const footer = dialog.locator('[data-slot="dialog-footer"]');
          for (const button of await footer.getByRole("button").all())
            expect((await button.boundingBox())!.height).toBe(height);
          await footer.getByRole("button", { name: "Save", exact: true }).click();
          await page.getByRole("button", { name: "Confirm removal", exact: true }).click();
          const alert = page.getByRole("alertdialog");
          for (const button of await alert
            .locator('[data-slot="alert-dialog-footer"]')
            .getByRole("button")
            .all())
            expect((await button.boundingBox())!.height).toBe(height);
          await alert.getByRole("button", { name: "Keep", exact: true }).click();
        }
      });
      test("input gutters and baselines agree in a real form", async ({ page }) => {
        const plain = page.getByRole("textbox", { name: "Plain field", exact: true });
        const compound = page.getByRole("textbox", { name: "Compound field", exact: true });
        const inset = async (e: Locator) =>
          e.evaluate((el) => {
            const s = getComputedStyle(el);
            const r = el.getBoundingClientRect();
            const group = el.closest('[data-slot="input-group"]')?.getBoundingClientRect() ?? r;
            return {
              x: r.x + parseFloat(s.paddingLeft) + parseFloat(s.borderLeftWidth) - group.x,
              h: group.height,
              line: parseFloat(s.lineHeight),
              inside:
                r.height -
                parseFloat(s.paddingTop) -
                parseFloat(s.paddingBottom) -
                parseFloat(s.borderTopWidth) -
                parseFloat(s.borderBottomWidth),
            };
          });
        const a = await inset(plain),
          b = await inset(compound);
        await expect(compound).toHaveCSS("font-weight", "400");
        await expect(compound).toHaveCSS(
          "letter-spacing",
          await plain.evaluate((e) => getComputedStyle(e).letterSpacing),
        );
        for (const name of ["Plain notes", "Compound notes"]) {
          const notes = page.getByRole("textbox", { name, exact: true });
          await expect(notes).toHaveCSS("font-weight", "400");
          await expect(notes).toHaveCSS("line-height", "24px");
        }
        expect(b.h).toBe(a.h);
        expect(Math.abs(a.x - b.x)).toBeLessThanOrEqual(1);
        expect(b.inside).toBeGreaterThanOrEqual(b.line);
        const group = page.locator('[data-slot="number-field-group"]');
        const input = page.getByRole("textbox", { name: "Workspace seats" });
        expect((await input.boundingBox())!.width).toBeGreaterThan(
          (await group.boundingBox())!.width / 2,
        );
      });
      test("validation and read-only state do not lose their visual meaning", async ({ page }) => {
        const field = page.getByRole("textbox", { name: "Workspace name", exact: true });
        const plan = page.getByLabel("Workspace plan");
        const before = (await plan.boundingBox())!;
        const originalScroll = await page.evaluate(() => scrollY);
        await page.getByRole("button", { name: "Save workspace", exact: true }).click();
        await expect(page.locator('[data-slot="field-error"]')).toBeVisible();
        expect(
          Math.abs(
            (await plan.boundingBox())!.y +
              (await page.evaluate(() => scrollY)) -
              before.y -
              originalScroll,
          ),
        ).toBeLessThanOrEqual(width < 640 ? 100 : 1);
        await field.fill("Team workspace");
        await page.getByRole("button", { name: "Save workspace", exact: true }).click();
        await expect(page.getByText("Workspace saved", { exact: true })).toBeVisible();
        await expect(page.getByRole("textbox", { name: "Read-only identifier" })).toHaveCSS(
          "box-shadow",
          "none",
        );
        const invalid = page.getByRole("combobox", { name: "Invalid region", exact: true });
        expect(await invalid.evaluate((e) => getComputedStyle(e).borderTopColor)).toBe(
          await page.evaluate(() => {
            const e = document.createElement("span");
            e.style.color = "var(--destructive)";
            document.body.append(e);
            const c = getComputedStyle(e).color;
            e.remove();
            return c;
          }),
        );
        await fits(page.getByTestId("form-card"));
      });
      test("six OTP cells fit inside a narrow card and preserve value entry", async ({ page }) => {
        await fits(page.getByTestId("narrow-card").locator('[data-slot="card-content"]'));
        const otp = page.getByRole("textbox", { name: "Verification code" });
        await otp.fill("123456");
        await expect(otp).toHaveValue("123456");
        const slots = page.locator('[data-slot="input-otp-slot"]');
        expect(await slots.allTextContents()).toEqual(["1", "2", "3", "4", "5", "6"]);
        for (const cell of await slots.all())
          expect((await cell.boundingBox())!.width).toBeGreaterThanOrEqual(30);
        const picker = page.locator('[data-slot="date-picker"]');
        const button = picker.getByRole("button").first();
        expect((await button.boundingBox())!.height).toBe(40);
        const text = button.locator("span").first();
        expect((await text.boundingBox())!.height).toBeLessThanOrEqual(24);
      });
      test("vertical tabs keep full-height targets and leave room for panel content", async ({
        page,
      }) => {
        const card = page.getByTestId("vertical-card");
        await fits(card.locator('[data-slot="card-content"]'));
        const tabs = card.getByRole("tab");
        for (const tab of await tabs.all())
          expect((await tab.boundingBox())!.height).toBeGreaterThanOrEqual(32);
        const input = page.getByRole("textbox", { name: "Nested tab field" });
        const panel = card.getByRole("tabpanel");
        const i = (await input.boundingBox())!,
          p = (await panel.boundingBox())!;
        expect(i.x + i.width).toBeLessThanOrEqual(p.x + p.width + 1);
        await tabs.first().focus();
        await page.keyboard.press("ArrowDown");
        await expect(tabs.nth(1)).toBeFocused();
        await expect(tabs.nth(1)).toHaveAttribute("aria-disabled", "true");
        await page.keyboard.press("Enter");
        await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
        await page.keyboard.press("ArrowDown");
        await expect(tabs.last()).toBeFocused();
        await page.keyboard.press("Enter");
        await expect(page.getByText("Latest workspace activity.", { exact: true })).toBeVisible();
      });
      test("long dialog text and action labels remain inside their surfaces", async ({ page }) => {
        await page.getByRole("button", { name: "Open composition", exact: true }).click();
        const dialog = page.getByRole("dialog", {
          name: "WorkspaceDeploymentIdentifierWithoutAnyWordBreaks0123456789",
          exact: true,
        });
        await fits(dialog);
        await fits(dialog.locator('[data-slot="dialog-footer"]'));
        const save = dialog.getByRole("button", {
          name: "Save and return to workspace overview",
          exact: true,
        });
        await save.scrollIntoViewIfNeeded();
        await visibleTarget(save);
        await save.click();
        await expect(dialog).toBeHidden();
        await page.getByRole("button", { name: "Confirm removal", exact: true }).click();
        const alert = page.getByRole("alertdialog");
        await fits(alert);
        await fits(alert.locator('[data-slot="alert-dialog-footer"]'));
        await alert
          .getByRole("button", { name: "Keep this workspace and continue editing", exact: true })
          .click();
      });
      test("nested combobox and child dialog preserve parent focus and edits", async ({ page }) => {
        const trigger = page.getByRole("button", { name: "Open composition", exact: true });
        await trigger.click();
        const dialog = page.getByRole("dialog", {
          name: "WorkspaceDeploymentIdentifierWithoutAnyWordBreaks0123456789",
          exact: true,
        });
        await dialog.getByRole("textbox", { name: "Dialog name" }).fill("Unsaved local work");
        const schedule = dialog.getByRole("button", { name: "Schedule options", exact: true });
        await schedule.click();
        const region = page.getByRole("combobox", { name: "Deployment region", exact: true });
        await region.fill("Tokyo");
        const option = page.getByRole("option", { name: "Tokyo", exact: true });
        await expect(option).toBeVisible();
        await page.keyboard.press("ArrowDown");
        await expect(option).toHaveAttribute("data-highlighted", "");
        await page.keyboard.press("Enter");
        await expect(page.locator('input[name="deploymentRegion"]')).toHaveValue("Tokyo");
        await expect(page.locator('[data-slot="combobox-content"]')).toBeHidden();
        await expect(region).toHaveValue("Tokyo");
        // Base UI owns clearing a selected value on Escape before the parent dismisses.
        await page.keyboard.press("Escape");
        await expect(region).toHaveValue("");
        await expect(page.locator('input[name="deploymentRegion"]')).toHaveValue("");
        await expect(region).toBeFocused();
        await expect(schedule).toHaveAttribute("aria-expanded", "true");
        await page.keyboard.press("Escape");
        await expect(schedule).toBeFocused();
        const advanced = dialog.getByRole("button", { name: "Advanced preferences", exact: true });
        await advanced.click();
        const child = page.getByRole("dialog", { name: "Advanced preferences", exact: true });
        const close = child.getByRole("button", { name: "Back to preferences", exact: true });
        await visibleTarget(close);
        await close.click();
        await expect(advanced).toBeFocused();
        await expect(dialog.getByRole("textbox", { name: "Dialog name" })).toHaveValue(
          "Unsaved local work",
        );
        await page.keyboard.press("Escape");
        await expect(trigger).toBeFocused();
      });
      test("long menu items and submenu ends remain reachable on short screens", async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: 450 });
        const trigger = page.getByRole("button", { name: "Open actions", exact: true });
        await trigger.click();
        const root = page.locator('[data-slot="dropdown-menu-content"]');
        await fits(root);
        expect((await root.boundingBox())!.width).toBeLessThanOrEqual(width - 16);
        const sub = page.getByRole("menuitem", { name: "More actions", exact: true });
        await sub.focus();
        await page.keyboard.press("ArrowRight");
        const menu = page.locator('[data-slot="dropdown-menu-sub-content"]');
        await expect(menu).toBeVisible();
        expect((await menu.boundingBox())!.height).toBeLessThanOrEqual(434);
        await page.keyboard.press("End");
        const last = page.getByRole("menuitem", { name: "Action 24", exact: true });
        await expect(last).toBeFocused();
        await visibleTarget(last);
        await page.keyboard.press("Enter");
        await expect(page.getByText("Action 24", { exact: true })).toBeVisible();
        await expect(trigger).toBeFocused();
      });
      test("context menu scrolls its long action list without moving the page", async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: 450 });
        await page.getByText("Context actions", { exact: true }).click({ button: "right" });
        const menu = page.locator('[data-slot="context-menu-content"]');
        await expect(menu).toBeVisible();
        await fits(menu);
        expect((await menu.boundingBox())!.height).toBeLessThanOrEqual(450);
        await page.keyboard.press("End");
        const last = page.getByRole("menuitem", { name: "Context 24", exact: true });
        await expect(last).toBeFocused();
        await visibleTarget(last);
        await page.keyboard.press("Enter");
        await expect(page.getByText("Context 24", { exact: true })).toBeVisible();
      });
    });
  }
test("all presets retain composition geometry at a 320px reflow width", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 500 });
  for (const mode of ["light", "dark"]) {
    await page.goto(`/?composition=1&mode=${mode}`);
    for (const preset of ["air", "lavender", "sage", "clay", "graphite"]) {
      await page.getByLabel("Composition preset").selectOption(preset);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        320,
      );
      await fits(page.getByTestId("narrow-card"));
      await fits(page.getByTestId("vertical-card"));
    }
  }
});

for (const dir of ["ltr", "rtl"] as const) {
  for (const kind of ["popover", "hover-card", "tooltip", "navigation-menu"] as const) {
    test(`runtime regressions: local ${dir} ${kind} preserves portaled start alignment`, async ({
      page,
    }) => {
      await page.goto(`/refinement.html?scope=local&dir=${dir}&overlay=${kind}`);
      await expect(page.locator("html")).toHaveCSS("direction", "ltr");
      await expect(page.locator("body")).toHaveCSS("direction", "ltr");
      const trigger = page.getByTestId("overlay-trigger");
      await expect(trigger).toHaveCSS("direction", dir);
      if (kind === "popover") await trigger.press("Enter");
      else if (kind === "navigation-menu") await trigger.press("ArrowDown");
      else await trigger.focus();
      const popup = page.getByTestId("overlay-popup");
      await expect(popup).toBeVisible();
      await expect(popup).toHaveCSS("direction", dir);
      await expect(popup.locator("..")).toHaveCSS("direction", dir);
      expect(await popup.evaluate((element) => element.closest("main"))).toBeNull();
      await expect(popup).toHaveAttribute("data-align", "start");
      await expect
        .poll(async () => {
          const anchor = (await trigger.boundingBox())!;
          const panel = (await popup.boundingBox())!;
          const offset = Math.abs(
            dir === "rtl" ? anchor.x + anchor.width - panel.x - panel.width : anchor.x - panel.x,
          );
          const expected = kind === "navigation-menu" ? 8 : anchor.width / 20;
          return Math.abs(offset - expected);
        })
        .toBeLessThanOrEqual(1);
      if (kind === "popover" || kind === "hover-card") {
        await expect
          .poll(async () => {
            const anchor = (await trigger.boundingBox())!;
            const panel = (await popup.boundingBox())!;
            const gap =
              (await popup.getAttribute("data-side")) === "top"
                ? anchor.y - panel.y - panel.height
                : panel.y - anchor.y - anchor.height;
            return Math.abs(gap - anchor.width / 10);
          })
          .toBeLessThanOrEqual(1);
      }
      const anchor = (await trigger.boundingBox())!;
      const panel = (await popup.boundingBox())!;
      expect(Math.abs(anchor.width - panel.width)).toBeGreaterThan(4);
      expect(anchor.x).toBeGreaterThan(panel.width);
      expect(1200 - anchor.x - anchor.width).toBeGreaterThan(panel.width);
      if (kind === "popover") {
        await popup.getByRole("button", { name: "Dismiss popover" }).press("Enter");
        await expect(trigger).toBeFocused();
      } else if (kind === "navigation-menu") {
        await popup.getByRole("link", { name: "Visit destination" }).press("Enter");
        await expect(page.getByTestId("overlay-action")).toHaveText("navigated");
        // Native links keep the menu open unless closeOnClick is enabled.
        await expect(popup).toBeVisible();
        const longLink = popup.getByRole("link", { name: "workspace_".repeat(12), exact: true });
        await expect(longLink).toBeVisible();
        for (const element of [popup, longLink]) {
          expect(
            await element.evaluate((node) => node.scrollWidth - node.clientWidth),
          ).toBeLessThanOrEqual(1);
        }
        await longLink.press("Enter");
        await expect(popup).toBeHidden();
      } else await trigger.press("Escape");
      await expect(popup).toBeHidden();
    });
  }

  for (const kind of ["dialog", "sheet", "alert-dialog", "drawer"] as const) {
    test(`runtime regressions: local ${dir} ${kind} keeps content and close controls in its direction`, async ({
      page,
    }) => {
      await page.goto(`/refinement.html?scope=local&dir=${dir}&overlay=${kind}`);
      await expect(page.locator("body")).toHaveCSS("direction", "ltr");
      const trigger = page.getByTestId("overlay-trigger");
      await trigger.press("Enter");
      const popup = page.getByTestId("overlay-popup");
      await expect(popup).toBeVisible();
      await expect(popup).toHaveCSS("direction", dir);
      expect(await popup.evaluate((element) => element.closest("main"))).toBeNull();
      const close = popup.getByRole("button", {
        name: kind === "alert-dialog" ? "Confirm alert" : `Dismiss ${kind}`,
      });
      if (kind === "dialog" || kind === "sheet") {
        const header = popup.locator('[data-slot="dialog-header"]');
        await expect(header).toHaveCSS("text-align", "start");
        const panel = (await popup.boundingBox())!;
        const control = (await close.boundingBox())!;
        expect(
          dir === "rtl"
            ? control.x < panel.x + panel.width / 2
            : control.x > panel.x + panel.width / 2,
        ).toBe(true);
        if (kind === "dialog") await expect(header).toHaveCSS("padding-inline-end", "48px");
        else await expect(popup).toHaveAttribute("data-side", "right");
      } else if (kind === "drawer") {
        await expect(popup.locator('[data-slot="drawer-header"]')).toHaveCSS("text-align", "start");
      }
      await close.press("Enter");
      await expect(popup).toBeHidden();
      await expect(trigger).toBeFocused();
      if (kind === "alert-dialog")
        await expect(page.getByTestId("overlay-action")).toHaveText("confirmed");
    });
  }

  test(`runtime regressions: local ${dir} toast uses the logical end edge and outward dismissal`, async ({
    page,
  }) => {
    await page.goto(`/refinement.html?scope=local&dir=${dir}&overlay=toast`);
    await expect(page.locator("body")).toHaveCSS("direction", "ltr");
    const trigger = page.getByTestId("overlay-trigger");
    await trigger.click();
    const viewport = page.locator('[aria-label="Scoped notifications"]');
    const toast = viewport.locator('[data-slot="toast"]');
    await expect(toast).toBeVisible();
    await expect(toast).toHaveCSS("direction", dir);
    expect(await toast.evaluate((element) => element.closest("main"))).toBeNull();
    const bounds = (await toast.boundingBox())!;
    expect(
      Math.abs(dir === "rtl" ? bounds.x - 16 : 1200 - bounds.x - bounds.width - 16),
    ).toBeLessThanOrEqual(1);
    // Base UI exposes dismiss controls to assistive technology after focus enters.
    await page.keyboard.press("F6");
    await expect(viewport).toBeFocused();
    const close = toast.getByRole("button", { name: "Dismiss notification" });
    const control = (await close.boundingBox())!;
    expect(
      dir === "rtl"
        ? control.x < bounds.x + bounds.width / 2
        : control.x > bounds.x + bounds.width / 2,
    ).toBe(true);
    await close.press("Enter");
    await expect(toast).toBeHidden();
    await trigger.click();
    await expect(toast).toBeVisible();
    const next = (await toast.boundingBox())!;
    const x = next.x + next.width / 2;
    const y = next.y + next.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + (dir === "rtl" ? -100 : 100), y, { steps: 10 });
    await page.mouse.up();
    await expect(toast).toBeHidden();
  });
}
