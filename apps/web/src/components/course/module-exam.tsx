"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { RichText } from "@/components/course/rich-text";
import { shuffledOptionOrder } from "@/lib/quiz-options";
import { PASS_SCORE_THRESHOLD, type CourseModule } from "@/data/course-modules";
import type { LessonQuizQuestion } from "@/data/course-types";
import { apiClient, isApiConfigured } from "@/lib/api-client";
import {
  isFinalExamUnlocked,
  isModuleUnlocked,
  recordFinalExamResult,
  recordModuleExamResult,
  useCourseProgress,
} from "@/lib/course-progress";

type ModuleExamProps = {
  mode: "module" | "final";
  courseSlug: string;
  courseTitle: string;
  locale: string;
  modules: CourseModule[];
  activeModule?: CourseModule;
  activeModuleIndex?: number;
  questions: LessonQuizQuestion[];
  nextHref?: string;
  nextLabel?: string;
  reviewHref: string;
};

function deterministicShuffle<T>(items: T[], seed: number): T[] {
  const copy = [...items];
  let state = seed + 1;
  for (let i = copy.length - 1; i > 0; i -= 1) {
    state = (state * 1664525 + 1013904223) % 4294967296;
    const j = state % (i + 1);
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

export function ModuleExam({
  mode,
  courseSlug,
  courseTitle,
  locale,
  modules,
  activeModule,
  activeModuleIndex = 0,
  questions,
  nextHref,
  nextLabel,
  reviewHref,
}: ModuleExamProps) {
  const t = useTranslations("CourseModules");
  const ar = locale === "ar";
  const progress = useCourseProgress(courseSlug);

  const [attemptSeed, setAttemptSeed] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [submittedScore, setSubmittedScore] = useState<{
    correct: number;
    total: number;
    percent: number;
    passed: boolean;
    certificateCode?: string;
    serverRecorded?: boolean;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const orderedQuestions = useMemo(() => {
    if (attemptSeed === 0) return questions;
    return deterministicShuffle(questions, attemptSeed);
  }, [questions, attemptSeed]);

  const unlocked =
    mode === "final"
      ? isFinalExamUnlocked(progress, modules)
      : isModuleUnlocked(progress, modules, activeModuleIndex);

  const existingRecord =
    mode === "final"
      ? progress.finalExam
      : activeModule
        ? progress.moduleExams[activeModule.id]
        : undefined;

  const prevModule =
    mode === "module" && activeModuleIndex > 0
      ? modules[activeModuleIndex - 1]
      : undefined;

  const firstLockedModuleIndex = modules.findIndex(
    (mod) => !progress.moduleExams[mod.id]?.passed,
  );
  const firstLockedModule =
    firstLockedModuleIndex >= 0 ? modules[firstLockedModuleIndex] : undefined;

  if (!unlocked) {
    const prerequisiteHref =
      mode === "final" && firstLockedModule
        ? `/courses/${courseSlug}/module/${firstLockedModule.id}/exam`
        : prevModule
          ? `/courses/${courseSlug}/module/${prevModule.id}/exam`
          : `/courses/${courseSlug}`;

    return (
      <section className="mx-auto max-w-3xl rounded-lg border border-border bg-surface p-6 text-center sm:p-10">
        <div
          aria-hidden="true"
          className="mx-auto grid size-14 place-items-center rounded-full bg-surface-strong text-foreground"
        >
          <svg className="size-7" fill="none" viewBox="0 0 24 24">
            <path
              d="M7 11V8a5 5 0 0 1 10 0v3m-9 0h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Z"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </svg>
        </div>
        <h2 className="mt-4 text-2xl font-black text-foreground">
          {mode === "final" ? t("finalExamLockedTitle") : t("examLockedTitle")}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-foreground-subtle">
          {mode === "final"
            ? t("finalExamLockedBody", { threshold: PASS_SCORE_THRESHOLD })
            : t("moduleExamLockedBody", {
                order: prevModule?.order ?? activeModuleIndex,
                threshold: PASS_SCORE_THRESHOLD,
              })}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-black text-primary-foreground hover:opacity-90"
            href={prerequisiteHref}
          >
            {mode === "final"
              ? t("goToRequiredModule", {
                  order: firstLockedModule?.order ?? 1,
                })
              : t("goToRequiredModule", { order: prevModule?.order ?? 1 })}
          </Link>
          <Link
            className="rounded-md border border-border px-5 py-2.5 text-sm font-bold text-foreground hover:bg-surface-soft"
            href={`/courses/${courseSlug}`}
          >
            {t("backToCourse")}
          </Link>
        </div>
      </section>
    );
  }

  if (orderedQuestions.length === 0) {
    return null;
  }

  const total = orderedQuestions.length;
  const answeredCount = Object.keys(answers).length;
  const current = orderedQuestions[currentIndex];
  const options = ar ? current.optionsAr : current.optionsEn;

  async function handleSubmit() {
    if (isSubmitting) return;
    let correct = 0;
    for (let i = 0; i < total; i += 1) {
      if (answers[i] === orderedQuestions[i]?.answer) correct += 1;
    }
    const percent = Math.round((correct / total) * 100);
    const passed = percent >= PASS_SCORE_THRESHOLD;

    if (mode === "final") {
      recordFinalExamResult(courseSlug, correct, total);
    } else if (activeModule) {
      recordModuleExamResult(courseSlug, activeModule.id, correct, total);
    }

    // When an API is configured, the server grade is authoritative and is
    // what issues a verifiable certificate. Question IDs use the original
    // (pre-shuffle) position: "<moduleId>-q<n>" / "__final__-q<n>", matching
    // the seed_question_keys convention in docs/backend-deployment.md.
    // Any failure (signed out, keys not seeded yet, offline) keeps the local
    // result and is surfaced as not server-recorded, never as verified.
    let serverScore: typeof submittedScore = null;
    if (isApiConfigured()) {
      setIsSubmitting(true);
      try {
        const moduleKey =
          mode === "final" ? "__final__" : (activeModule?.id ?? "");
        const payload = {
          answers: orderedQuestions.flatMap((question, displayIndex) => {
            const selected = answers[displayIndex];
            if (selected === undefined) return [];
            const originalIndex = questions.indexOf(question);
            return [
              {
                question_id: `${moduleKey}-q${originalIndex + 1}`,
                selected_option: selected,
              },
            ];
          }),
        };
        if (mode === "final") {
          const result = await apiClient.submitFinalExam(courseSlug, payload);
          serverScore = {
            correct: result.correct,
            total: result.total,
            percent: result.score,
            passed: result.passed,
            certificateCode: result.certificate?.code,
            serverRecorded: true,
          };
          recordFinalExamResult(courseSlug, result.correct, result.total);
        } else if (activeModule) {
          const result = await apiClient.submitModuleExam(
            courseSlug,
            activeModule.id,
            payload,
          );
          serverScore = {
            correct: result.correct,
            total: result.total,
            percent: result.score,
            passed: result.passed,
            serverRecorded: true,
          };
          recordModuleExamResult(
            courseSlug,
            activeModule.id,
            result.correct,
            result.total,
          );
        }
      } catch {
        serverScore = null;
      } finally {
        setIsSubmitting(false);
      }
    }

    setSubmittedScore(
      serverScore ?? { correct, total, percent, passed, serverRecorded: false },
    );
  }

  function handleRetake() {
    setAttemptSeed((seed) => seed + 1);
    setAnswers({});
    setCurrentIndex(0);
    setSubmittedScore(null);
  }

  return (
    <div className="mx-auto max-w-4xl">
      <section className="rounded-lg border border-border bg-surface p-5 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-primary">
              {courseTitle}
            </p>
            <h1 className="mt-1 text-2xl font-black text-foreground sm:text-3xl">
              {mode === "final"
                ? t("finalExamTitle")
                : t("moduleExamTitle", {
                    order: activeModule?.order ?? activeModuleIndex + 1,
                  })}
            </h1>
            {mode === "module" && activeModule && (
              <p className="mt-1 text-sm text-foreground-subtle">
                {ar ? activeModule.titleAr : activeModule.titleEn}
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            <span className="rounded-full bg-primary-soft px-3 py-1.5 text-primary">
              {t("passRequirement", { threshold: PASS_SCORE_THRESHOLD })}
            </span>
            {existingRecord && (
              <span
                className={
                  existingRecord.passed
                    ? "rounded-full bg-success/15 px-3 py-1.5 text-success"
                    : "rounded-full bg-error/15 px-3 py-1.5 text-error"
                }
              >
                {t("bestScore", { score: existingRecord.bestScore })}
              </span>
            )}
          </div>
        </div>

        {submittedScore ? (
          <div className="mt-6">
            <div
              className={
                submittedScore.passed
                  ? "rounded-lg border border-success/40 bg-success/10 p-6 text-center"
                  : "rounded-lg border border-error/40 bg-error/10 p-6 text-center"
              }
              role="status"
              aria-live="polite"
            >
              <p
                className={
                  submittedScore.passed
                    ? "text-sm font-black text-success"
                    : "text-sm font-black text-error"
                }
              >
                {submittedScore.passed
                  ? mode === "final"
                    ? t("finalPassedBadge")
                    : t("passedBadge")
                  : t("failedBadge", { threshold: PASS_SCORE_THRESHOLD })}
              </p>
              <p className="mt-2 text-5xl font-black text-foreground" dir="ltr">
                {submittedScore.percent}%
              </p>
              <p
                className="mt-1 text-sm font-semibold text-foreground-subtle"
                dir="ltr"
              >
                {submittedScore.correct} / {submittedScore.total}
              </p>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-foreground-subtle">
                {submittedScore.passed
                  ? mode === "final"
                    ? t("finalPassedMessage")
                    : t("modulePassedMessage")
                  : t("moduleFailedMessage", {
                      threshold: PASS_SCORE_THRESHOLD,
                    })}
              </p>

              {submittedScore.certificateCode ? (
                <p className="mx-auto mt-3 max-w-xl text-sm font-semibold text-foreground">
                  {ar ? "رمز الشهادة المسجلة: " : "Recorded certificate code: "}
                  <span dir="ltr">{submittedScore.certificateCode}</span>{" "}
                  <Link
                    className="text-primary underline-offset-4 hover:underline"
                    href={`/verify?code=${encodeURIComponent(submittedScore.certificateCode)}`}
                  >
                    {ar ? "رابط التحقق" : "Verification link"}
                  </Link>
                </p>
              ) : isApiConfigured() && !submittedScore.serverRecorded ? (
                <p className="mx-auto mt-3 max-w-xl text-sm text-foreground-subtle">
                  {ar
                    ? "حُفظت نتيجتك على هذا الجهاز فقط ولم تُسجَّل على الخادم بعد. سجّل الدخول ثم أعد الاختبار لتسجيلها وإصدار شهادة قابلة للتحقق."
                    : "Your result was saved on this device only and is not recorded on the server yet. Sign in and retake the exam to record it and issue a verifiable certificate."}
                </p>
              ) : null}

              <div className="mt-5 flex flex-wrap justify-center gap-3">
                {submittedScore.passed && mode === "final" ? (
                  <Link
                    className="rounded-md bg-success px-5 py-2.5 text-sm font-black text-white hover:opacity-90"
                    href={`/courses/${courseSlug}/certificate`}
                  >
                    {ar ? "عرض وطباعة الشهادة" : "View & print certificate"}
                  </Link>
                ) : null}
                {submittedScore.passed && nextHref ? (
                  <Link
                    className="rounded-md bg-primary px-5 py-2.5 text-sm font-black text-primary-foreground hover:opacity-90"
                    href={nextHref}
                  >
                    {nextLabel ?? t("continueNext")}
                  </Link>
                ) : null}
                <button
                  className="rounded-md border border-border bg-background px-5 py-2.5 text-sm font-bold text-foreground hover:bg-surface-soft"
                  onClick={handleRetake}
                  type="button"
                >
                  {t("retakeExam")}
                </button>
                <Link
                  className="rounded-md border border-border bg-background px-5 py-2.5 text-sm font-bold text-foreground hover:bg-surface-soft"
                  href={reviewHref}
                >
                  {t("reviewLessons")}
                </Link>
              </div>
            </div>

            <h2 className="mt-8 text-lg font-black text-foreground">
              {t("reviewAnswersTitle")}
            </h2>
            <div className="mt-4 grid gap-3">
              {orderedQuestions.map((item, idx) => {
                const chosen = answers[idx];
                const isCorrect = chosen === item.answer;
                const itemOptions = ar ? item.optionsAr : item.optionsEn;
                const explanation = ar
                  ? item.explanationAr
                  : item.explanationEn;

                return (
                  <article
                    className="rounded-md border border-border bg-background p-4"
                    key={`${attemptSeed}-${idx}`}
                  >
                    <p className="font-bold text-foreground">
                      {idx + 1}.{" "}
                      <RichText text={ar ? item.questionAr : item.questionEn} />
                    </p>
                    <p
                      className={
                        isCorrect
                          ? "mt-2 text-sm font-bold text-success"
                          : "mt-2 text-sm font-bold text-error"
                      }
                    >
                      {isCorrect ? t("answerCorrect") : t("answerIncorrect")}
                    </p>
                    {!isCorrect && (
                      <p className="mt-1 text-sm text-foreground-subtle">
                        {t("correctAnswerLabel")}:{" "}
                        <strong className="text-foreground">
                          <RichText text={itemOptions[item.answer] ?? ""} />
                        </strong>
                      </p>
                    )}
                    {explanation && (
                      <p className="mt-2 rounded-md bg-surface-soft px-3 py-2 text-xs leading-6 text-foreground-subtle">
                        <strong className="text-foreground">
                          {t("explanationLabel")}:{" "}
                        </strong>
                        <RichText text={explanation} />
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-muted">
              <span>
                {t("questionProgress", {
                  current: currentIndex + 1,
                  total,
                })}
              </span>
              <span>
                {t("answeredProgress", {
                  answered: answeredCount,
                  total,
                })}
              </span>
            </div>

            <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-strong">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{
                  width: `${Math.round((answeredCount / total) * 100)}%`,
                }}
              />
            </div>

            <div
              className="mt-4 flex flex-wrap gap-1.5"
              role="navigation"
              aria-label={t("questionNavigator")}
            >
              {orderedQuestions.map((_, idx) => {
                const isActive = idx === currentIndex;
                const isAnswered = answers[idx] !== undefined;
                return (
                  <button
                    aria-current={isActive ? "step" : undefined}
                    className={
                      isActive
                        ? "grid size-8 place-items-center rounded-md bg-primary text-xs font-black text-primary-foreground"
                        : isAnswered
                          ? "grid size-8 place-items-center rounded-md border border-primary/40 bg-primary-soft text-xs font-bold text-primary"
                          : "grid size-8 place-items-center rounded-md border border-border bg-background text-xs font-bold text-muted hover:text-foreground"
                    }
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    type="button"
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <fieldset className="mt-6">
              <legend className="text-lg font-black leading-8 text-foreground">
                {currentIndex + 1}.{" "}
                <RichText text={ar ? current.questionAr : current.questionEn} />
              </legend>
              <div className="mt-4 grid gap-2.5">
                {shuffledOptionOrder(current, attemptSeed).map((optionIdx) => {
                  const option = options[optionIdx];
                  const selected = answers[currentIndex] === optionIdx;
                  return (
                    <label
                      className={
                        selected
                          ? "flex cursor-pointer items-start gap-3 rounded-md border border-primary bg-primary-soft px-4 py-3 text-sm font-bold text-foreground"
                          : "flex cursor-pointer items-start gap-3 rounded-md border border-border bg-background px-4 py-3 text-sm text-foreground hover:bg-surface-soft"
                      }
                      key={optionIdx}
                    >
                      <input
                        checked={selected}
                        className="mt-1 size-4 accent-primary"
                        name={`exam-q-${currentIndex}`}
                        onChange={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            [currentIndex]: optionIdx,
                          }))
                        }
                        type="radio"
                      />
                      <span className="leading-6">
                        <RichText text={option} />
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
              <button
                className="rounded-md border border-border px-4 py-2 text-sm font-bold text-foreground hover:bg-surface-soft disabled:cursor-not-allowed disabled:opacity-40"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((idx) => Math.max(0, idx - 1))}
                type="button"
              >
                {t("previousQuestion")}
              </button>

              <div className="flex flex-wrap gap-2">
                {currentIndex < total - 1 ? (
                  <button
                    className="rounded-md bg-primary px-5 py-2 text-sm font-black text-primary-foreground hover:opacity-90"
                    onClick={() =>
                      setCurrentIndex((idx) => Math.min(total - 1, idx + 1))
                    }
                    type="button"
                  >
                    {t("nextQuestion")}
                  </button>
                ) : null}
                <button
                  className={
                    currentIndex === total - 1
                      ? "rounded-md bg-primary px-5 py-2 text-sm font-black text-primary-foreground hover:opacity-90"
                      : "rounded-md border border-primary px-4 py-2 text-sm font-bold text-primary hover:bg-primary-soft"
                  }
                  disabled={isSubmitting}
                  onClick={handleSubmit}
                  type="button"
                >
                  {isSubmitting
                    ? ar
                      ? "جاري التسجيل…"
                      : "Recording…"
                    : t("submitExam")}
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
