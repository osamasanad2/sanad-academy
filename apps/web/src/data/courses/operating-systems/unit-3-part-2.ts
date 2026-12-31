import type { CourseLesson } from "@/data/course-types";

export const operatingSystemsUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "performance-observability-tuning",
    titleAr:
      "الأداء والمراقبة والضبط (Performance, Observability & Tuning): قياس قبل تخمين",
    titleEn: "Performance, observability, and tuning: measure before guessing",
    summaryAr:
      "تشخيص بطء نظام بمنهج: مقاييس معالج وذاكرة وقرص وشبكة، أدوات top وvmstat وiostat وstrace وperf، طريقة USE للموارد، ملفات تعريف لهب، وضبط مبني على اختناق مقاس لا خرافات إعدادات.",
    summaryEn:
      "Diagnosing system slowness methodically: CPU, memory, disk, and network metrics; top, vmstat, iostat, strace, and perf tools; the USE method for resources; flame profiles; and tuning based on measured bottleneck, not configuration folklore.",
    duration: "70 دقيقة",
    source: "https://www.brendangregg.com/usemethod.html",
    prerequisitesAr: ["عمليات وجدولة وذاكرة وإدخال/إخراج."],
    prerequisitesEn: ["Processes, scheduling, memory, and I/O."],
    objectivesAr: [
      "تطبيق طريقة USE: استخدام وتشبع وأخطاء لكل مورد.",
      "قراءة top وvmstat وiostat لاختناق مورد.",
      "استخدام strace وperf لتتبع نداءات ونقاط ساخنة.",
      "تمييز زمن معالج وانتظار إدخال/إخراج وقفل.",
      "ضبط بتجربة قياس قبل/بعد وتغيير واحد.",
    ],
    objectivesEn: [
      "Apply USE method: utilization, saturation, errors per resource.",
      "Read top, vmstat, iostat for a resource bottleneck.",
      "Use strace and perf to trace calls and hot spots.",
      "Distinguish CPU time, I/O wait, and lock waiting.",
      "Tune with before/after measurement and one change at a time.",
    ],
    explanationAr: [
      "طريقة USE تسأل لكل مورد — معالج وذاكرة وقرص وشبكة — عن استخدام (Utilization) نسبة انشغال، وتشبع (Saturation) عمل منتظر طابور، وأخطاء (Errors). مورد مشبع بطابور متصاعد اختناق مرشح. قياس منهجي يمنع ضبطًا عشوائيًا يغير عشر إعدادات فلا يعرف أي نفع أو ضر.",
      "top وhtop يعرضان عمليات معالج وذاكرة وحالات؛ vmstat اتجاهات تشغيل وحجب وتبديل وانتظار؛ iostat تشبع قرص وزمنه؛ ss شبكة واتصالات؛ free وPSI ضغط ذاكرة. لقطة واحدة تخدع؛ اتجاه زمني أثناء بطء ومقارنة بأساس سليم يكشفان شذوذًا. متوسط حمل (Load Average) مهام جارية ومنتظرة إدخال/إخراج، يقارن بعدد نوى لا رقم مطلق.",
      "strace يتتبع نداءات نظام عملية فيكشف انتظار ملف أو شبكة أو قفلًا بزمن كل نداء؛ perf يأخذ عينات مكدسات معالج فيرسم ملف لهب (Flame Graph) عرض كل دالة بحصتها زمنًا. أدوات تتبع تضيف عبئًا؛ عينات إحصائية أخف من تتبع كل حدث لأحمال إنتاجية. سجلات ومقاييس تطبيق تربط بطء نظام بطلبات مستخدمين.",
      "ضبط صحيح: فرضية اختناق مقاسة، تغيير واحد، قياس قبل/بعد بحمل مشابه، إبقاء أو تراجع. إعدادات نواة منقولة من مدونات بلا قياس قد تضر؛ ذاكرة تخزين وجدولة وشبكة افتراضيات حديثة جيدة غالبًا. سعة وتصميم تطبيق — فهارس وتخزين مؤقت وتجميع — يفوقان ضبط معلمات صغيرة عادة.",
    ],
    explanationEn: [
      "The USE method asks for each resource—CPU, memory, disk, network—about utilization (busy fraction), saturation (queued waiting work), and errors. A saturated resource with growing queue is a bottleneck candidate. Methodical measurement prevents random tuning changing ten settings, knowing neither what helped nor harmed.",
      "top and htop show process CPU, memory, and states; vmstat trends running, blocked, swapping, and wait; iostat disk saturation and latency; ss network and connections; free and PSI memory pressure. One snapshot deceives; time trends during slowness versus a healthy baseline reveal anomaly. Load average is running plus I/O-waiting tasks, compared against core count, not an absolute number.",
      "strace traces a process's system calls revealing file, network, or lock waits with per-call time; perf samples CPU stacks drawing a flame graph with each function's width as time share. Tracing tools add overhead; statistical sampling is lighter than tracing every event for production loads. Application logs and metrics connect system slowness to user requests.",
      "Correct tuning: measured bottleneck hypothesis, one change, before/after measurement under similar load, keep or revert. Kernel settings copied from blogs without measurement may harm; modern memory, scheduling, and network defaults are usually good. Capacity and application design—indexes, caching, batching—usually outweigh small parameter tuning.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة لقطة نظام بمنهج USE",
          en: "Reading a system snapshot with USE",
        },
        paragraphs: {
          ar: [
            "معالج 95% وطابور جاهز طويل تشبع معالج؛ معالج 20% وwa 60% وعمليات D تشبع قرص؛ ذاكرة ضغط PSI عالٍ وتبديل تشبع ذاكرة؛ شبكة إعادة إرسال وأخطاء واجهة. كل مورد بسؤال استخدام وتشبع وأخطاء قبل أي استنتاج.",
            "حمل 8 على 4 نوى تشبع؛ حمل 8 على 32 نواة راحة. أرقام بلا سياق سعة تخدع في كل مقياس.",
          ],
          en: [
            "CPU 95% with long ready queue is CPU saturation; CPU 20% with wa 60% and D processes is disk saturation; high PSI memory pressure with swapping is memory saturation; network retransmissions and interface errors. Each resource gets utilization, saturation, and error questions before any conclusion.",
            "Load 8 on 4 cores is saturation; load 8 on 32 cores is comfort. Numbers without capacity context deceive in every metric.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "uptime; vmstat 1 3; free -h\n# load vs cores, blocked/swap trends, available memory",
          explanation: {
            ar: "حمل مقابل نوى واتجاه حجب وتبديل وذاكرة متاحة.",
            en: "Load versus cores, blocked/swap trends, available memory.",
          },
          expectedOutput: "load average: 0.50",
        },
        table: {
          title: {
            ar: "قرار: أعراض لأي اختناق؟",
            en: "Decision: symptoms to which bottleneck?",
          },
          headers: {
            ar: ["أعراض", "مورد مشبع", "فحص تالٍ"],
            en: ["Symptoms", "Saturated resource", "Next check"],
          },
          rows: [
            {
              cellsAr: ["معالج 100% طابور جاهز", "معالج", "perf نقاط ساخنة"],
              cellsEn: ["CPU 100%, ready queue", "CPU", "perf hot spots"],
            },
            {
              cellsAr: ["wa عالٍ عمليات D", "قرص", "iostat زمن وتشبع"],
              cellsEn: [
                "High wa, D processes",
                "Disk",
                "iostat latency/saturation",
              ],
            },
            {
              cellsAr: ["تبديل وPSI عالٍ", "ذاكرة", "مجموعات عمل وحدود"],
              cellsEn: [
                "Swapping, high PSI",
                "Memory",
                "Working sets and limits",
              ],
            },
            {
              cellsAr: ["إعادة إرسال شبكة", "شبكة", "ss وأخطاء واجهة"],
              cellsEn: [
                "Network retransmissions",
                "Network",
                "ss and interface errors",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "strace وperf: أين يذهب الزمن؟",
          en: "strace and perf: where does time go?",
        },
        paragraphs: {
          ar: [
            "عملية بطيئة بمعالج منخفض تنتظر شيئًا: strace بزمن نداءات يكشف قراءة شبكة أو قفل ملف أو نومًا. عملية بمعالج عالٍ تحسب شيئًا: perf عينات مكدس تكشف دالة ساخنة بعرض لهبها. سؤال أول: مشغولة أم منتظرة؟ يختار أداة.",
            "تتبع إنتاجي بحذر عبء وخصوصية: نداءات قد تحمل بيانات حساسة بوسائط؛ عينات وملخصات ومدة قصيرة وصلاحيات مضبوطة.",
          ],
          en: [
            "A slow process with low CPU waits for something: strace with call timing reveals network read, file lock, or sleep. A process with high CPU computes something: perf stack samples reveal the hot function by flame width. First question—busy or waiting—chooses the tool.",
            "Production tracing needs overhead and privacy care: calls may carry sensitive data in arguments; use sampling, summaries, short duration, controlled permissions.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "timeout 2 strace -c ls /tmp 2>&1 | head -8\n# summary: time per syscall type for a command",
          explanation: {
            ar: "ملخص زمن نداءات نظام أمر قصير.",
            en: "Time summary of a short command's system calls.",
          },
          expectedOutput: "% time     seconds  usecs/call",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ملف لهب يقرأ عرضًا لا ارتفاعًا",
            en: "Tip: flame graphs read by width, not height",
          },
          body: {
            ar: "عرض صندوق دالة حصتها من عينات معالج؛ ارتفاع مكدس عمق نداءات لا زمن.",
            en: "A function box's width is its CPU sample share; stack height is call depth, not time.",
          },
        },
      },
      {
        title: {
          ar: "تجربة ضبط منضبطة",
          en: "A disciplined tuning experiment",
        },
        paragraphs: {
          ar: [
            "سجل أساسًا: إنتاجية وزمن استجابة نسب مئوية ومقاييس مورد بحمل ممثل. غيّر متغيرًا واحدًا بفرضية مكتوبة، أعد قياسًا، قارن، وثّق قرارًا. تغييرات متزامنة كثيرة تجعل سبب تحسن أو تدهور مجهولًا وتكرار نجاح مستحيلًا.",
            "نسب مئوية استجابة p95 وp99 تكشف ذيلًا يخفيه متوسط؛ مستخدمون يشعرون بالذيل عند طلبات كثيرة متسلسلة. ضبط لمتوسط جميل وذيل كارثي فشل تجربة.",
          ],
          en: [
            "Record baseline: throughput, percentile response time, and resource metrics under representative load. Change one variable with a written hypothesis, remeasure, compare, document the decision. Many simultaneous changes make improvement or degradation cause unknown and success unrepeatable.",
            "Response percentiles p95 and p99 reveal a tail the average hides; users feel the tail across many sequential requests. Tuning for a pretty average with catastrophic tail is experience failure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "lat=[10,12,11,13,12,200,11,12,10,300]  # ms, two tail outliers\nlat_sorted=sorted(lat)\nprint('mean',sum(lat)/len(lat),'p50',lat_sorted[len(lat)//2],'max',max(lat))",
          explanation: {
            ar: "متوسط يخفي ذيلًا؛ نسب مئوية تكشفه.",
            en: "Average hides the tail; percentiles reveal it.",
          },
          expectedOutput: "mean 59.1 p50 12 max 300",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إعدادات منسوخة بلا قياس",
            en: "Warning: copied settings without measurement",
          },
          body: {
            ar: "معلمات نواة من مدونة لحمل مختلف قد تضر أمنًا وأداءً؛ فرضية وقياس قبل/بعد أو لا تغيير.",
            en: "Kernel parameters from a blog for a different workload may harm security and performance; hypothesis and before/after measurement or no change.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: لقطة top واحدة تشخيص كامل",
          en: "Mistake: one top snapshot as full diagnosis",
        },
        body: {
          ar: "اتجاه زمني وأساس سليم وسياق سعة يفرق شذوذًا عن طبيعي.",
          en: "Time trend, healthy baseline, and capacity context separate anomaly from normal.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط استجابة وحده نجاح",
          en: "Mistake: average response alone as success",
        },
        body: {
          ar: "ذيل p99 يؤلم مستخدمين رغم متوسط جميل؛ قِس نسبًا مئوية.",
          en: "p99 tail hurts users despite pretty average; measure percentiles.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغيير عشر إعدادات دفعة واحدة",
          en: "Mistake: changing ten settings at once",
        },
        body: {
          ar: "سبب أي أثر مجهول؛ متغير واحد وقياس قبل/بعد.",
          en: "Any effect's cause unknown; one variable and before/after measurement.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: تشخيص USE", en: "Exercise: USE diagnosis" },
        prompt: {
          ar: "خادم بطيء: معالج 25%، wa 55%، عمليات D كثيرة، ذاكرة متاحة عالية، شبكة سليمة. اشخص موردًا مشبعًا وخطوة تالية.",
          en: "Slow server: CPU 25%, wa 55%, many D processes, high available memory, healthy network. Diagnose saturated resource and next step.",
        },
        requirements: {
          ar: ["تشبع قرص لا معالج.", "iostat وطلبات قرص."],
          en: ["Disk saturation, not CPU.", "iostat and disk requests."],
        },
        hint: {
          ar: "معالج خامل منتظرًا جهازًا.",
          en: "CPU idle waiting on a device.",
        },
        solution: {
          language: "bash",
          code: "iostat -x 1 3\n# check await, util, request sizes; then cache/index/batch or faster storage",
          explanation: {
            ar: "قرص مشبع يفحص زمنًا وطلبات قبل أي ضبط معالج.",
            en: "Saturated disk: check latency and requests before any CPU tuning.",
          },
        },
      },
      {
        title: { ar: "تمرين: تجربة ضبط", en: "Exercise: tuning experiment" },
        prompt: {
          ar: "صمم تجربة لاختبار رفع ذاكرة تخزين مؤقت تطبيق: أساس ومتغير وحمل ومقاييس وقرار إبقاء/تراجع.",
          en: "Design an experiment testing raising an app cache: baseline, variable, load, metrics, keep/revert decision.",
        },
        requirements: {
          ar: ["متغير واحد وحمل ممثل.", "p95 وإنتاجية ومورد قبل/بعد."],
          en: [
            "One variable, representative load.",
            "p95, throughput, resource before/after.",
          ],
        },
        hint: {
          ar: "لا تغير حجم تخزين وعدد عمال معًا.",
          en: "Do not change cache size and workers together.",
        },
        solution: {
          language: "bash",
          code: "echo 'baseline p95/throughput -> cache 1G->2G only -> same load -> compare -> keep if p95 improves, else revert'",
          explanation: {
            ar: "تجربة متغير واحد بقرار موثق قابلة تكرار.",
            en: "One-variable experiment with documented repeatable decision.",
          },
        },
      },
    ],
    takeawaysAr: [
      "USE: استخدام وتشبع وأخطاء لكل مورد قبل استنتاج.",
      "اتجاه وأساس وسياق سعة يفسر مقاييس لا لقطة.",
      "مشغولة أم منتظرة يختار perf أو strace.",
      "ذيل p95/p99 تجربة مستخدم يخفيها متوسط.",
      "ضبط متغير واحد وقياس قبل/بعد أو لا ضبط.",
    ],
    takeawaysEn: [
      "USE: utilization, saturation, errors per resource before concluding.",
      "Trend, baseline, and capacity context interpret metrics, not a snapshot.",
      "Busy or waiting chooses perf or strace.",
      "p95/p99 tail is user experience the average hides.",
      "Tune one variable with before/after measurement, or do not tune.",
    ],
    glossary: [
      {
        term: "طريقة USE (USE Method)",
        definition: {
          ar: "فحص استخدام وتشبع وأخطاء كل مورد.",
          en: "Checking utilization, saturation, and errors of each resource.",
        },
      },
      {
        term: "التشبع (Saturation)",
        definition: {
          ar: "عمل منتظر طابورًا فوق قدرة مورد.",
          en: "Work queued waiting beyond a resource's capacity.",
        },
      },
      {
        term: "ملف اللهب (Flame Graph)",
        definition: {
          ar: "رسم عينات مكدس عرض دالة بحصة زمنها.",
          en: "Stack-sample graph, function width as time share.",
        },
      },
      {
        term: "متوسط الحمل (Load Average)",
        definition: {
          ar: "مهام جارية ومنتظرة إدخال/إخراج عبر زمن.",
          en: "Running plus I/O-waiting tasks over time.",
        },
      },
      {
        term: "زمن الذيل (Tail Latency)",
        definition: {
          ar: "استجابة نسب مئوية عليا كـp99 بطيئة.",
          en: "High-percentile response like slow p99.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Measure, hypothesize, change one thing, remeasure\nprint('USE: utilization, saturation, errors per resource')",
    quiz: [
      {
        questionAr: "معالج 20% وwa 60% وعمليات D. اختناق أرجح؟",
        questionEn: "CPU 20%, wa 60%, D processes. Likely bottleneck?",
        optionsAr: ["قرص إدخال/إخراج", "معالج", "شبكة حتمًا", "ذاكرة مؤقتة"],
        optionsEn: ["Disk I/O", "CPU", "Certainly network", "Cache"],
        answer: 0,
        explanationAr: "معالج خامل منتظرًا جهاز تخزين.",
        explanationEn: "CPU idle waiting on storage device.",
      },
      {
        questionAr: "حمل 8 على جهاز 32 نواة يعني؟",
        questionEn: "Load 8 on a 32-core machine means?",
        optionsAr: [
          "تشبع مؤكد",
          "راحة غالبًا بسياق سعة",
          "انهيار",
          "ذاكرة ممتلئة",
        ],
        optionsEn: [
          "Certain saturation",
          "Likely comfort in capacity context",
          "Collapse",
          "Memory full",
        ],
        answer: 1,
        explanationAr: "حمل يقارن بعدد نوى لا مطلقًا.",
        explanationEn: "Load compares against core count, not absolute.",
      },
      {
        questionAr: "عملية معالج عالٍ ودالة ساخنة مجهولة. أداة؟",
        questionEn: "High-CPU process, unknown hot function. Tool?",
        optionsAr: ["strace فقط", "free", "perf عينات مكدس وملف لهب", "lsblk"],
        optionsEn: [
          "strace only",
          "free",
          "perf stack samples and flame graph",
          "lsblk",
        ],
        answer: 2,
        explanationAr: "مشغولة تحسب؛ عينات تكشف أين زمنها.",
        explanationEn: "Busy computing; samples reveal where its time goes.",
      },
      {
        questionAr: "ضبط صحيح يبدأ بـ؟",
        questionEn: "Correct tuning starts with?",
        optionsAr: [
          "نسخ إعدادات مدونة",
          "إعادة تشغيل متكررة",
          "زيادة كل حدود",
          "أساس مقاس وفرضية وتغيير واحد",
        ],
        optionsEn: [
          "Copying blog settings",
          "Repeated reboots",
          "Raising all limits",
          "Measured baseline, hypothesis, one change",
        ],
        answer: 3,
        explanationAr: "قياس قبل/بعد يعزل أثر متغير.",
        explanationEn: "Before/after measurement isolates a variable's effect.",
      },
    ],
  },
  {
    slug: "os-design-case-studies",
    titleAr:
      "تصميم أنظمة التشغيل ودراسات حالة (OS Design & Case Studies): نواة أحادية ومصغرة وهجينة",
    titleEn:
      "OS design and case studies: monolithic, microkernel, and hybrid kernels",
    summaryAr:
      "لماذا Linux نواة أحادية وmacOS هجينة وQNX مصغرة وأندرويد Linux بواجهات مختلفة؟ نقارن معماريات نواة أداءً وعزلًا وقابلية صيانة، وندرس أنظمة زمن حقيقي ومضمّنة وموزعة، ونستخلص مبادئ تصميم: آلية مقابل سياسة وبساطة وحدود ثقة.",
    summaryEn:
      "Why is Linux monolithic, macOS hybrid, QNX a microkernel, and Android Linux with different interfaces? We compare kernel architectures in performance, isolation, and maintainability; study real-time, embedded, and distributed systems; and extract design principles: mechanism versus policy, simplicity, and trust boundaries.",
    duration: "65 دقيقة",
    source: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    prerequisitesAr: [
      "كل مفاهيم الكورس: عمليات وذاكرة وملفات وحماية وافتراضية.",
    ],
    prerequisitesEn: [
      "All course concepts: processes, memory, files, protection, virtualization.",
    ],
    objectivesAr: [
      "مقارنة نواة أحادية ومصغرة وهجينة.",
      "شرح آلية مقابل سياسة في تصميم نظام.",
      "تحليل Linux وWindows وmacOS وأندرويد معماريًا.",
      "تمييز متطلبات زمن حقيقي ومضمّن وموزع.",
      "تقييم مقايضة أداء وعزل وصيانة لقرار تصميم.",
    ],
    objectivesEn: [
      "Compare monolithic, microkernel, and hybrid kernels.",
      "Explain mechanism versus policy in system design.",
      "Analyze Linux, Windows, macOS, and Android architecturally.",
      "Distinguish real-time, embedded, and distributed requirements.",
      "Evaluate performance, isolation, and maintainability trade-offs in a design decision.",
    ],
    explanationAr: [
      "نواة أحادية (Monolithic) كل خدماتها — جدولة وذاكرة وملفات وشبكة وبرامج تشغيل — بمساحة نواة واحدة ونداءات دالة مباشرة: أداء عالٍ وتواصل رخيص، لكن خطأ برنامج تشغيل قد يسقط نظامًا وسطح ثقة ضخم. Linux أحادية معيارية بوحدات قابلة تحميل، وتخفيف ببرامج تشغيل وضع مستخدم وعزل متزايد.",
      "نواة مصغرة (Microkernel) تبقي بنواة جدولة وذاكرة أساسية وتواصل رسائل فقط، وخدمات ملفات وشبكة وبرامج تشغيل عمليات مستخدم معزولة: تعطل خدمة يعاد تشغيلها بلا سقوط نظام، وتحقق رسمي أسهل لصغر نواة موثوقة. ثمن تواصل رسائل وتبديلات أكثر، خففته عتاديات وتصاميم حديثة. QNX وseL4 أمثلة سيارات وطيران وأمن عالٍ.",
      "هجينة (Hybrid) وسط عملي: Windows NT وmacOS XNU يجمعان مكونات نواة واسعة مع خدمات وبرامج تشغيل معزولة جزئيًا. أندرويد نواة Linux ببرامج تشغيل وخدمات إطار وكل تطبيق عملية معزولة بصلاحيات؛ iOS أساس Darwin/XNU بقيود تطبيق صارمة. أسماء تسويقية تخفي مقايضات هندسية متشابهة.",
      "مبادئ تصميم خالدة: فصل آلية (Mechanism) كيف ينفذ عن سياسة (Policy) ماذا يقرر — نواة توفر جدولة مرنة وسياسة أولويات قابلة ضبط. بساطة وواجهات ضيقة تقلل أخطاء؛ حدود ثقة صريحة وافتراض مكونات معطوبة؛ قياس قبل تعقيد؛ وتوافق خلفي يحفظ تطبيقات عقودًا بثمن جمود تصميم. نظام ناجح توازن مقايضات لسياقه لا كمال مطلق.",
    ],
    explanationEn: [
      "A monolithic kernel has all services—scheduling, memory, files, network, drivers—in one kernel space with direct function calls: high performance and cheap communication, but a driver bug may down the system and the trust surface is huge. Linux is modular monolithic with loadable modules, mitigated by user-mode drivers and growing isolation.",
      "A microkernel keeps only scheduling, basic memory, and message passing in-kernel; file, network, and driver services are isolated user processes: a service crash restarts without system fall, and formal verification is easier with a small trusted kernel. The price is more message communication and switches, eased by modern hardware and designs. QNX and seL4 exemplify automotive, aviation, and high security.",
      "Hybrid is a practical middle: Windows NT and macOS XNU combine broad kernel components with partially isolated services and drivers. Android is a Linux kernel with drivers and framework services, each app an isolated process with permissions; iOS is Darwin/XNU-based with strict app restrictions. Marketing names hide similar engineering trade-offs.",
      "Timeless design principles: separate mechanism (how) from policy (what is decided)—the kernel provides flexible scheduling, priority policy is tunable. Simplicity and narrow interfaces reduce bugs; explicit trust boundaries and assuming faulty components; measure before complicating; backward compatibility preserves applications for decades at design-rigidity cost. A successful system balances trade-offs for its context, not absolute perfection.",
    ],
    sections: [
      {
        title: {
          ar: "أحادية مقابل مصغرة بعيون عطل",
          en: "Monolithic versus microkernel through failure",
        },
        paragraphs: {
          ar: [
            "برنامج تشغيل شبكة معطوب بأحادية قد يفسد ذاكرة نواة ويسقط جهازًا؛ بمصغرة عملية برنامج تشغيل تنهار وتعاد وحدها واتصالات قد تنقطع لحظيًا. عزل يدفع أداء تواصل؛ أداء يدفع سطح ثقة. سيارات وطيران تفضل عزلًا وتحققًا، خوادم إنتاجية عامة أداء ونضج برامج تشغيل.",
            "اتجاه حديث تقارب: أحادية تضيف عزل برامج تشغيل وeBPF ببرامج محققة آمنة داخل نواة، ومصغرة تسرع رسائل بذاكرة مشتركة ونداءات خفيفة. حدود معمارية تذوب عمليًا مع بقاء مبادئ.",
          ],
          en: [
            "A buggy network driver in a monolith may corrupt kernel memory and down the machine; in a microkernel the driver process crashes and restarts alone, connections perhaps dropping momentarily. Isolation pays communication performance; performance pays trust surface. Cars and aviation prefer isolation and verification; general production servers, performance and driver maturity.",
            "Modern direction converges: monoliths add driver isolation and eBPF verified-safe in-kernel programs; microkernels speed messages with shared memory and light calls. Architectural boundaries blur practically while principles remain.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "arch={'Linux':'monolithic modular','QNX':'microkernel','macOS XNU':'hybrid','Windows NT':'hybrid'}\nfor os_name,kind in arch.items(): print(os_name,'->',kind)",
          explanation: {
            ar: "معماريات أنظمة معروفة بتصنيف تقريبي.",
            en: "Known systems' architectures in approximate classification.",
          },
          expectedOutput: "Linux -> monolithic modular\nQNX -> microkernel\nmacOS XNU -> hybrid\nWindows NT -> hybrid",
        },
        table: {
          title: {
            ar: "قرار: معمارية لأي سياق؟",
            en: "Decision: architecture for which context?",
          },
          headers: {
            ar: ["السياق", "اختيار", "سبب"],
            en: ["Context", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "خادم عام أداء وبرامج تشغيل",
                "أحادية ناضجة",
                "إنتاجية وتوافق عتاد",
              ],
              cellsEn: [
                "General server, performance/drivers",
                "Mature monolith",
                "Throughput and hardware compatibility",
              ],
            },
            {
              cellsAr: ["سيارة سلامة حرجة", "مصغرة محققة", "عزل وتحقق رسمي"],
              cellsEn: [
                "Safety-critical car",
                "Verified microkernel",
                "Isolation and formal verification",
              ],
            },
            {
              cellsAr: [
                "هاتف تطبيقات معزولة",
                "هجينة/أحادية بصناديق تطبيق",
                "توازن أداء وعزل تطبيق",
              ],
              cellsEn: [
                "Phone with isolated apps",
                "Hybrid/monolith with app sandboxes",
                "Performance and app isolation balance",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "زمن حقيقي ومضمّن: مواعيد لا سرعة فقط",
          en: "Real-time and embedded: deadlines, not just speed",
        },
        paragraphs: {
          ar: [
            "نظام زمن حقيقي صلب يضمن موعدًا نهائيًا أسوأ حالة: جدولة أولوية استباقية، زمن مقاطعة محدود، لا تخصيص ذاكرة غير متوقع، وتحليل أسوأ زمن تنفيذ. سرعة متوسطة عالية بذيل غير محدود تفشل مكابح أو طيران. زمن حقيقي لين كصوت وفيديو يتحمل إخفاقًا نادرًا بتدهور جودة.",
            "مضمّن صغير قد بلا وحدة إدارة ذاكرة أو نظام ملفات، بمهام ثابتة وذاكرة محسوبة سلفًا وطاقة محدودة. تصميمه يضحي عمومية مقابل حتمية وحجم وتكلفة.",
          ],
          en: [
            "A hard real-time system guarantees worst-case deadlines: preemptive priority scheduling, bounded interrupt latency, no unpredictable allocation, worst-case execution analysis. High average speed with unbounded tail fails brakes or aviation. Soft real-time like audio/video tolerates rare misses with quality degradation.",
            "A small embedded system may lack an MMU or filesystem, with fixed tasks, precomputed memory, and limited power. Its design sacrifices generality for determinism, size, and cost.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Hard real-time: worst case matters, not average\nsamples_ms=[1,1,2,1,50]  # one huge outlier\nprint('average',sum(samples_ms)/len(samples_ms),'worst',max(samples_ms))\nprint('deadline 5ms met always?', max(samples_ms)<=5)",
          explanation: {
            ar: "متوسط جميل وذيل كارثي يفشل موعدًا صلبًا.",
            en: "Pretty average and catastrophic tail fail a hard deadline.",
          },
          expectedOutput: "average 11.0 worst 50\ndeadline 5ms met always? False",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: سريع متوسطًا لا يعني زمنًا حقيقيًا",
            en: "Warning: fast on average does not mean real-time",
          },
          body: {
            ar: "ضمان أسوأ حالة وحدود زمن مقاطعة وجدولة حتمية تعريف زمن حقيقي صلب.",
            en: "Worst-case guarantee, bounded interrupt latency, and deterministic scheduling define hard real-time.",
          },
        },
      },
      {
        title: {
          ar: "آلية مقابل سياسة بمثال جدولة",
          en: "Mechanism versus policy in scheduling",
        },
        paragraphs: {
          ar: [
            "نواة توفر آلية تبديل سياق وأولويات وشرائح قابلة ضبط؛ سياسة توزيع عدالة أو زمن حقيقي أو توفير طاقة تختارها إعدادات ومسؤول. فصل يسمح سياسات متعددة بلا تغيير آلية موثوقة، ويبقي نواة أصغر وأسهل تحققًا.",
            "عكس الفصل — سياسة صلبة داخل آلية — يجمد تصميمًا لاحتياج واحد ويصعّب تكييف أحمال جديدة. واجهات ضيقة مستقرة بسياسات خارجية نمط أنظمة ناجحة من جدولة لذاكرة لشبكة.",
          ],
          en: [
            "The kernel provides context-switch mechanism and tunable priorities and slices; fairness, real-time, or power-saving policy is chosen by configuration and administrator. Separation allows multiple policies without changing trusted mechanism, keeping the kernel smaller and easier to verify.",
            "Inverting separation—hard policy inside mechanism—freezes design to one need and hinders adapting to new workloads. Narrow stable interfaces with external policies are a successful-systems pattern from scheduling to memory to networking.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "chrt -p $$ 2>/dev/null || echo 'scheduling policy is tunable above kernel mechanism'\nnice -n 5 echo 'policy: lower priority for background work'",
          explanation: {
            ar: "سياسة أولوية قابلة ضبط فوق آلية جدولة نواة.",
            en: "Tunable priority policy above kernel scheduling mechanism.",
          },
          expectedOutput: "policy: lower priority for background work",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: واجهة ضيقة تعيش طويلًا",
            en: "Tip: a narrow interface lives long",
          },
          body: {
            ar: "نداءات نظام قليلة مستقرة حفظت تطبيقات عقودًا؛ توسع واجهة بلا حذر دين صيانة وأمن.",
            en: "Few stable system calls preserved applications for decades; careless interface expansion is maintenance and security debt.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مصغرة أفضل دائمًا نظريًا",
          en: "Mistake: microkernel always better theoretically",
        },
        body: {
          ar: "أداء وبرامج تشغيل ونضج منظومة مقايضات حقيقية؛ سياق يقرر.",
          en: "Performance, drivers, and ecosystem maturity are real trade-offs; context decides.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أندرويد ليس Linux إطلاقًا أو هو Linux كاملًا",
          en: "Mistake: Android is not Linux at all, or is full Linux",
        },
        body: {
          ar: "نواة Linux بإطار وخدمات وتطبيقات معزولة مختلفة عن توزيعة سطح مكتب.",
          en: "Linux kernel with framework, services, and isolated apps differing from a desktop distribution.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سرعة متوسطة ضمان زمن حقيقي",
          en: "Mistake: average speed as real-time guarantee",
        },
        body: {
          ar: "أسوأ حالة وحدود حتمية هي الضمان لا متوسط.",
          en: "Worst case and deterministic bounds are the guarantee, not average.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختيار معمارية منتج",
          en: "Exercise: choose a product architecture",
        },
        prompt: {
          ar: "اختر معمارية نواة لثلاثة: خادم سحابي عام، وحدة مكابح سيارة، هاتف مستهلك. برر أداء وعزلًا وتحققًا.",
          en: "Choose a kernel architecture for three: general cloud server, car brake unit, consumer phone. Justify performance, isolation, verification.",
        },
        requirements: {
          ar: ["ثلاثة اختيارات معللة.", "مقايضة صريحة لكل."],
          en: ["Three justified choices.", "Explicit trade-off each."],
        },
        hint: {
          ar: "سلامة حرجة تفضل عزلًا وتحققًا على إنتاجية.",
          en: "Safety-critical prefers isolation and verification over throughput.",
        },
        solution: {
          language: "bash",
          code: "echo 'cloud: mature monolith | brakes: verified microkernel/RTOS | phone: hybrid/monolith + app sandbox'",
          explanation: {
            ar: "سياق منتج يحدد مقايضة معمارية لا أيديولوجيا.",
            en: "Product context determines architecture trade-off, not ideology.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: آلية وسياسة",
          en: "Exercise: mechanism and policy",
        },
        prompt: {
          ar: "صنف: تبديل سياق، أولوية خدمة خلفية منخفضة، ترجمة صفحة، اختيار ضحية استبدال LRU، مقاطعة مؤقت، شريحة زمنية 10ms — آلية أم سياسة.",
          en: "Classify: context switch, low background-service priority, page translation, LRU victim choice, timer interrupt, 10ms quantum—mechanism or policy.",
        },
        requirements: {
          ar: ["تصنيف ستة.", "تعليل كيف مقابل ماذا."],
          en: ["Classify all six.", "Justify how versus what."],
        },
        hint: {
          ar: "آلية تنفذ، سياسة تقرر قيمًا واختيارات.",
          en: "Mechanism executes; policy decides values and choices.",
        },
        solution: {
          language: "python",
          code: "items={'context switch':'mechanism','low bg priority':'policy','page translation':'mechanism','LRU victim':'policy','timer interrupt':'mechanism','10ms quantum':'policy'}\nfor k,v in items.items(): print(k,v)",
          explanation: {
            ar: "فصل كيف عن ماذا يبقي نواة مرنة صغيرة.",
            en: "Separating how from what keeps the kernel flexible and small.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أحادية أداء بسطح ثقة واسع، مصغرة عزل بكلفة تواصل.",
      "هجينة وسط عملي بأنظمة مستهلك وخوادم حديثة.",
      "زمن حقيقي ضمان أسوأ حالة لا سرعة متوسطة.",
      "آلية مقابل سياسة وواجهات ضيقة مبادئ تصميم خالدة.",
      "نظام ناجح توازن مقايضات سياقه لا كمال مطلق.",
    ],
    takeawaysEn: [
      "Monolith performance with wide trust surface; microkernel isolation at communication cost.",
      "Hybrid is the practical middle in modern consumer and server systems.",
      "Real-time is worst-case guarantee, not average speed.",
      "Mechanism versus policy and narrow interfaces are timeless design principles.",
      "A successful system balances its context's trade-offs, not absolute perfection.",
    ],
    glossary: [
      {
        term: "النواة الأحادية (Monolithic Kernel)",
        definition: {
          ar: "خدمات نظام كلها بمساحة نواة واحدة ونداءات مباشرة.",
          en: "All system services in one kernel space with direct calls.",
        },
      },
      {
        term: "النواة المصغرة (Microkernel)",
        definition: {
          ar: "نواة دنيا وخدمات عمليات مستخدم معزولة برسائل.",
          en: "Minimal kernel with isolated user-process services via messages.",
        },
      },
      {
        term: "الآلية (Mechanism)",
        definition: {
          ar: "كيف ينفذ النظام عملية بمرونة.",
          en: "How the system flexibly executes an operation.",
        },
      },
      {
        term: "السياسة (Policy)",
        definition: {
          ar: "ماذا يقرر من قيم واختيارات فوق آلية.",
          en: "What values and choices are decided above mechanism.",
        },
      },
      {
        term: "الزمن الحقيقي الصلب (Hard Real-Time)",
        definition: {
          ar: "ضمان مواعيد نهائية أسوأ حالة حتميًا.",
          en: "Deterministic worst-case deadline guarantee.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Architecture = trade-off for a context\nprint('performance vs isolation vs verifiability')",
    quiz: [
      {
        questionAr: "برنامج تشغيل معطوب يسقط نظامًا كاملًا أرجح بمعمارية؟",
        questionEn:
          "Buggy driver downing the whole system is likelier in which architecture?",
        optionsAr: [
          "أحادية بمساحة نواة واحدة",
          "مصغرة بخدمات معزولة",
          "بلا نواة",
          "موزعة فقط",
        ],
        optionsEn: [
          "Monolithic with one kernel space",
          "Microkernel with isolated services",
          "No kernel",
          "Distributed only",
        ],
        answer: 0,
        explanationAr: "امتياز ومساحة مشتركة يجعلان خطأ كارثة نظام.",
        explanationEn:
          "Privilege and shared space make a bug a system catastrophe.",
      },
      {
        questionAr: "نظام مكابح بموعد نهائي صارم يحتاج أساسًا؟",
        questionEn: "Brake system with strict deadline mainly needs?",
        optionsAr: [
          "متوسط سرعة عالٍ",
          "ضمان أسوأ حالة حتمي",
          "واجهة جميلة",
          "ذاكرة ضخمة",
        ],
        optionsEn: [
          "High average speed",
          "Deterministic worst-case guarantee",
          "Pretty interface",
          "Huge memory",
        ],
        answer: 1,
        explanationAr: "موعد صلب يقاس بأسوأ حالة لا متوسط.",
        explanationEn:
          "Hard deadlines are measured by worst case, not average.",
      },
      {
        questionAr: "فصل آلية عن سياسة يفيد بـ؟",
        questionEn: "Separating mechanism from policy helps by?",
        optionsAr: [
          "تكبير نواة",
          "إلغاء جدولة",
          "سياسات متعددة فوق آلية موثوقة مستقرة",
          "حذف صلاحيات",
        ],
        optionsEn: [
          "Enlarging kernel",
          "Removing scheduling",
          "Multiple policies over stable trusted mechanism",
          "Deleting permissions",
        ],
        answer: 2,
        explanationAr: "مرونة قرار بلا تغيير تنفيذ موثوق.",
        explanationEn:
          "Decision flexibility without changing trusted execution.",
      },
      {
        questionAr: "أندرويد معماريًا بدقة؟",
        questionEn: "Android architecturally, precisely?",
        optionsAr: [
          "بلا نواة",
          "نواة مصغرة نقية",
          "Windows مصغر",
          "نواة Linux بإطار وخدمات وتطبيقات معزولة",
        ],
        optionsEn: [
          "No kernel",
          "Pure microkernel",
          "Mini Windows",
          "Linux kernel with framework, services, isolated apps",
        ],
        answer: 3,
        explanationAr: "أساس Linux وتجربة إطار مختلفة.",
        explanationEn: "Linux base with a different framework experience.",
      },
    ],
  },
  {
    slug: "capstone-mini-os-simulator",
    titleAr:
      "المشروع الختامي: محاكي نظام تشغيل مصغر (Capstone Mini-OS Simulator) بروبرك 100",
    titleEn: "Capstone: mini-OS simulator with a 100-point rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: بناء محاكي نظام تشغيل مصغر بجدولة عمليات وخيوط ومزامنة وذاكرة افتراضية ونظام ملفات وحماية ومراقبة أداء، باختبارات وتقرير مقايضات. روبرك تقييم 100 نقطة يوزع على صحة وتصميم واختبار وأداء وأمن وتوثيق.",
    summaryEn:
      "A capstone integrating the whole course: build a mini-OS simulator with process/thread scheduling, synchronization, virtual memory, a filesystem, protection, and performance monitoring, with tests and a trade-off report. A 100-point rubric spans correctness, design, testing, performance, security, and documentation.",
    duration: "180 دقيقة",
    source: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    prerequisitesAr: [
      "كل دروس الكورس: عمليات وجدولة ومزامنة وذاكرة وملفات وحماية وأداء.",
      "برمجة Python أو لغة مألوفة واختبارات أساسية.",
    ],
    prerequisitesEn: [
      "All course lessons: processes, scheduling, synchronization, memory, files, protection, performance.",
      "Python or a familiar language and basic testing.",
    ],
    objectivesAr: [
      "تصميم محاكي بعمليات وحالات وجدولة قابلة ضبط سياسة.",
      "تنفيذ ذاكرة افتراضية بصفحات واستبدال وقياس أخطاء.",
      "بناء نظام ملفات بعقد ودلائل وصلاحيات وروابط.",
      "حماية بحدود امتياز وصندوق رمل واختبارات إساءة.",
      "تقييم مشروع بروبرك 100 وتقرير مقايضات مدعوم بقياس.",
    ],
    objectivesEn: [
      "Design a simulator with processes, states, and tunable scheduling policy.",
      "Implement virtual memory with paging, replacement, and fault measurement.",
      "Build a filesystem with inodes, directories, permissions, and links.",
      "Protect with privilege bounds, sandboxing, and abuse tests.",
      "Evaluate the project with a 100-point rubric and measurement-backed trade-off report.",
    ],
    explanationAr: [
      "المشروع محاكي تعليمي لا نواة حقيقية: عمليات بPCB وحالات وشرائح زمنية، جدولة Round Robin وأولوية قابلة اختيار، خيوط ومزامنة بقفل وسمافور ومنتج-مستهلك، ذاكرة افتراضية بصفحات وإطارات واستبدال LRU وClock وعد أخطاء، نظام ملفات بعقد ودلائل وروابط وصلاحيات، وحماية بهوية وحدود نداءات. كل مكوّن بواجهة ضيقة واختبارات وحدة وتكامل.",
      "روبرك 100 نقطة: صحة جدولة وعمليات 20، ذاكرة افتراضية واستبدال 20، نظام ملفات وصلاحيات 20، مزامنة بلا سباق أو جمود 15، حماية وعزل واختبارات إساءة 10، أداء وقياس ومقارنة سياسات 10، توثيق وتقرير مقايضات 5. مجموع 100. اجتياز ممتاز 85+ بلا صفر بأي محور أمن أو صحة، وكل ادعاء أداء بقياس قبل/بعد.",
      "سيناريوهات قبول إلزامية: عملية طويلة لا تجوّع قصيرات، منتج-مستهلك بلا فقد أو تكرار تحت ضغط، سلسلة مراجع ذاكرة بأخطاء متوقعة LRU وClock، حذف اسم مفتوح وروابط وصلاحيات مرفوضة، محاولة تجاوز حد ذاكرة ونداء محظور محصورة، وقياس زمن إنجاز واستجابة بسياستي جدولة. اختبارات آلية تعيد كل سيناريو بنقرة.",
      "تقرير ختامي يربط قرارات بدروس: لماذا سياسة جدولة وشريحة، استبدال ذاكرة، ترتيب أقفال، حدود حماية، وأين مقايضات أداء وعزل وبساطة. عرض حي بسيناريو عطل — جمود أو اهتزاز أو اختراق محصور — يثبت فهمًا تشغيليًا لا كودًا فقط. مشروع ناجح نواة مصغرة بفكر نظام كامل.",
    ],
    explanationEn: [
      "The project is an educational simulator, not a real kernel: processes with PCBs, states, and quanta; Round Robin and priority scheduling selectable; threads and synchronization with lock, semaphore, and producer-consumer; virtual memory with pages, frames, LRU and Clock replacement, and fault counting; a filesystem with inodes, directories, links, and permissions; protection with identity and call bounds. Each component has a narrow interface and unit/integration tests.",
      "The 100-point rubric: scheduling/process correctness 20, virtual memory and replacement 20, filesystem and permissions 20, synchronization without race or deadlock 15, protection/isolation and abuse tests 10, performance measurement and policy comparison 10, documentation and trade-off report 5. Total 100. Excellent is 85+ with no zero in any security or correctness axis, and every performance claim backed by before/after measurement.",
      "Mandatory acceptance scenarios: a long process does not starve short ones; producer-consumer loses/duplicates nothing under pressure; a memory reference string with expected LRU and Clock faults; deleting an open name, links, and denied permissions; memory-bound and forbidden-call attempts contained; turnaround and response measured under two scheduling policies. Automated tests replay every scenario in one command.",
      "A final report ties decisions to lessons: why this scheduling policy and quantum, memory replacement, lock ordering, protection bounds, and where performance, isolation, and simplicity trade off. A live fault scenario—deadlock, thrashing, or contained breach—proves operational understanding, not just code. A successful project is a mini-kernel with whole-system thinking.",
    ],
    sections: [
      {
        title: {
          ar: "معمارية محاكي بواجهات ضيقة",
          en: "Simulator architecture with narrow interfaces",
        },
        paragraphs: {
          ar: [
            "مكونات مستقلة: مجدول يستلم عمليات جاهزة ويعيد تالية، ذاكرة تترجم عنوانًا وتعد أخطاء، نظام ملفات يفتح ويقرأ بصلاحيات، حماية تفحص هوية ونداء. واجهات صغيرة تسمح اختبار كل مكوّن وحده واستبدال سياسة بلا لمس آلية — درس آلية مقابل سياسة مطبقًا.",
            "حالة عالمية واحدة مفتوحة للكل وصفة سباق وفساد؛ ملكية حالة واضحة لكل مكوّن ورسائل/نداءات واجهة فقط بينها.",
          ],
          en: [
            "Independent components: scheduler receives ready processes and returns next; memory translates an address and counts faults; filesystem opens and reads with permissions; protection checks identity and call. Small interfaces allow testing each component alone and swapping policy without touching mechanism—the mechanism-versus-policy lesson applied.",
            "One global state open to all is a recipe for races and corruption; clear state ownership per component with only interface calls/messages between them.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Mini-OS skeleton: narrow component interfaces\nclass Scheduler:\n    def __init__(self, quantum=4): self.quantum=quantum; self.ready=[]\n    def add(self, pid, burst): self.ready.append([pid,burst])\n    def run(self):\n        t=0; done={}\n        while self.ready:\n            pid,burst=self.ready.pop(0); run=min(self.quantum,burst); t+=run\n            if burst>run: self.ready.append([pid,burst-run])\n            else: done[pid]=t\n        return done\ns=Scheduler(); s.add('A',24); s.add('B',3); s.add('C',3)\nprint('finish:', s.run())",
          explanation: {
            ar: "هيكل مجدول دوران بواجهة ضيقة قابلة اختبار.",
            en: "Round Robin scheduler skeleton with a testable narrow interface.",
          },
          expectedOutput: "finish: {'B': 7, 'C': 10, 'A': 30}",
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي 100 نقطة",
            en: "Capstone rubric, 100 points",
          },
          headers: {
            ar: ["المحور", "النقاط", "دليل قبول"],
            en: ["Axis", "Points", "Acceptance evidence"],
          },
          rows: [
            {
              cellsAr: [
                "جدولة وعمليات وحالات",
                "20",
                "سيناريو مجاعة وقياس إنجاز/استجابة",
              ],
              cellsEn: [
                "Scheduling, processes, states",
                "20",
                "Starvation scenario, turnaround/response measurement",
              ],
            },
            {
              cellsAr: [
                "ذاكرة افتراضية واستبدال",
                "20",
                "أخطاء متوقعة LRU وClock بسلسلة مراجع",
              ],
              cellsEn: [
                "Virtual memory and replacement",
                "20",
                "Expected LRU and Clock faults on a reference string",
              ],
            },
            {
              cellsAr: [
                "نظام ملفات وصلاحيات",
                "20",
                "عقد وروابط وحذف مفتوح ورفض صلاحية",
              ],
              cellsEn: [
                "Filesystem and permissions",
                "20",
                "Inodes, links, open-delete, permission denial",
              ],
            },
            {
              cellsAr: [
                "مزامنة بلا سباق/جمود",
                "15",
                "منتج-مستهلك ضغط وترتيب أقفال موثق",
              ],
              cellsEn: [
                "Synchronization, no race/deadlock",
                "15",
                "Producer-consumer pressure, documented lock order",
              ],
            },
            {
              cellsAr: [
                "حماية وعزل وإساءة",
                "10",
                "تجاوز حد ونداء محظور محصوران",
              ],
              cellsEn: [
                "Protection, isolation, abuse",
                "10",
                "Bound violation and forbidden call contained",
              ],
            },
            {
              cellsAr: [
                "أداء وقياس سياسات",
                "10",
                "مقارنة سياستين بقياس قبل/بعد",
              ],
              cellsEn: [
                "Performance and policy measurement",
                "10",
                "Two policies compared with before/after measurement",
              ],
            },
            {
              cellsAr: [
                "توثيق وتقرير مقايضات",
                "5",
                "تقرير قرارات وعرض عطل حي",
              ],
              cellsEn: [
                "Documentation and trade-off report",
                "5",
                "Decision report and live fault demo",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ذاكرة وملفات باختبارات قبول",
          en: "Memory and files with acceptance tests",
        },
        paragraphs: {
          ar: [
            "ذاكرة محاكي بصفحات وإطارات وبت مرجع لClock وطابع لمس لLRU؛ سلسلة مراجع ثابتة بنتائج متوقعة مسبقة تمنع ادعاء صحة بلا دليل. نظام ملفات بعقدة وروابط وصلاحيات وعدد روابط وفواتح؛ حذف مفتوح يبقي بيانات حتى إغلاق كدرس عقد مطبق.",
            "اختبارات إساءة: قراءة بلا صلاحية، كتابة نص تنفيذي، عنوان خارج حد، نداء محظور، وملء قرص/ذاكرة. كل محاولة ترفض برسالة واضحة بلا فساد حالة ولا انهيار محاكي.",
          ],
          en: [
            "Simulator memory with pages, frames, reference bit for Clock, and touch timestamp for LRU; a fixed reference string with precomputed expected results prevents correctness claims without evidence. Filesystem with inode, links, permissions, link and opener counts; open-delete keeps data until close, applying the inode lesson.",
            "Abuse tests: read without permission, write executable text, out-of-bound address, forbidden call, filling disk/memory. Each attempt is rejected with a clear message, without state corruption or simulator crash.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# LRU replacement acceptance check\ndef lru_faults(refs, frames):\n    mem=[]; last={}; faults=0\n    for i,p in enumerate(refs):\n        if p not in mem:\n            faults+=1\n            if len(mem)>=frames:\n                victim=min(mem,key=lambda x:last[x]); mem.remove(victim)\n            mem.append(p)\n        last[p]=i\n    return faults\nassert lru_faults([1,2,3,4,1,2,5],3)==7\nprint('LRU acceptance passed')",
          explanation: {
            ar: "اختبار قبول أخطاء LRU بنتيجة متوقعة مسبقة.",
            en: "LRU fault acceptance test with precomputed expected result.",
          },
          expectedOutput: "LRU acceptance passed",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبار قبول قبل تنفيذ موسع",
            en: "Tip: acceptance test before expansive implementation",
          },
          body: {
            ar: "اكتب سيناريوهات قبول ونتائج متوقعة أولًا؛ تنفيذ يطارد هدفًا واضحًا لا انطباعًا.",
            en: "Write acceptance scenarios and expected results first; implementation chases a clear target, not an impression.",
          },
        },
      },
      {
        title: {
          ar: "عرض عطل حي وتقرير مقايضات",
          en: "Live fault demo and trade-off report",
        },
        paragraphs: {
          ar: [
            "عرض ختامي يختار عطلًا: جمود أقفال يكشف ويكسر بترتيب، اهتزاز ذاكرة يعالج بتقليل توازٍ، أو اختراق عملية يحصر بصندوق. شرح مرحلة تشخيص بأدوات محاكي وسجلاته يثبت تفكيرًا تشغيليًا. تقرير يذكر ما ضحيت به ولماذا وقياسًا يدعم كل ادعاء.",
            "توثيق تشغيل بنقرة واحدة: تثبيت واختبار وعرض وسيناريوهات، بلا خطوات يدوية غامضة. مشروع لا يعاد تشغيله من قارئ جديد ناقص مهما جمل كوده.",
          ],
          en: [
            "The final demo chooses a fault: lock deadlock detected and broken by ordering, memory thrashing cured by reducing parallelism, or a process breach contained by sandbox. Explaining diagnosis stages with simulator tools and logs proves operational thinking. The report states what you sacrificed and why, with measurement supporting every claim.",
            "One-command run documentation: install, test, demo, and scenarios, with no mysterious manual steps. A project a new reader cannot rerun is incomplete however beautiful its code.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "echo 'make test  # acceptance scenarios'\necho 'make demo  # live fault: deadlock / thrashing / contained breach'\necho 'rubric total: 20+20+20+15+10+10+5 = 100'",
          explanation: {
            ar: "تشغيل واختبار وعرض بنقرة وروبرك مجموعها مئة.",
            en: "One-command run, test, demo; rubric sums to one hundred.",
          },
          expectedOutput: "make test  # acceptance scenarios",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: صفر أمن أو صحة يمنع امتيازًا",
            en: "Warning: zero in security or correctness blocks excellence",
          },
          body: {
            ar: "مشروع سريع بسباق أو ثغرة عزل لا يعوضه توثيق جميل؛ روبرك بوابات لا متوسط فقط.",
            en: "A fast project with a race or isolation hole is not compensated by pretty documentation; the rubric has gates, not just an average.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة عالمية مشتركة بلا ملكية",
          en: "Mistake: shared global state without ownership",
        },
        body: {
          ar: "سباق وفساد واختبار مستحيل؛ مكونات بواجهات ضيقة وملكية حالة واضحة.",
          en: "Races, corruption, impossible testing; components with narrow interfaces and clear state ownership.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء أداء بلا قياس قبل/بعد",
          en: "Mistake: performance claims without before/after measurement",
        },
        body: {
          ar: "انطباع لا دليل؛ حمل ممثل ومقاييس ونسب مئوية موثقة.",
          en: "Impression is not evidence; representative load, metrics, and percentiles documented.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع يعمل بعرض واحد سعيد فقط",
          en: "Mistake: project working only on one happy demo",
        },
        body: {
          ar: "سيناريوهات إساءة وعطل وضغط قبول إلزامي لا زخرفة.",
          en: "Abuse, fault, and pressure scenarios are mandatory acceptance, not decoration.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة مشروع بروبرك",
          en: "Exercise: project plan by rubric",
        },
        prompt: {
          ar: "وزع عمل أسبوع على محاور روبرك السبعة بمهام واختبارات قبول لكل محور وترتيب اعتماديات.",
          en: "Distribute a week's work across the seven rubric axes with tasks, acceptance tests per axis, and dependency order.",
        },
        requirements: {
          ar: [
            "سبعة محاور بمهام واختبارات.",
            "اعتماديات جدولة وذاكرة وملفات أولًا.",
          ],
          en: [
            "Seven axes with tasks and tests.",
            "Scheduling, memory, filesystem dependencies first.",
          ],
        },
        hint: {
          ar: "ابدأ مكونات أساسية واختبارات قبول قبل عرض وتوثيق.",
          en: "Start core components and acceptance tests before demo and documentation.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nDay1 scheduler+states tests (20)\nDay2 paging LRU/Clock tests (20)\nDay3 filesystem links/permissions (20)\nDay4 sync producer-consumer (15)\nDay5 protection abuse tests (10)\nDay6 policy measurement (10)\nDay7 report + live fault demo (5)\nEOF",
          explanation: {
            ar: "خطة أسبوع بمحاور روبرك واختبارات قبول يومية.",
            en: "Week plan by rubric axes with daily acceptance tests.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سيناريو قبول متكامل",
          en: "Exercise: integrated acceptance scenario",
        },
        prompt: {
          ar: "اكتب سيناريو واحدًا يمر بجدولة وذاكرة وملف وحماية مع نتائج متوقعة قابلة أتمتة.",
          en: "Write one scenario passing through scheduling, memory, file, and protection with automatable expected results.",
        },
        requirements: {
          ar: [
            "أربعة مكونات بسيناريو واحد.",
            "نتائج متوقعة رقمية أو منطقية واضحة.",
          ],
          en: [
            "Four components in one scenario.",
            "Clear numeric or logical expected results.",
          ],
        },
        hint: {
          ar: "عملية تقرأ ملفًا بصلاحية وتصل صفحات وتجدول بلا مجاعة.",
          en: "A process reads a permitted file, touches pages, schedules without starvation.",
        },
        solution: {
          language: "python",
          code: "# Scenario: B short job finishes before A long; file read allowed;\n# page faults counted; forbidden write denied\nprint('assert finish[B] < finish[A]; assert read_ok; assert faults==7; assert write_denied')",
          explanation: {
            ar: "سيناريو متكامل بتأكيدات آلية لكل مكوّن.",
            en: "Integrated scenario with automated assertions per component.",
          },
        },
      },
    ],
    takeawaysAr: [
      "محاكي مصغر يجمع جدولة ومزامنة وذاكرة وملفات وحماية وأداء.",
      "روبرك 100: 20+20+20+15+10+10+5 ببوابات أمن وصحة.",
      "سيناريوهات قبول وإساءة وعطل دليل صحة لا عرض سعيد فقط.",
      "واجهات ضيقة وملكية حالة تفصل آلية عن سياسة.",
      "تقرير مقايضات بقياس قبل/بعد يختم فهم نظام كامل.",
    ],
    takeawaysEn: [
      "A mini simulator integrates scheduling, synchronization, memory, files, protection, performance.",
      "Rubric 100: 20+20+20+15+10+10+5 with security and correctness gates.",
      "Acceptance, abuse, and fault scenarios prove correctness, not just a happy demo.",
      "Narrow interfaces and state ownership separate mechanism from policy.",
      "A trade-off report with before/after measurement completes whole-system understanding.",
    ],
    glossary: [
      {
        term: "المحاكي (Simulator)",
        definition: {
          ar: "نموذج برمجي تعليمي يحاكي سلوك نظام بلا عتاد حقيقي.",
          en: "Educational software model simulating system behaviour without real hardware.",
        },
      },
      {
        term: "روبرك التقييم (Rubric)",
        definition: {
          ar: "محاور ونقاط ودليل قبول معلنة قبل تنفيذ مشروع.",
          en: "Assessment axes, points, and acceptance evidence declared before a project.",
        },
      },
      {
        term: "سيناريو القبول (Acceptance Scenario)",
        definition: {
          ar: "حالة اختبار بنتيجة متوقعة تثبت متطلبًا كاملًا.",
          en: "Test case with expected result proving a full requirement.",
        },
      },
      {
        term: "اختبار الإساءة (Abuse Test)",
        definition: {
          ar: "محاولة تجاوز حماية يجب رفضها بلا فساد حالة.",
          en: "Protection-bypass attempt that must be rejected without state corruption.",
        },
      },
      {
        term: "تقرير المقايضات (Trade-off Report)",
        definition: {
          ar: "توثيق قرارات وما ضحي به وقياس يدعم ادعاءات.",
          en: "Documentation of decisions, sacrifices, and measurement supporting claims.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Capstone rubric: 20+20+20+15+10+10+5 = 100\nprint('scheduling, memory, files, sync, protection, performance, report')",
    quiz: [
      {
        questionAr: "روبرك مشروع مجموع محاوره الصحيح؟",
        questionEn: "Correct rubric axis total?",
        optionsAr: ["100 = 20+20+20+15+10+10+5", "90", "120", "50"],
        optionsEn: ["100 = 20+20+20+15+10+10+5", "90", "120", "50"],
        answer: 0,
        explanationAr: "سبعة محاور مجموعها مئة نقطة.",
        explanationEn: "Seven axes summing to one hundred points.",
      },
      {
        questionAr: "مشروع سريع بسباق بيانات وثغرة عزل وتوثيق جميل. تقييم؟",
        questionEn:
          "Fast project with data race, isolation hole, pretty docs. Evaluation?",
        optionsAr: [
          "امتياز لأداء",
          "لا امتياز؛ بوابات صحة وأمن صفرية",
          "ناجح كامل",
          "توثيق يعوض",
        ],
        optionsEn: [
          "Excellent for performance",
          "No excellence; correctness/security gates at zero",
          "Full pass",
          "Documentation compensates",
        ],
        answer: 1,
        explanationAr: "روبرك بوابات لا متوسط يعوض أمنًا وصحة.",
        explanationEn:
          "Rubric gates do not let averages compensate security and correctness.",
      },
      {
        questionAr: "دليل صحة استبدال ذاكرة بمشروع؟",
        questionEn:
          "Evidence of memory-replacement correctness in the project?",
        optionsAr: [
          "انطباع مطور",
          "كود طويل",
          "سلسلة مراجع بنتائج أخطاء متوقعة مسبقة واختبار آلي",
          "واجهة جميلة",
        ],
        optionsEn: [
          "Developer impression",
          "Long code",
          "Reference string with precomputed fault results and automated test",
          "Pretty interface",
        ],
        answer: 2,
        explanationAr: "نتائج متوقعة مستقلة تثبت تنفيذًا.",
        explanationEn: "Independent expected results prove implementation.",
      },
      {
        questionAr: "عرض ختامي أقوى يثبت فهمًا تشغيليًا؟",
        questionEn: "Strongest final demo proving operational understanding?",
        optionsAr: [
          "مسار سعيد واحد",
          "شرائح نصية فقط",
          "كود بلا تشغيل",
          "عطل حي يشخص ويعالج بسجلات وقياس",
        ],
        optionsEn: [
          "One happy path",
          "Text slides only",
          "Code without running",
          "Live fault diagnosed and cured with logs and measurement",
        ],
        answer: 3,
        explanationAr: "عطل وتشخيص وعلاج يظهران تفكير نظام كامل.",
        explanationEn: "Fault, diagnosis, and cure show whole-system thinking.",
      },
    ],
  },
];
