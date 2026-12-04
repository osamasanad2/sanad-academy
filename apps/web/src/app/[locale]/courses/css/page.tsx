import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { courseCatalog } from "@/data/course-catalog";

export default async function CssRoadmapPage() {
  const locale = await getLocale();
  const ar = locale === "ar";
  const t = await getTranslations("CourseRoadmap");
  const course = courseCatalog.find((item) => item.slug === "css");

  if (!course) return null;

  const stages = ar ? course.roadmapAr : course.roadmapEn;

  return (
    <div className="bg-background py-10 sm:py-14">
      <Container>
        <header className="relative overflow-hidden rounded-md border border-border bg-surface p-6 shadow-sm md:p-10">
          <div className="absolute -start-20 -top-28 size-72 rounded-full bg-primary-soft blur-3xl" />
          <div className="relative max-w-3xl">
            <p className="text-sm font-bold text-primary">
              CSS · {course.levelAr}
            </p>
            <h1 className="mt-3 text-4xl font-black text-foreground sm:text-5xl">
              {ar
                ? "تعلم CSS من الصفر للاحتراف"
                : "Learn CSS from zero to professional"}
            </h1>
            <p className="mt-5 text-lg leading-9 text-foreground-subtle">
              {ar
                ? "مسار شامل يشرح لغة CSS حسب مواصفاتها الرسمية، من القواعد والمحددات إلى Box Model وFlex وGrid والتجاوب والحركة والمتغيرات وأفضل ممارسات الأداء والإتاحة."
                : "A complete CSS track covering rules and selectors, box model, Flex and Grid, responsive design, animation, custom properties, performance, and accessibility."}
            </p>
            <Link
              className="mt-7 inline-flex rounded-md bg-primary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-hover"
              href={`/courses/css/${course.lessons[0].slug}`}
            >
              {ar ? "ابدأ أول درس" : "Start first lesson"}
            </Link>
          </div>
        </header>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [ar ? "الوحدات" : "Units", String(stages.length)],
            [ar ? "الدروس" : "Lessons", String(course.lessons.length)],
            [ar ? "المختبرات" : "Playgrounds", String(course.lessons.length)],
            [
              ar ? "اختبارات الفهم" : "Knowledge checks",
              String(course.lessons.length),
            ],
          ].map(([label, value]) => (
            <article
              className="rounded-md border border-border bg-surface p-5"
              key={label}
            >
              <p className="text-sm text-muted">{label}</p>
              <p className="mt-2 text-2xl font-black text-foreground" dir="ltr">
                {value}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-10">
          <p className="text-sm font-bold text-primary">{t("roadmap")}</p>
          <h2 className="mt-2 text-3xl font-black text-foreground">
            {ar ? "رودماب لغة CSS" : "CSS learning roadmap"}
          </h2>
          <div
            className="mt-6 overflow-x-auto rounded-md border border-border bg-surface p-5"
            dir="ltr"
          >
            <ol className="grid min-w-[62rem] grid-cols-5 items-start gap-4">
              {stages.map((stage, stageIndex) => {
                const start = Math.floor(
                  (stageIndex * course.lessons.length) / stages.length,
                );
                const end = Math.floor(
                  ((stageIndex + 1) * course.lessons.length) / stages.length,
                );
                return (
                  <li className="relative" key={stage}>
                    {stageIndex < stages.length - 1 && (
                      <span
                        className="absolute left-full top-6 z-10 h-px w-4 bg-primary/50"
                        aria-hidden="true"
                      />
                    )}
                    <div
                      className="min-h-24 rounded-md border-2 border-primary/30 bg-primary-soft p-4"
                      dir={ar ? "rtl" : "ltr"}
                    >
                      <span className="font-mono text-xs font-bold text-primary">
                        0{stageIndex + 1}
                      </span>
                      <h3 className="mt-2 text-sm font-black leading-6 text-foreground">
                        {stage}
                      </h3>
                    </div>
                    <div className="mt-3 grid gap-2">
                      {course.lessons.slice(start, end).map((lesson) => (
                        <Link
                          className="rounded-md border border-border bg-background px-3 py-2.5 text-xs font-bold leading-5 text-foreground-subtle hover:border-primary/40 hover:text-primary"
                          href={`/courses/css/${lesson.slug}`}
                          key={lesson.slug}
                          dir={ar ? "rtl" : "ltr"}
                        >
                          {ar ? lesson.titleAr : lesson.titleEn}
                        </Link>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="mt-10">
          <p className="text-sm font-bold text-primary">
            {ar ? "الوحدات والدروس" : "Units and lessons"}
          </p>
          <ol className="mt-5 grid gap-3 md:grid-cols-2">
            {course.lessons.map((lesson, index) => (
              <li key={lesson.slug}>
                <Link
                  className="grid min-h-28 grid-cols-[3rem_1fr] gap-4 rounded-md border border-border bg-surface p-4 hover:border-primary/40"
                  href={`/courses/css/${lesson.slug}`}
                >
                  <span className="grid size-11 place-items-center rounded-md bg-primary-soft font-mono text-xs font-bold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-black text-foreground">
                      {ar ? lesson.titleAr : lesson.titleEn}
                    </span>
                    <span className="mt-1 block text-xs leading-6 text-muted">
                      {ar ? lesson.summaryAr : lesson.summaryEn}
                    </span>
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
