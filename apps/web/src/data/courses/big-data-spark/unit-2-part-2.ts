import type { CourseLesson } from "@/data/course-types";

export const bigDataSparkUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "joins-broadcast-sort-merge-skew",
    titleAr: "الربط في Spark: بث ودمج مرتب وانحراف مفاتيح",
    titleEn: "Joins in Spark: Broadcast, Sort-Merge, and Key Skew",
    summaryAr:
      "الربط (Join) أغلى عملية غالبًا: بث جدول صغير يلغي خلط الكبير، ودمج مرتب يخلط الطرفين، ومفتاح ساخن منحرف يخنق مهمة واحدة. تتعلم اختيار الاستراتيجية وتشخيص الانحراف وعلاجه بالتمليح.",
    summaryEn:
      "Join is often the costliest operation: broadcasting a small table avoids shuffling the large one, sort-merge shuffles both sides, and a skewed hot key chokes one task. Learn strategy choice, skew diagnosis, and salting treatment.",
    duration: "85 دقيقة",
    source: "https://spark.apache.org/docs/latest/sql-performance-tuning.html",
    prerequisitesAr: [
      "التقسيم والخلط وحدود المراحل.",
      "معنى ربط جداول بمفتاح وأنواع ربط SQL الأساسية.",
    ],
    prerequisitesEn: [
      "Partitioning, shuffle, and stage boundaries.",
      "Joining tables by key and basic SQL join types.",
    ],
    objectivesAr: [
      "شرح ربط البث (Broadcast Hash Join) ومتى يختاره Spark أو تلمّح به.",
      "شرح الدمج المرتب (Sort-Merge Join) وكلفته خلطًا وفرزًا للطرفين.",
      "تشخيص انحراف المفاتيح (Skew) من توزيع القيم وأزمنة المهام.",
      "علاج الانحراف: تمليح المفتاح الساخن وتقسيمه أو عزل الحالات الخاصة.",
      "التحقق من تضخم الصفوف بعد الربط قبل الثقة بالنتيجة.",
    ],
    objectivesEn: [
      "Explain broadcast hash join and when Spark chooses it or you hint it.",
      "Explain sort-merge join and its shuffle-and-sort cost on both sides.",
      "Diagnose key skew from value distribution and task times.",
      "Treat skew: salting the hot key, splitting it, or isolating special cases.",
      "Verify row multiplication after joins before trusting results.",
    ],
    explanationAr: [
      "ربط البث (Broadcast Hash Join): إذا كان أحد الجدولين صغيرًا بما يكفي (افتراضيًا تحت نحو 10 ميغابايت بعتبة قابلة للضبط)، يرسل Spark نسخة منه لكل منفذ، فيربط كل قسم من الجدول الكبير محليًا بلا خلط للكبير. هذه أرخص استراتيجية غالبًا. تلميح broadcast(df) يجبرها عندما تعرف صغر الجدول رغم غياب إحصاءات، لكن إجبار بث جدول كبير يخنق ذاكرة المنفذين والسائق.",
      "الدمج المرتب (Sort-Merge Join) للطرفين الكبيرين: يخلط كل طرف حسب مفتاح الربط ويفرزه داخل أقسامه، ثم يدمج المتطابق. كلفته خلط الطرفين وفرزهما، لكنه يتسع لبيانات ضخمة وينسكب للقرص عند الحاجة. توجد أيضًا استراتيجية تجزئة مخلوطة (Shuffle Hash Join) في حالات. المحسّن يختار بالإحصاءات والتلميحات وAQE أثناء التشغيل؛ مهمتك فهم الخطة لا فرض كل ربط يدويًا.",
      "انحراف المفاتيح (Skew): قيمة مفتاح واحدة تهيمن، كعميل ضخم أو دولة افتراضية أو فراغات كثيرة، فتذهب ملايين الصفوف لمهمة واحدة بينما تنتهي البقية سريعًا. العلاج: تمليح (Salting) المفتاح الساخن بإضافة رقم عشوائي محدود للطرف الكبير وتكرار صف الطرف الصغير المقابل، أو عزل المفتاح الساخن ومعالجته منفصلًا ثم الدمج، أو تفعيل معالجة AQE للانحراف. وقبل كل علاج قس توزيع المفاتيح؛ لا تملّح بلا دليل.",
    ],
    explanationEn: [
      "Broadcast hash join: if one table is small enough (by default under about 10 MB, a tunable threshold), Spark sends a copy to every executor, so each large-table partition joins locally with no shuffle of the large side. Usually the cheapest strategy. A broadcast(df) hint forces it when you know the table is small despite missing statistics, but forcing broadcast of a large table chokes executor and driver memory.",
      "Sort-merge join for two large sides: shuffles each side by join key and sorts within partitions, then merges matches. Its cost is shuffling and sorting both sides, but it scales to huge data and spills to disk when needed. A shuffle hash join strategy also exists in some cases. The optimizer chooses via statistics, hints, and runtime AQE; your job is understanding the plan, not hand-forcing every join.",
      "Key skew: one key value dominates — a giant customer, a default country, many nulls — so millions of rows go to one task while the rest finish quickly. Treatment: salting the hot key by adding a bounded random number on the large side and replicating the matching small-side row, isolating the hot key for separate handling then merging, or enabling AQE skew handling. Before any treatment, measure key distribution; never salt without evidence.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: ربط طلبات بعملاء صغار بالبث",
          en: "From zero: joining orders to small customers by broadcast",
        },
        paragraphs: {
          ar: [
            "مثال سهل سطرًا سطرًا: (1) طلبات 4 صفوف بمفتاح عميل. (2) عملاء 3 صفوف جدول صغير. (3) ربط داخلي بمفتاح العميل مع تلميح بث للصغير. (4) عرض: كل طلب يكتسب اسم عميله ودولته. توقع الصفوف: طلب العميل 9 بلا مقابل يختفي من الربط الداخلي، فالناتج 3 صفوف.",
            "المخرجات متوقعة موثقة. جرّب left join وتوقع بقاء طلب 9 بفراغات؛ نوع الربط قرار عمل: هل الطلب بلا عميل خطأ يُستبعد أم حالة تُعلَّم؟",
          ],
          en: [
            "An easy example line by line: (1) orders, 4 rows with customer key. (2) customers, 3 rows, small table. (3) inner join on customer key with broadcast hint for the small side. (4) show: each order gains customer name and country. Predict rows: order for customer 9 has no match and vanishes from inner join, so 3 rows result.",
            "Output is documented expected output. Try left join and predict order 9 remaining with nulls; join type is a business decision: is an order without customer an error to exclude or a case to flag?",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from pyspark.sql import SparkSession, functions as F\nspark = SparkSession.builder.master("local[*]").appName("join").getOrCreate()\norders = spark.createDataFrame([(1,10,120.0),(2,11,80.0),(3,10,200.0),(4,9,50.0)],["order_id","customer_id","amount"])\ncustomers = spark.createDataFrame([(10,"Sara","EG"),(11,"Omar","EG"),(12,"Lina","SA")],["customer_id","name","country"])\njoined = orders.join(F.broadcast(customers), "customer_id", "inner")\njoined.orderBy("order_id").show()\nprint("rows:", joined.count())',
          explanation: {
            ar: "سطرًا سطرًا: (1-3) طلبات وعملاء صغار. (4) ربط داخلي مع بث العملاء لكل منفذ بلا خلط الطلبات. (5) عرض مرتب: 3 طلبات بأسماء. (6) عدّ يؤكد 3؛ طلب 9 استُبعد لعدم المقابل.",
            en: "Line by line: (1-3) orders and small customers. (4) inner join broadcasting customers to every executor, no orders shuffle. (5) ordered show: 3 named orders. (6) count confirms 3; order 9 excluded for no match.",
          },
          expectedOutput:
            "+-----------+--------+------+-------+-------+\n|customer_id|order_id|amount|   name|country|\n+-----------+--------+------+-------+-------+\n|         10|       1| 120.0|   Sara|     EG|\n|         11|       2|  80.0|   Omar|     EG|\n|         10|       3| 200.0|   Sara|     EG|\n+-----------+--------+------+-------+-------+\nrows: 3",
        },
      },
      {
        title: {
          ar: "تضخم الصفوف: فحص ما بعد الربط الإلزامي",
          en: "Row multiplication: the mandatory post-join check",
        },
        paragraphs: {
          ar: [
            "إذا كان مفتاح الطرف الصغير مكررًا، يتضاعف كل طلب بعدد التكرارات ويتضخم الإيراد صامتًا. افحص قبل الربط: هل المفتاح فريد في جدول البعد؟ عدّ الصفوف والمفاتيح المميزة، وبعد الربط قارن عدد الصفوف والمجاميع قبل وبعد. ربط صحيح شكليًا قد يكون كارثة مالية منطقيًا.",
            "الفراغات في مفاتيح الربط لا تتطابق مع فراغات الطرف الآخر في الربط العادي؛ صفوف فراغ كثيرة قد تختفي أو تنحرف. عالج فراغ المفتاح قرارًا صريحًا قبل الربط.",
          ],
          en: [
            "If the small side's key is duplicated, every order multiplies by the duplication count and revenue silently inflates. Check before joining: is the key unique in the dimension table? Count rows and distinct keys; after joining compare row counts and sums before and after. A formally correct join can be a logical financial disaster.",
            "Null join keys do not match nulls on the other side in ordinary joins; many null-key rows may vanish or skew. Handle key nulls as an explicit decision before joining.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي استراتيجية ربط؟",
            en: "Decision: which join strategy?",
          },
          headers: {
            ar: ["الحالة", "الاستراتيجية", "لماذا"],
            en: ["Situation", "Strategy", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "جدول بعد صغير ووقائع ضخمة",
                "بث الصغير Broadcast",
                "لا خلط للكبير؛ ربط محلي لكل قسم",
              ],
              cellsEn: [
                "Small dimension, huge facts",
                "Broadcast the small side",
                "No large-side shuffle; local join per partition",
              ],
            },
            {
              cellsAr: [
                "طرفان كبيران بمفاتيح متوازنة",
                "دمج مرتب Sort-Merge",
                "خلط وفرز يتسعان لضخم وينسكبان عند الحاجة",
              ],
              cellsEn: [
                "Two large sides, balanced keys",
                "Sort-merge join",
                "Shuffle and sort scale huge and spill when needed",
              ],
            },
            {
              cellsAr: [
                "مفتاح ساخن يهيمن على التوزيع",
                "تمليح أو عزل أو AQE انحراف",
                "تقسيم عبء المهمة العملاقة على مهام",
              ],
              cellsEn: [
                "Hot key dominating distribution",
                "Salting, isolation, or AQE skew",
                "Split the giant task's load across tasks",
              ],
            },
            {
              cellsAr: [
                "مفتاح بعد مكرر غير متوقع",
                "أوقف واصلح البيانات أولًا",
                "تضخم صفوف يفسد كل مجاميع لاحقة",
              ],
              cellsEn: [
                "Unexpectedly duplicated dimension key",
                "Stop and fix data first",
                "Row multiplication corrupts all later sums",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التمليح عمليًا: تقسيم المفتاح الساخن",
          en: "Salting in practice: splitting the hot key",
        },
        paragraphs: {
          ar: [
            "فكرة التمليح: للطرف الكبير أضف ملحًا عشوائيًا 0..9 لصفوف المفتاح الساخن فقط، وللطرف الصغير كرر صف المفتاح الساخن عشر مرات بكل ملح، واربط بالمفتاح والملح معًا. تتوزع صفوف الساخن على 10 مهام بدل واحدة. الثمن تعقيد وتكرار صغير؛ لا يستحق إلا بانحراف مقاس يخنق زمن الوظيفة فعلًا، وAQE الحديث قد يعالج كثيرًا منه تلقائيًا.",
            "قس الانحراف أولًا: عدّ الصفوف حسب المفتاح ورتب تنازليًا واعرض الأعلى؛ إن كان الأعلى قريبًا من الوسيط فلا انحراف يستحق علاجًا.",
          ],
          en: [
            "Salting idea: on the large side add random salt 0..9 to hot-key rows only; on the small side replicate the hot-key row ten times with each salt; join on key and salt together. Hot rows spread over 10 tasks instead of one. The price is complexity and small duplication; worth it only for measured skew truly choking job time, and modern AQE may handle much of it automatically.",
            "Measure skew first: count rows by key, sort descending, show the top; if the top is near the median, no skew deserves treatment.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قياس انحراف المفاتيح قبل أي علاج (متوقع موثق)\nkey_counts = orders.groupBy("customer_id").count().orderBy(F.desc("count"))\nkey_counts.show()\n# عميل 10 له طلبان من 4 في العينة؛ في إنتاج قارن الأعلى بالوسيط وحجم المهمة',
          explanation: {
            ar: "سطرًا سطرًا: (1) عدّ حسب مفتاح الربط وترتيب تنازلي. (2) عرض الأعلى أولًا. (3) تعليق الحكم: عينة صغيرة للتوضيح؛ الإنتاج يقارن التوزيع كاملًا وأزمنة المهام.",
            en: "Line by line: (1) count by join key, descending. (2) show top first. (3) judgment comment: small sample for illustration; production compares full distribution and task times.",
          },
          expectedOutput:
            "+-----------+-----+\n|customer_id|count|\n+-----------+-----+\n|         10|    2|\n|         11|    1|\n|          9|    1|\n+-----------+-----+",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بث جدول كبير يخنق الذاكرة",
            en: "Warning: broadcasting a large table chokes memory",
          },
          body: {
            ar: "تلميح broadcast إجبار لا اقتراح. لا تبث إلا صغيرًا مقاس الحجم؛ الكبير المبثوث ينهار بالسائق والمنفذين.",
            en: "The broadcast hint forces, not suggests. Broadcast only measured-small tables; a broadcast large table collapses driver and executors.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ربط بلا فحص فرادة مفتاح البعد",
          en: "Mistake: joining without checking dimension-key uniqueness",
        },
        body: {
          ar: "تكرار المفتاح يضخم الصفوف والمجاميع صامتًا؛ عدّ قبل الربط وقارن بعد.",
          en: "Key duplication silently multiplies rows and sums; count before, compare after.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تمليح بلا قياس انحراف",
          en: "Mistake: salting without measuring skew",
        },
        body: {
          ar: "تعقيد وتكرار بلا عائد إن كان التوزيع متوازنًا؛ قس المفاتيح وأزمنة المهام أولًا.",
          en: "Complexity and duplication with no return if distribution is balanced; measure keys and task times first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إجبار بث جدول ينمو بلا مراقبة",
          en: "Mistake: forcing broadcast on a growing table unmonitored",
        },
        body: {
          ar: "جدول كان صغيرًا يكبر فينهار البث فجأة؛ راقب الحجم واترك للمحسّن وAQE قرارًا عند الشك.",
          en: "A once-small table grows and broadcast suddenly collapses; monitor size and let optimizer/AQE decide when unsure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: افحص قبل الربط",
          en: "Exercise: check before joining",
        },
        prompt: {
          ar: "جدول عملاء قد يكرر customer_id. اكتب فحصًا يعرض المفاتيح المكررة وعددها، وقرر: هل تربط قبل إصلاحها؟",
          en: "Customers table may duplicate customer_id. Write a check showing duplicated keys and counts, and decide: join before fixing?",
        },
        requirements: {
          ar: ["استعلام تكرارات صريح.", "قرار مبرر بأثر تضخم الصفوف."],
          en: [
            "Explicit duplication query.",
            "Decision justified by row-multiplication impact.",
          ],
        },
        hint: {
          ar: "groupBy المفتاح ثم filter count أكبر من 1.",
          en: "groupBy key then filter count greater than 1.",
        },
        solution: {
          language: "python",
          code: 'from pyspark.sql import functions as F\ndupes = customers.groupBy("customer_id").count().filter(F.col("count") > 1)\ndupes.show()  # أي صف هنا يعني إصلاحًا قبل الربط',
          explanation: {
            ar: "تكرار مكتشف قبل الربط أرخص من إيراد مضخم بعده.",
            en: "Duplication caught before joining is cheaper than inflated revenue after.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر الاستراتيجية",
          en: "Exercise: choose the strategy",
        },
        prompt: {
          ar: "اختر وبرر: (1) وقائع 2 تيرابايت وبعد دول 200 صف. (2) وقائع وبعد كلاهما مئات الغيغابايت متوازنة. (3) عميل واحد 40% من الطلبات.",
          en: "Choose and justify: (1) 2 TB facts, 200-row country dimension. (2) facts and dimension both hundreds of GB, balanced. (3) one customer is 40% of orders.",
        },
        requirements: {
          ar: ["استراتيجية وتعليل لكل حالة.", "ذكر الخلط المتجنب أو المدفوع."],
          en: [
            "Strategy and justification per case.",
            "State shuffle avoided or paid.",
          ],
        },
        hint: {
          ar: "صغير يبث، كبيران يدمجان، ساخن يملّح أو يعزل.",
          en: "Small broadcasts, two large merge, hot salts or isolates.",
        },
        solution: {
          language: "bash",
          code: "cat > joins.txt <<'EOF'\n1 broadcast dimension -> no facts shuffle\n2 sort-merge -> shuffle+sort both, scales\n3 salt/isolate hot customer or AQE skew handling\nEOF\ncat joins.txt",
          explanation: {
            ar: "الاستراتيجية من أحجام الطرفين وتوزيع المفاتيح لا من العادة.",
            en: "Strategy from both sides' sizes and key distribution, not habit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بث الصغير يلغي خلط الكبير؛ الدمج المرتب يتسع لطرفين كبيرين.",
      "المحسّن وAQE يختاران غالبًا؛ مهمتك فهم الخطة والقياس.",
      "انحراف مفتاح ساخن يخنق مهمة؛ قسه ثم ملّح أو اعزل أو فعّل AQE.",
      "فرادة مفتاح البعد فحص إلزامي قبل ربط يمس المجاميع.",
      "قارن صفوفًا ومجاميع قبل الربط وبعده دائمًا.",
    ],
    takeawaysEn: [
      "Broadcasting the small side avoids shuffling the large; sort-merge scales for two large sides.",
      "Optimizer and AQE usually choose; your job is plan understanding and measurement.",
      "Hot-key skew chokes one task; measure, then salt, isolate, or enable AQE.",
      "Dimension-key uniqueness is a mandatory check before sum-affecting joins.",
      "Always compare rows and sums before and after a join.",
    ],
    glossary: [
      {
        term: "ربط البث (Broadcast Join)",
        definition: {
          ar: "إرسال الجدول الصغير لكل منفذ لربط محلي بلا خلط الكبير.",
          en: "Sending the small table to every executor for local join without large shuffle.",
        },
      },
      {
        term: "الدمج المرتب (Sort-Merge Join)",
        definition: {
          ar: "خلط وفرز الطرفين بمفتاح الربط ثم دمج المتطابق.",
          en: "Shuffling and sorting both sides by join key, then merging matches.",
        },
      },
      {
        term: "الانحراف (Skew)",
        definition: {
          ar: "هيمنة قيمة مفتاح واحدة على توزيع الصفوف والمهام.",
          en: "One key value dominating row and task distribution.",
        },
      },
      {
        term: "التمليح (Salting)",
        definition: {
          ar: "تقسيم مفتاح ساخن برقم إضافي لتوزيع عبئه.",
          en: "Splitting a hot key with an extra number to spread its load.",
        },
      },
      {
        term: "تضخم الصفوف (Row Multiplication)",
        definition: {
          ar: "تكاثر الصفوف بعد ربط بمفتاح مكرر.",
          en: "Rows multiplying after joining on a duplicated key.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# ربط بث لجدول صغير (متوقع موثق)\njoined=orders.join(F.broadcast(customers),'customer_id','inner')\nprint(joined.count())  # 3",
    quiz: [
      {
        questionAr: "وقائع ضخمة وبعد 200 صف. أرخص استراتيجية ربط غالبًا؟",
        questionEn:
          "Huge facts and a 200-row dimension. Usually cheapest join strategy?",
        optionsAr: [
          "بث البعد الصغير لكل منفذ وربط محلي بلا خلط وقائع",
          "دمج مرتب يخلط الطرفين كاملين",
          "collect للوقائع إلى السائق",
          "repartition(1) للطرفين",
        ],
        optionsEn: [
          "Broadcast small dimension to every executor, local join, no facts shuffle",
          "Sort-merge shuffling both sides fully",
          "collect facts to the driver",
          "repartition(1) both sides",
        ],
        answer: 0,
        explanationAr: "بث الصغير يلغي أغلى خلط: خلط الجدول الكبير.",
        explanationEn:
          "Broadcasting the small side avoids the costliest shuffle: the large table's.",
      },
      {
        questionAr: "بعد ربط تضاعف عدد الصفوف والإيراد. أول مشتبه؟",
        questionEn:
          "After a join, row count and revenue doubled. First suspect?",
        optionsAr: [
          "ذاكرة منفذ كبيرة أكثر من اللازم",
          "مفتاح بعد مكرر ضخّم كل صف مقابل",
          "ترتيب العرض في show",
          "اسم العمود طويل",
        ],
        optionsEn: [
          "Executor memory too large",
          "Duplicated dimension key multiplying each matching row",
          "Display order in show",
          "Column name too long",
        ],
        answer: 1,
        explanationAr: "تكرار مفتاح البعد يضرب الصفوف والمجاميع مباشرة.",
        explanationEn:
          "Dimension-key duplication directly multiplies rows and sums.",
      },
      {
        questionAr:
          "عميل واحد 40% من الطلبات ومهمة ربط واحدة تخنق الوظيفة. العلاج المناسب بعد القياس؟",
        questionEn:
          "One customer is 40% of orders and one join task chokes the job. Right treatment after measuring?",
        optionsAr: [
          "زيادة أقسام عشوائية بلا معالجة مفتاح",
          "حذف طلبات العميل الكبير",
          "تمليح المفتاح الساخن أو عزله أو معالجة AQE للانحراف",
          "بث جدول الوقائع كله",
        ],
        optionsEn: [
          "Randomly adding partitions without key handling",
          "Deleting the big customer's orders",
          "Salt or isolate the hot key, or AQE skew handling",
          "Broadcast the entire facts table",
        ],
        answer: 2,
        explanationAr: "تقسيم عبء المفتاح الساخن على مهام هو جوهر العلاج.",
        explanationEn:
          "Splitting the hot key's load across tasks is the treatment's core.",
      },
      {
        questionAr: "متى يكون تلميح broadcast خطرًا؟",
        questionEn: "When is the broadcast hint dangerous?",
        optionsAr: [
          "عند بث جدول صغير مقاس",
          "عند قراءة explain قبل الإطلاق، لأن الإعداد الافتراضي وحده يكفي دائمًا بلا ضبط أو مراقبة",
          "عند ربط داخلي بمفتاح نظيف",
          "عند إجبار بث جدول كبير أو نامٍ بلا مراقبة حجم",
        ],
        optionsEn: [
          "Broadcasting a measured-small table",
          "Reading explain before launch, because the default setting alone always suffices without tuning or monitoring",
          "Inner joining on a clean key",
          "Forcing broadcast of a large or growing table without size monitoring",
        ],
        answer: 3,
        explanationAr: "البث إجبار يضع نسخة كاملة بذاكرة كل منفذ والسائق.",
        explanationEn:
          "Broadcast forcing places a full copy in every executor's and driver's memory.",
      },
    ],
  },
  {
    slug: "aggregations-and-window-functions",
    titleAr: "التجميعات ودوال النافذة: من المجموع إلى الترتيب والتراكمي",
    titleEn:
      "Aggregations and Window Functions: From Totals to Ranking and Running Sums",
    summaryAr:
      "تجميع groupBy يلخص مجموعات، ودوال النافذة (Window Functions) تحسب داخل مجموعة دون طي الصفوف: ترتيب، ومجموع تراكمي، وقيمة سابقة. تتعلم الفرق ومتى تحتاج كلًا مع أمثلة محسوبة يدويًا.",
    summaryEn:
      "groupBy aggregation summarizes groups; window functions compute within a group without collapsing rows: ranking, running totals, previous values. Learn the difference and when each is needed, with hand-computed examples.",
    duration: "80 دقيقة",
    source:
      "https://spark.apache.org/docs/latest/sql-ref-syntax-qry-select-window.html",
    prerequisitesAr: [
      "تجميع أساسي وربط وتقسيم وخلط.",
      "ترتيب صفوف وتاريخ كمفهوم.",
    ],
    prerequisitesEn: [
      "Basic aggregation, joins, partitioning, shuffle.",
      "Row ordering and dates as concepts.",
    ],
    objectivesAr: [
      "استخدام تجميعات متعددة وشرطية وعدّ مميز بوعي كلفتها.",
      "بناء نافذة partitionBy وorderBy وإطار صفوف صحيح.",
      "استخدام row_number وrank وlag ومجموع تراكمي بأمثلة متوقعة.",
      "التمييز بين طي المجموعات وإبقاء الصفوف مع حساب جماعي.",
      "تجنب نافذة بلا ترتيب حاسم عند التعادل والنتائج غير الحتمية.",
    ],
    objectivesEn: [
      "Use multiple and conditional aggregations and distinct counts aware of cost.",
      "Build a window with partitionBy, orderBy, and correct frame.",
      "Use row_number, rank, lag, and running sum with predicted examples.",
      "Distinguish collapsing groups from keeping rows with group computation.",
      "Avoid windows without decisive ordering amid ties and nondeterminism.",
    ],
    explanationAr: [
      "التجميع (Aggregation) يطوي صفوف مجموعة في صف ملخص: مجموع إيراد دولة، وعدد طلباتها، ومتوسطها، وأكبرها. تجميعات شرطية بداخلها when تعد حالات خاصة، وعدّ مميز (countDistinct) يعد قيمًا فريدة بكلفة خلط أعلى غالبًا. التجميع الجزئي قبل الخلط يقلل المنقول: كل قسم يلخص محليًا ثم تدمج الملخصات، ويفعله Spark تلقائيًا في تجميعات قابلة لذلك.",
      "دالة النافذة (Window Function) تحسب على مجموعة صفوف مرتبطة بكل صف دون طيها: partitionBy يقسم لمجموعات منطقية، وorderBy يرتب داخلها، والإطار (Frame) يحدد مدى الصفوف المشمولة. row_number يرقم، وrank يرتب مع تعادل، وlag يجلب قيمة الصف السابق، ومجموع over نافذة مرتبة يعطي تراكميًا. الصفوف تبقى كلها مضافًا إليها عمود حساب جماعي.",
      "الاختيار بسؤال الناتج: هل تريد صفًا لكل مجموعة أم صفًا لكل حدث مع سياق مجموعته؟ تقرير إيراد دولة تجميع؛ «رتبة كل طلب داخل دولته ومجموعه التراكمي زمنيًا» نافذة. وحذر الحتمية: ترتيب نافذة بلا مفتاح كسر تعادل (Tiebreaker) فريد قد يعطي نتائج مختلفة بين تشغيلات عند تساوي قيم الترتيب؛ أضف معرّفًا فريدًا ثانيًا دائمًا.",
    ],
    explanationEn: [
      "Aggregation collapses a group's rows into a summary row: country revenue total, order count, average, maximum. Conditional aggregations with when inside count special cases; countDistinct counts unique values at often higher shuffle cost. Partial aggregation before shuffle reduces transfer: each partition summarizes locally, then summaries merge — Spark does this automatically for eligible aggregations.",
      "A window function computes over a set of rows related to each row without collapsing them: partitionBy divides into logical groups, orderBy sorts within, and the frame bounds included rows. row_number numbers, rank ranks with ties, lag fetches the previous row's value, and sum over an ordered window gives a running total. All rows remain, plus a group-computation column.",
      "Choose by output question: one row per group, or one row per event with group context? Country revenue report is aggregation; 'each order's rank within its country and its time-running total' is a window. Determinism caution: window ordering without a unique tiebreaker may yield different results across runs when sort values tie; always add a unique identifier second.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: تراكمي ورتبة داخل دولة",
          en: "From zero: running total and rank within country",
        },
        paragraphs: {
          ar: [
            "مثال سهل سطرًا سطرًا: (1) طلبات بدولة ويوم ومبلغ. (2) نافذة تقسم بالدولة وترتب باليوم ثم المعرّف كسرًا للتعادل. (3) مجموع تراكمي over النافذة. (4) row_number ترتيب داخل الدولة. توقع EG: يوم1 مبلغ120 تراكمي120، يوم2 مبلغ80 تراكمي200. وSA: 200 ثم 50 تراكمي250.",
            "المخرجات متوقعة موثقة. غيّر مبلغ يوم وحدّث التراكميات اللاحقة ذهنيًا؛ هذا اختبار فهم الإطار الافتراضي: من بداية القسم حتى الصف الحالي.",
          ],
          en: [
            "An easy example line by line: (1) orders with country, day, amount. (2) window partitions by country, orders by day then id as tiebreaker. (3) running sum over the window. (4) row_number within country. Predict EG: day1 amount120 running120, day2 amount80 running200. SA: 200 then 50 running250.",
            "Output is documented expected output. Change one day's amount and update later running totals mentally; that tests understanding the default frame: partition start through current row.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from pyspark.sql import SparkSession, functions as F\nfrom pyspark.sql.window import Window\nspark = SparkSession.builder.master("local[*]").appName("window").getOrCreate()\ndf = spark.createDataFrame([\n    (1,"EG",1,120.0),(2,"EG",2,80.0),(3,"SA",1,200.0),(4,"SA",2,50.0)],\n    ["id","country","day","amount"])\nw = Window.partitionBy("country").orderBy("day", "id")\nout = df.withColumn("running_total", F.sum("amount").over(w)) \\\n        .withColumn("rn", F.row_number().over(w))\nout.orderBy("country", "day").show()',
          explanation: {
            ar: "سطرًا سطرًا: (1-4) جدول طلبات يومية. (5) نافذة دولة مرتبة بيوم ومعرّف. (6) مجموع تراكمي. (7) ترقيم داخل الدولة. (8) عرض مرتب للقراءة؛ التراكميات كما توقعت يدويًا.",
            en: "Line by line: (1-4) daily orders table. (5) country window ordered by day and id. (6) running sum. (7) numbering within country. (8) ordered display; running totals as hand-predicted.",
          },
          expectedOutput:
            "+---+-------+---+------+-------------+---+\n| id|country|day|amount|running_total| rn|\n+---+-------+---+------+-------------+---+\n|  1|     EG|  1| 120.0|        120.0|  1|\n|  2|     EG|  2|  80.0|        200.0|  2|\n|  3|     SA|  1| 200.0|        200.0|  1|\n|  4|     SA|  2|  50.0|        250.0|  2|\n+---+-------+---+------+-------------+---+",
        },
      },
      {
        title: {
          ar: "lag والفرق عن السابق: تحليل تغير",
          en: "lag and difference from previous: change analysis",
        },
        paragraphs: {
          ar: [
            "lag(amount) over نافذة مرتبة يجلب مبلغ الصف السابق داخل المجموعة، وطرحه من الحالي يعطي التغير اليومي: EG من 120 إلى 80 تغير ‎-40‎، وSA من 200 إلى 50 تغير ‎-150‎، وأول صف لكل دولة فراغ لعدم سابق. عالج فراغ الأول صراحة: صفر تغير أم غير معروف؟ قرار تقرير موثق.",
            "نافذة بلا partitionBy تعني كل البيانات مجموعة واحدة وخلطًا لعقدة ترتيب عالمية غالبًا؛ لا تستخدمها إلا لحساب عالمي مقصود صغير الناتج.",
          ],
          en: [
            "lag(amount) over an ordered window fetches the previous row's amount within the group; subtracting from current gives daily change: EG 120 to 80 change -40, SA 200 to 50 change -150, first row per country null for no predecessor. Handle first-row null explicitly: zero change or unknown? A documented report decision.",
            "A window without partitionBy means all data is one group, usually shuffling to a global ordering point; use only for deliberate global computation with small result.",
          ],
        },
        table: {
          title: {
            ar: "قرار: تجميع أم نافذة؟",
            en: "Decision: aggregation or window?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "شكل الناتج"],
            en: ["Question", "Tool", "Output shape"],
          },
          rows: [
            {
              cellsAr: ["إيراد كل دولة إجمالًا", "groupBy تجميع", "صف لكل دولة"],
              cellsEn: [
                "Total revenue per country",
                "groupBy aggregation",
                "One row per country",
              ],
            },
            {
              cellsAr: [
                "رتبة كل طلب داخل دولته",
                "نافذة row_number/rank",
                "كل الطلبات مع عمود رتبة",
              ],
              cellsEn: [
                "Each order's rank within its country",
                "Window row_number/rank",
                "All orders plus rank column",
              ],
            },
            {
              cellsAr: [
                "أحدث طلب لكل عميل",
                "نافذة ترتيب ثم مرشح rn=1",
                "صف أحدث لكل عميل بكل أعمدته",
              ],
              cellsEn: [
                "Latest order per customer",
                "Window ordering then filter rn=1",
                "Latest row per customer, all columns",
              ],
            },
            {
              cellsAr: [
                "تغير مبلغ اليوم عن أمس لكل دولة",
                "نافذة lag",
                "كل الأيام مع عمود تغير",
              ],
              cellsEn: [
                "Today's amount change vs yesterday per country",
                "Window lag",
                "All days plus change column",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "كلفة التجميع والنافذة: خلط وفرز",
          en: "Aggregation and window cost: shuffle and sort",
        },
        paragraphs: {
          ar: [
            "التجميع يخلط بمفتاح المجموعة، والنافذة تخلط بمفتاح التقسيم وتفرز بالترتيب داخل كل قسم. مجموعة نافذة عملاقة واحدة (دولة تهيمن) تعني مهمة فرز ضخمة؛ انحراف يعالج كما في الربط. قلل الأعمدة قبل النافذة، ورشّح الصفوف مبكرًا، ولا تحسب نوافذ كثيرة بترتيبات مختلفة في خط واحد دون حاجة؛ كل ترتيب جديد فرز وخلط محتملان.",
            "عدّ مميز دقيق على مفاتيح ضخمة مكلف؛ تقريب HyperLogLog عبر approx_count_distinct يكفي أحيانًا لتقدير اتجاه، مع توثيق أنه تقريب لا رقم مالي.",
          ],
          en: [
            "Aggregation shuffles by group key; windows shuffle by partition key and sort by ordering within each partition. One giant window group (a dominating country) means a huge sort task; skew treated as in joins. Trim columns before windows, filter rows early, and do not compute many windows with different orderings in one pipeline without need; each new ordering is potential sort and shuffle.",
            "Exact distinct count on huge keys is expensive; HyperLogLog approximation via approx_count_distinct sometimes suffices for trend estimation, documented as approximation, not a financial figure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# أحدث طلب لكل عميل: نافذة ثم مرشح (متوقع موثق)\nw_latest = Window.partitionBy("customer_id").orderBy(F.desc("day"), F.desc("id"))\nlatest = (orders.withColumn("rn", F.row_number().over(w_latest))\n                .filter(F.col("rn") == 1).drop("rn"))\nlatest.show()  # صف واحد لكل عميل هو الأحدث بيوم ثم معرّف',
          explanation: {
            ar: "سطرًا سطرًا: (1) نافذة عميل مرتبة تنازليًا بيوم ومعرّف كسر تعادل. (2-3) ترقيم ومرشح الأول وحذف عمود الترقيم. الناتج أحدث طلب لكل عميل بكل أعمدته.",
            en: "Line by line: (1) customer window ordered descending by day and id tiebreaker. (2-3) number, filter first, drop numbering column. Result: latest order per customer with all columns.",
          },
          expectedOutput:
            "(documented expected shape: one latest row per customer_id)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ترتيب نافذة بلا كسر تعادل",
            en: "Warning: window ordering without tiebreaker",
          },
          body: {
            ar: "تساوي قيم الترتيب يجعل row_number غير حتمي بين التشغيلات. أضف معرّفًا فريدًا ثانيًا دائمًا.",
            en: "Tied ordering values make row_number nondeterministic across runs. Always add a unique identifier second.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: groupBy ثم محاولة استرجاع تفاصيل صفوف طُويت",
          en: "Mistake: groupBy then trying to recover collapsed row details",
        },
        body: {
          ar: "التجميع يطوي؛ إن احتجت الصفوف مع سياق مجموعتها فالنافذة أداتك من البداية.",
          en: "Aggregation collapses; if you need rows with group context, window is your tool from the start.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نافذة بلا partitionBy على بيانات ضخمة سهوًا",
          en: "Mistake: window without partitionBy on huge data by oversight",
        },
        body: {
          ar: "كل البيانات مجموعة وفرز عالمي واحد؛ حدد تقسيمًا منطقيًا أو برر العالمية.",
          en: "All data becomes one group and global sort; define logical partitioning or justify global.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عدّ مميز دقيق لتقدير اتجاه سريع",
          en: "Mistake: exact distinct count for a quick trend estimate",
        },
        body: {
          ar: "كلفة خلط عالية؛ التقريب الموثق يكفي للاتجاه، والدقيق للأرقام الرسمية.",
          en: "High shuffle cost; documented approximation suffices for trends, exact for official figures.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تراكمي وتغير",
          en: "Exercise: running total and change",
        },
        prompt: {
          ar: "لطلبات EG أيام: 100 ثم 150 ثم 50. احسب التراكمي والتغير اليومي يدويًا، ثم اكتب كود نافذة يحسبهما مع معالجة فراغ أول تغير كـ«غير معروف» بعمود منفصل أو تعليق.",
          en: "EG orders by day: 100, 150, 50. Hand-compute running total and daily change, then write window code computing both, handling first change null as 'unknown' via separate column or comment.",
        },
        requirements: {
          ar: ["متوقع يدوي كامل قبل الكود.", "كود نافذة بترتيب وكسر تعادل."],
          en: [
            "Complete hand-expected before code.",
            "Window code with ordering and tiebreaker.",
          ],
        },
        hint: {
          ar: "تراكمي: 100، 250، 300. تغير: فراغ، +50، -100.",
          en: "Running: 100, 250, 300. Change: null, +50, -100.",
        },
        solution: {
          language: "python",
          code: 'from pyspark.sql import functions as F\nfrom pyspark.sql.window import Window\nw = Window.partitionBy("country").orderBy("day", "id")\nout = df.withColumn("running", F.sum("amount").over(w)) \\\n        .withColumn("change", F.col("amount") - F.lag("amount").over(w))\n# أول صف تغيره فراغ = غير معروف، لا صفر صامت',
          explanation: {
            ar: "تراكمي وتغير بنافذة واحدة وفراغ أول موثق المعنى.",
            en: "Running total and change in one window, first null documented in meaning.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أحدث صف لكل مجموعة",
          en: "Exercise: latest row per group",
        },
        prompt: {
          ar: "اكتب كود أحدث طلب لكل عميل بكل أعمدته، واشرح لماذا لا يكفي groupBy مع max(day) وحده.",
          en: "Write code for latest order per customer with all columns, and explain why groupBy with max(day) alone is insufficient.",
        },
        requirements: {
          ar: [
            "كود نافذة ومرشح rn=1.",
            "شرح فقدان أعمدة الصف الأحدث في التجميع.",
          ],
          en: [
            "Window code with rn=1 filter.",
            "Explain losing latest row's columns in aggregation.",
          ],
        },
        hint: {
          ar: "max يعطي اليوم لا صف الطلب كاملًا بمبلغه وحالته.",
          en: "max gives the day, not the full order row with amount and status.",
        },
        solution: {
          language: "python",
          code: 'from pyspark.sql import functions as F\nfrom pyspark.sql.window import Window\nw = Window.partitionBy("customer_id").orderBy(F.desc("day"), F.desc("id"))\nlatest = df.withColumn("rn", F.row_number().over(w)).filter("rn=1").drop("rn")',
          explanation: {
            ar: "النافذة تبقي صفًا كاملًا؛ التجميع يطويه لملخص يفقد التفاصيل.",
            en: "Window keeps a full row; aggregation collapses it to a summary losing details.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التجميع يطوي لمجموعات؛ النافذة تبقي الصفوف مع سياق جماعي.",
      "نافذة = تقسيم وترتيب وإطار؛ كسر تعادل فريد لحتمية النتائج.",
      "row_number وrank وlag وتراكمي أدوات نافذة يومية أساسية.",
      "كلفة النافذة خلط تقسيم وفرز ترتيب؛ مجموعة عملاقة انحراف.",
      "عدّ مميز دقيق مكلف؛ تقريب موثق للاتجاهات فقط.",
    ],
    takeawaysEn: [
      "Aggregation collapses to groups; windows keep rows with group context.",
      "Window = partition, ordering, frame; unique tiebreaker for determinism.",
      "row_number, rank, lag, and running totals are core daily window tools.",
      "Window cost is partition shuffle plus ordering sort; giant group is skew.",
      "Exact distinct count is costly; documented approximation for trends only.",
    ],
    glossary: [
      {
        term: "دالة النافذة (Window Function)",
        definition: {
          ar: "حساب جماعي على صفوف مرتبطة دون طيها.",
          en: "Group computation over related rows without collapsing them.",
        },
      },
      {
        term: "الإطار (Frame)",
        definition: {
          ar: "مدى صفوف النافذة المشمولة حول الصف الحالي.",
          en: "Range of window rows included around the current row.",
        },
      },
      {
        term: "lag",
        definition: {
          ar: "قيمة الصف السابق داخل نافذة مرتبة.",
          en: "Previous row's value within an ordered window.",
        },
      },
      {
        term: "كسر التعادل (Tiebreaker)",
        definition: {
          ar: "مفتاح فريد ثانٍ يجعل الترتيب حتميًا.",
          en: "Unique second key making ordering deterministic.",
        },
      },
      {
        term: "التجميع الجزئي (Partial Aggregation)",
        definition: {
          ar: "تلخيص محلي قبل الخلط لتقليل المنقول.",
          en: "Local summarization before shuffle to reduce transfer.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# نافذة تراكمية (متوقع موثق)\nw=Window.partitionBy('country').orderBy('day','id')\ndf.withColumn('running',F.sum('amount').over(w)).show()",
    quiz: [
      {
        questionAr: "تريد كل طلب مع رتبته داخل دولته. الأداة؟",
        questionEn:
          "You want every order with its rank within its country. Tool?",
        optionsAr: [
          "نافذة partitionBy دولة وrow_number مرتب",
          "groupBy يطوي الطلبات لصف دولة، مع تجاهل الانحراف والخلط وحدود ذاكرة المنفذين والسائق",
          "collect ثم ترتيب Python محلي",
          "distinct على الدولة فقط",
        ],
        optionsEn: [
          "Window partitionBy country with ordered row_number",
          "groupBy collapsing orders to a country row, while ignoring skew, shuffle, and executor and driver memory limits",
          "collect then local Python sorting",
          "distinct on country only",
        ],
        answer: 0,
        explanationAr: "إبقاء الصفوف مع سياق جماعي هو تعريف النافذة.",
        explanationEn:
          "Keeping rows with group context is the window definition.",
      },
      {
        questionAr: "أول صف في نافذة lag تغيره فراغ. التفسير الصحيح؟",
        questionEn:
          "First row in a lag window has null change. Correct interpretation?",
        optionsAr: [
          "خطأ بيانات حتمًا يجب حذفه، في التطوير والإنتاج والتدفق والدفعات على حد سواء دائمًا",
          "لا سابق له فالتغير غير معروف ويوثق كذلك",
          "تغيره صفر مثبت",
          "Spark فقد الصف السابق",
        ],
        optionsEn: [
          "Certain data error to delete, in development, production, streaming, and batch alike, always",
          "No predecessor, so change is unknown and documented as such",
          "Its change is proven zero",
          "Spark lost the previous row",
        ],
        answer: 1,
        explanationAr: "فراغ الأول معنى منطقي: لا سابق للمقارنة.",
        explanationEn:
          "First-row null is logical meaning: no predecessor to compare.",
      },
      {
        questionAr: "لماذا تضيف معرّفًا فريدًا ثانيًا في ترتيب نافذة؟",
        questionEn: "Why add a unique identifier second in window ordering?",
        optionsAr: [
          "لزيادة كلفة الفرز عمدًا",
          "لإلغاء الحاجة إلى partitionBy، دون حاجة إلى فحص جودة أو اختبار أو توثيق قرار أو مالك مسؤول",
          "لجعل النتائج حتمية عند تعادل قيم الترتيب الأولى",
          "لتحويل النافذة إلى تجميع",
        ],
        optionsEn: [
          "To deliberately raise sort cost",
          "To remove the need for partitionBy, with no need for quality checks, testing, decision documentation, or a responsible owner",
          "To make results deterministic when first ordering values tie",
          "To turn the window into aggregation",
        ],
        answer: 2,
        explanationAr: "كسر التعادل يمنع اختلاف row_number بين التشغيلات.",
        explanationEn: "Tiebreaking prevents row_number differing across runs.",
      },
      {
        questionAr: "نافذة بلا partitionBy على تيرابايتات غالبًا تعني؟",
        questionEn:
          "A window without partitionBy over terabytes usually means?",
        optionsAr: [
          "توازيًا أقصى تلقائيًا",
          "لا خلط ولا فرز إطلاقًا، مهما تغيرت المصادر والمخططات وأحجام الجداول وتوزيع مفاتيحها عبر الزمن",
          "بثًا لكل منفذ",
          "مجموعة عالمية واحدة وفرزًا عالميًا خانقًا إن لم يكن مقصودًا",
        ],
        optionsEn: [
          "Automatic maximum parallelism",
          "No shuffle or sort at all, however sources, schemas, table sizes, and key distributions change over time",
          "Broadcast to every executor",
          "One global group and choking global sort if unintended",
        ],
        answer: 3,
        explanationAr: "غياب التقسيم يجمع كل شيء في سياق واحد مكلف.",
        explanationEn:
          "No partitioning gathers everything into one costly context.",
      },
    ],
  },
];
