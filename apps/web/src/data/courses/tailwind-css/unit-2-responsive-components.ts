import type { CourseLesson } from "@/data/course-types";

export const tailwindUnit2Lessons: CourseLesson[] = [
  {
    slug: "responsive-mobile-first",
    titleAr:
      "التجاوب Mobile-First: نقاط التحول والحاويات (Responsive and Mobile-First)",
    titleEn: "Responsive and Mobile-First",
    summaryAr:
      "بادئات sm وmd وlg وxl بمنطق mobile-first، وmax-* للاتجاه المعاكس، واستعلامات الحاوية @container لتجاوب المكوّن مع مكانه لا مع الشاشة.",
    summaryEn:
      "sm, md, lg, xl prefixes with mobile-first logic, max-* for the reverse, and @container queries so components respond to their place, not the screen.",
    duration: "85 دقيقة",
    source: "https://tailwindcss.com/docs/responsive-design",
    prerequisitesAr: ["دروس flex وgrid."],
    prerequisitesEn: ["Flex and grid lessons."],
    objectivesAr: [
      "شرح mobile-first: الكلاس بلا بادئة للجوال أولًا",
      "حفظ نقاط التحول الخمس وعروضها",
      "بناء تخطيط يتدرج من عمود لثلاثة دون media queries يدوية",
      "استخدام max-* عندما يكون الاستثناء للشاشات الصغيرة",
      "تجاوب مكوّن مع حاويته بـ@container",
    ],
    objectivesEn: [
      "Explain mobile-first: unprefixed classes target mobile first",
      "Know the five breakpoints and their widths",
      "Build a layout scaling one to three columns with no hand-written media queries",
      "Use max-* when the exception targets small screens",
      "Make a component respond to its container with @container",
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
            "بادئات sm وmd وlg وxl بمنطق mobile-first، وmax-* للاتجاه المعاكس، واستعلامات الحاوية @container لتجاوب المكوّن مع مكانه لا مع الشاشة.",
          ],
          en: [
            "sm, md, lg, xl prefixes with mobile-first logic, max-* for the reverse, and @container queries so components respond to their place, not the screen.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<h1 class="text-3xl font-black sm:text-4xl lg:text-6xl">عنوان يكبر مع الشاشة</h1>\n<p class="mt-3 text-slate-600 lg:text-lg">نص يبدأ بحجم الجوال ثم يتسع.</p>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) text-3xl هو حجم الجوال الافتراضي، sm:text-4xl من عرض 640px فأعلى، lg:text-6xl من 1024px فأعلى — كل بادئة تعني «من هذا العرض فصاعدًا». (2) فقرة بحجم عادي تكبر قليلًا في الشاشات الكبيرة. صغّر نافذة المتصفح وكبّرها ولاحظ القفزات عند 640 و1024 تحديدًا.",
            en: "Line by line: (1) text-3xl is the mobile default, sm:text-4xl from 640px up, lg:text-6xl from 1024px up — each prefix means 'from this width upward'. (2) a normal paragraph growing slightly on large screens. Resize the browser and watch jumps exactly at 640 and 1024.",
          },
          expectedOutput:
            "عنوان كبير في الجوال وأكبر في اللوحي وضخم في المكتبي، وفقرة تتسع قليلًا في الكبير",
        },
      },
      {
        title: {
          ar: "نقاط التحول واستعلامات الحاوية",
          en: "Breakpoints and container queries",
        },
        paragraphs: {
          ar: [
            "نقاط التحول الافتراضية: sm عند 640px، md عند 768، lg عند 1024، xl عند 1280، 2xl عند 1536. المنطق mobile-first يعني أنك تصمم للجوال أولًا بلا بادئات ثم تضيف تحسينات للشاشات الأوسع؛ عكس التفكير المكتبي الذي يبدأ واسعًا ثم يحشر. النتيجة كود أقل لأن الجوال أبسط تخطيطًا، وأداء أفضل لأن الأجهزة الصغيرة لا تحمل تعقيد الكبيرة.",
            "أحيانًا الاستثناء للصغير: max-md:hidden يخفي عنصرًا دون 768px فقط، وmax-lg:flex-col يعكس الاتجاه في الصغير. استخدمها باعتدال؛ الإفراط فيها يعني أن تصميمك الأساسي مكتبي متنكر. والجمع بين مدى: md:max-lg:grid-cols-2 يعني عمودين بين 768 و1024 فقط.",
            "استعلامات الحاوية تحل مشكلة المكوّن المعاد استخدامه في أماكن مختلفة العرض: ضع @container على الأب ثم @md:flex-row على الابن فيتجاوب مع عرض حاويته لا الشاشة — بطاقة في قائمة جانبية ضيقة تبقى عمودية بينما نفسها في المحتوى الواسع أفقية، على الشاشة نفسها. في v4 هي مدمجة بلا إضافة.",
          ],
          en: [
            "Default breakpoints: sm at 640px, md 768, lg 1024, xl 1280, 2xl 1536. Mobile-first means designing for mobile first with no prefixes, then adding enhancements for wider screens; the opposite of desktop thinking that starts wide then squeezes. Result: less code because mobile layout is simpler, and better performance because small devices do not carry large-screen complexity.",
            "Sometimes the exception targets small: max-md:hidden hides below 768px only, max-lg:flex-col flips direction on small. Use sparingly; overuse means your base design is desktop in disguise. Ranges combine: md:max-lg:grid-cols-2 means two columns only between 768 and 1024.",
            "Container queries solve the component reused at different widths: put @container on the parent and @md:flex-row on the child so it responds to its container width, not the screen — a card in a narrow sidebar stays vertical while the same card in wide content goes horizontal, on the same screen. In v4 this is built in, no plugin.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<div class="@container">\n  <article class="flex flex-col gap-4 rounded-2xl border p-5 @md:flex-row @md:items-center">\n    <img class="h-24 w-full rounded-xl object-cover @md:w-40" src="/course.jpg" alt="">\n    <div>\n      <h3 class="font-bold">بطاقة تتجاوب مع مكانها</h3>\n      <p class="text-sm text-slate-600">عمودية في الضيق وأفقية في الواسع.</p>\n    </div>\n  </article>\n</div>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) @container يعلّم الحاوية مرجعًا للقياس. (2) البطاقة عمودية افتراضيًا و@md:flex-row تصبح أفقية عندما يتجاوز عرض الحاوية 28rem. (3) الصورة بعرض كامل في الضيق و@md:w-40 ثابتة في الواسع. ضع البطاقة نفسها في قائمة جانبية ومحتوى رئيسي ولاحظ اختلاف شكلها على الشاشة نفسها.",
            en: "Line by line: (1) @container marks the measuring reference. (2) card is vertical by default; @md:flex-row turns horizontal when container exceeds 28rem. (3) image full-width when narrow, @md:w-40 fixed when wide. Place the same card in a sidebar and main content and watch it differ on the same screen.",
          },
          expectedOutput:
            "بطاقة بصورة علوية في الحاوية الضيقة وصورة جانبية في الواسعة دون تغيير الشاشة",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي بادئة تجاوب؟",
          en: "Decision table: which responsive prefix?",
        },
        headers: {
          ar: ["الحاجة", "البادئة", "مثال"],
          en: ["Need", "Prefix", "Example"],
        },
        rows: [
          {
            cellsAr: ["تحسين من اللوحي فأعلى", "md:", "md:grid-cols-2"],
            cellsEn: ["Enhancement from tablet up", "md:", "md:grid-cols-2"],
          },
          {
            cellsAr: [
              "إخفاء في الجوال فقط",
              "hidden + md:block",
              "hidden md:flex",
            ],
            cellsEn: [
              "Hide on mobile only",
              "hidden + md:block",
              "hidden md:flex",
            ],
          },
          {
            cellsAr: [
              "استثناء للشاشات الصغيرة",
              "max-md:",
              "max-md:text-center",
            ],
            cellsEn: [
              "Small-screen exception",
              "max-md:",
              "max-md:text-center",
            ],
          },
          {
            cellsAr: ["مدى محدد فقط", "md:max-lg:", "md:max-lg:grid-cols-2"],
            cellsEn: [
              "A bounded range only",
              "md:max-lg:",
              "md:max-lg:grid-cols-2",
            ],
          },
          {
            cellsAr: [
              "مكوّن حسب عرض مكانه",
              "@container + @md:",
              "@md:flex-row",
            ],
            cellsEn: [
              "Component by its place width",
              "@container + @md:",
              "@md:flex-row",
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
          ar: "البدء بتصميم مكتبي ثم max-* لكل شيء: كود مضاعف ومنطق معكوس. الأساس للجوال والبادئات للتحسين صعودًا.",
          en: "Starting desktop then max-* for everything: doubled code and inverted logic. Base is mobile; prefixes enhance upward.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "hidden في الجوال لمحتوى مهم دون بديل: إخفاء التنقل كله في الجوال بلا زر قائمة يعني موقعًا بلا تنقل لأغلب الزوار.",
          en: "hidden on mobile for important content with no alternative: hiding all navigation on mobile with no menu button means no navigation for most visitors.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "نقاط تحول بأسماء أجهزة في ذهنك (آيفون/آيباد): صمّم حيث ينكسر التخطيط لا حيث يصدر جهاز جديد؛ النقاط الافتراضية تكفي غالبًا.",
          en: "Thinking in device names (iPhone/iPad): design where layout breaks, not where devices launch; default breakpoints usually suffice.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "حوّل قسمًا مكتبيًا إلى mobile-first",
          en: "Convert a desktop section to mobile-first",
        },
        prompt: {
          ar: "قسم بثلاثة أعمدة وعنوان ضخم في كل الشاشات؛ أعد كتابته بأساس جوال وتحسينات صاعدة.",
          en: "A three-column section with huge heading on all screens; rewrite mobile-base with upward enhancements.",
        },
        requirements: {
          ar: ["عمود واحد أساسًا", "عنوان أصغر في الجوال"],
          en: ["One column base", "Smaller heading on mobile"],
        },
        hint: {
          ar: "الأساس بلا بادئة هو الجوال.",
          en: "Unprefixed base is mobile.",
        },
        solution: {
          language: "html",
          code: '<section class="px-4 py-10 lg:px-8 lg:py-20">\n  <h2 class="text-3xl font-black lg:text-5xl">مميزاتنا</h2>\n  <div class="mt-8 grid gap-6 md:grid-cols-3">...</div>\n</section>',
          explanation: {
            ar: "حشوة وعنوان وأعمدة كلها تبدأ صغيرة وتكبر عند md وlg فقط.",
            en: "Padding, heading, and columns all start small and grow only at md and lg.",
          },
        },
      },
      {
        title: {
          ar: "بطاقة حاوية في مكانين",
          en: "Container card in two places",
        },
        prompt: {
          ar: "بطاقة منتج عمودية في قائمة جانبية ضيقة وأفقية في المحتوى الواسع بنفس الكود.",
          en: "Product card vertical in a narrow sidebar and horizontal in wide content with the same code.",
        },
        requirements: {
          ar: ["@container على الأب", "لا بادئات شاشة"],
          en: ["@container on parent", "No screen prefixes"],
        },
        hint: {
          ar: "@sm و@md يقيسان الحاوية.",
          en: "@sm and @md measure the container.",
        },
        solution: {
          language: "html",
          code: '<div class="@container"><article class="flex flex-col gap-3 @sm:flex-row">...</article></div>',
          explanation: {
            ar: "نفس البطاقة تتكيف مع مكانها؛ الشاشة لا علاقة لها بالقرار.",
            en: "The same card adapts to its place; the screen is irrelevant to the decision.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بلا بادئة يعني الجوال، وكل بادئة تعني من هذا العرض فصاعدًا.",
      "max-* للاستثناء الصغير باعتدال لا أساسًا للتصميم.",
      "@container يجعل المكوّن يتجاوب مع مكانه لا الشاشة.",
    ],
    takeawaysEn: [
      "No prefix means mobile; each prefix means from this width up.",
      "max-* for small exceptions sparingly, not as the design base.",
      "@container makes components respond to their place, not the screen.",
    ],
    glossary: [
      {
        term: "Mobile-first",
        termAr: "الجوال أولًا",
        definition: {
          ar: "تصميم الأساس للشاشة الصغيرة ثم تحسينات للكبيرة.",
          en: "Designing the base for small screens, then enhancements for large.",
        },
      },
      {
        term: "Breakpoint",
        termAr: "نقطة تحول",
        definition: {
          ar: "عرض شاشة يتغير عنده التخطيط.",
          en: "A screen width where layout changes.",
        },
      },
      {
        term: "Container query",
        termAr: "استعلام حاوية",
        definition: {
          ar: "تجاوب حسب عرض الحاوية الأب لا نافذة المتصفح.",
          en: "Responding to parent container width, not the browser window.",
        },
      },
      {
        term: "Viewport",
        termAr: "منفذ العرض",
        definition: {
          ar: "منطقة الصفحة المرئية في المتصفح.",
          en: "The visible page area in the browser.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<h1 class="text-3xl font-black sm:text-4xl lg:text-6xl">عنوان يكبر مع الشاشة</h1>\n<p class="mt-3 text-slate-600 lg:text-lg">نص يبدأ بحجم الجوال ثم يتسع.</p>',
    quiz: [
      {
        questionAr: "ماذا تعني md:grid-cols-3؟",
        questionEn: "What does md:grid-cols-3 mean?",
        optionsAr: [
          "ثلاثة أعمدة حتى 768px",
          "ثلاثة أعمدة في الجوال فقط",
          "عمود ثالث عند 768px",
          "من عرض 768px فأعلى ثلاثة أعمدة",
        ],
        optionsEn: [
          "Three columns up to 768px",
          "Three columns on mobile only",
          "A third column at exactly 768px",
          "Three columns from 768px width up",
        ],
        answer: 3,
        explanationAr: "البادئة min-width: من النقطة فصاعدًا.",
        explanationEn: "The prefix is min-width: from the point upward.",
      },
      {
        questionAr: "قائمة تنقل تختفي في الجوال وتظهر من md. الكلاسات؟",
        questionEn: "Nav hidden on mobile, shown from md. Classes?",
        optionsAr: [
          "hidden md:flex",
          "md:hidden flex",
          "max-md:flex hidden",
          "invisible md:visible",
        ],
        optionsEn: [
          "hidden md:flex",
          "md:hidden flex",
          "max-md:flex hidden",
          "invisible md:visible",
        ],
        answer: 0,
        explanationAr:
          "الأساس hidden للجوال وmd:flex يعيد إظهارها صعودًا — مع زر قائمة بديل في الجوال.",
        explanationEn:
          "Base hidden for mobile, md:flex restores upward — with a menu-button alternative on mobile.",
      },
      {
        questionAr:
          "بطاقة في قائمة جانبية ضيقة على شاشة واسعة تبقى عمودية بينما في المحتوى أفقية. التقنية؟",
        questionEn:
          "Card in a narrow sidebar on a wide screen stays vertical while horizontal in content. Technique?",
        optionsAr: [
          "بادئات lg وxl",
          "استعلامات الحاوية @container",
          "JavaScript لقياس العرض",
          "نسختان من البطاقة",
        ],
        optionsEn: [
          "lg and xl prefixes",
          "Container queries @container",
          "JavaScript width measuring",
          "Two copies of the card",
        ],
        answer: 1,
        explanationAr:
          "الشاشة واحدة فلا تنفع بادئاتها؛ الحاوية هي المرجع الصحيح.",
        explanationEn:
          "The screen is one, so its prefixes cannot help; the container is the right reference.",
      },
      {
        questionAr: "إفراطك في max-md وmax-lg في كل مكان يعني غالبًا؟",
        questionEn: "Overusing max-md and max-lg everywhere usually means?",
        optionsAr: [
          "أداء أفضل",
          "دعم متصفحات أقدم",
          "تصميمك الأساسي مكتبي والمنطق معكوس عن mobile-first",
          "لا شيء، أسلوب مكافئ تمامًا",
        ],
        optionsEn: [
          "Better performance",
          "Older browser support",
          "Your base design is desktop and logic is inverted from mobile-first",
          "Nothing; fully equivalent style",
        ],
        answer: 2,
        explanationAr: "الاستثناءات الكثيرة للصغير تعني أن الأساس صُمم للكبير.",
        explanationEn:
          "Many small exceptions mean the base was designed for large.",
      },
    ],
  },
  {
    slug: "states-group-peer",
    titleAr:
      "الحالات: hover وfocus وgroup وpeer (States: Hover, Focus, Group, Peer)",
    titleEn: "States: Hover, Focus, Group, Peer",
    summaryAr:
      "بادئات الحالات التفاعلية: تمرير وتركيز وضغط وتعطيل، وحالات الأب group والأخ peer وaria وdata — تفاعل كامل دون JavaScript للأنماط.",
    summaryEn:
      "Interactive state prefixes: hover, focus, active, disabled, plus parent group, sibling peer, aria, and data states — full interaction styling without JavaScript.",
    duration: "80 دقيقة",
    source: "https://tailwindcss.com/docs/hover-focus-and-other-states",
    prerequisitesAr: ["دروس التجاوب والحدود والحلقات."],
    prerequisitesEn: ["Responsive and borders/rings lessons."],
    objectivesAr: [
      "تنسيق hover وfocus وactive وdisabled لزر كامل",
      "إظهار عنصر عند تمرير الأب بـgroup-hover",
      "تنسيق تسمية حسب حالة حقلها بـpeer",
      "حالات aria وdata للمكونات التفاعلية",
      "ترتيب البادئات المركبة مثل dark:hover وmd:group-hover",
    ],
    objectivesEn: [
      "Style hover, focus, active, and disabled for a complete button",
      "Reveal an element on parent hover with group-hover",
      "Style a label by its field state with peer",
      "aria and data states for interactive components",
      "Order stacked prefixes like dark:hover and md:group-hover",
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
            "بادئات الحالات التفاعلية: تمرير وتركيز وضغط وتعطيل، وحالات الأب group والأخ peer وaria وdata — تفاعل كامل دون JavaScript للأنماط.",
          ],
          en: [
            "Interactive state prefixes: hover, focus, active, disabled, plus parent group, sibling peer, aria, and data states — full interaction styling without JavaScript.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<button class="rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white transition hover:bg-sky-700 focus-visible:ring-2 focus-visible:ring-sky-500 active:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-50">\n  احفظ التغييرات\n</button>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) زر أساسي: hover:bg-sky-700 يغمق عند التمرير، focus-visible:ring-2 حلقة تركيز للوحة المفاتيح، active:bg-sky-800 أغمق لحظة الضغط، disabled:opacity-50 يبهت عند التعطيل مع مؤشر ممنوع، وtransition ينعّم الانتقال بين الحالات. جرّب التمرير والضغط وTab وأضف disabled لترى كل حالة.",
            en: "Line by line: (1) primary button: hover:bg-sky-700 darkens on hover, focus-visible:ring-2 keyboard focus ring, active:bg-sky-800 darker at press moment, disabled:opacity-50 fades when disabled with not-allowed cursor, transition smooths between states. Try hover, press, Tab, and add disabled to see each state.",
          },
          expectedOutput:
            "زر أزرق يغمق عند التمرير وأغمق عند الضغط وبحلقة عند تركيز لوحة المفاتيح ويبهت معطلًا",
        },
      },
      {
        title: {
          ar: "group وpeer: حالات العلاقات",
          en: "group and peer: relationship states",
        },
        paragraphs: {
          ar: [
            "group على الأب يتيح للأبناء التجاوب مع حالته: بطاقة group فيها صورة group-hover:scale-105 تكبر عند تمرير أي مكان في البطاقة، وسهم group-hover:translate-x-1 ينزلق. أسماء متعددة: group/card وgroup-hover/card عندما تتداخل المجموعات. وgroup-focus-within يبرز حاوية بحث كاملة عندما يُركَّز حقلها الداخلي.",
            "peer على عنصر يتيح للأخ التالي التجاوب مع حالته: حقل peer وتسمية عائمة peer-focus:... وpeer-placeholder-shown:...، ورسالة خطأ peer-invalid:block تظهر عند إدخال غير صالح، ومربع اختيار peer-checked: يلوّن بطاقة خيار كاملة دون JavaScript. القيد: peer يؤثر في الإخوة اللاحقين فقط في DOM، فترتيب HTML مهم.",
            "حالات دلالية: aria-expanded:bg-slate-100 لزر قائمة مفتوحة، وdata-[state=open]:rotate-180 لسهم مكوّنات Radix/shadcn، وhas-[:checked]:border-sky-500 لبطاقة فيها اختيار محدد — has تختار الأب بناء على ابن، أقوى العلاقات. وfirst: وlast: وodd: وeven: لصفوف الجداول والقوائم.",
          ],
          en: [
            "group on a parent lets children respond to its state: a group card with group-hover:scale-105 image zooms when hovering anywhere on the card, and a group-hover:translate-x-1 arrow slides. Named groups: group/card and group-hover/card when groups nest. group-focus-within highlights a whole search container when its inner field is focused.",
            "peer on an element lets the following sibling respond to its state: a peer field with floating label peer-focus:... and peer-placeholder-shown:..., an error peer-invalid:block appearing on invalid input, and a peer-checked: checkbox coloring a whole option card with no JavaScript. Constraint: peer only affects later siblings in the DOM, so HTML order matters.",
            "Semantic states: aria-expanded:bg-slate-100 for an open menu button, data-[state=open]:rotate-180 for Radix/shadcn component arrows, and has-[:checked]:border-sky-500 for a card containing a checked option — has selects a parent by its child, the strongest relationship. Plus first:, last:, odd:, even: for table and list rows.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<label class="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 has-[:checked]:border-sky-500 has-[:checked]:bg-sky-50">\n  <input type="radio" name="plan" class="peer h-4 w-4 accent-sky-600">\n  <span class="font-semibold peer-checked:text-sky-700">الخطة الاحترافية</span>\n  <span class="ms-auto font-black">29$</span>\n</label>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تسمية قابلة للنقر بحالة has-[:checked] تلوّن حدودها وخلفيتها عندما يُختار الراديو داخلها. (2) راديو peer بلون accent-sky-600. (3) اسم الخطة يتلون بـpeer-checked عند الاختيار. (4) السعر مدفوع لطرف النهاية بـms-auto. انقر البطاقة كلها ولاحظ التحديد دون سطر JavaScript.",
            en: "Line by line: (1) clickable label whose has-[:checked] state colors its border and background when the radio inside is chosen. (2) peer radio with accent-sky-600. (3) plan name colors via peer-checked on selection. (4) price pushed to the end with ms-auto. Click the whole card and watch selection with zero JavaScript.",
          },
          expectedOutput:
            "بطاقة خطة تُحدَّد بحد أزرق وخلفية سماوية فاتحة عند اختيارها بالنقر في أي مكان فيها",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي بادئة حالة؟",
          en: "Decision table: which state prefix?",
        },
        headers: {
          ar: ["الموقف", "البادئة", "مثال"],
          en: ["Situation", "Prefix", "Example"],
        },
        rows: [
          {
            cellsAr: [
              "عنصر يتفاعل مع نفسه",
              "hover/focus/active",
              "hover:bg-sky-700",
            ],
            cellsEn: [
              "Element reacting to itself",
              "hover/focus/active",
              "hover:bg-sky-700",
            ],
          },
          {
            cellsAr: [
              "ابن يتفاعل مع تمرير أبيه",
              "group-hover",
              "group-hover:opacity-100",
            ],
            cellsEn: [
              "Child reacting to parent hover",
              "group-hover",
              "group-hover:opacity-100",
            ],
          },
          {
            cellsAr: ["أخ لاحق يتفاعل مع حقل", "peer-*", "peer-invalid:block"],
            cellsEn: [
              "Later sibling reacting to a field",
              "peer-*",
              "peer-invalid:block",
            ],
          },
          {
            cellsAr: [
              "أب يتفاعل مع ابن محدد",
              "has-[]",
              "has-[:checked]:bg-sky-50",
            ],
            cellsEn: [
              "Parent reacting to a checked child",
              "has-[]",
              "has-[:checked]:bg-sky-50",
            ],
          },
          {
            cellsAr: [
              "حالة مكوّن دلالية",
              "aria-*/data-[]",
              "aria-expanded:bg-slate-100",
            ],
            cellsEn: [
              "Semantic component state",
              "aria-*/data-[]",
              "aria-expanded:bg-slate-100",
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
          ar: "hover فقط لإظهار أفعال مهمة: الجوال بلا تمرير فتختفي الأفعال عن أغلب المستخدمين. أظهرها دائمًا في اللمس أو اجعلها أزرارًا ظاهرة.",
          en: "hover-only reveal for important actions: mobile has no hover, so actions vanish for most users. Always show on touch or make them visible buttons.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "peer قبل العنصر المتأثر في HTML أو بعده بترتيب خاطئ: peer يؤثر في الإخوة اللاحقين فقط، فضع الحقل قبل التسمية أو الرسالة.",
          en: "peer placed after the affected element: peer only affects later siblings, so put the field before the label or message.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "نسيان حالة disabled بصريًا فيبدو الزر المعطل قابلًا للنقر ويحيّر المستخدم. بهتان ومؤشر ممنوع وإزالة hover.",
          en: "Forgetting disabled styling so a dead button looks clickable and confuses users. Fade it, not-allowed cursor, remove hover.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بطاقة كورس تفاعلية بالتمرير",
          en: "Hover-interactive course card",
        },
        prompt: {
          ar: "صورة تكبر وسهم ينزلق عند تمرير البطاقة كلها، مع بقاء الأفعال ظاهرة في الجوال.",
          en: "Image zooms and arrow slides on whole-card hover, actions still visible on mobile.",
        },
        requirements: {
          ar: ["group على البطاقة", "overflow-hidden لقص الصورة"],
          en: ["group on the card", "overflow-hidden to clip image"],
        },
        hint: {
          ar: "transition على العنصر المتحرك.",
          en: "transition on the moving element.",
        },
        solution: {
          language: "html",
          code: '<article class="group overflow-hidden rounded-2xl border border-slate-200 bg-white">\n  <img class="h-40 w-full object-cover transition duration-300 group-hover:scale-105" src="/c.jpg" alt="">\n  <div class="flex items-center justify-between p-4">\n    <h3 class="font-bold">كورس Tailwind</h3>\n    <span class="transition group-hover:-translate-x-1">←</span>\n  </div>\n</article>',
          explanation: {
            ar: "التمرير في أي مكان بالبطاقة يكبّر الصورة داخل إطارها ويزلق السهم باتجاه القراءة العربية.",
            en: "Hovering anywhere on the card zooms the image inside its frame and slides the arrow in Arabic reading direction.",
          },
        },
      },
      {
        title: {
          ar: "حقل بريد برسالة خطأ بلا JavaScript",
          en: "Email field with error message, no JavaScript",
        },
        prompt: {
          ar: "رسالة خطأ تظهر فقط عند إدخال بريد غير صالح بعد مغادرة الحقل تقريبًا.",
          en: "Error message appearing only for invalid email input.",
        },
        requirements: {
          ar: ["peer على الحقل", "رسالة hidden أساسًا"],
          en: ["peer on the field", "Message hidden by base"],
        },
        hint: {
          ar: "peer-invalid:not-placeholder-shown يمنع الخطأ قبل الكتابة.",
          en: "peer-invalid:not-placeholder-shown prevents error before typing.",
        },
        solution: {
          language: "html",
          code: '<div>\n  <input type="email" required placeholder="name@mail.com" class="peer w-full rounded-lg border px-4 py-2 invalid:border-rose-400">\n  <p class="mt-1 hidden text-sm text-rose-600 peer-invalid:not-placeholder-shown:block">أدخل بريدًا صحيحًا</p>\n</div>',
          explanation: {
            ar: "الرسالة مخفية حتى يكتب المستخدم شيئًا غير صالح؛ placeholder-shown يميز الفراغ الأول.",
            en: "Message stays hidden until the user types something invalid; placeholder-shown distinguishes initial emptiness.",
          },
        },
      },
    ],
    takeawaysAr: [
      "hover/focus/active/disabled حالات العنصر نفسه وكل زر يحتاجها كلها.",
      "group للأب وpeer للأخ اللاحق وhas للأب بناء على ابن.",
      "لا تخفِ أفعالًا مهمة خلف hover في عالم لمسي.",
    ],
    takeawaysEn: [
      "hover/focus/active/disabled are the element's own states; every button needs all.",
      "group for parent, peer for later sibling, has for parent by child.",
      "Never hide important actions behind hover in a touch world.",
    ],
    glossary: [
      {
        term: "State variant",
        termAr: "بادئة حالة",
        definition: {
          ar: "بادئة تطبق الكلاس عند حالة معينة مثل hover:.",
          en: "A prefix applying a class in a given state like hover:.",
        },
      },
      {
        term: "Group",
        termAr: "مجموعة أب",
        definition: {
          ar: "علامة group على أب ليتجاوب أبناؤه مع حالته.",
          en: "A group marker on a parent so children respond to its state.",
        },
      },
      {
        term: "Peer",
        termAr: "الأخ المؤثر",
        definition: {
          ar: "علامة peer على عنصر ليتجاوب إخوته اللاحقون مع حالته.",
          en: "A peer marker so later siblings respond to its state.",
        },
      },
      {
        term: "Focus-within",
        termAr: "تركيز داخلي",
        definition: {
          ar: "حالة أب عندما يكون التركيز على أي ابن داخله.",
          en: "Parent state when focus is on any child inside it.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<button class="rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white transition hover:bg-sky-700 focus-visible:ring-2 focus-visible:ring-sky-500 active:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-50">\n  احفظ التغييرات\n</button>',
    quiz: [
      {
        questionAr: "صورة تكبر عند تمرير أي مكان في بطاقتها. التقنية؟",
        questionEn:
          "Image zooms when hovering anywhere on its card. Technique?",
        optionsAr: [
          "group على البطاقة وgroup-hover:scale-105 على الصورة",
          "hover على الصورة فقط",
          "JavaScript بحدث mouseover",
          "peer على البطاقة",
        ],
        optionsEn: [
          "group on the card and group-hover:scale-105 on the image",
          "hover on the image only",
          "JavaScript mouseover handler",
          "peer on the card",
        ],
        answer: 0,
        explanationAr: "group ينقل حالة الأب لأبنائه دون JavaScript.",
        explanationEn:
          "group passes parent state to children without JavaScript.",
      },
      {
        questionAr: "رسالة خطأ بعد حقل بريد تظهر عند عدم الصلاحية. البادئة؟",
        questionEn:
          "Error message after an email field shows on invalidity. Prefix?",
        optionsAr: [
          "group-invalid:block",
          "peer-invalid:block مع peer على الحقل",
          "hover:block",
          "focus:block",
        ],
        optionsEn: [
          "group-invalid:block",
          "peer-invalid:block with peer on the field",
          "hover:block",
          "focus:block",
        ],
        answer: 1,
        explanationAr: "الرسالة أخ لاحق للحقل فهي حالة peer كلاسيكية.",
        explanationEn:
          "The message is a later sibling of the field — a classic peer case.",
      },
      {
        questionAr: "بطاقة خيار تتلون حدودها عندما يُختار راديو داخلها. الأقوى؟",
        questionEn:
          "Option card border colors when a radio inside is checked. Strongest tool?",
        optionsAr: [
          "peer-checked على البطاقة",
          "group-checked على البطاقة",
          "has-[:checked]:border-sky-500 على البطاقة",
          "hover:border-sky-500",
        ],
        optionsEn: [
          "peer-checked on the card",
          "group-checked on the card",
          "has-[:checked]:border-sky-500 on the card",
          "hover:border-sky-500",
        ],
        answer: 2,
        explanationAr: "has يختار الأب بناء على حالة ابن داخله.",
        explanationEn:
          "has selects the parent based on a child's state inside it.",
      },
      {
        questionAr: "أزرار حذف تظهر عند hover الصف فقط في تطبيق جوال. الحكم؟",
        questionEn:
          "Delete buttons appear only on row hover in a mobile app. Verdict?",
        optionsAr: [
          "صحيح وحديث",
          "صحيح إن كانت حمراء",
          "يُصلح بتكبير الصف",
          "خطأ: لا hover في اللمس فتختفي الأفعال؛ أظهرها أو وفّر بديلًا",
        ],
        optionsEn: [
          "Correct and modern",
          "Correct if red",
          "Fix by enlarging the row",
          "Wrong: no hover on touch, actions vanish; show them or provide an alternative",
        ],
        answer: 3,
        explanationAr:
          "الأفعال المهمة يجب أن تكون قابلة للاكتشاف باللمس ولوحة المفاتيح.",
        explanationEn:
          "Important actions must be discoverable by touch and keyboard.",
      },
    ],
  },
  {
    slug: "dark-mode",
    titleAr: "الوضع الداكن: نظام وتفضيل وتبديل يدوي (Dark Mode)",
    titleEn: "Dark Mode",
    summaryAr:
      "بادئة dark: تعمل مع تفضيل النظام افتراضيًا في v4، وتحويلها لتبديل يدوي بكلاس عبر @custom-variant، ومنع وميض الثيم الخاطئ عند التحميل.",
    summaryEn:
      "The dark: prefix follows system preference by default in v4, switching to manual class toggle via @custom-variant, and preventing wrong-theme flash on load.",
    duration: "75 دقيقة",
    source: "https://tailwindcss.com/docs/dark-mode",
    prerequisitesAr: ["دروس الألوان والحالات."],
    prerequisitesEn: ["Colors and states lessons."],
    objectivesAr: [
      "تنسيق عنصر للوضعين ببادئة dark:",
      "التمييز بين استراتيجية النظام واستراتيجية الكلاس",
      "تفعيل التبديل اليدوي في v4 بـ@custom-variant",
      "منع وميض الثيم الخاطئ بسطر قبل الرسم",
      "اختيار درجات داكنة لا تسحق التباين",
    ],
    objectivesEn: [
      "Style an element for both modes with dark:",
      "Distinguish system strategy from class strategy",
      "Enable manual toggle in v4 with @custom-variant",
      "Prevent wrong-theme flash with a pre-paint script",
      "Pick dark shades that do not crush contrast",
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
            "بادئة dark: تعمل مع تفضيل النظام افتراضيًا في v4، وتحويلها لتبديل يدوي بكلاس عبر @custom-variant، ومنع وميض الثيم الخاطئ عند التحميل.",
          ],
          en: [
            "The dark: prefix follows system preference by default in v4, switching to manual class toggle via @custom-variant, and preventing wrong-theme flash on load.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<div class="rounded-2xl bg-white p-6 text-slate-900 shadow dark:bg-slate-900 dark:text-slate-100">\n  <h3 class="font-bold">بطاقة بوضعين</h3>\n  <p class="mt-1 text-slate-600 dark:text-slate-400">فاتحة نهارًا وداكنة ليلًا حسب نظامك.</p>\n</div>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) الأساس للفاتح bg-white ونص slate-900، وdark:bg-slate-900 وdark:text-slate-100 يقلبان عند تفضيل النظام الداكن. (2-3) عنوان ونص ثانوي بدرجتين لكل وضع. بدّل مظهر نظامك أو متصفحك ولاحظ الانقلاب الفوري دون أي JavaScript — هذا افتراضي v4.",
            en: "Line by line: (1) light base bg-white slate-900 text; dark:bg-slate-900 and dark:text-slate-100 flip under system dark preference. (2-3) heading and secondary text with a shade per mode. Toggle your system or browser appearance and watch the instant flip with zero JavaScript — the v4 default.",
          },
          expectedOutput:
            "بطاقة بيضاء بنص داكن في الفاتح وكحلية بنص فاتح في الداكن",
        },
      },
      {
        title: {
          ar: "التبديل اليدوي ومنع الوميض",
          en: "Manual toggle and flash prevention",
        },
        paragraphs: {
          ar: [
            "افتراضيًا dark: في v4 تستجيب لاستعلام prefers-color-scheme أي إعداد نظام المستخدم. لكن أغلب المنتجات تريد زر تبديل يحفظ الاختيار: عرّف في CSS السطر @custom-variant dark (&:where(.dark, .dark *)); فتصبح dark: تعمل عندما يحمل عنصر أب (عادة html) كلاس dark. ثم زر يبدّل الكلاس ويحفظ في localStorage.",
            "مشكلة الوميض FOUC: إن قرأت localStorage بعد تحميل الصفحة رسم المتصفح الفاتح أولًا ثم قفز للداكن. الحل سكربت صغير متزامن في head قبل أي محتوى يقرأ التفضيل المحفوظ أو النظام ويضيف كلاس dark فورًا قبل الرسم الأول. في Next.js مكتبة next-themes تفعل هذا جاهزًا.",
            "ألوان داكنة جيدة ليست عكس الفاتحة آليًا: خلفية slate-950 أو 900 لا أسود صرف #000 القاسي، أسطح مرتفعة أفتح قليلًا من الخلفية (عكس منطق الظل)، نص أساسي slate-100 وثانوي slate-400، وحدود slate-800. والصور والرسوم قد تحتاج نسخًا أو تعتيمًا خفيفًا dark:opacity-90.",
          ],
          en: [
            "By default dark: in v4 responds to the prefers-color-scheme media query — the user's system setting. But most products want a toggle button that persists choice: define in CSS the line @custom-variant dark (&:where(.dark, .dark *)); and dark: then works when an ancestor (usually html) carries the dark class. A button toggles the class and saves to localStorage.",
            "The FOUC flash problem: reading localStorage after page load paints light first then jumps to dark. The fix is a small synchronous script in head before any content, reading saved preference or system and adding the dark class before first paint. In Next.js the next-themes library does this ready-made.",
            "Good dark colors are not mechanical inversion: background slate-950 or 900, not harsh pure #000 black; elevated surfaces slightly lighter than background (inverse of shadow logic); primary text slate-100, secondary slate-400; borders slate-800. Images and charts may need variants or slight dark:opacity-90 dimming.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '/* في ملف CSS الرئيسي بعد الاستيراد */\n@import "tailwindcss";\n@custom-variant dark (&:where(.dark, .dark *));\n\n<!-- في head قبل المحتوى: منع الوميض -->\n<script>\n  if (localStorage.theme === "dark" ||\n     (!localStorage.theme && matchMedia("(prefers-color-scheme: dark)").matches))\n    document.documentElement.classList.add("dark");\n</script>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (2) استيراد Tailwind. (3) @custom-variant يعيد تعريف dark: لتعني «داخل عنصر بكلاس dark» بدل استعلام النظام. (6-9) سكربت head المتزامن: إن حفظ المستخدم داكنًا أو لم يحفظ ونظامه داكن أضف كلاس dark على html قبل رسم أي شيء، فلا وميض. زر التبديل بعدها يقلب الكلاس ويحدّث localStorage.theme.",
            en: "Line by line: (2) import Tailwind. (3) @custom-variant redefines dark: to mean 'inside an element with the dark class' instead of the system query. (6-9) synchronous head script: if the user saved dark, or saved nothing and system is dark, add the dark class to html before painting anything — no flash. The toggle button then flips the class and updates localStorage.theme.",
          },
          expectedOutput:
            "صفحة تفتح مباشرة بالثيم المحفوظ دون وميض فاتح، وزر يبدّل بين الوضعين ويحفظ الاختيار",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي استراتيجية داكن؟",
          en: "Decision table: which dark strategy?",
        },
        headers: {
          ar: ["الحاجة", "الاستراتيجية", "الإعداد"],
          en: ["Need", "Strategy", "Setup"],
        },
        rows: [
          {
            cellsAr: [
              "احترام نظام المستخدم فقط",
              "افتراضي v4",
              "dark: دون أي إعداد",
            ],
            cellsEn: [
              "Respect system only",
              "v4 default",
              "dark: with no setup",
            ],
          },
          {
            cellsAr: [
              "زر تبديل مع حفظ الاختيار",
              "كلاس + localStorage",
              "@custom-variant + سكربت head",
            ],
            cellsEn: [
              "Toggle button with persistence",
              "class + localStorage",
              "@custom-variant + head script",
            ],
          },
          {
            cellsAr: [
              "Next.js جاهز بلا وميض",
              "next-themes",
              "ThemeProvider attribute=class",
            ],
            cellsEn: [
              "Ready Next.js without flash",
              "next-themes",
              "ThemeProvider attribute=class",
            ],
          },
          {
            cellsAr: [
              "ثلاثة خيارات: فاتح/داكن/نظام",
              "كلاس + قيمة system",
              "حفظ الخيار لا النتيجة",
            ],
            cellsEn: [
              "Three options: light/dark/system",
              "class + system value",
              "Persist the choice, not result",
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
          ar: "خلفية سوداء صرفة bg-black ونص أبيض صرف في كل مكان: تباين قاسٍ يجهد العين ويهدم التسلسل. slate-950 وslate-100 ألطف.",
          en: "Pure black bg-black and pure white text everywhere: harsh contrast straining eyes and flattening hierarchy. slate-950 and slate-100 are gentler.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "قراءة الثيم بعد التحميل فيومض الفاتح كل مرة لمستخدمي الداكن. سكربت head المتزامن قبل المحتوى هو الحل لا useEffect.",
          en: "Reading theme after load so light flashes every time for dark users. A synchronous head script before content is the fix, not useEffect.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "نسيان درجات dark: للنصوص الثانوية والحدود فتبقى فاتحة صارخة على الداكن. راجع كل لون: خلفية ونص وحد وحالة.",
          en: "Forgetting dark: shades for secondary text and borders, leaving them glaringly light on dark. Audit every color: background, text, border, state.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "حوّل بطاقة لتدعم الوضعين",
          en: "Convert a card to both modes",
        },
        prompt: {
          ar: "بطاقة فاتحة بخلفية ونص وحد ونص ثانوي؛ أضف مقابلات داكنة كاملة.",
          en: "Light card with background, text, border, secondary; add full dark counterparts.",
        },
        requirements: {
          ar: ["أربعة ألوان بزوجين", "لا أسود صرف"],
          en: ["Four colors paired", "No pure black"],
        },
        hint: {
          ar: "الحد الداكن slate-800.",
          en: "Dark border is slate-800.",
        },
        solution: {
          language: "html",
          code: '<div class="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">\n  <h3 class="font-bold text-slate-900 dark:text-slate-100">العنوان</h3>\n  <p class="text-slate-600 dark:text-slate-400">النص الثانوي</p>\n</div>',
          explanation: {
            ar: "كل لون فاتح له مقابل داكن مدروس لا معكوس آليًا.",
            en: "Every light color has a considered dark counterpart, not mechanical inversion.",
          },
        },
      },
      {
        title: {
          ar: "زر تبديل يحفظ الاختيار",
          en: "Toggle button persisting choice",
        },
        prompt: {
          ar: "زر يقلب كلاس dark على html ويحفظ في localStorage، مع سكربت منع الوميض.",
          en: "Button flipping the dark class on html and saving to localStorage, with anti-flash script.",
        },
        requirements: {
          ar: ["@custom-variant معرفة", "سكربت في head"],
          en: ["@custom-variant defined", "Script in head"],
        },
        hint: {
          ar: "document.documentElement هو html.",
          en: "document.documentElement is html.",
        },
        solution: {
          language: "html",
          code: "<button onclick=\"const d=document.documentElement.classList.toggle('dark');localStorage.theme=d?'dark':'light'\"\n  class=\"rounded-lg border px-4 py-2 dark:border-slate-700\">بدّل المظهر</button>",
          explanation: {
            ar: "النقر يقلب الكلاس فيتحدث كل dark: فورًا ويُحفظ الاختيار للزيارة القادمة بلا وميض.",
            en: "Click flips the class, every dark: updates instantly, and choice persists flash-free next visit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "dark: افتراضيًا تتبع نظام المستخدم في v4.",
      "@custom-variant يحوّلها لتبديل يدوي بكلاس dark.",
      "سكربت head المتزامن يمنع وميض الثيم الخاطئ.",
    ],
    takeawaysEn: [
      "dark: follows the user's system by default in v4.",
      "@custom-variant converts it to manual class toggling.",
      "A synchronous head script prevents wrong-theme flash.",
    ],
    glossary: [
      {
        term: "prefers-color-scheme",
        termAr: "تفضيل لون النظام",
        definition: {
          ar: "استعلام وسائط يكشف إعداد مظهر نظام المستخدم.",
          en: "Media query detecting the user's system appearance setting.",
        },
      },
      {
        term: "FOUC",
        termAr: "وميض بلا تنسيق",
        definition: {
          ar: "رسم الصفحة لحظة بشكل ثم قفزها لشكل آخر.",
          en: "Page painting briefly one way then jumping to another.",
        },
      },
      {
        term: "Custom variant",
        termAr: "بادئة مخصصة",
        definition: {
          ar: "تعريف بادئة حالة جديدة في v4 بـ@custom-variant.",
          en: "Defining a new state prefix in v4 with @custom-variant.",
        },
      },
      {
        term: "Surface",
        termAr: "سطح",
        definition: {
          ar: "خلفية عنصر مرتفع كبطاقة فوق خلفية الصفحة.",
          en: "Background of an elevated element like a card over the page.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<div class="rounded-2xl bg-white p-6 text-slate-900 shadow dark:bg-slate-900 dark:text-slate-100">\n  <h3 class="font-bold">بطاقة بوضعين</h3>\n  <p class="mt-1 text-slate-600 dark:text-slate-400">فاتحة نهارًا وداكنة ليلًا حسب نظامك.</p>\n</div>',
    quiz: [
      {
        questionAr: "في v4 دون أي إعداد، متى تطبق dark:bg-slate-900؟",
        questionEn: "In v4 with no setup, when does dark:bg-slate-900 apply?",
        optionsAr: [
          "عندما يحمل html كلاس dark",
          "عندما يفضّل نظام المستخدم الوضع الداكن",
          "ليلًا حسب ساعة الجهاز",
          "عند تمرير الماوس",
        ],
        optionsEn: [
          "When html carries the dark class",
          "When the user's system prefers dark mode",
          "At night by device clock",
          "On mouse hover",
        ],
        answer: 1,
        explanationAr:
          "الافتراضي استعلام prefers-color-scheme؛ الكلاس يحتاج @custom-variant.",
        explanationEn:
          "Default is the prefers-color-scheme query; class needs @custom-variant.",
      },
      {
        questionAr:
          "زر تبديلك يعمل لكن الصفحة تومض فاتحة عند كل تحميل لمستخدمي الداكن. الإصلاح؟",
        questionEn:
          "Toggle works but page flashes light on every load for dark users. Fix?",
        optionsAr: [
          "تأخير إظهار الصفحة ثانية",
          "حفظ الثيم في cookie فقط",
          "سكربت متزامن في head يضيف كلاس dark قبل الرسم الأول",
          "إلغاء الوضع الفاتح",
        ],
        optionsEn: [
          "Delay showing the page a second",
          "Save theme in a cookie only",
          "Synchronous head script adding the dark class before first paint",
          "Remove light mode",
        ],
        answer: 2,
        explanationAr:
          "الوميض لأن الثيم يُقرأ بعد الرسم؛ القراءة قبل الرسم تلغيه.",
        explanationEn:
          "Flash happens because theme is read after paint; reading before paint eliminates it.",
      },
      {
        questionAr: "خلفية داكنة مهنية لبطاقة على صفحة slate-950؟",
        questionEn: "Professional dark card background on a slate-950 page?",
        optionsAr: [
          "black صرف",
          "slate-950 نفسها بلا حد",
          "white بشفافية 50%",
          "slate-900 أفتح قليلًا من الخلفية للإبراز",
        ],
        optionsEn: [
          "Pure black",
          "Same slate-950 with no border",
          "White at 50% opacity",
          "slate-900 slightly lighter than background for elevation",
        ],
        answer: 3,
        explanationAr:
          "في الداكن الأسطح المرتفعة أفتح من الخلفية عكس منطق الظل الفاتح.",
        explanationEn:
          "In dark mode elevated surfaces are lighter than background, inverse of light shadow logic.",
      },
      {
        questionAr: "ما دور @custom-variant dark في v4؟",
        questionEn: "What does @custom-variant dark do in v4?",
        optionsAr: [
          "يعيد تعريف dark: لتعمل بكلاس dark على أب بدل استعلام النظام",
          "يضيف ألوانًا داكنة جديدة",
          "يفعّل الوضع الداكن تلقائيًا ليلًا",
          "يضغط ملف CSS",
        ],
        optionsEn: [
          "Redefines dark: to work via a dark class on an ancestor instead of the system query",
          "Adds new dark colors",
          "Auto-enables dark at night",
          "Compresses the CSS file",
        ],
        answer: 0,
        explanationAr: "هو جسر استراتيجية الكلاس للتبديل اليدوي في v4.",
        explanationEn:
          "It is the bridge to class strategy for manual toggling in v4.",
      },
    ],
  },
  {
    slug: "transitions-animations",
    titleAr:
      "الانتقالات والحركات والتحويلات (Transitions, Transforms, Animations)",
    titleEn: "Transitions, Transforms, Animations",
    summaryAr:
      "transition وduration وease وscale وrotate وtranslate وحركات animate الجاهزة والمخصصة، مع احترام prefers-reduced-motion.",
    summaryEn:
      "transition, duration, ease, scale, rotate, translate, built-in and custom animate utilities, respecting prefers-reduced-motion.",
    duration: "75 دقيقة",
    source: "https://tailwindcss.com/docs/transition-property",
    prerequisitesAr: ["دروس الحالات وgroup."],
    prerequisitesEn: ["States and group lessons."],
    objectivesAr: [
      "تنعيم تغير الحالات بـtransition وduration",
      "تحويلات scale وrotate وtranslate دون كسر التخطيط",
      "حركات animate-spin وpulse وbounce وping ومتى تستخدم",
      "حركة مخصصة بـ@theme و--animate-*",
      "احترام تقليل الحركة بـmotion-safe وmotion-reduce",
    ],
    objectivesEn: [
      "Smooth state changes with transition and duration",
      "scale, rotate, translate transforms without breaking layout",
      "animate-spin, pulse, bounce, ping and when to use each",
      "Custom animation with @theme and --animate-*",
      "Respect reduced motion with motion-safe and motion-reduce",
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
            "transition وduration وease وscale وrotate وtranslate وحركات animate الجاهزة والمخصصة، مع احترام prefers-reduced-motion.",
          ],
          en: [
            "transition, duration, ease, scale, rotate, translate, built-in and custom animate utilities, respecting prefers-reduced-motion.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<button class="rounded-lg bg-violet-600 px-6 py-3 font-semibold text-white transition duration-300 hover:scale-105 hover:bg-violet-700 active:scale-95">\n  مرّر واضغط\n</button>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) زر بنفسجي مع transition تنعّم كل التغيرات، duration-300 ثلاثمئة مللي ثانية، hover:scale-105 يكبر 5% عند التمرير، hover:bg-violet-700 يغمق، active:scale-95 ينكمش لحظة الضغط فيعطي إحساسًا ملموسًا. التحويلات لا تدفع الجيران لأنها بصرية فقط لا تخطيطية.",
            en: "Line by line: (1) violet button with transition smoothing all changes, duration-300 = 300ms, hover:scale-105 grows 5% on hover, hover:bg-violet-700 darkens, active:scale-95 shrinks at press for tactile feel. Transforms never push neighbors because they are visual only, not layout.",
          },
          expectedOutput:
            "زر بنفسجي يكبر قليلًا ويغمق عند التمرير وينكمش لحظة الضغط بسلاسة",
        },
      },
      {
        title: {
          ar: "إيقاع الحركة وحدودها",
          en: "Motion rhythm and its limits",
        },
        paragraphs: {
          ar: [
            "مدد مهنية: 150-200ms لتغيرات لون وhover، 300ms لتحويلات وظهور، 500ms فأكثر لعناصر كبيرة داخلة. ease-out للدخول (يبدأ سريعًا ويستقر)، ease-in للخروج، وease-in-out للحركة ذهابًا وإيابًا. transition-colors أخف من transition-all التي قد تنعّم خصائص لم تقصدها وتكلف أداء؛ حدّد ما يتحرك: transition-transform أو transition-opacity.",
            "الحركات الجاهزة: animate-spin لدوّار تحميل، animate-pulse لهياكل تحميل نابضة، animate-bounce لعنصر يلفت بلطف، animate-ping لنقطة إشعار متمددة. حركة مخصصة في v4: عرّف --animate-fade-in في @theme مع @keyframes داخلها فيتولد كلاس animate-fade-in. وtransform-origin عبر origin-top يحدد نقطة ارتكاز التكبير والدوران للقوائم المنسدلة.",
            "إمكانية الوصول: بعض المستخدمين تصيبهم الحركة بدوار؛ نظامهم يعلن prefers-reduced-motion. غلّف الحركات غير الأساسية بـmotion-safe:animate-... فلا تعمل إلا لمن لم يطلب التقليل، أو عطّلها بـmotion-reduce:transition-none. الحركة الزائدة في كل عنصر تشتت وتتعب؛ حرّك ما يشرح تغيرًا: ظهور، انتقال، تأكيد فعل.",
          ],
          en: [
            "Professional durations: 150-200ms for color and hover changes, 300ms for transforms and entrances, 500ms+ for large entering elements. ease-out for entering (starts fast, settles), ease-in for exiting, ease-in-out for back-and-forth. transition-colors is lighter than transition-all, which may smooth unintended properties and cost performance; specify what moves: transition-transform or transition-opacity.",
            "Built-in animations: animate-spin for loading spinners, animate-pulse for pulsing skeletons, animate-bounce for a gently attention-seeking element, animate-ping for an expanding notification dot. Custom animation in v4: define --animate-fade-in in @theme with @keyframes inside it and an animate-fade-in class is generated. transform-origin via origin-top sets the pivot for scaling and rotation in dropdowns.",
            "Accessibility: motion makes some users dizzy; their system announces prefers-reduced-motion. Wrap non-essential motion in motion-safe:animate-... so it runs only for those who did not request reduction, or disable with motion-reduce:transition-none. Excess motion everywhere distracts and fatigues; animate what explains a change: appearance, transition, action confirmation.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<div class="flex items-center gap-3">\n  <span class="relative flex h-3 w-3">\n    <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none"></span>\n    <span class="relative inline-flex h-3 w-3 rounded-full bg-emerald-500"></span>\n  </span>\n  <span class="text-sm font-medium">متصل الآن</span>\n</div>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) صف بمحاذاة وفجوة. (2) حاوية نسبية 12px. (3) دائرة مطلقة animate-ping تتمدد وتتلاشى كرادار، مع motion-reduce:animate-none إيقاف لمن طلب تقليل الحركة. (4) دائرة ثابتة فوقها. (6) نص الحالة. مؤشر حضور حي بلا JavaScript ولا صور.",
            en: "Line by line: (1) row with alignment and gap. (2) 12px relative container. (3) absolute circle animate-ping expanding and fading like radar, with motion-reduce:animate-none stopping it for reduced-motion users. (4) static circle on top. (6) status text. A live presence indicator with no JavaScript or images.",
          },
          expectedOutput: "نقطة خضراء نابضة بموجة متمددة بجانب نص متصل الآن",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي حركة؟",
          en: "Decision table: which motion?",
        },
        headers: {
          ar: ["الموقف", "الأداة", "المدة"],
          en: ["Situation", "Tool", "Duration"],
        },
        rows: [
          {
            cellsAr: ["تغير لون عند hover", "transition-colors", "150ms"],
            cellsEn: ["Color change on hover", "transition-colors", "150ms"],
          },
          {
            cellsAr: [
              "بطاقة ترتفع عند التمرير",
              "transition + hover:-translate-y-1",
              "300ms",
            ],
            cellsEn: [
              "Card lifting on hover",
              "transition + hover:-translate-y-1",
              "300ms",
            ],
          },
          {
            cellsAr: ["تحميل جارٍ", "animate-spin", "مستمرة"],
            cellsEn: ["Loading in progress", "animate-spin", "continuous"],
          },
          {
            cellsAr: ["هيكل محتوى ينتظر", "animate-pulse", "مستمرة"],
            cellsEn: [
              "Skeleton awaiting content",
              "animate-pulse",
              "continuous",
            ],
          },
          {
            cellsAr: [
              "قائمة منسدلة تظهر",
              "animate مخصصة fade/scale",
              "200ms ease-out",
            ],
            cellsEn: [
              "Dropdown appearing",
              "custom fade/scale animate",
              "200ms ease-out",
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
          ar: "transition-all على عناصر كثيرة: تنعّم خصائص تخطيطية غالية وتسبب حركات غير مقصودة. حدّد transition-colors أو transform.",
          en: "transition-all on many elements: smooths expensive layout properties and causes unintended motion. Specify transition-colors or transform.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "تحريك width وheight وtop في الحركات: إعادة تخطيط كل إطار وتقطيع. حرّك transform وopacity فقط فهما على GPU.",
          en: "Animating width, height, and top: relayout every frame and jank. Animate transform and opacity only; they run on the GPU.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "حركة دائمة صاخبة في كل مكان تتجاهل prefers-reduced-motion: دوار حقيقي لبعض المستخدمين. motion-safe غلاف افتراضي للحركات الزخرفية.",
          en: "Loud perpetual motion everywhere ignoring prefers-reduced-motion: real dizziness for some users. motion-safe is the default wrapper for decorative motion.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بطاقة ترتفع بظل عند التمرير",
          en: "Card lifting with shadow on hover",
        },
        prompt: {
          ar: "بطاقة ترتفع 4px ويكبر ظلها بسلاسة عند التمرير دون إزاحة جيرانها.",
          en: "Card rising 4px with growing shadow smoothly on hover without shifting neighbors.",
        },
        requirements: {
          ar: ["transition محددة الخصائص", "translate لا margin"],
          en: ["Specified transition properties", "translate, not margin"],
        },
        hint: {
          ar: "hover:-translate-y-1 سالب للأعلى.",
          en: "hover:-translate-y-1 negative is up.",
        },
        solution: {
          language: "html",
          code: '<article class="rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">\n  <h3 class="font-bold">بطاقة حية</h3>\n</article>',
          explanation: {
            ar: "الارتفاع بصري بالتحويل فلا يتحرك أي جار، والظل يكبر معه فيوحي بالاقتراب.",
            en: "Lift is visual via transform so no neighbor moves, shadow grows with it implying approach.",
          },
        },
      },
      {
        title: {
          ar: "هيكل تحميل نابض",
          en: "Pulsing loading skeleton",
        },
        prompt: {
          ar: "هيكل بطاقة رمادي نابض يحاكي شكل المحتوى القادم ويحترم تقليل الحركة.",
          en: "Gray pulsing card skeleton mimicking incoming content shape, respecting reduced motion.",
        },
        requirements: {
          ar: ["animate-pulse", "motion-reduce بديل"],
          en: ["animate-pulse", "motion-reduce fallback"],
        },
        hint: {
          ar: "أشكال الهيكل تطابق المحتوى الحقيقي.",
          en: "Skeleton shapes match real content.",
        },
        solution: {
          language: "html",
          code: '<div class="animate-pulse rounded-2xl border border-slate-200 p-5 motion-reduce:animate-none">\n  <div class="h-4 w-1/3 rounded bg-slate-200"></div>\n  <div class="mt-3 h-4 w-full rounded bg-slate-200"></div>\n  <div class="mt-2 h-4 w-2/3 rounded bg-slate-200"></div>\n</div>',
          explanation: {
            ar: "نبض هادئ يوحي بالتحميل دون دوّار، ويتوقف تمامًا لمن طلب تقليل الحركة.",
            en: "Calm pulse implies loading without a spinner, stopping entirely for reduced-motion users.",
          },
        },
      },
    ],
    takeawaysAr: [
      "150-300ms وease-out للدخول إيقاع مهني آمن.",
      "حرّك transform وopacity فقط لأداء سلس.",
      "motion-safe غلاف الحركات الزخرفية احترامًا لتقليل الحركة.",
    ],
    takeawaysEn: [
      "150-300ms and ease-out for entrances is a safe professional rhythm.",
      "Animate transform and opacity only for smooth performance.",
      "motion-safe wraps decorative motion respecting reduced-motion.",
    ],
    glossary: [
      {
        term: "Transition",
        termAr: "انتقال",
        definition: {
          ar: "تنعيم تغير خاصية بين حالتين عبر زمن.",
          en: "Smoothing a property change between states over time.",
        },
      },
      {
        term: "Transform",
        termAr: "تحويل",
        definition: {
          ar: "تكبير ودوران وإزاحة بصرية دون تأثير في التخطيط.",
          en: "Visual scale, rotate, translate without layout effect.",
        },
      },
      {
        term: "Easing",
        termAr: "منحنى تسارع",
        definition: {
          ar: "توزيع سرعة الحركة عبر زمنها.",
          en: "How motion speed distributes over its duration.",
        },
      },
      {
        term: "Reduced motion",
        termAr: "تقليل الحركة",
        definition: {
          ar: "تفضيل نظام يطلب إيقاف الحركات غير الأساسية.",
          en: "System preference requesting non-essential motion stop.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<button class="rounded-lg bg-violet-600 px-6 py-3 font-semibold text-white transition duration-300 hover:scale-105 hover:bg-violet-700 active:scale-95">\n  مرّر واضغط\n</button>',
    quiz: [
      {
        questionAr: "قائمة منسدلة تتحرك بتقطيع لأنك تحرّك height. الإصلاح؟",
        questionEn:
          "Dropdown animates with jank because you animate height. Fix?",
        optionsAr: [
          "زيادة duration لثانية",
          "إضافة will-change لكل شيء",
          "حرّك transform scale/translate وopacity بدل أبعاد التخطيط",
          "حذف الحركة نهائيًا دائمًا",
        ],
        optionsEn: [
          "Increase duration to a second",
          "Add will-change everywhere",
          "Animate transform scale/translate and opacity instead of layout dimensions",
          "Always delete animation entirely",
        ],
        answer: 2,
        explanationAr: "transform وopacity على GPU بلا إعادة تخطيط كل إطار.",
        explanationEn:
          "transform and opacity run on GPU without per-frame relayout.",
      },
      {
        questionAr: "مدة مناسبة لتغير لون زر عند hover؟",
        questionEn: "Fitting duration for button color change on hover?",
        optionsAr: ["1000ms", "0ms دائمًا", "5000ms", "150-200ms"],
        optionsEn: ["1000ms", "Always 0ms", "5000ms", "150-200ms"],
        answer: 3,
        explanationAr: "قصيرة بما يكفي للاستجابة وطويلة بما يكفي للنعومة.",
        explanationEn:
          "Short enough to feel responsive, long enough to feel smooth.",
      },
      {
        questionAr:
          "مستخدم فعّل تقليل الحركة في نظامه وموقعك مليء بـanimate-bounce. واجبك؟",
        questionEn:
          "User enabled reduced motion and your site is full of animate-bounce. Your duty?",
        optionsAr: [
          "تغليف الزخرفي بـmotion-safe أو تعطيله بـmotion-reduce",
          "تجاهله، الحركة هوية العلامة",
          "تقليل السرعة فقط",
          "إظهار تنبيه اعتذار",
        ],
        optionsEn: [
          "Wrap decorative motion in motion-safe or disable via motion-reduce",
          "Ignore it; motion is brand identity",
          "Only slow it down",
          "Show an apology notice",
        ],
        answer: 0,
        explanationAr: "تقليل الحركة حاجة صحية لبعض المستخدمين لا تفضيل جمالي.",
        explanationEn:
          "Reduced motion is a health need for some users, not an aesthetic preference.",
      },
      {
        questionAr: "لماذا transition-colors أفضل من transition-all لزر؟",
        questionEn:
          "Why is transition-colors better than transition-all for a button?",
        optionsAr: [
          "أقصر كتابة فقط",
          "تنعّم اللون فقط فلا حركات مفاجئة ولا كلفة خصائص تخطيطية",
          "تدعم ألوانًا أكثر",
          "تعمل دون hover",
        ],
        optionsEn: [
          "Only shorter to write",
          "Smooths color only: no surprise motion, no layout-property cost",
          "Supports more colors",
          "Works without hover",
        ],
        answer: 1,
        explanationAr: "تحديد ما يتحرك يمنع تنعيم خصائص لم تقصدها.",
        explanationEn:
          "Specifying what moves prevents smoothing unintended properties.",
      },
    ],
  },
  {
    slug: "components-buttons-cards",
    titleAr: "مكونات أساسية: أزرار وشارات وبطاقات (Buttons, Badges, Cards)",
    titleEn: "Buttons, Badges, Cards",
    summaryAr:
      "بناء أزرار بأنواع وأحجام وشارات وبطاقات احترافية باتساق نظامي: حالات كاملة ومساحات لمس وأيقونات، قبل استخراجها مكونات.",
    summaryEn:
      "Building buttons in variants and sizes, badges, and professional cards with system consistency: complete states, touch targets, and icons, before extracting components.",
    duration: "80 دقيقة",
    source: "https://tailwindcss.com/docs/hover-focus-and-other-states",
    prerequisitesAr: ["دروس الحالات والحركة والحدود."],
    prerequisitesEn: ["States, motion, and borders lessons."],
    objectivesAr: [
      "بناء زر بأنواع primary وsecondary وghost وdanger",
      "أحجام أزرار بمساحة لمس لا تقل عن 44px",
      "شارات حالة بألوان دلالية ودرجات آمنة",
      "بطاقة كاملة بصورة ومحتوى وأفعال مصطفة",
      "اتساق الحشوة والزوايا عبر المكونات كلها",
    ],
    objectivesEn: [
      "Build primary, secondary, ghost, and danger buttons",
      "Button sizes with at least 44px touch targets",
      "Status badges with semantic colors and safe shades",
      "Complete card with image, content, and aligned actions",
      "Consistent padding and radius across all components",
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
            "بناء أزرار بأنواع وأحجام وشارات وبطاقات احترافية باتساق نظامي: حالات كاملة ومساحات لمس وأيقونات، قبل استخراجها مكونات.",
          ],
          en: [
            "Building buttons in variants and sizes, badges, and professional cards with system consistency: complete states, touch targets, and icons, before extracting components.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<div class="flex flex-wrap gap-3">\n  <button class="rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white hover:bg-sky-700">أساسي</button>\n  <button class="rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-semibold text-slate-700 hover:bg-slate-50">ثانوي</button>\n  <button class="rounded-lg px-5 py-2.5 font-semibold text-sky-700 hover:bg-sky-50">شبحي</button>\n</div>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) صف أزرار يلتف عند الضيق بفجوات gap-3. (2) أساسي ممتلئ بالأزرق للفعل الأهم في الشاشة. (3) ثانوي بإطار وخلفية بيضاء لفعل بديل. (4) شبحي بلا إطار ولا خلفية لأفعال هادئة كإلغاء. الثلاثة بنفس الحشوة والزوايا والوزن فيبدون عائلة واحدة؛ التسلسل بالألوان لا بالأحجام.",
            en: "Line by line: (1) wrapping button row with gap-3. (2) filled blue primary for the screen's most important action. (3) outlined white secondary for an alternative action. (4) ghost with no border or background for quiet actions like cancel. All three share padding, radius, and weight so they read as one family; hierarchy by color, not size.",
          },
          expectedOutput:
            "ثلاثة أزرار متساوية الحجم: أزرق ممتلئ وأبيض بإطار وشفاف هادئ",
        },
      },
      {
        title: {
          ar: "نظام المكون لا مكونات متناثرة",
          en: "A component system, not scattered components",
        },
        paragraphs: {
          ar: [
            "الزر المهني له خمس حالات على الأقل: أساسية وhover وfocus-visible وactive وdisabled، وربما تحميل بدوّار ونص «جارٍ الحفظ» مع تعطيل النقر المزدوج. مساحة اللمس لا تقل عن 44×44px إرشاديًا؛ py-2.5 مع نص base يقترب منها، والأزرار الأيقونية وحدها تحتاج p-2.5 على الأقل وaria-label يصف الفعل لقارئ الشاشة.",
            "الشارات badges لتصنيف وحالة: bg-emerald-100 text-emerald-800 للنجاح، amber للتحذير، rose للخطر، slate للمحايد — خلفية 100 ونص 800 قاعدة تباين آمنة. نقطة ملونة صغيرة داخل الشارة تزيد الوضوح دون اعتماد على اللون وحده؛ النص نفسه يحمل المعنى دائمًا.",
            "البطاقة الاحترافية: صورة بنسبة ثابتة aspect-video وobject-cover فلا تتمدد، محتوى بحشوة موحدة p-5، عنوان line-clamp-2، وصف line-clamp-3، وسطر أفعال mt-auto مصطف أسفلًا. زوايا البطاقة rounded-2xl والصورة داخلها مقصوصة بـoverflow-hidden على البطاقة. اتساق هذه القرارات عبر الموقع هو ما يجعله يبدو منتجًا واحدًا.",
          ],
          en: [
            "A professional button has at least five states: base, hover, focus-visible, active, disabled — plus maybe loading with spinner and 'Saving...' text preventing double clicks. Touch target at least 44×44px as guidance; py-2.5 with base text approaches it, and icon-only buttons need at least p-2.5 plus an aria-label describing the action for screen readers.",
            "Badges classify and show status: bg-emerald-100 text-emerald-800 success, amber warning, rose danger, slate neutral — 100 background with 800 text is a safe contrast rule. A small colored dot inside adds clarity without relying on color alone; the text itself always carries meaning.",
            "Professional card: fixed-ratio aspect-video image with object-cover so it never stretches, uniform p-5 content padding, line-clamp-2 title, line-clamp-3 description, mt-auto action row aligned at bottom. Card radius rounded-2xl with image clipped by overflow-hidden on the card. Consistency of these decisions across the site is what makes it feel like one product.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<article class="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">\n  <img class="aspect-video w-full object-cover" src="/course.jpg" alt="غلاف الكورس">\n  <div class="flex flex-1 flex-col p-5">\n    <span class="w-fit rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">متاح الآن</span>\n    <h3 class="mt-3 line-clamp-2 font-bold">تصميم الواجهات بـTailwind CSS من الصفر إلى الاحتراف</h3>\n    <p class="mt-1 line-clamp-2 text-sm text-slate-600">وحدات عملية بمشروع ختامي كامل.</p>\n    <div class="mt-4 flex items-center justify-between pt-2 sm:mt-auto">\n      <span class="font-black">مجاني</span>\n      <button class="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700">ابدأ الآن</button>\n    </div>\n  </div>\n</article>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) بطاقة عمودية مقصوصة الزوايا بإطار وظل خفيف. (2) صورة بنسبة 16:9 وobject-cover. (3) محتوى flex-1 عمودي بحشوة p-5. (4) شارة نجاح w-fit بعرض محتواها. (5-6) عنوان ووصف مقصوصان بسطرين. (7-10) سطر سعر وزر مدفوع للأسفل بـmt-auto فيصطف عبر البطاقات. هذه بطاقة منتج جاهزة للشبكة.",
            en: "Line by line: (1) vertical card with clipped corners, border, subtle shadow. (2) 16:9 object-cover image. (3) flex-1 vertical content with p-5. (4) w-fit success badge sized to content. (5-6) two-line clamped title and description. (7-10) price and button row pushed bottom by mt-auto aligning across cards. A product card ready for the grid.",
          },
          expectedOutput:
            "بطاقة كورس بصورة علوية وشارة خضراء وعنوان ووصف مقصوصين وسعر وزر مصطفين أسفلًا",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: أي نوع زر؟",
          en: "Decision table: which button variant?",
        },
        headers: {
          ar: ["الفعل", "النوع", "مثال"],
          en: ["Action", "Variant", "Example"],
        },
        rows: [
          {
            cellsAr: [
              "الأهم في الشاشة (حفظ، شراء)",
              "primary ممتلئ",
              "bg-sky-600 text-white",
            ],
            cellsEn: [
              "Most important on screen (save, buy)",
              "filled primary",
              "bg-sky-600 text-white",
            ],
          },
          {
            cellsAr: [
              "بديل مهم (معاينة)",
              "secondary بإطار",
              "border bg-white",
            ],
            cellsEn: [
              "Important alternative (preview)",
              "outlined secondary",
              "border bg-white",
            ],
          },
          {
            cellsAr: [
              "هادئ (إلغاء، رجوع)",
              "ghost",
              "text-sky-700 hover:bg-sky-50",
            ],
            cellsEn: [
              "Quiet (cancel, back)",
              "ghost",
              "text-sky-700 hover:bg-sky-50",
            ],
          },
          {
            cellsAr: [
              "مدمر (حذف نهائي)",
              "danger أحمر",
              "bg-rose-600 text-white",
            ],
            cellsEn: [
              "Destructive (permanent delete)",
              "red danger",
              "bg-rose-600 text-white",
            ],
          },
          {
            cellsAr: [
              "غير متاح حاليًا",
              "disabled باهت",
              "opacity-50 cursor-not-allowed",
            ],
            cellsEn: [
              "Currently unavailable",
              "faded disabled",
              "opacity-50 cursor-not-allowed",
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
          ar: "زرّان primary ممتلئان متنافسان في شاشة واحدة: لا يعرف المستخدم الأهم. أساسي واحد لكل سياق والباقي ثانوي أو شبحي.",
          en: "Two competing filled primaries on one screen: users cannot tell the important one. One primary per context; the rest secondary or ghost.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "أزرار أيقونية صغيرة 24px بلا aria-label: صعبة اللمس وغامضة لقارئ الشاشة. كبّر منطقة اللمس وسمِّ الفعل.",
          en: "Tiny 24px icon buttons without aria-label: hard to tap, meaningless to screen readers. Enlarge the touch area and name the action.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "صورة بطاقة بلا aspect ولا object-cover فتتمدد وتتشوه حسب أبعاد الرفع. ثبّت النسبة والقص دائمًا.",
          en: "Card image without aspect or object-cover stretching by upload dimensions. Always fix ratio and crop.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مجموعة أزرار بأنواعها وحالاتها",
          en: "Button set with variants and states",
        },
        prompt: {
          ar: "أربعة أزرار: أساسي وثانوي وشبحي وخطر، كلها بحالات hover وfocus وdisabled موحدة.",
          en: "Four buttons: primary, secondary, ghost, danger, all with unified hover, focus, disabled states.",
        },
        requirements: {
          ar: ["نفس الحشوة والزوايا", "focus-visible للكل"],
          en: ["Same padding and radius", "focus-visible for all"],
        },
        hint: {
          ar: "انسخ هيكل الأساسي وبدّل الألوان فقط.",
          en: "Copy the primary skeleton, change only colors.",
        },
        solution: {
          language: "html",
          code: '<div class="flex flex-wrap gap-3">\n  <button class="rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white transition hover:bg-sky-700 focus-visible:ring-2 focus-visible:ring-sky-500 disabled:opacity-50">حفظ</button>\n  <button class="rounded-lg border border-slate-300 px-5 py-2.5 font-semibold transition hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-sky-500 disabled:opacity-50">معاينة</button>\n  <button class="rounded-lg px-5 py-2.5 font-semibold text-slate-600 transition hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-sky-500 disabled:opacity-50">إلغاء</button>\n  <button class="rounded-lg bg-rose-600 px-5 py-2.5 font-semibold text-white transition hover:bg-rose-700 focus-visible:ring-2 focus-visible:ring-rose-500 disabled:opacity-50">حذف</button>\n</div>',
          explanation: {
            ar: "عائلة أزرار متسقة تختلف بالألوان فقط؛ التسلسل والخطر واضحان فورًا.",
            en: "A consistent button family differing only in color; hierarchy and danger are instantly clear.",
          },
        },
      },
      {
        title: {
          ar: "شارات حالة دلالية",
          en: "Semantic status badges",
        },
        prompt: {
          ar: "أربع شارات: نشط وقيد المراجعة ومرفوض ومسودة، بنقطة ملونة ونص يحمل المعنى.",
          en: "Four badges: active, in review, rejected, draft, with colored dot and meaning-carrying text.",
        },
        requirements: {
          ar: ["خلفية 100 ونص 800", "لا اعتماد على اللون وحده"],
          en: ["100 background, 800 text", "No color-only meaning"],
        },
        hint: {
          ar: "النقطة span صغيرة rounded-full.",
          en: "Dot is a small rounded-full span.",
        },
        solution: {
          language: "html",
          code: '<div class="flex flex-wrap gap-2">\n  <span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800"><span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>نشط</span>\n  <span class="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800"><span class="h-1.5 w-1.5 rounded-full bg-amber-500"></span>قيد المراجعة</span>\n  <span class="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-800"><span class="h-1.5 w-1.5 rounded-full bg-rose-500"></span>مرفوض</span>\n  <span class="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700"><span class="h-1.5 w-1.5 rounded-full bg-slate-400"></span>مسودة</span>\n</div>',
          explanation: {
            ar: "أربع حالات مميزة لونًا ونصًا؛ حتى بلا رؤية الألوان المعنى واضح من الكلمات.",
            en: "Four states distinct by color and text; even without color vision meaning is clear from words.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أساسي واحد لكل سياق والتسلسل بالألوان لا الأحجام.",
      "مساحة لمس 44px وaria-label للأيقونات وحدها.",
      "شارة آمنة: خلفية 100 ونص 800 ومعنى في النص لا اللون وحده.",
    ],
    takeawaysEn: [
      "One primary per context; hierarchy by color, not size.",
      "44px touch targets and aria-label for icon-only buttons.",
      "Safe badge: 100 background, 800 text, meaning in text not color alone.",
    ],
    glossary: [
      {
        term: "Variant",
        termAr: "نوع مكوّن",
        definition: {
          ar: "شكل بديل لمكوّن كزر أساسي أو شبحي.",
          en: "An alternative form of a component like primary or ghost button.",
        },
      },
      {
        term: "Touch target",
        termAr: "هدف لمس",
        definition: {
          ar: "مساحة قابلة للنقر بإصبع براحة، 44px إرشاديًا.",
          en: "Comfortably tappable area, 44px as guidance.",
        },
      },
      {
        term: "Aspect ratio",
        termAr: "نسبة أبعاد",
        definition: {
          ar: "علاقة عرض بارتفاع ثابتة كـ16:9 للصور.",
          en: "Fixed width-to-height relation like 16:9 for images.",
        },
      },
      {
        term: "Object-cover",
        termAr: "قص التغطية",
        definition: {
          ar: "ملء الإطار بالصورة مع قص الزائد دون تمديد.",
          en: "Filling the frame with the image, cropping excess without stretching.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<div class="flex flex-wrap gap-3">\n  <button class="rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white hover:bg-sky-700">أساسي</button>\n  <button class="rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-semibold text-slate-700 hover:bg-slate-50">ثانوي</button>\n  <button class="rounded-lg px-5 py-2.5 font-semibold text-sky-700 hover:bg-sky-50">شبحي</button>\n</div>',
    quiz: [
      {
        questionAr:
          "شاشة دفع فيها زرّا «ادفع الآن» و«احفظ لاحقًا» كلاهما أزرق ممتلئ. الإصلاح؟",
        questionEn:
          "Checkout screen with both 'Pay now' and 'Save for later' filled blue. Fix?",
        optionsAr: [
          "تكبير زر الدفع فقط",
          "جعل الحفظ أحمر",
          "حذف زر الحفظ",
          "الدفع primary والحفظ secondary أو ghost",
        ],
        optionsEn: [
          "Only enlarge the pay button",
          "Make save red",
          "Delete the save button",
          "Pay is primary; save is secondary or ghost",
        ],
        answer: 3,
        explanationAr: "أساسي واحد يوجّه العين للفعل الأهم في السياق.",
        explanationEn:
          "One primary directs the eye to the context's most important action.",
      },
      {
        questionAr: "شارة حالة تعتمد على لونها فقط بلا نص مفهوم. المشكلة؟",
        questionEn:
          "Status badge relying on color alone with no meaningful text. Problem?",
        optionsAr: [
          "عمى الألوان يجعل الحالات متماثلة؛ النص يحمل المعنى",
          "بطء تحميل",
          "كسر RTL",
          "لا مشكلة",
        ],
        optionsEn: [
          "Color blindness makes states identical; text must carry meaning",
          "Slow loading",
          "Breaks RTL",
          "No problem",
        ],
        answer: 0,
        explanationAr: "لا تنقل معلومة باللون وحده أبدًا.",
        explanationEn: "Never convey information by color alone.",
      },
      {
        questionAr: "زر أيقونة حذف 28px بلا اسم. إصلاحان واجبان؟",
        questionEn: "28px delete icon button with no name. Two required fixes?",
        optionsAr: [
          "تلوينه أحمر وتكبير الأيقونة",
          "تكبير منطقة اللمس نحو 44px وإضافة aria-label يصف الحذف",
          "إضافة tooltip فقط",
          "جعله رابطًا",
        ],
        optionsEn: [
          "Color it red and enlarge the icon",
          "Enlarge touch area toward 44px and add an aria-label describing delete",
          "Add a tooltip only",
          "Make it a link",
        ],
        answer: 1,
        explanationAr: "اللمس وقارئ الشاشة يحتاجان حجمًا واسمًا معًا.",
        explanationEn: "Touch and screen readers need size and name together.",
      },
      {
        questionAr: "صور بطاقات مرفوعة بأبعاد عشوائية تتشوه. الحل النظامي؟",
        questionEn:
          "Uploaded card images at random dimensions distort. Systemic fix?",
        optionsAr: [
          "طلب أبعاد دقيقة من الرافعين فقط",
          "h-40 ثابتة دون object-cover",
          "aspect-video مع object-cover على كل صورة بطاقة",
          "تصغير الصور كلها",
        ],
        optionsEn: [
          "Only demand exact dimensions from uploaders",
          "Fixed h-40 without object-cover",
          "aspect-video with object-cover on every card image",
          "Shrink all images",
        ],
        answer: 2,
        explanationAr: "النسبة الثابتة والقص يجعلان أي رفع يبدو مصممًا.",
        explanationEn: "Fixed ratio and crop make any upload look designed.",
      },
    ],
  },
  {
    slug: "navigation-tables-modals",
    titleAr:
      "التنقل والجداول والنوافذ والقوائم (Navigation, Tables, Modals, Menus)",
    titleEn: "Navigation, Tables, Modals, Menus",
    summaryAr:
      "شريط تنقل متجاوب وقائمة جوال، جداول قابلة للتمرير والفرز بصريًا، نوافذ حوار وتنبيهات — مع حدود ما يحتاج JavaScript أو مكوّنات جاهزة.",
    summaryEn:
      "Responsive navbar and mobile menu, scrollable sortable-looking tables, dialogs and alerts — with the limits of what needs JavaScript or ready components.",
    duration: "85 دقيقة",
    source: "https://tailwindcss.com/docs/hover-focus-and-other-states",
    prerequisitesAr: ["دروس المكونات والحالات وflex."],
    prerequisitesEn: ["Components, states, and flex lessons."],
    objectivesAr: [
      "شريط تنقل لاصق بروابط وحالة نشطة وقائمة جوال",
      "جدول بيانات بصفوف مخططة وتمرير أفقي في الجوال",
      "نافذة حوار بطبقة تعتيم وتركيز محبوس مفاهيميًا",
      "تنبيهات alerts بأنواع دلالية قابلة للإغلاق",
      "معرفة ما لا يفعله Tailwind وحده: منطق فتح وإغلاق وتركيز",
    ],
    objectivesEn: [
      "Sticky navbar with links, active state, and mobile menu",
      "Data table with striped rows and mobile horizontal scroll",
      "Dialog with dimming overlay and conceptually trapped focus",
      "Dismissible semantic alerts",
      "Know what Tailwind alone cannot do: open/close and focus logic",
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
            "شريط تنقل متجاوب وقائمة جوال، جداول قابلة للتمرير والفرز بصريًا، نوافذ حوار وتنبيهات — مع حدود ما يحتاج JavaScript أو مكوّنات جاهزة.",
          ],
          en: [
            "Responsive navbar and mobile menu, scrollable sortable-looking tables, dialogs and alerts — with the limits of what needs JavaScript or ready components.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<header class="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">\n  <nav class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">\n    <span class="font-black">أكاديمية سند</span>\n    <div class="hidden items-center gap-6 md:flex">\n      <a class="font-semibold text-sky-700" href="#">الكورسات</a>\n      <a class="text-slate-600 hover:text-slate-900" href="#">المسارات</a>\n    </div>\n    <button class="rounded-lg border px-3 py-2 md:hidden" aria-label="فتح القائمة">☰</button>\n  </nav>\n</header>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) ترويسة لاصقة sticky top-0 بطبقة z-40 وحد سفلي وخلفية بيضاء شفافة مع backdrop-blur ضبابية أنيقة عند التمرير. (2) تنقل متمركز بعرض أقصى وطرفان متقابلان. (4-7) روابط مخفية في الجوال تظهر من md، والنشط مميز بلون ووزن. (8) زر قائمة يظهر في الجوال فقط بـaria-label. فتح القائمة فعليًا يحتاج JavaScript أو details.",
            en: "Line by line: (1) sticky top-0 header, z-40 layer, bottom border, translucent white with elegant backdrop-blur on scroll. (2) centered max-width nav with opposite ends. (4-7) links hidden on mobile shown from md, active one distinguished by color and weight. (8) menu button shown on mobile only with aria-label. Actually opening the menu needs JavaScript or details.",
          },
          expectedOutput:
            "شريط علوي لاصق ضبابي بشعار وروابط في المكتبي وزر قائمة في الجوال",
        },
      },
      {
        title: {
          ar: "الجداول والنوافذ وحدود التنسيق وحده",
          en: "Tables, dialogs, and the limits of styling alone",
        },
        paragraphs: {
          ar: [
            "جدول مهني: حاوية overflow-x-auto للتمرير الأفقي في الجوال بدل سحق الأعمدة، thead بخلفية slate-50 ونص صغير عريض، صفوف divide-y وhover:bg-slate-50، أرقام بمحاذاة نهاية وtabular-nums لاصطفاف الخانات، وخلية حالة بشارة. رأس لاصق sticky top-0 داخل حاوية تمرير عمودي للجداول الطويلة.",
            "النافذة المنبثقة: طبقة fixed inset-0 bg-black/60 تعتيم، وبطاقة متمركزة بـflex items-center justify-center على الطبقة، وظل shadow-xl وزوايا rounded-2xl. لكن Tailwind ينسيق فقط: حبس التركيز داخل النافذة، إغلاق بـEscape، إعادة التركيز للزر الفاتح، ومنع تمرير الخلفية — منطق JavaScript أو عنصر dialog الأصلي أو مكوّنات Radix/shadcn. كتابة نافذة بـdiv وحدها دون هذا المنطق كسر وصولية شائع.",
            "القوائم المنسدلة بلا JavaScript ممكنة بـdetails وsummary مع تنسيق Tailwind ومؤشر group-open:rotate-180، مناسبة لأسئلة شائعة وقوائم بسيطة. التنبيهات alerts: خلفية 50 وحد ونص 800 وأيقونة وزر إغلاق بـaria-label، وأنواع نجاح وتحذير وخطر ومعلومة.",
          ],
          en: [
            "Professional table: overflow-x-auto container for mobile horizontal scroll instead of crushing columns, thead with slate-50 background and small bold text, divide-y rows with hover:bg-slate-50, numbers end-aligned with tabular-nums for digit alignment, status cell with a badge. Sticky top-0 header inside a vertical scroll container for long tables.",
            "Modal dialog: fixed inset-0 bg-black/60 dimming layer, card centered with flex items-center justify-center on the layer, shadow-xl and rounded-2xl. But Tailwind only styles: trapping focus inside, Escape to close, returning focus to the opener, preventing background scroll — that is JavaScript logic, the native dialog element, or Radix/shadcn components. A div-only modal without this logic is a common accessibility break.",
            "Dropdowns without JavaScript are possible with details and summary styled by Tailwind and a group-open:rotate-180 indicator, fitting FAQs and simple menus. Alerts: 50 background, border, 800 text, icon, and close button with aria-label, in success, warning, danger, and info types.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<div class="overflow-x-auto rounded-2xl border border-slate-200">\n  <table class="w-full min-w-[640px] text-start text-sm">\n    <thead class="bg-slate-50 text-slate-600">\n      <tr><th class="px-4 py-3 font-semibold">الكورس</th><th class="px-4 py-3 font-semibold">الدروس</th><th class="px-4 py-3 font-semibold">الحالة</th></tr>\n    </thead>\n    <tbody class="divide-y divide-slate-100 bg-white">\n      <tr class="hover:bg-slate-50"><td class="px-4 py-3 font-medium">Tailwind CSS</td><td class="px-4 py-3 tabular-nums">21</td><td class="px-4 py-3"><span class="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">متاح</span></td></tr>\n      <tr class="hover:bg-slate-50"><td class="px-4 py-3 font-medium">GraphQL</td><td class="px-4 py-3 tabular-nums">18</td><td class="px-4 py-3"><span class="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">قريبًا</span></td></tr>\n    </tbody>\n  </table>\n</div>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) حاوية تمرير أفقي بإطار وزوايا. (2) جدول بعرض كامل وحد أدنى 640px فيتمرر بدل أن ينضغط في الجوال، text-start يحترم اتجاه العربية. (3-5) رأس رمادي فاتح. (6-8) صفوف مفصولة بـdivide وhover خفيف وأرقام tabular-nums وشارات حالة. جرّب تضييق الشاشة: الجدول ينزلق أفقيًا والصفحة ثابتة.",
            en: "Line by line: (1) horizontal-scroll container with border and radius. (2) full-width table with 640px minimum scrolling instead of compressing on mobile; text-start respects Arabic direction. (3-5) light gray header. (6-8) divide-separated rows, light hover, tabular-nums numbers, status badges. Narrow the screen: the table slides horizontally while the page stays put.",
          },
          expectedOutput:
            "جدول كورسات برأس رمادي وصفوف مفصولة وشارات حالة يتمرر أفقيًا في الجوال",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: مكوّن تفاعلي بأي أداة؟",
          en: "Decision table: interactive component with which tool?",
        },
        headers: {
          ar: ["المكوّن", "الأداة", "السبب"],
          en: ["Component", "Tool", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "أسئلة شائعة تنفتح وتنغلق",
              "details + Tailwind",
              "أصلي بلا JavaScript ومتاح",
            ],
            cellsEn: [
              "Expanding FAQ",
              "details + Tailwind",
              "Native, no JavaScript, accessible",
            ],
          },
          {
            cellsAr: [
              "نافذة تأكيد حذف",
              "dialog أصلي أو Radix/shadcn",
              "حبس تركيز وEscape جاهزان",
            ],
            cellsEn: [
              "Delete confirmation modal",
              "native dialog or Radix/shadcn",
              "Focus trap and Escape ready",
            ],
          },
          {
            cellsAr: [
              "قائمة منسدلة بأفعال ولوحة مفاتيح",
              "Radix/shadcn",
              "أسهم وتركيز وaria معقدة",
            ],
            cellsEn: [
              "Action dropdown with keyboard",
              "Radix/shadcn",
              "Arrows, focus, aria are complex",
            ],
          },
          {
            cellsAr: [
              "تنبيه ثابت قابل للإغلاق",
              "Tailwind + سطر JS للإغلاق",
              "تنسيق فقط تقريبًا",
            ],
            cellsEn: [
              "Static dismissible alert",
              "Tailwind + one JS line to close",
              "Almost styling only",
            ],
          },
          {
            cellsAr: [
              "جدول بيانات كبير",
              "Tailwind للشكل ومكتبة للفرز/الترقيم",
              "المنطق خارج التنسيق",
            ],
            cellsEn: [
              "Large data table",
              "Tailwind for look, library for sort/paging",
              "Logic is beyond styling",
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
          ar: "نافذة div بلا حبس تركيز ولا Escape: مستخدم لوحة المفاتيح يتنقل خلفها في الصفحة المعتّمة ويضيع. dialog أو مكوّن جاهز.",
          en: "Div modal with no focus trap or Escape: keyboard users tab behind it into the dimmed page and get lost. Use dialog or a ready component.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "جدول أعمدة كثيرة مضغوط في الجوال بنص مكسور كل كلمة سطرًا. overflow-x-auto مع min-w للجدول يحفظ القراءة.",
          en: "Many-column table crushed on mobile with every word wrapping. overflow-x-auto with table min-w preserves readability.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "z-index عشوائية 9999 لكل عنصر لاصق ومنبثق: حرب طبقات لا تنتهي. نظام طبقات صغير: تنقل 40 وقوائم 50 ونوافذ 60 وتنبيهات 70.",
          en: "Random z-index 9999 on every sticky and popup: an endless layer war. Small layer system: nav 40, menus 50, modals 60, toasts 70.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن وتجربة: النافذة المنبثقة تحبس التركيز ولا تحبس المستخدم",
          "en": "Security and experience: a modal traps focus, not the user"
        },
        "body": {
          "ar": "نافذة منبثقة تفتح دون نقل تركيز لوحة المفاتيح إليها تترك مستخدم قارئ الشاشة تائهًا في الصفحة الخلفية، ونافذة بلا مخرج واضح بلوحة المفاتيح تحبس من لا يستخدم فأرة. انقل التركيز لعنوان النافذة عند الفتح، وأعدْه لزر الفتح عند الإغلاق، واسمح بمفتاح Escape دائمًا. حوار تأكيد حذف بلا هذه الأساسيات خطر حقيقي لا مجرد إزعاج.",
          "en": "A modal opening without moving keyboard focus into it leaves screen-reader users lost in the background page, and a modal with no clear keyboard exit traps anyone not using a mouse. Move focus to the modal title on open, return it to the opening button on close, and always allow the Escape key. A delete-confirmation dialog without these basics is a real hazard, not mere annoyance."
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "قائمة أسئلة شائعة بـdetails",
          en: "FAQ accordion with details",
        },
        prompt: {
          ar: "ثلاثة أسئلة تنفتح وتنغلق بسهم يدور، بلا JavaScript، ومتاحة بلوحة المفاتيح أصلًا.",
          en: "Three questions expanding with rotating arrow, no JavaScript, natively keyboard accessible.",
        },
        requirements: {
          ar: ["group على details", "group-open للسهم"],
          en: ["group on details", "group-open for arrow"],
        },
        hint: {
          ar: "summary هو زر الفتح الأصلي.",
          en: "summary is the native toggle button.",
        },
        solution: {
          language: "html",
          code: '<details class="group rounded-xl border border-slate-200 bg-white p-4">\n  <summary class="flex cursor-pointer list-none items-center justify-between font-semibold">هل الكورس مجاني؟<span class="transition group-open:rotate-180">⌄</span></summary>\n  <p class="mt-2 text-slate-600">نعم، كل الدروس متاحة مجانًا.</p>\n</details>',
          explanation: {
            ar: "النقر أو Enter يفتح السؤال ويدور السهم؛ المتصفح يدير الحالة والوصولية.",
            en: "Click or Enter opens the question and rotates the arrow; the browser manages state and accessibility.",
          },
        },
      },
      {
        title: {
          ar: "تنبيه نجاح قابل للإغلاق",
          en: "Dismissible success alert",
        },
        prompt: {
          ar: "تنبيه أخضر بأيقونة ونص وزر إغلاق مسمى، بدرجات آمنة التباين.",
          en: "Green alert with icon, text, and named close button at safe contrast shades.",
        },
        requirements: {
          ar: ["خلفية 50 ونص 800", "aria-label للإغلاق"],
          en: ["50 background, 800 text", "aria-label for close"],
        },
        hint: {
          ar: "role=status يعلن التنبيه لقارئ الشاشة.",
          en: "role=status announces the alert to screen readers.",
        },
        solution: {
          language: "html",
          code: '<div role="status" class="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">\n  <span aria-hidden="true">✓</span>\n  <p class="flex-1 text-sm font-medium">تم حفظ تقدمك بنجاح.</p>\n  <button aria-label="إغلاق التنبيه" class="rounded p-1 hover:bg-emerald-100">✕</button>\n</div>',
          explanation: {
            ar: "تنبيه واضح بصريًا ومسموع لقارئ الشاشة وقابل للإغلاق بزر مسمى.",
            en: "Alert clear visually, announced to screen readers, closable via a named button.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Tailwind ينسيق المكونات التفاعلية ولا يدير منطقها.",
      "dialog وdetails وRadix تعطي تركيزًا ولوحة مفاتيح جاهزين.",
      "جداول الجوال تتمدد أفقيًا بالتمرير لا بالسحق.",
    ],
    takeawaysEn: [
      "Tailwind styles interactive components; it does not manage their logic.",
      "dialog, details, and Radix give ready focus and keyboard handling.",
      "Mobile tables scroll horizontally rather than crush.",
    ],
    glossary: [
      {
        term: "Overlay",
        termAr: "طبقة تعتيم",
        definition: {
          ar: "طبقة شفافة داكنة خلف نافذة لعزلها بصريًا.",
          en: "Dark translucent layer behind a dialog isolating it visually.",
        },
      },
      {
        term: "Focus trap",
        termAr: "حبس التركيز",
        definition: {
          ar: "إبقاء تنقل Tab داخل النافذة المفتوحة فقط.",
          en: "Keeping Tab navigation inside the open dialog only.",
        },
      },
      {
        term: "Sticky",
        termAr: "لاصق",
        definition: {
          ar: "عنصر يلتصق بحافة الشاشة عند التمرير إليه.",
          en: "Element sticking to a screen edge once scrolled to.",
        },
      },
      {
        term: "Backdrop blur",
        termAr: "ضبابية الخلفية",
        definition: {
          ar: "تمويه ما خلف عنصر شبه شفاف كشريط تنقل.",
          en: "Blurring content behind a translucent element like a navbar.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<header class="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">\n  <nav class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">\n    <span class="font-black">أكاديمية سند</span>\n    <div class="hidden items-center gap-6 md:flex">\n      <a class="font-semibold text-sky-700" href="#">الكورسات</a>\n      <a class="text-slate-600 hover:text-slate-900" href="#">المسارات</a>\n    </div>\n    <button class="rounded-lg border px-3 py-2 md:hidden" aria-label="فتح القائمة">☰</button>\n  </nav>\n</header>',
    quiz: [
      {
        questionAr: "نافذة حذف بـdiv وTailwind فقط تبدو مثالية. الناقص الخطر؟",
        questionEn:
          "Delete modal with div and Tailwind only looks perfect. The dangerous missing part?",
        optionsAr: [
          "حبس التركيز وإغلاق Escape وإعادة التركيز للفاتح",
          "ظل أكبر",
          "زوايا أدور",
          "لون تعتيم أغمق",
        ],
        optionsEn: [
          "Focus trap, Escape close, and focus return to opener",
          "Bigger shadow",
          "Rounder corners",
          "Darker overlay",
        ],
        answer: 0,
        explanationAr:
          "الشكل كامل والمنطق غائب؛ الوصولية تنهار بلوحة المفاتيح.",
        explanationEn:
          "Look is complete, logic absent; keyboard accessibility collapses.",
      },
      {
        questionAr: "جدول 8 أعمدة في جوال 360px. الحل المهني؟",
        questionEn: "8-column table on a 360px phone. Professional solution?",
        optionsAr: [
          "خط 8px للأعمدة كلها",
          "حاوية overflow-x-auto وحد أدنى لعرض الجدول",
          "حذف نصف الأعمدة بصمت",
          "تدوير الشاشة إجباريًا",
        ],
        optionsEn: [
          "8px font for all columns",
          "overflow-x-auto container with a table minimum width",
          "Silently delete half the columns",
          "Force screen rotation",
        ],
        answer: 1,
        explanationAr: "التمرير الأفقي يحفظ قراءة كل عمود بدل سحقها.",
        explanationEn:
          "Horizontal scroll preserves each column's readability instead of crushing.",
      },
      {
        questionAr: "أسئلة شائعة تنفتح وتنغلق بأقل منطق ممكن. الأداة؟",
        questionEn: "FAQ expanding with least possible logic. Tool?",
        optionsAr: [
          "مكتبة رسوم متحركة",
          "div بحدث نقر يدوي كامل",
          "details وsummary منسقة بـTailwind",
          "iframe منفصل",
        ],
        optionsEn: [
          "Animation library",
          "Fully hand-rolled click div",
          "details and summary styled with Tailwind",
          "Separate iframe",
        ],
        answer: 2,
        explanationAr: "العنصر الأصلي يدير الحالة ولوحة المفاتيح مجانًا.",
        explanationEn:
          "The native element manages state and keyboard for free.",
      },
      {
        questionAr:
          "شريط تنقل لاصق يغطي عناوين الأقسام عند القفز لروابط داخلية. الإصلاح؟",
        questionEn:
          "Sticky navbar covers section headings on anchor jumps. Fix?",
        optionsAr: [
          "إلغاء اللصوق",
          "z-index أعلى للعناوين",
          "حشوة علوية ضخمة للصفحة",
          "scroll-mt-* على الأقسام بقدر ارتفاع الشريط",
        ],
        optionsEn: [
          "Remove stickiness",
          "Higher z-index for headings",
          "Huge page top padding",
          "scroll-mt-* on sections equal to bar height",
        ],
        answer: 3,
        explanationAr: "scroll-margin يوقف القفز قبل العنوان بمسافة الشريط.",
        explanationEn:
          "scroll-margin stops the jump before the heading by the bar's height.",
      },
    ],
  },
  {
    slug: "forms-inputs",
    titleAr: "النماذج: حقول واختيارات وتحقق بصري (Forms and Inputs)",
    titleEn: "Forms and Inputs",
    summaryAr:
      "تنسيق حقول نص واختيار وملفات ومربعات وراديو ومفاتيح تبديل، وتسميات ورسائل خطأ وحالات تركيز وتعطيل — نموذج كامل متاح.",
    summaryEn:
      "Styling text fields, selects, file inputs, checkboxes, radios, and switches, with labels, error messages, focus and disabled states — a complete accessible form.",
    duration: "85 دقيقة",
    source: "https://tailwindcss.com/docs/hover-focus-and-other-states",
    prerequisitesAr: ["دروس الحالات وpeer والمكونات."],
    prerequisitesEn: ["States, peer, and components lessons."],
    objectivesAr: [
      "حقل نص بتسمية وحلقة تركيز ورسالة خطأ مترابطة",
      "قوائم اختيار ومربعات وراديو بـaccent وتنسيق مخصص",
      "مفتاح تبديل switch بـpeer-checked دون JavaScript",
      "حالات disabled وread-only وinvalid بصريًا ودلاليًا",
      "نموذج تسجيل كامل بترتيب تركيز منطقي",
    ],
    objectivesEn: [
      "Text field with label, focus ring, and linked error message",
      "Selects, checkboxes, radios with accent and custom styling",
      "Switch toggle with peer-checked and no JavaScript",
      "disabled, read-only, invalid states visually and semantically",
      "Complete signup form with logical focus order",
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
            "تنسيق حقول نص واختيار وملفات ومربعات وراديو ومفاتيح تبديل، وتسميات ورسائل خطأ وحالات تركيز وتعطيل — نموذج كامل متاح.",
          ],
          en: [
            "Styling text fields, selects, file inputs, checkboxes, radios, and switches, with labels, error messages, focus and disabled states — a complete accessible form.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<div>\n  <label for="email" class="text-sm font-semibold text-slate-700">البريد الإلكتروني</label>\n  <input id="email" type="email" placeholder="name@mail.com"\n    class="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-200">\n</div>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (2) تسمية مرتبطة بـfor لمعرّف الحقل فيقرأها قارئ الشاشة وينقرها المستخدم للتركيز. (3) حقل بريد بنوع email فيظهر كيبورد مناسب في الجوال. (4) حدود رمادية وحشوة مريحة، placeholder باهت، وعند التركيز حد أزرق وحلقة سماوية فاتحة. outline-none هنا آمنة لأن ring بديل مرئي واضح.",
            en: "Line by line: (2) label linked via for to the field id so screen readers announce it and clicking focuses. (3) email-type field showing the right mobile keyboard. (4) gray border, comfortable padding, faded placeholder, and on focus a blue border with light sky ring. outline-none is safe here because the ring is a clear visible replacement.",
          },
          expectedOutput:
            "تسمية فوق حقل بريد بإطار رمادي يتحول أزرق بحلقة فاتحة عند التركيز",
        },
      },
      {
        title: {
          ar: "الاختيارات والتبديل والتحقق",
          en: "Choices, switches, and validation",
        },
        paragraphs: {
          ar: [
            "أسرع تنسيق لمربعات الاختيار والراديو: accent-sky-600 يلوّن عنصر المتصفح الأصلي مع h-4 w-4 لحجمه، يحافظ على الوصولية كاملة بلا بناء مخصص. التخصيص الكامل بـappearance-none ورسم علامة بـchecked:bg-sky-600 وخلفية SVG ممكن لكنه عبء صيانة؛ ابدأ بـaccent. قوائم select تحتاج appearance-none وسهمًا مخصصًا بخلفية أو أيقونة مطلقة مع pointer-events-none.",
            "مفتاح التبديل الكلاسيكي: label فيها input مخفي sr-only بكلاس peer ومسار span يتلون peer-checked:bg-sky-600 ومقبض يتحرك peer-checked:translate-x-5 — في RTL اتجاه الحركة ينعكس فاختبره أو استخدم translate بعلامة حسب الاتجاه. أضف role=switch وaria-checked إن كان دلاليًا مفتاحًا لا مربع اختيار.",
            "التحقق البصري: invalid:border-rose-500 مع peer لرسالة خطأ، وaria-invalid وaria-describedby يربطان الرسالة بالحقل لقارئ الشاشة. لا تعتمد على اللون الأحمر وحده: رسالة نصية تصف الإصلاح. وحقول مطلوبة بعلامة * ونص «مطلوب» مخفي بصريًا sr-only.",
          ],
          en: [
            "Fastest checkbox/radio styling: accent-sky-600 colors the native browser control with h-4 w-4 sizing, keeping full accessibility with no custom build. Full customization via appearance-none and checked:bg-sky-600 with an SVG check is possible but a maintenance burden; start with accent. Selects need appearance-none and a custom arrow via background or absolute icon with pointer-events-none.",
            "The classic switch: a label containing an sr-only peer input and a track span coloring via peer-checked:bg-sky-600 with a knob moving peer-checked:translate-x-5 — in RTL movement direction flips, so test it or sign the translate by direction. Add role=switch and aria-checked if semantically a switch, not a checkbox.",
            "Visual validation: invalid:border-rose-500 with peer for the error message, and aria-invalid plus aria-describedby linking the message to the field for screen readers. Never rely on red alone: a text message describes the fix. Required fields get a * mark plus sr-only 'required' text.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<label class="flex cursor-pointer items-center gap-3">\n  <input type="checkbox" class="peer sr-only" role="switch" aria-checked="false">\n  <span class="relative h-6 w-11 rounded-full bg-slate-300 transition peer-checked:bg-sky-600 after:absolute after:start-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition peer-checked:after:-translate-x-5"></span>\n  <span class="font-medium">تفعيل الإشعارات</span>\n</label>',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تسمية قابلة للنقر بصف ومحاذاة. (2) مربع مخفي بصريًا sr-only لكنه قابل للتركيز والتبديل بلوحة المفاتيح، بكلاس peer. (3) مسار المفتاح رمادي يتلون أزرق عند peer-checked، ومقبضه الأبيض after يتحرك -translate-x-5 باتجاه نهاية العربية. (4) نص المفتاح. انقر أو ركّز بـTab واضغط مسافة ولاحظ الحركة.",
            en: "Line by line: (1) clickable label row. (2) visually hidden sr-only checkbox still focusable and keyboard-toggleable, with peer class. (3) gray switch track turning blue on peer-checked, white after knob moving -translate-x-5 toward Arabic end direction. (4) switch text. Click, or Tab-focus and press Space, and watch it move.",
          },
          expectedOutput:
            "مفتاح تبديل رمادي يصبح أزرق وينزلق مقبضه عند التفعيل بجانب نص الإشعارات",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: تنسيق عنصر نموذج؟",
          en: "Decision table: styling a form control?",
        },
        headers: {
          ar: ["العنصر", "الأسلوب", "ملاحظة"],
          en: ["Control", "Approach", "Note"],
        },
        rows: [
          {
            cellsAr: [
              "مربع اختيار وراديو",
              "accent-* + حجم",
              "وصولية أصلية كاملة",
            ],
            cellsEn: [
              "Checkbox and radio",
              "accent-* + size",
              "Full native accessibility",
            ],
          },
          {
            cellsAr: [
              "قائمة اختيار",
              "appearance-none + سهم مخصص",
              "pointer-events-none للسهم",
            ],
            cellsEn: [
              "Select",
              "appearance-none + custom arrow",
              "pointer-events-none on arrow",
            ],
          },
          {
            cellsAr: ["مفتاح تبديل", "peer + مسار ومقبض", "اختبر اتجاه RTL"],
            cellsEn: ["Switch", "peer + track and knob", "Test RTL direction"],
          },
          {
            cellsAr: [
              "رفع ملف",
              "file: بادئات لزر الملف",
              "file:bg-sky-50 file:border-0",
            ],
            cellsEn: [
              "File upload",
              "file: prefixes for the button",
              "file:bg-sky-50 file:border-0",
            ],
          },
          {
            cellsAr: [
              "حقل معطل",
              "disabled: بهتان ومؤشر",
              "مع سبب ظاهر للمستخدم",
            ],
            cellsEn: [
              "Disabled field",
              "disabled: fade and cursor",
              "With a visible reason",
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
          ar: "placeholder بديلًا عن التسمية: يختفي عند الكتابة فينسى المستخدم الحقل، وقارئ الشاشة قد لا يقرأه. تسمية ظاهرة دائمًا.",
          en: "Placeholder as label replacement: it vanishes on typing so users forget the field, and screen readers may skip it. Always a visible label.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ شائع 2",
          en: "Common mistake 2",
        },
        body: {
          ar: "إخفاء مربع الاختيار بـhidden بدل sr-only: يخرج من ترتيب Tab فلا يصل إليه مستخدم لوحة المفاتيح. sr-only يخفي بصريًا فقط.",
          en: "Hiding a checkbox with hidden instead of sr-only: it leaves Tab order so keyboard users cannot reach it. sr-only hides visually only.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ شائع 3",
          en: "Common mistake 3",
        },
        body: {
          ar: "رسالة خطأ حمراء بلا نص إصلاح وبلا ربط aria-describedby: المستخدم يعرف أن شيئًا خطأ ولا يعرف ما هو ولا كيف يصلحه.",
          en: "Red error with no fix text and no aria-describedby link: users know something is wrong, not what or how to fix it.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن وخصوصية: حقول كلمة المرور تحتاج إعدادات متصفح صحيحة",
          "en": "Security and privacy: password fields need correct browser settings"
        },
        "body": {
          "ar": "حقل كلمة مرور بنوع نصي عادي يعرض السر على الشاشة ويسمح للمتصفح بحفظه كنص عادي في الإكمال التلقائي. استخدم type=password دائمًا، وخاصية autocomplete المناسبة: current-password عند الدخول وnew-password عند التسجيل، حتى يديرها مدير كلمات المرور بأمان. التنسيق الجميل لا يعوّض حقلًا يسرّب سر صاحبه.",
          "en": "A password field with plain text type shows the secret on screen and lets the browser save it as plain text in autocomplete. Always use type=password and the right autocomplete value: current-password for login and new-password for signup, so password managers handle it safely. Beautiful styling does not compensate for a field leaking its owner's secret."
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "نموذج تسجيل مختصر كامل",
          en: "Complete compact signup form",
        },
        prompt: {
          ar: "اسم وبريد وكلمة مرور وموافقة على الشروط وزر إنشاء، بتسميات وحالات تركيز وخطأ للبريد.",
          en: "Name, email, password, terms agreement, create button, with labels, focus states, and email error.",
        },
        requirements: {
          ar: ["تسمية لكل حقل", "ترتيب Tab منطقي"],
          en: ["Label for every field", "Logical Tab order"],
        },
        hint: {
          ar: "هيكل الحقل الواحد يتكرر باختلاف النوع.",
          en: "One field skeleton repeats with different types.",
        },
        solution: {
          language: "html",
          code: '<form class="mx-auto max-w-sm space-y-4 rounded-2xl border border-slate-200 bg-white p-6">\n  <div><label for="name" class="text-sm font-semibold">الاسم</label>\n  <input id="name" class="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 focus:outline-none"></div>\n  <div><label for="mail" class="text-sm font-semibold">البريد</label>\n  <input id="mail" type="email" class="peer mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 focus:outline-none">\n  <p class="mt-1 hidden text-sm text-rose-600 peer-invalid:not-placeholder-shown:block">بريد غير صحيح</p></div>\n  <label class="flex items-center gap-2 text-sm"><input type="checkbox" class="h-4 w-4 accent-sky-600"> أوافق على الشروط</label>\n  <button class="w-full rounded-lg bg-sky-600 py-2.5 font-semibold text-white hover:bg-sky-700">إنشاء حساب</button>\n</form>',
          explanation: {
            ar: "نموذج متمركز بمسافات space-y وحقول موحدة الحالات وموافقة accent وزر بعرض كامل.",
            en: "Centered form with space-y rhythm, uniform field states, accent agreement, full-width button.",
          },
        },
      },
      {
        title: {
          ar: "قائمة اختيار بسهم مخصص",
          en: "Select with custom arrow",
        },
        prompt: {
          ar: "قائمة اختيار بمظهر موحد مع بقية الحقول وسهم لا يعيق النقر.",
          en: "Select matching other fields with an arrow that never blocks clicks.",
        },
        requirements: {
          ar: ["appearance-none", "سهم pointer-events-none"],
          en: ["appearance-none", "pointer-events-none arrow"],
        },
        hint: {
          ar: "الحاوية relative والسهم absolute.",
          en: "Container relative, arrow absolute.",
        },
        solution: {
          language: "html",
          code: '<div class="relative">\n  <select class="w-full appearance-none rounded-lg border border-slate-300 bg-white px-4 py-2.5 pe-10 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 focus:outline-none">\n    <option>المستوى المبتدئ</option><option>المستوى المتوسط</option><option>المستوى المتقدم</option>\n  </select>\n  <span class="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-slate-500">⌄</span>\n</div>',
          explanation: {
            ar: "pe-10 يترك مساحة للسهم في جهة النهاية عربيًا وإنجليزيًا، والسهم شفاف للنقر فيفتح القائمة.",
            en: "pe-10 leaves room for the arrow at the end side in Arabic and English; the arrow is click-transparent so the list opens.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تسمية ظاهرة مرتبطة لكل حقل، وplaceholder تلميح لا بديل.",
      "accent أسرع تنسيق اختيار مع وصولية أصلية.",
      "sr-only للمخفي القابل للتركيز، وhidden يخرج من Tab.",
    ],
    takeawaysEn: [
      "Visible linked label per field; placeholder is a hint, not a substitute.",
      "accent is the fastest choice styling with native accessibility.",
      "sr-only for focusable hidden controls; hidden leaves Tab order.",
    ],
    glossary: [
      {
        term: "Label",
        termAr: "تسمية حقل",
        definition: {
          ar: "نص مرتبط بالحقل بـfor/id يصفه ويركّزه بالنقر.",
          en: "Text linked to a field via for/id describing and focusing it on click.",
        },
      },
      {
        term: "Accent color",
        termAr: "لون التمييز",
        definition: {
          ar: "تلوين عناصر النموذج الأصلية كالمربعات والراديو.",
          en: "Coloring native form controls like checkboxes and radios.",
        },
      },
      {
        term: "sr-only",
        termAr: "للقارئ فقط",
        definition: {
          ar: "إخفاء بصري مع بقاء العنصر لقارئ الشاشة ولوحة المفاتيح.",
          en: "Visually hidden while remaining for screen readers and keyboard.",
        },
      },
      {
        term: "aria-describedby",
        termAr: "وصف مرتبط",
        definition: {
          ar: "ربط رسالة شرح أو خطأ بحقل لقارئ الشاشة.",
          en: "Linking a hint or error message to a field for screen readers.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>\n<div>\n  <label for="email" class="text-sm font-semibold text-slate-700">البريد الإلكتروني</label>\n  <input id="email" type="email" placeholder="name@mail.com"\n    class="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-200">\n</div>',
    quiz: [
      {
        questionAr: "حقل بلا تسمية وplaceholder فقط. أخطر مشكلتين؟",
        questionEn:
          "Field with placeholder only, no label. Two worst problems?",
        optionsAr: [
          "بطء التحميل وكسر RTL",
          "يختفي التلميح عند الكتابة وقد لا يُقرأ لقارئ الشاشة",
          "لون باهت وحجم صغير",
          "لا مشاكل حقيقية",
        ],
        optionsEn: [
          "Slow loading and RTL breakage",
          "Hint vanishes on typing and may not be announced to screen readers",
          "Faded color and small size",
          "No real problems",
        ],
        answer: 1,
        explanationAr: "التسمية الظاهرة المرتبطة شرط وصولية واستخدام.",
        explanationEn:
          "A visible linked label is an accessibility and usability requirement.",
      },
      {
        questionAr: "مفتاح تبديل بمربع hidden لا يصل إليه Tab. الإصلاح؟",
        questionEn: "Switch with hidden checkbox unreachable by Tab. Fix?",
        optionsAr: [
          "إضافة tabindex=5",
          "جعله زرًا بلا حالة",
          "استبدال hidden بـsr-only فيبقى قابلًا للتركيز",
          "حذف المفتاح",
        ],
        optionsEn: [
          "Add tabindex=5",
          "Make it a stateless button",
          "Replace hidden with sr-only so it stays focusable",
          "Delete the switch",
        ],
        answer: 2,
        explanationAr:
          "sr-only يخفي بصريًا ويبقي العنصر في ترتيب لوحة المفاتيح.",
        explanationEn:
          "sr-only hides visually while keeping the element in keyboard order.",
      },
      {
        questionAr: "أسرع تنسيق مربع اختيار بلون العلامة مع وصولية كاملة؟",
        questionEn: "Fastest brand-colored checkbox with full accessibility?",
        optionsAr: [
          "بناء div مخصص بالكامل",
          "صورة مربع اختيار",
          "appearance-none دائمًا",
          "accent-sky-600 مع h-4 w-4 على العنصر الأصلي",
        ],
        optionsEn: [
          "Fully custom div build",
          "Checkbox image",
          "Always appearance-none",
          "accent-sky-600 with h-4 w-4 on the native control",
        ],
        answer: 3,
        explanationAr: "accent يلوّن الأصلي دون فقدان أي سلوك وصولية.",
        explanationEn:
          "accent colors the native control losing no accessibility behavior.",
      },
      {
        questionAr:
          "رسالة خطأ حمراء تحت حقل لا يعرف قارئ الشاشة ارتباطها. الربط؟",
        questionEn:
          "Red error under a field with unknown screen-reader association. The link?",
        optionsAr: [
          "aria-describedby على الحقل يشير لمعرّف الرسالة مع aria-invalid",
          "تلوين الرسالة أغمق",
          "تكرار الرسالة مرتين",
          "title على الحقل",
        ],
        optionsEn: [
          "aria-describedby on the field pointing to the message id, plus aria-invalid",
          "Darken the message color",
          "Repeat the message twice",
          "title on the field",
        ],
        answer: 0,
        explanationAr: "الربط البرمجي يجعل الرسالة تُقرأ مع الحقل عند تركيزه.",
        explanationEn:
          "Programmatic linking makes the message read with the field on focus.",
      },
    ],
  },
];
