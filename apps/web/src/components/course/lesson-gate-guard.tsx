"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PASS_SCORE_THRESHOLD, type CourseModule } from "@/data/course-modules";
import {
  isModuleUnlocked,
  markLessonCompleted,
  useCourseProgress,
} from "@/lib/course-progress";

type LessonGateGuardProps = {
  courseSlug: string;
  lessonSlug: string;
  modules: CourseModule[];
  moduleIndex: number;
  children: React.ReactNode;
};

export function LessonGateGuard({
  courseSlug,
  lessonSlug,
  modules,
  moduleIndex,
  children,
}: LessonGateGuardProps) {
  const t = useTranslations("CourseModules");
  const progress = useCourseProgress(courseSlug);
  const unlocked = isModuleUnlocked(progress, modules, moduleIndex);

  useEffect(() => {
    if (unlocked) {
      markLessonCompleted(courseSlug, lessonSlug);
    }
  }, [courseSlug, lessonSlug, unlocked]);

  if (!unlocked) {
    const prevModule = modules[moduleIndex - 1];
    const prerequisiteHref = prevModule
      ? `/courses/${courseSlug}/module/${prevModule.id}/exam`
      : `/courses/${courseSlug}`;

    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-8 sm:py-16">
        <section className="rounded-lg border border-border bg-surface p-6 text-center sm:p-10">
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
          <h1 className="mt-4 text-2xl font-black text-foreground">
            {t("lessonLockedTitle")}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-foreground-subtle">
            {t("lessonLockedBody", {
              order: prevModule?.order ?? moduleIndex,
              threshold: PASS_SCORE_THRESHOLD,
            })}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              className="rounded-md bg-primary px-5 py-2.5 text-sm font-black text-primary-foreground hover:opacity-90"
              href={prerequisiteHref}
            >
              {t("goToRequiredModule", { order: prevModule?.order ?? 1 })}
            </Link>
            <Link
              className="rounded-md border border-border px-5 py-2.5 text-sm font-bold text-foreground hover:bg-surface-soft"
              href={`/courses/${courseSlug}`}
            >
              {t("backToCourse")}
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return <>{children}</>;
}
