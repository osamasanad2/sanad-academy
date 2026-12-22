import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { LessonSidebar } from "@/components/course/lesson-sidebar";
import { ModuleExam } from "@/components/course/module-exam";
import { courseCatalog } from "@/data/course-catalog";
import {
  buildModuleExamQuestions,
  getCourseLessonsSummary,
  getCourseMeta,
  getCourseModules,
} from "@/data/course-modules";

type ModuleExamPageProps = {
  params: Promise<{ course: string; moduleId: string }>;
};

export function generateStaticParams() {
  const allSlugs = ["html", ...courseCatalog.map((course) => course.slug)];
  return allSlugs.flatMap((courseSlug) =>
    getCourseModules(courseSlug).map((mod) => ({
      course: courseSlug,
      moduleId: mod.id,
    })),
  );
}

export default async function ModuleExamPage({ params }: ModuleExamPageProps) {
  const { course: courseSlug, moduleId } = await params;
  const locale = await getLocale();
  const ar = locale === "ar";
  const tRoadmap = await getTranslations("CourseRoadmap");
  const tMod = await getTranslations("CourseModules");

  const meta = getCourseMeta(courseSlug);
  const modules = getCourseModules(courseSlug);
  const moduleIndex = modules.findIndex((mod) => mod.id === moduleId);
  const activeModule = modules[moduleIndex];
  if (!meta || !activeModule) notFound();

  const allLessons = getCourseLessonsSummary(courseSlug);
  const bySlug = new Map(allLessons.map((lesson) => [lesson.slug, lesson]));
  const lessonLinks = allLessons.map((lesson) => ({
    slug: lesson.slug,
    title: ar ? lesson.titleAr : lesson.titleEn,
  }));
  const units = modules.map((mod) => ({
    id: mod.id,
    order: mod.order,
    title: ar ? mod.titleAr : mod.titleEn,
    lessons: mod.lessonSlugs
      .map((slug) => bySlug.get(slug))
      .filter((lesson) => Boolean(lesson))
      .map((lesson) => ({
        slug: lesson!.slug,
        title: ar ? lesson!.titleAr : lesson!.titleEn,
      })),
  }));

  const questions = buildModuleExamQuestions(courseSlug, moduleId, 12);
  const nextModule = modules[moduleIndex + 1];
  const nextFirstLesson = nextModule?.lessonSlugs[0];
  const nextHref = nextFirstLesson
    ? `/courses/${courseSlug}/${nextFirstLesson}`
    : `/courses/${courseSlug}/final-exam`;
  const nextLabel = nextModule ? tMod("continueNext") : tMod("takeFinalExam");
  const reviewSlug = activeModule.lessonSlugs[0];
  const reviewHref = reviewSlug
    ? `/courses/${courseSlug}/${reviewSlug}`
    : `/courses/${courseSlug}`;

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-background">
      <div className="border-b border-border bg-surface">
        <Container className="flex h-14 items-center justify-between gap-4">
          <Link
            className="inline-flex items-center gap-1.5 text-sm font-black text-foreground hover:text-primary"
            href={`/courses/${courseSlug}`}
          >
            <span aria-hidden="true" className="inline-block rtl:rotate-180">
              ←
            </span>
            <span>{tRoadmap("backToRoadmap")}</span>
          </Link>
          <span className="text-xs font-bold text-primary">
            {tMod("moduleExamTitle", { order: activeModule.order })}
          </span>
        </Container>
      </div>

      <div className="lg:flex">
        <LessonSidebar
          activeSlug={`exam-${activeModule.id}`}
          closeLabel={tRoadmap("closeSidebar")}
          courseCode={meta.code}
          courseSlug={meta.slug}
          courseTitle={ar ? meta.titleAr : meta.titleEn}
          lessons={lessonLinks}
          locale={locale}
          modules={modules}
          openLabel={tRoadmap("openSidebar")}
          units={units}
        />
        <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 sm:py-10">
          <ModuleExam
            activeModule={activeModule}
            activeModuleIndex={moduleIndex}
            courseSlug={courseSlug}
            courseTitle={ar ? meta.titleAr : meta.titleEn}
            locale={locale}
            mode="module"
            modules={modules}
            nextHref={nextHref}
            nextLabel={nextLabel}
            questions={questions}
            reviewHref={reviewHref}
          />
        </main>
      </div>
    </div>
  );
}
