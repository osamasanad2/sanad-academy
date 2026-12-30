import type { CourseLesson } from "@/data/course-types";

export const kafkaStreamingUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "events-streaming-vs-batch-first-message",
    titleAr:
      "ما الحدث (Event)؟ المعالجة اللحظية (Streaming) مقابل الدفعات (Batch) وأول رسالة",
    titleEn: "What is an event? Streaming vs batch and your first message",
    summaryAr:
      "من الصفر المطلق: ما الحدث وطابور الرسائل (Message Queue)، ولماذا نعالج البيانات لحظة حدوثها بدل انتظار نهاية اليوم، ثم ترسل أول رسالة إلى موضوع (Topic) في Apache Kafka وتقرؤها بنفسك.",
    summaryEn:
      "From absolute zero: what an event and a message queue are, why process data the moment it happens instead of waiting for end of day, then send your first message to an Apache Kafka topic and read it back yourself.",
    duration: "75 دقيقة",
    source: "https://kafka.apache.org/intro",
    prerequisitesAr: [
      "لا خلفية سابقة: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "Python 3 ومحرر نصوص وطرفية (Terminal) لتشغيل المحاكاة.",
    ],
    prerequisitesEn: [
      "No prior background: every term is explained in Arabic and English at first use.",
      "Python 3, a text editor, and a terminal to run the simulation.",
    ],
    objectivesAr: [
      "تعريف الحدث (Event) والرسالة (Message) وطابور الرسائل (Message Queue) بأمثلة من متجر إلكتروني.",
      "التمييز بين المعالجة بالدفعات (Batch Processing) والمعالجة اللحظية (Stream Processing) ومتى تختار كلًا منهما.",
      "شرح أدوار المنتج (Producer) والوسيط (Broker) والمستهلك (Consumer) والموضوع (Topic).",
      "إرسال رسالة وقراءتها بأدوات Kafka CLI وفهم المخرجات الموثقة سطرًا سطرًا.",
      "محاكاة منتج ومستهلك بـPython قياسي وقراءة مخرجاتها الحرفية.",
    ],
    objectivesEn: [
      "Define event, message, and message queue with online-store examples.",
      "Distinguish batch processing from stream processing and when to choose each.",
      "Explain the roles of producer, broker, consumer, and topic.",
      "Send and read a message with the Kafka CLI and understand the documented output line by line.",
      "Simulate a producer and consumer in standard-library Python and read its literal output.",
    ],
    explanationAr: [
      "تخيل متجرًا إلكترونيًا. كل ما يحدث فيه «حدث» (Event): زبون ضغط زر الشراء، دُفع مبلغ، خرج طلب من المخزن. الحدث حقيقة وقعت في لحظة معينة ولا تتغير بعدها، ونصفه ببيانات: مَن؟ ماذا؟ متى؟ مثلًا: «طلب رقم 42 أُنشئ الساعة 10:03 بمبلغ 250». الرسالة (Message) هي الحدث مكتوبًا في صيغة يفهمها الحاسوب ومرسلًا من برنامج إلى آخر. فإذا أرسل موقع المتجر رسالة «أُنشئ طلب» إلى برنامج المخزون وبرنامج الفواتير وبرنامج الشحن، لم يعد كل برنامج مضطرًا لسؤال الآخر مباشرة وانتظار رده.",
      "طابور الرسائل (Message Queue) وسيط يقف بين المرسل والمستقبل: يستلم الرسائل ويحفظها مرتبة حتى يقرأها المستقبل. فائدته فك الارتباط (Decoupling): إذا توقف برنامج الشحن ساعة، لا تضيع الطلبات ولا يتوقف الموقع؛ تتراكم الرسائل في الطابور ويقرؤها عند عودته. وApache Kafka — موضوع هذا الكورس — منصة تدفق أحداث (Event Streaming Platform) وُلدت في LinkedIn عام 2011: ليست طابورًا تقليديًا يمحو الرسالة بعد قراءتها، بل سجل (Log) دائم مرتب يحتفظ بالأحداث مدة نحددها، فيستطيع قارئ جديد أن يعيد قراءة الماضي كله. هذا الفرق سيطاردنا طوال الكورس لأنه سر قوة Kafka.",
      "الآن الفرق الجوهري: المعالجة بالدفعات (Batch Processing) تجمع البيانات ثم تعالجها دفعة واحدة في وقت مجدول، كتقرير مبيعات يُحسب كل ليلة من بيانات اليوم كله. المعالجة اللحظية أو التدفقية (Stream Processing) تعالج كل حدث فور وصوله، ككشف احتيال يوقف بطاقة مسروقة خلال ثوانٍ لا بعد منتصف الليل. الدفعات أبسط وأرخص وتناسب التقارير والتسويات؛ التدفق أصعب لكنه وحده يناسب ما قيمته في سرعته: تنبيهات، أسعار حية، تتبع شحنات. وكثير من الأنظمة الحقيقية تجمع الاثنين: تدفق للقرار الفوري ودفعات للتدقيق وإعادة الحساب.",
      "مفردات Kafka الأربع الأولى: المنتج (Producer) برنامج يرسل الرسائل. الموضوع (Topic) اسم قناة مصنفة للرسائل، مثل orders للطلبات وpayments للمدفوعات. الوسيط (Broker) خادم Kafka الذي يستلم الرسائل ويخزنها على قرصه. المستهلك (Consumer) برنامج يقرأ الرسائل بوتيرته هو. لاحظ أن المنتج لا يعرف المستهلكين ولا عددهم: يرسل إلى الموضوع وينتهي دوره. بهذا يستطيع فريق جديد بناء خدمة تنبيهات تقرأ orders دون أن يلمس كود الموقع أصلًا — وهذا هو فك الارتباط عمليًا.",
    ],
    explanationEn: [
      "Imagine an online store. Everything that happens there is an event: a customer clicked buy, money was paid, an order left the warehouse. An event is a fact that occurred at a moment and never changes afterwards, described by data: who? what? when? For example: 'order 42 created at 10:03 for 250'. A message is that event written in a computer-readable form and sent from one program to another. If the store website sends an 'order created' message to inventory, billing, and shipping programs, none of them must call another directly and wait for a reply.",
      "A message queue is a middleman between sender and receiver: it accepts messages and keeps them ordered until the receiver reads them. Its value is decoupling: if the shipping program stops for an hour, orders are not lost and the website does not halt; messages pile up in the queue and are read when it returns. Apache Kafka — this course's subject — is an event streaming platform born at LinkedIn in 2011: not a traditional queue that deletes a message after reading, but a durable ordered log that keeps events for a period we choose, so a new reader can replay the entire past. That difference will follow us through the whole course because it is the secret of Kafka's power.",
      "Now the core difference: batch processing collects data then processes it all at a scheduled time, like a sales report computed nightly from the whole day. Stream processing handles each event as it arrives, like fraud detection stopping a stolen card within seconds, not after midnight. Batch is simpler and cheaper and fits reports and settlements; streaming is harder but alone fits what is valuable because it is fast: alerts, live prices, shipment tracking. Many real systems combine both: streaming for the immediate decision, batch for audit and recomputation.",
      "Kafka's first four words: a producer is a program that sends messages. A topic is a named channel classifying messages, like orders and payments. A broker is the Kafka server that receives messages and stores them on its disk. A consumer is a program that reads messages at its own pace. Notice the producer does not know the consumers or how many exist: it sends to the topic and its job ends. So a new team can build a notifications service reading orders without touching the website code at all — that is decoupling in practice.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: أول نجاح عملي — منتج ومستهلك بمحاكاة Python",
          en: "From zero: first practical success — producer and consumer simulated in Python",
        },
        paragraphs: {
          ar: [
            "قبل تثبيت أي خادم، افهم الفكرة بمحاكاة صغيرة تعمل الآن بـPython القياسي فقط: قائمة تمثل موضوعًا، دالة منتج تضيف رسالة، ودالة مستهلك تقرأ من حيث توقفت. شغّلها، ثم أضف رسالة رابعة ولاحظ أن المستهلك لا يعيد قراءة القديم لأنه يتذكر موضعه — هذه بذرة فكرة «الإزاحة» (Offset) في الدرس التالي.",
            "تجهيز الأدوات: ثبّت Python من python.org ومحرر VS Code، وافتح الطرفية واكتب python3 --version؛ ظهور رقم إصدار يعني أنك جاهز. لا نحتاج Docker ولا خادم Kafka في هذا الدرس؛ المحاكاة تعلّم المفهوم، والأوامر الحقيقية تأتي موثقة في القسم التالي.",
          ],
          en: [
            "Before installing any server, grasp the idea with a small simulation that runs now in standard-library Python: a list as a topic, a producer function appending a message, and a consumer function reading from where it stopped. Run it, then add a fourth message and notice the consumer does not reread the old ones because it remembers its position — the seed of the offset idea in the next lesson.",
            "Tooling: install Python from python.org and VS Code, open a terminal, run python3 --version; a version number means you are ready. No Docker or Kafka server needed in this lesson; the simulation teaches the concept, and real commands come documented in the next section.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# محاكاة صغيرة: موضوع ومنتج ومستهلك يتذكر موضعه\ntopic = []  # الموضوع: قائمة رسائل مرتبة\ndef produce(msg):\n    topic.append(msg)\n    print(f"produced offset={len(topic)-1} value={msg}")\nposition = 0\ndef consume():\n    global position\n    while position < len(topic):\n        print(f"consumed offset={position} value={topic[position]}")\n        position += 1\nproduce("order-created:42")\nproduce("order-created:43")\nconsume()\nproduce("order-created:44")\nconsume()',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) القائمة هي الموضوع. (2-4) المنتج يضيف في النهاية ويطبع رقم الموضع. (5) المستهلك يحفظ موضعه خارج الدالة. (6-10) يقرأ من موضعه حتى النهاية ويتقدم. (11-15) رسالتان ثم قراءة ثم رسالة ثالثة ثم قراءة: القراءة الثانية تطبع الجديدة فقط. في Kafka الحقيقي الموضع اسمه الإزاحة ويُحفظ عند الوسيط.",
            en: "Line by line: (1) the list is the topic. (2-4) the producer appends and prints the position. (5) the consumer keeps its position outside the function. (6-10) it reads from its position to the end, advancing. (11-15) two messages, a read, a third message, a read: the second read prints only the new one. In real Kafka the position is called the offset and is stored at the broker.",
          },
          expectedOutput:
            "produced offset=0 value=order-created:42\nproduced offset=1 value=order-created:43\nconsumed offset=0 value=order-created:42\nconsumed offset=1 value=order-created:43\nproduced offset=2 value=order-created:44\nconsumed offset=2 value=order-created:44",
        },
      },
      {
        title: {
          ar: "الأدوات الحقيقية: إنشاء موضوع وإرسال وقراءة بـCLI",
          en: "The real tools: create a topic, send and read with the CLI",
        },
        paragraphs: {
          ar: [
            "مع Kafka مثبّتًا (من kafka.apache.org، إصدار حديث بوضع KRaft الذي نشرحه لاحقًا) تأتي أدوات سطر أوامر (CLI) في مجلد bin. ثلاث خطوات: إنشاء موضوع orders، إرسال رسالتين بالمنتج التجريبي، قراءتهما من البداية بالمستهلك التجريبي. الأوامر التالية حقيقية لكن مخرجاتها موثقة من وثائق Apache Kafka لا مشغّلة هنا، لأن بيئة هذا الدرس بلا خادم Kafka؛ شغّلها عندك وقارن.",
            "لاحظ علم --from-beginning: بدونه يقرأ المستهلك الجديد الرسائل القادمة فقط، وبه يعيد قراءة السجل من أوله. هذه القدرة على إعادة القراءة (Replay) هي ما يميز Kafka عن طابور تقليدي يمحو بعد التسليم، وتتيح إصلاح خطأ في مستهلك ثم إعادة معالجة أسبوع كامل من الأحداث.",
          ],
          en: [
            "With Kafka installed (from kafka.apache.org, a recent KRaft-mode release explained later) command-line tools ship in the bin folder. Three steps: create an orders topic, send two messages with the console producer, read them from the beginning with the console consumer. The commands below are real but their output is documented from Apache Kafka documentation, not run here, because this lesson's environment has no Kafka server; run them yourself and compare.",
            "Notice the --from-beginning flag: without it a new consumer reads only future messages; with it, it replays the log from the start. This replay ability is what distinguishes Kafka from a traditional queue that deletes after delivery, and lets you fix a consumer bug then reprocess a whole week of events.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# إنشاء موضوع ثم إرسال رسالتين وقراءتهما (مخرجات موثقة، لا مشغّلة هنا)\nbin/kafka-topics.sh --bootstrap-server localhost:9092 --create --topic orders --partitions 3 --replication-factor 1\nbin/kafka-console-producer.sh --bootstrap-server localhost:9092 --topic orders\n# اكتب سطرين ثم Ctrl+C:\n# order-created:42\n# order-created:43\nbin/kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --from-beginning",
          explanation: {
            ar: "الأمر الأول ينشئ الموضوع بثلاثة أقسام (Partitions) ونسخة واحدة للتجربة المحلية. الثاني يفتح منتجًا تفاعليًا: كل سطر رسالة. الثالث يقرأ من البداية فيطبع الرسالتين. عنوان localhost:9092 هو بوابة الاتصال الأولى (Bootstrap Server) التي يتعلم منها العميل بقية الوسطاء.",
            en: "The first command creates the topic with three partitions and one replica for local trials. The second opens an interactive producer: each line is a message. The third reads from the beginning and prints both messages. localhost:9092 is the bootstrap server, the first contact from which the client learns the other brokers.",
          },
          expectedOutput:
            "Created topic orders.\norder-created:42\norder-created:43",
        },
        callout: {
          kind: "note",
          title: {
            ar: "مخرجات موثقة بصدق",
            en: "Honestly documented output",
          },
          body: {
            ar: "حيث ترى «مخرجات موثقة» فالأمر حقيقي من وثائق Apache Kafka لكنه لم يُشغّل في بيئة إعداد الدرس لعدم وجود خادم أو Docker؛ وحيث ترى كود Python فالمخرجات حرفية من تشغيل فعلي. ميّز دائمًا بين الاثنين في عملك.",
            en: "Where you see 'documented output' the command is real from Apache Kafka docs but was not run in the lesson environment for lack of a server or Docker; where you see Python code the output is literal from an actual run. Always distinguish the two in your work.",
          },
        },
      },
      {
        title: {
          ar: "قرار معماري: دفعات أم تدفق أم كلاهما؟",
          en: "Architecture decision: batch, streaming, or both?",
        },
        paragraphs: {
          ar: [
            "اسأل ثلاثة أسئلة: ما أقصى تأخير مقبول للقرار؟ هل البيانات تصل باستمرار أم ملفات دورية؟ وما كلفة الخطأ إن تأخرنا؟ كشف الاحتيال يحتاج ثواني، تقرير الرواتب يحتمل يومًا. وكلما قصر التأخير المطلوب ارتفعت كلفة التشغيل والتعقيد، فلا تبنِ تدفقًا لمشكلة دفعات لمجرد أنه أحدث.",
            "النمط الناضج في الشركات الكبيرة هجين: Kafka يستقبل الأحداث لحظيًا لخدمات فورية، وتُنسخ الأحداث نفسها إلى بحيرة بيانات (Data Lake) لتقارير دفعات دقيقة تعيد الحساب من المصدر. هكذا لا تختار بين السرعة والدقة بل تدفع ثمن الاثنين بوعي.",
          ],
          en: [
            "Ask three questions: what decision delay is acceptable? Does data arrive continuously or as periodic files? What does lateness cost? Fraud detection needs seconds; a payroll report tolerates a day. The shorter the required delay, the higher the operating cost and complexity, so do not build streaming for a batch problem just because it is newer.",
            "The mature pattern in large companies is hybrid: Kafka receives events in real time for instant services, and the same events are copied to a data lake for accurate batch reports that recompute from source. You do not choose between speed and accuracy; you consciously pay for both.",
          ],
        },
        table: {
          title: {
            ar: "قرار: دفعات أم لحظي؟",
            en: "Decision: batch or streaming?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "السبب"],
            en: ["Case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تقرير مبيعات شهري للإدارة",
                "دفعات (Batch)",
                "التأخير بيوم لا يغير القرار والكلفة أقل",
              ],
              cellsEn: [
                "Monthly sales report for management",
                "Batch",
                "A day's delay changes no decision and cost is lower",
              ],
            },
            {
              cellsAr: [
                "إيقاف بطاقة مسروقة أثناء الدفع",
                "لحظي (Streaming)",
                "قيمة القرار تنتهي بعد ثوانٍ من العملية",
              ],
              cellsEn: [
                "Stopping a stolen card during payment",
                "Streaming",
                "The decision's value expires seconds after the transaction",
              ],
            },
            {
              cellsAr: [
                "لوحة أسعار حية + تسوية ليلية دقيقة",
                "كلاهما (Hybrid)",
                "سرعة للعرض ودقة محاسبية للدفعات",
              ],
              cellsEn: [
                "Live price board + accurate nightly settlement",
                "Both (hybrid)",
                "Speed for display, accounting accuracy from batch",
              ],
            },
            {
              cellsAr: [
                "نسخ احتياطي أسبوعي لقاعدة بيانات",
                "دفعات مجدولة",
                "عمل دوري ضخم لا حدث لحظي فيه",
              ],
              cellsEn: [
                "Weekly database backup",
                "Scheduled batch",
                "Huge periodic work with no real-time event",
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
          ar: "Kafka ليس قاعدة بيانات عامة",
          en: "Kafka is not a general database",
        },
        body: {
          ar: "السجل ممتاز للاحتفاظ بالأحداث مرتبة وإعادة قراءتها، لكنه لا يوفر استعلامات وفهارس وعلاقات كقاعدة بيانات؛ خزّن الحالة القابلة للاستعلام في قاعدة مناسبة واجعل Kafka ناقل الأحداث وذاكرتها.",
          en: "The log is excellent for keeping ordered events and replaying them, but offers no queries, indexes, or relations like a database; store queryable state in a suitable database and let Kafka be the event carrier and memory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تدفق لكل شيء إسراف",
          en: "Streaming everything is waste",
        },
        body: {
          ar: "إن كان قرارك يحتمل ساعة تأخيرًا، فمهمة دفعات بسيطة أرخص وأسهل تشغيلًا من منصة لحظية تعمل على مدار الساعة بمراقبتها وتنبيهاتها.",
          en: "If your decision tolerates an hour's delay, a simple batch job is cheaper and easier to operate than an always-on streaming platform with its monitoring and alerts.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "الحدث ماضٍ لا يُعدَّل",
          en: "An event is an unchangeable past",
        },
        body: {
          ar: "لا «نصحح» حدثًا مرسلًا بتعديله؛ نرسل حدثًا جديدًا يعوّضه مثل order-cancelled، فيبقى التاريخ كاملًا وقابلًا للتدقيق.",
          en: "We never 'fix' a sent event by editing it; we send a new compensating event such as order-cancelled, keeping history complete and auditable.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف خمس حالات",
          en: "Exercise: classify five cases",
        },
        prompt: {
          ar: "صنّف كل حالة دفعات أو لحظي مع تعليل بجملة: تنبيه انخفاض مخزون، كشف مبيعات، إشعار وصول شحنة، فوترة شهرية، إيقاف حساب مخترق.",
          en: "Classify each as batch or streaming with a one-sentence reason: low-stock alert, sales statement, shipment-arrival notice, monthly billing, stopping a compromised account.",
        },
        requirements: {
          ar: ["قرار لكل حالة.", "تعليل مبني على أقصى تأخير مقبول."],
          en: [
            "A decision per case.",
            "Reasoning based on maximum acceptable delay.",
          ],
        },
        hint: {
          ar: "اسأل: ماذا يخسر العمل إن تأخر القرار ساعة؟",
          en: "Ask: what does the business lose if the decision is an hour late?",
        },
        solution: {
          language: "python",
          code: '# تصنيف مبني على حساسية التأخير\ncases = {\n    "low-stock alert": "streaming",\n    "sales statement": "batch",\n    "shipment notice": "streaming",\n    "monthly billing": "batch",\n    "compromised account": "streaming",\n}\nfor name, kind in cases.items():\n    print(name, "->", kind)',
          explanation: {
            ar: "ثلاث حالات قيمتها في السرعة وحالتان دوريتان بطبيعتهما.",
            en: "Three cases whose value is speed, two periodic by nature.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وسّع المحاكاة",
          en: "Exercise: extend the simulation",
        },
        prompt: {
          ar: "عدّل محاكاة الدرس ليقرأ مستهلكان مستقلان الموضوع نفسه من البداية، كلٌّ بموضعه الخاص، واطبع ما يراه كل منهما.",
          en: "Modify the lesson simulation so two independent consumers read the same topic from the beginning, each with its own position, and print what each sees.",
        },
        requirements: {
          ar: ["موضع مستقل لكل مستهلك.", "كلاهما يرى الرسائل كلها."],
          en: [
            "An independent position per consumer.",
            "Both see all messages.",
          ],
        },
        hint: {
          ar: "الموضع متغير لكل مستهلك لا خاصية للموضوع.",
          en: "Position belongs to each consumer, not to the topic.",
        },
        solution: {
          language: "python",
          code: '# مستهلكان مستقلان يقرآن السجل نفسه\ntopic = ["order:42", "order:43", "order:44"]\nfor name in ["billing", "shipping"]:\n    pos = 0\n    while pos < len(topic):\n        print(name, "reads", topic[pos])\n        pos += 1',
          explanation: {
            ar: "كل مستهلك يحتفظ بموضعه، فلا يسرق أحدهما رسائل الآخر — عكس طابور تقليدي.",
            en: "Each consumer keeps its own position, so neither steals the other's messages — unlike a traditional queue.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحدث حقيقة وقعت، والرسالة صيغته المرسلة بين البرامج.",
      "الدفعات تعالج مجمعًا بمجدول، والتدفق يعالج كل حدث فور وصوله.",
      "Kafka سجل دائم مرتب قابل لإعادة القراءة، لا طابور يمحو بعد التسليم.",
      "المنتج يرسل إلى موضوع عبر وسيط، والمستهلك يقرأ بوتيرته وموضعه.",
      "فك الارتباط يعني أن توقف مستهلك لا يوقف المنتج ولا يضيّع الرسائل.",
      "اختر التدفق فقط حيث قيمة القرار في سرعته.",
    ],
    takeawaysEn: [
      "An event is a fact that happened; a message is its sent form between programs.",
      "Batch processes in scheduled bulk; streaming handles each event on arrival.",
      "Kafka is a durable ordered replayable log, not a delete-after-delivery queue.",
      "Producers send to a topic via a broker; consumers read at their own pace and position.",
      "Decoupling means a stopped consumer neither halts the producer nor loses messages.",
      "Choose streaming only where the decision's value is its speed.",
    ],
    glossary: [
      {
        term: "الحدث (Event)",
        definition: {
          ar: "حقيقة وقعت في لحظة، كإنشاء طلب.",
          en: "A fact that occurred at a moment, like an order created.",
        },
      },
      {
        term: "طابور الرسائل (Message Queue)",
        definition: {
          ar: "وسيط يحفظ الرسائل مرتبة بين مرسل ومستقبل.",
          en: "A middleman keeping ordered messages between sender and receiver.",
        },
      },
      {
        term: "الموضوع (Topic)",
        definition: {
          ar: "قناة مصنفة بالاسم لرسائل من نوع واحد.",
          en: "A named channel for messages of one kind.",
        },
      },
      {
        term: "المنتج (Producer)",
        definition: {
          ar: "برنامج يرسل الرسائل إلى موضوع.",
          en: "A program sending messages to a topic.",
        },
      },
      {
        term: "المستهلك (Consumer)",
        definition: {
          ar: "برنامج يقرأ الرسائل بموضعه ووتيرته.",
          en: "A program reading messages at its own position and pace.",
        },
      },
      {
        term: "الوسيط (Broker)",
        definition: {
          ar: "خادم Kafka الذي يستلم الرسائل ويخزنها.",
          en: "The Kafka server receiving and storing messages.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أول رسالة: منتج يرسل ومستهلك يقرأ بموضعه\ntopic=[]\nfor msg in ['order-created:42','order-created:43']:\n    topic.append(msg)\n    print('produced',len(topic)-1,msg)\npos=0\nwhile pos<len(topic):\n    print('consumed',pos,topic[pos]); pos+=1",
    quiz: [
      {
        questionAr:
          "متجر يريد إيقاف بطاقة مسروقة أثناء عملية الدفع نفسها. الأنسب؟",
        questionEn:
          "A store wants to stop a stolen card during the payment itself. Best fit?",
        optionsAr: [
          "معالجة لحظية (Streaming)",
          "تقرير دفعات ليلي يجمع عمليات اليوم كله ويحللها بعد منتصف الليل",
          "نسخ احتياطي أسبوعي مجدول لقاعدة البيانات كاملة",
          "تصدير يدوي لجدول بيانات عند طلب المدير",
        ],
        optionsEn: [
          "Streaming",
          "A nightly batch report collecting the whole day and analysing after midnight",
          "A scheduled weekly full database backup",
          "Manual spreadsheet export when a manager asks",
        ],
        answer: 0,
        explanationAr: "قيمة القرار تنتهي بعد ثوانٍ، فلا بد من معالجة فورية.",
        explanationEn:
          "The decision's value expires in seconds, so processing must be immediate.",
      },
      {
        questionAr: "ما الذي يميز Kafka عن طابور رسائل تقليدي؟",
        questionEn:
          "What distinguishes Kafka from a traditional message queue?",
        optionsAr: [
          "يمحو الرسالة فور تسليمها لأي مستهلك",
          "يحتفظ بسجل دائم يمكن إعادة قراءته",
          "لا يقبل إلا رسالة واحدة في اليوم",
          "يشترط أن يعرف المنتج كل مستهلك باسمه",
        ],
        optionsEn: [
          "It deletes each message once delivered to any consumer",
          "It keeps a durable log that can be replayed",
          "It accepts only one message per day",
          "It requires the producer to know every consumer by name",
        ],
        answer: 1,
        explanationAr: "السجل الدائم القابل لإعادة القراءة هو جوهر Kafka.",
        explanationEn: "The durable replayable log is Kafka's essence.",
      },
      {
        questionAr:
          "توقف برنامج الشحن ساعة بينما الموقع يستقبل طلبات. مع Kafka؟",
        questionEn:
          "Shipping stops for an hour while the site takes orders. With Kafka?",
        optionsAr: [
          "تضيع طلبات تلك الساعة نهائيًا",
          "يتوقف الموقع حتى يعود الشحن",
          "تتراكم الرسائل ويقرؤها الشحن عند عودته",
          "تُرسل الطلبات إلى موضوع آخر عشوائيًا دون حاجة لأي ضبط أو مراقبة لاحقة",
        ],
        optionsEn: [
          "That hour's orders are lost forever",
          "The site halts until shipping returns",
          "Messages accumulate and shipping reads them on return",
          "Orders are sent to a random other topic with no need for any later tuning or monitoring",
        ],
        answer: 2,
        explanationAr:
          "هذا هو فك الارتباط: الوسيط يحفظ الرسائل حتى يعود المستهلك.",
        explanationEn:
          "That is decoupling: the broker keeps messages until the consumer returns.",
      },
      {
        questionAr: "أي مهمة تناسب الدفعات أكثر من التدفق؟",
        questionEn: "Which task fits batch more than streaming?",
        optionsAr: [
          "تنبيه احتيال فوري",
          "سعر سهم حي على الشاشة",
          "إشعار وصول شحنة الآن",
          "تسوية رواتب شهرية",
        ],
        optionsEn: [
          "Instant fraud alert",
          "Live stock price on screen",
          "Shipment-arrival notice now",
          "Monthly payroll settlement",
        ],
        answer: 3,
        explanationAr: "الرواتب دورية وتحتمل التأخير، فالدفعات أبسط وأرخص.",
        explanationEn:
          "Payroll is periodic and delay-tolerant, so batch is simpler and cheaper.",
      },
    ],
  },
  {
    slug: "topics-partitions-offsets-keys",
    titleAr:
      "الموضوعات (Topics) والأقسام (Partitions) والإزاحات (Offsets) والمفاتيح (Keys)",
    titleEn: "Topics, partitions, offsets, and keys",
    summaryAr:
      "كيف يقسّم Kafka الموضوع إلى أقسام متوازية، ولماذا الإزاحة عنوان الرسالة داخل قسمها، وكيف يقرر مفتاح الرسالة قسمها فيحفظ ترتيب كل عميل.",
    summaryEn:
      "How Kafka splits a topic into parallel partitions, why the offset is a message's address inside its partition, and how the message key chooses its partition, preserving each customer's order.",
    duration: "80 دقيقة",
    source: "https://kafka.apache.org/documentation/#intro_topics",
    prerequisitesAr: [
      "درس الأحداث والمنتج والمستهلك السابق.",
      "فكرة القائمة المرتبة والفهرس في Python.",
    ],
    prerequisitesEn: [
      "The previous lesson on events, producers, and consumers.",
      "The idea of an ordered list and index in Python.",
    ],
    objectivesAr: [
      "شرح القسم (Partition) بوصفه سجلًا مرتبًا مستقلًا داخل الموضوع.",
      "تعريف الإزاحة (Offset) وضمان الترتيب داخل القسم فقط لا عبر الأقسام.",
      "استخدام مفتاح الرسالة (Key) لتوجيه رسائل الكيان الواحد لقسم واحد.",
      "حساب عدد الأقسام من معدل الإنتاج والاستهلاك المستهدف.",
      "محاكاة توزيع المفاتيح على الأقسام بـPython وقراءة النتيجة.",
    ],
    objectivesEn: [
      "Explain a partition as an independent ordered log inside a topic.",
      "Define offset and the ordering guarantee inside a partition only, not across partitions.",
      "Use the message key to route one entity's messages to one partition.",
      "Size partition count from target produce and consume rates.",
      "Simulate key-to-partition routing in Python and read the result.",
    ],
    explanationAr: [
      "الموضوع الواحد قد يستقبل ملايين الرسائل في الثانية، وخادم واحد لا يكفي. لذلك يقسم Kafka الموضوع إلى أقسام (Partitions): كل قسم سجل مرتب مستقل يعيش على وسيط، وتتوزع الأقسام على وسطاء كثيرين فيعملون بالتوازي. موضوع orders بستة أقسام يعني ستة سجلات صغيرة متوازية تحمل معًا رسائل الطلبات. القسم هو وحدة التوازي والتوسع في Kafka: كلما زادت الأقسام زادت قدرة القراءة والكتابة المتزامنة، ضمن حدود سنناقشها.",
      "داخل القسم، لكل رسالة رقم تسلسلي لا يتكرر ولا يتغير: الإزاحة (Offset)، تبدأ من صفر وتزيد بواحد. الإزاحة عنوان الرسالة الدقيق: «القسم 2، إزاحة 145» يحدد رسالة واحدة في العالم. والمستهلك يتقدم بزيادة إزاحته، فإذا توقف وعاد أكمل من حيث وقف. الترتيب مضمون داخل القسم الواحد فقط: رسائل قسمين مختلفين قد تصل المستهلك بأي ترتيب نسبي، لأن لا ساعة عالمية تجمعهما. من يحتاج ترتيبًا صارمًا لرسائل كيان ما يجب أن يضمن وقوعها في قسم واحد — وهنا يأتي المفتاح.",
      "لكل رسالة مفتاح اختياري (Key) وقيمة (Value). إن وُجد المفتاح، يحسب المنتج بصمة تجزئة (Hash) للمفتاح ويختار القسم بها، فيذهب كل رسائل المفتاح نفسه — مثلًا رقم العميل — إلى القسم نفسه دائمًا، ويُحفظ ترتيبها. بلا مفتاح يوزع المنتج الرسائل بالتناوب المتوازن على الأقسام لأقصى إنتاجية لكن بلا ترتيب لأي كيان. القاعدة العملية: مفتاحك هو الكيان الذي تحتاج ترتيب أحداثه واجتماعها: customer_id للطلبات، account_id للمعاملات المالية.",
      "عدد الأقسام قرار تصميم مبكر يصعب التراجع عنه: زيادته لاحقًا ممكنة لكنها تكسر توجيه المفاتيح القديم (رسائل العميل نفسه قد تنقسم بين قسمين بعد الزيادة). احسبه من هدفك: إن كان منتج واحد يكتب 10MB/s وقسم واحد يحتمل نحو ذلك، ومستهلك واحد يعالج 5MB/s وتريد معالجة 50MB/s، تحتاج عشرة مستهلكين على الأقل أي عشرة أقسام على الأقل. ابدأ بهامش نمو معقول، وتذكر أن كل قسم ملفات وذاكرة ووصفات على الوسيط، فالأقسام بالألوف لكل وسيط عبء تشغيلي حقيقي.",
    ],
    explanationEn: [
      "One topic may receive millions of messages per second, and one server is not enough. So Kafka splits a topic into partitions: each partition is an independent ordered log living on a broker, and partitions spread across many brokers working in parallel. An orders topic with six partitions means six small parallel logs jointly carrying order messages. The partition is Kafka's unit of parallelism and scale: more partitions mean more concurrent read/write capacity, within limits we will discuss.",
      "Inside a partition, each message has a unique unchanging sequence number: the offset, starting at zero and increasing by one. The offset is the message's exact address: 'partition 2, offset 145' identifies one message in the world. A consumer advances by increasing its offset; if it stops and returns it resumes where it left off. Order is guaranteed inside one partition only: messages from two partitions may reach a consumer in any relative order, since no global clock joins them. Whoever needs strict order for an entity's messages must ensure they land in one partition — enter the key.",
      "Each message has an optional key and a value. If a key exists, the producer hashes it and picks the partition by that hash, so all messages with the same key — say a customer ID — always go to the same partition, preserving their order. Without a key the producer spreads messages round-robin across partitions for maximum throughput but no entity ordering. Practical rule: your key is the entity whose events must stay ordered and together: customer_id for orders, account_id for financial transactions.",
      "Partition count is an early design decision hard to undo: increasing it later is possible but breaks old key routing (one customer's messages may split across two partitions after the increase). Size it from your target: if one producer writes 10MB/s and a partition handles about that, and one consumer processes 5MB/s while you need 50MB/s, you need at least ten consumers, hence at least ten partitions. Start with reasonable growth headroom, and remember each partition is files, memory, and metadata on the broker, so thousands per broker are a real operational burden.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة: مفتاح العميل يحدد القسم ويحفظ الترتيب",
          en: "Simulation: the customer key picks the partition and preserves order",
        },
        paragraphs: {
          ar: [
            "نحاكي منتجًا يجزّئ مفتاح العميل على ثلاثة أقسام. لاحظ أن رسائل العميلة سارة تذهب دائمًا للقسم نفسه مرتبة، بينما تتوزع العملاء على الأقسام. جرّب تغيير عدد الأقسام إلى 4 ولاحظ أن توجيه بعض العملاء يتغير — لهذا زيادة الأقسام لاحقًا حساسة.",
          ],
          en: [
            "We simulate a producer hashing the customer key over three partitions. Notice Sara's messages always go to the same partition in order, while customers spread across partitions. Try changing the partition count to 4 and see some customers reroute — why increasing partitions later is sensitive.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# توجيه بالمفتاح: تجزئة ثابتة على عدد الأقسام\nimport zlib\npartitions = {0: [], 1: [], 2: []}\ndef produce(key, value):\n    p = zlib.crc32(key.encode()) % len(partitions)\n    partitions[p].append(value)\n    print(f"key={key} -> partition={p} offset={len(partitions[p])-1} {value}")\nproduce("sara", "order:1")\nproduce("omar", "order:2")\nproduce("sara", "pay:1")\nproduce("sara", "ship:1")\nproduce("omar", "pay:2")',
          explanation: {
            ar: "نستخدم crc32 تجزئة ثابتة عبر التشغيلات (بخلاف hash في Python المتغيرة). القسم = باقي قسمة التجزئة على عدد الأقسام. الإزاحة هي موضع الرسالة داخل قسمها. رسائل سارة الثلاث في قسم واحد بترتيب إرسالها، فمستهلك ذلك القسم يراها مرتبة حتمًا.",
            en: "We use crc32, a hash stable across runs (unlike Python's hash). Partition = hash modulo partition count. Offset is the message's position in its partition. Sara's three messages share one partition in send order, so that partition's consumer necessarily sees them ordered.",
          },
          expectedOutput:
            "key=sara -> partition=0 offset=0 order:1\nkey=omar -> partition=2 offset=0 order:2\nkey=sara -> partition=0 offset=1 pay:1\nkey=sara -> partition=0 offset=2 ship:1\nkey=omar -> partition=2 offset=1 pay:2",
        },
      },
      {
        title: {
          ar: "فحص موضوع حقيقي ووصف أقسامه بـCLI",
          en: "Inspecting a real topic and describing its partitions with the CLI",
        },
        paragraphs: {
          ar: [
            "أمر الوصف يعرض لكل قسم: القائد (Leader) الوسيط المسؤول عن القراءة والكتابة، والنسخ (Replicas)، ومجموعة النسخ المتزامنة (ISR) التي سنشرحها في درس النسخ. قراءة هذا المخرج مهارة تشغيل يومية: قسم بلا قائد أو نسخ متزامنة ناقصة إنذار مبكر.",
          ],
          en: [
            "The describe command shows per partition: the leader broker handling reads/writes, the replicas, and the in-sync replica set (ISR) explained in the replication lesson. Reading this output is a daily operations skill: a partition with no leader or a shrunken ISR is an early warning.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# وصف موضوع: قائد ونسخ لكل قسم (مخرجات موثقة)\nbin/kafka-topics.sh --bootstrap-server localhost:9092 --describe --topic orders",
          explanation: {
            ar: "ثلاثة أقسام، قائد كل منها الوسيط 1 في تجربة محلية بوسيط واحد، والنسخ والمتزامنة [1]. في عنقود إنتاجي تتوزع القادة على الوسطاء لتوازن الحمل.",
            en: "Three partitions, each led by broker 1 in a single-broker local trial, replicas and ISR [1]. In a production cluster leaders spread across brokers to balance load.",
          },
          expectedOutput:
            "Topic: orders  PartitionCount: 3  ReplicationFactor: 1\nTopic: orders  Partition: 0  Leader: 1  Replicas: 1  Isr: 1\nTopic: orders  Partition: 1  Leader: 1  Replicas: 1  Isr: 1\nTopic: orders  Partition: 2  Leader: 1  Replicas: 1  Isr: 1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "اختر مفتاحًا متوازنًا",
            en: "Choose a balanced key",
          },
          body: {
            ar: "مفتاح بقيم قليلة (كالدولة) يكدّس الرسائل في أقسام قليلة ويخنقها بينما تبقى أخرى خاملة؛ مفتاح عالي التنوع كمعرف العميل يوزع الحمل بعدل. راقب حجم كل قسم بعد الإطلاق.",
            en: "A low-cardinality key (like country) piles messages into few partitions and chokes them while others idle; a high-cardinality key like customer ID spreads load fairly. Watch per-partition size after launch.",
          },
        },
      },
      {
        title: {
          ar: "قرار: كم قسمًا وكيف تختار المفتاح؟",
          en: "Decision: how many partitions and which key?",
        },
        paragraphs: {
          ar: [
            "وازن بين توازٍ تحتاجه اليوم وهامش نمو وكلفة تشغيل كل قسم. واختر المفتاح بسؤال: «أحداث مَن يجب أن تبقى مرتبة ومجتمعة؟» فإن لم تحتج ترتيبًا لأي كيان، فبلا مفتاح أقصى توزيع. وإن احتجت ترتيبًا عالميًا لكل الرسائل فأنت تحتاج قسمًا واحدًا وتضحي بالتوازي — قرار نادر ومكلف لا تتخذه بلا سبب قاهر.",
          ],
          en: [
            "Balance parallelism needed today, growth headroom, and per-partition operating cost. Choose the key by asking: 'whose events must stay ordered and together?' If no entity needs order, keyless gives maximum spread. If you need global order for all messages you need one partition and sacrifice parallelism — a rare, costly decision never taken without a compelling reason.",
          ],
        },
        table: {
          title: {
            ar: "قرار المفتاح وعدد الأقسام",
            en: "Key and partition-count decision",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "الثمن"],
            en: ["Need", "Choice", "Cost"],
          },
          rows: [
            {
              cellsAr: [
                "ترتيب أحداث كل عميل",
                "مفتاح = معرف العميل",
                "احتمال انحراف إن عميل ضخم جدًا",
              ],
              cellsEn: [
                "Order per customer",
                "Key = customer ID",
                "Skew risk if one customer is huge",
              ],
            },
            {
              cellsAr: [
                "أقصى إنتاجية بلا ترتيب",
                "بلا مفتاح، توزيع متناوب",
                "لا ترتيب لأي كيان",
              ],
              cellsEn: [
                "Maximum throughput, no order",
                "No key, round-robin",
                "No entity ordering",
              ],
            },
            {
              cellsAr: [
                "ترتيب عالمي صارم",
                "قسم واحد",
                "لا توازي، سقف إنتاجية منخفض",
              ],
              cellsEn: [
                "Strict global order",
                "One partition",
                "No parallelism, low throughput ceiling",
              ],
            },
            {
              cellsAr: [
                "نمو مستقبلي كبير",
                "أقسام أكثر من حاجة اليوم بهامش",
                "ملفات وذاكرة وعبء إعادة توازن",
              ],
              cellsEn: [
                "Large future growth",
                "More partitions than today, with headroom",
                "Files, memory, rebalance burden",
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
          ar: "الترتيب ليس عالميًا",
          en: "Order is not global",
        },
        body: {
          ar: "أشهر خطأ مبتدئين: افتراض أن المستهلك يرى الرسائل بترتيب إرسالها عبر كل الأقسام. الضمان داخل القسم فقط؛ صمم مفتاحك على هذا الأساس.",
          en: "The most common beginner mistake: assuming a consumer sees messages in send order across all partitions. The guarantee is per partition only; design your key on that basis.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "زيادة الأقسام تكسر التوجيه القديم",
          en: "Adding partitions breaks old routing",
        },
        body: {
          ar: "بعد الزيادة قد تذهب رسائل العميل الجديد لقسم مختلف عن رسائله القديمة فينكسر ترتيبه مؤقتًا؛ خطط العدد من البداية بهامش نمو.",
          en: "After an increase, a customer's new messages may go to a different partition than old ones, temporarily breaking their order; plan the count upfront with growth headroom.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "الإزاحة لا تعني الوقت",
          en: "Offset is not time",
        },
        body: {
          ar: "إزاحة أكبر تعني أحدث داخل القسم نفسه فقط؛ لا تقارن إزاحات قسمين لاستنتاج أي رسالة أسبق زمنيًا.",
          en: "A larger offset means newer only within the same partition; never compare offsets across partitions to infer which message came first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب عدد الأقسام",
          en: "Exercise: size the partitions",
        },
        prompt: {
          ar: "هدفك معالجة 120MB/s، المستهلك الواحد يعالج 15MB/s، وقسم واحد يحتمل كتابة 30MB/s وهدف الكتابة 90MB/s. كم قسمًا على الأقل؟",
          en: "Target processing 120MB/s, one consumer handles 15MB/s, one partition sustains 30MB/s writes with a 90MB/s write target. Minimum partitions?",
        },
        requirements: {
          ar: ["حساب من جهة الاستهلاك والكتابة معًا.", "أخذ الأكبر مع تعليل."],
          en: [
            "Compute from both consume and write sides.",
            "Take the larger with reasoning.",
          ],
        },
        hint: {
          ar: "الأقسام تحدّ عدد المستهلكين المتوازين وسرعة الكتابة معًا.",
          en: "Partitions cap both parallel consumers and write speed.",
        },
        solution: {
          language: "python",
          code: '# عدد الأقسام: الأكبر من حاجة القراءة والكتابة\nimport math\nfor_consume = math.ceil(120 / 15)\nfor_write = math.ceil(90 / 30)\nprint("consume needs", for_consume)\nprint("write needs", for_write)\nprint("partitions at least", max(for_consume, for_write))',
          explanation: {
            ar: "ثمانية أقسام على الأقل، ويضاف هامش نمو عمليًا.",
            en: "At least eight partitions, plus practical growth headroom.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مفتاح أم لا؟",
          en: "Exercise: key or not?",
        },
        prompt: {
          ar: "لأحداث: قياسات حرارة حساسات، تحويلات حساب بنكي، نقرات إعلانات لتحليل إجمالي. اختر مفتاحًا لكل أو بلا مفتاح وعلل.",
          en: "For events: sensor temperature readings, bank-account transfers, ad clicks for aggregate analysis. Choose a key or none for each and justify.",
        },
        requirements: {
          ar: ["قرار وتعليل لكل نوع.", "ذكر الكيان الذي يحتاج ترتيبًا إن وجد."],
          en: [
            "Decision and reason per type.",
            "Name the entity needing order if any.",
          ],
        },
        hint: {
          ar: "اسأل عن كل: أحداث مَن يجب ألا تتقدم إحداها على الأخرى؟",
          en: "Ask of each: whose events must not overtake each other?",
        },
        solution: {
          language: "python",
          code: '# مفتاح = الكيان صاحب الترتيب المطلوب\nchoices = {\n    "sensor readings": "key=sensor_id",\n    "bank transfers": "key=account_id",\n    "ad clicks aggregate": "no key",\n}\nfor event, choice in choices.items():\n    print(event, "->", choice)',
          explanation: {
            ar: "الحساس والحساب كيانان مرتبان، والنقرات الإجمالية لا تحتاج ترتيبًا.",
            en: "Sensor and account are ordered entities; aggregate clicks need no order.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القسم سجل مرتب مستقل ووحدة التوازي والتوسع.",
      "الإزاحة عنوان الرسالة التسلسلي داخل قسمها.",
      "الترتيب مضمون داخل القسم فقط لا عبر الأقسام.",
      "المفتاح نفسه يذهب دائمًا للقسم نفسه فيحفظ ترتيب الكيان.",
      "بلا مفتاح أقصى توزيع وبلا ترتيب لأي كيان.",
      "عدد الأقسام قرار مبكر: احسبه بهامش نمو ولا تبالغ.",
    ],
    takeawaysEn: [
      "A partition is an independent ordered log and the unit of parallelism and scale.",
      "The offset is a message's sequence address inside its partition.",
      "Order is guaranteed inside a partition only, not across partitions.",
      "The same key always goes to the same partition, preserving entity order.",
      "Keyless gives maximum spread and no entity ordering.",
      "Partition count is an early decision: size it with headroom, do not overdo it.",
    ],
    glossary: [
      {
        term: "القسم (Partition)",
        definition: {
          ar: "سجل مرتب مستقل داخل الموضوع على وسيط.",
          en: "An independent ordered log inside a topic on a broker.",
        },
      },
      {
        term: "الإزاحة (Offset)",
        definition: {
          ar: "الرقم التسلسلي للرسالة داخل قسمها.",
          en: "A message's sequence number inside its partition.",
        },
      },
      {
        term: "المفتاح (Key)",
        definition: {
          ar: "قيمة تحدد قسم الرسالة بالتجزئة وتحفظ ترتيب الكيان.",
          en: "A value whose hash picks the partition and preserves entity order.",
        },
      },
      {
        term: "القائد (Leader)",
        definition: {
          ar: "الوسيط المسؤول عن قراءة وكتابة قسم.",
          en: "The broker handling a partition's reads and writes.",
        },
      },
      {
        term: "التجزئة (Hash)",
        definition: {
          ar: "بصمة رقمية ثابتة من المفتاح لاختيار القسم.",
          en: "A stable numeric fingerprint of the key choosing the partition.",
        },
      },
      {
        term: "الانحراف (Skew)",
        definition: {
          ar: "تكدس الحمل في أقسام قليلة بسبب مفتاح غير متوازن.",
          en: "Load piling into few partitions from an unbalanced key.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# مفتاح العميل يثبت القسم ويحفظ الترتيب\nimport zlib\nfor key,val in [('sara','order:1'),('omar','order:2'),('sara','pay:1')]:\n    print(key,'-> partition',zlib.crc32(key.encode())%3,val)",
    quiz: [
      {
        questionAr: "أين يضمن Kafka ترتيب الرسائل؟",
        questionEn: "Where does Kafka guarantee message order?",
        optionsAr: [
          "داخل القسم الواحد فقط",
          "عبر كل أقسام الموضوع مجتمعة بترتيب الإرسال العالمي",
          "بين كل الموضوعات في العنقود كله",
          "لا يضمن أي ترتيب إطلاقًا حتى داخل القسم",
        ],
        optionsEn: [
          "Inside a single partition only",
          "Across all topic partitions in global send order",
          "Across all topics in the whole cluster",
          "No order anywhere, not even in a partition",
        ],
        answer: 0,
        explanationAr: "الضمان قسميّ؛ لهذا يوجه المفتاح أحداث الكيان لقسم واحد.",
        explanationEn:
          "The guarantee is per partition; hence keys route an entity to one partition.",
      },
      {
        questionAr: "رسائل عميل بمفتاح customer_id تذهب إلى؟",
        questionEn: "Messages keyed by customer_id go to?",
        optionsAr: [
          "قسم عشوائي جديد كل مرة",
          "القسم نفسه دائمًا ما دام عدد الأقسام ثابتًا",
          "الوسيط الأقرب جغرافيًا للمستهلك",
          "موضوع منفصل لكل عميل تلقائيًا",
        ],
        optionsEn: [
          "A new random partition each time",
          "The same partition while partition count is fixed",
          "The broker nearest the consumer",
          "A separate topic per customer automatically",
        ],
        answer: 1,
        explanationAr: "تجزئة المفتاح ثابتة، فالقسم ثابت بعدد أقسام ثابت.",
        explanationEn:
          "The key hash is stable, so the partition is stable at fixed count.",
      },
      {
        questionAr:
          "موضوع بستة أقسام ومجموعة مستهلكين واحدة فيها عشرة مستهلكين. كم يعمل فعليًا؟",
        questionEn:
          "Topic with six partitions, one consumer group of ten. How many actually work?",
        optionsAr: [
          "العشرة كلهم بالتساوي",
          "واحد فقط والباقي احتياط دون حاجة لأي ضبط أو مراقبة لاحقة",
          "ستة كحد أقصى والباقي خامل",
          "لا أحد حتى يقل العدد",
        ],
        optionsEn: [
          "All ten equally",
          "Only one, rest are standby with no need for any later tuning or monitoring",
          "At most six; the rest idle",
          "None until the count drops",
        ],
        answer: 2,
        explanationAr:
          "القسم يُسند لمستهلك واحد داخل المجموعة، فالأقسام سقف التوازي.",
        explanationEn:
          "A partition goes to one consumer in a group, so partitions cap parallelism.",
      },
      {
        questionAr: "لماذا زيادة الأقسام لاحقًا حساسة؟",
        questionEn: "Why is adding partitions later sensitive?",
        optionsAr: [
          "تحذف كل الرسائل القديمة فورًا مهما كانت طبيعة البيانات وحجم الحمل",
          "تغير اسم الموضوع تلقائيًا",
          "تمنع المنتجين من الإرسال أسبوعًا",
          "قد تنقسم رسائل المفتاح الواحد بين قسمين فينكسر ترتيبها",
        ],
        optionsEn: [
          "It deletes all old messages instantly whatever the data nature and load size",
          "It renames the topic automatically",
          "It blocks producers for a week",
          "One key's messages may split across partitions, breaking order",
        ],
        answer: 3,
        explanationAr: "باقي قسمة التجزئة يتغير بتغير عدد الأقسام.",
        explanationEn: "The hash modulo changes when partition count changes.",
      },
    ],
  },
];
