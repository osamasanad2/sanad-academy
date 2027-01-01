import { getLocale } from "next-intl/server";
import { CourseGlossary } from "@/components/course/course-glossary";
import { courseCatalog } from "@/data/course-catalog";

type CourseGlossaryPageProps = {
  params: Promise<{ course: string }>;
};

export function generateStaticParams() {
  return courseCatalog.map((course) => ({ course: course.slug }));
}

export default async function CourseGlossaryPage({
  params,
}: CourseGlossaryPageProps) {
  const { course } = await params;
  const locale = await getLocale();
  return <CourseGlossary courseSlug={course} locale={locale} />;
}
