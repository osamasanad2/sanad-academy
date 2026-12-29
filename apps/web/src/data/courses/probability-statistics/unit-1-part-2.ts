import type { CourseLesson } from "@/data/course-types";

export const probabilityUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "describing-data-tables-charts",
    titleAr:
      "وصف البيانات: أنواع وجداول تكرار ورسوم (Describing Data: Types, Frequency Tables and Charts) بلا خداع بصري",
    titleEn:
      "Describing data: types, frequency tables, and charts without visual deception",
    summaryAr:
      "أنواع البيانات الأربعة، جداول التكرار والتكرار النسبي والتراكمي، المدرج التكراري وشكل التوزيع، اختيار الرسم المناسب، وكشف محاور مضللة وعينات منحازة.",
    summaryEn:
      "The four data types, frequency, relative, and cumulative tables, histograms and distribution shape, choosing the right chart, and spotting misleading axes and biased samples.",
    duration: "85 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: الاستقلال وقاعدة بايز وشجرة الاحتمال (Independence, Bayes' Rule and Probability Trees): تحديث الاعتقاد بالدليل.",
    ],
    prerequisitesEn: [
      "Previous lesson: Independence, Bayes' rule, and probability trees: updating belief with evidence.",
    ],
    objectivesAr: [
      "تصنيف متغير: اسمي وترتيبي وفتري ونسبي، نوعي وكمي متقطع ومتصل.",
      "بناء جدول تكرار ونسبي وتراكمي من بيانات خام.",
      "قراءة مدرج تكراري: مركز وانتشار وشكل وقيم شاذة.",
      "اختيار رسم: أعمدة ودائري ومدرج وصندوقي ومبعثر بمعايير.",
      "كشف خداع المحاور والانتقاء والعناوين.",
    ],
    objectivesEn: [
      "Classify variables: nominal, ordinal, interval, ratio; qualitative, discrete, continuous.",
      "Build frequency, relative, and cumulative tables from raw data.",
      "Read a histogram: center, spread, shape, and outliers.",
      "Choose charts: bar, pie, histogram, boxplot, scatter by criteria.",
      "Spot axis deception, cherry-picking, and loaded titles.",
    ],
    explanationAr: [
      "المتغير (Variable) خاصية تُقاس لكل فرد. نوعي (Qualitative) فئات: اسمي (Nominal) بلا ترتيب كاللون، وترتيبي (Ordinal) بترتيب كتقدير ممتاز/جيد. كمي (Quantitative) أعداد: متقطع (Discrete) عدّ كعدد الأطفال، ومتصل (Continuous) قياس كالطول والزمن. النوع يقرر الملخص والرسم المشروع: متوسط اللون هراء، ومتوسط التقدير الترتيبي مشبوه.",
      "جدول التكرار (Frequency Table) يعدّ كل قيمة أو فئة، والنسبي يقسم على المجموع، والتراكمي يجمع حتى قيمة. من جدول واحد تجيب: الأكثر شيوعًا؟ نسبة دون حد؟ الوسيط أين يقع؟ البيانات الخام بلا تنظيم ضجيج؛ الجدول أول فهم.",
      "المدرج التكراري (Histogram) أعمدة متلاصقة لفئات عددية متصلة، يريك شكل التوزيع (Distribution Shape): متماثل كجرس، ملتوي يمينًا كالدخول (ذيل طويل نحو الكبير)، ملتوي يسارًا كدرجات اختبار سهل، ثنائي القمة كخليط مجموعتين. الشكل يقرر أي مقاييس مركز وانتشار تصلح لاحقًا.",
      "رسم الأعمدة (Bar Chart) لفئات منفصلة، والدائري (Pie) لنسب كلٍّ واحد بحذر، والمبعثر (Scatter) لعلاقة متغيرين. الخداع البصري: محور لا يبدأ صفرًا يضخم فروقًا، وفئات منتقاة، ومساحة بدل طول. اقرأ المحاور قبل الأعمدة دائمًا.",
    ],
    explanationEn: [
      "A variable is a property measured per individual. Qualitative means categories: nominal without order (color), ordinal with order (excellent/good). Quantitative means numbers: discrete counts (children), continuous measurements (height, time). Type decides legitimate summaries and charts: mean color is nonsense; mean ordinal grade is suspect.",
      "A frequency table counts each value or class; relative divides by total; cumulative sums up to a value. One table answers: most common? proportion below a cutoff? where is the median? Raw data unorganized is noise; the table is first understanding.",
      "A histogram has touching bars for continuous numeric classes and shows distribution shape: symmetric bell, right-skewed like incomes (long tail toward large), left-skewed like easy-exam scores, bimodal like a mixture of two groups. Shape decides which center and spread measures work later.",
      "Bar charts suit separate categories, pie charts parts of one whole cautiously, scatter plots two-variable relationships. Visual deception: non-zero axis exaggerating gaps, cherry-picked classes, area instead of length. Read axes before bars, always.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "درجات 12 طالبًا: نبني جدول تكرار للفئات (راسب، مقبول، جيد، ممتاز) ونحسب النسب. الجدول يحول قائمة أرقام إلى قصة: أين يتكدس الطلاب؟",
            "شرح سطرًا سطرًا: (1) scores قائمة الدرجات الخام. (2) Counter يعدّ تكرار كل درجة تلقائيًا؛ استيراده من collections. (3) حلقة for تمر على الدرجات مرتبة بـsorted. (4) نطبع الدرجة وتكرارها ونسبتها المئوية من 12. لاحظ أن النسبة تجعل المقارنة مع فصل آخر ممكنة رغم اختلاف الحجم.",
            "أضف درجة 100 ودرجة 5 ولاحظ أثر القيم الشاذة على الشكل، ثم اجمع الفئات في مديات عشرية بيدك: أي مدى الأعلى؟",
          ],
          en: [
            "Scores of 12 students: build a frequency table and proportions. The table turns a number list into a story: where do students pile up?",
            "Line by line: (1) scores is the raw score list. (2) Counter tallies each score automatically, imported from collections. (3) a for loop walks scores sorted. (4) print score, count, and percentage of 12. Proportions enable comparison with another class despite different sizes.",
            "Add a 100 and a 5, watch outliers affect shape, then group into tens by hand: which band is tallest?",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import Counter\nscores = [55, 62, 62, 70, 70, 70, 74, 78, 82, 82, 90, 95]\ncounts = Counter(scores)\nfor score in sorted(counts):\n    print(score, counts[score], f"{counts[score]/len(scores):.1%}")',
          explanation: {
            ar: "جدول تكرار ونسب من درجات خام.",
            en: "Frequency and relative table from raw scores.",
          },
          expectedOutput:
            "55 1 8.3%\n62 2 16.7%\n70 3 25.0%\n74 1 8.3%\n78 1 8.3%\n82 2 16.7%\n90 1 8.3%\n95 1 8.3%",
        },
      },
      {
        title: {
          ar: "شكل التوزيع يقرر الأدوات",
          en: "Distribution shape decides the tools",
        },
        paragraphs: {
          ar: [
            "دخول مدينة: أغلبها متوسط وقلة ضخمة تجر الذيل يمينًا؛ المتوسط أعلى من دخل الأغلبية. أزمنة استجابة خادم ملتوية يمينًا كذلك: متوسط 200ms قد يخفي أن 95% تحت 120ms وقلة عند ثوانٍ. لهذا تقارير الأداء تستخدم مئويات لا متوسطات فقط.",
            "ثنائي القمة إنذار خليط: درجات فصلين مختلفين أو زبائن نوعين. قبل أي ملخص اسأل: هل هذه مجموعة واحدة أصلًا؟ الرسم أولًا، الرقم ثانيًا.",
          ],
          en: [
            "City incomes: most are middling, a huge few drag the tail right; the mean exceeds most people's income. Server response times skew right too: a 200ms mean can hide 95% under 120ms with a few at seconds. Performance reports therefore use percentiles, not means alone.",
            "Bimodality warns of a mixture: two classes' scores or two customer types. Before any summary ask: is this one group at all? Chart first, number second.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'incomes = [3, 3.5, 4, 4, 4.5, 5, 5, 6, 7, 9, 15, 40]\nprint("mean:", round(sum(incomes)/len(incomes), 2))\nprint("median:", sorted(incomes)[len(incomes)//2])\nprint("above mean:", sum(1 for x in incomes if x > sum(incomes)/len(incomes)), "of", len(incomes))',
          explanation: {
            ar: "متوسط مجرور بذيل الدخول مقابل وسيط.",
            en: "Mean dragged by income tail versus median.",
          },
          expectedOutput: "mean: 8.83\nmedian: 5\nabove mean: 3 of 12",
        },
      },
      {
        title: {
          ar: "اختيار الرسم بمعيار السؤال",
          en: "Choosing the chart by the question",
        },
        paragraphs: {
          ar: [
            "مقارنة فئات: أعمدة. توزيع متغير عددي: مدرج أو صندوقي. علاقة متغيرين: مبعثر. تغير عبر زمن: خطي. أجزاء كل: أعمدة مكدسة أو دائري بفئات قليلة. رسم خاطئ النوع يخفي الإجابة حتى لو صحت الأرقام.",
            "عرضان للبيانات نفسها قد يوحيان بعكسين بمحور مقصوص. تقريرك المهني: محور من الصفر للأعمدة، عنوان محايد، مصدر وحجم عينة مذكوران، وفئات لا تُخفى.",
          ],
          en: [
            "Comparing categories: bars. Numeric distribution: histogram or boxplot. Two-variable relation: scatter. Change over time: line. Parts of a whole: stacked bars or pie with few slices. Wrong chart type hides the answer even with correct numbers.",
            "Two displays of the same data can imply opposites via a truncated axis. Your professional report: zero-based bar axis, neutral title, source and sample size stated, no hidden categories.",
          ],
        },
      },
      {
        title: {
          ar: "عينة منحازة تلون كل وصف",
          en: "A biased sample colors every description",
        },
        paragraphs: {
          ar: [
            "استطلاع رضا داخل تطبيقك يمثل مستخدمي التطبيق النشطين لا كل العملاء؛ واستطلاع هاتفي نهاري يفقد العاملين. انحياز الاختيار (Selection Bias) لا يصلحه حجم أكبر: عينة منحازة ضخمة خطأ واثق. الوصف الصادق يبدأ بمن دخل البيانات ومن غاب.",
            "سجل في كل تحليل: مصدر البيانات، فترة الجمع، تعريف المتغير، والمفقودات. هذه الحواشي ليست بيروقراطية؛ هي حدود صدق النتيجة.",
          ],
          en: [
            "A satisfaction survey inside your app represents active app users, not all customers; a daytime phone survey misses workers. Selection bias is not fixed by larger size: a huge biased sample is confident error. Honest description starts with who entered the data and who is missing.",
            "Record in every analysis: data source, collection period, variable definition, and missingness. These footnotes are not bureaucracy; they are the truth limits of the result.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي رسم لهذا السؤال؟",
            en: "Decision: which chart for this question?",
          },
          headers: {
            ar: ["السؤال", "الرسم", "تنبيه"],
            en: ["Question", "Chart", "Caution"],
          },
          rows: [
            {
              cellsAr: ["مقارنة فئات", "أعمدة", "محور من الصفر"],
              cellsEn: ["Comparing categories", "Bars", "Zero-based axis"],
            },
            {
              cellsAr: ["شكل توزيع عددي", "مدرج تكراري", "عرض الفئة يؤثر"],
              cellsEn: [
                "Numeric distribution shape",
                "Histogram",
                "Bin width matters",
              ],
            },
            {
              cellsAr: ["علاقة متغيرين", "مبعثر", "ارتباط لا سببية"],
              cellsEn: [
                "Two-variable relation",
                "Scatter",
                "Association, not causation",
              ],
            },
            {
              cellsAr: ["تغير عبر الزمن", "خطي", "لا تقص المحور بصمت"],
              cellsEn: ["Change over time", "Line", "Do not silently truncate"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط متغير اسمي أو ترتيبي بلا معنى",
          en: "Mistake: meaningless mean of nominal/ordinal",
        },
        body: {
          ar: "متوسط ألوان هراء ومتوسط تقديرات يفترض مسافات متساوية غير موجودة؛ استخدم منوالًا ووسيطًا.",
          en: "Mean color is nonsense; mean grades assume equal gaps that may not exist; use mode and median.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محور أعمدة لا يبدأ صفرًا",
          en: "Mistake: bar axis not starting at zero",
        },
        body: {
          ar: "فرق 2% يبدو ضعفًا بصريًا؛ اقرأ المحور وطالب ببداية صفرية للأعمدة.",
          en: "A 2% gap looks like double; read the axis and demand zero-based bars.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مدرج بفئات عريضة تخفي قمتين",
          en: "Mistake: wide bins hiding two peaks",
        },
        body: {
          ar: "عرض الفئة قرار تحليلي؛ جرّب عرضين وقارن الشكل قبل الاستنتاج.",
          en: "Bin width is an analytic decision; try two widths and compare shape before concluding.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جدول ألوان سيارات",
          en: "Exercise: car colors table",
        },
        prompt: {
          ar: "من قائمة ألوان 20 سيارة ابنِ جدول تكرار ونسبي وحدد المنوال.",
          en: "From colors of 20 cars build frequency and relative table; find the mode.",
        },
        requirements: {
          ar: ["استخدم Counter وmost_common.", "النسب تجمع 100%."],
          en: ["Use Counter and most_common.", "Percentages sum to 100%."],
        },
        hint: {
          ar: "المنوال الأكثر تكرارًا.",
          en: "Mode is the most frequent.",
        },
        solution: {
          language: "python",
          code: 'from collections import Counter\ncars = ["white"]*7 + ["black"]*5 + ["silver"]*4 + ["red"]*2 + ["blue"]*2\ncounts = Counter(cars)\nfor color, n in counts.most_common():\n    print(color, n, f"{n/len(cars):.0%}")\nprint("mode:", counts.most_common(1))',
          explanation: {
            ar: "الأبيض منوال بنسبة 35%.",
            en: "White is the mode at 35%.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فئات أعمار تراكمية",
          en: "Exercise: cumulative age classes",
        },
        prompt: {
          ar: "أعمار 10 أشخاص: ابنِ تكرارًا تراكميًا لمديات عشرية وأجب كم دون الثلاثين؟",
          en: "Ages of 10 people: build cumulative counts by decade; how many under thirty?",
        },
        requirements: {
          ar: ["مديات 20-29 و30-39 و40-49.", "التراكمي يجمع تباعًا."],
          en: ["Bands 20-29, 30-39, 40-49.", "Cumulative adds progressively."],
        },
        hint: {
          ar: "عدّ كل مدى ثم اجمع.",
          en: "Count each band, then accumulate.",
        },
        solution: {
          language: "python",
          code: 'ages = [22, 25, 25, 29, 31, 34, 38, 41, 44, 47]\nbands = [(20, 29), (30, 39), (40, 49)]\ncum = 0\nfor lo, hi in bands:\n    n = sum(1 for a in ages if lo <= a <= hi)\n    cum += n\n    print(f"{lo}-{hi}: {n} cumulative {cum}")',
          explanation: {
            ar: "4 دون الثلاثين من التراكمي الأول.",
            en: "4 under thirty from the first cumulative.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نوع المتغير يقرر الملخص والرسم.",
      "الجدول النسبي يقارن رغم اختلاف الحجم.",
      "الشكل: متماثل أو ملتوي أو ثنائي القمة.",
      "ارسم أولًا ثم لخّص رقميًا.",
      "انحياز العينة لا يصلحه الحجم.",
    ],
    takeawaysEn: [
      "Variable type decides summary and chart.",
      "Relative tables compare despite different sizes.",
      "Shape: symmetric, skewed, or bimodal.",
      "Chart first, then summarize numerically.",
      "Sample bias is not fixed by size.",
    ],
    glossary: [
      {
        term: "Nominal / Ordinal",
        termAr: "اسمي / ترتيبي",
        definition: {
          ar: "فئات بلا ترتيب أو بترتيب بلا مسافات مضمونة.",
          en: "Categories without order, or ordered without guaranteed gaps.",
        },
      },
      {
        term: "Discrete / Continuous",
        termAr: "متقطع / متصل",
        definition: {
          ar: "عدّ صحيح أو قياس على مدى متصل.",
          en: "Whole counts or measurement on a continuum.",
        },
      },
      {
        term: "Histogram",
        termAr: "مدرج تكراري",
        definition: {
          ar: "أعمدة متلاصقة لتوزيع متغير عددي.",
          en: "Touching bars for a numeric distribution.",
        },
      },
      {
        term: "Skewness",
        termAr: "التواء",
        definition: {
          ar: "ذيل طويل يجر الشكل يمينًا أو يسارًا.",
          en: "A long tail dragging shape right or left.",
        },
      },
      {
        term: "Selection bias",
        termAr: "انحياز اختيار",
        definition: {
          ar: "عينة لا تمثل المجتمع بسبب طريقة دخولها.",
          en: "Sample unrepresentative due to how it was gathered.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Describing data demo: frequency table\nfrom collections import Counter\nlatency_ms = [80, 95, 95, 110, 120, 120, 120, 150, 210, 900]\nprint("n =", len(latency_ms))\nfor v in sorted(Counter(latency_ms)):\n    print(v, Counter(latency_ms)[v])\nprint("note the 900 outlier: shape is right-skewed")',
    quiz: [
      {
        questionAr: "متغير «تقدير: ممتاز/جيد/مقبول» نوعه؟",
        questionEn: "Variable 'grade: excellent/good/pass' is?",
        optionsAr: ["ترتيبي نوعي", "نسبي كمي", "اسمي بلا ترتيب", "متصل"],
        optionsEn: [
          "Ordinal qualitative",
          "Ratio quantitative",
          "Nominal unordered",
          "Continuous",
        ],
        answer: 0,
        explanationAr: "فئات لها ترتيب بلا مسافات عددية مضمونة.",
        explanationEn: "Ordered categories without guaranteed numeric gaps.",
      },
      {
        questionAr: "توزيع دخول بذيل طويل نحو الكبير يسمى؟",
        questionEn:
          "Income distribution with long tail toward large values is?",
        optionsAr: ["ملتوي يسارًا", "ملتوي يمينًا", "متماثل", "ثنائي القمة حتمًا"],
        optionsEn: [
          "Left-skewed",
          "Right-skewed",
          "Symmetric",
          "Necessarily bimodal",
        ],
        answer: 1,
        explanationAr: "الذيل جهة القيم الكبيرة يمين الرسم.",
        explanationEn: "Tail sits on the large-value side, chart right.",
      },
      {
        questionAr: "سؤال علاقة ساعات مذاكرة بدرجة. الرسم الأنسب؟",
        questionEn: "Relationship of study hours to score. Best chart?",
        optionsAr: ["دائري", "أعمدة فئات", "مبعثر", "خطي زمني"],
        optionsEn: ["Pie", "Category bars", "Scatter plot", "Time line"],
        answer: 2,
        explanationAr: "متغيران عدديتان لكل طالب: نقطة في مبعثر.",
        explanationEn: "Two numeric variables per student: a scatter point.",
      },
      {
        questionAr:
          "رسم أعمدة يبدأ محوره من 90 وفروق صغيرة تبدو ضخمة. المشكلة؟",
        questionEn:
          "Bar chart axis starts at 90, small gaps look huge. Problem?",
        optionsAr: [
          "بيانات خاطئة حتمًا",
          "فئات كثيرة",
          "لا مشكلة",
          "خداع بصري بقص المحور",
        ],
        optionsEn: [
          "Data necessarily wrong",
          "Too many categories",
          "No problem",
          "Visual deception by axis truncation",
        ],
        answer: 3,
        explanationAr: "الأعمدة تقارن بالطول من الصفر؛ القص يضخم.",
        explanationEn: "Bars compare length from zero; truncation exaggerates.",
      },
    ],
  },
  {
    slug: "measures-of-center",
    titleAr:
      "مقاييس المركز (Measures of Center): متوسط ووسيط ومنوال ومتوسط موزون ومتى يكذب كلٌّ منها",
    titleEn:
      "Measures of center: mean, median, mode, weighted mean, and when each one misleads",
    summaryAr:
      "حساب المتوسط والوسيط والمنوال، أثر القيم الشاذة والالتواء في اختيار المركز، المتوسط الموزون للمعدلات التراكمية، ومئويات وربيعات تمهيدًا للانتشار.",
    summaryEn:
      "Computing mean, median, and mode, the effect of outliers and skewness on choosing a center, weighted mean for GPAs, and percentiles and quartiles preparing for spread.",
    duration: "85 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: وصف البيانات: أنواع وجداول تكرار ورسوم (Describing Data: Types, Frequency Tables and Charts) بلا خداع بصري.",
    ],
    prerequisitesEn: [
      "Previous lesson: Describing data: types, frequency tables, and charts without visual deception.",
    ],
    objectivesAr: [
      "حساب متوسط ووسيط ومنوال لبيانات صغيرة وكبيرة.",
      "التنبؤ بعلاقة المتوسط والوسيط من اتجاه الالتواء.",
      "اختيار مركز مناسب لشكل التوزيع وغرض التقرير.",
      "حساب متوسط موزون بأوزان ساعات أو أحجام.",
      "تعريف المئوي والربيعي وتفسيرهما.",
    ],
    objectivesEn: [
      "Compute mean, median, and mode for small and large data.",
      "Predict mean-median relation from skew direction.",
      "Choose a center fit for shape and reporting purpose.",
      "Compute weighted mean with credit-hour or size weights.",
      "Define and interpret percentiles and quartiles.",
    ],
    explanationAr: [
      "المتوسط (Mean) مجموع القيم ÷ عددها، نقطة توازن البيانات ويدخل في كل النظرية اللاحقة، لكنه حساس للشاذ (Outlier: قيمة بعيدة جدًا). الوسيط (Median) القيمة الوسطى بعد الترتيب، مقاوم للشاذ. المنوال (Mode) الأكثر تكرارًا، وحيد الصلاحية للفئات الاسمية.",
      "الالتواء يمينًا يجر المتوسط فوق الوسيط، ويسارًا تحته، والمتماثل يجعلهما متقاربين. دخل حي فيه ملياردير: متوسط ضخم ووسيط متواضع؛ تقرير صادق يعرض الوسيط وربما المتوسط معًا مع الشكل. اختيار المركز قرار تحريري بأخلاقيات.",
      "المتوسط الموزون (Weighted Mean) يزن كل قيمة بوزنها: معدل تراكمي بدرجات وساعات معتمدة، أو متوسط أسعار بكميات. متوسط المتوسطات بلا أوزان خطأ عندما تختلف أحجام المجموعات: فصلان 10 و40 طالبًا لا يتساويان في المتوسط العام.",
      "المئوي (Percentile) قيمة يقع دونها نسبة معينة: مئوي 90 لزمن الاستجابة يعني 90% أسرع منه. الربيعيات (Quartiles) تقسم البيانات أرباعًا: Q1 مئوي 25 والوسيط Q2 وQ3 مئوي 75، وهي أساس المدى الربيعي والصندوقي في الدرس التالي.",
    ],
    explanationEn: [
      "Mean is sum divided by count, the data's balance point and entry to all later theory, but sensitive to outliers (far-off values). Median is the middle value after sorting, resistant to outliers. Mode is most frequent, the only center valid for nominal categories.",
      "Right skew drags mean above median, left skew below, symmetry makes them close. A neighborhood with a billionaire: huge mean, modest median; an honest report shows median and perhaps mean together with shape. Choosing a center is an editorial decision with ethics.",
      "Weighted mean weights each value: GPA by grades and credit hours, or average price by quantities. Averaging averages without weights errs when group sizes differ: classes of 10 and 40 do not count equally in the overall mean.",
      "A percentile is a value below which a given percentage falls: 90th percentile latency means 90% are faster. Quartiles split data into quarters: Q1 is 25th percentile, median Q2, Q3 75th, foundation of IQR and boxplots next lesson.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "رواتب خمسة موظفين بآلاف: 3 و4 و4 و5 و34 (مدير). المتوسط 10 والوسيط 4؛ أيهما يصف «الموظف النموذجي»؟ البرنامج يحسبهما ويريك الفجوة.",
            "شرح سطرًا سطرًا: (1) salaries قائمة الرواتب. (2) mean من مكتبة statistics تحسب المتوسط. (3) median تحسب الوسيط بعد ترتيب داخلي. (4) نطبع الاثنين؛ الفجوة بينهما إنذار التواء وشاذ. جرّب حذف 34: يتقارب المركزان فورًا.",
            "أضف راتب 6 سادسًا وتوقع اتجاه كل مركز قبل التشغيل: المتوسط ينخفض كثيرًا والوسيط يتحرك قليلًا. هذا هو معنى المقاومة عمليًا.",
          ],
          en: [
            "Salaries of five employees in thousands: 3, 4, 4, 5, 34 (manager). Mean 10, median 4; which describes the 'typical employee'? The program computes both and shows the gap.",
            "Line by line: (1) salaries list. (2) mean from the statistics library computes the average. (3) median computes the middle after internal sorting. (4) print both; their gap warns of skew and an outlier. Remove 34: the centers converge at once.",
            "Add a sixth salary of 6 and predict each center's move before running: mean drops a lot, median moves little. That is resistance in practice.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from statistics import mean, median\nsalaries = [3, 4, 4, 5, 34]\nprint("mean:", mean(salaries))\nprint("median:", median(salaries))\nprint("without manager mean:", mean(salaries[:4]))',
          explanation: {
            ar: "متوسط مجرور بشاذ ووسيط مقاوم.",
            en: "Mean dragged by outlier, median resistant.",
          },
          expectedOutput: "mean: 10\nmedian: 4\nwithout manager mean: 4",
        },
      },
      {
        title: {
          ar: "متوسط موزون: معدل تراكمي عادل",
          en: "Weighted mean: a fair GPA",
        },
        paragraphs: {
          ar: [
            "مواد بساعات مختلفة: رياضيات 4 ساعات بتقدير 3.0 وفيزياء 3 بساعات 4.0 ولغة ساعتين بتقدير 3.5. المتوسط البسيط 3.5 والموزون (12+12+7)/9 ≈ 3.44. الوزن يجعل المادة الأكبر أثقل أثرًا كما يجب.",
            "نفس الخطأ في تقارير الشركات: متوسط رضا فروع بأحجام مختلفة بلا وزن بأعداد العملاء يكذب. كل متوسط مجمع اسأل عن أوزانه.",
          ],
          en: [
            "Courses with different credits: math 4 credits at 3.0, physics 3 at 4.0, language 2 at 3.5. Simple mean 3.5; weighted (12+12+7)/9 ≈ 3.44. Weight makes the bigger course matter more, as it should.",
            "Same error in company reports: branch satisfaction averaged without weighting by customer counts lies. For every pooled average ask about its weights.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'grades = [3.0, 4.0, 3.5]\ncredits = [4, 3, 2]\ngpa = sum(g*c for g, c in zip(grades, credits)) / sum(credits)\nprint("simple:", sum(grades)/len(grades))\nprint("weighted GPA:", round(gpa, 2))',
          explanation: {
            ar: "معدل موزون بساعات معتمدة.",
            en: "Credit-weighted GPA.",
          },
          expectedOutput: "simple: 3.5\nweighted GPA: 3.44",
        },
      },
      {
        title: {
          ar: "مئويات الأداء: p95 لا يكذب كالمتوسط",
          en: "Performance percentiles: p95 does not lie like the mean",
        },
        paragraphs: {
          ar: [
            "أزمنة استجابة: أغلبها 100ms وقلة 3 ثوانٍ. متوسط 250ms يبدو مقبولًا بينما مستخدم من عشرين يعاني. p95 يعني 95% من الطلبات أسرع من القيمة؛ عقود مستوى الخدمة تُكتب بالمئويات لهذا السبب.",
            "احسب مئويًا بترتيب البيانات وأخذ موضع النسبة. تعريفات دقيقة تختلف قليلًا بين البرامج؛ وثّق طريقتك عند المقارنة.",
          ],
          en: [
            "Response times: most 100ms, a few 3 seconds. A 250ms mean looks fine while one user in twenty suffers. p95 means 95% of requests are faster than the value; service-level agreements are written in percentiles for this reason.",
            "Compute a percentile by sorting and taking the percentage position. Exact definitions vary slightly across software; document your method when comparing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'times = [90, 95, 100, 100, 105, 110, 115, 120, 130, 3000]\ntimes.sort()\nprint("mean:", sum(times)/len(times))\nprint("median:", times[len(times)//2])\nprint("p90 approx:", times[int(0.9*len(times))-1])',
          explanation: {
            ar: "متوسط ووسيط ومئوي لأزمنة ملتوية.",
            en: "Mean, median, percentile for skewed times.",
          },
          expectedOutput: "mean: 396.5\nmedian: 110\np90 approx: 130",
        },
      },
      {
        title: {
          ar: "منوال وثنائية القمة",
          en: "Mode and bimodality",
        },
        paragraphs: {
          ar: [
            "مقاسات أحذية مبيعة: منوالان 42 و44 قد يعنيان جمهورين. المنوال في البيانات المتصلة يحتاج تجميع فئات ويتأثر بعرضها، فهو أضعف المراكز عدديًا وأقواها فئويًا. لا منوال أو مناويل متعددة معلومة بحد ذاتها عن الشكل.",
            "عند ثنائية قمة، مركز واحد يخدع أيًا كان؛ افصل المجموعتين ولخّص كلًا.",
          ],
          en: [
            "Shoe sizes sold: modes 42 and 44 may mean two audiences. Mode for continuous data needs binning and depends on bin width: weakest numeric center, strongest categorical. No mode or many modes is itself shape information.",
            "Under bimodality any single center deceives; separate the groups and summarize each.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي مركز لهذا التوزيع؟",
            en: "Decision: which center for this distribution?",
          },
          headers: {
            ar: ["الحالة", "المركز", "لماذا"],
            en: ["Situation", "Center", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "متماثل بلا شاذ",
                "متوسط (ووسيط قريب)",
                "يستخدم كل البيانات",
              ],
              cellsEn: [
                "Symmetric, no outliers",
                "Mean (median close)",
                "Uses all data",
              ],
            },
            {
              cellsAr: ["ملتوي أو شاذ", "وسيط", "مقاوم للذيل"],
              cellsEn: ["Skewed or outliers", "Median", "Resists the tail"],
            },
            {
              cellsAr: ["فئات اسمية", "منوال", "لا ترتيب ولا حساب"],
              cellsEn: [
                "Nominal categories",
                "Mode",
                "No order, no arithmetic",
              ],
            },
            {
              cellsAr: ["مجموعات بأحجام مختلفة", "متوسط موزون", "أوزان عادلة"],
              cellsEn: [
                "Groups of different sizes",
                "Weighted mean",
                "Fair weights",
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
          ar: "خطأ: متوسط دخل بلا وسيط في توزيع ملتوي",
          en: "Mistake: mean income without median under skew",
        },
        body: {
          ar: "يضخم مستوى المعيشة النموذجي؛ اعرض الوسيط والشكل معًا.",
          en: "Inflates typical living standards; show median and shape together.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط المتوسطات بلا أوزان",
          en: "Mistake: averaging averages unweighted",
        },
        body: {
          ar: "مجموعات مختلفة الحجم لا تتساوى؛ زن بالأحجام دائمًا.",
          en: "Different-sized groups are not equal; always weight by size.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وسيط بلا ترتيب أولًا",
          en: "Mistake: median without sorting first",
        },
        body: {
          ar: "الوسطى في القائمة الخام ليست الوسيط؛ رتّب ثم خذ الوسط.",
          en: "Middle of the raw list is not the median; sort, then take middle.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مراكز درجات فصل",
          en: "Exercise: centers of class scores",
        },
        prompt: {
          ar: "احسب متوسط ووسيط ومنوال درجات [60,70,70,80,90,90,90,100] وفسّر الالتواء.",
          en: "Compute mean, median, mode of [60,70,70,80,90,90,90,100] and interpret skew.",
        },
        requirements: {
          ar: ["استخدم statistics.", "قارن المتوسط بالوسيط."],
          en: ["Use statistics.", "Compare mean with median."],
        },
        hint: {
          ar: "الذيل يسارًا نحو الدرجات الصغيرة.",
          en: "Tail points left toward small scores.",
        },
        solution: {
          language: "python",
          code: "from statistics import mean, median, mode\nscores = [60, 70, 70, 80, 90, 90, 90, 100]\nprint(mean(scores), median(scores), mode(scores))",
          explanation: {
            ar: "متوسط 81.25 ووسيط 85 ومنوال 90: التواء يساري خفيف.",
            en: "Mean 81.25, median 85, mode 90: mild left skew.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: متوسط سعر موزون",
          en: "Exercise: weighted average price",
        },
        prompt: {
          ar: "اشتريت 10 أسهم بسعر 50 و30 سهمًا بسعر 70. متوسط تكلفة السهم؟ وقارنه بالبسيط.",
          en: "You bought 10 shares at 50 and 30 at 70. Average cost per share? Compare with simple mean.",
        },
        requirements: {
          ar: ["الوزن عدد الأسهم.", "اطبع الفرق."],
          en: ["Weight is share count.", "Print the difference."],
        },
        hint: {
          ar: "المجموع المدفوع ÷ مجموع الأسهم.",
          en: "Total paid / total shares.",
        },
        solution: {
          language: "python",
          code: 'cost = (10*50 + 30*70) / 40\nprint("weighted:", cost)\nprint("simple:", (50+70)/2)',
          explanation: {
            ar: "الموزون 65 لا 60 لأن الشراء الأكبر أغلى.",
            en: "Weighted 65 not 60 because the larger buy was pricier.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المتوسط توازن حساس والوسيط مقاوم.",
      "الالتواء يمينًا: متوسط فوق وسيط.",
      "المنوال وحده للفئات الاسمية.",
      "المجمع يُوزن بالأحجام.",
      "المئويات تصف الذيل بصدق.",
    ],
    takeawaysEn: [
      "Mean is sensitive balance; median resists.",
      "Right skew: mean above median.",
      "Mode alone fits nominal categories.",
      "Pooled averages weight by size.",
      "Percentiles describe tails honestly.",
    ],
    glossary: [
      {
        term: "Mean",
        termAr: "متوسط",
        definition: {
          ar: "مجموع القيم مقسومًا على عددها.",
          en: "Sum of values divided by count.",
        },
      },
      {
        term: "Median",
        termAr: "وسيط",
        definition: {
          ar: "القيمة الوسطى بعد الترتيب.",
          en: "Middle value after sorting.",
        },
      },
      {
        term: "Mode",
        termAr: "منوال",
        definition: {
          ar: "القيمة أو الفئة الأكثر تكرارًا.",
          en: "Most frequent value or category.",
        },
      },
      {
        term: "Outlier",
        termAr: "قيمة شاذة",
        definition: {
          ar: "قيمة بعيدة جدًا عن بقية البيانات.",
          en: "A value far from the rest of the data.",
        },
      },
      {
        term: "Percentile",
        termAr: "مئوي",
        definition: {
          ar: "قيمة يقع دونها نسبة محددة من البيانات.",
          en: "Value below which a stated percentage falls.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Center demo: mean vs median under skew\nfrom statistics import mean, median, mode\ndata = [2, 3, 3, 4, 5, 6, 30]\nprint("mean", round(mean(data), 2), "median", median(data), "mode", mode(data))',
    quiz: [
      {
        questionAr: "بيانات [1,2,3,4,100] وسيطها ومتوسطها؟",
        questionEn: "Data [1,2,3,4,100]: median and mean?",
        optionsAr: [
          "وسيط 22 ومتوسط 3",
          "وسيط 3 ومتوسط 22",
          "كلاهما 3",
          "وسيط 4 ومتوسط 20",
        ],
        optionsEn: [
          "Median 22, mean 3",
          "Median 3, mean 22",
          "Both 3",
          "Median 4, mean 20",
        ],
        answer: 1,
        explanationAr: "الشاذ 100 يجر المتوسط وحده.",
        explanationEn: "Outlier 100 drags only the mean.",
      },
      {
        questionAr: "توزيع ملتوي يمينًا بشدة. العلاقة المتوقعة؟",
        questionEn: "Strongly right-skewed distribution. Expected relation?",
        optionsAr: [
          "المتوسط أصغر من الوسيط",
          "يتساويان حتمًا",
          "المتوسط أكبر من الوسيط",
          "المنوال أكبر منهما حتمًا",
        ],
        optionsEn: [
          "Mean smaller than median",
          "Necessarily equal",
          "Mean greater than median",
          "Mode necessarily largest",
        ],
        answer: 2,
        explanationAr: "الذيل الأيمن يجر المتوسط نحو الكبير.",
        explanationEn: "Right tail drags mean toward large values.",
      },
      {
        questionAr:
          "فصل أ: 10 طلاب متوسطهم 80، فصل ب: 30 متوسطهم 60. المتوسط العام؟",
        questionEn:
          "Class A: 10 students mean 80; B: 30 mean 60. Overall mean?",
        optionsAr: ["70 بمتوسط المتوسطين", "60", "80", "65 بالوزن بالأحجام"],
        optionsEn: [
          "70 by averaging means",
          "60",
          "80",
          "65, weighted by sizes",
        ],
        answer: 3,
        explanationAr: "(800+1800)/40 = 65.",
        explanationEn: "(800+1800)/40 = 65.",
      },
      {
        questionAr: "p95 لزمن الاستجابة 400ms يعني؟",
        questionEn: "p95 latency of 400ms means?",
        optionsAr: [
          "95% من الطلبات أسرع من 400ms",
          "المتوسط 400ms",
          "أبطأ طلب 400ms",
          "95% أبطأ من 400ms",
        ],
        optionsEn: [
          "95% of requests faster than 400ms",
          "Mean is 400ms",
          "Slowest request is 400ms",
          "95% slower than 400ms",
        ],
        answer: 0,
        explanationAr: "المئوي حد تقع دونه النسبة المذكورة.",
        explanationEn:
          "Percentile is a bound below which the stated share falls.",
      },
    ],
  },
  {
    slug: "measures-of-spread-zscores",
    titleAr:
      "مقاييس الانتشار والدرجات المعيارية (Measures of Spread and Z-Scores): مدى وربيعي وتباين وانحراف معياري",
    titleEn:
      "Measures of spread and z-scores: range, IQR, variance, and standard deviation",
    summaryAr:
      "المدى والمدى الربيعي والتباين والانحراف المعياري بوحدات البيانات، قاعدة الشاذ بالصندوقي، الدرجة المعيارية للمقارنة بين مقاييس مختلفة، ومشروع وحدة تحليل درجات فصل كامل.",
    summaryEn:
      "Range, interquartile range, variance, and standard deviation in data units, the boxplot outlier rule, z-scores for comparing across scales, and a unit project analyzing a full class's scores.",
    duration: "95 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: مقاييس المركز (Measures of Center): متوسط ووسيط ومنوال ومتوسط موزون ومتى يكذب كلٌّ منها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Measures of center: mean, median, mode, weighted mean, and when each one misleads.",
    ],
    objectivesAr: [
      "حساب مدى ومدى ربيعي وتفسير مقاومتهما.",
      "حساب تباين وانحراف معياري وفهم تربيع الفروق.",
      "تمييز انحراف عينة من مجتمع وقسمة n−1.",
      "تحديد شاذ بقاعدة 1.5×IQR وقراءة صندوقي.",
      "حساب درجة معيارية ومقارنة قيم من توزيعات مختلفة.",
    ],
    objectivesEn: [
      "Compute range and IQR and interpret their resistance.",
      "Compute variance and standard deviation and understand squared deviations.",
      "Distinguish sample from population deviation and the n−1 divisor.",
      "Flag outliers by the 1.5×IQR rule and read a boxplot.",
      "Compute z-scores and compare values across distributions.",
    ],
    explanationAr: [
      "مركزان متساويان قد يخفيان انتشارين مختلفين تمامًا: درجات حول 70 بإحكام أو متطرفة بين 30 و100. المدى (Range) أكبر ناقص أصغر، سريع لكنه رهين شاذين. المدى الربيعي (Interquartile Range, IQR) = Q3−Q1 انتشار النصف الأوسط، مقاوم كالوسيط.",
      "التباين (Variance) متوسط مربعات انحرافات القيم عن المتوسط؛ التربيع يمنع إلغاء الموجب للسالب ويعاقب البعيد بشدة، لكن وحدته مربعة. الانحراف المعياري (Standard Deviation) جذره، بوحدة البيانات الأصلية: «بعد نموذجي عن المتوسط» تقريبًا. في التوزيع الطبيعي نحو 68% ضمن انحراف واحد و95% ضمن اثنين.",
      "انحراف العينة يقسم على n−1 لا n (تصحيح بيسل) لأن متوسط العينة نفسه مقدّر من البيانات فيقلل الانتشار ظاهريًا؛ انحراف المجتمع يقسم على n. برامج تسميهما stdev وpstdev في Python. الخلط بينهما خطأ صغير عدديًا وكبير مفاهيميًا عند عينات صغيرة.",
      "الدرجة المعيارية (Z-Score) z = (x−μ)/σ عدد الانحرافات فوق المتوسط أو تحته، بلا وحدة، فتقارن درجة رياضيات بفيزياء أو طولًا بوزن. z=2 فوق المتوسط بانحرافين، نادر في طبيعي (نحو 2.5% فوقه). هي جسر الوحدة الثانية للتوزيع الطبيعي.",
    ],
    explanationEn: [
      "Equal centers can hide utterly different spreads: scores tight around 70 or extreme between 30 and 100. Range is max minus min, quick but hostage to two outliers. Interquartile range IQR = Q3−Q1 spreads the middle half, resistant like the median.",
      "Variance is the mean of squared deviations from the mean; squaring prevents positive-negative cancellation and punishes distance heavily, but its unit is squared. Standard deviation is its square root, in original units: roughly a typical distance from the mean. In a normal distribution about 68% lie within one deviation, 95% within two.",
      "Sample deviation divides by n−1, not n (Bessel's correction), because the sample mean is itself estimated from data and understates spread; population deviation divides by n. Python names them stdev and pstdev. Confusing them is numerically small, conceptually large for small samples.",
      "Z-score z = (x−μ)/σ counts deviations above or below the mean, unit-free, comparing math with physics scores or height with weight. z=2 is two deviations above, rare under normality (about 2.5% above). It bridges to unit two's normal distribution.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "درجات [60,70,80,90,100]: متوسطها 80 وانحرافها المعياري المجتمعي نحو 14.14. البرنامج يحسب الانحرافات خطوة خطوة قبل الدالة الجاهزة لترى من أين جاء الرقم.",
            "شرح سطرًا سطرًا: (1) scores وmean متوسطها. (2) deviations فروق كل درجة عن المتوسط: سالبة تحت وموجبة فوق ومجموعها صفر دائمًا. (3) squares مربعاتها كلها موجبة. (4) variance متوسط المربعات، وstdev جذره بـsqrt. (5) نطبع؛ لاحظ وحدة الانحراف درجات كالبيانات.",
            "ضاعف كل درجة وتوقع الانحراف قبل التشغيل: يتضاعف أيضًا. ثم أضف 10 للكل: المتوسط يزيد والانحراف يثبت. الانتشار يقيس التباعد لا الموضع.",
          ],
          en: [
            "Scores [60,70,80,90,100]: mean 80, population standard deviation about 14.14. The program computes deviations step by step before any ready function so you see where the number comes from.",
            "Line by line: (1) scores and their mean. (2) deviations are each score minus mean: negative below, positive above, always summing to zero. (3) squares are all positive. (4) variance averages squares; stdev is its sqrt. (5) print; note deviation's unit is score points like the data.",
            "Double every score and predict deviation before running: it doubles too. Then add 10 to all: mean rises, deviation stays. Spread measures separation, not position.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from math import sqrt\nscores = [60, 70, 80, 90, 100]\nmean = sum(scores) / len(scores)\ndeviations = [x - mean for x in scores]\nsquares = [d*d for d in deviations]\nvariance = sum(squares) / len(scores)\nprint("mean:", mean)\nprint("deviations:", deviations)\nprint("variance:", variance, "stdev:", round(sqrt(variance), 2))',
          explanation: {
            ar: "تباين وانحراف من الانحرافات نفسها.",
            en: "Variance and deviation from the deviations themselves.",
          },
          expectedOutput:
            "mean: 80.0\ndeviations: [-20.0, -10.0, 0.0, 10.0, 20.0]\nvariance: 200.0 stdev: 14.14",
        },
      },
      {
        title: {
          ar: "صندوقي وقاعدة الشاذ",
          en: "Boxplot and the outlier rule",
        },
        paragraphs: {
          ar: [
            "المخطط الصندوقي (Boxplot) يعرض خمسة أرقام: أصغر وQ1 ووسيط وQ3 وأكبر، ونقاطًا لما تجاوز Q1−1.5IQR أو Q3+1.5IQR كشاذ محتمل. القاعدة تنبيه فحص لا حكم حذف: شاذ قد يكون خطأ إدخال أو أهم نقطة في البيانات (احتيال، اكتشاف).",
            "قارن صناديق مجموعات جنبًا لجنب: مركز وانتشار وشكل وشاذ في نظرة. أداة التقارير الأولى قبل أي اختبار.",
          ],
          en: [
            "A boxplot shows five numbers: min, Q1, median, Q3, max, with points beyond Q1−1.5IQR or Q3+1.5IQR as potential outliers. The rule flags inspection, not deletion: an outlier may be a data-entry error or the most important point (fraud, discovery).",
            "Compare group boxplots side by side: center, spread, shape, outliers at a glance. The first reporting tool before any test.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'data = [12, 14, 15, 15, 16, 17, 18, 19, 20, 55]\ndata.sort()\nq1, median, q3 = data[2], (data[4]+data[5])/2, data[7]\niqr = q3 - q1\nprint("Q1", q1, "median", median, "Q3", q3, "IQR", iqr)\nprint("upper fence:", q3 + 1.5*iqr, "-> 55 is an outlier")',
          explanation: {
            ar: "ربيعيات وسياج شاذ علوي.",
            en: "Quartiles and upper outlier fence.",
          },
          expectedOutput:
            "Q1 15 median 16.5 Q3 19 IQR 4\nupper fence: 25.0 -> 55 is an outlier",
        },
      },
      {
        title: {
          ar: "درجات معيارية تقارن التفاح بالبرتقال",
          en: "Z-scores compare apples with oranges",
        },
        paragraphs: {
          ar: [
            "درجة 85 في رياضيات متوسطها 70 وانحرافها 10: z=1.5. و85 في فيزياء متوسطها 75 وانحرافها 5: z=2. الفيزياء إنجاز نسبي أعلى رغم تساوي الرقم الخام. القبول والمنح والمقارنات العادلة تستخدم المعياري أو المئوي لا الخام.",
            "لكن z يفترض شكلًا قريبًا من التماثل لتفسير الندرة؛ في توزيع ملتوي بشدة قد يكون z=3 شائعًا في الذيل. المعياري أداة مقارنة لا قانون طبيعة.",
          ],
          en: [
            "A score of 85 in math with mean 70, deviation 10: z=1.5. And 85 in physics with mean 75, deviation 5: z=2. Physics is the higher relative achievement despite equal raw numbers. Admissions, scholarships, and fair comparisons use standardized or percentile scores, not raw.",
            "But z assumes near-symmetric shape for rarity interpretation; in a heavily skewed distribution z=3 can be common in the tail. Standardization is a comparison tool, not a law of nature.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'print("math z:", (85-70)/10)\nprint("physics z:", (85-75)/5)',
          explanation: {
            ar: "درجتان خام متساويتان ومعياريتان مختلفتان.",
            en: "Equal raw scores, different z-scores.",
          },
          expectedOutput: "math z: 1.5\nphysics z: 2.0",
        },
      },
      {
        title: {
          ar: "مشروع وحدة: تقرير درجات فصل كامل",
          en: "Unit project: full class score report",
        },
        paragraphs: {
          ar: [
            "مشروعك: درجات فصل من 30 طالبًا (اصنعها أو خذها من معلمك) وتقرير صفحة: جدول تكرار ومدرج وصفي، مركز وانتشار باختيار مبرر بالشكل، شاذ مفحوص لا محذوف صامتًا، ومقارنة معيارية لأعلى طالبين، وحدود: من غاب عن الاختبار؟",
            "سلّم التقييم: صحة حساب 30، اختيار مقاييس مبرر بالشكل 25، رسم صادق المحاور 20، تفسير بلغة غير تقنية 15، حدود ومصدر 10. هذا قالب كل تقرير وصفي مهني قادم.",
          ],
          en: [
            "Your project: scores of a 30-student class (simulate or obtain) and a one-page report: frequency table and described histogram, center and spread justified by shape, outliers inspected not silently deleted, z-comparison of the top two students, and limits: who was absent?",
            "Rubric: correct computation 30, shape-justified measure choice 25, honest-axis chart 20, plain-language interpretation 15, limits and source 10. This templates every professional descriptive report ahead.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from statistics import mean, median, stdev\nscores = [45,52,58,60,62,64,65,66,68,70,70,71,72,73,74,75,76,77,78,80,81,82,83,85,86,88,90,92,95,98]\nprint("n", len(scores), "mean", round(mean(scores),1), "median", median(scores), "stdev", round(stdev(scores),1))\nprint("range", min(scores), max(scores))',
          explanation: {
            ar: "ملخص مشروع الوحدة الأولي.",
            en: "Unit project initial summary.",
          },
          expectedOutput: "n 30 mean 74.5 median 74.5 stdev 12.5\nrange 45 98",
        },
        table: {
          title: {
            ar: "قرار: أي مقياس انتشار؟",
            en: "Decision: which spread measure?",
          },
          headers: {
            ar: ["الحالة", "المقياس", "لماذا"],
            en: ["Situation", "Measure", "Why"],
          },
          rows: [
            {
              cellsAr: ["فحص سريع أولي", "مدى", "فوري لكنه هش"],
              cellsEn: ["Quick first look", "Range", "Instant but fragile"],
            },
            {
              cellsAr: ["ملتوي أو شاذ", "IQR مع وسيط", "مقاوم كالوسيط"],
              cellsEn: [
                "Skewed or outliers",
                "IQR with median",
                "Resistant like median",
              ],
            },
            {
              cellsAr: [
                "متماثل ونظرية لاحقة",
                "انحراف معياري مع متوسط",
                "يدخل الاستدلال",
              ],
              cellsEn: [
                "Symmetric, later theory",
                "Standard deviation with mean",
                "Feeds inference",
              ],
            },
            {
              cellsAr: ["مقارنة مقاييس مختلفة", "درجة معيارية z", "بلا وحدة"],
              cellsEn: ["Comparing different scales", "Z-score", "Unit-free"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف شاذ صامتًا",
          en: "Mistake: silently deleting outliers",
        },
        body: {
          ar: "الشاذ قد يكون الاكتشاف؛ افحص سببه ووثّق قرارك واعرض النتيجة به وبدونه.",
          en: "An outlier may be the discovery; inspect its cause, document, show results with and without.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: انحراف عينة لمجتمع كامل أو العكس",
          en: "Mistake: sample deviation for a full population or reverse",
        },
        body: {
          ar: "بياناتك كل المجتمع؟ اقسم n. عينة منه؟ n−1. صرّح باختيارك في التقرير.",
          en: "Data is the whole population? Divide n. A sample? n−1. Declare the choice.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة انحرافات بوحدات مختلفة خامًا",
          en: "Mistake: comparing deviations in different units raw",
        },
        body: {
          ar: "انحراف دخل بالدولار وطول بالسنتيمتر لا يقارنان؛ استخدم z أو معامل اختلاف.",
          en: "Income deviation in dollars vs height in cm do not compare; use z or coefficient of variation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: انتشار مجموعتين",
          en: "Exercise: spread of two groups",
        },
        prompt: {
          ar: "مجموعتان متوسطهما 50: أ [48,49,50,51,52] وب [30,40,50,60,70]. احسب انحراف كل وفسّر.",
          en: "Two groups mean 50: A [48,49,50,51,52], B [30,40,50,60,70]. Compute each deviation and interpret.",
        },
        requirements: {
          ar: ["استخدم pstdev للمجتمعين الكاملين.", "اربط بثقة التنبؤ."],
          en: [
            "Use pstdev for complete populations.",
            "Link to prediction confidence.",
          ],
        },
        hint: {
          ar: "نفس المركز وانتشار مختلف جذريًا.",
          en: "Same center, radically different spread.",
        },
        solution: {
          language: "python",
          code: "from statistics import pstdev\nprint(round(pstdev([48,49,50,51,52]), 2))\nprint(round(pstdev([30,40,50,60,70]), 2))",
          explanation: {
            ar: "نحو 1.41 مقابل 14.14: ب أقل قابلية للتنبؤ بعشر مرات.",
            en: "About 1.41 vs 14.14: B is ten times less predictable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: z لطول ووزن",
          en: "Exercise: z for height and weight",
        },
        prompt: {
          ar: "طولك 180 ومتوسط 170 وانحراف 7، ووزنك 90 ومتوسط 75 وانحراف 10. أيهما أبعد نسبيًا؟",
          en: "Height 180, mean 170, sd 7; weight 90, mean 75, sd 10. Which is relatively farther?",
        },
        requirements: {
          ar: ["احسب z لكل.", "فسّر بلا وحدات."],
          en: ["Compute z for each.", "Interpret unit-free."],
        },
        hint: {
          ar: "اقسم الفرق على الانحراف.",
          en: "Divide difference by deviation.",
        },
        solution: {
          language: "python",
          code: 'print("height z:", round((180-170)/7, 2))\nprint("weight z:", (90-75)/10)',
          explanation: {
            ar: "الوزن z=1.5 أبعد من الطول z≈1.43 رغم اختلاف الوحدات.",
            en: "Weight z=1.5 is farther than height z≈1.43 despite different units.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المركز بلا انتشار نصف قصة.",
      "IQR مقاوم وانحراف معياري نظري.",
      "عينة n−1 ومجتمع n.",
      "الشاذ يُفحص لا يُحذف صامتًا.",
      "z يقارن عبر المقاييس.",
    ],
    takeawaysEn: [
      "Center without spread is half a story.",
      "IQR resists; standard deviation theorizes.",
      "Sample n−1, population n.",
      "Outliers are inspected, not silently deleted.",
      "Z compares across scales.",
    ],
    glossary: [
      {
        term: "Range",
        termAr: "مدى",
        definition: {
          ar: "أكبر قيمة ناقص أصغرها.",
          en: "Maximum minus minimum.",
        },
      },
      {
        term: "Interquartile range",
        termAr: "مدى ربيعي",
        definition: {
          ar: "Q3 ناقص Q1: انتشار النصف الأوسط.",
          en: "Q3 minus Q1: middle-half spread.",
        },
      },
      {
        term: "Variance",
        termAr: "تباين",
        definition: {
          ar: "متوسط مربعات الانحرافات عن المتوسط.",
          en: "Mean of squared deviations from the mean.",
        },
      },
      {
        term: "Standard deviation",
        termAr: "انحراف معياري",
        definition: {
          ar: "جذر التباين بوحدة البيانات.",
          en: "Square root of variance in data units.",
        },
      },
      {
        term: "Z-score",
        termAr: "درجة معيارية",
        definition: {
          ar: "عدد الانحرافات فوق المتوسط أو تحته.",
          en: "Number of deviations above or below the mean.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Spread demo: same mean, different spread\nfrom statistics import mean, pstdev\na, b = [48,49,50,51,52], [30,40,50,60,70]\nprint("A mean", mean(a), "sd", round(pstdev(a),2))\nprint("B mean", mean(b), "sd", round(pstdev(b),2))',
    quiz: [
      {
        questionAr: "Q1=20 وQ3=35. المدى الربيعي وسياج الشاذ العلوي؟",
        questionEn: "Q1=20, Q3=35. IQR and upper outlier fence?",
        optionsAr: [
          "IQR=55 وسياج 35",
          "IQR=15 وسياج 50",
          "IQR=15 وسياج 57.5",
          "IQR=7.5 وسياج 42.5",
        ],
        optionsEn: [
          "IQR=55, fence 35",
          "IQR=15, fence 50",
          "IQR=15, fence 57.5",
          "IQR=7.5, fence 42.5",
        ],
        answer: 2,
        explanationAr: "35−20=15 و35+1.5×15=57.5.",
        explanationEn: "35−20=15 and 35+1.5×15=57.5.",
      },
      {
        questionAr: "قيمة z=−1 تعني؟",
        questionEn: "A z-score of −1 means?",
        optionsAr: [
          "قيمة سالبة حتمًا",
          "أصغر قيمة في البيانات",
          "خطأ حسابي",
          "انحرافًا واحدًا تحت المتوسط",
        ],
        optionsEn: [
          "Necessarily a negative value",
          "Smallest value in data",
          "Arithmetic error",
          "One deviation below the mean",
        ],
        answer: 3,
        explanationAr: "الإشارة جهة والعدد مسافة بالانحرافات.",
        explanationEn: "Sign is direction, number is distance in deviations.",
      },
      {
        questionAr: "عينة 5 قياسات لحساب انحرافها التقديري للمجتمع. المقام؟",
        questionEn:
          "Sample of 5 measurements estimating population deviation. Denominator?",
        optionsAr: ["n−1=4", "n=5 دائمًا", "n+1=6", "لا مقام"],
        optionsEn: ["n−1=4", "n=5 always", "n+1=6", "No denominator"],
        answer: 0,
        explanationAr: "تصحيح بيسل لعينة تقدّر متوسطها من نفسها.",
        explanationEn:
          "Bessel correction for a sample estimating its own mean.",
      },
      {
        questionAr: "متوسطان متساويان وانحراف أ 2 وب 20. الاستنتاج؟",
        questionEn: "Equal means, sd A=2, B=20. Conclusion?",
        optionsAr: [
          "أ وب متماثلتان",
          "ب أكثر تشتتًا وأقل قابلية للتنبؤ",
          "ب متوسطها أكبر",
          "أ فيها شاذ حتمًا",
        ],
        optionsEn: [
          "A and B identical",
          "B is more dispersed and less predictable",
          "B has larger mean",
          "A necessarily has an outlier",
        ],
        answer: 1,
        explanationAr: "المركز وحده لا يصف التوزيع؛ الانتشار يكمل.",
        explanationEn:
          "Center alone does not describe distribution; spread completes it.",
      },
    ],
  },
];
