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
        slug: "laravel",
        code: "Laravel",
        titleAr: "Laravel: تطبيقات ويب وAPIs إنتاجية بـPHP الحديثة",
        titleEn: "Laravel: production web apps and APIs with modern PHP",
        status: "available",
        href: "/courses/laravel",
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
        slug: "tauri",
        code: "Tauri",
        titleAr: "Tauri: تطبيقات سطح مكتب وجوال بـRust وواجهة ويب",
        titleEn: "Tauri: desktop and mobile apps with Rust and a web UI",
        status: "available",
        href: "/courses/tauri",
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
        titleAr: "التفكير الحاسوبي وحل المشكلات",
        titleEn: "Computational thinking and problem solving",
        status: "planned",
      },
      {
        slug: "algorithms",
        code: "ALG",
        titleAr: "الخوارزميات",
        titleEn: "Algorithms",
        status: "planned",
      },
      {
        slug: "data-structures",
        code: "DS",
        titleAr: "هياكل البيانات",
        titleEn: "Data structures",
        status: "planned",
      },
      {
        slug: "computer-architecture",
        code: "ARCH",
        titleAr: "معمارية الحاسوب",
        titleEn: "Computer architecture",
        status: "planned",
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
        slug: "discrete-math",
        code: "MATH",
        titleAr: "الرياضيات المتقطعة",
        titleEn: "Discrete mathematics",
        status: "planned",
      },
      {
        slug: "logic",
        code: "LOG",
        titleAr: "المنطق الرياضي",
        titleEn: "Mathematical logic",
        status: "planned",
      },
      {
        slug: "linear-algebra",
        code: "LA",
        titleAr: "الجبر الخطي",
        titleEn: "Linear algebra",
        status: "planned",
      },
      {
        slug: "probability-statistics",
        code: "STAT",
        titleAr: "الاحتمالات والإحصاء",
        titleEn: "Probability and statistics",
        status: "planned",
      },
      {
        slug: "calculus",
        code: "CALC",
        titleAr: "التفاضل والتكامل",
        titleEn: "Calculus",
        status: "planned",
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
        titleAr: "أنظمة التشغيل",
        titleEn: "Operating systems",
        status: "planned",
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
        titleAr: "مبادئ التشفير",
        titleEn: "Cryptography fundamentals",
        status: "planned",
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
          "MongoDB وقواعد NoSQL (MongoDB and NoSQL Databases): من أول مستند (Document) إلى طبقة بيانات إنتاجية",
        titleEn:
          "MongoDB and NoSQL databases: from first document to a production data layer",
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
      "تحويل البيانات الخام إلى قرارات: التحليل والتصور وذكاء الأعمال وخطوط معالجة البيانات.",
    descriptionEn:
      "Turn raw data into decisions: analysis, visualization, business intelligence, and data pipelines.",
    courses: [
      {
        slug: "data-analysis",
        code: "DA",
        titleAr: "تحليل البيانات",
        titleEn: "Data analysis",
        status: "planned",
      },
      {
        slug: "data-visualization",
        code: "Viz",
        titleAr: "تصور البيانات",
        titleEn: "Data visualization",
        status: "planned",
      },
      {
        slug: "data-science",
        code: "DSci",
        titleAr: "علوم البيانات",
        titleEn: "Data science",
        status: "planned",
      },
      {
        slug: "business-intelligence",
        code: "BI",
        titleAr: "ذكاء الأعمال",
        titleEn: "Business intelligence",
        status: "planned",
      },
      {
        slug: "data-engineering",
        code: "DE",
        titleAr: "هندسة البيانات",
        titleEn: "Data engineering",
        status: "planned",
      },
    ],
  },
  {
    slug: "artificial-intelligence",
    titleAr: "الذكاء الاصطناعي وتعلم الآلة",
    titleEn: "Artificial intelligence and machine learning",
    descriptionAr:
      "بناء النماذج الذكية ونشرها: تعلم الآلة والتعلم العميق والذكاء التوليدي واللغة والرؤية.",
    descriptionEn:
      "Build and deploy intelligent models: machine learning, deep learning, generative AI, language, and vision.",
    courses: [
      {
        slug: "machine-learning",
        code: "ML",
        titleAr: "تعلم الآلة",
        titleEn: "Machine learning",
        status: "planned",
      },
      {
        slug: "deep-learning",
        code: "DL",
        titleAr: "التعلم العميق",
        titleEn: "Deep learning",
        status: "planned",
      },
      {
        slug: "generative-ai",
        code: "GenAI",
        titleAr: "الذكاء الاصطناعي التوليدي",
        titleEn: "Generative AI",
        status: "planned",
      },
      {
        slug: "natural-language-processing",
        code: "NLP",
        titleAr: "معالجة اللغة الطبيعية",
        titleEn: "Natural language processing",
        status: "planned",
      },
      {
        slug: "computer-vision",
        code: "CV",
        titleAr: "الرؤية الحاسوبية",
        titleEn: "Computer vision",
        status: "planned",
      },
      {
        slug: "mlops",
        code: "MLOps",
        titleAr: "MLOps ونشر نماذج تعلم الآلة",
        titleEn: "MLOps and machine learning deployment",
        status: "planned",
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
        titleAr: "أساسيات الحوسبة السحابية",
        titleEn: "Cloud computing fundamentals",
        status: "planned",
      },
      {
        slug: "aws",
        code: "AWS",
        titleAr: "أساسيات AWS",
        titleEn: "AWS fundamentals",
        status: "planned",
      },
      {
        slug: "azure",
        code: "Azure",
        titleAr: "أساسيات Microsoft Azure",
        titleEn: "Microsoft Azure fundamentals",
        status: "planned",
      },
      {
        slug: "google-cloud",
        code: "GCP",
        titleAr: "أساسيات Google Cloud",
        titleEn: "Google Cloud fundamentals",
        status: "planned",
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
        titleAr: "الحاويات وDocker",
        titleEn: "Containers and Docker",
        status: "planned",
      },
      {
        slug: "ci-cd",
        code: "CI/CD",
        titleAr: "التكامل والنشر المستمران",
        titleEn: "Continuous integration and delivery",
        status: "planned",
      },
      {
        slug: "kubernetes",
        code: "K8s",
        titleAr: "تنسيق الحاويات بـKubernetes",
        titleEn: "Container orchestration with Kubernetes",
        status: "planned",
      },
      {
        slug: "terraform",
        code: "IaC",
        titleAr: "البنية التحتية ككود باستخدام Terraform",
        titleEn: "Infrastructure as code with Terraform",
        status: "planned",
      },
      {
        slug: "site-reliability-engineering",
        code: "SRE",
        titleAr: "هندسة موثوقية المواقع",
        titleEn: "Site reliability engineering",
        status: "planned",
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
        slug: "object-oriented-programming",
        code: "OOP",
        titleAr: "البرمجة كائنية التوجه",
        titleEn: "Object-oriented programming",
        status: "planned",
      },
      {
        slug: "design-patterns",
        code: "Patterns",
        titleAr: "أنماط التصميم",
        titleEn: "Design patterns",
        status: "planned",
      },
      {
        slug: "software-architecture",
        code: "Arch",
        titleAr: "معمارية البرمجيات",
        titleEn: "Software architecture",
        status: "planned",
      },
      {
        slug: "system-design",
        code: "SysDesign",
        titleAr: "تصميم الأنظمة",
        titleEn: "System design",
        status: "planned",
      },
      {
        slug: "agile",
        code: "Agile",
        titleAr: "Agile وScrum لفرق البرمجيات",
        titleEn: "Agile and Scrum for software teams",
        status: "planned",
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
        titleAr: "اختبار البرمجيات وضمان الجودة",
        titleEn: "Software testing and quality assurance",
        status: "planned",
      },
      {
        slug: "test-automation",
        code: "Test",
        titleAr: "أتمتة الاختبارات",
        titleEn: "Test automation",
        status: "planned",
      },
    ],
  },
];
