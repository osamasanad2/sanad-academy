import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { courseCatalog } from "@/data/course-catalog";
import { CodePlayground } from "@/components/course/code-playground";
import { CourseQuiz } from "@/components/course/course-quiz";
import { LessonSidebar } from "@/components/course/lesson-sidebar";

type CourseLessonProps = {
  params: Promise<{ course: string; lesson: string }>;
};

export function generateStaticParams() {
  return courseCatalog.flatMap((course) =>
    course.lessons.map((lesson) => ({
      course: course.slug,
      lesson: lesson.slug,
    })),
  );
}

export default async function CourseLessonPage({ params }: CourseLessonProps) {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const locale = await getLocale();
  const ar = locale === "ar";
  const course = courseCatalog.find((item) => item.slug === courseSlug);
  const lesson = course?.lessons.find((item) => item.slug === lessonSlug);
  if (!course || !lesson) notFound();
  const t = await getTranslations("CourseRoadmap");
  const lessonLinks = course.lessons.map((item) => ({
    slug: item.slug,
    title: ar ? item.titleAr : item.titleEn,
  }));
  const unitTitles = ar ? course.roadmapAr : course.roadmapEn;
  const units = unitTitles.map((title, unitIndex) => {
    const start = Math.floor(
      (unitIndex * course.lessons.length) / unitTitles.length,
    );
    const end = Math.floor(
      ((unitIndex + 1) * course.lessons.length) / unitTitles.length,
    );
    return { title, lessons: lessonLinks.slice(start, end) };
  });
  const lessonIndex = course.lessons.findIndex(
    (item) => item.slug === lessonSlug,
  );
  const previousLesson = course.lessons[lessonIndex - 1];
  const nextLesson = course.lessons[lessonIndex + 1];

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-background">
      <div className="border-b border-border bg-surface">
        <Container className="flex h-14 items-center justify-between gap-4">
          <Link
            className="text-sm font-black text-foreground"
            href={`/courses/${course.slug}`}
          >
            ← {t("backToRoadmap")}
          </Link>
          <div className="hidden items-center gap-3 text-xs text-muted sm:flex">
            <span>
              {t("lesson")} {lessonIndex + 1} / {course.lessons.length}
            </span>
            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-surface-strong">
              <div
                className="h-full rounded-full bg-primary"
                style={{
                  width: `${Math.round(((lessonIndex + 1) / course.lessons.length) * 100)}%`,
                }}
              />
            </div>
          </div>
        </Container>
      </div>

      <div className="lg:flex">
        <LessonSidebar
          activeSlug={lessonSlug}
          closeLabel={ar ? "طي القائمة" : "Collapse course menu"}
          courseCode={course.code}
          courseSlug={course.slug}
          courseTitle={ar ? course.titleAr : course.titleEn}
          lessons={lessonLinks}
          openLabel={ar ? "فتح القائمة" : "Open course menu"}
          units={units}
        />
        <article className="min-w-0 flex-1">
          <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-10">
            <h1 className="text-3xl font-black text-foreground sm:text-5xl">
              {ar ? lesson.titleAr : lesson.titleEn}
            </h1>
            <p className="mt-5 text-lg leading-9 text-foreground-subtle">
              {ar ? lesson.summaryAr : lesson.summaryEn}
            </p>

            {course.slug === "css" && lesson.slug === "selectors" && (
              <section className="mt-8 overflow-hidden rounded-md border border-border bg-surface">
                <div className="border-b border-border px-5 py-4">
                  <h2 className="text-xl font-black text-foreground">
                    {ar ? "أنواع محددات CSS" : "Types of CSS selectors"}
                  </h2>
                </div>
                <div className="grid divide-y divide-border">
                  {[
                    {
                      arTitle: "محدد العنصر",
                      enTitle: "Element selector",
                      syntax: "p",
                      arUse: "يستهدف كل عناصر العنصر المحدد.",
                      enUse: "Targets all elements of the given type.",
                    },
                    {
                      arTitle: "محدد الفئة",
                      enTitle: "Class selector",
                      syntax: ".card",
                      arUse: "يستهدف العناصر التي لها class بنفس الاسم.",
                      enUse: "Targets elements sharing a class name.",
                    },
                    {
                      arTitle: "محدد المعرف",
                      enTitle: "ID selector",
                      syntax: "#title",
                      arUse: "يستهدف العنصر الذي له ID فريد.",
                      enUse: "Targets one uniquely identified element.",
                    },
                    {
                      arTitle: "محدد السمات",
                      enTitle: "Attribute selector",
                      syntax: '[type="email"]',
                      arUse: "يستهدف العناصر بناءً على السمات والقيم.",
                      enUse: "Targets elements based on attributes and values.",
                    },
                  ].map((item) => (
                    <div
                      className="grid gap-3 px-5 py-4 sm:grid-cols-[1fr_10rem_1.5fr]"
                      key={item.syntax}
                    >
                      <p className="font-bold text-foreground">
                        {ar ? item.arTitle : item.enTitle}
                      </p>
                      <code
                        className="font-mono text-sm text-primary"
                        dir="ltr"
                      >
                        {item.syntax}
                      </code>
                      <p className="text-sm leading-7 text-muted">
                        {ar ? item.arUse : item.enUse}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="mt-8 rounded-md border border-border bg-surface p-5 sm:p-7">
              {(ar ? lesson.explanationAr : lesson.explanationEn).map(
                (text, index) => (
                  <div
                    className="grid gap-3 border-b border-border py-4 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[3rem_1fr]"
                    key={text}
                  >
                    <span className="grid size-10 place-items-center rounded-md bg-primary-soft font-mono text-xs font-bold text-primary">
                      {index + 1}
                    </span>
                    <p className="leading-9 text-foreground-subtle">{text}</p>
                  </div>
                ),
              )}
            </section>

            <section className="mt-8">
              <h2 className="mb-4 text-xl font-black text-foreground">
                {t("playground")}
              </h2>
              <CodePlayground
                initialCode={lesson.code}
                previewLabel={t("preview")}
                resetLabel={t("reset")}
                runLabel={t("run")}
              />
            </section>

            <CourseQuiz
              correctLabel={t("correct")}
              incorrectLabel={t("incorrect")}
              locale={locale}
              quiz={lesson.quiz}
              resetLabel={t("resetQuiz")}
              title={t("quiz")}
            />

            <nav
              aria-label={ar ? "تنقل الدروس" : "Lesson navigation"}
              className="mt-8 grid gap-3 sm:grid-cols-2"
            >
              {previousLesson ? (
                <Link
                  className="rounded-md border border-border bg-surface p-4 transition-colors hover:border-primary/40"
                  href={`/courses/${course.slug}/${previousLesson.slug}`}
                >
                  <span className="block text-xs font-bold text-muted">
                    {ar ? "الدرس السابق" : "Previous lesson"}
                  </span>
                  <span className="mt-1 block font-black text-foreground">
                    {ar ? previousLesson.titleAr : previousLesson.titleEn}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {nextLesson ? (
                <Link
                  className="rounded-md border border-border bg-surface p-4 text-start transition-colors hover:border-primary/40"
                  href={`/courses/${course.slug}/${nextLesson.slug}`}
                >
                  <span className="block text-xs font-bold text-muted">
                    {ar ? "الدرس التالي" : "Next lesson"}
                  </span>
                  <span className="mt-1 block font-black text-foreground">
                    {ar ? nextLesson.titleAr : nextLesson.titleEn}
                  </span>
                </Link>
              ) : null}
            </nav>

            <a
              className="mt-6 inline-flex text-sm font-bold text-primary hover:underline"
              href={lesson.source}
              rel="noreferrer"
              target="_blank"
            >
              {t("officialSource")} ↗
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}
