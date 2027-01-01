/**
 * Beginner visuals + unit-1 mini projects (front C, 2027-01-01).
 *
 * Everything lives in this new registry so no lesson data files are edited:
 * the lesson page templates look up `${courseSlug}/${lessonSlug}` here and
 * render the matching hand-drawn SVG diagram / mini-project spec.
 * Guard: `node scripts/check-beginner-visuals.mjs` from apps/web verifies
 * every anchor below is a real lesson slug in its course.
 */

export type BeginnerDiagramId =
  | "variables"
  | "loops"
  | "dom-tree"
  | "box-model"
  | "tables-keys"
  | "browser-server"
  | "git-snapshots";

/** Diagram placements: "course/lesson" -> diagrams shown under the intro. */
export const BEGINNER_DIAGRAM_PLACEMENTS: Record<string, BeginnerDiagramId[]> =
  {
    // Variables as named boxes — first programming lessons.
    "python/python-basics": ["variables"],
    "javascript/js-basics": ["variables"],
    // Loops — first control-flow lessons.
    "python/python-control-flow": ["loops"],
    "javascript/operators-control-flow": ["loops"],
    // DOM tree — first HTML lesson, and where JS meets the DOM.
    "html/basic-html-syntax": ["dom-tree"],
    "javascript/dom-architecture-traversal": ["dom-tree"],
    // Box Model — its own CSS lesson.
    "css/box-model": ["box-model"],
    // Tables and keys — relational model first, then JOINs by key.
    "sql/relational-model-and-sqlite": ["tables-keys"],
    "sql/joins-inner-left": ["tables-keys"],
    "database-fundamentals/functional-dependencies-keys": ["tables-keys"],
    // Browser/server request journey — Day Zero and networking intro.
    "day-zero/how-the-web-works": ["browser-server"],
    "networking-fundamentals/networking-mental-model": ["browser-server"],
    // Git snapshots — mental model first, then staging/commits.
    "git-github/git-mental-model-objects": ["git-snapshots"],
    "git-github/git-staging-commits": ["git-snapshots"],
  };

export function getBeginnerDiagrams(
  courseSlug: string,
  lessonSlug: string,
): BeginnerDiagramId[] {
  return BEGINNER_DIAGRAM_PLACEMENTS[`${courseSlug}/${lessonSlug}`] ?? [];
}

export type LocalizedText = { ar: string; en: string };
export type LocalizedList = { ar: string[]; en: string[] };

export type Unit1MiniProject = {
  id: "foundation" | "web" | "data" | "networks-security";
  gateway: LocalizedText;
  title: LocalizedText;
  goal: LocalizedText;
  steps: LocalizedList;
  successCriteria: LocalizedList;
  /** In-platform links: lesson or guided-path anchors. */
  links: { href: string; label: LocalizedText }[];
};

/**
 * One mini project at the end of unit 1 for each beginner gateway.
 * Anchored (below) to the last unit-1 lesson of the gateway's entry
 * course(s), so it appears exactly where the student finishes the unit.
 */
