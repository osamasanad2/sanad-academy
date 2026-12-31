import type { CourseLesson } from "@/data/course-types";

export const kafkaStreamingUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "producers-acks-idempotence-batching",
    titleAr:
      "المنتجون (Producers): الإقرارات (Acks) وعدم التكرار (Idempotence) والتجميع (Batching)",
    titleEn: "Producers: acks, idempotence, and batching",
    summaryAr:
      "كيف يرسل المنتج بأمان وسرعة: مستويات الإقرار، إعادة المحاولة دون تكرار، تجميع الرسائل وضغطها، وإعدادات توازن بين التأخير والإنتاجية والمتانة.",
    summaryEn:
      "How a producer sends safely and fast: acknowledgement levels, retries without duplicates, message batching and compression, and settings balancing latency, throughput, and durability.",
    duration: "85 دقيقة",
    source: "https://kafka.apache.org/documentation/#producerconfigs",
    prerequisitesAr: [
      "الموضوعات والأقسام والمفاتيح من الدرس السابق.",
      "أساسيات Python: قواميس ودوال.",
    ],
    prerequisitesEn: [
      "Topics, partitions, and keys from the previous lesson.",
      "Python basics: dicts and functions.",
    ],
    objectivesAr: [
      "شرح acks=0/1/all وأثر كل مستوى في الفقد والتأخير.",
      "تفعيل المنتج عديم التكرار (Idempotent Producer) وفهم رقمه التسلسلي.",
      "ضبط التجميع linger.ms وحجم الدفعة والضغط لرفع الإنتاجية.",
      "اختيار إعدادات إنتاجية آمنة لمدفوعات مقابل قياسات حساسات.",
      "محاكاة إعادة محاولة مع وبدون عدم تكرار وقراءة الفرق.",
    ],
    objectivesEn: [
      "Explain acks=0/1/all and each level's effect on loss and latency.",
      "Enable the idempotent producer and understand its sequence number.",
      "Tune linger.ms, batch size, and compression for throughput.",
      "Choose safe production settings for payments vs sensor readings.",
      "Simulate retries with and without idempotence and read the difference.",
    ],
    explanationAr: [
      "المنتج لا يرسل رسالة وينسى؛ ينتظر إقرارًا (Acknowledgement) من الوسيط القائد بأن الرسالة كُتبت. إعداد acks يحدد قوة هذا الانتظار: acks=0 لا ينتظر شيئًا، أسرع ما يمكن لكن الرسالة قد تضيع بصمت إن مات الوسيط. acks=1 ينتظر كتابة القائد فقط، فإن مات القائد قبل نسخها لغيره ضاعت. acks=all ينتظر كتابة كل النسخ المتزامنة (ISR)، أبطأ قليلًا لكنه وحده يصلح لما لا يحتمل الفقد كالمدفوعات. هذه أول مقايضة مركزية في Kafka: متانة مقابل تأخير، وتختارها لكل موضوع بوعي لا بالافتراضي الأعمى.",
      "الشبكات تخطئ: قد يكتب الوسيط الرسالة ثم يضيع الإقرار فيعيد المنتج الإرسال فتتكرر الرسالة. الحل المنتج عديم التكرار (Idempotent Producer) بـenable.idempotence=true: يحصل المنتج على معرف (Producer ID) ويرقّم رسائله تسلسليًا لكل قسم، فيتعرف الوسيط على إعادة الإرسال ويرفض نسختها الثانية. النتيجة: إعادة محاولة آمنة بلا تكرار داخل جلسة المنتج الواحدة. هذا الإعداد افتراضي مفعّل في الإصدارات الحديثة، ولا سبب عمليًا لإطفائه في الإنتاج.",
      "للسرعة، لا يرسل المنتج كل رسالة وحدها بل يجمّعها دفعات (Batching): ينتظر linger.ms مللي ثانية ليملأ دفعة حتى batch.size بايت، ثم يرسلها مضغوطة إن فعّلت compression.type مثل lz4 أو zstd. التجميع يرفع الإنتاجية أضعافًا ويخفض كلفة الشبكة والقرص، وثمنه تأخير إضافي بقدر الانتظار. قياسات حساسات تتحمل 50ms تجميعًا فتكسب إنتاجية هائلة؛ تنبيه احتيال يريد linger صغيرًا. وللذاكرة المؤقتة buffer.memory حد: إن امتلأت لأن الوسطاء بطيئون، ينتظر الإرسال أو يفشل بعد max.block.ms — صمّم تطبيقك لتحمل هذا الضغط الخلفي (Backpressure) بدل الانهيار.",
      "إعدادات الإنتاج الآمنة الحديثة تجمع: acks=all، وعدم تكرار مفعّل، وإعادة محاولة كافية retries مع مهلة تسليم delivery.timeout.ms تحدد أقصى انتظار إجمالي قبل إعلان الفشل لتطبيقك. وتذكّر أن نجاح الإرسال غير متزامن: مكتبة المنتج تعطيك وعدًا مستقبليًا (Future) أو رد نداء (Callback) فيه القسم والإزاحة أو الخطأ؛ تجاهل هذا الرد يعني فقدًا صامتًا لا تعلم به. سجّل الفشل وعالجه، ولا تعتبر الرسالة مرسلة قبل إقرارها.",
    ],
    explanationEn: [
      "A producer does not send and forget; it waits for an acknowledgement from the leader broker that the message was written. The acks setting sets how strong that wait is: acks=0 waits for nothing, fastest possible but the message may vanish silently if the broker dies. acks=1 waits only for the leader's write; if the leader dies before replicating, it is lost. acks=all waits for all in-sync replicas (ISR), slightly slower but alone fit for what cannot be lost, like payments. This is Kafka's first central trade-off: durability vs latency, chosen per topic consciously, not by blind default.",
      "Networks fail: the broker may write the message then the ack is lost, so the producer retries and the message duplicates. The fix is the idempotent producer with enable.idempotence=true: the producer gets a producer ID and numbers its messages per partition, so the broker recognises a retry and rejects its second copy. Result: safe retries without duplicates within one producer session. This is on by default in modern versions, with no practical reason to disable it in production.",
      "For speed, the producer does not send each message alone but batches them: it waits linger.ms milliseconds to fill a batch up to batch.size bytes, then sends it compressed if you enable compression.type such as lz4 or zstd. Batching multiplies throughput and cuts network and disk cost, at the price of added delay equal to the wait. Sensor readings tolerate 50ms of batching and gain huge throughput; a fraud alert wants small linger. The buffer.memory has a limit: if it fills because brokers are slow, sending blocks or fails after max.block.ms — design your app to withstand this backpressure instead of crashing.",
      "Modern safe production settings combine acks=all, idempotence on, enough retries with delivery.timeout.ms bounding total wait before failure is reported to your app. Remember sending is asynchronous: the producer library gives you a future or callback carrying partition and offset or the error; ignoring it means silent loss you never learn of. Log and handle failures, and never consider a message sent before its acknowledgement.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة: إعادة محاولة بلا تكرار وبتكرار",
          en: "Simulation: retry with and without idempotence",
        },
        paragraphs: {
          ar: [
            "نحاكي وسيطًا يستلم الرسالة نفسها مرتين بسبب ضياع إقرار. بلا رقم تسلسلي تُكتب مرتين؛ وبمعرف منتج ورقم تسلسلي تُرفض الثانية. هذا بالضبط ما يفعله المنتج عديم التكرار داخل Kafka.",
          ],
          en: [
            "We simulate a broker receiving the same message twice due to a lost ack. Without a sequence number it is written twice; with producer ID and sequence the second is rejected. That is exactly what the idempotent producer does inside Kafka.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# إعادة إرسال بعد ضياع إقرار: بلا حماية ثم بحماية تسلسلية\nlog_plain = []\nfor attempt in range(2):\n    log_plain.append("pay:42")  # الوسيط لا يعرف أنها إعادة\nprint("without idempotence:", log_plain)\nlog_safe, seen = [], set()\nfor attempt in range(2):\n    seq = ("producer-7", 0)  # معرف المنتج + الرقم التسلسلي\n    if seq in seen:\n        print("duplicate rejected", seq)\n    else:\n        seen.add(seq); log_safe.append("pay:42")\nprint("with idempotence:", log_safe)',
          explanation: {
            ar: "المحاولة الثانية في الحالة الأولى رسالة مكررة سيدفعها المستهلك مرتين. في الثانية يتعرف الوسيط على الزوج (معرف، تسلسل) فيرفض التكرار ويبقى السجل نظيفًا. لاحظ أن الحماية داخل جلسة منتج واحدة؛ عبر إعادة تشغيل التطبيق نحتاج مفاتيح عدم تكرار في منطق العمل نفسه لاحقًا.",
            en: "The second attempt in the first case is a duplicate a consumer would pay twice. In the second, the broker recognises the (ID, sequence) pair and rejects the duplicate, keeping the log clean. Note protection is within one producer session; across app restarts we later need business-level idempotency keys.",
          },
          expectedOutput:
            "without idempotence: ['pay:42', 'pay:42']\nduplicate rejected ('producer-7', 0)\nwith idempotence: ['pay:42']",
        },
      },
      {
        title: {
          ar: "إعدادات منتج إنتاجية بايثونية الشكل",
          en: "Production producer settings in Python shape",
        },
        paragraphs: {
          ar: [
            "المكتبات تختلف أسماؤها (confluent-kafka وkafka-python وJava الأصلية) لكن المفاهيم واحدة. الإعدادات التالية نموذج موثق الشكل لمنتج مدفوعات: إقرار كامل، عدم تكرار، تجميع معتدل، ضغط، ومهلة تسليم. لم تُشغّل هنا لعدم وجود وسيط؛ قيمها هي الدرس.",
          ],
          en: [
            "Libraries differ in names (confluent-kafka, kafka-python, native Java) but concepts are one. These documented-shape settings model a payments producer: full acks, idempotence, moderate batching, compression, delivery timeout. Not run here for lack of a broker; the values are the lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# إعدادات منتج مدفوعات (نموذج موثق، لا اتصال فعلي هنا)\nconfig = {\n    "bootstrap.servers": "kafka1:9092,kafka2:9092",\n    "acks": "all",                      # انتظار كل النسخ المتزامنة\n    "enable.idempotence": True,         # إعادة محاولة بلا تكرار\n    "linger.ms": 5,                     # تجميع قصير يوازن التأخير\n    "batch.size": 65536,\n    "compression.type": "lz4",\n    "delivery.timeout.ms": 120000,\n}\nfor k, v in config.items():\n    print(k, "=", v)',
          explanation: {
            ar: "هذا الكود يطبع الإعدادات فقط ويعمل فعليًا؛ تمرير القاموس نفسه لمكتبة منتج حقيقية عند توفر عنقود هو خطوة الاتصال. لاحظ عنواني وسيطين في bootstrap حتى لا تكون نقطة فشل وحيدة عند بدء العميل.",
            en: "This code only prints settings and really runs; passing the same dict to a real producer library when a cluster exists is the connection step. Note two broker addresses in bootstrap so client startup has no single point of failure.",
          },
          expectedOutput:
            "bootstrap.servers = kafka1:9092,kafka2:9092\nacks = all\nenable.idempotence = True\nlinger.ms = 5\nbatch.size = 65536\ncompression.type = lz4\ndelivery.timeout.ms = 120000",
        },
        callout: {
          kind: "security",
          title: {
            ar: "لا تتجاهل رد الإرسال",
            en: "Never ignore the send callback",
          },
          body: {
            ar: "إرسال بلا متابعة الوعد أو رد النداء يعني أن فشل الشبكة أو رفض الوسيط يضيع بصمت وتظن الرسالة وصلت. اربط كل إرسال مهم بمعالجة نجاح وفشل مسجلة.",
            en: "Sending without tracking the future or callback means network failure or broker rejection vanishes silently while you believe it arrived. Bind every important send to logged success and failure handling.",
          },
        },
      },
      {
        title: {
          ar: "قرار إعدادات بحسب حساسية البيانات",
          en: "Settings decision by data sensitivity",
        },
        paragraphs: {
          ar: [
            "مدفوعات لا تحتمل فقدًا ولا تكرارًا: acks=all وعدم تكرار وتجميع صغير. قياسات حرارة كل ثانية: فقد عينة واحدة تافه والإنتاجية أهم: acks=1 أو حتى 0 وتجميع كبير وضغط قوي. نقرات تحليل: وسط بينهما. الخطأ الشائع نسخ إعدادات واحدة لكل الموضوعات؛ الصحيح تصنيف البيانات أولًا ثم اشتقاق الإعدادات.",
          ],
          en: [
            "Payments tolerate neither loss nor duplication: acks=all, idempotence, small batching. Per-second temperature readings: losing one sample is trivial and throughput matters: acks=1 or even 0, large batching, strong compression. Analytics clicks: in between. The common mistake is copying one config to all topics; the right way is classify data first, then derive settings.",
          ],
        },
        table: {
          title: {
            ar: "قرار: إعدادات منتج بحسب البيانات",
            en: "Decision: producer settings by data",
          },
          headers: {
            ar: ["البيانات", "acks والتجميع", "المبرر"],
            en: ["Data", "Acks and batching", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "مدفوعات وتحويلات",
                "acks=all، linger صغير",
                "الفقد أو التكرار خسارة مالية مباشرة",
              ],
              cellsEn: [
                "Payments and transfers",
                "acks=all, small linger",
                "Loss or duplication is direct financial harm",
              ],
            },
            {
              cellsAr: [
                "قياسات حساسات كثيفة",
                "acks=1، linger كبير + ضغط",
                "عينة ضائعة تافهة والإنتاجية هي الهدف",
              ],
              cellsEn: [
                "Dense sensor readings",
                "acks=1, large linger + compression",
                "A lost sample is trivial; throughput is the goal",
              ],
            },
            {
              cellsAr: [
                "نقرات تحليل منتج",
                "acks=all، linger متوسط",
                "دقة إحصائية مهمة والتأخير محتمل",
              ],
              cellsEn: [
                "Product analytics clicks",
                "acks=all, medium linger",
                "Statistical accuracy matters, delay tolerable",
              ],
            },
            {
              cellsAr: [
                "تنبيهات أمنية فورية",
                "acks=all، linger=0 تقريبًا",
                "كل مللي ثانية تأخير تضعف الاستجابة",
              ],
              cellsEn: [
                "Instant security alerts",
                "acks=all, linger near 0",
                "Every millisecond of delay weakens response",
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
          ar: "acks=1 ليس آمنًا للمال",
          en: "acks=1 is not safe for money",
        },
        body: {
          ar: "إن مات القائد قبل النسخ ضاعت رسائل أقرّها؛ للبيانات المالية acks=all مع نسخ كافية وحد أدنى للنسخ المتزامنة.",
          en: "If the leader dies before replicating, acknowledged messages are lost; financial data needs acks=all with enough replicas and a minimum ISR.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تجميع ضخم يقتل التأخير",
          en: "Huge batching kills latency",
        },
        body: {
          ar: "linger بمئات المللي ثانية يرفع الإنتاجية لكنه يضيف تأخيرًا لكل رسالة؛ اضبطه بحسب أقصى تأخير مقبول لا بأكبر قيمة ممكنة.",
          en: "Linger of hundreds of milliseconds raises throughput but adds delay to every message; tune it by acceptable delay, not maximum value.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "عدم التكرار حدوده جلسة المنتج",
          en: "Idempotence is bounded to the producer session",
        },
        body: {
          ar: "إعادة تشغيل التطبيق بمعرف جديد قد تعيد إرسال عملية لم تُحسم؛ الحماية الكاملة تحتاج مفتاح عدم تكرار في منطق العمل وقاعدة البيانات.",
          en: "An app restart with a new ID may resend an unresolved operation; full protection needs an idempotency key in business logic and the database.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر إعدادات لثلاثة موضوعات",
          en: "Exercise: choose settings for three topics",
        },
        prompt: {
          ar: "موضوعات: تحويلات بنكية، درجات حرارة مستودع كل ثانية، إشعارات بريد. حدد acks وlinger لكل وعلل.",
          en: "Topics: bank transfers, warehouse temperatures every second, email notifications. Set acks and linger for each and justify.",
        },
        requirements: {
          ar: ["إعدادان لكل موضوع.", "تعليل بحساسية الفقد والتأخير."],
          en: [
            "Two settings per topic.",
            "Reasoning by loss and latency sensitivity.",
          ],
        },
        hint: {
          ar: "صنف البيانات قبل الإعدادات.",
          en: "Classify data before settings.",
        },
        solution: {
          language: "python",
          code: '# إعدادات مشتقة من حساسية البيانات\nsettings = {\n    "bank-transfers": ("all", 5),\n    "warehouse-temp": ("1", 100),\n    "email-notices": ("all", 20),\n}\nfor topic, (acks, linger) in settings.items():\n    print(topic, "acks=" + acks, "linger.ms=" + str(linger))',
          explanation: {
            ar: "المال والإشعارات متانة، والحرارة إنتاجية.",
            en: "Money and notices get durability; temperature gets throughput.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب أثر التجميع",
          en: "Exercise: compute batching effect",
        },
        prompt: {
          ar: "منتج يرسل 2000 رسالة/ثانية حجم كل منها 500 بايت. بلا تجميع كم طلب شبكة؟ وبدفعات 100 رسالة كم طلبًا وحجم الدفعة؟",
          en: "A producer sends 2000 messages/sec of 500 bytes each. Without batching how many network requests? With batches of 100, how many requests and what batch size?",
        },
        requirements: {
          ar: ["أرقام قبل وبعد.", "استنتاج عن كلفة الشبكة."],
          en: ["Numbers before and after.", "Conclusion about network cost."],
        },
        hint: {
          ar: "الدفعة تجمع رسائل كثيرة في طلب واحد.",
          en: "A batch packs many messages into one request.",
        },
        solution: {
          language: "python",
          code: '# أثر التجميع في طلبات الشبكة\nrate, size, per_batch = 2000, 500, 100\nprint("requests without batching:", rate)\nprint("requests with batching:", rate // per_batch)\nprint("batch bytes:", per_batch * size)',
          explanation: {
            ar: "طلبات أقل بعشرين ضعفًا بنفس البيانات، قبل أي ضغط.",
            en: "Twenty times fewer requests for the same data, before compression.",
          },
        },
      },
    ],
    takeawaysAr: [
      "acks يحدد قوة انتظار الإقرار: 0 سرعة، 1 قائد، all متانة.",
      "المنتج عديم التكرار يجعل إعادة المحاولة آمنة برقم تسلسلي.",
      "التجميع والضغط يرفعان الإنتاجية بثمن تأخير مضبوط.",
      "إعدادات كل موضوع تُشتق من حساسية بياناته لا تُنسخ.",
      "لا تعتبر رسالة مرسلة قبل إقرارها ومعالجة رد الإرسال.",
      "امتلاء ذاكرة المنتج ضغط خلفي يجب أن يتحمله التطبيق.",
    ],
    takeawaysEn: [
      "Acks sets acknowledgement strength: 0 speed, 1 leader, all durability.",
      "The idempotent producer makes retries safe with sequence numbers.",
      "Batching and compression raise throughput at a tuned latency price.",
      "Each topic's settings derive from its data sensitivity, not copied.",
      "Never treat a message as sent before its ack and callback handling.",
      "A full producer buffer is backpressure the app must withstand.",
    ],
    glossary: [
      {
        term: "الإقرار (Acknowledgement)",
        definition: {
          ar: "تأكيد الوسيط كتابة الرسالة للمنتج.",
          en: "The broker's confirmation to the producer that a message was written.",
        },
      },
      {
        term: "عدم التكرار (Idempotence)",
        definition: {
          ar: "إعادة العملية نفسها لا تضاعف أثرها.",
          en: "Repeating the same operation does not double its effect.",
        },
      },
      {
        term: "التجميع (Batching)",
        definition: {
          ar: "جمع رسائل كثيرة في طلب إرسال واحد.",
          en: "Packing many messages into one send request.",
        },
      },
      {
        term: "الضغط الخلفي (Backpressure)",
        definition: {
          ar: "تباطؤ المنتج لأن المستقبِل أو الوسيط ممتلئ.",
          en: "Producer slowing because receiver or broker is full.",
        },
      },
      {
        term: "مهلة التسليم (Delivery Timeout)",
        definition: {
          ar: "أقصى انتظار إجمالي قبل إعلان فشل الإرسال.",
          en: "Maximum total wait before send failure is reported.",
        },
      },
      {
        term: "النسخ المتزامنة (ISR)",
        definition: {
          ar: "النسخ المواكبة للقائد التي يُنتظر إقرارها مع acks=all.",
          en: "Replicas caught up with the leader, awaited under acks=all.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# إعدادات منتج آمنة باختصار\nconfig={'acks':'all','enable.idempotence':True,'linger.ms':5,'compression.type':'lz4'}\nfor k,v in config.items(): print(k,'=',v)",
    quiz: [
      {
        questionAr: "موضوع مدفوعات لا يحتمل فقد رسالة أقرّها الوسيط. الإعداد؟",
        questionEn:
          "Payments topic cannot lose an acknowledged message. Setting?",
        optionsAr: [
          "acks=all",
          "acks=0 لأنه الأسرع دائمًا في كل الحالات",
          "acks=1 مع وسيط واحد فقط بلا نسخ",
          "إطفاء إعادة المحاولة نهائيًا",
        ],
        optionsEn: [
          "acks=all",
          "acks=0 because it is always fastest in all cases",
          "acks=1 with a single broker and no replicas",
          "Disabling retries entirely",
        ],
        answer: 0,
        explanationAr: "انتظار كل النسخ المتزامنة هو ضمان المتانة الأقوى.",
        explanationEn:
          "Waiting for all in-sync replicas is the strongest durability guarantee.",
      },
      {
        questionAr:
          "ضاع إقرار رسالة مكتوبة فأعاد المنتج عديم التكرار إرسالها. النتيجة؟",
        questionEn:
          "Ack of a written message is lost; idempotent producer retries. Result?",
        optionsAr: [
          "تُكتب نسخة ثانية حتمًا",
          "يرفض الوسيط التكرار برقمه التسلسلي",
          "يُحذف الموضوع كله احتياطًا في جميع الحالات دون أي استثناء يذكر",
          "يتوقف المنتج عن العمل نهائيًا",
        ],
        optionsEn: [
          "A second copy is written inevitably",
          "The broker rejects the duplicate by sequence number",
          "The whole topic is deleted as precaution in all cases without any exception worth mentioning",
          "The producer stops working forever",
        ],
        answer: 1,
        explanationAr: "معرف المنتج ورقمه التسلسلي يكشفان إعادة الإرسال.",
        explanationEn: "Producer ID plus sequence number exposes the retry.",
      },
      {
        questionAr: "رفع linger.ms من 0 إلى 50 أثره الأرجح؟",
        questionEn: "Raising linger.ms from 0 to 50 most likely?",
        optionsAr: [
          "تأخير أقل وإنتاجية أقل",
          "لا أثر إطلاقًا في أي شيء",
          "إنتاجية أعلى وتأخير إضافي حتى 50ms",
          "حذف الرسائل القديمة من الموضوع",
        ],
        optionsEn: [
          "Lower latency and lower throughput",
          "No effect on anything at all",
          "Higher throughput, up to 50ms added delay",
          "Old messages deleted from the topic",
        ],
        answer: 2,
        explanationAr: "انتظار التجميع يملأ دفعات أكبر بثمن تأخير.",
        explanationEn: "Batching wait fills larger batches at a latency price.",
      },
      {
        questionAr:
          "امتلأت ذاكرة المنتج المؤقتة لأن الوسطاء بطيئون. السلوك الصحيح تصميمًا؟",
        questionEn:
          "Producer buffer fills because brokers are slow. Correct design behaviour?",
        optionsAr: [
          "تجاهل الأخطاء واعتبار الكل مرسلًا دون حاجة لأي ضبط أو مراقبة لاحقة",
          "حذف الرسائل الأهم أولًا",
          "إعادة تشغيل الوسطاء من التطبيق",
          "تحمل الضغط الخلفي: انتظار أو فشل معلن معالج",
        ],
        optionsEn: [
          "Ignore errors and assume all sent with no need for any later tuning or monitoring",
          "Delete the most important messages first",
          "Restart brokers from the app",
          "Withstand backpressure: block or handled declared failure",
        ],
        answer: 3,
        explanationAr: "الضغط الخلفي إشارة تصميم لا خطأ يُخفى.",
        explanationEn: "Backpressure is a design signal, not an error to hide.",
      },
    ],
  },
  {
    slug: "consumers-groups-rebalancing-offsets",
    titleAr:
      "المستهلكون (Consumers) والمجموعات (Consumer Groups) وإعادة التوازن (Rebalancing) وتثبيت الإزاحة (Offset Commit)",
    titleEn: "Consumers, consumer groups, rebalancing, and offset commit",
    summaryAr:
      "كيف تتقاسم مجموعة مستهلكين أقسام موضوع فتتوسع القراءة، وماذا يحدث عند انضمام مستهلك أو موته، ومتى تثبّت الإزاحة حتى لا تضيع رسالة ولا تتكرر بلا داعٍ.",
    summaryEn:
      "How a consumer group shares a topic's partitions to scale reading, what happens when a consumer joins or dies, and when to commit offsets so no message is lost or needlessly repeated.",
    duration: "90 دقيقة",
    source: "https://kafka.apache.org/documentation/#consumerconfigs",
    prerequisitesAr: [
      "الأقسام والإزاحات والمفاتيح.",
      "المنتجون والإقرارات من الدرس السابق.",
    ],
    prerequisitesEn: [
      "Partitions, offsets, and keys.",
      "Producers and acks from the previous lesson.",
    ],
    objectivesAr: [
      "شرح مجموعة المستهلكين (Consumer Group) وإسناد الأقسام داخلها.",
      "تفسير إعادة التوازن (Rebalance) ومحفزاتها وكلفتها.",
      "التمييز بين التثبيت التلقائي واليدوي للإزاحة وأثر كل في الفقد والتكرار.",
      "ضبط نبض القلب ومهلة الجلسة وأقصى فاصل استطلاع بوعي.",
      "محاكاة إسناد أقسام وتثبيت إزاحة بعد المعالجة.",
    ],
    objectivesEn: [
      "Explain a consumer group and partition assignment inside it.",
      "Explain rebalancing, its triggers, and its cost.",
      "Distinguish auto vs manual offset commit and effects on loss and duplication.",
      "Tune heartbeat, session timeout, and max poll interval consciously.",
      "Simulate partition assignment and commit-after-processing.",
    ],
    explanationAr: [
      "مستهلك واحد قد لا يواكب موضوعًا ضخمًا. الحل مجموعة مستهلكين (Consumer Group): مستهلكون يشتركون في معرف مجموعة (group.id) واحد فيتقاسمون أقسام الموضوع، كل قسم لمستهلك واحد داخل المجموعة في اللحظة الواحدة. موضوع بستة أقسام ومجموعة بثلاثة مستهلكين: كل مستهلك يأخذ قسمين. ومجموعتان مختلفتان على الموضوع نفسه — فوترة وشحن مثلًا — تقرأ كل منهما الرسائل كلها مستقلة بمواضعها الخاصة. هكذا يجمع Kafka بين الطابور (تقاسم داخل المجموعة) والنشر والاشتراك (نسخ كاملة لكل مجموعة).",
      "عندما ينضم مستهلك أو يموت أو تُضاف أقسام، تحدث إعادة توازن (Rebalance): تُسحب الأقسام وتُعاد قسمتها على الأعضاء الحاليين. أثناءها تتوقف المعالجة لحظات، وإن لم تُثبّت الإزاحات قبلها أعيدت معالجة رسائل. إعادة التوازن المتكررة بسبب مستهلك بطيء يُطرد ثم يعود هي «عاصفة إعادة توازن» تشل المجموعة. أسبابها غالبًا معالجة أطول من max.poll.interval.ms فيظن المنسق المستهلك ميتًا، أو نبضات قلب (Heartbeats) متأخرة. العلاج: معالجة سريعة أو دفعات أصغر، وضبط المهل بقيم مدروسة، واستخدام إعادة التوازن التعاونية (Cooperative) الحديثة التي تنقل الأقسام تدريجيًا بلا إيقاف كامل.",
      "تثبيت الإزاحة (Offset Commit) إعلان المستهلك: «عالجت حتى هنا، أكمل من التالي عند عودتي». توقيته يحدد ضمانك: ثبّت قبل المعالجة ثم متّ، تضيع الرسالة (على الأكثر مرة). عالج ثم ثبّت ومتّ بينهما، تُعاد الرسالة (على الأقل مرة) فيجب أن تكون معالجتك عديمة التكرار الأثر. التثبيت التلقائي كل خمس ثوانٍ مريح لكنه يثبّت ما قُرئ لا ما عُولج بنجاح حتمًا. القاعدة الإنتاجية: عالج، احفظ أثرك في قاعدة بياناتك، ثم ثبّت الإزاحة يدويًا — واقبل التكرار المحتمل وعالجه بمفتاح عدم تكرار.",
      "المستهلك يسحب (Pull) لا يُدفع إليه: يستطلع (Poll) الوسيط دوريًا فيتحكم بوتيرته ويطلب دفعات بحجم يناسبه عبر max.poll.records وfetch.min.bytes. هذا السحب يمنح ضغطًا خلفيًا طبيعيًا: مستهلك بطيء يستطلع أقل فلا يغرق. وفي المقابل يجب أن يستطلع بانتظام وإلا عُدّ ميتًا. صمم حلقة الاستطلاع: استطلع، عالج دفعة محدودة بسرعة، ثبّت، كرر — ولا تضع عملًا بطيئًا غير محدود داخل الحلقة دون ضبط المهل.",
    ],
    explanationEn: [
      "One consumer may not keep up with a huge topic. The answer is a consumer group: consumers sharing one group.id split the topic's partitions, each partition assigned to one consumer in the group at a time. Six partitions and three consumers: each takes two. Two different groups on the same topic — billing and shipping, say — each read all messages independently with their own positions. Thus Kafka combines queueing (sharing inside a group) with publish-subscribe (full copy per group).",
      "When a consumer joins or dies or partitions are added, a rebalance occurs: partitions are revoked and redivided among current members. Processing pauses briefly, and uncommitted offsets mean messages are reprocessed. Frequent rebalances from a slow consumer being expelled then rejoining form a rebalance storm paralysing the group. Causes are usually processing longer than max.poll.interval.ms so the coordinator thinks the consumer dead, or late heartbeats. Fixes: faster processing or smaller batches, thoughtfully tuned timeouts, and modern cooperative rebalancing that moves partitions incrementally without a full stop.",
      "Offset commit is the consumer declaring: 'I processed up to here; resume from next when I return.' Its timing sets your guarantee: commit before processing then die, and the message is lost (at-most-once). Process then commit and die between, and the message repeats (at-least-once), so your processing must be idempotent in effect. Auto-commit every five seconds is convenient but commits what was read, not necessarily what succeeded. Production rule: process, persist your effect in your database, then commit manually — and accept possible duplicates, handling them with an idempotency key.",
      "The consumer pulls, it is not pushed to: it polls the broker periodically, controlling its pace and requesting batches sized by max.poll.records and fetch.min.bytes. Pulling gives natural backpressure: a slow consumer polls less and does not drown. In return it must poll regularly or be counted dead. Design the poll loop: poll, process a bounded batch quickly, commit, repeat — and never put unbounded slow work inside the loop without tuning timeouts.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة: إسناد أقسام وتثبيت بعد المعالجة",
          en: "Simulation: partition assignment and commit after processing",
        },
        paragraphs: {
          ar: [
            "ستة أقسام على ثلاثة مستهلكين، ثم معالجة رسائل قسم وتثبيت الإزاحة التالية بعد نجاحها. لاحظ أن التثبيت يشير للرسالة التالية لا الأخيرة المعالجة — تفصيل يخطئ فيه كثيرون.",
          ],
          en: [
            "Six partitions across three consumers, then processing a partition's messages and committing the next offset after success. Note the commit points at the next message, not the last processed — a detail many get wrong.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# إسناد أقسام على مجموعة ثم تثبيت بعد معالجة ناجحة\npartitions = list(range(6))\nconsumers = ["c1", "c2", "c3"]\nfor i, p in enumerate(partitions):\n    print(f"partition {p} -> {consumers[i % len(consumers)]}")\nlog = ["order:1", "order:2", "order:3"]\ncommitted = 0\nfor offset, msg in enumerate(log):\n    print("processed", offset, msg)\n    committed = offset + 1  # التثبيت يشير للتالية\nprint("committed offset:", committed)',
          explanation: {
            ar: "الإسناد بالتناوب نموذج مبسط لاستراتيجيات الإسناد الحقيقية. التثبيت بعد كل معالجة ناجحة بقيمة الإزاحة التالية يعني أن إعادة التشغيل تكمل من أول غير معالجة. لو متّ قبل التثبيت أعيدت آخر رسالة، فاجعل أثرها عديم التكرار.",
            en: "Round-robin assignment is a simplified model of real assignors. Committing next-offset after each successful process means restart resumes at the first unprocessed. Die before committing and the last message repeats, so make its effect idempotent.",
          },
          expectedOutput:
            "partition 0 -> c1\npartition 1 -> c2\npartition 2 -> c3\npartition 3 -> c1\npartition 4 -> c2\npartition 5 -> c3\nprocessed 0 order:1\nprocessed 1 order:2\nprocessed 2 order:3\ncommitted offset: 3",
        },
      },
      {
        title: {
          ar: "فحص مجموعة وتأخرها بـCLI",
          en: "Inspecting a group and its lag with the CLI",
        },
        paragraphs: {
          ar: [
            "أداة مجموعات المستهلكين تعرض لكل قسم: الإزاحة الحالية المثبتة، إزاحة نهاية السجل، والتأخر (Lag) الفرق بينهما. التأخر هو مؤشر صحتك الأول: صفر يعني مواكبة، ونمو مستمر يعني مستهلكين لا يواكبون الإنتاج. سنبني مراقبة كاملة عليه في درس التشغيل.",
          ],
          en: [
            "The consumer-groups tool shows per partition: current committed offset, log-end offset, and lag, the difference. Lag is your first health indicator: zero means caught up; steady growth means consumers cannot keep up with production. We build full monitoring on it in the operations lesson.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# وصف مجموعة: إزاحة حالية ونهاية سجل وتأخر (مخرجات موثقة)\nbin/kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe --group billing",
          explanation: {
            ar: "القسم 0 متأخر 15 رسالة والقسم 1 مواكب تمامًا. التأخر وحده لا يقول الزمن: 15 رسالة قد تكون ثانية أو ساعة بحسب معدل الإنتاج، لذا راقب معدل تغيره أيضًا.",
            en: "Partition 0 lags 15 messages, partition 1 is fully caught up. Lag alone does not say time: 15 messages may be a second or an hour depending on production rate, so watch its rate of change too.",
          },
          expectedOutput:
            "GROUP    TOPIC   PARTITION  CURRENT-OFFSET  LOG-END-OFFSET  LAG  CONSUMER-ID\nbilling  orders  0          145             160             15   c1\nbilling  orders  1          98              98              0    c2",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "التثبيت التلقائي يخفي الفشل",
            en: "Auto-commit hides failure",
          },
          body: {
            ar: "مع enable.auto.commit قد تُثبّت إزاحة رسالة فشلت معالجتها فلا تعود أبدًا. للمعالجة المهمة عطّله وثبّت يدويًا بعد نجاح الأثر.",
            en: "With enable.auto.commit, the offset of a failed message may be committed and never return. For important processing disable it and commit manually after the effect succeeds.",
          },
        },
      },
      {
        title: {
          ar: "قرار: توقيت التثبيت بحسب الضمان",
          en: "Decision: commit timing by guarantee",
        },
        paragraphs: {
          ar: [
            "اختر بوعي: فقد مقبول وتكرار مرفوض؟ ثبّت قبل المعالجة. فقد مرفوض وتكرار قابل للمعالجة؟ عالج ثم ثبّت مع عدم تكرار أثر. هذا الاختيار يظهر في كل نظام رسائل، وKafka يجعله بيدك صراحة بدل إخفائه.",
          ],
          en: [
            "Choose consciously: loss acceptable, duplication not? Commit before processing. Loss unacceptable, duplication handleable? Process then commit with idempotent effect. This choice appears in every messaging system; Kafka puts it explicitly in your hands.",
          ],
        },
        table: {
          title: {
            ar: "قرار توقيت تثبيت الإزاحة",
            en: "Offset-commit timing decision",
          },
          headers: {
            ar: ["التوقيت", "عند الموت", "يناسب"],
            en: ["Timing", "On death", "Fits"],
          },
          rows: [
            {
              cellsAr: [
                "قبل المعالجة",
                "تضيع الرسالة (على الأكثر مرة)",
                "قياسات تافهة الفقد",
              ],
              cellsEn: [
                "Before processing",
                "Message lost (at-most-once)",
                "Trivial-loss measurements",
              ],
            },
            {
              cellsAr: [
                "بعد المعالجة والأثر",
                "تتكرر الرسالة (على الأقل مرة)",
                "مدفوعات بأثر عديم التكرار",
              ],
              cellsEn: [
                "After processing and effect",
                "Message repeats (at-least-once)",
                "Payments with idempotent effect",
              ],
            },
            {
              cellsAr: [
                "تلقائي دوري",
                "قد يثبّت فاشلًا أو يعيد ناجحًا",
                "نماذج أولية وتحليلات متسامحة",
              ],
              cellsEn: [
                "Periodic auto-commit",
                "May commit failures or repeat successes",
                "Prototypes and tolerant analytics",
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
          ar: "مستهلكون أكثر من الأقسام هدر",
          en: "More consumers than partitions is waste",
        },
        body: {
          ar: "داخل المجموعة الواحدة، مستهلك بلا قسم خامل تمامًا؛ التوازي سقفه عدد الأقسام، فخطط الأقسام لنمو المستهلكين.",
          en: "Inside one group, a consumer with no partition is fully idle; parallelism is capped by partition count, so plan partitions for consumer growth.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "معالجة بطيئة داخل حلقة الاستطلاع تطردك",
          en: "Slow processing in the poll loop expels you",
        },
        body: {
          ar: "تجاوز max.poll.interval.ms يعني إعادة توازن وتكرار عمل وعاصفة محتملة؛ قلّل حجم الدفعة أو انقل العمل البطيء خارج الحلقة بعناية.",
          en: "Exceeding max.poll.interval.ms means rebalance, repeated work, and a possible storm; shrink batches or carefully move slow work out of the loop.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "مجموعة جديدة تبدأ من أين؟",
          en: "Where does a new group start?",
        },
        body: {
          ar: "إعداد auto.offset.reset يقرر: earliest من أول السجل أو latest من الجديد فقط؛ اختره قصدًا عند أول نشر لا افتراضيًا.",
          en: "auto.offset.reset decides: earliest from log start or latest from new only; choose it deliberately at first deployment, not by default.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وزّع واعِد التوازن",
          en: "Exercise: assign and rebalance",
        },
        prompt: {
          ar: "موضوع 8 أقسام ومجموعة 4 مستهلكين، مات واحد. كم قسمًا لكل مستهلك قبل الموت وبعده؟ وماذا لو صاروا 10 مستهلكين؟",
          en: "Topic of 8 partitions, group of 4 consumers, one dies. Partitions per consumer before and after? What if they become 10 consumers?",
        },
        requirements: {
          ar: ["أرقام قبل وبعد.", "حكم على حالة العشرة."],
          en: ["Numbers before and after.", "Verdict on the ten case."],
        },
        hint: {
          ar: "كل قسم لمستهلك واحد داخل المجموعة.",
          en: "Each partition to one consumer in the group.",
        },
        solution: {
          language: "python",
          code: '# توزيع أقسام على مستهلكين\nparts = 8\nfor consumers in [4, 3, 10]:\n    each = parts // consumers if consumers <= parts else 1\n    idle = max(0, consumers - parts)\n    print(consumers, "consumers -> about", each, "partitions each, idle:", idle)',
          explanation: {
            ar: "قبل الموت قسمان لكل، بعده توزيع 3/3/2، ومع عشرة مستهلكين اثنان خاملان.",
            en: "Before death two each; after, 3/3/2; with ten consumers two idle.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم حلقة استطلاع آمنة",
          en: "Exercise: design a safe poll loop",
        },
        prompt: {
          ar: "اكتب شبه كود لحلقة مستهلك مدفوعات: استطلاع، معالجة، حفظ أثر، تثبيت، ومعالجة فشل رسالة واحدة دون إيقاف الكل.",
          en: "Write pseudocode for a payments consumer loop: poll, process, persist effect, commit, and handle one message's failure without stopping everything.",
        },
        requirements: {
          ar: ["ترتيب صحيح للتثبيت بعد الأثر.", "مسار فشل واضح لرسالة سامة."],
          en: [
            "Correct commit-after-effect order.",
            "Clear failure path for a poison message.",
          ],
        },
        hint: {
          ar: "الرسالة السامة تذهب لقائمة رسائل ميتة بعد محاولات محدودة.",
          en: "A poison message goes to a dead-letter queue after bounded retries.",
        },
        solution: {
          language: "python",
          code: '# حلقة استطلاع مدفوعات: عالج ثم احفظ ثم ثبّت\nmessages = [("pay:1", True), ("pay:bad", False), ("pay:2", True)]\nfor msg, ok in messages:\n    if ok:\n        print("processed+saved", msg, "-> commit")\n    else:\n        print("failed", msg, "-> retry x3 then DLQ, commit")',
          explanation: {
            ar: "الفاشلة لا تعلّق القسم للأبد بل تعزل بعد محاولات محدودة.",
            en: "The failure does not hang the partition forever; it is isolated after bounded retries.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المجموعة تتقاسم الأقسام، وكل مجموعة كاملة تقرأ كل شيء مستقلة.",
      "القسم لمستهلك واحد داخل المجموعة، فالأقسام سقف التوازي.",
      "إعادة التوازن عند الانضمام والموت وتغير الأقسام، وكلفتها توقف وتكرار.",
      "ثبّت بعد المعالجة والأثر لقبول تكرار قابل للمعالجة لا فقد.",
      "السحب بالاستطلاع يمنح المستهلك التحكم بوتيرته وضغطه الخلفي.",
      "التأخر Lag مؤشر الصحة الأول لأي مجموعة.",
    ],
    takeawaysEn: [
      "A group shares partitions; each full group reads everything independently.",
      "One partition to one consumer per group; partitions cap parallelism.",
      "Rebalance on join, death, partition change; its cost is pause and repeats.",
      "Commit after processing and effect to accept handleable duplicates, not loss.",
      "Pull polling gives the consumer pace control and natural backpressure.",
      "Lag is any group's first health indicator.",
    ],
    glossary: [
      {
        term: "مجموعة المستهلكين (Consumer Group)",
        definition: {
          ar: "مستهلكون بمعرف واحد يتقاسمون الأقسام.",
          en: "Consumers with one ID sharing partitions.",
        },
      },
      {
        term: "إعادة التوازن (Rebalance)",
        definition: {
          ar: "إعادة قسمة الأقسام عند تغير الأعضاء.",
          en: "Redividing partitions when membership changes.",
        },
      },
      {
        term: "تثبيت الإزاحة (Offset Commit)",
        definition: {
          ar: "إعلان موضع الاستئناف بعد المعالجة.",
          en: "Declaring the resume position after processing.",
        },
      },
      {
        term: "التأخر (Lag)",
        definition: {
          ar: "الفرق بين نهاية السجل والإزاحة المثبتة.",
          en: "Difference between log end and committed offset.",
        },
      },
      {
        term: "الاستطلاع (Poll)",
        definition: {
          ar: "طلب المستهلك دفعة رسائل من الوسيط دوريًا.",
          en: "Consumer periodically requesting a batch from the broker.",
        },
      },
      {
        term: "نبض القلب (Heartbeat)",
        definition: {
          ar: "إشارة دورية أن المستهلك حي في مجموعته.",
          en: "Periodic signal the consumer is alive in its group.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# مجموعة تتقاسم الأقسام وتثبت بعد المعالجة\nfor p in range(6): print('partition',p,'-> c'+str(p%3+1))\nprint('lag = log_end - committed =',160-145)",
    quiz: [
      {
        questionAr: "مجموعتان مختلفتان تقرآن الموضوع نفسه. كل مجموعة؟",
        questionEn: "Two different groups read the same topic. Each group?",
        optionsAr: [
          "تأخذ نصف الرسائل فقط",
          "تقرأ الرسائل كلها مستقلة بمواضعها",
          "تنتظر الأخرى حتى تنتهي تمامًا دون حاجة لأي ضبط أو مراقبة لاحقة",
          "تتقاسم الإزاحات المثبتة نفسها",
        ],
        optionsEn: [
          "Takes only half the messages",
          "Reads all messages independently with its own positions",
          "Waits for the other to finish completely with no need for any later tuning or monitoring",
          "Shares the same committed offsets",
        ],
        answer: 1,
        explanationAr: "المجموعات مستقلة؛ التقاسم داخل المجموعة الواحدة فقط.",
        explanationEn:
          "Groups are independent; sharing is inside one group only.",
      },
      {
        questionAr:
          "عالجت رسالة وحفظت أثرها ثم متّ قبل تثبيت الإزاحة. عند العودة؟",
        questionEn:
          "You processed and saved a message, then died before committing. On return?",
        optionsAr: [
          "تضيع الرسالة نهائيًا",
          "يُحذف القسم كله",
          "تُعاد الرسالة فيجب أثر عديم التكرار",
          "تتوقف المجموعة عن العمل",
        ],
        optionsEn: [
          "The message is lost forever",
          "The whole partition is deleted",
          "The message repeats, so effect must be idempotent",
          "The group stops working",
        ],
        answer: 2,
        explanationAr: "هذا ثمن على الأقل مرة: تكرار محتمل لا فقد.",
        explanationEn:
          "That is at-least-once's price: possible duplicate, no loss.",
      },
      {
        questionAr:
          "مستهلك يعالج دفعة عشر دقائق وmax.poll.interval خمس. النتيجة الأرجح؟",
        questionEn:
          "Consumer processes a batch for ten minutes, max.poll.interval is five. Likely result?",
        optionsAr: [
          "لا شيء، المهلة للزينة",
          "يُرقّى لقائد مجموعة",
          "تُحذف رسائله كلها",
          "يُعد ميتًا فتحدث إعادة توازن وتكرار",
        ],
        optionsEn: [
          "Nothing, the timeout is decoration",
          "It is promoted to group leader",
          "All its messages are deleted",
          "Counted dead: rebalance and reprocessing",
        ],
        answer: 3,
        explanationAr:
          "الاستطلاع المنتظم دليل الحياة؛ بطء المعالجة يطرد المستهلك.",
        explanationEn:
          "Regular polling is proof of life; slow processing expels the consumer.",
      },
      {
        questionAr: "تأخر مجموعة ينمو باستمرار ساعة كاملة. معناه؟",
        questionEn: "A group's lag grows steadily for a full hour. Meaning?",
        optionsAr: [
          "المستهلكون لا يواكبون معدل الإنتاج",
          "الموضوع فارغ تمامًا بصرف النظر عن حساسية البيانات وكلفتها التشغيلية",
          "الإنتاج توقف نهائيًا",
          "كل شيء مثالي ولا إجراء",
        ],
        optionsEn: [
          "Consumers cannot keep up with production rate",
          "The topic is completely empty regardless of data sensitivity and operating cost",
          "Production stopped forever",
          "All perfect, no action",
        ],
        answer: 0,
        explanationAr: "نمو التأخر المستمر عجز معالجة لا تذبذب عابر.",
        explanationEn:
          "Steady lag growth is processing deficit, not passing jitter.",
      },
    ],
  },
  {
    slug: "retention-compaction-log-design",
    titleAr:
      "الاحتفاظ (Retention) والضغط بالحذف (Compaction) وتصميم السجل (Log Design)",
    titleEn: "Retention, log compaction, and log design",
    summaryAr:
      "كم تبقى الرسائل في Kafka ولماذا لا تُحذف عند قراءتها، والفرق بين الحذف بالزمن والحجم والضغط بالحذف الذي يبقي أحدث قيمة لكل مفتاح، وتصميم موضوعات تعيش طويلًا.",
    summaryEn:
      "How long messages stay in Kafka and why they are not deleted when read, the difference between time/size deletion and compaction keeping the latest value per key, and designing topics that live long.",
    duration: "80 دقيقة",
    source: "https://kafka.apache.org/documentation/#compaction",
    prerequisitesAr: [
      "الأقسام والإزاحات والمجموعات.",
      "فكرة القرص المحدود وكلفة التخزين.",
    ],
    prerequisitesEn: [
      "Partitions, offsets, and groups.",
      "The idea of finite disk and storage cost.",
    ],
    objectivesAr: [
      "شرح سياسة الحذف retention.ms وretention.bytes وأثرها في إعادة القراءة.",
      "شرح الضغط بالحذف (Log Compaction) وإبقاء أحدث قيمة لكل مفتاح.",
      "استخدام رسالة الحذف الشاهدة (Tombstone) لإزالة مفتاح من موضوع مضغوط.",
      "حساب حجم تخزين موضوع من معدل الإنتاج والاحتفاظ والنسخ.",
      "اختيار سياسة تنظيف لكل نوع بيانات بتعليل.",
    ],
    objectivesEn: [
      "Explain retention.ms/bytes deletion and its effect on replay.",
      "Explain log compaction keeping the latest value per key.",
      "Use a tombstone message to remove a key from a compacted topic.",
      "Compute topic storage from rate, retention, and replication.",
      "Choose a cleanup policy per data type with reasoning.",
    ],
    explanationAr: [
      "رسائل Kafka لا تُحذف عندما تُقرأ؛ تبقى في السجل مدة الاحتفاظ (Retention) التي تحددها، فيستطيع مستهلك جديد أو مصلَّح أن يعيد قراءة الماضي. سياسة التنظيف الافتراضية حذف (Delete): تُحذف المقاطع (Segments) الأقدم من retention.ms — سبعة أيام افتراضيًا — أو ما تجاوز retention.bytes حجمًا. الاحتفاظ قرار عمل قبل أن يكون إعدادًا: كم يومًا تحتاج لإعادة معالجة بعد اكتشاف خطأ؟ هل يفرض قانون أو تدقيق مدة؟ وكل يوم إضافي قرص وكلفة على كل وسيط مضروبًا في النسخ.",
      "السياسة الثانية الضغط بالحذف (Log Compaction) بـcleanup.policy=compact: بدل حذف القديم بالزمن، يحتفظ Kafka بأحدث رسالة لكل مفتاح على الأقل ويحذف القيم الأقدم للمفتاح نفسه. موضوع «أحدث حالة لكل عميل» مضغوطًا يصبح جدولًا حيًا: إعادة قراءته من البداية تبني الحالة الحالية كاملة دون تاريخ لا نهائي. ولحذف مفتاح نهائيًا ترسل رسالة شاهدة (Tombstone): مفتاح العميل وقيمة فارغة null، فيزيل الضغط المفتاح بعد مهلة. مواضيع الحالة والإعدادات وجداول البحث مثالية للضغط؛ سجل أحداث تاريخي كامل يحتاج حذفًا بالزمن أو أرشفة خارجية.",
      "داخليًا، القسم ملفات مقاطع (Log Segments) تُغلق بحجم أو زمن، والتنظيف يعمل على المقاطع المغلقة لا النشط، لذا قد تبقى رسائل أطول قليلًا من الاحتفاظ المضبوط — لا تبنِ منطقًا على حذف دقيق بالثانية. وحجم المقاطع ومهلة الضغط يؤثران في سرعة استرجاع الوسيط بعد عطل وكلفة التنظيف. هذه تفاصيل تشغيل تعرفها لتفسير سلوك تراه، لا لضبطها يوميًا بلا قياس.",
      "احسب التخزين قبل الإطلاق لا بعده: معدل كتابة 20MB/s يعني نحو 1.7TB يوميًا، واحتفاظ سبعة أيام وثلاث نسخ يعني أكثر من 36TB موزعة على الوسطاء قبل هامش أمان. الضغط والاحتفاظ الأقصر والأرشفة إلى تخزين كائني (Object Storage) أدوات خفض كلفة، لكن كل خفض يقلل نافذة إعادة المعالجة. صمم لكل موضوع: سياسة، مدة، نسخ، وحساب حجم مكتوب يراجعه فريق التشغيل.",
    ],
    explanationEn: [
      "Kafka messages are not deleted when read; they stay in the log for the retention period you set, so a new or repaired consumer can replay the past. The default cleanup policy is delete: segments older than retention.ms — seven days by default — or beyond retention.bytes are removed. Retention is a business decision before a setting: how many days do you need to reprocess after discovering a bug? Does law or audit mandate a period? Every extra day is disk and cost on every broker multiplied by replicas.",
      "The second policy is log compaction with cleanup.policy=compact: instead of deleting by age, Kafka keeps at least the latest message per key and removes older values of the same key. A compacted 'latest state per customer' topic becomes a living table: replaying it from the start rebuilds full current state without infinite history. To delete a key entirely you send a tombstone: the customer key with a null value, and compaction removes the key after a grace period. State, configuration, and lookup-table topics suit compaction; a complete historical event record needs time deletion or external archiving.",
      "Internally, a partition is segment files closed by size or time, and cleanup acts on closed segments, not the active one, so messages may live slightly longer than configured retention — never build logic on second-exact deletion. Segment size and compaction lag affect broker recovery speed after failure and cleanup cost. These are operational details to know for explaining behaviour you see, not to tune daily without measurement.",
      "Compute storage before launch, not after: 20MB/s of writes is about 1.7TB per day, and seven days' retention with three replicas means over 36TB across brokers before safety margin. Compression, shorter retention, and archiving to object storage cut cost, but each cut shrinks the reprocessing window. Design per topic: policy, duration, replicas, and a written size calculation operations can review.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة: ضغط بالحذف يبقي أحدث قيمة لكل مفتاح",
          en: "Simulation: compaction keeps the latest value per key",
        },
        paragraphs: {
          ar: [
            "سجل تحديثات أسعار لمنتجين، ثم ضغط يبقي آخر سعر لكل منتج، ثم شاهدة تحذف منتجًا. لاحظ أن إعادة قراءة المضغوط تعطي الحالة الحالية لا التاريخ.",
          ],
          en: [
            "A log of price updates for two products, then compaction keeping each product's last price, then a tombstone deleting one. Notice replaying the compacted log gives current state, not history.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ضغط بالحذف: أحدث قيمة لكل مفتاح، وشاهدة تحذف مفتاحًا\nlog = [("apple", 10), ("banana", 5), ("apple", 12), ("apple", 11)]\nlatest = {}\nfor key, value in log:\n    latest[key] = value\nprint("compacted:", latest)\nlog.append(("banana", None))  # رسالة شاهدة Tombstone\nfor key, value in log:\n    if value is None:\n        latest.pop(key, None)\n    else:\n        latest[key] = value\nprint("after tombstone:", latest)',
          explanation: {
            ar: "القاموس يحاكي نتيجة الضغط: آخر قيمة لكل مفتاح تنتصر. الشاهدة بقيمة فارغة تحذف المفتاح. في Kafka الحقيقي الضغط عملية خلفية تدريجية لا لحظية، لكن النتيجة المنطقية هي هذه.",
            en: "The dict simulates compaction's result: last value per key wins. A null tombstone deletes the key. In real Kafka compaction is a gradual background process, not instant, but the logical result is this.",
          },
          expectedOutput:
            "compacted: {'apple': 11, 'banana': 5}\nafter tombstone: {'apple': 11}",
        },
      },
      {
        title: {
          ar: "حساب حجم تخزين موضوع قبل إنشائه",
          en: "Sizing topic storage before creating it",
        },
        paragraphs: {
          ar: [
            "معادلة بسيطة تحميك من امتلاء أقراص مفاجئ: معدل الكتابة اليومي × أيام الاحتفاظ × عامل النسخ، مع هامش نمو. احسبها لكل موضوع مهم ووثقها مع قرار الاحتفاظ.",
          ],
          en: [
            "A simple formula protects you from surprise full disks: daily write rate × retention days × replication factor, plus growth margin. Compute it for every important topic and document it with the retention decision.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# حساب تخزين: معدل يومي × احتفاظ × نسخ\nmb_per_sec = 20\ntb_per_day = mb_per_sec * 86400 / 1_000_000\ntotal_tb = tb_per_day * 7 * 3\nprint(f"per day: {tb_per_day:.2f} TB")\nprint(f"7 days x 3 replicas: {total_tb:.1f} TB")',
          explanation: {
            ar: "عشرون ميغابايت في الثانية تبدو صغيرة حتى تضربها في ثواني اليوم والاحتفاظ والنسخ. الضغط يخفض المعدل الفعلي، فاحسب بالمعدل بعد الضغط إن عرفته وقسه بعد الإطلاق.",
            en: "Twenty megabytes per second sounds small until multiplied by seconds per day, retention, and replicas. Compression lowers the effective rate, so compute with post-compression rate if known and measure after launch.",
          },
          expectedOutput: "per day: 1.73 TB\n7 days x 3 replicas: 36.3 TB",
        },
        callout: {
          kind: "note",
          title: {
            ar: "الاحتفاظ نافذة إصلاحك",
            en: "Retention is your repair window",
          },
          body: {
            ar: "إن اكتشفت خطأ مستهلك بعد عشرة أيام واحتفاظك سبعة، فثلاثة أيام أحداث ضاعت من إعادة المعالجة. اختر الاحتفاظ من زمن اكتشاف الأخطاء الواقعي في فريقك.",
            en: "If you discover a consumer bug after ten days and retention is seven, three days of events are beyond reprocessing. Choose retention from your team's realistic bug-discovery time.",
          },
        },
      },
      {
        title: {
          ar: "قرار سياسة تنظيف لكل بيانات",
          en: "Cleanup-policy decision per data type",
        },
        paragraphs: {
          ar: [
            "أحداث تاريخية للتدقيق: حذف بزمن طويل أو أرشفة. أحدث حالة لكل كيان: ضغط. إعدادات خدمة: ضغط بشواهد. قياسات عابرة: حذف قصير. ويمكن الجمع compact,delete فيُضغط ويُحذف ما تجاوز زمنًا معًا.",
          ],
          en: [
            "Historical audit events: long time-delete or archive. Latest state per entity: compact. Service configuration: compact with tombstones. Transient measurements: short delete. You can combine compact,delete to compact and also delete beyond an age.",
          ],
        },
        table: {
          title: {
            ar: "قرار: حذف أم ضغط؟",
            en: "Decision: delete or compact?",
          },
          headers: {
            ar: ["البيانات", "السياسة", "المبرر"],
            en: ["Data", "Policy", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "سجل طلبات للتدقيق وإعادة المعالجة",
                "delete باحتفاظ مدروس + أرشفة",
                "التاريخ كاملًا هو القيمة",
              ],
              cellsEn: [
                "Order record for audit and reprocessing",
                "Delete with studied retention + archive",
                "Complete history is the value",
              ],
            },
            {
              cellsAr: [
                "أحدث حالة لكل عميل",
                "compact",
                "إعادة القراءة تبني الحالة الحالية",
              ],
              cellsEn: [
                "Latest state per customer",
                "Compact",
                "Replay rebuilds current state",
              ],
            },
            {
              cellsAr: [
                "إعدادات خدمات متغيرة",
                "compact + شواهد",
                "حذف إعداد بشاهدة قيمة فارغة",
              ],
              cellsEn: [
                "Changing service configuration",
                "Compact + tombstones",
                "Delete a setting with a null tombstone",
              ],
            },
            {
              cellsAr: [
                "قياسات حرارة عابرة",
                "delete قصير",
                "لا قيمة لتاريخ طويل مكلف",
              ],
              cellsEn: [
                "Transient temperature readings",
                "Short delete",
                "No value in long costly history",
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
          ar: "احتفاظ قصير يسرق إعادة المعالجة",
          en: "Short retention steals reprocessing",
        },
        body: {
          ar: "سبعة أيام افتراضية قد لا تكفي اكتشاف خطأ في عطلة وإصلاحه؛ الاحتفاظ قرار استرجاع لا مجرد توفير قرص.",
          en: "The default seven days may not cover discovering and fixing a bug over a holiday; retention is a recovery decision, not just disk saving.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "موضوع مضغوط بلا مفاتيح عبث",
          en: "Compacted topic without keys is nonsense",
        },
        body: {
          ar: "الضغط يعمل بالمفتاح؛ رسائل بلا مفتاح لا تُضغط كما تتوقع. اشترط مفتاحًا في منتجي الموضوعات المضغوطة وافحصه.",
          en: "Compaction works by key; keyless messages do not compact as you expect. Require keys from producers of compacted topics and validate them.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "الحذف ليس دقيقًا بالثانية",
          en: "Deletion is not second-exact",
        },
        body: {
          ar: "التنظيف على مقاطع مغلقة، فقد تعيش رسالة أطول من الاحتفاظ قليلًا؛ لا تعتمد عليه لانتهاء صلاحية قانوني دقيق.",
          en: "Cleanup acts on closed segments, so a message may outlive retention slightly; do not rely on it for exact legal expiry.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب تخزين موضوعك",
          en: "Exercise: size your topic",
        },
        prompt: {
          ar: "موضوع يكتب 5MB/s بعد الضغط، احتفاظ 14 يومًا، نسخ 3. احسب التخزين الكلي ولكل وسيط إن توزع على 6 وسطاء بالتساوي تقريبًا.",
          en: "A topic writes 5MB/s after compression, 14 days retention, 3 replicas. Compute total storage and per broker across 6 brokers roughly evenly.",
        },
        requirements: {
          ar: ["حساب يومي وكلي ولكل وسيط.", "هامش أمان مقترح."],
          en: [
            "Daily, total, and per-broker figures.",
            "A proposed safety margin.",
          ],
        },
        hint: {
          ar: "اضرب المعدل في ثواني اليوم ثم الاحتفاظ والنسخ.",
          en: "Multiply rate by seconds per day, then retention and replicas.",
        },
        solution: {
          language: "python",
          code: '# تخزين موضوع: معدل × زمن × نسخ\ntb_day = 5 * 86400 / 1_000_000\ntotal = tb_day * 14 * 3\nprint(f"per day {tb_day:.2f} TB, total {total:.1f} TB")\nprint(f"per broker ~{total/6:.1f} TB, add 30% margin -> {total/6*1.3:.1f} TB")',
          explanation: {
            ar: "أرقام تقريبية للتخطيط تُراجع بقياس فعلي بعد الإطلاق.",
            en: "Planning approximations to revisit with real measurement after launch.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة لكل موضوع",
          en: "Exercise: policy per topic",
        },
        prompt: {
          ar: "اختر سياسة واحتفاظًا تقريبيًا: أحداث دفع للتدقيق، أحدث موقع لكل سائق، سجلات تصحيح تطبيق، إعدادات أعلام ميزات.",
          en: "Choose policy and rough retention: payment events for audit, latest location per driver, app debug logs, feature-flag settings.",
        },
        requirements: {
          ar: ["سياسة ومدة لكل موضوع.", "تعليل بجملة."],
          en: [
            "Policy and duration per topic.",
            "One-sentence justification each.",
          ],
        },
        hint: {
          ar: "اسأل: التاريخ كاملًا أم أحدث قيمة فقط؟",
          en: "Ask: full history or only latest value?",
        },
        solution: {
          language: "python",
          code: '# سياسة من طبيعة البيانات\npolicies = {\n    "payments-audit": "delete 90d + archive",\n    "driver-location": "compact",\n    "debug-logs": "delete 3d",\n    "feature-flags": "compact + tombstones",\n}\nfor topic, policy in policies.items():\n    print(topic, "->", policy)',
          explanation: {
            ar: "التدقيق تاريخ، والموقع والإعدادات حالة حالية، والتصحيح عابر.",
            en: "Audit is history; location and flags are current state; debug is transient.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الرسائل تبقى بعد قراءتها مدة الاحتفاظ، فإعادة القراءة ممكنة.",
      "الحذف بالزمن أو الحجم للسجلات التاريخية.",
      "الضغط بالحذف يبقي أحدث قيمة لكل مفتاح لموضوعات الحالة.",
      "الشاهدة بقيمة فارغة تحذف مفتاحًا من موضوع مضغوط.",
      "الاحتفاظ نافذة إصلاح وكلفة تخزين معًا، احسبه ووثقه.",
      "التنظيف يعمل على مقاطع مغلقة فليس دقيقًا بالثانية.",
    ],
    takeawaysEn: [
      "Messages remain after reading for the retention period, enabling replay.",
      "Time/size deletion fits historical records.",
      "Compaction keeps the latest value per key for state topics.",
      "A null tombstone deletes a key from a compacted topic.",
      "Retention is both repair window and storage cost; compute and document it.",
      "Cleanup works on closed segments, so it is not second-exact.",
    ],
    glossary: [
      {
        term: "الاحتفاظ (Retention)",
        definition: {
          ar: "مدة بقاء الرسائل في السجل قبل حذفها.",
          en: "How long messages stay in the log before deletion.",
        },
      },
      {
        term: "الضغط بالحذف (Log Compaction)",
        definition: {
          ar: "إبقاء أحدث قيمة لكل مفتاح وحذف الأقدم.",
          en: "Keeping the latest value per key, removing older ones.",
        },
      },
      {
        term: "الشاهدة (Tombstone)",
        definition: {
          ar: "رسالة مفتاح بقيمة فارغة لحذف المفتاح.",
          en: "A keyed message with null value deleting the key.",
        },
      },
      {
        term: "المقطع (Segment)",
        definition: {
          ar: "ملف جزء من سجل القسم يُغلق ويُنظف كوحدة.",
          en: "A partition log file chunk closed and cleaned as a unit.",
        },
      },
      {
        term: "سياسة التنظيف (Cleanup Policy)",
        definition: {
          ar: "حذف أو ضغط أو كلاهما لموضوع.",
          en: "Delete, compact, or both for a topic.",
        },
      },
      {
        term: "الأرشفة (Archiving)",
        definition: {
          ar: "نسخ الأحداث لتخزين رخيص طويل الأمد.",
          en: "Copying events to cheap long-term storage.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# ضغط بالحذف يبقي أحدث قيمة لكل مفتاح\nlog=[('apple',10),('banana',5),('apple',12)]\nlatest={}\nfor k,v in log: latest[k]=v\nprint('compacted:',latest)",
    quiz: [
      {
        questionAr: "متى تُحذف رسالة Kafka افتراضيًا؟",
        questionEn: "When is a Kafka message deleted by default?",
        optionsAr: [
          "فور قراءة أول مستهلك لها في جميع الحالات دون أي استثناء يذكر",
          "بعد انتهاء مدة الاحتفاظ المضبوطة",
          "عند إيقاف المنتج",
          "لا تُحذف أبدًا مهما حدث",
        ],
        optionsEn: [
          "As soon as the first consumer reads it in all cases without any exception worth mentioning",
          "After the configured retention period",
          "When the producer stops",
          "Never, whatever happens",
        ],
        answer: 1,
        explanationAr: "البقاء بعد القراءة هو ما يتيح إعادة القراءة والإصلاح.",
        explanationEn:
          "Staying after reading is what enables replay and repair.",
      },
      {
        questionAr: "موضوع «أحدث حالة لكل عميل» الأنسب له؟",
        questionEn: "A 'latest state per customer' topic best fits?",
        optionsAr: [
          "حذف بعد ساعة واحدة",
          "بلا أي سياسة تنظيف",
          "ضغط بالحذف compact بمفتاح العميل",
          "قسم واحد لكل عميل بصرف النظر عن حساسية البيانات وكلفتها التشغيلية",
        ],
        optionsEn: [
          "Delete after one hour",
          "No cleanup policy at all",
          "Compaction keyed by customer",
          "One partition per customer regardless of data sensitivity and operating cost",
        ],
        answer: 2,
        explanationAr:
          "الضغط يبقي أحدث قيمة لكل مفتاح فتبنى الحالة بإعادة القراءة.",
        explanationEn:
          "Compaction keeps latest per key so replay rebuilds state.",
      },
      {
        questionAr: "لحذف مفتاح من موضوع مضغوط ترسل؟",
        questionEn: "To delete a key from a compacted topic you send?",
        optionsAr: [
          "رسالة بلا مفتاح وبلا قيمة",
          "أمر حذف الموضوع كله",
          "قيمة صفرية رقمية",
          "شاهدة: المفتاح نفسه وقيمة فارغة null",
        ],
        optionsEn: [
          "A message with no key and no value",
          "A delete-topic command",
          "A numeric zero value",
          "A tombstone: same key, null value",
        ],
        answer: 3,
        explanationAr: "الشاهدة تعلن موت المفتاح فيزيله الضغط.",
        explanationEn:
          "The tombstone declares the key dead; compaction removes it.",
      },
      {
        questionAr: "احتفاظ 7 أيام واكتشفت خطأ مستهلك بعد 10 أيام. النتيجة؟",
        questionEn:
          "Retention 7 days; consumer bug discovered after 10. Result?",
        optionsAr: [
          "أول 3 أيام أحداث خارج نافذة إعادة المعالجة",
          "كل شيء قابل للإعادة كاملًا",
          "يُمدد الاحتفاظ تلقائيًا بأثر رجعي مهما كانت طبيعة البيانات وحجم الحمل",
          "تعود الرسائل المحذوفة من النسخ",
        ],
        optionsEn: [
          "First 3 days of events are beyond reprocessing",
          "Everything is fully replayable",
          "Retention extends retroactively automatically whatever the data nature and load size",
          "Deleted messages return from replicas",
        ],
        answer: 0,
        explanationAr: "الاحتفاظ نافذة إصلاحك؛ ما خرج منها لا يعود.",
        explanationEn:
          "Retention is your repair window; what left it does not return.",
      },
    ],
  },
];
