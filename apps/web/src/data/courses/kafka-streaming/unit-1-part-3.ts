import type { CourseLesson } from "@/data/course-types";

export const kafkaStreamingUnit1Part3Lessons: CourseLesson[] = [
  {
    slug: "replication-isr-kraft-brokers",
    titleAr: "النسخ (Replication) والنسخ المتزامنة (ISR) وKRaft وإدارة العنقود",
    titleEn: "Replication, ISR, KRaft, and cluster management",
    summaryAr:
      "كيف ينجو Kafka من موت وسيط: نسخ الأقسام وقائدها وتابعوها، مجموعة النسخ المتزامنة، الحد الأدنى للنسخ، ووضع KRaft الذي ألغى ZooKeeper.",
    summaryEn:
      "How Kafka survives a broker's death: partition replicas, leader and followers, the in-sync replica set, minimum ISR, and KRaft mode that removed ZooKeeper.",
    duration: "85 دقيقة",
    source: "https://kafka.apache.org/documentation/#replication",
    prerequisitesAr: [
      "الأقسام والقائد وإقرارات المنتج.",
      "فكرة الخادم الذي قد يموت في أي وقت.",
    ],
    prerequisitesEn: [
      "Partitions, leader, and producer acks.",
      "The idea that a server may die at any time.",
    ],
    objectivesAr: [
      "شرح عامل النسخ (Replication Factor) والقائد والتابعين (Followers).",
      "تعريف مجموعة النسخ المتزامنة ISR ومتى تخرج نسخة منها.",
      "ضبط min.insync.replicas مع acks=all لمنع فقد مقبول ظاهريًا.",
      "شرح KRaft وأدوار الوسطاء والمتحكمين وإلغاء ZooKeeper.",
      "محاكاة موت قائد وانتخاب تابع متزامن.",
    ],
    objectivesEn: [
      "Explain replication factor, leader, and followers.",
      "Define the in-sync replica set and when a replica leaves it.",
      "Set min.insync.replicas with acks=all to prevent apparently-accepted loss.",
      "Explain KRaft, broker/controller roles, and ZooKeeper's removal.",
      "Simulate leader death and election of an in-sync follower.",
    ],
    explanationAr: [
      "وسيط واحد نقطة فشل واحدة: يموت فيضيع ما عليه. لذا يُنسخ كل قسم إلى عدة وسطاء بعدد عامل النسخ (Replication Factor)، ثلاث نسخ هو المعيار الإنتاجي. نسخة واحدة قائد (Leader) تستقبل الكتابة والقراءة، والباقي تابعون (Followers) ينسخون من القائد باستمرار. مات القائد؟ يُنتخب تابع مواكب قائدًا جديدًا وتستمر الخدمة. توزيع قادة الأقسام على الوسطاء يوازن الحمل، فلا وسيط يحمل كل الكتابة.",
      "ليس كل تابع مواكبًا: قد يتأخر لعطل قرص أو شبكة. مجموعة النسخ المتزامنة (In-Sync Replicas, ISR) هي النسخ المواكبة للقائد ضمن مهلة، وهي وحدها المرشحة للقيادة دون فقد. ومع acks=all ينتظر المنتج كتابة كل ISR، لكن إن تقلصت ISR لنسخة واحدة صار acks=all عمليًا acks=1 بصمت. الحارس هو min.insync.replicas=2 عادة: إن قلّت المتزامنة عن اثنتين يرفض الوسيط الكتابة بخطأ صريح بدل قبولها بمتانة وهمية. رفض صريح خير من فقد صامت — مبدأ يتكرر في الأنظمة الموزعة كلها.",
      "من يدير العنقود ويعرف من القائد ومن الحي؟ تاريخيًا خدمة خارجية اسمها ZooKeeper، واليوم وضع KRaft المدمج في Kafka نفسه: مجموعة متحكمين (Controllers) تتفق ببروتوكول إجماع Raft على بيانات وصفية العنقود (Metadata) محفوظة في سجل داخلي. KRaft يبسط التشغيل (نظام واحد لا نظامان) ويسرع انتخاب القادة ويسمح بأقسام أكثر بكثير. الإصدارات الحديثة KRaft فقط، فتعلم ZooKeeper اليوم تاريخ لا تشغيل. الوسيط قد يجمع دوري وسيط ومتحكم في عنقود صغير، ويفصلان في الكبير.",
      "النسخ ليست نسخًا احتياطيًا: حذف موضوع أو رسالة فاسدة منطقيًا ينسخ فورًا لكل النسخ. النسخ للتوافر ضد موت عتاد، والنسخ الاحتياطي والأرشفة للاسترجاع من أخطاء بشرية ومنطقية — لا تخلطهما. وتوزيع النسخ على مناطق توافر (Availability Zones) مختلفة يحمي من موت مركز بيانات كامل، بثمن زمن نسخ عبر المناطق يجب حسابه في التأخير.",
    ],
    explanationEn: [
      "One broker is one point of failure: it dies and its data is gone. So each partition is replicated to several brokers by the replication factor; three replicas is the production standard. One replica is leader, receiving writes and reads; the rest are followers continuously copying from the leader. Leader dies? A caught-up follower is elected new leader and service continues. Spreading partition leaders across brokers balances load so no broker carries all writes.",
      "Not every follower is caught up: disk or network trouble may lag it. The in-sync replicas (ISR) are replicas caught up with the leader within a timeout, and only they can lead without loss. With acks=all the producer waits for all ISR writes, but if ISR shrinks to one, acks=all silently becomes acks=1. The guard is min.insync.replicas=2 typically: if in-sync replicas fall below two, the broker rejects writes with an explicit error instead of accepting illusory durability. Explicit refusal beats silent loss — a principle across distributed systems.",
      "Who manages the cluster and knows leaders and liveness? Historically an external service, ZooKeeper; today KRaft mode built into Kafka itself: a set of controllers agreeing via the Raft consensus protocol on cluster metadata kept in an internal log. KRaft simplifies operations (one system, not two), speeds leader election, and allows far more partitions. Modern versions are KRaft-only, so learning ZooKeeper today is history, not operations. A broker may combine broker and controller roles in a small cluster; they separate in large ones.",
      "Replication is not backup: deleting a topic or a logically corrupt message replicates instantly to all replicas. Replication is availability against hardware death; backup and archiving are recovery from human and logical errors — never confuse them. Spreading replicas across availability zones protects against a whole data-centre loss, at cross-zone replication latency that must be budgeted.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة: موت قائد وانتخاب تابع متزامن",
          en: "Simulation: leader death and in-sync follower election",
        },
        paragraphs: {
          ar: [
            "ثلاث نسخ، واحدة متأخرة خارج ISR. يموت القائد فيُنتخب المتزامن لا المتأخر، وتبقى الرسائل المقرّة كلها. ثم جرّب ذهنيًا: لو كان المتأخر وحده الباقي، فالاختيار بين فقد بيانات أو توقف — وKafka يختار التوقف افتراضيًا حماية للبيانات.",
          ],
          en: [
            "Three replicas, one lagging outside ISR. The leader dies and the in-sync replica is elected, not the lagging one, and all acknowledged messages survive. Then think: if only the lagging one remained, the choice is data loss or unavailability — Kafka defaults to unavailability to protect data.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# انتخاب قائد جديد من النسخ المتزامنة فقط\nreplicas = [\n    {"broker": 1, "role": "leader", "in_sync": True, "offset": 160},\n    {"broker": 2, "role": "follower", "in_sync": True, "offset": 160},\n    {"broker": 3, "role": "follower", "in_sync": False, "offset": 121},\n]\nprint("leader broker 1 dies")\ncandidates = [r for r in replicas if r["in_sync"] and r["broker"] != 1]\nnew_leader = max(candidates, key=lambda r: r["offset"])\nprint("new leader:", new_leader["broker"], "at offset", new_leader["offset"])\nprint("lagging broker 3 not elected: would lose", 160 - 121, "messages")',
          explanation: {
            ar: "المرشحون من ISR فقط، والأعلى إزاحة بينهم يقود. انتخاب المتأخر كان سيضيّع 39 رسالة أقرّها المنتجون. لهذا تقلص ISR إنذار تشغيلي لا تفصيل داخلي.",
            en: "Candidates come from ISR only; highest offset leads. Electing the lagging replica would lose 39 acknowledged messages. Hence a shrinking ISR is an operational alarm, not an internal detail.",
          },
          expectedOutput:
            "leader broker 1 dies\nnew leader: 2 at offset 160\nlagging broker 3 not elected: would lose 39 messages",
        },
      },
      {
        title: {
          ar: "إنشاء موضوع إنتاجي بثلاث نسخ وحد أدنى متزامن",
          en: "Creating a production topic with three replicas and minimum ISR",
        },
        paragraphs: {
          ar: [
            "أمر إنشاء بمواصفات إنتاجية: ستة أقسام، ثلاث نسخ، وحد أدنى نسختين متزامنتين. مع acks=all عند المنتج يكتمل مثلث المتانة: نسخ كافية، انتظار كامل، ورفض صريح عند نقص المتزامنة.",
          ],
          en: [
            "A creation command with production specs: six partitions, three replicas, minimum two in-sync. With producer acks=all the durability triangle completes: enough replicas, full wait, explicit refusal when in-sync replicas run short.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# موضوع إنتاجي: 6 أقسام، 3 نسخ، حد أدنى متزامن 2 (موثق)\nbin/kafka-topics.sh --bootstrap-server kafka1:9092 --create --topic payments --partitions 6 --replication-factor 3 --config min.insync.replicas=2 --config retention.ms=604800000",
          explanation: {
            ar: "retention.ms هنا سبعة أيام بالمللي ثانية. إنشاء موضوع بنسخة واحدة في إنتاج خطأ يراه كل مدقق؛ اجعل قوالب الإنشاء الإنتاجية موثقة ومراجعة كالكود.",
            en: "retention.ms here is seven days in milliseconds. Creating a single-replica topic in production is a mistake every auditor spots; make production creation templates documented and reviewed like code.",
          },
          expectedOutput: "Created topic payments.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "النسخ ليست نسخًا احتياطيًا",
            en: "Replication is not backup",
          },
          body: {
            ar: "حذف خاطئ أو بيانات فاسدة تنسخ لكل النسخ فورًا. خطط أرشفة ونسخًا احتياطيًا مستقلًا لما لا يحتمل الفقد المنطقي.",
            en: "Accidental deletion or corrupt data replicates to all copies instantly. Plan independent archiving and backup for what cannot bear logical loss.",
          },
        },
      },
      {
        title: {
          ar: "قرار متانة: نسخ وحد أدنى وتوافر",
          en: "Durability decision: replicas, minimum ISR, availability",
        },
        paragraphs: {
          ar: [
            "ثلاث نسخ وحد أدنى متزامن اثنتان توازن معياري: يموت وسيط ويبقى النظام كاتبًا بمتانة، يموت ثانٍ فيرفض الكتابة صراحة بدل المخاطرة. بيانات تافهة قد تقبل نسخًا أقل وكلفة أرخص. قرر لكل موضوع ووثق سببك.",
          ],
          en: [
            "Three replicas with minimum ISR two is the standard balance: one broker dies and the system keeps writing durably; a second dies and it explicitly refuses writes rather than risking loss. Trivial data may accept fewer replicas and lower cost. Decide per topic and document why.",
          ],
        },
        table: {
          title: {
            ar: "قرار النسخ والمتانة",
            en: "Replication and durability decision",
          },
          headers: {
            ar: ["الإعداد", "يتحمل", "الثمن"],
            en: ["Setting", "Tolerates", "Cost"],
          },
          rows: [
            {
              cellsAr: [
                "نسخة واحدة",
                "لا موت وسيط إطلاقًا",
                "أرخص، للتجربة فقط",
              ],
              cellsEn: [
                "One replica",
                "No broker death at all",
                "Cheapest, trials only",
              ],
            },
            {
              cellsAr: [
                "3 نسخ، حد أدنى متزامن 2",
                "موت وسيط مع كتابة آمنة",
                "تخزين ×3 ورفض عند موت ثانٍ",
              ],
              cellsEn: [
                "3 replicas, min ISR 2",
                "One broker death with safe writes",
                "Storage ×3, refusal on second death",
              ],
            },
            {
              cellsAr: [
                "3 نسخ، حد أدنى متزامن 1",
                "كتابة حتى آخر نسخة",
                "متانة وهمية عند تقلص ISR",
              ],
              cellsEn: [
                "3 replicas, min ISR 1",
                "Writes down to last replica",
                "Illusory durability when ISR shrinks",
              ],
            },
            {
              cellsAr: [
                "نسخ عبر مناطق توافر",
                "موت مركز بيانات",
                "زمن نسخ وكلفة شبكة بين المناطق",
              ],
              cellsEn: [
                "Replicas across availability zones",
                "Data-centre loss",
                "Cross-zone latency and network cost",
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
          ar: "acks=all بلا حد أدنى متزامن وهم",
          en: "acks=all without minimum ISR is illusion",
        },
        body: {
          ar: "إن تقلصت ISR لواحدة صار الإقرار الكامل إقرار قائد فقط بصمت؛ min.insync.replicas=2 هو الحارس الحقيقي.",
          en: "If ISR shrinks to one, full ack silently becomes leader-only; min.insync.replicas=2 is the real guard.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "كل النسخ على وسيط أو منطقة واحدة",
          en: "All replicas on one broker or zone",
        },
        body: {
          ar: "Kafka يوزع النسخ على وسطاء مختلفين افتراضيًا، لكن منطقة توافر واحدة قد تموت كلها؛ راجع توزيع الرفوف والمناطق في السحابة.",
          en: "Kafka spreads replicas across brokers by default, but one availability zone can die whole; review rack and zone placement in the cloud.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تقلص ISR إنذار لا ضجيج",
          en: "Shrinking ISR is an alarm, not noise",
        },
        body: {
          ar: "نسخة تخرج من ISR تعني قرصًا أو شبكة أو حملًا مريضًا؛ عالج السبب قبل أن يموت قائد وتفقد هامشك.",
          en: "A replica leaving ISR means sick disk, network, or load; fix the cause before a leader dies and your margin is gone.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مثلث متانة لموضوع مدفوعات",
          en: "Exercise: durability triangle for payments",
        },
        prompt: {
          ar: "حدد عامل نسخ وحدًا أدنى متزامنًا وإقرار منتج لموضوع مدفوعات، واشرح ماذا يحدث عند موت وسيط ثم ثانٍ.",
          en: "Set replication factor, minimum ISR, and producer acks for a payments topic; explain what happens when one broker dies, then a second.",
        },
        requirements: {
          ar: ["ثلاثة إعدادات مبررة.", "سيناريو موت متسلسل واضح."],
          en: ["Three justified settings.", "Clear sequential-death scenario."],
        },
        hint: {
          ar: "رفض صريح خير من فقد صامت.",
          en: "Explicit refusal beats silent loss.",
        },
        solution: {
          language: "python",
          code: '# مثلث متانة المدفوعات\nconfig = {"replication.factor": 3, "min.insync.replicas": 2, "acks": "all"}\nfor k, v in config.items():\n    print(k, "=", v)\nprint("one broker dies: writes continue durably")\nprint("second dies: writes rejected explicitly, no silent loss")',
          explanation: {
            ar: "توازن توافر ومتانة معياري للبيانات المالية.",
            en: "Standard availability-durability balance for financial data.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: KRaft أم ZooKeeper؟",
          en: "Exercise: KRaft or ZooKeeper?",
        },
        prompt: {
          ar: "فريق يبدأ عنقود Kafka جديدًا اليوم ويسأل عن ZooKeeper. أجب بثلاثة أسباب لاختيار KRaft وماذا يعني تشغيليًا.",
          en: "A team starting a new Kafka cluster today asks about ZooKeeper. Answer with three reasons for KRaft and its operational meaning.",
        },
        requirements: {
          ar: ["ثلاثة أسباب محددة.", "أثر تشغيلي عملي."],
          en: ["Three specific reasons.", "Practical operational effect."],
        },
        hint: {
          ar: "نظام واحد بدل نظامين، وإجماع مدمج.",
          en: "One system instead of two, built-in consensus.",
        },
        solution: {
          language: "python",
          code: '# لماذا KRaft لعنقود جديد\nreasons = [\n    "one system to operate, no external ZooKeeper",\n    "faster leader election and metadata propagation",\n    "far more partitions per cluster",\n]\nfor r in reasons:\n    print("-", r)',
          explanation: {
            ar: "الإصدارات الحديثة KRaft فقط أصلًا، فالاختيار محسوم عمليًا.",
            en: "Modern versions are KRaft-only anyway, so the choice is practically settled.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل قسم منسوخ، قائد واحد للكتابة وتابعون ينسخون منه.",
      "ISR النسخ المواكبة وحدها المرشحة للقيادة دون فقد.",
      "min.insync.replicas=2 مع acks=all يمنع متانة وهمية.",
      "KRaft يدير العنقود بإجماع Raft مدمج ويلغي ZooKeeper.",
      "النسخ للتوافر ضد موت عتاد لا بديل عن نسخ احتياطي منطقي.",
      "تقلص ISR إنذار تشغيلي يعالج فورًا.",
    ],
    takeawaysEn: [
      "Each partition is replicated; one leader writes, followers copy.",
      "ISR replicas alone can lead without loss.",
      "min.insync.replicas=2 with acks=all prevents illusory durability.",
      "KRaft manages the cluster with built-in Raft consensus, removing ZooKeeper.",
      "Replication is hardware-death availability, not logical backup.",
      "Shrinking ISR is an operational alarm to fix immediately.",
    ],
    glossary: [
      {
        term: "عامل النسخ (Replication Factor)",
        definition: {
          ar: "عدد نسخ كل قسم على وسطاء مختلفين.",
          en: "Number of copies of each partition on different brokers.",
        },
      },
      {
        term: "التابع (Follower)",
        definition: {
          ar: "نسخة تنسخ من القائد ولا تخدم كتابة.",
          en: "A replica copying from the leader, not serving writes.",
        },
      },
      {
        term: "النسخ المتزامنة (ISR)",
        definition: {
          ar: "النسخ المواكبة للقائد ضمن مهلة.",
          en: "Replicas caught up with the leader within a timeout.",
        },
      },
      {
        term: "الحد الأدنى المتزامن (min.insync.replicas)",
        definition: {
          ar: "أقل نسخ متزامنة لقبول كتابة acks=all.",
          en: "Fewest in-sync replicas to accept an acks=all write.",
        },
      },
      {
        term: "KRaft",
        definition: {
          ar: "وضع إدارة عنقود Kafka بإجماع Raft مدمج.",
          en: "Kafka cluster management mode with built-in Raft consensus.",
        },
      },
      {
        term: "المتحكم (Controller)",
        definition: {
          ar: "عقدة تدير بيانات العنقود الوصفية وانتخاب القادة.",
          en: "Node managing cluster metadata and leader election.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# انتخاب قائد من المتزامنة فقط بعد موت القائد\nreplicas=[(1,True,160),(2,True,160),(3,False,121)]\ncands=[r for r in replicas if r[1] and r[0]!=1]\nprint('new leader broker',max(cands,key=lambda r:r[2])[0])",
    quiz: [
      {
        questionAr: "مات قائد قسم وله تابع متزامن وآخر متأخر. من يقود؟",
        questionEn:
          "A partition leader dies with one in-sync and one lagging follower. Who leads?",
        optionsAr: [
          "المتأخر لأنه الأقل حملًا",
          "المتزامن حتى لا تضيع رسائل مقرّة",
          "لا أحد حتى يعود القائد القديم بصرف النظر عن حساسية البيانات وكلفتها التشغيلية",
          "المنتج الأسرع في الإرسال",
        ],
        optionsEn: [
          "The lagging one, least loaded",
          "The in-sync one, so acknowledged messages survive",
          "Nobody until the old leader returns regardless of data sensitivity and operating cost",
          "The fastest producer",
        ],
        answer: 1,
        explanationAr: "القيادة من ISR فقط حماية للرسائل المقرّة.",
        explanationEn:
          "Leadership comes from ISR only, protecting acknowledged messages.",
      },
      {
        questionAr:
          "acks=all وISR تقلصت لنسخة واحدة وmin.insync.replicas=2. الكتابة؟",
        questionEn:
          "acks=all, ISR shrunk to one, min.insync.replicas=2. Writes?",
        optionsAr: [
          "تُقبل بمتانة كاملة كالمعتاد دون حاجة لأي ضبط أو مراقبة لاحقة",
          "تُقبل وتُخفى عن المنتج",
          "تُرفض بخطأ صريح حتى تعود نسخة متزامنة",
          "تُكتب على قرص المنتج المحلي",
        ],
        optionsEn: [
          "Accepted with full durability as usual with no need for any later tuning or monitoring",
          "Accepted and hidden from producer",
          "Rejected with explicit error until an in-sync replica returns",
          "Written to the producer's local disk",
        ],
        answer: 2,
        explanationAr: "رفض صريح خير من قبول بمتانة وهمية.",
        explanationEn:
          "Explicit refusal beats accepting with illusory durability.",
      },
      {
        questionAr: "ما KRaft؟",
        questionEn: "What is KRaft?",
        optionsAr: [
          "مكتبة منتج بلغة جديدة",
          "أداة ضغط رسائل",
          "موضوع داخلي للمدفوعات",
          "إدارة عنقود Kafka بإجماع Raft مدمج بدل ZooKeeper",
        ],
        optionsEn: [
          "A producer library in a new language",
          "A message compression tool",
          "An internal payments topic",
          "Kafka cluster management with built-in Raft instead of ZooKeeper",
        ],
        answer: 3,
        explanationAr: "KRaft يدمج إدارة البيانات الوصفية في Kafka نفسه.",
        explanationEn: "KRaft embeds metadata management in Kafka itself.",
      },
      {
        questionAr: "حذف مسؤول موضوعًا بالخطأ وله ثلاث نسخ. النسخ تحميك؟",
        questionEn:
          "An admin deletes a topic by mistake; it has three replicas. Do replicas save you?",
        optionsAr: [
          "لا، الحذف ينسخ لكل النسخ؛ تحتاج أرشفة ونسخًا احتياطيًا",
          "نعم، تبقى نسخة مخفية دائمًا",
          "نعم، يعيد KRaft الموضوع تلقائيًا في جميع الحالات دون أي استثناء يذكر",
          "نعم إن كان acks=all",
        ],
        optionsEn: [
          "No, deletion replicates everywhere; you need archive/backup",
          "Yes, a hidden copy always remains",
          "Yes, KRaft restores the topic automatically in all cases without any exception worth mentioning",
          "Yes if acks=all",
        ],
        answer: 0,
        explanationAr: "النسخ ضد موت العتاد لا ضد أخطاء منطقية.",
        explanationEn: "Replication guards hardware death, not logical errors.",
      },
    ],
  },
  {
    slug: "unit1-project-order-events-pipeline",
    titleAr: "مشروع الوحدة 1: خط أحداث طلبات متجر من المنتج إلى المستهلكين",
    titleEn:
      "Unit 1 project: store order-events pipeline from producer to consumers",
    summaryAr:
      "تجمع كل ما تعلمته: تصميم موضوعات طلبات بمفاتيح وأقسام ونسخ واحتفاظ، منتج آمن الإعدادات، مجموعتا فوترة وشحن، ومحاكاة كاملة تعمل بـPython مع معايير قبول.",
    summaryEn:
      "Combine everything learned: design order topics with keys, partitions, replication and retention, a safely configured producer, billing and shipping groups, and a full working Python simulation with acceptance criteria.",
    duration: "120 دقيقة",
    source: "https://kafka.apache.org/documentation/",
    prerequisitesAr: [
      "دروس الوحدة 1 كلها: أحداث وأقسام ومنتجون ومجموعات واحتفاظ ونسخ.",
      "Python: قواميس وقوائم ودوال.",
    ],
    prerequisitesEn: [
      "All Unit 1 lessons: events, partitions, producers, groups, retention, replication.",
      "Python: dicts, lists, and functions.",
    ],
    objectivesAr: [
      "تصميم موضوعات طلبات ومدفوعات بمفتاح وقسم ونسخ واحتفاظ مبرر.",
      "بناء محاكاة منتج ومجموعتي مستهلكين مستقلتين تعمل فعليًا.",
      "تطبيق تثبيت إزاحة بعد المعالجة وأثر عديم التكرار.",
      "حساب تخزين وتوازٍ من معدلات مفترضة موثقة.",
      "تقييم المشروع بمعايير قبول قابلة للفحص.",
    ],
    objectivesEn: [
      "Design orders and payments topics with justified key, partitions, replicas, retention.",
      "Build a working simulation of a producer and two independent consumer groups.",
      "Apply commit-after-processing and idempotent effect.",
      "Compute storage and parallelism from documented assumed rates.",
      "Evaluate the project against checkable acceptance criteria.",
    ],
    explanationAr: [
      "المشروع: متجر إلكتروني يستقبل 300 طلب في الدقيقة ذروة، ويريد فوترة وشحنًا وتنبيهات من أحداث الطلب نفسها دون أن يعرف الموقع أيًّا منها. تصميمك يبدأ من الأحداث لا من الجداول: order-created وorder-paid وorder-shipped وorder-cancelled رسائل في موضوع orders بمفتاح customer_id حتى يبقى تاريخ كل عميل مرتبًا، وموضوع payments منفصل بمفتاح account_id لأن حساسيته وصلاحياته مختلفة. فصل الموضوعات بحسب الحساسية والصلاحية قرار أمني وتشغيلي لا ذوقي.",
      "الأقسام والنسخ والاحتفاظ بأرقام مبررة: ستة أقسام لتوازي ستة مستهلكين لكل مجموعة ونمو مستقبلي، ثلاث نسخ وحد أدنى متزامن اثنتان، احتفاظ أربعة عشر يومًا لنافذة إصلاح واقعية. المنتج بـacks=all وعدم تكرار وتجميع 5ms. مجموعتان: billing وshipping، كل تقرأ كل شيء مستقلة، تثبيت يدوي بعد حفظ الأثر، ومفتاح عدم تكرار order_id في قاعدة كل خدمة حتى لا تُفوتر مرتين عند إعادة رسالة.",
      "المحاكاة التالية نموذج صغير أمين للتصميم: أقسام بالتجزئة، مجموعتان بمواضع مستقلة، وأثر عديم التكرار بمجموعة معرفات معالجة. شغّلها ولاحظ أن إعادة تشغيل مجموعة لا تؤثر في الأخرى، وأن رسالة مكررة لا تفوتر مرتين. ثم انقل التصميم نفسه لأوامر CLI موثقة تنشئ الموضوعات بمواصفاتك عند توفر عنقود.",
      "معايير القبول قبل اعتبار المشروع منجزًا: تصميم مكتوب بمبرر لكل رقم، محاكاة تعمل ومخرجاتها مفسرة، سيناريو موت مستهلك وإعادة رسالة مختبر، حساب تخزين، وقائمة ما لم يُختبر على عنقود حقيقي بصدق. المهندس المحترف يوثق حدود تحققه كما يوثق إنجازه.",
    ],
    explanationEn: [
      "The project: an online store taking 300 orders per minute at peak, wanting billing, shipping, and notifications from the same order events without the website knowing any of them. Your design starts from events, not tables: order-created, order-paid, order-shipped, order-cancelled as messages in an orders topic keyed by customer_id so each customer's history stays ordered, and a separate payments topic keyed by account_id because its sensitivity and permissions differ. Separating topics by sensitivity and permission is a security and operational decision, not taste.",
      "Partitions, replicas, retention with justified numbers: six partitions for six parallel consumers per group and future growth, three replicas with minimum ISR two, fourteen days' retention for a realistic repair window. Producer with acks=all, idempotence, 5ms batching. Two groups, billing and shipping, each reading everything independently, manual commit after persisting effect, and an order_id idempotency key in each service's database so a repeated message never bills twice.",
      "The following simulation is a faithful miniature of the design: hash partitions, two groups with independent positions, idempotent effect via a processed-ID set. Run it and notice restarting one group does not affect the other, and a duplicate message does not bill twice. Then carry the same design to documented CLI commands creating topics to your specs when a cluster is available.",
      "Acceptance criteria before calling the project done: written design justifying every number, working simulation with explained output, tested consumer-death and message-repeat scenarios, storage calculation, and an honest list of what was not tested on a real cluster. A professional engineer documents the limits of verification as carefully as the achievement.",
    ],
    sections: [
      {
        title: {
          ar: "المحاكاة الكاملة: منتج وأقسام ومجموعتان وأثر عديم التكرار",
          en: "Full simulation: producer, partitions, two groups, idempotent effect",
        },
        paragraphs: {
          ar: [
            "أربع رسائل طلبات لعميلين، إحداها مكررة عمدًا. مجموعة الفوترة تفوتر مرة واحدة لكل طلب، ومجموعة الشحن ترى الأحداث كلها مستقلة. تتبع الإزاحات داخل كل قسم.",
          ],
          en: [
            "Four order messages for two customers, one deliberately duplicated. Billing bills once per order; shipping sees all events independently. Trace offsets inside each partition.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خط طلبات صغير: أقسام بالمفتاح ومجموعتان مستقلتان\nimport zlib\npartitions = {0: [], 1: [], 2: []}\ndef produce(key, event):\n    p = zlib.crc32(key.encode()) % 3\n    partitions[p].append(event)\n    print(f"produced key={key} partition={p} offset={len(partitions[p])-1} {event}")\nproduce("sara", "order-created:42")\nproduce("omar", "order-created:43")\nproduce("sara", "order-paid:42")\nproduce("sara", "order-paid:42")  # تكرار مقصود للاختبار\nbilled = set()\nfor p in sorted(partitions):\n    for event in partitions[p]:\n        if event.startswith("order-paid") and event not in billed:\n            billed.add(event)\n            print("billing charged", event)\n        elif event.startswith("order-paid"):\n            print("billing skipped duplicate", event)\nprint("shipping sees", sum(len(v) for v in partitions.values()), "events independently")',
          explanation: {
            ar: "التكرار المقصود يكشف قيمة الأثر عديم التكرار: مجموعة billed تمنع فوترة ثانية. الشحن يقرأ السجل نفسه بمواضعه الخاصة فلا يسرق الفوترة ولا يتأثر بها. في الإنتاج مجموعة المعرفات جدول قاعدة بيانات بمفتاح فريد لا ذاكرة عملية.",
            en: "The deliberate duplicate reveals idempotent effect's value: the billed set prevents a second charge. Shipping reads the same log with its own positions, neither stealing from billing nor affected by it. In production the ID set is a database table with a unique key, not process memory.",
          },
          expectedOutput:
            "produced key=sara partition=0 offset=0 order-created:42\nproduced key=omar partition=2 offset=0 order-created:43\nproduced key=sara partition=0 offset=1 order-paid:42\nproduced key=sara partition=0 offset=2 order-paid:42\nbilling charged order-paid:42\nbilling skipped duplicate order-paid:42\nshipping sees 4 events independently",
        },
      },
      {
        title: {
          ar: "نقل التصميم إلى أوامر إنشاء موثقة",
          en: "Carrying the design to documented creation commands",
        },
        paragraphs: {
          ar: [
            "عند توفر عنقود، هذه أوامر إنشاء موضوعي المشروع بمواصفات التصميم. قارن كل رقم بقرارك المكتوب: أقسام ونسخ وحد أدنى واحتفاظ. لا تنشئ موضوع إنتاج بافتراضيات لم تراجعها.",
          ],
          en: [
            "When a cluster is available, these commands create the project's two topics to design specs. Compare every number with your written decision: partitions, replicas, minimum ISR, retention. Never create a production topic with unreviewed defaults.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# إنشاء موضوعي المشروع بمواصفات التصميم (موثق)\nbin/kafka-topics.sh --bootstrap-server kafka1:9092 --create --topic orders --partitions 6 --replication-factor 3 --config min.insync.replicas=2 --config retention.ms=1209600000\nbin/kafka-topics.sh --bootstrap-server kafka1:9092 --create --topic payments --partitions 6 --replication-factor 3 --config min.insync.replicas=2 --config retention.ms=7776000000",
          explanation: {
            ar: "احتفاظ الطلبات 14 يومًا والمدفوعات 90 يومًا لحساسية التدقيق. اختلاف الاحتفاظ بين موضوعين قرار مقصود يوثق سببه، لا نسخ أعمى لقيمة واحدة.",
            en: "Orders retention 14 days, payments 90 days for audit sensitivity. Differing retention between topics is a deliberate documented decision, not blind copying of one value.",
          },
          expectedOutput: "Created topic orders.\nCreated topic payments.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "وثّق حدود التحقق",
            en: "Document verification limits",
          },
          body: {
            ar: "المحاكاة تثبت منطق التصميم لا أداء عنقود حقيقي. اكتب صراحة: لم يُختبر موت وسيط فعلي ولا حمل ذروة حقيقي، وخطة اختبارهما قبل الإطلاق.",
            en: "Simulation proves design logic, not real-cluster performance. State explicitly: actual broker death and real peak load untested, with a plan to test both before launch.",
          },
        },
      },
      {
        title: {
          ar: "قرارات المشروع في جدول واحد",
          en: "Project decisions in one table",
        },
        paragraphs: {
          ar: [
            "جدول قرارات يراجعه زميل في دقائق: كل اختيار وبديله المرفوض وسببه. هذا الجدول وثيقة تصميم صغيرة تحفظ سبب كل رقم عند تغير الفريق.",
          ],
          en: [
            "A decisions table a colleague reviews in minutes: each choice, rejected alternative, and reason. This table is a miniature design document preserving why every number exists when the team changes.",
          ],
        },
        table: {
          title: {
            ar: "قرارات تصميم خط الطلبات",
            en: "Order pipeline design decisions",
          },
          headers: {
            ar: ["القرار", "الاختيار", "المبرر"],
            en: ["Decision", "Choice", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "مفتاح orders",
                "customer_id",
                "ترتيب تاريخ كل عميل في قسم واحد",
              ],
              cellsEn: [
                "Orders key",
                "customer_id",
                "Each customer's history ordered in one partition",
              ],
            },
            {
              cellsAr: [
                "الأقسام",
                "6 لكل موضوع",
                "توازي ستة مستهلكين وهامش نمو",
              ],
              cellsEn: [
                "Partitions",
                "6 per topic",
                "Six parallel consumers plus growth headroom",
              ],
            },
            {
              cellsAr: [
                "النسخ والحد الأدنى",
                "3 نسخ، حد أدنى متزامن 2",
                "موت وسيط بلا فقد أو توقف",
              ],
              cellsEn: [
                "Replicas and minimum",
                "3 replicas, min ISR 2",
                "Broker death without loss or halt",
              ],
            },
            {
              cellsAr: [
                "احتفاظ المدفوعات",
                "90 يومًا",
                "نافذة تدقيق وإصلاح أطول للمال",
              ],
              cellsEn: [
                "Payments retention",
                "90 days",
                "Longer audit and repair window for money",
              ],
            },
            {
              cellsAr: [
                "تثبيت الإزاحة",
                "يدوي بعد حفظ الأثر",
                "تكرار قابل للمعالجة لا فقد صامت",
              ],
              cellsEn: [
                "Offset commit",
                "Manual after persisting effect",
                "Handleable duplicates, no silent loss",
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
          ar: "موضوع واحد لكل شيء",
          en: "One topic for everything",
        },
        body: {
          ar: "خلط مدفوعات حساسة بأحداث عامة في موضوع واحد يصعّب الصلاحيات والاحتفاظ والتشفير؛ افصل بحسب الحساسية والمالك.",
          en: "Mixing sensitive payments with general events in one topic complicates permissions, retention, and encryption; separate by sensitivity and owner.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "محاكاة ناجحة لا تعني عنقودًا جاهزًا",
          en: "Successful simulation does not mean a ready cluster",
        },
        body: {
          ar: "الأداء وموت الوسطاء وإعادة التوازن تحت حمل لا تثبتها محاكاة؛ خطط اختبار حمل وفشل قبل إطلاق حقيقي.",
          en: "Performance, broker death, and rebalance under load are not proven by simulation; plan load and failure tests before a real launch.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "مفتاح عدم التكرار في قاعدة البيانات",
          en: "Idempotency key belongs in the database",
        },
        body: {
          ar: "مجموعة معرفات في ذاكرة العملية تموت معها؛ الأثر عديم التكرار الحقيقي قيد فريد في قاعدة بيانات الخدمة.",
          en: "An ID set in process memory dies with it; true idempotent effect is a unique constraint in the service database.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وسّع المشروع بمجموعة تنبيهات",
          en: "Exercise: extend the project with a notifications group",
        },
        prompt: {
          ar: "أضف للمحاكاة مجموعة تنبيهات ترسل رسالة عند order-shipped فقط، دون التأثير في الفوترة والشحن، واشرح لماذا لا يحتاج الموقع تعديلًا.",
          en: "Add a notifications group to the simulation sending a message only on order-shipped, without affecting billing or shipping, and explain why the website needs no change.",
        },
        requirements: {
          ar: ["مجموعة مستقلة بمواضعها.", "تعليل فك الارتباط."],
          en: [
            "Independent group with its own positions.",
            "Decoupling justification.",
          ],
        },
        hint: {
          ar: "مجموعة جديدة تقرأ السجل نفسه من حيث تختار.",
          en: "A new group reads the same log from where it chooses.",
        },
        solution: {
          language: "python",
          code: '# مجموعة تنبيهات جديدة على السجل نفسه\nlog = ["order-created:42", "order-paid:42", "order-shipped:42"]\nfor event in log:\n    if event.startswith("order-shipped"):\n        print("notify customer:", event)\nprint("website unchanged: producer never knew consumers")',
          explanation: {
            ar: "فك الارتباط عمليًا: مستهلك جديد بلا لمس المنتج.",
            en: "Decoupling in practice: a new consumer without touching the producer.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حساب تخزين المشروع",
          en: "Exercise: project storage calculation",
        },
        prompt: {
          ar: "ذروة 300 طلب/دقيقة، متوسط رسالة 2KB، ثلاثة أحداث لكل طلب، احتفاظ 14 يومًا و3 نسخ. احسب تخزين orders التقريبي عند الذروة المستمرة.",
          en: "Peak 300 orders/minute, average message 2KB, three events per order, 14 days retention, 3 replicas. Compute approximate orders storage at sustained peak.",
        },
        requirements: {
          ar: [
            "حساب معدل يومي وكلي.",
            "ملاحظة أن الذروة المستمرة افتراض متحفظ.",
          ],
          en: [
            "Daily rate and total.",
            "Note sustained peak is a conservative assumption.",
          ],
        },
        hint: {
          ar: "حوّل الطلبات لأحداث ثم بايتات ثم أيام ونسخ.",
          en: "Convert orders to events, then bytes, then days and replicas.",
        },
        solution: {
          language: "python",
          code: '# تخزين orders عند ذروة مستمرة (افتراض متحفظ)\nbytes_per_day = 300 * 3 * 2000 * 60 * 24\ntotal_gb = bytes_per_day * 14 * 3 / 1e9\nprint(f"per day: {bytes_per_day/1e9:.2f} GB")\nprint(f"14 days x 3 replicas: {total_gb:.1f} GB")',
          explanation: {
            ar: "حجم متواضع لأن رسائل الطلبات صغيرة؛ الصور والملفات لا توضع في Kafka بل روابط لها.",
            en: "Modest size because order messages are small; images and files do not go in Kafka, only references to them.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التصميم يبدأ من الأحداث وحساسيتها لا من الجداول.",
      "كل رقم — أقسام ونسخ واحتفاظ — له مبرر مكتوب قابل للمراجعة.",
      "مجموعات مستقلة تقرأ السجل نفسه لأغراض مختلفة بلا تنسيق بينها.",
      "أثر عديم التكرار بقيد قاعدة بيانات يحمي من إعادة الرسائل.",
      "المحاكاة تثبت المنطق، واختبار الحمل والفشل يثبت العنقود.",
      "وثّق ما لم تتحقق منه بصدق كما توثق ما أنجزته.",
    ],
    takeawaysEn: [
      "Design starts from events and their sensitivity, not tables.",
      "Every number — partitions, replicas, retention — has a written reviewable justification.",
      "Independent groups read the same log for different purposes without coordination.",
      "Idempotent effect via a database constraint guards against message repeats.",
      "Simulation proves logic; load and failure tests prove the cluster.",
      "Document what you did not verify as honestly as what you achieved.",
    ],
    glossary: [
      {
        term: "خط الأحداث (Event Pipeline)",
        definition: {
          ar: "مسار حدث من منتج عبر موضوع إلى مستهلكين.",
          en: "An event's path from producer through topic to consumers.",
        },
      },
      {
        term: "معايير القبول (Acceptance Criteria)",
        definition: {
          ar: "شروط قابلة للفحص لاعتبار العمل منجزًا.",
          en: "Checkable conditions for considering work done.",
        },
      },
      {
        term: "مفتاح عدم التكرار (Idempotency Key)",
        definition: {
          ar: "معرف فريد يمنع تكرار أثر عملية.",
          en: "A unique ID preventing an operation's effect repeating.",
        },
      },
      {
        term: "فك الارتباط (Decoupling)",
        definition: {
          ar: "استقلال المنتج والمستهلكين عن معرفة بعضهم.",
          en: "Producer and consumers independent of knowing each other.",
        },
      },
      {
        term: "وثيقة تصميم (Design Document)",
        definition: {
          ar: "سجل قرارات وأسبابها وبدائلها المرفوضة.",
          en: "A record of decisions, reasons, and rejected alternatives.",
        },
      },
      {
        term: "اختبار الفشل (Failure Test)",
        definition: {
          ar: "قتل مكوّن عمدًا للتحقق من الاستمرارية.",
          en: "Deliberately killing a component to verify continuity.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# خط طلبات: مجموعتان مستقلتان على سجل واحد\nlog=['order-created:42','order-paid:42','order-shipped:42']\nprint('billing reads',len(log),'events')\nprint('shipping reads',len(log),'events independently')",
    quiz: [
      {
        questionAr: "لماذا مفتاح orders هو customer_id؟",
        questionEn: "Why is the orders key customer_id?",
        optionsAr: [
          "ليبقى تاريخ كل عميل مرتبًا في قسم واحد",
          "لأنه أقصر معرف متاح في النظام",
          "ليُحذف العميل تلقائيًا بعد الطلب بصرف النظر عن حساسية البيانات وكلفتها التشغيلية",
          "لمنع أي عميل من الطلب مرتين",
        ],
        optionsEn: [
          "So each customer's history stays ordered in one partition",
          "Because it is the shortest available ID",
          "So the customer is auto-deleted after ordering regardless of data sensitivity and operating cost",
          "To prevent any customer ordering twice",
        ],
        answer: 0,
        explanationAr: "المفتاح هو الكيان صاحب الترتيب المطلوب.",
        explanationEn: "The key is the entity whose order must be preserved.",
      },
      {
        questionAr:
          "أضفت مجموعة تنبيهات جديدة تقرأ orders. ماذا يتغير في موقع المتجر؟",
        questionEn:
          "You add a new notifications group reading orders. What changes in the store website?",
        optionsAr: [
          "يجب إعادة كتابة المنتج كليًا",
          "لا شيء؛ المنتج لا يعرف المستهلكين",
          "يتوقف الموقع حتى تكتمل المجموعة",
          "تُحذف مجموعة الفوترة تلقائيًا",
        ],
        optionsEn: [
          "The producer must be fully rewritten",
          "Nothing; the producer does not know consumers",
          "The site halts until the group completes",
          "The billing group is auto-deleted",
        ],
        answer: 1,
        explanationAr: "هذا فك الارتباط: مستهلكون جدد بلا لمس المنتج.",
        explanationEn:
          "That is decoupling: new consumers without touching the producer.",
      },
      {
        questionAr: "رسالة order-paid وصلت الفوترة مرتين. الحماية الصحيحة؟",
        questionEn:
          "An order-paid message reaches billing twice. Correct protection?",
        optionsAr: [
          "تجاهل كل رسالة ثانية لأي طلب مهما كانت مهما كانت طبيعة البيانات وحجم الحمل",
          "إيقاف مجموعة الفوترة نهائيًا",
          "قيد فريد بمفتاح عدم تكرار في قاعدة بيانات الفوترة",
          "حذف موضوع payments كله",
        ],
        optionsEn: [
          "Ignore every second message for any order whatever the data nature and load size",
          "Stop the billing group forever",
          "Unique idempotency-key constraint in billing's database",
          "Delete the whole payments topic",
        ],
        answer: 2,
        explanationAr:
          "الأثر عديم التكرار في قاعدة البيانات هو خط الدفاع الأخير.",
        explanationEn:
          "Idempotent effect in the database is the last line of defence.",
      },
      {
        questionAr: "محاكاتك نجحت. ما الذي لم تثبته بعد قبل إطلاق حقيقي؟",
        questionEn:
          "Your simulation succeeded. What is still unproven before a real launch?",
        optionsAr: [
          "منطق توجيه المفاتيح الأساسي",
          "استقلال مواضع المجموعات",
          "منع الفوترة المكررة منطقيًا في جميع الحالات دون أي استثناء يذكر",
          "أداء العنقود وموت وسيط وإعادة توازن تحت حمل",
        ],
        optionsEn: [
          "Basic key-routing logic",
          "Group position independence",
          "Logical duplicate-billing prevention in all cases without any exception worth mentioning",
          "Cluster performance, broker death, rebalance under load",
        ],
        answer: 3,
        explanationAr: "المحاكاة تثبت المنطق لا سلوك عنقود حقيقي تحت ضغط وفشل.",
        explanationEn:
          "Simulation proves logic, not real-cluster behaviour under pressure and failure.",
      },
    ],
  },
];
