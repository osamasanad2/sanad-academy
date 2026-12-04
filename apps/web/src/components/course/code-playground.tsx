"use client";

import { useEffect, useMemo, useState } from "react";

type CodePlaygroundProps = {
  initialCode: string;
  runLabel: string;
  resetLabel: string;
  previewLabel: string;
};

export function CodePlayground({
  initialCode,
  runLabel,
  resetLabel,
  previewLabel,
}: CodePlaygroundProps) {
  const [code, setCode] = useState(initialCode);
  const [previewCode, setPreviewCode] = useState(initialCode);

  const preview = useMemo(() => {
    const blob = new Blob([previewCode], { type: "text/html" });
    return URL.createObjectURL(blob);
  }, [previewCode]);

  useEffect(() => {
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  return (
    <div className="grid overflow-hidden rounded-md border border-border bg-surface md:grid-cols-2">
      <div className="border-b border-border md:border-b-0 md:border-e">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <span className="font-mono text-xs font-bold text-foreground">
            HTML / CSS / JS
          </span>
          <button
            className="rounded-md border border-border px-2.5 py-1.5 text-xs font-bold text-foreground-subtle hover:bg-surface-soft"
            onClick={() => {
              setCode(initialCode);
              setPreviewCode(initialCode);
            }}
            type="button"
          >
            {resetLabel}
          </button>
          <button
            className="rounded-md bg-primary px-3 py-1.5 text-xs font-bold text-white hover:bg-primary-hover"
            onClick={() => setPreviewCode(code)}
            type="button"
          >
            {runLabel}
          </button>
        </div>
        <textarea
          aria-label={runLabel}
          className="min-h-72 w-full resize-y bg-[#0b1220] p-4 font-mono text-sm leading-7 text-[#e8eef8] outline-none"
          dir="ltr"
          onChange={(event) => setCode(event.target.value)}
          spellCheck={false}
          value={code}
        />
      </div>
      <div>
        <div className="border-b border-border px-4 py-3 text-xs font-bold text-foreground">
          {previewLabel}
        </div>
        <iframe
          className="h-72 w-full bg-white"
          sandbox="allow-scripts"
          src={preview}
          title={previewLabel}
        />
      </div>
    </div>
  );
}
