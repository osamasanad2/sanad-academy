import type { CourseLesson } from "@/data/course-types";

export const sqlUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "window-functions",
    titleAr:
      "دوال النافذة (Window Functions): ترتيب (Ranking) ومجاميع جارية (Running Totals) دون طي الصفوف",
    titleEn:
      "Window functions: ranking and running totals without collapsing rows",
    summaryAr:
      "دوال النافذة تحسب عبر مجموعة صفوف مرتبطة بكل صف دون طيها كما يفعل التجميع: ROW_NUMBER وRANK وDENSE_RANK للترتيب داخل أقسام، وSUM OVER لمجموع جارٍ، وLAG وLEAD لمقارنة السابق والتالي. هي أداة التحليل الأقوى في SQL الحديثة: أفضل منتج بكل فئة، نمو شهري، وحصة من الإجمالي.",
    summaryEn:
      "Window functions compute across a set of rows related to each row without collapsing them like aggregation: ROW_NUMBER, RANK, and DENSE_RANK for ranking within partitions, SUM OVER for running totals, and LAG and LEAD to compare previous and next. They are modern SQL's strongest analytics tool: best product per category, monthly growth, and share of total.",
    duration: "80 دقيقة",
    source: "https://www.sqlite.org/windowfunctions.html",
    prerequisitesAr: [
      "الدروس السابقة: تجميع وCTE وتقارير شهرية.",
      "تعرف الفرق بين صف ملخص وصف خام.",
    ],
    prerequisitesEn: [
      "Previous lessons: aggregation, CTEs, and monthly reports.",
      "You know the difference between a summary row and a raw row.",
    ],
    objectivesAr: [
      "التمييز بين التجميع الطاوي ودالة النافذة الحافظة للصفوف.",
      "ترتيب داخل أقسام بـPARTITION BY واختيار الأفضل بكل قسم.",
      "حساب مجموع جارٍ وحصة من إجمالي بـSUM OVER.",
      "مقارنة بالسابق والتالي بـLAG وLEAD لحساب النمو.",
      "فهم إطار النافذة الافتراضي وأثر التعادل في RANK.",
    ],
    objectivesEn: [
      "Distinguish collapsing aggregation from row-preserving window functions.",
      "Rank within partitions with PARTITION BY and pick each partition's best.",
      "Compute running totals and share of total with SUM OVER.",
      "Compare previous and next with LAG and LEAD for growth.",
      "Understand the default window frame and tie effects in RANK.",
    ],
    explanationAr: [
      "التجميع يطوي صفوفًا كثيرة في صف ملخص؛ دالة النافذة (Window Function) تبقي كل صف وتضيف حسابًا من جيرانه: راتب كل موظف وترتيبه داخل قسمه ومتوسط قسمه في الصف نفسه. الصيغة: دالة() OVER (PARTITION BY قسم ORDER BY راتب DESC). PARTITION BY تقسم الصفوف أقسامًا (Partitions) مستقلة، وORDER BY داخل OVER ترتب داخل النافذة — وهي غير ترتيب النتيجة النهائي.",
      "ثلاثي الترتيب: ROW_NUMBER أرقام فريدة حتى عند التعادل بترتيب غير حتمي للمتعادلين، وRANK تقفز بعد التعادل (1،1،3)، وDENSE_RANK لا تقفز (1،1،2). اختيار «أفضل منتج بكل فئة» نمط ثابت: رتّب داخل CTE ثم صفِّ حيث الرقم 1 في الخارج، لأن دوال النافذة لا تعمل في WHERE مباشرة — تنفذ بعدها منطقيًا.",
      "SUM(x) OVER (ORDER BY تاريخ) مجموع جارٍ (Running Total) يتراكم صفًا صفًا، وSUM(x) OVER () إجمالي عام لكل صف لحساب الحصة: إيراد الشهر مقسومًا على إجمالي الإيراد. انتبه لإطار النافذة (Frame): مع ORDER BY الافتراضي من بداية القسم حتى الصف الحالي مع أقرانه المتعادلين، وهو ما قد يفاجئ عند تواريخ مكررة؛ صرّح بالإطار ROWS BETWEEN عند الحاجة لحتمية صفّية.",
      "LAG تجلب قيمة الصف السابق في ترتيب النافذة وLEAD التالي: نمو الإيراد الشهري = الحالي ناقص السابق مقسومًا على السابق، بلا ربط ذاتي معقد. أول صف لا سابق له فيعيد NULL تعالج بـCOALESCE أو تستبعد. هذه الأدوات الأربع — ترتيب وقسم ومجموع جارٍ وإزاحة — تغطي معظم تحليلات الأعمال اليومية.",
    ],
    explanationEn: [
      "Aggregation collapses many rows into a summary row; a window function keeps every row and adds a calculation from its neighbors: each employee's salary, rank within department, and department average in the same row. Syntax: function() OVER (PARTITION BY department ORDER BY salary DESC). PARTITION BY splits rows into independent windows, and ORDER BY inside OVER sorts within the window—different from final result ordering.",
      "The ranking trio: ROW_NUMBER gives unique numbers even on ties with nondeterministic tie order, RANK skips after ties (1,1,3), DENSE_RANK does not skip (1,1,2). Picking 'best product per category' is a fixed pattern: rank inside a CTE then filter where number equals 1 outside, because window functions cannot run directly in WHERE—they execute after it logically.",
      "SUM(x) OVER (ORDER BY date) is a running total accumulating row by row, and SUM(x) OVER () is a grand total on every row for share calculation: month revenue divided by total revenue. Mind the window frame: with ORDER BY the default runs from partition start through the current row including its peers, which can surprise with duplicate dates; declare ROWS BETWEEN explicitly when row-level determinism matters.",
      "LAG fetches the previous row's value in window order and LEAD the next: monthly revenue growth equals current minus previous over previous, with no complex self-join. The first row has no previous and returns NULL, handled by COALESCE or exclusion. These four tools—rank, partition, running sum, offset—cover most daily business analytics.",
    ],
    sections: [
      {
        title: {
          ar: "ترتيب الرواتب داخل الأقسام",
          en: "Ranking salaries within departments",
        },
        paragraphs: {
          ar: [
            "كل موظف يحتفظ بصفه ويأخذ ترتيبه داخل قسمه: هدى أولى الهندسة ونور ثانية وكريم ثالث، وطارق أول المبيعات. PARTITION BY هي التي تعيد بدء الترتيب بكل قسم.",
            "أضف AVG(salary) OVER (PARTITION BY department) لترى راتب كل موظف بجانب متوسط قسمه دون طي أي صف.",
          ],
          en: [
            "Every employee keeps their row and gains rank within department: Huda first in Engineering, Nour second, Karim third; Tariq first in Sales. PARTITION BY restarts ranking per department.",
            "Add AVG(salary) OVER (PARTITION BY department) to see each salary beside its department average without collapsing any row.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT name, department, salary,\n       RANK() OVER (PARTITION BY department\n                    ORDER BY salary DESC) AS rnk\nFROM employees\nORDER BY department, rnk;",
          explanation: {
            ar: "ترتيب داخل أقسام مع بقاء كل صف خامًا.",
            en: "Ranking within partitions while every raw row survives.",
          },
          expectedOutput:
            "Huda Samir|Engineering|5200.0|1\nNour Fathi|Engineering|4300.0|2\nKarim Adel|Engineering|4100.0|3\nTariq Aziz|Sales|3900.0|1\nRana Mostafa|Sales|3400.0|2",
        },
        table: {
          title: {
            ar: "قرار: أي دالة ترتيب؟",
            en: "Decision: which ranking function?",
          },
          headers: {
            ar: ["الحالة", "الدالة", "سلوك التعادل"],
            en: ["Case", "Function", "Tie behavior"],
          },
          rows: [
            {
              cellsAr: [
                "صف واحد فائز حتمًا",
                "ROW_NUMBER مع مفتاح تعادل",
                "أرقام فريدة دائمًا",
              ],
              cellsEn: [
                "Exactly one winner row",
                "ROW_NUMBER with tiebreaker",
                "Always unique numbers",
              ],
            },
            {
              cellsAr: [
                "منافسة رياضية بمراكز",
                "RANK",
                "1،1،3 قفز بعد التعادل",
              ],
              cellsEn: [
                "Sports-style standings",
                "RANK",
                "1,1,3 skipping after ties",
              ],
            },
            {
              cellsAr: [
                "مستويات سعرية أو درجات",
                "DENSE_RANK",
                "1،1،2 بلا قفز",
              ],
              cellsEn: [
                "Price tiers or grades",
                "DENSE_RANK",
                "1,1,2 no skipping",
              ],
            },
            {
              cellsAr: [
                "أفضل N بكل قسم مع تعادل مقبول",
                "RANK ثم تصفية",
                "قد يعيد أكثر من N عند التعادل",
              ],
              cellsEn: [
                "Top N per partition, ties acceptable",
                "RANK then filter",
                "May return more than N on ties",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: دالة نافذة في WHERE لا تعمل",
            en: "Warning: window functions do not run in WHERE",
          },
          body: {
            ar: "تنفذ منطقيًا بعد WHERE؛ رتّب داخل CTE وصفِّ الرقم في الاستعلام الخارجي.",
            en: "They execute logically after WHERE; rank inside a CTE and filter the number in the outer query.",
          },
        },
      },
      {
        title: {
          ar: "مجموع جارٍ للإيراد اليومي",
          en: "Running total of daily revenue",
        },
        paragraphs: {
          ar: [
            "إيراد كل يوم بجانب المتراكم حتى ذلك اليوم: 159 ثم 256 ثم 304.5 ثم 510. خطوة CTE يومية أولًا ثم SUM OVER مرتبة بالتاريخ.",
            "هذا هو منحنى النمو الذي ترسمه لوحات المتابعة، محسوبًا عند البيانات لا في المتصفح.",
          ],
          en: [
            "Each day's revenue beside the accumulation through that day: 159, then 256, then 304.5, then 510. A daily CTE step first, then SUM OVER ordered by date.",
            "This is the growth curve dashboards draw, computed at the data, not in the browser.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH daily AS (\n  SELECT o.ordered_at AS day,\n         SUM(oi.quantity * oi.unit_price) AS revenue\n  FROM orders o JOIN order_items oi ON oi.order_id = o.id\n  WHERE o.status IN ('paid', 'shipped')\n  GROUP BY o.ordered_at\n)\nSELECT day, revenue,\n       SUM(revenue) OVER (ORDER BY day) AS running_total\nFROM daily ORDER BY day;",
          explanation: {
            ar: "تجميع يومي ثم مجموع جارٍ فوقه بدالة نافذة.",
            en: "Daily aggregation, then a running total over it via window function.",
          },
          expectedOutput:
            "2026-03-03|159.0|159.0\n2026-03-05|97.0|256.0\n2026-03-18|48.5|304.5\n2026-04-02|205.5|510.0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إطار النافذة مع تواريخ مكررة",
            en: "Note: window frame with duplicate dates",
          },
          body: {
            ar: "الأقران المتعادلون في ORDER BY يدخلون المجموع معًا افتراضيًا؛ صرّح ROWS BETWEEN لحتمية صفّية.",
            en: "Peers tied in ORDER BY enter the sum together by default; declare ROWS BETWEEN for row-level determinism.",
          },
        },
      },
      {
        title: {
          ar: "نمو شهري بـLAG وحصة من الإجمالي",
          en: "Monthly growth with LAG and share of total",
        },
        paragraphs: {
          ar: [
            "LAG تجلب إيراد الشهر السابق في الصف نفسه فيحسب النمو مباشرة، وSUM OVER () تعطي الإجمالي العام لحصة كل شهر. مارس 304.5 وأبريل 205.5 بنمو سالب وحصة تقارب 40%.",
            "أول شهر لا سابق له فيظهر نمو NULL: معلومة صادقة لا صفر كاذب.",
          ],
          en: [
            "LAG brings last month's revenue into the same row so growth computes directly, and SUM OVER () gives the grand total for each month's share. March 304.5, April 205.5 with negative growth and about 40% share.",
            "The first month has no previous, so growth shows NULL: honest information, not a false zero.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH monthly AS (\n  SELECT substr(o.ordered_at, 1, 7) AS month,\n         SUM(oi.quantity * oi.unit_price) AS revenue\n  FROM orders o JOIN order_items oi ON oi.order_id = o.id\n  WHERE o.status IN ('paid', 'shipped')\n  GROUP BY month\n)\nSELECT month, revenue,\n       LAG(revenue) OVER (ORDER BY month) AS prev_revenue,\n       ROUND(revenue * 100.0 / SUM(revenue) OVER (), 1) AS share_pct\nFROM monthly ORDER BY month;",
          explanation: {
            ar: "سابق وحصة إجمالي في استعلام تحليلي واحد.",
            en: "Previous value and total share in one analytics query.",
          },
          expectedOutput: "2026-03|304.5||59.7\n2026-04|205.5|304.5|40.3",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رتّب داخل CTE وصفِّ خارجها",
            en: "Tip: rank inside a CTE, filter outside",
          },
          body: {
            ar: "نمط أفضل-بكل-قسم الثابت: ROW_NUMBER في خطوة مسماة ثم WHERE rn = 1 في الرئيسية.",
            en: "The fixed best-per-partition pattern: ROW_NUMBER in a named step, then WHERE rn = 1 in the main query.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصفية دالة نافذة في WHERE نفسها",
          en: "Mistake: filtering a window function in the same WHERE",
        },
        body: {
          ar: "ترتيب التنفيذ يمنعها؛ طبقة CTE وسيطة ثم تصفية خارجية.",
          en: "Execution order forbids it; an intermediate CTE layer, then outer filtering.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ROW_NUMBER بلا مفتاح تعادل لفائز واحد",
          en: "Mistake: ROW_NUMBER without tiebreaker for one winner",
        },
        body: {
          ar: "الفائز بين المتعادلين غير حتمي وقد يتبدل؛ أضف id أو تاريخًا حاسمًا.",
          en: "The winner among ties is nondeterministic and may swap; add id or a decisive date.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مجموع جارٍ على تواريخ مكررة بلا إطار",
          en: "Mistake: running total over duplicate dates without a frame",
        },
        body: {
          ar: "الأقران يدخلون معًا فيقفز المجموع؛ صرّح ROWS BETWEEN أو جمّع باليوم أولًا.",
          en: "Peers enter together so the total jumps; declare ROWS BETWEEN or aggregate by day first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أغلى منتج بكل فئة",
          en: "Exercise: priciest product per category",
        },
        prompt: {
          ar: "اعرض أغلى منتج في كل فئة باسمه وسعره وفئته، بنمط ترتيب داخل CTE وتصفية خارجية.",
          en: "List the priciest product in each category with name, price, and category, using rank-in-CTE then outer filter.",
        },
        requirements: {
          ar: ["PARTITION BY category_id.", "مفتاح تعادل حتمي."],
          en: ["PARTITION BY category_id.", "Deterministic tiebreaker."],
        },
        hint: {
          ar: "ROW_NUMBER() OVER (PARTITION BY category_id ORDER BY price DESC, id).",
          en: "ROW_NUMBER() OVER (PARTITION BY category_id ORDER BY price DESC, id).",
        },
        solution: {
          language: "sql",
          code: "WITH ranked AS (\n  SELECT name, price, category_id,\n         ROW_NUMBER() OVER (PARTITION BY category_id\n                            ORDER BY price DESC, id) AS rn\n  FROM products\n)\nSELECT name, price, category_id FROM ranked\nWHERE rn = 1 ORDER BY category_id;",
          explanation: {
            ar: "دليل نمذجة البيانات للكتب ولوحة المفاتيح للإلكترونيات والكرسي للمنزل.",
            en: "Data Modeling Guide for Books, keyboard for Electronics, chair for Home.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حصة كل منتج من الإيراد",
          en: "Exercise: each product's revenue share",
        },
        prompt: {
          ar: "اعرض إيراد كل منتج من الطلبات المدفوعة والمشحونة وحصته المئوية من الإجمالي مرتبة تنازليًا.",
          en: "List each product's revenue from paid/shipped orders and its percentage share of the total, ordered descending.",
        },
        requirements: {
          ar: [
            "تجميع منتج في CTE ثم SUM OVER ().",
            "تقريب الحصة لمنزلة واحدة.",
          ],
          en: [
            "Product aggregation in a CTE, then SUM OVER ().",
            "Round share to one decimal.",
          ],
        },
        hint: {
          ar: "revenue * 100.0 / SUM(revenue) OVER ().",
          en: "revenue * 100.0 / SUM(revenue) OVER ().",
        },
        solution: {
          language: "sql",
          code: "WITH prod_rev AS (\n  SELECT p.name, SUM(oi.quantity * oi.unit_price) AS revenue\n  FROM products p\n  JOIN order_items oi ON oi.product_id = p.id\n  JOIN orders o ON o.id = oi.order_id\n  WHERE o.status IN ('paid', 'shipped')\n  GROUP BY p.id, p.name\n)\nSELECT name, revenue,\n       ROUND(revenue * 100.0 / SUM(revenue) OVER (), 1) AS share_pct\nFROM prod_rev ORDER BY revenue DESC;",
          explanation: {
            ar: "لوحة المفاتيح 267 بحصة 52.4% من إجمالي 510؛ تركيز إيراد يستحق الانتباه.",
            en: "The keyboard's 267 is a 52.4% share of the 510 total; revenue concentration worth attention.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النافذة تحسب دون طي الصفوف؛ التجميع يطويها.",
      "PARTITION BY أقسام مستقلة وORDER BY داخل OVER ترتيب النافذة.",
      "RANK تقفز بعد التعادل وDENSE_RANK لا تقفز.",
      "SUM OVER مجموع جارٍ أو إجمالي حصة حسب الإطار.",
      "LAG وLEAD نمو ومقارنة بلا ربط ذاتي.",
    ],
    takeawaysEn: [
      "Windows compute without collapsing rows; aggregation collapses.",
      "PARTITION BY makes independent partitions; ORDER BY in OVER sorts the window.",
      "RANK skips after ties, DENSE_RANK does not.",
      "SUM OVER is running total or share total depending on frame.",
      "LAG and LEAD give growth and comparison without self-join.",
    ],
    glossary: [
      {
        term: "Window function",
        definition: {
          ar: "دالة تحسب عبر صفوف مرتبطة دون طيها.",
          en: "Function computing across related rows without collapsing.",
        },
      },
      {
        term: "PARTITION BY",
        definition: {
          ar: "تقسيم الصفوف نوافذ مستقلة للحساب.",
          en: "Splitting rows into independent calculation windows.",
        },
      },
      {
        term: "Window frame",
        definition: {
          ar: "نطاق الصفوف داخل القسم المشمول بالحساب.",
          en: "Row range within a partition included in calculation.",
        },
      },
      {
        term: "Running total",
        definition: {
          ar: "مجموع متراكم صفًا بعد صف مرتبًا.",
          en: "Total accumulating row by row in order.",
        },
      },
      {
        term: "LAG / LEAD",
        definition: {
          ar: "قيمة الصف السابق أو التالي في ترتيب النافذة.",
          en: "Previous or next row's value in window order.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: ranking within departments\nSELECT name, department, salary,\n       RANK() OVER (PARTITION BY department\n                    ORDER BY salary DESC) AS dept_rank,\n       ROUND(AVG(salary) OVER (PARTITION BY department), 0)\n         AS dept_avg\nFROM employees\nORDER BY department, dept_rank;",
    quiz: [
      {
        questionAr: "فرق دالة النافذة عن التجميع؟",
        questionEn: "Difference between a window function and aggregation?",
        optionsAr: [
          "النافذة تبقي كل صف وتضيف حسابًا من جيرانه، التجميع يطوي",
          "لا فرق",
          "النافذة للفرز فقط",
          "النافذة تحذف الصفوف",
        ],
        optionsEn: [
          "Windows keep every row adding neighbor calculations; aggregation collapses",
          "No difference",
          "Windows are only for sorting",
          "Windows delete rows",
        ],
        answer: 0,
        explanationAr: "بقاء الصفوف الخام مع حساب سياقي هو جوهر النافذة.",
        explanationEn:
          "Keeping raw rows with contextual calculation is the window essence.",
      },
      {
        questionAr: "رواتب متعادلة في القمة: RANK تعطي؟",
        questionEn: "Tied top salaries: RANK gives?",
        optionsAr: ["0،0،1", "1،1،3", "NULL", "1،2،3 دائمًا"],
        optionsEn: ["0,0,1", "1,1,3", "NULL", "Always 1,2,3"],
        answer: 1,
        explanationAr:
          "RANK تقفز بعد التعادل بعدد المتعادلين؛ DENSE_RANK تعطي 1،1،2.",
        explanationEn:
          "RANK skips by the tie count after ties; DENSE_RANK gives 1,1,2.",
      },
      {
        questionAr: "أفضل منتج بكل فئة يبنى بـ؟",
        questionEn: "Best product per category is built by?",
        optionsAr: [
          "GROUP BY فقط",
          "حذف باقي المنتجات",
          "ترتيب داخل CTE ثم تصفية الرقم خارجها",
          "WHERE ROW_NUMBER()=1 مباشرة",
        ],
        optionsEn: [
          "GROUP BY only",
          "Deleting other products",
          "Ranking inside a CTE then filtering the number outside",
          "WHERE ROW_NUMBER()=1 directly",
        ],
        answer: 2,
        explanationAr: "دوال النافذة تنفذ بعد WHERE فالتصفية في طبقة خارجية.",
        explanationEn:
          "Window functions execute after WHERE, so filtering happens in an outer layer.",
      },
      {
        questionAr: "نمو الإيراد الشهري مقارنة بالشهر السابق أداته المباشرة؟",
        questionEn:
          "Monthly revenue growth versus previous month: the direct tool?",
        optionsAr: ["CROSS JOIN", "DISTINCT", "HAVING", "LAG فوق ترتيب الشهر"],
        optionsEn: [
          "CROSS JOIN",
          "DISTINCT",
          "HAVING",
          "LAG over month ordering",
        ],
        answer: 3,
        explanationAr: "LAG تجلب قيمة السابق في الصف نفسه لحساب النمو.",
        explanationEn:
          "LAG brings the previous value into the same row to compute growth.",
      },
    ],
  },
  {
    slug: "set-operations-conditional-aggregation",
    titleAr:
      "عمليات المجموعات (Set Operations) والتجميع الشرطي (Conditional Aggregation): UNION وتقارير محورية (Pivot)",
    titleEn:
      "Set operations and conditional aggregation: UNION and pivot reports",
    summaryAr:
      "UNION وINTERSECT وEXCEPT تعامل نتائج الاستعلامات كمجموعات: دمج وتقاطع وفرق. والتجميع الشرطي بـSUM مع CASE يحوّل الصفوف أعمدة في تقرير محوري: طلبات مدفوعة ومعلقة لكل عميل في صف واحد. أداتان تكملان صندوق التحليل قبل مشروع الوحدة.",
    summaryEn:
      "UNION, INTERSECT, and EXCEPT treat query results as sets: combine, intersect, and subtract. Conditional aggregation with SUM and CASE turns rows into columns in a pivot report: paid and pending orders per customer in one row. Two tools completing the analytics toolbox before the unit project.",
    duration: "80 دقيقة",
    source: "https://www.sqlite.org/lang_select.html",
    prerequisitesAr: [
      "الدروس السابقة: CASE وتجميع ونوافذ.",
      "تعرف الربط ضدّي بـNOT EXISTS.",
    ],
    prerequisitesEn: [
      "Previous lessons: CASE, aggregation, and windows.",
      "You know anti-join via NOT EXISTS.",
    ],
    objectivesAr: [
      "دمج نتائج بـUNION وUNION ALL وفهم إزالة التكرار.",
      "تقاطع وفرق مجموعات بـINTERSECT وEXCEPT.",
      "مطابقة أعمدة وأنواع عمليات المجموعات وترتيب نتيجتها.",
      "بناء تقرير محوري بتجميع شرطي SUM وCASE.",
      "اختيار بين عملية مجموعة وربط حسب شكل السؤال.",
    ],
    objectivesEn: [
      "Combine results with UNION and UNION ALL, understanding deduplication.",
      "Intersect and subtract sets with INTERSECT and EXCEPT.",
      "Match columns and types in set operations and order their result.",
      "Build a pivot report with conditional aggregation SUM and CASE.",
      "Choose between set operation and join by question shape.",
    ],
    explanationAr: [
      "عمليات المجموعات (Set Operations) تكدّس نتائج استعلامات عموديًا: يجب تطابق عدد الأعمدة وتوافق أنواعها، وأسماء النتيجة من الاستعلام الأول. UNION تدمج وتزيل التكرار بكلفة فرز أو تجزئة، وUNION ALL تبقي كل الصفوف أسرع — اختر ALL كلما علمت أن لا تكرار أو قبلته، كدمج مبيعات فروع منفصلة.",
      "INTERSECT تعيد المشترك فقط: مدن فيها عملاء وطلبات مدفوعة مثلًا. وEXCEPT تعيد ما في الأول دون الثاني: منتجات لم تُبع بصيغة مجموعات مكافئة للربط ضدّي. الترتيب النهائي بـORDER BY بعد آخر استعلام على أسماء أو مواضع أعمدة النتيجة، لا داخل كل فرع.",
      "التجميع الشرطي (Conditional Aggregation) يحوّل قيم عمود إلى أعمدة تقرير: SUM(CASE WHEN status='paid' THEN 1 ELSE 0 END) يعد المدفوعة داخل مجموعة العميل، وبجانبه عمود للمعلقة وآخر للإيراد المدفوع فقط. هذا محور (Pivot) يدوي يعمل في كل محرك، ويغني عن استعلامات منفصلة لكل حالة تدمجها في التطبيق.",
      "اختيار الأداة بشكل السؤال: تكديس نتائج متشابهة البنية عملية مجموعة، ودمج معلومات مختلفة من جداول مرتبطة ربط، وتحويل حالات إلى أعمدة تجميع شرطي. خلط الأدوات — UNION لما يصلح ربطًا — ينتج استعلامات هشة بطيئة؛ اسأل: هل النتائج من النوع نفسه عموديًا أم معلومات متكاملة أفقيًا؟",
    ],
    explanationEn: [
      "Set operations stack query results vertically: column counts must match and types be compatible, and result names come from the first query. UNION merges and deduplicates at sort or hash cost; UNION ALL keeps every row faster—choose ALL whenever you know there are no duplicates or accept them, like merging separate branch sales.",
      "INTERSECT returns only the common: cities with both customers and paid orders, say. EXCEPT returns what is in the first without the second: never-sold products in set form equivalent to an anti-join. Final ordering uses ORDER BY after the last query on result column names or positions, not inside each branch.",
      "Conditional aggregation turns column values into report columns: SUM(CASE WHEN status='paid' THEN 1 ELSE 0 END) counts paid within the customer group, beside a pending column and paid-only revenue. This manual pivot works in every engine and replaces separate per-status queries merged in the application.",
      "Choose the tool by question shape: stacking similarly-structured results is a set operation, combining different information from related tables is a join, turning statuses into columns is conditional aggregation. Mixing tools—UNION where a join fits—produces fragile slow queries; ask: are results the same kind vertically, or complementary information horizontally?",
    ],
    sections: [
      {
        title: {
          ar: "دمج وتقاطع وفرق بمثال متجر",
          en: "Combine, intersect, subtract with store examples",
        },
        paragraphs: {
          ar: [
            "منتجات الكتب أو الغالية بـUNION بلا تكرار، ومدينة مشتركة بـINTERSECT. لاحظ ORDER BY في النهاية على موضع العمود الأول.",
            "EXCEPT للمنتجات غير المباعة مكافئة للضدّي؛ اختر الصيغة التي يقرأها فريقك أسرع.",
          ],
          en: [
            "Book or expensive products via UNION without duplicates, and a common city via INTERSECT. Note ORDER BY at the end on the first column position.",
            "EXCEPT for unsold products equals the anti-join; choose the form your team reads fastest.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT name FROM products WHERE category_id = 1\nUNION\nSELECT name FROM products WHERE price > 100\nORDER BY 1;\nSELECT city FROM customers WHERE city IS NOT NULL\nINTERSECT\nSELECT 'Cairo';",
          explanation: {
            ar: "دمج بلا تكرار وتقاطع مجموعتين في استعلامين.",
            en: "Deduplicated merge and set intersection in two queries.",
          },
          expectedOutput:
            "Data Modeling Guide\nErgonomic Chair\nSQL in Practice",
        },
        table: {
          title: {
            ar: "قرار: أي عملية مجموعة؟",
            en: "Decision: which set operation?",
          },
          headers: {
            ar: ["السؤال", "العملية", "ملاحظة"],
            en: ["Question", "Operation", "Note"],
          },
          rows: [
            {
              cellsAr: ["دمج مع إزالة تكرار", "UNION", "كلفة فرز أو تجزئة"],
              cellsEn: [
                "Merge removing duplicates",
                "UNION",
                "Sort or hash cost",
              ],
            },
            {
              cellsAr: [
                "دمج سريع بلا تكرار محتمل",
                "UNION ALL",
                "الأسرع والافتراضي عند الأمان",
              ],
              cellsEn: [
                "Fast merge, duplicates impossible",
                "UNION ALL",
                "Fastest, default when safe",
              ],
            },
            {
              cellsAr: ["المشترك فقط", "INTERSECT", "تقاطع مجموعتين"],
              cellsEn: ["Common only", "INTERSECT", "Intersection of two sets"],
            },
            {
              cellsAr: [
                "في الأول دون الثاني",
                "EXCEPT",
                "مكافئ ضدّي بصيغة مجموعات",
              ],
              cellsEn: [
                "In first, not second",
                "EXCEPT",
                "Anti-join equivalent in set form",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: UNION ALL عند أمان التكرار",
            en: "Tip: UNION ALL when duplicates are safe",
          },
          body: {
            ar: "إزالة تكرار لا تحتاجها كلفة صامتة؛ ALL أسرع ونية أوضح حين تعرف بياناتك.",
            en: "Deduplication you do not need is silent cost; ALL is faster and clearer when you know your data.",
          },
        },
      },
      {
        title: {
          ar: "تقرير محوري: حالات طلب لكل عميل",
          en: "Pivot report: order statuses per customer",
        },
        paragraphs: {
          ar: [
            "صف لكل عميل وأعمدة لكل حالة: مدفوعة ومعلقة وملغاة، بتجميع شرطي فوق LEFT JOIN يبقي من بلا طلبات بأصفار. هذا شكل تقارير الإدارة اليومية.",
            "أضف عمود إيراد مدفوع بشرط داخل SUM على قيمة البند لترى قوة النمط كاملة.",
          ],
          en: [
            "One row per customer and a column per status: paid, pending, cancelled, via conditional aggregation over a LEFT JOIN keeping order-less customers at zeros. This is the shape of daily management reports.",
            "Add a paid-revenue column with a condition inside SUM over line value to see the pattern's full power.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT c.name,\n  SUM(CASE WHEN o.status = 'paid' THEN 1 ELSE 0 END) AS paid,\n  SUM(CASE WHEN o.status = 'pending' THEN 1 ELSE 0 END) AS pending,\n  SUM(CASE WHEN o.status = 'cancelled' THEN 1 ELSE 0 END) AS cancelled\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name ORDER BY c.name;",
          explanation: {
            ar: "حالات الطلب أعمدة تقرير بتجميع شرطي.",
            en: "Order statuses as report columns via conditional aggregation.",
          },
          expectedOutput:
            "Lina Haddad|0|1|0\nMona Ali|0|0|1\nOmar Khaled|1|0|0\nSara Ahmed|2|0|0\nYusuf Nasser|0|0|0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ELSE 0 تحمي المجموع من NULL",
            en: "Note: ELSE 0 protects the sum from NULL",
          },
          body: {
            ar: "بلا ELSE يعيد CASE قيمة NULL لغير المطابق فيتجاهلها SUM غالبًا، لكن الصفر الصريح أوضح وأمتن.",
            en: "Without ELSE, CASE returns NULL for non-matches which SUM mostly ignores, but explicit zero is clearer and sturdier.",
          },
        },
      },
      {
        title: {
          ar: "محور زمني: إيراد شهرين أعمدة",
          en: "Time pivot: two months as columns",
        },
        paragraphs: {
          ar: [
            "إيراد مارس وأبريل عمودين في صف واحد للمقارنة المباشرة، بشرط شهر داخل SUM. النمط نفسه لمقارنة فروع أو قنوات بيع أو سنوات.",
            "حين تتكاثر الأعمدة المحورية ديناميكيًا فهذا عمل أداة تقارير أو توليد SQL حذر، لا كتابة يدوية لا تنتهي.",
          ],
          en: [
            "March and April revenue as two columns in one row for direct comparison, with a month condition inside SUM. Same pattern for comparing branches, sales channels, or years.",
            "When pivot columns multiply dynamically that is a reporting tool's job or careful SQL generation, not endless hand-writing.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT\n  SUM(CASE WHEN substr(o.ordered_at,1,7) = '2026-03'\n           THEN oi.quantity * oi.unit_price ELSE 0 END) AS mar_revenue,\n  SUM(CASE WHEN substr(o.ordered_at,1,7) = '2026-04'\n           THEN oi.quantity * oi.unit_price ELSE 0 END) AS apr_revenue\nFROM orders o\nJOIN order_items oi ON oi.order_id = o.id\nWHERE o.status IN ('paid', 'shipped');",
          explanation: {
            ar: "شهران أعمدة مقارنة بتجميع شرطي زمني.",
            en: "Two months as comparison columns via time conditional aggregation.",
          },
          expectedOutput: "304.5|205.5",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أعمدة محورية يدوية لا تتسع",
            en: "Warning: hand-written pivot columns do not scale",
          },
          body: {
            ar: "اثنا عشر شهرًا يدويًا هش؛ صفوف مجمعة مع محور في أداة التقارير أمتن عند التكاثر.",
            en: "Twelve hand-written months are fragile; grouped rows with pivoting in the reporting tool is sturdier at scale.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: UNION لأعمدة غير متطابقة العدد",
          en: "Mistake: UNION with mismatched column counts",
        },
        body: {
          ar: "عمليات المجموعات تتطلب العدد نفسه وأنواعًا متوافقة؛ راجع كل فرع.",
          en: "Set operations require equal counts and compatible types; review each branch.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: UNION حيث يكفي ربط",
          en: "Mistake: UNION where a join suffices",
        },
        body: {
          ar: "معلومات متكاملة أفقيًا تربط لا تكدس؛ خلط الأدوات هش وبطيء.",
          en: "Complementary horizontal information joins, not stacks; mixing tools is fragile and slow.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محور يدوي لأعمدة ديناميكية كثيرة",
          en: "Mistake: manual pivot for many dynamic columns",
        },
        body: {
          ar: "قيم جديدة تكسر التقرير صامتة؛ أبقِ الصفوف مجمعة وحاور في أداة العرض.",
          en: "New values silently break the report; keep grouped rows and pivot in the display tool.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منتجات غير مباعة بـEXCEPT",
          en: "Exercise: unsold products via EXCEPT",
        },
        prompt: {
          ar: "اعرض أسماء المنتجات التي لم تظهر في أي بند طلب بصيغة EXCEPT، وقارنها ذهنيًا بصيغة NOT EXISTS.",
          en: "List names of products never appearing in any order item using EXCEPT, and mentally compare with NOT EXISTS.",
        },
        requirements: {
          ar: ["مجموعة كل المنتجات ناقص المباعة.", "ترتيب نهائي بالاسم."],
          en: ["All products minus sold ones.", "Final ordering by name."],
        },
        hint: {
          ar: "SELECT name FROM products EXCEPT SELECT p.name ... JOIN.",
          en: "SELECT name FROM products EXCEPT SELECT p.name ... JOIN.",
        },
        solution: {
          language: "sql",
          code: "SELECT name FROM products\nEXCEPT\nSELECT p.name FROM products p\nJOIN order_items oi ON oi.product_id = p.id\nORDER BY 1;",
          explanation: {
            ar: "نتيجة فارغة: كل منتج بيع مرة على الأقل، كما أخبرنا الربط ضدّي سابقًا.",
            en: "Empty result: every product sold at least once, as the anti-join told us earlier.",
          },
        },
      },
      {
        title: { ar: "تمرين: محور فئات", en: "Exercise: category pivot" },
        prompt: {
          ar: "اعرض صفًا واحدًا بعدد منتجات كل فئة أعمدة: كتب وإلكترونيات ومنزل، بتجميع شرطي على category_id.",
          en: "Show one row with product counts per category as columns: Books, Electronics, Home, via conditional aggregation on category_id.",
        },
        requirements: {
          ar: ["ثلاثة أعمدة SUM وCASE.", "بلا GROUP BY لأن النتيجة صف واحد."],
          en: [
            "Three SUM/CASE columns.",
            "No GROUP BY because the result is one row.",
          ],
        },
        hint: {
          ar: "SUM(CASE WHEN category_id = 1 THEN 1 ELSE 0 END).",
          en: "SUM(CASE WHEN category_id = 1 THEN 1 ELSE 0 END).",
        },
        solution: {
          language: "sql",
          code: "SELECT\n  SUM(CASE WHEN category_id = 1 THEN 1 ELSE 0 END) AS books,\n  SUM(CASE WHEN category_id = 2 THEN 1 ELSE 0 END) AS electronics,\n  SUM(CASE WHEN category_id = 3 THEN 1 ELSE 0 END) AS home\nFROM products;",
          explanation: {
            ar: "منتجان في كل فئة؛ محور بسيط يلخص توزيع الكتالوج في صف.",
            en: "Two products per category; a simple pivot summarizing catalog distribution in one row.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عمليات المجموعات تكدس عموديًا والربط يدمج أفقيًا.",
      "UNION تزيل التكرار وALL أسرع عند أمانه.",
      "EXCEPT ضدّي بصيغة مجموعات وINTERSECT مشترك فقط.",
      "التجميع الشرطي محور يدوي يعمل في كل محرك.",
      "أعمدة ديناميكية كثيرة مكانها أداة التقارير.",
    ],
    takeawaysEn: [
      "Set operations stack vertically; joins combine horizontally.",
      "UNION deduplicates; ALL is faster when safe.",
      "EXCEPT is set-form anti-join; INTERSECT is common only.",
      "Conditional aggregation is a manual pivot working in every engine.",
      "Many dynamic columns belong in the reporting tool.",
    ],
    glossary: [
      {
        term: "UNION / UNION ALL",
        definition: {
          ar: "دمج نتائج عموديًا مع أو بلا إزالة تكرار.",
          en: "Stacking results vertically with or without deduplication.",
        },
      },
      {
        term: "INTERSECT",
        definition: {
          ar: "الصفوف المشتركة بين مجموعتين.",
          en: "Rows common to two sets.",
        },
      },
      {
        term: "EXCEPT",
        definition: {
          ar: "صفوف الأولى دون الثانية.",
          en: "Rows in the first set but not the second.",
        },
      },
      {
        term: "Conditional aggregation",
        definition: {
          ar: "تجميع بشرط CASE داخل الدالة لتحويل صفوف أعمدة.",
          en: "Aggregating with CASE inside the function to turn rows into columns.",
        },
      },
      {
        term: "Pivot report",
        definition: {
          ar: "تقرير قيمه الفئوية أعمدة بدل صفوف.",
          en: "Report whose category values are columns instead of rows.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: status pivot per customer\nSELECT c.name,\n  SUM(CASE WHEN o.status = 'paid' THEN 1 ELSE 0 END) AS paid,\n  SUM(CASE WHEN o.status = 'shipped' THEN 1 ELSE 0 END) AS shipped,\n  SUM(CASE WHEN o.status = 'pending' THEN 1 ELSE 0 END) AS pending\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name\nORDER BY c.name;",
    quiz: [
      {
        questionAr: "دمج مبيعات فرعين منفصلين بلا تكرار ممكن. الأسرع؟",
        questionEn:
          "Merging two separate branches' sales with no possible duplicates. Fastest?",
        optionsAr: ["UNION ALL", "INTERSECT", "EXCEPT", "UNION"],
        optionsEn: ["UNION ALL", "INTERSECT", "EXCEPT", "UNION"],
        answer: 0,
        explanationAr: "بلا حاجة لإزالة تكرار تتجنب UNION ALL كلفتها.",
        explanationEn:
          "With no deduplication needed, UNION ALL avoids its cost.",
      },
      {
        questionAr: "منتجات في الكتالوج لم تُبع قط بصيغة مجموعات؟",
        questionEn: "Catalog products never sold, in set form?",
        optionsAr: [
          "UNION",
          "EXCEPT: الكل ناقص المباعة",
          "CROSS JOIN",
          "INTERSECT",
        ],
        optionsEn: [
          "UNION",
          "EXCEPT: all minus sold",
          "CROSS JOIN",
          "INTERSECT",
        ],
        answer: 1,
        explanationAr: "EXCEPT فرق مجموعتين مكافئ للربط ضدّي.",
        explanationEn: "EXCEPT is set difference, equivalent to an anti-join.",
      },
      {
        questionAr: "طلبات مدفوعة ومعلقة لكل عميل في صف واحد تبنى بـ؟",
        questionEn:
          "Paid and pending orders per customer in one row is built by?",
        optionsAr: [
          "ORDER BY فقط",
          "UNION للحالتين",
          "تجميع شرطي SUM مع CASE",
          "حذف إحدى الحالتين",
        ],
        optionsEn: [
          "ORDER BY only",
          "UNION of the two statuses",
          "Conditional aggregation SUM with CASE",
          "Deleting one status",
        ],
        answer: 2,
        explanationAr: "شرط داخل SUM يحول قيم الحالة أعمدة تقرير.",
        explanationEn:
          "A condition inside SUM turns status values into report columns.",
      },
      {
        questionAr: "شرط عمليات المجموعات الأساسي؟",
        questionEn: "The basic requirement of set operations?",
        optionsAr: [
          "فهرس على كل عمود",
          "جدول واحد فقط",
          "مفاتيح خارجية",
          "عدد أعمدة متطابق وأنواع متوافقة",
        ],
        optionsEn: [
          "An index on every column",
          "One table only",
          "Foreign keys",
          "Matching column counts and compatible types",
        ],
        answer: 3,
        explanationAr: "التكديس العمودي يتطلب بنية نتائج متوافقة.",
        explanationEn:
          "Vertical stacking requires compatible result structures.",
      },
    ],
  },
  {
    slug: "analytics-reports-project",
    titleAr:
      "مشروع الوحدة (Unit Project): تقارير تحليلية (Analytics Reports) لمتجر من أسئلة عمل إلى SQL",
    titleEn:
      "Unit project: store analytics reports from business questions to SQL",
    summaryAr:
      "مشروع ختامي للوحدة الثانية يجمع كل أدوات الاستعلام: ربط وتجميع وCTE ونوافذ ومحاور في حزمة تقارير متجر — إيراد شهري بنمو وحصة، أفضل منتجات وعملاء، تركيز إيراد، عملاء خاملون، وصحة مخزون. منهجية تحويل سؤال العمل إلى خطوات مسماة قابلة للتحقق، بسلّم التقييم تقييم واضح.",
    summaryEn:
      "A unit-two capstone combining every querying tool—joins, aggregation, CTEs, windows, and pivots—into a store report pack: monthly revenue with growth and share, top products and customers, revenue concentration, dormant customers, and stock health. A method for turning business questions into named verifiable steps, with a clear assessment rubric.",
    duration: "90 دقيقة",
    source: "https://www.sqlite.org/lang_select.html",
    prerequisitesAr: [
      "كل دروس الوحدتين الأولى والثانية.",
      "قاعدة المتجر كاملة البيانات.",
    ],
    prerequisitesEn: [
      "All lessons of units one and two.",
      "The complete store database.",
    ],
    objectivesAr: [
      "ترجمة أسئلة عمل إلى خطوات SQL مسماة قابلة للتحقق.",
      "بناء تقرير إيراد شهري بنمو وحصة ومجموع جارٍ.",
      "تحليل تركيز الإيراد في منتجات وعملاء قلائل.",
      "استخراج عملاء خاملين ومنتجات راكدة للتدخل.",
      "توثيق افتراضات كل تقرير: حالات مشمولة وفترات وحدود.",
    ],
    objectivesEn: [
      "Translate business questions into named verifiable SQL steps.",
      "Build a monthly revenue report with growth, share, and running total.",
      "Analyze revenue concentration in few products and customers.",
      "Extract dormant customers and stagnant products for action.",
      "Document each report's assumptions: included statuses, periods, limits.",
    ],
    explanationAr: [
      "منهجية المحلل: ابدأ بسؤال العمل لا بالجداول — «هل ننمو؟ أين يتركز الإيراد؟ من توقف عن الشراء؟» — ثم عرّف المقياس (Metric) بدقة: إيراد مدفوع ومشحون فقط، بلا ملغي ومعلق، وسعر البند وقت الشراء لا سعر الكتالوج الحالي. وثّق التعريف مع التقرير؛ نصف خلافات التقارير تعريفات مختلفة لا أخطاء حساب.",
      "حزمة التقارير خمسة: شهري بنمو LAG وحصة ومجموع جارٍ، أفضل منتجات بإيراد وحصة تراكمية تكشف التركيز — لوحة مفاتيح وحدها فوق نصف الإيراد إشارة خطر ومفاوضة موردين — أفضل عملاء بقيمة وعدد طلبات ومتوسط طلب، خاملون بلا طلبات مدفوعة منذ تاريخ، وصحة مخزون بنافد وقليل وراكد لم يُبع.",
      "كل تقرير خطوات CTE مسماة تختبر منفردة، وكل رقم يتحقق بعينة يدوية: إجمالي الإيراد 510 يظهر في الشهري وحصص المنتجات وعملاء القمة متسقًا عبر التقارير — اتساق الأرقام عبر الحزمة اختبار جودة بحد ذاته. إن اختلف إجماليان في تقريرين فأحدهما يكذب، وابحث عن حالة مستبعدة أو مضاعفة ربط.",
      "سلّم التقييم المشروع (Rubric) من 100: صحة تعريفات وافتراضات موثقة 25، دقة أرقام متحقق منها يدويًا 25، وضوح خطوات مسماة 20، تغطية أسئلة العمل الخمسة 20، عرض مرتب حتميًا بعناوين واضحة 10. بوابة الوحدة 60% كالمعتاد، والمشروع يهيئك لوحدة التصميم والتشغيل: بيانات تستعلم عنها بثقة تستحق مخططًا يحميها.",
    ],
    explanationEn: [
      "Analyst method: start with the business question, not tables—'are we growing? where does revenue concentrate? who stopped buying?'—then define the metric precisely: paid and shipped revenue only, no cancelled or pending, line price at purchase time not current catalog price. Document the definition with the report; half of report disputes are differing definitions, not calculation errors.",
      "The report pack is five: monthly with LAG growth, share, and running total; top products with revenue and cumulative share exposing concentration—the keyboard alone over half of revenue is a risk signal and supplier-negotiation point; top customers by value, order count, and average order; dormant customers with no paid orders since a date; and stock health with out, low, and never-sold stagnant items.",
      "Each report is named CTE steps tested alone, and every number verified by a hand sample: total revenue 510 appears consistently across monthly, product shares, and top customers—cross-report number consistency is itself a quality test. If two totals disagree across reports, one is lying; hunt for an excluded status or join multiplication.",
      "Project rubric of 100: documented definitions and assumptions 25, hand-verified number accuracy 25, clear named steps 20, coverage of the five business questions 20, deterministic ordering with clear headings 10. The unit gate is 60% as usual, and the project prepares you for the design and operations unit: data you query confidently deserves a schema protecting it.",
    ],
    sections: [
      {
        title: {
          ar: "التقرير الشهري الكامل",
          en: "The complete monthly report",
        },
        paragraphs: {
          ar: [
            "شهر وإيراد ونمو عن السابق وحصة ومجموع جارٍ في استعلام واحد بخطوة شهرية مسماة ثم نوافذ فوقها. هذا جدول اجتماع الإدارة الشهري.",
            "نمو أبريل سالب بنحو ‎-32.5%‎ عن مارس؛ رقم يفتح سؤالًا لا يغلقه: موسمية أم فقدان عميل أم نفاد منتج رائج؟",
          ],
          en: [
            "Month, revenue, growth versus previous, share, and running total in one query with a named monthly step then windows over it. This is the monthly management meeting table.",
            "April growth is about -32.5% versus March; a number opening a question, not closing it: seasonality, a lost customer, or a trending product sold out?",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH monthly AS (\n  SELECT substr(o.ordered_at, 1, 7) AS month,\n         SUM(oi.quantity * oi.unit_price) AS revenue\n  FROM orders o JOIN order_items oi ON oi.order_id = o.id\n  WHERE o.status IN ('paid', 'shipped')\n  GROUP BY month\n)\nSELECT month, revenue,\n  ROUND((revenue - LAG(revenue) OVER (ORDER BY month)) * 100.0\n        / LAG(revenue) OVER (ORDER BY month), 1) AS growth_pct,\n  ROUND(revenue * 100.0 / SUM(revenue) OVER (), 1) AS share_pct,\n  SUM(revenue) OVER (ORDER BY month) AS running_total\nFROM monthly ORDER BY month;",
          explanation: {
            ar: "نمو وحصة ومجموع جارٍ فوق خطوة شهرية مسماة.",
            en: "Growth, share, and running total over a named monthly step.",
          },
          expectedOutput:
            "2026-03|304.5||59.7|304.5\n2026-04|205.5|-32.5|40.3|510.0",
        },
        table: {
          title: { ar: "سلّم التقييم مشروع التقارير", en: "Analytics project rubric" },
          headers: {
            ar: ["المعيار", "النقاط", "دليل الإنجاز"],
            en: ["Criterion", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "تعريفات وافتراضات موثقة",
                "25",
                "حالات مشمولة وفترة وسعر بند مكتوبة",
              ],
              cellsEn: [
                "Documented definitions and assumptions",
                "25",
                "Included statuses, period, line price written",
              ],
            },
            {
              cellsAr: [
                "دقة أرقام متحقق منها",
                "25",
                "إجمالي 510 متسق عبر التقارير وعينة يدوية",
              ],
              cellsEn: [
                "Verified number accuracy",
                "25",
                "Total 510 consistent across reports, hand sample",
              ],
            },
            {
              cellsAr: ["خطوات مسماة واضحة", "20", "CTEs بأسماء تشرح قصدها"],
              cellsEn: [
                "Clear named steps",
                "20",
                "CTEs whose names explain intent",
              ],
            },
            {
              cellsAr: [
                "تغطية أسئلة العمل الخمسة",
                "20",
                "شهري ومنتجات وعملاء وخاملون ومخزون",
              ],
              cellsEn: [
                "Five business questions covered",
                "20",
                "Monthly, products, customers, dormant, stock",
              ],
            },
            {
              cellsAr: [
                "عرض حتمي بعناوين واضحة",
                "10",
                "ترتيب بمفتاح تعادل وأسماء مستعارة معبرة",
              ],
              cellsEn: [
                "Deterministic display, clear headings",
                "10",
                "Tiebreaker ordering, expressive aliases",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق تعريف المقياس مع التقرير",
            en: "Tip: document the metric definition with the report",
          },
          body: {
            ar: "«إيراد = مدفوع ومشحون بسعر البند» سطر واحد يمنع نصف خلافات الأرقام بين الفرق.",
            en: "'Revenue = paid and shipped at line price' in one line prevents half of cross-team number disputes.",
          },
        },
      },
      {
        title: {
          ar: "تركيز الإيراد في المنتجات",
          en: "Revenue concentration in products",
        },
        paragraphs: {
          ar: [
            "حصة تراكمية مرتبة تنازليًا تكشف أن منتجًا واحدًا فوق النصف ومنتجين يقتربان من ثلاثة أرباع الإيراد. تركيز كهذا قرار توريد وتسويق لا مجرد رقم.",
            "المجموع الجاري فوق الحصص المرتبة هو أداة باريتو العملية في سطر نافذة واحد.",
          ],
          en: [
            "Cumulative share ordered descending reveals one product over half and two products near three quarters of revenue. Such concentration is a sourcing and marketing decision, not just a number.",
            "A running total over ordered shares is the practical Pareto tool in one window line.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH prod_rev AS (\n  SELECT p.name, SUM(oi.quantity * oi.unit_price) AS revenue\n  FROM products p\n  JOIN order_items oi ON oi.product_id = p.id\n  JOIN orders o ON o.id = oi.order_id\n  WHERE o.status IN ('paid', 'shipped')\n  GROUP BY p.id, p.name\n)\nSELECT name, revenue,\n  ROUND(SUM(revenue) OVER (ORDER BY revenue DESC, name)\n        * 100.0 / SUM(revenue) OVER (), 1) AS cumulative_share_pct\nFROM prod_rev ORDER BY revenue DESC, name;",
          explanation: {
            ar: "حصة تراكمية تكشف تركيز الإيراد بترتيب تنازلي.",
            en: "Cumulative share exposing revenue concentration in descending order.",
          },
          expectedOutput:
            "Mechanical Keyboard|267.0|52.4\nDesk Lamp|82.5|68.5\nSQL in Practice|70.0|82.3",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تركيز إيراد فوق النصف في منتج",
            en: "Warning: over half of revenue in one product",
          },
          body: {
            ar: "نفاد أو منافس واحد يهز المتجر؛ تقرير التركيز إنذار مبكر لا زخرفة تحليلية.",
            en: "One stockout or competitor shakes the store; the concentration report is early warning, not analytic decoration.",
          },
        },
      },
      {
        title: {
          ar: "خاملون وصحة مخزون للتدخل",
          en: "Dormant customers and stock health for action",
        },
        paragraphs: {
          ar: [
            "عملاء بلا طلب مدفوع أو مشحون أصلًا قائمة إعادة تنشيط، ومنتجات نافدة أو قليلة قائمة شراء. تقارير تنتهي بفعل لا بأرشفة.",
            "اربط كل تقرير بقرار ومالك وموعد مراجعة؛ تحليل بلا فعل تكلفة بلا عائد.",
          ],
          en: [
            "Customers with no paid or shipped order at all are a reactivation list; out or low products are a purchasing list. Reports ending in action, not archiving.",
            "Tie each report to a decision, an owner, and a review date; analysis without action is cost without return.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT c.name, c.city\nFROM customers c\nWHERE NOT EXISTS (\n  SELECT 1 FROM orders o\n  WHERE o.customer_id = c.id\n    AND o.status IN ('paid', 'shipped')\n)\nORDER BY c.name;\nSELECT name, stock FROM products\nWHERE stock < 10 ORDER BY stock, name;",
          explanation: {
            ar: "قائمتا تدخل: إعادة تنشيط وشراء مخزون.",
            en: "Two action lists: reactivation and stock purchasing.",
          },
          expectedOutput: "Lina Haddad|Cairo\nMona Ali|Dubai\nYusuf Nasser|",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خامل بلا طلب مدفوع غير بلا طلب أصلًا",
            en: "Note: dormant without paid orders differs from no orders at all",
          },
          body: {
            ar: "لينا طلبها معلق ومنى ملغي؛ تعريف الخمول يغير القائمة والفعل المناسب لكل منهما.",
            en: "Lina's order is pending and Mona's cancelled; the dormancy definition changes the list and the right action for each.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إيراد بلا تعريف حالات موثق",
          en: "Mistake: revenue without documented status definition",
        },
        body: {
          ar: "شمول ملغي أو معلق يضخم الرقم ويهدم الثقة؛ عرّف ووثّق قبل الحساب.",
          en: "Including cancelled or pending inflates the number and destroys trust; define and document before computing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سعر كتالوج حالي بدل سعر البند",
          en: "Mistake: current catalog price instead of line price",
        },
        body: {
          ar: "إيراد تاريخي بسعر اليوم كاذب بعد أول تغيير سعر؛ unit_price في البند هو الحقيقة.",
          en: "Historical revenue at today's price is false after the first price change; the line's unit_price is the truth.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إجماليات غير متسقة عبر التقارير",
          en: "Mistake: inconsistent totals across reports",
        },
        body: {
          ar: "اختلاف إجمالي الشهري عن حصص المنتجات يعني خطأ في أحدهما؛ طابق قبل النشر.",
          en: "Monthly total differing from product shares means an error in one; reconcile before publishing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أفضل عملاء بقيمة ومتوسط طلب",
          en: "Exercise: top customers by value and average order",
        },
        prompt: {
          ar: "اعرض العملاء بإيرادهم المدفوع والمشحون وعدد طلباتهم المحسوبة ومتوسط قيمة الطلب، مرتبين بالإيراد تنازليًا، بخطوات مسماة.",
          en: "List customers with paid/shipped revenue, counted orders, and average order value, ordered by revenue descending, in named steps.",
        },
        requirements: {
          ar: ["عدّ طلبات مميزة لا بنود.", "متوسط طلب = إيراد على عدد طلبات."],
          en: [
            "Count distinct orders, not items.",
            "Average order equals revenue over order count.",
          ],
        },
        hint: {
          ar: "COUNT(DISTINCT o.id) داخل التجميع.",
          en: "COUNT(DISTINCT o.id) inside the aggregation.",
        },
        solution: {
          language: "sql",
          code: "WITH cust_rev AS (\n  SELECT c.name,\n         COUNT(DISTINCT o.id) AS orders_count,\n         SUM(oi.quantity * oi.unit_price) AS revenue\n  FROM customers c\n  JOIN orders o ON o.customer_id = c.id\n    AND o.status IN ('paid', 'shipped')\n  JOIN order_items oi ON oi.order_id = o.id\n  GROUP BY c.id, c.name\n)\nSELECT name, orders_count, revenue,\n       ROUND(revenue * 1.0 / orders_count, 2) AS avg_order\nFROM cust_rev ORDER BY revenue DESC, name;",
          explanation: {
            ar: "عمر طلبان بإيراد 302.5 ومتوسط 151.25، وسارة طلبان 207.5 بمتوسط 103.75.",
            en: "Omar: two orders, 302.5 revenue, 151.25 average; Sara: two orders, 207.5, 103.75 average.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير صحة مخزون محوري",
          en: "Exercise: stock-health pivot report",
        },
        prompt: {
          ar: "اعرض صفًا واحدًا بعدد المنتجات النافدة والقليلة (أقل من 10 وغير نافدة) والسليمة، بتجميع شرطي، مع قيمة مخزون كل فئة إن أمكن بعمود إضافي.",
          en: "Show one row counting out-of-stock, low (under 10, not out), and healthy products via conditional aggregation, with stock value per band if possible as extra columns.",
        },
        requirements: {
          ar: ["شروط CASE غير متداخلة.", "قيمة مخزون = سعر × مخزون."],
          en: [
            "Non-overlapping CASE conditions.",
            "Stock value equals price times stock.",
          ],
        },
        hint: {
          ar: "نافد stock=0، قليل بين 1 و9، سليم 10 فأكثر.",
          en: "Out stock=0, low 1 to 9, healthy 10 or more.",
        },
        solution: {
          language: "sql",
          code: "SELECT\n  SUM(CASE WHEN stock = 0 THEN 1 ELSE 0 END) AS out_count,\n  SUM(CASE WHEN stock BETWEEN 1 AND 9 THEN 1 ELSE 0 END) AS low_count,\n  SUM(CASE WHEN stock >= 10 THEN 1 ELSE 0 END) AS ok_count,\n  SUM(price * stock) AS stock_value\nFROM products;",
          explanation: {
            ar: "نافد واحد وقليل واحد وأربعة سليمة؛ قيمة مخزون إجمالية تحسب من السعر والكمية.",
            en: "One out, one low, four healthy; total stock value computed from price and quantity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ابدأ بسؤال العمل وعرّف المقياس ووثّقه.",
      "إيراد مدفوع ومشحون بسعر البند لا الكتالوج.",
      "اتساق الإجماليات عبر التقارير اختبار جودة.",
      "تركيز الإيراد إنذار توريد وتسويق مبكر.",
      "كل تقرير ينتهي بقرار ومالك وموعد مراجعة.",
    ],
    takeawaysEn: [
      "Start with the business question; define and document the metric.",
      "Paid and shipped revenue at line price, not catalog.",
      "Cross-report total consistency is a quality test.",
      "Revenue concentration is early sourcing and marketing warning.",
      "Every report ends with a decision, owner, and review date.",
    ],
    glossary: [
      {
        term: "Metric definition",
        definition: {
          ar: "تعريف دقيق موثق لما يحسبه الرقم ويستبعده.",
          en: "Precise documented definition of what a number includes and excludes.",
        },
      },
      {
        term: "Revenue concentration",
        definition: {
          ar: "اعتماد الإيراد على منتجات أو عملاء قلائل.",
          en: "Revenue dependence on few products or customers.",
        },
      },
      {
        term: "Dormant customer",
        definition: {
          ar: "عميل توقف عن الشراء منذ فترة معرّفة.",
          en: "Customer who stopped buying for a defined period.",
        },
      },
      {
        term: "Cumulative share",
        definition: {
          ar: "حصة تراكمية مرتبة تكشف التركيز.",
          en: "Ordered cumulative share exposing concentration.",
        },
      },
      {
        term: "Reconciliation",
        definition: {
          ar: "مطابقة إجماليات تقارير مختلفة للتحقق من الاتساق.",
          en: "Matching totals across reports to verify consistency.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: monthly analytics pack\nWITH monthly AS (\n  SELECT substr(o.ordered_at, 1, 7) AS month,\n         COUNT(DISTINCT o.id) AS orders,\n         SUM(oi.quantity * oi.unit_price) AS revenue\n  FROM orders o\n  JOIN order_items oi ON oi.order_id = o.id\n  WHERE o.status IN ('paid', 'shipped')\n  GROUP BY month\n)\nSELECT month, orders, revenue,\n       SUM(revenue) OVER (ORDER BY month) AS running_total\nFROM monthly\nORDER BY month;",
    quiz: [
      {
        questionAr: "إيراد شهري صحيح التعريف يشمل؟",
        questionEn: "Correctly defined monthly revenue includes?",
        optionsAr: [
          "المدفوعة والمشحونة بسعر البند وقت الشراء",
          "المعلقة فقط",
          "سعر الكتالوج الحالي دائمًا",
          "كل الطلبات بما فيها الملغاة",
        ],
        optionsEn: [
          "Paid and shipped at line price at purchase time",
          "Pending only",
          "Current catalog price always",
          "All orders including cancelled",
        ],
        answer: 0,
        explanationAr:
          "تعريف موثق يستبعد الملغي والمعلق ويثبت سعر البند التاريخي.",
        explanationEn:
          "A documented definition excludes cancelled/pending and fixes historical line price.",
      },
      {
        questionAr: "إجمالي الشهري 510 ومجموع حصص المنتجات 744. الاستنتاج؟",
        questionEn:
          "Monthly total 510 but product shares sum to 744. Conclusion?",
        optionsAr: [
          "كلاهما صحيح",
          "أحدهما يشمل حالات أو بنودًا زائدة؛ طابق التعريفات",
          "الفرق تقريب",
          "احذف تقريرًا",
        ],
        optionsEn: [
          "Both are correct",
          "One includes extra statuses or items; reconcile definitions",
          "The difference is rounding",
          "Delete a report",
        ],
        answer: 1,
        explanationAr:
          "744 تشمل كل البنود بلا تصفية حالة؛ اتساق الإجماليات اختبار جودة.",
        explanationEn:
          "744 includes all items without status filtering; total consistency is a quality test.",
      },
      {
        questionAr: "منتج واحد 52% من الإيراد يعني تحليليًا؟",
        questionEn: "One product at 52% of revenue means analytically?",
        optionsAr: [
          "يجب حذف المنتج",
          "لا شيء",
          "تركيز خطر يستحق قرار توريد وتسويق",
          "خطأ حساب حتمًا",
        ],
        optionsEn: [
          "The product must be deleted",
          "Nothing",
          "Risk concentration deserving sourcing and marketing decisions",
          "Certainly a calculation error",
        ],
        answer: 2,
        explanationAr: "التركيز إنذار مبكر: نفاد أو منافس يهز الإيراد كله.",
        explanationEn:
          "Concentration is early warning: a stockout or competitor shakes all revenue.",
      },
      {
        questionAr: "متوسط قيمة طلب عميل يحسب بـ؟",
        questionEn: "A customer's average order value is computed by?",
        optionsAr: [
          "أكبر طلب فقط",
          "إيراد على عدد بنود",
          "متوسط أسعار المنتجات",
          "إيراد على عدد طلبات مميزة محسوبة",
        ],
        optionsEn: [
          "Largest order only",
          "Revenue over item count",
          "Average product prices",
          "Revenue over counted distinct orders",
        ],
        answer: 3,
        explanationAr:
          "المقام طلبات مميزة لا بنود، وإلا انحاز المتوسط لطلبات متعددة البنود.",
        explanationEn:
          "The denominator is distinct orders, not items, else multi-item orders bias it.",
      },
    ],
  },
];
