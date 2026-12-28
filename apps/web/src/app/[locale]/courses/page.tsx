import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { htmlLessons } from "@/data/html-course";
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
      <MiniCoursesSection />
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
                        className="rounded-md border border-border bg-background p-4"
                        key={course.slug}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="rounded-md bg-surface-strong px-2.5 py-1 font-mono text-xs font-bold text-foreground-subtle">
                            {course.code}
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
                          <p className="mt-2 text-sm leading-7 text-muted">
                            {description}
                          </p>
                        )}
                        {course.href && (
                          <Link
                            className="mt-4 inline-flex rounded-md border border-primary px-3 py-2 text-sm font-bold text-primary hover:bg-primary-soft"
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

        <header className="grid gap-8 rounded-md border border-border bg-surface p-6 shadow-sm md:grid-cols-[1fr_18rem] md:p-10">
          <div>
            <p className="text-sm font-bold text-primary">{t("eyebrow")}</p>
            <h2 className="mt-3 text-4xl font-black text-foreground sm:text-5xl">
              {t("htmlTitle")}
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-9 text-foreground-subtle">
              {t("htmlDescription")}
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <span className="rounded-md bg-primary-soft px-3 py-2 font-bold text-primary">
                {t("beginner")}
              </span>
              <span className="rounded-md bg-surface-soft px-3 py-2 text-muted">
                {htmlLessons.length} {t("lessons")}
              </span>
              <span className="rounded-md bg-surface-soft px-3 py-2 text-muted">
                {t("mdnSource")}
              </span>
            </div>
          </div>
          <aside className="rounded-md border border-primary/15 bg-primary-soft p-5">
            <p className="text-sm font-bold text-primary">{t("progress")}</p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface">
              <div className="h-full w-[8%] rounded-full bg-primary" />
            </div>
            <p className="mt-3 text-sm leading-7 text-foreground-subtle">
              {t("progressHint")}
            </p>
          </aside>
        </header>

        <section className="mt-10">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-primary">
                {t("curriculum")}
              </p>
              <h2 className="mt-2 text-3xl font-black text-foreground">
                {t("lessonList")}
              </h2>
            </div>
          </div>
          <ol className="grid gap-4">
            {htmlLessons.map((lesson, index) => (
              <li key={lesson.slug}>
                <Link
                  className="group grid items-center gap-4 rounded-md border border-border bg-surface p-5 transition-colors hover:border-primary/40 hover:bg-surface-soft sm:grid-cols-[3.25rem_1fr_auto]"
                  href={`/courses/html/${lesson.slug}`}
                >
                  <span className="grid size-12 place-items-center rounded-md bg-primary-soft font-mono text-sm font-bold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-lg font-black text-foreground">
                      <BilingualTitle
                        locale={locale}
                        titleAr={lesson.title.ar}
                        titleEn={lesson.title.en}
                      />
                    </span>
                    <span className="mt-1 block text-sm leading-7 text-muted">
                      {ar ? lesson.description.ar : lesson.description.en}
                    </span>
                  </span>
                  <span className="text-sm font-semibold text-muted" dir="ltr">
                    {lesson.duration}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </Container>
    </div>
  );
}
