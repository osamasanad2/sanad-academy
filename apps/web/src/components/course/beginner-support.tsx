"use client";

import { useState } from "react";
import type {
  LessonCommonMistake,
  LessonMicroCheck,
} from "@/data/course-types";
import { RichText } from "@/components/course/rich-text";
import { BilingualTitle } from "@/components/course/bilingual-title";

/**
 * قسم دعم المبتدئين في نهاية الدرس: أخطاء شائعة وكيف تُصلَح
 * وكيف تُقرأ رسالة الخطأ، ثم سؤال تحقق سريع بتلميح وإجابة فورية.
 * النصوص ثنائية اللغة داخل بيانات الدرس نفسها، والتسميات هنا
 * شرطية عربي/إنجليزي كما في شارات مستويات التمارين.
 */
export function BeginnerSupport({
  locale,
  commonMistakes,
  microCheck,
}: {
  locale: string;
  commonMistakes?: LessonCommonMistake[];
  microCheck?: LessonMicroCheck;
}) {
  const ar = locale === "ar";
  const [selected, setSelected] = useState<number | null>(null);
  const [hintShown, setHintShown] = useState(false);

  if ((!commonMistakes || commonMistakes.length === 0) && !microCheck) {
    return null;
  }

  const answered = selected !== null;
  const correct = microCheck !== undefined && selected === microCheck.answer;

  return (
    <>
      {commonMistakes && commonMistakes.length > 0 && (
        <section className="mt-8 rounded-md border border-warning/30 bg-warning-soft/40 p-5 sm:p-7">
          <h2 className="text-xl font-black text-foreground">
            {ar
              ? "أخطاء المبتدئين الشائعة — وكيف تصلحها بهدوء"
              : "Common beginner mistakes — and how to fix them calmly"}
          </h2>
          <p className="mt-2 text-sm leading-8 text-foreground-subtle">
            {ar
              ? "كل من تعلّم قبلك وقع في هذه الأخطاء. الخطأ ليس فشلًا؛ هو رسالة تخبرك أين تنظر. اقرأها بهدوء وستصلحها بنفسك."
              : "Everyone who learned before you made these mistakes. An error is not failure; it is a message telling you where to look. Read it calmly and you will fix it yourself."}
          </p>
          <div className="mt-5 grid gap-4">
            {commonMistakes.map((item, index) => (
              <article
                className="rounded-md border border-border bg-surface p-4 sm:p-5"
                key={`${index}-${item.title.en}`}
              >
                <h3 className="text-base font-black text-foreground">
                  {index + 1}.{" "}
                  <BilingualTitle
                    locale={locale}
                    titleAr={item.title.ar}
                    titleEn={item.title.en}
                  />
                </h3>
                <p className="mt-2 text-sm leading-8 text-foreground-subtle">
                  <span className="font-black text-error">
                    {ar ? "ما يحدث: " : "What happens: "}
                  </span>
                  <RichText text={ar ? item.mistake.ar : item.mistake.en} />
                </p>
                {item.errorMessage && (
                  <div className="mt-3">
                    <p className="text-xs font-black text-muted">
                      {ar
                        ? "رسالة الخطأ كما ستراها — اقرأ آخر سطر أولًا:"
                        : "The error message as you will see it — read the last line first:"}
                    </p>
                    <pre
                      className="mt-1.5 overflow-x-auto rounded-md bg-[#0b1220] p-3 font-mono text-xs leading-6 text-[#fca5a5]"
                      dir="ltr"
                    >
                      {item.errorMessage}
                    </pre>
                  </div>
                )}
                <p className="mt-3 text-sm leading-8 text-foreground-subtle">
                  <span className="font-black text-success">
                    {ar ? "الإصلاح: " : "The fix: "}
                  </span>
                  <RichText text={ar ? item.fix.ar : item.fix.en} />
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {microCheck && (
        <section className="mt-8 rounded-md border border-primary/25 bg-primary-soft/40 p-5 sm:p-7">
          <h2 className="text-xl font-black text-foreground">
            {ar ? "تحقق سريع قبل أن تكمل" : "Quick check before you continue"}
          </h2>
          <p className="mt-3 text-base font-bold leading-9 text-foreground">
            <RichText
              text={ar ? microCheck.question.ar : microCheck.question.en}
            />
          </p>

          {!answered && (
            <button
              className="mt-3 text-sm font-black text-primary hover:underline"
              onClick={() => setHintShown((value) => !value)}
              type="button"
            >
              {hintShown
                ? ar
                  ? "إخفاء التلميح"
                  : "Hide the hint"
                : ar
                  ? "أحتاج تلميحًا"
                  : "I need a hint"}
            </button>
          )}
          {hintShown && !answered && (
            <p className="mt-2 rounded-md border border-border bg-surface p-3 text-sm leading-8 text-foreground-subtle">
              <RichText text={ar ? microCheck.hint.ar : microCheck.hint.en} />
            </p>
          )}

          <div className="mt-4 grid gap-2.5">
            {(ar ? microCheck.options.ar : microCheck.options.en).map(
              (option, index) => {
                const isAnswer = index === microCheck.answer;
                const isSelected = index === selected;
                const stateClass = !answered
                  ? "border-border bg-surface hover:border-primary/50"
                  : isAnswer
                    ? "border-success/60 bg-success-soft/60"
                    : isSelected
                      ? "border-error/60 bg-error-soft/60"
                      : "border-border bg-surface opacity-70";
                return (
                  <button
                    aria-pressed={isSelected}
                    className={`rounded-md border p-3.5 text-start text-sm font-bold leading-7 text-foreground transition-colors ${stateClass}`}
                    key={index}
                    onClick={() => setSelected(index)}
                    type="button"
                  >
                    <RichText text={option} />
                  </button>
                );
              },
            )}
          </div>

          {answered && (
            <div
              aria-live="polite"
              className={`mt-4 rounded-md border p-4 text-sm leading-8 ${
                correct
                  ? "border-success/40 bg-success-soft/50 text-foreground"
                  : "border-warning/40 bg-warning-soft/50 text-foreground"
              }`}
            >
              <p className="font-black">
                {correct
                  ? ar
                    ? "أحسنت، إجابة صحيحة. أكمل بثقة."
                    : "Well done, that is correct. Keep going with confidence."
                  : ar
                    ? "قريب! الإجابة الصحيحة مظللة بالأخضر، واقرأ السبب:"
                    : "Close! The correct answer is highlighted in green; read why:"}
              </p>
              <p className="mt-1.5 text-foreground-subtle">
                <RichText
                  text={
                    ar ? microCheck.explanation.ar : microCheck.explanation.en
                  }
                />
              </p>
              <button
                className="mt-3 text-sm font-black text-primary hover:underline"
                onClick={() => {
                  setSelected(null);
                  setHintShown(false);
                }}
                type="button"
              >
                {ar ? "حاول مرة أخرى" : "Try again"}
              </button>
            </div>
          )}
        </section>
      )}
    </>
  );
}
