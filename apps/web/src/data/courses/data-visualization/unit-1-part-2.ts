import type { CourseLesson } from "@/data/course-types";

export const dataVisualizationUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "cleaning-aggregation-for-charts",
    titleAr: "تنظيف البيانات (Cleaning) والتجميع (Aggregation) قبل الرسم",
    titleEn: "Cleaning data and aggregation before charting",
    summaryAr:
      "تعالج القيم المفقودة والمكررة والأخطاء الإملائية في الفئات، وتجمع بـgroupby من صفوف كثيرة إلى قيمة لكل فئة جاهزة للرسم.",
    summaryEn:
      "Handle missing and duplicate values and category typos, and aggregate with groupby from many rows to one value per category ready to chart.",
    duration: "75 دقيقة",
    source: "https://pandas.pydata.org/docs/user_guide/groupby.html",
    prerequisitesAr: [
      "الدرس السابق: أنواع البيانات (Data Types) والجدول المنظم (Tidy Data) وقراءة CSV بـPandas.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Data types, tidy data, and reading CSV with Pandas.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "كشف القيم المفقودة وعدّها",
      "قرار: حذف أم ملء أم إبقاء المفقود",
      "إزالة الصفوف المكررة",
      "توحيد أسماء الفئات المكتوبة بطرق مختلفة",
      "التجميع بـgroupby وsum وmean وcount",
    ],
    objectivesEn: [
      "Detect and count missing values",
      "Decide: drop, fill, or keep missing values",
      "Remove duplicate rows",
      "Unify category names spelled differently",
      "Aggregate with groupby sum, mean, and count",
    ],
    explanationAr: [
      "القيمة المفقودة (Missing Value) خلية فارغة يعرضها Pandas كـNaN. لا تحذفها صامتًا: اسأل لماذا فقدت، وكم نسبتها، وهل حذفها يغير النتيجة. التوثيق جزء من الأمانة.",
      "الصف المكرر (Duplicate Row) سجل منسوخ مرتين يضخم المجاميع. والفئة المكتوبة «قهوة» و«قهوه » بمسافة تصبح فئتين في الرسم؛ التوحيد قبل التجميع واجب.",
      "التجميع (Aggregation) تلخيص صفوف كثيرة في قيمة واحدة لكل فئة: مجموع أو متوسط أو عدّ. groupby يقسم الجدول حسب فئة ثم يلخص كل قسم، وهو الجسر من البيانات الخام إلى الرسم.",
      "اختر ملخصًا يناسب السؤال: مجموع المبيعات لقرار الإيراد، ومتوسط قيمة الطلب لقرار التسعير، والعدّ لعدد الطلبات. نفس البيانات بملخصات مختلفة تجيب أسئلة مختلفة.",
    ],
    explanationEn: [
      "A missing value is an empty cell Pandas shows as NaN. Never delete silently: ask why it is missing, how much, and whether dropping changes the result. Documenting is part of honesty.",
      "A duplicate row is a record copied twice, inflating totals. A category spelled 'Coffee' and 'coffee ' becomes two chart categories; unify before aggregating.",
      "Aggregation summarizes many rows into one value per category: sum, mean, or count. groupby splits the table by category then summarizes each part—the bridge from raw data to chart.",
      "Choose the summary fitting the question: total sales for revenue decisions, mean order value for pricing, count for order volume. Same data, different summaries, different questions.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عدّ المفقود والمكرر",
          en: "Start here: easy example first — count missing and duplicates",
        },
        paragraphs: {
          ar: [
            "جدول صغير فيه مفقود ومكرر عمدًا. isna().sum() يعد المفقود لكل عمود وduplicated().sum() يعد المكرر.",
            "غيّر قيمة لتجعل صفين متطابقين تمامًا ولاحظ تغير العد.",
          ],
          en: [
            "A small table with deliberate missing and duplicate values. isna().sum() counts missing per column; duplicated().sum() counts duplicates.",
            "Change a value to make two rows identical and watch the count change.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\ndf = pd.DataFrame({\n    "product": ["Coffee", "Tea", "Coffee", "Juice"],\n    "sales": [8, None, 8, 6],\n})\nprint(df.isna().sum())\nprint("duplicates:", df.duplicated().sum())',
          explanation: {
            ar: "(1) استيراد Pandas. (2) بناء الجدول. (3) أسماء المنتجات. (4) None تعني مفقودًا وصف القهوة مكرر. (5) إغلاق. (6) عد المفقود لكل عمود. (7) عد الصفوف المكررة: واحد.",
            en: "(1) Import Pandas. (2) Build the table. (3) Product names. (4) None means missing; the Coffee row repeats. (5) Close. (6) Count missing per column. (7) Count duplicate rows: one.",
          },
          expectedOutput:
            "product    0\nsales      1\ndtype: int64\nduplicates: 1",
        },
        table: {
          title: {
            ar: "قرار: معالجة القيم المفقودة",
            en: "Decision: handling missing values",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["قليلة وعشوائية", "حذف مع توثيق", "لا تغير النتيجة"],
              cellsEn: [
                "Few and random",
                "Drop and document",
                "Result unchanged",
              ],
            },
            {
              cellsAr: [
                "كثيرة في عمود مهم",
                "تحقيق في السبب أولًا",
                "الحذف يخفي مشكلة",
              ],
              cellsEn: [
                "Many in a key column",
                "Investigate the cause first",
                "Dropping hides a problem",
              ],
            },
            {
              cellsAr: ["رقم له معنى صفري", "ملء بصفر", "غياب بيع يعني صفرًا"],
              cellsEn: [
                "Zero is meaningful",
                "Fill with zero",
                "No sale means zero",
              ],
            },
            {
              cellsAr: [
                "سلسلة زمنية بفجوات",
                "إبقاء فجوة في الخط",
                "الوصل يكذب استمرارية",
              ],
              cellsEn: [
                "Time series with gaps",
                "Keep the line gap",
                "Connecting fakes continuity",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة ولاحظ",
            en: "Tip: change one value and observe",
          },
          body: {
            ar: "بعد تشغيل المثال كما هو، غيّر قيمة واحدة فقط وأعد التشغيل؛ ملاحظة الفرق أسرع طريق للفهم العميق.",
            en: "After running the example as-is, change exactly one value and rerun; noticing the difference is the fastest path to deep understanding.",
          },
        },
      },
      {
        title: {
          ar: "تنظيف: توحيد فئات وحذف مكرر ومعالجة مفقود",
          en: "Cleaning: unify categories, drop duplicates, handle missing",
        },
        paragraphs: {
          ar: [
            "strip يزيل المسافات الطرفية وtitle يوحد حالة الأحرف، وreplace يصلح أخطاء معروفة. ثم drop_duplicates وdropna بقرار موثق.",
            "هنا حذفنا المفقود لأن صفًا واحدًا من آلاف لا يغير النتيجة؛ لو كان كثيرًا لملأنا أو أبقينا مع تنبيه.",
          ],
          en: [
            "strip removes edge spaces, title unifies case, replace fixes known typos. Then drop_duplicates and dropna as a documented decision.",
            "Here we drop missing because one row in thousands changes nothing; if many, we would fill or keep with a warning.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'clean = df.copy()\nclean["product"] = clean["product"].str.strip().str.title()\nclean = clean.drop_duplicates()\nclean = clean.dropna(subset=["sales"])\nprint(clean)\nprint(len(clean))',
          explanation: {
            ar: "(1) نسخة حتى لا ندمر الأصل. (2) توحيد أسماء الفئات. (3) حذف الصف المكرر. (4) حذف صف المبيعات المفقودة. (5) عرض النظيف. (6) بقى صفان.",
            en: "(1) A copy so the original survives. (2) Unify category names. (3) Drop the duplicate row. (4) Drop the missing-sales row. (5) Show the clean table. (6) Two rows remain.",
          },
          expectedOutput:
            "  product  sales\n0  Coffee    8.0\n3   Juice    6.0\n2",
        },
      },
      {
        title: {
          ar: "التجميع بـgroupby ثم الرسم",
          en: "Aggregating with groupby, then charting",
        },
        paragraphs: {
          ar: [
            "بيانات طلبات كثيرة: كل صف طلب. groupby المنتج وsum المبيعات يعطي قيمة لكل منتج جاهزة للأعمدة.",
            "reset_index يحول نتيجة التجميع لجدول عادي بأعمدة، أسهل للرسم والحفظ.",
          ],
          en: [
            "Many order rows: each row one order. groupby product with sum of sales gives one value per product ready for bars.",
            "reset_index turns the aggregation back into a plain table with columns, easier to chart and save.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'orders = pd.DataFrame({\n    "product": ["Coffee", "Tea", "Coffee", "Juice", "Tea"],\n    "sales": [3, 2, 5, 6, 3],\n})\ntotal = orders.groupby("product")["sales"].sum().reset_index()\nprint(total.sort_values("sales", ascending=False))',
          explanation: {
            ar: "(1) و(2) و(3) جدول طلبات: القهوة ظهرت مرتين والشاي مرتين. (4) إغلاق. (5) groupby يجمع حسب المنتج وsum يجمع المبيعات. (6) sort_values يرتب تنازليًا للعرض والرسم.",
            en: "(1)(2)(3) Orders table: Coffee and Tea appear twice. (4) Close. (5) groupby groups by product, sum totals sales. (6) sort_values orders descending for display and charting.",
          },
          expectedOutput:
            "  product  sales\n0  Coffee      8\n1   Juice      6\n2     Tea      5",
        },
      },
      {
        title: {
          ar: "تنظيف قبل رسم: مفقود ومكرر وشاذ بقرار موثق",
          en: "Cleaning before charting: missing, duplicate, and outlier by documented decision",
        },
        paragraphs: {
          ar: [
            "بيانات خام فيها مفقود ومكرر وقيم شاذة وأخطاء إدخال؛ رسمها كما هي يكذب بثقة. افحص عدد مفقود لكل عمود، ومكررات بمعرّف، ومدى قيم بمنطق عمل: مبيعات سالبة أو عمر مئتين خطأ. في الكود تنظيف جدول صغير بقرارات معلنة وعدّ محذوف؛ حذف صامت يغير نتيجة بلا أثر، فكل قرار تنظيف يوثق بعدد وسبب في تقرير. قيمة شاذة حقيقية كطلب جملة ضخم تبقى وتعلّم، لا تحذف لأنها تزعج متوسطًا.",
            "وتجميع قبل رسم بمستوى سؤال: مبيعات يومية لاتجاه، أو شهرية لموسمية، بمتوسط أو مجموع أو وسيط يختار بوعي توزيع. تجميع زائد يخفي ذروات، وتفصيل زائد يغرق نمطًا بضجيج. واحفظ سكربت تنظيف قابل إعادة تشغيل من خام لمخرج، فتحديث بيانات يعيد رسومًا بلا عمل يدوي جديد. تنظيف موثق قابل إعادة إنتاج ثقة مهنية.",
          ],
          en: [
            "Raw data has missing, duplicates, outliers, and entry errors; charting it as-is lies confidently. Check missing count per column, duplicates by identifier, and value ranges by business logic: negative sales or age two hundred is an error. The code cleans a small table with declared decisions and counted removals; silent deletion changes a result without trace, so every cleaning decision is documented with count and reason in the report. A real outlier like a huge wholesale order stays and is annotated, not deleted because it disturbs an average.",
            "Aggregate before charting at question level: daily sales for trend, or monthly for seasonality, with mean, sum, or median chosen with distribution awareness. Over-aggregation hides peaks, and over-detail drowns pattern in noise. Keep a rerunnable cleaning script from raw to output, so a data update rebuilds charts without new manual work. Documented reproducible cleaning is professional trust.",
          ],
        },
        code: {
          language: "python",
          snippet: "import pandas as pd\ndf = pd.DataFrame({\"day\": [\"Sat\", \"Sat\", \"Sun\", \"Mon\", \"Tue\"],\n                   \"orders\": [96, 96, 64, None, -5]})\nprint(\"rows before:\", len(df))\ndf = df.drop_duplicates()\ndf = df[(df.orders >= 0) | df.orders.isna()]  # drop negative errors, keep missing explicit\nprint(\"rows after dedup+valid:\", len(df))\nprint(df.to_string(index=False))\nprint(\"missing orders kept as NaN, excluded from mean:\", df.orders.mean())",
          explanation: {
            ar: "إزالة مكرر وقيمة سالبة مستحيلة بعدّ معلن وإبقاء مفقود صريحًا يمنع رسمًا يكذب بثقة على بيانات خام.",
            en: "Removing a duplicate and impossible negative value with declared counts and keeping missing explicit prevents a chart lying confidently on raw data.",
          },
          expectedOutput: "rows before: 5\nrows after dedup+valid: 3\nday  orders\nSat    96.0\nSun    64.0\nMon    NaN\nmissing orders kept as NaN, excluded from mean: 80.0",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف المفقود صامتًا",
          en: "Mistake: silently dropping missing",
        },
        body: {
          ar: "وثّق كم حذفت ولماذا؛ القارئ يستحق معرفة.",
          en: "Document how many and why; readers deserve to know.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: التجميع قبل توحيد الفئات",
          en: "Mistake: aggregating before unifying categories",
        },
        body: {
          ar: "«قهوة» و«قهوه» فئتان؛ وحّد ثم جمّع.",
          en: "'Coffee' and 'coffee' are two categories; unify, then aggregate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط المتوسطات",
          en: "Mistake: averaging averages",
        },
        body: {
          ar: "اجمع الخام ثم اقسم؛ متوسط مجموعات مختلفة الأحجام مضلل.",
          en: "Sum raw then divide; averaging unequal groups misleads.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "نظف وجمّع",
          en: "Clean and aggregate",
        },
        prompt: {
          ar: "من طلبات فيها مكرر ومفقود، نظف ثم اجمع المبيعات لكل منتج واطبع.",
          en: "From orders with a duplicate and missing value, clean then total sales per product and print.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'import pandas as pd\ndf = pd.DataFrame({"p": ["A", "B", "A", "A"],\n                   "s": [2, 3, 2, None]})\ndf = df.drop_duplicates().dropna()\nprint(df.groupby("p")["s"].sum())',
          explanation: {
            ar: "بعد التنظيف يبقى A بقيمة 2 وB بقيمة 3.",
            en: "After cleaning, A totals 2 and B totals 3.",
          },
        },
      },
      {
        title: {
          ar: "متوسط أم مجموع؟",
          en: "Mean or sum?",
        },
        prompt: {
          ar: "اكتب سؤالين: واحد يجيبه sum وآخر mean لبيانات طلبات، واطبعهما مع النتيجتين.",
          en: "Write two questions—one answered by sum, one by mean—for order data; print both with results.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'sales = [10, 20, 30]\nprint("Total revenue?", sum(sales))\nprint("Average order?", sum(sales) / len(sales))',
          explanation: {
            ar: "المجموع 60 للإيراد والمتوسط 20.0 لقيمة الطلب النموذجية.",
            en: "Sum 60 for revenue; mean 20.0 for typical order value.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المفقود قرار موثق لا حذف صامت",
      "وحّد الفئات واحذف المكرر قبل التجميع",
      "groupby جسر الخام إلى الرسم",
      "sum وmean وcount أسئلة مختلفة",
    ],
    takeawaysEn: [
      "Missing values need a documented decision",
      "Unify categories and drop duplicates before aggregating",
      "groupby bridges raw data to chart",
      "Sum, mean, and count answer different questions",
    ],
    glossary: [
      {
        term: "Missing Value",
        termAr: "القيمة المفقودة",
        definition: {
          ar: "خلية فارغة NaN تحتاج قرارًا موثقًا.",
          en: "An empty NaN cell needing a documented decision.",
        },
      },
      {
        term: "Duplicate",
        termAr: "المكرر",
        definition: {
          ar: "صف منسوخ يضخم المجاميع.",
          en: "A copied row inflating totals.",
        },
      },
      {
        term: "Aggregation",
        termAr: "التجميع",
        definition: {
          ar: "تلخيص صفوف كثيرة في قيمة لكل فئة.",
          en: "Summarizing many rows into one value per category.",
        },
      },
      {
        term: "groupby",
        termAr: "التجميع حسب فئة",
        definition: {
          ar: "تقسيم الجدول حسب فئة ثم تلخيص كل قسم.",
          en: "Splitting by category then summarizing each part.",
        },
      },
    ],
    code: 'import pandas as pd\ndf = pd.DataFrame({\n    "product": ["Coffee", "Tea", "Coffee", "Juice"],\n    "sales": [8, None, 8, 6],\n})\nprint(df.isna().sum())\nprint("duplicates:", df.duplicated().sum())',
    quiz: [
      {
        questionAr: "أول خطوة عند رؤية NaN كثيرة؟",
        questionEn: "First step on seeing many NaNs?",
        optionsAr: [
          "التحقيق في السبب والنسبة",
          "حذف كل شيء فورًا",
          "رسمها صفرًا دائمًا",
          "تجاهلها",
        ],
        optionsEn: [
          "Investigate cause and share",
          "Delete everything at once",
          "Always plot as zero",
          "Ignore them",
        ],
        answer: 0,
        explanationAr: "الحذف الأعمى يخفي مشاكل البيانات.",
        explanationEn: "Blind dropping hides data problems.",
      },
      {
        questionAr: "«Coffee» و«coffee » ظهرتا فئتين. السبب والحل؟",
        questionEn:
          "'Coffee' and 'coffee ' appear as two categories. Cause and fix?",
        optionsAr: [
          "خطأ في الرسم؛ أعد التشغيل",
          "مسافة وحالة أحرف؛ strip وtitle",
          "قيم مفقودة؛ dropna",
          "ترتيب؛ sort",
        ],
        optionsEn: [
          "Chart bug; rerun",
          "Space and case; strip and title",
          "Missing values; dropna",
          "Ordering; sort",
        ],
        answer: 1,
        explanationAr: "التوحيد النصي قبل التجميع.",
        explanationEn: "Text unification before aggregating.",
      },
      {
        questionAr: 'groupby("product")["sales"].sum() يعطي:',
        questionEn: 'groupby("product")["sales"].sum() gives:',
        optionsAr: [
          "كل الصفوف مرتبة",
          "عدد الأعمدة",
          "مجموع مبيعات كل منتج",
          "أكبر صف فقط",
        ],
        optionsEn: [
          "All rows sorted",
          "Column count",
          "Total sales per product",
          "Only the largest row",
        ],
        answer: 2,
        explanationAr: "قيمة ملخصة لكل فئة.",
        explanationEn: "One summarized value per category.",
      },
      {
        questionAr: "سؤال «ما متوسط قيمة الطلب؟» ملخصه:",
        questionEn: "'Average order value?' needs:",
        optionsAr: ["sum", "count", "max", "mean"],
        optionsEn: ["sum", "count", "max", "mean"],
        answer: 3,
        explanationAr: "المتوسط يصف الطلب النموذجي.",
        explanationEn: "The mean describes the typical order.",
      },
    ],
  },
  {
    slug: "chart-anatomy-choosing-by-question",
    titleAr: "تشريح الرسم (Chart Anatomy) واختيار النوع حسب السؤال",
    titleEn: "Chart anatomy and choosing the type by question",
    summaryAr:
      "تتعرف أجزاء الرسم: عنوان ومحاور وعلامات وشبكة ووسيلة إيضاح وتعليق، وتختار النوع من سؤالك: مقارنة أم اتجاه أم حصة أم علاقة أم توزيع.",
    summaryEn:
      "Learn chart parts—title, axes, ticks, grid, legend, annotation—and choose the type from your question: comparison, trend, share, relationship, or distribution.",
    duration: "85 دقيقة",
    source: "https://matplotlib.org/stable/gallery/index.html",
    prerequisitesAr: [
      "الدرس السابق: تنظيف البيانات (Cleaning) والتجميع (Aggregation) قبل الرسم.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Cleaning data and aggregation before charting.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "تسمية أجزاء الرسم ووظيفة كل جزء",
      "تصنيف سؤالك في عائلة من خمس",
      "اختيار نوع رسم لكل عائلة",
      "ضبط علامات المحور والشبكة بخفة",
      "نقد رسم واقتراح نوع أفضل",
    ],
    objectivesEn: [
      "Name chart parts and each part's job",
      "Classify your question into one of five families",
      "Choose a chart type per family",
      "Set axis ticks and a light grid",
      "Critique a chart and propose a better type",
    ],
    explanationAr: [
      "تشريح الرسم (Chart Anatomy): العنوان يقول السؤال أو النتيجة، والمحاور بأسمائها ووحداتها تقول ماذا يقاس، وعلامات المحور (Ticks) أرقام مرجعية، والشبكة (Gridlines) خطوط خفيفة تساعد العين.",
      "وسيلة الإيضاح (Legend) تشرح معنى الألوان أو الرموز عند تعدد السلاسل، والتعليق (Annotation) نص أو سهم يشير لنقطة مهمة. كل جزء يجب أن يخدم القراءة أو يحذف.",
      "الأسئلة خمس عائلات: مقارنة (أي أكبر؟) واتجاه زمني (كيف تغير؟) وحصة (ما نصيب كل جزء؟) وعلاقة (هل يتحرك رقمان معًا؟) وتوزيع (كيف تتوزع القيم؟). العائلة تختار الرسم.",
      "قاعدة ذهبية: أبسط رسم يجيب بوضوح هو الأفضل. التعقيد لا يبهر القارئ الجاد؛ الوضوح يبهره. إن احتجت شرحًا طويلًا لفك الرسم فالنوع خاطئ غالبًا.",
    ],
    explanationEn: [
      "Chart anatomy: the title states question or result; axes with labels and units say what is measured; ticks are reference numbers; gridlines are light lines guiding the eye.",
      "The legend explains colors or symbols when series multiply; an annotation is text or an arrow pointing at an important point. Every part must serve reading or be removed.",
      "Questions form five families: comparison (which is bigger?), trend (how did it change?), share (what part of whole?), relationship (do two numbers move together?), distribution (how are values spread?). The family picks the chart.",
      "Golden rule: the simplest chart answering clearly is best. Complexity does not impress serious readers; clarity does. If a chart needs a long explanation to decode, the type is probably wrong.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — رسم كامل الأجزاء",
          en: "Start here: easy example first — a chart with all parts",
        },
        paragraphs: {
          ar: [
            "رسم أعمدة بعنوان ومحاور وشبكة خفيفة وتعليق على الأعلى. كل جزء له وظيفة تراها.",
            "احذف الشبكة مرة ولاحظ صعوبة تقدير القيم؛ ثم أعدها خفيفة.",
          ],
          en: [
            "A bar chart with title, axes, light grid, and an annotation on the top bar. Every part has a visible job.",
            "Remove the grid once and feel values get harder to estimate; then restore it lightly.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import matplotlib.pyplot as plt\nproducts = ["Coffee", "Tea", "Juice"]\nsales = [8, 5, 6]\nfig, ax = plt.subplots()\nax.bar(products, sales, color="#2a7f62")\nax.set_title("Items sold today")\nax.set_xlabel("Product")\nax.set_ylabel("Items")\nax.grid(axis="y", alpha=0.3)\nax.annotate("Top seller", xy=(0, 8), xytext=(0.6, 8.6),\n            arrowprops={"arrowstyle": "->"})\nfig.savefig("anatomy.png")\nprint("saved anatomy.png")',
          explanation: {
            ar: "(1) استيراد الرسم. (2)(3) الفئات والقيم. (4) لوحة ومحاور. (5) الأعمدة بلون واحد. (6) عنوان يحدد اليوم. (7)(8) اسما المحورين بالوحدة. (9) شبكة أفقية شفافة alpha=0.3. (10)(11) تعليق بسهم يشير لعمود القهوة. (12) حفظ. (13) تأكيد.",
            en: "(1) Import plotting. (2)(3) Categories and values. (4) Figure and axes. (5) Bars in one color. (6) Title fixing the day. (7)(8) Axis labels with unit. (9) Light horizontal grid, alpha=0.3. (10)(11) Annotation arrow to the Coffee bar. (12) Save. (13) Confirm.",
          },
          expectedOutput: "saved anatomy.png",
        },
        table: {
          title: {
            ar: "قرار: عائلة السؤال ونوع الرسم",
            en: "Decision: question family and chart type",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["مقارنة: أي أكبر؟", "أعمدة", "أطوال تقارن"],
              cellsEn: ["Comparison: which bigger?", "Bars", "Lengths compare"],
            },
            {
              cellsAr: ["اتجاه: كيف تغير زمنيًا؟", "خط", "استمرارية وترتيب"],
              cellsEn: [
                "Trend: how over time?",
                "Line",
                "Continuity and order",
              ],
            },
            {
              cellsAr: ["علاقة: رقمان معًا؟", "نقاط مبعثرة", "كل نقطة زوج"],
              cellsEn: [
                "Relationship: two numbers?",
                "Scatter",
                "Each point a pair",
              ],
            },
            {
              cellsAr: [
                "توزيع: كيف تنتشر القيم؟",
                "مدرج تكراري/صندوق",
                "شكل الانتشار",
              ],
              cellsEn: [
                "Distribution: how spread?",
                "Histogram/box",
                "Shape of spread",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة ولاحظ",
            en: "Tip: change one value and observe",
          },
          body: {
            ar: "بعد تشغيل المثال كما هو، غيّر قيمة واحدة فقط وأعد التشغيل؛ ملاحظة الفرق أسرع طريق للفهم العميق.",
            en: "After running the example as-is, change exactly one value and rerun; noticing the difference is the fastest path to deep understanding.",
          },
        },
      },
      {
        title: {
          ar: "من السؤال إلى النوع بخريطة قرار",
          en: "From question to type with a decision map",
        },
        paragraphs: {
          ar: [
            "صنف سؤالك أولًا ثم اختر. الجدول أسفل القسم خريطتك الدائمة في هذا الكورس.",
            "اكتب دالة صغيرة تعيد نوع الرسم من عائلة السؤال لتثبيت الفكرة برمجيًا.",
          ],
          en: [
            "Classify your question first, then choose. The table below is your permanent map in this course.",
            "Write a small function returning chart type from question family to fix the idea in code.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def choose(family):\n    options = {\n        "compare": "bar",\n        "trend": "line",\n        "share": "bar or pie",\n        "relation": "scatter",\n        "distribution": "histogram",\n    }\n    return options[family]\nprint(choose("trend"))\nprint(choose("relation"))',
          explanation: {
            ar: "(1) تعريف دالة choose. (2) قاموس خريطة القرار. (3)-(7) كل عائلة ونوعها. (8) إغلاق القاموس. (9) إعادة النوع المطلوب. (10)(11) تجربة عائلتين وطباعة النتيجة.",
            en: "(1) Define choose. (2) Decision-map dictionary. (3)-(7) Each family and type. (8) Close dictionary. (9) Return the requested type. (10)(11) Try two families and print.",
          },
          expectedOutput: "line\nscatter",
        },
      },
      {
        title: {
          ar: "وسيلة الإيضاح عند تعدد السلاسل",
          en: "Legend when series multiply",
        },
        paragraphs: {
          ar: [
            "سلسلتان (Series) أي مجموعتا قيم كفرعين: لون لكل فرع ووسيلة إيضاح تشرح اللونين.",
            "إن أمكن التسمية المباشرة بجانب الخط فهي أوضح من وسيلة إيضاح بعيدة.",
          ],
          en: [
            "Two series—two value sets like two branches: one color each and a legend explaining both.",
            "Direct labels beside lines beat a distant legend when possible.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'days = ["Sat", "Sun", "Mon"]\nbranch_a = [10, 12, 9]\nbranch_b = [7, 9, 11]\nfig, ax = plt.subplots()\nax.plot(days, branch_a, marker="o", label="Branch A")\nax.plot(days, branch_b, marker="o", label="Branch B")\nax.legend()\nax.set_title("Daily sales by branch")\nfig.savefig("legend.png")\nprint("saved legend.png")',
          explanation: {
            ar: "(1) أيام الفئات. (2)(3) سلسلتا الفرعين. (4) لوحة ومحاور. (5)(6) خط لكل فرع بنقاط واسم label. (7) legend يعرض وسيلة الإيضاح. (8) عنوان. (9) حفظ. (10) تأكيد.",
            en: "(1) Day categories. (2)(3) Two branch series. (4) Figure and axes. (5)(6) A line per branch with markers and label. (7) legend shows the key. (8) Title. (9) Save. (10) Confirm.",
          },
          expectedOutput: "saved legend.png",
        },
      },
      {
        title: {
          ar: "اختيار رسم بسؤال: مقارنة واتجاه وعلاقة وتوزيع",
          en: "Choosing a chart by question: comparison, trend, relationship, distribution",
        },
        paragraphs: {
          ar: [
            "سؤال مقارنة فئات بأعمدة، واتجاه عبر زمن بخط، وعلاقة متغيرين بنقاط مبعثرة، وتوزيع قيم بمدرج تكراري، وجزء من كل بأعمدة مكدسة أو دائرة قليلة شرائح. في الكود خريطة سؤال لرسم؛ اختيار يبدأ من سؤال لا من رسم يعجبك. وتشريح رسم كامل: عنوان نتيجة، ومحاور وتسميات ووحدات، ومقياس صادق، ووسيلة إيضاح عند حاجة، ومصدر. نقص عنصر يجعل قارئًا يخمن، وتخمين في تقرير قرار مخاطرة.",
            "وجرّب رسمين لنفس بيانات وقارن أيهما يجيب سؤالًا أسرع بعين قارئ جديد. واختبر رسمًا بسؤال خمس ثوانٍ: ماذا فهمت؟ إن أجاب بغير رسالتك فأعد تصميم لا تلوم قارئًا. وبساطة افتراضية: كل عنصر بصري يبرر وجوده بمعلومة، وإلا يحذف. اختيار رسم مهارة قرار، ومكتبات تنفذ قرارك لا تتخذه عنك.",
          ],
          en: [
            "A category-comparison question with bars, trend over time with a line, relationship of two variables with scatter, value distribution with a histogram, and part-to-whole with stacked bars or a few-slice pie. The code maps question to chart; choice starts from the question, not a chart you like. Complete chart anatomy: result title, axes, labels and units, honest scale, legend when needed, and source. A missing element makes the reader guess, and guessing in a decision report is risk.",
            "Try two charts for the same data and compare which answers the question faster through a new reader's eyes. Test a chart with a five-second question: what did you understand? If they answer other than your message, redesign, do not blame the reader. Default simplicity: every visual element justifies its existence with information, or it is deleted. Chart choice is a decision skill, and libraries execute your decision, not make it for you.",
          ],
        },
        code: {
          language: "python",
          snippet: "guide = {\"compare categories\": \"bar chart\",\n         \"trend over time\": \"line chart\",\n         \"relationship of two numbers\": \"scatter plot\",\n         \"distribution of values\": \"histogram\",\n         \"part of whole (few parts)\": \"stacked bar or pie\"}\nfor q, chart in guide.items():\n    print(f\"{q:32s} -> {chart}\")",
          explanation: {
            ar: "خريطة سؤال لرسم تجعل اختيار نوع قرارًا منهجيًا من سؤال تحليل، لا ذوقًا أو عادة مكتبة.",
            en: "A question-to-chart map makes type choice a systematic decision from the analysis question, not taste or library habit.",
          },
          expectedOutput: "compare categories               -> bar chart\ntrend over time                  -> line chart\nrelationship of two numbers      -> scatter plot\ndistribution of values           -> histogram\npart of whole (few parts)        -> stacked bar or pie",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نوع لا يناسب السؤال",
          en: "Mistake: type mismatched to question",
        },
        body: {
          ar: "خط بين منتجات لا ترتيب لها يوهم باتجاه؛ استخدم أعمدة.",
          en: "A line across unordered products fakes a trend; use bars.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شبكة ثقيلة تنافس البيانات",
          en: "Mistake: heavy grid competing with data",
        },
        body: {
          ar: "شبكة خفيفة شفافة أو احذفها مع قيم مكتوبة.",
          en: "Light transparent grid, or drop it when values are labeled.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وسيلة إيضاح بلا حاجة",
          en: "Mistake: needless legend",
        },
        body: {
          ar: "سلسلة واحدة عنوانها يكفي؛ الوسيلة لمتعدد السلاسل.",
          en: "One series needs only a title; legends are for many series.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "صنف واختر",
          en: "Classify and choose",
        },
        prompt: {
          ar: "لثلاثة أسئلة اكتب العائلة والنوع: مبيعات فروع، نمو شهري، علاقة سعر بكمية.",
          en: "For three questions write family and type: branch sales, monthly growth, price vs quantity.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'answers = [("compare", "bar"), ("trend", "line"),\n           ("relation", "scatter")]\nfor family, chart in answers:\n    print(family, "->", chart)',
          explanation: {
            ar: "مقارنة أعمدة واتجاه خط وعلاقة نقاط مبعثرة.",
            en: "Comparison bars, trend line, relationship scatter.",
          },
        },
      },
      {
        title: {
          ar: "رسم مشروح",
          en: "Annotated chart",
        },
        prompt: {
          ar: "ارسم أعمدة وعلّق بسهم على أصغر عمود بعبارة Needs attention.",
          en: "Draw bars and annotate the smallest with 'Needs attention'.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'import matplotlib.pyplot as plt\nnames = ["A", "B", "C"]\nvalues = [9, 4, 7]\nfig, ax = plt.subplots()\nax.bar(names, values)\nax.annotate("Needs attention", xy=(1, 4), xytext=(1.4, 6),\n            arrowprops={"arrowstyle": "->"})\nfig.savefig("annotated.png")\nprint("saved annotated.png")',
          explanation: {
            ar: "xy نقطة العمود الأصغر وxytext مكان النص والسهم يربطهما.",
            en: "xy is the smallest bar point, xytext the text place, arrow connects them.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل جزء في الرسم يخدم القراءة أو يحذف",
      "خمس عائلات أسئلة تختار النوع",
      "أبسط رسم واضح هو الأفضل",
      "وسيلة الإيضاح للسلاسل المتعددة فقط",
    ],
    takeawaysEn: [
      "Every chart part serves reading or is removed",
      "Five question families choose the type",
      "The simplest clear chart is best",
      "Legends are for multiple series only",
    ],
    glossary: [
      {
        term: "Ticks",
        termAr: "علامات المحور",
        definition: {
          ar: "أرقام مرجعية على المحور.",
          en: "Reference numbers on an axis.",
        },
      },
      {
        term: "Gridlines",
        termAr: "خطوط الشبكة",
        definition: {
          ar: "خطوط خفيفة تساعد تقدير القيم.",
          en: "Light lines helping value estimation.",
        },
      },
      {
        term: "Legend",
        termAr: "وسيلة الإيضاح",
        definition: {
          ar: "شرح معنى الألوان والرموز.",
          en: "Key explaining colors and symbols.",
        },
      },
      {
        term: "Annotation",
        termAr: "التعليق التوضيحي",
        definition: {
          ar: "نص أو سهم يشير لنقطة مهمة.",
          en: "Text or arrow pointing at an important point.",
        },
      },
    ],
    code: 'import matplotlib.pyplot as plt\nproducts = ["Coffee", "Tea", "Juice"]\nsales = [8, 5, 6]\nfig, ax = plt.subplots()\nax.bar(products, sales, color="#2a7f62")\nax.set_title("Items sold today")\nax.set_xlabel("Product")\nax.set_ylabel("Items")\nax.grid(axis="y", alpha=0.3)\nax.annotate("Top seller", xy=(0, 8), xytext=(0.6, 8.6),\n            arrowprops={"arrowstyle": "->"})\nfig.savefig("anatomy.png")\nprint("saved anatomy.png")',
    quiz: [
      {
        questionAr: "سؤال «كيف تغيرت المبيعات شهريًا؟» عائلته ونوعه:",
        questionEn: "'How did sales change monthly?' family and type:",
        optionsAr: ["مقارنة وأعمدة", "اتجاه وخط", "حصة ودائرة", "توزيع ومدرج"],
        optionsEn: [
          "Comparison and bars",
          "Trend and line",
          "Share and pie",
          "Distribution and histogram",
        ],
        answer: 1,
        explanationAr: "الزمن والاستمرارية للخط.",
        explanationEn: "Time and continuity suit lines.",
      },
      {
        questionAr: "وظيفة وسيلة الإيضاح:",
        questionEn: "The legend's job:",
        optionsAr: [
          "حفظ الصورة",
          "ترتيب البيانات",
          "شرح معنى الألوان والرموز",
          "حذف المفقود",
        ],
        optionsEn: [
          "Save the image",
          "Sort data",
          "Explain colors and symbols",
          "Drop missing",
        ],
        answer: 2,
        explanationAr: "تربط اللون بمعناه.",
        explanationEn: "It links color to meaning.",
      },
      {
        questionAr: "خط يصل مبيعات منتجات لا ترتيب لها. المشكلة:",
        questionEn: "A line joining unordered product sales. The problem:",
        optionsAr: [
          "الألوان قليلة",
          "العنوان طويل",
          "الحفظ بطيء",
          "يوهم باتجاه واستمرارية غير موجودين",
        ],
        optionsEn: [
          "Too few colors",
          "Long title",
          "Slow saving",
          "It fakes trend and continuity",
        ],
        answer: 3,
        explanationAr: "الخط للترتيب الزمني أو المتسلسل.",
        explanationEn: "Lines need time or sequence order.",
      },
      {
        questionAr: "أفضل رسم هو:",
        questionEn: "The best chart is:",
        optionsAr: [
          "أبسط رسم يجيب بوضوح",
          "الأكثر ألوانًا",
          "الأكثر أجزاء",
          "الأصغر حجمًا",
        ],
        optionsEn: [
          "The simplest answering clearly",
          "Most colorful",
          "Most parts",
          "Smallest file",
        ],
        answer: 0,
        explanationAr: "الوضوح يبهر لا التعقيد.",
        explanationEn: "Clarity impresses, not complexity.",
      },
    ],
  },
  {
    slug: "color-labels-accessibility-basics",
    titleAr: "اللون (Color) والتسميات (Labels) وإمكانية الوصول (Accessibility)",
    titleEn: "Color, labels, and accessibility",
    summaryAr:
      "تستخدم اللون بمعنى لا زينة: لوحات فئوية ومتدرجة ومتباعدة، وتراعي عمى الألوان والتباين، وتسمي مباشرة بدل وسيلة إيضاح بعيدة.",
    summaryEn:
      "Use color with meaning, not decoration: categorical, sequential, and diverging palettes; respect color blindness and contrast; label directly instead of a distant legend.",
    duration: "95 دقيقة",
    source: "https://matplotlib.org/stable/users/explain/colors/colormaps.html",
    prerequisitesAr: [
      "الدرس السابق: تشريح الرسم (Chart Anatomy) واختيار النوع حسب السؤال.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Chart anatomy and choosing the type by question.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "التمييز بين لوحات فئوية ومتدرجة ومتباعدة",
      "إبراز قيمة واحدة بلون وبقية بلون هادئ",
      "اختيار لوحة آمنة لعمى الألوان",
      "التسمية المباشرة بدل وسيلة الإيضاح",
      "فحص التباين وحجم الخط للقراءة",
    ],
    objectivesEn: [
      "Distinguish categorical, sequential, diverging palettes",
      "Highlight one value, mute the rest",
      "Choose a colorblind-safe palette",
      "Label directly instead of a legend",
      "Check contrast and font size for readability",
    ],
    explanationAr: [
      "اللون لغة: اللوحة الفئوية (Categorical Palette) ألوان متميزة لفئات بلا ترتيب، والمتدرجة (Sequential Palette) من فاتح لغامق لقيم متصاعدة، والمتباعدة (Diverging Palette) لونان حول صفر كربح وخسارة.",
      "إمكانية الوصول (Accessibility) أن يقرأ رسمك الجميع: نحو 8% من الرجال لديهم عمى ألوان أحمر-أخضر، فلا تجعل الأحمر والأخضر وحدهما يحملان المعنى؛ أضف تسميات أو أشكالًا.",
      "التباين (Contrast) فرق وضوح النص عن خلفيته: نص رمادي فاتح على أبيض يختفي في العرض والطباعة. خط لا يقل عن 11 نقطة تقريبًا في التقارير، وعنوان أكبر منه.",
      "التسمية المباشرة (Direct Labeling) كتابة اسم السلسلة بجانب خطها أو عمودها، فلا يقفز عقل القارئ بين الرسم ووسيلة إيضاح بعيدة. اللون يبرز، والتسمية تشرح.",
    ],
    explanationEn: [
      "Color is language: a categorical palette gives distinct colors to unordered categories; sequential goes light to dark for rising values; diverging uses two hues around zero, like profit and loss.",
      "Accessibility means everyone can read your chart: about 8% of men have red-green color blindness, so never let red vs green alone carry meaning; add labels or shapes.",
      "Contrast is text clarity against its background: light gray on white vanishes in slides and print. Keep fonts around 11pt or more in reports, titles larger.",
      "Direct labeling writes a series name beside its line or bar, so readers do not jump between chart and distant legend. Color highlights; labels explain.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — إبراز بلون واحد",
          en: "Start here: easy example first — highlight with one color",
        },
        paragraphs: {
          ar: [
            "كل الأعمدة رمادية هادئة إلا الأعلى بلون قوي؛ عين القارئ تذهب للرسالة فورًا.",
            "غيّر شرط الإبراز ليكون الأصغر ولاحظ تغير الرسالة بنفس البيانات.",
          ],
          en: [
            "All bars calm gray except the top in a strong color; the eye goes straight to the message.",
            "Change the highlight condition to the smallest and watch the message change on the same data.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import matplotlib.pyplot as plt\nproducts = ["Coffee", "Tea", "Juice"]\nsales = [8, 5, 6]\ncolors = ["#c9c9c9"] * len(sales)\ncolors[sales.index(max(sales))] = "#2a7f62"\nfig, ax = plt.subplots()\nax.bar(products, sales, color=colors)\nax.set_title("Coffee leads today\'s sales")\nfig.savefig("highlight.png")\nprint("saved highlight.png")',
          explanation: {
            ar: "(1) استيراد. (2)(3) الفئات والقيم. (4) قائمة ألوان رمادية بعدد الأعمدة. (5) موضع أكبر قيمة يأخذ اللون القوي. (6) لوحة ومحاور. (7) رسم بالألوان. (8) عنوان يقول النتيجة. (9) حفظ. (10) تأكيد.",
            en: "(1) Import. (2)(3) Categories and values. (4) Gray color list per bar. (5) The max position gets the strong color. (6) Figure and axes. (7) Draw with colors. (8) Title stating the result. (9) Save. (10) Confirm.",
          },
          expectedOutput: "saved highlight.png",
        },
        table: {
          title: {
            ar: "قرار: أي لوحة ألوان؟",
            en: "Decision: which palette?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["فئات بلا ترتيب", "فئوية متميزة", "كل فئة لونها"],
              cellsEn: [
                "Unordered categories",
                "Distinct categorical",
                "Each category its color",
              ],
            },
            {
              cellsAr: [
                "قيم من قليل لكثير",
                "متدرجة فاتح لغامق",
                "أكثر يعني أغمق",
              ],
              cellsEn: [
                "Low to high values",
                "Sequential light-dark",
                "More means darker",
              ],
            },
            {
              cellsAr: [
                "ربح وخسارة حول صفر",
                "متباعدة لونان",
                "الصفر في المنتصف",
              ],
              cellsEn: [
                "Profit/loss around zero",
                "Diverging two hues",
                "Zero in the middle",
              ],
            },
            {
              cellsAr: [
                "إبراز رسالة واحدة",
                "رمادي + لون قوي",
                "العين للرسالة",
              ],
              cellsEn: [
                "Highlight one message",
                "Gray + strong color",
                "Eye to the message",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة ولاحظ",
            en: "Tip: change one value and observe",
          },
          body: {
            ar: "بعد تشغيل المثال كما هو، غيّر قيمة واحدة فقط وأعد التشغيل؛ ملاحظة الفرق أسرع طريق للفهم العميق.",
            en: "After running the example as-is, change exactly one value and rerun; noticing the difference is the fastest path to deep understanding.",
          },
        },
      },
      {
        title: {
          ar: "لوحة متدرجة لقيم متصاعدة",
          en: "Sequential palette for rising values",
        },
        paragraphs: {
          ar: [
            "عندما القيم متدرجة كحرارة أو كثافة، لون واحد يتدرج فاتحًا لغامق يطابق إحساس «أكثر = أغمق».",
            "خريطة الألوان viridis آمنة لعمى الألوان وتطبع جيدًا بتدرج رمادي.",
          ],
          en: [
            "When values rise like temperature or density, one hue from light to dark matches 'more = darker'.",
            "The viridis colormap is colorblind-safe and prints well in grayscale.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import matplotlib.pyplot as plt\nfrom matplotlib import colormaps\nvalues = [2, 4, 6, 8, 10]\ncmap = colormaps["viridis"]\ncolors = [cmap(v / max(values)) for v in values]\nfig, ax = plt.subplots()\nax.bar(["A", "B", "C", "D", "E"], values, color=colors)\nax.set_title("Darker means larger")\nfig.savefig("sequential.png")\nprint("saved sequential.png")',
          explanation: {
            ar: "(1) استيراد الرسم. (2) استيراد خرائط الألوان. (3) قيم متصاعدة. (4) اختيار viridis. (5) كل قيمة نسبة من الأكبر تتحول للون. (6) لوحة ومحاور. (7) أعمدة بالألوان المتدرجة. (8) عنوان يشرح التدرج. (9) حفظ. (10) تأكيد.",
            en: "(1) Import plotting. (2) Import colormaps. (3) Rising values. (4) Pick viridis. (5) Each value as a share of max becomes a color. (6) Figure and axes. (7) Bars in graded colors. (8) Title explaining the scale. (9) Save. (10) Confirm.",
          },
          expectedOutput: "saved sequential.png",
        },
      },
      {
        title: {
          ar: "تسمية مباشرة بجانب الخطوط",
          en: "Direct labels beside lines",
        },
        paragraphs: {
          ar: [
            "اكتب اسم الفرع عند نهاية خطه بدل وسيلة إيضاح؛ القراءة أسرع والخطأ أقل.",
            "أضف مساحة يمين الرسم بـxlim أو هوامش حتى لا تقص التسميات.",
          ],
          en: [
            "Write each branch name at its line end instead of a legend; reading is faster, errors fewer.",
            "Add right-side space with xlim or margins so labels are not clipped.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'days = [1, 2, 3, 4]\na = [10, 12, 11, 14]\nb = [7, 9, 10, 9]\nfig, ax = plt.subplots()\nax.plot(days, a, color="#2a7f62")\nax.plot(days, b, color="#888888")\nax.text(4.1, 14, "Branch A", color="#2a7f62")\nax.text(4.1, 9, "Branch B", color="#555555")\nax.set_xlim(1, 4.9)\nfig.savefig("direct-labels.png")\nprint("saved direct-labels.png")',
          explanation: {
            ar: "(1) أيام رقمية. (2)(3) سلسلتا الفرعين. (4) لوحة ومحاور. (5)(6) خطان بلونين. (7)(8) نص اسم كل فرع عند نهاية خطه بلونه. (9) توسيع المحور لاستيعاب النص. (10) حفظ. (11) تأكيد.",
            en: "(1) Numeric days. (2)(3) Two branch series. (4) Figure and axes. (5)(6) Two colored lines. (7)(8) Each branch name at its line end in its color. (9) Widen axis for text. (10) Save. (11) Confirm.",
          },
          expectedOutput: "saved direct-labels.png",
        },
      },
      {
        title: {
          ar: "لون بمعنى وتباين يقرأ وبديل لمن لا يميز ألوانًا",
          en: "Color with meaning, readable contrast, and an alternative for color-blind readers",
        },
        paragraphs: {
          ar: [
            "لون في رسم معلومة لا زينة: لون واحد أساسي وتمييز رسالة، وألوان فئات متميزة بعدد قليل، وتدرج واحد لكمية متصلة من فاتح لغامق. قوس قزح لكمية يخفي ترتيبًا ويضلل عينًا. في الكود لوحة ألوان آمنة نسبيًا لعمى ألوان مع تسميات مباشرة على أعمدة؛ تسمية مباشرة تغني عن وسيلة إيضاح بعيدة تتنقل عين بينها وبين بيانات. ولا تعتمد لونًا وحده لمعنى: شكل أو نمط أو تسمية نصية رفيق دائم.",
            "وتباين نص على خلفية كافٍ لقراءة، وحجم خط لا يصغر عند عرض، وبديل نصي يلخص نتيجة رسم لقارئ شاشة. واختبر رسمًا بتدرج رمادي: إن ضاعت رسالة فاعتماد لون زائد. إمكانية وصول ليست إضافة أخيرة بل تصميم من أول لون وتسمية. رسم يفهمه كل جمهورك أقوى من رسم يبهر بعضهم ويقصي آخرين.",
          ],
          en: [
            "Color in a chart is information, not decoration: one base color and message highlight, distinct category colors in small number, and a single gradient for a continuous quantity from light to dark. A rainbow for quantity hides order and misleads the eye. The code shows a relatively color-blind-safe palette with direct labels on bars; direct labeling replaces a distant legend the eye travels between and data. Never rely on color alone for meaning: shape, pattern, or text label is a permanent companion.",
            "Sufficient text-on-background contrast for reading, font size that does not shrink in presentation, and a text alternative summarizing the chart result for a screen reader. Test a chart in grayscale: if the message is lost, color dependence is excessive. Accessibility is not a final addition but design from the first color and label. A chart all your audience understands is stronger than one dazzling some and excluding others.",
          ],
        },
        code: {
          language: "python",
          snippet: "palette = [\"#0072B2\", \"#E69F00\", \"#009E73\", \"#CC79A7\"]  # color-blind friendly\nlabels = [\"online\", \"store\", \"phone\", \"partner\"]\nvalues = [46, 32, 12, 10]\nfor lab, val, col in zip(labels, values, palette):\n    print(f\"{lab:8s} {val}%  color {col}  (direct label, not color alone)\")",
          explanation: {
            ar: "لوحة صديقة لعمى ألوان مع تسميات مباشرة وقيم نصية تجعل معنى يصل بلا اعتماد لون وحده.",
            en: "A color-blind-friendly palette with direct labels and text values makes meaning arrive without color-only dependence.",
          },
          expectedOutput: "online   46%  color #0072B2  (direct label, not color alone)\nstore    32%  color #E69F00  (direct label, not color alone)\nphone    12%  color #009E73  (direct label, not color alone)\npartner  10%  color #CC79A7  (direct label, not color alone)",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أحمر وأخضر وحدهما للمعنى",
          en: "Mistake: red/green alone carrying meaning",
        },
        body: {
          ar: "عمى الألوان يمحو الفرق؛ أضف تسميات وأشكالًا.",
          en: "Color blindness erases the difference; add labels and shapes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قوس قزح لقيم متدرجة",
          en: "Mistake: rainbow for graded values",
        },
        body: {
          ar: "ألوانه لا ترتيب إدراكي لها؛ استخدم متدرجة آمنة كviridis.",
          en: "Its hues have no perceptual order; use a safe sequential like viridis.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نص فاتح صغير",
          en: "Mistake: small light text",
        },
        body: {
          ar: "تباين ضعيف يختفي عرضًا وطبعًا؛ غامق وأكبر.",
          en: "Weak contrast vanishes in slides and print; go darker and bigger.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أبرز الأصغر",
          en: "Highlight the smallest",
        },
        prompt: {
          ar: "ارسم أعمدة درجات وأبرز أصغرها بلون تحذيري مع عنوان يقول النتيجة.",
          en: "Draw grade bars highlighting the smallest in a warning color with a result title.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'import matplotlib.pyplot as plt\nsubjects = ["Math", "Arabic", "English"]\ngrades = [90, 85, 70]\ncolors = ["#c9c9c9"] * 3\ncolors[grades.index(min(grades))] = "#c0392b"\nfig, ax = plt.subplots()\nax.bar(subjects, grades, color=colors)\nax.set_title("English needs attention")\nfig.savefig("smallest.png")\nprint("saved smallest.png")',
          explanation: {
            ar: "نفس نمط الإبراز لكن min بدل max ولون تحذيري.",
            en: "Same highlight pattern with min instead of max and a warning color.",
          },
        },
      },
      {
        title: {
          ar: "اختر اللوحة",
          en: "Choose the palette",
        },
        prompt: {
          ar: "لثلاث حالات اختر لوحة: مدن، حرارة، تغير ربح. اطبع اختياراتك.",
          en: "For three cases choose a palette: cities, temperature, profit change. Print choices.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'choices = {"cities": "categorical",\n           "temperature": "sequential",\n           "profit change": "diverging"}\nfor case, palette in choices.items():\n    print(case, "->", palette)',
          explanation: {
            ar: "فئات للمدن ومتدرجة للحرارة ومتباعدة حول صفر للربح.",
            en: "Categorical cities, sequential temperature, diverging profit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اللون لغة: فئوي ومتدرج ومتباعد",
      "لا معنى بالأحمر والأخضر وحدهما",
      "رمادي للخلفية ولون قوي للرسالة",
      "التسمية المباشرة أسرع من وسيلة الإيضاح",
    ],
    takeawaysEn: [
      "Color is language: categorical, sequential, diverging",
      "Never meaning by red/green alone",
      "Gray background, strong color for the message",
      "Direct labels beat legends",
    ],
    glossary: [
      {
        term: "Categorical Palette",
        termAr: "اللوحة الفئوية",
        definition: {
          ar: "ألوان متميزة لفئات بلا ترتيب.",
          en: "Distinct colors for unordered categories.",
        },
      },
      {
        term: "Sequential Palette",
        termAr: "اللوحة المتدرجة",
        definition: {
          ar: "فاتح لغامق لقيم متصاعدة.",
          en: "Light to dark for rising values.",
        },
      },
      {
        term: "Diverging Palette",
        termAr: "اللوحة المتباعدة",
        definition: {
          ar: "لونان حول قيمة وسطى كالصفر.",
          en: "Two hues around a midpoint like zero.",
        },
      },
      {
        term: "Accessibility",
        termAr: "إمكانية الوصول",
        definition: {
          ar: "أن يقرأ الرسم الجميع بمن فيهم عمى الألوان.",
          en: "Everyone can read it, including colorblind readers.",
        },
      },
    ],
    code: 'import matplotlib.pyplot as plt\nproducts = ["Coffee", "Tea", "Juice"]\nsales = [8, 5, 6]\ncolors = ["#c9c9c9"] * len(sales)\ncolors[sales.index(max(sales))] = "#2a7f62"\nfig, ax = plt.subplots()\nax.bar(products, sales, color=colors)\nax.set_title("Coffee leads today\'s sales")\nfig.savefig("highlight.png")\nprint("saved highlight.png")',
    quiz: [
      {
        questionAr: "قيم حرارة من بارد لحار لوحتها:",
        questionEn: "Temperature cold-to-hot palette:",
        optionsAr: [
          "فئوية عشوائية",
          "أحمر وأخضر فقط",
          "متدرجة فاتح لغامق",
          "رمادي واحد",
        ],
        optionsEn: [
          "Random categorical",
          "Red/green only",
          "Sequential light to dark",
          "Single gray",
        ],
        answer: 2,
        explanationAr: "التدرج يطابق تصاعد القيمة.",
        explanationEn: "Grading matches rising value.",
      },
      {
        questionAr: "لماذا لا نميز ناجح/راسب بالأخضر والأحمر فقط؟",
        questionEn: "Why not pass/fail by green/red only?",
        optionsAr: [
          "الألوان غالية",
          "الطباعة أسرع",
          "العنوان يغني",
          "عمى الألوان الأحمر-الأخضر شائع",
        ],
        optionsEn: [
          "Colors are costly",
          "Printing is faster",
          "Title suffices",
          "Red-green color blindness is common",
        ],
        answer: 3,
        explanationAr: "أضف تسميات أو أشكالًا مع اللون.",
        explanationEn: "Add labels or shapes with color.",
      },
      {
        questionAr: "إبراز عمود واحد بلون وبقية رمادية يفيد:",
        questionEn: "Highlighting one bar, graying others:",
        optionsAr: [
          "توجيه العين للرسالة",
          "إخفاء البيانات",
          "تصغير الملف",
          "حذف المحاور",
        ],
        optionsEn: [
          "Guides the eye to the message",
          "Hides data",
          "Shrinks file",
          "Removes axes",
        ],
        answer: 0,
        explanationAr: "التباين اللوني يصنع تركيزًا.",
        explanationEn: "Color contrast creates focus.",
      },
      {
        questionAr: "التسمية المباشرة تعني:",
        questionEn: "Direct labeling means:",
        optionsAr: [
          "عنوان كبير فقط",
          "اسم السلسلة بجانب خطها أو عمودها",
          "وسيلة إيضاح أسفل",
          "أرقام فوق الأعمدة فقط",
        ],
        optionsEn: [
          "Only a big title",
          "Series name beside its line/bar",
          "Legend below",
          "Only numbers on bars",
        ],
        answer: 1,
        explanationAr: "تلغي القفز لوسيلة إيضاح بعيدة.",
        explanationEn: "It removes jumping to a distant legend.",
      },
    ],
  },
  {
    slug: "unit1-project-first-report-chart",
    titleAr: "مشروع الوحدة الأولى: تقرير مصغر برسمين صادقين",
    titleEn: "Unit 1 project: a mini report with two honest charts",
    summaryAr:
      "تجمع ما تعلمت: سؤال وبيانات CSV وتنظيف وتجميع ورسم مقارنة ورسم اتجاه بعناوين ووحدات ومصدر، وخلاصة ثلاث جمل.",
    summaryEn:
      "Combine it all: a question, CSV data, cleaning, aggregation, a comparison chart and a trend chart with titles, units, and source, plus a three-sentence summary.",
    duration: "105 دقيقة",
    source: "https://matplotlib.org/stable/tutorials/pyplot.html",
    prerequisitesAr: [
      "الدرس السابق: اللون (Color) والتسميات (Labels) وإمكانية الوصول (Accessibility).",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Color, labels, and accessibility.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "صياغة سؤالين: مقارنة واتجاه",
      "قراءة CSV وتنظيفه وتجميعه",
      "رسم أعمدة مرتبة مبرزة الرسالة",
      "رسم خط زمني بفجوات صادقة",
      "كتابة خلاصة ومصدر وحدود",
    ],
    objectivesEn: [
      "Frame two questions: comparison and trend",
      "Read, clean, and aggregate a CSV",
      "Draw sorted bars highlighting the message",
      "Draw a time line with honest gaps",
      "Write summary, source, and limitations",
    ],
    explanationAr: [
      "المشروع المصغر (Mini Project) يجمع المهارات في منتج واحد: تقرير من صفحتين يقرأه مدير في دقيقة. كل رسم يجيب سؤالًا واحدًا بعنوان يقول النتيجة.",
      "الحدود (Limitations) ما لا تقوله بياناتك: فترة قصيرة، فرع واحد، مفقودات حذفت. ذكرها بصراحة يرفع ثقة القارئ لا ينقصها.",
      "المصدر (Source) سطر صغير أسفل الرسم: من أين البيانات ومتى جمعت. بدونه لا يستطيع أحد التحقق أو التحديث.",
      "بوابة الوحدة (Unit Gate) اختبار 60% على الأقل قبل الوحدة التالية؛ راجع أخطاءك في الاختبارات القصيرة قبل المشروع، فالمشروع تطبيقها العملي.",
    ],
    explanationEn: [
      "A mini project combines skills in one product: a two-page report a manager reads in a minute. Each chart answers one question with a title stating the result.",
      "Limitations are what your data cannot say: short period, one branch, dropped missing values. Stating them honestly raises reader trust.",
      "The source is a small line under the chart: where data came from and when collected. Without it nobody can verify or update.",
      "The unit gate is a 60% minimum exam before the next unit; review your quiz mistakes before the project, which is their practical application.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — هيكل المشروع",
          en: "Start here: easy example first — project skeleton",
        },
        paragraphs: {
          ar: [
            "ابدأ بملف بيانات صغير تصنعه بنفسك حتى تتحكم فيه، ثم استبدله ببياناتك الحقيقية لاحقًا.",
            "اطبع فحص الجودة: صفوف ومفقود ومكرر قبل أي رسم.",
          ],
          en: [
            "Start with a small data file you make yourself so you control it; swap in real data later.",
            "Print a quality check: rows, missing, duplicates before any chart.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\ndf = pd.DataFrame({\n    "day": pd.to_datetime(["2026-12-01", "2026-12-02",\n                           "2026-12-03", "2026-12-04"]),\n    "product": ["Coffee", "Tea", "Coffee", "Juice"],\n    "sales": [8, 5, 10, 6],\n})\nprint("rows:", len(df))\nprint("missing:", int(df.isna().sum().sum()))\nprint("duplicates:", int(df.duplicated().sum()))',
          explanation: {
            ar: "(1) استيراد Pandas. (2) بناء الجدول. (3)(4) تواريخ حقيقية بـto_datetime. (5) منتجات فئوية. (6) مبيعات رقمية. (7) إغلاق. (8) عدد الصفوف. (9) مجموع المفقود في كل الأعمدة. (10) عدد المكرر.",
            en: "(1) Import Pandas. (2) Build table. (3)(4) Real dates via to_datetime. (5) Categorical products. (6) Numeric sales. (7) Close. (8) Row count. (9) Total missing across columns. (10) Duplicate count.",
          },
          expectedOutput: "rows: 4\nmissing: 0\nduplicates: 0",
        },
        table: {
          title: {
            ar: "قرار: قائمة فحص قبل التسليم",
            en: "Decision: pre-delivery checklist",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["كل رسم سؤال واحد؟", "عنوان نتيجة", "لا رسم لكل شيء"],
              cellsEn: [
                "One question per chart?",
                "Result title",
                "No chart for everything",
              ],
            },
            {
              cellsAr: [
                "وحدات ومصدر وفترة؟",
                "مكتوبة على الرسم",
                "تحقق وتحديث",
              ],
              cellsEn: [
                "Units, source, period?",
                "Written on chart",
                "Verify and update",
              ],
            },
            {
              cellsAr: ["مفقود ومكرر موثق؟", "سطر في الخلاصة", "أمانة علمية"],
              cellsEn: [
                "Missing/duplicates documented?",
                "Line in summary",
                "Scientific honesty",
              ],
            },
            {
              cellsAr: [
                "يفهم في خمس ثوان؟",
                "اختبر بقارئ جديد",
                "وضوح قبل جمال",
              ],
              cellsEn: [
                "Understood in 5 seconds?",
                "Test with fresh reader",
                "Clarity before beauty",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة ولاحظ",
            en: "Tip: change one value and observe",
          },
          body: {
            ar: "بعد تشغيل المثال كما هو، غيّر قيمة واحدة فقط وأعد التشغيل؛ ملاحظة الفرق أسرع طريق للفهم العميق.",
            en: "After running the example as-is, change exactly one value and rerun; noticing the difference is the fastest path to deep understanding.",
          },
        },
      },
      {
        title: {
          ar: "رسم المقارنة: أعمدة مرتبة مبرزة",
          en: "Comparison chart: sorted highlighted bars",
        },
        paragraphs: {
          ar: [
            "جمّع حسب المنتج ورتّب وأبرز الأعلى بلون وبقية رمادية، بعنوان نتيجة ووحدة ومصدر.",
            "احفظ PNG وافتحه بعين قارئ جديد: هل تفهمه في خمس ثوان؟",
          ],
          en: [
            "Aggregate by product, sort, highlight the top in color with gray rest, result title, unit, and source.",
            "Save the PNG and open it with fresh eyes: understood in five seconds?",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import matplotlib.pyplot as plt\ntotal = df.groupby("product")["sales"].sum().sort_values(ascending=False)\ncolors = ["#2a7f62"] + ["#c9c9c9"] * (len(total) - 1)\nfig, ax = plt.subplots()\nbars = ax.bar(total.index, total.values, color=colors)\nax.bar_label(bars)\nax.set_title("Coffee leads total sales (Dec 1-4)")\nax.set_ylabel("Items sold")\nfig.text(0.01, 0.01, "Source: shop log, Dec 2026", fontsize=8)\nfig.tight_layout()\nfig.savefig("report-bars.png", dpi=150)\nprint("saved report-bars.png")',
          explanation: {
            ar: "(1) استيراد الرسم. (2) تجميع وترتيب تنازلي. (3) لون قوي للأول ورمادي للبقية. (4) لوحة ومحاور. (5) الأعمدة. (6) قيم فوقها. (7) عنوان نتيجة بفترة. (8) وحدة المحور. (9) سطر المصدر. (10) منع القص. (11) حفظ. (12) تأكيد.",
            en: "(1) Import plotting. (2) Aggregate and sort descending. (3) Strong color first, gray rest. (4) Figure and axes. (5) Bars. (6) Values on top. (7) Result title with period. (8) Axis unit. (9) Source line. (10) Prevent clipping. (11) Save. (12) Confirm.",
          },
          expectedOutput: "saved report-bars.png",
        },
      },
      {
        title: {
          ar: "رسم الاتجاه وخلاصة ثلاث جمل",
          en: "Trend chart and a three-sentence summary",
        },
        paragraphs: {
          ar: [
            "اجمع المبيعات اليومية وارسم خطًا بنقاط؛ الفجوات الزمنية تبقى فجوات لا وصل كاذب.",
            "الخلاصة: نتيجة، ودليل رقمي، وحد أو خطوة تالية. ثلاث جمل تكفي.",
          ],
          en: [
            "Aggregate daily sales and draw a line with markers; time gaps stay gaps, no false connection.",
            "Summary: result, numeric evidence, limitation or next step. Three sentences suffice.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'daily = df.groupby("day")["sales"].sum()\nfig, ax = plt.subplots()\nax.plot(daily.index, daily.values, marker="o", color="#2a7f62")\nax.set_title("Daily items sold")\nax.set_ylabel("Items")\nfig.autofmt_xdate()\nfig.savefig("report-line.png", dpi=150)\nprint("saved report-line.png")\nprint("Coffee leads with", int(total.iloc[0]), "items.")',
          explanation: {
            ar: "(1) تجميع يومي. (2) لوحة ومحاور. (3) خط بنقاط لكل يوم. (4) عنوان. (5) وحدة. (6) تدوير التواريخ لقراءتها. (7) حفظ. (8) تأكيد. (9) جملة نتيجة برقم من البيانات نفسها.",
            en: "(1) Daily aggregation. (2) Figure and axes. (3) Line with a marker per day. (4) Title. (5) Unit. (6) Rotate dates for reading. (7) Save. (8) Confirm. (9) Result sentence with a number from the data itself.",
          },
          expectedOutput: "saved report-line.png\nCoffee leads with 18 items.",
        },
      },
      {
        title: {
          ar: "تقرير مصغر برسمين: سؤال ودليل وقرار",
          en: "Mini report with two charts: question, evidence, decision",
        },
        paragraphs: {
          ar: [
            "مشروع وحدة أولى تقرير مصغر: سؤال عمل واضح، وبيانات منظمة منظفة بقرارات موثقة، ورسمان صادقان بعناوين نتيجة، وفقرة قرار تستند أرقامًا. في الكود ملخص تقرير بأرقام مفتاحية محسوبة من بيانات؛ كل رقم في نص يطابق رسمًا وجدولًا، فتناقض صغير يهدم ثقة تقرير كامل. واذكر حدودًا: فترة بيانات وحجمها وما لا تجيب عنه، فصدق حدود قوة لا ضعف.",
            "وراجع تقريرًا بعين قارئ مشغول: عنوان ورسمان وخلاصة في دقيقة. واحفظ بيانات وسكربت ومخرجات ببنية مشروع واضحة وأسماء ملفات بتاريخ وإصدار. واطلب نقدًا محددًا: ما رسالة كل رسم؟ وأين التبست؟ ثم عدّل. مشروع صغير مكتمل بمعايير مهنية خير من لوحة ضخمة نصف منجزة؛ إتمام بجودة عادة تبني محفظة أعمال.",
          ],
          en: [
            "A first-unit project mini report: a clear business question, tidy cleaned data with documented decisions, two honest charts with result titles, and a decision paragraph grounded in numbers. The code shows a report summary with key numbers computed from data; every number in text matches a chart and table, because a small contradiction destroys a whole report's trust. State limits: data period, size, and what it does not answer, because honest limits are strength, not weakness.",
            "Review the report through a busy reader's eyes: title, two charts, and summary in a minute. Keep data, script, and outputs in a clear project structure with dated versioned file names. Ask for specific critique: what is each chart's message? Where was it ambiguous? Then revise. A small complete project at professional standards beats a huge half-finished dashboard; completing with quality is a habit building a portfolio.",
          ],
        },
        code: {
          language: "python",
          snippet: "orders = [42, 38, 45, 51, 78, 96, 64]\nweekday = sum(orders[:5]) / 5\nweekend = sum(orders[5:]) / 2\nprint(f\"weekday average: {weekday:.1f} orders\")\nprint(f\"weekend average: {weekend:.1f} orders\")\nprint(f\"weekend is {weekend/weekday:.1f}x weekday\")\nprint(\"decision: add weekend staff; evidence: 2 charts + this table\")",
          explanation: {
            ar: "ملخص تقرير يقارن متوسطي أسبوع ونهايته برقم ونسبة وقرار توظيف مستند دليل، لا انطباع ازدحام.",
            en: "A report summary comparing weekday and weekend averages with a number, ratio, and evidence-based staffing decision, not a crowding impression.",
          },
          expectedOutput: "weekday average: 50.8 orders\nweekend average: 80.0 orders\nweekend is 1.6x weekday\ndecision: add weekend staff; evidence: 2 charts + this table",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: رسم واحد يجيب كل شيء",
          en: "Mistake: one chart answering everything",
        },
        body: {
          ar: "ازدحام يخفي الرسالة؛ رسم لكل سؤال.",
          en: "Clutter hides the message; one chart per question.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء الحدود",
          en: "Mistake: hiding limitations",
        },
        body: {
          ar: "فترة قصيرة أو حذف مفقود يذكر بصراحة.",
          en: "Short period or dropped missing stated honestly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أرقام خلاصة من الذاكرة",
          en: "Mistake: summary numbers from memory",
        },
        body: {
          ar: "خذ الأرقام من البيانات برمجيًا حتى لا تنحرف.",
          en: "Take numbers from data in code so they cannot drift.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تقريرك المصغر",
          en: "Your mini report",
        },
        prompt: {
          ar: "ببيانات أسبوع من صنعك: رسم مقارنة ورسم اتجاه وخلاصة ثلاث جمل ومصدر.",
          en: "With a week of your own data: comparison chart, trend chart, three-sentence summary, source.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'import pandas as pd, matplotlib.pyplot as plt\ndf = pd.DataFrame({"day": pd.to_datetime(\n    ["2026-12-01","2026-12-02","2026-12-03"]),\n    "product": ["A","B","A"], "sales": [4,7,6]})\ntotal = df.groupby("product")["sales"].sum()\nfig, ax = plt.subplots()\nax.bar(total.index, total.values)\nax.set_title("Total items by product")\nfig.savefig("my-report.png")\nprint(total.to_dict())',
          explanation: {
            ar: "المخرجات {'A': 10, 'B': 7} ثم أضف رسم الاتجاه والخلاصة بنفس النمط.",
            en: "Output {'A': 10, 'B': 7}; add trend chart and summary in the same pattern.",
          },
        },
      },
      {
        title: {
          ar: "نقد ذاتي",
          en: "Self-critique",
        },
        prompt: {
          ar: "افحص رسمك بقائمة الدرس واكتب ثلاثة إصلاحات واطبعها.",
          en: "Check your chart with the lesson checklist; write and print three fixes.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'fixes = ["Add unit to y-axis", "Highlight top bar",\n         "Add source line"]\nfor i, fix in enumerate(fixes, 1):\n    print(i, fix)',
          explanation: {
            ar: "enumerate يرقم الإصلاحات من واحد.",
            en: "enumerate numbers fixes from one.",
          },
        },
      },
    ],
    takeawaysAr: [
      "رسم لكل سؤال وعنوان يقول النتيجة",
      "مصدر وفترة ووحدة على كل رسم",
      "الحدود بصراحة ترفع الثقة",
      "أرقام الخلاصة من البيانات لا الذاكرة",
    ],
    takeawaysEn: [
      "One chart per question, title states result",
      "Source, period, unit on every chart",
      "Honest limitations raise trust",
      "Summary numbers from data, not memory",
    ],
    glossary: [
      {
        term: "Mini Project",
        termAr: "المشروع المصغر",
        definition: {
          ar: "منتج صغير يجمع مهارات الوحدة.",
          en: "A small product combining unit skills.",
        },
      },
      {
        term: "Limitations",
        termAr: "الحدود",
        definition: {
          ar: "ما لا تستطيع البيانات قوله.",
          en: "What the data cannot say.",
        },
      },
      {
        term: "Source",
        termAr: "المصدر",
        definition: {
          ar: "من أين البيانات ومتى جمعت.",
          en: "Where data came from and when.",
        },
      },
      {
        term: "Unit Gate",
        termAr: "بوابة الوحدة",
        definition: {
          ar: "اختبار 60% قبل الوحدة التالية.",
          en: "60% exam before the next unit.",
        },
      },
    ],
    code: 'import pandas as pd\ndf = pd.DataFrame({\n    "day": pd.to_datetime(["2026-12-01", "2026-12-02",\n                           "2026-12-03", "2026-12-04"]),\n    "product": ["Coffee", "Tea", "Coffee", "Juice"],\n    "sales": [8, 5, 10, 6],\n})\nprint("rows:", len(df))\nprint("missing:", int(df.isna().sum().sum()))\nprint("duplicates:", int(df.duplicated().sum()))',
    quiz: [
      {
        questionAr: "عنوان رسم جيد في تقرير:",
        questionEn: "A good report chart title:",
        optionsAr: [
          "يقول «رسم بياني»",
          "سؤال بلا إجابة",
          "اسم الملف",
          "يقول النتيجة والفترة",
        ],
        optionsEn: [
          "Says 'Chart'",
          "Question with no answer",
          "File name",
          "States result and period",
        ],
        answer: 3,
        explanationAr: "القارئ يعرف الرسالة فورًا.",
        explanationEn: "Readers get the message instantly.",
      },
      {
        questionAr: "لماذا نذكر حدود البيانات؟",
        questionEn: "Why state data limitations?",
        optionsAr: [
          "أمانة ترفع الثقة وتمنع تعميمًا خاطئًا",
          "لإطالة التقرير",
          "لإخفاء النتيجة",
          "لطلب تمويل",
        ],
        optionsEn: [
          "Honesty raising trust, preventing false generalization",
          "To lengthen report",
          "To hide result",
          "To request funding",
        ],
        answer: 0,
        explanationAr: "الحدود تحمي القارئ من استنتاج زائد.",
        explanationEn: "Limitations protect readers from over-claiming.",
      },
      {
        questionAr: "سطر المصدر أسفل الرسم يفيد:",
        questionEn: "The source line under a chart:",
        optionsAr: [
          "الزينة",
          "التحقق والتحديث لاحقًا",
          "تصغير الصورة",
          "حذف المحاور",
        ],
        optionsEn: [
          "Decoration",
          "Verification and later updates",
          "Shrinking image",
          "Removing axes",
        ],
        answer: 1,
        explanationAr: "بلا مصدر لا تحقق.",
        explanationEn: "No source, no verification.",
      },
      {
        questionAr: "بوابة الوحدة تعني:",
        questionEn: "The unit gate means:",
        optionsAr: [
          "حذف الوحدة",
          "رسم إضافي",
          "اجتياز 60% قبل الوحدة التالية",
          "تثبيت مكتبة",
        ],
        optionsEn: [
          "Delete the unit",
          "Extra chart",
          "Pass 60% before the next unit",
          "Install a library",
        ],
        answer: 2,
        explanationAr: "إتقان قبل التقدم.",
        explanationEn: "Mastery before moving on.",
      },
    ],
  },
];
