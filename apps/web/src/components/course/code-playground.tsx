"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { PlaygroundMode } from "@/data/course-types";

type ConsoleEntry = {
  level: "log" | "warn" | "error";
  text: string;
};

type CodePlaygroundProps = {
  initialCode: string;
  mode?: PlaygroundMode;
  languageLabel?: string;
  runLabel: string;
  resetLabel: string;
  previewLabel: string;
  consoleLabel?: string;
  consoleEmptyLabel?: string;
  readonlyNotice?: string;
  copyLabel?: string;
  copiedLabel?: string;
};

// Builds an isolated srcDoc HTML runner that executes JS inside a null-origin
// sandboxed iframe (no allow-same-origin) and posts capped console output back.
function buildJsRunnerDoc(code: string, nonce: string): string {
  const serializedCode = JSON.stringify(code).replace(/<\//g, "<\\/");
  const serializedNonce = JSON.stringify(nonce);

  return `<!doctype html>
<html>
  <head><meta charset="utf-8"></head>
  <body>
    <script>
      (function () {
        var MAX_ENTRIES = 100;
        var entries = [];
        var nonce = ${serializedNonce};

        function formatArg(value) {
          if (typeof value === "string") return value;
          if (value instanceof Error) return value.name + ": " + value.message;
          try {
            return JSON.stringify(value, null, 2);
          } catch (err) {
            return String(value);
          }
        }

        function push(level, args) {
          if (entries.length >= MAX_ENTRIES) return;
          var parts = [];
          for (var i = 0; i < args.length; i++) {
            parts.push(formatArg(args[i]));
          }
          entries.push({ level: level, text: parts.join(" ") });
        }

        function flush() {
          window.parent.postMessage(
            { type: "sanad-js-output", nonce: nonce, entries: entries.slice() },
            "*"
          );
        }

        console.log = function () { push("log", arguments); flush(); };
        console.info = function () { push("log", arguments); flush(); };
        console.warn = function () { push("warn", arguments); flush(); };
        console.error = function () { push("error", arguments); flush(); };

        window.addEventListener("error", function (event) {
          push("error", [event.message || "Runtime error"]);
          flush();
        });

        window.addEventListener("unhandledrejection", function (event) {
          push("error", [event.reason || "Unhandled promise rejection"]);
          flush();
        });

        try {
          var runner = new Function(${serializedCode});
          runner();
        } catch (err) {
          push("error", [err instanceof Error ? err.name + ": " + err.message : String(err)]);
        }

        flush();
      })();
    </script>
  </body>
</html>`;
}

export function CodePlayground({
  initialCode,
  mode = "html",
  languageLabel,
  runLabel,
  resetLabel,
  previewLabel,
  consoleLabel = "Console",
  consoleEmptyLabel = "No output",
  readonlyNotice,
  copyLabel = "Copy",
  copiedLabel = "Copied",
}: CodePlaygroundProps) {
  const [code, setCode] = useState(initialCode);
  const [previewCode, setPreviewCode] = useState(initialCode);
  const [runCounter, setRunCounter] = useState(1);
  const [consoleEntries, setConsoleEntries] = useState<ConsoleEntry[]>([]);
  const [copied, setCopied] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const badge =
    languageLabel ?? (mode === "javascript" ? "JavaScript" : "HTML / CSS");

  const runNonce = `run-${runCounter}`;
  const jsRunnerDoc = useMemo(
    () =>
      mode === "javascript" ? buildJsRunnerDoc(previewCode, runNonce) : "",
    [mode, previewCode, runNonce],
  );

  useEffect(() => {
    if (mode !== "javascript") return;

    function handleMessage(event: MessageEvent) {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const data = event.data as {
        type?: string;
        nonce?: string;
        entries?: ConsoleEntry[];
      } | null;
      if (!data || data.type !== "sanad-js-output" || data.nonce !== runNonce) {
        return;
      }
      if (Array.isArray(data.entries)) {
        setConsoleEntries(data.entries);
      }
    }

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [mode, runNonce]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  if (mode === "readonly") {
    return (
      <div className="overflow-hidden rounded-md border border-border bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
          <span className="font-mono text-xs font-bold text-foreground">
            {badge}
          </span>
          <button
            className="rounded-md border border-border px-2.5 py-1.5 text-xs font-bold text-foreground-subtle hover:bg-surface-soft"
            onClick={handleCopy}
            type="button"
          >
            {copied ? copiedLabel : copyLabel}
          </button>
        </div>
        <pre
          className="overflow-x-auto bg-[#0b1220] p-4 font-mono text-sm leading-7 text-[#e8eef8]"
          dir="ltr"
        >
          <code>{initialCode}</code>
        </pre>
        {readonlyNotice && (
          <p className="border-t border-border bg-surface-soft px-4 py-3 text-xs leading-6 text-foreground-subtle">
            {readonlyNotice}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="grid overflow-hidden rounded-md border border-border bg-surface md:grid-cols-2">
      <div className="border-b border-border md:border-b-0 md:border-e">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
          <span className="font-mono text-xs font-bold text-foreground">
            {badge}
          </span>
          <div className="flex items-center gap-2">
            <button
              className="rounded-md border border-border px-2.5 py-1.5 text-xs font-bold text-foreground-subtle hover:bg-surface-soft"
              onClick={() => {
                setCode(initialCode);
                setPreviewCode(initialCode);
                setConsoleEntries([]);
                setRunCounter((count) => count + 1);
              }}
              type="button"
            >
              {resetLabel}
            </button>
            <button
              className="rounded-md bg-primary px-3 py-1.5 text-xs font-bold text-white hover:bg-primary-hover"
              onClick={() => {
                setPreviewCode(code);
                setConsoleEntries([]);
                setRunCounter((count) => count + 1);
              }}
              type="button"
            >
              {runLabel}
            </button>
          </div>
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

      {mode === "javascript" ? (
        <div className="flex flex-col">
          <div className="border-b border-border px-4 py-3 text-xs font-bold text-foreground">
            {consoleLabel}
          </div>
          <div
            aria-live="polite"
            className="min-h-72 flex-1 overflow-auto bg-[#0b1220] p-4 font-mono text-sm leading-7 text-[#e8eef8]"
            dir="ltr"
          >
            {consoleEntries.length === 0 ? (
              <p className="text-xs text-[#9ca3af]">{consoleEmptyLabel}</p>
            ) : (
              <ul className="space-y-2">
                {consoleEntries.map((entry, index) => (
                  <li
                    className={
                      entry.level === "error"
                        ? "rounded-sm bg-error-soft/20 px-2 py-1 text-[#fca5a5]"
                        : entry.level === "warn"
                          ? "rounded-sm bg-warning-soft/20 px-2 py-1 text-[#fcd34d]"
                          : "border-b border-white/10 pb-1.5 text-[#86efac] last:border-b-0"
                    }
                    key={`${runNonce}-${index}`}
                  >
                    <pre className="whitespace-pre-wrap break-words font-mono">
                      {entry.text}
                    </pre>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <iframe
            className="hidden"
            key={runNonce}
            ref={iframeRef}
            sandbox="allow-scripts"
            srcDoc={jsRunnerDoc}
            title={consoleLabel}
          />
        </div>
      ) : (
        <div>
          <div className="border-b border-border px-4 py-3 text-xs font-bold text-foreground">
            {previewLabel}
          </div>
          <iframe
            className="h-72 w-full bg-white"
            key={runNonce}
            sandbox="allow-scripts"
            srcDoc={previewCode}
            title={previewLabel}
          />
        </div>
      )}
    </div>
  );
}
