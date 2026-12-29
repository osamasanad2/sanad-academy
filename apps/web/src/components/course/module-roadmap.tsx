"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BilingualTitle } from "@/components/course/bilingual-title";
import { PASS_SCORE_THRESHOLD, type CourseModule } from "@/data/course-modules";
import {
  getPassedModulesCount,
  isFinalExamUnlocked,
  isModuleUnlocked,
  resetCourseProgress,
  useCourseProgress,
} from "@/lib/course-progress";

type LessonMeta = {
  slug: string;
  titleAr: string;
  titleEn: string;
  duration: string;
};

type ModuleRoadmapProps = {
  courseSlug: string;
  locale: string;
  modules: CourseModule[];
  lessons: LessonMeta[];
};

function LockIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M7 11V8a5 5 0 0 1 10 0v3m-9 0h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function CheckIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="m5 13 4 4L19 7"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.4"
      />
    </svg>
  );
}

export function ModuleRoadmap({
  courseSlug,
  locale,
  modules,
  lessons,
}: ModuleRoadmapProps) {
  const t = useTranslations("CourseModules");
  const ar = locale === "ar";
  const progress = useCourseProgress(courseSlug);
  const bySlug = new Map(lessons.map((lesson) => [lesson.slug, lesson]));

  const passedCount = getPassedModulesCount(progress, modules);
  const totalModules = modules.length;
  const percent =
    totalModules > 0 ? Math.round((passedCount / totalModules) * 100) : 0;
  const finalUnlocked = isFinalExamUnlocked(progress, modules);
  const finalPassed = Boolean(progress.finalExam?.passed);

  return (
    <div className="mt-8 grid gap-5">
      <section className="rounded-md border border-border bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="break-words text-sm font-black leading-7 text-foreground [overflow-wrap:anywhere]">
              {t("courseProgress", {
                passed: passedCount,
                total: totalModules,
              })}
            </p>
            <p className="mt-1 text-xs font-semibold text-muted">
              {t("passRequirement", { threshold: PASS_SCORE_THRESHOLD })}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span
              className="font-mono text-lg font-black text-primary"
              dir="ltr"
            >
              {percent}%
            </span>
            {(passedCount > 0 || progress.completedLessons.length > 0) && (
              <button
                className="rounded-md border border-border px-3 py-1.5 text-xs font-bold text-foreground-subtle hover:border-error/40 hover:text-error"
                onClick={() => resetCourseProgress(courseSlug)}
                type="button"
              >
                {t("resetProgress")}
              </button>
            )}
          </div>
        </div>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-surface-strong">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>
      </section>

      {modules.map((mod, modIndex) => {
        const unlocked = isModuleUnlocked(progress, modules, modIndex);
        const examRecord = progress.moduleExams[mod.id];
        const passed = Boolean(examRecord?.passed);
        const modLessons = mod.lessonSlugs
          .map((slug) => bySlug.get(slug))
          .filter((item): item is LessonMeta => Boolean(item));

        return (
          <details
            className={
              passed
                ? "group rounded-md border border-success/40 bg-surface"
                : unlocked
                  ? "group rounded-md border border-border bg-surface"
                  : "group rounded-md border border-border/70 bg-surface-soft"
            }
            key={mod.id}
            open={unlocked && !passed}
          >
            <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <span
                  className={
                    passed
                      ? "grid size-10 shrink-0 place-items-center rounded-md bg-success/15 font-mono text-sm font-black text-success"
                      : unlocked
                        ? "grid size-10 shrink-0 place-items-center rounded-md bg-primary-soft font-mono text-sm font-black text-primary"
                        : "grid size-10 shrink-0 place-items-center rounded-md bg-surface-strong font-mono text-sm font-black text-muted"
                  }
                >
                  {passed ? (
                    <CheckIcon className="size-5" />
                  ) : !unlocked ? (
                    <LockIcon className="size-4" />
                  ) : (
                    String(mod.order).padStart(2, "0")
                  )}
                </span>
                <div className="min-w-0">
                  <p className="break-words text-xs font-bold leading-6 text-primary">
                    {t("moduleLabel", { order: mod.order })}
                  </p>
                  <h3 className="mt-0.5 break-words text-lg font-black leading-snug text-foreground [overflow-wrap:anywhere]">
                    <BilingualTitle
                      locale={locale}
                      titleAr={mod.titleAr}
                      titleEn={mod.titleEn}
                    />
                  </h3>
                  <p className="mt-1 break-words text-sm leading-7 text-foreground-subtle [overflow-wrap:anywhere]">
                    {ar ? mod.descriptionAr : mod.descriptionEn}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {passed ? (
                  <span className="max-w-full break-words rounded-full bg-success/15 px-3 py-1 text-center text-xs font-bold leading-6 text-success">
                    {t("completedBadge")} · {examRecord?.bestScore}%
                  </span>
                ) : unlocked ? (
                  <span className="max-w-full break-words rounded-full bg-primary-soft px-3 py-1 text-center text-xs font-bold leading-6 text-primary">
                    {t("unlockedBadge")}
                  </span>
                ) : (
                  <span className="inline-flex max-w-full items-center gap-1.5 break-words rounded-full bg-surface-strong px-3 py-1 text-center text-xs font-bold leading-6 text-muted">
                    <LockIcon className="size-3.5" />
                    {t("lockedBadge")}
                  </span>
                )}
                <svg
                  aria-hidden="true"
                  className="size-4 text-muted transition-transform group-open:rotate-90 rtl:rotate-180"
                  fill="none"
                  viewBox="0 0 16 16"
                >
                  <path
                    d="m6 3 5 5-5 5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </div>
            </summary>

            <div className="border-t border-border px-5 py-4 sm:px-6">
              <div className="grid gap-2">
                {modLessons.map((lesson, lessonIdx) => {
                  const number = `${mod.order}.${lessonIdx + 1}`;
                  const done = progress.completedLessons.includes(lesson.slug);
                  const title = (
                    <BilingualTitle
                      locale={locale}
                      titleAr={lesson.titleAr}
                      titleEn={lesson.titleEn}
                    />
                  );

                  if (!unlocked) {
                    return (
                      <div
                        className="flex items-center justify-between gap-3 rounded-md border border-border/60 bg-background/60 px-4 py-3 text-sm text-muted"
                        key={lesson.slug}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span className="shrink-0 font-mono text-xs font-bold">
                            {number}
                          </span>
                          <span className="min-w-0 break-words leading-6 [overflow-wrap:anywhere]">
                            {title}
                          </span>
                        </span>
                        <LockIcon className="size-3.5 shrink-0" />
                      </div>
                    );
                  }

                  return (
                    <Link
                      className="flex items-center justify-between gap-3 rounded-md border border-border bg-background px-4 py-3 text-sm font-bold text-foreground hover:border-primary/40 hover:text-primary"
                      href={`/courses/${courseSlug}/${lesson.slug}`}
                      key={lesson.slug}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="shrink-0 font-mono text-xs font-bold text-primary">
                          {number}
                        </span>
                        <span className="min-w-0 break-words leading-6 [overflow-wrap:anywhere]">
                          {title}
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2 text-xs text-muted">
                        <span className="hidden sm:inline">
                          {lesson.duration}
                        </span>
                        {done && <CheckIcon className="size-4 text-success" />}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-primary/30 bg-primary-soft/50 p-4">
                <div className="min-w-0">
                  <p className="text-sm font-black text-foreground">
                    {t("moduleExamTitle", { order: mod.order })}
                  </p>
                  <p className="mt-0.5 break-words text-xs leading-6 text-foreground-subtle [overflow-wrap:anywhere]">
                    {examRecord
                      ? t("bestScore", { score: examRecord.bestScore })
                      : t("passRequirement", {
                          threshold: PASS_SCORE_THRESHOLD,
                        })}
                  </p>
                </div>
                <Link
                  className={
                    unlocked
                      ? "max-w-full break-words rounded-md bg-primary px-4 py-2 text-center text-xs font-black leading-snug text-primary-foreground hover:opacity-90"
                      : "max-w-full break-words rounded-md border border-border bg-surface px-4 py-2 text-center text-xs font-bold leading-snug text-muted"
                  }
                  href={`/courses/${courseSlug}/module/${mod.id}/exam`}
                >
                  {passed
                    ? t("retakeExam")
                    : unlocked
                      ? t("takeModuleExam")
                      : t("lockedBadge")}
                </Link>
              </div>
            </div>
          </details>
        );
      })}

      <section
        className={
          finalPassed
            ? "rounded-md border-2 border-success bg-success/10 p-6"
            : finalUnlocked
              ? "rounded-md border-2 border-primary bg-primary-soft p-6"
              : "rounded-md border border-border bg-surface-soft p-6"
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-start gap-3">
            <span
              className={
                finalPassed
                  ? "grid size-11 shrink-0 place-items-center rounded-md bg-success/20 text-success"
                  : finalUnlocked
                    ? "grid size-11 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground"
                    : "grid size-11 shrink-0 place-items-center rounded-md bg-surface-strong text-muted"
              }
            >
              {finalPassed ? (
                <CheckIcon className="size-5" />
              ) : finalUnlocked ? (
                <span className="font-mono text-sm font-black">★</span>
              ) : (
                <LockIcon className="size-5" />
              )}
            </span>
            <div>
              <h3 className="break-words text-xl font-black leading-snug text-foreground [overflow-wrap:anywhere]">
                {t("finalExamTitle")}
              </h3>
              <p className="mt-1 break-words text-sm leading-7 text-foreground-subtle [overflow-wrap:anywhere]">
                {finalPassed
                  ? t("bestScore", {
                      score: progress.finalExam?.bestScore ?? 100,
                    })
                  : t("finalExamLockedBody", {
                      threshold: PASS_SCORE_THRESHOLD,
                    })}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {finalPassed && (
              <Link
                className="rounded-md bg-success px-5 py-2.5 text-sm font-black text-white hover:opacity-90"
                href={`/courses/${courseSlug}/certificate`}
              >
                {ar ? "عرض الشهادة" : "View certificate"}
              </Link>
            )}
            <Link
              className={
                finalUnlocked
                  ? finalPassed
                    ? "rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-bold text-foreground hover:bg-surface-soft"
                    : "rounded-md bg-primary px-5 py-2.5 text-sm font-black text-primary-foreground hover:opacity-90"
                  : "max-w-full break-words rounded-md border border-border bg-surface px-5 py-2.5 text-center text-sm font-bold leading-snug text-muted"
              }
              href={`/courses/${courseSlug}/final-exam`}
            >
              {finalPassed
                ? t("retakeExam")
                : finalUnlocked
                  ? t("takeFinalExam")
                  : t("lockedBadge")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
