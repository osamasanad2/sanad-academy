"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { PlaygroundMode } from "@/data/course-types";
import {
  runPythonInBrowser,
  runSqlInBrowser,
  transpileTypeScriptInBrowser,
} from "@/lib/browser-runners";

/** أوضاع تعمل بمشغّل داخل المتصفح يُحمَّل كسولًا عند أول تشغيل. */
function isRunnerMode(mode: PlaygroundMode): boolean {
  return mode === "python" || mode === "sql" || mode === "typescript";
}

function runnerNotice(mode: PlaygroundMode, locale: string): string {
  const ar = locale === "ar";
  if (mode === "python")
    return ar
      ? "يعمل Python حقيقيًا داخل متصفحك (Pyodide/WebAssembly) — لا يُرسَل كودك إلى أي خادم. أول تشغيل يحمّل بيئة Python مرة واحدة وقد يستغرق ثواني."
      : "Real Python runs inside your browser (Pyodide/WebAssembly) — your code is never sent to a server. The first run downloads the Python runtime once and may take a few seconds.";
  if (mode === "sql")
    return ar
      ? "تعمل استعلاماتك على قاعدة SQLite تعليمية جاهزة داخل متصفحك (جداول customers وproducts وorders وorder_items وemployees)، وتُبنى من جديد في كل تشغيل. صياغات PostgreSQL الخاصة (مثل pg_stat وJSONB) تحتاج PostgreSQL محليًا وستظهر خطأً هنا."
      : "Your queries run on a ready-made teaching SQLite database in your browser (customers, products, orders, order_items, employees), rebuilt on every run. PostgreSQL-only syntax (pg_stat, JSONB) needs local PostgreSQL and will error here.";
  return ar
    ? "يُحوَّل TypeScript إلى JavaScript بمترجم TypeScript الرسمي داخل متصفحك ثم يعمل في إطار معزول. أول تشغيل يحمّل المترجم مرة واحدة."
    : "TypeScript is transpiled by the official TypeScript compiler inside your browser, then runs in a sandboxed frame. The first run downloads the compiler once.";
}

type ConsoleEntry = {
  level: "log" | "warn" | "error";
  text: string;
};

type CodePlaygroundProps = {
  initialCode: string;
  mode?: PlaygroundMode;
  locale?: string;
  languageLabel?: string;
  runLabel: string;
  resetLabel: string;
  previewLabel: string;
  consoleLabel?: string;
  consoleEmptyLabel?: string;
  readonlyNotice?: string;
  copyLabel?: string;
  copiedLabel?: string;
  autoRunLabel?: string;
  expandLabel?: string;
  collapseLabel?: string;
  htmlTabLabel?: string;
  cssTabLabel?: string;
  linesLabel?: string;
  shortcutsHint?: string;
  editorAriaLabel?: string;
};

function isPureCssSnippet(code: string): boolean {
  return !/<[a-zA-Z!]/.test(code);
}

