"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  enrollCourse,
  isEnrolledRecord,
  useEnrollments,
} from "@/lib/enrollments";
import {
  hasCourseProgress,
  syncProgressFromServer,
  useAllCourseProgress,
  type CourseProgress,
} from "@/lib/course-progress";

export type DashboardCourseSummary = {
  slug: string;
  code: string;
  titleAr: string;
  titleEn: string;
  lessonSlugs: string[];
};

type DashboardClientProps = {
  locale: string;
  courses: DashboardCourseSummary[];
};

const EMPTY_PROGRESS: CourseProgress = {
  completedLessons: [],
  moduleExams: {},
};

/**
 * «كورساتي» — only courses the learner actually enrolled in (explicitly,
 * or automatically by starting/completing a lesson or attempting an exam).
 * Progress is per-browser localStorage; no account-sync claim is made.
 */
export function DashboardClient({ locale, courses }: DashboardClientProps) {
  const ar = locale === "ar";
  const t = useTranslations("Dashboard");
  const enrollments = useEnrollments();
  const allProgress = useAllCourseProgress();

  useEffect(() => {
    void syncProgressFromServer();
  }, []);

  // Persist enrollment for courses with earlier progress and no record yet.
  useEffect(() => {
    for (const course of courses) {
      const progress = allProgress[course.slug];
      if (
        !enrollments[course.slug] &&
        progress &&
        hasCourseProgress(progress)
      ) {
        enrollCourse(course.slug);
      }
    }
  }, [allProgress, courses, enrollments]);

  const enrolledCourses = courses.filter((course) => {
    const record = enrollments[course.slug];
    if (record) return isEnrolledRecord(record);
    const progress = allProgress[course.slug];
    return Boolean(progress && hasCourseProgress(progress));
  });

  let completedLessonsTotal = 0;
  let certificates = 0;
  for (const course of enrolledCourses) {
    const progress = allProgress[course.slug] ?? EMPTY_PROGRESS;
    completedLessonsTotal += course.lessonSlugs.filter((slug) =>
      progress.completedLessons.includes(slug),
    ).length;
    if (progress.finalExam?.passed) certificates += 1;
  }

  const stats: [string, number][] = [
    [t("enrolledCourses"), enrolledCourses.length],
    [t("completedLessons"), completedLessonsTotal],
    [t("certificates"), certificates],
  ];

  return (
    <>
      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map(([label, value]) => (
          <article
            className="rounded-2xl border border-border bg-surface p-5 text-center"
            key={label}
          >
            <p className="text-3xl font-black text-foreground">
              <bdi>{value}</bdi>
            </p>
            <p className="mt-1 text-sm text-muted">{label}</p>
          </article>
        ))}
      </section>

      {enrolledCourses.length === 0 ? (
        <section className="mt-8 rounded-2xl border-[1.5px] border-dashed border-border bg-surface p-8 text-center">
          <p className="text-lg font-bold text-foreground">{t("emptyTitle")}</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted">
            {t("emptyHint")}
          </p>
          <Link
            className="mt-5 inline-flex rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-hover"
            href="/courses"
          >
            {t("browseCourses")}
          </Link>
        </section>
      ) : (
        <section className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {enrolledCourses.map((course) => {
            const progress = allProgress[course.slug] ?? EMPTY_PROGRESS;
            const total = course.lessonSlugs.length;
            const completed = course.lessonSlugs.filter((slug) =>
              progress.completedLessons.includes(slug),
            ).length;
            const percent =
              total > 0 ? Math.round((completed / total) * 100) : 0;
            const nextIndex = course.lessonSlugs.findIndex(
              (slug) => !progress.completedLessons.includes(slug),
            );
            const finished = nextIndex === -1 && total > 0;
            const showCertificate =
              finished || Boolean(progress.finalExam?.passed);
            return (
              <article
                className="flex flex-col rounded-2xl border border-border bg-surface p-5"
                key={course.slug}
              >
                <span className="self-start rounded-full bg-primary px-3 py-1 font-mono text-xs font-bold text-white">
                  <bdi dir="ltr">{course.code}</bdi>
                </span>
                <h3 className="mt-3 text-lg font-black leading-snug text-foreground">
                  {ar ? course.titleAr : course.titleEn}
                </h3>
                <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-surface-strong">
                  <div
                    className={
                      finished
                        ? "h-full rounded-full bg-success transition-all"
                        : "h-full rounded-full bg-primary transition-all"
                    }
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-sm text-muted">
                  <span>
                    <bdi>{completed}</bdi> / <bdi>{total}</bdi>{" "}
                    {t("lessonsUnit")}
                  </span>
                  <span className={finished ? "font-bold text-success" : ""}>
                    {finished ? `${t("completedCourse")} ✓` : `${percent}%`}
                  </span>
                </div>
                {showCertificate ? (
                  <Link
                    className="mt-4 block rounded-[10px] border border-success bg-success-soft px-4 py-2.5 text-center text-sm font-bold text-success hover:opacity-90"
                    href={`/courses/${course.slug}/certificate`}
                  >
                    ★ {t("viewCertificate")}
                  </Link>
                ) : (
                  <Link
                    className="mt-4 block rounded-[10px] border border-primary bg-primary-soft px-4 py-2.5 text-center text-sm font-bold text-primary hover:opacity-90"
                    href={`/courses/${course.slug}/${course.lessonSlugs[nextIndex]}`}
                  >
                    {t("continueFromLesson", { number: nextIndex + 1 })} ←
                  </Link>
                )}
              </article>
            );
          })}
        </section>
      )}
    </>
  );
}
