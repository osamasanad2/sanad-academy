import { Link } from "@/i18n/navigation";
import { CourseQuiz } from "@/components/course/course-quiz";
import { RichText } from "@/components/course/rich-text";
import {
  capstoneRubric,
  getCapstoneSpec,
  portfolioChecklistAr,
  portfolioChecklistEn,
} from "@/data/capstone-specs";
import { capstoneQuizzes, capstoneQuizKindLabels } from "@/data/capstone-quiz";

type CapstoneSectionProps = {
  courseSlug: string;
  locale: string;
};

// قسم المشروع الختامي القابل للعرض في معرض الأعمال (Portfolio) في صفحة
// خريطة الكورس، مع رابط مسرد الكورس القابل للبحث. يظهر رابط المسرد لكل
// كورس، وتظهر المواصفة الكاملة للكورسات التأسيسية/الأكثر طلبًا أولًا.
export function CapstoneSection({ courseSlug, locale }: CapstoneSectionProps) {
  const ar = locale === "ar";
  const spec = getCapstoneSpec(courseSlug);
  const quiz = capstoneQuizzes[courseSlug];
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <section className="mt-10" id="capstone">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-primary">
            {ar ? "جاهزية سوق العمل" : "Job readiness"}
          </p>
          <h2 className="mt-2 text-3xl font-black text-foreground">
            {ar
              ? "المشروع الختامي (Capstone) ومسرد الكورس"
              : "Capstone project and course glossary"}
          </h2>
        </div>
        <Link
          className="inline-flex rounded-md border border-primary px-4 py-2 text-sm font-bold text-primary hover:bg-primary-soft"
          href={`/courses/${courseSlug}/glossary`}
        >
          {ar ? "مسرد الكورس القابل للبحث" : "Searchable course glossary"}
        </Link>
      </div>

      {!spec ? (
        <p className="mt-4 rounded-md border border-border bg-surface p-5 leading-8 text-foreground-subtle">
          {ar
            ? "مواصفة المشروع الختامي الكاملة لهذا الكورس قيد الإعداد ضمن خطة تغطية الكورسات التأسيسية والأكثر طلبًا أولًا. ابدأ من مسرد الكورس أعلاه، وطبّق مشروع الوحدة الأخيرة في خريطة التعلم."
            : "The full capstone specification for this course is in preparation, following foundational and most-demanded courses first. Start from the course glossary above and build the final unit project in the roadmap."}
        </p>
      ) : (
        <article className="mt-4 rounded-md border border-border bg-surface p-5 shadow-sm sm:p-7">
          <h3 className="text-2xl font-black leading-snug text-foreground">
            {ar ? spec.titleAr : spec.titleEn}
          </h3>
          <p className="mt-3 leading-9 text-foreground-subtle">
            <RichText text={ar ? spec.scenarioAr : spec.scenarioEn} />
          </p>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div>
              <h4 className="font-black text-foreground">
                {ar
                  ? "هيكل مستودع البداية (Starter)"
                  : "Starter repository structure"}
              </h4>
              <pre
                className="mt-3 overflow-x-auto rounded-md bg-background p-4 font-mono text-sm leading-7 text-foreground-subtle"
                dir="ltr"
              >
                {spec.starterTree.join("\n")}
              </pre>
              {spec.sampleData && (
                <a
                  className="mt-3 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-bold text-white hover:bg-primary-hover"
                  download
                  href={`${basePath}/capstone-data/${spec.sampleData.file}`}
                >
                  {ar ? spec.sampleData.labelAr : spec.sampleData.labelEn}
                  <span className="ms-2 font-mono" dir="ltr">
                    {spec.sampleData.file}
                  </span>
                </a>
              )}
            </div>
            <div>
              <h4 className="font-black text-foreground">
                {ar ? "مراحل البناء" : "Build milestones"}
              </h4>
              <ol className="mt-3 list-decimal space-y-2 ps-5 leading-8 text-foreground-subtle">
                {(ar ? spec.milestonesAr : spec.milestonesEn).map(
                  (milestone) => (
                    <li key={milestone}>
                      <RichText text={milestone} />
                    </li>
                  ),
                )}
              </ol>
            </div>
          </div>

          <h4 className="mt-8 font-black text-foreground">
            {ar
              ? "سلّم التقييم الذاتي (Rubric) — 100 نقطة"
              : "Self-assessment rubric — 100 points"}
          </h4>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-border text-muted">
                  <th className="p-3 text-start font-bold">
                    {ar ? "المعيار" : "Criterion"}
                  </th>
                  <th className="p-3 text-start font-bold">
                    {ar ? "الدليل المطلوب" : "Required evidence"}
                  </th>
                  <th className="p-3 text-start font-bold">
                    {ar ? "النقاط" : "Points"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {capstoneRubric.map((row) => (
                  <tr
                    className="border-b border-border/60 align-top"
                    key={row.criterionEn}
                  >
                    <td className="p-3 font-bold leading-7 text-foreground">
                      {ar ? row.criterionAr : row.criterionEn}
                    </td>
                    <td className="p-3 leading-7 text-foreground-subtle">
                      {ar ? row.evidenceAr : row.evidenceEn}
                    </td>
                    <td className="p-3 font-black text-primary" dir="ltr">
                      {row.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h4 className="mt-8 font-black text-foreground">
            {ar
              ? "كيف تعرض المشروع في سيرتك وGitHub"
              : "How to present this project on your CV and GitHub"}
          </h4>
          <ul className="mt-3 space-y-2 leading-8 text-foreground-subtle">
            {(ar ? portfolioChecklistAr : portfolioChecklistEn).map((item) => (
              <li className="flex gap-3" key={item}>
                <span
                  aria-hidden="true"
                  className="mt-3 size-2 shrink-0 rounded-full bg-primary"
                />
                <span>
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ul>

          {quiz && (
            <>
              <p className="mt-8 text-sm leading-7 text-muted">
                {ar
                  ? `اختبار جاهزية من 4 أسئلة: ${quiz
                      .map((q) => capstoneQuizKindLabels[q.kind].ar)
                      .join("، ")}.`
                  : `A 4-question readiness check: ${quiz
                      .map((q) => capstoneQuizKindLabels[q.kind].en)
                      .join(", ")}.`}
              </p>
              <CourseQuiz
                correctLabel={ar ? "إجابة صحيحة" : "Correct"}
                explanationLabel={ar ? "التفسير" : "Explanation"}
                incorrectLabel={ar ? "إجابة غير صحيحة" : "Incorrect"}
                locale={locale}
                nextLabel={ar ? "السؤال التالي" : "Next question"}
                previousLabel={ar ? "السؤال السابق" : "Previous question"}
                questionProgressLabel={ar ? "السؤال" : "Question"}
                quiz={quiz}
                resetLabel={ar ? "إعادة الاختبار" : "Reset quiz"}
                submitLabel={ar ? "إرسال الإجابات" : "Submit answers"}
                title={
                  ar
                    ? "اختبار جاهزية المشروع الختامي"
                    : "Capstone readiness check"
                }
              />
            </>
          )}
        </article>
      )}
    </section>
  );
}
