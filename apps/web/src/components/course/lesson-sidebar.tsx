"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { CourseModule } from "@/data/course-modules";
import {
  isFinalExamUnlocked,
  isModuleUnlocked,
  useCourseProgress,
} from "@/lib/course-progress";

type LessonLink = {
  slug: string;
  title: string;
};

type LessonSidebarProps = {
  courseTitle: string;
  courseSlug: string;
  courseCode: string;
  lessons: LessonLink[];
  activeSlug: string;
  openLabel: string;
  closeLabel: string;
  units: {
    id?: string;
    order?: number;
    title: string;
    lessons: LessonLink[];
  }[];
  modules?: CourseModule[];
  locale?: string;
};

function LockIcon({ className = "size-3.5" }: { className?: string }) {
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

function CheckIcon({ className = "size-3.5" }: { className?: string }) {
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

export function LessonSidebar({
  courseTitle,
  courseSlug,
  courseCode,
  activeSlug,
  openLabel,
  closeLabel,
  units,
  modules = [],
}: LessonSidebarProps) {
  const t = useTranslations("CourseModules");
  const progress = useCourseProgress(courseSlug);
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");
  const normalizedSearch = search.trim().toLocaleLowerCase();
  const hasModules = modules.length > 0;
  const finalUnlocked = hasModules && isFinalExamUnlocked(progress, modules);
  const finalPassed = Boolean(progress.finalExam?.passed);

  return (
    <aside
      className={
        collapsed
          ? "hidden w-16 shrink-0 border-e border-border bg-surface lg:block"
          : "w-full shrink-0 border-b border-border bg-surface lg:w-80 lg:border-b-0 lg:border-e"
      }
    >
      <div
        className={
          collapsed
            ? "sticky top-20 flex min-h-[calc(100vh-5rem)] flex-col items-center py-3"
            : "sticky top-20 max-h-[calc(100vh-5rem)] overflow-y-auto"
        }
      >
        <button
          aria-label={collapsed ? openLabel : closeLabel}
          className="mx-3 my-3 grid size-10 place-items-center rounded-md border border-border text-foreground-subtle hover:bg-surface-soft"
          onClick={() => setCollapsed((current) => !current)}
          type="button"
        >
          <svg
            aria-hidden="true"
            className="size-5"
            viewBox="0 0 20 20"
            fill="none"
          >
            {collapsed ? (
              <path
                d="m8 5 5 5-5 5"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.7"
              />
            ) : (
              <path
                d="M5 10h10M10 5l-5 5 5 5"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.7"
              />
            )}
          </svg>
        </button>

        {!collapsed && (
          <div className="px-4 pb-6">
            <div className="border-b border-border pb-4">
              <p className="text-xs font-bold text-primary">{courseCode}</p>
              <h2 className="mt-1 text-base font-black leading-6 text-foreground">
                {courseTitle}
              </h2>
            </div>

            <label className="mt-3 block">
              <span className="sr-only">{t("searchLabel")}</span>
              <input
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted focus:border-primary"
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t("searchPlaceholder")}
                type="search"
                value={search}
              />
            </label>

            <nav className="mt-3" aria-label={courseTitle}>
              {units.map((unit, unitIndex) => {
                const mod = modules[unitIndex];
                const moduleId = unit.id ?? mod?.id;
                const moduleOrder = unit.order ?? mod?.order ?? unitIndex + 1;
                const unlocked = hasModules
                  ? isModuleUnlocked(progress, modules, unitIndex)
                  : true;
                const examRecord = moduleId
                  ? progress.moduleExams[moduleId]
                  : undefined;
                const passed = Boolean(examRecord?.passed);

                const matchingLessons = normalizedSearch
                  ? unit.lessons.filter((lesson) =>
                      lesson.title
                        .toLocaleLowerCase()
                        .includes(normalizedSearch),
                    )
                  : unit.lessons;

                if (normalizedSearch && matchingLessons.length === 0) {
                  return null;
                }

                const containsActive = unit.lessons.some(
                  (lesson) => lesson.slug === activeSlug,
                );

                return (
                  <details
                    className="group border-b border-border py-2"
                    key={`${moduleId ?? unitIndex}-${unit.title}`}
                    open={
                      Boolean(normalizedSearch) ||
                      containsActive ||
                      (unitIndex === 0 && !activeSlug)
                    }
                  >
                    <summary className="cursor-pointer list-none rounded-md px-2 py-2.5 text-sm font-black text-foreground hover:bg-surface-soft">
                      <span className="flex items-center justify-between gap-2">
                        <span className="inline-flex min-w-0 items-center gap-2">
                          <svg
                            aria-hidden="true"
                            className="size-3 shrink-0 transition-transform group-open:rotate-90 rtl:rotate-180"
                            viewBox="0 0 16 16"
                            fill="none"
                          >
                            <path
                              d="m6 3 5 5-5 5"
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                            />
                          </svg>
                          <span className="truncate">
                            {moduleOrder}. {unit.title}
                          </span>
                        </span>
                        <span className="shrink-0">
                          {passed ? (
                            <span
                              className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[0.65rem] font-bold text-success"
                              title={t("completedBadge")}
                            >
                              <CheckIcon className="size-3" />
                              {examRecord?.bestScore}%
                            </span>
                          ) : !unlocked ? (
                            <span
                              className="inline-flex items-center text-muted"
                              title={t("lockedBadge")}
                            >
                              <LockIcon className="size-3.5" />
                            </span>
                          ) : null}
                        </span>
                      </span>
                    </summary>

                    <div className="mt-1 grid gap-1 ps-4">
                      {matchingLessons.map((lesson) => {
                        const originalIndex = unit.lessons.findIndex(
                          (item) => item.slug === lesson.slug,
                        );
                        const active = lesson.slug === activeSlug;
                        const labelNum = `${moduleOrder}.${originalIndex + 1}`;
                        const done = progress.completedLessons.includes(
                          lesson.slug,
                        );

                        if (!unlocked) {
                          return (
                            <div
                              className="flex items-center justify-between gap-2 rounded-sm px-3 py-2 text-sm leading-6 text-muted"
                              key={lesson.slug}
                            >
                              <span className="min-w-0 truncate">
                                <span className="font-mono text-[0.65rem]">
                                  {labelNum}
                                </span>
                                <span className="ms-2">{lesson.title}</span>
                              </span>
                              <LockIcon className="size-3 shrink-0 opacity-70" />
                            </div>
                          );
                        }

                        return (
                          <Link
                            className={
                              active
                                ? "flex items-center justify-between gap-2 border-e-2 border-primary bg-primary-soft px-3 py-2 text-sm font-bold leading-6 text-primary"
                                : "flex items-center justify-between gap-2 border-e-2 border-transparent px-3 py-2 text-sm leading-6 text-foreground-subtle hover:bg-surface-soft hover:text-foreground"
                            }
                            href={`/courses/${courseSlug}/${lesson.slug}`}
                            key={lesson.slug}
                          >
                            <span className="min-w-0">
                              <span className="font-mono text-[0.65rem] text-muted">
                                {labelNum}
                              </span>
                              <span className="ms-2">{lesson.title}</span>
                            </span>
                            {done && (
                              <CheckIcon className="size-3.5 shrink-0 text-success" />
                            )}
                          </Link>
                        );
                      })}

                      {hasModules && moduleId && !normalizedSearch && (
                        <Link
                          className={
                            activeSlug === `exam-${moduleId}`
                              ? "mt-1 flex items-center justify-between gap-2 rounded-md border border-primary bg-primary-soft px-3 py-2 text-xs font-black text-primary"
                              : unlocked
                                ? "mt-1 flex items-center justify-between gap-2 rounded-md border border-border bg-background px-3 py-2 text-xs font-black text-foreground hover:border-primary/40 hover:text-primary"
                                : "mt-1 flex items-center justify-between gap-2 rounded-md border border-border/60 bg-surface-soft px-3 py-2 text-xs font-bold text-muted"
                          }
                          href={`/courses/${courseSlug}/module/${moduleId}/exam`}
                        >
                          <span>
                            {t("moduleExamTitle", { order: moduleOrder })}
                          </span>
                          {passed ? (
                            <CheckIcon className="size-3.5 text-success" />
                          ) : !unlocked ? (
                            <LockIcon className="size-3" />
                          ) : (
                            <span aria-hidden="true" className="rtl:rotate-180">
                              →
                            </span>
                          )}
                        </Link>
                      )}
                    </div>
                  </details>
                );
              })}

              {hasModules && !normalizedSearch && (
                <Link
                  className={
                    activeSlug === "final-exam"
                      ? "mt-4 flex items-center justify-between gap-2 rounded-md border-2 border-primary bg-primary-soft px-3 py-3 text-sm font-black text-primary"
                      : finalUnlocked
                        ? "mt-4 flex items-center justify-between gap-2 rounded-md border-2 border-primary/40 bg-primary-soft/60 px-3 py-3 text-sm font-black text-primary hover:bg-primary-soft"
                        : "mt-4 flex items-center justify-between gap-2 rounded-md border border-border bg-surface-soft px-3 py-3 text-sm font-bold text-muted"
                  }
                  href={`/courses/${courseSlug}/final-exam`}
                >
                  <span>{t("finalExamTitle")}</span>
                  {finalPassed ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[0.65rem] font-bold text-success">
                      <CheckIcon className="size-3" />
                      {progress.finalExam?.bestScore}%
                    </span>
                  ) : !finalUnlocked ? (
                    <LockIcon className="size-4" />
                  ) : (
                    <span aria-hidden="true" className="rtl:rotate-180">
                      →
                    </span>
                  )}
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </aside>
  );
}
