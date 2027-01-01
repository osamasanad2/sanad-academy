"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { RichText } from "@/components/course/rich-text";
import type { CourseModule } from "@/data/course-modules";
import {
  isFinalExamUnlocked,
  isModuleUnlocked,
  resetCourseProgress,
  useCourseProgress,
} from "@/lib/course-progress";

type LessonLink = {
  slug: string;
  title: string;
};

type SectionAnchor = {
  id: string;
  title: string;
};

type LessonSidebarProps = {
  courseTitle: string;
  courseSlug: string;
  courseCode: string;
  lessons: LessonLink[];
  activeSlug: string;
  activeSections?: SectionAnchor[];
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
        strokeWidth="2.5"
      />
    </svg>
  );
}

function ChevronBox({ expanded }: { expanded: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={
        expanded
          ? "grid size-6 shrink-0 place-items-center rounded-[4px] bg-success text-white transition-colors"
          : "grid size-6 shrink-0 place-items-center rounded-[4px] bg-success/12 text-success transition-colors"
      }
    >
      <svg
        className={
          expanded
            ? "size-3.5 rotate-180 transition-transform"
            : "size-3.5 transition-transform"
        }
        fill="none"
        viewBox="0 0 16 16"
      >
        <path
          d="m4 6 4 4 4-4"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    </span>
  );
}

