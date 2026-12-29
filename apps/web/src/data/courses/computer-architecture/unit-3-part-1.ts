import type { CourseLesson } from "@/data/course-types";

export const archUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "memory-hierarchy-locality",
    titleAr: "هرمية الذاكرة ومبدأ المحلية (Memory Hierarchy & Locality)",
    titleEn: "Memory Hierarchy and the Locality Principle",
    summaryAr:
      "لماذا لا توجد ذاكرة واحدة سريعة وكبيرة ورخيصة؟ هرمية من السجلات إلى الأرشيف تستغل محلية زمنية ومكانية في سلوك البرامج. ستقيس أثر نمط الوصول بنفسك.",
    summaryEn:
      "Why is there no single fast, large, cheap memory? A hierarchy from registers to archive exploiting temporal and spatial locality in program behavior. You will measure access-pattern effects yourself.",
    duration: "90 دقيقة",
    source: "http://csapp.cs.cmu.edu/",
    prerequisitesAr: ["المعالج وخط الأنابيب والأداء من الوحدة الثانية."],
    prerequisitesEn: ["Processor, pipelining, and performance from unit two."],
    objectivesAr: [
      "رسم هرمية الذاكرة سرعة وحجمًا وكلفة.",
      "شرح المحلية الزمنية والمكانية بأمثلة كود.",
      "تفسير لماذا التسلسلي أسرع من العشوائي.",
      "حساب متوسط زمن وصول هرمي بسيط.",
      "إعادة هيكلة بيانات لصداقة المخبئية.",
    ],
    objectivesEn: [
      "Draw the memory hierarchy by speed, size, and cost.",
      "Explain temporal and spatial locality with code examples.",
      "Explain why sequential beats random access.",
      "Compute simple hierarchical average access time.",
      "Restructure data for cache friendliness.",
    ],
    explanationAr: [
      "تقنية الذاكرة مقايضة: SRAM سريعة غالية كبيرة الخلية، وDRAM أبطأ أرخص أكثف، وSSD والقرص أبطأ وأرخص بمراحل. الهرمية (Memory Hierarchy) تضع القليل السريع قرب المعالج والكثير البطيء بعيدًا: سجلات، مخبئيات L1/L2/L3، ذاكرة رئيسية، تخزين، أرشيف.",
      "تعمل الهرمية لأن البرامج محلية (Locality): زمنية تعيد استخدام ما استخدمته قريبًا (متغير حلقة)، ومكانية تستخدم جيران ما استخدمته (عنصر مصفوفة تالٍ). المخبئية تجلب خطًا كاملًا من الجيران فتصيب التالية غالبًا.",
      "نمط وصول عشوائي على بيانات كبيرة يخطئ المخبئية كل مرة فيدفع زمن DRAM كاملًا، وتسلسلي يصيب دائمًا تقريبًا؛ فارق عشرات الأضعاف لنفس عدد العمليات. ترتيب البيانات نصف أداء البرامج الحديثة.",
    ],
    explanationEn: [
      "Memory technology is a trade-off: SRAM fast, expensive, large cells; DRAM slower, cheaper, denser; SSD and disk slower and cheaper by far. The hierarchy puts a little fast near the processor and much slow far away: registers, L1/L2/L3 caches, main memory, storage, archive.",
      "The hierarchy works because programs have locality: temporal reuse of recently used data (a loop variable), spatial use of neighbors (the next array element). The cache fetches a whole line of neighbors so the next access usually hits.",
      "Random access over large data misses the cache every time paying full DRAM latency; sequential almost always hits—tens of times difference for the same operation count. Data layout is half of modern program performance.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) مصفوفة صغيرة متجاورة في الذاكرة. (2) مجموع يبدأ صفرًا في سجل. (3) مرور تسلسلي يستغل المحلية المكانية. (4) اجمع كل عنصر في المجموع. (5) اطبع النتيجة للتحقق.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) A small array contiguous in memory. (2) Total starts at zero in a register. (3) Sequential pass exploiting spatial locality. (4) Add each element into the total. (5) Print the result to verify.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "data = list(range(10))\ntotal = 0\nfor x in data:\n    total += x\nprint('sequential sum:', total)",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "sequential sum: 45",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "أرقام الهرمية",
          en: "Hierarchy numbers",
        },
        paragraphs: {
          ar: [
            "L1 نحو دورة واحدة وحجم عشرات الكيلوبايت، L2 بضع دورات ومئات الكيلوبايت، L3 عشرات الدورات وميغابايتات، DRAM مئات الدورات وغيغابايتات، SSD عشرات آلاف الدورات. كل مستوى أبطأ وأكبر وأرخص للبايت من سابقه.",
            "متوسط زمن الوصول = زمن إصابة + معدل إخطاء × عقوبة إخطاء. معدل إخطاء صغير بعقوبة ضخمة قد يهيمن على المتوسط، لذا تحسين المحلية أقوى من تسريع الإصابة.",
          ],
          en: [
            "L1 about one cycle and tens of kilobytes, L2 a few cycles and hundreds of kilobytes, L3 tens of cycles and megabytes, DRAM hundreds of cycles and gigabytes, SSD tens of thousands of cycles. Each level slower, larger, cheaper per byte than the previous.",
            "Average access time = hit time + miss rate × miss penalty. A small miss rate with huge penalty can dominate the average, so improving locality beats speeding hits.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def amat(hit, miss_rate, penalty):\n    return hit + miss_rate * penalty\nprint(amat(1, 0.05, 100), amat(1, 0.01, 100))",
          explanation: {
            ar: "خفض الإخطاء من 5% إلى 1% يختصر المتوسط كثيرًا.",
            en: "Cutting misses from 5% to 1% shrinks the average greatly.",
          },
          expectedOutput: "6.0 2.0",
        },
      },
      {
        title: {
          ar: "محلية في الكود الحقيقي",
          en: "Locality in real code",
        },
        paragraphs: {
          ar: [
            "مرور على مصفوفة صفًا صفًا تسلسلي في الذاكرة، وعمودًا عمودًا قفزات تخطئ المخبئية. بنى مصفوفات (SoA) تفصل الحقول الساخنة عن الباردة فتجلب المخبئية المفيد فقط، مقابل مصفوفة بنى (AoS) تجلب كل شيء.",
            "قوائم مرتبطة متناثرة عدوة المخبئية، ومصفوفات متجاورة صديقتها؛ لهذا تتفوق المصفوفات عمليًا حتى حيث تبدو القوائم أنظف نظريًا.",
          ],
          en: [
            "Traversing a matrix row by row is sequential in memory; column by column jumps and misses. Structure-of-arrays separates hot fields from cold so the cache fetches only the useful, versus array-of-structures fetching everything.",
            "Scattered linked lists are cache enemies; contiguous arrays are friends—why arrays win practically even where lists look cleaner theoretically.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "matrix = [[r * 4 + c for c in range(4)] for r in range(4)]\nrow_sum = sum(sum(row) for row in matrix)\ncol_sum = sum(matrix[r][c] for c in range(4) for r in range(4))\nprint(row_sum, col_sum)",
          explanation: {
            ar: "نفس النتيجة بمرورين مختلفي المحلية.",
            en: "Same result by two passes of different locality.",
          },
          expectedOutput: "120 120",
        },
        table: {
          title: {
            ar: "قرار: أي مستوى ذاكرة؟",
            en: "Decision: which memory level?",
          },
          headers: {
            ar: ["البيانات", "المستوى المستهدف", "لماذا"],
            en: ["Data", "Target level", "Why"],
          },
          rows: [
            {
              cellsAr: ["متغير حلقة ساخن", "سجل", "وصول كل دورة"],
              cellsEn: [
                "Hot loop variable",
                "Register",
                "Accessed every cycle",
              ],
            },
            {
              cellsAr: ["كتلة عمل نشطة", "L1/L2", "إعادة استخدام قريبة"],
              cellsEn: ["Active working block", "L1/L2", "Near reuse"],
            },
            {
              cellsAr: [
                "بيانات برنامج كاملة",
                "RAM",
                "حجم غيغابايتات بسرعة مقبولة",
              ],
              cellsEn: [
                "Full program data",
                "RAM",
                "Gigabytes at acceptable speed",
              ],
            },
            {
              cellsAr: ["ملفات وأرشيف", "SSD/قرص", "بقاء وكلفة منخفضة للبايت"],
              cellsEn: [
                "Files and archive",
                "SSD/disk",
                "Persistence and low cost per byte",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إعادة هيكلة لصداقة المخبئية",
          en: "Restructuring for cache friendliness",
        },
        paragraphs: {
          ar: [
            "تقطيع الحلقات (Loop Tiling) يعمل على كتل تناسب المخبئية قبل الانتقال، فيعيد استخدام البيانات وهي ساخنة. ضغط البيانات بأنواع أصغر يجلب عناصر أكثر في خط واحد. محاذاة وتجنب مشاركة كاذبة بين أنوية يأتي في درس تعدد الأنوية.",
            "القاعدة العملية: قِس، رتّب البيانات متجاورة وساخنة معًا، مرّ تسلسليًا، وكرر القياس.",
          ],
          en: [
            "Loop tiling works on cache-sized blocks before moving on, reusing data while hot. Compressing data into smaller types fits more elements per line. Alignment and avoiding false sharing between cores come in the multicore lesson.",
            "Practical rule: measure, lay data out contiguous with hot together, traverse sequentially, remeasure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "hot = [1] * 8\ncold = [0] * 1000\nprint('hot bytes touched:', len(hot) * 8, 'of', (len(hot) + len(cold)) * 8)",
          explanation: {
            ar: "فصل الساخن عن البارد يقلل ما تجلبه المخبئية.",
            en: "Separating hot from cold reduces what the cache fetches.",
          },
          expectedOutput: "hot bytes touched: 64 of 8064",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المخبئية شفافة لكن أثرها ظاهر",
            en: "Note: cache is transparent but its effect is visible",
          },
          body: {
            ar: "لا تبرمجها مباشرة غالبًا، لكن نمط وصولك يقرر إصاباتها وأداءك.",
            en: "You rarely program it directly, but your access pattern decides its hits and your performance.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خوارزمية بلا نمط وصول",
          en: "Pitfall: algorithm without access pattern",
        },
        body: {
          ar: "نفس التعقيد النظري بأداء يختلف عشرات الأضعاف محليًا.",
          en: "Same theoretical complexity, tens of times performance difference by locality.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قوائم مرتبطة لكل شيء",
          en: "Pitfall: linked lists for everything",
        },
        body: {
          ar: "تناثر العقد يخطئ المخبئية في كل خطوة.",
          en: "Scattered nodes miss the cache at every step.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس بيانات صغيرة فقط",
          en: "Pitfall: measuring only tiny data",
        },
        body: {
          ar: "ما يناسب L1 يخفي سلوك الأحجام الحقيقية.",
          en: "What fits L1 hides real-size behavior.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: متوسط وصول",
          en: "Exercise 1: average access",
        },
        prompt: {
          ar: "احسب AMAT لمستويين: L1 إصابة دورة وإخطاء 4% بعقوبة L2 عشر دورات وإخطائها 1% بعقوبة RAM مئة.",
          en: "Compute two-level AMAT: L1 hit 1 cycle, 4% miss, L2 penalty 10 cycles, its 1% miss, RAM penalty 100.",
        },
        requirements: {
          ar: ["صيغة متداخلة واضحة.", "قارن بلا L2."],
          en: ["Clear nested formula.", "Compare without L2."],
        },
        solution: {
          language: "python",
          code: "amat = 1 + 0.04 * (10 + 0.01 * 100)\nprint(round(amat, 3))\nprint(round(1 + 0.04 * 100, 3))",
          explanation: {
            ar: "المستوى الوسيط يمتص معظم عقوبة الذاكرة.",
            en: "The middle level absorbs most memory penalty.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مرور صديق",
          en: "Exercise 2: friendly traversal",
        },
        prompt: {
          ar: "أعد كتابة جمع أعمدة مصفوفة بمرور صفي واحد يجمع كل الأعمدة معًا.",
          en: "Rewrite matrix column sums as one row-wise pass accumulating all columns.",
        },
        requirements: {
          ar: ["مرور واحد تسلسلي.", "نفس نتائج الأعمدة."],
          en: ["One sequential pass.", "Same column results."],
        },
        solution: {
          language: "python",
          code: "m = [[1, 2, 3], [4, 5, 6]]\ncols = [0, 0, 0]\nfor row in m:\n    for c, v in enumerate(row):\n        cols[c] += v\nprint(cols)",
          explanation: {
            ar: "محلية مكانية كاملة بنفس النتيجة.",
            en: "Full spatial locality, same result.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الهرمية: قليل سريع قربًا وكثير بطيء بعدًا.",
      "المحلية الزمنية والمكانية تبرر الهرمية.",
      "AMAT إصابة زائد إخطاء في عقوبة.",
      "ترتيب البيانات نصف الأداء الحديث.",
    ],
    takeawaysEn: [
      "Hierarchy: little fast near, much slow far.",
      "Temporal and spatial locality justify the hierarchy.",
      "AMAT is hit plus miss rate times penalty.",
      "Data layout is half of modern performance.",
    ],
    glossary: [
      {
        term: "Memory Hierarchy",
        termAr: "هرمية الذاكرة",
        definition: {
          ar: "مستويات سرعة وحجم وكلفة متدرجة.",
          en: "Graduated speed, size, and cost levels.",
        },
      },
      {
        term: "Locality",
        termAr: "محلية",
        definition: {
          ar: "ميل البرامج لإعادة استخدام القريب زمنًا ومكانًا.",
          en: "Programs' tendency to reuse near data in time and space.",
        },
      },
      {
        term: "Cache Hit",
        termAr: "إصابة مخبئية",
        definition: {
          ar: "وجود البيانات في المستوى السريع.",
          en: "Data present in the fast level.",
        },
      },
      {
        term: "Miss Penalty",
        termAr: "عقوبة إخطاء",
        definition: {
          ar: "زمن جلب البيانات من مستوى أبطأ.",
          en: "Time to fetch from a slower level.",
        },
      },
      {
        term: "Working Set",
        termAr: "مجموعة العمل",
        definition: {
          ar: "بيانات نشطة في فترة زمنية قصيرة.",
          en: "Data active in a short time window.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "data = list(range(10))\ntotal = 0\nfor x in data:\n    total += x\nprint('sequential sum:', total)",
    quiz: [
      {
        questionAr: "المحلية المكانية تعني؟",
        questionEn: "Spatial locality means?",
        optionsAr: [
          "إعادة نفس القيمة فقط",
          "تجنب الذاكرة",
          "استخدام جيران ما استُخدم قريبًا",
          "استخدام القرص",
        ],
        optionsEn: [
          "Reusing only the same value",
          "Avoiding memory",
          "Using neighbors of recently used data",
          "Using disk",
        ],
        answer: 2,
        explanationAr: "خط المخبئية يجلب الجيران معًا.",
        explanationEn: "A cache line fetches neighbors together.",
      },
      {
        questionAr: "لماذا التسلسلي أسرع من العشوائي؟",
        questionEn: "Why is sequential faster than random?",
        optionsAr: [
          "تعليمات أقل دائمًا",
          "تردد أعلى",
          "ذاكرة أكبر",
          "إصابات مخبئية شبه دائمة مقابل إخطاءات متكررة",
        ],
        optionsEn: [
          "Always fewer instructions",
          "Higher frequency",
          "More memory",
          "Near-constant cache hits versus repeated misses",
        ],
        answer: 3,
        explanationAr: "نفس العمليات، زمن وصول مختلف جذريًا.",
        explanationEn: "Same operations, radically different access time.",
      },
      {
        questionAr: "AMAT يهيمن عليه غالبًا؟",
        questionEn: "AMAT is often dominated by?",
        optionsAr: [
          "معدل الإخطاء في عقوبته الكبيرة",
          "زمن الإصابة وحده",
          "حجم الشاشة",
          "عدد الأنوية",
        ],
        optionsEn: [
          "Miss rate times its large penalty",
          "Hit time alone",
          "Screen size",
          "Core count",
        ],
        answer: 0,
        explanationAr: "إخطاء نادر بعقوبة ضخمة يزن كثيرًا.",
        explanationEn: "Rare misses with huge penalty weigh heavily.",
      },
      {
        questionAr: "قائمة مرتبطة متناثرة مشكلتها؟",
        questionEn: "Scattered linked list problem?",
        optionsAr: [
          "لا تخزن بيانات",
          "كل عقدة إخطاء مخبئية غالبًا",
          "أبطأ كتابة كود",
          "تستهلك شاشة",
        ],
        optionsEn: [
          "Stores no data",
          "Each node is usually a cache miss",
          "Slower to code",
          "Uses screen",
        ],
        answer: 1,
        explanationAr: "لا تجاور فلا محلية مكانية.",
        explanationEn: "No contiguity, no spatial locality.",
      },
    ],
  },
  {
    slug: "cache-mapping-policies",
    titleAr:
      "تنظيم المخبئية: التخطيط والسياسات وAMAT (Cache Mapping & Policies)",
    titleEn: "Cache Organization: Mapping, Policies, and AMAT",
    summaryAr:
      "داخل المخبئية: خطوط ومجموعات ووسوم، تخطيط مباشر وترابطي، سياسات استبدال وكتابة، وأنواع إخطاء ثلاثة. ستحاكي مخبئية وتحسب إصاباتها بدقة.",
    summaryEn:
      "Inside the cache: lines, sets, and tags; direct and associative mapping; replacement and write policies; and the three miss types. You will simulate a cache and compute its hits exactly.",
    duration: "100 دقيقة",
    source: "http://csapp.cs.cmu.edu/",
    prerequisitesAr: ["هرمية الذاكرة والمحلية من الدرس السابق."],
    prerequisitesEn: [
      "Memory hierarchy and locality from the previous lesson.",
    ],
    objectivesAr: [
      "تفكيك عنوان إلى وسم ومجموعة وإزاحة خط.",
      "مقارنة تخطيط مباشر وترابطي كامل ومجموعي.",
      "شرح سياسات الاستبدال LRU وتقريباتها.",
      "التمييز بين كتابة عبر ورجوع وكتابة عند إخطاء.",
      "تصنيف إخطاءات إجبارية وسعة وصراع.",
    ],
    objectivesEn: [
      "Split an address into tag, set, and line offset.",
      "Compare direct, fully associative, and set-associative mapping.",
      "Explain LRU replacement and its approximations.",
      "Distinguish write-through, write-back, write-allocate.",
      "Classify compulsory, capacity, and conflict misses.",
    ],
    explanationAr: [
      "المخبئية خطوط (Lines) غالبًا 64 بايتًا، كل خط وسم (Tag) يعرّف أي كتلة ذاكرة يسكنه وبت صلاحية. العنوان ينقسم: إزاحة داخل الخط، ورقم مجموعة (Set) يحدد أين يبحث، ووسم يقارن للتأكد. إصابة تعني وجدنا الوسم في المجموعة الصحيحة.",
      "تخطيط مباشر: كل كتلة مكان واحد فقط، بسيط سريع لكن كتلتين بنفس المجموعة تتصارعان. ترابطي كامل: أي مكان، مرن لكن بحث مكلف. ترابطي مجموعي (Set-Associative) وسط: مجموعة واحدة وبها طرق عدة (Ways)، وهو اختيار الشرائح الحديثة غالبًا 4-16 طريقًا.",
      "عند امتلاء المجموعة يُستبدل خط بسياسة LRU الأقل استخدامًا حديثًا أو تقريباتها. الكتابة: عبر (Write-Through) تحدّث الذاكرة فورًا، ورجوع (Write-Back) يؤجل حتى الاستبدال ببت قذارة. إخطاءات: إجبارية أول لمس، وسعة بيانات أكبر من المخبئية، وصراع تخطيط يعالجه الترابط.",
    ],
    explanationEn: [
      "A cache is lines, usually 64 bytes, each with a tag identifying which memory block it holds and a valid bit. An address splits into line offset, set index deciding where to look, and tag compared for confirmation. A hit means the tag was found in the right set.",
      "Direct-mapped: each block has exactly one place—simple and fast, but two blocks sharing a set conflict. Fully associative: any place—flexible but costly to search. Set-associative is the middle: one set with several ways, modern chips' choice, usually 4-16 ways.",
      "When a set fills, a line is evicted by LRU, least recently used, or approximations. Writes: write-through updates memory immediately; write-back defers until eviction with a dirty bit. Misses: compulsory first touch, capacity when data exceeds cache, conflict from mapping cured by associativity.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) مخبئية بسيطة قاموس خطوط محملة. (2) رقم الخط هو العنوان مقسومًا على حجم الخط 64. (3) إصابة إن كان الخط محملًا من قبل. (4) حمّل الخط عند كل وصول. (5) جرّب عناوين متجاورة ومتباعدة. (6) اطبع إصابة أو إخطاء لكل وصول.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) A simple cache as a dictionary of loaded lines. (2) Line number is address divided by line size 64. (3) Hit if the line was loaded before. (4) Load the line on every access. (5) Try neighboring and distant addresses. (6) Print hit or miss per access.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "cache = {}\ndef access(addr):\n    line = addr // 64\n    hit = line in cache\n    cache[line] = True\n    return 'hit' if hit else 'miss'\nfor a in [0, 8, 64, 0, 128, 8]:\n    print(a, access(a))",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "0 miss\n8 hit\n64 miss\n0 hit\n128 miss\n8 hit",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "تفكيك العنوان",
          en: "Splitting the address",
        },
        paragraphs: {
          ar: [
            "خط 64 بايتًا يعني إزاحة 6 بتات، و64 مجموعة تعني فهرس 6 بتات، والباقي وسم. تغيير حجم المخبئية أو الخط أو الطرق يعيد توزيع البتات. فهم التفكيك يفسر لماذا مصفوفات بأحجام قوى الاثنين تتصارع في مجموعات واحدة.",
            "حشو (Padding) مصفوفة بعنصر واحد قد يزيل صراعًا كارثيًا، حيلة أداء كلاسيكية في ضرب المصفوفات.",
          ],
          en: [
            "A 64-byte line means 6 offset bits; 64 sets mean 6 index bits; the rest is tag. Changing cache size, line, or ways redistributes bits. Understanding the split explains why power-of-two-sized arrays conflict in the same sets.",
            "Padding an array by one element can remove catastrophic conflict—a classic matrix-multiplication performance trick.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "addr = 0x1234\nprint('offset', addr & 0x3F, 'set', (addr >> 6) & 0x3F, 'tag', hex(addr >> 12))",
          explanation: {
            ar: "تفكيك عنوان إلى إزاحة ومجموعة ووسم بالأقنعة.",
            en: "Splitting an address into offset, set, and tag with masks.",
          },
          expectedOutput: "offset 52 set 8 tag 0x1",
        },
      },
      {
        title: {
          ar: "الترابط والاستبدال",
          en: "Associativity and replacement",
        },
        paragraphs: {
          ar: [
            "طرق أكثر تقلل إخطاءات الصراع لكنها تطيل زمن الإصابة وطاقة البحث. LRU دقيقة مكلفة تتبعًا، فتستخدم الشرائح تقريبات شبه LRU أو عشوائيًا بسيطًا. سياسة جيدة تحفظ مجموعة العمل الساخنة وتطرد البارد.",
            "مسح متسلسل لبيانات أكبر من المخبئية يطرد كل شيء قبل إعادة الاستخدام، فينهار الأداء؛ التقطيع لكتل مناسبة هو العلاج.",
          ],
          en: [
            "More ways reduce conflict misses but lengthen hit time and search energy. Exact LRU is costly to track, so chips use pseudo-LRU approximations or simple random. A good policy keeps the hot working set and evicts the cold.",
            "Sequentially scanning data larger than the cache evicts everything before reuse, collapsing performance; tiling into fitting blocks is the cure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from collections import OrderedDict\ncache = OrderedDict()\ndef access(line, ways=2):\n    if line in cache:\n        cache.move_to_end(line); return 'hit'\n    cache[line] = True\n    if len(cache) > ways: cache.popitem(last=False)\n    return 'miss'\nprint([access(x) for x in [1, 2, 1, 3, 1, 2]])",
          explanation: {
            ar: "مخبئية طريقين بسياسة LRU دقيقة بمحاكاة.",
            en: "A 2-way cache with exact LRU in simulation.",
          },
          expectedOutput: "['miss', 'miss', 'hit', 'miss', 'hit', 'miss']",
        },
        table: {
          title: {
            ar: "قرار: أي تنظيم مخبئية؟",
            en: "Decision: which cache organization?",
          },
          headers: {
            ar: ["الحالة", "التنظيم", "لماذا"],
            en: ["Case", "Organization", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "سرعة إصابة قصوى",
                "مباشر أو طرق قليلة",
                "بحث أبسط وأسرع",
              ],
              cellsEn: [
                "Maximum hit speed",
                "Direct or few ways",
                "Simpler, faster search",
              ],
            },
            {
              cellsAr: [
                "صراعات متكررة",
                "طرق أكثر",
                "أماكن بديلة للكتل المتصارعة",
              ],
              cellsEn: [
                "Frequent conflicts",
                "More ways",
                "Alternative places for conflicting blocks",
              ],
            },
            {
              cellsAr: [
                "كتابة كثيفة",
                "رجوع مع بت قذارة",
                "تأجيل كتابة الذاكرة وتجميعها",
              ],
              cellsEn: [
                "Write-heavy",
                "Write-back with dirty bit",
                "Defer and coalesce memory writes",
              ],
            },
            {
              cellsAr: ["اتساق بسيط مطلوب", "كتابة عبر", "ذاكرة محدثة دائمًا"],
              cellsEn: [
                "Simple consistency needed",
                "Write-through",
                "Memory always up to date",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سياسات الكتابة وأنواع الإخطاء",
          en: "Write policies and miss types",
        },
        paragraphs: {
          ar: [
            "كتابة عبر بسيطة ومتسقة لكنها تثقل الناقل؛ كتابة رجوع سريعة لكن خطًا قذرًا يجب كتابته للذاكرة عند طرده. كتابة عند إخطاء تحمل الخط أولًا لأن الكتابة القريبة ستلمس جيرانه غالبًا.",
            "تصنيف الإخطاء يوجه العلاج: إجباري بجلب مسبق، وسعة بمخبئية أكبر أو تقطيع، وصراع بترابط أعلى أو حشو. قياس بلا تصنيف تخمين.",
          ],
          en: [
            "Write-through is simple and consistent but loads the bus; write-back is fast but a dirty line must be written to memory on eviction. Write-allocate loads the line first because nearby writes will likely touch its neighbors.",
            "Miss classification directs the cure: compulsory by prefetching, capacity by larger cache or tiling, conflict by higher associativity or padding. Measurement without classification is guessing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "misses = {'compulsory': 40, 'capacity': 35, 'conflict': 25}\nfor kind, n in misses.items():\n    print(kind, n)\nprint('total', sum(misses.values()))",
          explanation: {
            ar: "توزيع إخطاءات يوجه اختيار العلاج المناسب.",
            en: "Miss distribution directing the right cure choice.",
          },
          expectedOutput: "compulsory 40\ncapacity 35\nconflict 25\ntotal 100",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خط أكبر ليس دائمًا أفضل",
            en: "Note: a bigger line is not always better",
          },
          body: {
            ar: "يجلب جيرانًا مفيدين مكانيًا لكنه يهدر نطاقًا ويطرد مفيدًا عند وصول عشوائي.",
            en: "It fetches spatially useful neighbors but wastes bandwidth and evicts useful data under random access.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مصفوفات قوى اثنين بلا حشو",
          en: "Pitfall: power-of-two arrays without padding",
        },
        body: {
          ar: "أعمدة كاملة تتصارع في مجموعة واحدة.",
          en: "Whole columns conflict in one set.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مسح أكبر من المخبئية مرارًا",
          en: "Pitfall: repeatedly scanning larger than cache",
        },
        body: {
          ar: "كل مرور يطرد ما سيحتاجه التالي.",
          en: "Each pass evicts what the next needs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط أنواع الإخطاء",
          en: "Pitfall: confusing miss types",
        },
        body: {
          ar: "علاج الصراع لا ينفع للسعة والعكس.",
          en: "Conflict cures do not help capacity and vice versa.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: محاكاة تخطيط مباشر",
          en: "Exercise 1: direct-mapped simulation",
        },
        prompt: {
          ar: "حاكِ مخبئية مباشرة 4 مجموعات وخط 16 بايتًا على تسلسل عناوين واحسب الإصابات.",
          en: "Simulate a direct-mapped cache, 4 sets, 16-byte lines, on an address sequence and count hits.",
        },
        requirements: {
          ar: ["وسم ومجموعة من العنوان.", "عدّ إصابات وإخطاءات."],
          en: ["Tag and set from address.", "Count hits and misses."],
        },
        solution: {
          language: "python",
          code: "cache = [None] * 4\nhits = 0\nfor addr in [0, 16, 0, 64, 16, 0]:\n    s, tag = (addr // 16) % 4, addr // 64\n    if cache[s] == tag: hits += 1\n    else: cache[s] = tag\nprint('hits', hits, 'of 6')",
          explanation: {
            ar: "صراع 0 و64 على مجموعة واحدة ظاهر في النتيجة.",
            en: "Conflict of 0 and 64 on one set visible in the result.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أثر الترابط",
          en: "Exercise 2: associativity effect",
        },
        prompt: {
          ar: "قارن إصابات التسلسل نفسه بمخبئية طريقين LRU.",
          en: "Compare hits of the same sequence with a 2-way LRU cache.",
        },
        requirements: {
          ar: ["نفس التسلسل والحجم الكلي.", "اشرح الفرق بنوع الإخطاء."],
          en: [
            "Same sequence and total size.",
            "Explain difference by miss type.",
          ],
        },
        solution: {
          language: "python",
          code: "from collections import OrderedDict\nsets = [OrderedDict() for _ in range(2)]\nhits = 0\nfor addr in [0, 16, 0, 64, 16, 0]:\n    line = addr // 16\n    s = sets[line % 2]\n    if line in s:\n        hits += 1; s.move_to_end(line)\n    else:\n        s[line] = True\n        if len(s) > 2: s.popitem(last=False)\nprint('hits', hits, 'of 6')",
          explanation: {
            ar: "الترابط يمتص إخطاءات الصراع.",
            en: "Associativity absorbs conflict misses.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العنوان وسم ومجموعة وإزاحة خط.",
      "الترابط المجموعي توازن سرعة وصراع.",
      "LRU تحفظ الساخن وتطرد البارد.",
      "الإخطاءات إجبارية وسعة وصراع ولكل علاج.",
    ],
    takeawaysEn: [
      "An address is tag, set, and line offset.",
      "Set associativity balances speed and conflict.",
      "LRU keeps the hot and evicts the cold.",
      "Misses are compulsory, capacity, conflict—each with a cure.",
    ],
    glossary: [
      {
        term: "Cache Line",
        termAr: "خط مخبئية",
        definition: {
          ar: "كتلة نقل وتخزين غالبًا 64 بايتًا.",
          en: "Transfer and storage block, usually 64 bytes.",
        },
      },
      {
        term: "Tag",
        termAr: "وسم",
        definition: {
          ar: "معرّف كتلة الذاكرة الساكنة في الخط.",
          en: "Identifier of the memory block residing in a line.",
        },
      },
      {
        term: "Set-Associative",
        termAr: "ترابطي مجموعي",
        definition: {
          ar: "مجموعة واحدة بطرق عدة لكل كتلة.",
          en: "One set with several ways per block.",
        },
      },
      {
        term: "LRU",
        termAr: "الأقل استخدامًا حديثًا",
        definition: {
          ar: "سياسة استبدال تطرد الأبرد.",
          en: "Replacement policy evicting the coldest.",
        },
      },
      {
        term: "Write-Back",
        termAr: "كتابة رجوع",
        definition: {
          ar: "تأجيل كتابة الذاكرة حتى طرد الخط القذر.",
          en: "Deferring memory write until dirty-line eviction.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "cache = {}\ndef access(addr):\n    line = addr // 64\n    hit = line in cache\n    cache[line] = True\n    return 'hit' if hit else 'miss'\nfor a in [0, 8, 64, 0, 128, 8]:\n    print(a, access(a))",
    quiz: [
      {
        questionAr: "خط 64 بايتًا إزاحته كم بت؟",
        questionEn: "A 64-byte line has how many offset bits?",
        optionsAr: ["4", "8", "64", "6"],
        optionsEn: ["4", "8", "64", "6"],
        answer: 3,
        explanationAr: "2^6=64.",
        explanationEn: "2^6=64.",
      },
      {
        questionAr: "إخطاء صراع يعالج بـ؟",
        questionEn: "Conflict misses are cured by?",
        optionsAr: [
          "ترابط أعلى أو حشو بيانات",
          "تردد أعلى",
          "شاشة أكبر",
          "ذاكرة أبطأ",
        ],
        optionsEn: [
          "Higher associativity or data padding",
          "Higher frequency",
          "Bigger screen",
          "Slower memory",
        ],
        answer: 0,
        explanationAr: "أماكن بديلة للكتل المتصارعة.",
        explanationEn: "Alternative places for conflicting blocks.",
      },
      {
        questionAr: "كتابة رجوع تحتاج؟",
        questionEn: "Write-back needs?",
        optionsAr: [
          "قرصًا أسرع",
          "بت قذارة لمعرفة ما يجب كتابته عند الطرد",
          "ساعة ثانية",
          "سجلات أكثر",
        ],
        optionsEn: [
          "Faster disk",
          "A dirty bit knowing what to write on eviction",
          "Second clock",
          "More registers",
        ],
        answer: 1,
        explanationAr: "الخط المعدل وحده يكتب للذاكرة.",
        explanationEn: "Only modified lines write to memory.",
      },
      {
        questionAr: "أول لمس لبيانات إخطاؤه؟",
        questionEn: "First touch of data is which miss?",
        optionsAr: ["سعة", "صراع", "إجباري", "كتابة"],
        optionsEn: ["Capacity", "Conflict", "Compulsory", "Write"],
        answer: 2,
        explanationAr: "لا يمكن إصابة ما لم يُجلب قط.",
        explanationEn: "What was never fetched cannot hit.",
      },
    ],
  },
  {
    slug: "virtual-memory-tlb",
    titleAr: "الذاكرة الافتراضية وجداول الصفحات وTLB (Virtual Memory & TLB)",
    titleEn: "Virtual Memory, Page Tables, and the TLB",
    summaryAr:
      "كل برنامج يظن الذاكرة له وحده: صفحات وترجمة عناوين وحماية وعزل ومشاركة. ستفهم جداول صفحات متعددة المستويات وTLB وخطأ الصفحة والتبديل.",
    summaryEn:
      "Every program thinks memory is its alone: pages, address translation, protection, isolation, and sharing. You will understand multi-level page tables, the TLB, page faults, and swapping.",
    duration: "100 دقيقة",
    source: "http://csapp.cs.cmu.edu/",
    prerequisitesAr: ["المخبئية والهرمية من الدرسين السابقين."],
    prerequisitesEn: ["Cache and hierarchy from previous lessons."],
    objectivesAr: [
      "شرح لماذا عناوين افتراضية لا فيزيائية مباشرة.",
      "ترجمة عنوان افتراضي عبر جدول صفحات.",
      "شرح دور TLB وكلفة إخطائه.",
      "تتبع خطأ صفحة وتحميل من القرص.",
      "وصف حماية صفحات ومشاركة ونسخ عند كتابة.",
    ],
    objectivesEn: [
      "Explain why virtual rather than direct physical addresses.",
      "Translate a virtual address through a page table.",
      "Explain the TLB role and miss cost.",
      "Trace a page fault and disk load.",
      "Describe page protection, sharing, and copy-on-write.",
    ],
    explanationAr: [
      "الذاكرة الافتراضية (Virtual Memory) تعطي كل عملية فضاء عناوين خاصًا مقسمًا صفحات (Pages) غالبًا 4 KiB، تترجمها وحدة إدارة ذاكرة (MMU) عبر جداول صفحات إلى إطارات فيزيائية. العزل يحمي العمليات بعضها من بعض ومن النواة، والحماية لكل صفحة قراءة وكتابة وتنفيذ.",
      "جدول صفحات مسطح لفضاء 64 بتًا مستحيل الحجم، فجداول متعددة المستويات هرمية تخصص فقط للمناطق المستخدمة. الترجمة كل وصول مكلفة، فمخبئية ترجمات TLB تحفظ الحديثة منها؛ إصابة TLB تجعل الترجمة شبه مجانية، وإخطاؤها جولة جداول أو معالج برمجي.",
      "صفحة غير حاضرة تثير خطأ صفحة (Page Fault): نظام التشغيل يحملها من القرص أو يخصصها، وقد يطرد أخرى للتبديل (Swap). مشاركة صفحات شيفرة بين عمليات ونسخ عند كتابة (Copy-on-Write) يوفر ذاكرة ويسرع إنشاء العمليات.",
    ],
    explanationEn: [
      "Virtual memory gives each process a private address space divided into pages, usually 4 KiB, translated by the memory management unit (MMU) through page tables to physical frames. Isolation protects processes from each other and the kernel; protection is per page: read, write, execute.",
      "A flat page table for a 64-bit space is impossibly large, so multi-level hierarchical tables allocate only for used regions. Translating every access is costly, so a translation cache, the TLB, keeps recent ones; a TLB hit makes translation nearly free, a miss walks tables or traps to software.",
      "A non-present page raises a page fault: the OS loads it from disk or allocates it, possibly evicting another to swap. Sharing code pages among processes and copy-on-write save memory and speed process creation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) جدول صفحات مصغر يربط صفحة افتراضية بإطار فيزيائي. (2) عنوان افتراضي للترجمة. (3) الصفحات 4KiB فالإزاحة 12 بتًا والباقي رقم صفحة. (4) العنوان الفيزيائي إطار زائد إزاحة نفسها. (5) اطبع الترجمة كاملة للتحقق.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) A miniature page table mapping virtual page to physical frame. (2) A virtual address to translate. (3) Pages are 4KiB so offset is 12 bits, rest is page number. (4) Physical address is frame plus the same offset. (5) Print the full translation to verify.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "page_table = {0: 5, 1: 9, 2: 3}\nva = 0x1ABC\npage, offset = va >> 12, va & 0xFFF\npa = (page_table[page] << 12) | offset\nprint(hex(va), '-> page', page, 'offset', hex(offset), '->', hex(pa))",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "0x1abc -> page 1 offset 0xabc -> 0x9abc",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "جداول متعددة المستويات",
          en: "Multi-level page tables",
        },
        paragraphs: {
          ar: [
            "أربعة مستويات في x86-64 كل منها فهرس 9 بتات وإزاحة 12: فضاء هائل بجداول تخصص عند الحاجة فقط، فعملية صغيرة تدفع جداول قليلة. جولة الجداول عند إخطاء TLB أربع قراءات ذاكرة قد تصيب مخبئيات.",
            "صفحات ضخمة (Huge Pages) 2MiB أو 1GiB تقلل إخطاءات TLB لبيانات ضخمة متجاورة كقواعد بيانات وآلات افتراضية، بكلفة إدارة ومرونة.",
          ],
          en: [
            "Four levels in x86-64, each a 9-bit index plus 12-bit offset: a vast space with tables allocated only as needed, so a small process pays for few tables. A TLB-miss walk is four memory reads that may hit caches.",
            "Huge pages of 2MiB or 1GiB reduce TLB misses for large contiguous data like databases and virtual machines, at management and flexibility cost.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "va_bits = 9 * 4 + 12\nprint('virtual address bits:', va_bits, 'space TiB:', 2 ** (va_bits - 40))",
          explanation: {
            ar: "حساب فضاء عناوين أربعة مستويات وإزاحة.",
            en: "Computing four-level plus offset address space.",
          },
          expectedOutput: "virtual address bits: 48 space TiB: 256",
        },
      },
      {
        title: {
          ar: "TLB وكلفة الترجمة",
          en: "TLB and translation cost",
        },
        paragraphs: {
          ar: [
            "TLB مخبئية ترجمات صغيرة سريعة بترابط عالٍ، إصابتها في مسار كل وصول ذاكرة تقريبًا. تبديل عملية يفرغ TLB غالبًا أو يوسم بمعرّف فضاء عناوين ASID فيحتفظ بترجمات عمليات عدة.",
            "وصول عشوائي على بيانات ضخمة يخطئ TLB والمخبئية معًا فيتضاعف البطء؛ صفحات ضخمة وتجاور بيانات علاجان متكاملان.",
          ],
          en: [
            "The TLB is a small fast highly-associative translation cache, hit on nearly every memory access path. Process switch usually flushes it or tags entries with an address-space ID (ASID) keeping several processes' translations.",
            "Random access over huge data misses TLB and cache together, compounding slowness; huge pages and data contiguity are complementary cures.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def amat(tlb_hit_rate, walk_cycles):\n    return 1 + (1 - tlb_hit_rate) * walk_cycles\nprint(amat(0.99, 20), amat(0.90, 20))",
          explanation: {
            ar: "إصابة TLB عالية تجعل الترجمة شبه مجانية.",
            en: "High TLB hit rate makes translation nearly free.",
          },
          expectedOutput: "1.2000000000000002 2.9999999999999996",
        },
        table: {
          title: {
            ar: "قرار: أي حجم صفحة؟",
            en: "Decision: which page size?",
          },
          headers: {
            ar: ["الحالة", "الحجم", "لماذا"],
            en: ["Case", "Size", "Why"],
          },
          rows: [
            {
              cellsAr: ["عمليات عامة صغيرة", "4 KiB", "مرونة وتخصيص دقيق"],
              cellsEn: [
                "Small general processes",
                "4 KiB",
                "Flexibility and fine allocation",
              ],
            },
            {
              cellsAr: [
                "قاعدة بيانات ضخمة",
                "صفحات ضخمة 2MiB",
                "إخطاءات TLB أقل بكثير",
              ],
              cellsEn: [
                "Huge database",
                "2MiB huge pages",
                "Far fewer TLB misses",
              ],
            },
            {
              cellsAr: [
                "مشاركة شيفرة مكتبة",
                "4 KiB قراءة وتنفيذ",
                "نسخة فيزيائية واحدة محمية",
              ],
              cellsEn: [
                "Shared library code",
                "4 KiB read-execute",
                "One protected physical copy",
              ],
            },
            {
              cellsAr: [
                "ذاكرة حساسة مؤقتة",
                "صفحات مقفلة بلا تبديل",
                "لا تسرب إلى قرص التبديل",
              ],
              cellsEn: [
                "Sensitive temporary memory",
                "Locked pages, no swap",
                "No leak to swap disk",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خطأ الصفحة والمشاركة والحماية",
          en: "Page faults, sharing, and protection",
        },
        paragraphs: {
          ar: [
            "خطأ صفحة شرعي: صفحة على القرص أو تخصيص كسول عند أول لمس أو نسخ عند كتابة. خطأ غير شرعي: عنوان غير مخصص أو كتابة لصفحة قراءة فقط أو تنفيذ بيانات، فيقتل نظام التشغيل العملية بإشارة خطأ تجزئة.",
            "مشاركة شيفرة مكتبة بين مئة عملية نسخة فيزيائية واحدة بترجمات كثيرة. حماية W^X تمنع صفحة قابلة للكتابة والتنفيذ معًا فتغلق باب حقن شيفرة.",
          ],
          en: [
            "A legitimate page fault: page on disk, lazy allocation on first touch, or copy-on-write. An illegitimate one: unallocated address, writing a read-only page, or executing data—the OS kills the process with a segmentation fault signal.",
            "Sharing library code among a hundred processes is one physical copy with many translations. W^X protection forbids a page both writable and executable, closing code injection.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "pages = {'code': 'r-x', 'data': 'rw-', 'stack': 'rw-'}\nfor name, perm in pages.items():\n    print(name, perm, 'writable+executable:', 'w' in perm and 'x' in perm)",
          explanation: {
            ar: "صلاحيات صفحات بلا كتابة وتنفيذ معًا.",
            en: "Page permissions with no write-plus-execute together.",
          },
          expectedOutput:
            "code r-x writable+executable: False\ndata rw- writable+executable: False\nstack rw- writable+executable: False",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: افتراضية لا تعني وهمية",
            en: "Note: virtual does not mean imaginary",
          },
          body: {
            ar: "العناوين افتراضية لكن البيانات حقيقية في إطارات فيزيائية تترجم إليها.",
            en: "Addresses are virtual but data is real in physical frames they translate to.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط صفحة وإطار",
          en: "Pitfall: confusing page and frame",
        },
        body: {
          ar: "الصفحة افتراضية والإطار فيزيائي والترجمة بينهما.",
          en: "Page is virtual, frame physical, translation between them.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل كلفة TLB",
          en: "Pitfall: ignoring TLB cost",
        },
        body: {
          ar: "بيانات ضخمة عشوائية تخطئ TLB والمخبئية معًا.",
          en: "Huge random data misses TLB and cache together.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صفحة كتابة وتنفيذ معًا",
          en: "Pitfall: writable plus executable page",
        },
        body: {
          ar: "باب حقن شيفرة تغلقه حماية W^X.",
          en: "A code-injection door W^X closes.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: ترجمة عناوين",
          en: "Exercise 1: address translation",
        },
        prompt: {
          ar: "ترجم ثلاثة عناوين افتراضية بجدول صفحات معطى واكشف خطأ صفحة.",
          en: "Translate three virtual addresses with a given page table and detect a page fault.",
        },
        requirements: {
          ar: ["صفحة غير حاضرة في التسلسل.", "إزاحة محفوظة دائمًا."],
          en: [
            "A non-present page in the sequence.",
            "Offset always preserved.",
          ],
        },
        solution: {
          language: "python",
          code: "table = {0: 7, 2: 4}\nfor va in [0x0123, 0x2456, 0x1789]:\n    page, off = va >> 12, va & 0xFFF\n    print(hex(va), hex((table[page] << 12) | off) if page in table else 'page fault')",
          explanation: {
            ar: "ترجمتان ناجحتان وخطأ صفحة واحد.",
            en: "Two successful translations and one page fault.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: نسخ عند كتابة",
          en: "Exercise 2: copy-on-write",
        },
        prompt: {
          ar: "حاكِ صفحتين مشتركتين تنفصلان عند أول كتابة.",
          en: "Simulate two shared pages separating on first write.",
        },
        requirements: {
          ar: ["مشاركة قبل الكتابة.", "نسخ مستقل بعدها."],
          en: ["Shared before write.", "Independent copies after."],
        },
        solution: {
          language: "python",
          code: "shared = [1, 2, 3]\na = b = shared\nb = list(shared)\nb[0] = 99\nprint(a, b)",
          explanation: {
            ar: "الكتابة تنسخ فلا تتأثر العملية الأخرى.",
            en: "Writing copies so the other process is unaffected.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فضاء افتراضي خاص لكل عملية بعزل وحماية.",
      "جداول متعددة المستويات تخصص عند الحاجة.",
      "TLB يجعل الترجمة شبه مجانية عند الإصابة.",
      "خطأ الصفحة آلية تحميل وحماية معًا.",
    ],
    takeawaysEn: [
      "A private virtual space per process with isolation and protection.",
      "Multi-level tables allocate only as needed.",
      "The TLB makes translation nearly free on hit.",
      "Page faults are both loading and protection mechanisms.",
    ],
    glossary: [
      {
        term: "Virtual Memory",
        termAr: "ذاكرة افتراضية",
        definition: {
          ar: "فضاء عناوين خاص يترجم لفيزيائي.",
          en: "Private address space translated to physical.",
        },
      },
      {
        term: "Page Table",
        termAr: "جدول صفحات",
        definition: {
          ar: "ربط صفحات افتراضية بإطارات وصلاحيات.",
          en: "Mapping virtual pages to frames and permissions.",
        },
      },
      {
        term: "TLB",
        termAr: "مخبئية ترجمات",
        definition: {
          ar: "ذاكرة سريعة لترجمات عناوين حديثة.",
          en: "Fast cache of recent address translations.",
        },
      },
      {
        term: "Page Fault",
        termAr: "خطأ صفحة",
        definition: {
          ar: "مقاطعة عند صفحة غير حاضرة أو محمية.",
          en: "Trap on a non-present or protected page.",
        },
      },
      {
        term: "Copy-on-Write",
        termAr: "نسخ عند كتابة",
        definition: {
          ar: "مشاركة حتى أول كتابة ثم نسخ.",
          en: "Sharing until first write, then copying.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "page_table = {0: 5, 1: 9, 2: 3}\nva = 0x1ABC\npage, offset = va >> 12, va & 0xFFF\npa = (page_table[page] << 12) | offset\nprint(hex(va), '-> page', page, 'offset', hex(offset), '->', hex(pa))",
    quiz: [
      {
        questionAr: "فائدة الذاكرة الافتراضية الكبرى؟",
        questionEn: "Virtual memory's great benefit?",
        optionsAr: [
          "عزل وحماية كل عملية بفضاء خاص",
          "إلغاء RAM",
          "تسريع القرص",
          "إلغاء المترجم",
        ],
        optionsEn: [
          "Isolation and protection per process in a private space",
          "Eliminating RAM",
          "Speeding disk",
          "Eliminating compiler",
        ],
        answer: 0,
        explanationAr: "عملية لا تفسد أخرى ولا النواة.",
        explanationEn: "One process cannot corrupt another or the kernel.",
      },
      {
        questionAr: "TLB يخزن؟",
        questionEn: "The TLB stores?",
        optionsAr: [
          "ملفات",
          "ترجمات عناوين حديثة",
          "تعليمات فقط",
          "كلمات مرور",
        ],
        optionsEn: [
          "Files",
          "Recent address translations",
          "Instructions only",
          "Passwords",
        ],
        answer: 1,
        explanationAr: "إصابته تختصر جولة جداول الصفحات.",
        explanationEn: "Its hit shortcuts the page-table walk.",
      },
      {
        questionAr: "إزاحة الصفحة عند الترجمة؟",
        questionEn: "Page offset during translation?",
        optionsAr: ["تتضاعف", "تصفر", "تبقى كما هي بلا تغيير", "تنقلب"],
        optionsEn: ["Doubles", "Zeroes", "Stays unchanged", "Inverts"],
        answer: 2,
        explanationAr: "الترجمة تستبدل رقم الصفحة بالإطار فقط.",
        explanationEn: "Translation replaces page number with frame only.",
      },
      {
        questionAr: "خطأ صفحة غير شرعي نتيجته؟",
        questionEn: "Illegitimate page fault result?",
        optionsAr: [
          "تجاهل صامت",
          "إعادة تشغيل الجهاز",
          "زيادة ذاكرة",
          "قتل العملية بإشارة خطأ تجزئة",
        ],
        optionsEn: [
          "Silent ignore",
          "Machine reboot",
          "More memory",
          "Process killed with segmentation fault",
        ],
        answer: 3,
        explanationAr: "حماية تفرض حدود الفضاء والصلاحيات.",
        explanationEn: "Protection enforces space and permission boundaries.",
      },
    ],
  },
  {
    slug: "multicore-parallelism-coherence",
    titleAr: "تعدد الأنوية والتوازي واتساق المخبئيات (Multicore & Coherence)",
    titleEn: "Multicore, Parallelism, and Cache Coherence",
    summaryAr:
      "لماذا توقف التردد ونمت الأنوية؟ توازٍ على مستوى خيوط وبيانات وتعليمات، واتساق مخبئيات بمشاركة كاذبة وسباقات بيانات. ستقيس تسريعًا حقيقيًا وحدوده.",
    summaryEn:
      "Why did frequency stop and cores grow? Thread, data, and instruction parallelism, cache coherence with false sharing and data races. You will measure real speedup and its limits.",
    duration: "100 دقيقة",
    source: "http://csapp.cs.cmu.edu/",
    prerequisitesAr: ["المخبئية والأداء وأمدال من الدروس السابقة."],
    prerequisitesEn: ["Cache, performance, and Amdahl from previous lessons."],
    objectivesAr: [
      "شرح جدار الطاقة وسبب تعدد الأنوية.",
      "التمييز بين توازي خيوط وبيانات وتعليمات.",
      "شرح اتساق المخبئيات وبروتوكول MESI مبسطًا.",
      "كشف مشاركة كاذبة وسباق بيانات وعلاجها.",
      "حساب تسريع متوازٍ بأمدال وكلفة مزامنة.",
    ],
    objectivesEn: [
      "Explain the power wall and multicore turn.",
      "Distinguish thread, data, and instruction parallelism.",
      "Explain cache coherence and simplified MESI.",
      "Detect false sharing and data races and cure them.",
      "Compute parallel speedup with Amdahl and synchronization cost.",
    ],
    explanationAr: [
      "جدار الطاقة (Power Wall): رفع التردد يرفع الطاقة بمكعب الجهد تقريبًا فيحترق التصميم، فاتجهت الصناعة لأنوية أكثر بتردد معتدل. التوازي أنواع: تعليمات داخل نواة بخط أنابيب وفائق تدرج، وبيانات SIMD بتعليمة على عناصر كثيرة، وخيوط بأنوية متعددة لمهام مستقلة.",
      "كل نواة مخبئيتها الخاصة، فنسخ خط واحد قد تسكن مخبئيات عدة. اتساق المخبئيات (Coherence) بروتوكول يضمن رؤية كتابة نواة عند أخرى: MESI حالات خط معدل وحصري ومشترك وغير صالح، ورسائل إبطال عند الكتابة. الاتساق لا يعني ترتيبًا كليًا بسيطًا؛ نماذج ذاكرة تحدد ما يراه كل خيط ومتى.",
      "مشاركة كاذبة (False Sharing): متغيران مستقلان في خط مخبئية واحد تكتبهما نواتان فيبطل كلٌّ خط الأخرى مرارًا فينهار الأداء. سباق بيانات (Data Race) وصول متزامن بلا مزامنة أحده كتابة، سلوك غير معرّف يعالج بأقفال وعمليات ذرية ورسائل.",
    ],
    explanationEn: [
      "The power wall: raising frequency raises power roughly with voltage cubed, burning the design, so industry turned to more cores at moderate frequency. Parallelism types: instruction-level within a core via pipelining and superscalar, data-level SIMD with one instruction on many elements, thread-level across cores for independent tasks.",
      "Each core has private caches, so copies of one line may live in several caches. Cache coherence is a protocol ensuring one core's write becomes visible to others: MESI line states modified, exclusive, shared, invalid, with invalidation messages on write. Coherence is not simple total order; memory models define what each thread sees and when.",
      "False sharing: two independent variables in one cache line written by two cores repeatedly invalidate each other's line, collapsing performance. A data race is unsynchronized concurrent access with a write—undefined behavior cured by locks, atomics, and message passing.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy example first)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي تفصيل متقدم، شغّل هذا المثال الصغير كاملًا كما هو ولاحظ النتيجة. كل سطر مشروح بالترتيب، وبعد أن يعمل غيّر قيمة واحدة فقط وأعد التشغيل لترى الفرق بنفسك.",
            "(1) دالة تجمع جزءًا مستقلًا من البيانات. (2) بيانات من صفر إلى تسعة وتسعين. (3) قسمها أربعة أجزاء لأنوية أربعة افتراضيًا. (4) اجمع كل جزء مستقلًا ثم قارن بالمجموع الكلي.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) A function summing an independent data chunk. (2) Data from zero to ninety-nine. (3) Split into four chunks for four hypothetical cores. (4) Sum each independently, compare with total.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def partial_sum(chunk):\n    return sum(chunk)\ndata = list(range(100))\nchunks = [data[i:i+25] for i in range(0, 100, 25)]\nprint([partial_sum(c) for c in chunks], sum(data))",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "[300, 925, 1550, 2175] 4950",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة (Change one value)",
            en: "Tip: change one value",
          },
          body: {
            ar: "التجربة بقيمة واحدة في كل مرة هي أسرع طريق للفهم: تعرف سبب كل فرق تراه.",
            en: "Changing one value at a time is the fastest path to understanding: you know the cause of every difference you see.",
          },
        },
      },
      {
        title: {
          ar: "تسريع متوازٍ وحدوده",
          en: "Parallel speedup and its limits",
        },
        paragraphs: {
          ar: [
            "عمل قابل للتقسيم بالتساوي بلا مزامنة يتسارع بعدد الأنوية تقريبًا. جزء تسلسلي ومزامنة واختلال حمل يخصمون. قانون أمدال من درس الأداء يحكم: 95% متوازٍ بثماني أنوية تسريع نحو 4.7 لا 8.",
            "قابلية توسع ضعيفة وقوية: تثبيت حجم المشكلة وزيادة الأنوية، أو تكبير المشكلة مع الأنوية. قياس بلا ذكر أيهما مضلل.",
          ],
          en: [
            "Evenly divisible work without synchronization speeds up by core count roughly. Serial fraction, synchronization, and load imbalance deduct. Amdahl governs: 95% parallel on eight cores gives about 4.7×, not 8.",
            "Weak versus strong scaling: fixing problem size while adding cores, or growing problem with cores. Measurement without stating which misleads.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def speedup(parallel, cores):\n    return 1 / ((1 - parallel) + parallel / cores)\nprint(round(speedup(0.95, 8), 2), round(speedup(0.95, 64), 2))",
          explanation: {
            ar: "تسريع ثماني وست وأربعين نواة لنفس الجزء المتوازي.",
            en: "Speedup on 8 and 64 cores for the same parallel fraction.",
          },
          expectedOutput: "5.93 15.42",
        },
      },
      {
        title: {
          ar: "MESI واتساق المخبئيات",
          en: "MESI and cache coherence",
        },
        paragraphs: {
          ar: [
            "خط مشترك قراءة عند أنوية عدة؛ كتابة نواة تبطله عند الباقي وتصبح معدلة حصرية؛ قراءة أخرى تجلبه مشتركًا بعد كتابة المعدل للذاكرة أو تمريره مباشرة. رسائل الاتساق حركة ناقل إضافية تكلف طاقة وزمنًا.",
            "مشاركة حقيقية كثيفة الكتابة على نفس البيانات عنق زجاجة بطبيعتها؛ تصميم بلا مشاركة أو تقسيم ملكية يتفاداها.",
          ],
          en: [
            "A shared line is read by several cores; one core's write invalidates it elsewhere and becomes modified-exclusive; another read fetches it shared after writing back or forwarding. Coherence messages are extra bus traffic costing energy and time.",
            "Dense true sharing with writes to the same data is inherently a bottleneck; share-nothing design or ownership partitioning avoids it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "states = {'M': 'modified', 'E': 'exclusive', 'S': 'shared', 'I': 'invalid'}\nfor code, name in states.items():\n    print(code, name)",
          explanation: {
            ar: "حالات خط MESI الأربع ومعانيها.",
            en: "The four MESI line states and meanings.",
          },
          expectedOutput: "M modified\nE exclusive\nS shared\nI invalid",
        },
        table: {
          title: {
            ar: "قرار: أي توازٍ؟",
            en: "Decision: which parallelism?",
          },
          headers: {
            ar: ["العمل", "النوع", "لماذا"],
            en: ["Work", "Type", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مهام مستقلة كثيرة",
                "خيوط بأنوية",
                "كل مهمة نواة كاملة",
              ],
              cellsEn: [
                "Many independent tasks",
                "Threads on cores",
                "Each task a whole core",
              ],
            },
            {
              cellsAr: [
                "عناصر مصفوفة متماثلة",
                "SIMD بيانات",
                "تعليمة واحدة على عناصر كثيرة",
              ],
              cellsEn: [
                "Uniform array elements",
                "Data SIMD",
                "One instruction on many elements",
              ],
            },
            {
              cellsAr: [
                "تيار تعليمات واحد",
                "خط أنابيب وفائق تدرج",
                "تداخل داخل النواة",
              ],
              cellsEn: [
                "Single instruction stream",
                "Pipeline and superscalar",
                "Overlap inside the core",
              ],
            },
            {
              cellsAr: [
                "بيانات مشتركة كثيفة كتابة",
                "إعادة تصميم بلا مشاركة",
                "الاتساق عنق زجاجة طبيعي",
              ],
              cellsEn: [
                "Write-dense shared data",
                "Share-nothing redesign",
                "Coherence is a natural bottleneck",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مشاركة كاذبة وسباقات",
          en: "False sharing and races",
        },
        paragraphs: {
          ar: [
            "عدادا نواتين متجاوران في خط واحد: كل زيادة تبطل خط الأخرى فتتبادلان الخط ملايين المرات. الحل حشو كل عداد لخط مستقل أو تجميع محلي ثم دمج أخير. قياس أداء ينهار بلا سبب ظاهر في الخوارزمية علامته الكلاسيكية.",
            "سباق بيانات قد يعمل صحيحًا ألف مرة ويفشل مرة؛ أدوات كاشف سباقات وعمليات ذرية وأقفال دقيقة الحبيبات علاج منهجي لا تجريبي.",
          ],
          en: [
            "Two cores' counters adjacent in one line: each increment invalidates the other's line, ping-ponging it millions of times. Cure: pad each counter to its own line or accumulate locally and merge at the end. Performance collapsing with no algorithmic cause is its classic sign.",
            "A data race may work a thousand times and fail once; race detectors, atomics, and fine-grained locks are systematic cures, not trial and error.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "line = {'core0_counter': 0, 'core1_counter': 0}\nprint('same 64-byte line:', list(line))\nprint('cure: pad each counter to its own line')",
          explanation: {
            ar: "عدادان مستقلان منطقيًا متصارعان فيزيائيًا في خط واحد.",
            en: "Two logically independent counters physically conflicting in one line.",
          },
          expectedOutput:
            "same 64-byte line: ['core0_counter', 'core1_counter']\ncure: pad each counter to its own line",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أنوية أكثر لا تعني أسرع دائمًا",
            en: "Note: more cores do not always mean faster",
          },
          body: {
            ar: "جزء تسلسلي ومزامنة ومشاركة كاذبة قد تجعل المتوازي أبطأ من التسلسلي.",
            en: "Serial fraction, synchronization, and false sharing can make parallel slower than serial.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: توازٍ بلا قياس تسلسلي",
          en: "Pitfall: parallelizing without serial baseline",
        },
        body: {
          ar: "قد تدفع تعقيدًا مقابل بطء فعلي.",
          en: "You may pay complexity for actual slowness.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشاركة كاذبة خفية",
          en: "Pitfall: hidden false sharing",
        },
        body: {
          ar: "متغيرات مستقلة في خط واحد تتصارع بين الأنوية.",
          en: "Independent variables in one line conflict across cores.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سباق يعمل غالبًا",
          en: "Pitfall: a race that usually works",
        },
        body: {
          ar: "الصحة بالصدفة ليست صحة؛ مزامنة صريحة واجبة.",
          en: "Correctness by luck is not correctness; explicit synchronization is required.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تسريع متوقع",
          en: "Exercise 1: expected speedup",
        },
        prompt: {
          ar: "احسب تسريع عمل 90% متوازٍ على 4 و16 نواة واشرح تناقص العائد.",
          en: "Compute speedup of 90% parallel work on 4 and 16 cores and explain diminishing returns.",
        },
        requirements: {
          ar: ["أمدال مباشرة.", "مقارنة عائد كل مضاعفة."],
          en: ["Direct Amdahl.", "Compare return per doubling."],
        },
        solution: {
          language: "python",
          code: "for cores in [4, 16]:\n    print(cores, round(1 / (0.1 + 0.9 / cores), 2))",
          explanation: {
            ar: "الجزء التسلسلي يهيمن كلما زادت الأنوية.",
            en: "Serial fraction dominates as cores grow.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حشو ضد مشاركة كاذبة",
          en: "Exercise 2: padding against false sharing",
        },
        prompt: {
          ar: "مثّل عدادين بحشو لخطين مستقلين واحسب بايتات كل عداد.",
          en: "Represent two counters padded to separate lines and compute bytes per counter.",
        },
        requirements: {
          ar: ["خط 64 بايتًا لكل عداد.", "كلفة ذاكرة مقابل سرعة."],
          en: ["64-byte line per counter.", "Memory cost versus speed."],
        },
        solution: {
          language: "python",
          code: "counters = [{'value': 0, 'pad': [0] * 56}, {'value': 0, 'pad': [0] * 56}]\nprint('bytes per counter slot:', 8 + 56)\nprint(len(counters), 'independent lines')",
          explanation: {
            ar: "حشو صغير يشتري استقلال مخبئيات كاملًا.",
            en: "Small padding buys full cache independence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جدار الطاقة نقل الصناعة لأنوية متعددة.",
      "توازي خيوط وبيانات وتعليمات مستويات مختلفة.",
      "MESI يضمن اتساق مخبئيات الأنوية.",
      "مشاركة كاذبة وسباقات عدوا أداء وصحة.",
    ],
    takeawaysEn: [
      "The power wall moved industry to multicore.",
      "Thread, data, and instruction parallelism are distinct levels.",
      "MESI ensures coherence among core caches.",
      "False sharing and races attack performance and correctness.",
    ],
    glossary: [
      {
        term: "Multicore",
        termAr: "متعدد الأنوية",
        definition: {
          ar: "معالجات عدة على شريحة واحدة.",
          en: "Several processors on one chip.",
        },
      },
      {
        term: "Cache Coherence",
        termAr: "اتساق مخبئيات",
        definition: {
          ar: "رؤية كتابات الأنوية عند بعضها باتساق.",
          en: "Cores seeing each other's writes consistently.",
        },
      },
      {
        term: "False Sharing",
        termAr: "مشاركة كاذبة",
        definition: {
          ar: "صراع خط بين متغيرات مستقلة لأنوية مختلفة.",
          en: "Line conflict between independent variables of different cores.",
        },
      },
      {
        term: "Data Race",
        termAr: "سباق بيانات",
        definition: {
          ar: "وصول متزامن بلا مزامنة أحده كتابة.",
          en: "Unsynchronized concurrent access with a write.",
        },
      },
      {
        term: "SIMD",
        termAr: "تعليمة واحدة بيانات كثيرة",
        definition: {
          ar: "عملية واحدة على عناصر متعددة معًا.",
          en: "One operation on many elements together.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def partial_sum(chunk):\n    return sum(chunk)\ndata = list(range(100))\nchunks = [data[i:i+25] for i in range(0, 100, 25)]\nprint([partial_sum(c) for c in chunks], sum(data))",
    quiz: [
      {
        questionAr: "سبب التحول لتعدد الأنوية؟",
        questionEn: "Reason for the multicore turn?",
        optionsAr: [
          "نفاد الذاكرة",
          "جدار الطاقة حدّ رفع التردد",
          "بطء الشاشات",
          "انتهاء البرمجة",
        ],
        optionsEn: [
          "Memory ran out",
          "The power wall limited frequency scaling",
          "Slow screens",
          "Programming ended",
        ],
        answer: 1,
        explanationAr: "طاقة التردد تكعبية تقريبًا مع الجهد.",
        explanationEn: "Frequency power grows roughly cubically with voltage.",
      },
      {
        questionAr: "مشاركة كاذبة تحدث عندما؟",
        questionEn: "False sharing happens when?",
        optionsAr: [
          "تتشارك الأنوية قراءة فقط",
          "تمتلئ الذاكرة",
          "متغيران مستقلان لأنويتين في خط مخبئية واحد",
          "يتوقف التردد",
        ],
        optionsEn: [
          "Cores share read-only",
          "Memory fills",
          "Two cores' independent variables share one cache line",
          "Frequency stops",
        ],
        answer: 2,
        explanationAr: "كل كتابة تبطل خط الأخرى.",
        explanationEn: "Each write invalidates the other's line.",
      },
      {
        questionAr: "MESI حرف M يعني؟",
        questionEn: "MESI letter M means?",
        optionsAr: [
          "مفقود",
          "مشترك قراءة",
          "غير صالح",
          "معدل حصري يحتاج كتابة عند الطرد",
        ],
        optionsEn: [
          "Missing",
          "Shared read",
          "Invalid",
          "Modified exclusive, needs write-back on eviction",
        ],
        answer: 3,
        explanationAr: "أحدث نسخة وحيدة عند نواة واحدة.",
        explanationEn: "Newest sole copy at one core.",
      },
      {
        questionAr: "سباق بيانات علاجه؟",
        questionEn: "Data race cure?",
        optionsAr: [
          "مزامنة صريحة بأقفال أو ذريات أو رسائل",
          "تجاهله إن عمل غالبًا",
          "زيادة الأنوية",
          "تقليل الذاكرة",
        ],
        optionsEn: [
          "Explicit synchronization: locks, atomics, or messages",
          "Ignore if usually works",
          "More cores",
          "Less memory",
        ],
        answer: 0,
        explanationAr: "سلوك غير معرّف لا يعالج بالحظ.",
        explanationEn: "Undefined behavior is not cured by luck.",
      },
    ],
  },
];
