import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { courseCatalog } from "@/data/course-catalog";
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
import { RichText } from "@/components/course/rich-text";
import {
  TextbookOverview,
  TextbookPracticeAndSummary,
  TextbookSections,
} from "@/components/course/textbook-sections";
import { getCourseModules, getModuleForLesson } from "@/data/course-modules";
import { LessonInteractiveVisual } from "@/components/course/lesson-interactive";
import { getLessonInteractive } from "@/data/lesson-interactives";
import { getWave2Exercises } from "@/data/lesson-exercises-wave2";
import { BeginnerDiagramsForLesson } from "@/components/course/beginner-diagram";
import { Unit1MiniProjectForLesson } from "@/components/course/unit1-mini-project";
import { LessonDifficultyFeedback } from "@/components/course/lesson-difficulty-feedback";
import {
  BilingualTitle,
  formatBilingualTitle,
  formatBilingualTitleForRichText,
} from "@/components/course/bilingual-title";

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
  const tMod = await getTranslations("CourseModules");
  const lessonLinks = course.lessons.map((item) => ({
    slug: item.slug,
    title: formatBilingualTitleForRichText(item.titleAr, item.titleEn, locale),
  }));
  const linkBySlug = new Map(lessonLinks.map((item) => [item.slug, item]));
  const modules = getCourseModules(course.slug);
  const currentModuleInfo = getModuleForLesson(course.slug, lessonSlug);
  const activeModule = currentModuleInfo?.module ?? modules[0];
  const activeModuleIndex = currentModuleInfo?.moduleIndex ?? 0;
  const isLastInModule = Boolean(
    activeModule &&
    activeModule.lessonSlugs[activeModule.lessonSlugs.length - 1] ===
      lessonSlug,
  );
  const units = modules.map((mod) => ({
    id: mod.id,
    order: mod.order,
    title: formatBilingualTitleForRichText(mod.titleAr, mod.titleEn, locale),
    lessons: mod.lessonSlugs
      .map((slug) => linkBySlug.get(slug))
      .filter((item): item is { slug: string; title: string } => Boolean(item)),
  }));
  const lessonIndex = course.lessons.findIndex(
    (item) => item.slug === lessonSlug,
  );
  const previousLesson = course.lessons[lessonIndex - 1];
  const nextLesson = course.lessons[lessonIndex + 1];
  const videoId = getLessonVideoId(course.slug, lesson.slug);
  const videoReleaseAt = getLessonVideoReleaseAt(course.slug, lesson.slug);
  const videoScheduledMessage = videoReleaseAt
    ? t("videoScheduled", {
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
  // مشغّلات المتصفح (Python/SQL/TypeScript) على مستوى الكورس تتغلب
  // على readonly القديم في بيانات الدروس، حتى تعمل كل دروس الكورس
  // دون تعديل ملفات الدروس واحدًا واحدًا.
  const courseMode = course.playgroundMode;
  const playgroundMode =
    courseMode === "python" ||
    courseMode === "sql" ||
    courseMode === "typescript"
      ? courseMode
      : (lesson.playgroundMode ?? courseMode ?? "html");
  const exercises = [
    ...getWave2Exercises(course.slug, lesson.slug),
    ...(lesson.exercises ?? []),
  ];
  const explanations = ar ? lesson.explanationAr : lesson.explanationEn;

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-background">
      <div className="border-b border-border bg-surface">
        <Container className="flex h-14 items-center justify-between gap-4">
          <Link
            className="inline-flex items-center gap-1.5 text-sm font-black text-foreground hover:text-primary"
            href={`/courses/${course.slug}`}
          >
            <span aria-hidden="true" className="inline-block rtl:rotate-180">
              ←
            </span>
            <span>{t("backToRoadmap")}</span>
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
                  width: `${Math.round(((lessonIndex + 1) / course.lessons.length) * 100)}%`,
                }}
              />
            </div>
          </div>
        </Container>
      </div>

      <div className="lg:flex">
        <LessonSidebar
          activeSections={(lesson.sections ?? []).map((sec, idx) => ({
            id: `section-${idx + 1}`,
            title: formatBilingualTitleForRichText(sec.title.ar, sec.title.en, locale),
          }))}
          activeSlug={lessonSlug}
          closeLabel={t("closeSidebar")}
          courseCode={course.code}
          courseSlug={course.slug}
          courseTitle={formatBilingualTitleForRichText(
            course.titleAr,
            course.titleEn,
            locale,
          )}
          lessons={lessonLinks}
          locale={locale}
          modules={modules}
          openLabel={t("openSidebar")}
          units={units}
        />
        <article className="min-w-0 flex-1">
          <LessonGateGuard
            courseSlug={course.slug}
            lessonSlug={lessonSlug}
            moduleIndex={activeModuleIndex}
            modules={modules}
          >
            <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-10">
              <header>
                <p className="text-sm font-bold text-primary">
                  {tMod("moduleLabel", { order: activeModule?.order ?? 1 })} ·{" "}
                  {activeModule?.order ?? 1}.
                  {currentModuleInfo?.lessonOrderInModule ?? lessonIndex + 1}
                </p>
                <h1 className="mt-2 text-[1.7rem] font-bold leading-snug text-foreground sm:text-4xl">
                  <BilingualTitle
                    layout="stacked"
                    locale={locale}
                    titleAr={lesson.titleAr}
                    titleEn={lesson.titleEn}
                  />
                </h1>
                <p className="mt-5 text-lg leading-9 text-foreground-subtle">
                  <RichText text={ar ? lesson.summaryAr : lesson.summaryEn} />
                </p>
              </header>

              <TextbookOverview
                objectives={ar ? lesson.objectivesAr : lesson.objectivesEn}
                prerequisites={
                  ar ? lesson.prerequisitesAr : lesson.prerequisitesEn
                }
              />

              {videoId ? (
                <LessonVideo
                  heading={t("videoTitle")}
                  playlistLabel={t("videoPlaylist")}
                  playlistUrl={getCourseVideoPlaylistUrl(course.slug)}
                  releaseAt={videoReleaseAt}
                  scheduledMessage={videoScheduledMessage}
                  title={formatBilingualTitle(
                    lesson.titleAr,
                    lesson.titleEn,
                    locale,
                  )}
                  videoId={videoId}
                  watchLabel={t("watchOnYoutube")}
                />
              ) : null}

              {(() => {
                const interactive = getLessonInteractive(
                  course.slug,
                  lesson.slug,
                );
                return interactive ? (
                  <LessonInteractiveVisual
                    interactive={interactive}
                    key={lesson.slug}
                    locale={locale}
                  />
                ) : null;
              })()}

              <BeginnerDiagramsForLesson
                courseSlug={course.slug}
                lessonSlug={lesson.slug}
                locale={locale}
              />

              <TextbookSections
                locale={locale}
                pitfalls={lesson.pitfalls}
                sections={lesson.sections}
                tables={lesson.tables}
              />

              {(!lesson.sections || lesson.sections.length === 0) &&
                explanations.length > 0 && (
                  <section className="mt-8 rounded-md border border-border bg-surface p-5 sm:p-7">
                    {explanations.map((text, index) => (
                      <div
                        className="grid gap-3 border-b border-border py-4 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[3rem_1fr]"
                        key={`${index}-${text.slice(0, 24)}`}
                      >
                        <span className="grid size-10 place-items-center rounded-md bg-primary-soft font-mono text-xs font-bold text-primary">
                          {index + 1}
                        </span>
                        <p className="leading-9 text-foreground-subtle">
                          <RichText text={text} />
                        </p>
                      </div>
                    ))}
                  </section>
                )}

              <section className="mt-8">
                <h2 className="mb-4 text-xl font-black text-foreground">
                  {t("playground")}
                </h2>
                <CodePlayground
                  autoRunLabel={t("autoRun")}
                  collapseLabel={t("collapseEditor")}
                  consoleEmptyLabel={t("consoleEmpty")}
                  consoleLabel={t("console")}
                  copiedLabel={t("copied")}
                  copyLabel={t("copy")}
                  editorAriaLabel={t("editorAriaLabel")}
                  expandLabel={t("expandEditor")}
                  initialCode={lesson.code}
                  key={lesson.slug}
                  languageLabel={course.languageLabel ?? course.code}
                  linesLabel={t("lines")}
                  locale={locale}
                  mode={playgroundMode}
                  previewLabel={t("preview")}
                  readonlyNotice={t("readonlyNotice")}
                  resetLabel={t("reset")}
                  runLabel={t("run")}
                />
              </section>

              <TextbookPracticeAndSummary
                exercises={exercises}
                glossary={lesson.glossary}
                locale={locale}
                takeaways={ar ? lesson.takeawaysAr : lesson.takeawaysEn}
              />

              <CourseQuiz
                correctLabel={t("correct")}
                explanationLabel={t("explanation")}
                incorrectLabel={t("incorrect")}
                key={lesson.slug}
                locale={locale}
                nextLabel={t("nextQuestion")}
                previousLabel={t("previousQuestion")}
                questionProgressLabel={t("question")}
                quiz={lesson.quiz}
                resetLabel={t("resetQuiz")}
                submitLabel={t("submitAnswers")}
                title={t("quiz")}
              />

              <Unit1MiniProjectForLesson
                courseSlug={course.slug}
                lessonSlug={lesson.slug}
                locale={locale}
              />

              <LessonDifficultyFeedback
                courseSlug={course.slug}
                key={`feedback-${lesson.slug}`}
                lessonSlug={lesson.slug}
                locale={locale}
              />

              <nav
                aria-label={t("lessonNavigation")}
                className="mt-8 grid gap-3 sm:grid-cols-2"
              >
                {previousLesson ? (
                  <Link
                    className="rounded-md border border-border bg-surface p-4 transition-colors hover:border-primary/40"
                    href={`/courses/${course.slug}/${previousLesson.slug}`}
                  >
                    <span className="block text-xs font-bold text-muted">
                      {t("previousLesson")}
                    </span>
                    <span className="mt-1 block font-black text-foreground">
                      <BilingualTitle
                        locale={locale}
                        titleAr={previousLesson.titleAr}
                        titleEn={previousLesson.titleEn}
                      />
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
                {isLastInModule && activeModule ? (
                  <Link
                    className="rounded-md border-2 border-primary bg-primary-soft p-4 text-start transition-colors hover:bg-primary/15"
                    href={`/courses/${course.slug}/module/${activeModule.id}/exam`}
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
                    className="rounded-md border border-border bg-surface p-4 text-start transition-colors hover:border-primary/40"
                    href={`/courses/${course.slug}/${nextLesson.slug}`}
                  >
                    <span className="block text-xs font-bold text-muted">
                      {t("nextLesson")}
                    </span>
                    <span className="mt-1 block font-black text-foreground">
                      <BilingualTitle
                        locale={locale}
                        titleAr={nextLesson.titleAr}
                        titleEn={nextLesson.titleEn}
                      />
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
          </LessonGateGuard>
        </article>
      </div>
    </div>
  );
}
