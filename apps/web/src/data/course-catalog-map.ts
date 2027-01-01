export type CourseMapStatus = "available" | "inProgress" | "planned";

export type CourseMapItem = {
  slug: string;
  code: string;
  titleAr: string;
  titleEn: string;
  status: CourseMapStatus;
  href?: string;
};

export type CourseDomain = {
  slug: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  courses: CourseMapItem[];
};

export const courseCatalogMap: CourseDomain[] = [
  {
    slug: "web-development",
    titleAr: "تطوير الويب",
    titleEn: "Web development",
    descriptionAr:
      "بناء مواقع الويب وواجهاتها وخدماتها الخلفية من الصفحة الأولى إلى واجهات برمجية إنتاجية.",
    descriptionEn:
      "Build websites, their interfaces, and backend services, from the first page to production APIs.",
    courses: [
      {
        slug: "day-zero",
        code: "Day 0",
        titleAr: "اليوم صفر: قبل أول كورس",
        titleEn: "Day Zero: Before Your First Course",
        status: "available",
        href: "/courses/day-zero",
      },
      {
        slug: "html",
        code: "HTML",
        titleAr: "HTML",
        titleEn: "HTML",
        status: "available",
        href: "/courses/html",
      },
      {
        slug: "css",
        code: "CSS",
        titleAr: "CSS",
        titleEn: "CSS",
        status: "available",
        href: "/courses/css",
      },
      {
        slug: "tailwind-css",
        code: "Tailwind",
        titleAr: "تصميم الواجهات بـTailwind CSS",
        titleEn: "Interface Design with Tailwind CSS",
        status: "available",
        href: "/courses/tailwind-css",
      },
      {
        slug: "javascript",
        code: "JS",
        titleAr: "JavaScript",
        titleEn: "JavaScript",
        status: "available",
        href: "/courses/javascript",
      },
      {
        slug: "typescript",
        code: "TS",
        titleAr: "TypeScript",
        titleEn: "TypeScript",
        status: "available",
        href: "/courses/typescript",
      },
      {
        slug: "react",
        code: "React",
        titleAr: "React",
        titleEn: "React",
        status: "available",
        href: "/courses/react",
      },
      {
        slug: "angular",
        code: "Ng",
        titleAr: "Angular",
        titleEn: "Angular",
        status: "available",
        href: "/courses/angular",
      },
      {
        slug: "vue",
        code: "Vue",
        titleAr: "Vue.js",
        titleEn: "Vue.js",
        status: "available",
        href: "/courses/vue",
      },
      {
        slug: "nextjs",
        code: "Next",
        titleAr: "Next.js",
        titleEn: "Next.js",
        status: "available",
        href: "/courses/nextjs",
      },
      {
        slug: "nodejs",
        code: "Node",
        titleAr: "Node.js",
        titleEn: "Node.js",
        status: "available",
        href: "/courses/nodejs",
      },
      {
        slug: "nestjs",
        code: "NestJS",
        titleAr: "بناء APIs إنتاجية بـNestJS",
        titleEn: "Production APIs with NestJS",
        status: "available",
        href: "/courses/nestjs",
      },
      {
        slug: "django",
        code: "Django",
        titleAr: "تطوير الويب بـDjango",
        titleEn: "Web development with Django",
        status: "available",
        href: "/courses/django",
      },
      {
        slug: "rest-openapi",
        code: "API",
        titleAr: "واجهات REST وOpenAPI",
        titleEn: "REST APIs and OpenAPI",
        status: "available",
        href: "/courses/rest-openapi",
      },
      {
        slug: "graphql",
        code: "GraphQL",
        titleAr: "بناء واجهات GraphQL",
        titleEn: "Building GraphQL APIs",
        status: "available",
        href: "/courses/graphql",
      },
      {
        slug: "laravel",
        code: "Laravel",
        titleAr: "Laravel: تطبيقات ويب وAPIs إنتاجية بـPHP الحديثة",
        titleEn: "Laravel: production web apps and APIs with modern PHP",
        status: "available",
        href: "/courses/laravel",
      },
      {
        slug: "web-performance",
        code: "Perf",
        titleAr: "أداء الويب وتحسينه (Web Performance and Optimization)",
        titleEn: "Web Performance and Optimization",
        status: "available",
        href: "/courses/web-performance",
      },
    ],
  },
  {
    slug: "design-user-experience",
    titleAr: "التصميم وتجربة المستخدم",
    titleEn: "Design and user experience",
    descriptionAr:
      "بحث مستخدم وتصميم واجهات وتفاعل واختبار قابلية استخدام وإمكانية وصول، من المشكلة إلى منتج مختبر ومسلّم.",
    descriptionEn:
      "User research, interface and interaction design, usability testing, and accessibility, from problem to a tested, handed-off product.",
    courses: [
      {
        slug: "ui-ux-design",
        code: "UI/UX",
        titleAr:
          "تصميم واجهات وتجربة المستخدم (UI/UX Design): من بحث المستخدم إلى منتج مختبر ومسلّم",
        titleEn:
          "UI/UX design: from user research to a tested, handed-off product",
        status: "available",
        href: "/courses/ui-ux-design",
      },
    ],
  },
  {
    slug: "mobile-desktop-apps",
    titleAr: "تطبيقات الهاتف وسطح المكتب",
    titleEn: "Mobile and desktop applications",
    descriptionAr:
      "بناء تطبيقات الهاتف وسطح المكتب بقاعدة شيفرة واحدة وتجربة أصلية.",
    descriptionEn:
      "Build mobile and desktop applications from one codebase with a native feel.",
    courses: [
      {
        slug: "flutter",
        code: "Flutter",
        titleAr: "تطوير تطبيقات الهاتف بـFlutter",
        titleEn: "Mobile development with Flutter",
        status: "available",
        href: "/courses/flutter",
      },
      {
        slug: "react-native",
        code: "RN",
        titleAr: "تطوير تطبيقات الهاتف بـReact Native",
        titleEn: "Mobile development with React Native",
        status: "available",
        href: "/courses/react-native",
      },
      {
        slug: "android-kotlin",
        code: "Android",
        titleAr: "تطوير تطبيقات أندرويد الأصلي بـKotlin وJetpack Compose",
        titleEn: "Native Android development with Kotlin and Jetpack Compose",
        status: "available",
        href: "/courses/android-kotlin",
      },
      {
        slug: "tauri",
        code: "Tauri",
        titleAr: "Tauri: تطبيقات سطح مكتب وجوال بـRust وواجهة ويب",
        titleEn: "Tauri: desktop and mobile apps with Rust and a web UI",
        status: "available",
        href: "/courses/tauri",
      },
      {
        slug: "ios-swift",
        code: "iOS",
        titleAr: "تطوير تطبيقات iOS بـSwift وSwiftUI",
        titleEn: "iOS development with Swift and SwiftUI",
        status: "available",
        href: "/courses/ios-swift",
      },
    ],
  },
  {
    slug: "programming-languages",
    titleAr: "لغات البرمجة",
    titleEn: "Programming languages",
    descriptionAr: "تعلم لغات متعددة وفهم أساسيات البرمجة وتطبيقاتها العملية.",
    descriptionEn:
      "Learn multiple languages, programming fundamentals, and practical applications.",
    courses: [
      {
        slug: "python",
        code: "PY",
        titleAr: "Python",
        titleEn: "Python",
        status: "available",
        href: "/courses/python",
      },
      {
        slug: "java",
        code: "Java",
        titleAr: "Java",
        titleEn: "Java",
        status: "available",
        href: "/courses/java",
      },
      {
        slug: "c-programming",
        code: "C",
        titleAr: "لغة C بعمق (C in Depth)",
        titleEn: "C in depth",
        status: "available",
        href: "/courses/c-programming",
      },
      {
        slug: "cpp",
        code: "C++",
        titleAr: "C++",
        titleEn: "C++",
        status: "available",
        href: "/courses/cpp",
      },
      {
        slug: "csharp",
        code: "C#",
        titleAr: "C# و.NET",
        titleEn: "C# and .NET",
        status: "available",
        href: "/courses/csharp",
      },
      {
        slug: "go",
        code: "Go",
        titleAr: "Go",
        titleEn: "Go",
        status: "available",
        href: "/courses/go",
      },
      {
        slug: "rust",
        code: "Rust",
        titleAr: "Rust",
        titleEn: "Rust",
        status: "available",
        href: "/courses/rust",
      },
      {
        slug: "php",
        code: "PHP",
        titleAr: "PHP",
        titleEn: "PHP",
        status: "available",
        href: "/courses/php",
      },
      {
        slug: "dart",
        code: "Dart",
        titleAr: "لغة Dart من الصفر (Dart from Zero)",
        titleEn: "Dart from Zero",
        status: "available",
        href: "/courses/dart",
      },
    ],
  },
  {
    slug: "computer-science",
    titleAr: "علوم الحاسوب",
    titleEn: "Computer science",
    descriptionAr:
      "المفاهيم التي تقوم عليها الحوسبة: الخوارزميات وهياكل البيانات ومعمارية الحاسوب.",
    descriptionEn:
      "The concepts behind computing: algorithms, data structures, and computer architecture.",
    courses: [
      {
        slug: "computer-science-foundations",
        code: "CS",
        titleAr: "مدخل إلى علوم الحاسوب (Introduction to Computer Science)",
        titleEn: "Introduction to computer science",
        status: "available",
        href: "/courses/computer-science-foundations",
      },
      {
        slug: "computational-thinking",
        code: "CT",
        titleAr:
          "التفكير الحوسبي وحل المشكلات (Computational Thinking and Problem Solving)",
        titleEn: "Computational thinking and problem solving",
        status: "available",
        href: "/courses/computational-thinking",
      },
      {
        slug: "algorithms",
        code: "ALG",
        titleAr: "الخوارزميات (Algorithms)",
        titleEn: "Algorithms",
        status: "available",
        href: "/courses/algorithms",
      },
      {
        slug: "data-structures",
        code: "DS",
        titleAr:
          "هياكل البيانات (Data Structures): من أول قائمة إلى مكتبة ذكية",
        titleEn: "Data structures: from your first list to a smart library",
        status: "available",
        href: "/courses/data-structures",
      },
      {
        slug: "computer-architecture",
        code: "ARCH",
        titleAr:
          "معمارية الحاسوب (Computer Architecture): من البت إلى المعالج والذاكرة والمسرّعات",
        titleEn:
          "Computer architecture: from bits to processor, memory, and accelerators",
        status: "available",
        href: "/courses/computer-architecture",
      },
      {
        slug: "compilers",
        code: "COMP",
        titleAr:
          "المترجمات (Compilers): من النص المصدري إلى شيفرة آلة ومترجم لغة مصغرة كامل",
        titleEn:
          "Compilers: from source code to machine code and a complete mini-language compiler",
        status: "available",
        href: "/courses/compilers",
      },
      {
        slug: "assembly-fundamentals",
        code: "ASM",
        titleAr:
          "أساسيات لغة التجميع (Assembly Fundamentals): من دورة جلب وفك وتنفيذ إلى مكتبة مختبرة ومقاسة",
        titleEn:
          "Assembly Fundamentals: From Fetch-Decode-Execute to a Tested, Measured Library",
        status: "available",
        href: "/courses/assembly-fundamentals",
      },
    ],
  },
  {
    slug: "mathematics",
    titleAr: "الرياضيات",
    titleEn: "Mathematics",
    descriptionAr:
      "الرياضيات التي يحتاجها المبرمج وعالم البيانات: المنطق والجبر والاحتمالات والتفاضل.",
    descriptionEn:
      "The mathematics programmers and data scientists need: logic, algebra, probability, and calculus.",
    courses: [
      {
        slug: "math-foundations",
        code: "MATH0",
        titleAr:
          "الأساسيات الرياضية (Mathematical Foundations): من الصفر المطلق إلى بوابة الجبر الخطي والاحتمالات والتفاضل",
        titleEn:
          "Mathematical Foundations: From Absolute Zero to the Gate of Linear Algebra, Probability, and Calculus",
        status: "available",
        href: "/courses/math-foundations",
      },
      {
        slug: "discrete-math",
        code: "MATH",
        titleAr:
          "الرياضيات المتقطعة (Discrete Mathematics): منطق ومجموعات وبراهين وعدّ ورسوم لعلوم الحاسوب",
        titleEn:
          "Discrete mathematics: logic, sets, proofs, counting, and graphs for computer science",
        status: "available",
        href: "/courses/discrete-math",
      },
      {
        slug: "logic",
        code: "LOG",
        titleAr:
          "المنطق الرياضي (Mathematical Logic): من القضايا والبراهين إلى النماذج والتحقق",
        titleEn:
          "Mathematical logic: from propositions and proofs to models and verification",
        status: "available",
        href: "/courses/logic",
      },
      {
        slug: "linear-algebra",
        code: "LA",
        titleAr:
          "الجبر الخطي (Linear Algebra): متجهات ومصفوفات وفضاءات وقيم ذاتية لتعلم الآلة والرسوميات",
        titleEn:
          "Linear algebra: vectors, matrices, spaces, and eigenvalues for machine learning and graphics",
        status: "available",
        href: "/courses/linear-algebra",
      },
      {
        slug: "probability-statistics",
        code: "STAT",
        titleAr:
          "الاحتمالات والإحصاء (Probability and Statistics): من أول نرد إلى دراسة استدلالية كاملة",
        titleEn:
          "Probability and Statistics: From Your First Die Roll to a Complete Inferential Study",
        status: "available",
        href: "/courses/probability-statistics",
      },
      {
        slug: "calculus",
        code: "CALC",
        titleAr:
          "التفاضل والتكامل (Calculus): من أول معدل تغير إلى نمذجة رياضية كاملة",
        titleEn:
          "Calculus: From Your First Rate of Change to Complete Mathematical Modeling",
        status: "available",
        href: "/courses/calculus",
      },
      {
        slug: "optimization-math",
        code: "OPT",
        titleAr: "رياضيات التحسين",
        titleEn: "Optimization mathematics",
        status: "available",
        href: "/courses/optimization-math",
      },
    ],
  },
  {
    slug: "operating-systems",
    titleAr: "أنظمة التشغيل",
    titleEn: "Operating systems",
    descriptionAr:
      "كيف تعمل أنظمة التشغيل وإدارتها عمليًا من سطر الأوامر إلى الخوادم الإنتاجية.",
    descriptionEn:
      "How operating systems work and how to run them, from the command line to production servers.",
    courses: [
      {
        slug: "linux",
        code: "Linux",
        titleAr: "Linux وسطر الأوامر: من توزيعة أولى إلى خادم إنتاجي محصن",
        titleEn:
          "Linux and the command line: from first distribution to hardened production server",
        status: "available",
        href: "/courses/linux",
      },
      {
        slug: "operating-systems",
        code: "OS",
        titleAr:
          "أنظمة التشغيل (Operating Systems): من النواة والعمليات إلى محاكي نظام مصغر",
        titleEn:
          "Operating systems: from the kernel and processes to a mini-OS simulator",
        status: "available",
        href: "/courses/operating-systems",
      },
      {
        slug: "windows-security",
        code: "WinSec",
        titleAr:
          "أمن Windows وActive Directory (Windows and Active Directory Security): من أول عملية إلى مختبر مجال محصّن",
        titleEn:
          "Windows and Active Directory security: from your first process to a hardened domain lab",
        status: "available",
        href: "/courses/windows-security",
      },
    ],
  },
  {
    slug: "networking",
    titleAr: "الشبكات",
    titleEn: "Networking",
    descriptionAr:
      "كيف تنتقل البيانات بين الأجهزة: العنونة والبروتوكولات والتوجيه والتشخيص والمختبرات العملية.",
    descriptionEn:
      "How data moves between devices: addressing, protocols, routing, diagnosis, and hands-on labs.",
    courses: [
      {
        slug: "networking-fundamentals",
        code: "NET",
        titleAr: "أساسيات الشبكات: عنونة وبروتوكولات وتشخيص ومختبر متكامل",
        titleEn:
          "Networking fundamentals: addressing, protocols, diagnosis and integrated lab",
        status: "available",
        href: "/courses/networking-fundamentals",
      },
      {
        slug: "ccna",
        code: "CCNA",
        titleAr:
          "تأهيل CCNA 200-301: من أساسيات الشبكات إلى الأتمتة ومشروع شركة كامل",
        titleEn:
          "CCNA 200-301 preparation: from network fundamentals to automation and a full company capstone",
        status: "available",
        href: "/courses/ccna",
      },
      {
        slug: "ccnp",
        code: "CCNP",
        titleAr: "CCNP: شبكات مؤسسية احترافية وأتمتة وتشغيل",
        titleEn:
          "CCNP: Professional enterprise networking, automation and operations",
        status: "available",
        href: "/courses/ccnp",
      },
    ],
  },
  {
    slug: "cybersecurity",
    titleAr: "الأمن السيبراني",
    titleEn: "Cybersecurity",
    descriptionAr:
      "حماية الأنظمة والتطبيقات والبيانات وممارسات الدفاع ضمن بيئات تعليمية آمنة.",
    descriptionEn:
      "Protect systems, applications, and data with defensive practices in safe learning environments.",
    courses: [
      {
        slug: "cybersecurity-foundations",
        code: "SEC",
        titleAr:
          "مدخل إلى الأمن السيبراني: من ثلاثية CIA إلى تأمين منظمة صغيرة",
        titleEn:
          "Introduction to cybersecurity: from the CIA triad to securing a small organization",
        status: "available",
        href: "/courses/cybersecurity-foundations",
      },
      {
        slug: "web-security",
        code: "AppSec",
        titleAr:
          "أمن تطبيقات الويب (Web Application Security): من OWASP Top 10 إلى تدقيق تطبيق آمن",
        titleEn:
          "Web application security: from the OWASP Top 10 to auditing a secure app",
        status: "available",
        href: "/courses/web-security",
      },
      {
        slug: "ethical-security-labs",
        code: "Labs",
        titleAr:
          "مختبرات الأمن الأخلاقي (Ethical Security Labs): من التفويض والعزل إلى تقييم مصرح وتحصين موثق",
        titleEn:
          "Ethical security labs: from authorization and isolation to an authorized assessment and documented hardening",
        status: "available",
        href: "/courses/ethical-security-labs",
      },
      {
        slug: "soc-incident-response",
        code: "SOC",
        titleAr:
          "عمليات الأمن والاستجابة للحوادث (SOC & Incident Response): من تنبيه خام إلى تعافٍ موثق",
        titleEn:
          "Security operations and incident response (SOC): from raw alert to documented recovery",
        status: "available",
        href: "/courses/soc-incident-response",
      },
      {
        slug: "cryptography",
        code: "CRYPTO",
        titleAr:
          "مبادئ التشفير (Cryptography Fundamentals): من أول بصمة (Hash) إلى خزنة أسرار (Secrets Vault) إنتاجية",
        titleEn:
          "Cryptography fundamentals: from your first hash to a production secrets vault",
        status: "available",
        href: "/courses/cryptography",
      },
      {
        slug: "cloud-security",
        code: "CloudSec",
        titleAr:
          "أمن الحوسبة السحابية (Cloud Security): من المسؤولية المشتركة إلى منطقة هبوط آمنة مدققة",
        titleEn:
          "Cloud security: from the shared responsibility model to an audited secure landing zone",
        status: "available",
        href: "/courses/cloud-security",
      },
      {
        slug: "network-security",
        code: "NetSec",
        titleAr:
          "هندسة أمن الشبكات (Network Security): من أول حزمة في مختبر معزول إلى شبكة شركة مدققة",
        titleEn:
          "Network security engineering: from your first packet in an isolated lab to an audited company network",
        status: "available",
        href: "/courses/network-security",
      },
      {
        slug: "identity-access-management",
        code: "IAM",
        titleAr:
          "إدارة الهوية والوصول (Identity and Access Management): من أول تسجيل دخول إلى تصميم IAM مؤسسي مدقق",
        titleEn:
          "Identity and access management: from your first sign-in to an audited enterprise IAM design",
        status: "available",
        href: "/courses/identity-access-management",
      },
      {
        slug: "blue-team-detection",
        code: "BlueTeam",
        titleAr: "الفريق الأزرق وهندسة الكشف",
        titleEn: "Blue team and detection engineering",
        status: "available",
        href: "/courses/blue-team-detection",
      },
      {
        slug: "digital-forensics",
        code: "Forensics",
        titleAr: "الجنائيات الرقمية",
        titleEn: "Digital forensics",
        status: "available",
        href: "/courses/digital-forensics",
      },
      {
        slug: "malware-analysis",
        code: "Malware",
        titleAr: "تحليل البرمجيات الضارة والهندسة العكسية",
        titleEn: "Malware analysis and reverse engineering",
        status: "available",
        href: "/courses/malware-analysis",
      },
      {
        slug: "red-team",
        code: "RedTeam",
        titleAr: "الفريق الأحمر ومحاكاة الخصم",
        titleEn: "Red team and adversary emulation",
        status: "available",
        href: "/courses/red-team",
      },
      {
        slug: "devsecops",
        code: "DevSecOps",
        titleAr: "DevSecOps وأمن سلسلة الإمداد",
        titleEn: "DevSecOps and supply chain security",
        status: "available",
        href: "/courses/devsecops",
      },
      {
        slug: "grc",
        code: "GRC",
        titleAr: "الحوكمة والمخاطر والامتثال (GRC)",
        titleEn: "Governance, risk, and compliance (GRC)",
        status: "available",
        href: "/courses/grc",
      },
    ],
  },
  {
    slug: "databases",
    titleAr: "قواعد البيانات",
    titleEn: "Databases",
    descriptionAr:
      "تصميم قواعد البيانات واستعلامها وتشغيلها: SQL والقواعد العلائقية وNoSQL.",
    descriptionEn:
      "Design, query, and operate databases: SQL, relational databases, and NoSQL.",
    courses: [
      {
        slug: "sql",
        code: "SQL",
        titleAr:
          "أساسيات SQL (SQL Fundamentals): من أول استعلام (Query) إلى قاعدة متجر إنتاجية آمنة",
        titleEn:
          "SQL fundamentals: from first query to a secure production store database",
        status: "available",
        href: "/courses/sql",
      },
      {
        slug: "database-fundamentals",
        code: "DB",
        titleAr:
          "أساسيات قواعد البيانات (Database Fundamentals): من النمذجة والتطبيع إلى التوزيع والتشغيل الآمن",
        titleEn:
          "Database fundamentals: from modeling and normalization to distribution and safe operations",
        status: "available",
        href: "/courses/database-fundamentals",
      },
      {
        slug: "postgresql",
        code: "Postgres",
        titleAr:
          "PostgreSQL: من أول قاعدة متجر (Store Database) إلى تشغيل إنتاجي متعدد المستأجرين (Multi-Tenant Production)",
        titleEn:
          "PostgreSQL: from your first store database to multi-tenant production operations",
        status: "available",
        href: "/courses/postgresql",
      },
      {
        slug: "mongodb",
        code: "MongoDB",
        titleAr:
          "MongoDB وقواعد NoSQL: من أول مستند (First Document) إلى متجر إنتاجي موزع (Distributed Production Store)",
        titleEn:
          "MongoDB and NoSQL databases: from your first document to a distributed production store",
        status: "available",
        href: "/courses/mongodb",
      },
    ],
  },
  {
    slug: "data-analysis",
    titleAr: "تحليل وهندسة البيانات",
    titleEn: "Data analysis and engineering",
    descriptionAr:
      "تحويل البيانات الخام إلى قرارات ومنصات: التحليل والتصور وذكاء الأعمال والمستودعات والمعالجة اللحظية والحوكمة.",
    descriptionEn:
      "Turn raw data into decisions and platforms: analysis, visualization, business intelligence, warehousing, streaming, and governance.",
    courses: [
      {
        slug: "excel-data-analysis",
        code: "Excel",
        titleAr:
          "تحليل البيانات بـExcel (Excel for Data Analysis): من أول خلية (First Cell) إلى لوحة أعمال (Business Dashboard)",
        titleEn:
          "Excel for Data Analysis: From your first cell to a business dashboard",
        status: "available",
        href: "/courses/excel-data-analysis",
      },
      {
        slug: "data-analysis",
        code: "DA",
        titleAr:
          "تحليل البيانات (Data Analysis): من سؤال العمل (Business Question) إلى قرار موثوق (Trusted Decision)",
        titleEn: "Data analysis: from business question to trusted decision",
        status: "available",
        href: "/courses/data-analysis",
      },
      {
        slug: "data-visualization",
        code: "Viz",
        titleAr:
          "تصور البيانات (Data Visualization): من أول رسم بياني (First Chart) إلى لوحات قرار (Decision Dashboards) وقصة بيانات (Data Story)",
        titleEn:
          "Data Visualization: From your first chart to decision dashboards and a data story",
        status: "available",
        href: "/courses/data-visualization",
      },
      {
        slug: "power-bi",
        code: "Power BI",
        titleAr:
          "تحليل البيانات وذكاء الأعمال بـPower BI (Power BI for Data Analysis and Business Intelligence): من أول جدول مبيعات إلى لوحة تنفيذية مؤمنة",
        titleEn:
          "Power BI for Data Analysis and Business Intelligence: From Your First Sales Table to a Secured Executive Dashboard",
        status: "available",
        href: "/courses/power-bi",
      },
      {
        slug: "tableau",
        code: "Tableau",
        titleAr:
          "تصور البيانات ولوحات المؤشرات بـTableau (Tableau for Data Visualization and Dashboards): من أول رسم إلى لوحة قرار منشورة بأمان",
        titleEn:
          "Tableau for Data Visualization and Dashboards: From first chart to a safely published decision dashboard",
        status: "available",
        href: "/courses/tableau",
      },
      {
        slug: "data-science",
        code: "DSci",
        titleAr:
          "علوم البيانات (Data Science): من أساسيات التخصص إلى نموذج متحقق ومشروع محفظة",
        titleEn:
          "Data science: from the specialty's foundations to a validated model and portfolio project",
        status: "available",
        href: "/courses/data-science",
      },
      {
        slug: "business-intelligence",
        code: "BI",
        titleAr:
          "ذكاء الأعمال (Business Intelligence): من أساسيات التخصص إلى لوحة تنفيذية معتمدة",
        titleEn:
          "Business intelligence: from the specialty's foundations to a certified executive dashboard",
        status: "available",
        href: "/courses/business-intelligence",
      },
      {
        slug: "data-engineering",
        code: "DE",
        titleAr:
          "هندسة البيانات (Data Engineering): من أول خط بيانات (Pipeline) إلى منصة متجر إنتاجية موثوقة",
        titleEn:
          "Data engineering: from your first pipeline to a reliable production store platform",
        status: "available",
        href: "/courses/data-engineering",
      },
      {
        slug: "data-warehousing",
        code: "DW",
        titleAr: "مستودعات البيانات والنمذجة البعدية",
        titleEn: "Data warehousing and dimensional modeling",
        status: "available",
        href: "/courses/data-warehousing",
      },
      {
        slug: "big-data-spark",
        code: "Spark",
        titleAr: "البيانات الضخمة وApache Spark",
        titleEn: "Big data and Apache Spark",
        status: "available",
        href: "/courses/big-data-spark",
      },
      {
        slug: "kafka-streaming",
        code: "Kafka",
        titleAr: "المعالجة اللحظية بـKafka",
        titleEn: "Real-time streaming with Kafka",
        status: "available",
        href: "/courses/kafka-streaming",
      },
      {
        slug: "modern-data-stack",
        code: "MDS",
        titleAr: "منظومة البيانات الحديثة (Modern Data Stack)",
        titleEn: "The modern data stack",
        status: "available",
        href: "/courses/modern-data-stack",
      },
      {
        slug: "data-governance",
        code: "Gov",
        titleAr: "حوكمة وأمن وخصوصية البيانات",
        titleEn: "Data governance, security, and privacy",
        status: "available",
        href: "/courses/data-governance",
      },
    ],
  },
  {
    slug: "artificial-intelligence",
    titleAr: "الذكاء الاصطناعي وتعلم الآلة",
    titleEn: "Artificial intelligence and machine learning",
    descriptionAr:
      "مسار متكامل من أساسيات الذكاء الاصطناعي وتعلم الآلة والتعلم العميق إلى النماذج اللغوية الكبيرة والوكلاء والبحث العلمي.",
    descriptionEn:
      "A complete path from AI fundamentals, machine learning, and deep learning to large language models, agents, and research.",
    courses: [
      {
        slug: "ai-fundamentals",
        code: "AI",
        titleAr: "أساسيات الذكاء الاصطناعي",
        titleEn: "Artificial intelligence fundamentals",
        status: "available",
        href: "/courses/ai-fundamentals",
      },
      {
        slug: "machine-learning",
        code: "ML",
        titleAr:
          "تعلم الآلة (Machine Learning): من أول نموذج إلى نظام منشور مراقب",
        titleEn:
          "Machine learning: From first model to a deployed, monitored system",
        status: "available",
        href: "/courses/machine-learning",
      },
      {
        slug: "deep-learning",
        code: "DL",
        titleAr:
          "التعلم العميق (Deep Learning): من العصبون والمحول إلى نموذج منشور مراقب",
        titleEn:
          "Deep learning: from neurons and transformers to a monitored deployed model",
        status: "available",
        href: "/courses/deep-learning",
      },
      {
        slug: "generative-ai",
        code: "GenAI",
        titleAr:
          "الذكاء الاصطناعي التوليدي (Generative AI): من التنبؤ بالرمز التالي (Next-Token Prediction) إلى منتج عربي إنتاجي موثوق",
        titleEn:
          "Generative AI: from next-token prediction to a trustworthy production Arabic product",
        status: "available",
        href: "/courses/generative-ai",
      },
      {
        slug: "natural-language-processing",
        code: "NLP",
        titleAr:
          "معالجة اللغة الطبيعية (Natural Language Processing): من أول نص إلى نظام فرز رسائل ذكي مسؤول",
        titleEn:
          "Natural Language Processing: from your first text to a responsible smart inbox system",
        status: "available",
        href: "/courses/natural-language-processing",
      },
      {
        slug: "computer-vision",
        code: "CV",
        titleAr:
          "الرؤية الحاسوبية (Computer Vision): من البكسل (Pixel) إلى نظام بصري إنتاجي (Production Vision System)",
        titleEn: "Computer vision: from pixel to a production vision system",
        status: "available",
        href: "/courses/computer-vision",
      },
      {
        slug: "transformers-llms",
        code: "LLM",
        titleAr: "المحولات والنماذج اللغوية الكبيرة",
        titleEn: "Transformers and large language models",
        status: "available",
        href: "/courses/transformers-llms",
      },
      {
        slug: "rag-systems",
        code: "RAG",
        titleAr: "أنظمة الاسترجاع المعزز بالتوليد (RAG)",
        titleEn: "Retrieval-augmented generation (RAG) systems",
        status: "available",
        href: "/courses/rag-systems",
      },
      {
        slug: "ai-agents",
        code: "Agents",
        titleAr: "وكلاء الذكاء الاصطناعي",
        titleEn: "AI agents",
        status: "available",
        href: "/courses/ai-agents",
      },
      {
        slug: "reinforcement-learning",
        code: "RL",
        titleAr: "التعلم المعزز",
        titleEn: "Reinforcement learning",
        status: "available",
        href: "/courses/reinforcement-learning",
      },
      {
        slug: "mlops",
        code: "MLOps",
        titleAr:
          "MLOps ونشر نماذج تعلم الآلة: من أول نموذج مخدوم (First Served Model) إلى نظام إنتاجي محوكم",
        titleEn:
          "MLOps and machine learning deployment: from your first served model to a governed production system",
        status: "available",
        href: "/courses/mlops",
      },
      {
        slug: "ai-safety-ethics",
        code: "Safety",
        titleAr: "أمان وأخلاقيات الذكاء الاصطناعي",
        titleEn: "AI safety and ethics",
        status: "available",
        href: "/courses/ai-safety-ethics",
      },
      {
        slug: "ai-research",
        code: "Research",
        titleAr: "البحث العلمي في الذكاء الاصطناعي",
        titleEn: "AI research",
        status: "available",
        href: "/courses/ai-research",
      },
    ],
  },
  {
    slug: "cloud-computing",
    titleAr: "الحوسبة السحابية",
    titleEn: "Cloud computing",
    descriptionAr: "خدمات السحابة الكبرى وبناء التطبيقات عليها بثقة.",
    descriptionEn:
      "The major cloud platforms and building applications on them with confidence.",
    courses: [
      {
        slug: "cloud-fundamentals",
        code: "Cloud",
        titleAr:
          "أساسيات الحوسبة السحابية (Cloud Fundamentals): من النماذج والمناطق إلى معمارية إنتاجية آمنة",
        titleEn:
          "Cloud fundamentals: from models and regions to a secure production architecture",
        status: "available",
        href: "/courses/cloud-fundamentals",
      },
      {
        slug: "aws",
        code: "AWS",
        titleAr: "أساسيات AWS (AWS Fundamentals)",
        titleEn: "AWS fundamentals",
        status: "available",
        href: "/courses/aws",
      },
      {
        slug: "azure",
        code: "Azure",
        titleAr: "أساسيات Microsoft Azure (Microsoft Azure Fundamentals)",
        titleEn: "Microsoft Azure fundamentals",
        status: "available",
        href: "/courses/azure",
      },
      {
        slug: "google-cloud",
        code: "GCP",
        titleAr:
          "أساسيات Google Cloud (Google Cloud Fundamentals): من أول مشروع وميزانية إلى منصة متجر آمنة موثوقة",
        titleEn:
          "Google Cloud fundamentals: from your first project and budget to a secure, reliable store platform",
        status: "available",
        href: "/courses/google-cloud",
      },
    ],
  },
  {
    slug: "devops-reliability",
    titleAr: "DevOps والموثوقية",
    titleEn: "DevOps and reliability",
    descriptionAr:
      "تشغيل التطبيقات ونشرها ومراقبتها: الحاويات والأتمتة والبنية التحتية ككود.",
    descriptionEn:
      "Operate, deploy, and observe applications: containers, automation, and infrastructure as code.",
    courses: [
      {
        slug: "docker",
        code: "Docker",
        titleAr: "الحاويات وDocker (Containers and Docker)",
        titleEn: "Containers and Docker",
        status: "available",
        href: "/courses/docker",
      },
      {
        slug: "ci-cd",
        code: "CI/CD",
        titleAr:
          "التكامل والنشر المستمران (CI/CD): من أول دفعة (Push) إلى نشر إنتاج مراقب قابل للتراجع",
        titleEn:
          "Continuous integration and delivery (CI/CD): from first push to monitored, reversible production deployment",
        status: "available",
        href: "/courses/ci-cd",
      },
      {
        slug: "kubernetes",
        code: "K8s",
        titleAr:
          "Kubernetes: من أول حاوية (Container) إلى منصة متجر إنتاجية (Production Store Platform)",
        titleEn:
          "Kubernetes: From Your First Container to a Production Store Platform",
        status: "available",
        href: "/courses/kubernetes",
      },
      {
        slug: "terraform",
        code: "IaC",
        titleAr:
          "البنية التحتية ككود باستخدام Terraform (Infrastructure as Code with Terraform)",
        titleEn: "Infrastructure as code with Terraform",
        status: "available",
        href: "/courses/terraform",
      },
      {
        slug: "ansible",
        code: "Ansible",
        titleAr:
          "أتمتة الخوادم وإدارة الإعدادات بـAnsible (Ansible Configuration Management)",
        titleEn:
          "Ansible configuration management: from first ping to a production server platform",
        status: "available",
        href: "/courses/ansible",
      },
      {
        slug: "observability",
        code: "O11y",
        titleAr:
          "قابلية الملاحظة والمراقبة (Observability and Monitoring): من أول إشارة إلى منظومة إنتاج وحادث محاكى",
        titleEn:
          "Observability and Monitoring: From your first signal to a production system and simulated incident",
        status: "available",
        href: "/courses/observability",
      },
      {
        slug: "platform-engineering",
        code: "Platform",
        titleAr: "هندسة المنصات وGitOps",
        titleEn: "Platform engineering and GitOps",
        status: "available",
        href: "/courses/platform-engineering",
      },
      {
        slug: "site-reliability-engineering",
        code: "SRE",
        titleAr: "هندسة موثوقية المواقع",
        titleEn: "Site reliability engineering",
        status: "available",
        href: "/courses/site-reliability-engineering",
      },
    ],
  },
  {
    slug: "software-engineering",
    titleAr: "هندسة البرمجيات",
    titleEn: "Software engineering",
    descriptionAr:
      "تصميم البرمجيات وبناؤها والعمل ضمن فرق تطوير: الأنماط والمعمارية والتحكم بالإصدارات.",
    descriptionEn:
      "Design and build software in development teams: patterns, architecture, and version control.",
    courses: [
      {
        slug: "software-engineering",
        code: "SE",
        titleAr: "هندسة البرمجيات",
        titleEn: "Software engineering",
        status: "available",
        href: "/courses/software-engineering",
      },
      {
        slug: "object-oriented-programming",
        code: "OOP",
        titleAr: "البرمجة كائنية التوجه",
        titleEn: "Object-oriented programming",
        status: "available",
        href: "/courses/object-oriented-programming",
      },
      {
        slug: "design-patterns",
        code: "Patterns",
        titleAr: "أنماط التصميم",
        titleEn: "Design patterns",
        status: "available",
        href: "/courses/design-patterns",
      },
      {
        slug: "software-architecture",
        code: "Arch",
        titleAr: "معمارية البرمجيات",
        titleEn: "Software architecture",
        status: "available",
        href: "/courses/software-architecture",
      },
      {
        slug: "system-design",
        code: "SysDesign",
        titleAr: "تصميم الأنظمة",
        titleEn: "System design",
        status: "available",
        href: "/courses/system-design",
      },
      {
        slug: "agile",
        code: "Agile",
        titleAr: "Agile وإدارة المشاريع البرمجية",
        titleEn: "Agile and software project management",
        status: "available",
        href: "/courses/agile",
      },
      {
        slug: "git-github",
        code: "Git",
        titleAr: "Git وGitHub",
        titleEn: "Git and GitHub",
        status: "available",
        href: "/courses/git-github",
      },
    ],
  },
  {
    slug: "software-testing",
    titleAr: "اختبار البرمجيات وضمان الجودة",
    titleEn: "Software testing and quality assurance",
    descriptionAr:
      "التحقق من جودة البرمجيات وأتمتة اختباراتها قبل وصولها إلى المستخدمين.",
    descriptionEn:
      "Verify software quality and automate its tests before it reaches users.",
    courses: [
      {
        slug: "software-testing",
        code: "QA",
        titleAr:
          "اختبار البرمجيات وضمان الجودة (Software Testing & QA): من أول خطأ برمجي إلى تدقيق إطلاق كامل",
        titleEn:
          "Software testing and quality assurance: from your first bug to a complete release audit",
        status: "available",
        href: "/courses/software-testing",
      },
      {
        slug: "test-automation",
        code: "TestAuto",
        titleAr:
          "أتمتة الاختبارات (Test Automation): من أول اختبار وحدة إلى مجموعة إنتاجية بـCI وبوابات جودة",
        titleEn:
          "Test automation: from your first unit test to a production suite with CI and quality gates",
        status: "available",
        href: "/courses/test-automation",
      },
    ],
  },
  {
    slug: "intensive-programs",
    titleAr: "البرامج المكثفة",
    titleEn: "Intensive programs",
    descriptionAr:
      "برامج مكثفة قصيرة ومركزة لمهارات داعمة محددة، مثل الإنجليزية اللازمة لقراءة أوراق وتوثيق الذكاء الاصطناعي.",
    descriptionEn:
      "Short, focused intensive programs for specific supporting skills, such as the English needed to read AI papers and documentation.",
    courses: [
      {
        slug: "english-for-ai",
        code: "EN-AI",
        titleAr: "الإنجليزية للذكاء الاصطناعي (برنامج مكثف)",
        titleEn: "English for AI (intensive program)",
        status: "available",
        href: "/courses/english-for-ai",
      },
    ],
  },
];
