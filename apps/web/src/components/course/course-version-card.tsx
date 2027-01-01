import { getCourseVersionNotice } from "@/data/course-versions";
import { RichText } from "@/components/course/rich-text";

type CourseVersionCardProps = {
  slug: string;
  languageLabel?: string;
  locale: string;
};

/** "Curriculum version & compatibility" card shown atop every course page. */
export function CourseVersionCard({
  slug,
  languageLabel,
  locale,
}: CourseVersionCardProps) {
  const ar = locale === "ar";
  const notice = getCourseVersionNotice(slug, languageLabel);
  const pick = (text: { ar: string; en: string }) => (ar ? text.ar : text.en);

  return (
    <aside
      aria-label={ar ? "إصدار المنهج والتوافق" : "Curriculum version and compatibility"}
      className="mt-6 rounded-md border border-primary/25 bg-primary-soft/40 p-5"
    >
      <h2 className="text-base font-black text-foreground">
        {ar ? "إصدار المنهج والتوافق" : "Curriculum version & compatibility"}
      </h2>
      <dl className="mt-3 grid gap-3 text-sm leading-7 text-foreground-subtle sm:grid-cols-2">
        <div>
          <dt className="font-bold text-foreground">
            {ar ? "إصدار هذا الكورس" : "This course targets"}
          </dt>
          <dd>
            <bdi dir="ltr">{pick(notice.curriculum)}</bdi>
          </dd>
        </div>
        {notice.current && (
          <div>
            <dt className="font-bold text-foreground">
              {ar ? "الحالة الحالية" : "Current state"}
            </dt>
            <dd>
              <RichText text={pick(notice.current)} />
            </dd>
          </div>
        )}
      </dl>
      <p className="mt-3 text-sm leading-7 text-foreground-subtle">
        <RichText text={pick(notice.guidance)} />
      </p>
      <p className="mt-2 text-xs font-semibold text-muted">
        {ar ? "آخر تحقق من الإصدارات:" : "Versions last checked:"}{" "}
        <bdi dir="ltr">{notice.checked}</bdi>
      </p>
    </aside>
  );
}
