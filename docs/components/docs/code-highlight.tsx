import { createShikiFactory } from "fumadocs-core/highlight/shiki";
import type { ComponentProps } from "react";
import type { CodeProps } from "./code-frame";

// Fumadocs loads each grammar on demand. Plain text needs no grammar.
export const docsShiki = createShikiFactory({
  async init() {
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
});

export function CodePre(props: ComponentProps<"pre">) {
  return <pre {...props} tabIndex={0} />;
}

export const darkPlusOptions = {
  themes: { dark: "dark-plus" as const },
  defaultColor: false as const,
  components: { pre: CodePre },
};
