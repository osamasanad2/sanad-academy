// مواصفات المشاريع الختامية القابلة للعرض في معرض الأعمال (Portfolio).
// كل مواصفة تبدأ من الصفر: سيناريو واقعي، هيكل مستودع بداية (Starter),
// مراحل بناء، وبيانات عيّنة مولّدة داخل المستودع حيث يلزم، وسلّم تقييم
// من 100 نقطة، وقائمة عرض المشروع في السيرة الذاتية وGitHub.
// التغطية الحالية: 30 كورسًا تأسيسيًا/الأكثر طلبًا من أصل 97 كورسًا متاحًا.

export type CapstoneSpec = {
  courseSlug: string;
  titleAr: string;
  titleEn: string;
  scenarioAr: string;
  scenarioEn: string;
  /** هيكل ملفات مستودع البداية الذي ينشئه الطالب بنفسه */
  starterTree: string[];
  milestonesAr: string[];
  milestonesEn: string[];
  /** ملف بيانات عيّنة داخل المنصة (public/capstone-data) إن وُجد */
  sampleData?: { file: string; labelAr: string; labelEn: string };
};

export const capstoneRubric: {
  points: number;
  criterionAr: string;
  criterionEn: string;
  evidenceAr: string;
  evidenceEn: string;
}[] = [
  {
    points: 30,
    criterionAr: "الوظائف الأساسية تعمل كما في المواصفة",
    criterionEn: "Core features work as specified",
    evidenceAr: "تشغيل حي أو فيديو قصير يمرّ بالسيناريو كاملًا دون أخطاء",
    evidenceEn:
      "A live run or short video walking the full scenario error-free",
  },
  {
    points: 20,
    criterionAr: "جودة الشيفرة والاختبارات",
    criterionEn: "Code quality and tests",
    evidenceAr:
      "أسماء واضحة، تعليقات عربية تشرح السبب، واختبارات تنجح بأمر واحد",
    evidenceEn:
      "Clear names, comments explaining why, tests passing with one command",
  },
  {
    points: 15,
    criterionAr: "التعامل مع البيانات والأمن",
    criterionEn: "Data handling and security",
    evidenceAr:
      "تحقق من المدخلات، لا أسرار في الشيفرة، وبيانات عيّنة موثّقة المصدر",
    evidenceEn: "Input validation, no secrets in code, documented sample data",
  },
  {
    points: 15,
    criterionAr: "تجربة الاستخدام والتوثيق",
    criterionEn: "User experience and documentation",
    evidenceAr: "ملف README يشرح التشغيل من الصفر ولقطات أو أمثلة مخرجات حرفية",
    evidenceEn: "A README with from-zero setup and literal example outputs",
  },
  {
    points: 10,
    criterionAr: "النشر أو العرض القابل للتجربة",
    criterionEn: "Deployment or runnable demo",
    evidenceAr: "رابط حي أو أمر تشغيل واحد موثّق مع الإصدارات المستخدمة",
    evidenceEn: "A live link or one documented run command with versions",
  },
  {
    points: 10,
    criterionAr: "التأمل والعرض المهني",
    criterionEn: "Reflection and professional presentation",
    evidenceAr: "فقرة: ما المشكلة، ما قرارك الهندسي، وما الذي ستطوّره لاحقًا",
    evidenceEn:
      "A paragraph: the problem, your engineering decision, next steps",
  },
];

export const portfolioChecklistAr: string[] = [
  "اسم مستودع واضح بالإنجليزية يصف المشروع، ووصف قصير في أعلى المستودع (About) مع رابط العرض الحي إن وُجد.",
  "ملف README بالعربية والإنجليزية: المشكلة، لقطة أو صورة متحركة، طريقة التشغيل من الصفر خطوة بخطوة، والتقنيات المستخدمة.",
  "سجلّ commits صغير ومتدرج برسائل واضحة؛ لا ترفع المشروع كله في commit واحد.",
  "أضف ملف .gitignore وملف مثال للإعدادات (.env.example) دون أي سرّ حقيقي.",
  "في سيرتك الذاتية: سطر واحد بالنتيجة القابلة للقياس (مثال: «حلّلت 60 طلبًا واكتشفت 3 أخطاء بيانات») ثم رابط GitHub.",
  "ثبّت المشروع (Pin) في ملفك على GitHub، وأضف مواضيع (Topics) مثل اسم اللغة ونوع المشروع.",
  "اكتب قسم «ما تعلمته» بثلاث نقاط صادقة؛ أصحاب العمل يقرؤون هذا القسم قبل الشيفرة غالبًا.",
];

export const portfolioChecklistEn: string[] = [
  "A clear English repository name, a short About description, and a live-demo link if one exists.",
  "A bilingual README: the problem, a screenshot or GIF, from-zero setup steps, and the tech stack.",
  "Small, gradual commits with clear messages; never upload the whole project in one commit.",
  "Add .gitignore and an .env.example with no real secrets.",
  "On your CV: one line with a measurable result (e.g. “analysed 60 orders and found 3 data errors”), then the GitHub link.",
  "Pin the repository on your GitHub profile and add Topics such as the language and project type.",
  "Write an honest “What I learned” section with three points; employers often read it before the code.",
];