// Provides a realistic semantic HTML canvas covering common selectors used across
// CSS lessons (.card, .panel, .container, .course-grid, nav, table, forms, etc.)
// so CSS-only lessons render visually instead of displaying raw CSS text.
function buildDefaultCssCanvas(locale: string): string {
  if (locale === "ar") {
    return `<header class="navbar">
  <nav>
    <ul>
      <li><a href="https://sanad.academy">أكاديمية سند</a></li>
      <li><a href="#lessons">الدروس</a></li>
    </ul>
  </nav>
  <span class="badge">جديد</span>
</header>

<main class="container">
  <section class="card-shell">
    <article class="card featured course-card course-card--featured">
      <div class="avatar">س</div>
      <h1 class="heading course-card__title">معاينة تنسيق CSS</h1>
      <h2>عنوان فرعي للتجربة</h2>
      <p>عدّل قواعد CSS في المحرر وشاهد النتيجة مباشرةً على هذه العناصر.</p>
      <div class="panel">
        <label for="demo-email">البريد الإلكتروني</label>
        <input id="demo-email" type="email" required placeholder="learner@sanad.academy">
        <p class="error">مثال رسالة تنبيه.</p>
        <button id="submit" class="primary" type="button">زر رئيسي</button>
      </div>
    </article>
  </section>

  <section class="course-grid stage">
    <div class="tile card">بطاقة 1</div>
    <div class="tile card">بطاقة 2</div>
    <div class="tile card">بطاقة 3</div>
  </section>

  <article class="article">
    <p>فقرة نصية طويلة لاختبار التخطيط متعدد الأعمدة وتنسيق الخطوط والاتجاه المنطقي في CSS الحديثة.</p>
    <pre class="code"><code>.card { padding-inline: 1.5rem; }</code></pre>
  </article>

  <table>
    <thead>
      <tr><th>العنصر</th><th>الحالة</th></tr>
    </thead>
    <tbody>
      <tr><td>HTML</td><td>متاح</td></tr>
      <tr><td>CSS</td><td>متاح</td></tr>
    </tbody>
  </table>
</main>`;
  }

  return `<header class="navbar">
  <nav>
    <ul>
      <li><a href="https://sanad.academy">Sanad Academy</a></li>
      <li><a href="#lessons">Lessons</a></li>
    </ul>
  </nav>
  <span class="badge">New</span>
</header>

<main class="container">
  <section class="card-shell">
    <article class="card featured course-card course-card--featured">
      <div class="avatar">S</div>
      <h1 class="heading course-card__title">CSS Live Preview</h1>
      <h2>Sample Subheading</h2>
      <p>Edit CSS rules in the editor and watch these semantic elements update live.</p>
      <div class="panel">
        <label for="demo-email">Email address</label>
        <input id="demo-email" type="email" required placeholder="learner@sanad.academy">
        <p class="error">Sample validation message.</p>
        <button id="submit" class="primary" type="button">Primary button</button>
      </div>
    </article>
  </section>

  <section class="course-grid stage">
    <div class="tile card">Card 1</div>
    <div class="tile card">Card 2</div>
    <div class="tile card">Card 3</div>
  </section>

  <article class="article">
    <p>Sample article paragraph to test typography, logical properties, overflow, and multi-column layouts.</p>
    <pre class="code"><code>.card { padding-inline: 1.5rem; }</code></pre>
  </article>

  <table>
    <thead>
      <tr><th>Course</th><th>Status</th></tr>
    </thead>
    <tbody>
      <tr><td>HTML</td><td>Available</td></tr>
      <tr><td>CSS</td><td>Available</td></tr>
    </tbody>
  </table>
</main>`;
}

// Inline console bridge injected into sandboxed null-origin srcDoc iframes.
function buildConsoleBridgeScript(nonce: string): string {
  const serializedNonce = JSON.stringify(nonce);
  return `<script>
(function () {
  var MAX_ENTRIES = 100;
  var entries = [];
  var nonce = ${serializedNonce};
  function formatArg(value) {
    if (typeof value === "string") return value;
    if (value instanceof Error) return value.name + ": " + value.message;
    try { return JSON.stringify(value, null, 2); } catch (e) { return String(value); }
  }
  function push(level, args) {
    if (entries.length >= MAX_ENTRIES) return;
    var parts = [];
    for (var i = 0; i < args.length; i++) parts.push(formatArg(args[i]));
    entries.push({ level: level, text: parts.join(" ") });
  }
  function flush() {
    window.parent.postMessage({ type: "sanad-playground-output", nonce: nonce, entries: entries.slice() }, "*");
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
  window.__sanadFlush = flush;
})();
</script>`;
}

