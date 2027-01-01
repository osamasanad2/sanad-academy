import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";
import {
  DashboardClient,
  type DashboardCourseSummary,
} from "@/components/dashboard/dashboard-client";
import { courseCatalog } from "@/data/course-catalog";
import { getCourseLessonsSummary } from "@/data/course-modules";

export default async function DashboardPage() {
  const locale = await getLocale();
  const t = await getTranslations("Dashboard");

  const courses: DashboardCourseSummary[] = courseCatalog
    .map((meta) => ({
      slug: meta.slug,
      code: meta.code,
      titleAr: meta.titleAr,
      titleEn: meta.titleEn,
      lessonSlugs: getCourseLessonsSummary(meta.slug).map(
        (lesson) => lesson.slug,
      ),
    }))
    .filter((course) => course.lessonSlugs.length > 0);

  return (
    <div className="bg-background py-10 sm:py-14">
      <Container>
        <header className="rounded-md border border-border bg-surface p-6 sm:p-8">
          <p className="text-sm font-bold text-primary">
            {t("welcomeEyebrow")}
          </p>
          <h1 className="mt-2 text-3xl font-black text-foreground sm:text-4xl">
            {t("myCourses")}
          </h1>
        </header>

        <DashboardClient courses={courses} locale={locale} />
      </Container>
    </div>
  );
}
