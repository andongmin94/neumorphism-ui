import { CodeFrame, type CodeProps } from "./code-frame";
import { highlightCode, loadLanguage } from "./code-highlight";

// Static documentation is highlighted during server/static rendering, not after hydration.
export async function CopyableCode(props: CodeProps) {
  await loadLanguage(props.lang);
  const content = highlightCode(props.code, props.lang);
  return <CodeFrame {...props}>{content}</CodeFrame>;
}
