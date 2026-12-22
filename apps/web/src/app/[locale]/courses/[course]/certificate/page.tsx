import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { CourseCertificate } from "@/components/course/course-certificate";
import { courseCatalog } from "@/data/course-catalog";
import {
  getCourseLessonsSummary,
  getCourseMeta,
  getCourseModules,
} from "@/data/course-modules";

type CertificatePageProps = {
  params: Promise<{ course: string }>;
};

export function generateStaticParams() {
  const allSlugs = ["html", ...courseCatalog.map((course) => course.slug)];
  return allSlugs.map((course) => ({ course }));
}

export default async function CertificatePage({
  params,
}: CertificatePageProps) {
  const { course: courseSlug } = await params;
  const locale = await getLocale();
  const ar = locale === "ar";
  const tRoadmap = await getTranslations("CourseRoadmap");

  const meta = getCourseMeta(courseSlug);
  const modules = getCourseModules(courseSlug);
  const lessons = getCourseLessonsSummary(courseSlug);
  if (!meta || modules.length === 0) notFound();

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-background py-10 sm:py-14">
      <Container>
        <div className="mb-6 print:hidden">
          <Link
            className="inline-flex items-center gap-1.5 text-sm font-black text-foreground hover:text-primary"
            href={`/courses/${courseSlug}`}
          >
            <span aria-hidden="true" className="inline-block rtl:rotate-180">
              ←
            </span>
            <span>{tRoadmap("backToRoadmap")}</span>
          </Link>
        </div>

        <CourseCertificate
          courseCode={meta.code}
          courseSlug={meta.slug}
          courseTitle={ar ? meta.titleAr : meta.titleEn}
          locale={locale}
          totalLessons={lessons.length}
          totalModules={modules.length}
        />
      </Container>
    </div>
  );
}
