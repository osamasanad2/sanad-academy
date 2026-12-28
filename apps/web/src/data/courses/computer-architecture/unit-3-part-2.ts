import type { CourseLesson } from "@/data/course-types";

export const archUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "gpu-simd-accelerators",
    titleAr: "وحدات الرسوم والمسرّعات وSIMD (GPU, SIMD & Accelerators)",
    titleEn: "GPUs, SIMD, and Accelerators",
    summaryAr:
      "آلاف أنوية بسيطة لعمل متماثل ضخم: معمارية GPU ونموذج SIMT وذاكرتها، ومتجهات SIMD في المعالج، ومسرّعات ذكاء اصطناعي. متى يفوز كل منها ومتى يخسر؟",
    summaryEn:
      "Thousands of simple cores for massive uniform work: GPU architecture, SIMT model and memory, CPU SIMD vectors, and AI accelerators. When does each win and when does it lose?",
    duration: "95 دقيقة",
    source: "https://docs.nvidia.com/cuda/cuda-c-programming-guide/",
    prerequisitesAr: ["تعدد الأنوية والتوازي من الدرس السابق."],
    prerequisitesEn: ["Multicore and parallelism from the previous lesson."],
    objectivesAr: [
      "مقارنة معالج ووحدة رسوم بفلسفة تصميم.",
      "شرح SIMT وخيوط وwarps وتفرع متباين.",
      "وصف هرمية ذاكرة GPU ودمج وصولات.",
      "استخدام SIMD متجهي في حلقات مصفوفات.",
      "اختيار مسرّع ذكاء اصطناعي بمعايير عبء عمل.",
    ],
    objectivesEn: [
      "Compare CPU and GPU design philosophies.",
      "Explain SIMT, threads, warps, and divergent branches.",
      "Describe GPU memory hierarchy and access coalescing.",
      "Use vector SIMD in array loops.",
      "Choose an AI accelerator by workload criteria.",
    ],
    explanationAr: [
      "المعالج أنوية قليلة قوية بمخبئيات ضخمة وتنبؤ عميق لزمن استجابة منخفض لعمل متسلسل متفرع. وحدة الرسوم (GPU) آلاف وحدات حساب بسيطة لإنتاجية ضخمة على عمل متماثل متوازٍ كمعالجة بكسلات ومصفوفات، وتخفي زمن الذاكرة بتبديل خيوط جاهزة لا بمخبئيات عملاقة.",
      "نموذج SIMT: خيوط كثيرة تنفذ نفس التعليمة على بياناتها، مجمعة في warps من 32 خيطًا تتقدم معًا. تفرع متباين داخل warp يسلسل المسارين فيضيع نصف الإنتاجية. ذاكرة GPU هرمية: سجلات وذاكرة مشتركة سريعة لكل كتلة وذاكرة عالمية واسعة النطاق، ودمج وصولات الخيوط المتجاورة (Coalescing) شرط أداء.",
      "مسرّعات ذكاء اصطناعي وحدات ضرب مصفوفات متخصصة بدقة مخفضة كFP16 وINT8 تتبادل دقة بإنتاجية وطاقة. اختيار مسرّع بعبء عمل: حجم مصفوفات ودقة مطلوبة وذاكرة ونقل بيانات قد يهيمن على الحساب.",
    ],
    explanationEn: [
      "The CPU is few strong cores with huge caches and deep prediction for low latency on serial branchy work. The GPU is thousands of simple compute units for massive throughput on uniform parallel work like pixels and matrices, hiding memory latency by switching ready threads rather than giant caches.",
      "SIMT model: many threads execute the same instruction on their data, grouped in warps of 32 advancing together. Divergent branching inside a warp serializes both paths, wasting half the throughput. GPU memory is hierarchical: registers, fast shared memory per block, and high-bandwidth global memory; coalescing neighboring threads' accesses is a performance requirement.",
      "AI accelerators are specialized matrix-multiply units at reduced precision like FP16 and INT8, trading precision for throughput and energy. Choose an accelerator by workload: matrix sizes, required precision, memory, and data transfer that may dominate computation.",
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
            "(1) متجه أول من أربعة عناصر. (2) متجه ثانٍ بنفس الحجم. (3) عملية واحدة على كل زوج عناصر معًا كSIMD. (4) اطبع متجه النتائج للتحقق.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) First vector of four elements. (2) Second vector, same size. (3) One operation on each element pair together, SIMD-style. (4) Print the result vector to verify.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "a = [1, 2, 3, 4]\nb = [10, 20, 30, 40]\nc = [x + y for x, y in zip(a, b)]\nprint(c)",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "[11, 22, 33, 44]",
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
          ar: "SIMT والتفرع المتباين",
          en: "SIMT and divergent branches",
        },
        paragraphs: {
          ar: [
            "warp خيوطه تأخذ مسارين مختلفين في شرط: العتاد ينفذ المسارين تسلسليًا بأقنعة تفعيل، فزمنهما مجموع لا أقصى. كود GPU جيد يجعل خيوط warp المتجاورة تسلك نفس المسار غالبًا بترتيب بيانات متجانس.",
            "إشغال (Occupancy) خيوط جاهزة كافية لإخفاء زمن ذاكرة هدف ضبط أساسي، تحده السجلات والذاكرة المشتركة لكل كتلة.",
          ],
          en: [
            "A warp whose threads take two paths at a condition: hardware executes both paths serially with activation masks, so time sums rather than maxes. Good GPU code makes neighboring warp threads usually take the same path via homogeneous data ordering.",
            "Occupancy—enough ready threads to hide memory latency—is a core tuning target, limited by registers and shared memory per block.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "warp = list(range(32))\neven = [t for t in warp if t % 2 == 0]\nprint('warp threads:', len(warp), 'even path:', len(even), 'odd path:', 32 - len(even))",
          explanation: {
            ar: "تفرع زوجي/فردي داخل warp يسلسل المسارين.",
            en: "Even/odd divergence inside a warp serializes both paths.",
          },
          expectedOutput: "warp threads: 32 even path: 16 odd path: 16",
        },
      },
      {
        title: {
          ar: "ذاكرة GPU ودمج الوصولات",
          en: "GPU memory and coalescing",
        },
        paragraphs: {
          ar: [
            "خيوط متجاورة تقرأ عناوين متجاورة تندمج في معاملات ذاكرة قليلة واسعة؛ وصول متناثر معاملات كثيرة ضيقة تنهار معها النطاق. ذاكرة مشتركة داخل الكتلة تعيد استخدام بيانات محملة مرة واحدة بعناية مزامنة حواجز.",
            "نقل بيانات بين معالج ووحدة رسوم عبر PCIe مكلف؛ عمل صغير قد يخسر بالنقل ما يكسبه بالحساب. إبقاء البيانات مقيمة على GPU عبر عمليات متسلسلة قاعدة أداء.",
          ],
          en: [
            "Neighboring threads reading neighboring addresses coalesce into few wide memory transactions; scattered access means many narrow transactions collapsing bandwidth. Shared memory within a block reuses data loaded once, with barrier synchronization care.",
            "Transferring data between CPU and GPU over PCIe is costly; small work can lose in transfer what it gains in compute. Keeping data resident on the GPU across chained operations is a performance rule.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "threads = 32\ncoalesced_tx = 1\nscattered_tx = 32\nprint('transactions coalesced:', coalesced_tx, 'scattered:', scattered_tx)",
          explanation: {
            ar: "دمج وصولات warp واحد في معاملة مقابل اثنتين وثلاثين.",
            en: "Coalescing one warp's accesses into one transaction versus thirty-two.",
          },
          expectedOutput: "transactions coalesced: 1 scattered: 32",
        },
        table: {
          title: {
            ar: "قرار: أي محرك حساب؟",
            en: "Decision: which compute engine?",
          },
          headers: {
            ar: ["العبء", "المحرك", "لماذا"],
            en: ["Workload", "Engine", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "منطق متفرع متسلسل",
                "معالج CPU",
                "زمن استجابة وتنبؤ عميق",
              ],
              cellsEn: [
                "Serial branchy logic",
                "CPU",
                "Latency and deep prediction",
              ],
            },
            {
              cellsAr: [
                "مصفوفات وبكسلات ضخمة",
                "GPU",
                "إنتاجية خيوط متماثلة هائلة",
              ],
              cellsEn: [
                "Huge matrices and pixels",
                "GPU",
                "Massive uniform-thread throughput",
              ],
            },
            {
              cellsAr: [
                "حلقة متجهية متوسطة",
                "SIMD معالج",
                "بلا كلفة نقل بيانات",
              ],
              cellsEn: [
                "Medium vector loop",
                "CPU SIMD",
                "No data-transfer cost",
              ],
            },
            {
              cellsAr: [
                "استدلال نموذج ثابت",
                "مسرّع ذكاء اصطناعي",
                "دقة مخفضة وطاقة أقل",
              ],
              cellsEn: [
                "Fixed model inference",
                "AI accelerator",
                "Reduced precision, less energy",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مسرّعات ومصفوفات ودقة مخفضة",
          en: "Accelerators, matrices, reduced precision",
        },
        paragraphs: {
          ar: [
            "ضرب مصفوفات قلب تعلم عميق: وحدات Tensor تنفذ ضربًا وتراكمًا مصفوفيًا بدقة FP16 أو INT8 بإنتاجية أضعاف FP32. تدريب يحتاج دقة أعلى من استدلال غالبًا، وتكميم (Quantization) مدروس يحفظ الجودة بذاكرة وطاقة أقل.",
            "مسرّع متخصص يفوز على عبئه ويخسر خارجه؛ مرونة معالج ووحدة رسوم عامة مقابل كفاءة تخصص ضيق مقايضة معمارية كلاسيكية.",
          ],
          en: [
            "Matrix multiplication is deep learning's heart: Tensor units execute matrix multiply-accumulate at FP16 or INT8 with multiples of FP32 throughput. Training usually needs more precision than inference; careful quantization preserves quality with less memory and energy.",
            "A specialized accelerator wins on its workload and loses outside it; CPU/GPU generality versus narrow specialization efficiency is a classic architectural trade-off.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def matmul2(a, b):\n    return [[a[i][0]*b[0][j] + a[i][1]*b[1][j] for j in range(2)] for i in range(2)]\nprint(matmul2([[1,2],[3,4]], [[5,6],[7,8]]))",
          explanation: {
            ar: "ضرب مصفوفتين صغير هو وحدة عمل المسرّعات الكبرى.",
            en: "Small matrix multiplication is accelerators' core work unit.",
          },
          expectedOutput: "[[19, 22], [43, 50]]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: GPU ليست معالجًا أسرع عمومًا",
            en: "Note: a GPU is not a generally faster CPU",
          },
          body: {
            ar: "تفوز بعمل متماثل متوازٍ ضخم وتخسر بعمل متسلسل متفرع صغير.",
            en: "It wins on massive uniform parallel work and loses on small serial branchy work.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نقل بيانات لكل عملية صغيرة",
          en: "Pitfall: transferring data per small operation",
        },
        body: {
          ar: "كلفة PCIe تلتهم مكسب الحساب.",
          en: "PCIe cost eats the compute gain.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفرع متباين داخل warp",
          en: "Pitfall: divergent branch inside a warp",
        },
        body: {
          ar: "المساران يتسلسلان فتضيع الإنتاجية.",
          en: "Both paths serialize, wasting throughput.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وصول ذاكرة متناثر",
          en: "Pitfall: scattered memory access",
        },
        body: {
          ar: "معاملات ضيقة كثيرة تنهار معها النطاق.",
          en: "Many narrow transactions collapse bandwidth.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: جمع متجهي",
          en: "Exercise 1: vector addition",
        },
        prompt: {
          ar: "اجمع متجهين من 8 عناصر بعملية متماثلة واطبع النتيجة وعدد العمليات.",
          en: "Add two 8-element vectors with a uniform operation; print result and operation count.",
        },
        requirements: {
          ar: ["عملية واحدة منطقيًا على الكل.", "تحقق عنصرًا عنصرًا."],
          en: ["Logically one operation on all.", "Verify element by element."],
        },
        solution: {
          language: "python",
          code: "a = list(range(8))\nb = [10] * 8\nprint([x + y for x, y in zip(a, b)])",
          explanation: {
            ar: "نموذج SIMD وSIMT في أبسط صوره.",
            en: "SIMD and SIMT model in simplest form.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: كلفة نقل مقابل حساب",
          en: "Exercise 2: transfer versus compute cost",
        },
        prompt: {
          ar: "احسب متى يفوز GPU: نقل 10ms وحساب معالج 100ms ووحدة رسوم 5ms، ثم لعمل أصغر بعشر مرات.",
          en: "Compute when GPU wins: transfer 10ms, CPU compute 100ms, GPU 5ms, then for ten-times smaller work.",
        },
        requirements: {
          ar: ["مجموع نقل وحساب مقابل معالج.", "نقطة تعادل واضحة."],
          en: ["Transfer plus compute versus CPU.", "Clear break-even point."],
        },
        solution: {
          language: "python",
          code: "print('large gpu total', 10 + 5, 'vs cpu', 100)\nprint('small gpu total', 10 + 0.5, 'vs cpu', 10)",
          explanation: {
            ar: "الحجم يقرر الفائز لا اسم العتاد.",
            en: "Size decides the winner, not hardware name.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معالج لزمن استجابة وGPU لإنتاجية متماثلة.",
      "SIMT خيوط warps وتفرع متباين يسلسل.",
      "دمج وصولات وإقامة بيانات شرطا أداء GPU.",
      "مسرّعات تخصص ودقة مخفضة بكفاءة طاقة.",
    ],
    takeawaysEn: [
      "CPU for latency, GPU for uniform throughput.",
      "SIMT warps; divergent branches serialize.",
      "Coalescing and data residency are GPU performance requirements.",
      "Accelerators: specialization and reduced precision for energy efficiency.",
    ],
    glossary: [
      {
        term: "GPU",
        termAr: "وحدة معالجة رسوم",
        definition: {
          ar: "آلاف وحدات حساب لإنتاجية متوازية ضخمة.",
          en: "Thousands of compute units for massive parallel throughput.",
        },
      },
      {
        term: "SIMT",
        termAr: "تعليمة واحدة خيوط كثيرة",
        definition: {
          ar: "خيوط تنفذ نفس التعليمة على بياناتها.",
          en: "Threads executing the same instruction on their data.",
        },
      },
      {
        term: "Warp",
        termAr: "مجموعة خيوط",
        definition: {
          ar: "32 خيطًا تتقدم معًا في GPU.",
          en: "32 threads advancing together on a GPU.",
        },
      },
      {
        term: "Coalescing",
        termAr: "دمج وصولات",
        definition: {
          ar: "تجميع وصولات متجاورة في معاملات واسعة.",
          en: "Combining neighboring accesses into wide transactions.",
        },
      },
      {
        term: "Accelerator",
        termAr: "مسرّع",
        definition: {
          ar: "عتاد متخصص لعبء عمل محدد بكفاءة عالية.",
          en: "Specialized hardware for a specific workload at high efficiency.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "a = [1, 2, 3, 4]\nb = [10, 20, 30, 40]\nc = [x + y for x, y in zip(a, b)]\nprint(c)",
    quiz: [
      {
        questionAr: "GPU تخفي زمن الذاكرة بـ؟",
        questionEn: "GPU hides memory latency by?",
        optionsAr: [
          "مخبئية عملاقة فقط",
          "تردد أعلى دائمًا",
          "تبديل خيوط جاهزة كثيرة",
          "ذاكرة أصغر",
        ],
        optionsEn: [
          "Giant cache only",
          "Always higher frequency",
          "Switching among many ready threads",
          "Smaller memory",
        ],
        answer: 2,
        explanationAr: "إنتاجية خيوط بدل زمن استجابة خيط واحد.",
        explanationEn: "Thread throughput instead of single-thread latency.",
      },
      {
        questionAr: "تفرع متباين داخل warp نتيجته؟",
        questionEn: "Divergent branch inside a warp results in?",
        optionsAr: [
          "تسريع مضاعف",
          "إلغاء الذاكرة",
          "لا أثر",
          "تسلسل المسارين وضياع إنتاجية",
        ],
        optionsEn: [
          "Double speedup",
          "Memory elimination",
          "No effect",
          "Both paths serializing and throughput loss",
        ],
        answer: 3,
        explanationAr: "أقنعة تفعيل تنفذ كل مسار على حدة.",
        explanationEn: "Activation masks execute each path separately.",
      },
      {
        questionAr: "دمج الوصولات يتطلب؟",
        questionEn: "Coalescing requires?",
        optionsAr: [
          "خيوط متجاورة تصل عناوين متجاورة",
          "عناوين عشوائية",
          "خيطًا واحدًا",
          "ذاكرة قرص",
        ],
        optionsEn: [
          "Neighboring threads accessing neighboring addresses",
          "Random addresses",
          "One thread",
          "Disk memory",
        ],
        answer: 0,
        explanationAr: "معاملات واسعة قليلة بدل ضيقة كثيرة.",
        explanationEn: "Few wide transactions instead of many narrow.",
      },
      {
        questionAr: "عمل صغير متفرع يفوز به؟",
        questionEn: "Small branchy work is won by?",
        optionsAr: ["GPU دائمًا", "المعالج CPU", "مسرّع مصفوفات", "القرص"],
        optionsEn: ["GPU always", "The CPU", "Matrix accelerator", "Disk"],
        answer: 1,
        explanationAr: "زمن استجابة وتنبؤ بلا كلفة نقل.",
        explanationEn: "Latency and prediction with no transfer cost.",
      },
    ],
  },
  {
    slug: "power-reliability-security",
    titleAr:
      "الطاقة والموثوقية وأمن العتاد (Power, Reliability & Hardware Security)",
    titleEn: "Power, Reliability, and Hardware Security",
    summaryAr:
      "معمارية مسؤولة: طاقة وحرارة وتبريد، أخطاء عابرة وECC وتكرار، وهجمات قنوات جانبية وتنفيذ تخميني وحمايات عتاد. أداء بلا طاقة وموثوقية وأمن وهم.",
    summaryEn:
      "Responsible architecture: power, heat, and cooling; transient faults, ECC, and redundancy; side-channel attacks, speculative execution, and hardware protections. Performance without power, reliability, and security is illusion.",
    duration: "95 دقيقة",
    source: "http://csapp.cs.cmu.edu/",
    prerequisitesAr: ["خط الأنابيب والتنبؤ والمخبئية من الدروس السابقة."],
    prerequisitesEn: [
      "Pipelining, prediction, and cache from previous lessons.",
    ],
    objectivesAr: [
      "حساب طاقة ديناميكية وساكنة وعواملها.",
      "شرح إدارة حرارة وخنق تردد وتبريد.",
      "وصف ECC وتصحيح أخطاء ذاكرة عابرة.",
      "شرح هجمات قناة جانبية وتنفيذ تخميني.",
      "تقييم مقايضات أداء وأمن وطاقة بوعي.",
    ],
    objectivesEn: [
      "Compute dynamic and static power and their factors.",
      "Explain thermal management, throttling, and cooling.",
      "Describe ECC and transient memory error correction.",
      "Explain side-channel and speculative-execution attacks.",
      "Evaluate performance, security, and energy trade-offs consciously.",
    ],
    explanationAr: [
      "طاقة ديناميكية تتناسب مع نشاط التبديل والسعة ومربع الجهد والتردد؛ خفض الجهد أقوى رافعة لكنه يبطئ الترانزستور. طاقة ساكنة تسرب حتى بلا عمل وتزداد بتصغير العقد. حرارة زائدة تخنق التردد (Throttling) فتحمي الشريحة وتخفض الأداء، وإدارة طاقة ديناميكية تعدل جهدًا وترددًا بحسب عبء وحرارة وبطارية.",
      "أخطاء عابرة من إشعاع وضجيج تقلب بتات ذاكرة؛ ECC يضيف بتات فحص تصحح خطأ بت واحد وتكشف اثنين في خوادم وأنظمة حرجة. تكرار وتصويت وفحوص سلامة تحمي طيرانًا وفضاء ومالًا حيث الخطأ كارثة.",
      "قنوات جانبية تسرب أسرارًا من توقيت وطاقة ومخبئية لا من بيانات مباشرة. تنفيذ تخميني (Speculative Execution) وتنبؤ تفرع سرّعا المعالجات لكن Spectre وMeltdown أظهرا تسرب ذاكرة عبر آثار مخبئية تخمينية؛ حمايات عتادية وبرمجية كلفت أداء وعلّمت أن الأداء والأمن تصميم واحد.",
    ],
    explanationEn: [
      "Dynamic power scales with switching activity, capacitance, voltage squared, and frequency; lowering voltage is the strongest lever but slows transistors. Static power leaks even idle and grows with smaller nodes. Excess heat throttles frequency, protecting the chip and cutting performance; dynamic power management adjusts voltage and frequency by load, heat, and battery.",
      "Transient faults from radiation and noise flip memory bits; ECC adds check bits correcting one-bit errors and detecting two in servers and critical systems. Redundancy, voting, and integrity checks protect aviation, space, and finance where error is catastrophe.",
      "Side channels leak secrets through timing, power, and cache rather than direct data. Speculative execution and branch prediction sped processors, but Spectre and Meltdown showed memory leaking through speculative cache traces; hardware and software mitigations cost performance and taught that performance and security are one design.",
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
            "(1) دالة طاقة ديناميكية بعواملها الأربعة. (2) نشاط وسعة ومربع جهد وتردد. (3) جهد كامل عند تردد ثلاثة غيغاهرتز. (4) خفض الجهد عشرين بالمئة يخفض الطاقة أكثر. (5) قارن النتيجتين لترى قوة مربع الجهد.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Dynamic power function with its four factors. (2) Activity, capacitance, voltage squared, frequency. (3) Full voltage at three gigahertz. (4) Twenty percent voltage cut reduces power more. (5) Compare results to see voltage-squared power.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def dynamic_power(activity, capacitance, voltage, frequency):\n    return activity * capacitance * voltage ** 2 * frequency\nprint(dynamic_power(0.5, 1e-9, 1.0, 3e9))\nprint(dynamic_power(0.5, 1e-9, 0.8, 3e9))",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "1.5\n0.9600000000000003",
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
          ar: "حرارة وخنق وإدارة طاقة",
          en: "Heat, throttling, and power management",
        },
        paragraphs: {
          ar: [
            "شريحة هاتف بلا مروحة تحدها حرارة سطح يلمسه الإنسان؛ أداء ذروة قصير ثم خنق مستدام. خوادم تبرد بسائل وهواء وكلفة تبريد جزء من فاتورة مركز بيانات. قياس أداء مستدام لا ذروة لحظية هو العدل.",
            "إيقاف ساعة وحدات خاملة وبوابات طاقة وحالات نوم عميقة توفر بطارية، بكلفة زمن إيقاظ يجب ألا يفسد الاستجابة.",
          ],
          en: [
            "A fanless phone chip is limited by surface heat a human touches; short peak performance then sustained throttling. Servers cool with liquid and air, cooling cost part of the data-center bill. Sustained performance, not momentary peak, is the fair measure.",
            "Clock-gating idle units, power gating, and deep sleep states save battery at wake-latency cost that must not ruin responsiveness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "peak, sustained = 100, 62\nprint('sustained/peak %:', sustained)\nprint('throttling loss %:', peak - sustained)",
          explanation: {
            ar: "فارق ذروة ومستدام بفعل الخنق الحراري.",
            en: "Peak versus sustained gap from thermal throttling.",
          },
          expectedOutput: "sustained/peak %: 62\nthrottling loss %: 38",
        },
      },
      {
        title: {
          ar: "ECC وموثوقية ذاكرة",
          en: "ECC and memory reliability",
        },
        paragraphs: {
          ar: [
            "ذاكرة ECC تضيف 8 بتات فحص لكل 64 بت بيانات غالبًا، تصحح قلب بت واحد صامتًا وتكشف اثنين فتوقف بأمان بدل فساد صامت. بلا ECC قلب بت في خادم قد يفسد بيانات أو ينهار نظام بلا تفسير.",
            "أنظمة حرجة تضيف تكرارًا وتصويت أغلبية وذاكرة محمية إشعاعيًا في فضاء. موثوقية قرار كلفة بحسب عواقب الخطأ لا رفاهية.",
          ],
          en: [
            "ECC memory adds typically 8 check bits per 64 data bits, silently correcting one flipped bit and detecting two, halting safely instead of silent corruption. Without ECC a server bit flip may corrupt data or crash unexplained.",
            "Critical systems add redundancy, majority voting, and radiation-hardened memory in space. Reliability is a cost decision by error consequences, not luxury.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "data_bits, check_bits = 64, 8\nprint('overhead %:', round(100 * check_bits / data_bits, 1))\nprint('corrects 1-bit, detects 2-bit errors')",
          explanation: {
            ar: "كلفة ECC النسبية وقدرتها التصحيحية.",
            en: "ECC relative overhead and correction capability.",
          },
          expectedOutput:
            "overhead %: 12.5\ncorrects 1-bit, detects 2-bit errors",
        },
        table: {
          title: {
            ar: "قرار: أي حماية بأي كلفة؟",
            en: "Decision: which protection at what cost?",
          },
          headers: {
            ar: ["الخطر", "الحماية", "الكلفة"],
            en: ["Risk", "Protection", "Cost"],
          },
          rows: [
            {
              cellsAr: ["قلب بت ذاكرة خادم", "ECC", "ذاكرة وكلفة إضافية"],
              cellsEn: [
                "Server memory bit flip",
                "ECC",
                "Extra memory and cost",
              ],
            },
            {
              cellsAr: [
                "تسرب تخميني",
                "عزل وحواجز تخمين",
                "أداء أقل بنسب متفاوتة",
              ],
              cellsEn: [
                "Speculative leak",
                "Isolation and speculation barriers",
                "Varying performance loss",
              ],
            },
            {
              cellsAr: [
                "هجوم توقيت مقارنة",
                "مقارنة ثابتة الزمن",
                "عمل كامل دائمًا",
              ],
              cellsEn: [
                "Comparison timing attack",
                "Constant-time comparison",
                "Always full work",
              ],
            },
            {
              cellsAr: [
                "حرارة زائدة",
                "خنق وإدارة طاقة",
                "ذروة أداء أقل استدامة أعلى",
              ],
              cellsEn: [
                "Excess heat",
                "Throttling and power management",
                "Lower peak, higher sustainability",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قنوات جانبية وتنفيذ تخميني",
          en: "Side channels and speculative execution",
        },
        paragraphs: {
          ar: [
            "هجوم توقيت يقيس زمن مقارنة كلمة سر حرفًا حرفًا فيسربها؛ مقارنة ثابتة الزمن علاج برمجي. هجوم مخبئية يقيس إصابات وإخطاءات فيستنتج وصول ضحية لبيانات سرية. Spectre خدع تنبؤ تفرع لتنفيذ تخميني يلمس سرًا ويترك أثر مخبئية يقاس.",
            "حمايات: عزل جداول صفحات نواة، حواجز تخمين، تنبؤ مقيد، وتحديثات شيفرة دقيقة. كلها كلفت أداء بنسب متفاوتة وأثبتت أن تحسينًا بلا نموذج تهديد دين أمني.",
          ],
          en: [
            "A timing attack measures password comparison character by character, leaking it; constant-time comparison is the software cure. A cache attack measures hits and misses inferring a victim's secret accesses. Spectre tricked branch prediction into speculative execution touching a secret and leaving a measurable cache trace.",
            "Mitigations: kernel page-table isolation, speculation barriers, restricted prediction, and microcode updates. All cost varying performance and proved optimization without a threat model is security debt.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "secret = 's3cret'\nguess = 's3xxxx'\nmatched = 0\nfor a, b in zip(secret, guess):\n    if a != b: break\n    matched += 1\nprint('early-exit leaks matched prefix length:', matched)",
          explanation: {
            ar: "خروج مبكر من مقارنة يسرب طول البادئة الصحيحة بالتوقيت.",
            en: "Early-exit comparison leaks correct prefix length through timing.",
          },
          expectedOutput: "early-exit leaks matched prefix length: 2",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الأمن خاصية معمارية",
            en: "Note: security is an architectural property",
          },
          body: {
            ar: "لا يضاف بعد التصميم بلا كلفة؛ نموذج التهديد جزء من قرارات الأداء منذ البداية.",
            en: "It is not added after design for free; the threat model belongs in performance decisions from the start.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ذروة أداء بلا استدامة",
          en: "Pitfall: peak performance without sustainability",
        },
        body: {
          ar: "خنق حراري يجعل المستدام أقل بكثير.",
          en: "Thermal throttling makes sustained far lower.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خادم حرج بلا ECC",
          en: "Pitfall: critical server without ECC",
        },
        body: {
          ar: "فساد صامت أخطر من انهيار ظاهر.",
          en: "Silent corruption is worse than a visible crash.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة أسرار بخروج مبكر",
          en: "Pitfall: early-exit secret comparison",
        },
        body: {
          ar: "التوقيت يسرب البادئة الصحيحة حرفًا حرفًا.",
          en: "Timing leaks the correct prefix character by character.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: طاقة جهد وتردد",
          en: "Exercise 1: voltage and frequency power",
        },
        prompt: {
          ar: "قارن طاقة عند جهد 1.0 وتردد 3GHz مقابل جهد 0.85 وتردد 2.4GHz بنفس النشاط والسعة.",
          en: "Compare power at 1.0V/3GHz versus 0.85V/2.4GHz with same activity and capacitance.",
        },
        requirements: {
          ar: ["نسبة طاقة واضحة.", "مقايضة أداء وطاقة معلنة."],
          en: ["Clear power ratio.", "Declared performance-energy trade-off."],
        },
        solution: {
          language: "python",
          code: "p1 = 1.0**2 * 3\np2 = 0.85**2 * 2.4\nprint(round(p1, 2), round(p2, 2), round(p2 / p1, 2))",
          explanation: {
            ar: "خفض جهد وتردد معًا يوفر طاقة كبيرة بأداء أقل.",
            en: "Lowering voltage and frequency together saves much power at less performance.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مقارنة ثابتة الزمن",
          en: "Exercise 2: constant-time comparison",
        },
        prompt: {
          ar: "اكتب مقارنة أسرار تفحص كل الأحرف دائمًا ولا تخرج مبكرًا.",
          en: "Write a secret comparison examining all characters always, never exiting early.",
        },
        requirements: {
          ar: ["تراكم فروق بلا تفرع مبكر.", "نتيجة صحيحة لحالتين."],
          en: [
            "Accumulate differences without early branch.",
            "Correct result for two cases.",
          ],
        },
        solution: {
          language: "python",
          code: "def equal(a, b):\n    diff = len(a) ^ len(b)\n    for x, y in zip(a, b):\n        diff |= ord(x) ^ ord(y)\n    return diff == 0\nprint(equal('s3cret', 's3cret'), equal('s3cret', 's3xxxx'))",
          explanation: {
            ar: "عمل ثابت مهما موضع الاختلاف يغلق قناة التوقيت.",
            en: "Constant work regardless of difference position closes the timing channel.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طاقة ديناميكية بمربع الجهد؛ خفضه أقوى رافعة.",
      "حرارة تخنق فالمستدام حكم الأداء العادل.",
      "ECC يصحح قلب بت ويمنع فسادًا صامتًا.",
      "قنوات جانبية وتخمين يجعلان الأمن معماريًا.",
    ],
    takeawaysEn: [
      "Dynamic power follows voltage squared; lowering it is the strongest lever.",
      "Heat throttles, so sustained performance is the fair verdict.",
      "ECC corrects bit flips and prevents silent corruption.",
      "Side channels and speculation make security architectural.",
    ],
    glossary: [
      {
        term: "Dynamic Power",
        termAr: "طاقة ديناميكية",
        definition: {
          ar: "طاقة تبديل ترانزستورات بنشاط وجهد وتردد.",
          en: "Transistor switching power by activity, voltage, frequency.",
        },
      },
      {
        term: "Throttling",
        termAr: "خنق حراري",
        definition: {
          ar: "خفض تردد لحماية الشريحة من حرارة زائدة.",
          en: "Frequency reduction protecting the chip from excess heat.",
        },
      },
      {
        term: "ECC",
        termAr: "تصحيح أخطاء",
        definition: {
          ar: "بتات فحص تصحح أخطاء ذاكرة وتكشفها.",
          en: "Check bits correcting and detecting memory errors.",
        },
      },
      {
        term: "Side Channel",
        termAr: "قناة جانبية",
        definition: {
          ar: "تسرب سر عبر توقيت أو طاقة أو مخبئية.",
          en: "Secret leakage through timing, power, or cache.",
        },
      },
      {
        term: "Speculative Execution",
        termAr: "تنفيذ تخميني",
        definition: {
          ar: "تنفيذ متوقع قبل حسم تفرع أو شرط.",
          en: "Executing predicted work before branch resolution.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def dynamic_power(activity, capacitance, voltage, frequency):\n    return activity * capacitance * voltage ** 2 * frequency\nprint(dynamic_power(0.5, 1e-9, 1.0, 3e9))\nprint(dynamic_power(0.5, 1e-9, 0.8, 3e9))",
    quiz: [
      {
        questionAr: "أقوى رافعة خفض طاقة ديناميكية؟",
        questionEn: "Strongest dynamic-power reduction lever?",
        optionsAr: [
          "لون الشريحة",
          "حجم الشاشة",
          "اسم المعالج",
          "خفض الجهد لمربعه في المعادلة",
        ],
        optionsEn: [
          "Chip color",
          "Screen size",
          "Processor name",
          "Lowering voltage, squared in the equation",
        ],
        answer: 3,
        explanationAr: "مربع الجهد يهيمن على العوامل.",
        explanationEn: "Voltage squared dominates factors.",
      },
      {
        questionAr: "ECC يصحح غالبًا؟",
        questionEn: "ECC typically corrects?",
        optionsAr: [
          "خطأ بت واحد ويكشف اثنين",
          "كل الأخطاء",
          "أخطاء قرص فقط",
          "أخطاء برمجة",
        ],
        optionsEn: [
          "One-bit error, detects two",
          "All errors",
          "Disk errors only",
          "Programming errors",
        ],
        answer: 0,
        explanationAr: "يمنع فسادًا صامتًا في خوادم حرجة.",
        explanationEn: "Prevents silent corruption in critical servers.",
      },
      {
        questionAr: "Spectre استغل؟",
        questionEn: "Spectre exploited?",
        optionsAr: [
          "كلمات مرور ضعيفة فقط",
          "تنفيذًا تخمينيًا وآثار مخبئية قابلة للقياس",
          "شاشة مكسورة",
          "قرصًا ممتلئًا",
        ],
        optionsEn: [
          "Only weak passwords",
          "Speculative execution and measurable cache traces",
          "Broken screen",
          "Full disk",
        ],
        answer: 1,
        explanationAr: "أداء بلا نموذج تهديد دين أمني.",
        explanationEn: "Performance without threat model is security debt.",
      },
      {
        questionAr: "مقارنة أسرار آمنة زمنيًا؟",
        questionEn: "Timing-safe secret comparison?",
        optionsAr: [
          "أسرع خروج عند اختلاف",
          "عشوائية",
          "ثابتة الزمن بلا خروج مبكر",
          "بقرص فقط",
        ],
        optionsEn: [
          "Fastest exit on difference",
          "Random",
          "Constant-time without early exit",
          "Disk only",
        ],
        answer: 2,
        explanationAr: "عمل ثابت لا يسرب موضع الاختلاف.",
        explanationEn: "Constant work leaks no difference position.",
      },
    ],
  },
  {
    slug: "capstone-design-mini-computer",
    titleAr:
      "المشروع الختامي: صمّم حاسوبك المصغر كاملًا (Capstone: Design a Mini Computer)",
    titleEn: "Capstone: Design Your Complete Mini Computer",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: صمّم وحاكِ حاسوبًا مصغرًا بمعالج وسجلات وALU وذاكرة ومخبئية ومقاطعات، ببرامج اختبار وقياس أداء وروبرك 100 نقطة وشهادة إتمام.",
    summaryEn:
      "A capstone gathering the whole course: design and simulate a miniature computer with processor, registers, ALU, memory, cache, and interrupts, with test programs, performance measurement, a 100-point rubric, and a completion certificate.",
    duration: "180 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
    prerequisitesAr: [
      "كل دروس الكورس: بيانات ودوائر ومعالج وذاكرة وأنوية ومسرّعات.",
    ],
    prerequisitesEn: [
      "All course lessons: data, circuits, processor, memory, cores, accelerators.",
    ],
    objectivesAr: [
      "تصميم ISA مصغرة بتعليمات وسجلات موثقة.",
      "محاكاة معالج بخطوات جلب وفك وتنفيذ وذاكرة.",
      "إضافة مخبئية ومقاطعة وقياس أثرهما.",
      "كتابة برامج اختبار جمع وحلقة ودالة ومصفوفة.",
      "تقييم تصميم بروبرك وقياس أداء وطاقة تقريبي.",
    ],
    objectivesEn: [
      "Design a miniature ISA with documented instructions and registers.",
      "Simulate a processor with fetch-decode-execute and memory.",
      "Add a cache and an interrupt and measure their effect.",
      "Write test programs: sum, loop, function, array.",
      "Evaluate the design with a rubric and approximate performance and energy.",
    ],
    explanationAr: [
      "مشروعك حاسوب مصغر محاكى بلغة Python: ISA من 8-12 تعليمة (تحميل فوري وذاكرة، جمع وطرح ومنطق، تفرع شرطي وقفز واستدعاء وعودة وإيقاف)، 8 سجلات، ذاكرة كلمات، ALU بأعلام، مخبئية مباشرة قابلة للقياس، ومقاطعة مؤقت أو لوحة مفاتيح بحفظ سياق.",
      "برامج اختبار إلزامية: جمع عددين، حلقة جمع مصفوفة، مضروب بدالة واستدعاء، وفرز أو بحث صغير. كل برنامج بمخرجات متوقعة وعدد تعليمات ودورات وإصابات مخبئية مقاسة، فالتصميم بلا قياس رأي.",
      "روبرك 100 نقطة: ISA وتوثيق 20، محاكاة صحيحة 25، مخبئية وقياس 15، مقاطعات وسياق 15، برامج اختبار 15، تقرير أداء ومقايضات 10. اجتياز بوابات الوحدات 60% والمشروع يفتح شهادة إتمام الكورس.",
    ],
    explanationEn: [
      "Your project is a Python-simulated miniature computer: an ISA of 8-12 instructions (immediate and memory load, add, subtract, logic, conditional branch, jump, call, return, halt), 8 registers, word memory, an ALU with flags, a measurable direct-mapped cache, and a timer or keyboard interrupt with context saving.",
      "Mandatory test programs: add two numbers, array-sum loop, factorial by function call, and a small sort or search. Each with expected output and measured instruction count, cycles, and cache hits—design without measurement is opinion.",
      "100-point rubric: ISA and documentation 20, correct simulation 25, cache and measurement 15, interrupts and context 15, test programs 15, performance and trade-off report 10. Passing 60% unit gates and the project unlocks the course completion certificate.",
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
            "(1) صنف معالج مصغر بسجلات وعداد برنامج. (2) ثمانية سجلات تبدأ صفرًا. (3) عداد برنامج يشير للتعليمة التالية. (4) حلقة جلب وتنفيذ حتى نهاية البرنامج. (5) فك التعليمة لعملية ومعاملين وتقدم العداد. (6) li تحميل فوري وadd جمع سجلين. (7) halt توقف التنفيذ. (8) أنشئ المعالج وشغّل برنامج جمع. (9) اطبع سجل النتيجة للتحقق.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) A miniature CPU class with registers and program counter. (2) Eight registers starting at zero. (3) Program counter points to the next instruction. (4) Fetch-execute loop until program end. (5) Decode operation and two operands, advance counter. (6) li loads immediate; add adds registers. (7) halt stops execution. (8) Create the CPU and run an addition program. (9) Print the result register to verify.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class MiniCPU:\n    def __init__(self):\n        self.regs = [0] * 8\n        self.pc = 0\n    def run(self, program):\n        while self.pc < len(program):\n            op, a, b = program[self.pc]\n            self.pc += 1\n            if op == 'li': self.regs[a] = b\n            elif op == 'add': self.regs[a] += self.regs[b]\n            elif op == 'halt': break\ncpu = MiniCPU()\ncpu.run([('li', 0, 7), ('li', 1, 5), ('add', 0, 1), ('halt', 0, 0)])\nprint('r0 =', cpu.regs[0])",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "r0 = 12",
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
          ar: "تصميم ISA وتوثيقها",
          en: "Designing and documenting the ISA",
        },
        paragraphs: {
          ar: [
            "وثّق كل تعليمة: اسم ومعاملات ومعنى وأعلام تتأثر ومثال. قرارات يجب تبريرها: عرض كلمة وسجلات، تعليمات ذاكرة منفصلة أم لا، أنماط عنونة، اتفاق استدعاء. ISA بسيطة منتظمة أسهل محاكاة وتحققًا من غنية متناقضة.",
            "اكتب مجمّعًا صغيرًا يحول نص تجميع لتعليمات مرمزة أو بنية داخلية، فيصبح كتابة برامج الاختبار ممتعة لا مؤلمة.",
          ],
          en: [
            "Document every instruction: name, operands, meaning, affected flags, and an example. Decisions to justify: word width and registers, separate memory instructions or not, addressing modes, calling convention. A simple regular ISA is easier to simulate and verify than a rich contradictory one.",
            "Write a tiny assembler converting assembly text to encoded instructions or internal structure, making test programs pleasant to write.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "isa = {'li': 'load immediate', 'add': 'add registers', 'ld': 'load memory', 'beq': 'branch if equal', 'halt': 'stop'}\nfor name, meaning in isa.items():\n    print(name, '-', meaning)",
          explanation: {
            ar: "جدول ISA موثق هو عقد مشروعك الأول.",
            en: "A documented ISA table is your project's first contract.",
          },
          expectedOutput:
            "li - load immediate\nadd - add registers\nld - load memory\nbeq - branch if equal\nhalt - stop",
        },
      },
      {
        title: {
          ar: "مخبئية ومقاطعة وقياس",
          en: "Cache, interrupt, and measurement",
        },
        paragraphs: {
          ar: [
            "أضف مخبئية مباشرة بين المعالج وذاكرة البيانات بعدّادات إصابة وإخطاء، وقارن برنامج مصفوفة تسلسليًا وعشوائيًا. أضف مقاطعة مؤقت كل N دورة تحفظ سياقًا وتزيد عدّادًا ثم تستأنف بشفافية، وبرهن أن البرنامج الرئيسي لا يفسد.",
            "تقرير قياس: تعليمات ودورات وCPI تقريبي وإصابات مخبئية وطاقة تقريبية بعدّ عمليات. قارن تصميمين على الأقل: بلا مخبئية ومعها، أو خطوات أحادية ومتداخلة مبسطة.",
          ],
          en: [
            "Add a direct-mapped cache between processor and data memory with hit/miss counters; compare sequential versus random array programs. Add a timer interrupt every N cycles saving context, incrementing a counter, and resuming transparently, proving the main program is uncorrupted.",
            "Measurement report: instructions, cycles, approximate CPI, cache hits, and rough energy by operation count. Compare at least two designs: without and with cache, or single-step versus simplified overlap.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "cache, hits, misses = {}, 0, 0\nfor addr in [0, 4, 8, 0, 64, 4]:\n    line = addr // 16\n    if line in cache: hits += 1\n    else:\n        misses += 1; cache[line] = True\nprint('hits', hits, 'misses', misses)",
          explanation: {
            ar: "قياس مخبئية مشروعك على نمط وصول معروف.",
            en: "Measuring your project cache on a known access pattern.",
          },
          expectedOutput: "hits 4 misses 2",
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي 100 نقطة",
            en: "Capstone rubric: 100 points",
          },
          headers: {
            ar: ["المعيار", "النقاط", "دليل الإنجاز"],
            en: ["Criterion", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: ["ISA موثقة ومبررة", "20", "جدول تعليمات وقرارات معللة"],
              cellsEn: [
                "Documented justified ISA",
                "20",
                "Instruction table and reasoned decisions",
              ],
            },
            {
              cellsAr: [
                "محاكاة معالج صحيحة",
                "25",
                "جلب وفك وتنفيذ وسجلات وذاكرة وأعلام",
              ],
              cellsEn: [
                "Correct processor simulation",
                "25",
                "Fetch-decode-execute, registers, memory, flags",
              ],
            },
            {
              cellsAr: [
                "مخبئية وقياس",
                "15",
                "عدّادات إصابة وإخطاء ومقارنة نمطي وصول",
              ],
              cellsEn: [
                "Cache and measurement",
                "15",
                "Hit/miss counters, two access patterns compared",
              ],
            },
            {
              cellsAr: [
                "مقاطعات وحفظ سياق",
                "15",
                "مقاطعة شفافة بلا إفساد برنامج رئيسي",
              ],
              cellsEn: [
                "Interrupts and context",
                "15",
                "Transparent interrupt, main program uncorrupted",
              ],
            },
            {
              cellsAr: [
                "برامج اختبار حدية",
                "15",
                "جمع وحلقة ودالة ومصفوفة بمخرجات متوقعة",
              ],
              cellsEn: [
                "Boundary test programs",
                "15",
                "Sum, loop, function, array with expected outputs",
              ],
            },
            {
              cellsAr: [
                "تقرير أداء ومقايضات",
                "10",
                "CPI واختناق أمدال وخطوة تالية معللة",
              ],
              cellsEn: [
                "Performance and trade-off report",
                "10",
                "CPI, Amdahl bottleneck, reasoned next step",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "برامج اختبار وتقرير مقايضات",
          en: "Test programs and trade-off report",
        },
        paragraphs: {
          ar: [
            "اختبارات حدية: تجاوز عدد، تفرع لا يُؤخذ ويُؤخذ، استدعاء متداخل، مصفوفة فارغة وعنصر واحد، مقاطعة أثناء حلقة. كل اختبار بمخرج متوقع مكتوب قبل التشغيل لا بعده.",
            "تقرير ختامي يجيب: ما مقايضات تصميمك؟ ماذا لو تضاعفت السجلات أو المخبئية؟ أين اختناقك بأمدال؟ وما خطوتك التالية: نظام تشغيل مصغر أم مترجم أم عتاد FPGA؟",
          ],
          en: [
            "Boundary tests: number overflow, branch taken and not taken, nested call, empty and single-element array, interrupt during a loop. Each test with expected output written before running, not after.",
            "Final report answers: what are your design trade-offs? What if registers or cache doubled? Where is your Amdahl bottleneck? What is your next step: miniature OS, compiler, or FPGA hardware?",
          ],
        },
        code: {
          language: "python",
          snippet:
            "tests = {'add': 12, 'factorial5': 120, 'array_sum': 100}\nfor name, expected in tests.items():\n    print(name, 'expected', expected)",
          explanation: {
            ar: "مخرجات متوقعة مكتوبة قبل تشغيل الاختبارات.",
            en: "Expected outputs written before running tests.",
          },
          expectedOutput:
            "add expected 12\nfactorial5 expected 120\narray_sum expected 100",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مشروع صغير كامل خير من ضخم ناقص",
            en: "Note: a small complete project beats a huge incomplete one",
          },
          body: {
            ar: "حاسوب مصغر يعمل ومقاس وموثق إنجاز مهني حقيقي؛ وسّعه بعد إكماله لا قبله.",
            en: "A working, measured, documented miniature computer is a real professional achievement; extend it after completing it, not before.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ISA بلا توثيق",
          en: "Pitfall: undocumented ISA",
        },
        body: {
          ar: "قرارات غير مكتوبة تتناقض أثناء المحاكاة والاختبار.",
          en: "Unwritten decisions contradict during simulation and testing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار بلا مخرج متوقع",
          en: "Pitfall: tests without expected output",
        },
        body: {
          ar: "لا تعرف إن نجحت أم صادفت رقمًا معقولًا.",
          en: "You cannot tell success from a plausible-looking number.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقاطعة تفسد سياقًا",
          en: "Pitfall: interrupt corrupting context",
        },
        body: {
          ar: "حفظ واستعادة كاملان أو لا مقاطعة آمنة.",
          en: "Full save and restore or no safe interrupt.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: وسّع المعالج المصغر",
          en: "Exercise 1: extend the miniature CPU",
        },
        prompt: {
          ar: "أضف تعليمتي sub وbeq لحلقة عد تنازلي من 5 إلى 0 واطبع كل قيمة.",
          en: "Add sub and beq instructions for a countdown loop from 5 to 0, printing each value.",
        },
        requirements: {
          ar: ["تفرع عند الصفر ينهي الحلقة.", "مخرج متوقع مكتوب قبل التشغيل."],
          en: [
            "Branch on zero ends the loop.",
            "Expected output written before running.",
          ],
        },
        solution: {
          language: "python",
          code: "n = 5\nwhile True:\n    print(n)\n    n -= 1\n    if n == 0:\n        print(0)\n        break",
          explanation: {
            ar: "منطق الحلقة الذي تنفذه تعليماتك الجديدة.",
            en: "Loop logic your new instructions execute.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تقرير قياس مصغر",
          en: "Exercise 2: miniature measurement report",
        },
        prompt: {
          ar: "احسب تعليمات ودورات وCPI لبرنامج مصفوفة بلا مخبئية ومعها بعقوبة إخطاء معطاة.",
          en: "Compute instructions, cycles, and CPI for an array program without and with cache given a miss penalty.",
        },
        requirements: {
          ar: ["افتراضات معلنة بالأرقام.", "مقارنة تسريع صريحة."],
          en: [
            "Assumptions stated in numbers.",
            "Explicit speedup comparison.",
          ],
        },
        solution: {
          language: "python",
          code: "instructions = 1000\nmisses_no_cache, misses_cache, penalty = 200, 20, 50\nbase = instructions + misses_no_cache * penalty\ncached = instructions + misses_cache * penalty\nprint(base, cached, round(base / cached, 2))",
          explanation: {
            ar: "المخبئية تختصر دورات الانتظار فيتضاعف الأداء.",
            en: "Cache cuts waiting cycles, multiplying performance.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حاسوب مصغر كامل يجمع طبقات الكورس كلها.",
      "ISA موثقة ومحاكاة مقاسة واختبارات حدية.",
      "مخبئية ومقاطعة بقياس أثر لا بانطباع.",
      "روبرك 100 وبوابات 60% وشهادة إتمام.",
    ],
    takeawaysEn: [
      "A complete miniature computer gathers all course layers.",
      "Documented ISA, measured simulation, boundary tests.",
      "Cache and interrupt with measured effect, not impression.",
      "100-point rubric, 60% gates, and completion certificate.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "مشروع ختامي",
        definition: {
          ar: "مشروع جامع يثبت إتقان الكورس كله.",
          en: "Integrative project proving whole-course mastery.",
        },
      },
      {
        term: "Rubric",
        termAr: "روبرك تقييم",
        definition: {
          ar: "معايير ونقاط معلنة قبل التقييم.",
          en: "Criteria and points declared before evaluation.",
        },
      },
      {
        term: "Assembler",
        termAr: "مجمّع",
        definition: {
          ar: "يحوّل نص تجميع إلى تعليمات مرمزة.",
          en: "Converts assembly text to encoded instructions.",
        },
      },
      {
        term: "Trade-off",
        termAr: "مقايضة",
        definition: {
          ar: "مكسب مقابل كلفة في تصميم هندسي.",
          en: "Gain against cost in engineering design.",
        },
      },
      {
        term: "Certificate",
        termAr: "شهادة إتمام",
        definition: {
          ar: "إثبات اجتياز بوابات ومشروع الكورس.",
          en: "Proof of passing course gates and project.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class MiniCPU:\n    def __init__(self):\n        self.regs = [0] * 8\n        self.pc = 0\n    def run(self, program):\n        while self.pc < len(program):\n            op, a, b = program[self.pc]\n            self.pc += 1\n            if op == 'li': self.regs[a] = b\n            elif op == 'add': self.regs[a] += self.regs[b]\n            elif op == 'halt': break\ncpu = MiniCPU()\ncpu.run([('li', 0, 7), ('li', 1, 5), ('add', 0, 1), ('halt', 0, 0)])\nprint('r0 =', cpu.regs[0])",
    quiz: [
      {
        questionAr: "أول خطوة مشروع حاسوب مصغر؟",
        questionEn: "First step of a miniature computer project?",
        optionsAr: [
          "توثيق ISA وقراراتها قبل المحاكاة",
          "شراء عتاد غالٍ",
          "كتابة اختبارات بلا تصميم",
          "تجاهل الذاكرة",
        ],
        optionsEn: [
          "Document the ISA and its decisions before simulating",
          "Buy expensive hardware",
          "Write tests without design",
          "Ignore memory",
        ],
        answer: 0,
        explanationAr: "العقد الموثق يمنع تناقض التنفيذ.",
        explanationEn:
          "A documented contract prevents implementation contradiction.",
      },
      {
        questionAr: "برهان صحة المحاكاة؟",
        questionEn: "Proof of simulation correctness?",
        optionsAr: [
          "تشغيل واحد بلا مقارنة",
          "برامج اختبار حدية بمخرجات متوقعة مسبقًا",
          "رأي المصمم",
          "سرعة الكود",
        ],
        optionsEn: [
          "One run without comparison",
          "Boundary test programs with pre-written expected outputs",
          "Designer's opinion",
          "Code speed",
        ],
        answer: 1,
        explanationAr: "المخرج المتوقع قبل التشغيل هو الحكم.",
        explanationEn: "Expected output before running is the judge.",
      },
      {
        questionAr: "قياس مخبئية المشروع يثبت؟",
        questionEn: "Project cache measurement proves?",
        optionsAr: [
          "لون التصميم",
          "حجم الشاشة",
          "أثر المحلية بعدّادات إصابة وإخطاء حقيقية",
          "اسم المشروع",
        ],
        optionsEn: [
          "Design color",
          "Screen size",
          "Locality effect with real hit/miss counters",
          "Project name",
        ],
        answer: 2,
        explanationAr: "قياس لا انطباع في الهندسة.",
        explanationEn: "Measurement, not impression, in engineering.",
      },
      {
        questionAr: "خطوة تالية طبيعية بعد المشروع؟",
        questionEn: "Natural next step after the project?",
        optionsAr: [
          "نسيان الأساسيات",
          "إلغاء الاختبارات",
          "تجاهل الأداء",
          "نظام تشغيل مصغر أو مترجم أو FPGA بحسب هدفك",
        ],
        optionsEn: [
          "Forget foundations",
          "Cancel tests",
          "Ignore performance",
          "Miniature OS, compiler, or FPGA by your goal",
        ],
        answer: 3,
        explanationAr: "الأساس المتين يحمل تخصصات كثيرة.",
        explanationEn: "Solid foundations carry many specializations.",
      },
    ],
  },
];
