"use client";

import { useSyncExternalStore } from "react";

/**
 * "How was this lesson?" difficulty feedback at the end of every lesson.
 *
 * Storage is deliberately local-only for now: the choice is kept in the
 * student's own browser (localStorage) and, when GoatCounter is loaded,
 * sent as one anonymous event path (/feedback/<course>/<lesson>/<choice>)
 * with no personal data. There is no backend aggregation yet, so counts
 * are indicative only — see the PR description. It never touches lesson
 * progress or the 60% module gate.
 */

type Choice = "clear" | "needs-examples" | "too-long";

const STORAGE_KEY = "sanad_lesson_feedback_v1";
const UPDATE_EVENT = "sanad-lesson-feedback-updated";

const OPTIONS: { id: Choice; ar: string; en: string }[] = [
  { id: "clear", ar: "واضح جدًا", en: "Very clear" },
  { id: "needs-examples", ar: "يحتاج أمثلة أكثر", en: "Needs more examples" },
  { id: "too-long", ar: "طويل جدًا", en: "Too long" },
];

// Fallback when localStorage is unavailable (private mode): the choice
// still shows for this session, it just does not persist.
const memoryStore: Record<string, { choice: Choice; at: string }> = {};

function readStore(): Record<string, { choice: Choice; at: string }> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    const stored =
      parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? (parsed as Record<string, { choice: Choice; at: string }>)
        : {};
    return { ...stored, ...memoryStore };
  } catch {
    return memoryStore;
  }
}

function writeChoice(key: string, choice: Choice) {
  try {
    const store = readStore();
    store[key] = { choice, at: new Date().toISOString() };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    memoryStore[key] = { choice, at: new Date().toISOString() };
  }
  window.dispatchEvent(new Event(UPDATE_EVENT));
}

function sendGoatCounterEvent(
  courseSlug: string,
  lessonSlug: string,
  choice: Choice,
) {
  try {
    const gc = (
      window as unknown as {
        goatcounter?: {
          count?: (options: {
            path: string;
            title: string;
            event: boolean;
          }) => void;
        };
      }
    ).goatcounter;
    // No-op on localhost/preview: the analytics script is not loaded there.
    gc?.count?.({
      path: `/feedback/${courseSlug}/${lessonSlug}/${choice}`,
      title: `Lesson feedback: ${choice}`,
      event: true,
    });
  } catch {
    // Analytics must never break the lesson page.
  }
}

export function LessonDifficultyFeedback({
  courseSlug,
  lessonSlug,
  locale,
}: {
  courseSlug: string;
  lessonSlug: string;
  locale: string;
}) {
  const ar = locale === "ar";
  const key = `${courseSlug}/${lessonSlug}`;
  const selected = useSyncExternalStore(
    (onChange) => {
      window.addEventListener(UPDATE_EVENT, onChange);
      return () => window.removeEventListener(UPDATE_EVENT, onChange);
    },
    () => readStore()[key]?.choice ?? null,
    () => null,
  );

  function choose(choice: Choice) {
    const previous = selected;
    writeChoice(key, choice);
    // One event per actual change, so re-tapping does not inflate counts.
    if (previous !== choice) {
      sendGoatCounterEvent(courseSlug, lessonSlug, choice);
    }
  }

  return (
    <section
      aria-label={ar ? "تقييم صعوبة الدرس" : "Lesson difficulty feedback"}
      className="mt-8 rounded-md border border-border bg-surface p-5 sm:p-6"
    >
      <h2 className="text-base font-black text-foreground">
        {ar ? "كيف وجدت هذا الدرس؟" : "How did you find this lesson?"}
      </h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {OPTIONS.map((option) => {
          const active = selected === option.id;
          return (
            <button
              aria-pressed={active}
              className={
                active
                  ? "rounded-md border-2 border-primary bg-primary-soft px-4 py-2 text-sm font-black text-primary"
                  : "rounded-md border border-border bg-surface px-4 py-2 text-sm font-bold text-foreground-subtle transition-colors hover:border-primary/40 hover:text-primary"
              }
              key={option.id}
              onClick={() => choose(option.id)}
              type="button"
            >
              {ar ? option.ar : option.en}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-3 text-sm leading-7 text-muted">
        {selected
          ? ar
            ? "شكرًا! حفظنا اختيارك على جهازك، وسيساعدنا على تحسين الدروس."
            : "Thank you! Your choice is saved on your device and helps us improve lessons."
          : ar
            ? "اختيارك يُحفظ على جهازك فقط، دون أي بيانات شخصية، ولا يؤثر في تقدمك."
            : "Your choice is saved only on your device, with no personal data, and does not affect your progress."}
      </p>
    </section>
  );
}
