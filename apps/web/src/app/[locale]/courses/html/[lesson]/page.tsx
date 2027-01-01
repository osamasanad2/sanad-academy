import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { htmlLessons } from "@/data/html-course";
import { CodePlayground } from "@/components/course/code-playground";
import { CourseQuiz } from "@/components/course/course-quiz";
import { LessonGateGuard } from "@/components/course/lesson-gate-guard";
import { LessonSidebar } from "@/components/course/lesson-sidebar";
import { LessonVideo } from "@/components/course/lesson-video";
import {
  getCourseVideoPlaylistUrl,
  getLessonVideoId,
  getLessonVideoReleaseAt,
} from "@/data/lesson-videos";
import { LessonInteractiveVisual } from "@/components/course/lesson-interactive";
import { getLessonInteractive } from "@/data/lesson-interactives";
import { BeginnerDiagramsForLesson } from "@/components/course/beginner-diagram";
import { Unit1MiniProjectForLesson } from "@/components/course/unit1-mini-project";
import { LessonDifficultyFeedback } from "@/components/course/lesson-difficulty-feedback";
import { RichText } from "@/components/course/rich-text";
import {
  TextbookOverview,
  TextbookPracticeAndSummary,
  TextbookSections,
} from "@/components/course/textbook-sections";
import { getCourseModules, getModuleForLesson } from "@/data/course-modules";
import type { LessonSection } from "@/data/course-types";
import {
  BilingualTitle,
  formatBilingualTitle,
  formatBilingualTitleForRichText,
} from "@/components/course/bilingual-title";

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
  const tRoadmap = await getTranslations("CourseRoadmap");
  const tMod = await getTranslations("CourseModules");
  const lesson = htmlLessons.find((item) => item.slug === slug);
  if (!lesson) notFound();

  const ar = locale === "ar";
  const videoId = getLessonVideoId("html", slug);
  const videoReleaseAt = getLessonVideoReleaseAt("html", slug);
  const videoScheduledMessage = videoReleaseAt
    ? tRoadmap("videoScheduled", {
        date: new Intl.DateTimeFormat(locale, {
          dateStyle: "full",
          timeZone: "Africa/Cairo",
        }).format(new Date(videoReleaseAt)),
        time: new Intl.DateTimeFormat(locale, {
          hour: "numeric",
          minute: "2-digit",
          timeZone: "Africa/Cairo",
        }).format(new Date(videoReleaseAt)),
      })
    : undefined;
  const lessonIndex = htmlLessons.findIndex((item) => item.slug === slug);
  const previousLesson = htmlLessons[lessonIndex - 1];
  const nextLesson = htmlLessons[lessonIndex + 1];
  const lessonLinks = htmlLessons.map((item) => ({
    slug: item.slug,
    title: formatBilingualTitleForRichText(item.title.ar, item.title.en, locale),
  }));
  const linkBySlug = new Map(lessonLinks.map((item) => [item.slug, item]));
  const modules = getCourseModules("html");
  const currentModuleInfo = getModuleForLesson("html", slug);
  const activeModule = currentModuleInfo?.module ?? modules[0];
  const activeModuleIndex = currentModuleInfo?.moduleIndex ?? 0;
  const isLastInModule = Boolean(
    activeModule &&
    activeModule.lessonSlugs[activeModule.lessonSlugs.length - 1] === slug,
  );
  const units = modules.map((mod) => ({
    id: mod.id,
    order: mod.order,
    title: formatBilingualTitleForRichText(mod.titleAr, mod.titleEn, locale),
    lessons: mod.lessonSlugs
      .map((s) => linkBySlug.get(s))
      .filter((item): item is { slug: string; title: string } => Boolean(item)),
  }));

  // Adapt HtmlLesson sections into the shared textbook section renderer so
  // HTML lessons get identical academic presentation, inline code, tables, and callouts.
  const textbookSections: LessonSection[] = lesson.sections.map((section) => ({
    title: section.title,
    paragraphs: section.paragraphs ?? {
      ar: [section.body.ar],
      en: [section.body.en],
    },
    code: section.code
      ? {
          language: "HTML",
          snippet: section.code,
          expectedOutput: section.expectedOutput,
          explanation: section.codeExplanation,
        }
      : undefined,
    table: section.table,
    callout: section.callout,
  }));

  const quizQuestions =
    lesson.quiz && lesson.quiz.length > 0
      ? lesson.quiz
      : [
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
            questionAr: "ما العنصر الأساسي الذي يدعم معنى ودلالة المحتوى؟",
            questionEn: "Which type of element supports semantic meaning?",
            optionsAr: ["HTML الدلالي", "تعليقات JavaScript", "صور CSS فقط"],
            optionsEn: [
              "Semantic HTML",
              "JavaScript comments",
              "CSS images only",
            ],
            answer: 0,
          },
        ];

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-background">
      <div className="border-b border-border bg-surface">
        <Container className="flex h-14 items-center justify-between gap-4">
          <Link
            className="inline-flex items-center gap-1.5 text-sm font-black text-foreground hover:text-primary"
            href="/courses/html"
          >
            <span aria-hidden="true" className="inline-block rtl:rotate-180">
              ←
            </span>
            <span>{t("backToHtml")}</span>
          </Link>
          <div className="hidden items-center gap-3 text-xs text-muted sm:flex">
            <span>
              {tMod("moduleLabel", { order: activeModule?.order ?? 1 })} ·{" "}
              {activeModule?.order ?? 1}.
              {currentModuleInfo?.lessonOrderInModule ?? lessonIndex + 1}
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
          activeSections={lesson.sections.map((sec, idx) => ({
            id: `section-${idx + 1}`,
            title: formatBilingualTitleForRichText(sec.title.ar, sec.title.en, locale),
          }))}
          activeSlug={slug}
          closeLabel={tRoadmap("closeSidebar")}
          courseCode="HTML 2201"
          courseSlug="html"
          courseTitle={
            ar ? "HTML من الصفر إلى الاحتراف" : "HTML from zero to professional"
          }
          lessons={lessonLinks}
          locale={locale}
          modules={modules}
          openLabel={tRoadmap("openSidebar")}
          units={units}
        />
        <article className="min-w-0 flex-1">
          <LessonGateGuard
            courseSlug="html"
            lessonSlug={slug}
            moduleIndex={activeModuleIndex}
            modules={modules}
          >
            <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-10">
              <header className="mt-5">
                <p className="text-sm font-bold text-primary">
                  {tMod("moduleLabel", { order: activeModule?.order ?? 1 })} ·{" "}
                  {activeModule?.order ?? 1}.
                  {currentModuleInfo?.lessonOrderInModule ?? lessonIndex + 1}
                </p>
                <h1 className="mt-3 text-[1.7rem] font-bold leading-snug text-foreground sm:text-4xl">
                  <BilingualTitle
                    layout="stacked"
                    locale={locale}
                    titleAr={lesson.title.ar}
                    titleEn={lesson.title.en}
                  />
                </h1>
                <p className="mt-5 text-lg leading-9 text-foreground-subtle">
                  <RichText
                    text={ar ? lesson.description.ar : lesson.description.en}
                  />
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

              <TextbookOverview
                objectives={ar ? lesson.objectives.ar : lesson.objectives.en}
                prerequisites={
                  lesson.prerequisites
                    ? ar
                      ? lesson.prerequisites.ar
                      : lesson.prerequisites.en
                    : undefined
                }
              />

              {videoId ? (
                <LessonVideo
                  heading={t("videoTitle")}
                  title={formatBilingualTitle(
                    lesson.title.ar,
                    lesson.title.en,
                    locale,
                  )}
                  videoId={videoId}
                  playlistLabel={tRoadmap("videoPlaylist")}
                  playlistUrl={getCourseVideoPlaylistUrl("html")}
                  releaseAt={videoReleaseAt}
                  scheduledMessage={videoScheduledMessage}
                  watchLabel={t("watchOnYoutube")}
                />
              ) : null}

              {(() => {
                const interactive = getLessonInteractive("html", slug);
                return interactive ? (
                  <LessonInteractiveVisual
                    interactive={interactive}
                    key={slug}
                    locale={locale}
                  />
                ) : null;
              })()}

              <BeginnerDiagramsForLesson
                courseSlug="html"
                lessonSlug={slug}
                locale={locale}
              />

              <TextbookSections
                locale={locale}
                pitfalls={lesson.pitfalls}
                sections={textbookSections}
                tables={lesson.tables}
              />

              <section className="mt-8">
                <h2 className="mb-4 text-xl font-black text-foreground">
                  {tRoadmap("playground")}
                </h2>
                <CodePlayground
                  autoRunLabel={tRoadmap("autoRun")}
                  collapseLabel={tRoadmap("collapseEditor")}
                  consoleEmptyLabel={tRoadmap("consoleEmpty")}
                  consoleLabel={tRoadmap("console")}
                  copiedLabel={tRoadmap("copied")}
                  copyLabel={tRoadmap("copy")}
                  editorAriaLabel={tRoadmap("editorAriaLabel")}
                  expandLabel={tRoadmap("expandEditor")}
                  initialCode={
                    lesson.playgroundCode ??
                    lesson.sections.find((section) => section.code)?.code ??
                    "<h1>مشروعي الأول بـHTML</h1>\n<p>أنشئ صفحة مفيدة ودلالية.</p>"
                  }
                  key={lesson.slug}
                  languageLabel="HTML"
                  linesLabel={tRoadmap("lines")}
                  locale={locale}
                  mode="html"
                  previewLabel={tRoadmap("preview")}
                  resetLabel={tRoadmap("reset")}
                  runLabel={tRoadmap("run")}
                />
              </section>

              {lesson.exercises && lesson.exercises.length > 0 ? (
                <TextbookPracticeAndSummary
                  exercises={lesson.exercises}
                  glossary={lesson.glossary}
                  locale={locale}
                  takeaways={
                    lesson.takeaways
                      ? ar
                        ? lesson.takeaways.ar
                        : lesson.takeaways.en
                      : undefined
                  }
                />
              ) : (
                <>
                  <section className="mt-8 rounded-md border border-accent/30 bg-accent-soft p-5 sm:p-7">
                    <h2 className="text-xl font-black text-foreground">
                      {t("exercise")}
                    </h2>
                    <p className="mt-3 leading-8 text-foreground-subtle">
                      <RichText
                        text={ar ? lesson.exercise.ar : lesson.exercise.en}
                      />
                    </p>
                  </section>
                  <TextbookPracticeAndSummary
                    glossary={lesson.glossary}
                    locale={locale}
                    takeaways={
                      lesson.takeaways
                        ? ar
                          ? lesson.takeaways.ar
                          : lesson.takeaways.en
                        : undefined
                    }
                  />
                </>
              )}

              <CourseQuiz
                correctLabel={tRoadmap("correct")}
                explanationLabel={tRoadmap("explanation")}
                incorrectLabel={tRoadmap("incorrect")}
                key={lesson.slug}
                locale={locale}
                nextLabel={tRoadmap("nextQuestion")}
                previousLabel={tRoadmap("previousQuestion")}
                questionProgressLabel={tRoadmap("question")}
                quiz={quizQuestions}
                resetLabel={tRoadmap("resetQuiz")}
                submitLabel={tRoadmap("submitAnswers")}
                title={tRoadmap("quiz")}
              />

              <Unit1MiniProjectForLesson
                courseSlug="html"
                lessonSlug={slug}
                locale={locale}
              />

              <LessonDifficultyFeedback
                courseSlug="html"
                key={`feedback-${slug}`}
                lessonSlug={slug}
                locale={locale}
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
                      <BilingualTitle
                        locale={locale}
                        titleAr={previousLesson.title.ar}
                        titleEn={previousLesson.title.en}
                      />
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
                {isLastInModule && activeModule ? (
                  <Link
                    className="rounded-md border-2 border-primary bg-primary-soft p-4 text-start hover:bg-primary/15"
                    href={`/courses/html/module/${activeModule.id}/exam`}
                  >
                    <span className="block text-xs font-bold text-primary">
                      {tMod("takeModuleExam")}
                    </span>
                    <span className="mt-1 block font-black text-foreground">
                      {tMod("moduleExamTitle", { order: activeModule.order })}
                    </span>
                  </Link>
                ) : nextLesson ? (
                  <Link
                    className="rounded-md border border-border bg-surface p-4 text-start hover:border-primary/40"
                    href={`/courses/html/${nextLesson.slug}`}
                  >
                    <span className="block text-xs text-muted">
                      {t("nextLesson")}
                    </span>
                    <span className="mt-1 block font-bold text-foreground">
                      <BilingualTitle
                        locale={locale}
                        titleAr={nextLesson.title.ar}
                        titleEn={nextLesson.title.en}
                      />
                    </span>
                  </Link>
                ) : null}
              </nav>
            </div>
          </LessonGateGuard>
        </article>
      </div>
    </div>
  );
}
