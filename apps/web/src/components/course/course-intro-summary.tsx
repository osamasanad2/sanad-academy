type CourseIntroSummaryProps = {
  heading: string;
  description: string;
  levelLabel: string;
  level: string;
  outcomesLabel: string;
  outcomes: string[];
};

// Short written course intro shown in place of the intro player until the
// course intro video is uploaded and embedded: what the course is, who it
// is for, and what the learner will be able to do. No empty player and no
// promised date; once an "intro" video ID exists, the roadmap page shows
// the player with this description instead.
export function CourseIntroSummary({
  heading,
  description,
  levelLabel,
  level,
  outcomesLabel,
  outcomes,
}: CourseIntroSummaryProps) {
  return (
    <section className="mt-8 rounded-md border border-border bg-surface p-6 shadow-sm md:p-8">
      <h2 className="text-xl font-black text-foreground">{heading}</h2>
      <p className="mt-4 max-w-3xl leading-9 text-foreground-subtle">
        {description}
      </p>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <article className="rounded-md bg-surface-soft p-5">
          <h3 className="font-black text-foreground">{levelLabel}</h3>
          <p className="mt-2 leading-8 text-foreground-subtle">{level}</p>
        </article>
        {outcomes.length > 0 ? (
          <article className="rounded-md bg-surface-soft p-5">
            <h3 className="font-black text-foreground">{outcomesLabel}</h3>
            <ul className="mt-2 grid gap-2 leading-8 text-foreground-subtle">
              {outcomes.map((item) => (
                <li className="flex gap-2" key={item}>
                  <span aria-hidden="true" className="font-bold text-primary">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ) : null}
      </div>
    </section>
  );
}
