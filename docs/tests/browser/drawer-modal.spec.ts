import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";
import tailwindcss from "@tailwindcss/vite";
import { createServer, type ViteDevServer } from "vite";
import { buildThemeVariables, defaultThemeSettings } from "../../../registry/src/theme";

let server: ViteDevServer;
let origin: string;
const root = fileURLToPath(new URL("../..", import.meta.url));
const registrySource = resolve(root, "../registry/src");
const cacheRoot = join(root, "test-results");
let cacheDirectory: string | undefined;

test.beforeAll(async () => {
  await mkdir(cacheRoot, { recursive: true });
  cacheDirectory = await mkdtemp(join(cacheRoot, "drawer-modal-vite-"));
  server = await createServer({
    configFile: false,
    root,
    cacheDir: cacheDirectory,
    resolve: {
      dedupe: ["react", "react-dom"],
      alias: {
        "@/components/ui": join(registrySource, "components/ui"),
        "@/lib/utils": join(registrySource, "lib/utils.ts"),
      },
    },
    server: { host: "127.0.0.1", port: 4185, fs: { allow: [join(root, "..")] } },
    appType: "custom",
    plugins: [tailwindcss()],
    oxc: { jsx: { runtime: "automatic" } },
    // A fixed fixture graph lets Vite finish its cold-cache commit before listening.
    optimizeDeps: {
      noDiscovery: true,
      include: [
        "react",
        "react-dom/client",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@base-ui/react/drawer",
        "@base-ui/react/dialog",
        "tailwind-merge",
      ],
    },
  });
  server.middlewares.use((request, response, next) => {
    if (request.url?.split("?")[0] !== "/") return next();
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end(
      '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Drawer modal regression</title></head><body><div id="root"></div><script type="module" src="/tests/fixtures/drawer-modal.tsx"></script></body></html>',
    );
  });
  await server.listen();
  origin = server.resolvedUrls!.local[0];
});

test.afterAll(async () => {
  try {
    await server?.close();
  } finally {
    if (cacheDirectory) {
      assert.equal(dirname(cacheDirectory), cacheRoot, "Unexpected Vite cache path");
      await rm(cacheDirectory, { recursive: true, force: true, maxRetries: 3 });
    }
  }
});

test("a white custom accent keeps the default Dialog close icon visible on hover", async ({
  page,
}, info) => {
  test.skip(Boolean(info.project.use.hasTouch), "Hover colors apply to mouse-capable pointers.");
  await page.goto(`${origin}?component=dialog`);
  await page.evaluate(
    (tokens) => {
      for (const [name, value] of Object.entries(tokens))
        document.documentElement.style.setProperty(name, value);
    },
    buildThemeVariables({ ...defaultThemeSettings, accent: "#ffffff" }, "light"),
  );
  const trigger = page.getByRole("button", { name: "Open dialog", exact: true });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Overlay modal behavior" });
  const close = dialog.getByRole("button", { name: "Close", exact: true });
  await close.hover();
  expect(await close.evaluate((element) => element.matches(":hover"))).toBe(true);
  const colors = await close.evaluate((element) => [
    getComputedStyle(element.querySelector("svg")!).stroke,
    getComputedStyle(element).backgroundColor,
  ]);
  const luminances = colors.map((color) => {
    const rgb = color.match(/^rgb\((\d+), (\d+), (\d+)\)$/);
    expect(rgb, color).not.toBeNull();
    const [r, g, b] = rgb!.slice(1).map((value) => {
      const channel = Number(value) / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  });
  expect(
    (Math.max(...luminances) + 0.05) / (Math.min(...luminances) + 0.05),
  ).toBeGreaterThanOrEqual(3);
  await close.click();
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

for (const kind of ["drawer", "dialog", "sheet"] as const) {
  test(`non-modal ${kind} leaves background controls clickable`, async ({ page }) => {
    await page.goto(`${origin}?component=${kind}&modal=false`);
    const trigger = page.getByRole("button", { name: `Open ${kind}`, exact: true });
    await trigger.click();
    await expect(page.getByRole("dialog", { name: "Overlay modal behavior" })).toBeVisible();
    const background = page.getByTestId("background-action");
    if (test.info().project.use.hasTouch) await background.tap({ timeout: 2000 });
    else await background.click({ timeout: 2000 });
    await expect(
      page.locator('[data-slot="drawer-overlay"], [data-slot="dialog-overlay"]'),
    ).toHaveCount(0);
    await expect(page.getByTestId("background-count")).toHaveText("1");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await trigger.click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.getByRole("button", { name: `Close ${kind}`, exact: true }).focus();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test(`default modal ${kind} preserves its backdrop and focus return`, async ({ page }) => {
    await page.goto(`${origin}?component=${kind}`);
    const trigger = page.getByRole("button", { name: `Open ${kind}`, exact: true });
    await trigger.click();
    await expect(page.getByRole("dialog", { name: "Overlay modal behavior" })).toBeVisible();
    await expect(
      page.locator('[data-slot="drawer-overlay"], [data-slot="dialog-overlay"]'),
    ).toBeVisible();
    const background = page.getByTestId("background-action");
    const point = await background.boundingBox();
    expect(point).not.toBeNull();
    const x = point!.x + point!.width / 2;
    const y = point!.y + point!.height / 2;
    if (test.info().project.use.hasTouch) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
    await expect(page.getByTestId("background-count")).toHaveText("0");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });
}

for (const kind of ["dialog", "sheet"] as const) {
  test(`trap-focus ${kind} keeps keyboard focus inside while allowing background pointers`, async ({
    page,
  }) => {
    await page.goto(`${origin}?component=${kind}&modal=trap-focus`);
    const trigger = page.getByRole("button", { name: `Open ${kind}`, exact: true });
    await trigger.click();
    const popup = page.getByRole("dialog", { name: "Overlay modal behavior" });
    await expect(popup).toBeVisible();
    await expect(page.locator('[data-slot="dialog-overlay"]')).toHaveCount(0);
    await popup.getByRole("button").last().focus();
    await page.keyboard.press("Tab");
    await expect(popup.getByRole("button").first()).toBeFocused();
    const background = page.getByTestId("background-action");
    if (test.info().project.use.hasTouch) await background.tap({ timeout: 2000 });
    else await background.click({ timeout: 2000 });
    await expect(page.getByTestId("background-count")).toHaveText("1");
    await expect(popup).toBeHidden();
  });
}
