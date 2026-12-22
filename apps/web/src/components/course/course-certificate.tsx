"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { PASS_SCORE_THRESHOLD } from "@/data/course-modules";
import { useCourseProgress } from "@/lib/course-progress";

type CourseCertificateProps = {
  courseSlug: string;
  courseCode: string;
  courseTitle: string;
  totalLessons: number;
  totalModules: number;
  locale: string;
};

const NAME_STORAGE_KEY = "sanad_academy_learner_name";

function getInitialLearnerName(): string {
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(NAME_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function CourseCertificate({
  courseSlug,
  courseCode,
  courseTitle,
  totalLessons,
  totalModules,
  locale,
}: CourseCertificateProps) {
  const ar = locale === "ar";
  const progress = useCourseProgress(courseSlug);
  const [learnerName, setLearnerName] = useState(getInitialLearnerName);

  const finalExam = progress.finalExam;
  const passed = Boolean(finalExam?.passed);

  function handleNameChange(value: string) {
    setLearnerName(value);
    try {
      window.localStorage.setItem(NAME_STORAGE_KEY, value);
    } catch {
      // Ignore storage failures in restricted contexts.
    }
  }

  if (!passed) {
    return (
      <section className="mx-auto max-w-2xl rounded-lg border border-border bg-surface p-8 text-center">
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
          {ar ? "الشهادة غير متاحة بعد" : "Certificate is not unlocked yet"}
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-foreground-subtle">
          {ar
            ? `أكمل جميع الوحدات واجتز امتحان نهاية الدورة بنسبة ${PASS_SCORE_THRESHOLD}% على الأقل لفتح شهادة الإتمام.`
            : `Pass every module and the final course exam with at least ${PASS_SCORE_THRESHOLD}% to unlock your completion certificate.`}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-black text-primary-foreground hover:opacity-90"
            href={`/courses/${courseSlug}/final-exam`}
          >
            {ar ? "الانتقال إلى امتحان نهاية الدورة" : "Go to Final Exam"}
          </Link>
          <Link
            className="rounded-md border border-border px-5 py-2.5 text-sm font-bold text-foreground hover:bg-surface-soft"
            href={`/courses/${courseSlug}`}
          >
            {ar ? "العودة إلى المسار" : "Back to course"}
          </Link>
        </div>
      </section>
    );
  }

  const completedDate = finalExam?.updatedAt
    ? new Date(finalExam.updatedAt).toLocaleDateString(ar ? "ar-EG" : "en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  const displayName =
    learnerName.trim() || (ar ? "طالب أكاديمية سند" : "Sanad Academy Learner");

  const refYear = finalExam?.updatedAt
    ? new Date(finalExam.updatedAt).getFullYear()
    : 2026;
  const certRef = `SA-${courseCode.toUpperCase()}-${refYear}-${String(finalExam?.bestScore ?? 100)}`;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 rounded-lg border border-border bg-surface p-5 print:hidden">
        <label className="min-w-[16rem] flex-1">
          <span className="block text-xs font-bold text-foreground-subtle">
            {ar
              ? "الاسم الذي سيظهر على الشهادة"
              : "Name displayed on the certificate"}
          </span>
          <input
            className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-bold text-foreground outline-none focus:border-primary"
            maxLength={80}
            onChange={(event) => handleNameChange(event.target.value)}
            placeholder={
              ar ? "اكتب اسمك الكامل هنا" : "Enter your full name here"
            }
            type="text"
            value={learnerName}
          />
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-black text-primary-foreground hover:opacity-90"
            onClick={() => window.print()}
            type="button"
          >
            {ar ? "طباعة / حفظ كـ PDF" : "Print / Save as PDF"}
          </button>
          <Link
            className="rounded-md border border-border px-4 py-2.5 text-sm font-bold text-foreground hover:bg-surface-soft"
            href={`/courses/${courseSlug}`}
          >
            {ar ? "العودة للمسار" : "Back to course"}
          </Link>
        </div>
      </div>

      <article className="relative overflow-hidden rounded-xl border-4 border-primary/70 bg-surface p-8 text-center shadow-lg sm:p-14 print:rounded-none print:border-2 print:border-black print:bg-white print:text-black print:shadow-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-lg border border-primary/25 print:border-black/20"
        />

        <p className="text-xs font-black uppercase tracking-[0.25em] text-primary">
          {ar ? "أكاديمية سند · SANAD ACADEMY" : "SANAD ACADEMY"}
        </p>

        <h1 className="mt-4 text-3xl font-black text-foreground sm:text-4xl">
          {ar ? "شهادة إتمام مسار" : "Certificate of Completion"}
        </h1>

        <p className="mt-6 text-sm font-semibold text-muted">
          {ar ? "تُمنَح هذه الشهادة إلى" : "This certifies that"}
        </p>

        <p className="mt-3 text-3xl font-black text-primary sm:text-5xl">
          {displayName}
        </p>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-foreground-subtle">
          {ar
            ? "لإتمامه بنجاح جميع الوحدات الدراسية والتطبيقات العملية واجتيازه امتحان نهاية الدورة في مسار:"
            : "has successfully completed all course modules, hands-on lessons, and passed the final exam for:"}
        </p>

        <p className="mt-3 text-2xl font-black text-foreground sm:text-3xl">
          {courseTitle}
        </p>

        <div className="mx-auto mt-8 grid max-w-xl grid-cols-3 gap-3 border-y border-border py-5 text-center">
          <div>
            <p className="text-xs font-semibold text-muted">
              {ar ? "النتيجة النهائية" : "Final score"}
            </p>
            <p
              className="mt-1 font-mono text-xl font-black text-success"
              dir="ltr"
            >
              {finalExam?.bestScore ?? 0}%
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted">
              {ar ? "الوحدات / الدروس" : "Modules / Lessons"}
            </p>
            <p
              className="mt-1 font-mono text-xl font-black text-foreground"
              dir="ltr"
            >
              {totalModules} / {totalLessons}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted">
              {ar ? "تاريخ الإتمام" : "Completed"}
            </p>
            <p className="mt-1 text-sm font-bold text-foreground">
              {completedDate}
            </p>
          </div>
        </div>

        <p className="mt-6 font-mono text-xs font-bold text-muted" dir="ltr">
          REF: {certRef}
        </p>
        <p className="mx-auto mt-2 max-w-lg text-[0.7rem] leading-5 text-muted">
          {ar
            ? "شهادة إتمام محلية صادرة من متصفح المتعلّم (سيتم تفعيل التحقّق الرقمي عبر الخادم عند إطلاق الحسابات)."
            : "Client-side completion certificate (server-verified credentials will launch with user accounts)."}
        </p>
      </article>
    </div>
  );
}
