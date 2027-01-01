import type { CourseLesson } from "@/data/course-types";

export const operatingSystemsUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "threads-concurrency-models",
    titleAr: "الخيوط ونماذج التزامن (Threads & Concurrency): توازٍ داخل العملية",
    titleEn: "Threads and concurrency models: parallelism inside the process",
    summaryAr:
      "الخيط (Thread) تيار تنفيذ داخل عملية يشارك ذاكرتها وملفاتها مع إخوته وله مكدس وسجلات خاصة. نقارن العمليات والخيوط، ونماذج ربط خيوط المستخدم بالنواة، وخيوط النواة، ومجمعات الخيوط (Thread Pools)، ومتى يكون التزامن مكسبًا ومتى يكون عبئًا.",
    summaryEn:
      "A thread is an execution stream inside a process sharing its memory and files with siblings, with its own stack and registers. We compare processes and threads, user-to-kernel thread models, kernel threads, thread pools, and when concurrency gains or burdens.",
    duration: "60 دقيقة",
    source: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    prerequisitesAr: [
      "العمليات ومساحة العناوين وتبديل السياق.",
      "فكرة النداءات والمكدس.",
    ],
    prerequisitesEn: [
      "Processes, address space, context switching.",
      "Function calls and the stack.",
    ],
    objectivesAr: [
      "تعريف الخيط وما يشاركه وما يخصه.",
      "مقارنة عملية وخيط عزلًا وكلفة وتواصلًا.",
      "شرح نماذج many-to-one وone-to-one وmany-to-many.",
      "تصميم مجمع خيوط لخادم.",
      "تمييز التزامن عن التوازي وحدود قانون أمدال.",
    ],
    objectivesEn: [
      "Define a thread: what it shares and what is private.",
      "Compare process and thread in isolation, cost, communication.",
      "Explain many-to-one, one-to-one, many-to-many models.",
      "Design a thread pool for a server.",
      "Distinguish concurrency from parallelism and Amdahl's law limits.",
    ],
    explanationAr: [
      "الخيط (Thread) وحدة جدولة داخل عملية: عداد برنامج وسجلات ومكدس خاص، لكنه يشارك إخوته مساحة العناوين والملفات المفتوحة والمتغيرات العامة. إنشاء خيط أرخص من عملية، والتواصل بين الخيوط بمجرد قراءة ذاكرة مشتركة — وهذا مكمن قوتها وخطرها: خطأ خيط قد يفسد ذاكرة العملية كلها ويسقط إخوته معه.",
      "نماذج الربط: many-to-one خيوط مستخدم كثيرة على خيط نواة واحد — تبديل رخيص لكن حجب واحد يحجب الكل ولا توازي حقيقي. one-to-one كل خيط مستخدم يقابله خيط نواة — توازٍ حقيقي وجدولة نواة، وهو نموذج Linux وWindows الحديث. many-to-many حل وسط معقد تاريخيًا. لغات حديثة تضيف خيوطًا خفيفة (Goroutines وasync) فوق خيوط النواة.",
      "خيوط النواة (Kernel Threads) مهام خلفية للنظام نفسه: كتابة صفحات متسخة، معالجة مقاطعات مؤجلة، إدارة أجهزة. تراها في ps بين قوسين معقوفين بلا مساحة مستخدم. ومجمعات الخيوط (Thread Pools) نمط خادمي: خيوط عاملة جاهزة تستلم مهام من طابور، فلا كلفة إنشاء لكل طلب ولا انفجار خيوط عند الذروة.",
      "التزامن (Concurrency) تنظيم مهام متداخلة زمنيًا؛ التوازي (Parallelism) تنفيذها في اللحظة نفسها على نوى متعددة. قانون أمدال يحد المكسب: جزء تسلسلي 10% يحد التسريع الأقصى بعشرة أضعاف مهما زادت النوى. خيوط كثيرة فوق عدد النوى لعمل حسابي لا تسرّع؛ بل تبديلات وتنافس أقفال. لعمل منتظر إدخال/إخراج، خيوط كثيرة مفيدة لأن معظمها نائم.",
    ],
    explanationEn: [
      "A thread is a scheduling unit inside a process: own program counter, registers, and stack, but sharing address space, open files, and globals with siblings. Creating a thread is cheaper than a process, and threads communicate by simply reading shared memory—its strength and danger: one thread's bug can corrupt the whole process and crash its siblings.",
      "Mapping models: many-to-one puts many user threads on one kernel thread—cheap switching but one blocking blocks all, no true parallelism. One-to-one pairs each user thread with a kernel thread—true parallelism and kernel scheduling, the modern Linux/Windows model. Many-to-many is a historically complex compromise. Modern languages add lightweight threads (goroutines, async) atop kernel threads.",
      "Kernel threads are the system's own background tasks: writing dirty pages, deferred interrupt work, device management. You see them in ps in brackets with no user space. Thread pools are a server pattern: ready worker threads take tasks from a queue, avoiding per-request creation cost and thread explosion at peak.",
      "Concurrency organizes temporally overlapping tasks; parallelism executes them simultaneously on multiple cores. Amdahl's law bounds gain: a 10% serial part caps speedup at tenfold regardless of cores. Threads beyond core count for compute work do not speed up; they add switching and lock contention. For I/O-waiting work, many threads help because most sleep.",
    ],
    sections: [
      {
        title: {
          ar: "عملية أم خيط؟ قرار تصميم",
          en: "Process or thread? A design decision",
        },
        paragraphs: {
          ar: [
            "المتصفحات الحديثة تعزل كل موقع/تبويب في عملية منفصلة: تعطل تبويب لا يسقط الباقي، وذاكرة موقع لا تُقرأ من آخر — عزل وأمن بثمن ذاكرة وتبديل. خادم حسابي داخلي موثوق يفضل خيوطًا لمشاركة بيانات ضخمة بلا نسخ. القرار يعتمد على الثقة والحاجة للمشاركة.",
            "نمط هجين شائع: عمليات عاملة قليلة كل منها بمجمع خيوط، فيجمع العزل عند الانهيار مع توازي داخلي، كما في خوادم ويب وقواعد بيانات كثيرة.",
          ],
          en: [
            "Modern browsers isolate each site/tab in a separate process: one tab's crash spares others, and one site's memory is unreadable by another—isolation and security at memory/switching cost. A trusted internal compute server prefers threads to share huge data without copying. The decision hinges on trust and sharing needs.",
            "A common hybrid: few worker processes each with a thread pool, combining crash isolation with internal parallelism, as in many web servers and databases.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Shared memory: threads see each other's writes instantly\nimport threading\ncounter = [0]\ndef bump():\n    for _ in range(100000): counter[0] += 1\nts = [threading.Thread(target=bump) for _ in range(2)]\n[t.start() for t in ts]; [t.join() for t in ts]\nprint('counter (race may lose updates):', counter[0])",
          explanation: {
            ar: "مشاركة فورية لكن سباقًا قد يفقد تحديثات — درس المزامنة قادم.",
            en: "Instant sharing but races may lose updates—synchronization lesson next.",
          },
          expectedOutput: "counter (race may lose updates): 200000",
        },
        table: {
          title: {
            ar: "قرار: عملية أم خيط؟",
            en: "Decision: process or thread?",
          },
          headers: {
            ar: ["المعيار", "عملية", "خيط"],
            en: ["Criterion", "Process", "Thread"],
          },
          rows: [
            {
              cellsAr: [
                "العزل والأمن",
                "قوي بذاكرة منفصلة",
                "ضعيف بذاكرة مشتركة",
              ],
              cellsEn: [
                "Isolation/security",
                "Strong, separate memory",
                "Weak, shared memory",
              ],
            },
            {
              cellsAr: ["كلفة الإنشاء/التبديل", "أعلى", "أدنى"],
              cellsEn: ["Creation/switch cost", "Higher", "Lower"],
            },
            {
              cellsAr: ["التواصل", "IPC صريح", "ذاكرة مشتركة مباشرة"],
              cellsEn: [
                "Communication",
                "Explicit IPC",
                "Direct shared memory",
              ],
            },
            {
              cellsAr: ["أثر الانهيار", "محصور بها", "يسقط العملية كلها"],
              cellsEn: ["Crash impact", "Contained", "Drops whole process"],
            },
          ],
        },
      },
      {
        title: { ar: "مجمعات الخيوط وحجمها", en: "Thread pools and sizing" },
        paragraphs: {
          ar: [
            "مجمع بلا حدود عند فيض طلبات يخلق آلاف الخيوط فتنهار الذاكرة والجدولة؛ مجمع صغير جدًا يطيل الطابور. قاعدة بداية: لعمل حسابي خيوط بعدد النوى؛ لعمل منتظر شبكة/قرص أضعاف النوى بحسب نسبة الانتظار. طابور مهام محدود مع رفض/ضغط خلفي (Backpressure) يحمي النظام من الانهيار المتسلسل.",
            "راقب زمن الطابور لا عدد الخيوط فقط: طلب ينتظر في الطابور أطول من تنفيذه علامة مجمع صغير أو مهمة بطيئة تسد العمال. مهلات وحدود لكل مهمة تمنع عاملًا عالقًا من حجز المجمع.",
          ],
          en: [
            "An unbounded pool under request flood creates thousands of threads collapsing memory and scheduling; too small lengthens queues. Starting rule: compute work, threads equal cores; network/disk-waiting work, multiples of cores by wait ratio. A bounded task queue with rejection/backpressure protects against cascading collapse.",
            "Watch queue time, not just thread count: a request waiting longer than executing signals a small pool or a slow task clogging workers. Per-task timeouts prevent a stuck worker from holding the pool hostage.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from concurrent.futures import ThreadPoolExecutor\nimport time\ndef fetch(i): time.sleep(0.05); return i*i\nstart=time.time()\nwith ThreadPoolExecutor(max_workers=5) as pool:\n    print(list(pool.map(fetch, range(10))))\nprint('elapsed ~0.1s not 0.5s:', round(time.time()-start,2))",
          explanation: {
            ar: "عشر مهام منتظرة على خمسة عمال تنتهي في موجتين.",
            en: "Ten waiting tasks on five workers finish in two waves.",
          },
          expectedOutput: "[0, 1, 4, 9, 16, 25, 36, 49, 64, 81]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ خيوطك وراقبها",
            en: "Tip: name your threads and watch them",
          },
          body: {
            ar: "أسماء خيوط وصفية في سجلات وتفريغات (Thread Dump) تختصر تشخيص الجمود من ساعات لدقائق.",
            en: "Descriptive thread names in logs and thread dumps cut deadlock diagnosis from hours to minutes.",
          },
        },
      },
      {
        title: {
          ar: "قانون أمدال وحدود التوازي",
          en: "Amdahl's law and parallelism limits",
        },
        paragraphs: {
          ar: [
            "إذا كان 5% من العمل تسلسليًا حتمًا، فأقصى تسريع 20 ضعفًا ولو بألف نواة؛ وبـ8 نوى التسريع نحو 6 أضعاف. الاستثمار الأذكى تقليص الجزء التسلسلي والأقفال قبل شراء نوى. قياس نسبة التسلسلي من زمن التشغيل قبل الموازاة يمنع خيبة «أضفنا خيوطًا ولم يتسارع».",
            "أعباء خفية: تنافس أقفال، مشاركة زائفة لخطوط ذاكرة مؤقتة، وذاكرة/نطاق ترددي مشترك يتشبع. التوازي الناجح يقسم بيانات مستقلة فعلًا ويقلل نقاط التزامن.",
          ],
          en: [
            "If 5% of work is inherently serial, maximum speedup is 20x even with a thousand cores; with 8 cores about 6x. Smarter investment shrinks the serial part and locks before buying cores. Measuring serial fraction before parallelizing prevents 'we added threads and nothing sped up' disappointment.",
            "Hidden burdens: lock contention, false cache-line sharing, and shared memory bandwidth saturating. Successful parallelism partitions truly independent data and minimizes synchronization points.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def speedup(serial, cores):\n    return 1/((serial)+(1-serial)/cores)\nfor cores in [2,4,8,64,10000]:\n    print(cores, round(speedup(0.05,cores),2))",
          explanation: {
            ar: "تسلسلي 5% يخنق التسريع مهما زادت النوى.",
            en: "Five percent serial chokes speedup however many cores.",
          },
          expectedOutput: "2 1.9\n4 3.48\n8 5.93\n64 15.42\n10000 19.96",
        },
        callout: {
          kind: "note",
          title: { ar: "ملاحظة: GIL في Python", en: "Note: Python's GIL" },
          body: {
            ar: "قفل المفسر العام يجعل خيوط Python الحسابية لا تتوازى فعليًا؛ استخدم عمليات أو مكتبات تطلق القفل لعمل حسابي.",
            en: "The global interpreter lock keeps Python compute threads from truly paralleling; use processes or lock-releasing libraries for compute.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خيوط أكثر دائمًا أسرع",
          en: "Mistake: more threads always faster",
        },
        body: {
          ar: "فوق النوى لعمل حسابي: تبديل وتنافس بلا مكسب؛ قِس وحدّد المجمع.",
          en: "Beyond cores for compute: switching and contention without gain; measure and bound the pool.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشاركة بيانات بلا مزامنة",
          en: "Mistake: sharing data without synchronization",
        },
        body: {
          ar: "قراءة وكتابة متزامنة لمتغير سباق بيانات يفسد بصمت ومتقطعًا؛ الدرس القادم يعالجه.",
          en: "Concurrent read/write of a variable is a data race corrupting silently and intermittently; next lesson treats it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مجمع بلا طابور محدود",
          en: "Mistake: pool without bounded queue",
        },
        body: {
          ar: "فيض طلبات يراكم مهام حتى تنفد الذاكرة؛ ضغط خلفي ورفض مبكر أرحم.",
          en: "Request floods accumulate tasks until memory exhausts; backpressure and early rejection are kinder.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: حساب أمدال", en: "Exercise: Amdahl calculation" },
        prompt: {
          ar: "عمل 20% منه تسلسلي. احسب التسريع بـ4 و16 نواة والحد الأقصى النظري.",
          en: "Work is 20% serial. Compute speedup with 4 and 16 cores and the theoretical maximum.",
        },
        requirements: {
          ar: ["ثلاثة أرقام صحيحة.", "تعليق على جدوى شراء نوى."],
          en: ["Three correct numbers.", "Comment on buying more cores."],
        },
        hint: { ar: "الحد الأقصى 1/0.2.", en: "Maximum is 1/0.2." },
        solution: {
          language: "python",
          code: "s=lambda n:1/(0.2+0.8/n)\nprint(round(s(4),2), round(s(16),2), 1/0.2)",
          explanation: {
            ar: "من 4 إلى 16 نواة مكسب ضئيل؛ قلّص التسلسلي أولًا.",
            en: "From 4 to 16 cores gains little; shrink serial first.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تصميم مجمع خادم",
          en: "Exercise: server pool design",
        },
        prompt: {
          ar: "خادم 8 نوى، طلبات تنتظر قاعدة بيانات 90% من زمنها. اقترح حجم مجمع وطابورًا وسياسة فيض مع تعليل.",
          en: "An 8-core server, requests wait on database 90% of their time. Propose pool size, queue, and overflow policy with justification.",
        },
        requirements: {
          ar: ["حجم مبني على نسبة الانتظار.", "طابور محدود وضغط خلفي."],
          en: ["Size based on wait ratio.", "Bounded queue and backpressure."],
        },
        hint: {
          ar: "خيوط ≈ نوى/(1-نسبة انتظار).",
          en: "Threads ≈ cores/(1-wait ratio).",
        },
        solution: {
          language: "python",
          code: "cores=8; wait=0.9\nprint('threads ~', int(cores/(1-wait)))  # 80, bounded queue e.g. 200, reject 503 beyond",
          explanation: {
            ar: "ثمانون عاملًا وطابور محدود ورفض 503 عند الفيض.",
            en: "Eighty workers, bounded queue, 503 rejection on overflow.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخيط تيار تنفيذ بمكدس خاص وذاكرة مشتركة.",
      "العمليات تعزل، الخيوط تشارك وتخاطر.",
      "one-to-one نموذج الأنظمة الحديثة لتوازٍ حقيقي.",
      "مجمعات محدودة بطوابير محدودة تحمي الخوادم.",
      "قانون أمدال: التسلسلي يحد كل تسريع.",
    ],
    takeawaysEn: [
      "A thread is an execution stream with private stack, shared memory.",
      "Processes isolate; threads share and risk.",
      "One-to-one is the modern model for true parallelism.",
      "Bounded pools with bounded queues protect servers.",
      "Amdahl: the serial part bounds all speedup.",
    ],
    glossary: [
      {
        term: "الخيط (Thread)",
        definition: {
          ar: "تيار تنفيذ داخل عملية بمكدس خاص وذاكرة مشتركة.",
          en: "Execution stream inside a process, private stack, shared memory.",
        },
      },
      {
        term: "التزامن (Concurrency)",
        definition: {
          ar: "تداخل مهام زمنيًا دون اشتراط لحظة واحدة.",
          en: "Tasks overlapping in time without requiring simultaneity.",
        },
      },
      {
        term: "التوازي (Parallelism)",
        definition: {
          ar: "تنفيذ متزامن فعلي على نوى متعددة.",
          en: "Actual simultaneous execution on multiple cores.",
        },
      },
      {
        term: "مجمع الخيوط (Thread Pool)",
        definition: {
          ar: "عمال جاهزون يستلمون مهام من طابور.",
          en: "Ready workers taking tasks from a queue.",
        },
      },
      {
        term: "قانون أمدال (Amdahl's Law)",
        definition: {
          ar: "حد التسريع بنسبة العمل التسلسلي.",
          en: "Speedup bound set by serial work fraction.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Concurrency vs parallelism\nprint('concurrency: many tasks in progress')\nprint('parallelism: many tasks executing this instant')",
    quiz: [
      {
        questionAr: "ما الذي يخص الخيط وحده دون إخوته؟",
        questionEn: "What is private to a thread versus its siblings?",
        optionsAr: [
          "المكدس والسجلات وعداد البرنامج",
          "مساحة العناوين",
          "الملفات المفتوحة",
          "المتغيرات العامة",
        ],
        optionsEn: [
          "Stack, registers, program counter",
          "Address space",
          "Open files",
          "Global variables",
        ],
        answer: 0,
        explanationAr: "التنفيذ خاص والموارد مشتركة.",
        explanationEn: "Execution is private; resources are shared.",
      },
      {
        questionAr: "انهيار خيط بكتابة ذاكرة فاسدة غالبًا؟",
        questionEn: "A thread crashing via corrupt memory write usually?",
        optionsAr: [
          "يُحصر فيه فقط",
          "يسقط العملية كلها",
          "يعيد تشغيل الجهاز",
          "لا أثر له",
        ],
        optionsEn: [
          "Is contained to it",
          "Drops the whole process",
          "Reboots the machine",
          "Has no effect",
        ],
        answer: 1,
        explanationAr: "ذاكرة مشتركة تعني مصيرًا مشتركًا.",
        explanationEn: "Shared memory means shared fate.",
      },
      {
        questionAr: "عمل حسابي على 4 نوى بمجمع 200 خيط. التوقع؟",
        questionEn:
          "Compute work on 4 cores with a 200-thread pool. Expectation?",
        optionsAr: [
          "تسريع 50 ضعفًا",
          "توازٍ كامل",
          "تبديل وتنافس بلا مكسب يذكر",
          "استهلاك ذاكرة أقل",
        ],
        optionsEn: [
          "50x speedup",
          "Perfect parallelism",
          "Switching/contention, negligible gain",
          "Less memory use",
        ],
        answer: 2,
        explanationAr: "النوى تحدد التوازي الحسابي لا عدد الخيوط.",
        explanationEn: "Cores bound compute parallelism, not thread count.",
      },
      {
        questionAr: "جزء تسلسلي 25% يحد أقصى تسريع بـ؟",
        questionEn: "A 25% serial part caps maximum speedup at?",
        optionsAr: ["ضعفين", "25 ضعفًا", "لا حد", "أربعة أضعاف"],
        optionsEn: ["2x", "25x", "No limit", "4x"],
        answer: 3,
        explanationAr: "الحد 1/0.25 = 4.",
        explanationEn: "Limit is 1/0.25 = 4.",
      },
    ],
  },
  {
    slug: "cpu-scheduling-algorithms",
    titleAr:
      "جدولة المعالج (CPU Scheduling): من يعمل الآن؟ عدالة واستجابة وإنتاجية",
    titleEn:
      "CPU scheduling: who runs now? Fairness, responsiveness, throughput",
    summaryAr:
      "المجدول (Scheduler) يقرر كل بضعة ميلي ثانية أي عملية جاهزة تأخذ المعالج. ندرس مقاييس الأداء، وخوارزميات FCFS وSJF وRound Robin والأولوية وMLFQ، ومشاكل المجاعة وانعكاس الأولوية، وكيف توازن الأنظمة الحديثة بين استجابة سطح المكتب وإنتاجية الخادم.",
    summaryEn:
      "The scheduler decides every few milliseconds which ready process gets the CPU. We study performance metrics, FCFS, SJF, Round Robin, priority and MLFQ algorithms, starvation and priority inversion, and how modern systems balance desktop responsiveness with server throughput.",
    duration: "70 دقيقة",
    source: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    prerequisitesAr: ["حالات العملية والمؤقت الاستباقي.", "حساب متوسطات بسيط."],
    prerequisitesEn: [
      "Process states and the preemption timer.",
      "Simple average calculations.",
    ],
    objectivesAr: [
      "حساب زمن الإنجاز والانتظار والاستجابة لجدولة معطاة.",
      "مقارنة FCFS وSJF وRound Robin بأمثلة عددية.",
      "شرح MLFQ وقواعده وتكييفه مع سلوك العمليات.",
      "تشخيص المجاعة وانعكاس الأولوية وعلاجهما.",
      "اختيار شريحة زمنية بمقايضة استجابة وتبديل.",
    ],
    objectivesEn: [
      "Compute turnaround, waiting, and response time for a given schedule.",
      "Compare FCFS, SJF, and Round Robin numerically.",
      "Explain MLFQ rules and adaptation to process behaviour.",
      "Diagnose starvation and priority inversion and their cures.",
      "Choose a time slice trading responsiveness against switching.",
    ],
    explanationAr: [
      "المجدول يوازن أهدافًا متصارعة: إنتاجية (Throughput) مهام منجزة بالثانية، زمن إنجاز (Turnaround) من الوصول للانتهاء، زمن استجابة (Response) حتى أول تنفيذ، عدالة (Fairness) لا تجويع لأحد، واستغلال معالج لا خمول مع جاهزات. لا خوارزمية تفوز بكلها؛ سطح المكتب يقدس الاستجابة، وخادم الدفعات الإنتاجية.",
      "أبسطها القادم أولًا يُخدم أولًا (FCFS): عادلة بالترتيب لكن عملية طويلة أمام قصيرات تخلق تأثير القافلة (Convoy Effect) فينتظر الجميع. الأقصر أولًا (SJF) يقلل متوسط الانتظار رياضيًا لكنه يحتاج معرفة زمن التنفيذ مسبقًا — مستحيلة بدقة — ويجوّع الطويلات مع تدفق قصيرات. عمليًا تقدّر الأنظمة الزمن القادم من الماضي بمتوسط أسي.",
      "الدوران (Round Robin) يمنح كل جاهزة شريحة زمنية (Quantum) ثم ينتقل للتالية: استجابة ممتازة وعدالة تقريبية. شريحة صغيرة جدًا تهدر تبديلات؛ كبيرة جدًا تقترب من FCFS وتتأخر الاستجابة. جدولة الأولوية تخدم الأهم أولًا لكنها تجوّع المنخفض؛ العلاج الشيخوخة (Aging): رفع أولوية المنتظر تدريجيًا.",
      "طوابير التغذية الراجعة متعددة المستويات (MLFQ) تخمن طبيعة العملية من سلوكها: تبدأ عالية، من تستنفد شريحتها تنزل مستوى (حسابية)، من تحجب مبكرًا تبقى عالية (تفاعلية)، ورفع دوري للكل يمنع المجاعة. مجدولات حديثة كـCFS في Linux توزع زمنًا افتراضيًا بعدالة مرجحة بالأولوية بدل طوابير صارمة.",
    ],
    explanationEn: [
      "The scheduler balances conflicting goals: throughput of finished jobs, turnaround from arrival to completion, response time to first run, fairness with no starvation, and CPU utilization with no idle while ready work exists. No algorithm wins all; desktops worship responsiveness, batch servers throughput.",
      "Simplest is first-come-first-served: order-fair, but a long job ahead of short ones creates the convoy effect making all wait. Shortest-job-first mathematically minimizes average waiting but needs knowing runtimes ahead—impossible exactly—and starves long jobs under short-job streams. Practically systems estimate next burst from the past via exponential averaging.",
      "Round Robin gives each ready process a time quantum then moves on: excellent response and approximate fairness. Too small a quantum wastes switches; too large approaches FCFS delaying response. Priority scheduling serves the important first but starves the low; the cure is aging: gradually raising waiting priority.",
      "Multilevel feedback queues guess process nature from behaviour: start high, quantum-exhausters sink (compute-bound), early blockers stay high (interactive), periodic boost prevents starvation. Modern schedulers like Linux CFS distribute virtual time with priority-weighted fairness instead of rigid queues.",
    ],
    sections: [
      {
        title: {
          ar: "حساب المقاييس بمثال عددي",
          en: "Computing metrics numerically",
        },
        paragraphs: {
          ar: [
            "ثلاث مهام تصل معًا بأزمنة تنفيذ 24 و3 و3. بـFCFS بالترتيب المعطى تنتهي عند 24 و27 و30 فمتوسط إنجاز 27. بـSJF الترتيب 3،3،24 تنتهي 3 و6 و30 فمتوسط 13. نفس العمل الكلي، ونصف الانتظار تقريبًا بترتيب أذكى — قوة الجدولة وخطورة ترتيب سيئ.",
            "لكن SJF يظلم الطويلة: انتهاؤها تأخر من 24 إلى 30، ومع قصيرات متدفقة قد لا تنتهي أبدًا. مقياس واحد يخدع؛ انظر التوزيع والأسوأ لا المتوسط فقط، خاصة لخدمات بوعود زمن استجابة (SLO).",
          ],
          en: [
            "Three jobs arrive together with bursts 24, 3, 3. FCFS in given order finishes at 24, 27, 30: average turnaround 27. SJF order 3, 3, 24 finishes 3, 6, 30: average 13. Same total work, roughly half the waiting via smarter order—the power of scheduling and danger of bad order.",
            "But SJF wrongs the long job: its finish slips 24 to 30, and under streaming short jobs it may never finish. One metric deceives; examine distribution and worst case, not just average, especially for services with response-time promises (SLOs).",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def avg_turnaround(order):\n    t=0; total=0\n    for burst in order:\n        t+=burst; total+=t\n    return total/len(order)\nprint('FCFS', avg_turnaround([24,3,3]))\nprint('SJF ', avg_turnaround([3,3,24]))",
          explanation: {
            ar: "نفس المهام، ترتيب مختلف، متوسط إنجاز مختلف جذريًا.",
            en: "Same jobs, different order, radically different average turnaround.",
          },
          expectedOutput: "FCFS 27.0\nSJF  13.0",
        },
        table: {
          title: {
            ar: "قرار: أي خوارزمية لأي حمل؟",
            en: "Decision: which algorithm for which load?",
          },
          headers: {
            ar: ["الحمل", "الاختيار", "السبب"],
            en: ["Load", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "دفعات معروفة الأزمنة",
                "SJF تقريبي",
                "أدنى متوسط انتظار",
              ],
              cellsEn: [
                "Known-length batches",
                "Approximate SJF",
                "Lowest average waiting",
              ],
            },
            {
              cellsAr: [
                "سطح مكتب تفاعلي",
                "Round Robin/MLFQ",
                "استجابة وعدالة",
              ],
              cellsEn: [
                "Interactive desktop",
                "Round Robin/MLFQ",
                "Response and fairness",
              ],
            },
            {
              cellsAr: [
                "مهام بأهمية متفاوتة",
                "أولوية + شيخوخة",
                "أهمية بلا مجاعة",
              ],
              cellsEn: [
                "Varying importance",
                "Priority + aging",
                "Importance without starvation",
              ],
            },
            {
              cellsAr: [
                "زمن حقيقي بمواعيد",
                "أقرب موعد أولًا EDF",
                "احترام المواعيد النهائية",
              ],
              cellsEn: [
                "Real-time deadlines",
                "Earliest-deadline-first",
                "Meet deadlines",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "Round Robin واختيار الشريحة",
          en: "Round Robin and quantum choice",
        },
        paragraphs: {
          ar: [
            "شريحة 10ms مع تبديل 0.1ms هدر 1% تقريبًا واستجابة قصوى لعشر عمليات نحو 90ms — مقبول تفاعليًا. شريحة 1ms هدر 10% وبرودة ذاكرة مؤقتة؛ شريحة 100ms استجابة تقارب ثانية لعشر عمليات — إحساس تجمد. الأنظمة التفاعلية تختار بضعة ميلي ثوانٍ وتعدل ديناميكيًا.",
            "عمليات تحجب للإدخال/الإخراج قبل استنفاد شريحتها يجب ألا تعاقب؛ مكافأتها بأولوية عند العودة تحفظ استجابة الواجهات. هذا تمييز تفاعلي/حسابي تستغله MLFQ وCFS بطرق مختلفة.",
          ],
          en: [
            "A 10ms quantum with 0.1ms switch wastes ~1% and worst response for ten processes is ~90ms—interactively acceptable. A 1ms quantum wastes 10% plus cache coldness; 100ms gives near-second response for ten—frozen feel. Interactive systems pick a few milliseconds and adapt dynamically.",
            "Processes blocking for I/O before exhausting quantum must not be punished; rewarding them on return preserves UI responsiveness. This interactive/compute distinction is exploited differently by MLFQ and CFS.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Round Robin simulation: bursts with quantum\nfrom collections import deque\nq=deque([('A',24),('B',3),('C',3)]); quantum=4; t=0; done={}\nwhile q:\n    name,burst=q.popleft(); run=min(quantum,burst); t+=run\n    if burst>run: q.append((name,burst-run))\n    else: done[name]=t\nprint('finish times', done)",
          explanation: {
            ar: "محاكاة دوران بشريحة 4: القصيرتان تنتهيان مبكرًا.",
            en: "Round Robin simulation quantum 4: short jobs finish early.",
          },
          expectedOutput: "finish times {'B': 7, 'C': 10, 'A': 30}",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: nice وrenice لأولوياتك",
            en: "Tip: nice and renice for your priorities",
          },
          body: {
            ar: "مهمة خلفية ثقيلة؟ شغّلها بـnice -n 10 فتتنازل للواجهة دون أن تتجوع.",
            en: "Heavy background task? Run it with nice -n 10 to yield to the UI without starving.",
          },
        },
      },
      {
        title: {
          ar: "مجاعة وانعكاس أولوية",
          en: "Starvation and priority inversion",
        },
        paragraphs: {
          ar: [
            "المجاعة (Starvation) انتظار بلا نهاية لعملية منخفضة الأولوية تحت تدفق أعلى منها؛ الشيخوخة والرفع الدوري علاجها. انعكاس الأولوية (Priority Inversion) أدهى: عالية تنتظر قفلًا بيد منخفضة، ومتوسطة تستبق المنخفضة فتتأخر العالية فعليًا — عطل مركبة Mars Pathfinder الشهير. العلاج وراثة الأولوية: حامل القفل يرث أولوية المنتظر مؤقتًا.",
            "في الأنظمة اليومية يظهر الانعكاس كبطء واجهة رغم أولويتها لأن خيطًا خلفيًا يمسك قفلًا مشتركًا. تقصير مقاطع القفل وتقليل المشاركة وقاية خير من علاج.",
          ],
          en: [
            "Starvation is endless waiting for a low-priority process under higher-priority streams; aging and periodic boost cure it. Priority inversion is subtler: high waits on a lock held by low, medium preempts low, so high effectively delays—the famous Mars Pathfinder fault. Cure is priority inheritance: the lock holder temporarily inherits the waiter's priority.",
            "Daily systems show inversion as UI slowness despite its priority because a background thread holds a shared lock. Shortening lock sections and reducing sharing beat cure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Aging: waiting raises effective priority\nprocs=[('low',1,0),('mid',5,0)]  # name, base priority, waited\nfor tick in range(5):\n    procs=[(n,p,w+1) for n,p,w in procs]\n    eff={n:p+w for n,p,w in procs}\n    print(tick, eff)",
          explanation: {
            ar: "الشيخوخة ترفع المنخفضة حتى تنافس فلا تتجوع.",
            en: "Aging raises the low until it competes, preventing starvation.",
          },
          expectedOutput: "0 {'low': 2, 'mid': 6}\n1 {'low': 3, 'mid': 7}\n2 {'low': 4, 'mid': 8}\n3 {'low': 5, 'mid': 9}\n4 {'low': 6, 'mid': 10}",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أولوية زمن حقيقي بلا حذر تجمّد النظام",
            en: "Warning: careless real-time priority freezes the system",
          },
          body: {
            ar: "عملية زمن حقيقي في حلقة لا تحجب تستطيع احتكار معالج كامل؛ امنحها لمهام قصيرة موثوقة فقط.",
            en: "A real-time process in a non-blocking loop can monopolize a whole CPU; grant it only to short trusted tasks.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين المتوسط ونسيان الأسوأ",
          en: "Mistake: optimizing average, forgetting worst case",
        },
        body: {
          ar: "متوسط جميل مع ذيل انتظار كارثي يكسر تجربة المستخدم ووعود الخدمة؛ راقب النسب المئوية العليا.",
          en: "A pretty average with catastrophic tail waiting breaks user experience and service promises; watch high percentiles.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شريحة صغيرة جدًا لاستجابة أسرع",
          en: "Mistake: tiny quantum for faster response",
        },
        body: {
          ar: "تبديلات وبرودة ذاكرة تلتهم المكسب؛ الاستجابة تتحسن حتى نقطة ثم تنهار الإنتاجية.",
          en: "Switching and cache coldness eat the gain; response improves to a point then throughput collapses.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أولويات قصوى لكل شيء مهم",
          en: "Mistake: maximum priority for everything important",
        },
        body: {
          ar: "إذا كل شيء عاجل فلا شيء عاجل؛ الأولويات النسبية تفقد معناها وتجوّع الباقي.",
          en: "If everything is urgent nothing is; relative priorities lose meaning and starve the rest.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قارن ثلاث خوارزميات",
          en: "Exercise: compare three algorithms",
        },
        prompt: {
          ar: "مهام بأزمنة 6،8،7،3 تصل معًا. احسب متوسط الإنجاز لـFCFS وSJF وRound Robin بشريحة 2.",
          en: "Jobs with bursts 6,8,7,3 arrive together. Compute average turnaround for FCFS, SJF, and Round Robin quantum 2.",
        },
        requirements: {
          ar: ["ثلاثة متوسطات صحيحة.", "تعليق مقايضة استجابة/إنجاز."],
          en: [
            "Three correct averages.",
            "Trade-off comment response/turnaround.",
          ],
        },
        hint: {
          ar: "حاكِ الدوران خطوة خطوة أو بكود.",
          en: "Simulate Round Robin step by step or in code.",
        },
        solution: {
          language: "python",
          code: "from collections import deque\ndef fcfs(o):\n t=s=0\n for b in o: t+=b; s+=t\n return s/len(o)\nprint('FCFS',fcfs([6,8,7,3]),'SJF',fcfs([3,6,7,8]))\nq=deque([6,8,7,3]); t=s=0\nwhile q:\n b=q.popleft(); r=min(2,b); t+=r\n if b>r: q.append(b-r)\n else: s+=t\nprint('RR',s/4)",
          explanation: {
            ar: "SJF أفضل إنجازًا، والدوران أفضل استجابة أولى.",
            en: "SJF best turnaround, Round Robin best first response.",
          },
        },
      },
      {
        title: { ar: "تمرين: شخّص مجاعة", en: "Exercise: diagnose starvation" },
        prompt: {
          ar: "مهمة نسخ احتياطي منخفضة الأولوية لا تتقدم أبدًا نهارًا. اشرح السبب وعلاجين.",
          en: "A low-priority backup task never progresses by day. Explain cause and two cures.",
        },
        requirements: {
          ar: ["ربط بتدفق أولوية أعلى.", "شيخوخة أو نافذة مجدولة."],
          en: ["Link to higher-priority stream.", "Aging or scheduled window."],
        },
        hint: {
          ar: "ليست معطوبة؛ المجدول يفضل غيرها دائمًا.",
          en: "Not broken; scheduler always prefers others.",
        },
        solution: {
          language: "bash",
          code: "nice -n 5 backup.sh   # modest lowering, aging still lifts it\n# or schedule at night: 0 2 * * * backup.sh",
          explanation: {
            ar: "أولوية معتدلة مع شيخوخة أو نافذة ليلية هادئة.",
            en: "Modest priority with aging or a quiet night window.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المجدول يوازن إنتاجية وإنجازًا واستجابة وعدالة.",
      "FCFS تعاني القافلة، SJF أمثل متوسطًا ومجوّعة للطويل.",
      "Round Robin استجابة بشريحة مضبوطة بعناية.",
      "MLFQ تتعلم طبيعة العملية من سلوكها.",
      "شيخوخة ووراثة أولوية تعالجان المجاعة والانعكاس.",
    ],
    takeawaysEn: [
      "The scheduler balances throughput, turnaround, response, fairness.",
      "FCFS suffers convoy; SJF optimal average, starves long jobs.",
      "Round Robin gives response with carefully tuned quantum.",
      "MLFQ learns process nature from behaviour.",
      "Aging and priority inheritance cure starvation and inversion.",
    ],
    glossary: [
      {
        term: "المجدول (Scheduler)",
        definition: {
          ar: "مكون النواة المختار العملية الجاهزة التالية.",
          en: "Kernel component choosing the next ready process.",
        },
      },
      {
        term: "الشريحة الزمنية (Quantum)",
        definition: {
          ar: "أقصى زمن تشغيل متواصل قبل الاستباق.",
          en: "Maximum continuous run before preemption.",
        },
      },
      {
        term: "زمن الإنجاز (Turnaround Time)",
        definition: {
          ar: "من وصول المهمة حتى انتهائها.",
          en: "From job arrival to completion.",
        },
      },
      {
        term: "المجاعة (Starvation)",
        definition: {
          ar: "انتظار بلا نهاية بسبب أولوية منخفضة.",
          en: "Endless waiting due to low priority.",
        },
      },
      {
        term: "انعكاس الأولوية (Priority Inversion)",
        definition: {
          ar: "عالية تتأخر لقفل بيد منخفضة تستبقها متوسطة.",
          en: "High delayed by lock held by low preempted by medium.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# MLFQ intuition: interactive stays high, compute sinks\nlevels={'editor':'high (blocks early)','compiler':'low (uses quantum)'}\nfor p,l in levels.items(): print(p,'->',l)",
    quiz: [
      {
        questionAr: "عملية طويلة أمام قصيرات في FCFS تسبب؟",
        questionEn: "A long job ahead of short ones in FCFS causes?",
        optionsAr: [
          "تأثير القافلة وانتظار الجميع",
          "مجاعة الطويلة",
          "استجابة أسرع",
          "تبديلات أقل فائدة",
        ],
        optionsEn: [
          "Convoy effect, all wait",
          "Starvation of long",
          "Faster response",
          "Fewer useful switches",
        ],
        answer: 0,
        explanationAr: "القصيرات تنتظر الطويلة كقافلة خلف شاحنة.",
        explanationEn:
          "Short jobs wait behind the long like a convoy behind a truck.",
      },
      {
        questionAr: "SJF يقلل متوسط الانتظار لكن مشكلته العملية؟",
        questionEn: "SJF minimizes average waiting but its practical problem?",
        optionsAr: [
          "بطيء الحساب",
          "يحتاج زمن تنفيذ مسبقًا ويجوّع الطويلات",
          "لا يعمل مع مؤقت",
          "يستهلك ذاكرة",
        ],
        optionsEn: [
          "Slow to compute",
          "Needs runtimes ahead and starves long jobs",
          "Fails with timer",
          "Uses memory",
        ],
        answer: 1,
        explanationAr: "الزمن المستقبلي مجهول والتجويع حقيقي.",
        explanationEn: "Future runtime is unknown and starvation real.",
      },
      {
        questionAr: "شريحة Round Robin صغيرة جدًا تؤدي إلى؟",
        questionEn: "Too small a Round Robin quantum leads to?",
        optionsAr: [
          "إنتاجية أعلى دائمًا",
          "مجاعة",
          "هدر تبديلات وبرودة ذاكرة مؤقتة",
          "لا أثر",
        ],
        optionsEn: [
          "Always higher throughput",
          "Starvation",
          "Switch waste and cache coldness",
          "No effect",
        ],
        answer: 2,
        explanationAr: "كلفة التبديل تصبح نسبة كبيرة من الشريحة.",
        explanationEn: "Switch cost becomes a large fraction of quantum.",
      },
      {
        questionAr: "علاج انعكاس الأولوية؟",
        questionEn: "Cure for priority inversion?",
        optionsAr: [
          "قتل العالية",
          "شريحة أكبر",
          "ذاكرة أكثر",
          "وراثة الأولوية لحامل القفل",
        ],
        optionsEn: [
          "Kill the high",
          "Bigger quantum",
          "More memory",
          "Priority inheritance for lock holder",
        ],
        answer: 3,
        explanationAr: "الحامل يرث أولوية المنتظر فينهي بسرعة.",
        explanationEn:
          "Holder inherits waiter's priority and finishes quickly.",
      },
    ],
  },
  {
    slug: "synchronization-race-conditions",
    titleAr:
      "المزامنة وحالات السباق (Synchronization & Race Conditions): أقفال وسمافورات ومراقبون",
    titleEn:
      "Synchronization and race conditions: locks, semaphores, and monitors",
    summaryAr:
      "عندما تتشارك الخيوط بيانات، يولد سباق البيانات (Data Race) ويفسد بصمت. ندرس المنطقة الحرجة، والأقفال المتبادلة (Mutex)، والسمافورات (Semaphores)، ومتغيرات الشرط (Condition Variables)، ونمط المنتج-المستهلك، ومخاطر الانتظار المشغول والأقفال الدقيقة.",
    summaryEn:
      "When threads share data, data races are born and corrupt silently. We study critical sections, mutex locks, semaphores, condition variables, the producer-consumer pattern, and dangers of busy waiting and fine-grained locking.",
    duration: "70 دقيقة",
    source: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    prerequisitesAr: [
      "الخيوط والذاكرة المشتركة من الدرس السابق.",
      "فكرة عدّاد يزيد بقراءة-تعديل-كتابة.",
    ],
    prerequisitesEn: [
      "Threads and shared memory from previous lesson.",
      "Counter increment as read-modify-write.",
    ],
    objectivesAr: [
      "تعريف سباق البيانات والمنطقة الحرجة.",
      "استخدام mutex لحماية ثابت مشترك.",
      "التمييز بين سمافور عدّي وثنائي ومتغير شرط.",
      "بناء منتج-مستهلك بمخزن محدود آمن.",
      "تجنب انتظار مشغول وتنافس أقفال مفرط.",
    ],
    objectivesEn: [
      "Define data race and critical section.",
      "Use a mutex to protect a shared invariant.",
      "Distinguish counting/binary semaphores and condition variables.",
      "Build a safe bounded-buffer producer-consumer.",
      "Avoid busy waiting and excessive lock contention.",
    ],
    explanationAr: [
      "زيادة عدّاد تبدو تعليمة واحدة لكنها ثلاث: اقرأ، زد، اكتب. خيطان يقرآن 5 معًا ويكتبان 6 معًا فيضيع تحديث. سباق البيانات (Data Race) وصولان متزامنان لذاكرة مشتركة أحدهما كتابة بلا مزامنة، ونتيجته تعتمد على توقيت الجدولة — عطل متقطع يختفي عند التصحيح ويظهر في الإنتاج. المنطقة الحرجة (Critical Section) كود يمس بيانات مشتركة ويجب أن ينفذه خيط واحد في كل مرة.",
      "القفل المتبادل (Mutex) بوابة المنطقة الحرجة: lock قبل الدخول وunlock بعده، ومن يجد القفل مشغولًا ينام في طابور النواة بدل الدوران. القواعد الذهبية: مقطع حرج قصير، لا نداءات حاجبة داخله، تحرير في كل المسارات (RAII/with)، وترتيب أقفال ثابت عند تعددها. قفل يحمي ثابتًا (Invariant) لا متغيرًا منفردًا؛ وثّق ما يحميه كل قفل.",
      "السمافور (Semaphore) عدّاد إشارات: wait ينقص وينام عند الصفر، signal يزيد ويوقظ. العدّي يدير موارد محدودة كمقاعد اتصال قاعدة بيانات؛ الثنائي يشبه قفلًا لكن بلا مالك. متغير الشرط (Condition Variable) يتيح نومًا حتى يتحقق شرط يعلنه آخر، دائمًا مقترنًا بقفل وحلقة فحص شرط — لأن الإيقاظ قد يكون زائفًا أو يسبقك خيط آخر.",
      "المنتج-المستهلك (Producer-Consumer) بمخزن محدود يجمع الكل: منتج يملأ وينام عند الامتلاء، مستهلك يفرغ وينام عند الفراغ، بقفل للبنية ومتغيري شرط أو سمافورين للعد. الانتظار المشغول (Busy Waiting) دوران يهدر معالجًا إلا لمقاطع نانوية على نوى متعددة (Spinlock). أقفال دقيقة كثيرة تقلل التنافس لكنها تعقد الترتيب والجمود؛ ابدأ خشنًا وقِس.",
    ],
    explanationEn: [
      "Incrementing a counter looks like one instruction but is three: read, add, write. Two threads read 5 together and write 6 together, losing an update. A data race is concurrent accesses to shared memory, one a write, without synchronization; outcome depends on scheduling timing—an intermittent fault vanishing under debugging, appearing in production. A critical section touches shared data and must run one thread at a time.",
      "A mutex gates the critical section: lock before, unlock after; whoever finds it busy sleeps in a kernel queue instead of spinning. Golden rules: short critical section, no blocking calls inside, release on every path (RAII/with), fixed lock ordering when multiple. A lock protects an invariant, not a lone variable; document what each lock guards.",
      "A semaphore is a signalling counter: wait decrements and sleeps at zero, signal increments and wakes. Counting semaphores manage limited resources like database connection slots; binary resembles a lock without ownership. A condition variable allows sleeping until a condition another announces, always paired with a lock and a condition-check loop—because wakeups may be spurious or another thread may beat you.",
      "Bounded-buffer producer-consumer combines all: producer fills and sleeps when full, consumer empties and sleeps when empty, with a lock for structure and two condition variables or semaphores for counts. Busy waiting spins wasting CPU except for nanosecond sections on multiple cores (spinlock). Many fine locks reduce contention but complicate ordering and deadlock; start coarse and measure.",
    ],
    sections: [
      {
        title: { ar: "عدّاد آمن بقفل", en: "A safe counter with a lock" },
        paragraphs: {
          ar: [
            "نفس عدّاد الدرس السابق مع قفل حول الزيادة يعطي النتيجة الصحيحة دائمًا، بثمن تسلسل الزيادات. بدائل أسرع: عمليات ذرية (Atomic) لعدّاد منفرد، أو عدّادات محلية لكل خيط تُجمع عند النهاية فتلغي التنافس أصلًا. أفضل مزامنة هي التي لا تحتاجها بتصميم يقسم البيانات.",
            "قفل حول كل زيادة صغيرة في حلقة ضيقة قد يبطئ أكثر من خيط واحد؛ تجميع زيادات محلية ثم قفل مرة واحدة نمط أداء أساسي في الأنظمة المتزامنة.",
          ],
          en: [
            "The previous lesson's counter with a lock around increment always yields correctness, at the price of serializing increments. Faster alternatives: atomic operations for a lone counter, or per-thread local counters summed at the end eliminating contention entirely. The best synchronization is the one design partitioning makes unnecessary.",
            "Locking every tiny increment in a tight loop can be slower than one thread; batching local increments then locking once is a core concurrent-performance pattern.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import threading\ncounter=[0]; lock=threading.Lock()\ndef bump():\n    for _ in range(100000):\n        with lock: counter[0]+=1\nts=[threading.Thread(target=bump) for _ in range(2)]\n[t.start() for t in ts]; [t.join() for t in ts]\nprint('safe counter:', counter[0])",
          explanation: {
            ar: "قفل حول المنطقة الحرجة يضمن 200000 دائمًا.",
            en: "Lock around critical section guarantees 200000 always.",
          },
          expectedOutput: "safe counter: 200000",
        },
        table: {
          title: {
            ar: "قرار: أي أداة مزامنة؟",
            en: "Decision: which synchronization tool?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "مثال"],
            en: ["Need", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: ["استبعاد متبادل لثابت", "Mutex", "تحديث رصيد وقيود"],
              cellsEn: [
                "Mutual exclusion for invariant",
                "Mutex",
                "Balance and ledger update",
              ],
            },
            {
              cellsAr: ["عدّ موارد محدودة", "سمافور عدّي", "مقاعد اتصالات"],
              cellsEn: [
                "Count limited resources",
                "Counting semaphore",
                "Connection slots",
              ],
            },
            {
              cellsAr: ["نوم حتى شرط", "متغير شرط + قفل", "مخزن غير فارغ"],
              cellsEn: [
                "Sleep until condition",
                "Condition variable + lock",
                "Buffer non-empty",
              ],
            },
            {
              cellsAr: ["عدّاد منفرد ساخن", "ذري أو محلي مجمع", "إحصاء طلبات"],
              cellsEn: [
                "Hot lone counter",
                "Atomic or batched local",
                "Request statistics",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "منتج-مستهلك بمخزن محدود",
          en: "Bounded-buffer producer-consumer",
        },
        paragraphs: {
          ar: [
            "طابور Python queue.Queue يطبق النمط جاهزًا بقفل ومتغيرات شرط داخلية وحد أقصى يطبق ضغطًا خلفيًا على المنتج السريع. بناء يدوي تعليميًا يكشف الحاجة لشرطين: غير ممتلئ للمنتج وغير فارغ للمستهلك، وحلقة فحص حول كل انتظار.",
            "إغلاق نظيف يحتاج إشارة إنهاء: قيمة حارسة (Sentinel) لكل مستهلك أو علم إغلاق مع إيقاظ الكل، وإلا علقت خيوط منتظرة عند إيقاف الخدمة.",
          ],
          en: [
            "Python's queue.Queue implements the pattern ready-made with internal lock and condition variables and a maximum applying backpressure to fast producers. Building manually reveals the need for two conditions: not-full for producer, not-empty for consumer, and a check loop around each wait.",
            "Clean shutdown needs a termination signal: a sentinel value per consumer or a closing flag waking all, else threads hang waiting at service stop.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import queue, threading\nq=queue.Queue(maxsize=2)\ndef producer():\n    for i in range(5): q.put(i); print('produced',i)\n    q.put(None)\ndef consumer():\n    while (item:=q.get()) is not None: print('consumed',item)\nt=threading.Thread(target=consumer); t.start(); producer(); t.join()",
          explanation: {
            ar: "مخزن محدود يضغط المنتج ويوقظ المستهلك بأمان.",
            en: "Bounded buffer backpressures producer and wakes consumer safely.",
          },
          expectedOutput: "produced 0\nproduced 1\nconsumed 0\nconsumed 1\nproduced 2\nproduced 3\nconsumed 2\nconsumed 3\nproduced 4\nconsumed 4",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مكتبات آمنة خيطيًا أولًا",
            en: "Tip: thread-safe libraries first",
          },
          body: {
            ar: "طوابير ومجموعات متزامنة جاهزة مختبرة أفضل من أقفال يدوية حول بنى عادية.",
            en: "Ready tested concurrent queues/collections beat hand locks around ordinary structures.",
          },
        },
      },
      {
        title: {
          ar: "تنافس الأقفال وقياسه",
          en: "Lock contention and measuring it",
        },
        paragraphs: {
          ar: [
            "قفل ساخن يتنافس عليه مئات الخيوط يحوّل التوازي إلى تسلسل مع كلفة تبديل. أعراضه: نوى مشغولة وإنتاجية ثابتة وطوابير انتظار قفل طويلة في ملفات تعريف الأداء. علاجات مرتبة: تقصير المقطع، تقسيم البيانات، أقفال قراءة-كتابة لقراءة غالبة، نسخ-عند-الكتابة لبنى مقروءة كثيرًا.",
            "قفل قراءة-كتابة يسمح بقراء متزامنين وكاتب وحيد، لكن كتّابًا متكررين أو قراءً لا ينقطعون قد يجوّعون الطرف الآخر؛ سياسات عدالة في التنفيذ تقرر. لا تعقّد قبل قياس يثبت أن القفل هو الاختناق.",
          ],
          en: [
            "A hot lock contended by hundreds of threads turns parallelism into serialization plus switching cost. Symptoms: busy cores, flat throughput, long lock-wait queues in profiles. Ordered cures: shorten section, partition data, read-write locks for read-heavy, copy-on-write for frequently read structures.",
            "A read-write lock allows concurrent readers and a single writer, but frequent writers or endless readers can starve the other side; implementation fairness policies decide. Do not complicate before measurement proves the lock is the bottleneck.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Batched local counting removes lock contention\nimport threading\npartials=[0,0]\ndef work(idx):\n    local=sum(1 for _ in range(100000))\n    partials[idx]=local\nts=[threading.Thread(target=work,args=(i,)) for i in range(2)]\n[t.start() for t in ts]; [t.join() for t in ts]\nprint('total without hot lock:', sum(partials))",
          explanation: {
            ar: "تقسيم البيانات يلغي القفل الساخن أصلًا.",
            en: "Partitioning data eliminates the hot lock entirely.",
          },
          expectedOutput: "total without hot lock: 200000",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تحجب وأنت تمسك قفلًا",
            en: "Warning: never block while holding a lock",
          },
          body: {
            ar: "نداء شبكة أو قرص داخل مقطع حرج يجمّد كل منتظري القفل؛ اجلب البيانات أولًا ثم اقفل للتحديث القصير.",
            en: "A network or disk call inside a critical section freezes all lock waiters; fetch data first, then lock for the short update.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص ثم تصرف بلا قفل",
          en: "Mistake: check-then-act without a lock",
        },
        body: {
          ar: "«إن لم يوجد أنشئه» بلا قفل يخلق نسختين عند تزامن؛ الفحص والتصرف وحدة حرجة واحدة.",
          en: "'If absent create it' without a lock creates duplicates under concurrency; check and act are one critical unit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: انتظار شرط بـif لا while",
          en: "Mistake: waiting on condition with if not while",
        },
        body: {
          ar: "إيقاظ زائف أو منافس أسرع يكسر الشرط؛ أعد الفحص في حلقة دائمًا.",
          en: "Spurious wakeup or faster competitor breaks the condition; always recheck in a loop.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قفل لكل متغير منفرد",
          en: "Mistake: a lock per lone variable",
        },
        body: {
          ar: "ثابت يربط متغيرين يحتاج قفلًا واحدًا حولهما معًا وإلا رأى قارئ حالة نصف محدثة.",
          en: "An invariant linking two variables needs one lock around both, else readers see half-updated state.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أصلح سباق حجز",
          en: "Exercise: fix a booking race",
        },
        prompt: {
          ar: "نظام حجز مقاعد: خيطان يفحصان توفر مقعد ثم يحجزانه فيحجزان نفس المقعد. اكتب نسخة آمنة بقفل واختبرها بخيوط كثيرة.",
          en: "Seat booking: two threads check availability then book, double-booking one seat. Write a lock-safe version and test with many threads.",
        },
        requirements: {
          ar: ["فحص وحجز داخل قفل واحد.", "اختبار يؤكد حجزًا واحدًا فقط."],
          en: [
            "Check and book inside one lock.",
            "Test confirms exactly one booking.",
          ],
        },
        hint: {
          ar: "الثابت: مقعد واحد لحاجز واحد.",
          en: "Invariant: one seat, one booker.",
        },
        solution: {
          language: "python",
          code: "import threading\nseat={'taken':False}; lock=threading.Lock(); wins=[]\ndef book(name):\n    with lock:\n        if not seat['taken']:\n            seat['taken']=True; wins.append(name)\nts=[threading.Thread(target=book,args=(i,)) for i in range(20)]\n[t.start() for t in ts]; [t.join() for t in ts]\nprint('winners:', wins)",
          explanation: {
            ar: "القفل يجعل الفحص والحجز ذريين معًا.",
            en: "Lock makes check-and-book atomic together.",
          },
        },
      },
      {
        title: { ar: "تمرين: سمافور مقاعد", en: "Exercise: semaphore seats" },
        prompt: {
          ar: "استخدم سمافورًا عدّيًا لحدّ 3 اتصالات متزامنة من 10 خيوط، واطبع أقصى تزامن ملاحظ.",
          en: "Use a counting semaphore to limit 3 concurrent connections from 10 threads; print max observed concurrency.",
        },
        requirements: {
          ar: ["سمافور بقيمة 3.", "قياس أقصى تزامن لا يتجاوز 3."],
          en: ["Semaphore value 3.", "Max concurrency never exceeds 3."],
        },
        hint: {
          ar: "زد عدّادًا نشطًا داخل المنطقة المحمية بسمافور.",
          en: "Increment an active counter inside semaphore-guarded region.",
        },
        solution: {
          language: "python",
          code: "import threading, time\nsem=threading.Semaphore(3); active=[0]; peak=[0]; lock=threading.Lock()\ndef conn():\n    with sem:\n        with lock:\n            active[0]+=1; peak[0]=max(peak[0],active[0])\n        time.sleep(0.05)\n        with lock: active[0]-=1\nts=[threading.Thread(target=conn) for _ in range(10)]\n[t.start() for t in ts]; [t.join() for t in ts]\nprint('peak concurrency:', peak[0])",
          explanation: {
            ar: "السمافور يعدّ المقاعد وينوّم الزائدين.",
            en: "Semaphore counts seats and sleeps the excess.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سباق البيانات عطل توقيت متقطع يفسد بصمت.",
      "Mutex يحمي ثابتًا بمقطع حرج قصير لا يحجب.",
      "سمافور يعدّ موارد، ومتغير شرط ينام حتى شرط بحلقة فحص.",
      "منتج-مستهلك بمخزن محدود ضغط خلفي آمن.",
      "تقسيم البيانات أفضل مزامنة: لا تنافس أصلًا.",
    ],
    takeawaysEn: [
      "Data races are intermittent timing faults corrupting silently.",
      "A mutex protects an invariant with a short non-blocking section.",
      "Semaphores count resources; condition variables sleep until a condition with a check loop.",
      "Bounded producer-consumer gives safe backpressure.",
      "Partitioning data is the best synchronization: no contention at all.",
    ],
    glossary: [
      {
        term: "سباق البيانات (Data Race)",
        definition: {
          ar: "وصولان متزامنان لذاكرة مشتركة أحدهما كتابة بلا مزامنة.",
          en: "Concurrent shared-memory accesses, one a write, unsynchronized.",
        },
      },
      {
        term: "المنطقة الحرجة (Critical Section)",
        definition: {
          ar: "كود يمس بيانات مشتركة ينفذه خيط واحد كل مرة.",
          en: "Code touching shared data executed one thread at a time.",
        },
      },
      {
        term: "القفل المتبادل (Mutex)",
        definition: {
          ar: "بوابة استبعاد متبادل بمالك وطابور نوم.",
          en: "Mutual-exclusion gate with owner and sleep queue.",
        },
      },
      {
        term: "السمافور (Semaphore)",
        definition: {
          ar: "عدّاد إشارات لموارد محدودة أو تنبيه.",
          en: "Signalling counter for limited resources or notification.",
        },
      },
      {
        term: "متغير الشرط (Condition Variable)",
        definition: {
          ar: "نوم حتى يعلن آخر تحقق شرط، مع قفل وحلقة.",
          en: "Sleep until another announces a condition, with lock and loop.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Race in three steps: read, add, write\n# T1 reads 5, T2 reads 5, both write 6 -> one update lost\nprint('unsynchronized increment can lose updates')",
    quiz: [
      {
        questionAr:
          "خيطان يزيدان عدّادًا بلا قفل والنتيجة أقل من المتوقع أحيانًا. السبب؟",
        questionEn:
          "Two threads increment a counter unlocked; result sometimes low. Cause?",
        optionsAr: [
          "سباق بيانات: قراءة-تعديل-كتابة غير ذرية",
          "الذاكرة ممتلئة",
          "المجدول معطوب",
          "العدّاد صغير",
        ],
        optionsEn: [
          "Data race: read-modify-write not atomic",
          "Memory full",
          "Broken scheduler",
          "Counter too small",
        ],
        answer: 0,
        explanationAr: "تحديثات ضائعة من تداخل الخطوات الثلاث.",
        explanationEn: "Lost updates from interleaving the three steps.",
      },
      {
        questionAr: "حدّ 5 اتصالات قاعدة بيانات متزامنة يناسبه؟",
        questionEn: "Limiting 5 concurrent database connections suits?",
        optionsAr: [
          "Mutex واحد",
          "سمافور عدّي بقيمة 5",
          "متغير شرط وحده",
          "انتظار مشغول",
        ],
        optionsEn: [
          "One mutex",
          "Counting semaphore value 5",
          "Condition variable alone",
          "Busy waiting",
        ],
        answer: 1,
        explanationAr: "السمافور العدّي يدير مقاعد محدودة.",
        explanationEn: "Counting semaphore manages limited seats.",
      },
      {
        questionAr: "انتظار متغير شرط يجب أن يكون؟",
        questionEn: "Waiting on a condition variable must be?",
        optionsAr: [
          "بـif مرة واحدة",
          "بلا قفل",
          "بحلقة while تعيد فحص الشرط مع قفل",
          "بدوران مشغول",
        ],
        optionsEn: [
          "Single if",
          "Without lock",
          "While loop rechecking condition with lock",
          "Busy spinning",
        ],
        answer: 2,
        explanationAr: "إيقاظ زائف ومنافسون يفرضون إعادة الفحص.",
        explanationEn: "Spurious wakeups and competitors demand rechecking.",
      },
      {
        questionAr: "أفضل علاج قفل ساخن على عدّاد إحصاء؟",
        questionEn: "Best cure for a hot lock on a statistics counter?",
        optionsAr: [
          "قفل أكبر",
          "خيوط أكثر",
          "نوم داخل القفل",
          "عدّادات محلية تُجمع أو عمليات ذرية",
        ],
        optionsEn: [
          "Bigger lock",
          "More threads",
          "Sleep inside lock",
          "Local counters summed, or atomics",
        ],
        answer: 3,
        explanationAr: "إلغاء التنافس بالتقسيم أو الذرية.",
        explanationEn: "Eliminate contention by partitioning or atomics.",
      },
    ],
  },
];
