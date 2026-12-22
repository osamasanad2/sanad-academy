export type LocalizedText = {
  ar: string;
  en: string;
};

export type LocalizedList = {
  ar: string[];
  en: string[];
};

export type PlaygroundMode = "html" | "css" | "javascript" | "readonly";

export type LessonCalloutKind = "note" | "tip" | "warning" | "security";

export type LessonCallout = {
  kind: LessonCalloutKind;
  title: LocalizedText;
  body: LocalizedText;
};

export type LessonTable = {
  title: LocalizedText;
  headers: LocalizedList;
  rows: {
    cellsAr: string[];
    cellsEn: string[];
  }[];
};

export type LessonCodeBlock = {
  language: string;
  snippet: string;
  explanation?: LocalizedText;
  expectedOutput?: string;
};

export type LessonSection = {
  title: LocalizedText;
  paragraphs: LocalizedList;
  code?: LessonCodeBlock;
  table?: LessonTable;
  callout?: LessonCallout;
};

export type LessonExercise = {
  title: LocalizedText;
  prompt: LocalizedText;
  requirements?: LocalizedList;
  hint?: LocalizedText;
  solution?: {
    language: string;
    code: string;
    explanation?: LocalizedText;
  };
};

export type LessonQuizQuestion = {
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  answer: number;
  explanationAr?: string;
  explanationEn?: string;
};

export type GlossaryTerm = {
  term: string;
  definition: LocalizedText;
};
