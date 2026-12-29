import type { CourseLesson } from "@/data/course-types";

export const mongodbUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "replica-sets-read-write-concern",
    titleAr: "مجموعات النسخ (Replica Sets) واهتمام القراءة والكتابة",
    titleEn: "Replica sets and read/write concern",
    summaryAr:
      "نسخ متعددة لتوافر عالٍ: أساسي وثانوي وانتخاب، ومتى تقرأ من ثانوي وما معنى تأكيد كتابة.",
    summaryEn:
      "Multiple copies for high availability: primary, secondaries, elections, when to read secondaries, and write acknowledgement.",
    duration: "95 دقيقة",
    source: "https://www.mongodb.com/docs/manual/replication/",
    prerequisitesAr: ["سائقون ومعاملات."],
    prerequisitesEn: ["Drivers and transactions."],
    objectivesAr: [
      "شرح أساسي وثانوي وسجل عمليات oplog.",
      "انتخاب وتجاوز فشل تلقائي.",
      "writeConcern majority وjournal.",
      "readConcern وreadPreference واتساق.",
      "تشغيل replica set تطوير وفحص حالته.",
    ],
    objectivesEn: [
      "Explain primary, secondary, oplog.",
      "Elections and automatic failover.",
      "writeConcern majority and journal.",
      "readConcern, readPreference, consistency.",
      "Run development replica set and inspect status.",
    ],
    explanationAr: [
      "مجموعة النسخ (Replica Set) خوادم تحمل نسخًا من البيانات: أساسي Primary يقبل كتابات، وثانويات Secondary تنسخ سجل عملياته oplog وتطبقه. سقوط الأساسي يطلق انتخابًا يرفع ثانويًا محدثًا أساسيًا جديدًا تلقائيًا.",
      "اهتمام الكتابة writeConcern يحدد تأكيدًا قبل نجاح: majority يعني أغلبية الأعضاء أكدت فلا تضيع بانتخاب، وjournal يعني كتابة سجل دائم على قرص. أقوى أبطأ قليلًا وأأمن كثيرًا للمال والطلبات.",
      "تفضيل القراءة readPreference يختار أساسيًا لاتساق فوري أو ثانويًا لتخفيف حمل مع تأخر نسخ محتمل. وreadConcern يحدد رؤية بيانات ملتزمة أغلبية أو محلية. قراءة ثانوي بعد كتابة فورًا قد لا تراها.",
      "ثلاثة أعضاء بمناطق توافر مختلفة حد إنتاجي معتاد؛ عضو وحيد للتطوير والمعاملات فقط لا توافر حقيقي. راقب تأخر النسخ وحالة الأعضاء دائمًا.",
    ],
    explanationEn: [
      "A replica set is servers holding data copies: primary accepts writes, secondaries replicate its oplog and apply it. Primary loss triggers election promoting an up-to-date secondary automatically.",
      "writeConcern defines acknowledgement before success: majority means most members confirmed so election cannot lose it, journal means durable on-disk journal. Stronger is slightly slower, much safer for money/orders.",
      "readPreference chooses primary for immediate consistency or secondary to offload with possible replication lag. readConcern defines majority-committed or local visibility. Reading secondary immediately after write may miss it.",
      "Three members across availability zones is usual production minimum; single member is development/transactions only, no real availability. Monitor replication lag and member state always.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — من الأساسي؟",
          en: "Start here: easy example first — who is primary?",
        },
        paragraphs: {
          ar: ["فحص حالة مجموعة نسخ قائمة بأمر واحد."],
          en: ["Inspect an existing replica set with one command."],
        },
        code: {
          language: "javascript",
          snippet:
            "rs.status().members.map(m => ({ name: m.name, state: m.stateStr }))",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) rs.status حالة مجموعة النسخ، members أعضاؤها، map يحول كل عضو لاسم وحالة نصية مثل PRIMARY أو SECONDARY.",
            en: "Line by line: (1) rs.status replica set status, members its members, map turns each into name and text state such as PRIMARY or SECONDARY.",
          },
          expectedOutput:
            "[ { name: 'mongo1:27017', state: 'PRIMARY' }, { name: 'mongo2:27017', state: 'SECONDARY' }, { name: 'mongo3:27017', state: 'SECONDARY' } ]",
        },
        table: {
          title: {
            ar: "قرار: قراءة وكتابة بأي قوة؟",
            en: "Decision: how strong read/write?",
          },
          headers: {
            ar: ["الحالة", "الإعداد", "لماذا"],
            en: ["Case", "Setting", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "دفع وطلب مال",
                "majority + journal وقراءة أساسي",
                "لا فقدان ولا اختفاء",
              ],
              cellsEn: [
                "Payment/money order",
                "majority+journal, primary read",
                "No loss or disappearance",
              ],
            },
            {
              cellsAr: [
                "تقرير تحليلي ثقيل",
                "ثانوي مفضل",
                "حمل بعيد عن أساسي وتأخر مقبول",
              ],
              cellsEn: [
                "Heavy analytics report",
                "Secondary preferred",
                "Offload primary, lag acceptable",
              ],
            },
            {
              cellsAr: [
                "سجل نشاط غير حرج",
                "كتابة افتراضية",
                "سرعة على تأكيد كامل",
              ],
              cellsEn: [
                "Non-critical activity log",
                "Default write",
                "Speed over full acknowledgement",
              ],
            },
            {
              cellsAr: [
                "قراءة ملتزمة أغلبية",
                "readConcern majority",
                "لا بيانات قد تتراجع",
              ],
              cellsEn: [
                "Majority-committed read",
                "readConcern majority",
                "No potentially rolled-back data",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حالة قبل تشخيص",
            en: "Tip: status before diagnosis",
          },
          body: {
            ar: "أي مشكلة نسخ تبدأ بأعضاء وحالات وتأخر، لا بتخمين شبكة.",
            en: "Any replication problem starts with members, states, lag, not network guessing.",
          },
        },
      },
      {
        title: {
          ar: "كتابة بأغلبية وقراءة متسقة",
          en: "Majority write and consistent read",
        },
        paragraphs: {
          ar: ["طلب مال يؤكد بأغلبية ويقرأ من أساسي."],
          en: ["Money order majority-acknowledged, read from primary."],
        },
        code: {
          language: "javascript",
          snippet:
            'db.orders.insertOne(\n  { _id: "order-30", customerId: "cust-1", total: 123, status: "paid" },\n  { writeConcern: { w: "majority", j: true } }\n)\ndb.orders.findOne({ _id: "order-30" })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) insertOne طلب. (2) مستند طلب مدفوع. (3) writeConcern أغلبية w majority وسجل قرص j true قبل نجاح. (4) إغلاق إدخال. (5) قراءة افتراضية من أساسي ترى الطلب فورًا.",
            en: "Line by line: (1) insertOne order. (2) Paid order document. (3) writeConcern majority and journal true before success. (4) Close insert. (5) Default primary read sees order immediately.",
          },
          expectedOutput:
            "{ _id: 'order-30', customerId: 'cust-1', total: 123, status: 'paid' }",
        },
        callout: {
          kind: "security",
          title: {
            ar: "سلامة: مال بلا majority مخاطرة",
            en: "Safety: money without majority risks loss",
          },
          body: {
            ar: "كتابة أكدها أساسي وحيد ثم سقط قبل نسخ قد تتراجع بعد انتخاب؛ majority يمنع.",
            en: "Write acknowledged by lone primary then crashing before replication may roll back after election; majority prevents.",
          },
        },
      },
      {
        title: {
          ar: "قراءة ثانوي وتأخر نسخ",
          en: "Secondary reads and replication lag",
        },
        paragraphs: {
          ar: ["تقارير ثقيلة على ثانوي مع قبول تأخر ثوانٍ معلن."],
          en: ["Heavy reports on secondary accepting declared seconds lag."],
        },
        code: {
          language: "javascript",
          snippet:
            'db.getMongo().setReadPref("secondaryPreferred")\ndb.orders.countDocuments()\ndb.getMongo().setReadPref("primary")\nrs.status().members.filter(m => m.stateStr === "SECONDARY").length',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تفضيل قراءة ثانوي مفضل للتقارير. (2) عدّ طلبات قد يتأخر عن أحدث كتابة. (3) عودة لأساسي لقراءات متسقة. (4) عدّ ثانويات من حالة المجموعة.",
            en: "Line by line: (1) Secondary-preferred read preference for reports. (2) Order count may lag latest write. (3) Back to primary for consistent reads. (4) Count secondaries from set status.",
          },
          expectedOutput: "2",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قراءة بعد كتابة من ثانوي",
            en: "Warning: read-after-write from secondary",
          },
          body: {
            ar: "مستخدم دفع ثم رأى طلبًا مفقودًا لأن ثانويًا متأخر؛ مسار الدفع يقرأ أساسيًا.",
            en: "User paid then saw missing order because secondary lagged; payment path reads primary.",
          },
        },
      },
      {
        title: {
          ar: "كتابة بأغلبية وقراءة متسقة: ثمن لا يضيع",
          en: "Majority write and consistent read: the price of not losing data",
        },
        paragraphs: {
          ar: [
            "مجموعة نسخ بأساسي يقبل كتابات وثانويين ينسخان؛ سقوط الأساسي ينتخب جديدًا تلقائيًا. اهتمام كتابة بأغلبية يعني لا تأكيد نجاح حتى تصل الكتابة لأغلب الأعضاء، فلا تضيع بانتخاب لاحق، بثمن زمن أطول قليلًا. كتابة بتأكيد أساسي فقط أسرع وقد تتراجع إن سقط قبل النسخ. اختر بحسب قيمة البيانات: طلب مدفوع أغلبية، وعدّاد مشاهدات تسامح فقد.",
            "وقراءة من ثانوي توزع حملًا لكنها قد تقرأ متأخرة ثوانٍ عن الأساسي؛ تقرير لحظي بعد كتابة يحتاج قراءة أساسي أو اهتمام قراءة أغلبية، وقائمة كتالوج تتسامح تأخرًا. في الكود إعدادات جلسة بكتابة وقراءة أغلبية لعملية طلب؛ لاحظ أن الاتساق القوي قرار لكل عملية لا إعداد عام واحد. وراقب تأخر النسخ باستمرار؛ ثانوي متأخر دقائق إشارة حمل أو شبكة قبل أن يصبح عطل انتخاب.",
          ],
          en: [
            "A replica set has a primary accepting writes and secondaries copying; primary failure elects a new one automatically. Majority write concern means no success confirmation until the write reaches most members, so it is not lost in a later election, at slightly longer time cost. Primary-only confirmed write is faster and may roll back if it falls before copying. Choose by data value: a paid order majority, a view counter tolerates loss.",
            "Reading from a secondary distributes load but may read seconds behind the primary; an instant report after writing needs primary read or majority read concern, while a catalog list tolerates lag. The code shows session settings with majority write and read for an order operation; notice strong consistency is a per-operation decision, not one global setting. Monitor replication lag continuously; a secondary minutes behind is a load or network signal before it becomes an election outage.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// mongosh: majority write for a paid order\ndb.orders.insertOne(\n  { orderKey: \"ord-1002\", total: 140, status: \"paid\" },\n  { writeConcern: { w: \"majority\", j: true, wtimeout: 5000 } })\nprint(\"order confirmed on a majority: survives primary failover\")\nprint(rs.status().members.map(m => m.name + \" \" + m.stateStr))",
          explanation: {
            ar: "كتابة بأغلبية مع مجلة ومهلة تؤكد طلبًا مدفوعًا لا يضيع بسقوط الأساسي، وحالة المجموعة تظهر الأعضاء وأدوارهم.",
            en: "Majority write with journal and timeout confirms a paid order that does not vanish with primary failure, and set status shows members and roles.",
          },
          expectedOutput: "order confirmed on a majority: survives primary failover\n[ 'mongo1:27017 PRIMARY', 'mongo2:27017 SECONDARY', 'mongo3:27017 SECONDARY' ]",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عضو وحيد إنتاجًا",
          en: "Mistake: single member in production",
        },
        body: {
          ar: "سقوطه توقف وفقدان محتمل؛ ثلاثة أعضاء بمناطق مختلفة.",
          en: "Its loss is downtime and possible loss; three members across zones.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثانوي لكل قراءة",
          en: "Mistake: secondary for every read",
        },
        body: {
          ar: "تأخر نسخ يخفي كتابات حديثة عن مسارات حرجة.",
          en: "Replication lag hides recent writes from critical paths.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل تأخر النسخ",
          en: "Mistake: ignoring replication lag",
        },
        body: {
          ar: "ثانوي متأخر كثيرًا لا يصلح تجاوزًا ولا قراءة؛ راقب ونبّه.",
          en: "Very lagged secondary suits neither failover nor reads; monitor/alert.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فحص مجموعة",
          en: "Exercise: inspect set",
        },
        prompt: {
          ar: "اعرض أعضاء وحالات وتأخر ثانويات مجموعة نسخك.",
          en: "Show members, states, secondary lag of your replica set.",
        },
        requirements: {
          ar: ["rs.status وmap."],
          en: ["rs.status and map."],
        },
        hint: {
          ar: "stateStr وoptimeDate.",
          en: "stateStr and optimeDate.",
        },
        solution: {
          language: "javascript",
          code: "rs.status().members.map(m => ({ name: m.name, state: m.stateStr, health: m.health }))",
          explanation: {
            ar: "اسم وحالة وصحة كل عضو في نظرة واحدة.",
            en: "Name, state, health per member at a glance.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كتابة قوية",
          en: "Exercise: strong write",
        },
        prompt: {
          ar: "أدخل دفعة تجريبية بـmajority وjournal واقرأها من أساسي.",
          en: "Insert trial payment with majority and journal, read from primary.",
        },
        requirements: {
          ar: ["writeConcern صريح."],
          en: ["Explicit writeConcern."],
        },
        hint: {
          ar: "w majority وj true.",
          en: "w majority, j true.",
        },
        solution: {
          language: "javascript",
          code: 'db.payments.insertOne(\n  { _id: "pay-1", orderId: "order-30", amount: 123, status: "captured" },\n  { writeConcern: { w: "majority", j: true } }\n)\ndb.payments.findOne({ _id: "pay-1" })',
          explanation: {
            ar: "دفعة مؤكدة أغلبية وسجلًا ومقروءة متسقة.",
            en: "Payment majority/journal acknowledged, consistently read.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أساسي يكتب وثانويات تنسخ oplog.",
      "انتخاب تلقائي عند سقوط أساسي.",
      "majority وjournal لمال وطلبات.",
      "ثانوي تقارير بتأخر مقبول لا دفع.",
      "ثلاثة أعضاء إنتاجًا ومراقبة تأخر.",
    ],
    takeawaysEn: [
      "Primary writes, secondaries replicate oplog.",
      "Automatic election on primary loss.",
      "Majority and journal for money/orders.",
      "Secondary for reports with accepted lag, not payment.",
      "Three production members, monitor lag.",
    ],
    glossary: [
      {
        term: "Replica set",
        definition: {
          ar: "مجموعة نسخ بأساسي وثانويات.",
          en: "Copies with primary/secondaries.",
        },
      },
      {
        term: "Primary",
        definition: {
          ar: "أساسي يقبل كتابات.",
          en: "Primary accepting writes.",
        },
      },
      {
        term: "Oplog",
        definition: {
          ar: "سجل عمليات ينسخه ثانوي.",
          en: "Operation log secondaries replicate.",
        },
      },
      {
        term: "writeConcern",
        definition: {
          ar: "تأكيد كتابة مطلوب للنجاح.",
          en: "Write acknowledgement required.",
        },
      },
      {
        term: "Replication lag",
        definition: {
          ar: "تأخر ثانوي عن أساسي.",
          en: "Secondary behind primary.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// Sanad Academy — MongoDB demo: replica set status\nrs.status().members.map(m => ({ name: m.name, state: m.stateStr }))",
    quiz: [
      {
        questionAr: "سقط الأساسي في مجموعة 3 أعضاء. المتوقع؟",
        questionEn: "Primary falls in 3-member set. Expected?",
        optionsAr: [
          "توقف دائم",
          "كل ثانوي يكتب مستقلًا",
          "انتخاب ثانوي محدث أساسيًا جديدًا",
          "حذف بيانات",
        ],
        optionsEn: [
          "Permanent stop",
          "Every secondary writes independently",
          "Election promotes up-to-date secondary",
          "Data deleted",
        ],
        answer: 2,
        explanationAr: "انتخاب تلقائي يحقق توافرًا عاليًا.",
        explanationEn: "Automatic election provides high availability.",
      },
      {
        questionAr: "دفعة مال لا تضيع بانتخاب. writeConcern؟",
        questionEn: "Money payment must not vanish in election. writeConcern?",
        optionsAr: [
          "w: 0 بلا تأكيد",
          "قراءة ثانوي",
          "بلا سجل",
          "majority مع journal",
        ],
        optionsEn: [
          "w: 0 no acknowledgement",
          "Secondary read",
          "No journal",
          "Majority with journal",
        ],
        answer: 3,
        explanationAr: "أغلبية وسجل قرص تأكيد قوي.",
        explanationEn: "Majority and journal strong acknowledgement.",
      },
      {
        questionAr: "مستخدم دفع وطلب اختفى بقراءة ثانوي. السبب؟",
        questionEn: "User paid, order missing on secondary read. Cause?",
        optionsAr: ["تأخر نسخ ثانوي", "فهرس فريد", "تحقق مخطط", "تجميع"],
        optionsEn: [
          "Secondary replication lag",
          "Unique index",
          "Schema validation",
          "Aggregation",
        ],
        answer: 0,
        explanationAr: "ثانوي لم يطبق كتابة بعد؛ ادفع واقرأ أساسيًا.",
        explanationEn:
          "Secondary not yet applied write; payment reads primary.",
      },
      {
        questionAr: "عضو وحيد replica set إنتاجًا؟",
        questionEn: "Single-member replica set in production?",
        optionsAr: [
          "أعلى توافر",
          "لا توافر حقيقي؛ تطوير فقط",
          "يغني عن نسخ احتياطي",
          "ثلاث مناطق تلقائيًا",
        ],
        optionsEn: [
          "Highest availability",
          "No real availability; development only",
          "Replaces backup",
          "Three zones automatically",
        ],
        answer: 1,
        explanationAr: "سقوط العضو توقف كامل.",
        explanationEn: "Member loss is full downtime.",
      },
    ],
  },
  {
    slug: "sharding-shard-key-scaling",
    titleAr: "التجزئة (Sharding) ومفتاح التجزئة والتوسع الأفقي",
    titleEn: "Sharding, shard keys, and horizontal scaling",
    summaryAr:
      "توزع مجموعة ضخمة على عناقيد متعددة بمفتاح تجزئة جيد، وتتجنب نقطة ساخنة وانتشار استعلام.",
    summaryEn:
      "Distribute a huge collection across clusters with a good shard key, avoiding hot spots and scatter queries.",
    duration: "95 دقيقة",
    source: "https://www.mongodb.com/docs/manual/sharding/",
    prerequisitesAr: ["مجموعات نسخ وتوافر."],
    prerequisitesEn: ["Replica sets and availability."],
    objectivesAr: [
      "شرح shard وmongos وconfig servers.",
      "اختيار مفتاح تجزئة بتوزيع واستعلام.",
      "نقطة ساخنة بمفتاح متزايد أو قليل قيم.",
      "استعلام موجه وانتشاري scatter-gather.",
      "مناطق zones وموازنة chunks.",
    ],
    objectivesEn: [
      "Explain shard, mongos, config servers.",
      "Choose shard key by distribution and queries.",
      "Hot spot from monotonic/low-cardinality key.",
      "Targeted versus scatter-gather queries.",
      "Zones and chunk balancing.",
    ],
    explanationAr: [
      "التجزئة (Sharding) توزيع مستندات مجموعة على عناقيد نسخ عدة تسمى shards، كل منها يحمل جزءًا. mongos موجه استعلامات يعرف مكان البيانات، وconfig servers تحفظ خريطة التوزيع. التوسع أفقي بزيادة أجهزة لا جهاز عملاق واحد.",
      "مفتاح التجزئة (Shard Key) حقل أو حقول تقرر مكان مستند. جيد يعني توزيع كتابات متساوٍ وقيم كثيرة متنوعة واستعلامات رئيسة تحمله فتتوجه لجزء واحد. سيئ يعني نقطة ساخنة Hot Spot تتلقى كل كتابة.",
      "مفتاح متزايد كتاريخ إنشاء وحده يرسل كتابات جديدة لجزء أخير واحد. ومفتاح قليل قيم كدولة بثلاث قيم لا يوزع. مركب مثل customerId ثم createdAt يوازن ويخدم استعلام عميلة مرتبًا.",
      "استعلام بلا مفتاح تجزئة ينتشر Scatter-Gather لكل الأجزاء ويجمع نتائج؛ صحيح لكنه أبطأ. التجزئة قرار متأخر عند نمو حقيقي، وتصميم مفتاحها شبه دائم فاختبره بحمل واقعي.",
    ],
    explanationEn: [
      "Sharding distributes collection documents across several replica-set clusters called shards, each holding part. mongos routes queries knowing data location, config servers store distribution map. Horizontal scale adds machines, not one giant machine.",
      "Shard key fields decide document placement. Good means even write distribution, many distinct values, main queries carrying it to target one shard. Bad means hot spot receiving every write.",
      "Monotonic key like creation date alone sends new writes to one last shard. Low-cardinality country with three values cannot distribute. Compound customerId then createdAt balances and serves sorted customer queries.",
      "Query without shard key scatter-gathers all shards merging results; correct but slower. Sharding is a late decision at real growth, key design near-permanent, test with realistic load.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — حالة تجزئة",
          en: "Start here: easy example first — sharding status",
        },
        paragraphs: {
          ar: ["اعرض أجزاء عنقود مجزأ وحالة مجموعاته."],
          en: ["Show shards and collection status of a sharded cluster."],
        },
        code: {
          language: "javascript",
          snippet: "sh.status().shards.map(s => s._id)",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) sh.status حالة تجزئة عبر mongos، shards قائمة أجزاء، map يعرض معرف كل جزء.",
            en: "Line by line: (1) sh.status sharding status via mongos, shards list, map shows each shard id.",
          },
          expectedOutput: "[ 'shard-a', 'shard-b', 'shard-c' ]",
        },
        table: {
          title: {
            ar: "قرار: مفتاح تجزئة طلبات؟",
            en: "Decision: orders shard key?",
          },
          headers: {
            ar: ["المفتاح", "التوزيع", "الاستعلام"],
            en: ["Key", "Distribution", "Query"],
          },
          rows: [
            {
              cellsAr: ["createdAt وحده", "نقطة ساخنة أخيرة", "نطاق زمني جيد"],
              cellsEn: [
                "createdAt alone",
                "Last-shard hot spot",
                "Good time range",
              ],
            },
            {
              cellsAr: ["status وحده", "قيم قليلة لا توزع", "حالة فقط"],
              cellsEn: [
                "status alone",
                "Few values, no distribution",
                "Status only",
              ],
            },
            {
              cellsAr: [
                "customerId,createdAt",
                "متوازن بعميلات كثر",
                "عميلة مرتبة موجه",
              ],
              cellsEn: [
                "customerId,createdAt",
                "Balanced with many customers",
                "Targeted sorted customer",
              ],
            },
            {
              cellsAr: [
                "_id مجزأ hashed",
                "توزيع ممتاز",
                "نطاق ضعيف وهوية موجهة",
              ],
              cellsEn: [
                "Hashed _id",
                "Excellent distribution",
                "Weak range, targeted identity",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تجزئة عند حاجة مثبتة",
            en: "Tip: shard on proven need",
          },
          body: {
            ar: "فهارس ونمذجة ونسخ أولًا؛ تجزئة مبكرة تعقيد بلا عائد.",
            en: "Indexes, modeling, replica sets first; early sharding is complexity without return.",
          },
        },
      },
      {
        title: {
          ar: "تجزئة طلبات بمفتاح مركب",
          en: "Sharding orders by compound key",
        },
        paragraphs: {
          ar: ["تفعيل تجزئة قاعدة ثم مجموعة طلبات بعميلة وتاريخ."],
          en: ["Enable sharding on database then orders by customer and date."],
        },
        code: {
          language: "javascript",
          snippet:
            'sh.enableSharding("sanad_store")\ndb.orders.createIndex({ customerId: 1, createdAt: 1 })\nsh.shardCollection("sanad_store.orders", { customerId: 1, createdAt: 1 })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) enableSharding يجهز قاعدة sanad_store للتجزئة. (2) فهرس مركب عميلة وتاريخ يبدأ به مفتاح تجزئة. (3) shardCollection يجزئ orders بمفتاح عميلة ثم تاريخ لتوزيع واستعلام عميلة مرتب.",
            en: "Line by line: (1) enableSharding prepares sanad_store database. (2) Compound customer/date index starting shard key. (3) shardCollection shards orders by customer then date for distribution and sorted customer queries.",
          },
          expectedOutput: "{ collectionsharded: 'sanad_store.orders', ok: 1 }",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مفتاح شبه دائم",
            en: "Warning: near-permanent key",
          },
          body: {
            ar: "تغيير مفتاح تجزئة لاحقًا عملية ثقيلة؛ اختر ببيانات واستعلامات حقيقية.",
            en: "Changing shard key later is heavy; choose with real data and queries.",
          },
        },
      },
      {
        title: {
          ar: "استعلام موجه وانتشاري",
          en: "Targeted and scatter queries",
        },
        paragraphs: {
          ar: ["استعلام عميلة يتوجه، واستعلام حالة وحده ينتشر."],
          en: ["Customer query targets, status-only query scatters."],
        },
        code: {
          language: "javascript",
          snippet:
            'db.orders.find({ customerId: "cust-1" }).sort({ createdAt: -1 }).limit(10)\ndb.orders.countDocuments({ status: "paid" })',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) طلبات عميلة محددة أحدث عشر؛ مفتاح تجزئة حاضر فيتوجه mongos لأجزاء عميلتها. (2) عدّ مدفوع بلا مفتاح ينتشر لكل جزء ويجمع أعدادًا.",
            en: "Line by line: (1) Given customer latest ten orders; shard key present, mongos targets her shards. (2) Paid count without key scatters to every shard merging counts.",
          },
          expectedOutput: "1",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: hashed مفتاح بديل",
            en: "Note: hashed key alternative",
          },
          body: {
            ar: "تجزئة مجزأة hashed توزع كتابات متزايدة لكنها تضعف استعلام نطاق؛ موازنة واعية.",
            en: "Hashed sharding distributes monotonic writes but weakens range queries; conscious trade-off.",
          },
        },
      },
      {
        title: {
          ar: "مفتاح تجزئة خاطئ يصنع نقطة ساخنة",
          en: "A wrong shard key creates a hot spot",
        },
        paragraphs: {
          ar: [
            "تجزئة توزع مستندات على خوادم بمفتاح تجزئة؛ مفتاح متزايد دائمًا كطابع زمني يرسل كل كتابة جديدة لشريحة أخيرة واحدة فتختنق بينما الباقي خامل، نقطة ساخنة كلاسيكية. مفتاح جيد عالي التمييز ومتوافق مع استعلاماتك: مركب كعميل ثم تاريخ يوزع ويوجه استعلام عميل لشريحة واحدة. في الكود مقارنة توزيع مفتاحين على شرائح؛ أرقام بسيطة تظهر اختلالًا قبل أن يظهر في إنتاج.",
            "واستعلام بلا مفتاح تجزئة ينتشر لكل الشرائح ويدمج نتائج، أغلى كلما زادت الشرائح. صمم مفتاحًا لاستعلاماتك الغالبة واقبل انتشار النادرة. وتجزئة قرار صعب التراجع وتشغيله أعقد: موجّهات وخادم تهيئة وموازنة قطع. لا تجزئ لأن الحجم قد يكبر يومًا؛ جزئ عندما قياس يثبت أن نسخة واحدة بعتاد أكبر لم تعد تكفي كتابة أو تخزينًا، فتعقيد سابق لأوانه كلفة يومية.",
          ],
          en: [
            "Sharding distributes documents across servers by a shard key; an always-increasing key like a timestamp sends every new write to one last shard, choking it while the rest idle — a classic hot spot. A good key is highly distinct and aligned with your queries: composite like customer then date distributes and directs a customer query to one shard. The code compares two keys' distribution across shards; simple numbers show imbalance before it appears in production.",
            "A query without the shard key scatters to all shards and merges results, costlier as shards grow. Design a key for your dominant queries and accept scatter for rare ones. Sharding is a hard-to-reverse decision with more complex operations: routers, config servers, chunk balancing. Do not shard because size may grow someday; shard when measurement proves one replica set on bigger hardware no longer suffices for writes or storage, because premature complexity is a daily cost.",
          ],
        },
        code: {
          language: "python",
          snippet: "# simulate write distribution across 4 shards\nimport hashlib\ndef shard_of(key):\n    return int(hashlib.md5(str(key).encode()).hexdigest(), 16) % 4\n\ntimestamps = list(range(1000, 1100))          # ever-increasing key\ncustomers = [f\"cust-{i % 37}\" for i in range(100)]  # varied key\nfor name, keys in [(\"timestamp range\", None), (\"customer hash\", customers)]:\n    if keys is None:\n        print(name, \"-> all new writes to last shard (hot spot)\")\n    else:\n        dist = [sum(1 for k in keys if shard_of(k) == s) for s in range(4)]\n        print(name, \"->\", dist)",
          explanation: {
            ar: "مفتاح زمني متزايد يخنق شريحة أخيرة، ومفتاح عميل متنوع يوزع الكتابات على الشرائح الأربع بتوازن معقول.",
            en: "An increasing time key chokes the last shard, while a varied customer key distributes writes across four shards with reasonable balance.",
          },
          expectedOutput: "timestamp range -> all new writes to last shard (hot spot)\ncustomer hash -> [22, 25, 16, 37]",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجزئة مبكرة صغيرة",
          en: "Mistake: early small sharding",
        },
        body: {
          ar: "تعقيد تشغيل بلا نمو يبرره؛ نسخ وفهارس أولًا.",
          en: "Operations complexity without growth; replica/index first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح متزايد وحده",
          en: "Mistake: monotonic key alone",
        },
        body: {
          ar: "كل كتابة جديدة لنقطة ساخنة واحدة.",
          en: "Every new write to one hot spot.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استعلامات رئيسة بلا مفتاح",
          en: "Mistake: main queries without key",
        },
        body: {
          ar: "انتشار دائم لكل جزء يهدر تجزئة.",
          en: "Constant scatter to every shard wastes sharding.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر مفتاح قياسات",
          en: "Exercise: choose sensor key",
        },
        prompt: {
          ar: "قياسات حساسات كثيرة واستعلام حساس بزمن؛ اقترح مفتاحًا وبرر توزيعًا.",
          en: "Many sensor measurements, query sensor by time; propose key, justify distribution.",
        },
        requirements: {
          ar: ["حساس ثم وقت."],
          en: ["Sensor then time."],
        },
        hint: {
          ar: "قيم حساسات كثيرة توزع.",
          en: "Many sensor values distribute.",
        },
        solution: {
          language: "javascript",
          code: 'sh.shardCollection("sanad_store.sensor_buckets", { sensorId: 1, hour: 1 })',
          explanation: {
            ar: "حساس يوزع وساعة ترتب داخل حساس.",
            en: "Sensor distributes, hour sorts within sensor.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: موجه أم منتشر؟",
          en: "Exercise: targeted or scatter?",
        },
        prompt: {
          ar: "صنف استعلام عميلة وتاريخ واستعلام مبلغ وحده على مفتاح عميلة وتاريخ.",
          en: "Classify customer/date query and amount-only query on customer/date key.",
        },
        requirements: {
          ar: ["حضور مفتاح يحدد."],
          en: ["Key presence decides."],
        },
        hint: {
          ar: "أول مفتاح أهم للتوجه.",
          en: "First key field matters for targeting.",
        },
        solution: {
          language: "javascript",
          code: 'db.orders.find({ customerId: "cust-1", createdAt: { $gte: new Date("2026-12-01T00:00:00Z") } })\ndb.orders.find({ total: { $gt: 100 } })',
          explanation: {
            ar: "الأول موجه بعميلة والثاني منتشر بلا مفتاح.",
            en: "First targeted by customer, second scatter without key.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Shard جزء وmongos موجه وconfig خريطة.",
      "مفتاح جيد توزيع واستعلام معًا.",
      "متزايد وحده نقطة ساخنة.",
      "بلا مفتاح استعلام منتشر.",
      "تجزئة متأخرة ومفتاح شبه دائم.",
    ],
    takeawaysEn: [
      "Shard part, mongos router, config map.",
      "Good key distribution plus queries.",
      "Monotonic alone hot spot.",
      "Without key, scatter query.",
      "Late sharding, near-permanent key.",
    ],
    glossary: [
      {
        term: "Shard",
        definition: {
          ar: "عنقود نسخ يحمل جزء بيانات.",
          en: "Replica set holding data part.",
        },
      },
      {
        term: "mongos",
        definition: {
          ar: "موجه استعلامات تجزئة.",
          en: "Sharding query router.",
        },
      },
      {
        term: "Shard key",
        definition: {
          ar: "مفتاح يقرر مكان مستند.",
          en: "Key deciding document placement.",
        },
      },
      {
        term: "Hot spot",
        definition: {
          ar: "جزء يتلقى حملًا غير متوازن.",
          en: "Shard receiving unbalanced load.",
        },
      },
      {
        term: "Scatter-gather",
        definition: {
          ar: "استعلام منتشر لكل جزء وجمع.",
          en: "Query all shards and merge.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// Sanad Academy — MongoDB demo: shard status\nsh.status().shards.map(s => s._id)",
    quiz: [
      {
        questionAr: "مفتاح createdAt وحده لطلبات متدفقة. الخطر؟",
        questionEn: "createdAt alone key for streaming orders. Risk?",
        optionsAr: [
          "توزيع مثالي دائمًا",
          "حذف طلبات",
          "لا استعلام زمني",
          "نقطة ساخنة بآخر جزء",
        ],
        optionsEn: [
          "Always perfect distribution",
          "Orders deleted",
          "No time query",
          "Hot spot on last shard",
        ],
        answer: 3,
        explanationAr: "كتابات جديدة كلها بنطاق أخير.",
        explanationEn: "New writes all in last range.",
      },
      {
        questionAr: "استعلام عميلة على مفتاح customerId,createdAt. نوعه؟",
        questionEn: "Customer query on customerId,createdAt key. Type?",
        optionsAr: [
          "موجه لأجزاء عميلتها",
          "منتشر حتمًا",
          "بلا mongos",
          "حذف جزئي",
        ],
        optionsEn: [
          "Targeted to her shards",
          "Necessarily scatter",
          "No mongos",
          "Partial delete",
        ],
        answer: 0,
        explanationAr: "حضور مفتاح يوجه الاستعلام.",
        explanationEn: "Key presence targets query.",
      },
      {
        questionAr: "دور mongos؟",
        questionEn: "Role of mongos?",
        optionsAr: [
          "حفظ كل بيانات وحده",
          "توجيه استعلامات لأجزاء صحيحة",
          "نسخ احتياطي",
          "تحقق مخطط فقط",
        ],
        optionsEn: [
          "Store all data alone",
          "Route queries to correct shards",
          "Backup",
          "Schema validation only",
        ],
        answer: 1,
        explanationAr: "mongos موجه يعرف خريطة توزيع.",
        explanationEn: "mongos router knows distribution map.",
      },
      {
        questionAr: "متى نجزئ؟",
        questionEn: "When shard?",
        optionsAr: [
          "أول يوم دائمًا",
          "قبل أول مستند",
          "نمو مثبت تجاوز نسخًا وفهارس",
          "بدل نسخ احتياطي",
        ],
        optionsEn: [
          "Always day one",
          "Before first document",
          "Proven growth beyond replica/indexes",
          "Instead of backup",
        ],
        answer: 2,
        explanationAr: "تجزئة تعقيد يقابل نموًا حقيقيًا.",
        explanationEn: "Sharding complexity for real growth.",
      },
    ],
  },
  {
    slug: "security-auth-rbac-tls",
    titleAr: "الأمن (Security): مصادقة وأدوار RBAC وTLS وشبكة",
    titleEn: "Security: authentication, RBAC roles, TLS, and network",
    summaryAr:
      "تغلق الخادم بمصادقة وأقل صلاحية وتشفير نقل وقائمة شبكة، وتدقق محاولات دخول.",
    summaryEn:
      "Lock the server with authentication, least privilege, transport encryption, network allowlist, and login auditing.",
    duration: "95 دقيقة",
    source: "https://www.mongodb.com/docs/manual/security/",
    prerequisitesAr: ["تجزئة ونسخ وتشغيل."],
    prerequisitesEn: ["Sharding, replication, operations."],
    objectivesAr: [
      "مصادقة SCRAM ومستخدم تطبيق محدود.",
      "أدوار RBAC جاهزة ومخصصة بأقل صلاحية.",
      "TLS وشهادات وربط شبكة وقائمة سماح.",
      "أسرار وتبديل كلمات مرور وتدقيق.",
      "تشفير سكون وحقول حساسة CSFLE فكرة.",
    ],
    objectivesEn: [
      "SCRAM authentication and limited app user.",
      "Built-in/custom RBAC least privilege.",
      "TLS, certificates, network binding/allowlist.",
      "Secrets, password rotation, auditing.",
      "Encryption at rest and CSFLE concept.",
    ],
    explanationAr: [
      "المصادقة Authentication إثبات هوية، والتفويض Authorization ما يسمح له. MongoDB يستخدم SCRAM لكلمات مرور بلا إرسالها صريحة، وأدوار RBAC تجمع صلاحيات: read قراءة وreadWrite قراءة وكتابة على قاعدة محددة.",
      "أقل صلاحية Least Privilege: تطبيق متجر يكتب sanad_store فقط، وتقارير تقرأ فقط، وإدارة منفصلة نادرة. مستخدم root للتطبيق اليومي كارثة عند تسريب أو حقن.",
      "TLS يشفر نقلًا بين تطبيق وخادم ويتحقق شهادة، وربط شبكة وقائمة سماح IP يقللان سطح هجوم. خادم مفتوح بلا مصادقة على إنترنت حادث معروف متكرر.",
      "أسرار في مدير أسرار وتبديل دوري وتدقيق دخول وتغييرات. تشفير سكون يحمي أقراصًا، وتشفير حقول جانب عميل CSFLE يحمي قيمًا حساسة حتى من مشغل قاعدة عند حاجة قصوى.",
    ],
    explanationEn: [
      "Authentication proves identity, authorization what is allowed. MongoDB uses SCRAM for passwords without sending them plainly, RBAC roles bundle permissions: read, and readWrite on a specific database.",
      "Least privilege: store app writes sanad_store only, reports read only, administration separate and rare. Root user for daily app is disaster on leak or injection.",
      "TLS encrypts app-server transport and verifies certificates; network binding and IP allowlist reduce attack surface. Open unauthenticated internet server is a repeated known incident.",
      "Secrets in secret manager, periodic rotation, audit logins/changes. Encryption at rest protects disks; client-side field-level encryption CSFLE protects sensitive values even from database operators when extreme need arises.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — مستخدم تطبيق محدود",
          en: "Start here: easy example first — limited app user",
        },
        paragraphs: {
          ar: ["أنشئ مستخدم تطبيق يقرأ ويكتب قاعدة متجر فقط."],
          en: ["Create app user reading/writing store database only."],
        },
        code: {
          language: "javascript",
          snippet:
            'db.getSiblingDB("admin").createUser({\n  user: "store_app",\n  pwd: passwordPrompt(),\n  roles: [{ role: "readWrite", db: "sanad_store" }]\n})',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) createUser في قاعدة admin لإدارة مستخدمين. (2) اسم store_app. (3) passwordPrompt يسأل كلمة مرور تفاعليًا فلا تكتب في سجل أو شيفرة. (4) دور readWrite على sanad_store فقط. (5) إغلاق مستخدم وأمر.",
            en: "Line by line: (1) createUser in admin database for user management. (2) Name store_app. (3) passwordPrompt asks interactively, not written in history/code. (4) readWrite role on sanad_store only. (5) Close user/command.",
          },
          expectedOutput: "{ ok: 1 }",
        },
        table: {
          title: {
            ar: "قرار: أي دور؟",
            en: "Decision: which role?",
          },
          headers: {
            ar: ["الهوية", "الدور", "النطاق"],
            en: ["Identity", "Role", "Scope"],
          },
          rows: [
            {
              cellsAr: ["تطبيق متجر", "readWrite", "sanad_store فقط"],
              cellsEn: ["Store app", "readWrite", "sanad_store only"],
            },
            {
              cellsAr: ["تقارير", "read", "sanad_store فقط"],
              cellsEn: ["Reports", "read", "sanad_store only"],
            },
            {
              cellsAr: ["مشغل نسخ", "backup مخصص", "نسخ بلا كتابة تطبيق"],
              cellsEn: [
                "Backup operator",
                "Dedicated backup",
                "Backup without app writes",
              ],
            },
            {
              cellsAr: ["مدير طارئ", "root مؤقت مدقق", "نادر ومراقب وينتهي"],
              cellsEn: [
                "Emergency admin",
                "Temporary audited root",
                "Rare, monitored, expires",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا root للتطبيق",
            en: "Security: no root for app",
          },
          body: {
            ar: "تسريب مستخدم محدود ضرره محصور؛ root يسلم كل قواعد وإدارة.",
            en: "Limited user leak damage is bounded; root hands over all databases/admin.",
          },
        },
      },
      {
        title: {
          ar: "دور تقارير قراءة فقط",
          en: "Read-only reporting role",
        },
        paragraphs: {
          ar: ["مستخدم تقارير يقرأ متجرًا ولا يكتب، واختبار رفض كتابة."],
          en: [
            "Reporting user reads store, cannot write; test write rejection.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.getSiblingDB("admin").createUser({\n  user: "store_report",\n  pwd: passwordPrompt(),\n  roles: [{ role: "read", db: "sanad_store" }]\n})\ndb.getSiblingDB("admin").getUser("store_report").roles',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) إنشاء مستخدم تقارير في admin. (2) اسم store_report. (3) كلمة مرور تفاعلية. (4) دور read على متجر فقط. (5) إغلاق. (6) عرض أدوار مستخدم للتحقق من أقل صلاحية.",
            en: "Line by line: (1) Create reporting user in admin. (2) Name store_report. (3) Interactive password. (4) read role on store only. (5) Close. (6) Show user roles verifying least privilege.",
          },
          expectedOutput: "[ { role: 'read', db: 'sanad_store' } ]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اختبر الرفض",
            en: "Note: test rejection",
          },
          body: {
            ar: "اتصل كمستخدم تقارير وحاول كتابة؛ الرفض دليل صلاحية لا افتراض.",
            en: "Connect as reporting user and try writing; rejection proves permission, not assumption.",
          },
        },
      },
      {
        title: {
          ar: "شبكة وTLS وأسرار",
          en: "Network, TLS, and secrets",
        },
        paragraphs: {
          ar: ["قائمة سماح وتشفير نقل وسلسلة اتصال بسر بيئة."],
          en: ["Allowlist, transport encryption, URI secret from environment."],
        },
        code: {
          language: "bash",
          snippet:
            "mongosh \"mongodb+srv://store_app@cluster.example.net/sanad_store?tls=true\" --quiet --eval 'db.runCommand({ ping: 1 })'",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) mongosh بسلسلة mongodb+srv واسم مستخدم بلا كلمة مرور مكتوبة، مضيف مثال وقاعدة متجر وtls=true تشفير نقل، ping فحص اتصال آمن؛ كلمة مرور تسأل أو تأتي من بيئة بحسب أداة.",
            en: "Line by line: (1) mongosh with mongodb+srv URI and username, no written password, example host, store database, tls=true transport encryption, ping checks secure connection; password prompted or from environment by tool.",
          },
          expectedOutput: "{ ok: 1 }",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مثال مضيف لا سر حقيقي",
            en: "Warning: example host, no real secret",
          },
          body: {
            ar: "لا تلصق سلسلة إنتاج بكلمة مرور في محادثة أو تذكرة أو لقطة شاشة.",
            en: "Never paste production URI with password in chat, ticket, or screenshot.",
          },
        },
      },
      {
        title: {
          ar: "مستخدم تطبيق بأقل امتياز وشبكة مغلقة",
          en: "Application user with least privilege and a closed network",
        },
        paragraphs: {
          ar: [
            "قاعدة بيانات مكشوفة للإنترنت بلا مصادقة كارثة متكررة تاريخيًا. طبقات: شبكة خاصة لا يصلها إلا خوادم تطبيق، ومصادقة بمستخدم لكل تطبيق لا حساب إداري مشترك، وأدوار أقل امتياز: تطبيق متجر يقرأ ويكتب مجموعاته فقط، وتقارير قراءة فقط، وإداري بشري بحساب منفصل ومراجعة. في الكود إنشاء مستخدم تطبيق محدود؛ سرقة بيانات تطبيقه لا تمنح حذف قواعد أخرى ولا إدارة مستخدمين.",
            "وTLS يشفر طريق تطبيق لقاعدة فلا تُقرأ بيانات وأسرار في الشبكة، مع تحقق شهادة لا قبول أعمى. وأسرار في خزنة أو بيئة محمية تدوّر دوريًا، وسجل تدقيق لدخول وتغييرات صلاحيات. ونسخ احتياطي مشفر بوصول مقيد؛ نسخة مسروقة قاعدة كاملة. أمن قاعدة بيانات ليس إعدادًا واحدًا بل شبكة وهوية وصلاحية وتشفير وسجل، وفشل طبقة يمسكه غيرها.",
          ],
          en: [
            "A database exposed to the internet without authentication is a historically repeated disaster. Layers: a private network reached only by application servers, authentication with a user per application not a shared admin account, and least-privilege roles: a store application reads and writes only its collections, reports read-only, and a human admin with separate reviewed account. The code creates a limited application user; stealing its credentials grants neither deleting other databases nor managing users.",
            "TLS encrypts the application-to-database path so data and secrets are not read on the network, with certificate verification, not blind acceptance. Secrets in a vault or protected environment rotated periodically, and audit logging for logins and permission changes. Encrypted backups with restricted access; a stolen backup is a whole database. Database security is not one setting but network, identity, permission, encryption, and log, with one layer's failure caught by another.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// mongosh (as admin)\ndb.getSiblingDB(\"store\").createUser({\n  user: \"store_app\",\n  pwd: passwordPrompt(),\n  roles: [ { role: \"readWrite\", db: \"store\" } ]\n})\nprint(\"store_app: readWrite on store only, no admin, no other databases\")",
          explanation: {
            ar: "مستخدم تطبيق بدور قراءة وكتابة على قاعدة متجره فقط يجسد أقل امتياز؛ سرقته لا تفتح إدارة ولا قواعد أخرى.",
            en: "An application user with readWrite role on its store database only embodies least privilege; stealing it opens neither administration nor other databases.",
          },
          expectedOutput: "store_app: readWrite on store only, no admin, no other databases",
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: خادم إنترنت بلا مصادقة",
          en: "Mistake: internet server without authentication",
        },
        body: {
          ar: "مسح آلي وسرقة أو فدية؛ مصادقة وقائمة سماح وTLS قبل نشر.",
          en: "Automated scan, theft/ransom; auth, allowlist, TLS before exposure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: root في سلسلة تطبيق",
          en: "Mistake: root in app URI",
        },
        body: {
          ar: "أي تسريب أو حقن يصبح سيطرة كاملة؛ مستخدم محدود.",
          en: "Any leak/injection becomes full control; limited user.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كلمة مرور لا تبدل أبدًا",
          en: "Mistake: password never rotated",
        },
        body: {
          ar: "تسريب قديم يعيش سنوات؛ تبديل مجدول وإلغاء فوري عند شك.",
          en: "Old leak lives years; scheduled rotation, immediate revoke on suspicion.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مستخدم قراءة",
          en: "Exercise: read user",
        },
        prompt: {
          ar: "أنشئ مستخدم تحليلات read على sanad_store وتحقق أدوارًا.",
          en: "Create analytics read user on sanad_store, verify roles.",
        },
        requirements: {
          ar: ["passwordPrompt.", "عرض roles."],
          en: ["passwordPrompt.", "Show roles."],
        },
        hint: {
          ar: "انسخ دور تقارير وبدّل اسمًا.",
          en: "Copy reporting role, change name.",
        },
        solution: {
          language: "javascript",
          code: 'db.getSiblingDB("admin").createUser({\n  user: "store_analytics",\n  pwd: passwordPrompt(),\n  roles: [{ role: "read", db: "sanad_store" }]\n})\ndb.getSiblingDB("admin").getUser("store_analytics").roles',
          explanation: {
            ar: "مستخدم قراءة فقط وأدوار معروضة تحققًا.",
            en: "Read-only user with roles displayed.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة صلاحيات",
          en: "Exercise: permission review",
        },
        prompt: {
          ar: "اعرض مستخدمي admin وأدوارهم وحدد أي root يومي خطر.",
          en: "List admin users and roles, identify risky daily root.",
        },
        requirements: {
          ar: ["getUsers."],
          en: ["getUsers."],
        },
        hint: {
          ar: "راجع دورًا دورًا.",
          en: "Review role by role.",
        },
        solution: {
          language: "javascript",
          code: 'db.getSiblingDB("admin").getUsers().users.map(u => ({ user: u.user, roles: u.roles }))',
          explanation: {
            ar: "قائمة هويات وأدوار لمراجعة أقل صلاحية.",
            en: "Identities and roles list for least-privilege review.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مصادقة هوية وتفويض صلاحية.",
      "SCRAM وأدوار RBAC بأقل صلاحية.",
      "تطبيق readWrite قاعدته وتقارير read.",
      "TLS وقائمة سماح وربط شبكة.",
      "أسرار وتبديل وتدقيق دائم.",
    ],
    takeawaysEn: [
      "Authentication identity, authorization permission.",
      "SCRAM and RBAC least privilege.",
      "App readWrite its database, reports read.",
      "TLS, allowlist, network binding.",
      "Secrets, rotation, constant auditing.",
    ],
    glossary: [
      {
        term: "Authentication",
        definition: {
          ar: "مصادقة إثبات هوية.",
          en: "Proving identity.",
        },
      },
      {
        term: "RBAC",
        definition: {
          ar: "تحكم وصول بأدوار.",
          en: "Role-based access control.",
        },
      },
      {
        term: "Least privilege",
        definition: {
          ar: "أقل صلاحية كافية للمهمة.",
          en: "Minimum permission for task.",
        },
      },
      {
        term: "TLS",
        definition: {
          ar: "تشفير نقل وتحقق شهادة.",
          en: "Transport encryption, certificate verification.",
        },
      },
      {
        term: "SCRAM",
        definition: {
          ar: "مصادقة كلمة مرور آمنة.",
          en: "Secure password authentication.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: limited app user\ndb.getSiblingDB("admin").createUser({\n  user: "store_app",\n  pwd: passwordPrompt(),\n  roles: [{ role: "readWrite", db: "sanad_store" }]\n})',
    quiz: [
      {
        questionAr: "تطبيق متجر يحتاج كتابة قاعدته فقط. الدور؟",
        questionEn: "Store app writes only its database. Role?",
        optionsAr: [
          "readWrite على sanad_store",
          "root",
          "read على كل قواعد",
          "dbAdmin على admin",
        ],
        optionsEn: [
          "readWrite on sanad_store",
          "root",
          "read all databases",
          "dbAdmin on admin",
        ],
        answer: 0,
        explanationAr: "أقل صلاحية كافية للمهمة.",
        explanationEn: "Minimum permission for task.",
      },
      {
        questionAr: "خادم MongoDB على إنترنت بلا مصادقة. الحكم؟",
        questionEn: "MongoDB internet server without authentication. Verdict?",
        optionsAr: [
          "أسرع إعداد مقبول",
          "حادث أمني وشيك؛ أغلق وفعّل مصادقة",
          "يحميه منفذ غريب وحده",
          "لا بيانات مهمة افتراضًا",
        ],
        optionsEn: [
          "Acceptable fastest setup",
          "Imminent security incident; close, enable auth",
          "Odd port alone protects",
          "Assume no important data",
        ],
        answer: 1,
        explanationAr: "مسح آلي يجد خوادم مفتوحة باستمرار.",
        explanationEn: "Automated scanning constantly finds open servers.",
      },
      {
        questionAr: "TLS يحمي ماذا؟",
        questionEn: "TLS protects what?",
        optionsAr: [
          "قرصًا مسروقًا وحده",
          "صلاحيات أدوار",
          "نقلًا بين تطبيق وخادم وتحقق هوية",
          "نسخًا احتياطيًا",
        ],
        optionsEn: [
          "Stolen disk alone",
          "Role permissions",
          "App-server transport and identity verification",
          "Backup",
        ],
        answer: 2,
        explanationAr: "TLS نقل؛ سكون تشفير آخر.",
        explanationEn: "TLS is transport; at-rest is separate encryption.",
      },
      {
        questionAr: "تسربت كلمة مرور تطبيق. أول إجراء؟",
        questionEn: "App password leaked. First action?",
        optionsAr: [
          "انتظار دورة سنوية",
          "تغيير اسم مستخدم فقط",
          "حذف قاعدة",
          "تبديل وإلغاء فورًا وتدقيق استخدام",
        ],
        optionsEn: [
          "Wait annual cycle",
          "Rename user only",
          "Drop database",
          "Rotate/revoke immediately, audit use",
        ],
        answer: 3,
        explanationAr: "سر مسرب يلغى فورًا ويحقق أثره.",
        explanationEn:
          "Leaked secret revoked immediately, impact investigated.",
      },
    ],
  },
  {
    slug: "backup-restore-monitoring-profiler",
    titleAr: "النسخ الاحتياطي والاستعادة (Backup & Restore) والمراقبة",
    titleEn: "Backup, restore, and monitoring",
    summaryAr:
      "نسخة لا تُستعاد ليست نسخة: mongodump واستعادة مجربة وPITR ومراقبة وبروفايلر بطيء.",
    summaryEn:
      "A backup never restored is not a backup: mongodump, tested restore, PITR, monitoring, and slow-query profiler.",
    duration: "95 دقيقة",
    source: "https://www.mongodb.com/docs/manual/core/backups/",
    prerequisitesAr: ["أمن وأدوار ونسخ."],
    prerequisitesEn: ["Security, roles, replication."],
    objectivesAr: [
      "نسخ منطقي mongodump واستعادة mongorestore.",
      "استعادة نقطة زمن PITR على Atlas/نسخ.",
      "اختبار استعادة دوري وقياس RPO وRTO.",
      "مراقبة اتصالات وتأخر وذاكرة وأقراص.",
      "بروفايلر استعلامات بطيئة وتحليلها.",
    ],
    objectivesEn: [
      "Logical mongodump and mongorestore.",
      "Point-in-time restore on Atlas/replica.",
      "Periodic restore testing, RPO/RTO.",
      "Monitor connections, lag, memory, disks.",
      "Slow-query profiler and analysis.",
    ],
    explanationAr: [
      "النسخ الاحتياطي Backup نسخة مستقلة تعيد بيانات بعد حذف أو فساد أو فدية؛ النسخ المتماثل Replica ليس نسخة احتياطية لأن حذفًا خاطئًا ينسخ لثانويات فورًا. mongodump نسخ منطقي BSON وmongorestore يعيده.",
      "استعادة نقطة زمن PITR تعيد لحظة قبل حادث باستخدام نسخ أساسية وسجل عمليات. هدف نقطة استعادة RPO أقصى فقدان زمني مقبول، وهدف زمن استعادة RTO أقصى توقف مقبول؛ أرقام تقود تكرار نسخ واختبار.",
      "نسخة مشفرة خارج موقع ومحمية من حذف، واستعادة مجربة دوريًا في بيئة معزولة بعدّ وتحقق. نسخة لم تجرب افتراض لا خطة.",
      "مراقبة Monitoring اتصالات وتأخر نسخ وذاكرة وقرص وعمليات بطيئة. بروفايلر Profiler يسجل استعلامات فوق عتبة لتحليل فهارس، ويشغل بحذر لكلفة أداء.",
    ],
    explanationEn: [
      "Backup is independent copy restoring data after deletion, corruption, ransomware; replica is not backup because mistaken delete replicates to secondaries instantly. mongodump logical BSON backup, mongorestore restores it.",
      "Point-in-time restore returns to moment before incident using base backups and oplog. RPO maximum acceptable data-loss time, RTO maximum acceptable downtime; numbers drive backup frequency and testing.",
      "Encrypted offsite backup protected from deletion, restore tested periodically in isolated environment with counts/verification. Untested backup is assumption, not plan.",
      "Monitoring connections, replication lag, memory, disk, slow operations. Profiler records queries above threshold for index analysis, enabled carefully for performance cost.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — انسخ قاعدة متجر",
          en: "Start here: easy example first — back up store database",
        },
        paragraphs: {
          ar: ["mongodump لقاعدة واحدة ثم عرض ملفات ناتجة."],
          en: ["mongodump one database then list resulting files."],
        },
        code: {
          language: "bash",
          snippet:
            "mongodump --db sanad_store --collection books --out backup\nls backup/sanad_store",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) mongodump ينسخ قاعدة sanad_store منطقيًا إلى مجلد backup. (2) ls يعرض ملفات BSON وبيانات وصفية لكل مجموعة للتحقق من وجود ناتج.",
            en: "Line by line: (1) mongodump logically backs up sanad_store into backup folder. (2) ls lists BSON and metadata files per collection verifying output.",
          },
          expectedOutput: "books.bson  books.metadata.json",
        },
        table: {
          title: {
            ar: "قرار: حماية من ماذا؟",
            en: "Decision: protect against what?",
          },
          headers: {
            ar: ["الخطر", "الأداة", "لماذا"],
            en: ["Risk", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: ["سقوط خادم", "مجموعة نسخ", "تجاوز تلقائي"],
              cellsEn: ["Server loss", "Replica set", "Automatic failover"],
            },
            {
              cellsAr: ["حذف خاطئ ينسخ", "نسخة احتياطية PITR", "عودة قبل حذف"],
              cellsEn: [
                "Mistaken delete replicates",
                "Backup/PITR",
                "Return before delete",
              ],
            },
            {
              cellsAr: [
                "فدية تشفر إنتاجًا",
                "نسخة خارج موقع محمية حذف",
                "استعادة نظيفة",
              ],
              cellsEn: [
                "Ransomware encrypts production",
                "Offsite delete-protected backup",
                "Clean restore",
              ],
            },
            {
              cellsAr: [
                "استعلام بطيء",
                "بروفايلر وexplain وفهرس",
                "قياس ثم إصلاح",
              ],
              cellsEn: [
                "Slow query",
                "Profiler, explain, index",
                "Measure then fix",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ نسخة بتاريخ",
            en: "Tip: name backups by date",
          },
          body: {
            ar: "مجلد بتاريخ ووقت وإصدار يمنع خلط نسخ واستعادة قديمة خطأ.",
            en: "Folder with date/time/version prevents mixing backups and restoring wrong old one.",
          },
        },
      },
      {
        title: {
          ar: "استعادة مجربة في قاعدة اختبار",
          en: "Tested restore into test database",
        },
        paragraphs: {
          ar: ["استعد نسخة باسم قاعدة مختلف وعدّ كتبًا قبل اعتمادها."],
          en: [
            "Restore backup under different database name and count books before trusting it.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "mongorestore --nsFrom 'sanad_store.*' --nsTo 'sanad_store_restore_test.*' backup\nmongosh --quiet --eval 'db.getSiblingDB(\"sanad_store_restore_test\").books.countDocuments()'",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) mongorestore يعيد من backup مع تحويل أسماء sanad_store إلى قاعدة اختبار فلا يمس إنتاجًا. (2) mongosh يعدّ كتب مستعادة تحققًا عدديًا.",
            en: "Line by line: (1) mongorestore restores backup remapping sanad_store to test database, not touching production. (2) mongosh counts restored books numeric verification.",
          },
          expectedOutput: "4",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: استعادة فوق إنتاج بلا خطة",
            en: "Warning: restoring over production without plan",
          },
          body: {
            ar: "استعادة خاطئة قد تمحو أحدث بيانات؛ بيئة معزولة واسم مختلف ونسخة قبل استعادة.",
            en: "Wrong restore can erase newest data; isolated environment, different name, backup before restore.",
          },
        },
      },
      {
        title: {
          ar: "بروفايلر ومراقبة بطء",
          en: "Profiler and slow monitoring",
        },
        paragraphs: {
          ar: ["سجّل عمليات فوق 100ms واعرض أبطأها."],
          en: ["Record operations over 100ms and show slowest."],
        },
        code: {
          language: "javascript",
          snippet:
            "db.setProfilingLevel(1, { slowms: 100 })\ndb.system.profile.find({ millis: { $gt: 100 } }).sort({ millis: -1 }).limit(5)\ndb.serverStatus().connections",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) بروفايلر مستوى 1 يسجل بطيئًا فوق 100ms. (2) قراءة أبطأ خمس عمليات من system.profile. (3) حالة خادم اتصالات حالية ومتاحة لمراقبة ضغط.",
            en: "Line by line: (1) Profiler level 1 records slow over 100ms. (2) Read five slowest from system.profile. (3) Server connection status current/available for pressure monitoring.",
          },
          expectedOutput: "{ current: 3, available: 100000, totalCreated: 12 }",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أوقف بروفايلر بعد تشخيص",
            en: "Note: turn profiler off after diagnosis",
          },
          body: {
            ar: "تسجيل دائم يكلف أداء ومساحة؛ عتبة مدروسة وفترة محدودة.",
            en: "Permanent recording costs performance/space; thoughtful threshold, limited period.",
          },
        },
      },
      {
        title: {
          ar: "استعادة مجربة بتوقيت: نسختك حقيقية أم أمل؟",
          en: "A timed tested restore: is your backup real or hope?",
        },
        paragraphs: {
          ar: [
            "نسخة احتياطية لم تُستعد قط أمل لا خطة. اختبار دوري: استعد لقاعدة اختبار معزولة، عدّ مستندات مجموعات حرجة، شغّل استعلامات تحقق، وقِس زمن الاستعادة كاملًا؛ هذا الزمن هو وعدك الحقيقي عند كارثة لا حجم ملف النسخة. في الكود خطوات تحقق بعد استعادة بأعداد متوقعة؛ اختلاف عدد واحد يحقق قبل إعلان نجاح. ونسخ بنقاط زمنية واسترجاع لما قبل خطأ حذف جماعي أهم من نسخة ليلية وحيدة.",
            "ومراقبة استباقية: استعلامات بطيئة بالبروفايلر فوق عتبة زمن، وحمل وذاكرة ومساحة قرص وتأخر نسخ، وتنبيه قبل امتلاء قرص لا بعده. وبروفايلر كامل لكل عملية يثقل إنتاجًا؛ عتبة بطء أو عينة. وسجل بطء دوري يوجه فهارس جديدة بدليل لا حدس. تشغيل قاعدة ناضج دورة: انسخ، استعد واختبر، راقب، حسّن، ووثّق زمن كل خطوة.",
          ],
          en: [
            "A backup never restored is hope, not a plan. Periodic test: restore to an isolated test database, count critical collections' documents, run verification queries, and measure full restore time; that time is your real promise in a disaster, not backup file size. The code shows post-restore verification steps with expected counts; one differing count is investigated before declaring success. Point-in-time backups and recovery to before a bulk-delete error matter more than a single nightly copy.",
            "Proactive monitoring: slow queries via profiler above a time threshold, load, memory, disk space, and replication lag, alerting before disk fills, not after. Full profiling of every operation burdens production; use a slow threshold or sampling. A periodic slow log directs new indexes by evidence, not intuition. Mature database operations is a cycle: back up, restore and test, monitor, improve, and document each step's time.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// mongosh: verify a restored test database\nconst expected = { books: 5, orders: 2, customers: 1 }\nfor (const [coll, n] of Object.entries(expected)) {\n  const got = db.getSiblingDB(\"store_restore_test\")[coll].countDocuments()\n  print(coll, got, got === n ? \"OK\" : \"MISMATCH expected \" + n)\n}",
          explanation: {
            ar: "عدّ مجموعات مستعادة ومقارنتها بمتوقع يحوّل النسخة الاحتياطية من أمل إلى خطة استعادة مثبتة.",
            en: "Counting restored collections against expected turns backup from hope into a proven recovery plan.",
          },
          expectedOutput: "books 5 OK\norders 2 OK\ncustomers 1 OK",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار replica نسخة احتياطية",
          en: "Mistake: treating replica as backup",
        },
        body: {
          ar: "حذف وفساد ينسخان؛ نسخة مستقلة زمنيًا شرط.",
          en: "Delete/corruption replicate; independent time copy required.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخة لم تُستعد قط",
          en: "Mistake: backup never restored",
        },
        body: {
          ar: "تلف أو نقص يكتشف يوم حادث؛ اختبار دوري معزول.",
          en: "Corruption/gaps discovered on incident day; periodic isolated test.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخة على نفس قرص بلا تشفير",
          en: "Mistake: backup same disk unencrypted",
        },
        body: {
          ar: "سقوط أو سرقة يأخذان الكل؛ خارج موقع مشفر محمي.",
          en: "Loss/theft takes all; offsite encrypted protected.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نسخ واستعادة اختبار",
          en: "Exercise: backup and test restore",
        },
        prompt: {
          ar: "انسخ sanad_store واستعدها باسم اختبار وعدّ مجموعاتها.",
          en: "Back up sanad_store, restore as test name, count collections.",
        },
        requirements: {
          ar: ["لا مساس إنتاج.", "عدّ تحقق."],
          en: ["No production touch.", "Count verification."],
        },
        hint: {
          ar: "nsFrom وnsTo لتحويل اسم.",
          en: "nsFrom/nsTo remap name.",
        },
        solution: {
          language: "bash",
          code: "mongodump --db sanad_store --out backup-test\nmongorestore --nsFrom 'sanad_store.*' --nsTo 'sanad_store_test.*' backup-test\nmongosh --quiet --eval 'db.getSiblingDB(\"sanad_store_test\").getCollectionNames().length'",
          explanation: {
            ar: "نسخ واستعادة معزولة وعدد مجموعات تحققًا.",
            en: "Backup, isolated restore, collection count verification.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أبطأ عمليات",
          en: "Exercise: slowest operations",
        },
        prompt: {
          ar: "فعّل بروفايلر 100ms واعرض أبطأ عملية ثم أوقفه.",
          en: "Enable 100ms profiler, show slowest operation, turn off.",
        },
        requirements: {
          ar: ["إيقاف بعد تشخيص."],
          en: ["Turn off after diagnosis."],
        },
        hint: {
          ar: "setProfilingLevel 0 إيقاف.",
          en: "setProfilingLevel 0 off.",
        },
        solution: {
          language: "javascript",
          code: "db.setProfilingLevel(1, { slowms: 100 })\ndb.system.profile.find().sort({ millis: -1 }).limit(1)\ndb.setProfilingLevel(0)",
          explanation: {
            ar: "تسجيل بطيء وعرض أبطأ وإيقاف مسؤول.",
            en: "Record slow, show slowest, responsible off.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Replica توافر لا نسخة احتياطية.",
      "mongodump وmongorestore وPITR قبل حادث.",
      "RPO فقدان وRTO توقف مقبولان.",
      "استعادة مجربة معزولة دوريًا.",
      "بروفايلر ومراقبة قياس لا تخمين.",
    ],
    takeawaysEn: [
      "Replica availability, not backup.",
      "mongodump, mongorestore, PITR before incident.",
      "RPO loss, RTO downtime acceptable.",
      "Periodic isolated tested restore.",
      "Profiler/monitoring measure, not guess.",
    ],
    glossary: [
      {
        term: "Backup",
        definition: {
          ar: "نسخة مستقلة لاستعادة بيانات.",
          en: "Independent copy to restore data.",
        },
      },
      {
        term: "PITR",
        definition: {
          ar: "استعادة نقطة زمن قبل حادث.",
          en: "Restore to point before incident.",
        },
      },
      {
        term: "RPO",
        definition: {
          ar: "أقصى فقدان زمني مقبول.",
          en: "Maximum acceptable data-loss time.",
        },
      },
      {
        term: "RTO",
        definition: {
          ar: "أقصى زمن توقف مقبول.",
          en: "Maximum acceptable downtime.",
        },
      },
      {
        term: "Profiler",
        definition: {
          ar: "مسجل عمليات بطيئة.",
          en: "Slow operation recorder.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MongoDB demo: logical backup\nmongodump --db sanad_store --collection books --out backup\nls backup/sanad_store",
    quiz: [
      {
        questionAr: "حذف خاطئ انتشر لثانويات. ما ينقذ؟",
        questionEn: "Mistaken delete replicated to secondaries. What saves?",
        optionsAr: [
          "replica وحده",
          "نسخة احتياطية أو PITR قبل حذف",
          "فهرس فريد",
          "إعادة تشغيل",
        ],
        optionsEn: [
          "Replica alone",
          "Backup or PITR before delete",
          "Unique index",
          "Restart",
        ],
        answer: 1,
        explanationAr: "نسخة زمنية مستقلة تعود قبل حادث.",
        explanationEn: "Independent time copy returns before incident.",
      },
      {
        questionAr: "نسخة لم تجرب استعادتها. تقييمها؟",
        questionEn: "Backup restore never tested. Assessment?",
        optionsAr: [
          "مضمونة",
          "أسرع استعادة",
          "افتراض لا خطة موثوقة",
          "تغني عن مراقبة",
        ],
        optionsEn: [
          "Guaranteed",
          "Fastest restore",
          "Assumption, not reliable plan",
          "Replaces monitoring",
        ],
        answer: 2,
        explanationAr: "اختبار معزول يثبت سلامة واكتمال.",
        explanationEn: "Isolated test proves integrity/completeness.",
      },
      {
        questionAr: "RPO ساعة يعني؟",
        questionEn: "RPO one hour means?",
        optionsAr: [
          "استعادة خلال ساعة",
          "نسخة كل دقيقة حتمًا",
          "توقف صفر",
          "أقصى فقدان بيانات ساعة مقبول",
        ],
        optionsEn: [
          "Restore within hour",
          "Backup every minute necessarily",
          "Zero downtime",
          "Maximum acceptable data loss one hour",
        ],
        answer: 3,
        explanationAr: "RPO فقدان وRTO زمن استعادة.",
        explanationEn: "RPO loss, RTO restore time.",
      },
      {
        questionAr: "استعلامات بطأت فجأة. أول قياس؟",
        questionEn: "Queries suddenly slow. First measurement?",
        optionsAr: [
          "بروفايلر وexplain وخطة",
          "حذف فهارس",
          "تجزئة فورية",
          "إيقاف نسخ",
        ],
        optionsEn: [
          "Profiler, explain, plan",
          "Drop indexes",
          "Immediate sharding",
          "Stop replication",
        ],
        answer: 0,
        explanationAr: "قس عملية وخطة قبل إصلاح.",
        explanationEn: "Measure operation and plan before fixing.",
      },
    ],
  },
];
