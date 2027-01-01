import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { ModuleRoadmap } from "@/components/course/module-roadmap";
import { BilingualTitle } from "@/components/course/bilingual-title";
import { LessonVideo } from "@/components/course/lesson-video";
import { CourseIntroSummary } from "@/components/course/course-intro-summary";
import { CapstoneSection } from "@/components/course/capstone-section";
import { CourseVersionCard } from "@/components/course/course-version-card";
import { courseCatalog } from "@/data/course-catalog";
import {
  getCourseVideoPlaylistUrl,
  getLessonVideoId,
  getLessonVideoReleaseAt,
} from "@/data/lesson-videos";
import {
  getCourseLessonsSummary,
  getCourseModules,
} from "@/data/course-modules";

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
  const introVideoId = getLessonVideoId(course.slug, "intro");
  const introReleaseAt = getLessonVideoReleaseAt(course.slug, "intro");
  const introScheduledMessage = introReleaseAt
    ? t("videoScheduled", {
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
  const modules = getCourseModules(course.slug);
  const lessonsSummary = getCourseLessonsSummary(course.slug);
  const totalHours = Math.round(
    course.lessons.reduce(
      (sum, lesson) => sum + (Number.parseInt(lesson.duration, 10) || 0),
      0,
    ) / 60,
  );

  return (
    <div className="bg-background py-12 sm:py-16">
      <Container>
        <header className="rounded-md border border-border bg-surface p-6 shadow-sm md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-primary"><bdi dir="ltr">{course.code}</bdi></p>
              <h1 className="mt-3 text-3xl font-bold leading-snug text-foreground sm:text-4xl">
                <BilingualTitle
                  layout="stacked"
                  locale={locale}
                  titleAr={course.titleAr}
                  titleEn={course.titleEn}
                />
              </h1>
            </div>
            <span className="rounded-md bg-primary-soft px-3 py-2 text-sm font-bold text-primary">
              {ar ? course.levelAr : course.levelEn}
            </span>
          </div>
          <p className="mt-5 max-w-3xl text-lg leading-9 text-foreground-subtle">
            {ar ? course.descriptionAr : course.descriptionEn}
          </p>
          <CourseVersionCard
            languageLabel={course.languageLabel}
            locale={locale}
            slug={course.slug}
          />
          {course.lessons[0] && (
            <Link
              className="mt-6 inline-flex rounded-md bg-primary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-hover"
              href={`/courses/${course.slug}/${course.lessons[0].slug}`}
            >
              {ar ? "ابدأ أول درس" : "Start first lesson"}
            </Link>
          )}
        </header>

        {introVideoId ? (
          <LessonVideo
            description={ar ? course.descriptionAr : course.descriptionEn}
            heading={t("introVideoTitle")}
            playlistLabel={t("videoPlaylist")}
            playlistUrl={getCourseVideoPlaylistUrl(course.slug)}
            releaseAt={introReleaseAt}
            scheduledMessage={introScheduledMessage}
            title={t("introVideoTitle")}
            videoId={introVideoId}
            watchLabel={t("watchOnYoutube")}
          />
        ) : (
          <CourseIntroSummary
            description={ar ? course.descriptionAr : course.descriptionEn}
            heading={t("introAboutTitle")}
            level={ar ? course.levelAr : course.levelEn}
            levelLabel={t("introLevelLabel")}
            outcomes={(ar ? course.roadmapAr : course.roadmapEn).slice(0, 3)}
            outcomesLabel={t("introOutcomesLabel")}
          />
        )}

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            [ar ? "الوحدات (Modules)" : "Modules", String(modules.length)],
            [
              ar ? "الدروس (Lessons)" : "Lessons",
              String(course.lessons.length),
            ],
            [
              ar ? "اختبارات الوحدات (Module exams)" : "Module exams",
              String(modules.length),
            ],
            [
              ar ? "المدة الكلية التقريبية" : "Approx. total duration",
              ar ? `~${totalHours} ساعة` : `~${totalHours} hours`,
            ],
            [ar ? "درجة النجاح (Pass score)" : "Pass score", "60%"],
          ].map(([label, value]) => (
            <article
              className="rounded-md border border-border bg-surface p-5"
              key={label}
            >
              <p className="text-sm text-muted">{label}</p>
              <p className="mt-2 text-2xl font-black text-foreground">
                <bdi>{value}</bdi>
              </p>
            </article>
          ))}
        </section>

        <section className="mt-10">
          <div className="mb-2">
            <p className="text-sm font-bold text-primary">{t("roadmap")}</p>
            <h2 className="mt-2 text-3xl font-black text-foreground">
              {t("roadmapTitle")}
            </h2>
          </div>
          <ModuleRoadmap
            courseSlug={course.slug}
            lessons={lessonsSummary.map((l) => ({
              slug: l.slug,
              titleAr: l.titleAr,
              titleEn: l.titleEn,
              duration: l.duration,
            }))}
            locale={locale}
            modules={modules}
          />
        </section>

        <CapstoneSection courseSlug={course.slug} locale={locale} />
      </Container>
    </div>
  );
}
