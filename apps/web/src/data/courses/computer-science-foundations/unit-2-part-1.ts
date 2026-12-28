import type { CourseLesson } from "@/data/course-types";

export const csFoundationsUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "computer-architecture-overview",
    titleAr:
      "معمارية الحاسوب لمحة: معالج وذاكرة وتخزين ودورة تعليمة (Computer architecture overview)",
    titleEn:
      "Computer architecture overview: CPU, memory, storage, and the instruction cycle",
    summaryAr:
      "تحت نظام التشغيل واللغات آلة: معالج يجلب تعليمة ويفكها وينفذها مليارات المرات، وسجلات وكاش وذاكرة رئيسية وتخزين بهرم سرعات وأحجام، ونموذج فون نيومان وعنق زجاجة الذاكرة، ولماذا برنامجك سريع أو بطيء فعلا، قبل كورس المعمارية المتخصص.",
    summaryEn:
      "Beneath operating system and languages is a machine: a processor fetching, decoding, and executing instructions billions of times, registers, cache, main memory, and storage in a hierarchy of speeds and sizes, the von Neumann model and memory bottleneck, and why your program is truly fast or slow, before the specialized architecture course.",
    duration: "65 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
    prerequisitesAr: [
      "وحدة البيانات والمنطق والخوارزميات وهياكلها.",
      "بوابات وجامعات من درس المنطق.",
      "فكرة طبقات النظام من الدرس الأول.",
    ],
    prerequisitesEn: [
      "Data, logic, algorithms, and structures unit.",
      "Gates and adders from the logic lesson.",
      "System layers idea from lesson one.",
    ],
    objectivesAr: [
      "شرح دورة جلب وفك وتنفيذ تعليمة.",
      "رسم هرم ذاكرة بسرعات وأحجام تقريبية.",
      "التمييز بين سجلات وكاش وRAM وتخزين دائم.",
      "شرح نوى وتواز وعنق زجاجة ذاكرة.",
      "ربط أداء برنامج بموضع بياناته ونمط وصوله.",
    ],
    objectivesEn: [
      "Explain the fetch-decode-execute instruction cycle.",
      "Draw the memory hierarchy with approximate speeds and sizes.",
      "Distinguish registers, cache, RAM, and persistent storage.",
      "Explain cores, parallelism, and the memory bottleneck.",
      "Relate program performance to data location and access pattern.",
    ],
    explanationAr: [
      "المعالج (CPU) ينفذ تعليمات آلة بسيطة: اجمع، قارن، اقفز، انقل. دورته: جلب تعليمة من الذاكرة، فك معناها، تنفيذها، تكرار مليارات المرات بالثانية. وحدة حساب ومنطق (ALU) من بوابات وجامعات كالتي بنيتها، وسجلات (Registers) ذاكرة صغيرة فائقة السرعة داخل المعالج، ووحدة تحكم تنسق. برنامجك العالي يترجم أخيرا لهذه التعليمات.",
      "نموذج فون نيومان: تعليمات وبيانات في ذاكرة واحدة يخاطبها المعالج بعناوين. بساطته وقوته أنهت برمجة العتاد لكل مهمة، لكنه خلق عنق زجاجة: المعالج أسرع بكثير من جلب البيانات من RAM. الحل هرم ذاكرة وكاش وتنبؤ وجلب مسبق، وكلها مقايضات سرعة وحجم وكلفة.",
      "هرم الذاكرة: سجلات بايتات بسرعة دورة واحدة، كاش L1/L2/L3 كيلوبايتات لميغابايتات بدورات قليلة، RAM غيغابايتات بعشرات النانو ثانية، SSD مئات الغيغابايتات بميكروثوان، قرص وأرشيف أبطأ وأكبر. كل مستوى أسرع أصغر وأغلى. برنامج يصل بياناته بتتابع يستفيد كاش، ووصول عشوائي متناثر يهدره.",
      "النوى المتعددة معالجات شبه مستقلة تعمل متوازيا، لكن تسريع برنامج بتواز ليس مجانيا: تنسيق ومزامنة وأجزاء متسلسلة تحد المكسب (قانون أمدال). وحدة معالجة رسوميات GPU آلاف نوى بسيطة لعمل متوازي منتظم. اختيار عتاد يبدأ من طبيعة عبء العمل لا أرقام تسويق.",
    ],
    explanationEn: [
      "The CPU executes simple machine instructions: add, compare, jump, move. Its cycle: fetch an instruction from memory, decode it, execute it, repeat billions of times per second. An arithmetic logic unit of gates and adders like those you built, registers as tiny ultra-fast memory inside the processor, and a control unit coordinating. Your high-level program finally translates to these instructions.",
      "The von Neumann model: instructions and data in one memory addressed by the processor. Its simplicity and power ended rewiring hardware per task, but created a bottleneck: the processor is far faster than fetching data from RAM. The answer is memory hierarchy, caching, prediction, and prefetching, all speed-size-cost trade-offs.",
      "Memory hierarchy: registers bytes at one cycle, L1/L2/L3 cache kilobytes to megabytes in few cycles, RAM gigabytes at tens of nanoseconds, SSD hundreds of gigabytes in microseconds, disk and archive slower and larger. Each level faster is smaller and pricier. Sequential data access exploits cache; scattered random access wastes it.",
      "Multiple cores are near-independent processors working in parallel, but parallel speedup is not free: coordination, synchronization, and serial parts limit gain (Amdahl's law). A GPU is thousands of simple cores for regular parallel work. Choosing hardware starts from workload nature, not marketing numbers.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة معالج مصغر بدورة تعليمة (Simulating a tiny CPU instruction cycle)",
          en: "Simulating a tiny CPU instruction cycle",
        },
        paragraphs: {
          ar: [
            "برنامج آلة مصغر: حمل قيمة، اجمع، خزن، اقفز بشرط. محاكاته بسطور قليلة تكشف أن لا سحر: عداد برنامج يشير لتعليمة، وسجل تراكم يحمل قيمة، وذاكرة قائمة أرقام. معالج حقيقي يفعل هذا بعرض 64 بت وسرعة غيغاهرتز وتعقيد تنبؤ وتواز داخلي.",
            "لغة التجميع (Assembly) أسماء بشرية لتعليمات الآلة، وكل معمارية (x86 وARM) لها تعليماتها. مترجمات اللغات العالية تستهدفها، ولهذا يعمل برنامج Python على معماريتين بمفسر مترجم لكل منهما.",
          ],
          en: [
            "A tiny machine program: load a value, add, store, conditional jump. Simulating it in few lines reveals no magic: a program counter pointing at an instruction, an accumulator register holding a value, memory as a number list. A real processor does this 64-bit wide at gigahertz with prediction and internal parallelism.",
            "Assembly language is human names for machine instructions; each architecture (x86, ARM) has its own. High-level compilers target them, hence a Python program runs on both via an interpreter built for each.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'memory = [10, 32, 0]  # data cells\nprogram = [("LOAD", 0), ("ADD", 1), ("STORE", 2)]\nacc = 0\nfor op, addr in program:\n    if op == "LOAD":\n        acc = memory[addr]\n    elif op == "ADD":\n        acc += memory[addr]\n    elif op == "STORE":\n        memory[addr] = acc\n    print(op, addr, "acc =", acc)\nprint("memory:", memory)',
          explanation: {
            ar: "معالج مصغر: جلب وفك وتنفيذ بسجل تراكم.",
            en: "Tiny CPU: fetch, decode, execute with accumulator.",
          },
          expectedOutput: `LOAD 0 acc = 10
ADD 1 acc = 42
STORE 2 acc = 42
memory: [10, 32, 42]`,
        },
        table: {
          title: {
            ar: "قرار: أين تعيش بياناتك أثناء العمل؟ (Decision: where does your data live while working?)",
            en: "Decision: where does your data live while working?",
          },
          headers: {
            ar: ["المستوى", "حجم تقريبي", "سرعة نسبية"],
            en: ["Level", "Typical size", "Relative speed"],
          },
          rows: [
            {
              cellsAr: ["سجلات", "بايتات", "الأسرع، دورة واحدة"],
              cellsEn: ["Registers", "Bytes", "Fastest, one cycle"],
            },
            {
              cellsAr: ["كاش", "كيلو لميغابايتات", "دورات قليلة"],
              cellsEn: ["Cache", "KB to MB", "Few cycles"],
            },
            {
              cellsAr: ["RAM", "غيغابايتات", "عشرات نانو ثانية"],
              cellsEn: ["RAM", "Gigabytes", "Tens of nanoseconds"],
            },
            {
              cellsAr: ["SSD", "مئات غيغابايتات", "ميكروثوان، دائم"],
              cellsEn: ["SSD", "Hundreds of GB", "Microseconds, persistent"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: كل برنامج تعليمات بسيطة مكررة",
            en: "Note: every program is simple instructions repeated",
          },
          body: {
            ar: "تطبيق معقد مليارات جمع وقفز ونقل منسقة؛ فهم القاع يزيل رهبة العتاد.",
            en: "A complex app is billions of coordinated adds, jumps, and moves; understanding the bottom removes hardware awe.",
          },
        },
      },
      {
        title: {
          ar: "كاش وموضعية: لماذا التتابع سريع (Cache and locality)",
          en: "Cache and locality: why sequential is fast",
        },
        paragraphs: {
          ar: [
            "الكاش يحتفظ بنسخ بيانات قريبة زمنيا ومكانيا: ما استخدمته توا وما يجاوره في الذاكرة. حلقة تجتاز مصفوفة بتتابع تجلب خطوط كاش تستعمل كاملة، واجتياز أعمدة مصفوفة صفوف يقفز في الذاكرة فيفقد كاش مرارا. نفس العمليات ونفس البيانات وفرق أداء أضعاف بسبب نمط وصول فقط.",
            "هياكل بيانات صديقة للكاش (مصفوفات متجاورة) تتفوق عمليا على قوائم مرتبطة متناثرة حتى لو تساوى Big-O. النظرية ترشد والقياس على عتاد حقيقي يحسم.",
          ],
          en: [
            "Cache keeps copies of temporally and spatially near data: what you just used and its memory neighbors. A loop traversing an array sequentially fetches cache lines fully used; traversing columns of a row-major matrix jumps through memory missing cache repeatedly. Same operations and data, multiples of performance difference from access pattern alone.",
            "Cache-friendly structures (contiguous arrays) beat scattered linked lists in practice even at equal Big-O. Theory guides; measurement on real hardware decides.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# locality idea: sequential access reuses cache lines\ndata = list(range(1000))\ntotal = 0\nfor x in data:  # sequential: cache-friendly\n    total += x\nprint("sum:", total)\nprint("sequential access lets cache prefetch neighbors")',
          explanation: {
            ar: "وصول متتابع يستغل كاش وجلبا مسبقا.",
            en: "Sequential access exploits cache and prefetching.",
          },
          expectedOutput: `sum: 499500
sequential access lets cache prefetch neighbors`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قس على بيانات بحجم واقعي",
            en: "Tip: measure on realistic data sizes",
          },
          body: {
            ar: "أداء على عشر عناصر يخفي كاش وذاكرة؛ اختبر بحجم إنتاج تقريبي قبل قرار هيكل.",
            en: "Performance on ten items hides cache and memory effects; test near production size before structure decisions.",
          },
        },
      },
      {
        title: {
          ar: "نوى وتواز وقانون أمدال (Cores, parallelism, and Amdahl's law)",
          en: "Cores, parallelism, and Amdahl's law",
        },
        paragraphs: {
          ar: [
            "برنامج نصفه متسلسل لا يتسارع أكثر من ضعفين مهما زدت النوى، لأن النصف المتسلسل يبقى. مهام مستقلة تماما (معالجة صور منفصلة) تتسارع شبه خطيا، ومهام متشابكة بمزامنة قد تبطأ بالتوازي. GPU يلمع في عمليات منتظمة على بيانات ضخمة: رسوميات وتعلم عميق.",
            "تردد ساعة أعلى ليس دائما أسرع: معمارية وكاش وتعليمات لكل دورة وحرارة تحد. قارن بأعباء عملك الحقيقية لا رقم غيغاهرتز وحده.",
          ],
          en: [
            "A program half serial speeds up at most twofold however many cores you add, because the serial half remains. Fully independent tasks (separate image processing) speed near-linearly; tightly synchronized tasks may slow with parallelism. GPUs shine on regular operations over huge data: graphics and deep learning.",
            "Higher clock frequency is not always faster: architecture, cache, instructions per cycle, and heat limit. Compare with your real workloads, not gigahertz alone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def max_speedup(serial_fraction):\n    return 1 / serial_fraction\nfor s in [0.5, 0.1, 0.01]:\n    print("serial", s, "max speedup", round(max_speedup(s), 1), "x")\nprint("serial part caps parallel gain (Amdahl)")',
          explanation: {
            ar: "قانون أمدال: الجزء المتسلسل سقف التسريع.",
            en: "Amdahl's law: serial part caps speedup.",
          },
          expectedOutput: `serial 0.5 max speedup 2.0 x
serial 0.1 max speedup 10.0 x
serial 0.01 max speedup 100.0 x
serial part caps parallel gain (Amdahl)`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نوى أكثر لا تصلح خوارزمية سيئة",
            en: "Warning: more cores do not fix a bad algorithm",
          },
          body: {
            ar: "تربيعي على ثماني نوى يبقى تربيعيا؛ حسن الخوارزمية والهيكل قبل شراء عتاد.",
            en: "Quadratic on eight cores stays quadratic; improve algorithm and structure before buying hardware.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: RAM أكبر تعني سرعة دائمًا",
          en: "Mistake: more RAM always means speed",
        },
        body: {
          ar: "RAM تكفي عبء العمل تمنع تبديل قرص؛ فوق الكفاية لا مكسب يذكر. عنق الزجاجة قد يكون معالجا أو قرصا أو شبكة.",
          en: "RAM sufficient for workload prevents disk swapping; beyond sufficiency little gain. Bottleneck may be CPU, disk, or network.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: غيغاهرتز وحده يقارن المعالجات",
          en: "Mistake: gigahertz alone compares processors",
        },
        body: {
          ar: "معمارية وكاش ونوى وتعليمات لكل دورة تغير الأداء الفعلي جذريا.",
          en: "Architecture, cache, cores, and instructions per cycle change real performance radically.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: SSD كـRAM أسرع فقط",
          en: "Mistake: SSD is just faster RAM",
        },
        body: {
          ar: "SSD تخزين دائم أبطأ من RAM بأضعاف وله عمر كتابة؛ أدوار مختلفة في الهرم.",
          en: "SSD is persistent storage many times slower than RAM with write endurance; different hierarchy roles.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وسع المعالج المصغر (Exercise: extend the tiny CPU)",
          en: "Exercise: extend the tiny CPU",
        },
        prompt: {
          ar: "أضف تعليمة طرح وقفزا شرطيا لمعالجنا المصغر ونفذ عدّا تنازليا من 3 لصفر مع طباعة كل دورة.",
          en: "Add subtract and conditional jump to our tiny CPU and run a countdown from 3 to zero printing each cycle.",
        },
        requirements: {
          ar: ["تعليمتان جديدتان تعملان فعلا.", "أثر دورات مطبوع ينتهي بصفر."],
          en: [
            "Two new instructions actually working.",
            "Printed cycle trace ending at zero.",
          ],
        },
        hint: {
          ar: "عداد برنامج يقفز للخلف ما دام التراكم موجبا.",
          en: "Program counter jumps back while accumulator is positive.",
        },
        solution: {
          language: "python",
          code: 'acc = 3\nwhile True:\n    print("acc =", acc)\n    acc -= 1  # SUB instruction\n    if acc == 0:  # conditional jump to end\n        print("acc =", acc, "halt")\n        break',
          explanation: {
            ar: "قفز شرطي يصنع حلقات من تعليمات بسيطة.",
            en: "Conditional jump makes loops from simple instructions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خريطة هرم ذاكرة جهازك (Exercise: map your device memory hierarchy)",
          en: "Exercise: map your device memory hierarchy",
        },
        prompt: {
          ar: "ابحث مواصفات جهازك: كاش معالج وRAM وسعة SSD، ورتبها حجما وسرعة وكلفة تقريبية.",
          en: "Find your device specs: CPU cache, RAM, SSD capacity, order them by size, speed, and approximate cost.",
        },
        requirements: {
          ar: [
            "ثلاثة مستويات بأرقام جهازك الفعلية.",
            "استنتاج أين يختنق عبء عملك غالبا.",
          ],
          en: [
            "Three levels with your actual device numbers.",
            "Conclusion where your workload likely bottlenecks.",
          ],
        },
        hint: {
          ar: "إعدادات النظام أو صفحة مواصفات الشركة.",
          en: "System settings or vendor spec page.",
        },
        solution: {
          language: "python",
          code: 'levels = [("cache", "32 MB"), ("RAM", "16 GB"), ("SSD", "512 GB")]\nfor name, size in levels:\n    print(name, size)\nprint("faster = smaller = pricier per byte")',
          explanation: {
            ar: "هرم جهازك بأرقامه الحقيقية.",
            en: "Your device hierarchy with real numbers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معالج يجلب ويفك وينفذ مليارات التعليمات.",
      "فون نيومان: تعليمات وبيانات بذاكرة واحدة وعنق زجاجة.",
      "هرم ذاكرة: أسرع أصغر وأغلى دائما.",
      "كاش يكافئ وصولا متتابعا وموضعية جيدة.",
      "تواز سقفه الجزء المتسلسل بقانون أمدال.",
    ],
    takeawaysEn: [
      "CPU fetches, decodes, executes billions of instructions.",
      "Von Neumann: instructions and data in one memory, with bottleneck.",
      "Memory hierarchy: faster is smaller and pricier.",
      "Cache rewards sequential access and good locality.",
      "Parallelism is capped by serial part per Amdahl.",
    ],
    glossary: [
      {
        term: "معالج / وحدة حساب ومنطق (CPU / ALU)",
        definition: {
          ar: "معالج ووحدة حساب ومنطق من بوابات.",
          en: "Processor and arithmetic logic unit of gates.",
        },
      },
      {
        term: "سجل / كاش (Register / Cache)",
        definition: {
          ar: "سجل داخل معالج وكاش قريب سريع.",
          en: "In-CPU register; nearby fast cache.",
        },
      },
      {
        term: "نموذج فون نيومان (Von Neumann model)",
        definition: {
          ar: "تعليمات وبيانات بذاكرة مخاطبة واحدة.",
          en: "Instructions and data in one addressed memory.",
        },
      },
      {
        term: "موضعية (Locality)",
        definition: {
          ar: "موضعية: قرب زمني ومكاني لوصول بيانات.",
          en: "Temporal and spatial nearness of data access.",
        },
      },
      {
        term: "نواة / وحدة رسوميات (Core / GPU)",
        definition: {
          ar: "نواة معالجة ووحدة رسوميات متوازية.",
          en: "Processing core; parallel graphics unit.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — CS demo: instruction cycle\nacc, memory = 0, [7, 5, 0]\nfor op, addr in [("LOAD", 0), ("ADD", 1), ("STORE", 2)]:\n    acc = memory[addr] if op == "LOAD" else acc + memory[addr] if op == "ADD" else acc\n    if op == "STORE":\n        memory[addr] = acc\n    print(op, "acc", acc)\nprint(memory)',
    quiz: [
      {
        questionAr:
          "برنامج يجتاز مصفوفة ضخمة بقفزات عشوائية بطيء رغم عمليات قليلة. سبب مرجح؟",
        questionEn:
          "A program traversing a huge array with random jumps is slow despite few operations. Likely cause?",
        optionsAr: [
          "المعالج لا يجمع أعدادًا كبيرة",
          "المصفوفة مرتبة أكثر من اللازم",
          "فقد كاش متكرر لضعف الموضعية",
          "RAM دائمة فبطيئة",
        ],
        optionsEn: [
          "CPU cannot add large numbers",
          "Array too sorted",
          "Repeated cache misses from poor locality",
          "RAM is persistent so slow",
        ],
        answer: 2,
        explanationAr: "وصول متناثر يهدر خطوط كاش وجلبا مسبقا.",
        explanationEn: "Scattered access wastes cache lines and prefetching.",
      },
      {
        questionAr: "برنامج 10% منه متسلسل حتمًا. أقصى تسريع بتواز مثالي؟",
        questionEn:
          "A program is unavoidably 10% serial. Maximum ideal parallel speedup?",
        optionsAr: ["ضعفان", "100 ضعف", "بلا حد", "10 أضعاف"],
        optionsEn: ["2x", "100x", "Unlimited", "10x"],
        answer: 3,
        explanationAr: "أمدال: 1 مقسومة على 0.1 تساوي 10.",
        explanationEn: "Amdahl: 1 divided by 0.1 equals 10.",
      },
      {
        questionAr: "أسرع ذاكرة وأصغرها في الهرم؟",
        questionEn: "Fastest and smallest memory in hierarchy?",
        optionsAr: ["سجلات المعالج", "SSD", "RAM", "كاش L3"],
        optionsEn: ["CPU registers", "SSD", "RAM", "L3 cache"],
        answer: 0,
        explanationAr: "سجلات داخل المعالج بدورة واحدة تقريبا.",
        explanationEn: "Registers inside CPU at about one cycle.",
      },
      {
        questionAr: "عنق زجاجة فون نيومان يشير إلى؟",
        questionEn: "The von Neumann bottleneck refers to?",
        optionsAr: [
          "الشاشة أبطأ من لوحة المفاتيح",
          "المعالج أسرع من جلب بيانات و تعليمات من ذاكرة",
          "الشبكة أسرع من المعالج",
          "البطارية تنفد بسرعة",
        ],
        optionsEn: [
          "Screen slower than keyboard",
          "Processor faster than fetching data and instructions from memory",
          "Network faster than CPU",
          "Battery drains fast",
        ],
        answer: 1,
        explanationAr: "قناة ذاكرة واحدة تحد معالجا سريعا.",
        explanationEn: "One memory channel limits a fast processor.",
      },
    ],
  },
  {
    slug: "operating-systems-overview",
    titleAr:
      "أنظمة التشغيل لمحة: نواة وعمليات وجدولة وذاكرة افتراضية وملفات (Operating systems overview)",
    titleEn:
      "Operating systems overview: kernel, processes, scheduling, virtual memory, and files",
    summaryAr:
      "نظام التشغيل مدير الآلة وحارسها: نواة وعمليات وخيوط وجدولة وذاكرة افتراضية ونظام ملفات وصلاحيات واستدعاءات نظام، ولماذا لا يلمس تطبيقك العتاد مباشرة، وكيف تتعايش عشرات البرامج على معالج واحد، قبل كورس أنظمة التشغيل المتخصص.",
    summaryEn:
      "The operating system is the machine's manager and guard: kernel, processes, threads, scheduling, virtual memory, file systems, permissions, and system calls, why your app never touches hardware directly, and how dozens of programs coexist on one processor, before the specialized operating systems course.",
    duration: "65 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-1810-operating-system-engineering-fall-2023/",
    prerequisitesAr: [
      "الدرس السابق: معالج وذاكرة وتخزين.",
      "استخدام ملفات ومجلدات وتطبيقات متعددة يوميا.",
      "مكدس وطابور من هياكل البيانات.",
    ],
    prerequisitesEn: [
      "Previous lesson: CPU, memory, storage.",
      "Daily files, folders, and multiple apps.",
      "Stack and queue from data structures.",
    ],
    objectivesAr: [
      "شرح دور نواة ووضعي مستخدم ونواة وحماية.",
      "التمييز بين عملية وخيط وجدولة ومقاطعة.",
      "شرح ذاكرة افتراضية وصفحات وتبديل.",
      "وصف نظام ملفات وصلاحيات واستدعاءات نظام.",
      "تشخيص بطء بموارد: معالج وذاكرة وقرص.",
    ],
    objectivesEn: [
      "Explain kernel role, user/kernel modes, and protection.",
      "Distinguish process, thread, scheduling, and interrupt.",
      "Explain virtual memory, pages, and swapping.",
      "Describe file systems, permissions, and system calls.",
      "Diagnose slowness by resource: CPU, memory, disk.",
    ],
    explanationAr: [
      "نظام التشغيل برنامج يدير العتاد لبرامج أخرى: يجدول معالجا، يوزع ذاكرة، ينظم ملفات، يحرس صلاحيات، ويقدم واجهات موحدة. نواته (Kernel) تعمل بوضع مميز يلمس العتاد، وتطبيقاتك بوضع مستخدم محدود تطلب خدمات باستدعاءات نظام (System Calls) مفحوصة. هذا الفصل حماية: تطبيق معطوب لا يسقط الجهاز كله غالبا.",
      "العملية (Process) برنامج قيد تنفيذ بذاكرته المعزولة، والخيط (Thread) مسار تنفيذ داخل عملية يشارك ذاكرتها. المجدول يبدل بين عمليات بسرعة خاطفة فيبدو التوازي على نواة واحدة، ويوزع على نوى متعددة فعلا. مقاطعات عتاد (لوحة مفاتيح وشبكة ومؤقت) تنبه النواة لأحداث دون انتظار مشغول.",
      "الذاكرة الافتراضية تعطي كل عملية وهم ذاكرة خاصة متصلة، وترجم صفحات لذاكرة فعلية أو قرص عند الحاجة. عزل وحماية ومشاركة مكتبات وتبديل عند ضغط RAM، لكن تبديلا مفرطا (Thrashing) يخنق الأداء. تطبيق يطلب ذاكرة لا يملكها ينهار بخطأ تجزئة، حماية تعمل لا عطل غامض.",
      "نظام الملفات ينظم تخزينا دائما: ملفات ومجلدات وبيانات وصفية وصلاحيات مالك وقراءة وكتابة وتنفيذ، وسجل Journaling يستعيد سلامة بعد انقطاع. كل فتح ملف وقراءة شبكة ورسم شاشة يمر باستدعاءات نظام. فهم هذا يجعل أخطاء صلاحيات ومسارات وملفات مقفلة مفهومة لا عشوائية.",
    ],
    explanationEn: [
      "The operating system is a program managing hardware for other programs: scheduling CPU, allocating memory, organizing files, guarding permissions, offering uniform interfaces. Its kernel runs in privileged mode touching hardware; your apps run in limited user mode requesting services via checked system calls. This separation is protection: a buggy app usually cannot crash the whole machine.",
      "A process is a running program with isolated memory; a thread is an execution path inside a process sharing its memory. The scheduler switches processes lightning-fast so one core appears parallel, and distributes across cores truly. Hardware interrupts (keyboard, network, timer) alert the kernel to events without busy waiting.",
      "Virtual memory gives each process the illusion of private contiguous memory, translating pages to physical memory or disk as needed. Isolation, protection, shared libraries, and swapping under RAM pressure, but excessive swapping (thrashing) chokes performance. An app touching memory it does not own crashes with a segmentation fault—protection working, not a mystery.",
      "The file system organizes persistent storage: files, folders, metadata, owner/read/write/execute permissions, and journaling recovering integrity after power loss. Every file open, network read, and screen draw passes through system calls. Understanding this makes permission, path, and locked-file errors comprehensible, not random.",
    ],
    sections: [
      {
        title: {
          ar: "عمليات وخيوط وجدولة بلا سحر (Processes, threads, and scheduling without magic)",
          en: "Processes, threads, and scheduling without magic",
        },
        paragraphs: {
          ar: [
            "افتح مدير مهام: عشرات عمليات تتقاسم نوى قليلة. المجدول يعطي كل عملية شريحة زمنية ميلي ثوان ويحفظ حالتها ويبدل. عملية تنتظر قرصا أو شبكة تنام وتحرر المعالج لغيرها، فكفاءة النظام من إخفاء الانتظار لا سرعة خام فقط.",
            "خيوط داخل عملية تتشارك ذاكرة فتتواصل بسرعة لكن خطأ خيط قد يفسد الكل ويحتاج مزامنة. عمليات معزولة أأمن وأثقل تواصلا. متصفحك عمليات متعددة لعزل تبويبات، وخادمك خيوط أو عمليات حسب نموذج لغة وإطار.",
          ],
          en: [
            "Open task manager: dozens of processes share few cores. The scheduler gives each a millisecond time slice, saves state, switches. A process waiting on disk or network sleeps, freeing CPU for others; system efficiency comes from hiding waiting, not raw speed only.",
            "Threads in a process share memory, communicating fast, but one thread bug can corrupt all and needs synchronization. Isolated processes are safer, heavier to communicate. Your browser uses multiple processes isolating tabs; your server uses threads or processes per language and framework model.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# round-robin scheduling simulation\ntasks = {"editor": 3, "browser": 5, "music": 2}\ntime = 0\nwhile any(tasks.values()):\n    for name in list(tasks):\n        if tasks[name] > 0:\n            tasks[name] -= 1\n            time += 1\n            print("t", time, "running", name)\nprint("all done at", time)',
          explanation: {
            ar: "جدولة دورية بشرائح زمنية متساوية.",
            en: "Round-robin scheduling with equal time slices.",
          },
          expectedOutput: `t 1 running editor
t 2 running browser
t 3 running music
t 4 running editor
t 5 running browser
t 6 running music
t 7 running editor
t 8 running browser
t 9 running browser
t 10 running browser
all done at 10`,
        },
        table: {
          title: {
            ar: "قرار: عملية أم خيط؟ (Decision: process or thread?)",
            en: "Decision: process or thread?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "السبب"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["عزل أمان واستقرار", "عمليات", "ذاكرة منفصلة"],
              cellsEn: [
                "Safety and stability isolation",
                "Processes",
                "Separate memory",
              ],
            },
            {
              cellsAr: ["مشاركة بيانات سريعة", "خيوط", "ذاكرة مشتركة"],
              cellsEn: ["Fast data sharing", "Threads", "Shared memory"],
            },
            {
              cellsAr: ["تبويبات متصفح", "عمليات", "عطل تبويب لا يسقط الكل"],
              cellsEn: [
                "Browser tabs",
                "Processes",
                "Tab crash does not fell all",
              ],
            },
            {
              cellsAr: [
                "مهام حسابية داخل تطبيق",
                "خيوط/عمليات حسب لغة",
                "قفل مترجم قد يحد خيوطا",
              ],
              cellsEn: [
                "Compute tasks in an app",
                "Threads/processes per language",
                "Interpreter lock may limit threads",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التوازي الظاهر تبديل سريع",
            en: "Note: apparent parallelism is fast switching",
          },
          body: {
            ar: "نواة واحدة تنفذ خيطا واحدا لحظيا؛ سلاسة تعدد مهام من جدولة ومقاطعات لا سحر.",
            en: "One core executes one thread instantaneously; multitasking smoothness comes from scheduling and interrupts, not magic.",
          },
        },
      },
      {
        title: {
          ar: "ذاكرة افتراضية وتبديل وحدود (Virtual memory, swapping, and limits)",
          en: "Virtual memory, swapping, and limits",
        },
        paragraphs: {
          ar: [
            "كل عملية ترى عناوينها الخاصة من صفر، ووحدة إدارة ذاكرة تترجم صفحات 4 كيلوبايت غالبا لمواضع فعلية. مكتبات مشتركة تحمل مرة وتشارك، وذاكرة غير مستخدمة قد تبدل لقرص. عند امتلاء RAM وتبديل مستمر ينهار الأداء لسرعة قرص، وعلاجها إغلاق عبء أو زيادة RAM لا «تنظيف» سحري.",
            "تسرب ذاكرة عملية تنمو بلا تحرير حتى يقتلها النظام أو تبدل بعنف. مراقبة نمو ذاكرة عبر زمن تشخيص أول لأي خدمة تتدهور ببطء.",
          ],
          en: [
            "Each process sees its own addresses from zero; a memory management unit translates pages, usually 4 kilobytes, to physical locations. Shared libraries load once and share; unused memory may swap to disk. When RAM fills and swapping is constant, performance collapses to disk speed; cure is closing load or adding RAM, not magic cleaning.",
            "A memory leak grows a process without freeing until the system kills it or swaps violently. Watching memory growth over time is first diagnosis for any slowly degrading service.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# page translation sketch: virtual page -> physical frame\npage_table = {0: 5, 1: 2, 2: None}  # None = swapped to disk\nfor vpage, frame in page_table.items():\n    where = f"RAM frame {frame}" if frame is not None else "on disk (swap)"\n    print("virtual page", vpage, "->", where)',
          explanation: {
            ar: "جدول صفحات يترجم افتراضيا لفعلي أو قرص.",
            en: "Page table translating virtual to physical or disk.",
          },
          expectedOutput: `virtual page 0 -> RAM frame 5
virtual page 1 -> RAM frame 2
virtual page 2 -> on disk (swap)`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تبديل مفرط يخنق الجهاز",
            en: "Warning: excessive swapping chokes the machine",
          },
          body: {
            ar: "قرص أبطأ من RAM بأضعاف هائلة؛ بطء شامل مع نشاط قرص وRAM ممتلئة علامته الكلاسيكية.",
            en: "Disk is vastly slower than RAM; overall slowness with disk activity and full RAM is its classic sign.",
          },
        },
      },
      {
        title: {
          ar: "ملفات وصلاحيات واستدعاءات نظام (Files, permissions, and system calls)",
          en: "Files, permissions, and system calls",
        },
        paragraphs: {
          ar: [
            "فتح ملف في برنامجك استدعاء نظام يفحص صلاحياتك ومسارك ويعيد مقبضا، وقراءة وكتابة وإغلاق استدعاءات أخرى. صلاحيات قراءة وكتابة وتنفيذ لمالك ومجموعة وآخرين تحرس ملفات، وخطأ «رفض إذن» النظام يطبق سياسته لا يعاندك. تعلم قراءتها يوفر ساعات.",
            "برامج تشغيل (Drivers) مترجمات نواة بين نظام وعتاد متنوع، وتحديثات نظام تسد ثغرات نواة وصلاحيات. إعادة تشغيل تصلح حالات عابرة لأنها تعيد عمليات وذاكرة وسجلات لوضع نظيف، لا لأنها طقس.",
          ],
          en: [
            "Opening a file in your program is a system call checking your permissions and path, returning a handle; read, write, close are more calls. Read/write/execute permissions for owner, group, and others guard files; a permission-denied error is the system enforcing policy, not defying you. Learning to read them saves hours.",
            "Drivers are kernel translators between system and diverse hardware; system updates patch kernel and permission flaws. Restarting fixes transient states by resetting processes, memory, and registers to clean, not by ritual.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import os, stat\nprint("current directory:", os.getcwd())\nprint("this process id:", os.getpid())\nmode = 0o644\nprint("permissions 644:", stat.filemode(mode))',
          explanation: {
            ar: "استدعاءات نظام من Python: مجلد ومعرف وصلاحيات.",
            en: "System calls from Python: directory, pid, permissions.",
          },
          expectedOutput: "current directory:",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ رسالة خطأ النظام حرفيًا",
            en: "Tip: read system error messages literally",
          },
          body: {
            ar: "رفض إذن وملف غير موجود ومساحة ممتلئة تشخيصات دقيقة غالبًا؛ عالج السبب المذكور لا تخمن غيره.",
            en: "Permission denied, file not found, and disk full are usually precise diagnoses; treat the stated cause, do not guess another.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشغيل كل شيء بصلاحيات مدير",
          en: "Mistake: running everything as administrator",
        },
        body: {
          ar: "صلاحية واسعة تحول خطأ تطبيق أو اختراقه لكارثة نظام؛ أقل امتياز دائما وارتق عند حاجة فقط.",
          en: "Broad privilege turns an app bug or breach into system disaster; least privilege always, elevate only on need.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قتل عمليات عشوائيا لتسريع جهاز",
          en: "Mistake: killing random processes to speed a machine",
        },
        body: {
          ar: "حدد مستهلك معالج وذاكرة وقرص أولا؛ قتل نظامي قد يعطل خدمات وأمانا.",
          en: "Identify CPU, memory, and disk consumers first; killing system processes may break services and security.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: ملف محذوف يختفي فورا من قرص",
          en: "Mistake: deleted file vanishes instantly from disk",
        },
        body: {
          ar: "غالبا يزال مرجعه وتبقى بياناته حتى تكتب فوقها؛ استعادة ممكنة ومسح آمن يحتاج كتابة فوقية أو تشفيرا.",
          en: "Usually its reference is removed and data remains until overwritten; recovery is possible and secure erasure needs overwrite or encryption.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: راقب عمليات جهازك (Exercise: observe your device processes)",
          en: "Exercise: observe your device processes",
        },
        prompt: {
          ar: "افتح مدير مهام ورتب بمعالج ثم ذاكرة، وسجل أعلى ثلاث عمليات ومواردها، واستنتج عنق زجاجة محتملا.",
          en: "Open task manager, sort by CPU then memory, record top three processes and resources, infer a likely bottleneck.",
        },
        requirements: {
          ar: ["ثلاث عمليات بأرقام فعلية.", "استنتاج مورد محدود مدعوم برقم."],
          en: [
            "Three processes with real numbers.",
            "Limited-resource conclusion backed by a number.",
          ],
        },
        hint: {
          ar: "لا تقتل شيئا؛ مراقبة فقط في هذا التمرين.",
          en: "Kill nothing; observation only in this exercise.",
        },
        solution: {
          language: "python",
          code: 'resources = [("browser", 35, 1800), ("editor", 12, 600), ("music", 3, 200)]\nfor name, cpu, mem_mb in sorted(resources, key=lambda r: -r[1]):\n    print(name, "cpu%", cpu, "mem MB", mem_mb)',
          explanation: {
            ar: "ترتيب بموارد يكشف مستهلكا حقيقيا.",
            en: "Sorting by resources reveals the real consumer.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جدولة أولويات محاكاة (Exercise: simulate priority scheduling)",
          en: "Exercise: simulate priority scheduling",
        },
        prompt: {
          ar: "حاك مهام بأولويات مختلفة وشرائح زمنية، واشرح خطر تجويع مهام منخفضة وحل تقدم العمر.",
          en: "Simulate tasks with different priorities and time slices, explain starvation risk for low tasks and aging as cure.",
        },
        requirements: {
          ar: ["محاكاة تطبع ترتيب تنفيذ.", "شرح تجويع وحل مكتوب."],
          en: [
            "Simulation printing execution order.",
            "Written starvation explanation and cure.",
          ],
        },
        hint: {
          ar: "أولوية أعلى تنفذ أكثر لكن لا تحتكر للأبد.",
          en: "Higher priority runs more but must not monopolize forever.",
        },
        solution: {
          language: "python",
          code: 'tasks = [("urgent", 3), ("normal", 2), ("background", 1)]\nfor name, slices in sorted(tasks, key=lambda t: -t[1]):\n    for i in range(slices):\n        print("running", name)\nprint("aging raises waiting tasks to prevent starvation")',
          explanation: {
            ar: "أولويات مع تقدم عمر تمنع التجويع.",
            en: "Priorities with aging prevent starvation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نواة مميزة وتطبيقات محدودة باستدعاءات نظام.",
      "عملية معزولة وخيط مشارك ذاكرة داخلها.",
      "جدولة ومقاطعات تصنع تعدد مهام سلسا.",
      "ذاكرة افتراضية عزل وترجمة صفحات وتبديل.",
      "صلاحيات وملفات سياسة نظام تقرأ لا تخمن.",
    ],
    takeawaysEn: [
      "Privileged kernel, limited apps via system calls.",
      "Process isolated; thread shares memory inside it.",
      "Scheduling and interrupts make smooth multitasking.",
      "Virtual memory: isolation, page translation, swapping.",
      "Permissions and files are system policy to read, not guess.",
    ],
    glossary: [
      {
        term: "نواة (Kernel)",
        definition: {
          ar: "نواة: قلب نظام تشغيل مميز الصلاحية.",
          en: "Privileged core of the operating system.",
        },
      },
      {
        term: "عملية / خيط (Process / Thread)",
        definition: {
          ar: "عملية معزولة وخيط تنفيذ داخلها.",
          en: "Isolated process; execution thread inside.",
        },
      },
      {
        term: "مجدول (Scheduler)",
        definition: {
          ar: "مجدول: يوزع معالجا على مهام.",
          en: "Distributes CPU among tasks.",
        },
      },
      {
        term: "ذاكرة افتراضية (Virtual memory)",
        definition: {
          ar: "ذاكرة افتراضية: وهم ذاكرة خاصة لكل عملية.",
          en: "Illusion of private memory per process.",
        },
      },
      {
        term: "استدعاء نظام (System call)",
        definition: {
          ar: "استدعاء نظام: طلب خدمة نواة مفحوص.",
          en: "Checked request for a kernel service.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — CS demo: OS at work\nimport os\nprint("pid:", os.getpid())\nprint("cwd:", os.getcwd())\nprint("apps ask the kernel; they never touch hardware directly")',
    quiz: [
      {
        questionAr: "جهاز بطيء جدا وRAM ممتلئة وقرص نشط باستمرار. تشخيص مرجح؟",
        questionEn:
          "Machine very slow, RAM full, disk constantly active. Likely diagnosis?",
        optionsAr: [
          "شاشة تحتاج معايرة",
          "لوحة مفاتيح بطيئة",
          "متصفح يحتاج علامات أكثر",
          "تبديل مفرط Thrashing لضغط ذاكرة",
        ],
        optionsEn: [
          "Screen needs calibration",
          "Keyboard is slow",
          "Browser needs more bookmarks",
          "Excessive swapping (thrashing) from memory pressure",
        ],
        answer: 3,
        explanationAr: "ذاكرة تبدل لقرص أبطأ بأضعاف فتختنق.",
        explanationEn: "Memory swapping to far slower disk chokes it.",
      },
      {
        questionAr: "لماذا لا يلمس تطبيقك القرص مباشرة؟",
        questionEn: "Why does your app not touch disk directly?",
        optionsAr: [
          "نواة تحرس العتاد وتفحص استدعاءات نظام وصلاحيات",
          "القرص يرفض التطبيقات",
          "Python فقط يمنع ذلك",
          "لا سبب، يمكنه دائما",
        ],
        optionsEn: [
          "Kernel guards hardware and checks system calls and permissions",
          "Disk refuses apps",
          "Only Python prevents it",
          "No reason, it always can",
        ],
        answer: 0,
        explanationAr: "فصل وضعي مستخدم ونواة حماية أساسية.",
        explanationEn: "User/kernel mode separation is core protection.",
      },
      {
        questionAr: "تبويب متصفح انهار ولم يسقط المتصفح كله غالبا لأن؟",
        questionEn:
          "A browser tab crashed without felling the whole browser usually because?",
        optionsAr: [
          "تبويبات صور ثابتة",
          "تبويبات عمليات معزولة الذاكرة",
          "المتصفح بلا ذاكرة",
          "نواة تعيد تشغيل كل شيء",
        ],
        optionsEn: [
          "Tabs are static images",
          "Tabs are memory-isolated processes",
          "Browser has no memory",
          "Kernel restarts everything",
        ],
        answer: 1,
        explanationAr: "عزل عمليات يحصر أثر عطل.",
        explanationEn: "Process isolation contains fault impact.",
      },
      {
        questionAr: "خطأ تجزئة Segmentation fault يعني غالبا؟",
        questionEn: "A segmentation fault usually means?",
        optionsAr: [
          "قرص ممتلئ",
          "شبكة منقطعة",
          "عملية لمست ذاكرة لا تملكها فأوقفها النظام",
          "ملف محذوف",
        ],
        optionsEn: [
          "Disk full",
          "Network disconnected",
          "Process touched memory it does not own and system stopped it",
          "File deleted",
        ],
        answer: 2,
        explanationAr: "حماية ذاكرة افتراضية تعمل كما صممت.",
        explanationEn: "Virtual-memory protection working as designed.",
      },
    ],
  },
  {
    slug: "programming-languages-paradigms",
    titleAr:
      "لغات البرمجة وأنماطها: إجرائي وكائني ووظيفي وأنواع واختيار لغة (Programming languages and paradigms)",
    titleEn:
      "Programming languages and paradigms: procedural, OOP, functional, types, and choosing",
    summaryAr:
      "لغة البرمجة طريقة تفكير قبل أن تكون صياغة: أنماط إجرائية وكائنية ووظيفية وتصريحية، وأنظمة أنواع ثابتة وديناميكية، وإدارة ذاكرة، ومعايير اختيار لغة لمشروع ومهنة، ولماذا تعلم مفاهيم يجعلك متعدد لغات، قبل تعمق كل لغة في كورسها.",
    summaryEn:
      "A programming language is a way of thinking before syntax: procedural, object-oriented, functional, and declarative paradigms, static and dynamic type systems, memory management, and criteria for choosing a language for project and career, and why learning concepts makes you multilingual, before deepening each language in its course.",
    duration: "65 دقيقة",
    source: "https://www.python.org/doc/",
    prerequisitesAr: [
      "وحدة أسس ودرس معمارية وأنظمة تشغيل.",
      "رأيت Python أمثلة قصيرة في الدروس السابقة.",
      "لا إتقان لغة مطلوب؛ نقارن أفكارا لا صياغات.",
    ],
    prerequisitesEn: [
      "Foundations unit, architecture and OS lessons.",
      "You have seen short Python examples in prior lessons.",
      "No language mastery required; we compare ideas, not syntax.",
    ],
    objectivesAr: [
      "التمييز بين أنماط إجرائية وكائنية ووظيفية وتصريحية.",
      "مقارنة أنواع ثابتة وديناميكية وقوية وضعيفة.",
      "شرح إدارة ذاكرة يدوية وجمع قمامة وملكية.",
      "اختيار لغة بمعايير مشروع وفريق ونظام بيئي.",
      "نقل مفهوم واحد بين لغتين بثقة.",
    ],
    objectivesEn: [
      "Distinguish procedural, OOP, functional, and declarative paradigms.",
      "Compare static/dynamic and strong/weak typing.",
      "Explain manual memory, garbage collection, and ownership.",
      "Choose a language by project, team, and ecosystem criteria.",
      "Transfer one concept between two languages confidently.",
    ],
    explanationAr: [
      "النمط (Paradigm) أسلوب تنظيم حل: إجرائي خطوات ودوال على بيانات، وكائني كائنات تجمع بيانات وسلوكا ورسائل، ووظيفي دوال نقية وتحويلات بلا حالة متغيرة، وتصريحي تصف ماذا تريد لا كيف كـSQL وHTML. لغات حديثة متعددة أنماط غالبا: Python وJavaScript وC# تمزجها، واختيار نمط داخل لغة قرار تصميم.",
      "نظام الأنواع يقرر متى تكتشف أخطاء خلط بيانات: ثابت يفحص قبل تشغيل (Java وRust وTypeScript) فيمسك أخطاء مبكرا ويوثق واجهات، وديناميكي يفحص أثناء تشغيل (Python وJavaScript) فيسرع تجريبا ويحتاج اختبارات. قوي يمنع تحويلات ضمنية خطرة، وضعيف يسمحها بمفاجآت. لا فائز مطلق؛ حجم فريق وعمر مشروع وحساسية أخطاء تحسم.",
      "إدارة الذاكرة: يدوية في C وC++ بسرعة وتحكم وخطر تسرب وفساد، وجمع قمامة في Java وPython وGo بأمان وكلفة توقفات، وملكية Rust بقواعد مترجم تمنع أخطاء بلا جامع قمامة. كل نموذج مقايضة أداء وأمان وتعقيد، وتظهر آثاره في أنظمة وخوادم وألعاب.",
      "اختيار لغة لمشروع: مجال (ويب، جوال، أنظمة، بيانات)، نظام بيئي مكتبات وأدوات، فريق وخبرته، أداء ونشر، سوق عمل وتعلم. لغة «الأفضل» سؤال ناقص؛ الأفضل لماذا ولمن وبأي قيود؟ مفاهيمك تنتقل: حلقات وشروط ودوال وهياكل وخوارزميات في كل لغة، وصياغة جديدة أسابيع لا سنوات.",
    ],
    explanationEn: [
      "A paradigm is a solution-organization style: procedural steps and functions over data, object-oriented objects bundling data and behavior with messages, functional pure functions and transformations without mutable state, declarative describing what not how like SQL and HTML. Modern languages are usually multi-paradigm: Python, JavaScript, and C# blend them; choosing a paradigm within a language is a design decision.",
      "The type system decides when data-mixing errors are caught: static checks before running (Java, Rust, TypeScript) catching errors early and documenting interfaces; dynamic checks during running (Python, JavaScript) speeding experimentation and needing tests. Strong prevents dangerous implicit conversions; weak allows them with surprises. No absolute winner; team size, project lifespan, and error sensitivity decide.",
      "Memory management: manual in C and C++ with speed, control, and leak/corruption risk; garbage collection in Java, Python, and Go with safety and pause costs; Rust ownership with compiler rules preventing errors without a collector. Each model trades performance, safety, and complexity, showing effects in systems, servers, and games.",
      "Choosing a language for a project: domain (web, mobile, systems, data), library and tool ecosystem, team experience, performance and deployment, job market and learning. Best language is an incomplete question; best for what, whom, and which constraints? Your concepts transfer: loops, conditions, functions, structures, and algorithms in every language; new syntax is weeks, not years.",
    ],
    sections: [
      {
        title: {
          ar: "مشكلة واحدة بأنماط متعددة (One problem, multiple paradigms)",
          en: "One problem, multiple paradigms",
        },
        paragraphs: {
          ar: [
            "مجموع مربعات أعداد زوجية: إجرائيا حلقة ومتغير تراكم، ووظيفيا ترشيح وتحويل وجمع بسلسلة دوال نقية، وكائنيا كائن حاسبة بحالة وطرق. النتيجة واحدة وقراءة وقابلية اختبار وتوسع تختلف. جرّب الأنماط بوعي واختر أوضحها لفريقك ومشكلتك لا أحدثها موضة.",
            "وظيفي يلمع في تحويلات بيانات وتواز آمن لقلة حالة متغيرة، وكائني في نمذجة كيانات أعمال كبيرة، وإجرائي في سكربتات وأنظمة قريبة عتاد. مزج مدروس داخل مشروع طبيعي.",
          ],
          en: [
            "Sum of squares of even numbers: procedurally a loop and accumulator, functionally filter-transform-sum as a pure function chain, object-orientedly a calculator object with state and methods. Same result; readability, testability, and extensibility differ. Try paradigms consciously and choose clearest for your team and problem, not trendiest.",
            "Functional shines in data transformations and safe parallelism from little mutable state, OOP in modeling large business entities, procedural in scripts and hardware-near systems. Thoughtful blending inside a project is normal.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'numbers = range(1, 11)\n# procedural\ntotal = 0\nfor n in numbers:\n    if n % 2 == 0:\n        total += n * n\nprint("procedural:", total)\n# functional\nprint("functional:", sum(n * n for n in numbers if n % 2 == 0))',
          explanation: {
            ar: "نفس الحل إجرائيا ووظيفيا بنتيجة واحدة.",
            en: "Same solution procedurally and functionally, one result.",
          },
          expectedOutput: `procedural: 220
functional: 220`,
        },
        table: {
          title: {
            ar: "قرار: أي لغة لأي مجال؟ (Decision: which language for which domain?)",
            en: "Decision: which language for which domain?",
          },
          headers: {
            ar: ["المجال", "خيارات شائعة", "سبب"],
            en: ["Domain", "Common choices", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "ويب واجهات",
                "JavaScript/TypeScript",
                "لغة المتصفح الأصلية",
              ],
              cellsEn: [
                "Web front-end",
                "JavaScript/TypeScript",
                "Native browser language",
              ],
            },
            {
              cellsAr: ["بيانات وذكاء اصطناعي", "Python", "مكتبات ونظام بيئي"],
              cellsEn: ["Data and AI", "Python", "Libraries and ecosystem"],
            },
            {
              cellsAr: ["أنظمة وأداء حرج", "Rust/C++", "تحكم وسرعة بلا جامع"],
              cellsEn: [
                "Systems and critical performance",
                "Rust/C++",
                "Control and speed, no collector",
              ],
            },
            {
              cellsAr: [
                "خوادم وخدمات سحابية",
                "Go/Java/C#",
                "تواز ونضج تشغيلي",
              ],
              cellsEn: [
                "Servers and cloud services",
                "Go/Java/C#",
                "Concurrency and operational maturity",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وضوح لفريقك يغلب ذكاء الصياغة",
            en: "Tip: clarity for your team beats clever syntax",
          },
          body: {
            ar: "شيفرة تقرأ مئة مرة وتكتب مرة؛ نمط مفهوم للفريق أسرع صيانة من حيلة عبقرية غامضة.",
            en: "Code is read a hundred times, written once; a team-understood paradigm maintains faster than an obscure genius trick.",
          },
        },
      },
      {
        title: {
          ar: "أنواع ثابتة وديناميكية في الممارسة (Static and dynamic types in practice)",
          en: "Static and dynamic types in practice",
        },
        paragraphs: {
          ar: [
            "في Python تجمع عددا ونصا فيفشل وقت تشغيل عند سطر الجمع، وفي لغة ثابتة يرفض المترجم قبل تشغيل أصلا. مشاريع صغيرة وتجارب تستفيد مرونة ديناميكية، وأنظمة كبيرة طويلة العمر تستفيد فحصا ثابتا وتوثيق أنواع وإعادة هيكلة آمنة. تلميحات أنواع Python وTypeScript جسر بين العالمين.",
            "اختبارات آلية تعوض غياب فحص ثابت جزئيا، وأنواع ثابتة لا تلغي اختبار منطق. جودة من طبقات: أنواع واختبارات ومراجعة وتشغيل مراقب.",
          ],
          en: [
            "In Python adding number and text fails at runtime at the addition line; in a static language the compiler rejects before running at all. Small projects and experiments benefit from dynamic flexibility; large long-lived systems benefit from static checking, type documentation, and safe refactoring. Python type hints and TypeScript bridge both worlds.",
            "Automated tests partly compensate for absent static checking, and static types do not remove logic testing. Quality is layered: types, tests, review, monitored operation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def greet(name: str, times: int) -> str:  # type hints document intent\n    return (f"hello {name} " * times).strip()\nprint(greet("Sara", 2))\ntry:\n    print(1 + "2")\nexcept TypeError as e:\n    print("dynamic check at runtime:", e)',
          explanation: {
            ar: "تلميحات أنواع وفحص ديناميكي وقت تشغيل.",
            en: "Type hints and dynamic runtime checking.",
          },
          expectedOutput: `hello Sara hello Sara
dynamic check at runtime: unsupported operand type(s) for +: 'int' and 'str'`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الأنواع توثيق قابل للفحص",
            en: "Note: types are checkable documentation",
          },
          body: {
            ar: "توقيع دالة بأنواع يقرأ كعقد ويتحقق آليا؛ وثائق لا تكذب عند تغير الشيفرة إن فحصت.",
            en: "A typed function signature reads as a contract verified automatically; documentation that cannot lie when code changes, if checked.",
          },
        },
      },
      {
        title: {
          ar: "اختيار لغة وخارطة تعلم بلا تشتت (Choosing a language and learning roadmap without scattering)",
          en: "Choosing a language and learning roadmap without scattering",
        },
        paragraphs: {
          ar: [
            "ابدأ لغة واحدة بعمق حتى تبني مشاريع كاملة، ثم ثانية بنمط مختلف توسع تفكيرك. التنقل الأسبوعي بين لغات بلا إتمام مشاريع وهم تقدم. معيار إتقان: بناء وتصحيح واختبار ونشر مشروع حقيقي، لا إنهاء دروس مشاهدة.",
            "سوق العمل يطلب مفاهيم ومشاريع مثبتة أكثر من قائمة لغات. لغة عميقة ومشاريع موثقة وأساس علوم حاسوب أقوى من عشر لغات سطحية في سيرة.",
          ],
          en: [
            "Start one language deeply until you build complete projects, then a second of different paradigm widening your thinking. Weekly hopping between languages without finishing projects is progress illusion. Mastery criterion: building, debugging, testing, and deploying a real project, not finishing watched lessons.",
            "The job market wants concepts and proven projects more than a language list. One deep language, documented projects, and CS foundations beat ten shallow languages on a resume.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'criteria = ["domain fit", "ecosystem", "team skill",\n            "performance needs", "job market"]\nfor i, c in enumerate(criteria, 1):\n    print(i, c)\nprint("best language = best for a context")',
          explanation: {
            ar: "معايير اختيار لغة مرتبة للقرار.",
            en: "Language-choice criteria ordered for decision.",
          },
          expectedOutput: `1 domain fit
2 ecosystem
3 team skill
4 performance needs
5 job market
best language = best for a context`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حروب اللغات تضيع وقت التعلم",
            en: "Warning: language wars waste learning time",
          },
          body: {
            ar: "كل لغة ناجحة تحل مشاكل حقيقية؛ تعلم مفاهيم وابن مشاريع ودع التعصب لمن لا يبني.",
            en: "Every successful language solves real problems; learn concepts, build projects, leave fanaticism to non-builders.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نمط واحد يصلح لكل مشكلة",
          en: "Mistake: one paradigm fits every problem",
        },
        body: {
          ar: "بيانات وتحويلات وكيانات وأنظمة تحتاج أدوات تفكير مختلفة؛ امزج بوعي وبرر.",
          en: "Data, transformations, entities, and systems need different thinking tools; blend consciously and justify.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ديناميكي يعني بلا أنواع",
          en: "Mistake: dynamic means no types",
        },
        body: {
          ar: "القيم لها أنواع دائما؛ الفرق متى يفحص الخلط: قبل تشغيل أم أثناءه.",
          en: "Values always have types; difference is when mixing is checked: before or during running.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: لغة جديدة تعني تعلم برمجة من صفر",
          en: "Mistake: a new language means learning programming from zero",
        },
        body: {
          ar: "مفاهيمك تنتقل؛ صياغة ومكتبات وأعراف مجتمع هي الجديد غالبا.",
          en: "Your concepts transfer; syntax, libraries, and community conventions are usually the new part.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حل بنمطين وقارن (Exercise: solve in two paradigms and compare)",
          en: "Exercise: solve in two paradigms and compare",
        },
        prompt: {
          ar: "احسب متوسط درجات ناجحة (50 فأعلى) إجرائيا ووظيفيا، وقارن قراءة واختبارا في فقرة.",
          en: "Compute average of passing grades (50+) procedurally and functionally, compare readability and testing in a paragraph.",
        },
        requirements: {
          ar: ["حلان بنتيجة متطابقة مطبوعة.", "مقارنة مكتوبة بمعيارين."],
          en: [
            "Two solutions with identical printed result.",
            "Written comparison by two criteria.",
          ],
        },
        hint: {
          ar: "حالة فارغة: لا ناجحين، عالجها في الحلين.",
          en: "Empty case: no passing grades, handle in both.",
        },
        solution: {
          language: "python",
          code: 'grades = [40, 55, 80, 95, 30]\ntotal, count = 0, 0\nfor g in grades:\n    if g >= 50:\n        total += g; count += 1\nprint("procedural:", total / count if count else None)\npassing = [g for g in grades if g >= 50]\nprint("functional:", sum(passing) / len(passing) if passing else None)',
          explanation: {
            ar: "نمطان ونتيجة واحدة وحالة فارغة معالجة.",
            en: "Two paradigms, one result, empty case handled.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار لغة مشروع بجدول معايير (Exercise: project language decision by criteria table)",
          en: "Exercise: project language decision by criteria table",
        },
        prompt: {
          ar: "اختر مشروعا (تطبيق مهام، تحليل بيانات، لعبة) وقيم ثلاث لغات بمعايير مجال ونظام بيئي وفريق وأداء، وقرر مبررا.",
          en: "Pick a project (task app, data analysis, game), score three languages by domain, ecosystem, team, performance, and decide with justification.",
        },
        requirements: {
          ar: [
            "جدول تقييم ثلاث لغات بأربعة معايير.",
            "قرار نهائي مبرر بسياق لا تعصب.",
          ],
          en: [
            "Scoring table of three languages by four criteria.",
            "Final decision justified by context, not fanaticism.",
          ],
        },
        hint: {
          ar: "أوزان المعايير تختلف بمشروع؛ صرح بها.",
          en: "Criteria weights differ by project; state them.",
        },
        solution: {
          language: "python",
          code: 'scores = {"Python": [5, 5, 4, 3], "Go": [4, 4, 3, 5], "Rust": [3, 3, 2, 5]}\nfor lang, values in scores.items():\n    print(lang, "total", sum(values))',
          explanation: {
            ar: "جدول معايير يجعل قرار لغة قابلا للنقاش.",
            en: "Criteria table makes language decision discussable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نمط لغة طريقة تفكير وتنظيم حل.",
      "أنواع ثابتة تمسك أخطاء مبكرا وديناميكية تسرع تجريبا.",
      "ذاكرة يدوية وجمع قمامة وملكية مقايضات أداء وأمان.",
      "أفضل لغة سؤال سياق: مجال وفريق ونظام بيئي.",
      "مفاهيم تنتقل بين لغات وصياغة تتعلم سريعا.",
    ],
    takeawaysEn: [
      "A paradigm is a way of thinking and organizing solutions.",
      "Static types catch errors early; dynamic speeds experimentation.",
      "Manual memory, GC, and ownership trade performance and safety.",
      "Best language is a context question: domain, team, ecosystem.",
      "Concepts transfer across languages; syntax learns fast.",
    ],
    glossary: [
      {
        term: "نمط برمجة (Paradigm)",
        definition: {
          ar: "نمط برمجة: أسلوب تنظيم حلول.",
          en: "Programming style organizing solutions.",
        },
      },
      {
        term: "أنواع ثابتة / ديناميكية (Static / Dynamic typing)",
        definition: {
          ar: "أنواع ثابتة تفحص قبل تشغيل وديناميكية أثناءه.",
          en: "Static checks before running; dynamic during.",
        },
      },
      {
        term: "جمع قمامة (Garbage collection)",
        definition: {
          ar: "جمع قمامة: تحرير ذاكرة آلي.",
          en: "Automatic memory freeing.",
        },
      },
      {
        term: "ملكية Rust (Ownership)",
        definition: {
          ar: "ملكية Rust: قواعد مترجم لسلامة ذاكرة.",
          en: "Rust compiler rules for memory safety.",
        },
      },
      {
        term: "نظام بيئي (Ecosystem)",
        definition: {
          ar: "نظام بيئي: مكتبات وأدوات ومجتمع لغة.",
          en: "Libraries, tools, and community of a language.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — CS demo: paradigms\nnums = [1, 2, 3, 4]\nprint("functional sum of squares:", sum(n*n for n in nums))\ntotal = 0\nfor n in nums:\n    total += n * n\nprint("procedural sum of squares:", total)',
    quiz: [
      {
        questionAr: "مشروع تحويلات بيانات ضخمة بتواز آمن. نمط يلمع غالبا؟",
        questionEn:
          "Huge data transformations with safe parallelism. Paradigm often shining?",
        optionsAr: [
          "وظيفي بدوال نقية وحالة متغيرة قليلة",
          "إجرائي بمتغيرات عالمية",
          "تصريحي HTML فقط",
          "كائني بوراثة عميقة حتما",
        ],
        optionsEn: [
          "Functional with pure functions and little mutable state",
          "Procedural with global variables",
          "Declarative HTML only",
          "OOP with necessarily deep inheritance",
        ],
        answer: 0,
        explanationAr: "قلة حالة متغيرة تسهل توازا واختبارا.",
        explanationEn: "Little mutable state eases parallelism and testing.",
      },
      {
        questionAr: "خطأ جمع عدد ونص اكتشف قبل تشغيل البرنامج. نظام أنواع؟",
        questionEn:
          "Number-plus-text error caught before program runs. Type system?",
        optionsAr: [
          "ديناميكي Dynamic",
          "ثابت Static",
          "بلا أنواع",
          "ضعيف حتما",
        ],
        optionsEn: ["Dynamic", "Static", "No types", "Necessarily weak"],
        answer: 1,
        explanationAr: "فحص قبل تشغيل سمة الأنواع الثابتة.",
        explanationEn: "Pre-run checking marks static typing.",
      },
      {
        questionAr:
          "اختيار لغة لمشروع فريق صغير ويب سريع إطلاق. معيار حاسم غالبا؟",
        questionEn:
          "Choosing language for small-team fast-launch web project. Often decisive criterion?",
        optionsAr: [
          "أسرع لغة في معيار مصطنع فقط",
          "أحدث لغة صدرت",
          "نظام بيئي وخبرة فريق وسرعة تطوير",
          "لغة بلا مكتبات",
        ],
        optionsEn: [
          "Fastest language in synthetic benchmark only",
          "Newest released language",
          "Ecosystem, team experience, and development speed",
          "Language without libraries",
        ],
        answer: 2,
        explanationAr: "سياق مشروع يغلب أرقاما مجردة.",
        explanationEn: "Project context beats abstract numbers.",
      },
      {
        questionAr: "جمع القمامة Garbage Collection يعني؟",
        questionEn: "Garbage collection means?",
        optionsAr: [
          "حذف ملفات قديمة",
          "ضغط شيفرة مصدرية",
          "إزالة تعليقات",
          "تحرير ذاكرة غير مستخدمة آليا بكلفة أداء محتملة",
        ],
        optionsEn: [
          "Deleting old files",
          "Compressing source code",
          "Removing comments",
          "Automatically freeing unused memory at possible performance cost",
        ],
        answer: 3,
        explanationAr: "إدارة ذاكرة آلية مقابل تحكم يدوي.",
        explanationEn: "Automatic memory management versus manual control.",
      },
    ],
  },
];
