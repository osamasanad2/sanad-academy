import type { CourseLesson } from "@/data/course-types";

export const mongodbUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "replication-replica-sets",
    titleAr:
      "النسخ المتماثل (Replication): مجموعات النسخ والانتخاب وسجل العمليات (Oplog)",
    titleEn: "Replication: replica sets, elections, and the oplog",
    summaryAr:
      "توفر عالٍ بلا نقطة فشل واحدة: مجموعة نسخ بأساسي وثانويات، وسجل عمليات ينقل كل كتابة، وانتخاب تلقائي عند سقوط الأساسي، وتفضيلات قراءة وتأخر نسخ، ومخاوف كتابة أغلبية تحمي من التراجع، وتصميم مجموعة إنتاجية بثلاثة أعضاء على الأقل عبر مناطق توفر.",
    summaryEn:
      "High availability with no single point of failure: a replica set with a primary and secondaries, an oplog carrying every write, automatic election when the primary falls, read preferences and replication lag, majority write concerns protecting against rollback, and designing a production set of at least three members across availability zones.",
    duration: "60 دقيقة",
    source: "https://www.mongodb.com/docs/manual/replication/",
    prerequisitesAr: [
      "الدروس السابقة: معاملات ومخاوف كتابة وقراءة وتكامل تطبيقي.",
      "تعرف أساسيات توفر ونسخ احتياطي من كورسات سابقة.",
    ],
    prerequisitesEn: [
      "Previous lessons: transactions, write and read concerns, app integration.",
      "You know availability and backup basics from earlier courses.",
    ],
    objectivesAr: [
      "شرح أدوار الأساسي والثانوي والحكم في مجموعة نسخ.",
      "تتبع كتابة عبر سجل العمليات وتأخر النسخ.",
      "وصف الانتخاب ومتى يحدث وكم يستغرق تقريبًا.",
      "اختيار تفضيل قراءة لسيناريوهات حداثة وحمل.",
      "تصميم مجموعة إنتاجية وحماية كتابات مالية من التراجع.",
    ],
    objectivesEn: [
      "Explain primary, secondary, and arbiter roles in a replica set.",
      "Trace a write through the oplog and replication lag.",
      "Describe elections, when they happen, and roughly how long they take.",
      "Choose read preference for freshness and load scenarios.",
      "Design a production set and protect financial writes from rollback.",
    ],
    explanationAr: [
      "مجموعة النسخ (Replica Set) أعضاء يحملون البيانات نفسها: أساسي (Primary) واحد يستقبل كل الكتابات، وثانويات (Secondaries) تنسخ منه وتخدم قراءات عند السماح. سقوط الأساسي يطلق انتخابًا (Election) يرقي ثانويًا محدثًا خلال ثوانٍ عادة، فيستمر التطبيق بلا تدخل بشري. ثلاثة أعضاء على الأقل إنتاجيًا حتى تبقى أغلبية بعد سقوط واحد.",
      "سجل العمليات (Oplog) مجموعة خاصة مرتبة بكل كتابة على الأساسي؛ الثانويات تقرأه وتطبقه باستمرار فتلحق بالأساسي. تأخر النسخ (Replication Lag) فرق زمن تطبيق الثانوي عن الأساسي: قراءة من ثانوي متأخر تعيد بيانات قديمة. نافذة السجل المحدودة تعني ثانويًا متوقفًا طويلًا قد يحتاج مزامنة أولية كاملة من جديد.",
      "تفضيل القراءة (Read Preference): primary للحداثة الكاملة، وprimaryPreferred توفرًا، وsecondary لتوزيع حمل تقارير تقبل قدمًا، وnearest لأقل زمن شبكة. قراءة كتاباتك من ثانوي بلا جلسة سببية قد لا ترى كتابتك الحديثة — قدم مقبول لكتالوج، ومرفوض لرصيد بعد دفع.",
      "التراجع (Rollback): كتابة أكدها أساسي سقط قبل نسخها للأغلبية قد تُراجع عند انتخاب أساسي لم يرها. مخاوف كتابة majority تمنع تأكيد كتابة قبل وصولها للأغلبية فلا تتراجع. لهذا المال majority دائمًا. والحكم (Arbiter) عضو يصوت بلا بيانات: حل أخير لعدد زوجي، لا بديل عن عضو بيانات حقيقي إنتاجيًا.",
    ],
    explanationEn: [
      "A replica set is members holding the same data: one primary receiving all writes, secondaries replicating from it and serving reads when allowed. Primary failure triggers an election promoting an up-to-date secondary usually within seconds, so the app continues without human intervention. At least three members in production, so a majority survives one failure.",
      "The oplog is a special ordered collection of every primary write; secondaries read and apply it continuously, trailing the primary. Replication lag is a secondary's apply delay behind the primary: reading a lagging secondary returns stale data. The oplog's bounded window means a long-stopped secondary may need full initial sync again.",
      "Read preference: primary for full freshness, primaryPreferred for availability, secondary to spread report load accepting staleness, nearest for lowest network latency. Reading your writes from a secondary without a causal session may miss your recent write—acceptable staleness for a catalog, unacceptable for a post-payment balance.",
      "Rollback: a write acknowledged by a primary that fell before replicating to a majority may roll back when a primary that never saw it is elected. Majority write concern prevents acknowledging before majority replication, so it cannot roll back. Hence money is always majority. An arbiter votes without data: a last resort for even counts, not a substitute for a real data member in production.",
    ],
    sections: [
      {
        title: {
          ar: "حالة المجموعة وتأخر النسخ",
          en: "Set status and replication lag",
        },
        paragraphs: {
          ar: [
            "rs.status يعرض دور كل عضو وصحته وآخر عملية مطبقة، وrs.printSecondaryReplicationInfo يلخص التأخر. راقب التأخر كمؤشر صحة أول: ثانوي يتأخر باستمرار يعني حملًا أو شبكة أو قرصًا بطيئًا قبل أن يصبح مشكلة توفر.",
            "في Atlas ترى الحالة والتأخر في واجهة المراقبة وتنبيهات جاهزة؛ افهم الأرقام قبل الاعتماد على ألوانها.",
          ],
          en: [
            "rs.status shows each member's role, health, and last applied operation; rs.printSecondaryReplicationInfo summarizes lag. Monitor lag as a first health signal: a persistently lagging secondary means load, network, or slow disk before it becomes an availability problem.",
            "In Atlas you see status and lag in the monitoring UI with ready alerts; understand the numbers before trusting their colors.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'rs.status().members.forEach(m =>\n  print(m.name, m.stateStr, "health:", m.health));\nrs.printSecondaryReplicationInfo();\n// Watch: lag seconds per secondary, primary uptime, election count',
          explanation: {
            ar: "أدوار الأعضاء وصحتهم وتأخر كل ثانوي.",
            en: "Member roles, health, and each secondary's lag.",
          },
          expectedOutput: "PRIMARY/SECONDARY states with lag report",
        },
        table: {
          title: { ar: "قرار: تفضيل قراءة؟", en: "Decision: read preference?" },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "رصيد بعد دفع مباشرة",
                "primary أو جلسة سببية",
                "حداثة إلزامية",
              ],
              cellsEn: [
                "Balance right after payment",
                "primary or causal session",
                "Freshness mandatory",
              ],
            },
            {
              cellsAr: [
                "تقرير إيراد يومي ثقيل",
                "secondary",
                "حمل بعيد عن الأساسي وقدم مقبول",
              ],
              cellsEn: [
                "Heavy daily revenue report",
                "secondary",
                "Load off primary, staleness acceptable",
              ],
            },
            {
              cellsAr: [
                "كتالوج عام عالمي",
                "nearest",
                "أقل زمن شبكة وقدم ثوانٍ",
              ],
              cellsEn: [
                "Global public catalog",
                "nearest",
                "Lowest latency, seconds stale",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تنبيه تأخر قبل تنبيه سقوط",
            en: "Tip: alert on lag before failure",
          },
          body: {
            ar: "تأخر نسخ متنامٍ إنذار مبكر لحمل أو قرص. تنبيه عند دقائق تأخر يمنح وقت إصلاح قبل انتخاب مؤلم.",
            en: "Growing replication lag is early warning of load or disk trouble. Alerting at minutes of lag buys repair time before a painful election.",
          },
        },
      },
      {
        title: {
          ar: "انتخاب عند سقوط الأساسي",
          en: "Election when the primary falls",
        },
        paragraphs: {
          ar: [
            "أساسي يتوقف: الثانويات تفقد نبضه، والأحدث بياناتًا يطلب انتخابًا، وأغلبية تصوت فيصبح أساسيًا جديدًا خلال ثوانٍ عادة. التطبيق بمشغّل حديث يعيد المحاولة ويلحق بالأساسي الجديد بلا إعادة إقلاع.",
            "أثناء الانتخاب الكتابات تنتظر أو تفشل عابرًا؛ عمليات قابلة لإعادة المحاولة في المشغّل تمتص اللحظة. اختبر السقوط مخططًا في بيئة تجريبية قبل أن يختبره الإنتاج عنك.",
          ],
          en: [
            "A primary stops: secondaries lose its heartbeat, the most up-to-date requests election, a majority votes, and it becomes the new primary usually within seconds. An app with a modern driver retries and follows the new primary without restart.",
            "During election writes wait or fail transiently; driver retryable operations absorb the moment. Test planned failure in staging before production tests it for you.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// Planned step-down test (staging only):\nrs.stepDown(60); // primary steps down, election follows\n// Observe: new PRIMARY in rs.status(), app writes resume,\n// majority-acknowledged writes all present, w:1 writes may roll back.",
          explanation: {
            ar: "تنحٍّ مخطط لاختبار انتخاب واستمرار التطبيق.",
            en: "Planned step-down to test election and app continuity.",
          },
          expectedOutput: "new primary elected; writes resume",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عضوان بلا أغلبية",
            en: "Warning: two members, no majority",
          },
          body: {
            ar: "مجموعة بعضوين تسقط أحدهما فلا أغلبية ولا أساسي جديد. ثلاثة أعضاء حد أدنى إنتاجي لا رفاهية.",
            en: "A two-member set losing one has no majority and no new primary. Three members is a production minimum, not luxury.",
          },
        },
      },
      {
        title: {
          ar: "قراءات تقارير من الثانوي",
          en: "Report reads from secondaries",
        },
        paragraphs: {
          ar: [
            "تقارير تحليلية ثقيلة من ثانوي بتفضيل secondary تحمي الأساسي لكتابة العملاء، مقابل قدم ثوانٍ مقبول لتقرير. وسم أعضاء مخصصة للتقارير بوسوم (Tags) يوجه الحمل لعضو بعينه لا لكل الثانويات.",
            "قراءة رصيد أو حالة طلب حديث تبقى primary أو جلسة سببية. وزّع القراءات بثمن قدمها لا بالتساوي الأعمى.",
          ],
          en: [
            "Heavy analytical reports from a secondary with secondary read preference protect the primary for customer writes, accepting seconds of staleness for a report. Tagging dedicated report members directs load to a specific member, not all secondaries.",
            "Balance or fresh order-status reads stay primary or causal-session. Distribute reads by staleness cost, not blind equality.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            '// Report connection: read from secondaries, accept slight staleness\nconst reportDb = client.db("sanad_store", {\n  readPreference: "secondaryPreferred" });\nconst revenue = await reportDb.collection("orders")\n  .aggregate([{ $match: { status: "paid" } },\n              { $group: { _id: null, total: { $sum: "$total" } } }]).toArray();',
          explanation: {
            ar: "تجميع تقارير على ثانوي بعيدًا عن أساسي الكتابة.",
            en: "Report aggregation on a secondary, away from the write primary.",
          },
          expectedOutput: "revenue total with seconds-level staleness",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ثانوي مثقل يؤخر النسخ",
            en: "Note: an overloaded secondary lags replication",
          },
          body: {
            ar: "تقارير عملاقة على ثانوي قد تؤخر تطبيق سجل العمليات فيزيد قدمه. عضو تقارير مخصص أو حدود زمن استعلام تحمي النسخ.",
            en: "Giant reports on a secondary can delay oplog application, growing its staleness. A dedicated report member or query time limits protect replication.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عضوان إنتاجيًا",
          en: "Mistake: two members in production",
        },
        body: {
          ar: "سقوط واحد يقتل الأغلبية والتوفر. ثلاثة على الأقل عبر مناطق توفر.",
          en: "One failure kills majority and availability. At least three across availability zones.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مال بمخاوف w:1",
          en: "Mistake: money with w:1 concern",
        },
        body: {
          ar: "كتابة مؤكدة قد تتراجع بعد انتخاب. المال majority دائمًا.",
          en: "Acknowledged writes may roll back after election. Money is always majority.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة حديثة من ثانوي متأخر",
          en: "Mistake: fresh reads from a lagging secondary",
        },
        body: {
          ar: "مستخدم لا يرى كتابته فيظنها ضاعت. جلسة سببية أو primary للحديث.",
          en: "Users miss their own write and think it lost. Causal session or primary for fresh reads.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصميم مجموعة متجر",
          en: "Exercise: design the store replica set",
        },
        prompt: {
          ar: "صمم مجموعة نسخ لمتجر إنتاجي: عدد أعضاء وتوزيع مناطق ومخاوف كتابة دفع وقراءة تقارير وتقارير، مع تبرير كل قرار.",
          en: "Design a replica set for a production store: member count, zone distribution, payment write concern, and report read preference, justifying each decision.",
        },
        requirements: {
          ar: ["أغلبية تنجو من سقوط عضو ومنطقة.", "قرار قدم مقبول لكل قراءة."],
          en: [
            "Majority surviving one member and one zone failure.",
            "Accepted-staleness decision per read type.",
          ],
        },
        hint: {
          ar: "ثلاثة أعضاء على الأقل موزعة، ومال majority، وتقارير secondary.",
          en: "At least three distributed members, money majority, reports secondary.",
        },
        solution: {
          language: "javascript",
          code: '// 3 data members across 3 availability zones (majority survives 1 loss)\n// Payments/orders writes: w:"majority", j:true (no rollback)\n// Catalog reads: nearest (seconds stale OK)\n// Reports: secondaryPreferred on tagged report member\n// Balance/fresh order reads: primary or causal session\n// Alerts: replication lag > 60s, election events, member health',
          explanation: {
            ar: "توفر ومتانة وقراءات موزعة بثمن قدم واعٍ.",
            en: "Availability, durability, and reads distributed by staleness cost.",
          },
        },
      },
      {
        title: { ar: "تمرين: تشخيص تأخر", en: "Exercise: diagnose lag" },
        prompt: {
          ar: "ثانوي تأخره ينمو من ثوانٍ لساعات وقت ذروة تقارير. شخّص أسبابًا محتملة وخطوات فحص وإصلاح مرتبة.",
          en: "A secondary's lag grows from seconds to hours during report peaks. Diagnose likely causes and ordered check-and-fix steps.",
        },
        requirements: {
          ar: ["ثلاثة أسباب محتملة على الأقل.", "فحص يميز بينها قبل الإصلاح."],
          en: [
            "At least three likely causes.",
            "A check distinguishing them before fixing.",
          ],
        },
        hint: {
          ar: "حمل تقارير وقرص وشبكة وحجم كتابة أساسي.",
          en: "Report load, disk, network, primary write volume.",
        },
        solution: {
          language: "javascript",
          code: "// Likely: heavy report aggregation starving oplog apply,\n// slow disk on secondary, network saturation, write burst.\n// Check: rs.printSecondaryReplicationInfo + member CPU/disk/IO,\n// slow query log on secondary, primary write rate.\n// Fix: dedicated tagged report member, query maxTimeMS,\n// faster disk, or scale members; alert lag at 60s.",
          explanation: {
            ar: "تشخيص بالأدلة قبل تغيير البنية.",
            en: "Evidence-based diagnosis before changing architecture.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مجموعة نسخ: أساسي يكتب وثانويات تنسخ بسجل عمليات.",
      "انتخاب تلقائي يرقي ثانويًا خلال ثوانٍ عند السقوط.",
      "ثلاثة أعضاء حد إنتاجي أدنى لأغلبية تنجو.",
      "majority تمنع تراجع كتابات مؤكدة؛ المال بها دائمًا.",
      "وزّع القراءات بثمن قدمها وراقب تأخر النسخ.",
    ],
    takeawaysEn: [
      "Replica set: primary writes, secondaries replicate via oplog.",
      "Automatic election promotes a secondary within seconds of failure.",
      "Three members is the production minimum for surviving majority.",
      "Majority prevents acknowledged-write rollback; money always uses it.",
      "Distribute reads by staleness cost and monitor replication lag.",
    ],
    glossary: [
      {
        term: "Replica set",
        definition: {
          ar: "مجموعة نسخ: أعضاء ببيانات واحدة وأدوار أساسي وثانوي.",
          en: "Members with identical data in primary and secondary roles.",
        },
      },
      {
        term: "Oplog",
        definition: {
          ar: "سجل العمليات: ترتيب كتابات الأساسي الذي تنسخه الثانويات.",
          en: "Ordered primary writes that secondaries replicate.",
        },
      },
      {
        term: "Election",
        definition: {
          ar: "انتخاب: تصويت أغلبية لترقية ثانوي لأساسي جديد.",
          en: "Majority vote promoting a secondary to new primary.",
        },
      },
      {
        term: "Replication lag",
        definition: {
          ar: "تأخر النسخ: فرق تطبيق الثانوي عن الأساسي زمنيًا.",
          en: "A secondary's apply delay behind the primary.",
        },
      },
      {
        term: "Rollback",
        definition: {
          ar: "تراجع: إلغاء كتابة مؤكدة لم تصل للأغلبية بعد انتخاب.",
          en: "Undoing an acknowledged write that never reached majority.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// Sanad Academy — MongoDB demo: replica set health\nrs.status().members.forEach(m => print(m.name, m.stateStr));\nrs.printSecondaryReplicationInfo();",
    quiz: [
      {
        questionAr: "مجموعة نسخ بعضوين سقط أساسيها ولم يُنتخب جديد. السبب؟",
        questionEn:
          "A two-member replica set lost its primary and elected none. Why?",
        optionsAr: [
          "لا أغلبية بعد السقوط فلا انتخاب صالح",
          "البيانات كبيرة",
          "الفهرس ناقص",
          "الشبكة سريعة",
        ],
        optionsEn: [
          "No majority after failure, so no valid election",
          "Data too large",
          "Missing index",
          "Network too fast",
        ],
        answer: 0,
        explanationAr: "الانتخاب يحتاج أغلبية أعضاء؛ ثلاثة حد أدنى إنتاجي.",
        explanationEn:
          "Elections need member majority; three is the production minimum.",
      },
      {
        questionAr:
          "دفعة أكدت بـw:1 ثم اختفت بعد انتخاب أساسي جديد. الظاهرة والمنع؟",
        questionEn:
          "A payment acknowledged with w:1 vanished after a new primary election. Phenomenon and prevention?",
        optionsAr: [
          "حذف مجدول؛ لا منع",
          "تراجع كتابة لم تصل للأغلبية؛ مخاوف majority للمال",
          "فهرس فريد؛ حذفه",
          "تأخر قراءة؛ انتظار",
        ],
        optionsEn: [
          "Scheduled deletion; no prevention",
          "Rollback of a write that never reached majority; majority concern for money",
          "Unique index; drop it",
          "Read lag; wait",
        ],
        answer: 1,
        explanationAr: "majority لا يؤكد قبل وصول الأغلبية فلا تراجع.",
        explanationEn:
          "Majority never acknowledges before majority replication, so no rollback.",
      },
      {
        questionAr: "تقرير ثقيل يبطئ كتابة العملاء على الأساسي. الحل المعماري؟",
        questionEn:
          "A heavy report slows customer writes on the primary. Architectural fix?",
        optionsAr: [
          "حذف التقرير",
          "كتابة أسرع",
          "قراءة تقارير من ثانوي بتفضيل secondary وعضو مخصص عند الحاجة",
          "فهرس نصي",
        ],
        optionsEn: [
          "Delete the report",
          "Faster writes",
          "Report reads from a secondary, dedicated member if needed",
          "Text index",
        ],
        answer: 2,
        explanationAr: "توزيع قراءات تقبل قدمًا يحمي أساسي الكتابة.",
        explanationEn:
          "Distributing staleness-tolerant reads protects the write primary.",
      },
      {
        questionAr:
          "مستخدم دفع ثم لم يرَ طلبه في قائمة تُقرأ من ثانوي. التفسير والإصلاح؟",
        questionEn:
          "A user paid then did not see their order in a secondary-read list. Explanation and fix?",
        optionsAr: [
          "الطلب ضاع؛ إعادة دفع",
          "حذف تلقائي",
          "فهرس مكسور",
          "تأخر نسخ؛ قراءة حديثة primary أو جلسة سببية",
        ],
        optionsEn: [
          "Order lost; pay again",
          "Automatic deletion",
          "Broken index",
          "Replication lag; fresh reads via primary or causal session",
        ],
        answer: 3,
        explanationAr: "قراءة كتاباتك تحتاج حداثة مضمونة لا ثانويًا متأخرًا.",
        explanationEn:
          "Read-your-writes needs guaranteed freshness, not a lagging secondary.",
      },
    ],
  },
  {
    slug: "sharding-scale-out",
    titleAr:
      "التجزئة والتوسّع الأفقي (Sharding & Scale-Out): مفتاح التجزئة والقطع والموازنة",
    titleEn: "Sharding and scale-out: shard keys, chunks, and balancing",
    summaryAr:
      "حين تتجاوز البيانات والكتابة خادمًا واحدًا: تجزئة توزع مجموعة على عناقيد، ومفتاح تجزئة يحدد مصير الأداء، وقطع وموازن ينقلها، وتوجيه استعلامات موجهة مقابل مبعثرة، ونقاط ساخنة واختيار مفتاح بأمثلة متجر وسجلات، ومتى لا تحتاج تجزئة أصلًا.",
    summaryEn:
      "When data and writes outgrow one server: sharding distributes a collection across clusters, a shard key decides performance fate, chunks and a balancer move them, targeted versus scatter-gather queries, hot spots and key choice with store and log examples, and when you do not need sharding at all.",
    duration: "60 دقيقة",
    source: "https://www.mongodb.com/docs/manual/sharding/",
    prerequisitesAr: [
      "الدرس السابق: مجموعات نسخ وتوفر ومخاوف كتابة.",
      "فهارس وانتقائية واستعلامات مقاسة من دروس الأداء.",
    ],
    prerequisitesEn: [
      "Previous lesson: replica sets, availability, and write concerns.",
      "Indexes, selectivity, and measured queries from performance lessons.",
    ],
    objectivesAr: [
      "شرح مكونات عنقود مجزأ: أجزاء وموجهات وخادم إعدادات.",
      "اختيار مفتاح تجزئة بمعايير توزيع وانتقائية ونمط استعلام.",
      "التمييز بين استعلام موجه ومبعثر وكلفتهما.",
      "تشخيص نقطة ساخنة وإصلاح اختيار مفتاح سيئ.",
      "تقرير متى تكفي مجموعة نسخ بلا تجزئة.",
    ],
    objectivesEn: [
      "Explain sharded cluster components: shards, routers, config servers.",
      "Choose a shard key by distribution, selectivity, and query pattern.",
      "Distinguish targeted from scatter-gather queries and their cost.",
      "Diagnose a hot spot and fix a bad key choice.",
      "Decide when a replica set suffices without sharding.",
    ],
    explanationAr: [
      "التجزئة (Sharding) توزيع مجموعة واحدة على أجزاء (Shards) كل جزء مجموعة نسخ ببياناته الجزئية، وموجهات mongos تستقبل الاستعلام وتوجهه، وخادم إعدادات يحفظ خريطة التوزيع. الهدف توسّع أفقي: بيانات وكتابة beyond خادم واحد. كلفته تعقيد تشغيلي واستعلامات مبعثرة ومعاملات عبر أجزاء أثقل — لا تبدأ بها قبل حاجة مقاسة.",
      "مفتاح التجزئة (Shard Key) حقل أو حقول تقسم المستندات نطاقات قطع (Chunks) يوزعها موازن (Balancer) على الأجزاء. مفتاح جيد: قيم كثيرة مميزة (Cardinality عالية)، وتوزيع كتابة متساوٍ، ويظهر في استعلاماتك الرئيسية. مفتاح سيئ كتاريخ متزايد وحده يركز كل كتابة جديدة على جزء واحد نقطة ساخنة (Hot Spot) بينما بقية العنقود خاملة.",
      "استعلام يحمل مفتاح التجزئة موجه (Targeted) لجزء واحد سريع، وبلا المفتاح مبعثر (Scatter-Gather) يسأل كل الأجزاء ويدمج. تصميم المفتاح إذن تصميم استعلاماتك الرئيسية: متجر يستعلم بعميل غالبًا يناسبه customerId، وسجلات أجهزة بجهاز ووقت يناسبها مركّب، وقيم مهشّمة توزع كتابة متزايدة بالتساوي مقابل فقدان استعلامات مدى فعالة.",
      "قبل التجزئة استنفد الأبسط: فهارس صحيحة، وتصميم مضمّن، وأرشفة باردة، وخادم أكبر، وقراءة ثانويات. أغلب التطبيقات لا تصل حد مجموعة نسخ واحدة أصلًا. وحين تجزئ، تغيير مفتاح التجزئة ممكن حديثًا بعمليات إعادة تجزئة مكلفة مخططة — اختر صح من البداية بقياس أنماط كتابة واستعلام حقيقية.",
    ],
    explanationEn: [
      "Sharding distributes one collection across shards, each a replica set holding its slice, with mongos routers receiving and routing queries and config servers holding the distribution map. The goal is horizontal scale: data and writes beyond one server. Its cost is operational complexity, scatter queries, and heavier cross-shard transactions—do not start before measured need.",
      "The shard key is a field or fields splitting documents into chunk ranges a balancer distributes across shards. A good key: many distinct values (high cardinality), even write distribution, and presence in your main queries. A bad key like an ever-increasing date alone concentrates all new writes on one shard—a hot spot—while the rest of the cluster idles.",
      "A query carrying the shard key is targeted to one shard, fast; without it, scatter-gather asks every shard and merges. Key design is therefore main-query design: a store querying mostly by customer suits customerId, device logs by device and time suit a compound, and hashed values spread increasing writes evenly at the cost of efficient range queries.",
      "Before sharding exhaust simpler options: correct indexes, embedded design, cold archiving, a bigger server, secondary reads. Most applications never reach a single replica set's limit. When you do shard, changing the key is possible in modern versions via costly planned resharding—choose right initially by measuring real write and query patterns.",
    ],
    sections: [
      {
        title: {
          ar: "مفتاح متجر: عميل أم منتج أم تاريخ؟",
          en: "Store key: customer, product, or date?",
        },
        paragraphs: {
          ar: [
            "طلبات متجر تُستعلم بعميل غالبًا وتُكتب موزعة على عملاء كثر: customerId مفتاح ممتاز توزيعًا وتوجيهًا. تاريخ الطلب وحده نقطة ساخنة كتابة، وsku وحده يركز منتجًا مشهورًا. مركّب (customerId, createdAt) يجمع توجيه عميل وفرز زمنه.",
            "استعلامات تقارير شاملة بلا عميل ستكون مبعثرة؛ تقبلها تقارير دورية أو تبني مجموعة تقارير مجمعة منفصلة. لا مفتاح يخدم كل شيء.",
          ],
          en: [
            "Store orders are queried mostly by customer and written spread across many customers: customerId is an excellent key for distribution and targeting. Order date alone is a write hot spot; sku alone concentrates a popular product. Compound (customerId, createdAt) combines customer targeting with time sorting.",
            "Global reports without a customer will scatter; accept that for periodic reports or build a separate aggregated reporting collection. No key serves everything.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'sh.shardCollection("sanad_store.orders", { "customer.id": 1, createdAt: 1 })\n// Targeted: one customer\'s orders -> one shard\ndb.orders.find({ "customer.id": ObjectId("...") }).sort({ createdAt: -1 })\n// Scatter-gather: global revenue -> all shards, merged\ndb.orders.aggregate([{ $group: { _id: null, revenue: { $sum: "$total" } } }])',
          explanation: {
            ar: "تجزئة طلبات بعميل وتاريخ واستعلام موجه مقابل مبعثر.",
            en: "Sharding orders by customer and date; targeted versus scatter query.",
          },
          expectedOutput: "targeted fast; global report scatter-gather",
        },
        table: {
          title: { ar: "قرار: مفتاح تجزئة؟", en: "Decision: shard key?" },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "طلبات تُستعلم بعميل",
                "(customerId, createdAt)",
                "توجيه وتوزيع وفرز زمني",
              ],
              cellsEn: [
                "Orders queried by customer",
                "(customerId, createdAt)",
                "Targeting, distribution, time sort",
              ],
            },
            {
              cellsAr: [
                "سجلات أجهزة بكتابة هائلة",
                "(deviceId, createdAt) أو مهشّم",
                "توزيع كتابة بلا نقطة ساخنة",
              ],
              cellsEn: [
                "Device logs, huge writes",
                "(deviceId, createdAt) or hashed",
                "Write distribution, no hot spot",
              ],
            },
            {
              cellsAr: [
                "حالة طلب بقيمتين",
                "لا تصلح مفتاحًا وحده",
                "تمييز منخفض يركز البيانات",
              ],
              cellsEn: [
                "Order status, two values",
                "Never a key alone",
                "Low cardinality concentrates data",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب استعلاماتك الخمسة أولًا",
            en: "Tip: write your top five queries first",
          },
          body: {
            ar: "قبل اختيار مفتاح، اكتب أكثر خمسة استعلامات وكتابات تكرارًا وحجمًا. المفتاح الصحيح يظهر منها لا من حدس.",
            en: "Before choosing a key, write the five most frequent and largest queries and writes. The right key emerges from them, not intuition.",
          },
        },
      },
      {
        title: {
          ar: "نقطة ساخنة بتاريخ متزايد وعلاجها",
          en: "Increasing-date hot spot and its cure",
        },
        paragraphs: {
          ar: [
            "سجلات بمفتاح createdAt وحده: كل كتابة جديدة لأعلى نطاق على جزء واحد، فيختنق بينما البقية خاملة، والموازن ينقل قطعًا قديمة لا يعالج تركيز الجديد. العلاج مفتاح مركّب يبدأ بمعرف موزع كجهاز أو عميل ثم تاريخ، أو قيم مهشّمة توزع بالتساوي.",
            "راقب توزيع القطع وحمل الأجزاء؛ جزء واحد بحمل أضعاف إخوته علامة مفتاح سيئ لا حاجة خوادم إضافية.",
          ],
          en: [
            "Logs keyed by createdAt alone: every new write hits the highest range on one shard, choking it while others idle; the balancer moves old chunks but cannot fix new-write concentration. The cure is a compound key starting with a distributed id like device or customer, then date, or hashed values spreading evenly.",
            "Monitor chunk distribution and shard load; one shard at multiples of its siblings signals a bad key, not a need for more servers.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'sh.status() // chunk counts and distribution per shard\n// Bad:  { createdAt: 1 }              -> write hot spot\n// Good: { deviceId: 1, createdAt: 1 } -> spread + device-targeted\n// Good: { _id: "hashed" }             -> even writes, weak ranges',
          explanation: {
            ar: "حالة توزيع ومقارنة مفاتيح سجلات.",
            en: "Distribution status and log key comparison.",
          },
          expectedOutput: "chunk distribution per shard",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: موازن لا يصلح مفتاحًا سيئًا",
            en: "Warning: a balancer cannot fix a bad key",
          },
          body: {
            ar: "الموازن ينقل قطعًا قائمة؛ تركيز كتابة جديدة بمفتاح متزايد يبقى. الإصلاح إعادة تجزئة بمفتاح صحيح مخططة.",
            en: "The balancer moves existing chunks; new-write concentration from an increasing key remains. The fix is planned resharding with a correct key.",
          },
        },
      },
      {
        title: { ar: "متى لا تجزئ؟", en: "When not to shard?" },
        paragraphs: {
          ar: [
            "بيانات عشرات غيغابايت وكتابة معتدلة واستعلامات مفهرسة سريعة على مجموعة نسخ: التجزئة تعقيد بلا عائد. أرشف البارد، وحسّن فهارس وتصميمًا، وكبّر خادمًا، ووزع قراءات — ثم قس من جديد.",
            "علامات حاجة حقيقية: بيانات تتجاوز قرص وذاكرة خادم عملي، وكتابة تشبع أساسيًا واحدًا رغم التحسين، ونمو مستمر مقاس لا متخيل.",
          ],
          en: [
            "Tens of gigabytes, moderate writes, and fast indexed queries on a replica set: sharding is complexity without return. Archive cold data, improve indexes and design, enlarge the server, spread reads—then measure again.",
            "Signs of real need: data exceeding practical single-server disk and memory, writes saturating one primary despite optimization, and measured continuous growth, not imagined.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "db.stats() // dataSize, storageSize, indexSize, objects\n// Decide by numbers: size vs server, write rate vs primary,\n// growth trend. Shard on evidence, not ambition.",
          explanation: {
            ar: "أرقام حجم ونمو تقرر التجزئة لا الطموح.",
            en: "Size and growth numbers decide sharding, not ambition.",
          },
          expectedOutput: "collection and database size stats",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: Atlas يبسط التشغيل لا القرار",
            en: "Note: Atlas simplifies operations, not the decision",
          },
          body: {
            ar: "Atlas يدير عنقودًا مجزأ بضغطة، لكن اختيار مفتاح خاطئ يبقى خاطئًا سحابيًا. القرار تصميمي قبل أن يكون تشغيليًا.",
            en: "Atlas manages a sharded cluster with a click, but a wrong key stays wrong in the cloud. The decision is design before operations.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح تاريخ متزايد وحده",
          en: "Mistake: increasing date key alone",
        },
        body: {
          ar: "نقطة ساخنة كتابة على جزء واحد وبقية خاملة.",
          en: "Write hot spot on one shard, the rest idle.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجزئة مبكرة بلا حاجة مقاسة",
          en: "Mistake: early sharding without measured need",
        },
        body: {
          ar: "تعقيد واستعلامات مبعثرة مقابل لا شيء. استنفد الأبسط أولًا.",
          en: "Complexity and scatter queries for nothing. Exhaust simpler options first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح قليل القيم المميزة",
          en: "Mistake: low-cardinality key",
        },
        body: {
          ar: "قيمتان تعني قطعتين عملاقتين لا توزيع. تمييز عالٍ شرط أساسي.",
          en: "Two values mean two giant chunks, no distribution. High cardinality is essential.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مفتاح منصة تعليم",
          en: "Exercise: learning platform key",
        },
        prompt: {
          ar: "منصة بملايين تسجيلات تُستعلم بطالب غالبًا وتقارير دورة دورية. اختر مفتاح تجزئة تسجيلات وبرر واذكر استعلامًا مبعثرًا مقبولًا.",
          en: "A platform with millions of enrollments queried mostly by student, with periodic course reports. Choose an enrollment shard key, justify, and name an accepted scatter query.",
        },
        requirements: {
          ar: [
            "توزيع كتابة وتوجيه استعلام رئيسي.",
            "معالجة تقرير الدورة الشامل.",
          ],
          en: [
            "Write distribution and main-query targeting.",
            "Handling the global course report.",
          ],
        },
        hint: {
          ar: "طالب أولًا في المركّب يخدم صفحة الطالب.",
          en: "Student first in the compound serves the student page.",
        },
        solution: {
          language: "javascript",
          code: 'sh.shardCollection("academy.enrollments", { studentId: 1, courseSlug: 1 })\n// Targeted: one student\'s courses -> one shard\n// Scatter (accepted, periodic): per-course totals -> all shards,\n// or a pre-aggregated courseStats collection refreshed hourly.',
          explanation: {
            ar: "مفتاح يخدم الاستعلام اليومي ويقبل مبعثرًا دوريًا مخططًا.",
            en: "A key serving daily queries, accepting planned periodic scatter.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تشخيص عنقود مختنق",
          en: "Exercise: diagnose a choking cluster",
        },
        prompt: {
          ar: "عنقود مجزأ بثلاثة أجزاء: واحد بحمل كتابة 95% والباقي خامل، والمفتاح createdAt. شخّص واقترح إصلاحًا وخطوات آمنة.",
          en: "A three-shard cluster: one shard at 95% write load, others idle, key is createdAt. Diagnose and propose a fix with safe steps.",
        },
        requirements: {
          ar: [
            "تسمية الظاهرة وسببها بالمفتاح.",
            "إصلاح بإعادة تجزئة مخططة ومراقبة.",
          ],
          en: [
            "Name the phenomenon and its key cause.",
            "Fix via planned resharding and monitoring.",
          ],
        },
        hint: {
          ar: "كتابة جديدة دائمًا لأعلى نطاق تاريخ.",
          en: "New writes always hit the highest date range.",
        },
        solution: {
          language: "javascript",
          code: "// Diagnosis: write hot spot from monotonically increasing key.\n// Fix: reshard to { customerId: 1, createdAt: 1 } (or hashed id)\n// in a planned window; verify chunk balance and per-shard load;\n// alert on shard load imbalance thereafter.",
          explanation: {
            ar: "إعادة تجزئة بمفتاح موزع تعالج السبب لا العرض.",
            en: "Resharding with a distributed key treats cause, not symptom.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التجزئة توزيع مجموعة على أجزاء بموجهات وخادم إعدادات.",
      "المفتاح مصير الأداء: تمييز عالٍ وتوزيع واستعلام رئيسي.",
      "بالمفتاح استعلام موجه، وبلاه مبعثر على كل الأجزاء.",
      "تاريخ متزايد وحده نقطة ساخنة كتابة.",
      "لا تجزئة قبل حاجة مقاسة واستنفاد الأبسط.",
    ],
    takeawaysEn: [
      "Sharding distributes a collection across shards with routers and config servers.",
      "The key is performance fate: high cardinality, distribution, main queries.",
      "With the key, targeted; without, scatter across all shards.",
      "Increasing date alone is a write hot spot.",
      "No sharding before measured need and exhausting simpler options.",
    ],
    glossary: [
      {
        term: "Shard",
        definition: {
          ar: "جزء: مجموعة نسخ تحمل شريحة من مجموعة مجزأة.",
          en: "A replica set holding a slice of a sharded collection.",
        },
      },
      {
        term: "Shard key",
        definition: {
          ar: "مفتاح التجزئة: حقول تقسيم المستندات على الأجزاء.",
          en: "Fields splitting documents across shards.",
        },
      },
      {
        term: "Chunk",
        definition: {
          ar: "قطعة: نطاق قيم مفتاح ينقله الموازن بين الأجزاء.",
          en: "A key-value range the balancer moves between shards.",
        },
      },
      {
        term: "Scatter-gather",
        definition: {
          ar: "مبعثر: استعلام يسأل كل الأجزاء ويدمج النتائج.",
          en: "A query asking every shard and merging results.",
        },
      },
      {
        term: "Hot spot",
        definition: {
          ar: "نقطة ساخنة: تركيز حمل على جزء واحد وبقية خاملة.",
          en: "Load concentrated on one shard while others idle.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: shard orders by customer\nsh.shardCollection("sanad_store.orders", { "customer.id": 1, createdAt: 1 })\nsh.status()',
    quiz: [
      {
        questionAr:
          "سجلات بمفتاح createdAt وحده وجزء واحد مختنق كتابة. التشخيص؟",
        questionEn:
          "Logs keyed by createdAt alone with one shard choking on writes. Diagnosis?",
        optionsAr: [
          "نقطة ساخنة: كتابة جديدة دائمًا لأعلى نطاق على جزء واحد",
          "نقص فهارس نصية",
          "ذاكرة زائدة",
          "موازن معطل حتمًا",
        ],
        optionsEn: [
          "Hot spot: new writes always hit the highest range on one shard",
          "Missing text indexes",
          "Excess memory",
          "Balancer certainly broken",
        ],
        answer: 0,
        explanationAr: "المفتاح المتزايد يركز الجديد؛ مركّب موزع أو مهشّم يعالج.",
        explanationEn:
          "Increasing keys concentrate new writes; distributed compound or hashed fixes.",
      },
      {
        questionAr: "استعلام بلا مفتاح تجزئة على عنقود كبير بطيء. لماذا؟",
        questionEn:
          "A query without the shard key on a large cluster is slow. Why?",
        optionsAr: [
          "يُرفض",
          "مبعثر يسأل كل الأجزاء ويدمج النتائج",
          "فهرس _id غائب",
          "فرز فقط",
        ],
        optionsEn: [
          "It is rejected",
          "Scatter-gather asks every shard and merges",
          "Missing _id index",
          "Sorting only",
        ],
        answer: 1,
        explanationAr: "التوجيه يحتاج المفتاح في الاستعلام.",
        explanationEn: "Targeting needs the key in the query.",
      },
      {
        questionAr:
          "بيانات 40GB وكتابة معتدلة وأداء جيد بمجموعة نسخ. قرار التجزئة؟",
        questionEn:
          "40GB data, moderate writes, good replica-set performance. Sharding decision?",
        optionsAr: [
          "جزّئ فورًا احتياطًا",
          "احذف بيانات",
          "لا تجزئة؛ تعقيد بلا حاجة مقاسة، راقب النمو",
          "جزّئ بحالة الطلب",
        ],
        optionsEn: [
          "Shard now just in case",
          "Delete data",
          "No sharding; complexity without measured need, monitor growth",
          "Shard by order status",
        ],
        answer: 2,
        explanationAr: "التجزئة قرار حاجة مقاسة لا طموح مبكر.",
        explanationEn:
          "Sharding is a measured-need decision, not early ambition.",
      },
      {
        questionAr: "مفتاح تجزئة بحقل حالة قيمتاه نشط ومنتهٍ. الحكم؟",
        questionEn:
          "A shard key on a status field with values active and done. Verdict?",
        optionsAr: [
          "ممتاز",
          "مهشّم تلقائيًا",
          "موجه دائمًا",
          "تمييز منخفض يركز البيانات ولا يوزع",
        ],
        optionsEn: [
          "Excellent",
          "Automatically hashed",
          "Always targeted",
          "Low cardinality concentrates data, no distribution",
        ],
        answer: 3,
        explanationAr: "المفتاح يحتاج قيمًا مميزة كثيرة لتوزيع القطع.",
        explanationEn: "A key needs many distinct values to distribute chunks.",
      },
    ],
  },
  {
    slug: "security-auth-rbac-encryption",
    titleAr: "أمن MongoDB (Security): مصادقة وRBAC وتشفير وحقن NoSQL بعمق",
    titleEn:
      "MongoDB security: authentication, RBAC, encryption, and NoSQL injection in depth",
    summaryAr:
      "قاعدة مكشوفة بلا مصادقة كارثة متكررة في الأخبار: تفعيل المصادقة وأقل امتياز بأدوار RBAC، وقيود شبكة وTLS، وتشفير عند السكون وأثناء النقل وتشفير حقول حساسة، ودفاع حقن NoSQL بعمق، وتدقيق ومراجعة صلاحيات دورية لمتجر إنتاجي.",
    summaryEn:
      "An exposed database without authentication is a recurring headline disaster: enabling authentication and least privilege with RBAC roles, network restrictions and TLS, encryption at rest, in transit, and for sensitive fields, NoSQL injection defense in depth, and auditing with periodic permission reviews for a production store.",
    duration: "60 دقيقة",
    source: "https://www.mongodb.com/docs/manual/security/",
    prerequisitesAr: [
      "الدروس السابقة: تكامل تطبيقي وحقن NoSQL ونسخ وتجزئة.",
      "تعرف أقل امتياز وأسرارًا من كورس أمن تطبيقات الويب.",
    ],
    prerequisitesEn: [
      "Previous lessons: app integration, NoSQL injection, replication, and sharding.",
      "You know least privilege and secrets from Web Application Security.",
    ],
    objectivesAr: [
      "إنشاء مستخدمين بأدوار أقل امتياز لكل خدمة وإنسان.",
      "تقييد شبكة وفرض TLS ورفض اتصالات غير مشفرة.",
      "تشفير عند السكون ونقل وحقول حساسة باختيار واعٍ.",
      "دفاع حقن NoSQL طبقات: أنواع وقوائم سماح ومراجعة استعلامات.",
      "تدقيق وصول ومراجعة صلاحيات وأسرار دوريًا.",
    ],
    objectivesEn: [
      "Create least-privilege users per service and human.",
      "Restrict network access, enforce TLS, reject unencrypted connections.",
      "Encrypt at rest, in transit, and sensitive fields deliberately.",
      "Layered NoSQL injection defense: types, allowlists, query review.",
      "Audit access and review permissions and secrets periodically.",
    ],
    explanationAr: [
      "المصادقة (Authentication) تثبت من أنت، والتفويض (Authorization) بأدوار RBAC يحدد ما تستطيع: read لقراءة، وreadWrite لقراءة وكتابة مجموعة، وأدوار إدارة منفصلة. كل خدمة حسابها الخاص بأقل امتياز على قاعدتها فقط، وكل إنسان حسابه بلا مشاركة، ومدير عام root لا يستخدمه تطبيق أبدًا. حساب مسرَّب محدود الضرر بتصميمه.",
      "الشبكة أول جدار: قائمة سماح IP ضيقة في Atlas أو جدار ناري، ولا 0.0.0.0/0 أبدًا إلا لحظة اختبار واعية قصيرة. TLS يشفر النقل ويتحقق من هوية الخادم بشهادة؛ اتصال بلا TLS على شبكة عامة يعرض بيانات وبيانات اعتماد للتنصت. ربط خادم محلي بواجهة داخلية فقط لا كل الواجهات.",
      "التشفير طبقات: عند السكون (At Rest) يحمي أقراصًا ونسخًا مسروقة ويفعّله Atlas افتراضيًا، وأثناء النقل TLS، وحقول حساسة بتشفير جهة العميل (Client-Side Field Level Encryption) يجعل الخادم نفسه لا يرى قيمًا كأرقام هوية أو بيانات دفع، بكلفة استعلامات محدودة على الحقول المشفرة وإدارة مفاتيح جدية.",
      "حقن NoSQL بعمق: أي مدخل يصل مرشحًا أو فرزًا أو خط تجميع يمر تحقق نوع وقائمة سماح، وعوامل $ من مستخدم تُرفض، وبحث نصي وتعبيرات نمطية من مدخل تُعقّم وتُحدّ زمنيًا. تدقيق (Auditing) يسجل من فعل ماذا ومتى في بيئات منظمة، ومراجعة صلاحيات دورية تحذف حسابات مغادرين وخدمات ميتة قبل أن تصبح أبوابًا منسية.",
    ],
    explanationEn: [
      "Authentication proves who you are; authorization via RBAC roles defines what you can do: read, readWrite on a collection, separate admin roles. Every service gets its own least-privilege account on its database only, every human their own account unshared, and root is never used by an app. A leaked account is limited-damage by design.",
      "The network is the first wall: a narrow IP allowlist in Atlas or a firewall, never 0.0.0.0/0 except a brief conscious test moment. TLS encrypts transit and verifies server identity by certificate; a non-TLS connection over a public network exposes data and credentials to eavesdropping. Bind a local server to internal interfaces only, not all interfaces.",
      "Encryption layers: at rest protects stolen disks and backups, on by default in Atlas; in transit via TLS; and sensitive fields via client-side field level encryption, so even the server cannot see values like national ids or payment data, at the cost of limited queries on encrypted fields and serious key management.",
      "NoSQL injection in depth: any input reaching a filter, sort, or pipeline passes type validation and allowlists, user $ operators are rejected, and user text search and regex are sanitized and time-bounded. Auditing records who did what and when in regulated environments, and periodic permission reviews delete departed users and dead services before they become forgotten doors.",
    ],
    sections: [
      {
        title: {
          ar: "حسابات أقل امتياز لكل خدمة",
          en: "Least-privilege accounts per service",
        },
        paragraphs: {
          ar: [
            "خدمة متجر تقرأ وتكتب قاعدة المتجر فقط، وخدمة تقارير تقرأ فقط، ومهندس مناوب دور مراقبة لا حذف. إنشاء مستخدمين بأدوار محددة القاعدة والمجموعة عند الحاجة الدقيقة.",
            "تدوير كلمات مرور الخدمات دوريًا وعند مغادرة أي مطور اطّلع عليها، وتخزينها بمدير أسرار لا ملفات فريق.",
          ],
          en: [
            "The store service reads and writes only the store database, the report service reads only, an on-call engineer gets a monitoring role without delete. Create users with roles scoped to database and collection where precision matters.",
            "Rotate service passwords periodically and when any developer who saw them leaves, storing them in a secret manager, not team files.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.getSiblingDB("sanad_store").createUser({\n  user: "store_app",\n  pwd: passwordPrompt(),\n  roles: [{ role: "readWrite", db: "sanad_store" }] });\ndb.getSiblingDB("sanad_store").createUser({\n  user: "reports_ro",\n  pwd: passwordPrompt(),\n  roles: [{ role: "read", db: "sanad_store" }] });',
          explanation: {
            ar: "حساب تطبيق كاتب وحساب تقارير قارئ فقط بأقل امتياز.",
            en: "A writing app account and read-only reports account, least privilege.",
          },
          expectedOutput: "users created with scoped roles",
        },
        table: {
          title: {
            ar: "قرار: أي طبقة حماية؟",
            en: "Decision: which protection layer?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "خدمة تطبيق يومية",
                "حساب readWrite على قاعدتها فقط",
                "أقل امتياز يحد ضرر التسريب",
              ],
              cellsEn: [
                "Daily app service",
                "readWrite account on its database only",
                "Least privilege bounds leak damage",
              ],
            },
            {
              cellsAr: [
                "اتصال عبر شبكة عامة",
                "TLS وقائمة سماح IP",
                "تشفير نقل وهوية خادم ورفض غرباء",
              ],
              cellsEn: [
                "Connection over public network",
                "TLS and IP allowlist",
                "Transit encryption, server identity, stranger rejection",
              ],
            },
            {
              cellsAr: [
                "رقم هوية وطني",
                "تشفير حقل جهة عميل أو عدم تخزين",
                "الخادم نفسه لا يرى القيمة",
              ],
              cellsEn: [
                "National id number",
                "Client-side field encryption or do not store",
                "Even the server cannot see the value",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: root ليس حساب تطبيق",
            en: "Security: root is not an app account",
          },
          body: {
            ar: "تطبيق بصلاحيات مدير عام يعني ثغرة واحدة تساوي كل القواعد والمستخدمين. أقل امتياز يحوّل الكارثة لحادث محدود.",
            en: "An app with root privileges means one flaw equals all databases and users. Least privilege turns catastrophe into a bounded incident.",
          },
        },
      },
      {
        title: {
          ar: "شبكة وTLS ورفض المكشوف",
          en: "Network, TLS, and rejecting exposure",
        },
        paragraphs: {
          ar: [
            "قائمة سماح بعناوين خوادم التطبيق فقط، وTLS مفروض بشهادة صالحة، واتصال التطبيق بسلسلة تحمل tls=true والتحقق من الشهادة. اختبر أن اتصالًا من عنوان غريب وبلا TLS يُرفض فعلًا لا افتراضًا.",
            "نسخ احتياطية مشفرة ومفاتيحها منفصلة عنها؛ نسخة مكشوفة في تخزين عام تسريب كامل مهما كانت القاعدة محصنة.",
          ],
          en: [
            "An allowlist of app server addresses only, TLS enforced with a valid certificate, and the app connecting with tls=true and certificate verification. Test that a connection from a foreign address without TLS is actually rejected, not assumed.",
            "Encrypted backups with keys separate from them; an exposed backup in public storage is a full leak however hardened the database.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// Connection string discipline (secret via environment):\n// mongodb+srv://store_app:***@cluster.example.net/sanad_store?tls=true\n// Atlas: Network Access = app server IPs only (never 0.0.0.0/0)\n// Verify rejection: connect from an unlisted IP and confirm refusal.",
          explanation: {
            ar: "سماح شبكي ضيق وTLS مفروض واختبار رفض فعلي.",
            en: "Narrow network allowlist, enforced TLS, and an actual rejection test.",
          },
          expectedOutput: "foreign unencrypted connection refused",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: 0.0.0.0/0 المؤقت ينسى",
            en: "Warning: temporary 0.0.0.0/0 gets forgotten",
          },
          body: {
            ar: "فتح العالم لاختبار سريع ثم نسيانه أشهر أبواب الاختراق والابتزاز. ضيّقه فور انتهاء الاختبار وراجع القائمة دوريًا.",
            en: "Opening the world for a quick test then forgetting it is the most famous breach-and-ransom door. Narrow it immediately after testing and review the list periodically.",
          },
        },
      },
      {
        title: {
          ar: "حقول حساسة وتدقيق ومراجعة",
          en: "Sensitive fields, auditing, and review",
        },
        paragraphs: {
          ar: [
            "أرقام هوية وبيانات دفع لا تدخل القاعدة نصًا صريحًا: تشفير حقول جهة عميل أو تجزئة وترميز عند مزود دفع، ولا تخزين أرقام بطاقات أصلًا. ما لا تخزنه لا يُسرق منك.",
            "مراجعة ربع سنوية: مستخدمون وأدوار وقائمة سماح وأسرار وحسابات خدمة ميتة. سجل التدقيق يجيب من حذف ماذا ومتى بعد حادث، لا تخمينًا.",
          ],
          en: [
            "National ids and payment data never enter the database as plain text: client-side field encryption, hashing, or tokenization at a payment provider—and never store card numbers at all. What you do not store cannot be stolen from you.",
            "Quarterly review: users, roles, allowlist, secrets, dead service accounts. Audit logs answer who deleted what and when after an incident, not guesswork.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            '// Inventory who can do what, then review with owners:\ndb.getSiblingDB("admin").system.users.find({}, { user: 1, db: 1, roles: 1 })\n// Remove departed/dead accounts, rotate shared secrets,\n// confirm every remaining account has a named owner and purpose.',
          explanation: {
            ar: "جرد حسابات وأدوار لمراجعة صلاحيات موثقة.",
            en: "Inventorying accounts and roles for a documented permission review.",
          },
          expectedOutput: "user and role list for review",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مالك لكل حساب",
            en: "Tip: an owner for every account",
          },
          body: {
            ar: "حساب بلا مالك معروف يُعطَّل حتى يظهر مالكه. الأبواب المنسية أخطر من الأبواب المقفلة بقفل ضعيف.",
            en: "An account with no known owner gets disabled until its owner appears. Forgotten doors are more dangerous than weak locks.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: قاعدة مكشوفة بلا مصادقة",
          en: "Mistake: exposed database without authentication",
        },
        body: {
          ar: "مسح آلي يجدها خلال ساعات ويبتز أو يحذف. مصادقة وسماح شبكي قبل أي بيانات حقيقية.",
          en: "Automated scanning finds it within hours to ransom or delete. Authentication and network allowlist before any real data.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حساب واحد مشترك لكل شيء",
          en: "Mistake: one shared account for everything",
        },
        body: {
          ar: "لا تدقيق ولا عزل ولا تدوير آمن. حساب لكل خدمة وإنسان.",
          en: "No auditing, isolation, or safe rotation. An account per service and human.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أرقام بطاقات في القاعدة",
          en: "Mistake: card numbers in the database",
        },
        body: {
          ar: "مسؤولية قانونية وأمنية هائلة. مزود دفع وترميز، ولا تخزين أصلًا.",
          en: "Huge legal and security liability. Payment provider and tokenization; never store.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة حسابات متجر",
          en: "Exercise: store account plan",
        },
        prompt: {
          ar: "صمم حسابات: تطبيق متجر وتقارير ومهندس مناوب ونسخ احتياطي، بأدوار وحدود ومالك وتدوير لكل حساب.",
          en: "Design accounts: store app, reports, on-call engineer, and backup, with roles, limits, owner, and rotation per account.",
        },
        requirements: {
          ar: ["أقل امتياز لكل حساب مبرر.", "تدوير ومالك مسمى لكل حساب."],
          en: [
            "Least privilege justified per account.",
            "Rotation and a named owner per account.",
          ],
        },
        hint: {
          ar: "قارئ فقط للتقارير ومراقبة بلا حذف للمناوب.",
          en: "Read-only for reports, monitoring without delete for on-call.",
        },
        solution: {
          language: "javascript",
          code: "// store_app: readWrite on sanad_store only, owner: backend lead,\n//   secret in manager, rotate quarterly + on staff exit.\n// reports_ro: read on sanad_store, owner: data lead.\n// oncall_<name>: clusterMonitor + read, per-human, MFA console.\n// backup_svc: backup role only, owner: platform, keys separate.\n// root: break-glass only, sealed, audited, never in app config.",
          explanation: {
            ar: "حسابات معزولة بأدوار ومالكين وتدوير موثق.",
            en: "Isolated accounts with roles, owners, and documented rotation.",
          },
        },
      },
      {
        title: { ar: "تمرين: تدقيق تعرض", en: "Exercise: exposure audit" },
        prompt: {
          ar: "قاعدة Atlas بقائمة سماح 0.0.0.0/0 وحساب تطبيق root وسلسلة اتصال في مستودع خاص. رتّب إصلاحات بخطورة وخطوات فورية.",
          en: "An Atlas database with 0.0.0.0/0 allowlist, root app account, and connection string in a private repo. Order fixes by severity with immediate steps.",
        },
        requirements: {
          ar: [
            "إصلاح فوري للتعرض والسر قبل التحسينات.",
            "تحقق رفض اتصال غريب بعد الإصلاح.",
          ],
          en: [
            "Immediate exposure and secret fixes before improvements.",
            "Verify foreign connection rejection after the fix.",
          ],
        },
        hint: {
          ar: "السر المسرَّب يدوَّر والعالم يُغلق قبل أي شيء.",
          en: "Rotate the leaked secret and close the world before anything.",
        },
        solution: {
          language: "javascript",
          code: "// 1) Rotate root/app passwords NOW (repo = compromised secret).\n// 2) Narrow Network Access to app IPs; verify foreign refusal.\n// 3) Create least-privilege store_app; remove root from app config.\n// 4) Move URI to secret manager; purge from repo history.\n// 5) Audit logs for unknown access; review all users/roles.",
          explanation: {
            ar: "إغلاق تعرض وتدوير سر وعزل صلاحيات بترتيب خطورة.",
            en: "Closing exposure, rotating secrets, isolating privileges by severity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مصادقة وRBAC أقل امتياز: حساب لكل خدمة وإنسان.",
      "شبكة ضيقة وTLS مفروض ورفض مختبر فعليًا.",
      "تشفير سكون ونقل وحقول حساسة بطبقات واعية.",
      "لا بطاقات ولا أسرار في Git ولا مرشح من مدخل خام.",
      "تدقيق ومراجعة صلاحيات دورية بأمالك مسماة.",
    ],
    takeawaysEn: [
      "Authentication and least-privilege RBAC: an account per service and human.",
      "Narrow network, enforced TLS, and actually tested rejection.",
      "At-rest, in-transit, and sensitive-field encryption in deliberate layers.",
      "No cards, no secrets in Git, no filters from raw input.",
      "Auditing and periodic permission review with named owners.",
    ],
    glossary: [
      {
        term: "RBAC",
        definition: {
          ar: "تحكم وصول بالأدوار: صلاحيات مجمعة في أدوار مسندة.",
          en: "Role-based access control: permissions grouped into assigned roles.",
        },
      },
      {
        term: "Least privilege",
        definition: {
          ar: "أقل امتياز: صلاحيات بقدر الحاجة فقط.",
          en: "Only the permissions actually needed.",
        },
      },
      {
        term: "TLS",
        definition: {
          ar: "تشفير نقل وهوية خادم بشهادة.",
          en: "Transit encryption and certificate server identity.",
        },
      },
      {
        term: "Field-level encryption",
        definition: {
          ar: "تشفير حقول جهة عميل لا يرى الخادم قيمها.",
          en: "Client-side field encryption the server cannot read.",
        },
      },
      {
        term: "Auditing",
        definition: {
          ar: "تدقيق: تسجيل من فعل ماذا ومتى للمساءلة.",
          en: "Recording who did what and when for accountability.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: least-privilege users\ndb.getSiblingDB("sanad_store").createUser({\n  user: "store_app", pwd: passwordPrompt(),\n  roles: [{ role: "readWrite", db: "sanad_store" }] })',
    quiz: [
      {
        questionAr:
          "قاعدة Atlas مفتوحة 0.0.0.0/0 بحساب ضعيف وبيانات عملاء. الحكم؟",
        questionEn:
          "An Atlas database open to 0.0.0.0/0 with a weak account and customer data. Verdict?",
        optionsAr: [
          "خطر اختراق وابتزاز وشيك؛ ضيّق السماح وقوِّ الحسابات فورًا",
          "طبيعي للإنتاج",
          "آمن إن كان الاسم غامضًا",
          "يحتاج فهرسًا فقط",
        ],
        optionsEn: [
          "Imminent breach and ransom risk; narrow allowlist and strengthen accounts now",
          "Normal for production",
          "Safe if the name is obscure",
          "Only needs an index",
        ],
        answer: 0,
        explanationAr: "المسح الآلي يجد المكشوف خلال ساعات.",
        explanationEn:
          "Automated scanning finds exposed databases within hours.",
      },
      {
        questionAr:
          "خدمة تقارير بحساب readWrite وحذفت بيانات بخطأ استعلام. الدرس؟",
        questionEn:
          "A report service with readWrite deleted data via a query bug. The lesson?",
        optionsAr: [
          "التقارير ممنوعة",
          "أقل امتياز: تقارير read فقط فيستحيل الحذف بتصميم الصلاحية",
          "نسخ أسرع",
          "فهرس فريد",
        ],
        optionsEn: [
          "Reports are forbidden",
          "Least privilege: reports read-only, making deletion impossible by permission design",
          "Faster backup",
          "Unique index",
        ],
        answer: 1,
        explanationAr: "الصلاحية الصحيحة تجعل الخطأ مستحيلًا لا مؤلمًا فقط.",
        explanationEn:
          "Correct permissions make the mistake impossible, not merely painful.",
      },
      {
        questionAr:
          "رقم هوية يجب حفظه واستعلامه نادرًا والخادم لا يجب أن يراه. الخيار؟",
        questionEn:
          "A national id must be stored, rarely queried, and the server must not see it. Option?",
        optionsAr: [
          "نص صريح مفهرس",
          "حقل مخفي",
          "تشفير حقول جهة عميل بإدارة مفاتيح جدية",
          "حذف الرقم دائمًا",
        ],
        optionsEn: [
          "Plain indexed text",
          "Hidden field",
          "Client-side field-level encryption with serious key management",
          "Always delete the number",
        ],
        answer: 2,
        explanationAr:
          "تشفير الحقول يحمي حتى من خادم مخترق بكلفة استعلام ومفاتيح.",
        explanationEn:
          "Field encryption protects even from a compromised server, at query and key cost.",
      },
      {
        questionAr:
          "حساب خدمة قديم بلا مالك معروف ما زال فعالًا. التصرف المهني؟",
        questionEn:
          "An old service account with no known owner is still active. Professional action?",
        optionsAr: [
          "تركه احتياطًا",
          "مشاركته مع الفريق",
          "زيادة صلاحياته",
          "تعطيله حتى يظهر مالك وغرض موثقان، ومراجعة سجل استخدامه",
        ],
        optionsEn: [
          "Leave it just in case",
          "Share it with the team",
          "Raise its privileges",
          "Disable it until a documented owner and purpose appear; review its usage log",
        ],
        answer: 3,
        explanationAr: "الأبواب المنسية أخطر أبواب الاختراق.",
        explanationEn: "Forgotten doors are the most dangerous breach entry.",
      },
    ],
  },
];
