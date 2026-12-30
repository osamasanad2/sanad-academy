import type { CourseLesson } from "@/data/course-types";

export const kafkaStreamingUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "kafka-connect-sources-sinks",
    titleAr:
      "Kafka Connect: الموصلات المصدرية (Sources) والمصبّية (Sinks) والتحويلات (Transforms)",
    titleEn: "Kafka Connect: source and sink connectors and transforms",
    summaryAr:
      "نقل البيانات بين Kafka وأنظمة قائمة دون كتابة منتجين ومستهلكين من الصفر: موصلات جاهزة لقواعد بيانات وتخزين كائني، مهام متوازية، وتحويلات خفيفة وإدارة أخطاء.",
    summaryEn:
      "Moving data between Kafka and existing systems without writing producers and consumers from scratch: ready connectors for databases and object storage, parallel tasks, light transforms, and error handling.",
    duration: "80 دقيقة",
    source: "https://kafka.apache.org/documentation/#connect",
    prerequisitesAr: [
      "المنتجون والمستهلكون والمخططات.",
      "فكرة قاعدة بيانات وتخزين ملفات.",
    ],
    prerequisitesEn: [
      "Producers, consumers, and schemas.",
      "The idea of a database and file storage.",
    ],
    objectivesAr: [
      "تمييز موصل مصدري (Source) من مصبّي (Sink) واتجاه كل منهما.",
      "شرح العمال والمهام (Workers and Tasks) وتوزيع العمل والتحمل.",
      "استخدام تحويلات أحادية الرسالة (SMTs) لتنقية خفيفة لا منطق عمل ثقيل.",
      "ضبط معالجة أخطاء بقائمة رسائل ميتة للموصلات المصبّية.",
      "محاكاة موصل مصبّي يكتب ويعزل رسالة فاسدة.",
    ],
    objectivesEn: [
      "Distinguish source from sink connectors and each direction.",
      "Explain workers and tasks, work distribution, and fault tolerance.",
      "Use single-message transforms for light shaping, not heavy business logic.",
      "Configure error handling with a dead-letter queue for sink connectors.",
      "Simulate a sink connector writing and isolating a corrupt message.",
    ],
    explanationAr: [
      "كل فريق يحتاج نقل بيانات بين Kafka وأنظمة قائمة: قاعدة بيانات إلى موضوع، موضوع إلى تخزين كائني أو محرك بحث. كتابة منتج ومستهلك مخصصين لكل نقل إعادة اختراع بعجلات أخطاء معروفة: إعادة محاولة، مواضع، توازٍ، تحمل موت. Kafka Connect إطار جاهز لهذا: موصل (Connector) إعداد يصف النقل، وعمال (Workers) عمليات تشغله، ومهام (Tasks) وحدات عمل متوازية تتقاسم الأقسام أو الجداول. تكتب إعدادًا لا كود نقل، فيتولى الإطار المواضع والتوازن والاسترداد.",
      "الاتجاهان: موصل مصدري (Source Connector) يقرأ نظامًا خارجيًا وينتج إلى موضوع، كمصدر JDBC يستعلم جداول دوريًا أو Debezium يلتقط تغييرات قاعدة بيانات لحظيًا. موصل مصبّي (Sink Connector) يستهلك موضوعًا ويكتب نظامًا خارجيًا، كمصب تخزين كائني يأرشف الأحداث ملفات، أو مصب Elasticsearch يفهرسها للبحث. اختيار موصل جاهز موثوق من منظومة Confluent Hub أو مفتوح المصدر يوفر شهورًا، بشرط فحص ترخيصه وصيانته وتوافقه مع إصدارك.",
      "تحويلات أحادية الرسالة (Single Message Transforms, SMTs) تعديلات خفيفة على كل رسالة أثناء النقل: إعادة تسمية حقل، إخفاء بيانات حساسة، إضافة طابع زمني، توجيه لموضوع بحسب حقل. حدها واضح: لا تجميع ولا ربط ولا منطق عمل معقد؛ ذلك مكانه معالجة تدفقات أو تطبيقك. موصل مثقل بتحويلات متسلسلة غامضة دين صيانة؛ أبقِ النقل نقلًا والمعالجة معالجة.",
      "الأخطاء حتمية: رسالة فاسدة لا يقبلها المصب. إعداد errors.tolerance=all مع قائمة رسائل ميتة (Dead Letter Queue) يعزل الفاسدة في موضوع جانبي بسياق خطئها ويكمل النقل، بدل توقف كل شيء عند رسالة واحدة. راقب حجم قائمة الميتة ونبّه عند نموها، وراجعها دوريًا لإصلاح سببها وإعادة تشغيلها. وسرية إعدادات الموصلات — كلمات مرور قواعد بيانات — لا تكتب نصًا صريحًا بل من مخزن أسرار خارجي.",
    ],
    explanationEn: [
      "Every team must move data between Kafka and existing systems: database to topic, topic to object storage or search engine. Writing custom producers and consumers per transfer reinvents wheels with known failure modes: retries, positions, parallelism, death tolerance. Kafka Connect is a ready framework: a connector is configuration describing the transfer, workers are processes running it, tasks are parallel work units sharing partitions or tables. You write configuration, not transfer code, and the framework handles positions, balancing, and recovery.",
      "Two directions: a source connector reads an external system and produces to a topic, like a JDBC source polling tables periodically or Debezium capturing database changes in real time. A sink connector consumes a topic and writes an external system, like an object-storage sink archiving events as files, or an Elasticsearch sink indexing them for search. Choosing a trusted ready connector from Confluent Hub or open source saves months, provided you check its licence, maintenance, and version compatibility.",
      "Single message transforms are light per-message adjustments during transfer: rename a field, mask sensitive data, add a timestamp, route to a topic by a field. Their limit is clear: no aggregation, joins, or complex business logic; that belongs in stream processing or your app. A connector overloaded with chained opaque transforms is maintenance debt; keep transfer as transfer and processing as processing.",
      "Errors are certain: a corrupt message the sink rejects. errors.tolerance=all with a dead letter queue isolates the corrupt message in a side topic with error context and continues transfer, instead of halting everything on one message. Monitor DLQ size, alert on growth, review periodically to fix causes and replay. Connector configuration secrets — database passwords — never sit in plain text but come from an external secret store.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة: موصل مصبّي يعزل رسالة فاسدة ويكمل",
          en: "Simulation: sink connector isolates a corrupt message and continues",
        },
        paragraphs: {
          ar: [
            "ثلاث رسائل إحداها بلا مبلغ. المصب يكتب السليمتين ويعزل الفاسدة في قائمة ميتة بسببها، فلا تتوقف المزامنة كلها. هذا سلوك errors.tolerance مع DLQ.",
          ],
          en: [
            "Three messages, one missing its amount. The sink writes the two healthy ones and isolates the corrupt one in a dead-letter queue with its reason, so synchronisation does not halt. This is errors.tolerance with DLQ behaviour.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# موصل مصبي: كتابة سليم وعزل فاسد في قائمة ميتة\nmessages = [\n    {"order_id": 1, "amount_cents": 500},\n    {"order_id": 2},  # فاسدة: بلا مبلغ\n    {"order_id": 3, "amount_cents": 900},\n]\nwritten, dlq = [], []\nfor msg in messages:\n    if "amount_cents" in msg:\n        written.append(msg["order_id"])\n    else:\n        dlq.append((msg["order_id"], "missing amount_cents"))\nprint("written:", written)\nprint("dead letter queue:", dlq)',
          explanation: {
            ar: "العزل مع سبب الخطأ يتيح إصلاح المصدر وإعادة تشغيل الفاسدة لاحقًا. بلا قائمة ميتة إما توقف كامل أو فقد صامت، وكلاهما أسوأ.",
            en: "Isolation with error reason enables fixing the source and replaying the corrupt message later. Without a DLQ you get either full halt or silent loss, both worse.",
          },
          expectedOutput:
            "written: [1, 3]\ndead letter queue: [(2, 'missing amount_cents')]",
        },
      },
      {
        title: {
          ar: "إعداد موصل مصب تخزين كائني",
          en: "Object-storage sink connector configuration",
        },
        paragraphs: {
          ar: [
            "إعداد موصل JSON يرسل لواجهة Connect REST: اسم، صنف موصل، موضوع، مهام، وقائمة ميتة. هذا نموذج موثق الشكل؛ تشغيله يحتاج عمال Connect وموصلًا مثبتًا غير متوفرين هنا.",
          ],
          en: [
            "Connector JSON configuration sent to the Connect REST API: name, connector class, topic, tasks, dead-letter queue. Documented-shape model; running it needs Connect workers and an installed connector unavailable here.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "name": "orders-archive-sink",\n  "config": {\n    "connector.class": "io.confluent.connect.s3.S3SinkConnector",\n    "tasks.max": "3",\n    "topics": "orders",\n    "s3.bucket.name": "sanad-events-archive",\n    "errors.tolerance": "all",\n    "errors.deadletterqueue.topic.name": "orders-archive-dlq"\n  }\n}',
          explanation: {
            ar: "tasks.max ثلاث مهام متوازية تقابل أقسام الموضوع. قائمة الميتة موضوع جانبي يراقب حجمه. أسرار الوصول للتخزين من مخزن أسرار لا في هذا الإعداد نصًا.",
            en: "tasks.max three parallel tasks matching topic partitions. The DLQ is a side topic whose size is monitored. Storage access secrets come from a secret store, not plain text in this config.",
          },
          expectedOutput:
            "(connector orders-archive-sink created, 3 tasks running)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "نتيجة توضيحية",
            en: "Illustrative result",
          },
          body: {
            ar: "إنشاء موصل فعلي يحتاج عنقود Connect وموصلًا مثبتًا؛ الإعداد حقيقي الشكل من وثائق Kafka Connect والنتيجة موصوفة لا مشغّلة هنا.",
            en: "Creating a real connector needs a Connect cluster and installed connector; the configuration is real-shaped from Kafka Connect docs and the result described, not run here.",
          },
        },
      },
      {
        title: {
          ar: "قرار: موصل جاهز أم كود مخصص؟",
          en: "Decision: ready connector or custom code?",
        },
        paragraphs: {
          ar: [
            "نقل قياسي لنظام معروف: موصل جاهز موثوق. منطق عمل معقد أو نظام غريب بلا موصل: تطبيق مستهلك مخصص بتحكم كامل. والتحويلات الخفيفة في الموصل، والثقيلة في معالجة تدفقات منفصلة قابلة للاختبار.",
          ],
          en: [
            "Standard transfer to a known system: trusted ready connector. Complex business logic or an exotic system with no connector: custom consumer app with full control. Light transforms in the connector, heavy ones in separate testable stream processing.",
          ],
        },
        table: {
          title: {
            ar: "قرار النقل بين Kafka والأنظمة",
            en: "Kafka-to-system transfer decision",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "المبرر"],
            en: ["Need", "Choice", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "أرشفة أحداث لتخزين كائني",
                "موصل مصب جاهز",
                "نقل قياسي بلا منطق عمل",
              ],
              cellsEn: [
                "Archive events to object storage",
                "Ready sink connector",
                "Standard transfer, no business logic",
              ],
            },
            {
              cellsAr: [
                "التقاط تغييرات قاعدة بيانات",
                "مصدر Debezium",
                "CDC لحظي مجرب بدل استعلام دوري",
              ],
              cellsEn: [
                "Capture database changes",
                "Debezium source",
                "Proven real-time CDC over polling",
              ],
            },
            {
              cellsAr: [
                "قواعد عمل معقدة عند الكتابة",
                "مستهلك مخصص",
                "تحكم واختبار كاملان بالمنطق",
              ],
              cellsEn: [
                "Complex write-side business rules",
                "Custom consumer",
                "Full control and testing of logic",
              ],
            },
            {
              cellsAr: [
                "إخفاء حقل حساس أثناء النقل",
                "تحويل SMT خفيف",
                "تعديل رسالة واحدة بسيط",
              ],
              cellsEn: [
                "Mask a sensitive field in transfer",
                "Light SMT transform",
                "Simple single-message adjustment",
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
          ar: "موصل بلا قائمة ميتة يتوقف عند أول فاسدة",
          en: "Connector without DLQ halts on first corrupt message",
        },
        body: {
          ar: "رسالة واحدة سيئة توقف مزامنة كاملة إن لم تعزل؛ فعّل تحمل أخطاء وقائمة ميتة وراقبها من أول يوم.",
          en: "One bad message halts whole synchronisation if not isolated; enable error tolerance and a DLQ and monitor it from day one.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أسرار نصية في إعداد موصل",
          en: "Plain-text secrets in connector config",
        },
        body: {
          ar: "كلمات مرور قواعد البيانات في JSON الإعداد تتسرب للسجلات والنسخ؛ استخدم مخزن أسرار خارجيًا وصلاحيات أقل امتياز.",
          en: "Database passwords in config JSON leak to logs and copies; use an external secret store and least-privilege permissions.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "مهام أكثر من الأقسام هدر",
          en: "More tasks than partitions is waste",
        },
        body: {
          ar: "مهام مصب تتقاسم أقسام الموضوع؛ مهام زائدة خاملة. اضبط tasks.max بوعي بعدد الأقسام وحمل الكتابة.",
          en: "Sink tasks share topic partitions; extra tasks idle. Set tasks.max consciously against partition count and write load.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر موصلًا لكل نقل",
          en: "Exercise: pick a connector per transfer",
        },
        prompt: {
          ar: "نقول: PostgreSQL إلى Kafka لحظيًا، Kafka إلى بحيرة بيانات ملفات، Kafka إلى محرك بحث، نظام داخلي غريب بمنطق معقد إلى Kafka. اختر أداة لكل.",
          en: "Transfers: PostgreSQL to Kafka in real time, Kafka to data-lake files, Kafka to search engine, exotic internal system with complex logic to Kafka. Choose a tool for each.",
        },
        requirements: {
          ar: ["أداة واتجاه لكل نقل.", "تعليل بجملة."],
          en: [
            "Tool and direction per transfer.",
            "One-sentence justification each.",
          ],
        },
        hint: {
          ar: "مصدري يدخل Kafka ومصبّي يخرج منه.",
          en: "Source enters Kafka, sink leaves it.",
        },
        solution: {
          language: "python",
          code: '# اختيار أداة نقل بحسب الاتجاه والتعقيد\nchoices = {\n    "postgres->kafka realtime": "Debezium source",\n    "kafka->lake files": "object storage sink",\n    "kafka->search": "Elasticsearch sink",\n    "exotic complex->kafka": "custom producer app",\n}\nfor transfer, tool in choices.items():\n    print(transfer, "->", tool)',
          explanation: {
            ar: "ثلاثة نقل قياسية بموصلات وواحد معقد بكود مخصص.",
            en: "Three standard transfers via connectors, one complex via custom code.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم معالجة أخطاء مصب",
          en: "Exercise: design sink error handling",
        },
        prompt: {
          ar: "مصب يفهرس طلبات في محرك بحث. صمم سلوك رسالة فاسدة: عزل، تنبيه، إصلاح، إعادة تشغيل، ومنع تكرار فهرسة عند الإعادة.",
          en: "A sink indexes orders into search. Design corrupt-message behaviour: isolation, alert, fix, replay, and preventing duplicate indexing on replay.",
        },
        requirements: {
          ar: ["مسار كامل من الفشل للإعادة.", "منع تكرار بمفتاح مستند ثابت."],
          en: [
            "Full path from failure to replay.",
            "Duplicate prevention via stable document key.",
          ],
        },
        hint: {
          ar: "معرف الطلب مفتاح مستند يجعل إعادة الفهرسة استبدالًا لا تكرارًا.",
          en: "Order ID as document key makes re-indexing replacement, not duplication.",
        },
        solution: {
          language: "python",
          code: '# فهرسة بمفتاح ثابت: إعادة آمنة بلا تكرار\nindex = {}\nfor order_id, title in [(42, "book"), (42, "book")]:\n    index[order_id] = title\n    print("indexed", order_id, "total docs", len(index))',
          explanation: {
            ar: "المفتاح الثابت يجعل إعادة تشغيل قائمة الميتة آمنة.",
            en: "Stable key makes DLQ replay safe.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Connect إطار نقل بإعداد لا كود: موصلات وعمال ومهام.",
      "مصدري يدخل Kafka ومصبّي يخرج منه لأنظمة قائمة.",
      "تحويلات SMT خفيفة فقط، والمنطق الثقيل لمعالجة منفصلة.",
      "قائمة ميتة تعزل الفاسد وتكمل النقل وتراقب وتنبه.",
      "أسرار الموصلات من مخزن أسرار لا نص صريح.",
      "موصل جاهز موثوق يوفر شهورًا بعد فحص ترخيصه وصيانته.",
    ],
    takeawaysEn: [
      "Connect is configuration-driven transfer: connectors, workers, tasks.",
      "Source enters Kafka; sink leaves it to existing systems.",
      "SMTs are light only; heavy logic belongs in separate processing.",
      "A DLQ isolates corrupt messages, continues transfer, is monitored and alerted.",
      "Connector secrets come from a secret store, never plain text.",
      "A trusted ready connector saves months after licence and maintenance checks.",
    ],
    glossary: [
      {
        term: "الموصل (Connector)",
        definition: {
          ar: "إعداد نقل بين Kafka ونظام خارجي.",
          en: "Transfer configuration between Kafka and an external system.",
        },
      },
      {
        term: "الموصل المصدري (Source Connector)",
        definition: {
          ar: "يقرأ نظامًا خارجيًا وينتج إلى موضوع.",
          en: "Reads an external system and produces to a topic.",
        },
      },
      {
        term: "الموصل المصبّي (Sink Connector)",
        definition: {
          ar: "يستهلك موضوعًا ويكتب نظامًا خارجيًا.",
          en: "Consumes a topic and writes an external system.",
        },
      },
      {
        term: "العامل والمهمة (Worker and Task)",
        definition: {
          ar: "عملية تشغيل ووحدة عمل متوازية في Connect.",
          en: "Running process and parallel work unit in Connect.",
        },
      },
      {
        term: "التحويل الأحادي (SMT)",
        definition: {
          ar: "تعديل خفيف على رسالة واحدة أثناء النقل.",
          en: "Light single-message adjustment during transfer.",
        },
      },
      {
        term: "قائمة الرسائل الميتة (DLQ)",
        definition: {
          ar: "موضوع جانبي يعزل رسائل فاشلة بسياق خطئها.",
          en: "Side topic isolating failed messages with error context.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# مصب يعزل فاسدة ويكمل كتابة السليم\nmsgs=[(1,500),(2,None),(3,900)]\nprint('written',[i for i,a in msgs if a is not None])\nprint('dlq',[i for i,a in msgs if a is None])",
    quiz: [
      {
        questionAr: "موصل يقرأ PostgreSQL وينتج إلى موضوع Kafka. نوعه؟",
        questionEn:
          "Connector reading PostgreSQL and producing to a Kafka topic. Type?",
        optionsAr: [
          "مصبّي Sink",
          "مصدري Source",
          "تحويل SMT وحده",
          "مجموعة مستهلكين",
        ],
        optionsEn: ["Sink", "Source", "SMT alone", "Consumer group"],
        answer: 1,
        explanationAr: "الداخل إلى Kafka مصدري والخارج منه مصبّي.",
        explanationEn: "Into Kafka is source; out of Kafka is sink.",
      },
      {
        questionAr:
          "رسالة فاسدة تصل مصبًا بلا قائمة ميتة ولا تحمل أخطاء. الأرجح؟",
        questionEn:
          "Corrupt message reaches a sink with no DLQ or error tolerance. Likely?",
        optionsAr: [
          "تُصلح تلقائيًا دائمًا",
          "تختفي بلا أثر ولا سجل دون حاجة لأي ضبط أو مراقبة لاحقة",
          "تتوقف المهمة والمزامنة عندها",
          "تتحول لرسالة سليمة",
        ],
        optionsEn: [
          "Always auto-repaired",
          "Vanishes with no trace or log with no need for any later tuning or monitoring",
          "Task and synchronisation halt on it",
          "Turns into a healthy message",
        ],
        answer: 2,
        explanationAr: "بلا عزل، فاسدة واحدة توقف الكل.",
        explanationEn:
          "Without isolation, one corrupt message halts everything.",
      },
      {
        questionAr: "أين يضع منطق تجميع مبيعات ساعي معقد؟",
        questionEn: "Where does complex hourly sales aggregation logic belong?",
        optionsAr: [
          "تحويلات SMT متسلسلة في الموصل",
          "إعداد اسم الموصل",
          "كلمة مرور قاعدة البيانات",
          "معالجة تدفقات أو تطبيق منفصل قابل للاختبار",
        ],
        optionsEn: [
          "Chained SMTs in the connector",
          "Connector name setting",
          "Database password",
          "Stream processing or a separate testable app",
        ],
        answer: 3,
        explanationAr: "النقل نقل والمعالجة الثقيلة منفصلة.",
        explanationEn: "Transfer is transfer; heavy processing is separate.",
      },
      {
        questionAr: "كلمة مرور قاعدة بيانات في إعداد موصل. الصواب؟",
        questionEn:
          "Database password in connector configuration. Correct practice?",
        optionsAr: [
          "من مخزن أسرار خارجي بصلاحيات أقل امتياز",
          "نص صريح في JSON يشارك بالبريد",
          "داخل اسم الموضوع نفسه",
          "في رسالة Kafka الأولى",
        ],
        optionsEn: [
          "From an external secret store with least privilege",
          "Plain text in JSON shared by email",
          "Inside the topic name itself",
          "In the first Kafka message",
        ],
        answer: 0,
        explanationAr: "الأسرار لا تعيش نصًا في الإعدادات المتداولة.",
        explanationEn:
          "Secrets never live as plain text in circulating configuration.",
      },
    ],
  },
  {
    slug: "cdc-debezium-outbox-pattern",
    titleAr:
      "التقاط تغييرات البيانات (CDC) بـDebezium ونمط صندوق الصادر (Outbox Pattern)",
    titleEn: "Change data capture with Debezium and the outbox pattern",
    summaryAr:
      "كيف تتحول تغييرات قاعدة بياناتك إلى أحداث Kafka لحظيًا دون استعلام دوري، ومشكلة الكتابة المزدوجة، ونمط Outbox الذي يحلها بمعاملة قاعدة بيانات واحدة.",
    summaryEn:
      "How your database changes become Kafka events in real time without polling, the dual-write problem, and the outbox pattern solving it with one database transaction.",
    duration: "90 دقيقة",
    source: "https://debezium.io/documentation/",
    prerequisitesAr: [
      "Kafka Connect والمصادر والمصاب.",
      "معاملات قواعد البيانات وسجل الكتابة المسبقة WAL بفكرة عامة.",
    ],
    prerequisitesEn: [
      "Kafka Connect, sources, and sinks.",
      "Database transactions and write-ahead log in general idea.",
    ],
    objectivesAr: [
      "شرح CDC وقراءة سجل معاملات قاعدة البيانات بدل الاستعلام الدوري.",
      "وصف حدث تغيير Debezium: قبل وبعد وعملية وطابع زمني.",
      "تشخيص مشكلة الكتابة المزدوجة (Dual Write) بين قاعدة بيانات وKafka.",
      "تطبيق نمط Outbox: حدث في جدول داخل معاملة العمل نفسها.",
      "محاكاة معاملة تكتب طلبًا وحدث صادر ذريًا ثم تنشره.",
    ],
    objectivesEn: [
      "Explain CDC reading the database transaction log instead of polling.",
      "Describe a Debezium change event: before, after, operation, timestamp.",
      "Diagnose the dual-write problem between database and Kafka.",
      "Apply the outbox pattern: event row inside the same business transaction.",
      "Simulate a transaction writing order and outbox event atomically, then publishing.",
    ],
    explanationAr: [
      "تطبيقك يكتب في PostgreSQL، وخدمات أخرى تحتاج معرفة التغيير لحظيًا. الاستعلام الدوري (Polling) كل دقيقة يسأل «ما الجديد؟» بطيء ومجهد ويفوّت حذفًا وتغييرات وسيطة. التقاط تغييرات البيانات (Change Data Capture, CDC) يقرأ سجل معاملات قاعدة البيانات نفسه — سجل الكتابة المسبقة (Write-Ahead Log, WAL) في PostgreSQL — فيرى كل إدراج وتحديث وحذف بترتيبه لحظة تثبيته، بلا عبء استعلام على جداولك. Debezium موصل Connect مفتوح المصدر يفعل هذا لقواعد كثيرة وينشر كل تغيير حدثًا في Kafka.",
      "حدث تغيير Debezium يحمل: العملية (إدراج c، تحديث u، حذف d، قراءة لقطة r)، وحالة الصف قبل (before) وبعد (after)، وبيانات مصدر كالجدول وموضع السجل. لقطة أولية (Snapshot) تنشر الصفوف القائمة أولًا ثم يتبعها التدفق الحي، فيبني مستهلك جديد حالته كاملة ثم يواكب. انتبه: أحداث CDC تعكس بنية جداولك الداخلية، فتسريبها كما هي لواجهة عامة يربط مستهلكيك بمخطط قاعدتك؛ غالبًا تحوّلها لأحداث عمل ذات معنى قبل نشرها واسعًا.",
      "مشكلة الكتابة المزدوجة (Dual Write): تطبيق يكتب طلبًا في قاعدة البيانات ثم ينشر حدثًا في Kafka عمليتين منفصلتين. مات بينهما؟ قاعدة فيها طلب بلا حدث، أو حدث بلا طلب إن عكست الترتيب. لا معاملة واحدة تشمل النظامين، فالتناسق وهمي مهما أعدت المحاولة بلا تصميم. هذه من أشهر حفر الأنظمة الموزعة، وحلها نمط لا إعداد.",
      "نمط صندوق الصادر (Transactional Outbox): داخل معاملة قاعدة البيانات نفسها التي تكتب الطلب، اكتب صف حدث في جدول outbox. المعاملة تنجح كلها أو تفشل كلها، فلا طلب بلا حدث ولا حدث بلا طلب. ثم ناشر منفصل — Debezium يراقب جدول outbox بـCDC، أو مهمة تستعلمه — ينشر أحداثه إلى Kafka ويعلّمها منشورة. النشر قد يتكرر إن مات الناشر بعد الإرسال قبل التعليم، فيبقى على الأقل مرة ويحتاج مستهلكوك أثرًا عديم التكرار. النمط يحول مشكلة ذرية مستحيلة عبر نظامين لمشكلة تكرار قابلة للمعالجة.",
    ],
    explanationEn: [
      "Your app writes to PostgreSQL, and other services need to know changes in real time. Polling every minute asking 'what is new?' is slow, burdensome, and misses deletes and intermediate changes. Change data capture reads the database transaction log itself — the write-ahead log in PostgreSQL — seeing every insert, update, and delete in order the moment it commits, with no query load on your tables. Debezium is an open-source Connect connector doing this for many databases, publishing each change as a Kafka event.",
      "A Debezium change event carries: operation (create c, update u, delete d, snapshot read r), row state before and after, and source metadata like table and log position. An initial snapshot publishes existing rows first, then the live stream follows, so a new consumer builds full state then keeps up. Beware: CDC events mirror your internal table structure, so exposing them raw as a public interface couples consumers to your database schema; usually transform them into meaningful business events before wide publishing.",
      "The dual-write problem: an app writes an order to the database then publishes an event to Kafka as two separate operations. Die between them? Database has an order with no event, or event with no order if reversed. No single transaction spans both systems, so consistency is illusory however you retry without design. This is among distributed systems' most famous pits, and its fix is a pattern, not a setting.",
      "The transactional outbox pattern: inside the same database transaction writing the order, write an event row to an outbox table. The transaction wholly succeeds or wholly fails, so no order without event and no event without order. Then a separate publisher — Debezium watching the outbox table via CDC, or a polling job — publishes its events to Kafka and marks them sent. Publishing may repeat if the publisher dies after sending before marking, so it stays at-least-once and consumers need idempotent effect. The pattern turns an impossible cross-system atomicity problem into a handleable duplication problem.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة: معاملة واحدة تكتب طلبًا وحدث صادر",
          en: "Simulation: one transaction writes order and outbox event",
        },
        paragraphs: {
          ar: [
            "قاعدة بيانات صغيرة بمعاملة: إما يثبت الطلب وحدثه معًا أو لا شيء عند فشل. ثم ناشر يقرأ الصادر وينشره. لاحظ غياب أي لحظة فيها طلب بلا حدث.",
          ],
          en: [
            "A miniature database with a transaction: order and its event commit together or nothing on failure. Then a publisher reads the outbox and publishes. Notice no moment exists with an order but no event.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# نمط Outbox: طلب وحدث في معاملة واحدة ثم نشر منفصل\ndb = {"orders": [], "outbox": []}\ndef place_order(order_id, fail=False):\n    staged_orders = db["orders"] + [order_id]\n    staged_outbox = db["outbox"] + [f"order-created:{order_id}"]\n    if fail:\n        print("transaction rolled back: nothing written")\n        return\n    db["orders"], db["outbox"] = staged_orders, staged_outbox\n    print("committed order", order_id, "with outbox event")\nplace_order(42)\nplace_order(43, fail=True)\nfor event in db["outbox"]:\n    print("publisher sends to Kafka:", event)\nprint("orders in db:", db["orders"])',
          explanation: {
            ar: "التجهيز ثم التثبيت دفعة واحدة يحاكي ذرية المعاملة. الطلب الفاشل لم يترك طلبًا ولا حدثًا. الناشر المنفصل قد يكرر النشر عند موته، فيعالج المستهلك التكرار بأثر عديم التكرار.",
            en: "Staging then committing at once simulates transaction atomicity. The failed order left neither order nor event. The separate publisher may repeat publishing if it dies, and consumers handle repeats with idempotent effect.",
          },
          expectedOutput:
            "committed order 42 with outbox event\ntransaction rolled back: nothing written\npublisher sends to Kafka: order-created:42\norders in db: [42]",
        },
      },
      {
        title: {
          ar: "شكل حدث تغيير Debezium",
          en: "Shape of a Debezium change event",
        },
        paragraphs: {
          ar: [
            "حدث تحديث صف طلب: قبل وبعد وعملية u ومصدر. المستهلك يرى ما تغير بالضبط فيبني حالته أو يشتق حدث عمل. الحقول مختصرة هنا للتعليم؛ الحدث الحقيقي أغنى ببيانات مصدر وموضع سجل.",
          ],
          en: [
            "An order-row update event: before, after, operation u, and source. The consumer sees exactly what changed to build state or derive a business event. Fields abbreviated here for teaching; the real event is richer with source and log-position metadata.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "op": "u",\n  "before": {"id": 42, "status": "created"},\n  "after": {"id": 42, "status": "paid"},\n  "source": {"db": "store", "table": "orders"},\n  "ts_ms": 1767225600000\n}',
          explanation: {
            ar: "op=u تحديث، وقبل/بعد يريان انتقال الحالة. حدث عمل مشتق قد يكون order-paid أنظف لمستهلكين خارجيين من تسريب بنية الجدول كما هي.",
            en: "op=u is update; before/after show the state transition. A derived business event order-paid may be cleaner for external consumers than leaking raw table structure.",
          },
          expectedOutput:
            "(change event published to topic store.public.orders)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "نتيجة توضيحية",
            en: "Illustrative result",
          },
          body: {
            ar: "نشر Debezium فعلي يحتاج قاعدة بيانات وConnect عاملين غير متوفرين هنا؛ شكل الحدث من وثائق Debezium والنتيجة موصوفة. محاكاة Outbox قبلها مشغّلة بمخرجات حرفية.",
            en: "Real Debezium publishing needs a running database and Connect unavailable here; event shape is from Debezium docs and the result described. The outbox simulation before it is run with literal output.",
          },
        },
      },
      {
        title: {
          ar: "قرار: CDC مباشر أم Outbox أم استعلام؟",
          en: "Decision: direct CDC, outbox, or polling?",
        },
        paragraphs: {
          ar: [
            "مزامنة حالة جداول كما هي: CDC مباشر. أحداث عمل ذات معنى من تطبيقك بلا كتابة مزدوجة: Outbox مع ناشر CDC. نظام قديم لا سجل معاملات متاحًا: استعلام دوري بعلامة زمنية مع قبول حدوده. اختر بحسب ملكية البيانات ومعنى الحدث المطلوب.",
          ],
          en: [
            "Synchronising table state as-is: direct CDC. Meaningful business events from your app without dual write: outbox with CDC publisher. Legacy system with no accessible transaction log: timestamp polling accepting its limits. Choose by data ownership and required event meaning.",
          ],
        },
        table: {
          title: {
            ar: "قرار نشر تغييرات قاعدة بيانات",
            en: "Database-change publishing decision",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "المبرر"],
            en: ["Need", "Choice", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "نسخ حالة جداول لحظيًا لبحث أو تحليل",
                "CDC بـDebezium مباشرة",
                "كل تغيير بترتيبه بلا استعلام",
              ],
              cellsEn: [
                "Real-time table-state copy for search/analytics",
                "Direct Debezium CDC",
                "Every change in order, no polling",
              ],
            },
            {
              cellsAr: [
                "أحداث عمل من تطبيقك بلا فقد أو وهم",
                "Outbox + ناشر CDC",
                "معاملة واحدة للطلب والحدث",
              ],
              cellsEn: [
                "Business events from your app without loss or illusion",
                "Outbox + CDC publisher",
                "One transaction for order and event",
              ],
            },
            {
              cellsAr: [
                "نظام قديم مغلق بلا سجل متاح",
                "استعلام دوري بعلامة زمنية",
                "المتاح الوحيد مع حدود معلنة",
              ],
              cellsEn: [
                "Closed legacy system, no log access",
                "Timestamp polling",
                "Only option, with declared limits",
              ],
            },
            {
              cellsAr: [
                "كتابة قاعدة ثم نشر Kafka مباشرة",
                "مرفوض: كتابة مزدوجة",
                "موت بينهما يكسر التناسق حتمًا",
              ],
              cellsEn: [
                "Write DB then publish Kafka directly",
                "Rejected: dual write",
                "Death between breaks consistency inevitably",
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
          ar: "كتابة مزدوجة بلا Outbox",
          en: "Dual write without outbox",
        },
        body: {
          ar: "أشهر حفرة: قاعدة وKafka بلا معاملة جامعة. مهما بدا الكود مرتبًا، موت بين الكتابتين يخلق تناقضًا صامتًا يكتشف متأخرًا.",
          en: "The famous pit: database and Kafka with no spanning transaction. However tidy the code looks, death between writes creates silent inconsistency discovered late.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تسريب بنية جداولك واجهة عامة",
          en: "Leaking table structure as public interface",
        },
        body: {
          ar: "أحداث CDC الخام تربط كل مستهلك بمخطط قاعدتك الداخلي؛ حوّلها لأحداث عمل مستقرة قبل النشر الواسع.",
          en: "Raw CDC events couple every consumer to your internal schema; transform them into stable business events before wide publishing.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "ناشر Outbox قد يكرر",
          en: "Outbox publisher may duplicate",
        },
        body: {
          ar: "موت الناشر بعد الإرسال قبل التعليم يعيد النشر؛ صمم المستهلكين بأثر عديم التكرار من البداية.",
          en: "Publisher death after sending before marking republishes; design consumers with idempotent effect from the start.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شخّص كتابة مزدوجة",
          en: "Exercise: diagnose a dual write",
        },
        prompt: {
          ar: "كود: احفظ طلبًا، انشر حدثًا، أرسل بريدًا. حدد كل نقطة موت وما يتناقض عندها، ثم أعد التصميم بـOutbox.",
          en: "Code: save order, publish event, send email. Identify each death point and its inconsistency, then redesign with outbox.",
        },
        requirements: {
          ar: ["نقاط موت وتناقضاتها.", "تصميم Outbox بديل واضح."],
          en: ["Death points and inconsistencies.", "Clear outbox redesign."],
        },
        hint: {
          ar: "كل عملية خارج معاملة قاعدة البيانات نقطة خطر.",
          en: "Every operation outside the database transaction is a risk point.",
        },
        solution: {
          language: "python",
          code: '# تشخيص كتابة مزدوجة وإصلاحها بـOutbox\nsteps = [\n    "save order (DB)",\n    "publish event (Kafka) <- death here: order without event",\n    "send email <- death here: event without email",\n]\nfor s in steps:\n    print(s)\nprint("fix: order + outbox event in one DB transaction; publisher + email consumer idempotent")',
          explanation: {
            ar: "Outbox يزيل تناقض الطلب والحدث، والبريد مستهلك عديم التكرار.",
            en: "Outbox removes order/event inconsistency; email becomes an idempotent consumer.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: لقطة ثم تدفق",
          en: "Exercise: snapshot then stream",
        },
        prompt: {
          ar: "مستهلك جديد يبني حالة عملاء من CDC: اشرح دور اللقطة الأولية ثم التدفق الحي، وماذا يحدث لتغيير وقع أثناء اللقطة.",
          en: "A new consumer builds customer state from CDC: explain the initial snapshot then live stream, and what happens to a change during the snapshot.",
        },
        requirements: {
          ar: [
            "ترتيب لقطة وتدفق مبرر.",
            "معالجة تغيير أثناء اللقطة بلا فقد أو تراجع.",
          ],
          en: [
            "Justified snapshot/stream order.",
            "Handling a during-snapshot change without loss or regression.",
          ],
        },
        hint: {
          ar: "موضع سجل المعاملات يفصل اللقطة عن التدفق بدقة.",
          en: "Transaction-log position separates snapshot from stream precisely.",
        },
        solution: {
          language: "python",
          code: '# لقطة أولية ثم تدفق حي بموضع سجل فاصل\nstate = {}\nfor row in [("sara", "active"), ("omar", "active")]:  # لقطة\n    state[row[0]] = row[1]\nprint("after snapshot:", state)\nstate["omar"] = "suspended"  # تغيير حي بعد اللقطة\nprint("after stream:", state)',
          explanation: {
            ar: "اللقطة تبني الأساس والتدفق يطبق التغييرات بترتيب السجل.",
            en: "Snapshot builds the base; stream applies changes in log order.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CDC يقرأ سجل معاملات قاعدة البيانات فيرى كل تغيير لحظيًا بلا استعلام.",
      "Debezium ينشر قبل/بعد وعملية لكل تغيير مع لقطة أولية.",
      "الكتابة المزدوجة بلا معاملة جامعة تناقض مؤجل حتمًا.",
      "Outbox يكتب الحدث داخل معاملة العمل فيزيل التناقض.",
      "نشر Outbox على الأقل مرة فيحتاج مستهلكون أثرًا عديم التكرار.",
      "حوّل CDC الخام لأحداث عمل مستقرة قبل النشر الواسع.",
    ],
    takeawaysEn: [
      "CDC reads the database transaction log, seeing every change in real time without polling.",
      "Debezium publishes before/after and operation per change with an initial snapshot.",
      "Dual write without a spanning transaction is deferred inconsistency inevitably.",
      "Outbox writes the event inside the business transaction, removing inconsistency.",
      "Outbox publishing is at-least-once, so consumers need idempotent effect.",
      "Transform raw CDC into stable business events before wide publishing.",
    ],
    glossary: [
      {
        term: "التقاط تغييرات البيانات (CDC)",
        definition: {
          ar: "قراءة سجل معاملات قاعدة بيانات لنشر تغييراتها أحداثًا.",
          en: "Reading a database transaction log to publish its changes as events.",
        },
      },
      {
        term: "Debezium",
        definition: {
          ar: "موصل Connect مفتوح المصدر لالتقاط تغييرات قواعد بيانات.",
          en: "Open-source Connect connector capturing database changes.",
        },
      },
      {
        term: "سجل الكتابة المسبقة (WAL)",
        definition: {
          ar: "سجل معاملات قاعدة البيانات الذي يقرؤه CDC.",
          en: "Database transaction log that CDC reads.",
        },
      },
      {
        term: "الكتابة المزدوجة (Dual Write)",
        definition: {
          ar: "كتابة نظامين بلا معاملة جامعة فتناقض عند الموت بينهما.",
          en: "Writing two systems with no spanning transaction, inconsistent on death between.",
        },
      },
      {
        term: "صندوق الصادر (Outbox)",
        definition: {
          ar: "جدول أحداث يكتب داخل معاملة العمل نفسها ثم ينشر.",
          en: "Event table written inside the business transaction, then published.",
        },
      },
      {
        term: "اللقطة الأولية (Snapshot)",
        definition: {
          ar: "نشر الصفوف القائمة قبل بدء تدفق التغييرات الحي.",
          en: "Publishing existing rows before the live change stream begins.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Outbox: طلب وحدث معًا أو لا شيء\ndb={'orders':[42],'outbox':['order-created:42']}\nfor e in db['outbox']: print('publish',e)\nprint('orders',db['orders'])",
    quiz: [
      {
        questionAr: "تطبيق يحفظ طلبًا ثم ينشر حدث Kafka ومات بينهما. النتيجة؟",
        questionEn:
          "App saves an order, then publishes a Kafka event, dying between. Result?",
        optionsAr: [
          "كل شيء متناسق تلقائيًا مهما كانت طبيعة البيانات وحجم الحمل",
          "طلب في قاعدة البيانات بلا حدث منشور",
          "حدث منشور بلا طلب دائمًا",
          "تتراجع قاعدة البيانات وحدها",
        ],
        optionsEn: [
          "Everything is automatically consistent whatever the data nature and load size",
          "Order in database with no published event",
          "Published event with no order always",
          "Database rolls back by itself",
        ],
        answer: 1,
        explanationAr: "هذه الكتابة المزدوجة: لا معاملة تشمل النظامين.",
        explanationEn: "That is dual write: no transaction spans both systems.",
      },
      {
        questionAr: "كيف يحل Outbox مشكلة الكتابة المزدوجة؟",
        questionEn: "How does outbox solve dual write?",
        optionsAr: [
          "بنشر الحدث قبل حفظ الطلب دائمًا في جميع الحالات دون أي استثناء يذكر",
          "بإلغاء قاعدة البيانات نهائيًا",
          "بكتابة الحدث داخل معاملة الطلب نفسها ثم نشره منفصلًا",
          "بزيادة سرعة الشبكة بين النظامين",
        ],
        optionsEn: [
          "Publishing the event before saving the order always in all cases without any exception worth mentioning",
          "Removing the database entirely",
          "Writing the event inside the order's own transaction, publishing separately",
          "Speeding the network between systems",
        ],
        answer: 2,
        explanationAr: "ذرية قاعدة البيانات تشمل الطلب والحدث معًا.",
        explanationEn: "Database atomicity covers order and event together.",
      },
      {
        questionAr: "من أين يقرأ Debezium التغييرات؟",
        questionEn: "Where does Debezium read changes from?",
        optionsAr: [
          "استعلام دوري كل ثانية على كل جدول",
          "ذاكرة التطبيق المؤقتة",
          "ملفات سجل التطبيق النصية",
          "سجل معاملات قاعدة البيانات WAL",
        ],
        optionsEn: [
          "Polling every table every second",
          "Application cache memory",
          "Application text log files",
          "The database transaction log (WAL)",
        ],
        answer: 3,
        explanationAr: "قراءة السجل ترى كل تغيير بترتيبه بلا عبء استعلام.",
        explanationEn:
          "Log reading sees every change in order with no query load.",
      },
      {
        questionAr:
          "ناشر Outbox مات بعد إرسال حدث قبل تعليمه منشورًا. عند عودته؟",
        questionEn:
          "Outbox publisher dies after sending an event before marking it. On return?",
        optionsAr: [
          "يعيد نشر الحدث فيحتاج المستهلك أثرًا عديم التكرار",
          "يضيع الحدث نهائيًا",
          "يُحذف الطلب من قاعدة البيانات",
          "يتوقف Kafka عن القبول",
        ],
        optionsEn: [
          "It republishes, so consumers need idempotent effect",
          "The event is lost forever",
          "The order is deleted from the database",
          "Kafka stops accepting",
        ],
        answer: 0,
        explanationAr: "النشر على الأقل مرة؛ التكرار يعالج عند المستهلك.",
        explanationEn:
          "Publishing is at-least-once; duplication is handled at consumers.",
      },
    ],
  },
  {
    slug: "stream-processing-windows-watermarks",
    titleAr:
      "معالجة التدفقات (Stream Processing): النوافذ (Windows) والعلامات المائية (Watermarks) ووقت الحدث (Event Time)",
    titleEn: "Stream processing: windows, watermarks, and event time",
    summaryAr:
      "تجميع أحداث لا نهائية في نوافذ زمنية، والفرق بين وقت الحدث ووقت الوصول، وكيف تخبر العلامة المائية المعالج أن نافذة اكتملت رغم أحداث متأخرة.",
    summaryEn:
      "Aggregating infinite events into time windows, the difference between event time and arrival time, and how a watermark tells the processor a window is complete despite late events.",
    duration: "90 دقيقة",
    source: "https://kafka.apache.org/documentation/streams/",
    prerequisitesAr: [
      "المنتجون والمستهلكون وضمانات التسليم.",
      "فكرة التجميع والمتوسط والمجموع.",
    ],
    prerequisitesEn: [
      "Producers, consumers, and delivery guarantees.",
      "The idea of aggregation, average, and sum.",
    ],
    objectivesAr: [
      "تمييز وقت الحدث ووقت الوصول ووقت المعالجة.",
      "شرح نوافذ متدحرجة وقافزة وجلسات واختيار كل منها.",
      "تعريف العلامة المائية (Watermark) ومهلة التأخير المسموح.",
      "تجميع مبيعات نافذة خمس دقائق بمحاكاة Python وقراءة النتيجة.",
      "معالجة حدث متأخر بعد إغلاق نافذته بسياسة معلنة.",
    ],
    objectivesEn: [
      "Distinguish event time, ingestion time, and processing time.",
      "Explain tumbling, hopping, and session windows and choosing each.",
      "Define watermark and allowed lateness.",
      "Aggregate five-minute sales window in Python simulation and read the result.",
      "Handle a late event after its window closes with a declared policy.",
    ],
    explanationAr: [
      "التدفق لا نهائي: أحداث تصل بلا نهاية، فلا «مجموع كل المبيعات» نهائي أبدًا. معالجة التدفقات تجمّع داخل نوافذ زمنية (Windows): مبيعات كل خمس دقائق، متوسط حرارة كل ساعة. نافذة متدحرجة (Tumbling) تقسم الزمن قطعًا متجاورة لا تتداخل: 10:00-10:05 ثم 10:05-10:10. نافذة قافزة (Hopping) تتداخل: كل دقيقة احسب آخر خمس دقائق. نافذة جلسة (Session) تتمدد مع النشاط وتنغلق بعد خمول، كجلسة تصفح مستخدم. اختيار النافذة قرار معنى عمل قبل أن يكون إعداد أداة.",
      "أي زمن نافذة؟ وقت الحدث (Event Time) لحظة وقوعه في العالم، كوقت ضغط زر الشراء على هاتف العميل. وقت الوصول أو المعالجة (Processing Time) لحظة وصوله معالجك، وقد يتأخر شبكة أو تطبيقًا مغلقًا. تحليل أعمال صحيح يستخدم وقت الحدث: مبيعة حدثت 23:59 تنتمي ليومها حتى لو وصلت بعد منتصف الليل. لكن وقت الحدث يخلق مشكلة: متى نعلن نافذة مكتملة إن حدثًا متأخرًا قد يصل دائمًا؟",
      "العلامة المائية (Watermark) جواب عملي: إشارة تقدم تقول «رأينا أحداثًا حتى زمن T، ونتوقع أن ما قبل T اكتمل تقريبًا». تُشتق عادة من أحدث وقت حدث رأيناه ناقص تأخير مسموح، كعشر دقائق. عندما تتجاوز العلامة نهاية نافذة، تُغلق النافذة وتُنشر نتيجتها. حدث يصل بعد إغلاق نافذته «متأخر» (Late): سياساته تحديث النتيجة وإعادة نشرها، أو إرساله لمخرج جانبي، أو إسقاطه بعد مهلة سماح (Allowed Lateness) معلنة. لا حل مثالي: انتظار أطول دقة أعلى وتأخير أكبر، مقايضة تختارها بوعي لكل حالة.",
      "حالة التجميع (State) ذاكرة المعالج: مجموع كل نافذة ومفتاح يحتفظ به حتى إغلاقها. في Kafka Streams وFlink تخزن الحالة محليًا مع نسخ احتياطي في موضوعات Kafka، فموت معالج يستعيد حالته ويكمل. حجم الحالة ومدة الاحتفاظ بها قرار تشغيلي: نوافذ يوم بمفاتيح ملايين العملاء حالة ضخمة تحتاج قرصًا وذاكرة مخططين. صمم مفتاح التجميع ونافذته بعين على حجم الحالة لا على النتيجة فقط.",
    ],
    explanationEn: [
      "A stream is infinite: events arrive endlessly, so there is never a final 'total sales'. Stream processing aggregates inside time windows: sales per five minutes, average temperature per hour. A tumbling window cuts time into adjacent non-overlapping pieces: 10:00-10:05 then 10:05-10:10. A hopping window overlaps: every minute compute the last five minutes. A session window extends with activity and closes after inactivity, like a user browsing session. Window choice is a business-meaning decision before a tool setting.",
      "Which time defines the window? Event time is when it happened in the world, like the buy-button press on a customer's phone. Processing time is when it reaches your processor, possibly delayed by network or a closed app. Correct business analysis uses event time: a sale at 23:59 belongs to its day even if it arrives after midnight. But event time creates a problem: when do we declare a window complete if a late event may always arrive?",
      "The watermark is the practical answer: a progress signal saying 'we have seen events up to time T and expect everything before T is roughly complete'. It is usually derived from the latest event time seen minus an allowed delay, like ten minutes. When the watermark passes a window's end, the window closes and its result publishes. An event arriving after its window closed is late: policies are updating and republishing the result, sending it to a side output, or dropping it after a declared allowed lateness. No perfect solution: longer waiting means higher accuracy and greater delay, a trade-off chosen consciously per case.",
      "Aggregation state is the processor's memory: each window/key total kept until closing. In Kafka Streams and Flink state is stored locally with backup in Kafka topics, so a dead processor restores state and continues. State size and retention are operational decisions: day windows over millions of customer keys are huge state needing planned disk and memory. Design aggregation key and window with an eye on state size, not only the result.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة: مبيعات نافذة متدحرجة خمس دقائق وحدث متأخر",
          en: "Simulation: five-minute tumbling sales window and a late event",
        },
        paragraphs: {
          ar: [
            "أحداث بوقت حدث داخل نافذة 10:00-10:05 وحدث متأخر يصل بعد إغلاقها. نجمع، نغلق بالعلامة المائية، ثم نقرر سياسة المتأخر تحديثًا معلنًا.",
          ],
          en: [
            "Events with event times inside the 10:00-10:05 window and a late event arriving after closing. We aggregate, close by watermark, then apply a declared update policy for the late event.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# نافذة متدحرجة: تجميع بوقت الحدث وحدث متأخر\nwindow_total = 0\nfor event_time, amount in [("10:01", 100), ("10:03", 250), ("10:04", 50)]:\n    window_total += amount\n    print(event_time, "amount", amount, "running total", window_total)\nprint("watermark passes 10:05 -> window closed, published total", window_total)\nlate_amount = 75\nprint("late event 10:02 arrives after close: update and republish", window_total + late_amount)',
          explanation: {
            ar: "التجميع بوقت الحدث لا الوصول. العلامة المائية تجاوزت نهاية النافذة فأغلقت ونشرت. المتأخر حدّث النتيجة وأعيد نشرها بسياسة معلنة بدل إسقاط صامت أو انتظار لا نهائي.",
            en: "Aggregation by event time, not arrival. The watermark passed the window end, closing and publishing it. The late event updated and republished the result under a declared policy instead of silent dropping or infinite waiting.",
          },
          expectedOutput:
            "10:01 amount 100 running total 100\n10:03 amount 250 running total 350\n10:04 amount 50 running total 400\nwatermark passes 10:05 -> window closed, published total 400\nlate event 10:02 arrives after close: update and republish 475",
        },
      },
      {
        title: {
          ar: "علامة مائية من أحدث حدث ناقص تأخير مسموح",
          en: "Watermark from latest event minus allowed delay",
        },
        paragraphs: {
          ar: [
            "أحدث وقت حدث رأيناه 10:20 وتأخير مسموح عشر دقائق يعني علامة 10:10: نوافذ تنتهي قبلها تغلق. حدث بوقت 10:05 يصل الآن متأخر عن علامته فيعالج بسياسة التأخير.",
          ],
          en: [
            "Latest event time seen 10:20 with ten minutes allowed delay gives watermark 10:10: windows ending before it close. An event timed 10:05 arriving now is behind the watermark and handled by the lateness policy.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# حساب علامة مائية وتصنيف حدث واصل\nlatest_seen_min = 10 * 60 + 20  # 10:20 بالدقائق\nallowed_delay = 10\nwatermark = latest_seen_min - allowed_delay\nprint("watermark:", f"{watermark // 60}:{watermark % 60:02d}")\nfor event_min in [10 * 60 + 15, 10 * 60 + 5]:\n    label = "on time" if event_min >= watermark else "late"\n    print(f"event {event_min // 60}:{event_min % 60:02d} ->", label)',
          explanation: {
            ar: "العلامة ليست ساعة حائط بل تقدم بيانات: تتقدم فقط عندما تصل أحداث أحدث. تدفق خامل علامته واقفة ونوافذه لا تغلق، فتحتاج أدواتك معالجة خمول معلنة.",
            en: "The watermark is not a wall clock but data progress: it advances only when newer events arrive. An idle stream's watermark stalls and windows do not close, so your tools need declared idleness handling.",
          },
          expectedOutput:
            "watermark: 10:10\nevent 10:15 -> on time\nevent 10:05 -> late",
        },
      },
      {
        title: {
          ar: "قرار نافذة ومهلة تأخير",
          en: "Window and lateness decision",
        },
        paragraphs: {
          ar: [
            "لوحة مبيعات حية: نوافذ دقيقة وتأخير قصير ونتائج تحدث. تسوية مالية: نوافذ يوم وتأخير طويل ومراجعة متأخرات. كشف احتيال: نوافذ قافزة قصيرة وقرار فوري يقبل بعض عدم الدقة. كل اختيار يوازن سرعة ودقة وكلفة حالة.",
          ],
          en: [
            "Live sales board: minute windows, short lateness, updating results. Financial settlement: day windows, long lateness, late review. Fraud detection: short hopping windows and instant decision accepting some inaccuracy. Each choice balances speed, accuracy, and state cost.",
          ],
        },
        table: {
          title: {
            ar: "قرار نافذة ومهلة",
            en: "Window and lateness decision",
          },
          headers: {
            ar: ["الحالة", "النافذة والمهلة", "المبرر"],
            en: ["Case", "Window and lateness", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "لوحة مبيعات حية",
                "متدحرجة دقيقة، تأخير دقيقتين",
                "سرعة عرض مع تحديثات مقبولة",
              ],
              cellsEn: [
                "Live sales board",
                "Tumbling minute, two-minute lateness",
                "Display speed with acceptable updates",
              ],
            },
            {
              cellsAr: [
                "تسوية مالية يومية",
                "متدحرجة يوم، تأخير ساعات",
                "دقة محاسبية قبل السرعة",
              ],
              cellsEn: [
                "Daily financial settlement",
                "Tumbling day, hours of lateness",
                "Accounting accuracy before speed",
              ],
            },
            {
              cellsAr: [
                "كشف احتيال فوري",
                "قافزة قصيرة متداخلة",
                "قرار لحظي على آخر دقائق",
              ],
              cellsEn: [
                "Instant fraud detection",
                "Short overlapping hopping",
                "Instant decision over recent minutes",
              ],
            },
            {
              cellsAr: [
                "جلسات تصفح مستخدم",
                "جلسة بخمول 30 دقيقة",
                "النشاط يحدد حدود الجلسة",
              ],
              cellsEn: [
                "User browsing sessions",
                "Session, 30-minute gap",
                "Activity defines session bounds",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "وثّق سياسة المتأخر قبل الإطلاق",
            en: "Document the late policy before launch",
          },
          body: {
            ar: "حدث متأخر حتمي لا استثناء. قرر ووثق: تحديث وإعادة نشر، مخرج جانبي للمراجعة، أو إسقاط بعد مهلة — ومن يراقب حجم المتأخرات.",
            en: "Late events are certain, not exceptions. Decide and document: update and republish, side output for review, or drop after grace — and who monitors late volume.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تجميع بوقت الوصول يحرف الأعمال",
          en: "Aggregating by arrival time distorts business",
        },
        body: {
          ar: "مبيعة قبل منتصف الليل وصلت بعده تنسب ليوم خطأ بوقت المعالجة؛ تحليل الأعمال يحتاج وقت الحدث وسياسة تأخير.",
          en: "A pre-midnight sale arriving after is attributed to the wrong day by processing time; business analysis needs event time and a lateness policy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "انتظار اكتمال مطلق لا ينتهي",
          en: "Waiting for absolute completeness never ends",
        },
        body: {
          ar: "بلا علامة مائية ومهلة، نافذة لا تغلق أبدًا خوف حدث متأخر؛ الاكتمال العملي قرار مهلة معلنة لا يقين مطلق.",
          en: "Without watermark and grace, a window never closes for fear of a late event; practical completeness is a declared grace decision, not absolute certainty.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "حالة تجميع ضخمة بلا تخطيط",
          en: "Huge aggregation state without planning",
        },
        body: {
          ar: "نوافذ طويلة بمفاتيح كثيرة حالة عملاقة على قرص المعالج؛ احسب حجمها واحتفاظها قبل الإطلاق.",
          en: "Long windows with many keys are giant state on processor disk; size it and its retention before launch.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر نافذة لكل حالة",
          en: "Exercise: choose a window per case",
        },
        prompt: {
          ar: "حالات: مبيعات كل ساعة منفصلة، متوسط آخر 10 دقائق يتحدث كل دقيقة، جلسات لعب بفجوة خمول. اختر نوع نافذة لكل وعلل.",
          en: "Cases: separate hourly sales, last-10-minutes average updating every minute, gaming sessions with idle gap. Choose a window type for each and justify.",
        },
        requirements: {
          ar: ["نوع نافذة لكل حالة.", "تعليل بتداخل أو خمول."],
          en: ["Window type per case.", "Reasoning by overlap or idleness."],
        },
        hint: {
          ar: "متجاورة، متداخلة، أو يحددها النشاط.",
          en: "Adjacent, overlapping, or activity-defined.",
        },
        solution: {
          language: "python",
          code: '# نوع النافذة من معنى التجميع\nchoices = {\n    "hourly sales separate": "tumbling",\n    "last 10 min every minute": "hopping",\n    "gaming sessions": "session",\n}\nfor case, window in choices.items():\n    print(case, "->", window)',
          explanation: {
            ar: "كل نافذة تعبر معنى عمل مختلفًا.",
            en: "Each window expresses a different business meaning.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب علامة مائية ومتأخرات",
          en: "Exercise: compute watermark and late events",
        },
        prompt: {
          ar: "أحدث حدث 12:30 وتأخير مسموح 15 دقيقة. ما العلامة؟ وصنف أحداثًا 12:20 و12:10 و12:40.",
          en: "Latest event 12:30, allowed delay 15 minutes. What is the watermark? Classify events 12:20, 12:10, 12:40.",
        },
        requirements: {
          ar: ["علامة محسوبة.", "تصنيف كل حدث."],
          en: ["Computed watermark.", "Classification of each event."],
        },
        hint: {
          ar: "العلامة أحدث وقت ناقص التأخير المسموح.",
          en: "Watermark is latest time minus allowed delay.",
        },
        solution: {
          language: "python",
          code: '# علامة مائية وتصنيف متأخرات\nwatermark = 12 * 60 + 30 - 15\nprint("watermark", f"{watermark//60}:{watermark%60:02d}")\nfor t in [12*60+20, 12*60+10, 12*60+40]:\n    print(f"{t//60}:{t%60:02d}", "late" if t < watermark else "on time")',
          explanation: {
            ar: "حدث 12:10 وحده خلف العلامة فيعالج بسياسة التأخير.",
            en: "Only the 12:10 event is behind the watermark, handled by lateness policy.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التدفق لا نهائي فالتجميع داخل نوافذ زمنية ذات معنى عمل.",
      "وقت الحدث لحظة الوقوع ووقت المعالجة لحظة الوصول.",
      "العلامة المائية إشارة تقدم بيانات تغلق النوافذ عمليًا.",
      "المتأخر حتمي وسياسته قرار موثق: تحديث أو جانبي أو إسقاط.",
      "انتظار أطول دقة أعلى وتأخير أكبر: مقايضة واعية.",
      "حالة التجميع حجمها واحتفاظها قرار تشغيلي مخطط.",
    ],
    takeawaysEn: [
      "Streams are infinite, so aggregation happens in business-meaningful time windows.",
      "Event time is occurrence; processing time is arrival.",
      "The watermark is a data-progress signal closing windows practically.",
      "Late events are certain; their policy is documented: update, side output, or drop.",
      "Longer waiting means higher accuracy and delay: a conscious trade-off.",
      "Aggregation state size and retention are planned operational decisions.",
    ],
    glossary: [
      {
        term: "وقت الحدث (Event Time)",
        definition: {
          ar: "لحظة وقوع الحدث في العالم الحقيقي.",
          en: "Moment the event happened in the real world.",
        },
      },
      {
        term: "وقت المعالجة (Processing Time)",
        definition: {
          ar: "لحظة وصول الحدث إلى المعالج.",
          en: "Moment the event reaches the processor.",
        },
      },
      {
        term: "النافذة المتدحرجة (Tumbling Window)",
        definition: {
          ar: "قطع زمنية متجاورة لا تتداخل للتجميع.",
          en: "Adjacent non-overlapping time pieces for aggregation.",
        },
      },
      {
        term: "النافذة القافزة (Hopping Window)",
        definition: {
          ar: "نوافذ متداخلة تتقدم بخطوة أصغر من طولها.",
          en: "Overlapping windows advancing by a step smaller than their length.",
        },
      },
      {
        term: "العلامة المائية (Watermark)",
        definition: {
          ar: "إشارة تقدم بيانات تعلن اكتمال ما قبل زمن تقريبًا.",
          en: "Data-progress signal declaring pre-time data roughly complete.",
        },
      },
      {
        term: "الحدث المتأخر (Late Event)",
        definition: {
          ar: "حدث يصل بعد إغلاق نافذته بوقت حدثه.",
          en: "Event arriving after its event-time window closed.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# نافذة خمس دقائق تجمع بوقت الحدث\ntotal=sum([100,250,50])\nprint('window 10:00-10:05 total',total)\nprint('late +75 -> republish',total+75)",
    quiz: [
      {
        questionAr:
          "مبيعة حدثت 23:59 ووصلت المعالج 00:10. تحليل يومي صحيح ينسبها؟",
        questionEn:
          "Sale happened 23:59, reached processor 00:10. Correct daily analysis attributes it to?",
        optionsAr: [
          "يوم الوصول 00:10 حتمًا في جميع الحالات دون أي استثناء يذكر",
          "يوم حدوثها بوقت الحدث مع سياسة تأخير",
          "لا يوم، تُحذف دائمًا",
          "يوم إنشاء الموضوع",
        ],
        optionsEn: [
          "Arrival day 00:10 inevitably in all cases without any exception worth mentioning",
          "Its occurrence day by event time with lateness policy",
          "No day, always deleted",
          "Topic creation day",
        ],
        answer: 1,
        explanationAr: "وقت الحدث أساس تحليل الأعمال الصحيح.",
        explanationEn: "Event time is the basis of correct business analysis.",
      },
      {
        questionAr: "متوسط آخر خمس دقائق يتحدث كل دقيقة. نوع النافذة؟",
        questionEn:
          "Last-five-minutes average updating every minute. Window type?",
        optionsAr: [
          "متدحرجة متجاورة",
          "جلسة بخمول",
          "قافزة متداخلة",
          "بلا نافذة إطلاقًا",
        ],
        optionsEn: [
          "Adjacent tumbling",
          "Session with gap",
          "Overlapping hopping",
          "No window at all",
        ],
        answer: 2,
        explanationAr: "نوافذ متداخلة تتقدم دقيقة وطولها خمس.",
        explanationEn: "Overlapping windows advancing one minute, five long.",
      },
      {
        questionAr: "ما العلامة المائية؟",
        questionEn: "What is a watermark?",
        optionsAr: [
          "ساعة حائط على الوسيط دون حاجة لأي ضبط أو مراقبة لاحقة",
          "علامة حذف موضوع",
          "اسم مستهلك خاص",
          "إشارة تقدم بيانات تغلق نوافذ ما قبلها عمليًا",
        ],
        optionsEn: [
          "A wall clock on the broker with no need for any later tuning or monitoring",
          "A topic-deletion marker",
          "A special consumer name",
          "Data-progress signal practically closing earlier windows",
        ],
        answer: 3,
        explanationAr: "العلامة تقدم بيانات لا زمن حائط.",
        explanationEn: "The watermark is data progress, not wall time.",
      },
      {
        questionAr: "حدث وصل بعد إغلاق نافذته. التعامل الاحترافي؟",
        questionEn:
          "Event arrives after its window closed. Professional handling?",
        optionsAr: [
          "سياسة موثقة: تحديث أو مخرج جانبي أو إسقاط بعد مهلة",
          "تجاهل صامت دائمًا بلا سجل مهما كانت طبيعة البيانات وحجم الحمل",
          "إيقاف المعالج كله نهائيًا",
          "حذف النافذة وكل نتائجها",
        ],
        optionsEn: [
          "Documented policy: update, side output, or drop after grace",
          "Always silent ignoring with no record whatever the data nature and load size",
          "Stop the whole processor forever",
          "Delete the window and all its results",
        ],
        answer: 0,
        explanationAr: "المتأخر حتمي فيدار بسياسة معلنة ومراقبة.",
        explanationEn:
          "Late events are certain and managed by declared monitored policy.",
      },
    ],
  },
];
