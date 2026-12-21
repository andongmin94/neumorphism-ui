import { highlightHast } from "fumadocs-core/highlight/shiki";
import { toJsx } from "fumadocs-core/utils/hast-to-jsx";
import { CodeFrame, type CodeProps } from "./code-frame";
import { darkPlusOptions, docsShiki } from "./code-highlight";

// Static documentation is highlighted during server/static rendering, not after hydration.
export async function CopyableCode(props: CodeProps) {
  const tree = await highlightHast(await docsShiki.getOrInit(), props.code, {
    ...darkPlusOptions,
    lang: props.lang,
  });
  const content = toJsx(tree, { components: darkPlusOptions.components });
  return <CodeFrame {...props}>{content}</CodeFrame>;
}
