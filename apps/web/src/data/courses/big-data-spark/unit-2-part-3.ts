import type { CourseLesson } from "@/data/course-types";

export const bigDataSparkUnit2Part3Lessons: CourseLesson[] = [
  {
    slug: "file-formats-parquet-delta-iceberg",
    titleAr: "صيغ الملفات وجداول البحيرة: Parquet وDelta وIceberg",
    titleEn: "File Formats and Lakehouse Tables: Parquet, Delta, and Iceberg",
    summaryAr:
      "أين تعيش البيانات وكيف تُقرأ بسرعة؟ Parquet عمودي مضغوط، والتقسيم بالمجلدات يقصّ المسح، وDelta Lake وApache Iceberg يضيفان معاملات وسفرًا زمنيًا وتطور مخطط فوق ملفات البحيرة.",
    summaryEn:
      "Where does data live and how is it read fast? Parquet is columnar and compressed, directory partitioning prunes scans, and Delta Lake and Apache Iceberg add transactions, time travel, and schema evolution over lake files.",
    duration: "85 دقيقة",
    source: "https://parquet.apache.org/documentation/",
    prerequisitesAr: [
      "قراءة وكتابة أساسية ومرشحات وتقسيم أقسام.",
      "معنى معاملة قاعدة بيانات كمفهوم عام.",
    ],
    prerequisitesEn: [
      "Basic read/write, filters, and partitioning.",
      "What a database transaction means, generally.",
    ],
    objectivesAr: [
      "شرح Parquet العمودي: قص أعمدة ومرشحات وضغط وترميز.",
      "استخدام تقسيم المجلدات وقص الأقسام (Partition Pruning) بوعي كاردينالية.",
      "شرح ما تضيفه Delta وIceberg: معاملات ACID ولقطات وسفر زمني.",
      "مقارنة Delta وIceberg بمحايدة: منظومة وتبني وخصائص.",
      "تجنب ملفات صغيرة كثيرة وتقسيم مفرط الكاردينالية.",
    ],
    objectivesEn: [
      "Explain columnar Parquet: column pruning, filter pushdown, compression, encoding.",
      "Use directory partitioning and partition pruning aware of cardinality.",
      "Explain what Delta and Iceberg add: ACID transactions, snapshots, time travel.",
      "Compare Delta and Iceberg neutrally: ecosystem, adoption, features.",
      "Avoid many small files and over-high-cardinality partitioning.",
    ],
    explanationAr: [
      "Parquet صيغة ملفات عمودية (Columnar): قيم كل عمود متجاورة مضغوطة ومرمزة، فيقرأ الاستعلام الأعمدة التي يحتاجها فقط (Column Pruning)، ويستخدم إحصاءات كل مجموعة صفوف لتخطي ما لا يطابق مرشحه (Predicate Pushdown). مقابل CSV صفي نصي يقرأ كل شيء ويفسر الأنواع كل مرة، Parquet أسرع وأصغر ويحفظ المخطط. لهذا هو صيغة التحليل الافتراضية في منظومة Spark.",
      "تقسيم المجلدات (Directory Partitioning) يكتب البيانات في مجلدات بمفتاح مثل date=2026-01-01/country=EG، فيقصّ المحرك الأقسام غير المطابقة لمرشح التاريخ أو الدولة دون فتح ملفاتها: قص الأقسام (Partition Pruning). مفتاح التقسيم الجيد: يُرشَّح به كثيرًا وكارديناليته محدودة كتاريخ ودولة. مفتاح كمعرّف عميل بملايين القيم ينتج ملايين مجلدات وملفات صغيرة كارثية. والملفات الصغيرة الكثيرة عمومًا عبء فتح وجدولة؛ ادمجها دوريًا.",
      "جداول البحيرة (Lakehouse Table Formats) تضيف طبقة معاملات فوق ملفات Parquet في تخزين كائنات: Delta Lake بسجل معاملات، وApache Iceberg بلقطات (Snapshots) وبيانات وصفية. كلاهما يمنح معاملات ACID (ذرية واتساق وعزل ودوام)، وسفرًا زمنيًا (Time Travel) لقراءة نسخة سابقة، وتطور مخطط (Schema Evolution) مضبوطًا، وحذفًا وتحديثًا على مستوى الصف بعمليات دمج. الفرق عمليًا منظومة وتبنٍّ وأدوات محيطة أكثر منه فيزياء؛ اختر بما تدعمه منصتك وفريقك.",
    ],
    explanationEn: [
      "Parquet is a columnar file format: each column's values sit together, compressed and encoded, so a query reads only needed columns (column pruning) and uses per-row-group statistics to skip what cannot match its filter (predicate pushdown). Versus row-wise text CSV reading everything and re-parsing types each time, Parquet is faster, smaller, and schema-preserving. Hence it is the default analytics format in the Spark ecosystem.",
      "Directory partitioning writes data into key folders like date=2026-01-01/country=EG, so the engine prunes partitions not matching date or country filters without opening their files: partition pruning. A good partition key is frequently filtered with limited cardinality, like date and country. A key like customer ID with millions of values creates millions of folders and catastrophic small files. Many small files generally burden opening and scheduling; compact them periodically.",
      "Lakehouse table formats add a transaction layer over Parquet files in object storage: Delta Lake with a transaction log, Apache Iceberg with snapshots and metadata. Both grant ACID transactions (atomicity, consistency, isolation, durability), time travel to read an earlier version, controlled schema evolution, and row-level delete/update via merge operations. Practically the difference is ecosystem, adoption, and surrounding tools more than physics; choose what your platform and team support.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: اكتب مقسمًا واقرأ بقصّ",
          en: "From zero: write partitioned, read with pruning",
        },
        paragraphs: {
          ar: [
            "مثال سهل سطرًا سطرًا: (1) طلبات بتاريخ ودولة ومبلغ. (2) كتابة Parquet مقسمة بالتاريخ. (3) قراءة بمرشح تاريخ واحد: المحرك يفتح مجلد ذلك التاريخ فقط. (4) عرض الناتج وعدّه. توقع: تاريخ 2026-01-01 فيه طلبان EG وSA بمبلغي 120 و200.",
            "المخرجات متوقعة موثقة وبنية المجلدات توضيحية. جرّب مرشح دولة مع تقسيم تاريخ فقط ولاحظ أن قص الدولة لا يحدث بمجلدات؛ المرشح يعمل لكن بقراءة أوسع، وهنا قيمة اختيار مفتاح التقسيم.",
          ],
          en: [
            "An easy example line by line: (1) orders with date, country, amount. (2) write Parquet partitioned by date. (3) read with one-date filter: engine opens only that date's folder. (4) show and count. Predict: 2026-01-01 has two orders EG and SA, amounts 120 and 200.",
            "Output is documented expected output; folder structure is illustrative. Try a country filter with date-only partitioning and notice country pruning does not happen via folders; the filter works but reads wider — the value of partition-key choice.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from pyspark.sql import SparkSession, functions as F\nspark = SparkSession.builder.master("local[*]").appName("formats").getOrCreate()\ndf = spark.createDataFrame([\n    (1,"2026-01-01","EG",120.0),(2,"2026-01-01","SA",200.0),\n    (3,"2026-01-02","EG",80.0)], ["id","date","country","amount"])\n# كتابة مقسمة بالتاريخ: مجلد لكل تاريخ\ndf.write.mode("overwrite").partitionBy("date").parquet("out/orders_by_date")\n# قراءة بقصّ أقسام: مجلد تاريخ واحد فقط يُفتح\none_day = spark.read.parquet("out/orders_by_date").filter(F.col("date")=="2026-01-01")\none_day.show(); print("rows:", one_day.count())',
          explanation: {
            ar: "سطرًا سطرًا: (1-4) جدول 3 طلبات بتاريخين. (5) كتابة Parquet بمجلدات تاريخ. (6-7) قراءة مرشحة بتاريخ واحد قصًّا للأقسام وعرض وعدّ: صفان كما توقعت.",
            en: "Line by line: (1-4) three orders over two dates. (5) Parquet write with date folders. (6-7) date-filtered read with partition pruning, show and count: two rows as predicted.",
          },
          expectedOutput:
            "+---+-------+------+----------+\n| id|country|amount|      date|\n+---+-------+------+----------+\n|  1|     EG| 120.0|2026-01-01|\n|  2|     SA| 200.0|2026-01-01|\n+---+-------+------+----------+\nrows: 2",
        },
      },
      {
        title: {
          ar: "Delta وIceberg: معاملات فوق بحيرة ملفات",
          en: "Delta and Iceberg: transactions over a file lake",
        },
        paragraphs: {
          ar: [
            "بحيرة ملفات خام بلا طبقة جداول تعاني: كتابة نصف مكتملة يراها قارئ، وتحديث صف مستحيل عمليًا، ولا نسخة سابقة للرجوع. طبقة الجدول تسجل كل عملية في سجل أو لقطة ذرية: القارئ يرى نسخة كاملة قديمة أو جديدة لا خليطًا. السفر الزمني يقرأ لقطة أمس لتدقيق أو استرجاع خطأ، وتطور المخطط يضيف عمودًا بقواعد لا بكسر قراء قدامى.",
            "عمليات دمج (MERGE) تحدّث وتدرج وتحذف صفوفًا بمفتاح، وهي أساس خطوط التحديث التدريجي الحديثة بدل إعادة كتابة الجدول كله. كلفتها إعادة كتابة ملفات متأثرة؛ صمم مفاتيح وتقسيمًا يجعلان التأثير محليًا.",
          ],
          en: [
            "A raw file lake without a table layer suffers: readers see half-finished writes, row updates are practically impossible, and no earlier version exists to return to. The table layer records each operation in an atomic log or snapshot: readers see a complete old or new version, never a mixture. Time travel reads yesterday's snapshot for audit or error recovery; schema evolution adds columns by rules without breaking old readers.",
            "MERGE operations update, insert, and delete rows by key — the basis of modern incremental pipelines instead of rewriting whole tables. Their cost is rewriting affected files; design keys and partitioning to keep impact local.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي صيغة تخزين؟",
            en: "Decision: which storage format?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تبادل بسيط وملفات صغيرة مقروءة بشريًا",
                "CSV/JSON بحذر",
                "بساطة تبادل لا أداء تحليل",
              ],
              cellsEn: [
                "Simple exchange, small human-readable files",
                "CSV/JSON with care",
                "Exchange simplicity, not analytics performance",
              ],
            },
            {
              cellsAr: [
                "تحليل موزع قراءة غالبة بلا تحديثات صفية",
                "Parquet مقسم بوعي",
                "عمودي مضغوط وقص أعمدة وأقسام",
              ],
              cellsEn: [
                "Distributed analytics, read-mostly, no row updates",
                "Consciously partitioned Parquet",
                "Columnar, compressed, column/partition pruning",
              ],
            },
            {
              cellsAr: [
                "بحيرة بمعاملات وتحديثات وسفر زمني",
                "Delta أو Iceberg حسب المنصة",
                "ACID ولقطات وتطور مخطط فوق Parquet",
              ],
              cellsEn: [
                "Lake with transactions, updates, time travel",
                "Delta or Iceberg per platform",
                "ACID, snapshots, schema evolution over Parquet",
              ],
            },
            {
              cellsAr: [
                "تقسيم بمعرّف عميل ملايين القيم",
                "لا تفعل: مفتاح محدود الكاردينالية",
                "ملايين مجلدات وملفات صغيرة كارثية",
              ],
              cellsEn: [
                "Partitioning by million-value customer ID",
                "Do not: limited-cardinality key",
                "Millions of folders and catastrophic small files",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الملفات الصغيرة: مرض البحيرات الصامت",
          en: "Small files: the silent lake disease",
        },
        paragraphs: {
          ar: [
            "كتابة متكررة صغيرة أو تقسيم مفرط أو أقسام كثيرة تنتج آلاف ملفات بميغابايتات قليلة؛ كل ملف عبء فتح وجدولة وبيانات وصفية، والاستعلام يزحف رغم صغر البيانات. العلاج: coalesce أو repartition قبل كتابة لعدد ملفات مستهدف بحجم معقول، وضغط دوري (Compaction) بعمليات مثل OPTIMIZE في Delta أو إعادة كتابة ملفات Iceberg، ومراقبة عدد الملفات ومتوسط حجمها كمؤشر صحة.",
            "حجم ملف مستهدف شائع عشرات إلى مئات الميغابايت حسب المحرك والتخزين؛ قس أثره على قراءاتك الفعلية بدل نسخ رقم من مقال.",
          ],
          en: [
            "Frequent small writes, excessive partitioning, or many partitions produce thousands of few-megabyte files; each file burdens opening, scheduling, and metadata, and queries crawl despite small data. Cure: coalesce or repartition before writing to a target file count of reasonable size, periodic compaction via operations like Delta OPTIMIZE or Iceberg file rewrite, and monitoring file count and average size as a health metric.",
            "A common target file size is tens to hundreds of MB depending on engine and storage; measure its effect on your real reads instead of copying a number from an article.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# كتابة بعدد ملفات مستهدف بدل آلاف صغيرة (متوقع موثق)\n# coalesce يدمج أقسامًا قبل الكتابة فيقل عدد الملفات الناتجة\n(df.coalesce(2).write.mode("overwrite")\n   .partitionBy("date").parquet("out/orders_compact"))\nprint("written with at most 2 files per date partition (illustrative)")',
          explanation: {
            ar: "سطرًا سطرًا: (1) تعليق الهدف. (2-3) دمج لقسمين ثم كتابة مقسمة بالتاريخ. (4) طباعة توضيحية؛ العدد الفعلي يتفاعل مع أقسام التاريخ وبياناتك.",
            en: "Line by line: (1) goal comment. (2-3) coalesce to two partitions then date-partitioned write. (4) illustrative print; actual count interacts with date partitions and your data.",
          },
          expectedOutput:
            "written with at most 2 files per date partition (illustrative)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راقب عدد الملفات ومتوسط حجمها",
            en: "Tip: monitor file count and average size",
          },
          body: {
            ar: "مؤشرا صحة بحيرة بسيطان يكشفان مرض الملفات الصغيرة قبل أن يخنق الاستعلامات.",
            en: "Two simple lake-health metrics reveal small-file disease before it chokes queries.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقسيم بكاردينالية عالية كمعرّف عميل",
          en: "Mistake: partitioning by high cardinality like customer ID",
        },
        body: {
          ar: "ملايين مجلدات وملفات صغيرة؛ مفتاح التقسيم مرشح متكرر محدود القيم كتاريخ.",
          en: "Millions of folders and small files; partition key should be a frequent filter with limited values, like date.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: CSV صيغة تحليل ضخم افتراضية",
          en: "Mistake: CSV as default huge-analytics format",
        },
        body: {
          ar: "قراءة كل الأعمدة وتفسير نص وأنواع كل مرة؛ Parquet عمودي بمخطط وضغط وقص.",
          en: "Reading all columns and re-parsing text/types every time; Parquet is columnar with schema, compression, pruning.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بحيرة خام لتحديثات صفية ومعاملات",
          en: "Mistake: raw lake for row updates and transactions",
        },
        body: {
          ar: "لا ذرية ولا سفر زمني ولا دمج صفوف؛ طبقة Delta أو Iceberg لهذا الغرض.",
          en: "No atomicity, time travel, or row merge; Delta or Iceberg layer exists for this.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر مفتاح تقسيم",
          en: "Exercise: choose a partition key",
        },
        prompt: {
          ar: "جدول أحداث يُرشَّح غالبًا بالتاريخ وأحيانًا بالدولة، وفيه معرّف مستخدم بملايين القيم. اختر تقسيمًا وبرر، واذكر ما ترفضه ولماذا.",
          en: "Events table usually filtered by date, sometimes country, with million-value user ID. Choose partitioning and justify; state what you reject and why.",
        },
        requirements: {
          ar: [
            "مفتاح أو مفتاحان مرتبان بتعليل كاردينالية وترشيح.",
            "رفض معرّف المستخدم بتعليل ملفات صغيرة.",
          ],
          en: [
            "One or two ordered keys justified by cardinality and filtering.",
            "Reject user ID with small-files reasoning.",
          ],
        },
        hint: {
          ar: "الأكثر ترشيحًا ومحدود القيم أولًا.",
          en: "Most-filtered and limited-value first.",
        },
        solution: {
          language: "bash",
          code: "cat > part.txt <<'EOF'\npartition by date, then country if volume justifies\nreject user_id: millions of folders/small files\nmonitor file count and average size; compact periodically\nEOF\ncat part.txt",
          explanation: {
            ar: "تقسيم يخدم مرشحات فعلية بلا انفجار ملفات.",
            en: "Partitioning serving real filters without file explosion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سفر زمني لتدقيق",
          en: "Exercise: time travel for audit",
        },
        prompt: {
          ar: "تقرير أمس اختلف عن اليوم بعد كتابة خاطئة. اشرح كيف تساعد طبقة Delta/Iceberg على التدقيق والاسترجاع، وما الذي لا تستطيع بحيرة Parquet خام فعله بسهولة.",
          en: "Yesterday's report differs from today's after a bad write. Explain how a Delta/Iceberg layer helps audit and recovery, and what a raw Parquet lake cannot easily do.",
        },
        requirements: {
          ar: [
            "ذكر لقطات/سجل معاملات وقراءة نسخة سابقة.",
            "مقارنة صريحة ببحيرة خام.",
          ],
          en: [
            "Mention snapshots/transaction log and reading an earlier version.",
            "Explicit comparison with raw lake.",
          ],
        },
        hint: {
          ar: "نسخة كاملة ذرية لكل عملية هي المفتاح.",
          en: "A complete atomic version per operation is the key.",
        },
        solution: {
          language: "bash",
          code: "cat > travel.txt <<'EOF'\ntable layer: read yesterday snapshot, diff, restore/merge fix\nraw lake: overwritten files, no atomic version to return to\nEOF\ncat travel.txt",
          explanation: {
            ar: "لقطات ذرية تجعل الخطأ قابلًا للتدقيق والاسترجاع لا نهائيًا.",
            en: "Atomic snapshots make errors auditable and recoverable, not final.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Parquet عمودي مضغوط بمخطط وقص أعمدة ومرشحات مدفوعة.",
      "تقسيم مجلدات بمفتاح مرشح محدود الكاردينالية يقص المسح.",
      "Delta وIceberg معاملات ACID ولقطات وسفر زمني وتطور مخطط.",
      "ملفات صغيرة كثيرة مرض صامت؛ ادمج واضغط وراقب الأحجام.",
      "اختر طبقة الجدول بمنصة فريقك لا بخرافة تفوق مطلق.",
    ],
    takeawaysEn: [
      "Parquet is columnar, compressed, schema-bearing, with column pruning and pushed filters.",
      "Directory partitioning by a limited-cardinality filter key prunes scans.",
      "Delta and Iceberg bring ACID transactions, snapshots, time travel, schema evolution.",
      "Many small files are a silent disease; coalesce, compact, monitor sizes.",
      "Choose the table layer by your team's platform, not absolute-superiority myths.",
    ],
    glossary: [
      {
        term: "Parquet",
        definition: {
          ar: "صيغة ملفات عمودية مضغوطة بمخطط للتحليل.",
          en: "Columnar compressed file format with schema for analytics.",
        },
      },
      {
        term: "قص الأقسام (Partition Pruning)",
        definition: {
          ar: "تخطي مجلدات لا تطابق مرشح التقسيم.",
          en: "Skipping folders not matching the partition filter.",
        },
      },
      {
        term: "Delta Lake",
        definition: {
          ar: "طبقة جداول بسجل معاملات فوق Parquet.",
          en: "Table layer with transaction log over Parquet.",
        },
      },
      {
        term: "Apache Iceberg",
        definition: {
          ar: "صيغة جداول مفتوحة بلقطات وبيانات وصفية.",
          en: "Open table format with snapshots and metadata.",
        },
      },
      {
        term: "السفر الزمني (Time Travel)",
        definition: {
          ar: "قراءة نسخة سابقة من جدول لتدقيق أو استرجاع.",
          en: "Reading an earlier table version for audit or recovery.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# كتابة مقسمة وقراءة بقص (متوقع موثق)\ndf.write.mode('overwrite').partitionBy('date').parquet('out/orders_by_date')\nspark.read.parquet('out/orders_by_date').filter(F.col('date')=='2026-01-01').show()",
    quiz: [
      {
        questionAr: "لماذا يقرأ استعلام عمودين من Parquet أسرع من CSV غالبًا؟",
        questionEn:
          "Why does a two-column query usually read Parquet faster than CSV?",
        optionsAr: [
          "لأنه يقرأ العمودين فقط مضغوطين بمخطط ويتخطى مجموعات بمرشحات",
          "لأنه يحذف باقي الأعمدة نهائيًا من الملف، لأن زيادة الموارد وحدها تعالج كل سبب بطء أو خطأ منطقي في الخط",
          "لأنه يعمل على السائق فقط",
          "لأنه يلغي الحاجة إلى أقسام",
        ],
        optionsEn: [
          "It reads only the two columns, compressed with schema, skipping row groups by filters",
          "It permanently deletes other columns from the file, because adding resources alone fixes every cause of slowness or logic error in the pipeline",
          "It runs only on the driver",
          "It removes the need for partitions",
        ],
        answer: 0,
        explanationAr: "قص أعمدة وضغط وإحصاءات مجموعات صفوف هي جوهر العمودية.",
        explanationEn:
          "Column pruning, compression, and row-group statistics are columnar essence.",
      },
      {
        questionAr: "أي مفتاح تقسيم مجلدات كارثي غالبًا؟",
        questionEn: "Which directory partition key is usually catastrophic?",
        optionsAr: [
          "تاريخ يومي يرشح به كل تقرير",
          "معرّف مستخدم بملايين القيم الفريدة",
          "دولة بعشرات القيم ترشح أحيانًا، حتى لو أدى ذلك إلى مضاعفة الصفوف أو نشر أرقام غير موثوقة للمستهلكين",
          "شهر وسنة للتقارير الشهرية",
        ],
        optionsEn: [
          "Daily date filtered by every report",
          "User ID with millions of unique values",
          "Country with tens of values filtered sometimes, even if that duplicates rows or publishes unreliable numbers to consumers",
          "Month and year for monthly reports",
        ],
        answer: 1,
        explanationAr: "كاردينالية عالية تنفجر مجلدات وملفات صغيرة.",
        explanationEn: "High cardinality explodes folders and small files.",
      },
      {
        questionAr: "ما الذي تضيفه Delta/Iceberg فوق ملفات Parquet خام؟",
        questionEn: "What do Delta/Iceberg add over raw Parquet files?",
        optionsAr: [
          "إلغاء الحاجة إلى تخزين",
          "تحويل البيانات إلى صور",
          "معاملات ACID ولقطات وسفر زمني وتطور مخطط ودمج صفوف",
          "منع أي قراءة موزعة",
        ],
        optionsEn: [
          "Removing the need for storage",
          "Converting data to images",
          "ACID transactions, snapshots, time travel, schema evolution, row merge",
          "Forbidding distributed reads",
        ],
        answer: 2,
        explanationAr: "طبقة معاملات وبيانات وصفية فوق ملفات البحيرة.",
        explanationEn: "A transaction and metadata layer over lake files.",
      },
      {
        questionAr:
          "استعلامات تزحف وبياناتك صغيرة وملفاتك آلاف بميغابايتات قليلة. التشخيص؟",
        questionEn:
          "Queries crawl, data is small, files are thousands of few MB. Diagnosis?",
        optionsAr: [
          "ذاكرة سائق زائدة",
          "مخطط صريح يبطئ دائمًا",
          "مفاتيح ربط نظيفة أكثر من اللازم",
          "مرض ملفات صغيرة: عبء فتح وجدولة؛ ادمج واضغط",
        ],
        optionsEn: [
          "Excess driver memory",
          "Explicit schema always slows",
          "Join keys too clean",
          "Small-file disease: opening/scheduling overhead; coalesce and compact",
        ],
        answer: 3,
        explanationAr: "عدد الملفات نفسه كلفة حتى لو صغر مجموع البيانات.",
        explanationEn:
          "File count itself is cost even when total data is small.",
      },
    ],
  },
  {
    slug: "caching-persistence-and-unit2-project",
    titleAr: "التخزين المؤقت والثبات ومشروع الوحدة الثانية",
    titleEn: "Caching, Persistence, and the Unit-Two Project",
    summaryAr:
      "متى تخزن نتيجة وسيطة في الذاكرة ومتى يكون التخزين عبئًا؟ مستويات ثبات وذاكرة وcheckpoint، ثم مشروع وحدة ثانية يجمع ربطًا وتجميعًا ونافذة وكتابة مقسمة بتقرير أداء.",
    summaryEn:
      "When do you cache an intermediate result in memory and when is caching a burden? Persistence levels, memory, and checkpointing, then a unit-two project combining join, aggregation, window, and partitioned write with a performance report.",
    duration: "90 دقيقة",
    source:
      "https://spark.apache.org/docs/latest/rdd-programming-guide.html#rdd-persistence",
    prerequisitesAr: [
      "كل الوحدة الثانية: API وSQL وتقسيم وربط ونوافذ وصيغ.",
      "كسل وأفعال متكررة تعيد الحساب.",
    ],
    prerequisitesEn: [
      "All unit two: API, SQL, partitioning, joins, windows, formats.",
      "Laziness and repeated actions recomputing.",
    ],
    objectivesAr: [
      "اختيار cache لبيانات يعاد استخدامها وحساب عائده وكلفته.",
      "التمييز بين مستويات ثبات ذاكرة وقرص ونسخ، وcheckpoint لقطع النسب.",
      "تحرير التخزين بـunpersist وإدارة ضغط ذاكرة المنفذين.",
      "بناء مشروع وحدة: ربط بث وتجميع ونافذة وكتابة مقسمة موثقة.",
      "كتابة تقرير أداء: خطة وخلط وأقسام وملفات وقرارات مبررة.",
    ],
    objectivesEn: [
      "Choose cache for reused data and compute its return and cost.",
      "Distinguish memory/disk/replica persistence levels and checkpointing to cut lineage.",
      "Release storage with unpersist and manage executor memory pressure.",
      "Build unit project: broadcast join, aggregation, window, documented partitioned write.",
      "Write a performance report: plan, shuffle, partitions, files, justified decisions.",
    ],
    explanationAr: [
      "التخزين المؤقت (Cache) يحتفظ بنتيجة وسيطة في ذاكرة المنفذين بعد أول حساب، فتقرأها أفعال لاحقة دون إعادة الخطة من المصدر. يفيد عندما يعاد استخدام وسيط مكلف مرات: استكشاف تفاعلي، أو فروع تقارير من قاعدة منظفة واحدة، أو تكرار خوارزمي. يضر عندما يستخدم مرة واحدة: كلفة كتابة للذاكرة وضغط يزاحم التنفيذ وربما إخلاء وانسكاب. القاعدة: خزّن ما يعاد استخدامه مقاسًا، وحرّره بـunpersist عند انتهاء حاجته.",
      "الثبات (Persistence) بمستويات: ذاكرة فقط، أو ذاكرة وقرص عند الفيض، أو قرص فقط، وبنسخ مكررة أحيانًا. DataFrame cache افتراضيًا ذاكرة وقرص بتمثيل عمودي مضغوط. أما نقطة الحفظ (Checkpoint) فتكتب البيانات لتخزين موثوق وتقطع نسب الحساب الطويل، مفيدة في تكرارات طويلة وتدفق؛ أبطأ من cache لكنها تنجو من موت منفذين وسائق بدرجة أكبر حسب الإعداد.",
      "مشروع الوحدة الثانية: خط مبيعات يربط طلبات ضخمة ببعد منتجات صغير بالبث، وينظف، ويجمع إيرادًا حسب دولة وفئة، ويحسب تراكميًا يوميًا بنافذة، ويكتب Parquet مقسمًا بالتاريخ، مع تقرير أداء يوثق الخطة والخلط والأقسام والملفات وقرار التخزين المؤقت. معيار الإتقان أن تبرر كل قرار برقم أو خطة لا بانطباع.",
    ],
    explanationEn: [
      "Caching keeps an intermediate result in executor memory after first computation, so later actions read it without re-running the plan from source. It helps when an expensive intermediate is reused: interactive exploration, report branches from one cleaned base, or algorithmic iteration. It harms when used once: memory-write cost and pressure competing with execution, possibly eviction and spill. Rule: cache measured reuse, release with unpersist when done.",
      "Persistence has levels: memory only, memory and disk on overflow, disk only, sometimes replicated. DataFrame cache defaults to memory-and-disk in compressed columnar form. Checkpointing writes data to reliable storage and cuts long computation lineage, useful in long iterations and streaming; slower than cache but survives executor and, depending on setup, driver loss better.",
      "Unit-two project: a sales pipeline joining huge orders to a small product dimension by broadcast, cleaning, aggregating revenue by country and category, computing daily running totals by window, writing date-partitioned Parquet, with a performance report documenting plan, shuffle, partitions, files, and caching decision. Mastery bar: justify every decision with a number or plan, not impression.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: cache يعاد استخدامه فعلًا",
          en: "From zero: cache that is genuinely reused",
        },
        paragraphs: {
          ar: [
            "مثال سهل سطرًا سطرًا: (1) طلبات وتنظيف مكلف نسبيًا. (2) cache للقاعدة المنظفة. (3) فعل أول count يطلق الحساب والتخزين. (4) تجميعان فرعيان من القاعدة نفسها يقرآن المخزون. (5) unpersist عند الانتهاء. توقع الأعداد: مكتملة موجبة 3 صفوف من بيانات المشروع المألوفة.",
            "المخرجات متوقعة موثقة والأزمنة بجهازك. جرّب حذف cache وقارن زمن الفرع الثاني على بيانات أكبر؛ على عينة صغيرة الفرق ضجيج، والقياس الصادق يحتاج حجمًا واقعيًا.",
          ],
          en: [
            "An easy example line by line: (1) orders and relatively expensive cleaning. (2) cache the cleaned base. (3) first count action triggers computation and storage. (4) two branch aggregations from the same base read the cache. (5) unpersist when done. Predict counts: completed positive rows are 3 from familiar project data.",
            "Output is documented expected output; timings depend on your machine. Try removing cache and compare second-branch time on larger data; on a tiny sample difference is noise, honest measurement needs realistic volume.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from pyspark.sql import SparkSession, functions as F\nspark = SparkSession.builder.master("local[*]").appName("cache").getOrCreate()\norders = spark.createDataFrame([\n    (1,"EG",120.0,"completed"),(2,"EG",80.0,"completed"),\n    (3,"SA",200.0,"completed"),(4,"SA",50.0,"cancelled")],\n    ["id","country","amount","status"])\nclean = orders.filter((F.col("status")=="completed") & (F.col("amount")>0)).cache()\nprint("base rows:", clean.count())  # فعل أول: حساب وتخزين\nclean.groupBy("country").agg(F.sum("amount").alias("revenue")).show()\nclean.agg(F.avg("amount").alias("avg_amount")).show()\nclean.unpersist()  # تحرير ذاكرة المنفذين',
          explanation: {
            ar: "سطرًا سطرًا: (1-4) جدول وتنظيف مع cache كسول حتى فعل. (5) count يحسب ويخزن: 3 صفوف. (6) تجميع دولة من المخزون. (7) متوسط عام 133.33 من المخزون. (8) تحرير صريح.",
            en: "Line by line: (1-4) table and cleaning with lazy cache until an action. (5) count computes and stores: 3 rows. (6) country aggregation from cache. (7) overall average 133.33 from cache. (8) explicit release.",
          },
          expectedOutput:
            "base rows: 3\n+-------+-------+\n|country|revenue|\n+-------+-------+\n|     EG|  200.0|\n|     SA|  200.0|\n+-------+-------+\n+----------+\n|avg_amount|\n+----------+\n|133.333...|\n+----------+",
        },
      },
      {
        title: {
          ar: "مشروع الوحدة: خط مبيعات متكامل القرارات",
          en: "Unit project: sales pipeline with integrated decisions",
        },
        paragraphs: {
          ar: [
            "ابنِ الخط بخطوات مسماة: raw طلبات ومنتجات، وcleaned بفراغات وسالب موثقة، وjoined ببث منتجات صغيرة بعد فحص فرادة مفتاحها، وdaily تجميع دولة وفئة وتاريخ، وrunning نافذة تراكمية، وكتابة Parquet مقسمة بالتاريخ بعدد ملفات مستهدف. كل خطوة قرار: لماذا بث؟ لماذا هذا التقسيم؟ هل cache يستحق؟",
            "تحقق يدويًا على عينة صغيرة قبل حجم كبير: مجاميع قبل الربط وبعده، وصفوف بعد التنظيف، وتراكمي أول يومين. ثم شغّل على حجم واقعي واجمع تقرير الأداء من explain وواجهة Spark وعدد الملفات.",
          ],
          en: [
            "Build with named steps: raw orders and products, cleaned with documented null/negative rules, joined broadcasting small products after key-uniqueness check, daily aggregation by country/category/date, running window totals, date-partitioned Parquet write with target file count. Every step a decision: why broadcast? why this partitioning? does cache earn its place?",
            "Hand-verify on a small sample before large volume: sums before and after join, rows after cleaning, first two days' running totals. Then run at realistic volume and gather the performance report from explain, Spark UI, and file count.",
          ],
        },
        table: {
          title: {
            ar: "قرار: cache أم checkpoint أم لا شيء؟",
            en: "Decision: cache, checkpoint, or neither?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "وسيط مكلف يعاد استخدامه في فروع تقارير",
                "cache ثم unpersist",
                "قراءة ذاكرة بدل إعادة خطة كاملة",
              ],
              cellsEn: [
                "Expensive intermediate reused across report branches",
                "cache then unpersist",
                "Memory read instead of full plan rerun",
              ],
            },
            {
              cellsAr: [
                "نتيجة تستخدم مرة واحدة في كتابة نهائية",
                "لا تخزين",
                "كلفة ذاكرة بلا إعادة استخدام تعوضها",
              ],
              cellsEn: [
                "Result used once in final write",
                "No caching",
                "Memory cost with no reuse to repay it",
              ],
            },
            {
              cellsAr: [
                "تكرار طويل بنسب حساب مهدد وكلفة فشل عالية",
                "checkpoint لتخزين موثوق",
                "قطع نسب ونجاة أفضل من cache ذاكري",
              ],
              cellsEn: [
                "Long iteration, fragile lineage, high failure cost",
                "checkpoint to reliable storage",
                "Cut lineage, survive better than memory cache",
              ],
            },
            {
              cellsAr: [
                "ذاكرة منفذين مضغوطة وانسكاب متكرر",
                "قلل cache أو مستوى قرص واعٍ",
                "مزاحمة التخزين للتنفيذ تكلف أكثر مما توفر",
              ],
              cellsEn: [
                "Executor memory pressured, repeated spill",
                "Reduce cache or conscious disk level",
                "Storage competing with execution costs more than it saves",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تقرير الأداء: أرقام تقرر لا انطباعات",
          en: "Performance report: numbers decide, not impressions",
        },
        paragraphs: {
          ar: [
            "تقريرك صفحة واحدة: حجم مدخل وصفوف، وخطة explain مختصرة بأنواع ربط وتبادلات، وعدد أقسام ومهام وأزمنة وسيط وأقصى، وخلط مقروء ومكتوب، وعدد ملفات خروج ومتوسط حجمها، وقرار cache بعائد مقاس، ومخاطر متبقية. قارن قبل تحسين وبعده بنفس البيانات؛ تحسين بلا خط أساس ادعاء.",
            "معيار إتقان الوحدة الثانية: زميل يقرأ تقريرك فيعيد إنتاج الخط ويفهم كل قرار ويعرف أين سيخنق النمو القادم أولًا. الوحدة الثالثة تنقل هذا للإنتاج: تدفق وأداء عميق وجودة واختبار ونشر ومشروع ختامي شامل.",
          ],
          en: [
            "Your report is one page: input size and rows, summarized explain with join types and exchanges, partition/task counts and median/max times, shuffle read/write, output file count and average size, cache decision with measured return, remaining risks. Compare before/after optimization on same data; improvement without a baseline is a claim.",
            "Unit-two mastery bar: a colleague reads your report, reproduces the pipeline, understands every decision, and knows where next growth will choke first. Unit three takes this to production: streaming, deep performance, quality, testing, deployment, and a comprehensive capstone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# هيكل تقرير أداء يملأ بأرقام تشغيل فعلي (قالب توثيق)\nreport = {\n  "input_rows": None, "join_type": "broadcast products (small, checked unique)",\n  "shuffle_partitions": None, "median_task_s": None, "max_task_s": None,\n  "output_files": None, "avg_file_mb": None, "cache_reuse_count": None}\nprint(report)  # املأ None من explain وواجهة Spark وعدّ الملفات',
          explanation: {
            ar: "سطرًا سطرًا: (1) تعليق القالب. (2-4) حقول تقرير من خطة وواجهة وملفات وقرار تخزين. (5) طباعة هيكل؛ القيم الفعلية من تشغيلك لا من قالب.",
            en: "Line by line: (1) template comment. (2-4) report fields from plan, UI, files, cache decision. (5) print structure; actual values come from your run, not the template.",
          },
          expectedOutput:
            "{'input_rows': None, 'join_type': 'broadcast products (small, checked unique)', ...}",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خط أساس قبل أي تحسين",
            en: "Tip: a baseline before any optimization",
          },
          body: {
            ar: "سجل زمنًا وخطة وخلطًا قبل التغيير؛ بلا خط أساس لا تعرف إن حسّنت أم نقلت الكلفة.",
            en: "Record time, plan, and shuffle before changing; without a baseline you cannot know if you improved or moved cost.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: cache لكل وسيط احتياطًا",
          en: "Mistake: caching every intermediate just in case",
        },
        body: {
          ar: "ذاكرة منفذين مزاحمة وانسكاب وإخلاء؛ خزّن إعادة استخدام مقاسة فقط وحرّر بعدها.",
          en: "Executor-memory competition, spill, eviction; cache only measured reuse and release after.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان unpersist في جلسة طويلة",
          en: "Mistake: forgetting unpersist in a long session",
        },
        body: {
          ar: "مخزونات قديمة تحجز ذاكرة أعمال لاحقة؛ حرّر عند انتهاء الحاجة صراحة.",
          en: "Old caches hold memory from later work; release explicitly when done.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقرير أداء بانطباعات بلا خط أساس",
          en: "Mistake: performance report of impressions without baseline",
        },
        body: {
          ar: "أرقام قبل وبعد بنفس البيانات هي الدليل؛ غيرها ادعاءات تسويقية داخلية.",
          en: "Before/after numbers on same data are evidence; otherwise internal marketing claims.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين مشروع: نفّذ خط الوحدة",
          en: "Project exercise: implement the unit pipeline",
        },
        prompt: {
          ar: "نفّذ خط المشروع على عينة من صنعك فيها بعد منتجات صغير وطلبات بتاريخ ودولة وفئة: تنظيف موثق، فحص فرادة، ربط بث، تجميع يومي، تراكمي نافذة، كتابة مقسمة. سلّم كودًا ومتوقعًا يدويًا لعينة.",
          en: "Implement the unit pipeline on your own sample with small product dimension and orders by date/country/category: documented cleaning, uniqueness check, broadcast join, daily aggregation, window running total, partitioned write. Deliver code and hand-expected sample.",
        },
        requirements: {
          ar: [
            "خطوات مسماة وقرارات معلقة في الكود.",
            "متوقع يدوي يطابق ناتج عينة.",
          ],
          en: [
            "Named steps with decisions commented in code.",
            "Hand-expected matching sample output.",
          ],
        },
        hint: {
          ar: "ابدأ عينة 6 صفوف تعرف كل مجاميعها قبل أي حجم.",
          en: "Start with a 6-row sample whose every sum you know before any volume.",
        },
        solution: {
          language: "python",
          code: 'from pyspark.sql import functions as F\nfrom pyspark.sql.window import Window\n# فحص فرادة بعد المنتجات قبل ربط البث\ndupes = products.groupBy("product_id").count().filter("count>1")\nassert dupes.count() == 0, "duplicate product key"\njoined = clean_orders.join(F.broadcast(products), "product_id", "inner")\ndaily = joined.groupBy("date","country","category").agg(F.sum("amount").alias("revenue"))\nw = Window.partitionBy("country","category").orderBy("date")\nrunning = daily.withColumn("running_revenue", F.sum("revenue").over(w))\nrunning.write.mode("overwrite").partitionBy("date").parquet("out/daily_revenue")',
          explanation: {
            ar: "خط متكامل القرارات: فرادة وبث وتجميع ونافذة وكتابة مقسمة.",
            en: "Integrated-decision pipeline: uniqueness, broadcast, aggregation, window, partitioned write.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احكم على cache بالأرقام",
          en: "Exercise: judge cache by numbers",
        },
        prompt: {
          ar: "وسيط تنظيف يكلف 10 دقائق حسابًا ويعاد استخدامه 4 مرات، وكتابة cache تكلف دقيقة وقراءته نصف دقيقة كل مرة. احسب العائد الصافي وقرر، ثم حالة استخدام مرة واحدة.",
          en: "A cleaning intermediate costs 10 minutes to compute, reused 4 times; cache write costs 1 minute, each read half a minute. Compute net return and decide; then the single-use case.",
        },
        requirements: {
          ar: ["حساب كلفة بلا cache ومعه بخطوات.", "قرار للحالتين مبرر برقم."],
          en: [
            "Step-by-step cost without and with cache.",
            "Decision for both cases justified by number.",
          ],
        },
        hint: {
          ar: "بلا cache: 4×10. معه: 10+1+3×0.5 تقريبًا حسب عدّ أول استخدام.",
          en: "Without cache: 4×10. With: 10+1+3×0.5 roughly by first-use counting.",
        },
        solution: {
          language: "python",
          code: "no_cache = 4*10\nwith_cache = 10 + 1 + 3*0.5\nprint(no_cache, with_cache, no_cache-with_cache)  # 40 مقابل 12.5\nprint('single use: cache adds cost, no reuse to repay')",
          explanation: {
            ar: "عائد ضخم عند إعادة استخدام، وعبء صافٍ عند استخدام واحد.",
            en: "Huge return on reuse, pure burden on single use.",
          },
        },
      },
    ],
    takeawaysAr: [
      "cache لإعادة استخدام مقاسة فقط؛ حرّره بـunpersist عند الانتهاء.",
      "مستويات ثبات توازن ذاكرة وقرصًا ونسخًا حسب ضغط وحاجة.",
      "checkpoint يقطع نسبًا طويلًا بنجاة أفضل وكلفة كتابة أعلى.",
      "مشروع الوحدة يدمج بثًا وتجميعًا ونافذة وكتابة مقسمة بقرارات مبررة.",
      "تقرير أداء بخط أساس وأرقام خطة وخلط وملفات هو دليل التحسين.",
    ],
    takeawaysEn: [
      "Cache only measured reuse; release with unpersist when done.",
      "Persistence levels balance memory, disk, and replicas by pressure and need.",
      "Checkpoint cuts long lineage with better survival and higher write cost.",
      "Unit project integrates broadcast, aggregation, window, partitioned write with justified decisions.",
      "A performance report with baseline and plan/shuffle/file numbers proves optimization.",
    ],
    glossary: [
      {
        term: "التخزين المؤقت (Cache)",
        definition: {
          ar: "احتفاظ بنتيجة وسيطة بذاكرة المنفذين لإعادة استخدام.",
          en: "Keeping an intermediate result in executor memory for reuse.",
        },
      },
      {
        term: "الثبات (Persistence)",
        definition: {
          ar: "مستويات تخزين ذاكرة وقرص ونسخ لبيانات وسيطة.",
          en: "Memory/disk/replica storage levels for intermediate data.",
        },
      },
      {
        term: "نقطة الحفظ (Checkpoint)",
        definition: {
          ar: "كتابة موثوقة تقطع نسب حساب طويل.",
          en: "Reliable write cutting long computation lineage.",
        },
      },
      {
        term: "unpersist",
        definition: {
          ar: "تحرير بيانات مخزنة من ذاكرة المنفذين صراحة.",
          en: "Explicitly releasing cached data from executor memory.",
        },
      },
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "قياس قبل تغيير لمقارنة عادلة بعده.",
          en: "Pre-change measurement for fair after comparison.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# cache لإعادة استخدام ثم تحرير (متوقع موثق)\nclean=orders.filter(F.col('status')=='completed').cache()\nprint(clean.count())\nclean.unpersist()",
    quiz: [
      {
        questionAr: "وسيط يستخدم مرة واحدة في كتابة نهائية. cache؟",
        questionEn: "Intermediate used once in a final write. Cache it?",
        optionsAr: [
          "لا؛ كلفة ذاكرة بلا إعادة استخدام تعوضها",
          "نعم دائمًا احتياطًا",
          "نعم بنسخ مكررة ثلاثية",
          "فقط إن كان الجدول صغيرًا جدًا",
        ],
        optionsEn: [
          "No; memory cost with no reuse to repay it",
          "Yes always, just in case",
          "Yes with triple replication",
          "Only if the table is very small",
        ],
        answer: 0,
        explanationAr: "عائد cache من إعادة الاستخدام؛ مرة واحدة عبء صافٍ.",
        explanationEn:
          "Cache return comes from reuse; single use is pure burden.",
      },
      {
        questionAr: "متى يتفوق checkpoint على cache؟",
        questionEn: "When does checkpoint beat cache?",
        optionsAr: [
          "عينة صغيرة تفاعلية سريعة، لأن الإعداد الافتراضي وحده يكفي دائمًا بلا ضبط أو مراقبة",
          "تكرار طويل بنسب هش وكلفة فشل عالية يحتاج قطع نسب ونجاة",
          "كتابة نهائية مرة واحدة",
          "عرض show لعشرين صفًا",
        ],
        optionsEn: [
          "Small fast interactive sample, because the default setting alone always suffices without tuning or monitoring",
          "Long iteration with fragile lineage and high failure cost needing lineage cut and survival",
          "One-time final write",
          "show of twenty rows",
        ],
        answer: 1,
        explanationAr: "كتابة موثوقة تقطع إعادة حساب طويلة عند الفشل.",
        explanationEn: "Reliable write cuts long recomputation on failure.",
      },
      {
        questionAr: "لماذا unpersist صراحة في جلسة طويلة؟",
        questionEn: "Why unpersist explicitly in a long session?",
        optionsAr: [
          "لزيادة عدد الأقسام تلقائيًا",
          "لحذف البيانات المصدر نهائيًا، مع تجاهل الانحراف والخلط وحدود ذاكرة المنفذين والسائق",
          "لتحرير ذاكرة منفذين من مخزون انتهت حاجته لأعمال لاحقة",
          "لتحويل DataFrame إلى RDD",
        ],
        optionsEn: [
          "To automatically increase partitions",
          "To permanently delete source data, while ignoring skew, shuffle, and executor and driver memory limits",
          "To free executor memory from cache no longer needed for later work",
          "To convert DataFrame to RDD",
        ],
        answer: 2,
        explanationAr: "ذاكرة محجوزة قديمة تزاحم عملًا جديدًا وانسكابًا.",
        explanationEn: "Old reserved memory competes with new work and spill.",
      },
      {
        questionAr: "دليل تحسين أداء مقبول مهنيًا؟",
        questionEn:
          "Professionally acceptable performance-improvement evidence?",
        optionsAr: [
          "شعور أن الوظيفة أسرع",
          "رقم واحد بعد التغيير بلا سياق",
          "عدد منفذين أكبر في أمر الإطلاق، في التطوير والإنتاج والتدفق والدفعات على حد سواء دائمًا",
          "خط أساس قبل وبعد بنفس البيانات: زمن وخطة وخلط وملفات",
        ],
        optionsEn: [
          "Feeling the job is faster",
          "One after-change number without context",
          "More executors in the launch command, in development, production, streaming, and batch alike, always",
          "Before/after baseline on same data: time, plan, shuffle, files",
        ],
        answer: 3,
        explanationAr: "مقارنة عادلة بنفس البيانات هي الدليل لا الانطباع.",
        explanationEn: "Fair same-data comparison is evidence, not impression.",
      },
    ],
  },
];