export const UNIT1_MINI_PROJECTS: Unit1MiniProject[] = [
  {
    id: "foundation",
    gateway: { ar: "بوابة التأسيس", en: "Foundation gateway" },
    title: {
      ar: "مشروع مصغر: صفحة «من أنا؟» وتمرين منطق",
      en: "Mini project: an “About me” page + a logic exercise",
    },
    goal: {
      ar: "أن تنشر صفحة حقيقية برابط يفتحه غيرك، وأن تحل مشكلة صغيرة بخطوات منطقية مكتوبة قبل أي شيفرة.",
      en: "Publish a real page others can open from a link, and solve a small problem with written logical steps before any code.",
    },
    steps: {
      ar: [
        "اكتب على ورقة أو في ملف نصي: مدخلات صفحتك (اسمك، مهارة تتعلمها، هدفك) ومخرجاتها (ما سيراه الزائر).",
        "ابنِ الصفحة بعناوين وفقرات وقائمة ورابط واحد على الأقل، كما في دروس اليوم صفر.",
        "انشرها واحصل على رابط، ثم افتح الرابط من هاتفك أو متصفح آخر للتأكد.",
        "تمرين منطق: اكتب خطوات مرقمة لصنع كوب شاي أو لترتيب كتبك، بحيث يستطيع غيرك تنفيذها دون سؤالك، ثم جرّبها على شخص أو تخيّل تنفيذها حرفيًا وصحّح الغموض.",
      ],
      en: [
        "On paper or in a text file, write your page's inputs (your name, a skill you are learning, your goal) and outputs (what a visitor will see).",
        "Build the page with headings, paragraphs, a list, and at least one link, as in the Day Zero lessons.",
        "Publish it, get a link, then open that link on your phone or another browser to verify.",
        "Logic exercise: write numbered steps for making a cup of tea or sorting your books so someone else could follow them without asking you; test them on a person, or imagine executing them literally, and fix any ambiguity.",
      ],
    },
    successCriteria: {
      ar: [
        "الرابط يفتح الصفحة من جهاز أو متصفح آخر دون أخطاء.",
        "الصفحة فيها عنوان رئيسي وفقرة وقائمة ورابط يعمل.",
        "خطوات المنطق مرقمة وكل خطوة فعل واحد واضح، بلا خطوة «وهكذا» غامضة.",
      ],
      en: [
        "The link opens the page from another device or browser without errors.",
        "The page has a main heading, a paragraph, a list, and a working link.",
        "The logic steps are numbered, each one clear action, with no vague “and so on” step.",
      ],
    },
    links: [
      {
        href: "/courses/day-zero/publish-your-first-page",
        label: {
          ar: "درس: انشر أول صفحة",
          en: "Lesson: Publish your first page",
        },
      },
      {
        href: "/paths#path-computer-science",
        label: { ar: "مسار علوم الحاسوب", en: "Computer Science path" },
      },
    ],
  },
  {
    id: "web",
    gateway: { ar: "بوابة الويب", en: "Web gateway" },
    title: {
      ar: "مشروع مصغر: بطاقة شخصية بـ HTML وCSS",
      en: "Mini project: a personal card with HTML and CSS",
    },
    goal: {
      ar: "أن تبني بطاقة تعريف شخصية واحدة تجمع بنية HTML سليمة وتنسيق CSS بنموذج الصندوق والتخطيط المرن، وتعمل على الجوال دون تجاوز أفقي.",
      en: "Build one personal profile card combining sound HTML structure with CSS box-model and flex layout, working on mobile with no horizontal overflow.",
    },
    steps: {
      ar: [
        "اكتب HTML دلاليًا: اسمك عنوانًا، وسطر تعريف، وقائمة مهارات، ورابط تواصل واحد.",
        "نسّق البطاقة بـ CSS: حشوة داخلية وحدود وهوامش واعية بنموذج الصندوق، ولونان فقط من اختيارك.",
        "رتّب صورة أو حرفًا أوليًا بجانب الاسم بـ Flexbox، واجعل البطاقة تتكدس عموديًا على الشاشات الضيقة.",
        "افتحها بعرض جوال (أدوات المطور) وتأكد أنه لا يوجد تمرير أفقي وأن النص مقروء.",
      ],
      en: [
        "Write semantic HTML: your name as a heading, a one-line intro, a skills list, and one contact link.",
        "Style the card with CSS: deliberate padding, border, and margin from the box model, using only two colors of your choice.",
        "Place a photo or initial letter beside the name with Flexbox, and let the card stack vertically on narrow screens.",
        "Open it at a phone width (DevTools) and confirm there is no horizontal scrolling and the text is readable.",
      ],
    },
    successCriteria: {
      ar: [
        "البطاقة مفهومة حتى دون CSS (عناوين وقائمة ورابط بترتيب منطقي).",
        "تستطيع تسمية أجزاء نموذج الصندوق في بطاقتك: المحتوى والحشوة والحد والهامش.",
        "على عرض 360 بكسل لا يوجد تمرير أفقي ولا نص مقصوص.",
      ],
      en: [
        "The card makes sense even without CSS (headings, list, and link in a logical order).",
        "You can name the box-model parts in your card: content, padding, border, and margin.",
        "At 360px wide there is no horizontal scrolling and no clipped text.",
      ],
    },
    links: [
      {
        href: "/courses/css/box-model",
        label: { ar: "درس: نموذج الصندوق", en: "Lesson: Box Model" },
      },
      {
        href: "/courses/css/flexbox-grid",
        label: { ar: "درس: Flexbox وGrid", en: "Lesson: Flexbox and Grid" },
      },
      {
        href: "/paths#path-web-development",
        label: { ar: "مسار تطوير الويب", en: "Web Development path" },
      },
    ],
  },
  {
    id: "data",
    gateway: { ar: "بوابة البيانات", en: "Data gateway" },
    title: {
      ar: "مشروع مصغر: حاسبة مصاريف Python وقاعدة مكتبة SQL",
      en: "Mini project: a Python expense calculator + a small SQL library database",
    },
    goal: {
      ar: "أن تحسب مصاريف أسبوع ببرنامج Python صغير، وأن تخزن كتب مكتبة صغيرة في جدولين مرتبطين بمفتاح وتسأل عنها بـ SQL.",
      en: "Total a week of expenses with a small Python program, and store a small library in two key-linked tables you can query with SQL.",
    },
    steps: {
      ar: [
        "في Python: خزّن مصاريفك في قائمة أرقام، واجمعها بحلقة، واطبع المجموع والمتوسط اليومي وأكبر مصروف.",
        "أضف شرطًا: إن تجاوز المجموع حدًا تختاره اطبع تنبيهًا، وإلا اطبع رسالة اطمئنان.",
        "في SQL: أنشئ جدول authors (id مفتاح أساسي، name) وجدول books (id، title، author_id مفتاح خارجي).",
        "أدخل 3 مؤلفين و5 كتب، ثم اكتب استعلام JOIN يعرض كل كتاب مع اسم مؤلفه، واستعلامًا يعدّ كتب كل مؤلف.",
      ],
      en: [
        "In Python: store your expenses in a list of numbers, sum them with a loop, and print the total, the daily average, and the largest expense.",
        "Add a condition: if the total exceeds a limit you choose, print a warning; otherwise print a reassuring message.",
        "In SQL: create an authors table (id primary key, name) and a books table (id, title, author_id foreign key).",
        "Insert 3 authors and 5 books, then write a JOIN query listing each book with its author's name, and a query counting each author's books.",
      ],
    },
    successCriteria: {
      ar: [
        "تغيّر رقمًا في قائمة المصاريف فيتغير المجموع والمتوسط صحيحًا دون تعديل بقية البرنامج.",
        "كل كتاب مرتبط بمؤلف موجود فعلًا عبر author_id، ولا يوجد كتاب بمؤلف مجهول.",
        "استعلام JOIN يعرض 5 صفوف (كتاب لكل صف) دون تكرار أو فقدان.",
      ],
      en: [
        "Changing one number in the expense list updates the total and average correctly with no other edits.",
        "Every book links to a real author via author_id; no book has an unknown author.",
        "The JOIN query returns 5 rows (one per book) with no duplicates or losses.",
      ],
    },
    links: [
      {
        href: "/courses/python/python-unit-1-project",
        label: {
          ar: "مشروع وحدة Python الأولى",
          en: "Python unit-1 project lesson",
        },
      },
      {
        href: "/courses/sql/joins-inner-left",
        label: { ar: "درس: الربط JOIN", en: "Lesson: JOIN" },
      },
      {
        href: "/paths#path-databases",
        label: { ar: "مسار قواعد البيانات", en: "Databases path" },
      },
    ],
  },
  {
    id: "networks-security",
    gateway: { ar: "بوابة الشبكات والأمن", en: "Networks & security gateway" },
    title: {
      ar: "مشروع مصغر: خريطة شبكتك المنزلية وتدقيق أمان حساباتك",
      en: "Mini project: map your home network and audit your account security",
    },
    goal: {
      ar: "أن ترسم رحلة طلب واحد من جهازك إلى موقع تزوره، وأن تؤمّن حساباتك أنت بكلمات مرور فريدة وتحقق بخطوتين — تمرين آمن على أجهزتك وحساباتك فقط.",
      en: "Draw the journey of one request from your device to a site you visit, and secure your own accounts with unique passwords and two-step verification — a safe exercise on your own devices and accounts only.",
    },
    steps: {
      ar: [
        "ارسم على ورقة: جهازك، الراوتر المنزلي، مزود الإنترنت، خادم الموقع، وأسهم الطلب والرد بينها، واكتب بجانب كل سهم ما يحدث فيه بجملة واحدة.",
        "افتح موقعًا تزوره وتحقق من قفل HTTPS في شريط العنوان، واكتب ماذا يضمن وماذا لا يضمن.",
        "راجع حساباتك المهمة (بريدك أولًا): كلمة مرور فريدة لكل حساب، وتفعيل التحقق بخطوتين حيثما توفر.",
        "اكتب قائمة «علامات تصيّد» من ثلاث علامات ستتحقق منها قبل الضغط على أي رابط يصلك.",
      ],
      en: [
        "Draw on paper: your device, the home router, your internet provider, and the site's server, with request/response arrows; beside each arrow write one sentence about what happens there.",
        "Open a site you visit, check the HTTPS lock in the address bar, and write what it does and does not guarantee.",
        "Review your important accounts (email first): a unique password for each, and two-step verification enabled wherever available.",
        "Write a three-item “phishing signs” checklist you will verify before clicking any link sent to you.",
      ],
    },
    successCriteria: {
      ar: [
        "رسمك يشرح الفرق بين الطلب والرد ومن يرسل كلًا منهما.",
        "بريدك الرئيسي محمي بكلمة مرور فريدة وتحقق بخطوتين مفعّل فعلًا.",
        "قائمة علامات التصيد مكتوبة بجمل تستطيع تطبيقها في أقل من دقيقة.",
      ],
      en: [
        "Your drawing explains the difference between request and response and who sends each.",
        "Your main email is protected by a unique password with two-step verification actually enabled.",
        "Your phishing-signs checklist is written in sentences you can apply in under a minute.",
      ],
    },
    links: [
      {
        href: "/courses/networking-fundamentals/networking-mental-model",
        label: {
          ar: "درس: النموذج الذهني للشبكات",
          en: "Lesson: Networking mental model",
        },
      },
      {
        href: "/courses/cybersecurity-foundations/identity-passwords-mfa-passkeys",
        label: {
          ar: "درس: كلمات المرور والتحقق بخطوتين",
          en: "Lesson: Passwords and MFA",
        },
      },
      {
        href: "/paths#path-networking",
        label: { ar: "مسار الشبكات", en: "Networking path" },
      },
    ],
  },
];

/**
 * Where each mini project is shown: the last unit-1 lesson of the gateway's
 * entry course(s). The data project appears on both its Python and SQL
 * anchors because it deliberately spans the two halves of the gateway.
 */
export const UNIT1_MINI_PROJECT_PLACEMENTS: Record<
  string,
  Unit1MiniProject["id"]
> = {
  "day-zero/publish-your-first-page": "foundation",
  "css/flexbox-grid": "web",
  "python/python-unit-1-project": "data",
  "sql/joins-inner-left": "data",
  "networking-fundamentals/unit-1-lan-design-project": "networks-security",
  "cybersecurity-foundations/phishing-social-engineering": "networks-security",
};

export function getUnit1MiniProject(
  courseSlug: string,
  lessonSlug: string,
): Unit1MiniProject | null {
  const id = UNIT1_MINI_PROJECT_PLACEMENTS[`${courseSlug}/${lessonSlug}`];
  return UNIT1_MINI_PROJECTS.find((project) => project.id === id) ?? null;
}
