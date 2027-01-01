import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { courseCatalog } from "@/data/course-catalog";
import {
  courseCatalogMap,
  type CourseMapStatus,
} from "@/data/course-catalog-map";
import { beginnerGateways, courseLevels } from "@/data/course-levels";
import { MiniCoursesSection } from "@/components/course/mini-courses-section";
import { BilingualTitle } from "@/components/course/bilingual-title";
import {
  CoursesCatalogBrowser,
  type CatalogBrowserDomain,
} from "@/components/course/courses-catalog-browser";

export default async function CoursesPage() {
  const locale = await getLocale();
  const t = await getTranslations("Courses");
  // New gateway/filter strings exist in Arabic and English only (the build
  // is moving to ar+en); other locales read them in English, like course
  // content, instead of breaking on missing keys.
  const tNew =
    locale === "ar" || locale === "en"
      ? t
      : await getTranslations({ locale: "en", namespace: "Courses" });
  const ar = locale === "ar";
  const courseDetails = new Map(
    courseCatalog.map((course) => [course.slug, course]),
  );
  const mapCourses = new Map(
    courseCatalogMap.flatMap((domain) =>
      domain.courses.map((course) => [course.slug, course] as const),
    ),
  );
  const statusLabel: Record<CourseMapStatus, string> = {
    available: t("available"),
    inProgress: t("inProgress"),
    planned: t("planned"),
  };

  const domains: CatalogBrowserDomain[] = courseCatalogMap.map((domain) => ({
    slug: domain.slug,
    titleAr: domain.titleAr,
    titleEn: domain.titleEn,
    description: ar ? domain.descriptionAr : domain.descriptionEn,
    courses: domain.courses.map((course) => {
      const detail = courseDetails.get(course.slug);
      const info = courseLevels[course.slug];
      return {
        slug: course.slug,
        code: course.code,
        titleAr: course.titleAr,
        titleEn: course.titleEn,
        status: course.status,
        statusLabel: statusLabel[course.status],
        description:
          course.slug === "html"
            ? t("htmlDescription")
            : detail
              ? ar
                ? detail.descriptionAr
                : detail.descriptionEn
              : undefined,
        href: course.href,
        level: info?.level ?? "specialty-beginner",
        prerequisites: (info?.prerequisiteSlugs ?? []).flatMap((slug) => {
          const prerequisite = mapCourses.get(slug);
          return prerequisite
            ? [
                {
                  slug: prerequisite.slug,
                  titleAr: prerequisite.titleAr,
                  titleEn: prerequisite.titleEn,
                  href: prerequisite.href,
                },
              ]
            : [];
        }),
        prerequisiteNote: info?.prerequisiteNote
          ? ar
            ? info.prerequisiteNote.ar
            : info.prerequisiteNote.en
          : undefined,
        pathSlug: info?.pathSlug ?? domain.slug,
      };
    }),
  }));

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

          <section
            aria-labelledby="beginner-gateways-title"
            className="mt-8 rounded-md border-2 border-primary bg-surface-soft p-5 sm:p-6"
          >
            <h2
              className="text-2xl font-black text-foreground"
              id="beginner-gateways-title"
            >
              {tNew("gatewayTitle")}
            </h2>
            <p className="mt-2 max-w-3xl leading-7 text-foreground-subtle">
              {tNew("gatewayDescription")}
            </p>
            <p className="mt-3 leading-7 text-foreground-subtle">
              {tNew("gatewayDayZeroNote")}{" "}
              <Link
                className="font-black text-primary underline-offset-4 hover:underline"
                href="/courses/day-zero"
              >
                {tNew("gatewayDayZeroLink")}
              </Link>
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {beginnerGateways.map((gateway) => {
                const firstCourse = mapCourses.get(gateway.firstCourseSlug);
                return (
                  <article
                    className="flex flex-col rounded-md border border-border bg-surface p-4"
                    key={gateway.slug}
                  >
                    <h3 className="text-lg font-black text-foreground">
                      {ar ? gateway.title.ar : gateway.title.en}
                    </h3>
                    <p className="mb-4 mt-2 text-sm leading-7 text-muted">
                      {ar ? gateway.description.ar : gateway.description.en}
                    </p>
                    {firstCourse?.href && (
                      <Link
                        className="mt-auto inline-flex self-start rounded-md bg-primary px-3 py-2 text-sm font-bold text-white hover:bg-primary-hover"
                        href={firstCourse.href}
                      >
                        {tNew("gatewayFirstCourse")}{" "}
                        <BilingualTitle
                          locale={locale}
                          titleAr={firstCourse.titleAr}
                          titleEn={firstCourse.titleEn}
                        />
                      </Link>
                    )}
                    <Link
                      className="mt-3 inline-flex self-start text-sm font-bold text-primary underline-offset-4 hover:underline"
                      href={`/paths#path-${gateway.pathSlug}`}
                    >
                      {tNew("gatewayPath")}
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>

          <div className="mt-8">
            <CoursesCatalogBrowser
              domains={domains}
              labels={{
                filterLabel: tNew("filterLabel"),
                filterAll: tNew("filterAll"),
                searchLabel: tNew("searchLabel"),
                searchPlaceholder: tNew("searchPlaceholder"),
                resultsCount: String(tNew.raw("resultsCount")),
                noResults: tNew("noResults"),
                clearFilters: tNew("clearFilters"),
                openRoadmap: t("openRoadmap"),
                requiresBadge: tNew("requiresBadge"),
                prerequisitesLabel: tNew("prerequisitesLabel"),
                preferredAfterLabel: tNew("preferredAfterLabel"),
                prerequisitesPathLink: tNew("prerequisitesPathLink"),
                levels: {
                  "absolute-zero": {
                    label: tNew("levelAbsoluteZero"),
                    hint: tNew("levelAbsoluteZeroHint"),
                  },
                  "programming-beginner": {
                    label: tNew("levelProgrammingBeginner"),
                    hint: tNew("levelProgrammingBeginnerHint"),
                  },
                  "specialty-beginner": {
                    label: tNew("levelSpecialtyBeginner"),
                    hint: tNew("levelSpecialtyBeginnerHint"),
                  },
                },
              }}
              locale={locale}
            />
          </div>
        </section>
      </Container>
      <MiniCoursesSection />
    </div>
  );
}
