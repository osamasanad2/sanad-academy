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
              className="mx-0.5 inline-block rounded-sm bg-surface-strong px-1.5 py-0.5 font-mono text-[0.875em] font-semibold text-primary"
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
