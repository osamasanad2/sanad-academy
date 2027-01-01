import type { CourseLesson } from "@/data/course-types";

export const tailwindUnit1Lessons: CourseLesson[] = [
  {
    slug: "utility-first-philosophy",
    titleAr:
      "فلسفة Utility-First: لماذا نكتب التنسيق في HTML؟ (Utility-First Philosophy)",
    titleEn: "Utility-First Philosophy",
    summaryAr:
      "ما Tailwind CSS ولماذا يختلف عن CSS التقليدي وBEM: كلاسات صغيرة أحادية الغرض تُركَّب مباشرة على العنصر بدل اختراع أسماء كلاسات وكتابة قواعد منفصلة.",
    summaryEn:
      "What Tailwind CSS is and how it differs from traditional CSS and BEM: small single-purpose classes composed directly on the element instead of inventing class names and writing separate rules.",
    duration: "75 دقيقة",
    source: "https://tailwindcss.com/docs/styling-with-utility-classes",
    prerequisitesAr: [
      "أساسيات HTML وCSS: العناصر والكلاسات وخصائص مثل color وpadding.",
    ],
    prerequisitesEn: [
      "HTML and CSS basics: elements, classes, and properties such as color and padding.",
    ],
    objectivesAr: [
      "شرح فكرة utility-first بمثال قبل أي نظرية",
      "المقارنة بين CSS تقليدي وBEM وTailwind من حيث التسمية وإعادة الاستخدام وحجم CSS",
      "قراءة كلاس Tailwind وتفكيكه إلى خاصية وقيمة",
      "معرفة متى يكون Tailwind اختيارًا خاطئًا",
      "بناء بطاقة كاملة بكلاسات فقط دون كتابة قاعدة CSS واحدة",
    ],
    objectivesEn: [
      "Explain utility-first with an example before any theory",
      "Compare traditional CSS, BEM, and Tailwind on naming, reuse, and CSS size",
      "Read a Tailwind class and decompose it into property and value",
      "Know when Tailwind is the wrong choice",
      "Build a full card with classes only, writing no CSS rule",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "ما Tailwind CSS ولماذا يختلف عن CSS التقليدي وBEM: كلاسات صغيرة أحادية الغرض تُركَّب مباشرة على العنصر بدل اختراع أسماء كلاسات وكتابة قواعد منفصلة.",
          ],
          en: [
            "What Tailwind CSS is and how it differs from traditional CSS and BEM: small single-purpose classes composed directly on the element instead of inventing class names and writing separate rules.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<div class="rounded-xl bg-sky-600 p-6 text-white">\n  <h2 class="text-2xl font-bold">أهلًا بك في Tailwind</h2>\n  <p class="mt-2 text-sky-100">كل كلاس هنا يفعل شيئًا واحدًا صغيرًا.</p>\n</div>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) div حاوية البطاقة، وكلاساتها: rounded-xl زوايا دائرية كبيرة، bg-sky-600 خلفية زرقاء سماوية داكنة، p-6 حشوة داخلية من كل الجهات، text-white نص أبيض يرثه الأبناء. (2) h2 عنوان بحجم text-2xl ووزن عريض font-bold. (3) p فقرة بهامش علوي mt-2 ولون أفتح text-sky-100. (4) إغلاق الحاوية. غيّر bg-sky-600 إلى bg-emerald-600 ولاحظ أن البطاقة كلها تتحول للأخضر فورًا.",
            en: "Line by line: (1) the div is the card container: rounded-xl large rounded corners, bg-sky-600 dark sky-blue background, p-6 padding on all sides, text-white white text inherited by children. (2) h2 heading at text-2xl size, bold weight. (3) p paragraph with mt-2 top margin and lighter text-sky-100 color. (4) close the container. Change bg-sky-600 to bg-emerald-600 and watch the whole card turn green instantly.",
          },
          expectedOutput:
            "بطاقة زرقاء بزوايا دائرية وحشوة واسعة، عنوان أبيض عريض كبير، وفقرة بلون سماوي فاتح تحتها بمسافة صغيرة",
        },
      },
      {
        title: {
          ar: "من أين جاءت المشكلة؟ تسمية الأشياء",
          en: "Where the problem came from: naming things",
        },
        paragraphs: {
          ar: [
            'في CSS التقليدي تكتب HTML بكلاس دلالي مثل class="card" ثم تذهب لملف آخر وتكتب قاعدة .card { ... }. مع نمو المشروع تتكاثر الأسماء: card, card--featured, sidebar-card, card-v2، ويصبح حذف أي قاعدة مغامرة لأنك لا تعرف أين تُستخدم. منهجية BEM (Block Element Modifier) نظّمت التسمية بصيغة block__element--modifier فقلّت الفوضى، لكنك ما زلت تخترع اسمًا لكل عنصر وتقفز بين ملفين، وكل تصميم جديد يضيف CSS جديدًا لا يُحذف أبدًا تقريبًا.',
            "Tailwind يقلب المعادلة: بدل تسمية العنصر ثم وصفه، تصفه مباشرة بكلاسات جاهزة أحادية الغرض (utility classes): p-6 تعني padding، وbg-sky-600 تعني لون خلفية، وfont-bold تعني وزن الخط. الكلاسات نفسها تُعاد في كل المشروع، فحجم ملف CSS يتوقف عن النمو بعد حد معين مهما كبرت الواجهات، وحذف عنصر من HTML يحذف تنسيقه معه تلقائيًا فلا يبقى CSS ميت.",
            "المقابل الذي تدفعه: HTML أطول بصريًا وسلسلة كلاسات طويلة. هذا مقصود ومقبول في فرق المنتجات لأن إعادة الاستخدام الحقيقية تنتقل من مستوى الكلاس إلى مستوى المكوّن (component) في React/Vue أو قالب HTML، وهو ما ندرسه في درس استخراج المكونات. وTailwind ليس بديلًا عن فهم CSS: كل كلاس هو خاصية CSS تعرفها، ومن لا يعرف flexbox لن ينفعه flex.",
          ],
          en: [
            'In traditional CSS you write semantic HTML like class="card", then go to another file and write a .card { ... } rule. As the project grows, names multiply — card, card--featured, sidebar-card, card-v2 — and deleting any rule becomes a gamble because you cannot tell where it is used. BEM (Block Element Modifier) disciplined naming as block__element--modifier, reducing chaos, but you still invent a name per element, jump between two files, and every new design adds CSS that is almost never deleted.',
            "Tailwind inverts this: instead of naming the element then describing it, you describe it directly with ready-made single-purpose utility classes: p-6 is padding, bg-sky-600 a background color, font-bold a font weight. The same classes recur across the whole project, so the CSS file stops growing past a point no matter how large the UI gets, and deleting an element from HTML deletes its styling with it — no dead CSS.",
            "The price: visually longer HTML with long class strings. Product teams accept this because real reuse moves from the class level to the component level in React/Vue or HTML templates, covered in the component-extraction lesson. Tailwind is not a substitute for knowing CSS: every class is a CSS property you already know, and flex will not help someone who does not understand flexbox.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<!-- CSS تقليدي: اسم + قاعدة في ملف آخر -->\n<div class="profile-card">...</div>\n\n<!-- BEM: اسم منظم لكنه ما زال اسمًا تخترعه -->\n<div class="profile-card profile-card--featured">...</div>\n\n<!-- Tailwind: وصف مباشر بلا أسماء -->\n<div class="rounded-2xl border bg-white p-6 shadow-sm">...</div>',
          explanation: {
            ar: "الأسطر الثلاثة تصنع البطاقة نفسها تقريبًا بثلاث فلسفات: الأولى تنقل التنسيق لملف CSS، والثانية تنظّم الاسم، والثالثة تصف الشكل مباشرة: rounded-2xl زوايا أكبر، border حدّ رفيع، bg-white خلفية بيضاء، p-6 حشوة، shadow-sm ظل خفيف.",
            en: "The three lines build roughly the same card with three philosophies: the first moves styling to a CSS file, the second disciplines the name, the third describes the look directly: rounded-2xl larger corners, border thin outline, bg-white white background, p-6 padding, shadow-sm subtle shadow.",
          },
          expectedOutput:
            "ثلاث بطاقات متشابهة الشكل؛ الفرق في مكان كتابة التنسيق لا في النتيجة البصرية",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي منهج تنسيق تختار؟",
          en: "Decision table: which styling approach?",
        },
        headers: {
          ar: ["الموقف", "الاختيار", "السبب"],
          en: ["Situation", "Choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "فريق منتج يبني واجهات كثيرة بسرعة بمكونات React/Vue",
              "Tailwind",
              "كلاسات موحدة وCSS لا ينمو مع كل شاشة",
            ],
            cellsEn: [
              "Product team shipping many screens fast with React/Vue components",
              "Tailwind",
              "Unified classes; CSS stops growing per screen",
            ],
          },
          {
            cellsAr: [
              "موقع محتوى بسيط بصفحات قليلة وتصميم فريد جدًا",
              "CSS تقليدي أو BEM",
              "لا مكسب من نظام كلاسات لصفحتين",
            ],
            cellsEn: [
              "Small content site, few pages, very bespoke design",
              "Traditional CSS or BEM",
              "No gain from a class system for two pages",
            ],
          },
          {
            cellsAr: [
              "مكتبة مكونات تُوزَّع لفرق لا تستخدم Tailwind",
              "CSS عادي بمتغيرات",
              "لا تفرض أداة بناء على المستهلكين",
            ],
            cellsEn: [
              "Component library shipped to teams not using Tailwind",
              "Plain CSS with variables",
              "Do not force a build tool on consumers",
            ],
          },
          {
            cellsAr: [
              "نظام تصميم صارم بهوية بصرية موحدة",
              "Tailwind مع theme مخصص",
              "المقاييس المقيدة تمنع القيم العشوائية",
            ],
            cellsEn: [
              "Strict design system with one visual identity",
              "Tailwind with a custom theme",
              "Constrained scales prevent arbitrary values",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع 1",
          en: "Common mistake 1",
        },
        body: {
          ar: "اعتبار Tailwind بديلًا عن تعلم CSS: من لا يعرف نموذج الصندوق وflexbox وgrid سيحفظ كلاسات بلا فهم وسيعجز عند أول تخطيط معقد. أكمل كورس CSS أولًا أو بالتوازي.",
          en: "Treating Tailwind as a substitute for learning CSS: without the box model, flexbox, and grid you memorize classes blindly and stall at the first complex layout. Finish the CSS course first or in parallel.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "نسخ سلاسل كلاسات طويلة وتكرارها في عشرين مكانًا بدل استخراج مكوّن: التكرار في HTML هو المشكلة نفسها التي هربت منها في CSS لكن معكوسة.",
          en: "Copying long class strings into twenty places instead of extracting a component: duplication in HTML is the same problem you fled in CSS, inverted.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "استخدام قيم عشوائية مثل p-[13px] وtext-[#3a7bd5] في كل مكان: تهدم فكرة المقياس الموحد وتعيد فوضى القيم التي جاء Tailwind لمنعها. القيم العشوائية للاستثناء النادر فقط.",
          en: "Using arbitrary values like p-[13px] and text-[#3a7bd5] everywhere: it destroys the unified scale and recreates the value chaos Tailwind exists to prevent. Arbitrary values are for rare exceptions only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "حوّل بطاقة CSS تقليدية",
          en: "Convert a traditional CSS card",
        },
        prompt: {
          ar: "أعد بناء بطاقة بكلاس .card وقاعدة CSS (حشوة 24px، خلفية بيضاء، زوايا 16px، ظل خفيف) باستخدام كلاسات Tailwind فقط.",
          en: "Rebuild a .card card (24px padding, white background, 16px radius, subtle shadow) using Tailwind classes only.",
        },
        requirements: {
          ar: ["لا قاعدة CSS مكتوبة يدويًا", "مطابقة بصرية تقريبية"],
          en: ["No hand-written CSS rule", "Close visual match"],
        },
        hint: {
          ar: "24px هي p-6 لأن وحدة المقياس 0.25rem = 4px.",
          en: "24px is p-6 because one scale unit is 0.25rem = 4px.",
        },
        solution: {
          language: "html",
          code: '<div class="rounded-2xl bg-white p-6 shadow-sm">\n  <h3 class="font-bold">عنوان البطاقة</h3>\n  <p class="mt-1 text-slate-600">نص البطاقة هنا.</p>\n</div>',
          explanation: {
            ar: "rounded-2xl = 16px، p-6 = 24px، shadow-sm ظل خفيف، وmt-1 مسافة 4px بين العنوان والنص.",
            en: "rounded-2xl = 16px, p-6 = 24px, shadow-sm subtle shadow, mt-1 = 4px gap.",
          },
        },
      },
      {
        title: {
          ar: "فكّك سلسلة كلاسات",
          en: "Decompose a class string",
        },
        prompt: {
          ar: "اكتب بجانب كل كلاس خاصية CSS التي يولّدها: flex items-center gap-3 rounded-full bg-emerald-100 px-4 py-1 text-sm font-medium text-emerald-800",
          en: "Write the CSS property each class generates: flex items-center gap-3 rounded-full bg-emerald-100 px-4 py-1 text-sm font-medium text-emerald-800",
        },
        requirements: {
          ar: ["ثماني خصائص صحيحة"],
          en: ["Eight correct properties"],
        },
        hint: {
          ar: "px حشوة أفقية وpy عمودية.",
          en: "px is horizontal padding, py vertical.",
        },
        solution: {
          language: "html",
          code: '<span class="flex items-center gap-3 rounded-full bg-emerald-100 px-4 py-1 text-sm font-medium text-emerald-800">نشط الآن</span>',
          explanation: {
            ar: "flex: display:flex، items-center: align-items:center، gap-3: gap:0.75rem، rounded-full: border-radius كامل، bg-emerald-100 خلفية خضراء فاتحة، px-4/py-1 حشوة أفقية/عمودية، text-sm حجم 14px، font-medium وزن 500، text-emerald-800 لون نص أخضر داكن. النتيجة شارة خضراء كبسولية.",
            en: "flex: display:flex, items-center: align-items:center, gap-3: gap:0.75rem, rounded-full: full radius, bg-emerald-100 light green background, px-4/py-1 horizontal/vertical padding, text-sm 14px, font-medium weight 500, text-emerald-800 dark green text. Result: a green pill badge.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Tailwind وصف مباشر بكلاسات أحادية الغرض بدل أسماء تخترعها وقواعد منفصلة.",
      "CSS الناتج يتوقف عن النمو لأن الكلاسات نفسها تتكرر، وحذف العنصر يحذف تنسيقه.",
      "إعادة الاستخدام الحقيقية في مستوى المكوّن لا الكلاس.",
    ],
    takeawaysEn: [
      "Tailwind is direct description with single-purpose classes instead of invented names and separate rules.",
      "Output CSS stops growing because classes recur, and deleting an element deletes its styling.",
      "Real reuse lives at the component level, not the class level.",
    ],
    glossary: [
      {
        term: "Utility-first",
        termAr: "الأدوات أولًا",
        definition: {
          ar: "منهج تنسيق بكلاسات صغيرة أحادية الغرض تُركَّب على العنصر مباشرة.",
          en: "Styling with small single-purpose classes composed directly on the element.",
        },
      },
      {
        term: "BEM",
        termAr: "منهجية BEM",
        definition: {
          ar: "اتفاقية تسمية كلاسات بصيغة block__element--modifier لتنظيم CSS التقليدي.",
          en: "A class-naming convention block__element--modifier for organizing traditional CSS.",
        },
      },
      {
        term: "Dead CSS",
        termAr: "CSS ميت",
        definition: {
          ar: "قواعد تنسيق بقيت في الملف بعد حذف العناصر التي كانت تستخدمها.",
          en: "Style rules left in the file after their elements were deleted.",
        },
      },
      {
        term: "Design token",
        termAr: "رمز تصميم",
        definition: {
          ar: "قيمة تصميم مسماة (لون، مسافة) تُستخدم باتساق بدل أرقام عشوائية.",
          en: "A named design value (color, spacing) used consistently instead of random numbers.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<div class="rounded-xl bg-sky-600 p-6 text-white">\n  <h2 class="text-2xl font-bold">أهلًا بك في Tailwind</h2>\n  <p class="mt-2 text-sky-100">كل كلاس هنا يفعل شيئًا واحدًا صغيرًا.</p>\n</div>',
    quiz: [
      {
        questionAr:
          "زرّ يظهر في 30 شاشة وتريد تغيير لونه من مكان واحد. ما الحل الصحيح في Tailwind؟",
        questionEn:
          "A button appears on 30 screens and you want to recolor it from one place. The Tailwind-correct fix?",
        optionsAr: [
          "استخراجه مكوّنًا واحدًا (React/Vue/قالب) وتعديله هناك",
          "البحث والاستبدال في كل الملفات",
          "إضافة !important لكل كلاس",
          "إنشاء كلاس .btn-primary بـ@apply فورًا",
        ],
        optionsEn: [
          "Extract one component (React/Vue/template) and edit it there",
          "Find-and-replace across all files",
          "Add !important to every class",
          "Immediately create a .btn-primary class with @apply",
        ],
        answer: 0,
        explanationAr:
          "إعادة الاستخدام في Tailwind على مستوى المكوّن؛ البحث والاستبدال هش، و@apply ملاذ أخير لا أول.",
        explanationEn:
          "Reuse in Tailwind is at component level; find-and-replace is fragile and @apply is a last resort, not first.",
      },
      {
        questionAr:
          "لماذا يتوقف حجم CSS الناتج عن النمو في مشروع Tailwind كبير؟",
        questionEn:
          "Why does output CSS stop growing in a large Tailwind project?",
        optionsAr: [
          "لأن Tailwind يضغط الملف تلقائيًا بنسبة 90%",
          "لأن الكلاسات نفسها تتكرر فلا تُولَّد قواعد جديدة لكل شاشة",
          "لأن المتصفح يتجاهل الكلاسات المكررة",
          "لأن CSS يُحمَّل من CDN خارجي",
        ],
        optionsEn: [
          "Because Tailwind auto-compresses the file by 90%",
          "Because the same classes recur, so no new rules are generated per screen",
          "Because browsers ignore repeated classes",
          "Because CSS loads from an external CDN",
        ],
        answer: 1,
        explanationAr:
          "القاعدة تُولَّد مرة واحدة لكل كلاس مستخدم مهما تكرر في HTML.",
        explanationEn:
          "A rule is generated once per used class no matter how often it repeats in HTML.",
      },
      {
        questionAr: "أي وصف أدق لعلاقة Tailwind بـCSS؟",
        questionEn: "Which best describes Tailwind's relationship to CSS?",
        optionsAr: [
          "لغة جديدة تحل محل CSS في المتصفح",
          "مكتبة JavaScript ترسم الأنماط وقت التشغيل",
          "كل كلاس يقابل خاصية CSS حقيقية؛ Tailwind طبقة تسمية ونظام فوق CSS",
          "بديل عن HTML لبناء البنية",
        ],
        optionsEn: [
          "A new language replacing CSS in the browser",
          "A JavaScript library painting styles at runtime",
          "Every class maps to a real CSS property; Tailwind is a naming system over CSS",
          "A replacement for HTML structure",
        ],
        answer: 2,
        explanationAr:
          "الناتج النهائي CSS عادي يفهمه أي متصفح؛ لا runtime في الإنتاج.",
        explanationEn:
          "The output is plain CSS any browser understands; no production runtime.",
      },
      {
        questionAr: "متى يكون BEM أو CSS التقليدي خيارًا أفضل من Tailwind؟",
        questionEn: "When is BEM or traditional CSS better than Tailwind?",
        optionsAr: [
          "عندما يكون الفريق كبيرًا",
          "عندما تحتاج تجاوبًا مع الشاشات",
          "عندما تستخدم React",
          "مكتبة مكونات تُوزَّع لفرق لا تستخدم Tailwind ولا تريد فرض أداة بناء عليها",
        ],
        optionsEn: [
          "When the team is large",
          "When you need responsive design",
          "When you use React",
          "A component library shipped to teams not using Tailwind, where you must not force a build tool",
        ],
        answer: 3,
        explanationAr:
          "فرض أداة بناء على مستهلكي مكتبة عبء عليهم؛ CSS العادي بمتغيرات أنسب هناك.",
        explanationEn:
          "Forcing a build tool on library consumers burdens them; plain CSS with variables fits there.",
      },
    ],
  },
  {
    slug: "setup-vite-nextjs-v4",
    titleAr:
      "الإعداد الحديث: Tailwind v4 مع Vite وNext.js (Setup with Vite and Next.js)",
    titleEn: "Setup with Vite and Next.js",
    summaryAr:
      "تثبيت Tailwind CSS v4 بالطريقة الحالية: إضافة Vite أو PostCSS، سطر @import واحد، ولا ملف إعدادات JavaScript — مع التمييز عن إعداد v3 القديم الذي يملأ الشروحات.",
    summaryEn:
      "Installing Tailwind CSS v4 the current way: the Vite or PostCSS plugin, one @import line, and no JavaScript config file — distinguished from the old v3 setup filling tutorials.",
    duration: "80 دقيقة",
    source: "https://tailwindcss.com/docs/installation/using-vite",
    prerequisitesAr: ["مشروع Vite أو Next.js يعمل، ومعرفة أساسية بـnpm."],
    prerequisitesEn: [
      "A working Vite or Next.js project and basic npm knowledge.",
    ],
    objectivesAr: [
      "تثبيت Tailwind v4 في مشروع Vite بإضافة @tailwindcss/vite",
      "تثبيته في Next.js عبر @tailwindcss/postcss",
      'شرح سطر @import "tailwindcss" وماذا يولّد',
      "التمييز بين إعداد v4 وإعداد v3 القديم (tailwind.config.js و@tailwind directives)",
      "تشخيص لماذا لا تعمل الكلاسات: قائمة فحص من خمس خطوات",
    ],
    objectivesEn: [
      "Install Tailwind v4 in a Vite project with @tailwindcss/vite",
      "Install it in Next.js via @tailwindcss/postcss",
      'Explain the @import "tailwindcss" line and what it generates',
      "Distinguish v4 setup from old v3 setup (tailwind.config.js and @tailwind directives)",
      "Diagnose why classes do not work: a five-step checklist",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "تثبيت Tailwind CSS v4 بالطريقة الحالية: إضافة Vite أو PostCSS، سطر @import واحد، ولا ملف إعدادات JavaScript — مع التمييز عن إعداد v3 القديم الذي يملأ الشروحات.",
          ],
          en: [
            "Installing Tailwind CSS v4 the current way: the Vite or PostCSS plugin, one @import line, and no JavaScript config file — distinguished from the old v3 setup filling tutorials.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<h1 class="text-4xl font-black text-sky-700">Tailwind يعمل!</h1>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) سطر Play CDN الرسمي لإصدار v4: يحمّل مترجم Tailwind داخل المتصفح فيقرأ كلاسات الصفحة ويولّد CSS فورًا — للتجربة والتعلم فقط لا للإنتاج. (2) عنوان بكلاسات: text-4xl حجم كبير، font-black أثقل وزن، text-sky-700 أزرق. افتح هذا في ملف HTML واحد وسترى النتيجة دون أي تثبيت؛ هذا أول نجاحك قبل إعداد المشروع الحقيقي.",
            en: "Line by line: (1) the official v4 Play CDN line: loads the Tailwind compiler into the browser, which reads the page's classes and generates CSS instantly — for experiments and learning only, not production. (2) a heading with text-4xl large size, font-black heaviest weight, text-sky-700 blue. Open this in one HTML file and see the result with zero installation; your first success before real project setup.",
          },
          expectedOutput:
            "عنوان كبير جدًا بوزن أسود ثقيل ولون أزرق سماوي على خلفية بيضاء",
        },
      },
      {
        title: {
          ar: "الإعداد الحقيقي في v4: CSS أولًا لا JavaScript",
          en: "Real v4 setup: CSS-first, not JavaScript",
        },
        paragraphs: {
          ar: [
            'الإصدار الحالي هو Tailwind CSS v4 (سلسلة 4.x؛ منصتنا نفسها تستخدم 4.3.5). تغيّر الإعداد جذريًا عن v3: لا ملف tailwind.config.js، ولا مصفوفة content تخبره أين يبحث، ولا ثلاث توجيهات @tailwind base/components/utilities. في v4 التخصيص داخل CSS نفسه عبر @theme، واكتشاف ملفات المصدر تلقائي، والدخول سطر واحد: @import "tailwindcss"; في ملف CSS الرئيسي.',
            "مع Vite (React/Vue/Svelte): ثبّت tailwindcss و@tailwindcss/vite، أضف إضافة tailwindcss() في vite.config، وضع سطر الاستيراد في CSS. مع Next.js: ثبّت tailwindcss و@tailwindcss/postcss وpostcss، أنشئ postcss.config.mjs بالإِضافة، وضع الاستيراد في app/globals.css. بلا bundler: حزمة @tailwindcss/cli تولّد ملف CSS من سطر الأوامر، مناسبة لـDjango وPHP والمواقع الثابتة.",
            "تحذير الشروحات القديمة: أي شرح يطلب npx tailwindcss init أو autoprefixer أو cdn.tailwindcss.com فهو شرح v3؛ اتباعه مع v4 المثبت يفشل بصمت محيّر. وPlay CDN (@tailwindcss/browser) يشحن المترجم كله لكل زائر ويؤخر الرسم الأول، فهو للنماذج الأولية فقط. v4 يستهدف متصفحات حديثة (Chrome 111+ وSafari 16.4+ وFirefox 128+) لاعتماده على cascade layers وcolor-mix؛ من يحتاج متصفحات أقدم يبقى على v3.",
          ],
          en: [
            'The current release is Tailwind CSS v4 (the 4.x line; this platform itself runs 4.3.5). Setup changed radically from v3: no tailwind.config.js, no content array telling it where to scan, no three @tailwind base/components/utilities directives. In v4 customization lives in CSS itself via @theme, source detection is automatic, and the entry is one line: @import "tailwindcss"; in your main CSS file.',
            "With Vite (React/Vue/Svelte): install tailwindcss and @tailwindcss/vite, add the tailwindcss() plugin in vite.config, and put the import line in CSS. With Next.js: install tailwindcss, @tailwindcss/postcss, and postcss, create postcss.config.mjs with the plugin, and put the import in app/globals.css. Without a bundler: the @tailwindcss/cli package generates a CSS file from the command line, fitting Django, PHP, and static sites.",
            "Old-tutorial warning: any guide asking for npx tailwindcss init, autoprefixer, or cdn.tailwindcss.com is a v3 guide; following it with v4 installed fails confusingly. The Play CDN (@tailwindcss/browser) ships the whole compiler to every visitor and delays first paint, so it is for prototypes only. v4 targets modern browsers (Chrome 111+, Safari 16.4+, Firefox 128+) relying on cascade layers and color-mix; older-browser needs stay on v3.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '// Vite: vite.config.ts\nimport tailwindcss from "@tailwindcss/vite";\nexport default { plugins: [tailwindcss()] };\n\n/* src/index.css — كل الإعداد هنا */\n@import "tailwindcss";\n\n@theme {\n  --color-brand: #0f766e;\n  --font-sans: "IBM Plex Sans Arabic", sans-serif;\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-3) استيراد إضافة Vite وتسجيلها في plugins بجانب إضافة إطار العمل إن وجدت. (5-6) سطر الاستيراد يجلب طبقات theme وbase وcomponents وutilities ويولّد قواعد الكلاسات المستخدمة فقط. (8-11) كتلة @theme تعرّف رموزًا مخصصة: --color-brand يخلق كلاسات bg-brand وtext-brand تلقائيًا، و--font-sans يبدّل خط font-sans الافتراضي لخط عربي. لا ملف JavaScript للإعداد إطلاقًا.",
            en: "Line by line: (1-3) import the Vite plugin and register it in plugins beside your framework plugin if any. (5-6) the import line brings in theme, base, components, and utilities layers and generates rules only for used classes. (8-11) the @theme block defines custom tokens: --color-brand automatically creates bg-brand and text-brand classes, and --font-sans swaps the default font-sans to an Arabic font. No JavaScript config file at all.",
          },
          expectedOutput:
            "مشروع Vite يبني CSS فيه كلاسات bg-brand وfont-sans بالخط العربي دون أي ملف إعدادات",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي طريقة تثبيت؟",
          en: "Decision table: which installation?",
        },
        headers: {
          ar: ["مشروعك", "الحزمة", "ملاحظة"],
          en: ["Your project", "Package", "Note"],
        },
        rows: [
          {
            cellsAr: [
              "Vite (React/Vue/Svelte/Astro)",
              "@tailwindcss/vite",
              "الأسرع والأبسط؛ إضافة واحدة",
            ],
            cellsEn: [
              "Vite (React/Vue/Svelte/Astro)",
              "@tailwindcss/vite",
              "Fastest and simplest; one plugin",
            ],
          },
          {
            cellsAr: [
              "Next.js أو أي PostCSS",
              "@tailwindcss/postcss",
              "postcss.config.mjs + globals.css",
            ],
            cellsEn: [
              "Next.js or any PostCSS pipeline",
              "@tailwindcss/postcss",
              "postcss.config.mjs + globals.css",
            ],
          },
          {
            cellsAr: [
              "Django/PHP/موقع ثابت بلا bundler",
              "@tailwindcss/cli",
              "يولّد ملف CSS ترابطه يدويًا",
            ],
            cellsEn: [
              "Django/PHP/static site, no bundler",
              "@tailwindcss/cli",
              "Generates a CSS file you link manually",
            ],
          },
          {
            cellsAr: [
              "تجربة سريعة في ملف واحد",
              "@tailwindcss/browser (Play CDN)",
              "تطوير فقط؛ ممنوع في الإنتاج",
            ],
            cellsEn: [
              "Quick experiment in one file",
              "@tailwindcss/browser (Play CDN)",
              "Development only; never production",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع 1",
          en: "Common mistake 1",
        },
        body: {
          ar: "اتباع شرح v3 مع v4 مثبت: إنشاء tailwind.config.js وكتابة @tailwind base ثم التعجب أن لا شيء يعمل. تحقق من إصدار الحزمة في package.json أولًا.",
          en: "Following a v3 guide with v4 installed: creating tailwind.config.js and @tailwind base, then wondering why nothing works. Check the package version in package.json first.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "نسيان استيراد ملف CSS في نقطة دخول التطبيق (main.tsx أو layout) فيبدو Tailwind ميتًا رغم صحة كل شيء آخر.",
          en: "Forgetting to import the CSS file in the app entry (main.tsx or layout), making Tailwind look dead despite everything else being right.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "شحن Play CDN للإنتاج: كل زائر ينزّل المترجم ويعيد توليد CSS في متصفحه، بطء ووميض بلا تنسيق. الإنتاج دائمًا بناء مسبق.",
          en: "Shipping the Play CDN to production: every visitor downloads the compiler and regenerates CSS in-browser — slow with unstyled flash. Production is always a pre-build.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن وخصوصية: ملف CSS من شبكة توصيل خارجية ثقة كاملة بغيرك",
          "en": "Security and privacy: a CSS file from an external CDN is full trust in someone else"
        },
        "body": {
          "ar": "تحميل إطار التنسيق من شبكة توصيل محتوى خارجية يعني أن موقعك يعتمد على سلامة خادم لا تتحكم به، وأن كل زائر يكشف عنوانه لذلك الطرف. للإنتاج فضّل بناء Tailwind داخل مشروعك وتقديمه من نطاقك، وإن اضطررت لمصدر خارجي فاستخدم بصمة سلامة (SRI) تتحقق أن الملف لم يُبدّل. سرعة التجربة شيء وثقة الإنتاج شيء آخر.",
          "en": "Loading the styling framework from an external content delivery network means your site depends on a server you do not control, and every visitor reveals their address to that party. For production, build Tailwind inside your project and serve it from your domain; if forced to an external source, use a subresource integrity hash verifying the file was not swapped. Experiment speed is one thing, production trust another."
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "أعدّ مشروع Vite من الصفر",
          en: "Set up a Vite project from scratch",
        },
        prompt: {
          ar: "أنشئ مشروع Vite، ثبّت Tailwind v4، واعرض بطاقة بكلاسات. وثّق الأوامر الثلاثة التي نفذتها.",
          en: "Create a Vite project, install Tailwind v4, and render a card with classes. Document the three commands you ran.",
        },
        requirements: {
          ar: [
            "لا tailwind.config.js في المشروع",
            "البطاقة منسقة فعلًا في المتصفح",
          ],
          en: [
            "No tailwind.config.js in the project",
            "Card actually styled in the browser",
          ],
        },
        hint: {
          ar: "npm install tailwindcss @tailwindcss/vite ثم إضافة و@impor​t.",
          en: "npm install tailwindcss @tailwindcss/vite, then the plugin and the import.",
        },
        solution: {
          language: "html",
          code: 'npm install tailwindcss @tailwindcss/vite\n// vite.config: plugins: [tailwindcss()]\n/* index.css */ @import "tailwindcss";',
          explanation: {
            ar: "ثلاث خطوات فقط: تثبيت حزمتين، تسجيل الإضافة، سطر الاستيراد. أي خطوة رابعة من شرح قديم زائدة.",
            en: "Three steps only: install two packages, register the plugin, one import line. Any fourth step from an old guide is excess.",
          },
        },
      },
      {
        title: {
          ar: "شخّص مشروعًا لا يعمل",
          en: "Diagnose a broken project",
        },
        prompt: {
          ar: "مشروع Next.js فيه tailwind.config.js وتوجيهات @tailwind والحزمة المثبتة 4.x والكلاسات لا تعمل. اكتب خطة الإصلاح بترتيبها.",
          en: "A Next.js project has tailwind.config.js, @tailwind directives, installed version 4.x, and classes do nothing. Write the fix plan in order.",
        },
        requirements: {
          ar: ["حذف بقايا v3", "إضافة PostCSS والاستيراد"],
          en: ["Remove v3 leftovers", "Add PostCSS and the import"],
        },
        hint: {
          ar: "ابدأ من package.json: الإصدار يقرر الطريقة.",
          en: "Start from package.json: the version decides the method.",
        },
        solution: {
          language: "html",
          code: 'npm install tailwindcss @tailwindcss/postcss postcss\n// postcss.config.mjs: { plugins: { "@tailwindcss/postcss": {} } }\n/* app/globals.css */ @import "tailwindcss";',
          explanation: {
            ar: "احذف tailwind.config.js والتوجيهات الثلاث، ثبّت إضافة PostCSS، سجّلها، واستبدل التوجيهات بسطر الاستيراد، ثم أعد تشغيل خادم التطوير.",
            en: "Delete tailwind.config.js and the three directives, install the PostCSS plugin, register it, replace directives with the import line, restart the dev server.",
          },
        },
      },
    ],
    takeawaysAr: [
      "v4 إعداد داخل CSS: @import واحد و@theme للتخصيص، بلا ملف JavaScript.",
      "Vite يستخدم @tailwindcss/vite وNext.js يستخدم @tailwindcss/postcss.",
      "Play CDN للتجربة فقط، والإنتاج بناء مسبق دائمًا.",
    ],
    takeawaysEn: [
      "v4 is CSS-first: one @import and @theme for customization, no JavaScript file.",
      "Vite uses @tailwindcss/vite; Next.js uses @tailwindcss/postcss.",
      "Play CDN is for experiments; production is always pre-built.",
    ],
    glossary: [
      {
        term: "Preflight",
        termAr: "إعادة ضبط الأساس",
        definition: {
          ar: "طبقة base في Tailwind تعيد ضبط أنماط المتصفح الافتراضية لتبدأ من صفر متسق.",
          en: "Tailwind's base layer resetting browser defaults so you start from a consistent zero.",
        },
      },
      {
        term: "@theme",
        termAr: "كتلة السمة",
        definition: {
          ar: "مكان تعريف رموز التصميم في v4 داخل CSS لتوليد كلاسات منها.",
          en: "Where v4 design tokens are defined in CSS to generate classes from them.",
        },
      },
      {
        term: "PostCSS",
        termAr: "بوست CSS",
        definition: {
          ar: "أداة معالجة CSS بإضافات؛ طريقة دمج Tailwind مع Next.js.",
          en: "A CSS processing tool with plugins; how Tailwind integrates with Next.js.",
        },
      },
      {
        term: "Play CDN",
        termAr: "شبكة التجربة",
        definition: {
          ar: "نسخة متصفح من مترجم Tailwind للنماذج الأولية فقط.",
          en: "Browser build of the Tailwind compiler for prototypes only.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<h1 class="text-4xl font-black text-sky-700">Tailwind يعمل!</h1>',
    quiz: [
      {
        questionAr:
          "شرح يطلب منك npx tailwindcss init وإنشاء tailwind.config.js. ماذا تستنتج؟",
        questionEn:
          "A guide asks you to run npx tailwindcss init and create tailwind.config.js. Conclusion?",
        optionsAr: [
          "خطوة اختيارية في v4",
          "شرح لإصدار v3؛ لا تتبعه إن كانت حزمتك v4",
          "مطلوب فقط مع Next.js",
          "أمر قديم لكنه ما زال يعمل في v4",
        ],
        optionsEn: [
          "An optional v4 step",
          "It is a v3 guide; do not follow it if your package is v4",
          "Required only with Next.js",
          "An old command that still works in v4",
        ],
        answer: 1,
        explanationAr: "v4 ألغى ملف الإعدادات وأمر init؛ الإعداد في CSS.",
        explanationEn:
          "v4 removed the config file and init command; setup lives in CSS.",
      },
      {
        questionAr: "أين تعرّف لون علامتك التجارية في v4 ليصبح bg-brand متاحًا؟",
        questionEn:
          "Where do you define your brand color in v4 so bg-brand exists?",
        optionsAr: [
          "ملف tailwind.config.js في theme.extend",
          "كلاس .bg-brand تكتبه يدويًا",
          "متغير --color-brand داخل كتلة @theme في CSS",
          "متغير بيئة في .env",
        ],
        optionsEn: [
          "tailwind.config.js under theme.extend",
          "A hand-written .bg-brand class",
          "A --color-brand variable inside an @theme block in CSS",
          "An environment variable in .env",
        ],
        answer: 2,
        explanationAr: "رموز @theme تولّد الكلاسات تلقائيًا من أسماء المتغيرات.",
        explanationEn:
          "@theme tokens auto-generate classes from variable names.",
      },
      {
        questionAr: "كلاساتك لا تعمل في مشروع Vite جديد. أول ما تتحقق منه؟",
        questionEn: "Classes do nothing in a fresh Vite project. First check?",
        optionsAr: [
          "أن المتصفح محدّث",
          "أن الكلاسات مكتوبة بأحرف كبيرة",
          "أنك أعدت تثبيت Node",
          'أن إضافة tailwindcss() مسجلة وأن CSS المستورد فيه @import "tailwindcss"',
        ],
        optionsEn: [
          "That the browser is updated",
          "That classes are uppercase",
          "That you reinstalled Node",
          'That the tailwindcss() plugin is registered and the imported CSS contains @import "tailwindcss"',
        ],
        answer: 3,
        explanationAr:
          "غياب الإضافة أو الاستيراد أشهر سببين؛ بعدهما استيراد CSS في نقطة الدخول.",
        explanationEn:
          "Missing plugin or import are the top causes; then CSS import in the entry.",
      },
      {
        questionAr: "لماذا يُمنع Play CDN في الإنتاج؟",
        questionEn: "Why is the Play CDN banned in production?",
        optionsAr: [
          "يشحن المترجم لكل زائر ويولّد CSS في المتصفح فيبطئ الرسم الأول",
          "لأنه مدفوع بعد حد معين",
          "لأنه لا يدعم الألوان",
          "لأنه يعمل في Chrome فقط",
        ],
        optionsEn: [
          "It ships the compiler to every visitor and generates CSS in-browser, slowing first paint",
          "It becomes paid after a limit",
          "It does not support colors",
          "It only works in Chrome",
        ],
        answer: 0,
        explanationAr:
          "الإنتاج يحتاج ملف CSS ثابتًا مبنيًا مسبقًا قابلًا للتخزين المؤقت.",
        explanationEn:
          "Production needs a static pre-built CSS file that can be cached.",
      },
    ],
  },
  {
    slug: "spacing-sizing-scale",
    titleAr:
      "المسافات والأحجام: مقياس موحد بدل أرقام عشوائية (Spacing and Sizing Scale)",
    titleEn: "Spacing and Sizing Scale",
    summaryAr:
      "حشوة وهوامش وفجوات وأحجام بمقياس 0.25rem: p وm وgap وspace وw وh وmax-w، وكيف تقرأ أي رقم وتحوله لبكسل فورًا.",
    summaryEn:
      "Padding, margins, gaps, and sizes on a 0.25rem scale: p, m, gap, space, w, h, and max-w, and how to read any number as pixels instantly.",
    duration: "70 دقيقة",
    source: "https://tailwindcss.com/docs/padding",
    prerequisitesAr: ["درس الإعداد، وفهم نموذج الصندوق في CSS."],
    prerequisitesEn: ["The setup lesson and the CSS box model."],
    objectivesAr: [
      "تحويل أي رقم مقياس إلى rem وبكسل ذهنيًا",
      "التمييز بين padding وmargin وgap واختيار الصحيح",
      "استخدام الاتجاهات: x/y وt/b/l/r والمنطقية s/e للعربية",
      "ضبط العرض والارتفاع والحدود القصوى للحاويات",
      "معرفة متى تستخدم قيمة عشوائية [] ومتى تمتنع",
    ],
    objectivesEn: [
      "Convert any scale number to rem and pixels mentally",
      "Distinguish padding, margin, and gap and choose correctly",
      "Use directions: x/y, t/b/l/r, and logical s/e for Arabic",
      "Control width, height, and container max-widths",
      "Know when to use an arbitrary [] value and when to abstain",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "حشوة وهوامش وفجوات وأحجام بمقياس 0.25rem: p وm وgap وspace وw وh وmax-w، وكيف تقرأ أي رقم وتحوله لبكسل فورًا.",
          ],
          en: [
            "Padding, margins, gaps, and sizes on a 0.25rem scale: p, m, gap, space, w, h, and max-w, and how to read any number as pixels instantly.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<div class="mx-auto max-w-md rounded-xl bg-white p-6 shadow">\n  <h3 class="text-lg font-bold">بطاقة متمركزة</h3>\n  <p class="mt-2 text-slate-600">حشوة واسعة وعرض محدود.</p>\n</div>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) mx-auto هوامش أفقية تلقائية تمركز البطاقة، max-w-md حد أقصى للعرض 28rem أي 448px، p-6 حشوة 24px من كل جهة. (2) عنوان بحجم 18px عريض. (3) فقرة بهامش علوي mt-2 أي 8px. القاعدة الذهبية: الرقم × 4 = بكسل تقريبًا لأن الوحدة 0.25rem والجذر الافتراضي 16px: p-6 تعني 6×4=24px.",
            en: "Line by line: (1) mx-auto automatic horizontal margins center the card, max-w-md caps width at 28rem = 448px, p-6 is 24px padding on all sides. (2) an 18px bold heading. (3) a paragraph with mt-2 = 8px top margin. Golden rule: number × 4 ≈ pixels, because the unit is 0.25rem and the root font is 16px: p-6 = 6×4 = 24px.",
          },
          expectedOutput:
            "بطاقة بيضاء متمركزة أفقيًا بعرض محدود وحشوة داخلية واسعة وظل خفيف",
        },
      },
      {
        title: {
          ar: "لماذا مقياس مقيد أصلًا؟",
          en: "Why a constrained scale at all?",
        },
        paragraphs: {
          ar: [
            "المقياس ليس أرقامًا متسلسلة كلها: 0، 0.5، 1، 1.5، 2، 2.5، 3، 3.5، 4، 5، 6، 7، 8، 9، 10، 11، 12، 14، 16، 20، 24... الفجوات تكبر كلما كبر الرقم لأن العين لا تميز 40px من 42px لكنها تميز 16 من 24. هذا التقييد هو جوهر نظام التصميم: قرارات أقل، اتساق تلقائي، ولا نقاشات حول 13px مقابل 14px في مراجعة الكود.",
            "اختر الأداة الصحيحة للمسافة: padding داخل العنصر ويلوَّن بخلفيته، margin خارج العنصر وشفاف، وgap بين أبناء flex/grid وهو الخيار الحديث الأفضل لأنه لا يترك هوامش زائدة عند الحواف ولا ينهار (margin collapsing). space-x/space-y أقدم وتضيف هوامش للأبناء؛ فضّل gap متى كان الأب flex أو grid.",
            "للعربية وRTL: الاتجاهات الفيزيائية ml/mr/pl/pr تكسر عند قلب الاتجاه. استخدم المنطقية ms/me (margin-inline-start/end) وps/pe وstart/end للتموضع، فتنقلب تلقائيًا مع dir=rtl دون كلاسات إضافية. والقيم العشوائية مثل w-[347px] موجودة للحالات الدقيقة النادرة (مقاس شعار من مصمم) لا عادة يومية.",
          ],
          en: [
            "The scale is not every integer: 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24... Gaps widen as numbers grow because the eye cannot tell 40px from 42px but easily tells 16 from 24. This constraint is the heart of a design system: fewer decisions, automatic consistency, and no code-review debates over 13px vs 14px.",
            "Pick the right spacing tool: padding is inside the element and painted with its background, margin is outside and transparent, and gap sits between flex/grid children — the modern best choice because it leaves no stray edge margins and never collapses. space-x/space-y are older and add margins to children; prefer gap whenever the parent is flex or grid.",
            "For Arabic and RTL: physical ml/mr/pl/pr break when direction flips. Use logical ms/me (margin-inline-start/end), ps/pe, and start/end positioning so they flip automatically with dir=rtl and no extra classes. Arbitrary values like w-[347px] exist for rare precise cases (a logo size from a designer), not as a daily habit.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<ul class="flex flex-col gap-3">\n  <li class="rounded-lg bg-slate-100 px-4 py-3">العنصر الأول</li>\n  <li class="rounded-lg bg-slate-100 px-4 py-3">العنصر الثاني</li>\n  <li class="rounded-lg bg-slate-100 px-4 py-3">العنصر الثالث</li>\n</ul>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) قائمة عمودية flex flex-col وفجوة gap-3 أي 12px بين كل عنصرين دون هوامش على الأبناء. (2-4) كل عنصر بحشوة أفقية px-4 أي 16px وعمودية py-3 أي 12px وزوايا rounded-lg. احذف عنصرًا ولاحظ أن الفجوات تبقى صحيحة تلقائيًا — هذا ما لا يفعله margin.",
            en: "Line by line: (1) a vertical flex flex-col list with gap-3 = 12px between items and no margins on children. (2-4) each item has px-4 = 16px horizontal and py-3 = 12px vertical padding with rounded-lg corners. Delete an item and gaps stay correct automatically — what margin cannot do.",
          },
          expectedOutput:
            "ثلاثة صفوف رمادية فاتحة متباعدة بفجوات متساوية 12px دون مسافة زائدة أعلى أو أسفل",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي مسافة تستخدم؟",
          en: "Decision table: which spacing?",
        },
        headers: {
          ar: ["الحاجة", "الأداة", "مثال"],
          en: ["Need", "Tool", "Example"],
        },
        rows: [
          {
            cellsAr: ["مسافة داخل بطاقة حول محتواها", "padding", "p-6"],
            cellsEn: [
              "Space inside a card around its content",
              "padding",
              "p-6",
            ],
          },
          {
            cellsAr: [
              "مسافة بين عناصر قائمة أو شبكة",
              "gap على الأب",
              "flex gap-4",
            ],
            cellsEn: [
              "Space between list or grid items",
              "gap on the parent",
              "flex gap-4",
            ],
          },
          {
            cellsAr: ["دفع عنصر بعيدًا عن جاره خارج حاوية", "margin", "mt-8"],
            cellsEn: [
              "Push an element away from a neighbor outside a container",
              "margin",
              "mt-8",
            ],
          },
          {
            cellsAr: [
              "تمركز حاوية بعرض محدود",
              "mx-auto + max-w-*",
              "mx-auto max-w-2xl",
            ],
            cellsEn: [
              "Center a width-capped container",
              "mx-auto + max-w-*",
              "mx-auto max-w-2xl",
            ],
          },
          {
            cellsAr: [
              "هامش يبدأ من جهة بداية النص عربيًا وإنجليزيًا",
              "ms-* المنطقي",
              "ms-4",
            ],
            cellsEn: [
              "Margin from text-start side in Arabic and English",
              "logical ms-*",
              "ms-4",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع 1",
          en: "Common mistake 1",
        },
        body: {
          ar: "استخدام margin على كل ابن بدل gap على الأب: هوامش زائدة عند الحواف وانهيار هوامش وترتيب هش عند الحذف والإضافة.",
          en: "Margins on every child instead of gap on the parent: stray edge margins, margin collapsing, and fragile order on add/remove.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "ml-4 وmr-4 في واجهة عربية: عند قلب الاتجاه تبقى الهوامش في الجهة الخاطئة. ms/me تنقلب مع dir تلقائيًا.",
          en: "ml-4 and mr-4 in an Arabic UI: when direction flips margins stay on the wrong side. ms/me flip with dir automatically.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "قيم عشوائية لكل مسافة p-[18px] mt-[7px]: تهدم الاتساق وتجعل مراجعة التصميم مستحيلة. قرّب لأقرب درجة مقياس.",
          en: "Arbitrary values for every spacing p-[18px] mt-[7px]: destroys consistency and makes design review impossible. Round to the nearest scale step.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ابنِ شريط تنقل بمسافات صحيحة",
          en: "Build a navbar with correct spacing",
        },
        prompt: {
          ar: "شعار يمينًا (بداية النص) وروابط بفجوات وحشوة أفقية للشريط كله، يعمل في RTL وLTR.",
          en: "Logo at text-start, links with gaps, horizontal padding for the bar, working in RTL and LTR.",
        },
        requirements: {
          ar: ["gap لا هوامش على الروابط", "لا ml/mr فيزيائية"],
          en: ["gap, no margins on links", "No physical ml/mr"],
        },
        hint: {
          ar: "justify-between يدفع الطرفين.",
          en: "justify-between pushes the two ends apart.",
        },
        solution: {
          language: "html",
          code: '<nav class="flex items-center justify-between px-6 py-4">\n  <span class="font-black">سند</span>\n  <div class="flex gap-6"><a href="#">الدروس</a><a href="#">المسارات</a></div>\n</nav>',
          explanation: {
            ar: "px-6/py-4 حشوة الشريط، gap-6 بين الروابط، وjustify-between يوزع الشعار والروابط على الطرفين فينقلب مع الاتجاه تلقائيًا.",
            en: "px-6/py-4 bar padding, gap-6 between links, justify-between spreads logo and links to the ends, flipping with direction automatically.",
          },
        },
      },
      {
        title: {
          ar: "حوّل قياسات مصمم إلى مقياس",
          en: "Convert designer measurements to the scale",
        },
        prompt: {
          ar: "مصمم أعطاك: حشوة بطاقة 20px، فجوة 12px، هامش عنوان سفلي 8px، عرض حاوية قصوى 672px. اكتب الكلاسات.",
          en: "A designer gave: card padding 20px, gap 12px, heading bottom margin 8px, container max-width 672px. Write the classes.",
        },
        requirements: {
          ar: ["أربع كلاسات صحيحة"],
          en: ["Four correct classes"],
        },
        hint: {
          ar: "اقسم على 4؛ و672px هي max-w-2xl (42rem).",
          en: "Divide by 4; 672px is max-w-2xl (42rem).",
        },
        solution: {
          language: "html",
          code: '<div class="mx-auto max-w-2xl p-5">\n  <h2 class="mb-2">العنوان</h2>\n  <div class="flex gap-3">...</div>\n</div>',
          explanation: {
            ar: "p-5=20px، gap-3=12px، mb-2=8px، max-w-2xl=672px.",
            en: "p-5=20px, gap-3=12px, mb-2=8px, max-w-2xl=672px.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الرقم × 4 = بكسل تقريبًا؛ المقياس مقيد عمدًا لاتساق تلقائي.",
      "gap على الأب أفضل من هوامش على الأبناء.",
      "ms/me وps/pe للعربية؛ ml/mr تكسر RTL.",
    ],
    takeawaysEn: [
      "Number × 4 ≈ pixels; the scale is deliberately constrained for automatic consistency.",
      "gap on the parent beats margins on children.",
      "ms/me and ps/pe for Arabic; ml/mr break RTL.",
    ],
    glossary: [
      {
        term: "Spacing scale",
        termAr: "مقياس المسافات",
        definition: {
          ar: "درجات مسافة مقيدة بمضاعفات 0.25rem بدل أي رقم.",
          en: "Constrained spacing steps in 0.25rem multiples instead of any number.",
        },
      },
      {
        term: "Logical properties",
        termAr: "الخصائص المنطقية",
        definition: {
          ar: "خصائص start/end تنقلب مع اتجاه النص بدل left/right الفيزيائية.",
          en: "start/end properties that flip with text direction instead of physical left/right.",
        },
      },
      {
        term: "Margin collapsing",
        termAr: "انهيار الهوامش",
        definition: {
          ar: "اندماج هامشين عموديين متجاورين في الأكبر منهما في CSS.",
          en: "Adjacent vertical margins merging into the larger one in CSS.",
        },
      },
      {
        term: "Arbitrary value",
        termAr: "قيمة عشوائية",
        definition: {
          ar: "قيمة حرة بين قوسين مربعين مثل w-[347px] خارج المقياس.",
          en: "A free value in square brackets like w-[347px] outside the scale.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<div class="mx-auto max-w-md rounded-xl bg-white p-6 shadow">\n  <h3 class="text-lg font-bold">بطاقة متمركزة</h3>\n  <p class="mt-2 text-slate-600">حشوة واسعة وعرض محدود.</p>\n</div>',
    quiz: [
      {
        questionAr: "كم بكسلًا تساوي p-8؟",
        questionEn: "How many pixels is p-8?",
        optionsAr: ["8px", "16px", "32px", "64px"],
        optionsEn: ["8px", "16px", "32px", "64px"],
        answer: 2,
        explanationAr: "8 × 4 = 32px لأن الوحدة 0.25rem.",
        explanationEn: "8 × 4 = 32px because the unit is 0.25rem.",
      },
      {
        questionAr:
          "قائمة عناصر بفجوات متساوية تريد حذف عنصر منها دون إصلاح هوامش. الأداة؟",
        questionEn:
          "A list with equal gaps where deleting an item needs no margin fixes. The tool?",
        optionsAr: [
          "mt-3 على كل عنصر",
          "space-y-3 دائمًا",
          "padding على القائمة",
          "gap على الحاوية الأب",
        ],
        optionsEn: [
          "mt-3 on every item",
          "Always space-y-3",
          "Padding on the list",
          "gap on the parent container",
        ],
        answer: 3,
        explanationAr: "gap يعيد حساب الفجوات تلقائيًا ولا يترك حواف زائدة.",
        explanationEn:
          "gap recomputes automatically and leaves no stray edges.",
      },
      {
        questionAr:
          "في واجهة عربية RTL تريد هامشًا من جهة بداية النص. الكلاس الصحيح؟",
        questionEn:
          "In an Arabic RTL UI you want margin from the text-start side. Correct class?",
        optionsAr: ["ms-4", "ml-4", "mr-4", "mx-4"],
        optionsEn: ["ms-4", "ml-4", "mr-4", "mx-4"],
        answer: 0,
        explanationAr: "ms منطقية تنقلب مع الاتجاه؛ ml فيزيائية ثابتة يسارًا.",
        explanationEn:
          "ms is logical and flips with direction; ml is physically fixed left.",
      },
      {
        questionAr: "مصمم طلب حشوة 18px بالضبط في كل البطاقات. القرار المهني؟",
        questionEn:
          "A designer asked for exactly 18px padding on all cards. Professional call?",
        optionsAr: [
          "p-[18px] في كل بطاقة",
          "تقريبها لدرجة مقياس p-4 أو p-5 والاتفاق على المقياس نظامًا",
          "تعديل المقياس كله لأجلها",
          "تجاهل المصمم تمامًا",
        ],
        optionsEn: [
          "p-[18px] on every card",
          "Round to a scale step p-4 or p-5 and agree the scale as the system",
          "Change the whole scale for it",
          "Ignore the designer entirely",
        ],
        answer: 1,
        explanationAr:
          "قيمة عشوائية متكررة تعني درجة مقياس جديدة أو تقريبًا؛ الاتساق أهم من بكسلين.",
        explanationEn:
          "A repeated arbitrary value means a new scale step or rounding; consistency beats two pixels.",
      },
    ],
  },
  {
    slug: "colors-typography",
    titleAr: "الألوان والخطوط: لوحة درجات ونظام طباعي (Colors and Typography)",
    titleEn: "Colors and Typography",
    summaryAr:
      "لوحة ألوان بدرجات 50-950، شفافية بالألوان، وأحجام خط وأوزان وارتفاع سطر وتباعد أحرف — وكيف تبني تسلسلًا بصريًا واضحًا عربيًا وإنجليزيًا.",
    summaryEn:
      "A 50-950 shade palette, color opacity, font sizes, weights, line-height, and letter-spacing — building clear visual hierarchy in Arabic and English.",
    duration: "75 دقيقة",
    source: "https://tailwindcss.com/docs/colors",
    prerequisitesAr: ["درس المسافات؛ فهم التباين اللوني أساسيًا."],
    prerequisitesEn: ["The spacing lesson; basic color contrast."],
    objectivesAr: [
      "قراءة درجة اللون وتوقع استعمالها: خلفية أم نص أم حد",
      "استخدام الشفافية بصيغة bg-black/50",
      "بناء تسلسل طباعي بأحجام وأوزان مقيدة",
      "ضبط ارتفاع السطر للعربية أطول من الإنجليزية",
      "تجنب ألوان خارج اللوحة وكسر التباين",
    ],
    objectivesEn: [
      "Read a color shade and predict its use: background, text, or border",
      "Use opacity with the bg-black/50 syntax",
      "Build typographic hierarchy with constrained sizes and weights",
      "Set line-height longer for Arabic than English",
      "Avoid off-palette colors and broken contrast",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "لوحة ألوان بدرجات 50-950، شفافية بالألوان، وأحجام خط وأوزان وارتفاع سطر وتباعد أحرف — وكيف تبني تسلسلًا بصريًا واضحًا عربيًا وإنجليزيًا.",
          ],
          en: [
            "A 50-950 shade palette, color opacity, font sizes, weights, line-height, and letter-spacing — building clear visual hierarchy in Arabic and English.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<div class="rounded-xl bg-amber-50 p-6">\n  <h2 class="text-2xl font-bold text-amber-900">تنبيه مهم</h2>\n  <p class="mt-2 leading-8 text-amber-800">نص دافئ على خلفية فاتحة من العائلة اللونية نفسها.</p>\n</div>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) خلفية amber-50 أفتح درجة كهرمانية تقريبًا بيضاء دافئة. (2) عنوان text-2xl بدرجة amber-900 الداكنة جدًا للتباين القوي. (3) فقرة amber-800 أفتح قليلًا من العنوان فيتدرج التسلسل، وleading-8 ارتفاع سطر 32px مريح للعربية. القاعدة: خلفية من 50-100، نص من 700-950، من العائلة نفسها.",
            en: "Line by line: (1) amber-50 background, the lightest warm near-white shade. (2) text-2xl heading in very dark amber-900 for strong contrast. (3) amber-800 paragraph slightly lighter than the heading for hierarchy, leading-8 = 32px line-height comfortable for Arabic. Rule: backgrounds from 50-100, text from 700-950, same family.",
          },
          expectedOutput:
            "بطاقة كهرمانية فاتحة جدًا بعنوان بني داكن عريض ونص أفتح قليلًا بأسطر متباعدة مريحة",
        },
      },
      {
        title: {
          ar: "منطق الدرجات والتسلسل الطباعي",
          en: "Shade logic and typographic hierarchy",
        },
        paragraphs: {
          ar: [
            "كل عائلة لونية (slate, sky, emerald, rose...) لها درجات 50 إلى 950: 50 أفتحها للخلفيات، 500 اللون الأساسي المشبع للأزرار والروابط، 900-950 للنصوص على الفاتح. النص الرمادي الثانوي من عائلة محايدة واحدة (slate مثلًا) بدرجات 500-600، والعناوين 900. خلط عائلات محايدة (gray مع zinc مع slate) في الصفحة نفسها يبدو وسخًا دون أن يعرف الناظر لماذا؛ اختر عائلة محايدة واحدة والتزمها.",
            "الشفافية بصيغة الشرطة المائلة: bg-black/50 تعني أسود بشفافية 50%، وtext-white/70 أبيض باهت فوق صورة. في v4 تُحسب بـcolor-mix فتعمل مع أي لون حتى المخصص. أما الطباعة: أحجام text-xs إلى text-9xl بمقياس مقيد، وأوزان font-normal/medium/semibold/bold، وleading لارتفاع السطر، وtracking لتباعد الأحرف (للعناوين الإنجليزية الكبيرة tracking-tight، وللأحرف الكبيرة الصغيرة tracking-wide). العربية تحتاج leading أطول (1.8-2) لتشكيلها وامتداداتها، ولا تستخدم tracking مع العربية لأنه يفكك اتصال الحروف بصريًا.",
            "التسلسل البصري يُبنى بثلاثة متغيرات فقط: الحجم والوزن ولون الدرجة. عنوان text-3xl font-bold text-slate-900، نص text-base text-slate-700، ثانوي text-sm text-slate-500. إن احتجت متغيرًا رابعًا فالتسلسل ضعيف أصلًا. وline-clamp-2 يقص النص الطويل لسطرين بنقاط حذف، مفيد في البطاقات.",
          ],
          en: [
            "Every color family (slate, sky, emerald, rose...) has shades 50 to 950: 50 lightest for backgrounds, 500 the saturated base for buttons and links, 900-950 for text on light. Secondary gray text from one neutral family (say slate) at 500-600, headings at 900. Mixing neutral families (gray with zinc with slate) on one page looks dirty without viewers knowing why; pick one neutral family and stick to it.",
            "Opacity uses slash syntax: bg-black/50 is black at 50% opacity, text-white/70 faded white over an image. In v4 it is computed with color-mix so it works with any color including custom ones. Typography: sizes text-xs to text-9xl on a constrained scale, weights font-normal/medium/semibold/bold, leading for line-height, tracking for letter-spacing (tracking-tight for large English headings, tracking-wide for small caps). Arabic needs longer leading (1.8-2) for its diacritics and ascenders, and never use tracking with Arabic because it visually disconnects letter joins.",
            "Visual hierarchy is built with three variables only: size, weight, and shade. Heading text-3xl font-bold text-slate-900, body text-base text-slate-700, secondary text-sm text-slate-500. If you need a fourth variable the hierarchy is weak already. line-clamp-2 truncates long text to two lines with ellipsis, handy in cards.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<article class="max-w-prose">\n  <p class="text-sm font-semibold tracking-wide text-sky-600 uppercase">دليل عملي</p>\n  <h1 class="mt-2 text-4xl font-black text-slate-900">عنوان رئيسي واضح</h1>\n  <p class="mt-4 text-lg leading-9 text-slate-600">مقدمة أكبر قليلًا من النص العادي تقود العين للأسفل.</p>\n</article>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) max-w-prose حد عرض مثالي لقراءة النصوص الطويلة. (2) وسم صغير ملون عريض نسبيًا — tracking-wide وuppercase للإنجليزية، احذفهما في العربية. (3) عنوان text-4xl بوزن font-black ولون slate-900. (4) مقدمة text-lg بلون slate-600 وleading-9 مريح للعربية.",
            en: "Line by line: (1) max-w-prose caps width at ideal long-text reading measure. (2) small colored semibold eyebrow — tracking-wide and uppercase are for English; drop them in Arabic. (3) text-4xl font-black slate-900 heading. (4) text-lg slate-600 intro with leading-9 comfortable for Arabic.",
          },
          expectedOutput:
            "وسم أزرق صغير فوق عنوان أسود ضخم ثم فقرة رمادية واسعة الأسطر بعرض قراءة مريح",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي درجة لأي دور؟",
          en: "Decision table: which shade for which role?",
        },
        headers: {
          ar: ["الدور", "الدرجة", "مثال"],
          en: ["Role", "Shade", "Example"],
        },
        rows: [
          {
            cellsAr: ["خلفية قسم أو تنبيه فاتح", "50-100", "bg-emerald-50"],
            cellsEn: [
              "Section or light alert background",
              "50-100",
              "bg-emerald-50",
            ],
          },
          {
            cellsAr: [
              "زر أساسي أو رابط",
              "500-600",
              "bg-sky-600 hover:bg-sky-700",
            ],
            cellsEn: [
              "Primary button or link",
              "500-600",
              "bg-sky-600 hover:bg-sky-700",
            ],
          },
          {
            cellsAr: ["نص أساسي على فاتح", "700-900", "text-slate-800"],
            cellsEn: ["Body text on light", "700-900", "text-slate-800"],
          },
          {
            cellsAr: ["نص ثانوي وتلميحات", "500-600 محايد", "text-slate-500"],
            cellsEn: [
              "Secondary text and hints",
              "neutral 500-600",
              "text-slate-500",
            ],
          },
          {
            cellsAr: [
              "طبقة تعتيم فوق صورة أو نافذة",
              "أسود بشفافية",
              "bg-black/60",
            ],
            cellsEn: [
              "Dimming overlay over image or modal",
              "black with opacity",
              "bg-black/60",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع 1",
          en: "Common mistake 1",
        },
        body: {
          ar: "نص slate-400 على خلفية بيضاء للنص الأساسي: تباين ضعيف يفشل WCAG ويتعب العين. 400 للعناصر الزخرفية أو النص الكبير فقط.",
          en: "slate-400 body text on white: weak contrast failing WCAG and tiring eyes. 400 is for decoration or large text only.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "tracking-wide على نص عربي: يباعد الحروف المتصلة فيشوه الكلمات. التباعد للأحرف اللاتينية فقط.",
          en: "tracking-wide on Arabic text: spaces out joined letters and deforms words. Letter-spacing is for Latin script only.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "ألوان عشوائية text-[#7c3aed] بجانب لوحة Tailwind: درجات لا تنسجم ولا تتدرج. عرّف لون العلامة في @theme واستخدم درجاته.",
          en: "Arbitrary colors text-[#7c3aed] beside the Tailwind palette: shades that neither harmonize nor scale. Define the brand color in @theme and use its shades.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ابنِ تسلسل مقال",
          en: "Build an article hierarchy",
        },
        prompt: {
          ar: "وسم صغير وعنوان ومقدمة ونص وثانوي بثلاثة متغيرات فقط: حجم ووزن ودرجة.",
          en: "Eyebrow, heading, intro, body, and secondary using only size, weight, and shade.",
        },
        requirements: {
          ar: ["عائلة محايدة واحدة", "leading مريح للعربية"],
          en: ["One neutral family", "Arabic-friendly leading"],
        },
        hint: {
          ar: "slate للعناوين والنصوص وsky للوسم فقط.",
          en: "slate for headings/body, sky only for the eyebrow.",
        },
        solution: {
          language: "html",
          code: '<article class="max-w-prose">\n  <p class="text-sm font-semibold text-sky-600">مسار الويب</p>\n  <h1 class="mt-1 text-3xl font-bold text-slate-900">العنوان</h1>\n  <p class="mt-3 leading-8 text-slate-700">النص الأساسي.</p>\n  <p class="mt-2 text-sm text-slate-500">آخر تحديث اليوم</p>\n</article>',
          explanation: {
            ar: "التدرج واضح: 3xl/900 للعنوان، base/700 للنص، sm/500 للثانوي، ولون واحد مميز للوسم.",
            en: "Clear steps: 3xl/900 heading, base/700 body, sm/500 secondary, one accent for the eyebrow.",
          },
        },
      },
      {
        title: {
          ar: "أصلح بطاقة بتباين فاشل",
          en: "Fix a failing-contrast card",
        },
        prompt: {
          ar: "بطاقة bg-yellow-100 فيها نص text-yellow-400 وعنوان text-yellow-500. أصلح الدرجات دون تغيير العائلة.",
          en: "A bg-yellow-100 card has text-yellow-400 body and text-yellow-500 heading. Fix shades without changing family.",
        },
        requirements: {
          ar: ["نص من 800 فأعلى", "عنوان أغمق من النص"],
          en: ["Body at 800+", "Heading darker than body"],
        },
        hint: {
          ar: "الأصفر فاتح بطبعه؛ درجاته الداكنة بنية.",
          en: "Yellow is inherently light; its dark shades are brownish.",
        },
        solution: {
          language: "html",
          code: '<div class="rounded-xl bg-yellow-100 p-5">\n  <h3 class="font-bold text-yellow-950">تحذير</h3>\n  <p class="mt-1 text-yellow-900">نص مقروء الآن بتباين قوي.</p>\n</div>',
          explanation: {
            ar: "yellow-950 و900 على 100 تباين ممتاز مع بقاء الهوية الصفراء الدافئة.",
            en: "yellow-950 and 900 on 100 give excellent contrast keeping the warm yellow identity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خلفيات 50-100 وأزرار 500-600 ونصوص 700-950 من عائلة واحدة.",
      "الشفافية بشرطة مائلة bg-black/50 وتعمل مع أي لون في v4.",
      "العربية: leading أطول ولا tracking أبدًا.",
    ],
    takeawaysEn: [
      "Backgrounds 50-100, buttons 500-600, text 700-950, one family.",
      "Slash opacity bg-black/50 works with any color in v4.",
      "Arabic: longer leading, never tracking.",
    ],
    glossary: [
      {
        term: "Shade",
        termAr: "درجة لونية",
        definition: {
          ar: "خطوة إضاءة في عائلة لونية من 50 الأفتح إلى 950 الأغمق.",
          en: "A lightness step in a color family from 50 lightest to 950 darkest.",
        },
      },
      {
        term: "Contrast ratio",
        termAr: "نسبة التباين",
        definition: {
          ar: "قياس فرق إضاءة النص والخلفية؛ WCAG يطلب 4.5:1 للنص العادي.",
          en: "Measured lightness difference of text vs background; WCAG requires 4.5:1 for body text.",
        },
      },
      {
        term: "Leading",
        termAr: "ارتفاع السطر",
        definition: {
          ar: "المسافة العمودية بين أسطر النص.",
          en: "Vertical distance between text lines.",
        },
      },
      {
        term: "Eyebrow",
        termAr: "وسم علوي",
        definition: {
          ar: "نص صغير ملون فوق العنوان يصنف المحتوى.",
          en: "Small colored label above a heading categorizing the content.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<div class="rounded-xl bg-amber-50 p-6">\n  <h2 class="text-2xl font-bold text-amber-900">تنبيه مهم</h2>\n  <p class="mt-2 leading-8 text-amber-800">نص دافئ على خلفية فاتحة من العائلة اللونية نفسها.</p>\n</div>',
    quiz: [
      {
        questionAr: "خلفية تنبيه نجاح فاتحة مع نص مقروء. الزوج الصحيح؟",
        questionEn:
          "Light success-alert background with readable text. Correct pair?",
        optionsAr: [
          "bg-emerald-500 مع text-emerald-600",
          "bg-emerald-100 مع text-emerald-300",
          "bg-white مع text-emerald-400",
          "bg-emerald-50 مع text-emerald-900",
        ],
        optionsEn: [
          "bg-emerald-500 with text-emerald-600",
          "bg-emerald-100 with text-emerald-300",
          "bg-white with text-emerald-400",
          "bg-emerald-50 with text-emerald-900",
        ],
        answer: 3,
        explanationAr: "أفتح خلفية مع أغمق نص من العائلة نفسها أعلى تباين.",
        explanationEn:
          "Lightest background with darkest text of the same family gives top contrast.",
      },
      {
        questionAr: "ماذا تعني bg-sky-600/40؟",
        questionEn: "What does bg-sky-600/40 mean?",
        optionsAr: [
          "خلفية sky-600 بشفافية 40%",
          "درجة لون رقم 40",
          "عرض 40% من الحاوية",
          "لون يتغير عند 40px",
        ],
        optionsEn: [
          "sky-600 background at 40% opacity",
          "Shade number 40",
          "40% container width",
          "Color changing at 40px",
        ],
        answer: 0,
        explanationAr: "الشرطة المائلة للشفافية وتُحسب بـcolor-mix في v4.",
        explanationEn: "Slash is opacity, computed with color-mix in v4.",
      },
      {
        questionAr: "لماذا نتجنب tracking-wide في النص العربي؟",
        questionEn: "Why avoid tracking-wide in Arabic text?",
        optionsAr: [
          "يجعل النص أبطأ في التحميل",
          "يباعد الحروف المتصلة فيشوه شكل الكلمات",
          "غير مدعوم في المتصفحات",
          "يغير اتجاه النص",
        ],
        optionsEn: [
          "It slows text loading",
          "It spaces joined letters and deforms word shapes",
          "Browsers do not support it",
          "It changes text direction",
        ],
        answer: 1,
        explanationAr: "الحروف العربية متصلة؛ التباعد يكسر الاتصال بصريًا.",
        explanationEn:
          "Arabic letters join; spacing breaks the joins visually.",
      },
      {
        questionAr: "نص ثانوي صغير على أبيض بأي درجة آمنة؟",
        questionEn: "Small secondary text on white at which safe shade?",
        optionsAr: [
          "text-slate-300",
          "text-slate-400 دائمًا",
          "text-slate-500 أو 600",
          "text-white/60",
        ],
        optionsEn: [
          "text-slate-300",
          "Always text-slate-400",
          "text-slate-500 or 600",
          "text-white/60",
        ],
        answer: 2,
        explanationAr:
          "500-600 يحقق تباينًا مقبولًا للنص الصغير؛ 300-400 يفشل غالبًا.",
        explanationEn:
          "500-600 reaches acceptable contrast for small text; 300-400 usually fails.",
      },
    ],
  },
  {
    slug: "borders-shadows-rings",
    titleAr:
      "الحدود والزوايا والظلال والحلقات (Borders, Radius, Shadows, Rings)",
    titleEn: "Borders, Radius, Shadows, Rings",
    summaryAr:
      "border وrounded وshadow وring وdivide وoutline: أدوات فصل العناصر وإبرازها وبيان حالة التركيز دون إزاحة التخطيط.",
    summaryEn:
      "border, rounded, shadow, ring, divide, and outline: tools to separate and elevate elements and show focus without shifting layout.",
    duration: "65 دقيقة",
    source: "https://tailwindcss.com/docs/border-width",
    prerequisitesAr: ["دروس المسافات والألوان."],
    prerequisitesEn: ["Spacing and colors lessons."],
    objectivesAr: [
      "ضبط سمك الحد ولونه واتجاهه",
      "اختيار نصف قطر الزوايا المناسب لحجم العنصر",
      "استخدام الظلال للإبراز باعتدال وباتساق",
      "التمييز بين ring وoutline وborder لحالة التركيز",
      "فصل صفوف قائمة بـdivide بدل حدود على كل عنصر",
    ],
    objectivesEn: [
      "Control border width, color, and side",
      "Pick corner radius fitting element size",
      "Use shadows for elevation sparingly and consistently",
      "Distinguish ring, outline, and border for focus states",
      "Separate list rows with divide instead of borders per item",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "border وrounded وshadow وring وdivide وoutline: أدوات فصل العناصر وإبرازها وبيان حالة التركيز دون إزاحة التخطيط.",
          ],
          en: [
            "border, rounded, shadow, ring, divide, and outline: tools to separate and elevate elements and show focus without shifting layout.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">\n  <h3 class="font-bold">بطاقة بحد وظل خفيف</h3>\n  <p class="mt-1 text-slate-600">الحد يفصل، والظل يرفع قليلًا عن الخلفية.</p>\n</div>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) rounded-2xl زوايا 16px، border حد 1px، border-slate-200 لونه رمادي فاتح، shadow-sm ظل صغير. لاحظ أن border وحدها بلا لون تأخذ لون النص الحالي في v4، فحدّد اللون دائمًا. (2-3) عنوان ونص. على خلفية بيضاء يحتاج الفصل حدًا أو ظلًا؛ على خلفية رمادية يكفي الظل غالبًا.",
            en: "Line by line: (1) rounded-2xl = 16px corners, border = 1px, border-slate-200 light gray color, shadow-sm small shadow. Note border alone without color takes current text color in v4, so always set the color. (2-3) heading and text. On white, separation needs a border or shadow; on gray, shadow alone usually suffices.",
          },
          expectedOutput:
            "بطاقة بيضاء بزوايا دائرية وحد رمادي فاتح وظل خفيف جدًا تبدو مرفوعة قليلًا",
        },
      },
      {
        title: {
          ar: "الارتفاع البصري وحالة التركيز",
          en: "Visual elevation and focus state",
        },
        paragraphs: {
          ar: [
            "الظلال درجات ارتفاع: shadow-sm للبطاقات المستوية، shadow-md للقوائم المنسدلة، shadow-lg/xl للنوافذ المنبثقة. القاعدة: كلما اقترب العنصر من المستخدم بصريًا كبر ظله. ظلال ملونة shadow-sky-200 مع shadow-lg تعطي توهجًا ملونًا للأزرار البارزة. والإفراط في الظلال على كل عنصر يجعل الواجهة طينية؛ اختر نظام ارتفاع من مستويين أو ثلاثة والتزمه.",
            "ring حلقة حول العنصر مرسومة بـbox-shadow فلا تحرك التخطيط، مثالية لحالة التركيز focus:ring-2 ولتحديد عنصر مختار. outline خط خارجي حقيقي لا يشغل مساحة أيضًا ومناسب للتركيز مع outline-offset. أما تغيير سمك border عند التركيز فيزيح المحتوى بكسلًا مزعجًا. لا تحذف مؤشر التركيز أبدًا بـoutline-none دون بديل مرئي؛ مستخدم لوحة المفاتيح يضيع تمامًا.",
            "divide-y يضيف حدًا سفليًا بين أبناء القائمة تلقائيًا دون حد زائد بعد الأخير، وdivide-slate-200 لونه. وrounded-full للكبسولات والصور الدائرية، وrounded-none لإلغاء، واتجاهات مثل rounded-t-xl لزوايا علوية فقط في رؤوس البطاقات.",
          ],
          en: [
            "Shadows are elevation levels: shadow-sm for flat cards, shadow-md for dropdowns, shadow-lg/xl for modals. Rule: the closer an element visually sits to the user, the bigger its shadow. Colored shadows like shadow-sky-200 with shadow-lg give glowing emphasis to hero buttons. Shadows on everything make the UI muddy; pick a two-or-three-level elevation system and stick to it.",
            "ring is a ring around the element drawn with box-shadow so it never shifts layout — ideal for focus:ring-2 and selected states. outline is a real outer line also taking no space, good for focus with outline-offset. Changing border width on focus shifts content by an annoying pixel. Never remove the focus indicator with outline-none without a visible replacement; keyboard users get completely lost.",
            "divide-y automatically adds a bottom border between list children with no stray border after the last, colored by divide-slate-200. rounded-full for pills and circular avatars, rounded-none to cancel, and sides like rounded-t-xl for top-only corners on card headers.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<ul class="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">\n  <li class="px-4 py-3">الدرس الأول</li>\n  <li class="px-4 py-3">الدرس الثاني</li>\n  <li class="px-4 py-3">الدرس الثالث</li>\n</ul>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) divide-y حدود فاصلة أفقية بين الصفوف بلون divide-slate-200، وإطار خارجي border بزوايا rounded-xl. (2-4) صفوف بحشوة px-4 py-3 دون أي حدود عليها. أضف صفًا رابعًا وستظهر الفاصلة تلقائيًا في مكانها الصحيح.",
            en: "Line by line: (1) divide-y horizontal separators between rows colored divide-slate-200, outer border frame with rounded-xl corners. (2-4) rows padded px-4 py-3 with no borders of their own. Add a fourth row and its separator appears automatically in the right place.",
          },
          expectedOutput:
            "قائمة بيضاء بإطار وزوايا دائرية وخطوط فاصلة رفيعة بين الصفوف الثلاثة فقط",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: حد أم ظل أم حلقة؟",
          en: "Decision table: border, shadow, or ring?",
        },
        headers: {
          ar: ["الحاجة", "الأداة", "مثال"],
          en: ["Need", "Tool", "Example"],
        },
        rows: [
          {
            cellsAr: [
              "فصل بطاقة عن خلفية بيضاء",
              "border فاتح أو shadow-sm",
              "border-slate-200",
            ],
            cellsEn: [
              "Separate a card from white background",
              "light border or shadow-sm",
              "border-slate-200",
            ],
          },
          {
            cellsAr: [
              "إبراز نافذة منبثقة فوق الصفحة",
              "shadow-xl",
              "shadow-xl",
            ],
            cellsEn: [
              "Elevate a modal above the page",
              "shadow-xl",
              "shadow-xl",
            ],
          },
          {
            cellsAr: [
              "بيان تركيز لوحة المفاتيح",
              "ring أو outline",
              "focus:ring-2 ring-sky-500",
            ],
            cellsEn: [
              "Show keyboard focus",
              "ring or outline",
              "focus:ring-2 ring-sky-500",
            ],
          },
          {
            cellsAr: [
              "فصل صفوف قائمة",
              "divide-y",
              "divide-y divide-slate-100",
            ],
            cellsEn: [
              "Separate list rows",
              "divide-y",
              "divide-y divide-slate-100",
            ],
          },
          {
            cellsAr: [
              "تحديد بطاقة مختارة في خيارات",
              "ring-2 ملون",
              "ring-2 ring-emerald-500",
            ],
            cellsEn: [
              "Mark a selected option card",
              "colored ring-2",
              "ring-2 ring-emerald-500",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع 1",
          en: "Common mistake 1",
        },
        body: {
          ar: "outline-none على الأزرار والروابط دون بديل: مستخدم لوحة المفاتيح لا يعرف أين هو. استبدلها بـfocus-visible:ring-2.",
          en: "outline-none on buttons and links with no replacement: keyboard users cannot tell where they are. Replace with focus-visible:ring-2.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "border بلا لون في v4 يأخذ لون النص الحالي فيظهر أسود ثقيلًا غير مقصود. حدّد border-slate-200 صراحة.",
          en: "border without color in v4 takes current text color and shows as unintended heavy black. Set border-slate-200 explicitly.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "shadow-2xl على كل بطاقة وزر وقائمة: لا تسلسل ارتفاع ولا تركيز بصري. مستويان أو ثلاثة يكفيان نظامًا كاملًا.",
          en: "shadow-2xl on every card, button, and menu: no elevation hierarchy or visual focus. Two or three levels suffice for a whole system.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ابنِ قائمة إعدادات مفصولة",
          en: "Build a separated settings list",
        },
        prompt: {
          ar: "قائمة من أربعة صفوف بإطار وفواصل وزوايا، وصف مختار بحلقة ملونة.",
          en: "Four-row list with frame, dividers, radius, and a selected row with a colored ring.",
        },
        requirements: {
          ar: ["divide للفواصل", "ring للاختيار لا border سميك"],
          en: ["divide for separators", "ring for selection, not thick border"],
        },
        hint: {
          ar: "ring-inset يرسم الحلقة داخل العنصر.",
          en: "ring-inset draws the ring inside the element.",
        },
        solution: {
          language: "html",
          code: '<ul class="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">\n  <li class="px-4 py-3">الملف الشخصي</li>\n  <li class="px-4 py-3 ring-2 ring-inset ring-sky-500">الإشعارات</li>\n  <li class="px-4 py-3">الأمان</li>\n  <li class="px-4 py-3">الخروج</li>\n</ul>',
          explanation: {
            ar: "الحلقة الداخلية تحدد الصف المختار دون إزاحة النص أو كسر الإطار الخارجي.",
            en: "The inset ring marks the selected row without shifting text or breaking the outer frame.",
          },
        },
      },
      {
        title: {
          ar: "زر بتركيز مرئي لا يزيح التخطيط",
          en: "Button with visible focus that never shifts layout",
        },
        prompt: {
          ar: "زر أساسي بحالة تركيز واضحة للوحة المفاتيح دون تغيير أبعاده.",
          en: "Primary button with clear keyboard focus without changing its dimensions.",
        },
        requirements: {
          ar: ["focus-visible لا focus دائمًا", "لا outline-none عارية"],
          en: ["focus-visible, not always focus", "No bare outline-none"],
        },
        hint: {
          ar: "ring مرسوم بـbox-shadow خارج الصندوق.",
          en: "ring is drawn with box-shadow outside the box.",
        },
        solution: {
          language: "html",
          code: '<button class="rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:outline-none">حفظ</button>',
          explanation: {
            ar: "عند التنقل بـTab تظهر حلقة زرقاء بإزاحة بيضاء حول الزر دون أن يتحرك أي عنصر حوله.",
            en: "Tabbing shows a blue ring with white offset around the button while nothing around it moves.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الظلال نظام ارتفاع من مستويين أو ثلاثة لا زخرفة لكل عنصر.",
      "ring وoutline للتركيز لأنهما لا يزيحان التخطيط.",
      "divide-y يفصل الصفوف تلقائيًا دون حدود زائدة.",
    ],
    takeawaysEn: [
      "Shadows are a two-or-three-level elevation system, not decoration for everything.",
      "ring and outline for focus because they never shift layout.",
      "divide-y separates rows automatically with no stray borders.",
    ],
    glossary: [
      {
        term: "Elevation",
        termAr: "الارتفاع البصري",
        definition: {
          ar: "إيحاء قرب العنصر من المستخدم بحجم ظله.",
          en: "Implied closeness to the user via shadow size.",
        },
      },
      {
        term: "Ring",
        termAr: "حلقة",
        definition: {
          ar: "إطار مرسوم بـbox-shadow حول العنصر دون أخذ مساحة.",
          en: "A box-shadow-drawn frame around an element taking no space.",
        },
      },
      {
        term: "Focus-visible",
        termAr: "تركيز مرئي",
        definition: {
          ar: "حالة تركيز تظهر عند التنقل بلوحة المفاتيح لا عند النقر.",
          en: "Focus state shown for keyboard navigation, not mouse clicks.",
        },
      },
      {
        term: "Divide",
        termAr: "فواصل",
        definition: {
          ar: "حدود تلقائية بين أبناء حاوية.",
          en: "Automatic borders between a container's children.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">\n  <h3 class="font-bold">بطاقة بحد وظل خفيف</h3>\n  <p class="mt-1 text-slate-600">الحد يفصل، والظل يرفع قليلًا عن الخلفية.</p>\n</div>',
    quiz: [
      {
        questionAr: "لماذا ring أفضل من border سميك لبيان التركيز؟",
        questionEn: "Why is ring better than a thick border for focus?",
        optionsAr: [
          "لا يشغل مساحة فلا يزيح التخطيط عند ظهوره",
          "أسرع في الرسم دائمًا",
          "يدعم الألوان المتدرجة",
          "يعمل دون CSS",
        ],
        optionsEn: [
          "It takes no space, so layout never shifts when it appears",
          "Always faster to paint",
          "Supports gradient colors",
          "Works without CSS",
        ],
        answer: 0,
        explanationAr:
          "ring مرسوم بـbox-shadow خارج الصندوق؛ تغيير border يحرّك المحتوى.",
        explanationEn:
          "ring is box-shadow outside the box; changing border moves content.",
      },
      {
        questionAr: "بطاقة بيضاء على خلفية بيضاء بلا حد ولا ظل. المشكلة؟",
        questionEn:
          "White card on white background, no border or shadow. Problem?",
        optionsAr: [
          "مشكلة أداء",
          "لا فصل بصري فتذوب البطاقة في الخلفية",
          "مشكلة SEO",
          "لا مشكلة إطلاقًا",
        ],
        optionsEn: [
          "A performance problem",
          "No visual separation; the card melts into the background",
          "An SEO problem",
          "No problem at all",
        ],
        answer: 1,
        explanationAr: "الفصل يحتاج حدًا فاتحًا أو ظلًا خفيفًا على الأقل.",
        explanationEn:
          "Separation needs at least a light border or subtle shadow.",
      },
      {
        questionAr: "ماذا يفعل divide-y بالضبط؟",
        questionEn: "What exactly does divide-y do?",
        optionsAr: [
          "يقسم الحاوية نصفين",
          "يضيف حدًا حول كل ابن",
          "يضيف حدًا بين الأبناء دون حد بعد الأخير",
          "يخفي كل ابن ثانٍ",
        ],
        optionsEn: [
          "Splits the container in half",
          "Borders every child",
          "Adds borders between children with none after the last",
          "Hides every second child",
        ],
        answer: 2,
        explanationAr: "فواصل بينية تلقائية تتكيف مع إضافة الصفوف وحذفها.",
        explanationEn:
          "Automatic between-row separators adapting to add/remove.",
      },
      {
        questionAr: "حذفت مؤشر التركيز بـoutline-none لأنه قبيح. الحكم المهني؟",
        questionEn:
          "You removed the focus indicator with outline-none because it is ugly. Professional verdict?",
        optionsAr: [
          "صحيح إن كان التصميم نظيفًا",
          "صحيح للمستخدمين بالماوس فقط ويكفي",
          "يُصلح بإضافة hover أقوى",
          "خطأ وصولية؛ استبدله بـfocus-visible:ring مصمم جيدًا",
        ],
        optionsEn: [
          "Fine if the design is clean",
          "Fine since mouse users suffice",
          "Fix with a stronger hover",
          "An accessibility error; replace it with a well-designed focus-visible:ring",
        ],
        answer: 3,
        explanationAr:
          "مستخدم لوحة المفاتيح يحتاج معرفة موضعه؛ صمّم المؤشر لا تحذفه.",
        explanationEn:
          "Keyboard users must know their position; design the indicator, do not delete it.",
      },
    ],
  },
  {
    slug: "flexbox-with-tailwind",
    titleAr: "Flexbox بـTailwind: صفوف وأعمدة ومحاذاة (Flexbox with Tailwind)",
    titleEn: "Flexbox with Tailwind",
    summaryAr:
      "flex وflex-col وjustify وitems وgap وflex-1 وshrink وwrap: بناء أشرطة تنقل وبطاقات أفقية وتوسيط كامل بكلاسات تقابل خصائص flexbox التي تعرفها.",
    summaryEn:
      "flex, flex-col, justify, items, gap, flex-1, shrink, and wrap: navbars, horizontal cards, and perfect centering with classes mapping to flexbox properties you know.",
    duration: "80 دقيقة",
    source: "https://tailwindcss.com/docs/flex-direction",
    prerequisitesAr: ["فهم flexbox في CSS: المحور الرئيسي والمتقاطع."],
    prerequisitesEn: ["CSS flexbox: main and cross axes."],
    objectivesAr: [
      "بناء صف وأعمدة وتغيير الاتجاه",
      "المحاذاة على المحورين بـjustify وitems",
      "توسيط عنصر أفقيًا وعموديًا بسطر واحد",
      "التحكم في نمو الأبناء وانكماشهم بـflex-1 وshrink-0",
      "الالتفاف wrap لبطاقات متدفقة",
    ],
    objectivesEn: [
      "Build rows and columns and switch direction",
      "Align on both axes with justify and items",
      "Center an element both ways in one line",
      "Control child growth and shrink with flex-1 and shrink-0",
      "Wrap flowing cards with flex-wrap",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "flex وflex-col وjustify وitems وgap وflex-1 وshrink وwrap: بناء أشرطة تنقل وبطاقات أفقية وتوسيط كامل بكلاسات تقابل خصائص flexbox التي تعرفها.",
          ],
          en: [
            "flex, flex-col, justify, items, gap, flex-1, shrink, and wrap: navbars, horizontal cards, and perfect centering with classes mapping to flexbox properties you know.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<div class="flex items-center justify-between rounded-xl bg-slate-900 px-6 py-4 text-white">\n  <span class="font-black">أكاديمية سند</span>\n  <button class="rounded-lg bg-sky-500 px-4 py-2 font-semibold">ابدأ التعلم</button>\n</div>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) flex يجعل الأبناء في صف، items-center محاذاة عمودية في المنتصف، justify-between يدفع الشعار لطرف والزر للطرف الآخر. (2) الشعار بوزن ثقيل. (3) زر أزرق بحشوة وزوايا. هذا هيكل كل شريط تنقل تقريبًا في ثلاثة أسطر.",
            en: "Line by line: (1) flex lays children in a row, items-center aligns them vertically centered, justify-between pushes logo to one end and button to the other. (2) heavy-weight logo. (3) blue padded rounded button. This is nearly every navbar's skeleton in three lines.",
          },
          expectedOutput:
            "شريط داكن فيه اسم الأكاديمية في طرف وزر أزرق في الطرف المقابل محاذيين عموديًا",
        },
      },
      {
        title: {
          ar: "المحاور والنمو والانكماش",
          en: "Axes, growth, and shrink",
        },
        paragraphs: {
          ar: [
            "تذكّر نموذج flexbox: justify-* يوزع على المحور الرئيسي (أفقي في الصف)، items-* يحاذي على المتقاطع (عمودي في الصف). flex-col يقلب المحورين فيصبح justify عموديًا. التوسيط الكامل: flex items-center justify-center على حاوية بارتفاع محدد مثل min-h-screen. وorder-* يعيد ترتيب الأبناء بصريًا دون تغيير HTML — احذر: ترتيب لوحة المفاتيح وقارئ الشاشة يتبع HTML لا البصري، فلا تستخدمه لمعنى.",
            "flex-1 يجعل الابن ينمو ليملأ الفراغ (flex: 1 1 0%)، وflex-none يثبته، وshrink-0 يمنع انكماشه (صور وشعارات وأيقونات لا تتشوه)، وmin-w-0 يسمح للنص الطويل بالانكماش والقص بدل دفع الحاوية — أشهر إصلاح لتجاوز النص في الصفوف. basis-* يحدد الحجم الابتدائي قبل النمو.",
            "flex-wrap يسمح بالالتفاف لأسطر جديدة لشارات وبطاقات صغيرة، مع gap للفجوات في الاتجاهين. للشبكات المنتظمة الأعمدة grid أنسب (الدرس التالي)؛ flex للصف الواحد المتدفق والمحاذاة الدقيقة.",
          ],
          en: [
            "Recall the flexbox model: justify-* distributes on the main axis (horizontal in a row), items-* aligns on the cross axis (vertical in a row). flex-col flips both axes so justify becomes vertical. Perfect centering: flex items-center justify-center on a height-defined container like min-h-screen. order-* reorders children visually without changing HTML — beware: keyboard and screen-reader order follows HTML, not visual, so never use it for meaning.",
            "flex-1 makes a child grow to fill space (flex: 1 1 0%), flex-none fixes it, shrink-0 prevents shrinking (images, logos, icons must not distort), and min-w-0 lets long text shrink and truncate instead of pushing the container — the famous fix for text overflow in rows. basis-* sets initial size before growth.",
            "flex-wrap allows wrapping to new lines for badges and small cards, with gap for both directions. For regular column grids, grid fits better (next lesson); flex is for one flowing row and precise alignment.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<div class="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">\n  <img class="h-12 w-12 shrink-0 rounded-full" src="/avatar.jpg" alt="">\n  <div class="min-w-0 flex-1">\n    <p class="truncate font-bold">اسم مستخدم طويل جدًا قد يتجاوز البطاقة</p>\n    <p class="truncate text-sm text-slate-500">وصف طويل آخر يُقص بنقاط حذف</p>\n  </div>\n  <button class="shrink-0 rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white">متابعة</button>\n</div>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) صف بمحاذاة وسط وفجوة gap-4. (2) صورة دائرية 48px مع shrink-0 فلا تنضغط أبدًا. (3) كتلة النص flex-1 تأخذ الفراغ وmin-w-0 تسمح لها بالانكماش. (4-5) truncate يقص النص الزائد بنقاط حذف. (6) زر shrink-0 ثابت الحجم. بدون min-w-0 يدفع النص الطويل الزر خارج البطاقة.",
            en: "Line by line: (1) row, centered, gap-4. (2) 48px circular image with shrink-0 so it never squashes. (3) text block flex-1 taking space and min-w-0 allowing shrink. (4-5) truncate clips overflow with ellipsis. (6) shrink-0 fixed-size button. Without min-w-0 long text pushes the button out of the card.",
          },
          expectedOutput:
            "بطاقة مستخدم: صورة دائرية ثابتة ونص مقصوص بنقاط وزر متابعة ثابت في الطرف",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي كلاس flex؟",
          en: "Decision table: which flex class?",
        },
        headers: {
          ar: ["الحاجة", "الكلاس", "ملاحظة"],
          en: ["Need", "Class", "Note"],
        },
        rows: [
          {
            cellsAr: [
              "طرفان متقابلان (شعار وزر)",
              "justify-between",
              "الأشهر في التنقل",
            ],
            cellsEn: [
              "Two opposite ends (logo and button)",
              "justify-between",
              "The navbar classic",
            ],
          },
          {
            cellsAr: [
              "توسيط كامل في شاشة",
              "items-center justify-center",
              "مع ارتفاع محدد",
            ],
            cellsEn: [
              "Perfect screen centering",
              "items-center justify-center",
              "With a defined height",
            ],
          },
          {
            cellsAr: ["ابن يملأ الفراغ الباقي", "flex-1", "بحث في شريط أدوات"],
            cellsEn: [
              "Child filling remaining space",
              "flex-1",
              "Search in a toolbar",
            ],
          },
          {
            cellsAr: ["صورة لا تتشوه أبدًا", "shrink-0", "مع w/h ثابتين"],
            cellsEn: [
              "Image that never distorts",
              "shrink-0",
              "With fixed w/h",
            ],
          },
          {
            cellsAr: [
              "نص طويل يُقص لا يدفع",
              "min-w-0 + truncate",
              "على حاوية النص",
            ],
            cellsEn: [
              "Long text truncating, not pushing",
              "min-w-0 + truncate",
              "On the text container",
            ],
          },
          {
            cellsAr: [
              "شارات تتدفق لأسطر",
              "flex-wrap + gap-2",
              "بدون أعمدة منتظمة",
            ],
            cellsEn: [
              "Badges flowing to new lines",
              "flex-wrap + gap-2",
              "No regular columns",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع 1",
          en: "Common mistake 1",
        },
        body: {
          ar: "نسيان min-w-0 فتتجاوز النصوص الطويلة الحاوية وتكسر التخطيط في الشاشات الضيقة تحديدًا حيث لا تختبر.",
          en: "Forgetting min-w-0 so long text overflows the container and breaks layout exactly on narrow screens you did not test.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "order-* لترتيب بصري يخالف HTML: مستخدم لوحة المفاتيح يقفز بترتيب مختلف عن المرئي فيضيع. أعد ترتيب HTML نفسه.",
          en: "order-* for visual order contradicting HTML: keyboard users jump in a different order than seen and get lost. Reorder the HTML itself.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "justify-center دون ارتفاع محدد للحاوية ثم التعجب أن التوسيط العمودي لا يعمل: لا فراغ عموديًا أصلًا ليوزَّع.",
          en: "justify-center with no container height, then wondering why vertical centering fails: there is no vertical space to distribute.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "وسّط بطاقة تسجيل دخول في الشاشة",
          en: "Center a login card on screen",
        },
        prompt: {
          ar: "حاوية بارتفاع الشاشة وبطاقة متمركزة أفقيًا وعموديًا بعرض محدود.",
          en: "Full-height container with a horizontally and vertically centered width-capped card.",
        },
        requirements: {
          ar: ["min-h-screen للحاوية", "بطاقة max-w-sm"],
          en: ["min-h-screen on container", "max-w-sm card"],
        },
        hint: {
          ar: "items وjustify معًا على flex.",
          en: "items and justify together on flex.",
        },
        solution: {
          language: "html",
          code: '<main class="flex min-h-screen items-center justify-center bg-slate-100 p-4">\n  <form class="w-full max-w-sm rounded-2xl bg-white p-6 shadow">\n    <h1 class="text-xl font-bold">تسجيل الدخول</h1>\n  </form>\n</main>',
          explanation: {
            ar: "p-4 على الحاوية يمنع التصاق البطاقة بحواف الجوال، وw-full مع max-w-sm يجعلها مرنة حتى الحد.",
            en: "p-4 on the container prevents edge-touching on mobile; w-full with max-w-sm makes it fluid up to the cap.",
          },
        },
      },
      {
        title: {
          ar: "شريط أدوات بحث ممتد",
          en: "Toolbar with stretching search",
        },
        prompt: {
          ar: "زر قائمة ثابت، حقل بحث يملأ الفراغ، وزر إضافة ثابت، بفجوات متساوية.",
          en: "Fixed menu button, search field filling space, fixed add button, equal gaps.",
        },
        requirements: {
          ar: ["flex-1 على حقل البحث فقط", "shrink-0 على الزرين"],
          en: ["flex-1 only on search", "shrink-0 on both buttons"],
        },
        hint: {
          ar: "الحقل داخل flex-1 يحتاج w-full.",
          en: "The input inside flex-1 needs w-full.",
        },
        solution: {
          language: "html",
          code: '<div class="flex items-center gap-3">\n  <button class="shrink-0 rounded-lg border px-3 py-2">القائمة</button>\n  <input class="w-full flex-1 rounded-lg border px-4 py-2" placeholder="ابحث...">\n  <button class="shrink-0 rounded-lg bg-sky-600 px-4 py-2 text-white">إضافة</button>\n</div>',
          explanation: {
            ar: "البحث وحده يتمدد وينكمش مع الشاشة والزران ثابتان مهما ضاقت.",
            en: "Only search stretches and shrinks with the screen; both buttons stay fixed however narrow.",
          },
        },
      },
    ],
    takeawaysAr: [
      "justify للمحور الرئيسي وitems للمتقاطع، وflex-col يقلبهما.",
      "flex-1 يملأ الفراغ وshrink-0 يثبّت وmin-w-0 يسمح بالقص.",
      "التوسيط الكامل يحتاج ارتفاع حاوية محددًا.",
    ],
    takeawaysEn: [
      "justify is main axis, items cross axis; flex-col flips them.",
      "flex-1 fills, shrink-0 fixes, min-w-0 allows truncation.",
      "Perfect centering needs a defined container height.",
    ],
    glossary: [
      {
        term: "Main axis",
        termAr: "المحور الرئيسي",
        definition: {
          ar: "اتجاه تدفق أبناء flex: أفقي في الصف وعمودي في العمود.",
          en: "Flex children flow direction: horizontal in row, vertical in column.",
        },
      },
      {
        term: "Cross axis",
        termAr: "المحور المتقاطع",
        definition: {
          ar: "المحور العمودي على الرئيسي للمحاذاة الجانبية.",
          en: "Axis perpendicular to main, for side alignment.",
        },
      },
      {
        term: "Shrink",
        termAr: "الانكماش",
        definition: {
          ar: "تصغير الابن عن حجمه عند ضيق الحاوية.",
          en: "A child shrinking below its size when the container is tight.",
        },
      },
      {
        term: "Truncate",
        termAr: "القص بنقاط",
        definition: {
          ar: "قص النص الزائد عن سطر واحد بنقاط حذف.",
          en: "Clipping overflowing single-line text with ellipsis.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<div class="flex items-center justify-between rounded-xl bg-slate-900 px-6 py-4 text-white">\n  <span class="font-black">أكاديمية سند</span>\n  <button class="rounded-lg bg-sky-500 px-4 py-2 font-semibold">ابدأ التعلم</button>\n</div>',
    quiz: [
      {
        questionAr: "نص طويل في صف flex يدفع الزر خارج البطاقة. الإصلاح؟",
        questionEn:
          "Long text in a flex row pushes the button out of the card. Fix?",
        optionsAr: [
          "overflow-hidden على الصفحة كلها",
          "min-w-0 على حاوية النص مع truncate",
          "تصغير خط النص",
          "حذف الزر في الجوال",
        ],
        optionsEn: [
          "overflow-hidden on the whole page",
          "min-w-0 on the text container with truncate",
          "Shrink the text font",
          "Delete the button on mobile",
        ],
        answer: 1,
        explanationAr:
          "أبناء flex لا ينكمشون دون محتواهم افتراضيًا؛ min-w-0 يحررهم.",
        explanationEn:
          "Flex children do not shrink below content by default; min-w-0 frees them.",
      },
      {
        questionAr: "في flex-col، ماذا يوزع justify-between؟",
        questionEn: "In flex-col, what does justify-between distribute?",
        optionsAr: [
          "المسافة الأفقية دائمًا",
          "عرض الأبناء",
          "المسافة العمودية بين الأبناء",
          "ترتيب الأبناء",
        ],
        optionsEn: [
          "Always horizontal space",
          "Children widths",
          "Vertical space between children",
          "Children order",
        ],
        answer: 2,
        explanationAr:
          "justify يتبع المحور الرئيسي الذي يقلبه flex-col لعمودي.",
        explanationEn:
          "justify follows the main axis, which flex-col flips to vertical.",
      },
      {
        questionAr: "صورة شعار تنضغط في شريط ضيق. الكلاس؟",
        questionEn: "A logo image squashes in a narrow bar. The class?",
        optionsAr: [
          "flex-1",
          "basis-full",
          "order-first",
          "shrink-0 مع عرض وارتفاع ثابتين",
        ],
        optionsEn: [
          "flex-1",
          "basis-full",
          "order-first",
          "shrink-0 with fixed width and height",
        ],
        answer: 3,
        explanationAr: "shrink-0 يمنع الانكماش فيحافظ على أبعاد الشعار.",
        explanationEn:
          "shrink-0 prevents shrinking, preserving logo dimensions.",
      },
      {
        questionAr: "لماذا order-* خطر على إمكانية الوصول؟",
        questionEn: "Why is order-* an accessibility hazard?",
        optionsAr: [
          "الترتيب البصري يخالف ترتيب HTML الذي يتبعه Tab وقارئ الشاشة",
          "يبطئ الرسم",
          "غير مدعوم في Safari",
          "يكسر RTL دائمًا",
        ],
        optionsEn: [
          "Visual order diverges from HTML order that Tab and screen readers follow",
          "It slows painting",
          "Unsupported in Safari",
          "It always breaks RTL",
        ],
        answer: 0,
        explanationAr: "اختلاف المرئي عن المنطقي يضيّع مستخدمي لوحة المفاتيح.",
        explanationEn:
          "Divergence between visual and logical order loses keyboard users.",
      },
    ],
  },
  {
    slug: "grid-with-tailwind",
    titleAr: "Grid بـTailwind: شبكات وبطاقات متساوية (Grid with Tailwind)",
    titleEn: "Grid with Tailwind",
    summaryAr:
      "grid وgrid-cols وcol-span وgap وauto-rows: شبكات بطاقات ولوحات تحكم وتخطيطات صفحات بصفوف وأعمدة صريحة.",
    summaryEn:
      "grid, grid-cols, col-span, gap, and auto-rows: card grids, dashboards, and page layouts with explicit rows and columns.",
    duration: "80 دقيقة",
    source: "https://tailwindcss.com/docs/grid-template-columns",
    prerequisitesAr: ["درس Flexbox؛ فكرة grid في CSS."],
    prerequisitesEn: ["The flexbox lesson; the CSS grid idea."],
    objectivesAr: [
      "بناء شبكة أعمدة متساوية بـgrid-cols-*",
      "دمج خلايا بـcol-span وrow-span",
      "شبكة بطاقات متجاوبة دون media queries يدوية",
      "الفرق العملي بين flex وgrid واختيار الأداة",
      "محاذاة محتوى الخلايا وارتفاعات متساوية",
    ],
    objectivesEn: [
      "Build equal-column grids with grid-cols-*",
      "Span cells with col-span and row-span",
      "Responsive card grid without hand-written media queries",
      "Practical flex vs grid difference and tool choice",
      "Align cell content and equal heights",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "grid وgrid-cols وcol-span وgap وauto-rows: شبكات بطاقات ولوحات تحكم وتخطيطات صفحات بصفوف وأعمدة صريحة.",
          ],
          en: [
            "grid, grid-cols, col-span, gap, and auto-rows: card grids, dashboards, and page layouts with explicit rows and columns.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<div class="grid grid-cols-3 gap-4">\n  <div class="rounded-xl bg-sky-100 p-6 text-center font-bold">1</div>\n  <div class="rounded-xl bg-emerald-100 p-6 text-center font-bold">2</div>\n  <div class="rounded-xl bg-amber-100 p-6 text-center font-bold">3</div>\n</div>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) grid يفعّل الشبكة، grid-cols-3 ثلاثة أعمدة متساوية العرض، gap-4 فجوات 16px بين الخلايا أفقيًا وعموديًا. (2-4) ثلاث خلايا ملونة بحشوة ونص متمركز. أضف ثلاث خلايا أخرى وستنتظم في صف ثانٍ تلقائيًا بنفس الأعمدة.",
            en: "Line by line: (1) grid enables the grid, grid-cols-3 three equal columns, gap-4 = 16px gaps both ways. (2-4) three colored padded centered cells. Add three more cells and they arrange into a second row automatically on the same columns.",
          },
          expectedOutput:
            "ثلاث بطاقات ملونة متساوية العرض في صف واحد بفجوات متساوية",
        },
      },
      {
        title: {
          ar: "متى grid ومتى flex؟ والامتداد عبر الخلايا",
          en: "Grid vs flex, and spanning cells",
        },
        paragraphs: {
          ar: [
            "القاعدة العملية: flex لصف واحد يتدفق بمحتواه (تنقل، أزرار، شارات)، وgrid لتخطيط ثنائي الأبعاد بأعمدة منتظمة (بطاقات، لوحة تحكم، صفحة بقائمة جانبية). في grid الأب يقرر الأعمدة والأبناء يملؤونها؛ في flex الأبناء يقررون أحجامهم ويتدفقون. بطاقات منتظمة الأعمدة في flex-wrap تترك صفًا أخيرًا مشوهًا؛ grid يحلها بنيويًا.",
            "col-span-2 يجعل خلية تمتد عمودين (بطاقة مميزة أو رسم بياني عريض)، وrow-span-2 صفين، وcol-span-full العرض كله لعنوان قسم داخل الشبكة. grid-cols-12 شبكة الاثني عشر عمودًا الكلاسيكية لتخطيطات الصفحات: قائمة جانبية col-span-3 ومحتوى col-span-9. وauto-rows-fr يجعل الصفوف متساوية الارتفاع فتتساوى البطاقات.",
            "داخل الخلية استخدم flex flex-col مع mt-auto لدفع زر البطاقة لأسفلها فتصطف أزرار كل البطاقات على خط واحد مهما اختلف طول النص — أشهر حيلة بطاقات احترافية. وplace-items-center يوسّط محتوى الخلايا أفقيًا وعموديًا دفعة واحدة.",
          ],
          en: [
            "Practical rule: flex for one row flowing by content (nav, buttons, badges), grid for two-dimensional layout with regular columns (cards, dashboard, page with sidebar). In grid the parent decides columns and children fill them; in flex children decide sizes and flow. Regular-column cards in flex-wrap leave a deformed last row; grid solves it structurally.",
            "col-span-2 makes a cell span two columns (featured card or wide chart), row-span-2 two rows, col-span-full the whole width for a section heading inside the grid. grid-cols-12 is the classic twelve-column page layout: sidebar col-span-3 and content col-span-9. auto-rows-fr makes rows equal height so cards match.",
            "Inside a cell use flex flex-col with mt-auto to push the card's button to its bottom so all card buttons align on one line regardless of text length — the famous professional card trick. place-items-center centers cell content both ways at once.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">\n  <article class="flex flex-col rounded-2xl border border-slate-200 bg-white p-5">\n    <h3 class="font-bold">كورس قصير</h3>\n    <p class="mt-1 text-sm text-slate-600">وصف من سطر واحد.</p>\n    <button class="mt-4 rounded-lg bg-sky-600 py-2 text-white sm:mt-auto">ابدأ</button>\n  </article>\n  <article class="flex flex-col rounded-2xl border border-slate-200 bg-white p-5">\n    <h3 class="font-bold">كورس أطول وصفًا</h3>\n    <p class="mt-1 text-sm text-slate-600">وصف أطول بكثير يمتد لعدة أسطر ويجعل هذه البطاقة أطول من جارتها، ومع ذلك يصطف الزر في الأسفل.</p>\n    <button class="mt-4 rounded-lg bg-sky-600 py-2 text-white sm:mt-auto">ابدأ</button>\n  </article>\n</div>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) عمود واحد في الجوال، عمودان من sm، ثلاثة من lg — تجاوب بلا media query يدوية (درس التجاوب يفصّله). (2) بطاقة flex flex-col عمودية. (5) mt-auto على الزر يدفعه لأسفل البطاقة فيصطف مع زر البطاقة الأطول. النتيجة أزرار على خط واحد رغم اختلاف أطوال النصوص.",
            en: "Line by line: (1) one column on mobile, two from sm, three from lg — responsiveness with no hand-written media query (detailed in the responsive lesson). (2) vertical flex flex-col card. (5) mt-auto on the button pushes it to the card bottom, aligning with the taller card's button. Result: buttons on one line despite differing text lengths.",
          },
          expectedOutput:
            "بطاقتا كورس متساويتا الارتفاع وأزرارهما مصطفة في الأسفل رغم اختلاف طول الوصف",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: flex أم grid؟",
          en: "Decision table: flex or grid?",
        },
        headers: {
          ar: ["التخطيط", "الأداة", "مثال"],
          en: ["Layout", "Tool", "Example"],
        },
        rows: [
          {
            cellsAr: [
              "شريط تنقل أو أزرار متجاورة",
              "flex",
              "flex items-center gap-3",
            ],
            cellsEn: [
              "Navbar or adjacent buttons",
              "flex",
              "flex items-center gap-3",
            ],
          },
          {
            cellsAr: [
              "بطاقات بأعمدة منتظمة",
              "grid",
              "grid sm:grid-cols-2 lg:grid-cols-3",
            ],
            cellsEn: [
              "Cards in regular columns",
              "grid",
              "grid sm:grid-cols-2 lg:grid-cols-3",
            ],
          },
          {
            cellsAr: [
              "صفحة بقائمة جانبية ومحتوى",
              "grid-cols-12",
              "col-span-3 + col-span-9",
            ],
            cellsEn: [
              "Page with sidebar and content",
              "grid-cols-12",
              "col-span-3 + col-span-9",
            ],
          },
          {
            cellsAr: [
              "شارات تتدفق بأحجام مختلفة",
              "flex flex-wrap",
              "flex flex-wrap gap-2",
            ],
            cellsEn: [
              "Badges flowing at varied sizes",
              "flex flex-wrap",
              "flex flex-wrap gap-2",
            ],
          },
          {
            cellsAr: [
              "لوحة تحكم ببطاقة عريضة",
              "grid + col-span-2",
              "lg:col-span-2",
            ],
            cellsEn: [
              "Dashboard with a wide card",
              "grid + col-span-2",
              "lg:col-span-2",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع 1",
          en: "Common mistake 1",
        },
        body: {
          ar: "بطاقات منتظمة بـflex-wrap: الصف الأخير يتمدد أو يتشوه. الأعمدة المنتظمة وظيفة grid بنيويًا.",
          en: "Regular cards with flex-wrap: the last row stretches or deforms. Regular columns are structurally grid's job.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "grid-cols-4 ثابتة في الجوال: أربعة أعمدة ضيقة غير مقروءة. ابدأ بعمود واحد واصعد بالبادئات sm وlg.",
          en: "Fixed grid-cols-4 on mobile: four unreadably narrow columns. Start at one column and scale up with sm and lg prefixes.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "بطاقات مختلفة الارتفاع وأزرار راقصة: الحل flex flex-col داخل البطاقة وmt-auto على الزر لا ارتفاعات ثابتة h-64 تنكسر مع النص العربي الأطول.",
          en: "Unequal card heights with dancing buttons: the fix is flex flex-col inside the card and mt-auto on the button, not fixed h-64 heights that break with longer Arabic text.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "شبكة كورسات متجاوبة",
          en: "Responsive course grid",
        },
        prompt: {
          ar: "ست بطاقات: عمود في الجوال وعمودان في اللوحي وثلاثة في المكتبي بفجوات 24px.",
          en: "Six cards: one column mobile, two tablet, three desktop, 24px gaps.",
        },
        requirements: {
          ar: ["بادئات sm وlg", "أزرار مصطفة أسفل"],
          en: ["sm and lg prefixes", "Buttons aligned at bottom"],
        },
        hint: {
          ar: "gap-6 هي 24px.",
          en: "gap-6 is 24px.",
        },
        solution: {
          language: "html",
          code: '<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">\n  <!-- ست بطاقات flex flex-col بزر mt-auto -->\n</div>',
          explanation: {
            ar: "ثلاثة أحجام شاشة بثلاث كلاسات؛ البطاقات تتوزع تلقائيًا دون أي حساب عرض.",
            en: "Three screen sizes in three classes; cards distribute automatically with no width math.",
          },
        },
      },
      {
        title: {
          ar: "لوحة تحكم ببطاقة عريضة",
          en: "Dashboard with wide card",
        },
        prompt: {
          ar: "شبكة 4 أعمدة في المكتبي: بطاقة رسم بياني تمتد عمودين وصفين وبجانبها بطاقتا مؤشرات.",
          en: "4-column desktop grid: chart card spanning two columns and two rows beside two metric cards.",
        },
        requirements: {
          ar: ["col-span-2 وrow-span-2", "عمود واحد في الجوال"],
          en: ["col-span-2 and row-span-2", "One column on mobile"],
        },
        hint: {
          ar: "الامتداد من lg فقط حتى لا يكسر الجوال.",
          en: "Apply spans from lg only so mobile stays intact.",
        },
        solution: {
          language: "html",
          code: '<div class="grid grid-cols-1 gap-4 lg:grid-cols-4">\n  <section class="rounded-2xl bg-white p-5 lg:col-span-2 lg:row-span-2">الرسم البياني</section>\n  <section class="rounded-2xl bg-white p-5">مؤشر 1</section>\n  <section class="rounded-2xl bg-white p-5">مؤشر 2</section>\n</div>',
          explanation: {
            ar: "في المكتبي الرسم البياني يأخذ ربعين عرضًا وصفين ارتفاعًا والمؤشرات تملأ الباقي؛ في الجوال كل شيء عمود واحد.",
            en: "On desktop the chart takes two columns and two rows with metrics filling the rest; on mobile everything is one column.",
          },
        },
      },
    ],
    takeawaysAr: [
      "grid للأعمدة المنتظمة ثنائية الأبعاد وflex للصف المتدفق.",
      "col-span وrow-span لبطاقات مميزة داخل الشبكة.",
      "mt-auto داخل بطاقة flex يصطف الأزرار أسفلًا.",
    ],
    takeawaysEn: [
      "grid for regular two-dimensional columns, flex for flowing rows.",
      "col-span and row-span for featured cards inside the grid.",
      "mt-auto inside a flex card aligns buttons at the bottom.",
    ],
    glossary: [
      {
        term: "Grid track",
        termAr: "مسار شبكة",
        definition: {
          ar: "عمود أو صف في الشبكة يحدده الأب.",
          en: "A column or row in the grid defined by the parent.",
        },
      },
      {
        term: "Span",
        termAr: "امتداد",
        definition: {
          ar: "خلية تشغل أكثر من عمود أو صف واحد.",
          en: "A cell occupying more than one column or row.",
        },
      },
      {
        term: "Breakpoint prefix",
        termAr: "بادئة نقطة تحول",
        definition: {
          ar: "بادئة مثل lg: تطبق الكلاس من عرض شاشة معين.",
          en: "A prefix like lg: applying the class from a screen width up.",
        },
      },
      {
        term: "Equal height",
        termAr: "تساوي الارتفاع",
        definition: {
          ar: "بطاقات صف واحد بنفس الارتفاع تلقائيًا في grid.",
          en: "Cards in one row automatically sharing height in grid.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<div class="grid grid-cols-3 gap-4">\n  <div class="rounded-xl bg-sky-100 p-6 text-center font-bold">1</div>\n  <div class="rounded-xl bg-emerald-100 p-6 text-center font-bold">2</div>\n  <div class="rounded-xl bg-amber-100 p-6 text-center font-bold">3</div>\n</div>',
    quiz: [
      {
        questionAr: "بطاقات كورسات بأعمدة منتظمة وصف أخير ناقص. الأداة؟",
        questionEn:
          "Course cards in regular columns with an incomplete last row. Tool?",
        optionsAr: [
          "flex flex-wrap مع w-1/3",
          "float على كل بطاقة",
          "grid بأعمدة متجاوبة",
          "جدول HTML",
        ],
        optionsEn: [
          "flex flex-wrap with w-1/3",
          "float on each card",
          "grid with responsive columns",
          "An HTML table",
        ],
        answer: 2,
        explanationAr: "grid يحافظ على الأعمدة حتى مع صف أخير ناقص.",
        explanationEn:
          "grid preserves columns even with an incomplete last row.",
      },
      {
        questionAr: "أزرار بطاقات متفاوتة النص تريدها على خط واحد أسفلًا. الحل؟",
        questionEn:
          "Card buttons with varied text lengths aligned on one bottom line. Fix?",
        optionsAr: [
          "h-64 ثابتة لكل بطاقة",
          "position absolute للزر",
          "تقصير كل النصوص",
          "flex flex-col داخل البطاقة وmt-auto على الزر",
        ],
        optionsEn: [
          "Fixed h-64 on every card",
          "position absolute on the button",
          "Shorten all texts",
          "flex flex-col inside the card and mt-auto on the button",
        ],
        answer: 3,
        explanationAr:
          "mt-auto يدفع الزر لأسفل مهما كان طول النص دون ارتفاعات هشة.",
        explanationEn:
          "mt-auto pushes the button down regardless of text length, no fragile heights.",
      },
      {
        questionAr: "ماذا يعني lg:col-span-2؟",
        questionEn: "What does lg:col-span-2 mean?",
        optionsAr: [
          "من شاشة lg فأعلى تمتد الخلية عمودين",
          "في الجوال فقط عمودان",
          "الخلية بعرض 2px",
          "صفان في كل الشاشات",
        ],
        optionsEn: [
          "From lg screens up, the cell spans two columns",
          "Two columns on mobile only",
          "Cell is 2px wide",
          "Two rows on all screens",
        ],
        answer: 0,
        explanationAr: "البادئة lg: شرط عرض، وcol-span-2 امتداد عمودين.",
        explanationEn:
          "lg: is a width condition; col-span-2 spans two columns.",
      },
      {
        questionAr: "متى تفضّل flex على grid؟",
        questionEn: "When do you prefer flex over grid?",
        optionsAr: [
          "دائمًا لأنه أحدث",
          "صف واحد يتدفق بمحتواه كشريط تنقل أو شارات",
          "للوحات التحكم المعقدة",
          "عند الحاجة لأعمدة منتظمة",
        ],
        optionsEn: [
          "Always, it is newer",
          "One row flowing by content, like a navbar or badges",
          "For complex dashboards",
          "When regular columns are needed",
        ],
        answer: 1,
        explanationAr:
          "flex للمحتوى المتدفق أحادي البعد وgrid للتخطيط ثنائي الأبعاد.",
        explanationEn:
          "flex for one-dimensional flowing content, grid for two-dimensional layout.",
      },
    ],
  },
];
