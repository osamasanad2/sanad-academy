import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { getMiniCourse, miniCourses } from "@/data/mini-courses";
import { BilingualTitle } from "@/components/course/bilingual-title";
import { LessonVideo } from "@/components/course/lesson-video";
import { CourseIntroSummary } from "@/components/course/course-intro-summary";
import {
  getCourseVideoPlaylistUrl,
  getLessonVideoId,
  getLessonVideoReleaseAt,
} from "@/data/lesson-videos";

type MiniCoursePageProps = {
  params: Promise<{ miniCourse: string }>;
};

export function generateStaticParams() {
  return miniCourses.map((course) => ({ miniCourse: course.slug }));
}

export default async function MiniCoursePage({ params }: MiniCoursePageProps) {
  const { miniCourse: slug } = await params;
  const course = getMiniCourse(slug);
  if (!course) notFound();

  const locale = await getLocale();
  const t = await getTranslations("MiniCourses");
  const tRoadmap = await getTranslations("CourseRoadmap");
  const introVideoId = getLessonVideoId(`mini-${course.slug}`, "intro");
  const introReleaseAt = getLessonVideoReleaseAt(
    `mini-${course.slug}`,
    "intro",
  );
  const introScheduledMessage = introReleaseAt
    ? tRoadmap("videoScheduled", {
        date: new Intl.DateTimeFormat(locale, {
          dateStyle: "full",
          timeZone: "Africa/Cairo",
        }).format(new Date(introReleaseAt)),
        time: new Intl.DateTimeFormat(locale, {
          hour: "numeric",
          minute: "2-digit",
          timeZone: "Africa/Cairo",
        }).format(new Date(introReleaseAt)),
      })
    : undefined;
  const introLesson = course.lessons.find((lesson) => lesson.slug === "intro");
  const ar = locale === "ar";

  return (
    <div className="bg-background py-12 sm:py-16">
      <Container>
        <Link
          className="text-sm font-bold text-primary hover:underline"
          href="/courses#mini-courses"
        >
          {t("backToMini")}
        </Link>
        <header className="mt-4 rounded-md border border-border bg-surface p-6 shadow-sm md:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-md bg-primary-soft px-3 py-1.5 text-sm font-bold text-primary">
              {t("title")}
            </span>
            <span className="rounded-md bg-surface-soft px-3 py-1.5 text-sm font-bold text-muted">
              {course.lessons.length} {t("lessons")} · {t("free")}
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-bold leading-snug text-foreground sm:text-4xl">
            <BilingualTitle
              layout="stacked"
              locale={locale}
              titleAr={course.titleAr}
              titleEn={course.titleEn}
            />
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-9 text-foreground-subtle">
            {ar ? course.descriptionAr : course.descriptionEn}
          </p>
          {course.lessons[0] && (
            <Link
              className="mt-6 inline-flex rounded-md bg-primary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-hover"
              href={`/courses/mini/${course.slug}/${course.lessons[0].slug}`}
            >
              {t("startFirst")}
            </Link>
          )}
        </header>

        {introVideoId ? (
          <LessonVideo
            description={ar ? course.descriptionAr : course.descriptionEn}
            heading={tRoadmap("introVideoTitle")}
            playlistLabel={tRoadmap("videoPlaylist")}
            playlistUrl={getCourseVideoPlaylistUrl(`mini-${course.slug}`)}
            releaseAt={introReleaseAt}
            scheduledMessage={introScheduledMessage}
            title={tRoadmap("introVideoTitle")}
            videoId={introVideoId}
            watchLabel={t("watchOnYoutube")}
          />
        ) : (
          <CourseIntroSummary
            description={ar ? course.descriptionAr : course.descriptionEn}
            heading={tRoadmap("introAboutTitle")}
            level={
              introLesson
                ? ar
                  ? (introLesson.levelAr ?? course.titleAr)
                  : (introLesson.levelEn ?? course.titleEn)
                : ar
                  ? course.titleAr
                  : course.titleEn
            }
            levelLabel={tRoadmap("introLevelLabel")}
            outcomes={(
              (ar ? introLesson?.objectivesAr : introLesson?.objectivesEn) ?? []
            ).slice(0, 3)}
            outcomesLabel={tRoadmap("introOutcomesLabel")}
          />
        )}

        <ol className="mt-10 grid gap-4">
          {course.lessons.map((lesson, index) => (
            <li key={lesson.slug}>
              <Link
                className="group grid items-center gap-4 rounded-md border border-border bg-surface p-5 transition-colors hover:border-primary/40 hover:bg-surface-soft sm:grid-cols-[3.25rem_1fr_auto]"
                href={`/courses/mini/${course.slug}/${lesson.slug}`}
              >
                <span className="grid size-12 place-items-center rounded-md bg-primary-soft font-mono text-sm font-bold text-primary">
                  {String(index).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-lg font-black text-foreground">
                    <BilingualTitle
                      locale={locale}
                      titleAr={lesson.titleAr}
                      titleEn={lesson.titleEn}
                    />
                  </span>
                  <span className="mt-1 block text-sm leading-7 text-muted">
                    {ar ? lesson.summaryAr : lesson.summaryEn}
                  </span>
                </span>
                {lesson.levelAr && (
                  <span className="rounded-md bg-surface-soft px-2.5 py-1 text-xs font-bold text-muted">
                    {ar ? lesson.levelAr : lesson.levelEn}
                  </span>
                )}
                {lesson.slug === "intro" && (
                  <span className="rounded-md bg-accent-soft px-2.5 py-1 text-xs font-bold text-foreground">
                    {t("introLesson")}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </div>
  );
}
