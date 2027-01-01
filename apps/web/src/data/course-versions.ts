import type { LocalizedText } from "@/data/course-types";

/**
 * Curriculum version / compatibility notices shown atop each course page.
 * Specific entries were verified against official sources on the date in
 * `checked` (see docs/curriculum-versions.md). Courses without a specific
 * entry fall back to their catalog language label with an honest generic
 * notice — no unverified "latest version" is ever asserted.
 */
export type CourseVersionNotice = {
  /** Version the course content targets. */
  curriculum: LocalizedText;
  /** Verified current version / support state, when known. */
  current?: LocalizedText;
  /** What the student should install / watch for. */
  guidance: LocalizedText;
  checked: string;
};

const CHECKED = "2026-12-31";

export const courseVersionNotices: Record<string, CourseVersionNotice> = {
  ccna: {
    curriculum: { ar: "منهج CCNA 200-301 v1.1", en: "CCNA 200-301 v1.1 syllabus" },
    current: {
      ar: "v1.1 هو الحالي حتى 2 فبراير 2027؛ v2.0 يبدأ 3 فبراير 2027",
      en: "v1.1 is current until 2 February 2027; v2.0 starts 3 February 2027",
    },
    guidance: {
      ar: "هذا الكورس لا يدّعي تغطية v2.0. إن كان اختبارك من 3 فبراير 2027 فراجع موضوعات Cisco الرسمية لـv2.0 بجانب هذا الكورس.",
      en: "This course does not claim v2.0 coverage. If you test from 3 February 2027, review Cisco's official v2.0 topics alongside it.",
    },
    checked: CHECKED,
  },
  angular: {
    curriculum: { ar: "Angular 19", en: "Angular 19" },
    current: {
      ar: "المدعوم رسميًا: Angular 22 (نشط) و21 (دعم طويل LTS)؛ 19 غير مدعوم",
      en: "Officially supported: Angular 22 (active) and 21 (LTS); 19 is unsupported",
    },
    guidance: {
      ar: "للمشاريع الجديدة ثبّت Angular 22 مع Node.js متوافق؛ مفاهيم الكورس تنطبق، وبعض الواجهات قد تختلف في التفاصيل.",
      en: "Install Angular 22 with a compatible Node.js for new projects; course concepts apply, some APIs may differ in detail.",
    },
    checked: CHECKED,
  },
  laravel: {
    curriculum: { ar: "Laravel 11/12", en: "Laravel 11/12" },
    current: {
      ar: "Laravel 13 هو الحالي (صدر 17 مارس 2026، يتطلب PHP 8.3+)",
      en: "Laravel 13 is current (released 17 March 2026, requires PHP 8.3+)",
    },
    guidance: {
      ar: "ابدأ مشاريعك الجديدة بـLaravel 13؛ بنية الكورس ومفاهيمه تنتقل إليه مباشرة.",
      en: "Start new projects on Laravel 13; this course's structure and concepts transfer directly.",
    },
    checked: CHECKED,
  },
  django: {
    curriculum: { ar: "Django 5.x (مثبّت عمدًا لاتساق الدروس)", en: "Django 5.x (deliberately pinned for lesson consistency)" },
    current: {
      ar: "أحدث إصدار رسمي Django 6.1.4؛ و5.2 LTS مدعوم موسّعًا حتى أبريل 2028",
      en: "Latest official release is Django 6.1.4; 5.2 LTS has extended support until April 2028",
    },
    guidance: {
      ar: "اتبع تثبيت الدروس داخل الكورس، واستخدم أحدث إصدار رسمي لمشاريعك خارجه مع قراءة ملاحظات الإصدار.",
      en: "Follow the lesson pin inside the course; use the latest official release for outside projects and read its release notes.",
    },
    checked: CHECKED,
  },
  nodejs: {
    curriculum: { ar: "Node.js 22 LTS", en: "Node.js 22 LTS" },
    current: {
      ar: "خطوط LTS المدعومة: 22 و24 و26؛ أحدثها 26، و27 ما يزال Alpha",
      en: "Supported LTS lines: 22, 24, and 26; 26 is newest, 27 is still Alpha",
    },
    guidance: {
      ar: "22 ما يزال مدعومًا، لكن فضّل أحدث LTS (26) للمشاريع الجديدة؛ مفاهيم الكورس تنطبق عليه.",
      en: "22 remains supported, but prefer the newest LTS (26) for new projects; course concepts apply to it.",
    },
    checked: CHECKED,
  },
  java: {
    curriculum: { ar: "Java 21 LTS", en: "Java 21 LTS" },
    current: {
      ar: "أحدث LTS هو JDK 25، وأحدث إصدار عمومًا JDK 27",
      en: "Latest LTS is JDK 25; latest release overall is JDK 27",
    },
    guidance: {
      ar: "ثبّت JDK 25 LTS للمشاريع الجديدة؛ أساسيات الكورس تنطبق عليه.",
      en: "Install JDK 25 LTS for new projects; this course's fundamentals apply to it.",
    },
    checked: CHECKED,
  },
  csharp: {
    curriculum: { ar: "C# 12/13 على .NET 8/9 (كُتب المحتوى عليهما)", en: "C# 12/13 on .NET 8/9 (content written on them)" },
    current: {
      ar: "انتهى دعم .NET 8 و9 في 10 نوفمبر 2026؛ المدعوم .NET 10 (LTS) و11 (STS)",
      en: ".NET 8 and 9 support ended 10 November 2026; supported: .NET 10 (LTS) and 11 (STS)",
    },
    guidance: {
      ar: "ثبّت .NET 10 LTS واستهدف net10.0 في مشاريعك الجديدة؛ الأمثلة والمفاهيم هنا تنطبق عليه. ملاحظة: .NET 9 كان STS لا LTS.",
      en: "Install .NET 10 LTS and target net10.0 in new projects; examples and concepts here apply. Note: .NET 9 was STS, not LTS.",
    },
    checked: CHECKED,
  },
  go: {
    curriculum: { ar: "Go 1.23+", en: "Go 1.23+" },
    current: {
      ar: "أحدث إصدار مستقر Go 1.27.5 (8 ديسمبر 2026)؛ و1.26 ما يزال يتلقى إصلاحات أمنية",
      en: "Latest stable is Go 1.27.5 (8 December 2026); 1.26 still receives security fixes",
    },
    guidance: {
      ar: "ثبّت أحدث Go مستقر؛ أمثلة الكورس بالمكتبة القياسية تعمل عليه دون تغيير.",
      en: "Install the latest stable Go; this course's standard-library examples run on it unchanged.",
    },
    checked: CHECKED,
  },
  rust: {
    curriculum: { ar: "Rust 2021 (edition)", en: "Rust 2021 edition" },
    current: {
      ar: "أحدث مستقر Rust 1.101.0 (24 ديسمبر 2026)",
      en: "Latest stable is Rust 1.101.0 (24 December 2026)",
    },
    guidance: {
      ar: "حدّث بـrustup update stable؛ أمثلة الكورس بالمكتبة القياسية متوافقة.",
      en: "Update with rustup update stable; this course's standard-library examples are compatible.",
    },
    checked: CHECKED,
  },
  tauri: {
    curriculum: { ar: "Tauri 2 مع Rust وTypeScript", en: "Tauri 2 with Rust and TypeScript" },
    current: {
      ar: "نواة Rust على أحدث مستقر (1.101.0)؛ تحقق من إصدار Tauri CLI عند إنشاء المشروع",
      en: "Rust core on latest stable (1.101.0); check the Tauri CLI version when creating a project",
    },
    guidance: {
      ar: "أنشئ المشروع بأحدث create-tauri-app، وطابق أسماء الصلاحيات مع توثيق Tauri 2 الرسمي.",
      en: "Create projects with the latest create-tauri-app and match permission names to the official Tauri 2 docs.",
    },
    checked: CHECKED,
  },
  python: {
    curriculum: { ar: "Python 3", en: "Python 3" },
    current: {
      ar: "أحدث إصدار Python 3.15.3 (8 ديسمبر 2026)؛ و3.14.11 للفرع السابق",
      en: "Latest release is Python 3.15.3 (8 December 2026); 3.14.11 for the previous line",
    },
    guidance: {
      ar: "ثبّت أحدث Python 3 مستقر؛ أمثلة الكورس لا تعتمد على ميزات تجريبية.",
      en: "Install the latest stable Python 3; course examples avoid experimental features.",
    },
    checked: CHECKED,
  },
  react: {
    curriculum: { ar: "React 19", en: "React 19" },
    current: {
      ar: "أحدث مستقر React 19.3.1",
      en: "Latest stable is React 19.3.1",
    },
    guidance: {
      ar: "استخدم أحدث React 19.x في مشاريعك؛ مفاهيم الكورس مطابقة لهذا الخط.",
      en: "Use the latest React 19.x in projects; course concepts match this line.",
    },
    checked: CHECKED,
  },
  nextjs: {
    curriculum: { ar: "Next.js (App Router)", en: "Next.js (App Router)" },
    current: {
      ar: "أحدث مستقر Next.js 16.5.3",
      en: "Latest stable is Next.js 16.5.3",
    },
    guidance: {
      ar: "أنشئ المشاريع بأحدث Next.js 16.x وانتبه لملاحظات الترقية عند أي إصدار رئيسي جديد.",
      en: "Create projects with the latest Next.js 16.x and watch upgrade notes at each new major.",
    },
    checked: CHECKED,
  },
  vue: {
    curriculum: { ar: "Vue 3", en: "Vue 3" },
    current: {
      ar: "أحدث مستقر Vue 3.5.48؛ و3.6 ما يزال مرشح إصدار (RC)",
      en: "Latest stable is Vue 3.5.48; 3.6 is still a release candidate",
    },
    guidance: {
      ar: "استخدم Vue 3.5.x المستقر في الإنتاج، ولا تعتمد 3.6 قبل صدوره النهائي.",
      en: "Use stable Vue 3.5.x in production; do not depend on 3.6 before its final release.",
    },
    checked: CHECKED,
  },
  typescript: {
    curriculum: { ar: "TypeScript 5", en: "TypeScript 5" },
    current: {
      ar: "أحدث مستقر TypeScript 7.1.2؛ بعض الأدوات ما تزال تحتاج TypeScript 6 بجانبه",
      en: "Latest stable is TypeScript 7.1.2; some tools still need TypeScript 6 beside it",
    },
    guidance: {
      ar: "مفاهيم الأنواع في الكورس تنطبق على 6 و7؛ تحقق من توافق إطارك (Angular/Vue/NestJS) قبل الترقية إلى 7.",
      en: "Type concepts here apply to 6 and 7; check your framework's compatibility (Angular/Vue/NestJS) before upgrading to 7.",
    },
    checked: CHECKED,
  },
  cpp: {
    curriculum: { ar: "C++20/23", en: "C++20/23" },
    current: {
      ar: "C++23 هو المعيار المنشور الأحدث عمليًا؛ دعم المترجمات يتفاوت في ميزاته",
      en: "C++23 is the latest published standard in practice; compiler support varies by feature",
    },
    guidance: {
      ar: "ترجم أمثلة الكورس بـ-std=c++20 مع -Wall -Wextra؛ ما يحتاج C++23 موسوم صراحة في درسه.",
      en: "Compile course examples with -std=c++20 and -Wall -Wextra; anything needing C++23 is marked in its lesson.",
    },
    checked: CHECKED,
  },
};

export function getCourseVersionNotice(
  slug: string,
  languageLabel: string | undefined,
): CourseVersionNotice {
  const specific = courseVersionNotices[slug];
  if (specific) return specific;
  return {
    curriculum: {
      ar: languageLabel ?? "إصدار المنهج كما في وصف الكورس",
      en: languageLabel ?? "Curriculum version as in the course description",
    },
    guidance: {
      ar: "ثبّت أحدث إصدار مستقر من الأدوات الرسمية قبل البدء، وقارن أي اختلاف في الواجهات مع التوثيق الرسمي؛ المفاهيم والمهارات في هذا الكورس مصممة لتنتقل بين الإصدارات.",
      en: "Install the latest stable release from official sources before starting, and check any API differences against official docs; this course's concepts and skills are designed to transfer across versions.",
    },
    checked: CHECKED,
  };
}
