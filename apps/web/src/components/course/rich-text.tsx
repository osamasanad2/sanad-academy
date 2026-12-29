import { Fragment } from "react";

type RichTextProps = {
  text: string;
};

// Parses backtick-delimited inline code safely without dangerouslySetInnerHTML,
// rendering technical identifiers in LTR inside both Arabic and English prose.
export function RichText({ text }: RichTextProps) {
  const segments = text.split(/(`[^`]+`)/g);

  return (
    <>
      {segments.map((segment, index) => {
        if (
          segment.length >= 2 &&
          segment.startsWith("`") &&
          segment.endsWith("`")
        ) {
          return (
            <code
              className="mx-0.5 inline-block max-w-full break-words rounded-sm bg-surface-strong px-1.5 py-0.5 align-baseline font-mono text-[0.875em] font-semibold leading-snug text-primary [overflow-wrap:anywhere]"
              dir="ltr"
              key={index}
            >
              {segment.slice(1, -1)}
            </code>
          );
        }
        return <Fragment key={index}>{segment}</Fragment>;
      })}
    </>
  );
}
