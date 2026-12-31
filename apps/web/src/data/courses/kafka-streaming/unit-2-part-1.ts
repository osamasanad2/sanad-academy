import type { CourseLesson } from "@/data/course-types";

export const kafkaStreamingUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "delivery-semantics-exactly-once-transactions",
    titleAr:
      "ضمانات التسليم (Delivery Semantics): على الأكثر مرة، على الأقل مرة، مرة واحدة بالضبط (Exactly-Once) والمعاملات (Transactions)",
    titleEn:
      "Delivery semantics: at-most-once, at-least-once, exactly-once, and transactions",
    summaryAr:
      "الضمانات الثلاث التي تحكم كل نظام رسائل، وكيف تحقق معاملات Kafka مرة واحدة بالضبط داخل Kafka، وحدودها الصادقة عند الكتابة لقواعد بيانات خارجية.",
    summaryEn:
      "The three guarantees governing every messaging system, how Kafka transactions achieve exactly-once inside Kafka, and their honest limits when writing to external databases.",
    duration: "90 دقيقة",
    source: "https://kafka.apache.org/documentation/#semantics",
    prerequisitesAr: [
      "تثبيت الإزاحة والمنتج عديم التكرار من الوحدة 1.",
      "فكرة المعاملة في قواعد البيانات: الكل أو لا شيء.",
    ],
    prerequisitesEn: [
      "Offset commit and the idempotent producer from Unit 1.",
      "The database transaction idea: all or nothing.",
    ],
    objectivesAr: [
      "تعريف على الأكثر مرة وعلى الأقل مرة ومرة واحدة بالضبط بأمثلة دفع.",
      "شرح معاملة Kafka: كتابة متعددة الأقسام وتثبيت إزاحات ذريًا.",
      "ضبط isolation.level=read_committed عند المستهلك القارئ للمعاملات.",
      "تمييز ضمان داخل Kafka من أثر خارجي يحتاج مفتاح عدم تكرار.",
      "محاكاة معاملة تُجهض فلا يرى المستهلك نصفها.",
    ],
    objectivesEn: [
      "Define at-most-once, at-least-once, and exactly-once with payment examples.",
      "Explain a Kafka transaction: multi-partition writes and offset commits atomically.",
      "Set isolation.level=read_committed on a transaction-reading consumer.",
      "Distinguish in-Kafka guarantees from external effects needing idempotency keys.",
      "Simulate an aborted transaction whose half a consumer never sees.",
    ],
    explanationAr: [
      "كل نظام رسائل يعدك بواحد من ثلاثة: على الأكثر مرة (At-Most-Once) قد تضيع الرسالة لكن لا تتكرر، كقياس حرارة تافه. على الأقل مرة (At-Least-Once) لا تضيع لكن قد تتكرر، وهو اختيار معظم الأنظمة الجادة مع أثر عديم التكرار. مرة واحدة بالضبط (Exactly-Once) لا فقد ولا تكرار في الأثر، وهو الأصعب والأغلى. لاحظ الصياغة الدقيقة: الضمان عن أثر المعالجة لا عن عدد مرات وصول الرسالة فيزيائيًا؛ رسالة تصل مرتين وتُعالج مرة واحدة الأثر تحقق مرة واحدة بالضبط عمليًا.",
      "داخل Kafka، المعاملات (Transactions) تجعل كتابات لموضوعات وأقسام متعددة وتثبيت إزاحات المستهلك عملية ذرية واحدة: الكل يظهر أو لا شيء. منتج معاملاتي بمعرف معاملاتي ثابت (transactional.id) يبدأ معاملة، يكتب نتائج، يضمّن إزاحات الإدخال، ثم يثبّت أو يُجهض. ومستهلك بـisolation.level=read_committed لا يرى رسائل معاملات لم تُثبّت أو أُجهضت. هكذا يتحقق نمط «اقرأ-عالج-اكتب» (Read-Process-Write) مرة واحدة بالضبط داخل حدود Kafka: تحويل تدفق لتدفق دون فقد أو تكرار حتى مع موت المعالج منتصف العمل.",
      "الحد الصادق: معاملة Kafka لا تشمل قاعدة بياناتك الخارجية أو بوابة دفع أو بريدًا مرسلًا. إن كتبت في PostgreSQL ثم متّ قبل تثبيت معاملة Kafka، ستُعاد الرسالة ويتكرر أثر قاعدة البيانات ما لم يحمِه قيد فريد بمفتاح عدم تكرار. النمط الإنتاجي الناضج مركّب: معاملات Kafka داخل حدودها، ومفاتيح عدم تكرار وقيود فريدة عند كل نظام خارجي، وتصميم كل أثر ليكون آمنًا عند التكرار. من يعدك بمرة واحدة بالضبط عبر أنظمة مستقلة بلا هذه الطبقات يبيعك وهمًا.",
      "المعاملات لها ثمن: تأخير إضافي حتى تثبيت المعاملة يراه قراء read_committed، وتعقيد تشغيلي بمعرفات معاملاتية يجب ثباتها وعدم مشاركتها بين نسختين حيتين. لا تستخدمها حيث على الأقل مرة مع أثر عديم التكرار يكفي — وهو غالب الحالات — واستخدمها حيث تحويل تدفق لتدفق مالي أو محاسبي يبرر كلفتها. الهندسة اختيار ضمان مناسب لا أقصى ضمان ممكن.",
    ],
    explanationEn: [
      "Every messaging system promises one of three: at-most-once may lose but never duplicate, like a trivial temperature reading. At-least-once never loses but may duplicate, the choice of most serious systems paired with idempotent effect. Exactly-once means no loss and no duplicated effect, the hardest and costliest. Note the precise wording: the guarantee is about processing effect, not physical delivery count; a message arriving twice but taking effect once achieves exactly-once in practice.",
      "Inside Kafka, transactions make writes to multiple topics/partitions plus consumer offset commits one atomic unit: all appear or none. A transactional producer with a stable transactional.id begins a transaction, writes results, includes input offsets, then commits or aborts. A consumer with isolation.level=read_committed never sees messages from uncommitted or aborted transactions. Thus read-process-write achieves exactly-once within Kafka's borders: stream-to-stream transformation without loss or duplication even if the processor dies mid-work.",
      "The honest limit: a Kafka transaction does not include your external database, payment gateway, or sent email. Write to PostgreSQL then die before committing the Kafka transaction, and the message repeats, duplicating the database effect unless a unique idempotency-key constraint guards it. The mature production pattern is composite: Kafka transactions inside their borders, idempotency keys and unique constraints at every external system, and every effect designed safe under repetition. Whoever promises exactly-once across independent systems without these layers is selling illusion.",
      "Transactions have a price: extra latency until commit for read_committed readers, and operational complexity with transactional IDs that must be stable and never shared by two live instances. Do not use them where at-least-once with idempotent effect suffices — most cases — and use them where financial or accounting stream-to-stream transformation justifies the cost. Engineering is choosing a fitting guarantee, not the maximum possible.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة: معاملة مجهضة لا يرى المستهلك نصفها",
          en: "Simulation: an aborted transaction whose half is never seen",
        },
        paragraphs: {
          ar: [
            "معالج يقرأ دفعة ويكتب نتيجتين في معاملة ثم يموت قبل التثبيت. قارئ read_committed يرى لا شيء من المعاملة المجهضة، فيعيد المعالج العمل نظيفًا بلا نصف أثر.",
          ],
          en: [
            "A processor reads a batch, writes two results in a transaction, then dies before commit. A read_committed reader sees nothing of the aborted transaction, so the processor redoes work cleanly with no half effect.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# معاملة: كتابات غير مثبتة غير مرئية لقارئ read_committed\nlog = []\npending = []\ndef write_in_tx(msg):\n    pending.append(msg)\ndef commit_tx():\n    log.extend(pending); pending.clear()\ndef abort_tx():\n    pending.clear()\nwrite_in_tx("balance-A:-100")\nwrite_in_tx("balance-B:+100")\nabort_tx()  # مات المعالج قبل التثبيت\nprint("visible after abort:", log)\nwrite_in_tx("balance-A:-100")\nwrite_in_tx("balance-B:+100")\ncommit_tx()\nprint("visible after commit:", log)',
          explanation: {
            ar: "الكتابات المعلقة لا تظهر إلا بالتثبيت كاملة معًا. الإجهاض يمحو النصفين فلا حساب خُصم دون إيداع مقابل. في Kafka الحقيقي علامات تثبيت وإجهاض في السجل ومرشح قراءة عند المستهلك يحققان هذا.",
            en: "Pending writes appear only on commit, together. Abort erases both halves so no account is debited without matching credit. In real Kafka, commit/abort markers in the log plus a consumer read filter achieve this.",
          },
          expectedOutput:
            "visible after abort: []\nvisible after commit: ['balance-A:-100', 'balance-B:+100']",
        },
      },
      {
        title: {
          ar: "إعدادات منتج ومستهلك معاملاتيين",
          en: "Transactional producer and consumer settings",
        },
        paragraphs: {
          ar: [
            "المنتج يحتاج معرفًا معاملاتيًا ثابتًا لكل نسخة منطقية وعدم تكرار مفعّلًا؛ المستهلك يحتاج read_committed وتثبيتًا يدويًا لأن الإزاحات تُضمّن في المعاملة. الإعدادات نموذج موثق الشكل لا اتصال فعلي هنا.",
          ],
          en: [
            "The producer needs a stable transactional ID per logical instance and idempotence on; the consumer needs read_committed and manual commit because offsets join the transaction. Documented-shape settings, no live connection here.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# إعدادات معاملاتية (نموذج موثق الشكل)\nproducer = {\n    "transactional.id": "billing-processor-1",\n    "enable.idempotence": True,\n    "acks": "all",\n}\nconsumer = {\n    "group.id": "billing",\n    "isolation.level": "read_committed",\n    "enable.auto.commit": False,\n}\nprint("producer:", producer)\nprint("consumer:", consumer)',
          explanation: {
            ar: "معرف المعاملة ثابت عبر إعادة التشغيل ليتعرف Kafka على النسخة نفسها ويجهض معاملاتها القديمة المعلقة. مشاركة المعرف نفسه بين نسختين حيتين تطرد إحداهما الأخرى — سلوك مقصود للحماية.",
            en: "The transactional ID is stable across restarts so Kafka recognises the same instance and aborts its old pending transactions. Sharing one ID between two live instances fences one out — intended protective behaviour.",
          },
          expectedOutput:
            "producer: {'transactional.id': 'billing-processor-1', 'enable.idempotence': True, 'acks': 'all'}\nconsumer: {'group.id': 'billing', 'isolation.level': 'read_committed', 'enable.auto.commit': False}",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "مرة واحدة بالضبط حدودها Kafka",
            en: "Exactly-once stops at Kafka's border",
          },
          body: {
            ar: "معاملة Kafka لا تثبّت قاعدة بياناتك الخارجية معها. كل أثر خارجي يحتاج مفتاح عدم تكرار وقيدًا فريدًا، مهما كانت معاملاتك الداخلية مثالية.",
            en: "A Kafka transaction does not commit your external database with it. Every external effect needs an idempotency key and unique constraint, however perfect your internal transactions.",
          },
        },
      },
      {
        title: {
          ar: "قرار ضمان بحسب الأثر",
          en: "Guarantee decision by effect",
        },
        paragraphs: {
          ar: [
            "قياس تافه: على الأكثر مرة. فوترة بقاعدة بيانات: على الأقل مرة مع قيد فريد. تحويل تدفق محاسبي داخل Kafka: معاملات مرة واحدة بالضبط. اختر أرخص ضمان يحمي الأثر الحقيقي، ووثق أين ينتهي ضمانك وأين تبدأ طبقة الحماية التالية.",
          ],
          en: [
            "Trivial measurement: at-most-once. Billing into a database: at-least-once with a unique constraint. Accounting stream transformation inside Kafka: exactly-once transactions. Choose the cheapest guarantee protecting the real effect, and document where your guarantee ends and the next protective layer begins.",
          ],
        },
        table: {
          title: {
            ar: "قرار ضمان التسليم",
            en: "Delivery-guarantee decision",
          },
          headers: {
            ar: ["الأثر", "الضمان", "الحماية"],
            en: ["Effect", "Guarantee", "Protection"],
          },
          rows: [
            {
              cellsAr: [
                "قياس حرارة كل ثانية",
                "على الأكثر مرة",
                "لا حماية، الفقد تافه",
              ],
              cellsEn: [
                "Per-second temperature",
                "At-most-once",
                "None, loss is trivial",
              ],
            },
            {
              cellsAr: [
                "فوترة في قاعدة بيانات",
                "على الأقل مرة",
                "قيد فريد بمفتاح عدم تكرار",
              ],
              cellsEn: [
                "Billing into a database",
                "At-least-once",
                "Unique idempotency-key constraint",
              ],
            },
            {
              cellsAr: [
                "تحويل تدفق محاسبي داخل Kafka",
                "مرة واحدة بالضبط",
                "معاملات + read_committed",
              ],
              cellsEn: [
                "Accounting stream transform in Kafka",
                "Exactly-once",
                "Transactions + read_committed",
              ],
            },
            {
              cellsAr: [
                "إرسال بريد للعميل",
                "على الأقل مرة بحذر",
                "مفتاح عدم تكرار عند مزود البريد إن أمكن",
              ],
              cellsEn: [
                "Sending customer email",
                "At-least-once carefully",
                "Idempotency key at mail provider if possible",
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
          ar: "read_uncommitted يرى المجهض",
          en: "read_uncommitted sees aborted data",
        },
        body: {
          ar: "مستهلك بالإعداد الافتراضي قد يقرأ رسائل معاملة ستُجهض لاحقًا فيبني أثرًا على وهم؛ قراء المعاملات يحتاجون read_committed صراحة.",
          en: "A default consumer may read messages of a transaction later aborted, building effects on illusion; transaction readers need read_committed explicitly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "معرف معاملاتي مشترك يطرد النسخ",
          en: "Shared transactional ID fences instances",
        },
        body: {
          ar: "نسختان حيتان بالمعرف نفسه: الأحدث تطرد الأقدم قصدًا. امنح كل نسخة منطقية معرفًا ثابتًا خاصًا بها.",
          en: "Two live instances with one ID: the newer fences the older by design. Give each logical instance its own stable ID.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "المعاملة المفتوحة طويلًا تحجب القراء",
          en: "Long-open transactions block readers",
        },
        body: {
          ar: "قارئ read_committed ينتظر حسم أقدم معاملة مفتوحة في القسم؛ أبقِ المعاملات قصيرة وحاسمة بسرعة.",
          en: "A read_committed reader waits for the oldest open transaction in a partition to resolve; keep transactions short and decisive.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ضمان لكل أثر",
          en: "Exercise: guarantee per effect",
        },
        prompt: {
          ar: "اختر ضمانًا وحماية: عدّ نقرات إعلانية للفوترة، تحديث مخزون، تنبيه حرارة، تحويل أرصدة داخل Kafka.",
          en: "Choose guarantee and protection: counting ad clicks for billing, inventory update, temperature alert, balance transfer inside Kafka.",
        },
        requirements: {
          ar: ["ضمان وحماية لكل حالة.", "تعليل بكلفة الفقد والتكرار."],
          en: [
            "Guarantee and protection per case.",
            "Reasoning by loss and duplication cost.",
          ],
        },
        hint: {
          ar: "المال لا يحتمل فقدًا ولا تكرار أثر.",
          en: "Money tolerates neither loss nor duplicated effect.",
        },
        solution: {
          language: "python",
          code: '# ضمان مشتق من كلفة الأثر\nchoices = {\n    "ad clicks billing": "at-least-once + unique key",\n    "inventory update": "at-least-once + idempotent update",\n    "temperature alert": "at-most-once ok",\n    "balance transfer in Kafka": "exactly-once transactions",\n}\nfor effect, guarantee in choices.items():\n    print(effect, "->", guarantee)',
          explanation: {
            ar: "كل أثر مالي محمي بطبقة عدم تكرار أو معاملة.",
            en: "Every financial effect is guarded by idempotency or transaction.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أين ينكسر الضمان؟",
          en: "Exercise: where does the guarantee break?",
        },
        prompt: {
          ar: "معالج معاملاتي يكتب نتيجة في Kafka وقيدًا في PostgreSQL ثم يموت قبل تثبيت المعاملة. اشرح ما يتكرر وما لا يتكرر وكيف تحمي قيد قاعدة البيانات.",
          en: "A transactional processor writes a result to Kafka and a row to PostgreSQL, then dies before committing. Explain what repeats, what does not, and how to protect the database row.",
        },
        requirements: {
          ar: [
            "تمييز داخل Kafka من خارجها.",
            "حماية محددة لقيد قاعدة البيانات.",
          ],
          en: [
            "Distinguish inside vs outside Kafka.",
            "Specific protection for the database row.",
          ],
        },
        hint: {
          ar: "معاملة Kafka لا تشمل PostgreSQL.",
          en: "A Kafka transaction does not include PostgreSQL.",
        },
        solution: {
          language: "python",
          code: '# حدود المعاملة: خارج Kafka يحتاج قيدًا فريدًا\nseen = set()\ndef apply(order_id):\n    if order_id in seen:\n        print(order_id, "duplicate blocked by unique key")\n    else:\n        seen.add(order_id)\n        print(order_id, "applied once")\napply("order:42")\napply("order:42")  # إعادة بعد موت قبل التثبيت',
          explanation: {
            ar: "القيد الفريد يجعل إعادة المعالجة آمنة رغم تكرار الرسالة.",
            en: "The unique constraint makes reprocessing safe despite message repetition.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الضمان عن أثر المعالجة لا عدد مرات الوصول الفيزيائي.",
      "على الأقل مرة مع أثر عديم التكرار اختيار معظم الأنظمة الجادة.",
      "معاملات Kafka ذرية داخل حدودها: كتابات وإزاحات معًا أو لا شيء.",
      "read_committed شرط لرؤية نتائج المعاملات المثبتة فقط.",
      "كل أثر خارجي يحتاج مفتاح عدم تكرار وقيدًا فريدًا.",
      "اختر أرخص ضمان يحمي الأثر، لا أقصى ضمان ممكن.",
    ],
    takeawaysEn: [
      "The guarantee is about processing effect, not physical delivery count.",
      "At-least-once with idempotent effect is most serious systems' choice.",
      "Kafka transactions are atomic inside their borders: writes and offsets together or nothing.",
      "read_committed is required to see only committed transaction results.",
      "Every external effect needs an idempotency key and unique constraint.",
      "Choose the cheapest guarantee protecting the effect, not the maximum possible.",
    ],
    glossary: [
      {
        term: "على الأكثر مرة (At-Most-Once)",
        definition: {
          ar: "قد تضيع الرسالة ولا تتكرر أبدًا.",
          en: "Message may be lost, never duplicated.",
        },
      },
      {
        term: "على الأقل مرة (At-Least-Once)",
        definition: {
          ar: "لا تضيع الرسالة وقد تتكرر.",
          en: "Message never lost, may duplicate.",
        },
      },
      {
        term: "مرة واحدة بالضبط (Exactly-Once)",
        definition: {
          ar: "لا فقد ولا تكرار في أثر المعالجة.",
          en: "No loss and no duplicated processing effect.",
        },
      },
      {
        term: "المعاملة (Transaction)",
        definition: {
          ar: "كتابات وإزاحات ذرية: الكل أو لا شيء.",
          en: "Atomic writes and offsets: all or nothing.",
        },
      },
      {
        term: "الإجهاض (Abort)",
        definition: {
          ar: "إلغاء معاملة فلا تظهر كتاباتها للقراء الملتزمين.",
          en: "Cancelling a transaction so its writes never appear to committed readers.",
        },
      },
      {
        term: "الطرد بالمعرف (Fencing)",
        definition: {
          ar: "إخراج نسخة قديمة بمعرف معاملاتي نفسه حمايةً.",
          en: "Expelling an old instance sharing a transactional ID, protectively.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# معاملة مجهضة غير مرئية، مثبتة مرئية كاملة\nlog=[]; pending=['debit:-100','credit:+100']\npending.clear(); print('after abort visible:',log)\nlog.extend(['debit:-100','credit:+100']); print('after commit visible:',log)",
    quiz: [
      {
        questionAr:
          "معالج كتب في PostgreSQL ومات قبل تثبيت معاملة Kafka. عند الإعادة؟",
        questionEn:
          "Processor wrote to PostgreSQL and died before Kafka commit. On retry?",
        optionsAr: [
          "يتراجع قيد قاعدة البيانات تلقائيًا بصرف النظر عن حساسية البيانات وكلفتها التشغيلية",
          "تتكرر المعالجة فيحتاج القيد قيدًا فريدًا",
          "تضيع الرسالة نهائيًا بلا أثر",
          "تُحذف قاعدة البيانات كلها",
        ],
        optionsEn: [
          "The database row rolls back automatically regardless of data sensitivity and operating cost",
          "Processing repeats, so the row needs a unique constraint",
          "The message is lost with no effect",
          "The whole database is deleted",
        ],
        answer: 1,
        explanationAr: "معاملة Kafka لا تشمل الأنظمة الخارجية.",
        explanationEn: "Kafka transactions do not include external systems.",
      },
      {
        questionAr: "مستهلك يقرأ نتائج معاملات ويجب ألا يرى مجهضًا. الإعداد؟",
        questionEn:
          "Consumer reads transaction results and must not see aborted data. Setting?",
        optionsAr: [
          "enable.auto.commit=true",
          "acks=all عند المستهلك",
          "isolation.level=read_committed",
          "linger.ms=0 عند المستهلك دون حاجة لأي ضبط أو مراقبة لاحقة",
        ],
        optionsEn: [
          "enable.auto.commit=true",
          "acks=all on the consumer",
          "isolation.level=read_committed",
          "linger.ms=0 on the consumer with no need for any later tuning or monitoring",
        ],
        answer: 2,
        explanationAr: "read_committed يرشح غير المثبت والمجهض.",
        explanationEn: "read_committed filters uncommitted and aborted data.",
      },
      {
        questionAr: "أي وصف أدق لمرة واحدة بالضبط؟",
        questionEn: "Which best describes exactly-once?",
        optionsAr: [
          "الرسالة تصل فيزيائيًا مرة واحدة حتمًا",
          "لا رسائل تُرسل إطلاقًا",
          "كل مستهلك يقرأ بسرعة واحدة",
          "لا فقد ولا تكرار في أثر المعالجة",
        ],
        optionsEn: [
          "The message physically arrives exactly once guaranteed",
          "No messages are sent at all",
          "Every consumer reads at one speed",
          "No loss and no duplicated processing effect",
        ],
        answer: 3,
        explanationAr: "الضمان عن الأثر لا عن عدد مرات الوصول.",
        explanationEn: "The guarantee concerns effect, not delivery count.",
      },
      {
        questionAr: "نسختان حيتان تشتركان transactional.id نفسه. النتيجة؟",
        questionEn: "Two live instances share one transactional.id. Result?",
        optionsAr: [
          "الأحدث تطرد الأقدم حمايةً من التعارض",
          "يعملان معًا بلا أي أثر في جميع الحالات دون أي استثناء يذكر",
          "تتضاعف سرعة المعاملات",
          "يُحذف الموضوع المكتوب فيه",
        ],
        optionsEn: [
          "The newer fences the older against conflict",
          "Both work together with no effect in all cases without any exception worth mentioning",
          "Transaction speed doubles",
          "The written topic is deleted",
        ],
        answer: 0,
        explanationAr: "الطرد بالمعرف سلوك حماية مقصود.",
        explanationEn: "Fencing by ID is intended protective behaviour.",
      },
    ],
  },
  {
    slug: "schema-registry-avro-evolution",
    titleAr:
      "سجل المخططات (Schema Registry) وAvro وتطور المخطط (Schema Evolution)",
    titleEn: "Schema Registry, Avro, and schema evolution",
    summaryAr:
      "لماذا JSON الحر بين فرق كثيرة وصفة كسر صامت، وكيف يفرض سجل المخططات عقدًا مرقّمًا، وقواعد توافق تتيح تغيير المخطط دون كسر منتجين ومستهلكين قدامى.",
    summaryEn:
      "Why free-form JSON across many teams is a recipe for silent breakage, how Schema Registry enforces a versioned contract, and compatibility rules letting schemas change without breaking old producers and consumers.",
    duration: "85 دقيقة",
    source:
      "https://docs.confluent.io/platform/current/schema-registry/index.html",
    prerequisitesAr: [
      "المنتجون والمستهلكون والموضوعات.",
      "فكرة JSON وحقول البيانات وأنواعها.",
    ],
    prerequisitesEn: [
      "Producers, consumers, and topics.",
      "The idea of JSON, data fields, and types.",
    ],
    objectivesAr: [
      "شرح مشكلة غياب العقد بين منتج ومستهلك مستقلين.",
      "وصف Avro ومخططه الثنائي المدمج ومعرف المخطط في الرسالة.",
      "تمييز توافق خلفي وأمامي وكامل وقواعد إضافة وحذف الحقول.",
      "تسجيل مخطط وفحص توافقه قبل النشر في خط إنتاج.",
      "محاكاة قارئ قديم يقرأ رسالة بمخطط أحدث بأمان.",
    ],
    objectivesEn: [
      "Explain the missing-contract problem between independent producer and consumer.",
      "Describe Avro, its compact binary form, and schema ID in the message.",
      "Distinguish backward, forward, and full compatibility and field add/remove rules.",
      "Register a schema and check compatibility before deploying in a pipeline.",
      "Simulate an old reader safely reading a newer-schema message.",
    ],
    explanationAr: [
      'منتج يرسل JSON حرًا: {"amount": 250}. غدًا يغير فريق المنتج الحقل إلى amount_cents أو يجعله نصًا، فينكسر كل مستهلك بصمت أو يقرأ صفرًا. المشكلة ليست JSON بل غياب عقد (Contract) مرقّم يفحص التغيير قبل وصوله للإنتاج. كلما كثرت الفرق والموضوعات صار العقد ضرورة هندسية لا ترف توثيق، لأن منتجًا واحدًا قد يخدم عشرين مستهلكًا لا يعرفهم.',
      "سجل المخططات (Schema Registry) خدمة تحفظ مخططات كل موضوع مرقّمة الإصدارات، ويفحص المنتج مخططه عند التسجيل: إن كسر قواعد التوافق رُفض قبل أن يرسل رسالة واحدة. صيغة Avro شائعة معه: مخطط JSON يصف الحقول وأنواعها، ورسائل ثنائية مدمجة صغيرة لا تحمل أسماء الحقول كل مرة بل معرف مخطط (Schema ID) صغيرًا في مقدمتها، فيجلبه المستهلك من السجل ويفك الرسالة. بدائل كـProtobuf وJSON Schema مدعومة أيضًا؛ المبدأ واحد: عقد مرقّم مفحوص.",
      "التوافق (Compatibility) اتجاهات: خلفي (Backward) مستهلك جديد يقرأ رسائل قديمة — إضافة حقل بقيمة افتراضية آمنة. أمامي (Forward) مستهلك قديم يقرأ رسائل جديدة — حذف حقل آمن نسبيًا إن لم يعتمد عليه القديم. كامل (Full) الاتجاهان معًا وهو الأأمن لفرق تنشر بلا تنسيق. قواعد عملية: أضف حقولًا اختيارية بقيم افتراضية، لا تعيد تسمية حقل ولا تغير نوعه، ولا تحذف حقلًا يعتمد عليه قارئ قائم. تغيير كاسر حقيقي؟ موضوع جديد بإصدار جديد وخطة هجرة، لا كسر صامت في الموضوع نفسه.",
      "العقد يحتاج حوكمة: من يملك مخطط كل موضوع؟ مراجعة تغييرات المخطط كمراجعة كود في طلبات دمج، وفحص توافق آلي في خط الإنتاج المستمر (CI) قبل النشر، وتنبيه عند رفض تسجيل. وسمّ الحقول بمعنى عمل واضح ووحدات صريحة amount_cents لا amount غامض، ووثق كل حقل في المخطط نفسه. المخطط الجيد وثيقة واجهة برمجية (API) لأحداثك، يعامل بجدية واجهات HTTP نفسها.",
    ],
    explanationEn: [
      'A producer sends free-form JSON: {"amount": 250}. Tomorrow its team renames the field to amount_cents or makes it a string, and every consumer breaks silently or reads zero. The problem is not JSON but the missing versioned contract that checks change before production. The more teams and topics, the more the contract is an engineering necessity, not documentation luxury, because one producer may serve twenty consumers it does not know.',
      "Schema Registry is a service storing each topic's schemas versioned; the producer's schema is checked at registration: if it breaks compatibility rules it is rejected before sending one message. Avro is a common format with it: a JSON schema describing fields and types, and compact binary messages not carrying field names each time but a small schema ID in their header, which the consumer fetches from the registry to decode. Alternatives like Protobuf and JSON Schema are also supported; the principle is one: a checked, versioned contract.",
      "Compatibility has directions: backward means a new consumer reads old messages — adding a field with a default is safe. Forward means an old consumer reads new messages — removing a field is relatively safe if the old reader does not depend on it. Full is both directions, safest for teams deploying uncoordinated. Practical rules: add optional fields with defaults, never rename a field or change its type, never remove a field an existing reader depends on. A truly breaking change? A new versioned topic with a migration plan, not silent breakage in the same topic.",
      "The contract needs governance: who owns each topic's schema? Review schema changes like code in merge requests, automated compatibility checks in CI before deployment, alerts on rejected registration. Name fields with clear business meaning and explicit units — amount_cents, not ambiguous amount — and document each field in the schema itself. A good schema is API documentation for your events, treated with the same seriousness as HTTP APIs.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة: قارئ قديم يقرأ مخططًا أحدث بحقل مضاف",
          en: "Simulation: old reader reads newer schema with an added field",
        },
        paragraphs: {
          ar: [
            "إصدار أول فيه معرف ومبلغ، وإصدار ثانٍ يضيف عملة بقيمة افتراضية. قارئ قديم يتجاهل الحقل الجديد، وقارئ جديد يقرأ رسالة قديمة فيملأ الافتراضي. هذا هو التوافق الكامل عمليًا.",
          ],
          en: [
            "Version one has ID and amount; version two adds currency with a default. An old reader ignores the new field; a new reader reading an old message fills the default. That is full compatibility in practice.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تطور مخطط آمن: حقل مضاف بقيمة افتراضية\nold_msg = {"order_id": 42, "amount_cents": 25000}\nnew_msg = {"order_id": 43, "amount_cents": 9900, "currency": "EGP"}\ndef read_old(msg):\n    return msg["order_id"], msg["amount_cents"]  # يتجاهل الجديد\ndef read_new(msg):\n    return msg["order_id"], msg.get("currency", "EGP")  # افتراضي للقديم\nprint("old reader on new msg:", read_old(new_msg))\nprint("new reader on old msg:", read_new(old_msg))',
          explanation: {
            ar: "إضافة حقل اختياري بقيمة افتراضية لا تكسر أي اتجاه. لو غيّرنا نوع amount_cents لنص أو حذفناه لانكسر قارئ ما، ولرفض سجل المخططات التسجيل بقواعد التوافق المضبوطة.",
            en: "Adding an optional field with a default breaks neither direction. Changing amount_cents to a string or removing it would break some reader, and Schema Registry would reject registration under configured compatibility rules.",
          },
          expectedOutput:
            "old reader on new msg: (43, 9900)\nnew reader on old msg: (42, 'EGP')",
        },
      },
      {
        title: {
          ar: "مخطط Avro لحدث طلب",
          en: "An Avro schema for an order event",
        },
        paragraphs: {
          ar: [
            "مخطط Avro يصف الحقول وأنواعها وقيمها الافتراضية وتوثيقها. هذا النص هو العقد الذي يسجل في السجل ويفحص توافقه؛ الرسائل الثنائية نفسها لا تحمل أسماء الحقول.",
          ],
          en: [
            "An Avro schema describes fields, types, defaults, and documentation. This text is the contract registered and compatibility-checked; binary messages themselves do not carry field names.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "type": "record",\n  "name": "OrderCreated",\n  "namespace": "academy.sanad.orders",\n  "doc": "حدث إنشاء طلب - المبلغ بالقرش لتجنب كسور العملة",\n  "fields": [\n    {"name": "order_id", "type": "long"},\n    {"name": "customer_id", "type": "string"},\n    {"name": "amount_cents", "type": "long"},\n    {"name": "currency", "type": "string", "default": "EGP"}\n  ]\n}',
          explanation: {
            ar: "لاحظ amount_cents بوحدة صريحة ونوع long للأموال لا double كسري، وحقل currency بقيمة افتراضية يتيح إضافته بأمان. التوثيق داخل المخطط يصل كل مستهلك.",
            en: "Note amount_cents with explicit unit and long type for money, not fractional double, and currency with a default enabling safe addition. Documentation inside the schema reaches every consumer.",
          },
          expectedOutput:
            "(schema registered as orders-value version 2, compatibility check passed)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "المخرج أعلاه توضيحي",
            en: "The output above is illustrative",
          },
          body: {
            ar: "تسجيل مخطط فعلي يحتاج خدمة سجل مخططات عاملة غير متوفرة هنا؛ صيغة المخطط حقيقية من مواصفة Avro، ونتيجة التسجيل موصوفة لا مشغّلة. محاكاة Python قبلها مشغّلة فعليًا بمخرجات حرفية.",
            en: "Real schema registration needs a running Schema Registry unavailable here; the schema format is real from the Avro specification, and the registration result is described, not run. The Python simulation before it is actually run with literal output.",
          },
        },
      },
      {
        title: {
          ar: "قرار توافق بحسب تنسيق النشر",
          en: "Compatibility decision by deployment coordination",
        },
        paragraphs: {
          ar: [
            "فريق واحد ينشر منتجًا ومستهلكين معًا قد يكفيه توافق خلفي. فرق كثيرة تنشر مستقلة تحتاج توافقًا كاملًا. وتغيير كاسر لا مفر منه يعني موضوعًا جديدًا بإصدار صريح في الاسم وخطة هجرة بمستهلكين يقرؤون القديم والجديد فترة انتقال.",
          ],
          en: [
            "One team deploying producer and consumers together may manage with backward compatibility. Many teams deploying independently need full compatibility. An unavoidable breaking change means a new topic with explicit version in its name and a migration plan with consumers reading old and new during transition.",
          ],
        },
        table: {
          title: {
            ar: "قرار مستوى التوافق",
            en: "Compatibility-level decision",
          },
          headers: {
            ar: ["الوضع", "المستوى", "المبرر"],
            en: ["Situation", "Level", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "فريق واحد نشر منسق",
                "خلفي Backward",
                "المستهلك الجديد يقرأ القديم أولًا",
              ],
              cellsEn: [
                "One team, coordinated deploy",
                "Backward",
                "New consumer reads old first",
              ],
            },
            {
              cellsAr: [
                "فرق مستقلة كثيرة",
                "كامل Full",
                "أي اتجاه نشر آمن بلا تنسيق",
              ],
              cellsEn: [
                "Many independent teams",
                "Full",
                "Any deploy direction safe uncoordinated",
              ],
            },
            {
              cellsAr: [
                "تغيير كاسر لا مفر منه",
                "موضوع جديد مرقّم",
                "هجرة صريحة بدل كسر صامت",
              ],
              cellsEn: [
                "Unavoidable breaking change",
                "New versioned topic",
                "Explicit migration over silent breakage",
              ],
            },
            {
              cellsAr: [
                "نموذج أولي سريع",
                "بلا سجل مؤقتًا",
                "سرعة تجربة مع دين معلن يسدد قبل الإنتاج",
              ],
              cellsEn: [
                "Fast prototype",
                "No registry temporarily",
                "Experiment speed with declared debt repaid before production",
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
          ar: "إعادة تسمية حقل كسر متنكر",
          en: "Renaming a field is disguised breakage",
        },
        body: {
          ar: "من amount إلى amount_cents حذف وإضافة معًا يكسر قراء قدامى؛ أضف الجديد واهجر القديم تدريجيًا أو أنشئ موضوعًا مرقّمًا.",
          en: "amount to amount_cents is remove-plus-add breaking old readers; add the new, deprecate the old gradually, or create a versioned topic.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أموال بنوع كسري double",
          en: "Money as fractional double",
        },
        body: {
          ar: "كسور ثنائية تقرّب المبالغ وتخلق فروق محاسبة؛ المال عدد صحيح بأصغر وحدة أو نوع عشري دقيق موثق.",
          en: "Binary fractions approximate amounts and create accounting differences; money is an integer in the smallest unit or a documented exact decimal.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "مخطط بلا مالك يتحلل",
          en: "An ownerless schema decays",
        },
        body: {
          ar: "كل موضوع يحتاج مالك مخطط يراجع التغييرات؛ بلا مالك تتراكم حقول غامضة لا يجرؤ أحد على حذفها.",
          en: "Every topic needs a schema owner reviewing changes; without one, ambiguous fields accumulate nobody dares remove.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قيّم تغييرات مخطط",
          en: "Exercise: judge schema changes",
        },
        prompt: {
          ar: "قيّم بتوافق كامل: إضافة حقل اختياري بافتراضي، حذف حقل يستخدمه مستهلك، تغيير نوع حقل من long إلى string، إضافة حقل إلزامي بلا افتراضي.",
          en: "Judge under full compatibility: adding optional field with default, removing a field a consumer uses, changing a field type long to string, adding a required field without default.",
        },
        requirements: {
          ar: ["حكم آمن/كاسر لكل تغيير.", "تعليل باتجاه القراءة المنكسر."],
          en: [
            "Safe/breaking verdict per change.",
            "Reasoning by which read direction breaks.",
          ],
        },
        hint: {
          ar: "اسأل: قارئ قديم مع رسالة جديدة، وقارئ جديد مع رسالة قديمة.",
          en: "Ask: old reader with new message, new reader with old message.",
        },
        solution: {
          language: "python",
          code: '# أحكام توافق كامل على تغييرات مخطط\nchanges = {\n    "add optional with default": "safe",\n    "remove used field": "breaking",\n    "long to string": "breaking",\n    "add required no default": "breaking",\n}\nfor change, verdict in changes.items():\n    print(change, "->", verdict)',
          explanation: {
            ar: "واحد آمن فقط؛ الباقي يكسر اتجاه قراءة ما.",
            en: "Only one safe; the rest break some read direction.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم مخطط حدث دفع",
          en: "Exercise: design a payment event schema",
        },
        prompt: {
          ar: "اكتب مخطط Avro لحدث payment-completed بحقول معرف دفع وطلب ومبلغ بقرش وعملة افتراضية ووقت حدث، مع توثيق حقل واحد على الأقل.",
          en: "Write an Avro schema for payment-completed with payment ID, order, amount in cents, default currency, and event time, documenting at least one field.",
        },
        requirements: {
          ar: [
            "أنواع مناسبة للمال والوقت.",
            "حقل اختياري واحد على الأقل بافتراضي.",
          ],
          en: [
            "Fitting types for money and time.",
            "At least one optional field with default.",
          ],
        },
        hint: {
          ar: "الوقت عدد طويل بالمللي ثانية منذ الحقبة مع نوع منطقي.",
          en: "Time as long milliseconds since epoch with a logical type.",
        },
        solution: {
          language: "python",
          code: '# مخطط دفع كقاموس Python يمثل Avro\nschema = {\n    "type": "record", "name": "PaymentCompleted",\n    "fields": [\n        {"name": "payment_id", "type": "string"},\n        {"name": "order_id", "type": "long"},\n        {"name": "amount_cents", "type": "long", "doc": "المبلغ بالقرش"},\n        {"name": "currency", "type": "string", "default": "EGP"},\n        {"name": "event_time_ms", "type": "long"},\n    ],\n}\nprint(schema["name"], "fields:", [f["name"] for f in schema["fields"]])',
          explanation: {
            ar: "عقد واضح بوحدات صريحة وحقل افتراضي قابل للتطور.",
            en: "Clear contract with explicit units and an evolvable default field.",
          },
        },
      },
    ],
    takeawaysAr: [
      "غياب العقد بين فرق مستقلة كسر صامت مؤجل.",
      "سجل المخططات يرقّم العقود ويفحص التوافق قبل الإرسال.",
      "Avro رسائل ثنائية مدمجة بمعرف مخطط في المقدمة.",
      "أضف اختياريًا بافتراضي، لا تعيد تسمية ولا تغير نوعًا.",
      "تغيير كاسر يعني موضوعًا مرقّمًا وخطة هجرة صريحة.",
      "المخطط واجهة برمجية لأحداثك: مالك ومراجعة وتوثيق.",
    ],
    takeawaysEn: [
      "Missing contracts between independent teams are deferred silent breakage.",
      "Schema Registry versions contracts and checks compatibility before sending.",
      "Avro messages are compact binary with a schema ID header.",
      "Add optional with defaults; never rename or change types.",
      "A breaking change means a versioned topic and explicit migration plan.",
      "The schema is your events' API: owner, review, documentation.",
    ],
    glossary: [
      {
        term: "المخطط (Schema)",
        definition: {
          ar: "وصف مرقّم لحقول رسالة وأنواعها.",
          en: "Versioned description of a message's fields and types.",
        },
      },
      {
        term: "سجل المخططات (Schema Registry)",
        definition: {
          ar: "خدمة تحفظ المخططات وتفحص توافقها.",
          en: "Service storing schemas and checking their compatibility.",
        },
      },
      {
        term: "Avro",
        definition: {
          ar: "صيغة تسلسل بمخطط JSON ورسائل ثنائية مدمجة.",
          en: "Serialisation format with JSON schema and compact binary messages.",
        },
      },
      {
        term: "التوافق الخلفي (Backward Compatibility)",
        definition: {
          ar: "مستهلك جديد يقرأ رسائل قديمة بأمان.",
          en: "New consumer safely reads old messages.",
        },
      },
      {
        term: "التوافق الأمامي (Forward Compatibility)",
        definition: {
          ar: "مستهلك قديم يقرأ رسائل جديدة بأمان.",
          en: "Old consumer safely reads new messages.",
        },
      },
      {
        term: "العقد (Contract)",
        definition: {
          ar: "اتفاق مرقّم مفحوص بين منتج ومستهلكين.",
          en: "Checked versioned agreement between producer and consumers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# حقل مضاف بافتراضي لا يكسر قارئًا قديمًا ولا جديدًا\nold={'order_id':42,'amount_cents':25000}\nnew={'order_id':43,'amount_cents':9900,'currency':'EGP'}\nprint('old reader:',new['order_id'],new['amount_cents'])\nprint('new reader:',old['order_id'],old.get('currency','EGP'))",
    quiz: [
      {
        questionAr:
          "منتج غيّر حقل amount إلى amount_cents بلا سجل مخططات. الخطر؟",
        questionEn:
          "Producer renames amount to amount_cents with no registry. Risk?",
        optionsAr: [
          "لا خطر، الأسماء للتوثيق فقط",
          "مستهلكون ينكسرون بصمت أو يقرؤون صفرًا",
          "يتوقف Kafka عن قبول كل الرسائل",
          "تتضاعف سرعة المستهلكين",
        ],
        optionsEn: [
          "No risk, names are documentation only",
          "Consumers break silently or read zero",
          "Kafka stops accepting all messages",
          "Consumer speed doubles",
        ],
        answer: 1,
        explanationAr: "غياب العقد يجعل الكسر صامتًا حتى يظهر في الأعمال.",
        explanationEn:
          "Missing contract makes breakage silent until it surfaces in business.",
      },
      {
        questionAr: "أي تغيير آمن بتوافق كامل؟",
        questionEn: "Which change is safe under full compatibility?",
        optionsAr: [
          "حذف حقل يعتمد عليه قارئ قائم",
          "تغيير نوع مبلغ من long إلى string",
          "إضافة حقل اختياري بقيمة افتراضية",
          "إعادة تسمية حقل موجود",
        ],
        optionsEn: [
          "Removing a field an existing reader depends on",
          "Changing amount type from long to string",
          "Adding an optional field with a default",
          "Renaming an existing field",
        ],
        answer: 2,
        explanationAr: "الإضافة الاختيارية بافتراضي آمنة في الاتجاهين.",
        explanationEn:
          "Optional addition with default is safe both directions.",
      },
      {
        questionAr: "ماذا تحمل رسالة Avro في مقدمتها بدل أسماء الحقول؟",
        questionEn:
          "What does an Avro message carry in its header instead of field names?",
        optionsAr: [
          "نسخة كاملة من المخطط نصيًا في جميع الحالات دون أي استثناء يذكر",
          "اسم المنتج وعنوانه",
          "قائمة كل المستهلكين",
          "معرف مخطط صغير يجلبه المستهلك من السجل",
        ],
        optionsEn: [
          "A full textual copy of the schema in all cases without any exception worth mentioning",
          "Producer name and address",
          "List of all consumers",
          "A small schema ID the consumer fetches from the registry",
        ],
        answer: 3,
        explanationAr: "معرف المخطط يجعل الرسائل مدمجة والعقد مركزيًا.",
        explanationEn:
          "Schema ID keeps messages compact and the contract central.",
      },
      {
        questionAr:
          "تغيير كاسر لا مفر منه في حدث يستخدمه عشرون فريقًا. الطريق الصحيح؟",
        questionEn:
          "Unavoidable breaking change in an event used by twenty teams. Right path?",
        optionsAr: [
          "موضوع جديد مرقّم وخطة هجرة معلنة",
          "تغيير صامت في الموضوع نفسه ليلًا",
          "حذف الموضوع وإعادة إنشائه فورًا",
          "إلزام كل الفرق بالنشر في اللحظة نفسها",
        ],
        optionsEn: [
          "New versioned topic with announced migration plan",
          "Silent change in the same topic at night",
          "Delete and recreate the topic immediately",
          "Force all teams to deploy at the same moment",
        ],
        answer: 0,
        explanationAr: "الهجرة الصريحة تحمي مستهلكين لا تعرفهم.",
        explanationEn: "Explicit migration protects consumers you do not know.",
      },
    ],
  },
];
