import { lesson, type Pair } from "@/data/courses/data-analysis/lesson-builder";
import type { CourseLesson } from "@/data/course-types";

const p = (ar: string, en: string): Pair => [ar, en];

export const dataAnalysisUnit1Part1Lessons: CourseLesson[] = [
  lesson({
    slug: "data-analysis-mindset-workflow",
    title: p(
      "عقلية تحليل البيانات (Data Analysis Mindset) ودورة العمل (Workflow): من سؤال العمل (Business Question) إلى القرار (Decision)",
      "The data analysis mindset and workflow: from business question to decision",
    ),
    summary: p(
      "مدخل كورس تحليل البيانات في عائلة تحليل وهندسة البيانات، بعد أساسيات SQL وPython. التحليل ليس رسومًا جميلة بل إجابة موثوقة عن سؤال يغيّر قرارًا: نعرّف السؤال والمقياس (Metric) قبل لمس البيانات، ونرافق متجرًا إلكترونيًا واحدًا طوال الكورس — طلبات وعملاء ومنتجات — حتى المشروع الختامي.",
      "Entry to Data Analysis in the data analysis and engineering family, after SQL and Python fundamentals. Analysis is not pretty charts but a trustworthy answer to a question that changes a decision: we define the question and the metric before touching data, and follow one online store—orders, customers, and products—through the whole course to the capstone.",
    ),
    duration: "55 دقيقة",
    source: "https://pandas.pydata.org/docs/user_guide/index.html",
    prerequisites: [
      p(
        "موضع الكورس: تحليل وهندسة البيانات، يمهّد لتصور البيانات وعلوم البيانات وذكاء الأعمال.",
        "Course placement: data analysis and engineering, paving the way for Data Visualization, Data Science, and Business Intelligence.",
      ),
      p(
        "أساسيات Python وSQL مفيدة لكن غير إلزامية؛ سنبني الأدوات خطوة بخطوة.",
        "Python and SQL basics help but are not required; we build the tools step by step.",
      ),
    ],
    objectives: [
      p(
        "تحويل طلب غامض («المبيعات ضعيفة») إلى سؤال قابل للقياس (Measurable Question).",
        "Turn a vague request ('sales are weak') into a measurable question.",
      ),
      p(
        "تعريف مؤشر أداء رئيسي (KPI) بمعادلة وفترة ومقارنة مرجعية (Benchmark).",
        "Define a KPI with a formula, a period, and a benchmark.",
      ),
      p(
        "تطبيق دورة العمل: سؤال، جمع، تنظيف، تحليل، تصور، قرار، متابعة.",
        "Apply the workflow: question, collect, clean, analyse, visualise, decide, follow up.",
      ),
      p(
        "التمييز بين مقاييس النتائج (Lagging) والمقاييس القائدة (Leading).",
        "Distinguish lagging outcome metrics from leading driver metrics.",
      ),
      p(
        "كتابة موجز تحليل (Analysis Brief) من صفحة واحدة قبل بدء العمل.",
        "Write a one-page analysis brief before starting work.",
      ),
    ],
    explanation: [
      p(
        "أغلب التحليلات الفاشلة لا تفشل في الحساب بل في السؤال. «لماذا انخفضت المبيعات؟» سؤال بلا فترة ولا مقارنة ولا تعريف للمبيعات: إجمالي أم صافي بعد المرتجعات؟ طلبات مدفوعة أم كل الطلبات؟ المحلّل المحترف يبدأ بموجز (Brief): القرار المطلوب، والسؤال الدقيق، والمقياس بمعادلته، والفترة، وشريحة المقارنة، وما الذي سيتغير بحسب كل نتيجة محتملة. إن لم يتغير أي قرار مهما كانت النتيجة، فالتحليل ترف لا عمل.",
        "Most failed analyses fail on the question, not the arithmetic. 'Why did sales drop?' has no period, no comparison, and no definition of sales: gross or net of returns? Paid orders or all orders? A professional analyst starts with a brief: the decision needed, the precise question, the metric with its formula, the period, the comparison slice, and what will change under each possible result. If no decision changes whatever the result, the analysis is decoration, not work.",
      ),
      p(
        "المقياس الجيد له معادلة مكتوبة لا تُترك للتأويل: معدل التحويل (Conversion Rate) = الطلبات المدفوعة ÷ الجلسات، ومتوسط قيمة الطلب (Average Order Value) = صافي الإيراد ÷ عدد الطلبات. وكل مقياس يحتاج مقارنة: بالفترة السابقة، أو بالهدف، أو بشريحة أخرى، لأن الرقم وحده لا يقول «جيد» أو «سيئ». والمقاييس نوعان: نتائج متأخرة (Lagging) كالإيراد الشهري تخبرك بما حدث، وقائدة (Leading) كإضافة المنتج إلى السلة تنبئ بما سيحدث وتتيح التدخل مبكرًا.",
        "A good metric has a written formula that leaves nothing to interpretation: conversion rate = paid orders ÷ sessions, average order value = net revenue ÷ number of orders. Every metric needs a comparison—to the previous period, to a target, or to another segment—because a number alone never says 'good' or 'bad'. Metrics come in two kinds: lagging outcomes such as monthly revenue tell you what happened, while leading drivers such as add-to-cart predict what will happen and allow early intervention.",
      ),
      p(
        "دورة العمل (Workflow) سبع خطوات تتكرر: صياغة السؤال، جمع البيانات (Collect)، تنظيفها (Clean)، تحليلها (Analyse)، تصورها (Visualise)، عرض القرار (Decide)، ثم متابعة أثره (Follow-up). الخطأ الشائع القفز إلى الأدوات قبل السؤال، فيُنتج المحلّل جداول كثيرة لا تجيب شيئًا. في هذا الكورس نرافق متجرًا واحدًا: ملف طلبات (orders) بعميل ومنتج وكمية وسعر وحالة وتاريخ، وكل درس يضيف مهارة فوق البيانات نفسها حتى تقرير ختامي كامل.",
        "The workflow is seven repeating steps: frame the question, collect, clean, analyse, visualise, decide, then follow up on the effect. The common mistake is jumping to tools before the question, producing many tables that answer nothing. In this course we follow one store: an orders file with customer, product, quantity, price, status, and date, and every lesson adds a skill on the same data up to a complete final report.",
      ),
    ],
    sections: [
      {
        title: p(
          "من طلب غامض إلى موجز قابل للتنفيذ",
          "From a vague request to an actionable brief",
        ),
        paragraphs: [
          p(
            "يقول المدير: «المبيعات ضعيفة هذا الشهر». الأسئلة الخمسة قبل أي كود: ضعيفة مقارنة بماذا؟ أي قناة أو فئة؟ هل الانخفاض في عدد الطلبات أم متوسط قيمتها أم معدل الإرجاع؟ ما القرار المنتظر: خصم، إعلان، إصلاح تجربة شراء؟ ومتى يُتخذ؟ إجاباتها تحوّل الشكوى إلى سؤال واحد قابل للقياس.",
            "The manager says: 'Sales are weak this month.' Five questions before any code: weak compared with what? Which channel or category? Is the drop in order count, average value, or return rate? What decision is waiting: a discount, ads, a checkout fix? And by when? Their answers turn the complaint into one measurable question.",
          ),
          p(
            "تفكيك الإيراد إلى عوامله أسرع طريق للتشخيص: الإيراد = الجلسات × معدل التحويل × متوسط قيمة الطلب. إذا انخفض الإيراد 20% وبقيت الجلسات ثابتة، فالمشكلة في التحويل أو القيمة لا في الزيارات، وتضيق دائرة البحث فورًا.",
            "Decomposing revenue into its factors is the fastest diagnosis: revenue = sessions × conversion rate × average order value. If revenue fell 20% while sessions held steady, the problem is conversion or value, not traffic, and the search narrows immediately.",
          ),
        ],
        code: {
          language: "python",
          snippet: `sessions = 12000
paid_orders = 360
net_revenue = 27000

conversion = paid_orders / sessions
aov = net_revenue / paid_orders
print(round(conversion * 100, 2), round(aov, 2))
print(sessions * conversion * aov)`,
          explanation: p(
            "تفكيك الإيراد إلى جلسات وتحويل ومتوسط قيمة طلب يكشف أين الخلل.",
            "Decomposing revenue into sessions, conversion, and average order value reveals where the leak is.",
          ),
          expectedOutput: "3.0 75.0\n27000.0",
        },
        table: {
          title: p(
            "قرار: أي مقياس لأي سؤال؟",
            "Decision: which metric for which question?",
          ),
          headers: [
            p("السؤال", "Question"),
            p("المقياس", "Metric"),
            p("المقارنة", "Comparison"),
          ],
          rows: [
            [
              p("هل نبيع أكثر؟", "Are we selling more?"),
              p("صافي الإيراد (Net Revenue)", "Net revenue"),
              p("الشهر نفسه قبل عام", "Same month last year"),
            ],
            [
              p("هل الزوار يشترون؟", "Do visitors buy?"),
              p("معدل التحويل (Conversion Rate)", "Conversion rate"),
              p("القنوات بعضها ببعض", "Channels against each other"),
            ],
            [
              p("هل العملاء يعودون؟", "Do customers return?"),
              p("معدل إعادة الشراء (Repeat Rate)", "Repeat purchase rate"),
              p("أفواج شهر التسجيل", "Signup-month cohorts"),
            ],
            [
              p("هل نربح فعلًا؟", "Are we actually profitable?"),
              p("هامش المساهمة (Contribution Margin)", "Contribution margin"),
              p("بعد الشحن والمرتجعات", "After shipping and returns"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: اكتب القرار قبل التحليل",
            "Tip: write the decision before the analysis",
          ),
          body: p(
            "جملة واحدة: «إذا كان الانخفاض من قناة واحدة سنعيد توزيع ميزانية الإعلان، وإلا سنراجع الأسعار». من يكتبها أولًا يعرف متى يتوقف.",
            "One sentence: 'If the drop comes from one channel we reallocate ad budget, otherwise we review prices.' Whoever writes it first knows when to stop.",
          ),
        },
      },
      {
        title: p(
          "دورة العمل السبع على بيانات المتجر",
          "The seven-step workflow on the store data",
        ),
        paragraphs: [
          p(
            "سنعمل طوال الكورس على ثلاثة جداول: orders (طلبات) وcustomers (عملاء) وproducts (منتجات). كل درس يمر بالدورة نفسها مصغّرة: سؤال صغير، بيانات، تنظيف، حساب، رسم، واستنتاج مكتوب بجملة واحدة. هذه العادة — استنتاج مكتوب لا جدول صامت — هي ما يميز المحلّل عن مستخرج الأرقام.",
            "Throughout the course we work on three tables: orders, customers, and products. Every lesson runs the same cycle in miniature: a small question, data, cleaning, computation, a chart, and a written one-sentence conclusion. That habit—a written conclusion, not a silent table—is what separates an analyst from a number extractor.",
          ),
          p(
            "المتابعة (Follow-up) خطوة منسية: بعد تنفيذ القرار قارن المقياس قبل وبعد بالتعريف نفسه، وسجّل ما تعلمته. بلا متابعة لا تعرف إن كان تحليلك صحيحًا، وتكرر الأخطاء نفسها بثقة.",
            "Follow-up is the forgotten step: after the decision is implemented, compare the metric before and after with the same definition, and record what you learned. Without follow-up you never know whether your analysis was right, and you repeat the same mistakes confidently.",
          ),
        ],
        code: {
          language: "python",
          snippet: `brief = {
    "decision": "Reallocate ad budget or review prices?",
    "metric": "net_revenue = sum(qty * price) for paid orders",
    "period": "2026-11 vs 2026-10, by channel",
}
for key, value in brief.items():
    print(key, "->", value)`,
          explanation: p(
            "موجز التحليل قاموس صغير يسبق أي كود ويمنع الانحراف.",
            "The analysis brief is a small dictionary that precedes any code and prevents drift.",
          ),
          expectedOutput:
            "decision -> Reallocate ad budget or review prices?\nmetric -> net_revenue = sum(qty * price) for paid orders\nperiod -> 2026-11 vs 2026-10, by channel",
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: مقياس بلا تعريف مكتوب",
            "Warning: a metric with no written definition",
          ),
          body: p(
            "«المبيعات» عند التسويق إجمالية وعند المالية صافية بعد المرتجعات؛ اختلاف التعريف وحده يصنع اجتماعات لا تنتهي. وثّق المعادلة والفلاتر دائمًا.",
            "'Sales' to marketing is gross and to finance is net of returns; a definition gap alone creates endless meetings. Always document the formula and filters.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: البدء بالأداة لا السؤال",
          "Mistake: starting with the tool, not the question",
        ),
        body: p(
          "فتح pandas قبل معرفة القرار ينتج جداول كثيرة بلا إجابة. السؤال أولًا، والأداة تخدمه.",
          "Opening pandas before knowing the decision produces many tables and no answer. Question first; the tool serves it.",
        ),
      },
      {
        kind: "warning",
        title: p("خطأ: رقم بلا مقارنة", "Mistake: a number with no comparison"),
        body: p(
          "«التحويل 3%» لا يعني شيئًا وحده؛ قارنه بفترة أو قناة أو هدف قبل أي حكم.",
          "'Conversion is 3%' means nothing alone; compare it with a period, channel, or target before judging.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: اختيار المقياس بعد رؤية النتيجة",
          "Mistake: picking the metric after seeing the result",
        ),
        body: p(
          "تبديل التعريف حتى تبدو النتيجة جيدة تزييف مهذب. ثبّت التعريف في الموجز قبل الحساب.",
          "Swapping definitions until the result looks good is polite falsification. Fix the definition in the brief before computing.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: اكتب موجز تحليل", "Exercise: write an analysis brief"),
        prompt: p(
          "مدير يقول: «العملاء لا يعودون». حوّلها إلى موجز: قرار، سؤال، مقياس بمعادلة، فترة ومقارنة.",
          "A manager says: 'Customers don't come back.' Turn it into a brief: decision, question, metric with formula, period, and comparison.",
        ),
        requirements: [
          p(
            "مقياس واحد بمعادلة صريحة وفلاتر.",
            "One metric with an explicit formula and filters.",
          ),
          p(
            "جملة «إذا كانت النتيجة كذا سنفعل كذا».",
            "An 'if the result is X we will do Y' sentence.",
          ),
        ],
        hint: p(
          "معدل إعادة الشراء خلال 90 يومًا من أول طلب مدفوع.",
          "Repeat purchase rate within 90 days of the first paid order.",
        ),
        solution: {
          language: "python",
          code: `brief = {
    "decision": "Fund a loyalty program or fix first-order quality?",
    "question": "What share of first-time buyers order again in 90 days?",
    "metric": "repeat_rate = buyers_with_2plus_paid / first_time_buyers",
    "compare": "2026 Q3 cohort vs 2026 Q2 cohort, by channel",
    "action": "Below 15%: audit first-order experience before loyalty spend.",
}
print(brief["metric"])`,
          explanation: p(
            "الموجز يربط المقياس بقرار وحدّ تصرّف قبل لمس البيانات.",
            "The brief ties the metric to a decision and an action threshold before touching data.",
          ),
        },
      },
      {
        title: p("تمرين: فكّك الإيراد", "Exercise: decompose revenue"),
        prompt: p(
          "جلسات 8000 وتحويل 2.5% ومتوسط طلب 60. احسب الإيراد، ثم أثر رفع التحويل إلى 3% وحده.",
          "Sessions 8,000, conversion 2.5%, average order 60. Compute revenue, then the effect of raising conversion alone to 3%.",
        ),
        requirements: [
          p(
            "حساب الحالتين بالمعادلة نفسها.",
            "Compute both cases with the same formula.",
          ),
          p("ذكر أي عامل حرّك النتيجة.", "State which factor moved the result."),
        ],
        hint: p(
          "الإيراد = الجلسات × التحويل × متوسط الطلب.",
          "Revenue = sessions × conversion × average order.",
        ),
        solution: {
          language: "python",
          code: `base = 8000 * 0.025 * 60
lifted = 8000 * 0.03 * 60
print(base, lifted, lifted - base)`,
          explanation: p(
            "رفع التحويل نصف نقطة أضاف 2400 دون زائر إضافي واحد.",
            "Raising conversion half a point added 2,400 with not one extra visitor.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "التحليل يبدأ بقرار وسؤال قابل للقياس، لا بأداة.",
        "Analysis starts with a decision and a measurable question, not a tool.",
      ),
      p(
        "كل مقياس معادلة مكتوبة وفترة ومقارنة.",
        "Every metric is a written formula, a period, and a comparison.",
      ),
      p(
        "تفكيك الإيراد إلى عوامله يضيّق التشخيص فورًا.",
        "Decomposing revenue into factors narrows diagnosis immediately.",
      ),
      p(
        "المقاييس القائدة تنبئ، والمتأخرة تؤكد.",
        "Leading metrics predict; lagging metrics confirm.",
      ),
      p(
        "استنتاج مكتوب ومتابعة بعد القرار يكملان الدورة.",
        "A written conclusion and post-decision follow-up complete the cycle.",
      ),
    ],
    glossary: [
      [
        "KPI",
        "مؤشر أداء رئيسي يقيس هدفًا مهمًا.",
        "Key performance indicator measuring an important goal.",
      ],
      [
        "Metric",
        "مقياس بمعادلة وتعريف ثابت.",
        "A measure with a formula and fixed definition.",
      ],
      [
        "Benchmark",
        "مرجع مقارنة: فترة أو هدف أو شريحة.",
        "A comparison reference: period, target, or segment.",
      ],
      [
        "Leading indicator",
        "مقياس قائد ينبئ بالنتيجة مبكرًا.",
        "A driver metric that predicts the outcome early.",
      ],
      [
        "Analysis brief",
        "موجز يحدد القرار والسؤال والمقياس قبل العمل.",
        "A brief fixing decision, question, and metric before work.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: revenue decomposition
sessions, orders, revenue = 12000, 360, 27000
conversion = orders / sessions
aov = revenue / orders
print("conversion %:", round(conversion * 100, 2))
print("average order value:", round(aov, 2))`,
    quiz: [
      {
        question: p(
          "طلب المدير «تحليل المبيعات» دون تفاصيل. أول خطوة مهنية؟",
          "The manager asked for 'a sales analysis' with no detail. First professional step?",
        ),
        options: [
          p(
            "موجز: القرار والسؤال والمقياس بمعادلته والفترة والمقارنة",
            "A brief: decision, question, metric formula, period, comparison",
          ),
          p("رسم كل الأعمدة المتاحة", "Chart every available column"),
          p(
            "تصدير البيانات إلى جدول إلكتروني فورًا",
            "Export the data to a spreadsheet immediately",
          ),
          p("حساب متوسط كل عمود رقمي", "Average every numeric column"),
        ],
        answer: 0,
        explanation: p(
          "بلا قرار وسؤال محددين يتحول العمل إلى جداول لا تجيب شيئًا.",
          "Without a decision and a precise question, work becomes tables that answer nothing.",
        ),
      },
      {
        question: p(
          "انخفض الإيراد 20% وبقيت الجلسات ومتوسط الطلب ثابتين. أين الخلل؟",
          "Revenue fell 20% while sessions and average order stayed flat. Where is the leak?",
        ),
        options: [
          p("عدد الزوار", "Visitor count"),
          p("معدل التحويل", "Conversion rate"),
          p("أسعار المنتجات", "Product prices"),
          p("عدد المنتجات", "Product count"),
        ],
        answer: 1,
        explanation: p(
          "الإيراد = جلسات × تحويل × متوسط طلب؛ ثبات عاملين يعني أن الثالث انخفض.",
          "Revenue = sessions × conversion × average order; two flat factors mean the third fell.",
        ),
      },
      {
        question: p(
          "أي مقياس «قائد» (Leading) لمبيعات الشهر القادم؟",
          "Which metric is a leading indicator of next month's sales?",
        ),
        options: [
          p("إيراد الشهر الماضي", "Last month's revenue"),
          p("عدد الطلبات المرتجعة أمس", "Yesterday's returned orders"),
          p("إضافات السلة اليوم", "Today's add-to-cart count"),
          p("هامش ربح الربع الماضي", "Last quarter's profit margin"),
        ],
        answer: 2,
        explanation: p(
          "إضافة السلة تسبق الشراء وتنبئ به، بينما الباقي نتائج وقعت فعلًا.",
          "Add-to-cart precedes and predicts purchase; the rest are outcomes that already happened.",
        ),
      },
      {
        question: p(
          "التسويق يقول المبيعات 100 ألف والمالية 82 ألفًا للشهر نفسه. الأرجح؟",
          "Marketing says sales are 100k, finance says 82k, same month. Most likely?",
        ),
        options: [
          p("أحدهما يكذب حتمًا", "One of them must be lying"),
          p("قاعدة البيانات تالفة", "The database is corrupted"),
          p("الشهر مختلف في التقويمين", "The month differs between calendars"),
          p(
            "تعريف مختلف: إجمالي مقابل صافي بعد المرتجعات",
            "Different definitions: gross vs net of returns",
          ),
        ],
        answer: 3,
        explanation: p(
          "اختلاف تعريف المقياس أشهر سبب لاختلاف الأرقام بين الفرق.",
          "Different metric definitions are the most common cause of cross-team number gaps.",
        ),
      },
    ],
  }),
  lesson({
    slug: "data-types-sources-quality",
    title: p(
      "أنواع البيانات (Data Types) ومصادرها (Sources) وجودتها (Data Quality): البيانات المرتبة (Tidy Data) وحبة الجدول (Grain)",
      "Data types, sources, and quality: tidy data and table grain",
    ),
    summary: p(
      "قبل أي تحليل: ما نوع كل عمود، ومن أين جاء، وهل يُوثق به؟ نتعلم الأنواع العددية والفئوية والزمنية، والبيانات المرتبة حيث كل صف مشاهدة وكل عمود متغير، وحبة الجدول التي تمنع العدّ المزدوج، وأبعاد جودة البيانات الستة.",
      "Before any analysis: what type is each column, where did it come from, and can it be trusted? We learn numeric, categorical, and temporal types, tidy data where each row is an observation and each column a variable, table grain that prevents double counting, and the six dimensions of data quality.",
    ),
    duration: "55 دقيقة",
    source: "https://pandas.pydata.org/docs/user_guide/basics.html",
    prerequisites: [
      p(
        "الدرس السابق: موجز التحليل وتعريف المقياس.",
        "Previous lesson: the analysis brief and metric definitions.",
      ),
      p(
        "معرفة شكل جدول الطلبات في المتجر.",
        "Familiarity with the store orders table shape.",
      ),
    ],
    objectives: [
      p(
        "تصنيف الأعمدة: عددية وفئوية وترتيبية وزمنية ونصية.",
        "Classify columns: numeric, categorical, ordinal, temporal, text.",
      ),
      p(
        "تطبيق قواعد البيانات المرتبة (Tidy Data) الثلاث.",
        "Apply the three tidy data rules.",
      ),
      p(
        "تحديد حبة الجدول (Grain) وكشف العدّ المزدوج.",
        "Identify table grain and detect double counting.",
      ),
      p(
        "فحص جودة البيانات: اكتمال ودقة واتساق وحداثة وتفرد وصلاحية.",
        "Check data quality: completeness, accuracy, consistency, timeliness, uniqueness, validity.",
      ),
      p(
        "اختيار مصدر البيانات المناسب: قاعدة، ملف، API، أو إدخال يدوي.",
        "Choose the right data source: database, file, API, or manual entry.",
      ),
    ],
    explanation: [
      p(
        "نوع البيانات يقرر ما يجوز حسابه: العددية (Numeric) كالسعر والكمية تقبل المتوسط والجمع، والفئوية (Categorical) كالمدينة وقناة الشراء تقبل العدّ والنسب لا المتوسط، والترتيبية (Ordinal) كتقييم النجوم لها ترتيب بلا مسافات متساوية بالضرورة، والزمنية (Temporal) كتاريخ الطلب تقبل الفرق والتجميع الشهري. أخطر خطأ صامت: عمود رقمي مخزن كنص («1,200» بفاصلة آلاف) فيُجمع خطأ أو يُستبعد من المتوسط دون تنبيه.",
        "Data type decides what may be computed: numeric columns like price and quantity accept means and sums; categorical ones like city and channel accept counts and shares, not means; ordinal ones like star ratings have order without necessarily equal gaps; temporal ones like order date accept differences and monthly grouping. The most dangerous silent error is a numeric column stored as text ('1,200' with a thousands comma) that sums wrongly or drops out of averages without warning.",
      ),
      p(
        "البيانات المرتبة (Tidy Data) ثلاث قواعد: كل متغير عمود، وكل مشاهدة صف، وكل قيمة خلية. جدول فيه أعمدة «مبيعات_يناير، مبيعات_فبراير» غير مرتب لأن الشهر متغير مختبئ في أسماء الأعمدة؛ الصورة المرتبة عمود شهر وعمود مبيعات. وحبة الجدول (Grain) هي ما يمثله الصف الواحد بالضبط: طلب كامل أم بند طلب؟ خلط الحبتين في جدول واحد سبب كلاسيكي لعدّ الإيراد مرتين عند الربط.",
        "Tidy data has three rules: each variable a column, each observation a row, each value a cell. A table with columns 'sales_jan, sales_feb' is untidy because month is a variable hiding in column names; the tidy form has a month column and a sales column. Table grain is exactly what one row represents: a whole order or an order line? Mixing two grains in one table is a classic cause of counting revenue twice when joining.",
      ),
      p(
        "جودة البيانات ستة أبعاد: الاكتمال (Completeness) لا قيم مفقودة حاسمة، والدقة (Accuracy) القيم تطابق الواقع، والاتساق (Consistency) «القاهرة» لا تظهر بثلاث صيغ، والحداثة (Timeliness) البيانات محدثة لوقت القرار، والتفرد (Uniqueness) لا صفوف مكررة، والصلاحية (Validity) القيم ضمن نطاقات منطقية ككمية موجبة. فحص سريع لهذه الأبعاد قبل التحليل يوفر ساعات من تفسير نتائج وهمية.",
        "Data quality has six dimensions: completeness (no critical missing values), accuracy (values match reality), consistency ('Cairo' does not appear in three spellings), timeliness (data fresh enough for the decision), uniqueness (no duplicate rows), and validity (values in logical ranges, like positive quantity). A quick check of these dimensions before analysis saves hours of explaining phantom results.",
      ),
    ],
    sections: [
      {
        title: p(
          "فحص الأنواع والحبة قبل أي حساب",
          "Check types and grain before any computation",
        ),
        paragraphs: [
          p(
            "أول ما تفتح جدولًا: كم صفًا وعمودًا؟ ما نوع كل عمود؟ وما حبة الصف؟ في جدول بنود الطلبات الصف بند واحد، فعدد الصفوف ليس عدد الطلبات، وجمع عمود «إجمالي الطلب» المكرر على كل بند يضاعف الإيراد. عدّ الطلبات يكون بعدّ القيم الفريدة لرقم الطلب.",
            "First move with any table: how many rows and columns? What type is each column? What is the row grain? In an order-lines table a row is one line, so row count is not order count, and summing an 'order total' column repeated on every line multiplies revenue. Count orders by counting distinct order ids.",
          ),
          p(
            "المصادر تختلف بموثوقيتها: قاعدة بيانات الإنتاج مصدر الحقيقة للطلبات، وملفات CSV لقطات قديمة لحظة تصديرها، وواجهات API لبيانات خارجية كأسعار الشحن، والإدخال اليدوي أضعفها اتساقًا. سجّل مصدر كل جدول وتاريخ استخراجه في دفترك.",
            "Sources differ in trust: the production database is the source of truth for orders, CSV files are snapshots frozen at export time, APIs serve external data like shipping rates, and manual entry is least consistent. Record each table's source and extraction date in your notebook.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

lines = pd.DataFrame({
    "order_id": [1, 1, 2],
    "product": ["Book", "Pen", "Book"],
    "qty": [2, 1, 1],
    "price": [35.0, 5.0, 35.0],
})
print("rows:", len(lines), "orders:", lines["order_id"].nunique())
print("revenue:", (lines["qty"] * lines["price"]).sum())`,
          explanation: p(
            "الصف بند طلب: ثلاث صفوف لكن طلبان فقط، والإيراد من الكمية × السعر.",
            "The row is an order line: three rows but only two orders, revenue from qty × price.",
          ),
          expectedOutput: "rows: 3 orders: 2\nrevenue: 110.0",
        },
        table: {
          title: p(
            "قرار: ماذا يجوز حسابه لكل نوع؟",
            "Decision: what may be computed per type?",
          ),
          headers: [
            p("النوع", "Type"),
            p("مثال", "Example"),
            p("حسابات صالحة", "Valid computations"),
          ],
          rows: [
            [
              p("عددي (Numeric)", "Numeric"),
              p("السعر، الكمية", "Price, quantity"),
              p("متوسط، مجموع، وسيط", "Mean, sum, median"),
            ],
            [
              p("فئوي (Categorical)", "Categorical"),
              p("المدينة، القناة", "City, channel"),
              p("عدّ، نسبة، منوال", "Count, share, mode"),
            ],
            [
              p("ترتيبي (Ordinal)", "Ordinal"),
              p("تقييم 1–5 نجوم", "1–5 star rating"),
              p("وسيط، توزيع، نسبة ≥4", "Median, distribution, share ≥4"),
            ],
            [
              p("زمني (Temporal)", "Temporal"),
              p("تاريخ الطلب", "Order date"),
              p("فرق أيام، تجميع شهري", "Day differences, monthly grouping"),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: الرقم المخزن كنص",
            "Warning: numbers stored as text",
          ),
          body: p(
            "«1,200» و«٣٥» و«35 EGP» نصوص لا أعداد؛ حوّل الأنواع صراحة وتحقق من عدد القيم التي فشل تحويلها.",
            "'1,200', Arabic-Indic digits, and '35 EGP' are text, not numbers; convert types explicitly and check how many values failed conversion.",
          ),
        },
      },
      {
        title: p(
          "فحص جودة سريع في خمسة أسطر",
          "A five-line data quality check",
        ),
        paragraphs: [
          p(
            "قبل التحليل شغّل فحصًا ثابتًا: القيم المفقودة لكل عمود، الصفوف المكررة، القيم الفريدة للأعمدة الفئوية، ونطاقات الأعمدة العددية. أي شذوذ هنا — كمية سالبة، مدينة بثلاث صيغ، 40% مفقود في عمود حاسم — يُعالج أو يُوثق قبل أي استنتاج.",
            "Before analysis run a fixed check: missing values per column, duplicate rows, distinct values of categorical columns, and ranges of numeric columns. Any anomaly here—negative quantity, a city in three spellings, 40% missing in a critical column—is fixed or documented before any conclusion.",
          ),
          p(
            "البيانات المرتبة تجعل كل أدوات التحليل تعمل بلا مقاومة: التجميع والرسم والربط تفترض عمودًا لكل متغير. استثمر عشر دقائق في الترتيب توفر ساعات في كل خطوة لاحقة.",
            "Tidy data makes every analysis tool work without resistance: grouping, charting, and joining all assume one column per variable. Ten minutes of tidying saves hours at every later step.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

df = pd.DataFrame({
    "city": ["Cairo", "cairo", "Cairo ", None],
    "qty": [2, -1, 3, 1],
})
print(df.isna().sum().to_dict())
print("city variants:", df["city"].nunique())
print("invalid qty:", (df["qty"] <= 0).sum())`,
          explanation: p(
            "فحص الاكتمال والاتساق والصلاحية يكشف ثلاث مشاكل قبل التحليل.",
            "Completeness, consistency, and validity checks reveal three problems before analysis.",
          ),
          expectedOutput:
            "{'city': 1, 'qty': 0}\ncity variants: 3\ninvalid qty: 1",
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: قاموس بيانات لكل جدول",
            "Tip: a data dictionary for every table",
          ),
          body: p(
            "صف لكل عمود: الاسم والنوع والمعنى والحبة والمصدر. عشر دقائق توثيق تمنع أسئلة متكررة وأخطاء صامتة.",
            "One row per column: name, type, meaning, grain, source. Ten minutes of documentation prevents repeated questions and silent errors.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p("خطأ: عدّ الصفوف طلباتٍ", "Mistake: counting rows as orders"),
        body: p(
          "إذا كانت الحبة بند طلب فعدد الصفوف أكبر من الطلبات؛ عدّ القيم الفريدة لرقم الطلب.",
          "If the grain is an order line, rows outnumber orders; count distinct order ids.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: متوسط عمود فئوي مرمّز",
          "Mistake: averaging a coded category",
        ),
        body: p(
          "متوسط «رمز المدينة» 2.7 لا معنى له؛ الفئات تُعدّ وتُنسب لا تُتوسط.",
          "A mean 'city code' of 2.7 means nothing; categories are counted and shared, not averaged.",
        ),
      },
      {
        kind: "security",
        title: p("خطأ: الثقة بملف قديم", "Mistake: trusting a stale file"),
        body: p(
          "CSV صُدّر قبل شهر لا يمثل اليوم؛ تحقق من تاريخ الاستخراج وحداثة المصدر قبل القرار.",
          "A CSV exported a month ago does not represent today; check extraction date and source freshness before deciding.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: صنّف الأعمدة", "Exercise: classify the columns"),
        prompt: p(
          "صنّف: سعر المنتج، مدينة العميل، تقييم النجوم، تاريخ الطلب، رقم الهاتف. واذكر حسابًا صالحًا لكل.",
          "Classify: product price, customer city, star rating, order date, phone number. Give one valid computation for each.",
        ),
        requirements: [
          p(
            "تسمية النوع بمصطلحه الإنجليزي.",
            "Name each type with its English term.",
          ),
          p("تنبيه خاص لرقم الهاتف.", "A special note for the phone number."),
        ],
        hint: p(
          "الهاتف رقم شكليًا لكنه معرّف لا كمية.",
          "A phone looks numeric but is an identifier, not a quantity.",
        ),
        solution: {
          language: "python",
          code: `types = {
    "price": "numeric -> mean, sum",
    "city": "categorical -> count, share",
    "stars": "ordinal -> median, share >= 4",
    "order_date": "temporal -> monthly grouping",
    "phone": "identifier text -> count distinct only",
}
for column, kind in types.items():
    print(column, ":", kind)`,
          explanation: p(
            "المعرّفات كالهاتف ورقم الطلب نصوص للعدّ الفريد لا للحساب.",
            "Identifiers like phone and order id are text for distinct counting, not arithmetic.",
          ),
        },
      },
      {
        title: p(
          "تمرين: اكشف العدّ المزدوج",
          "Exercise: detect double counting",
        ),
        prompt: p(
          "جدول بنود فيه عمود order_total مكرر على كل بند. احسب الإيراد الخاطئ والصحيح لطلبين.",
          "A lines table repeats order_total on every line. Compute the wrong and right revenue for two orders.",
        ),
        requirements: [
          p("إظهار الرقمين والفرق.", "Show both numbers and the difference."),
          p("شرح سبب الخطأ بالحبة.", "Explain the error via grain."),
        ],
        hint: p(
          "الإيراد الصحيح من qty × price أو من جدول الطلبات.",
          "Correct revenue comes from qty × price or the orders table.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

df = pd.DataFrame({
    "order_id": [1, 1, 2],
    "qty": [2, 1, 1],
    "price": [35.0, 5.0, 35.0],
    "order_total": [75.0, 75.0, 35.0],
})
print("wrong:", df["order_total"].sum())
print("right:", (df["qty"] * df["price"]).sum())`,
          explanation: p(
            "إجمالي الطلب حقيقة على حبة الطلب، وتكراره على البنود ضاعفه.",
            "Order total is a fact at order grain; repeating it on lines doubled it.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "النوع يقرر الحساب الجائز: فئات تُعدّ وأعداد تُتوسط.",
        "Type decides valid computation: categories counted, numbers averaged.",
      ),
      p(
        "بيانات مرتبة: متغير عمود ومشاهدة صف وقيمة خلية.",
        "Tidy data: variable a column, observation a row, value a cell.",
      ),
      p(
        "اعرف حبة الجدول قبل العدّ والجمع والربط.",
        "Know the grain before counting, summing, and joining.",
      ),
      p(
        "فحص جودة سداسي يسبق أي استنتاج.",
        "A six-dimension quality check precedes any conclusion.",
      ),
      p(
        "وثّق المصدر وتاريخ الاستخراج وقاموس البيانات.",
        "Document source, extraction date, and a data dictionary.",
      ),
    ],
    glossary: [
      [
        "Tidy data",
        "بيانات مرتبة: كل متغير عمود وكل مشاهدة صف.",
        "Each variable a column, each observation a row.",
      ],
      [
        "Grain",
        "حبة الجدول: ما يمثله الصف الواحد بالضبط.",
        "What exactly one row represents.",
      ],
      [
        "Categorical",
        "فئوي: قيم من مجموعة محدودة كالمدينة.",
        "Values from a limited set, like city.",
      ],
      [
        "Ordinal",
        "ترتيبي: فئات مرتبة بلا مسافات متساوية مؤكدة.",
        "Ordered categories without guaranteed equal gaps.",
      ],
      [
        "Data quality",
        "جودة البيانات: اكتمال ودقة واتساق وحداثة وتفرد وصلاحية.",
        "Completeness, accuracy, consistency, timeliness, uniqueness, validity.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: grain and quality check
import pandas as pd

df = pd.DataFrame({"order_id": [1, 1, 2], "qty": [2, 1, 1], "price": [35.0, 5.0, 35.0]})
print("lines:", len(df), "orders:", df["order_id"].nunique())
print("revenue:", (df["qty"] * df["price"]).sum())
print("missing:", df.isna().sum().sum())`,
    quiz: [
      {
        question: p(
          "جدول بنود طلبات فيه 900 صف و300 رقم طلب فريد. عدد الطلبات؟",
          "An order-lines table has 900 rows and 300 distinct order ids. How many orders?",
        ),
        options: [
          p("900", "900"),
          p("300", "300"),
          p("1200", "1,200"),
          p("لا يمكن المعرفة أبدًا", "Impossible to know"),
        ],
        answer: 1,
        explanation: p(
          "الحبة بند طلب، فالطلبات تُعدّ بالقيم الفريدة لرقم الطلب.",
          "The grain is an order line, so orders are counted by distinct order ids.",
        ),
      },
      {
        question: p(
          "أعمدة «مبيعات_يناير» و«مبيعات_فبراير» تنتهك أي قاعدة؟",
          "Columns 'sales_jan' and 'sales_feb' violate which rule?",
        ),
        options: [
          p("كل قيمة خلية", "Each value a cell"),
          p("كل مشاهدة صف", "Each observation a row"),
          p(
            "كل متغير عمود: الشهر متغير مختبئ في الأسماء",
            "Each variable a column: month hides in names",
          ),
          p("لا تنتهك شيئًا", "They violate nothing"),
        ],
        answer: 2,
        explanation: p(
          "الشهر متغير يجب أن يكون عمودًا، والمبيعات عمودًا آخر.",
          "Month is a variable that belongs in a column, with sales in another.",
        ),
      },
      {
        question: p(
          "«القاهرة» و«cairo» و«القاهرة » في عمود المدينة. بُعد الجودة المنتهك؟",
          "'Cairo', 'cairo', and 'Cairo ' in the city column. Which quality dimension?",
        ),
        options: [
          p("الحداثة", "Timeliness"),
          p("الاكتمال", "Completeness"),
          p("الدقة الزمنية", "Temporal accuracy"),
          p("الاتساق", "Consistency"),
        ],
        answer: 3,
        explanation: p(
          "القيمة نفسها بصيغ متعددة تكسر الاتساق وتجزّئ التجميع.",
          "The same value in multiple spellings breaks consistency and fragments grouping.",
        ),
      },
      {
        question: p(
          "متوسط عمود «رمز قناة الشراء» المرمّز 1 و2 و3 يساوي 1.8. الحكم؟",
          "The mean of a channel code column (1, 2, 3) is 1.8. Verdict?",
        ),
        options: [
          p(
            "لا معنى له: الفئات تُعدّ ولا تُتوسط",
            "Meaningless: categories are counted, not averaged",
          ),
          p("القناة المتوسطة هي الأفضل", "The average channel is best"),
          p("يجب تقريبه إلى 2", "Round it to 2"),
          p("يعني نموًا بنسبة 80%", "It means 80% growth"),
        ],
        answer: 0,
        explanation: p(
          "الترميز الرقمي للفئات لا يجعلها كميات قابلة للمتوسط.",
          "Numeric coding of categories does not make them quantities that can be averaged.",
        ),
      },
    ],
  }),
  lesson({
    slug: "spreadsheets-excel-sheets",
    title: p(
      "الجداول الإلكترونية (Spreadsheets) في Excel وGoogle Sheets: جداول (Tables) وصيغ (Formulas) وجداول محورية (Pivot Tables)",
      "Spreadsheets in Excel and Google Sheets: tables, formulas, and pivot tables",
    ),
    summary: p(
      "الجدول الإلكتروني أول أداة تحليل وأسرعها للأسئلة الصغيرة ومشاركة النتائج مع غير المبرمجين. نتعلم الجداول المنظمة ومراجعها، وXLOOKUP وSUMIFS وCOUNTIFS، والجداول المحورية، وحدود الأداة التي عندها ننتقل إلى Python وSQL.",
      "The spreadsheet is the first and fastest analysis tool for small questions and sharing results with non-programmers. We learn structured tables and references, XLOOKUP, SUMIFS and COUNTIFS, pivot tables, and the tool's limits where we move to Python and SQL.",
    ),
    duration: "60 دقيقة",
    source: "https://support.microsoft.com/en-us/excel",
    prerequisites: [
      p(
        "الدرس السابق: أنواع البيانات والبيانات المرتبة.",
        "Previous lesson: data types and tidy data.",
      ),
      p(
        "فتح Excel أو Google Sheets وتجربة صيغة بسيطة.",
        "Opening Excel or Google Sheets and trying a simple formula.",
      ),
    ],
    objectives: [
      p(
        "تحويل نطاق إلى جدول منظم (Table) بمراجع أسماء أعمدة.",
        "Convert a range into a structured table with column-name references.",
      ),
      p(
        "استخدام XLOOKUP للربط بين جدولين بأمان.",
        "Use XLOOKUP to join two tables safely.",
      ),
      p(
        "تجميع مشروط بـSUMIFS وCOUNTIFS وAVERAGEIFS.",
        "Aggregate conditionally with SUMIFS, COUNTIFS, and AVERAGEIFS.",
      ),
      p(
        "بناء جدول محوري (Pivot Table) بسحب الحقول.",
        "Build a pivot table by dragging fields.",
      ),
      p(
        "معرفة حدود الجداول الإلكترونية ومتى تنتقل إلى Python.",
        "Know spreadsheet limits and when to move to Python.",
      ),
    ],
    explanation: [
      p(
        "قوة الجدول الإلكتروني فوريته: ترى البيانات وتحرّكها بيدك. لكن العمل الاحترافي يبدأ بتحويل النطاق إلى جدول منظم (Table) له اسم وأسماء أعمدة، فتصبح الصيغ مقروءة: =SUM(Orders[revenue]) بدل =SUM(F2:F900)، ويتمدد الجدول تلقائيًا مع الصفوف الجديدة فلا تسقط بيانات من الحساب بصمت. وافصل دائمًا بين ورقة البيانات الخام التي لا تُلمس وورقة التحليل التي تحسب منها.",
        "The spreadsheet's power is immediacy: you see the data and move it by hand. Professional work starts by converting the range into a named structured table with column names, so formulas read =SUM(Orders[revenue]) instead of =SUM(F2:F900), and the table expands automatically with new rows so data never silently drops out of calculations. Always separate the untouched raw-data sheet from the analysis sheet that computes from it.",
      ),
      p(
        "ثلاث عائلات صيغ تغطي معظم التحليل: البحث XLOOKUP يجلب اسم العميل من جدول العملاء برقمه، مع قيمة بديلة عند غيابه بدل خطأ #N/A؛ والتجميع المشروط SUMIFS وCOUNTIFS وAVERAGEIFS يجيب «إيراد القاهرة في نوفمبر من قناة الإعلان» بمعايير متعددة؛ والدوال المنطقية IF وIFS تصنّف الطلبات شرائح. والجدول المحوري (Pivot Table) يلخّص بلا صيغ: اسحب المدينة صفوفًا والشهر أعمدة والإيراد قيمًا فتحصل على مصفوفة جاهزة، لكنه لقطة تحتاج تحديثًا (Refresh) عند تغير البيانات.",
        "Three formula families cover most analysis: XLOOKUP fetches the customer name from the customers table by id, with a fallback value instead of #N/A when missing; conditional aggregation SUMIFS, COUNTIFS, and AVERAGEIFS answers 'Cairo revenue in November from the ads channel' with multiple criteria; logical IF and IFS classify orders into segments. The pivot table summarises without formulas: drag city to rows, month to columns, revenue to values, and a matrix appears—but it is a snapshot needing refresh when data changes.",
      ),
      p(
        "حدود الأداة واضحة: فوق مئات آلاف الصفوف يبطأ كل شيء، والصيغ المختبئة في خلايا متفرقة صعبة المراجعة والتكرار، والنسخ المتعددة من الملف تتناسخ بلا مصدر حقيقة واحد. القاعدة العملية: استكشف وشارك بالجدول الإلكتروني، وكرّر وأتمت بـPython وSQL. والمحلّل القوي يجيد الاثنين ويعرف متى يبدّل.",
        "The tool's limits are clear: beyond hundreds of thousands of rows everything slows, formulas hidden in scattered cells are hard to audit and repeat, and multiple file copies breed with no single source of truth. The practical rule: explore and share with the spreadsheet; repeat and automate with Python and SQL. A strong analyst commands both and knows when to switch.",
      ),
    ],
    sections: [
      {
        title: p(
          "صيغ التجميع المشروط والبحث",
          "Conditional aggregation and lookup formulas",
        ),
        paragraphs: [
          p(
            'في ورقة Orders أعمدة: order_id وcustomer_id وcity وchannel وrevenue وstatus. إيراد الطلبات المدفوعة من القاهرة: =SUMIFS(Orders[revenue], Orders[city], "Cairo", Orders[status], "paid"). لاحظ أن كل معيار زوج: نطاق ثم قيمة، وأن المراجع بأسماء الأعمدة تقرأ كجملة.',
            'The Orders sheet has columns order_id, customer_id, city, channel, revenue, status. Paid revenue from Cairo: =SUMIFS(Orders[revenue], Orders[city], "Cairo", Orders[status], "paid"). Each criterion is a pair—range then value—and column-name references read like a sentence.',
          ),
          p(
            'لجلب اسم العميل إلى كل طلب: =XLOOKUP([@customer_id], Customers[id], Customers[name], "غير معروف"). القيمة البديلة الأخيرة تحوّل الغياب إلى معلومة مرئية بدل خطأ ينتشر في كل الحسابات اللاحقة.',
            'To bring the customer name onto each order: =XLOOKUP([@customer_id], Customers[id], Customers[name], "Unknown"). The final fallback turns absence into visible information instead of an error spreading through every later calculation.',
          ),
        ],
        code: {
          language: "text",
          snippet: `=SUMIFS(Orders[revenue], Orders[city], "Cairo", Orders[status], "paid")
=COUNTIFS(Orders[channel], "ads", Orders[status], "paid")
=AVERAGEIFS(Orders[revenue], Orders[city], "Riyadh")
=XLOOKUP([@customer_id], Customers[id], Customers[name], "Unknown")`,
          explanation: p(
            "أربع صيغ تغطي التجميع المشروط والربط الآمن بين جدولين.",
            "Four formulas covering conditional aggregation and safe joining between two tables.",
          ),
          expectedOutput:
            "Cairo paid revenue, ads paid orders,\nRiyadh average order, customer name or Unknown",
        },
        table: {
          title: p(
            "قرار: جدول إلكتروني أم Python؟",
            "Decision: spreadsheet or Python?",
          ),
          headers: [
            p("الحالة", "Situation"),
            p("الأداة", "Tool"),
            p("لماذا", "Why"),
          ],
          rows: [
            [
              p("سؤال سريع لمرة واحدة", "Quick one-off question"),
              p("جدول إلكتروني", "Spreadsheet"),
              p("فورية وبصرية", "Immediate and visual"),
            ],
            [
              p(
                "مشاركة مع مدير غير مبرمج",
                "Sharing with a non-coding manager",
              ),
              p("جدول إلكتروني", "Spreadsheet"),
              p("يحرّك المرشحات بنفسه", "They move filters themselves"),
            ],
            [
              p("تقرير يتكرر أسبوعيًا", "A weekly repeating report"),
              p("Python", "Python"),
              p("قابل لإعادة التشغيل والمراجعة", "Re-runnable and auditable"),
            ],
            [
              p(
                "ملايين الصفوف أو ربط معقد",
                "Millions of rows or complex joins",
              ),
              p("SQL + Python", "SQL + Python"),
              p("أداء وموثوقية", "Performance and reliability"),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: لا تحرّر البيانات الخام",
            "Warning: never edit raw data",
          ),
          body: p(
            "أي تصحيح يدوي في ورقة البيانات يضيع عند التصدير التالي ويكسر قابلية التكرار؛ صحّح بصيغة في ورقة التحليل أو عند المصدر.",
            "Any manual fix in the data sheet vanishes at the next export and breaks repeatability; fix with a formula in the analysis sheet or at the source.",
          ),
        },
      },
      {
        title: p(
          "الجدول المحوري: تلخيص بلا صيغ",
          "The pivot table: summarising without formulas",
        ),
        paragraphs: [
          p(
            "حدّد جدول Orders ثم إدراج جدول محوري: المدينة في الصفوف، والقناة في الأعمدة، ومجموع الإيراد في القيم، والحالة في المرشحات مقصورة على المدفوع. في ثوانٍ ترى أي مدينة وقناة يقودان الإيراد، ويمكنك النقر المزدوج على أي خلية لرؤية الطلبات خلفها.",
            "Select the Orders table and insert a pivot table: city in rows, channel in columns, sum of revenue in values, status in filters restricted to paid. In seconds you see which city and channel drive revenue, and double-clicking any cell shows the orders behind it.",
          ),
          p(
            "غيّر القيم من المجموع إلى العدد أو المتوسط أو النسبة من الإجمالي بحسب السؤال، ورتّب الصفوف تنازليًا بالإيراد. وتذكّر: المحوري لقطة؛ بعد إضافة بيانات جديدة اضغط تحديث (Refresh) وإلا قرأت الماضي بثقة الحاضر.",
            "Switch values from sum to count, average, or percent of total depending on the question, and sort rows by revenue descending. Remember: a pivot is a snapshot; after adding data press Refresh or you read the past with present-day confidence.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

orders = pd.DataFrame({
    "city": ["Cairo", "Cairo", "Riyadh", "Riyadh"],
    "channel": ["ads", "organic", "ads", "organic"],
    "revenue": [120.0, 80.0, 200.0, 50.0],
})
print(pd.pivot_table(orders, index="city", columns="channel",
                     values="revenue", aggfunc="sum", margins=True))`,
          explanation: p(
            "المحوري نفسه في pandas: مدينة × قناة بمجاميع وإجمالي عام.",
            "The same pivot in pandas: city × channel with sums and a grand total.",
          ),
          expectedOutput:
            "channel    ads  organic    All\ncity                            \nCairo    120.0     80.0  200.0\nRiyadh   200.0     50.0  250.0\nAll      320.0    130.0  450.0",
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: وثّق تعريف كل ورقة",
            "Tip: document every sheet's definition",
          ),
          body: p(
            "خلية عنوان أعلى ورقة التحليل: السؤال والفلاتر وتاريخ البيانات. من يفتح الملف بعد شهر — غالبًا أنت — سيشكرك.",
            "A title cell atop the analysis sheet: question, filters, data date. Whoever opens the file in a month—usually you—will thank you.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: نطاقات ثابتة لا تتمدد",
          "Mistake: fixed ranges that do not expand",
        ),
        body: p(
          "=SUM(F2:F900) يسقط الصف 901 بصمت؛ الجدول المنظم يتمدد ويشمل الجديد دائمًا.",
          "=SUM(F2:F900) silently drops row 901; a structured table expands and always includes new rows.",
        ),
      },
      {
        kind: "warning",
        title: p("خطأ: محوري غير محدّث", "Mistake: a stale pivot table"),
        body: p(
          "المحوري لا يتحدث وحده؛ بيانات جديدة بلا Refresh تعني قرارًا على أرقام قديمة.",
          "Pivots do not update themselves; new data without Refresh means deciding on old numbers.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: نسخ ملفات متعددة بلا مصدر حقيقة",
          "Mistake: many file copies, no source of truth",
        ),
        body: p(
          "«تقرير_نهائي_2_معدل» مقبرة الثقة؛ ملف واحد مشترك بسجل تغييرات أو مصدر بيانات واحد.",
          "'report_final_2_edited' is where trust dies; one shared file with change history or one data source.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: إيراد مشروط بثلاثة معايير",
          "Exercise: revenue with three criteria",
        ),
        prompt: p(
          "اكتب صيغة إيراد الطلبات المدفوعة من الرياض عبر قناة الإعلان، وعددها، ومتوسطها.",
          "Write formulas for paid revenue from Riyadh via the ads channel, its count, and its average.",
        ),
        requirements: [
          p("استخدام مراجع أسماء الأعمدة.", "Use column-name references."),
          p(
            "ثلاث صيغ: مجموع وعدد ومتوسط.",
            "Three formulas: sum, count, average.",
          ),
        ],
        hint: p(
          "كل معيار زوج نطاق وقيمة داخل SUMIFS.",
          "Each criterion is a range-value pair inside SUMIFS.",
        ),
        solution: {
          language: "text",
          code: `=SUMIFS(Orders[revenue], Orders[city], "Riyadh", Orders[channel], "ads", Orders[status], "paid")
=COUNTIFS(Orders[city], "Riyadh", Orders[channel], "ads", Orders[status], "paid")
=AVERAGEIFS(Orders[revenue], Orders[city], "Riyadh", Orders[channel], "ads", Orders[status], "paid")`,
          explanation: p(
            "المعايير نفسها تتكرر في العائلات الثلاث فتتطابق التعريفات.",
            "The same criteria repeat across the three families so definitions stay consistent.",
          ),
        },
      },
      {
        title: p("تمرين: محوري مدينة × شهر", "Exercise: city × month pivot"),
        prompt: p(
          "صمّم محوريًا يجيب: كيف يتطور إيراد كل مدينة شهريًا؟ حدد الصفوف والأعمدة والقيم والمرشحات.",
          "Design a pivot answering: how does each city's revenue evolve monthly? Specify rows, columns, values, filters.",
        ),
        requirements: [
          p("مرشح حالة مدفوع فقط.", "Filter to paid status only."),
          p(
            "قيم مجموع ونسبة من إجمالي الصف.",
            "Values as sum and percent of row total.",
          ),
        ],
        hint: p(
          "الزمن أعمدة والمدينة صفوف عادة لقراءة الاتجاه.",
          "Time in columns and city in rows usually reads the trend best.",
        ),
        solution: {
          language: "text",
          code: `Rows: city (sorted by total revenue desc)
Columns: month (2026-01 .. 2026-12)
Values: SUM(revenue), and % of row total
Filters: status = paid
Refresh after every data update`,
          explanation: p(
            "النسبة من إجمالي الصف تكشف موسمية كل مدينة بصرف النظر عن حجمها.",
            "Percent of row total reveals each city's seasonality regardless of its size.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "جدول منظم بأسماء أعمدة يتمدد ولا يُسقط صفوفًا.",
        "A structured table with column names expands and drops no rows.",
      ),
      p(
        "XLOOKUP يربط بأمان مع قيمة بديلة للغياب.",
        "XLOOKUP joins safely with a fallback for absence.",
      ),
      p(
        "SUMIFS وأخواتها تجميع مشروط بمعايير متعددة.",
        "SUMIFS and siblings aggregate with multiple criteria.",
      ),
      p(
        "المحوري تلخيص فوري لكنه لقطة تحتاج تحديثًا.",
        "A pivot summarises instantly but is a snapshot needing refresh.",
      ),
      p(
        "استكشف بالجدول الإلكتروني وكرّر وأتمت بـPython.",
        "Explore in the spreadsheet; repeat and automate in Python.",
      ),
    ],
    glossary: [
      [
        "Pivot table",
        "جدول محوري يلخص بسحب الحقول صفوفًا وأعمدة وقيمًا.",
        "A summary built by dragging fields to rows, columns, values.",
      ],
      [
        "XLOOKUP",
        "دالة بحث تجلب قيمة مقابلة مع بديل عند الغياب.",
        "Lookup returning a matching value with a fallback.",
      ],
      [
        "Structured reference",
        "مرجع منظم باسم الجدول والعمود بدل عناوين خلايا.",
        "Reference by table and column name instead of cell addresses.",
      ],
      [
        "SUMIFS",
        "جمع مشروط بمعايير متعددة.",
        "Conditional sum with multiple criteria.",
      ],
      [
        "Refresh",
        "تحديث المحوري بعد تغير البيانات المصدر.",
        "Updating a pivot after source data changes.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: spreadsheet pivot, in pandas
import pandas as pd

orders = pd.DataFrame({
    "city": ["Cairo", "Cairo", "Riyadh"],
    "status": ["paid", "paid", "paid"],
    "revenue": [120.0, 80.0, 200.0],
})
paid = orders[orders["status"] == "paid"]
print(paid.groupby("city")["revenue"].sum())`,
    quiz: [
      {
        question: p(
          "أضفت 50 صفًا جديدًا فلم يتغير مجموع =SUM(F2:F900). السبب؟",
          "You added 50 rows and =SUM(F2:F900) did not change. Why?",
        ),
        options: [
          p("الملف محمي بكلمة مرور", "The file is password protected"),
          p("الأرقام الجديدة نصوص", "The new numbers are text"),
          p(
            "النطاق ثابت والصفوف الجديدة خارجه؛ الجدول المنظم يتمدد",
            "The range is fixed and new rows fall outside; a structured table expands",
          ),
          p("Excel يحتاج إعادة تشغيل", "Excel needs a restart"),
        ],
        answer: 2,
        explanation: p(
          "النطاقات الثابتة تُسقط الجديد بصمت؛ مراجع الجدول المنظم تشمله تلقائيًا.",
          "Fixed ranges silently drop new rows; structured table references include them automatically.",
        ),
      },
      {
        question: p(
          "إيراد مدفوع من القاهرة عبر الإعلان فقط. الصيغة الصحيحة؟",
          "Paid revenue from Cairo via ads only. Correct formula?",
        ),
        options: [
          p("=SUM(Orders[revenue])", "=SUM(Orders[revenue])"),
          p(
            '=COUNTIFS(Orders[city], "Cairo")',
            '=COUNTIFS(Orders[city], "Cairo")',
          ),
          p(
            '=XLOOKUP("Cairo", Orders[city], Orders[revenue])',
            '=XLOOKUP("Cairo", Orders[city], Orders[revenue])',
          ),
          p(
            '=SUMIFS(Orders[revenue], Orders[city], "Cairo", Orders[channel], "ads", Orders[status], "paid")',
            '=SUMIFS(Orders[revenue], Orders[city], "Cairo", Orders[channel], "ads", Orders[status], "paid")',
          ),
        ],
        answer: 3,
        explanation: p(
          "SUMIFS بثلاثة معايير تطابق تعريف السؤال بالضبط.",
          "SUMIFS with three criteria matches the question's definition exactly.",
        ),
      },
      {
        question: p(
          "المحوري يعرض أرقام الأسبوع الماضي رغم إضافة بيانات اليوم. الحل؟",
          "The pivot shows last week's numbers despite today's new data. Fix?",
        ),
        options: [
          p(
            "تحديث المحوري (Refresh) فهو لقطة لا تتحدث وحدها",
            "Refresh the pivot; it is a snapshot that does not update itself",
          ),
          p(
            "حذف المحوري وإعادة بنائه دائمًا",
            "Always delete and rebuild the pivot",
          ),
          p("إغلاق الملف وفتحه", "Close and reopen the file"),
          p("تغيير ألوان الخلايا", "Change cell colours"),
        ],
        answer: 0,
        explanation: p(
          "المحوري ذاكرة ملخصة تحتاج تحديثًا صريحًا بعد تغير المصدر.",
          "A pivot is a cached summary needing explicit refresh after the source changes.",
        ),
      },
      {
        question: p(
          "تقرير أسبوعي من مليوني صف وربط ثلاث جداول. الأداة الأنسب؟",
          "A weekly report from two million rows joining three tables. Best tool?",
        ),
        options: [
          p("جدول إلكتروني بصيغ يدوية", "A spreadsheet with manual formulas"),
          p(
            "SQL للاستخراج وPython للتحليل القابل للتكرار",
            "SQL to extract and Python for repeatable analysis",
          ),
          p("نسخ ولصق في مستند نصي", "Copy-paste into a text document"),
          p("آلة حاسبة وورقة", "A calculator and paper"),
        ],
        answer: 1,
        explanation: p(
          "الحجم والتكرار والربط المعقد تتجاوز حدود الجدول الإلكتروني العملية.",
          "Volume, repetition, and complex joins exceed practical spreadsheet limits.",
        ),
      },
    ],
  }),
  lesson({
    slug: "python-pandas-foundations",
    title: p(
      "أساسيات Python وpandas: إطار البيانات (DataFrame) والسلسلة (Series) وقراءة الملفات (Reading Files)",
      "Python and pandas foundations: DataFrame, Series, and reading files",
    ),
    summary: p(
      "pandas مكتبة تحليل البيانات في Python: DataFrame جدول بصفوف وأعمدة مسماة، وSeries عمود واحد بفهرس. نقرأ CSV وExcel، ونفحص الشكل والأنواع والوصف الإحصائي، ونبني أول جدول طلبات للمتجر سنرافقه بقية الكورس.",
      "pandas is Python's data analysis library: a DataFrame is a table with named rows and columns, a Series is one column with an index. We read CSV and Excel, inspect shape, types, and statistical description, and build the store's first orders table that accompanies us for the rest of the course.",
    ),
    duration: "60 دقيقة",
    source: "https://pandas.pydata.org/docs/getting_started/index.html",
    prerequisites: [
      p(
        "أساسيات Python: متغيرات وقوائم وقواميس ودوال.",
        "Python basics: variables, lists, dictionaries, functions.",
      ),
      p(
        "الدرس السابق: جداول إلكترونية ومحاور.",
        "Previous lesson: spreadsheets and pivots.",
      ),
    ],
    objectives: [
      p(
        "إنشاء DataFrame من قاموس وقراءته من CSV وExcel.",
        "Create a DataFrame from a dictionary and read it from CSV and Excel.",
      ),
      p(
        "فحص الشكل والأعمدة والأنواع بـshape وinfo وdtypes.",
        "Inspect shape, columns, and types with shape, info, and dtypes.",
      ),
      p(
        "تلخيص عددي بـdescribe وعدّ فئات بـvalue_counts.",
        "Summarise numerics with describe and count categories with value_counts.",
      ),
      p(
        "التمييز بين Series وDataFrame والفهرس (Index).",
        "Distinguish Series, DataFrame, and the index.",
      ),
      p(
        "حفظ النتائج CSV بلا فهرس زائد.",
        "Save results to CSV without a stray index.",
      ),
    ],
    explanation: [
      p(
        'DataFrame جدول ثنائي الأبعاد: كل عمود Series له اسم ونوع بيانات (dtype)، وكل صف له فهرس (Index) قد يكون أرقامًا أو تواريخ أو معرّفات. هذه البنية تجعل العمليات متجهية (Vectorised): df["revenue"] = df["qty"] * df["price"] يحسب العمود كله دفعة واحدة بلا حلقة، بسرعة ووضوح. والفهرس ليس زخرفة: المحاذاة (Alignment) بالفهرس عند الجمع والربط تمنع خلط الصفوف بصمت.',
        'A DataFrame is a two-dimensional table: each column is a Series with a name and a dtype, and each row has an index that may be numbers, dates, or ids. This structure makes operations vectorised: df["revenue"] = df["qty"] * df["price"] computes the whole column at once with no loop, fast and clear. The index is not decoration: alignment by index during arithmetic and joining prevents silently mixing rows.',
      ),
      p(
        "القراءة باب التحليل: pd.read_csv وpd.read_excel وpd.read_sql، مع خيارات حاسمة: parse_dates لتحويل التواريخ عند القراءة، وdtype لفرض الأنواع، وna_values لتعريف صور المفقود («N/A» و«-»). بعد القراءة مباشرة افحص: head للعينة، وshape للأبعاد، وinfo للأنواع والمفقود، وdescribe للملخص العددي. من يقفز للحساب قبل الفحص يبني على رمل.",
        "Reading is the gateway: pd.read_csv, pd.read_excel, and pd.read_sql, with decisive options: parse_dates to convert dates at read time, dtype to enforce types, and na_values to define missing spellings ('N/A', '-'). Immediately after reading inspect: head for a sample, shape for dimensions, info for types and missing counts, describe for numeric summary. Whoever jumps to computation before inspection builds on sand.",
      ),
      p(
        "value_counts صديق الأعمدة الفئوية: يعدّ كل مدينة وقناة وحالة مرتبة تنازليًا، وبـnormalize=True يعطي النسب. وdescribe يكشف بلمحة: العدد والمتوسط والانحراف والأدنى والربيعيات والأقصى — قيم سالبة أو أقصى شاذ يصرخان هنا قبل أي رسم. هذه الفحوص الثلاثة عادة ثابتة عند فتح أي جدول جديد.",
        "value_counts is the categorical column's friend: it counts each city, channel, and status in descending order, and with normalize=True gives shares. describe reveals at a glance: count, mean, standard deviation, min, quartiles, and max—negative values or a wild max scream here before any chart. These three checks are a fixed habit when opening any new table.",
      ),
    ],
    sections: [
      {
        title: p(
          "بناء جدول الطلبات وفحصه",
          "Building and inspecting the orders table",
        ),
        paragraphs: [
          p(
            "نبني جدول طلبات صغيرًا من قاموس أعمدة، ثم نشتق عمود الإيراد متجهيًا ونفحص الشكل والأنواع. في العمل الحقيقي يأتي الجدول من read_csv لكن البنية واحدة، والفحص نفسه يلي القراءة دائمًا.",
            "We build a small orders table from a dictionary of columns, derive the revenue column vectorised, and inspect shape and types. In real work the table comes from read_csv but the structure is identical, and the same inspection always follows reading.",
          ),
          p(
            "لاحظ أن كل قائمة في القاموس عمود، وكل موضع فيها صف: هذا هو شكل البيانات المرتبة نفسه من الدرس الثاني، وpandas مصمم لهذا الشكل بالضبط.",
            "Notice each list in the dictionary is a column and each position a row: exactly the tidy shape from lesson two, and pandas is designed for precisely this shape.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

orders = pd.DataFrame({
    "order_id": [1, 2, 3, 4],
    "city": ["Cairo", "Riyadh", "Cairo", "Dubai"],
    "qty": [2, 1, 3, 1],
    "price": [35.0, 120.0, 35.0, 200.0],
})
orders["revenue"] = orders["qty"] * orders["price"]
print(orders.shape)
print(orders["revenue"].sum())
print(orders["city"].value_counts().to_dict())`,
          explanation: p(
            "إنشاء واشتقاق عمود وعدّ فئات في أسطر قليلة مقروءة.",
            "Create, derive a column, and count categories in a few readable lines.",
          ),
          expectedOutput:
            "(4, 5)\n495.0\n{'Cairo': 2, 'Riyadh': 1, 'Dubai': 1}",
        },
        table: {
          title: p(
            "قرار: أي فحص لأي سؤال؟",
            "Decision: which inspection for which question?",
          ),
          headers: [
            p("السؤال", "Question"),
            p("الأداة", "Tool"),
            p("ما تكشفه", "What it reveals"),
          ],
          rows: [
            [
              p("كم صفًا وعمودًا؟", "How many rows and columns?"),
              p("shape", "shape"),
              p("أبعاد الجدول", "Table dimensions"),
            ],
            [
              p("أنواع ومفقود؟", "Types and missing?"),
              p("info()", "info()"),
              p("dtype وعدد غير المفقود", "dtypes and non-null counts"),
            ],
            [
              p("نطاق الأعداد وشذوذها؟", "Numeric ranges and anomalies?"),
              p("describe()", "describe()"),
              p("متوسط وربيعيات وأدنى وأقصى", "Mean, quartiles, min, max"),
            ],
            [
              p("توزيع الفئات؟", "Category distribution?"),
              p("value_counts()", "value_counts()"),
              p("عدّ كل قيمة ونسبتها", "Count and share per value"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p("نصيحة: اقرأ التواريخ تواريخَ", "Tip: read dates as dates"),
          body: p(
            'parse_dates=["order_date"] عند القراءة يوفر تحويلات لاحقة ويمنع فرزًا نصيًا يضع «2026-10» قبل «2026-9».',
            "parse_dates=[\"order_date\"] at read time saves later conversions and prevents text sorting that puts '2026-10' before '2026-9'.",
          ),
        },
      },
      {
        title: p("من ملف إلى جدول موثوق", "From file to a trustworthy table"),
        paragraphs: [
          p(
            "قراءة CSV احترافية تحدد الترميز والفاصل وصور المفقود وأنواع الأعمدة الحساسة، ثم تتحقق فورًا من عدد الصفوف المتوقع. ملف بفاصل فاصلة منقوطة أو ترميز عربي قديم يقرأ «بنجاح» لكنه جدول مشوه من عمود واحد.",
            "Professional CSV reading specifies encoding, separator, missing spellings, and sensitive column types, then immediately verifies the expected row count. A semicolon-separated file or legacy Arabic encoding reads 'successfully' yet yields a mangled one-column table.",
          ),
          p(
            "عند الحفظ اكتب index=False حتى لا يتسلل عمود فهرس بلا اسم إلى الملف التالي، واختر ترميز utf-8-sig إن كان المستقبِل Excel عربيًا ليعرض الحروف صحيحة.",
            "When saving write index=False so no unnamed index column sneaks into the next file, and choose utf-8-sig encoding if the receiver is Arabic Excel so letters display correctly.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import io
import pandas as pd

csv_text = "order_id,city,revenue\\n1,Cairo,70\\n2,Riyadh,120\\n3,Cairo,105"
df = pd.read_csv(io.StringIO(csv_text))
print(df.shape)
print(df.groupby("city")["revenue"].sum().to_dict())
print(df["revenue"].describe()[["mean", "max"]].round(2).to_dict())`,
          explanation: p(
            "قراءة CSV ثم تجميع ووصف: دورة الفحص الأولى كاملة.",
            "Read a CSV, then group and describe: the first inspection cycle complete.",
          ),
          expectedOutput:
            "(3, 3)\n{'Cairo': 175, 'Riyadh': 120}\n{'mean': 98.33, 'max': 120.0}",
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: عمود واحد بعد القراءة",
            "Warning: one column after reading",
          ),
          body: p(
            "إذا كان shape بعد القراءة عمودًا واحدًا فالفاصل أو الترميز خطأ غالبًا؛ لا تكمل التحليل على جدول مشوه.",
            "If shape shows one column after reading, separator or encoding is likely wrong; do not continue analysis on a mangled table.",
          ),
        },
      },
      {
        title: p("أول خمس دقائق مع أي جدول: فحص لا يقفز", "First five minutes with any table: an inspection you never skip"),
        paragraphs: [
          p("كل تحليل يبدأ بفحص لا بفرضية. عند قراءة جدول طلبات اسأل بالترتيب: كم صفًا وعمودًا؟ ما أنواع الأعمدة، فهل الإيراد رقم أم نص متنكر؟ كم قيمة مفقودة في كل عمود؟ وهل توجد صفوف مكررة؟ في الكود جدول صغير فيه قيمة مفقودة مقصودة، والفحص يكشفها فورًا بسطر واحد لكل سؤال. هذه الدقائق الخمس تمنع الكارثة الأشهر: تحليل كامل مبني على عمود نصي لا يجمع، أو تواريخ مقروءة كنصوص فتفرز أبجديًا لا زمنيًا.", "Every analysis starts with inspection, not hypothesis. Reading an orders table, ask in order: how many rows and columns? What are column types — is revenue a number or disguised text? How many missing values per column? Are there duplicate rows? In the code a small table has a deliberate missing value, and inspection exposes it immediately with one line per question. These five minutes prevent the most famous disaster: a whole analysis built on a text column that does not sum, or dates read as text sorting alphabetically instead of chronologically."),
          p("وقاعدة ذهبية عند القراءة: حدّد الأنواع صراحة عند المصدر إن أمكن، واقرأ التواريخ بتحويل معلن، واحتفظ بنسخة خام لا تُلمس أبدًا واعمل على نسخة. البيانات الخام شاهدك عند أي نزاع على رقم؛ من عدّل الأصل فقد دليله. وسمِّ الأعمدة بأسماء واضحة بلا مسافات ولا وحدات مختلطة، ووثّق وحدة كل عمود نقدي: ريال أم هللة؟ خلط الوحدات خطأ صامت يضرب النتائج في مئة دون أن يرفع أي خطأ برمجي.", "A golden rule when reading: declare types explicitly at the source if possible, parse dates with announced conversion, and keep a raw copy never touched while working on a copy. Raw data is your witness in any dispute over a number; whoever edits the original loses their evidence. Name columns clearly without spaces or mixed units, and document each money column's unit: riyals or halalas? Mixing units is a silent error multiplying results by a hundred without raising any program error."),
        ],
        code: {
          language: "python",
          snippet: "import pandas as pd\n\ndf = pd.DataFrame({\n    \"order_id\": [1, 2, 3, 4],\n    \"city\": [\"Riyadh\", \"Jeddah\", \"Riyadh\", \"Dammam\"],\n    \"revenue\": [120.0, 80.0, None, 200.0],\n})\nprint(\"shape:\", df.shape)\nprint(df.dtypes.to_string())\nprint(\"missing per column:\")\nprint(df.isna().sum().to_string())\nprint(\"duplicated rows:\", int(df.duplicated().sum()))",
          explanation: p("الشكل والأنواع والمفقود والتكرار في أسطر معدودة تكشف قيمة الإيراد المفقودة قبل أن تفسد أي متوسط لاحق.", "Shape, types, missing, and duplicates in a few lines expose the missing revenue before it corrupts any later average."),
          expectedOutput: "shape: (4, 3)\norder_id      int64\ncity         object\nrevenue     float64\nmissing per column:\norder_id    0\ncity        0\nrevenue     1\nduplicated rows: 0",
        },
        callout: {
          kind: "warning",
          title: p("تحذير: الخام لا يُلمس", "Warning: never touch the raw"),
          body: p("احتفظ بنسخة خام للقراءة فقط واعمل على نسخة؛ كل تعديل على الأصل يمحو دليلك عند مراجعة أي رقم.", "Keep a read-only raw copy and work on a copy; every edit to the original erases your evidence when any number is reviewed."),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: حلقة على الصفوف بدل المتجه",
          "Mistake: looping rows instead of vectorising",
        ),
        body: p(
          "iterrows بطيء وصعب القراءة؛ العمليات المتجهية على الأعمدة أسرع وأوضح وأقل أخطاء.",
          "iterrows is slow and hard to read; vectorised column operations are faster, clearer, and less error-prone.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: نسيان index=False عند الحفظ",
          "Mistake: forgetting index=False when saving",
        ),
        body: p(
          "عمود «Unnamed: 0» يتسلل إلى كل ملف لاحق ويتراكم؛ احفظ بلا فهرس إلا إن كان ذا معنى.",
          "An 'Unnamed: 0' column sneaks into every later file and accumulates; save without index unless it carries meaning.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: الثقة بأنواع القراءة التلقائية",
          "Mistake: trusting automatic type inference",
        ),
        body: p(
          "رقم هاتف يبدأ بصفر يفقد صفره إن قُرئ عددًا؛ افرض dtype نصيًا للمعرّفات عند القراءة.",
          "A phone number starting with zero loses it if read as a number; enforce text dtype for identifiers at read time.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: افحص جدول منتجات",
          "Exercise: inspect a products table",
        ),
        prompt: p(
          "ابنِ جدول منتجات فيه الاسم والفئة والسعر والمخزون، واطبع الشكل وعدّ الفئات وأقصى سعر.",
          "Build a products table with name, category, price, and stock; print shape, category counts, and max price.",
        ),
        requirements: [
          p(
            "ستة منتجات على الأقل وفئتان.",
            "At least six products and two categories.",
          ),
          p(
            "استخدام value_counts وdescribe أو max.",
            "Use value_counts and describe or max.",
          ),
        ],
        hint: p(
          "القاموس أعمدة، وكل قائمة بالطول نفسه.",
          "The dictionary is columns; every list the same length.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

products = pd.DataFrame({
    "name": ["Book", "Pen", "Laptop", "Mouse", "Notebook", "Keyboard"],
    "category": ["Books", "Stationery", "Electronics", "Electronics", "Books", "Electronics"],
    "price": [35.0, 5.0, 900.0, 25.0, 12.0, 89.0],
    "stock": [40, 300, 15, 120, 80, 25],
})
print(products.shape)
print(products["category"].value_counts().to_dict())
print(products["price"].max())`,
          explanation: p(
            "الفحص الثلاثي: أبعاد وفئات ونطاق عددي قبل أي سؤال.",
            "The triple inspection: dimensions, categories, numeric range before any question.",
          ),
        },
      },
      {
        title: p(
          "تمرين: اقرأ CSV واشتق عمودًا",
          "Exercise: read a CSV and derive a column",
        ),
        prompt: p(
          "اقرأ نص CSV فيه qty وprice، واشتق revenue، واطبع مجموع الإيراد ومتوسطه.",
          "Read CSV text with qty and price, derive revenue, print total and mean revenue.",
        ),
        requirements: [
          p(
            "استخدام io.StringIO لمحاكاة ملف.",
            "Use io.StringIO to simulate a file.",
          ),
          p(
            "عمود مشتق بعملية متجهية.",
            "A derived column via vectorised operation.",
          ),
        ],
        hint: p(
          "read_csv يقبل أي مصدر نصي لا مسار ملف فقط.",
          "read_csv accepts any text source, not only file paths.",
        ),
        solution: {
          language: "python",
          code: `import io
import pandas as pd

df = pd.read_csv(io.StringIO("qty,price\\n2,35\\n1,120\\n3,35"))
df["revenue"] = df["qty"] * df["price"]
print(df["revenue"].sum(), round(df["revenue"].mean(), 2))`,
          explanation: p(
            "القراءة والاشتقاق والتلخيص في أربعة أسطر قابلة لإعادة التشغيل.",
            "Reading, deriving, and summarising in four re-runnable lines.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "DataFrame جدول أعمدته Series وصفوفه بفهرس.",
        "A DataFrame is a table of Series columns with an indexed row axis.",
      ),
      p(
        "عمليات متجهية على الأعمدة لا حلقات على الصفوف.",
        "Vectorised column operations, not row loops.",
      ),
      p(
        "بعد كل قراءة: head وshape وinfo وdescribe.",
        "After every read: head, shape, info, describe.",
      ),
      p(
        "value_counts يوزّع الفئات عدًّا ونسبة.",
        "value_counts distributes categories by count and share.",
      ),
      p(
        "افرض الأنواع للمعرّفات واحفظ بـindex=False.",
        "Enforce identifier types and save with index=False.",
      ),
    ],
    glossary: [
      [
        "DataFrame",
        "إطار بيانات: جدول بصفوف وأعمدة مسماة في pandas.",
        "A table with named rows and columns in pandas.",
      ],
      [
        "Series",
        "سلسلة: عمود واحد بفهرس ونوع.",
        "One column with an index and a dtype.",
      ],
      [
        "dtype",
        "نوع بيانات العمود: عدد أو نص أو تاريخ.",
        "A column's data type: number, text, or date.",
      ],
      [
        "Index",
        "فهرس الصفوف الذي تتم به المحاذاة والربط.",
        "Row labels used for alignment and joining.",
      ],
      [
        "Vectorised",
        "متجهي: عملية على العمود كله دفعة واحدة.",
        "An operation applied to a whole column at once.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: pandas foundations
import pandas as pd

orders = pd.DataFrame({
    "city": ["Cairo", "Riyadh", "Cairo"],
    "qty": [2, 1, 3],
    "price": [35.0, 120.0, 35.0],
})
orders["revenue"] = orders["qty"] * orders["price"]
print(orders.groupby("city")["revenue"].sum())`,
    quiz: [
      {
        question: p(
          "قرأت CSV فكان shape يساوي (1000, 1) وأنت تتوقع 8 أعمدة. الأرجح؟",
          "You read a CSV and shape is (1000, 1) while expecting 8 columns. Most likely?",
        ),
        options: [
          p("الملف فارغ", "The file is empty"),
          p("pandas يحتاج تحديثًا", "pandas needs updating"),
          p("الفهرس مفقود", "The index is missing"),
          p(
            "الفاصل مختلف كفاصلة منقوطة أو الترميز خطأ",
            "A different separator such as semicolon, or wrong encoding",
          ),
        ],
        answer: 3,
        explanation: p(
          "عمود واحد يعني أن الفاصل لم يُتعرف عليه فاندمجت الأعمدة نصًا واحدًا.",
          "One column means the separator was not recognised and columns merged into one text.",
        ),
      },
      {
        question: p(
          "أسرع وأوضح طريقة لحساب revenue من qty وprice؟",
          "Fastest, clearest way to compute revenue from qty and price?",
        ),
        options: [
          p(
            'عملية متجهية: df["qty"] * df["price"]',
            'Vectorised: df["qty"] * df["price"]',
          ),
          p("حلقة iterrows صفًا صفًا", "An iterrows loop row by row"),
          p("نسخ القيم إلى جدول إلكتروني", "Copy values into a spreadsheet"),
          p("جمع يدوي بالآلة الحاسبة", "Manual calculator sums"),
        ],
        answer: 0,
        explanation: p(
          "العملية المتجهية تحسب العمود كله دفعة واحدة بسرعة ووضوح.",
          "The vectorised operation computes the whole column at once, fast and clear.",
        ),
      },
      {
        question: p(
          "عمود هاتف «01012345678» ظهر بعد القراءة 1012345678. السبب والحل؟",
          "A phone column '01012345678' appears as 1012345678 after reading. Cause and fix?",
        ),
        options: [
          p("خطأ في الملف الأصلي لا حل له", "A source file error with no fix"),
          p(
            "قُرئ عددًا ففقد الصفر؛ افرض dtype نصيًا عند القراءة",
            "Read as a number losing the zero; enforce text dtype at read time",
          ),
          p("الفهرس حذف الصفر", "The index deleted the zero"),
          p("يجب ضرب الرقم في 10", "Multiply the number by 10"),
        ],
        answer: 1,
        explanation: p(
          "المعرّفات نصوص لا كميات، وتُفرض أنواعها صراحة عند القراءة.",
          "Identifiers are text, not quantities, and their types are enforced explicitly at read time.",
        ),
      },
      {
        question: p(
          "أي فحص يكشف قيمًا سالبة شاذة في عمود الكمية فورًا؟",
          "Which check instantly reveals anomalous negative quantities?",
        ),
        options: [
          p("head فقط", "head only"),
          p("value_counts للمدينة", "value_counts on city"),
          p(
            "describe بأدنى قيمة وربيعياتها",
            "describe with its min and quartiles",
          ),
          p("shape وحده", "shape alone"),
        ],
        answer: 2,
        explanation: p(
          "أدنى قيمة في describe تفضح السالب والشاذ قبل أي تحليل.",
          "The min in describe exposes negatives and outliers before any analysis.",
        ),
      },
    ],
  }),
];
