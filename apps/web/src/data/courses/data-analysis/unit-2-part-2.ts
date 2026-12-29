import { lesson, type Pair } from "@/data/courses/data-analysis/lesson-builder";
import type { CourseLesson } from "@/data/course-types";

const p = (ar: string, en: string): Pair => [ar, en];

export const dataAnalysisUnit2Part2Lessons: CourseLesson[] = [
  lesson({
    slug: "descriptive-statistics",
    title: p(
      "الإحصاء الوصفي (Descriptive Statistics): المركز (Centre) والانتشار (Spread) والمئويات (Percentiles)",
      "Descriptive statistics: centre, spread, and percentiles",
    ),
    summary: p(
      "لغة وصف البيانات بدقة: متوسط ووسيط ومنوال للمركز، ومدى وتباين وانحراف معياري ومدى ربيعي للانتشار، ومئويات لاتفاقيات مستوى الخدمة. نتعلم متى يخدع المتوسط ومتى ينقذ الوسيط، وكيف تُقرأ الأرقام الخمسة.",
      "The language of describing data precisely: mean, median, and mode for centre; range, variance, standard deviation, and interquartile range for spread; percentiles for service-level agreements. We learn when the mean deceives and the median rescues, and how to read the five-number summary.",
    ),
    duration: "60 دقيقة",
    source: "https://docs.python.org/3/library/statistics.html",
    prerequisites: [
      p(
        "الدرس السابق: استكشاف التوزيعات ومقارنة المجموعات.",
        "Previous lesson: exploring distributions and comparing groups.",
      ),
      p(
        "حساب متوسط بسيط وترتيب أعداد.",
        "Computing a simple mean and ordering numbers.",
      ),
    ],
    objectives: [
      p(
        "اختيار مقياس مركز مناسب لشكل التوزيع.",
        "Choose a centre measure fitting the distribution shape.",
      ),
      p(
        "قياس الانتشار بالانحراف المعياري ومدى الربيعيات.",
        "Measure spread with standard deviation and interquartile range.",
      ),
      p(
        "قراءة المئويات واستخدامها في اتفاقيات الخدمة.",
        "Read percentiles and use them in service agreements.",
      ),
      p(
        "تفسير معامل الاختلاف لمقارنة انتشار مقاييس مختلفة.",
        "Interpret coefficient of variation to compare spread across scales.",
      ),
      p(
        "كتابة وصف إحصائي صادق بجملة واحدة.",
        "Write an honest statistical description in one sentence.",
      ),
    ],
    explanation: [
      p(
        "المركز ثلاثة أوجه: المتوسط (Mean) نقطة توازن حساسة للشاذ، والوسيط (Median) قيمة المنتصف المقاومة، والمنوال (Mode) الأكثر تكرارًا للفئات. في توزيع متماثل يتقارب المتوسط والوسيط، وفي ملتوي يمينًا كالدخل وإيراد الطلب يتجاوز المتوسط الوسيط كثيرًا. القاعدة: اعرض الاثنين معًا، ففجوتهما نفسها معلومة عن الشكل.",
        "Centre has three faces: the mean, a balance point sensitive to outliers; the median, the resistant middle value; and the mode, the most frequent for categories. In a symmetric distribution mean and median converge; in a right-skewed one like income and order revenue the mean far exceeds the median. The rule: show both together—their gap itself is information about shape.",
      ),
      p(
        "الانتشار يخبرك كم تختلف القيم حول المركز: المدى (Range) بين الأدنى والأقصى هش بالشاذ، والتباين (Variance) متوسط مربعات البعد عن المتوسط، والانحراف المعياري (Standard Deviation) جذره بوحدة البيانات نفسها، ومدى الربيعيات IQR بين الربعين الأول والثالث مقاوم للشاذ. متوسطان متساويان بانحرافين مختلفين قصتان مختلفتان تمامًا في المخاطرة والتخطيط.",
        "Spread tells how values differ around the centre: the range between min and max is fragile to outliers; variance is the mean squared distance from the mean; standard deviation is its root in the data's own unit; and the interquartile range between first and third quartiles resists outliers. Two equal means with different standard deviations are entirely different stories for risk and planning.",
      ),
      p(
        "المئويات (Percentiles) لغة الاتفاقيات: المئوي 95 لزمن التوصيل يعني 95% من الطلبات وصلت خلاله أو أقل، وهو أصدق من المتوسط لوعود الخدمة لأنه يصف الذيل الذي يشعر به العميل المتأخر. والأرقام الخمسة — أدنى وربع أول ووسيط وربع ثالث وأقصى — ملخص كامل يرسم صندوقًا (Box Plot) يقارن المجموعات بلمحة.",
        "Percentiles are the language of agreements: the 95th percentile of delivery time means 95% of orders arrived within it or less, more honest than the mean for service promises because it describes the tail the late customer feels. The five numbers—min, first quartile, median, third quartile, max—are a complete summary drawn as a box plot comparing groups at a glance.",
      ),
    ],
    sections: [
      {
        title: p(
          "مركز وانتشار في تقرير واحد",
          "Centre and spread in one report",
        ),
        paragraphs: [
          p(
            "لإيراد الطلب نعرض العدد والمتوسط والوسيط والانحراف ومدى الربيعيات والمئوي 95. القارئ يرى الطلب النموذجي وانتشاره وذيله الكبير في سطرين، بدل متوسط يتيم يخفي كل شيء.",
            "For order revenue we show count, mean, median, standard deviation, interquartile range, and 95th percentile. The reader sees the typical order, its spread, and its big tail in two lines, instead of an orphan mean hiding everything.",
          ),
          p(
            "معامل الاختلاف (الانحراف ÷ المتوسط) يقارن انتشار مقاييس بوحدات مختلفة: تذبذب إيراد يومي مقابل تذبذب عدد طلبات، بلا وحدة تحكم المقارنة.",
            "Coefficient of variation (standard deviation ÷ mean) compares spread across different units: daily revenue volatility vs order-count volatility, with no unit governing the comparison.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

revenue = pd.Series([80, 90, 100, 110, 120, 130, 140, 900], dtype=float)
print("mean", revenue.mean(), "median", revenue.median())
print("std", round(revenue.std(), 1),
      "iqr", revenue.quantile(0.75) - revenue.quantile(0.25))
print("p95", revenue.quantile(0.95))
print("cv", round(revenue.std() / revenue.mean(), 2))`,
          explanation: p(
            "متوسط 209 ووسيط 115: شاذ واحد يروي قصة الانتشار كله.",
            "Mean 209 vs median 115: one outlier tells the whole spread story.",
          ),
          expectedOutput:
            "mean 208.75 median 115.0\nstd 280.0 iqr 35.0\np95 634.0\ncv 1.34",
        },
        table: {
          title: p(
            "قرار: أي مقياس لأي وصف؟",
            "Decision: which measure for which description?",
          ),
          headers: [
            p("السؤال", "Question"),
            p("المقياس", "Measure"),
            p("لماذا", "Why"),
          ],
          rows: [
            [
              p("طلب نموذجي ملتوي؟", "Typical skewed order?"),
              p("الوسيط ومدى الربيعيات", "Median and IQR"),
              p("مقاومة الشاذ", "Outlier resistance"),
            ],
            [
              p("إجمالي متوقع من متوسط؟", "Expected total from a mean?"),
              p("المتوسط × العدد", "Mean × count"),
              p("المتوسط يحفظ المجموع", "Mean preserves the sum"),
            ],
            [
              p("وعد توصيل صادق؟", "An honest delivery promise?"),
              p("المئوي 95", "95th percentile"),
              p("يصف ذيل التأخير", "Describes the delay tail"),
            ],
            [
              p(
                "مقارنة تذبذب وحدات مختلفة؟",
                "Comparing volatility across units?",
              ),
              p("معامل الاختلاف", "Coefficient of variation"),
              p("بلا وحدة", "Unit-free"),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p("تحذير: متوسط بلا انتشار", "Warning: a mean with no spread"),
          body: p(
            "متوسط توصيل 3 أيام قد يعني الكل في 3 أو نصف في يوم ونصف في 5؛ الانتشار يفرّق بين وعدين مختلفين.",
            "Mean delivery of 3 days may mean everyone at 3 or half at 1 and half at 5; spread separates two different promises.",
          ),
        },
      },
      {
        title: p(
          "المئويات في اتفاقيات الخدمة",
          "Percentiles in service agreements",
        ),
        paragraphs: [
          p(
            "وعد «التوصيل خلال يومين» يُقاس بالمئوي: إن كان المئوي 90 يساوي يومين فتسعة من عشرة يصلون في الوعد. المتوسط وحده قد يبدو ممتازًا بينما عُشر العملاء يعيش تجربة سيئة متكررة.",
            "A 'delivery within two days' promise is measured by percentile: if the 90th percentile equals two days, nine of ten arrive within promise. The mean alone may look excellent while a tenth of customers live a repeatedly bad experience.",
          ),
          p(
            "تابع المئوي 50 و90 و99 معًا عبر الزمن: تحسن الوسيط مع تدهور الذيل يعني خدمة أسرع للأغلبية وأسوأ للأقلية، وهي مقايضة يجب أن تُرى لا أن تختبئ في متوسط.",
            "Track the 50th, 90th, and 99th percentiles together over time: a improving median with a worsening tail means faster service for the majority and worse for the minority—a trade-off that must be seen, not hidden in a mean.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

delivery = pd.Series([1, 1, 2, 2, 2, 3, 3, 4, 6, 12], dtype=float)
for q in [0.5, 0.9, 0.95]:
    print(int(q * 100), delivery.quantile(q))
print("mean", delivery.mean())`,
          explanation: p(
            "متوسط 3.6 يخفي أن عُشر الطلبات يتجاوز 6 أيام تقريبًا.",
            "Mean 3.6 hides that a tenth of orders exceed roughly 6 days.",
          ),
          expectedOutput: "50 2.5\n90 6.6\n95 9.3\nmean 3.6",
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: الأرقام الخمسة قبل الرسم",
            "Tip: five numbers before the chart",
          ),
          body: p(
            "أدنى وربع ووسيط وربع وأقصى تلخص أي توزيع؛ احسبها أولًا ثم ارسم الصندوق إن احتجت مقارنة بصرية.",
            "Min, quartile, median, quartile, max summarise any distribution; compute them first, then draw the box if you need visual comparison.",
          ),
        },
      },
      {
        title: p("جملة وصف صادقة واحدة من خمسة أرقام", "One honest description sentence from five numbers"),
        paragraphs: [
          p("هدف الإحصاء الوصفي جملة يفهمها مدير ويصدقها محلل. خذ أرقام الدرس: وسيط 115 ومتوسط 209 وانحراف 280 ومئوي 95 عند 634. الجملة الصادقة: «الطلب النموذجي نحو 115، لكن ذيلًا صغيرًا من طلبات ضخمة يرفع المتوسط إلى 209، و95% من الطلبات دون 634». كل رقم له وظيفة: الوسيط للنموذجي، والمتوسط لإجمالي الإيراد المتوقع، والمئوي لوعد خدمة، والانحراف لتحذير التذبذب. جملة بمتوسط وحده كاذبة بالإغفال.", "Descriptive statistics aims at a sentence a manager understands and an analyst believes. Take the lesson's numbers: median 115, mean 209, standard deviation 280, 95th percentile 634. The honest sentence: 'the typical order is about 115, but a small tail of huge orders lifts the mean to 209, and 95% of orders are under 634.' Each number has a job: median for typical, mean for expected total revenue, percentile for a service promise, deviation for volatility warning. A sentence with mean alone lies by omission."),
          p("واختر مقياسك بسؤالك: تخطيط مخزون يحتاج متوسطًا وانتشارًا، وتجربة عميل نموذجي تحتاج وسيطًا، واتفاقية توصيل تحتاج مئويًا، ومقارنة انتشار بين مقياسين مختلفَي الوحدة تحتاج معامل اختلاف. واعرض العدد دائمًا بجانب أي متوسط؛ متوسط من ثمانية طلبات ليس كمتوسط من ثمانية آلاف في الثقة. واحذر تقريبًا يخفي: انحراف 280.0 لا 282.5، فأعد حساب أرقامك من الكود لا من ذاكرة تقرير سابق.", "Choose your measure by your question: inventory planning needs mean and spread, typical customer experience needs median, a delivery agreement needs a percentile, and comparing spread across two differently-unit-ed measures needs coefficient of variation. Always show count beside any mean; a mean of eight orders is not a mean of eight thousand in confidence. Beware hiding rounding: deviation 280.0 not 282.5, so recompute your numbers from code, not from memory of a previous report."),
        ],
        code: {
          language: "python",
          snippet: "import pandas as pd\n\nrevenue = pd.Series([80, 90, 100, 110, 120, 130, 140, 900], dtype=float)\nprint(\"count\", len(revenue), \"median\", revenue.median(),\n      \"mean\", round(revenue.mean(), 1))\nprint(\"std\", round(revenue.std(), 1), \"p95\", revenue.quantile(0.95))\nprint(\"share of top order:\", f\"{revenue.max() / revenue.sum():.0%}\")",
          explanation: p("طلب واحد ضخم يمثل أكثر من نصف الإيراد، فيفسر فجوة المتوسط والوسيط ويحوّل الوصف من أرقام متناثرة إلى قصة واحدة.", "One huge order is over half the revenue, explaining the mean-median gap and turning description from scattered numbers into one story."),
          expectedOutput: "count 8 median 115.0 mean 208.8\nstd 280.0 p95 633.9999999999995\nshare of top order: 54%",
        },
        callout: {
          kind: "tip",
          title: p("نصيحة: العدد بجانب المتوسط", "Tip: count beside the mean"),
          body: p("متوسط بلا عدد عينة رقم بلا ثقة؛ اعرضهما معًا دائمًا في أي تقرير.", "A mean without sample count is a number without confidence; always show them together in any report."),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: وسيط لمجموع متوقع",
          "Mistake: median for an expected total",
        ),
        body: p(
          "الإجمالي = المتوسط × العدد لا الوسيط؛ الوسيط للنمطي والمتوسط للمجموع.",
          "Total = mean × count, not median; median for typical, mean for totals.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: مدى وحده لقياس انتشار",
          "Mistake: range alone for spread",
        ),
        body: p(
          "قيمتان متطرفتان تصنعان المدى كله؛ مدى الربيعيات والانحراف أصدق لمعظم البيانات.",
          "Two extreme values make the whole range; IQR and standard deviation are truer for most data.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: وعد خدمة بالمتوسط",
          "Mistake: a service promise by mean",
        ),
        body: p(
          "العميل المتأخر يعيش الذيل لا المتوسط؛ الوعود بالمئويات العالية.",
          "The late customer lives in the tail, not the mean; promises belong in high percentiles.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: صف توزيعًا بجملة",
          "Exercise: describe a distribution in one sentence",
        ),
        prompt: p(
          "لأزمنة توصيل احسب الوسيط ومدى الربيعيات والمئوي 95 واكتب وصفًا صادقًا.",
          "For delivery times compute median, IQR, and 95th percentile; write an honest description.",
        ),
        requirements: [
          p("ثلاثة مقاييس معًا.", "Three measures together."),
          p(
            "جملة وصف بلا متوسط يتيم.",
            "A description sentence with no orphan mean.",
          ),
        ],
        hint: p(
          "quantile بثلاث قيم دفعة واحدة.",
          "quantile with three values at once.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

delivery = pd.Series([1, 2, 2, 3, 3, 3, 4, 5, 7, 14], dtype=float)
q1, median, q3, p95 = delivery.quantile([0.25, 0.5, 0.75, 0.95])
print(median, q3 - q1, round(p95, 1))
print("Typical delivery 3 days, middle half within IQR, tail reaches about 11 days at p95.")`,
          explanation: p(
            "وسيط وانتشار وذيل في جملة واحدة يفهمها مدير وعميل.",
            "Median, spread, and tail in one sentence a manager and customer both understand.",
          ),
        },
      },
      {
        title: p(
          "تمرين: قارن تذبذب مقياسين",
          "Exercise: compare volatility of two metrics",
        ),
        prompt: p(
          "قارن تذبذب إيراد يومي وعدد طلبات يومي بمعامل الاختلاف وفسّر أيهما أثبت.",
          "Compare daily revenue and daily order-count volatility via coefficient of variation; interpret which is steadier.",
        ),
        requirements: [
          p("معامل اختلاف لكل مقياس.", "Coefficient of variation per metric."),
          p("تفسير بلا وحدات.", "Unit-free interpretation."),
        ],
        hint: p(
          "الانحراف مقسومًا على المتوسط.",
          "Standard deviation divided by the mean.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

revenue = pd.Series([900, 1100, 1000, 1300, 700], dtype=float)
orders = pd.Series([90, 95, 92, 98, 88], dtype=float)
print("revenue cv", round(revenue.std() / revenue.mean(), 3))
print("orders cv", round(orders.std() / orders.mean(), 3))`,
          explanation: p(
            "عدد الطلبات أثبت بكثير؛ تذبذب الإيراد من قيمة الطلب لا عدده.",
            "Order count is far steadier; revenue volatility comes from order value, not count.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "متوسط ووسيط معًا وفجوتهما معلومة شكل.",
        "Mean and median together; their gap is shape information.",
      ),
      p(
        "انتشار بانحراف ومدى ربيعي لا مدى وحده.",
        "Spread by standard deviation and IQR, not range alone.",
      ),
      p(
        "مئويات عالية لوعود الخدمة وذيول التجربة.",
        "High percentiles for service promises and experience tails.",
      ),
      p(
        "معامل الاختلاف يقارن تذبذب وحدات مختلفة.",
        "Coefficient of variation compares volatility across units.",
      ),
      p(
        "الأرقام الخمسة ملخص توزيع كامل.",
        "The five numbers are a complete distribution summary.",
      ),
    ],
    glossary: [
      [
        "Median",
        "وسيط: قيمة المنتصف المقاومة للشاذ.",
        "The middle value, resistant to outliers.",
      ],
      [
        "Standard deviation",
        "انحراف معياري: انتشار بوحدة البيانات نفسها.",
        "Spread in the data's own unit.",
      ],
      [
        "Percentile",
        "مئوي: قيمة يقع تحتها نسبة معينة من البيانات.",
        "A value below which a given share of data falls.",
      ],
      [
        "Coefficient of variation",
        "معامل اختلاف: انحراف على متوسط بلا وحدة.",
        "Standard deviation over mean, unit-free.",
      ],
      [
        "Five-number summary",
        "أدنى وربع ووسيط وربع وأقصى.",
        "Min, quartile, median, quartile, max.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: centre, spread, tail
import pandas as pd

revenue = pd.Series([80, 90, 100, 110, 120, 900], dtype=float)
print("mean", revenue.mean(), "median", revenue.median())
print("p95", revenue.quantile(0.95))`,
    quiz: [
      {
        question: p(
          "متوسط الدخل ضعف وسيطه في مدينة. الشكل الأرجح والوصف الأنسب؟",
          "Mean income is double the median in a city. Likely shape and best description?",
        ),
        options: [
          p("متماثل؛ المتوسط يكفي", "Symmetric; mean suffices"),
          p(
            "ملتوٍ يمينًا بقلة عالية؛ الوسيط ومدى الربيعيات للنمطي",
            "Right-skewed with a high few; median and IQR for the typical",
          ),
          p("بيانات خاطئة حتمًا", "Surely wrong data"),
          p("المنوال وحده يصف الكل", "Mode alone describes everything"),
        ],
        answer: 1,
        explanation: p(
          "فجوة المتوسط والوسيط بصمة التواء، والوسيط يصف المواطن النموذجي.",
          "A mean-median gap fingerprints skew; the median describes the typical citizen.",
        ),
      },
      {
        question: p(
          "وعد توصيل «خلال يومين» ومتوسط التوصيل 1.8 يوم والمئوي 90 ثلاثة أيام. الحكم؟",
          "Promise 'within two days', mean delivery 1.8 days, 90th percentile three days. Verdict?",
        ),
        options: [
          p(
            "الوعد محقق لأن المتوسط أقل",
            "Promise met because the mean is lower",
          ),
          p("المتوسط خطأ", "The mean is wrong"),
          p(
            "عُشر العملاء يتجاوز الوعد؛ المئوي يكشف ما يخفيه المتوسط",
            "A tenth of customers breach the promise; the percentile reveals what the mean hides",
          ),
          p("يجب حذف المتأخرين", "Delete the late ones"),
        ],
        answer: 2,
        explanation: p(
          "وعود الخدمة تُقاس بالذيل المئوي لا بمركز التوزيع.",
          "Service promises are measured by the percentile tail, not the distribution centre.",
        ),
      },
      {
        question: p(
          "تحتاج إجمالي إيراد متوقع من متوسط طلب وعدد طلبات. أي مركز؟",
          "You need expected total revenue from average order and order count. Which centre?",
        ),
        options: [
          p("الوسيط", "Median"),
          p("المنوال", "Mode"),
          p("الأقصى", "Maximum"),
          p("المتوسط لأنه يحفظ المجموع", "Mean, because it preserves the sum"),
        ],
        answer: 3,
        explanation: p(
          "المجموع = المتوسط × العدد تعريفًا؛ الوسيط لا يملك هذه الخاصية.",
          "Total = mean × count by definition; the median has no such property.",
        ),
      },
      {
        question: p(
          "مقياسان بانحرافين 50 و5 ومتوسطين 1000 و50. أيهما أكثر تذبذبًا نسبيًا؟",
          "Two metrics with std 50 and 5, means 1,000 and 50. Which is relatively more volatile?",
        ),
        options: [
          p(
            "الثاني: معامل اختلافه 0.1 مقابل 0.05",
            "The second: CV 0.1 vs 0.05",
          ),
          p("الأول لأن انحرافه أكبر مطلقًا", "The first, larger absolute std"),
          p("متساويان تمامًا", "Exactly equal"),
          p("لا يمكن المقارنة أبدًا", "Comparison is impossible"),
        ],
        answer: 0,
        explanation: p(
          "معامل الاختلاف يجعل المقارنة بلا وحدة: 5÷50 أكبر من 50÷1000.",
          "Coefficient of variation makes it unit-free: 5÷50 exceeds 50÷1,000.",
        ),
      },
    ],
  }),
  lesson({
    slug: "distributions-correlation",
    title: p(
      "التوزيعات (Distributions) والارتباط (Correlation): طبيعي (Normal) والتواء (Skew) وسببية (Causation)",
      "Distributions and correlation: normal, skew, and causation",
    ),
    summary: p(
      "شكل التوزيع يقرر الأدوات: طبيعي متماثل، وملتوٍ بذيل، وثنائي القمة بخليط مجموعتين. والارتباط يقيس مصاحبة خطية بمعامل بيرسون وسبيرمان، مع قاعدة ذهبية: الارتباط لا يعني سببية، والمتغيرات المختلطة تخدع.",
      "Distribution shape decides the tools: symmetric normal, skewed with a tail, bimodal from mixed groups. Correlation measures linear association with Pearson and Spearman coefficients, under a golden rule: correlation is not causation, and confounders deceive.",
    ),
    duration: "65 دقيقة",
    source:
      "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.corr.html",
    prerequisites: [
      p(
        "الدرس السابق: مركز وانتشار ومئويات.",
        "Previous lesson: centre, spread, percentiles.",
      ),
      p(
        "رسم انتشار أساسي ومفهوم علاقة خطية.",
        "Basic scatter reading and linear relationship idea.",
      ),
    ],
    objectives: [
      p(
        "تمييز توزيع طبيعي وملتوٍ وثنائي القمة من شكله وأرقامه.",
        "Distinguish normal, skewed, and bimodal distributions by shape and numbers.",
      ),
      p(
        "استخدام قاعدة 68-95-99.7 في التوزيع الطبيعي بحذر.",
        "Use the 68-95-99.7 rule for normal data cautiously.",
      ),
      p(
        "حساب ارتباط بيرسون وسبيرمان وتفسير قوته واتجاهه.",
        "Compute Pearson and Spearman correlation and interpret strength and direction.",
      ),
      p(
        "كشف متغير مختلط (Confounder) يصنع ارتباطًا وهميًا.",
        "Spot a confounder manufacturing a spurious correlation.",
      ),
      p(
        "تجنب مغالطة السببية من الارتباط في التقارير.",
        "Avoid the causation fallacy from correlation in reports.",
      ),
    ],
    explanation: [
      p(
        "التوزيع الطبيعي (Normal) جرس متماثل حول متوسطه: نحو 68% من القيم ضمن انحراف معياري واحد و95% ضمن اثنين. يظهر في أخطاء القياس ومجاميع عوامل كثيرة صغيرة. لكن إيراد الطلب والدخل وزمن الانتظار ملتوية يمينًا بذيل طويل، وتطبيق قواعد الطبيعي عليها يقلل تقدير الذيل خطيرًا. وثنائي القمة (Bimodal) قمتان تعنيان غالبًا مجموعتين مختلطتين: عملاء أفراد وجملة في جدول واحد.",
        "The normal distribution is a symmetric bell around its mean: about 68% of values within one standard deviation, 95% within two. It appears in measurement error and sums of many small factors. But order revenue, income, and waiting time are right-skewed with a long tail, and applying normal rules to them dangerously underestimates the tail. Bimodal—two peaks—usually means two mixed groups: retail and wholesale customers in one table.",
      ),
      p(
        "معامل ارتباط بيرسون (Pearson) بين ‎-1 و1 يقيس المصاحبة الخطية: قرب 1 طردي قوي وقرب ‎-1 عكسي وقرب الصفر لا خطية. وهو حساس للشاذ وللعلاقات المنحنية، فيكمله سبيرمان (Spearman) على الرتب فيلتقط المصاحبة الرتيبة ويقاوم الشاذ. وارسم الانتشار دائمًا قبل تصديق رقم واحد، فأشكال مختلفة جدًا قد تشترك في المعامل نفسه.",
        "Pearson's correlation coefficient between -1 and 1 measures linear association: near 1 strong positive, near -1 negative, near zero no linearity. It is sensitive to outliers and curved relationships, so Spearman on ranks complements it, capturing monotonic association and resisting outliers. Always plot the scatter before believing one number—very different shapes can share the same coefficient.",
      ),
      p(
        "الارتباط لا يعني سببية (Correlation ≠ Causation): مبيعات المثلجات والغرق يرتفعان معًا صيفًا، والمتغير المختلط (Confounder) هو الحرارة. وفي المتجر: إعلانات ومبيعات يتصاحبان لأن الحملات تُطلق في المواسم أصلًا. كشف المختلط يكون بتقسيم البيانات طبقات أو تجربة عشوائية، لا بارتباط أقوى.",
        "Correlation is not causation: ice-cream sales and drowning rise together in summer, and the confounder is heat. In the store: ads and sales accompany each other because campaigns launch in peak season anyway. Exposing a confounder takes stratifying the data or a randomised experiment, not a stronger correlation.",
      ),
    ],
    sections: [
      {
        title: p(
          "شكل التوزيع يختار الأداة",
          "Distribution shape chooses the tool",
        ),
        paragraphs: [
          p(
            "قارن متوسطًا ووسيطًا وانحرافًا لزمن توصيل ملتوي: ذيل طويل يجعل «متوسط ± انحرافين» يمتد لقيم سالبة مستحيلة، إشارة أن الطبيعي لا يناسب. الحل وصف بالمئويات أو تحويل لوغاريتمي عند النمذجة.",
            "Compare mean, median, and standard deviation for skewed delivery time: a long tail makes 'mean ± two std' reach impossible negative values—a sign normality does not fit. The remedy is percentile description or a log transform when modelling.",
          ),
          p(
            "قمتان في مدرج إيراد الطلب تعنيان افصل المجموعتين أولًا: أفراد حول 100 وجملة حول 5000، ومتوسط الخليط لا يصف أيًا منهما.",
            "Two peaks in the order-revenue histogram mean separate the groups first: retail around 100 and wholesale around 5,000, and the mixture mean describes neither.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

delivery = pd.Series([1, 1, 2, 2, 2, 3, 3, 4, 6, 14], dtype=float)
print("mean", delivery.mean(), "median", delivery.median())
print("skew", round(delivery.skew(), 2))
print("mean - 2std", round(delivery.mean() - 2 * delivery.std(), 1))`,
          explanation: p(
            "التواء موجب وحد سالب مستحيل: التوزيع ليس طبيعيًا.",
            "Positive skew and an impossible negative bound: the distribution is not normal.",
          ),
          expectedOutput: "mean 3.8 median 2.5\nskew 2.4\nmean - 2std -4.0",
        },
        table: {
          title: p(
            "قرار: أي وصف لأي شكل؟",
            "Decision: which description for which shape?",
          ),
          headers: [
            p("الشكل", "Shape"),
            p("مثال", "Example"),
            p("الوصف الأنسب", "Best description"),
          ],
          rows: [
            [
              p("طبيعي متماثل", "Symmetric normal"),
              p("أخطاء قياس", "Measurement error"),
              p("متوسط وانحراف وقاعدة 68-95", "Mean, std, 68-95 rule"),
            ],
            [
              p("ملتوٍ يمينًا", "Right-skewed"),
              p("إيراد طلب ودخل", "Order revenue, income"),
              p("وسيط ومئويات ولوغاريتم", "Median, percentiles, log"),
            ],
            [
              p("ثنائي القمة", "Bimodal"),
              p("أفراد وجملة مختلطان", "Mixed retail and wholesale"),
              p("فصل المجموعتين ووصف كل", "Separate groups, describe each"),
            ],
            [
              p("منتظم", "Uniform"),
              p("يوم ميلاد في الشهر", "Birth day of month"),
              p("مدى ونسب متساوية", "Range and equal shares"),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: قواعد طبيعي على ملتوي",
            "Warning: normal rules on skewed data",
          ),
          body: p(
            "تقدير ذيل ملتوي بقواعد الجرس يقلل المخاطرة الحقيقية؛ افحص الشكل قبل أي قاعدة جاهزة.",
            "Estimating a skewed tail with bell rules understates real risk; check shape before any ready-made rule.",
          ),
        },
      },
      {
        title: p(
          "ارتباط بيرسون وسبيرمان مع رسم",
          "Pearson and Spearman correlation with a plot",
        ),
        paragraphs: [
          p(
            "علاقة خصم بحجم طلب: بيرسون على القيم وسبيرمان على الرتب، وانتشار بصري يحسم الشكل. إن اختلف المعاملان كثيرًا فشاذ أو منحنى يعبث ببيرسون.",
            "Discount vs order size: Pearson on values, Spearman on ranks, and a visual scatter settling the shape. If the coefficients differ greatly, an outlier or curve is toying with Pearson.",
          ),
          p(
            "فسّر القوة بسياق المجال لا بجدول جامد: ارتباط 0.3 في سلوك بشري قد يكون مهمًا، و0.9 في قياس فيزيائي قد يكون ضعيفًا. الرقم بلا سياق زخرفة.",
            "Interpret strength by domain context, not a rigid table: 0.3 in human behaviour may matter, 0.9 in physical measurement may be weak. A number without context is decoration.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import pandas as pd

df = pd.DataFrame({
    "discount_pct": [0, 5, 10, 15, 20, 25, 30],
    "order_value": [90, 105, 120, 140, 165, 190, 230],
})
print("pearson", round(df["discount_pct"].corr(df["order_value"]), 3))
print("spearman", round(df["discount_pct"].corr(df["order_value"], method="spearman"), 3))`,
          explanation: p(
            "مصاحبة طردية قوية، لكنها لا تثبت أن الخصم سبب كبر الطلب.",
            "Strong positive association, but it does not prove discount causes bigger orders.",
          ),
          expectedOutput: "pearson 0.991\nspearman 1.0",
        },
        callout: {
          kind: "security",
          title: p(
            "تحذير: ارتباط ليس سببية",
            "Warning: correlation is not causation",
          ),
          body: p(
            "قد تُمنح الخصومات الكبيرة للطلبات الكبيرة أصلًا؛ الاتجاه السببي يحتاج تجربة لا معاملًا.",
            "Big discounts may be granted to big orders in the first place; causal direction needs an experiment, not a coefficient.",
          ),
        },
      },
      {
        title: p("ارتباط قوي وسببية معدومة: مثال يحرج الاستنتاج المتسرع", "Strong correlation, zero causation: an example embarrassing hasty conclusions"),
        paragraphs: [
          p("مبيعات الآيس كريم وحالات الغرق يرتفعان معًا صيفًا بارتباط قوي، والسبب المشترك حرارة الجو لا أحدهما الآخر. في الكود بيانات مصطنعة بمتغير ثالث يقود الاثنين، والارتباط يخرج قريبًا من واحد. الدرس ليس أن الارتباط عديم القيمة؛ هو إشارة استكشاف ممتازة وفرضية بداية، لكنه لا يثبت أن تغيير أحدهما يغيّر الآخر. إثبات السببية يحتاج تجربة مضبوطة أو تصميمًا شبه تجريبي يضبط المشوشات، لا معاملًا أكبر.", "Ice-cream sales and drowning cases rise together in summer with strong correlation, and the common cause is hot weather, neither causing the other. In the code, synthetic data with a third variable driving both, and correlation comes out near one. The lesson is not that correlation is worthless; it is an excellent exploration signal and starting hypothesis, but it does not prove changing one changes the other. Proving causation needs a controlled experiment or quasi-experimental design controlling confounders, not a bigger coefficient."),
          p("وافحص شكل التوزيع قبل الارتباط: علاقة منحنية قوية قد يعطيها بيرسون صفرًا لأنه يقيس خطية فقط، وشاذ واحد قد يصنع ارتباطًا وهميًا أو يدمر حقيقيًا. ارسم مبعثرًا دائمًا قبل تصديق رقم، واسأل عن متغير ثالث واتجاه سببية معكوس وانتقاء عينة. وفي التقرير اكتب «ارتبط» لا «أدى إلى» ما لم تملك تصميمًا سببيًا؛ فعل واحد متسرع يحوّل تحليلًا صادقًا إلى ادعاء كاذب يبني عليه مدير قرارًا.", "Inspect distribution shape before correlation: a strong curved relation may get Pearson zero because it measures linearity only, and one outlier may fabricate a fake correlation or destroy a real one. Always draw a scatter before believing a number, and ask about a third variable, reversed causation, and sample selection. In the report write 'was associated with' not 'led to' unless you own a causal design; one hasty verb turns honest analysis into a false claim a manager builds a decision on."),
        ],
        code: {
          language: "python",
          snippet: "import pandas as pd\n\ntemp = pd.Series([20, 24, 28, 32, 36, 40])          # common cause\nice_cream = temp * 3 + pd.Series([2, -1, 1, 0, -2, 1])\ndrowning = temp * 0.2 + pd.Series([0.1, -0.1, 0, 0.2, -0.1, 0])\nprint(\"corr(ice_cream, drowning):\", round(ice_cream.corr(drowning), 3))\nprint(\"corr(temp, ice_cream):\", round(temp.corr(ice_cream), 3))\nprint(\"banning ice cream would not prevent drowning\")",
          explanation: p("الحرارة تقود المتغيرين فيرتبطان بقوة دون أن يسبب أحدهما الآخر، فيظهر فرق الارتباط والسببية رقميًا.", "Temperature drives both variables so they correlate strongly without either causing the other, showing the correlation-causation difference numerically."),
          expectedOutput: "corr(ice_cream, drowning): 0.998\ncorr(temp, ice_cream): 0.998\nbanning ice cream would not prevent drowning",
        },
        callout: {
          kind: "warning",
          title: p("تحذير: فعل التقرير", "Warning: the report's verb"),
          body: p("اكتب «ارتبط» لا «أدى إلى» ما لم يكن تصميمك تجريبيًا؛ الفعل المتسرع ادعاء سببي بلا دليل.", "Write 'was associated with', not 'led to', unless your design is experimental; the hasty verb is a causal claim without evidence."),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: بيرسون لعلاقة منحنية",
          "Mistake: Pearson for a curved relationship",
        ),
        body: p(
          "علاقة على شكل U ارتباطها الخطي صفر رغم قوتها؛ ارسم الانتشار قبل الرقم.",
          "A U-shaped relationship has zero linear correlation despite its strength; plot the scatter before the number.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: متوسط خليط ثنائي القمة",
          "Mistake: mean of a bimodal mixture",
        ),
        body: p(
          "متوسط أفراد وجملة لا يصف أحدًا؛ افصل المجموعتين وصف كلًا على حدة.",
          "A retail-wholesale mean describes nobody; separate the groups and describe each.",
        ),
      },
      {
        kind: "security",
        title: p("خطأ: تجاهل متغير مختلط", "Mistake: ignoring a confounder"),
        body: p(
          "موسم الذروة يرفع الإعلان والمبيعات معًا؛ قسّم طبقات أو جرّب عشوائيًا قبل ادعاء أثر.",
          "Peak season lifts ads and sales together; stratify or randomise before claiming an effect.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: شخّص شكل توزيع",
          "Exercise: diagnose a distribution shape",
        ),
        prompt: p(
          "لأزمنة انتظار احسب متوسطًا ووسيطًا والتواء وحدد الشكل والوصف الأنسب.",
          "For waiting times compute mean, median, and skew; identify the shape and best description.",
        ),
        requirements: [
          p("استخدام skew مع متوسط ووسيط.", "Use skew with mean and median."),
          p("حكم مكتوب على الشكل.", "A written shape verdict."),
        ],
        hint: p(
          "التواء موجب كبير يعني ذيلًا يمينًا.",
          "Large positive skew means a right tail.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

wait = pd.Series([2, 3, 3, 4, 4, 5, 6, 8, 15, 40], dtype=float)
print(wait.mean(), wait.median(), round(wait.skew(), 2))
print("Right-skewed: describe with median and percentiles, not mean +- std.")`,
          explanation: p(
            "متوسط ضعف الوسيط والتواء عالٍ: ذيل انتظار طويل يهيمن.",
            "Mean double the median with high skew: a long waiting tail dominates.",
          ),
        },
      },
      {
        title: p(
          "تمرين: ارتباط مع شاذ",
          "Exercise: correlation with an outlier",
        ),
        prompt: p(
          "احسب بيرسون وسبيرمان لعلاقة فيها نقطة شاذة واحدة وقارن حساسيتهما.",
          "Compute Pearson and Spearman for a relationship with one outlier point and compare sensitivity.",
        ),
        requirements: [
          p("المعاملان معًا.", "Both coefficients together."),
          p(
            "تفسير الفرق بالرتب مقابل القيم.",
            "Explain the gap via ranks vs values.",
          ),
        ],
        hint: p(
          "سبيرمان يرتب القيم فيحدّ أثر الشاذ.",
          "Spearman ranks values, limiting outlier influence.",
        ),
        solution: {
          language: "python",
          code: `import pandas as pd

df = pd.DataFrame({
    "x": [1, 2, 3, 4, 5, 6],
    "y": [2, 4, 6, 8, 10, 100],
})
print("pearson", round(df["x"].corr(df["y"]), 3))
print("spearman", round(df["x"].corr(df["y"], method="spearman"), 3))`,
          explanation: p(
            "سبيرمان كامل لأن الترتيب محفوظ، وبيرسون اهتز بقيمة الشاذ.",
            "Spearman is perfect because order is preserved; Pearson shook from the outlier's value.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "شكل التوزيع يختار الوصف والأداة.",
        "Distribution shape chooses description and tool.",
      ),
      p(
        "طبيعي متماثل وملتوٍ بذيل وثنائي القمة خليط.",
        "Normal symmetric, skewed tailed, bimodal a mixture.",
      ),
      p(
        "بيرسون خطي حساس وسبيرمان رتبي مقاوم.",
        "Pearson linear and sensitive; Spearman rank-based and resistant.",
      ),
      p(
        "ارسم الانتشار قبل تصديق معامل واحد.",
        "Plot the scatter before believing one coefficient.",
      ),
      p(
        "ارتباط لا يعني سببية والمختلط يخدع.",
        "Correlation is not causation, and confounders deceive.",
      ),
    ],
    glossary: [
      [
        "Normal distribution",
        "توزيع طبيعي: جرس متماثل حول المتوسط.",
        "A symmetric bell around the mean.",
      ],
      [
        "Skewness",
        "التواء: عدم تماثل بذيل طويل في جهة.",
        "Asymmetry with a long tail on one side.",
      ],
      [
        "Pearson correlation",
        "ارتباط بيرسون: مصاحبة خطية بين ‎-1 و1.",
        "Linear association between -1 and 1.",
      ],
      [
        "Spearman correlation",
        "ارتباط سبيرمان على الرتب مقاوم للشاذ.",
        "Rank correlation resistant to outliers.",
      ],
      [
        "Confounder",
        "متغير مختلط يؤثر في الطرفين فيصنع ارتباطًا وهميًا.",
        "A variable affecting both sides, creating spurious correlation.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: shape and correlation
import pandas as pd

df = pd.DataFrame({
    "discount_pct": [0, 10, 20, 30],
    "order_value": [90, 120, 165, 230],
})
print("pearson", round(df["discount_pct"].corr(df["order_value"]), 3))
print("skew", round(df["order_value"].skew(), 2))`,
    quiz: [
      {
        question: p(
          "مدرج إيراد طلب بقمتين: حول 100 وحول 5000. التفسير والخطوة؟",
          "Order revenue histogram with two peaks: around 100 and around 5,000. Interpretation and step?",
        ),
        options: [
          p(
            "مجموعتان مختلطتان كأفراد وجملة؛ افصلهما وصف كلًا",
            "Two mixed groups like retail and wholesale; separate and describe each",
          ),
          p("توزيع طبيعي واسع", "A wide normal distribution"),
          p("خطأ في الرسم حتمًا", "Surely a chart error"),
          p("احذف القمة الأصغر", "Delete the smaller peak"),
        ],
        answer: 0,
        explanation: p(
          "ثنائية القمة بصمة خليط، ومتوسط الخليط لا يصف أي مجموعة.",
          "Bimodality fingerprints a mixture, and the mixture mean describes neither group.",
        ),
      },
      {
        question: p(
          "ارتباط بيرسون صفر وانتشار على شكل U واضح. الحكم؟",
          "Pearson correlation zero with a clear U-shaped scatter. Verdict?",
        ),
        options: [
          p("لا علاقة إطلاقًا", "No relationship at all"),
          p(
            "علاقة منحنية قوية لا يلتقطها مقياس خطي؛ الشكل يحكم",
            "A strong curved relationship a linear measure misses; shape governs",
          ),
          p("البيانات تالفة", "The data is corrupted"),
          p("يجب حذف نصف النقاط", "Delete half the points"),
        ],
        answer: 1,
        explanation: p(
          "بيرسون يقيس الخطية فقط، والرسم يكشف ما يخفيه الرقم.",
          "Pearson measures only linearity; the plot reveals what the number hides.",
        ),
      },
      {
        question: p(
          "إعلانات ومبيعات يرتفعان معًا في المواسم. ادعاء «الإعلان يسبب المبيعات» يحتاج؟",
          "Ads and sales rise together in peak seasons. Claiming 'ads cause sales' needs?",
        ),
        options: [
          p("ارتباطًا أقوى فقط", "Only a stronger correlation"),
          p("رسمًا أجمل", "A prettier chart"),
          p(
            "تجربة عشوائية أو ضبط الموسم طبقات قبل أي ادعاء سببي",
            "A randomised experiment or stratifying by season before any causal claim",
          ),
          p("حذف أشهر الذروة بصمت", "Silently deleting peak months"),
        ],
        answer: 2,
        explanation: p(
          "الموسم متغير مختلط محتمل؛ السببية تحتاج تصميمًا يفصل أثره.",
          "Season is a likely confounder; causality needs a design separating its effect.",
        ),
      },
      {
        question: p(
          "زمن انتظار متوسطه 9 ووسيطه 4.5 وانحرافه 12. تطبيق قاعدة 95% الطبيعية؟",
          "Waiting time mean 9, median 4.5, std 12. Apply the normal 95% rule?",
        ),
        options: [
          p("نعم دائمًا", "Yes, always"),
          p("نعم إن كبرت العينة فقط", "Yes if the sample is merely large"),
          p("نعم بعد حذف الوسيط", "Yes after deleting the median"),
          p(
            "لا: ملتوي بذيل وحد سالب مستحيل؛ مئويات أصدق",
            "No: skewed with a tail and impossible negative bound; percentiles are truer",
          ),
        ],
        answer: 3,
        explanation: p(
          "شكل ملتوي ينقض افتراض الجرس، والمئويات تصف الذيل بلا افتراض.",
          "A skewed shape breaks the bell assumption; percentiles describe the tail assumption-free.",
        ),
      },
    ],
  }),
  lesson({
    slug: "data-visualization-essentials",
    title: p(
      "أساسيات تصور البيانات (Data Visualization): اختيار الرسم (Chart Choice) وmatplotlib ورسوم مضللة (Misleading Charts)",
      "Data visualization essentials: chart choice, matplotlib, and misleading charts",
    ),
    summary: p(
      "الرسم الجيد يجيب سؤالًا واحدًا بصدق: أعمدة للمقارنة، وخط للزمن، وانتشار للعلاقة، ومدرج للتوزيع. نبني رسوم matplotlib بعناوين ومحاور موثقة، ونكشف حيل التضليل: محور مقطوع، ومقياس مزدوج، وفئات منتقاة.",
      "A good chart answers one question honestly: bars for comparison, lines for time, scatter for relationships, histograms for distributions. We build matplotlib charts with documented titles and axes, and expose misleading tricks: truncated axes, dual scales, and cherry-picked categories.",
    ),
    duration: "65 دقيقة",
    source: "https://matplotlib.org/stable/tutorials/index.html",
    prerequisites: [
      p(
        "الدروس السابقة: تجميع وتوزيعات وارتباط.",
        "Previous lessons: grouping, distributions, correlation.",
      ),
      p(
        "تشغيل كود Python ورؤية مخرجاته.",
        "Running Python code and viewing output.",
      ),
    ],
    objectives: [
      p(
        "اختيار نوع الرسم بحسب السؤال ونوع المتغيرات.",
        "Choose chart type by question and variable types.",
      ),
      p(
        "بناء رسم matplotlib بعنوان ومحاور ووحدات ومصدر.",
        "Build a matplotlib chart with title, axes, units, and source.",
      ),
      p(
        "رسم اتجاه زمني وتوزيع وعلاقة انتشار بصدق.",
        "Chart time trend, distribution, and scatter relationship honestly.",
      ),
      p(
        "كشف محور مقطوع ومقياس مضلل وفئات منتقاة.",
        "Detect truncated axes, misleading scales, and cherry-picked categories.",
      ),
      p(
        "كتابة تعليق رسم يلخص الرسالة وحدودها.",
        "Write a chart caption summarising message and limits.",
      ),
    ],
    explanation: [
      p(
        "اختيار الرسم من السؤال: مقارنة فئات بأعمدة مرتبة، واتجاه زمني بخط، وتوزيع بمدرج تكراري أو صندوق، وعلاقة متغيرين بانتشار، وتركيب أجزاء من كل بأعمدة مكدسة أو شريط نسبة — وتجنب الدائري لأكثر من ثلاث شرائح لأن العين تقارن الزوايا بضعف. رسم واحد رسالة واحدة؛ من يكدس خمس رسائل في رسم يخفيها كلها.",
        "Chart choice follows the question: category comparison with sorted bars, time trend with a line, distribution with a histogram or box, two-variable relationship with scatter, part-to-whole with stacked bars or a share bar—and avoid pie beyond three slices because eyes compare angles poorly. One chart, one message; whoever stacks five messages in one chart hides them all.",
      ),
      p(
        "الرسم الصادق موثق: عنوان يلخص الرسالة لا اسم المتغير فقط، ومحاور بوحدات، وفترة ومصدر وتعريف مقياس في تعليق، وبداية محور صفرية للأعمدة لأن طول العمود هو الرسالة. وmatplotlib يمنح تحكمًا كاملًا: fig وax وعناوين وتسميات وحفظ PNG بجودة عرض، وبأسلوب ثابت عبر تقاريرك يتعرف القارئ رسومك فورًا.",
        "An honest chart is documented: a title summarising the message not just naming the variable, axes with units, period, source, and metric definition in a caption, and a zero axis start for bars because bar length is the message. matplotlib gives full control: fig and ax, titles, labels, saving presentation-quality PNG, and a consistent style across your reports that readers recognise instantly.",
      ),
      p(
        "حيل التضليل معروفة: محور أعمدة يبدأ من 90 فيضخم فرقًا صغيرًا، ومقياس مزدوج يصنع تزامنًا وهميًا، وفترة منتقاة تخفي سياقًا، وألوان تصرخ بلا معنى، وثلاثي أبعاد يشوه النسب. كشفها سؤالان: أين يبدأ المحور؟ وما الفترة والفئات المحذوفة؟ ومن يرسم بصدق يجيب عنهما في تعليق رسمه قبل أن يُسأل.",
        "Misleading tricks are known: a bar axis starting at 90 magnifying a small difference, dual scales manufacturing fake synchrony, a cherry-picked period hiding context, screaming colours without meaning, and 3D distorting proportions. Exposing them takes two questions: where does the axis start? What period and categories are omitted? Whoever charts honestly answers both in the caption before being asked.",
      ),
    ],
    sections: [
      {
        title: p("رسم أعمدة صادق موثق", "An honest, documented bar chart"),
        paragraphs: [
          p(
            "إيراد المدن أعمدة مرتبة تنازليًا من صفر، بعنوان رسالة وعناوين محاور بوحدة وتعليق مصدر وفترة. الترتيب يجعل المقارنة فورية، والصفر يجعل الأطوال صادقة النسب.",
            "City revenue as descending bars from zero, with a message title, axis labels with units, and a source-and-period caption. Sorting makes comparison instant; zero makes lengths honestly proportional.",
          ),
          p(
            "احفظ الرسم PNG بدقة عرض واسم يصف محتواه وتاريخه، فيصلح للتقرير والعرض دون إعادة توليد غامضة.",
            "Save the chart as presentation-resolution PNG with a name describing content and date, fit for report and slides without mysterious regeneration.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd

revenue = pd.Series({"Riyadh": 480.0, "Cairo": 540.0, "Dubai": 300.0})
revenue = revenue.sort_values(ascending=False)
fig, ax = plt.subplots(figsize=(6, 4))
ax.bar(revenue.index, revenue.values)
ax.set_title("Cairo leads paid revenue, Nov 2026")
ax.set_ylabel("Revenue (thousand EGP)")
ax.set_ylim(0, revenue.max() * 1.15)
fig.tight_layout()
fig.savefig("city_revenue_2026-11.png", dpi=150)
print(revenue.index.tolist(), revenue.values.tolist())`,
          explanation: p(
            "أعمدة مرتبة من صفر بعنوان رسالة ووحدة وحفظ موثق الاسم.",
            "Sorted bars from zero with a message title, unit, and documented filename.",
          ),
          expectedOutput: "['Cairo', 'Riyadh', 'Dubai'] [540.0, 480.0, 300.0]",
        },
        table: {
          title: p(
            "قرار: أي رسم لأي سؤال؟",
            "Decision: which chart for which question?",
          ),
          headers: [
            p("السؤال", "Question"),
            p("الرسم", "Chart"),
            p("تنبيه صدق", "Honesty note"),
          ],
          rows: [
            [
              p("مقارنة فئات", "Comparing categories"),
              p("أعمدة مرتبة", "Sorted bars"),
              p("محور من صفر", "Axis from zero"),
            ],
            [
              p("اتجاه عبر زمن", "Trend over time"),
              p("خط", "Line"),
              p("فترة كاملة لا منتقاة", "Full period, not cherry-picked"),
            ],
            [
              p("توزيع متغير", "Variable distribution"),
              p("مدرج أو صندوق", "Histogram or box"),
              p("عرض حاويات معلن", "Declared bin width"),
            ],
            [
              p("علاقة متغيرين", "Two-variable relationship"),
              p("انتشار", "Scatter"),
              p("نقاط لا خط وهمي", "Points, no fake line"),
            ],
          ],
        },
        callout: {
          kind: "warning",
          title: p("تحذير: محور أعمدة مقطوع", "Warning: a truncated bar axis"),
          body: p(
            "بدء الأعمدة من 90 يجعل فرق 5% يبدو مضاعفة؛ طول العمود رسالة يجب أن تبدأ من صفر.",
            "Starting bars at 90 makes a 5% difference look like doubling; bar length is a message that must start at zero.",
          ),
        },
      },
      {
        title: p(
          "اتجاه زمني وانتشار بلا وهم",
          "Time trend and scatter without illusion",
        ),
        paragraphs: [
          p(
            "خط الإيراد الشهري بفترة كاملة ونقاط معلّمة عند القيم الفعلية، دون تنعيم يخترع منحنى بين الشهور. وإن قارنت سلسلتين بوحدتين مختلفتين فلوحتان منفصلتان أصدق من مقياس مزدوج يصنع تزامنًا بصريًا.",
            "A monthly revenue line over the full period with markers at actual values, no smoothing inventing a curve between months. Comparing two series in different units, separate panels are honester than a dual scale manufacturing visual synchrony.",
          ),
          p(
            "انتشار الخصم مقابل قيمة الطلب بنقاط شفافة قليلًا عند التزاحم، وخط اتجاه إن رسمته فمعادلته وحدوده في التعليق، ولا تمدّه خارج نطاق البيانات تنبؤًا صامتًا.",
            "Discount vs order-value scatter with slightly transparent points where crowded; if you draw a trend line, its equation and limits go in the caption, and never extend it beyond the data range as silent prediction.",
          ),
        ],
        code: {
          language: "python",
          snippet: `import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd

monthly = pd.Series([420, 450, 430, 483, 510],
                    index=["2026-07", "2026-08", "2026-09", "2026-10", "2026-11"])
fig, ax = plt.subplots(figsize=(6, 4))
ax.plot(monthly.index, monthly.values, marker="o")
ax.set_title("Paid revenue trend, Jul-Nov 2026")
ax.set_ylabel("Revenue (thousand EGP)")
fig.tight_layout()
fig.savefig("revenue_trend.png", dpi=150)
print("growth Jul->Nov %", round(100 * (monthly.iloc[-1] / monthly.iloc[0] - 1), 1))`,
          explanation: p(
            "خط بفترة كاملة ونقاط فعلية ونمو محسوب لا مرسوم وهمًا.",
            "A full-period line with actual points and computed, not illusorily drawn, growth.",
          ),
          expectedOutput: "growth Jul->Nov % 21.4",
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: عنوان رسالة لا اسم متغير",
            "Tip: a message title, not a variable name",
          ),
          body: p(
            "«القاهرة تتصدر إيراد نوفمبر» عنوان يعلّم، و«الإيراد حسب المدينة» عنوان يسمّي فقط؛ الأول يخدم القرار.",
            "'Cairo leads November revenue' teaches; 'Revenue by city' merely names. The first serves the decision.",
          ),
        },
      },
      {
        title: p("رسم مضلل بيدك: محور مقصوص يضخّم فرقًا تافهًا", "A misleading chart by hand: a truncated axis inflating a trivial difference"),
        paragraphs: [
          p("قيمتان 98 و100 فرقهما اثنان بالمئة، لكن محورًا يبدأ من 97 يجعل عمود الثاني ضعف الأول بصريًا. في الكود حساب بسيط يظهر نسبة الارتفاع المرئي مقابل الفرق الحقيقي. لهذا أعمدة المقارنة تبدأ من الصفر دائمًا، بينما رسوم خطية لاتجاه زمني قد تقص بحذر مع إعلان واضح لأن العين تقرأ الميل لا الطول. واسأل عن كل رسم تراه: أين يبدأ المحور؟ وهل المساحات متناسبة مع القيم؟ وهل الفترة الزمنية منتقاة لتجميل قصة؟", "Two values 98 and 100 differ by two percent, but an axis starting at 97 makes the second bar visually double the first. The code's simple calculation shows visible height ratio versus real difference. That is why comparison bars always start at zero, while line charts for time trend may truncate carefully with clear announcement because the eye reads slope, not length. Ask of every chart you see: where does the axis start? Are areas proportional to values? Is the time period cherry-picked to beautify a story?"),
          p("واختيار الرسم بسؤالك: مقارنة فئات بأعمدة مرتبة، واتجاه زمني بخط، وتوزيع بمدرج تكراري أو صندوق، وعلاقة متغيرين بمبعثر، وجزء من كل بأعمدة مكدسة أو حصص مكتوبة لا فطيرة بقطع كثيرة تتشابه زواياها. وعنوان الرسم نتيجة لا وصف: «إيراد الرياض ضعف جدة» خير من «الإيراد حسب المدينة»، مع مصدر وفترة ووحدة في تذييل. رسم بلا عنوان نتيجة يترك القارئ يخمّن قصتك، ورسم بعنوان كاذب أسوأ من لا رسم.", "Chart choice by your question: category comparison with sorted bars, time trend with a line, distribution with histogram or box, two-variable relation with scatter, part-of-whole with stacked bars or written shares, not a pie with many similar-angled slices. A chart title is a conclusion, not a description: 'Riyadh revenue doubles Jeddah' beats 'revenue by city', with source, period, and unit in a footnote. A chart without a conclusion title leaves the reader guessing your story, and a chart with a false title is worse than no chart."),
        ],
        code: {
          language: "python",
          snippet: "a, b = 98, 100\nprint(\"real difference:\", f\"{(b-a)/a:.1%}\")\n# bars drawn from axis starting at 97: visible heights 1 and 3\nprint(\"visible height ratio from 97:\", (b-97)/(a-97), \"x\")\n# bars from zero: honest ratio\nprint(\"visible height ratio from 0:\", round(b/a, 3), \"x\")",
          explanation: p("محور يبدأ من 97 يضخّم فرق اثنين بالمئة إلى ثلاثة أضعاف بصريًا، بينما البدء من الصفر يعرض النسبة الحقيقية.", "An axis starting at 97 inflates a two-percent difference to threefold visually, while starting at zero shows the true ratio."),
          expectedOutput: "real difference: 2.0%\nvisible height ratio from 97: 3.0 x\nvisible height ratio from 0: 1.02 x",
        },
        callout: {
          kind: "warning",
          title: p("تحذير: أين يبدأ المحور؟", "Warning: where does the axis start?"),
          body: p("أعمدة المقارنة تبدأ من الصفر دائمًا؛ محور مقصوص في أعمدة تضليل بصري مهما صحّت الأرقام.", "Comparison bars always start at zero; a truncated axis in bars is visual deception however correct the numbers."),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p("خطأ: دائري لشرائح كثيرة", "Mistake: pie for many slices"),
        body: p(
          "العين تقارن الأطوال أدق من الزوايا؛ أعمدة مرتبة لفئات كثيرة ودائري لثلاث كحد أقصى.",
          "Eyes compare lengths more precisely than angles; sorted bars for many categories, pie for at most three.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: فترة منتقاة تخفي السياق",
          "Mistake: a cherry-picked period hiding context",
        ),
        body: p(
          "بدء الخط من قاع الانخفاض يصنع نموًا وهميًا؛ اعرض فترة كاملة أو علّل الاختيار.",
          "Starting the line at a trough manufactures fake growth; show the full period or justify the choice.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: مقياس مزدوج يصنع تزامنًا",
          "Mistake: dual scale manufacturing synchrony",
        ),
        body: p(
          "ضبط محورين يجعل أي سلسلتين تبدوان متزامنتين؛ لوحتان منفصلتان أو تطبيع معلن.",
          "Tuning two axes makes any two series look synchronised; separate panels or declared normalisation.",
        ),
      },
    ],
    exercises: [
      {
        title: p(
          "تمرين: رسم توزيع صادق",
          "Exercise: an honest distribution chart",
        ),
        prompt: p(
          "ارسم مدرجًا تكراريًا لإيراد طلبات بعنوان رسالة ووحدة وعرض حاويات معلن في التعليق.",
          "Draw a histogram of order revenue with a message title, unit, and declared bin width in the caption.",
        ),
        requirements: [
          p(
            "عنوان يلخص الشكل لا يسمي المتغير فقط.",
            "A title summarising shape, not merely naming the variable.",
          ),
          p("حفظ PNG باسم موثق.", "Save PNG with a documented name."),
        ],
        hint: p(
          "ax.hist مع bins صريح وتسميات محاور.",
          "ax.hist with explicit bins and axis labels.",
        ),
        solution: {
          language: "python",
          code: `import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd

revenue = pd.Series([80, 90, 95, 100, 105, 110, 120, 130, 150, 900], dtype=float)
fig, ax = plt.subplots(figsize=(6, 4))
ax.hist(revenue, bins=[0, 100, 150, 200, 1000])
ax.set_title("Most orders under 150 EGP, one wholesale outlier")
ax.set_xlabel("Order revenue (EGP)")
ax.set_ylabel("Orders")
fig.tight_layout()
fig.savefig("order_revenue_hist.png", dpi=150)
print("median", revenue.median(), "max", revenue.max())`,
          explanation: p(
            "حاويات معلنة وعنوان شكل يجعلان الذيل مرئيًا بصدق.",
            "Declared bins and a shape title make the tail honestly visible.",
          ),
        },
      },
      {
        title: p(
          "تمرين: اكشف رسمًا مضللًا",
          "Exercise: expose a misleading chart",
        ),
        prompt: p(
          "رسم أعمدة مبيعات من 95 إلى 100 بمحور يبدأ 90 يبدو نموًا مضاعفًا. اشرح الخدعة والإصلاح رقميًا.",
          "A sales bar chart from 95 to 100 with axis starting at 90 looks like doubling growth. Explain the trick and fix numerically.",
        ),
        requirements: [
          p("حساب النمو الحقيقي والظاهري.", "Compute real vs apparent growth."),
          p("إصلاح المحور من صفر.", "Fix the axis from zero."),
        ],
        hint: p(
          "الأطوال الظاهرة 5 مقابل 10 فوق قاعدة 90.",
          "Apparent lengths 5 vs 10 above a 90 base.",
        ),
        solution: {
          language: "python",
          code: `real = 100 / 95 - 1
apparent = (100 - 90) / (95 - 90) - 1
print("real %", round(real * 100, 1), "apparent %", round(apparent * 100, 1))
print("Fix: bar axis starts at 0; lengths then match values.")`,
          explanation: p(
            "نمو حقيقي 5.3% يبدو 100% بمحور مقطوع؛ الصفر يعيد الصدق.",
            "Real 5.3% growth looks like 100% with a truncated axis; zero restores honesty.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "رسم واحد رسالة واحدة يختارها السؤال.",
        "One chart, one message, chosen by the question.",
      ),
      p(
        "أعمدة مرتبة من صفر وخط بفترة كاملة.",
        "Sorted bars from zero; lines over the full period.",
      ),
      p(
        "عنوان رسالة ومحاور بوحدات وتعليق مصدر وفترة.",
        "Message title, axes with units, source-and-period caption.",
      ),
      p(
        "محور مقطوع ومقياس مزدوج وفترة منتقاة حيل تضليل.",
        "Truncated axis, dual scale, cherry-picked period are misleading tricks.",
      ),
      p(
        "أسلوب ثابت وحفظ موثق الاسم لكل رسم.",
        "A consistent style and documented filename for every chart.",
      ),
    ],
    glossary: [
      [
        "Histogram",
        "مدرج تكراري يعرض توزيع متغير عددي بحاويات.",
        "A chart showing a numeric variable's distribution in bins.",
      ],
      [
        "Truncated axis",
        "محور مقطوع لا يبدأ من صفر فيضخم الفروق بصريًا.",
        "An axis not starting at zero, visually magnifying differences.",
      ],
      [
        "Scatter plot",
        "رسم انتشار نقاط لعلاقة متغيرين عدديين.",
        "A points chart for two numeric variables' relationship.",
      ],
      [
        "Caption",
        "تعليق رسم يوثق المصدر والفترة والتعريف والحدود.",
        "Chart text documenting source, period, definition, limits.",
      ],
      [
        "Dual axis",
        "مقياس مزدوج بمحورين قد يصنع تزامنًا وهميًا.",
        "Two axes that can manufacture fake synchrony.",
      ],
    ],
    code: `# Sanad Academy — Data Analysis demo: honest sorted bars
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd

revenue = pd.Series({"Cairo": 540.0, "Riyadh": 480.0, "Dubai": 300.0})
fig, ax = plt.subplots()
ax.bar(revenue.index, revenue.values)
ax.set_title("Cairo leads paid revenue, Nov 2026")
ax.set_ylabel("Revenue (thousand EGP)")
fig.savefig("city_revenue.png", dpi=150)
print(revenue.idxmax(), revenue.max())`,
    quiz: [
      {
        question: p(
          "مقارنة إيراد 12 مدينة لمدير. الرسم الأنسب؟",
          "Comparing revenue of 12 cities for a manager. Best chart?",
        ),
        options: [
          p("دائري باثنتي عشرة شريحة", "Pie with twelve slices"),
          p("أعمدة مرتبة تنازليًا من صفر", "Descending sorted bars from zero"),
          p("خط متصل بين المدن", "A connected line between cities"),
          p("انتشار بلا محاور", "Scatter with no axes"),
        ],
        answer: 1,
        explanation: p(
          "الأطوال المرتبة تقارن فئات كثيرة بدقة فورية لا الزوايا.",
          "Sorted lengths compare many categories with instant precision, unlike angles.",
        ),
      },
      {
        question: p(
          "أعمدة 95 و100 تبدو الثانية ضعف الأولى. أول فحص؟",
          "Bars 95 and 100, the second looks double the first. First check?",
        ),
        options: [
          p("ألوان الأعمدة", "Bar colours"),
          p("اسم الملف", "File name"),
          p(
            "بداية المحور: مقطوع عند 90 غالبًا",
            "Axis start: likely truncated at 90",
          ),
          p("عدد الصفوف", "Row count"),
        ],
        answer: 2,
        explanation: p(
          "طول العمود فوق قاعدة مقطوعة يضخم فرقًا صغيرًا بصريًا.",
          "Bar length above a truncated base visually magnifies a small difference.",
        ),
      },
      {
        question: p(
          "سلسلتا إعلان ومبيعات بمقياس مزدوج تبدوان متطابقتين. الحذر؟",
          "Ad and sales series on a dual scale look identical. Caution?",
        ),
        options: [
          p("التطابق يثبت السببية", "Identity proves causation"),
          p("احذف سلسلة فورًا", "Delete a series immediately"),
          p("زد الألوان", "Add more colours"),
          p(
            "ضبط المحورين قد يصنع التزامن؛ لوحتان أو تطبيع معلن واختبار سببي",
            "Axis tuning may manufacture synchrony; separate panels or declared normalisation plus causal testing",
          ),
        ],
        answer: 3,
        explanation: p(
          "المقياس المزدوج أداة إيحاء بصرية ما لم يُضبط ويُعلن بصرامة.",
          "Dual scale is a visual suggestion device unless strictly controlled and declared.",
        ),
      },
      {
        question: p(
          "عنوان رسم يخدم القرار أكثر؟",
          "Which chart title serves the decision more?",
        ),
        options: [
          p(
            "«القاهرة تتصدر إيراد نوفمبر بفارق 12%» مع مصدر وفترة",
            "'Cairo leads November revenue by 12%' with source and period",
          ),
          p("«رسم 1»", "'Chart 1'"),
          p("«بيانات»", "'Data'"),
          p("«الإيراد» فقط", "'Revenue' only"),
        ],
        answer: 0,
        explanation: p(
          "عنوان الرسالة يعلّم القارئ الاستنتاج وحدوده قبل تفاصيل المحاور.",
          "A message title teaches the conclusion and its bounds before axis details.",
        ),
      },
    ],
  }),
];
