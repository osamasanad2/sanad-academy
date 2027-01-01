import { getTranslations } from "next-intl/server";
import type {
  GlossaryTerm,
  LessonCallout,
  LessonCalloutKind,
  LessonExercise,
  LessonSection,
  LessonTable,
} from "@/data/course-types";
import { RichText } from "@/components/course/rich-text";
import { CopyCodeButton } from "@/components/course/copy-code-button";
import { BilingualTitle } from "@/components/course/bilingual-title";
import { glossaryArabicFor } from "@/data/glossary-ar";
import { classifyExample } from "@/lib/example-kind";

type TextbookContentProps = {
  locale: string;
  prerequisites?: string[];
  objectives?: string[];
  sections?: LessonSection[];
  tables?: LessonTable[];
  pitfalls?: LessonCallout[];
  exercises?: LessonExercise[];
  takeaways?: string[];
  glossary?: GlossaryTerm[];
};

const calloutStyles: Record<LessonCalloutKind, string> = {
  note: "border-primary/30 bg-primary-soft/60",
  tip: "border-success/30 bg-success-soft/60",
  warning: "border-warning/30 bg-warning-soft/70",
  security: "border-error/30 bg-error-soft/60",
};

const calloutBadgeStyles: Record<LessonCalloutKind, string> = {
  note: "bg-primary/15 text-primary",
  tip: "bg-success/15 text-success",
  warning: "bg-warning/15 text-warning",
  security: "bg-error/15 text-error",
};

