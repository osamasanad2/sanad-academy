import type { CourseLesson } from "@/data/course-types";

export const businessIntelligenceUnit1Lessons: CourseLesson[] = [
  {
    slug: "business-intelligence-from-zero-first-dashboard",
    titleAr:
      "ذكاء الأعمال (Business Intelligence) من الصفر بلا خلفية: الأدوات وأول لوحة مبيعات",
    titleEn:
      "Business intelligence from zero, no background: tools and your first sales dashboard",
    summaryAr:
      "مدخل لمن لم يعمل بالبيانات: ما BI، تجهيز جدول بيانات وأداة لوحات، وأول نجاح بلوحة مبيعات صغيرة من جدول يدوي.",
    summaryEn:
      "Entry for someone new to data: what BI is, setting up a spreadsheet and dashboard tool, and a first success with a small sales dashboard from a manual table.",
    duration: "75 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview",
    prerequisitesAr: [
      "لا خلفية سابقة إطلاقًا: لا برمجة ولا قواعد بيانات ولا لوحات. نبدأ من جدول بيانات وأول لوحة.",
      "موضع الكورس: تحليل وهندسة البيانات، يكمل علوم البيانات من جهة مؤشرات إدارة موثوقة متكررة.",
    ],
    prerequisitesEn: [
      "No prior background at all: no programming, databases, or dashboards. We start with a spreadsheet and first dashboard.",
      "Placement: data analysis and engineering, complementing data science with trusted recurring management indicators.",
    ],
    objectivesAr: [
      "تعريف BI والفرق بينه وبين تحليل وعلوم بيانات.",
      "تجهيز جدول بيانات وأداة لوحات والتحقق منهما.",
      "بناء جدول مبيعات نظيف بصف لكل طلب.",
      "حساب إجمالي ومتوسط بصيغ جدول والتحقق يدويًا.",
      "عرض أول لوحة بمؤشر ورسم وعنوان رسالة.",
    ],
    objectivesEn: [
      "Define BI and distinguish it from analysis and data science.",
      "Set up a spreadsheet and dashboard tool and verify them.",
      "Build a clean sales table with one row per order.",
      "Compute total and average with spreadsheet formulas and verify manually.",
      "Present a first dashboard with KPI, chart, and message title.",
    ],
    explanationAr: [
      "ذكاء الأعمال (Business Intelligence) تحويل بيانات تشغيل يومية إلى مؤشرات ولوحات موثوقة متكررة تساعد إدارة على قرار: مبيعات اليوم، هامش شهر، مخزون حرج. قوته في التكرار والثقة لا في نموذج معقد.",
      "أدوات من الصفر: جدول بيانات (Spreadsheet) Excel أو Google Sheets أو LibreOffice Calc للبداية، وأداة لوحات كـPower BI Desktop على ويندوز أو Tableau Public أو Looker Studio في المتصفح. لا تحتاج برمجة للبداية؛ تحتاج جدولًا نظيفًا وسؤالًا واضحًا.",
      "جدول نظيف: صف لكل طلب، وعمود لكل صفة كتاريخ ومدينة ومبلغ، وعناوين في أول صف، بلا خلايا مدمجة ولا صفوف فارغة ولا مجاميع داخل البيانات. المجاميع تحسبها الصيغ واللوحة لا تكتب يدويًا داخل الجدول.",
      "أول نجاح: إجمالي مبيعات وعدد طلبات ومتوسط طلب ورسم بمدينة. في الجدول SUM وCOUNT وAVERAGE، وفي أداة اللوحات اسحب مبلغًا لبطاقة ومدينة لرسم أعمدة. تطابق الرقمين أول ثقة.",
    ],
    explanationEn: [
      "Business intelligence turns daily operational data into trusted recurring indicators and dashboards helping management decide: today's sales, monthly margin, critical stock. Its strength is recurrence and trust, not complex models.",
      "Tools from zero: a spreadsheet such as Excel, Google Sheets, or LibreOffice Calc to start, and a dashboard tool such as Power BI Desktop on Windows, Tableau Public, or Looker Studio in the browser. No programming needed to start; you need a clean table and clear question.",
      "A clean table: one row per order, one column per attribute such as date, city, amount, headers in first row, no merged cells, blank rows, or totals inside data. Totals are computed by formulas and dashboard, not typed inside the table.",
      "First success: total sales, order count, average order, and chart by city. In spreadsheet SUM, COUNT, AVERAGE; in dashboard tool drag amount to a card and city to bars. Matching numbers is first trust.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "جدول طلبات صغير في جدول بيانات وصيغتان للإجمالي والمتوسط.",
            "شرح الأسطر بالترتيب: (1) صف عناوين: تاريخ ومدينة ومبلغ، كل عمود صفة. (2) كل صف طلب واحد بمبلغه ومدينته وتاريخه. (3) صف ثانٍ لطلب آخر بمدينة مختلفة. (4) صف ثالث يكمل ثلاثة طلبات. (5) SUM تجمع مبالغ C2 إلى C4 فتعطي 360، وعلامة = تبدأ صيغة. (6) AVERAGE متوسط الطلب 120.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Small orders table in a spreadsheet and two formulas for total and average.",
            "Line by line: (1) Header row: date, city, amount; each column an attribute. (2) Each row is one order with amount, city, date. (3) Second row, another order in a different city. (4) Third row completes three orders. (5) SUM adds amounts C2 to C4 giving 360; = starts a formula. (6) AVERAGE gives mean order 120.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "A1:C1  date       city   amount\nA2:C2  2026-12-01 Cairo  120\nA3:C3  2026-12-02 Giza   90\nA4:C4  2026-12-03 Cairo  150\n=SUM(C2:C4)\n=AVERAGE(C2:C4)",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "360\n120",
        },
      },
      {
        title: {
          ar: "من سؤال إدارة إلى لوحة موثوقة",
          en: "From management question to trusted dashboard",
        },
        paragraphs: {
          ar: [
            "دورة BI: سؤال قرار، ومصدر بيانات، ونموذج جداول، ومقاييس معرفة، ولوحة، ونشر بصلاحيات، ومتابعة استخدام. لوحة بلا سؤال قرار زخرفة جدارية رقمية.",
            "مثال سؤال: «أي مدينة تحتاج دعم مبيعات هذا الشهر؟» يقود لمبيعات بمدينة مقابل هدف وفترة مقارنة، لا لعشرين رسمًا بلا أولوية.",
          ],
          en: [
            "BI cycle: decision question, data source, table model, defined measures, dashboard, publishing with permissions, and usage follow-up. A dashboard without a decision question is digital wallpaper.",
            "Example question: “Which city needs sales support this month?” leads to sales by city versus target and comparison period, not twenty charts without priority.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "sales = [120, 90, 150]\nprint(sum(sales))\nprint(len(sales))\nprint(sum(sales) / len(sales))",
          explanation: {
            ar: "نفس مؤشرات الجدول بPython للتحقق.",
            en: "Same spreadsheet indicators in Python for verification.",
          },
          expectedOutput: "360\n3\n120.0",
        },
      },
      {
        title: {
          ar: "تجهيز أداة لوحات وأول نشر آمن",
          en: "Setting up a dashboard tool and first safe publish",
        },
        paragraphs: {
          ar: [
            "ثبّت Power BI Desktop من Microsoft Store على ويندوز، أو افتح Looker Studio بحساب Google، أو Tableau Public. استورد جدولك، وتأكد أن مبلغًا رقمي وتاريخًا تاريخ لا نص.",
            "لا تنشر بيانات عملاء حقيقية في أداة عامة للتجربة؛ استخدم بيانات تعليمية مجهولة. صلاحيات النشر جزء من BI لا خطوة لاحقة اختيارية.",
          ],
          en: [
            "Install Power BI Desktop from Microsoft Store on Windows, or open Looker Studio with a Google account, or Tableau Public. Import your table and confirm amount is numeric and date is a date, not text.",
            "Never publish real customer data in a public tool for practice; use anonymised learning data. Publishing permissions are part of BI, not an optional later step.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Card: Total sales = 360\nCard: Orders = 3\nBar: Cairo 270 | Giza 90\nTitle: Cairo leads Giza by 180 this week",
          explanation: {
            ar: "أول لوحة: بطاقتا مؤشر ورسم وعنوان رسالة.",
            en: "First dashboard: two KPI cards, chart, message title.",
          },
          expectedOutput: "Total sales 360 · Orders 3 · Cairo 270 · Giza 90",
        },
        table: {
          title: {
            ar: "قرار: أداة بداية",
            en: "Decision: starting tool",
          },
          headers: {
            ar: ["الحالة", "الأداة", "لماذا"],
            en: ["Case", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "جدول صغير وتجربة سريعة",
                "جدول بيانات",
                "فوري بلا تثبيت معقد",
              ],
              cellsEn: [
                "Small table, quick try",
                "Spreadsheet",
                "Instant, no complex install",
              ],
            },
            {
              cellsAr: [
                "ويندوز ولوحات شركة",
                "Power BI Desktop",
                "نظام Microsoft وDAX",
              ],
              cellsEn: [
                "Windows and company dashboards",
                "Power BI Desktop",
                "Microsoft ecosystem and DAX",
              ],
            },
            {
              cellsAr: [
                "متصفح وبيانات Google",
                "Looker Studio",
                "ربط Google سريع",
              ],
              cellsEn: [
                "Browser and Google data",
                "Looker Studio",
                "Fast Google connection",
              ],
            },
            {
              cellsAr: [
                "عرض عام تعليمي",
                "Tableau Public",
                "نشر عام ببيانات آمنة فقط",
              ],
              cellsEn: [
                "Public learning showcase",
                "Tableau Public",
                "Public publishing, safe data only",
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
          ar: "مجاميع مكتوبة داخل البيانات",
          en: "Totals typed inside data",
        },
        body: {
          ar: "تتكرر وتفسد حسابات لاحقة؛ الصيغ تحسب لا اليد.",
          en: "They duplicate and corrupt later calculations; formulas compute, not hands.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نشر بيانات عملاء للتجربة",
          en: "Publishing customer data for practice",
        },
        body: {
          ar: "أداة عامة ليست مكان أسرار؛ بيانات مجهولة فقط.",
          en: "Public tools are no place for secrets; anonymised data only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "لوحة بلا سؤال قرار",
          en: "Dashboard without decision question",
        },
        body: {
          ar: "رسوم كثيرة بلا فعل إدارة واحد.",
          en: "Many charts with no management action.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صيغة إجمالي",
          en: "Exercise 1: total formula",
        },
        prompt: {
          ar: "مبالغ في C2:C5، اكتب صيغة إجمالي ومتوسط.",
          en: "Amounts in C2:C5; write total and average formulas.",
        },
        requirements: {
          ar: ["SUM وAVERAGE بنطاق صحيح."],
          en: ["SUM and AVERAGE with correct range."],
        },
        hint: {
          ar: "=SUM(C2:C5)",
          en: "=SUM(C2:C5)",
        },
        solution: {
          language: "text",
          code: "=SUM(C2:C5)\n=AVERAGE(C2:C5)",
          explanation: {
            ar: "صيغتان بنطاق المبالغ.",
            en: "Two formulas over amount range.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: عنوان رسالة",
          en: "Exercise 2: message title",
        },
        prompt: {
          ar: "قاهرة 270 وجيزة 90: اكتب عنوان لوحة يقول الرسالة.",
          en: "Cairo 270, Giza 90: write a dashboard title stating the message.",
        },
        requirements: {
          ar: ["مقارنة وفترة."],
          en: ["Comparison and period."],
        },
        hint: {
          ar: "القاهرة تقود بفارق 180.",
          en: "Cairo leads by 180.",
        },
        solution: {
          language: "text",
          code: "القاهرة تقود الجيزة بفارق 180 ألف جنيه هذا الأسبوع",
          explanation: {
            ar: "عنوان رسالة بأرقام.",
            en: "Message title with numbers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "BI مؤشرات موثوقة متكررة لقرار إدارة.",
      "جدول نظيف صف لكل طلب وبلا مجاميع داخلية.",
      "جدول بيانات بداية وأداة لوحات للنشر.",
      "تحقق برقم مستقل قبل ثقة لوحة.",
      "صلاحيات وخصوصية من أول نشر.",
    ],
    takeawaysEn: [
      "BI is trusted recurring indicators for management decisions.",
      "Clean table: row per order, no internal totals.",
      "Spreadsheet to start, dashboard tool to publish.",
      "Verify with an independent number before trusting a dashboard.",
      "Permissions and privacy from first publish.",
    ],
    glossary: [
      {
        term: "Business intelligence",
        termAr: "ذكاء أعمال",
        definition: {
          ar: "مؤشرات ولوحات موثوقة متكررة لقرار.",
          en: "Trusted recurring indicators and dashboards for decisions.",
        },
      },
      {
        term: "Dashboard",
        termAr: "لوحة مؤشرات",
        definition: {
          ar: "صفحة بطاقات ورسوم تلخص أداء.",
          en: "Page of cards and charts summarising performance.",
        },
      },
      {
        term: "KPI",
        termAr: "مؤشر أداء رئيسي",
        definition: {
          ar: "رقم يقيس تقدم هدف مهم.",
          en: "Number measuring progress toward an important goal.",
        },
      },
      {
        term: "Spreadsheet",
        termAr: "جدول بيانات",
        definition: {
          ar: "برنامج جداول وصيغ كExcel وSheets.",
          en: "Table-and-formula software such as Excel and Sheets.",
        },
      },
      {
        term: "Measure",
        termAr: "مقياس محسوب",
        definition: {
          ar: "حساب معرف كإجمالي مبيعات يطبق بسياق تصفية.",
          en: "Defined calculation such as total sales applied in filter context.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — first BI indicators check\nsales = [120, 90, 150]\nprint(sum(sales))\nprint(len(sales))\nprint(sum(sales) / len(sales))",
    quiz: [
      {
        questionAr: "إدارة تريد مبيعات يومية موثوقة كل صباح. الأنسب؟",
        questionEn:
          "Management wants trusted daily sales every morning. Best fit?",
        optionsAr: [
          "لوحة BI متكررة بمقاييس معرفة",
          "نموذج تنبؤ معقد أولًا",
          "جدول يدوي يرسل بصورة",
          "لا بيانات",
        ],
        optionsEn: [
          "Recurring BI dashboard with defined measures",
          "Complex forecast model first",
          "Manual table sent as image",
          "No data",
        ],
        answer: 0,
        explanationAr: "تكرار وثقة صلب BI.",
        explanationEn: "Recurrence and trust are BI core.",
      },
      {
        questionAr: "صف مجموع مكتوب داخل جدول طلبات. الخلل؟",
        questionEn: "Total row typed inside orders table. Flaw?",
        optionsAr: [
          "يسرع اللوحة",
          "يفسد حسابات ويتكرر؛ احسب بصيغة",
          "عنوان جيد",
          "مفتاح ربط",
        ],
        optionsEn: [
          "Speeds dashboard",
          "Corrupts calculations and duplicates; compute by formula",
          "Good title",
          "Join key",
        ],
        answer: 1,
        explanationAr: "بيانات خام بلا مجاميع داخلية.",
        explanationEn: "Raw data without internal totals.",
      },
      {
        questionAr: "تجربة لوحة عامة ببيانات عملاء حقيقية. الحكم؟",
        questionEn: "Public dashboard trial with real customer data. Verdict?",
        optionsAr: [
          "مقبول للتعلم",
          "أسرع نشر",
          "ممنوع؛ بيانات مجهولة تعليمية فقط",
          "لا خطر",
        ],
        optionsEn: [
          "Acceptable for learning",
          "Faster publishing",
          "Forbidden; anonymised learning data only",
          "No risk",
        ],
        answer: 2,
        explanationAr: "خصوصية من أول خطوة.",
        explanationEn: "Privacy from first step.",
      },
      {
        questionAr: "لوحة عشرين رسمًا بلا سؤال إدارة. المشكلة؟",
        questionEn:
          "Twenty-chart dashboard with no management question. Problem?",
        optionsAr: [
          "رسوم قليلة",
          "ألوان كثيرة فقط",
          "عنوان طويل",
          "زخرفة بلا قرار وفعل",
        ],
        optionsEn: [
          "Too few charts",
          "Only many colours",
          "Long title",
          "Decoration without decision and action",
        ],
        answer: 3,
        explanationAr: "سؤال قرار يقود لوحة.",
        explanationEn: "Decision question drives dashboard.",
      },
    ],
  },
  {
    slug: "business-questions-kpis-metric-definitions",
    titleAr: "أسئلة الأعمال والمؤشرات (KPIs): تعريف مقياس لا يختلف عليه اثنان",
    titleEn:
      "Business questions and KPIs: a metric definition two people cannot dispute",
    summaryAr:
      "من هدف إلى مؤشرات قائدة ومتأخرة، تعريف مقياس ببطاقة كاملة، وأهداف ومقارنات، ومؤشرات وهمية تخدع إدارة.",
    summaryEn:
      "From goal to leading and lagging indicators, a complete metric definition card, targets and comparisons, and vanity metrics deceiving management.",
    duration: "90 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/create-reports/service-goals-intro",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «ذكاء الأعمال (Business Intelligence) من الصفر بلا خلفية: الأدوات وأول لوحة مبيعات». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 2 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Business intelligence from zero, no background: tools and your first sales dashboard”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 2 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "تحويل هدف عام لمؤشرات قابلة قياس وفعل.",
      "التمييز بين مؤشر قائد ومتأخر.",
      "كتابة بطاقة تعريف مقياس كاملة.",
      "وضع هدف ومقارنة فترة بسياق عادل.",
      "كشف مؤشر وهمي واستبداله بفعل.",
    ],
    objectivesEn: [
      "Turn a general goal into measurable, actionable indicators.",
      "Distinguish leading from lagging indicators.",
      "Write a complete metric definition card.",
      "Set target and period comparison with fair context.",
      "Spot a vanity metric and replace it with action.",
    ],
    explanationAr: [
      "مؤشر أداء رئيسي KPI رقم يقيس تقدم هدف مهم ويقود فعلًا. «زيادة مبيعات» هدف، و«مبيعات أسبوعية مقابل هدف» و«معدل تحويل» و«متوسط طلب» مؤشرات تفككه.",
      "مؤشر متأخر (Lagging) نتيجة حدثت كإيراد شهري، وقائد (Leading) إشارة مبكرة كعروض مرسلة أو زيارات مؤهلة تسبق إيرادًا. إدارة بمؤخر فقط قيادة بمرآة خلفية.",
      "بطاقة تعريف مقياس: اسم وصيغة ووحدة وفترة ومصدر ومالك واستثناءات وتحديث. «عميل نشط» بلا تعريف قد يعني شراء 30 يومًا عند فريق و90 عند آخر فتتصادم لوحات.",
      "مؤشر وهمي (Vanity Metric) يكبر دائمًا ولا يقود قرارًا كإجمالي زيارات تراكمي. مؤشر فعل (Actionable) يتغير بسلوك ويقارن بهدف وفترة ويدفع خطوة محددة.",
    ],
    explanationEn: [
      "A KPI is a number measuring progress toward an important goal and driving action. “Grow sales” is a goal; weekly sales versus target, conversion rate, and average order decompose it.",
      "A lagging indicator is an outcome that happened, such as monthly revenue; a leading indicator is an early signal such as quotes sent or qualified visits preceding revenue. Managing by lagging only is driving by rear-view mirror.",
      "A metric definition card: name, formula, unit, period, source, owner, exclusions, refresh. “Active customer” undefined may mean bought in 30 days to one team and 90 to another, colliding dashboards.",
      "A vanity metric always grows and drives no decision, such as cumulative total visits. An actionable metric changes with behaviour, compares to target and period, and prompts a specific step.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "بطاقة تعريف مقياس واحدة تمنع اختلاف فريقين على الرقم.",
            "شرح الأسطر بالترتيب: (1) اسم مقياس واضح بفترة في اسمه. (2) صيغة دقيقة: مجموع مبلغ طلبات مكتملة فقط. (3) وحدة وفترة تمنعان مقارنة ظالمة. (4) استثناءات صريحة: ملغي ومسترجع خارج الحساب. (5) مالك مسؤول وموعد تحديث معروف.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "One metric definition card prevents two teams disputing the number.",
            "Line by line: (1) Clear metric name with period in it. (2) Precise formula: sum of completed orders only. (3) Unit and period prevent unfair comparison. (4) Explicit exclusions: cancelled and refunded out. (5) Accountable owner and known refresh time.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Metric: Weekly sales\nFormula: SUM(order amount) for completed orders\nUnit: thousand EGP | Period: last 7 days\nExcludes: cancelled and refunded orders\nOwner: Sales operations | Refresh: daily 08:00",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "Weekly sales definition card complete",
        },
      },
      {
        title: {
          ar: "شجرة مؤشرات من هدف إلى فعل",
          en: "Metric tree from goal to action",
        },
        paragraphs: {
          ar: [
            "إيراد يساوي زوارًا في معدل تحويل في متوسط طلب. تفكيك كهذا يبين أي رافعة تحركت: زوار أكثر أم تحويل أفضل أم سلة أكبر، فيوجه فعلًا بدل لوم عام.",
            "كل مؤشر بلا مالك وفعل عند انحرافه مرشح حذف من لوحة تنفيذية؛ انتباه إدارة مورد نادر.",
          ],
          en: [
            "Revenue equals visitors times conversion rate times average order. Such decomposition shows which lever moved: more visitors, better conversion, or bigger basket, directing action instead of general blame.",
            "Any metric without owner and action on deviation is a candidate for removal from an executive dashboard; management attention is scarce.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "visitors, conversion, basket = 10000, 0.03, 400\nrevenue = visitors * conversion * basket\nprint(int(revenue))",
          explanation: {
            ar: "تفكيك إيراد لروافع قابلة فعل.",
            en: "Decomposing revenue into actionable levers.",
          },
          expectedOutput: "120000",
        },
      },
      {
        title: {
          ar: "هدف ومقارنة عادلة",
          en: "Target and fair comparison",
        },
        paragraphs: {
          ar: [
            "رقم بلا هدف أو مقارنة أعمى: مبيعات 360 جيدة أم سيئة؟ مقابل هدف 400 وفترة ماضية 300 وأسبوع عطلة سياق مختلف. اعرض هدفًا وفترة مماثلة وموسمية.",
            "مقارنة شهر فبراير بيناير بلا أيام عمل تعديل ظالمة؛ قارن يوم عمل أو نفس فترة سنة ماضية مع تنبيه أحداث.",
          ],
          en: [
            "A number without target or comparison is blind: sales 360 good or bad? Versus target 400, prior period 300, and holiday week context differs. Show target, like period, and seasonality.",
            "Comparing February with January without working-day adjustment is unfair; compare per working day or same period last year with event notes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "sales, target, prior = 360, 400, 300\nprint(round(sales / target * 100))\nprint(round((sales - prior) / prior * 100))",
          explanation: {
            ar: "تحقيق هدف ونمو فترة ماضية كنسب.",
            en: "Target attainment and prior-period growth as percentages.",
          },
          expectedOutput: "90\n20",
        },
        table: {
          title: {
            ar: "قرار: مؤشر لوحة تنفيذية؟",
            en: "Decision: executive dashboard metric?",
          },
          headers: {
            ar: ["المؤشر", "الحكم", "لماذا"],
            en: ["Metric", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: ["إيراد مقابل هدف بفترة", "يبقى", "قرار وفعل واضحان"],
              cellsEn: [
                "Revenue vs target by period",
                "Keep",
                "Clear decision and action",
              ],
            },
            {
              cellsAr: [
                "إجمالي زيارات تراكمي منذ التأسيس",
                "يحذف أو يهبط",
                "وهمي يكبر دائمًا",
              ],
              cellsEn: [
                "Cumulative visits since founding",
                "Remove or demote",
                "Vanity, always grows",
              ],
            },
            {
              cellsAr: [
                "عروض مرسلة مؤهلة أسبوعيًا",
                "يبقى قائدًا",
                "إشارة مبكرة لإيراد",
              ],
              cellsEn: [
                "Qualified quotes sent weekly",
                "Keep as leading",
                "Early revenue signal",
              ],
            },
            {
              cellsAr: ["رقم بلا مالك ولا فعل", "يحذف", "انتباه بلا عائد"],
              cellsEn: [
                "Number with no owner or action",
                "Remove",
                "Attention without return",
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
          ar: "تعريف مقياس في رأس شخص",
          en: "Metric definition in one person's head",
        },
        body: {
          ar: "فريقان برقمين واجتماع جدل لا قرار.",
          en: "Two teams, two numbers, argument meeting not decision.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مؤشر وهمي يتصدر لوحة",
          en: "Vanity metric topping dashboard",
        },
        body: {
          ar: "يكبر دائمًا فيخفي تدهور تحويل فعلي.",
          en: "Always grows, hiding real conversion decay.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مقارنة فترات غير متماثلة",
          en: "Comparing unlike periods",
        },
        body: {
          ar: "أيام عمل وموسمية تصنع نموًا وهميًا.",
          en: "Working days and seasonality create fake growth.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بطاقة مقياس",
          en: "Exercise 1: metric card",
        },
        prompt: {
          ar: "اكتب تعريف عميل نشط بصيغة وفترة واستثناء.",
          en: "Define active customer with formula, period, exclusion.",
        },
        requirements: {
          ar: ["فترة واستثناء صريحان."],
          en: ["Explicit period and exclusion."],
        },
        hint: {
          ar: "شراء مكتمل آخر 90 يومًا.",
          en: "Completed purchase in last 90 days.",
        },
        solution: {
          language: "text",
          code: "عميل نشط: عميل له طلب مكتمل واحد على الأقل آخر 90 يومًا، باستثناء طلبات ملغية ومسترجعة بالكامل.",
          explanation: {
            ar: "تعريف لا يختلف عليه اثنان.",
            en: "Undisputable definition.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تحقيق هدف",
          en: "Exercise 2: target attainment",
        },
        prompt: {
          ar: "مبيعات 450 وهدف 500: نسبة تحقيق؟",
          en: "Sales 450, target 500: attainment percentage?",
        },
        requirements: {
          ar: ["مبيعات على هدف."],
          en: ["Sales over target."],
        },
        hint: {
          ar: "450 على 500.",
          en: "450 over 500.",
        },
        solution: {
          language: "python",
          code: "print(round(450 / 500 * 100))",
          explanation: {
            ar: "تحقيق 90%.",
            en: "90% attainment.",
          },
        },
      },
    ],
    takeawaysAr: [
      "KPI يقيس هدفًا ويقود فعلًا بمالك.",
      "قائد إشارة مبكرة ومتأخر نتيجة حدثت.",
      "بطاقة تعريف تمنع تصادم أرقام.",
      "هدف ومقارنة عادلة يعطيان رقمًا معنى.",
      "وهمي يكبر دائمًا ولا يقرر شيئًا.",
    ],
    takeawaysEn: [
      "KPI measures a goal and drives action with an owner.",
      "Leading is early signal; lagging is happened outcome.",
      "Definition card prevents number collisions.",
      "Target and fair comparison give a number meaning.",
      "Vanity always grows and decides nothing.",
    ],
    glossary: [
      {
        term: "KPI",
        termAr: "مؤشر أداء رئيسي",
        definition: {
          ar: "رقم تقدم هدف يقود فعلًا.",
          en: "Goal-progress number driving action.",
        },
      },
      {
        term: "Leading indicator",
        termAr: "مؤشر قائد",
        definition: {
          ar: "إشارة مبكرة تسبق نتيجة.",
          en: "Early signal preceding outcome.",
        },
      },
      {
        term: "Lagging indicator",
        termAr: "مؤشر متأخر",
        definition: {
          ar: "نتيجة حدثت فعلًا كإيراد.",
          en: "Outcome that already happened, such as revenue.",
        },
      },
      {
        term: "Vanity metric",
        termAr: "مؤشر وهمي",
        definition: {
          ar: "رقم يكبر دائمًا بلا قرار.",
          en: "Always-growing number with no decision.",
        },
      },
      {
        term: "Metric definition",
        termAr: "تعريف مقياس",
        definition: {
          ar: "صيغة ووحدة وفترة ومصدر ومالك واستثناءات.",
          en: "Formula, unit, period, source, owner, exclusions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — revenue lever decomposition\nvisitors, conversion, basket = 10000, 0.03, 400\nrevenue = visitors * conversion * basket\nprint(int(revenue))",
    quiz: [
      {
        questionAr: "فريقان يختلفان على عميل نشط برقمين. علاج جذري؟",
        questionEn:
          "Two teams dispute active customer with two numbers. Root remedy?",
        optionsAr: [
          "لوحة أجمل",
          "بطاقة تعريف مقياس موحدة بمالك",
          "اجتماع أطول",
          "حذف المؤشر",
        ],
        optionsEn: [
          "Prettier dashboard",
          "Unified metric definition card with owner",
          "Longer meeting",
          "Delete metric",
        ],
        answer: 1,
        explanationAr: "تعريف غائب يصنع تصادمًا.",
        explanationEn: "Missing definition creates collision.",
      },
      {
        questionAr: "إجمالي زيارات تراكمي يتصدر لوحة وتحويل ينهار. التشخيص؟",
        questionEn:
          "Cumulative visits top dashboard while conversion collapses. Diagnosis?",
        optionsAr: [
          "نمو صحي",
          "هدف محقق",
          "مؤشر وهمي يخفي تدهور فعل",
          "مؤشر قائد",
        ],
        optionsEn: [
          "Healthy growth",
          "Target achieved",
          "Vanity metric hiding actionable decay",
          "Leading indicator",
        ],
        answer: 2,
        explanationAr: "يكبر دائمًا بلا قرار.",
        explanationEn: "Always grows, no decision.",
      },
      {
        questionAr: "عروض مؤهلة مرسلة قبل إيراد شهري. نوع مؤشر؟",
        questionEn:
          "Qualified quotes sent before monthly revenue. Indicator type?",
        optionsAr: ["متأخر", "وهمي", "حارس فقط", "قائد إشارة مبكرة"],
        optionsEn: [
          "Lagging",
          "Vanity",
          "Guardrail only",
          "Leading early signal",
        ],
        answer: 3,
        explanationAr: "يسبق النتيجة ويوجه فعلًا.",
        explanationEn: "Precedes outcome and directs action.",
      },
      {
        questionAr: "مقارنة فبراير بيناير خامًا بلا أيام عمل. الخلل؟",
        questionEn:
          "Comparing February to January raw without working days. Flaw?",
        optionsAr: [
          "فترتان غير متماثلتين تصنعان وهمًا",
          "هدف مرتفع",
          "مؤشر قائد",
          "بطاقة كاملة",
        ],
        optionsEn: [
          "Unlike periods creating illusion",
          "High target",
          "Leading indicator",
          "Complete card",
        ],
        answer: 0,
        explanationAr: "مقارنة عادلة شرط معنى.",
        explanationEn: "Fair comparison is meaning condition.",
      },
    ],
  },
  {
    slug: "data-sources-import-sql-csv-apis",
    titleAr:
      "مصادر البيانات والاستيراد (Data Sources): CSV وSQL وواجهات بلا فوضى ملفات",
    titleEn: "Data sources and import: CSV, SQL, and APIs without file chaos",
    summaryAr:
      "جلب بيانات من ملفات وقواعد وواجهات برمجية، أنواع اتصال واستيراد وتحديث، وتوثيق مصدر ومالك وموعد.",
    summaryEn:
      "Fetching data from files, databases, and APIs, connection and import types and refresh, and documenting source, owner, and timing.",
    duration: "90 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-sources",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «أسئلة الأعمال والمؤشرات (KPIs): تعريف مقياس لا يختلف عليه اثنان». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 3 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Business questions and KPIs: a metric definition two people cannot dispute”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 3 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "اختيار مصدر بيانات مناسب لسؤال وتحديث.",
      "استيراد CSV بفحص أنواع وفاصل وترميز.",
      "الاتصال بقاعدة SQL باستعلام محدود الأعمدة والصفوف.",
      "شرح واجهة برمجية API ومفاتيح وحدود معدل.",
      "توثيق مصدر ومالك وتحديث وترخيص.",
    ],
    objectivesEn: [
      "Choose a data source fitting question and refresh needs.",
      "Import CSV checking types, separator, and encoding.",
      "Connect to a SQL database with column- and row-limited query.",
      "Explain APIs, keys, and rate limits.",
      "Document source, owner, refresh, and licence.",
    ],
    explanationAr: [
      "مصدر بيانات (Data Source) أصل أرقامك: ملف CSV مرسل، أو قاعدة SQL تشغيلية، أو واجهة API خدمة، أو جدول يدوي. مصدر موثق بمالك وتحديث شرط ثقة لوحة؛ ملف مجهول على سطح مكتب دين مستقبلي.",
      "استيراد (Import) ينسخ بيانات لنموذج BI فيسرع استعلامًا ويحتاج تحديثًا مجدولًا، واتصال مباشر (DirectQuery) يستعلم مصدرًا حيًا فيبطأ أحيانًا ويثقل تشغيلًا. اختر بحجم وتحديث وأداء.",
      "SQL في BI لجلب أعمدة وصفوف لازمة فقط بتصفية تاريخ، لا جدول كامل بملايين صفوف وبيانات حساسة. أقل بيانات لازمة مبدأ أداء وخصوصية معًا.",
      "واجهة برمجية API باب خدمة لطلب بيانات بمفتاح وحدود معدل (Rate Limit). مفتاح سر لا يوضع في ملف مشترك، وردود قد تتغير صيغتها فتوثق إصدارًا وتختبر كسرًا.",
    ],
    explanationEn: [
      "A data source is your numbers' origin: emailed CSV, operational SQL database, service API, or manual table. A documented source with owner and refresh is a dashboard trust condition; a mystery desktop file is future debt.",
      "Import copies data into the BI model, speeding queries and needing scheduled refresh; DirectQuery queries the live source, sometimes slower and loading operations. Choose by volume, freshness, and performance.",
      "SQL in BI fetches only needed columns and rows with date filtering, not a full million-row table with sensitive data. Minimum necessary data is a performance and privacy principle together.",
      "An API is a service door for requesting data with a key and rate limits. Keys are secrets never placed in shared files; response formats can change, so document version and test breakage.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "قراءة CSV نصي بPython وفحص أن المبلغ نص يحتاج تحويلًا.",
            "شرح الأسطر بالترتيب: (1) csv وحدة ملفات مفصولة وStringIO نص كملف. (2) نص CSV بعناوين وصفين. (3) DictReader يقرأ كل صف قاموسًا بعناوينه. (4) نعرض الصفوف والمبلغ بين علامات نصية. (5) int تحول مبلغًا لعدد قبل جمع يعطي 210.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Reading text CSV in Python and seeing amount is text needing conversion.",
            "Line by line: (1) csv module for separated files; StringIO treats text as file. (2) CSV text with headers and two rows. (3) DictReader reads each row as dict by headers. (4) Print rows; amount is quoted text. (5) int converts amount to number before summing to 210.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import csv\nfrom io import StringIO\n\ntext = "city,amount\\nCairo,120\\nGiza,90"\nrows = list(csv.DictReader(StringIO(text)))\nprint(rows)\nprint(sum(int(r["amount"]) for r in rows))',
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput:
            "[{'city': 'Cairo', 'amount': '120'}, {'city': 'Giza', 'amount': '90'}]\n210",
        },
      },
      {
        title: {
          ar: "SQL مصدرًا بلا إثقال تشغيل",
          en: "SQL as source without burdening operations",
        },
        paragraphs: {
          ar: [
            "استعلام مصدر يختار أعمدة لازمة ويصفي تاريخًا ويجمع عند إمكان، وحساب قراءة فقط بصلاحية محدودة. لوحة ثقيلة على قاعدة تشغيل قد تبطئ طلبات عملاء حقيقية.",
            "نسخة تحليلية أو مستودع يفصل تقارير عن تشغيل؛ حتى يتوفر، جدولة تحديث خارج ذروة وحدود صفوف.",
          ],
          en: [
            "Source query selects needed columns, filters dates, aggregates where possible, with read-only limited account. A heavy dashboard on an operational database can slow real customer orders.",
            "An analytical replica or warehouse separates reporting from operations; until then, off-peak refresh scheduling and row limits.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT order_date, city, SUM(amount) AS sales\nFROM orders\nWHERE order_date >= DATE '2026-12-01'\n  AND status = 'completed'\nGROUP BY order_date, city;",
          explanation: {
            ar: "استعلام مصدر محدود ومجمع لتقارير.",
            en: "Limited aggregated source query for reporting.",
          },
          expectedOutput:
            "order_date | city  | sales\n2026-12-01 | Cairo | 120\n2026-12-02 | Giza  | 90",
        },
      },
      {
        title: {
          ar: "API ومفاتيح وحدود وتوثيق مصدر",
          en: "APIs, keys, limits, and source documentation",
        },
        paragraphs: {
          ar: [
            "طلب API قد يرجع صفحات نتائج (Pagination) تحتاج جمعًا كاملًا، وحد معدل يوقف طلبات سريعة. سجل وقت جلب وإصدار واجهة وعدد صفوف متوقع لاكتشاف كسر صامت.",
            "بطاقة مصدر: مالك ونظام وتحديث وترخيص وحساسية واتصال مسؤول. لوحة بلا بطاقة مصدر لا تنشر تنفيذيًا.",
          ],
          en: [
            "API requests may return paginated results needing full collection, and rate limits stop rapid requests. Log fetch time, API version, and expected row count to detect silent breakage.",
            "Source card: owner, system, refresh, licence, sensitivity, and responsible contact. A dashboard without a source card does not publish executively.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Source: Orders database (read-only replica)\nOwner: Sales operations | Refresh: daily 07:00\nRows expected: ~5,000/day | Sensitivity: internal\nLicence: internal use only",
          explanation: {
            ar: "بطاقة مصدر مختصرة للوحة مبيعات.",
            en: "Short source card for a sales dashboard.",
          },
          expectedOutput:
            "Source documented: owner, refresh, rows, sensitivity, licence",
        },
        table: {
          title: {
            ar: "قرار: نوع اتصال",
            en: "Decision: connection type",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "لوحة سريعة وتحديث يومي",
                "استيراد مجدول",
                "أداء وثبات",
              ],
              cellsEn: [
                "Fast dashboard, daily refresh",
                "Scheduled import",
                "Performance and stability",
              ],
            },
            {
              cellsAr: [
                "بيانات حية لحظية ضرورية",
                "اتصال مباشر بحذر",
                "حداثة بثمن أداء",
              ],
              cellsEn: [
                "Live data truly necessary",
                "Direct connection carefully",
                "Freshness at performance cost",
              ],
            },
            {
              cellsAr: [
                "ملف مرسل مرة واحدة",
                "CSV موثق بمصدر وتاريخ",
                "بساطة بلا دين خفي",
              ],
              cellsEn: [
                "One-off emailed file",
                "CSV documented with source and date",
                "Simplicity without hidden debt",
              ],
            },
            {
              cellsAr: [
                "خدمة خارجية بمفتاح",
                "API بحدود وسر محمي",
                "جلب منظم آمن",
              ],
              cellsEn: [
                "External service with key",
                "API with limits and protected secret",
                "Organised safe fetching",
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
          ar: "جدول كامل حساس للوحة صغيرة",
          en: "Full sensitive table for small dashboard",
        },
        body: {
          ar: "أداء وخصوصية ينهاران؛ أقل بيانات لازمة.",
          en: "Performance and privacy collapse; minimum necessary data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مفتاح API في ملف مشترك",
          en: "API key in shared file",
        },
        body: {
          ar: "سر مسرب يفتح خدمة لغير مخولين.",
          en: "Leaked secret opens service to unauthorised parties.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ملف مجهول مصدر يغذي إدارة",
          en: "Mystery file feeding management",
        },
        body: {
          ar: "لا مالك ولا تحديث فلا ثقة ولا إصلاح.",
          en: "No owner or refresh means no trust or repair.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن وخصوصية: بيانات اعتماد المصادر لا تعيش داخل التقرير",
          "en": "Security and privacy: source credentials do not live inside the report"
        },
        "body": {
          "ar": "تقرير يتصل بقاعدة بيانات بحساب مسؤول كامل وكلمة مرور محفوظة داخله قنبلة موقوتة: من يفتح الملف يرث الصلاحية. الصواب حساب قراءة فقط محدود بالجداول اللازمة، وبيانات اعتماد في بوابة أو مخزن أسرار لا في ملف التقرير، ومراجعة دورية لمن يستطيع فتح كل مصدر. أقل صلاحية تكفي هي القاعدة.",
          "en": "A report connecting to a database with a full admin account and a password saved inside it is a time bomb: whoever opens the file inherits the privilege. The right way is a read-only account limited to the needed tables, credentials in a gateway or secrets store rather than the report file, and periodic review of who can open each source. Least privilege is the rule."
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: استعلام محدود",
          en: "Exercise 1: limited query",
        },
        prompt: {
          ar: "اكتب SQL مبيعات مكتملة منذ ديسمبر بأعمدة تاريخ ومدينة ومبلغ.",
          en: "Write SQL for completed sales since December with date, city, amount columns.",
        },
        requirements: {
          ar: ["تصفية تاريخ وحالة."],
          en: ["Date and status filters."],
        },
        hint: {
          ar: "WHERE بتاريخ وحالة.",
          en: "WHERE with date and status.",
        },
        solution: {
          language: "sql",
          code: "SELECT order_date, city, amount\nFROM orders\nWHERE order_date >= DATE '2026-12-01'\n  AND status = 'completed';",
          explanation: {
            ar: "أعمدة وصفوف لازمة فقط.",
            en: "Only needed columns and rows.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: بطاقة مصدر",
          en: "Exercise 2: source card",
        },
        prompt: {
          ar: "اكتب بطاقة مصدر ملف مبيعات شهري بمالك وتحديث وحساسية.",
          en: "Write a source card for monthly sales file with owner, refresh, sensitivity.",
        },
        requirements: {
          ar: ["مالك وتحديث وحساسية."],
          en: ["Owner, refresh, sensitivity."],
        },
        hint: {
          ar: "أربعة أسطر قصيرة.",
          en: "Four short lines.",
        },
        solution: {
          language: "text",
          code: "المصدر: ملف مبيعات نظام الطلبات\nالمالك: عمليات المبيعات | التحديث: شهري يوم 2\nالحساسية: داخلي | الاستخدام: لوحة إدارة فقط",
          explanation: {
            ar: "بطاقة مصدر قابلة تدقيق.",
            en: "Auditable source card.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مصدر موثق بمالك وتحديث شرط ثقة.",
      "استيراد سرعة واتصال مباشر حداثة بثمن.",
      "أقل أعمدة وصفوف لازمة أداء وخصوصية.",
      "مفتاح API سر وحد معدل يحترم.",
      "بطاقة مصدر قبل نشر تنفيذي.",
    ],
    takeawaysEn: [
      "Documented source with owner and refresh is a trust condition.",
      "Import is speed; direct is freshness at a cost.",
      "Minimum columns and rows for performance and privacy.",
      "API keys are secrets; rate limits are respected.",
      "Source card before executive publishing.",
    ],
    glossary: [
      {
        term: "Data source",
        termAr: "مصدر بيانات",
        definition: {
          ar: "أصل أرقام موثق بمالك وتحديث.",
          en: "Documented origin of numbers with owner and refresh.",
        },
      },
      {
        term: "Import",
        termAr: "استيراد",
        definition: {
          ar: "نسخ بيانات لنموذج BI بتحديث مجدول.",
          en: "Copying data into BI model with scheduled refresh.",
        },
      },
      {
        term: "DirectQuery",
        termAr: "اتصال مباشر",
        definition: {
          ar: "استعلام مصدر حي عند كل تفاعل.",
          en: "Querying live source on each interaction.",
        },
      },
      {
        term: "API",
        termAr: "واجهة برمجية",
        definition: {
          ar: "باب خدمة لطلب بيانات بمفتاح وحدود.",
          en: "Service door requesting data with key and limits.",
        },
      },
      {
        term: "Rate limit",
        termAr: "حد معدل",
        definition: {
          ar: "سقف طلبات بفترة لحماية خدمة.",
          en: "Request ceiling per period protecting a service.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — read CSV and convert amount\nimport csv\nfrom io import StringIO\n\ntext = "city,amount\\nCairo,120\\nGiza,90"\nrows = list(csv.DictReader(StringIO(text)))\nprint(rows)\nprint(sum(int(r["amount"]) for r in rows))',
    quiz: [
      {
        questionAr: "لوحة ثقيلة تبطئ قاعدة طلبات تشغيلية. علاج أول؟",
        questionEn:
          "Heavy dashboard slows operational orders database. First remedy?",
        optionsAr: [
          "مزيد رسوم",
          "حذف صلاحيات",
          "نسخة تحليلية أو استعلام محدود وتحديث خارج ذروة",
          "نشر عام",
        ],
        optionsEn: [
          "More charts",
          "Delete permissions",
          "Analytical replica or limited query and off-peak refresh",
          "Public publish",
        ],
        answer: 2,
        explanationAr: "افصل تقارير عن تشغيل.",
        explanationEn: "Separate reporting from operations.",
      },
      {
        questionAr: "مفتاح API ظهر في ملف لوحة مشترك. إجراء؟",
        questionEn: "API key appeared in shared dashboard file. Action?",
        optionsAr: [
          "تجاهله إن كان داخليًا",
          "نشره أوضح",
          "تغيير لون لوحة",
          "تدوير مفتاح فورًا وحمايته سرًا",
        ],
        optionsEn: [
          "Ignore if internal",
          "Publish it clearer",
          "Change dashboard colour",
          "Rotate key immediately and protect as secret",
        ],
        answer: 3,
        explanationAr: "سر مسرب يدور أولًا.",
        explanationEn: "Leaked secret rotates first.",
      },
      {
        questionAr: "تحديث يومي يكفي ولوحة سريعة مطلوبة. اتصال؟",
        questionEn:
          "Daily refresh suffices, fast dashboard needed. Connection?",
        optionsAr: [
          "استيراد مجدول",
          "مباشر لحظي دائمًا",
          "ملف يدوي مجهول",
          "لا تحديث",
        ],
        optionsEn: [
          "Scheduled import",
          "Always live direct",
          "Mystery manual file",
          "No refresh",
        ],
        answer: 0,
        explanationAr: "أداء وثبات بتحديث كافٍ.",
        explanationEn: "Performance and stability with sufficient refresh.",
      },
      {
        questionAr:
          "استعلام مصدر يجلب كل أعمدة عملاء حساسة للوحة مبيعات بمدينة. الخلل؟",
        questionEn:
          "Source query fetches all sensitive customer columns for city sales dashboard. Flaw?",
        optionsAr: [
          "أعمدة قليلة",
          "بيانات زائدة عن لازمة أداء وخصوصية",
          "تجميع صحيح",
          "تحديث يومي",
        ],
        optionsEn: [
          "Too few columns",
          "Excess data beyond need for performance and privacy",
          "Correct aggregation",
          "Daily refresh",
        ],
        answer: 1,
        explanationAr: "أقل بيانات لازمة مبدأ.",
        explanationEn: "Minimum necessary data principle.",
      },
    ],
  },
  {
    slug: "star-schema-fact-dimension-modeling",
    titleAr:
      "النمذجة النجمية (Star Schema): حقائق وأبعاد وعلاقات تصنع لوحات سريعة صحيحة",
    titleEn:
      "Star schema modelling: facts, dimensions, and relationships making fast correct dashboards",
    summaryAr:
      "جدول حقائق طلبات وأبعاد مدينة ومنتج وتاريخ، مفاتيح وعلاقات واحد لكثير، وحبيبية تعلن قبل أي مقياس.",
    summaryEn:
      "Order fact table with city, product, and date dimensions, keys and one-to-many relationships, and grain declared before any measure.",
    duration: "100 دقيقة",
    source: "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «مصادر البيانات والاستيراد (Data Sources): CSV وSQL وواجهات بلا فوضى ملفات». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 4 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Data sources and import: CSV, SQL, and APIs without file chaos”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 4 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "التمييز بين جدول حقائق وجدول بعد.",
      "إعلان حبيبية صف حقائق بدقة.",
      "ربط أبعاد بحقائق بمفاتيح وعلاقات صحيحة الاتجاه.",
      "بناء بعد تاريخ كامل للتحليل الزمني.",
      "كشف علاقة كثير لكثير ومفتاح مكرر.",
    ],
    objectivesEn: [
      "Distinguish fact from dimension tables.",
      "Declare fact-row grain precisely.",
      "Relate dimensions to facts with keys and correct-direction relationships.",
      "Build a complete date dimension for time analysis.",
      "Spot many-to-many relationships and duplicated keys.",
    ],
    explanationAr: [
      "جدول حقائق (Fact Table) أحداث قابلة قياس: طلب بمبلغ وكمية وتاريخ ومفاتيح أبعاد. جدول بعد (Dimension) وصف سياق: مدينة ومنتج وعميل وتاريخ بصف لكل كيان. نجمة لأن حقائق وسط وأبعاد حولها.",
      "حبيبية (Grain) معنى صف واحد: طلب كامل أم بند طلب؟ خلط حبيبيات في جدول واحد يضاعف مجاميع بصمت. أعلنها جملة قبل بناء أي مقياس والتزمها.",
      "علاقة واحد لكثير: مدينة واحدة لطلبات كثيرة، واتجاه تصفية من بعد إلى حقائق عادة. مفتاح بعد مكرر يضاعف حقائق عند ربط؛ فرادة مفتاح بعد شرط سلامة.",
      "بعد تاريخ (Date Dimension) صف لكل يوم بصفات سنة وربع وشهر وأسبوع ويوم عمل وعطلة. بدونه حسابات زمنية كسنة حتى اليوم تصبح هشة ومختلفة بين تقارير.",
    ],
    explanationEn: [
      "A fact table holds measurable events: order with amount, quantity, date, and dimension keys. A dimension table holds descriptive context: city, product, customer, date, one row per entity. A star because facts sit centre with dimensions around.",
      "Grain is what one row means: whole order or order line? Mixing grains in one table silently doubles totals. Declare it in a sentence before building any measure and keep it.",
      "One-to-many relationship: one city to many orders, filter direction usually dimension to facts. Duplicated dimension key multiplies facts on join; dimension-key uniqueness is an integrity condition.",
      "A date dimension has one row per day with year, quarter, month, week, working-day, and holiday attributes. Without it, time calculations such as year-to-date become fragile and inconsistent across reports.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "مخطط نجمي صغير: حقائق وسط وثلاثة أبعاد حولها.",
            "شرح الأسطر بالترتيب: (1) حقائق طلبات بمفاتيح أبعاد ومقاييس مبلغ وكمية. (2) بعد مدينة صف لكل مدينة بمنطقتها. (3) بعد منتج بفئته لتصفية وتجميع. (4) بعد تاريخ بصفات زمنية جاهزة. (5) حبيبية معلنة: صف لكل بند طلب لا طلب كامل.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Small star schema: facts centre, three dimensions around.",
            "Line by line: (1) Order facts with dimension keys and amount and quantity measures. (2) City dimension, one row per city with region. (3) Product dimension with category for filtering and grouping. (4) Date dimension with ready time attributes. (5) Declared grain: row per order line, not whole order.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "FactOrders: order_id | date_key | city_key | product_key | amount | quantity\nDimCity:    city_key | city | region\nDimProduct: product_key | product | category\nDimDate:    date_key | date | month | year | is_working_day\nGrain: one row per order line",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "Star schema: 1 fact + 3 dimensions, grain declared",
        },
      },
      {
        title: {
          ar: "مفاتيح وعلاقات بلا تضخيم",
          en: "Keys and relationships without inflation",
        },
        paragraphs: {
          ar: [
            "مفتاح بديل (Surrogate Key) رقم ثابت لكل كيان بعد يتحمل تغير أسماء. علاقة كثير لكثير بين طلبات ومنتجات تحل بجدول حقائق بنود أو جسر واعٍ لا ربط مباشر غامض.",
            "اتجاه تصفية ثنائي بلا حاجة يصنع حلقات ونتائج غامضة؛ ابدأ أحاديًا من بعد لحقائق وبرر كل استثناء.",
          ],
          en: [
            "A surrogate key is a stable number per dimension entity surviving name changes. Many-to-many between orders and products resolves via order-line facts or a conscious bridge, not a vague direct relation.",
            "Bidirectional filtering without need creates loops and ambiguous results; start single-direction dimension to facts and justify every exception.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "fact_rows = 3\ndim_city_keys = [1, 1, 2]\nprint(len(dim_city_keys), len(set(dim_city_keys)))",
          explanation: {
            ar: "مفتاح مدينة مكرر في بعد يكشف خطر تضخيم.",
            en: "Duplicated city key in dimension reveals inflation risk.",
          },
          expectedOutput: "3 2",
        },
      },
      {
        title: {
          ar: "بعد تاريخ وحبيبية في العمل",
          en: "Date dimension and grain in practice",
        },
        paragraphs: {
          ar: [
            "بعد تاريخ يغطي سنوات تقارير كاملة بلا فجوات، ويميز يوم عمل وعطلة ونهاية أسبوع محلية. حسابات مقارنة فترة تعتمد عليه اعتمادًا كاملًا.",
            "إن كان صف حقائق بند طلب فعدد طلبات يحتاج عدًا مميزًا لمعرف طلب لا عد صفوف؛ حبيبية تحدد صيغة كل مقياس.",
          ],
          en: [
            "Date dimension covers full reporting years without gaps, marking working days, holidays, and local weekends. Period-comparison calculations depend on it entirely.",
            "If fact row is an order line, order count needs distinct count of order id, not row count; grain determines every measure formula.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "order_ids = [101, 101, 102]\nprint(len(order_ids))\nprint(len(set(order_ids)))",
          explanation: {
            ar: "صفوف بنود ثلاث وطلبات مميزة اثنان.",
            en: "Three line rows, two distinct orders.",
          },
          expectedOutput: "3\n2",
        },
        table: {
          title: {
            ar: "قرار: جدول حقائق أم بعد؟",
            en: "Decision: fact or dimension?",
          },
          headers: {
            ar: ["المحتوى", "الجدول", "لماذا"],
            en: ["Content", "Table", "Why"],
          },
          rows: [
            {
              cellsAr: ["مبلغ وكمية حدث طلب", "حقائق", "مقاييس قابلة جمع"],
              cellsEn: [
                "Order amount and quantity event",
                "Fact",
                "Additive measures",
              ],
            },
            {
              cellsAr: ["مدينة ومنطقة وصف", "بعد", "سياق تصفية وتجميع"],
              cellsEn: [
                "City and region description",
                "Dimension",
                "Filter and group context",
              ],
            },
            {
              cellsAr: ["صف لكل يوم بصفات", "بعد تاريخ", "تحليل زمني ثابت"],
              cellsEn: [
                "Row per day with attributes",
                "Date dimension",
                "Stable time analysis",
              ],
            },
            {
              cellsAr: [
                "حالة طلب نصية متكررة",
                "بعد حالة أو مفتاح",
                "تصفية نظيفة بلا تكرار نص",
              ],
              cellsEn: [
                "Repeated order status text",
                "Status dimension or key",
                "Clean filtering without text repetition",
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
          ar: "حبيبية مختلطة في حقائق",
          en: "Mixed grain in facts",
        },
        body: {
          ar: "طلبات وبنود معًا تضاعف مجاميع بصمت.",
          en: "Orders and lines together silently double totals.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مفتاح بعد مكرر",
          en: "Duplicated dimension key",
        },
        body: {
          ar: "ربط يضاعف حقائق وينفخ مقاييس.",
          en: "Join multiplies facts and inflates measures.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "عد صفوف بنود كطلبات",
          en: "Counting line rows as orders",
        },
        body: {
          ar: "حبيبية بند تعني عدًا مميزًا لمعرف طلب.",
          en: "Line grain means distinct count of order id.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حبيبية",
          en: "Exercise 1: grain",
        },
        prompt: {
          ar: "جدول فيه طلب 101 ببندين و102 ببند: حبيبية وعدد طلبات؟",
          en: "Table has order 101 with two lines, 102 with one: grain and order count?",
        },
        requirements: {
          ar: ["صف لكل بند وعد مميز."],
          en: ["Row per line and distinct count."],
        },
        hint: {
          ar: "ثلاثة صفوف وطلبان.",
          en: "Three rows, two orders.",
        },
        solution: {
          language: "text",
          code: "الحبيبية: صف لكل بند طلب. عدد الطلبات 2 بعدّ مميز لمعرف الطلب لا 3 صفوف.",
          explanation: {
            ar: "حبيبية تحدد عدًا.",
            en: "Grain determines counting.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تصنيف جدول",
          en: "Exercise 2: classify table",
        },
        prompt: {
          ar: "جدول منتجات بفئة وسعر قائمة: حقائق أم بعد ولماذا؟",
          en: "Products table with category and list price: fact or dimension, why?",
        },
        requirements: {
          ar: ["وصف كيان بصف لكل منتج."],
          en: ["Entity description, row per product."],
        },
        hint: {
          ar: "بعد منتج.",
          en: "Product dimension.",
        },
        solution: {
          language: "text",
          code: "بعد منتج: صف لكل منتج يصف سياق تصفية وتجميع، لا حدثًا قابل قياس متكررًا.",
          explanation: {
            ar: "وصف كيان بعد.",
            en: "Entity description is dimension.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حقائق أحداث مقاسة وأبعاد سياق وصف.",
      "حبيبية معلنة قبل أي مقياس.",
      "علاقة واحد لكثير وتصفية بعد لحقائق.",
      "بعد تاريخ كامل أساس زمني ثابت.",
      "مفتاح بعد فريد شرط سلامة مجاميع.",
    ],
    takeawaysEn: [
      "Facts are measured events; dimensions are descriptive context.",
      "Grain declared before any measure.",
      "One-to-many, dimension-to-facts filtering.",
      "Complete date dimension is stable time foundation.",
      "Unique dimension key is totals integrity condition.",
    ],
    glossary: [
      {
        term: "Fact table",
        termAr: "جدول حقائق",
        definition: {
          ar: "أحداث بمقاييس ومفاتيح أبعاد.",
          en: "Events with measures and dimension keys.",
        },
      },
      {
        term: "Dimension",
        termAr: "بعد",
        definition: {
          ar: "جدول وصف سياق بصف لكل كيان.",
          en: "Descriptive context table, row per entity.",
        },
      },
      {
        term: "Grain",
        termAr: "حبيبية",
        definition: {
          ar: "معنى صف واحد في جدول حقائق.",
          en: "Meaning of one fact-table row.",
        },
      },
      {
        term: "Surrogate key",
        termAr: "مفتاح بديل",
        definition: {
          ar: "رقم ثابت لكيان يتحمل تغير أسماء.",
          en: "Stable entity number surviving name changes.",
        },
      },
      {
        term: "Date dimension",
        termAr: "بعد تاريخ",
        definition: {
          ar: "صف لكل يوم بصفات زمنية.",
          en: "Row per day with time attributes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — line grain distinct orders\norder_ids = [101, 101, 102]\nprint(len(order_ids))\nprint(len(set(order_ids)))",
    quiz: [
      {
        questionAr: "مجاميع تضاعفت بعد ربط بعد مدينة مكرر المفتاح. السبب؟",
        questionEn:
          "Totals doubled after joining city dimension with duplicated key. Cause?",
        optionsAr: [
          "مقياس صحيح",
          "بعد تاريخ ناقص",
          "لون رسم",
          "مفتاح بعد غير فريد ضاعف حقائق",
        ],
        optionsEn: [
          "Correct measure",
          "Missing date dimension",
          "Chart colour",
          "Non-unique dimension key multiplied facts",
        ],
        answer: 3,
        explanationAr: "فرادة مفتاح بعد شرط.",
        explanationEn: "Dimension-key uniqueness is required.",
      },
      {
        questionAr: "صف حقائق بند طلب وعدد طلبات بعدّ صفوف. الخلل؟",
        questionEn: "Fact row is order line; order count by row count. Flaw?",
        optionsAr: [
          "حبيبية تعني عدًا مميزًا لمعرف طلب",
          "مبلغ خاطئ",
          "مدينة مكررة",
          "لا خلل",
        ],
        optionsEn: [
          "Grain means distinct count of order id",
          "Wrong amount",
          "Duplicated city",
          "No flaw",
        ],
        answer: 0,
        explanationAr: "بنود أكثر من طلبات.",
        explanationEn: "Lines exceed orders.",
      },
      {
        questionAr:
          "حسابات سنة حتى اليوم مختلفة بين تقارير بلا بعد تاريخ. علاج؟",
        questionEn:
          "Year-to-date differs across reports without date dimension. Remedy?",
        optionsAr: [
          "رسوم أكثر",
          "بعد تاريخ كامل موحد",
          "مفاتيح مكررة",
          "حذف تواريخ",
        ],
        optionsEn: [
          "More charts",
          "Complete unified date dimension",
          "Duplicated keys",
          "Delete dates",
        ],
        answer: 1,
        explanationAr: "زمن موحد بصف لكل يوم.",
        explanationEn: "Unified time, row per day.",
      },
      {
        questionAr: "علاقة طلبات بمنتجات كثير لكثير مباشرة غامضة. حل نمذجة؟",
        questionEn:
          "Direct vague many-to-many orders-products. Modelling solution?",
        optionsAr: [
          "تصفية ثنائية عشوائية",
          "حذف منتجات",
          "حقائق بنود طلب أو جسر واعٍ",
          "مجموع يدوي",
        ],
        optionsEn: [
          "Random bidirectional filtering",
          "Delete products",
          "Order-line facts or conscious bridge",
          "Manual total",
        ],
        answer: 2,
        explanationAr: "حبيبية بند تحل علاقة.",
        explanationEn: "Line grain resolves relation.",
      },
    ],
  },
  {
    slug: "data-cleaning-transform-power-query-etl",
    titleAr: "التنظيف والتحويل (Power Query & ETL): خطوات موثقة تعاد كل تحديث",
    titleEn:
      "Cleaning and transformation with Power Query and ETL: documented steps repeated every refresh",
    summaryAr:
      "استخراج وتحويل وتحميل، خطوات Power Query قابلة مراجعة، أنواع ومفقود ومكرر وتوحيد نصوص، وفصل خام عن نظيف.",
    summaryEn:
      "Extract, transform, load; auditable Power Query steps; types, missing, duplicates, and text normalisation; separating raw from clean.",
    duration: "95 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-query/power-query-what-is-power-query",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «النمذجة النجمية (Star Schema): حقائق وأبعاد وعلاقات تصنع لوحات سريعة صحيحة». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 5 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Star schema modelling: facts, dimensions, and relationships making fast correct dashboards”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 5 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "شرح ETL وELT وموضع التحويل.",
      "بناء خطوات تنظيف موثقة تعاد تلقائيًا.",
      "إصلاح أنواع ومفقود ومكرر ونصوص بمعايير.",
      "فصل خام ونظيف وتتبع صفوف مرفوضة.",
      "اختبار تحويل بعدد صفوف وإجماليات.",
    ],
    objectivesEn: [
      "Explain ETL and ELT and where transformation happens.",
      "Build documented cleaning steps repeated automatically.",
      "Fix types, missing, duplicates, and text by criteria.",
      "Separate raw and clean and track rejected rows.",
      "Test transformation with row counts and totals.",
    ],
    explanationAr: [
      "ETL استخراج من مصدر وتحويل تنظيف وتشكيل وتحميل لنموذج، وELT تحميل خام أولًا ثم تحويل داخل مستودع. موضع تحويل قرار حجم وحوكمة وأداة، لكن خطوات موثقة شرط في الحالتين.",
      "Power Query محرر تحويل في Power BI وExcel يسجل كل خطوة قائمة قابلة مراجعة وتعديل وإعادة تشغيل عند تحديث. تنظيف يدوي داخل خلايا لا يعاد ولا يراجع؛ خطوات مسجلة أصل مهني.",
      "أنواع أولًا: مبلغ نص برمز عملة يحول رقمًا، وتاريخ نص يحول تاريخًا بصيغة معلنة، ومفقود يعالج بسبب، ومكرر بمفتاح، ونصوص توحد حالة ومسافات. كل خطوة بعدد صفوف قبل وبعد.",
      "صفوف مرفوضة لا تحذف بصمت: جدول أخطاء بسبب ومالك إصلاح مصدر. خام محفوظ كما وصل، ونظيف مشتق بخطوات؛ إعادة تشغيل من خام تعيد نفس نظيف.",
    ],
    explanationEn: [
      "ETL extracts from source, transforms by cleaning and shaping, and loads to a model; ELT loads raw first then transforms inside a warehouse. Transformation location is a volume, governance, and tool decision, but documented steps are required either way.",
      "Power Query is the transformation editor in Power BI and Excel recording each step in an auditable, editable list re-run on refresh. Manual cell cleaning neither repeats nor audits; recorded steps are a professional asset.",
      "Types first: amount text with currency symbol becomes number, date text becomes date with declared format, missing treated by cause, duplicates by key, text normalised for case and spaces. Every step with row counts before and after.",
      "Rejected rows are not silently deleted: an error table with reason and source-fix owner. Raw is preserved as received; clean is derived by steps; re-running from raw reproduces the same clean.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "خطوات تحويل مسجلة تعاد كل تحديث مع تسوية صفوف.",
            "شرح الأسطر بالترتيب: (1) ترقية أول صف لعناوين أعمدة. (2) تحويل مبلغ لنوع عشري رقمي. (3) قص مسافات وتوحيد حالة مدينة. (4) إزالة مكرر بمفتاح طلب معلن. (5) تصفية مكتمل فقط لجدول نظيف. (6) تسوية صفوف: نظيف ومرفوض يساويان خامًا.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Recorded transformation steps re-run each refresh with row reconciliation.",
            "Line by line: (1) Promote first row to column headers. (2) Change amount to decimal numeric type. (3) Trim spaces and lowercase city. (4) Remove duplicates by declared order key. (5) Filter completed only into clean table. (6) Row reconciliation: clean plus rejected equals raw.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Step 1: Promote headers\nStep 2: Change amount type to decimal\nStep 3: Trim and lowercase city\nStep 4: Remove duplicates by order_id\nStep 5: Filter status = completed\nRows: 1,050 -> 1,000 clean + 50 rejected logged",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "5 documented steps, rows reconciled",
        },
      },
      {
        title: {
          ar: "أنواع ونصوص ومفقود بمعايير",
          en: "Types, text, and missing by criteria",
        },
        paragraphs: {
          ar: [
            "تاريخ بصيغتين يوم/شهر وشهر/يوم في ملف واحد قنبلة صامتة؛ أعلن صيغة مصدر وارفض غامضًا لجدول أخطاء. مبلغ بفواصل آلاف ورمز عملة ينظف بقاعدة موثقة لا حذف عشوائي.",
            "مفقود مدينة قد يصبح «غير معروف» فئة صريحة للوحة، ومفقود مبلغ قد يرفض صفًا؛ علاج بحسب معنى لا زر واحد لكل مفقود.",
          ],
          en: [
            "Dates in two formats day/month and month/day in one file are a silent bomb; declare source format and reject ambiguous to error table. Amounts with thousand separators and currency symbols clean by documented rule, not random deletion.",
            "Missing city may become explicit “unknown” category for dashboard; missing amount may reject the row; remedy by meaning, not one button for all missing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\n\ns = pd.Series([" Cairo ", "cairo", "GIZA"])\nprint(s.str.strip().str.lower().tolist())',
          explanation: {
            ar: "توحيد نص مدينة بمسافات وحالة.",
            en: "Normalising city text spaces and case.",
          },
          expectedOutput: "['cairo', 'cairo', 'giza']",
        },
      },
      {
        title: {
          ar: "تسوية واختبار تحويل",
          en: "Reconciliation and transformation testing",
        },
        paragraphs: {
          ar: [
            "بعد تحويل: صفوف نظيفة زائد مرفوضة تساوي خامًا، وإجمالي مبلغ نظيف زائد مرفوض يساوي خامًا. اختلاف بلا تفسير يعني فقدانًا صامتًا يوقف نشرًا.",
            "اختبر تحديثًا بملف شهر جديد صغير قبل اعتماد: أعمدة جديدة أو أنواع متغيرة يجب أن تفشل بصوت عالٍ لا تنتج لوحة ناقصة صامتة.",
          ],
          en: [
            "After transformation: clean plus rejected rows equal raw; clean plus rejected amount totals equal raw. Unexplained difference means silent loss stopping publication.",
            "Test refresh with a small new-month file before adoption: new columns or changed types should fail loudly, not produce a silently incomplete dashboard.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "raw_rows, clean_rows, rejected = 1050, 1000, 50\nprint(clean_rows + rejected == raw_rows)",
          explanation: {
            ar: "تسوية صفوف تحويل كاملة.",
            en: "Complete transformation row reconciliation.",
          },
          expectedOutput: "True",
        },
        table: {
          title: {
            ar: "قرار: علاج صف مشكل",
            en: "Decision: treating a problem row",
          },
          headers: {
            ar: ["المشكلة", "العلاج", "لماذا"],
            en: ["Problem", "Remedy", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مبلغ مفقود بطلب مكتمل",
                "رفض موثق لجدول أخطاء",
                "مقياس بلا قيمة يفسد إجمالي",
              ],
              cellsEn: [
                "Missing amount on completed order",
                "Documented reject to error table",
                "Valueless measure corrupts total",
              ],
            },
            {
              cellsAr: [
                "مدينة مفقودة",
                "فئة غير معروف صريحة",
                "رؤية حجم مشكلة",
              ],
              cellsEn: [
                "Missing city",
                "Explicit unknown category",
                "See problem size",
              ],
            },
            {
              cellsAr: ["طلب مكرر بنفس معرف", "إبقاء واحد بمفتاح", "منع تضخيم"],
              cellsEn: [
                "Duplicate order same id",
                "Keep one by key",
                "Prevent inflation",
              ],
            },
            {
              cellsAr: [
                "تاريخ غامض الصيغة",
                "رفض حتى إعلان مصدر",
                "منع شهر ويوم متبادلين",
              ],
              cellsEn: [
                "Ambiguous date format",
                "Reject until source declares",
                "Prevent swapped month and day",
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
          ar: "تنظيف يدوي داخل خلايا",
          en: "Manual cleaning inside cells",
        },
        body: {
          ar: "لا يعاد تحديثًا ولا يراجع خطأ.",
          en: "Neither repeats on refresh nor audits error.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حذف مرفوض بصمت",
          en: "Silently deleting rejects",
        },
        body: {
          ar: "مصدر لا يصلح ومجاميع تنقص بلا تفسير.",
          en: "Source never fixed and totals shrink unexplained.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "صيغة تاريخ غامضة مقبولة",
          en: "Accepting ambiguous date format",
        },
        body: {
          ar: "يوم وشهر يتبادلان فيفسد زمنًا.",
          en: "Day and month swap, corrupting time.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تسوية صفوف",
          en: "Exercise 1: row reconciliation",
        },
        prompt: {
          ar: "خام 2000 ونظيف 1950: مرفوض متوقع؟",
          en: "Raw 2000, clean 1950: expected rejected?",
        },
        requirements: {
          ar: ["فرق خام ونظيف."],
          en: ["Raw minus clean."],
        },
        hint: {
          ar: "50.",
          en: "50.",
        },
        solution: {
          language: "python",
          code: "print(2000 - 1950)",
          explanation: {
            ar: "مرفوض 50 صفًا يوثق.",
            en: "50 rejected rows documented.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خطوة موثقة",
          en: "Exercise 2: documented step",
        },
        prompt: {
          ar: "اكتب خطوة توحيد مدينة كقاعدة قابلة إعادة تشغيل.",
          en: "Write city normalisation as a re-runnable rule.",
        },
        requirements: {
          ar: ["قص مسافات وحالة موحدة."],
          en: ["Trim spaces and unify case."],
        },
        hint: {
          ar: "trim ثم lower.",
          en: "trim then lower.",
        },
        solution: {
          language: "text",
          code: "city_clean = lower(trim(city)) لكل صف عند كل تحديث، مع عدّ قيم قبل وبعد.",
          explanation: {
            ar: "قاعدة تعاد تلقائيًا.",
            en: "Rule repeats automatically.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ETL أو ELT خطوات موثقة شرط ثقة.",
      "Power Query يسجل تحويلًا يعاد تحديثًا.",
      "أنواع ومفقود ومكرر بمعايير معنى.",
      "مرفوض موثق لا محذوف بصمت.",
      "تسوية صفوف وإجماليات قبل نشر.",
    ],
    takeawaysEn: [
      "ETL or ELT, documented steps are a trust condition.",
      "Power Query records transformation re-run on refresh.",
      "Types, missing, duplicates by meaning criteria.",
      "Rejects documented, not silently deleted.",
      "Row and total reconciliation before publishing.",
    ],
    glossary: [
      {
        term: "ETL",
        termAr: "استخراج تحويل تحميل",
        definition: {
          ar: "جلب وتنظيف وتشكيل ثم تحميل نموذج.",
          en: "Extract, clean and shape, then load model.",
        },
      },
      {
        term: "Power Query",
        termAr: "محرر تحويل",
        definition: {
          ar: "أداة خطوات تنظيف مسجلة في Power BI وExcel.",
          en: "Recorded cleaning-step tool in Power BI and Excel.",
        },
      },
      {
        term: "Rejected rows",
        termAr: "صفوف مرفوضة",
        definition: {
          ar: "صفوف فشلت قاعدة ووثقت بسبب.",
          en: "Rows failing a rule, documented with reason.",
        },
      },
      {
        term: "Reconciliation",
        termAr: "تسوية",
        definition: {
          ar: "مطابقة صفوف وإجماليات خام ونظيف ومرفوض.",
          en: "Matching raw, clean, and rejected rows and totals.",
        },
      },
      {
        term: "Raw data",
        termAr: "بيانات خام",
        definition: {
          ar: "كما وصلت من مصدر بلا تعديل.",
          en: "As received from source, unmodified.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — city text normalisation\nimport pandas as pd\n\ns = pd.Series([" Cairo ", "cairo", "GIZA"])\nprint(s.str.strip().str.lower().tolist())',
    quiz: [
      {
        questionAr: "تنظيف شهري يدوي داخل خلايا يستغرق يومًا ويخطئ. علاج مهني؟",
        questionEn:
          "Monthly manual cell cleaning takes a day and errs. Professional remedy?",
        optionsAr: [
          "خطوات Power Query مسجلة تعاد تحديثًا",
          "مزيد انتباه فقط",
          "حذف ملف",
          "لوحة أجمل",
        ],
        optionsEn: [
          "Recorded Power Query steps re-run on refresh",
          "More attention only",
          "Delete file",
          "Prettier dashboard",
        ],
        answer: 0,
        explanationAr: "تحويل موثق قابل إعادة تشغيل.",
        explanationEn: "Documented re-runnable transformation.",
      },
      {
        questionAr: "صفوف مرفوضة حذفت بصمت ونقص إجمالي. الخلل؟",
        questionEn: "Rejected rows silently deleted and total shrank. Flaw?",
        optionsAr: [
          "تنظيف سريع",
          "لا تسوية ولا إصلاح مصدر",
          "مفتاح صحيح",
          "نوع رقمي",
        ],
        optionsEn: [
          "Fast cleaning",
          "No reconciliation or source fix",
          "Correct key",
          "Numeric type",
        ],
        answer: 1,
        explanationAr: "مرفوض يوثق ويسوى.",
        explanationEn: "Rejects are documented and reconciled.",
      },
      {
        questionAr: "تواريخ بصيغتين غامضتين في مصدر واحد. قرار؟",
        questionEn: "Dates in two ambiguous formats in one source. Decision?",
        optionsAr: [
          "تخمين لكل صف",
          "حذف تواريخ",
          "إعلان صيغة ورفض غامض حتى وضوح",
          "فرز نصي",
        ],
        optionsEn: [
          "Guess per row",
          "Delete dates",
          "Declare format and reject ambiguous until clear",
          "Text sort",
        ],
        answer: 2,
        explanationAr: "تبادل يوم وشهر يفسد زمنًا.",
        explanationEn: "Day-month swap corrupts time.",
      },
      {
        questionAr: "مدينة مفقودة في 8% طلبات. علاج لوحة؟",
        questionEn: "City missing in 8% of orders. Dashboard remedy?",
        optionsAr: [
          "حذف صامت",
          "توزيع عشوائي",
          "إخفاء عمود",
          "فئة غير معروف صريحة بحجم ظاهر",
        ],
        optionsEn: [
          "Silent deletion",
          "Random allocation",
          "Hide column",
          "Explicit unknown category with visible size",
        ],
        answer: 3,
        explanationAr: "رؤية مشكلة أول إصلاحها.",
        explanationEn: "Seeing problem is first fix.",
      },
    ],
  },
  {
    slug: "dax-measures-calculated-columns-filter-context",
    titleAr:
      "حسابات DAX والمقاييس (DAX Measures): سياق تصفية يصنع الرقم الصحيح",
    titleEn:
      "DAX calculations and measures: filter context making the right number",
    summaryAr:
      "مقياس مقابل عمود محسوب، سياق صف وتصفية، CALCULATE وDIVIDE وذكاء زمني، وأخطاء مجاميع لا تتطابق.",
    summaryEn:
      "Measure versus calculated column, row and filter context, CALCULATE and DIVIDE and time intelligence, and totals that do not add up.",
    duration: "105 دقيقة",
    source: "https://learn.microsoft.com/en-us/dax/dax-overview",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «التنظيف والتحويل (Power Query & ETL): خطوات موثقة تعاد كل تحديث». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 6 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Cleaning and transformation with Power Query and ETL: documented steps repeated every refresh”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 6 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "التمييز بين مقياس وعمود محسوب بموضع وذاكرة.",
      "شرح سياق تصفية أثره على نفس مقياس بمرشحات مختلفة.",
      "كتابة مقاييس مبيعات وهامش ومتوسط آمنة قسمة.",
      "استخدام CALCULATE لتعديل تصفية بوعي.",
      "تشخيص مجموع لا يساوي جمع صفوف ظاهرة.",
    ],
    objectivesEn: [
      "Distinguish measure from calculated column by placement and memory.",
      "Explain filter context effect on same measure under different filters.",
      "Write sales, margin, and safe-division average measures.",
      "Use CALCULATE to modify filters consciously.",
      "Diagnose a total not equalling visible row sum.",
    ],
    explanationAr: [
      "DAX لغة حسابات Power BI. مقياس (Measure) يحسب عند الاستعلام بسياق تصفية اللوحة، وعمود محسوب (Calculated Column) يحسب لكل صف عند تحديث ويخزن. مبيعات إجمالية مقياس، وفئة سعر لكل منتج عمود غالبًا.",
      "سياق تصفية (Filter Context) مرشحات رسم وصفحة وصف جدول تحدد صفوف حساب مقياس. نفس مقياس مبيعات يعطي قاهرة في صف وجيزة في آخر وإجماليًا في بطاقة؛ ليس خطأ بل سياقًا.",
      "DIVIDE تقسم بأمان عند مقام صفر فتعيد بديلًا بدل خطأ. نسبة هامش مقياس مقياسين لا متوسط نسب صفوف؛ جمع نسب ومتوسطها بلا أوزان خطأ شائع.",
      "CALCULATE تعدل سياق تصفية: مبيعات مدينة ثابتة رغم مرشح، أو سنة حتى اليوم بذكاء زمني. قوتها خطورتها؛ كل تعديل يوثق بتعريف مقياس واسم واضح.",
    ],
    explanationEn: [
      "DAX is Power BI's calculation language. A measure computes at query time in dashboard filter context; a calculated column computes per row at refresh and stores. Total sales is a measure; price category per product is usually a column.",
      "Filter context is chart, page, and table-row filters determining rows in a measure calculation. Same sales measure gives Cairo in one row, Giza in another, total in a card; not error but context.",
      "DIVIDE divides safely at zero denominator returning an alternative instead of error. Margin percentage is a measure of two measures, not average of row percentages; unweighted averaging of percentages is a common error.",
      "CALCULATE modifies filter context: fixed-city sales despite a filter, or year-to-date with time intelligence. Its power is its danger; every modification is documented in metric definition and clear name.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "ثلاثة مقاييس DAX تتغير نتيجتها بسياق تصفية الرسم.",
            "شرح الأسطر بالترتيب: (1) مقياس مبيعات يجمع مبلغ حقائق في سياق تصفية حالي. (2) عدد طلبات يعد صفوف حقائق بسياقه، وحبيبيته بند أو طلب تحدد معناه. (3) متوسط طلب يقسم مقياسين بـDIVIDE آمنة عند صفر.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Three DAX measures whose result changes with chart filter context.",
            "Line by line: (1) Sales measure sums fact amount in current filter context. (2) Order count counts fact rows in context; grain determines meaning. (3) Average order divides two measures with safe DIVIDE at zero.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "dax",
          snippet:
            "Total Sales = SUM(FactOrders[amount])\nOrder Count = COUNTROWS(FactOrders)\nAverage Order = DIVIDE([Total Sales], [Order Count])",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "Cairo row: 270 · Giza row: 90 · Card total: 360",
        },
      },
      {
        title: {
          ar: "CALCULATE وذكاء زمني بوعي",
          en: "CALCULATE and time intelligence consciously",
        },
        paragraphs: {
          ar: [
            "مبيعات سنة حتى اليوم تحتاج بعد تاريخ متصل وعلاقة سليمة ودالة زمنية. مرشح مدينة يبقى ومرشح تاريخ يستبدل بنطاق سنة؛ فهم ما يبقى وما يستبدل جوهر CALCULATE.",
            "مقياس يزيل مرشح مدينة لمقارنة مدينة بإجمالي كل المدن يسمى بوضوح «مبيعات كل المدن» حتى لا يفاجأ قارئ بتجاهل مرشحه.",
          ],
          en: [
            "Year-to-date sales need a contiguous date dimension, sound relationship, and time function. City filter stays while date filter is replaced by year range; understanding what stays and what is replaced is CALCULATE's core.",
            "A measure removing city filter to compare a city with all-city total is named clearly “all-city sales” so readers are not surprised their filter is ignored.",
          ],
        },
        code: {
          language: "dax",
          snippet:
            "Sales YTD =\nCALCULATE(\n    [Total Sales],\n    DATESYTD(DimDate[date])\n)",
          explanation: {
            ar: "مبيعات سنة حتى اليوم ببعد تاريخ.",
            en: "Year-to-date sales with date dimension.",
          },
          expectedOutput:
            "With June selected: sales from Jan 1 to June end in current city filter",
        },
      },
      {
        title: {
          ar: "مجاميع لا تتطابق ونسب موزونة",
          en: "Totals not adding up and weighted percentages",
        },
        paragraphs: {
          ar: [
            "مجموع جدول قد لا يساوي جمع صفوف ظاهرة لأن مقياسًا غير جمعي كعدد عملاء مميزين: عميل بمدينتين يعد مرة إجماليًا ومرة بكل مدينة. ليس خطأ بل عد مميز يشرح بملاحظة.",
            "هامش إجمالي ربح كلي على مبيعات كلية، لا متوسط هوامش منتجات؛ منتج صغير بهامش عالٍ لا يساوي كبيرًا.",
          ],
          en: [
            "A table total may not equal visible row sum because a measure is non-additive such as distinct customers: a customer in two cities counts once in total and once per city. Not error but distinct counting explained by note.",
            "Overall margin is total profit over total sales, not average of product margins; a small high-margin product does not equal a large one.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "products = [(1000, 100), (100, 50)]\ntotal_margin = sum(p for s, p in products) / sum(s for s, p in products)\nprint(round(total_margin, 3))",
          explanation: {
            ar: "هامش موزون بمبيعات لا متوسط نسب.",
            en: "Sales-weighted margin, not average of percentages.",
          },
          expectedOutput: "0.136",
        },
        table: {
          title: {
            ar: "قرار: مقياس أم عمود؟",
            en: "Decision: measure or column?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "إجمالي يتغير بمرشحات لوحة",
                "مقياس",
                "سياق تصفية عند استعلام",
              ],
              cellsEn: [
                "Total changing with dashboard filters",
                "Measure",
                "Filter context at query",
              ],
            },
            {
              cellsAr: [
                "فئة ثابتة لكل منتج للتصفية",
                "عمود محسوب أو بعد",
                "قيمة صف مخزنة",
              ],
              cellsEn: [
                "Fixed category per product for filtering",
                "Calculated column or dimension",
                "Stored row value",
              ],
            },
            {
              cellsAr: [
                "نسبة هامش إجمالية",
                "مقياس مقياسين DIVIDE",
                "وزن صحيح وأمان صفر",
              ],
              cellsEn: [
                "Overall margin percentage",
                "Measure of two measures with DIVIDE",
                "Correct weighting, zero safety",
              ],
            },
            {
              cellsAr: [
                "عدد عملاء مميزين",
                "مقياس عد مميز",
                "غير جمعي عبر مدن",
              ],
              cellsEn: [
                "Distinct customers",
                "Distinct-count measure",
                "Non-additive across cities",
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
          ar: "متوسط نسب بلا أوزان",
          en: "Unweighted average of percentages",
        },
        body: {
          ar: "منتج صغير يساوي كبيرًا فيفسد هامشًا.",
          en: "Small product equals large, corrupting margin.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "عمود محسوب لكل إجمالي",
          en: "Calculated column for every total",
        },
        body: {
          ar: "ذاكرة وتحديث بلا سياق تصفية صحيح.",
          en: "Memory and refresh without correct filter context.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "CALCULATE يزيل مرشحًا بصمت",
          en: "CALCULATE silently removing a filter",
        },
        body: {
          ar: "قارئ يظن مرشحه يعمل؛ اسم وتعريف واضحان.",
          en: "Reader thinks filter works; clear name and definition required.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مقياس هامش",
          en: "Exercise 1: margin measure",
        },
        prompt: {
          ar: "اكتب DAX هامش من مقياسي ربح ومبيعات بقسمة آمنة.",
          en: "Write DAX margin from profit and sales measures with safe division.",
        },
        requirements: {
          ar: ["DIVIDE ومقياسان."],
          en: ["DIVIDE and two measures."],
        },
        hint: {
          ar: "DIVIDE([Profit], [Total Sales])",
          en: "DIVIDE([Profit], [Total Sales])",
        },
        solution: {
          language: "dax",
          code: "Margin % = DIVIDE([Total Profit], [Total Sales])",
          explanation: {
            ar: "هامش موزون آمن صفر.",
            en: "Weighted margin, zero-safe.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: عد مميز",
          en: "Exercise 2: distinct count",
        },
        prompt: {
          ar: "عميل اشترى بمدينتين: كم يعد بكل مدينة وإجماليًا؟",
          en: "Customer bought in two cities: count per city and total?",
        },
        requirements: {
          ar: ["غير جمعي."],
          en: ["Non-additive."],
        },
        hint: {
          ar: "واحد بكل مدينة وواحد إجمالي.",
          en: "One per city, one total.",
        },
        solution: {
          language: "text",
          code: "يعد مرة في كل مدينة ومرة واحدة في الإجمالي، فلا يساوي مجموع الصفوف الإجمالي.",
          explanation: {
            ar: "عد مميز غير جمعي.",
            en: "Distinct count is non-additive.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مقياس بسياق تصفية وعمود بقيمة صف.",
      "نفس مقياس أرقام مختلفة بمرشحات مختلفة.",
      "DIVIDE قسمة آمنة وهامش موزون.",
      "CALCULATE تعديل سياق يوثق باسم واضح.",
      "عد مميز غير جمعي يشرح بملاحظة.",
    ],
    takeawaysEn: [
      "Measure by filter context; column by row value.",
      "Same measure, different numbers under different filters.",
      "DIVIDE is safe division; margin is weighted.",
      "CALCULATE modifies context, documented by clear name.",
      "Non-additive distinct count is explained by note.",
    ],
    glossary: [
      {
        term: "DAX",
        termAr: "لغة حسابات Power BI",
        definition: {
          ar: "صيغ مقاييس وأعمدة بسياق تصفية.",
          en: "Measure and column formulas with filter context.",
        },
      },
      {
        term: "Measure",
        termAr: "مقياس",
        definition: {
          ar: "حساب عند استعلام بسياق مرشحات.",
          en: "Calculation at query in filter context.",
        },
      },
      {
        term: "Calculated column",
        termAr: "عمود محسوب",
        definition: {
          ar: "قيمة لكل صف تحسب وتخزن تحديثًا.",
          en: "Per-row value computed and stored at refresh.",
        },
      },
      {
        term: "Filter context",
        termAr: "سياق تصفية",
        definition: {
          ar: "مرشحات تحدد صفوف حساب مقياس.",
          en: "Filters determining rows in measure calculation.",
        },
      },
      {
        term: "CALCULATE",
        termAr: "حساب بسياق معدل",
        definition: {
          ar: "دالة تعدل مرشحات حساب مقياس.",
          en: "Function modifying filters for a measure calculation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Total Sales = SUM(FactOrders[amount])\nOrder Count = COUNTROWS(FactOrders)\nAverage Order = DIVIDE([Total Sales], [Order Count])",
    quiz: [
      {
        questionAr: "نفس مقياس مبيعات 270 بقاهرة و360 ببطاقة. تفسير؟",
        questionEn:
          "Same sales measure 270 for Cairo and 360 in card. Interpretation?",
        optionsAr: [
          "مقياس مكسور",
          "سياق تصفية مختلف لا خطأ",
          "بيانات مكررة حتمًا",
          "عمود محسوب",
        ],
        optionsEn: [
          "Broken measure",
          "Different filter context, not error",
          "Certain duplicate data",
          "Calculated column",
        ],
        answer: 1,
        explanationAr: "مرشح مدينة يحدد صفوف حساب.",
        explanationEn: "City filter determines calculation rows.",
      },
      {
        questionAr: "هامش منتجين متوسط نسبتيهما بلا أوزان. الخلل؟",
        questionEn:
          "Margin of two products as unweighted average of percentages. Flaw?",
        optionsAr: [
          "DIVIDE ممنوعة",
          "سياق تصفية",
          "صغير يساوي كبيرًا؛ هامش كلي ربح على مبيعات",
          "بعد تاريخ",
        ],
        optionsEn: [
          "DIVIDE forbidden",
          "Filter context",
          "Small equals large; overall margin is profit over sales",
          "Date dimension",
        ],
        answer: 2,
        explanationAr: "نسب توزن بمقاماتها.",
        explanationEn: "Percentages weight by denominators.",
      },
      {
        questionAr: "عدد عملاء مميزين بمدن مجموعه أكبر من إجمالي. السبب؟",
        questionEn: "Distinct customers by city sum exceeds total. Cause?",
        optionsAr: [
          "خطأ جمع حتمي",
          "مفتاح مكرر دائمًا",
          "مرشح خفي",
          "عميل بمدن عدة يعد مرة إجماليًا",
        ],
        optionsEn: [
          "Certain sum error",
          "Always duplicated key",
          "Hidden filter",
          "Customer in several cities counts once in total",
        ],
        answer: 3,
        explanationAr: "عد مميز غير جمعي.",
        explanationEn: "Distinct count is non-additive.",
      },
      {
        questionAr: "مقياس يتجاهل مرشح مدينة بلا اسم واضح. خطر؟",
        questionEn: "Measure ignores city filter without clear name. Risk?",
        optionsAr: [
          "قارئ يفاجأ برقم لا يستجيب لمرشحه",
          "سرعة زائدة",
          "هامش موزون",
          "بعد تاريخ",
        ],
        optionsEn: [
          "Reader surprised by number not responding to filter",
          "Excess speed",
          "Weighted margin",
          "Date dimension",
        ],
        answer: 0,
        explanationAr: "تعديل سياق يوثق ويسمى.",
        explanationEn: "Context modification is documented and named.",
      },
    ],
  },
  {
    slug: "dashboard-design-visual-ux-story",
    titleAr:
      "تصميم اللوحات وتجربة بصرية (Dashboard Design): صفحة تجيب في ثلاثين ثانية",
    titleEn:
      "Dashboard design and visual UX: a page answering in thirty seconds",
    summaryAr:
      "تخطيط هرمي وبطاقات ورسوم ومرشحات، ألوان وإتاحة، وتفاصيل عند طلب، واختبار لوحة بمستخدم حقيقي.",
    summaryEn:
      "Hierarchical layout, cards, charts, and filters, colour and accessibility, details on demand, and testing a dashboard with a real user.",
    duration: "90 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «حسابات DAX والمقاييس (DAX Measures): سياق تصفية يصنع الرقم الصحيح». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 7 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “DAX calculations and measures: filter context making the right number”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 7 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "تخطيط لوحة هرمي من مؤشر رئيسي لتفاصيل.",
      "اختيار رسوم بأسئلة ومقارنات صحيحة.",
      "تصميم مرشحات وتفاعلات متوقعة بلا مفاجآت.",
      "ألوان وإتاحة ووسوم مباشرة مقروءة.",
      "اختبار لوحة بمهمة مستخدم وقياس زمن إجابة.",
    ],
    objectivesEn: [
      "Lay out a dashboard hierarchically from headline KPI to details.",
      "Choose charts by correct questions and comparisons.",
      "Design filters and interactions predictably without surprises.",
      "Readable colour, accessibility, and direct labels.",
      "Test a dashboard with a user task and measure answer time.",
    ],
    explanationAr: [
      "لوحة جيدة تجيب سؤالها الرئيسي في ثلاثين ثانية: مؤشرات عليا بهدف ومقارنة، ثم رسوم تفسير بمدينة وزمن، ثم جدول تفاصيل عند طلب. هرمية بصرية تقود عينًا من أهم لأقل.",
      "كل رسم سؤال واحد: أعمدة مقارنة فئات، وخط اتجاه زمن، وشريط هدف، وجدول تفاصيل دقيقة. رسم دائري بفئات كثيرة وزوايا متقاربة يضعف مقارنة؛ أعمدة مرتبة أوضح.",
      "مرشحات (Filters) وتقطيع (Slicers) بأسماء واضحة وحالة افتراضية معلنة وتفاعلات متوقعة: نقر مدينة يصفي رسومًا مرتبطة ويظهر أثره. تفاعل خفي يفاجئ قارئًا برقم تغير بلا سبب ظاهر.",
      "لون للمعنى لا زخرفة: لون مميز لرسالة ورمادي لباقي، وأحمر وأخضر مع وسوم وأشكال لعمى ألوان. عنوان رسالة وفترة ومصدر وتحديث على كل لوحة منشورة.",
    ],
    explanationEn: [
      "A good dashboard answers its main question in thirty seconds: top KPIs with target and comparison, then explanatory charts by city and time, then detail table on demand. Visual hierarchy guides the eye from most to least important.",
      "Each chart one question: bars compare categories, line shows time trend, bullet shows target, table gives precise details. A pie with many similar angles weakens comparison; sorted bars are clearer.",
      "Filters and slicers have clear names, declared default state, and predictable interactions: clicking a city filters related charts and shows its effect. Hidden interaction surprises readers with numbers changing for no visible reason.",
      "Colour for meaning, not decoration: accent for message, grey for rest, red and green with labels and shapes for colour blindness. Message title, period, source, and refresh time on every published dashboard.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "تخطيط لوحة هرمي من عنوان رسالة لتفاصيل ومصدر.",
            "شرح الأسطر بالترتيب: (1) عنوان يقول رسالة وهدفًا لا اسم تقرير فقط. (2) بطاقات عليا بمؤشرات رئيسية وهدف ومتوسط. (3) رسوم وسطى تفسير بمدينة وزمن. (4) تفاصيل عند طلب ومصدر ووقت تحديث لثقة.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Hierarchical dashboard layout from message title to details and source.",
            "Line by line: (1) Title states message and target, not only report name. (2) Top cards with headline KPIs, target, and average. (3) Middle explanatory charts by city and time. (4) Details on demand plus source and refresh time for trust.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Title: Sales below target this week (360 vs 400)\nTop cards: Sales 360 | Target 90% | Orders 3 | Avg order 120\nMiddle: Bar by city (Cairo 270, Giza 90) | Line by day\nBottom: Detail table on demand | Source + refreshed 08:00",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "Dashboard answers headline in 30 seconds",
        },
      },
      {
        title: {
          ar: "مرشحات وتفاعل متوقع",
          en: "Filters and predictable interaction",
        },
        paragraphs: {
          ar: [
            "مرشح تاريخ افتراضي «آخر 7 أيام» يعلن بعنوان، وزر إعادة تعيين واضح. مقطع مدينة مختار يظهر شارة مرشح نشط حتى لا يقرأ رقم جزئي كإجمالي.",
            "صفحات تفاصيل تنقيب (Drillthrough) من مدينة لطلباتها بسياق محفوظ وزر عودة؛ تنقيب بلا سياق يضيع قارئًا.",
          ],
          en: [
            "Default date filter “last 7 days” is declared in title, with clear reset button. Selected city slicer shows active-filter badge so partial numbers are not read as totals.",
            "Drillthrough detail pages from city to its orders preserve context with back button; drillthrough without context loses readers.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Filters: Last 7 days (default) | City: All\nActive filter badge: City = Cairo [x clear]\nDrillthrough: Cairo -> orders detail (context kept)",
          explanation: {
            ar: "مرشحات معلنة وشارة نشطة وتنقيب بسياق.",
            en: "Declared filters, active badge, contextual drillthrough.",
          },
          expectedOutput: "Reader always knows what numbers include",
        },
      },
      {
        title: {
          ar: "اختبار مستخدم وإتاحة",
          en: "User testing and accessibility",
        },
        paragraphs: {
          ar: [
            "اعط مستخدمًا مهمة: «أي مدينة تحتاج دعمًا ولماذا؟» وقس زمن إجابة وأخطاء تفسير. لوحة تعجب مصممها وتفشل مهمة مستخدمها تحتاج إعادة تصميم لا شرحًا أطول.",
            "تباين نص كافٍ وخط مقروء ووسوم مباشرة وبديل جدولي لقارئ شاشة. إتاحة جزء جودة لا زينة امتثال.",
          ],
          en: [
            "Give a user a task: “Which city needs support and why?” Measure answer time and interpretation errors. A dashboard pleasing its designer but failing user tasks needs redesign, not longer explanation.",
            "Sufficient text contrast, readable font, direct labels, and table alternative for screen readers. Accessibility is quality, not compliance decoration.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'tasks = [("find lagging city", 18), ("explain target gap", 25), ("open detail", 40)]\nfor name, seconds in tasks:\n    print(name, seconds, seconds <= 30)',
          explanation: {
            ar: "مهام مستخدم بزمن إجابة وحد ثلاثين ثانية.",
            en: "User tasks with answer time and thirty-second limit.",
          },
          expectedOutput:
            "find lagging city 18 True\nexplain target gap 25 True\nopen detail 40 False",
        },
        table: {
          title: {
            ar: "قرار: عنصر لوحة",
            en: "Decision: dashboard element",
          },
          headers: {
            ar: ["السؤال", "العنصر", "لماذا"],
            en: ["Question", "Element", "Why"],
          },
          rows: [
            {
              cellsAr: ["هل نحن على هدف؟", "بطاقة بهدف ومقارنة", "إجابة فورية"],
              cellsEn: [
                "Are we on target?",
                "Card with target and comparison",
                "Instant answer",
              ],
            },
            {
              cellsAr: ["أي مدينة تقود؟", "أعمدة مرتبة موسومة", "مقارنة دقيقة"],
              cellsEn: [
                "Which city leads?",
                "Sorted labelled bars",
                "Precise comparison",
              ],
            },
            {
              cellsAr: ["كيف اتجاه زمن؟", "خط بفترة معلنة", "اتجاه وموسمية"],
              cellsEn: [
                "Time trend?",
                "Line with declared period",
                "Trend and seasonality",
              ],
            },
            {
              cellsAr: [
                "ما طلبات مدينة؟",
                "جدول تنقيب بسياق",
                "تفاصيل عند طلب",
              ],
              cellsEn: [
                "City orders?",
                "Contextual drillthrough table",
                "Details on demand",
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
          ar: "مرشح نشط خفي",
          en: "Hidden active filter",
        },
        body: {
          ar: "رقم جزئي يقرأ إجماليًا فيضلل قرارًا.",
          en: "Partial number read as total, misleading decision.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ألوان زخرفة بلا معنى",
          en: "Decorative colour without meaning",
        },
        body: {
          ar: "عين تتشتت ورسالة تضيع وعمى ألوان يعاقب.",
          en: "Eye scatters, message lost, colour blindness penalised.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "لوحة لم تختبر بمستخدم",
          en: "Dashboard untested with users",
        },
        body: {
          ar: "مصمم يفهمها ومستخدم يفشل مهمتها.",
          en: "Designer understands it; user fails its task.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تخطيط هرمي",
          en: "Exercise 1: hierarchical layout",
        },
        prompt: {
          ar: "رتب عنوانًا وبطاقات ورسومًا وتفاصيل للوحة مبيعات.",
          en: "Order title, cards, charts, details for a sales dashboard.",
        },
        requirements: {
          ar: ["أهم فأقل أهمية."],
          en: ["Most to least important."],
        },
        hint: {
          ar: "عنوان رسالة أولًا.",
          en: "Message title first.",
        },
        solution: {
          language: "text",
          code: "1 عنوان رسالة بهدف\n2 بطاقات مؤشرات رئيسية\n3 رسوم تفسير مدينة وزمن\n4 جدول تفاصيل ومصدر وتحديث",
          explanation: {
            ar: "هرمية بصرية كاملة.",
            en: "Complete visual hierarchy.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مهمة مستخدم",
          en: "Exercise 2: user task",
        },
        prompt: {
          ar: "اكتب مهمة اختبار لوحة بزمن نجاح مستهدف.",
          en: "Write a dashboard test task with target success time.",
        },
        requirements: {
          ar: ["سؤال قرار وزمن."],
          en: ["Decision question and time."],
        },
        hint: {
          ar: "أي مدينة تحتاج دعمًا؟",
          en: "Which city needs support?",
        },
        solution: {
          language: "text",
          code: "المهمة: حدد مدينة تحتاج دعم مبيعات وسببًا برقم خلال 30 ثانية دون مساعدة.",
          explanation: {
            ar: "مهمة قابلة قياس.",
            en: "Measurable task.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لوحة تجيب رئيسيًا في ثلاثين ثانية.",
      "هرمية من بطاقات لتفسير لتفاصيل.",
      "مرشح نشط معلن دائمًا بشارة.",
      "لون معنى ووسوم وإتاحة جودة.",
      "مهمة مستخدم تحكم تصميمًا لا ذوق مصمم.",
    ],
    takeawaysEn: [
      "Dashboard answers headline in thirty seconds.",
      "Hierarchy from cards to explanation to details.",
      "Active filter always declared with badge.",
      "Meaningful colour, labels, and accessibility are quality.",
      "User task judges design, not designer taste.",
    ],
    glossary: [
      {
        term: "Visual hierarchy",
        termAr: "هرمية بصرية",
        definition: {
          ar: "ترتيب عناصر بأهمية يقود عينًا.",
          en: "Ordering elements by importance guiding the eye.",
        },
      },
      {
        term: "Slicer",
        termAr: "مقطع تصفية",
        definition: {
          ar: "عنصر مرئي لاختيار مرشح كمدينة.",
          en: "Visual element selecting a filter such as city.",
        },
      },
      {
        term: "Drillthrough",
        termAr: "تنقيب تفصيلي",
        definition: {
          ar: "انتقال من ملخص لتفاصيل بسياق محفوظ.",
          en: "Moving from summary to details preserving context.",
        },
      },
      {
        term: "Accessibility",
        termAr: "إتاحة",
        definition: {
          ar: "تصميم يصل إليه الجميع بتباين ووسوم وبدائل.",
          en: "Design usable by all with contrast, labels, alternatives.",
        },
      },
      {
        term: "KPI card",
        termAr: "بطاقة مؤشر",
        definition: {
          ar: "رقم رئيسي بهدف ومقارنة وفترة.",
          en: "Headline number with target, comparison, period.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — dashboard user-task timing\ntasks = [("find lagging city", 18), ("explain target gap", 25), ("open detail", 40)]\nfor name, seconds in tasks:\n    print(name, seconds, seconds <= 30)',
    quiz: [
      {
        questionAr: "رقم لوحة جزئي بمرشح مدينة خفي قرئ إجماليًا. علاج؟",
        questionEn:
          "Partial dashboard number with hidden city filter read as total. Remedy?",
        optionsAr: [
          "ألوان أكثر",
          "رسوم أكثر",
          "شارة مرشح نشط وزر مسح واضح",
          "عنوان أطول فقط",
        ],
        optionsEn: [
          "More colours",
          "More charts",
          "Active-filter badge and clear clear-button",
          "Longer title only",
        ],
        answer: 2,
        explanationAr: "سياق رقم يعلن دائمًا.",
        explanationEn: "Number context is always declared.",
      },
      {
        questionAr: "مستخدم فشل مهمة لوحة في دقيقتين ومصمم يعجب بها. حكم؟",
        questionEn:
          "User failed dashboard task in two minutes; designer loves it. Verdict?",
        optionsAr: [
          "مستخدم مخطئ حتمًا",
          "لوحة ممتازة",
          "حذف مهمة",
          "إعادة تصميم بمهمة مستخدم لا شرح أطول",
        ],
        optionsEn: [
          "User certainly wrong",
          "Excellent dashboard",
          "Delete task",
          "Redesign by user task, not longer explanation",
        ],
        answer: 3,
        explanationAr: "مهمة مستخدم معيار جودة.",
        explanationEn: "User task is quality criterion.",
      },
      {
        questionAr: "فئات كثيرة بزوايا دائرية متقاربة للمقارنة. رسم أنسب؟",
        questionEn:
          "Many categories with similar pie angles for comparison. Chart?",
        optionsAr: [
          "أعمدة مرتبة موسومة",
          "دائرة ثلاثية",
          "خط فئات",
          "خريطة حرارة عشوائية",
        ],
        optionsEn: [
          "Sorted labelled bars",
          "3D pie",
          "Category line",
          "Random heatmap",
        ],
        answer: 0,
        explanationAr: "طول يقارن أدق من زاوية.",
        explanationEn: "Length compares more precisely than angle.",
      },
      {
        questionAr: "أحمر وأخضر فقط لربح وخسارة بلا وسوم. مشكلة؟",
        questionEn:
          "Red and green only for profit and loss, no labels. Problem?",
        optionsAr: [
          "تباين عالٍ",
          "عمى ألوان وإتاحة ناقصة",
          "هرمية واضحة",
          "مصدر معلن",
        ],
        optionsEn: [
          "High contrast",
          "Colour blindness and missing accessibility",
          "Clear hierarchy",
          "Declared source",
        ],
        answer: 1,
        explanationAr: "وسوم وأشكال مع لون.",
        explanationEn: "Labels and shapes with colour.",
      },
    ],
  },
];
