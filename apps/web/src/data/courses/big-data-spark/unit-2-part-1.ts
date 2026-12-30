import type { CourseLesson } from "@/data/course-types";

export const bigDataSparkUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "dataframe-api-deep-dive",
    titleAr: "واجهة DataFrame بعمق: أعمدة وتعبيرات وأنواع",
    titleEn: "DataFrame API in Depth: Columns, Expressions, and Types",
    summaryAr:
      "تتجاوز الأساسيات إلى لغة الأعمدة والتعبيرات (Expressions) في PySpark: دوال نصية وتاريخية وشرطية، وتعامل آمن مع الفراغات (Nulls)، وتحويل أنواع صريح، حتى تكتب تحويلات مقروءة لا سلاسل غامضة.",
    summaryEn:
      "Go beyond basics into PySpark's column and expression language: string, date, and conditional functions, safe null handling, and explicit type casting, so your transformations read clearly instead of as opaque chains.",
    duration: "80 دقيقة",
    source:
      "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/functions.html",
    prerequisitesAr: [
      "مشروع الوحدة الأولى: تحويلات وأفعال أساسية.",
      "أنواع بيانات أساسية: نص ورقم وتاريخ وقيمة فارغة.",
    ],
    prerequisitesEn: [
      "Unit-one project: core transformations and actions.",
      "Basic data types: text, number, date, null.",
    ],
    objectivesAr: [
      "بناء تعبيرات أعمدة بدوال F النصية والتاريخية والشرطية.",
      "التعامل مع الفراغات بـisNull وfillna وcoalesce دون مفاجآت.",
      "تحويل الأنواع بـcast وفهم فشل التحويل الصامت إلى فراغ.",
      "تسمية الأعمدة وتنظيم سلاسل التحويل لمقروئية الفريق.",
      "اختيار بين تعبير عمودي ودالة Python معرفة (UDF) بوعي كلفتها.",
    ],
    objectivesEn: [
      "Build column expressions with F string, date, and conditional functions.",
      "Handle nulls with isNull, fillna, and coalesce without surprises.",
      "Cast types and understand silent cast failure to null.",
      "Name columns and organize transformation chains for team readability.",
      "Choose between column expressions and Python UDFs aware of cost.",
    ],
    explanationAr: [
      'العمود (Column) في DataFrame ليس بيانات بل تعبير (Expression) يصف حسابًا على صف: F.col("amount") * 1.1 تعبير، وF.upper(F.col("name")) تعبير، وF.when(شرط، قيمة).otherwise(أخرى) تعبير شرطي. لأن التعبيرات معلنة للمحسّن، يستطيع Spark تنفيذها بكود مولد فعال داخل JVM دون مغادرة إلى Python لكل صف. هذه هي النقلة من «كود يعمل» إلى «كود يحسّنه المحرك».',
      "الفراغ (Null) قيمة مجهولة لا صفر ولا نص فارغ، ومنطقه ثلاثي: مقارنة مع فراغ تعطي فراغًا لا خطأ ولا صوابًا، فيختفي الصف من filter بصمت. أدواتك: isNull وisNotNull للفحص، وfillna لملء بقيمة افتراضية موثقة، وcoalesce لأول قيمة غير فارغة من بدائل، وdropna لحذف بمعايير محددة. كل معالجة فراغ قرار عمل: هل المبلغ الفارغ صفر أم طلب ناقص يُستبعد أم يُعلَّم للمراجعة؟",
      "الأنواع عقد كما في المخطط: cast يحول نصًا رقميًا إلى عدد، لكن نصًا فاسدًا يتحول فراغًا صامتًا في الوضع الافتراضي، فافحص الفراغات بعد التحويل وعدّها. والدالة المعرفة من المستخدم (UDF) بلغة Python صندوق أسود للمحسّن وكلفة تسلسل لكل صف؛ استخدمها آخر ملاذ عندما لا توجد دالة مدمجة، وفضّل دوال F المدمجة دائمًا: أسرع وأوضح وقابلة للتحسين والدفع للمصدر.",
    ],
    explanationEn: [
      "A DataFrame column is not data but an expression describing a per-row computation: F.col(\"amount\") * 1.1 is an expression, F.upper(F.col(\"name\")) is one, and F.when(condition, value).otherwise(other) is a conditional expression. Because expressions are declared to the optimizer, Spark executes them with generated efficient code inside the JVM without leaving to Python per row. This is the shift from 'code that runs' to 'code the engine optimizes'.",
      "Null is an unknown value — not zero, not empty text — with three-valued logic: comparing with null yields null, neither true nor false, so the row silently vanishes from filter. Your tools: isNull/isNotNull to test, fillna to fill a documented default, coalesce for the first non-null among alternatives, dropna to drop by defined criteria. Every null handling is a business decision: is a null amount zero, an incomplete order to exclude, or a flag for review?",
      "Types are a contract as in the schema: cast converts numeric text to a number, but corrupt text silently becomes null by default, so check and count nulls after casting. A Python user-defined function (UDF) is a black box to the optimizer with per-row serialization cost; use it as a last resort when no built-in exists, and always prefer built-in F functions: faster, clearer, optimizable, and pushable to the source.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: تعبيرات تقرأ كجمل",
          en: "From zero: expressions that read like sentences",
        },
        paragraphs: {
          ar: [
            "مثال سهل سطرًا سطرًا على عملاء: (1) جدول فيه اسم ودولة ومبلغ قد يكون فارغًا ونص مبلغ. (2) upper للاسم وtrim لتنظيفه. (3) when لتصنيف المبلغ: كبير فوق 100 وغيره عادي، والفارغ يصنف «غير معروف» صراحة. (4) coalesce لملء الفارغ بصفر موثق للعرض فقط. (5) cast للنص الرقمي. توقع كل صف قبل العرض.",
            "المخرجات متوقعة موثقة. لاحظ صف Lina بمبلغ فارغ: دون معالجة صريحة كان سيختفي من أي مرشح مبلغ، وهنا يظهر مصنفًا ومملوءًا بقرار معلن.",
          ],
          en: [
            "An easy example line by line on customers: (1) table with name, country, possibly-null amount, and amount-as-text. (2) upper and trim the name. (3) when to classify amount: large over 100, else normal, null explicitly 'unknown'. (4) coalesce fills null with a documented zero for display only. (5) cast numeric text. Predict every row before showing.",
            "Output is documented expected output. Note Lina's null amount: without explicit handling she would vanish from any amount filter; here she appears classified and filled by declared decision.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from pyspark.sql import SparkSession, functions as F\nspark = SparkSession.builder.master("local[*]").appName("expr").getOrCreate()\ndf = spark.createDataFrame([\n    (1," sara ","EG",120.0,"120"),(2,"omar","EG",80.0,"80"),\n    (3,"lina","SA",None,"oops")], ["id","name","country","amount","amount_txt"])\nout = df.select(\n    F.upper(F.trim("name")).alias("name"), "country",\n    F.when(F.col("amount").isNull(), "unknown")\n     .when(F.col("amount") > 100, "large").otherwise("normal").alias("tier"),\n    F.coalesce("amount", F.lit(0.0)).alias("amount_filled"),\n    F.col("amount_txt").cast("double").alias("amount_cast"))\nout.show()',
          explanation: {
            ar: "سطرًا سطرًا: (1-4) جدول بفراغ ونص فاسد مقصودين. (5) اسم منظف مكبر. (6-7) تصنيف شرطي يعالج الفراغ أولًا. (8) ملء موثق بصفر. (9) تحويل نص: 120 و80 رقميان وoops تصبح فراغًا صامتًا يجب فحصه.",
            en: "Line by line: (1-4) table with deliberate null and corrupt text. (5) cleaned upper name. (6-7) conditional tier handling null first. (8) documented zero fill. (9) text cast: 120 and 80 numeric, 'oops' silently null — must be checked.",
          },
          expectedOutput:
            "+----+-------+-------+-------------+-----------+\n|name|country|   tier|amount_filled|amount_cast|\n+----+-------+-------+-------------+-----------+\n|SARA|     EG|  large|        120.0|      120.0|\n|OMAR|     EG| normal|         80.0|       80.0|\n|LINA|     SA|unknown|          0.0|       null|\n+----+-------+-------+-------------+-----------+",
        },
      },
      {
        title: {
          ar: "التواريخ والنصوص: دوال مدمجة لا حلقات",
          en: "Dates and strings: built-in functions, not loops",
        },
        paragraphs: {
          ar: [
            "دوال التاريخ المدمجة: to_date لتحويل نص لتاريخ بصيغة معلنة، وyear وmonth وdayofweek للاستخراج، وdatediff للفروق، وdate_add للإزاحة. ودوال النص: split وregexp_replace وsubstring وlength. كلها تعبيرات محسّنة. الخطأ الشائع تحويل التاريخ لنص والمقارنة نصيًا؛ قارن تواريخ كتواريخ لتفهم الحدود والمناطق الزمنية والفراغات.",
            "المنطقة الزمنية (Time Zone) قرار صريح في الطوابع الزمنية: خزّن UTC واعرض محليًا عند الحاجة، ووثّق ذلك؛ نصف أخطاء تقارير «اليوم» حدود زمنية صامتة.",
          ],
          en: [
            "Built-in date functions: to_date with a declared format, year/month/dayofweek extraction, datediff for differences, date_add for shifting. String functions: split, regexp_replace, substring, length. All optimized expressions. A common error is comparing dates as text; compare dates as dates to handle boundaries, time zones, and nulls correctly.",
            "Time zone is an explicit decision for timestamps: store UTC, display local when needed, and document it; half of 'today report' bugs are silent time boundaries.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي أداة لهذا التحويل؟",
            en: "Decision: which tool for this transformation?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "لماذا"],
            en: ["Need", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تصنيف شرطي متعدد الفروع",
                "F.when / otherwise",
                "تعبير معلن يحسّنه المحرك",
              ],
              cellsEn: [
                "Multi-branch conditional classification",
                "F.when / otherwise",
                "Declared expression the engine optimizes",
              ],
            },
            {
              cellsAr: [
                "أول قيمة متاحة من بدائل",
                "F.coalesce",
                "فراغات صريحة بلا حلقات",
              ],
              cellsEn: [
                "First available value among alternatives",
                "F.coalesce",
                "Explicit nulls, no loops",
              ],
            },
            {
              cellsAr: [
                "منطق Python خاص لا دالة مدمجة له",
                "UDF بحذر وتوثيق",
                "صندوق أسود وكلفة تسلسل لكل صف",
              ],
              cellsEn: [
                "Custom Python logic with no built-in",
                "UDF with care and documentation",
                "Black box, per-row serialization cost",
              ],
            },
            {
              cellsAr: [
                "تحويل نص رقمي فاسد محتمل",
                "cast ثم عدّ الفراغات",
                "الفشل الصامت يجب أن يُقاس لا يُخفى",
              ],
              cellsEn: [
                "Possibly corrupt numeric text",
                "cast then count nulls",
                "Silent failure must be measured, not hidden",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مقروئية السلاسل: أسماء وخطوات مسماة",
          en: "Chain readability: names and named steps",
        },
        paragraphs: {
          ar: [
            "سلسلة تحويل من 15 خطوة في تعبير واحد عبء مراجعة؛ قسّمها خطوات مسماة: raw ثم cleaned ثم enriched ثم report، كل خطوة غرض واحد واسم يشرحه. أعد تسمية الأعمدة بـalias وwithColumnRenamed عند الحدود ليقرأ المستهلك أسماء عمل لا أسماء مصدر غامضة. المقروئية ليست تجميلًا؛ إنها سرعة اكتشاف الخطأ عند الثالثة فجرًا.",
            "اختبر كل خطوة بعينة show صغيرة أثناء التطوير، واحذف عروض الفحص أو اجعلها خلف علم تصحيح قبل الإنتاج حتى لا تدفع أفعالًا زائدة.",
          ],
          en: [
            "A 15-step transformation chain in one expression burdens review; split into named steps: raw, cleaned, enriched, report — each one purpose with an explaining name. Rename columns with alias and withColumnRenamed at boundaries so consumers read business names, not cryptic source names. Readability is not decoration; it is error-discovery speed at 3 a.m.",
            "Test each step with a small show during development, and remove inspection displays or gate them behind a debug flag before production so you do not pay extra actions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خطوات مسماة: كل خطوة غرض واحد\ncleaned = df.withColumn("name", F.upper(F.trim("name")))\nenriched = cleaned.withColumn(\n    "tier", F.when(F.col("amount").isNull(), "unknown")\n             .when(F.col("amount") > 100, "large").otherwise("normal"))\nreport = enriched.select("name", "country", "tier")\nreport.show()',
          explanation: {
            ar: "سطرًا سطرًا: (1) تنظيف الاسم. (2-4) إثراء بالتصنيف مع فراغ صريح. (5) اختيار أعمدة التقرير. (6) عرض: SARA كبيرة وOMAR عادية وLINA غير معروفة.",
            en: "Line by line: (1) clean name. (2-4) enrich with tier, explicit null. (5) select report columns. (6) show: SARA large, OMAR normal, LINA unknown.",
          },
          expectedOutput:
            "+----+-------+-------+\n|name|country|   tier|\n+----+-------+-------+\n|SARA|     EG|  large|\n|OMAR|     EG| normal|\n|LINA|     SA|unknown|\n+----+-------+-------+",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الفراغ يختفي بصمت من المرشحات",
            en: "Warning: nulls silently vanish from filters",
          },
          body: {
            ar: "filter(amount > 100) يستبعد الفراغ دون تنبيه. قرر مصير الفراغ صراحة ووثّقه وعدّه.",
            en: "filter(amount > 100) excludes nulls without warning. Decide nulls' fate explicitly, document, and count them.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: UDF Python لما توفره دالة مدمجة",
          en: "Mistake: Python UDF for what a built-in provides",
        },
        body: {
          ar: "كلفة تسلسل لكل صف وصندوق أسود للمحسّن؛ ابحث في دوال F أولًا دائمًا.",
          en: "Per-row serialization cost and optimizer black box; always search F functions first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ملء الفراغ بصفر صامت في حسابات مالية",
          en: "Mistake: silently filling nulls with zero in financial math",
        },
        body: {
          ar: "يغير المتوسطات والمجاميع بقرار مخفي؛ الملء قرار عمل موثق أو استبعاد معلن أو تعليم للمراجعة.",
          en: "It changes averages and totals by hidden decision; filling is a documented business choice, declared exclusion, or review flag.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة التواريخ كنصوص",
          en: "Mistake: comparing dates as text",
        },
        body: {
          ar: "صيغ وحدود ومناطق زمنية تنكسر؛ حوّل لتاريخ وقارن كتاريخ.",
          en: "Formats, boundaries, and time zones break; convert to date and compare as date.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف واملأ بوعي",
          en: "Exercise: classify and fill consciously",
        },
        prompt: {
          ar: "جدول منتجات بسعر قد يكون فارغًا: أضف tier: فارغ=«مراجعة»، فوق 500=«فاخر»، غيره=«عادي»، وعمود price_filled بـcoalesce صفرًا مع تعليق يبرر الملء للعرض فقط.",
          en: "Products table with possibly-null price: add tier — null='review', over 500='premium', else='standard' — and price_filled via coalesce zero with a comment justifying fill for display only.",
        },
        requirements: {
          ar: ["تعبير when يعالج الفراغ أولًا.", "تعليق توثيق لقرار الملء."],
          en: [
            "when expression handling null first.",
            "Documentation comment for the fill decision.",
          ],
        },
        hint: {
          ar: "رتب فروع when من الفراغ إلى الأكبر.",
          en: "Order when branches from null to largest.",
        },
        solution: {
          language: "python",
          code: 'from pyspark.sql import functions as F\nout = df.withColumn("tier",\n    F.when(F.col("price").isNull(), "review")\n     .when(F.col("price") > 500, "premium").otherwise("standard"))\n# الملء للعرض فقط؛ الحسابات المالية تستبعد الفراغ وتعدّه\nout = out.withColumn("price_filled", F.coalesce("price", F.lit(0.0)))',
          explanation: {
            ar: "فراغ معلّم للمراجعة لا مختفٍ، وملء موثق الغرض لا قرار صامت.",
            en: "Null flagged for review, not vanished; fill documented by purpose, not silent.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: افحص فشل التحويل",
          en: "Exercise: audit cast failure",
        },
        prompt: {
          ar: "عمود amount_txt فيه قيم فاسدة. حوّله double وعدّ الصفوف التي صارت فراغًا بينما النص الأصلي غير فارغ، واعرض عينة منها.",
          en: "Column amount_txt contains corrupt values. Cast to double, count rows that became null while original text was non-null, and show a sample.",
        },
        requirements: {
          ar: ["عدّ فشل صريح برقم.", "عينة صفوف فاشلة للفحص."],
          en: [
            "Explicit failure count as a number.",
            "Sample of failed rows for inspection.",
          ],
        },
        hint: {
          ar: "قارن isNotNull الأصلي مع isNull بعد التحويل.",
          en: "Compare original isNotNull with post-cast isNull.",
        },
        solution: {
          language: "python",
          code: 'from pyspark.sql import functions as F\nchecked = df.withColumn("amount_num", F.col("amount_txt").cast("double"))\nfailed = checked.filter(F.col("amount_txt").isNotNull() & F.col("amount_num").isNull())\nprint("cast_failures:", failed.count())\nfailed.show(10)',
          explanation: {
            ar: "الفشل الصامت صار رقمًا وعينة قابلة للمعالجة بدل مفاجأة لاحقة.",
            en: "Silent failure became a number and an inspectable sample instead of a later surprise.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العمود تعبير معلن يحسّنه المحرك؛ دوال F المدمجة أولًا دائمًا.",
      "الفراغ مجهول بمنطق ثلاثي يختفي من المرشحات؛ قرر مصيره صراحة.",
      "cast الفاسد يصير فراغًا صامتًا؛ عدّ الفشل بعد كل تحويل.",
      "UDF Python آخر ملاذ: صندوق أسود وكلفة لكل صف.",
      "خطوات مسماة وأسماء عمل تجعل السلاسل قابلة للمراجعة فجرًا.",
    ],
    takeawaysEn: [
      "A column is a declared expression the engine optimizes; built-in F functions first, always.",
      "Null is unknown with three-valued logic vanishing from filters; decide its fate explicitly.",
      "Corrupt cast becomes silent null; count failures after every cast.",
      "Python UDF is a last resort: black box, per-row cost.",
      "Named steps and business names make chains reviewable at dawn.",
    ],
    glossary: [
      {
        term: "التعبير (Expression)",
        definition: {
          ar: "وصف حساب على صف يفهمه المحسّن وينفذه.",
          en: "Per-row computation description the optimizer understands and executes.",
        },
      },
      {
        term: "الفراغ (Null)",
        definition: {
          ar: "قيمة مجهولة بمنطق ثلاثي لا صفر ولا نص فارغ.",
          en: "Unknown value with three-valued logic, neither zero nor empty text.",
        },
      },
      {
        term: "coalesce",
        definition: {
          ar: "أول قيمة غير فارغة من بدائل مرتبة.",
          en: "First non-null value among ordered alternatives.",
        },
      },
      {
        term: "UDF",
        definition: {
          ar: "دالة معرفة من المستخدم صندوق أسود للمحسّن.",
          en: "User-defined function, a black box to the optimizer.",
        },
      },
      {
        term: "cast",
        definition: {
          ar: "تحويل نوع صريح قد يفشل صامتًا إلى فراغ.",
          en: "Explicit type conversion that may silently fail to null.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# تعبيرات وفراغ صريح (متوقع موثق)\nout=df.select(F.upper(F.trim('name')).alias('name'),F.when(F.col('amount').isNull(),'unknown').when(F.col('amount')>100,'large').otherwise('normal').alias('tier'))\nout.show()",
    quiz: [
      {
        questionAr: "صف مبلغه فارغ ومرشحك amount > 100. ماذا يحدث للصف؟",
        questionEn:
          "A row's amount is null and your filter is amount > 100. What happens?",
        optionsAr: [
          "يُستبعد بصمت لأن المقارنة مع فراغ تعطي فراغًا لا صوابًا",
          "يمر لأن الفراغ يعامل صفرًا كبيرًا، لأن زيادة الموارد وحدها تعالج كل سبب بطء أو خطأ منطقي في الخط",
          "يوقف الوظيفة بخطأ فوري",
          "يتحول مبلغه إلى 100 تلقائيًا",
        ],
        optionsEn: [
          "It is silently excluded because comparison with null yields null, not true",
          "It passes because null acts as a large zero, because adding resources alone fixes every cause of slowness or logic error in the pipeline",
          "It stops the job with an immediate error",
          "Its amount becomes 100 automatically",
        ],
        answer: 0,
        explanationAr: "منطق الفراغ الثلاثي يخفي الصف من المرشح دون تنبيه.",
        explanationEn:
          "Null three-valued logic hides the row from the filter without warning.",
      },
      {
        questionAr: "لماذا تفضّل دالة F مدمجة على UDF Python مكافئة؟",
        questionEn:
          "Why prefer a built-in F function over an equivalent Python UDF?",
        optionsAr: [
          "لأن UDF ممنوعة قانونيًا في Spark، حتى لو أدى ذلك إلى مضاعفة الصفوف أو نشر أرقام غير موثوقة للمستهلكين",
          "لأن المدمجة تعبير معلن يحسّنه المحرك بلا تسلسل لكل صف إلى Python",
          "لأن المدمجة أطول كتابة دائمًا",
          "لأن UDF تعمل على السائق فقط",
        ],
        optionsEn: [
          "Because UDFs are legally banned in Spark, even if that duplicates rows or publishes unreliable numbers to consumers",
          "Because built-ins are declared expressions the engine optimizes without per-row Python serialization",
          "Because built-ins are always longer to write",
          "Because UDFs run only on the driver",
        ],
        answer: 1,
        explanationAr: "إعلان للمحسّن وكلفة أقل ووضوح أعلى.",
        explanationEn: "Optimizer visibility, lower cost, higher clarity.",
      },
      {
        questionAr:
          "حوّلت amount_txt إلى double فصارت قيم فاسدة فراغًا. التصرف المهني؟",
        questionEn:
          "You cast amount_txt to double and corrupt values became null. Professional move?",
        optionsAr: [
          "ملء كل فراغ بأكبر قيمة في العمود",
          "تجاهل الفراغات لأنها قليلة غالبًا",
          "عدّ الفشل وعرض عينة ومعالجة المصدر أو القاعدة بتوثيق",
          "حذف العمود كله فورًا",
        ],
        optionsEn: [
          "Fill every null with the column maximum",
          "Ignore nulls because they are usually few",
          "Count failures, show a sample, fix source or rule with documentation",
          "Delete the whole column immediately",
        ],
        answer: 2,
        explanationAr: "فشل صامت يجب أن يصير رقمًا مقاسًا وقرارًا موثقًا.",
        explanationEn:
          "Silent failure must become a measured number and documented decision.",
      },
      {
        questionAr: "أي تعبير يصنف الفراغ صراحة قبل الفروع الرقمية؟",
        questionEn:
          "Which expression classifies null explicitly before numeric branches?",
        optionsAr: [
          "F.when(amount > 100, 'large').otherwise('normal') فقط",
          "F.coalesce(amount, 999) ثم تصنيف",
          "حذف كل فراغ قبل التصنيف دائمًا",
          "F.when(amount.isNull(),'unknown').when(amount>100,'large').otherwise('normal')",
        ],
        optionsEn: [
          "Only F.when(amount > 100, 'large').otherwise('normal')",
          "F.coalesce(amount, 999) then classify",
          "Always delete every null before classifying",
          "F.when(amount.isNull(),'unknown').when(amount>100,'large').otherwise('normal')",
        ],
        answer: 3,
        explanationAr: "فرع فراغ أول صريح يمنع اختفاءه في otherwise مضللة.",
        explanationEn:
          "An explicit first null branch prevents it vanishing into a misleading otherwise.",
      },
    ],
  },
  {
    slug: "spark-sql-catalyst-tungsten",
    titleAr: "Spark SQL ومحسّنا Catalyst وTungsten",
    titleEn: "Spark SQL and the Catalyst and Tungsten Optimizers",
    summaryAr:
      "تكتب SQL أو DataFrame API فيصلان إلى الخطة نفسها: Catalyst يحسّن منطقيًا وفيزيائيًا، وTungsten يولد كودًا ويدير ذاكرة بفعالية. تتعلم قراءة explain واختيار الواجهة دون خرافات أداء.",
    summaryEn:
      "Write SQL or DataFrame API and both reach the same plan: Catalyst optimizes logically and physically, Tungsten generates code and manages memory efficiently. Learn to read explain and choose an API without performance myths.",
    duration: "75 دقيقة",
    source: "https://spark.apache.org/docs/latest/sql-programming-guide.html",
    prerequisitesAr: [
      "واجهة DataFrame والتعبيرات والفراغات.",
      "أساسيات SQL: SELECT وWHERE وGROUP BY وJOIN.",
    ],
    prerequisitesEn: [
      "DataFrame API, expressions, and nulls.",
      "SQL basics: SELECT, WHERE, GROUP BY, JOIN.",
    ],
    objectivesAr: [
      "كتابة الاستعلام نفسه بـSQL وبـDataFrame API وإثبات تكافؤهما.",
      "شرح مراحل Catalyst: تحليل وتحسين منطقي وفيزيائي وتوليد كود.",
      "شرح دور Tungsten: ذاكرة وكود مولد وتنفيذ واعٍ بالعتاد.",
      "قراءة explain: مسح ومرشحات مدفوعة وتبادل خلط ونوع ربط.",
      "اختيار SQL أو API حسب الفريق والمقروئية لا خرافة السرعة.",
    ],
    objectivesEn: [
      "Write the same query in SQL and DataFrame API and prove equivalence.",
      "Explain Catalyst stages: analysis, logical and physical optimization, code generation.",
      "Explain Tungsten: memory, generated code, hardware-aware execution.",
      "Read explain: scan, pushed filters, shuffle exchange, join type.",
      "Choose SQL or API by team and readability, not speed myths.",
    ],
    explanationAr: [
      "Spark SQL وحدة تجعل الجداول قابلة للاستعلام بـSQL عبر عروض مؤقتة (Temporary Views) أو جداول كتالوج، وتشارك DataFrame API محرك التنفيذ نفسه. اكتب بأيهما شئت؛ الخطة الفيزيائية غالبًا واحدة. الاختيار مهارة فريق ومقروئية واختبار، لا سرعة سحرية. من يعرف SQL بعمق سيجد Spark SQL بيتًا مألوفًا بجداول موزعة خلف الستار.",
      "محسّن Catalyst يمر بمراحل: تحليل (Analysis) يربط الأسماء بالمخطط ويكشف الأخطاء، وتحسين منطقي (Logical Optimization) يعيد كتابة الخطة: دفع المرشحات، وحذف الأعمدة غير اللازمة، وتبسيط التعبيرات، ثم تخطيط فيزيائي (Physical Planning) يختار خوارزميات الربط والتجميع ومواضع الخلط، ثم توليد كود (Code Generation) ضمن Tungsten. كل مرحلة تراها في explain موسعًا إن طلبته.",
      "Tungsten طبقة التنفيذ الواعية بالعتاد: تمثيل ذاكري مضغوط خارج كومة JVM المعتادة يقلل ضغط جمع القمامة، وكود Java مولد لدمج عمليات كثيرة في حلقة واحدة ضيقة بدل استدعاءات متسلسلة، وتنفيذ متجهي (Vectorized) دفعات صفوف في قراءات Parquet. أنت لا تكتب Tungsten؛ أنت تمكّنه بكتابة تعبيرات معلنة ومخططات صريحة وتجنب UDF الغامضة.",
    ],
    explanationEn: [
      "Spark SQL lets you query tables with SQL through temporary views or catalog tables, sharing the same execution engine as the DataFrame API. Write either way; the physical plan is usually identical. The choice is team skill, readability, and testing — not magic speed. Deep SQL users will find Spark SQL a familiar home with distributed tables behind the curtain.",
      "The Catalyst optimizer passes through stages: analysis binds names to schema and catches errors; logical optimization rewrites the plan — pushing filters, pruning unneeded columns, simplifying expressions; physical planning chooses join and aggregation algorithms and shuffle placement; then code generation within Tungsten. Each stage appears in extended explain if you ask.",
      "Tungsten is the hardware-aware execution layer: compact off-heap memory representation reducing garbage-collection pressure, generated Java code fusing many operations into one tight loop instead of chained calls, and vectorized batch execution in Parquet reads. You do not write Tungsten; you enable it by writing declared expressions, explicit schemas, and avoiding opaque UDFs.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: الاستعلام نفسه بوجهين",
          en: "From zero: the same query with two faces",
        },
        paragraphs: {
          ar: [
            "مثال سهل سطرًا سطرًا: (1) جدول طلبات وعرض مؤقت باسم orders. (2) SQL يجمع إيراد المكتملة حسب الدولة. (3) DataFrame API يفعل الشيء نفسه. (4) قارن explain للاثنين وسترى خطة فيزيائية متقاربة جدًا. الناتج EG=200 وSA=200 كما في مشروع الوحدة الأولى.",
            "المخرجات متوقعة موثقة. جرّب تغيير شرط الحالة في الوجهين وتوقع الناتج؛ التكافؤ يعني أن مهارة SQL التي تعرفها تنتقل معك كاملة.",
          ],
          en: [
            "An easy example line by line: (1) orders table and temporary view named orders. (2) SQL aggregates completed revenue by country. (3) DataFrame API does the same. (4) Compare both explains and see near-identical physical plans. Result EG=200, SA=200 as in the unit-one project.",
            "Output is documented expected output. Change the status condition in both faces and predict; equivalence means your SQL skill transfers fully.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from pyspark.sql import SparkSession, functions as F\nspark = SparkSession.builder.master("local[*]").appName("sql").getOrCreate()\norders = spark.createDataFrame([\n    (1,"EG",120.0,"completed"),(2,"EG",80.0,"completed"),\n    (3,"SA",200.0,"completed"),(4,"SA",50.0,"cancelled")],\n    ["id","country","amount","status"])\norders.createOrReplaceTempView("orders")\n# وجه SQL\nspark.sql("""SELECT country, SUM(amount) AS revenue FROM orders\n             WHERE status=\'completed\' GROUP BY country""").show()\n# وجه DataFrame API: الخطة نفسها تقريبًا\n(orders.filter(F.col("status")=="completed")\n       .groupBy("country").agg(F.sum("amount").alias("revenue")).show())',
          explanation: {
            ar: "سطرًا سطرًا: (1-5) جدول وعرض مؤقت. (6-7) استعلام SQL مألوف. (8-9) مكافئ API. الناتجان متطابقان؛ اختلاف الكتابة لا يعني اختلاف المحرك.",
            en: "Line by line: (1-5) table and temporary view. (6-7) familiar SQL query. (8-9) API equivalent. Identical results; different writing does not mean different engine.",
          },
          expectedOutput:
            "+-------+-------+\n|country|revenue|\n+-------+-------+\n|     EG|  200.0|\n|     SA|  200.0|\n+-------+-------+   (both faces)",
        },
      },
      {
        title: {
          ar: "قراءة explain: فاتورة الخطة بندًا بندًا",
          en: "Reading explain: the plan bill item by item",
        },
        paragraphs: {
          ar: [
            "ابحث في الخطة الفيزيائية عن: Scan ومرشحاته المدفوعة (PushedFilters) تعني قراءة أقل من المصدر، وExchange تعني خلطًا، وBroadcastExchange تعني بث جدول صغير، ونوع الربط (BroadcastHashJoin أو SortMergeJoin) قرار كلفة، وHashAggregate تجميع ذاكري فعال. اقرأ من الأسفل للأعلى: مصدر ثم مرشح ثم تبادل ثم تجميع نهائي.",
            "explain(True) يعرض المراحل كلها من منطقية غير محللة إلى فيزيائية؛ استخدمه عند لغز تحسين، وexplain العادي للفحص اليومي السريع.",
          ],
          en: [
            "In the physical plan look for: Scan with pushed filters meaning less source reading, Exchange meaning shuffle, BroadcastExchange meaning a small table broadcast, join type (BroadcastHashJoin or SortMergeJoin) as a cost decision, and HashAggregate as efficient in-memory aggregation. Read bottom-up: source, filter, exchange, final aggregation.",
            "explain(True) shows all stages from unresolved logical to physical; use it for optimization puzzles, plain explain for quick daily checks.",
          ],
        },
        table: {
          title: {
            ar: "قرار: SQL أم DataFrame API؟",
            en: "Decision: SQL or DataFrame API?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "فريق محللين يتقن SQL والتقارير استعلامات",
                "Spark SQL",
                "مقروئية ومهارة موجودة وخطة واحدة",
              ],
              cellsEn: [
                "Analyst team fluent in SQL, report-style queries",
                "Spark SQL",
                "Readability, existing skill, same plan",
              ],
            },
            {
              cellsAr: [
                "خط برمجي بشروط ديناميكية واختبارات وحدة",
                "DataFrame API",
                "تركيب برمجي وفحص أنواع ومقروئية كود",
              ],
              cellsEn: [
                "Programmatic pipeline with dynamic conditions and unit tests",
                "DataFrame API",
                "Programmatic composition, type checks, code readability",
              ],
            },
            {
              cellsAr: [
                "منطق معقد متداخل يصعب في SQL واحدة",
                "API بخطوات مسماة أو CTEs",
                "تقسيم مسمى يهزم وحشًا واحدًا في أي لغة",
              ],
              cellsEn: [
                "Complex nested logic hard in one SQL",
                "API named steps or CTEs",
                "Named decomposition beats one monster in any language",
              ],
            },
            {
              cellsAr: [
                "ظن أن أحدهما أسرع سحريًا دائمًا",
                "قارن explain وقياسًا فعليًا",
                "المحرك واحد؛ الخطة والبيانات يقرران",
              ],
              cellsEn: [
                "Believing one is magically always faster",
                "Compare explain and real measurement",
                "One engine; plan and data decide",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تمكين المحسّن: ما تكتبه يحدد ما يستطيع",
          en: "Enabling the optimizer: what you write bounds what it can do",
        },
        paragraphs: {
          ar: [
            "المحسّن قوي لكنه ليس قارئ أفكار: مرشح داخل UDF غامضة لا يُدفع للمصدر، وعمود بلا نوع واضح يمنع تمثيلًا فعالًا، وربط بمفاتيح نصية فوضوية يمنع اختيارات ذكية. اكتب تعبيرات معلنة ومخططات صريحة ومفاتيح نظيفة، واترك لـCatalyst إعادة الترتيب والاختيار. أنت تعلن «ماذا» وهو يقرر «كيف» بمعلومات إحصائية أحيانًا.",
            "إحصاءات الجداول (Statistics) تساعد المحسّن على تقدير أحجام الربط؛ في الكتالوجات الحديثة تُجمع وتُحدث. خطة سيئة رغم كود سليم قد تعني إحصاءات غائبة أو قديمة، فافحص قبل لوم الكود.",
          ],
          en: [
            "The optimizer is strong but not a mind reader: a filter inside an opaque UDF cannot push to the source, an untyped column blocks efficient representation, and messy text join keys block smart choices. Write declared expressions, explicit schemas, and clean keys, and leave reordering and choice to Catalyst. You declare 'what'; it decides 'how', sometimes with statistics.",
            "Table statistics help the optimizer estimate join sizes; modern catalogs collect and refresh them. A bad plan despite sound code may mean missing or stale statistics — check before blaming code.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خطة موسعة: مراحل Catalyst كلها عند الحاجة\nq = spark.sql("SELECT country, SUM(amount) AS revenue FROM orders "\n              "WHERE status=\'completed\' GROUP BY country")\nq.explain(True)  # منطقية ثم محسّنة ثم فيزيائية',
          explanation: {
            ar: "سطرًا سطرًا: (1-2) استعلام تجميع بمرشح. (3) explain موسع يعرض إعادة كتابة Catalyst مرحلة مرحلة؛ ابحث عن دفع المرشح وحذف الأعمدة.",
            en: "Line by line: (1-2) filtered aggregation query. (3) extended explain shows Catalyst rewriting stage by stage; look for filter pushdown and column pruning.",
          },
          expectedOutput:
            "== Parsed Logical Plan == ...\n== Optimized Logical Plan ==\nAggregate [country], [country, sum(amount) AS revenue]\n+- Filter (status = completed)\n   +- Relation orders [id,country,amount,status]\n== Physical Plan ==\n*(2) HashAggregate ... +- Exchange hashpartitioning(country, 200) ...\n(documented expected shape; details vary by version)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قارن explain قبل الجدال عن السرعة",
            en: "Tip: compare explain before arguing about speed",
          },
          body: {
            ar: "إن اختلفت خطتان فالفرق مرئي في explain؛ إن تطابقتا فالجدال عن ذوق كتابة لا أداء.",
            en: "If plans differ, the difference is visible in explain; if identical, the argument is writing taste, not performance.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خرافة أن SQL أسرع أو API أسرع دائمًا",
          en: "Mistake: the myth that SQL or API is always faster",
        },
        body: {
          ar: "محرك وخطة واحدة غالبًا؛ قارن explain وقس فعليًا بدل ترديد خرافات.",
          en: "Usually one engine and plan; compare explain and measure instead of repeating myths.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء المنطق في UDF ثم لوم المحسّن",
          en: "Mistake: hiding logic in a UDF then blaming the optimizer",
        },
        body: {
          ar: "الصندوق الأسود لا يُدفع ولا يُعاد ترتيبه؛ عبّر بدوال مدمجة معلنة.",
          en: "A black box cannot be pushed or reordered; express with declared built-ins.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة explain من الأعلى وتجاهل المسح",
          en: "Mistake: reading explain top-down and ignoring the scan",
        },
        body: {
          ar: "الكلفة تبدأ من المصدر: مرشحات مدفوعة وأعمدة مقروءة؛ اقرأ من الأسفل.",
          en: "Cost starts at the source: pushed filters and columns read; read bottom-up.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ترجم بين الوجهين",
          en: "Exercise: translate between faces",
        },
        prompt: {
          ar: "ترجم إلى DataFrame API: SELECT country, COUNT(*) AS n FROM orders WHERE amount > 60 GROUP BY country. واحسب المتوقع: EG صفان (120 و80) وSA صف (200) بعد استبعاد 50.",
          en: "Translate to DataFrame API: SELECT country, COUNT(*) AS n FROM orders WHERE amount > 60 GROUP BY country. Hand-expected: EG two rows (120, 80), SA one (200) after excluding 50.",
        },
        requirements: {
          ar: ["كود API مكافئ تمامًا.", "متوقع مكتوب ومطابق."],
          en: [
            "Fully equivalent API code.",
            "Written expected matching output.",
          ],
        },
        hint: {
          ar: "WHERE تصير filter وGROUP BY تصير groupBy وCOUNT تصير agg count.",
          en: "WHERE becomes filter, GROUP BY becomes groupBy, COUNT becomes agg count.",
        },
        solution: {
          language: "python",
          code: 'from pyspark.sql import functions as F\n(orders.filter(F.col("amount") > 60)\n       .groupBy("country").agg(F.count("*").alias("n")).show())  # EG=2 SA=1',
          explanation: {
            ar: "ترجمة حرفية البنية لأن المحرك والخطة واحد.",
            en: "Structural literal translation because engine and plan are one.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اقرأ خطة واحكم",
          en: "Exercise: read a plan and judge",
        },
        prompt: {
          ar: "خطة فيها Scan بلا مرشحات مدفوعة رغم WHERE على تاريخ، وExchange قبل تجميع، وSortMergeJoin لجدول صغير. اذكر ثلاث ملاحظات وتصرفًا لكل.",
          en: "A plan shows Scan with no pushed filters despite a date WHERE, an Exchange before aggregation, and SortMergeJoin for a small table. Give three observations and an action each.",
        },
        requirements: {
          ar: [
            "ملاحظة وتصرف لكل بند.",
            "تمييز الطبيعي من المشبوه: Exchange قبل تجميع طبيعي غالبًا.",
          ],
          en: [
            "Observation and action per item.",
            "Distinguish normal from suspicious: Exchange before aggregation is usually normal.",
          ],
        },
        hint: {
          ar: "اسأل: هل المصدر يدعم الدفع؟ هل الجدول الصغير يستحق بثًا؟",
          en: "Ask: does the source support pushdown? Does the small table deserve broadcast?",
        },
        solution: {
          language: "bash",
          code: "cat > plan.txt <<'EOF'\nno pushdown -> check format/partitioning; filter may read all\nExchange before agg -> normal shuffle by group key\nSortMergeJoin small table -> consider broadcast hint/threshold\nEOF\ncat plan.txt",
          explanation: {
            ar: "قراءة خطة ناضجة تميز الكلفة الطبيعية من القابلة للإصلاح.",
            en: "Mature plan reading separates natural cost from fixable cost.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SQL وDataFrame API وجهان لمحرك وخطة واحدة غالبًا.",
      "Catalyst: تحليل وتحسين منطقي وتخطيط فيزيائي وتوليد كود.",
      "Tungsten: ذاكرة مضغوطة وكود مولد وتنفيذ متجهي.",
      "explain فاتورة الخطة: مسح مدفوع وخلط ونوع ربط من الأسفل.",
      "مكّن المحسّن بتعبيرات معلنة ومخططات صريحة ومفاتيح نظيفة.",
    ],
    takeawaysEn: [
      "SQL and DataFrame API are two faces of usually one engine and plan.",
      "Catalyst: analysis, logical optimization, physical planning, code generation.",
      "Tungsten: compact memory, generated code, vectorized execution.",
      "explain is the plan bill: pushed scan, shuffle, join type, read bottom-up.",
      "Enable the optimizer with declared expressions, explicit schemas, clean keys.",
    ],
    glossary: [
      {
        term: "Catalyst",
        definition: {
          ar: "محسّن Spark SQL المنطقي والفيزيائي.",
          en: "Spark SQL's logical and physical optimizer.",
        },
      },
      {
        term: "Tungsten",
        definition: {
          ar: "طبقة تنفيذ واعية بالعتاد: ذاكرة وكود مولد.",
          en: "Hardware-aware execution layer: memory and generated code.",
        },
      },
      {
        term: "دفع المرشحات (Predicate Pushdown)",
        definition: {
          ar: "تنفيذ المرشح عند المصدر لتقليل القراءة.",
          en: "Executing the filter at the source to reduce reading.",
        },
      },
      {
        term: "العرض المؤقت (Temporary View)",
        definition: {
          ar: "اسم SQL لجدول DataFrame في الجلسة.",
          en: "SQL name for a DataFrame table within the session.",
        },
      },
      {
        term: "explain",
        definition: {
          ar: "عرض خطة التنفيذ قبل دفع كلفتها.",
          en: "Showing the execution plan before paying its cost.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# وجهان خطة واحدة (متوقع موثق)\nspark.sql(\"SELECT country,SUM(amount) revenue FROM orders WHERE status='completed' GROUP BY country\").show()\norders.filter(F.col('status')=='completed').groupBy('country').agg(F.sum('amount').alias('revenue')).show()",
    quiz: [
      {
        questionAr:
          "استعلام SQL ومكافئه API أعطيا explain فيزيائيًا متطابقًا. الاستنتاج؟",
        questionEn:
          "SQL query and its API equivalent gave identical physical explain. Conclusion?",
        optionsAr: [
          "الأداء واحد غالبًا والاختيار مقروئية فريق",
          "أحدهما أسرع سحريًا رغم تطابق الخطة",
          "يجب حذف أحدهما من الكود فورًا",
          "الخطة لا علاقة لها بالأداء",
        ],
        optionsEn: [
          "Performance is usually equal; choice is team readability",
          "One is magically faster despite identical plan",
          "One must be deleted from code immediately",
          "Plan has no relation to performance",
        ],
        answer: 0,
        explanationAr: "خطة واحدة ومحرك واحد يعنيان أداء واحدًا غالبًا.",
        explanationEn: "One plan and one engine usually mean one performance.",
      },
      {
        questionAr:
          "أي مرحلة Catalyst تدفع المرشحات وتحذف الأعمدة غير اللازمة؟",
        questionEn:
          "Which Catalyst stage pushes filters and prunes unneeded columns?",
        optionsAr: [
          "التحليل وربط الأسماء فقط، لأن الإعداد الافتراضي وحده يكفي دائمًا بلا ضبط أو مراقبة",
          "التحسين المنطقي وإعادة كتابة الخطة",
          "توليد الكود النهائي وحده",
          "جمع قمامة JVM",
        ],
        optionsEn: [
          "Analysis and name binding only, because the default setting alone always suffices without tuning or monitoring",
          "Logical optimization and plan rewriting",
          "Final code generation alone",
          "JVM garbage collection",
        ],
        answer: 1,
        explanationAr:
          "إعادة الكتابة المنطقية تقلل العمل قبل اختيار الخوارزميات الفيزيائية.",
        explanationEn:
          "Logical rewriting reduces work before physical algorithm choice.",
      },
      {
        questionAr: "في explain رأيت Exchange قبل تجميع نهائي. معناه غالبًا؟",
        questionEn:
          "In explain you see Exchange before final aggregation. Usually meaning?",
        optionsAr: [
          "بث جدول صغير لكل منفذ حتمًا",
          "خطأ فادح يجب إيقاف الوظيفة عنده، مع تجاهل الانحراف والخلط وحدود ذاكرة المنفذين والسائق",
          "خلط شبكي لإعادة توزيع البيانات حسب مفتاح التجميع",
          "كتابة النتيجة إلى القرص",
        ],
        optionsEn: [
          "Certainly broadcasting a small table to every executor",
          "Fatal error requiring job stop, while ignoring skew, shuffle, and executor and driver memory limits",
          "Network shuffle redistributing data by aggregation key",
          "Writing the result to disk",
        ],
        answer: 2,
        explanationAr: "Exchange علامة خلط وحد مرحلة؛ طبيعي قبل تجميع موزع.",
        explanationEn:
          "Exchange marks shuffle and stage boundary; normal before distributed aggregation.",
      },
      {
        questionAr: "كيف تمكّن Tungsten عمليًا ككاتب كود؟",
        questionEn: "How do you practically enable Tungsten as a code writer?",
        optionsAr: [
          "كتابة كود Java مولد بيدك دائمًا، في التطوير والإنتاج والتدفق والدفعات على حد سواء دائمًا",
          "تعطيل المحسّن ليتفرغ Tungsten",
          "استخدام UDF غامضة لكل عملية",
          "تعبيرات معلنة ومخططات صريحة ودوال مدمجة بدل صناديق سوداء",
        ],
        optionsEn: [
          "Always hand-writing generated Java code, in development, production, streaming, and batch alike, always",
          "Disabling the optimizer to free Tungsten",
          "Using opaque UDFs for every operation",
          "Declared expressions, explicit schemas, built-ins instead of black boxes",
        ],
        answer: 3,
        explanationAr: "الإعلان للمحرك يتيح توليد كود وذاكرة فعالين.",
        explanationEn:
          "Declaring to the engine enables generated code and efficient memory.",
      },
    ],
  },
  {
    slug: "partitioning-and-shuffle",
    titleAr: "التقسيم والخلط: قلب أداء Spark النابض",
    titleEn: "Partitioning and Shuffle: Spark's Beating Performance Heart",
    summaryAr:
      "كم قسمًا؟ وبأي مفتاح؟ ومتى يحدث الخلط المكلف؟ تتعلم repartition وcoalesce، وإعداد أقسام الخلط، وتوازن الأحجام، وقراءة أعراض التقسيم السيئ قبل أن يخنق وظيفتك.",
    summaryEn:
      "How many partitions? By which key? When does expensive shuffle happen? Learn repartition and coalesce, shuffle partition settings, size balance, and reading symptoms of bad partitioning before it chokes your job.",
    duration: "80 دقيقة",
    source: "https://spark.apache.org/docs/latest/sql-performance-tuning.html",
    prerequisitesAr: [
      "مراحل ومهام وحدود خلط من الوحدة الأولى.",
      "تجميع وربط كمفهومين يسببان خلطًا.",
    ],
    prerequisitesEn: [
      "Stages, tasks, and shuffle boundaries from unit one.",
      "Aggregation and join as shuffle-causing concepts.",
    ],
    objectivesAr: [
      "شرح علاقة الأقسام بالمهام والتوازي وحجم المهمة.",
      "التمييز بين repartition بخلط كامل وcoalesce بدمج أرخص.",
      "ضبط spark.sql.shuffle.partitions بوعي لا برقم محفوظ.",
      "تقدير حجم القسم المستهدف من حجم البيانات وعدد الأنوية.",
      "تشخيص أعراض: مهام صغيرة كثيرة أو مهمة عملاقة واحدة.",
    ],
    objectivesEn: [
      "Explain partitions' relation to tasks, parallelism, and task size.",
      "Distinguish repartition with full shuffle from cheaper coalesce merging.",
      "Tune spark.sql.shuffle.partitions consciously, not by memorized number.",
      "Estimate target partition size from data volume and core count.",
      "Diagnose symptoms: many tiny tasks or one giant task.",
    ],
    explanationAr: [
      "القسم (Partition) قطعة بيانات تعالجها مهمة واحدة؛ عدد الأقسام يحدد التوازي الأقصى وحجم كل مهمة. أقسام قليلة عملاقة: أنوية خاملة ومهام طويلة وذاكرة مضغوطة وانسكاب للقرص (Spill). أقسام كثيرة صغيرة: عبء جدولة وملفات صغيرة وخلط متفتت. الهدف توازن: مهام بثوانٍ إلى دقائق وحجم قسم غالبًا بعشرات إلى مئات الميغابايت حسب العمل، لا رقم مقدس واحد.",
      "الخلط (Shuffle) إعادة توزيع البيانات عبر الشبكة حسب مفتاح، يحدث في groupBy وjoin وorderBy وrepartition. كلفته: كتابة وسيطة وقراءة شبكية وانتظار أبطأ مهمة. تقليله فن الأداء الأول: رشّح مبكرًا، وقلل الأعمدة، وبث الصغير بدل خلط الكبير، واجمع جزئيًا قبل الخلط (يفعله Spark تلقائيًا في تجميعات كثيرة). كل خلط تتجنبه ربح صافٍ.",
      "أدواتك: repartition(n) يعيد التوزيع بخلط كامل لتوازن أو عدد جديد، وrepartition(عمود) يوزع بمفتاح فيفيد ربطًا أو كتابة مقسمة لاحقة، وcoalesce(n) يدمج أقسامًا بلا خلط كامل لتقليل العدد رخيصًا لكنه قد يترك عدم توازن. وإعداد spark.sql.shuffle.partitions افتراضيه 200: مناسب لبيانات متوسطة، مفرط لصغيرة وخانق لضخمة؛ والتقسيم التكيفي (AQE) في Spark الحديث يدمج أقسام الخلط الصغيرة تلقائيًا.",
    ],
    explanationEn: [
      "A partition is a data chunk one task processes; partition count sets maximum parallelism and each task's size. Few giant partitions: idle cores, long tasks, pressured memory, disk spill. Many tiny partitions: scheduling overhead, small files, fragmented shuffle. The goal is balance: tasks of seconds to minutes and partition sizes often tens to hundreds of MB depending on work — no single sacred number.",
      "Shuffle is redistributing data over the network by key, occurring in groupBy, join, orderBy, and repartition. Its cost: intermediate writes, network reads, waiting for the slowest task. Reducing it is performance art number one: filter early, trim columns, broadcast the small instead of shuffling the large, and partially aggregate before shuffle (Spark does this automatically in many aggregations). Every shuffle avoided is pure profit.",
      "Your tools: repartition(n) redistributes with full shuffle for balance or a new count; repartition(column) distributes by key, helping later joins or partitioned writes; coalesce(n) merges partitions without full shuffle to reduce count cheaply but may leave imbalance. The spark.sql.shuffle.partitions setting defaults to 200: fine for medium data, excessive for small, choking for huge; Adaptive Query Execution (AQE) in modern Spark merges small shuffle partitions automatically.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: عدّ الأقسام وغيّرها وراقب",
          en: "From zero: count partitions, change them, observe",
        },
        paragraphs: {
          ar: [
            "مثال سهل سطرًا سطرًا: (1) جدول أرقام 10000 صف. (2) اطبع عدد أقسامه. (3) repartition إلى 8 واطبع. (4) coalesce إلى 2 واطبع. (5) عدّ الصفوف بعد كل تغيير: البيانات ثابتة والتوزيع يتغير. لاحظ أن repartition خلط مكلف نسبيًا وcoalesce دمج أرخص.",
            "المخرجات متوقعة موثقة وقد يختلف العدد الابتدائي بأنوية جهازك. جرّب repartition(1) وفكر: مهمة واحدة لكل شيء، توازٍ صفر، لماذا قد يريده أحد لملف خروج صغير واحد فقط؟",
          ],
          en: [
            "An easy example line by line: (1) number table of 10,000 rows. (2) print its partition count. (3) repartition to 8 and print. (4) coalesce to 2 and print. (5) count rows after each change: data constant, distribution changes. Notice repartition is a relatively expensive shuffle, coalesce a cheaper merge.",
            "Output is documented expected output; initial count may vary with your cores. Try repartition(1) and think: one task for everything, zero parallelism — why might someone want it only for one small output file?",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from pyspark.sql import SparkSession\nspark = SparkSession.builder.master("local[*]").appName("parts").getOrCreate()\ndf = spark.range(0, 10000)\nprint("initial", df.rdd.getNumPartitions())\ndf8 = df.repartition(8)   # خلط كامل لتوازن جديد\nprint("repartition8", df8.rdd.getNumPartitions(), df8.count())\ndf2 = df8.coalesce(2)     # دمج أرخص بلا خلط كامل\nprint("coalesce2", df2.rdd.getNumPartitions(), df2.count())',
          explanation: {
            ar: "سطرًا سطرًا: (1-2) جلسة وجدول أرقام. (3) أقسام ابتدائية بأنوية الجهاز. (4-5) إعادة تقسيم 8 بخلط وعدّ ثابت 10000. (6-7) دمج لقسمين وعدّ ثابت؛ التوزيع تغير والبيانات لا.",
            en: "Line by line: (1-2) session and number table. (3) initial partitions by machine cores. (4-5) repartition to 8 with shuffle, count still 10000. (6-7) coalesce to 2, count constant; distribution changed, data did not.",
          },
          expectedOutput:
            "initial 8   (example; depends on cores)\nrepartition8 8 10000\ncoalesce2 2 10000",
        },
      },
      {
        title: {
          ar: "حساب عدد الأقسام من الحجم والأنوية",
          en: "Computing partition count from size and cores",
        },
        paragraphs: {
          ar: [
            "تقدير عملي: بيانات خلط 40 غيغابايت وحجم قسم مستهدف 128 ميغابايت يعني نحو 320 قسمًا. وبأنوية كلية 80، هذا 4 موجات مهام متوازنة. بيانات 400 ميغابايت بنفس الهدف تعني 3 أقسام فقط، وإعداد 200 الافتراضي يفتتها لمهام تافهة. الرقم يشتق من حجمك وعتادك ومهلتك، ويُراجع من واجهة Spark: أزمنة مهام وانسكاب وخلط مقروء ومكتوب.",
            "التقسيم التكيفي AQE يخفف التخمين: يدمج أقسام خلط صغيرة، ويبدل ربطًا لبث إن صغر طرف فعليًا، ويقسم أقسامًا منحرفة. فعّله وافهمه، لكنه لا يصلح تقسيم مصدر كارثيًا أو مفتاحًا ساخنًا متطرفًا وحده.",
          ],
          en: [
            "Practical estimate: 40 GB shuffle data with 128 MB target partition size means about 320 partitions. With 80 total cores, that is 4 waves of balanced tasks. 400 MB data at same target means only 3 partitions, and the default 200 shreds it into trivial tasks. The number derives from your size, hardware, and deadline, reviewed in the Spark UI: task times, spill, shuffle read/write.",
            "Adaptive Query Execution (AQE) softens guessing: it merges small shuffle partitions, switches joins to broadcast if a side turns out small, and splits skewed partitions. Enable and understand it, but it alone does not fix catastrophic source partitioning or an extreme hot key.",
          ],
        },
        table: {
          title: {
            ar: "قرار: repartition أم coalesce أم اترك؟",
            en: "Decision: repartition, coalesce, or leave?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "لماذا"],
            en: ["Situation", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أقسام قليلة عملاقة وأنوية خاملة",
                "repartition لعدد أكبر",
                "خلط كامل يشتري توازيًا وتوازنًا",
              ],
              cellsEn: [
                "Few giant partitions, idle cores",
                "repartition to larger count",
                "Full shuffle buys parallelism and balance",
              ],
            },
            {
              cellsAr: [
                "أقسام كثيرة صغيرة قبل كتابة",
                "coalesce لعدد أقل",
                "دمج رخيص يقلل ملفات صغيرة بلا خلط كامل",
              ],
              cellsEn: [
                "Many tiny partitions before write",
                "coalesce to smaller count",
                "Cheap merge reduces small files without full shuffle",
              ],
            },
            {
              cellsAr: [
                "ربط أو كتابة مقسمة بمفتاح قادم",
                "repartition(مفتاح)",
                "توزيع بالمفتاح يخدم الخطوة التالية",
              ],
              cellsEn: [
                "Upcoming key join or partitioned write",
                "repartition(key)",
                "Key distribution serves the next step",
              ],
            },
            {
              cellsAr: [
                "توازن جيد وأزمنة مهام متقاربة",
                "اترك كما هو",
                "كل إعادة تقسيم خلط تدفع ثمنه",
              ],
              cellsEn: [
                "Good balance, similar task times",
                "Leave as is",
                "Every repartitioning is a shuffle you pay for",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أعراض التقسيم السيئ في واجهة Spark",
          en: "Bad-partitioning symptoms in the Spark UI",
        },
        paragraphs: {
          ar: [
            "مهام بمللي ثانية وعددها آلاف: تفتيت وعبء جدولة. مهمة واحدة بعشرات الدقائق وباقيها ثوانٍ: انحراف أو قسم عملاق. انسكاب (Spill) كبير للقرص: ذاكرة مهمة لا تتسع لقسمها أو تجميعها. خلط مقروء ضخم مقارنة بالمدخل: أعمدة زائدة أو ربط يضخم الصفوف. كل عرض له علاج مختلف؛ لا تعالج كل بطء بزيادة منفذين.",
            "قارن توزيع أزمنة المهام: الوسيط مقابل الأقصى. فجوة كبيرة تعني عدم توازن، وتقارب مع بطء عام يعني حجمًا أو خلطًا أو موارد. التشخيص قبل الدواء قاعدة الدرس كله.",
          ],
          en: [
            "Millisecond tasks numbering thousands: fragmentation and scheduling overhead. One task of tens of minutes while others take seconds: skew or a giant partition. Large disk spill: task memory cannot hold its partition or aggregation. Shuffle read huge versus input: excess columns or a row-multiplying join. Each symptom has a different cure; do not treat every slowness with more executors.",
            "Compare task-time distribution: median versus maximum. A large gap means imbalance; uniform slowness means volume, shuffle, or resources. Diagnosis before medicine is this lesson's whole rule.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقدير أقسام من حجم الخلط وحجم القسم المستهدف (Python خالصة)\ndef suggest_partitions(shuffle_gb, target_mb=128):\n    return max(1, round(shuffle_gb * 1024 / target_mb))\nfor gb in [0.4, 40, 400]:\n    print(gb, "GB ->", suggest_partitions(gb), "partitions")',
          explanation: {
            ar: "سطرًا سطرًا: (1) دالة تقدير. (2) حجم بالميغابايت مقسوم على الهدف. (3-4) أمثلة: 0.4 غيغابايت 3 أقسام، و40 تعطي 320، و400 تعطي 3200؛ قارن بافتراضي 200 الثابت.",
            en: "Line by line: (1) estimator function. (2) size in MB over target. (3-4) examples: 0.4 GB gives 3 partitions, 40 gives 320, 400 gives 3200; compare with fixed default 200.",
          },
          expectedOutput:
            "0.4 GB -> 3 partitions\n40 GB -> 320 partitions\n400 GB -> 3200 partitions",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: repartition(1) تقتل التوازي",
            en: "Warning: repartition(1) kills parallelism",
          },
          body: {
            ar: "قسم واحد يعني مهمة واحدة لكل البيانات. لا تستخدمه إلا لخروج صغير معروف يحتاج ملفًا واحدًا فعلًا.",
            en: "One partition means one task for all data. Use only for a known-small output truly needing one file.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: رقم أقسام محفوظ لكل الوظائف",
          en: "Mistake: a memorized partition number for all jobs",
        },
        body: {
          ar: "الحجم والأنوية والمهلة تختلف؛ اشتق الرقم وراجعه من الواجهة وAQE.",
          en: "Size, cores, and deadline differ; derive the number and review via UI and AQE.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: coalesce لزيادة الأقسام",
          en: "Mistake: coalesce to increase partitions",
        },
        body: {
          ar: "coalesce يدمج ويقلل فقط بلا خلط كامل؛ الزيادة تحتاج repartition.",
          en: "coalesce only merges and reduces without full shuffle; increasing needs repartition.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة تقسيم متكررة بلا سبب",
          en: "Mistake: repeated repartitioning without reason",
        },
        body: {
          ar: "كل repartition خلط شبكي مكلف؛ قسّم مرة بقصد لخطوة تالية معلومة.",
          en: "Each repartition is expensive network shuffle; partition once with intent for a known next step.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قدّر الأقسام",
          en: "Exercise: estimate partitions",
        },
        prompt: {
          ar: "خلط متوقع 25 غيغابايت، هدف قسم 100 ميغابايت، أنوية كلية 50. كم قسمًا مقترحًا وكم موجة؟ وقارن بافتراضي 200.",
          en: "Expected shuffle 25 GB, target partition 100 MB, total cores 50. How many suggested partitions and waves? Compare with default 200.",
        },
        requirements: {
          ar: ["حساب أقسام وموجات بخطوات.", "حكم على افتراضي 200 لهذه الحالة."],
          en: [
            "Partitions and waves computed step by step.",
            "Judgment on default 200 for this case.",
          ],
        },
        hint: {
          ar: "أقسام = حجم ÷ هدف؛ موجات = أقسام ÷ أنوية بسقف.",
          en: "Partitions = size ÷ target; waves = partitions ÷ cores, ceiling.",
        },
        solution: {
          language: "python",
          code: "parts = round(25*1024/100)\nprint(parts, -(-parts//50))  # 256 قسمًا ونحو 6 موجات\nprint('default 200 close but slightly coarse here')",
          explanation: {
            ar: "256 قسمًا في نحو 6 موجات؛ الافتراضي 200 قريب هنا صدفة لا قاعدة.",
            en: "256 partitions in about 6 waves; default 200 is close here by coincidence, not rule.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص من الأعراض",
          en: "Exercise: diagnose from symptoms",
        },
        prompt: {
          ar: "شخّص وعالج: (1) 5000 مهمة بمتوسط 20 مللي ثانية. (2) مهمة 40 دقيقة وباقيها دقيقة. (3) انسكاب قرص ضخم في تجميع.",
          en: "Diagnose and treat: (1) 5,000 tasks averaging 20 ms. (2) one 40-minute task, rest one minute. (3) huge disk spill in aggregation.",
        },
        requirements: {
          ar: ["تشخيص وعلاج لكل عرض.", "ذكر ما لا يعالجه زيادة المنفذين."],
          en: [
            "Diagnosis and treatment per symptom.",
            "State what more executors does not fix.",
          ],
        },
        hint: {
          ar: "تفتيت؟ انحراف؟ ذاكرة مهمة؟",
          en: "Fragmentation? Skew? Task memory?",
        },
        solution: {
          language: "bash",
          code: "cat > diag.txt <<'EOF'\n1 tiny tasks -> fewer partitions / coalesce / AQE merge\n2 one giant task -> skew: salt/split hot key, repartition by key\n3 spill -> smaller partitions or more executor memory, trim columns\nmore executors alone fixes none of these root causes\nEOF\ncat diag.txt",
          explanation: {
            ar: "كل عرض علاج مختلف؛ زيادة المنفذين ليست دواءً عامًا.",
            en: "Each symptom has a different cure; more executors is not a universal medicine.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأقسام تحدد التوازي وحجم المهمة؛ التوازن هو الهدف لا رقم مقدس.",
      "الخلط أغلى عملية؛ قلله بمرشح مبكر وأعمدة أقل وبث الصغير.",
      "repartition خلط كامل للتوازن أو المفتاح؛ coalesce دمج رخيص للتقليل.",
      "افتراضي 200 بداية لا قانون؛ اشتق من الحجم والأنوية وراجع AQE.",
      "شخّص من توزيع أزمنة المهام والانسكاب قبل تغيير الموارد.",
    ],
    takeawaysEn: [
      "Partitions set parallelism and task size; balance is the goal, not a sacred number.",
      "Shuffle is the costliest operation; reduce it with early filters, fewer columns, broadcasting small sides.",
      "repartition is full shuffle for balance or key; coalesce is cheap merging to reduce.",
      "Default 200 is a start, not law; derive from size and cores, review AQE.",
      "Diagnose from task-time distribution and spill before changing resources.",
    ],
    glossary: [
      {
        term: "الخلط (Shuffle)",
        definition: {
          ar: "إعادة توزيع البيانات شبكيًا حسب مفتاح.",
          en: "Redistributing data over the network by key.",
        },
      },
      {
        term: "repartition",
        definition: {
          ar: "إعادة تقسيم بخلط كامل لعدد أو مفتاح.",
          en: "Repartitioning with full shuffle to a count or key.",
        },
      },
      {
        term: "coalesce",
        definition: {
          ar: "دمج أقسام لتقليل عددها بلا خلط كامل.",
          en: "Merging partitions to reduce count without full shuffle.",
        },
      },
      {
        term: "الانسكاب (Spill)",
        definition: {
          ar: "كتابة وسيطة للقرص عند ضيق ذاكرة المهمة.",
          en: "Intermediate disk writing when task memory is tight.",
        },
      },
      {
        term: "AQE",
        definition: {
          ar: "تنفيذ استعلام تكيفي يعدل الخطة أثناء التشغيل بإحصاءات فعلية.",
          en: "Adaptive Query Execution adjusting the plan at runtime with real statistics.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أقسام ومهام (متوقع موثق)\ndf=spark.range(0,10000)\nprint(df.repartition(8).rdd.getNumPartitions())  # 8\nprint(df.coalesce(2).count())  # 10000",
    quiz: [
      {
        questionAr:
          "بيانات خلط 0.4 غيغابايت وإعداد أقسام خلط 200. المشكلة الأرجح؟",
        questionEn:
          "Shuffle data 0.4 GB with shuffle partitions set to 200. Most likely problem?",
        optionsAr: [
          "مهام صغيرة كثيرة وعبء جدولة بلا فائدة توازٍ حقيقية",
          "ذاكرة السائق ستنفجر حتمًا، دون حاجة إلى فحص جودة أو اختبار أو توثيق قرار أو مالك مسؤول",
          "الخلط سيختفي تلقائيًا",
          "النتائج ستتغير قيمها",
        ],
        optionsEn: [
          "Many tiny tasks and scheduling overhead with no real parallelism benefit",
          "Driver memory will certainly explode, with no need for quality checks, testing, decision documentation, or a responsible owner",
          "Shuffle will vanish automatically",
          "Result values will change",
        ],
        answer: 0,
        explanationAr: "تفتيت مفرط لبيانات صغيرة؛ قلل الأقسام أو دع AQE يدمج.",
        explanationEn:
          "Excessive fragmentation for small data; reduce partitions or let AQE merge.",
      },
      {
        questionAr: "أي أداة تزيد عدد الأقسام بتوازن جديد؟",
        questionEn: "Which tool increases partition count with new balance?",
        optionsAr: [
          "coalesce بعدد أكبر",
          "repartition بعدد أكبر بخلط كامل",
          "show بعدد صفوف أكبر، مهما تغيرت المصادر والمخططات وأحجام الجداول وتوزيع مفاتيحها عبر الزمن",
          "cache بلا أي تغيير",
        ],
        optionsEn: [
          "coalesce with larger count",
          "repartition with larger count via full shuffle",
          "show with more rows, however sources, schemas, table sizes, and key distributions change over time",
          "cache with no change",
        ],
        answer: 1,
        explanationAr:
          "الزيادة والتوازن يحتاجان إعادة توزيع فعلية: repartition.",
        explanationEn:
          "Increasing and balancing need real redistribution: repartition.",
      },
      {
        questionAr: "مهمة واحدة 40 دقيقة وباقي المهام دقيقة. التشخيص الأول؟",
        questionEn:
          "One task takes 40 minutes, the rest one minute. First diagnosis?",
        optionsAr: [
          "أنوية قليلة عمومًا",
          "SQL أبطأ من API",
          "انحراف بيانات أو قسم عملاق بمفتاح ساخن",
          "ذاكرة سائق صغيرة فقط، لأن زيادة الموارد وحدها تعالج كل سبب بطء أو خطأ منطقي في الخط",
        ],
        optionsEn: [
          "Generally too few cores",
          "SQL slower than API",
          "Data skew or a giant partition with a hot key",
          "Only small driver memory, because adding resources alone fixes every cause of slowness or logic error in the pipeline",
        ],
        answer: 2,
        explanationAr: "فجوة أزمنة المهام علامة عدم توازن لا نقص موارد عام.",
        explanationEn:
          "Task-time gap signals imbalance, not general resource shortage.",
      },
      {
        questionAr: "أي تصرف يقلل كلفة الخلط قبل حدوثه؟",
        questionEn: "Which action reduces shuffle cost before it happens?",
        optionsAr: [
          "إضافة أعمدة لا تحتاجها النتيجة، حتى لو أدى ذلك إلى مضاعفة الصفوف أو نشر أرقام غير موثوقة للمستهلكين",
          "تأجيل المرشحات لما بعد التجميع",
          "repartition متكرر احتياطًا",
          "ترشيح مبكر وتقليل الأعمدة وبث الجدول الصغير بدل خلط الكبير",
        ],
        optionsEn: [
          "Adding columns the result does not need, even if that duplicates rows or publishes unreliable numbers to consumers",
          "Delaying filters until after aggregation",
          "Repeated repartitioning just in case",
          "Early filtering, fewer columns, broadcasting the small table instead of shuffling the large",
        ],
        answer: 3,
        explanationAr: "بيانات أقل تعبر الشبكة تعني خلطًا أرخص مباشرة.",
        explanationEn:
          "Less data crossing the network means directly cheaper shuffle.",
      },
    ],
  },
];
