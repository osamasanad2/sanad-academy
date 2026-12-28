// Written lesson bodies for the intensive programs: full bilingual
// explanations at the same depth as the core courses, derived from and
// expanded beyond the produced lesson videos.

export type MiniLessonTable = {
  headersAr: string[];
  headersEn: string[];
  rowsAr: string[][];
  rowsEn: string[][];
};

export type MiniLessonSection = {
  headingAr: string;
  headingEn: string;
  paragraphsAr: string[];
  paragraphsEn: string[];
  stepsAr?: string[];
  stepsEn?: string[];
  table?: MiniLessonTable;
};

export type MiniLessonBody = {
  explanationAr: string[];
  explanationEn: string[];
  /** برومبت حرفي جاهز للنسخ يطبّق مهارة الدرس فورًا */
  prompt?: {
    titleAr: string;
    titleEn: string;
    textAr: string;
    textEn: string;
  };
  sections: MiniLessonSection[];
  pitfallsAr: string[];
  pitfallsEn: string[];
  takeawaysAr: string[];
  takeawaysEn: string[];
};
