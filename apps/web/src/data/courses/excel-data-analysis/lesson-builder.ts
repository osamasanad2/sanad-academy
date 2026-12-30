import type { CourseLesson, LessonCalloutKind } from "@/data/course-types";

/**
 * Compact bilingual authoring helper for the Excel for Data Analysis course.
 * Every text is an [Arabic, English] pair: Arabic first, with the English
 * term beside the Arabic term, and a full English counterpart.
 */
export type Pair = [ar: string, en: string];

export type LessonInput = {
  slug: string;
  title: Pair;
  summary: Pair;
  duration: string;
  source: string;
  prerequisites: Pair[];
  objectives: Pair[];
  explanation: Pair[];
  sections: {
    title: Pair;
    paragraphs: Pair[];
    code: {
      language: string;
      snippet: string;
      explanation: Pair;
      expectedOutput: string;
    };
    table?: {
      title: Pair;
      headers: Pair[];
      rows: Pair[][];
    };
    callout: { kind: LessonCalloutKind; title: Pair; body: Pair };
  }[];
  pitfalls: { kind: LessonCalloutKind; title: Pair; body: Pair }[];
  exercises: {
    title: Pair;
    prompt: Pair;
    requirements: Pair[];
    hint: Pair;
    solution: { language: string; code: string; explanation: Pair };
  }[];
  takeaways: Pair[];
  glossary: [term: string, ar: string, en: string][];
  code: string;
  quiz: {
    question: Pair;
    options: Pair[];
    answer: number;
    explanation: Pair;
  }[];
};

const text = ([ar, en]: Pair) => ({ ar, en });
const list = (pairs: Pair[]) => ({
  ar: pairs.map(([ar]) => ar),
  en: pairs.map(([, en]) => en),
});

export function lesson(input: LessonInput): CourseLesson {
  return {
    slug: input.slug,
    titleAr: input.title[0],
    titleEn: input.title[1],
    summaryAr: input.summary[0],
    summaryEn: input.summary[1],
    duration: input.duration,
    source: input.source,
    prerequisitesAr: input.prerequisites.map(([ar]) => ar),
    prerequisitesEn: input.prerequisites.map(([, en]) => en),
    objectivesAr: input.objectives.map(([ar]) => ar),
    objectivesEn: input.objectives.map(([, en]) => en),
    explanationAr: input.explanation.map(([ar]) => ar),
    explanationEn: input.explanation.map(([, en]) => en),
    sections: input.sections.map((section) => ({
      title: text(section.title),
      paragraphs: list(section.paragraphs),
      code: {
        language: section.code.language,
        snippet: section.code.snippet,
        explanation: text(section.code.explanation),
        expectedOutput: section.code.expectedOutput,
      },
      table: section.table
        ? {
            title: text(section.table.title),
            headers: list(section.table.headers),
            rows: section.table.rows.map((row) => ({
              cellsAr: row.map(([ar]) => ar),
              cellsEn: row.map(([, en]) => en),
            })),
          }
        : undefined,
      callout: {
        kind: section.callout.kind,
        title: text(section.callout.title),
        body: text(section.callout.body),
      },
    })),
    pitfalls: input.pitfalls.map((pitfall) => ({
      kind: pitfall.kind,
      title: text(pitfall.title),
      body: text(pitfall.body),
    })),
    exercises: input.exercises.map((exercise) => ({
      title: text(exercise.title),
      prompt: text(exercise.prompt),
      requirements: list(exercise.requirements),
      hint: text(exercise.hint),
      solution: {
        language: exercise.solution.language,
        code: exercise.solution.code,
        explanation: text(exercise.solution.explanation),
      },
    })),
    takeawaysAr: input.takeaways.map(([ar]) => ar),
    takeawaysEn: input.takeaways.map(([, en]) => en),
    glossary: input.glossary.map(([term, ar, en]) => ({
      term,
      definition: { ar, en },
    })),
    playgroundMode: "readonly",
    code: input.code,
    quiz: input.quiz.map((q) => ({
      questionAr: q.question[0],
      questionEn: q.question[1],
      optionsAr: q.options.map(([ar]) => ar),
      optionsEn: q.options.map(([, en]) => en),
      answer: q.answer,
      explanationAr: q.explanation[0],
      explanationEn: q.explanation[1],
    })),
  };
}