export function LessonSidebar({
  courseTitle,
  courseSlug,
  courseCode,
  activeSlug,
  activeSections = [],
  openLabel,
  closeLabel,
  units,
  modules = [],
  locale = "ar",
}: LessonSidebarProps) {
  const t = useTranslations("CourseModules");
  const ar = locale === "ar";
  const progress = useCourseProgress(courseSlug);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeSectionId, setActiveSectionId] = useState<string>(
    activeSections[0]?.id ?? "",
  );
  const [expandedModules, setExpandedModules] = useState<
    Record<string, boolean>
  >(() => {
    const initial: Record<string, boolean> = {};
    units.forEach((unit, idx) => {
      const key = unit.id ?? `unit-${idx}`;
      const hasActive = unit.lessons.some((l) => l.slug === activeSlug);
      if (hasActive || (activeSlug === `exam-${unit.id}` && unit.id)) {
        initial[key] = true;
      }
    });
    if (Object.keys(initial).length === 0 && units[0]) {
      initial[units[0].id ?? "unit-0"] = true;
    }
    return initial;
  });

  useEffect(() => {
    if (activeSections.length === 0) return;
    const elements = activeSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -65% 0px", threshold: 0.1 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeSections]);

  const normalizedSearch = search.trim().toLocaleLowerCase();
  const hasModules = modules.length > 0;
  const finalUnlocked = hasModules && isFinalExamUnlocked(progress, modules);
  const finalPassed = Boolean(progress.finalExam?.passed);
  const totalLessons = units.reduce((sum, u) => sum + u.lessons.length, 0);
  const completedTotal = units.reduce(
    (sum, u) =>
      sum +
      u.lessons.filter((l) => progress.completedLessons.includes(l.slug))
        .length,
    0,
  );
  const overallPercent =
    totalLessons > 0 ? Math.round((completedTotal / totalLessons) * 100) : 0;

  function toggleModule(key: string) {
    setExpandedModules((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function handleReset() {
    const msg = ar
      ? "هل تريد إعادة ضبط تقدّم هذا المسار؟"
      : "Reset your progress for this course?";
    if (window.confirm(msg)) {
      resetCourseProgress(courseSlug);
    }
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-surface">
      {/* Top utility header (progress summary and reset) */}
      <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
        <div className="min-w-0">
          <p className="text-[0.65rem] font-bold uppercase tracking-wider text-success">
            <bdi dir="ltr">{courseCode}</bdi>
          </p>
          <h2 className="truncate text-sm font-black text-foreground">
            <RichText text={courseTitle} />
          </h2>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <Link
            aria-label={
              ar ? "خريطة المسار والتقدم" : "Course progress & roadmap"
            }
            className="grid size-8 place-items-center rounded-md border border-border bg-background text-success hover:bg-success/10"
            href={`/courses/${courseSlug}`}
            title={`${overallPercent}%`}
          >
            <svg
              aria-hidden="true"
              className="size-4"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M4 19h16M7 15v-3m5 3V8m5 7v-5"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </Link>
          <button
            aria-label={t("resetProgress")}
            className="grid size-8 place-items-center rounded-md border border-border bg-background text-success hover:border-error/40 hover:text-error"
            onClick={handleReset}
            title={t("resetProgress")}
            type="button"
          >
            <svg
              aria-hidden="true"
              className="size-4"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M20 11a8 8 0 1 0 2 5.3M20 4v7h-7"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.9"
              />
            </svg>
          </button>
          <button
            aria-label={closeLabel}
            className="hidden size-8 place-items-center rounded-md border border-border bg-background text-foreground-subtle hover:bg-surface-soft lg:grid"
            onClick={() => setCollapsed(true)}
            title={closeLabel}
            type="button"
          >
            <svg
              aria-hidden="true"
              className="size-4 rtl:rotate-180"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                d="M12.5 5 7.5 10l5 5"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </svg>
          </button>
          <button
            aria-label={closeLabel}
            className="grid size-8 place-items-center rounded-md border border-border bg-background text-foreground-subtle hover:bg-surface-soft lg:hidden"
            onClick={() => setMobileOpen(false)}
            type="button"
          >
            <svg
              aria-hidden="true"
              className="size-4"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                d="m5 5 10 10M15 5 5 15"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.8"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Compact search box */}
      <div className="border-b border-border px-4 py-2.5">
        <label className="block">
          <span className="sr-only">{t("searchLabel")}</span>
          <input
            className="w-full rounded-md border border-border bg-background px-3 py-1.5 text-xs text-foreground outline-none placeholder:text-muted focus:border-success"
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("searchPlaceholder")}
            type="search"
            value={search}
          />
        </label>
      </div>

      {/* Module accordion list with per-module progress bars */}
      <nav
        aria-label={courseTitle}
        className="flex-1 divide-y divide-border overflow-y-auto"
      >
        {units.map((unit, unitIndex) => {
          const mod = modules[unitIndex];
          const moduleId = unit.id ?? mod?.id ?? `unit-${unitIndex}`;
          const moduleOrder = unit.order ?? mod?.order ?? unitIndex + 1;
          const unlocked = hasModules
            ? isModuleUnlocked(progress, modules, unitIndex)
            : true;
          const examRecord = moduleId
            ? progress.moduleExams[moduleId]
            : undefined;
          const passed = Boolean(examRecord?.passed);

          const completedInModule = unit.lessons.filter((l) =>
            progress.completedLessons.includes(l.slug),
          ).length;
          const modulePercent = passed
            ? 100
            : unit.lessons.length > 0
              ? Math.round((completedInModule / unit.lessons.length) * 100)
              : 0;

          const matchingLessons = normalizedSearch
            ? unit.lessons.filter((lesson) =>
                lesson.title.toLocaleLowerCase().includes(normalizedSearch),
              )
            : unit.lessons;

          if (normalizedSearch && matchingLessons.length === 0) {
            return null;
          }

          const isExpanded =
            Boolean(normalizedSearch) || Boolean(expandedModules[moduleId]);

          return (
            <section
              className={
                isExpanded
                  ? "bg-surface"
                  : "bg-surface transition-colors hover:bg-surface-soft/50"
              }
              key={`${moduleId}-${unit.title}`}
            >
              {/* Module header card */}
              <button
                aria-expanded={isExpanded}
                className="w-full px-4 py-3 text-start"
                onClick={() => toggleModule(moduleId)}
                type="button"
              >
                <div className="flex items-start justify-between gap-2.5">
                  <span
                    className={
                      unlocked
                        ? "text-[0.82rem] font-extrabold leading-5 text-foreground"
                        : "inline-flex items-center gap-1.5 text-[0.82rem] font-bold leading-5 text-muted"
                    }
                  >
                    {!unlocked && <LockIcon className="size-3.5 shrink-0" />}
                    <span>
                      {t("moduleLabel", { order: moduleOrder })}: <RichText text={unit.title} />
                    </span>
                  </span>
                  <ChevronBox expanded={isExpanded} />
                </div>

                {/* Module progress bar + percentage */}
                <div className="mt-2.5 flex items-center gap-2.5">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-surface-strong">
                    <div
                      className={
                        passed || modulePercent === 100
                          ? "h-full rounded-full bg-success transition-all"
                          : modulePercent > 0
                            ? "h-full rounded-full bg-success/75 transition-all"
                            : "h-full rounded-full bg-transparent"
                      }
                      style={{ width: `${modulePercent}%` }}
                    />
                  </div>
                  <span
                    className="shrink-0 font-mono text-[0.65rem] font-bold text-muted"
                    dir="ltr"
                  >
                    {modulePercent}%
                  </span>
                </div>
              </button>

              {/* Expanded lessons + nested vertical timeline for active lesson */}
              {isExpanded && (
                <div className="pb-2">
                  {matchingLessons.map((lesson) => {
                    const originalIndex = unit.lessons.findIndex(
                      (item) => item.slug === lesson.slug,
                    );
                    const lessonCode = `${moduleOrder}.${originalIndex + 1}`;
                    const isActive = lesson.slug === activeSlug;
                    const done = progress.completedLessons.includes(
                      lesson.slug,
                    );
                    const showSubSections =
                      isActive &&
                      activeSections.length > 0 &&
                      !normalizedSearch;

                    return (
                      <div key={lesson.slug}>
                        {!unlocked ? (
                          <div className="flex items-center justify-between gap-2 px-4 py-2 text-xs text-muted">
                            <span className="flex min-w-0 items-center gap-2">
                              <span className="grid size-4 shrink-0 place-items-center text-muted/70">
                                <LockIcon className="size-3" />
                              </span>
                              <span className="font-mono text-[0.68rem]">
                                {lessonCode}
                              </span>
                              <span className="truncate"><RichText text={lesson.title} /></span>
                            </span>
                          </div>
                        ) : (
                          <Link
                            className={
                              isActive
                                ? "flex items-center justify-between gap-2 border-s-[3px] border-success bg-success/12 px-4 py-2.5 text-xs font-extrabold text-foreground"
                                : "flex items-center justify-between gap-2 border-s-[3px] border-transparent px-4 py-2 text-xs font-semibold text-foreground-subtle hover:bg-surface-soft hover:text-foreground"
                            }
                            href={`/courses/${courseSlug}/${lesson.slug}`}
                            onClick={() => setMobileOpen(false)}
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              <span
                                className={
                                  done || isActive
                                    ? "grid size-4 shrink-0 place-items-center rounded-full bg-success text-white"
                                    : "size-3.5 shrink-0 rounded-full border border-border bg-background"
                                }
                              >
                                {done && <CheckIcon className="size-2.5" />}
                              </span>
                              <span className="font-mono text-[0.68rem] text-muted">
                                {lessonCode}
                              </span>
                              <span className="truncate"><RichText text={lesson.title} /></span>
                            </span>
                            {showSubSections && (
                              <span
                                className="shrink-0 font-mono text-[0.65rem] font-bold text-success"
                                dir="ltr"
                              >
                                {activeSections.findIndex(
                                  (s) => s.id === activeSectionId,
                                ) + 1 || 1}
                                /{activeSections.length}
                              </span>
                            )}
                          </Link>
                        )}

                        {/* Vertical timeline stepper for active lesson sections */}
                        {showSubSections && (
                          <ul className="border-s-[3px] border-success/25 bg-success/[0.05] py-2 pe-4 ps-6">
                            {activeSections.map((section, sectionIdx) => {
                              const isCurrentSec =
                                section.id === activeSectionId;
                              const activeIdx = activeSections.findIndex(
                                (s) => s.id === activeSectionId,
                              );
                              const isPastSec =
                                activeIdx >= 0 && sectionIdx < activeIdx;
                              const isLast =
                                sectionIdx === activeSections.length - 1;

                              return (
                                <li
                                  className="relative flex items-start gap-2.5 pb-2.5 last:pb-0"
                                  key={section.id}
                                >
                                  {/* Connecting vertical line */}
                                  {!isLast && (
                                    <span
                                      aria-hidden="true"
                                      className="absolute start-[5px] top-3 h-full w-px border-s border-dashed border-success/45"
                                    />
                                  )}
                                  {/* Circle dot node */}
                                  <span
                                    aria-hidden="true"
                                    className={
                                      isCurrentSec || isPastSec
                                        ? "relative z-10 mt-1 size-[11px] shrink-0 rounded-full border-2 border-success bg-success"
                                        : "relative z-10 mt-1 size-[11px] shrink-0 rounded-full border border-success/55 bg-surface"
                                    }
                                  />
                                  <a
                                    className={
                                      isCurrentSec
                                        ? "text-[0.73rem] font-extrabold leading-5 text-foreground"
                                        : "text-[0.73rem] leading-5 text-foreground-subtle hover:text-foreground"
                                    }
                                    href={`#${section.id}`}
                                    onClick={() => {
                                      setActiveSectionId(section.id);
                                      setMobileOpen(false);
                                    }}
                                  >
                                    <span className="font-mono text-[0.65rem] text-muted">
                                      {lessonCode}.{sectionIdx + 1}
                                    </span>{" "}
                                    <RichText text={section.title} />
                                  </a>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </div>
                    );
                  })}

                  {/* Module Exam row inside the expanded module */}
                  {hasModules && moduleId && !normalizedSearch && (
                    <Link
                      className={
                        activeSlug === `exam-${moduleId}`
                          ? "mx-3 mt-1.5 flex items-center justify-between gap-2 rounded-md border border-success bg-success/12 px-3 py-2 text-xs font-extrabold text-success"
                          : unlocked
                            ? "mx-3 mt-1.5 flex items-center justify-between gap-2 rounded-md border border-border bg-background px-3 py-2 text-xs font-bold text-foreground hover:border-success/50 hover:text-success"
                            : "mx-3 mt-1.5 flex items-center justify-between gap-2 rounded-md border border-border/60 bg-surface-soft px-3 py-2 text-xs font-semibold text-muted"
                      }
                      href={`/courses/${courseSlug}/module/${moduleId}/exam`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <span className="flex items-center gap-2">
                        <span className="font-mono text-[0.68rem]">
                          {moduleOrder}.{unit.lessons.length + 1}
                        </span>
                        <span>
                          {t("moduleExamTitle", { order: moduleOrder })}
                        </span>
                      </span>
                      {passed ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[0.65rem] font-bold text-success">
                          <CheckIcon className="size-3" />
                          {examRecord?.bestScore}%
                        </span>
                      ) : !unlocked ? (
                        <LockIcon className="size-3.5" />
                      ) : (
                        <span aria-hidden="true" className="rtl:rotate-180">
                          →
                        </span>
                      )}
                    </Link>
                  )}
                </div>
              )}
            </section>
          );
        })}

        {/* Final Course Exam card row */}
        {hasModules && !normalizedSearch && (
          <Link
            className={
              activeSlug === "final-exam"
                ? "flex items-center justify-between gap-2 bg-success/12 px-4 py-3.5 text-[0.82rem] font-extrabold text-success"
                : finalUnlocked
                  ? "flex items-center justify-between gap-2 bg-surface px-4 py-3.5 text-[0.82rem] font-extrabold text-foreground hover:bg-surface-soft"
                  : "flex items-center justify-between gap-2 bg-surface px-4 py-3.5 text-[0.82rem] font-bold text-muted"
            }
            href={`/courses/${courseSlug}/final-exam`}
            onClick={() => setMobileOpen(false)}
          >
            <span className="flex items-center gap-2">
              {!finalUnlocked && <LockIcon className="size-3.5 shrink-0" />}
              <span>
                <RichText text={courseTitle} />: {t("finalExamTitle")}
              </span>
            </span>
            {finalPassed ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[0.65rem] font-bold text-success">
                <CheckIcon className="size-3" />
                {progress.finalExam?.bestScore}%
              </span>
            ) : (
              <ChevronBox expanded={activeSlug === "final-exam"} />
            )}
          </Link>
        )}
      </nav>
    </div>
  );

  return (
    <>
      {/* Mobile outline bar button */}
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface px-4 py-2.5 lg:hidden">
        <button
          aria-expanded={mobileOpen}
          className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-bold text-foreground hover:bg-surface-soft"
          onClick={() => setMobileOpen(true)}
          type="button"
        >
          <svg
            aria-hidden="true"
            className="size-4 text-success"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              d="M4 6h16M4 12h16M4 18h10"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
            />
          </svg>
          <span>{ar ? "فهرس المسار" : "Course outline"}</span>
        </button>
        <span className="font-mono text-xs font-bold text-success" dir="ltr">
          {overallPercent}%
        </span>
      </div>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            aria-hidden="true"
            className="fixed inset-0 bg-black/45"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 h-full w-[min(22rem,88vw)] border-e border-border bg-surface shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Desktop persistent course outline sidebar */}
      <aside
        className={
          collapsed
            ? "hidden w-14 shrink-0 border-e border-border bg-surface lg:block"
            : "hidden w-[21rem] shrink-0 border-e border-border bg-surface lg:block"
        }
      >
        <div className="sticky top-20 h-[calc(100vh-5rem)]">
          {collapsed ? (
            <div className="flex flex-col items-center gap-3 py-3">
              <button
                aria-label={openLabel}
                className="grid size-9 place-items-center rounded-md border border-border bg-background text-success hover:bg-success/10"
                onClick={() => setCollapsed(false)}
                title={openLabel}
                type="button"
              >
                <svg
                  aria-hidden="true"
                  className="size-4 rtl:rotate-180"
                  fill="none"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="m7.5 5 5 5-5 5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </button>
              <span
                className="font-mono text-[0.65rem] font-bold text-success"
                dir="ltr"
              >
                {overallPercent}%
              </span>
            </div>
          ) : (
            sidebarContent
          )}
        </div>
      </aside>
    </>
  );
}
