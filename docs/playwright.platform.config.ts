import { defineConfig } from "@playwright/test";
import base from "./playwright.config";

const browserName = (process.env.PLAYWRIGHT_BROWSER ?? "chromium") as
  | "chromium"
  | "firefox"
  | "webkit";
const width = Number(process.env.DOCS_REVIEW_WIDTH ?? 1440);
const height = Number(process.env.DOCS_REVIEW_HEIGHT ?? 900);
const mode = process.env.DOCS_REVIEW_MODE === "dark" ? "dark" : "light";
const id = process.env.DOCS_REVIEW_PROJECT ?? "desktop-light";

export default defineConfig({
  testDir: "./tests/platform",
  fullyParallel: false,
  workers: 2,
  retries: 0,
  timeout: 45_000,
  expect: { timeout: 10_000 },
  outputDir: `test-results/review/${id}`,
  reporter: [["list"], ["json", { outputFile: `test-results/review/${id}.json` }]],
  use: {
    baseURL: base.use?.baseURL,
    browserName,
    viewport: { width, height },
    colorScheme: mode,
    isMobile: width === 390,
    hasTouch: width < 600,
    reducedMotion: width === 320 ? "reduce" : "no-preference",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: base.webServer,
});
