import type { LocalizedList, LocalizedText } from "@/data/course-types";

/**
 * Guided zero-to-professional paths, one per catalog family.
 * Every catalog-map course appears exactly once as a step in its family
 * path (planned courses included and flagged), Day Zero onboards every
 * path, and readiness verdicts stay honest: no path claims job-readiness
 * from the platform alone while server grading/certificates are not live.
 * Guard: `node scripts/check-guided-paths.mjs` from apps/web.
 */
export type GuidedPathStage = {
  title: LocalizedText;
  note: LocalizedText;
  courseSlugs: string[];
};

export type GuidedPathCapstone = {
  title: LocalizedText;
  spec: LocalizedText;
  /** In-repository starter folder(s), empty when the spec is the template. */
  starter: string;
  autoGraded: boolean;
  rubric: { criterion: LocalizedText; points: number }[];
};

export type GuidedPath = {
  slug: string;
  title: LocalizedText;
  goal: LocalizedText;
  prerequisites: LocalizedList;
  onboarding: { tools: LocalizedText; firstWin: LocalizedText };
  lab: {
    kind: "browser" | "browser-python" | "browser-sql" | "local";
    route: LocalizedText;
  };
  stages: GuidedPathStage[];
  capstone: GuidedPathCapstone;
  cvChecklist: LocalizedList;
  readiness: {
    level: "needs-external-practice";
    verdict: LocalizedText;
  };
};

