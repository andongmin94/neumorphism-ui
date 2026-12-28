"use client";

import { Suspense, use } from "react";
import { CodeFrame, type CodeProps } from "./code-frame";
import { CodePre, highlightCode, loadLanguage } from "./code-highlight";

function HighlightedCode({ code, lang }: Pick<CodeProps, "code" | "lang">) {
  use(loadLanguage(lang));
  return highlightCode(code, lang);
}

// Only fetched registry source and client-edited output need live highlighting.
export function DynamicCode(props: CodeProps) {
  return (
    <CodeFrame {...props}>
      <Suspense
        key={`${props.lang}:${props.code}`}
        fallback={
          <CodePre>
            <code>{props.code}</code>
          </CodePre>
        }
      >
        <HighlightedCode code={props.code} lang={props.lang} />
      </Suspense>
    </CodeFrame>
  );
}
