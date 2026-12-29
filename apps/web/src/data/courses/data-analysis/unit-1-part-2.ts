import { lesson, type Pair } from "@/data/courses/data-analysis/lesson-builder";
import type { CourseLesson } from "@/data/course-types";

const p = (ar: string, en: string): Pair => [ar, en];

export const dataAnalysisUnit1Part2Lessons: CourseLesson[] = [
  lesson({
    slug: "selecting-filtering-sorting-pandas",
    title: p(
      "الاختيار (Selecting) والتصفية (Filtering) والفرز (Sorting) والتجميع (Grouping) في pandas",
      "Selecting, filtering, sorting, and grouping in pandas",
    ),
    summary: p(
      "قلب العمل اليومي في pandas: اختيار أعمدة وصفوف بـloc وiloc، وتصفية بأقنعة منطقية (Boolean Masks) وisin وbetween وquery، وفرز حتمي، وتجميع groupby مع agg متعدد. هذه العمليات الأربع تجيب معظم أسئلة العمل اليومية.",
      "The heart of daily pandas work: selecting columns and rows with loc and iloc, filtering with boolean masks, isin, between, and query, deterministic sorting, and groupby aggregation with multiple functions. These four operations answer most everyday business questions.",
    ),
    duration: "65 دقيقة",
    source: "https://pandas.pydata.org/docs/user_guide/indexing.html",
    prerequisites: [
      p(
        "الدرس السابق: DataFrame وقراءة الملفات وفحصها.",
        "Previous lesson: DataFrame, reading and inspecting files.",
      ),
      p(
        "منطق AND وOR من أساسيات SQL أو Python.",
        "AND/OR logic from SQL or Python basics.",
      ),
    ],
    objectives: [
      p(
        "اختيار الأعمدة والصفوف بـloc وiloc دون التباس.",
        "Select columns and rows with loc and iloc without confusion.",
      ),
      p(
        "بناء أقنعة منطقية مركبة بـ& و| و~ مع الأقواس.",
        "Build compound boolean masks with &, |, ~ and parentheses.",
      ),
      p(
        "تصفية بـisin وbetween وstr.contains وquery.",
        "Filter with isin, between, str.contains, and query.",
      ),
      p(
        "فرز حتمي متعدد المفاتيح وأخذ الأعلى بـnlargest.",
        "Sort deterministically by multiple keys and take top rows with nlargest.",
      ),
      p(
        "تجميع groupby مع agg وحساب حصص من الإجمالي.",
        "Group with groupby and agg and compute shares of total.",
      ),
    ],
    explanation: [
      p(
        'loc يختار بالأسماء والشروط، وiloc بالمواضع الرقمية: df.loc[df["status"] == "paid", ["city", "revenue"]] صفوف مدفوعة وعمودان، وdf.iloc[:5, :3] أول خمسة صفوف وثلاثة أعمدة. الخلط بينهما مصدر أخطاء صامتة، والقاعدة: أسماء وشروط مع loc، ومواضع مع iloc، ولا تستخدم التقطيع المتسلسل df[...][...] عند الإسناد لأنه قد يعدّل نسخة لا الأصل.',
        'loc selects by labels and conditions, iloc by numeric positions: df.loc[df["status"] == "paid", ["city", "revenue"]] is paid rows and two columns, df.iloc[:5, :3] is the first five rows and three columns. Confusing them breeds silent errors; the rule is labels and conditions with loc, positions with iloc, and never chained slicing df[...][...] for assignment because it may modify a copy, not the original.',
      ),
      p(
        "التصفية قناع منطقي (Boolean Mask): سلسلة True وFalse بطول الجدول تختار الصفوف الصادقة. التركيب بـ& للواو و| لأو و~ للنفي، وكل شرط بين قوسين لأن أولوية العوامل تختلف عن Python المعتادة. وأدوات مختصرة: isin لقائمة قيم، وbetween لنطاق شامل الطرفين، وstr.contains لنص جزئي، وquery لصياغة مقروءة كـ\"status == 'paid' and revenue > 100\".",
        "Filtering is a boolean mask: a True/False series the length of the table selecting the true rows. Compose with & for and, | for or, ~ for not, and wrap every condition in parentheses because operator precedence differs from ordinary Python. Shortcuts help: isin for a value list, between for an inclusive range, str.contains for substrings, and query for readable syntax like \"status == 'paid' and revenue > 100\".",
      ),
      p(
        'groupby يقسم الجدول مجموعات ويطبق دالة ويجمع النتائج: df.groupby("city")["revenue"].sum() إيراد كل مدينة، وagg يحسب عدة مقاييس دفعة واحدة: عدد الطلبات ومجموع الإيراد ومتوسطه لكل قناة. والفرز الحتمي يضيف مفتاح كسر تعادل كرقم الطلب حتى لا يتغير ترتيب المتساوين بين تشغيل وآخر، وnlargest يأخذ الأعلى مباشرة دون فرز الجدول كله.',
        'groupby splits the table into groups, applies a function, and combines results: df.groupby("city")["revenue"].sum() is revenue per city, and agg computes several metrics at once—order count, revenue sum, and mean per channel. Deterministic sorting adds a tie-breaker key such as order id so equal rows never swap between runs, and nlargest takes the top directly without sorting the whole table.',
      ),
    ],
    sections: [
      {
        title: p("أقنعة منطقية مركبة بأمان", "Safe compound boolean masks"),
        paragraphs: [
          p(
            "سؤال: طلبات مدفوعة من القاهرة أو الرياض بإيراد فوق 100. القناع ثلاثة شروط بأقواس: الحالة مدفوعة، والمدينة ضمن قائمة isin، والإيراد أكبر من 100، تربطها & و|. غياب قوس واحد قد يقلب المعنى بصمت، فالأقواس عادة لا خيار.",
            "Question: paid orders from Cairo or Riyadh with revenue over 100. The mask is three parenthesised conditions: status paid, city in an isin list, revenue above 100, joined by & and |. One missing parenthesis can silently flip the meaning, so parentheses are habit, not option.",
          ),
          p(
            "بعد التصفية انسخ النتيجة بـcopy() إن كنت ستضيف أعمدة، حتى لا يظهر تحذير SettingWithCopy ولا تتعدل البيانات الأصلية من وراء ظهرك.",
            "After filtering, copy() the result if you will add columns, so no SettingWithCopy warning appears and the original data is never modified behind your back.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

orders = pd.DataFrame({
    "city": ["Cairo", "Riyadh", "Cairo", "Dubai", "Riyadh"],
    "status": ["paid", "paid", "pending", "paid", "paid"],
    "revenue": [150.0, 80.0, 300.0, 500.0, 220.0],
})
mask = (
    (orders["status"] == "paid")
    & orders["city"].isin(["Cairo", "Riyadh"])
    & (orders["revenue"] > 100)
)
print(orders.loc[mask, ["city", "revenue"]].values.tolist())`,
          explanation: p(
            "قناع مركب بأقواس وisin يختار صفين فقط من خمسة.",
            "A compound mask with parentheses and isin selects exactly two of five rows.",
          ),
          expectedOutput: "[['Cairo', 150.0], ['Riyadh', 220.0]]",
        },
        table: {
          title: p("قرار: أي أداة تصفية؟", "Decision: which filtering tool?"),
          headers: [
            p("الحالة", "Situation"),
            p("الأداة", "Tool"),
            p("مثال", "Example"),
          ],
          rows: [
            [
              p("شرط مركب واضح", "Clear compound condition"),
              p("قناع منطقي", "Boolean mask"),
              p("(a > 1) & (b == 'x')", "(a > 1) & (b == 'x')"),
            ],
            [
              p("قيم من قائمة", "Values from a list"),
              p("isin", "isin"),
              p(
                "city.isin(['Cairo', 'Dubai'])",
                "city.isin(['Cairo', 'Dubai'])",
              ),
            ],
            [
              p("نطاق عددي أو زمني", "Numeric or date range"),
              p("between", "between"),
              p("revenue.between(50, 200)", "revenue.between(50, 200)"),
            ],
            [
              p("صياغة مقروءة لغير مبرمج", "Readable syntax for non-coders"),
              p("query", "query"),
              p("query(\"status == 'paid'\")", "query(\"status == 'paid'\")"),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: and وor لا تعملان على الأعمدة",
            "Warning: and/or do not work on columns",
          ),
          body: p(
            "استخدم & و| مع الأقواس دائمًا؛ and تطلب قيمة منطقية واحدة وتنهار أمام سلسلة كاملة.",
            "Always use & and | with parentheses; and demands a single boolean and collapses before a whole series.",
          ),
        },
      },
      {
        title: p(
          "تجميع متعدد المقاييس وحصص",
          "Multi-metric aggregation and shares",
        ),
        paragraphs: [
          p(
            "تقرير القنوات اليومي: لكل قناة عدد الطلبات المدفوعة وإيرادها ومتوسط الطلب وحصتها من الإجمالي. agg بقاموس يسمي كل مقياس، ثم عمود حصة بقسمة إيراد القناة على المجموع. هذا الجدول الصغير هو نواة معظم تقارير العمل.",
            "The daily channel report: per channel, paid order count, revenue, average order, and share of total. agg with a dictionary names each metric, then a share column divides channel revenue by the total. This small table is the core of most business reports.",
          ),
          p(
            "رتّب النتيجة بالإيراد تنازليًا مع كسر تعادل باسم القناة، فيثبت الترتيب بين التشغيلات ويصلح للمقارنة اليومية.",
            "Sort the result by revenue descending with channel name as tie-breaker, so order is stable between runs and fit for daily comparison.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

orders = pd.DataFrame({
    "channel": ["ads", "organic", "ads", "organic", "ads"],
    "status": ["paid", "paid", "paid", "pending", "paid"],
    "revenue": [150.0, 80.0, 220.0, 300.0, 130.0],
})
paid = orders[orders["status"] == "paid"]
report = paid.groupby("channel").agg(
    orders=("revenue", "size"),
    revenue=("revenue", "sum"),
    avg_order=("revenue", "mean"),
)
report["share"] = (report["revenue"] / report["revenue"].sum()).round(3)
print(report.sort_values("revenue", ascending=False).to_dict("index"))`,
          explanation: p(
            "agg مسمى يبني تقرير قنوات كاملًا مع الحصص في خطوة واحدة.",
            "Named agg builds a complete channel report with shares in one step.",
          ),
          expectedOutput:
            "{'ads': {'orders': 3, 'revenue': 500.0, 'avg_order': 166.66666666666666, 'share': 0.862}, 'organic': {'orders': 1, 'revenue': 80.0, 'avg_order': 80.0, 'share': 0.138}}",
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: سمِّ مقاييس agg صراحة",
            "Tip: name agg metrics explicitly",
          ),
          body: p(
            "التسمية في agg تمنع أعمدة غامضة كـrevenue_mean وتجعل التقرير مقروءًا لغيرك بعد أشهر.",
            "Naming in agg prevents cryptic columns like revenue_mean and keeps the report readable months later.",
          ),
        },
      },
      {
        title: p("قناع منطقي بيدك: صفِّ خطوة خطوة وعدّ كل مرة", "Boolean mask by hand: filter step by step and count each time"),
        paragraphs: [
          p("التصفية في pandas قناع من صحيح وخطأ بطول الجدول؛ كل شرط ينتج قناعًا، وتركيب الشروط بـ& و| مع أقواس حول كل شرط. الخطأ الأشهر نسيان الأقواس فيسبق ترتيب العمليات شرطك، واستخدام and الإنجليزية بدل & فينهار الكود. في الكود نصفّي طلبات الرياض فوق مئة على خطوتين ونعدّ بعد كل خطوة؛ العدّ المتدرج هو تصحيحك الذاتي: إن قفز العدد لصفر فجأة فشرطك أضيق مما قصدت، وإن لم يتغير فشرطك لا يصفّي شيئًا.", "Filtering in pandas is a true/false mask the length of the table; each condition produces a mask, and conditions combine with & and | with parentheses around each. The most famous mistake is forgetting parentheses so operator precedence hijacks your condition, and using English 'and' instead of & crashing the code. In the code we filter Riyadh orders above a hundred in two steps counting after each; gradual counting is your self-debug: if the count suddenly drops to zero your condition is narrower than intended, and if it does not change your condition filters nothing."),
          p("وبعد التصفية يأتي التجميع: groupby يقسم الجدول مجموعات ويحسب لكل مجموعة، لكن انتبه لفخ المتوسطات: متوسط متوسطات المدن لا يساوي متوسط كل الطلبات إن اختلفت أحجام المدن. اجمع الإيراد والعدد أولًا ثم اقسم. وفرز النتائج تنازليًا مع إظهار الحصة من الإجمالي يحوّل جدولًا إلى قصة: مدينتان تصنعان ثمانين بالمئة من الإيراد معلومة قرار، بينما قائمة أرقام خام معلومة ناقصة.", "After filtering comes grouping: groupby splits the table and computes per group, but mind the averages trap: the mean of city means does not equal the mean of all orders when city sizes differ. Sum revenue and count first, then divide. Sorting results descending with share of total turns a table into a story: two cities making eighty percent of revenue is decision information, while a raw number list is incomplete information."),
        ],
        code: {
          language: "python",
          snippet: "import pandas as pd\n\ndf = pd.DataFrame({\n    \"city\": [\"Riyadh\", \"Riyadh\", \"Jeddah\", \"Riyadh\", \"Jeddah\"],\n    \"revenue\": [150, 60, 300, 220, 90],\n})\nriyadh = df[df[\"city\"] == \"Riyadh\"]\nprint(\"Riyadh orders:\", len(riyadh))\nbig = df[(df[\"city\"] == \"Riyadh\") & (df[\"revenue\"] > 100)]\nprint(\"Riyadh over 100:\", len(big), \"revenue\", big[\"revenue\"].sum())\nby_city = df.groupby(\"city\")[\"revenue\"].agg([\"sum\", \"count\", \"mean\"])\nprint(by_city.to_string())",
          explanation: p("كل شرط بين قوسين ويربط بـ&، والعدّ بعد كل خطوة يتحقق من التصفية، والتجميع يعطي مجموعًا وعددًا ومتوسطًا لكل مدينة.", "Each condition is parenthesized and joined with &, counting after each step verifies filtering, and grouping gives sum, count, and mean per city."),
          expectedOutput: "Riyadh orders: 3\nRiyadh over 100: 2 revenue 370\n        sum  count        mean\ncity                          \nJeddah  390      2  195.000000\nRiyadh  430      3  143.333333",
        },
        callout: {
          kind: "tip",
          title: p("نصيحة: عدّ بعد كل شرط", "Tip: count after each condition"),
          body: p("عدد الصفوف بعد كل خطوة تصفية هو أسرع كاشف لشرط خاطئ؛ قفزة لصفر أو ثبات كامل كلاهما إنذار.", "Row count after each filtering step is the fastest detector of a wrong condition; a drop to zero or complete stillness are both alarms."),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: إسناد عبر تقطيع متسلسل",
          "Mistake: assigning through chained slicing",
        ),
        body: p(
          'df[df.x > 1]["y"] = 0 قد يعدّل نسخة ويختفي أثره؛ استخدم loc بشرط وعمود معًا.',
          'df[df.x > 1]["y"] = 0 may modify a copy and vanish; use loc with condition and column together.',
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: فرز بلا كسر تعادل",
          "Mistake: sorting without a tie-breaker",
        ),
        body: p(
          "المتساوون يتبادلون الأماكن بين التشغيلات فتتذبذب «أعلى 10»؛ أضف مفتاحًا فريدًا أخيرًا.",
          "Equal rows swap places between runs so 'top 10' flickers; add a unique final key.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: تجميع يشمل حالات غير مدفوعة",
          "Mistake: aggregating unpaid statuses",
        ),
        body: p(
          "إيراد يشمل المعلّق والملغي يضخّم الأداء؛ صفِّ الحالة قبل التجميع ووثّق التعريف.",
          "Revenue including pending and cancelled inflates performance; filter status before aggregating and document the definition.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: أعلى ثلاث مدن إيرادًا",
          "Exercise: top three cities by revenue",
        ),
        prompt: p(
          "من جدول طلبات فيه city وstatus وrevenue، احسب إيراد المدفوع لكل مدينة وخذ أعلى ثلاث مرتبة.",
          "From an orders table with city, status, revenue, compute paid revenue per city and take the top three sorted.",
        ),
        requirements: [
          p("تصفية المدفوع قبل التجميع.", "Filter paid before grouping."),
          p(
            "استخدام nlargest أو sort_values مع head.",
            "Use nlargest or sort_values with head.",
          ),
        ],
        hint: p(
          "groupby ثم sum ثم nlargest(3).",
          "groupby, then sum, then nlargest(3).",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

orders = pd.DataFrame({
    "city": ["Cairo", "Riyadh", "Cairo", "Dubai", "Riyadh", "Dubai"],
    "status": ["paid", "paid", "paid", "paid", "pending", "paid"],
    "revenue": [150.0, 220.0, 90.0, 500.0, 999.0, 60.0],
})
paid = orders[orders["status"] == "paid"]
print(paid.groupby("city")["revenue"].sum().nlargest(3).to_dict())`,
          explanation: p(
            "طلب الرياض المعلّق 999 لا يدخل، فتتصدر دبي ثم القاهرة ثم الرياض.",
            "Riyadh's pending 999 is excluded, so Dubai leads, then Cairo, then Riyadh.",
          ),
        },
      },
      {
        title: p(
          "تمرين: تصفية بـquery وbetween",
          "Exercise: filter with query and between",
        ),
        prompt: p(
          "اختر الطلبات المدفوعة بإيراد بين 100 و300 بصياغة query، واطبع عددها ومجموعها.",
          "Select paid orders with revenue between 100 and 300 using query syntax; print count and sum.",
        ),
        requirements: [
          p(
            "استخدام query بسلسلة شرطية.",
            "Use query with a condition string.",
          ),
          p("التحقق من شمول الطرفين.", "Verify both bounds are inclusive."),
        ],
        hint: p(
          "query يدعم and والمقارنات المتسلسلة.",
          "query supports and and chained comparisons.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

orders = pd.DataFrame({
    "status": ["paid", "paid", "paid", "pending"],
    "revenue": [100.0, 300.0, 450.0, 200.0],
})
picked = orders.query("status == 'paid' and 100 <= revenue <= 300")
print(len(picked), picked["revenue"].sum())`,
          explanation: p(
            "الطرفان 100 و300 داخلان، والمعلّق والفائض خارجان.",
            "Both 100 and 300 are in; the pending and the excess are out.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "loc بالأسماء والشروط وiloc بالمواضع.",
        "loc by labels and conditions, iloc by positions.",
      ),
      p(
        "أقنعة منطقية بـ& و| وأقواس حول كل شرط.",
        "Boolean masks with & and | and parentheses around every condition.",
      ),
      p(
        "isin وbetween وquery اختصارات تصفية مقروءة.",
        "isin, between, and query are readable filtering shortcuts.",
      ),
      p(
        "groupby مع agg مسمى يبني تقارير متعددة المقاييس.",
        "groupby with named agg builds multi-metric reports.",
      ),
      p(
        "فرز حتمي بكسر تعادل وتصفية حالة قبل التجميع.",
        "Deterministic sorting with tie-breakers; filter status before aggregating.",
      ),
    ],
    glossary: [
      [
        "Boolean mask",
        "قناع منطقي: سلسلة True وFalse تختار الصفوف.",
        "A True/False series selecting rows.",
      ],
      [
        "loc / iloc",
        "اختيار بالأسماء والشروط مقابل الاختيار بالمواضع.",
        "Selection by labels/conditions vs by positions.",
      ],
      [
        "groupby",
        "تقسيم مجموعات وتطبيق دالة وتجميع النتائج.",
        "Split into groups, apply a function, combine results.",
      ],
      [
        "agg",
        "تجميع بعدة دوال ومقاييس مسماة دفعة واحدة.",
        "Aggregation with several named functions at once.",
      ],
      [
        "Tie-breaker",
        "مفتاح كسر تعادل يثبّت ترتيب المتساوين.",
        "A key stabilising the order of equal rows.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: filter, group, rank
import pandas as pd

orders = pd.DataFrame({
    "city": ["Cairo", "Riyadh", "Cairo"],
    "status": ["paid", "paid", "pending"],
    "revenue": [150.0, 220.0, 300.0],
})
paid = orders[orders["status"] == "paid"]
print(paid.groupby("city")["revenue"].sum().sort_values(ascending=False))`,
    quiz: [
      {
        question: p(
          "كتبت df[(df.a > 1) and (df.b == 'x')] فانهار الكود. الإصلاح؟",
          "You wrote df[(df.a > 1) and (df.b == 'x')] and it crashed. Fix?",
        ),
        options: [
          p(
            "استبدال and بـ& مع أقواس حول كل شرط",
            "Replace and with & and parenthesise each condition",
          ),
          p("حذف الأقواس كلها", "Remove all parentheses"),
          p("استخدام or بدلًا منها", "Use or instead"),
          p("تحويل الجدول إلى قائمة", "Convert the table to a list"),
        ],
        answer: 0,
        explanation: p(
          "الأقنعة المنطقية تُركّب بـ& و| لا بـand وor المخصصتين لقيمة واحدة.",
          "Boolean masks compose with & and |, not and/or which expect a single value.",
        ),
      },
      {
        question: p(
          "عدّلت df[df.status == 'paid'][\"flag\"] = 1 فلم يتغير الأصل. السبب؟",
          "You set df[df.status == 'paid'][\"flag\"] = 1 and the original did not change. Why?",
        ),
        options: [
          p("العمود flag محمي", "The flag column is protected"),
          p(
            "تقطيع متسلسل عدّل نسخة؛ الحل loc بشرط وعمود معًا",
            "Chained slicing modified a copy; use loc with condition and column together",
          ),
          p("الحالة paid غير موجودة حتمًا", "Status paid surely does not exist"),
          p("يجب إعادة تشغيل النواة", "The kernel must restart"),
        ],
        answer: 1,
        explanation: p(
          "الإسناد الآمن يكون بـloc في خطوة واحدة على الأصل.",
          "Safe assignment uses loc in one step on the original.",
        ),
      },
      {
        question: p(
          "«أعلى 10 عملاء» تتغير أسماؤهم كل تشغيل رغم ثبات البيانات. الأرجح؟",
          "'Top 10 customers' names change every run despite fixed data. Most likely?",
        ),
        options: [
          p("البيانات تتحدث سرًا", "Data updates secretly"),
          p("pandas عشوائي بطبيعته", "pandas is inherently random"),
          p(
            "فرز بلا كسر تعادل والمتساوون يتبادلون",
            "Sorting without a tie-breaker; equals swap places",
          ),
          p("الفهرس تالف", "The index is corrupted"),
        ],
        answer: 2,
        explanation: p(
          "إضافة مفتاح فريد أخير كرقم العميل تثبّت الترتيب حتميًا.",
          "Adding a unique final key such as customer id makes order deterministic.",
        ),
      },
      {
        question: p(
          "إيراد القناة في التقرير أعلى من إيراد المالية دائمًا. أول فحص؟",
          "Channel revenue in the report is always above finance's revenue. First check?",
        ),
        options: [
          p("ألوان التقرير", "Report colours"),
          p("عدد الأعمدة", "Column count"),
          p("اسم القناة", "Channel name"),
          p(
            "هل شمل التجميع حالات معلّقة وملغية بلا تصفية؟",
            "Did aggregation include pending and cancelled without filtering?",
          ),
        ],
        answer: 3,
        explanation: p(
          "تعريف الإيراد يجب أن يقتصر على المدفوع ويطابق تعريف المالية.",
          "Revenue definition must cover paid only and match finance's definition.",
        ),
      },
    ],
  }),
  lesson({
    slug: "sql-for-analysis",
    title: p(
      "SQL للتحليل (SQL for Analysis): تجميع (Aggregation) وCTE ودوال نافذة (Window Functions) فوق جداول المتجر",
      "SQL for analysis: aggregation, CTEs, and window functions over the store tables",
    ),
    summary: p(
      "حين تعيش البيانات في قاعدة، التحليل يبدأ حيث تعيش: SQL يستخرج ويلخّص قبل أن يصل إلى pandas. نبني تقارير شهرية وقنوات بـGROUP BY، ونفكك الأسئلة الكبيرة بـCTE، ونحسب حصصًا وترتيبًا ونموًا بدوال النافذة، ثم نقرأ النتيجة في pandas.",
      "When data lives in a database, analysis starts where it lives: SQL extracts and summarises before anything reaches pandas. We build monthly and channel reports with GROUP BY, decompose big questions with CTEs, compute shares, ranks, and growth with window functions, then read results into pandas.",
    ),
    duration: "65 دقيقة",
    source: "https://www.postgresql.org/docs/current/tutorial-window.html",
    prerequisites: [
      p(
        "أساسيات SQL: SELECT وWHERE وJOIN وGROUP BY.",
        "SQL fundamentals: SELECT, WHERE, JOIN, GROUP BY.",
      ),
      p(
        "الدروس السابقة: مقاييس وتصفية وتجميع في pandas.",
        "Previous lessons: metrics, filtering, and grouping in pandas.",
      ),
    ],
    objectives: [
      p(
        "كتابة تقارير تجميعية بـGROUP BY وHAVING وCASE.",
        "Write aggregation reports with GROUP BY, HAVING, and CASE.",
      ),
      p(
        "تفكيك سؤال كبير إلى خطوات CTE مسماة قابلة للاختبار.",
        "Decompose a big question into named, testable CTE steps.",
      ),
      p(
        "حساب حصة وترتيب بدوال نافذة OVER وPARTITION BY.",
        "Compute shares and ranks with window functions OVER and PARTITION BY.",
      ),
      p(
        "قياس نمو شهري بـLAG ومقارنة بالشهر السابق.",
        "Measure monthly growth with LAG against the previous month.",
      ),
      p(
        "قراءة نتيجة SQL في pandas بـread_sql بأمان.",
        "Read SQL results into pandas safely with read_sql.",
      ),
    ],
    explanation: [
      p(
        "مبدأ العمل: قرّب الحساب من البيانات. بدل سحب ملايين الطلبات إلى Python لتجميعها، دع قاعدة البيانات تلخّصها إلى مئات الصفوف ثم حلّل الملخص. GROUP BY مع دوال تجميع شرطية بـCASE يبني تقارير غنية في استعلام واحد: إيراد كل مدينة، وعدد المدفوع والملغي، ومعدل الإلغاء، كلها بمسح واحد للجدول.",
        "The working principle: move computation to the data. Instead of pulling millions of orders into Python to aggregate, let the database summarise them into hundreds of rows, then analyse the summary. GROUP BY with conditional aggregation via CASE builds rich reports in one query: revenue per city, paid and cancelled counts, cancellation rate—all in one table scan.",
      ),
      p(
        "CTE بخطوات مسماة يحوّل السؤال الكبير إلى أسئلة صغيرة: إيراد كل عميل، ثم متوسط الإيراد، ثم من فوق المتوسط. كل خطوة تُختبر وحدها بتشغيلها منفردة، وهذا التفكيك هو مهارة التحليل اليومية بعينها. ودوال النافذة تحسب فوق صفوف مرتبطة دون طيّها: حصة كل مدينة من إجمالي شهرها بـSUM() OVER (PARTITION BY month)، وترتيب المنتجات داخل فئاتها بـRANK، ونمو الإيراد بـLAG الذي يجلب قيمة الشهر السابق إلى الصف الحالي.",
        "Named-step CTEs turn a big question into small ones: revenue per customer, then average revenue, then who is above average. Each step is tested alone by running it standalone; this decomposition is the daily analysis skill itself. Window functions compute over related rows without collapsing them: each city's share of its month via SUM() OVER (PARTITION BY month), product ranks inside categories via RANK, and revenue growth via LAG bringing last month's value onto the current row.",
      ),
      p(
        "الجسر إلى pandas هو read_sql مع اتصال SQLAlchemy أو sqlite3، ومعاملات مربوطة (Bound Parameters) لأي قيمة قادمة من مستخدم حتى لا تُفتح ثغرة حقن. واحتفظ بالاستعلام في ملف .sql مرقّم الإصدار بجانب دفتر التحليل، فيعرف أي قارئ من أين جاءت الأرقام بالضبط.",
        "The bridge to pandas is read_sql with a SQLAlchemy or sqlite3 connection, and bound parameters for any user-supplied value so no injection hole opens. Keep the query in a versioned .sql file beside the analysis notebook, so any reader knows exactly where the numbers came from.",
      ),
    ],
    sections: [
      {
        title: p(
          "تقرير شهري بنمو وحصة بدوال النافذة",
          "A monthly report with growth and share via windows",
        ),
        paragraphs: [
          p(
            "خطوتان: CTE يجمع إيراد كل شهر من الطلبات المدفوعة، ثم استعلام خارجي يضيف إيراد الشهر السابق بـLAG ويحسب نسبة النمو. فصل التجميع عن النافذة يجعل كل خطوة قابلة للفحص وحدها.",
            "Two steps: a CTE aggregates each month's paid revenue, then an outer query adds last month's revenue with LAG and computes growth rate. Separating aggregation from the window makes each step independently checkable.",
          ),
          p(
            "انتبه لقسمة على صفر أو شهر أول بلا سابق: LAG يعيد NULL في أول صف، وNULLIF يحمي القسمة، فتظهر النتيجة فارغة بصدق بدل خطأ أو رقم وهمي.",
            "Mind division by zero and the first month with no predecessor: LAG returns NULL on the first row and NULLIF guards the division, so the result shows honestly empty instead of an error or a phantom number.",
          ),
        ],
        code: {
          language: "sql",
          snippet: `WITH monthly AS (
  SELECT strftime('%Y-%m', order_date) AS month,
         SUM(qty * price) AS revenue
  FROM orders
  WHERE status = 'paid'
  GROUP BY month
)
SELECT month, revenue,
       LAG(revenue) OVER (ORDER BY month) AS prev_revenue,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
             / NULLIF(LAG(revenue) OVER (ORDER BY month), 0), 1) AS growth_pct
FROM monthly
ORDER BY month;`,
          explanation: p(
            "CTE شهري ثم LAG للنمو: تفكيك واضح قابل للاختبار خطوة خطوة.",
            "Monthly CTE then LAG for growth: clear decomposition testable step by step.",
          ),
          expectedOutput: "2026-10|42000|\n2026-11|48300|42000|15.0",
        },
        table: {
          title: p(
            "قرار: SQL أم pandas لهذه الخطوة؟",
            "Decision: SQL or pandas for this step?",
          ),
          headers: [
            p("الخطوة", "Step"),
            p("الأداة", "Tool"),
            p("لماذا", "Why"),
          ],
          rows: [
            [
              p("تلخيص ملايين الصفوف", "Summarising millions of rows"),
              p("SQL", "SQL"),
              p("الحساب عند البيانات", "Computation at the data"),
            ],
            [
              p("ربط جداول القاعدة", "Joining database tables"),
              p("SQL", "SQL"),
              p("فهارس ومخطط استعلام", "Indexes and query planner"),
            ],
            [
              p("تنظيف نصوص معقد", "Complex text cleaning"),
              p("pandas", "pandas"),
              p("أدوات نصية أغنى", "Richer text tooling"),
            ],
            [
              p("رسم ونمذجة واستكشاف", "Charting, modelling, exploring"),
              p("pandas", "pandas"),
              p("بيئة تفاعلية كاملة", "Full interactive environment"),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: JOIN يضاعف الإيراد",
            "Warning: a JOIN multiplying revenue",
          ),
          body: p(
            "ربط الطلبات ببنودها ثم جمع إجمالي الطلب يكرره بعدد البنود؛ اجمع من حبة واحدة واعرف حبة كل جدول قبل الربط.",
            "Joining orders to lines then summing order total repeats it per line; sum from one grain and know each table's grain before joining.",
          ),
        },
      },
      {
        title: p("من الاستعلام إلى DataFrame", "From query to DataFrame"),
        paragraphs: [
          p(
            "نبني قاعدة SQLite صغيرة في الذاكرة، ونقرأ تقرير مدينة بـread_sql، فيصل الملخص جاهزًا للرسم والتحليل. النمط نفسه يعمل مع PostgreSQL بتغيير الاتصال فقط.",
            "We build a small in-memory SQLite database and read a city report with read_sql, so the summary arrives ready for charting and analysis. The same pattern works with PostgreSQL by changing only the connection.",
          ),
          p(
            "أي قيمة خارجية في الاستعلام تمر كمعامل مربوط لا كنص ملصوق، فتُغلق ثغرة حقن SQL من بابها مهما كان مصدر القيمة.",
            "Any external value in the query passes as a bound parameter, never pasted text, closing the SQL injection hole whatever the value's source.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import sqlite3
import pandas as pd

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE orders (city TEXT, status TEXT, revenue REAL)")
con.executemany("INSERT INTO orders VALUES (?, ?, ?)", [
    ("Cairo", "paid", 150.0), ("Riyadh", "paid", 220.0),
    ("Cairo", "paid", 90.0), ("Cairo", "pending", 999.0),
])
report = pd.read_sql(
    "SELECT city, SUM(revenue) AS revenue FROM orders "
    "WHERE status = ? GROUP BY city ORDER BY revenue DESC",
    con, params=["paid"],
)
print(report.values.tolist())`,
          explanation: p(
            "استعلام بمعامل مربوط يلخّص عند المصدر ويصل DataFrame جاهزًا.",
            "A parameterised query summarises at the source and arrives as a ready DataFrame.",
          ),
          expectedOutput: "[['Cairo', 240.0], ['Riyadh', 220.0]]",
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: احفظ الاستعلام مع التحليل",
            "Tip: keep the query with the analysis",
          ),
          body: p(
            "ملف .sql مرقّم بجانب الدفتر يجعل مصدر كل رقم قابلًا للتدقيق وإعادة التشغيل بعد أشهر.",
            "A versioned .sql file beside the notebook makes every number's source auditable and re-runnable months later.",
          ),
        },
      },
      {
        title: p("دالة نافذة بيدك: حصة كل شهر من الإجمالي", "Window function by hand: each month's share of the total"),
        paragraphs: [
          p("دوال النافذة تحسب عبر الصفوف دون طيّها كما يفعل التجميع. سؤال «ما حصة كل شهر من إيراد السنة؟» يحتاج إيراد الشهر وإجمالي السنة في نفس الصف؛ التجميع وحده يطوي الشهور في صف واحد، ودالة نافذة SUM() OVER () تضع الإجمالي بجانب كل شهر. في الكود جدول شهور صغير في SQLite، والاستعلام يعيد كل شهر وإيراده وحصته. لاحظ أن الصفوف بقيت أربعة؛ النافذة تضيف معلومة ولا تلخص بعيدًا.", "Window functions compute across rows without collapsing them as grouping does. The question 'what is each month's share of yearly revenue?' needs month revenue and year total in the same row; grouping alone collapses months into one row, while SUM() OVER () places the total beside each month. In the code a small months table in SQLite, and the query returns each month, its revenue, and its share. Notice rows stayed four; the window adds information and does not summarize away."),
          p("ومتى تختار SQL ومتى pandas؟ ادفع الحساب لقاعدة البيانات عندما تكون البيانات ضخمة والتصفية والتجميع يقلصانها، فتنقل نتيجة صغيرة لا ملايين الصفوف. واجلب لـpandas عندما تحتاج استكشافًا مرنًا ورسومًا وإحصاء متقدمًا على حجم معقول. واكتب استعلامك بCTE مسماة خطوة خطوة بدل استعلام متداخل عملاق؛ كل خطوة تُفحص وحدها بعدّ صفوفها، تمامًا كتصفية pandas المتدرجة. واستعلام بلا ORDER BY صريح ترتيبه غير مضمون مهما بدا ثابتًا في تجاربك.", "When SQL and when pandas? Push computation to the database when data is huge and filtering and grouping shrink it, transferring a small result not millions of rows. Bring to pandas when you need flexible exploration, charts, and advanced statistics on a reasonable size. Write queries with named CTE steps instead of one giant nested query; each step is checked alone by its row count, exactly like gradual pandas filtering. And a query without explicit ORDER BY has unguaranteed order however stable it looks in your trials."),
        ],
        code: {
          language: "python",
          snippet: "import sqlite3\n\ncon = sqlite3.connect(\":memory:\")\ncon.execute(\"CREATE TABLE monthly (month TEXT, revenue REAL)\")\ncon.executemany(\"INSERT INTO monthly VALUES (?, ?)\",\n                [(\"Jan\", 100), (\"Feb\", 150), (\"Mar\", 250), (\"Apr\", 500)])\nq = \"\"\"SELECT month, revenue,\n       ROUND(100.0 * revenue / SUM(revenue) OVER (), 1) AS share_pct\nFROM monthly ORDER BY revenue DESC\"\"\"\nfor row in con.execute(q):\n    print(row)",
          explanation: p("SUM() OVER () تضع إجمالي السنة بجانب كل شهر دون طي الصفوف، فتُحسب الحصة في نفس الاستعلام وتبقى الشهور كلها ظاهرة.", "SUM() OVER () places the year total beside each month without collapsing rows, so share is computed in the same query with all months visible."),
          expectedOutput: "('Apr', 500.0, 50.0)\n('Mar', 250.0, 25.0)\n('Feb', 150.0, 15.0)\n('Jan', 100.0, 10.0)",
        },
        callout: {
          kind: "note",
          title: p("ملاحظة: النافذة لا تطوي", "Note: windows do not collapse"),
          body: p("التجميع يلخص الصفوف في صفوف أقل، ودالة النافذة تبقي كل صف وتضيف حسابًا عبر جيرانه؛ اختر بحسب شكل النتيجة المطلوب.", "Grouping summarizes rows into fewer rows, while a window function keeps every row and adds a computation across its neighbors; choose by the result shape needed."),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: سحب الخام كله إلى Python",
          "Mistake: pulling all raw data into Python",
        ),
        body: p(
          "ملايين الصفوف لتجميع بسيط إهدار وقت وذاكرة؛ لخّص بـSQL واجلب الملخص.",
          "Millions of rows for a simple aggregation waste time and memory; summarise in SQL and fetch the summary.",
        ),
      },
      {
        kind: "warning",
        title: p("خطأ: متوسط المتوسطات", "Mistake: averaging averages"),
        body: p(
          "متوسط متوسطات المدن لا يساوي متوسط الطلبات إن اختلفت الأحجام؛ اجمع البسط والمقام من الخام.",
          "The mean of city means is not the order mean when sizes differ; sum numerator and denominator from raw data.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: لصق قيم في نص الاستعلام",
          "Mistake: pasting values into query text",
        ),
        body: p(
          "تنسيق السلاسل داخل SQL باب حقن؛ معاملات مربوطة دائمًا لأي قيمة خارجية.",
          "String formatting inside SQL is an injection door; always bound parameters for external values.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: حصة كل مدينة من شهرها",
          "Exercise: each city's share of its month",
        ),
        prompt: p(
          "اكتب استعلامًا يعرض شهرًا ومدينة وإيرادًا وحصة المدينة من إجمالي الشهر بدالة نافذة.",
          "Write a query showing month, city, revenue, and the city's share of the month total via a window function.",
        ),
        requirements: [
          p(
            "تجميع شهري مدفوع أولًا في CTE.",
            "Monthly paid aggregation first in a CTE.",
          ),
          p(
            "SUM() OVER (PARTITION BY month) للحصة.",
            "SUM() OVER (PARTITION BY month) for the share.",
          ),
        ],
        hint: p(
          "الحصة = إيراد المدينة ÷ مجموع إيراد شهرها.",
          "Share = city revenue ÷ its month's total revenue.",
        ),
        solution: {
          language: "sql",
          code: `WITH monthly_city AS (
  SELECT strftime('%Y-%m', order_date) AS month, city,
         SUM(qty * price) AS revenue
  FROM orders WHERE status = 'paid'
  GROUP BY month, city
)
SELECT month, city, revenue,
       ROUND(100.0 * revenue / SUM(revenue) OVER (PARTITION BY month), 1) AS share_pct
FROM monthly_city
ORDER BY month, revenue DESC;`,
          explanation: p(
            "النافذة تجمع داخل الشهر دون طيّ صفوف المدن.",
            "The window sums inside the month without collapsing city rows.",
          ),
        },
      },
      {
        title: p(
          "تمرين: عملاء فوق المتوسط بـCTE",
          "Exercise: above-average customers with CTEs",
        ),
        prompt: p(
          "بخطوات CTE: إيراد كل عميل مدفوع، ثم المتوسط، ثم العملاء فوق المتوسط مرتبين تنازليًا.",
          "In CTE steps: paid revenue per customer, then the average, then customers above average sorted descending.",
        ),
        requirements: [
          p("ثلاث خطوات مسماة على الأقل.", "At least three named steps."),
          p("كل خطوة قابلة للتشغيل وحدها.", "Each step runnable on its own."),
        ],
        hint: p(
          "الخطوة الأخيرة تقارن بمتوسط الخطوة الثانية.",
          "The final step compares against the second step's average.",
        ),
        solution: {
          language: "sql",
          code: `WITH customer_revenue AS (
  SELECT customer_id, SUM(qty * price) AS revenue
  FROM orders WHERE status = 'paid'
  GROUP BY customer_id
),
average_revenue AS (
  SELECT AVG(revenue) AS avg_revenue FROM customer_revenue
)
SELECT c.customer_id, c.revenue
FROM customer_revenue c, average_revenue a
WHERE c.revenue > a.avg_revenue
ORDER BY c.revenue DESC;`,
          explanation: p(
            "التفكيك المسمى يجعل منطق «فوق المتوسط» شفافًا وقابلًا للفحص.",
            "Named decomposition makes the 'above average' logic transparent and checkable.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "قرّب الحساب من البيانات: لخّص بـSQL وحلّل الملخص.",
        "Move computation to the data: summarise in SQL, analyse the summary.",
      ),
      p(
        "CTE يفكك السؤال الكبير خطوات مسماة قابلة للاختبار.",
        "CTEs decompose big questions into named, testable steps.",
      ),
      p(
        "دوال النافذة: حصة وترتيب ونمو دون طيّ الصفوف.",
        "Window functions: share, rank, growth without collapsing rows.",
      ),
      p(
        "اعرف حبة كل جدول قبل أي JOIN وجمع.",
        "Know every table's grain before any join and sum.",
      ),
      p(
        "معاملات مربوطة دائمًا واستعلام محفوظ مع التحليل.",
        "Always bound parameters; keep the query with the analysis.",
      ),
    ],
    glossary: [
      [
        "CTE",
        "تعبير جدول مشترك: خطوة مسماة داخل الاستعلام.",
        "Common table expression: a named step inside a query.",
      ],
      [
        "Window function",
        "دالة نافذة تحسب فوق صفوف مرتبطة دون طيّها.",
        "Computes over related rows without collapsing them.",
      ],
      [
        "PARTITION BY",
        "تقسيم النافذة مجموعات كالشهر أو الفئة.",
        "Splits the window into groups like month or category.",
      ],
      [
        "LAG",
        "جلب قيمة الصف السابق كالشهر الماضي.",
        "Fetches the previous row's value, like last month.",
      ],
      [
        "Bound parameter",
        "معامل مربوط يمرر القيمة بأمان دون لصق نصي.",
        "A safely passed value with no text pasting.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: SQL summary into pandas
import sqlite3
import pandas as pd

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE orders (city TEXT, revenue REAL)")
con.executemany("INSERT INTO orders VALUES (?, ?)",
                [("Cairo", 150.0), ("Riyadh", 220.0), ("Cairo", 90.0)])
print(pd.read_sql(
    "SELECT city, SUM(revenue) AS revenue FROM orders GROUP BY city", con))`,
    quiz: [
      {
        question: p(
          "جدول طلبات فيه 40 مليون صف وتحتاج إيراد كل مدينة. أفضل خطوة أولى؟",
          "An orders table has 40 million rows; you need revenue per city. Best first step?",
        ),
        options: [
          p(
            "تجميع GROUP BY داخل قاعدة البيانات وجلب الملخص",
            "GROUP BY inside the database and fetch the summary",
          ),
          p(
            "سحب الصفوف كلها إلى pandas ثم التجميع",
            "Pull all rows into pandas then aggregate",
          ),
          p(
            "تصدير CSV وفتحه في جدول إلكتروني",
            "Export CSV and open in a spreadsheet",
          ),
          p("أخذ عينة عشوائية بلا توثيق", "Take an undocumented random sample"),
        ],
        answer: 0,
        explanation: p(
          "الحساب عند البيانات أسرع وأخف ذاكرة، والملخص صغير جاهز للتحليل.",
          "Computation at the data is faster and lighter; the summary is small and ready.",
        ),
      },
      {
        question: p(
          "بعد ربط orders ببنودها تضاعف إيراد الطلبات الكبيرة. السبب؟",
          "After joining orders to their lines, big orders' revenue multiplied. Cause?",
        ),
        options: [
          p("الفهرس مفقود", "A missing index"),
          p(
            "جمع إجمالي الطلب المكرر على كل بند: خلط حبتين",
            "Summing order total repeated per line: mixing two grains",
          ),
          p("نوع العمود نصي", "The column type is text"),
          p("الترتيب غير حتمي", "Non-deterministic ordering"),
        ],
        answer: 1,
        explanation: p(
          "إجمالي الطلب حقيقة على حبة الطلب، وتكراره على البنود يضاعفه.",
          "Order total lives at order grain; repeating it on lines multiplies it.",
        ),
      },
      {
        question: p(
          "حصة كل مدينة من إيراد شهرها دون طيّ الصفوف. الأداة؟",
          "Each city's share of its month's revenue without collapsing rows. Tool?",
        ),
        options: [
          p("HAVING وحده", "HAVING alone"),
          p("DISTINCT", "DISTINCT"),
          p(
            "SUM() OVER (PARTITION BY month)",
            "SUM() OVER (PARTITION BY month)",
          ),
          p("LIMIT", "LIMIT"),
        ],
        answer: 2,
        explanation: p(
          "دالة النافذة تجمع داخل الشهر وتبقي صف كل مدينة.",
          "The window function sums inside the month while keeping each city's row.",
        ),
      },
      {
        question: p(
          "قيمة مدينة قادمة من نموذج ويب تدخل الاستعلام. الطريقة الآمنة؟",
          "A city value from a web form enters the query. Safe way?",
        ),
        options: [
          p("لصقها بتنسيق سلسلة f-string", "Paste it with f-string formatting"),
          p("حذف علامات الاقتباس منها يدويًا", "Manually strip quotes from it"),
          p("تحويلها لأحرف كبيرة", "Uppercase it"),
          p(
            "معامل مربوط يمرره المشغّل قيمةً لا نصًا",
            "A bound parameter the driver passes as a value, not text",
          ),
        ],
        answer: 3,
        explanation: p(
          "المعاملات المربوطة تفصل الكود عن البيانات فتمنع الحقن بنيويًا.",
          "Bound parameters separate code from data, preventing injection structurally.",
        ),
      },
    ],
  }),
  lesson({
    slug: "jupyter-reproducible-workflow",
    title: p(
      "دفاتر Jupyter (Jupyter Notebooks) وسير عمل قابل لإعادة الإنتاج (Reproducible Workflow): بيئة (Environment) وGit وتوثيق (Documentation)",
      "Jupyter notebooks and a reproducible workflow: environment, Git, and documentation",
    ),
    summary: p(
      "تحليل لا يُعاد تشغيله رأي لا نتيجة. ننظم الدفتر خلايا سرد وكود متناوبة، ونثبّت البيئة والحزم، ونحفظ العمل في Git بلا بيانات حساسة، ونجعل أي زميل يعيد إنتاج أرقامنا من الصفر بأمر واحد.",
      "An analysis that cannot be re-run is an opinion, not a result. We organise the notebook as alternating narrative and code cells, pin the environment and packages, keep work in Git without sensitive data, and make any colleague reproduce our numbers from scratch with one command.",
    ),
    duration: "55 دقيقة",
    source: "https://jupyter.org/documentation",
    prerequisites: [
      p(
        "الدروس السابقة: pandas وSQL للتحليل.",
        "Previous lessons: pandas and SQL for analysis.",
      ),
      p(
        "أساسيات Git: commit وbranch من كورس Git وGitHub.",
        "Git basics: commit and branch from the Git and GitHub course.",
      ),
    ],
    objectives: [
      p(
        "هيكلة دفتر: سؤال وبيانات وتنظيف وتحليل واستنتاج.",
        "Structure a notebook: question, data, cleaning, analysis, conclusion.",
      ),
      p(
        "تشغيل الدفتر من الأعلى للأسفل بلا حالة مختبئة.",
        "Run the notebook top to bottom with no hidden state.",
      ),
      p(
        "تثبيت إصدارات الحزم في requirements أو pyproject.",
        "Pin package versions in requirements or pyproject.",
      ),
      p(
        "حفظ الكود في Git واستبعاد البيانات والأسرار.",
        "Keep code in Git while excluding data and secrets.",
      ),
      p(
        "توثيق المصادر والتعريفات والقرارات داخل الدفتر.",
        "Document sources, definitions, and decisions inside the notebook.",
      ),
    ],
    explanation: [
      p(
        "الدفتر الجيد قصة: خلية عنوان بالسؤال والقرار، ثم مصدر البيانات وتاريخها، ثم تنظيف موثق، ثم تحليل، ثم استنتاج مكتوب وتوصية. خلايا Markdown تشرح «لماذا» وخلايا الكود تنفذ «كيف»، ومن يقرأ الدفتر بعد شهر يفهم دون أن يسألك. والدفتر السيئ كومة خلايا بلا سرد أُعيد تشغيلها بترتيب عشوائي حتى «عملت».",
        "A good notebook is a story: a title cell with question and decision, then data source and date, documented cleaning, analysis, and a written conclusion with recommendation. Markdown cells explain why, code cells execute how, and whoever reads it in a month understands without asking you. A bad notebook is a pile of narrative-free cells re-run in random order until it 'worked'.",
      ),
      p(
        "الحالة المختبئة (Hidden State) عدو إعادة الإنتاج: متغير عرّفته خلية حُذفت، أو ترتيب تشغيل لا يطابق ترتيب الخلايا، فينهار الدفتر عند زميلك. القاعدة الذهبية: قبل المشاركة أعد تشغيل النواة وكل الخلايا من الأعلى (Restart & Run All) وتأكد أن النتائج نفسها تظهر. وما لا ينجح بهذا الاختبار لا يُسلّم.",
        "Hidden state is reproducibility's enemy: a variable defined by a deleted cell, or execution order not matching cell order, and the notebook collapses for your colleague. The golden rule: before sharing, restart the kernel and run all cells from the top, verifying the same results appear. Whatever fails this test does not get delivered.",
      ),
      p(
        "البيئة جزء من النتيجة: إصدار Python وحزم pandas وmatplotlib يغيران سلوكًا أحيانًا، فثبّتها في requirements.txt أو pyproject.toml داخل المستودع. وGit يحفظ الكود والدفاتر والاستعلامات، ويستبعد البيانات الخام والأسرار بـ.gitignore، لأن البيانات قد تكون حساسة أو ضخمة ومصدرها الموثق يكفي لإعادة جلبها.",
        "The environment is part of the result: Python and pandas/matplotlib versions sometimes change behaviour, so pin them in requirements.txt or pyproject.toml inside the repository. Git keeps code, notebooks, and queries, and excludes raw data and secrets via .gitignore, because data may be sensitive or huge and its documented source suffices to re-fetch it.",
      ),
    ],
    sections: [
      {
        title: p(
          "هيكل دفتر يقرأ كقصة",
          "A notebook structure that reads as a story",
        ),
        paragraphs: [
          p(
            "خمسة أقسام ثابتة: 1) السؤال والقرار والمقياس، 2) البيانات: المصدر والتاريخ والحبة، 3) التنظيف وقراراته، 4) التحليل والرسوم، 5) الاستنتاج والتوصية وحدود التحليل. كل قسم يبدأ بخلية Markdown عنوان وشرح قصير قبل الكود.",
            "Five fixed sections: 1) question, decision, metric; 2) data: source, date, grain; 3) cleaning and its decisions; 4) analysis and charts; 5) conclusion, recommendation, and limitations. Each section opens with a Markdown heading and short explanation before code.",
          ),
          p(
            "سمِّ المتغيرات بأسماء المعنى لا df1 وdf2: orders_raw وorders_paid وchannel_report، فيقرأ الكود كجمل ويقل الخطأ عند إعادة الاستخدام.",
            "Name variables by meaning, not df1 and df2: orders_raw, orders_paid, channel_report, so code reads like sentences and reuse errors drop.",
          ),
        ],
        code: {
          language: "python",
          snippet: `# Notebook outline (Markdown headings)
outline = [
    "1. Question, decision, metric",
    "2. Data: source, extraction date, grain",
    "3. Cleaning decisions (documented)",
    "4. Analysis and charts",
    "5. Conclusion, recommendation, limitations",
]
for section in outline:
    print(section)`,
          explanation: p(
            "هيكل ثابت يجعل كل دفتر مألوفًا لأي قارئ جديد.",
            "A fixed structure makes every notebook familiar to any new reader.",
          ),
          expectedOutput:
            "1. Question, decision, metric\n2. Data: source, extraction date, grain\n3. Cleaning decisions (documented)\n4. Analysis and charts\n5. Conclusion, recommendation, limitations",
        },
        table: {
          title: p(
            "قرار: أين يعيش كل شيء؟",
            "Decision: where does everything live?",
          ),
          headers: [
            p("العنصر", "Item"),
            p("المكان", "Home"),
            p("لماذا", "Why"),
          ],
          rows: [
            [
              p("كود ودفاتر واستعلامات", "Code, notebooks, queries"),
              p("Git", "Git"),
              p("إصدارات ومراجعة", "Versioning and review"),
            ],
            [
              p("بيانات خام حساسة", "Sensitive raw data"),
              p("خارج Git، مصدر موثق", "Outside Git, documented source"),
              p("خصوصية وحجم", "Privacy and size"),
            ],
            [
              p("كلمات مرور ومفاتيح", "Passwords and keys"),
              p("متغيرات بيئة", "Environment variables"),
              p("لا أسرار في المستودع", "No secrets in the repo"),
            ],
            [
              p("إصدارات الحزم", "Package versions"),
              p("requirements.txt", "requirements.txt"),
              p("بيئة قابلة لإعادة البناء", "Rebuildable environment"),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: دفتر يعمل عندك فقط",
            "Warning: a notebook that only works for you",
          ),
          body: p(
            "إن لم ينجح Restart & Run All من الصفر، فالنتيجة رهينة حالة مختبئة لا يستطيع أحد التحقق منها.",
            "If Restart & Run All from scratch fails, the result is hostage to hidden state nobody can verify.",
          ),
        },
      },
      {
        title: p(
          "بذرة عشوائية ومسارات نسبية",
          "Random seeds and relative paths",
        ),
        paragraphs: [
          p(
            "أي عشوائية في التحليل — عينة أو تقسيم بيانات — تثبّت بذرتها (Seed) في أول الدفتر، فيحصل كل مشغّل على الأرقام نفسها. والمسارات نسبية من جذر المشروع لا مطلقة من جهازك، وإلا انكسر الدفتر عند أول زميل.",
            "Any randomness in analysis—sampling or data splitting—gets its seed fixed at the notebook's top, so every runner gets identical numbers. Paths are relative to the project root, not absolute from your machine, or the notebook breaks for the first colleague.",
          ),
          p(
            "اطبع إصدارات الحزم الرئيسة في أول خلية كود، فيوثق الدفتر بيئته بنفسه عند كل تشغيل.",
            "Print the main package versions in the first code cell, so the notebook documents its own environment at every run.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import random
import pandas as pd

random.seed(42)
sample = random.sample(range(1000), 5)
print(sample)
print("pandas", pd.__version__)`,
          explanation: p(
            "بذرة ثابتة تجعل العينة نفسها عند كل تشغيل، والإصدار موثق.",
            "A fixed seed makes the same sample every run, with the version documented.",
          ),
          expectedOutput: "[654, 114, 74, 250, 364]\npandas 2.1.4",
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: مخرجات نظيفة قبل الحفظ",
            "Tip: clean outputs before committing",
          ),
          body: p(
            "امسح مخرجات الخلايا الضخمة قبل Git أو استخدم أداة تنقية، فيبقى الفرق بين الإصدارات مقروءًا في المراجعة.",
            "Clear huge cell outputs before Git or use a stripping tool, so diffs stay readable in review.",
          ),
        },
      },
      {
        title: p("اختبار إعادة الإنتاج: شغّل دفترك من الصفر كغريب", "The reproducibility test: run your notebook from scratch as a stranger"),
        paragraphs: [
          p("دفتر يعمل على جهازك اليوم ليس قابلًا لإعادة الإنتاج بالضرورة. الاختبار الصارم: أعد تشغيل النواة وشغّل كل الخلايا من الأعلى للأسفل دفعة واحدة؛ أي خطأ يعني اعتمادًا على حالة خفية من تشغيل سابق بترتيب مختلف. ثم انسخ المشروع لمجلد جديد وشغّله بمسارات نسبية فقط؛ مسار مطلق باسم مستخدمك يكسره على أي جهاز آخر. وثبّت إصدارات المكتبات في ملف متطلبات، لأن تحديث pandas قد يغيّر سلوكًا صامتًا بين تشغيلين.", "A notebook working on your machine today is not necessarily reproducible. The strict test: restart the kernel and run all cells top to bottom in one go; any error means dependence on hidden state from earlier out-of-order runs. Then copy the project to a new folder and run it with relative paths only; an absolute path with your username breaks it on any other machine. Pin library versions in a requirements file, because a pandas update may silently change behavior between runs."),
          p("وهيكل الدفتر قصة: سؤال في الأعلى، ثم بيانات وفحصها، ثم تحليل، ثم نتيجة وتوصية، وخلايا كود قصيرة كل منها خطوة واحدة بمخرج ظاهر. دفتر بخلية عملاقة واحدة لا يُراجع ولا يُصحح. ووثّق قراراتك داخل الدفتر نفسه: لماذا حذفت هذه الصفوف؟ ولماذا هذا المقياس؟ قرار بلا سبب مكتوب سيُعاد فتحه بعد شهر بلا ذاكرة. وأخيرًا احفظ النتائج النهائية ملفًا مستقلًا بتاريخه؛ إعادة الإنتاج تعني الوصول لنفس الرقم، لا تذكّره.", "Notebook structure is a story: question at top, then data and its inspection, then analysis, then result and recommendation, with short code cells each one step with visible output. A notebook with one giant cell cannot be reviewed or debugged. Document decisions inside the notebook itself: why were these rows dropped? Why this metric? A decision without a written reason will be reopened in a month with no memory. Finally save final results as a dated standalone file; reproducibility means reaching the same number, not remembering it."),
        ],
        code: {
          language: "python",
          snippet: "import random\n\n# seed makes randomness reproducible across runs and machines\nrandom.seed(42)\nprint([random.randint(1, 100) for _ in range(3)])\nrandom.seed(42)\nprint([random.randint(1, 100) for _ in range(3)])  # identical\n# relative paths travel; absolute paths break:\n# pd.read_csv(\"data/orders.csv\")          # good\n# pd.read_csv(\"/home/me/orders.csv\")      # breaks elsewhere",
          explanation: p("البذرة الثابتة تجعل العشوائية قابلة لإعادة الإنتاج حرفيًا، والمسارات النسبية تنقل المشروع بين الأجهزة دون كسر.", "A fixed seed makes randomness literally reproducible, and relative paths move the project between machines without breaking."),
          expectedOutput: "[82, 15, 4]\n[82, 15, 4]",
        },
        callout: {
          kind: "warning",
          title: p("تحذير: حالة خفية", "Warning: hidden state"),
          body: p("تشغيل الخلايا بترتيب عشوائي يبني حالة لا تراها؛ إعادة تشغيل النواة والتشغيل الكامل من الأعلى هو كاشفها الوحيد.", "Running cells in random order builds state you cannot see; restarting the kernel and running all from the top is its only detector."),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: تشغيل خلايا بترتيب عشوائي",
          "Mistake: running cells in random order",
        ),
        body: p(
          "النتيجة تعتمد على تاريخ تشغيلك لا على الكود المكتوب؛ Restart & Run All هو الاختبار.",
          "The result depends on your run history, not the written code; Restart & Run All is the test.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: مسارات مطلقة من جهازك",
          "Mistake: absolute paths from your machine",
        ),
        body: p(
          "«/home/you/data.csv» ينكسر عند غيرك؛ مسارات نسبية من جذر المشروع دائمًا.",
          "'/home/you/data.csv' breaks for everyone else; always paths relative to the project root.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: بيانات عملاء أو أسرار في Git",
          "Mistake: customer data or secrets in Git",
        ),
        body: p(
          "ما يدخل تاريخ Git يصعب محوه؛ .gitignore للبيانات والأسرار منذ أول commit.",
          "What enters Git history is hard to erase; .gitignore for data and secrets from the first commit.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: دفتر قابل لإعادة الإنتاج",
          "Exercise: a reproducible notebook",
        ),
        prompt: p(
          "اكتب خلية إعداد أولى: بذرة عشوائية، إصدارات، ومسار بيانات نسبي، وطباعة تأكيد.",
          "Write a first setup cell: random seed, versions, a relative data path, and a confirmation print.",
        ),
        requirements: [
          p(
            "بذرة ثابتة وإصدار pandas مطبوع.",
            "Fixed seed and printed pandas version.",
          ),
          p("مسار نسبي لا مطلق.", "A relative, not absolute, path."),
        ],
        hint: p(
          "pathlib.Path يجعل المسارات النسبية واضحة.",
          "pathlib.Path makes relative paths explicit.",
        ),
        solution: {
          language: "python",
          code: `import random
from pathlib import Path
import pandas as pd

random.seed(42)
DATA = Path("data") / "orders.csv"
print("seed fixed, pandas", pd.__version__)
print("data path:", DATA)`,
          explanation: p(
            "خلية إعداد واحدة توثق العشوائية والبيئة والمسار لأي مشغّل.",
            "One setup cell documents randomness, environment, and path for any runner.",
          ),
        },
      },
      {
        title: p(
          "تمرين: .gitignore لمشروع تحليل",
          "Exercise: .gitignore for an analysis project",
        ),
        prompt: p(
          "اكتب .gitignore يستبعد البيانات الخام والأسرار ومخرجات مؤقتة ويبقي الكود والدفاتر.",
          "Write a .gitignore excluding raw data, secrets, and temp outputs while keeping code and notebooks.",
        ),
        requirements: [
          p(
            "استبعاد data/raw و.env وملفات مؤقتة.",
            "Exclude data/raw, .env, and temp files.",
          ),
          p(
            "عدم استبعاد الدفاتر والاستعلامات.",
            "Do not exclude notebooks and queries.",
          ),
        ],
        hint: p(
          "أنماط بسيطة بسطر لكل قاعدة.",
          "Simple patterns, one rule per line.",
        ),
        solution: {
          language: "text",
          code: `data/raw/
*.csv
.env
__pycache__/
.ipynb_checkpoints/
outputs/tmp/`,
          explanation: p(
            "البيانات والأسرار خارج المستودع، والكود والدفاتر داخله موثقة المصدر.",
            "Data and secrets stay out of the repo; code and notebooks stay in with documented sources.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "الدفتر قصة: سؤال وبيانات وتنظيف وتحليل واستنتاج.",
        "The notebook is a story: question, data, cleaning, analysis, conclusion.",
      ),
      p(
        "Restart & Run All اختبار التسليم الإلزامي.",
        "Restart & Run All is the mandatory delivery test.",
      ),
      p(
        "بيئة مثبّتة الإصدارات جزء من النتيجة.",
        "A version-pinned environment is part of the result.",
      ),
      p(
        "Git للكود، ولا بيانات حساسة أو أسرار فيه.",
        "Git for code; no sensitive data or secrets in it.",
      ),
      p(
        "بذرة ثابتة ومسارات نسبية وأسماء ذات معنى.",
        "Fixed seed, relative paths, meaningful names.",
      ),
    ],
    glossary: [
      [
        "Reproducibility",
        "قابلية إعادة الإنتاج: أرقام نفسها من الصفر بأمر واحد.",
        "Same numbers from scratch with one command.",
      ],
      [
        "Hidden state",
        "حالة مختبئة: اعتماد على تشغيل سابق لا على الكود.",
        "Dependence on prior runs, not on the written code.",
      ],
      [
        "Seed",
        "بذرة عشوائية تثبّت نتائج العينات والتقسيم.",
        "A random seed fixing sampling and splitting results.",
      ],
      [
        "requirements.txt",
        "ملف إصدارات الحزم لإعادة بناء البيئة.",
        "Package versions file for rebuilding the environment.",
      ],
      [
        ".gitignore",
        "قواعد استبعاد ملفات من Git كالبيانات والأسرار.",
        "Rules excluding files like data and secrets from Git.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: reproducible setup cell
import random
import pandas as pd

random.seed(42)
print("pandas", pd.__version__)
print("sample:", random.sample(range(100), 3))`,
    quiz: [
      {
        question: p(
          "دفترك يعطي النتيجة عندك وينهار عند زميلك بخطأ NameError. الأرجح؟",
          "Your notebook works for you and crashes for a colleague with NameError. Most likely?",
        ),
        options: [
          p("جهاز الزميل أبطأ", "The colleague's machine is slower"),
          p("إصدار الشاشة مختلف", "A different screen version"),
          p("البيانات أكبر عند الزميل", "Bigger data at the colleague's side"),
          p(
            "حالة مختبئة: متغير من خلية محذوفة أو ترتيب تشغيل مختلف",
            "Hidden state: a variable from a deleted cell or different run order",
          ),
        ],
        answer: 3,
        explanation: p(
          "Restart & Run All عندك قبل المشاركة كان سيكشف الاعتماد المختبئ.",
          "Restart & Run All on your side before sharing would have exposed the hidden dependency.",
        ),
      },
      {
        question: p(
          "أين تضع كلمة مرور قاعدة البيانات في مشروع تحليل؟",
          "Where does the database password go in an analysis project?",
        ),
        options: [
          p("متغير بيئة خارج Git", "An environment variable outside Git"),
          p("خلية أولى في الدفتر", "The notebook's first cell"),
          p("تعليق في ملف SQL", "A comment in the SQL file"),
          p("اسم ملف البيانات", "The data file's name"),
        ],
        answer: 0,
        explanation: p(
          "الأسرار في متغيرات البيئة، والمستودع خالٍ منها دائمًا.",
          "Secrets live in environment variables; the repository stays free of them.",
        ),
      },
      {
        question: p(
          "عينة عشوائية تعطي أرقامًا مختلفة كل تشغيل وتزعج المراجعة. الحل؟",
          "A random sample gives different numbers each run and annoys review. Fix?",
        ),
        options: [
          p("حذف العينة نهائيًا", "Delete the sample entirely"),
          p(
            "تثبيت بذرة عشوائية في أول الدفتر وتوثيقها",
            "Fix a random seed at the notebook's top and document it",
          ),
          p("تشغيل الدفتر مرتين وأخذ المتوسط", "Run twice and average"),
          p("إخفاء خلية العينة", "Hide the sampling cell"),
        ],
        answer: 1,
        explanation: p(
          "البذرة الثابتة تجعل العشوائية قابلة لإعادة الإنتاج والتدقيق.",
          "A fixed seed makes randomness reproducible and auditable.",
        ),
      },
      {
        question: p(
          "لماذا نثبّت إصدارات الحزم في requirements.txt؟",
          "Why pin package versions in requirements.txt?",
        ),
        options: [
          p("لتصغير حجم المستودع", "To shrink the repository"),
          p("لإخفاء أسماء الحزم", "To hide package names"),
          p(
            "لأن سلوك الدوال قد يتغير بين الإصدارات فتتغير النتائج",
            "Because function behaviour can change between versions, changing results",
          ),
          p("لأنه شرط في Git", "Because Git requires it"),
        ],
        answer: 2,
        explanation: p(
          "البيئة جزء من النتيجة، وتثبيتها يجعل إعادة البناء مطابقة.",
          "The environment is part of the result; pinning it makes rebuilds identical.",
        ),
      },
    ],
  }),
];
