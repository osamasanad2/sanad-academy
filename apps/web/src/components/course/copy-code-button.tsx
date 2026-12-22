"use client";

import { useState } from "react";

type CopyCodeButtonProps = {
  text: string;
  locale?: string;
  className?: string;
};

export function CopyCodeButton({
  text,
  locale = "ar",
  className = "",
}: CopyCodeButtonProps) {
  const [copied, setCopied] = useState(false);
  const ar = locale === "ar";

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      aria-label={ar ? "نسخ الشيفرة" : "Copy code"}
      className={`inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 text-[0.7rem] font-bold text-foreground-subtle transition-colors hover:border-primary/50 hover:text-primary ${className}`}
      onClick={handleCopy}
      type="button"
    >
      {copied ? (
        <>
          <svg
            aria-hidden="true"
            className="size-3.5 text-success"
            fill="none"
            viewBox="0 0 20 20"
          >
            <path
              d="m4 10 4 4 8-8"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.2"
            />
          </svg>
          <span className="text-success">{ar ? "تم النسخ" : "Copied"}</span>
        </>
      ) : (
        <>
          <svg
            aria-hidden="true"
            className="size-3.5"
            fill="none"
            viewBox="0 0 20 20"
          >
            <rect
              height="10"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.7"
              width="9"
              x="7"
              y="7"
            />
            <path
              d="M5 13H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v1"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.7"
            />
          </svg>
          <span>{ar ? "نسخ" : "Copy"}</span>
        </>
      )}
    </button>
  );
}
