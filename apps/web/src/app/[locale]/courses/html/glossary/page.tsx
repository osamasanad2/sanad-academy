import { getLocale } from "next-intl/server";
import { CourseGlossary } from "@/components/course/course-glossary";

// مسرد كورس HTML: مسار ثابت لأن دروس HTML لها صفحات خاصة خارج الكتالوج.
export default async function HtmlGlossaryPage() {
  const locale = await getLocale();
  return <CourseGlossary courseSlug="html" locale={locale} />;
}
