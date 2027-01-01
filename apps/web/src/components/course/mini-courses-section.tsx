import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { miniCourses } from "@/data/mini-courses";
import { beginnerLevelLabels, courseLevels } from "@/data/course-levels";
import { BilingualTitle } from "@/components/course/bilingual-title";

// Intensive programs: shown on the homepage and as the last section of the
// courses page (after the full catalog), reachable via a quick anchor link.
export async function MiniCoursesSection() {
  const locale = await getLocale();
  const t = await getTranslations("MiniCourses");
  const ar = locale === "ar";

  return (
    <section
      className="scroll-mt-24 border-b border-border bg-surface py-14"
      id="mini-courses"
    >
      <Container>
        <p className="text-sm font-bold text-primary">{t("eyebrow")}</p>
        <h2 className="mt-2 text-3xl font-black text-foreground sm:text-4xl">
          {t("title")}
        </h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted">
          {t("description")}
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {miniCourses.map((course) => (
            <article
              className="flex flex-col rounded-md border border-border bg-background p-5"
              key={course.slug}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex flex-wrap gap-2">
                  <span className="rounded-md bg-primary-soft px-2.5 py-1 text-xs font-bold text-primary">
                    {t("free")}
                  </span>
                  {courseLevels[course.slug] && (
                    <span className="rounded-md bg-success-soft px-2.5 py-1 text-xs font-bold text-success">
                      {ar
                        ? beginnerLevelLabels[courseLevels[course.slug].level]
                            .ar
                        : beginnerLevelLabels[courseLevels[course.slug].level]
                            .en}
                    </span>
                  )}
                </span>
                <span className="text-sm font-semibold text-muted">
                  {course.lessons.length} {t("lessons")}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-black text-foreground">
                <BilingualTitle
                  locale={locale}
                  titleAr={course.titleAr}
                  titleEn={course.titleEn}
                />
              </h3>
              <p className="mb-4 mt-2 line-clamp-2 overflow-hidden text-sm leading-7 text-muted">
                {ar ? course.descriptionAr : course.descriptionEn}
              </p>
              <Link
                className="mt-auto inline-flex self-start rounded-md border border-primary px-3 py-2 text-sm font-bold text-primary hover:bg-primary-soft"
                href={`/courses/mini/${course.slug}`}
              >
                {t("openCourse")}
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
