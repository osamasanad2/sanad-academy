import type {
  AssistantAnswer,
  AssistantCourseEntry,
  AssistantIndex,
  AssistantLessonEntry,
  AssistantLocale,
} from "./types";

/**
 * Local retrieval engine for the Sanad Academy assistant.
 *
 * Everything runs in the learner's browser over a static index built from
 * the platform's own courses and lessons: no server, no API key, and no
 * answer text that does not come from platform content. An optional remote
 * endpoint (the platform owner's own backend proxy, which is where any
 * future model key must live) can be layered on top — see
 * docs/ai-assistant.md. Keys must never be placed in client code or in
 * NEXT_PUBLIC_* variables, because static hosting ships them to everyone.
 */

const ARABIC_DIACRITICS = /[ً-ٰٟ]/g;

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(ARABIC_DIACRITICS, "")
    .replace(/ـ/g, "")
    .replace(/[؟،؛«»]/g, " ")
    .replace(/[إأآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/[^a-z0-9؀-ۿ+#.]+/g, " ")
    .trim();
}

const STOPWORDS = new Set(
  [
    // Arabic question / filler words
    "ما",
    "ماذا",
    "كيف",
    "لماذا",
    "متى",
    "اين",
    "هل",
    "هو",
    "هي",
    "في",
    "من",
    "الى",
    "على",
    "عن",
    "ان",
    "إن",
    "أن",
    "مع",
    "هذا",
    "هذه",
    "ذلك",
    "التي",
    "الذي",
    "اريد",
    "أريد",
    "عايز",
    "ابغى",
    "اشرح",
    "شرح",
    "علمني",
    "درس",
    "الدروس",
    "كورس",
    "الكورس",
    "دوره",
    "الدوره",
    "مسار",
    "تعلم",
    "اتعلم",
    "أتعلم",
    "ابدأ",
    "ابدا",
    "البدايه",
    "مثال",
    "امثله",
    "كود",
    "الكود",
    "برمجه",
    "البرمجه",
    "عندي",
    "لدي",
    "انا",
    "أنا",
    "لو",
    "سمحت",
    "فضلك",
    "يعني",
    "بين",
    "الفرق",
    "استخدم",
    "استعمال",
    "طريقه",
    "طريقة",
    // English question / filler words
    "what",
    "how",
    "why",
    "when",
    "where",
    "is",
    "are",
    "the",
    "a",
    "an",
    "in",
    "of",
    "to",
    "for",
    "and",
    "or",
    "with",
    "i",
    "want",
    "learn",
    "explain",
    "lesson",
    "lessons",
    "course",
    "courses",
    "example",
    "examples",
    "code",
    "start",
    "begin",
    "please",
    "me",
    "my",
    "do",
    "does",
    "can",
    "difference",
    "between",
    "use",
    "using",
    "way",
  ].map(normalize),
);

export function tokenize(text: string): string[] {
  return normalize(text)
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOPWORDS.has(token));
}

/** Synonyms so Arabic questions find English-titled technical content. */
const SYNONYMS: Record<string, string[]> = {
  شبكات: ["networking", "network", "ccna"],
  الشبكات: ["networking", "network", "ccna"],
  امن: ["security", "cybersecurity"],
  الامن: ["security", "cybersecurity"],
  سيبراني: ["cybersecurity", "security"],
  اختراق: ["ethical", "security", "labs"],
  قواعد: ["sql", "database"],
  بيانات: ["sql", "database", "data"],
  موقع: ["html", "web", "css"],
  مواقع: ["html", "web", "css"],
  ويب: ["web", "html", "javascript"],
  واجهات: ["frontend", "react", "css"],
  واجهه: ["frontend", "react", "css"],
  خلفيه: ["backend", "nodejs", "django", "laravel"],
  جوال: ["flutter", "mobile", "react-native"],
  موبايل: ["flutter", "mobile", "react-native"],
  تطبيق: ["flutter", "app", "react"],
  تطبيقات: ["flutter", "apps", "react"],
  العاب: ["game", "cpp", "csharp"],
  لعبه: ["game", "cpp", "csharp"],
  ذكاء: ["ai", "python"],
  اصطناعي: ["ai", "python"],
  اتمته: ["automation", "python", "linux"],
  سيرفر: ["server", "linux", "nodejs"],
  خادم: ["server", "linux", "nodejs"],
  دوال: ["function", "functions"],
  داله: ["function"],
  متغيرات: ["variable", "variables"],
  متغير: ["variable"],
  حلقات: ["loop", "loops"],
  حلقه: ["loop"],
  مصفوفات: ["array", "arrays"],
  مصفوفه: ["array"],
  كائنات: ["object", "objects", "oop"],
  كلاسات: ["class", "classes", "oop"],
  وراثه: ["inheritance", "oop"],
  اخطاء: ["error", "errors", "exception"],
  خطأ: ["error", "exception"],
  وعود: ["promise", "promises", "async"],
  غير: ["async"],
  متزامن: ["async", "await"],
  استعلام: ["query", "sql", "select"],
  جدول: ["table", "sql"],
  مكونات: ["component", "components", "react"],
  مكون: ["component", "react"],
  حاله: ["state", "react"],
  تنسيق: ["css", "style", "styling"],
  تصميم: ["css", "design"],
  متجاوب: ["responsive", "css"],
  انيميشن: ["animation", "css"],
  حركه: ["animation", "css"],
  نموذج: ["form", "forms"],
  نماذج: ["form", "forms"],
  تسجيل: ["auth", "login"],
  دخول: ["auth", "login"],
  صلاحيات: ["auth", "permissions", "security"],
  تشفير: ["encryption", "security", "crypto"],
  بروتوكول: ["protocol", "tcp", "http"],
  بروتوكولات: ["protocols", "tcp", "http"],
  توجيه: ["routing", "router"],
  راوتر: ["router", "routing"],
  لينكس: ["linux"],
  اوامر: ["commands", "linux", "terminal"],
  طرفيه: ["terminal", "linux", "shell"],
  سكربت: ["script", "bash", "shell"],
  اختبار: ["testing", "test"],
  اختبارات: ["testing", "tests"],
  نشر: ["deploy", "deployment", "production"],
  اداء: ["performance"],
  ذاكره: ["memory"],
  مؤشرات: ["pointer", "pointers"],
  مؤشر: ["pointer"],
  web: ["html", "css", "javascript"],
  mobile: ["flutter", "react-native"],
  app: ["flutter", "react"],
  apps: ["flutter", "react"],
  game: ["cpp", "csharp"],
  games: ["cpp", "csharp"],
  ai: ["python"],
  data: ["sql", "python"],
  database: ["sql"],
  security: ["cybersecurity", "web-security"],
  network: ["networking-fundamentals", "ccna"],
  networks: ["networking-fundamentals", "ccna"],
  backend: ["nodejs", "django", "laravel", "php"],
  frontend: ["html", "css", "javascript", "react"],
  desktop: ["tauri", "cpp", "csharp"],
  automation: ["python", "linux"],
};

function expandTokens(tokens: string[]): string[] {
  const expanded = new Set(tokens);
  for (const token of tokens) {
    for (const synonym of SYNONYMS[token] ?? []) expanded.add(synonym);
  }
  return [...expanded];
}

type Scored<T> = { entry: T; score: number };

function scoreText(haystack: string, tokens: string[], weight: number): number {
  const normalized = normalize(haystack);
  let score = 0;
  for (const token of tokens) {
    if (!token) continue;
    if (normalized.includes(token)) {
      score += weight * (token.length > 3 ? 1.4 : 1);
    }
  }
  return score;
}

export function searchLessons(
  index: AssistantIndex,
  query: string,
  limit = 4,
): Scored<AssistantLessonEntry>[] {
  const tokens = expandTokens(tokenize(query));
  if (tokens.length === 0) return [];
  const phrase = normalize(query);
  return index.lessons
    .map((entry) => {
      let score =
        scoreText(`${entry.titleAr} ${entry.titleEn}`, tokens, 6) +
        scoreText(`${entry.courseTitleAr} ${entry.courseTitleEn}`, tokens, 3) +
        scoreText(`${entry.summaryAr} ${entry.summaryEn}`, tokens, 3) +
        scoreText(`${entry.bodyAr} ${entry.bodyEn}`, tokens, 1) +
        scoreText(entry.code, tokens, 0.6);
      if (
        phrase.length > 3 &&
        normalize(`${entry.titleAr} ${entry.titleEn}`).includes(phrase)
      ) {
        score += 12;
      }
      return { entry, score };
    })
    .filter((item) => item.score > 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function searchCourses(
  index: AssistantIndex,
  query: string,
  limit = 4,
): Scored<AssistantCourseEntry>[] {
  const tokens = expandTokens(tokenize(query));
  if (tokens.length === 0) return [];
  return index.courses
    .map((entry) => ({
      entry,
      score:
        scoreText(
          `${entry.titleAr} ${entry.titleEn} ${entry.code}`,
          tokens,
          6,
        ) +
        scoreText(`${entry.descriptionAr} ${entry.descriptionEn}`, tokens, 3) +
        scoreText(
          `${entry.roadmapAr.join(" ")} ${entry.roadmapEn.join(" ")}`,
          tokens,
          1.5,
        ) +
        scoreText(`${entry.levelAr} ${entry.levelEn}`, tokens, 1),
    }))
    .filter((item) => item.score > 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

/** Curated learning paths: a goal maps to an ordered set of real courses. */
const GOAL_PATHS: { keywords: string[]; slugs: string[] }[] = [
  {
    keywords: ["ويب", "موقع", "مواقع", "web", "website", "frontend", "واجهات"],
    slugs: ["html", "css", "javascript", "react", "nextjs"],
  },
  {
    keywords: ["خلفيه", "باك", "backend", "server", "سيرفر", "خادم", "api"],
    slugs: ["javascript", "nodejs", "rest-openapi", "sql"],
  },
  {
    keywords: [
      "جوال",
      "موبايل",
      "mobile",
      "تطبيق",
      "تطبيقات",
      "android",
      "ios",
    ],
    slugs: ["flutter", "react-native", "rest-openapi"],
  },
  {
    keywords: ["شبكات", "network", "networking", "ccna", "راوتر"],
    slugs: ["networking-fundamentals", "ccna", "linux"],
  },
  {
    keywords: ["امن", "سيبراني", "security", "cyber", "اختراق", "soc"],
    slugs: [
      "networking-fundamentals",
      "linux",
      "cybersecurity-foundations",
      "web-security",
      "ethical-security-labs",
      "soc-incident-response",
      "windows-security",
    ],
  },
  {
    keywords: [
      "devops",
      "مراقبه",
      "ملاحظه",
      "observability",
      "monitoring",
      "prometheus",
      "grafana",
      "تنبيهات",
      "sre",
    ],
    slugs: ["linux", "docker", "kubernetes", "observability"],
  },
  {
    keywords: ["بيانات", "data", "database", "قواعد", "sql", "تحليل"],
    slugs: ["python", "sql", "computer-science-foundations"],
  },
  {
    keywords: ["ذكاء", "اصطناعي", "ai", "اتمته", "automation"],
    slugs: [
      "python",
      "mini:vibe-coding",
      "mini:automation",
      "mini:claude-code",
    ],
  },
  {
    keywords: ["العاب", "لعبه", "game", "games"],
    slugs: ["cpp", "csharp", "computer-science-foundations"],
  },
  {
    keywords: ["سطح", "مكتب", "desktop", "برامج"],
    slugs: ["tauri", "csharp", "cpp"],
  },
  {
    keywords: ["اساسيات", "كمبيوتر", "computer", "science", "خوارزميات"],
    slugs: ["computer-science-foundations", "python", "git-github"],
  },
  {
    keywords: ["وظيفه", "عمل", "job", "career", "احتراف", "فريلانس"],
    slugs: ["html", "css", "javascript", "react", "git-github"],
  },
];

const RECOMMEND_HINTS = [
  "اقترح",
  "انصح",
  "نصيحه",
  "مسار",
  "خارطه",
  "roadmap",
  "recommend",
  "suggest",
  "path",
  "هدف",
  "goal",
  "مبتدئ",
  "beginner",
  "من الصفر",
  "from scratch",
  "ابدأ منين",
  "من اين ابدا",
  "where to start",
];

const CODE_HINTS = [
  "كود",
  "مثال",
  "اكتب",
  "خطأ",
  "ايرور",
  "لا يعمل",
  "code",
  "example",
  "write",
  "error",
  "bug",
  "fix",
  "debug",
  "snippet",
];

function containsAny(normalized: string, hints: string[]): boolean {
  return hints.some((hint) => normalized.includes(normalize(hint)));
}

function looksLikePastedCode(text: string): boolean {
  return (
    /[{}();=<>]/.test(text) &&
    /\n|function|const|let|var|def |class |import|#include|<\/?[a-z]+>/i.test(
      text,
    )
  );
}

type Level = "beginner" | "intermediate" | "advanced" | null;

function detectLevel(normalized: string): Level {
  if (
    containsAny(normalized, [
      "مبتدئ",
      "من الصفر",
      "beginner",
      "scratch",
      "جديد",
    ])
  )
    return "beginner";
  if (containsAny(normalized, ["متقدم", "advanced", "احترافي", "professional"]))
    return "advanced";
  if (containsAny(normalized, ["متوسط", "intermediate"])) return "intermediate";
  return null;
}

function levelMatches(course: AssistantCourseEntry, level: Level): boolean {
  if (!level) return true;
  const text = normalize(`${course.levelAr} ${course.levelEn}`);
  if (level === "beginner")
    return text.includes("مبتدئ") || text.includes("beginner");
  if (level === "advanced")
    return text.includes("متقدم") || text.includes("advanced");
  return text.includes("متوسط") || text.includes("intermediate");
}

/** Pick the sentences from a lesson excerpt that best match the question. */
function bestSentences(body: string, query: string, max = 3): string[] {
  const tokens = expandTokens(tokenize(query));
  const sentences = body
    .split(/(?<=[.!؟?])\s+|\n+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 25);
  return sentences
    .map((sentence, order) => ({
      sentence,
      order,
      score: scoreText(sentence, tokens, 1),
    }))
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, max)
    .sort((a, b) => a.order - b.order)
    .map((item) => item.sentence);
}

const COPY = {
  ar: {
    fromLesson: (course: string, lesson: string) =>
      `من درس «${lesson}» في كورس ${course}:`,
    alsoUseful: "ودروس أخرى قريبة من سؤالك:",
    openLesson: "افتح الدرس",
    pathIntro: "بناءً على هدفك، هذا مسار مرتب من كورسات المنصة نفسها:",
    step: (n: number) => `الخطوة ${n}`,
    lessons: (n: number) => `${n} درسًا`,
    startFirst: "ابدأ من الدرس الأول",
    codeIntro: (lesson: string, course: string) =>
      `هذا مثال عملي من درس «${lesson}» في كورس ${course}، جرّبه وعدّله بنفسك:`,
    codeTip:
      "إذا ظهر لك خطأ، الصق رسالة الخطأ هنا وسأبحث لك عن الدرس الذي يعالجها. ويمكنك أيضًا فتح الدرس كاملًا لترى الشرح والتمرين والحل.",
    fallback:
      "لم أجد إجابة دقيقة داخل محتوى المنصة عن هذا السؤال بعد. جرّب صياغته بكلمات أبسط أو اذكر اسم التقنية، أو اختر أحد هذه المواضيع:",
    fallbackTopics: [
      "اقترح لي مسارًا لتعلم تطوير الويب من الصفر",
      "اشرح لي الحلقات في بايثون",
      "أريد تعلم الأمن السيبراني، من أين أبدأ؟",
      "مثال كود على الدوال في JavaScript",
    ],
    followLesson: (course: string) => [
      `ما الدرس التالي بعد هذا في ${course}؟`,
      `اقترح لي كورسات قريبة من ${course}`,
      "أعطني مثال كود من هذا الدرس",
    ],
    followPath: [
      "أنا مبتدئ تمامًا، هل هذا المسار مناسب؟",
      "كم درسًا في أول كورس؟",
      "اقترح مسارًا للأمن السيبراني",
    ],
  },
  en: {
    fromLesson: (course: string, lesson: string) =>
      `From the lesson “${lesson}” in the ${course} course:`,
    alsoUseful: "Other lessons close to your question:",
    openLesson: "Open lesson",
    pathIntro:
      "Based on your goal, here is an ordered path from the platform's own courses:",
    step: (n: number) => `Step ${n}`,
    lessons: (n: number) => `${n} lessons`,
    startFirst: "Start with the first lesson",
    codeIntro: (lesson: string, course: string) =>
      `Here is a practical example from “${lesson}” in the ${course} course — try it and tweak it:`,
    codeTip:
      "If you hit an error, paste the error message here and I will find the lesson that covers it. You can also open the full lesson for the explanation, exercise, and solution.",
    fallback:
      "I could not find a precise answer inside the platform's content for that yet. Try simpler words or name the technology, or pick one of these topics:",
    fallbackTopics: [
      "Suggest a path to learn web development from scratch",
      "Explain loops in Python",
      "I want to learn cybersecurity, where do I start?",
      "A code example of functions in JavaScript",
    ],
    followLesson: (course: string) => [
      `What is the next lesson after this in ${course}?`,
      `Suggest courses close to ${course}`,
      "Give me a code example from this lesson",
    ],
    followPath: [
      "I am a complete beginner, is this path right for me?",
      "How many lessons are in the first course?",
      "Suggest a cybersecurity path",
    ],
  },
} as const;

function lessonTitle(entry: AssistantLessonEntry, locale: AssistantLocale) {
  return locale === "ar" ? entry.titleAr : entry.titleEn;
}
function courseTitle(entry: AssistantCourseEntry, locale: AssistantLocale) {
  return locale === "ar" ? entry.titleAr : entry.titleEn;
}

/** Fraction of the question's meaningful tokens present in a lesson. */
function tokenCoverage(entry: AssistantLessonEntry, query: string): number {
  const tokens = tokenize(query);
  if (tokens.length === 0) return 0;
  const haystack = normalize(
    `${entry.titleAr} ${entry.titleEn} ${entry.courseTitleAr} ${entry.courseTitleEn} ${entry.summaryAr} ${entry.summaryEn} ${entry.bodyAr} ${entry.bodyEn}`,
  );
  const matched = tokens.filter(
    (token) =>
      haystack.includes(token) ||
      (SYNONYMS[token] ?? []).some((synonym) => haystack.includes(synonym)),
  );
  return matched.length / tokens.length;
}

function isConfident(entry: AssistantLessonEntry, query: string): boolean {
  const tokens = tokenize(query);
  return tokens.length < 3 || tokenCoverage(entry, query) >= 0.5;
}

function recommendAnswer(
  index: AssistantIndex,
  query: string,
  locale: AssistantLocale,
): AssistantAnswer | null {
  const copy = COPY[locale];
  const normalized = normalize(query);
  const level = detectLevel(normalized);
  const bySlug = new Map(index.courses.map((course) => [course.slug, course]));

  let slugs: string[] = [];
  let curated = false;
  for (const path of GOAL_PATHS) {
    if (
      path.keywords.some((keyword) => normalized.includes(normalize(keyword)))
    ) {
      slugs = path.slugs;
      curated = true;
      break;
    }
  }
  if (slugs.length === 0) {
    const found = searchCourses(index, query, 4);
    const tokens = tokenize(query);
    const top = found[0]?.entry;
    const haystack = top
      ? normalize(
          `${top.titleAr} ${top.titleEn} ${top.descriptionAr} ${top.descriptionEn} ${top.roadmapAr.join(" ")} ${top.roadmapEn.join(" ")}`,
        )
      : "";
    const coverage =
      tokens.length === 0
        ? 0
        : tokens.filter(
            (token) =>
              haystack.includes(token) ||
              (SYNONYMS[token] ?? []).some((synonym) =>
                haystack.includes(synonym),
              ),
          ).length / tokens.length;
    if (tokens.length >= 3 && coverage < 0.5) return null;
    slugs = found.map((item) => item.entry.slug);
  }
  let courses = slugs
    .map((slug) => bySlug.get(slug))
    .filter((course): course is AssistantCourseEntry => Boolean(course));
  if (level && !curated && courses.length > 1) {
    const filtered = courses.filter((course) => levelMatches(course, level));
    if (filtered.length > 0) courses = filtered;
  }
  courses = courses.slice(0, 5);
  if (courses.length === 0) return null;

  return {
    intent: "recommend",
    paragraphs: [
      copy.pathIntro,
      ...courses.map(
        (course, i) =>
          `${copy.step(i + 1)}: ${courseTitle(course, locale)} — ${
            locale === "ar" ? course.descriptionAr : course.descriptionEn
          } (${locale === "ar" ? course.levelAr : course.levelEn} · ${copy.lessons(course.lessonCount)})`,
      ),
    ],
    links: [
      ...courses.map((course) => ({
        label: courseTitle(course, locale),
        href: course.href,
        hint: copy.lessons(course.lessonCount),
      })),
      { label: copy.startFirst, href: courses[0].firstLessonHref },
    ],
    followUps: [...copy.followPath],
  };
}

function codeAnswer(
  index: AssistantIndex,
  query: string,
  locale: AssistantLocale,
): AssistantAnswer | null {
  const copy = COPY[locale];
  const results = searchLessons(index, query, 6).filter(
    (item) => item.entry.code.trim().length > 0,
  );
  const best = results[0];
  if (!best || !isConfident(best.entry, query)) return null;
  const entry = best.entry;
  const course = locale === "ar" ? entry.courseTitleAr : entry.courseTitleEn;
  return {
    intent: "code",
    paragraphs: [
      copy.codeIntro(lessonTitle(entry, locale), course),
      locale === "ar" ? entry.summaryAr : entry.summaryEn,
      copy.codeTip,
    ],
    links: [
      {
        label: `${copy.openLesson}: ${lessonTitle(entry, locale)}`,
        href: entry.href,
      },
      ...results.slice(1, 3).map((item) => ({
        label: lessonTitle(item.entry, locale),
        href: item.entry.href,
        hint:
          locale === "ar" ? item.entry.courseTitleAr : item.entry.courseTitleEn,
      })),
    ],
    code: {
      language: entry.codeLanguage || "text",
      code: entry.code.trim(),
      caption: lessonTitle(entry, locale),
    },
    followUps: [...copy.followLesson(course)],
  };
}

function lessonAnswer(
  index: AssistantIndex,
  query: string,
  locale: AssistantLocale,
): AssistantAnswer | null {
  const copy = COPY[locale];
  const results = searchLessons(index, query, 4);
  const best = results[0];
  if (!best || !isConfident(best.entry, query)) return null;
  const entry = best.entry;
  const course = locale === "ar" ? entry.courseTitleAr : entry.courseTitleEn;
  const body = locale === "ar" ? entry.bodyAr : entry.bodyEn;
  const sentences = bestSentences(body, query);
  const paragraphs = [
    copy.fromLesson(course, lessonTitle(entry, locale)),
    locale === "ar" ? entry.summaryAr : entry.summaryEn,
    ...sentences,
  ].filter(Boolean);
  if (results.length > 1) paragraphs.push(copy.alsoUseful);
  return {
    intent: "lesson",
    paragraphs,
    links: results.map((item) => ({
      label: lessonTitle(item.entry, locale),
      href: item.entry.href,
      hint:
        locale === "ar" ? item.entry.courseTitleAr : item.entry.courseTitleEn,
    })),
    code: entry.code.trim()
      ? {
          language: entry.codeLanguage || "text",
          code: entry.code.trim(),
          caption: lessonTitle(entry, locale),
        }
      : undefined,
    followUps: [...copy.followLesson(course)],
  };
}

export function answerQuestion(
  index: AssistantIndex,
  query: string,
  locale: AssistantLocale,
): AssistantAnswer {
  const copy = COPY[locale];
  const normalized = normalize(query);
  const wantsRecommendation = containsAny(normalized, RECOMMEND_HINTS);
  const wantsCode =
    containsAny(normalized, CODE_HINTS) || looksLikePastedCode(query);

  const answer =
    (wantsRecommendation && recommendAnswer(index, query, locale)) ||
    (wantsCode && codeAnswer(index, query, locale)) ||
    lessonAnswer(index, query, locale) ||
    recommendAnswer(index, query, locale);

  if (answer) return answer;
  return {
    intent: "fallback",
    paragraphs: [copy.fallback],
    links: [],
    followUps: [...copy.fallbackTopics],
  };
}

/** Hard cap shared with the chat input; enforced again here and server-side. */
export const MAX_ASSISTANT_QUESTION_LENGTH = 500;

/**
 * Optional remote upgrade path. When NEXT_PUBLIC_ASSISTANT_API_URL points to
 * the platform owner's own backend proxy, only { question, locale } is sent
 * there. The proxy retrieves trusted lesson excerpts itself — the browser
 * must never supply "context", or anyone could inject fake excerpts into
 * the model's prompt. The proxy — never the browser — holds any model API
 * key. Any failure silently falls back to the local answer above.
 */
export async function answerWithOptionalRemote(
  index: AssistantIndex,
  query: string,
  locale: AssistantLocale,
): Promise<AssistantAnswer> {
  const question = query.trim().slice(0, MAX_ASSISTANT_QUESTION_LENGTH);
  const local = answerQuestion(index, question, locale);
  const endpoint = process.env.NEXT_PUBLIC_ASSISTANT_API_URL;
  if (!endpoint || !question) return local;
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, locale }),
    });
    if (!response.ok) return local;
    const data = (await response.json()) as { answer?: unknown };
    if (typeof data.answer !== "string" || !data.answer.trim()) return local;
    return {
      ...local,
      paragraphs: [data.answer.trim(), ...local.paragraphs.slice(1)],
    };
  } catch {
    return local;
  }
}
