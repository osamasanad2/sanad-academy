import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { LessonVideo } from "@/components/course/lesson-video";
import { LessonDifficultyFeedback } from "@/components/course/lesson-difficulty-feedback";
import { getMiniCourse, miniCourses } from "@/data/mini-courses";
import {
  getCourseVideoPlaylistUrl,
  getLessonVideoId,
  getLessonVideoReleaseAt,
} from "@/data/lesson-videos";
import {
  BilingualTitle,
  formatBilingualTitle,
} from "@/components/course/bilingual-title";

type MiniLessonPageProps = {
  params: Promise<{ miniCourse: string; lesson: string }>;
};

export function generateStaticParams() {
  return miniCourses.flatMap((course) =>
    course.lessons.map((lesson) => ({
      miniCourse: course.slug,
      lesson: lesson.slug,
    })),
  );
}

export default async function MiniLessonPage({ params }: MiniLessonPageProps) {
  const { miniCourse: courseSlug, lesson: lessonSlug } = await params;
  const course = getMiniCourse(courseSlug);
  const lessonIndex =
    course?.lessons.findIndex((lesson) => lesson.slug === lessonSlug) ?? -1;
  if (!course || lessonIndex < 0) notFound();
  const lesson = course.lessons[lessonIndex];
  const previous = course.lessons[lessonIndex - 1];
  const next = course.lessons[lessonIndex + 1];

  const locale = await getLocale();
  const t = await getTranslations("MiniCourses");
  const tRoadmap = await getTranslations("CourseRoadmap");
  const ar = locale === "ar";
  // Video slot: filled from lesson-videos.ts ("mini-<slug>" key) once the
  // produced video is uploaded to YouTube.
  const videoId = getLessonVideoId(`mini-${course.slug}`, lesson.slug);
  const videoReleaseAt = getLessonVideoReleaseAt(
    `mini-${course.slug}`,
    lesson.slug,
  );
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

  return (
    <div className="bg-background py-12 sm:py-16">
      <Container>
        <Link
          className="text-sm font-bold text-primary hover:underline"
          href={`/courses/mini/${course.slug}`}
        >
          <BilingualTitle
            locale={locale}
            titleAr={course.titleAr}
            titleEn={course.titleEn}
          />
        </Link>
        <h1 className="mt-3 max-w-3xl text-[1.7rem] font-bold leading-snug text-foreground sm:text-4xl">
          <BilingualTitle
            layout="stacked"
            locale={locale}
            titleAr={lesson.titleAr}
            titleEn={lesson.titleEn}
          />
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-9 text-foreground-subtle">
          {ar ? lesson.summaryAr : lesson.summaryEn}
        </p>
        {lesson.levelAr && (
          <span className="mt-3 inline-block rounded-md bg-primary-soft px-2.5 py-1 text-xs font-bold text-primary">
            {ar ? lesson.levelAr : lesson.levelEn}
          </span>
        )}

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-md border border-border bg-surface p-6">
            <h2 className="text-xl font-black text-foreground">
              {t("objectives")}
            </h2>
            <ul className="mt-4 grid gap-2.5 leading-7 text-foreground-subtle">
              {(ar ? lesson.objectivesAr : lesson.objectivesEn).map((item) => (
                <li className="flex gap-2" key={item}>
                  <span aria-hidden="true" className="font-bold text-primary">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-md border border-border bg-surface p-6">
            <h2 className="text-xl font-black text-foreground">
              {t("keyPoints")}
            </h2>
            <ul className="mt-4 grid gap-2.5 leading-7 text-foreground-subtle">
              {(ar ? lesson.keyPointsAr : lesson.keyPointsEn).map((item) => (
                <li className="flex gap-2" key={item}>
                  <span aria-hidden="true" className="font-bold text-primary">
                    •
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </section>

        {videoId ? (
          <LessonVideo
            heading={t("videoTitle")}
            title={formatBilingualTitle(lesson.titleAr, lesson.titleEn, locale)}
            videoId={videoId}
            playlistLabel={tRoadmap("videoPlaylist")}
            playlistUrl={getCourseVideoPlaylistUrl(`mini-${course.slug}`)}
            releaseAt={videoReleaseAt}
            scheduledMessage={videoScheduledMessage}
            watchLabel={t("watchOnYoutube")}
          />
        ) : (
          <section className="mt-8">
            <h2 className="mb-4 text-xl font-black text-foreground">
              {t("videoTitle")}
            </h2>
            <div className="grid aspect-video w-full place-items-center rounded-md border border-dashed border-border bg-surface p-6 text-center">
              <p className="max-w-md leading-7 text-muted">{t("videoSoon")}</p>
            </div>
          </section>
        )}

        {lesson.body && (
          <section className="mt-10 max-w-3xl">
            <h2 className="text-2xl font-black text-foreground">
              {t("explanation")}
            </h2>
            {(ar ? lesson.body.explanationAr : lesson.body.explanationEn).map(
              (paragraph) => (
                <p
                  className="mt-4 leading-9 text-foreground-subtle"
                  key={paragraph}
                >
                  {paragraph}
                </p>
              ),
            )}
            {lesson.body.prompt && (
              <article className="mt-8 rounded-md border border-primary/30 bg-primary-soft/60 p-6">
                <h3 className="text-xl font-black text-foreground">
                  {ar ? lesson.body.prompt.titleAr : lesson.body.prompt.titleEn}
                </h3>
                <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-md border border-border bg-background p-4 font-mono text-sm leading-7 text-foreground" dir="ltr">
                  {ar ? lesson.body.prompt.textAr : lesson.body.prompt.textEn}
                </pre>
              </article>
            )}
            {lesson.body.sections.map((section) => (
              <article className="mt-8" key={section.headingEn}>
                <h3 className="text-xl font-black text-foreground">
                  {ar ? section.headingAr : section.headingEn}
                </h3>
                {(ar ? section.paragraphsAr : section.paragraphsEn).map(
                  (paragraph) => (
                    <p
                      className="mt-3 leading-9 text-foreground-subtle"
                      key={paragraph}
                    >
                      {paragraph}
                    </p>
                  ),
                )}
                {(ar ? section.stepsAr : section.stepsEn) && (
                  <ol className="mt-4 grid gap-2.5 leading-8 text-foreground-subtle">
                    {(ar ? section.stepsAr : section.stepsEn)?.map(
                      (step, index) => (
                        <li className="flex gap-3" key={step}>
                          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary-soft text-sm font-black text-primary">
                            {index + 1}
                          </span>
                          {step}
                        </li>
                      ),
                    )}
                  </ol>
                )}
                {section.table && (
                  <div className="mt-5 overflow-x-auto rounded-md border border-border">
                    <table className="w-full min-w-[32rem] border-collapse bg-surface text-start text-sm leading-7">
                      <thead>
                        <tr className="bg-primary-soft">
                          {(ar
                            ? section.table.headersAr
                            : section.table.headersEn
                          ).map((header) => (
                            <th
                              className="border-b border-border px-4 py-3 text-start font-black text-foreground"
                              key={header}
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {(ar ? section.table.rowsAr : section.table.rowsEn).map(
                          (row) => (
                            <tr key={row.join("|")}>
                              {row.map((cell) => (
                                <td
                                  className="border-b border-border px-4 py-3 align-top text-foreground-subtle"
                                  key={cell}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ),
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </article>
            ))}
            <article className="mt-10 rounded-md border border-border bg-surface p-6">
              <h3 className="text-xl font-black text-foreground">
                {t("pitfalls")}
              </h3>
              <ul className="mt-4 grid gap-2.5 leading-8 text-foreground-subtle">
                {(ar ? lesson.body.pitfallsAr : lesson.body.pitfallsEn).map(
                  (item) => (
                    <li className="flex gap-2" key={item}>
                      <span
                        aria-hidden="true"
                        className="font-bold text-primary"
                      >
                        •
                      </span>
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </article>
            <article className="mt-5 rounded-md border border-border bg-surface p-6">
              <h3 className="text-xl font-black text-foreground">
                {t("takeaways")}
              </h3>
              <ul className="mt-4 grid gap-2.5 leading-8 text-foreground-subtle">
                {(ar ? lesson.body.takeawaysAr : lesson.body.takeawaysEn).map(
                  (item) => (
                    <li className="flex gap-2" key={item}>
                      <span
                        aria-hidden="true"
                        className="font-bold text-primary"
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </article>
          </section>
        )}

        <section className="mt-5 rounded-md border border-primary/15 bg-primary-soft p-6">
          <h2 className="text-xl font-black text-foreground">
            {t("exercise")}
          </h2>
          <p className="mt-3 leading-8 text-foreground-subtle">
            {ar ? lesson.exerciseAr : lesson.exerciseEn}
          </p>
        </section>

        <LessonDifficultyFeedback
          courseSlug={`mini-${course.slug}`}
          key={`feedback-${lesson.slug}`}
          lessonSlug={lesson.slug}
          locale={locale}
        />

        <nav className="mt-10 flex flex-wrap justify-between gap-3">
          {previous ? (
            <Link
              className="rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-bold text-foreground hover:border-primary/40"
              href={`/courses/mini/${course.slug}/${previous.slug}`}
            >
              {t("previousLesson")}:{" "}
              <BilingualTitle
                locale={locale}
                titleAr={previous.titleAr}
                titleEn={previous.titleEn}
              />
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              className="rounded-md bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-hover"
              href={`/courses/mini/${course.slug}/${next.slug}`}
            >
              {t("nextLesson")}:{" "}
              <BilingualTitle
                locale={locale}
                titleAr={next.titleAr}
                titleEn={next.titleEn}
              />
            </Link>
          )}
        </nav>
      </Container>
    </div>
  );
}
