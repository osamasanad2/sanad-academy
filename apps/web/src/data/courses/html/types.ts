import type {
  GlossaryTerm,
  LessonCallout,
  LessonExercise,
  LessonQuizQuestion,
  LessonTable,
  LocalizedList,
  LocalizedText,
} from "@/data/course-types";

export type HtmlLesson = {
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  duration: string;
  source: string;
  prerequisites?: LocalizedList;
  objectives: LocalizedList;
  sections: {
    title: LocalizedText;
    body: LocalizedText;
    paragraphs?: LocalizedList;
    code?: string;
    expectedOutput?: string;
    codeExplanation?: LocalizedText;
    table?: LessonTable;
    callout?: LessonCallout;
  }[];
  tables?: LessonTable[];
  pitfalls?: LessonCallout[];
  exercise: LocalizedText;
  exercises?: LessonExercise[];
  takeaways?: LocalizedList;
  glossary?: GlossaryTerm[];
  playgroundCode?: string;
  quiz?: LessonQuizQuestion[];
};
