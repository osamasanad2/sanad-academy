"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  answerWithOptionalRemote,
  MAX_ASSISTANT_QUESTION_LENGTH,
} from "@/lib/assistant/engine";
import type {
  AssistantAnswer,
  AssistantIndex,
  AssistantLocale,
} from "@/lib/assistant/types";

type ChatMessage =
  | { id: number; role: "user"; text: string }
  | { id: number; role: "assistant"; answer: AssistantAnswer };

const HISTORY_KEY = "sanad-assistant-history";
let nextId = 1;

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
    </svg>
  );
}

export function AiAssistant() {
  const t = useTranslations("Assistant");
  const locale = (useLocale() === "ar" ? "ar" : "en") as AssistantLocale;
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [indexState, setIndexState] = useState<
    "idle" | "loading" | "ready" | "error"
  >("idle");
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const indexRef = useRef<AssistantIndex | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const suggestions = [
    t("suggestion1"),
    t("suggestion2"),
    t("suggestion3"),
    t("suggestion4"),
  ];

  const loadIndex = useCallback(async () => {
    if (indexRef.current) return indexRef.current;
    setIndexState("loading");
    try {
      const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
      const response = await fetch(`${basePath}/assistant-index.json`);
      if (!response.ok) throw new Error(`index ${response.status}`);
      const index = (await response.json()) as AssistantIndex;
      indexRef.current = index;
      setIndexState("ready");
      return index;
    } catch {
      setIndexState("error");
      return null;
    }
  }, []);

  function openAssistant() {
    setOpen(true);
    void loadIndex();
    if (messages.length === 0) {
      try {
        const saved = localStorage.getItem(HISTORY_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as ChatMessage[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setMessages(parsed.slice(-30));
            nextId = Math.max(1, ...parsed.map((m) => m.id + 1));
          }
        }
      } catch {
        // History is a convenience only; ignore storage failures.
      }
    }
  }

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
    if (messages.length > 0) {
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(messages.slice(-30)));
      } catch {
        // Ignore quota / privacy-mode failures.
      }
    }
  }, [messages, busy]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  async function ask(question: string) {
    const trimmed = question.trim();
    if (!trimmed || busy) return;
    setInput("");
    setMessages((prev) => [
      ...prev,
      { id: nextId++, role: "user", text: trimmed },
    ]);
    setBusy(true);
    const index = await loadIndex();
    if (!index) {
      setBusy(false);
      return;
    }
    // A short pause keeps the typing indicator readable; the search itself
    // is instant because it runs locally over the static index.
    const [answer] = await Promise.all([
      answerWithOptionalRemote(index, trimmed, locale),
      new Promise((resolve) => setTimeout(resolve, 450)),
    ]);
    setMessages((prev) => [
      ...prev,
      { id: nextId++, role: "assistant", answer },
    ]);
    setBusy(false);
    inputRef.current?.focus();
  }

  function clearChat() {
    setMessages([]);
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch {
      // Ignore.
    }
  }

  async function copyCode(id: number, code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard may be unavailable; the code stays selectable.
    }
  }

  const lastAnswer = [...messages]
    .reverse()
    .find((m) => m.role === "assistant");
  const followUps =
    lastAnswer?.role === "assistant"
      ? lastAnswer.answer.followUps
      : suggestions;

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={openAssistant}
          aria-label={t("open")}
          className="fixed bottom-5 end-5 z-50 flex items-center gap-2 rounded-full bg-primary px-4 py-3 font-semibold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <SparkleIcon className="h-5 w-5" />
          <span className="hidden sm:inline">{t("launcher")}</span>
        </button>
      )}

      {open && (
        <section
          aria-label={t("title")}
          className="fixed inset-x-3 bottom-3 z-50 flex max-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl sm:inset-x-auto sm:bottom-5 sm:end-5 sm:h-[min(640px,calc(100dvh-2.5rem))] sm:w-[min(420px,calc(100vw-2.5rem))]"
        >
          <header className="flex items-center gap-3 bg-gradient-to-l from-primary to-primary-hover px-4 py-3 text-white">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20">
              <SparkleIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-base font-bold leading-tight">
                {t("title")}
              </h2>
              <p className="truncate text-xs text-white/85">{t("subtitle")}</p>
            </div>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={clearChat}
                className="rounded-full px-2 py-1 text-xs font-semibold text-white/90 transition hover:bg-white/20"
              >
                {t("clear")}
              </button>
            )}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t("close")}
              className="flex h-8 w-8 items-center justify-center rounded-full text-lg leading-none transition hover:bg-white/20"
            >
              ×
            </button>
          </header>

          <div
            ref={scrollRef}
            role="log"
            aria-live="polite"
            aria-label={t("title")}
            className="flex-1 space-y-3 overflow-y-auto bg-background px-3 py-4"
          >
            <div className="max-w-[88%] rounded-2xl rounded-ss-sm bg-surface px-3.5 py-2.5 text-sm leading-relaxed text-foreground shadow-sm">
              {t("greeting")}
            </div>

            {messages.map((message) =>
              message.role === "user" ? (
                <div key={message.id} className="flex justify-end">
                  <div className="max-w-[88%] whitespace-pre-wrap rounded-2xl rounded-se-sm bg-primary px-3.5 py-2.5 text-sm leading-relaxed text-white shadow-sm">
                    {message.text}
                  </div>
                </div>
              ) : (
                <div
                  key={message.id}
                  className="max-w-[92%] space-y-2.5 rounded-2xl rounded-ss-sm bg-surface px-3.5 py-3 text-sm leading-relaxed text-foreground shadow-sm"
                >
                  {message.answer.paragraphs.map((paragraph, i) => (
                    <p key={i} className="whitespace-pre-wrap">
                      {paragraph}
                    </p>
                  ))}
                  {message.answer.code && (
                    <div className="overflow-hidden rounded-xl border border-border">
                      <div className="flex items-center justify-between bg-surface-soft px-3 py-1.5 text-xs text-muted">
                        <span dir="ltr" className="font-mono">
                          {message.answer.code.language}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            copyCode(message.id, message.answer.code!.code)
                          }
                          className="font-semibold text-primary hover:underline"
                        >
                          {copiedId === message.id ? t("copied") : t("copy")}
                        </button>
                      </div>
                      <pre
                        dir="ltr"
                        className="max-h-64 overflow-auto bg-[#0b1220] p-3 text-left font-mono text-xs leading-relaxed text-slate-100"
                      >
                        <code>{message.answer.code.code}</code>
                      </pre>
                    </div>
                  )}
                  {message.answer.links.length > 0 && (
                    <ul className="space-y-1.5">
                      {message.answer.links.map((link) => (
                        <li key={`${link.href}-${link.label}`}>
                          <Link
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="flex items-center justify-between gap-2 rounded-xl bg-primary-soft px-3 py-2 font-semibold text-primary transition hover:bg-surface-strong"
                          >
                            <span className="min-w-0 truncate">
                              {link.label}
                            </span>
                            {link.hint && (
                              <span className="shrink-0 text-xs font-normal text-muted">
                                {link.hint}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ),
            )}

            {busy && (
              <div
                className="flex w-fit items-center gap-1.5 rounded-2xl rounded-ss-sm bg-surface px-3.5 py-3 shadow-sm"
                aria-label={t("thinking")}
              >
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className="h-2 w-2 animate-bounce rounded-full bg-primary"
                    style={{ animationDelay: `${dot * 150}ms` }}
                  />
                ))}
              </div>
            )}

            {indexState === "error" && (
              <div className="rounded-2xl bg-error-soft px-3.5 py-2.5 text-sm text-error">
                {t("loadError")}{" "}
                <button
                  type="button"
                  onClick={() => void loadIndex()}
                  className="font-bold underline"
                >
                  {t("retry")}
                </button>
              </div>
            )}
          </div>

          <div className="border-t border-border bg-surface px-3 pb-3 pt-2.5">
            <div className="mb-2.5 flex flex-wrap gap-1.5">
              {followUps.slice(0, 4).map((question) => (
                <button
                  key={question}
                  type="button"
                  disabled={busy}
                  onClick={() => void ask(question)}
                  className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground-subtle transition hover:border-primary hover:text-primary disabled:opacity-50"
                >
                  {question}
                </button>
              ))}
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void ask(input);
              }}
              className="flex items-end gap-2"
            >
              <label htmlFor="sanad-assistant-input" className="sr-only">
                {t("placeholder")}
              </label>
              <textarea
                id="sanad-assistant-input"
                maxLength={MAX_ASSISTANT_QUESTION_LENGTH}
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    void ask(input);
                  }
                }}
                placeholder={t("placeholder")}
                rows={1}
                className="max-h-28 min-h-11 flex-1 resize-none rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-primary"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label={t("send")}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white transition hover:bg-primary-hover disabled:opacity-40"
              >
                <svg
                  className="h-5 w-5 rtl:-scale-x-100"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 2 11 13" />
                  <path d="M22 2 15 22l-4-9-9-4 20-7z" />
                </svg>
              </button>
            </form>
            <p className="mt-2 text-center text-[11px] leading-snug text-muted">
              {t("privacyNote")}
            </p>
          </div>
        </section>
      )}
    </>
  );
}
