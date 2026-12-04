import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { courseCatalog } from "@/data/course-catalog";

type CourseRoadmapProps = {
  params: Promise<{ course: string }>;
};

export function generateStaticParams() {
  return courseCatalog.map((course) => ({ course: course.slug }));
}

export default async function CourseRoadmapPage({
  params,
}: CourseRoadmapProps) {
  const { course: slug } = await params;
  const locale = await getLocale();
  const course = courseCatalog.find((item) => item.slug === slug);
  if (!course) notFound();

  const ar = locale === "ar";
  const t = await getTranslations("CourseRoadmap");

  return (
    <div className="bg-background py-12 sm:py-16">
      <Container>
        <header className="rounded-md border border-border bg-surface p-6 shadow-sm md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-primary">{course.code}</p>
              <h1 className="mt-3 text-4xl font-black text-foreground sm:text-5xl">
                {ar ? course.titleAr : course.titleEn}
              </h1>
            </div>
            <span className="rounded-md bg-primary-soft px-3 py-2 text-sm font-bold text-primary">
              {ar ? course.levelAr : course.levelEn}
            </span>
          </div>
          <p className="mt-5 max-w-3xl text-lg leading-9 text-foreground-subtle">
            {ar ? course.descriptionAr : course.descriptionEn}
          </p>
        </header>

        <section className="mt-10">
          <div className="mb-6">
            <p className="text-sm font-bold text-primary">{t("roadmap")}</p>
            <h2 className="mt-2 text-3xl font-black text-foreground">
              {t("roadmapTitle")}
            </h2>
          </div>
          <div
            className="overflow-x-auto rounded-md border border-border bg-surface p-5 sm:p-8"
            dir="ltr"
          >
            <ol className="grid min-w-[52rem] grid-cols-5 items-center gap-4">
              {(ar ? course.roadmapAr : course.roadmapEn).map(
                (stage, index) => (
                  <li className="relative" key={stage}>
                    {index < course.roadmapAr.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute left-full top-1/2 z-10 flex w-6 -translate-y-1/2 items-center"
                      >
                        <span className="h-px w-full bg-primary/50" />
                        <svg
                          className="size-3 shrink-0 -translate-x-1 text-primary"
                          viewBox="0 0 16 16"
                          fill="none"
                        >
                          <path
                            d="m6 3 5 5-5 5"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                          />
                        </svg>
                      </span>
                    )}
                    <article
                      className={
                        index === 0
                          ? "min-h-44 rounded-md border-2 border-primary bg-primary-soft p-4 shadow-lg shadow-primary/10"
                          : "min-h-44 rounded-md border border-border bg-background p-4"
                      }
                      dir={ar ? "rtl" : "ltr"}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="grid size-9 place-items-center rounded-md bg-surface font-mono text-xs font-bold text-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-mono text-xs font-bold text-primary">
                          {Math.round(
                            ((index + 1) / course.roadmapAr.length) * 100,
                          )}
                          %
                        </span>
                      </div>
                      <h3 className="mt-5 text-sm font-black leading-7 text-foreground">
                        {stage}
                      </h3>
                      <div className="mt-4 space-y-2">
                        {course.lessons
                          .filter(
                            (_, lessonIndex) =>
                              Math.floor(
                                (lessonIndex * course.roadmapAr.length) /
                                  Math.max(course.lessons.length, 1),
                              ) === index,
                          )
                          .map((lesson) => (
                            <Link
                              className="block rounded-sm border border-border/80 bg-surface px-2.5 py-2 text-xs font-bold leading-5 text-foreground-subtle hover:border-primary/40 hover:text-primary"
                              href={`/courses/${course.slug}/${lesson.slug}`}
                              key={lesson.slug}
                            >
                              {ar ? lesson.titleAr : lesson.titleEn}
                            </Link>
                          ))}
                      </div>
                    </article>
                  </li>
                ),
              )}
            </ol>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-black text-foreground">
            {t("lessons")}
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {course.lessons.map((lesson, index) => (
              <Link
                className="rounded-md border border-border bg-surface p-5 transition-colors hover:border-primary/40"
                href={`/courses/${course.slug}/${lesson.slug}`}
                key={lesson.slug}
              >
                <span className="font-mono text-xs font-bold text-primary">
                  {String(index + 1).padStart(2, "0")} · {lesson.duration}
                </span>
                <h3 className="mt-3 text-xl font-black text-foreground">
                  {ar ? lesson.titleAr : lesson.titleEn}
                </h3>
                <p className="mt-2 text-sm leading-7 text-muted">
                  {ar ? lesson.summaryAr : lesson.summaryEn}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
