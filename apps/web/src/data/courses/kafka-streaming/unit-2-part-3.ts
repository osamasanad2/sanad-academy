import type { CourseLesson } from "@/data/course-types";

export const kafkaStreamingUnit2Part3Lessons: CourseLesson[] = [
  {
    slug: "stream-joins-ksqldb-flink",
    titleAr:
      "ربط التدفقات (Stream Joins) وksqlDB وApache Flink: اختيار أداة المعالجة",
    titleEn:
      "Stream joins, ksqlDB, and Apache Flink: choosing a processing tool",
    summaryAr:
      "ربط تدفق بتدفق وتدفق بجدول، ومتى يكفي SQL على Kafka بـksqlDB، ومتى تحتاج محركًا كاملًا كـFlink أو مكتبة Kafka Streams داخل تطبيقك.",
    summaryEn:
      "Joining stream to stream and stream to table, when SQL over Kafka with ksqlDB suffices, and when you need a full engine like Flink or the Kafka Streams library inside your app.",
    duration: "85 دقيقة",
    source: "https://kafka.apache.org/documentation/streams/",
    prerequisitesAr: [
      "النوافذ والعلامات المائية ووقت الحدث.",
      "فكرة ربط جدولين بمفتاح في SQL.",
    ],
    prerequisitesEn: [
      "Windows, watermarks, and event time.",
      "The idea of joining two tables by key in SQL.",
    ],
    objectivesAr: [
      "تمييز تدفق (Stream) من جدول (Table) بوصفهما وجهي بيانات واحدة.",
      "شرح ربط تدفق بجدول للإثراء وربط تدفق بتدفق داخل نافذة.",
      "مقارنة Kafka Streams وksqlDB وFlink بمعايير اختيار عملية.",
      "إثراء حدث طلب ببيانات عميل بمحاكاة Python.",
      "تجنب ربط بلا مفتاح أو نافذة ينفجر حالة وكلفة.",
    ],
    objectivesEn: [
      "Distinguish stream from table as two views of the same data.",
      "Explain stream-table join for enrichment and stream-stream join in a window.",
      "Compare Kafka Streams, ksqlDB, and Flink with practical selection criteria.",
      "Enrich an order event with customer data in Python simulation.",
      "Avoid keyless or windowless joins exploding state and cost.",
    ],
    explanationAr: [
      "التدفق والجدول وجهان لبيانات واحدة: تدفق طلبات سجل أحداث متعاقبة، وجدول أحدث حالة لكل طلب هو نتيجة طي التدفق على مفتاحه. موضوع مضغوط بالحذف جدول حي، وموضوع أحداث تدفق. معالجة التدفقات تتنقل بين الوجهين: تجمّع تدفقًا في جدول نتائج، وتربط تدفقًا بجدول لإثرائه. فهم هذه الثنائية (Stream-Table Duality) مفتاح Kafka Streams وksqlDB معًا.",
      "ربطان أساسيان: تدفق بجدول (Stream-Table Join) للإثراء: حدث طلب يصل فيُربط بمفتاح العميل بجدول عملاء ليضيف اسمه ومدينته لحظة المعالجة. وتدفق بتدفق (Stream-Stream Join) داخل نافذة زمنية: حدث نقرة وحدث شراء للعميل نفسه خلال ساعة يرتبطان لقياس تحويل إعلان. الثاني يحتاج نافذة حتمًا لأن تدفقين لا نهائيين بلا حدود زمنية ربطهما حالة لا نهائية. وكل ربط يحتاج مفتاحًا مشتركًا مقسمًا باتساق، وإلا إعادة تقسيم مكلفة عبر موضوع وسيط.",
      "الأدوات ثلاث عائلات: Kafka Streams مكتبة داخل تطبيقك بلغة Java غالبًا، تنشر معه وتتوسع بنسخه، مثالية لمعالجة داخل خدمة تملكها بلا عنقود إضافي. ksqlDB قاعدة تدفقات بـSQL فوق Kafka: استعلامات مستمرة تنشئ تدفقات وجداول مشتقة، سريعة للتحليلات والنماذج وفرق SQL. Apache Flink محرك معالجة تدفقات مستقل كامل: نوافذ وعلامات مائية وحالة ضخمة وربط معقد على عنقود خاص، الأقوى والأثقل تشغيلًا. Spark Structured Streaming خيار رابع لفرق Spark ودفعات صغيرة. لا أداة أفضل مطلقًا؛ ملاءمة فريق وحجم وتعقيد.",
      "أخطاء ربط قاتلة: ربط بلا مفتاح متسق التقسيم فيضيع تطابق أو يكلف إعادة تقسيم ضخمة، نافذة ربط تدفقين واسعة بلا حساب حالة فتنفجر ذاكرة المعالج، وجدول إثراء غير مكتمل التحميل عند بدء المعالجة فيثرى أول أحداث بفراغ. صمم مفاتيح مواضيعك من البداية باتساق ربط مستقبلي، واحسب حالة كل ربط، واختبر بدءًا باردًا بجدول إثراء فارغ.",
    ],
    explanationEn: [
      "Stream and table are two views of one data: an orders stream is a sequence of events; a latest-state-per-order table is that stream folded by key. A compacted topic is a living table; an events topic is a stream. Stream processing moves between views: aggregating a stream into a results table, joining a stream to a table to enrich it. This stream-table duality is the key to both Kafka Streams and ksqlDB.",
      "Two basic joins: stream-table join for enrichment — an order event arrives and joins by customer key to a customers table adding name and city at processing time. Stream-stream join inside a time window — a click event and purchase event for the same customer within an hour join to measure ad conversion. The second needs a window necessarily because two infinite streams with no time bound mean infinite join state. Every join needs a shared consistently partitioned key, else costly repartitioning via an intermediate topic.",
      "Tools form three families: Kafka Streams is a library inside your app, usually Java, deployed and scaled with it, ideal for processing inside a service you own with no extra cluster. ksqlDB is a streaming database with SQL over Kafka: continuous queries creating derived streams and tables, fast for analytics, prototypes, and SQL teams. Apache Flink is a full standalone stream-processing engine: windows, watermarks, huge state, complex joins on its own cluster, strongest and heaviest to operate. Spark Structured Streaming is a fourth option for Spark teams and micro-batches. No tool is best absolutely; fit of team, scale, and complexity decides.",
      "Fatal join mistakes: joining without consistently partitioned keys so matches are lost or repartitioning is huge, a wide stream-stream window with no state sizing exploding processor memory, and an enrichment table not fully loaded at processing start so first events enrich with emptiness. Design topic keys from the start for future join consistency, size every join's state, and test cold start with an empty enrichment table.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة: إثراء حدث طلب بجدول عملاء",
          en: "Simulation: enriching an order event from a customers table",
        },
        paragraphs: {
          ar: [
            "جدول عملاء حي من موضوع مضغوط، وحدثا طلب يصلان فيثرى كل منهما باسم العميل ومدينته، وعميل مجهول يعالج بسياسة معلنة لا انهيار.",
          ],
          en: [
            "A living customers table from a compacted topic; two order events arrive and each enriches with customer name and city, and an unknown customer is handled by declared policy, not a crash.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ربط تدفق بجدول: إثراء طلبات ببيانات عملاء\ncustomers = {"sara": ("Sara Ali", "Cairo"), "omar": ("Omar Adel", "Giza")}\norders = [("sara", 42, 25000), ("omar", 43, 9900), ("guest", 44, 5000)]\nfor customer_id, order_id, amount in orders:\n    name, city = customers.get(customer_id, ("unknown", "unknown"))\n    print(f"order {order_id} by {name} from {city} amount_cents={amount}")',
          explanation: {
            ar: "الجدول في الذاكرة هنا يحاكي جدول حالة Kafka Streams أو ksqlDB المحمل من موضوع مضغوط. المجهول لا يوقف التدفق بل يعلّم بقيم صريحة تراقب نسبتها؛ نسبة مجهولين مرتفعة إنذار بيانات مرجعية ناقصة.",
            en: "The in-memory table simulates a Kafka Streams or ksqlDB state table loaded from a compacted topic. Unknown does not halt the stream but is marked with explicit values whose rate is monitored; a high unknown rate alarms incomplete reference data.",
          },
          expectedOutput:
            "order 42 by Sara Ali from Cairo amount_cents=25000\norder 43 by Omar Adel from Giza amount_cents=9900\norder 44 by unknown from unknown amount_cents=5000",
        },
      },
      {
        title: {
          ar: "استعلام ksqlDB مستمر لتجميع مبيعات",
          en: "A continuous ksqlDB query aggregating sales",
        },
        paragraphs: {
          ar: [
            "SQL مألوف ينشئ جدول مبيعات لكل عميل يتحدث باستمرار مع كل حدث جديد. هذا نموذج موثق الشكل؛ تشغيله يحتاج خادم ksqlDB وعنقود Kafka غير متوفرين هنا.",
          ],
          en: [
            "Familiar SQL creating a per-customer sales table updating continuously with each new event. Documented-shape model; running it needs a ksqlDB server and Kafka cluster unavailable here.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- جدول مبيعات حي لكل عميل (نموذج موثق الشكل)\nCREATE TABLE sales_by_customer AS\n  SELECT customer_id,\n         COUNT(*) AS orders,\n         SUM(amount_cents) AS total_cents\n  FROM orders_stream\n  GROUP BY customer_id\n  EMIT CHANGES;",
          explanation: {
            ar: "EMIT CHANGES يعني نشر كل تحديث جدول كحدث جديد لمستهلكين لاحقين. الاستعلام مستمر لا ينتهي ما دام التدفق حيًا، بعكس استعلام قاعدة بيانات تقليدي يجيب مرة وينتهي.",
            en: "EMIT CHANGES publishes each table update as a new event for downstream consumers. The query is continuous, never ending while the stream lives, unlike a traditional database query answering once.",
          },
          expectedOutput:
            "(continuous query running, table sales_by_customer updating)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "نتيجة توضيحية",
            en: "Illustrative result",
          },
          body: {
            ar: "تشغيل ksqlDB فعلي يحتاج خادمه وعنقود Kafka؛ صيغة SQL من وثائق ksqlDB والنتيجة موصوفة لا مشغّلة هنا. محاكاة الإثراء قبلها مشغّلة بمخرجات حرفية.",
            en: "Running real ksqlDB needs its server and a Kafka cluster; SQL syntax is from ksqlDB docs and the result described, not run here. The enrichment simulation before it is run with literal output.",
          },
        },
      },
      {
        title: {
          ar: "قرار أداة معالجة",
          en: "Processing-tool decision",
        },
        paragraphs: {
          ar: [
            "معالجة داخل خدمة Java تملكها: Kafka Streams. تحليلات SQL سريعة وفريق بيانات: ksqlDB. حالة ضخمة وربط معقد وعلامات مائية دقيقة على نطاق واسع: Flink. فريق Spark قائم ودفعات صغيرة تكفي: Spark Structured Streaming. ابدأ بالأبسط الذي يحمل تعقيدك الحقيقي لا المتخيل.",
          ],
          en: [
            "Processing inside a Java service you own: Kafka Streams. Fast SQL analytics and a data team: ksqlDB. Huge state, complex joins, precise watermarks at scale: Flink. Existing Spark team and micro-batches suffice: Spark Structured Streaming. Start with the simplest carrying your real complexity, not imagined.",
          ],
        },
        table: {
          title: {
            ar: "قرار أداة معالجة تدفقات",
            en: "Stream-processing tool decision",
          },
          headers: {
            ar: ["الوضع", "الأداة", "المبرر"],
            en: ["Situation", "Tool", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "معالجة داخل خدمة قائمة",
                "Kafka Streams",
                "مكتبة تنشر وتتوسع مع تطبيقك",
              ],
              cellsEn: [
                "Processing inside an existing service",
                "Kafka Streams",
                "Library deploying and scaling with your app",
              ],
            },
            {
              cellsAr: [
                "تحليلات واشتقاقات بـSQL",
                "ksqlDB",
                "استعلامات مستمرة بلغة مألوفة",
              ],
              cellsEn: [
                "SQL analytics and derivations",
                "ksqlDB",
                "Continuous queries in a familiar language",
              ],
            },
            {
              cellsAr: [
                "حالة ضخمة وربط معقد واسع",
                "Apache Flink",
                "محرك كامل بعلامات مائية وحالة عملاقة",
              ],
              cellsEn: [
                "Huge state, wide complex joins",
                "Apache Flink",
                "Full engine with watermarks and giant state",
              ],
            },
            {
              cellsAr: [
                "فريق Spark ودفعات صغيرة تكفي",
                "Spark Structured Streaming",
                "استثمار قائم وتأخير مقبول",
              ],
              cellsEn: [
                "Spark team, micro-batches suffice",
                "Spark Structured Streaming",
                "Existing investment, acceptable latency",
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
          ar: "ربط تدفقين بلا نافذة حالة لا نهائية",
          en: "Stream-stream join without window is infinite state",
        },
        body: {
          ar: "تدفقان لا نهائيان يحتاجان حدودًا زمنية للربط وإلا احتفظ المعالج بكل حدث للأبد حتى ينفجر.",
          en: "Two infinite streams need time bounds for joining or the processor keeps every event forever until it explodes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مفاتيح غير متسقة التقسيم تكسر الربط",
          en: "Inconsistently partitioned keys break joins",
        },
        body: {
          ar: "ربط محلي يحتاج مفتاحًا يضع المتطابقات في القسم نفسه؛ غير ذلك إعادة تقسيم مكلفة أو تطابق ضائع.",
          en: "Local joining needs a key placing matches in the same partition; otherwise costly repartitioning or lost matches.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "جدول إثراء بارد عند البدء",
          en: "Cold enrichment table at startup",
        },
        body: {
          ar: "أول أحداث بعد بدء معالج قد تثرى بفراغ قبل اكتمال تحميل الجدول؛ اختبر البدء البارد وسياسة المجهولين.",
          en: "First events after processor start may enrich with emptiness before table load completes; test cold start and unknown policy.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ربط لكل حالة",
          en: "Exercise: join per case",
        },
        prompt: {
          ar: "حالات: إثراء طلب باسم عميل، مطابقة نقرة وشراء خلال ساعة، أحدث حالة لكل حساب من أحداثه. حدد نوع ربط أو تحويل لكل.",
          en: "Cases: enrich order with customer name, match click and purchase within an hour, latest state per account from its events. Name join or transformation type for each.",
        },
        requirements: {
          ar: ["نوع لكل حالة.", "مفتاح ونافذة حيث يلزم."],
          en: ["Type per case.", "Key and window where needed."],
        },
        hint: {
          ar: "إثراء بجدول، مطابقة زمنية بنافذة، طي تدفق لجدول.",
          en: "Table enrichment, windowed temporal match, stream folded to table.",
        },
        solution: {
          language: "python",
          code: '# نوع الربط من شكل البيانات\nchoices = {\n    "order + customer name": "stream-table join on customer_id",\n    "click + purchase in 1h": "stream-stream join, 1h window",\n    "latest account state": "fold stream to table by account_id",\n}\nfor case, kind in choices.items():\n    print(case, "->", kind)',
          explanation: {
            ar: "كل حالة شكل بيانات مختلف وأداة ربط مختلفة.",
            en: "Each case is a different data shape and join tool.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر أداة لفريقين",
          en: "Exercise: choose a tool for two teams",
        },
        prompt: {
          ar: "فريق Java يعالج داخل خدمة فوترة قائمة، وفريق بيانات SQL يريد اشتقاقات تحليلية سريعة. اختر أداة لكل وعلل بكلفة تشغيل.",
          en: "A Java team processing inside an existing billing service, and a SQL data team wanting fast analytical derivations. Choose a tool for each, justifying by operating cost.",
        },
        requirements: {
          ar: ["أداة لكل فريق.", "تعليل تشغيلي لا حماسي."],
          en: [
            "Tool per team.",
            "Operational, not enthusiastic, justification.",
          ],
        },
        hint: {
          ar: "أبسط أداة تحمل التعقيد الحقيقي.",
          en: "Simplest tool carrying the real complexity.",
        },
        solution: {
          language: "python",
          code: '# أداة بحسب فريق وسياق تشغيل\nchoices = {\n    "java billing service": "Kafka Streams library",\n    "sql data team": "ksqlDB continuous queries",\n}\nfor team, tool in choices.items():\n    print(team, "->", tool)',
          explanation: {
            ar: "لا عنقود إضافي للأول ولا كود Java للثاني.",
            en: "No extra cluster for the first, no Java code for the second.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التدفق والجدول وجهان لبيانات واحدة يطوى أحدهما للآخر.",
      "ربط تدفق بجدول إثراء، وتدفق بتدفق مطابقة داخل نافذة حتمًا.",
      "مفتاح متسق التقسيم شرط ربط محلي سليم.",
      "Kafka Streams مكتبة، ksqlDB SQL مستمر، Flink محرك كامل.",
      "ابدأ بالأبسط الذي يحمل تعقيدك الحقيقي لا المتخيل.",
      "حالة الربط حجمها يحسب ويختبر بدء بارد بجدول فارغ.",
    ],
    takeawaysEn: [
      "Stream and table are two views of one data, folded into each other.",
      "Stream-table is enrichment; stream-stream is windowed matching necessarily.",
      "Consistently partitioned key is a condition of sound local joining.",
      "Kafka Streams is a library, ksqlDB continuous SQL, Flink a full engine.",
      "Start with the simplest carrying your real complexity, not imagined.",
      "Join state is sized and cold start tested with an empty table.",
    ],
    glossary: [
      {
        term: "ثنائية تدفق-جدول (Stream-Table Duality)",
        definition: {
          ar: "التدفق أحداث متعاقبة والجدول أحدث حالة مطوية منه.",
          en: "Stream is sequential events; table is latest state folded from it.",
        },
      },
      {
        term: "ربط تدفق بجدول (Stream-Table Join)",
        definition: {
          ar: "إثراء حدث ببيانات مرجعية بمفتاح مشترك.",
          en: "Enriching an event with reference data by shared key.",
        },
      },
      {
        term: "ربط تدفق بتدفق (Stream-Stream Join)",
        definition: {
          ar: "مطابقة أحداث تدفقين بمفتاح داخل نافذة زمنية.",
          en: "Matching two streams' events by key inside a time window.",
        },
      },
      {
        term: "ksqlDB",
        definition: {
          ar: "قاعدة تدفقات باستعلامات SQL مستمرة فوق Kafka.",
          en: "Streaming database with continuous SQL queries over Kafka.",
        },
      },
      {
        term: "Apache Flink",
        definition: {
          ar: "محرك معالجة تدفقات مستقل بحالة وعلامات مائية كاملة.",
          en: "Standalone stream engine with full state and watermarks.",
        },
      },
      {
        term: "إعادة التقسيم (Repartitioning)",
        definition: {
          ar: "إعادة توزيع رسائل بموضوع وسيط لاتساق مفتاح ربط.",
          en: "Redistributing messages via intermediate topic for join-key consistency.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# إثراء طلب بجدول عملاء حي\ncustomers={'sara':('Sara Ali','Cairo')}\nname,city=customers['sara']\nprint('order 42 by',name,'from',city)",
    quiz: [
      {
        questionAr: "إثراء حدث طلب باسم العميل من بيانات مرجعية. نوع الربط؟",
        questionEn:
          "Enriching an order event with customer name from reference data. Join type?",
        optionsAr: [
          "تدفق بتدفق بلا نافذة",
          "تدفق بجدول بمفتاح العميل",
          "حذف موضوع العملاء",
          "نسخ احتياطي للجدول",
        ],
        optionsEn: [
          "Stream-stream without window",
          "Stream-table by customer key",
          "Deleting the customers topic",
          "Table backup",
        ],
        answer: 1,
        explanationAr: "الإثراء بمرجع حي هو ربط تدفق بجدول.",
        explanationEn:
          "Enrichment from a living reference is stream-table join.",
      },
      {
        questionAr: "لماذا يحتاج ربط تدفق بتدفق نافذة زمنية؟",
        questionEn: "Why does stream-stream join need a time window?",
        optionsAr: [
          "لجعل SQL أطول فقط",
          "لإخفاء المفاتيح عن المستهلكين دون حاجة لأي ضبط أو مراقبة لاحقة",
          "لحد حالة الربط وإلا صارت لا نهائية",
          "لمنع أي تطابق من الحدوث",
        ],
        optionsEn: [
          "Only to make SQL longer",
          "To hide keys from consumers with no need for any later tuning or monitoring",
          "To bound join state, else it is infinite",
          "To prevent any match occurring",
        ],
        answer: 2,
        explanationAr: "تدفقان لا نهائيان بلا حدود حالة لا نهائية.",
        explanationEn: "Two infinite streams unbounded mean infinite state.",
      },
      {
        questionAr:
          "فريق SQL يريد اشتقاقات تحليلية سريعة فوق Kafka. الأنسب غالبًا؟",
        questionEn:
          "SQL team wants fast analytical derivations over Kafka. Usually best?",
        optionsAr: [
          "كتابة محرك معالجة من الصفر",
          "حذف Kafka واستخدام جداول ورقية",
          "منتج بلا مفتاح لكل استعلام",
          "ksqlDB باستعلامات مستمرة",
        ],
        optionsEn: [
          "Writing a processing engine from scratch",
          "Deleting Kafka for paper tables",
          "Keyless producer per query",
          "ksqlDB with continuous queries",
        ],
        answer: 3,
        explanationAr: "SQL مستمر أسرع طريق لفريق بيانات SQL.",
        explanationEn:
          "Continuous SQL is the fastest path for a SQL data team.",
      },
      {
        questionAr: "جدول إثراء لم يكتمل تحميله عند بدء معالج. أثر أول أحداث؟",
        questionEn:
          "Enrichment table not fully loaded at processor start. Effect on first events?",
        optionsAr: [
          "قد تثرى بفراغ أو مجهول فيجب اختبار بدء بارد",
          "تتوقف كل المواضيع نهائيًا",
          "تُحذف الأحداث القديمة كلها",
          "يُعاد إنشاء العنقود تلقائيًا",
        ],
        optionsEn: [
          "May enrich empty/unknown, so test cold start",
          "All topics stop forever",
          "All old events are deleted",
          "Cluster is recreated automatically",
        ],
        answer: 0,
        explanationAr: "البدء البارد حالة اختبار إلزامية لمعالجات الإثراء.",
        explanationEn:
          "Cold start is a mandatory test case for enrichment processors.",
      },
    ],
  },
  {
    slug: "unit2-project-fraud-detection-stream",
    titleAr:
      "مشروع الوحدة 2: كشف احتيال لحظي بمعاملات آمنة ومخططات وربط ونوافذ",
    titleEn:
      "Unit 2 project: real-time fraud detection with safe transactions, schemas, joins, and windows",
    summaryAr:
      "مشروع متكامل: أحداث مدفوعات بمخطط مرقّم، إثراء بجدول حسابات، نافذة سرعة معاملات، تنبيه عند تجاوز حد، وقائمة ميتة للفاسد، بمحاكاة تعمل ومعايير قبول.",
    summaryEn:
      "Integrated project: payment events with a versioned schema, account-table enrichment, transaction-velocity window, alert on threshold breach, and a DLQ for corrupt events, with working simulation and acceptance criteria.",
    duration: "120 دقيقة",
    source: "https://kafka.apache.org/documentation/streams/",
    prerequisitesAr: [
      "دروس الوحدة 2: ضمانات ومخططات وConnect وCDC ونوافذ وربط.",
      "محاكاة الوحدة 1 لخط الطلبات.",
    ],
    prerequisitesEn: [
      "Unit 2 lessons: guarantees, schemas, Connect, CDC, windows, joins.",
      "Unit 1 order-pipeline simulation.",
    ],
    objectivesAr: [
      "تصميم حدث دفع بمخطط مرقّم وحقول بوحدات صريحة.",
      "بناء كشف سرعة: عدد معاملات حساب داخل نافذة عشر دقائق.",
      "إثراء تنبيه ببيانات حساب وعزل أحداث فاسدة بقائمة ميتة.",
      "تطبيق أثر عديم التكرار حتى لا يتكرر تنبيه لمعاملة واحدة.",
      "تقييم المشروع بمعايير قبول وحدود تحقق صادقة.",
    ],
    objectivesEn: [
      "Design a payment event with versioned schema and explicit-unit fields.",
      "Build velocity detection: account transaction count in a ten-minute window.",
      "Enrich alerts with account data and isolate corrupt events in a DLQ.",
      "Apply idempotent effect so one transaction never alerts twice.",
      "Evaluate against acceptance criteria and honest verification limits.",
    ],
    explanationAr: [
      "المشروع: بنك رقمي يريد تنبيه احتيال خلال ثوانٍ عندما تتجاوز معاملات حساب حد سرعة، كأكثر من خمس معاملات في عشر دقائق أو مبلغ إجمالي شاذ. الأحداث تأتي من نظام مدفوعات بمخطط Avro مرقّم في سجل مخططات، مفتاحها account_id فيبقى تاريخ كل حساب مرتبًا في قسم واحد. جدول حسابات حي من موضوع مضغوط يثري التنبيه باسم العميل وحالة الحساب. تنبيهات تذهب لموضوع fraud-alerts تستهلكه خدمة إيقاف مؤقت ومراجعة بشرية، لا إيقاف نهائي آلي بلا مراجعة في هذا التصميم التعليمي.",
      "منطق الكشف نافذة قافزة أو متدحرجة قصيرة بوقت حدث وعلامة مائية بتأخير مسموح دقيقتين، وحالة عدّ لكل حساب. حدث فاسد بلا مبلغ يعزل لقائمة ميتة ولا يوقف الكشف. معاملة مكررة الوصول لا تعد مرتين بمفتاح عدم تكرار payment_id في حالة المعالج. تنبيه واحد لكل تجاوز مع فترة تهدئة حتى لا تغرق المراجعة بتنبيه لكل معاملة لاحقة. هذه تفاصيل تفصل نموذجًا تعليميًا عن نظام يثق به مشغلون.",
      "المحاكاة التالية تنفذ قلب المنطق: عدّ معاملات حساب داخل نافذة، عزل فاسد، منع تكرار، وتنبيه مثري عند التجاوز. شغلها ثم غيّر الحد ولاحظ حساسية التنبيهات. نقلها لإنتاج حقيقي يعني Kafka Streams أو Flink بحالة مستديمة ومعاملات أو أثر عديم تكرار، ومراقبة تأخر وتنبيهات قائمة ميتة، واختبار حمل وفشل — حدود تحقق توثق لا تخفى.",
      "معايير القبول: مخطط حدث موثق، منطق نافذة وحد مبرران ببيانات أو افتراض معلن، سيناريوهات فاسد ومكرر ومتأخر مختبرة بالمحاكاة، تنبيه مثري قابل لمراجعة بشرية، وقائمة حدود: لا بيانات احتيال حقيقية قيس عليها معدل إيجابيات كاذبة، ولا عنقود حقيقي اختبر تأخيره. كشف احتيال بلا قياس إيجابيات كاذبة تنبيهات تزعج عملاء أبرياء وتغرق المراجعين.",
    ],
    explanationEn: [
      "The project: a digital bank wants a fraud alert within seconds when an account's transactions breach a velocity limit, like more than five transactions in ten minutes or an anomalous total. Events come from a payments system with a versioned Avro schema in Schema Registry, keyed by account_id so each account's history stays ordered in one partition. A living accounts table from a compacted topic enriches alerts with customer name and account status. Alerts go to a fraud-alerts topic consumed by a temporary-hold and human-review service, not irreversible automatic blocking in this teaching design.",
      "Detection logic is a short hopping or tumbling window by event time with a two-minute allowed-lateness watermark, and per-account counting state. A corrupt event without amount is isolated to a DLQ and does not halt detection. A duplicated transaction is not counted twice via a payment_id idempotency key in processor state. One alert per breach with a cooldown period so review is not flooded with an alert per subsequent transaction. These details separate a teaching model from a system operators trust.",
      "The following simulation implements the logic's core: counting an account's transactions in a window, isolating corrupt events, preventing duplicates, and an enriched alert on breach. Run it, then change the threshold and observe alert sensitivity. Moving to real production means Kafka Streams or Flink with durable state and transactions or idempotent effect, lag and DLQ monitoring, and load/failure testing — verification limits documented, not hidden.",
      "Acceptance criteria: documented event schema, window and threshold justified by data or declared assumption, corrupt/duplicate/late scenarios tested in simulation, enriched alert fit for human review, and a limits list: no real fraud data measured false-positive rate, no real cluster latency tested. Fraud detection without false-positive measurement is alerts harassing innocent customers and drowning reviewers.",
    ],
    sections: [
      {
        title: {
          ar: "المحاكاة الكاملة: عدّ سرعة وعزل فاسد ومنع تكرار وتنبيه مثري",
          en: "Full simulation: velocity count, corrupt isolation, dedup, enriched alert",
        },
        paragraphs: {
          ar: [
            "سبع رسائل لحساب واحد: خمس سليمة داخل النافذة، واحدة مكررة، واحدة فاسدة. الحد خمس معاملات فينطلق تنبيه مثري واحد عند الخامسة، والفاسدة تعزل والمكررة لا تعد.",
          ],
          en: [
            "Seven messages for one account: five healthy inside the window, one duplicate, one corrupt. Threshold is five transactions, so one enriched alert fires at the fifth; corrupt is isolated and duplicate not counted.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# كشف سرعة احتيال: نافذة وعزل فاسد ومنع تكرار وتنبيه\naccounts = {"acc-7": ("Sara Ali", "active")}\nevents = [\n    {"payment_id": "p1", "account_id": "acc-7", "amount_cents": 1000},\n    {"payment_id": "p2", "account_id": "acc-7", "amount_cents": 2000},\n    {"payment_id": "p3", "account_id": "acc-7", "amount_cents": 1500},\n    {"payment_id": "p3", "account_id": "acc-7", "amount_cents": 1500},\n    {"payment_id": "p4", "account_id": "acc-7"},\n    {"payment_id": "p5", "account_id": "acc-7", "amount_cents": 3000},\n    {"payment_id": "p6", "account_id": "acc-7", "amount_cents": 2500},\n]\nseen, dlq, count, total = set(), [], 0, 0\nfor e in events:\n    if "amount_cents" not in e:\n        dlq.append(e["payment_id"]); continue\n    if e["payment_id"] in seen:\n        print("duplicate skipped", e["payment_id"]); continue\n    seen.add(e["payment_id"]); count += 1; total += e["amount_cents"]\n    print("counted", e["payment_id"], "count", count, "total_cents", total)\n    if count == 5:\n        name, status = accounts[e["account_id"]]\n        print(f"ALERT account acc-7 {name} ({status}): 5 transactions in window")\nprint("dead letter queue:", dlq)',
          explanation: {
            ar: "المكررة p3 لم تعد، والفاسدة p4 عزلت، فالخامسة السليمة p6 أطلقت التنبيه. ترتيب الفحوص مهم: فاسد أولًا ثم تكرار ثم عدّ. في إنتاج حقيقي الحالة مستديمة وموزعة بالمفتاح لا قوائم ذاكرة عملية.",
            en: "Duplicate p3 was not counted and corrupt p4 isolated, so fifth healthy p6 fired the alert. Check order matters: corrupt first, then duplicate, then count. In real production state is durable and key-distributed, not process-memory lists.",
          },
          expectedOutput:
            "counted p1 count 1 total_cents 1000\ncounted p2 count 2 total_cents 3000\ncounted p3 count 3 total_cents 4500\nduplicate skipped p3\ncounted p5 count 4 total_cents 7500\ncounted p6 count 5 total_cents 10000\nALERT account acc-7 Sara Ali (active): 5 transactions in window\ndead letter queue: ['p4']",
        },
      },
      {
        title: {
          ar: "مخطط حدث الدفع وقرارات المشروع",
          en: "Payment event schema and project decisions",
        },
        paragraphs: {
          ar: [
            "حقول الحدث بوحدات صريحة ووقت حدث ومعرف عدم تكرار. كل حقل له سبب كشف أو تدقيق؛ حقل بلا سبب عبء خصوصية وكلفة.",
          ],
          en: [
            "Event fields with explicit units, event time, and idempotency ID. Every field has a detection or audit reason; a field without reason is privacy and cost burden.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "type": "record",\n  "name": "PaymentCompleted",\n  "fields": [\n    {"name": "payment_id", "type": "string", "doc": "مفتاح عدم تكرار"},\n    {"name": "account_id", "type": "string", "doc": "مفتاح تقسيم وربط"},\n    {"name": "amount_cents", "type": "long"},\n    {"name": "currency", "type": "string", "default": "EGP"},\n    {"name": "event_time_ms", "type": "long"}\n  ]\n}',
          explanation: {
            ar: "payment_id لمنع التكرار، account_id للتقسيم والربط والحالة، amount_cents مال صحيح الوحدة، event_time_ms لوقت الحدث والنوافذ. لا بيانات بطاقة كاملة في الحدث أبدًا؛ رموز مرجعية فقط عند الحاجة.",
            en: "payment_id for dedup, account_id for partitioning, joining, and state, amount_cents as integer-unit money, event_time_ms for event time and windows. Never full card data in events; reference tokens only when needed.",
          },
          expectedOutput: "(schema registered, compatibility full, version 1)",
        },
        callout: {
          kind: "security",
          title: {
            ar: "لا بيانات بطاقة في أحداث Kafka",
            en: "No card data in Kafka events",
          },
          body: {
            ar: "أرقام بطاقات كاملة ورموز أمان لا تدخل موضوعات أحداث؛ استخدم معرفات مرجعية ورموزًا من نظام دفع متخصص، وقيّد صلاحيات موضوعات المدفوعات بأقل امتياز وتشفير نقل وتخزين.",
            en: "Full card numbers and security codes never enter event topics; use reference IDs and tokens from a specialised payment system, and restrict payment-topic permissions with least privilege and transport/storage encryption.",
          },
        },
      },
      {
        title: {
          ar: "قرارات كشف وحدودها",
          en: "Detection decisions and their limits",
        },
        paragraphs: {
          ar: [
            "حد سرعة واحد لا يكفي احتيالًا حقيقيًا: قواعد مبلغ وموقع وجهاز ونماذج تعلم آلة تكمل الصورة. مشروعنا يبني هيكل معالجة صحيحًا تضاف إليه قواعد ونماذج مقاسة، لا يدعي كشفًا كاملًا بقاعدة واحدة.",
          ],
          en: [
            "One velocity threshold is not real fraud detection: amount, location, device rules and machine-learning models complete the picture. Our project builds a correct processing skeleton to which measured rules and models are added; it does not claim complete detection from one rule.",
          ],
        },
        table: {
          title: {
            ar: "قرارات مشروع كشف الاحتيال",
            en: "Fraud project decisions",
          },
          headers: {
            ar: ["القرار", "الاختيار", "المبرر والحد"],
            en: ["Decision", "Choice", "Reason and limit"],
          },
          rows: [
            {
              cellsAr: [
                "مفتاح الأحداث",
                "account_id",
                "ترتيب وحالة كل حساب في قسم واحد",
              ],
              cellsEn: [
                "Event key",
                "account_id",
                "Each account's order and state in one partition",
              ],
            },
            {
              cellsAr: [
                "نافذة السرعة",
                "10 دقائق بوقت حدث، تأخير دقيقتين",
                "قرار سريع بدقة عملية؛ حد يضبط ببيانات",
              ],
              cellsEn: [
                "Velocity window",
                "10 minutes event time, 2-minute lateness",
                "Fast decision, practical accuracy; threshold tuned by data",
              ],
            },
            {
              cellsAr: [
                "حدث فاسد",
                "قائمة ميتة ومراقبة",
                "لا يوقف الكشف ولا يختفي صامتًا",
              ],
              cellsEn: [
                "Corrupt event",
                "DLQ and monitoring",
                "Neither halts detection nor vanishes silently",
              ],
            },
            {
              cellsAr: [
                "إجراء التنبيه",
                "إيقاف مؤقت ومراجعة بشرية",
                "إيجابيات كاذبة لا تعاقب عميلًا نهائيًا آليًا",
              ],
              cellsEn: [
                "Alert action",
                "Temporary hold and human review",
                "False positives do not irreversibly punish customers automatically",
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
          ar: "حد بلا قياس إيجابيات كاذبة",
          en: "Threshold without false-positive measurement",
        },
        body: {
          ar: "حد سرعة مخترع قد ينبه على تسوق طبيعي مكثف ويغرق المراجعين؛ قس على بيانات تاريخية واضبط قبل أي إجراء آلي.",
          en: "An invented velocity threshold may alert on normal intensive shopping and drown reviewers; measure on historical data and tune before any automatic action.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تنبيه لكل معاملة بعد التجاوز",
          en: "Alert per transaction after breach",
        },
        body: {
          ar: "بلا فترة تهدئة أو حالة تنبيه قائم، كل معاملة لاحقة تنبيه جديد يغرق المراجعة؛ تنبيه واحد لكل حادثة مع تحديثات ملخصة.",
          en: "Without cooldown or active-alert state, each later transaction is a new alert flooding review; one alert per incident with summarised updates.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "حالة عدّ في ذاكرة عملية فقط",
          en: "Counting state in process memory only",
        },
        body: {
          ar: "موت معالج يمحو عدّ النافذة فيفلت احتيال؛ حالة إنتاج مستديمة مستعادة من موضوعات Kafka أو مخزن حالة محرك.",
          en: "Processor death erases window counts and fraud escapes; production state is durable, restored from Kafka topics or engine state store.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أضف قاعدة مبلغ إجمالي",
          en: "Exercise: add a total-amount rule",
        },
        prompt: {
          ar: "وسّع المحاكاة لتنبيه أيضًا عند تجاوز إجمالي نافذة 20000 قرش قبل بلوغ خمس معاملات، مع تنبيه واحد فقط للحادثة.",
          en: "Extend the simulation to also alert when window total exceeds 20000 cents before five transactions, with only one alert per incident.",
        },
        requirements: {
          ar: ["قاعدتان وتنبيه واحد.", "حالة تنبيه قائم تمنع التكرار."],
          en: [
            "Two rules, one alert.",
            "Active-alert state preventing repeats.",
          ],
        },
        hint: {
          ar: "علم منطقي alerted يفحص قبل إطلاق أي تنبيه.",
          en: "A boolean alerted flag checked before firing any alert.",
        },
        solution: {
          language: "python",
          code: '# قاعدتا كشف وتنبيه واحد للحادثة\nevents = [8000, 9000, 5000, 4000]\ncount = total = 0\nalerted = False\nfor amount in events:\n    count += 1; total += amount\n    if not alerted and (count >= 5 or total > 20000):\n        print("ALERT count", count, "total_cents", total)\n        alerted = True\nprint("final count", count, "total_cents", total)',
          explanation: {
            ar: "قاعدة المبلغ أطلقت قبل العدد، والعلم منع تنبيهًا ثانيًا.",
            en: "Amount rule fired before count; the flag prevented a second alert.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قيّم إيجابيات كاذبة تاريخيًا",
          en: "Exercise: evaluate false positives historically",
        },
        prompt: {
          ar: "على بيانات تاريخية موسومة: 1000 تنبيه منها 40 احتيالًا حقيقيًا. احسب دقة التنبيه واشرح أثرها في المراجعة وضبط الحد.",
          en: "On labelled historical data: 1000 alerts, 40 true fraud. Compute alert precision and explain its effect on review and threshold tuning.",
        },
        requirements: {
          ar: ["دقة محسوبة.", "استنتاج تشغيلي عن عبء المراجعة."],
          en: [
            "Computed precision.",
            "Operational conclusion about review burden.",
          ],
        },
        hint: {
          ar: "الدقة الحقيقي مقسومًا على كل التنبيهات.",
          en: "Precision is true divided by all alerts.",
        },
        solution: {
          language: "python",
          code: '# دقة تنبيهات تاريخية وعبء مراجعة\nalerts, true_fraud = 1000, 40\nprecision = true_fraud / alerts\nprint(f"precision {precision:.0%}")\nprint("false alerts to review:", alerts - true_fraud)',
          explanation: {
            ar: "دقة 4% تعني 960 مراجعة كاذبة؛ حد أعلى أو قواعد إضافية قبل أتمتة إجراء.",
            en: "4% precision means 960 false reviews; higher threshold or more rules before automating action.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كشف لحظي هيكل: مخطط مرقّم ومفتاح حساب ونافذة وحالة وتنبيه مثري.",
      "فاسد يعزل ومكرر لا يعد ومتأخر بسياسة معلنة.",
      "تنبيه واحد للحادثة مع تهدئة يحمي المراجعة من الغرق.",
      "لا بيانات بطاقة كاملة في أحداث، وصلاحيات أقل امتياز.",
      "حد كشف بلا قياس إيجابيات كاذبة افتراض لا نظام موثوق.",
      "حالة إنتاج مستديمة مستعادة، لا ذاكرة عملية تموت معها.",
    ],
    takeawaysEn: [
      "Real-time detection skeleton: versioned schema, account key, window, state, enriched alert.",
      "Corrupt isolated, duplicates not counted, late handled by declared policy.",
      "One alert per incident with cooldown protects review from flooding.",
      "No full card data in events; least-privilege permissions.",
      "A detection threshold without false-positive measurement is an assumption, not a trusted system.",
      "Production state is durable and restored, not process memory dying with it.",
    ],
    glossary: [
      {
        term: "كشف السرعة (Velocity Detection)",
        definition: {
          ar: "تنبيه عند تجاوز عدد أو مبلغ معاملات نافذة قصيرة.",
          en: "Alerting when transaction count or amount in a short window breaches a limit.",
        },
      },
      {
        term: "الإيجابية الكاذبة (False Positive)",
        definition: {
          ar: "تنبيه احتيال على نشاط شرعي طبيعي.",
          en: "Fraud alert on legitimate normal activity.",
        },
      },
      {
        term: "فترة التهدئة (Cooldown)",
        definition: {
          ar: "منع تنبيهات مكررة للحادثة نفسها مدة محددة.",
          en: "Suppressing repeat alerts for the same incident for a period.",
        },
      },
      {
        term: "الدقة (Precision)",
        definition: {
          ar: "نسبة التنبيهات الحقيقية إلى كل التنبيهات.",
          en: "Share of true alerts among all alerts.",
        },
      },
      {
        term: "حالة مستديمة (Durable State)",
        definition: {
          ar: "حالة معالج محفوظة تستعاد بعد موته.",
          en: "Processor state persisted and restored after death.",
        },
      },
      {
        term: "مراجعة بشرية (Human Review)",
        definition: {
          ar: "فحص إنسان للتنبيه قبل إجراء نهائي على عميل.",
          en: "Human inspection of an alert before irreversible customer action.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# عد سرعة وتنبيه عند خامس معاملة\ncount=0\nfor pid in ['p1','p2','p3','p5','p6']:\n    count+=1; print(pid,'count',count)\nprint('ALERT velocity threshold reached')",
    quiz: [
      {
        questionAr: "معاملة مكررة الوصول في كشف سرعة. التعامل الصحيح؟",
        questionEn:
          "A duplicated transaction arrives in velocity detection. Correct handling?",
        optionsAr: [
          "تعد مرتين لرفع الحساسية",
          "لا تعد ثانية بمفتاح payment_id",
          "توقف الكشف كله",
          "تحذف الحساب من الجدول",
        ],
        optionsEn: [
          "Count twice to raise sensitivity",
          "Do not count again, via payment_id key",
          "Halt all detection",
          "Delete the account from the table",
        ],
        answer: 1,
        explanationAr: "تكرار وصول لا يعني معاملة جديدة في العالم.",
        explanationEn:
          "Duplicate arrival does not mean a new real-world transaction.",
      },
      {
        questionAr: "حدث دفع بلا مبلغ يصل الكاشف. الصواب؟",
        questionEn: "Payment event without amount reaches detector. Correct?",
        optionsAr: [
          "يعد بمبلغ صفر صامتًا",
          "يوقف كل الحسابات",
          "يعزل لقائمة ميتة ويكمل الكشف",
          "يخترع مبلغًا متوسطًا مهما كانت طبيعة البيانات وحجم الحمل",
        ],
        optionsEn: [
          "Count as zero silently",
          "Halt all accounts",
          "Isolate to DLQ and continue detection",
          "Invent an average amount whatever the data nature and load size",
        ],
        answer: 2,
        explanationAr: "العزل مع مراقبة يحمي الكشف والبيانات معًا.",
        explanationEn:
          "Isolation with monitoring protects detection and data together.",
      },
      {
        questionAr: "دقة تنبيهات تاريخية 4% فقط. الاستنتاج قبل أتمتة إيقاف؟",
        questionEn:
          "Historical alert precision is only 4%. Conclusion before automating holds?",
        optionsAr: [
          "أتمت فورًا بلا مراجعة",
          "اخفض الحد أكثر لتنبيهات أكثر في جميع الحالات دون أي استثناء يذكر",
          "تجاهل القياس تمامًا",
          "اضبط حدًا وقواعد إضافية ومراجعة بشرية أولًا",
        ],
        optionsEn: [
          "Automate immediately without review",
          "Lower threshold for more alerts in all cases without any exception worth mentioning",
          "Ignore measurement entirely",
          "Tune threshold, add rules, human review first",
        ],
        answer: 3,
        explanationAr: "إيجابيات كاذبة كثيفة تعاقب أبرياء وتغرق مراجعين.",
        explanationEn:
          "Dense false positives punish innocents and drown reviewers.",
      },
      {
        questionAr: "لماذا مفتاح أحداث الدفع account_id؟",
        questionEn: "Why is the payment event key account_id?",
        optionsAr: [
          "ترتيب وحالة كل حساب في قسم واحد للعدّ والربط",
          "لأنه أطول معرف متاح",
          "لمنع عميل من الدفع مرتين أبدًا",
          "لحذف أحداث الحسابات القديمة",
        ],
        optionsEn: [
          "Each account's order and state in one partition for counting/joining",
          "Because it is the longest available ID",
          "To prevent a customer ever paying twice",
          "To delete old account events",
        ],
        answer: 0,
        explanationAr: "المفتاح كيان الحالة والترتيب والربط معًا.",
        explanationEn:
          "The key is the entity of state, order, and joining together.",
      },
    ],
  },
];