export const guidedPaths: GuidedPath[] = [
  {
    slug: "web-development",
    title: {
      ar: "تطوير الويب من الصفر إلى الاحتراف",
      en: "Web Development from Zero to Professional",
    },
    goal: {
      ar: "بناء مواقع وتطبيقات ويب كاملة: واجهة تفاعلية وخدمة خلفية وقاعدة بيانات ونشر حقيقي.",
      en: "Build complete websites and web apps: interactive frontend, backend service, database, and real deployment.",
    },
    prerequisites: {
      ar: [
        "اليوم صفر (day-zero) قبل HTML",
        "التفكير الحاسوبي لبناء الحدس قبل الشيفرة",
        "حاسوب ومتصفح حديث؛ لا خبرة سابقة",
      ],
      en: [
        "Day Zero (day-zero) before HTML",
        "Computational Thinking for intuition before code",
        "A computer and modern browser; no prior experience",
      ],
    },
    onboarding: {
      tools: {
        ar: "VS Code ومتصفح بأدوات مطور وGit؛ Node.js لاحقًا عند React والخلفية.",
        en: "VS Code, a browser with DevTools, and Git; Node.js later for React and backend.",
      },
      firstWin: {
        ar: "نشر صفحة حقيقية برابط في اليوم صفر، ثم صفحة HTML دلالية في أول أسبوع.",
        en: "Publish a real page with a link in Day Zero, then a semantic HTML page in week one.",
      },
    },
    lab: {
      kind: "browser",
      route: {
        ar: "محرر حي داخل المنصة لـHTML/CSS/JavaScript، وتشغيل TypeScript وSQL داخل المتصفح عند توفرهما، ومختبر محلي آمن لـReact والخلفية على جهازك.",
        en: "Live in-platform editor for HTML/CSS/JavaScript, in-browser TypeScript and SQL runners where available, and a safe local lab for React and backend on your machine.",
      },
    },
    stages: [
      {
        title: {
          ar: "الأساس من الصفر",
          en: "Zero foundation",
        },
        note: {
          ar: "بالترتيب تمامًا؛ لا تقفز فوق JavaScript.",
          en: "In exact order; do not skip JavaScript.",
        },
        courseSlugs: [
          "computational-thinking",
          "day-zero",
          "html",
          "css",
          "javascript",
        ],
      },
      {
        title: {
          ar: "أدوات المحترف والواجهة الحديثة",
          en: "Professional tools and modern frontend",
        },
        note: {
          ar: "Git قبل المشاريع الكبيرة، وTypeScript قبل React.",
          en: "Git before large projects, TypeScript before React.",
        },
        courseSlugs: ["git-github", "typescript", "react", "nextjs"],
      },
      {
        title: {
          ar: "الخلفية والبيانات والأمان",
          en: "Backend, data, and security",
        },
        note: {
          ar: "اختر Node.js هنا أو Django في مرحلة البدائل، لا الاثنين معًا أولًا.",
          en: "Choose Node.js here or Django in alternatives, not both first.",
        },
        courseSlugs: [
          "sql",
          "postgresql",
          "nodejs",
          "rest-openapi",
          "web-security",
        ],
      },
      {
        title: {
          ar: "بدائل وتعمق اختياري",
          en: "Alternatives and optional depth",
        },
        note: {
          ar: "اختر إطارًا بديلًا واحدًا عند الحاجة؛ الباقي تعمق بعد أول وظيفة أو مشروع.",
          en: "Pick one alternative framework when needed; the rest is depth after a first job or project.",
        },
        courseSlugs: [
          "tailwind-css",
          "angular",
          "vue",
          "nestjs",
          "django",
          "graphql",
          "laravel",
          "web-performance",
        ],
      },
    ],
    capstone: {
      title: {
        ar: "تطبيق ويب كامل منشور",
        en: "Deployed full-stack web application",
      },
      spec: {
        ar: "تطبيق حقيقي بواجهة React/Next وخدمة خلفية وقاعدة بيانات ومصادقة واختبارات آلية ونشر برابط عام، مع README يشرح القرارات. قوالب بداية واختبارات تصحيح آلي في مجلد capstones داخل المستودع.",
        en: "A real app with a React/Next frontend, backend service, database, authentication, automated tests, and a public deployment link, with a README explaining decisions. Starter templates and auto-grading tests live in the repository capstones folder.",
      },
      starter:
        "capstones/web-foundations + capstones/react-next + capstones/full-stack",
      autoGraded: true,
      rubric: [
        {
          criterion: {
            ar: "اكتمال المتطلبات الوظيفية",
            en: "Functional completeness",
          },
          points: 30,
        },
        {
          criterion: {
            ar: "جودة الشيفرة أو التصميم وتنظيمه",
            en: "Code or design quality and organization",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "الاختبارات أو التحقق الموثق",
            en: "Tests or documented verification",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "التوثيق وعرض المشروع",
            en: "Documentation and project presentation",
          },
          points: 15,
        },
        {
          criterion: {
            ar: "الأمان والخصوصية والإتاحة",
            en: "Security, privacy, and accessibility",
          },
          points: 15,
        },
      ],
    },
    cvChecklist: {
      ar: [
        "مستودع GitHub عام بمشروع ختامي وREADME واضح بلقطات أو رابط حي",
        "سيرة ذاتية تربط كل مهارة بمشروع يثبتها لا بقائمة أدوات فقط",
        "وصف قراراتك التقنية وحدود مشروعك بصدق في المقابلة",
        "لا تدّعِ شهادة موثقة خادميًا قبل أن تكون حية فعلًا",
      ],
      en: [
        "A public GitHub repository with the capstone and a clear README with screenshots or a live link",
        "A CV linking every skill to a project proving it, not only a tool list",
        "Honestly describe your technical decisions and project limits in interviews",
        "Do not claim a server-verified certificate before it is actually live",
      ],
    },
    readiness: {
      level: "needs-external-practice",
      verdict: {
        ar: "المنصة وحدها توصلك لتأسيس قوي ومشاريع موجهة؛ الجاهزية المهنية تحتاج مشاريعك الخاصة المنشورة ومراجعة شيفرة وتدريب مقابلات، والشهادة الموثقة خادميًا ليست حية بعد.",
        en: "The platform alone gives strong foundations and guided projects; professional readiness also needs your own published projects, code review, and interview practice, and server-verified certificates are not live yet.",
      },
    },
  },
  {
    slug: "design-user-experience",
    title: {
      ar: "تصميم تجربة وواجهة المستخدم",
      en: "UX/UI Design",
    },
    goal: {
      ar: "تصميم منتجات رقمية مفهومة وجميلة وقابلة للاختبار مع مستخدمين حقيقيين.",
      en: "Design digital products that are understandable, beautiful, and testable with real users.",
    },
    prerequisites: {
      ar: [
        "اليوم صفر لفهم الويب والملفات",
        "لا رسم احترافي مطلوب؛ حس ملاحظة يكفي للبدء",
      ],
      en: [
        "Day Zero for web and file basics",
        "No professional drawing required; observation is enough to start",
      ],
    },
    onboarding: {
      tools: {
        ar: "أداة تصميم مثل Figma (مجانية للبدء) ومتصفح؛ دفتر ملاحظات لمقابلات المستخدمين.",
        en: "A design tool such as Figma (free to start) and a browser; a notebook for user interviews.",
      },
      firstWin: {
        ar: "إعادة تصميم شاشة واحدة مألوفة وتحسين وضوحها في أول أسبوع.",
        en: "Redesign one familiar screen and improve its clarity in week one.",
      },
    },
    lab: {
      kind: "local",
      route: {
        ar: "مختبر محلي آمن في أداة التصميم، وفحص إتاحة وتباين بأدوات المتصفح؛ لا تشغيل خادمي.",
        en: "Safe local lab in the design tool, with accessibility and contrast checks in browser tools; no server execution.",
      },
    },
    stages: [
      {
        title: {
          ar: "الأساس",
          en: "Foundation",
        },
        note: {
          ar: "كورس التصميم كاملًا بترتيبه، مع تطبيق على منتج واحد من اختيارك.",
          en: "The full design course in order, applied to one product of your choice.",
        },
        courseSlugs: ["day-zero", "ui-ux-design"],
      },
      {
        title: {
          ar: "جسر للمطورين اختياري",
          en: "Optional developer bridge",
        },
        note: {
          ar: "يفهمك حدود التنفيذ فتصمم ما يمكن بناؤه.",
          en: "Teaches implementation limits so you design what can be built.",
        },
        courseSlugs: ["html", "css"],
      },
    ],
    capstone: {
      title: {
        ar: "دراسة حالة منتج كاملة",
        en: "Complete product case study",
      },
      spec: {
        ar: "بحث مستخدمين وشخصيات ورحلات ونماذج أولية قابلة للنقر واختبار قابلية استخدام ونظام تصميم صغير، معروضة كدراسة حالة قبل/بعد.",
        en: "User research, personas, journeys, clickable prototypes, usability testing, and a small design system, presented as a before/after case study.",
      },
      starter: "",
      autoGraded: false,
      rubric: [
        {
          criterion: {
            ar: "اكتمال المتطلبات الوظيفية",
            en: "Functional completeness",
          },
          points: 30,
        },
        {
          criterion: {
            ar: "جودة الشيفرة أو التصميم وتنظيمه",
            en: "Code or design quality and organization",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "الاختبارات أو التحقق الموثق",
            en: "Tests or documented verification",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "التوثيق وعرض المشروع",
            en: "Documentation and project presentation",
          },
          points: 15,
        },
        {
          criterion: {
            ar: "الأمان والخصوصية والإتاحة",
            en: "Security, privacy, and accessibility",
          },
          points: 15,
        },
      ],
    },
    cvChecklist: {
      ar: [
        "مستودع GitHub عام بمشروع ختامي وREADME واضح بلقطات أو رابط حي",
        "سيرة ذاتية تربط كل مهارة بمشروع يثبتها لا بقائمة أدوات فقط",
        "وصف قراراتك التقنية وحدود مشروعك بصدق في المقابلة",
        "لا تدّعِ شهادة موثقة خادميًا قبل أن تكون حية فعلًا",
      ],
      en: [
        "A public GitHub repository with the capstone and a clear README with screenshots or a live link",
        "A CV linking every skill to a project proving it, not only a tool list",
        "Honestly describe your technical decisions and project limits in interviews",
        "Do not claim a server-verified certificate before it is actually live",
      ],
    },
    readiness: {
      level: "needs-external-practice",
      verdict: {
        ar: "المنصة تعلمك المنهج والأدوات؛ الاحتراف يحتاج اختبار تصاميمك على مستخدمين حقيقيين وملف أعمال بدراسات حالة، وهو خارج المنصة بطبيعته.",
        en: "The platform teaches method and tools; professional level needs testing your designs on real users and a case-study portfolio, which is inherently outside the platform.",
      },
    },
  },
  {
    slug: "mobile-desktop-apps",
    title: {
      ar: "تطبيقات الجوال وسطح المكتب",
      en: "Mobile and Desktop Apps",
    },
    goal: {
      ar: "بناء تطبيق يعمل على الهواتف أو سطح المكتب ونشره بمتجر أو ملف تثبيت.",
      en: "Build an app running on phones or desktop and publish it via a store or installer.",
    },
    prerequisites: {
      ar: [
        "اليوم صفر",
        "لغة برمجة واحدة قبل الإطار: Dart قبل Flutter أو JavaScript قبل React Native أو Kotlin/Swift للأصلي",
      ],
      en: [
        "Day Zero",
        "One programming language before the framework: Dart before Flutter, JavaScript before React Native, or Kotlin/Swift for native",
      ],
    },
    onboarding: {
      tools: {
        ar: "VS Code أو Android Studio أو Xcode حسب المسار؛ هاتف حقيقي للاختبار أفضل من محاكي وحده.",
        en: "VS Code, Android Studio, or Xcode by track; a real phone for testing beats an emulator alone.",
      },
      firstWin: {
        ar: "تطبيق عدّاد أو قائمة مهام يعمل على هاتفك في أول أسبوعين.",
        en: "A counter or task-list app running on your phone within two weeks.",
      },
    },
    lab: {
      kind: "local",
      route: {
        ar: "مختبر محلي آمن على جهازك ومحاكي/هاتفك؛ بناء المتاجر ونشرها خارج المنصة ويحتاج حسابات مطور مدفوعة غالبًا.",
        en: "Safe local lab on your machine and emulator/phone; store builds and publishing are outside the platform and usually need paid developer accounts.",
      },
    },
    stages: [
      {
        title: {
          ar: "اختر مسارًا واحدًا أولًا",
          en: "Pick one track first",
        },
        note: {
          ar: "المسار الأسرع لمنتج يعمل على أندرويد وiOS بشيفرة واحدة.",
          en: "The fastest track to a product on Android and iOS with one codebase.",
        },
        courseSlugs: ["dart", "flutter"],
      },
      {
        title: {
          ar: "بديل ويب-جوال",
          en: "Web-mobile alternative",
        },
        note: {
          ar: "إن كنت مطور ويب أصلًا فهذا جسرك الأقصر.",
          en: "If you are already a web developer, this is your shortest bridge.",
        },
        courseSlugs: ["javascript", "react", "react-native"],
      },
      {
        title: {
          ar: "الأصلي وسطح المكتب",
          en: "Native and desktop",
        },
        note: {
          ar: "تعمق أصلي لكل منصة، وTauri لتطبيقات سطح مكتب خفيفة.",
          en: "Native depth per platform, and Tauri for light desktop apps.",
        },
        courseSlugs: ["android-kotlin", "ios-swift", "tauri"],
      },
    ],
    capstone: {
      title: {
        ar: "تطبيق منشور أو جاهز للنشر",
        en: "Published or publish-ready app",
      },
      spec: {
        ar: "تطبيق كامل ببيانات محلية أو خدمة خلفية، واختبارات، وأيقونة ووصف متجر، وملف تثبيت موقّع أو رابط متجر، مع فيديو عرض قصير.",
        en: "A complete app with local data or a backend, tests, store icon and listing, and a signed installer or store link, with a short demo video.",
      },
      starter: "",
      autoGraded: false,
      rubric: [
        {
          criterion: {
            ar: "اكتمال المتطلبات الوظيفية",
            en: "Functional completeness",
          },
          points: 30,
        },
        {
          criterion: {
            ar: "جودة الشيفرة أو التصميم وتنظيمه",
            en: "Code or design quality and organization",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "الاختبارات أو التحقق الموثق",
            en: "Tests or documented verification",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "التوثيق وعرض المشروع",
            en: "Documentation and project presentation",
          },
          points: 15,
        },
        {
          criterion: {
            ar: "الأمان والخصوصية والإتاحة",
            en: "Security, privacy, and accessibility",
          },
          points: 15,
        },
      ],
    },
    cvChecklist: {
      ar: [
        "مستودع GitHub عام بمشروع ختامي وREADME واضح بلقطات أو رابط حي",
        "سيرة ذاتية تربط كل مهارة بمشروع يثبتها لا بقائمة أدوات فقط",
        "وصف قراراتك التقنية وحدود مشروعك بصدق في المقابلة",
        "لا تدّعِ شهادة موثقة خادميًا قبل أن تكون حية فعلًا",
      ],
      en: [
        "A public GitHub repository with the capstone and a clear README with screenshots or a live link",
        "A CV linking every skill to a project proving it, not only a tool list",
        "Honestly describe your technical decisions and project limits in interviews",
        "Do not claim a server-verified certificate before it is actually live",
      ],
    },
    readiness: {
      level: "needs-external-practice",
      verdict: {
        ar: "المنصة توصلك لبناء تطبيقات حقيقية؛ النشر بالمتاجر يحتاج حسابات مطور ومراجعة متجر وجهازًا حقيقيًا، وهي خطوات خارجية لا تدّعي المنصة إنجازها عنك.",
        en: "The platform gets you building real apps; store publishing needs developer accounts, store review, and a real device — external steps the platform does not claim to do for you.",
      },
    },
  },
  {
    slug: "programming-languages",
    title: {
      ar: "لغات البرمجة من الصفر إلى الاحتراف",
      en: "Programming Languages from Zero to Professional",
    },
    goal: {
      ar: "إتقان لغة واحدة بعمق مهني ثم الانتقال الواثق لغيرها عند الحاجة.",
      en: "Master one language to professional depth, then move confidently to others when needed.",
    },
    prerequisites: {
      ar: ["اليوم صفر", "التفكير الحاسوبي قبل أول لغة"],
      en: ["Day Zero", "Computational Thinking before your first language"],
    },
    onboarding: {
      tools: {
        ar: "VS Code ومترجم أو مفسر لغتك من موقعه الرسمي؛ الطرفية من اليوم صفر.",
        en: "VS Code and your language compiler or interpreter from its official site; the terminal from Day Zero.",
      },
      firstWin: {
        ar: "برنامج صغير يحل مشكلة يومية ويطبع نتيجة حرفية في أول أسبوع.",
        en: "A small program solving a daily problem with literal output in week one.",
      },
    },
    lab: {
      kind: "browser-python",
      route: {
        ar: "تشغيل Python داخل المتصفح عند توفره للبداية السريعة، ومختبر محلي آمن لباقي اللغات على جهازك.",
        en: "In-browser Python where available for a fast start, and a safe local lab for other languages on your machine.",
      },
    },
    stages: [
      {
        title: {
          ar: "أول لغة: اختر واحدة",
          en: "First language: pick one",
        },
        note: {
          ar: "Python للأتمتة والبيانات والذكاء، وJavaScript للويب. واحدة فقط أولًا.",
          en: "Python for automation, data, and AI; JavaScript for the web. Only one first.",
        },
        courseSlugs: ["python", "javascript"],
      },
      {
        title: {
          ar: "لغات الأنظمة والمؤسسات",
          en: "Systems and enterprise languages",
        },
        note: {
          ar: "اختر بحسب هدفك: مؤسسات، أنظمة، ألعاب، خدمات سريعة، أمان ذاكرة.",
          en: "Choose by goal: enterprise, systems, games, fast services, memory safety.",
        },
        courseSlugs: ["java", "c-programming", "cpp", "csharp", "go", "rust"],
      },
      {
        title: {
          ar: "لغات الويب والجوال",
          en: "Web and mobile languages",
        },
        note: {
          ar: "PHP للويب الخلفي، وDart قبل Flutter، وTypeScript فوق JavaScript.",
          en: "PHP for web backend, Dart before Flutter, TypeScript on top of JavaScript.",
        },
        courseSlugs: ["php", "dart", "typescript"],
      },
    ],
    capstone: {
      title: {
        ar: "مشروع لغة كامل مختبر",
        en: "Complete tested language project",
      },
      spec: {
        ar: "برنامج متعدد الملفات بواجهة سطر أوامر أو خدمة صغيرة، واختبارات آلية، ومعالجة أخطاء، وREADME بأمثلة تشغيل حرفية.",
        en: "A multi-file program with a command-line interface or small service, automated tests, error handling, and a README with literal run examples.",
      },
      starter: "",
      autoGraded: false,
      rubric: [
        {
          criterion: {
            ar: "اكتمال المتطلبات الوظيفية",
            en: "Functional completeness",
          },
          points: 30,
        },
        {
          criterion: {
            ar: "جودة الشيفرة أو التصميم وتنظيمه",
            en: "Code or design quality and organization",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "الاختبارات أو التحقق الموثق",
            en: "Tests or documented verification",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "التوثيق وعرض المشروع",
            en: "Documentation and project presentation",
          },
          points: 15,
        },
        {
          criterion: {
            ar: "الأمان والخصوصية والإتاحة",
            en: "Security, privacy, and accessibility",
          },
          points: 15,
        },
      ],
    },
    cvChecklist: {
      ar: [
        "مستودع GitHub عام بمشروع ختامي وREADME واضح بلقطات أو رابط حي",
        "سيرة ذاتية تربط كل مهارة بمشروع يثبتها لا بقائمة أدوات فقط",
        "وصف قراراتك التقنية وحدود مشروعك بصدق في المقابلة",
        "لا تدّعِ شهادة موثقة خادميًا قبل أن تكون حية فعلًا",
      ],
      en: [
        "A public GitHub repository with the capstone and a clear README with screenshots or a live link",
        "A CV linking every skill to a project proving it, not only a tool list",
        "Honestly describe your technical decisions and project limits in interviews",
        "Do not claim a server-verified certificate before it is actually live",
      ],
    },
    readiness: {
      level: "needs-external-practice",
      verdict: {
        ar: "إتقان لغة بالمنصة تأسيس قوي؛ الاحتراف يثبت بمشاريع منشورة وقراءة شيفرة حقيقية ومساهمة أو تدريب عملي خارج الدروس.",
        en: "Mastering a language on the platform is a strong foundation; professional level is proven by published projects, reading real code, and contribution or internship outside lessons.",
      },
    },
  },
  {
    slug: "computer-science",
    title: {
      ar: "علوم الحاسوب من الصفر إلى الاحتراف",
      en: "Computer Science from Zero to Professional",
    },
    goal: {
      ar: "فهم عميق لكيف تعمل الحواسيب والخوارزميات والبرامج، بترتيب جامعي من الصفر.",
      en: "Deep understanding of how computers, algorithms, and programs work, in university order from zero.",
    },
    prerequisites: {
      ar: ["اليوم صفر", "رياضيات مدرسية أساسية؛ مسار الرياضيات يسد أي فجوة"],
      en: [
        "Day Zero",
        "Basic school mathematics; the mathematics path fills any gap",
      ],
    },
    onboarding: {
      tools: {
        ar: "VS Code وPython للتجربة؛ محرر نصوص للملاحظات والبراهين.",
        en: "VS Code and Python for experiments; a text editor for notes and proofs.",
      },
      firstWin: {
        ar: "حل مشكلة يومية بالتفكيك والأنماط قبل أي شيفرة، في أول دروس التفكير الحاسوبي.",
        en: "Solve a daily problem by decomposition and patterns before any code, in the first Computational Thinking lessons.",
      },
    },
    lab: {
      kind: "browser-python",
      route: {
        ar: "تشغيل Python داخل المتصفح عند توفره للخوارزميات وهياكل البيانات، ومحاكيات تفاعلية للمفاهيم المجردة.",
        en: "In-browser Python where available for algorithms and data structures, plus interactive simulations for abstract concepts.",
      },
    },
    stages: [
      {
        title: {
          ar: "المدخل والتفكير",
          en: "Entry and thinking",
        },
        note: {
          ar: "الصورة الكاملة أولًا ثم مهارة حل المشكلات.",
          en: "The full picture first, then problem-solving skill.",
        },
        courseSlugs: ["computer-science-foundations", "computational-thinking"],
      },
      {
        title: {
          ar: "قلب التخصص",
          en: "Core of the field",
        },
        note: {
          ar: "بترتيبهما، مع تنفيذ كل فكرة بيدك لا قراءتها فقط.",
          en: "In order, implementing every idea by hand, not only reading it.",
        },
        courseSlugs: ["algorithms", "data-structures"],
      },
      {
        title: {
          ar: "الآلة والبرنامج",
          en: "Machine and program",
        },
        note: {
          ar: "من العتاد إلى لغة التجميع إلى مترجم يصنع البرامج.",
          en: "From hardware to assembly to the compiler that makes programs.",
        },
        courseSlugs: [
          "computer-architecture",
          "assembly-fundamentals",
          "compilers",
        ],
      },
    ],
    capstone: {
      title: {
        ar: "محرك أو مترجم صغير كامل",
        en: "Complete small engine or compiler",
      },
      spec: {
        ar: "مشروع يثبت الفهم العميق: مترجم صغير أو محاكي معالج أو مكتبة هياكل بيانات مختبرة، مع تحليل تعقيد وقياسات حقيقية.",
        en: "A project proving deep understanding: a mini compiler, CPU simulator, or tested data-structures library, with complexity analysis and real measurements.",
      },
      starter: "",
      autoGraded: false,
      rubric: [
        {
          criterion: {
            ar: "اكتمال المتطلبات الوظيفية",
            en: "Functional completeness",
          },
          points: 30,
        },
        {
          criterion: {
            ar: "جودة الشيفرة أو التصميم وتنظيمه",
            en: "Code or design quality and organization",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "الاختبارات أو التحقق الموثق",
            en: "Tests or documented verification",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "التوثيق وعرض المشروع",
            en: "Documentation and project presentation",
          },
          points: 15,
        },
        {
          criterion: {
            ar: "الأمان والخصوصية والإتاحة",
            en: "Security, privacy, and accessibility",
          },
          points: 15,
        },
      ],
    },
    cvChecklist: {
      ar: [
        "مستودع GitHub عام بمشروع ختامي وREADME واضح بلقطات أو رابط حي",
        "سيرة ذاتية تربط كل مهارة بمشروع يثبتها لا بقائمة أدوات فقط",
        "وصف قراراتك التقنية وحدود مشروعك بصدق في المقابلة",
        "لا تدّعِ شهادة موثقة خادميًا قبل أن تكون حية فعلًا",
      ],
      en: [
        "A public GitHub repository with the capstone and a clear README with screenshots or a live link",
        "A CV linking every skill to a project proving it, not only a tool list",
        "Honestly describe your technical decisions and project limits in interviews",
        "Do not claim a server-verified certificate before it is actually live",
      ],
    },
    readiness: {
      level: "needs-external-practice",
      verdict: {
        ar: "المنصة تعطي تأسيسًا جامعيًا متينًا؛ البحث والاحتراف الأكاديمي يحتاجان قراءة أوراق ومشاريع بحثية وإشرافًا خارج المنصة.",
        en: "The platform gives a solid university foundation; research and academic professional level need paper reading, research projects, and supervision outside the platform.",
      },
    },
  },
  {
    slug: "mathematics",
    title: {
      ar: "الرياضيات من الصفر إلى الاحتراف",
      en: "Mathematics from Zero to Professional",
    },
    goal: {
      ar: "بناء رياضي متدرج من الحساب الأساسي إلى رياضيات الذكاء الاصطناعي والتحسين.",
      en: "Gradual mathematical building from basic arithmetic to AI and optimization mathematics.",
    },
    prerequisites: {
      ar: ["لا شيء؛ تبدأ من الأعداد والعمليات"],
      en: ["Nothing; you start from numbers and operations"],
    },
    onboarding: {
      tools: {
        ar: "دفتر وقلم أولًا، وPython للتحقق العددي من كل فكرة.",
        en: "Notebook and pencil first, and Python to verify every idea numerically.",
      },
      firstWin: {
        ar: "حل معادلة خطية والتحقق منها بالتعويض في أول أسبوع.",
        en: "Solve a linear equation and verify it by substitution in week one.",
      },
    },
    lab: {
      kind: "browser-python",
      route: {
        ar: "أمثلة Python صغيرة داخل المتصفح عند توفرها للتحقق الحرفي من الحسابات والرسوم.",
        en: "Small in-browser Python examples where available for literal verification of calculations and plots.",
      },
    },
    stages: [
      {
        title: {
          ar: "التأسيس من الصفر",
          en: "Zero foundation",
        },
        note: {
          ar: "لا تتجاوزه مهما بدا سهلًا؛ هو سد الفجوات الخفية.",
          en: "Do not skip it however easy it looks; it fills hidden gaps.",
        },
        courseSlugs: ["math-foundations"],
      },
      {
        title: {
          ar: "رياضيات الحوسبة",
          en: "Computing mathematics",
        },
        note: {
          ar: "لغة البراهين والمجموعات والمنطق التي تقوم عليها علوم الحاسوب.",
          en: "The language of proofs, sets, and logic under computer science.",
        },
        courseSlugs: ["discrete-math", "logic"],
      },
      {
        title: {
          ar: "رياضيات البيانات والذكاء",
          en: "Data and AI mathematics",
        },
        note: {
          ar: "بالترتيب؛ التحسين آخرها لأنه يجمع ما قبلها. كورس التحسين ضمن الخطة حتى يتوفر.",
          en: "In order; optimization last because it combines the rest. The optimization course is planned until available.",
        },
        courseSlugs: [
          "linear-algebra",
          "probability-statistics",
          "calculus",
          "optimization-math",
        ],
      },
    ],
    capstone: {
      title: {
        ar: "مشروع نمذجة رياضية",
        en: "Mathematical modeling project",
      },
      spec: {
        ar: "نمذجة مشكلة واقعية ببيانات، ومقارنة نموذجين، وقرار مقيد مبرر بالأرقام، مع شيفرة تحقق قابلة لإعادة التشغيل.",
        en: "Model a real problem with data, compare two models, and justify a constrained decision with numbers, with re-runnable verification code.",
      },
      starter: "",
      autoGraded: false,
      rubric: [
        {
          criterion: {
            ar: "اكتمال المتطلبات الوظيفية",
            en: "Functional completeness",
          },
          points: 30,
        },
        {
          criterion: {
            ar: "جودة الشيفرة أو التصميم وتنظيمه",
            en: "Code or design quality and organization",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "الاختبارات أو التحقق الموثق",
            en: "Tests or documented verification",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "التوثيق وعرض المشروع",
            en: "Documentation and project presentation",
          },
          points: 15,
        },
        {
          criterion: {
            ar: "الأمان والخصوصية والإتاحة",
            en: "Security, privacy, and accessibility",
          },
          points: 15,
        },
      ],
    },
    cvChecklist: {
      ar: [
        "مستودع GitHub عام بمشروع ختامي وREADME واضح بلقطات أو رابط حي",
        "سيرة ذاتية تربط كل مهارة بمشروع يثبتها لا بقائمة أدوات فقط",
        "وصف قراراتك التقنية وحدود مشروعك بصدق في المقابلة",
        "لا تدّعِ شهادة موثقة خادميًا قبل أن تكون حية فعلًا",
      ],
      en: [
        "A public GitHub repository with the capstone and a clear README with screenshots or a live link",
        "A CV linking every skill to a project proving it, not only a tool list",
        "Honestly describe your technical decisions and project limits in interviews",
        "Do not claim a server-verified certificate before it is actually live",
      ],
    },
    readiness: {
      level: "needs-external-practice",
      verdict: {
        ar: "المنصة تبني الفهم والتطبيق؛ التخصص البحثي في الرياضيات يحتاج دراسة جامعية وبراهين مطولة وإشرافًا خارجها.",
        en: "The platform builds understanding and application; research specialization in mathematics needs university study, long proofs, and supervision beyond it.",
      },
    },
  },
  {
    slug: "operating-systems",
    title: {
      ar: "أنظمة التشغيل ولينكس",
      en: "Operating Systems and Linux",
    },
    goal: {
      ar: "إدارة أنظمة لينكس بثقة وفهم عميق لما يفعله نظام التشغيل تحت برامجك.",
      en: "Administer Linux systems confidently and deeply understand what the operating system does under your programs.",
    },
    prerequisites: {
      ar: [
        "اليوم صفر وطرفيته",
        "حاسوب أو آلة افتراضية آمنة للتجربة دون لمس نظامك الأساسي",
      ],
      en: [
        "Day Zero and its terminal",
        "A computer or safe virtual machine for experiments without touching your main system",
      ],
    },
    onboarding: {
      tools: {
        ar: "لينكس في آلة افتراضية أو نظام فرعي آمن؛ لا تجرب أوامر إدارية على جهازك الأساسي أولًا.",
        en: "Linux in a virtual machine or safe subsystem; do not try administrative commands on your main machine first.",
      },
      firstWin: {
        ar: "إدارة ملفاتك وصلاحياتها من الطرفية وحدها في أول أسبوع.",
        en: "Manage your files and permissions from the terminal alone in week one.",
      },
    },
    lab: {
      kind: "local",
      route: {
        ar: "مختبر محلي آمن معزول (آلة افتراضية)؛ أوامر النظام لا تُنفذ على خادم المنصة أبدًا.",
        en: "Safe isolated local lab (virtual machine); system commands never run on a platform server.",
      },
    },
    stages: [
      {
        title: {
          ar: "لينكس عمليًا",
          en: "Practical Linux",
        },
        note: {
          ar: "أداتك اليومية في الخوادم والحاويات وكل المسارات اللاحقة.",
          en: "Your daily tool on servers, containers, and every later path.",
        },
        courseSlugs: ["linux"],
      },
      {
        title: {
          ar: "نظام التشغيل من الداخل",
          en: "The operating system inside",
        },
        note: {
          ar: "عمليات وذاكرة وجدولة وملفات كما تعمل فعلًا.",
          en: "Processes, memory, scheduling, and files as they really work.",
        },
        courseSlugs: ["operating-systems"],
      },
      {
        title: {
          ar: "أمن ويندوز اختياري",
          en: "Optional Windows security",
        },
        note: {
          ar: "لمن يعمل في بيئات ويندوز المؤسسية.",
          en: "For those working in enterprise Windows environments.",
        },
        courseSlugs: ["windows-security"],
      },
    ],
    capstone: {
      title: {
        ar: "خادم لينكس مُدار وموثق",
        en: "Managed, documented Linux server",
      },
      spec: {
        ar: "إعداد خادم آمن بمستخدمين وصلاحيات وخدمات ونسخ احتياطي ومراقبة، مع دفتر تشغيل يشرح كل قرار وخطوات استرداد مجربة.",
        en: "Set up a secure server with users, permissions, services, backup, and monitoring, with a runbook explaining every decision and tested recovery steps.",
      },
      starter: "",
      autoGraded: false,
      rubric: [
        {
          criterion: {
            ar: "اكتمال المتطلبات الوظيفية",
            en: "Functional completeness",
          },
          points: 30,
        },
        {
          criterion: {
            ar: "جودة الشيفرة أو التصميم وتنظيمه",
            en: "Code or design quality and organization",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "الاختبارات أو التحقق الموثق",
            en: "Tests or documented verification",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "التوثيق وعرض المشروع",
            en: "Documentation and project presentation",
          },
          points: 15,
        },
        {
          criterion: {
            ar: "الأمان والخصوصية والإتاحة",
            en: "Security, privacy, and accessibility",
          },
          points: 15,
        },
      ],
    },
    cvChecklist: {
      ar: [
        "مستودع GitHub عام بمشروع ختامي وREADME واضح بلقطات أو رابط حي",
        "سيرة ذاتية تربط كل مهارة بمشروع يثبتها لا بقائمة أدوات فقط",
        "وصف قراراتك التقنية وحدود مشروعك بصدق في المقابلة",
        "لا تدّعِ شهادة موثقة خادميًا قبل أن تكون حية فعلًا",
      ],
      en: [
        "A public GitHub repository with the capstone and a clear README with screenshots or a live link",
        "A CV linking every skill to a project proving it, not only a tool list",
        "Honestly describe your technical decisions and project limits in interviews",
        "Do not claim a server-verified certificate before it is actually live",
      ],
    },
    readiness: {
      level: "needs-external-practice",
      verdict: {
        ar: "المنصة تعلمك الإدارة والفهم؛ الاحتراف يحتاج خادمًا حقيقيًا تتحمل مسؤوليته وحوادث حقيقية تتعلم منها خارج المختبر.",
        en: "The platform teaches administration and understanding; professional level needs a real server you are responsible for and real incidents to learn from outside the lab.",
      },
    },
  },
  {
    slug: "networking",
    title: {
      ar: "الشبكات من الصفر إلى الاحتراف",
      en: "Networking from Zero to Professional",
    },
    goal: {
      ar: "فهم الشبكات وبناؤها وتشخيص أعطالها من أول حزمة إلى شبكة مؤسسية.",
      en: "Understand, build, and troubleshoot networks from the first packet to an enterprise network.",
    },
    prerequisites: {
      ar: ["اليوم صفر", "حساب بسيط للعناوين؛ يشرح داخل الكورسات من الصفر"],
      en: [
        "Day Zero",
        "Simple address arithmetic; explained inside the courses from zero",
      ],
    },
    onboarding: {
      tools: {
        ar: "محاكي شبكات مثل Packet Tracer أو GNS3 في مختبر معزول؛ لا تجرب على شبكة عمل حقيقية.",
        en: "A network simulator such as Packet Tracer or GNS3 in an isolated lab; never experiment on a real work network.",
      },
      firstWin: {
        ar: "رسم رحلة حزمة واحدة من جهازك إلى خادم وتسمية كل محطة، في أول أسبوع.",
        en: "Draw one packet's journey from your device to a server, naming every station, in week one.",
      },
    },
    lab: {
      kind: "local",
      route: {
        ar: "مختبر محاكاة محلي آمن؛ إعدادات الأجهزة الحقيقية وتجربتها خارج المنصة وبإذن صاحب الشبكة فقط.",
        en: "Safe local simulation lab; real device configuration and testing are outside the platform and only with the network owner's permission.",
      },
    },
    stages: [
      {
        title: {
          ar: "الأساس",
          en: "Foundation",
        },
        note: {
          ar: "المفاهيم والبروتوكولات بلغة بسيطة قبل الشهادات.",
          en: "Concepts and protocols in plain language before certifications.",
        },
        courseSlugs: ["networking-fundamentals"],
      },
      {
        title: {
          ar: "المستوى المهني الأول",
          en: "First professional level",
        },
        note: {
          ar: "بناء وتشخيص شبكات صغيرة ومتوسطة بمنهج معتمد.",
          en: "Build and troubleshoot small and medium networks with an accredited curriculum.",
        },
        courseSlugs: ["ccna"],
      },
      {
        title: {
          ar: "المستوى المتقدم",
          en: "Advanced level",
        },
        note: {
          ar: "شبكات مؤسسية وتوجيه متقدم وأتمتة.",
          en: "Enterprise networks, advanced routing, and automation.",
        },
        courseSlugs: ["ccnp"],
      },
    ],
    capstone: {
      title: {
        ar: "تصميم شبكة مؤسسية موثق",
        en: "Documented enterprise network design",
      },
      spec: {
        ar: "تصميم شبكة كاملة في محاكي: عناوين وتقسيم وتوجيه وأمان ومراقبة، مع خطة اختبار أعطال ونتائجها الحرفية.",
        en: "Design a complete network in a simulator: addressing, segmentation, routing, security, and monitoring, with a fault-test plan and its literal results.",
      },
      starter: "",
      autoGraded: false,
      rubric: [
        {
          criterion: {
            ar: "اكتمال المتطلبات الوظيفية",
            en: "Functional completeness",
          },
          points: 30,
        },
        {
          criterion: {
            ar: "جودة الشيفرة أو التصميم وتنظيمه",
            en: "Code or design quality and organization",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "الاختبارات أو التحقق الموثق",
            en: "Tests or documented verification",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "التوثيق وعرض المشروع",
            en: "Documentation and project presentation",
          },
          points: 15,
        },
        {
          criterion: {
            ar: "الأمان والخصوصية والإتاحة",
            en: "Security, privacy, and accessibility",
          },
          points: 15,
        },
      ],
    },
    cvChecklist: {
      ar: [
        "مستودع GitHub عام بمشروع ختامي وREADME واضح بلقطات أو رابط حي",
        "سيرة ذاتية تربط كل مهارة بمشروع يثبتها لا بقائمة أدوات فقط",
        "وصف قراراتك التقنية وحدود مشروعك بصدق في المقابلة",
        "لا تدّعِ شهادة موثقة خادميًا قبل أن تكون حية فعلًا",
      ],
      en: [
        "A public GitHub repository with the capstone and a clear README with screenshots or a live link",
        "A CV linking every skill to a project proving it, not only a tool list",
        "Honestly describe your technical decisions and project limits in interviews",
        "Do not claim a server-verified certificate before it is actually live",
      ],
    },
    readiness: {
      level: "needs-external-practice",
      verdict: {
        ar: "المنصة والمحاكي يبنيان مهارة حقيقية؛ الشهادات الرسمية والعمل على أجهزة حقيقية خطوات خارجية بامتحانات ومختبرات معتمدة.",
        en: "The platform and simulator build real skill; official certifications and work on real devices are external steps with accredited exams and labs.",
      },
    },
  },
  {
    slug: "cybersecurity",
    title: {
      ar: "الأمن السيبراني من الصفر إلى الاحتراف",
      en: "Cybersecurity from Zero to Professional",
    },
    goal: {
      ar: "حماية الأنظمة والشبكات والتطبيقات، واختبارها بإذن صريح في مختبرات آمنة فقط.",
      en: "Protect systems, networks, and applications, and test them only with explicit permission in safe labs.",
    },
    prerequisites: {
      ar: [
        "اليوم صفر",
        "أساسيات الشبكات ولينكس قبل التخصصات الهجومية أو الدفاعية العميقة",
      ],
      en: [
        "Day Zero",
        "Networking and Linux basics before deep offensive or defensive specializations",
      ],
    },
    onboarding: {
      tools: {
        ar: "مختبر معزول تمامًا (آلات افتراضية لا تتصل بشبكتك) وأدوات موثقة؛ لا اختبار على أنظمة لا تملك إذنًا كتابيًا بفحصها.",
        en: "A fully isolated lab (virtual machines not connected to your network) and documented tools; never test systems without written permission.",
      },
      firstWin: {
        ar: "تأمين حساباتك بمصادقة ثنائية وكلمات مرور قوية وفهم التصيد، في أول أسبوع.",
        en: "Secure your accounts with two-factor authentication and strong passwords and understand phishing, in week one.",
      },
    },
    lab: {
      kind: "local",
      route: {
        ar: "مختبر محلي معزول فقط؛ لا هجمات ولا فحوص على أنظمة حقيقية من المنصة أو بلا إذن صريح موثق.",
        en: "Isolated local lab only; no attacks or scans on real systems from the platform or without documented explicit permission.",
      },
    },
    stages: [
      {
        title: {
          ar: "الأساس الدفاعي",
          en: "Defensive foundation",
        },
        note: {
          ar: "افهم ما تحميه قبل أدوات الحماية أو الاختبار.",
          en: "Understand what you protect before protection or testing tools.",
        },
        courseSlugs: [
          "cybersecurity-foundations",
          "networking-fundamentals",
          "linux",
        ],
      },
      {
        title: {
          ar: "أمن التطبيقات والهوية",
          en: "Application and identity security",
        },
        note: {
          ar: "ثغرات الويب والمصادقة والتشفير بعمق عملي.",
          en: "Web vulnerabilities, authentication, and cryptography in practical depth.",
        },
        courseSlugs: [
          "web-security",
          "identity-access-management",
          "cryptography",
        ],
      },
      {
        title: {
          ar: "عمليات وتخصصات",
          en: "Operations and specializations",
        },
        note: {
          ar: "اختر مسارًا: مركز عمليات، شبكات، سحابة، ويندوز، أو اختبار أخلاقي مخبري.",
          en: "Pick a track: SOC, networks, cloud, Windows, or ethical lab testing.",
        },
        courseSlugs: [
          "soc-incident-response",
          "network-security",
          "cloud-security",
          "windows-security",
          "ethical-security-labs",
        ],
      },
      {
        title: {
          ar: "ضمن الخطة",
          en: "Planned",
        },
        note: {
          ar: "تظهر في المسار حتى تتوفر؛ لا تبنِ خطتك الزمنية عليها قبل توفرها.",
          en: "Shown in the path until available; do not build your timeline on them before they exist.",
        },
        courseSlugs: [
          "blue-team-detection",
          "digital-forensics",
          "malware-analysis",
          "red-team",
          "devsecops",
          "grc",
        ],
      },
    ],
    capstone: {
      title: {
        ar: "تقرير تأمين واختبار مخبري",
        en: "Hardening and lab test report",
      },
      spec: {
        ar: "تأمين نظام مخبري واختباره بإذن داخل المختبر، وتقرير بثغرات موثقة وخطوات إصلاح وإعادة اختبار تثبت الإغلاق.",
        en: "Harden a lab system and test it with permission inside the lab, with a report of documented findings, fix steps, and re-testing proving closure.",
      },
      starter: "",
      autoGraded: false,
      rubric: [
        {
          criterion: {
            ar: "اكتمال المتطلبات الوظيفية",
            en: "Functional completeness",
          },
          points: 30,
        },
        {
          criterion: {
            ar: "جودة الشيفرة أو التصميم وتنظيمه",
            en: "Code or design quality and organization",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "الاختبارات أو التحقق الموثق",
            en: "Tests or documented verification",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "التوثيق وعرض المشروع",
            en: "Documentation and project presentation",
          },
          points: 15,
        },
        {
          criterion: {
            ar: "الأمان والخصوصية والإتاحة",
            en: "Security, privacy, and accessibility",
          },
          points: 15,
        },
      ],
    },
    cvChecklist: {
      ar: [
        "مستودع GitHub عام بمشروع ختامي وREADME واضح بلقطات أو رابط حي",
        "سيرة ذاتية تربط كل مهارة بمشروع يثبتها لا بقائمة أدوات فقط",
        "وصف قراراتك التقنية وحدود مشروعك بصدق في المقابلة",
        "لا تدّعِ شهادة موثقة خادميًا قبل أن تكون حية فعلًا",
      ],
      en: [
        "A public GitHub repository with the capstone and a clear README with screenshots or a live link",
        "A CV linking every skill to a project proving it, not only a tool list",
        "Honestly describe your technical decisions and project limits in interviews",
        "Do not claim a server-verified certificate before it is actually live",
      ],
    },
    readiness: {
      level: "needs-external-practice",
      verdict: {
        ar: "المنصة تبني المعرفة والمختبر الآمن؛ الاحتراف يحتاج خبرة عمليات حقيقية وشهادات ومسؤولية قانونية لا تمنحها منصة وحدها، وأي اختبار بلا إذن جريمة لا مهارة.",
        en: "The platform builds knowledge and safe lab skill; professional level needs real operations experience, certifications, and legal responsibility no platform alone grants — and any testing without permission is a crime, not a skill.",
      },
    },
  },
  {
    slug: "databases",
    title: {
      ar: "قواعد البيانات من الصفر إلى الاحتراف",
      en: "Databases from Zero to Professional",
    },
    goal: {
      ar: "تصميم قواعد بيانات سريعة وآمنة واستعلامها وإدارتها في الإنتاج.",
      en: "Design fast, secure databases, query them, and administer them in production.",
    },
    prerequisites: {
      ar: [
        "اليوم صفر",
        "لغة برمجة واحدة مفيدة لاحقًا لكنها ليست شرطًا للبدء بـSQL",
      ],
      en: [
        "Day Zero",
        "One programming language helps later but is not required to start SQL",
      ],
    },
    onboarding: {
      tools: {
        ar: "متصفح للبدء بـSQL داخل المنصة عند توفره، ثم PostgreSQL أو MongoDB محليًا أو في حاوية آمنة.",
        en: "A browser to start SQL in-platform where available, then PostgreSQL or MongoDB locally or in a safe container.",
      },
      firstWin: {
        ar: "استعلام يجيب سؤالًا حقيقيًا من جدول منتجات في أول أسبوع.",
        en: "A query answering a real question from a products table in week one.",
      },
    },
    lab: {
      kind: "browser-sql",
      route: {
        ar: "تشغيل SQL داخل المتصفح عند توفره على قاعدة تعليمية، ومختبر محلي آمن لقواعد الإنتاج ونسخها الاحتياطي.",
        en: "In-browser SQL where available on a teaching database, and a safe local lab for production databases and their backups.",
      },
    },
    stages: [
      {
        title: {
          ar: "لغة البيانات",
          en: "The language of data",
        },
        note: {
          ar: "استعلام وتصفية وتجميع وربط جداول من الصفر.",
          en: "Query, filter, aggregate, and join tables from zero.",
        },
        courseSlugs: ["sql"],
      },
      {
        title: {
          ar: "التصميم والنظرية",
          en: "Design and theory",
        },
        note: {
          ar: "نمذجة وتطبيع ومعاملات وفهارس بفهم لا حفظ.",
          en: "Modeling, normalization, transactions, and indexes with understanding, not memorization.",
        },
        courseSlugs: ["database-fundamentals"],
      },
      {
        title: {
          ar: "الإنتاج",
          en: "Production",
        },
        note: {
          ar: "اختر علائقية PostgreSQL أو مستندية MongoDB بحسب بياناتك، أو ادرسهما تباعًا.",
          en: "Choose relational PostgreSQL or document MongoDB by your data, or study both in sequence.",
        },
        courseSlugs: ["postgresql", "mongodb"],
      },
    ],
    capstone: {
      title: {
        ar: "قاعدة بيانات إنتاجية موثقة",
        en: "Documented production database",
      },
      spec: {
        ar: "تصميم مخطط كامل بفهارس مبررة وقياسات أداء ونسخ احتياطي مجرب الاسترداد وصلاحيات أقل امتياز، مع استعلامات تقارير حرفية النتائج.",
        en: "Design a complete schema with justified indexes, performance measurements, tested-restore backup, and least-privilege permissions, with report queries and literal results.",
      },
      starter: "capstones/full-stack (جزء قاعدة البيانات)",
      autoGraded: true,
      rubric: [
        {
          criterion: {
            ar: "اكتمال المتطلبات الوظيفية",
            en: "Functional completeness",
          },
          points: 30,
        },
        {
          criterion: {
            ar: "جودة الشيفرة أو التصميم وتنظيمه",
            en: "Code or design quality and organization",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "الاختبارات أو التحقق الموثق",
            en: "Tests or documented verification",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "التوثيق وعرض المشروع",
            en: "Documentation and project presentation",
          },
          points: 15,
        },
        {
          criterion: {
            ar: "الأمان والخصوصية والإتاحة",
            en: "Security, privacy, and accessibility",
          },
          points: 15,
        },
      ],
    },
    cvChecklist: {
      ar: [
        "مستودع GitHub عام بمشروع ختامي وREADME واضح بلقطات أو رابط حي",
        "سيرة ذاتية تربط كل مهارة بمشروع يثبتها لا بقائمة أدوات فقط",
        "وصف قراراتك التقنية وحدود مشروعك بصدق في المقابلة",
        "لا تدّعِ شهادة موثقة خادميًا قبل أن تكون حية فعلًا",
      ],
      en: [
        "A public GitHub repository with the capstone and a clear README with screenshots or a live link",
        "A CV linking every skill to a project proving it, not only a tool list",
        "Honestly describe your technical decisions and project limits in interviews",
        "Do not claim a server-verified certificate before it is actually live",
      ],
    },
    readiness: {
      level: "needs-external-practice",
      verdict: {
        ar: "المنصة توصلك لتصميم وإدارة قوية في مختبر؛ احتراف الإنتاج يحتاج بيانات حقيقية بحجمها وأعطالها ومسؤولية نسخ احتياطي لا تُستبدل بمحاكاة.",
        en: "The platform gets you to strong design and administration in a lab; production professional level needs real data at real scale, real faults, and backup responsibility no simulation replaces.",
      },
    },
  },
  {
    slug: "data-analysis",
    title: {
      ar: "تحليل البيانات والهندسة من الصفر إلى الاحتراف",
      en: "Data Analysis and Engineering from Zero to Professional",
    },
    goal: {
      ar: "تحويل بيانات خام إلى قرارات، وبناء خطوط بيانات موثوقة تصل في وقتها.",
      en: "Turn raw data into decisions, and build reliable data pipelines that arrive on time.",
    },
    prerequisites: {
      ar: ["اليوم صفر", "SQL وPython أساسيان قبل التعمق؛ يبنيان داخل المسار"],
      en: [
        "Day Zero",
        "SQL and Python are essential before depth; built inside the path",
      ],
    },
    onboarding: {
      tools: {
        ar: "جداول بيانات وPython ومتصفح؛ بيانات عينة آمنة لا بيانات عملاء حقيقية في التعلم.",
        en: "Spreadsheets, Python, and a browser; safe sample data, never real customer data while learning.",
      },
      firstWin: {
        ar: "لوحة مؤشرات صغيرة من ملف مبيعات تجريبي في أول أسبوعين.",
        en: "A small KPI dashboard from a sample sales file within two weeks.",
      },
    },
    lab: {
      kind: "browser-python",
      route: {
        ar: "تشغيل Python وSQL داخل المتصفح عند توفرهما على بيانات تعليمية، ومختبر محلي لخطوط البيانات الكبيرة.",
        en: "In-browser Python and SQL where available on teaching data, and a local lab for large data pipelines.",
      },
    },
    stages: [
      {
        title: {
          ar: "أدوات المحلل",
          en: "Analyst tools",
        },
        note: {
          ar: "جداول ثم استعلام ثم برمجة؛ ترتيب يبني كل خطوة على قبلها.",
          en: "Spreadsheets, then queries, then programming; each step builds on the last.",
        },
        courseSlugs: ["excel-data-analysis", "sql", "python"],
      },
      {
        title: {
          ar: "التحليل والعرض",
          en: "Analysis and presentation",
        },
        note: {
          ar: "اختر أداة عرض واحدة أولًا: Power BI أو Tableau.",
          en: "Pick one presentation tool first: Power BI or Tableau.",
        },
        courseSlugs: [
          "data-analysis",
          "data-visualization",
          "power-bi",
          "tableau",
        ],
      },
      {
        title: {
          ar: "العلم والهندسة",
          en: "Science and engineering",
        },
        note: {
          ar: "من تحليل لمرة واحدة إلى أنظمة بيانات تعمل كل يوم.",
          en: "From one-off analysis to data systems running every day.",
        },
        courseSlugs: [
          "data-science",
          "business-intelligence",
          "data-engineering",
        ],
      },
      {
        title: {
          ar: "ضمن الخطة",
          en: "Planned",
        },
        note: {
          ar: "تظهر حتى تتوفر؛ خطتك الحالية لا تعتمد عليها.",
          en: "Shown until available; your current plan does not depend on them.",
        },
        courseSlugs: [
          "data-warehousing",
          "big-data-spark",
          "kafka-streaming",
          "modern-data-stack",
          "data-governance",
        ],
      },
    ],
    capstone: {
      title: {
        ar: "مشروع بيانات من الخام إلى القرار",
        en: "Data project from raw to decision",
      },
      spec: {
        ar: "بيانات خام موثقة المصدر، وتنظيف قابل لإعادة التشغيل، وتحليل ولوحة مؤشرات، وتوصية قرار بحدودها وأخلاقياتها، مع شيفرة ونتائج حرفية.",
        en: "Raw data with documented source, re-runnable cleaning, analysis and KPI dashboard, and a decision recommendation with its limits and ethics, with code and literal results.",
      },
      starter: "",
      autoGraded: false,
      rubric: [
        {
          criterion: {
            ar: "اكتمال المتطلبات الوظيفية",
            en: "Functional completeness",
          },
          points: 30,
        },
        {
          criterion: {
            ar: "جودة الشيفرة أو التصميم وتنظيمه",
            en: "Code or design quality and organization",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "الاختبارات أو التحقق الموثق",
            en: "Tests or documented verification",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "التوثيق وعرض المشروع",
            en: "Documentation and project presentation",
          },
          points: 15,
        },
        {
          criterion: {
            ar: "الأمان والخصوصية والإتاحة",
            en: "Security, privacy, and accessibility",
          },
          points: 15,
        },
      ],
    },
    cvChecklist: {
      ar: [
        "مستودع GitHub عام بمشروع ختامي وREADME واضح بلقطات أو رابط حي",
        "سيرة ذاتية تربط كل مهارة بمشروع يثبتها لا بقائمة أدوات فقط",
        "وصف قراراتك التقنية وحدود مشروعك بصدق في المقابلة",
        "لا تدّعِ شهادة موثقة خادميًا قبل أن تكون حية فعلًا",
      ],
      en: [
        "A public GitHub repository with the capstone and a clear README with screenshots or a live link",
        "A CV linking every skill to a project proving it, not only a tool list",
        "Honestly describe your technical decisions and project limits in interviews",
        "Do not claim a server-verified certificate before it is actually live",
      ],
    },
    readiness: {
      level: "needs-external-practice",
      verdict: {
        ar: "المنصة تعلمك الأدوات والمنهج؛ الاحتراف يحتاج بيانات عمل حقيقية وأسئلة أصحاب قرار ومسؤولية خصوصية خارج بيانات العينة.",
        en: "The platform teaches tools and method; professional level needs real business data, decision-makers' questions, and privacy responsibility beyond sample data.",
      },
    },
  },
  {
    slug: "artificial-intelligence",
    title: {
      ar: "الذكاء الاصطناعي من الصفر إلى الاحتراف",
      en: "Artificial Intelligence from Zero to Professional",
    },
    goal: {
      ar: "بناء أنظمة ذكاء اصطناعي مسؤولة: من الأساس الرياضي إلى منتج منشور مراقب.",
      en: "Build responsible AI systems: from mathematical foundations to a monitored deployed product.",
    },
    prerequisites: {
      ar: [
        "اليوم صفر",
        "Python ورياضيات المسار (جبر خطي واحتمالات) قبل تعلم الآلة العميق",
      ],
      en: [
        "Day Zero",
        "Python and path mathematics (linear algebra and probability) before deep machine learning",
      ],
    },
    onboarding: {
      tools: {
        ar: "Python ومتصفح؛ وحدة معالجة رسومية مفيدة للتعلم العميق وليست شرطًا للبدء.",
        en: "Python and a browser; a GPU helps deep learning but is not required to start.",
      },
      firstWin: {
        ar: "نموذج بسيط يتنبأ برقم وتقيس خطأه بنفسك في أول أسابيع تعلم الآلة.",
        en: "A simple model predicting a number whose error you measure yourself, in the first machine-learning weeks.",
      },
    },
    lab: {
      kind: "browser-python",
      route: {
        ar: "تشغيل Python داخل المتصفح عند توفره للنماذج الصغيرة، ومختبر محلي أو سحابي آمن للتدريب الكبير دون رفع بيانات خاصة.",
        en: "In-browser Python where available for small models, and a safe local or cloud lab for large training without uploading private data.",
      },
    },
    stages: [
      {
        title: {
          ar: "الأساس",
          en: "Foundation",
        },
        note: {
          ar: "ذكاء كلاسيكي وأدواته الرياضية قبل النماذج الحديثة.",
          en: "Classical AI and its mathematical tools before modern models.",
        },
        courseSlugs: [
          "ai-fundamentals",
          "python",
          "linear-algebra",
          "probability-statistics",
        ],
      },
      {
        title: {
          ar: "تعلم الآلة والعمق",
          en: "Machine and deep learning",
        },
        note: {
          ar: "تقييم صادق قبل تعقيد النموذج، دائمًا.",
          en: "Honest evaluation before model complexity, always.",
        },
        courseSlugs: ["machine-learning", "deep-learning"],
      },
      {
        title: {
          ar: "التطبيقات الحديثة",
          en: "Modern applications",
        },
        note: {
          ar: "اختر تطبيقًا واحدًا تتعمق فيه: نص أو صورة أو توليد.",
          en: "Pick one application to deepen: text, vision, or generation.",
        },
        courseSlugs: [
          "generative-ai",
          "natural-language-processing",
          "computer-vision",
        ],
      },
      {
        title: {
          ar: "الإنتاج وضمن الخطة",
          en: "Production and planned",
        },
        note: {
          ar: "MLOps متاح للإنتاج؛ الباقي ضمن الخطة حتى يتوفر.",
          en: "MLOps is available for production; the rest is planned until it exists.",
        },
        courseSlugs: [
          "mlops",
          "transformers-llms",
          "rag-systems",
          "ai-agents",
          "reinforcement-learning",
          "ai-safety-ethics",
          "ai-research",
        ],
      },
    ],
    capstone: {
      title: {
        ar: "منتج ذكاء اصطناعي مقيّم ومنشور",
        en: "Evaluated, deployed AI product",
      },
      spec: {
        ar: "مشكلة حقيقية وبيانات موثقة ونموذج مقارن بأساس بسيط وتقييم على بيانات لم يرها ونشر مراقب الانحراف، مع حدود أخلاقية معلنة.",
        en: "A real problem, documented data, a model compared against a simple baseline, evaluation on unseen data, and drift-monitored deployment, with declared ethical limits.",
      },
      starter: "",
      autoGraded: false,
      rubric: [
        {
          criterion: {
            ar: "اكتمال المتطلبات الوظيفية",
            en: "Functional completeness",
          },
          points: 30,
        },
        {
          criterion: {
            ar: "جودة الشيفرة أو التصميم وتنظيمه",
            en: "Code or design quality and organization",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "الاختبارات أو التحقق الموثق",
            en: "Tests or documented verification",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "التوثيق وعرض المشروع",
            en: "Documentation and project presentation",
          },
          points: 15,
        },
        {
          criterion: {
            ar: "الأمان والخصوصية والإتاحة",
            en: "Security, privacy, and accessibility",
          },
          points: 15,
        },
      ],
    },
    cvChecklist: {
      ar: [
        "مستودع GitHub عام بمشروع ختامي وREADME واضح بلقطات أو رابط حي",
        "سيرة ذاتية تربط كل مهارة بمشروع يثبتها لا بقائمة أدوات فقط",
        "وصف قراراتك التقنية وحدود مشروعك بصدق في المقابلة",
        "لا تدّعِ شهادة موثقة خادميًا قبل أن تكون حية فعلًا",
      ],
      en: [
        "A public GitHub repository with the capstone and a clear README with screenshots or a live link",
        "A CV linking every skill to a project proving it, not only a tool list",
        "Honestly describe your technical decisions and project limits in interviews",
        "Do not claim a server-verified certificate before it is actually live",
      ],
    },
    readiness: {
      level: "needs-external-practice",
      verdict: {
        ar: "المنصة تبني فهمًا وتطبيقًا قويين؛ احتراف الذكاء يحتاج بيانات حقيقية وحسابًا أكبر وتقييمًا ميدانيًا ومسؤولية نشر لا تكتمل داخل دروس.",
        en: "The platform builds strong understanding and application; AI professional level needs real data, larger compute, field evaluation, and deployment responsibility that lessons alone cannot complete.",
      },
    },
  },
  {
    slug: "cloud-computing",
    title: {
      ar: "الحوسبة السحابية من الصفر إلى الاحتراف",
      en: "Cloud Computing from Zero to Professional",
    },
    goal: {
      ar: "بناء وتشغيل أنظمة على سحابة كبرى بأمان وكلفة مضبوطة وموثوقية مقاسة.",
      en: "Build and run systems on a major cloud securely, with controlled cost and measured reliability.",
    },
    prerequisites: {
      ar: ["اليوم صفر", "لينكس وشبكات أساسية قبل أي مزود سحابي"],
      en: ["Day Zero", "Linux and basic networking before any cloud provider"],
    },
    onboarding: {
      tools: {
        ar: "حساب سحابي بحدود إنفاق صارمة وتنبيهات كلفة من أول يوم؛ لا موارد مدفوعة بلا سقف.",
        en: "A cloud account with strict spending limits and cost alerts from day one; no paid resources without a cap.",
      },
      firstWin: {
        ar: "نشر صفحة ثابتة على السحابة برابط https وكلفة صفرية تقريبًا في أول أسبوع.",
        en: "Deploy a static page on the cloud with an https link at near-zero cost in week one.",
      },
    },
    lab: {
      kind: "local",
      route: {
        ar: "مختبر حسابك السحابي الخاص بحدود كلفة؛ المنصة لا تشغّل موارد سحابية باسمك ولا تتحمل فواتيرك.",
        en: "Your own cloud account lab with cost limits; the platform runs no cloud resources in your name and bears no bills for you.",
      },
    },
    stages: [
      {
        title: {
          ar: "المفاهيم أولًا",
          en: "Concepts first",
        },
        note: {
          ar: "نموذج المسؤولية المشتركة قبل أزرار أي مزود.",
          en: "The shared-responsibility model before any provider's buttons.",
        },
        courseSlugs: ["cloud-fundamentals", "linux", "networking-fundamentals"],
      },
      {
        title: {
          ar: "مزود واحد بعمق",
          en: "One provider in depth",
        },
        note: {
          ar: "اختر مزودًا واحدًا أولًا بحسب سوقك؛ الباقي مقارنة لاحقة.",
          en: "Pick one provider first by your market; the rest is later comparison.",
        },
        courseSlugs: ["aws", "azure", "google-cloud"],
      },
    ],
    capstone: {
      title: {
        ar: "نظام سحابي إنتاجي بكلفة موثقة",
        en: "Production cloud system with documented cost",
      },
      spec: {
        ar: "تطبيق منشور ببنية كشيفرة وصلاحيات أقل امتياز ومراقبة ونسخ احتياطي وخطة استرداد مجربة، مع تقرير كلفة شهري حقيقي.",
        en: "A deployed app with infrastructure as code, least-privilege permissions, monitoring, backup, and a tested recovery plan, with a real monthly cost report.",
      },
      starter: "",
      autoGraded: false,
      rubric: [
        {
          criterion: {
            ar: "اكتمال المتطلبات الوظيفية",
            en: "Functional completeness",
          },
          points: 30,
        },
        {
          criterion: {
            ar: "جودة الشيفرة أو التصميم وتنظيمه",
            en: "Code or design quality and organization",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "الاختبارات أو التحقق الموثق",
            en: "Tests or documented verification",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "التوثيق وعرض المشروع",
            en: "Documentation and project presentation",
          },
          points: 15,
        },
        {
          criterion: {
            ar: "الأمان والخصوصية والإتاحة",
            en: "Security, privacy, and accessibility",
          },
          points: 15,
        },
      ],
    },
    cvChecklist: {
      ar: [
        "مستودع GitHub عام بمشروع ختامي وREADME واضح بلقطات أو رابط حي",
        "سيرة ذاتية تربط كل مهارة بمشروع يثبتها لا بقائمة أدوات فقط",
        "وصف قراراتك التقنية وحدود مشروعك بصدق في المقابلة",
        "لا تدّعِ شهادة موثقة خادميًا قبل أن تكون حية فعلًا",
      ],
      en: [
        "A public GitHub repository with the capstone and a clear README with screenshots or a live link",
        "A CV linking every skill to a project proving it, not only a tool list",
        "Honestly describe your technical decisions and project limits in interviews",
        "Do not claim a server-verified certificate before it is actually live",
      ],
    },
    readiness: {
      level: "needs-external-practice",
      verdict: {
        ar: "المنصة تعلمك التصميم والتشغيل؛ الاحتراف يحتاج حسابًا حقيقيًا بفواتيره وحوادثه وشهادات مزود رسمية خارج المنصة.",
        en: "The platform teaches design and operations; professional level needs a real account with its bills and incidents, plus official provider certifications outside the platform.",
      },
    },
  },
  {
    slug: "devops-reliability",
    title: {
      ar: "DevOps والموثوقية من الصفر إلى الاحتراف",
      en: "DevOps and Reliability from Zero to Professional",
    },
    goal: {
      ar: "أتمتة بناء البرمجيات ونشرها وتشغيلها بموثوقية مقاسة وحوادث مُدارة بهدوء.",
      en: "Automate building, deploying, and running software with measured reliability and calmly managed incidents.",
    },
    prerequisites: {
      ar: ["اليوم صفر", "لينكس وGit قبل الحاويات والأتمتة"],
      en: ["Day Zero", "Linux and Git before containers and automation"],
    },
    onboarding: {
      tools: {
        ar: "لينكس أو آلة افتراضية وGit وDocker محليًا؛ حساب سحابي محدود الكلفة لاحقًا.",
        en: "Linux or a virtual machine, Git, and local Docker; a cost-limited cloud account later.",
      },
      firstWin: {
        ar: "حاوية تشغّل تطبيقك الصغير بأمر واحد في أول أسبوعين.",
        en: "A container running your small app with one command within two weeks.",
      },
    },
    lab: {
      kind: "local",
      route: {
        ar: "مختبر محلي آمن للحاويات وخطوط النشر؛ النشر الحقيقي على حساباتك وبحدود كلفة واضحة.",
        en: "Safe local lab for containers and pipelines; real deployment on your accounts with clear cost limits.",
      },
    },
    stages: [
      {
        title: {
          ar: "الأساس",
          en: "Foundation",
        },
        note: {
          ar: "نظام وتحكم بالنسخ وحاويات، بهذا الترتيب.",
          en: "System, version control, and containers, in this order.",
        },
        courseSlugs: ["linux", "git-github", "docker"],
      },
      {
        title: {
          ar: "الأتمتة والتنسيق",
          en: "Automation and orchestration",
        },
        note: {
          ar: "خط نشر ثم تنسيق ثم بنية كشيفرة وإعدادات.",
          en: "Pipeline, then orchestration, then infrastructure as code and configuration.",
        },
        courseSlugs: ["ci-cd", "kubernetes", "terraform", "ansible"],
      },
      {
        title: {
          ar: "التشغيل والموثوقية",
          en: "Operations and reliability",
        },
        note: {
          ar: "مراقبة وموثوقية؛ هندسة المنصات ضمن الخطة حتى تتوفر.",
          en: "Observability and reliability; platform engineering is planned until available.",
        },
        courseSlugs: [
          "observability",
          "site-reliability-engineering",
          "platform-engineering",
        ],
      },
    ],
    capstone: {
      title: {
        ar: "خط نشر كامل لتطبيق حقيقي",
        en: "Complete delivery pipeline for a real app",
      },
      spec: {
        ar: "تطبيق بحاويات وخط CI/CD واختبارات وبنية كشيفرة ومراقبة وتنبيهات وخطة تراجع مجربة، مع قياس زمن نشر ومعدل فشل حقيقيين.",
        en: "An app with containers, a CI/CD pipeline, tests, infrastructure as code, monitoring, alerts, and a tested rollback plan, with real deployment-time and failure-rate measurements.",
      },
      starter: "capstones/full-stack (أساس التطبيق)",
      autoGraded: true,
      rubric: [
        {
          criterion: {
            ar: "اكتمال المتطلبات الوظيفية",
            en: "Functional completeness",
          },
          points: 30,
        },
        {
          criterion: {
            ar: "جودة الشيفرة أو التصميم وتنظيمه",
            en: "Code or design quality and organization",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "الاختبارات أو التحقق الموثق",
            en: "Tests or documented verification",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "التوثيق وعرض المشروع",
            en: "Documentation and project presentation",
          },
          points: 15,
        },
        {
          criterion: {
            ar: "الأمان والخصوصية والإتاحة",
            en: "Security, privacy, and accessibility",
          },
          points: 15,
        },
      ],
    },
    cvChecklist: {
      ar: [
        "مستودع GitHub عام بمشروع ختامي وREADME واضح بلقطات أو رابط حي",
        "سيرة ذاتية تربط كل مهارة بمشروع يثبتها لا بقائمة أدوات فقط",
        "وصف قراراتك التقنية وحدود مشروعك بصدق في المقابلة",
        "لا تدّعِ شهادة موثقة خادميًا قبل أن تكون حية فعلًا",
      ],
      en: [
        "A public GitHub repository with the capstone and a clear README with screenshots or a live link",
        "A CV linking every skill to a project proving it, not only a tool list",
        "Honestly describe your technical decisions and project limits in interviews",
        "Do not claim a server-verified certificate before it is actually live",
      ],
    },
    readiness: {
      level: "needs-external-practice",
      verdict: {
        ar: "المنصة والمختبر يبنيان المهارة؛ احتراف الموثوقية يحتاج نظامًا حقيقيًا بمستخدمين وحوادث ومناوبات لا تحاكيها الدروس.",
        en: "The platform and lab build the skill; reliability professional level needs a real system with users, incidents, and on-call duty lessons cannot simulate.",
      },
    },
  },
  {
    slug: "software-engineering",
    title: {
      ar: "هندسة البرمجيات من الصفر إلى الاحتراف",
      en: "Software Engineering from Zero to Professional",
    },
    goal: {
      ar: "بناء برمجيات كبيرة قابلة للصيانة: تصميم وأنماط ومعمارية وعمل جماعي منظم.",
      en: "Build large maintainable software: design, patterns, architecture, and organized teamwork.",
    },
    prerequisites: {
      ar: [
        "اليوم صفر",
        "لغة برمجة واحدة ومشروع صغير منجز قبل الأنماط والمعمارية",
      ],
      en: [
        "Day Zero",
        "One programming language and one finished small project before patterns and architecture",
      ],
    },
    onboarding: {
      tools: {
        ar: "VS Code وGit وحساب GitHub؛ مشروعك السابق مادة إعادة التصميم.",
        en: "VS Code, Git, and a GitHub account; your previous project is redesign material.",
      },
      firstWin: {
        ar: "إعادة تنظيم مشروعك الصغير بوحدات واضحة واختبارات في أول أسبوعين.",
        en: "Reorganize your small project into clear modules with tests within two weeks.",
      },
    },
    lab: {
      kind: "local",
      route: {
        ar: "مختبر محلي ومستودع GitHub خاص أو عام؛ مراجعة شيفرة حقيقية تحتاج زملاء خارج المنصة.",
        en: "Local lab and a private or public GitHub repository; real code review needs peers outside the platform.",
      },
    },
    stages: [
      {
        title: {
          ar: "المهنة وأدواتها",
          en: "The profession and its tools",
        },
        note: {
          ar: "كيف يعمل المهندسون معًا قبل تعقيد التصميم.",
          en: "How engineers work together before design complexity.",
        },
        courseSlugs: [
          "software-engineering",
          "git-github",
          "object-oriented-programming",
        ],
      },
      {
        title: {
          ar: "التصميم",
          en: "Design",
        },
        note: {
          ar: "أنماط عند الحاجة لا للزينة، ومعمارية بقرارات موثقة.",
          en: "Patterns when needed, not for decoration; architecture with documented decisions.",
        },
        courseSlugs: ["design-patterns", "software-architecture"],
      },
      {
        title: {
          ar: "النطاق والفريق",
          en: "Scale and team",
        },
        note: {
          ar: "تصميم أنظمة كبيرة وإدارة عمل فريق بلا فوضى.",
          en: "Designing large systems and managing team work without chaos.",
        },
        courseSlugs: ["system-design", "agile"],
      },
    ],
    capstone: {
      title: {
        ar: "منتج برمجي موثق القرارات",
        en: "Software product with documented decisions",
      },
      spec: {
        ar: "منتج متعدد الوحدات باختبارات وسجل قرارات معمارية ومراجعة شيفرة موثقة وخطة صيانة، مع قياس جودة قبل/بعد إعادة تصميم.",
        en: "A multi-module product with tests, an architecture decision record, documented code review, and a maintenance plan, with before/after quality measurements of a redesign.",
      },
      starter: "capstones/full-stack (أساس المنتج)",
      autoGraded: true,
      rubric: [
        {
          criterion: {
            ar: "اكتمال المتطلبات الوظيفية",
            en: "Functional completeness",
          },
          points: 30,
        },
        {
          criterion: {
            ar: "جودة الشيفرة أو التصميم وتنظيمه",
            en: "Code or design quality and organization",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "الاختبارات أو التحقق الموثق",
            en: "Tests or documented verification",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "التوثيق وعرض المشروع",
            en: "Documentation and project presentation",
          },
          points: 15,
        },
        {
          criterion: {
            ar: "الأمان والخصوصية والإتاحة",
            en: "Security, privacy, and accessibility",
          },
          points: 15,
        },
      ],
    },
    cvChecklist: {
      ar: [
        "مستودع GitHub عام بمشروع ختامي وREADME واضح بلقطات أو رابط حي",
        "سيرة ذاتية تربط كل مهارة بمشروع يثبتها لا بقائمة أدوات فقط",
        "وصف قراراتك التقنية وحدود مشروعك بصدق في المقابلة",
        "لا تدّعِ شهادة موثقة خادميًا قبل أن تكون حية فعلًا",
      ],
      en: [
        "A public GitHub repository with the capstone and a clear README with screenshots or a live link",
        "A CV linking every skill to a project proving it, not only a tool list",
        "Honestly describe your technical decisions and project limits in interviews",
        "Do not claim a server-verified certificate before it is actually live",
      ],
    },
    readiness: {
      level: "needs-external-practice",
      verdict: {
        ar: "المنصة تعلمك المنهج والتصميم؛ احتراف الهندسة يثبت في فريق حقيقي بمراجعات ومواعيد ومستخدمين، وهو خارج أي منصة وحدها.",
        en: "The platform teaches method and design; engineering professional level is proven in a real team with reviews, deadlines, and users — beyond any platform alone.",
      },
    },
  },
  {
    slug: "software-testing",
    title: {
      ar: "اختبار البرمجيات والأتمتة",
      en: "Software Testing and Automation",
    },
    goal: {
      ar: "اكتشاف العيوب قبل المستخدمين وبناء اختبارات آلية تحرس كل تغيير.",
      en: "Find defects before users do and build automated tests guarding every change.",
    },
    prerequisites: {
      ar: ["اليوم صفر", "أساسيات لغة برمجة وGit قبل أتمتة الاختبارات"],
      en: [
        "Day Zero",
        "Programming language and Git basics before test automation",
      ],
    },
    onboarding: {
      tools: {
        ar: "VS Code ومتصفح وأدوات اختبار مجانية؛ تطبيق تجريبي آمن لا نظام إنتاج حقيقي.",
        en: "VS Code, a browser, and free testing tools; a safe sample app, never a real production system.",
      },
      firstWin: {
        ar: "خطة اختبار لصفحة تسجيل دخول تجريبية بحالات حدية في أول أسبوع.",
        en: "A test plan for a sample login page with edge cases in week one.",
      },
    },
    lab: {
      kind: "local",
      route: {
        ar: "مختبر محلي آمن على تطبيقات تجريبية؛ اختبار أنظمة حقيقية بإذن أصحابها فقط.",
        en: "Safe local lab on sample applications; testing real systems only with their owners' permission.",
      },
    },
    stages: [
      {
        title: {
          ar: "عقلية الاختبار",
          en: "Testing mindset",
        },
        note: {
          ar: "ماذا تختبر ولماذا، قبل أي أداة أتمتة.",
          en: "What to test and why, before any automation tool.",
        },
        courseSlugs: ["software-testing"],
      },
      {
        title: {
          ar: "الأتمتة",
          en: "Automation",
        },
        note: {
          ar: "اختبارات وحدة وتكامل وواجهة تعمل في خط النشر.",
          en: "Unit, integration, and UI tests running in the delivery pipeline.",
        },
        courseSlugs: ["test-automation"],
      },
    ],
    capstone: {
      title: {
        ar: "حزمة اختبارات حارسة",
        en: "Guarding test suite",
      },
      spec: {
        ar: "حزمة اختبارات آلية لتطبيق كامل بتغطية مبررة وتقارير عيوب احترافية وتشغيل في CI يمنع دمج تغيير كاسر، مع إثبات فشل عند إدخال عطل عمدًا.",
        en: "An automated test suite for a complete app with justified coverage, professional defect reports, and CI runs blocking breaking changes, proven by failing on a deliberately introduced fault.",
      },
      starter: "capstones/web-foundations + capstones/full-stack (اختباراتهما)",
      autoGraded: true,
      rubric: [
        {
          criterion: {
            ar: "اكتمال المتطلبات الوظيفية",
            en: "Functional completeness",
          },
          points: 30,
        },
        {
          criterion: {
            ar: "جودة الشيفرة أو التصميم وتنظيمه",
            en: "Code or design quality and organization",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "الاختبارات أو التحقق الموثق",
            en: "Tests or documented verification",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "التوثيق وعرض المشروع",
            en: "Documentation and project presentation",
          },
          points: 15,
        },
        {
          criterion: {
            ar: "الأمان والخصوصية والإتاحة",
            en: "Security, privacy, and accessibility",
          },
          points: 15,
        },
      ],
    },
    cvChecklist: {
      ar: [
        "مستودع GitHub عام بمشروع ختامي وREADME واضح بلقطات أو رابط حي",
        "سيرة ذاتية تربط كل مهارة بمشروع يثبتها لا بقائمة أدوات فقط",
        "وصف قراراتك التقنية وحدود مشروعك بصدق في المقابلة",
        "لا تدّعِ شهادة موثقة خادميًا قبل أن تكون حية فعلًا",
      ],
      en: [
        "A public GitHub repository with the capstone and a clear README with screenshots or a live link",
        "A CV linking every skill to a project proving it, not only a tool list",
        "Honestly describe your technical decisions and project limits in interviews",
        "Do not claim a server-verified certificate before it is actually live",
      ],
    },
    readiness: {
      level: "needs-external-practice",
      verdict: {
        ar: "المنصة تعلمك المنهج والأدوات؛ الاحتراف يحتاج منتجًا حقيقيًا بعيوبه وضغط مواعيده وفريق يقرر معك أولويات الإصلاح.",
        en: "The platform teaches method and tools; professional level needs a real product with its defects, deadline pressure, and a team deciding fix priorities with you.",
      },
    },
  },
  {
    slug: "intensive-programs",
    title: {
      ar: "البرامج المكثفة",
      en: "Intensive Programs",
    },
    goal: {
      ar: "مهارات داعمة مركزة في وقت قصير: ذكاء اصطناعي تطبيقي وأتمتة وإنجليزية تقنية.",
      en: "Focused supporting skills in short time: applied AI, automation, and technical English.",
    },
    prerequisites: {
      ar: [
        "اليوم صفر مفيد قبل برامج بناء المواقع",
        "لا خبرة برمجة مطلوبة لمعظمها؛ كل برنامج يعلن متطلباته",
      ],
      en: [
        "Day Zero helps before website-building programs",
        "No programming experience for most; each program declares its prerequisites",
      ],
    },
    onboarding: {
      tools: {
        ar: "متصفح وحسابات الأدوات المجانية لكل برنامج؛ راجع حدود الخصوصية قبل رفع أي بيانات.",
        en: "A browser and free tool accounts per program; review privacy limits before uploading any data.",
      },
      firstWin: {
        ar: "نتيجة عملية صغيرة من أول برنامج: صفحة أو أتمتة أو محتوى منشور بإذنك.",
        en: "A small practical result from your first program: a page, an automation, or content published with your permission.",
      },
    },
    lab: {
      kind: "local",
      route: {
        ar: "أدوات خارجية بحساباتك؛ لا ترفع بيانات خاصة، وراجع شروط كل أداة وكلفتها قبل الاشتراك.",
        en: "External tools on your accounts; never upload private data, and review each tool's terms and cost before subscribing.",
      },
    },
    stages: [
      {
        title: {
          ar: "بناء بأدوات الذكاء",
          en: "Building with AI tools",
        },
        note: {
          ar: "من فكرة إلى موقع أو شيفرة بمساعدة ذكاء اصطناعي ومراجعة بشرية.",
          en: "From idea to website or code with AI assistance and human review.",
        },
        courseSlugs: [
          "vibe-coding",
          "antigravity",
          "ai-website",
          "claude-code",
        ],
      },
      {
        title: {
          ar: "أتمتة وتصميم ودخل",
          en: "Automation, design, and income",
        },
        note: {
          ar: "أتمتة مهام وتصميم محتوى وفرص دخل بواقعية وبلا وعود مضمونة.",
          en: "Task automation, content design, and income opportunities realistically, with no guaranteed promises.",
        },
        courseSlugs: ["automation", "ai-design", "ai-income"],
      },
      {
        title: {
          ar: "ضمن الخطة",
          en: "Planned",
        },
        note: {
          ar: "إنجليزية قراءة أوراق وتوثيق الذكاء الاصطناعي، ضمن الخطة حتى تتوفر.",
          en: "English for reading AI papers and documentation, planned until available.",
        },
        courseSlugs: ["english-for-ai"],
      },
    ],
    capstone: {
      title: {
        ar: "مشروع مكثف منشور",
        en: "Published intensive project",
      },
      spec: {
        ar: "منتج صغير كامل بأدوات البرنامج: موقع أو أتمتة تعمل أو محتوى، مع توثيق ما صنعته أنت وما ساعد فيه الذكاء الاصطناعي ومراجعتك له.",
        en: "A complete small product with the program's tools: a website, working automation, or content, documenting what you made, what AI helped with, and your review of it.",
      },
      starter: "",
      autoGraded: false,
      rubric: [
        {
          criterion: {
            ar: "اكتمال المتطلبات الوظيفية",
            en: "Functional completeness",
          },
          points: 30,
        },
        {
          criterion: {
            ar: "جودة الشيفرة أو التصميم وتنظيمه",
            en: "Code or design quality and organization",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "الاختبارات أو التحقق الموثق",
            en: "Tests or documented verification",
          },
          points: 20,
        },
        {
          criterion: {
            ar: "التوثيق وعرض المشروع",
            en: "Documentation and project presentation",
          },
          points: 15,
        },
        {
          criterion: {
            ar: "الأمان والخصوصية والإتاحة",
            en: "Security, privacy, and accessibility",
          },
          points: 15,
        },
      ],
    },
    cvChecklist: {
      ar: [
        "مستودع GitHub عام بمشروع ختامي وREADME واضح بلقطات أو رابط حي",
        "سيرة ذاتية تربط كل مهارة بمشروع يثبتها لا بقائمة أدوات فقط",
        "وصف قراراتك التقنية وحدود مشروعك بصدق في المقابلة",
        "لا تدّعِ شهادة موثقة خادميًا قبل أن تكون حية فعلًا",
      ],
      en: [
        "A public GitHub repository with the capstone and a clear README with screenshots or a live link",
        "A CV linking every skill to a project proving it, not only a tool list",
        "Honestly describe your technical decisions and project limits in interviews",
        "Do not claim a server-verified certificate before it is actually live",
      ],
    },
    readiness: {
      level: "needs-external-practice",
      verdict: {
        ar: "البرامج المكثفة تفتح بابًا سريعًا ولا تصنع متخصصًا وحدها؛ التعمق في مسار تخصصي كامل وممارسة خارجية هما طريق الاحتراف، ولا دخل مضمونًا بأي أداة.",
        en: "Intensive programs open a fast door and do not make a specialist alone; depth in a full specialization path and external practice are the road to professional level, and no tool guarantees income.",
      },
    },
  },
];

export function getGuidedPath(slug: string): GuidedPath | undefined {
  return guidedPaths.find((path) => path.slug === slug);
}
