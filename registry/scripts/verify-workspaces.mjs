import { decorateAnalyticsFixture, exerciseAnalytics } from "./analytics-consumer.mjs";
import {
  decorateWorkspaceFixture,
  workspaceItems,
  exerciseWorkspaces,
} from "./workspace-consumer.mjs";
import { run } from "./workspace-command.mjs";
import { consumerVersions as versions } from "./consumer-versions.mjs";
import { decorateWorkflowFixture, workflowItems, exerciseWorkflow } from "./workflow-consumer.mjs";
import {
  decorateFixture,
  expandedItems,
  assertExpandedFiles,
  exerciseExpanded,
} from "./expanded-consumer.mjs";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
const {
  values: { smoke },
} = parseArgs({ options: { smoke: { type: "boolean", default: false } } });
const root = fileURLToPath(new URL("../", import.meta.url));
const docsRoot = path.resolve(root, "../docs");
const requireDocs = createRequire(path.join(docsRoot, "package.json"));
const { chromium, firefox, webkit, expect } = requireDocs("@playwright/test");
const temporaryRoot = fs.mkdtempSync(path.join(os.tmpdir(), "neumorphism-consumer-"));
const evidenceRoot = path.join(docsRoot, "test-results/installed-consumers");
const cli = path.join(root, "node_modules/shadcn/dist/index.js");
const cliVersion = readJson(path.join(root, "node_modules/shadcn/package.json")).version;
const npm = process.env.npm_execpath;
assert.ok(npm, "Run this check with npm run consumer:verify");
const results = { cliVersion, installations: [], browsers: [] };
const fixtureAliases = {
  components: "@/design-system",
  ui: "@/design-system/ui",
  lib: "@/shared",
  utils: "@/shared/utils",
  hooks: "@/shared/hooks",
};
function write(directory, file, content) {
  const destination = path.join(directory, file);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, content);
}
function writeJson(directory, file, content) {
  write(directory, file, JSON.stringify(content, null, 2) + "\n");
}
function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}
async function listen(server) {
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  return server.address().port;
}
const registryServer = http.createServer((request, response) => {
  const pathname = new URL(request.url, "http://localhost").pathname;
  if (!/^\/r\/[a-z0-9-]+\.json$/.test(pathname)) {
    response.writeHead(404).end();
    return;
  }
  const file = path.join(root, "public", pathname);
  if (!fs.existsSync(file)) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { "content-type": "application/json" });
  response.end(fs.readFileSync(file));
});
function application() {
  return `"use client";
import * as React from "react";
import { Button } from "@/design-system/ui/button";
import { Input } from "@/design-system/ui/input";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from "@/design-system/ui/dialog";
export default function Consumer() {
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => setReady(true), []);
  return <main data-consumer-ready={ready} aria-busy={!ready} inert={!ready} style={{ padding: 20, maxWidth: 800, margin: "0 auto" }}>
    <h1>Installed Neumorphism UI</h1>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
      <Button data-testid="primary" variant="primary">Save changes</Button>
      <Button data-testid="destructive" variant="destructive">Delete draft</Button>
      <Button disabled>Unavailable</Button>
      <Dialog><DialogTrigger render={<Button />}>Open settings</DialogTrigger>
        <DialogContent closeLabel="Close settings">
          <DialogTitle>Settings</DialogTitle><DialogDescription>Long content must remain reachable.</DialogDescription>
          {Array.from({ length: 35 }, (_, index) => <p key={index}>Setting {index + 1}: keyboard and small-screen check.</p>)}
          <Button data-testid="dialog-last">Save settings</Button>
        </DialogContent>
      </Dialog>
    </div>
    <label htmlFor="name">Display name</label><Input id="name" defaultValue="Neumorphism" />
  </main>;
}`;
}
function fixture(directory, target, registryOrigin, readme) {
  const next = target === "next";
  const dependencies = Object.fromEntries(
    ["react", "react-dom"].map((name) => [name, versions[name]]),
  );
  const devDependencies = Object.fromEntries(
    [
      "@types/react",
      "@types/react-dom",
      "@types/node",
      "tailwindcss",
      next ? "@tailwindcss/postcss" : "@tailwindcss/vite",
    ].map((name) => [name, versions[name]]),
  );
  devDependencies.typescript = versions.typescript;
  if (next) dependencies.next = versions.next;
  else {
    devDependencies.vite = versions.vite;
    devDependencies["@vitejs/plugin-react"] = versions["@vitejs/plugin-react"];
  }
  writeJson(directory, "package.json", {
    private: true,
    type: "module",
    dependencies,
    devDependencies,
    scripts: { build: next ? "next build" : "tsc --noEmit && vite build" },
  });
  writeJson(directory, "tsconfig.json", {
    compilerOptions: {
      target: "ES2022",
      lib: ["DOM", "DOM.Iterable", "ES2022"],
      strict: true,
      noEmit: true,
      skipLibCheck: true,
      esModuleInterop: true,
      module: "ESNext",
      moduleResolution: "Bundler",
      resolveJsonModule: true,
      jsx: next ? "preserve" : "react-jsx",
      allowJs: true,
      paths: { "@/*": ["./src/*"] },
      ...(next ? { plugins: [{ name: "next" }] } : {}),
    },
    include: ["src", ...(next ? ["next-env.d.ts", ".next/types/**/*.ts"] : [])],
    exclude: ["node_modules"],
  });
  if (!readme)
    writeJson(directory, "components.json", {
      $schema: "https://ui.shadcn.com/schema.json",
      style: "base-nova",
      rsc: next,
      tsx: true,
      tailwind: { config: "", css: "src/globals.css", baseColor: "neutral", cssVariables: true },
      iconLibrary: "lucide",
      aliases: fixtureAliases,
      registries: { "@neumorphism-ui": `${registryOrigin}/r/{name}.json` },
    });
  if (next)
    write(
      directory,
      "postcss.config.mjs",
      'export default { plugins: { "@tailwindcss/postcss": {} } };\n',
    );
  write(
    directory,
    "src/globals.css",
    '@import "tailwindcss";\n' + (readme ? "" : "@custom-variant dark (&:is(.dark *));\n"),
  );
  write(directory, "src/consumer.tsx", application());
  if (!smoke) decorateFixture(directory);
  if (next) {
    write(
      directory,
      "src/app/layout.tsx",
      'import "pretendard/dist/web/variable/pretendardvariable.css"; import "../globals.css"; export default function Layout({ children }: {children: React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }',
    );
    write(directory, "src/app/page.tsx", 'export { default } from "../consumer";');
  } else {
    write(
      directory,
      "index.html",
      '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1.0"/><title>Installed consumer</title></head><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>',
    );
    write(directory, "src/vite-env.d.ts", '/// <reference types="vite/client" />\\n');
    write(
      directory,
      "src/main.tsx",
      'import {createRoot} from "react-dom/client"; import Consumer from "./consumer"; import "pretendard/dist/web/variable/pretendardvariable.css"; import "./globals.css"; createRoot(document.getElementById("root")!).render(<Consumer/>);',
    );
    write(
      directory,
      "vite.config.ts",
      'import {defineConfig} from "vite"; import react from "@vitejs/plugin-react"; import tailwindcss from "@tailwindcss/vite"; import {fileURLToPath, URL} from "node:url"; export default defineConfig({plugins:[react(),tailwindcss()],resolve:{alias:{"@":fileURLToPath(new URL("./src",import.meta.url))}}});',
    );
  }
  if (!smoke) {
    decorateWorkflowFixture(directory);
    decorateWorkspaceFixture(directory);
    decorateAnalyticsFixture(directory);
  }
  return fs
    .readdirSync(path.join(directory, "src"), { recursive: true })
    .filter((file) => /\.tsx?$/.test(file))
    .map((file) => path.join(directory, "src", file));
}
function useInitializedAliases(files, aliases) {
  const replacements = Object.entries(fixtureAliases).sort(
    (left, right) => right[1].length - left[1].length,
  );
  for (const file of files) {
    let source = fs.readFileSync(file, "utf8");
    for (const [name, alias] of replacements) source = source.replaceAll(alias, aliases[name]);
    fs.writeFileSync(file, source);
  }
}
function installedDependencies(directory) {
  const manifest = readJson(path.join(directory, "package.json"));
  const lock = readJson(path.join(directory, "package-lock.json"));
  return Object.fromEntries(
    ["dependencies", "devDependencies"].map((section) => [
      section,
      Object.fromEntries(
        Object.keys(manifest[section] ?? {})
          .sort()
          .map((name) => {
            const version = lock.packages[`node_modules/${name}`]?.version;
            assert.ok(version, `Missing installed version for ${name}`);
            return [name, version];
          }),
      ),
    ]),
  );
}
async function waitForServer(origin, processRef) {
  const end = Date.now() + 60_000;
  while (Date.now() < end) {
    if (processRef.exitCode !== null)
      throw new Error(`Consumer server exited: ${processRef.exitCode}`);
    try {
      const response = await fetch(origin, { signal: AbortSignal.timeout(2000) });
      if (response.ok) return;
    } catch {
      /* Server startup only. */
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`Consumer server did not start: ${origin}`);
}
async function browserChecks(directory, target, scenario) {
  const reserve = http.createServer();
  const port = await listen(reserve);
  await new Promise((resolve) => reserve.close(resolve));
  const command =
    target === "next"
      ? [
          path.join(directory, "node_modules/next/dist/bin/next"),
          "start",
          "-p",
          String(port),
          "-H",
          "127.0.0.1",
        ]
      : [
          path.join(directory, "node_modules/vite/bin/vite.js"),
          "preview",
          "--host",
          "127.0.0.1",
          "--port",
          String(port),
          "--strictPort",
        ];
  const server = spawn(process.execPath, command, {
    cwd: directory,
    stdio: ["ignore", "inherit", "inherit"],
  });
  const origin = `http://127.0.0.1:${port}`;
  const expectedTheme = readJson(
    path.join(root, `public/r/${scenario === "existing" ? "style-sage" : "neumorphism-ui"}.json`),
  );
  try {
    await waitForServer(origin, server);
    for (const [engineName, engine] of Object.entries(
      smoke ? { chromium } : { chromium, firefox, webkit },
    )) {
      const browser = await engine.launch();
      try {
        for (const [mode, viewport] of [
          ["light", { width: 1280, height: 900 }],
          ["dark", { width: 390, height: 844 }],
        ]) {
          if (smoke && mode !== "light") continue;
          const context = await browser.newContext({
            viewport,
            colorScheme: mode,
            reducedMotion: "reduce",
          });
          const page = await context.newPage();
          const errors = [];
          page.on("pageerror", (error) => errors.push(error.message));
          const prefix = path.join(evidenceRoot, `${target}-${scenario}-${engineName}-${mode}`);
          // Composed examples may contain another main (SidebarInset).
          // Readiness belongs only to the explicitly marked fixture host.
          const host = page.locator("main[data-consumer-ready]");
          console.log(`Checking consumer ${target}/${scenario}/${engineName}/${mode}`);
          let releaseScripts = () => {};
          try {
            // Network idle is not React readiness. Delay real Next scripts until
            // the server-rendered fixture is inspected, then use a real effect.
            if (target === "next") {
              const released = new Promise((resolve) => {
                releaseScripts = resolve;
              });
              await page.route(
                (url) => url.pathname.endsWith(".js"),
                async (route) => {
                  await released;
                  await route.continue();
                },
              );
              await page.goto(origin, { waitUntil: "commit" });
              await expect(host).toHaveAttribute("data-consumer-ready", "false");
              await expect(host).toHaveAttribute("inert", "");
              releaseScripts();
            } else {
              await page.goto(origin, { waitUntil: "domcontentloaded" });
            }
            await expect(host).toHaveAttribute("data-consumer-ready", "true");
            await expect(host).not.toHaveAttribute("inert", "");
            await page.unrouteAll({ behavior: "wait" });
            writeJson(evidenceRoot, `${target}-${scenario}-${engineName}-${mode}-readiness.json`, {
              target,
              scenario,
              engine: engineName,
              mode,
              hydrated: true,
              delayedScripts: target === "next",
              staticInertVerified: target === "next",
            });
            await page.evaluate(
              (dark) => document.documentElement.classList.toggle("dark", dark),
              mode === "dark",
            );
            await page.getByTestId("primary").waitFor();
            const metrics = await page.getByTestId("primary").evaluate((element) => {
              const style = getComputedStyle(element);
              const rootStyle = getComputedStyle(document.documentElement);
              return {
                radius: style.borderRadius,
                shadow: style.boxShadow,
                transition: style.transitionProperty,
                primary: rootStyle.getPropertyValue("--primary").trim(),
                rootRadius: rootStyle.getPropertyValue("--radius").trim(),
              };
            });
            assert.equal(
              metrics.primary.toLowerCase(),
              expectedTheme.cssVars[mode].primary.toLowerCase(),
            );
            assert.equal(metrics.radius, expectedTheme.cssVars[mode]["neu-radius-control"]);
            assert.notEqual(metrics.shadow, "none");
            assert.equal(
              metrics.transition,
              "none",
              "reduced motion must affect the installed Button",
            );
            if (scenario === "existing") assert.equal(metrics.rootRadius, "23px");
            const foreground = await page
              .getByTestId("destructive")
              .evaluate((element) => getComputedStyle(element).color);
            if (mode === "dark")
              assert.notEqual(
                foreground,
                "rgb(255, 255, 255)",
                "the dark destructive foreground must not remain fixed white",
              );
            await page.locator("#name").fill("설치 검증");
            assert.equal(await page.locator("#name").inputValue(), "설치 검증");
            await page.getByRole("button", { name: "Open settings", exact: true }).click();
            await page.getByRole("dialog").waitFor();
            const bounds = await page.getByRole("dialog").boundingBox();
            assert.ok(bounds && bounds.y >= 0 && bounds.y + bounds.height <= viewport.height + 1);
            await page.getByTestId("dialog-last").scrollIntoViewIfNeeded();
            assert.ok(await page.getByTestId("dialog-last").isVisible());
            await page.keyboard.press("Escape");
            await page.getByRole("dialog").waitFor({ state: "hidden" });
            assert.equal(
              await page.evaluate(() => document.activeElement?.textContent),
              "Open settings",
            );
            assert.ok(
              await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
              "horizontal overflow",
            );
            assert.deepEqual(errors, []);
            if (!smoke) {
              await exerciseExpanded(page, { target, scenario, engineName, mode, evidenceRoot });
              await exerciseWorkflow(page, { target, scenario, engineName, mode, evidenceRoot });
              await exerciseWorkspaces(page, { target, scenario, engineName, mode, evidenceRoot });
              await exerciseAnalytics(page, { target, scenario, engineName, mode, evidenceRoot });
            }
            assert.deepEqual(errors, []);
            const file = path.join(evidenceRoot, `${target}-${scenario}-${engineName}-${mode}.png`);
            fs.mkdirSync(evidenceRoot, { recursive: true });
            await page.screenshot({ path: file, fullPage: true });
            results.browsers.push({ target, scenario, engine: engineName, mode, metrics, errors });
          } catch (error) {
            releaseScripts();
            fs.mkdirSync(evidenceRoot, { recursive: true });
            // Diagnostics include initial navigation and the first dialog too.
            const activeElement = await page
              .evaluate(() => document.activeElement?.outerHTML)
              .catch(() => null);
            fs.writeFileSync(
              prefix + "-failure.json",
              JSON.stringify(
                {
                  message: String(error),
                  stack: error.stack,
                  errors,
                  activeElement,
                  url: page.url(),
                },
                null,
                2,
              ),
            );
            await page
              .screenshot({ path: prefix + "-failure.png", fullPage: false })
              .catch(() => {});
            throw error;
          } finally {
            releaseScripts();
            await context.close();
          }
        }
      } finally {
        await browser.close();
      }
    }
  } finally {
    server.kill("SIGTERM");
    await new Promise((resolve) => {
      if (server.exitCode !== null) return resolve();
      const timer = setTimeout(() => {
        server.kill("SIGKILL");
        resolve();
      }, 5000);
      server.once("close", () => {
        clearTimeout(timer);
        resolve();
      });
    });
  }
}
try {
  const registryOrigin = `http://127.0.0.1:${await listen(registryServer)}`;
  for (const target of ["vite", "next"])
    for (const scenario of ["fresh", "existing"]) {
      if (smoke && scenario !== "fresh") continue;
      const readme = target === "vite" && scenario === "fresh";
      const directory = path.join(temporaryRoot, `${target}-${scenario}`);
      const fixtureFiles = fixture(directory, target, registryOrigin, readme);
      await run(process.execPath, [npm, "install", "--no-audit", "--no-fund"], directory);
      if (readme) {
        console.log(`Checking README initialization with shadcn ${cliVersion}.`);
        await run(
          process.execPath,
          [
            cli,
            "init",
            "--defaults",
            "--template",
            "vite",
            "--base",
            "base",
            "--no-monorepo",
            "--cwd",
            directory,
          ],
          root,
        );
        assert.ok(
          fs.existsSync(path.join(directory, "components.json")),
          "shadcn init must create components.json",
        );
        // Test-only local endpoint override: verify this checkout instead of the published registry.
        await run(
          process.execPath,
          [
            cli,
            "registry",
            "add",
            `@neumorphism-ui=${registryOrigin}/r/{name}.json`,
            "--cwd",
            directory,
          ],
          root,
        );
      }
      const config = readJson(path.join(directory, "components.json"));
      const aliases = config.aliases;
      const cssPath = path.join(directory, config.tailwind.css);
      const buttonPath = path.join(directory, aliases.ui.replace(/^@\//, "src/"), "button.tsx");
      if (readme) {
        assert.equal(config.registries["@neumorphism-ui"], `${registryOrigin}/r/{name}.json`);
        // Only init-created scaffolds may be replaced; the existing-app scenario
        // still declines replacement of its customized Button.
        for (const file of [
          path.join(directory, aliases.utils.replace(/^@\//, "src/") + ".ts"),
          buttonPath,
        ]) {
          assert.ok(
            !fixtureFiles.includes(file) && fs.existsSync(file),
            `Expected an init-created scaffold: ${file}`,
          );
        }
        useInitializedAliases(fixtureFiles, aliases);
      }
      const add = (...names) => {
        const overwrite =
          readme && names.length === 1 && names[0] === "neumorphism-ui"
            ? { file: "utils.ts", allow: true }
            : readme && names.length === 1 && names[0] === "button"
              ? { file: "button.tsx", allow: true }
              : scenario === "existing" && names.includes("alert-dialog")
                ? { file: "button.tsx", allow: false }
                : null;
        return run(
          process.execPath,
          [
            cli,
            "add",
            "--yes",
            "--cwd",
            directory,
            ...names.map((name) => `@neumorphism-ui/${name}`),
          ],
          root,
          300_000,
          overwrite,
        );
      };
      await add("neumorphism-ui");
      assert.deepEqual(
        readJson(path.join(directory, "components.json")).aliases,
        aliases,
        "base reset custom aliases",
      );
      await add("button");
      if (scenario === "existing") await add("style-sage");
      if (scenario === "existing") {
        fs.appendFileSync(
          cssPath,
          "\n:root, .dark { --radius: 23px; }\n.consumer-owned { border-top: 7px solid currentColor; }\n",
        );
        fs.appendFileSync(
          buttonPath,
          "\n// Application-owned customization must survive later installs.\n",
        );
      }
      const beforeCss = fs.readFileSync(cssPath, "utf8");
      const beforeButton = fs.readFileSync(buttonPath, "utf8");
      const beforeApp = fs.readFileSync(path.join(directory, "src/consumer.tsx"), "utf8");
      await add(
        "input",
        "dialog",
        ...(smoke
          ? []
          : [
              ...expandedItems,
              ...workflowItems,
              ...workspaceItems,
              "template-analytics",
              "checkbox",
              "radio-group",
            ]),
      );
      if (!smoke) assertExpandedFiles(directory, aliases);
      assert.equal(
        fs.readFileSync(cssPath, "utf8"),
        beforeCss,
        "adding UI changed theme or custom CSS",
      );
      assert.equal(
        fs.readFileSync(buttonPath, "utf8"),
        beforeButton,
        "adding UI overwrote a customized button",
      );
      assert.equal(fs.readFileSync(path.join(directory, "src/consumer.tsx"), "utf8"), beforeApp);
      const dependencies = installedDependencies(directory);
      const installation = {
        target,
        scenario,
        setup: readme ? "readme" : "configured",
        ...dependencies,
        build: false,
      };
      results.installations.push(installation);
      console.log(
        `Installed ${target}/${scenario} with shadcn ${cliVersion}: ${JSON.stringify(dependencies)}`,
      );
      await run(process.execPath, [npm, "run", "build"], directory);
      installation.build = true;
      await browserChecks(directory, target, scenario);
      console.log(
        `PASS ${target}/${scenario}: install, preservation, build, and ${smoke ? "Chromium/light core interactions" : "three browser engines"}.`,
      );
    }
} finally {
  fs.mkdirSync(evidenceRoot, { recursive: true });
  fs.writeFileSync(path.join(evidenceRoot, "results.json"), JSON.stringify(results, null, 2));
  await new Promise((resolve) => registryServer.close(resolve));
  fs.rmSync(temporaryRoot, { recursive: true, force: true });
}
