import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { htmlLessons } from "@/data/html-course";
import { CodePlayground } from "@/components/course/code-playground";
import { CourseQuiz } from "@/components/course/course-quiz";
import { LessonSidebar } from "@/components/course/lesson-sidebar";

type LessonPageProps = {
  params: Promise<{ lesson: string }>;
};

export function generateStaticParams() {
  return htmlLessons.map((lesson) => ({ lesson: lesson.slug }));
}

export default async function HtmlLessonPage({ params }: LessonPageProps) {
  const { lesson: slug } = await params;
  const locale = await getLocale();
  const t = await getTranslations("Courses");
  const lesson = htmlLessons.find((item) => item.slug === slug);
  if (!lesson) notFound();

  const ar = locale === "ar";
  const lessonIndex = htmlLessons.findIndex((item) => item.slug === slug);
  const previousLesson = htmlLessons[lessonIndex - 1];
  const nextLesson = htmlLessons[lessonIndex + 1];
  const lessonLinks = htmlLessons.map((item) => ({
    slug: item.slug,
    title: ar ? item.title.ar : item.title.en,
  }));
  const unitTitles = ar
    ? [
        "مقدمة HTML والبنية",
        "النصوص والروابط",
        "القوائم والوسائط",
        "الجداول والنماذج",
        "الإتاحة والمشروع",
      ]
    : [
        "HTML introduction",
        "Text and links",
        "Lists and media",
        "Tables and forms",
        "Accessibility and project",
      ];
  const units = unitTitles.map((title, unitIndex) => {
    const start = Math.floor(
      (unitIndex * htmlLessons.length) / unitTitles.length,
    );
    const end = Math.floor(
      ((unitIndex + 1) * htmlLessons.length) / unitTitles.length,
    );
    return { title, lessons: lessonLinks.slice(start, end) };
  });

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-background">
      <div className="border-b border-border bg-surface">
        <Container className="flex h-14 items-center justify-between gap-4">
          <Link
            className="text-sm font-black text-foreground"
            href="/courses/html"
          >
            ← {ar ? "مسار HTML" : "HTML track"}
          </Link>
          <div className="hidden items-center gap-3 text-xs text-muted sm:flex">
            <span>
              {t("lesson")} {lessonIndex + 1} / {htmlLessons.length}
            </span>
            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-surface-strong">
              <div
                className="h-full rounded-full bg-primary"
                style={{
                  width: `${Math.round(
                    ((lessonIndex + 1) / htmlLessons.length) * 100,
                  )}%`,
                }}
              />
            </div>
          </div>
        </Container>
      </div>

      <div className="lg:flex">
        <LessonSidebar
          activeSlug={slug}
          closeLabel={ar ? "طي القائمة" : "Collapse course menu"}
          courseCode="HTML 2201"
          courseSlug="html"
          courseTitle={
            ar ? "HTML من الصفر إلى الاحتراف" : "HTML from zero to professional"
          }
          lessons={lessonLinks}
          openLabel={ar ? "فتح القائمة" : "Open course menu"}
          units={units}
        />
        <article className="min-w-0 flex-1">
          <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-10">
            <header className="mt-5">
              <p className="text-sm font-bold text-primary">
                {t("lesson")} {lessonIndex + 1} / {htmlLessons.length}
              </p>
              <h1 className="mt-3 text-3xl font-black leading-tight text-foreground sm:text-5xl">
                {ar ? lesson.title.ar : lesson.title.en}
              </h1>
              <p className="mt-5 text-lg leading-9 text-foreground-subtle">
                {ar ? lesson.description.ar : lesson.description.en}
              </p>
              <a
                className="mt-4 inline-flex text-sm font-bold text-primary hover:underline"
                href={lesson.source}
                rel="noreferrer"
                target="_blank"
              >
                {t("officialSource")} ↗
              </a>
            </header>

            <section className="mt-8 rounded-md border border-border bg-surface p-5 sm:p-7">
              <h2 className="text-xl font-black text-foreground">
                {t("objectives")}
              </h2>
              <ul className="mt-4 grid gap-3">
                {(ar ? lesson.objectives.ar : lesson.objectives.en).map(
                  (objective) => (
                    <li
                      className="flex gap-3 leading-7 text-foreground-subtle"
                      key={objective}
                    >
                      <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                      {objective}
                    </li>
                  ),
                )}
              </ul>
            </section>

            <div className="mt-8 space-y-8">
              {lesson.sections.map((section) => (
                <section
                  className="rounded-md border border-border bg-surface p-5 sm:p-7"
                  key={section.title.ar}
                >
                  <h2 className="text-2xl font-black text-foreground">
                    {ar ? section.title.ar : section.title.en}
                  </h2>
                  <p className="mt-4 text-base leading-9 text-foreground-subtle">
                    {ar ? section.body.ar : section.body.en}
                  </p>
                  {section.code && (
                    <pre
                      className="mt-5 overflow-x-auto rounded-md border border-border bg-[#0b1220] p-5 font-mono text-sm leading-7 text-[#e8eef8]"
                      dir="ltr"
                    >
                      <code>{section.code}</code>
                    </pre>
                  )}
                </section>
              ))}
            </div>

            <section className="mt-8">
              <h2 className="mb-4 text-xl font-black text-foreground">
                {ar ? "مختبر الكود" : "Code playground"}
              </h2>
              <CodePlayground
                initialCode={
                  lesson.sections.find((section) => section.code)?.code ??
                  "<h1>مشروعي الأول بـHTML</h1>\n<p>أنشئ صفحة مفيدة ودلالية.</p>"
                }
                previewLabel={ar ? "معاينة الكود" : "Code preview"}
                resetLabel={ar ? "إعادة الكود" : "Reset code"}
                runLabel={ar ? "تشغيل الكود" : "Run code"}
              />
            </section>

            <section className="mt-8 rounded-md border border-accent/30 bg-accent-soft p-5 sm:p-7">
              <h2 className="text-xl font-black text-foreground">
                {t("exercise")}
              </h2>
              <p className="mt-3 leading-8 text-foreground-subtle">
                {ar ? lesson.exercise.ar : lesson.exercise.en}
              </p>
            </section>

            <CourseQuiz
              correctLabel={ar ? "إجابة صحيحة" : "Correct answer"}
              incorrectLabel={ar ? "إجابة غير صحيحة" : "Incorrect answer"}
              locale={locale}
              quiz={[
                {
                  questionAr: `ما الهدف الأساسي للدرس الحالي: ${lesson.title.ar}؟`,
                  questionEn: `What is the main purpose of ${lesson.title.en}?`,
                  optionsAr: [
                    lesson.objectives.ar[0],
                    "تزيين الصفحة باستخدام JavaScript",
                    "تشغيل قاعدة بيانات",
                  ],
                  optionsEn: [
                    lesson.objectives.en[0],
                    "Style the page with JavaScript",
                    "Run a database",
                  ],
                  answer: 0,
                },
                {
                  questionAr:
                    "ما العنصر الأساسي الذي يدعم معنى ودلالة المحتوى؟",
                  questionEn:
                    "Which type of element supports semantic meaning?",
                  optionsAr: [
                    "HTML الدلالي",
                    "تعليقات JavaScript",
                    "صور CSS فقط",
                  ],
                  optionsEn: [
                    "Semantic HTML",
                    "JavaScript comments",
                    "CSS images only",
                  ],
                  answer: 0,
                },
              ]}
              resetLabel={ar ? "إعادة الاختبار" : "Reset quiz"}
              title={ar ? "تحقق من فهمك" : "Check your understanding"}
            />

            <nav
              className="mt-8 grid gap-4 sm:grid-cols-2"
              aria-label={t("lessonNavigation")}
            >
              {previousLesson ? (
                <Link
                  className="rounded-md border border-border bg-surface p-4 hover:border-primary/40"
                  href={`/courses/html/${previousLesson.slug}`}
                >
                  <span className="block text-xs text-muted">
                    {t("previousLesson")}
                  </span>
                  <span className="mt-1 block font-bold text-foreground">
                    {ar ? previousLesson.title.ar : previousLesson.title.en}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {nextLesson && (
                <Link
                  className="rounded-md border border-border bg-surface p-4 text-start hover:border-primary/40"
                  href={`/courses/html/${nextLesson.slug}`}
                >
                  <span className="block text-xs text-muted">
                    {t("nextLesson")}
                  </span>
                  <span className="mt-1 block font-bold text-foreground">
                    {ar ? nextLesson.title.ar : nextLesson.title.en}
                  </span>
                </Link>
              )}
            </nav>
          </div>
        </article>
      </div>
    </div>
  );
}
