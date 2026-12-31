import type { CourseLesson } from "@/data/course-types";

export const kafkaStreamingUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "performance-tuning-throughput-latency",
    titleAr:
      "ضبط الأداء (Performance Tuning): الإنتاجية (Throughput) والتأخير (Latency) والاختناقات",
    titleEn: "Performance tuning: throughput, latency, and bottlenecks",
    summaryAr:
      "قياس قبل ضبط: أين الاختناق منتجًا أم وسيطًا أم مستهلكًا، ومقايضات تجميع وضغط وأقسام وذاكرة، وضبط منهجي بتجربة واحدة وقياس أثرها.",
    summaryEn:
      "Measure before tuning: where the bottleneck is — producer, broker, or consumer — trade-offs of batching, compression, partitions, and memory, and methodical tuning with one experiment and measured effect.",
    duration: "85 دقيقة",
    source: "https://kafka.apache.org/documentation/#producerconfigs",
    prerequisitesAr: [
      "إعدادات منتج ومستهلك وأقسام ومراقبة تأخر.",
      "فكرة قياس زمن ومعدل قبل وبعد تغيير.",
    ],
    prerequisitesEn: [
      "Producer/consumer settings, partitions, and lag monitoring.",
      "The idea of measuring latency and rate before and after a change.",
    ],
    objectivesAr: [
      "تحديد اختناق بقياسات منتج ووسيط ومستهلك قبل أي ضبط.",
      "شرح مقايضة تجميع وضغط بين إنتاجية وتأخير ومعالج.",
      "ضبط جلب مستهلك ودفعات معالجة لمواكبة إنتاج.",
      "تمييز اختناق قسم ساخن من نقص أقسام عام.",
      "تجربة ضبط واحدة بقياس قبل وبعد واستنتاج موثق.",
    ],
    objectivesEn: [
      "Locate a bottleneck with producer, broker, and consumer measurements before tuning.",
      "Explain batching/compression trade-off among throughput, latency, and CPU.",
      "Tune consumer fetch and processing batches to keep up with production.",
      "Distinguish hot-partition bottleneck from general partition shortage.",
      "One tuning experiment with before/after measurement and documented conclusion.",
    ],
    explanationAr: [
      "ضبط الأداء بلا قياس تخمين مكلف. حدد الاختناق أولًا: منتج بطيء الإرسال؟ ذاكرته تمتلئ وردوده تتأخر. وسيط مختنق؟ قرص أو شبكة أو معالج مشبع وزمن طلبات مرتفع. مستهلك متأخر؟ تأخره ينمو ومعالجته أبطأ من الإنتاج. كل اختناق علاجه مختلف، وزيادة أقسام لا تصلح معالجة مستهلك بطيئة لكل رسالة، وتجميع أكبر لا يصلح قرص وسيط ممتلئًا. قس خط أساس، غيّر عاملًا واحدًا، قس مجددًا، وثّق.",
      "مقايضات المنتج: تجميع أكبر وlinger أطول إنتاجية أعلى وتأخير أكبر. ضغط أقوى كzstd شبكة وقرص أقل ومعالج أكثر عند الطرفين. إقرارات all متانة وتأخير نسخ. لا إعداد أفضل مطلقًا بل منحنى مقايضة تختار نقطته بحسب أقصى تأخير مقبول وهدف إنتاجية. رسائل صغيرة كثيرة تستفيد تجميعًا وضغطًا هائلًا، ورسائل ضخمة قليلة قد لا تستحق ضغطًا يستهلك معالجًا بلا توفير يذكر — قس بياناتك أنت لا بيانات أمثلة عامة.",
      "مستهلك متأخر علاجه بحسب سببه: معالجة بطيئة لكل رسالة تسرع بتحسين كود أو توازي داخل المستهلك أو مستهلكين أكثر حتى سقف الأقسام. جلب صغير متكرر يضبط بـfetch.min.bytes وmax.poll.records لتوازن كفاءة ومهلة استطلاع. قسم ساخن واحد بمفتاح منحرف يخنق مستهلكه بينما غيره خامل، وعلاجه مفتاح أعدل أو تقسيم كيان ضخم، لا مستهلكون أكثر بلا قسم يقابلهم. شخّص توزيع الحمل على الأقسام قبل شراء عتاد.",
      "وسيط مختنق: قرص بطيء أو ممتلئ يرفع زمن كتابة، وشبكة مشبعة بنسخ وقراءات مجموعات كثيرة، وذاكرة صفحة (Page Cache) صغيرة تخرج بيانات ساخنة من الذاكرة لقرص. Kafka يعتمد ذاكرة نظام التشغيل الصفحية اعتمادًا كبيرًا، فذاكرة وسيط وفيرة ليست ترفًا. توزيع قادة الأقسام ونسخها على وسطاء ومناطق يوازن حملًا، وإعادة توزيع مخططة بلا إغراق شبكة أثناء ذروة. كل ضبط وسيط يختبر بحمل واقعي ومراقبة أثره في زمن طلبات وتأخر نسخ.",
    ],
    explanationEn: [
      "Performance tuning without measurement is expensive guessing. Locate the bottleneck first: slow producer? Its buffer fills and callbacks lag. Choked broker? Disk, network, or CPU saturated with high request latency. Lagging consumer? Its lag grows and processing is slower than production. Each bottleneck has a different cure; more partitions do not fix slow per-message consumer processing, and larger batching does not fix a full broker disk. Measure a baseline, change one factor, measure again, document.",
      "Producer trade-offs: larger batching and longer linger mean higher throughput and greater latency. Stronger compression like zstd means less network and disk, more CPU at both ends. Acks=all means durability and replication latency. No setting is best absolutely; it is a trade-off curve whose point you choose by acceptable latency and throughput target. Many small messages benefit hugely from batching and compression; few huge messages may not deserve CPU-hungry compression with little saving — measure your data, not generic examples.",
      "A lagging consumer's cure depends on cause: slow per-message processing speeds up by code optimisation, parallelism inside the consumer, or more consumers up to the partition ceiling. Small frequent fetches tune via fetch.min.bytes and max.poll.records balancing efficiency and poll timeout. One hot partition from a skewed key chokes its consumer while others idle; its cure is a fairer key or splitting a huge entity, not more consumers with no matching partition. Diagnose load distribution across partitions before buying hardware.",
      "A choked broker: slow or full disk raises write latency; network saturates with replication and many groups' reads; small page cache evicts hot data from memory to disk. Kafka relies heavily on the operating system's page cache, so generous broker memory is not luxury. Spreading partition leaders and replicas across brokers and zones balances load, with planned reassignment not flooding network at peak. Every broker tuning is tested under realistic load watching request latency and replica lag.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة: تجربة ضبط تجميع بقياس قبل وبعد",
          en: "Simulation: batching tuning experiment with before/after measurement",
        },
        paragraphs: {
          ar: [
            "نموذج حسابي مبسط: رسائل في الثانية بطلبات شبكة قبل تجميع وبعده، وتأخير مضاف. الأرقام نموذج تعليمي لاتجاه المقايضة لا قياس عنقود حقيقي، ووثّق ذلك.",
          ],
          en: [
            "A simplified calculation model: messages per second in network requests before and after batching, with added latency. Numbers are a teaching model of trade-off direction, not real-cluster measurement, and that is documented.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# نموذج مقايضة تجميع: طلبات شبكة مقابل تأخير مضاف\nrate = 10000  # رسالة في الثانية\nfor batch in [1, 10, 100]:\n    requests = rate // batch\n    print(f"batch {batch}: {requests} requests/sec")\nprint("linger 20ms adds up to 20ms latency for far fewer requests")',
          explanation: {
            ar: "طلبات أقل تعني عبء شبكة ومعالج أقل لكل رسالة، بثمن انتظار تجميع. حجم المنفعة الحقيقي يقاس على عنقودك وبياناتك؛ النموذج يري الاتجاه فقط.",
            en: "Fewer requests mean less network and CPU overhead per message, at batching-wait price. Real benefit size is measured on your cluster and data; the model shows direction only.",
          },
          expectedOutput:
            "batch 1: 10000 requests/sec\nbatch 10: 1000 requests/sec\nbatch 100: 100 requests/sec\nlinger 20ms adds up to 20ms latency for far fewer requests",
        },
      },
      {
        title: {
          ar: "تشخيص قسم ساخن من توزيع أحجام",
          en: "Diagnosing a hot partition from size distribution",
        },
        paragraphs: {
          ar: [
            "أحجام أقسام موضوع غير متوازنة بشدة تشير مفتاحًا منحرفًا أو كيانًا ضخمًا. علاجها مفتاح أعدل لا مستهلكون إضافيون خاملون.",
          ],
          en: [
            "Severely unbalanced topic partition sizes indicate a skewed key or huge entity. Its cure is a fairer key, not extra idle consumers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# كشف قسم ساخن من أحجام أقسام\nsizes_gb = [12, 11, 13, 95, 12, 11]\navg = sum(sizes_gb) / len(sizes_gb)\nhottest = max(sizes_gb)\nprint("partition sizes GB:", sizes_gb)\nprint(f"average {avg:.0f} GB, hottest {hottest} GB = {hottest/avg:.1f}x average")\nprint("diagnosis: key skew, fix key or split huge entity")',
          explanation: {
            ar: "قسم بأضعاف متوسطه يخنق مستهلكه ووسيطه بينما الباقي مرتاح. راجع توزيع قيم المفتاح: عميل واحد ضخم أو مفتاح قليل التنوع كدولة.",
            en: "A partition multiples of its average chokes its consumer and broker while the rest relax. Review key value distribution: one huge customer or low-cardinality key like country.",
          },
          expectedOutput:
            "partition sizes GB: [12, 11, 13, 95, 12, 11]\naverage 26 GB, hottest 95 GB = 3.7x average\ndiagnosis: key skew, fix key or split huge entity",
        },
      },
      {
        title: {
          ar: "قرار ضبط بحسب اختناق مشخص",
          en: "Tuning decision by diagnosed bottleneck",
        },
        paragraphs: {
          ar: [
            "لا ضبط بلا تشخيص: كل عرض له قياس يثبته وعلاج يناسبه وقياس بعد يثبت أثره. جدول يربط عرضًا بفحص وعلاج حتى لا تتحول الإعدادات لطقوس منسوخة.",
          ],
          en: [
            "No tuning without diagnosis: each symptom has a proving measurement, fitting cure, and after-measurement proving effect. A table linking symptom, check, and cure so settings do not become copied rituals.",
          ],
        },
        table: {
          title: {
            ar: "قرار ضبط بحسب اختناق",
            en: "Tuning decision by bottleneck",
          },
          headers: {
            ar: ["العرض", "الفحص", "العلاج المرجح"],
            en: ["Symptom", "Check", "Likely cure"],
          },
          rows: [
            {
              cellsAr: [
                "ذاكرة منتج تمتلئ وردود تتأخر",
                "معدل إرسال وزمن إقرار وسيط",
                "تجميع وضغط أو وسيط أسرع بحسب قياس",
              ],
              cellsEn: [
                "Producer buffer fills, callbacks lag",
                "Send rate and broker ack latency",
                "Batching/compression or faster broker by measurement",
              ],
            },
            {
              cellsAr: [
                "تأخر مجموعة ينمو وكل الأقسام متوازنة",
                "زمن معالجة رسالة وعدد مستهلكين",
                "تسريع معالجة أو مستهلكون حتى سقف أقسام",
              ],
              cellsEn: [
                "Group lag grows, partitions balanced",
                "Per-message processing time, consumer count",
                "Faster processing or consumers to partition ceiling",
              ],
            },
            {
              cellsAr: [
                "قسم واحد ساخن وباقي خامل",
                "توزيع أحجام أقسام وقيم مفتاح",
                "مفتاح أعدل أو تقسيم كيان ضخم",
              ],
              cellsEn: [
                "One hot partition, rest idle",
                "Partition sizes and key values",
                "Fairer key or split huge entity",
              ],
            },
            {
              cellsAr: [
                "زمن طلبات وسيط مرتفع عام",
                "قرص وشبكة ومعالج وذاكرة صفحة",
                "عتاد أو توزيع قادة أو احتفاظ أقصر",
              ],
              cellsEn: [
                "Generally high broker request latency",
                "Disk, network, CPU, page cache",
                "Hardware, leader spread, or shorter retention",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "عامل واحد وقياس قبل وبعد",
            en: "One factor, before/after measurement",
          },
          body: {
            ar: "غيّر إعدادًا واحدًا وقس أثره في إنتاجية وتأخير، وإلا لا تعرف سبب تحسن أو سوء ولا تستطيع التراجع بثقة.",
            en: "Change one setting and measure its throughput/latency effect, else you cannot know the cause of improvement or worsening nor roll back confidently.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تغيير إعدادات كثيرة دفعة واحدة",
          en: "Changing many settings at once",
        },
        body: {
          ar: "إن تحسن أو ساء لا تعرف السبب؛ عامل واحد وقياس قبل وبعد وتوثيق، وإلا ضبطك خرافة لا هندسة.",
          en: "If it improves or worsens you cannot know why; one factor, before/after measurement, documentation, else tuning is superstition not engineering.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مستهلكون أكثر بلا أقسام تقابلهم",
          en: "More consumers with no matching partitions",
        },
        body: {
          ar: "داخل مجموعة، مستهلك بلا قسم خامل؛ سقف التوازي عدد الأقسام وقسم ساخن لا يعالجه عدد مستهلكين.",
          en: "Inside a group, a consumer without partition idles; parallelism ceiling is partition count and a hot partition is not cured by consumer count.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "ضغط أقوى دائمًا ليس أفضل",
          en: "Stronger compression is not always better",
        },
        body: {
          ar: "ضغط يستهلك معالج منتج ومستهلك؛ رسائل ضخمة غير قابلة لضغط قد تخسر أكثر مما تكسب شبكة وقرصًا. قس بياناتك.",
          en: "Compression consumes producer and consumer CPU; huge incompressible messages may lose more than network/disk gains. Measure your data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شخّص ثلاثة اختناقات",
          en: "Exercise: diagnose three bottlenecks",
        },
        prompt: {
          ar: "أعراض: تأخر ينمو وأقسام متوازنة ومعالجة رسالة بطيئة، قسم ساخن وحده، ذاكرة منتج ممتلئة وزمن إقرار وسيط مرتفع وقرص مشبع. شخّص وعلاج كل.",
          en: "Symptoms: lag grows, partitions balanced, per-message processing slow; one hot partition alone; producer buffer full, broker ack latency high, disk saturated. Diagnose and cure each.",
        },
        requirements: {
          ar: ["تشخيص وعلاج لكل عرض.", "قياس إثبات قبل وبعد لكل."],
          en: [
            "Diagnosis and cure per symptom.",
            "Proving before/after measurement per case.",
          ],
        },
        hint: {
          ar: "اختناق مستهلك أم مفتاح أم وسيط؟",
          en: "Consumer, key, or broker bottleneck?",
        },
        solution: {
          language: "python",
          code: '# تشخيص اختناق وعلاجه\ncases = {\n    "lag + balanced + slow processing": "speed processing / more consumers to partition cap",\n    "one hot partition": "fairer key or split huge entity",\n    "producer full + broker disk saturated": "broker disk capacity / retention / spread leaders",\n}\nfor symptom, cure in cases.items():\n    print(symptom, "->", cure)',
          explanation: {
            ar: "كل عرض علاج مختلف؛ ضبط واحد للكل خطأ.",
            en: "Each symptom a different cure; one tuning for all is wrong.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تجربة ضبط موثقة",
          en: "Exercise: documented tuning experiment",
        },
        prompt: {
          ar: "صمم تجربة رفع linger من 0 إلى 20ms لموضوع قياسات: خط أساس، مقاييس نجاح، حد تأخير مقبول، وقرار تراجع إن ساء.",
          en: "Design an experiment raising linger 0 to 20ms for a measurements topic: baseline, success metrics, acceptable latency bound, and rollback decision if worse.",
        },
        requirements: {
          ar: [
            "عامل واحد وقياس قبل وبعد.",
            "معيار نجاح وتراجع معلنان قبل التجربة.",
          ],
          en: [
            "One factor, before/after measurement.",
            "Success and rollback criteria declared before experiment.",
          ],
        },
        hint: {
          ar: "عرّف النجاح قبل رؤية النتيجة حتى لا تبرر أي نتيجة.",
          en: "Define success before seeing results so you do not rationalise any outcome.",
        },
        solution: {
          language: "python",
          code: '# تجربة ضبط بعامل واحد ومعيار معلن\nbaseline = {"requests_per_sec": 10000, "p95_latency_ms": 8}\nafter = {"requests_per_sec": 1200, "p95_latency_ms": 26}\nprint("baseline", baseline)\nprint("after linger 20ms", after)\nprint("keep if requests drop >50% and p95 < 40ms:", after["requests_per_sec"] < 5000 and after["p95_latency_ms"] < 40)',
          explanation: {
            ar: "أرقام نموذجية لشكل التجربة؛ قياسك الحقيقي على عنقودك وبياناتك.",
            en: "Model numbers for experiment shape; your real measurement on your cluster and data.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قس وحدد اختناقًا قبل أي ضبط، وغيّر عاملًا واحدًا كل مرة.",
      "تجميع وضغط إنتاجية أعلى بثمن تأخير ومعالج يقاس.",
      "مستهلك متأخر علاجه بحسب معالجة أو توازٍ أو قسم ساخن.",
      "قسم ساخن مفتاح منحرف يعالج بمفتاح أعدل لا مستهلكين خاملين.",
      "ذاكرة صفحة الوسيط وقرصه وشبكته حدود أداء حقيقية.",
      "وثّق خط أساس وتغييرًا ونتيجة وقرار إبقاء أو تراجع.",
    ],
    takeawaysEn: [
      "Measure and locate the bottleneck before tuning; change one factor at a time.",
      "Batching and compression raise throughput at measured latency and CPU price.",
      "Lagging consumer cure depends on processing, parallelism, or hot partition.",
      "Hot partition is key skew cured by fairer key, not idle consumers.",
      "Broker page cache, disk, and network are real performance limits.",
      "Document baseline, change, result, and keep-or-rollback decision.",
    ],
    glossary: [
      {
        term: "الإنتاجية (Throughput)",
        definition: {
          ar: "كمية بيانات أو رسائل تعالج في وحدة زمن.",
          en: "Amount of data or messages processed per unit time.",
        },
      },
      {
        term: "التأخير (Latency)",
        definition: {
          ar: "زمن من إرسال رسالة حتى إقرارها أو معالجتها.",
          en: "Time from sending a message to its ack or processing.",
        },
      },
      {
        term: "الاختناق (Bottleneck)",
        definition: {
          ar: "المكوّن الأبطأ الذي يحد سرعة النظام كله.",
          en: "Slowest component limiting whole-system speed.",
        },
      },
      {
        term: "ذاكرة الصفحة (Page Cache)",
        definition: {
          ar: "ذاكرة نظام تشغيل تحتفظ ببيانات قرص ساخنة لقراءة سريعة.",
          en: "OS memory holding hot disk data for fast reads.",
        },
      },
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "قياس أداء قبل تغيير للمقارنة العادلة بعده.",
          en: "Performance measurement before a change for fair after comparison.",
        },
      },
      {
        term: "انحراف المفتاح (Key Skew)",
        definition: {
          ar: "توزيع غير عادل لقيم مفتاح يكدس الحمل في أقسام قليلة.",
          en: "Unfair key-value distribution piling load into few partitions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# تجميع يقلل طلبات بثمن تأخير انتظار\nfor batch in [1,10,100]: print('batch',batch,'requests/sec',10000//batch)",
    quiz: [
      {
        questionAr:
          "تأخر مجموعة ينمو وقسم واحد ساخن وباقي الأقسام خاملة. العلاج المرجح؟",
        questionEn:
          "Group lag grows, one hot partition, rest idle. Likely cure?",
        optionsAr: [
          "مستهلكون أكثر بلا أقسام في جميع الحالات دون أي استثناء يذكر",
          "مفتاح أعدل أو تقسيم كيان ضخم",
          "حذف الموضوع كله",
          "رفع linger المنتج فقط",
        ],
        optionsEn: [
          "More consumers without partitions in all cases without any exception worth mentioning",
          "Fairer key or split huge entity",
          "Delete whole topic",
          "Only raise producer linger",
        ],
        answer: 1,
        explanationAr: "انحراف مفتاح لا يعالجه عدد مستهلكين خاملين.",
        explanationEn: "Key skew is not cured by idle consumer count.",
      },
      {
        questionAr: "رفع linger.ms أثره المتوقع غالبًا؟",
        questionEn: "Raising linger.ms expected effect usually?",
        optionsAr: [
          "تأخير أقل وطلبات أكثر",
          "لا أثر في أي مقياس",
          "إنتاجية أعلى وتأخير إضافي حتى قيمة الانتظار",
          "حذف رسائل قديمة أسرع",
        ],
        optionsEn: [
          "Lower latency, more requests",
          "No effect on any metric",
          "Higher throughput, added latency up to wait value",
          "Faster old-message deletion",
        ],
        answer: 2,
        explanationAr: "انتظار تجميع يملأ دفعات أكبر بثمن تأخير.",
        explanationEn: "Batching wait fills larger batches at latency price.",
      },
      {
        questionAr: "أول خطوة ضبط أداء احترافية؟",
        questionEn: "First professional performance-tuning step?",
        optionsAr: [
          "نسخ إعدادات من مدونة مشهورة",
          "تغيير عشرة إعدادات دفعة واحدة",
          "شراء عتاد أكبر فورًا",
          "قياس خط أساس وتحديد اختناق",
        ],
        optionsEn: [
          "Copy settings from a famous blog",
          "Change ten settings at once",
          "Buy bigger hardware immediately",
          "Measure baseline and locate bottleneck",
        ],
        answer: 3,
        explanationAr: "بلا قياس وتشخيص الضبط تخمين مكلف.",
        explanationEn:
          "Without measurement and diagnosis tuning is costly guessing.",
      },
      {
        questionAr: "ضغط zstd أقوى من lz4 غالبًا. مقايضته؟",
        questionEn: "zstd usually compresses stronger than lz4. Its trade-off?",
        optionsAr: [
          "شبكة وقرص أقل ومعالج أكثر عند الطرفين",
          "لا معالج إطلاقًا في أي طرف مهما كانت طبيعة البيانات وحجم الحمل",
          "تأخير صفر دائمًا",
          "إلغاء الحاجة لنسخ",
        ],
        optionsEn: [
          "Less network/disk, more CPU at both ends",
          "No CPU at either end at all whatever the data nature and load size",
          "Always zero latency",
          "Removes need for replicas",
        ],
        answer: 0,
        explanationAr: "كل توفير مورد يكلف موردًا آخر يقاس.",
        explanationEn: "Every resource saving costs another measured resource.",
      },
    ],
  },
  {
    slug: "failure-recovery-disaster-replication",
    titleAr:
      "الفشل والاسترداد (Failure and Recovery) والنسخ بين العناقيد (Cross-Cluster Replication) وخطة الكوارث",
    titleEn:
      "Failure and recovery, cross-cluster replication, and disaster planning",
    summaryAr:
      "ماذا يحدث عند موت وسيط أو منطقة أو مركز بيانات كامل، وكيف تنسخ بين عناقيد بـMirrorMaker 2، وهدفا زمن ونقطة استرداد يحددان تصميمك وكلفته.",
    summaryEn:
      "What happens when a broker, zone, or whole data centre dies, how to replicate between clusters with MirrorMaker 2, and recovery time/point objectives defining your design and cost.",
    duration: "85 دقيقة",
    source: "https://kafka.apache.org/documentation/#rep-throttled",
    prerequisitesAr: [
      "النسخ وISR وKRaft ومراقبة صحة عنقود.",
      "فكرة نسخ احتياطي واسترداد بعد عطل.",
    ],
    prerequisitesEn: [
      "Replication, ISR, KRaft, and cluster health monitoring.",
      "The idea of backup and recovery after failure.",
    ],
    objectivesAr: [
      "شرح تحمل موت وسيط ومنطقة توافر بتصميم نسخ مناسب.",
      "تعريف هدفي زمن الاسترداد RTO ونقطة الاسترداد RPO وأثرهما في كلفة.",
      "وصف MirrorMaker 2 نسخًا بين عناقيد وحدود إزاحات ومجموعات.",
      "تمييز نشط-خامل من نشط-نشط ومخاطر تعارض كتابة.",
      "كتابة خطة استرداد مختبرة بتمرين فشل مجدول.",
    ],
    objectivesEn: [
      "Explain tolerating broker and availability-zone death by fitting replica design.",
      "Define recovery time and point objectives and their cost effect.",
      "Describe MirrorMaker 2 cross-cluster replication and offset/group limits.",
      "Distinguish active-passive from active-active and write-conflict risks.",
      "Write a tested recovery plan with a scheduled failure drill.",
    ],
    explanationAr: [
      "موت وسيط حدث عادي مخطط له: نسخ ثلاث وحد أدنى متزامن اثنتان وانتخاب قائد من ISR يبقون الخدمة كاتبة وقارئة، ثم يعاد توزيع نسخ الميت أو يستبدل. موت منطقة توافر (Availability Zone) أكبر: نسخ موزعة على مناطق بوعي رفوف (Rack Awareness) تبقي نسخة حية، لكن زمن نسخ عبر مناطق يضيف تأخير إقرار. صمم لتحمل فشل واحد على الأقل بلا فقد ولا توقف، واختبره بقتل وسيط في بيئة آمنة قبل أن يختبره الواقع في ذروة.",
      "هدفان يحكمان تصميم الكوارث: زمن الاسترداد (Recovery Time Objective, RTO) أقصى توقف مقبول حتى عودة الخدمة، ونقطة الاسترداد (Recovery Point Objective, RPO) أقصى فقد بيانات مقبول زمنيًا، كخمس دقائق أحداث. RTO دقائق وRPO صفر يعني عنقودًا احتياطيًا متزامنًا تقريبًا وكلفة عالية وتشغيلًا معقدًا. RTO ساعات وRPO ساعة يعني أرشفة دورية واستردادًا أرخص. لا تصمم كارثة بلا رقمين يوقعهما عمل يتحمل كلفتهما، وإلا اشتريت إما وهمًا أو إسرافًا.",
      "النسخ بين عناقيد بـMirrorMaker 2 — مبني على Connect — ينسخ موضوعات من عنقود مصدر لهدف، مع ترجمة إزاحات مجموعات مستهلكين تقريبيًا حتى تستأنف مجموعات في الهدف قرب مواضعها. نمط نشط-خامل (Active-Passive): عنقود يكتب وآخر احتياطي يستقبل نسخًا ويُفعّل عند كارثة، أبسط وأأمن. نشط-نشط (Active-Active) عنقودان يكتبان معًا يغري بقرب جغرافي لكنه يخلق تعارض كتابة وترتيب وحلقات نسخ تحتاج تصميمًا دقيقًا بمفاتيح واتجاهات منفصلة. معظم الفرق تبدأ نشطًا-خاملًا مختبرًا جيدًا.",
      "خطة استرداد غير مختبرة أمنية لا خطة. تمرين فشل مجدول (Failure Drill): اقتل وسيطًا، عطّل منطقة في بيئة اختبار، فعّل عنقودًا احتياطيًا، وقس زمن عودة وفقدًا فعليين مقابل RTO وRPO. وثّق خطوات بشرية: من يقرر تفعيل احتياطي؟ كيف توجه منتجين ومستهلكين لعناوين جديدة؟ ماذا عن مخططات وACLs وأسرار في الهدف — تنسخ وتدار كجزء من الخطة لا تكتشف غيابها يوم كارثة. الاسترداد منظومة بيانات وهوية وتوجيه وبشر، لا نسخ رسائل فقط.",
    ],
    explanationEn: [
      "Broker death is a normal planned event: three replicas, minimum ISR two, and leader election from ISR keep service writing and reading, then the dead broker's replicas redistribute or it is replaced. Availability-zone death is larger: replicas spread across zones with rack awareness keep a live copy, but cross-zone replication adds ack latency. Design to tolerate at least one failure without loss or halt, and test by killing a broker in a safe environment before reality tests it at peak.",
      "Two objectives govern disaster design: recovery time objective (RTO), maximum acceptable downtime until service returns, and recovery point objective (RPO), maximum acceptable data loss in time, like five minutes of events. RTO of minutes and RPO zero means a near-synchronous standby cluster, high cost, complex operations. RTO of hours and RPO of an hour means periodic archiving and cheaper recovery. Never design disaster recovery without two numbers signed by a business bearing their cost, else you buy either illusion or waste.",
      "Cross-cluster replication with MirrorMaker 2 — built on Connect — copies topics from source to target cluster, with approximate consumer-group offset translation so groups resume near their positions in the target. Active-passive: one cluster writes, another standby receives copies and activates on disaster, simpler and safer. Active-active, two clusters writing together, tempts with geographic closeness but creates write conflicts, ordering, and replication loops needing careful design with separated keys and directions. Most teams start with well-tested active-passive.",
      "An untested recovery plan is a wish, not a plan. A scheduled failure drill: kill a broker, disable a zone in a test environment, activate a standby cluster, and measure actual return time and loss against RTO and RPO. Document human steps: who decides standby activation? How are producers and consumers redirected to new addresses? What about schemas, ACLs, and secrets in the target — replicated and managed as part of the plan, not discovered missing on disaster day. Recovery is a system of data, identity, routing, and people, not message copying only.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة: موت منطقة وبقاء نسخة حية",
          en: "Simulation: zone death with a surviving replica",
        },
        paragraphs: {
          ar: [
            "ثلاث نسخ على ثلاث مناطق، تموت منطقة القائد فينتخب متزامن من منطقة أخرى وتستمر الكتابة بحد أدنى متزامن اثنتين قبل الموت وبعده بحذر.",
          ],
          en: [
            "Three replicas across three zones; the leader's zone dies, an in-sync replica from another zone is elected, and writing continues with minimum ISR two before and carefully after death.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# نسخ عبر مناطق: موت منطقة قائد وانتخاب بديل\nreplicas = [\n    {"broker": 1, "zone": "a", "leader": True, "in_sync": True},\n    {"broker": 2, "zone": "b", "leader": False, "in_sync": True},\n    {"broker": 3, "zone": "c", "leader": False, "in_sync": True},\n]\nprint("zone a dies, leader lost")\nalive = [r for r in replicas if r["zone"] != "a" and r["in_sync"]]\nnew_leader = alive[0]\nprint("new leader broker", new_leader["broker"], "zone", new_leader["zone"])\nprint("in-sync replicas remaining:", len(alive), "writes continue with min ISR 2")',
          explanation: {
            ar: "توزيع نسخ على مناطق حول موت منطقة كاملة لانتخاب قائد عادي. لو كانت النسخ كلها في منطقة واحدة لكان موتها موت موضوع كامل مهما كثرت النسخ.",
            en: "Spreading replicas across zones turns whole-zone death into ordinary leader election. If all replicas sat in one zone, its death would be whole-topic death however many replicas existed.",
          },
          expectedOutput:
            "zone a dies, leader lost\nnew leader broker 2 zone b\nin-sync replicas remaining: 2 writes continue with min ISR 2",
        },
      },
      {
        title: {
          ar: "حساب كلفة RPO من معدل نسخ بين عناقيد",
          en: "Computing RPO cost from cross-cluster replication rate",
        },
        paragraphs: {
          ar: [
            "تأخر نسخ بين عناقيد ثوانٍ يعني فقدًا محتملًا عند كارثة مصدر بقدر أحداث تلك الثواني. قارن برقم RPO موقع من عمل قبل ادعاء حماية.",
          ],
          en: [
            "Cross-cluster replication lag of seconds means potential loss on source disaster equal to those seconds' events. Compare with a business-signed RPO number before claiming protection.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فقد محتمل عند كارثة من تأخر نسخ بين عناقيد\nrate_per_sec = 2000\nreplication_lag_sec = 8\nat_risk = rate_per_sec * replication_lag_sec\nprint("replication lag seconds:", replication_lag_sec)\nprint("events at risk on source disaster:", at_risk)\nprint("compare with signed RPO before claiming protection")',
          explanation: {
            ar: "ثماني ثواني تأخر نسخ عند ألفي حدث في الثانية ستة عشر ألف حدث مهدد. إن كان RPO الموقع صفرًا فتصميمك لا يحققه مهما بدا متقدمًا.",
            en: "Eight seconds of replication lag at two thousand events per second is sixteen thousand events at risk. If signed RPO is zero, your design does not achieve it however advanced it looks.",
          },
          expectedOutput:
            "replication lag seconds: 8\nevents at risk on source disaster: 16000\ncompare with signed RPO before claiming protection",
        },
      },
      {
        title: {
          ar: "قرار نمط استرداد بحسب RTO وRPO",
          en: "Recovery-pattern decision by RTO and RPO",
        },
        paragraphs: {
          ar: [
            "أرقام عمل موقعة تختار نمطًا: أرشفة واسترداد بطيء، نشط-خامل بنسخ لحظي، أو نشط-نشط معقد لضرورة جغرافية مثبتة. بلا أرقام لا قرار بل أذواق متنازعة وقت كارثة.",
          ],
          en: [
            "Signed business numbers choose the pattern: archive and slow recovery, active-passive with real-time replication, or complex active-active for proven geographic necessity. Without numbers there is no decision, only conflicting tastes at disaster time.",
          ],
        },
        table: {
          title: {
            ar: "قرار استرداد كوارث",
            en: "Disaster-recovery decision",
          },
          headers: {
            ar: ["RTO وRPO", "النمط", "الكلفة والتعقيد"],
            en: ["RTO and RPO", "Pattern", "Cost and complexity"],
          },
          rows: [
            {
              cellsAr: [
                "ساعات وساعة فقد",
                "أرشفة تخزين كائني واسترداد مخطط",
                "أرخص، توقف وفقد معلنان مقبولان",
              ],
              cellsEn: [
                "Hours and an hour of loss",
                "Object-storage archive, planned recovery",
                "Cheapest; declared downtime and loss accepted",
              ],
            },
            {
              cellsAr: [
                "دقائق وثواني فقد",
                "نشط-خامل MirrorMaker 2",
                "عنقود احتياطي وتمرين تفعيل دوري",
              ],
              cellsEn: [
                "Minutes and seconds of loss",
                "Active-passive MirrorMaker 2",
                "Standby cluster and periodic activation drills",
              ],
            },
            {
              cellsAr: [
                "ثوانٍ وصفر فقد تقريبًا",
                "تزامن صارم أو نشط-نشط مصمم بدقة",
                "الأغلى والأعقد، يبرر بعمل حرج فقط",
              ],
              cellsEn: [
                "Seconds and near-zero loss",
                "Strict synchrony or carefully designed active-active",
                "Costliest and most complex; critical business only",
              ],
            },
            {
              cellsAr: [
                "بلا أرقام موقعة",
                "لا قرار: حدد RTO وRPO أولًا",
                "أي بناء قبلها وهم أو إسراف",
              ],
              cellsEn: [
                "No signed numbers",
                "No decision: define RTO and RPO first",
                "Any build before them is illusion or waste",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تمرين فشل قبل كارثة حقيقية",
            en: "Failure drill before a real disaster",
          },
          body: {
            ar: "خطة استرداد لم تختبر بتمرين فشل مجدول وقياس RTO وRPO فعليين أمنية لا خطة يعتمد عليها وقت كارثة.",
            en: "A recovery plan untested by a scheduled failure drill measuring actual RTO and RPO is a wish, not a plan to rely on at disaster time.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطة استرداد لم تختبر أبدًا",
          en: "Recovery plan never tested",
        },
        body: {
          ar: "أول اختبار حقيقي يوم كارثة يكشف أسرارًا ومخططات وتوجيهًا ناقصًا؛ تمرين فشل مجدول بقياس RTO وRPO فعليين إلزامي.",
          en: "First real test on disaster day reveals missing secrets, schemas, and routing; scheduled failure drills measuring actual RTO and RPO are mandatory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نشط-نشط بلا تصميم تعارض",
          en: "Active-active without conflict design",
        },
        body: {
          ar: "عنقودان يكتبان الكيان نفسه يخلقان تعارض ترتيب وحلقات نسخ؛ افصل مفاتيح واتجاهات أو ابق نشطًا-خاملًا أبسط وأأمن.",
          en: "Two clusters writing the same entity create ordering conflicts and replication loops; separate keys and directions or stay simpler, safer active-passive.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "نسخ رسائل بلا مخططات وACLs وأسرار",
          en: "Message replication without schemas, ACLs, secrets",
        },
        body: {
          ar: "عنقود احتياطي بلا مخططات وهويات وصلاحيات لا يستقبل عملاء فعليًا؛ الاسترداد منظومة كاملة تنسخ وتختبر.",
          en: "A standby cluster without schemas, identities, and permissions cannot actually receive clients; recovery is a whole system replicated and tested.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حدد RTO وRPO لنظامين",
          en: "Exercise: set RTO and RPO for two systems",
        },
        prompt: {
          ar: "نظاما: مدفوعات بنكية، وتقارير تحليل داخلية. اقترح RTO وRPO ونمط استرداد لكل مع تعليل كلفة.",
          en: "Systems: bank payments, internal analytics reports. Propose RTO, RPO, and recovery pattern for each with cost reasoning.",
        },
        requirements: {
          ar: ["رقمان ونمط لكل نظام.", "تعليل بكلفة وأثر عمل."],
          en: [
            "Two numbers and a pattern per system.",
            "Reasoning by cost and business impact.",
          ],
        },
        hint: {
          ar: "مال حرج يدفع كلفة تزامن، تقارير تحتمل انتظارًا.",
          en: "Critical money pays synchrony cost; reports tolerate waiting.",
        },
        solution: {
          language: "python",
          code: '# RTO وRPO بحسب حرجية عمل\nplans = {\n    "bank payments": "RTO minutes, RPO seconds, active-passive MM2",\n    "internal analytics": "RTO hours, RPO 1h, archive recovery",\n}\nfor system, plan in plans.items():\n    print(system, "->", plan)',
          explanation: {
            ar: "أرقام موقعة تبرر كلفة كل نمط أو ترفضها.",
            en: "Signed numbers justify each pattern's cost or reject it.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم تمرين فشل",
          en: "Exercise: design a failure drill",
        },
        prompt: {
          ar: "صمم تمرين قتل وسيط وتفعيل احتياطي في بيئة اختبار: خطوات، قياسات RTO وRPO، معيار نجاح، وتراجع آمن.",
          en: "Design a broker-kill and standby-activation drill in a test environment: steps, RTO/RPO measurements, success criterion, and safe rollback.",
        },
        requirements: {
          ar: ["خطوات وقياسات محددة.", "معيار نجاح وتراجع معلنان قبل التمرين."],
          en: [
            "Specific steps and measurements.",
            "Success and rollback criteria declared before drill.",
          ],
        },
        hint: {
          ar: "قس زمن عودة وفقدًا فعليين لا انطباع نجاح.",
          en: "Measure actual return time and loss, not success impression.",
        },
        solution: {
          language: "python",
          code: '# تمرين فشل بقياس فعلي لا انطباع\nsteps = [\n    "record baseline lag and offsets",\n    "kill one broker in test cluster",\n    "measure leader election time and write continuity",\n    "activate standby, redirect test clients",\n    "compare actual RTO/RPO with signed targets",\n]\nfor i, step in enumerate(steps, 1):\n    print(i, step)',
          explanation: {
            ar: "تمرين يقاس بأرقام يقارن بأهداف موقعة ويوثق فجواته.",
            en: "A drill measured in numbers, compared with signed targets, gaps documented.",
          },
        },
      },
    ],
    takeawaysAr: [
      "موت وسيط حدث عادي بتصميم نسخ وانتخاب من ISR.",
      "نسخ عبر مناطق تحمي من موت منطقة بثمن تأخير نسخ.",
      "RTO وRPO رقمان موقعان يحددان نمط استرداد وكلفته.",
      "MirrorMaker 2 نسخ بين عناقيد بنشط-خامل أبسط وأأمن غالبًا.",
      "نشط-نشط تعارض وحلقات يحتاج تصميم مفاتيح واتجاهات دقيقًا.",
      "خطة غير مختبرة أمنية؛ تمرين فشل يقيس عودة وفقدًا فعليين.",
    ],
    takeawaysEn: [
      "Broker death is a normal event with replica design and ISR election.",
      "Cross-zone replicas protect against zone death at replication-latency price.",
      "RTO and RPO are signed numbers defining recovery pattern and cost.",
      "MirrorMaker 2 cross-cluster replication, active-passive simpler and safer usually.",
      "Active-active conflicts and loops need careful key and direction design.",
      "Untested plan is a wish; failure drills measure actual return and loss.",
    ],
    glossary: [
      {
        term: "زمن الاسترداد RTO",
        definition: {
          ar: "أقصى توقف مقبول حتى عودة خدمة بعد كارثة.",
          en: "Maximum acceptable downtime until service returns after disaster.",
        },
      },
      {
        term: "نقطة الاسترداد RPO",
        definition: {
          ar: "أقصى فقد بيانات مقبول مقاسًا بزمن أحداث.",
          en: "Maximum acceptable data loss measured in event time.",
        },
      },
      {
        term: "MirrorMaker 2",
        definition: {
          ar: "أداة نسخ موضوعات بين عناقيد Kafka مبنية على Connect.",
          en: "Tool replicating topics between Kafka clusters, built on Connect.",
        },
      },
      {
        term: "نشط-خامل (Active-Passive)",
        definition: {
          ar: "عنقود يكتب واحتياطي يستقبل نسخًا يفعّل عند كارثة.",
          en: "One cluster writes; standby receives copies and activates on disaster.",
        },
      },
      {
        term: "نشط-نشط (Active-Active)",
        definition: {
          ar: "عنقودان يكتبان معًا مع مخاطر تعارض وحلقات نسخ.",
          en: "Two clusters writing together with conflict and replication-loop risks.",
        },
      },
      {
        term: "تمرين فشل (Failure Drill)",
        definition: {
          ar: "محاكاة مجدولة لفشل لقياس استرداد فعلي بأمان.",
          en: "Scheduled failure simulation measuring actual recovery safely.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# موت منطقة قائد وانتخاب متزامن من منطقة أخرى\nreplicas=[(1,'a',True),(2,'b',True),(3,'c',True)]\nalive=[r for r in replicas if r[1]!='a']\nprint('new leader broker',alive[0][0],'zone',alive[0][1])",
    quiz: [
      {
        questionAr: "RTO دقائق وRPO ثوانٍ لنظام مدفوعات. نمط مرجح؟",
        questionEn: "RTO minutes and RPO seconds for payments. Likely pattern?",
        optionsAr: [
          "أرشفة أسبوعية فقط",
          "نشط-خامل بنسخ لحظي MirrorMaker 2 وتمرين تفعيل",
          "بلا أي نسخ احتياطي",
          "حذف موضوعات أسرع",
        ],
        optionsEn: [
          "Weekly archive only",
          "Active-passive real-time MirrorMaker 2 with activation drills",
          "No backup at all",
          "Faster topic deletion",
        ],
        answer: 1,
        explanationAr: "أرقام حرجة تبرر عنقودًا احتياطيًا منسوخًا لحظيًا مختبرًا.",
        explanationEn:
          "Critical numbers justify a real-time replicated tested standby cluster.",
      },
      {
        questionAr: "كل نسخ قسم في منطقة توافر واحدة وماتت المنطقة. النتيجة؟",
        questionEn:
          "All partition replicas in one availability zone; zone dies. Result?",
        optionsAr: [
          "انتخاب قائد فوري كالمعتاد",
          "لا أثر إطلاقًا",
          "موضوع متوقف رغم كثرة النسخ",
          "تتحول النسخ لمنطقة أخرى تلقائيًا",
        ],
        optionsEn: [
          "Immediate leader election as usual",
          "No effect at all",
          "Topic stopped despite many replicas",
          "Replicas move to another zone automatically",
        ],
        answer: 2,
        explanationAr: "عدد نسخ بلا توزيع مناطق حماية وهمية من موت منطقة.",
        explanationEn:
          "Replica count without zone spread is illusory zone-death protection.",
      },
      {
        questionAr: "خطة استرداد مكتوبة لم تختبر قط. حكم مهني؟",
        questionEn: "Written recovery plan never tested. Professional verdict?",
        optionsAr: [
          "خطة مضمونة لأنها مكتوبة",
          "تكفي مراجعة لغوية لها",
          "تنتظر كارثة حقيقية لاختبارها مهما كانت طبيعة البيانات وحجم الحمل",
          "أمنية حتى تمرين فشل يقيس RTO وRPO فعليين",
        ],
        optionsEn: [
          "Guaranteed plan because written",
          "Language review suffices",
          "Wait for real disaster to test it whatever the data nature and load size",
          "A wish until a failure drill measures actual RTO and RPO",
        ],
        answer: 3,
        explanationAr: "الاختبار يكشف مخططات وأسرارًا وتوجيهًا ناقصًا قبل كارثة.",
        explanationEn:
          "Testing reveals missing schemas, secrets, and routing before disaster.",
      },
      {
        questionAr: "عنقودان نشط-نشط يكتبان حساب العميل نفسه بلا تصميم. خطر؟",
        questionEn:
          "Two active-active clusters write the same customer account undesigned. Risk?",
        optionsAr: [
          "تعارض ترتيب وحلقات نسخ وحالة متناقضة",
          "سرعة مضمونة بلا أي ثمن في جميع الحالات دون أي استثناء يذكر",
          "إلغاء الحاجة لمفاتيح",
          "حذف تلقائي للتعارضات",
        ],
        optionsEn: [
          "Ordering conflicts, replication loops, inconsistent state",
          "Guaranteed speed at no price in all cases without any exception worth mentioning",
          "No need for keys",
          "Automatic conflict deletion",
        ],
        answer: 0,
        explanationAr: "نشط-نشط يحتاج فصل مفاتيح واتجاهات وحل تعارض مصممًا.",
        explanationEn:
          "Active-active needs separated keys/directions and designed conflict resolution.",
      },
    ],
  },
  {
    slug: "kafka-vs-alternatives-redpanda-pulsar-rabbitmq",
    titleAr:
      "Kafka مقابل البدائل: Redpanda وApache Pulsar وRabbitMQ وخدمات سحابية مدارة",
    titleEn:
      "Kafka vs alternatives: Redpanda, Apache Pulsar, RabbitMQ, and managed cloud services",
    summaryAr:
      "مقارنة عادلة بلا تعصب أداة: متى يفوز سجل Kafka، ومتى طابور RabbitMQ أو Pulsar أو Redpanda المتوافق أو خدمة مدارة أبسط لفريقك وحملك.",
    summaryEn:
      "A fair comparison without tool fanaticism: when Kafka's log wins, and when RabbitMQ queues, Pulsar, compatible Redpanda, or a managed service is simpler for your team and load.",
    duration: "80 دقيقة",
    source: "https://kafka.apache.org/intro",
    prerequisitesAr: [
      "كل مفاهيم الكورس: سجل وأقسام ومجموعات وضمانات.",
      "فكرة خدمة سحابية مدارة مقابل تشغيل ذاتي.",
    ],
    prerequisitesEn: [
      "All course concepts: log, partitions, groups, guarantees.",
      "The idea of managed cloud service vs self-operation.",
    ],
    objectivesAr: [
      "مقارنة نموذج سجل قابل لإعادة قراءة بطابور تسليم وحذف.",
      "وصف Redpanda توافقًا مع Kafka واختلاف تشغيل وأداء.",
      "وصف Pulsar فصل تخزين وخدمة ومواضيع متعددة المستأجرين.",
      "اختيار خدمة مدارة أو تشغيل ذاتي بكلفة وخبرة وسيطرة.",
      "قرار أداة لحالات عمل محددة بمعايير مكتوبة لا انطباع.",
    ],
    objectivesEn: [
      "Compare replayable-log model with deliver-and-delete queue model.",
      "Describe Redpanda's Kafka compatibility and operations/performance differences.",
      "Describe Pulsar's storage/serving separation and multi-tenancy.",
      "Choose managed service or self-operation by cost, expertise, and control.",
      "Decide tools for specific cases by written criteria, not impression.",
    ],
    explanationAr: [
      "Kafka سجل دائم قابل لإعادة قراءة بتقسيم ومجموعات مستقلة، مصمم لإنتاجية ضخمة وتدفق أحداث يعاد تشغيله. RabbitMQ وسيط طوابير كلاسيكي بنمط AMQP: توجيه مرن بتبادلات (Exchanges) وروابط، تسليم لطابور ثم حذف بعد إقرار، ممتاز لمهام عمل وأوامر وتوجيه معقد بمعدلات متوسطة، لكن إعادة قراءة تاريخ طويل ليست نموذجه. اختيار بينهما سؤال نموذج بيانات: أحداث تعاد قراءتها لفرق كثيرة أم مهام تسلم مرة لعامل وتنتهي؟",
      "Redpanda منصة متوافقة مع واجهة Kafka البرمجية مكتوبة بـC++ بلا JVM، تسوق تشغيلًا أبسط بملف تنفيذي واحد وأداء تأخير منخفض وتخزين متدرج. توافق الواجهة يعني منتجيك ومستهلكيك وأدوات كثيرة تعمل غالبًا، لكن توافقًا ليس تطابقًا كاملًا في كل ميزة وإعداد وسلوك طرفي؛ اختبر ميزاتك الحرجة كمعاملات وConnect ومخططات على حملك قبل هجرة. Pulsar يفصل طبقة خدمة وسطاء عن تخزين BookKeeper، ويدعم تعدد مستأجرين وتخزينًا متدرجًا وطوابير وتدفقًا معًا، بقوة معمارية وتعقيد تشغيل مكونات أكثر.",
      "خدمات مدارة كConfluent Cloud وAmazon MSK وAzure Event Hubs بواجهة Kafka تنقل عبء تشغيل وترقية وتوسع لمزود، بكلفة اشتراك وحدود واعتماد مزود. تشغيل ذاتي سيطرة كاملة وكلفة عتاد فقط لكن فريق مناوبة وخبرة عنقود على مدار الساعة. فريق صغير بلا خبرة Kafka غالبًا يكسب من مدارة حتى يثبت حجم يبرر فريق منصة. احسب كلفة كاملة: اشتراك أو عتاد زائد رواتب مناوبة وحوادث وتأخر ترقيات، لا سعر خادم وحده.",
      "قرار أداة منهجي بمعايير مكتوبة: نموذج بيانات وإعادة قراءة، معدل إنتاجية وتأخير، ضمانات تسليم، منظومة أدوات وموصلات، خبرة فريق وتشغيل، كلفة كاملة، ومخاطر اعتماد مزود وخروج منه. نموذج أولي بحمل واقعي وميزات حرجة قبل التزام سنوات. تعصب أداة يكلف أكثر من أي فرق أداء معلن في تسويق بائع؛ قياسك على بياناتك وحملك وفريقك هو الحكم.",
    ],
    explanationEn: [
      "Kafka is a durable replayable log with partitioning and independent groups, designed for huge throughput and replayable event streams. RabbitMQ is a classic AMQP queue broker: flexible routing with exchanges and bindings, delivery to a queue then deletion after ack, excellent for work tasks, commands, and complex routing at moderate rates, but long-history replay is not its model. Choosing between them is a data-model question: events replayed by many teams, or tasks delivered once to a worker and finished?",
      "Redpanda is a Kafka-API-compatible platform written in C++ without a JVM, marketing simpler operations as a single binary, low-latency performance, and tiered storage. API compatibility means your producers, consumers, and many tools usually work, but compatibility is not full identity in every feature, setting, and edge behaviour; test your critical features like transactions, Connect, and schemas under your load before migrating. Pulsar separates a broker serving layer from BookKeeper storage, supports multi-tenancy, tiered storage, and queues plus streaming together, with architectural power and more components to operate.",
      "Managed services like Confluent Cloud, Amazon MSK, and Azure Event Hubs with a Kafka interface shift operations, upgrades, and scaling burden to a provider, at subscription cost, limits, and vendor dependence. Self-operation gives full control and hardware-only cost but needs an on-call team and round-the-clock cluster expertise. A small team without Kafka expertise usually gains from managed until scale justifies a platform team. Compute full cost: subscription, or hardware plus on-call salaries, incidents, and delayed upgrades, not server price alone.",
      "Tool decision is methodical with written criteria: data model and replay, throughput and latency rates, delivery guarantees, tool/connector ecosystem, team expertise and operations, full cost, and vendor dependence and exit risks. Prototype with realistic load and critical features before a years-long commitment. Tool fanaticism costs more than any performance difference in vendor marketing; your measurement on your data, load, and team is the judge.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة: نموذج سجل يعاد قراءته مقابل طابور يحذف",
          en: "Simulation: replayable log model vs delete-after-delivery queue",
        },
        paragraphs: {
          ar: [
            "سجل Kafka يقرأه فريقان مستقلان كاملًا، وطابور كلاسيكي يسلّم كل مهمة لعامل واحد ثم يحذفها. الفرق نموذج بيانات لا سرعة فقط.",
          ],
          en: [
            "A Kafka log read fully by two independent teams, and a classic queue delivering each task to one worker then deleting it. The difference is data model, not only speed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سجل يعاد قراءته مقابل طابور يسلم ويحذف\nlog = ["order:1", "order:2", "order:3"]\nprint("billing reads log:", log)\nprint("analytics reads same log:", log)\nqueue = ["task:1", "task:2", "task:3"]\nwhile queue:\n    print("worker takes and deletes:", queue.pop(0))\nprint("queue after delivery:", queue)',
          explanation: {
            ar: "السجل يخدم قارئين كاملين ويبقى لإعادة معالجة، والطابور يوزع مهام تنتهي بتسليمها. اختر بحسب طبيعة عملك: أحداث تاريخية أم مهام تنفذ مرة.",
            en: "The log serves two full readers and remains for reprocessing; the queue distributes tasks ending on delivery. Choose by work nature: historical events or once-executed tasks.",
          },
          expectedOutput:
            "billing reads log: ['order:1', 'order:2', 'order:3']\nanalytics reads same log: ['order:1', 'order:2', 'order:3']\nworker takes and deletes: task:1\nworker takes and deletes: task:2\nworker takes and deletes: task:3\nqueue after delivery: []",
        },
      },
      {
        title: {
          ar: "مصفوفة معايير قرار أداة بأوزان",
          en: "Weighted tool-decision criteria matrix",
        },
        paragraphs: {
          ar: [
            "أوزان معايير تعكس أولويات فريقك قبل تقييم أدوات، حتى لا يفوز أحدث تسويق. عدّل الأوزان لحالتك ووثق سببها وقيّم بنموذج أولي لا انطباع.",
          ],
          en: [
            "Criteria weights reflecting your team's priorities before evaluating tools, so newest marketing does not win. Adjust weights for your case, document reasons, and evaluate by prototype, not impression.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# أوزان معايير قرار أداة يجب أن تجمع مئة\nweights = {\n    "data model and replay": 25,\n    "throughput and latency": 20,\n    "team expertise and operations": 25,\n    "ecosystem and connectors": 15,\n    "full cost and exit risk": 15,\n}\nfor criterion, weight in weights.items():\n    print(criterion, weight)\nprint("total weight:", sum(weights.values()))',
          explanation: {
            ar: "خبرة فريق وتشغيل بوزن مساوٍ لنموذج بيانات تقريبًا لأن أداة قوية لا يشغلها أحد بثقة عبء لا ميزة. الأوزان قرار فريق موثق لا حقيقة عالمية.",
            en: "Team expertise and operations weigh nearly as much as data model because a powerful tool nobody operates confidently is burden, not advantage. Weights are a documented team decision, not universal truth.",
          },
          expectedOutput:
            "data model and replay 25\nthroughput and latency 20\nteam expertise and operations 25\necosystem and connectors 15\nfull cost and exit risk 15\ntotal weight: 100",
        },
      },
      {
        title: {
          ar: "قرار أداة لحالات عمل",
          en: "Tool decision for business cases",
        },
        paragraphs: {
          ar: [
            "أحداث طلبات تعاد قراءتها لفرق كثيرة: Kafka أو متوافق معه. مهام بريد وتوجيه معقد بمعدل متوسط: RabbitMQ. تعدد مستأجرين وتخزين متدرج بفريق منصة قوي: Pulsar مرشح. فريق صغير بلا مناوبة عنقود: خدمة مدارة. كل قرار يراجع بنموذج أولي وكلفة كاملة.",
          ],
          en: [
            "Order events replayed by many teams: Kafka or compatible. Email tasks and complex routing at moderate rate: RabbitMQ. Multi-tenancy and tiered storage with a strong platform team: Pulsar candidate. Small team without cluster on-call: managed service. Every decision is reviewed by prototype and full cost.",
          ],
        },
        table: {
          title: {
            ar: "قرار أداة رسائل وتدفق",
            en: "Messaging and streaming tool decision",
          },
          headers: {
            ar: ["الحالة", "المرشح الأول", "المبرر"],
            en: ["Case", "First candidate", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "أحداث تعاد قراءتها لفرق كثيرة بإنتاجية ضخمة",
                "Kafka أو Redpanda متوافق مختبر",
                "سجل دائم ومجموعات مستقلة ومنظومة واسعة",
              ],
              cellsEn: [
                "Events replayed by many teams at huge throughput",
                "Kafka or tested compatible Redpanda",
                "Durable log, independent groups, wide ecosystem",
              ],
            },
            {
              cellsAr: [
                "مهام وأوامر بتوجيه معقد معدل متوسط",
                "RabbitMQ",
                "تبادلات وروابط وطوابير مهام ناضجة",
              ],
              cellsEn: [
                "Tasks/commands, complex routing, moderate rate",
                "RabbitMQ",
                "Mature exchanges, bindings, task queues",
              ],
            },
            {
              cellsAr: [
                "تعدد مستأجرين وتخزين متدرج وفريق منصة",
                "Apache Pulsar",
                "فصل خدمة وتخزين وطوابير وتدفق معًا",
              ],
              cellsEn: [
                "Multi-tenancy, tiered storage, platform team",
                "Apache Pulsar",
                "Serving/storage separation, queues plus streaming",
              ],
            },
            {
              cellsAr: [
                "فريق صغير بلا خبرة تشغيل عنقود",
                "خدمة Kafka مدارة",
                "تشغيل وترقية على مزود بكلفة اشتراك",
              ],
              cellsEn: [
                "Small team, no cluster operations expertise",
                "Managed Kafka service",
                "Operations and upgrades on provider for subscription",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نموذج أولي بحملك أنت",
            en: "Prototype with your own load",
          },
          body: {
            ar: "قيّم أداة مرشحة ببياناتك وحملك وميزاتك الحرجة، لا بأرقام تسويق بائع على بيانات لا تشبهك.",
            en: "Evaluate a candidate tool with your data, load, and critical features, not vendor marketing numbers on data unlike yours.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "توافق واجهة ليس تطابق سلوك كاملًا",
          en: "API compatibility is not full behaviour identity",
        },
        body: {
          ar: "Redpanda أو خدمة بواجهة Kafka قد تختلف في ميزات طرفية وإعدادات؛ اختبر معاملاتك وموصلاتك ومخططاتك بحمل واقعي قبل هجرة.",
          en: "Redpanda or a Kafka-interface service may differ in edge features and settings; test your transactions, connectors, and schemas under realistic load before migrating.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مقارنة سعر خادم فقط",
          en: "Comparing server price only",
        },
        body: {
          ar: "تشغيل ذاتي يبدو رخيصًا حتى تضيف مناوبة وحوادث وترقيات مؤجلة؛ كلفة كاملة لسنوات هي المقارنة العادلة.",
          en: "Self-operation looks cheap until adding on-call, incidents, and delayed upgrades; multi-year full cost is the fair comparison.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "أداة أقوى من حاجة فريقك عبء",
          en: "A tool stronger than your team's need is burden",
        },
        body: {
          ar: "محرك معقد بمكونات كثيرة لفريق صغير قد يقلل موثوقية لا يزيدها؛ أبسط أداة تحمل نموذج بياناتك وحملك بثقة تشغيل هي الأفضل.",
          en: "A complex multi-component engine for a small team may reduce reliability, not raise it; the simplest tool carrying your data model and load with operating confidence is best.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر أداة لأربع حالات",
          en: "Exercise: choose a tool for four cases",
        },
        prompt: {
          ar: "حالات: أحداث دفع تعاد قراءتها، مهام إرسال بريد بتوجيه، منصة متعددة مستأجرين بفريق منصة، شركة ناشئة بلا مشغل عنقود. اختر وعلل بمعيارين لكل.",
          en: "Cases: replayed payment events, email-sending tasks with routing, multi-tenant platform with platform team, startup with no cluster operator. Choose and justify with two criteria each.",
        },
        requirements: {
          ar: ["أداة لكل حالة.", "معياران مبرران لكل اختيار."],
          en: ["Tool per case.", "Two justified criteria per choice."],
        },
        hint: {
          ar: "نموذج بيانات وخبرة تشغيل أولًا.",
          en: "Data model and operating expertise first.",
        },
        solution: {
          language: "python",
          code: '# اختيار أداة بنموذج بيانات وتشغيل\nchoices = {\n    "replayed payments": "Kafka (log + independent groups)",\n    "email tasks routing": "RabbitMQ (exchanges + task queues)",\n    "multi-tenant platform": "Pulsar candidate (tenancy + tiered storage)",\n    "startup no operator": "managed Kafka (provider operations)",\n}\nfor case, tool in choices.items():\n    print(case, "->", tool)',
          explanation: {
            ar: "كل اختيار يطابق نموذج عمل وفريقًا لا حماس أداة.",
            en: "Each choice matches work model and team, not tool enthusiasm.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كلفة كاملة مدارة مقابل ذاتية",
          en: "Exercise: full cost managed vs self-operated",
        },
        prompt: {
          ar: "خدمة مدارة 3000 شهريًا. تشغيل ذاتي عتاد 1200 شهريًا زائد مناوبة وخبرة تقدر 2500 شهريًا. قارن سنويًا واذكر عوامل غير مالية.",
          en: "Managed service 3000/month. Self-operation hardware 1200/month plus on-call/expertise estimated 2500/month. Compare annually and name non-financial factors.",
        },
        requirements: {
          ar: ["حساب سنوي كامل للخيارين.", "عوامل سيطرة واعتماد مزود مذكورة."],
          en: [
            "Full annual calculation for both.",
            "Control and vendor-dependence factors named.",
          ],
        },
        hint: {
          ar: "سعر خادم وحده مقارنة ناقصة مضللة.",
          en: "Server price alone is an incomplete misleading comparison.",
        },
        solution: {
          language: "python",
          code: '# كلفة كاملة سنوية لا سعر خادم وحده\nmanaged = 3000 * 12\nself_ops = (1200 + 2500) * 12\nprint("managed yearly:", managed)\nprint("self-operated yearly:", self_ops)\nprint("non-financial: control, vendor dependence, upgrade pace, exit cost")',
          explanation: {
            ar: "أرقام افتراضية لشكل الحساب؛ أسعارك ورواتب فريقك الحقيقية هي المدخلات.",
            en: "Assumed numbers for calculation shape; your real prices and team salaries are inputs.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Kafka سجل يعاد قراءته، وRabbitMQ طوابير مهام تسلم وتحذف.",
      "Redpanda توافق واجهة Kafka بتشغيل مختلف يختبر بميزاتك الحرجة.",
      "Pulsar فصل خدمة وتخزين وتعدد مستأجرين بقوة وتعقيد مكونات.",
      "خدمة مدارة تنقل تشغيلًا لمزود بكلفة واعتماد، وذاتية سيطرة بمناوبة.",
      "قرار أداة بمعايير موزونة ونموذج أولي وكلفة كاملة لا تسويق.",
      "أبسط أداة تحمل نموذجك وحملك بثقة فريقك هي الأفضل عمليًا.",
    ],
    takeawaysEn: [
      "Kafka is a replayable log; RabbitMQ is deliver-and-delete task queues.",
      "Redpanda is Kafka-API compatible with different operations, tested on your critical features.",
      "Pulsar separates serving/storage with multi-tenancy, power, and component complexity.",
      "Managed shifts operations to a provider at cost/dependence; self-operation is control with on-call.",
      "Tool decision by weighted criteria, prototype, and full cost, not marketing.",
      "Simplest tool carrying your model and load with team confidence is practically best.",
    ],
    glossary: [
      {
        term: "Redpanda",
        definition: {
          ar: "منصة متوافقة مع واجهة Kafka مكتوبة بـC++ بلا JVM.",
          en: "Kafka-API-compatible platform written in C++ without a JVM.",
        },
      },
      {
        term: "Apache Pulsar",
        definition: {
          ar: "منصة تدفق وطوابير تفصل خدمة وسطاء عن تخزين BookKeeper.",
          en: "Streaming/queue platform separating broker serving from BookKeeper storage.",
        },
      },
      {
        term: "RabbitMQ",
        definition: {
          ar: "وسيط طوابير AMQP بتوجيه تبادلات وروابط مرن.",
          en: "AMQP queue broker with flexible exchange/binding routing.",
        },
      },
      {
        term: "خدمة مدارة (Managed Service)",
        definition: {
          ar: "مزود يشغل عنقودًا ويرقيه مقابل اشتراك وحدود.",
          en: "Provider operating and upgrading a cluster for subscription and limits.",
        },
      },
      {
        term: "تعدد المستأجرين (Multi-Tenancy)",
        definition: {
          ar: "عزل فرق أو عملاء كثيرين على منصة واحدة بصلاحيات وحدود.",
          en: "Isolating many teams/customers on one platform with permissions and limits.",
        },
      },
      {
        term: "كلفة كاملة (Total Cost)",
        definition: {
          ar: "عتاد أو اشتراك زائد بشر وحوادث وترقيات وخروج مزود.",
          en: "Hardware/subscription plus people, incidents, upgrades, vendor exit.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# سجل يقرأه فريقان وطابور يسلم ويحذف\nlog=['order:1','order:2']\nprint('team A reads',log); print('team B reads same',log)\nqueue=['task:1']; print('worker takes',queue.pop(0),'queue now',queue)",
    quiz: [
      {
        questionAr:
          "مهام بريد بتوجيه معقد ومعدل متوسط وتسليم مرة لعامل. مرشح أول؟",
        questionEn:
          "Email tasks with complex routing, moderate rate, once-to-worker delivery. First candidate?",
        optionsAr: [
          "Kafka بسجل إعادة قراءة حتمًا دون حاجة لأي ضبط أو مراقبة لاحقة",
          "RabbitMQ بتبادلات وطوابير مهام",
          "قاعدة بيانات بلا وسيط",
          "ملفات مشتركة على قرص",
        ],
        optionsEn: [
          "Kafka replayable log necessarily with no need for any later tuning or monitoring",
          "RabbitMQ with exchanges and task queues",
          "Database with no broker",
          "Shared files on disk",
        ],
        answer: 1,
        explanationAr: "نموذج مهام وتوجيه يناسب طوابير كلاسيكية.",
        explanationEn: "Task-and-routing model fits classic queues.",
      },
      {
        questionAr:
          "أحداث دفع يعاد قراءتها لفوترة وتحليل وتدقيق مستقلين. نموذج الأنسب؟",
        questionEn:
          "Payment events replayed by independent billing, analytics, audit. Best model?",
        optionsAr: [
          "طابور يحذف بعد أول تسليم",
          "بريد إلكتروني جماعي",
          "سجل Kafka دائم بمجموعات مستقلة",
          "ذاكرة عملية واحدة",
        ],
        optionsEn: [
          "Queue deleting after first delivery",
          "Group email",
          "Durable Kafka log with independent groups",
          "One process memory",
        ],
        answer: 2,
        explanationAr: "إعادة قراءة مستقلة جوهر نموذج السجل.",
        explanationEn: "Independent replay is the log model's essence.",
      },
      {
        questionAr:
          "هجرة لRedpanda لتوافق واجهة Kafka. خطوة إلزامية قبل التزام؟",
        questionEn:
          "Migrating to Redpanda for Kafka API compatibility. Mandatory step before commitment?",
        optionsAr: [
          "افتراض تطابق كل سلوك طرفي في جميع الحالات دون أي استثناء يذكر",
          "حذف كل اختبارات حمل",
          "إلغاء مخططات وموصلات",
          "اختبار ميزات حرجة بحمل واقعي وبياناتك",
        ],
        optionsEn: [
          "Assume all edge behaviour identical in all cases without any exception worth mentioning",
          "Delete all load tests",
          "Remove schemas and connectors",
          "Test critical features under realistic load and your data",
        ],
        answer: 3,
        explanationAr: "توافق واجهة ليس تطابقًا كاملًا في كل ميزة.",
        explanationEn:
          "API compatibility is not full identity in every feature.",
      },
      {
        questionAr: "فريق صغير بلا خبرة تشغيل عنقود وحمل متوسط. غالبًا الأرشد؟",
        questionEn:
          "Small team, no cluster operations expertise, moderate load. Usually wisest?",
        optionsAr: [
          "خدمة Kafka مدارة بكلفة كاملة محسوبة",
          "بناء عنقود معقد متعدد مكونات ذاتيًا فورًا",
          "بلا أي وسيط رسائل إطلاقًا",
          "نسخ إعدادات شركة عملاقة حرفيًا",
        ],
        optionsEn: [
          "Managed Kafka service with full cost computed",
          "Immediately self-build a complex multi-component cluster",
          "No message broker at all",
          "Copy a giant company's settings literally",
        ],
        answer: 0,
        explanationAr: "تشغيل مزود يشتري وقت فريق صغير وموثوقية مبكرة.",
        explanationEn:
          "Provider operations buy a small team time and early reliability.",
      },
    ],
  },
];
