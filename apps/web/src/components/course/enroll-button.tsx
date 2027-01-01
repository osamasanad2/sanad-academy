"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  enrollCourse,
  isEnrolledRecord,
  unenrollCourse,
  useEnrollments,
} from "@/lib/enrollments";
import { hasCourseProgress, useCourseProgress } from "@/lib/course-progress";

type EnrollButtonProps = {
  courseSlug: string;
  /** Ordered lesson slugs, to continue at the first incomplete lesson. */
  lessonSlugs: string[];
};

/**
 * Enroll / enrolled state for a course page, per the approved preview.
 * Enrollment only adds the course to the student dashboard; lessons stay
 * open to everyone, and unenrolling never deletes progress.
 */
export function EnrollButton({ courseSlug, lessonSlugs }: EnrollButtonProps) {
  const t = useTranslations("Dashboard");
  const enrollments = useEnrollments();
  const progress = useCourseProgress(courseSlug);
  const record = enrollments[courseSlug];
  const priorProgress = hasCourseProgress(progress);
  // Courses with earlier progress count as enrolled (and are persisted
  // below) unless the learner explicitly unenrolled afterwards.
  const enrolled = isEnrolledRecord(record) || (!record && priorProgress);

  useEffect(() => {
    if (!record && priorProgress) enrollCourse(courseSlug);
  }, [courseSlug, priorProgress, record]);

  if (!enrolled) {
    return (
      <div className="mt-6 max-w-md">
        <button
          className="w-full rounded-xl bg-primary px-5 py-3.5 text-base font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-hover"
          onClick={() => enrollCourse(courseSlug)}
          type="button"
        >
          {t("enrollFree")}
        </button>
        <p className="mt-2 text-center text-xs text-muted">
          {t("enrollNote")}
        </p>
      </div>
    );
  }

  const nextLesson =
    lessonSlugs.find((slug) => !progress.completedLessons.includes(slug)) ??
    lessonSlugs[0];

  return (
    <div className="mt-6 max-w-md">
      <p className="rounded-xl border border-success bg-success-soft px-5 py-3.5 text-center text-base font-bold text-success">
        ✓ {t("enrolled")}
      </p>
      {nextLesson && (
        <Link
          className="mt-2.5 block rounded-xl bg-primary px-5 py-3.5 text-center text-base font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-hover"
          href={`/courses/${courseSlug}/${nextLesson}`}
        >
          {t("continueLearning")} ←
        </Link>
      )}
      <button
        className="mx-auto mt-2.5 block text-xs text-muted underline hover:text-foreground"
        onClick={() => unenrollCourse(courseSlug)}
        type="button"
      >
        {t("unenroll")}
      </button>
    </div>
  );
}

/** Starting a lesson enrolls the learner in its course automatically. */
export function AutoEnroll({ courseSlug }: { courseSlug: string }) {
  useEffect(() => {
    enrollCourse(courseSlug);
  }, [courseSlug]);
  return null;
}
