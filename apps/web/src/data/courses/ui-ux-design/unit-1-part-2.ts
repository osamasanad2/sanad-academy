import type { CourseLesson } from "@/data/course-types";

export const uiUxUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "information-architecture-navigation",
    titleAr:
      "معمارية المعلومات (Information Architecture) والتنقل (Navigation) والبحث",
    titleEn: "Information architecture, navigation, and search",
    summaryAr:
      "كيف يجد المستخدم ما يريد دون تفكير؟ معمارية المعلومات (Information Architecture - IA) تنظم المحتوى وتسميه وتربطه: خريطة موقع (Sitemap)، تصنيفات (Taxonomy)، تسميات (Labels) بلغة المستخدم، تنقل رئيسي وثانوي، بحث وفلاتر، وفرز بطاقات (Card Sorting) واختبار شجرة (Tree Testing) للتحقق.",
    summaryEn:
      "How do users find what they want without thinking? Information architecture organizes, labels, and connects content: sitemaps, taxonomy, user-language labels, primary and secondary navigation, search and filters, verified by card sorting and tree testing.",
    duration: "75 دقيقة",
    source: "https://www.nngroup.com/articles/ia-study-guide/",
    prerequisitesAr: [
      "الدروس السابقة: شخصيات ورحلات وبيان مشكلة ووظائف مطلوبة.",
      "قائمة محتوى أو مزايا منتج حقيقي أو افتراضي للتنظيم.",
    ],
    prerequisitesEn: [
      "Previous lessons: personas, journeys, problem statement, jobs.",
      "A content or feature list of a real or hypothetical product to organize.",
    ],
    objectivesAr: [
      "بناء خريطة موقع (Sitemap) بهرمية عمق واتساع متوازنين.",
      "تسمية الأقسام بلغة المستخدم لا بلغة الشركة الداخلية.",
      "تصميم تنقل (Navigation) رئيسي وثانوي وفتات خبز (Breadcrumbs).",
      "إجراء فرز بطاقات (Card Sorting) واختبار شجرة (Tree Testing).",
      "تصميم بحث وفلاتر وفرز يكمّل التنقل لا يخفي فشله.",
    ],
    objectivesEn: [
      "Build a sitemap with balanced depth and breadth.",
      "Label sections in user language, not internal company language.",
      "Design primary/secondary navigation and breadcrumbs.",
      "Run card sorting and tree testing.",
      "Design search, filters, and sorting complementing navigation, not hiding its failure.",
    ],
    explanationAr: [
      "معمارية المعلومات هي هيكل المنتج غير المرئي: ما الأقسام؟ ما تحت كل قسم؟ ما اسم كل شيء؟ كيف ترتبط الصفحات؟ واجهة جميلة فوق معمارية فوضوية كمتجر فاخر بلا لافتات أقسام. قواعد ذهبية: لا يزيد التنقل الرئيسي عن سبعة عناصر غالبًا، وكل صفحة تجيب «أين أنا؟ ماذا هنا؟ إلى أين أستطيع الذهاب؟».",
      "التسمية (Labeling) نصف المعمارية: «حلولنا» و«موارد» و«اكتشف» تسميات شركة غامضة؛ «الأسعار» و«حجز موعد» و«نتائج التحاليل» تسميات مستخدم واضحة. اختبر التسمية بسؤال: هل يستطيع زائر جديد توقع ما خلفها قبل النقر؟ إن احتاج شرحًا فالتسمية فاشلة. استخدم كلمات المستخدمين من بحثك ومقابلاتك حرفيًا.",
      "فرز البطاقات (Card Sorting): مشاركون يجمعون بطاقات محتوى في مجموعات ويسمونها، فيكشف نموذجهم الذهني (Mental Model) لا نموذج شركتك. اختبار الشجرة (Tree Testing): مشاركون يبحثون عن عناصر في هرمية نصية بلا تصميم، فنقيس نجاح الإيجاد ومساراته. الأول يبني الهيكل، الثاني يتحقق منه قبل رسم أي شاشة.",
      "البحث (Search) والتنقل شريكان: التنقل للاستكشاف والتعرف على النطاق، البحث لمن يعرف ما يريد باسمه. بحث بلا نتائج يجب أن يقترح تصحيحًا وبدائل لا طريقًا مسدودًا. الفلاتر (Filters) تضيق النتائج بسمات واضحة وعدد نتائج حي، والفرز (Sorting) بمعايير مفهومة: سعر وتقييم وحداثة، لا «الأكثر صلة» الغامض وحده.",
    ],
    explanationEn: [
      "Information architecture is the product's invisible skeleton: what sections exist? What sits under each? What is everything called? How do pages connect? A beautiful interface over chaotic architecture is a luxury store with no aisle signs. Golden rules: primary navigation rarely exceeds seven items, and every page answers 'Where am I? What is here? Where can I go?'",
      "Labeling is half the architecture: 'Solutions,' 'Resources,' 'Discover' are vague company labels; 'Pricing,' 'Book appointment,' 'Lab results' are clear user labels. Test a label: can a new visitor predict what is behind it before clicking? If it needs explanation, the label failed. Use your users' exact words from research and interviews.",
      "Card sorting: participants group content cards and name the groups, revealing their mental model, not your company's. Tree testing: participants find items in a text-only hierarchy without design, measuring findability success and paths. The first builds structure; the second verifies it before any screen is drawn.",
      "Search and navigation are partners: navigation for exploring and learning scope, search for those who know what they want by name. Zero-result search must suggest corrections and alternatives, not a dead end. Filters narrow results by clear attributes with live counts; sorting uses understandable criteria—price, rating, recency—not opaque 'most relevant' alone.",
    ],
    sections: [
      {
        title: {
          ar: "خريطة موقع: عمق واتساع متوازنان",
          en: "Sitemap: balanced depth and breadth",
        },
        paragraphs: {
          ar: [
            "هرمية عميقة ضيقة (عشرة مستويات بعنصرين) تدفن المحتوى بنقرات كثيرة؛ واسعة مسطحة (خمسون عنصرًا في مستوى) تغرق العين. توازن عملي: تنقل رئيسي 5-7 أقسام، وكل قسم فرعي حتى 7-9 عناصر، وعمق لا يتجاوز ثلاثة مستويات لمهام أساسية. قاعدة النقرات الثلاث أسطورة؛ وضوح كل نقرة أهم من عددها.",
            "رتب الأقسام بأهميتها للمستخدم لا بهيكل شركتك التنظيمي. صفحة «من نحن» لا تستحق صدارة تنقل منتج حجز؛ «احجز» و«مواعيدي» و«الأسعار» أولى. كل عنصر تنقل يتنافس على انتباه محدود؛ ما لا يستحق الصدارة يذهب لتذييل أو قائمة ثانوية.",
          ],
          en: [
            "A deep narrow hierarchy (ten levels of two items) buries content under many clicks; a broad flat one (fifty items at one level) drowns the eye. Practical balance: 5-7 primary sections, 7-9 items per subsection, depth under three levels for core tasks. The three-click rule is a myth; clarity of each click beats click count.",
            "Order sections by user importance, not your org chart. 'About us' does not deserve top navigation in a booking product; 'Book,' 'My appointments,' 'Pricing' come first. Every nav item competes for limited attention; what does not earn prominence goes to footer or secondary menu.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Sitemap — clinic app\nHome\n├─ Book appointment (doctor, time, confirm)\n├─ My appointments (upcoming, past, cancel)\n├─ Lab results (new, archive)\n├─ Messages (clinic, support)\n└─ Profile (family, insurance, settings)\nFooter: About, Careers, Privacy, Terms",
          explanation: {
            ar: "خريطة موقع بأقسام مستخدم لا أقسام شركة.",
            en: "A sitemap with user sections, not company departments.",
          },
          expectedOutput: "├─ Book appointment (doctor, time, confirm)",
        },
        table: {
          title: {
            ar: "قرار: تنقل أم بحث أم فلتر؟",
            en: "Decision: navigation, search, or filter?",
          },
          headers: {
            ar: ["حالة المستخدم", "الأداة", "مثال"],
            en: ["User state", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "يستكشف النطاق",
                "تنقل رئيسي واضح",
                "أقسام: احجز، مواعيدي، نتائج",
              ],
              cellsEn: [
                "Exploring scope",
                "Clear primary navigation",
                "Sections: Book, Appointments, Results",
              ],
            },
            {
              cellsAr: ["يعرف الاسم", "بحث باقتراحات", "ابحث عن طبيب بالاسم"],
              cellsEn: [
                "Knows the name",
                "Search with suggestions",
                "Search doctor by name",
              ],
            },
            {
              cellsAr: ["نتائج كثيرة", "فلاتر بعدد حي", "اليوم، قريب، تأميني"],
              cellsEn: [
                "Too many results",
                "Live-count filters",
                "Today, near, my insurance",
              ],
            },
            {
              cellsAr: [
                "ترتيب مختلف",
                "فرز معلن",
                "الأقرب موعدًا، الأعلى تقييمًا",
              ],
              cellsEn: [
                "Different ordering",
                "Declared sorting",
                "Earliest, highest rated",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: وضوح النقرة أهم من عددها",
            en: "Note: click clarity beats click count",
          },
          body: {
            ar: "أربع نقرات واثقة أسرع نفسيًا من نقرتين تخمينيتين وعودة.",
            en: "Four confident clicks feel faster than two guessing clicks and a backtrack.",
          },
        },
      },
      {
        title: {
          ar: "فرز بطاقات واختبار شجرة: دليل قبل التصميم",
          en: "Card sorting and tree testing: evidence before design",
        },
        paragraphs: {
          ar: [
            "فرز مفتوح (Open Card Sort) بلا مجموعات مسبقة يكشف نموذج المستخدم الذهني؛ فرز مغلق (Closed) بمجموعات مقترحة يختبر هيكلًا قائمًا. 15-20 مشاركًا لكل شريحة يكشفون الأنماط، وحلل بمصفوفة تشابه: ما يجمعه أغلب الناس معًا ينتمي معًا مهما رأت الشركة.",
            "اختبار الشجرة يعطي مهام إيجاد: «أين تجد إلغاء موعد؟» في هرمية نصية. قس نسبة النجاح والمسار المباشر والزمن. نجاح دون 70% لمهمة أساسية يعني إعادة هيكلة أو تسمية قبل أي تصميم بصري؛ تجميل شجرة فاشلة هدر.",
          ],
          en: [
            "Open card sorting with no preset groups reveals users' mental model; closed sorting with proposed groups tests an existing structure. Fifteen to twenty participants per segment reveal patterns; analyze with a similarity matrix: what most people group together belongs together, whatever the company thinks.",
            "Tree testing gives find-it tasks: 'Where would you cancel an appointment?' in a text hierarchy. Measure success rate, directness of path, and time. Under 70% success on a core task means restructure or relabel before any visual design; beautifying a failing tree is waste.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Tree-test results: find 'cancel appointment'\nresults = {'success': 18, 'total': 25,\n           'direct': 12, 'median_sec': 14}\nprint('success %', results['success']/results['total']*100)\nprint('direct %', results['direct']/results['total']*100)",
          explanation: {
            ar: "نسب نجاح ومباشرة في اختبار شجرة.",
            en: "Success and directness rates in a tree test.",
          },
          expectedOutput: "success % 72.0\ndirect % 48.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر الشجرة قبل رسم الشاشات",
            en: "Tip: test the tree before drawing screens",
          },
          body: {
            ar: "إعادة تسمية في جدول نصي دقائق؛ بعد التصميم والبناء أسابيع.",
            en: "Relabeling in a text table takes minutes; after design and build, weeks.",
          },
        },
      },
      {
        title: {
          ar: "بحث وفلاتر: لا طريق مسدود",
          en: "Search and filters: no dead ends",
        },
        paragraphs: {
          ar: [
            "بحث جيد يقترح أثناء الكتابة، يتحمل الأخطاء الإملائية والمرادفات العربية والإنجليزية، ويعرض نتائج مصنفة بعددها. صفحة «لا نتائج» تعرض تصحيحًا مقترحًا وأقسامًا ذات صلة وزر مساعدة، لا فراغًا يطرد المستخدم إلى محرك بحث خارجي.",
            "فلاتر بعدد نتائج حي قبل التطبيق، وقابلة للإزالة فرادى وجماعة، وتحفظ في الرابط للمشاركة والعودة. فرز افتراضي مفهوم ومعلن. وعلى الهاتف فلاتر في لوحة منزلقة بزر «عرض 24 نتيجة» لا تطبيق فوري يخفي ما تغير.",
          ],
          en: [
            "Good search suggests while typing, tolerates typos and Arabic/English synonyms, and shows categorized results with counts. A 'no results' page offers a suggested correction, related sections, and a help button—not a void ejecting users to an external search engine.",
            "Filters show live result counts before applying, are removable individually and together, and persist in the URL for sharing and return. Default sorting is understandable and declared. On mobile, filters live in a sliding panel with a 'Show 24 results' button, not instant application hiding what changed.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Search: 'doktor heart' (typo + synonym)\nDid you mean: cardiologist?  (18 doctors)\nFilters: Today [12] · Near me [7] · Insurance [5]\nSort: Earliest available ▾\nNo results? -> correction + related + help button",
          explanation: {
            ar: "بحث يتحمل الخطأ وفلاتر بعدد حي وفرز معلن.",
            en: "Typo-tolerant search, live-count filters, declared sorting.",
          },
          expectedOutput: "Did you mean: cardiologist?  (18 doctors)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بحث قوي لا يبرر تنقلًا فوضويًا",
            en: "Warning: strong search does not excuse chaotic navigation",
          },
          body: {
            ar: "من لا يعرف اسم ما يريد يحتاج تنقلًا يستكشف به؛ البحث لمن يعرف.",
            en: "Those who do not know the name of what they want need navigation to explore; search serves those who know.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسميات داخلية غامضة",
          en: "Mistake: vague internal labels",
        },
        body: {
          ar: "«حلول» و«موارد» و«منصة» لا يتوقع أحد ما خلفها. سمِّ بلغة مهمة المستخدم.",
          en: "'Solutions,' 'Resources,' 'Platform'—nobody predicts what is behind them. Label by user task.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنقل يعكس الهيكل التنظيمي",
          en: "Mistake: navigation mirroring the org chart",
        },
        body: {
          ar: "أقسام بأسماء إدارات الشركة تجبر المستخدم على فهم شركتك قبل إنجاز مهمته.",
          en: "Sections named after company departments force users to understand your company before their task.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صفحة لا نتائج مسدودة",
          en: "Mistake: dead-end no-results page",
        },
        body: {
          ar: "«لا توجد نتائج» وحدها تطرد المستخدم. اقترح تصحيحًا وبدائل ومساعدة.",
          en: "Bare 'no results' ejects users. Suggest corrections, alternatives, help.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إعادة تسمية تنقل غامض",
          en: "Exercise: relabel vague navigation",
        },
        prompt: {
          ar: "خذ تنقل موقع حقيقي غامض التسميات وأعد تسمية خمسة عناصر بلغة مهمة المستخدم، مع تبرير كل تسمية بسؤال توقع.",
          en: "Take a real site's vague navigation and relabel five items in user-task language, justifying each with a prediction test.",
        },
        requirements: {
          ar: ["خمسة أزواج قبل وبعد.", "كل تسمية جديدة فعل أو اسم مهمة واضح."],
          en: [
            "Five before/after pairs.",
            "Each new label a clear verb or task noun.",
          ],
        },
        hint: {
          ar: "اسأل شخصًا جديدًا ما يتوقعه خلف كل تسمية.",
          en: "Ask a newcomer what they expect behind each label.",
        },
        solution: {
          language: "text",
          code: "Solutions -> Services & prices\nResources -> Guides & help\nDiscover  -> Book an appointment\nPlatform  -> How it works\nConnect   -> Contact us",
          explanation: {
            ar: "تسميات يتوقع الزائر محتواها قبل النقر.",
            en: "Labels whose content visitors predict before clicking.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فرز بطاقات مصغر",
          en: "Exercise: a mini card sort",
        },
        prompt: {
          ar: "اكتب 20 بطاقة محتوى لمنتج واطلب من ثلاثة أشخاص تجميعها وتسمية المجموعات، ثم قارن تجميعاتهم بهيكلك الحالي.",
          en: "Write 20 content cards for a product, ask three people to group and name them, then compare their groupings with your current structure.",
        },
        requirements: {
          ar: [
            "20 بطاقة وثلاثة مشاركين على الأقل.",
            "ملاحظة اختلاف واحد على الأقل عن هيكلك.",
          ],
          en: [
            "20 cards and at least three participants.",
            "At least one noted difference from your structure.",
          ],
        },
        hint: {
          ar: "لا تشرح البطاقات؛ غموضها نفسه نتيجة بحثية.",
          en: "Do not explain cards; their ambiguity is itself a finding.",
        },
        solution: {
          language: "text",
          code: "Cards grouped by 3/3: cancel + reschedule +\nreminders -> 'Manage my appointments'\nOur structure had them in 3 different sections\nAction: merge under My appointments",
          explanation: {
            ar: "نموذج المستخدم الذهني يصحح هيكل الشركة.",
            en: "Users' mental model corrects the company structure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معمارية المعلومات هيكل خفي: أقسام وتسميات وروابط.",
      "سمِّ بلغة مهمة المستخدم لا لغة الشركة الداخلية.",
      "فرز البطاقات يكشف النموذج الذهني؛ اختبار الشجرة يتحقق منه.",
      "تنقل للاستكشاف وبحث لمن يعرف الاسم وفلاتر بعدد حي.",
      "وضوح كل نقرة أهم من عدد النقرات.",
    ],
    takeawaysEn: [
      "Information architecture is the invisible skeleton: sections, labels, links.",
      "Label in user-task language, not internal company language.",
      "Card sorting reveals the mental model; tree testing verifies it.",
      "Navigation for exploring, search for name-knowers, live-count filters.",
      "Clarity of each click beats click count.",
    ],
    glossary: [
      {
        term: "معمارية المعلومات (Information Architecture)",
        definition: {
          ar: "تنظيم المحتوى وتسميته وربطه ليسهل إيجاده.",
          en: "Organizing, labeling, and connecting content for findability.",
        },
      },
      {
        term: "خريطة الموقع (Sitemap)",
        definition: {
          ar: "مخطط هرمي لأقسام المنتج وصفحاته.",
          en: "Hierarchical diagram of product sections and pages.",
        },
      },
      {
        term: "فرز البطاقات (Card Sorting)",
        definition: {
          ar: "تجميع مشاركين لبطاقات محتوى وتسمية مجموعاتها.",
          en: "Participants grouping content cards and naming groups.",
        },
      },
      {
        term: "اختبار الشجرة (Tree Testing)",
        definition: {
          ar: "قياس إيجاد عناصر في هرمية نصية بلا تصميم.",
          en: "Measuring item-finding in a text-only hierarchy.",
        },
      },
      {
        term: "فتات الخبز (Breadcrumbs)",
        definition: {
          ar: "مسار يوضح موقع الصفحة في الهرمية.",
          en: "A path showing the page's place in the hierarchy.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Tree-test results: find 'cancel appointment'\nresults = {'success': 18, 'total': 25,\n           'direct': 12, 'median_sec': 14}\nprint('success %', results['success']/results['total']*100)\nprint('direct %', results['direct']/results['total']*100)",
    quiz: [
      {
        questionAr:
          "تنقل رئيسي: «حلول، موارد، اكتشف، منصة، تواصل». المشكلة الجوهرية؟",
        questionEn:
          "Primary navigation: 'Solutions, Resources, Discover, Platform, Connect.' The core problem?",
        optionsAr: [
          "تسميات شركة غامضة لا يتوقع الزائر محتواها",
          "العناصر خمسة فقط",
          "لا أيقونات فيها",
          "الألوان غير مذكورة",
        ],
        optionsEn: [
          "Vague company labels whose content visitors cannot predict",
          "Only five items",
          "No icons",
          "Colors unspecified",
        ],
        answer: 0,
        explanationAr: "التسمية بلغة مهمة المستخدم شرط الإيجاد الأول.",
        explanationEn:
          "Labeling in user-task language is findability's first condition.",
      },
      {
        questionAr:
          "تريد معرفة كيف يجمع المستخدمون محتواك ذهنيًا قبل بناء الهيكل. الأداة؟",
        questionEn:
          "You want to know how users mentally group your content before building structure. The tool?",
        optionsAr: [
          "اختبار ألوان",
          "فرز بطاقات مفتوح (Open Card Sorting)",
          "استبيان رضا",
          "تحليل منافسين بصري",
        ],
        optionsEn: [
          "Color testing",
          "Open card sorting",
          "Satisfaction survey",
          "Visual competitor analysis",
        ],
        answer: 1,
        explanationAr: "الفرز المفتوح يكشف النموذج الذهني بلا مجموعات مفروضة.",
        explanationEn:
          "Open sorting reveals the mental model without imposed groups.",
      },
      {
        questionAr: "اختبار شجرة لمهمة أساسية نجاحه 45%. القرار الصحيح؟",
        questionEn:
          "Tree-test success for a core task is 45%. The right decision?",
        optionsAr: [
          "تجميل الشاشات وستتحسن النسبة",
          "إلغاء المهمة",
          "إعادة هيكلة أو تسمية قبل أي تصميم بصري",
          "إضافة بحث وإخفاء التنقل",
        ],
        optionsEn: [
          "Beautify screens and the rate will improve",
          "Remove the task",
          "Restructure or relabel before any visual design",
          "Add search and hide navigation",
        ],
        answer: 2,
        explanationAr: "هيكل فاشل لا يصلحه تجميل؛ أصلح الشجرة أولًا.",
        explanationEn:
          "A failing structure is not fixed by beautification; fix the tree first.",
      },
      {
        questionAr: "صفحة بحث «لا توجد نتائج» وحدها. التحسين الأهم؟",
        questionEn:
          "A bare 'no results' search page. The most important improvement?",
        optionsAr: [
          "تكبير الخط",
          "حذف البحث",
          "إعادة المستخدم للرئيسية صامتًا",
          "اقتراح تصحيح وبدائل ذات صلة ومساعدة",
        ],
        optionsEn: [
          "Enlarge the font",
          "Remove search",
          "Silently return users home",
          "Suggest corrections, related alternatives, and help",
        ],
        answer: 3,
        explanationAr: "لا طريق مسدود: كل فشل بحث يقدم خطوة تالية.",
        explanationEn: "No dead ends: every search failure offers a next step.",
      },
    ],
  },
  {
    slug: "user-flows-task-flows",
    titleAr:
      "تدفقات المستخدم (User Flows) وتدفقات المهام وحالات الحافة (Edge Cases)",
    titleEn: "User flows, task flows, and edge cases",
    summaryAr:
      "من الهيكل إلى الحركة: تدفق المستخدم (User Flow) يرسم مسارات شخصية محددة عبر الشاشات والقرارات، وتدفق المهمة (Task Flow) مسارًا خطيًا واحدًا لإنجاز، مع حالات حافة (Edge Cases) وحالات فارغة وخطأ وتحميل ونجاح تصمم كلها لا الشاشة المثالية فقط.",
    summaryEn:
      "From structure to movement: a user flow maps a specific persona's paths through screens and decisions; a task flow is one linear completion path; with edge cases and empty, error, loading, and success states all designed, not only the ideal screen.",
    duration: "70 دقيقة",
    source: "https://www.nngroup.com/articles/user-journeys-vs-user-flows/",
    prerequisitesAr: [
      "الدروس السابقة: معمارية معلومات وخريطة موقع وتنقل وبحث.",
      "شخصية أولية ووظيفة مطلوبة لتدفق تصممه.",
    ],
    prerequisitesEn: [
      "Previous lessons: information architecture, sitemap, navigation, search.",
      "A primary persona and job for the flow you design.",
    ],
    objectivesAr: [
      "رسم تدفق مستخدم (User Flow) بنقاط دخول وقرارات ونهايات.",
      "التمييز بين تدفق مستخدم متفرع وتدفق مهمة (Task Flow) خطي.",
      "تصميم المسار السعيد (Happy Path) ثم مسارات بديلة وفشل.",
      "حصر حالات الحافة (Edge Cases): فارغ وخطأ وتحميل وصلاحيات وانقطاع.",
      "تقليل خطوات واحتكاك (Friction) دون إخفاء قرارات مهمة.",
    ],
    objectivesEn: [
      "Draw a user flow with entry points, decisions, and endings.",
      "Distinguish branching user flows from linear task flows.",
      "Design the happy path, then alternative and failure paths.",
      "Enumerate edge cases: empty, error, loading, permissions, disconnection.",
      "Reduce steps and friction without hiding important decisions.",
    ],
    explanationAr: [
      "تدفق المهمة (Task Flow) مسار خطي واحد: خطوات متتابعة لإنجاز مهمة بلا تفرع، كإعادة تعيين كلمة مرور. تدفق المستخدم (User Flow) أوسع: شخصية محددة بنقاط دخول متعددة وقرارات ومسارات بديلة ونهايات مختلفة. ارسم بعناصر ثابتة: مستطيل شاشة أو خطوة، معين قرار بنعم/لا، سهم مسار مسمى بشرطه. تدفق بلا تسمية أسهم لغز.",
      "ابدأ بالمسار السعيد (Happy Path): كل شيء يعمل والمستخدم ينجح بأقل خطوات. ثم اسأل بلا رحمة: ماذا لو أخطأ؟ ماذا لو انقطع الاتصال؟ ماذا لو لا بيانات؟ ماذا لو لا صلاحية؟ ماذا لو عاد بعد أسبوع؟ كل «ماذا لو» حالة تصمم أو حادث مستقبلي يفاجئ فريق الدعم. منتج ناضج يصمم حالاته كلها: فارغة وتحميل وخطأ ونجاح وجزئية.",
      "الاحتكاك (Friction) ليس شرًا مطلقًا: احتكاك سيئ يطلب بيانات لا حاجة لها، واحتكاك جيد يؤكد حذفًا لا رجعة فيه أو دفعًا كبيرًا. قلل خطوات المسار السعيد بدمج وتأجيل وافتراضات ذكية قابلة للتعديل، لكن لا تختصر قرارًا يحتاج وعيًا. كل حقل نموذج يسأل: هل نحتاجه الآن فعلًا؟ تأجيل الحقول لما بعد أول قيمة يرفع الإتمام.",
      "نقاط الدخول متعددة: إشعار، رابط مشارك، بحث، شاشة رئيسية، بريد. تدفق يفترض البدء من الرئيسية فقط ينهار عند دخول عميق (Deep Link) بلا سياق. صمم كل شاشة لتشرح نفسها لمن وصلها مباشرة: عنوان واضح، سياق، وخطوة تالية، وطريق عودة آمن لا يفقد البيانات المدخلة.",
    ],
    explanationEn: [
      "A task flow is one linear path: sequential steps completing a task without branching, like password reset. A user flow is broader: a specific persona with multiple entry points, decisions, alternative paths, and different endings. Draw with fixed elements: rectangle for screen/step, diamond for yes/no decision, arrow labeled with its condition. Unlabeled arrows make a riddle.",
      "Start with the happy path: everything works, user succeeds in fewest steps. Then ask mercilessly: what if they err? Connection drops? No data? No permission? They return after a week? Every 'what if' is a state to design or a future incident surprising support. A mature product designs all states: empty, loading, error, success, partial.",
      "Friction is not absolute evil: bad friction asks for unneeded data; good friction confirms irreversible deletion or large payment. Shorten the happy path by merging, deferring, and smart editable defaults, but never shortcut a decision needing awareness. Every form field asks: do we truly need this now? Deferring fields until after first value raises completion.",
      "Entry points are many: notification, shared link, search, home screen, email. A flow assuming start from home collapses on a deep link with no context. Design every screen to explain itself to direct arrivals: clear title, context, next step, and a safe way back that loses no entered data.",
    ],
    sections: [
      {
        title: {
          ar: "رسم تدفق يقرأه الفريق كله",
          en: "Drawing a flow the whole team can read",
        },
        paragraphs: {
          ar: [
            "ابدأ من هدف الشخصية ونقطة دخولها، وارسم شاشات وقرارات حتى نهاية ناجحة ونهايات بديلة. سمِّ كل سهم بشرطه: «دفع ناجح» و«بطاقة مرفوضة» و«إلغاء». حدد أين تحفظ البيانات وأين ترسل إشعارات وأين يحتاج النظام زمنًا. تدفق جيد يجيب مهندسًا ومختبرًا وكاتب تجربة دون اجتماع شرح.",
            "راجع التدفق بمشيه كشخصية: العب دور سارة المشغولة وانقطع اتصالها عند الدفع؛ أين تذهب؟ هل يضيع حجزها؟ هل تعرف إن خُصم المبلغ؟ المشي التمثيلي (Walkthrough) يكشف ثقوبًا لا تراها العين على المخطط الساكن.",
          ],
          en: [
            "Start from the persona's goal and entry point; draw screens and decisions to a successful ending and alternative endings. Label every arrow with its condition: 'payment succeeded,' 'card declined,' 'cancel.' Mark where data saves, notifications send, and the system needs time. A good flow answers engineer, tester, and UX writer without an explanation meeting.",
            "Review by walking it as the persona: play busy Sara whose connection drops at payment; where does she go? Is her booking lost? Does she know if money was charged? A walkthrough reveals holes invisible on the static diagram.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Flow: book appointment (Sara, from notification)\n[Reminder] -> [Pick time] -> <Slot still free?>\n  yes -> [Confirm details] -> <Pay now?>\n           pay -> <Success?> yes -> [Booked ✓]\n                          no  -> [Retry / pay at clinic]\n  no  -> [Nearest alternatives] -> [Pick time]\nCancel anywhere -> data saved as draft",
          explanation: {
            ar: "تدفق بقرارات مسماة ومسارات فشل وبدائل.",
            en: "A flow with labeled decisions, failure paths, alternatives.",
          },
          expectedOutput: "  yes -> [Confirm details] -> <Pay now?>",
        },
        table: {
          title: {
            ar: "قرار: أي حالة تصمم أولًا؟",
            en: "Decision: which state to design first?",
          },
          headers: {
            ar: ["الحالة", "متى تظهر", "عنصرها الأساسي"],
            en: ["State", "When it appears", "Its core element"],
          },
          rows: [
            {
              cellsAr: [
                "فارغة (Empty)",
                "مستخدم جديد بلا بيانات",
                "شرح + إجراء أول",
              ],
              cellsEn: [
                "Empty",
                "New user, no data",
                "Explanation + first action",
              ],
            },
            {
              cellsAr: [
                "تحميل (Loading)",
                "انتظار شبكة أو معالجة",
                "هيكل عظمي + زمن متوقع",
              ],
              cellsEn: [
                "Loading",
                "Network or processing wait",
                "Skeleton + expected time",
              ],
            },
            {
              cellsAr: [
                "خطأ (Error)",
                "فشل أو إدخال خاطئ",
                "ما حدث + خطوة تالية",
              ],
              cellsEn: [
                "Error",
                "Failure or wrong input",
                "What happened + next step",
              ],
            },
            {
              cellsAr: [
                "نجاح (Success)",
                "إتمام مهمة",
                "تأكيد + خطوة تالية قيمة",
              ],
              cellsEn: [
                "Success",
                "Task completed",
                "Confirmation + valuable next step",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ كل سهم بشرطه",
            en: "Tip: label every arrow with its condition",
          },
          body: {
            ar: "سهم بلا شرط سؤال مؤجل سيجيب عنه كل مطور بطريقته.",
            en: "An unlabeled arrow is a deferred question each developer answers differently.",
          },
        },
      },
      {
        title: {
          ar: "حالات كل شاشة: فارغة وتحميل وخطأ ونجاح",
          en: "Every screen's states: empty, loading, error, success",
        },
        paragraphs: {
          ar: [
            "الحالة الفارغة (Empty State) أول انطباع لمستخدم جديد: اشرح ما سيظهر هنا وزر إجراء أول، لا فراغ محبط. حالة التحميل (Loading) بهيكل عظمي (Skeleton) يحاكي المحتوى أصدق من دوّار غامض، مع زمن متوقع إن طال. حالة الخطأ (Error) تقول ما حدث ولماذا وما الخطوة التالية بلغة بشرية لا رموز.",
            "حالة النجاح (Success) تؤكد وتوجه لخطوة تالية ذات قيمة. والحالة الجزئية (Partial) — بعض البيانات وصل وبعضها فشل — أخطرها إهمالًا: اعرض ما نجح وعلّم ما فشل وزر إعادة محاولة للفاشل فقط. صمم الحالات الخمس لكل شاشة أساسية في قائمة تحقق لا تترك للصدفة.",
          ],
          en: [
            "The empty state is a new user's first impression: explain what will appear here with a first-action button, not a frustrating void. Loading with a skeleton mimicking content is honester than a vague spinner, with expected time if long. Error states say what happened, why, and the next step in human language, not codes.",
            "Success confirms and guides to a valuable next step. The partial state—some data arrived, some failed—is the most neglected danger: show what succeeded, mark what failed, retry button for the failed part only. Design all five states for every core screen in a checklist, never left to chance.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Screen: My appointments — five states\nEmpty:   'No appointments yet' + [Book your first]\nLoading: skeleton cards + 'Loading your visits…'\nError:   'Could not load. Check connection' [Retry]\nPartial: 2 loaded, 1 failed [Retry failed only]\nSuccess: list + 'Booked ✓ Tomorrow 10:00' banner",
          explanation: {
            ar: "خمس حالات لشاشة واحدة مصممة كلها.",
            en: "Five states of one screen, all designed.",
          },
          expectedOutput: "Empty:   'No appointments yet' + [Book your first]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الشاشة المثالية وحدها تصميم ناقص",
            en: "Warning: the ideal screen alone is incomplete design",
          },
          body: {
            ar: "المستخدمون يعيشون في الحالات الحدية أكثر مما تظن: فراغ وبطء وأخطاء.",
            en: "Users live in edge states more than you think: emptiness, slowness, errors.",
          },
        },
      },
      {
        title: {
          ar: "تقليل الاحتكاك دون إخفاء القرارات",
          en: "Reducing friction without hiding decisions",
        },
        paragraphs: {
          ar: [
            "أدوات تقليل الاحتكاك: افتراضات ذكية من سياق معروف، تعبئة تلقائية، تأجيل حقول غير عاجلة، خطوات متدرجة بمؤشر تقدم، وحفظ مسودة تلقائي. كل خطوة محذوفة من المسار السعيد ترفع الإتمام؛ لكن احذف جهدًا لا وعيًا: تأكيد دفع كبير وحذف نهائي احتكاك مقصود يحمي المستخدم من نفسه المتعجلة.",
            "قس الاحتكاك: خطوات، حقول، زمن إتمام، نسبة هجر كل خطوة في القمع. أعد تصميم أشد خطوة هجرًا أولًا واختبر قبل وبعد. تدفق قصير غامض يهجر أكثر من طويل واضح بمؤشر تقدم وتوقعات صادقة.",
          ],
          en: [
            "Friction-reduction tools: smart defaults from known context, autofill, deferring non-urgent fields, progressive steps with progress indicator, automatic draft saving. Each step removed from the happy path raises completion; but remove effort, not awareness: confirming large payment and final deletion is intended friction protecting users from their hasty selves.",
            "Measure friction: steps, fields, completion time, abandonment per funnel step. Redesign the highest-abandonment step first and test before/after. A short opaque flow abandons more than a longer clear one with progress indicator and honest expectations.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Funnel abandonment per booking step\nsteps = [('pick time',1000),('details',820),\n         ('pay',540),('confirmed',510)]\nfor (a,n),(b,m) in zip(steps, steps[1:]):\n    print(f'{a} -> {b}: lost {n-m} ({(n-m)/n:.0%})')",
          explanation: {
            ar: "هجر كل خطوة يحدد أولوية إعادة التصميم.",
            en: "Per-step abandonment sets redesign priority.",
          },
          expectedOutput: "pick time -> details: lost 180 (18%)\ndetails -> pay: lost 280 (34%)\npay -> confirmed: lost 30 (6%)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: احتكاك جيد يحمي، وسيئ يطرد",
            en: "Note: good friction protects, bad friction expels",
          },
          body: {
            ar: "تأكيد حذف نهائي حماية؛ طلب تاريخ ميلاد لنشرة بريدية طرد.",
            en: "Confirming final deletion is protection; asking birthdate for a newsletter is expulsion.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدفق بلا مسارات فشل",
          en: "Mistake: a flow with no failure paths",
        },
        body: {
          ar: "بطاقة مرفوضة وانقطاع اتصال وموعد ممتلئ وقائع يومية؛ غيابها من التدفق يعني ارتجالها في الكود.",
          en: "Declined cards, dropped connections, full slots are daily facts; absent from the flow, they get improvised in code.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض دخول من الرئيسية فقط",
          en: "Mistake: assuming entry only from home",
        },
        body: {
          ar: "روابط عميقة وإشعارات تهبط بالمستخدم وسط التدفق بلا سياق؛ كل شاشة تشرح نفسها.",
          en: "Deep links and notifications land users mid-flow without context; every screen explains itself.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف كل احتكاك",
          en: "Mistake: removing all friction",
        },
        body: {
          ar: "دفع وحذف بلا تأكيد سرعة خطرة؛ احتكاك مقصود عند لا رجعة فيه حماية.",
          en: "Payment and deletion without confirmation is dangerous speed; intended friction at irreversibility protects.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدفق بمسار سعيد وثلاثة فشل",
          en: "Exercise: a flow with happy path and three failures",
        },
        prompt: {
          ar: "ارسم تدفق حجز أو شراء بمسار سعيد وثلاثة مسارات فشل على الأقل، كل سهم مسمى بشرطه وكل نهاية واضحة.",
          en: "Draw a booking or purchase flow with a happy path and at least three failure paths, every arrow labeled with its condition and every ending clear.",
        },
        requirements: {
          ar: [
            "ثلاثة فشل: إدخال وشبكة وتوفر.",
            "حفظ مسودة عند الإلغاء أو الانقطاع.",
          ],
          en: [
            "Three failures: input, network, availability.",
            "Draft saving on cancel or disconnection.",
          ],
        },
        hint: {
          ar: "اسأل «ماذا لو» عند كل خطوة خمس مرات.",
          en: "Ask 'what if' five times at every step.",
        },
        solution: {
          language: "text",
          code: "[Pick time] -> <Free?> no -> [Alternatives]\n[Details] -> <Valid?> no -> [Inline errors]\n[Pay] -> <Online?> no -> [Saved draft + retry]\n[Pay] -> <Approved?> yes -> [Booked ✓ + undo window]",
          explanation: {
            ar: "فشل مصمم بمسار عودة لا طريق مسدود.",
            en: "Designed failure with a return path, not a dead end.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خمس حالات لشاشة",
          en: "Exercise: five states for one screen",
        },
        prompt: {
          ar: "لشاشة أساسية في منتجك صمم نص وعناصر الحالات الخمس: فارغة وتحميل وخطأ وجزئية ونجاح.",
          en: "For a core screen in your product, design text and elements for five states: empty, loading, error, partial, success.",
        },
        requirements: {
          ar: [
            "كل حالة: عنوان وشرح وإجراء.",
            "رسالة خطأ بلغة بشرية بلا رموز تقنية.",
          ],
          en: [
            "Each state: title, explanation, action.",
            "Error message in human language, no technical codes.",
          ],
        },
        hint: {
          ar: "ابدأ بالحالة التي سيراها أول مستخدم جديد.",
          en: "Start with the state a brand-new user sees first.",
        },
        solution: {
          language: "text",
          code: "Empty: 'No orders yet' [Browse menu]\nLoading: skeleton rows 'Loading orders…'\nError: 'Orders did not load' [Retry]\nPartial: '2 of 3 loaded' [Retry missing]\nSuccess: list + 'Order placed ✓ Track it'",
          explanation: {
            ar: "حالات مكتملة تمنع ارتجال المطورين عند الحواف.",
            en: "Complete states prevent developer improvisation at the edges.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تدفق المهمة خطي؛ تدفق المستخدم متفرع بشخصية ودخول ونهايات.",
      "مسار سعيد أولًا ثم ماذا لو بلا رحمة عند كل خطوة.",
      "خمس حالات لكل شاشة: فارغة وتحميل وخطأ وجزئية ونجاح.",
      "احتكاك سيئ يحذف، وجيد عند لا رجعة فيه يبقى.",
      "كل شاشة تشرح نفسها لدخول عميق بلا سياق.",
    ],
    takeawaysEn: [
      "Task flow is linear; user flow branches with persona, entries, endings.",
      "Happy path first, then merciless what-ifs at every step.",
      "Five states per screen: empty, loading, error, partial, success.",
      "Bad friction is removed; good friction at irreversibility stays.",
      "Every screen explains itself to context-free deep-link arrivals.",
    ],
    glossary: [
      {
        term: "تدفق المستخدم (User Flow)",
        definition: {
          ar: "مسارات شخصية عبر شاشات وقرارات نحو هدف.",
          en: "A persona's paths through screens and decisions toward a goal.",
        },
      },
      {
        term: "المسار السعيد (Happy Path)",
        definition: {
          ar: "المسار المثالي بلا أخطاء أو عوائق.",
          en: "The ideal path with no errors or obstacles.",
        },
      },
      {
        term: "حالة حافة (Edge Case)",
        definition: {
          ar: "ظرف نادر أو حدي يجب أن يتصرف فيه التصميم بسلامة.",
          en: "A rare or boundary circumstance design must handle safely.",
        },
      },
      {
        term: "الحالة الفارغة (Empty State)",
        definition: {
          ar: "شاشة بلا بيانات بعد، تشرح وتوجه لإجراء أول.",
          en: "A screen with no data yet, explaining and guiding to first action.",
        },
      },
      {
        term: "الاحتكاك (Friction)",
        definition: {
          ar: "جهد أو مقاومة في إتمام مهمة، سيئًا كان أو حاميًا.",
          en: "Effort or resistance in completing a task, harmful or protective.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Screen: My appointments — five states\nEmpty:   'No appointments yet' + [Book your first]\nLoading: skeleton cards + 'Loading your visits…'\nError:   'Could not load. Check connection' [Retry]\nPartial: 2 loaded, 1 failed [Retry failed only]\nSuccess: list + 'Booked ✓ Tomorrow 10:00' banner",
    quiz: [
      {
        questionAr: "الفرق الجوهري بين تدفق مهمة وتدفق مستخدم؟",
        questionEn: "The core difference between task flow and user flow?",
        optionsAr: [
          "لا فرق بينهما",
          "المهمة مسار خطي واحد؛ المستخدم متفرع بشخصية وقرارات ونهايات",
          "المهمة للهاتف والمستخدم للحاسوب",
          "المستخدم ألوانه أكثر",
        ],
        optionsEn: [
          "No difference",
          "Task is one linear path; user branches with persona, decisions, endings",
          "Task is for phone, user for desktop",
          "User flow has more colors",
        ],
        answer: 1,
        explanationAr: "التفرع والشخصية والنهايات المتعددة تميز تدفق المستخدم.",
        explanationEn:
          "Branching, persona, and multiple endings distinguish user flows.",
      },
      {
        questionAr:
          "شاشة «مواعيدي» لمستخدم جديد فارغة تمامًا بلا نص أو زر. الحالة المهملة؟",
        questionEn:
          "A new user's 'My appointments' screen is totally blank, no text or button. The neglected state?",
        optionsAr: [
          "حالة النجاح",
          "حالة التحميل",
          "الحالة الفارغة (Empty State) التي تشرح وتوجه لإجراء أول",
          "لا حالة مهملة",
        ],
        optionsEn: [
          "Success state",
          "Loading state",
          "The empty state, which explains and guides to a first action",
          "No state neglected",
        ],
        answer: 2,
        explanationAr: "الفراغ أول انطباع؛ يصمم بشرح وإجراء لا يترك خواء.",
        explanationEn:
          "Emptiness is the first impression; design it with explanation and action.",
      },
      {
        questionAr:
          "تأكيد قبل حذف حساب نهائيًا رغم أنه خطوة إضافية. هذا احتكاك؟",
        questionEn:
          "Confirmation before permanently deleting an account, despite an extra step. This friction is?",
        optionsAr: [
          "سيئ يجب حذفه دائمًا",
          "بلا معنى",
          "يبطئ النمو فقط",
          "جيد حامٍ عند فعل لا رجعة فيه",
        ],
        optionsEn: [
          "Bad and always to be removed",
          "Meaningless",
          "Only slows growth",
          "Good and protective at an irreversible action",
        ],
        answer: 3,
        explanationAr: "احتكاك مقصود عند لا رجعة فيه يحمي المستخدم من تعجله.",
        explanationEn:
          "Intended friction at irreversibility protects users from haste.",
      },
      {
        questionAr:
          "مستخدم يصل من رابط مشارك إلى صفحة دفع مباشرة فيرتبك. الدرس التصميمي؟",
        questionEn:
          "A user arrives from a shared link straight to checkout and is confused. The design lesson?",
        optionsAr: [
          "كل شاشة تشرح سياقها وخطوتها التالية لدخول عميق",
          "امنع الروابط المشتركة",
          "أعد الجميع للرئيسية دائمًا",
          "الدفع لا يحتاج سياقًا",
        ],
        optionsEn: [
          "Every screen explains its context and next step for deep-link entry",
          "Ban shared links",
          "Always return everyone home",
          "Checkout needs no context",
        ],
        answer: 0,
        explanationAr: "نقاط الدخول متعددة؛ افتراض البدء من الرئيسية ينهار.",
        explanationEn: "Entry points are many; assuming home-start collapses.",
      },
    ],
  },
  {
    slug: "wireframing-low-fidelity",
    titleAr:
      "الإطارات السلكية (Wireframes) والنماذج منخفضة الدقة والتخطيط الأولي",
    titleEn: "Wireframes, low-fidelity models, and early layout",
    summaryAr:
      "رسم الهيكل قبل الزخرفة: إطارات سلكية (Wireframes) منخفضة الدقة (Low-Fidelity) ترتب المحتوى والأولويات والتفاعل بلا ألوان تشتت النقاش، من تخطيط ورقي (Paper Sketch) إلى إطار رقمي في Figma، مع تعليقات توضيحية (Annotations) تشرح السلوك لا الشكل فقط.",
    summaryEn:
      "Drawing structure before decoration: low-fidelity wireframes arrange content, priority, and interaction without colors distracting debate, from paper sketches to digital frames in Figma, with annotations explaining behavior, not only form.",
    duration: "65 دقيقة",
    source: "https://www.nngroup.com/articles/wireframing/",
    prerequisitesAr: [
      "الدروس السابقة: معمارية معلومات وتدفقات مستخدم وحالات شاشات.",
      "تدفق مصمم جاهز لتحويله إلى شاشات إطارية.",
    ],
    prerequisitesEn: [
      "Previous lessons: information architecture, user flows, screen states.",
      "A designed flow ready to convert into wireframe screens.",
    ],
    objectivesAr: [
      "رسم إطار سلكي (Wireframe) يرتب محتوى وأولوية وإجراء رئيسيًا.",
      "التمييز بين دقة منخفضة ومتوسطة وعالية ومتى تستخدم كلًا.",
      "تخطيط ورقي سريع لاستكشاف بدائل متعددة قبل الالتزام.",
      "كتابة تعليقات توضيحية (Annotations) لسلوك وحالات وقواعد.",
      "مراجعة إطار بأسئلة مهمة ووضوح قبل أي تصميم بصري.",
    ],
    objectivesEn: [
      "Draw a wireframe arranging content, priority, and primary action.",
      "Distinguish low, medium, and high fidelity and when to use each.",
      "Sketch on paper quickly to explore alternatives before committing.",
      "Write annotations for behavior, states, and rules.",
      "Review a wireframe with task and clarity questions before visual design.",
    ],
    explanationAr: [
      "الإطار السلكي (Wireframe) مخطط هيكلي لشاشة: كتل محتوى وعناصر تنقل وإجراء رئيسي، بدرجات رمادية وخطوط بسيطة عمدًا. غياب الألوان والصور مقصود: نقاش الفريق يبقى عن «هل هذا المحتوى صحيح ومرتب؟» لا «هل يعجبني هذا الأزرق؟». كلما ارتفعت الدقة مبكرًا ارتفعت كلفة تغيير الفكرة ونفسية الدفاع عنها.",
      "الدقة المنخفضة (Low-Fidelity) ورق أو كتل رمادية لاستكشاف بدائل كثيرة بسرعة؛ المتوسطة (Mid-Fidelity) إطار رقمي بنصوص حقيقية وتخطيط دقيق لاختبار تدفق؛ العالية (High-Fidelity) تصميم بصري كامل بألوان ومكونات لنموذج اختبار وتسليم. خطأ شائع: قفز لعالية قبل تثبيت هيكل، فتُصقل شاشة محتواها خاطئ.",
      "ابدأ ورقيًا: ستة مستطيلات صغيرة (Crazy 6s) لبدائل تخطيط في دقائق، اختر واعدًا وطوّره. الورق يحرر من كمال الأداة ويشجع حذفًا جريئًا. ثم انقل لرقمي في Figma بكتل ونصوص حقيقية لا «لوريم إيبسوم»؛ نص وهمي يخفي مشاكل طول ووضوح ستظهر لاحقًا بكلفة أعلى.",
      "التعليقات التوضيحية (Annotations) روح الإطار: ماذا يحدث عند النقر؟ ما قاعدة التحقق؟ ما حالة الفراغ والخطأ؟ من أين تأتي البيانات؟ إطار بلا تعليقات صورة صامتة يفسرها كل مطور بطريقته. رقّم التعليقات واربطها بعناصرها، واكتب سلوكًا قابلًا للاختبار لا أمنيات.",
    ],
    explanationEn: [
      "A wireframe is a screen's structural diagram: content blocks, navigation elements, primary action, in deliberate grays and simple lines. Absent colors and images are intentional: team debate stays on 'is this content right and ordered?' not 'do I like this blue?' The earlier fidelity rises, the higher the cost of changing the idea and the psychology of defending it.",
      "Low fidelity is paper or gray blocks exploring many alternatives fast; mid fidelity is a digital frame with real text and precise layout for flow testing; high fidelity is full visual design with colors and components for test prototypes and handoff. A common error: jumping to high before fixing structure, polishing a screen whose content is wrong.",
      "Start on paper: six small rectangles (Crazy 6s) for layout alternatives in minutes; pick a promising one and develop it. Paper frees from tool perfection and encourages bold deletion. Then move digital in Figma with blocks and real text, not lorem ipsum; dummy text hides length and clarity problems that surface later at higher cost.",
      "Annotations are the wireframe's soul: what happens on tap? What is the validation rule? What are empty and error states? Where does data come from? A wireframe without annotations is a silent picture each developer interprets their way. Number annotations, link them to elements, and write testable behavior, not wishes.",
    ],
    sections: [
      {
        title: {
          ar: "أولوية المحتوى قبل ترتيب الكتل",
          en: "Content priority before arranging blocks",
        },
        paragraphs: {
          ar: [
            "قبل الرسم رتب محتوى الشاشة بأهميته لمهمة المستخدم: ما يجب أن يراه أولًا؟ ما الإجراء الرئيسي الواحد؟ ما يمكن تأجيله لتمرير أو طي؟ شاشة بإجراءين رئيسيين متنافسين بلا إجراء. الإطار الجيد يجعل التسلسل البصري مرئيًا حتى بالرمادي: حجم وموضع ومساحة بيضاء.",
            "صمم للهاتف أولًا (Mobile-First) غالبًا: مساحة ضيقة تجبر أولويات صادقة، والتوسع لشاشة كبيرة أسهل من ضغط فوضى مكتبية في هاتف. لكن تحقق من سياق منتجك؛ لوحة تحكم تحليلية مكتبية أولًا قد تكون الصواب. القاعدة: ابدأ بسياق الاستخدام الغالب.",
          ],
          en: [
            "Before drawing, rank screen content by importance to the user's task: what must they see first? What is the one primary action? What can defer to scroll or collapse? A screen with two competing primary actions has none. A good wireframe makes visual hierarchy visible even in gray: size, position, white space.",
            "Design mobile-first usually: tight space forces honest priorities, and expanding to large screens is easier than crushing desktop chaos into a phone. But verify your product context; a desktop-first analytics dashboard may be right. The rule: start with the dominant usage context.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Wireframe: appointment details (mobile)\n┌─────────────────────────┐\n│ ← Appointment           │\n│ Dr. Sara — Cardiology   │\n│ Tomorrow 10:00 · Clinic │\n│ [   Confirm visit    ]  │ <- primary, full width\n│ [Reschedule] [Cancel]   │ <- secondary\n│ Directions · Add to cal │ <- tertiary links\n└─────────────────────────┘",
          explanation: {
            ar: "إطار رمادي بأولوية وإجراء رئيسي واحد واضح.",
            en: "A gray wireframe with priority and one clear primary action.",
          },
          expectedOutput: "│ [   Confirm visit    ]  │ <- primary, full width",
        },
        table: {
          title: {
            ar: "قرار: أي دقة لأي مرحلة؟",
            en: "Decision: which fidelity for which stage?",
          },
          headers: {
            ar: ["الدقة", "الشكل", "الغرض"],
            en: ["Fidelity", "Form", "Purpose"],
          },
          rows: [
            {
              cellsAr: [
                "منخفضة (Low)",
                "ورق وكتل رمادية",
                "استكشاف بدائل بسرعة",
              ],
              cellsEn: [
                "Low",
                "Paper and gray blocks",
                "Explore alternatives fast",
              ],
            },
            {
              cellsAr: [
                "متوسطة (Mid)",
                "رقمي بنصوص حقيقية",
                "اختبار تدفق وهيكل",
              ],
              cellsEn: [
                "Mid",
                "Digital with real text",
                "Test flow and structure",
              ],
            },
            {
              cellsAr: [
                "عالية (High)",
                "بصري كامل بمكونات",
                "نموذج اختبار وتسليم",
              ],
              cellsEn: [
                "High",
                "Full visual with components",
                "Test prototype and handoff",
              ],
            },
            {
              cellsAr: [
                "ورقي (Paper)",
                "تخطيط يدوي دقائق",
                "كسر الجمود وتوليد خيارات",
              ],
              cellsEn: [
                "Paper",
                "Hand sketch in minutes",
                "Break fixation, generate options",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إجراء رئيسي واحد لكل شاشة",
            en: "Note: one primary action per screen",
          },
          body: {
            ar: "تنافس إجراءين رئيسيين يشل القرار؛ رتب البقية ثانوية وثالثية.",
            en: "Two competing primary actions paralyze decision; rank the rest secondary and tertiary.",
          },
        },
      },
      {
        title: {
          ar: "نصوص حقيقية وتعليقات سلوك",
          en: "Real text and behavior annotations",
        },
        paragraphs: {
          ar: [
            "اكتب عناوين وأزرارًا ورسائل حقيقية في الإطار المتوسط؛ «زر» و«نص هنا» يخفيان قرارات كتابة تجربة (UX Writing) حاسمة. زر «تأكيد الحجز» غير «موافق»؛ رسالة خطأ مصممة الآن أرخص من ارتجالها في الكود. طول النص العربي والإنجليزي يختلف؛ اختبر بأطول صياغة واقعية.",
            "علّق على كل عنصر تفاعلي: وجهته، قاعدته، حالته عند الفشل، وبياناته. تعليق «يتحقق من الرقم ويعرض خطأ فوريًا بصيغة مثال» قابل للبناء والاختبار؛ «تجربة سلسة» أمنية. الإطار الموثق عقد بين تصميم وتطوير واختبار.",
          ],
          en: [
            "Write real headings, buttons, and messages in mid-fidelity frames; 'Button' and 'Text here' hide crucial UX-writing decisions. 'Confirm booking' differs from 'OK'; an error message designed now is cheaper than improvised in code. Arabic and English text lengths differ; test with the longest realistic wording.",
            "Annotate every interactive element: destination, rule, failure state, data source. 'Validates number, shows inline error with format example' is buildable and testable; 'smooth experience' is a wish. A documented wireframe is a contract between design, development, and testing.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Annotations — booking form\n1. Phone: validate inline, example format shown,\n   error in words, other fields preserved.\n2. Confirm: disabled until valid; spinner on tap;\n   double-tap cannot double-book.\n3. Slot taken meanwhile: alternatives offered,\n   entered data kept.",
          explanation: {
            ar: "تعليقات سلوك قابلة للبناء والاختبار.",
            en: "Behavior annotations that are buildable and testable.",
          },
          expectedOutput: "1. Phone: validate inline, example format shown,",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نص حقيقي من أول إطار رقمي",
            en: "Tip: real text from the first digital frame",
          },
          body: {
            ar: "النص الوهمي يؤجل مشاكل الطول والوضوح لمرحلة أغلى.",
            en: "Dummy text postpones length and clarity problems to a pricier stage.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة إطار بأسئلة مهمة لا ذوق",
          en: "Reviewing a wireframe with task questions, not taste",
        },
        paragraphs: {
          ar: [
            "راجع كل إطار: ما مهمة هذه الشاشة بجملة؟ هل الإجراء الرئيسي واضح في ثلاث ثوانٍ؟ هل يعرف المستخدم أين هو وما التالي؟ ما حالات الفراغ والخطأ والتحميل؟ ما أطول محتوى واقعي وكيف يتصرف التخطيط معه؟ أسئلة مهمة تنتج قرارات؛ «يعجبني/لا يعجبني» تنتج جدالًا.",
            "اختبر إطارات متوسطة الدقة مع مستخدمين قبل التصميم البصري: مهام إيجاد وإتمام على نموذج قابل للنقر بسيط. اكتشاف هيكل مرتبك بالرمادي إصلاحه ساعة؛ بعد ألوان ومكونات وكود إصلاحه أسابيع ودفاع نفسي عن عمل منجز.",
          ],
          en: [
            "Review each frame: what is this screen's task in one sentence? Is the primary action clear in three seconds? Does the user know where they are and what is next? What are empty, error, loading states? What is the longest realistic content and how does layout behave? Task questions produce decisions; 'I like/dislike it' produces argument.",
            "Test mid-fidelity frames with users before visual design: find-and-complete tasks on a simple clickable model. Discovering confused structure in gray costs an hour to fix; after colors, components, and code it costs weeks plus psychological defense of finished work.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Wireframe review checklist\n[ ] Task in one sentence?\n[ ] Primary action clear in 3 seconds?\n[ ] Where am I / what next obvious?\n[ ] Empty, loading, error states drawn?\n[ ] Longest real content fits (AR + EN)?\n[ ] Annotations cover behavior and rules?",
          explanation: {
            ar: "قائمة مراجعة إطار بأسئلة مهمة ووضوح.",
            en: "A wireframe review checklist of task and clarity questions.",
          },
          expectedOutput: "[ ] Primary action clear in 3 seconds?",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: دقة عالية مبكرة تحبس الفكرة",
            en: "Warning: early high fidelity traps the idea",
          },
          body: {
            ar: "كل ساعة تلميع قبل تثبيت هيكل ترفع كلفة تغييره نفسيًا وماليًا.",
            en: "Every polishing hour before fixing structure raises its change cost psychologically and financially.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ألوان وصور في أول إطار",
          en: "Mistake: colors and images in the first frame",
        },
        body: {
          ar: "ينحرف النقاش للذوق ويُدافع عن هيكل لم يختبر. رمادي عمدًا حتى يثبت المحتوى.",
          en: "Debate drifts to taste and an untested structure gets defended. Deliberate gray until content is proven.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نص وهمي لوريم إيبسوم",
          en: "Mistake: lorem ipsum dummy text",
        },
        body: {
          ar: "يخفي طولًا ووضوحًا وقرارات كتابة تجربة ستفاجئك في التصميم النهائي.",
          en: "Hides length, clarity, and UX-writing decisions that ambush you in final design.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطار بلا تعليقات سلوك",
          en: "Mistake: a wireframe without behavior annotations",
        },
        body: {
          ar: "صورة صامتة يفسرها كل مطور بطريقته؛ وثق وجهات وقواعد وحالات فشل.",
          en: "A silent picture each developer interprets their way; document destinations, rules, failure states.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ستة بدائل ورقية",
          en: "Exercise: six paper alternatives",
        },
        prompt: {
          ar: "لشاشة رئيسية ارسم ستة تخطيطات ورقية مختلفة في 12 دقيقة، ثم اختر واحدًا وبرر اختياره بأولوية مهمة المستخدم.",
          en: "For a home screen, draw six different paper layouts in 12 minutes, then choose one and justify by user-task priority.",
        },
        requirements: {
          ar: [
            "ستة بدائل مختلفة فعلًا لا نسخ مزخرفة.",
            "تبرير الاختيار بمهمة لا ذوق.",
          ],
          en: [
            "Six genuinely different alternatives, not decorated copies.",
            "Choice justified by task, not taste.",
          ],
        },
        hint: {
          ar: "غيّر موضع الإجراء الرئيسي ونوع التنقل بين البدائل.",
          en: "Vary primary-action position and navigation type across alternatives.",
        },
        solution: {
          language: "text",
          code: "6 sketches: search-first / categories-first /\nmap-first / list-first / cards / minimal\nChosen: search-first — 80% arrive knowing\nthe doctor name (analytics), categories below.",
          explanation: {
            ar: "بدائل سريعة واختيار بدليل سلوك لا انطباع.",
            en: "Fast alternatives and a choice by behavior evidence, not impression.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إطار موثق بتعليقات",
          en: "Exercise: an annotated wireframe",
        },
        prompt: {
          ar: "حوّل تخطيطك المختار إلى إطار رقمي أو ورقي مفصل بنصوص حقيقية وخمسة تعليقات سلوك مرقمة وحالات فراغ وخطأ.",
          en: "Turn your chosen layout into a detailed digital or paper frame with real text, five numbered behavior annotations, and empty/error states.",
        },
        requirements: {
          ar: [
            "نصوص حقيقية عربية وإنجليزية للعناصر الأساسية.",
            "خمسة تعليقات: وجهة وقاعدة وفشل.",
          ],
          en: [
            "Real Arabic and English text for core elements.",
            "Five annotations: destination, rule, failure.",
          ],
        },
        hint: {
          ar: "اكتب تعليقًا لكل عنصر قابل للنقر.",
          en: "Write an annotation for every tappable element.",
        },
        solution: {
          language: "text",
          code: "[Search doctors…] (1) suggestions as you type\n[Book] (2) disabled until slot chosen\n(3) No results: correction + nearby alternatives\n(4) Offline: cached list + banner\n(5) Empty favorites: explanation + browse CTA",
          explanation: {
            ar: "إطار عقد سلوك لا صورة صامتة.",
            en: "A wireframe as behavior contract, not silent picture.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الإطار السلكي هيكل رمادي يرتب محتوى وأولوية قبل الزخرفة.",
      "دقة منخفضة للاستكشاف ومتوسطة للاختبار وعالية للتسليم.",
      "ورق أولًا لبدائل سريعة، ونصوص حقيقية من أول رقمي.",
      "تعليقات سلوك مرقمة: وجهة وقاعدة وحالة فشل.",
      "راجع بأسئلة مهمة واختبر هيكلًا قبل ألوان.",
    ],
    takeawaysEn: [
      "A wireframe is a gray structure ordering content and priority before decoration.",
      "Low fidelity explores, mid tests, high delivers.",
      "Paper first for fast alternatives; real text from first digital.",
      "Numbered behavior annotations: destination, rule, failure state.",
      "Review with task questions; test structure before colors.",
    ],
    glossary: [
      {
        term: "الإطار السلكي (Wireframe)",
        definition: {
          ar: "مخطط هيكلي لشاشة بكتل محتوى وعناصر بلا زخرفة.",
          en: "Structural screen diagram of content blocks without decoration.",
        },
      },
      {
        term: "الدقة (Fidelity)",
        definition: {
          ar: "درجة قرب النموذج من المنتج النهائي شكلًا وسلوكًا.",
          en: "How close a model is to the final product in form and behavior.",
        },
      },
      {
        term: "التعليق التوضيحي (Annotation)",
        definition: {
          ar: "شرح مرقم لسلوك عنصر وقواعده وحالاته.",
          en: "Numbered explanation of an element's behavior, rules, states.",
        },
      },
      {
        term: "التخطيط الأولي (Sketching)",
        definition: {
          ar: "رسم يدوي سريع لاستكشاف بدائل تخطيط.",
          en: "Fast hand drawing to explore layout alternatives.",
        },
      },
      {
        term: "الهاتف أولًا (Mobile-First)",
        definition: {
          ar: "بدء التصميم بمساحة الهاتف الضيقة ثم التوسع.",
          en: "Starting design with tight phone space, then expanding.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Annotations — booking form\n1. Phone: validate inline, example format shown,\n   error in words, other fields preserved.\n2. Confirm: disabled until valid; spinner on tap;\n   double-tap cannot double-book.\n3. Slot taken meanwhile: alternatives offered,\n   entered data kept.",
    quiz: [
      {
        questionAr: "لماذا إطار سلكي رمادي بلا ألوان وصور؟",
        questionEn: "Why a gray wireframe without colors and images?",
        optionsAr: [
          "لأن الألوان ممنوعة في التصميم",
          "لتوفير حبر الطباعة فقط",
          "لإبقاء النقاش عن المحتوى والهيكل لا الذوق البصري",
          "لإخفاء التصميم عن الفريق",
        ],
        optionsEn: [
          "Because colors are banned in design",
          "Only to save printer ink",
          "To keep debate on content and structure, not visual taste",
          "To hide design from the team",
        ],
        answer: 2,
        explanationAr: "غياب الزخرفة مقصود لتركيز القرار الهيكلي.",
        explanationEn:
          "Absent decoration is intentional to focus structural decisions.",
      },
      {
        questionAr: "فريق يصقل ألوان شاشة لم يختبر هيكلها. الخطر؟",
        questionEn:
          "A team polishes colors of a screen whose structure is untested. The danger?",
        optionsAr: [
          "الألوان ستختفي",
          "المستخدمون يكرهون الألوان",
          "لا خطر",
          "دقة عالية مبكرة ترفع كلفة تغيير هيكل قد يكون خاطئًا",
        ],
        optionsEn: [
          "Colors will disappear",
          "Users hate colors",
          "No danger",
          "Early high fidelity raises the cost of changing a possibly wrong structure",
        ],
        answer: 3,
        explanationAr: "ثبّت هيكلًا مختبرًا قبل تلميع بصري.",
        explanationEn: "Prove structure before visual polishing.",
      },
      {
        questionAr:
          "إطار جميل بلا تعليقات سلوك يسلّم للتطوير. النتيجة المعتادة؟",
        questionEn:
          "A beautiful wireframe without behavior annotations is handed to development. Usual result?",
        optionsAr: [
          "كل مطور يفسر الوجهات والقواعد والفشل بطريقته",
          "بناء أسرع بلا أسئلة",
          "اختبار أسهل",
          "لا فرق",
        ],
        optionsEn: [
          "Each developer interprets destinations, rules, and failure their way",
          "Faster build with no questions",
          "Easier testing",
          "No difference",
        ],
        answer: 0,
        explanationAr: "التعليقات عقد سلوك؛ غيابها ارتجال موزع.",
        explanationEn:
          "Annotations are the behavior contract; their absence is distributed improvisation.",
      },
      {
        questionAr: "نص «لوريم إيبسوم» في إطار متوسط الدقة يخفي؟",
        questionEn: "Lorem ipsum in a mid-fidelity frame hides?",
        optionsAr: [
          "ألوان الشاشة",
          "طول النص الحقيقي ووضوحه وقرارات كتابة التجربة",
          "عدد الشاشات",
          "اسم المنتج",
        ],
        optionsEn: [
          "Screen colors",
          "Real text length, clarity, and UX-writing decisions",
          "Number of screens",
          "Product name",
        ],
        answer: 1,
        explanationAr: "نص حقيقي مبكر يكشف مشاكل تخطيط بكلفة رخيصة.",
        explanationEn: "Early real text reveals layout problems cheaply.",
      },
    ],
  },
];
