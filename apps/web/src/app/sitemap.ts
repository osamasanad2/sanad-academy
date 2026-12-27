import type { MetadataRoute } from "next";
import { courseCatalog } from "@/data/course-catalog";
import { htmlLessons } from "@/data/html-course";
import { miniCourses } from "@/data/mini-courses";

export const dynamic = "force-static";

const SITE_URL = "https://osamasanad2.github.io/sanad-academy";
const LOCALES = ["ar", "en"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    entries.push(
      { url: `${SITE_URL}/${locale}/`, priority: 1.0 },
      { url: `${SITE_URL}/${locale}/courses/`, priority: 0.9 },
      { url: `${SITE_URL}/${locale}/dashboard/`, priority: 0.6 },
      { url: `${SITE_URL}/${locale}/courses/html/`, priority: 0.9 },
    );

    for (const lesson of htmlLessons) {
      entries.push({
        url: `${SITE_URL}/${locale}/courses/html/${lesson.slug}/`,
        priority: 0.7,
      });
    }

    for (const course of miniCourses) {
      entries.push({
        url: `${SITE_URL}/${locale}/courses/mini/${course.slug}/`,
        priority: 0.9,
      });
      for (const lesson of course.lessons) {
        entries.push({
          url: `${SITE_URL}/${locale}/courses/mini/${course.slug}/${lesson.slug}/`,
          priority: 0.7,
        });
      }
    }

    for (const course of courseCatalog) {
      entries.push({
        url: `${SITE_URL}/${locale}/courses/${course.slug}/`,
        priority: 0.9,
      });
      for (const lesson of course.lessons) {
        entries.push({
          url: `${SITE_URL}/${locale}/courses/${course.slug}/${lesson.slug}/`,
          priority: 0.7,
        });
      }
    }
  }

  return entries;
}
