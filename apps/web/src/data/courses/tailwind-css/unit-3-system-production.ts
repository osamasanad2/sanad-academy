import type { CourseLesson } from "@/data/course-types";

export const tailwindUnit3Lessons: CourseLesson[] = [
  {
    slug: "component-extraction-apply",
    titleAr:
      "استخراج المكونات وحدود @apply (Component Extraction and @apply Limits)",
    titleEn: "Component Extraction and @apply Limits",
    summaryAr:
      "عندما تتكرر سلاسل الكلاسات: مكوّن إطار عمل أولًا، و@apply و@utility و@layer بحدودها، وأدوات cn وcva لأنواع المكونات.",
    summaryEn:
      "When class strings repeat: framework component first, @apply, @utility, and @layer within their limits, plus cn and cva tools for component variants.",
    duration: "80 دقيقة",
    source: "https://tailwindcss.com/docs/functions-and-directives",
    prerequisitesAr: ["دروس المكونات والنماذج؛ أساسيات React أو Vue مفيدة."],
    prerequisitesEn: [
      "Components and forms lessons; React or Vue basics help.",
    ],
    objectivesAr: [
      "قرار متى تستخرج مكوّنًا ومتى تكرر الكلاسات",
      "استخدام @apply بحدودها ولماذا ليست الحل الأول",
      "تعريف أداة مخصصة بـ@utility وطبقة مكونات بـ@layer",
      "دمج كلاسات شرطية بـcn وحل تعارضات tailwind-merge",
      "أنواع مكوّن منظمة بـcva",
    ],
    objectivesEn: [
      "Decide when to extract a component vs repeat classes",
      "Use @apply within its limits and why it is not the first solution",
      "Define a custom utility with @utility and component layer with @layer",
      "Merge conditional classes with cn and resolve conflicts with tailwind-merge",
      "Organize component variants with cva",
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
            "عندما تتكرر سلاسل الكلاسات: مكوّن إطار عمل أولًا، و@apply و@utility و@layer بحدودها، وأدوات cn وcva لأنواع المكونات.",
          ],
          en: [
            "When class strings repeat: framework component first, @apply, @utility, and @layer within their limits, plus cn and cva tools for component variants.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<button class="rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white transition hover:bg-sky-700">حفظ</button>\n<button class="rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white transition hover:bg-sky-700">نشر</button>\n<button class="rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white transition hover:bg-sky-700">إرسال</button>',
          explanation: {
            ar: "شرح سطرًا سطرًا: ثلاثة أزرار متطابقة الكلاسات مختلفة النص فقط. تكرار ثلاث مرات مقبول، لكن عند ثلاثين زرًا وتغيير لون العلامة يصبح البحث والاستبدال كابوسًا. هذا هو مؤشر الاستخراج: سلسلة طويلة تتكرر بمعنى واحد. الحل الأول مكوّن Button واحد يُستدعى ثلاث مرات لا كلاس CSS جديد.",
            en: "Line by line: three buttons with identical classes differing only in text. Three repeats are fine, but at thirty buttons and a brand-color change, find-and-replace becomes a nightmare. That is the extraction signal: a long string repeating with one meaning. First solution is one Button component called three times, not a new CSS class.",
          },
          expectedOutput: "ثلاثة أزرار زرقاء متطابقة الشكل مختلفة النص",
        },
      },
      {
        title: {
          ar: "سلم الحلول من الأفضل للأخير",
          en: "The solution ladder from best to last",
        },
        paragraphs: {
          ar: [
            "السلم المهني: أولًا مكوّن إطار العمل (React/Vue/قالب Django أو Laravel Blade) يجمع الكلاسات والسلوك والأنواع في مكان واحد. ثانيًا متغيرات theme لتوحيد القيم. ثالثًا @utility لأداة صغيرة جديدة غير موجودة مثل text-balance إن غابت أو scrollbar-hide. أخيرًا @apply داخل @layer components لحالات بلا مكوّنات: محتوى CMS أو HTML مولّد من خادم لا تتحكم فيه.",
            "@apply ينسخ كلاسات داخل قاعدة CSS: .btn-primary { @apply rounded-lg bg-sky-600 px-5 py-2.5; }. حدوده: يعيد مشكلة التسمية والCSS الميت التي هربت منها، ويضخّم الناتج عند تكراره، وبعض البادئات المعقدة لا تعمل داخله بسلاسة. فريق Tailwind نفسه يحذر من الإفراط فيه. في v4 يحتاج @reference في ملفات CSS المنفصلة عن الرئيسي ليعرف الأدوات.",
            "في React: cn() تدمج كلاسات شرطية (clsx) وتحل تعارضات (tailwind-merge) فـcn('p-4', 'p-2') تنتج p-2 فقط لا تعارضًا صامتًا. وcva (class-variance-authority) تعرّف أنواع مكوّن variant وsize بخريطة منظمة تولّد السلسلة الصحيحة — هكذا تُبنى أزرار shadcn/ui.",
          ],
          en: [
            "The professional ladder: first a framework component (React/Vue/Django template/Laravel Blade) gathering classes, behavior, and types in one place. Second theme variables unifying values. Third @utility for a small missing utility like scrollbar-hide. Last @apply inside @layer components for component-less cases: CMS content or server-generated HTML you do not control.",
            "@apply copies classes into a CSS rule: .btn-primary { @apply rounded-lg bg-sky-600 px-5 py-2.5; }. Its limits: it recreates the naming and dead-CSS problems you fled, bloats output when repeated, and some complex variants do not work smoothly inside it. The Tailwind team itself warns against overusing it. In v4, CSS files separate from the main one need @reference to know the utilities.",
            "In React: cn() merges conditional classes (clsx) and resolves conflicts (tailwind-merge), so cn('p-4', 'p-2') yields only p-2, no silent conflict. cva (class-variance-authority) defines component variant and size maps generating the right string — how shadcn/ui buttons are built.",
          ],
        },
        code: {
          language: "html",
          snippet:
            "/* آخر الحلول: محتوى لا تتحكم في HTML الخاص به */\n@layer components {\n  .prose-btn {\n    @apply inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white hover:bg-sky-700;\n  }\n}\n\n@utility scrollbar-hide {\n  scrollbar-width: none;\n  &::-webkit-scrollbar { display: none; }\n}",
          explanation: {
            ar: "شرح سطرًا سطرًا: (2-6) طبقة components فيها كلاس prose-btn مجمّع بـ@apply لمحتوى CMS لا تستطيع وضع مكوّن فيه. (8-11) @utility تعرّف أداة scrollbar-hide جديدة تعمل مع البادئات مثل md:scrollbar-hide. الفرق: @utility أداة صغيرة قابلة للتركيب، و@apply تجميع كبير أخير الملاذ.",
            en: "Line by line: (2-6) components layer with a prose-btn class assembled via @apply for CMS content where you cannot place a component. (8-11) @utility defines a new scrollbar-hide utility working with prefixes like md:scrollbar-hide. Difference: @utility is a small composable tool; @apply is a large last-resort bundle.",
          },
          expectedOutput:
            "كلاس زر جاهز لمحتوى خارجي وأداة إخفاء شريط تمرير تعمل مع بادئات التجاوب",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: تكرار أم استخراج وبأي أداة؟",
          en: "Decision table: repeat or extract, with what?",
        },
        headers: {
          ar: ["الموقف", "الحل", "السبب"],
          en: ["Situation", "Solution", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "سلسلة تتكرر مرتين ثلاثًا فقط",
              "كررها",
              "الاستخراج المبكر تعقيد بلا مكسب",
            ],
            cellsEn: [
              "String repeating two or three times",
              "Repeat it",
              "Premature extraction is complexity without gain",
            ],
          },
          {
            cellsAr: [
              "زر في 30 شاشة بأنواع",
              "مكوّن + cva",
              "مكان واحد للشكل والسلوك والأنواع",
            ],
            cellsEn: [
              "Button on 30 screens with variants",
              "Component + cva",
              "One place for look, behavior, variants",
            ],
          },
          {
            cellsAr: [
              "HTML من CMS لا تتحكم فيه",
              "@apply في @layer components",
              "لا مكوّنات متاحة هناك",
            ],
            cellsEn: [
              "CMS HTML you do not control",
              "@apply in @layer components",
              "No components available there",
            ],
          },
          {
            cellsAr: [
              "أداة صغيرة مفقودة",
              "@utility",
              "قابلة للتركيب مع البادئات",
            ],
            cellsEn: [
              "Small missing utility",
              "@utility",
              "Composable with prefixes",
            ],
          },
          {
            cellsAr: [
              "كلاسات شرطية متعارضة",
              "cn مع tailwind-merge",
              "الأخير يفوز بلا تعارض صامت",
            ],
            cellsEn: [
              "Conflicting conditional classes",
              "cn with tailwind-merge",
              "Last wins, no silent conflict",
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
          ar: "تحويل كل سلسلة متكررة إلى كلاس @apply: تعود لتسمية كل شيء وCSS ميت وحجم منتفخ — هربت من BEM لتعود إليه بثوب جديد.",
          en: "Turning every repeated string into an @apply class: back to naming everything, dead CSS, bloated size — you fled BEM only to return in new clothes.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "مكوّن Button بلا إمكانية تمرير className إضافية فيضطر المستهلكون لنسخه عند أول تعديل صغير. cn في نهاية السلسلة يفتح باب التخصيص الآمن.",
          en: "Button component with no extra className passthrough, forcing consumers to copy it at the first small tweak. cn at the string end opens safe customization.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "دمج كلاسات بسلاسل نصية عادية p-4 وp-2 معًا: الفائز يعتمد على ترتيب CSS الناتج لا ترتيب كتابتك، فيبدو عشوائيًا. tailwind-merge يحسمها.",
          en: "Merging classes as plain strings p-4 with p-2: the winner depends on output CSS order, not your writing order, looking random. tailwind-merge settles it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "استخرج مكوّن زر بأنواع",
          en: "Extract a variant button component",
        },
        prompt: {
          ar: "مكوّن React بزر له variant أساسي وثانوي وخطر وحجم صغير وكبير، بكلاسات منظمة.",
          en: "React button component with primary, secondary, danger variants and small/large sizes, organized classes.",
        },
        requirements: {
          ar: ["خريطة أنواع لا شروط متناثرة", "className إضافية عبر cn"],
          en: [
            "Variant map, not scattered conditionals",
            "Extra className via cn",
          ],
        },
        hint: {
          ar: "cva أو خريطة كائنات بسيطة تكفي للتعلم.",
          en: "cva or a simple object map suffices for learning.",
        },
        solution: {
          language: "html",
          code: 'const variants = {\n  primary: "bg-sky-600 text-white hover:bg-sky-700",\n  secondary: "border border-slate-300 bg-white hover:bg-slate-50",\n  danger: "bg-rose-600 text-white hover:bg-rose-700",\n};\nfunction Button({ variant = "primary", className = "", ...props }) {\n  return <button className={cn("rounded-lg px-5 py-2.5 font-semibold transition focus-visible:ring-2", variants[variant], className)} {...props} />;\n}',
          explanation: {
            ar: "الأساس المشترك مرة واحدة والأنواع خريطة ألوان وclassName أخيرة عبر cn لتخصيص آمن يحل التعارضات.",
            en: "Shared base once, variants as a color map, className last via cn for safe conflict-resolving customization.",
          },
        },
      },
      {
        title: {
          ar: "عرّف أداة مخصصة",
          en: "Define a custom utility",
        },
        prompt: {
          ar: "أداة text-shadow خفيفة غير موجودة افتراضيًا تعمل مع بادئات الحالات والتجاوب.",
          en: "A subtle text-shadow utility missing by default, working with state and responsive prefixes.",
        },
        requirements: {
          ar: ["@utility لا كلاس عادي", "تعمل مع hover:"],
          en: ["@utility, not a plain class", "Works with hover:"],
        },
        hint: {
          ar: "@utility يجعلها أداة حقيقية في النظام.",
          en: "@utility makes it a real system utility.",
        },
        solution: {
          language: "html",
          code: '@utility text-shadow-sm {\n  text-shadow: 0 1px 2px rgb(0 0 0 / 0.25);\n}\n/* الاستخدام: class="text-shadow-sm hover:text-shadow-sm md:text-shadow-sm" */',
          explanation: {
            ar: "الأداة الجديدة تتصرف كأي أداة أصلية مع كل البادئات لأنها معرفة في النظام لا خارجه.",
            en: "The new utility behaves like any native one with all prefixes because it is defined inside the system.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مكوّن إطار العمل أولًا و@apply آخر الحلول.",
      "@utility لأداة صغيرة مفقودة قابلة للتركيب.",
      "cn وcva ينظمان الشرطية والأنواع بلا تعارضات صامتة.",
    ],
    takeawaysEn: [
      "Framework component first; @apply is the last resort.",
      "@utility for a small missing composable tool.",
      "cn and cva organize conditionals and variants without silent conflicts.",
    ],
    glossary: [
      {
        term: "@apply",
        termAr: "تجميع كلاسات",
        definition: {
          ar: "نسخ كلاسات Tailwind داخل قاعدة CSS مسماة.",
          en: "Copying Tailwind classes into a named CSS rule.",
        },
      },
      {
        term: "@utility",
        termAr: "أداة مخصصة",
        definition: {
          ar: "تعريف كلاس أداة جديد يعمل مع كل البادئات.",
          en: "Defining a new utility class working with all prefixes.",
        },
      },
      {
        term: "cva",
        termAr: "منظم الأنواع",
        definition: {
          ar: "مكتبة تعريف أنواع وأحجام مكوّن بخريطة تولّد الكلاسات.",
          en: "Library defining component variants/sizes as a map generating classes.",
        },
      },
      {
        term: "tailwind-merge",
        termAr: "دمج التعارضات",
        definition: {
          ar: "أداة تبقي آخر كلاس متعارض وتحذف السابق.",
          en: "Tool keeping the last conflicting class and dropping earlier ones.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<button class="rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white transition hover:bg-sky-700">حفظ</button>\n<button class="rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white transition hover:bg-sky-700">نشر</button>\n<button class="rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white transition hover:bg-sky-700">إرسال</button>',
    quiz: [
      {
        questionAr: "زر يتكرر في 30 شاشة وتريد تغيير لونه مركزيًا. الحل الأول؟",
        questionEn:
          "Button repeats on 30 screens; recolor centrally. First solution?",
        optionsAr: [
          "كلاس .btn بـ@apply فورًا",
          "بحث واستبدال شامل",
          "مكوّن Button واحد تعدّله في مكان واحد",
          "متغير CSS لكل زر",
        ],
        optionsEn: [
          "Immediate .btn class with @apply",
          "Global find-and-replace",
          "One Button component edited in one place",
          "CSS variable per button",
        ],
        answer: 2,
        explanationAr: "المكوّن يجمع الشكل والسلوك؛ @apply ملاذ أخير لا أول.",
        explanationEn:
          "Component gathers look and behavior; @apply is last resort, not first.",
      },
      {
        questionAr:
          "محتوى مقالات من CMS فيه روابط تريدها كأزرار ولا تتحكم في HTML. الأداة؟",
        questionEn:
          "CMS article content with links you want as buttons, no HTML control. Tool?",
        optionsAr: [
          "مكوّن React داخل المقال",
          "JavaScript يعيد كتابة الروابط",
          "تجاهل التنسيق",
          "@apply داخل @layer components لكلاس يضيفه المحرر",
        ],
        optionsEn: [
          "React component inside the article",
          "JavaScript rewriting links",
          "Ignore styling",
          "@apply inside @layer components for a class editors add",
        ],
        answer: 3,
        explanationAr: "حيث لا مكوّنات، @apply هو الجسر المشروع.",
        explanationEn:
          "Where no components exist, @apply is the legitimate bridge.",
      },
      {
        questionAr: "cn('p-4', شرط && 'p-2') ماذا تنتج مع tailwind-merge؟",
        questionEn:
          "What does cn('p-4', cond && 'p-2') produce with tailwind-merge?",
        optionsAr: [
          "p-2 فقط عند تحقق الشرط بلا تعارض",
          "p-4 p-2 معًا والفائز عشوائي",
          "خطأ تشغيل",
          "p-6 مجموعًا",
        ],
        optionsEn: [
          "Only p-2 when the condition holds, no conflict",
          "Both p-4 p-2 with random winner",
          "Runtime error",
          "p-6 summed",
        ],
        answer: 0,
        explanationAr: "tailwind-merge يحذف المتعارض الأقدم ويبقي الأخير قصدًا.",
        explanationEn:
          "tailwind-merge drops the older conflicting class, keeping the last intentionally.",
      },
      {
        questionAr:
          "أداة scrollbar-hide مفقودة وتريدها مع md:. التعريف الصحيح؟",
        questionEn:
          "Missing scrollbar-hide utility wanted with md:. Correct definition?",
        optionsAr: [
          "كلاس عادي .scrollbar-hide",
          "@utility scrollbar-hide في CSS",
          "@apply داخل كل استخدام",
          "inline style عند الحاجة",
        ],
        optionsEn: [
          "Plain .scrollbar-hide class",
          "@utility scrollbar-hide in CSS",
          "@apply at every use",
          "Inline style when needed",
        ],
        answer: 1,
        explanationAr: "@utility وحده يجعلها تعمل مع بادئات النظام.",
        explanationEn: "Only @utility makes it work with system prefixes.",
      },
    ],
  },
  {
    slug: "theme-css-variables-rtl",
    titleAr:
      "تخصيص Theme ومتغيرات CSS وRTL عربي (Theme, CSS Variables, Arabic RTL)",
    titleEn: "Theme, CSS Variables, Arabic RTL",
    summaryAr:
      "كتلة @theme لتعريف ألوان وخطوط ونقاط تحول علامتك، متغيرات CSS دلالية للوضعين، وخصائص منطقية وخط عربي واتجاه RTL سليم.",
    summaryEn:
      "The @theme block defining your brand colors, fonts, and breakpoints, semantic CSS variables for both modes, and logical properties with Arabic font and sound RTL.",
    duration: "85 دقيقة",
    source: "https://tailwindcss.com/docs/theme",
    prerequisitesAr: ["دروس الألوان والوضع الداكن والمسافات."],
    prerequisitesEn: ["Colors, dark mode, and spacing lessons."],
    objectivesAr: [
      "تعريف لون وخط علامة في @theme وتوليد كلاساتهما",
      "متغيرات دلالية --background و--primary تقلب بالوضع الداكن",
      "نقاط تحول ومسافات مخصصة عند الحاجة الحقيقية",
      "خصائص منطقية ms/me وps/pe وstart/end وtext-start",
      "خط عربي وleading وأرقام في واجهة RTL كاملة",
    ],
    objectivesEn: [
      "Define brand color and font in @theme and generate their classes",
      "Semantic --background and --primary variables flipping with dark mode",
      "Custom breakpoints and spacing when truly needed",
      "Logical ms/me, ps/pe, start/end, and text-start",
      "Arabic font, leading, and numerals in a full RTL interface",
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
            "كتلة @theme لتعريف ألوان وخطوط ونقاط تحول علامتك، متغيرات CSS دلالية للوضعين، وخصائص منطقية وخط عربي واتجاه RTL سليم.",
          ],
          en: [
            "The @theme block defining your brand colors, fonts, and breakpoints, semantic CSS variables for both modes, and logical properties with Arabic font and sound RTL.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<style type="text/tailwindcss">\n@theme {\n  --color-brand-500: #0e7490;\n  --color-brand-600: #155e75;\n  --font-sans: "IBM Plex Sans Arabic", system-ui, sans-serif;\n}\n</style>\n<button class="rounded-lg bg-brand-500 px-5 py-2.5 font-sans font-semibold text-white hover:bg-brand-600">زر بلون العلامة</button>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) في Play CDN التخصيص داخل style من نوع text/tailwindcss؛ في المشروع الحقيقي داخل ملف CSS بعد الاستيراد. (3-4) درجتا لون علامة تولّدان bg-brand-500 وhover:bg-brand-600 تلقائيًا. (5) خط عربي يصبح font-sans الافتراضي لكل الواجهة. (8) زر يستخدمهما كأي كلاس أصلي. غيّر قيمة اللون مرة فيتغير كل استخدام.",
            en: "Line by line: (1) in the Play CDN customization lives in a text/tailwindcss style tag; in a real project inside the CSS file after the import. (3-4) two brand shades auto-generating bg-brand-500 and hover:bg-brand-600. (5) Arabic font becoming the default font-sans across the UI. (8) button using them like native classes. Change the color value once and every use updates.",
          },
          expectedOutput: "زر بلون علامة سماوي عميق وخط عربي واضح",
        },
      },
      {
        title: {
          ar: "رموز دلالية واتجاه عربي سليم",
          en: "Semantic tokens and sound Arabic direction",
        },
        paragraphs: {
          ar: [
            "مستويان من الرموز: خام كـ--color-sky-600 ودلالي كـ--color-primary يشير إليه، و--color-background و--color-foreground يقلبان قيمتهما في .dark. المكونات تستخدم الدلالي bg-primary وbg-background فلا تحتاج dark: على كل عنصر؛ الثيم يقلب المتغيرات مرة واحدة. هكذا تعمل shadcn/ui بالضبط.",
            'RTL سليم يبدأ من html: ‏<html lang="ar" dir="rtl"> فينعكس flex وgrid والهوامش المنطقية تلقائيًا. استخدم ms/me وps/pe وstart/end وtext-start وrounded-s/e بدل الفيزيائية، وspace-x يحتاج space-x-reverse في RTL قديمًا بينما gap لا يحتاج شيئًا — سبب آخر لتفضيل gap. الأسهم والأيقونات الاتجاهية تنعكس بـrtl:-scale-x-100 عند الحاجة، بينما الشعارات والساعات لا تنعكس.',
            "الخط العربي: IBM Plex Sans Arabic أو Cairo أو Tajawal بوزنين أو ثلاثة لا أكثر لأداء التحميل، وleading أطول للنصوص، وأرقام لاتينية 0123 شائعة في واجهات عربية تقنية مع tabular-nums للجداول. اختبر واجهتك بالعربية أولًا إن كان جمهورك عربيًا؛ النص العربي أطول غالبًا فيكشف كسور التخطيط مبكرًا.",
          ],
          en: [
            "Two token levels: raw like --color-sky-600 and semantic like --color-primary pointing to it, with --color-background and --color-foreground flipping values under .dark. Components use semantic bg-primary and bg-background needing no dark: on every element; the theme flips variables once. Exactly how shadcn/ui works.",
            'Sound RTL starts at html: <html lang="ar" dir="rtl"> so flex, grid, and logical margins flip automatically. Use ms/me, ps/pe, start/end, text-start, and rounded-s/e instead of physical ones; space-x historically needed space-x-reverse in RTL while gap needs nothing — another reason to prefer gap. Directional arrows and icons flip with rtl:-scale-x-100 when needed, while logos and clocks never flip.',
            "Arabic font: IBM Plex Sans Arabic, Cairo, or Tajawal in two or three weights max for loading performance, longer leading for text, and Latin numerals 0123 common in technical Arabic UIs with tabular-nums for tables. Test your UI in Arabic first if your audience is Arabic; Arabic text is usually longer, exposing layout breaks early.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '@import "tailwindcss";\n@custom-variant dark (&:where(.dark, .dark *));\n\n@theme inline {\n  --color-background: var(--background);\n  --color-foreground: var(--foreground);\n  --color-primary: var(--primary);\n}\n\n:root {\n  --background: oklch(1 0 0);\n  --foreground: oklch(0.21 0.03 260);\n  --primary: oklch(0.55 0.15 230);\n}\n.dark {\n  --background: oklch(0.18 0.03 260);\n  --foreground: oklch(0.95 0.01 260);\n  --primary: oklch(0.7 0.13 230);\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-2) استيراد Tailwind وتفعيل dark بالكلاس. (4-8) @theme inline يربط كلاسات bg-background وtext-foreground وbg-primary بمتغيرات CSS حية. (10-14) قيم الفاتح في :root. (15-19) قيم الداكن في .dark تقلب المتغيرات نفسها. المكونات تكتب bg-background text-foreground مرة واحدة وتعمل في الوضعين بلا dark: متكررة.",
            en: "Line by line: (1-2) import Tailwind and enable class dark. (4-8) @theme inline binds bg-background, text-foreground, bg-primary classes to live CSS variables. (10-14) light values in :root. (15-19) dark values in .dark flipping the same variables. Components write bg-background text-foreground once and work in both modes with no repeated dark:.",
          },
          expectedOutput:
            "واجهة تقلب ألوانها كلها بتبديل كلاس dark واحد دون لمس المكونات",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: رمز خام أم دلالي؟",
          en: "Decision table: raw or semantic token?",
        },
        headers: {
          ar: ["الاستخدام", "المستوى", "مثال"],
          en: ["Use", "Level", "Example"],
        },
        rows: [
          {
            cellsAr: [
              "لوحة ألوان العلامة",
              "خام في @theme",
              "--color-brand-500",
            ],
            cellsEn: ["Brand palette", "raw in @theme", "--color-brand-500"],
          },
          {
            cellsAr: [
              "خلفية ونص الصفحة",
              "دلالي يقلب بالداكن",
              "bg-background text-foreground",
            ],
            cellsEn: [
              "Page background and text",
              "semantic flipping in dark",
              "bg-background text-foreground",
            ],
          },
          {
            cellsAr: [
              "زر أساسي",
              "دلالي primary",
              "bg-primary text-primary-foreground",
            ],
            cellsEn: [
              "Primary button",
              "semantic primary",
              "bg-primary text-primary-foreground",
            ],
          },
          {
            cellsAr: [
              "رسم بياني بألوان فئات",
              "خام متنوع",
              "fill-sky-500 fill-emerald-500",
            ],
            cellsEn: [
              "Chart category colors",
              "varied raw",
              "fill-sky-500 fill-emerald-500",
            ],
          },
          {
            cellsAr: ["حدود وفواصل", "دلالي border", "border-border"],
            cellsEn: [
              "Borders and dividers",
              "semantic border",
              "border-border",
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
          ar: "dark: على كل عنصر بألوان خام متناثرة: تغيير درجة واحدة بحث في مئة مكان. متغيرات دلالية تقلب مرة واحدة.",
          en: "dark: on every element with scattered raw colors: changing one shade means searching a hundred places. Semantic variables flip once.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "ml وpl وleft وtext-left في واجهة عربية: تنكسر عند قلب الاتجاه أو إضافة لغة ثانية. المنطقية من أول يوم أرخص.",
          en: "ml, pl, left, text-left in an Arabic UI: breaks on direction flip or adding a second language. Logical from day one is cheaper.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "تحميل خط عربي بعشرة أوزان: ميغابايتات تبطئ أول رسم. وزنان أو ثلاثة بصيغة woff2 وfont-display swap.",
          en: "Loading an Arabic font in ten weights: megabytes slowing first paint. Two or three weights, woff2, font-display swap.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "عرّف ثيم علامة عربي",
          en: "Define an Arabic brand theme",
        },
        prompt: {
          ar: "لون علامة بثلاث درجات وخط عربي ونقطة تحول واسعة، وزر وبطاقة يستخدمانها.",
          en: "Brand color in three shades, Arabic font, wide breakpoint, with button and card using them.",
        },
        requirements: {
          ar: ["@theme واحد", "لا قيم عشوائية في المكونات"],
          en: ["One @theme", "No arbitrary values in components"],
        },
        hint: {
          ar: "--breakpoint-3xl يضيف بادئة 3xl:.",
          en: "--breakpoint-3xl adds a 3xl: prefix.",
        },
        solution: {
          language: "html",
          code: '@theme {\n  --color-brand-100: #e0f2fe;\n  --color-brand-500: #0284c7;\n  --color-brand-700: #0369a1;\n  --font-sans: "IBM Plex Sans Arabic", sans-serif;\n  --breakpoint-3xl: 120rem;\n}',
          explanation: {
            ar: "ثلاث درجات تكفي خلفية وزرًا وhover، وخط عربي افتراضي، وبادئة شاشات عملاقة عند الحاجة.",
            en: "Three shades cover background, button, hover; Arabic default font; giant-screen prefix when needed.",
          },
        },
      },
      {
        title: {
          ar: "حوّل بطاقة فيزيائية لمنطقية",
          en: "Convert a physical card to logical",
        },
        prompt: {
          ar: "بطاقة بـml-4 وpl-6 وtext-left وleft-0 في واجهة عربية؛ حوّلها لمنطقية تعمل في الاتجاهين.",
          en: "Card with ml-4, pl-6, text-left, left-0 in an Arabic UI; convert to logical working both directions.",
        },
        requirements: {
          ar: ["ms وps وtext-start وstart", "لا فيزيائية متبقية"],
          en: ["ms, ps, text-start, start", "No physical leftovers"],
        },
        hint: {
          ar: "start هي بداية اتجاه النص.",
          en: "start is the text-direction start.",
        },
        solution: {
          language: "html",
          code: '<article class="relative ms-4 rounded-xl border border-slate-200 bg-white py-4 pe-4 ps-6 text-start">\n  <span class="absolute start-0 top-0 h-full w-1 rounded-s-xl bg-sky-500"></span>\n  <h3 class="font-bold">عنوان البطاقة</h3>\n</article>',
          explanation: {
            ar: "شريط جانبي عند بداية النص وهامش وحشوة منطقيان ينعكسان تلقائيًا بين العربية والإنجليزية.",
            en: "Side bar at text-start with logical margin and padding flipping automatically between Arabic and English.",
          },
        },
      },
    ],
    takeawaysAr: [
      "@theme يعرّف رموز العلامة فيولّد كلاساتها تلقائيًا.",
      "متغيرات دلالية تقلب بالداكن مرة واحدة بلا dark: متكررة.",
      "خصائص منطقية وdir=rtl من أول يوم أرخص من الإصلاح لاحقًا.",
    ],
    takeawaysEn: [
      "@theme defines brand tokens and auto-generates their classes.",
      "Semantic variables flip in dark once with no repeated dark:.",
      "Logical properties and dir=rtl from day one beat later fixes.",
    ],
    glossary: [
      {
        term: "Design token",
        termAr: "رمز تصميم",
        definition: {
          ar: "قيمة مسماة للون أو خط أو مسافة في نظام التصميم.",
          en: "A named color, font, or spacing value in the design system.",
        },
      },
      {
        term: "Semantic token",
        termAr: "رمز دلالي",
        definition: {
          ar: "رمز بدور كـprimary يشير لقيمة خام ويقلب بالثيم.",
          en: "A role token like primary pointing to a raw value and flipping with theme.",
        },
      },
      {
        term: "Logical properties",
        termAr: "خصائص منطقية",
        definition: {
          ar: "start/end تنعكس مع اتجاه النص بدل left/right.",
          en: "start/end flipping with text direction instead of left/right.",
        },
      },
      {
        term: "oklch",
        termAr: "فضاء لوني oklch",
        definition: {
          ar: "صيغة ألوان حديثة بإضاءة إدراكية متسقة الدرجات.",
          en: "Modern color format with perceptually consistent lightness steps.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<style type="text/tailwindcss">\n@theme {\n  --color-brand-500: #0e7490;\n  --color-brand-600: #155e75;\n  --font-sans: "IBM Plex Sans Arabic", system-ui, sans-serif;\n}\n</style>\n<button class="rounded-lg bg-brand-500 px-5 py-2.5 font-sans font-semibold text-white hover:bg-brand-600">زر بلون العلامة</button>',
    quiz: [
      {
        questionAr:
          "مكوناتك مليئة بـdark:bg-slate-900 dark:text-white في كل مكان. التبسيط النظامي؟",
        questionEn:
          "Components full of dark:bg-slate-900 dark:text-white everywhere. Systemic simplification?",
        optionsAr: [
          "حذف الوضع الداكن",
          "بحث واستبدال عند كل تغيير",
          "كلاس @apply لكل بطاقة",
          "متغيرات دلالية bg-background وtext-foreground تقلب في .dark",
        ],
        optionsEn: [
          "Remove dark mode",
          "Find-and-replace per change",
          "@apply class per card",
          "Semantic bg-background and text-foreground variables flipping under .dark",
        ],
        answer: 3,
        explanationAr:
          "القلب في المتغيرات مرة واحدة يحرر المكونات من تكرار dark:.",
        explanationEn:
          "Flipping variables once frees components from repeated dark:.",
      },
      {
        questionAr: "هامش من جهة بداية النص في واجهة ثنائية الاتجاه. الكلاس؟",
        questionEn: "Margin from text-start in a bidirectional UI. Class?",
        optionsAr: ["ms-4", "ml-4", "mr-4", "mx-4"],
        optionsEn: ["ms-4", "ml-4", "mr-4", "mx-4"],
        answer: 0,
        explanationAr: "ms منطقية تنعكس مع dir تلقائيًا.",
        explanationEn: "ms is logical and flips with dir automatically.",
      },
      {
        questionAr: "أين تعرّف --color-brand-500 ليصبح bg-brand-500 متاحًا؟",
        questionEn: "Where define --color-brand-500 so bg-brand-500 exists?",
        optionsAr: [
          "في tailwind.config.js",
          "داخل كتلة @theme في ملف CSS",
          "في متغيرات بيئة الخادم",
          "داخل كل مكوّن",
        ],
        optionsEn: [
          "In tailwind.config.js",
          "Inside an @theme block in the CSS file",
          "In server environment variables",
          "Inside every component",
        ],
        answer: 1,
        explanationAr: "v4 يولّد الكلاسات من رموز @theme مباشرة.",
        explanationEn: "v4 generates classes directly from @theme tokens.",
      },
      {
        questionAr:
          "سهم «التالي» في واجهة عربية يشير يمينًا كالإنجليزية. الإصلاح؟",
        questionEn: "Next arrow in Arabic UI points right like English. Fix?",
        optionsAr: [
          "تكبير السهم",
          "تلوينه بلون العلامة",
          "عكسه بـrtl:-scale-x-100 أو اختيار أيقونة باتجاه القراءة",
          "حذفه دائمًا",
        ],
        optionsEn: [
          "Enlarge the arrow",
          "Color it brand",
          "Flip with rtl:-scale-x-100 or pick a reading-direction icon",
          "Always delete it",
        ],
        answer: 2,
        explanationAr:
          "الأيقونات الاتجاهية تنعكس مع اتجاه القراءة؛ الشعارات لا تنعكس.",
        explanationEn:
          "Directional icons flip with reading direction; logos do not.",
      },
    ],
  },
  {
    slug: "shadcn-ui-philosophy",
    titleAr:
      "shadcn/ui: مكونات تملكها لا مكتبة تستأجرها (shadcn/ui Philosophy)",
    titleEn: "shadcn/ui Philosophy",
    summaryAr:
      "فلسفة النسخ والملكية: CLI ينسخ مصدر المكوّن لمشروعك فوق بدائيات Radix أو Base UI بلا تنسيق، وcn وcva ومتغيرات دلالية — وكلفة الصيانة المقابلة.",
    summaryEn:
      "Copy-and-own philosophy: a CLI copies component source into your project over unstyled Radix or Base UI primitives, with cn, cva, and semantic variables — and the maintenance cost in return.",
    duration: "80 دقيقة",
    source: "https://ui.shadcn.com/docs",
    prerequisitesAr: [
      "دروس استخراج المكونات والثيم والوضع الداكن؛ React أساسي.",
    ],
    prerequisitesEn: [
      "Component extraction, theme, and dark mode lessons; basic React.",
    ],
    objectivesAr: [
      "شرح لماذا shadcn/ui ليست حزمة npm للمكونات",
      "تهيئة مشروع بـinit وإضافة مكونات بـadd",
      "طبقاته: بدائيات بلا تنسيق وTailwind وcva وcn",
      "تخصيص مكون منسوخ بتعديل مصدره مباشرة",
      "موازنة الملكية مقابل عبء التحديثات اليدوية",
    ],
    objectivesEn: [
      "Explain why shadcn/ui is not an npm component package",
      "Initialize with init and add components with add",
      "Its layers: unstyled primitives, Tailwind, cva, cn",
      "Customize a copied component by editing its source",
      "Weigh ownership against manual update burden",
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
            "فلسفة النسخ والملكية: CLI ينسخ مصدر المكوّن لمشروعك فوق بدائيات Radix أو Base UI بلا تنسيق، وcn وcva ومتغيرات دلالية — وكلفة الصيانة المقابلة.",
          ],
          en: [
            "Copy-and-own philosophy: a CLI copies component source into your project over unstyled Radix or Base UI primitives, with cn, cva, and semantic variables — and the maintenance cost in return.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<button class="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-slate-400">\n  إضافة مكوّن\n</button>\n<p class="mt-3 font-mono text-sm text-slate-600">npx shadcn@latest add button</p>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) زر بمظهر shadcn/ui النموذجي: زوايا md وحشوة مضغوطة وخط صغير متوسط وحلقة تركيز — هذه كلاسات داخل ملف button.tsx في مشروعك لا داخل حزمة. (4) أمر CLI الذي نسخ ذلك الملف إليك. افتح الملف وعدّل أي كلاس وسيتغير زرّك فورًا دون انتظار إصدار مكتبة.",
            en: "Line by line: (1) a button in typical shadcn/ui look: md radius, compact padding, small medium font, focus ring — classes inside a button.tsx file in your project, not inside a package. (4) the CLI command that copied that file to you. Open the file, edit any class, and your button changes instantly without waiting for a library release.",
          },
          expectedOutput: "زر داكن مضغوط أنيق وتحته أمر إضافة المكوّن بخط أحادي",
        },
      },
      {
        title: {
          ar: "الملكية وكلفتها",
          en: "Ownership and its cost",
        },
        paragraphs: {
          ar: [
            "المكتبات التقليدية: npm install ثم import من node_modules وتخصيص عبر props ومتغيرات محدودة وتجاوزات CSS هشة. shadcn/ui يعكسها: npx shadcn@latest init يهيئ components.json ومتغيرات الثيم ودالة cn، وadd button dialog ينسخ مصدر المكونات إلى components/ui في مستودعك ويثبّت تبعياتها. من تلك اللحظة الكود كودك: عدّل، احذف أنواعًا، أضف سلوكًا، بلا إذن إصدار.",
            "تحت الغطاء ثلاث طبقات: بدائيات headless من Radix UI أو Base UI تدير السلوك والوصولية الصعبة (حبس تركيز الحوار، أسهم القوائم، aria) بلا أي تنسيق، وكلاسات Tailwind بمتغيرات دلالية --background و--primary للشكل، وcva لأنواع variant وsize وcn لدمج كلاسات المستهلك. لهذا تبدو مكوناته متسقة وقابلة لإعادة التلوين من الثيم وحده.",
            "الكلفة صريحة: لا تحديثات تلقائية؛ إصلاحات المنبع لا تصلك حتى تعيد الإضافة وتدمج فروقك يدويًا، وكل مكوّن منسوخ مسؤوليتك اختبارًا وصيانة. يناسب منتجًا بهوية خاصة وفريق يريد تحكمًا كاملًا؛ ويناسب أقل فريقًا يريد مكتبة تُحدَّث بصمت. وسجلّات registries تتيح للشركات توزيع نظام تصميمها الداخلي بنفس أمر add.",
          ],
          en: [
            "Traditional libraries: npm install, import from node_modules, customize via limited props, variables, and fragile CSS overrides. shadcn/ui inverts it: npx shadcn@latest init sets up components.json, theme variables, and the cn helper; add button dialog copies component source into components/ui in your repo and installs its dependencies. From then the code is yours: edit, delete variants, add behavior, no release permission needed.",
            "Under the hood three layers: headless primitives from Radix UI or Base UI managing hard behavior and accessibility (dialog focus trap, menu arrows, aria) with zero styling; Tailwind classes with semantic --background and --primary variables for look; cva for variant and size, cn for merging consumer classes. Hence its components look consistent and recolor from theme alone.",
            "The cost is explicit: no automatic updates; upstream fixes reach you only when you re-add and merge your diffs manually, and every copied component is your testing and maintenance responsibility. It fits a product with its own identity wanting full control; less so a team wanting a silently updating library. Registries let companies distribute their internal design system with the same add command.",
          ],
        },
        code: {
          language: "html",
          snippet:
            'npx shadcn@latest init\nnpx shadcn@latest add button dialog card\n\n// الاستيراد من مشروعك لا من حزمة:\nimport { Button } from "@/components/ui/button";\n\n<Button variant="outline" size="sm">حفظ</Button>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) init مرة واحدة: components.json ومتغيرات ثيم وcn. (2) add ينسخ ثلاثة مكونات لمشروعك ويثبّت تبعيات بدائياتها. (5) الاستيراد من @/components/ui داخل مستودعك — الدليل العملي على الملكية. (7) استخدام بأنواع variant وsize من cva. افتح button.tsx وستجد كل كلاسات الزر قابلة للتعديل المباشر.",
            en: "Line by line: (1) init once: components.json, theme variables, cn. (2) add copies three components into your project installing their primitive dependencies. (5) import from @/components/ui inside your repo — practical proof of ownership. (7) usage with cva variant and size. Open button.tsx and every button class is directly editable.",
          },
          expectedOutput:
            "ثلاثة مكونات منسوخة في مشروعك تستوردها من مجلدك وتستخدمها بأنواع جاهزة",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: shadcn أم مكتبة تقليدية؟",
          en: "Decision table: shadcn or traditional library?",
        },
        headers: {
          ar: ["الموقف", "الاختيار", "السبب"],
          en: ["Situation", "Choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "منتج بهوية بصرية خاصة وتخصيص عميق",
              "shadcn/ui",
              "المصدر عندك تعدّله بحرية",
            ],
            cellsEn: [
              "Product with own identity, deep customization",
              "shadcn/ui",
              "Source is yours to edit freely",
            ],
          },
          {
            cellsAr: [
              "فريق صغير يريد تحديثات صامتة",
              "مكتبة تقليدية",
              "npm update يكفي",
            ],
            cellsEn: [
              "Small team wanting silent updates",
              "Traditional library",
              "npm update suffices",
            ],
          },
          {
            cellsAr: [
              "نظام تصميم شركة لعدة تطبيقات",
              "shadcn registry داخلي",
              "توزيع مصدر موحد بأمر add",
            ],
            cellsEn: [
              "Company design system for many apps",
              "Internal shadcn registry",
              "Unified source distribution via add",
            ],
          },
          {
            cellsAr: [
              "مكونات معقدة الوصولية بسرعة",
              "shadcn فوق Radix/Base UI",
              "سلوك صعب جاهز ومختبر",
            ],
            cellsEn: [
              "Complex accessible components fast",
              "shadcn over Radix/Base UI",
              "Hard behavior ready and tested",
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
          ar: "تعديل مكونات منسوخة بلا توثيق الفروق عن المنبع: عند إعادة الإضافة للتحديث تضيع تعديلاتك أو تتعارض بلا خريطة. وثّق أو اجعل التخصيص في الثيم والأنواع.",
          en: "Editing copied components without documenting diffs from upstream: re-adding for updates loses or conflicts your edits with no map. Document, or customize via theme and variants.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "إضافة كل مكونات الكتالوج دفعة واحدة: عشرات الملفات والتبعيات بلا حاجة تصان كلها. أضف ما تستخدمه فقط عند الحاجة.",
          en: "Adding the whole catalog at once: dozens of files and dependencies to maintain needlessly. Add only what you use, when you need it.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "كسر بنية البدائية عند التخصيص بحذف أدوار aria أو إدارة التركيز: الشكل يبقى والوصولية تنهار. عدّل الكلاسات وحافظ على الهيكل.",
          en: "Breaking primitive structure while customizing by deleting aria roles or focus management: look remains, accessibility collapses. Edit classes, preserve structure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "هيّئ وأضف زرًا وحوارًا",
          en: "Init and add button and dialog",
        },
        prompt: {
          ar: "في مشروع Next.js مع Tailwind v4: هيّئ shadcn وأضف button وdialog واعرضهما، ووثّق الملفات التي ظهرت.",
          en: "In a Next.js project with Tailwind v4: init shadcn, add button and dialog, render them, document files that appeared.",
        },
        requirements: {
          ar: ["components.json موجود", "المكونات في components/ui"],
          en: ["components.json exists", "Components in components/ui"],
        },
        hint: {
          ar: "init يسأل عن الثيم والأسماء المستعارة.",
          en: "init asks about theme and aliases.",
        },
        solution: {
          language: "html",
          code: "npx shadcn@latest init\nnpx shadcn@latest add button dialog\n// ظهر: components.json + components/ui/button.tsx + dialog.tsx + lib/utils.ts",
          explanation: {
            ar: "الملفات الأربعة دليل النموذج: إعداد وأداة دمج ومصدران تملكهما في مستودعك.",
            en: "The four artifacts prove the model: config, merge helper, and two sources you own in your repo.",
          },
        },
      },
      {
        title: {
          ar: "خصّص زرًا منسوخًا بمسؤولية",
          en: "Customize a copied button responsibly",
        },
        prompt: {
          ar: "غيّر زوايا كل الأزرار ووزن خطها من مصدر المكوّن، ووثّق الفرق عن المنبع في تعليق أعلى الملف.",
          en: "Change all buttons' radius and font weight from component source, documenting the upstream diff in a top comment.",
        },
        requirements: {
          ar: ["تعديل في مكان واحد", "توثيق الفرق"],
          en: ["Edit in one place", "Diff documented"],
        },
        hint: {
          ar: "rounded-md إلى rounded-full تغيير هوية كامل.",
          en: "rounded-md to rounded-full is a full identity change.",
        },
        solution: {
          language: "html",
          code: '// تخصيص محلي عن المنبع: زوايا كبسولية وخط عريض (2026-12)\nconst buttonVariants = cva(\n  "inline-flex items-center justify-center rounded-full font-bold transition-colors focus-visible:ring-2",\n  { variants: { variant: { default: "bg-primary text-primary-foreground hover:bg-primary/90" } } }\n);',
          explanation: {
            ar: "تعديل سطر الأساس يغيّر كل أزرار المنتج، والتعليق يجعل دمج تحديثات المنبع لاحقًا ممكنًا.",
            en: "Editing the base line changes every product button; the comment makes merging upstream updates later feasible.",
          },
        },
      },
    ],
    takeawaysAr: [
      "shadcn/ui توزيع مصدر لا مكتبة: تنسخ المكوّن فتملكه.",
      "بدائيات Radix/Base UI للسلوك وTailwind وcva للشكل والأنواع.",
      "الملكية تعني صيانة وتحديثًا يدويًا مسؤوليتك.",
    ],
    takeawaysEn: [
      "shadcn/ui is source distribution, not a library: you copy the component and own it.",
      "Radix/Base UI primitives for behavior; Tailwind and cva for look and variants.",
      "Ownership means maintenance and manual updates are your responsibility.",
    ],
    glossary: [
      {
        term: "Headless primitive",
        termAr: "بدائية بلا تنسيق",
        definition: {
          ar: "مكوّن يدير السلوك والوصولية دون أي شكل بصري.",
          en: "Component managing behavior and accessibility with no visual style.",
        },
      },
      {
        term: "Registry",
        termAr: "سجل مكونات",
        definition: {
          ar: "مصدر JSON يصف مكونات وتبعياتها لأداة النسخ.",
          en: "JSON source describing components and dependencies for the copy CLI.",
        },
      },
      {
        term: "components.json",
        termAr: "ملف إعداد shadcn",
        definition: {
          ar: "إعدادات أداة النسخ: مسارات وثيم وأسماء مستعارة.",
          en: "Copy-tool settings: paths, theme, and aliases.",
        },
      },
      {
        term: "Open code",
        termAr: "كود مفتوح الملكية",
        definition: {
          ar: "مصدر مكوّن داخل مشروعك قابل للتعديل المباشر.",
          en: "Component source inside your project, directly editable.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<button class="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-slate-400">\n  إضافة مكوّن\n</button>\n<p class="mt-3 font-mono text-sm text-slate-600">npx shadcn@latest add button</p>',
    quiz: [
      {
        questionAr: "من أين تستورد Button في مشروع shadcn؟",
        questionEn: "Where do you import Button from in a shadcn project?",
        optionsAr: [
          "من @/components/ui/button داخل مستودعك",
          "من حزمة shadcn-ui في npm",
          "من CDN خارجي",
          "من node_modules/@shadcn",
        ],
        optionsEn: [
          "From @/components/ui/button inside your repo",
          "From the shadcn-ui npm package",
          "From an external CDN",
          "From node_modules/@shadcn",
        ],
        answer: 0,
        explanationAr: "الاستيراد المحلي هو دليل نموذج النسخ والملكية.",
        explanationEn: "Local import is the proof of the copy-and-own model.",
      },
      {
        questionAr: "إصلاح أمني صدر في مكوّن Dialog بالمنبع. كيف يصلك؟",
        questionEn:
          "A security fix shipped in upstream Dialog. How does it reach you?",
        optionsAr: [
          "npm update تلقائيًا",
          "تعيد إضافة المكوّن وتدمج فروقك يدويًا",
          "يصل مع تحديث Tailwind",
          "لا حاجة لأنه منسوخ",
        ],
        optionsEn: [
          "Automatic npm update",
          "Re-add the component and merge your diffs manually",
          "Arrives with Tailwind updates",
          "No need since it is copied",
        ],
        answer: 1,
        explanationAr: "لا تحديثات تلقائية للمصدر المنسوخ؛ هذه كلفة الملكية.",
        explanationEn:
          "No automatic updates for copied source; that is ownership's cost.",
      },
      {
        questionAr: "ما دور Radix أو Base UI تحت مكونات shadcn؟",
        questionEn: "What do Radix or Base UI do under shadcn components?",
        optionsAr: [
          "تلوين المكونات",
          "بناء CSS النهائي",
          "سلوك ووصولية صعبة بلا تنسيق: تركيز ولوحة مفاتيح وaria",
          "إدارة حالة الخادم",
        ],
        optionsEn: [
          "Coloring components",
          "Building final CSS",
          "Hard behavior and accessibility unstyled: focus, keyboard, aria",
          "Managing server state",
        ],
        answer: 2,
        explanationAr: "البدائيات للسلوك وTailwind للشكل؛ فصل مسؤوليات نظيف.",
        explanationEn:
          "Primitives for behavior, Tailwind for look; clean separation.",
      },
      {
        questionAr: "متى تفضّل مكتبة مكونات تقليدية على shadcn؟",
        questionEn: "When prefer a traditional component library over shadcn?",
        optionsAr: [
          "عند الحاجة لهوية خاصة",
          "عند استخدام React",
          "دائمًا لأنها أقدم",
          "فريق يريد تحديثات صامتة ولا يحتاج تخصيصًا عميقًا",
        ],
        optionsEn: [
          "When needing own identity",
          "When using React",
          "Always, being older",
          "Team wanting silent updates without deep customization needs",
        ],
        answer: 3,
        explanationAr: "الموازنة تحكم مقابل صيانة؛ اختر حسب فريقك ومنتجك.",
        explanationEn:
          "The trade is control versus maintenance; choose by team and product.",
      },
    ],
  },
  {
    slug: "design-systems-tokens",
    titleAr:
      "أنظمة التصميم ورموزها: اتساق على نطاق واسع (Design Systems and Tokens)",
    titleEn: "Design Systems and Tokens",
    summaryAr:
      "من كلاسات متناثرة إلى نظام: رموز خام ودلالية ومكونات، مقاييس موحدة، توثيق وحالات، وحوكمة تمنع الانحراف البصري مع نمو الفريق.",
    summaryEn:
      "From scattered classes to a system: raw, semantic, and component tokens, unified scales, documentation and states, and governance preventing visual drift as the team grows.",
    duration: "80 دقيقة",
    source: "https://tailwindcss.com/docs/theme",
    prerequisitesAr: ["دروس الثيم وshadcn والمكونات."],
    prerequisitesEn: ["Theme, shadcn, and components lessons."],
    objectivesAr: [
      "طبقات الرموز: خام ودلالي ومكوّن ومتى يستخدم كل",
      "مقاييس مسافة وحجم وزوايا وظل موحدة كقرارات نظام",
      "توثيق مكوّن بحالاته وأنواعه وأمثلة استخدام وخاطئ",
      "حوكمة: مراجعة بصرية واختبار لقطات ومنع قيم عشوائية",
      "قياس انحراف النظام وإصلاحه تدريجيًا",
    ],
    objectivesEn: [
      "Token layers: raw, semantic, component and when each applies",
      "Unified spacing, size, radius, shadow scales as system decisions",
      "Document a component with states, variants, do and don't examples",
      "Governance: visual review, snapshot tests, banning arbitrary values",
      "Measure system drift and fix it gradually",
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
            "من كلاسات متناثرة إلى نظام: رموز خام ودلالية ومكونات، مقاييس موحدة، توثيق وحالات، وحوكمة تمنع الانحراف البصري مع نمو الفريق.",
          ],
          en: [
            "From scattered classes to a system: raw, semantic, and component tokens, unified scales, documentation and states, and governance preventing visual drift as the team grows.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<div class="flex items-center gap-3 rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm">\n  <span class="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-black text-primary">س</span>\n  <div>\n    <p class="font-bold">بطاقة نظام تصميم</p>\n    <p class="text-sm text-muted-foreground">كل لون هنا رمز دلالي لا درجة خام.</p>\n  </div>\n</div>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) بطاقة بألوان دلالية: border-border وbg-card وtext-card-foreground لا درجات slate خام. (2) أيقونة بخلفية primary بشفافية 10% ونص primary. (4-5) عنوان ونص text-muted-foreground الثانوي الدلالي. أعد تلوين الثيم كله من متغيرات الرموز وستتبع البطاقة دون لمسها — هذا هو النظام.",
            en: "Line by line: (1) card in semantic colors: border-border, bg-card, text-card-foreground, no raw slate shades. (2) icon with primary at 10% opacity background and primary text. (4-5) heading and semantic muted secondary text. Recolor the whole theme from token variables and the card follows untouched — that is the system.",
          },
          expectedOutput:
            "بطاقة نظيفة بأيقونة دائرية ملونة ونصين تتغير ألوانها كلها من الثيم",
        },
      },
      {
        title: {
          ar: "من رموز إلى حوكمة",
          en: "From tokens to governance",
        },
        paragraphs: {
          ar: [
            "ثلاث طبقات رموز: خام يصف القيمة (--color-sky-600)، دلالي يصف الدور (--color-primary، --color-muted-foreground)، ومكوّن يصف موضعًا (--color-card) عند الحاجة. المكونات تستهلك الدلالي غالبًا؛ الخام للرسوم والفئات. بهذا يصبح تغيير هوية أو وضع داكن أو علامة ثانية تعديل متغيرات لا بحثًا في ألف مكوّن.",
            "المقاييس قرارات: مسافات بمضاعفات 4، أحجام خط بمقياس، زوايا من ثلاث درجات (أزرار lg وبطاقات 2xl وكبسولات full)، ظلال بمستويين. كل قيمة عشوائية جديدة دين نظام؛ امنعها بقواعد lint أو مراجعة، واسمح بها بتعليق مبرر نادر. الاتساق ليس جمالًا فقط: يقلل قرارات المطور ويسرّع المراجعة ويجعل المنتج موثوقًا بصريًا.",
            "التوثيق الحي: صفحة أو Storybook لكل مكوّن بأنواعه وحالاته الخمس وأمثلة صواب وخطأ وملاحظات وصولية وRTL. الحوكمة: مالك نظام، تغييرات رموز بمراجعة، اختبارات لقطات بصرية تلتقط الانحراف، وقياس نسبة الشاشات المبنية بمكونات النظام. النظام بلا حوكمة يتحول خلال سنة إلى متحف أنماط متناقضة.",
          ],
          en: [
            "Three token layers: raw describes value (--color-sky-600), semantic describes role (--color-primary, --color-muted-foreground), component describes place (--color-card) when needed. Components mostly consume semantic; raw serves charts and categories. Identity change, dark mode, or a second brand becomes variable editing, not searching a thousand components.",
            "Scales are decisions: spacing in multiples of 4, font sizes on a scale, radius in three steps (buttons lg, cards 2xl, pills full), shadows in two levels. Every new arbitrary value is system debt; ban it via lint rules or review, allowing rare justified comments. Consistency is not just beauty: fewer developer decisions, faster review, visually trustworthy product.",
            "Living documentation: a page or Storybook per component with variants, five states, do/don't examples, accessibility and RTL notes. Governance: a system owner, token changes under review, visual snapshot tests catching drift, and measuring the share of screens built from system components. A system without governance becomes a museum of contradictory styles within a year.",
          ],
        },
        code: {
          language: "html",
          snippet:
            "/* طبقات الرموز في ثيم واحد */\n@theme inline {\n  --color-primary: var(--primary);\n  --color-card: var(--card);\n  --color-muted-foreground: var(--muted-foreground);\n  --radius-card: 1rem;\n}\n:root { --primary: oklch(0.55 0.15 230); --card: oklch(1 0 0); --muted-foreground: oklch(0.5 0.02 260); }\n.dark { --primary: oklch(0.7 0.13 230); --card: oklch(0.21 0.03 260); --muted-foreground: oklch(0.7 0.02 260); }",
          explanation: {
            ar: "شرح سطرًا سطرًا: (2-7) ربط كلاسات دلالية bg-primary وbg-card وtext-muted-foreground وrounded-card بمتغيرات. (8) قيم الفاتح. (9) قيم الداكن للمتغيرات نفسها. المكونات لا تعرف درجات خامًا؛ النظام وحده يعرف القيم ويقلبها. تغيير العلامة أو إضافة ثيم ثالث يحدث هنا فقط.",
            en: "Line by line: (2-7) binding semantic bg-primary, bg-card, text-muted-foreground, rounded-card classes to variables. (8) light values. (9) dark values for the same variables. Components know no raw shades; only the system knows values and flips them. Brand change or a third theme happens here only.",
          },
          expectedOutput:
            "ثيم واحد يلوّن كل المكونات في الوضعين من متغيرات دلالية",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي طبقة رمز؟",
          en: "Decision table: which token layer?",
        },
        headers: {
          ar: ["الاستخدام", "الطبقة", "مثال"],
          en: ["Use", "Layer", "Example"],
        },
        rows: [
          {
            cellsAr: ["لوحة ألوان أساسية", "خام", "--color-sky-600"],
            cellsEn: ["Base palette", "raw", "--color-sky-600"],
          },
          {
            cellsAr: [
              "زر وخلفية ونص ثانوي",
              "دلالي",
              "bg-primary, text-muted-foreground",
            ],
            cellsEn: [
              "Button, background, secondary text",
              "semantic",
              "bg-primary, text-muted-foreground",
            ],
          },
          {
            cellsAr: [
              "سطح بطاقة يختلف عن الصفحة",
              "مكوّن",
              "bg-card text-card-foreground",
            ],
            cellsEn: [
              "Card surface differing from page",
              "component",
              "bg-card text-card-foreground",
            ],
          },
          {
            cellsAr: ["ألوان فئات رسم بياني", "خام متنوع", "fill-emerald-500"],
            cellsEn: [
              "Chart category colors",
              "varied raw",
              "fill-emerald-500",
            ],
          },
          {
            cellsAr: [
              "حالة خطر ونجاح",
              "دلالي حالة",
              "bg-destructive, text-success",
            ],
            cellsEn: [
              "Danger and success states",
              "semantic state",
              "bg-destructive, text-success",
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
          ar: "قيم عشوائية تتسلل لكل شاشة p-[18px] وrounded-[10px] وألوان hex: بعد سنة لا نظام بل فوضى موثقة. منع ومراجعة من أول شهر.",
          en: "Arbitrary values creeping into every screen p-[18px], rounded-[10px], hex colors: after a year no system, just documented chaos. Ban and review from month one.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "توثيق في ملف تصميم منفصل ينحرف عن الكود فورًا. التوثيق الحي من المكونات نفسها Storybook أو صفحة داخلية يبقى صادقًا.",
          en: "Documentation in a separate design file drifting from code immediately. Living docs from the components themselves, Storybook or an internal page, stay truthful.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "نظام بلا مالك ولا مراجعة تغييرات رموز: كل فريق يضيف درجته الخاصة. مالك ومراجعة واختبار لقطات حد أدنى للحوكمة.",
          en: "System with no owner and no token-change review: every team adds its own shade. An owner, review, and snapshot tests are minimum governance.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "صمّم رموز منتج صغير",
          en: "Design tokens for a small product",
        },
        prompt: {
          ar: "رموز دلالية كاملة لمنتج تعليمي: خلفية وسطح وأساسي وثانوي وحدود وحالات، بقيم فاتحة وداكنة.",
          en: "Complete semantic tokens for a learning product: background, surface, primary, muted, border, states, light and dark values.",
        },
        requirements: {
          ar: ["دلالي لا خام في المكونات", "قيمتان لكل رمز"],
          en: ["Semantic, not raw, in components", "Two values per token"],
        },
        hint: {
          ar: "ابدأ بثمانية رموز فقط.",
          en: "Start with eight tokens only.",
        },
        solution: {
          language: "html",
          code: ":root {\n  --background: oklch(0.99 0.005 260); --foreground: oklch(0.21 0.03 260);\n  --card: oklch(1 0 0); --primary: oklch(0.55 0.15 230);\n  --muted-foreground: oklch(0.5 0.02 260); --border: oklch(0.9 0.01 260);\n  --success: oklch(0.6 0.15 160); --destructive: oklch(0.58 0.2 25);\n}\n.dark {\n  --background: oklch(0.16 0.03 260); --foreground: oklch(0.95 0.01 260);\n  --card: oklch(0.21 0.03 260); --primary: oklch(0.7 0.13 230);\n  --muted-foreground: oklch(0.7 0.02 260); --border: oklch(0.3 0.03 260);\n  --success: oklch(0.7 0.14 160); --destructive: oklch(0.68 0.18 25);\n}",
          explanation: {
            ar: "ثمانية رموز تغطي منتجًا كاملًا في وضعيه؛ كل مكوّن يستهلك الدلالي فقط.",
            en: "Eight tokens cover a whole product in both modes; every component consumes semantic only.",
          },
        },
      },
      {
        title: {
          ar: "وثّق مكوّن زر نظاميًا",
          en: "Document a system button",
        },
        prompt: {
          ar: "صفحة توثيق زر بأنواعه وأحجامه وحالاته ومثال صواب وخطأ وملاحظة وصولية وRTL.",
          en: "Button documentation page with variants, sizes, states, do/don't example, accessibility and RTL notes.",
        },
        requirements: {
          ar: ["حالات خمس معروضة", "صواب وخطأ بصريان"],
          en: ["Five states shown", "Visual do and don't"],
        },
        hint: {
          ar: "اعرض disabled وloading لا الأساسي فقط.",
          en: "Show disabled and loading, not just base.",
        },
        solution: {
          language: "html",
          code: '<section class="space-y-4 rounded-2xl border border-border bg-card p-6">\n  <h2 class="font-black">زر Button</h2>\n  <div class="flex flex-wrap gap-3">\n    <button class="rounded-lg bg-primary px-5 py-2.5 font-semibold text-white">أساسي</button>\n    <button disabled class="rounded-lg bg-primary px-5 py-2.5 font-semibold text-white opacity-50">معطل</button>\n  </div>\n  <p class="text-sm text-muted-foreground">صواب: أساسي واحد لكل سياق. خطأ: أساسيان متنافسان. وصولية: حلقة focus-visible ومساحة لمس 44px. RTL: أيقونة الاتجاه تنعكس.</p>\n</section>',
          explanation: {
            ar: "توثيق حي من المكوّن نفسه يبقى صادقًا ويعلّم القرار لا الشكل فقط.",
            en: "Living documentation from the component itself stays truthful and teaches decisions, not just look.",
          },
        },
      },
    ],
    takeawaysAr: [
      "رموز خام للقيم ودلالية للأدوار ومكونات تستهلك الدلالي.",
      "مقاييس موحدة وقيم عشوائية ممنوعة إلا بمبرر.",
      "نظام بلا مالك وتوثيق حي وحوكمة ينحرف حتمًا.",
    ],
    takeawaysEn: [
      "Raw tokens for values, semantic for roles; components consume semantic.",
      "Unified scales; arbitrary values banned except justified.",
      "A system without owner, living docs, and governance inevitably drifts.",
    ],
    glossary: [
      {
        term: "Design system",
        termAr: "نظام تصميم",
        definition: {
          ar: "رموز ومكونات وقواعد وتوثيق يوحد منتجًا كاملًا.",
          en: "Tokens, components, rules, and docs unifying a whole product.",
        },
      },
      {
        term: "Visual drift",
        termAr: "انحراف بصري",
        definition: {
          ar: "تباعد تدريجي بين شاشات المنتج عن نظامه الموحد.",
          en: "Gradual divergence of product screens from their unified system.",
        },
      },
      {
        term: "Snapshot test",
        termAr: "اختبار لقطة",
        definition: {
          ar: "مقارنة صورة مكوّن بمرجع لالتقاط تغير بصري غير مقصود.",
          en: "Comparing a component image to a reference to catch unintended visual change.",
        },
      },
      {
        term: "Governance",
        termAr: "حوكمة النظام",
        definition: {
          ar: "ملكية ومراجعة وقواعد تحفظ اتساق نظام التصميم.",
          en: "Ownership, review, and rules preserving design-system consistency.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<div class="flex items-center gap-3 rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm">\n  <span class="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-black text-primary">س</span>\n  <div>\n    <p class="font-bold">بطاقة نظام تصميم</p>\n    <p class="text-sm text-muted-foreground">كل لون هنا رمز دلالي لا درجة خام.</p>\n  </div>\n</div>',
    quiz: [
      {
        questionAr:
          "زرّك يستخدم bg-sky-600 في مئة مكان والعلامة تغيرت للأخضر. درس النظام؟",
        questionEn:
          "Your button uses bg-sky-600 in a hundred places and brand turned green. System lesson?",
        optionsAr: [
          "بحث واستبدال أسرع",
          "كان يجب أن يكون bg-primary دلاليًا يُغيَّر من متغير واحد",
          "ألوان أكثر في اللوحة",
          "حذف الأزرار",
        ],
        optionsEn: [
          "Faster find-and-replace",
          "It should have been semantic bg-primary changed from one variable",
          "More palette colors",
          "Delete buttons",
        ],
        answer: 1,
        explanationAr: "الدلالي يفصل دور اللون عن قيمته فيتغير مركزيًا.",
        explanationEn:
          "Semantic separates color role from value for central change.",
      },
      {
        questionAr:
          "مطور يضيف p-[18px] وrounded-[10px] في كل شاشة. حكم الحوكمة؟",
        questionEn:
          "Developer adds p-[18px] and rounded-[10px] on every screen. Governance verdict?",
        optionsAr: [
          "حرية إبداعية مشجعة",
          "صحيح إن بدا جميلًا",
          "دين نظام؛ قرّب للمقياس أو اقترح درجة جديدة بمراجعة",
          "يُمنع فقط في الجوال",
        ],
        optionsEn: [
          "Encouraged creative freedom",
          "Fine if it looks good",
          "System debt; round to scale or propose a new step under review",
          "Banned only on mobile",
        ],
        answer: 2,
        explanationAr:
          "القيم العشوائية المتكررة تهدم الاتساق الذي بُني النظام لأجله.",
        explanationEn:
          "Repeated arbitrary values destroy the consistency the system exists for.",
      },
      {
        questionAr:
          "توثيق نظامك في ملف تصميم لم يُحدَّث منذ سنة والمكونات تغيرت. الإصلاح؟",
        questionEn:
          "System docs in a design file untouched for a year while components changed. Fix?",
        optionsAr: [
          "تذكير سنوي بالتحديث",
          "حذف التوثيق",
          "توثيق أطول في الملف نفسه",
          "توثيق حي مولّد من المكونات نفسها كـStorybook",
        ],
        optionsEn: [
          "Annual update reminder",
          "Delete documentation",
          "Longer docs in the same file",
          "Living documentation generated from the components themselves, like Storybook",
        ],
        answer: 3,
        explanationAr: "التوثيق المنفصل ينحرف؛ الحي من المصدر يبقى صادقًا.",
        explanationEn: "Separate docs drift; living source docs stay truthful.",
      },
      {
        questionAr: "أي رمز أنسب لنص ثانوي في كل الشاشات؟",
        questionEn: "Which token fits secondary text across all screens?",
        optionsAr: [
          "text-muted-foreground دلالي يقلب بالثيم",
          "text-slate-500 خام دائمًا",
          "text-gray-400 في الفاتح فقط",
          "لون عشوائي لكل شاشة",
        ],
        optionsEn: [
          "Semantic text-muted-foreground flipping with theme",
          "Always raw text-slate-500",
          "text-gray-400 in light only",
          "Arbitrary color per screen",
        ],
        answer: 0,
        explanationAr: "الدور الثانوي رمز دلالي واحد يخدم الوضعين والعلامات.",
        explanationEn:
          "The secondary role is one semantic token serving both modes and brands.",
      },
    ],
  },
  {
    slug: "performance-css-size",
    titleAr: "الأداء وحجم CSS: توليد ما يُستخدم فقط (Performance and CSS Size)",
    titleEn: "Performance and CSS Size",
    summaryAr:
      "كيف يكتشف Tailwind v4 الكلاسات تلقائيًا ويولّد قواعدها فقط، وخطر أسماء الكلاسات الديناميكية، و@source والقائمة الآمنة وقياس الحجم الحقيقي.",
    summaryEn:
      "How Tailwind v4 auto-detects classes and generates only their rules, the dynamic class-name trap, @source and safelisting, and measuring real size.",
    duration: "75 دقيقة",
    source: "https://tailwindcss.com/docs/detecting-classes-in-source-files",
    prerequisitesAr: ["درس الإعداد؛ فهم البناء والإنتاج أساسيًا."],
    prerequisitesEn: ["Setup lesson; basic build/production understanding."],
    objectivesAr: [
      "شرح اكتشاف المصدر التلقائي في v4 وتوليد المستخدم فقط",
      "تجنب بناء أسماء كلاسات ديناميكيًا بدمج سلاسل",
      "توجيه الاكتشاف بـ@source واستثناء مسارات",
      "قائمة آمنة بـ@source inline لحالات مولّدة خادميًا",
      "قياس حجم CSS المضغوط والحكم على تضخمه",
    ],
    objectivesEn: [
      "Explain v4 automatic source detection and used-only generation",
      "Avoid building class names dynamically by string concatenation",
      "Direct detection with @source and exclude paths",
      "Safelist with @source inline for server-generated cases",
      "Measure gzipped CSS size and judge bloat",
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
            "كيف يكتشف Tailwind v4 الكلاسات تلقائيًا ويولّد قواعدها فقط، وخطر أسماء الكلاسات الديناميكية، و@source والقائمة الآمنة وقياس الحجم الحقيقي.",
          ],
          en: [
            "How Tailwind v4 auto-detects classes and generates only their rules, the dynamic class-name trap, @source and safelisting, and measuring real size.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<div class="rounded-xl bg-emerald-600 p-4 font-bold text-white">كلاس مستخدم = قاعدة مولّدة</div>\n<p class="mt-2 text-sm text-slate-600">آلاف الكلاسات المتاحة في Tailwind لا تصل المتصفح؛ فقط ما كتبته هنا.</p>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) بطاقة بكلاسات مستخدمة فعلًا ستُولَّد قواعدها في CSS الناتج. (2) بقية مكتبة الكلاسات الضخمة لا تُشحن إطلاقًا. لهذا ملف CSS إنتاجي نموذجي عشرات الكيلوبايتات مضغوطًا رغم آلاف الأدوات المتاحة؛ تدفع ثمن ما تستخدمه فقط.",
            en: "Line by line: (1) a card whose actually-used classes will generate rules in output CSS. (2) the rest of the huge class library never ships. Hence a typical production CSS file is tens of kilobytes gzipped despite thousands of available utilities; you pay only for what you use.",
          },
          expectedOutput: "بطاقة خضراء ونص يشرح أن غير المستخدم لا يصل المتصفح",
        },
      },
      {
        title: {
          ar: "اكتشاف المصدر وفخ الديناميكية",
          en: "Source detection and the dynamism trap",
        },
        paragraphs: {
          ar: [
            'في v4 الاكتشاف تلقائي: يمسح ملفات المشروع نصيًا (لا ينفّذ كودك) باحثًا عن سلاسل تشبه أسماء كلاسات كاملة، ويولّد قاعدة لكل ما وجده، متجاهلًا .gitignore وملفات ثنائية. لا مصفوفة content كما في v3. إن عاشت قوالبك خارج الجذر أو في حزمة node_modules لمكوّنات، وجّهه بـ@source "../shared" صراحة، واستثنِ بـ@source not "..." مسارات تولّد إيجابيات كاذبة.',
            "الفخ الأشهر: بناء اسم الكلاس بدمج سلاسل مثل bg-${color}-500 أو 'text-' + size. الماسح نصي لا ينفّذ JavaScript فلا يرى الاسم الكامل أبدًا ولا يولّد قاعدته، فيختفي التنسيق بصمت في الإنتاج بينما يعمل صدفة في التطوير إن ظهر الاسم كاملًا في مكان آخر. الحل خريطة أسماء كاملة: { red: 'bg-red-500', green: 'bg-emerald-500' } يراها الماسح كلها.",
            'حالات مولّدة من خادم أو CMS بأسماء لا توجد في مصدرك: @source inline("bg-red-500 bg-emerald-500") قائمة آمنة صريحة، وتدعم توسع أقواس مثل bg-{red,emerald}-{100,500}. قِس الناتج مضغوطًا gzip أو brotli لا خامًا؛ وقارن قبل/بعد إضافة مكتبة مكونات. وتذكّر أن Play CDN يشحن المترجم كله فهو نقيض الأداء إنتاجيًا.',
          ],
          en: [
            'In v4 detection is automatic: it scans project files as text (never executes your code) hunting strings resembling complete class names, generating a rule for each found, ignoring .gitignore and binary files. No content array as in v3. If templates live outside the root or in a component package in node_modules, point it explicitly with @source "../shared", and exclude false-positive paths with @source not "...".',
            "The famous trap: building class names by concatenation like bg-${color}-500 or 'text-' + size. The scanner is textual and never runs JavaScript, so it never sees the full name and generates no rule; styling silently vanishes in production while accidentally working in development if the full name appeared elsewhere. Fix with a full-name map: { red: 'bg-red-500', green: 'bg-emerald-500' } which the scanner sees entirely.",
            'Server- or CMS-generated cases with names absent from your source: @source inline("bg-red-500 bg-emerald-500") is an explicit safelist, supporting brace expansion like bg-{red,emerald}-{100,500}. Measure output gzipped or brotli, not raw; compare before/after adding a component library. And the Play CDN ships the whole compiler — the opposite of production performance.',
          ],
        },
        code: {
          language: "html",
          snippet:
            '// خطأ: الماسح لا يرى الاسم الكامل أبدًا\nconst cls = `bg-${color}-500`;\n\n// صواب: أسماء كاملة في خريطة يراها الماسح\nconst colors = {\n  red: "bg-red-500 hover:bg-red-600",\n  green: "bg-emerald-500 hover:bg-emerald-600",\n  blue: "bg-sky-500 hover:bg-sky-600",\n};\n<button className={colors[color]}>حفظ</button>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (2) دمج سلاسل ينتج اسمًا وقت التشغيل لا وجود له نصيًا في المصدر فلا قاعدة له. (5-9) خريطة أسماء كاملة مكتوبة حرفيًا فيمسحها Tailwind ويولّد قواعدها الست كلها. (10) الاختيار من الخريطة آمن إنتاجيًا. قاعدة ذهبية: كل كلاس يجب أن يظهر كاملًا كنص في مصدرك.",
            en: "Line by line: (2) concatenation produces a runtime name absent textually from source, so no rule exists. (5-9) a map of full names written literally; Tailwind scans and generates all six rules. (10) choosing from the map is production-safe. Golden rule: every class must appear complete as text in your source.",
          },
          expectedOutput:
            "أزرار ملونة تعمل في الإنتاج لأن أسماء كلاساتها كاملة في المصدر",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: كلاس لا يعمل في الإنتاج؟",
          en: "Decision table: class broken in production?",
        },
        headers: {
          ar: ["العرض", "السبب المرجح", "الإصلاح"],
          en: ["Symptom", "Likely cause", "Fix"],
        },
        rows: [
          {
            cellsAr: [
              "لون ديناميكي يختفي إنتاجيًا",
              "اسم مبني بدمج سلاسل",
              "خريطة أسماء كاملة",
            ],
            cellsEn: [
              "Dynamic color vanishes in production",
              "Name built by concatenation",
              "Full-name map",
            ],
          },
          {
            cellsAr: [
              "مكونات حزمة خارجية بلا تنسيق",
              "خارج اكتشاف المصدر",
              "@source لمسار الحزمة",
            ],
            cellsEn: [
              "External package components unstyled",
              "Outside source detection",
              "@source to package path",
            ],
          },
          {
            cellsAr: [
              "كلاسات CMS لا تولّد",
              "لا توجد في مصدرك",
              "@source inline قائمة آمنة",
            ],
            cellsEn: [
              "CMS classes not generated",
              "Absent from your source",
              "@source inline safelist",
            ],
          },
          {
            cellsAr: [
              "CSS ضخم غير متوقع",
              "قائمة آمنة مفرطة أو @apply كثير",
              "قياس مضغوط وتقليص",
            ],
            cellsEn: [
              "Unexpectedly huge CSS",
              "Excessive safelist or much @apply",
              "Measure gzipped and trim",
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
          ar: "بناء أسماء كلاسات بدمج سلاسل واكتشاف الكسر في الإنتاج فقط: اختبر بناء الإنتاج محليًا قبل النشر دائمًا.",
          en: "Building class names by concatenation and discovering breakage only in production: always test the production build locally before deploying.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "قائمة آمنة تشمل كل الألوان وكل الدرجات احتياطًا: آلاف القواعد الميتة تعيد تضخم CSS الذي جاء Tailwind لحله. حدّد ما يُولّد فعلًا.",
          en: "Safelist covering all colors and shades just in case: thousands of dead rules recreating the CSS bloat Tailwind exists to solve. Specify what is actually generated.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "الحكم على حجم CSS خامًا بلا ضغط أو مقارنة: المضغوط gzip هو ما يدفعه الزائر فعلًا على الشبكة.",
          en: "Judging CSS size raw without compression or comparison: gzipped is what visitors actually pay on the network.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أصلح لونًا ديناميكيًا مكسورًا",
          en: "Fix a broken dynamic color",
        },
        prompt: {
          ar: "شارة حالة بلون من قاعدة بيانات بدمج سلاسل؛ حوّلها لخريطة أسماء كاملة آمنة إنتاجيًا.",
          en: "Status badge colored from a database via concatenation; convert to a production-safe full-name map.",
        },
        requirements: {
          ar: ["أسماء كاملة حرفيًا", "حالة افتراضية آمنة"],
          en: ["Literal full names", "Safe default case"],
        },
        hint: {
          ar: "الخريطة تشمل hover أيضًا إن لزم.",
          en: "Map includes hover too if needed.",
        },
        solution: {
          language: "html",
          code: 'const badgeColors = {\n  success: "bg-emerald-100 text-emerald-800",\n  warning: "bg-amber-100 text-amber-800",\n  danger: "bg-rose-100 text-rose-800",\n};\n<span className={badgeColors[status] ?? badgeColors.warning}>{label}</span>',
          explanation: {
            ar: "كل اسم كامل في المصدر فيُولَّد؛ وقيمة غير معروفة تقع على تحذير آمن لا فراغ.",
            en: "Every name is complete in source so generated; unknown values fall back to safe warning, not emptiness.",
          },
        },
      },
      {
        title: {
          ar: "وجّه الاكتشاف لحزمة مكونات",
          en: "Point detection at a component package",
        },
        prompt: {
          ar: "مكوناتك المشتركة في ../shared-ui خارج جذر التطبيق وكلاساتها لا تولّد. أصلح بلا نقل الملفات.",
          en: "Shared components in ../shared-ui outside the app root; their classes do not generate. Fix without moving files.",
        },
        requirements: {
          ar: ["@source صريح", "استثناء اختبارات الحزمة"],
          en: ["Explicit @source", "Exclude package tests"],
        },
        hint: {
          ar: "@source في ملف CSS الرئيسي.",
          en: "@source goes in the main CSS file.",
        },
        solution: {
          language: "html",
          code: '@import "tailwindcss";\n@source "../shared-ui/src";\n@source not "../shared-ui/src/**/*.test.tsx";',
          explanation: {
            ar: "الماسح يشمل مصدر الحزمة المشتركة ويستثني اختباراتها فتُولَّد كلاسات مكوناتها فقط.",
            en: "Scanner includes shared package source and excludes its tests, generating only its component classes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Tailwind يولّد قواعد المستخدم فقط بمسح نصي للمصدر.",
      "كل كلاس يجب أن يظهر كاملًا كنص؛ الدمج الديناميكي يكسره.",
      "@source للتوجيه و@source inline لقائمة آمنة محدودة.",
    ],
    takeawaysEn: [
      "Tailwind generates only used rules via textual source scanning.",
      "Every class must appear complete as text; dynamic concatenation breaks it.",
      "@source directs detection; @source inline is a bounded safelist.",
    ],
    glossary: [
      {
        term: "Source detection",
        termAr: "اكتشاف المصدر",
        definition: {
          ar: "مسح ملفات المشروع نصيًا بحثًا عن أسماء كلاسات كاملة.",
          en: "Textually scanning project files for complete class names.",
        },
      },
      {
        term: "Safelist",
        termAr: "قائمة آمنة",
        definition: {
          ar: "كلاسات تفرض توليدها رغم غيابها عن المصدر.",
          en: "Classes forced to generate despite absence from source.",
        },
      },
      {
        term: "Tree-shaking CSS",
        termAr: "تقليم CSS",
        definition: {
          ar: "حذف القواعد غير المستخدمة من الناتج النهائي.",
          en: "Removing unused rules from final output.",
        },
      },
      {
        term: "Gzip size",
        termAr: "حجم مضغوط",
        definition: {
          ar: "حجم الملف بعد ضغط الشبكة وهو ما يدفعه الزائر.",
          en: "File size after network compression, what visitors pay.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<div class="rounded-xl bg-emerald-600 p-4 font-bold text-white">كلاس مستخدم = قاعدة مولّدة</div>\n<p class="mt-2 text-sm text-slate-600">آلاف الكلاسات المتاحة في Tailwind لا تصل المتصفح؛ فقط ما كتبته هنا.</p>',
    quiz: [
      {
        questionAr: "bg-${color}-500 يعمل تطويرًا ويختفي إنتاجيًا. السبب؟",
        questionEn:
          "bg-${color}-500 works in dev, vanishes in production. Cause?",
        optionsAr: [
          "المتصفح يمنع الألوان الديناميكية",
          "الإنتاج يضغط الألوان",
          "الماسح النصي لا يرى الاسم الكامل فلا يولّد قاعدته",
          "خطأ في قاعدة البيانات",
        ],
        optionsEn: [
          "Browsers block dynamic colors",
          "Production compresses colors",
          "Textual scanner never sees the full name, so generates no rule",
          "Database error",
        ],
        answer: 2,
        explanationAr: "الاكتشاف نصي لا تنفيذي؛ الخريطة الكاملة هي الحل.",
        explanationEn:
          "Detection is textual, not execution; full-name map is the fix.",
      },
      {
        questionAr: "مكونات حزمة مشتركة خارج الجذر بلا تنسيق. الإصلاح؟",
        questionEn: "Shared package components outside root unstyled. Fix?",
        optionsAr: [
          "نسخ المكونات داخل التطبيق",
          "Play CDN في الإنتاج",
          "@apply لكل كلاس",
          "@source يشير لمسار مصدر الحزمة في CSS الرئيسي",
        ],
        optionsEn: [
          "Copy components into the app",
          "Play CDN in production",
          "@apply for every class",
          "@source pointing to the package source path in main CSS",
        ],
        answer: 3,
        explanationAr: "توجيه الماسح لمصدر إضافي صراحة يحلها دون نقل.",
        explanationEn:
          "Explicitly pointing the scanner at extra source solves it without moving.",
      },
      {
        questionAr: "قائمة آمنة بكل ألوان اللوحة ودرجاتها احتياطًا. الحكم؟",
        questionEn:
          "Safelist with every palette color and shade just in case. Verdict?",
        optionsAr: [
          "تضخم CSS بقواعد ميتة؛ حدّد ما يُولّد فعلًا فقط",
          "أمان مهني مطلوب",
          "لا أثر على الحجم",
          "مطلوب في v4",
        ],
        optionsEn: [
          "CSS bloat with dead rules; specify only what is actually generated",
          "Required professional safety",
          "No size effect",
          "Required in v4",
        ],
        answer: 0,
        explanationAr: "القائمة الآمنة استثناء محدود لا تأمين شامل.",
        explanationEn:
          "Safelist is a bounded exception, not blanket insurance.",
      },
      {
        questionAr: "كيف تحكم على حجم CSS إنتاجك بصدق؟",
        questionEn: "How do you honestly judge your production CSS size?",
        optionsAr: [
          "عدد أسطر ملف CSS",
          "قياسه مضغوطًا gzip/brotli ومقارنته قبل وبعد التغييرات",
          "حجم مجلد node_modules",
          "عدد الكلاسات في HTML",
        ],
        optionsEn: [
          "CSS file line count",
          "Measure gzipped/brotli and compare before/after changes",
          "node_modules folder size",
          "Class count in HTML",
        ],
        answer: 1,
        explanationAr: "المضغوط على الشبكة هو كلفة الزائر الحقيقية.",
        explanationEn: "Compressed on the network is the visitor's real cost.",
      },
    ],
  },
  {
    slug: "accessibility-with-tailwind",
    titleAr:
      "إمكانية الوصول بـTailwind: واجهة للجميع (Accessibility with Tailwind)",
    titleEn: "Accessibility with Tailwind",
    summaryAr:
      "تركيز مرئي وsr-only وتباين وأهداف لمس وحركة مقللة ودلالات HTML: كلاسات Tailwind في خدمة WCAG لا ضدها.",
    summaryEn:
      "Visible focus, sr-only, contrast, touch targets, reduced motion, and HTML semantics: Tailwind classes serving WCAG, not fighting it.",
    duration: "80 دقيقة",
    source: "https://tailwindcss.com/docs/screen-readers",
    prerequisitesAr: ["دروس الحالات والنماذج والحركة."],
    prerequisitesEn: ["States, forms, and motion lessons."],
    objectivesAr: [
      "مؤشر تركيز مرئي لكل عنصر تفاعلي بـfocus-visible",
      "نص لقارئ الشاشة فقط بـsr-only وروابط تخطٍّ",
      "تباين WCAG وعدم نقل معنى باللون وحده",
      "أهداف لمس ومسافات كافية وترتيب تركيز منطقي",
      "اختبار لوحة مفاتيح وقارئ شاشة وتكبير 200%",
    ],
    objectivesEn: [
      "Visible focus indicator for every interactive element via focus-visible",
      "Screen-reader-only text with sr-only and skip links",
      "WCAG contrast and never conveying meaning by color alone",
      "Adequate touch targets, spacing, and logical focus order",
      "Test keyboard, screen reader, and 200% zoom",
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
            "تركيز مرئي وsr-only وتباين وأهداف لمس وحركة مقللة ودلالات HTML: كلاسات Tailwind في خدمة WCAG لا ضدها.",
          ],
          en: [
            "Visible focus, sr-only, contrast, touch targets, reduced motion, and HTML semantics: Tailwind classes serving WCAG, not fighting it.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-sky-600 focus:px-4 focus:py-2 focus:text-white">\n  تخطَّ إلى المحتوى\n</a>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) رابط تخطٍّ مخفي بصريًا بـsr-only لكنه أول ما يصله Tab، وعند تركيزه focus:not-sr-only يظهر في أعلى الصفحة بزر أزرق واضح. مستخدم لوحة المفاتيح يقفز للمحتوى بدل عبور التنقل كله في كل صفحة. ضعه أول عنصر في body وهدف #main على المحتوى الرئيسي.",
            en: "Line by line: (1) skip link visually hidden with sr-only but first reached by Tab; on focus, focus:not-sr-only reveals it at page top as a clear blue button. Keyboard users jump to content instead of tabbing through all navigation on every page. Place it first in body targeting #main on main content.",
          },
          expectedOutput: "رابط تخطٍّ يظهر فقط عند أول ضغطة Tab في أعلى الصفحة",
        },
      },
      {
        title: {
          ar: "الدلالات أولًا والكلاسات في خدمتها",
          en: "Semantics first, classes serving them",
        },
        paragraphs: {
          ar: [
            "Tailwind لا يصلح HTML سيئًا: div بحدث نقر ليس زرًا مهما جمّلته؛ استخدم button وa وnav وmain وlabel وh1-h6 بترتيب منطقي، والكلاسات للشكل فقط. عناوين بلا قفز مستويات، وروابط بنص وصفي لا «اضغط هنا»، وصور بـalt وصفي أو فارغ للزخرفية، وأيقونات aria-hidden مع نص sr-only أو aria-label على الزر.",
            "التباين: نص عادي 4.5:1 على الأقل وكبير 3:1 وفق WCAG AA؛ درجات 500 فأغمق على الأبيض للنص الصغير غالبًا آمنة و400 محفوفة. لا معنى باللون وحده: خطأ أحمر مع أيقونة ونص، ورابط داخل فقرة بتحته خط لا لون فقط. أهداف لمس 44px ومسافة بينها تمنع النقر الخاطئ، ونص قابل للتكبير 200% دون كسر بفضل وحدات rem في المقاييس.",
            "الحركة والوميض: motion-safe للحركات الزخرفية، ولا محتوى يومض أكثر من ثلاث مرات بالثانية. اختبر بلا ماوس: Tab عبر الصفحة كلها وترتيب منطقي ومؤشر ظاهر دائمًا وEscape يغلق النوافذ. وقارئ شاشة واحد على الأقل قبل الإطلاق؛ الوصولية المختبرة لا المفترضة.",
          ],
          en: [
            "Tailwind cannot fix bad HTML: a clickable div is not a button however beautified; use button, a, nav, main, label, and h1-h6 in logical order, classes for look only. Headings without level skips, links with descriptive text not 'click here', images with descriptive alt or empty for decorative, icons aria-hidden with sr-only text or aria-label on the button.",
            "Contrast: body text at least 4.5:1, large 3:1 per WCAG AA; shades 500 and darker on white are usually safe for small text, 400 is risky. No meaning by color alone: red error with icon and text, in-paragraph links underlined not color-only. 44px touch targets with spacing prevent mis-taps, and text zoomable to 200% without breaking thanks to rem-based scales.",
            "Motion and flashing: motion-safe for decorative animation, and no content flashing more than three times per second. Test without a mouse: Tab through the whole page with logical order, always-visible indicator, Escape closing dialogs. And at least one screen reader before launch; tested accessibility, not assumed.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<button class="relative rounded-full p-2.5 text-slate-600 transition hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-sky-500" aria-label="الإشعارات، 3 غير مقروءة">\n  <span aria-hidden="true" class="text-xl">🔔</span>\n  <span aria-hidden="true" class="absolute end-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white">3</span>\n</button>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) زر أيقونة بمساحة لمس p-2.5 وحلقة تركيز وaria-label يصف الفعل والعدد معًا لقارئ الشاشة. (2) أيقونة aria-hidden فلا تُقرأ رموزًا غامضة. (3) شارة عدد aria-hidden لأن العدد داخل التسمية أصلًا فلا تكرار. بصريًا جرس بشارة حمراء، وسمعيًا جملة واحدة واضحة.",
            en: "Line by line: (1) icon button with p-2.5 touch area, focus ring, and aria-label describing action and count together for screen readers. (2) icon aria-hidden so no cryptic symbols are read. (3) count badge aria-hidden because the count is already in the label, no duplication. Visually a bell with red badge; audibly one clear sentence.",
          },
          expectedOutput:
            "زر جرس بشارة عدد حمراء يقرأه قارئ الشاشة إشعارات ثلاث غير مقروءة",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: فحص وصولية سريع؟",
          en: "Decision table: quick accessibility check?",
        },
        headers: {
          ar: ["الفحص", "الأداة", "معيار النجاح"],
          en: ["Check", "Tool", "Pass criterion"],
        },
        rows: [
          {
            cellsAr: [
              "تنقل بلا ماوس",
              "Tab وShift+Tab وEscape",
              "كل تفاعلي يصل ومؤشر ظاهر",
            ],
            cellsEn: [
              "No-mouse navigation",
              "Tab, Shift+Tab, Escape",
              "Everything reachable, indicator visible",
            ],
          },
          {
            cellsAr: [
              "تباين النصوص",
              "درجات 500+ على فاتح",
              "4.5:1 نص عادي و3:1 كبير",
            ],
            cellsEn: [
              "Text contrast",
              "Shades 500+ on light",
              "4.5:1 body, 3:1 large",
            ],
          },
          {
            cellsAr: [
              "قارئ شاشة",
              "NVDA أو VoiceOver",
              "عناوين وتسميات وروابط مفهومة",
            ],
            cellsEn: [
              "Screen reader",
              "NVDA or VoiceOver",
              "Headings, labels, links understandable",
            ],
          },
          {
            cellsAr: [
              "تكبير 200%",
              "Zoom المتصفح",
              "لا قص ولا تمرير أفقي للمحتوى",
            ],
            cellsEn: [
              "200% zoom",
              "Browser zoom",
              "No clipping or horizontal content scroll",
            ],
          },
          {
            cellsAr: [
              "تقليل حركة",
              "إعداد نظام + motion-safe",
              "لا حركة زخرفية قسرية",
            ],
            cellsEn: [
              "Reduced motion",
              "System setting + motion-safe",
              "No forced decorative motion",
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
          ar: "div قابلة للنقر بدل button: لا تركيز ولا Enter ولا دور لقارئ الشاشة مهما كان الشكل. الدلالة أولًا والكلاسات بعدها.",
          en: "Clickable div instead of button: no focus, no Enter, no screen-reader role however it looks. Semantics first, classes after.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "نص slate-400 صغير على أبيض في كل مكان لأنه أنيق: تباين فاشل لضعاف البصر وكبار السن. الأناقة بدرجة 600 أيضًا ممكنة.",
          en: "Small slate-400 text on white everywhere because it looks elegant: failing contrast for low-vision and elderly users. Elegance works at shade 600 too.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "إخفاء مؤشر التركيز outline-none بلا بديل في كل الموقع: مستخدم لوحة المفاتيح أعمى تمامًا عن موضعه. focus-visible:ring مصمم جيدًا أجمل وأعدل.",
          en: "Hiding focus indicator with outline-none and no replacement site-wide: keyboard users are blind to position. A well-designed focus-visible:ring is prettier and fairer.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أصلح زر أيقونة غير متاح",
          en: "Fix an inaccessible icon button",
        },
        prompt: {
          ar: "div صغيرة بأيقونة حذف بلا اسم ولا تركيز؛ حوّلها لزر متاح كامل.",
          en: "Small div with delete icon, no name, no focus; convert to a fully accessible button.",
        },
        requirements: {
          ar: ["button حقيقي", "aria-label ومساحة لمس وحلقة"],
          en: ["Real button", "aria-label, touch area, ring"],
        },
        hint: {
          ar: "الأيقونة aria-hidden والتسمية على الزر.",
          en: "Icon aria-hidden, label on the button.",
        },
        solution: {
          language: "html",
          code: '<button aria-label="حذف العنصر" class="rounded-lg p-2.5 text-rose-600 transition hover:bg-rose-50 focus-visible:ring-2 focus-visible:ring-rose-500">\n  <span aria-hidden="true">🗑</span>\n</button>',
          explanation: {
            ar: "زر حقيقي يصل بـTab ويعمل بـEnter وله اسم واضح ومساحة لمس ومؤشر تركيز.",
            en: "A real button reachable by Tab, working with Enter, clear name, touch area, and focus indicator.",
          },
        },
      },
      {
        title: {
          ar: "رابط داخل فقرة مميز بلا لون وحده",
          en: "In-paragraph link distinguished beyond color",
        },
        prompt: {
          ar: "رابط داخل نص يميزه لون وخط تحتي وحالة تركيز واضحة في الوضعين.",
          en: "In-text link distinguished by color, underline, and clear focus in both modes.",
        },
        requirements: {
          ar: ["underline دائم", "تباين آمن"],
          en: ["Permanent underline", "Safe contrast"],
        },
        hint: {
          ar: "underline-offset يبعد الخط عن النص العربي.",
          en: "underline-offset distances the line from Arabic text.",
        },
        solution: {
          language: "html",
          code: '<p class="leading-8 text-slate-700 dark:text-slate-300">راجع <a href="/guide" class="font-semibold text-sky-700 underline decoration-sky-300 underline-offset-4 hover:decoration-sky-600 focus-visible:ring-2 focus-visible:ring-sky-500 dark:text-sky-300">دليل إمكانية الوصول الكامل</a> قبل الإطلاق.</p>',
          explanation: {
            ar: "الرابط معروف بلونه وخطه ونصه الوصفي حتى بلا رؤية ألوان.",
            en: "The link is known by color, underline, and descriptive text even without color vision.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دلالات HTML أولًا وكلاسات Tailwind للشكل في خدمتها.",
      "تركيز مرئي وتباين 4.5:1 ولمس 44px حدود لا تفضيلات.",
      "اختبر بلوحة مفاتيح وقارئ شاشة وتكبير قبل الإطلاق.",
    ],
    takeawaysEn: [
      "HTML semantics first; Tailwind classes serve the look.",
      "Visible focus, 4.5:1 contrast, 44px touch are limits, not preferences.",
      "Test keyboard, screen reader, and zoom before launch.",
    ],
    glossary: [
      {
        term: "WCAG",
        termAr: "إرشادات الوصولية",
        definition: {
          ar: "معايير وصولية الويب العالمية بمستويات A وAA وAAA.",
          en: "Global web accessibility standards at A, AA, AAA levels.",
        },
      },
      {
        term: "Screen reader",
        termAr: "قارئ شاشة",
        definition: {
          ar: "برنامج يقرأ الصفحة صوتيًا أو برايل للمكفوفين.",
          en: "Software reading pages aloud or braille for blind users.",
        },
      },
      {
        term: "Skip link",
        termAr: "رابط تخطٍّ",
        definition: {
          ar: "رابط أول يظهر عند التركيز يقفز للمحتوى الرئيسي.",
          en: "First link appearing on focus, jumping to main content.",
        },
      },
      {
        term: "aria-hidden",
        termAr: "إخفاء عن القارئ",
        definition: {
          ar: "إخفاء عنصر زخرفي عن تقنيات المساعدة مع بقائه بصريًا.",
          en: "Hiding a decorative element from assistive tech while staying visual.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-sky-600 focus:px-4 focus:py-2 focus:text-white">\n  تخطَّ إلى المحتوى\n</a>',
    quiz: [
      {
        questionAr: "زر حذف div بأيقونة فقط لا يصل إليه Tab. الإصلاح الجذري؟",
        questionEn: "Delete div with icon only unreachable by Tab. Root fix?",
        optionsAr: [
          "tabindex=0 على div فقط",
          "تكبير الأيقونة",
          "تلوينه أحمر",
          "button حقيقي بـaria-label وحلقة تركيز ومساحة لمس",
        ],
        optionsEn: [
          "tabindex=0 on the div only",
          "Enlarge the icon",
          "Color it red",
          "Real button with aria-label, focus ring, and touch area",
        ],
        answer: 3,
        explanationAr:
          "الدلالة تعطي تركيزًا وEnter ودورًا مجانًا؛ الترقيع لا يكفي.",
        explanationEn:
          "Semantics give focus, Enter, and role free; patching is not enough.",
      },
      {
        questionAr: "نص ثانوي slate-400 على أبيض بحجم 14px. الحكم؟",
        questionEn: "Secondary slate-400 text on white at 14px. Verdict?",
        optionsAr: [
          "تباين غالبًا فاشل لـWCAG AA؛ ارفع لدرجة 500 أو 600",
          "مثالي لأنه هادئ",
          "يُصلح بتكبيره 15px فقط",
          "صحيح في الوضع الداكن فقط",
        ],
        optionsEn: [
          "Contrast likely failing WCAG AA; raise to shade 500 or 600",
          "Ideal because calm",
          "Fixed by 15px size only",
          "Correct in dark mode only",
        ],
        answer: 0,
        explanationAr: "النص الصغير يحتاج 4.5:1 و400 على أبيض دونها غالبًا.",
        explanationEn: "Small text needs 4.5:1; 400 on white is usually below.",
      },
      {
        questionAr: "رابط داخل فقرة مميز بلونه الأزرق فقط. الناقص؟",
        questionEn:
          "In-paragraph link distinguished by blue color only. Missing?",
        optionsAr: [
          "حجم أكبر",
          "خط تحتي أو تمييز غير لوني لعمى الألوان",
          "أيقونة خارجية دائمًا",
          "لون أغمق فقط",
        ],
        optionsEn: [
          "Larger size",
          "Underline or non-color distinction for color blindness",
          "Always an external icon",
          "Only a darker color",
        ],
        answer: 1,
        explanationAr: "لا معنى ولا تمييز باللون وحده أبدًا.",
        explanationEn: "Never meaning or distinction by color alone.",
      },
      {
        questionAr: "أول اختبار وصولية قبل إطلاق واجهة Tailwind؟",
        questionEn: "First accessibility test before launching a Tailwind UI?",
        optionsAr: [
          "فحص حجم CSS",
          "تجربة كل الألوان",
          "تنقل Tab كامل بلا ماوس بمؤشر ظاهر وترتيب منطقي",
          "قياس سرعة التحميل",
        ],
        optionsEn: [
          "Check CSS size",
          "Try all colors",
          "Full Tab navigation without mouse, visible indicator, logical order",
          "Measure load speed",
        ],
        answer: 2,
        explanationAr:
          "لوحة المفاتيح تكشف التركيز والترتيب والدلالات دفعة واحدة.",
        explanationEn: "Keyboard reveals focus, order, and semantics at once.",
      },
    ],
  },
  {
    slug: "capstone-full-interface",
    titleAr:
      "المشروع الختامي: واجهة كاملة من الصفر للإنتاج (Capstone: Full Interface)",
    titleEn: "Capstone: Full Interface",
    summaryAr:
      "بناء واجهة منصة تعليم عربية كاملة: تنقل وبطل وشبكة كورسات ولوحة تقدم ونموذج ووضع داكن وRTL — بسلّم تقييم من 100 ومراجعة إنتاجية.",
    summaryEn:
      "Building a complete Arabic learning-platform interface: nav, hero, course grid, progress dashboard, form, dark mode, and RTL — with a 100-point rubric and production review.",
    duration: "180 دقيقة",
    source: "https://tailwindcss.com/docs",
    prerequisitesAr: ["كل دروس الكورس؛ مشروع واحد يجمعها."],
    prerequisitesEn: ["All course lessons; one project gathering them."],
    objectivesAr: [
      "تخطيط واجهة كاملة بأقسام ومكونات نظام لا صفحات متناثرة",
      "بناء تنقل وبطل وشبكة كورسات ولوحة تقدم متجاوبة",
      "وضع داكن وRTL عربي ووصولية مختبرة بلوحة مفاتيح",
      "ثيم دلالي ومكونات مستخرجة بلا قيم عشوائية",
      "تقييم ذاتي بسلّم 100 ومراجعة إنتاج قبل النشر",
    ],
    objectivesEn: [
      "Plan a full interface with sections and system components",
      "Build responsive nav, hero, course grid, and progress dashboard",
      "Dark mode, Arabic RTL, and keyboard-tested accessibility",
      "Semantic theme and extracted components with no arbitrary values",
      "Self-assess with a 100-point rubric and production review before shipping",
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
            "بناء واجهة منصة تعليم عربية كاملة: تنقل وبطل وشبكة كورسات ولوحة تقدم ونموذج ووضع داكن وRTL — بسلّم تقييم من 100 ومراجعة إنتاجية.",
          ],
          en: [
            "Building a complete Arabic learning-platform interface: nav, hero, course grid, progress dashboard, form, dark mode, and RTL — with a 100-point rubric and production review.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<main class="mx-auto max-w-6xl px-4 py-10">\n  <section class="rounded-3xl bg-slate-900 px-6 py-14 text-center text-white">\n    <h1 class="text-4xl font-black sm:text-5xl">تعلّم البرمجة بالعربية</h1>\n    <p class="mx-auto mt-4 max-w-2xl leading-8 text-slate-300">مسارات عملية بمشاريع حقيقية من الصفر إلى الاحتراف.</p>\n    <a href="#courses" class="mt-8 inline-block rounded-lg bg-sky-500 px-6 py-3 font-bold transition hover:bg-sky-400">تصفح الكورسات</a>\n  </section>\n</main>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) حاوية متمركزة بعرض أقصى وحشوة. (2) قسم بطل داكن بزوايا كبيرة وحشوة عمودية واسعة ونص متمركز. (3) عنوان ضخم متجاوب. (4) وصف بعرض قراءة محدود وleading عربي مريح. (5) زر دعوة رئيسي واحد واضح بحالة hover. هذا هيكل بطل احترافي في خمسة أسطر؛ مشروعك يبني حوله بقية الأقسام.",
            en: "Line by line: (1) centered max-width padded container. (2) dark hero section with large radius, generous vertical padding, centered text. (3) huge responsive heading. (4) description at limited reading width with comfortable Arabic leading. (5) one clear primary call-to-action with hover. A professional hero skeleton in five lines; your project builds the remaining sections around it.",
          },
          expectedOutput: "قسم بطل داكن بعنوان ضخم ووصف وزر أزرق متمركز",
        },
      },
      {
        title: {
          ar: "خطة البناء وسلّم التقييم",
          en: "Build plan and grading rubric",
        },
        paragraphs: {
          ar: [
            "ابنِ بترتيب النظام لا الصفحة: أولًا الثيم الدلالي والخط العربي والوضع الداكن، ثم المكونات (زر وبطاقة وشارة وحقل)، ثم الأقسام (تنقل لاصق، بطل، شبكة كورسات متجاوبة، لوحة تقدم بمؤشرات وشريط تقدم، نموذج اشتراك، تذييل). كل قسم يستهلك مكونات النظام؛ أي قيمة عشوائية تحتاج مبررًا مكتوبًا. اختبر عند 360 و768 و1280px وفي الوضعين والاتجاهين.",
            "سلّم التقييم من 100: نظام وثيم دلالي 20، تجاوب وتخطيط 20، مكونات وحالات كاملة 20، وصولية ولوحة مفاتيح وتباين 15، وضع داكن وRTL 15، أداء وحجم CSS وغياب قيم عشوائية 10. أقل من 60 إعادة بناء أقسام، و85 فأعلى جاهز محفظة أعمال. راجع كل بند بدليل: لقطات أحجام، تنقل Tab مسجل، حجم CSS مضغوط.",
            "مراجعة إنتاج أخيرة: بناء إنتاج محلي يعمل وكلاسات ديناميكية بخريطة كاملة، لا Play CDN، صور بـalt وأبعاد ونسب، روابط وصفية، عنوان ووصف صفحة، وخط بأوزان محدودة. انشر وشارك رابطًا حيًا مع شرح قرارات النظام؛ المحفظة تبيع التفكير لا اللقطة فقط.",
          ],
          en: [
            "Build in system order, not page order: first semantic theme, Arabic font, and dark mode; then components (button, card, badge, field); then sections (sticky nav, hero, responsive course grid, progress dashboard with metrics and progress bar, signup form, footer). Every section consumes system components; any arbitrary value needs a written justification. Test at 360, 768, and 1280px in both modes and directions.",
            "Rubric out of 100: system and semantic theme 20, responsiveness and layout 20, components and complete states 20, accessibility, keyboard, and contrast 15, dark mode and RTL 15, performance, CSS size, and no arbitrary values 10. Below 60 rebuild sections; 85+ is portfolio-ready. Evidence per item: size screenshots, recorded Tab navigation, gzipped CSS size.",
            "Final production review: local production build works with dynamic classes via full maps, no Play CDN, images with alt, dimensions, and ratios, descriptive links, page title and description, font in limited weights. Ship and share a live link explaining system decisions; a portfolio sells thinking, not just the screenshot.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<section id="courses" class="mx-auto max-w-6xl px-4 py-12">\n  <div class="flex flex-wrap items-end justify-between gap-4">\n    <h2 class="text-3xl font-black">كورسات مميزة</h2>\n    <a href="#" class="font-semibold text-sky-700 underline underline-offset-4">كل الكورسات</a>\n  </div>\n  <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">\n    <!-- بطاقات مكوّن CourseCard هنا -->\n  </div>\n  <div class="mt-12 rounded-2xl border border-border bg-card p-6">\n    <div class="flex items-center justify-between"><h3 class="font-bold">تقدمك في مسار الويب</h3><span class="font-black tabular-nums">68%</span></div>\n    <div class="mt-3 h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" role="progressbar" aria-valuenow="68" aria-valuemin="0" aria-valuemax="100">\n      <div class="h-full w-[68%] rounded-full bg-emerald-500"></div>\n    </div>\n  </div>\n</section>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) قسم كورسات بحاوية موحدة. (2-5) رأس قسم بعنوان ورابط وصفي مخطط. (6-8) شبكة متجاوبة عمود فعمودان فثلاثة لبطاقات مكوّن واحد. (9-14) لوحة تقدم ببطاقة دلالية وشريط تقدم role=progressbar بقيم aria ونسبة tabular-nums وعرض ديناميكي w-[68%] قيمة عشوائية مبررة لأنها بيانات حقيقية متغيرة. هذا قلب مشروعك الختامي.",
            en: "Line by line: (1) courses section in unified container. (2-5) section head with heading and underlined descriptive link. (6-8) responsive grid one, two, three columns for one card component. (9-14) progress panel with semantic card and role=progressbar bar with aria values, tabular-nums percentage, and dynamic w-[68%] — a justified arbitrary value because it is real changing data. This is your capstone's core.",
          },
          expectedOutput:
            "قسم كورسات بشبكة بطاقات ولوحة تقدم بشريط أخضر عند 68%",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "سلّم تقييم المشروع الختامي",
          en: "Capstone grading rubric",
        },
        headers: {
          ar: ["البند", "النقاط", "دليل الإنجاز"],
          en: ["Item", "Points", "Evidence"],
        },
        rows: [
          {
            cellsAr: [
              "نظام وثيم دلالي ومكونات مستخرجة",
              "20",
              "متغيرات دلالية ومكونات بلا تكرار سلاسل",
            ],
            cellsEn: [
              "System, semantic theme, extracted components",
              "20",
              "Semantic variables, components without string duplication",
            ],
          },
          {
            cellsAr: [
              "تجاوب وتخطيط 360/768/1280",
              "20",
              "لقطات ثلاث شاشات بلا كسر",
            ],
            cellsEn: [
              "Responsiveness at 360/768/1280",
              "20",
              "Three screen shots, no breakage",
            ],
          },
          {
            cellsAr: [
              "مكونات وحالات كاملة",
              "20",
              "hover وfocus وdisabled وloading معروضة",
            ],
            cellsEn: [
              "Components with complete states",
              "20",
              "hover, focus, disabled, loading shown",
            ],
          },
          {
            cellsAr: [
              "وصولية وتباين ولوحة مفاتيح",
              "15",
              "تنقل Tab كامل وتباين آمن",
            ],
            cellsEn: [
              "Accessibility, contrast, keyboard",
              "15",
              "Full Tab navigation, safe contrast",
            ],
          },
          {
            cellsAr: ["وضع داكن وRTL عربي", "15", "وضعان واتجاهان مختبران"],
            cellsEn: [
              "Dark mode and Arabic RTL",
              "15",
              "Both modes and directions tested",
            ],
          },
          {
            cellsAr: [
              "أداء وحجم CSS ونظافة قيم",
              "10",
              "حجم مضغوط موثق ولا عشوائيات بلا مبرر",
            ],
            cellsEn: [
              "Performance, CSS size, value cleanliness",
              "10",
              "Documented gzipped size, no unjustified arbitrary values",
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
          ar: "بناء أقسام جميلة بلا نظام ثم اكتشاف تناقض الزوايا والألوان والحشوات: الثيم والمكونات أولًا توفر إعادة بناء كاملة لاحقًا.",
          en: "Building pretty sections without a system, then discovering contradictory radius, colors, and padding: theme and components first save a full rebuild later.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "اختبار على شاشتك المكتبية فقط ونشر واجهة مكسورة في الجوال والداكن وRTL: مصفوفة اختبار الأحجام والوضعين والاتجاهين قبل أي نشر.",
          en: "Testing only on your desktop and shipping a UI broken on mobile, dark, and RTL: a size/mode/direction test matrix before any deploy.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "نشر نسخة Play CDN أو كلاسات ديناميكية مدموجة تنكسر إنتاجيًا: بناء إنتاج محلي وفحصه شرط قبل الرابط الحي.",
          en: "Shipping a Play CDN version or concatenated dynamic classes breaking in production: local production build checked is a precondition for the live link.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ابنِ الواجهة الكاملة",
          en: "Build the full interface",
        },
        prompt: {
          ar: "منصة تعليم عربية: تنقل لاصق وبطل وشبكة 6 كورسات ولوحة تقدم ونموذج اشتراك وتذييل، بوضع داكن وRTL.",
          en: "Arabic learning platform: sticky nav, hero, 6-course grid, progress panel, signup form, footer, with dark mode and RTL.",
        },
        requirements: {
          ar: ["ثيم دلالي ومكونات مستخرجة", "اختبار 360/768/1280 ووضعان"],
          en: [
            "Semantic theme and extracted components",
            "Tested 360/768/1280 and both modes",
          ],
        },
        hint: {
          ar: "ابدأ بالثيم والمكونات لا بالأقسام.",
          en: "Start with theme and components, not sections.",
        },
        solution: {
          language: "html",
          code: '<!-- هيكل المشروع: Theme tokens → Button/Card/Badge/Field → Nav/Hero/Grid/Progress/Form/Footer -->\n<body class="bg-background font-sans text-foreground antialiased">\n  <!-- كل قسم يستهلك مكونات النظام فقط -->\n</body>',
          explanation: {
            ar: "الهيكل نفسه هو الحل: نظام أولًا ثم أقسام تستهلكه؛ التفاصيل من دروس الكورس كلها مجتمعة.",
            en: "The structure itself is the solution: system first, then sections consuming it; details from every course lesson combined.",
          },
        },
      },
      {
        title: {
          ar: "قيّم وراجع قبل النشر",
          en: "Assess and review before shipping",
        },
        prompt: {
          ar: "طبّق سلّم 100 على مشروعك بندًا بندًا بدليل، وأصلح أدنى بندين قبل النشر، ووثّق حجم CSS المضغوط.",
          en: "Apply the 100-point rubric item by item with evidence, fix the two lowest items before shipping, document gzipped CSS size.",
        },
        requirements: {
          ar: ["درجة لكل بند بدليل", "إصلاح أدنى بندين"],
          en: ["Score per item with evidence", "Two lowest items fixed"],
        },
        hint: {
          ar: "الدرجة بلا دليل رأي لا تقييم.",
          en: "A score without evidence is opinion, not assessment.",
        },
        solution: {
          language: "html",
          code: "النظام 18/20 · التجاوب 19/20 · المكونات 17/20 · الوصولية 12/15 · الداكن وRTL 14/15 · الأداء 9/10 = 89/100\nCSS مضغوط: 14.2KB gzip · بناء إنتاج محلي ناجح · Tab كامل بلا ماوس",
          explanation: {
            ar: "89 فوق عتبة المحفظة 85؛ أصلح الوصولية أولًا لأنها الأدنى نسبة قبل مشاركة الرابط.",
            en: "89 is above the 85 portfolio threshold; fix accessibility first as the lowest ratio before sharing the link.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نظام أولًا ثم أقسام: ثيم ومكونات قبل صفحات.",
      "سلّم 100 بدليل لكل بند يحوّل الذوق إلى تقييم.",
      "بناء إنتاج مختبر ورابط حي مع شرح قرارات هو ختام المحفظة.",
    ],
    takeawaysEn: [
      "System first, then sections: theme and components before pages.",
      "A 100-point rubric with evidence per item turns taste into assessment.",
      "Tested production build and live link explaining decisions close the portfolio.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "مشروع ختامي",
        definition: {
          ar: "مشروع جامع يثبت إتقان مهارات الكورس كلها.",
          en: "Culminating project proving mastery of all course skills.",
        },
      },
      {
        term: "Rubric",
        termAr: "سلّم تقييم",
        definition: {
          ar: "بنود ونقاط وأدلة لتقييم عمل بموضوعية.",
          en: "Items, points, and evidence for objective work assessment.",
        },
      },
      {
        term: "Portfolio",
        termAr: "محفظة أعمال",
        definition: {
          ar: "عرض مشاريع حية يثبت مهارة لصاحب عمل أو عميل.",
          en: "Live project showcase proving skill to employer or client.",
        },
      },
      {
        term: "Production build",
        termAr: "بناء إنتاج",
        definition: {
          ar: "نسخة محسّنة نهائية كما ستصل الزوار فعلًا.",
          en: "Final optimized version exactly as visitors receive it.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<main class="mx-auto max-w-6xl px-4 py-10">\n  <section class="rounded-3xl bg-slate-900 px-6 py-14 text-center text-white">\n    <h1 class="text-4xl font-black sm:text-5xl">تعلّم البرمجة بالعربية</h1>\n    <p class="mx-auto mt-4 max-w-2xl leading-8 text-slate-300">مسارات عملية بمشاريع حقيقية من الصفر إلى الاحتراف.</p>\n    <a href="#courses" class="mt-8 inline-block rounded-lg bg-sky-500 px-6 py-3 font-bold transition hover:bg-sky-400">تصفح الكورسات</a>\n  </section>\n</main>',
    quiz: [
      {
        questionAr: "مشروعك جميل مكتبيًا ومكسور جوالًا وداكنًا. قبل النشر؟",
        questionEn:
          "Project pretty on desktop, broken on mobile and dark. Before shipping?",
        optionsAr: [
          "مصفوفة اختبار أحجام ووضعين واتجاهين وإصلاح الكسور",
          "النشر وجمع ملاحظات",
          "إخفاء الجوال برسالة",
          "حذف الوضع الداكن",
        ],
        optionsEn: [
          "Size/mode/direction test matrix and fix the breaks",
          "Ship and collect feedback",
          "Hide mobile with a message",
          "Delete dark mode",
        ],
        answer: 0,
        explanationAr: "التجاوب والداكن وRTL بنود سلّم لا زينة اختيارية.",
        explanationEn:
          "Responsiveness, dark, and RTL are rubric items, not optional decoration.",
      },
      {
        questionAr:
          "أدنى بند في تقييمك الوصولية 9/15 وبقيتك عالية. قرار النشر؟",
        questionEn:
          "Lowest rubric item is accessibility 9/15, rest high. Ship decision?",
        optionsAr: [
          "انشر فالمجموع عالٍ",
          "أصلح الوصولية أولًا؛ مستخدمون حقيقيون محجوبون عنها",
          "أضف قسمًا جديدًا للتعويض",
          "اخفض وزن البند",
        ],
        optionsEn: [
          "Ship; total is high",
          "Fix accessibility first; real users are blocked by it",
          "Add a new section to compensate",
          "Lower the item weight",
        ],
        answer: 1,
        explanationAr: "المجموع لا يبرر حجب مستخدمين؛ الأدنى الحرِج يُصلح أولًا.",
        explanationEn:
          "A total never justifies blocking users; the critical lowest is fixed first.",
      },
      {
        questionAr: "قيمة w-[68%] في شريط تقدمك. حكمها النظامي؟",
        questionEn: "w-[68%] value in your progress bar. System verdict?",
        optionsAr: [
          "ممنوعة مطلقًا",
          "تستبدل بـw-2/3 دائمًا",
          "مبررة لأنها بيانات حقيقية متغيرة لا قرار تصميم ثابت",
          "تخفى في inline style",
        ],
        optionsEn: [
          "Absolutely banned",
          "Always replace with w-2/3",
          "Justified because it is real changing data, not a fixed design decision",
          "Hide in inline style",
        ],
        answer: 2,
        explanationAr:
          "العشوائية للبيانات الديناميكية مشروعة؛ لقرارات التصميم الثابتة دين.",
        explanationEn:
          "Arbitrary values are legitimate for dynamic data; debt for fixed design decisions.",
      },
      {
        questionAr: "ما الذي يجعل مشروعك الختامي صالحًا لمحفظة أعمال؟",
        questionEn: "What makes your capstone portfolio-worthy?",
        optionsAr: [
          "لقطة شاشة جميلة فقط",
          "عدد كلاسات كبير",
          "نسخ تصميم مشهور حرفيًا",
          "رابط حي وبناء إنتاج مختبر وشرح قرارات نظام بدليل تقييم",
        ],
        optionsEn: [
          "A pretty screenshot only",
          "Large class count",
          "Copying a famous design literally",
          "Live link, tested production build, and explained system decisions with rubric evidence",
        ],
        answer: 3,
        explanationAr: "المحفظة تبيع تفكيرًا نظاميًا مثبتًا لا صورة فقط.",
        explanationEn:
          "A portfolio sells proven system thinking, not just an image.",
      },
    ],
  },
];
