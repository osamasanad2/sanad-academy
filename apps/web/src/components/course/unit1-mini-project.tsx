import { Link } from "@/i18n/navigation";
import { getUnit1MiniProject } from "@/data/beginner-visuals";

/**
 * Unit-1 mini project for the beginner gateways, shown at the end of the
 * anchored last unit-1 lesson (registry in data/beginner-visuals.ts).
 * Spec only — goal, steps, self-check success criteria — no grading,
 * so it never blocks lesson progress or the 60% module gate.
 */
export function Unit1MiniProjectForLesson({
  courseSlug,
  lessonSlug,
  locale,
}: {
  courseSlug: string;
  lessonSlug: string;
  locale: string;
}) {
  const project = getUnit1MiniProject(courseSlug, lessonSlug);
  if (!project) return null;
  const ar = locale === "ar";
  const pick = (text: { ar: string; en: string }) => (ar ? text.ar : text.en);
  const pickList = (list: { ar: string[]; en: string[] }) =>
    ar ? list.ar : list.en;

  return (
    <section className="mt-8 rounded-md border-2 border-accent/60 bg-accent-soft/40 p-5 sm:p-7">
      <p className="text-sm font-bold text-accent">
        {pick(project.gateway)} · {ar ? "نهاية الوحدة الأولى" : "End of unit 1"}
      </p>
      <h2 className="mt-1 text-xl font-black text-foreground">
        {pick(project.title)}
      </h2>
      <p className="mt-3 leading-8 text-foreground-subtle">
        <strong className="text-foreground">{ar ? "الهدف: " : "Goal: "}</strong>
        {pick(project.goal)}
      </p>
      <h3 className="mt-5 font-black text-foreground">
        {ar ? "الخطوات" : "Steps"}
      </h3>
      <ol className="mt-2 list-decimal space-y-2 ps-6 leading-8 text-foreground-subtle">
        {pickList(project.steps).map((step) => (
          <li key={step.slice(0, 32)}>{step}</li>
        ))}
      </ol>
      <h3 className="mt-5 font-black text-foreground">
        {ar ? "تحقق بنفسك: نجحت إذا…" : "Self-check: you succeeded if…"}
      </h3>
      <ul className="mt-2 space-y-2 leading-8 text-foreground-subtle">
        {pickList(project.successCriteria).map((criterion) => (
          <li className="flex gap-2" key={criterion.slice(0, 32)}>
            <span aria-hidden="true" className="font-black text-success">
              ✓
            </span>
            <span>{criterion}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.links.map((link) => (
          <Link
            className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm font-bold text-primary hover:border-primary/40"
            href={link.href}
            key={link.href}
          >
            {pick(link.label)}
          </Link>
        ))}
      </div>
    </section>
  );
}
