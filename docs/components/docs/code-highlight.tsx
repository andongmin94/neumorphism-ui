import { createShikiHighlighter } from "fumadocs-core/highlight/shiki";
import { toJsx } from "fumadocs-core/utils/hast-to-jsx";
import type { ComponentProps } from "react";
import type { CodeProps } from "./code-frame";

// Fumadocs loads each grammar on demand. Plain text needs no grammar.
const docsShiki = createShikiHighlighter(
  async () => {
    const [{ createBundledHighlighter }, { createJavaScriptRegexEngine }] = await Promise.all([
      import("shiki/core"),
      import("shiki/engine/javascript"),
    ]);
    const createHighlighter = createBundledHighlighter<
      Exclude<CodeProps["lang"], "text">,
      "dark-plus"
    >({
      langs: {
        bash: () => import("shiki/langs/bash.mjs"),
        css: () => import("shiki/langs/css.mjs"),
        json: () => import("shiki/langs/json.mjs"),
        ts: () => import("shiki/langs/ts.mjs"),
        tsx: () => import("shiki/langs/tsx.mjs"),
      },
      themes: { "dark-plus": () => import("shiki/themes/dark-plus.mjs") },
      engine: createJavaScriptRegexEngine,
    });
    return createHighlighter({ langs: [], themes: [] });
  },
  { themes: { dark: "dark-plus" }, defaultColor: false },
);

export function CodePre(props: ComponentProps<"pre">) {
  return <pre {...props} tabIndex={0} />;
}

// Suspense needs a stable promise per language, independent of the edited source.
const languages = new Map<CodeProps["lang"], Promise<void>>();

export function loadLanguage(lang: CodeProps["lang"]) {
  let ready = languages.get(lang);
  if (!ready) {
    ready = docsShiki.loadLanguage(lang);
    languages.set(lang, ready);
    ready.catch(() => languages.delete(lang));
  }
  return ready;
}

export function highlightCode(code: string, lang: CodeProps["lang"]) {
  return toJsx(docsShiki.codeToHast(code, { lang }), { components: { pre: CodePre } });
}
