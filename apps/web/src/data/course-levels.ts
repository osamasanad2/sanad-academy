import type { LocalizedText } from "@/data/course-types";

/**
 * Honest entry levels for every catalog course and intensive program.
 *
 * - "absolute-zero": no background at all. Day Zero, computational
 *   thinking, the computer-science introduction, HTML, mathematics
 *   foundations, and the introductory intensive programs.
 * - "programming-beginner": a first programming language or first
 *   application course (CSS after HTML, Python, JavaScript, SQL,
 *   Git after a first project, and the other first languages).
 * - "specialty-beginner": beginner in that specialty only. The
 *   explicit prerequisites below are required first; these courses
 *   must never be marketed as "from zero" with no background.
 *
 * Guard: `node scripts/check-course-levels.mjs` from apps/web.
 */
export type BeginnerLevel =
  "absolute-zero" | "programming-beginner" | "specialty-beginner";

export type CourseLevelInfo = {
  level: BeginnerLevel;
  /** Courses to finish first (preferred order for the two entry levels). */
  prerequisiteSlugs?: string[];
  /** Explicit requirement that course slugs alone cannot express. */
  prerequisiteNote?: LocalizedText;
  /** Guided path (see guided-paths.ts) that orders the prerequisites. */
  pathSlug: string;
};

export const beginnerLevelLabels: Record<BeginnerLevel, LocalizedText> = {
  "absolute-zero": { ar: "من الصفر المطلق", en: "Absolute zero" },
  "programming-beginner": {
    ar: "مبتدئ برمجة وتطبيق",
    en: "Programming & application beginner",
  },
  "specialty-beginner": {
    ar: "مبتدئ في التخصص",
    en: "Specialty beginner",
  },
};