function buildJsRunnerDoc(code: string, nonce: string): string {
  const serializedCode = JSON.stringify(code).replace(/<\//g, "<\\/");
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
    ${buildConsoleBridgeScript(nonce)}
  </head>
  <body>
    <script>
      try {
        var runner = new Function(${serializedCode});
        runner();
      } catch (err) {
        console.error(err instanceof Error ? err.name + ": " + err.message : String(err));
      }
      if (window.__sanadFlush) window.__sanadFlush();
    </script>
  </body>
</html>`;
}

function buildHtmlPreviewDoc(
  htmlCode: string,
  cssCode: string | null,
  locale: string,
  nonce: string,
): string {
  const dir = locale === "ar" ? "rtl" : "ltr";
  const bridge = buildConsoleBridgeScript(nonce);
  const safeCss = cssCode ? cssCode.replace(/<\/style/gi, "<\\/style") : "";
  const baseStyles = `<style>
*, *::before, *::after { box-sizing: border-box; }
body {
  margin: 0;
  padding: 1rem;
  font-family: system-ui, -apple-system, "Segoe UI", Tahoma, Arial, sans-serif;
  line-height: 1.7;
  color: #0f172a;
  background: #ffffff;
}
</style>`;

  if (cssCode !== null) {
    return `<!doctype html>
<html lang="${locale}" dir="${dir}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    ${baseStyles}
    <style>${safeCss}</style>
    ${bridge}
  </head>
  <body>
    ${htmlCode}
  </body>
</html>`;
  }

  const trimmed = htmlCode.trim();
  const isFullDoc =
    /^<!doctype\s+html/i.test(trimmed) || /^<html[\s>]/i.test(trimmed);

  if (isFullDoc) {
    if (/<head[\s>]/i.test(htmlCode)) {
      return htmlCode.replace(/<head([\s>])/i, `<head$1${bridge}`);
    }
    return `${bridge}\n${htmlCode}`;
  }

  return `<!doctype html>
<html lang="${locale}" dir="${dir}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    ${baseStyles}
    ${bridge}
  </head>
  <body>
    ${htmlCode}
  </body>
</html>`;
}

export function CodePlayground({
  initialCode,
  mode = "html",
  locale = "ar",
  languageLabel,
  runLabel,
  resetLabel,
  previewLabel,
  consoleLabel = "Console",
  consoleEmptyLabel = "No output",
  readonlyNotice,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  autoRunLabel = "Auto-run",
  expandLabel = "Expand",
  collapseLabel = "Collapse",
  htmlTabLabel = "HTML",
  cssTabLabel = "CSS",
  linesLabel = "lines",
  shortcutsHint = "Tab · Ctrl+Enter · Esc",
  editorAriaLabel,
}: CodePlaygroundProps) {
  const isCssDualMode =
    mode === "css" || (mode === "html" && isPureCssSnippet(initialCode));
  const defaultCssCanvas = useMemo(
    () => buildDefaultCssCanvas(locale),
    [locale],
  );

  const [activeTab, setActiveTab] = useState<"css" | "html">(
    isCssDualMode ? "css" : "html",
  );
  const [code, setCode] = useState(
    isCssDualMode ? defaultCssCanvas : initialCode,
  );
  const [cssCode, setCssCode] = useState(isCssDualMode ? initialCode : "");
  const [previewHtml, setPreviewHtml] = useState(
    isCssDualMode ? defaultCssCanvas : initialCode,
  );
  const [previewCss, setPreviewCss] = useState<string | null>(
    isCssDualMode ? initialCode : null,
  );

  // Default Auto-run ON for HTML/CSS (instant visual feedback), OFF for JS
  // so half-typed loops never hang the sandbox while typing.
  const [autoRun, setAutoRun] = useState(
    mode !== "javascript" && !isRunnerMode(mode),
  );
  const [runnerPhase, setRunnerPhase] = useState<
    "idle" | "loading" | "running"
  >("idle");
  const [transpiledJs, setTranspiledJs] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [runCounter, setRunCounter] = useState(1);
  const [consoleEntries, setConsoleEntries] = useState<ConsoleEntry[]>([]);
  const [copied, setCopied] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const gutterRef = useRef<HTMLDivElement | null>(null);

  const activeValue = isCssDualMode && activeTab === "css" ? cssCode : code;
  const lineCount = useMemo(
    () => Math.max(activeValue.split("\n").length, 1),
    [activeValue],
  );

  const triggerRun = useCallback((nextHtml: string, nextCss: string | null) => {
    setPreviewHtml(nextHtml);
    setPreviewCss(nextCss);
    setConsoleEntries([]);
    setRunCounter((count) => count + 1);
  }, []);

  // Debounced auto-run for live preview editing.
  useEffect(() => {
    // المشغّلات لا تعمل تلقائيًا أبدًا: التحميل يبدأ بضغطة تشغيل فقط.
    if (!autoRun || mode === "readonly" || isRunnerMode(mode)) return;
    if (
      previewHtml === code &&
      previewCss === (isCssDualMode ? cssCode : null)
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      triggerRun(code, isCssDualMode ? cssCode : null);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [
    autoRun,
    code,
    cssCode,
    isCssDualMode,
    mode,
    previewCss,
    previewHtml,
    triggerRun,
  ]);

  const runNonce = `run-${runCounter}`;
  const iframeDoc = useMemo(() => {
    if (mode === "readonly" || mode === "python" || mode === "sql") return "";
    if (mode === "javascript") return buildJsRunnerDoc(previewHtml, runNonce);
    if (mode === "typescript")
      return transpiledJs ? buildJsRunnerDoc(transpiledJs, runNonce) : "";
    return buildHtmlPreviewDoc(previewHtml, previewCss, locale, runNonce);
  }, [locale, mode, previewCss, previewHtml, runNonce, transpiledJs]);

  useEffect(() => {
    if (mode === "readonly" || mode === "python" || mode === "sql") return;

    function handleMessage(event: MessageEvent) {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const data = event.data as {
        type?: string;
        nonce?: string;
        entries?: ConsoleEntry[];
      } | null;
      if (
        !data ||
        data.type !== "sanad-playground-output" ||
        data.nonce !== runNonce
      ) {
        return;
      }
      if (Array.isArray(data.entries)) {
        // The iframe runs learner code: trust nothing about the shape.
        // Keep only well-formed entries with string text before render.
        const entries = data.entries
          .filter(
            (entry): entry is ConsoleEntry =>
              typeof entry === "object" &&
              entry !== null &&
              (entry.level === "log" ||
                entry.level === "warn" ||
                entry.level === "error") &&
              typeof entry.text === "string",
          )
          .slice(0, 200)
          .map((entry) => ({
            level: entry.level,
            text: entry.text.slice(0, 4000),
          }));
        setConsoleEntries(entries);
      }
    }

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [mode, runNonce]);

  function setActiveValue(next: string) {
    if (isCssDualMode && activeTab === "css") {
      setCssCode(next);
    } else {
      setCode(next);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Escape") {
      event.currentTarget.blur();
      return;
    }

    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      void handleRun();
      return;
    }

    if (event.key === "Tab") {
      event.preventDefault();
      const target = event.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const value = activeValue;

      if (event.shiftKey) {
        // Outdent current line by up to 2 leading spaces.
        const lineStart = value.lastIndexOf("\n", start - 1) + 1;
        const linePrefix = value.slice(lineStart, lineStart + 2);
        const removeCount = linePrefix.startsWith("  ")
          ? 2
          : linePrefix.startsWith(" ")
            ? 1
            : 0;
        if (removeCount === 0) return;

        const updated =
          value.slice(0, lineStart) + value.slice(lineStart + removeCount);
        setActiveValue(updated);
        window.requestAnimationFrame(() => {
          const nextStart = Math.max(lineStart, start - removeCount);
          const nextEnd = Math.max(lineStart, end - removeCount);
          target.setSelectionRange(nextStart, nextEnd);
        });
        return;
      }

      const updated = `${value.slice(0, start)}  ${value.slice(end)}`;
      setActiveValue(updated);
      window.requestAnimationFrame(() => {
        target.setSelectionRange(start + 2, start + 2);
      });
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(activeValue);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  async function handleRun() {
    if (!isRunnerMode(mode)) {
      triggerRun(code, isCssDualMode ? cssCode : null);
      return;
    }
    if (runnerPhase !== "idle") return;
    setConsoleEntries([]);
    setTranspiledJs(null);
    try {
      if (mode === "python") {
        setConsoleEntries(await runPythonInBrowser(code, setRunnerPhase));
      } else if (mode === "sql") {
        setConsoleEntries(await runSqlInBrowser(code, setRunnerPhase));
      } else {
        const result = await transpileTypeScriptInBrowser(code, setRunnerPhase);
        if (result.js) {
          setTranspiledJs(result.js);
          setRunCounter((count) => count + 1);
        } else {
          setConsoleEntries(result.entries);
        }
      }
    } catch (error) {
      // فشل تحميل البيئة من CDN: رسالة واضحة، والمحرر يبقى يعمل.
      setConsoleEntries([
        {
          level: "error",
          text:
            (locale === "ar"
              ? "تعذّر تحميل بيئة التشغيل داخل المتصفح. تحقق من اتصالك ثم أعد المحاولة، أو انسخ الكود وشغّله محليًا. "
              : "Could not load the in-browser runtime. Check your connection and retry, or copy the code and run it locally. ") +
            (error instanceof Error ? error.message : String(error)),
        },
      ]);
    } finally {
      setRunnerPhase("idle");
    }
  }

  function handleReset() {
    const nextHtml = isCssDualMode ? defaultCssCanvas : initialCode;
    const nextCss = isCssDualMode ? initialCode : "";
    setCode(nextHtml);
    setCssCode(nextCss);
    setConsoleEntries([]);
    setTranspiledJs(null);
    triggerRun(nextHtml, isCssDualMode ? nextCss : null);
  }

  const badge =
    languageLabel ??
    (mode === "javascript"
      ? "JavaScript"
      : isCssDualMode
        ? "CSS + HTML"
        : "HTML / CSS");

  if (mode === "readonly") {
    const draftLines = Math.max(code.split("\n").length, 1);
    const heightClass = expanded ? "h-[30rem]" : "h-80";

    function handleReadonlyKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
      if (event.key !== "Tab") return;
      event.preventDefault();
      const target = event.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const nextValue = `${code.slice(0, start)}  ${code.slice(end)}`;
      setCode(nextValue);
      requestAnimationFrame(() => {
        target.selectionStart = start + 2;
        target.selectionEnd = start + 2;
      });
    }

    return (
      <div
        className={
          expanded
            ? "overflow-hidden rounded-md border-2 border-primary/40 bg-surface shadow-xl"
            : "overflow-hidden rounded-md border border-border bg-surface"
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-soft/50 px-3 py-2.5 sm:px-4">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span className="max-w-full break-words rounded-sm bg-primary-soft px-2 py-0.5 font-mono text-xs font-bold leading-6 text-primary [overflow-wrap:anywhere]">
              <bdi dir="ltr">{badge}</bdi>
            </span>
            <span className="break-words text-[0.7rem] font-semibold leading-5 text-muted">
              {draftLines} {linesLabel}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              className="max-w-full break-words rounded-md border border-border bg-background px-2.5 py-1.5 text-center text-xs font-bold leading-snug text-foreground-subtle hover:bg-surface-soft"
              onClick={handleCopy}
              type="button"
            >
              {copied ? copiedLabel : copyLabel}
            </button>
            <button
              className="max-w-full break-words rounded-md border border-border bg-background px-2.5 py-1.5 text-center text-xs font-bold leading-snug text-foreground-subtle hover:bg-surface-soft"
              onClick={() => setCode(initialCode)}
              type="button"
            >
              {resetLabel}
            </button>
            <button
              className="max-w-full break-words rounded-md border border-border bg-background px-2.5 py-1.5 text-center text-xs font-bold leading-snug text-foreground-subtle hover:bg-surface-soft"
              onClick={() => setExpanded((current) => !current)}
              type="button"
            >
              {expanded ? collapseLabel : expandLabel}
            </button>
          </div>
        </div>
        <div
          className={`grid ${heightClass} grid-cols-[2.75rem_minmax(0,1fr)] bg-[#0b1220] font-mono text-sm leading-7`}
          dir="ltr"
        >
          <div
            aria-hidden="true"
            className="select-none overflow-hidden border-e border-white/10 px-2 py-4 text-end text-xs leading-7 text-[#64748b]"
          >
            {Array.from({ length: draftLines }, (_, index) => (
              <div key={index}>{index + 1}</div>
            ))}
          </div>
          <textarea
            aria-label={editorAriaLabel ?? `${badge} editor`}
            className="h-full w-full resize-none bg-transparent p-4 font-mono text-sm leading-7 text-[#e8eef8] outline-none"
            dir="ltr"
            onChange={(event) => setCode(event.target.value)}
            onKeyDown={handleReadonlyKeyDown}
            spellCheck={false}
            value={code}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface-soft px-4 py-2.5 text-xs leading-6 text-foreground-subtle">
          <span className="min-w-0 break-words [overflow-wrap:anywhere]">
            {readonlyNotice ??
              (locale === "ar"
                ? "محرر تفاعلي جاهز للتعديل والنسخ — لتنفيذ شيفرات هذه اللغة شغّلها محليًا في بيئتها الرسمية."
                : "Interactive scratchpad ready to edit and copy — run this language locally in its official runtime.")}
          </span>
          <span className="min-w-0 break-words font-mono text-[0.65rem] leading-5 text-muted [overflow-wrap:anywhere]">
            {shortcutsHint}
          </span>
        </div>
      </div>
    );
  }

  const paneHeightClass = expanded ? "h-[32rem]" : "h-80";

  return (
    <div
      className={
        expanded
          ? "overflow-hidden rounded-md border-2 border-primary/40 bg-surface shadow-xl"
          : "overflow-hidden rounded-md border border-border bg-surface"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-soft/50 px-3 py-2.5 sm:px-4">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          {isCssDualMode ? (
            <div className="inline-flex max-w-full flex-wrap rounded-md border border-border bg-background p-0.5">
              <button
                aria-pressed={activeTab === "css"}
                className={
                  activeTab === "css"
                    ? "max-w-full break-words rounded-sm bg-primary px-2.5 py-1 text-center font-mono text-xs font-bold leading-6 text-white [overflow-wrap:anywhere]"
                    : "max-w-full break-words rounded-sm px-2.5 py-1 text-center font-mono text-xs font-bold leading-6 text-foreground-subtle [overflow-wrap:anywhere] hover:bg-surface-soft"
                }
                onClick={() => setActiveTab("css")}
                type="button"
              >
                {cssTabLabel}
              </button>
              <button
                aria-pressed={activeTab === "html"}
                className={
                  activeTab === "html"
                    ? "max-w-full break-words rounded-sm bg-primary px-2.5 py-1 text-center font-mono text-xs font-bold leading-6 text-white [overflow-wrap:anywhere]"
                    : "max-w-full break-words rounded-sm px-2.5 py-1 text-center font-mono text-xs font-bold leading-6 text-foreground-subtle [overflow-wrap:anywhere] hover:bg-surface-soft"
                }
                onClick={() => setActiveTab("html")}
                type="button"
              >
                {htmlTabLabel}
              </button>
            </div>
          ) : (
            <span className="max-w-full break-words rounded-sm bg-surface-strong px-2 py-1 font-mono text-xs font-bold leading-6 text-foreground [overflow-wrap:anywhere]">
              <bdi dir="ltr">{badge}</bdi>
            </span>
          )}

          {!isRunnerMode(mode) && (
            <label className="inline-flex max-w-full cursor-pointer items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-semibold leading-6 text-foreground-subtle">
              <input
                checked={autoRun}
                onChange={(event) => setAutoRun(event.target.checked)}
                type="checkbox"
              />
              <span className="min-w-0 break-words">{autoRunLabel}</span>
            </label>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            className="max-w-full break-words rounded-md border border-border bg-surface px-2.5 py-1.5 text-center text-xs font-bold leading-snug text-foreground-subtle hover:bg-surface-soft"
            onClick={handleCopy}
            type="button"
          >
            {copied ? copiedLabel : copyLabel}
          </button>
          <button
            className="max-w-full break-words rounded-md border border-border bg-surface px-2.5 py-1.5 text-center text-xs font-bold leading-snug text-foreground-subtle hover:bg-surface-soft"
            onClick={() => setExpanded((current) => !current)}
            type="button"
          >
            {expanded ? collapseLabel : expandLabel}
          </button>
          <button
            className="max-w-full break-words rounded-md border border-border bg-surface px-2.5 py-1.5 text-center text-xs font-bold leading-snug text-foreground-subtle hover:bg-surface-soft"
            onClick={handleReset}
            type="button"
          >
            {resetLabel}
          </button>
          <button
            className="max-w-full break-words rounded-md bg-primary px-3 py-1.5 text-center text-xs font-bold leading-snug text-white hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"
            disabled={runnerPhase !== "idle"}
            onClick={() => void handleRun()}
            type="button"
          >
            {runnerPhase === "loading"
              ? locale === "ar"
                ? "جارٍ تحميل بيئة التشغيل…"
                : "Loading runtime…"
              : runnerPhase === "running"
                ? locale === "ar"
                  ? "جارٍ التشغيل…"
                  : "Running…"
                : runLabel}
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col border-b border-border md:border-b-0 md:border-e">
          <div
            className={`grid ${paneHeightClass} grid-cols-[2.75rem_minmax(0,1fr)] bg-[#0b1220] font-mono text-sm leading-7`}
            dir="ltr"
          >
            <div
              aria-hidden="true"
              className="select-none overflow-hidden border-e border-white/10 px-2 py-4 text-end text-xs leading-7 text-[#64748b]"
              ref={gutterRef}
            >
              {Array.from({ length: lineCount }, (_, index) => (
                <div key={index}>{index + 1}</div>
              ))}
            </div>
            <textarea
              aria-label={editorAriaLabel ?? runLabel}
              className="h-full w-full resize-none overflow-auto bg-transparent px-3 py-4 font-mono text-sm leading-7 text-[#e8eef8] outline-none"
              dir="ltr"
              onChange={(event) => setActiveValue(event.target.value)}
              onKeyDown={handleKeyDown}
              onScroll={(event) => {
                if (gutterRef.current) {
                  gutterRef.current.scrollTop = event.currentTarget.scrollTop;
                }
              }}
              ref={textareaRef}
              spellCheck={false}
              value={activeValue}
              wrap="off"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#080d18] px-3 py-1.5 font-mono text-[11px] text-[#9ca3af]">
            <span className="min-w-0 break-words" dir="ltr">
              {lineCount} {linesLabel}
            </span>
            <span
              className="min-w-0 break-words [overflow-wrap:anywhere]"
              dir="ltr"
            >
              {shortcutsHint}
            </span>
          </div>
        </div>

        {mode === "javascript" || isRunnerMode(mode) ? (
          <div className="flex min-w-0 flex-col">
            <div className="break-words border-b border-border px-4 py-2 text-xs font-bold leading-6 text-foreground [overflow-wrap:anywhere]">
              {consoleLabel}
            </div>
            <div
              aria-live="polite"
              className={`${paneHeightClass} flex-1 overflow-auto bg-[#0b1220] p-4 font-mono text-sm leading-7 text-[#e8eef8]`}
              dir="ltr"
            >
              {consoleEntries.length === 0 ? (
                <p className="break-words text-xs leading-6 text-[#9ca3af] [overflow-wrap:anywhere]">
                  {consoleEmptyLabel}
                </p>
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
                      <pre className="whitespace-pre-wrap break-words font-mono [overflow-wrap:anywhere]">
                        {entry.text}
                      </pre>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {(mode === "javascript" || mode === "typescript") && (
              <iframe
                className="hidden"
                key={runNonce}
                ref={iframeRef}
                sandbox="allow-scripts"
                srcDoc={iframeDoc}
                title={consoleLabel}
              />
            )}
          </div>
        ) : (
          <div className="flex min-w-0 flex-col">
            <div className="break-words border-b border-border px-4 py-2 text-xs font-bold leading-6 text-foreground [overflow-wrap:anywhere]">
              {previewLabel}
            </div>
            <iframe
              className={`${paneHeightClass} w-full flex-1 bg-white`}
              key={runNonce}
              ref={iframeRef}
              sandbox="allow-scripts"
              srcDoc={iframeDoc}
              title={previewLabel}
            />
            {consoleEntries.length > 0 && (
              <div
                aria-live="polite"
                className="max-h-32 overflow-auto border-t border-border bg-[#0b1220] px-4 py-2.5 font-mono text-xs leading-6"
                dir="ltr"
              >
                <p className="mb-1 break-words text-[10px] font-bold uppercase leading-5 tracking-wider text-[#9ca3af] [overflow-wrap:anywhere]">
                  {consoleLabel}
                </p>
                <ul className="space-y-1">
                  {consoleEntries.map((entry, index) => (
                    <li
                      className={
                        entry.level === "error"
                          ? "text-[#fca5a5]"
                          : entry.level === "warn"
                            ? "text-[#fcd34d]"
                            : "text-[#86efac]"
                      }
                      key={`${runNonce}-html-${index}`}
                    >
                      <pre className="whitespace-pre-wrap break-words font-mono [overflow-wrap:anywhere]">
                        {entry.text}
                      </pre>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
      {isRunnerMode(mode) && (
        <div className="border-t border-border bg-surface-soft px-4 py-2.5 text-xs leading-6 text-foreground-subtle">
          <span className="break-words [overflow-wrap:anywhere]">
            {runnerNotice(mode, locale)}
          </span>
        </div>
      )}
    </div>
  );
}
