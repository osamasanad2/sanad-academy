"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";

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
  units: { title: string; lessons: LessonLink[] }[];
};

export function LessonSidebar({
  courseTitle,
  courseSlug,
  courseCode,
  lessons,
  activeSlug,
  openLabel,
  closeLabel,
  units,
}: LessonSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");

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
              <span className="sr-only">Search lessons</span>
              <input
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted focus:border-primary"
                onChange={(event) => setSearch(event.target.value)}
                placeholder={
                  courseSlug === "css"
                    ? "Search CSS lessons..."
                    : "Search lessons..."
                }
                type="search"
                value={search}
              />
            </label>
            <nav className="mt-3" aria-label={courseTitle}>
              {units.map((unit, unitIndex) => (
                <details
                  className="group border-b border-border py-2"
                  key={unit.title}
                  open={unit.lessons.some(
                    (lesson) => lesson.slug === activeSlug,
                  )}
                >
                  <summary className="cursor-pointer list-none rounded-md px-2 py-2.5 text-sm font-black text-foreground hover:bg-surface-soft">
                    <span className="inline-flex items-center gap-2">
                      <svg
                        aria-hidden="true"
                        className="size-3 transition-transform group-open:rotate-90"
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
                      {unitIndex + 1}. {unit.title}
                    </span>
                  </summary>
                  <div className="mt-1 grid gap-1 ps-5">
                    {unit.lessons.map((lesson) => {
                      if (
                        search &&
                        !lesson.title
                          .toLocaleLowerCase()
                          .includes(search.toLocaleLowerCase())
                      ) {
                        return null;
                      }
                      const active = lesson.slug === activeSlug;
                      const lessonNumber =
                        lessons.findIndex((item) => item.slug === lesson.slug) +
                        1;
                      return (
                        <Link
                          className={
                            active
                              ? "border-e-2 border-primary bg-primary-soft px-3 py-2.5 text-sm font-bold leading-6 text-primary"
                              : "border-e-2 border-transparent px-3 py-2.5 text-sm leading-6 text-foreground-subtle hover:bg-surface-soft hover:text-foreground"
                          }
                          href={`/courses/${courseSlug}/${lesson.slug}`}
                          key={lesson.slug}
                        >
                          <span className="font-mono text-[0.65rem] text-muted">
                            {String(lessonNumber).padStart(2, "0")}
                          </span>
                          <span className="ms-2">{lesson.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                </details>
              ))}
            </nav>
          </div>
        )}
      </div>
    </aside>
  );
}
