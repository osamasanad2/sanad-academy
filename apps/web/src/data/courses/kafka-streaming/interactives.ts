import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for Kafka streaming lessons, keyed by course/lesson slug. */
export const kafkaStreamingLessonInteractives: Record<
  string,
  LessonInteractive
> = {
  "kafka-streaming/events-streaming-vs-batch-first-message": {
    title: {
      ar: "محاكاة: من منتج إلى قسم إلى مجموعة مستهلكين (Producer to Partition to Consumer Group)",
      en: "Simulation: producer to partition to consumer group",
    },
    intro: {
      ar: "تتبع حدث إنشاء طلب من منتج موقع المتجر إلى قسم بموضوع orders ثم إلى مجموعتي فوترة وشحن تقرآن مستقلتين.",
      en: "Follow an order-created event from the store producer to a partition in the orders topic, then to billing and shipping groups reading independently.",
    },
    layout: "flow",
    nodes: [
      {
        id: "producer",
        label: {
          ar: "المنتج (Producer)",
          en: "Producer",
        },
        role: {
          ar: "موقع المتجر يرسل حدثًا",
          en: "Store site sends an event",
        },
        detail: {
          ar: "المنتج يرسل order-created بمفتاح العميل وينتظر إقرار الوسيط، ولا يعرف من سيقرأ الحدث.",
          en: "The producer sends order-created keyed by customer and waits for the broker ack, not knowing who will read it.",
        },
        examples: ["order-created:42", "key=sara", "acks=all"],
        hue: 265,
      },
      {
        id: "partition",
        label: {
          ar: "القسم (Partition)",
          en: "Partition",
        },
        role: {
          ar: "سجل مرتب داخل الموضوع",
          en: "Ordered log inside the topic",
        },
        detail: {
          ar: "تجزئة مفتاح العميل تختار قسمًا واحدًا، فتقع الرسالة بإزاحة تسلسلية ويبقى تاريخ العميل مرتبًا.",
          en: "The customer-key hash picks one partition; the message lands at a sequence offset and customer history stays ordered.",
        },
        examples: ["orders p2", "offset 145", "key hash"],
        hue: 215,
      },
      {
        id: "broker",
        label: {
          ar: "الوسيط (Broker)",
          en: "Broker",
        },
        role: {
          ar: "يحفظ السجل وينسخه",
          en: "Stores and replicates the log",
        },
        detail: {
          ar: "الوسيط القائد يكتب الرسالة وينسخها لتابعين متزامنين، وتبقى بعد قراءتها مدة الاحتفاظ لإعادة قراءة لاحقة.",
          en: "The leader broker writes the message and replicates it to in-sync followers; it remains after reading for the retention period, enabling replay.",
        },
        examples: ["leader", "ISR 3", "retention 14d"],
        hue: 190,
      },
      {
        id: "billing",
        label: {
          ar: "مجموعة الفوترة (Billing Group)",
          en: "Billing group",
        },
        role: {
          ar: "تقرأ بمواضعها الخاصة",
          en: "Reads with its own positions",
        },
        detail: {
          ar: "مجموعة الفوترة تقرأ الحدث وتفوتر مرة واحدة بأثر عديم تكرار ثم تثبت إزاحتها بعد حفظ الأثر.",
          en: "The billing group reads the event, bills once with idempotent effect, then commits its offset after persisting.",
        },
        examples: ["group=billing", "commit after save"],
        hue: 160,
      },
      {
        id: "shipping",
        label: {
          ar: "مجموعة الشحن (Shipping Group)",
          en: "Shipping group",
        },
        role: {
          ar: "نسخة كاملة مستقلة",
          en: "Independent full copy",
        },
        detail: {
          ar: "مجموعة الشحن تقرأ الحدث نفسه مستقلة بمواضعها، فلا تسرق الفوترة ولا تتأثر بتوقفها.",
          en: "The shipping group reads the same event independently with its own positions, neither stealing from billing nor affected by its stop.",
        },
        examples: ["group=shipping", "own offsets"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المنتج (Producer)",
          en: "1 · Producer",
        },
        body: {
          ar: "المنتج يرسل order-created بمفتاح العميل وينتظر إقرار الوسيط، ولا يعرف من سيقرأ الحدث.",
          en: "The producer sends order-created keyed by customer and waits for the broker ack, not knowing who will read it.",
        },
        nodeIndex: 0,
        payload: "order-created:42",
      },
      {
        title: {
          ar: "2 · القسم (Partition)",
          en: "2 · Partition",
        },
        body: {
          ar: "تجزئة مفتاح العميل تختار قسمًا واحدًا، فتقع الرسالة بإزاحة تسلسلية ويبقى تاريخ العميل مرتبًا.",
          en: "The customer-key hash picks one partition; the message lands at a sequence offset and customer history stays ordered.",
        },
        nodeIndex: 1,
        payload: "p2 offset=145",
      },
      {
        title: {
          ar: "3 · الوسيط (Broker)",
          en: "3 · Broker",
        },
        body: {
          ar: "الوسيط القائد يكتب الرسالة وينسخها لتابعين متزامنين، وتبقى بعد قراءتها مدة الاحتفاظ لإعادة قراءة لاحقة.",
          en: "The leader broker writes the message and replicates it to in-sync followers; it remains after reading for the retention period, enabling replay.",
        },
        nodeIndex: 2,
        payload: "replicated ✓",
      },
      {
        title: {
          ar: "4 · مجموعة الفوترة (Billing Group)",
          en: "4 · Billing group",
        },
        body: {
          ar: "مجموعة الفوترة تقرأ الحدث وتفوتر مرة واحدة بأثر عديم تكرار ثم تثبت إزاحتها بعد حفظ الأثر.",
          en: "The billing group reads the event, bills once with idempotent effect, then commits its offset after persisting.",
        },
        nodeIndex: 3,
        payload: "billed once",
      },
      {
        title: {
          ar: "5 · مجموعة الشحن (Shipping Group)",
          en: "5 · Shipping group",
        },
        body: {
          ar: "مجموعة الشحن تقرأ الحدث نفسه مستقلة بمواضعها، فلا تسرق الفوترة ولا تتأثر بتوقفها.",
          en: "The shipping group reads the same event independently with its own positions, neither stealing from billing nor affected by its stop.",
        },
        nodeIndex: 4,
        payload: "ship queued",
      },
    ],
  },
  "kafka-streaming/topics-partitions-offsets-keys": {
    title: {
      ar: "محاكاة: مفتاح يختار قسمًا وإزاحة تحدد عنوانًا (Key, Partition, Offset)",
      en: "Simulation: key picks partition, offset is the address",
    },
    intro: {
      ar: "رسائل عميلين تتوزع بالمفتاح على أقسام، وكل رسالة تأخذ إزاحة داخل قسمها، والترتيب مضمون داخل القسم فقط.",
      en: "Two customers' messages spread by key across partitions, each taking an offset in its partition; order is guaranteed inside a partition only.",
    },
    layout: "flow",
    nodes: [
      {
        id: "key",
        label: {
          ar: "المفتاح (Key)",
          en: "Key",
        },
        role: {
          ar: "معرف العميل صاحب الترتيب",
          en: "Customer ID owning order",
        },
        detail: {
          ar: "المفتاح هو الكيان الذي يجب بقاء أحداثه مرتبة ومجتمعة: معرف العميل لطلباته.",
          en: "The key is the entity whose events must stay ordered and together: customer ID for their orders.",
        },
        examples: ["key=sara", "key=omar"],
        hue: 265,
      },
      {
        id: "hash",
        label: {
          ar: "التجزئة (Hash)",
          en: "Hash",
        },
        role: {
          ar: "بصمة ثابتة تختار قسمًا",
          en: "Stable fingerprint picks partition",
        },
        detail: {
          ar: "تجزئة المفتاح على عدد الأقسام تعطي القسم نفسه دائمًا ما دام العدد ثابتًا.",
          en: "Hashing the key modulo partition count always gives the same partition while the count is fixed.",
        },
        examples: ["crc32 % 3", "stable"],
        hue: 215,
      },
      {
        id: "offset",
        label: {
          ar: "الإزاحة (Offset)",
          en: "Offset",
        },
        role: {
          ar: "عنوان تسلسلي داخل القسم",
          en: "Sequence address in partition",
        },
        detail: {
          ar: "كل رسالة إزاحة لا تتكرر داخل قسمها؛ القسم والإزاحة معًا عنوان رسالة واحدة في العالم.",
          en: "Each message has a unique offset in its partition; partition plus offset address one message in the world.",
        },
        examples: ["p2 offset 0", "p2 offset 1"],
        hue: 190,
      },
      {
        id: "order",
        label: {
          ar: "ضمان الترتيب (Ordering)",
          en: "Ordering",
        },
        role: {
          ar: "داخل القسم فقط",
          en: "Inside partition only",
        },
        detail: {
          ar: "رسائل سارة في قسم واحد مرتبة حتمًا، ورسائل قسمين مختلفين بلا ترتيب نسبي مضمون.",
          en: "Sara's messages in one partition are necessarily ordered; messages across two partitions have no guaranteed relative order.",
        },
        examples: ["per-partition", "not global"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المفتاح (Key)",
          en: "1 · Key",
        },
        body: {
          ar: "المفتاح هو الكيان الذي يجب بقاء أحداثه مرتبة ومجتمعة: معرف العميل لطلباته.",
          en: "The key is the entity whose events must stay ordered and together: customer ID for their orders.",
        },
        nodeIndex: 0,
        payload: "key=sara",
      },
      {
        title: {
          ar: "2 · التجزئة (Hash)",
          en: "2 · Hash",
        },
        body: {
          ar: "تجزئة المفتاح على عدد الأقسام تعطي القسم نفسه دائمًا ما دام العدد ثابتًا.",
          en: "Hashing the key modulo partition count always gives the same partition while the count is fixed.",
        },
        nodeIndex: 1,
        payload: "hash -> p2",
      },
      {
        title: {
          ar: "3 · الإزاحة (Offset)",
          en: "3 · Offset",
        },
        body: {
          ar: "كل رسالة إزاحة لا تتكرر داخل قسمها؛ القسم والإزاحة معًا عنوان رسالة واحدة في العالم.",
          en: "Each message has a unique offset in its partition; partition plus offset address one message in the world.",
        },
        nodeIndex: 2,
        payload: "offset=1",
      },
      {
        title: {
          ar: "4 · ضمان الترتيب (Ordering)",
          en: "4 · Ordering",
        },
        body: {
          ar: "رسائل سارة في قسم واحد مرتبة حتمًا، ورسائل قسمين مختلفين بلا ترتيب نسبي مضمون.",
          en: "Sara's messages in one partition are necessarily ordered; messages across two partitions have no guaranteed relative order.",
        },
        nodeIndex: 3,
        payload: "ordered ✓",
      },
    ],
  },
  "kafka-streaming/consumers-groups-rebalancing-offsets": {
    title: {
      ar: "محاكاة: تثبيت إزاحة بعد معالجة وإعادة توازن (Offset Commit and Rebalance)",
      en: "Simulation: offset commit after processing and rebalance",
    },
    intro: {
      ar: "مستهلك يعالج ثم يثبت، يموت قبل تثبيت فتتكرر رسالة بأمان، ثم ينضم مستهلك جديد فتُعاد قسمة الأقسام.",
      en: "A consumer processes then commits, dies before committing so a message safely repeats, then a new consumer joins and partitions are redivided.",
    },
    layout: "flow",
    nodes: [
      {
        id: "poll",
        label: {
          ar: "الاستطلاع (Poll)",
          en: "Poll",
        },
        role: {
          ar: "سحب دفعة بوتيرة المستهلك",
          en: "Pull a batch at consumer pace",
        },
        detail: {
          ar: "المستهلك يسحب دفعة رسائل من أقسامه المسندة ويتحكم بوتيرته وضغطه الخلفي.",
          en: "The consumer pulls a batch from its assigned partitions, controlling pace and backpressure.",
        },
        examples: ["poll", "max.poll.records"],
        hue: 265,
      },
      {
        id: "process",
        label: {
          ar: "المعالجة والأثر (Process)",
          en: "Process and effect",
        },
        role: {
          ar: "حفظ أثر عديم تكرار",
          en: "Persist idempotent effect",
        },
        detail: {
          ar: "يعالج الرسالة ويحفظ أثرها بقيد فريد في قاعدة بياناته قبل أي تثبيت إزاحة.",
          en: "It processes the message and persists its effect with a unique constraint before any offset commit.",
        },
        examples: ["unique key", "save first"],
        hue: 215,
      },
      {
        id: "commit",
        label: {
          ar: "تثبيت الإزاحة (Commit)",
          en: "Offset commit",
        },
        role: {
          ar: "إعلان موضع الاستئناف",
          en: "Declare resume position",
        },
        detail: {
          ar: "يثبت الإزاحة التالية بعد نجاح الأثر، فإعادة التشغيل تكمل من أول رسالة غير معالجة.",
          en: "It commits the next offset after the effect succeeds, so restart resumes at the first unprocessed message.",
        },
        examples: ["commit offset+1"],
        hue: 190,
      },
      {
        id: "death",
        label: {
          ar: "موت قبل تثبيت (Death)",
          en: "Death before commit",
        },
        role: {
          ar: "تكرار آمن لا فقد",
          en: "Safe repeat, no loss",
        },
        detail: {
          ar: "يموت بعد حفظ أثر وقبل تثبيت فتعود الرسالة، ويمنع القيد الفريد تكرار أثرها: على الأقل مرة بأمان.",
          en: "It dies after saving effect before committing, so the message returns and the unique constraint blocks duplicated effect: safe at-least-once.",
        },
        examples: ["at-least-once", "dedup"],
        hue: 160,
      },
      {
        id: "rebalance",
        label: {
          ar: "إعادة التوازن (Rebalance)",
          en: "Rebalance",
        },
        role: {
          ar: "قسمة أقسام على أعضاء جدد",
          en: "Redivide partitions to new members",
        },
        detail: {
          ar: "ينضم مستهلك جديد فتُسحب أقسام وتُعاد قسمتها، وتتوقف معالجة لحظات ثم تستأنف بمواضع مثبتة.",
          en: "A new consumer joins; partitions are revoked and redivided, processing pauses briefly, then resumes from committed positions.",
        },
        examples: ["join", "reassign"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الاستطلاع (Poll)",
          en: "1 · Poll",
        },
        body: {
          ar: "المستهلك يسحب دفعة رسائل من أقسامه المسندة ويتحكم بوتيرته وضغطه الخلفي.",
          en: "The consumer pulls a batch from its assigned partitions, controlling pace and backpressure.",
        },
        nodeIndex: 0,
        payload: "batch of 10",
      },
      {
        title: {
          ar: "2 · المعالجة والأثر (Process)",
          en: "2 · Process and effect",
        },
        body: {
          ar: "يعالج الرسالة ويحفظ أثرها بقيد فريد في قاعدة بياناته قبل أي تثبيت إزاحة.",
          en: "It processes the message and persists its effect with a unique constraint before any offset commit.",
        },
        nodeIndex: 1,
        payload: "effect saved",
      },
      {
        title: {
          ar: "3 · تثبيت الإزاحة (Commit)",
          en: "3 · Offset commit",
        },
        body: {
          ar: "يثبت الإزاحة التالية بعد نجاح الأثر، فإعادة التشغيل تكمل من أول رسالة غير معالجة.",
          en: "It commits the next offset after the effect succeeds, so restart resumes at the first unprocessed message.",
        },
        nodeIndex: 2,
        payload: "committed 146",
      },
      {
        title: {
          ar: "4 · موت قبل تثبيت (Death)",
          en: "4 · Death before commit",
        },
        body: {
          ar: "يموت بعد حفظ أثر وقبل تثبيت فتعود الرسالة، ويمنع القيد الفريد تكرار أثرها: على الأقل مرة بأمان.",
          en: "It dies after saving effect before committing, so the message returns and the unique constraint blocks duplicated effect: safe at-least-once.",
        },
        nodeIndex: 3,
        payload: "repeat blocked",
      },
      {
        title: {
          ar: "5 · إعادة التوازن (Rebalance)",
          en: "5 · Rebalance",
        },
        body: {
          ar: "ينضم مستهلك جديد فتُسحب أقسام وتُعاد قسمتها، وتتوقف معالجة لحظات ثم تستأنف بمواضع مثبتة.",
          en: "A new consumer joins; partitions are revoked and redivided, processing pauses briefly, then resumes from committed positions.",
        },
        nodeIndex: 4,
        payload: "rebalanced",
      },
    ],
  },
  "kafka-streaming/delivery-semantics-exactly-once-transactions": {
    title: {
      ar: "محاكاة: تدفق مرة واحدة بالضبط بمعاملة (Exactly-Once Flow)",
      en: "Simulation: exactly-once flow with a transaction",
    },
    intro: {
      ar: "معالج يقرأ ويحوّل ويكتب ويضمّن إزاحاته في معاملة واحدة: تثبيت يظهر الكل، وإجهاض يخفي النصف عن قارئ ملتزم.",
      en: "A processor reads, transforms, writes, and includes its offsets in one transaction: commit shows all, abort hides the half from a committed reader.",
    },
    layout: "flow",
    nodes: [
      {
        id: "begin",
        label: {
          ar: "بدء معاملة (Begin)",
          en: "Begin transaction",
        },
        role: {
          ar: "معرف معاملاتي ثابت",
          en: "Stable transactional ID",
        },
        detail: {
          ar: "منتج معاملاتي بمعرف ثابت يبدأ معاملة ويقرأ دفعة إدخال من موضوع مصدر.",
          en: "A transactional producer with a stable ID begins a transaction and reads an input batch from a source topic.",
        },
        examples: ["transactional.id"],
        hue: 265,
      },
      {
        id: "write",
        label: {
          ar: "كتابة نتائج (Write)",
          en: "Write results",
        },
        role: {
          ar: "لموضوعات وأقسام متعددة",
          en: "To multiple topics/partitions",
        },
        detail: {
          ar: "يكتب نتائج محولة لموضوع هدف، وتبقى غير مرئية لقراء read_committed حتى الحسم.",
          en: "It writes transformed results to a target topic, invisible to read_committed readers until resolution.",
        },
        examples: ["read_committed"],
        hue: 215,
      },
      {
        id: "offsets",
        label: {
          ar: "تضمين إزاحات (Offsets in Tx)",
          en: "Offsets in transaction",
        },
        role: {
          ar: "موضع إدخال داخل المعاملة",
          en: "Input position inside transaction",
        },
        detail: {
          ar: "يضمّن إزاحات الإدخال المعالجة في المعاملة نفسها فتثبت النتائج والموضع ذريًا معًا.",
          en: "It includes processed input offsets in the same transaction so results and position commit atomically together.",
        },
        examples: ["atomic", "all or nothing"],
        hue: 190,
      },
      {
        id: "commit",
        label: {
          ar: "تثبيت (Commit)",
          en: "Commit",
        },
        role: {
          ar: "الكل يظهر معًا",
          en: "All appears together",
        },
        detail: {
          ar: "تثبيت المعاملة يظهر النتائج لقراء ملتزمين ويقدم موضع الإدخال، بلا فقد ولا تكرار أثر داخل Kafka.",
          en: "Committing shows results to committed readers and advances input position, with no loss or duplicated effect inside Kafka.",
        },
        examples: ["exactly-once"],
        hue: 160,
      },
      {
        id: "abort",
        label: {
          ar: "إجهاض عند موت (Abort)",
          en: "Abort on death",
        },
        role: {
          ar: "نصف لا يراه أحد",
          en: "Half seen by nobody",
        },
        detail: {
          ar: "يموت المعالج قبل تثبيت فتجهض المعاملة ويعيد العمل نظيفًا، وأثر خارجي كقاعدة بيانات يحميه قيد فريد منفصل.",
          en: "The processor dies before commit; the transaction aborts and work redoes cleanly, while external effects like a database are guarded by a separate unique constraint.",
        },
        examples: ["abort", "unique key"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بدء معاملة (Begin)",
          en: "1 · Begin transaction",
        },
        body: {
          ar: "منتج معاملاتي بمعرف ثابت يبدأ معاملة ويقرأ دفعة إدخال من موضوع مصدر.",
          en: "A transactional producer with a stable ID begins a transaction and reads an input batch from a source topic.",
        },
        nodeIndex: 0,
        payload: "tx begin",
      },
      {
        title: {
          ar: "2 · كتابة نتائج (Write)",
          en: "2 · Write results",
        },
        body: {
          ar: "يكتب نتائج محولة لموضوع هدف، وتبقى غير مرئية لقراء read_committed حتى الحسم.",
          en: "It writes transformed results to a target topic, invisible to read_committed readers until resolution.",
        },
        nodeIndex: 1,
        payload: "pending…",
      },
      {
        title: {
          ar: "3 · تضمين إزاحات (Offsets in Tx)",
          en: "3 · Offsets in transaction",
        },
        body: {
          ar: "يضمّن إزاحات الإدخال المعالجة في المعاملة نفسها فتثبت النتائج والموضع ذريًا معًا.",
          en: "It includes processed input offsets in the same transaction so results and position commit atomically together.",
        },
        nodeIndex: 2,
        payload: "offsets in tx",
      },
      {
        title: {
          ar: "4 · تثبيت (Commit)",
          en: "4 · Commit",
        },
        body: {
          ar: "تثبيت المعاملة يظهر النتائج لقراء ملتزمين ويقدم موضع الإدخال، بلا فقد ولا تكرار أثر داخل Kafka.",
          en: "Committing shows results to committed readers and advances input position, with no loss or duplicated effect inside Kafka.",
        },
        nodeIndex: 3,
        payload: "committed ✓",
      },
      {
        title: {
          ar: "5 · إجهاض عند موت (Abort)",
          en: "5 · Abort on death",
        },
        body: {
          ar: "يموت المعالج قبل تثبيت فتجهض المعاملة ويعيد العمل نظيفًا، وأثر خارجي كقاعدة بيانات يحميه قيد فريد منفصل.",
          en: "The processor dies before commit; the transaction aborts and work redoes cleanly, while external effects like a database are guarded by a separate unique constraint.",
        },
        nodeIndex: 4,
        payload: "aborted, redo",
      },
    ],
  },
  "kafka-streaming/schema-registry-avro-evolution": {
    title: {
      ar: "محاكاة: مخطط مرقّم يفحص توافقًا قبل إرسال (Schema Registry)",
      en: "Simulation: versioned schema compatibility-checked before sending",
    },
    intro: {
      ar: "منتج يسجل مخططًا جديدًا بحقل مضاف، السجل يفحص توافقًا، رسالة تحمل معرف مخطط، ومستهلك قديم وجديد يقرآن بأمان.",
      en: "A producer registers a new schema with an added field, the registry checks compatibility, the message carries a schema ID, and old and new consumers read safely.",
    },
    layout: "flow",
    nodes: [
      {
        id: "register",
        label: {
          ar: "تسجيل مخطط (Register)",
          en: "Register schema",
        },
        role: {
          ar: "إصدار جديد مرقّم",
          en: "New versioned release",
        },
        detail: {
          ar: "منتج يقدم مخططًا بحقل عملة مضاف بقيمة افتراضية لتسجيله إصدارًا جديدًا لموضوع طلبات.",
          en: "A producer submits a schema with a currency field added with a default, to register as a new orders-topic version.",
        },
        examples: ["Avro", "version 2"],
        hue: 265,
      },
      {
        id: "check",
        label: {
          ar: "فحص توافق (Compatibility)",
          en: "Compatibility check",
        },
        role: {
          ar: "كسر يرفض قبل إرسال",
          en: "Breakage rejected before sending",
        },
        detail: {
          ar: "السجل يفحص قواعد توافق كامل: إضافة اختيارية آمنة تمر، وإعادة تسمية أو تغيير نوع يرفض قبل أي رسالة.",
          en: "The registry checks full-compatibility rules: optional addition passes; rename or type change is rejected before any message.",
        },
        examples: ["full", "reject breaking"],
        hue: 215,
      },
      {
        id: "message",
        label: {
          ar: "رسالة بمعرف مخطط (Schema ID)",
          en: "Message with schema ID",
        },
        role: {
          ar: "ثنائية مدمجة بلا أسماء حقول",
          en: "Compact binary, no field names",
        },
        detail: {
          ar: "رسالة Avro تحمل معرف مخطط صغيرًا في مقدمتها بدل أسماء حقول، فيجلب المستهلك المخطط من السجل ويفكها.",
          en: "An Avro message carries a small schema ID header instead of field names; the consumer fetches the schema from the registry and decodes.",
        },
        examples: ["schema id 17"],
        hue: 190,
      },
      {
        id: "readers",
        label: {
          ar: "قارئان قديم وجديد (Readers)",
          en: "Old and new readers",
        },
        role: {
          ar: "اتجاهان آمنان",
          en: "Both directions safe",
        },
        detail: {
          ar: "قارئ قديم يتجاهل حقلًا جديدًا، وقارئ جديد يملأ افتراضيًا لرسالة قديمة: تطور بلا كسر.",
          en: "An old reader ignores the new field; a new reader fills the default for an old message: evolution without breakage.",
        },
        examples: ["backward", "forward"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تسجيل مخطط (Register)",
          en: "1 · Register schema",
        },
        body: {
          ar: "منتج يقدم مخططًا بحقل عملة مضاف بقيمة افتراضية لتسجيله إصدارًا جديدًا لموضوع طلبات.",
          en: "A producer submits a schema with a currency field added with a default, to register as a new orders-topic version.",
        },
        nodeIndex: 0,
        payload: "schema v2",
      },
      {
        title: {
          ar: "2 · فحص توافق (Compatibility)",
          en: "2 · Compatibility check",
        },
        body: {
          ar: "السجل يفحص قواعد توافق كامل: إضافة اختيارية آمنة تمر، وإعادة تسمية أو تغيير نوع يرفض قبل أي رسالة.",
          en: "The registry checks full-compatibility rules: optional addition passes; rename or type change is rejected before any message.",
        },
        nodeIndex: 1,
        payload: "check passed",
      },
      {
        title: {
          ar: "3 · رسالة بمعرف مخطط (Schema ID)",
          en: "3 · Message with schema ID",
        },
        body: {
          ar: "رسالة Avro تحمل معرف مخطط صغيرًا في مقدمتها بدل أسماء حقول، فيجلب المستهلك المخطط من السجل ويفكها.",
          en: "An Avro message carries a small schema ID header instead of field names; the consumer fetches the schema from the registry and decodes.",
        },
        nodeIndex: 2,
        payload: "id=17",
      },
      {
        title: {
          ar: "4 · قارئان قديم وجديد (Readers)",
          en: "4 · Old and new readers",
        },
        body: {
          ar: "قارئ قديم يتجاهل حقلًا جديدًا، وقارئ جديد يملأ افتراضيًا لرسالة قديمة: تطور بلا كسر.",
          en: "An old reader ignores the new field; a new reader fills the default for an old message: evolution without breakage.",
        },
        nodeIndex: 3,
        payload: "both read ✓",
      },
    ],
  },
  "kafka-streaming/stream-processing-windows-watermarks": {
    title: {
      ar: "محاكاة: نافذة وعلامة مائية وحدث متأخر (Window and Watermark)",
      en: "Simulation: window, watermark, and late event",
    },
    intro: {
      ar: "أحداث مبيعات بوقت حدث تتجمع في نافذة خمس دقائق، علامة مائية تغلقها، وحدث متأخر يحدّث نتيجة بسياسة معلنة.",
      en: "Sales events by event time aggregate in a five-minute window, a watermark closes it, and a late event updates the result under a declared policy.",
    },
    layout: "flow",
    nodes: [
      {
        id: "events",
        label: {
          ar: "أحداث بوقت حدث (Event Time)",
          en: "Events by event time",
        },
        role: {
          ar: "لحظة وقوع لا وصول",
          en: "Occurrence, not arrival",
        },
        detail: {
          ar: "مبيعات 10:01 و10:03 و10:04 تتجمع في نافذة 10:00-10:05 بوقت حدوثها حتى لو وصلت متأخرة قليلًا.",
          en: "Sales at 10:01, 10:03, and 10:04 aggregate into the 10:00-10:05 window by occurrence time even if arriving slightly late.",
        },
        examples: ["tumbling 5m"],
        hue: 265,
      },
      {
        id: "watermark",
        label: {
          ar: "العلامة المائية (Watermark)",
          en: "Watermark",
        },
        role: {
          ar: "إشارة تقدم بيانات",
          en: "Data-progress signal",
        },
        detail: {
          ar: "أحدث حدث ناقص تأخير مسموح يعطي علامة تتجاوز نهاية نافذة فتغلق وتنشر نتيجتها.",
          en: "Latest event minus allowed delay gives a watermark passing the window end, closing and publishing its result.",
        },
        examples: ["allowed lateness"],
        hue: 215,
      },
      {
        id: "late",
        label: {
          ar: "حدث متأخر (Late Event)",
          en: "Late event",
        },
        role: {
          ar: "يصل بعد إغلاق نافذته",
          en: "Arrives after window closed",
        },
        detail: {
          ar: "مبيعة 10:02 تصل بعد إغلاق فتعالج بسياسة معلنة: تحديث وإعادة نشر نتيجة لا إسقاط صامت.",
          en: "A 10:02 sale arrives after closing and is handled by declared policy: update and republish, not silent dropping.",
        },
        examples: ["update", "republish"],
        hue: 190,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · أحداث بوقت حدث (Event Time)",
          en: "1 · Events by event time",
        },
        body: {
          ar: "مبيعات 10:01 و10:03 و10:04 تتجمع في نافذة 10:00-10:05 بوقت حدوثها حتى لو وصلت متأخرة قليلًا.",
          en: "Sales at 10:01, 10:03, and 10:04 aggregate into the 10:00-10:05 window by occurrence time even if arriving slightly late.",
        },
        nodeIndex: 0,
        payload: "total 400",
      },
      {
        title: {
          ar: "2 · العلامة المائية (Watermark)",
          en: "2 · Watermark",
        },
        body: {
          ar: "أحدث حدث ناقص تأخير مسموح يعطي علامة تتجاوز نهاية نافذة فتغلق وتنشر نتيجتها.",
          en: "Latest event minus allowed delay gives a watermark passing the window end, closing and publishing its result.",
        },
        nodeIndex: 1,
        payload: "window closed",
      },
      {
        title: {
          ar: "3 · حدث متأخر (Late Event)",
          en: "3 · Late event",
        },
        body: {
          ar: "مبيعة 10:02 تصل بعد إغلاق فتعالج بسياسة معلنة: تحديث وإعادة نشر نتيجة لا إسقاط صامت.",
          en: "A 10:02 sale arrives after closing and is handled by declared policy: update and republish, not silent dropping.",
        },
        nodeIndex: 2,
        payload: "total 475",
      },
    ],
  },
  "kafka-streaming/capstone-event-driven-order-pipeline": {
    title: {
      ar: "محاكاة: خط طلبات ختامي من Outbox لتنبيه (Capstone Pipeline)",
      en: "Simulation: capstone order pipeline from outbox to alert",
    },
    intro: {
      ar: "طلب يكتب مع حدثه بمعاملة واحدة، ينشر بمخطط مرقّم، فوترة وشحن وتحليل يقرؤون مستقلين، فاسد يعزل وتأخر ينبه.",
      en: "An order writes with its event in one transaction, publishes with a versioned schema, billing/shipping/analytics read independently, corrupt is isolated, and lag alerts.",
    },
    layout: "flow",
    nodes: [
      {
        id: "outbox",
        label: {
          ar: "صندوق صادر (Outbox)",
          en: "Outbox",
        },
        role: {
          ar: "طلب وحدث بمعاملة واحدة",
          en: "Order and event, one transaction",
        },
        detail: {
          ar: "تطبيق طلبات يكتب طلبًا وصف حدث Outbox بمعاملة قاعدة واحدة فلا طلب بلا حدث ولا حدث بلا طلب.",
          en: "The order app writes the order and an outbox event row in one database transaction: no order without event, no event without order.",
        },
        examples: ["atomic", "no dual write"],
        hue: 265,
      },
      {
        id: "publish",
        label: {
          ar: "نشر بمخطط (Publish)",
          en: "Publish with schema",
        },
        role: {
          ar: "مفتاح عميل ومخطط مرقّم",
          en: "Customer key, versioned schema",
        },
        detail: {
          ar: "ناشر CDC ينشر order-created بمفتاح عميل ومخطط Avro مفحوص التوافق لموضوع orders بأقسام ونسخ إنتاجية.",
          en: "A CDC publisher publishes order-created keyed by customer with compatibility-checked Avro schema to orders with production partitions and replicas.",
        },
        examples: ["Avro", "acks=all"],
        hue: 215,
      },
      {
        id: "groups",
        label: {
          ar: "مجموعات مستقلة (Groups)",
          en: "Independent groups",
        },
        role: {
          ar: "فوترة وشحن وتحليل",
          en: "Billing, shipping, analytics",
        },
        detail: {
          ar: "ثلاث مجموعات تقرأ السجل نفسه مستقلة بمواضعها، كل بأثر عديم تكرار وتثبيت بعد حفظ.",
          en: "Three groups read the same log independently with their own positions, each with idempotent effect and commit after persisting.",
        },
        examples: ["billing", "shipping", "analytics"],
        hue: 190,
      },
      {
        id: "dlq",
        label: {
          ar: "قائمة ميتة (DLQ)",
          en: "Dead letter queue",
        },
        role: {
          ar: "فاسد يعزل وينبه",
          en: "Corrupt isolated and alerted",
        },
        detail: {
          ar: "رسالة فاسدة تعزل لقائمة ميتة بسياق خطأ وتنبيه ومراجعة، ولا توقف خط طلبات كاملًا.",
          en: "A corrupt message is isolated to a DLQ with error context, alert, and review, without halting the whole order pipeline.",
        },
        examples: ["isolate", "review"],
        hue: 160,
      },
      {
        id: "monitor",
        label: {
          ar: "مراقبة تأخر (Lag Monitor)",
          en: "Lag monitor",
        },
        role: {
          ar: "نمو مستمر ينبه فريقًا",
          en: "Sustained growth alerts team",
        },
        detail: {
          ar: "مراقب تأخر يحول رسائل لزمن ويرصد نموًا مستمرًا فينبه فريقًا بخطوة أولى قبل أن يصبح تأخير عمل مؤلمًا.",
          en: "A lag monitor converts messages to time and watches sustained growth, alerting the team with a first step before business delay hurts.",
        },
        examples: ["lag trend", "runbook"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · صندوق صادر (Outbox)",
          en: "1 · Outbox",
        },
        body: {
          ar: "تطبيق طلبات يكتب طلبًا وصف حدث Outbox بمعاملة قاعدة واحدة فلا طلب بلا حدث ولا حدث بلا طلب.",
          en: "The order app writes the order and an outbox event row in one database transaction: no order without event, no event without order.",
        },
        nodeIndex: 0,
        payload: "committed",
      },
      {
        title: {
          ar: "2 · نشر بمخطط (Publish)",
          en: "2 · Publish with schema",
        },
        body: {
          ar: "ناشر CDC ينشر order-created بمفتاح عميل ومخطط Avro مفحوص التوافق لموضوع orders بأقسام ونسخ إنتاجية.",
          en: "A CDC publisher publishes order-created keyed by customer with compatibility-checked Avro schema to orders with production partitions and replicas.",
        },
        nodeIndex: 1,
        payload: "published",
      },
      {
        title: {
          ar: "3 · مجموعات مستقلة (Groups)",
          en: "3 · Independent groups",
        },
        body: {
          ar: "ثلاث مجموعات تقرأ السجل نفسه مستقلة بمواضعها، كل بأثر عديم تكرار وتثبيت بعد حفظ.",
          en: "Three groups read the same log independently with their own positions, each with idempotent effect and commit after persisting.",
        },
        nodeIndex: 2,
        payload: "3 groups reading",
      },
      {
        title: {
          ar: "4 · قائمة ميتة (DLQ)",
          en: "4 · Dead letter queue",
        },
        body: {
          ar: "رسالة فاسدة تعزل لقائمة ميتة بسياق خطأ وتنبيه ومراجعة، ولا توقف خط طلبات كاملًا.",
          en: "A corrupt message is isolated to a DLQ with error context, alert, and review, without halting the whole order pipeline.",
        },
        nodeIndex: 3,
        payload: "dlq + alert",
      },
      {
        title: {
          ar: "5 · مراقبة تأخر (Lag Monitor)",
          en: "5 · Lag monitor",
        },
        body: {
          ar: "مراقب تأخر يحول رسائل لزمن ويرصد نموًا مستمرًا فينبه فريقًا بخطوة أولى قبل أن يصبح تأخير عمل مؤلمًا.",
          en: "A lag monitor converts messages to time and watches sustained growth, alerting the team with a first step before business delay hurts.",
        },
        nodeIndex: 4,
        payload: "alert team",
      },
    ],
  },
};
