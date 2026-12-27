import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buttonClassName } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { courseCatalog } from "@/data/course-catalog";
import { courseCatalogMap } from "@/data/course-catalog-map";
import { htmlLessons } from "@/data/html-course";
import { MiniCoursesSection } from "@/components/course/mini-courses-section";

export default async function FoundationPreviewPage() {
  const t = await getTranslations("HomePage");

  // Stats are computed from published data so the homepage never overstates
  // what the platform currently offers.
  const mapCourses = courseCatalogMap.flatMap((domain) => domain.courses);
  const publishedLessons =
    htmlLessons.length +
    courseCatalog.reduce((total, course) => total + course.lessons.length, 0);
  const stats = [
    [t("statDomains"), courseCatalogMap.length],
    [t("statCourses"), mapCourses.length],
    [t("statLessons"), publishedLessons],
    [
      t("statAvailable"),
      mapCourses.filter((course) => course.status === "available").length,
    ],
  ] as const;

  return (
    <div className="overflow-hidden">
      <section className="relative border-b border-border">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_20%,var(--primary-soft),transparent_28%),radial-gradient(circle_at_20%_80%,var(--accent-soft),transparent_24%)]" />
        <Container className="grid min-h-[620px] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center rounded-md border border-primary/20 bg-primary-soft px-3 py-1.5 text-sm font-semibold text-primary">
              {t("eyebrow")}
            </p>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {t("title")}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-9 text-foreground-subtle sm:text-xl">
              {t("description")}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className={buttonClassName("primary")} href="/courses/html">
                {t("primaryAction")}
              </Link>
              <Link
                className={buttonClassName("secondary")}
                href="/courses#course-catalog"
              >
                {t("secondaryAction")}
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-muted">
              <span className="font-semibold text-foreground">
                {t("proofOne")}
              </span>
              <span className="font-semibold text-foreground">
                {t("proofTwo")}
              </span>
              <span className="font-semibold text-foreground">
                {t("proofThree")}
              </span>
            </div>
          </div>

          <Card className="relative mx-auto w-full max-w-xl overflow-hidden border-primary/15 bg-surface p-3 shadow-2xl">
            <div className="rounded-md border border-border bg-background">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-error" />
                  <span className="size-2.5 rounded-full bg-accent" />
                  <span className="size-2.5 rounded-full bg-success" />
                </div>
                <span
                  className="rounded-sm bg-surface-strong px-2 py-1 font-mono text-xs text-foreground-subtle"
                  dir="ltr"
                >
                  main.py
                </span>
              </div>
              <div
                className="grid min-h-72 grid-cols-[3rem_1fr] gap-4 p-5 font-mono text-sm leading-7"
                dir="ltr"
              >
                <div className="border-e border-border pe-3 text-end text-muted">
                  1<br />2<br />3<br />4<br />5
                </div>
                <pre className="overflow-x-auto text-foreground-subtle">
                  <code>{`def greet(name):\n    return f"أهلاً {name}"\n\nprint(greet("بطل"))\n# أهلاً بطل`}</code>
                </pre>
              </div>
              <div className="border-t border-border px-4 py-3" dir="ltr">
                <p className="font-mono text-sm text-success">
                  Output: أهلاً بطل
                </p>
              </div>
            </div>
          </Card>
        </Container>
      </section>

      <section className="border-b border-border bg-surface py-10">
        <Container>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map(([label, value]) => (
              <div className="text-center" key={label}>
                <p
                  className="text-2xl font-black text-foreground sm:text-3xl"
                  dir="ltr"
                >
                  {value}
                </p>
                <p className="mt-1 text-sm text-muted">{label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <MiniCoursesSection />

      <section className="py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold text-primary">
              {t("featuresEyebrow")}
            </p>
            <h2 className="mt-3 text-3xl font-black text-foreground sm:text-4xl">
              {t("featuresTitle")}
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted">
              {t("featuresDescription")}
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["01", t("featureOneTitle"), t("featureOneDescription")],
              ["02", t("featureTwoTitle"), t("featureTwoDescription")],
              ["03", t("featureThreeTitle"), t("featureThreeDescription")],
            ].map(([number, title, description]) => (
              <Card
                className="p-6 transition-colors hover:border-primary/40"
                key={number}
              >
                <div className="inline-grid size-11 place-items-center rounded-md bg-primary-soft font-mono text-sm font-bold text-primary">
                  {number}
                </div>
                <h3 className="mt-5 text-xl font-bold text-foreground">
                  {title}
                </h3>
                <p className="mt-3 leading-7 text-muted">{description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
