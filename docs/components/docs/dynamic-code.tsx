"use client";

import { Suspense, use, useCallback, useState, type ReactNode } from "react";
import { CodeFrame, type CodeProps } from "./code-frame";
import { CodePre, highlightCode, loadLanguage } from "./code-highlight";

function HighlightedCode({ code, lang }: Pick<CodeProps, "code" | "lang">) {
  use(loadLanguage(lang));
  return highlightCode(code, lang);
}

export function DynamicCode({ highlight = true, ...props }: CodeProps & { highlight?: boolean }) {
  const plain = (
    <CodePre>
      <code>{props.code}</code>
    </CodePre>
  );
  return (
    <CodeFrame {...props}>
      {highlight ? (
        <Suspense key={`${props.lang}:${props.code}`} fallback={plain}>
          <HighlightedCode code={props.code} lang={props.lang} />
        </Suspense>
      ) : (
        plain
      )}
    </CodeFrame>
  );
}

// Keep native disclosure and plain source available before hydration. Only
// expand a file into syntax tokens while the reader has it open.
export function SourceDisclosure({
  summary,
  files,
  className,
}: {
  summary: ReactNode;
  files: { path: string; target?: string; content: string }[];
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const readOpen = useCallback((node: HTMLDetailsElement | null) => {
    if (node) setOpen(node.open);
  }, []);

  return (
    <details
      ref={readOpen}
      className={className}
      onToggle={(event) => readOpen(event.currentTarget)}
    >
      <summary>{summary}</summary>
      {files.map((file) => (
        <DynamicCode
          key={file.path}
          code={file.content}
          label={file.target ?? file.path}
          lang={file.path.endsWith(".ts") ? "ts" : "tsx"}
          highlight={open}
          multiline
        />
      ))}
    </details>
  );
}
