import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { htmlLessons } from "@/data/html-course";

export default async function HtmlRoadmapPage() {
  const locale = await getLocale();
  const ar = locale === "ar";
  const t = await getTranslations("Courses");

  const stages = ar
    ? [
        "أساسيات اللغة",
        "البنية والنص",
        "القوائم والروابط",
        "الوسائط والجداول",
        "النماذج والإتاحة",
      ]
    : [
        "Language basics",
        "Structure and text",
        "Lists and links",
        "Media and tables",
        "Forms and accessibility",
      ];

  return (
    <div className="bg-background py-12 sm:py-16">
      <Container>
        <header className="relative overflow-hidden rounded-md border border-border bg-surface p-6 shadow-sm md:p-10">
          <div className="absolute -start-16 -top-24 size-64 rounded-full bg-primary-soft blur-3xl" />
          <div className="relative max-w-3xl">
            <p className="text-sm font-bold text-primary">
              HTML · {t("beginner")}
            </p>
            <h1 className="mt-3 text-4xl font-black text-foreground sm:text-5xl">
              {ar
                ? "لغة HTML من الصفر إلى الاحتراف"
                : "HTML from zero to professional"}
            </h1>
            <p className="mt-5 text-lg leading-9 text-foreground-subtle">
              {ar
                ? "رحلة شاملة تبدأ بتاريخ اللغة ومفهوم HyperText وتتدرج إلى Semantic HTML والنماذج والجداول والإتاحة وبناء صفحات ويب منظمة."
                : "A complete track from the history of HTML and HyperText through semantic structure, forms, tables, accessibility, and maintainable web pages."}
            </p>
            <Link
              className="mt-7 inline-flex rounded-md bg-primary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary-hover"
              href={`/courses/html/${htmlLessons[0].slug}`}
            >
              {ar ? "ابدأ أول درس" : "Start first lesson"}
            </Link>
          </div>
        </header>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [ar ? "الوحدات" : "Units", "5"],
            [ar ? "الدروس" : "Lessons", String(htmlLessons.length)],
            [ar ? "المشاريع" : "Projects", "5"],
            [ar ? "درجات الاختبار" : "Assessment", "40%"],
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

        <section className="mt-10 grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
          <article className="rounded-md border border-border bg-surface p-6">
            <p className="text-sm font-bold text-primary">
              {ar ? "نشأة اللغة" : "Origins"}
            </p>
            <h2 className="mt-2 text-2xl font-black text-foreground">
              {ar ? "من CERN إلى HTML5" : "From CERN to HTML5"}
            </h2>
            <p className="mt-4 leading-8 text-foreground-subtle">
              {ar
                ? "بدأ HTML من فكرة Tim Berners-Lee في CERN لتوصيل الوثائق العلمية بروابط HyperText. تطور من ترميز بدائي إلى HTML 2.0 وHTML 4 وXHTML، ثم اتحدت المواصفات الحديثة حول HTML5 ودعم العناصر الدلالية وMedia وAPIs."
                : "HTML grew from Tim Berners-Lee's CERN work linking scientific documents with HyperText. It evolved through early HTML, HTML 2.0, HTML 4, XHTML, and HTML5."}
            </p>
          </article>
          <article className="rounded-md border border-border bg-surface p-6">
            <p className="text-sm font-bold text-primary">
              {ar ? "ما الذي ستتقنه؟" : "What you will master"}
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {(ar
                ? [
                    "التوثيق الدلالي",
                    "النماذج والإتاحة",
                    "الصور والفيديو والجداول",
                    "بناء مشروع كامل",
                  ]
                : [
                    "Semantic markup",
                    "Forms and accessibility",
                    "Media and tables",
                    "A complete project",
                  ]
              ).map((item) => (
                <span
                  className="rounded-md bg-primary-soft px-3 py-2.5 text-sm font-bold text-primary"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        </section>

        <section className="mt-10">
          <p className="text-sm font-bold text-primary">{t("roadmap")}</p>
          <h2 className="mt-2 text-3xl font-black text-foreground">
            {ar ? "رودماب مسار HTML" : "HTML learning roadmap"}
          </h2>
          <div
            className="mt-6 overflow-x-auto rounded-md border border-border bg-surface p-5"
            dir="ltr"
          >
            <ol className="grid min-w-[50rem] grid-cols-5 items-start gap-4">
              {stages.map((stage, stageIndex) => {
                const start = Math.floor(
                  (stageIndex * htmlLessons.length) / stages.length,
                );
                const end = Math.floor(
                  ((stageIndex + 1) * htmlLessons.length) / stages.length,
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
                      {htmlLessons.slice(start, end).map((lesson) => (
                        <Link
                          className="rounded-md border border-border bg-background px-3 py-2.5 text-xs font-bold leading-5 text-foreground-subtle hover:border-primary/40 hover:text-primary"
                          href={`/courses/html/${lesson.slug}`}
                          key={lesson.slug}
                          dir={ar ? "rtl" : "ltr"}
                        >
                          {ar ? lesson.title.ar : lesson.title.en}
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
          <p className="text-sm font-bold text-primary">{t("lessonList")}</p>
          <ol className="mt-5 grid gap-3 md:grid-cols-2">
            {htmlLessons.map((lesson, index) => (
              <li key={lesson.slug}>
                <Link
                  className="grid min-h-28 grid-cols-[3rem_1fr] gap-4 rounded-md border border-border bg-surface p-4 hover:border-primary/40"
                  href={`/courses/html/${lesson.slug}`}
                >
                  <span className="grid size-11 place-items-center rounded-md bg-primary-soft font-mono text-xs font-bold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-black text-foreground">
                      {ar ? lesson.title.ar : lesson.title.en}
                    </span>
                    <span className="mt-1 block text-xs leading-6 text-muted">
                      {ar ? lesson.description.ar : lesson.description.en}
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
