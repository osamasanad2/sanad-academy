import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { courseCatalog } from "@/data/course-catalog";
import {
  courseCatalogMap,
  type CourseMapStatus,
} from "@/data/course-catalog-map";
import { MiniCoursesSection } from "@/components/course/mini-courses-section";
import { BilingualTitle } from "@/components/course/bilingual-title";

export default async function CoursesPage() {
  const locale = await getLocale();
  const t = await getTranslations("Courses");
  const ar = locale === "ar";
  const courseDetails = new Map(
    courseCatalog.map((course) => [course.slug, course]),
  );
  const statusLabel: Record<CourseMapStatus, string> = {
    available: t("available"),
    inProgress: t("inProgress"),
    planned: t("planned"),
  };
  const statusStyle: Record<CourseMapStatus, string> = {
    available: "bg-success-soft text-success",
    inProgress: "bg-accent-soft text-foreground",
    planned: "bg-surface-strong text-muted",
  };

  return (
    <div className="bg-background">
      <Container className="py-12 sm:py-16">
        <section className="mb-10" id="course-catalog">
          <p className="text-sm font-bold text-primary">
            {t("catalogEyebrow")}
          </p>
          <h1 className="mt-3 text-3xl font-black text-foreground sm:text-4xl">
            {t("catalogTitle")}
          </h1>
          <p className="mt-3 max-w-3xl leading-7 text-muted">
            {t("catalogDescription")}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              className="inline-flex rounded-md border border-primary px-3 py-2 text-sm font-bold text-primary hover:bg-primary-soft"
              href="/paths"
            >
              {ar
                ? "المسارات الموجهة من الصفر إلى الاحتراف ←"
                : "Guided paths from zero to professional →"}
            </Link>
            <a
              className="inline-flex rounded-md border border-primary px-3 py-2 text-sm font-bold text-primary hover:bg-primary-soft"
              href="#mini-courses"
            >
              {t("intensiveQuickLink")}
            </a>
          </div>
          <div className="mt-6 space-y-8">
            {courseCatalogMap.map((domain) => (
              <section
                aria-labelledby={`domain-${domain.slug}`}
                className="scroll-mt-28 rounded-md border border-border bg-surface p-5 sm:p-6"
                id={domain.slug}
                key={domain.slug}
              >
                <header className="mb-5">
                  <h2
                    className="text-xl font-black text-foreground sm:text-2xl"
                    id={`domain-${domain.slug}`}
                  >
                    <BilingualTitle
                      locale={locale}
                      titleAr={domain.titleAr}
                      titleEn={domain.titleEn}
                    />
                  </h2>
                  <p className="mt-2 leading-7 text-foreground-subtle">
                    {ar ? domain.descriptionAr : domain.descriptionEn}
                  </p>
                </header>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {domain.courses.map((course) => {
                    const detail = courseDetails.get(course.slug);
                    const description =
                      course.slug === "html"
                        ? t("htmlDescription")
                        : detail
                          ? ar
                            ? detail.descriptionAr
                            : detail.descriptionEn
                          : undefined;

                    return (
                      <article
                        className="flex flex-col rounded-md border border-border bg-background p-4"
                        key={course.slug}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="rounded-md bg-surface-strong px-2.5 py-1 font-mono text-xs font-bold text-foreground-subtle">
                            <bdi dir="ltr">{course.code}</bdi>
                          </span>
                          <span
                            className={`rounded-md px-2.5 py-1 text-xs font-bold ${statusStyle[course.status]}`}
                          >
                            {statusLabel[course.status]}
                          </span>
                        </div>
                        <h3 className="mt-4 text-lg font-black text-foreground">
                          <BilingualTitle
                            locale={locale}
                            titleAr={course.titleAr}
                            titleEn={course.titleEn}
                          />
                        </h3>
                        {description && (
                          <p className="mb-4 mt-2 line-clamp-2 overflow-hidden text-sm leading-7 text-muted">
                            {description}
                          </p>
                        )}
                        {course.href && (
                          <Link
                            className="mt-auto inline-flex self-start rounded-md border border-primary px-3 py-2 text-sm font-bold text-primary hover:bg-primary-soft"
                            href={course.href}
                          >
                            {t("openRoadmap")}
                          </Link>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </section>
      </Container>
      <MiniCoursesSection />
    </div>
  );
}
