export type LocalizedText = {
  ar: string;
  en: string;
};

export type LocalizedList = {
  ar: string[];
  en: string[];
};

/**
 * أوضاع مختبر التجربة. python/sql/typescript تعمل كلها داخل
 * المتصفح (انظر src/lib/browser-runners.ts) ولا تنفّذ شيئًا على الخادم.
 */
export type PlaygroundMode =
  "html" | "css" | "javascript" | "python" | "sql" | "typescript" | "readonly";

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

/**
 * تمرين تدرّجي بثلاثة مستويات (three-level exercise pattern):
 * - predict: توقّع المخرج قبل التشغيل (predict the output).
 * - fix: اكتشف خطأً واحدًا وأصلحه (fix the bug).
 * - build: ابنِ من الصفر بقائمة تحقق ذاتي (build it + checklist).
 * كل الحقول الجديدة اختيارية، فالتمارين القديمة (title/prompt/
 * hint/solution) تعمل كما هي دون أي تغيير في بياناتها.
 */
export type LessonExerciseKind = "predict" | "fix" | "build";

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
  /** مستوى التمرين؛ غيابه يعني تمرينًا تقليديًا كما كان. */
  kind?: LessonExerciseKind;
  /** شيفرة البداية المعروضة للطالب (للتوقّع أو إصلاح الخطأ). */
  code?: {
    language: string;
    snippet: string;
  };
  /** قائمة تحقق ذاتي لتمرين البناء: يعلّم الطالب كل بند بنفسه. */
  checklist?: LocalizedList;
  /** تلميحان متدرجان: توجيهي أولًا، ثم هيكل جزئي. */
  hints?: LocalizedText[];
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

/**
 * خطأ شائع واحد عند المبتدئين: ما يحدث، وكيف يُصلَح، ونص رسالة
 * الخطأ كما تظهر فعلًا إن وُجدت (تُقرأ ولا تُخاف).
 */
export type LessonCommonMistake = {
  title: LocalizedText;
  mistake: LocalizedText;
  fix: LocalizedText;
  errorMessage?: string;
};

/**
 * سؤال تحقق سريع واحد في نهاية الدرس مع تلميح يظهر قبل الإجابة،
 * حتى يتحقق الطالب من فهمه فورًا دون انتظار اختبار الوحدة.
 */
export type LessonMicroCheck = {
  question: LocalizedText;
  options: LocalizedList;
  answer: number;
  hint: LocalizedText;
  explanation: LocalizedText;
};

export type GlossaryTerm = {
  term: string;
  /** المقابل العربي للمصطلح؛ إن غاب يُبحث عنه في glossary-ar.ts */
  termAr?: string;
  definition: LocalizedText;
};

export type CourseLesson = {
  slug: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  duration: string;
  source: string;
  prerequisitesAr?: string[];
  prerequisitesEn?: string[];
  objectivesAr?: string[];
  objectivesEn?: string[];
  explanationAr: string[];
  explanationEn: string[];
  sections?: LessonSection[];
  tables?: LessonTable[];
  pitfalls?: LessonCallout[];
  exercises?: LessonExercise[];
  commonMistakes?: LessonCommonMistake[];
  microCheck?: LessonMicroCheck;
  takeawaysAr?: string[];
  takeawaysEn?: string[];
  glossary?: GlossaryTerm[];
  playgroundMode?: PlaygroundMode;
  code: string;
  quiz: LessonQuizQuestion[];
};

export type Course = {
  slug: string;
  code: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  levelAr: string;
  levelEn: string;
  playgroundMode?: PlaygroundMode;
  languageLabel?: string;
  roadmapAr: string[];
  roadmapEn: string[];
  lessons: CourseLesson[];
};
