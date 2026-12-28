import type { CourseLesson } from "@/data/course-types";

export const systemDesignUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "replication-consistency-cap",
    titleAr: "التكرار والاتساق وCAP: نسخ تحميك وثمنها حداثة",
    titleEn:
      "Replication, consistency, and CAP: copies protect you; freshness is the price",
    summaryAr:
      "نسخة واحدة من البيانات مخاطرة: التكرار يصنع نسخًا للقراءة والحماية من العطل، لكن النسخ قد تتأخر عن الأصل. نظرية CAP تشرح لماذا عند انقطاع الشبكة تختار بين إجابة قديمة ورفض الإجابة.",
    summaryEn:
      "One copy of data is a risk: replication makes copies for reads and failure protection, but copies may lag the original. The CAP theorem explains why, when the network splits, you choose between a stale answer and refusing to answer.",
    duration: "90 دقيقة",
    source: "https://github.com/donnemartin/system-design-primer#cap-theorem",
    prerequisitesAr: [
      "الدرس السابق: الطوابير والمعالجة غير المتزامنة: لا تجعل الزبون ينتظر.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Queues and asynchronous processing: do not make the customer wait.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "شرح التكرار: قائد وتابعون",
      "التمييز بين اتساق قوي ونهائي",
      "فهم تأخر النسخ وأثره على المستخدم",
      "شرح CAP بلغة بسيطة واختيار بحسب المنتج",
      "قراءة نسختك بعد كتابتها بلا مفاجآت",
    ],
    objectivesEn: [
      "Explain replication: leader and followers",
      "Distinguish strong from eventual consistency",
      "Understand replica lag and user impact",
      "Explain CAP simply and choose by product",
      "Read your own write without surprises",
    ],
    explanationAr: [
      "التكرار (Replication) نسخ البيانات على أكثر من جهاز. النمط الشائع قائد وتابعون (Leader-Follower): الكتابة للقائد وحده، وهو ينشر التغييرات للتابعين الذين يخدمون القراءة. سقط قائد؟ يُرقّى تابع مكانه. هكذا تتوزع القراءة وتنجو البيانات من عطل جهاز.",
      "الاتساق القوي (Strong Consistency) كل قراءة ترى أحدث كتابة فورًا، كرصيد بنك. الاتساق النهائي (Eventual Consistency) النسخ تتقارب بعد لحظات، كعدد إعجاب قد يختلف بين جهازين ثواني. القوي أبسط للعقل وأبطأ وأصعب توسعًا، والنهائي أسرع ومتاح لكنه يطلب تصميمًا يقبل القدم المؤقت.",
      "تأخر النسخ (Replication Lag) زمن وصول التغيير للتابع. أخطر أعراضه: تكتب منشورًا ثم تحدّث الصفحة فيختفي لأن قراءتك ذهبت لتابع لم يصله بعد. علاجات: قراءة من القائد بعد الكتابة مباشرة، أو توجيه قراءات المستخدم لنفس النسخة فترة قصيرة.",
      "نظرية CAP: عند انقطاع شبكة يقسم النظام (Partition)، لا تستطيع ضمان الاتساق والتوافر معًا؛ إما ترد ببيانات قديمة (توافر) أو ترفض حتى يعود الاتصال (اتساق). البنك يختار الرفض، وشبكة اجتماعية تختار الرد القديم. الانقطاع ليس اختيارًا، ردك عليه هو الاختيار.",
    ],
    explanationEn: [
      "Replication copies data onto more than one machine. The common pattern is leader-follower: writes go to the leader alone, which publishes changes to followers serving reads. Leader falls? A follower is promoted. Reads spread and data survives a machine failure.",
      "Strong consistency means every read sees the latest write immediately, like a bank balance. Eventual consistency means copies converge after moments, like a like-count differing between devices for seconds. Strong is simpler to reason about, slower, harder to scale; eventual is faster and available but demands design accepting temporary staleness.",
      "Replication lag is the time for a change to reach a follower. Its nastiest symptom: you post, refresh, and it vanishes because your read went to a follower not yet updated. Cures: read from the leader right after writing, or pin a user's reads to one replica briefly.",
      "CAP theorem: when a network partition splits the system, you cannot guarantee consistency and availability together; either answer with possibly stale data (availability) or refuse until connection returns (consistency). A bank chooses refusal; a social network chooses the stale answer. The partition is not a choice—your response is.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قائد وتابع متأخر",
          en: "Start here: an easy example first—a leader and a lagging follower",
        },
        paragraphs: {
          ar: [
            "نكتب عند القائد ونقرأ من تابع لم يصله التحديث بعد، فنرى القيمة القديمة. ثم نزامن ونقرأ مجددًا.",
          ],
          en: [
            "We write to the leader and read from a follower not yet updated, seeing the old value. Then we sync and read again.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'leader = {"price": 10}\nfollower = {"price": 10}\nleader["price"] = 12        # كتابة عند القائد\nprint("التابع يرى:", follower["price"])  # تأخر\nfollower["price"] = leader["price"]       # مزامنة\nprint("بعد المزامنة:", follower["price"])',
          explanation: {
            ar: "(1-2) قاموسان يمثلان قائدًا وتابعًا بسعر متفق. (3) نغير السعر عند القائد وحده كما في الكتابة الحقيقية. (4) قراءة التابع قبل وصول التغيير تري السعر القديم: هذا تأخر النسخ. (5) المزامنة تنقل القيمة الجديدة. (6) القراءة الآن حديثة. الفترة بين 3 و5 هي نافذة الاتساق النهائي.",
            en: "(1–2) Two dictionaries stand for leader and follower with an agreed price. (3) We change price on the leader alone, as in real writes. (4) Reading the follower before the change arrives shows the old price: replication lag. (5) Sync copies the new value. (6) Reads are now fresh. The gap between 3 and 5 is the eventual-consistency window.",
          },
          expectedOutput: "التابع يرى: 10\nبعد المزامنة: 12",
        },
      },
      {
        title: {
          ar: "نصاب وتعارضات واختيار عملي",
          en: "Quorums, conflicts, and practical choice",
        },
        paragraphs: {
          ar: [
            "في أنظمة بلا قائد واحد تُكتب النسخة على أغلبية (Quorum): اكتب لنسختين من ثلاث واقرأ من نسختين، فيتقاطع الطريقان حتمًا في نسخة حديثة. رياضيات بسيطة تشتري اتساقًا دون قائد وحيد، بثمن انتظار الأغلبية.",
            "تعارض الكتابة المتزامنة على نسختين منفصلتين يحتاج حسمًا: الأحدث زمنيًا يفوز (بسيط وقد يضيع تعديل)، أو دمج ذكي كسلة تسوق تجمع العناصر، أو عرض التعارض للمستخدم. صمم الحسم قبل وقوعه لا بعده.",
          ],
          en: [
            "In leaderless systems writes go to a majority (quorum): write to two of three copies and read from two, so the paths necessarily intersect at a fresh copy. Simple math buys consistency without a single leader, at the price of waiting for the majority.",
            "Simultaneous writes on two separated copies need resolution: latest timestamp wins (simple, may lose an edit), smart merging like a shopping cart unioning items, or showing the conflict to the user. Design resolution before it happens, not after.",
          ],
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار",
          en: "Decision guidance table",
        },
        paragraphs: {
          ar: [
            "استخدم هذا الجدول عندما تواجه الحالة في تصميمك أو مقابلة: حدد حالتك أولًا، ثم اختر، ثم برر بجملة لماذا. القرار بلا تبرير تخمين، والتبرير بسياق منتجك هو المهارة.",
          ],
          en: [
            "Use this table when you meet the situation in a design or interview: identify your case first, then choose, then justify in one sentence. A decision without justification is a guess; justification in your product's context is the skill.",
          ],
        },
        table: {
          title: {
            ar: "قرار: اتساق أم توافر عند الانقطاع؟",
            en: "Decision: consistency or availability on partition?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "رصيد بنك ودفع",
                "اتساق: ارفض مؤقتًا",
                "مال خاطئ أسوأ من انتظار",
              ],
              cellsEn: [
                "Bank balance and payment",
                "Consistency: refuse temporarily",
                "Wrong money is worse than waiting",
              ],
            },
            {
              cellsAr: [
                "منشورات وإعجاب",
                "توافر: رد قديم لحظات",
                "تجربة مستمرة أهم من حداثة فورية",
              ],
              cellsEn: [
                "Posts and likes",
                "Availability: briefly stale answers",
                "Continuous experience beats instant freshness",
              ],
            },
            {
              cellsAr: [
                "مخزون منتج أخير",
                "اتساق عند الشراء",
                "بيع ما لا يوجد كارثة ثقة",
              ],
              cellsEn: [
                "Last-item stock",
                "Consistency at purchase",
                "Selling what does not exist breaks trust",
              ],
            },
            {
              cellsAr: [
                "قائمة منتجات",
                "توافر مع ذاكرة مؤقتة",
                "قدم دقائق مقبول",
              ],
              cellsEn: [
                "Product list",
                "Availability with cache",
                "Minutes of staleness acceptable",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اختفاء منشورك بعد نشره يقتل الثقة",
            en: "Warning: your post vanishing after publishing kills trust",
          },
          body: {
            ar: "اقرأ كتابة المستخدم من القائد أو ثبّت قراءاته فترة قصيرة بعد الكتابة، حتى لو قبلت اتساقًا نهائيًا لبقية العالم.",
            en: "Read a user's own write from the leader or pin their reads briefly after writing, even if you accept eventual consistency for everyone else.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قراءة من تابع بعد كتابة مباشرة",
          en: "Reading a follower right after writing",
        },
        body: {
          ar: "المستخدم يرى عمله مختفيًا فيعيد ويكرر.",
          en: "The user sees their work vanish and repeats it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اتساق قوي لكل شيء",
          en: "Strong consistency for everything",
        },
        body: {
          ar: "بطء وصعوبة توسع بلا حاجة في بيانات تتحمل القدم.",
          en: "Slowness and hard scaling needlessly for staleness-tolerant data.",
        },
      },
      {
        kind: "warning",
        title: { ar: "لا خطة لتعارض النسخ", en: "No conflict plan" },
        body: {
          ar: "تعديلات تضيع بصمت عند عودة الشبكة.",
          en: "Edits silently vanish when the network returns.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "صنّف بيانات منتجك", en: "Classify your product's data" },
        prompt: {
          ar: "صنّف قوي/نهائي: رصيد، إعجاب، مخزون، تعليقات، كلمة مرور.",
          en: "Classify strong/eventual: balance, likes, stock, comments, password.",
        },
        requirements: {
          ar: ["تصنيف لكل", "تبرير"],
          en: ["Classification each", "Justification"],
        },
        hint: {
          ar: "اسأل: ما ثمن معلومة قديمة لحظة؟",
          en: "Ask: what does a momentarily stale value cost?",
        },
        solution: {
          language: "text",
          code: "قوي: رصيد ومخزون وكلمة مرور. نهائي: إعجاب وتعليقات.",
          explanation: { ar: "الثمن يقرر.", en: "Cost decides." },
        },
      },
      {
        title: { ar: "حاكِ نصابًا", en: "Simulate a quorum" },
        prompt: {
          ar: "ثلاث نسخ، اكتب لقيمتين واقرأ من نسختين مختلفتين وأثبت رؤية الحديث.",
          en: "Three copies; write to two and read from a different two, proving you see the fresh value.",
        },
        requirements: {
          ar: ["كتابة أغلبية", "قراءة أغلبية"],
          en: ["Majority write", "Majority read"],
        },
        hint: { ar: "التقاطع حتمي.", en: "Intersection is guaranteed." },
        solution: {
          language: "python",
          code: "copies = [10, 10, 10]\ncopies[0] = copies[1] = 12  # كتابة نسختين\nprint(max(copies[1], copies[2]))  # قراءة نسختين: 12",
          explanation: {
            ar: "أي نسختين تقرأهما إحداهما حديثة.",
            en: "Any two you read, one is fresh.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التكرار للقراءة والنجاة من العطل",
      "قوي للمال ونهائي لما يتحمل القدم",
      "تأخر النسخ يخفي كتابة صاحبها إن لم تعالج",
      "CAP: عند الانقطاع اختر اتساقًا أو توافرًا",
    ],
    takeawaysEn: [
      "Replication serves reads and failure survival",
      "Strong for money, eventual for staleness-tolerant data",
      "Lag hides a writer's own work if untreated",
      "CAP: on partition choose consistency or availability",
    ],
    glossary: [
      {
        term: "Replication",
        termAr: "التكرار",
        definition: {
          ar: "نسخ البيانات على أجهزة متعددة للقراءة والحماية.",
          en: "Copying data across machines for reads and protection.",
        },
      },
      {
        term: "Strong Consistency",
        termAr: "الاتساق القوي",
        definition: {
          ar: "كل قراءة ترى أحدث كتابة فورًا.",
          en: "Every read sees the latest write immediately.",
        },
      },
      {
        term: "Eventual Consistency",
        termAr: "الاتساق النهائي",
        definition: {
          ar: "النسخ تتقارب بعد لحظات وقد تختلف مؤقتًا.",
          en: "Copies converge after moments and may briefly differ.",
        },
      },
      {
        term: "Replication Lag",
        termAr: "تأخر النسخ",
        definition: {
          ar: "زمن وصول التغيير من القائد للتابع.",
          en: "Time for a change to reach a follower.",
        },
      },
      {
        term: "CAP Theorem",
        termAr: "نظرية CAP",
        definition: {
          ar: "عند انقطاع الشبكة: اتساق أو توافر لا كلاهما.",
          en: "On network partition: consistency or availability, not both.",
        },
      },
    ],
    code: 'leader = {"price": 10}\nfollower = {"price": 10}\nleader["price"] = 12        # كتابة عند القائد\nprint("التابع يرى:", follower["price"])  # تأخر\nfollower["price"] = leader["price"]       # مزامنة\nprint("بعد المزامنة:", follower["price"])',
    quiz: [
      {
        questionAr: "كتبت منشورًا واختفى عند التحديث. السبب الأرجح؟",
        questionEn: "You posted and it vanished on refresh. Likeliest cause?",
        optionsAr: [
          "قراءة من تابع متأخر",
          "حذف المنشور",
          "كلمة مرور خاطئة",
          "شاشة صغيرة",
        ],
        optionsEn: [
          "Read from a lagging follower",
          "Post deleted",
          "Wrong password",
          "Small screen",
        ],
        answer: 0,
        explanationAr: "تأخر النسخ يخفي الكتابة.",
        explanationEn: "Lag hides the write.",
      },
      {
        questionAr: "رصيد بنك عند انقطاع شبكة. الاختيار الصحيح؟",
        questionEn: "Bank balance during a network partition. Correct choice?",
        optionsAr: [
          "رد قديم واثق",
          "رفض مؤقت حتى يعود الاتساق",
          "تخمين الرصيد",
          "إغلاق البنك أسبوعًا",
        ],
        optionsEn: [
          "Confident stale answer",
          "Refuse temporarily until consistency returns",
          "Guess the balance",
          "Close the bank a week",
        ],
        answer: 1,
        explanationAr: "مال خاطئ أسوأ من انتظار.",
        explanationEn: "Wrong money beats waiting.",
      },
      {
        questionAr: "عدد إعجاب يختلف ثواني بين جهازين. هذا؟",
        questionEn: "Like count differing for seconds between devices is?",
        optionsAr: [
          "عطل خطير دائمًا",
          "اختراق",
          "اتساق نهائي مقبول",
          "فقد بيانات",
        ],
        optionsEn: [
          "Always a grave failure",
          "A hack",
          "Acceptable eventual consistency",
          "Data loss",
        ],
        answer: 2,
        explanationAr: "القدم المؤقت بلا ثمن هنا.",
        explanationEn: "Temporary staleness costs nothing here.",
      },
      {
        questionAr: "كتابة نسختين من ثلاث وقراءة نسختين تضمن؟",
        questionEn: "Writing two of three and reading two guarantees?",
        optionsAr: [
          "سرعة ضوء",
          "لا تعارض أبدًا",
          "حذف النسخ",
          "تقاطعًا في نسخة حديثة",
        ],
        optionsEn: [
          "Light speed",
          "Never any conflict",
          "Copy deletion",
          "Intersection at a fresh copy",
        ],
        answer: 3,
        explanationAr: "رياضيات الأغلبية.",
        explanationEn: "Majority math.",
      },
    ],
  },
  {
    slug: "sharding-consistent-hashing",
    titleAr: "التجزئة والتجزئة المتسقة: تقسيم البيانات على قواعد كثيرة",
    titleEn:
      "Sharding and consistent hashing: splitting data across many databases",
    summaryAr:
      "حين لا تتسع قاعدة واحدة ولا تلحق بالكتابة: تجزئة تقسم البيانات بمفتاح على قواعد متعددة، وتجزئة متسقة تجعل إضافة جهاز أو سقوطه ينقل جزءًا صغيرًا فقط بدل إعادة توزيع العالم.",
    summaryEn:
      "When one database cannot fit the data or keep up with writes: sharding splits data by a key across databases, and consistent hashing makes adding or losing a machine move only a small slice instead of redistributing the world.",
    duration: "90 دقيقة",
    source: "https://github.com/donnemartin/system-design-primer#sharding",
    prerequisitesAr: [
      "الدرس السابق: التكرار والاتساق وCAP: نسخ تحميك وثمنها حداثة.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Replication, consistency, and CAP: copies protect you; freshness is the price.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "شرح التجزئة ومتى تصبح ضرورة",
      "اختيار مفتاح تجزئة يوزع الحمل بعدل",
      "فهم النقطة الساخنة وعلاجها",
      "شرح التجزئة المتسقة بحلقة بسيطة",
      "معرفة ثمن التجزئة: ربط ومعاملات أصعب",
    ],
    objectivesEn: [
      "Explain sharding and when it becomes necessary",
      "Choose a shard key distributing load fairly",
      "Understand hot spots and their cure",
      "Explain consistent hashing with a simple ring",
      "Know sharding's price: harder joins and transactions",
    ],
    explanationAr: [
      "التجزئة (Sharding) تقسيم صفوف جدول ضخم على قواعد متعددة: مستخدمون أ-م في قاعدة ون-ي في أخرى، أو بحسب رقم المستخدم مقسومًا على عدد القواعد. كل قاعدة تحمل جزءًا من البيانات والحمل، فنتوسع أفقيًا في الكتابة والتخزين معًا، وهي الخطوة الأخيرة لا الأولى لتعقيدها.",
      "مفتاح التجزئة (Shard Key) يقرر موضع كل صف، واختياره مصيري: مفتاح رديء يصنع نقطة ساخنة (Hot Spot) قاعدة واحدة تستقبل كل الحمل كمشهور واحد يجذب كل التعليقات، وبقية القواعد خاملة. مفتاح جيد عالي التنوع ومتوافق مع أسئلة النظام الشائعة.",
      "مشكلة التوزيع البسيط برقم مقسوم: إضافة قاعدة تغيّر المقام فينتقل معظم البيانات. التجزئة المتسقة (Consistent Hashing) تضع الأجهزة والبيانات على حلقة أرقام، وكل بيان يذهب لأقرب جهاز تالٍ؛ إضافة جهاز تنقل فقط البيانات التي صارت أقرب إليه، أي جزءًا صغيرًا متناسبًا.",
      "ثمن التجزئة: ربط جداول على قواعد مختلفة بطيء أو يدوي، ومعاملة عبر قاعدتين معقدة، وإعادة توازن عند النمو مشروع بحد ذاته. لذلك تستنفد الفهارس والذاكرة والنسخ أولًا، وتجزئ عندما تفرض الأرقام لا عندما يعجبك المصطلح.",
    ],
    explanationEn: [
      "Sharding splits a huge table's rows across databases: users A–M in one, N–Z in another, or by user id modulo database count. Each database carries part of data and load, scaling writes and storage horizontally—the last step, not the first, due to its complexity.",
      "The shard key decides each row's home, and choosing it is fateful: a bad key creates a hot spot—one database taking all load, like one celebrity attracting every comment, while others idle. A good key is high-variety and matches the system's common questions.",
      "Simple modulo distribution has a flaw: adding a database changes the divisor and moves most data. Consistent hashing places machines and data on a number ring; each datum goes to the next machine clockwise. Adding a machine moves only data now closest to it—a small proportional slice.",
      "Sharding's price: joining tables across databases is slow or manual, transactions spanning two databases are complex, and rebalancing on growth is a project itself. Exhaust indexes, cache, and replicas first; shard when numbers force it, not when the term impresses you.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — توزيع مستخدمين على قاعدتين",
          en: "Start here: an easy example first—distributing users over two databases",
        },
        paragraphs: {
          ar: [
            "رقم المستخدم الزوجي لقاعدة والفردي لأخرى بباقي القسمة. غيّر عدد القواعد إلى 3 ولاحظ كم مستخدمًا ينتقل.",
          ],
          en: [
            "Even user ids to one database, odd to another, via remainder. Change databases to 3 and see how many users move.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'for user_id in range(1, 7):\n    shard = user_id % 2\n    print("مستخدم", user_id, "-> قاعدة", shard)',
          explanation: {
            ar: "(1) range يعد المستخدمين 1 إلى 6. (2) باقي قسمة الرقم على 2 يقرر القاعدة: 0 أو 1. (3) نطبع الوجهة. التوزيع متعادل هنا، لكن لو صارت القواعد 3 لتغير باقي معظم المستخدمين وانتقلت بياناتهم كلها تقريبًا، وهي مشكلة تحلها التجزئة المتسقة.",
            en: "(1) range counts users 1 to 6. (2) The remainder mod 2 decides the database: 0 or 1. (3) Print the destination. Distribution is even here, but with 3 databases most users' remainders change and nearly all data moves—the problem consistent hashing solves.",
          },
          expectedOutput:
            "مستخدم 1 -> قاعدة 1\nمستخدم 2 -> قاعدة 0\nمستخدم 3 -> قاعدة 1\nمستخدم 4 -> قاعدة 0\nمستخدم 5 -> قاعدة 1\nمستخدم 6 -> قاعدة 0",
        },
      },
      {
        title: {
          ar: "حلقة التجزئة المتسقة والنقاط الافتراضية",
          en: "The consistent-hashing ring and virtual nodes",
        },
        paragraphs: {
          ar: [
            "تخيل حلقة ساعات: أجهزة عند مواضع 10 و40 و80، وبيان عند 25 يذهب للجهاز التالي 40، وبيان عند 90 يلف لأول جهاز 10. أضف جهازًا عند 60 فيأخذ فقط بيانات 41-60 من جهاز 80، وباقي العالم ثابت. هكذا تنمو وتتقلص بلا هجرة جماعية.",
            "جهاز واحد بموضع واحد قد يستلم حصة غير عادلة بالصدفة، فنعطي كل جهاز مواضع افتراضية كثيرة على الحلقة (Virtual Nodes) فيتوزع الحمل بعدل ويتوزع عبء سقوط جهاز على كثيرين لا على جار واحد.",
          ],
          en: [
            "Imagine a clock ring: machines at 10, 40, 80; data at 25 goes to the next machine, 40; data at 90 wraps to the first, 10. Add a machine at 60 and it takes only data 41–60 from machine 80; the rest of the world stays. Grow and shrink without mass migration.",
            "One machine at one position may by chance receive an unfair share, so each machine gets many virtual nodes on the ring; load spreads fairly and a fallen machine's burden spreads over many, not one neighbor.",
          ],
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار",
          en: "Decision guidance table",
        },
        paragraphs: {
          ar: [
            "استخدم هذا الجدول عندما تواجه الحالة في تصميمك أو مقابلة: حدد حالتك أولًا، ثم اختر، ثم برر بجملة لماذا. القرار بلا تبرير تخمين، والتبرير بسياق منتجك هو المهارة.",
          ],
          en: [
            "Use this table when you meet the situation in a design or interview: identify your case first, then choose, then justify in one sentence. A decision without justification is a guess; justification in your product's context is the skill.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي مفتاح تجزئة؟",
            en: "Decision: which shard key?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بيانات مستخدمين وأسئلة لكل مستخدم",
                "رقم المستخدم",
                "كل بياناته معًا وتوزيع عادل",
              ],
              cellsEn: [
                "User data, per-user questions",
                "User id",
                "All their data together, fair spread",
              ],
            },
            {
              cellsAr: [
                "طلبات متجر بأسئلة زمنية",
                "تاريخ مع تنويع",
                "حذر: اليوم الحالي نقطة ساخنة",
              ],
              cellsEn: [
                "Store orders, time questions",
                "Date with variation",
                "Careful: today becomes a hot spot",
              ],
            },
            {
              cellsAr: [
                "بلد واحد يهيمن على الحمل",
                "لا تجزئ بالبلد وحده",
                "نقطة ساخنة مضمونة",
              ],
              cellsEn: [
                "One country dominates load",
                "Do not shard by country alone",
                "Guaranteed hot spot",
              ],
            },
            {
              cellsAr: [
                "مشهور واحد يجذب كل الحمل",
                "تقسيم خاص للساخن",
                "معاملة استثنائية للاستثناء",
              ],
              cellsEn: [
                "One celebrity attracts all load",
                "Special split for the hot one",
                "Exceptional handling for the exception",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: التجزئة باب لا يُغلق بسهولة",
            en: "Warning: sharding is a door that does not close easily",
          },
          body: {
            ar: "بعد التجزئة كل سؤال عابر للقواعد وكل معاملة عابرة تصبح مشروعًا. استنفد الأبسط ووثّق أرقام الحاجة قبلها.",
            en: "After sharding, every cross-database question and transaction becomes a project. Exhaust simpler options and document the numbers forcing it first.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "مفتاح يصنع نقطة ساخنة", en: "A key creating a hot spot" },
        body: {
          ar: "قاعدة تنهار وبقية القواعد خاملة.",
          en: "One database collapses while others idle.",
        },
      },
      {
        kind: "warning",
        title: { ar: "تجزئة قبل الحاجة", en: "Sharding before need" },
        body: {
          ar: "تعقيد دائم لراحة مؤقتة متخيلة.",
          en: "Permanent complexity for imagined temporary comfort.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أسئلة عابرة بلا خطة",
          en: "Cross-shard questions without a plan",
        },
        body: {
          ar: "تقارير شاملة تصبح بطيئة ومؤلمة.",
          en: "Global reports become slow and painful.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "اختر مفتاحًا وبرر", en: "Choose a key and justify" },
        prompt: {
          ar: "تطبيق رسائل: مستخدمون يرسلون لبعضهم. اختر مفتاح تجزئة واذكر خطر نقطة ساخنة.",
          en: "Messaging app: users message each other. Choose a shard key and name a hot-spot risk.",
        },
        requirements: {
          ar: ["مفتاح", "خطر وعلاج"],
          en: ["A key", "Risk and cure"],
        },
        hint: { ar: "بيانات من معًا؟", en: "Whose data together?" },
        solution: {
          language: "text",
          code: "رقم المستخدم: محادثاته معًا وتوزيع عادل. الخطر: حساب مشهور، علاجه تقسيم خاص.",
          explanation: {
            ar: "المفتاح يتبع السؤال الشائع.",
            en: "The key follows the common question.",
          },
        },
      },
      {
        title: { ar: "حلقة صغيرة باليد", en: "A small ring by hand" },
        prompt: {
          ar: "أجهزة عند 10 و40 و80. أين تذهب بيانات 25 و90 و5؟ ثم أضف جهاز 60: ما الذي ينتقل؟",
          en: "Machines at 10, 40, 80. Where do data 25, 90, 5 go? Add machine 60: what moves?",
        },
        requirements: {
          ar: ["وجهات صحيحة", "نقل جزئي فقط"],
          en: ["Correct destinations", "Only partial movement"],
        },
        hint: {
          ar: "التالي على الحلقة مع اللف.",
          en: "Next on the ring, wrapping around.",
        },
        solution: {
          language: "text",
          code: "25->40، 90->10، 5->10. جهاز 60 يأخذ 41-60 فقط من 80.",
          explanation: {
            ar: "نقل صغير متناسب.",
            en: "Small proportional movement.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التجزئة آخر خطوة توسع لا أولها",
      "المفتاح الجيد يوزع بعدل ويوافق الأسئلة",
      "التجزئة المتسقة تنقل جزءًا صغيرًا عند التغيير",
      "ثمنها ربط ومعاملات عابرة أصعب",
    ],
    takeawaysEn: [
      "Sharding is the last scaling step, not the first",
      "A good key spreads fairly and matches questions",
      "Consistent hashing moves a small slice on change",
      "Its price is harder cross-shard joins and transactions",
    ],
    glossary: [
      {
        term: "Sharding",
        termAr: "التجزئة",
        definition: {
          ar: "تقسيم الصفوف على قواعد متعددة بمفتاح.",
          en: "Splitting rows across databases by a key.",
        },
      },
      {
        term: "Shard Key",
        termAr: "مفتاح التجزئة",
        definition: {
          ar: "القيمة التي تقرر قاعدة كل صف.",
          en: "The value deciding each row's database.",
        },
      },
      {
        term: "Hot Spot",
        termAr: "النقطة الساخنة",
        definition: {
          ar: "قاعدة تستقبل حملًا غير متناسب.",
          en: "A database receiving disproportionate load.",
        },
      },
      {
        term: "Consistent Hashing",
        termAr: "التجزئة المتسقة",
        definition: {
          ar: "حلقة توزيع تنقل جزءًا صغيرًا عند إضافة جهاز.",
          en: "Ring distribution moving a small slice when adding a machine.",
        },
      },
      {
        term: "Virtual Node",
        termAr: "العقدة الافتراضية",
        definition: {
          ar: "مواضع متعددة لجهاز واحد على الحلقة لعدل التوزيع.",
          en: "Multiple ring positions per machine for fair spread.",
        },
      },
    ],
    code: 'for user_id in range(1, 7):\n    shard = user_id % 2\n    print("مستخدم", user_id, "-> قاعدة", shard)',
    quiz: [
      {
        questionAr: "مشهور واحد يجذب كل التعليقات وقاعدة تنهار. الظاهرة؟",
        questionEn:
          "One celebrity attracts all comments and a database collapses. The phenomenon?",
        optionsAr: ["نقطة ساخنة", "ذاكرة مؤقتة", "اتساق قوي", "طابور"],
        optionsEn: ["Hot spot", "Cache", "Strong consistency", "Queue"],
        answer: 0,
        explanationAr: "حمل غير متناسب على جزء.",
        explanationEn: "Disproportionate load on one part.",
      },
      {
        questionAr: "فائدة التجزئة المتسقة عند إضافة جهاز؟",
        questionEn: "Consistent hashing's benefit when adding a machine?",
        optionsAr: [
          "ينتقل كل شيء",
          "ينتقل جزء صغير فقط من البيانات",
          "لا حاجة لبيانات",
          "تختفي النقاط الساخنة دائمًا",
        ],
        optionsEn: [
          "Everything moves",
          "Only a small slice of data moves",
          "No data needed",
          "Hot spots always vanish",
        ],
        answer: 1,
        explanationAr: "نقل متناسب صغير.",
        explanationEn: "Small proportional movement.",
      },
      {
        questionAr: "متى نجزئ؟",
        questionEn: "When do we shard?",
        optionsAr: [
          "عند أول مستخدم",
          "لأن المصطلح جميل",
          "بعد استنفاد الفهارس والذاكرة والنسخ وفرض الأرقام",
          "قبل كتابة الكود دائمًا",
        ],
        optionsEn: [
          "At the first user",
          "Because the term is pretty",
          "After exhausting indexes, cache, replicas, when numbers force it",
          "Always before code",
        ],
        answer: 2,
        explanationAr: "آخر خطوة لا أولها.",
        explanationEn: "Last step, not first.",
      },
      {
        questionAr: "ثمن التجزئة الأبرز؟",
        questionEn: "Sharding's main price?",
        optionsAr: [
          "ألوان أقل",
          "كود أطول سطرًا",
          "لا ثمن",
          "ربط ومعاملات عابرة للقواعد أصعب",
        ],
        optionsEn: [
          "Fewer colors",
          "One line longer code",
          "No price",
          "Harder cross-database joins and transactions",
        ],
        answer: 3,
        explanationAr: "العبور بين القواعد مؤلم.",
        explanationEn: "Crossing databases hurts.",
      },
    ],
  },
  {
    slug: "rate-limiting-retries-idempotency",
    titleAr:
      "تحديد المعدل وإعادة المحاولة والثبات: حماية النظام من الحماس الزائد",
    titleEn:
      "Rate limiting, retries, and idempotency: protecting the system from excess enthusiasm",
    summaryAr:
      "عميل معطّل يعيد الطلب ألف مرة، ومستخدم يضغط الدفع مرتين، ومهاجم يغرقك بطلبات: تحديد معدل يضع سقفًا عادلًا، وإعادة محاولة ذكية بانتظار وعشوائية، ومفاتيح ثبات تمنع التنفيذ المزدوج.",
    summaryEn:
      "A broken client retries a thousand times, a user taps pay twice, an attacker floods you: rate limiting sets a fair ceiling, smart retries wait with randomness, and idempotency keys prevent double execution.",
    duration: "85 دقيقة",
    source: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429",
    prerequisitesAr: [
      "الدرس السابق: التجزئة والتجزئة المتسقة: تقسيم البيانات على قواعد كثيرة.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Sharding and consistent hashing: splitting data across many databases.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "شرح تحديد المعدل وخوارزمية دلو الرموز",
      "التمييز بين حد لكل مستخدم وحد عام",
      "إعادة محاولة بانتظار متزايد وعشوائية",
      "استخدام مفتاح ثبات في الدفع والطلبات",
      "الرد برمز 429 ومعلومة إعادة المحاولة",
    ],
    objectivesEn: [
      "Explain rate limiting and the token bucket",
      "Distinguish per-user from global limits",
      "Retry with growing wait and randomness",
      "Use idempotency keys in payments and orders",
      "Reply with 429 and retry guidance",
    ],
    explanationAr: [
      "تحديد المعدل (Rate Limiting) سقف طلبات لكل مستخدم أو عنوان في زمن معين: 100 طلب في الدقيقة مثلًا. يحمي من الإغراق والخطأ البرمجي الذي يكرر بلا توقف، ويوزع العدالة فلا يستهلك عميل واحد قدرة الجميع. تجاوز الحد يرد برمز 429 طلبات كثيرة جدًا.",
      "دلو الرموز (Token Bucket) خوارزمية لطيفة: دلو يمتلئ برموز بمعدل ثابت، وكل طلب يأخذ رمزًا، فإذا فرغ رُفض الطلب. يسمح بدفعة قصيرة عند امتلاء الدلو ثم يفرض المعدل المتوسط، فيناسب بشرًا يضغطون بدفعات لا بانتظام آلي.",
      "إعادة المحاولة (Retry) عند فشل مؤقت واجبة لكن بذكاء: انتظار متزايد (ثانية، ثانيتان، أربع) يمنح الخدمة المريضة فرصة، وعشوائية (Jitter) تمنع ألف عميل من العودة في اللحظة نفسها كقطيع. إعادة فورية بلا حد تحوّل عطلًا صغيرًا إلى انهيار كامل.",
      "الثبات عند التكرار بمفتاح فريد يرسله العميل مع عملية حساسة كالدفع: الخادم يحفظ المفتاح ونتيجته، فإذا وصل الطلب نفسه مجددًا أعاد النتيجة المحفوظة دون تنفيذ جديد. هكذا ضغطتان على زر الدفع وشبكة متقطعة لا تعنيان خصمين.",
    ],
    explanationEn: [
      "Rate limiting is a request ceiling per user or address per time: 100 requests a minute, say. It protects against flooding and buggy clients looping endlessly, and enforces fairness so one client cannot consume everyone's capacity. Exceeding returns 429 Too Many Requests.",
      "The token bucket is a gentle algorithm: a bucket fills with tokens at a steady rate, each request takes one, and an empty bucket rejects. It allows a short burst when full, then enforces the average rate—fitting humans who tap in bursts, not machine regularity.",
      "Retries on temporary failure are necessary but must be smart: growing waits (one, two, four seconds) give a sick service room, and jitter prevents a thousand clients returning at the same instant like a herd. Instant unlimited retries turn a small fault into total collapse.",
      "Idempotency uses a unique key the client sends with a sensitive operation like payment: the server stores the key and its result; if the same request arrives again it returns the stored result without re-executing. Two taps on pay plus a flaky network do not mean two charges.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — دلو رموز صغير",
          en: "Start here: an easy example first—a tiny token bucket",
        },
        paragraphs: {
          ar: [
            "دلو فيه 3 رموز و5 طلبات: أول 3 تمر والباقي يُرفض. زد الرموز إلى 5 وتوقع النتيجة.",
          ],
          en: [
            "A bucket with 3 tokens and 5 requests: first 3 pass, rest rejected. Raise tokens to 5 and predict.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'tokens = 3\nfor i in range(1, 6):\n    if tokens > 0:\n        tokens -= 1\n        print("طلب", i, "مقبول")\n    else:\n        print("طلب", i, "مرفوض 429")',
          explanation: {
            ar: "(1) ثلاثة رموز في الدلو. (2) خمسة طلبات متتالية. (3) إن بقي رمز فالطلب مسموح. (4) نستهلك رمزًا؛ -= تعني انقص واحدًا. (5) نعلن القبول. (6-7) دلو فارغ فيُرفض الطلب برمز 429. في الحقيقة يمتلئ الدلو تدريجيًا مع الزمن فتعود الطلبات مقبولة.",
            en: "(1) Three tokens in the bucket. (2) Five requests in a row. (3) If a token remains, the request is allowed. (4) Consume a token; -= means subtract one. (5) Announce acceptance. (6–7) Empty bucket, request rejected with 429. In reality the bucket refills over time so requests become acceptable again.",
          },
          expectedOutput:
            "طلب 1 مقبول\nطلب 2 مقبول\nطلب 3 مقبول\nطلب 4 مرفوض 429\nطلب 5 مرفوض 429",
        },
      },
      {
        title: {
          ar: "حدود عادلة ورسائل مفيدة",
          en: "Fair limits and helpful messages",
        },
        paragraphs: {
          ar: [
            "الحد لكل مستخدم مسجل أدق من حد لكل عنوان شبكة، لأن مدرسة كاملة قد تشارك عنوانًا واحدًا فيُعاقب الجميع بذنب واحد. حدود مختلفة بحسب العملية: قراءة سخية، ودفع وتسجيل دخول صارمة لأنها أهداف إساءة. ورد 429 يحمل متى تعيد المحاولة حتى يتصرف العميل الجيد بأدب.",
            "قاطع الدائرة (Circuit Breaker) رفيق إعادة المحاولة: خدمة تفشل باستمرار نفتح القاطع فنرفض فورًا فترة بدل انتظار مهلات طويلة تتراكم، ثم نجرب بحذر. يحمي مواردك ويمنح الخدمة المريضة هدوءًا للتعافي.",
          ],
          en: [
            "Per-account limits are fairer than per-network-address, since a whole school may share one address and all get punished for one. Different limits per operation: generous reads, strict payment and login as abuse targets. A 429 reply carries when to retry so good clients behave politely.",
            "The circuit breaker is retry's companion: a constantly failing service opens the breaker so we refuse instantly for a while instead of stacking long timeouts, then probe cautiously. It protects your resources and gives the sick service quiet to recover.",
          ],
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار",
          en: "Decision guidance table",
        },
        paragraphs: {
          ar: [
            "استخدم هذا الجدول عندما تواجه الحالة في تصميمك أو مقابلة: حدد حالتك أولًا، ثم اختر، ثم برر بجملة لماذا. القرار بلا تبرير تخمين، والتبرير بسياق منتجك هو المهارة.",
          ],
          en: [
            "Use this table when you meet the situation in a design or interview: identify your case first, then choose, then justify in one sentence. A decision without justification is a guess; justification in your product's context is the skill.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي حد وأي رد؟",
            en: "Decision: which limit, which reply?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قراءة قائمة عامة",
                "حد سخي لكل مستخدم",
                "استخدام طبيعي واسع",
              ],
              cellsEn: [
                "Public list reading",
                "Generous per-user limit",
                "Wide normal use",
              ],
            },
            {
              cellsAr: [
                "محاولات تسجيل دخول",
                "حد صارم وانتظار متزايد",
                "هدف تخمين كلمات مرور",
              ],
              cellsEn: [
                "Login attempts",
                "Strict limit, growing waits",
                "Password-guessing target",
              ],
            },
            {
              cellsAr: [
                "دفع مكرر بالضغط مرتين",
                "مفتاح ثبات لا حد معدل",
                "المشكلة تكرار لا كثرة",
              ],
              cellsEn: [
                "Double-tap payment",
                "Idempotency key, not rate limit",
                "The problem is duplication, not volume",
              ],
            },
            {
              cellsAr: [
                "خدمة داخلية تفشل باستمرار",
                "قاطع دائرة مفتوح مؤقتًا",
                "رفض سريع يحمي الموارد",
              ],
              cellsEn: [
                "Internal service failing constantly",
                "Open circuit breaker temporarily",
                "Fast refusal protects resources",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: حد المعدل درع ضد التخمين والإغراق",
            en: "Security: rate limiting shields against guessing and flooding",
          },
          body: {
            ar: "تسجيل الدخول واستعادة كلمة المرور ورموز التحقق أهداف تخمين؛ حدود صارمة وتنبيه عند النمط الشاذ واجبة.",
            en: "Login, password recovery, and verification codes are guessing targets; strict limits and anomaly alerts are mandatory.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إعادة محاولة فورية بلا حد",
          en: "Instant unlimited retries",
        },
        body: {
          ar: "قطيع يعيد في لحظة واحدة فيسقط الخدمة المتعافية.",
          en: "A herd retries in one instant, felling the recovering service.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حد لكل عنوان يعاقب مدرسة كاملة",
          en: "Per-address limit punishing a whole school",
        },
        body: {
          ar: "عنوان مشترك واحد لآلاف المستخدمين الشرعيين.",
          en: "One shared address for thousands of legitimate users.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "دفع بلا مفتاح ثبات",
          en: "Payment without an idempotency key",
        },
        body: {
          ar: "ضغطتان أو شبكة متقطعة تعني خصمين وشكاوى.",
          en: "Two taps or flaky network mean two charges and complaints.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "صمم حدود تطبيق", en: "Design app limits" },
        prompt: {
          ar: "ضع حدودًا: قراءة، نشر، تسجيل دخول، مع تبرير لكل.",
          en: "Set limits: reading, posting, login, with justification each.",
        },
        requirements: {
          ar: ["ثلاثة حدود", "تبرير"],
          en: ["Three limits", "Justification"],
        },
        hint: { ar: "الإساءة أين أخطر؟", en: "Where is abuse most dangerous?" },
        solution: {
          language: "text",
          code: "قراءة 300/دقيقة، نشر 20/دقيقة، دخول 5 محاولات ثم انتظار متزايد.",
          explanation: {
            ar: "الصارم حيث الخطر.",
            en: "Strict where danger is.",
          },
        },
      },
      {
        title: { ar: "محاكاة دفع ثابت", en: "Idempotent payment simulation" },
        prompt: {
          ar: "اكتب دالة دفع بمفتاح: الاستدعاء الثاني بالمفتاح نفسه لا يخصم مجددًا.",
          en: "Write a payment function with a key: a second call with the same key does not charge again.",
        },
        requirements: {
          ar: ["حفظ مفاتيح", "نتيجة محفوظة"],
          en: ["Store keys", "Stored result"],
        },
        hint: {
          ar: "قاموس مفتاح إلى نتيجة.",
          en: "Dictionary of key to result.",
        },
        solution: {
          language: "python",
          code: 'seen = {}\ndef pay(key, amount):\n    if key in seen:\n        return seen[key]\n    seen[key] = f"خُصم {amount}"\n    return seen[key]\nprint(pay("k1", 50))\nprint(pay("k1", 50))',
          explanation: {
            ar: "نتيجة واحدة رغم استدعاءين.",
            en: "One result despite two calls.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حد المعدل سقف عادل ضد الإغراق والخطأ",
      "دلو الرموز يسمح بدفعة ويفرض متوسطًا",
      "إعادة بانتظار متزايد وعشوائية لا قطيع",
      "مفتاح الثبات يمنع التنفيذ المزدوج",
    ],
    takeawaysEn: [
      "Rate limiting is a fair ceiling against flood and bugs",
      "Token bucket allows bursts, enforces average",
      "Retry with growing waits and jitter, no herd",
      "Idempotency keys prevent double execution",
    ],
    glossary: [
      {
        term: "Rate Limiting",
        termAr: "تحديد المعدل",
        definition: {
          ar: "سقف طلبات لكل مستخدم في زمن معين.",
          en: "Request ceiling per user per time.",
        },
      },
      {
        term: "Token Bucket",
        termAr: "دلو الرموز",
        definition: {
          ar: "رموز تمتلئ بمعدل وكل طلب يستهلك رمزًا.",
          en: "Tokens refill at a rate; each request consumes one.",
        },
      },
      {
        term: "Jitter",
        termAr: "العشوائية",
        definition: {
          ar: "تذبذب عشوائي في الانتظار يمنع تزامن القطيع.",
          en: "Random wait variation preventing herd synchronization.",
        },
      },
      {
        term: "Circuit Breaker",
        termAr: "قاطع الدائرة",
        definition: {
          ar: "رفض فوري مؤقت لخدمة تفشل باستمرار.",
          en: "Temporary instant refusal of a constantly failing service.",
        },
      },
      {
        term: "429",
        termAr: "طلبات كثيرة جدًا",
        definition: {
          ar: "رمز حالة تجاوز حد المعدل.",
          en: "Status code for exceeding the rate limit.",
        },
      },
    ],
    code: 'tokens = 3\nfor i in range(1, 6):\n    if tokens > 0:\n        tokens -= 1\n        print("طلب", i, "مقبول")\n    else:\n        print("طلب", i, "مرفوض 429")',
    quiz: [
      {
        questionAr: "عميل معطّل يرسل ألف طلب في الثانية. الحماية؟",
        questionEn:
          "A broken client sends a thousand requests a second. Protection?",
        optionsAr: [
          "تحديد معدل يرد 429",
          "خادم أكبر دائمًا",
          "حذف العميل",
          "تجاهل",
        ],
        optionsEn: [
          "Rate limiting returning 429",
          "Always a bigger server",
          "Delete the client",
          "Ignore",
        ],
        answer: 0,
        explanationAr: "سقف عادل يحمي الجميع.",
        explanationEn: "A fair ceiling protects everyone.",
      },
      {
        questionAr: "لماذا عشوائية في انتظار إعادة المحاولة؟",
        questionEn: "Why jitter in retry waits?",
        optionsAr: [
          "تسريع الشبكة",
          "منع عودة الجميع في لحظة واحدة",
          "تشفير الطلب",
          "حذف الأخطاء",
        ],
        optionsEn: [
          "Speed the network",
          "Prevent everyone returning at one instant",
          "Encrypt requests",
          "Delete errors",
        ],
        answer: 1,
        explanationAr: "لا قطيع متزامن.",
        explanationEn: "No synchronized herd.",
      },
      {
        questionAr: "ضغط زبون الدفع مرتين فخُصم مرتين. الغائب؟",
        questionEn:
          "Customer tapped pay twice and was charged twice. What was missing?",
        optionsAr: [
          "حد معدل للقراءة",
          "ذاكرة مؤقتة",
          "مفتاح ثبات عند التكرار",
          "فهرس",
        ],
        optionsEn: ["Read rate limit", "Cache", "An idempotency key", "Index"],
        answer: 2,
        explanationAr: "التكرار يجب أن يكون آمنًا.",
        explanationEn: "Repetition must be safe.",
      },
      {
        questionAr: "دلو رموز فارغ وطلب جديد. الرد؟",
        questionEn: "Empty token bucket and a new request. Reply?",
        optionsAr: [
          "قبول دائمًا",
          "حذف الدلو",
          "إغلاق النظام",
          "رفض 429 حتى يمتلئ",
        ],
        optionsEn: [
          "Always accept",
          "Delete the bucket",
          "Close the system",
          "Reject 429 until refill",
        ],
        answer: 3,
        explanationAr: "الحد يفرض المعدل.",
        explanationEn: "The limit enforces the rate.",
      },
    ],
  },
  {
    slug: "monolith-microservices-api-gateway",
    titleAr: "المتراص والخدمات المصغرة وبوابة API: كيف نقسم النظام؟",
    titleEn:
      "Monolith, microservices, and API gateway: how do we split the system?",
    summaryAr:
      "نظام واحد متماسك أم خدمات صغيرة مستقلة؟ المتراص بداية ذكية لمعظم الفرق، والخدمات المصغرة قوة بثمن تعقيد شبكي وتشغيلي. وبوابة API بوابة واحدة للمصادقة والتوجيه وتحديد المعدل.",
    summaryEn:
      "One cohesive system or small independent services? A monolith is the smart start for most teams; microservices are power at the price of network and operational complexity. An API gateway is one door for authentication, routing, and rate limiting.",
    duration: "90 دقيقة",
    source: "https://github.com/donnemartin/system-design-primer#microservices",
    prerequisitesAr: [
      "الدرس السابق: تحديد المعدل وإعادة المحاولة والثبات: حماية النظام من الحماس الزائد.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Rate limiting, retries, and idempotency: protecting the system from excess enthusiasm.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "مقارنة المتراص والخدمات المصغرة بصدق",
      "معرفة متى يصبح التقسيم ضرورة لا موضة",
      "شرح بوابة API ومهامها",
      "فهم اكتشاف الخدمات والاتصال بينها",
      "تجنب المتراص الموزع: أسوأ العالمين",
    ],
    objectivesEn: [
      "Compare monolith and microservices honestly",
      "Know when splitting becomes necessity, not fashion",
      "Explain the API gateway and its jobs",
      "Understand service discovery and inter-service calls",
      "Avoid the distributed monolith: worst of both worlds",
    ],
    explanationAr: [
      "المتراص (Monolith) تطبيق واحد فيه كل الميزات: نشر واحد، قاعدة واحدة، استدعاءات داخلية فورية، وتصحيح أخطاء سهل. عيبه عند الكبر: فرق كثيرة تتصادم في كود واحد، وتوسيع جزء ساخن يعني توسيع الكل، وعطل قد يسقط الجميع. لمعظم البدايات هو الاختيار الصحيح.",
      "الخدمات المصغرة (Microservices) تطبيقات صغيرة مستقلة حول قدرات عمل: طلبات، دفع، إشعارات، لكل خدمة بياناتها ونشرها وفريقها. تتوسع كل خدمة بحسب حملها ويعزل عطلها، بثمن شبكة بين كل استدعاء، وبيانات موزعة بلا معاملات سهلة، وتشغيل ومراقبة أعقد بكثير.",
      "بوابة API (API Gateway) مدخل واحد أمام الخدمات: تتحقق من الهوية، توجه كل طلب لخدمته، تحدد المعدل، وتجمع ردودًا أحيانًا. العميل يعرف عنوانًا واحدًا، والخدمات خلفها تتغير وتتوسع بحرية. هي أيضًا نقطة يجب تكرارها حتى لا تصبح فشلًا وحيدًا.",
      "اكتشاف الخدمات (Service Discovery) دفتر عناوين داخلي: خدمة الطلبات تسأل أين خدمة الدفع الآن، لأن الخوادم تولد وتموت مع التوسع التلقائي. والاتصال بين الخدمات إما طلبات مباشرة متزامنة أو أحداث عبر طابور، وكل استدعاء شبكي يحتاج مهلة وإعادة آمنة وقاطع دائرة.",
    ],
    explanationEn: [
      "A monolith is one application with all features: one deployment, one database, instant internal calls, easy debugging. Its flaw at scale: many teams collide in one codebase, scaling a hot part means scaling everything, and a fault may fell all. For most starts it is the right choice.",
      "Microservices are small independent applications around business capabilities: orders, payments, notifications, each with its data, deployment, and team. Each scales by its load and isolates its failures, at the price of network between every call, distributed data without easy transactions, and far more complex operations and monitoring.",
      "An API gateway is one entrance before the services: it verifies identity, routes each request to its service, rate-limits, and sometimes aggregates replies. The client knows one address while services behind change and scale freely. It too must be replicated lest it become a single failure point.",
      "Service discovery is an internal address book: the orders service asks where payments lives now, because servers are born and die with autoscaling. Inter-service communication is either direct synchronous calls or events via queue, and every network call needs a timeout, safe retries, and a circuit breaker.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — بوابة توجه الطلبات",
          en: "Start here: an easy example first—a gateway routing requests",
        },
        paragraphs: {
          ar: [
            "بوابة صغيرة توجه كل مسار لخدمته. أضف مسار إشعارات وتوقع التوجيه.",
          ],
          en: [
            "A tiny gateway routes each path to its service. Add a notifications path and predict routing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'routes = {"/orders": "خدمة الطلبات", "/pay": "خدمة الدفع"}\ndef gateway(path):\n    return routes.get(path, "404: لا خدمة لهذا المسار")\nprint(gateway("/orders"))\nprint(gateway("/pay"))\nprint(gateway("/unknown"))',
          explanation: {
            ar: "(1) قاموس يربط المسار بخدمته وهو جدول توجيه البوابة. (2) دالة البوابة تستقبل المسار. (3) get تبحث وترد قيمة افتراضية 404 عند الغياب. (4-6) ثلاثة طلبات: اثنان لخدمتين وواحد مجهول. في الحقيقة تتحقق البوابة من الهوية والحد قبل التوجيه.",
            en: "(1) A dictionary maps path to service—the gateway's routing table. (2) The gateway function takes the path. (3) get looks up, defaulting to 404 when absent. (4–6) Three requests: two to services, one unknown. In reality the gateway checks identity and limits before routing.",
          },
          expectedOutput: "خدمة الطلبات\nخدمة الدفع\n404: لا خدمة لهذا المسار",
        },
      },
      {
        title: {
          ar: "متى نقسم وكيف لا نصنع متراصًا موزعًا",
          en: "When to split and how not to build a distributed monolith",
        },
        paragraphs: {
          ar: [
            "قسّم عند ألم حقيقي: فريق ينتظر نشر فريق آخر دائمًا، أو جزء يحتاج توسعًا مختلفًا جذريًا، أو عطل متكرر في ميزة يسقط الكل. ابدأ متراصًا منظمًا بحدود داخلية واضحة (وحدات منفصلة) فيصبح فصل خدمة لاحقًا جراحة نظيفة لا تمزيقًا.",
            "المتراص الموزع أسوأ العالمين: خدمات كثيرة لكنها تنشر معًا وتتقاسم قاعدة واحدة وتستدعي بعضها بسلسلة متزامنة طويلة، فدفعت ثمن الشبكة ولم تنل الاستقلال. الاستقلال الحقيقي: بيانات خاصة ونشر مستقل وتواصل بأحداث حيث أمكن.",
          ],
          en: [
            "Split at real pain: a team always waiting on another's deployment, a part needing radically different scaling, or a recurring feature fault felling everything. Start with an organized monolith with clear internal boundaries (separate modules) so extracting a service later is clean surgery, not tearing.",
            "The distributed monolith is the worst of both: many services that deploy together, share one database, and call each other in long synchronous chains—you paid the network price without gaining independence. Real independence: private data, independent deployment, event communication where possible.",
          ],
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار",
          en: "Decision guidance table",
        },
        paragraphs: {
          ar: [
            "استخدم هذا الجدول عندما تواجه الحالة في تصميمك أو مقابلة: حدد حالتك أولًا، ثم اختر، ثم برر بجملة لماذا. القرار بلا تبرير تخمين، والتبرير بسياق منتجك هو المهارة.",
          ],
          en: [
            "Use this table when you meet the situation in a design or interview: identify your case first, then choose, then justify in one sentence. A decision without justification is a guess; justification in your product's context is the skill.",
          ],
        },
        table: {
          title: {
            ar: "قرار: متراص أم خدمات مصغرة؟",
            en: "Decision: monolith or microservices?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "فريق صغير ومنتج جديد",
                "متراص منظم",
                "سرعة وبساطة أولًا",
              ],
              cellsEn: [
                "Small team, new product",
                "Organized monolith",
                "Speed and simplicity first",
              ],
            },
            {
              cellsAr: [
                "فرق كثيرة تتصادم في النشر",
                "خدمات حول قدرات العمل",
                "استقلال فرق ونشر",
              ],
              cellsEn: [
                "Many teams colliding on deployment",
                "Services around business capabilities",
                "Team and deployment independence",
              ],
            },
            {
              cellsAr: [
                "جزء ساخن يحتاج توسعًا خاصًا",
                "افصل الجزء الساخن فقط",
                "جراحة محدودة لا ثورة",
              ],
              cellsEn: [
                "Hot part needs special scaling",
                "Extract only the hot part",
                "Limited surgery, not revolution",
              ],
            },
            {
              cellsAr: [
                "لا خبرة تشغيل ومراقبة",
                "متراص حتى تنضج القدرة",
                "الخدمات بلا تشغيل فوضى",
              ],
              cellsEn: [
                "No operations/monitoring maturity",
                "Monolith until capability matures",
                "Services without operations are chaos",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كل استدعاء شبكي قد يفشل أو يبطؤ",
            en: "Warning: every network call can fail or slow",
          },
          body: {
            ar: "استدعاء داخلي فوري يصبح عبر الشبكة مهلة وإعادة وتعقيدًا. صمم كل اتصال بين الخدمات بمهلة وقاطع وخطة بديلة.",
            en: "An instant internal call becomes, over the network, timeouts, retries, and complexity. Design every inter-service call with a timeout, breaker, and fallback.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "تقسيم لأنه رائج", en: "Splitting because it is trendy" },
        body: {
          ar: "تعقيد تشغيلي قبل أي ألم يستحق.",
          en: "Operational complexity before any pain justifying it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قاعدة مشتركة بين خدمات",
          en: "Shared database between services",
        },
        body: {
          ar: "استقلال وهمي وتصادم مخططات.",
          en: "Fake independence and schema collisions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "سلسلة استدعاءات متزامنة طويلة",
          en: "Long synchronous call chains",
        },
        body: {
          ar: "بطء متراكم وعطل واحد يسقط السلسلة.",
          en: "Accumulated slowness; one fault fells the chain.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ارسم حدود خدمات متجر",
          en: "Draw store service boundaries",
        },
        prompt: {
          ar: "قسّم متجرًا لخدمات حول قدرات عمل واذكر بيانات كل خدمة وحدثًا بينها.",
          en: "Split a store into services around business capabilities; name each service's data and one event between them.",
        },
        requirements: {
          ar: ["خدمات بقدرات", "بيانات خاصة", "حدث واحد"],
          en: ["Capability services", "Private data", "One event"],
        },
        hint: {
          ar: "قدرة عمل لا طبقة تقنية.",
          en: "Business capability, not technical layer.",
        },
        solution: {
          language: "text",
          code: "طلبات، دفع، مخزون، إشعارات. حدث: اكتمل طلب -> إشعار وخصم مخزون.",
          explanation: {
            ar: "حدود حول العمل.",
            en: "Boundaries around the business.",
          },
        },
      },
      {
        title: { ar: "قرار لفريق صغير", en: "Decision for a small team" },
        prompt: {
          ar: "فريق 3 مطورين ومنتج جديد: متراص أم خدمات؟ برر بثلاثة أسباب ومتى تعيد النظر.",
          en: "Team of 3, new product: monolith or services? Justify with three reasons and when to revisit.",
        },
        requirements: {
          ar: ["قرار واضح", "شرط إعادة نظر"],
          en: ["Clear decision", "Revisit condition"],
        },
        hint: {
          ar: "الألم الحقيقي معيار التقسيم.",
          en: "Real pain is the split criterion.",
        },
        solution: {
          language: "text",
          code: "متراص منظم: سرعة وبساطة وتصحيح سهل. إعادة نظر عند تصادم نشر أو توسع خاص.",
          explanation: {
            ar: "ابدأ بسيطًا بحدود نظيفة.",
            en: "Start simple with clean boundaries.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المتراص بداية صحيحة لمعظم الفرق",
      "الخدمات المصغرة استقلال بثمن تشغيلي",
      "بوابة API مدخل واحد بهوية وتوجيه وحد",
      "تجنب المتراص الموزع أسوأ العالمين",
    ],
    takeawaysEn: [
      "A monolith is the right start for most teams",
      "Microservices are independence at an operational price",
      "The API gateway is one door: identity, routing, limits",
      "Avoid the distributed monolith, worst of both",
    ],
    glossary: [
      {
        term: "Monolith",
        termAr: "المتراص",
        definition: {
          ar: "تطبيق واحد فيه كل الميزات ونشر واحد.",
          en: "One application with all features, one deployment.",
        },
      },
      {
        term: "Microservices",
        termAr: "الخدمات المصغرة",
        definition: {
          ar: "تطبيقات صغيرة مستقلة حول قدرات عمل.",
          en: "Small independent applications around business capabilities.",
        },
      },
      {
        term: "API Gateway",
        termAr: "بوابة API",
        definition: {
          ar: "مدخل واحد للمصادقة والتوجيه وتحديد المعدل.",
          en: "One entrance for authentication, routing, rate limiting.",
        },
      },
      {
        term: "Service Discovery",
        termAr: "اكتشاف الخدمات",
        definition: {
          ar: "دفتر عناوين داخلي لمواضع الخدمات الحالية.",
          en: "Internal address book for current service locations.",
        },
      },
      {
        term: "Distributed Monolith",
        termAr: "المتراص الموزع",
        definition: {
          ar: "خدمات كثيرة بلا استقلال حقيقي.",
          en: "Many services without real independence.",
        },
      },
    ],
    code: 'routes = {"/orders": "خدمة الطلبات", "/pay": "خدمة الدفع"}\ndef gateway(path):\n    return routes.get(path, "404: لا خدمة لهذا المسار")\nprint(gateway("/orders"))\nprint(gateway("/pay"))\nprint(gateway("/unknown"))',
    quiz: [
      {
        questionAr: "فريق صغير ومنتج جديد. البداية الأذكى غالبًا؟",
        questionEn: "Small team, new product. Smartest start usually?",
        optionsAr: [
          "متراص منظم بحدود واضحة",
          "30 خدمة مصغرة",
          "بلا قاعدة بيانات",
          "خدمة لكل جدول",
        ],
        optionsEn: [
          "Organized monolith with clear boundaries",
          "30 microservices",
          "No database",
          "A service per table",
        ],
        answer: 0,
        explanationAr: "بساطة أولًا.",
        explanationEn: "Simplicity first.",
      },
      {
        questionAr: "خدمات تتقاسم قاعدة وتنشر معًا. هذا؟",
        questionEn: "Services sharing a database and deploying together is?",
        optionsAr: ["استقلال كامل", "متراص موزع", "بوابة API", "تخزين مؤقت"],
        optionsEn: [
          "Full independence",
          "A distributed monolith",
          "API gateway",
          "Cache",
        ],
        answer: 1,
        explanationAr: "ثمن بلا فائدة.",
        explanationEn: "Price without benefit.",
      },
      {
        questionAr: "مهمة بوابة API؟",
        questionEn: "The API gateway's job?",
        optionsAr: [
          "حفظ كل البيانات",
          "كتابة الكود",
          "هوية وتوجيه وحد معدل بمدخل واحد",
          "تصميم الشعار",
        ],
        optionsEn: [
          "Store all data",
          "Write code",
          "Identity, routing, limits at one entrance",
          "Design the logo",
        ],
        answer: 2,
        explanationAr: "بوابة واحدة منظمة.",
        explanationEn: "One organized door.",
      },
      {
        questionAr: "متى يصبح التقسيم ضرورة؟",
        questionEn: "When does splitting become necessity?",
        optionsAr: [
          "عند أول سطر كود",
          "لأن شركة كبرى تفعل",
          "كل سنة",
          "ألم حقيقي: تصادم نشر أو توسع خاص أو عطل متكرر",
        ],
        optionsEn: [
          "At the first code line",
          "Because a big company does",
          "Every year",
          "Real pain: deployment collisions, special scaling, recurring faults",
        ],
        answer: 3,
        explanationAr: "الألم معيار لا الموضة.",
        explanationEn: "Pain is the criterion, not fashion.",
      },
    ],
  },
];
