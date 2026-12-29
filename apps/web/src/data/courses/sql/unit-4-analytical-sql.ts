import type { CourseLesson } from "@/data/course-types";

/**
 * Unit 4 — Advanced analytical SQL (data-roadmap audit gap-fill).
 * Appended after the existing capstone so published lesson order and
 * links stay untouched. Every snippet output was verified with sqlite3.
 */
export const sqlUnit4Lessons: CourseLesson[] = [
  {
    slug: "analytical-kpis-views-retention",
    titleAr:
      "مؤشرات الأداء التحليلية (Analytical KPIs) والطرق العادية (Views) والاحتفاظ (Retention): تعريف واحد يثق به الجميع",
    titleEn:
      "Analytical KPIs, regular views, and retention: one definition everyone trusts",
    summaryAr:
      "وحدة SQL التحليلي المتقدم تبدأ من تعريف المؤشر لا من الاستعلام: معدل تحويل ومتوسط قيمة طلب وإيراد لكل جلسة بمعادلات ومقامات موثقة، ثم تثبيت التعريف في طريقة عادية (View) يعاد استخدامها، وقياس احتفاظ العملاء وفقدانهم (Churn) بين فترتين دون خلط العملاء الجدد بالمُحتفظ بهم.",
    summaryEn:
      "The advanced analytical SQL unit starts from the KPI definition, not the query: conversion rate, average order value, and revenue per session with documented formulas and denominators, then fixing the definition in a reusable regular view, and measuring customer retention and churn between two periods without mixing new customers into retained ones.",
    duration: "70 دقيقة",
    source: "https://www.sqlite.org/lang_createview.html",
    prerequisitesAr: [
      "دروس التجميع وCTE والتقارير التحليلية في الوحدة الثانية.",
      "تعرف الفرق بين عدد الطلبات وعدد البنود.",
    ],
    prerequisitesEn: [
      "Aggregation, CTE, and analytics report lessons from unit two.",
      "You know the difference between order count and item count.",
    ],
    objectivesAr: [
      "تعريف أي مؤشر أداء بمعادلة ومقام وفترة وحالات مشمولة موثقة.",
      "حساب معدل التحويل ومتوسط قيمة الطلب والإيراد لكل جلسة من بيانات يومية.",
      "تثبيت تعريف مؤشر شهري في طريقة عادية بـCREATE VIEW وإعادة استخدامه.",
      "قياس الاحتفاظ والفقدان بين فترتين بتمييز المُحتفظ بهم عن الجدد.",
      "حماية القسمة من الصفر بـNULLIF وتوثيق التعريف مع التقرير.",
    ],
    objectivesEn: [
      "Define any KPI with a documented formula, denominator, period, and included statuses.",
      "Compute conversion rate, average order value, and revenue per session from daily data.",
      "Fix a monthly KPI definition in a regular view with CREATE VIEW and reuse it.",
      "Measure retention and churn between two periods, separating retained from new customers.",
      "Guard division by zero with NULLIF and document the definition with the report.",
    ],
    explanationAr: [
      "المؤشر (KPI) ليس رقمًا بل عقد: معادلة ومقام وفترة وحالات مشمولة. «معدل التحويل» بلا مقام كلام فارغ: طلبات مدفوعة على جلسات؟ على زوار فريدين؟ على عربات؟ كل مقام قصة مختلفة وقرار مختلف. المحلل المحترف يكتب التعريف قبل الاستعلام ويضعه مع التقرير، فإذا اختلف رقمان بين فريقين بحثا في التعريف أولًا لا في الحساب.",
      "ثلاثة مؤشرات متجر أساسية تتفكك بها الإيرادات: معدل التحويل (Conversion Rate) = الطلبات ÷ الجلسات، ومتوسط قيمة الطلب (Average Order Value) = الإيراد ÷ الطلبات، والإيراد لكل جلسة (Revenue per Session) = الإيراد ÷ الجلسات، وهو حاصل ضرب الأولين. إذا انخفض الإيراد فكّكه: جلسات أقل أم تحويل أضعف أم سلة أصغر؟ كل عامل له مالك وعلاج مختلف.",
      "الطريقة العادية (View) استعلام مسمى محفوظ في قاعدة البيانات: كل قراءة تنفذ الاستعلام على البيانات الحالية، فلا تخزين ولا قدم، لكنها تثبت التعريف في مكان واحد. بدل أن يعيد كل تقرير كتابة «إيراد مدفوع ومشحون بسعر البند» بصيغة مختلفة قليلًا، تنشئ طريقة monthly_kpis مرة واحدة ويستعلم الجميع منها. هذا هو الفرق بين تعريف موثق في مستند ينسى، وتعريف منفذ في الكود لا ينسى.",
      "الاحتفاظ (Retention) يسأل: من عملاء الفترة السابقة، كم عاد في الفترة الحالية؟ والفقدان (Churn) متممه إلى مئة. الخلط القاتل هو عدّ العملاء الجدد ضمن «نشطي الفترة الحالية» ثم ادعاء احتفاظ مرتفع بينما القاعدة القديمة تتسرب. لذلك يبنى الحساب من مجموعة الفترة السابقة أولًا ثم تقاطعها مع الحالية، والجدد يظهرون في تقرير اكتساب منفصل. بوابة الوحدة 60% كالمعتاد.",
    ],
    explanationEn: [
      "A KPI is not a number but a contract: formula, denominator, period, and included statuses. 'Conversion rate' without a denominator is empty talk: paid orders over sessions? over unique visitors? over carts? Each denominator is a different story and a different decision. The professional analyst writes the definition before the query and ships it with the report, so when two teams' numbers disagree they inspect definitions first, not arithmetic.",
      "Three core store KPIs decompose revenue: conversion rate = orders ÷ sessions, average order value = revenue ÷ orders, and revenue per session = revenue ÷ sessions, which equals the product of the first two. When revenue drops, decompose it: fewer sessions, weaker conversion, or smaller baskets? Each factor has a different owner and a different cure.",
      "A regular view is a named query stored in the database: every read executes it on current data, so no storage and no staleness, but it fixes the definition in one place. Instead of every report rewriting 'paid and shipped revenue at line price' slightly differently, you create a monthly_kpis view once and everyone queries it. That is the difference between a definition documented in a forgotten file and a definition enforced in code.",
      "Retention asks: of last period's customers, how many returned this period? Churn is its complement to one hundred. The fatal mix-up is counting new customers among 'current actives' and claiming high retention while the old base leaks away. So the calculation starts from the previous period's set and intersects it with the current one; new customers appear in a separate acquisition report. The unit gate is 60% as usual.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل سطرًا سطرًا: مؤشرات ثلاثة أيام",
          en: "Easy example line by line: three days of KPIs",
        },
        paragraphs: {
          ar: [
            "السطر الأول WITH daily يبني جدولًا صغيرًا من ثلاث قيم: يوم وجلسات وطلبات وإيراد، لنتعلم الحساب قبل ربطه بجداول حقيقية. ثم كل عمود في SELECT معادلة واحدة: التحويل طلبات في مئة على جلسات، ومتوسط الطلب إيراد على طلبات، وإيراد الجلسة إيراد على جلسات. الضرب في 100.0 قبل القسمة يمنع القسمة الصحيحة التي تبتلع الكسور.",
            "اقرأ النتيجة قرارًا لا أرقامًا: يوم 3 مارس جلساته نصف اليوم الأول لكن تحويله 8% ومتوسط طلبه 90، فإيراد جلسته 7.2 يقارب ضعف اليوم الأول. حركة أقل لكن نية شراء أعلى؛ سؤال المتابعة: من أين جاء زوار ذلك اليوم؟ هكذا يقود المؤشر إلى سؤال تالٍ لا إلى احتفال.",
          ],
          en: [
            "The first line, WITH daily, builds a tiny three-row table: day, sessions, orders, revenue, so we learn the arithmetic before wiring it to real tables. Each SELECT column is one formula: conversion is orders times one hundred over sessions, average order is revenue over orders, revenue per session is revenue over sessions. Multiplying by 100.0 before dividing prevents integer division from swallowing fractions.",
            "Read the result as a decision, not numbers: March 3 has half the first day's sessions but 8% conversion and a 90 average order, so its revenue per session of 7.2 is nearly double. Less traffic, higher buying intent; the follow-up question: where did that day's visitors come from? That is how a KPI leads to the next question, not to celebration.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH daily(day, sessions, orders, revenue) AS (VALUES\n  ('2026-03-01', 200, 10, 750.0),\n  ('2026-03-02', 250, 10, 800.0),\n  ('2026-03-03', 100, 8, 720.0))\nSELECT day,\n  ROUND(orders * 100.0 / sessions, 1) AS conversion_pct,\n  ROUND(revenue / orders, 2) AS aov,\n  ROUND(revenue / sessions, 2) AS revenue_per_session\nFROM daily ORDER BY day;",
          explanation: {
            ar: "ثلاث معادلات مؤشرات على بيانات يومية صغيرة قابلة للتحقق يدويًا.",
            en: "Three KPI formulas on small daily data you can verify by hand.",
          },
          expectedOutput:
            "2026-03-01|5.0|75.0|3.75\n2026-03-02|4.0|80.0|3.2\n2026-03-03|8.0|90.0|7.2",
        },
        table: {
          title: { ar: "عقد تعريف المؤشر", en: "The KPI definition contract" },
          headers: {
            ar: ["العنصر", "مثال التحويل", "لماذا يهم"],
            en: ["Element", "Conversion example", "Why it matters"],
          },
          rows: [
            {
              cellsAr: [
                "المعادلة",
                "طلبات مدفوعة ÷ جلسات",
                "يمنع تأويلات متضاربة",
              ],
              cellsEn: [
                "Formula",
                "Paid orders ÷ sessions",
                "Prevents conflicting readings",
              ],
            },
            {
              cellsAr: [
                "المقام",
                "جلسات لا زوار فريدون",
                "مقام آخر يعني مؤشرًا آخر",
              ],
              cellsEn: [
                "Denominator",
                "Sessions, not unique visitors",
                "Another denominator is another KPI",
              ],
            },
            {
              cellsAr: [
                "الفترة والحالات",
                "يوم تقويمي، مدفوع ومشحون فقط",
                "قابلية مقارنة عبر الزمن",
              ],
              cellsEn: [
                "Period and statuses",
                "Calendar day, paid and shipped only",
                "Comparability across time",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فكّك الإيراد قبل تفسيره",
            en: "Tip: decompose revenue before interpreting it",
          },
          body: {
            ar: "الإيراد = جلسات × تحويل × متوسط طلب. حدد العامل المتحرك أولًا، فلكل عامل مالك وعلاج مختلف.",
            en: "Revenue = sessions × conversion × average order. Find the moving factor first; each factor has a different owner and cure.",
          },
        },
      },
      {
        title: {
          ar: "تثبيت التعريف في طريقة عادية (View)",
          en: "Fixing the definition in a regular view",
        },
        paragraphs: {
          ar: [
            "CREATE TEMP VIEW ينشئ طريقة مؤقتة لجلستنا التعليمية؛ في الإنتاج تحذف TEMP فتبقى الطريقة في القاعدة لكل الفريق. داخلها خطوة شهرية مسماة ثم متوسط طلب محسوب مرة واحدة. لاحظ أن الطريقة لا تخزن صفوفًا: الاستعلام الثاني SELECT منها ينفذ تعريفها على البيانات الحالية لحظة القراءة.",
            "متوسط طلب أبريل 68.5 أقل من مارس 76.13 رغم أننا لا نعرف بعد سبب الانخفاض. قيمة الطريقة ليست الرقم بل أن كل لوحة وتقرير سيقرأ التعريف نفسه؛ إذا تغير تعريف الإيراد يومًا عدلته في مكان واحد فتحدثت كل التقارير معًا بدل مطاردتها ملفًا ملفًا.",
          ],
          en: [
            "CREATE TEMP VIEW creates a session-only view for our lesson; in production you drop TEMP so the view persists in the database for the whole team. Inside it, a named monthly step and an average order computed exactly once. Note the view stores no rows: the second SELECT from it executes its definition on current data at read time.",
            "April's average order of 68.5 is below March's 76.13, though we do not yet know why. The view's value is not the number but that every dashboard and report reads the same definition; if the revenue definition changes one day, you edit one place and every report updates together instead of hunting file by file.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TEMP VIEW monthly_kpis AS\nWITH m(month, orders, revenue) AS (VALUES\n  ('2026-03', 4, 304.5), ('2026-04', 3, 205.5))\nSELECT month, orders, revenue,\n  ROUND(revenue / orders, 2) AS aov\nFROM m;\nSELECT * FROM monthly_kpis ORDER BY month;",
          explanation: {
            ar: "طريقة عادية تثبت تعريف المؤشر الشهري في مكان واحد.",
            en: "A regular view fixing the monthly KPI definition in one place.",
          },
          expectedOutput: "2026-03|4|304.5|76.13\n2026-04|3|205.5|68.5",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الطريقة العادية لا تسرّع الاستعلام",
            en: "Warning: a regular view does not speed up the query",
          },
          body: {
            ar: "هي اسم وتعريف موحد لا تخزين؛ التسريع يحتاج فهرسًا أو طريقة مادية بحداثة موثقة كما في كورس PostgreSQL.",
            en: "It is a name and a unified definition, not storage; speed needs an index or a materialized view with documented freshness, as in the PostgreSQL course.",
          },
        },
      },
      {
        title: {
          ar: "احتفاظ وفقدان بين شهرين دون خلط الجدد",
          en: "Retention and churn between two months without mixing in new customers",
        },
        paragraphs: {
          ar: [
            "خطوة prev تجمع عملاء مارس الأربعة، وخطوة curr عملاء أبريل الثلاثة، والتقاطع JOIN بينهما يعطي المُحتفظ بهم فقط: عميلان. العميل الخامس جديد في أبريل فلا يدخل البسط ولا المقام. الاحتفاظ 2 من 4 أي 50%، والفقدان متممه 50%.",
            "لو قسمت نشطي أبريل الثلاثة على نشطي مارس الأربعة لادعيت احتفاظًا 75% كاذبًا يخفي تسرب نصف القاعدة. هذا الخطأ وحده يفسر شركات تنمو اكتسابًا وتموت احتفاظًا. الدرس التالي يعمم الفكرة: أفواج شهرية تتبع كل جيل عملاء عبر الزمن.",
          ],
          en: [
            "The prev step collects March's four customers, curr collects April's three, and their JOIN intersection gives only the retained: two customers. Customer five is new in April and enters neither numerator nor denominator. Retention is 2 of 4, that is 50%, and churn is its 50% complement.",
            "Dividing April's three actives by March's four would claim a false 75% retention hiding the leak of half the base. This single error explains companies that grow by acquisition and die by retention. The next lesson generalizes the idea: monthly cohorts tracking each customer generation over time.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH activity(customer_id, month) AS (VALUES\n  (1,'2026-03'),(2,'2026-03'),(3,'2026-03'),(4,'2026-03'),\n  (1,'2026-04'),(2,'2026-04'),(5,'2026-04')),\nprev AS (SELECT customer_id FROM activity WHERE month='2026-03'),\ncurr AS (SELECT customer_id FROM activity WHERE month='2026-04')\nSELECT (SELECT COUNT(*) FROM prev) AS prev_active,\n  (SELECT COUNT(*) FROM prev JOIN curr USING(customer_id)) AS retained,\n  ROUND((SELECT COUNT(*) FROM prev JOIN curr USING(customer_id)) * 100.0\n        / NULLIF((SELECT COUNT(*) FROM prev), 0), 1) AS retention_pct\nFROM prev LIMIT 1;",
          explanation: {
            ar: "تقاطع فترتين يعزل المُحتفظ بهم عن الجدد، وNULLIF يحمي القسمة.",
            en: "Intersecting two periods isolates retained from new, and NULLIF guards the division.",
          },
          expectedOutput: "4|2|50.0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: عرّف النشاط قبل قياس الاحتفاظ",
            en: "Note: define activity before measuring retention",
          },
          body: {
            ar: "شراء مدفوع أم تسجيل دخول أم استخدام ميزة؟ تعريف النشاط يغير الرقم والقرار معًا.",
            en: "A paid purchase, a login, or a feature use? The activity definition changes both the number and the decision.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مؤشر بلا مقام موثق",
          en: "Mistake: a KPI without a documented denominator",
        },
        body: {
          ar: "تحويل على جلسات غير تحويل على زوار؛ اكتب المعادلة كاملة مع كل تقرير.",
          en: "Conversion over sessions is not conversion over visitors; write the full formula with every report.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عدّ الجدد ضمن الاحتفاظ",
          en: "Mistake: counting new customers as retention",
        },
        body: {
          ar: "الاحتفاظ تقاطع فترتين؛ الجدد اكتساب يروى في تقرير منفصل.",
          en: "Retention is a two-period intersection; new customers are acquisition, told in a separate report.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قسمة صحيحة تبتلع النسبة",
          en: "Mistake: integer division swallowing the percentage",
        },
        body: {
          ar: "اضرب في 100.0 قبل القسمة أو حوّل أحد الطرفين إلى عدد عشري.",
          en: "Multiply by 100.0 before dividing, or cast one side to a decimal.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحويل القنوات",
          en: "Exercise: channel conversion",
        },
        prompt: {
          ar: "من جدول قنوات: بحث 1000 جلسة و50 طلبًا، اجتماعي 2000 و40، بريد 500 و45. احسب معدل تحويل كل قناة ورتب تنازليًا.",
          en: "From a channel table: search 1000 sessions and 50 orders, social 2000 and 40, email 500 and 45. Compute each channel's conversion rate, ordered descending.",
        },
        requirements: {
          ar: [
            "معادلة واحدة لكل قناة بمقام جلساتها.",
            "ترتيب حتمي بالنسبة ثم الاسم.",
          ],
          en: [
            "One formula per channel over its own sessions.",
            "Deterministic order by rate then name.",
          ],
        },
        hint: {
          ar: "VALUES داخل WITH ثم ROUND(orders * 100.0 / sessions, 1).",
          en: "VALUES inside WITH, then ROUND(orders * 100.0 / sessions, 1).",
        },
        solution: {
          language: "sql",
          code: "WITH ch(channel, sessions, orders) AS (VALUES\n  ('search',1000,50),('social',2000,40),('email',500,45))\nSELECT channel, ROUND(orders * 100.0 / sessions, 1) AS conversion_pct\nFROM ch ORDER BY conversion_pct DESC, channel;",
          explanation: {
            ar: "البريد 9.0% ثم البحث 5.0% ثم الاجتماعي 2.0%: حجم الاجتماعية الأكبر لا يعني كفاءتها.",
            en: "Email 9.0%, then search 5.0%, then social 2.0%: social's larger volume does not mean efficiency.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فقدان من احتفاظ معلوم",
          en: "Exercise: churn from known retention",
        },
        prompt: {
          ar: "قاعدة سابقة 800 عميل بقي منهم 620. احسب الاحتفاظ والفقدان باستعلام واحد مع حماية قسمة.",
          en: "A previous base of 800 customers kept 620. Compute retention and churn in one query with division protection.",
        },
        requirements: {
          ar: ["الفقدان متمم الاحتفاظ إلى 100.", "NULLIF حول المقام."],
          en: [
            "Churn is retention's complement to 100.",
            "NULLIF around the denominator.",
          ],
        },
        hint: {
          ar: "ROUND(620 * 100.0 / NULLIF(800, 0), 1) ثم اطرح من 100.",
          en: "ROUND(620 * 100.0 / NULLIF(800, 0), 1), then subtract from 100.",
        },
        solution: {
          language: "sql",
          code: "SELECT ROUND(620 * 100.0 / NULLIF(800, 0), 1) AS retention_pct,\n  ROUND(100.0 - 620 * 100.0 / NULLIF(800, 0), 1) AS churn_pct;",
          explanation: {
            ar: "احتفاظ 77.5% وفقدان 22.5%؛ الرقمان وجهان لتعريف نشاط واحد.",
            en: "Retention 77.5% and churn 22.5%; both faces of one activity definition.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المؤشر عقد: معادلة ومقام وفترة وحالات موثقة.",
      "فكّك الإيراد: جلسات × تحويل × متوسط طلب.",
      "الطريقة العادية تثبت التعريف في مكان واحد بلا تخزين.",
      "الاحتفاظ تقاطع فترتين والجدد اكتساب منفصل.",
      "احمِ القسمة بـNULLIF واضرب في 100.0 قبل القسمة.",
    ],
    takeawaysEn: [
      "A KPI is a contract: documented formula, denominator, period, statuses.",
      "Decompose revenue: sessions × conversion × average order.",
      "A regular view fixes the definition in one place without storage.",
      "Retention is a two-period intersection; new customers are separate acquisition.",
      "Guard division with NULLIF and multiply by 100.0 before dividing.",
    ],
    glossary: [
      {
        term: "KPI",
        definition: {
          ar: "مؤشر أداء رئيسي بمعادلة ومقام وفترة موثقة.",
          en: "Key performance indicator with documented formula, denominator, period.",
        },
      },
      {
        term: "Conversion rate",
        definition: {
          ar: "طلبات مدفوعة مقسومة على جلسات أو مقام معلن.",
          en: "Paid orders divided by sessions or a declared denominator.",
        },
      },
      {
        term: "Average order value",
        definition: {
          ar: "الإيراد مقسومًا على عدد الطلبات المميزة.",
          en: "Revenue divided by distinct order count.",
        },
      },
      {
        term: "View",
        definition: {
          ar: "استعلام مسمى محفوظ ينفذ عند كل قراءة بلا تخزين.",
          en: "A stored named query executed on each read, without storage.",
        },
      },
      {
        term: "Retention / churn",
        definition: {
          ar: "نسبة عودة عملاء فترة سابقة ومتممها الفقدان.",
          en: "Share of previous-period customers returning, and its complement, churn.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: analytical KPIs\nWITH daily(day, sessions, orders, revenue) AS (VALUES\n  ('2026-03-01', 200, 10, 750.0),\n  ('2026-03-02', 250, 10, 800.0),\n  ('2026-03-03', 100, 8, 720.0))\nSELECT day,\n  ROUND(orders * 100.0 / sessions, 1) AS conversion_pct,\n  ROUND(revenue / orders, 2) AS aov,\n  ROUND(revenue / sessions, 2) AS revenue_per_session\nFROM daily ORDER BY day;",
    quiz: [
      {
        questionAr: "معدل تحويل موثق التعريف يحتاج أساسًا؟",
        questionEn: "A documented conversion rate fundamentally needs?",
        optionsAr: [
          "معادلة ومقامًا وفترة وحالات مشمولة مكتوبة",
          "رقمًا كبيرًا فقط",
          "رسمًا ملونًا",
          "مقارنة بلا فترة",
        ],
        optionsEn: [
          "A written formula, denominator, period, and included statuses",
          "Just a large number",
          "A colorful chart",
          "A comparison without a period",
        ],
        answer: 0,
        explanationAr:
          "بلا مقام وفترة لا يعرف القارئ ما يقيسه الرقم ولا يقارنه.",
        explanationEn:
          "Without denominator and period the reader cannot know what the number measures or compare it.",
      },
      {
        questionAr:
          "إيراد ثابت وجلسات تضاعفت وتحويل انخفض للنصف. التفسير الأقرب؟",
        questionEn:
          "Revenue flat, sessions doubled, conversion halved. Closest reading?",
        optionsAr: [
          "متوسط الطلب تضاعف حتمًا",
          "حركة أوسع بنية شراء أضعف؛ افحص مصدر الجلسات الجديدة",
          "خطأ قاعدة بيانات حتمًا",
          "الاحتفاظ تحسن",
        ],
        optionsEn: [
          "Average order necessarily doubled",
          "Wider traffic with weaker buying intent; inspect the new sessions' source",
          "Certainly a database error",
          "Retention improved",
        ],
        answer: 1,
        explanationAr:
          "تفكيك الإيراد يعزل العامل المتحرك: الجلسات والتحويل لا متوسط الطلب.",
        explanationEn:
          "Revenue decomposition isolates the moving factors: sessions and conversion, not average order.",
      },
      {
        questionAr: "الطريقة العادية (View) تفعل ماذا؟",
        questionEn: "What does a regular view do?",
        optionsAr: [
          "تخزن نسخة قديمة من الصفوف",
          "تسرّع أي استعلام تلقائيًا",
          "تثبت استعلامًا مسمى ينفذ على البيانات الحالية عند القراءة",
          "تحذف الجداول الأصلية",
        ],
        optionsEn: [
          "Stores a stale copy of rows",
          "Speeds any query automatically",
          "Fixes a named query executed on current data at read time",
          "Deletes the source tables",
        ],
        answer: 2,
        explanationAr:
          "لا تخزين ولا تسريع تلقائي؛ قيمتها تعريف واحد منفذ في مكان واحد.",
        explanationEn:
          "No storage and no automatic speed; its value is one definition enforced in one place.",
      },
      {
        questionAr:
          "نشطو مارس 4 ونشطو أبريل 3 منهم جديد واحد. الاحتفاظ الصحيح؟",
        questionEn:
          "March actives 4, April actives 3 including one new. Correct retention?",
        optionsAr: [
          "75% بقسمة 3 على 4",
          "100% لأن النشطين موجودون",
          "25%",
          "50% لأن المُحتفظ بهم 2 من قاعدة 4",
        ],
        optionsEn: [
          "75% by dividing 3 by 4",
          "100% because actives exist",
          "25%",
          "50% because retained are 2 of a base of 4",
        ],
        answer: 3,
        explanationAr: "الجديد اكتساب لا احتفاظ؛ البسط تقاطع الفترتين فقط.",
        explanationEn:
          "The new customer is acquisition, not retention; the numerator is only the two-period intersection.",
      },
    ],
  },
  {
    slug: "cohort-analysis-sql",
    titleAr:
      "تحليل الأفواج (Cohort Analysis) بـSQL: كل جيل عملاء يروي قصته عبر الزمن",
    titleEn:
      "Cohort analysis in SQL: each customer generation tells its story over time",
    summaryAr:
      "الفوج مجموعة عملاء بدأوا في الشهر نفسه؛ نتتبع عودتهم شهرًا بعد شهر بفارق زمني (Month Offset) من شهر البداية، ونبني جدول احتفاظ مثلثيًا بتجميع شرطي محوري، مع حذر من الأفواج غير المكتملة التي لم يمر عليها الوقت الكافي.",
    summaryEn:
      "A cohort is a group of customers who started in the same month; we track their return month by month with a month offset from the start month, and build a triangular retention table with pivot conditional aggregation, wary of incomplete cohorts that have not had enough time pass.",
    duration: "75 دقيقة",
    source: "https://www.postgresql.org/docs/current/functions-datetime.html",
    prerequisitesAr: [
      "درس المؤشرات والاحتفاظ السابق في هذه الوحدة.",
      "CTE وتجميع شرطي بـCASE من الوحدة الثانية.",
    ],
    prerequisitesEn: [
      "The previous KPI and retention lesson in this unit.",
      "CTEs and CASE conditional aggregation from unit two.",
    ],
    objectivesAr: [
      "تعريف فوج العميل بشهر أول شراء مدفوع له.",
      "حساب الفارق الزمني بالأشهر بين شهر النشاط وشهر الفوج.",
      "استخدام حجم الفوج مقامًا ثابتًا لنسب الاحتفاظ.",
      "بناء جدول أفواج محوري بأعمدة M0 وM1 وM2 بتجميع شرطي.",
      "قراءة الجدول المثلثي وتمييز الفوج غير المكتمل من الفوج المتسرب.",
    ],
    objectivesEn: [
      "Define a customer's cohort by their first paid purchase month.",
      "Compute the month offset between activity month and cohort month.",
      "Use cohort size as the fixed denominator for retention percentages.",
      "Build a pivot cohort table with M0, M1, M2 columns via conditional aggregation.",
      "Read the triangular table and distinguish an incomplete cohort from a leaking one.",
    ],
    explanationAr: [
      "متوسط الاحتفاظ العام يكذب بهدوء: قد يتحسن لأن عملاء جددًا كثيرين دخلوا، بينما كل جيل قديم يتسرب أسرع. تحليل الأفواج (Cohort Analysis) يصلح الكذبة بتقسيم العملاء حسب شهر بدايتهم وتتبع كل جيل وحده: فوج يناير بعد شهر وبعد شهرين، وفوج فبراير بعد شهر، وهكذا. عندها ترى أثر تغيير منتج أو سعر في الجيل الذي عاشه لا في متوسط مخلوط.",
      "ثلاث خطوات مسماة تبني كل شيء: firsts تحسب شهر أول شراء لكل عميل بـMIN، وactivity تربط كل نشاط بفوجه وتحسب الفارق بالأشهر (Month Offset) صفرًا لشهر البداية وواحدًا للتالي، وsizes تعد حجم كل فوج مقامًا ثابتًا لا يتغير مهما تسرب. ثبات المقام هو جوهر الصدق: النسبة تنخفض لأن البسط ينقص لا لأن المقام يتحرك.",
      "التجميع الشرطي المحوري يحوّل الصفوف إلى أعمدة M0 وM1 وM2 في صف واحد لكل فوج، وCOUNT DISTINCT داخل كل شرط يعد العملاء لا الطلبات، فعميل اشترى ثلاث مرات في الشهر نفسه يعد مرة واحدة في احتفاظ ذلك الشهر. الخلية الفارغة أو الصفر في آخر الجدول قد تعني أن الوقت لم يمر بعد لا أن الجميع رحل؛ هذا هو الشكل المثلثي الطبيعي لجداول الأفواج.",
      "اقرأ الجدول في اتجاهين: أفقيًا قصة جيل واحد عبر عمره، وعموديًا مقارنة الأجيال عند العمر نفسه — هل فوج فبراير عند M1 أفضل من فوج يناير عند M1؟ الثاني هو سؤال التحسن الحقيقي. وفي PostgreSQL تستبدل حساب الفارق النصي بـdate_trunc وAGE أو فرق أشهر من extract، والمنطق نفسه. بوابة الوحدة 60%.",
    ],
    explanationEn: [
      "Average overall retention lies quietly: it may improve because many new customers arrived, while every old generation leaks faster. Cohort analysis fixes the lie by splitting customers by their start month and tracking each generation alone: January's cohort after one month and two, February's after one, and so on. Then you see a product or price change's effect on the generation that lived it, not in a blended average.",
      "Three named steps build everything: firsts computes each customer's first purchase month with MIN, activity joins each activity to its cohort and computes the month offset—zero for the start month, one for the next—and sizes counts each cohort as a fixed denominator that never moves however much it leaks. The fixed denominator is the heart of honesty: the percentage falls because the numerator shrinks, not because the denominator moves.",
      "Pivot conditional aggregation turns rows into M0, M1, M2 columns in one row per cohort, and COUNT DISTINCT inside each condition counts customers, not orders, so a customer buying three times in a month counts once in that month's retention. An empty or zero cell at the table's edge may mean time has not passed yet, not that everyone left; that is the natural triangular shape of cohort tables.",
      "Read the table two ways: horizontally, one generation's story across its life; vertically, generations compared at the same age—is February's cohort at M1 better than January's at M1? The second is the real improvement question. In PostgreSQL you replace the text offset arithmetic with date_trunc and AGE or an extract-based month difference; the logic is identical. The unit gate is 60%.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل سطرًا سطرًا: شهر أول شراء لكل عميل",
          en: "Easy example line by line: each customer's first purchase month",
        },
        paragraphs: {
          ar: [
            "جدول orders الصغير فيه عشرة صفوف نشاط لستة عملاء عبر ثلاثة أشهر. GROUP BY customer_id يجمع صفوف كل عميل، وMIN(month) يلتقط أبكر شهر لأن النصوص بصيغة سنة-شهر تترتب زمنيًا كما تترتب أبجديًا. النتيجة: أربعة عملاء فوج يناير وعميلان فوج فبراير.",
            "تعريف البداية قرار عمل لا تفصيل تقني: أول شراء مدفوع أم أول تسجيل أم أول استخدام؟ اختر حدث القيمة الذي تريد قياس بقائه، ووثقه، ولا تغيره بين التقارير وإلا قارنت أجيالًا معرّفة بطرق مختلفة.",
          ],
          en: [
            "The small orders table holds ten activity rows for six customers across three months. GROUP BY customer_id gathers each customer's rows, and MIN(month) picks the earliest month because year-month text sorts chronologically exactly as it sorts alphabetically. The result: four customers in January's cohort and two in February's.",
            "Defining the start is a business decision, not a technical detail: first paid purchase, first signup, or first use? Choose the value event whose survival you want to measure, document it, and never change it between reports, or you will compare generations defined in different ways.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH orders(customer_id, month) AS (VALUES\n  (1,'2026-01'),(2,'2026-01'),(3,'2026-01'),(4,'2026-01'),\n  (1,'2026-02'),(2,'2026-02'),(5,'2026-02'),(6,'2026-02'),\n  (1,'2026-03'),(5,'2026-03'))\nSELECT customer_id, MIN(month) AS cohort_month\nFROM orders GROUP BY customer_id ORDER BY customer_id;",
          explanation: {
            ar: "شهر الفوج هو أبكر شهر نشاط لكل عميل.",
            en: "A customer's cohort month is their earliest activity month.",
          },
          expectedOutput:
            "1|2026-01\n2|2026-01\n3|2026-01\n4|2026-01\n5|2026-02\n6|2026-02",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صيغة سنة-شهر تترتب زمنيًا",
            en: "Tip: year-month text sorts chronologically",
          },
          body: {
            ar: "substr لاستخراج السنة والشهر يعمل في SQLite؛ في PostgreSQL استخدم date_trunc('month', ...) على تاريخ حقيقي.",
            en: "substr extracting year and month works in SQLite; in PostgreSQL use date_trunc('month', ...) on a real date.",
          },
        },
      },
      {
        title: {
          ar: "جدول الأفواج المحوري كاملًا",
          en: "The complete pivot cohort table",
        },
        paragraphs: {
          ar: [
            "خطوة activity تحسب الفارق: فرق السنوات في اثني عشر زائد فرق الأشهر، فيكون نشاط فوج يناير في مارس فارقه اثنان. ثم التجميع الشرطي يعد العملاء المميزين عند كل فارق، وحجم الفوج من خطوة sizes مقام نسبة M1. كل خطوة تختبر منفردة قبل تركيبها، كعادة خطوات CTE المسماة.",
            "فوج يناير: أربعة بدأوا، عاد اثنان بعد شهر (50%) وواحد بعد شهرين. فوج فبراير: اثنان بدأوا وعاد واحد بعد شهر (50%)، وخلية M2 صفر لأن أبريل لم يأتِ بعد في بياناتنا لا لأن العميل رحل حتمًا. الخلط بين «لم يحن الوقت» و«تسرب» أشهر أخطاء قراءة الأفواج.",
          ],
          en: [
            "The activity step computes the offset: year difference times twelve plus month difference, so January cohort activity in March has offset two. Conditional aggregation then counts distinct customers at each offset, with cohort size from the sizes step as the M1 percentage denominator. Each step is tested alone before composing, as named CTE steps should be.",
            "January's cohort: four started, two returned after one month (50%) and one after two. February's: two started, one returned after one month (50%), and its M2 cell is zero because April has not arrived in our data, not because the customer certainly left. Confusing 'not yet time' with 'leaked' is the most famous cohort-reading error.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH orders(customer_id, month) AS (VALUES\n  (1,'2026-01'),(2,'2026-01'),(3,'2026-01'),(4,'2026-01'),\n  (1,'2026-02'),(2,'2026-02'),(5,'2026-02'),(6,'2026-02'),\n  (1,'2026-03'),(5,'2026-03')),\nfirsts AS (SELECT customer_id, MIN(month) AS cohort_month\n  FROM orders GROUP BY customer_id),\nactivity AS (SELECT DISTINCT f.cohort_month, o.customer_id,\n  (CAST(substr(o.month,1,4) AS INTEGER)\n   - CAST(substr(f.cohort_month,1,4) AS INTEGER)) * 12\n  + CAST(substr(o.month,6,2) AS INTEGER)\n  - CAST(substr(f.cohort_month,6,2) AS INTEGER) AS month_offset\n  FROM orders o JOIN firsts f ON f.customer_id = o.customer_id),\nsizes AS (SELECT cohort_month, COUNT(*) AS cohort_size\n  FROM firsts GROUP BY cohort_month)\nSELECT a.cohort_month, s.cohort_size,\n  COUNT(DISTINCT CASE WHEN a.month_offset=0 THEN a.customer_id END) AS m0,\n  COUNT(DISTINCT CASE WHEN a.month_offset=1 THEN a.customer_id END) AS m1,\n  COUNT(DISTINCT CASE WHEN a.month_offset=2 THEN a.customer_id END) AS m2,\n  ROUND(COUNT(DISTINCT CASE WHEN a.month_offset=1 THEN a.customer_id END)\n        * 100.0 / s.cohort_size, 1) AS m1_retention_pct\nFROM activity a JOIN sizes s ON s.cohort_month = a.cohort_month\nGROUP BY a.cohort_month, s.cohort_size ORDER BY a.cohort_month;",
          explanation: {
            ar: "أفواج وفارق شهري وتجميع محوري بمقام ثابت في استعلام واحد.",
            en: "Cohorts, month offset, and pivot aggregation with a fixed denominator in one query.",
          },
          expectedOutput: "2026-01|4|4|2|1|50.0\n2026-02|2|2|1|0|50.0",
        },
        table: {
          title: { ar: "قراءة جدول الأفواج", en: "Reading the cohort table" },
          headers: {
            ar: ["الاتجاه", "السؤال", "مثالنا"],
            en: ["Direction", "Question", "Our example"],
          },
          rows: [
            {
              cellsAr: ["أفقي", "كيف يشيخ جيل واحد؟", "يناير: 4 ثم 2 ثم 1"],
              cellsEn: [
                "Horizontal",
                "How does one generation age?",
                "January: 4, then 2, then 1",
              ],
            },
            {
              cellsAr: [
                "عمودي عند عمر واحد",
                "هل الجيل الجديد أفضل؟",
                "M1: يناير 50% وفبراير 50%",
              ],
              cellsEn: [
                "Vertical at one age",
                "Is the new generation better?",
                "M1: January 50%, February 50%",
              ],
            },
            {
              cellsAr: [
                "حافة مثلثية",
                "تسرب أم لم يحن الوقت؟",
                "M2 فبراير صفر لعدم مرور أبريل",
              ],
              cellsEn: [
                "Triangular edge",
                "Leak or not yet time?",
                "February M2 zero: April not yet passed",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تقارن فوجًا مكتملًا بغير مكتمل",
            en: "Warning: never compare a complete cohort with an incomplete one",
          },
          body: {
            ar: "قارن الأجيال عند العمر نفسه فقط، وعلّم الخلايا التي لم يمر وقتها بدل عرضها أصفارًا مخيفة.",
            en: "Compare generations only at the same age, and mark cells whose time has not passed instead of showing frightening zeros.",
          },
        },
      },
      {
        title: {
          ar: "من الاحتفاظ إلى إيراد الفوج",
          en: "From retention to cohort revenue",
        },
        paragraphs: {
          ar: [
            "الاحتفاظ بعدد العملاء نصف القصة؛ فوج صغير عالي الإنفاق قد يساوي فوجًا كبيرًا رخيصًا. التعميم الطبيعي: استبدل عدّ العملاء عند كل فارق بمجموع إيرادهم، فيصبح الجدول إيرادًا لكل فوج عبر عمره، وأساس حساب قيمة العميل العمرية (LTV) لاحقًا في مسار البيانات.",
            "احذر مضاعفة الربط عند إضافة بنود الطلب: اجمع إيراد الطلب في خطوة مسماة أولًا ثم اربط بالأفواج، وإلا تضخم إيراد الطلبات متعددة البنود. قاعدة الوحدة الثانية تعود: خطوة لكل مستوى حبيبات، واتساق الإجمالي مع تقرير الإيراد الشهري اختبار جودة لا اختياري.",
          ],
          en: [
            "Retention by customer count is half the story; a small high-spending cohort may equal a large cheap one. The natural generalization: replace counting customers at each offset with summing their revenue, making the table revenue per cohort across its life, and the basis for lifetime value (LTV) later in the data track.",
            "Beware join multiplication when adding order items: aggregate order revenue in a named step first, then join cohorts, or multi-item orders inflate revenue. The unit-two rule returns: one step per grain level, and reconciling the total with the monthly revenue report is a mandatory quality test, not optional.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH orders(customer_id, month, revenue) AS (VALUES\n  (1,'2026-01',100.0),(2,'2026-01',80.0),\n  (1,'2026-02',60.0),(3,'2026-02',90.0),\n  (1,'2026-03',50.0)),\nfirsts AS (SELECT customer_id, MIN(month) AS cohort_month\n  FROM orders GROUP BY customer_id)\nSELECT f.cohort_month, o.month,\n  SUM(o.revenue) AS cohort_revenue\nFROM orders o JOIN firsts f ON f.customer_id = o.customer_id\nGROUP BY f.cohort_month, o.month\nORDER BY f.cohort_month, o.month;",
          explanation: {
            ar: "إيراد كل فوج في كل شهر تقويمي، أساس قيمة العميل العمرية.",
            en: "Each cohort's revenue in each calendar month, the basis of lifetime value.",
          },
          expectedOutput:
            "2026-01|2026-01|180.0\n2026-01|2026-02|60.0\n2026-01|2026-03|50.0\n2026-02|2026-02|90.0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حجم الفوج الصغير يصرخ",
            en: "Note: small cohorts shout",
          },
          body: {
            ar: "فوج من عميلين تتأرجح نسبته بخمسين نقطة بعميل واحد؛ اعرض الحجم دائمًا بجانب النسبة.",
            en: "A two-customer cohort swings fifty points on one customer; always show size beside the percentage.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقام يتحرك مع التسرب",
          en: "Mistake: a denominator that moves with leakage",
        },
        body: {
          ar: "المقام حجم الفوج عند البداية ثابتًا؛ غير ذلك تخفي النسبة التسرب.",
          en: "The denominator is cohort size at start, fixed; otherwise the percentage hides leakage.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عدّ طلبات بدل عملاء",
          en: "Mistake: counting orders instead of customers",
        },
        body: {
          ar: "COUNT DISTINCT داخل كل شرط فارق، وإلا ضخم المشترون المتكررون الاحتفاظ.",
          en: "COUNT DISTINCT inside each offset condition, or repeat buyers inflate retention.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صفر الحافة يعني رحيلًا",
          en: "Mistake: an edge zero means departure",
        },
        body: {
          ar: "الخلايا التي لم يمر وقتها تعلّم ولا تقارن بخلايا مكتملة.",
          en: "Cells whose time has not passed are marked, never compared with complete cells.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احتفاظ M2 لفوج يناير",
          en: "Exercise: January cohort M2 retention",
        },
        prompt: {
          ar: "من بيانات الدرس: فوج يناير حجمه 4 وعاد منه عميل واحد عند M2. احسب النسبة باستعلام، وفسّر لماذا لا تقارن بـM2 فبراير.",
          en: "From the lesson data: January's cohort size is 4 and one customer returned at M2. Compute the percentage in a query, and explain why it must not be compared with February's M2.",
        },
        requirements: {
          ar: ["مقام ثابت هو حجم الفوج.", "تفسير الحافة المثلثية في جملة."],
          en: [
            "Fixed denominator: cohort size.",
            "One sentence explaining the triangular edge.",
          ],
        },
        hint: {
          ar: "ROUND(1 * 100.0 / 4, 1) بداية، ثم عمّم من جدول الأفواج.",
          en: "Start with ROUND(1 * 100.0 / 4, 1), then generalize from the cohort table.",
        },
        solution: {
          language: "sql",
          code: "SELECT ROUND(1 * 100.0 / NULLIF(4, 0), 1) AS m2_retention_pct;",
          explanation: {
            ar: "25.0%؛ أما M2 فبراير فلم يحن وقته في البيانات فلا مقارنة عادلة.",
            en: "25.0%; February's M2 has not come due in the data, so no fair comparison exists.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أكبر فوج بداية",
          en: "Exercise: largest starting cohort",
        },
        prompt: {
          ar: "من خطوة firsts في الدرس، اعرض كل فوج وحجمه مرتبًا بالحجم تنازليًا ثم الشهر.",
          en: "From the lesson's firsts step, show each cohort and its size ordered by size descending, then month.",
        },
        requirements: {
          ar: ["عدّ عملاء لا صفوف نشاط.", "ترتيب حتمي بمفتاح تعادل."],
          en: [
            "Count customers, not activity rows.",
            "Deterministic order with a tiebreaker.",
          ],
        },
        hint: {
          ar: "GROUP BY cohort_month فوق firsts ثم COUNT(*).",
          en: "GROUP BY cohort_month over firsts, then COUNT(*).",
        },
        solution: {
          language: "sql",
          code: "WITH orders(customer_id, month) AS (VALUES\n  (1,'2026-01'),(2,'2026-01'),(3,'2026-01'),(4,'2026-01'),\n  (1,'2026-02'),(2,'2026-02'),(5,'2026-02'),(6,'2026-02'),\n  (1,'2026-03'),(5,'2026-03')),\nfirsts AS (SELECT customer_id, MIN(month) AS cohort_month\n  FROM orders GROUP BY customer_id)\nSELECT cohort_month, COUNT(*) AS cohort_size\nFROM firsts GROUP BY cohort_month\nORDER BY cohort_size DESC, cohort_month;",
          explanation: {
            ar: "يناير 4 ثم فبراير 2؛ الحجم يرافق كل نسبة احتفاظ تعرضها.",
            en: "January 4, then February 2; size accompanies every retention percentage you show.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الفوج جيل بدأ معًا ويتتبع وحده عبر عمره.",
      "الفارق الشهري صفر عند البداية ويزيد كل شهر.",
      "المقام حجم الفوج ثابتًا والبسط عملاء مميزون.",
      "قارن الأجيال عموديًا عند العمر نفسه فقط.",
      "صفر الحافة المثلثية وقت لم يمر لا رحيل مؤكد.",
    ],
    takeawaysEn: [
      "A cohort is a generation that started together and is tracked alone across its life.",
      "Month offset is zero at start and grows each month.",
      "Denominator is fixed cohort size; numerator is distinct customers.",
      "Compare generations vertically only at the same age.",
      "A triangular-edge zero is time not yet passed, not confirmed departure.",
    ],
    glossary: [
      {
        term: "Cohort",
        definition: {
          ar: "مجموعة عملاء بدأوا في الفترة نفسها.",
          en: "Customers who started in the same period.",
        },
      },
      {
        term: "Month offset",
        definition: {
          ar: "عدد الأشهر منذ شهر بداية الفوج.",
          en: "Months since the cohort's start month.",
        },
      },
      {
        term: "Cohort size",
        definition: {
          ar: "عدد عملاء الفوج عند البداية، مقام ثابت.",
          en: "Customers in the cohort at start, the fixed denominator.",
        },
      },
      {
        term: "Triangular table",
        definition: {
          ar: "جدول أفواج خلاياه الأخيرة لم يحن وقتها.",
          en: "Cohort table whose last cells have not come due.",
        },
      },
      {
        term: "LTV",
        definition: {
          ar: "قيمة العميل العمرية: إيراد فوجه عبر عمره.",
          en: "Lifetime value: a cohort's revenue across its life.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: cohort retention table\nWITH orders(customer_id, month) AS (VALUES\n  (1,'2026-01'),(2,'2026-01'),(3,'2026-01'),(4,'2026-01'),\n  (1,'2026-02'),(2,'2026-02'),(5,'2026-02'),(6,'2026-02'),\n  (1,'2026-03'),(5,'2026-03')),\nfirsts AS (SELECT customer_id, MIN(month) AS cohort_month\n  FROM orders GROUP BY customer_id)\nSELECT cohort_month, COUNT(*) AS cohort_size\nFROM firsts GROUP BY cohort_month ORDER BY cohort_month;",
    quiz: [
      {
        questionAr: "فوج العميل يعرّف بـ؟",
        questionEn: "A customer's cohort is defined by?",
        optionsAr: [
          "شهر أول حدث قيمة موثق كأول شراء مدفوع",
          "آخر شراء له",
          "مدينته",
          "أكبر طلباته",
        ],
        optionsEn: [
          "The month of the first documented value event, such as first paid purchase",
          "Their last purchase",
          "Their city",
          "Their largest order",
        ],
        answer: 0,
        explanationAr:
          "البداية الموثقة هي ما يجعل الجيل قابلًا للتتبع والمقارنة.",
        explanationEn:
          "The documented start is what makes a generation trackable and comparable.",
      },
      {
        questionAr: "مقام نسبة احتفاظ M1 الصحيح؟",
        questionEn: "The correct denominator for M1 retention?",
        optionsAr: [
          "نشطو الشهر الحالي",
          "حجم الفوج عند البداية ثابتًا",
          "كل عملاء المتجر",
          "طلبات الشهر",
        ],
        optionsEn: [
          "Current month actives",
          "Cohort size at start, fixed",
          "All store customers",
          "The month's orders",
        ],
        answer: 1,
        explanationAr:
          "مقام ثابت يجعل انخفاض النسبة تسربًا حقيقيًا لا حركة مقام.",
        explanationEn:
          "A fixed denominator makes a falling percentage real leakage, not denominator movement.",
      },
      {
        questionAr: "عميل اشترى ثلاث مرات في شهر M1. يسهم في بسط الاحتفاظ بـ؟",
        questionEn:
          "A customer bought three times in month M1. Their contribution to the retention numerator?",
        optionsAr: [
          "ثلاثة",
          "صفر",
          "واحد، لأننا نعد عملاء مميزين",
          "حسب قيمة الشراء",
        ],
        optionsEn: [
          "Three",
          "Zero",
          "One, because we count distinct customers",
          "By purchase value",
        ],
        answer: 2,
        explanationAr:
          "COUNT DISTINCT داخل شرط الفارق يمنع تضخيم المشترين المتكررين.",
        explanationEn:
          "COUNT DISTINCT inside the offset condition prevents repeat-buyer inflation.",
      },
      {
        questionAr:
          "خلية M2 لأحدث فوج صفر بينما الأفواج الأقدم موجبة. أول تفسير تفحصه؟",
        questionEn:
          "The newest cohort's M2 cell is zero while older cohorts are positive. First explanation to check?",
        optionsAr: [
          "المنتج انهار",
          "خطأ في MIN",
          "العملاء غيروا مدنهم",
          "لم يمر شهران على الفوج بعد؛ حافة مثلثية",
        ],
        optionsEn: [
          "The product collapsed",
          "An error in MIN",
          "Customers changed cities",
          "Two months have not passed for this cohort yet; a triangular edge",
        ],
        answer: 3,
        explanationAr:
          "قبل أي إنذار، تحقق أن وقت الخلية قد حان أصلًا في البيانات.",
        explanationEn:
          "Before any alarm, verify the cell's time has actually come due in the data.",
      },
    ],
  },
  {
    slug: "funnel-analysis-sql",
    titleAr:
      "تحليل القمع (Funnel Analysis) بـSQL: أين يتسرب المستخدمون بين الخطوات؟",
    titleEn: "Funnel analysis in SQL: where do users leak between steps?",
    summaryAr:
      "القمع خطوات مرتبة من المشاهدة إلى الدفع؛ نبني أعلامًا لكل مستخدم، ونحسب أبعد خطوة وصلها بترتيب صارم يستبعد من قفز خطوة، ثم تحويل كل خطوة إلى التي تليها والتحويل الكلي، ليعرف الفريق أين يصلح أولًا.",
    summaryEn:
      "A funnel is ordered steps from view to payment; we build per-user flags, compute the furthest step reached under strict ordering that excludes step-skippers, then each step's conversion to the next and the overall conversion, so the team knows where to fix first.",
    duration: "70 دقيقة",
    source: "https://www.postgresql.org/docs/current/queries-with.html",
    prerequisitesAr: [
      "تجميع شرطي وCTE من الوحدة الثانية ودرس الأفواج السابق.",
      "تمييز عدّ المستخدمين عن عدّ الأحداث.",
    ],
    prerequisitesEn: [
      "Conditional aggregation and CTEs from unit two and the previous cohort lesson.",
      "Distinguishing counting users from counting events.",
    ],
    objectivesAr: [
      "تعريف خطوات قمع مرتبة وحدث كل خطوة ونافذتها الزمنية.",
      "بناء أعلام خطوات لكل مستخدم بتجميع شرطي.",
      "حساب أبعد خطوة بترتيب صارم يستبعد قافزي الخطوات.",
      "حساب تحويل كل خطوة والتحويل الكلي وتسرب كل مرحلة.",
      "تفسير أكبر تسرب وتحويله إلى فرضية إصلاح قابلة للقياس.",
    ],
    objectivesEn: [
      "Define ordered funnel steps, each step's event, and its time window.",
      "Build per-user step flags with conditional aggregation.",
      "Compute the furthest step under strict ordering, excluding step-skippers.",
      "Compute each step's conversion, overall conversion, and each stage's drop-off.",
      "Interpret the largest drop-off and turn it into a measurable fix hypothesis.",
    ],
    explanationAr: [
      "القمع (Funnel) يجيب سؤالًا واحدًا: من بدأ الرحلة، أين توقف؟ خطواتنا: مشاهدة منتج، إضافة للسلة، بدء دفع، دفع مكتمل. كل خطوة حدث مسجل بمستخدم ووقت، وكل نسبة تحويل بين خطوتين متتاليتين تخبرك كفاءة تلك القفزة وحدها، بينما التحويل الكلي من الأولى إلى الأخيرة يلخص الرحلة كلها. إصلاح أكبر تسرب أولًا أرخص من تجميل خطوة سليمة.",
      "الوحدة هي المستخدم لا الحدث: مستخدم شاهد عشرين منتجًا يعد مرة في خطوة المشاهدة. لذلك أول خطوة أعلام لكل مستخدم: هل شاهد؟ هل أضاف؟ هل بدأ الدفع؟ هل دفع؟ بتجميع شرطي MAX فوق مقارنة منطقية تعطي صفرًا أو واحدًا في SQLite. من هذه الأعلام يبنى كل شيء، وتختبر بعينة يدوية قبل أي نسبة.",
      "الترتيب الصارم هو صدق القمع: مستخدم دفع دون سلة مسجلة — شراء فوري أو حدث مفقود — لا يعد واصلًا لخطوة الدفع في قمع مرتب، وإلا تجاوز عدد خطوة لاحقة عدد سابقتها وانكسرت النسب. نحسب أبعد خطوة متصلة من البداية بسلسلة شروط متداخلة، ثم نعد من وصل كل خطوة على الأقل. وثّق قرارك: قمع صارم أم أي ترتيب؟ كلاهما مشروع إن أعلن.",
      "النافذة الزمنية جزء من التعريف: دفع بعد ثلاثين يومًا من المشاهدة ليس ثمرة تلك المشاهدة بالضرورة. حدد نافذة — جلسة أو سبعة أيام مثلًا — وطبقها على ترتيب الأحداث زمنيًا في بيانات حقيقية بوقت كل حدث. مثالنا التعليمي صغير بلا أوقات لنعزل منطق الخطوات، والإنتاج يضيف شرط الوقت. بوابة الوحدة 60%.",
    ],
    explanationEn: [
      "A funnel answers one question: of those who started the journey, where did they stop? Our steps: product view, add to cart, checkout start, completed payment. Each step is an event recorded with user and time, each conversion between consecutive steps tells you that jump's efficiency alone, and overall conversion from first to last summarizes the whole journey. Fixing the largest drop-off first is cheaper than polishing a healthy step.",
      "The unit is the user, not the event: a user viewing twenty products counts once in the view step. So the first step is per-user flags: did they view, add, start checkout, pay? Conditional aggregation with MAX over a boolean comparison gives zero or one in SQLite. Everything builds from these flags, tested with a hand sample before any percentage.",
      "Strict ordering is the funnel's honesty: a user who paid without a recorded cart—buy-now or a missing event—does not count as reaching payment in an ordered funnel, or a later step's count exceeds its predecessor's and percentages break. We compute the furthest connected step from the start with nested conditions, then count who reached at least each step. Document your choice: strict funnel or any-order? Both are legitimate if declared.",
      "The time window is part of the definition: payment thirty days after a view is not necessarily that view's fruit. Set a window—a session or seven days, say—and apply it to event ordering by timestamp in real data. Our teaching example is small and timeless to isolate step logic; production adds the time condition. The unit gate is 60%.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل سطرًا سطرًا: أعلام الخطوات لكل مستخدم",
          en: "Easy example line by line: per-user step flags",
        },
        paragraphs: {
          ar: [
            "جدول events فيه ستة مستخدمين وأحداثهم. GROUP BY user_id يجمع أحداث كل مستخدم، وMAX(step='view') يعطي واحدًا إن وجدت مشاهدة واحدة على الأقل وصفرًا إن غابت، وهكذا لكل خطوة. المستخدم السادس عنده مشاهدة ودفع بلا سلة ولا بدء دفع: علماه 1 و0 و0 و1، وهو حالة الاختبار التي ستحرس صدق القمع.",
            "تحقق يدويًا قبل المضي: مستخدمان كاملا الخطوات، وواحد توقف عند بدء الدفع، وواحد عند السلة، وواحد عند المشاهدة، والسادس القافز. إن لم تطابق الأعلام عينتك اليدوية فلا نسب بعدها تستحق الثقة.",
          ],
          en: [
            "The events table holds six users and their events. GROUP BY user_id gathers each user's events, and MAX(step='view') gives one if at least one view exists and zero if absent, likewise for each step. User six has a view and a payment with no cart or checkout start: flags 1, 0, 0, 1—the test case that will guard the funnel's honesty.",
            "Verify by hand before proceeding: two users complete all steps, one stops at checkout start, one at cart, one at view, and the sixth is the skipper. If the flags do not match your hand sample, no percentage after them deserves trust.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH events(user_id, step) AS (VALUES\n  (1,'view'),(1,'cart'),(1,'checkout'),(1,'paid'),\n  (2,'view'),(2,'cart'),(2,'checkout'),\n  (3,'view'),(3,'cart'),(4,'view'),\n  (5,'view'),(5,'cart'),(5,'checkout'),(5,'paid'),\n  (6,'view'),(6,'paid'))\nSELECT user_id,\n  MAX(step='view') AS viewed, MAX(step='cart') AS carted,\n  MAX(step='checkout') AS checkout, MAX(step='paid') AS paid\nFROM events GROUP BY user_id ORDER BY user_id;",
          explanation: {
            ar: "علم صفر أو واحد لكل خطوة لكل مستخدم.",
            en: "A zero-or-one flag per step per user.",
          },
          expectedOutput:
            "1|1|1|1|1\n2|1|1|1|0\n3|1|1|0|0\n4|1|0|0|0\n5|1|1|1|1\n6|1|0|0|1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: المستخدم وحدة العد لا الحدث",
            en: "Tip: the user is the counting unit, not the event",
          },
          body: {
            ar: "عشرون مشاهدة من مستخدم واحد مشاهد واحد في القمع؛ غير ذلك تنفخ الخطوات الأولى.",
            en: "Twenty views from one user are one viewer in the funnel; otherwise early steps inflate.",
          },
        },
      },
      {
        title: {
          ar: "أبعد خطوة بترتيب صارم وتحويل كلي",
          en: "Furthest step under strict ordering and overall conversion",
        },
        paragraphs: {
          ar: [
            "خطوة per_user هي الأعلام نفسها، وخطوة valid تحسب أبعد خطوة متصلة: دفع كامل إن حضرت الخطوات الأربع، وإلا بدء دفع إن حضرت ثلاث، وهكذا نزولًا. المستخدم السادس أبعد خطوته المشاهدة فقط لأن السلسلة انقطعت، فلا يضخم عدد الدافعين. ثم SUM(reached>=k) يعد من وصل كل خطوة على الأقل.",
            "النتيجة: ستة شاهدوا، أربعة أضافوا، ثلاثة بدأوا الدفع، اثنان دفعا، وتحويل كلي 33.3%. أكبر تسرب عددي من المشاهدة إلى السلة: مستخدمان من ستة. هنا يبدأ عمل المنتج: سعر؟ صور؟ زر سلة مخفي؟ القمع يحدد مكان الحفر لا سببها.",
          ],
          en: [
            "The per_user step is the same flags, and valid computes the furthest connected step: full payment if all four steps are present, else checkout if three are, and so on down. User six's furthest step is only the view because the chain broke, so he does not inflate payers. Then SUM(reached>=k) counts who reached at least each step.",
            "The result: six viewed, four carted, three started checkout, two paid, overall conversion 33.3%. The largest numeric drop-off is view to cart: two of six. Here product work begins: price? photos? a hidden cart button? The funnel locates the dig, not its cause.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH events(user_id, step) AS (VALUES\n  (1,'view'),(1,'cart'),(1,'checkout'),(1,'paid'),\n  (2,'view'),(2,'cart'),(2,'checkout'),\n  (3,'view'),(3,'cart'),(4,'view'),\n  (5,'view'),(5,'cart'),(5,'checkout'),(5,'paid'),\n  (6,'view'),(6,'paid')),\nper_user AS (SELECT user_id,\n  MAX(step='view') AS s1, MAX(step='cart') AS s2,\n  MAX(step='checkout') AS s3, MAX(step='paid') AS s4\n  FROM events GROUP BY user_id),\nvalid AS (SELECT user_id,\n  CASE WHEN s1 AND s2 AND s3 AND s4 THEN 4\n       WHEN s1 AND s2 AND s3 THEN 3\n       WHEN s1 AND s2 THEN 2\n       WHEN s1 THEN 1 ELSE 0 END AS reached\n  FROM per_user)\nSELECT SUM(reached>=1) AS viewed, SUM(reached>=2) AS carted,\n  SUM(reached>=3) AS checkout, SUM(reached>=4) AS paid,\n  ROUND(SUM(reached>=4) * 100.0 / SUM(reached>=1), 1)\n    AS overall_conversion_pct\nFROM valid;",
          explanation: {
            ar: "سلسلة متصلة من البداية تستبعد قافز الخطوات من الدافعين.",
            en: "A connected chain from the start excludes the step-skipper from payers.",
          },
          expectedOutput: "6|4|3|2|33.3",
        },
        table: {
          title: {
            ar: "قراءة القمع خطوة خطوة",
            en: "Reading the funnel step by step",
          },
          headers: {
            ar: ["الخطوة", "المستخدمون", "تحويل من السابق"],
            en: ["Step", "Users", "Conversion from previous"],
          },
          rows: [
            {
              cellsAr: ["مشاهدة", "6", "—"],
              cellsEn: ["View", "6", "—"],
            },
            {
              cellsAr: ["سلة", "4", "66.7%"],
              cellsEn: ["Cart", "4", "66.7%"],
            },
            {
              cellsAr: ["بدء دفع", "3", "75.0%"],
              cellsEn: ["Checkout", "3", "75.0%"],
            },
            {
              cellsAr: ["دفع", "2", "66.7%"],
              cellsEn: ["Paid", "2", "66.7%"],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خطوة لاحقة أكبر من سابقتها تعني كسر ترتيب",
            en: "Warning: a later step larger than its predecessor means broken ordering",
          },
          body: {
            ar: "إما قافزون دخلوا بلا سلسلة أو أحداث مفقودة التسجيل؛ أصلح التعريف أو التسجيل قبل تفسير النسب.",
            en: "Either skippers entered without a chain or events are missing from logging; fix the definition or the logging before interpreting percentages.",
          },
        },
      },
      {
        title: {
          ar: "تحويل كل خطوة بـLAG فوق أعداد الخطوات",
          en: "Each step's conversion with LAG over step counts",
        },
        paragraphs: {
          ar: [
            "جدول steps الصغير يحمل أعداد القسم السابق، وLAG(users) يجلب عدد الخطوة السابقة في ترتيب معلن بـCASE لأن أسماء الخطوات لا تترتب أبجديًا بترتيب الرحلة. قسمة كل عدد على سابقه تعطي تحويل القفزة وحدها: سلة 66.7% وبدء دفع 75% ودفع 66.7%.",
            "أضعف قفزتين متساويتان نسبيًا لكن تسرب المشاهدة إلى السلة أكبر عددًا وأبكر في الرحلة، وإصلاحه يغذي كل ما بعده. فرضية قابلة للقياس: إظهار زر سلة ثابت يرفع تحويل المشاهدة إلى سلة من 66.7% إلى 75% خلال أسبوعين، تقاس بالقمع نفسه وبتعريفه نفسه.",
          ],
          en: [
            "The small steps table carries the previous section's counts, and LAG(users) fetches the previous step's count in an order declared by CASE, because step names do not alphabetically sort in journey order. Dividing each count by its predecessor gives that jump's conversion alone: cart 66.7%, checkout 75%, payment 66.7%.",
            "The two weakest jumps tie in percentage, but view-to-cart drop-off is larger in count and earlier in the journey, and fixing it feeds everything after. A measurable hypothesis: a sticky cart button lifts view-to-cart conversion from 66.7% to 75% within two weeks, measured by the same funnel with the same definition.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH steps(step, users) AS (VALUES\n  ('view',6),('cart',4),('checkout',3),('paid',2))\nSELECT step, users,\n  ROUND(users * 100.0 / LAG(users) OVER (ORDER BY\n    CASE step WHEN 'view' THEN 1 WHEN 'cart' THEN 2\n              WHEN 'checkout' THEN 3 ELSE 4 END), 1)\n    AS step_conversion_pct\nFROM steps;",
          explanation: {
            ar: "LAG فوق أعداد مرتبة بترتيب الرحلة المعلن.",
            en: "LAG over counts ordered by the declared journey order.",
          },
          expectedOutput: "view|6|\ncart|4|66.7\ncheckout|3|75.0\npaid|2|66.7",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: النافذة الزمنية جزء من تعريف القمع",
            en: "Note: the time window is part of the funnel definition",
          },
          body: {
            ar: "في الإنتاج اشترط ترتيب أوقات الأحداث داخل نافذة معلنة كجلسة أو سبعة أيام.",
            en: "In production require event timestamps ordered inside a declared window such as a session or seven days.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عدّ أحداث بدل مستخدمين",
          en: "Mistake: counting events instead of users",
        },
        body: {
          ar: "أعلام لكل مستخدم أولًا، وإلا نفخ المتكررون الخطوات الأولى.",
          en: "Per-user flags first, or repeaters inflate the early steps.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قمع بلا ترتيب صارم معلن",
          en: "Mistake: a funnel with no declared strict ordering",
        },
        body: {
          ar: "القافزون يكسرون تسلسل الأعداد والنسب؛ أعلن صارمًا أم أي ترتيب.",
          en: "Skippers break count sequence and percentages; declare strict or any-order.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قمع بلا نافذة زمنية",
          en: "Mistake: a funnel with no time window",
        },
        body: {
          ar: "دفع بعد شهر ليس ثمرة مشاهدة اليوم بالضرورة؛ حدد نافذة ووثقها.",
          en: "Payment a month later is not necessarily today's view's fruit; set and document a window.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تسرب كل قفزة عددًا",
          en: "Exercise: each jump's drop-off in count",
        },
        prompt: {
          ar: "من أعداد الدرس 6 و4 و3 و2، احسب تسرب كل قفزة عددًا باستعلام، وحدد أكبرها.",
          en: "From the lesson counts 6, 4, 3, 2, compute each jump's drop-off count in a query and identify the largest.",
        },
        requirements: {
          ar: ["LAG بترتيب رحلة معلن.", "تسرب = سابق ناقص حالي."],
          en: [
            "LAG in declared journey order.",
            "Drop-off equals previous minus current.",
          ],
        },
        hint: {
          ar: "LAG(users) OVER (ORDER BY ترتيب الخطوة) ناقص users.",
          en: "LAG(users) OVER (ORDER BY step order) minus users.",
        },
        solution: {
          language: "sql",
          code: "WITH steps(step, users) AS (VALUES\n  ('view',6),('cart',4),('checkout',3),('paid',2))\nSELECT step,\n  LAG(users) OVER (ORDER BY CASE step WHEN 'view' THEN 1\n    WHEN 'cart' THEN 2 WHEN 'checkout' THEN 3 ELSE 4 END)\n    - users AS drop_off\nFROM steps;",
          explanation: {
            ar: "سلة تسرب 2 وبدء دفع 1 ودفع 1؛ أكبر تسرب مشاهدة إلى سلة.",
            en: "Cart drop-off 2, checkout 1, payment 1; the largest is view to cart.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كشف القافز",
          en: "Exercise: spotting the skipper",
        },
        prompt: {
          ar: "من أعلام الدرس، اكتب استعلامًا يعرض المستخدمين الذين دفعوا دون سلة، وفسّر معالجتهم في قمع صارم.",
          en: "From the lesson flags, write a query showing users who paid without a cart, and explain their treatment in a strict funnel.",
        },
        requirements: {
          ar: [
            "شرطان على علمين في خطوة per_user.",
            "تفسير: أبعد خطوة متصلة لا تتجاوز المشاهدة.",
          ],
          en: [
            "Two conditions on flags in the per_user step.",
            "Explanation: furthest connected step does not pass the view.",
          ],
        },
        hint: {
          ar: "WHERE s4 = 1 AND s2 = 0 فوق أعلام كل مستخدم.",
          en: "WHERE s4 = 1 AND s2 = 0 over per-user flags.",
        },
        solution: {
          language: "sql",
          code: "WITH events(user_id, step) AS (VALUES\n  (1,'view'),(1,'cart'),(1,'checkout'),(1,'paid'),\n  (6,'view'),(6,'paid')),\nper_user AS (SELECT user_id, MAX(step='cart') AS s2,\n  MAX(step='paid') AS s4 FROM events GROUP BY user_id)\nSELECT user_id FROM per_user WHERE s4 = 1 AND s2 = 0;",
          explanation: {
            ar: "المستخدم 6 وحده؛ في القمع الصارم أبعد خطوته المشاهدة ويفحص سبب قفزه منفصلًا.",
            en: "User 6 alone; in the strict funnel his furthest step is the view, and his skipping reason is investigated separately.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القمع خطوات مرتبة معلنة بنافذة زمنية موثقة.",
      "أعلام لكل مستخدم قبل أي نسبة.",
      "أبعد خطوة متصلة تستبعد قافزي الخطوات.",
      "تحويل القفزة يعزل كفاءة كل مرحلة وحدها.",
      "أكبر تسرب أول إصلاح وفرضية تقاس بالقمع نفسه.",
    ],
    takeawaysEn: [
      "A funnel is declared ordered steps with a documented time window.",
      "Per-user flags before any percentage.",
      "The furthest connected step excludes step-skippers.",
      "Jump conversion isolates each stage's efficiency alone.",
      "The largest drop-off is the first fix, a hypothesis measured by the same funnel.",
    ],
    glossary: [
      {
        term: "Funnel",
        definition: {
          ar: "خطوات مرتبة من بداية رحلة إلى هدفها.",
          en: "Ordered steps from a journey's start to its goal.",
        },
      },
      {
        term: "Drop-off",
        definition: {
          ar: "مستخدمون توقفوا بين خطوتين متتاليتين.",
          en: "Users who stopped between two consecutive steps.",
        },
      },
      {
        term: "Step conversion",
        definition: {
          ar: "واصلو خطوة مقسومين على واصلي سابقتها.",
          en: "Reach of a step divided by reach of its predecessor.",
        },
      },
      {
        term: "Strict ordering",
        definition: {
          ar: "اشتراط حضور كل الخطوات السابقة بالترتيب.",
          en: "Requiring all previous steps present in order.",
        },
      },
      {
        term: "Time window",
        definition: {
          ar: "مدة قصوى معلنة لإتمام خطوات القمع.",
          en: "Declared maximum duration to complete funnel steps.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: strict funnel counts\nWITH events(user_id, step) AS (VALUES\n  (1,'view'),(1,'cart'),(1,'checkout'),(1,'paid'),\n  (2,'view'),(2,'cart'),(2,'checkout'),\n  (3,'view'),(3,'cart'),(4,'view'),\n  (5,'view'),(5,'cart'),(5,'checkout'),(5,'paid'),\n  (6,'view'),(6,'paid')),\nper_user AS (SELECT user_id,\n  MAX(step='view') AS s1, MAX(step='cart') AS s2,\n  MAX(step='checkout') AS s3, MAX(step='paid') AS s4\n  FROM events GROUP BY user_id),\nvalid AS (SELECT CASE WHEN s1 AND s2 AND s3 AND s4 THEN 4\n  WHEN s1 AND s2 AND s3 THEN 3 WHEN s1 AND s2 THEN 2\n  WHEN s1 THEN 1 ELSE 0 END AS reached FROM per_user)\nSELECT SUM(reached>=1) AS viewed, SUM(reached>=2) AS carted,\n  SUM(reached>=3) AS checkout, SUM(reached>=4) AS paid\nFROM valid;",
    quiz: [
      {
        questionAr: "وحدة العد الصحيحة في خطوة قمع؟",
        questionEn: "The correct counting unit in a funnel step?",
        optionsAr: [
          "المستخدم الواصل مرة واحدة مهما تكرر حدثه",
          "كل حدث مسجل",
          "كل جلسة بلا مستخدم",
          "أكبر حدث فقط",
        ],
        optionsEn: [
          "The reaching user once, however often their event repeats",
          "Every recorded event",
          "Every session without a user",
          "Only the largest event",
        ],
        answer: 0,
        explanationAr: "الأعلام لكل مستخدم تمنع نفخ الخطوات بتكرار الأحداث.",
        explanationEn:
          "Per-user flags prevent steps inflating through repeated events.",
      },
      {
        questionAr: "مستخدم دفع دون سلة مسجلة في قمع صارم. أبعد خطوته؟",
        questionEn:
          "A user paid without a recorded cart in a strict funnel. Their furthest step?",
        optionsAr: [
          "الدفع كاملًا",
          "آخر خطوة متصلة من البداية قبل الانقطاع",
          "بدء الدفع",
          "يستبعد من كل الخطوات",
        ],
        optionsEn: [
          "Full payment",
          "The last connected step from the start before the break",
          "Checkout start",
          "Excluded from all steps",
        ],
        answer: 1,
        explanationAr: "السلسلة المتصلة تحرس تسلسل الأعداد وصدق النسب.",
        explanationEn:
          "The connected chain guards count sequence and percentage honesty.",
      },
      {
        questionAr: "أعداد قمع: 6 ثم 4 ثم 3 ثم 2. تحويل بدء الدفع إلى دفع؟",
        questionEn:
          "Funnel counts: 6, 4, 3, 2. Checkout-to-payment conversion?",
        optionsAr: ["33.3%", "50.0%", "66.7% بقسمة 2 على 3", "75.0%"],
        optionsEn: ["33.3%", "50.0%", "66.7% by dividing 2 by 3", "75.0%"],
        answer: 2,
        explanationAr:
          "تحويل القفزة مقامها الخطوة السابقة مباشرة لا بداية القمع.",
        explanationEn:
          "Jump conversion's denominator is the immediate previous step, not the funnel start.",
      },
      {
        questionAr: "لماذا نافذة زمنية في تعريف القمع؟",
        questionEn: "Why a time window in the funnel definition?",
        optionsAr: [
          "لتسريع الاستعلام فقط",
          "لحذف المستخدمين الجدد",
          "لترتيب أسماء الخطوات",
          "حتى لا ينسب دفع بعيد زمنيًا لمشاهدة قديمة بلا صلة",
        ],
        optionsEn: [
          "Only to speed the query",
          "To delete new users",
          "To sort step names",
          "So a distant payment is not attributed to an old unrelated view",
        ],
        answer: 3,
        explanationAr: "النافذة المعلنة جزء من معنى التحويل لا تفصيل تنفيذي.",
        explanationEn:
          "The declared window is part of conversion's meaning, not an implementation detail.",
      },
    ],
  },
  {
    slug: "window-frames-lead-ntile",
    titleAr:
      "إطارات النوافذ (Window Frames) وLEAD وNTILE: متوسط متحرك ورباعيات عملاء بلا مفاجآت",
    titleEn:
      "Window frames, LEAD, and NTILE: moving averages and customer quartiles without surprises",
    summaryAr:
      "نغلق فجوات دوال النافذة: LEAD لقيمة الشهر التالي بجانب الحالي، وإطار ROWS BETWEEN صريح لمتوسط متحرك ثلاثة أشهر، وفرق RANGE الافتراضي مع الأقران المتعادلين، وNTILE لتقسيم العملاء رباعيات إيراد لشرائح تسويقية.",
    summaryEn:
      "We close the window-function gaps: LEAD for next month's value beside the current, an explicit ROWS BETWEEN frame for a three-month moving average, the default RANGE difference with tied peers, and NTILE to split customers into revenue quartiles for marketing segments.",
    duration: "70 دقيقة",
    source: "https://www.sqlite.org/windowfunctions.html",
    prerequisitesAr: [
      "درس دوال النافذة في الوحدة الثانية: ترتيب وLAG ومجموع جارٍ.",
      "تقارير شهرية بخطوات CTE مسماة.",
    ],
    prerequisitesEn: [
      "The unit-two window lesson: ranking, LAG, and running totals.",
      "Monthly reports with named CTE steps.",
    ],
    objectivesAr: [
      "جلب قيمة الصف التالي بـLEAD ومقارنتها بالحالي في الصف نفسه.",
      "بناء متوسط متحرك بإطار ROWS BETWEEN صريح الحدود.",
      "تمييز إطار RANGE الافتراضي وأثر الأقران المتعادلين عن إطار ROWS.",
      "تقسيم العملاء رباعيات إيراد بـNTILE لشرائح قابلة للفعل.",
      "اختيار الإطار وكاسر التعادل بقصد موثق لا بافتراض صامت.",
    ],
    objectivesEn: [
      "Fetch the next row's value with LEAD and compare it with the current in the same row.",
      "Build a moving average with an explicit ROWS BETWEEN frame.",
      "Distinguish the default RANGE frame and tied-peer effect from a ROWS frame.",
      "Split customers into revenue quartiles with NTILE for actionable segments.",
      "Choose frame and tiebreaker with documented intent, not silent defaults.",
    ],
    explanationAr: [
      "LAG نظرت إلى الماضي في الوحدة الثانية؛ LEAD تنظر إلى المستقبل: إيراد الشهر التالي بجانب الحالي في الصف نفسه، فترى الهبوط القادم قبل وقوعه في جدول واحد. آخر صف لا تالٍ له فيعيد NULL، وهي ليست صفرًا ولا خطأ بل حافة بيانات تعالج بعرضها فراغًا أو استبعادها من نسبة نمو تالية.",
      "الإطار (Frame) هو نافذة الصفوف التي تحسب الدالة فوقها داخل القسم. المتوسط المتحرك ثلاثة أشهر يصرّح بإطاره: ROWS BETWEEN 2 PRECEDING AND CURRENT ROW، أي الصف الحالي وسابقاه صفوفًا لا قيمًا. أول شهرين متوسطهما جزئي بعدد أقل، ويجب أن يعرف قارئ التقرير ذلك أو تبدأ العرض من الشهر الثالث.",
      "الإطار الافتراضي مع ORDER BY هو RANGE من بداية القسم حتى أقران الصف الحالي المتعادلين في قيمة الترتيب. عند تواريخ مكررة يدخل المتعادلون المجموع معًا دفعة واحدة، فيقفز المجموع الجاري قفزة قد تظنها خطأ. ROWS يعد صفوفًا فيزيائية واحدًا واحدًا. لا أحدهما صح مطلقًا: اسأل هل وحدة التحليل اليوم أم الصف؟ ثم صرّح بالإطار.",
      "NTILE(4) يقسم الصفوف المرتبة أربعة أجزاء متساوية العدد قدر الإمكان: رباعية إيراد عليا لعملاء يستحقون رعاية خاصة، ودنيا لعروض تنشيط. عند عدد لا يقبل القسمة تأخذ الأجزاء الأولى صفًا إضافيًا. الرباعية شريحة نسبية داخل بياناتك لا حد مطلق، فوثق ترتيبها وكاسر تعادلها. بوابة الوحدة 60% تختم الوحدة الرابعة.",
    ],
    explanationEn: [
      "LAG looked to the past in unit two; LEAD looks to the future: next month's revenue beside the current in the same row, so you see the coming dip before it lands, in one table. The last row has no next and returns NULL—not zero, not an error, but a data edge handled by showing it empty or excluding it from a next-growth percentage.",
      "The frame is the row window a function computes over inside its partition. A three-month moving average declares its frame: ROWS BETWEEN 2 PRECEDING AND CURRENT ROW—the current row and its two predecessors as rows, not values. The first two months average over fewer rows, and the report reader must know that, or you start display from month three.",
      "The default frame with ORDER BY is RANGE from partition start through the current row's peers tied on the ordering value. With duplicate dates, tied peers enter the sum together at once, so the running total jumps in a way you might mistake for an error. ROWS counts physical rows one by one. Neither is absolutely right: ask whether the analysis unit is the day or the row, then declare the frame.",
      "NTILE(4) splits ordered rows into four parts as equal in count as possible: a top revenue quartile for customers deserving special care, a bottom one for reactivation offers. When the count does not divide evenly, earlier parts take one extra row. A quartile is a relative segment inside your data, not an absolute threshold, so document its ordering and tiebreaker. The 60% unit gate closes unit four.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل سطرًا سطرًا: LEAD ومتوسط متحرك ثلاثة أشهر",
          en: "Easy example line by line: LEAD and a three-month moving average",
        },
        paragraphs: {
          ar: [
            "ستة أشهر إيراد في خطوة monthly. عمود next_revenue بـLEAD يجلب إيراد الصف التالي في ترتيب الشهر، فترى يناير وبجانبه فبراير 120. وعمود moving_avg_3m متوسط إطار صريح: الحالي وسابقاه. مارس متوسطه (100+120+90) على 3 أي 103.3، ويناير وفبراير متوسطان جزئيان بصف وصفين.",
            "آخر صف يونيو next_revenue فراغ NULL لأنه لا تالٍ في البيانات، ومتوسطه المتحرك 180 يلخص ربعًا صاعدًا. قارن الخام بالمتحرك: مارس الخام 90 هبوط حاد، لكن المتحرك 103.3 يقول إن الاتجاه لم ينكسر بعد؛ المتحرك يهدئ الضجيج ولا يخفي الحقيقة إن عرضته بجانب الخام لا بدلًا عنه.",
          ],
          en: [
            "Six revenue months in a monthly step. The next_revenue column with LEAD fetches the following row's revenue in month order, so January shows February's 120 beside it. The moving_avg_3m column averages an explicit frame: current and two predecessors. March averages (100+120+90) over 3, that is 103.3, while January and February are partial averages over one and two rows.",
            "June's last row has empty next_revenue NULL because no next exists in the data, and its 180 moving average summarizes a rising quarter. Compare raw with moving: March raw 90 is a sharp dip, but the 103.3 moving average says the trend has not broken yet; smoothing calms noise without hiding truth when shown beside the raw, not instead of it.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH monthly(month, revenue) AS (VALUES\n  ('2026-01',100.0),('2026-02',120.0),('2026-03',90.0),\n  ('2026-04',150.0),('2026-05',180.0),('2026-06',210.0))\nSELECT month, revenue,\n  LEAD(revenue) OVER (ORDER BY month) AS next_revenue,\n  ROUND(AVG(revenue) OVER (ORDER BY month\n    ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1)\n    AS moving_avg_3m\nFROM monthly ORDER BY month;",
          explanation: {
            ar: "قيمة تالية ومتوسط إطار صريح في استعلام شهري واحد.",
            en: "Next value and explicit-frame average in one monthly query.",
          },
          expectedOutput:
            "2026-01|100.0|120.0|100.0\n2026-02|120.0|90.0|110.0\n2026-03|90.0|150.0|103.3\n2026-04|150.0|180.0|120.0\n2026-05|180.0|210.0|140.0\n2026-06|210.0||180.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اعرض الخام بجانب المتحرك دائمًا",
            en: "Tip: always show raw beside moving",
          },
          body: {
            ar: "المتحرك وحده يخفي الهبوط الحاد؛ الخام وحده يضخم الضجيج. معًا يرويان القصة.",
            en: "Moving alone hides sharp dips; raw alone amplifies noise. Together they tell the story.",
          },
        },
      },
      {
        title: {
          ar: "RANGE الافتراضي والأقران المتعادلون مقابل ROWS",
          en: "Default RANGE and tied peers versus ROWS",
        },
        paragraphs: {
          ar: [
            "صفان في اليوم نفسه بإيراد 100 و50 ثم يوم تالٍ 80. عمود range_default هو المجموع الجاري الافتراضي: الصفان المتعادلان في التاريخ يأخذان 150 معًا لأن أقران الترتيب يدخلون الإطار دفعة واحدة. عمود rows_frame يصرّح بصفوف فيزيائية فيعطي 100 ثم 150 ثم 230 تراكمًا صفًا صفًا.",
            "أيهما تريد؟ إن كان تقريرك يوميًا فاجمع باليوم أولًا ثم راكم، وإن كان لكل طلب صف فإطار ROWS مع كاسر تعادل حتمي كرقم الطلب. الخطأ ليس اختيار أحدهما بل تركه افتراضًا صامتًا يفاجئ قارئ التقرير عند أول تاريخ مكرر.",
          ],
          en: [
            "Two rows on the same day with revenue 100 and 50, then a next day at 80. The range_default column is the default running total: the two date-tied rows both take 150 because ordering peers enter the frame together. The rows_frame column declares physical rows, giving 100, then 150, then 230, accumulating row by row.",
            "Which do you want? If your report is daily, aggregate by day first, then accumulate; if each order is a row, use a ROWS frame with a deterministic tiebreaker such as order id. The mistake is not choosing either, but leaving it a silent default that surprises the report reader at the first duplicate date.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH daily(day, revenue) AS (VALUES\n  ('2026-03-01',100.0),('2026-03-01',50.0),('2026-03-02',80.0))\nSELECT day, revenue,\n  SUM(revenue) OVER (ORDER BY day) AS range_default,\n  SUM(revenue) OVER (ORDER BY day\n    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)\n    AS rows_frame\nFROM daily;",
          explanation: {
            ar: "أقران متعادلون يدخلون معًا في RANGE ويتدرجون في ROWS.",
            en: "Tied peers enter together in RANGE and step one by one in ROWS.",
          },
          expectedOutput:
            "2026-03-01|100.0|150.0|100.0\n2026-03-01|50.0|150.0|150.0\n2026-03-02|80.0|230.0|230.0",
        },
        table: {
          title: {
            ar: "اختيار الإطار بقصد",
            en: "Choosing the frame with intent",
          },
          headers: {
            ar: ["الإطار", "وحدة العد", "متى تختاره"],
            en: ["Frame", "Counting unit", "When to choose it"],
          },
          rows: [
            {
              cellsAr: ["ROWS", "صفوف فيزيائية", "متوسط متحرك بعدد فترات ثابت"],
              cellsEn: [
                "ROWS",
                "Physical rows",
                "Moving average over a fixed period count",
              ],
            },
            {
              cellsAr: [
                "RANGE",
                "قيم ترتيب وأقرانها",
                "تراكم يومي بعد تجميع اليوم",
              ],
              cellsEn: [
                "RANGE",
                "Ordering values and their peers",
                "Daily accumulation after aggregating the day",
              ],
            },
            {
              cellsAr: [
                "افتراضي صامت",
                "RANGE دون إعلان",
                "لا تختاره؛ صرّح دائمًا",
              ],
              cellsEn: [
                "Silent default",
                "Undeclared RANGE",
                "Never choose it; always declare",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قفزة مجموع جارٍ عند تاريخ مكرر",
            en: "Warning: a running-total jump at a duplicate date",
          },
          body: {
            ar: "غالبًا أقران RANGE لا خطأ بيانات؛ افحص الإطار قبل اتهام الأرقام.",
            en: "Usually RANGE peers, not data error; inspect the frame before accusing the numbers.",
          },
        },
      },
      {
        title: {
          ar: "رباعيات عملاء بـNTILE لشرائح تسويقية",
          en: "Customer quartiles with NTILE for marketing segments",
        },
        paragraphs: {
          ar: [
            "ثمانية عملاء مرتبين بالإيراد تنازليًا، وNTILE(4) يقسمهم أربعة أجزاء من عميلين: سارة وعمر رباعية أولى، وهدى وطارق رابعة. الترتيب داخل OVER هو تعريف الشريحة، وكاسر تعادل بالاسم يجعل الحدود حتمية عند إيرادات متساوية في بيانات حقيقية.",
            "الرباعية الأولى إيرادها 560 من إجمالي 1130 أي نحو نصف الإيراد من ربع العملاء: شريحة رعاية وحماية من التسرب. والرابعة مرشحة تنشيط بعرض محسوب لا خصم عام يأكل هامش الأقوياء. الشريحة النسبية تتحرك مع بياناتك، فراجع حدودها كل فترة ولا تعاملها حدًا مطلقًا ثابتًا.",
          ],
          en: [
            "Eight customers ordered by revenue descending, and NTILE(4) splits them into four parts of two: Sara and Omar in the first quartile, Huda and Tariq in the fourth. The ordering inside OVER is the segment definition, and a name tiebreaker makes boundaries deterministic with equal revenues in real data.",
            "The first quartile's revenue is 560 of a 1130 total, about half the revenue from a quarter of customers: a care-and-protect-from-churn segment. The fourth is a reactivation candidate with a calculated offer, not a blanket discount eating the strong customers' margin. A relative segment moves with your data, so review its boundaries each period and never treat it as a fixed absolute threshold.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH cust(name, revenue) AS (VALUES\n  ('Sara',300.0),('Omar',260.0),('Lina',200.0),('Khaled',150.0),\n  ('Mona',100.0),('Yusuf',60.0),('Huda',40.0),('Tariq',20.0))\nSELECT name, revenue,\n  NTILE(4) OVER (ORDER BY revenue DESC, name) AS quartile\nFROM cust ORDER BY revenue DESC, name;",
          explanation: {
            ar: "أربعة أجزاء متساوية العدد بترتيب إيراد معلن وكاسر تعادل.",
            en: "Four equal-count parts in declared revenue order with a tiebreaker.",
          },
          expectedOutput:
            "Sara|300.0|1\nOmar|260.0|1\nLina|200.0|2\nKhaled|150.0|2\nMona|100.0|3\nYusuf|60.0|3\nHuda|40.0|4\nTariq|20.0|4",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: NTILE يقسم عددًا لا قيمة",
            en: "Note: NTILE splits by count, not by value",
          },
          body: {
            ar: "رباعيات متساوية العملاء لا متساوية الإيراد؛ هذا مقصود لشرائح قابلة للإدارة.",
            en: "Quartiles equal in customers, not in revenue; that is intended for manageable segments.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطار افتراضي صامت مع تواريخ مكررة",
          en: "Mistake: silent default frame with duplicate dates",
        },
        body: {
          ar: "صرّح بـROWS أو RANGE واعرف وحدة عدّك: صف أم قيمة.",
          en: "Declare ROWS or RANGE and know your counting unit: row or value.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط متحرك جزئي بلا تنبيه",
          en: "Mistake: partial moving average without a note",
        },
        body: {
          ar: "أول الفترات متوسطها بعدد أقل؛ علّمها أو ابدأ العرض بعد اكتمال الإطار.",
          en: "Early periods average over fewer rows; mark them or start display after the frame fills.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رباعية بلا كاسر تعادل",
          en: "Mistake: quartile without a tiebreaker",
        },
        body: {
          ar: "إيرادات متساوية على الحد تجعل الشريحة غير حتمية بين تشغيل وآخر.",
          en: "Equal revenues on the boundary make the segment nondeterministic between runs.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نمو الشهر التالي بـLEAD",
          en: "Exercise: next-month growth with LEAD",
        },
        prompt: {
          ar: "من أشهر الدرس الأولى 100 و120 و90، احسب نسبة نمو الشهر التالي لكل شهر بـLEAD، وفسّر فراغ الأخير.",
          en: "From the lesson's first months 100, 120, 90, compute each month's next-month growth percentage with LEAD, and explain the last blank.",
        },
        requirements: {
          ar: [
            "مقام النسبة إيراد الشهر الحالي.",
            "الأخير NULL لأنه لا تالٍ في البيانات.",
          ],
          en: [
            "The percentage denominator is current month revenue.",
            "The last is NULL because no next exists in the data.",
          ],
        },
        hint: {
          ar: "(LEAD(revenue) OVER (...) - revenue) * 100.0 / revenue.",
          en: "(LEAD(revenue) OVER (...) - revenue) * 100.0 / revenue.",
        },
        solution: {
          language: "sql",
          code: "WITH monthly(month, revenue) AS (VALUES\n  ('2026-01',100.0),('2026-02',120.0),('2026-03',90.0))\nSELECT month,\n  ROUND((LEAD(revenue) OVER (ORDER BY month) - revenue)\n        * 100.0 / revenue, 1) AS next_growth_pct\nFROM monthly ORDER BY month;",
          explanation: {
            ar: "يناير 20.0% وفبراير ‎-25.0%‎ ومارس فراغ؛ LEAD يرى الهبوط قبل وقوعه.",
            en: "January 20.0%, February -25.0%, March blank; LEAD sees the dip before it lands.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حصة الرباعية الأولى",
          en: "Exercise: first-quartile share",
        },
        prompt: {
          ar: "رباعية الدرس الأولى إيرادها 560 والإجمالي 1130. احسب حصتها بالنسبة، واذكر قرارًا واحدًا تبرره.",
          en: "The lesson's first quartile revenue is 560 and the total 1130. Compute its percentage share and state one decision it justifies.",
        },
        requirements: {
          ar: ["قسمة محمية ومضروبة في 100.0.", "قرار شريحة لا خصم عام."],
          en: [
            "Protected division multiplied by 100.0.",
            "A segment decision, not a blanket discount.",
          ],
        },
        hint: {
          ar: "ROUND(560 * 100.0 / NULLIF(1130, 0), 1).",
          en: "ROUND(560 * 100.0 / NULLIF(1130, 0), 1).",
        },
        solution: {
          language: "sql",
          code: "SELECT ROUND(560 * 100.0 / NULLIF(1130, 0), 1) AS top_quartile_share_pct;",
          explanation: {
            ar: "49.6% من الإيراد من ربع العملاء؛ حماية هذه الشريحة من التسرب أولى من خصم عام.",
            en: "49.6% of revenue from a quarter of customers; protecting this segment from churn beats a blanket discount.",
          },
        },
      },
    ],
    takeawaysAr: [
      "LEAD قيمة التالي بجانب الحالي وآخر صف NULL.",
      "المتوسط المتحرك إطار ROWS صريح الحدود.",
      "RANGE يدخل الأقران المتعادلين معًا وROWS يعد صفوفًا.",
      "NTILE شرائح متساوية العدد بترتيب وكاسر تعادل معلنين.",
      "صرّح بالإطار دائمًا ولا تترك افتراضًا صامتًا.",
    ],
    takeawaysEn: [
      "LEAD puts the next value beside the current; the last row is NULL.",
      "A moving average is an explicit-boundary ROWS frame.",
      "RANGE enters tied peers together; ROWS counts rows.",
      "NTILE makes equal-count segments with declared order and tiebreaker.",
      "Always declare the frame; never leave a silent default.",
    ],
    glossary: [
      {
        term: "LEAD",
        definition: {
          ar: "دالة نافذة تجلب قيمة الصف التالي في الترتيب.",
          en: "Window function fetching the next row's value in order.",
        },
      },
      {
        term: "Window frame",
        definition: {
          ar: "صفوف القسم التي تحسب الدالة فوقها لكل صف.",
          en: "The partition rows a function computes over for each row.",
        },
      },
      {
        term: "Moving average",
        definition: {
          ar: "متوسط إطار متحرك كآخر ثلاثة أشهر.",
          en: "Average over a moving frame such as the last three months.",
        },
      },
      {
        term: "Peer rows",
        definition: {
          ar: "صفوف متعادلة في قيمة ترتيب النافذة.",
          en: "Rows tied on the window ordering value.",
        },
      },
      {
        term: "NTILE",
        definition: {
          ar: "تقسيم الصفوف المرتبة أجزاء متساوية العدد.",
          en: "Splitting ordered rows into equal-count parts.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: LEAD and moving average\nWITH monthly(month, revenue) AS (VALUES\n  ('2026-01',100.0),('2026-02',120.0),('2026-03',90.0),\n  ('2026-04',150.0),('2026-05',180.0),('2026-06',210.0))\nSELECT month, revenue,\n  LEAD(revenue) OVER (ORDER BY month) AS next_revenue,\n  ROUND(AVG(revenue) OVER (ORDER BY month\n    ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1)\n    AS moving_avg_3m\nFROM monthly ORDER BY month;",
    quiz: [
      {
        questionAr: "LEAD(revenue) في آخر صف مرتب زمنيًا يعيد؟",
        questionEn: "LEAD(revenue) on the last time-ordered row returns?",
        optionsAr: [
          "NULL لأنه لا صف تالٍ",
          "صفرًا دائمًا",
          "قيمة أول صف",
          "خطأ تنفيذ",
        ],
        optionsEn: [
          "NULL because there is no next row",
          "Always zero",
          "The first row's value",
          "An execution error",
        ],
        answer: 0,
        explanationAr: "حافة بيانات تعالج بعرض فراغ أو استبعاد من نسبة تالية.",
        explanationEn:
          "A data edge handled by showing empty or excluding from a next percentage.",
      },
      {
        questionAr: "متوسط متحرك ثلاثة أشهر يصرّح بإطاره كيف؟",
        questionEn: "How does a three-month moving average declare its frame?",
        optionsAr: [
          "بلا إطار، الافتراضي يكفي دائمًا",
          "ROWS BETWEEN 2 PRECEDING AND CURRENT ROW",
          "GROUP BY month",
          "LIMIT 3",
        ],
        optionsEn: [
          "No frame; the default always suffices",
          "ROWS BETWEEN 2 PRECEDING AND CURRENT ROW",
          "GROUP BY month",
          "LIMIT 3",
        ],
        answer: 1,
        explanationAr: "الإطار الصريح يعد الصف الحالي وسابقيه صفوفًا لا قيمًا.",
        explanationEn:
          "The explicit frame counts current and two predecessors as rows, not values.",
      },
      {
        questionAr:
          "صفان بتاريخ واحد ومجموع جارٍ افتراضي أعطاهما القيمة نفسها. السبب؟",
        questionEn:
          "Two rows share a date and the default running total gave both the same value. Why?",
        optionsAr: [
          "خطأ في البيانات حتمًا",
          "NTILE تدخل",
          "إطار RANGE يدخل الأقران المتعادلين معًا",
          "LEAD حذفت صفًا",
        ],
        optionsEn: [
          "Certainly a data error",
          "NTILE intervened",
          "The RANGE frame enters tied peers together",
          "LEAD deleted a row",
        ],
        answer: 2,
        explanationAr:
          "الأقران في قيمة الترتيب يدخلون الإطار الافتراضي دفعة واحدة.",
        explanationEn:
          "Peers on the ordering value enter the default frame at once.",
      },
      {
        questionAr: "NTILE(4) على ثمانية عملاء يعطي؟",
        questionEn: "NTILE(4) over eight customers gives?",
        optionsAr: [
          "أربعة عملاء فقط",
          "أجزاء متساوية الإيراد",
          "ترتيبًا أبجديًا",
          "أربعة أجزاء من عميلين بترتيب معلن",
        ],
        optionsEn: [
          "Only four customers",
          "Equal-revenue parts",
          "Alphabetical order",
          "Four parts of two customers in declared order",
        ],
        answer: 3,
        explanationAr: "NTILE يقسم العدد أجزاء متساوية قدر الإمكان لا القيمة.",
        explanationEn:
          "NTILE splits count into parts as equal as possible, not value.",
      },
    ],
  },
];