export const capstoneSpecs: CapstoneSpec[] = [
  {
    courseSlug: "html",
    titleAr: "موقع مكتبة حيّ متعدد الصفحات بلغة HTML دلالية",
    titleEn: "A multi-page neighbourhood library site in semantic HTML",
    scenarioAr:
      "مكتبة صغيرة تريد موقعًا يعمل دون أي JavaScript: صفحة رئيسية، قائمة كتب في جدول، نموذج عضوية، وصفحة تواصل. كل صفحة يجب أن تُقرأ بوضوح بقارئ شاشة وأن تجتاز التحقق من صحة HTML.",
    scenarioEn:
      "A small library wants a site that works with no JavaScript: a home page, a book catalogue table, a membership form, and a contact page. Every page must read clearly with a screen reader and pass HTML validation.",
    starterTree: [
      "index.html",
      "books.html",
      "join.html",
      "contact.html",
      "assets/ (images with alt text)",
      "README.md",
    ],
    milestonesAr: [
      "هيكل دلالي: header وnav وmain وfooter في كل صفحة",
      "جدول كتب بعناوين scope صحيحة ونموذج عضوية بتسميات label مرتبطة",
      "فحص إتاحة: ترتيب عناوين سليم وتنقّل كامل بلوحة المفاتيح",
      "تحقق W3C بلا أخطاء ونشر الصفحات",
    ],
    milestonesEn: [
      "Semantic landmarks: header, nav, main, footer on every page",
      "A book table with correct scope headers and a form with linked labels",
      "Accessibility pass: sane heading order and full keyboard navigation",
      "Zero W3C validation errors, then publish",
    ],
  },
  {
    courseSlug: "css",
    titleAr: "نظام تصميم صغير وبطاقات متجاوبة بالعربية والإنجليزية",
    titleEn: "A small design system with responsive Arabic/English cards",
    scenarioAr:
      "حوّل موقع المكتبة إلى واجهة جميلة تعمل من الجوال إلى الشاشة الكبيرة، وتتبدل اتجاهها تلقائيًا بين العربية (RTL) والإنجليزية (LTR) دون نسختين من الشيفرة، باستخدام خصائص منطقية ومتغيرات CSS.",
    scenarioEn:
      "Turn the library site into a polished interface that works from phone to desktop and flips direction automatically between Arabic (RTL) and English (LTR) with one codebase, using logical properties and CSS variables.",
    starterTree: [
      "index.html",
      "css/tokens.css",
      "css/layout.css",
      "css/components.css",
      "README.md",
    ],
    milestonesAr: [
      "رموز تصميم (Design Tokens): ألوان ومسافات وخطوط في متغيرات",
      "تخطيط Grid/Flex متجاوب بثلاث نقاط تحول على الأقل",
      "خصائص منطقية فقط (margin-inline-start) واختبار RTL/LTR",
      "حالات تركيز مرئية وتباين ألوان يجتاز WCAG AA",
    ],
    milestonesEn: [
      "Design tokens: colours, spacing, and type as variables",
      "Responsive Grid/Flex layout with at least three breakpoints",
      "Logical properties only (margin-inline-start), tested in RTL and LTR",
      "Visible focus states and WCAG AA colour contrast",
    ],
  },
  {
    courseSlug: "javascript",
    titleAr: "تطبيق مهام تفاعلي يحفظ البيانات في المتصفح",
    titleEn: "An interactive task app that persists data in the browser",
    scenarioAr:
      "ابنِ تطبيق مهام كاملًا بلغة JavaScript دون مكتبات: إضافة وحذف وإكمال وتصفية وبحث، مع حفظ تلقائي في localStorage واستعادة عند إعادة التحميل، ورسائل خطأ واضحة عند إدخال فارغ.",
    scenarioEn:
      "Build a complete task app in vanilla JavaScript: add, delete, complete, filter, and search, with automatic localStorage persistence restored on reload and clear errors for empty input.",
    starterTree: [
      "index.html",
      "css/style.css",
      "js/app.js",
      "js/storage.js",
      "data/tasks.sample.json",
      "README.md",
    ],
    milestonesAr: [
      "نموذج بيانات مهمة واحد ومصدر حقيقة واحد للحالة",
      "عرض القائمة من البيانات (لا تعديل DOM يدويًا متناثرًا)",
      "حفظ واستعادة مع التعامل مع بيانات تالفة بأمان",
      "تصفية وبحث وعدّاد مهام متبقية يعلنه قارئ الشاشة",
    ],
    milestonesEn: [
      "One task model and a single source of truth for state",
      "Render the list from data, not scattered manual DOM edits",
      "Persist and restore, handling corrupted data safely",
      "Filter, search, and a remaining-count announced to screen readers",
    ],
    sampleData: {
      file: "javascript-tasks.json",
      labelAr: "مهام عيّنة بصيغة JSON للبدء والاختبار",
      labelEn: "Sample tasks as JSON to start and test with",
    },
  },
  {
    courseSlug: "typescript",
    titleAr: "مكتبة تحويل عملات بأنواع صارمة واختبارات",
    titleEn: "A strictly typed currency-conversion library with tests",
    scenarioAr:
      "اكتب مكتبة TypeScript تحوّل بين العملات بأسعار ثابتة موثّقة، ترفض العملات غير المعروفة وقت الترجمة لا وقت التشغيل، وتعيد نتائج مقربة بقواعد مالية واضحة، مع اختبارات وحدة تغطي الحالات الحدّية.",
    scenarioEn:
      "Write a TypeScript library that converts currencies with documented fixed rates, rejects unknown currencies at compile time rather than runtime, rounds by explicit money rules, and ships unit tests for edge cases.",
    starterTree: [
      "src/index.ts",
      "src/currencies.ts",
      "src/convert.ts",
      "tests/convert.test.ts",
      "tsconfig.json (strict)",
      "README.md",
    ],
    milestonesAr: [
      "اتحاد مميَّز (Discriminated Union) للعملات المدعومة",
      "دالة تحويل نقية وتقريب مالي موثّق بأمثلة حرفية",
      "أخطاء مكتوبة الأنواع بدل رموز غامضة",
      "اختبارات: صفر، مبالغ سالبة، وعملة غير مدعومة",
    ],
    milestonesEn: [
      "A discriminated union for supported currencies",
      "A pure conversion function with documented money rounding",
      "Typed errors instead of vague codes",
      "Tests: zero, negative amounts, unsupported currency",
    ],
  },
  {
    courseSlug: "react",
    titleAr: "لوحة متابعة طلبات متجر بمكونات React",
    titleEn: "A store orders dashboard built with React components",
    scenarioAr:
      "لوحة تعرض طلبات متجر من بيانات عيّنة: بحث وتصفية حسب الحالة، تفاصيل طلب عند النقر، وحالات تحميل وفراغ وخطأ مصممة بعناية، بمكونات صغيرة قابلة لإعادة الاستخدام.",
    scenarioEn:
      "A dashboard showing store orders from sample data: search, filter by status, order details on click, and carefully designed loading, empty, and error states, built from small reusable components.",
    starterTree: [
      "src/App.tsx",
      "src/components/OrderTable.tsx",
      "src/components/OrderDetails.tsx",
      "src/data/orders.json",
      "README.md",
    ],
    milestonesAr: [
      "تقسيم المكونات: جدول وتصفية وتفاصيل وحالات واجهة",
      "حالة واحدة للبحث والتصفية مشتقة لا مكررة",
      "إتاحة: أزرار حقيقية وتسميات وتركيز منطقي",
      "اختبار مكوّن واحد على الأقل بسلوك المستخدم",
    ],
    milestonesEn: [
      "Component split: table, filters, details, UI states",
      "Single search/filter state, derived rather than duplicated",
      "Accessibility: real buttons, labels, logical focus",
      "At least one component test written around user behaviour",
    ],
    sampleData: {
      file: "store-orders.json",
      labelAr: "طلبات متجر عيّنة بصيغة JSON",
      labelEn: "Sample store orders as JSON",
    },
  },
  {
    courseSlug: "nextjs",
    titleAr: "مدونة تقنية عربية/إنجليزية بصفحات ثابتة وديناميكية",
    titleEn: "An Arabic/English tech blog with static and dynamic pages",
    scenarioAr:
      "مدونة Next.js بمقالات من ملفات محلية، صفحة لكل مقال تُولَّد ثابتًا، بحث بسيط، وبيانات وصفية (Metadata) لكل صفحة، تعمل بالعربية RTL وبالإنجليزية LTR.",
    scenarioEn:
      "A Next.js blog with posts from local files, a statically generated page per post, simple search, and per-page metadata, working in Arabic RTL and English LTR.",
    starterTree: [
      "app/[locale]/page.tsx",
      "app/[locale]/posts/[slug]/page.tsx",
      "content/posts/*.md",
      "lib/posts.ts",
      "README.md",
    ],
    milestonesAr: [
      "قراءة المقالات وتوليد المسارات الثابتة",
      "Metadata وعناوين اجتماعية لكل مقال",
      "اتجاه RTL/LTR حسب اللغة دون كسر التخطيط",
      "بناء إنتاجي ناجح وقياس أداء الصفحة الرئيسية",
    ],
    milestonesEn: [
      "Read posts and generate static routes",
      "Metadata and social titles per post",
      "RTL/LTR direction per locale without breaking layout",
      "A green production build and a home-page performance check",
    ],
  },
  {
    courseSlug: "python",
    titleAr: "محلّل مصروفات شخصية من ملف CSV",
    titleEn: "A personal expense analyser from a CSV file",
    scenarioAr:
      "برنامج Python يقرأ مصروفات شهر من ملف CSV عيّنة، ينظّف الصفوف الناقصة، ويطبع تقريرًا حرفيًا: المجموع، الأعلى تصنيفًا، ومتوسط اليوم، مع معالجة أخطاء ملف غير موجود أو مبلغ غير صالح دون انهيار.",
    scenarioEn:
      "A Python program that reads a month of expenses from a sample CSV, cleans incomplete rows, and prints a literal report: total, top category, and daily average, handling a missing file or invalid amount without crashing.",
    starterTree: [
      "expenses.py",
      "data/expenses.sample.csv",
      "tests/test_expenses.py",
      "README.md",
    ],
    milestonesAr: [
      'قراءة CSV بوحدة csv مع newline="" وتحويل آمن للمبالغ',
      "تجميع حسب التصنيف وفرز تنازلي",
      "تقرير نصي واضح بمخرجات حرفية في README",
      "اختبارات لصف ناقص ومبلغ سالب وملف فارغ",
    ],
    milestonesEn: [
      'Read CSV with the csv module (newline="") and safe amount parsing',
      "Group by category and sort descending",
      "A clear text report with literal output in the README",
      "Tests for a missing row, a negative amount, and an empty file",
    ],
    sampleData: {
      file: "python-expenses.csv",
      labelAr: "مصروفات شهر عيّنة بصيغة CSV فيها صفوف ناقصة مقصودة",
      labelEn:
        "One month of sample expenses as CSV, with deliberate incomplete rows",
    },
  },
  {
    courseSlug: "sql",
    titleAr: "قاعدة بيانات مكتبة واستعلامات تقارير",
    titleEn: "A library database with reporting queries",
    scenarioAr:
      "صمّم قاعدة SQLite لمكتبة (أعضاء وكتب واستعارات) من ملف بذرة جاهز، ثم اكتب استعلامات تجيب أسئلة حقيقية: أكثر الكتب استعارة، الأعضاء المتأخرون، وكتب لم تُستعر أبدًا، مع شرح كل JOIN.",
    scenarioEn:
      "Design a SQLite library database (members, books, loans) from a ready seed file, then write queries answering real questions: most-borrowed books, overdue members, and never-borrowed books, explaining every JOIN.",
    starterTree: [
      "schema.sql",
      "seed.sql",
      "queries.sql",
      "README.md (with literal outputs)",
    ],
    milestonesAr: [
      "مخطط بقيود: مفاتيح أساسية وخارجية وCHECK",
      "تحميل البذرة والتحقق بعدّ الصفوف",
      "خمسة استعلامات تقارير بـJOIN وGROUP BY",
      "فهرس واحد مبرَّر بخطة تنفيذ قبل/بعد",
    ],
    milestonesEn: [
      "A constrained schema: primary/foreign keys and CHECK",
      "Load the seed and verify row counts",
      "Five reporting queries with JOIN and GROUP BY",
      "One index justified by a before/after query plan",
    ],
    sampleData: {
      file: "sql-library-seed.sql",
      labelAr: "ملف بذرة SQLite: أعضاء وكتب واستعارات",
      labelEn: "SQLite seed file: members, books, and loans",
    },
  },
  {
    courseSlug: "git-github",
    titleAr: "مستودع تعاوني بفروع وطلبات دمج موثّقة",
    titleEn:
      "A collaborative repository with documented branches and pull requests",
    scenarioAr:
      "حوّل أي مشروع سابق إلى مستودع GitHub احترافي: فروع ميزات، طلبا دمج على الأقل بوصف ومراجعة ذاتية، حل تعارض دمج مقصود وموثّق، وإصدار موسوم (Tag) مع ملاحظات إصدار.",
    scenarioEn:
      "Turn any earlier project into a professional GitHub repository: feature branches, at least two pull requests with descriptions and self-review, one deliberate documented merge-conflict resolution, and a tagged release with notes.",
    starterTree: [
      "README.md",
      ".gitignore",
      "CONTRIBUTING.md",
      ".github/pull_request_template.md",
    ],
    milestonesAr: [
      "سجل commits صغير برسائل بصيغة واضحة",
      "فرعان وطلبا دمج بوصف: ماذا ولماذا وكيف اختُبر",
      "تعارض دمج واحد يُحل ويُشرح في README",
      "وسم إصدار v1.0.0 وملاحظات إصدار",
    ],
    milestonesEn: [
      "A small-commit history with clear message format",
      "Two branches and pull requests describing what, why, and testing",
      "One merge conflict resolved and explained in the README",
      "A v1.0.0 tag with release notes",
    ],
  },
  {
    courseSlug: "networking-fundamentals",
    titleAr: "تصميم شبكة مكتب صغير وتحليل التقاط حزم",
    titleEn: "Small-office network design and packet-capture analysis",
    scenarioAr:
      "صمّم شبكة مكتب من 30 جهازًا: تقسيم عناوين IPv4 إلى شبكات فرعية، جدول عناوين، وخطة VLAN، ثم حلّل ملف التقاط حزم نصيًا عيّنة واشرح رحلة طلب DNS واتصال TCP خطوة بخطوة.",
    scenarioEn:
      "Design a 30-device office network: IPv4 subnetting, an addressing table, and a VLAN plan, then analyse a sample text packet capture and explain a DNS lookup and TCP connection step by step.",
    starterTree: [
      "network-design.md",
      "addressing-table.csv",
      "capture-analysis.md",
      "diagrams/",
    ],
    milestonesAr: [
      "حساب الشبكات الفرعية يدويًا مع التحقق",
      "جدول عناوين: شبكة وبث ونطاق مضيفين لكل قسم",
      "تحليل الالتقاط: DNS ثم TCP ثم HTTP بترتيب زمني",
      "ثلاثة أعطال محتملة وخطوات تشخيص لكل منها",
    ],
    milestonesEn: [
      "Hand-computed subnets, verified",
      "Addressing table: network, broadcast, host range per department",
      "Capture analysis: DNS, then TCP, then HTTP in time order",
      "Three likely faults with diagnostic steps for each",
    ],
    sampleData: {
      file: "networking-capture.txt",
      labelAr: "التقاط حزم نصي عيّنة (تصدير نصي على نمط PCAP)",
      labelEn: "Sample text packet capture (PCAP-style text export)",
    },
  },
  {
    courseSlug: "cybersecurity-foundations",
    titleAr: "خطة تحصين منظمة صغيرة وتحليل سجلات",
    titleEn: "A small-organisation hardening plan and log analysis",
    scenarioAr:
      "لمنظمة من 15 موظفًا: جرد أصول، أهم خمسة مخاطر مرتبة، خطة تحصين عملية (كلمات مرور ومصادقة ثنائية ونسخ احتياطي وتحديثات)، وتحليل ملف سجلات عيّنة لاكتشاف محاولات دخول مشبوهة.",
    scenarioEn:
      "For a 15-person organisation: an asset inventory, the top five ranked risks, a practical hardening plan (passwords, MFA, backups, patching), and analysis of a sample log file to spot suspicious sign-in attempts.",
    starterTree: [
      "risk-register.md",
      "hardening-plan.md",
      "log-analysis.md",
      "data/auth-log.sample.csv",
    ],
    milestonesAr: [
      "جرد أصول وتصنيف حساسية البيانات",
      "سجل مخاطر: احتمال × أثر لكل خطر",
      "خطة تحصين بمسؤول وموعد لكل إجراء",
      "تحليل السجلات: أنماط فشل دخول وخلاصة بتوصية",
    ],
    milestonesEn: [
      "Asset inventory and data-sensitivity classification",
      "Risk register: likelihood × impact per risk",
      "Hardening plan with an owner and date per action",
      "Log analysis: failed sign-in patterns and a recommendation",
    ],
    sampleData: {
      file: "cybersecurity-auth-log.csv",
      labelAr: "سجل مصادقة عيّنة بصيغة CSV",
      labelEn: "Sample authentication log as CSV",
    },
  },
  {
    courseSlug: "linux",
    titleAr: "أتمتة نسخ احتياطي ومراقبة خادم بسكربتات Bash",
    titleEn: "Backup and server-monitoring automation with Bash scripts",
    scenarioAr:
      "سكربتات Bash تنسخ مجلدًا احتياطيًا بتاريخ اليوم، تحذف النسخ الأقدم من سبعة أيام، وتكتب تقرير صحة (قرص وذاكرة وخدمات) في سجل، تعمل مجدولة بـcron وتفشل بصوت عالٍ عند الخطأ.",
    scenarioEn:
      "Bash scripts that back up a folder with today's date, prune backups older than seven days, and log a health report (disk, memory, services), scheduled with cron and failing loudly on error.",
    starterTree: [
      "backup.sh",
      "health-report.sh",
      "crontab.example",
      "README.md",
    ],
    milestonesAr: [
      "سكربت نسخ آمن: set -euo pipefail واقتباس صحيح",
      "حذف قديم بـfind مع تجربة جافة (dry-run) أولًا",
      "تقرير صحة بأوامر df وfree وsystemctl",
      "جدولة cron موثّقة وسجل مخرجات حرفي",
    ],
    milestonesEn: [
      "A safe backup script: set -euo pipefail and correct quoting",
      "Pruning with find, dry-run first",
      "Health report from df, free, and systemctl",
      "Documented cron schedule and a literal output log",
    ],
  },
  {
    courseSlug: "java",
    titleAr: "نظام حجز قاعات ببرمجة كائنية واختبارات JUnit",
    titleEn: "A room-booking system with OOP design and JUnit tests",
    scenarioAr:
      "تطبيق Java كونسول يدير حجوزات قاعات: إضافة قاعة، حجز بوقت، رفض التعارض، وإلغاء، بتصميم كائني واضح (كلاسات منفصلة للبيانات والخدمة والعرض) واختبارات JUnit للحالات الحدّية.",
    scenarioEn:
      "A Java console app managing room bookings: add a room, book a time slot, reject conflicts, and cancel, with clear OOP design (separate data, service, and UI classes) and JUnit tests for edge cases.",
    starterTree: [
      "src/main/java/app/Main.java",
      "src/main/java/app/BookingService.java",
      "src/test/java/app/BookingServiceTest.java",
      "README.md",
    ],
    milestonesAr: [
      "نموذج كائنات: Room وBooking وBookingService",
      "قاعدة تعارض زمني مختبرة بحدود البداية والنهاية",
      "واجهة كونسول تتحقق من المدخلات",
      "اختبارات JUnit تنجح بأمر واحد موثّق",
    ],
    milestonesEn: [
      "Object model: Room, Booking, BookingService",
      "A time-conflict rule tested at start/end boundaries",
      "A console UI that validates input",
      "JUnit tests passing with one documented command",
    ],
  },
  {
    courseSlug: "cpp",
    titleAr: "محلّل سجلات نصية سريع بلغة C++ حديثة",
    titleEn: "A fast text-log analyser in modern C++",
    scenarioAr:
      "برنامج C++ يقرأ ملف سجل كبيرًا نسبيًا ويعدّ مستويات الخطورة وأكثر الرسائل تكرارًا، بملكية ذاكرة آمنة (RAII وحاويات قياسية دون new يدوي) وقياس زمن قبل التحسين وبعده.",
    scenarioEn:
      "A C++ program that reads a fairly large log file and counts severity levels and the most frequent messages, with safe memory ownership (RAII and standard containers, no manual new) and timing before/after optimisation.",
    starterTree: [
      "src/main.cpp",
      "src/log_parser.hpp",
      "data/app-log.sample.txt",
      "CMakeLists.txt",
      "README.md",
    ],
    milestonesAr: [
      "قراءة تدفقية سطرًا سطرًا دون تحميل الكل في الذاكرة",
      "عدّ بـunordered_map وفرز النتائج",
      "لا تسرب ذاكرة: فحص بأداة متاحة وموثّق",
      "قياس زمن ومقارنة موثّقة بالأرقام",
    ],
    milestonesEn: [
      "Streaming line-by-line reads without loading everything",
      "Counting with unordered_map and sorted results",
      "No memory leaks: checked with an available tool, documented",
      "Timing measurement with documented before/after numbers",
    ],
    sampleData: {
      file: "cpp-app-log.txt",
      labelAr: "سجل تطبيق نصي عيّنة للتحليل",
      labelEn: "Sample text application log to analyse",
    },
  },
  {
    courseSlug: "data-analysis",
    titleAr: "تحليل مبيعات متجر من بيانات عيّنة فوضوية",
    titleEn: "Store sales analysis from deliberately messy sample data",
    scenarioAr:
      "ملف مبيعات عيّنة فيه قيم ناقصة وتواريخ بصيغ مختلطة ومبالغ سالبة: نظّفه بخطوات موثّقة، ثم أجب ثلاثة أسئلة أعمال برسوم وجداول، واكتب خلاصة قرار واحدة لصاحب المتجر.",
    scenarioEn:
      "A sample sales file with missing values, mixed date formats, and negative amounts: clean it with documented steps, answer three business questions with charts and tables, and write one decision summary for the store owner.",
    starterTree: [
      "notebooks/01-cleaning.ipynb",
      "notebooks/02-analysis.ipynb",
      "data/sales.sample.csv",
      "report.md",
    ],
    milestonesAr: [
      "فحص جودة: ناقص ومكرر وشاذ بعدّ حرفي",
      "تنظيف موثّق خطوة بخطوة مع سبب كل قرار",
      "ثلاثة أسئلة أعمال بإجابات رقمية ورسوم",
      "خلاصة قرار من صفحة واحدة بلغة غير تقنية",
    ],
    milestonesEn: [
      "Quality audit: missing, duplicate, and outlier counts, literally",
      "Documented cleaning, step by step with reasons",
      "Three business questions with numeric answers and charts",
      "A one-page decision summary in non-technical language",
    ],
    sampleData: {
      file: "data-analysis-sales.csv",
      labelAr: "مبيعات عيّنة فوضوية بصيغة CSV",
      labelEn: "Deliberately messy sample sales as CSV",
    },
  },
  {
    courseSlug: "machine-learning",
    titleAr: "نموذج توقّع تسرّب عملاء بتقييم صادق",
    titleEn: "A customer-churn model with honest evaluation",
    scenarioAr:
      "بيانات عملاء عيّنة موسومة بالتسرّب: ابنِ خط معالجة كاملًا (تنظيف وترميز وتقسيم تدريب/اختبار) ونموذجين للمقارنة، وقيّم بمصفوفة ارتباك ودرجة F1 لا بالدقة وحدها، واشرح متى يفشل النموذج.",
    scenarioEn:
      "Sample customer data labelled for churn: build a full pipeline (cleaning, encoding, train/test split) and two models to compare, evaluate with a confusion matrix and F1 rather than accuracy alone, and explain when the model fails.",
    starterTree: [
      "notebooks/churn.ipynb",
      "src/pipeline.py",
      "data/customers.sample.csv",
      "report.md",
    ],
    milestonesAr: [
      "استكشاف: توازن الفئات والقيم الناقصة بعدّ حرفي",
      "تقسيم طبقي وبذرة عشوائية ثابتة قابلة للإعادة",
      "نموذجان ومقارنة بمصفوفة ارتباك وF1",
      "تحليل أخطاء: ثلاث حالات فشل وسبب محتمل لكل منها",
    ],
    milestonesEn: [
      "Exploration: class balance and missing counts, literally",
      "Stratified split with a fixed reproducible seed",
      "Two models compared by confusion matrix and F1",
      "Error analysis: three failures with a likely cause each",
    ],
    sampleData: {
      file: "machine-learning-customers.csv",
      labelAr: "عملاء عيّنة موسومون بالتسرّب بصيغة CSV",
      labelEn: "Sample customers labelled for churn as CSV",
    },
  },
  {
    courseSlug: "docker",
    titleAr: "حاويات تطبيق ويب وقاعدة بيانات بـDocker Compose",
    titleEn: "Containerising a web app and database with Docker Compose",
    scenarioAr:
      "خذ تطبيقًا صغيرًا موجودًا واحزمه: صورة Docker بمراحل بناء، خدمة قاعدة بيانات بحجم دائم (Volume)، متغيرات بيئة من ملف مثال، وفحص صحة، بحيث يعمل المشروع كله بأمر واحد على جهاز نظيف.",
    scenarioEn:
      "Package an existing small app: a multi-stage Docker image, a database service with a persistent volume, environment variables from an example file, and a healthcheck, so the whole project runs with one command on a clean machine.",
    starterTree: [
      "Dockerfile",
      "docker-compose.yml",
      ".dockerignore",
      ".env.example",
      "README.md",
    ],
    milestonesAr: [
      "صورة صغيرة بمستخدم غير جذري (non-root)",
      "Compose: تطبيق وقاعدة وشبكة وحجم دائم",
      "فحص صحة وانتظار جاهزية القاعدة قبل الإقلاع",
      "تجربة من الصفر: حذف الصور وإعادة البناء بأمر واحد",
    ],
    milestonesEn: [
      "A small image running as a non-root user",
      "Compose: app, database, network, persistent volume",
      "Healthcheck and waiting for database readiness",
      "From-zero test: delete images and rebuild with one command",
    ],
  },
  {
    courseSlug: "nodejs",
    titleAr: "واجهة برمجية REST لمهام بـNode.js واختبارات",
    titleEn: "A tasks REST API in Node.js with tests",
    scenarioAr:
      "واجهة REST كاملة لمهام: إنشاء وقراءة وتحديث وحذف، تحقق من المدخلات، رموز حالة HTTP صحيحة، معالجة أخطاء موحّدة، واختبارات تكامل تضرب الواجهة فعليًا، دون أي سرّ في الشيفرة.",
    scenarioEn:
      "A complete tasks REST API: create, read, update, delete, input validation, correct HTTP status codes, unified error handling, and integration tests that hit the API for real, with no secrets in code.",
    starterTree: [
      "src/server.ts",
      "src/routes/tasks.ts",
      "src/store.ts",
      "tests/tasks.test.ts",
      ".env.example",
      "README.md",
    ],
    milestonesAr: [
      "عقد واجهة موثّق: مسارات وأمثلة طلب/رد حرفية",
      "تحقق مدخلات ورسائل خطأ عربية/إنجليزية واضحة",
      "رموز حالة صحيحة: 201 و400 و404 و500",
      "اختبارات تكامل للمسار السعيد وحالتي خطأ",
    ],
    milestonesEn: [
      "A documented API contract: routes with literal request/response examples",
      "Input validation with clear Arabic/English errors",
      "Correct status codes: 201, 400, 404, 500",
      "Integration tests for the happy path and two error cases",
    ],
    sampleData: {
      file: "store-orders.json",
      labelAr: "بيانات عيّنة JSON للبذرة والاختبار",
      labelEn: "Sample JSON data for seeding and tests",
    },
  },
  {
    courseSlug: "postgresql",
    titleAr: "قاعدة متجر PostgreSQL بمعاملات وفهارس مدروسة",
    titleEn:
      "A PostgreSQL store database with transactions and justified indexes",
    scenarioAr:
      "قاعدة متجر بمنتجات وطلبات ومخزون: عملية شراء داخل معاملة واحدة تنقص المخزون وتسجل الطلب أو تتراجع كليًا عند نقص المخزون، وفهرس واحد على الأقل مبرَّر بخطة EXPLAIN قبل وبعد.",
    scenarioEn:
      "A store database with products, orders, and stock: a purchase inside one transaction that decrements stock and records the order, or rolls back fully when stock is insufficient, plus at least one index justified by EXPLAIN before/after.",
    starterTree: [
      "schema.sql",
      "seed.sql",
      "queries.sql",
      "README.md (with literal outputs)",
    ],
    milestonesAr: [
      "مخطط بقيود ومفاتيح خارجية وCHECK للمخزون",
      "معاملة شراء مع تراجع عند نقص المخزون",
      "استعلام تقرير مبيعات بـGROUP BY ونوافذ زمنية",
      "فهرس مبرَّر بخطة تنفيذ موثّقة بالأرقام",
    ],
    milestonesEn: [
      "A constrained schema with foreign keys and stock CHECK",
      "A purchase transaction rolling back on low stock",
      "A sales report query with GROUP BY and time windows",
      "An index justified by documented execution-plan numbers",
    ],
    sampleData: {
      file: "postgresql-store-seed.sql",
      labelAr: "بذرة SQL لمتجر: منتجات وطلبات ومخزون",
      labelEn: "SQL seed for a store: products, orders, and stock",
    },
  },
  {
    courseSlug: "django",
    titleAr: "تطبيق حجوزات Django بمصادقة وصلاحيات",
    titleEn: "A Django booking app with authentication and permissions",
    scenarioAr:
      "تطبيق Django لحجز قاعات دراسة: تسجيل ودخول، كل مستخدم يرى حجوزاته فقط، منع الحجز المتعارض، لوحة إدارة مهيأة، واختبارات للصلاحيات والتعارض، مع إعدادات إنتاج آمنة موثّقة.",
    scenarioEn:
      "A Django study-room booking app: registration and login, each user sees only their bookings, conflict prevention, a configured admin, and tests for permissions and conflicts, with documented safe production settings.",
    starterTree: [
      "config/settings.py",
      "bookings/models.py",
      "bookings/views.py",
      "bookings/tests.py",
      "templates/",
      "README.md",
    ],
    milestonesAr: [
      "نماذج وهجرات وقيود تعارض على مستوى القاعدة",
      "مصادقة وصلاحيات: لا يرى أحد حجوزات غيره",
      "نماذج إدخال بتحقق ورسائل عربية واضحة",
      "اختبارات صلاحيات وتعارض وإعدادات آمنة",
    ],
    milestonesEn: [
      "Models, migrations, and database-level conflict constraints",
      "Auth and permissions: nobody sees another user's bookings",
      "Forms with validation and clear Arabic messages",
      "Permission/conflict tests and safe settings",
    ],
  },
  {
    courseSlug: "rest-openapi",
    titleAr: "عقد OpenAPI كامل لواجهة مكتبة وتنفيذه",
    titleEn: "A complete OpenAPI contract for a library API, implemented",
    scenarioAr:
      "صمّم عقد OpenAPI لواجهة مكتبة قبل كتابة أي شيفرة: موارد وأخطاء موحّدة وترقيم صفحات ومصادقة، ثم نفّذ العقد واختبر أن الردود تطابقه فعلًا بأمثلة حرفية.",
    scenarioEn:
      "Design an OpenAPI contract for a library API before writing any code: resources, unified errors, pagination, and authentication, then implement the contract and test that responses truly match it with literal examples.",
    starterTree: [
      "openapi.yaml",
      "src/",
      "tests/contract.test.ts",
      "README.md",
    ],
    milestonesAr: [
      "عقد يغطي المسارات والأخطاء والترقيم والمصادقة",
      "أمثلة طلب/رد حرفية داخل العقد",
      "تنفيذ يطابق العقد دون انحراف",
      "اختبار عقد آلي يفشل عند كسر المواصفة",
    ],
    milestonesEn: [
      "A contract covering routes, errors, pagination, and auth",
      "Literal request/response examples inside the contract",
      "An implementation matching the contract without drift",
      "An automated contract test that fails when the spec breaks",
    ],
  },
  {
    courseSlug: "data-science",
    titleAr: "دراسة بيانات كاملة من سؤال إلى توصية",
    titleEn: "A complete data study from question to recommendation",
    scenarioAr:
      "اختر سؤالًا واحدًا قابلًا للقياس في بيانات عيّنة مبيعات، ومرّ بالدورة كاملة: تنظيف، استكشاف، فرضية، اختبار إحصائي بسيط مفسَّر بلغة بشرية، وتوصية واحدة بحدودها وعدم يقينها.",
    scenarioEn:
      "Pick one measurable question in sample sales data and run the full cycle: cleaning, exploration, a hypothesis, a simple statistical test explained in human language, and one recommendation with its limits and uncertainty.",
    starterTree: [
      "notebooks/study.ipynb",
      "data/sales.sample.csv",
      "report.md",
    ],
    milestonesAr: [
      "سؤال وفرضية مكتوبان قبل لمس البيانات",
      "تنظيف واستكشاف بأرقام حرفية",
      "اختبار إحصائي مناسب مع تفسير لا مبالغة فيه",
      "توصية واحدة وحدود الدراسة بصراحة",
    ],
    milestonesEn: [
      "Question and hypothesis written before touching data",
      "Cleaning and exploration with literal numbers",
      "A suitable statistical test, interpreted without exaggeration",
      "One recommendation and honest study limitations",
    ],
    sampleData: {
      file: "data-analysis-sales.csv",
      labelAr: "مبيعات عيّنة بصيغة CSV للدراسة",
      labelEn: "Sample sales as CSV for the study",
    },
  },
  {
    courseSlug: "algorithms",
    titleAr: "مقارنة خوارزميات بحث وفرز بقياسات حقيقية",
    titleEn: "Comparing search and sorting algorithms with real measurements",
    scenarioAr:
      "نفّذ بحثًا خطيًا وثنائيًا وفرزين مختلفين، وقس زمنها على أحجام متزايدة، وارسم النتائج، ثم اشرح لماذا تطابق القياسات أو تخالف التعقيد النظري Big-O في الأحجام الصغيرة.",
    scenarioEn:
      "Implement linear and binary search plus two sorts, time them on growing input sizes, chart the results, then explain why measurements match or contradict theoretical Big-O complexity at small sizes.",
    starterTree: [
      "src/algorithms.py",
      "src/benchmark.py",
      "results.csv",
      "report.md",
    ],
    milestonesAr: [
      "تنفيذ صحيح مختبر بحالات حدّية",
      "قياس متكرر بمتوسط لا بتشغيل واحد",
      "رسم زمن مقابل حجم مع محورين موسومين",
      "تفسير الفجوة بين النظرية والقياس",
    ],
    milestonesEn: [
      "Correct implementations tested on edge cases",
      "Repeated timing with averages, not a single run",
      "A time-vs-size chart with labelled axes",
      "Explaining the gap between theory and measurement",
    ],
  },
  {
    courseSlug: "data-structures",
    titleAr: "مكتبة هياكل بيانات من الصفر باختبارات",
    titleEn: "A from-scratch data-structures library with tests",
    scenarioAr:
      "نفّذ مكدسًا وطابورًا وقائمة مرتبطة وجدول تجزئة بسيطًا من الصفر دون استخدام جاهز، لكل منها اختبارات وشرح تعقيد عملياتها، وتطبيق صغير يستخدم اثنين منها معًا.",
    scenarioEn:
      "Implement a stack, queue, linked list, and simple hash table from scratch with no ready-made equivalents, each with tests and operation-complexity notes, plus a small app using two of them together.",
    starterTree: [
      "src/stack.py",
      "src/queue.py",
      "src/linked_list.py",
      "src/hash_table.py",
      "tests/",
      "README.md",
    ],
    milestonesAr: [
      "واجهة موحّدة وعمليات أساسية لكل هيكل",
      "معالجة تصادم التجزئة بشرح مصوّر أو مثال",
      "اختبارات: فارغ وعنصر واحد وحذف غير موجود",
      "تطبيق يستخدم هيكلين ويثبت فائدتهما",
    ],
    milestonesEn: [
      "A unified interface and core operations per structure",
      "Hash-collision handling with a diagram or example",
      "Tests: empty, single element, deleting a missing key",
      "An app using two structures, proving their value",
    ],
  },
  {
    courseSlug: "database-fundamentals",
    titleAr: "تصميم قاعدة بيانات عيادة من المتطلبات إلى التطبيع",
    titleEn: "Designing a clinic database from requirements to normalisation",
    scenarioAr:
      "من وصف عيادة نصي: استخرج الكيانات والعلاقات، ارسم مخطط ERD، طبّع الجداول حتى الصورة الثالثة (3NF) مع تبرير كل خطوة، ثم نفّذ المخطط في SQLite وبذرة عيّنة واستعلامات تحقق.",
    scenarioEn:
      "From a written clinic description: extract entities and relationships, draw an ERD, normalise tables to third normal form (3NF) justifying each step, then implement the schema in SQLite with a sample seed and verification queries.",
    starterTree: [
      "requirements.md",
      "erd.md",
      "schema.sql",
      "seed.sql",
      "queries.sql",
    ],
    milestonesAr: [
      "كيانات وعلاقات وبطاقات تعددية مبررة",
      "تطبيع 1NF ثم 2NF ثم 3NF بأمثلة شذوذ محددة",
      "تنفيذ SQLite بقيود ومفاتيح خارجية مفعّلة",
      "استعلامات تحقق تثبت سلامة التصميم",
    ],
    milestonesEn: [
      "Entities, relationships, and justified cardinalities",
      "1NF, 2NF, then 3NF with concrete anomaly examples",
      "SQLite implementation with constraints and foreign keys on",
      "Verification queries proving the design holds",
    ],
    sampleData: {
      file: "database-clinic-seed.sql",
      labelAr: "بذرة SQLite لعيادة: مرضى وأطباء ومواعيد",
      labelEn: "SQLite seed for a clinic: patients, doctors, appointments",
    },
  },
  {
    courseSlug: "web-security",
    titleAr: "تدقيق أمني لتطبيق ويب تعليمي وإصلاح ثغراته",
    titleEn: "Security audit of a teaching web app and fixing its flaws",
    scenarioAr:
      "على تطبيق تعليمي محلي مقصود الضعف فقط: ابحث عن ثغرات XSS وحقن SQL وكسر صلاحيات، وثّق كل ثغرة بخطوات إعادة إنتاج، ثم أصلحها واختبر أن الإصلاح يعمل دون كسر الوظائف.",
    scenarioEn:
      "On a deliberately vulnerable local teaching app only: find XSS, SQL injection, and broken-access-control flaws, document each with reproduction steps, then fix them and test that fixes work without breaking features.",
    starterTree: [
      "audit-report.md",
      "fixes/",
      "tests/security.test.ts",
      "README.md",
    ],
    milestonesAr: [
      "نطاق مكتوب: بيئة محلية تعليمية فقط",
      "ثلاث ثغرات موثّقة بإعادة إنتاج حرفية",
      "إصلاحات: ترميز مخرجات واستعلامات معامَلة وفحص صلاحية",
      "اختبارات تثبت سد الثغرات وبقاء الوظائف",
    ],
    milestonesEn: [
      "Written scope: local teaching environment only",
      "Three flaws documented with literal reproduction",
      "Fixes: output encoding, parameterised queries, access checks",
      "Tests proving flaws are closed and features still work",
    ],
    sampleData: {
      file: "web-security-access-log.txt",
      labelAr: "سجل وصول نصي عيّنة للتحليل الدفاعي",
      labelEn: "Sample text access log for defensive analysis",
    },
  },
  {
    courseSlug: "flutter",
    titleAr: "تطبيق تتبّع عادات Flutter يعمل دون اتصال",
    titleEn: "An offline-first Flutter habit tracker",
    scenarioAr:
      "تطبيق Flutter لتتبّع عادات يومية: إضافة عادة، تسجيل إنجاز اليوم، سلسلة أيام متتالية، حفظ محلي يعمل دون اتصال، وواجهة عربية RTL كاملة مع وضع داكن.",
    scenarioEn:
      "A Flutter habit tracker: add a habit, check in for today, streak counting, local storage that works offline, and a full Arabic RTL interface with dark mode.",
    starterTree: [
      "lib/main.dart",
      "lib/models/habit.dart",
      "lib/screens/",
      "test/habit_test.dart",
      "README.md",
    ],
    milestonesAr: [
      "نموذج عادة وحساب سلسلة مختبر",
      "حفظ محلي واستعادة بعد إغلاق التطبيق",
      "واجهة RTL ووضع داكن دون كسر التخطيط",
      "اختبار وحدة لمنطق السلسلة وحالة حدّية",
    ],
    milestonesEn: [
      "A habit model with tested streak logic",
      "Local persistence restored after app restart",
      "RTL interface and dark mode without layout breaks",
      "Unit tests for streak logic and an edge case",
    ],
  },
  {
    courseSlug: "csharp",
    titleAr: "واجهة مكتبة ASP.NET Core باختبارات",
    titleEn: "An ASP.NET Core library API with tests",
    scenarioAr:
      "واجهة ASP.NET Core لإدارة كتب واستعارات: نقاط نهاية واضحة، تحقق من المدخلات، معالجة أخطاء موحّدة، وحقن تبعيات نظيف، مع اختبارات وحدة لخدمة الاستعارة.",
    scenarioEn:
      "An ASP.NET Core API managing books and loans: clear endpoints, input validation, unified error handling, and clean dependency injection, with unit tests for the loan service.",
    starterTree: [
      "src/Api/Program.cs",
      "src/Api/Services/LoanService.cs",
      "tests/Api.Tests/",
      "README.md",
    ],
    milestonesAr: [
      "نقاط نهاية موثّقة بأمثلة حرفية",
      "قاعدة استعارة: حد أقصى وموعد إرجاع مختبران",
      "أخطاء موحّدة بصيغة ProblemDetails",
      "اختبارات وحدة تنجح بأمر واحد",
    ],
    milestonesEn: [
      "Endpoints documented with literal examples",
      "Loan rules: maximum count and due date, tested",
      "Unified errors in ProblemDetails format",
      "Unit tests passing with one command",
    ],
  },
  {
    courseSlug: "go",
    titleAr: "خدمة روابط مختصرة بلغة Go",
    titleEn: "A URL shortener service in Go",
    scenarioAr:
      "خدمة Go تختصر الروابط وتعيد التوجيه، تحفظ البيانات في ملف أو SQLite، تتحقق من صحة الرابط، وتعدّ النقرات، بمعالجة أخطاء صريحة على نمط Go واختبارات للمسارات.",
    scenarioEn:
      "A Go service that shortens URLs and redirects, stores data in a file or SQLite, validates URLs, and counts clicks, with explicit Go-style error handling and handler tests.",
    starterTree: [
      "main.go",
      "internal/store.go",
      "internal/handlers.go",
      "handlers_test.go",
      "README.md",
    ],
    milestonesAr: [
      "توليد رمز قصير فريد ومعالجة تصادم",
      "تحقق رابط ورفض مخططات خطرة",
      "إعادة توجيه وعدّ نقرات",
      "اختبارات معالجات بـhttptest",
    ],
    milestonesEn: [
      "Unique short-code generation with collision handling",
      "URL validation rejecting dangerous schemes",
      "Redirects with click counting",
      "Handler tests with httptest",
    ],
  },
  {
    courseSlug: "kubernetes",
    titleAr: "نشر تطبيق على Kubernetes محلي بفحوص صحة",
    titleEn: "Deploying an app to local Kubernetes with health probes",
    scenarioAr:
      "انشر تطبيقًا صغيرًا على عنقود محلي (kind أو minikube): Deployment بنسختين، Service، ConfigMap وSecret مثال، وفحوص جاهزية وحياة، ثم وثّق ماذا يحدث عند حذف Pod فجأة.",
    scenarioEn:
      "Deploy a small app to a local cluster (kind or minikube): a two-replica Deployment, a Service, a ConfigMap and example Secret, readiness and liveness probes, then document what happens when a Pod is suddenly deleted.",
    starterTree: [
      "k8s/deployment.yaml",
      "k8s/service.yaml",
      "k8s/configmap.yaml",
      "README.md",
    ],
    milestonesAr: [
      "Deployment بنسختين وطلبات موارد معلنة",
      "Service وConfigMap وSecret دون قيم حقيقية",
      "فحوص جاهزية وحياة مفسَّرة الفرق",
      "تجربة حذف Pod وملاحظة الاستشفاء الذاتي",
    ],
    milestonesEn: [
      "A two-replica Deployment with declared resource requests",
      "Service, ConfigMap, and Secret with no real values",
      "Readiness vs liveness probes, difference explained",
      "Delete a Pod and observe self-healing",
    ],
  },
];

export function getCapstoneSpec(courseSlug: string): CapstoneSpec | undefined {
  return capstoneSpecs.find((spec) => spec.courseSlug === courseSlug);
}