export const courseLevels: Record<string, CourseLevelInfo> = {
  // web-development
  "day-zero": { level: "absolute-zero", pathSlug: "web-development" },
  html: {
    level: "absolute-zero",
    prerequisiteSlugs: ["day-zero"],
    pathSlug: "web-development",
  },
  css: {
    level: "programming-beginner",
    prerequisiteSlugs: ["html"],
    pathSlug: "web-development",
  },
  "tailwind-css": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["html", "css"],
    pathSlug: "web-development",
  },
  javascript: {
    level: "programming-beginner",
    prerequisiteSlugs: ["html", "css"],
    pathSlug: "web-development",
  },
  typescript: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["javascript"],
    pathSlug: "web-development",
  },
  react: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["javascript", "typescript"],
    pathSlug: "web-development",
  },
  angular: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["typescript", "html", "css"],
    pathSlug: "web-development",
  },
  vue: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["html", "css", "javascript"],
    pathSlug: "web-development",
  },
  nextjs: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["react"],
    pathSlug: "web-development",
  },
  nodejs: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["javascript"],
    pathSlug: "web-development",
  },
  nestjs: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["nodejs", "typescript"],
    pathSlug: "web-development",
  },
  django: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["python"],
    pathSlug: "web-development",
  },
  "rest-openapi": {
    level: "specialty-beginner",
    prerequisiteNote: {
      ar: "لغة خلفية واحدة على الأقل (Node.js أو Python أو PHP)",
      en: "At least one backend language (Node.js, Python, or PHP)",
    },
    pathSlug: "web-development",
  },
  graphql: {
    level: "specialty-beginner",
    prerequisiteNote: {
      ar: "لغة خلفية واحدة على الأقل (Node.js أو Python أو PHP)",
      en: "At least one backend language (Node.js, Python, or PHP)",
    },
    pathSlug: "web-development",
  },
  laravel: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["php"],
    pathSlug: "web-development",
  },
  "web-performance": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["html", "css", "javascript"],
    pathSlug: "web-development",
  },
  // design-user-experience
  "ui-ux-design": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["day-zero"],
    prerequisiteNote: {
      ar: "أساسيات استخدام الحاسوب والمتصفح",
      en: "Basic computer and browser use",
    },
    pathSlug: "design-user-experience",
  },
  // mobile-desktop-apps
  flutter: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["dart"],
    pathSlug: "mobile-desktop-apps",
  },
  "react-native": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["react", "typescript"],
    pathSlug: "mobile-desktop-apps",
  },
  "android-kotlin": {
    level: "specialty-beginner",
    prerequisiteNote: {
      ar: "أساسيات برمجة بلغة أولى واحدة",
      en: "Programming basics in one first language",
    },
    pathSlug: "mobile-desktop-apps",
  },
  tauri: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["rust", "javascript"],
    pathSlug: "mobile-desktop-apps",
  },
  "ios-swift": {
    level: "specialty-beginner",
    prerequisiteNote: {
      ar: "أساسيات برمجة بلغة أولى واحدة وجهاز Mac",
      en: "Programming basics in one first language and a Mac",
    },
    pathSlug: "mobile-desktop-apps",
  },
  // programming-languages
  python: {
    level: "programming-beginner",
    prerequisiteSlugs: ["computational-thinking"],
    pathSlug: "programming-languages",
  },
  java: {
    level: "programming-beginner",
    prerequisiteSlugs: ["computational-thinking"],
    pathSlug: "programming-languages",
  },
  "c-programming": {
    level: "programming-beginner",
    prerequisiteSlugs: ["computational-thinking"],
    pathSlug: "programming-languages",
  },
  cpp: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["c-programming"],
    prerequisiteNote: {
      ar: "أو أساسيات برمجة قوية بلغة أخرى",
      en: "Or strong programming basics in another language",
    },
    pathSlug: "programming-languages",
  },
  csharp: {
    level: "programming-beginner",
    prerequisiteSlugs: ["computational-thinking"],
    pathSlug: "programming-languages",
  },
  go: {
    level: "specialty-beginner",
    prerequisiteNote: {
      ar: "أساسيات برمجة بلغة أولى واحدة (Python أو JavaScript أو Java)",
      en: "Programming basics in one first language (Python, JavaScript, or Java)",
    },
    pathSlug: "programming-languages",
  },
  rust: {
    level: "specialty-beginner",
    prerequisiteNote: {
      ar: "أساسيات برمجة بلغة أولى واحدة (Python أو JavaScript أو C)",
      en: "Programming basics in one first language (Python, JavaScript, or C)",
    },
    pathSlug: "programming-languages",
  },
  php: {
    level: "programming-beginner",
    prerequisiteSlugs: ["html"],
    pathSlug: "programming-languages",
  },
  dart: {
    level: "programming-beginner",
    prerequisiteSlugs: ["computational-thinking"],
    pathSlug: "programming-languages",
  },
  // computer-science
  "computer-science-foundations": {
    level: "absolute-zero",
    prerequisiteSlugs: ["day-zero"],
    pathSlug: "computer-science",
  },
  "computational-thinking": {
    level: "absolute-zero",
    prerequisiteSlugs: ["computer-science-foundations"],
    pathSlug: "computer-science",
  },
  algorithms: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["computational-thinking"],
    prerequisiteNote: {
      ar: "ولغة برمجة أولى واحدة",
      en: "And one first programming language",
    },
    pathSlug: "computer-science",
  },
  "data-structures": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["python", "algorithms"],
    pathSlug: "computer-science",
  },
  "computer-architecture": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["computer-science-foundations"],
    pathSlug: "computer-science",
  },
  compilers: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["data-structures"],
    prerequisiteNote: {
      ar: "ولغة برمجة واحدة على الأقل",
      en: "And at least one programming language",
    },
    pathSlug: "computer-science",
  },
  "assembly-fundamentals": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["computer-architecture"],
    pathSlug: "computer-science",
  },
  // mathematics
  "math-foundations": { level: "absolute-zero", pathSlug: "mathematics" },
  "discrete-math": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["math-foundations"],
    pathSlug: "mathematics",
  },
  logic: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["math-foundations"],
    pathSlug: "mathematics",
  },
  "linear-algebra": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["math-foundations"],
    pathSlug: "mathematics",
  },
  "probability-statistics": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["math-foundations"],
    pathSlug: "mathematics",
  },
  calculus: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["math-foundations"],
    pathSlug: "mathematics",
  },
  "optimization-math": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["linear-algebra", "calculus"],
    prerequisiteNote: { ar: "وأساسيات Python", en: "And Python basics" },
    pathSlug: "mathematics",
  },
  // operating-systems
  linux: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["day-zero"],
    prerequisiteNote: {
      ar: "أساسيات استخدام الحاسوب؛ ويفيدك أساسيات الشبكات",
      en: "Basic computer use; networking fundamentals help",
    },
    pathSlug: "operating-systems",
  },
  "operating-systems": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["linux"],
    prerequisiteNote: { ar: "وأساسيات لغة C", en: "And C basics" },
    pathSlug: "operating-systems",
  },
  "windows-security": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["operating-systems", "cybersecurity-foundations"],
    pathSlug: "operating-systems",
  },
  // networking
  "networking-fundamentals": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["day-zero"],
    prerequisiteNote: {
      ar: "أساسيات استخدام الحاسوب والمتصفح",
      en: "Basic computer and browser use",
    },
    pathSlug: "networking",
  },
  ccna: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["networking-fundamentals"],
    pathSlug: "networking",
  },
  ccnp: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["ccna"],
    pathSlug: "networking",
  },
  // cybersecurity
  "cybersecurity-foundations": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["networking-fundamentals", "linux"],
    pathSlug: "cybersecurity",
  },
  "web-security": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["javascript", "networking-fundamentals"],
    pathSlug: "cybersecurity",
  },
  "ethical-security-labs": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["cybersecurity-foundations", "linux"],
    pathSlug: "cybersecurity",
  },
  "soc-incident-response": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["cybersecurity-foundations", "networking-fundamentals"],
    pathSlug: "cybersecurity",
  },
  cryptography: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["discrete-math"],
    prerequisiteNote: { ar: "وأساسيات Python", en: "And Python basics" },
    pathSlug: "cybersecurity",
  },
  "cloud-security": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["cloud-fundamentals", "cybersecurity-foundations"],
    pathSlug: "cybersecurity",
  },
  "network-security": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["networking-fundamentals", "cybersecurity-foundations"],
    pathSlug: "cybersecurity",
  },
  "identity-access-management": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["cybersecurity-foundations", "web-security"],
    pathSlug: "cybersecurity",
  },
  "blue-team-detection": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["soc-incident-response"],
    pathSlug: "cybersecurity",
  },
  "digital-forensics": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["operating-systems", "cybersecurity-foundations"],
    pathSlug: "cybersecurity",
  },
  "malware-analysis": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["assembly-fundamentals", "operating-systems"],
    pathSlug: "cybersecurity",
  },
  "red-team": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["ethical-security-labs", "network-security"],
    pathSlug: "cybersecurity",
  },
  devsecops: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["docker", "ci-cd"],
    pathSlug: "cybersecurity",
  },
  grc: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["cybersecurity-foundations"],
    pathSlug: "cybersecurity",
  },
  // databases
  sql: {
    level: "programming-beginner",
    prerequisiteSlugs: ["day-zero"],
    pathSlug: "databases",
  },
  "database-fundamentals": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["sql"],
    pathSlug: "databases",
  },
  postgresql: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["sql", "database-fundamentals"],
    pathSlug: "databases",
  },
  mongodb: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["database-fundamentals"],
    prerequisiteNote: {
      ar: "وأساسيات JavaScript أو Python",
      en: "And JavaScript or Python basics",
    },
    pathSlug: "databases",
  },
  // data-analysis
  "excel-data-analysis": {
    level: "programming-beginner",
    prerequisiteSlugs: ["day-zero"],
    pathSlug: "data-analysis",
  },
  "data-analysis": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["python", "sql"],
    pathSlug: "data-analysis",
  },
  "data-visualization": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["data-analysis"],
    pathSlug: "data-analysis",
  },
  "power-bi": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["excel-data-analysis", "data-analysis"],
    pathSlug: "data-analysis",
  },
  tableau: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["data-analysis", "data-visualization"],
    pathSlug: "data-analysis",
  },
  "data-science": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["python", "sql", "probability-statistics"],
    pathSlug: "data-analysis",
  },
  "business-intelligence": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["sql", "data-analysis"],
    pathSlug: "data-analysis",
  },
  "data-engineering": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["python", "sql", "database-fundamentals"],
    pathSlug: "data-analysis",
  },
  "data-warehousing": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["sql", "database-fundamentals"],
    pathSlug: "data-analysis",
  },
  "big-data-spark": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["python", "data-engineering"],
    pathSlug: "data-analysis",
  },
  "kafka-streaming": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["python", "data-engineering"],
    pathSlug: "data-analysis",
  },
  "modern-data-stack": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["sql", "data-engineering"],
    pathSlug: "data-analysis",
  },
  "data-governance": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["database-fundamentals", "data-analysis"],
    pathSlug: "data-analysis",
  },
  // artificial-intelligence
  "ai-fundamentals": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["python", "math-foundations"],
    pathSlug: "artificial-intelligence",
  },
  "machine-learning": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["python", "linear-algebra", "probability-statistics"],
    pathSlug: "artificial-intelligence",
  },
  "deep-learning": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["machine-learning"],
    pathSlug: "artificial-intelligence",
  },
  "generative-ai": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["deep-learning"],
    pathSlug: "artificial-intelligence",
  },
  "natural-language-processing": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["machine-learning"],
    pathSlug: "artificial-intelligence",
  },
  "computer-vision": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["deep-learning"],
    pathSlug: "artificial-intelligence",
  },
  "transformers-llms": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["deep-learning", "natural-language-processing"],
    pathSlug: "artificial-intelligence",
  },
  "rag-systems": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["python", "transformers-llms"],
    pathSlug: "artificial-intelligence",
  },
  "ai-agents": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["python", "rag-systems"],
    pathSlug: "artificial-intelligence",
  },
  "reinforcement-learning": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["machine-learning", "probability-statistics"],
    pathSlug: "artificial-intelligence",
  },
  mlops: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["machine-learning", "docker", "git-github"],
    pathSlug: "artificial-intelligence",
  },
  "ai-safety-ethics": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["ai-fundamentals", "machine-learning"],
    pathSlug: "artificial-intelligence",
  },
  "ai-research": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["machine-learning", "deep-learning"],
    pathSlug: "artificial-intelligence",
  },
  // cloud-computing
  "cloud-fundamentals": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["networking-fundamentals", "linux"],
    pathSlug: "cloud-computing",
  },
  aws: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["cloud-fundamentals", "linux"],
    pathSlug: "cloud-computing",
  },
  azure: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["cloud-fundamentals", "linux"],
    pathSlug: "cloud-computing",
  },
  "google-cloud": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["cloud-fundamentals", "linux"],
    pathSlug: "cloud-computing",
  },
  // devops-reliability
  docker: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["linux", "git-github"],
    pathSlug: "devops-reliability",
  },
  "ci-cd": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["git-github", "docker"],
    pathSlug: "devops-reliability",
  },
  kubernetes: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["docker", "linux"],
    pathSlug: "devops-reliability",
  },
  terraform: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["cloud-fundamentals", "linux"],
    pathSlug: "devops-reliability",
  },
  ansible: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["linux"],
    pathSlug: "devops-reliability",
  },
  observability: {
    level: "specialty-beginner",
    prerequisiteSlugs: ["kubernetes", "linux"],
    pathSlug: "devops-reliability",
  },
  "platform-engineering": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["kubernetes", "ci-cd"],
    pathSlug: "devops-reliability",
  },
  "site-reliability-engineering": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["linux", "observability"],
    pathSlug: "devops-reliability",
  },
  // software-engineering
  "software-engineering": {
    level: "specialty-beginner",
    prerequisiteNote: {
      ar: "أساسيات برمجة بلغة أولى واحدة ومشروع صغير منجز",
      en: "Programming basics in one first language and one finished small project",
    },
    pathSlug: "software-engineering",
  },
  "object-oriented-programming": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["python"],
    pathSlug: "software-engineering",
  },
  "design-patterns": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["object-oriented-programming"],
    pathSlug: "software-engineering",
  },
  "software-architecture": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["object-oriented-programming", "software-engineering"],
    pathSlug: "software-engineering",
  },
  "system-design": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["database-fundamentals", "networking-fundamentals"],
    prerequisiteNote: {
      ar: "وأساسيات بناء خدمة خلفية واحدة",
      en: "And experience building one backend service",
    },
    pathSlug: "software-engineering",
  },
  agile: {
    level: "specialty-beginner",
    prerequisiteNote: {
      ar: "خبرة بناء برمجية أو عمل ضمن فريق",
      en: "Software-building or team experience",
    },
    pathSlug: "software-engineering",
  },
  "git-github": {
    level: "programming-beginner",
    prerequisiteSlugs: ["html"],
    prerequisiteNote: {
      ar: "بعد أول مشروع صغير تبنيه بنفسك",
      en: "After a first small project you build yourself",
    },
    pathSlug: "software-engineering",
  },
  // software-testing
  "software-testing": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["day-zero"],
    prerequisiteNote: {
      ar: "أساسيات استخدام الحاسوب؛ ويفيدك أساسيات برمجة",
      en: "Basic computer use; programming basics help",
    },
    pathSlug: "software-testing",
  },
  "test-automation": {
    level: "specialty-beginner",
    prerequisiteSlugs: ["javascript"],
    prerequisiteNote: {
      ar: "أو TypeScript بعد JavaScript",
      en: "Or TypeScript after JavaScript",
    },
    pathSlug: "software-testing",
  },
  // intensive-programs
  "english-for-ai": {
    level: "absolute-zero",
    prerequisiteNote: {
      ar: "إنجليزية مدرسية أساسية",
      en: "Basic school English",
    },
    pathSlug: "intensive-programs",
  },
  // intensive programs (mini courses)
  "vibe-coding": { level: "absolute-zero", pathSlug: "intensive-programs" },
  antigravity: { level: "absolute-zero", pathSlug: "intensive-programs" },
  "ai-website": { level: "absolute-zero", pathSlug: "intensive-programs" },
  "ai-income": { level: "absolute-zero", pathSlug: "intensive-programs" },
  "claude-code": { level: "absolute-zero", pathSlug: "intensive-programs" },
  automation: { level: "absolute-zero", pathSlug: "intensive-programs" },
  "ai-design": { level: "absolute-zero", pathSlug: "intensive-programs" },
};

