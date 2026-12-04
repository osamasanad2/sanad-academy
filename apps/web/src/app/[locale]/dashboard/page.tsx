import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";

export default async function DashboardPage() {
  const t = await getTranslations("Dashboard");

  const learningItems = [
    {
      title: t("htmlCourse"),
      meta: "HTML",
      progress: 18,
      href: "/courses/html",
    },
    {
      title: t("cssCourse"),
      meta: "CSS",
      progress: 4,
      href: "/courses/css",
    },
  ];

  return (
    <div className="bg-background py-10 sm:py-14">
      <Container>
        <header className="rounded-md border border-border bg-surface p-6 sm:p-8">
          <p className="text-sm font-bold text-primary">
            {t("welcomeEyebrow")}
          </p>
          <h1 className="mt-2 text-3xl font-black text-foreground sm:text-4xl">
            {t("title")}
          </h1>
        </header>

        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            [t("completedLessons"), "3", ""],
            [t("studyHours"), "1.5", "ساعة"],
            [t("averageGrade"), "—", "—"],
          ].map(([label, value, unit]) => (
            <article
              className="rounded-md border border-border bg-surface p-5"
              key={label}
            >
              <p className="text-sm text-muted">{label}</p>
              <p className="mt-2 text-3xl font-black text-foreground" dir="ltr">
                {value}{" "}
                <span className="text-sm font-bold text-muted">{unit}</span>
              </p>
            </article>
          ))}
        </section>

        <section className="mt-8">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-primary">{t("active")}</p>
              <h2 className="mt-1 text-2xl font-black text-foreground">
                {t("learningPlan")}
              </h2>
            </div>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {learningItems.map((item) => (
              <article
                className="rounded-md border border-border bg-surface p-5"
                key={item.title}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-md bg-primary-soft px-2.5 py-1 font-mono text-xs font-bold text-primary">
                    {item.meta}
                  </span>
                  <span className="text-xs font-bold text-primary" dir="ltr">
                    {item.progress}%
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-black text-foreground">
                  {item.title}
                </h3>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface-strong">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
                <Link
                  className="mt-5 inline-flex rounded-md border border-primary px-4 py-2.5 text-sm font-bold text-primary hover:bg-primary-soft"
                  href={item.href}
                >
                  {t("continue")}
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-4 lg:grid-cols-[1fr_18rem]">
          <article className="rounded-md border border-border bg-surface p-5">
            <p className="text-sm font-bold text-primary">{t("thisWeek")}</p>
            <div className="mt-4 grid gap-3">
              {[t("taskOne"), t("taskTwo"), t("taskThree")].map((task) => (
                <div
                  className="flex items-center justify-between gap-3 rounded-md bg-surface-soft px-4 py-3"
                  key={task}
                >
                  <span className="text-sm font-bold text-foreground">
                    {task}
                  </span>
                  <span className="size-5 rounded-full border-2 border-primary/40" />
                </div>
              ))}
            </div>
          </article>
          <aside className="rounded-md border border-accent/30 bg-accent-soft p-5">
            <p className="text-sm font-bold text-foreground">
              {t("certificate")}
            </p>
            <p className="mt-2 text-sm leading-7 text-foreground-subtle">
              {t("certificateHint")}
            </p>
          </aside>
        </section>
      </Container>
    </div>
  );
}
