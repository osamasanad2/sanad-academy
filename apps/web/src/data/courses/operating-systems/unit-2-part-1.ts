import type { CourseLesson } from "@/data/course-types";

export const operatingSystemsUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "deadlock-prevention-detection",
    titleAr: "الجمود (Deadlock): شروطه الأربعة وكسرها وكشفه واسترداده",
    titleEn:
      "Deadlock: its four conditions, breaking, detecting, and recovering",
    summaryAr:
      "الجمود (Deadlock) توقف دائري: كل عملية تنتظر موردًا بيد أخرى في حلقة. ندرس شروط كوفمان الأربعة، ورسم تخصيص الموارد، والوقاية بترتيب الأقفال، والتجنب بخوارزمية المصرفي، والكشف والاسترداد، وجمود قواعد البيانات والحاويات عمليًا.",
    summaryEn:
      "Deadlock is circular standstill: each process waits for a resource held by another in a ring. We study Coffman's four conditions, resource-allocation graphs, prevention via lock ordering, avoidance via the banker's algorithm, detection and recovery, and database/container deadlock in practice.",
    duration: "60 دقيقة",
    source: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    prerequisitesAr: ["الأقفال والمناطق الحرجة من درس المزامنة."],
    prerequisitesEn: [
      "Locks and critical sections from synchronization lesson.",
    ],
    objectivesAr: [
      "تعداد شروط كوفمان الأربعة للجمود.",
      "قراءة رسم تخصيص موارد وكشف حلقة.",
      "الوقاية بترتيب أقفال عالمي ومهلات.",
      "شرح تجنب المصرفي وحالة الأمان.",
      "اختيار استرداد: قتل ضحية أو تراجع معاملة.",
    ],
    objectivesEn: [
      "List Coffman's four deadlock conditions.",
      "Read a resource-allocation graph and spot a cycle.",
      "Prevent via global lock ordering and timeouts.",
      "Explain banker's avoidance and safe state.",
      "Choose recovery: kill a victim or roll back a transaction.",
    ],
    explanationAr: [
      "جمود كلاسيكي: خيط يمسك قفل A وينتظر B، وآخر يمسك B وينتظر A؛ لا أحد يتقدم ولا يتراجع. شروط كوفمان الأربعة لازمة معًا: استبعاد متبادل (Mutual Exclusion) موارد لا تُشارك، احتفاظ وانتظار (Hold and Wait) مسك وطلب المزيد، لا استباق (No Preemption) لا انتزاع قسري، وانتظار دائري (Circular Wait) حلقة انتظار. كسر أي شرط يمنع الجمود.",
      "رسم تخصيص الموارد (Resource Allocation Graph) عقد عمليات وموارد وأسهم طلب ومنح؛ حلقة فيه مع مورد أحادي النسخة تعني جمودًا مؤكدًا. مع نسخ متعددة الحلقة اشتباه يحتاج تحليلًا أعمق. أدوات تفريغ الخيوط ترسم هذه الحلقة عمليًا عند تعليق خادم.",
      "الوقاية العملية الأشهر: ترتيب أقفال عالمي ثابت — كل الخيوط تقفل بنفس الترتيب فلا حلقة. بدائل: اقفل الكل دفعة واحدة، أو مهلة مع تراجع وإعادة محاولة بتراجع عشوائي، أو قفل واحد خشن عند البساطة. التجنب بخوارزمية المصرفي (Banker's Algorithm) يمنح فقط إن بقيت حالة آمنة يستطيع فيها الجميع الانتهاء بترتيب ما، لكنه يحتاج معرفة طلبات قصوى مسبقًا فنادر عمليًا خارج أنظمة مغلقة.",
      "حيث الوقاية مكلفة، كشف واسترداد: قواعد البيانات تراقب رسم انتظار المعاملات وتقتل ضحية بتراجعها (Rollback) عند حلقة، والعميل يعيد المحاولة. اختيار الضحية بأقل كلفة تراجع وأقل تقدم ضائع. أنظمة التشغيل العامة غالبًا تتجاهل الجمود (خوارزمية النعامة) تاركة للمشغل قتل عملية، لأن كشفًا شاملًا مكلف ونادر الحاجة.",
    ],
    explanationEn: [
      "Classic deadlock: a thread holds lock A awaiting B, another holds B awaiting A; nobody advances or retreats. Coffman's four conditions are jointly necessary: mutual exclusion (unshareable resources), hold and wait (holding while requesting more), no preemption (no forcible seizure), and circular wait (a waiting ring). Breaking any one prevents deadlock.",
      "A resource-allocation graph has process and resource nodes with request and assignment edges; a cycle with single-instance resources means certain deadlock. With multiple instances a cycle is suspicion needing deeper analysis. Thread-dump tools draw this ring practically when a server hangs.",
      "The most practical prevention: a fixed global lock ordering—all threads lock in the same order, so no ring. Alternatives: lock all at once, timeout with backoff and randomized retry, or one coarse lock when simple. Banker's avoidance grants only if a safe state remains where all can finish in some order, but needs maximum claims known ahead, so it is rare outside closed systems.",
      "Where prevention is costly, detection and recovery: databases monitor transaction wait graphs and kill a victim by rollback on a cycle; the client retries. Victim choice minimizes rollback cost and lost progress. General operating systems often ignore deadlock (ostrich algorithm) leaving operators to kill a process, because comprehensive detection is costly and rarely needed.",
    ],
    sections: [
      {
        title: {
          ar: "ترتيب الأقفال يكسر الحلقة",
          en: "Lock ordering breaks the ring",
        },
        paragraphs: {
          ar: [
            "تحويل رصيد بين حسابين يقفل الحسابين دائمًا بترتيب معرّف تصاعدي مهما كان اتجاه التحويل، فلا يمسك خيطان كلٌّ واحدًا وينتظر الآخر. وثّق الترتيب في الكود واجعله قابلًا للفحص: قفل برقم مستوى ورفض قفل أدنى أثناء مسك أعلى في التطوير.",
            "عند تعذر ترتيب طبيعي — أقفال تكتشف ديناميكيًا — مهلة قفل مع تحرير الكل وإعادة محاولة بتراجع عشوائي تكسر الحلقة احتماليًا، مع حد محاولات وتنبيه عند التكرار.",
          ],
          en: [
            "Transferring between two accounts always locks them in ascending ID order regardless of transfer direction, so two threads never each hold one awaiting the other. Document the order in code and make it checkable: numbered lock levels, rejecting lower locks while holding higher in development.",
            "When natural ordering is impossible—dynamically discovered locks—lock timeout releasing all and retrying with randomized backoff breaks rings probabilistically, with attempt limits and alerting on repetition.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import threading\nlocks={1:threading.Lock(),2:threading.Lock()}\ndef transfer(a,b,amount):\n    first,second=sorted([a,b])  # global order breaks circular wait\n    with locks[first]:\n        with locks[second]:\n            print(f'transfer {amount} {a}->{b}')\ntransfer(2,1,50); transfer(1,2,30)",
          explanation: {
            ar: "ترتيب معرّف ثابت يجعل الاتجاهين آمنين.",
            en: "Fixed ID order makes both directions safe.",
          },
          expectedOutput: "transfer 50 2->1\ntransfer 30 1->2",
        },
        table: {
          title: {
            ar: "قرار: أي استراتيجية جمود؟",
            en: "Decision: which deadlock strategy?",
          },
          headers: {
            ar: ["السياق", "الاستراتيجية", "السبب"],
            en: ["Context", "Strategy", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أقفال معروفة ثابتة",
                "ترتيب عالمي",
                "وقاية رخيصة مؤكدة",
              ],
              cellsEn: [
                "Known fixed locks",
                "Global ordering",
                "Cheap certain prevention",
              ],
            },
            {
              cellsAr: [
                "معاملات قاعدة بيانات",
                "كشف وقتل ضحية",
                "تراجع مدمج أصلًا",
              ],
              cellsEn: [
                "Database transactions",
                "Detect and kill victim",
                "Rollback already built in",
              ],
            },
            {
              cellsAr: [
                "موارد ديناميكية نادرة",
                "مهلة وتراجع عشوائي",
                "بساطة واحتمال كافٍ",
              ],
              cellsEn: [
                "Rare dynamic resources",
                "Timeout randomized backoff",
                "Simplicity, sufficient probability",
              ],
            },
            {
              cellsAr: [
                "نظام مغلق بطلبات معروفة",
                "مصرفي تجنب",
                "أمان مضمون بمعرفة مسبقة",
              ],
              cellsEn: [
                "Closed system, known claims",
                "Banker's avoidance",
                "Guaranteed safety with prior knowledge",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خوارزمية المصرفي وحالة الأمان",
          en: "Banker's algorithm and safe state",
        },
        paragraphs: {
          ar: [
            "مصرفي يمنح قروضًا فقط إن بقي قادرًا على إرضاء كل عميل بترتيب ما بموارده الحالية. حالة آمنة ليست غياب جمود حالي فقط، بل وجود ترتيب انتهاء كامل للجميع. طلب يجعل الحالة غير آمنة يؤجل حتى لو الموارد متاحة الآن.",
            "عمليًا الطلبات القصوى مجهولة ومتغيرة في الأنظمة المفتوحة، فتبقى الخوارزمية أداة تعليمية وتصميمية لأنظمة مغلقة كأجهزة مضمّنة بمهام ثابتة.",
          ],
          en: [
            "A banker lends only if still able to satisfy every client in some order with current resources. A safe state is not merely no current deadlock, but existence of a full finishing order for all. A request making state unsafe is deferred even if resources are currently free.",
            "Practically maximum claims are unknown and changing in open systems, so the algorithm remains a teaching/design tool for closed systems like embedded devices with fixed tasks.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Safe-state check sketch: can everyone finish in some order?\navailable=3; needs=[2,4,1]  # remaining needs of 3 processes\norder=[]; pool=available; pending=list(enumerate(needs))\nwhile pending:\n    progressed=False\n    for i,need in list(pending):\n        if need<=pool:\n            order.append(i); pool+=need; pending.remove((i,need)); progressed=True\n    if not progressed: break\nprint('safe order:', order if not pending else 'UNSAFE')",
          explanation: {
            ar: "ترتيب انتهاء ممكن يعني حالة آمنة.",
            en: "A possible finishing order means safe state.",
          },
          expectedOutput: "safe order: [0, 1, 2]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: آمن لا يعني سريعًا",
            en: "Note: safe does not mean fast",
          },
          body: {
            ar: "تأجيل منح آمن قد يترك موارد خاملة؛ الأمان مقايضة ضد الاستغلال.",
            en: "Deferring for safety may idle resources; safety trades against utilization.",
          },
        },
      },
      {
        title: {
          ar: "جمود قواعد البيانات عمليًا",
          en: "Database deadlock in practice",
        },
        paragraphs: {
          ar: [
            "معاملتان تحدثان صفين بترتيب معاكس: كل تمسك قفل صف وتنتظر الآخر. محرك قاعدة البيانات يكشف الحلقة خلال ثوانٍ ويقتل ضحية بخطأ جمود صريح، والتطبيق الصحيح يعيد المعاملة كاملة بمحاولات محدودة وتراجع. ترتيب تحديث ثابت عبر التطبيق يقلل الحدوث أصلًا.",
            "معاملات قصيرة وتمس صفوفًا بترتيب ثابت وفهارس تقلل مسحًا وقفلًا واسعًا: وقاية تشغيلية تخفض الجمود من يومي إلى نادر.",
          ],
          en: [
            "Two transactions update two rows in opposite order: each holds one row lock awaiting the other. The database engine detects the cycle within seconds and kills a victim with an explicit deadlock error; a correct application retries the whole transaction with bounded attempts and backoff. Consistent update ordering across the app reduces occurrence at source.",
            "Short transactions touching rows in fixed order with indexes reducing scans and wide locking: operational prevention cutting deadlock from daily to rare.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Victim transaction receives deadlock error; app retries whole unit\nBEGIN;\nUPDATE accounts SET balance=balance-50 WHERE id=1;\nUPDATE accounts SET balance=balance+50 WHERE id=2;  -- fixed id order\nCOMMIT;",
          explanation: {
            ar: "ترتيب معرّف ثابت في كل تحويل يمنع الحلقة.",
            en: "Fixed ID order in every transfer prevents the ring.",
          },
          expectedOutput: "COMMIT",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إعادة محاولة بلا حد أو تراجع",
            en: "Warning: retry without limit or backoff",
          },
          body: {
            ar: "إعادة فورية جماعية تعيد خلق الجمود والازدحام؛ تراجع عشوائي متصاعد وحد محاولات وتنبيه.",
            en: "Immediate mass retry recreates deadlock and congestion; randomized escalating backoff, attempt cap, alerting.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أقفال بترتيب حسب اتجاه العملية",
          en: "Mistake: locking in operation-direction order",
        },
        body: {
          ar: "تحويل ذهابًا وإيابًا يقفل بترتيبين معاكسين فيصنع حلقة؛ رتب بالمعرّف دائمًا.",
          en: "Transfers both ways lock in opposite orders creating a ring; always order by ID.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين جمود وبطء",
          en: "Mistake: confusing deadlock with slowness",
        },
        body: {
          ar: "البطء تقدم بطيء؛ الجمود صفر تقدم دائري. تفريغ خيوط يفرّق بينهما.",
          en: "Slowness is slow progress; deadlock is zero circular progress. A thread dump distinguishes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قتل عملية عشوائيًا عند تعليق",
          en: "Mistake: killing a random process on hang",
        },
        body: {
          ar: "اقتل طرف حلقة موثقة بتفريغ، لا أثقل عملية ظاهريًا؛ قد تكون ضحية لا سببًا.",
          en: "Kill a documented ring member from a dump, not the heaviest-looking process; it may be victim not cause.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: اكسر الحلقة", en: "Exercise: break the ring" },
        prompt: {
          ar: "خيطان يقفلان ملفين بترتيبين معاكسين. أعد كتابة النمط بترتيب عالمي واشرح أي شرط كوفمان كسرت.",
          en: "Two threads lock two files in opposite orders. Rewrite with global ordering and name the Coffman condition broken.",
        },
        requirements: {
          ar: ["ترتيب ثابت موثق.", "تسمية شرط الانتظار الدائري."],
          en: ["Fixed documented order.", "Name circular-wait condition."],
        },
        hint: {
          ar: "رتب بأسماء الملفات أبجديًا دائمًا.",
          en: "Order by filename alphabetically always.",
        },
        solution: {
          language: "python",
          code: "import threading\nlocks={'a.log':threading.Lock(),'b.log':threading.Lock()}\ndef work(names):\n    for n in sorted(names): locks[n].acquire()\n    print('locked', sorted(names))\n    for n in sorted(names): locks[n].release()\nwork(['b.log','a.log'])  # circular wait broken by ordering",
          explanation: {
            ar: "ترتيب أبجدي ثابت يكسر الانتظار الدائري.",
            en: "Fixed alphabetical order breaks circular wait.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كشف حلقة برسم",
          en: "Exercise: detect a cycle in a graph",
        },
        prompt: {
          ar: "اكتب كاشف حلقة بسيطًا لرسم انتظار: P1→P2، P2→P3، P3→P1، P4→P2. اطبع إن وجد جمود ومن أطرافه.",
          en: "Write a simple cycle detector for wait graph P1→P2, P2→P3, P3→P1, P4→P2. Print deadlock presence and members.",
        },
        requirements: {
          ar: ["كشف حلقة ثلاثية.", "استبعاد P4 من الحلقة."],
          en: ["Detect the 3-cycle.", "Exclude P4 from cycle."],
        },
        hint: {
          ar: "تتبع مسارًا بزيارات حالية DFS.",
          en: "Track current path with DFS.",
        },
        solution: {
          language: "python",
          code: "graph={'P1':'P2','P2':'P3','P3':'P1','P4':'P2'}\nfor start in graph:\n    seen=[]; node=start\n    while node not in seen and node in graph:\n        seen.append(node); node=graph[node]\n    if node in seen:\n        print('deadlock cycle:', seen[seen.index(node):]); break",
          explanation: {
            ar: "الحلقة P1-P2-P3 وP4 منتظر خارجها.",
            en: "Cycle P1-P2-P3; P4 waits outside it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الجمود حلقة انتظار بشروط كوفمان الأربعة معًا.",
      "كسر أي شرط يمنعه؛ ترتيب الأقفال أشهر كسر.",
      "المصرفي يتجنب بحالة آمنة لكنه يحتاج طلبات معروفة.",
      "قواعد البيانات تكشف وتقتل ضحية؛ التطبيق يعيد.",
      "تفريغ الخيوط يوثق الحلقة قبل أي قتل.",
    ],
    takeawaysEn: [
      "Deadlock is a waiting ring with Coffman's four conditions together.",
      "Breaking any condition prevents it; lock ordering is the famous break.",
      "Banker's avoids via safe state but needs known claims.",
      "Databases detect and kill a victim; the app retries.",
      "Thread dumps document the ring before any kill.",
    ],
    glossary: [
      {
        term: "الجمود (Deadlock)",
        definition: {
          ar: "توقف دائري كل طرف ينتظر موردًا بيد التالي.",
          en: "Circular standstill, each awaiting a resource held by the next.",
        },
      },
      {
        term: "الانتظار الدائري (Circular Wait)",
        definition: {
          ar: "حلقة عمليات كل تنتظر ما يمسكه التالي.",
          en: "Ring of processes each awaiting what the next holds.",
        },
      },
      {
        term: "حالة الأمان (Safe State)",
        definition: {
          ar: "وجود ترتيب انتهاء كامل لكل العمليات.",
          en: "Existence of a full finishing order for all processes.",
        },
      },
      {
        term: "الضحية (Victim)",
        definition: {
          ar: "عملية تُقتل أو تتراجع لكسر جمود.",
          en: "Process killed or rolled back to break deadlock.",
        },
      },
      {
        term: "الشيخوخة (Aging)",
        definition: {
          ar: "رفع أولوية المنتظر تدريجيًا ضد المجاعة.",
          en: "Gradually raising waiter priority against starvation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Coffman: break one, prevent deadlock\nconditions=['mutual exclusion','hold and wait','no preemption','circular wait']\nprint('break any of:', conditions)",
    quiz: [
      {
        questionAr: "أي شرط يكسره ترتيب الأقفال العالمي؟",
        questionEn: "Which condition does global lock ordering break?",
        optionsAr: [
          "الانتظار الدائري",
          "الاستبعاد المتبادل",
          "لا الاستباق",
          "الاحتفاظ والانتظار",
        ],
        optionsEn: [
          "Circular wait",
          "Mutual exclusion",
          "No preemption",
          "Hold and wait",
        ],
        answer: 0,
        explanationAr: "ترتيب واحد يمنع تشكل حلقة انتظار.",
        explanationEn: "One order prevents a waiting ring forming.",
      },
      {
        questionAr: "معاملتا قاعدة بيانات بجمود، التصرف الصحيح للتطبيق؟",
        questionEn: "Two DB transactions deadlock; correct app behaviour?",
        optionsAr: [
          "تجاهل الخطأ",
          "إعادة المعاملة الضحية كاملة بتراجع محدود",
          "قتل قاعدة البيانات",
          "إعادة السطر الفاشل فقط",
        ],
        optionsEn: [
          "Ignore error",
          "Retry whole victim transaction with bounded backoff",
          "Kill the database",
          "Retry only failed line",
        ],
        answer: 1,
        explanationAr: "التراجع ألغى المعاملة كلها؛ تعاد وحدة كاملة.",
        explanationEn: "Rollback undid the whole transaction; retry as a unit.",
      },
      {
        questionAr: "حالة آمنة عند المصرفي تعني؟",
        questionEn: "A banker's safe state means?",
        optionsAr: [
          "لا جمود الآن فقط",
          "موارد فارغة تمامًا",
          "وجود ترتيب انتهاء كامل للجميع",
          "أولويات متساوية",
        ],
        optionsEn: [
          "No deadlock now only",
          "Resources completely free",
          "A full finishing order exists for all",
          "Equal priorities",
        ],
        answer: 2,
        explanationAr: "الأمان مستقبلي: ترتيب إرضاء كامل ممكن.",
        explanationEn:
          "Safety is future-facing: a complete satisfaction order exists.",
      },
      {
        questionAr: "خادم معلّق بلا تقدم ومعالج خامل. أول تشخيص؟",
        questionEn: "Hung server, no progress, idle CPU. First diagnostic?",
        optionsAr: [
          "زيادة ذاكرة",
          "إعادة تشغيل فورية",
          "حذف سجلات",
          "تفريغ خيوط لبحث حلقة انتظار",
        ],
        optionsEn: [
          "Add memory",
          "Immediate restart",
          "Delete logs",
          "Thread dump seeking a waiting ring",
        ],
        answer: 3,
        explanationAr: "خمول مع تعليق يصرخ جمودًا أو انتظارًا دائريًا.",
        explanationEn: "Idle plus hang screams deadlock or circular waiting.",
      },
    ],
  },
  {
    slug: "memory-management-address-spaces",
    titleAr:
      "إدارة الذاكرة ومساحات العناوين (Memory Management): عزل وتخصيص وتفتت",
    titleEn:
      "Memory management and address spaces: isolation, allocation, fragmentation",
    summaryAr:
      "كيف تقسم النواة RAM بين عمليات لا تثق ببعضها؟ عناوين افتراضية ومادية، ربط العناوين، تخصيص متجاور وتقسيمات، تفتت داخلي وخارجي، تجزئة (Segmentation)، وحدود حماية. أساس يمهد للترحيل والذاكرة الافتراضية.",
    summaryEn:
      "How does the kernel divide RAM among mutually distrusting processes? Virtual and physical addresses, address binding, contiguous allocation and partitions, internal and external fragmentation, segmentation, and protection bounds—groundwork for paging and virtual memory.",
    duration: "60 دقيقة",
    source: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    prerequisitesAr: ["مساحة عناوين العملية أقسامًا.", "فكرة عنوان ذاكرة رقمي."],
    prerequisitesEn: [
      "Process address space sections.",
      "Numeric memory address idea.",
    ],
    objectivesAr: [
      "التمييز بين عنوان افتراضي ومادي ودور الترجمة.",
      "شرح ربط العناوين زمن ترجمة وتحميل وتنفيذ.",
      "مقارنة تخصيص أول مناسب وأفضل مناسب وأسوأ مناسب.",
      "تمييز تفتت داخلي عن خارجي وعلاجهما.",
      "شرح التجزئة وحدود القاعدة والحد.",
    ],
    objectivesEn: [
      "Distinguish virtual and physical addresses and translation's role.",
      "Explain address binding at compile, load, and execution time.",
      "Compare first-fit, best-fit, worst-fit allocation.",
      "Distinguish internal from external fragmentation and cures.",
      "Explain segmentation and base/limit bounds.",
    ],
    explanationAr: [
      "كل عملية ترى مساحة عناوين افتراضية (Virtual Address Space) خاصة تبدأ قرب الصفر، بينما تسكن بياناتها فعليًا عناوين مادية (Physical) متناثرة في RAM. ترجمة العناوين عتاديًا عند كل وصول تمنح عزلًا: عنوان افتراضي لعملية لا يترجم أبدًا لذاكرة أخرى، ونقل عملية في RAM لا يغير عناوينها الظاهرة. هذا الوهم الخاص أساس الحماية والمشاركة المضبوطة.",
      "ربط العناوين (Address Binding) متى تثبت العناوين النهائية: زمن ترجمة لمواقع ثابتة هشة، زمن تحميل بإزاحة واحدة، أو زمن تنفيذ بترجمة ديناميكية لكل وصول — وهو الحديث لأنه يسمح بالنقل والتبديل والمشاركة. سجلا قاعدة وحد (Base/Limit) أبسط ترجمة: عنوان مادي = قاعدة + افتراضي بشرط أقل من الحد، وإلا استثناء حماية.",
      "تخصيص متجاور قديم يقسم RAM تقسيمات ثابتة أو ديناميكية بثقوب حرة؛ اختيار ثقب بأول مناسب سريع، أفضل مناسب يقلل بقايا صغيرة لكنه يبطئ ويفتت، أسوأ مناسب يترك بقايا كبيرة قابلة للاستخدام. التفتت الخارجي (External Fragmentation) ذاكرة حرة كافية مجموعًا لا متجاورة لطلب كبير؛ الداخلي (Internal) هدر داخل كتلة مخصصة أكبر من الحاجة. الضغط (Compaction) ينقل الكتل لتجميع الحر لكنه مكلف ويوقف العمليات.",
      "التجزئة (Segmentation) تقسم مساحة العملية مقاطع منطقية — نص وبيانات ومكدس وكومة — لكل قاعدة وحد وأذونات، فتشارك النص وتمنع تنفيذ البيانات. لكن مقاطع متغيرة الأحجام تعيد التفتت الخارجي. الحل الذي انتصر: ترحيل (Paging) كتل ثابتة صغيرة يلغي التفتت الخارجي ويبسط التخصيص، وهو درسنا التالي.",
    ],
    explanationEn: [
      "Each process sees a private virtual address space starting near zero, while its data physically resides scattered in RAM. Hardware translation on every access grants isolation: one process's virtual address never translates to another's memory, and moving a process in RAM does not change its visible addresses. This private illusion underlies protection and controlled sharing.",
      "Address binding is when final addresses fix: compile time for fragile fixed locations, load time with one relocation, or execution time with dynamic translation per access—the modern way enabling movement, swapping, and sharing. Base/limit registers are the simplest translation: physical = base + virtual provided virtual < limit, else a protection exception.",
      "Old contiguous allocation divides RAM into fixed or dynamic partitions with free holes; choosing a hole by first-fit is fast, best-fit reduces small leftovers but slows and fragments, worst-fit leaves large usable remainders. External fragmentation is enough total free memory but not contiguous for a large request; internal is waste inside an oversized allocated block. Compaction moves blocks to gather free space but is costly and pauses processes.",
      "Segmentation divides a process space into logical segments—text, data, stack, heap—each with base, limit, and permissions, sharing text and preventing data execution. But variable-sized segments reintroduce external fragmentation. The winning solution: paging in small fixed blocks eliminating external fragmentation and simplifying allocation—our next lesson.",
    ],
    sections: [
      {
        title: {
          ar: "قاعدة وحد: حماية بسيطة",
          en: "Base and limit: simple protection",
        },
        paragraphs: {
          ar: [
            "عملية بقاعدة 100000 وحد 50000 تستطيع عناوين افتراضية 0 إلى 49999 تترجم ماديًا 100000 إلى 149999؛ عنوان 60000 يتجاوز الحد فيطلق استثناء وتنهي النواة العملية أو ترسل إشارة خطأ تجزئة (Segmentation Fault). كل وصول يفحص عتاديًا بلا كلفة برمجية.",
            "بساطة النموذج قصوره: مساحة واحدة متجاورة لا تسمح بكومة ومكدس ينموان باتجاهين وفراغ بينهما بلا هدر، ولا مشاركة دقيقة لأجزاء. التجزئة ثم الترحيل عمّما الفكرة.",
          ],
          en: [
            "A process with base 100000 and limit 50000 can use virtual 0–49999 translating to physical 100000–149999; address 60000 exceeds the limit, raising an exception and the kernel terminates the process or signals segmentation fault. Every access is hardware-checked at no software cost.",
            "The model's simplicity is its limit: one contiguous space cannot let heap and stack grow toward each other with free space between without waste, nor share parts finely. Segmentation then paging generalized the idea.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def translate(va, base=100000, limit=50000):\n    if va >= limit: return 'SEGFAULT: beyond limit'\n    return base + va\nprint(translate(1200), translate(60000))",
          explanation: {
            ar: "ترجمة وفحص حد عند كل وصول.",
            en: "Translation and limit check on every access.",
          },
          expectedOutput: "101200 SEGFAULT: beyond limit",
        },
        table: {
          title: {
            ar: "قرار: استراتيجية تخصيص ثقوب؟",
            en: "Decision: hole allocation strategy?",
          },
          headers: {
            ar: ["الاستراتيجية", "المزية", "العيب"],
            en: ["Strategy", "Advantage", "Drawback"],
          },
          rows: [
            {
              cellsAr: ["أول مناسب", "سرعة بحث", "تفتت أمامي"],
              cellsEn: ["First-fit", "Search speed", "Front fragmentation"],
            },
            {
              cellsAr: ["أفضل مناسب", "بقايا صغيرة", "بحث كامل وتفتت دقيق"],
              cellsEn: [
                "Best-fit",
                "Small leftovers",
                "Full search, fine fragmentation",
              ],
            },
            {
              cellsAr: [
                "أسوأ مناسب",
                "بقايا قابلة للاستخدام",
                "يستهلك الثقوب الكبيرة",
              ],
              cellsEn: [
                "Worst-fit",
                "Usable remainders",
                "Consumes large holes",
              ],
            },
            {
              cellsAr: ["ترحيل ثابت", "لا تفتت خارجي", "تفتت داخلي صغير"],
              cellsEn: [
                "Fixed paging",
                "No external fragmentation",
                "Small internal fragmentation",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التفتت بنوعيه وقياسه",
          en: "Fragmentation of both kinds, measured",
        },
        paragraphs: {
          ar: [
            "ذاكرة حرة 100MB في عشرين ثقبًا 5MB لا تلبي طلب 8MB رغم كفاية المجموع: تفتت خارجي. كتلة مخصصة 4KB لطلب 3.1KB تهدر 0.9KB داخليًا. أنظمة حديثة تقبل تفتتًا داخليًا صغيرًا بصفحات 4KB مقابل إلغاء الخارجي وتبسيط الإدارة.",
            "مخصصات ذاكرة برمجية كـmalloc تطبق نفس الأفكار داخل كومة العملية: قوائم حرة بأحجام، دمج ثقوب مجاورة، وساحات منفصلة للخيوط ضد التنافس. تسرب ذاكرة تطبيق يظهر كومة تنمو بلا عودة للنظام.",
          ],
          en: [
            "Free memory 100MB in twenty 5MB holes cannot serve an 8MB request despite sufficient total: external fragmentation. A 4KB block allocated for a 3.1KB request wastes 0.9KB internally. Modern systems accept small internal fragmentation with 4KB pages in exchange for eliminating external and simplifying management.",
            "Program allocators like malloc apply the same ideas inside the process heap: free lists by size, coalescing adjacent holes, separate arenas per thread against contention. An application memory leak appears as a heap growing without returning to the system.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "holes=[5,5,5,5]  # MB free holes\nprint('total free MB:', sum(holes), '| largest hole:', max(holes))\nprint('8MB request fits?', max(holes)>=8)  # external fragmentation",
          explanation: {
            ar: "مجموع كافٍ وثقب أكبر غير كافٍ: تفتت خارجي.",
            en: "Sufficient total, largest hole insufficient: external fragmentation.",
          },
          expectedOutput: "total free MB: 20 | largest hole: 5\n8MB request fits? False",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راقب RSS لا الافتراضي",
            en: "Tip: watch RSS, not virtual size",
          },
          body: {
            ar: "حجم افتراضي ضخم قد يكون حجزًا غير ملموس؛ الذاكرة المقيمة RSS هي الاستهلاك الفعلي من RAM.",
            en: "Huge virtual size may be untouched reservation; resident set size RSS is actual RAM consumption.",
          },
        },
      },
      {
        title: {
          ar: "مشاركة مضبوطة بين مساحات",
          en: "Controlled sharing between spaces",
        },
        paragraphs: {
          ar: [
            "العزل لا يعني انقطاعًا: مكتبات مشتركة تُرسم في مساحات عمليات كثيرة من نفس الصفحات المادية للقراءة، وذاكرة مشتركة صريحة تصل مساحتين بمنطقة واحدة للتواصل السريع، وملفات مرسومة بالذاكرة (mmap) تجعل ملفًا جزءًا من المساحة. كل مشاركة بقرار نواة وأذونات صفحات دقيقة.",
            "نسخ-عند-الكتابة يجعل مشاركة fork رخيصة: صفحات مشتركة للقراءة حتى كتابة فتنسخ المكتوبة. نفس الآلية تخدم لقطات قواعد بيانات وحاويات بطبقات صور مشتركة.",
          ],
          en: [
            "Isolation does not mean disconnection: shared libraries map into many process spaces from the same physical pages read-only, explicit shared memory joins two spaces with one region for fast communication, and memory-mapped files (mmap) make a file part of the space. Every sharing is a kernel decision with fine page permissions.",
            "Copy-on-write makes fork sharing cheap: pages shared read-only until a write copies the written one. The same mechanism serves database snapshots and containers with shared image layers.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "grep -E 'VmRSS|VmSize' /proc/self/status\n# VmSize: reserved virtual, VmRSS: actually resident in RAM",
          explanation: {
            ar: "فرق الحجز الافتراضي عن الاستهلاك المقيم.",
            en: "Difference between virtual reservation and resident consumption.",
          },
          expectedOutput: "VmSize:   10240 kB",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ذاكرة مشتركة بلا مزامنة سباق",
            en: "Warning: shared memory without synchronization is a race",
          },
          body: {
            ar: "أسرع IPC وأخطرها: مشاركة بلا أقفال أو ذرية تفسد بصمت؛ عاملها كخيوط تمامًا.",
            en: "Fastest and most dangerous IPC: sharing without locks or atomics corrupts silently; treat it exactly like threads.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عنوان افتراضي صفر يعني ذاكرة مادية صفر",
          en: "Mistake: virtual zero means physical zero",
        },
        body: {
          ar: "الافتراضي يترجم لمادي مختلف لكل عملية؛ صفر افتراضي غالبًا غير مرسوم أصلًا لاصطياد مؤشرات فارغة.",
          en: "Virtual translates to different physical per process; virtual zero is usually unmapped to catch null pointers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ذاكرة حرة كثيرة تعني طلبًا كبيرًا سينجح",
          en: "Mistake: much free memory means a large request succeeds",
        },
        body: {
          ar: "مع تفتت خارجي أو حدود مساحة قد يفشل رغم مجموع حر كافٍ.",
          en: "With external fragmentation or space limits it may fail despite sufficient free total.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحرير ذاكرة يعيدها فورًا للنظام دائمًا",
          en: "Mistake: freeing memory always returns it to the system immediately",
        },
        body: {
          ar: "المخصص قد يحتفظ بها في كومة العملية لطلبات قادمة؛ RSS لا ينخفض فورًا بالضرورة.",
          en: "The allocator may keep it in the process heap for future requests; RSS need not drop immediately.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ترجمة قاعدة وحد",
          en: "Exercise: base-limit translation",
        },
        prompt: {
          ar: "عملية قاعدة 200000 وحد 80000. ترجم عناوين افتراضية 0 و79999 و80000 وحدد المشروع.",
          en: "Process base 200000, limit 80000. Translate virtual addresses 0, 79999, 80000 and mark legality.",
        },
        requirements: {
          ar: ["ثلاث ترجمات/رفض صحيح.", "شرط الحد أصغر لا أصغر أو يساوي."],
          en: [
            "Three correct translations/rejection.",
            "Limit condition is strictly less.",
          ],
        },
        hint: {
          ar: "الحد حجم لا آخر عنوان صالح.",
          en: "Limit is size, not last valid address.",
        },
        solution: {
          language: "python",
          code: "base,limit=200000,80000\nfor va in [0,79999,80000]:\n    print(va, base+va if va<limit else 'FAULT')",
          explanation: {
            ar: "80000 يساوي الحد فيتجاوز المساحة.",
            en: "80000 equals limit, exceeding the space.",
          },
        },
      },
      {
        title: { ar: "تمرين: اختيار ثقب", en: "Exercise: hole choice" },
        prompt: {
          ar: "ثقوب حرة بأحجام 100،500،200،300 وطلب 212. أي ثقب يختار أول مناسب وأفضل مناسب وأسوأ مناسب؟",
          en: "Free holes 100,500,200,300 and request 212. Which hole do first-fit, best-fit, worst-fit choose?",
        },
        requirements: {
          ar: ["ثلاثة اختيارات صحيحة.", "بقايا كل اختيار."],
          en: ["Three correct choices.", "Leftover of each."],
        },
        hint: {
          ar: "أفضل مناسب أصغر ثقب يكفي.",
          en: "Best-fit is smallest sufficient hole.",
        },
        solution: {
          language: "python",
          code: "holes=[100,500,200,300]; req=212\nfit=[h for h in holes if h>=req]\nprint('first',fit[0],'best',min(fit),'worst',max(fit))",
          explanation: {
            ar: "أول 500، أفضل 300، أسوأ 500 هنا.",
            en: "First 500, best 300, worst 500 here.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عناوين افتراضية خاصة تترجم لمادية متناثرة بعزل عتادي.",
      "ربط زمن التنفيذ يسمح بالنقل والمشاركة والحماية.",
      "تفتت خارجي مجموع كافٍ بلا تجاور؛ داخلي هدر داخل كتلة.",
      "تجزئة مقاطع منطقية بأذونات لكنها تعيد التفتت.",
      "ترحيل ثابت الحجم هو الحل المنتصر التالي.",
    ],
    takeawaysEn: [
      "Private virtual addresses translate to scattered physical with hardware isolation.",
      "Execution-time binding enables movement, sharing, protection.",
      "External fragmentation: enough total, no contiguity; internal: waste inside a block.",
      "Segmentation gives logical segments with permissions but reintroduces fragmentation.",
      "Fixed-size paging is the winning solution next.",
    ],
    glossary: [
      {
        term: "العنوان الافتراضي (Virtual Address)",
        definition: {
          ar: "عنوان تراه العملية في مساحتها الخاصة.",
          en: "Address a process sees in its private space.",
        },
      },
      {
        term: "العنوان المادي (Physical Address)",
        definition: {
          ar: "موقع فعلي في RAM بعد الترجمة.",
          en: "Actual RAM location after translation.",
        },
      },
      {
        term: "التفتت الخارجي (External Fragmentation)",
        definition: {
          ar: "حر كافٍ مجموعًا متناثر ثقوبًا صغيرة.",
          en: "Enough free total scattered in small holes.",
        },
      },
      {
        term: "التفتت الداخلي (Internal Fragmentation)",
        definition: {
          ar: "هدر داخل كتلة مخصصة أكبر من الحاجة.",
          en: "Waste inside an oversized allocated block.",
        },
      },
      {
        term: "التجزئة (Segmentation)",
        definition: {
          ar: "تقسيم المساحة مقاطع منطقية بقاعدة وحد وأذونات.",
          en: "Dividing space into logical segments with base, limit, permissions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Every process sees its own address 0\nprint('process A va 0 -> pa 500000')\nprint('process B va 0 -> pa 900000  (isolation)')",
    quiz: [
      {
        questionAr: "عمليتان تستخدمان عنوانًا افتراضيًا 1000 نفسه. النتيجة؟",
        questionEn: "Two processes use the same virtual address 1000. Result?",
        optionsAr: [
          "يترجم كل لذاكرة مادية مختلفة بعزل",
          "يتشاركان الذاكرة حتمًا",
          "خطأ فوري",
          "إحداهما تنتظر",
        ],
        optionsEn: [
          "Each translates to different physical memory, isolated",
          "They necessarily share memory",
          "Immediate error",
          "One waits",
        ],
        answer: 0,
        explanationAr: "مساحات خاصة تترجم منفصلة.",
        explanationEn: "Private spaces translate separately.",
      },
      {
        questionAr: "ذاكرة حرة 50MB بثقوب 5MB وطلب 10MB متجاور يفشل. الظاهرة؟",
        questionEn:
          "Free 50MB in 5MB holes, contiguous 10MB request fails. Phenomenon?",
        optionsAr: ["تفتت داخلي", "تفتت خارجي", "تسرب", "جمود"],
        optionsEn: [
          "Internal fragmentation",
          "External fragmentation",
          "Leak",
          "Deadlock",
        ],
        answer: 1,
        explanationAr: "مجموع كافٍ بلا تجاور كافٍ.",
        explanationEn: "Enough total without sufficient contiguity.",
      },
      {
        questionAr: "كتلة 4KB لطلب 3KB تهدر 1KB. نوع الهدر؟",
        questionEn: "A 4KB block for a 3KB request wastes 1KB. Waste type?",
        optionsAr: ["خارجي", "مشاركة", "داخلي", "ترجمة"],
        optionsEn: ["External", "Sharing", "Internal", "Translation"],
        answer: 2,
        explanationAr: "هدر داخل الكتلة المخصصة نفسها.",
        explanationEn: "Waste inside the allocated block itself.",
      },
      {
        questionAr: "ربط عناوين زمن التنفيذ يتيح أساسًا؟",
        questionEn: "Execution-time address binding mainly enables?",
        optionsAr: [
          "سرعة ترجمة كود",
          "ذاكرة أكبر ماديًا",
          "إلغاء النواة",
          "نقل العملية ومشاركة وحماية ديناميكية",
        ],
        optionsEn: [
          "Faster compilation",
          "Physically larger memory",
          "Removing the kernel",
          "Process movement, sharing, dynamic protection",
        ],
        answer: 3,
        explanationAr: "ترجمة كل وصول تحرر الموقع والمشاركة.",
        explanationEn: "Per-access translation frees location and sharing.",
      },
    ],
  },
  {
    slug: "paging-tlb-page-tables",
    titleAr:
      "الترحيل وجداول الصفحات وTLB (Paging, Page Tables & TLB): ذاكرة بلا تجاور",
    titleEn: "Paging, page tables, and TLB: memory without contiguity",
    summaryAr:
      "الترحيل (Paging) يقسم الافتراضي صفحات والمادي إطارات ثابتة 4KB عادة، وجداول صفحات متعددة المستويات تترجم، وTLB يخزن الترجمات الساخنة. ندرس حساب العناوين، أذونات الصفحات، جداول معكوسة، صفحات ضخمة، وكلفة خطأ الصفحة.",
    summaryEn:
      "Paging divides virtual space into pages and physical into frames, typically 4KB; multilevel page tables translate, and the TLB caches hot translations. We study address calculation, page permissions, inverted tables, huge pages, and page-fault cost.",
    duration: "70 دقيقة",
    source: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    prerequisitesAr: ["عناوين افتراضية ومادية وتفتت."],
    prerequisitesEn: ["Virtual/physical addresses and fragmentation."],
    objectivesAr: [
      "حساب رقم صفحة وإزاحة من عنوان افتراضي.",
      "تتبع ترجمة عبر جدول صفحات متعدد المستويات.",
      "شرح TLB وإصابة وإخفاق وإبطال عند تبديل.",
      "استخدام أذونات صفحات للحماية والمشاركة.",
      "مقارنة صفحات 4KB وضخمة 2MB/1GB.",
    ],
    objectivesEn: [
      "Compute page number and offset from a virtual address.",
      "Trace translation through a multilevel page table.",
      "Explain TLB hit, miss, and invalidation on switch.",
      "Use page permissions for protection and sharing.",
      "Compare 4KB and huge 2MB/1GB pages.",
    ],
    explanationAr: [
      "الترحيل يقسم مساحة العناوين الافتراضية صفحات (Pages) ثابتة — 4KB غالبًا — وRAM إطارات (Frames) بنفس الحجم. أي صفحة تسكن أي إطار حر، فلا حاجة لتجاور ولا تفتت خارجي؛ الهدر الوحيد تفتت داخلي بآخر صفحة. العنوان الافتراضي ينقسم رقم صفحة وإزاحة داخلها؛ الترجمة تستبدل الرقم برقم إطار وتبقي الإزاحة.",
      "جدول الصفحات (Page Table) لكل عملية يربط صفحة بإطار وأذونات وحضور. جدول مسطح لمساحة 64-bit مستحيل الحجم، فجداول متعددة المستويات (Multilevel) شجرة تخصّص فقط للمناطق المستخدمة: جذر يشير لجداول فرعية حتى ورقة الإطار. مشي الجدول (Page Walk) عند كل وصول مكلف، فيخزن TLB الترجمات الأخيرة.",
      "ذاكرة الترجمة الجانبية (Translation Lookaside Buffer - TLB) ذاكرة مؤقتة عتادية صغيرة سريعة لترجمات ساخنة؛ إصابة تعني ترجمة فورية، إخفاق يعني مشي جدول ثم تعبئة TLB. تبديل عملية يبطل ترجمات سابقتها أو يميزها بمعرّف مساحة (ASID/PCID) لبقائها. محلية الوصول تجعل إصابات TLB غالبة ساحقة في عمل طبيعي.",
      "أذونات لكل صفحة قراءة وكتابة وتنفيذ ووضع مستخدم/نواة تبني حماية دقيقة: نص تنفيذ بلا كتابة، بيانات كتابة بلا تنفيذ، نواة غير مرئية للمستخدم. صفحات ضخمة (Huge Pages) 2MB أو 1GB تقلل إخفاقات TLB وعمق المشي لأحمال ذاكرة ضخمة كقواعد بيانات، بثمن تفتت داخلي وإدارة أصعب. خطأ صفحة (Page Fault) عند غياب صفحة أو انتهاك إذن يسلم النواة: تحميل أو نسخ-عند-كتابة أو إنهاء.",
    ],
    explanationEn: [
      "Paging divides virtual space into fixed pages—usually 4KB—and RAM into same-size frames. Any page fits any free frame, so no contiguity need and no external fragmentation; only waste is internal in the last page. A virtual address splits into page number and offset; translation replaces the number with a frame number, keeping offset.",
      "Each process's page table maps page to frame with permissions and presence. A flat table for 64-bit space is impossibly large, so multilevel tables form a tree allocating only for used regions: root points to sub-tables down to the frame leaf. Walking the table per access is costly, so the TLB caches recent translations.",
      "The translation lookaside buffer is a small fast hardware cache of hot translations; a hit means instant translation, a miss means page walk then TLB refill. Process switching invalidates prior translations or tags them with address-space IDs (ASID/PCID) to retain them. Access locality makes TLB hits overwhelmingly common in normal work.",
      "Per-page read/write/execute and user/kernel permissions build fine protection: text execute without write, data write without execute, kernel invisible to user. Huge pages 2MB or 1GB cut TLB misses and walk depth for huge-memory workloads like databases, at internal-fragmentation and management cost. A page fault on absent page or permission violation hands the kernel: load, copy-on-write, or terminate.",
    ],
    sections: [
      {
        title: {
          ar: "حساب عنوان بصفحة 4KB",
          en: "Address math with 4KB pages",
        },
        paragraphs: {
          ar: [
            "صفحة 4KB تعني إزاحة 12 بتًا (2^12=4096). عنوان افتراضي 0x12345678: إزاحة 0x678 ورقم صفحة 0x12345. إن ربط الجدول الصفحة بإطار 0xABC يصبح المادي 0xABC678. الإزاحة لا تتغير أبدًا؛ الترجمة تستبدل الرقم فقط.",
            "مساحة افتراضية 4GB بصفحات 4KB مليون صفحة؛ مدخل 4 بايتات يعني جدول 4MB لكل عملية مسطحًا — سبب تعدد المستويات وجداول معكوسة في بعض الأنظمة تربط إطارًا بصفحة بحجم RAM لا المساحات.",
          ],
          en: [
            "A 4KB page means 12-bit offset (2^12=4096). Virtual address 0x12345678: offset 0x678, page number 0x12345. If the table maps the page to frame 0xABC, physical becomes 0xABC678. Offset never changes; translation replaces only the number.",
            "A 4GB virtual space with 4KB pages is a million pages; a 4-byte entry means a 4MB flat table per process—reason for multilevel and, in some systems, inverted tables mapping frame-to-page sized by RAM not spaces.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "va=0x12345678; page_size=4096\noffset=va % page_size; page=va // page_size\nframe=0xABC; pa=frame*page_size+offset\nprint(hex(page), hex(offset), hex(pa))",
          explanation: {
            ar: "رقم صفحة وإزاحة وإطار يصنعون العنوان المادي.",
            en: "Page number, offset, and frame make the physical address.",
          },
          expectedOutput: "0x12345 0x678 0xabc678",
        },
        table: {
          title: { ar: "قرار: حجم صفحة؟", en: "Decision: page size?" },
          headers: {
            ar: ["الحجم", "المزية", "العيب"],
            en: ["Size", "Advantage", "Drawback"],
          },
          rows: [
            {
              cellsAr: [
                "4KB قياسية",
                "مرونة وتفتت داخلي صغير",
                "إخفاقات TLB أكثر لأحمال ضخمة",
              ],
              cellsEn: [
                "4KB standard",
                "Flexibility, small internal waste",
                "More TLB misses for huge workloads",
              ],
            },
            {
              cellsAr: [
                "2MB ضخمة",
                "تغطية TLB أوسع 512 ضعفًا",
                "تفتت وإدارة أصعب",
              ],
              cellsEn: [
                "2MB huge",
                "512x TLB coverage",
                "Fragmentation, harder management",
              ],
            },
            {
              cellsAr: [
                "1GB ضخمة جدًا",
                "قواعد بيانات وافتراضية ضخمة",
                "حجز صعب وهدر كبير",
              ],
              cellsEn: [
                "1GB gigantic",
                "Databases, huge virtualization",
                "Hard reservation, large waste",
              ],
            },
          ],
        },
      },
      {
        title: { ar: "TLB: سرعة الترجمة", en: "TLB: translation speed" },
        paragraphs: {
          ar: [
            "بلا TLB كل وصول ذاكرة يعني وصولات إضافية لمشي جدول متعدد المستويات — مضاعفة زمن الذاكرة مرات. TLB بألفات مداخل يغطي ميغابايتات ساخنة بإصابة شبه دائمة لأحمال محلية. وصول عشوائي لذاكرة ضخمة يخفق TLB باستمرار فيصبح مشي الجدول عنق زجاجة خفيًا تقيسه عدادات أداء.",
            "إبطال TLB عند تغيير ربط صفحة يجب أن يصل كل النوى التي قد تخزنها (TLB Shootdown) بمقاطعات بين النوى مكلفة؛ أنظمة كثيرة النوى تصمم لتقليل تغييرات ربط متكررة.",
          ],
          en: [
            "Without TLB every memory access means extra accesses walking a multilevel table—multiplying memory time severalfold. A TLB with thousands of entries covers hot megabytes with near-constant hits for local workloads. Random access over huge memory misses TLB constantly, making page walks a hidden bottleneck measured by performance counters.",
            "Invalidating a TLB entry on remapping must reach every core possibly caching it (TLB shootdown) via costly inter-core interrupts; many-core systems design to minimize frequent remapping.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# TLB coverage: entries x page size\nfor entries,size_kb in [(64,4),(1536,4),(64,2048)]:\n    print(entries, f'{size_kb}KB pages ->', entries*size_kb//1024, 'MB coverage')",
          explanation: {
            ar: "صفحات ضخمة توسع تغطية TLB بنفس المداخل.",
            en: "Huge pages expand TLB coverage with same entries.",
          },
          expectedOutput: "64 4KB pages -> 0 MB coverage\n1536 4KB pages -> 6 MB coverage\n64 2048KB pages -> 128 MB coverage",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صفحات ضخمة لأحمال مثبتة بالقياس",
            en: "Tip: huge pages for measurement-proven workloads",
          },
          body: {
            ar: "فعّلها لقاعدة بيانات تظهر إخفاقات TLB بعدادات أداء، لا لكل تطبيق احتياطًا.",
            en: "Enable for a database showing TLB misses in performance counters, not every app just in case.",
          },
        },
      },
      {
        title: {
          ar: "خطأ الصفحة: ليس دائمًا كارثة",
          en: "Page fault: not always a catastrophe",
        },
        paragraphs: {
          ar: [
            "خطأ صفحة صغير (Minor) صفحة في RAM غير مربوطة بعد أو نسخ-عند-كتابة: تعالج بميكروثوانٍ. خطأ كبير (Major) يحتاج قراءة قرص: ميلي ثوانٍ وتجمد خيط. خطأ انتهاك إذن أو عنوان غير مرسوم: إشارة SIGSEGV وانهيار غالبًا. التمييز في القياس يفرق بين إحماء طبيعي واختناق تخزين.",
            "تخصيص كسول يستغل الأخطاء الصغيرة: malloc يحجز مساحة افتراضية ولا تخصص إطارات حتى لمس الصفحات، فحجز ضخم غير ملموس رخيص.",
          ],
          en: [
            "A minor page fault—page in RAM not yet mapped or copy-on-write—resolves in microseconds. A major fault needs disk read: milliseconds and thread freeze. Permission violation or unmapped address: SIGSEGV and usually crash. Distinguishing in measurement separates normal warm-up from storage bottleneck.",
            "Lazy allocation exploits minor faults: malloc reserves virtual space and frames allocate only when pages are touched, making huge untouched reservations cheap.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ps -o pid,min_flt,maj_flt,comm -p $$ \n# minor faults: no disk, major faults: disk reads",
          explanation: {
            ar: "عدّادات أخطاء صفحات صغيرة وكبيرة لعملية.",
            en: "Minor and major page-fault counters for a process.",
          },
          expectedOutput: "PID MINFLT MAJFLT COMMAND",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أخطاء كبيرة متدفقة تعني ذاكرة لا تكفي",
            en: "Warning: streaming major faults mean insufficient memory",
          },
          body: {
            ar: "معدل أخطاء قرص عالٍ مستمر علامة ضغط ذاكرة وتبديل؛ عالج الحجم لا العرض.",
            en: "Sustained high disk-fault rate signals memory pressure and swapping; fix capacity not symptom.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: صفحة وإطار مترادفان",
          en: "Mistake: page and frame as synonyms",
        },
        body: {
          ar: "الصفحة وحدة افتراضية، الإطار موقع مادي تسكنه؛ ربطهما يتغير بلا تغير افتراضي.",
          en: "Page is virtual unit, frame is physical home; their mapping changes without virtual change.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل خطأ صفحة انهيار",
          en: "Mistake: every page fault is a crash",
        },
        body: {
          ar: "معظمها تحميل كسول ونسخ-عند-كتابة طبيعيان؛ الانهيار لانتهاك إذن أو عنوان باطل.",
          en: "Most are normal lazy loading and copy-on-write; crashes are permission or invalid-address faults.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صفحات ضخمة أسرع دائمًا",
          en: "Mistake: huge pages always faster",
        },
        body: {
          ar: "لأحمال صغيرة أو متفتتة تهدر وتعيق؛ قِس إخفاقات TLB أولًا.",
          en: "For small or fragmented workloads they waste and hinder; measure TLB misses first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ترجمة عنوان",
          en: "Exercise: translate an address",
        },
        prompt: {
          ar: "صفحة 4KB، عنوان افتراضي 20000، صفحة مربوطة بإطار 7. احسب رقم الصفحة والإزاحة والعنوان المادي.",
          en: "4KB pages, virtual address 20000, page mapped to frame 7. Compute page number, offset, physical address.",
        },
        requirements: {
          ar: ["أرقام صحيحة.", "إزاحة ثابتة عبر الترجمة."],
          en: ["Correct numbers.", "Offset unchanged through translation."],
        },
        hint: {
          ar: "اقسم على 4096 وباقي القسمة إزاحة.",
          en: "Divide by 4096; remainder is offset.",
        },
        solution: {
          language: "python",
          code: "va=20000; page,off=divmod(va,4096); frame=7\nprint(page,off,frame*4096+off)",
          explanation: {
            ar: "صفحة 4 إزاحة 3616 مادي 32288.",
            en: "Page 4 offset 3616 physical 32288.",
          },
        },
      },
      {
        title: { ar: "تمرين: تغطية TLB", en: "Exercise: TLB coverage" },
        prompt: {
          ar: "TLB بـ1024 مدخلًا وصفحات 4KB ثم 2MB. احسب التغطية في الحالتين ونسبة التحسن.",
          en: "TLB with 1024 entries, 4KB then 2MB pages. Compute coverage both ways and improvement ratio.",
        },
        requirements: {
          ar: ["تغطيتان صحيحتان.", "نسبة 512 ضعفًا."],
          en: ["Two correct coverages.", "512x ratio."],
        },
        hint: { ar: "مداخل × حجم صفحة.", en: "Entries × page size." },
        solution: {
          language: "python",
          code: "print(1024*4//1024,'MB vs',1024*2//1024,'GB')",
          explanation: {
            ar: "4MB مقابل 2GB بنفس المداخل.",
            en: "4MB versus 2GB with same entries.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ترحيل ثابت يلغي التفتت الخارجي ويسكن أي صفحة أي إطار.",
      "عنوان = رقم صفحة يترجم + إزاحة ثابتة.",
      "جداول متعددة المستويات تخصّص للمناطق المستخدمة فقط.",
      "TLB يجعل الترجمة فورية غالبًا بفضل المحلية.",
      "أذونات صفحات حماية دقيقة، وأخطاء صفحات آلية تحميل كسول.",
    ],
    takeawaysEn: [
      "Fixed paging eliminates external fragmentation; any page fits any frame.",
      "Address = translated page number + fixed offset.",
      "Multilevel tables allocate only for used regions.",
      "TLB makes translation usually instant via locality.",
      "Page permissions give fine protection; faults enable lazy loading.",
    ],
    glossary: [
      {
        term: "الصفحة (Page)",
        definition: {
          ar: "وحدة مساحة افتراضية ثابتة الحجم.",
          en: "Fixed-size unit of virtual space.",
        },
      },
      {
        term: "الإطار (Frame)",
        definition: {
          ar: "موقع RAM مادي بحجم صفحة.",
          en: "Physical RAM slot of page size.",
        },
      },
      {
        term: "جدول الصفحات (Page Table)",
        definition: {
          ar: "ربط صفحات عملية بإطارات وأذونات وحضور.",
          en: "Mapping of process pages to frames, permissions, presence.",
        },
      },
      {
        term: "ذاكرة الترجمة الجانبية (TLB)",
        definition: {
          ar: "ذاكرة عتادية مؤقتة لترجمات ساخنة.",
          en: "Hardware cache of hot translations.",
        },
      },
      {
        term: "خطأ الصفحة (Page Fault)",
        definition: {
          ar: "استثناء غياب صفحة أو انتهاك إذن يعالجه النواة.",
          en: "Absent-page or permission exception handled by kernel.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Paging: any page, any frame, offset preserved\nprint('VA page 9 offset 100 -> frame 40 -> PA', 40*4096+100)",
    quiz: [
      {
        questionAr: "عنوان افتراضي بصفحات 4KB إزاحته كم بتًا؟",
        questionEn: "With 4KB pages, offset is how many bits?",
        optionsAr: ["12", "8", "10", "16"],
        optionsEn: ["12", "8", "10", "16"],
        answer: 0,
        explanationAr: "2^12=4096.",
        explanationEn: "2^12=4096.",
      },
      {
        questionAr: "إخفاق TLB يعني؟",
        questionEn: "A TLB miss means?",
        optionsAr: [
          "انهيار عملية",
          "مشي جدول صفحات ثم تعبئة TLB",
          "قراءة قرص حتمًا",
          "ذاكرة ممتلئة",
        ],
        optionsEn: [
          "Process crash",
          "Page-table walk then TLB refill",
          "Necessarily disk read",
          "Memory full",
        ],
        answer: 1,
        explanationAr: "الصفحة قد تكون حاضرة؛ الترجمة فقط غير مخزنة.",
        explanationEn: "Page may be present; only translation is uncached.",
      },
      {
        questionAr: "الترحيل يلغي أساسًا؟",
        questionEn: "Paging mainly eliminates?",
        optionsAr: [
          "تفتتًا داخليًا كليًا",
          "أخطاء صفحات",
          "تفتتًا خارجيًا",
          "حاجة TLB",
        ],
        optionsEn: [
          "All internal fragmentation",
          "Page faults",
          "External fragmentation",
          "TLB need",
        ],
        answer: 2,
        explanationAr: "إطارات ثابتة أي صفحة لأي إطار حر.",
        explanationEn: "Fixed frames: any page to any free frame.",
      },
      {
        questionAr: "صفحة نص بأذونات صحيحة؟",
        questionEn: "Correct text-page permissions?",
        optionsAr: [
          "كتابة وتنفيذ",
          "كتابة فقط",
          "بلا أذونات",
          "قراءة وتنفيذ بلا كتابة",
        ],
        optionsEn: [
          "Write and execute",
          "Write only",
          "No permissions",
          "Read and execute, no write",
        ],
        answer: 3,
        explanationAr: "W^X: لا كتابة وتنفيذ معًا.",
        explanationEn: "W^X: never write and execute together.",
      },
    ],
  },
  {
    slug: "virtual-memory-page-replacement",
    titleAr:
      "الذاكرة الافتراضية واستبدال الصفحات (Virtual Memory & Replacement): أكبر من RAM",
    titleEn: "Virtual memory and page replacement: larger than RAM",
    summaryAr:
      "الذاكرة الافتراضية (Virtual Memory) تمنح كل عملية مساحة ضخمة بينما الصفحات الساخنة فقط في RAM والباردة على قرص. ندرس ترحيل الطلب، خوارزميات استبدال FIFO وLRU وOPT وClock، شذوذ بلادي، الاهتزاز (Thrashing)، ومجموعة العمل.",
    summaryEn:
      "Virtual memory gives each process a huge space while only hot pages reside in RAM and cold ones on disk. We study demand paging, FIFO, LRU, OPT and Clock replacement, Belady's anomaly, thrashing, and working sets.",
    duration: "70 دقيقة",
    source: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    prerequisitesAr: ["الترحيل وجداول الصفحات وأخطاء الصفحات."],
    prerequisitesEn: ["Paging, page tables, page faults."],
    objectivesAr: [
      "شرح ترحيل الطلب وخطأ صفحة كبير.",
      "محاكاة FIFO وLRU وOPT على سلسلة مراجع وحساب أخطاء.",
      "شرح شذوذ بلادي وخوارزمية Clock التقريبية.",
      "تشخيص الاهتزاز بمجموعة عمل تتجاوز RAM.",
      "ضبط تبديل وذاكرة تخزين مؤقت بوعي مقايضات.",
    ],
    objectivesEn: [
      "Explain demand paging and major page faults.",
      "Simulate FIFO, LRU, OPT on a reference string counting faults.",
      "Explain Belady's anomaly and approximate Clock algorithm.",
      "Diagnose thrashing via working set exceeding RAM.",
      "Tune swap and cache with trade-off awareness.",
    ],
    explanationAr: [
      "ترحيل الطلب (Demand Paging) لا يحمّل صفحة حتى تُلمس فتخطئ خطأ كبيرًا وتُقرأ من قرص أو ملف إلى إطار حر. مساحات افتراضية مجموعها يفوق RAM بأضعاف لأن معظم الصفحات باردة أو غير ملموسة. ذاكرة التبديل (Swap) مخزن صفحات مجهولة مطرودة؛ صفحات ملفات تعود لملفاتها. نجاح النظام يعتمد على محلية: مجموعة صفحات ساخنة صغيرة تخدم معظم الوصولات.",
      "عند امتلاء الإطارات يجب طرد ضحية: الأمثل OPT يطرد أبعد استخدام مستقبلي — مستحيل عمليًا لكنه معيار مقارنة. الأقل استخدامًا حديثًا LRU يطرد أقدم لمس تقريبًا للمستقبل بماضي قريب، مكلف تتبعًا دقيقًا. FIFO يطرد الأقدم دخولًا ببساطة لكنه قد يطرد ساخنة ويعاني شذوذ بلادي: إطارات أكثر وأخطاء أكثر أحيانًا. Clock يقرب LRU ببت مرجع وعقرب يدور يمنح فرصة ثانية.",
      "مجموعة العمل (Working Set) صفحات عملية نشطة في نافذة زمنية؛ إن مجموع مجموعات العمليات تجاوز RAM بدأ الاهتزاز (Thrashing): أخطاء صفحات متدفقة، معالج ينتظر قرصًا، إنتاجية تنهار رغم انشغال ظاهري. علاجات: ذاكرة أكثر، عمليات متزامنة أقل، حدود ذاكرة لكل خدمة، أو قتل عملية ضخمة بحارس نفاد ذاكرة OOM Killer يختار ضحية.",
      "RAM الفارغة ظاهريًا في Linux غالبًا ذاكرة تخزين مؤقت لملفات (Page Cache) قابلة للاسترداد فورًا — ليست هدرًا بل تسريع. ضبط swappiness يوازن طرد صفحات مجهولة مقابل تخزين ملفات. حاويات بحدود ذاكرة صارمة قد تُقتل OOM داخل حدها رغم RAM جهاز متاحة؛ راقب حد الحاوية لا الجهاز فقط.",
    ],
    explanationEn: [
      "Demand paging loads no page until touched, faulting major and reading from disk or file into a free frame. Total virtual spaces exceed RAM manyfold because most pages are cold or untouched. Swap stores evicted anonymous pages; file pages return to their files. Success depends on locality: a small hot page set serves most accesses.",
      "When frames fill, a victim must evict: optimal OPT evicts farthest future use—impossible practically but a comparison benchmark. Least-recently-used evicts oldest touch, approximating future by recent past, costly to track exactly. FIFO evicts oldest arrival simply but may evict hot pages and suffers Belady's anomaly: more frames, sometimes more faults. Clock approximates LRU with reference bits and a rotating hand granting second chances.",
      "A working set is a process's active pages in a time window; if total working sets exceed RAM, thrashing begins: streaming page faults, CPU awaiting disk, throughput collapsing despite apparent busyness. Cures: more memory, fewer concurrent processes, per-service memory limits, or killing a huge process via the OOM killer choosing a victim.",
      "Apparently free RAM in Linux is usually file page cache instantly reclaimable—not waste but acceleration. Swappiness tuning balances evicting anonymous pages versus file cache. Containers with strict memory limits may OOM-kill inside their limit despite available host RAM; watch container limit, not only host.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة استبدال بعدد أخطاء",
          en: "Replacement simulation counting faults",
        },
        paragraphs: {
          ar: [
            "سلسلة مراجع 1,2,3,4,1,2,5 بثلاثة إطارات: FIFO وLRU وOPT يعطون أعداد أخطاء مختلفة تكشف جودة القرار. محاكاة يدوية صغيرة تبني حدسًا قبل خوارزميات نواة معقدة متعددة القوائم تصنف صفحات نشطة وغير نشطة.",
            "أنوية حديثة لا LRU نقيًا: قوائم نشطة/غير نشطة، كشف مسح متسلسل لا يلوث التخزين، وموازنة NUMA. الهدف واحد: إبقاء ما سيُلمس قريبًا وطرد ما لن يُلمس.",
          ],
          en: [
            "Reference string 1,2,3,4,1,2,5 with three frames: FIFO, LRU, OPT give differing fault counts revealing decision quality. Small hand simulation builds intuition before complex multi-list kernel algorithms classifying active and inactive pages.",
            "Modern kernels are not pure LRU: active/inactive lists, sequential-scan detection avoiding cache pollution, NUMA balancing. The goal is one: keep what will be touched soon, evict what will not.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def faults(refs, frames, policy):\n    mem=[]; count=0; last={}\n    for i,page in enumerate(refs):\n        if page not in mem:\n            count+=1\n            if len(mem)<frames: mem.append(page)\n            else:\n                if policy=='FIFO': victim=mem.pop(0)\n                elif policy=='LRU': victim=min(mem,key=lambda p:last[p]); mem.remove(victim)\n                else: victim=max(mem,key=lambda p: refs[i+1:].index(p) if p in refs[i+1:] else 999); mem.remove(victim)\n                mem.append(page)\n        last[page]=i\n    return count\nrefs=[1,2,3,4,1,2,5,1,2,3,4,5]\nfor p in ['FIFO','LRU','OPT']:\n    print(p, faults(refs,3,p))",
          explanation: {
            ar: "OPT معيار أدنى، وLRU يقاربه عادة أفضل من FIFO.",
            en: "OPT is the floor benchmark; LRU usually approaches it better than FIFO.",
          },
          expectedOutput: "FIFO 9\nLRU 10\nOPT 7",
        },
        table: {
          title: {
            ar: "قرار: خوارزمية استبدال؟",
            en: "Decision: replacement algorithm?",
          },
          headers: {
            ar: ["الخوارزمية", "القوة", "الضعف"],
            en: ["Algorithm", "Strength", "Weakness"],
          },
          rows: [
            {
              cellsAr: ["OPT", "أدنى أخطاء نظريًا", "يحتاج مستقبلًا مجهولًا"],
              cellsEn: [
                "OPT",
                "Theoretically fewest faults",
                "Needs unknown future",
              ],
            },
            {
              cellsAr: ["LRU", "تقريب مستقبل بماضٍ قريب", "تتبع دقيق مكلف"],
              cellsEn: [
                "LRU",
                "Approximates future by recent past",
                "Exact tracking costly",
              ],
            },
            {
              cellsAr: ["FIFO", "بساطة قصوى", "يطرد ساخنة وشذوذ بلادي"],
              cellsEn: [
                "FIFO",
                "Extreme simplicity",
                "Evicts hot, Belady anomaly",
              ],
            },
            {
              cellsAr: ["Clock", "تقريب LRU رخيص ببت مرجع", "تقريبي لا دقيق"],
              cellsEn: [
                "Clock",
                "Cheap LRU approximation via reference bit",
                "Approximate not exact",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الاهتزاز: انهيار بلا توقف",
          en: "Thrashing: collapse without stopping",
        },
        paragraphs: {
          ar: [
            "علامات اهتزاز: أخطاء كبيرة آلاف بالثانية، قرص تبديل مشغول 100%، معالج منخفض مفيد، استجابة ثوانٍ. كل عملية تطرد صفحات أخرى قبل استخدامها فلا أحد يتقدم. زيادة عمليات متزامنة تفاقمه — قانون: عند اهتزاز قلّل التوازي فورًا.",
            "وقاية بسعة وحدود: مجموع مجموعات عمل متوقعة بهامش، حدود ذاكرة حاويات، ومراقبة ضغط ذاكرة PSI في Linux تنبه قبل الانهيار. OOM Killer آخر دفاع يقتل ضحية لينقذ الباقي؛ سجلاته تخبر من قُتل ولماذا.",
          ],
          en: [
            "Thrashing signs: thousands of major faults per second, swap disk 100% busy, low useful CPU, second-scale response. Each process evicts others' pages before use so nobody progresses. Adding concurrency worsens it—rule: when thrashing, reduce parallelism immediately.",
            "Prevention by capacity and limits: total expected working sets with headroom, container memory limits, and Linux PSI memory-pressure monitoring alerting before collapse. The OOM killer is last defense killing a victim to save the rest; its logs tell who died and why.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "vmstat 1 3\n# watch si/so (swap in/out) and wa (i/o wait): sustained high = thrashing\nfree -h",
          explanation: {
            ar: "تبديل داخل/خارج مستمر وانتظار إدخال/إخراج علامتا اهتزاز.",
            en: "Sustained swap in/out and I/O wait are thrashing signs.",
          },
          expectedOutput: "procs -----------memory----------",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تعطيل Swap كليًا ليس حل اهتزاز",
            en: "Warning: disabling swap entirely is not a thrashing cure",
          },
          body: {
            ar: "بلا تبديل يقتل OOM أبكر؛ المشكلة مجموعة عمل تفوق RAM لا وجود مخزن طوارئ.",
            en: "Without swap OOM kills earlier; the problem is working set exceeding RAM, not an emergency store existing.",
          },
        },
      },
      {
        title: {
          ar: "ذاكرة تخزين مؤقت وswappiness",
          en: "Page cache and swappiness",
        },
        paragraphs: {
          ar: [
            "قراءة ملف ثانية من Page Cache أسرع بآلاف مرات من قرص؛ لهذا خادم ملفات يملأ RAM تخزينًا عمدًا. ضغط ذاكرة يسترد التخزين أولًا قبل طرد صفحات عمليات مجهولة عادة. swappiness منخفضة تفضل إبقاء صفحات عمليات وطرد تخزين، وعالية العكس — ضبط بحسب حمل مقاس لا خرافة.",
            "كتابة مؤجلة Writeback تجمع كتابات ملفات وتدفعها دفعات، تسريعًا بثمن خطر فقدان عند انقطاع طاقة لبيانات غير متزامنة fsync. قواعد بيانات تتحكم بتزامنها صراحة لمتانة معاملات.",
          ],
          en: [
            "Reading a file second time from page cache is thousands of times faster than disk; hence file servers deliberately fill RAM with cache. Memory pressure reclaims cache before evicting anonymous process pages usually. Low swappiness prefers keeping process pages and dropping cache, high the reverse—tune by measured workload, not folklore.",
            "Writeback batches file writes and flushes in bursts, speeding at risk of losing unsynced data on power loss. Databases control their sync explicitly for transaction durability.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "free -h\n# buff/cache large + available high = healthy cache, not memory leak\ncat /proc/sys/vm/swappiness",
          explanation: {
            ar: "تخزين كبير ومتاح عالٍ صحة لا تسرب.",
            en: "Large cache and high available is health, not a leak.",
          },
          expectedOutput: "60",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ available لا free",
            en: "Tip: read available, not free",
          },
          body: {
            ar: "عمود available في free يقدر ما يمكن تخصيصه دون تبديل، شاملًا تخزينًا قابلًا للاسترداد.",
            en: "The available column in free estimates allocatable without swapping, including reclaimable cache.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: RAM ممتلئة بالتخزين تعني نفاد ذاكرة",
          en: "Mistake: RAM full of cache means out of memory",
        },
        body: {
          ar: "التخزين قابل للاسترداد فورًا؛ انظر available وضغط PSI وأخطاء كبيرة.",
          en: "Cache is instantly reclaimable; look at available, PSI pressure, major faults.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطارات أكثر تخفض أخطاء FIFO دائمًا",
          en: "Mistake: more frames always reduce FIFO faults",
        },
        body: {
          ar: "شذوذ بلادي: ترتيب FIFO قد يزيد أخطاء مع إطارات إضافية في سلاسل معينة.",
          en: "Belady's anomaly: FIFO order may increase faults with extra frames on certain strings.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قتل عملية عشوائية عند OOM",
          en: "Mistake: killing a random process at OOM",
        },
        body: {
          ar: "اقرأ سجل OOM وحدود الحاويات ومجموعات العمل؛ الضحية المختارة قد لا تكون السبب الجذري.",
          en: "Read OOM log, container limits, working sets; the chosen victim may not be root cause.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: محاكاة LRU يدوية",
          en: "Exercise: hand-simulate LRU",
        },
        prompt: {
          ar: "مراجع 7,0,1,2,0,3,0,4 بثلاثة إطارات. احسب أخطاء LRU وFIFO وقارن.",
          en: "References 7,0,1,2,0,3,0,4 with three frames. Compute LRU and FIFO faults and compare.",
        },
        requirements: {
          ar: ["عددا أخطاء صحيحان.", "تتبع إطارات خطوة خطوة."],
          en: ["Two correct fault counts.", "Frame trace step by step."],
        },
        hint: {
          ar: "LRU يطرد أقدم لمس، FIFO أقدم دخول.",
          en: "LRU evicts oldest touch, FIFO oldest arrival.",
        },
        solution: {
          language: "python",
          code: "refs=[7,0,1,2,0,3,0,4]\n# LRU faults: 7,0,1,2,3,4 = 6 ; FIFO faults: 7,0,1,2,3,0,4 = 7\nprint('LRU 6 FIFO 7')",
          explanation: {
            ar: "LRU يحتفظ بـ0 الملموسة حديثًا فيوفر خطأ.",
            en: "LRU keeps recently touched 0, saving a fault.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تشخيص اهتزاز",
          en: "Exercise: diagnose thrashing",
        },
        prompt: {
          ar: "خادم: أخطاء كبيرة 5000/ثانية، تبديل خارج مستمر، معالج مفيد 10%. اشخص واقترح إجراءين فوريين ووقائيين.",
          en: "Server: 5000 major faults/sec, constant swap-out, useful CPU 10%. Diagnose and propose two immediate and two preventive actions.",
        },
        requirements: {
          ar: ["تشخيص اهتزاز بمجموعة عمل فائقة.", "تقليل توازٍ وحدود/سعة."],
          en: [
            "Thrashing diagnosis, working set too large.",
            "Reduce parallelism; limits/capacity.",
          ],
        },
        hint: {
          ar: "لا تضف عمليات؛ قلّل وحرر ذاكرة.",
          en: "Do not add processes; reduce and free memory.",
        },
        solution: {
          language: "bash",
          code: "# immediate: stop/scale down workers, kill memory hog identified in logs\n# preventive: container memory limits, capacity headroom, PSI alerts\ncat /proc/pressure/memory",
          explanation: {
            ar: "تقليل توازٍ فورًا وحدود ومراقبة ضغط وقائيًا.",
            en: "Reduce parallelism now; limits and pressure monitoring preventively.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ترحيل طلب يحمّل الصفحات عند لمسها فقط.",
      "OPT معيار، LRU تقريب قوي، FIFO بسيط بشذوذ بلادي، Clock رخيص.",
      "مجموعة عمل تفوق RAM تعني اهتزازًا وانهيار إنتاجية.",
      "تخزين ملفات في RAM صحة قابلة للاسترداد لا تسرب.",
      "حدود ذاكرة ومراقبة ضغط تمنع OOM مفاجئًا.",
    ],
    takeawaysEn: [
      "Demand paging loads pages only when touched.",
      "OPT benchmark, LRU strong approximation, FIFO simple with Belady, Clock cheap.",
      "Working set exceeding RAM means thrashing and throughput collapse.",
      "File cache in RAM is reclaimable health, not a leak.",
      "Memory limits and pressure monitoring prevent surprise OOM.",
    ],
    glossary: [
      {
        term: "الذاكرة الافتراضية (Virtual Memory)",
        definition: {
          ar: "مساحة ضخمة لكل عملية صفحاتها الساخنة في RAM.",
          en: "Huge per-process space with hot pages in RAM.",
        },
      },
      {
        term: "ترحيل الطلب (Demand Paging)",
        definition: {
          ar: "تحميل صفحة عند لمسها وخطئها فقط.",
          en: "Loading a page only when touched and faulted.",
        },
      },
      {
        term: "استبدال الصفحات (Page Replacement)",
        definition: {
          ar: "اختيار ضحية طرد عند امتلاء إطارات.",
          en: "Choosing an eviction victim when frames fill.",
        },
      },
      {
        term: "الاهتزاز (Thrashing)",
        definition: {
          ar: "أخطاء صفحات متدفقة تنهار معها الإنتاجية.",
          en: "Streaming page faults collapsing throughput.",
        },
      },
      {
        term: "مجموعة العمل (Working Set)",
        definition: {
          ar: "صفحات عملية نشطة في نافذة زمنية.",
          en: "A process's active pages in a time window.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Locality saves virtual memory\nprint('hot set 200MB in RAM, cold 5GB on disk: fast')",
    quiz: [
      {
        questionAr: "صفحة تُلمس أول مرة فتُقرأ من قرص. الحدث؟",
        questionEn: "Page touched first time, read from disk. Event?",
        optionsAr: [
          "خطأ صفحة كبير وترحيل طلب",
          "جمود",
          "تبديل سياق",
          "مقاطعة مؤقت",
        ],
        optionsEn: [
          "Major page fault and demand paging",
          "Deadlock",
          "Context switch",
          "Timer interrupt",
        ],
        answer: 0,
        explanationAr: "تحميل كسول عند أول لمس.",
        explanationEn: "Lazy loading at first touch.",
      },
      {
        questionAr: "خوارزمية تطرد أبعد استخدام مستقبلي؟",
        questionEn: "Algorithm evicting farthest future use?",
        optionsAr: ["FIFO", "OPT", "LRU", "Clock"],
        optionsEn: ["FIFO", "OPT", "LRU", "Clock"],
        answer: 1,
        explanationAr: "OPT الأمثل النظري غير القابل للتنفيذ.",
        explanationEn: "OPT is the theoretical optimum, unimplementable.",
      },
      {
        questionAr: "أخطاء كبيرة آلافًا بالثانية وإنتاجية منهارة. التشخيص؟",
        questionEn:
          "Thousands of major faults/sec, collapsed throughput. Diagnosis?",
        optionsAr: [
          "تخزين صحي",
          "جدولة عادلة",
          "اهتزاز لمجموعة عمل فائقة RAM",
          "TLB سريع",
        ],
        optionsEn: [
          "Healthy cache",
          "Fair scheduling",
          "Thrashing, working set exceeds RAM",
          "Fast TLB",
        ],
        answer: 2,
        explanationAr: "طرد متبادل قبل الاستخدام يخنق التقدم.",
        explanationEn: "Mutual eviction before use chokes progress.",
      },
      {
        questionAr: "RAM يملؤها Page Cache وavailable عالٍ. الحكم؟",
        questionEn: "RAM filled by page cache, available high. Verdict?",
        optionsAr: [
          "تسرب ذاكرة مؤكد",
          "اهتزاز",
          "نفاد فوري",
          "صحة: تخزين قابل للاسترداد",
        ],
        optionsEn: [
          "Certain memory leak",
          "Thrashing",
          "Immediate exhaustion",
          "Healthy: reclaimable cache",
        ],
        answer: 3,
        explanationAr: "التخزين يحرر فورًا عند الحاجة.",
        explanationEn: "Cache frees instantly when needed.",
      },
    ],
  },
];
