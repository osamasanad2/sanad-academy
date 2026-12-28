export type AssistantLocale = "ar" | "en";

/** Compact, build-time search index served as a static JSON file.
 * It is generated from the platform's own course data, fetched lazily
 * the first time the chat opens, and searched entirely in the browser.
 * No API key is involved anywhere in this flow. */
export type AssistantCourseEntry = {
  slug: string;
  code: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  levelAr: string;
  levelEn: string;
  href: string;
  lessonCount: number;
  firstLessonHref: string;
  roadmapAr: string[];
  roadmapEn: string[];
};

export type AssistantLessonEntry = {
  courseSlug: string;
  courseTitleAr: string;
  courseTitleEn: string;
  lessonSlug: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  /** Short excerpt of the lesson explanation, used for retrieval + quoting. */
  bodyAr: string;
  bodyEn: string;
  /** Example code from the lesson, when it has one. */
  code: string;
  codeLanguage: string;
  href: string;
};

export type AssistantIndex = {
  version: 1;
  courses: AssistantCourseEntry[];
  lessons: AssistantLessonEntry[];
};

export type AssistantLink = {
  label: string;
  href: string;
  hint?: string;
};

export type AssistantCodeBlock = {
  language: string;
  code: string;
  caption?: string;
};

export type AssistantAnswer = {
  /** Plain-text paragraphs composed from retrieved platform content. */
  paragraphs: string[];
  links: AssistantLink[];
  code?: AssistantCodeBlock;
  /** Follow-up questions the learner can tap next. */
  followUps: string[];
  intent: "lesson" | "recommend" | "code" | "fallback";
};