/** The four first gateways shown to a total beginner on /courses. */
export type BeginnerGateway = {
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  /** Existing guided path for this gateway (/paths#path-<slug>). */
  pathSlug: string;
  /** First course to open inside the gateway. */
  firstCourseSlug: string;
};

export const beginnerGateways: BeginnerGateway[] = [
  {
    slug: "computer-logic",
    title: { ar: "تأسيس الحاسوب والمنطق", en: "Computer & logic foundations" },
    description: {
      ar: "افهم كيف يعمل الحاسوب وفكّر كمبرمج قبل أن تكتب أول سطر شيفرة.",
      en: "Understand how a computer works and think like a programmer before writing your first line of code.",
    },
    pathSlug: "computer-science",
    firstCourseSlug: "computer-science-foundations",
  },
  {
    slug: "web-development",
    title: { ar: "تطوير الويب من الصفر", en: "Web development from zero" },
    description: {
      ar: "ابنِ صفحات ومواقع حقيقية: HTML ثم CSS ثم JavaScript بترتيبها.",
      en: "Build real pages and websites: HTML, then CSS, then JavaScript, in order.",
    },
    pathSlug: "web-development",
    firstCourseSlug: "html",
  },
  {
    slug: "programming-data",
    title: { ar: "البرمجة والبيانات", en: "Programming & data" },
    description: {
      ar: "تعلّم لغة أولى سهلة البداية (Python) ثم SQL والتعامل مع البيانات.",
      en: "Learn an easy first language (Python), then SQL and working with data.",
    },
    pathSlug: "programming-languages",
    firstCourseSlug: "python",
  },
  {
    slug: "networking-security",
    title: { ar: "الشبكات والأمن", en: "Networking & security" },
    description: {
      ar: "افهم الشبكات أولًا، ثم ادخل الأمن السيبراني بترتيبه الصحيح لا بالقفز.",
      en: "Understand networks first, then enter cybersecurity in its correct order, without skipping.",
    },
    pathSlug: "networking",
    firstCourseSlug: "networking-fundamentals",
  },
];
