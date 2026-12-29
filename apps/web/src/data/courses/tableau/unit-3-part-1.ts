import type { CourseLesson } from "@/data/course-types";

export const tableauUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "tableau-dashboard-design-layout-devices",
    titleAr:
      "تصميم لوحات المؤشرات (Dashboard Design): تخطيط وحاويات وتسلسل بصري وأجهزة",
    titleEn:
      "Dashboard design: layout, containers, visual hierarchy, and devices",
    summaryAr:
      "تصمم لوحة مؤشرات تنفيذية بسؤال واحد وتسلسل قراءة واضح: مؤشرات علوية، رسوم داعمة، فلاتر مفهومة، حاويات أفقية وعمودية، وتخطيطات أجهزة للجوال والحاسوب بلا ازدحام يخفي القرار.",
    summaryEn:
      "Design an executive dashboard with one question and clear reading order: top KPIs, supporting charts, understandable filters, horizontal and vertical containers, and device layouts for phone and desktop without decision-hiding clutter.",
    duration: "85 دقيقة",
    source: "https://help.tableau.com/current/pro/desktop/en-us/dashboards.htm",
    prerequisitesAr: [
      "متطلب سابق: وحدتا الأساسيات والحسابات — رسوم وفلاتر وحسابات وLOD ومعاملات ومجموعات.",
      "هدف الوحدة تحويل تحليل صحيح إلى لوحة قرار منشورة بأمان.",
    ],
    prerequisitesEn: [
      "Prerequisite: foundations and calculations units—charts, filters, calculations, LOD, parameters, sets.",
      "Unit goal: turn correct analysis into a safely published decision dashboard.",
    ],
    objectivesAr: [
      "صياغة سؤال لوحة وجمهورها وقرارها قبل أي رسم.",
      "بناء تخطيط بحاويات أفقية وعمودية وعائمة بوعي.",
      "ترتيب تسلسل بصري: مؤشرات ثم اتجاه ثم تفصيل.",
      "إنشاء تخطيطات أجهزة جوال وحاسوب واختبارها.",
      "تقليل ازدحام: رسوم أقل، مساحة بيضاء، ألوان بمعنى.",
    ],
    objectivesEn: [
      "Phrase dashboard question, audience, and decision before any chart.",
      "Build layout with horizontal, vertical, and floating containers knowingly.",
      "Order visual hierarchy: KPIs, then trend, then detail.",
      "Create and test phone and desktop device layouts.",
      "Reduce clutter: fewer charts, whitespace, meaningful color.",
    ],
    explanationAr: [
      "اللوحة (Dashboard) صفحة رسوم وفلاتر تجيب سؤال قرار لجمهور محدد في نظرة واحدة: مدير مبيعات صباحًا يريد هل نحن على الهدف وأين الخطر وما الإجراء. لوحة تحاول إجابة كل أسئلة الشركة لا تجيب أيًا؛ ابدأ بجملة قرار واحدة وارفض رسومًا لا تخدمها مهما جمُلت.",
      "التسلسل البصري يقرأ كعنوان صحيفة: مؤشرات KPI علوية بأرقام كبيرة ومقارنة بهدف وفترة سابقة، ثم رسم اتجاه رئيسي، ثم تفصيل مناطق أو منتجات، وفلاتر جانبية أو علوية مفهومة. الحاويات (Containers) الأفقية والعمودية ترتب العناصر بثبات عبر الشاشات، والعناصر العائمة (Floating) للمسات دقيقة بحذر لأنها تنكسر مع أحجام مختلفة.",
      "تخطيطات الأجهزة (Device Layouts) نسخ مهيأة للجوال والحاسوب اللوحي والحاسوب: جوال يعني مؤشرات مكدسة ورسومًا أقل وأهداف لمس أكبر. اختبر على حجم حقيقي؛ لوحة حاسوب مصغرة على جوال نصها غير مقروء فشل تصميم لا فشل مستخدم.",
    ],
    explanationEn: [
      "A dashboard is a page of charts and filters answering a decision question for a defined audience at a glance: a sales manager in the morning wants are we on target, where is risk, what action. A dashboard answering every company question answers none; start with one decision sentence and reject charts not serving it however pretty.",
      "Visual hierarchy reads like a newspaper headline: top KPI numbers large with target and prior-period comparison, then main trend chart, then region or product detail, with understandable side or top filters. Horizontal and vertical containers arrange elements stably across screens; floating elements suit precise touches carefully because they break at different sizes.",
      "Device layouts are versions tailored for phone, tablet, and desktop: phone means stacked KPIs, fewer charts, larger touch targets. Test at real size; a shrunken desktop dashboard on a phone with unreadable text is design failure, not user failure.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — لوحة مبيعات من ثلاث طبقات",
          en: "Start here: easy example first—a three-layer sales dashboard",
        },
        paragraphs: {
          ar: [
            "(1) سؤال اللوحة: هل مبيعات 2026 على الهدف وأي منطقة تحتاج تدخلًا؟ جمهورها مدير مبيعات.",
            "(2) طبقة علوية KPI: مبيعات 460 ألفًا حتى أبريل مقابل هدف 500 أي 92%، ونمو سنوي +12%.",
            "(3) طبقة وسطى: خط اتجاه شهري 100/120/90/150 مع خط هدف شهري مرجعي.",
            "(4) طبقة سفلى: أعمدة مناطق 120/90/60/30 مرتبة، وفلتر منطقة وشهر ظاهر بعناوين واضحة.",
            "(5) أنشئ Dashboard واسحب الأوراق في حاويات عمودية، ثم Device Layout للجوال بمؤشرات مكدسة ورسمين فقط واختبر القراءة.",
          ],
          en: [
            "(1) Dashboard question: are 2026 sales on target and which region needs intervention? Audience: sales manager.",
            "(2) Top KPI layer: sales 460k to April vs target 500 = 92%, yearly growth +12%.",
            "(3) Middle layer: monthly trend line 100/120/90/150 with monthly target reference line.",
            "(4) Bottom layer: sorted region bars 120/90/60/30, region and month filters shown with clear titles.",
            "(5) Create Dashboard, drag sheets into vertical containers, then a phone device layout with stacked KPIs and two charts only; test readability.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "KPI: Sales 460 / Target 500 = 92% | Growth +12%\nTrend: 100 -> 120 -> 90 -> 150\nRegions: 120 | 90 | 60 | 30",
          explanation: {
            ar: "سؤال واحد وثلاث طبقات قراءة من الإجمالي إلى التفصيل.",
            en: "One question, three reading layers from total to detail.",
          },
          expectedOutput:
            "لوحة ثلاث طبقات: مؤشر 92% من الهدف، اتجاه شهري، مناطق مرتبة",
        },
      },
      {
        title: {
          ar: "ازدحام وألوان ومساحة بيضاء",
          en: "Clutter, color, and whitespace",
        },
        paragraphs: {
          ar: [
            "كل رسم إضافي يفرض كلفة انتباه. قاعدة عملية: لوحة تنفيذية 4 إلى 6 عناصر بصرية رئيسية، وكل عنصر بعنوان نتيجة ووحدة وفترة. مساحة بيضاء حول المؤشرات ليست فراغًا ضائعًا بل إطار يبرز المهم، وحدود خفيفة تفصل دون شبكة سجن بصرية.",
            "لوحة ألوان مقيدة: لون أساسي للبيانات، لون تنبيه للخطر أو فوق الهدف، رمادي للسياق. أحمر وأخضر وحدهما يعاقبان عمى ألوان شائعًا؛ أضف أيقونة أو نص حالة أو موضعًا. اختبر اللوحة بطباعة رمادية: إن اختفت الرسالة فالألوان كانت تحملها وحدها.",
          ],
          en: [
            "Every added chart taxes attention. Practical rule: executive dashboard 4 to 6 main visual elements, each with result title, unit, and period. Whitespace around KPIs is not wasted emptiness but a frame highlighting importance; light borders separate without a visual prison grid.",
            "Restricted palette: one primary data color, one alert color for risk or above-target, gray for context. Red and green alone punish common color blindness; add icon, status text, or position. Test the dashboard in grayscale print: if the message vanishes, color was carrying it alone.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Executive dashboard: 4-6 main visuals, each result title + unit + period\nTest: grayscale print still readable? Phone layout readable at arm's length?",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput: "4-6 عناصر رئيسية؛ اختبار رمادي وجوال قبل النشر",
        },
        table: {
          title: {
            ar: "جدول قرار: تخطيط لوحة بحسب الجمهور",
            en: "Decision table: dashboard layout by audience",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مدير تنفيذي نظرة صباحية",
                "مؤشرات واتجاه وخطر واحد",
                "قرار سريع بلا تفصيل غارق",
              ],
              cellsEn: [
                "Executive morning glance",
                "KPIs, trend, one risk",
                "Fast decision without drowning detail",
              ],
            },
            {
              cellsAr: [
                "محلل يستكشف أسبابًا",
                "فلاتر غنية وتفصيل وتفاعل",
                "أسئلة متابعة داخل اللوحة",
              ],
              cellsEn: [
                "Analyst exploring causes",
                "Rich filters, detail, interaction",
                "Follow-up questions inside dashboard",
              ],
            },
            {
              cellsAr: [
                "جوال ميداني",
                "مؤشرات مكدسة ورسمان ولمس كبير",
                "قراءة بيد واحدة وشاشة صغيرة",
              ],
              cellsEn: [
                "Field phone",
                "Stacked KPIs, two charts, big touch",
                "One-hand reading, small screen",
              ],
            },
            {
              cellsAr: [
                "عرض مجلس شهري",
                "قصة ثابتة بعناوين نتائج",
                "سرد موجه لا استكشاف حر",
              ],
              cellsEn: [
                "Monthly board presentation",
                "Fixed story with result titles",
                "Guided narrative, not free exploration",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوحة تجيب كل شيء",
          en: "Mistake: dashboard answering everything",
        },
        body: {
          ar: "ازدحام يخفي القرار؛ سؤال واحد وجمهور واحد لكل لوحة.",
          en: "Clutter hides decision; one question and audience per dashboard.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: KPI بلا مقارنة",
          en: "Mistake: KPI without comparison",
        },
        body: {
          ar: "رقم 460 وحده لا يعني نجاحًا؛ قارن بهدف وفترة سابقة دائمًا.",
          en: "460 alone means no success; always compare with target and prior period.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصغير حاسوب للجوال",
          en: "Mistake: shrinking desktop to phone",
        },
        body: {
          ar: "نص غير مقروء ولمس مستحيل؛ تخطيط جهاز مخصص واختبار حقيقي.",
          en: "Unreadable text, impossible touch; dedicated device layout and real test.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: هيكل لوحة",
          en: "Exercise: dashboard skeleton",
        },
        prompt: {
          ar: "صمم هيكل لوحة احتفاظ عملاء لمدير تسويق: سؤال و3 مؤشرات ورسمان وفلتران.",
          en: "Design a customer-retention dashboard skeleton for a marketing manager: question, 3 KPIs, 2 charts, 2 filters.",
        },
        requirements: {
          ar: ["سؤال قرار واحد واضح.", "مؤشرات بمقارنة هدف أو فترة."],
          en: [
            "One clear decision question.",
            "KPIs with target or period comparison.",
          ],
        },
        hint: {
          ar: "ابدأ بالقرار لا بالرسوم.",
          en: "Start with decision, not charts.",
        },
        solution: {
          language: "text",
          code: "السؤال: هل الاحتفاظ يتحسن وأي شريحة تتسرب؟\nKPI: احتفاظ 82% (هدف 85%)، عملاء مهددون 340، إيراد مهدد 120 ألفًا\nرسوم: اتجاه احتفاظ شهري، أعمدة شرائح\nفلاتر: شريحة، فترة",
          explanation: {
            ar: "هيكل قراري قبل أي تنفيذ.",
            en: "Decision skeleton before any building.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نسبة هدف",
          en: "Exercise: target percent",
        },
        prompt: {
          ar: "مبيعات 460 وهدف 500 وفترة سابقة 410. احسب نسبة الهدف والنمو واكتب KPI.",
          en: "Sales 460, target 500, prior period 410. Compute target percent and growth, write the KPI.",
        },
        requirements: {
          ar: ["92% من الهدف.", "نمو نحو 12.2%."],
          en: ["92% of target.", "Growth about 12.2%."],
        },
        hint: {
          ar: "460 على 500، و50 على 410.",
          en: "460 over 500; 50 over 410.",
        },
        solution: {
          language: "text",
          code: "Target: 460/500 = 92%\nGrowth: (460-410)/410 = 12.2%\nKPI: مبيعات 460 ألفًا، 92% من الهدف، +12.2% سنويًا",
          explanation: {
            ar: "مؤشر بمقارنتين يقرأ في ثانية.",
            en: "KPI with two comparisons, read in a second.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لوحة بسؤال قرار وجمهور واحد لا كل الشركة.",
      "تسلسل: مؤشرات مقارنة ثم اتجاه ثم تفصيل.",
      "حاويات لثبات التخطيط وعائمة بحذر.",
      "تخطيط جوال مخصص يختبر على حجم حقيقي.",
      "ألوان مقيدة بمعنى ومساحة بيضاء تبرز المهم.",
    ],
    takeawaysEn: [
      "Dashboard with one decision question and audience, not whole company.",
      "Hierarchy: compared KPIs, then trend, then detail.",
      "Containers for stable layout; floating carefully.",
      "Dedicated phone layout tested at real size.",
      "Restricted meaningful color; whitespace highlights importance.",
    ],
    glossary: [
      {
        term: "Dashboard",
        termAr: "لوحة مؤشرات",
        definition: {
          ar: "لوحة مؤشرات: رسوم وفلاتر لقرار واحد.",
          en: "Charts and filters for one decision.",
        },
      },
      {
        term: "KPI",
        termAr: "KPI",
        definition: {
          ar: "مؤشر أداء رئيسي بمقارنة هدف وفترة.",
          en: "Key performance indicator with comparisons.",
        },
      },
      {
        term: "Container",
        termAr: "Container",
        definition: {
          ar: "حاوية تخطيط أفقية أو عمودية ثابتة.",
          en: "Stable horizontal/vertical layout container.",
        },
      },
      {
        term: "Device Layout",
        termAr: "Device Layout",
        definition: {
          ar: "تخطيط مهيأ لجهاز كالجوال.",
          en: "Layout tailored to a device like phone.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "KPI: Sales 460 / Target 500 = 92% | Growth +12%\nTrend: 100 -> 120 -> 90 -> 150\nRegions: 120 | 90 | 60 | 30",
    quiz: [
      {
        questionAr: "KPI مبيعات 460 بلا هدف أو فترة سابقة. نقصه؟",
        questionEn: "Sales KPI 460 with no target or prior period. Its flaw?",
        optionsAr: [
          "الرقم صغير",
          "يحتاج لونًا أزهى",
          "رقم بلا مقارنة لا يخبر بنجاح أو خطر",
          "يحتاج رسومًا أكثر حوله",
        ],
        optionsEn: [
          "Number too small",
          "Needs brighter color",
          "Number without comparison signals no success or risk",
          "Needs more charts around it",
        ],
        answer: 2,
        explanationAr: "المقارنة بهدف وفترة تحول الرقم إلى حكم قراري.",
        explanationEn:
          "Target and period comparison turn number into decision judgment.",
      },
      {
        questionAr: "لوحة تنفيذية فيها 18 رسمًا صغيرًا. الإصلاح الأول؟",
        questionEn: "Executive dashboard with 18 small charts. First fix?",
        optionsAr: [
          "تصغير الخط أكثر",
          "ألوان أكثر للتمييز",
          "إخفاء العناوين",
          "سؤال واحد و4-6 عناصر رئيسية وحذف الباقي لصفحات تفصيل",
        ],
        optionsEn: [
          "Shrink font more",
          "More colors to distinguish",
          "Hide titles",
          "One question, 4-6 main elements, move rest to detail pages",
        ],
        answer: 3,
        explanationAr: "الازدحام كلفة انتباه تخفي القرار الذي بنيت اللوحة له.",
        explanationEn:
          "Clutter taxes attention hiding the decision the dashboard exists for.",
      },
      {
        questionAr: "لوحة جوال نصها غير مقروء لأنها حاسوب مصغر. الحل؟",
        questionEn: "Phone dashboard unreadable as shrunken desktop. Solution?",
        optionsAr: [
          "تخطيط جهاز جوال بمؤشرات مكدسة ورسوم أقل",
          "تكبير الشاشة إجباريًا",
          "حذف المؤشرات",
          "نشرها PDF فقط",
        ],
        optionsEn: [
          "Phone device layout, stacked KPIs, fewer charts",
          "Force bigger screen",
          "Delete KPIs",
          "Publish PDF only",
        ],
        answer: 0,
        explanationAr:
          "الأجهزة المختلفة قراءات مختلفة تستحق تخطيطات مخصصة مختبرة.",
        explanationEn:
          "Different devices are different readings deserving tested tailored layouts.",
      },
      {
        questionAr: "مبيعات 460 هدف 500. نسبة الهدف؟",
        questionEn: "Sales 460, target 500. Target percent?",
        optionsAr: ["108%", "92%", "40%", "460%"],
        optionsEn: ["108%", "92%", "40%", "460%"],
        answer: 1,
        explanationAr: "460 على 500 تساوي 92%.",
        explanationEn: "460 over 500 equals 92%.",
      },
    ],
  },
  {
    slug: "tableau-dashboard-actions-interactivity",
    titleAr:
      "تفاعلات اللوحة (Dashboard Actions): فلتر وتمييز وروابط ومعاملات ومجموعات بالنقر",
    titleEn:
      "Dashboard actions: filter, highlight, URL, parameter, and set actions on click",
    summaryAr:
      "تحول لوحة ثابتة إلى أداة استكشاف بأفعال نقر: فلتر يربط رسومًا، تمييز يبرز علاقات، رابط لصفحة أو نظام، وفعل معامل ومجموعة يغيران تحليلًا كاملًا بنقرة علامة واحدة.",
    summaryEn:
      "Turn a static dashboard into an exploration tool with click actions: filter linking charts, highlight revealing relations, URL to page or system, and parameter and set actions changing whole analysis with one mark click.",
    duration: "90 دقيقة",
    source: "https://help.tableau.com/current/pro/desktop/en-us/actions.htm",
    prerequisitesAr: [
      "متطلب سابق: وحدتا الأساسيات والحسابات — رسوم وفلاتر وحسابات وLOD ومعاملات ومجموعات.",
      "هدف الوحدة تحويل تحليل صحيح إلى لوحة قرار منشورة بأمان.",
    ],
    prerequisitesEn: [
      "Prerequisite: foundations and calculations units—charts, filters, calculations, LOD, parameters, sets.",
      "Unit goal: turn correct analysis into a safely published decision dashboard.",
    ],
    objectivesAr: [
      "إنشاء Filter Action من رسم مصدر إلى رسوم هدف.",
      "إنشاء Highlight Action لإبراز فئة عبر رسوم مرتبطة.",
      "إضافة URL Action لصفحة منتج أو نظام خارجي بمعاملات.",
      "استخدام Parameter Action وSet Action بتفاعل متقدم.",
      "ضبط تشغيل الفعل: نقر أو تمرير أو تحديد ومسح التحديد.",
    ],
    objectivesEn: [
      "Create a filter action from source chart to target charts.",
      "Create a highlight action emphasizing a category across linked charts.",
      "Add a URL action to product page or external system with parameters.",
      "Use parameter and set actions for advanced interaction.",
      "Configure action run: select, hover, menu, and clearing selection.",
    ],
    explanationAr: [
      "فعل اللوحة (Dashboard Action) ربط سببي بين رسوم: انقر منطقة في خريطة فتتفلتر أعمدة منتجاتها واتجاهها، مرّر فوق فئة فتتميز في كل رسم، انقر عميلًا فيفتح صفحته في نظام إدارة علاقات. التفاعل الجيد يجيب سؤال المتابعة التالي دون مغادرة اللوحة أو إعادة فلترة يدوية.",
      "أنواع الأفعال: Filter يزيل غير المختار من أهدافه، Highlight يبرز المختار ويخفت الباقي مبقيًا السياق، URL يفتح رابطًا بقيم علامة منقورة، Parameter يغيّر قيمة معامل بنقرة (عتبة من علامة)، Set يغيّر عضوية مجموعة بتحديد علامات (شريحة مختارة تفاعليًا). اختر بحسب نية المستخدم: حصر أم إبراز أم انتقال أم إعادة حساب.",
      "اضبط مصدر الفعل وأهدافه وحقوله وتشغيله: نقر (Select) مقصود، تمرير (Hover) سريع قد يزعج، قائمة (Menu) لروابط خارجية. وعرّف سلوك مسح التحديد: إظهار الكل أم إبقاء فارغ، حتى لا تختفي لوحة عند نقرة خاطئة في مساحة فارغة.",
    ],
    explanationEn: [
      "A dashboard action is a causal link between charts: click a region on a map and its product bars and trend filter; hover a category and it highlights everywhere; click a customer and their CRM page opens. Good interaction answers the next follow-up question without leaving the dashboard or manual refiltering.",
      "Action types: filter removes non-selected from targets; highlight emphasizes selected and fades rest keeping context; URL opens a link with clicked mark values; parameter changes a parameter value by click (threshold from a mark); set changes set membership by selecting marks (interactive chosen segment). Choose by user intent: restrict, emphasize, navigate, or recompute.",
      "Configure action source, targets, fields, and run behavior: select is deliberate, hover is fast but may annoy, menu suits external links. Define clearing-selection behavior: show all or keep empty, so a stray click on blank space does not empty the dashboard.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — نقرة منطقة تفلتر منتجاتها",
          en: "Start here: easy example first—clicking a region filters its products",
        },
        paragraphs: {
          ar: [
            "(1) لوحة فيها أعمدة مناطق 120/90/60/30 وأعمدة منتجات وخط اتجاه شهري.",
            "(2) من Dashboard ثم Actions اختر Add Action ثم Filter وسمّه RegionFilter.",
            "(3) المصدر ورقة المناطق، الأهداف المنتجات والاتجاه، التشغيل Select، الحقل Region.",
            "(4) انقر عمود Cairo؛ تتفلتر المنتجات والاتجاه لقاهرة فقط، وانقر مساحة فارغة مع إظهار الكل عند المسح فتعود اللوحة كاملة.",
            "(5) أضف Highlight على تمرير فوق منتج فيتميز في الاتجاه دون حذف سياق بقية المنتجات.",
          ],
          en: [
            "(1) Dashboard with region bars 120/90/60/30, product bars, and monthly trend line.",
            "(2) From Dashboard then Actions choose Add Action then Filter, name it RegionFilter.",
            "(3) Source is regions sheet, targets products and trend, run on Select, field Region.",
            "(4) Click Cairo bar; products and trend filter to Cairo only; click blank space with show-all on clear and dashboard restores.",
            "(5) Add highlight on hover over a product; it emphasizes in trend without deleting other products' context.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Action: Filter | Source: Regions | Targets: Products, Trend\nRun on: Select | Field: Region | Clear: Show all values\nClick Cairo -> products & trend show Cairo only",
          explanation: {
            ar: "فعل فلتر واحد يربط ثلاثة رسوم بسؤال متابعة فوري.",
            en: "One filter action linking three charts to an instant follow-up question.",
          },
          expectedOutput:
            "نقرة Cairo تفلتر منتجاتها واتجاهها؛ مسح التحديد يعيد الكل",
        },
      },
      {
        title: {
          ar: "روابط ومعاملات ومجموعات تفاعلية",
          en: "URL, parameter, and set interactive actions",
        },
        paragraphs: {
          ar: [
            "URL Action يبني رابطًا بقيم العلامة: https://crm.example.com/customer/<CustomerID> فينقر مدير عميلًا مهددًا فيصل ملفه مباشرة. انتبه أمنيًا: لا تمرر أسرارًا أو بيانات حساسة في رابط، وتحقق أن الوجهة نظام شرعي وأن صلاحيات المستخدم هناك تحكم الوصول لا الرابط وحده.",
            "Parameter Action يجعل نقرة علامة عتبة جديدة لتلوين ما فوقها، وSet Action يجعل تحديد علامات بالفرشاة شريحة تحليل فورية تقارن ببقية السوق. قوة متقدمة تحتاج تسمية وشرحًا صغيرًا على اللوحة: «انقر منطقة للتصفية، اسحب لتحديد شريحة» حتى يكتشف المستخدم التفاعل بدل تخمينه.",
          ],
          en: [
            "A URL action builds a link with mark values: https://crm.example.com/customer/<CustomerID>, so a manager clicks an at-risk customer straight to their file. Security care: never pass secrets or sensitive data in a URL, and ensure destination is a legitimate system where user permissions govern access, not the link alone.",
            "A parameter action makes a mark click a new threshold coloring above it; a set action makes brush-selected marks an instant analysis segment compared with the market. Advanced power needs labeling and a small dashboard hint: 'click a region to filter, drag to select a segment' so users discover interaction instead of guessing.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "URL: https://crm.example.com/customer/<CustomerID>  (no secrets in URL)\nHint on dashboard: Click a region to filter | Drag to select a segment",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput: "رابط عميل بقيم علامة بلا أسرار؛ تلميح تفاعل ظاهر",
        },
        table: {
          title: {
            ar: "جدول قرار: أي فعل لوحة؟",
            en: "Decision table: which dashboard action?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حصر رسوم أخرى بمختار",
                "Filter Action بنقر",
                "يزيل غير المختار من الأهداف",
              ],
              cellsEn: [
                "Restrict other charts to selection",
                "Filter action on select",
                "Removes non-selected from targets",
              ],
            },
            {
              cellsAr: [
                "إبراز علاقة مع بقاء سياق",
                "Highlight Action بتمرير/نقر",
                "يخفت الباقي ولا يحذفه",
              ],
              cellsEn: [
                "Emphasize relation keeping context",
                "Highlight action on hover/select",
                "Fades rest, does not delete",
              ],
            },
            {
              cellsAr: [
                "انتقال لنظام أو صفحة تفصيل",
                "URL Action من قائمة",
                "رابط بقيم علامة بلا أسرار",
              ],
              cellsEn: [
                "Navigate to system or detail page",
                "URL action from menu",
                "Link with mark values, no secrets",
              ],
            },
            {
              cellsAr: [
                "إعادة حساب بعتبة أو شريحة مختارة",
                "Parameter / Set Action",
                "نقرة تغير تحليلًا كاملًا",
              ],
              cellsEn: [
                "Recompute by threshold or chosen segment",
                "Parameter / set action",
                "One click changes whole analysis",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مسح تحديد يفرغ اللوحة",
          en: "Mistake: clearing selection empties dashboard",
        },
        body: {
          ar: "نقرة فارغة تخفي كل شيء؛ اضبط إظهار الكل عند المسح افتراضيًا.",
          en: "Blank click hides everything; set show-all on clear by default.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار في رابط URL Action",
          en: "Mistake: secrets in URL action link",
        },
        body: {
          ar: "الروابط تُسجل وتشارك؛ مرر معرفًا فقط ودع صلاحيات الوجهة تحكم.",
          en: "URLs get logged and shared; pass ID only, destination permissions govern.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفاعل خفي بلا تلميح",
          en: "Mistake: hidden interaction without hint",
        },
        body: {
          ar: "مستخدم لا يكتشف النقر والفرشاة؛ اكتب تلميحًا صغيرًا على اللوحة.",
          en: "Users won't discover click/brush; write a small dashboard hint.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فعل فلتر",
          en: "Exercise: filter action",
        },
        prompt: {
          ar: "صمم فعلًا: نقر فرع في خريطة يفلتر مبيعات منتجاته واتجاهه. اذكر مصدرًا وأهدافًا وتشغيلًا ومسحًا.",
          en: "Design an action: clicking a branch on map filters its product sales and trend. State source, targets, run, clear.",
        },
        requirements: {
          ar: [
            "مصدر خريطة فروع وهدفان منتجات واتجاه.",
            "تشغيل Select ومسح يظهر الكل.",
          ],
          en: [
            "Source branch map, targets products and trend.",
            "Run Select, clear shows all.",
          ],
        },
        hint: {
          ar: "حقل الربط Branch.",
          en: "Linking field Branch.",
        },
        solution: {
          language: "text",
          code: "Filter Action: Source=BranchMap, Targets=Products+Trend\nField=Branch, Run=Select, Clear=Show all",
          explanation: {
            ar: "فعل كامل الإعداد بسلوك مسح آمن.",
            en: "Fully configured action with safe clear behavior.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تمييز مقابل فلتر",
          en: "Exercise: highlight vs filter",
        },
        prompt: {
          ar: "مدير يريد رؤية منتج واحد داخل سياق بقية المنتجات عبر رسوم. اختر فعلًا وعلل.",
          en: "Manager wants one product seen within context of other products across charts. Choose action and justify.",
        },
        requirements: {
          ar: ["Highlight لا Filter.", "السياق يبقى خافتًا لا محذوفًا."],
          en: ["Highlight, not filter.", "Context stays faded, not deleted."],
        },
        hint: {
          ar: "إبراز لا حصر.",
          en: "Emphasize, not restrict.",
        },
        solution: {
          language: "text",
          code: "Highlight Action على Product بتمرير أو نقر\nالمختار بارز والباقي خافت ظاهر للمقارنة",
          explanation: {
            ar: "علاقة ظاهرة بسياق سوق كامل.",
            en: "Relation visible with full market context.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فعل اللوحة يربط رسومًا بسؤال متابعة فوري.",
      "فلتر يحصر وتمييز يبرز بسياق ورابط ينقل.",
      "معامل ومجموعة بنقرة يعيدان حساب تحليل كامل.",
      "مسح تحديد آمن وتلميح تفاعل ظاهر واجبان.",
      "لا أسرار في روابط؛ صلاحيات الوجهة تحكم.",
    ],
    takeawaysEn: [
      "Dashboard actions link charts to instant follow-up questions.",
      "Filter restricts, highlight emphasizes with context, URL navigates.",
      "Parameter/set by click recompute whole analysis.",
      "Safe clear behavior and visible interaction hint are mandatory.",
      "No secrets in URLs; destination permissions govern.",
    ],
    glossary: [
      {
        term: "Dashboard Action",
        termAr: "Dashboard Action",
        definition: {
          ar: "فعل لوحة يربط رسومًا بتفاعل مستخدم.",
          en: "Linking charts by user interaction.",
        },
      },
      {
        term: "Filter Action",
        termAr: "Filter Action",
        definition: {
          ar: "فعل فلتر يحصر أهدافًا بمختار.",
          en: "Restricting targets to selection.",
        },
      },
      {
        term: "Highlight Action",
        termAr: "Highlight Action",
        definition: {
          ar: "فعل تمييز يبرز ويخفت الباقي.",
          en: "Emphasizing selected, fading rest.",
        },
      },
      {
        term: "Set Action",
        termAr: "Set Action",
        definition: {
          ar: "فعل مجموعة يغير عضوية بتحديد علامات.",
          en: "Changing set membership by mark selection.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Action: Filter | Source: Regions | Targets: Products, Trend\nRun on: Select | Field: Region | Clear: Show all values\nClick Cairo -> products & trend show Cairo only",
    quiz: [
      {
        questionAr: "تريد منتجًا بارزًا وبقية المنتجات خافتة ظاهرة. الفعل؟",
        questionEn:
          "You want one product emphasized, others faded visible. Action?",
        optionsAr: [
          "Filter Action",
          "URL Action",
          "حذف الباقي",
          "Highlight Action",
        ],
        optionsEn: [
          "Filter action",
          "URL action",
          "Delete the rest",
          "Highlight action",
        ],
        answer: 3,
        explanationAr: "التمييز يبرز بسياق؛ الفلتر يحذف السياق من العرض.",
        explanationEn:
          "Highlight emphasizes with context; filter removes context from view.",
      },
      {
        questionAr: "نقرة مساحة فارغة أفرغت لوحة مدير. إصلاح إعداد؟",
        questionEn:
          "Blank-space click emptied a manager's dashboard. Setting fix?",
        optionsAr: [
          "إظهار كل القيم عند مسح التحديد",
          "إلغاء كل الأفعال",
          "تكبير الرسوم",
          "تغيير الألوان",
        ],
        optionsEn: [
          "Show all values when clearing selection",
          "Remove all actions",
          "Enlarge charts",
          "Change colors",
        ],
        answer: 0,
        explanationAr: "سلوك مسح آمن يمنع لوحة فارغة بنقرة خاطئة.",
        explanationEn:
          "Safe clear behavior prevents empty dashboard by stray click.",
      },
      {
        questionAr: "رابط عميل يحمل كلمة مرور في URL Action. الحكم؟",
        questionEn: "Customer link carrying a password in URL action. Verdict?",
        optionsAr: [
          "مقبول إن الرابط قصير",
          "ممنوع؛ معرف فقط وصلاحيات وجهة تحكم",
          "مقبول داخليًا دائمًا",
          "أفضل من تسجيل دخول",
        ],
        optionsEn: [
          "Acceptable if link short",
          "Forbidden; ID only, destination permissions govern",
          "Always acceptable internally",
          "Better than login",
        ],
        answer: 1,
        explanationAr: "الروابط تُسجل وتُشارك؛ الأسرار لا تسافر فيها أبدًا.",
        explanationEn:
          "URLs are logged and shared; secrets never travel in them.",
      },
      {
        questionAr: "نقر منطقة فلتر منتجاتها واتجاهها. نوع الفعل وحقل الربط؟",
        questionEn:
          "Clicking a region filtered its products and trend. Action type and linking field?",
        optionsAr: [
          "Highlight بلا حقل",
          "URL بلا هدف",
          "Filter Action بحقل Region",
          "مجموعة ثابتة",
        ],
        optionsEn: [
          "Highlight with no field",
          "URL with no target",
          "Filter action on Region field",
          "Fixed set",
        ],
        answer: 2,
        explanationAr: "حصر أهداف بمختار هو فعل فلتر بحقل المنطقة المشترك.",
        explanationEn:
          "Restricting targets to selection is a filter action on shared Region.",
      },
    ],
  },
  {
    slug: "tableau-stories-data-narrative-annotations",
    titleAr:
      "القصص وسرد البيانات (Stories & Narrative): نقاط قصة وتعليقات وقرار مقنع بالأدلة",
    titleEn:
      "Stories and data narrative: story points, annotations, and evidence-based persuasive decisions",
    summaryAr:
      "تبني قصة Tableau بنقاط متسلسلة تقود مجلسًا من سياق إلى توتر إلى قرار، مع تعليقات توضيحية على علامات ونقاط، وعناوين نتائج، وحدود أخلاقية بين إقناع بالأدلة وتلاعب بالعرض.",
    summaryEn:
      "Build a Tableau story with sequenced points guiding a board from context to tension to decision, with mark and point annotations, result titles, and ethical limits between evidence persuasion and presentation manipulation.",
    duration: "75 دقيقة",
    source:
      "https://help.tableau.com/current/pro/desktop/en-us/story_create.htm",
    prerequisitesAr: [
      "متطلب سابق: وحدتا الأساسيات والحسابات — رسوم وفلاتر وحسابات وLOD ومعاملات ومجموعات.",
      "هدف الوحدة تحويل تحليل صحيح إلى لوحة قرار منشورة بأمان.",
    ],
    prerequisitesEn: [
      "Prerequisite: foundations and calculations units—charts, filters, calculations, LOD, parameters, sets.",
      "Unit goal: turn correct analysis into a safely published decision dashboard.",
    ],
    objectivesAr: [
      "بناء Story بنقاط قصة من لوحات وأوراق مرتبة سرديًا.",
      "كتابة بنية سياق ثم توتر ثم دليل ثم قرار وتوصية.",
      "إضافة تعليقات علامة ونقطة ومساحة بلا ازدحام.",
      "صياغة عناوين نتائج لكل نقطة قصة بجملة واحدة.",
      "تمييز إقناع مشروع من انتقاء وتلاعب مضلل.",
    ],
    objectivesEn: [
      "Build a story with story points from dashboards and sheets in narrative order.",
      "Write context, tension, evidence, decision, recommendation structure.",
      "Add mark, point, and area annotations without clutter.",
      "Phrase one-sentence result titles per story point.",
      "Distinguish legitimate persuasion from cherry-picking manipulation.",
    ],
    explanationAr: [
      "القصة (Story) في Tableau تسلسل نقاط (Story Points) كل نقطة لوحة أو ورقة بحالة فلاتر وتعليق محفوظة، تقود جمهورًا خطوة خطوة بدل تركه يستكشف وحده. لوحة الاستكشاف للتحليل، والقصة للعرض واتخاذ قرار: مجلس إدارة، عميل، فريق يحتاج إقناعًا بأدلة مرتبة.",
      "بنية سرد فعالة: سياق (أين كنا)، توتر (ما المشكلة أو الفرصة برقم)، دليل (أين يتركز ولماذا)، خيارات ومقايضات، قرار وتوصية بخطوة ومالك وموعد. كل نقطة عنوان نتيجة جملة واحدة وتعليق يوجه العين لعلامة حاسمة، لا فقرة تشرح كل شيء.",
      "أخلاقيات السرد: اختيار فترة يخفي هبوطًا، محور مقصوص يضخم نموًا، حذف شريحة خاسرة من عرض ربحية، كلها تلاعب ولو صحت الأرقام المفردة. قصة صادقة تعرض دليلًا مضادًا مهمًا وحدود بياناتها، فتكسب ثقة تدوم بعد الاجتماع.",
    ],
    explanationEn: [
      "A Tableau story is a sequence of story points, each a dashboard or sheet with saved filter state and caption, guiding an audience step by step instead of leaving them to explore alone. Exploration dashboards serve analysis; stories serve presentation and decision: board, client, team needing evidence-ordered persuasion.",
      "Effective narrative structure: context (where we were), tension (problem or opportunity in a number), evidence (where it concentrates and why), options and trade-offs, decision and recommendation with step, owner, and date. Each point has a one-sentence result title and annotation guiding eyes to a decisive mark, not a paragraph explaining everything.",
      "Narrative ethics: choosing a period hiding a dip, truncated axis exaggerating growth, deleting a losing segment from profitability presentation—all manipulation even if single numbers are true. An honest story shows important counter-evidence and data limits, earning trust lasting beyond the meeting.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قصة أربع نقاط لقرار منطقة",
          en: "Start here: easy example first—a four-point region decision story",
        },
        paragraphs: {
          ar: [
            "(1) نقطة سياق: مبيعات حتى أبريل 460 من هدف 500 أي 92%، عنوانها «قريبون من الهدف لكن الإيقاع يتباطأ».",
            "(2) نقطة توتر: اتجاه شهري هبط مارس إلى 90 ثم قفز أبريل 150، تعليق على مارس «هبوط يحتاج تفسيرًا لا احتفالًا بالقفزة».",
            "(3) نقطة دليل: مناطق 120/90/60/30، القاهرة والجيزة 70% والمنصورة 10% فقط، تعليق على المنصورة.",
            "(4) نقطة قرار: استثمار توزيع في المنصورة بمالك وموعد وهدف رفع حصتها من 10% إلى 15% خلال ربع.",
            "(5) أنشئ Story واسحب اللوحات نقاطًا مرتبة واكتب تعليقًا قصيرًا لكل نقطة، ثم اعرضها بترتيبها على زميل واختبر فهم القرار.",
          ],
          en: [
            "(1) Context point: sales to April 460 of target 500 = 92%, titled 'Near target but pace is slowing'.",
            "(2) Tension point: monthly trend dipped March to 90 then jumped April 150; annotate March 'dip needs explanation, not celebration of jump'.",
            "(3) Evidence point: regions 120/90/60/30, Cairo+Giza 70%, Mansoura only 10%; annotate Mansoura.",
            "(4) Decision point: distribution investment in Mansoura with owner, date, goal raising share from 10% to 15% within a quarter.",
            "(5) Create Story, drag dashboards as ordered points, write short caption each, present in order to a colleague and test decision understanding.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Story: Context 92% of target -> Tension March dip 90 -> Evidence Mansoura 10% -> Decision invest, share 10% to 15%",
          explanation: {
            ar: "تسلسل سردي يقود من رقم إجمالي إلى قرار محدد.",
            en: "Narrative sequence guiding from total number to specific decision.",
          },
          expectedOutput: "قصة 4 نقاط: سياق وتوتر ودليل وقرار بمالك وهدف",
        },
      },
      {
        title: {
          ar: "تعليقات وعناوين وحدود إقناع",
          en: "Annotations, titles, and persuasion limits",
        },
        paragraphs: {
          ar: [
            "تعليق علامة يلتصق بنقطة بيانات ويسافر معها عند الفلترة، وتعليق نقطة يثبت بموضع رسم، وتعليق مساحة يظلل فترة حدث كحملة تسويقية. اختر نوعًا يبقى صحيحًا عند تغير البيانات، ولا تكدس تعليقات تتنافس على العين؛ تعليق حاسم واحد لكل نقطة قصة غالبًا يكفي.",
            "عنوان نتيجة لكل نقطة يجعل القصة مقروءة من عناوينها وحدها: «المنصورة 10% رغم نمو السوق» أقوى من «المبيعات حسب المنطقة». إن لم تستطع كتابة عنوان نتيجة فنقطتك بلا رسالة بعد؛ احذفها أو أعد تحليلها قبل العرض.",
          ],
          en: [
            "A mark annotation attaches to a data point and travels with it under filtering; a point annotation fixes to chart position; an area annotation shades an event period like a marketing campaign. Choose the type staying correct when data changes, and do not stack competing annotations; one decisive annotation per story point usually suffices.",
            "A result title per point makes the story readable from titles alone: 'Mansoura 10% despite market growth' beats 'Sales by region'. If you cannot write a result title, your point has no message yet; delete it or re-analyze before presenting.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Weak title: Sales by region\nResult title: Mansoura only 10% of sales despite market growth",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput: "عنوان نتيجة يحمل رسالة النقطة وحدها",
        },
        table: {
          title: {
            ar: "جدول قرار: قصة أم لوحة استكشاف؟",
            en: "Decision table: story or exploration dashboard?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مجلس يقرر في اجتماع",
                "Story نقاط مرتبة بتعليقات",
                "سرد موجه لقرار ومالك وموعد",
              ],
              cellsEn: [
                "Board deciding in a meeting",
                "Ordered story points with captions",
                "Guided narrative to decision, owner, date",
              ],
            },
            {
              cellsAr: [
                "محلل يبحث عن أسباب",
                "لوحة تفاعلية بفلاتر وأفعال",
                "استكشاف حر بأسئلة متابعة",
              ],
              cellsEn: [
                "Analyst hunting causes",
                "Interactive dashboard with filters/actions",
                "Free exploration with follow-up questions",
              ],
            },
            {
              cellsAr: [
                "عميل يقتنع بمقترح",
                "قصة أدلة وخيارات ومقايضات",
                "إقناع صادق بدليل مضاد معروض",
              ],
              cellsEn: [
                "Client persuaded by proposal",
                "Evidence story with options/trade-offs",
                "Honest persuasion showing counter-evidence",
              ],
            },
            {
              cellsAr: [
                "متابعة تشغيل يومية",
                "لوحة KPI محدثة",
                "نظرة متكررة لا سرد لمرة",
              ],
              cellsEn: [
                "Daily operations monitoring",
                "Refreshed KPI dashboard",
                "Repeated glance, not one-time narrative",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: انتقاء فترة تخفي هبوطًا",
          en: "Mistake: cherry-picking period hiding a dip",
        },
        body: {
          ar: "أرقام صحيحة وسرد كاذب؛ اعرض سياقًا كاملًا ودليلًا مضادًا مهمًا.",
          en: "True numbers, false narrative; show full context and important counter-evidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعليقات مكدسة تتنافس",
          en: "Mistake: stacked competing annotations",
        },
        body: {
          ar: "تعليق حاسم واحد لكل نقطة يوجه العين؛ الباقي ضجيج.",
          en: "One decisive annotation per point guides eyes; rest is noise.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قصة بلا قرار ومالك",
          en: "Mistake: story without decision and owner",
        },
        body: {
          ar: "عرض ينتهي بإعجاب لا إجراء؛ اختم بتوصية ومالك وموعد وهدف مقاس.",
          en: "Presentation ends in admiration, not action; close with recommendation, owner, date, measured goal.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عناوين قصة",
          en: "Exercise: story titles",
        },
        prompt: {
          ar: "اكتب 4 عناوين نتائج لقصة احتفاظ: سياق وتوتر ودليل وقرار، كل عنوان جملة برقم.",
          en: "Write 4 result titles for a retention story: context, tension, evidence, decision, each one sentence with a number.",
        },
        requirements: {
          ar: ["كل عنوان نتيجة لا موضوع.", "قرار بمالك أو هدف مقاس."],
          en: [
            "Each title a result, not topic.",
            "Decision with owner or measured goal.",
          ],
        },
        hint: {
          ar: "ابدأ بالرقم الأهم في كل نقطة.",
          en: "Start with each point's key number.",
        },
        solution: {
          language: "text",
          code: "سياق: الاحتفاظ 82% دون هدف 85%\nتوتر: تسرب الشريحة الجديدة تضاعف في 90 يومًا\nدليل: 60% من التسرب من أول شهر استخدام\nقرار: تحسين إعداد أول شهر لرفع الاحتفاظ إلى 85% خلال ربع",
          explanation: {
            ar: "قصة مقروءة من عناوينها وحدها.",
            en: "Story readable from titles alone.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كشف تلاعب",
          en: "Exercise: spot manipulation",
        },
        prompt: {
          ar: "عرض نمو يبدأ من شهر هبوط استثنائي ويقص محور الأعمدة. اذكر تلاعبين وإصلاحيهما.",
          en: "Growth presentation starts at an exceptional dip month and truncates bar axis. Name two manipulations and fixes.",
        },
        requirements: {
          ar: ["انتقاء بداية مضللة ومحور مقصوص.", "سياق كامل وأعمدة من صفر."],
          en: [
            "Misleading start selection and truncated axis.",
            "Full context and bars from zero.",
          ],
        },
        hint: {
          ar: "اسأل ما حُذف قبل الفترة.",
          en: "Ask what was cut before the period.",
        },
        solution: {
          language: "text",
          code: "تلاعب 1: بداية من قاع استثنائي تضخم النمو -> اعرض 12 شهرًا كاملة\nتلاعب 2: محور أعمدة مقصوص -> ابدأ من صفر",
          explanation: {
            ar: "أرقام صحيحة وسرد يصلح بسياق وصدق بصري.",
            en: "True numbers, narrative fixed by context and visual honesty.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القصة نقاط مرتبة تقود لقرار لا استكشاف حر.",
      "سياق وتوتر ودليل وخيارات وقرار بمالك وموعد.",
      "عنوان نتيجة وتعليق حاسم لكل نقطة.",
      "إقناع صادق يعرض دليلًا مضادًا وحدود بيانات.",
      "انتقاء ومحور مقصوص تلاعب ولو صحت الأرقام.",
    ],
    takeawaysEn: [
      "Story is ordered points guiding to decision, not free exploration.",
      "Context, tension, evidence, options, decision with owner/date.",
      "Result title and one decisive annotation per point.",
      "Honest persuasion shows counter-evidence and data limits.",
      "Cherry-picking and truncated axes manipulate even with true numbers.",
    ],
    glossary: [
      {
        term: "Story Point",
        termAr: "نقطة قصة",
        definition: {
          ar: "نقطة قصة: لوحة بحالة وتعليق محفوظين.",
          en: "Dashboard with saved state and caption.",
        },
      },
      {
        term: "Annotation",
        termAr: "Annotation",
        definition: {
          ar: "تعليق توضيحي يوجه العين لعلامة أو فترة.",
          en: "Guiding eyes to a mark or period.",
        },
      },
      {
        term: "Narrative",
        termAr: "Narrative",
        definition: {
          ar: "سرد مرتب من سياق إلى قرار.",
          en: "Ordered telling from context to decision.",
        },
      },
      {
        term: "Cherry-Picking",
        termAr: "Cherry-Picking",
        definition: {
          ar: "انتقاء مضلل لبيانات أو فترة مؤيدة فقط.",
          en: "Misleading selection of only favorable data/period.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Story: Context 92% of target -> Tension March dip 90 -> Evidence Mansoura 10% -> Decision invest, share 10% to 15%",
    quiz: [
      {
        questionAr: "مجلس يحتاج قرارًا في 15 دقيقة بأدلة مرتبة. الصيغة؟",
        questionEn:
          "Board needs a decision in 15 minutes with ordered evidence. Format?",
        optionsAr: [
          "Story نقاط سياق وتوتر ودليل وقرار",
          "لوحة استكشاف حرة بلا ترتيب",
          "جدول خام ألف صف",
          "رسوم بلا عناوين",
        ],
        optionsEn: [
          "Story points: context, tension, evidence, decision",
          "Free exploration dashboard unordered",
          "Raw thousand-row table",
          "Charts without titles",
        ],
        answer: 0,
        explanationAr: "القصة تقود جمهور قرار خطوة خطوة لمالك وموعد.",
        explanationEn:
          "Story guides decision audience step by step to owner and date.",
      },
      {
        questionAr: "عرض نمو بدأ من قاع استثنائي وحذف ما قبله. الحكم؟",
        questionEn:
          "Growth presentation started at exceptional trough, deleting before. Verdict?",
        optionsAr: [
          "ذكاء عرض مشروع دائمًا",
          "انتقاء مضلل ولو صحت الأرقام؛ اعرض سياقًا كاملًا",
          "خطأ حسابي فقط",
          "مقبول إن العنوان جذاب",
        ],
        optionsEn: [
          "Always legitimate presentation skill",
          "Cherry-picking even with true numbers; show full context",
          "Only a calculation error",
          "Acceptable if title catchy",
        ],
        answer: 1,
        explanationAr: "السرد الكاذب بأرقام صحيحة تلاعب يهدم الثقة.",
        explanationEn:
          "False narrative with true numbers is trust-destroying manipulation.",
      },
      {
        questionAr: "نقطة قصة عنوانها «المبيعات حسب المنطقة». تحسينها؟",
        questionEn: "Story point titled 'Sales by region'. Improvement?",
        optionsAr: [
          "خط أكبر",
          "ألوان أكثر",
          "عنوان نتيجة: المنصورة 10% فقط رغم نمو السوق",
          "حذف العنوان",
        ],
        optionsEn: [
          "Bigger font",
          "More colors",
          "Result title: Mansoura only 10% despite market growth",
          "Delete title",
        ],
        answer: 2,
        explanationAr: "العنوان يحمل رسالة النقطة لا موضوعها العام.",
        explanationEn: "Title carries point's message, not its general topic.",
      },
      {
        questionAr: "مبيعات 460 هدف 500 في نقطة سياق. النسبة والرسالة؟",
        questionEn:
          "Sales 460 target 500 in context point. Percent and message?",
        optionsAr: [
          "108% تجاوزنا الهدف",
          "40% بعيدون جدًا",
          "لا رسالة بلا لون",
          "92% قريبون من الهدف مع سؤال إيقاع",
        ],
        optionsEn: [
          "108%, exceeded target",
          "40%, very far",
          "No message without color",
          "92%, near target with pace question",
        ],
        answer: 3,
        explanationAr: "460 على 500 تساوي 92% سياقًا لتوتر لاحق.",
        explanationEn: "460 over 500 equals 92%, context for later tension.",
      },
    ],
  },
  {
    slug: "tableau-publishing-public-server-cloud-permissions",
    titleAr:
      "النشر والصلاحيات (Publishing & Permissions): Public وServer وCloud وأمن صفوف واشتراكات وتنبيهات",
    titleEn:
      "Publishing and permissions: Public, Server, Cloud, row security, subscriptions, and alerts",
    summaryAr:
      "تنشر مصنفًا بوعي كامل بالوجهة: Public علني للتعلم فقط، Cloud وServer خاصان بصلاحيات مشاريع ومجموعات وأدوار، أمن على مستوى الصف بفلاتر مستخدم، وتحديثات واشتراكات وتنبيهات بلا تسريب.",
    summaryEn:
      "Publish a workbook fully aware of destination: Public is public for learning only, Cloud and Server are private with project, group, and role permissions, row-level security via user filters, and refreshes, subscriptions, and alerts without leakage.",
    duration: "80 دقيقة",
    source:
      "https://help.tableau.com/current/pro/desktop/en-us/publish_workbooks.htm",
    prerequisitesAr: [
      "متطلب سابق: وحدتا الأساسيات والحسابات — رسوم وفلاتر وحسابات وLOD ومعاملات ومجموعات.",
      "هدف الوحدة تحويل تحليل صحيح إلى لوحة قرار منشورة بأمان.",
    ],
    prerequisitesEn: [
      "Prerequisite: foundations and calculations units—charts, filters, calculations, LOD, parameters, sets.",
      "Unit goal: turn correct analysis into a safely published decision dashboard.",
    ],
    objectivesAr: [
      "النشر إلى Public واعيا بعلنيته الكاملة وحدود بياناته.",
      "النشر إلى Cloud/Server بمشروع وصلاحيات مجموعات وأدوار.",
      "تطبيق أمن صفوف بفلتر مستخدم أو USERNAME في مصدر موثوق.",
      "جدولة تحديث مستخلص واشتراكات وتنبيهات عتبة.",
      "مراجعة ما يحمله مصنف منشور من بيانات واتصالات قبل الإرسال.",
    ],
    objectivesEn: [
      "Publish to Public aware of full publicness and data limits.",
      "Publish to Cloud/Server with project, group, and role permissions.",
      "Apply row security via user filter or USERNAME in trusted source.",
      "Schedule extract refresh, subscriptions, and threshold alerts.",
      "Review what a published workbook carries in data and connections before sending.",
    ],
    explanationAr: [
      "النشر قرار أمني قبل أن يكون زرًا. Tableau Public مجاني وعلني: أي شخص يرى لوحتك وينزّل بياناتها، فيصلح لمعرض أعمال ببيانات عامة أو وهمية فقط. Tableau Cloud مستضاف من Tableau باشتراك، وServer تستضيفه شركتك بتحكم كامل وكلفة تشغيل؛ كلاهما خاص بصلاحيات ومشاريع ومجموعات وأدوار ناشر ومستكشف ومشاهد.",
      "أمن الصفوف (Row-Level Security) يعني مدير منطقة يرى منطقته فقط في لوحة واحدة مشتركة: فلتر مستخدم يربط USERNAME() بجدول صلاحيات، أو سياسات بيانات في المصدر نفسه وهي الأقوى لأنها تطبق أينما استُعلمت البيانات. اختبر بحساب كل دور قبل الإطلاق؛ صلاحية خاطئة واحدة تسرب رواتب أو عملاء لكل الشركة.",
      "بعد النشر: تحديث مستخلص مجدول بتنبيه فشل، اشتراكات (Subscriptions) ترسل لقطة بريدية دورية، وتنبيهات (Alerts) عند تجاوز عتبة. كل قناة توزيع جديدة سطح تسريب جديد؛ راجع مستقبلي الاشتراكات كما تراجع صلاحيات اللوحة.",
    ],
    explanationEn: [
      "Publishing is a security decision before it is a button. Tableau Public is free and public: anyone sees your dashboard and downloads its data, fit only for portfolio with public or invented data. Tableau Cloud is Tableau-hosted by subscription; Server is company-hosted with full control and operating cost; both are private with permissions, projects, groups, and publisher/explorer/viewer roles.",
      "Row-level security means a region manager sees only their region in one shared dashboard: a user filter linking USERNAME() to a permissions table, or data policies in the source itself—strongest because they apply wherever data is queried. Test with each role's account before launch; one wrong permission leaks salaries or customers company-wide.",
      "After publishing: scheduled extract refresh with failure alerts, subscriptions sending periodic email snapshots, and alerts on threshold breach. Every new distribution channel is a new leakage surface; review subscription recipients as you review dashboard permissions.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — وجهة نشر آمنة لقرارين",
          en: "Start here: easy example first—safe publishing destination for two cases",
        },
        paragraphs: {
          ar: [
            "(1) لوحة معرض أعمال ببيانات مبيعات وهمية للتوظيف: انشرها Tableau Public علنًا قصدًا ورابطها في سيرتك.",
            "(2) لوحة مبيعات شركة حقيقية لمديري مناطق: انشرها Cloud أو Server في مشروع مبيعات بصلاحية مجموعة مديرين فقط.",
            "(3) طبّق فلتر مستخدم: مدير Cairo يرى Cairo فقط ومدير Giza يرى Giza فقط في اللوحة نفسها.",
            "(4) جدول تحديث مستخلص يوميًا 06:00 مع تنبيه فشل، واشتراك بريدي أسبوعي للمديرين فقط.",
            "(5) اختبر بحساب مدير وحساب خارج المجموعة؛ الخارج يجب ألا يرى اللوحة أصلًا، والداخل يرى منطقته فقط.",
          ],
          en: [
            "(1) Portfolio dashboard with invented sales for hiring: publish to Tableau Public intentionally public, link in your CV.",
            "(2) Real company sales for region managers: publish to Cloud or Server in a sales project, managers group permission only.",
            "(3) Apply user filter: Cairo manager sees only Cairo, Giza manager only Giza, same dashboard.",
            "(4) Schedule daily 06:00 extract refresh with failure alert, weekly email subscription to managers only.",
            "(5) Test with a manager account and an outside-group account; outsider must not see dashboard at all, insider only their region.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Portfolio invented data -> Tableau Public (public on purpose)\nReal company sales -> Cloud/Server project, managers group only\nUser filter: USERNAME() -> region; test every role before launch",
          explanation: {
            ar: "وجهة النشر تتبع حساسية البيانات لا سهولة الزر.",
            en: "Publishing destination follows data sensitivity, not button ease.",
          },
          expectedOutput:
            "وهمي لPublic علنًا؛ حقيقي لCloud/Server بصلاحيات وأمن صفوف مختبر",
        },
      },
      {
        title: {
          ar: "أدوار ومشاريع وحساب كلفة صادق",
          en: "Roles, projects, and honest cost accounting",
        },
        paragraphs: {
          ar: [
            "أدوار Tableau المؤسسية باختصار: Creator يؤلف وينشر، Explorer يستكشف ويحرر ضمن صلاحيات، Viewer يشاهد ويتفاعل. الكلفة اشتراك لكل مستخدم بحسب الدور وتتغير خططها؛ احسب كلفة فريقك الحقيقي من صفحة التسعير الرسمية وقت القرار، وقارنها ببدائل مجانية أو أرخص في درس المقارنة، ولا تبنِ ميزانية على رقم سمعته قديمًا.",
            "تنظيم مشاريع (Projects) بمجلدات مبيعات ومالية وموارد بشرية بصلاحيات موروثة يمنع فوضى مصنفات متناثرة بصلاحيات فردية منسية. مراجعة صلاحيات دورية وحذف حسابات مغادرين جزء من تشغيل BI لا مهمة لمرة واحدة.",
          ],
          en: [
            "Enterprise Tableau roles briefly: Creator authors and publishes, Explorer explores and edits within permissions, Viewer views and interacts. Cost is per-user subscription by role with changing plans; compute your real team's cost from the official pricing page at decision time and compare free or cheaper alternatives in the comparison lesson—never budget on a stale heard number.",
            "Organizing projects into sales, finance, and HR folders with inherited permissions prevents scattered workbooks with forgotten individual permissions. Periodic permission review and removing leavers' accounts are part of BI operations, not a one-time task.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Roles: Creator (author) | Explorer (explore/edit) | Viewer (view/interact)\nCost: per user by role - verify current official pricing at decision time",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput: "أدوار ثلاث وكلفة لكل مستخدم تتحقق رسميًا وقت القرار",
        },
        table: {
          title: {
            ar: "جدول قرار: أين تنشر؟",
            en: "Decision table: where to publish?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "معرض أعمال بيانات عامة/وهمية",
                "Tableau Public مجانًا علنًا",
                "اكتشاف وتوظيف بلا حساسية",
              ],
              cellsEn: [
                "Portfolio with public/invented data",
                "Free public Tableau Public",
                "Discovery and hiring, no sensitivity",
              ],
            },
            {
              cellsAr: [
                "فريق شركة بلا خادم داخلي",
                "Tableau Cloud باشتراك أدوار",
                "خاص مستضاف وتحديث وصلاحيات",
              ],
              cellsEn: [
                "Company team, no internal server",
                "Tableau Cloud role subscriptions",
                "Private hosted, refresh, permissions",
              ],
            },
            {
              cellsAr: [
                "تحكم كامل وبيانات لا تغادر الشبكة",
                "Tableau Server داخليًا",
                "سيطرة كاملة بكلفة تشغيل وإدارة",
              ],
              cellsEn: [
                "Full control, data never leaves network",
                "Internal Tableau Server",
                "Full control with operating/admin cost",
              ],
            },
            {
              cellsAr: [
                "لا ميزانية وبيانات حساسة",
                "بديل خاص مجاني/مفتوح المصدر",
                "Metabase أو Superset باستضافة ذاتية",
              ],
              cellsEn: [
                "No budget, sensitive data",
                "Private free/open-source alternative",
                "Self-hosted Metabase or Superset",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات حقيقية على Public",
          en: "Mistake: real data on Public",
        },
        body: {
          ar: "علني قابل للتنزيل؛ تسريب كامل مهما بدا الرابط غير منتشر.",
          en: "Public and downloadable; full leak however obscure the link seems.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أمن صفوف بلا اختبار أدوار",
          en: "Mistake: row security without role testing",
        },
        body: {
          ar: "صلاحية واحدة خاطئة تسرب الكل؛ اختبر كل دور بحسابه قبل إطلاق.",
          en: "One wrong permission leaks all; test each role with its account pre-launch.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اشتراكات لقائمة واسعة منسية",
          en: "Mistake: subscriptions to forgotten wide list",
        },
        body: {
          ar: "لقطات بريدية تحمل بيانات خارج الصلاحيات؛ راجع المستقبلين دوريًا.",
          en: "Email snapshots carry data beyond permissions; review recipients periodically.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وجهة نشر",
          en: "Exercise: publishing destination",
        },
        prompt: {
          ar: "ثلاث لوحات: معرض وهمي، رواتب موظفين، مبيعات فريق صغير بلا ميزانية. اختر وجهة لكل.",
          en: "Three dashboards: invented portfolio, employee salaries, small-team sales no budget. Choose destination each.",
        },
        requirements: {
          ar: [
            "Public للوهمي فقط.",
            "رواتب Cloud/Server مقيد أو بديل خاص، لا Public أبدًا.",
          ],
          en: [
            "Public for invented only.",
            "Salaries restricted Cloud/Server or private alternative, never Public.",
          ],
        },
        hint: {
          ar: "الحساسية تقرر الوجهة.",
          en: "Sensitivity decides destination.",
        },
        solution: {
          language: "text",
          code: "معرض وهمي: Tableau Public\nرواتب: Cloud/Server بمشروع HR مقيد وأمن صفوف مختبر\nفريق بلا ميزانية: Metabase/Superset ذاتي خاص أو تجربة مؤقتة",
          explanation: {
            ar: "وجهات بصدق كلفة وخصوصية.",
            en: "Destinations with honest cost and privacy.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أمن صفوف",
          en: "Exercise: row security",
        },
        prompt: {
          ar: "مديرا Cairo وGiza في لوحة واحدة. صمم فلتر مستخدم وخطوات اختبار.",
          en: "Cairo and Giza managers in one dashboard. Design user filter and test steps.",
        },
        requirements: {
          ar: [
            "ربط USERNAME بجدول منطقة مسموحة.",
            "اختبار حسابي المديرين وخارجي.",
          ],
          en: [
            "Link USERNAME to allowed-region table.",
            "Test both manager accounts and an outsider.",
          ],
        },
        hint: {
          ar: "الأقوى سياسة في المصدر نفسه.",
          en: "Strongest is policy in source itself.",
        },
        solution: {
          language: "text",
          code: "جدول صلاحيات: user -> region\nفلتر: [Region] = allowed region for USERNAME()\nاختبار: Cairo يرى Cairo فقط، Giza يرى Giza فقط، خارجي لا يرى اللوحة",
          explanation: {
            ar: "أمن صفوف مختبر بثلاثة حسابات.",
            en: "Row security tested with three accounts.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النشر قرار أمني: Public علني للوهمي والعام فقط.",
      "Cloud مستضاف وServer داخلي بصلاحيات أدوار ومشاريع.",
      "أمن صفوف بفلتر مستخدم أو سياسة مصدر ويختبر بكل دور.",
      "تحديث واشتراكات وتنبيهات قنوات توزيع تراجع مستقبليها.",
      "كلفة لكل مستخدم بحسب دور تتحقق رسميًا وقت القرار.",
    ],
    takeawaysEn: [
      "Publishing is a security decision: Public is public, invented/general only.",
      "Cloud hosted, Server internal, with role/project permissions.",
      "Row security via user filter or source policy, tested per role.",
      "Refresh, subscriptions, alerts are distribution channels; review recipients.",
      "Per-user role cost verified officially at decision time.",
    ],
    glossary: [
      {
        term: "Row-Level Security",
        termAr: "أمن صفوف",
        definition: {
          ar: "أمن صفوف: كل مستخدم يرى صفوفه المسموحة فقط.",
          en: "Each user sees only allowed rows.",
        },
      },
      {
        term: "User Filter",
        termAr: "User Filter",
        definition: {
          ar: "فلتر مستخدم يربط هوية ببيانات مسموحة.",
          en: "Linking identity to allowed data.",
        },
      },
      {
        term: "Subscription",
        termAr: "Subscription",
        definition: {
          ar: "اشتراك لقطة بريدية دورية للوحة.",
          en: "Periodic email snapshot of dashboard.",
        },
      },
      {
        term: "Creator/Explorer/Viewer",
        termAr: "Creator/Explorer/Viewer",
        definition: {
          ar: "أدوار تأليف واستكشاف ومشاهدة باشتراكات.",
          en: "Author, explore, view subscription roles.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Portfolio invented data -> Tableau Public (public on purpose)\nReal company sales -> Cloud/Server project, managers group only\nUser filter: USERNAME() -> region; test every role before launch",
    quiz: [
      {
        questionAr: "لوحة رواتب تريد مشاركتها مجانًا بسرعة. الوجهة الممنوعة؟",
        questionEn:
          "Salary dashboard to share free quickly. Forbidden destination?",
        optionsAr: [
          "Cloud بمشروع HR مقيد",
          "Tableau Public لأنه علني قابل للتنزيل",
          "Server داخلي بصلاحيات",
          "بديل خاص ذاتي الاستضافة",
        ],
        optionsEn: [
          "Cloud restricted HR project",
          "Tableau Public, public and downloadable",
          "Internal Server with permissions",
          "Private self-hosted alternative",
        ],
        answer: 1,
        explanationAr: "الرواتب حساسة وPublic علني؛ المجانية لا تبرر التسريب.",
        explanationEn:
          "Salaries are sensitive and Public is public; free never justifies leaking.",
      },
      {
        questionAr: "مدير منطقة يرى كل المناطق رغم فلتر مستخدم. أول فحص؟",
        questionEn:
          "Region manager sees all regions despite user filter. First check?",
        optionsAr: [
          "لون اللوحة",
          "حجم الخط",
          "اختبار بحسابه وربط USERNAME بجدول صلاحيات وترتيب الفلتر",
          "عدد الرسوم",
        ],
        optionsEn: [
          "Dashboard color",
          "Font size",
          "Test with his account, USERNAME-permissions link, filter order",
          "Chart count",
        ],
        answer: 2,
        explanationAr: "أمن الصفوف يختبر بهوية حقيقية وربط صلاحيات صحيح.",
        explanationEn:
          "Row security tests with real identity and correct permissions link.",
      },
      {
        questionAr:
          "اشتراك بريدي أسبوعي يصل قائمة شركة كاملة بلوحة مبيعات مقيدة. الخطر؟",
        questionEn:
          "Weekly email subscription reaches whole company with restricted sales dashboard. Risk?",
        optionsAr: [
          "البريد بطيء",
          "اللوحة تتحدث",
          "المستقبلون كثر فقط بلا خطر",
          "لقطات تحمل بيانات خارج صلاحيات اللوحة",
        ],
        optionsEn: [
          "Email is slow",
          "Dashboard refreshes",
          "Many recipients, no risk",
          "Snapshots carry data beyond dashboard permissions",
        ],
        answer: 3,
        explanationAr: "قناة توزيع تتجاوز صلاحيات العرض تسرب بصمت.",
        explanationEn:
          "Distribution channel bypassing view permissions leaks silently.",
      },
      {
        questionAr: "معرض أعمال ببيانات وهمية للتوظيف. وجهة مناسبة مجانية؟",
        questionEn:
          "Portfolio with invented data for hiring. Suitable free destination?",
        optionsAr: [
          "Tableau Public علنًا قصدًا",
          "Server داخلي مكلف",
          "بريد شخصي فقط",
          "حذف اللوحة",
        ],
        optionsEn: [
          "Tableau Public, intentionally public",
          "Costly internal Server",
          "Personal email only",
          "Delete dashboard",
        ],
        answer: 0,
        explanationAr:
          "علنية Public ميزة اكتشاف لبيانات غير حساسة مقصودة النشر.",
        explanationEn:
          "Public openness is discovery advantage for intentionally published non-sensitive data.",
      },
    ],
  },
];