function ReferenceTable({ table, ar }: { table: LessonTable; ar: boolean }) {
  const headers = ar ? table.headers.ar : table.headers.en;

  return (
    <div className="mt-5 overflow-hidden rounded-md border border-border bg-background">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-start text-sm">
          <caption className="border-b border-border bg-surface-soft px-4 py-3 text-start text-sm font-black text-foreground">
            <BilingualTitle
              locale={ar ? "ar" : "en"}
              titleAr={table.title.ar}
              titleEn={table.title.en}
            />
          </caption>
          <thead>
            <tr className="border-b border-border bg-surface">
              {headers.map((header) => (
                <th
                  className="px-4 py-3 text-start text-xs font-black text-foreground"
                  key={header}
                  scope="col"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {table.rows.map((row, rowIndex) => {
              const cells = ar ? row.cellsAr : row.cellsEn;
              return (
                <tr
                  className="bg-surface/60 transition-colors hover:bg-surface-soft/50"
                  key={rowIndex}
                >
                  {cells.map((cell, cellIndex) => (
                    <td
                      className="px-4 py-3 align-top leading-7 text-foreground-subtle"
                      key={cellIndex}
                    >
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CalloutBox({
  callout,
  ar,
  kindLabel,
}: {
  callout: LessonCallout;
  ar: boolean;
  kindLabel: string;
}) {
  return (
    <aside
      className={`mt-5 rounded-md border p-4 sm:p-5 ${calloutStyles[callout.kind]}`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-sm px-2 py-0.5 text-xs font-black ${calloutBadgeStyles[callout.kind]}`}
        >
          {kindLabel}
        </span>
        <h3 className="text-sm font-black text-foreground">
          <BilingualTitle
            locale={ar ? "ar" : "en"}
            titleAr={callout.title.ar}
            titleEn={callout.title.en}
          />
        </h3>
      </div>
      <p className="mt-2 text-sm leading-8 text-foreground-subtle">
        <RichText text={ar ? callout.body.ar : callout.body.en} />
      </p>
    </aside>
  );
}

export async function TextbookOverview({
  prerequisites,
  objectives,
}: Pick<TextbookContentProps, "prerequisites" | "objectives">) {
  const hasPrereqs = Boolean(prerequisites && prerequisites.length > 0);
  const hasObjectives = Boolean(objectives && objectives.length > 0);
  if (!hasPrereqs && !hasObjectives) return null;

  const t = await getTranslations("LessonTextbook");

  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2">
      {hasObjectives && objectives && (
        <section
          className={`rounded-md border border-border bg-surface p-5 sm:p-6 ${hasPrereqs ? "" : "md:col-span-2"}`}
        >
          <h2 className="text-lg font-black text-foreground">
            {t("objectives")}
          </h2>
          <ul className="mt-4 grid gap-2.5">
            {objectives.map((item) => (
              <li
                className="flex gap-3 text-sm leading-7 text-foreground-subtle"
                key={item}
              >
                <span
                  aria-hidden="true"
                  className="mt-2.5 size-2 shrink-0 rounded-full bg-primary"
                />
                <span>
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
      {hasPrereqs && prerequisites && (
        <section className="rounded-md border border-border bg-surface p-5 sm:p-6">
          <h2 className="text-lg font-black text-foreground">
            {t("prerequisites")}
          </h2>
          <ul className="mt-4 grid gap-2.5">
            {prerequisites.map((item) => (
              <li
                className="flex gap-3 text-sm leading-7 text-foreground-subtle"
                key={item}
              >
                <span
                  aria-hidden="true"
                  className="mt-2.5 size-2 shrink-0 rounded-full bg-accent"
                />
                <span>
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export async function TextbookSections({
  locale,
  sections,
  tables,
  pitfalls,
}: Pick<TextbookContentProps, "locale" | "sections" | "tables" | "pitfalls">) {
  const ar = locale === "ar";
  const t = await getTranslations("LessonTextbook");

  const kindLabels: Record<LessonCalloutKind, string> = {
    note: t("calloutNote"),
    tip: t("calloutTip"),
    warning: t("calloutWarning"),
    security: t("calloutSecurity"),
  };

  return (
    <>
      {tables && tables.length > 0 && (
        <div className="mt-8 space-y-6">
          {tables.map((table, index) => (
            <ReferenceTable ar={ar} key={index} table={table} />
          ))}
        </div>
      )}

      {sections && sections.length > 0 && (
        <div className="mt-8 space-y-6">
          {sections.map((section, sectionIndex) => {
            const paragraphs = ar
              ? section.paragraphs.ar
              : section.paragraphs.en;

            return (
              <section
                className="scroll-mt-24 rounded-md border border-border bg-surface p-5 sm:p-7"
                id={`section-${sectionIndex + 1}`}
                key={`${sectionIndex}-${section.title.en}`}
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-md bg-primary-soft font-mono text-xs font-bold text-primary">
                    {String(sectionIndex + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-xl font-black text-foreground sm:text-2xl">
                    <BilingualTitle
                      locale={locale}
                      titleAr={section.title.ar}
                      titleEn={section.title.en}
                    />
                  </h2>
                </div>

                <div className="mt-4 space-y-3">
                  {paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      className="text-base leading-9 text-foreground-subtle"
                      key={paragraphIndex}
                    >
                      <RichText text={paragraph} />
                    </p>
                  ))}
                </div>

                {section.code && (
                  <div className="mt-5 overflow-hidden rounded-md border border-border">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-soft px-4 py-2">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-foreground-subtle">
                          <bdi dir="ltr">{section.code.language}</bdi>
                        </span>
                        <span
                          className={
                            classifyExample(
                              section.code.language,
                              section.code.snippet,
                            ) === "standalone"
                              ? "rounded-sm bg-success/15 px-2 py-0.5 text-[0.7rem] font-bold text-success"
                              : "rounded-sm bg-warning/15 px-2 py-0.5 text-[0.7rem] font-bold text-warning"
                          }
                        >
                          {classifyExample(
                            section.code.language,
                            section.code.snippet,
                          ) === "standalone"
                            ? t("exampleStandalone")
                            : t("exampleFragment")}
                        </span>
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-muted">
                          {t("codeExample")}
                        </span>
                        <CopyCodeButton
                          locale={locale}
                          text={section.code.snippet}
                        />
                      </div>
                    </div>
                    <pre
                      className="overflow-x-auto bg-[#0b1220] p-4 font-mono text-sm leading-7 text-[#e8eef8]"
                      dir="ltr"
                    >
                      <code>{section.code.snippet}</code>
                    </pre>
                    {section.code.expectedOutput && (
                      <div
                        className="border-t border-white/10 bg-[#080d18] px-4 py-3 font-mono text-xs leading-6 text-[#86efac]"
                        dir="ltr"
                      >
                        <span className="me-2 font-bold text-[#9ca3af]">
                          {t("expectedOutput")}:
                        </span>
                        <pre className="mt-1 whitespace-pre-wrap">
                          {section.code.expectedOutput}
                        </pre>
                      </div>
                    )}
                    {section.code.explanation && (
                      <p className="border-t border-border bg-surface-soft/70 px-4 py-3 text-sm leading-8 text-foreground-subtle">
                        <RichText
                          text={
                            ar
                              ? section.code.explanation.ar
                              : section.code.explanation.en
                          }
                        />
                      </p>
                    )}
                  </div>
                )}

                {section.table && (
                  <ReferenceTable ar={ar} table={section.table} />
                )}

                {section.callout && (
                  <CalloutBox
                    ar={ar}
                    callout={section.callout}
                    kindLabel={kindLabels[section.callout.kind]}
                  />
                )}
              </section>
            );
          })}
        </div>
      )}

      {pitfalls && pitfalls.length > 0 && (
        <section className="mt-8 rounded-md border border-border bg-surface p-5 sm:p-7">
          <h2 className="text-xl font-black text-foreground">
            {t("commonPitfalls")}
          </h2>
          <div className="mt-2 space-y-4">
            {pitfalls.map((pitfall, index) => (
              <CalloutBox
                ar={ar}
                callout={pitfall}
                key={index}
                kindLabel={kindLabels[pitfall.kind]}
              />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export async function TextbookPracticeAndSummary({
  locale,
  exercises,
  takeaways,
  glossary,
}: Pick<
  TextbookContentProps,
  "locale" | "exercises" | "takeaways" | "glossary"
>) {
  const ar = locale === "ar";
  const t = await getTranslations("LessonTextbook");

  return (
    <>
      {exercises && exercises.length > 0 && (
        <section className="mt-8 rounded-md border border-border bg-surface p-5 sm:p-7">
          <h2 className="text-xl font-black text-foreground">
            {t("guidedExercises")}
          </h2>
          <div className="mt-5 space-y-5">
            {exercises.map((exercise, index) => {
              const requirements = exercise.requirements
                ? ar
                  ? exercise.requirements.ar
                  : exercise.requirements.en
                : [];

              return (
                <article
                  className="rounded-md border border-accent/30 bg-accent-soft/40 p-4 sm:p-5"
                  key={`${index}-${exercise.title.en}`}
                >
                  <h3 className="text-base font-black text-foreground">
                    {index + 1}.{" "}
                    <BilingualTitle
                      locale={locale}
                      titleAr={exercise.title.ar}
                      titleEn={exercise.title.en}
                    />
                  </h3>
                  {exercise.kind && (
                    <span className="mt-2 inline-block max-w-full break-words rounded-full bg-primary-soft px-2.5 py-0.5 text-[0.7rem] font-black leading-6 text-primary [overflow-wrap:anywhere]">
                      {exercise.kind === "predict"
                        ? ar
                          ? "المستوى 1 · توقّع المخرج (Predict the Output)"
                          : "Level 1 · Predict the output"
                        : exercise.kind === "fix"
                          ? ar
                            ? "المستوى 2 · أصلح الخطأ (Fix the Bug)"
                            : "Level 2 · Fix the bug"
                          : ar
                            ? "المستوى 3 · ابنِ بنفسك (Build It)"
                            : "Level 3 · Build it"}
                    </span>
                  )}
                  <p className="mt-2 text-sm leading-8 text-foreground-subtle">
                    <RichText
                      text={ar ? exercise.prompt.ar : exercise.prompt.en}
                    />
                  </p>
                  {exercise.code && (
                    <pre
                      className="mt-3 overflow-x-auto rounded-md bg-[#0b1220] p-4 font-mono text-xs leading-6 text-[#e8eef8]"
                      dir="ltr"
                    >
                      <code>{exercise.code.snippet}</code>
                    </pre>
                  )}
                  {exercise.checklist && (
                    <fieldset className="mt-3">
                      <legend className="text-xs font-black text-foreground">
                        {ar
                          ? "قائمة التحقق الذاتي (Checklist)"
                          : "Self-check checklist"}
                      </legend>
                      <ul className="mt-2 space-y-1.5">
                        {(ar
                          ? exercise.checklist.ar
                          : exercise.checklist.en
                        ).map((item) => (
                          <li key={item}>
                            <label className="flex cursor-pointer items-start gap-2.5 text-sm leading-7 text-foreground-subtle">
                              <input
                                className="mt-1.5 shrink-0"
                                type="checkbox"
                              />
                              <span className="min-w-0 break-words [overflow-wrap:anywhere]">
                                <RichText text={item} />
                              </span>
                            </label>
                          </li>
                        ))}
                      </ul>
                    </fieldset>
                  )}
                  {requirements.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {requirements.map((req) => (
                        <li
                          className="flex gap-2.5 text-sm leading-7 text-foreground-subtle"
                          key={req}
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>
                            <RichText text={req} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {(exercise.hints ?? []).map((hint, hintIndex) => (
                    <details
                      className="mt-4 rounded-md border border-border bg-surface p-3"
                      key={hintIndex}
                    >
                      <summary className="cursor-pointer text-xs font-black text-primary">
                        {ar
                          ? `تلميح ${hintIndex + 1} من ${exercise.hints?.length}`
                          : `Hint ${hintIndex + 1} of ${exercise.hints?.length}`}
                      </summary>
                      <p className="mt-2 text-sm leading-7 text-foreground-subtle">
                        <RichText text={ar ? hint.ar : hint.en} />
                      </p>
                    </details>
                  ))}

                  {exercise.hint && (
                    <details className="mt-4 rounded-md border border-border bg-surface p-3">
                      <summary className="cursor-pointer text-xs font-black text-primary">
                        {t("showHint")}
                      </summary>
                      <p className="mt-2 text-sm leading-7 text-foreground-subtle">
                        <RichText
                          text={ar ? exercise.hint.ar : exercise.hint.en}
                        />
                      </p>
                    </details>
                  )}

                  {exercise.solution && (
                    <details className="mt-3 rounded-md border border-border bg-surface p-3">
                      <summary className="cursor-pointer text-xs font-black text-success">
                        {t("showSolution")}
                      </summary>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[0.7rem] font-bold text-muted">
                            <bdi dir="ltr">{exercise.solution.language}</bdi>
                          </span>
                          <span
                            className={
                              classifyExample(
                                exercise.solution.language,
                                exercise.solution.code,
                              ) === "standalone"
                                ? "rounded-sm bg-success/15 px-2 py-0.5 text-[0.7rem] font-bold text-success"
                                : "rounded-sm bg-warning/15 px-2 py-0.5 text-[0.7rem] font-bold text-warning"
                            }
                          >
                            {classifyExample(
                              exercise.solution.language,
                              exercise.solution.code,
                            ) === "standalone"
                              ? t("exampleStandalone")
                              : t("exampleFragment")}
                          </span>
                        </span>
                        <CopyCodeButton
                          locale={locale}
                          text={exercise.solution.code}
                        />
                      </div>
                      <pre
                        className="mt-2 overflow-x-auto rounded-md bg-[#0b1220] p-4 font-mono text-xs leading-6 text-[#e8eef8]"
                        dir="ltr"
                      >
                        <code>{exercise.solution.code}</code>
                      </pre>
                      {exercise.solution.explanation && (
                        <p className="mt-3 text-sm leading-7 text-foreground-subtle">
                          <RichText
                            text={
                              ar
                                ? exercise.solution.explanation.ar
                                : exercise.solution.explanation.en
                            }
                          />
                        </p>
                      )}
                    </details>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {takeaways && takeaways.length > 0 && (
        <section className="mt-8 rounded-md border border-primary/20 bg-primary-soft/40 p-5 sm:p-7">
          <h2 className="text-xl font-black text-foreground">
            {t("keyTakeaways")}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {takeaways.map((point) => (
              <li
                className="flex gap-3 text-sm leading-8 text-foreground-subtle"
                key={point}
              >
                <span
                  aria-hidden="true"
                  className="mt-2.5 size-2 shrink-0 rounded-full bg-primary"
                />
                <span>
                  <RichText text={point} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {glossary && glossary.length > 0 && (
        <section className="mt-8 rounded-md border border-border bg-surface p-5 sm:p-7">
          <h2 className="text-xl font-black text-foreground">
            {t("glossary")}
          </h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            {glossary.map((entry) => (
              <div
                className="rounded-md border border-border bg-background p-4"
                key={entry.term}
              >
                <dt className="text-sm font-black text-primary">
                  {ar && (entry.termAr ?? glossaryArabicFor(entry.term)) ? (
                    <>
                      {entry.termAr ?? glossaryArabicFor(entry.term)}
                      <span className="font-mono" dir="ltr">
                        {" — "}
                        {entry.term}
                      </span>
                    </>
                  ) : (
                    <span className="font-mono" dir="ltr">
                      {entry.term}
                    </span>
                  )}
                </dt>
                <dd className="mt-1.5 text-sm leading-7 text-foreground-subtle">
                  <RichText
                    text={ar ? entry.definition.ar : entry.definition.en}
                  />
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </>
  );
}
