import type { CourseLesson } from "@/data/course-types";

export const archUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "pipelining-hazards",
    titleAr: "خط الأنابيب والمخاطر (Pipelining & Hazards)",
    titleEn: "Pipelining and Hazards",
    summaryAr:
      "سر المعالجات الحديثة: تنفيذ مراحل تعليمات مختلفة معًا كخط إنتاج. ستفهم المراحل الخمس ومخاطر البيانات والتحكم والبنية، والتوجيه والتوقف والتنبؤ بالتفرع.",
    summaryEn:
      "The modern processor's secret: overlapping stages of different instructions like a production line. You will understand the five stages, data, control, and structural hazards, forwarding, stalls, and branch prediction.",
    duration: "100 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
    prerequisitesAr: ["مسار البيانات ووحدة التحكم من الدرس السابق."],
    prerequisitesEn: ["Datapath and control from the previous lesson."],
    objectivesAr: [
      "شرح مراحل خط الأنابيب الخمس ومكسب الإنتاجية.",
      "كشف مخاطر البيانات RAW وعلاجها بالتوجيه.",
      "شرح خطر التحكم والتنبؤ بالتفرع.",
      "التمييز بين زمن الاستجابة والإنتاجية.",
      "حساب تسريع خط أنابيب مع توقفات.",
    ],
    objectivesEn: [
      "Explain five pipeline stages and throughput gain.",
      "Detect RAW data hazards and fix by forwarding.",
      "Explain control hazards and branch prediction.",
      "Distinguish latency from throughput.",
      "Compute pipeline speedup with stalls.",
    ],
    explanationAr: [
      "خط الأنابيب (Pipelining) يقسم تنفيذ التعليمة مراحل: جلب وفك وقراءة سجلات وتنفيذ وذاكرة وكتابة راجعة، ويشغّل كل مرحلة بتعليمة مختلفة معًا. زمن تعليمة واحدة لا يقصر بل قد يطول، لكن إنتاجية (Throughput) تعليمة كل دورة تقريبًا تتحقق، كمصنع يخرج سيارة كل ساعة وإن استغرقت الواحدة أيامًا.",
      "المخاطر (Hazards) تعيق التداخل: بيانات حين تحتاج تعليمة نتيجة سابقتها لم تُكتب بعد (RAW)، وتحكم حين لا نعرف وجهة تفرع، وبنية حين تتنافس تعليمات على مورد واحد. الحلول: توجيه (Forwarding) يمرر النتيجة مباشرة، وتوقف (Stall) فقاعات انتظار، وتنبؤ بالتفرع يخمّن الوجهة ويصحح عند الخطأ.",
      "التنبؤ الحديث دقيق فوق 95% بسجلات تاريخ تفرعات، لكن خطأ التنبؤ يكلف تفريغ مراحل كثيرة، وفتح باب هجمات قنوات جانبية كSpectre سنراها في الأمن. عمق الخط مقايضة بين تردد وكلفة خطأ وطاقة.",
    ],
    explanationEn: [
      "Pipelining splits instruction execution into stages—fetch, decode, register read, execute, memory, write-back—and runs each stage on a different instruction simultaneously. One instruction's latency does not shrink and may grow, but throughput of nearly one instruction per cycle is achieved, like a factory outputting a car hourly though each takes days.",
      "Hazards impede overlap: data hazards when an instruction needs a predecessor's unwritten result (RAW), control hazards when a branch target is unknown, structural hazards when instructions contend for one resource. Fixes: forwarding passes results directly, stalls insert waiting bubbles, and branch prediction guesses the target and corrects on error.",
      "Modern prediction exceeds 95% accuracy with branch-history tables, but misprediction costs flushing many stages and opened side-channel attacks like Spectre, seen in the security lesson. Pipeline depth trades frequency against mispredict cost and energy.",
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
            "(1) مراحل الخط الخمس بأسمائها المختصرة. (2) خمس دورات زمنية للعرض. (3) في كل دورة تعليمات مختلفة في مراحل مختلفة. (4) اطبع نشاط كل دورة لترى التداخل.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) The five pipeline stages by abbreviation. (2) Five cycles to display. (3) Each cycle has different instructions in different stages. (4) Print each cycle's activity to see overlap.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "stages = ['IF', 'ID', 'EX', 'MEM', 'WB']\nfor cycle in range(5):\n    active = [f'I{cycle - s + 1}:{stages[s]}' for s in range(5) if 0 <= cycle - s < 3]\n    print('cycle', cycle + 1, active)",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput:
            "cycle 1 ['I1:IF']\ncycle 2 ['I2:IF', 'I1:ID']\ncycle 3 ['I3:IF', 'I2:ID', 'I1:EX']\ncycle 4 ['I3:ID', 'I2:EX', 'I1:MEM']\ncycle 5 ['I3:EX', 'I2:MEM', 'I1:WB']",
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
          ar: "مخاطر البيانات والتوجيه",
          en: "Data hazards and forwarding",
        },
        paragraphs: {
          ar: [
            "add a0 ثم sub تستخدم a0 فورًا: النتيجة في ALU قبل كتابتها سجلًا بدورتين. التوجيه يمررها من مخرج ALU إلى مدخله مباشرة فيلغي الانتظار. خطر التحميل والاستخدام أصعب: قيمة الذاكرة تصل متأخرة فيلزم توقف دورة واحدة غالبًا.",
            "المترجم يعيد جدولة تعليمات مستقلة بين المنتج والمستهلك ليملأ الفقاعات بعمل مفيد، وهو تحسين لا يغير المعنى.",
          ],
          en: [
            "add a0 then sub using a0 immediately: the result sits in the ALU two cycles before register write. Forwarding passes it from ALU output to input directly, eliminating the wait. Load-use hazard is harder: the memory value arrives late, usually forcing a one-cycle stall.",
            "Compilers reschedule independent instructions between producer and consumer to fill bubbles with useful work, a meaning-preserving optimization.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "program = ['add a0, a1, a2', 'sub a3, a0, a4', 'or a5, a6, a7']\nfor i, ins in enumerate(program):\n    print(i, ins, '<- uses a0' if 'a0' in ins.split(',')[1] else '')",
          explanation: {
            ar: "تعليمة تستهلك نتيجة سابقتها فورًا خطر بيانات.",
            en: "An instruction consuming its predecessor's result is a data hazard.",
          },
          expectedOutput:
            "0 add a0, a1, a2 \n1 sub a3, a0, a4 <- uses a0\n2 or a5, a6, a7 ",
        },
      },
      {
        title: {
          ar: "خطر التحكم والتنبؤ بالتفرع",
          en: "Control hazards and branch prediction",
        },
        paragraphs: {
          ar: [
            "عند تفرع لا نعرف التعليمة التالية حتى يُحسم الشرط بعد مراحل، فيتوقف الجلب أو يخمّن. متنبئ بسيط يفترض عدم القفز للخلف؟ بل الحلقات تقفز غالبًا. متنبئات بمحاسبة مشبعة وجداول تاريخ تتعلم نمط كل تفرع فتصيب غالبًا.",
            "عند خطأ التنبؤ تُفرَّغ التعليمات الخاطئة من الخط وتضيع دورات. لهذا كود متوقع التفرعات (بلا فروع عشوائية على بيانات) أسرع بكثير في معالجة المصفوفات.",
          ],
          en: [
            "At a branch the next instruction is unknown until the condition resolves stages later, so fetch stalls or guesses. A simple predictor assumes not-taken, but loops usually jump back. Saturating-counter predictors with history tables learn each branch's pattern and usually hit.",
            "On misprediction wrong-path instructions flush from the pipeline, wasting cycles. Hence predictable-branch code, without random data-dependent branches, is far faster in array processing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "history = [1, 1, 1, 1, 0, 1, 1, 1]\ncorrect = sum(1 for h in history if h == 1)\nprint('predict taken accuracy:', correct, '/', len(history))",
          explanation: {
            ar: "تنبؤ «يُؤخذ دائمًا» يصيب في حلقة غالبة القفز.",
            en: "Predict-always-taken hits in a mostly-jumping loop.",
          },
          expectedOutput: "predict taken accuracy: 7 / 8",
        },
        table: {
          title: {
            ar: "قرار: أي علاج خطر؟",
            en: "Decision: which hazard remedy?",
          },
          headers: {
            ar: ["الخطر", "العلاج", "الكلفة"],
            en: ["Hazard", "Remedy", "Cost"],
          },
          rows: [
            {
              cellsAr: ["بيانات ALU فورية", "توجيه", "مسارات ومضاعفات إضافية"],
              cellsEn: [
                "Immediate ALU data",
                "Forwarding",
                "Extra paths and muxes",
              ],
            },
            {
              cellsAr: [
                "تحميل ثم استخدام",
                "توقف دورة أو إعادة جدولة",
                "فقاعة أو تعقيد مترجم",
              ],
              cellsEn: [
                "Load then use",
                "One-cycle stall or reschedule",
                "Bubble or compiler complexity",
              ],
            },
            {
              cellsAr: ["تفرع مجهول الوجهة", "تنبؤ بالتفرع", "تفريغ عند الخطأ"],
              cellsEn: [
                "Unknown branch target",
                "Branch prediction",
                "Flush on error",
              ],
            },
            {
              cellsAr: [
                "تنافس مورد واحد",
                "تكرار المورد أو توقف",
                "مساحة وطاقة أو فقاعات",
              ],
              cellsEn: [
                "Single-resource contention",
                "Duplicate resource or stall",
                "Area/energy or bubbles",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الإنتاجية لا زمن الاستجابة",
          en: "Throughput, not latency",
        },
        paragraphs: {
          ar: [
            "خط من 5 مراحل لتنفيذ 100 تعليمة يحتاج نحو 104 دورات لا 500، تسريع يقارب 5. لكن تعليمة واحدة ما تزال 5 دورات. الخلط بينهما يفسد قرارات: الخوادم تريد إنتاجية، والزمن الحقيقي يريد استجابة.",
            "التنفيذ فائق التدرج (Superscalar) يصدر تعليمات عدة كل دورة بخطوط متوازية، وخارج الترتيب (Out-of-Order) يعيد جدولة حول التوقفات. كلها امتدادات لفكرة التداخل نفسها بكلفة تعقيد وطاقة.",
          ],
          en: [
            "A 5-stage pipeline executing 100 instructions needs about 104 cycles, not 500—nearly 5× speedup. But one instruction still takes 5 cycles. Confusing the two corrupts decisions: servers want throughput, real-time wants latency.",
            "Superscalar execution issues several instructions per cycle on parallel pipelines; out-of-order reschedules around stalls. All extend the same overlap idea at complexity and energy cost.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "n, stages = 100, 5\nsingle = n * stages\npipelined = stages + n - 1\nprint(single, pipelined, round(single / pipelined, 2))",
          explanation: {
            ar: "مقارنة دورات بلا خط ومعه لمئة تعليمة.",
            en: "Cycle comparison without and with pipelining for 100 instructions.",
          },
          expectedOutput: "500 104 4.81",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الخط لا يسرّع تعليمة واحدة",
            en: "Note: pipelining does not speed one instruction",
          },
          body: {
            ar: "يسرّع تيار التعليمات كله؛ زمن الواحدة ثابت أو أطول قليلًا.",
            en: "It speeds the instruction stream; one instruction's time is fixed or slightly longer.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خط أعمق دائمًا أسرع",
          en: "Pitfall: deeper pipeline always faster",
        },
        body: {
          ar: "كلفة خطأ التنبؤ والطاقة تلتهم مكسب التردد.",
          en: "Mispredict cost and energy eat frequency gains.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل خطر التحميل والاستخدام",
          en: "Pitfall: ignoring load-use hazard",
        },
        body: {
          ar: "قيمة الذاكرة متأخرة حتى مع التوجيه غالبًا.",
          en: "Memory values are late even with forwarding, usually.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فروع عشوائية على بيانات",
          en: "Pitfall: random data-dependent branches",
        },
        body: {
          ar: "تنبؤ فاشل وتفريغ متكرر يبطئ الحلقات الساخنة.",
          en: "Failed prediction and repeated flushes slow hot loops.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حساب تسريع",
          en: "Exercise 1: speedup computation",
        },
        prompt: {
          ar: "احسب دورات وتسريع خط 5 مراحل لـ1000 تعليمة مع توقف كل 10 تعليمات دورة.",
          en: "Compute cycles and speedup of a 5-stage pipeline for 1000 instructions stalling one cycle per 10 instructions.",
        },
        requirements: {
          ar: ["دورات مثالية زائد توقفات.", "قارن بأحادي الدورة."],
          en: ["Ideal cycles plus stalls.", "Compare with single-cycle."],
        },
        solution: {
          language: "python",
          code: "n = 1000\nideal = 5 + n - 1\nstalled = ideal + n // 10\nprint(ideal, stalled, round(5 * n / stalled, 2))",
          explanation: {
            ar: "التوقفات تخصم من التسريع المثالي بوضوح.",
            en: "Stalls clearly deduct from ideal speedup.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: متنبئ مشبع",
          en: "Exercise 2: saturating predictor",
        },
        prompt: {
          ar: "حاكِ متنبئ عدّاد ثنائي البت على نمط تفرع متكرر وقس دقته.",
          en: "Simulate a 2-bit saturating-counter predictor on a repeating branch pattern and measure accuracy.",
        },
        requirements: {
          ar: ["عدّاد 0-3 يتنبأ بالأخذ عند 2 فأعلى.", "نمط فيه استثناء دوري."],
          en: [
            "Counter 0-3 predicts taken at 2 or above.",
            "Pattern with a periodic exception.",
          ],
        },
        solution: {
          language: "python",
          code: "counter, correct = 1, 0\npattern = [1, 1, 1, 0] * 5\nfor taken in pattern:\n    pred = 1 if counter >= 2 else 0\n    correct += pred == taken\n    counter = min(3, counter + 1) if taken else max(0, counter - 1)\nprint(correct, '/', len(pattern))",
          explanation: {
            ar: "العدّاد المشبع يتحمل استثناءً دون قلب التنبؤ.",
            en: "Saturating counter tolerates an exception without flipping prediction.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خط الأنابيب تداخل مراحل لا تقصير تعليمة.",
      "المخاطر بيانات وتحكم وبنية ولكل علاج.",
      "التوجيه يلغي انتظار نتائج ALU غالبًا.",
      "التنبؤ بالتفرع دقيق وخطؤه مكلف.",
    ],
    takeawaysEn: [
      "Pipelining overlaps stages, not shortens one instruction.",
      "Hazards are data, control, structural—each with a remedy.",
      "Forwarding usually eliminates ALU-result waits.",
      "Branch prediction is accurate; its errors are costly.",
    ],
    glossary: [
      {
        term: "Pipelining",
        termAr: "خط أنابيب",
        definition: {
          ar: "تداخل مراحل تعليمات مختلفة معًا.",
          en: "Overlapping stages of different instructions.",
        },
      },
      {
        term: "Hazard",
        termAr: "خطر خط أنابيب",
        definition: {
          ar: "ما يعيق التداخل السليم للمراحل.",
          en: "What impedes proper stage overlap.",
        },
      },
      {
        term: "Forwarding",
        termAr: "توجيه",
        definition: {
          ar: "تمرير نتيجة مباشرة قبل كتابتها سجلًا.",
          en: "Passing a result directly before register write.",
        },
      },
      {
        term: "Stall",
        termAr: "توقف",
        definition: {
          ar: "فقاعة انتظار في خط الأنابيب.",
          en: "Waiting bubble in the pipeline.",
        },
      },
      {
        term: "Branch Prediction",
        termAr: "تنبؤ بالتفرع",
        definition: {
          ar: "تخمين وجهة التفرع قبل حسمه.",
          en: "Guessing branch direction before resolution.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "stages = ['IF', 'ID', 'EX', 'MEM', 'WB']\nfor cycle in range(5):\n    active = [f'I{cycle - s + 1}:{stages[s]}' for s in range(5) if 0 <= cycle - s < 3]\n    print('cycle', cycle + 1, active)",
    quiz: [
      {
        questionAr: "خط الأنابيب يحسّن أساسًا؟",
        questionEn: "Pipelining mainly improves?",
        optionsAr: [
          "حجم الذاكرة",
          "دقة الأعداد",
          "سرعة القرص",
          "الإنتاجية لا زمن تعليمة واحدة",
        ],
        optionsEn: [
          "Memory size",
          "Number precision",
          "Disk speed",
          "Throughput, not one instruction's latency",
        ],
        answer: 3,
        explanationAr: "تعليمات تخرج كل دورة وإن طالت رحلة الواحدة.",
        explanationEn:
          "Instructions exit each cycle though each journey is long.",
      },
      {
        questionAr: "خطر RAW يعني؟",
        questionEn: "RAW hazard means?",
        optionsAr: [
          "قراءة قيمة لم تُكتب بعد من تعليمة سابقة",
          "كتابة فوق كتابة",
          "قراءة بعد قراءة",
          "تفرع خاطئ",
        ],
        optionsEn: [
          "Reading a value not yet written by a previous instruction",
          "Write after write",
          "Read after read",
          "Wrong branch",
        ],
        answer: 0,
        explanationAr: "المستهلك يسبق اكتمال المنتج.",
        explanationEn: "Consumer outruns producer completion.",
      },
      {
        questionAr: "التوجيه يفعل؟",
        questionEn: "Forwarding does?",
        optionsAr: [
          "يزيد الذاكرة",
          "يمرر نتيجة ALU مباشرة لمدخل تعليمة تالية",
          "يوقف الساعة",
          "يمسح السجلات",
        ],
        optionsEn: [
          "Adds memory",
          "Passes ALU result directly to a following instruction's input",
          "Stops the clock",
          "Clears registers",
        ],
        answer: 1,
        explanationAr: "يلغي انتظار الكتابة الراجعة.",
        explanationEn: "Eliminates write-back waiting.",
      },
      {
        questionAr: "كلفة خطأ تنبؤ التفرع؟",
        questionEn: "Branch misprediction cost?",
        optionsAr: [
          "لا شيء",
          "زيادة ذاكرة",
          "تفريغ تعليمات خاطئة من الخط وضياع دورات",
          "إطفاء الشاشة",
        ],
        optionsEn: [
          "Nothing",
          "More memory",
          "Flushing wrong-path instructions and losing cycles",
          "Screen off",
        ],
        answer: 2,
        explanationAr: "أعمق خط يعني تفريغًا أكبر.",
        explanationEn: "Deeper pipeline means larger flush.",
      },
    ],
  },
  {
    slug: "performance-cpi-amdahl",
    titleAr: "قياس الأداء: معادلة CPI وقانون أمدال (Performance, CPI & Amdahl)",
    titleEn: "Performance Measurement: CPI Equation and Amdahl's Law",
    summaryAr:
      "كيف تقارن معالجين بعدل؟ بمعادلة الأداء الكاملة وقياسات حقيقية لا تردد تسويقي. ستتقن CPI وزمن التنفيذ وقانون أمدال وقياس الاختناقات قبل تحسينها.",
    summaryEn:
      "How do you compare processors fairly? With the full performance equation and real measurements, not marketing frequency. You will master CPI, execution time, Amdahl's law, and measuring bottlenecks before optimizing.",
    duration: "90 دقيقة",
    source: "http://csapp.cs.cmu.edu/",
    prerequisitesAr: ["خط الأنابيب ومراحله من الدرس السابق."],
    prerequisitesEn: ["Pipelining and its stages from the previous lesson."],
    objectivesAr: [
      "تطبيق معادلة زمن التنفيذ بعواملها الثلاثة.",
      "حساب CPI متوسط من مزيج تعليمات.",
      "تطبيق قانون أمدال على تحسين جزئي.",
      "التمييز بين قياس عادل وتسويق مضلل.",
      "تحديد اختناق بقياس قبل تحسين.",
    ],
    objectivesEn: [
      "Apply the three-factor execution-time equation.",
      "Compute average CPI from an instruction mix.",
      "Apply Amdahl's law to partial improvement.",
      "Distinguish fair measurement from misleading marketing.",
      "Locate a bottleneck by measuring before optimizing.",
    ],
    explanationAr: [
      "زمن التنفيذ = عدد التعليمات × دورات لكل تعليمة (CPI) × زمن الدورة. المترجم والخوارزمية يحددان عدد التعليمات، والمعمارية وخط الأنابيب يحددان CPI، والتقنية والتردد يحددان زمن الدورة. مقارنة تردد وحده كذب تسويقي: معالج أبطأ ترددًا بـCPI أقل قد يفوز.",
      "CPI مثالي لخط أنابيب بسيط 1، والتوقفات وأخطاء التنبؤ وانتظار الذاكرة ترفعه. فائق التدرج قد ينزل تحت 1 بإصدار تعليمات عدة كل دورة. مزيج التعليمات يزن CPI كل نوع بنسبته.",
      "قانون أمدال (Amdahl's Law): تسريع جزء نسبته f من الزمن بمعامل s يعطي تسريعًا كليًا 1/((1-f)+f/s). تحسين 10% من الزمن لا يتجاوز 1.11 ضعف مهما كان التحسين، لذا حسّن الاختناق الأكبر أولًا وقِس قبل أن تحسّن.",
    ],
    explanationEn: [
      "Execution time = instruction count × cycles per instruction (CPI) × cycle time. Compiler and algorithm set instruction count; architecture and pipelining set CPI; technology and frequency set cycle time. Comparing frequency alone is marketing deception: a slower-clocked processor with lower CPI can win.",
      "Ideal simple-pipeline CPI is 1; stalls, mispredictions, and memory waits raise it. Superscalar can go below 1 issuing several instructions per cycle. Instruction mix weights each type's CPI by its share.",
      "Amdahl's law: speeding a fraction f of time by factor s gives overall speedup 1/((1-f)+f/s). Improving 10% of time never exceeds 1.11× however great the improvement, so optimize the biggest bottleneck first and measure before optimizing.",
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
            "(1) ثلاثة مليارات تعليمة في البرنامج. (2) متوسط دورة ونصف لكل تعليمة مع توقفات. (3) زمن الدورة 0.4 نانوثانية أي 2.5 غيغاهرتز. (4) المعادلة الكاملة تعطي زمن التنفيذ بالثواني. (5) اطبع النتيجة للتحقق.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Three billion instructions in the program. (2) Average 1.5 cycles per instruction with stalls. (3) Cycle time 0.4 ns, i.e. 2.5 GHz. (4) The full equation gives execution time in seconds. (5) Print the result to verify.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "instructions = 3_000_000_000\ncpi = 1.5\ncycle_ns = 0.4\ntime_s = instructions * cpi * cycle_ns / 1e9\nprint('time seconds:', time_s)",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput: "time seconds: 1.8",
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
          ar: "CPI من مزيج التعليمات",
          en: "CPI from instruction mix",
        },
        paragraphs: {
          ar: [
            "برنامج 50% حساب CPI=1 و30% تحميل CPI=3 بانتظار ذاكرة و20% تفرع CPI=2 بخطأ تنبؤ: المتوسط 0.5+0.9+0.4=1.8. تقليل التحميلات أو تحسين المخبئية يخفض المتوسط أكثر من تسريع الحساب أصلًا السريع.",
            "عدّادات أداء العتاد (Performance Counters) تقيس دورات وتوقفات وأخطاء مخبئية وتنبؤ في برنامجك الحقيقي، وهي بداية أي تحسين جاد.",
          ],
          en: [
            "A program 50% arithmetic CPI=1, 30% loads CPI=3 with memory wait, 20% branches CPI=2 with misprediction: average 0.5+0.9+0.4=1.8. Reducing loads or improving cache lowers the average more than speeding already-fast arithmetic.",
            "Hardware performance counters measure cycles, stalls, cache and prediction misses in your real program—the start of any serious optimization.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "mix = [(0.5, 1), (0.3, 3), (0.2, 2)]\ncpi = sum(share * c for share, c in mix)\nprint('average CPI:', cpi)",
          explanation: {
            ar: "متوسط مرجح لدورات كل نوع تعليمة.",
            en: "Weighted average of cycles per instruction type.",
          },
          expectedOutput: "average CPI: 1.7999999999999998",
        },
      },
      {
        title: {
          ar: "قانون أمدال بلا رحمة",
          en: "Amdahl's law without mercy",
        },
        paragraphs: {
          ar: [
            "جزء 60% من الزمن سُرّع 4 أضعاف: التسريع الكلي 1/(0.4+0.15)=1.82 لا 4. الجزء غير المحسّن يصبح الاختناق الجديد حتمًا. في التوازي، جزء تسلسلي 5% يحد التسريع عند 20 ضعفًا مهما زادت الأنوية.",
            "الدرس الإداري: قِس توزيع الزمن، حسّن الأكبر، أعد القياس. تحسينات عمياء لجزء صغير هدر هندسي مهما بدت أنيقة.",
          ],
          en: [
            "A 60%-of-time part sped 4×: overall 1/(0.4+0.15)=1.82, not 4. The unimproved part inevitably becomes the new bottleneck. In parallelism, a 5% serial part caps speedup at 20× however many cores.",
            "The management lesson: measure time distribution, improve the largest, remeasure. Blind improvements to a small part are engineering waste however elegant.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def amdahl(f, s):\n    return 1 / ((1 - f) + f / s)\nprint(round(amdahl(0.6, 4), 2), round(amdahl(0.1, 100), 2), round(amdahl(0.95, 8), 2))",
          explanation: {
            ar: "تسريعات كلية لثلاثة سيناريوهات تحسين جزئي.",
            en: "Overall speedups for three partial-improvement scenarios.",
          },
          expectedOutput: "1.82 1.11 5.93",
        },
        table: {
          title: {
            ar: "قرار: أي عامل تحسّن؟",
            en: "Decision: which factor to improve?",
          },
          headers: {
            ar: ["العامل", "أداة تحسينه", "مثال"],
            en: ["Factor", "Improvement tool", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "عدد التعليمات",
                "خوارزمية ومترجم أفضل",
                "بحث ثنائي بدل خطي",
              ],
              cellsEn: [
                "Instruction count",
                "Better algorithm and compiler",
                "Binary instead of linear search",
              ],
            },
            {
              cellsAr: ["CPI", "مخبئية وتنبؤ وتوجيه", "تقليل توقفات الذاكرة"],
              cellsEn: [
                "CPI",
                "Cache, prediction, forwarding",
                "Reducing memory stalls",
              ],
            },
            {
              cellsAr: [
                "زمن الدورة",
                "تقنية تصنيع وخط أعمق",
                "عقدة أصغر وتردد أعلى",
              ],
              cellsEn: [
                "Cycle time",
                "Manufacturing node, deeper pipeline",
                "Smaller node, higher frequency",
              ],
            },
            {
              cellsAr: [
                "الجزء الأكبر زمنيًا",
                "قياس ثم تحسين مركز",
                "أمدال يحكم الأولوية",
              ],
              cellsEn: [
                "Largest time fraction",
                "Measure then focused improvement",
                "Amdahl governs priority",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قياس عادل واختناقات",
          en: "Fair measurement and bottlenecks",
        },
        paragraphs: {
          ar: [
            "قياس عادل: نفس عبء عمل واقعي، تكرار وإحماء مخبئية، وسيط لا أفضل محاولة، وطاقة وزمن معًا. اختبارات معيارية (Benchmarks) كSPEC تمثل أعباء حقيقية لكنها تُستغل تسويقيًا إن اختيرت انتقائيًا.",
            "ملف تعريف (Profiling) برنامجك يرتب الدوال بزمنها؛ غالبًا 10% من الشيفرة تستهلك 90% من الزمن. هناك يبدأ التحسين وهناك فقط.",
          ],
          en: [
            "Fair measurement: same realistic workload, repetition and cache warmup, median not best run, energy and time together. Benchmarks like SPEC represent real workloads but are gamed when cherry-picked.",
            "Profiling ranks your functions by time; often 10% of code consumes 90% of time. Optimization starts there and only there.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "times = {'parse': 55, 'compute': 30, 'io': 15}\ntotal = sum(times.values())\nfor name, t in sorted(times.items(), key=lambda kv: -kv[1]):\n    print(name, str(round(100 * t / total)) + '%')",
          explanation: {
            ar: "توزيع زمن يحدد الاختناق الأكبر أولًا.",
            en: "Time distribution identifying the biggest bottleneck first.",
          },
          expectedOutput: "parse 55%\ncompute 30%\nio 15%",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: MIPS وغيغاهرتز لا يقارنان وحدهما",
            en: "Note: MIPS and GHz do not compare alone",
          },
          body: {
            ar: "تعليمات مختلفة العمل وCPI مختلف يجعلان الرقمين مضللين بلا زمن عبء حقيقي.",
            en: "Different-work instructions and different CPI make both numbers misleading without real workload time.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة تردد فقط",
          en: "Pitfall: comparing frequency only",
        },
        body: {
          ar: "CPI وعدد التعليمات قد يعكسان النتيجة.",
          en: "CPI and instruction count can reverse the result.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين جزء صغير",
          en: "Pitfall: optimizing a small part",
        },
        body: {
          ar: "أمدال يحد المكسب الكلي بسقف صغير.",
          en: "Amdahl caps total gain low.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس مرة واحدة",
          en: "Pitfall: measuring once",
        },
        body: {
          ar: "ضجيج وإحماء مخبئية يشوهان النتيجة؛ كرر وخذ وسيطًا.",
          en: "Noise and cache warmup distort; repeat and take median.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مقارنة معالجين",
          en: "Exercise 1: compare two processors",
        },
        prompt: {
          ar: "معالج أ: 3GHz وCPI=2، ب: 2GHz وCPI=1.2 لنفس التعليمات؛ أيهما أسرع وكم؟",
          en: "Processor A: 3GHz CPI=2; B: 2GHz CPI=1.2, same instructions; which is faster and by how much?",
        },
        requirements: {
          ar: ["زمن نسبي لكل منهما.", "نسبة تسريع واضحة."],
          en: ["Relative time for each.", "Clear speedup ratio."],
        },
        solution: {
          language: "python",
          code: "a = 2 / 3\nb = 1.2 / 2\nprint(a, b, 'B faster by', round(a / b, 2))",
          explanation: {
            ar: "الأبطأ ترددًا يفوز بـCPI أقل.",
            en: "Slower clock wins with lower CPI.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: سقف توازٍ",
          en: "Exercise 2: parallelism ceiling",
        },
        prompt: {
          ar: "برنامج 5% تسلسلي؛ احسب أقصى تسريع بأنوية لا نهائية وبـ8 أنوية.",
          en: "A program 5% serial; compute max speedup with infinite and 8 cores.",
        },
        requirements: {
          ar: ["أمدال بمعامل لا نهائي ثم 8.", "اشرح الفارق."],
          en: [
            "Amdahl with infinite then 8 factor.",
            "Explain the difference.",
          ],
        },
        solution: {
          language: "python",
          code: "print(1 / 0.05, 1 / (0.05 + 0.95 / 8))",
          explanation: {
            ar: "التسلسلي الصغير يفرض سقفًا صلبًا.",
            en: "Small serial part imposes a hard ceiling.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الزمن = تعليمات × CPI × زمن دورة.",
      "التردد وحده مقارنة مضللة دائمًا.",
      "أمدال: حسّن الجزء الأكبر زمنيًا أولًا.",
      "قِس بملف تعريف وعدّادات قبل التحسين.",
    ],
    takeawaysEn: [
      "Time = instructions × CPI × cycle time.",
      "Frequency alone is always a misleading comparison.",
      "Amdahl: improve the largest time fraction first.",
      "Measure with profiling and counters before optimizing.",
    ],
    glossary: [
      {
        term: "CPI",
        termAr: "دورات لكل تعليمة",
        definition: {
          ar: "متوسط دورات تنفيذ التعليمة الواحدة.",
          en: "Average cycles to execute one instruction.",
        },
      },
      {
        term: "Throughput",
        termAr: "إنتاجية",
        definition: {
          ar: "عمل منجز في وحدة الزمن.",
          en: "Work completed per unit time.",
        },
      },
      {
        term: "Amdahl's Law",
        termAr: "قانون أمدال",
        definition: {
          ar: "سقف تسريع تحسين جزئي من الزمن.",
          en: "Speedup ceiling of partial-time improvement.",
        },
      },
      {
        term: "Benchmark",
        termAr: "اختبار معياري",
        definition: {
          ar: "عبء عمل قياسي للمقارنة العادلة.",
          en: "Standard workload for fair comparison.",
        },
      },
      {
        term: "Profiling",
        termAr: "ملف تعريف أداء",
        definition: {
          ar: "قياس توزيع زمن البرنامج على أجزائه.",
          en: "Measuring program time distribution across parts.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "instructions = 3_000_000_000\ncpi = 1.5\ncycle_ns = 0.4\ntime_s = instructions * cpi * cycle_ns / 1e9\nprint('time seconds:', time_s)",
    quiz: [
      {
        questionAr: "معالج أسرع ترددًا قد يكون أبطأ فعليًا بسبب؟",
        questionEn: "A higher-clock processor can be slower due to?",
        optionsAr: [
          "CPI أعلى أو تعليمات أكثر",
          "لون الشريحة",
          "حجم الشاشة",
          "اسم الشركة",
        ],
        optionsEn: [
          "Higher CPI or more instructions",
          "Chip color",
          "Screen size",
          "Company name",
        ],
        answer: 0,
        explanationAr: "المعادلة ثلاثية العوامل.",
        explanationEn: "The equation has three factors.",
      },
      {
        questionAr: "تحسين 10% من الزمن بلا حد أقصى تسريع؟",
        questionEn: "Improving 10% of time infinitely caps speedup at?",
        optionsAr: ["10 أضعاف", "نحو 1.11 ضعف", "ضعفين", "لا حد"],
        optionsEn: ["10×", "About 1.11×", "2×", "No limit"],
        answer: 1,
        explanationAr: "1/0.9=1.11 بأمدال.",
        explanationEn: "1/0.9=1.11 by Amdahl.",
      },
      {
        questionAr: "CPI أقل من 1 يعني؟",
        questionEn: "CPI below 1 means?",
        optionsAr: [
          "خطأ قياس دائمًا",
          "ساعة متوقفة",
          "إصدار أكثر من تعليمة كل دورة غالبًا",
          "ذاكرة ممتلئة",
        ],
        optionsEn: [
          "Always measurement error",
          "Stopped clock",
          "Issuing more than one instruction per cycle on average",
          "Full memory",
        ],
        answer: 2,
        explanationAr: "فائق التدرج بخطوط متوازية.",
        explanationEn: "Superscalar with parallel pipelines.",
      },
      {
        questionAr: "أول خطوة تحسين أداء؟",
        questionEn: "First performance-optimization step?",
        optionsAr: [
          "إعادة كتابة كل شيء",
          "شراء عتاد أغلى",
          "حذف التعليقات",
          "قياس توزيع الزمن وتحديد الاختناق",
        ],
        optionsEn: [
          "Rewrite everything",
          "Buy pricier hardware",
          "Delete comments",
          "Measure time distribution and find the bottleneck",
        ],
        answer: 3,
        explanationAr: "بلا قياس تحسين أعمى.",
        explanationEn: "Without measurement, blind optimization.",
      },
    ],
  },
  {
    slug: "interrupts-io-dma",
    titleAr: "المقاطعات والإدخال/الإخراج وDMA (Interrupts, I/O & DMA)",
    titleEn: "Interrupts, Input/Output, and DMA",
    summaryAr:
      "كيف يخاطب المعالج عالمًا أبطأ منه بملايين المرات؟ استطلاع ومقاطعات ووصول مباشر للذاكرة وناقلات. مشروع الوحدة: محاكاة معالج بمقاطعة لوحة مفاتيح ونقل DMA.",
    summaryEn:
      "How does the processor talk to a world millions of times slower? Polling, interrupts, direct memory access, and buses. Unit project: simulate a processor with keyboard interrupt and DMA transfer.",
    duration: "95 دقيقة",
    source: "http://csapp.cs.cmu.edu/",
    prerequisitesAr: ["دورة التنفيذ والأداء من دروس الوحدة."],
    prerequisitesEn: ["Execution cycle and performance from this unit."],
    objectivesAr: [
      "مقارنة الاستطلاع بالمقاطعات كلفة واستجابة.",
      "تتبع معالجة مقاطعة وحفظ سياق واستئناف.",
      "شرح DMA ونقل كتل بلا إشغال معالج.",
      "وصف ناقلات وعناوين أجهزة ممثلة بالذاكرة.",
      "محاكاة نظام مقاطعات بأولويات.",
    ],
    objectivesEn: [
      "Compare polling and interrupts in cost and responsiveness.",
      "Trace interrupt handling, context save, and resume.",
      "Explain DMA block transfer without occupying the CPU.",
      "Describe buses and memory-mapped device addresses.",
      "Simulate a prioritized interrupt system.",
    ],
    explanationAr: [
      "أجهزة الإدخال/الإخراج أبطأ من المعالج بمراحل: لوحة مفاتيح بشرية وقرص وشبكة. الاستطلاع (Polling) يسأل الجهاز مرارًا «هل جهزت؟» فيحرق دورات. المقاطعة (Interrupt) تعكس: الجهاز ينبّه المعالج عند الجاهزية فيقفز لمعالج مقاطعة ثم يستأنف ما كان يفعله كأن شيئًا لم يكن.",
      "معالجة المقاطعة تحفظ PC والسجلات (السياق) وتقفز عبر جدول متجهات (Vector Table) لمعالج الجهاز، وبعد الخدمة تستعيد السياق وتستأنف. أولويات تقرر أي مقاطعة تسبق، وإخفاء مؤقت يحمي مقاطع حرجة قصيرة.",
      "الوصول المباشر للذاكرة (DMA) ينقل كتلًا كبيرة بين جهاز وذاكرة بلا مرور كل بايت بالمعالج: المعالج يبرمج النقل وينصرف، وDMA ينبّه بمقاطعة عند الاكتمال. الناقلات (PCIe وUSB) طرق النقل، والأجهزة تظهر عناوين ذاكرة خاصة (Memory-Mapped I/O) يقرأها ويكتبها المعالج كذاكرة.",
    ],
    explanationEn: [
      'I/O devices are vastly slower than the processor: human keyboard, disk, network. Polling asks the device repeatedly "ready yet?" burning cycles. Interrupts reverse it: the device signals the processor when ready, which jumps to an interrupt handler then resumes as if nothing happened.',
      "Interrupt handling saves PC and registers (context), jumps through a vector table to the device handler, then restores context and resumes. Priorities decide which interrupt wins; temporary masking protects short critical sections.",
      "Direct memory access (DMA) moves large blocks between device and memory without every byte passing through the processor: the CPU programs the transfer and leaves; DMA interrupts on completion. Buses (PCIe, USB) are the transfer roads, and devices appear as special memory addresses (memory-mapped I/O) the CPU reads and writes like memory.",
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
            "(1) حدثا لوحة مفاتيح يصلان كمقاطعتين. (2) كل مقاطعة تخدم فور وصولها. (3) اطبع خدمة كل حدث. (4) بعد الخدمة يستأنف البرنامج الرئيسي عمله.",
          ],
          en: [
            "Before any advanced detail, run this small example exactly as written and watch the result. Every line is explained in order; once it works, change one value and rerun to see the difference yourself.",
            "(1) Two keyboard events arrive as interrupts. (2) Each interrupt is serviced on arrival. (3) Print servicing of each event. (4) After servicing, the main program resumes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "events = [('key', 'a'), ('key', 'b')]\nfor kind, value in events:\n    print('interrupt:', kind, value)\nprint('main program resumed')",
          explanation: {
            ar: "المثال الأول كامل وقابل للنسخ والتشغيل؛ مخرجاته الحرفية أسفله للتحقق الذاتي.",
            en: "The first example is complete and runnable; its literal output below lets you self-check.",
          },
          expectedOutput:
            "interrupt: key a\ninterrupt: key b\nmain program resumed",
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
          ar: "استطلاع مقابل مقاطعة",
          en: "Polling versus interrupts",
        },
        paragraphs: {
          ar: [
            "استطلاع بسيط ومناسب لجهاز سريع متوقع الجاهزية فورًا أو نظام صغير بلا مهام أخرى. مقاطعة أفضل لجهاز نادر بطيء وبرنامج له عمل آخر. أنظمة حديثة تجمع: مقاطعة أولى ثم استطلاع دفعات عند فيض أحداث شبكة لتجنب عاصفة مقاطعات.",
            "زمن استجابة المقاطعة وحفظ السياق كلفة ثابتة؛ أحداث بمعدل ملايين في الثانية قد تخنق المعالج بالمقاطعات وحدها.",
          ],
          en: [
            "Polling is simple and suits a fast device expected ready immediately or a small system with nothing else to do. Interrupts suit rare slow devices while the program has other work. Modern systems combine: first interrupt, then batch polling under network event floods to avoid interrupt storms.",
            "Interrupt latency and context saving are fixed costs; events at millions per second can choke the CPU with interrupts alone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "polls = 1000000\ninterrupts = 10\nprint('polling checks:', polls)\nprint('interrupt services:', interrupts)",
          explanation: {
            ar: "مليون سؤال فارغ مقابل عشر خدمات فعلية.",
            en: "A million empty questions versus ten real services.",
          },
          expectedOutput: "polling checks: 1000000\ninterrupt services: 10",
        },
      },
      {
        title: {
          ar: "حفظ السياق والأولويات",
          en: "Context saving and priorities",
        },
        paragraphs: {
          ar: [
            "السياق المحفوظ PC وسجلات وأعلام؛ استعادته تجعل المقاطعة شفافة للبرنامج المقطوع. مقاطعة أعلى أولوية قد تقطع معالج مقاطعة أدنى (تداخل) إن سُمح، وإلا تنتظر. إخفاء طويل يقتل الاستجابة فالمقاطع الحرجة قصيرة جدًا.",
            "معالج مقاطعة جيد قصير: ينسخ البيانات لطابور ويؤجل العمل الثقيل لمهمة عادية، قاعدة ذهبية في أنظمة التشغيل والمدمجة.",
          ],
          en: [
            "Saved context is PC, registers, and flags; restoring it makes the interrupt transparent to the interrupted program. A higher-priority interrupt may preempt a lower handler if allowed, else it waits. Long masking kills responsiveness, so critical sections stay very short.",
            "A good interrupt handler is short: copy data to a queue and defer heavy work to a normal task—a golden rule in operating systems and embedded work.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "pending = [('timer', 2), ('keyboard', 1), ('disk', 3)]\nfor name, prio in sorted(pending, key=lambda x: x[1]):\n    print('serve', name, 'priority', prio)",
          explanation: {
            ar: "خدمة مقاطعات معلقة بترتيب الأولوية.",
            en: "Serving pending interrupts in priority order.",
          },
          expectedOutput:
            "serve keyboard priority 1\nserve timer priority 2\nserve disk priority 3",
        },
        table: {
          title: {
            ar: "قرار: أي أسلوب إدخال/إخراج؟",
            en: "Decision: which I/O style?",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "لماذا"],
            en: ["Case", "Style", "Why"],
          },
          rows: [
            {
              cellsAr: ["جهاز نادر بطيء", "مقاطعة", "لا حرق دورات انتظار"],
              cellsEn: [
                "Rare slow device",
                "Interrupt",
                "No burned waiting cycles",
              ],
            },
            {
              cellsAr: [
                "جاهزية فورية متوقعة",
                "استطلاع قصير",
                "بساطة بلا حفظ سياق",
              ],
              cellsEn: [
                "Imminent readiness expected",
                "Short polling",
                "Simplicity, no context save",
              ],
            },
            {
              cellsAr: ["كتل بيانات كبيرة", "DMA", "نقل بلا إشغال معالج"],
              cellsEn: [
                "Large data blocks",
                "DMA",
                "Transfer without occupying CPU",
              ],
            },
            {
              cellsAr: [
                "فيض أحداث شبكة",
                "مقاطعة ثم دفعات",
                "تجنب عاصفة مقاطعات",
              ],
              cellsEn: [
                "Network event flood",
                "Interrupt then batching",
                "Avoid interrupt storms",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "DMA والناقلات",
          en: "DMA and buses",
        },
        paragraphs: {
          ar: [
            "نقل قرص 1 ميغابايت بايتًا بايتًا بالمعالج يحرقه ملايين الدورات؛ DMA ينقله وحده والمعالج يعمل بغيره ثم مقاطعة اكتمال واحدة. تنافس DMA والمعالج على ناقل الذاكرة يسرق دورات (Cycle Stealing) بحد مقبول.",
            "PCIe ناقل تسلسلي بمسارات متوازية سريع للرسوم والتخزين، وUSB للأطراف. عرض الناقل وتأخره جزء من معادلة أداء النظام كله لا المعالج وحده.",
          ],
          en: [
            "Moving a 1 MB disk block byte-by-byte through the CPU burns millions of cycles; DMA moves it alone while the CPU does other work, then one completion interrupt. DMA and CPU contending for the memory bus steal cycles within acceptable limits.",
            "PCIe is a fast serial bus with parallel lanes for graphics and storage; USB serves peripherals. Bus bandwidth and latency belong to whole-system performance, not the processor alone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "block = 1024 * 1024\ncpu_cycles_polling = block * 5\nprint('bytes:', block, 'cpu cycles if per-byte:', cpu_cycles_polling)\nprint('with DMA: 1 completion interrupt')",
          explanation: {
            ar: "كلفة النقل بالمعالج مقابل مقاطعة اكتمال واحدة مع DMA.",
            en: "Per-byte CPU cost versus one DMA completion interrupt.",
          },
          expectedOutput:
            "bytes: 1048576 cpu cycles if per-byte: 5242880\nwith DMA: 1 completion interrupt",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المقاطعة ليست خطأ",
            en: "Note: an interrupt is not an error",
          },
          body: {
            ar: "هي آلية تنبيه طبيعية؛ الأخطاء الاستثنائية نوع خاص منها يسمى استثناءات.",
            en: "It is a normal signaling mechanism; exceptional errors are a special kind called exceptions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معالج مقاطعة طويل",
          en: "Pitfall: long interrupt handler",
        },
        body: {
          ar: "يؤخر مقاطعات أخرى ويقتل الاستجابة؛ أجّل العمل الثقيل.",
          en: "It delays other interrupts and kills responsiveness; defer heavy work.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان استعادة السياق",
          en: "Pitfall: forgetting context restore",
        },
        body: {
          ar: "البرنامج المقطوع يستأنف بسجلات فاسدة.",
          en: "The interrupted program resumes with corrupted registers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استطلاع جهاز بشري",
          en: "Pitfall: polling a human device",
        },
        body: {
          ar: "ملايين الأسئلة الفارغة بين ضغطتي مفتاح.",
          en: "Millions of empty questions between key presses.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: محاكاة مقاطعات بأولويات",
          en: "Exercise 1: prioritized interrupt simulation",
        },
        prompt: {
          ar: "حاكِ برنامجًا رئيسيًا تقطعه أحداث مؤقت ولوحة مفاتيح بأولويات وحفظ سياق.",
          en: "Simulate a main program interrupted by timer and keyboard events with priorities and context saving.",
        },
        requirements: {
          ar: ["حفظ واستعادة سياق مطبوعان.", "خدمة بالأولوية."],
          en: [
            "Printed context save and restore.",
            "Priority-ordered service.",
          ],
        },
        solution: {
          language: "python",
          code: "context = {'pc': 120, 'acc': 7}\nfor name in ['keyboard', 'timer']:\n    print('save', context, 'serve', name, 'restore')\nprint('resumed at pc', context['pc'])",
          explanation: {
            ar: "شفافية المقاطعة للبرنامج المقطوع ظاهرة في التتبع.",
            en: "Interrupt transparency to the interrupted program visible in the trace.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مشروع الوحدة DMA",
          en: "Exercise 2: unit project DMA",
        },
        prompt: {
          ar: "ابنِ محاكاة نقل DMA لكتلة 8 قيم مع عدّاد دورات معالج حر أثناء النقل ومقاطعة اكتمال.",
          en: "Build a DMA simulation moving an 8-value block with a free-CPU cycle counter during transfer and a completion interrupt.",
        },
        requirements: {
          ar: ["المعالج يعمل بغير النقل.", "مقاطعة واحدة عند الاكتمال."],
          en: ["CPU works on other things.", "One completion interrupt."],
        },
        solution: {
          language: "python",
          code: "source = list(range(8))\ndest, cpu_free = [], 0\nfor value in source:\n    dest.append(value)\n    cpu_free += 100\nprint(dest, 'cpu free cycles:', cpu_free, 'completion interrupt: 1')",
          explanation: {
            ar: "نقل كامل بلا إشغال معالج إلا للإعداد والاكتمال.",
            en: "Full transfer occupying the CPU only for setup and completion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاستطلاع يحرق والمقاطعة تنبّه عند الجاهزية.",
      "حفظ السياق يجعل المقاطعة شفافة للمقطوع.",
      "DMA ينقل الكتل والمعالج حر لغيره.",
      "الأجهزة عناوين ذاكرة خاصة على ناقلات.",
    ],
    takeawaysEn: [
      "Polling burns; interrupts signal on readiness.",
      "Context saving makes interrupts transparent.",
      "DMA moves blocks while the CPU stays free.",
      "Devices are special memory addresses on buses.",
    ],
    glossary: [
      {
        term: "Interrupt",
        termAr: "مقاطعة",
        definition: {
          ar: "تنبيه جهاز يوقف المعالج مؤقتًا لخدمته.",
          en: "Device signal pausing the CPU to service it.",
        },
      },
      {
        term: "Polling",
        termAr: "استطلاع",
        definition: {
          ar: "سؤال الجهاز مرارًا عن الجاهزية.",
          en: "Repeatedly asking a device about readiness.",
        },
      },
      {
        term: "DMA",
        termAr: "وصول مباشر للذاكرة",
        definition: {
          ar: "نقل كتل بين جهاز وذاكرة بلا معالج.",
          en: "Block transfer between device and memory without CPU.",
        },
      },
      {
        term: "Context",
        termAr: "سياق",
        definition: {
          ar: "PC وسجلات وأعلام محفوظة للاستئناف.",
          en: "Saved PC, registers, and flags for resuming.",
        },
      },
      {
        term: "Memory-Mapped I/O",
        termAr: "إدخال/إخراج ممثل بالذاكرة",
        definition: {
          ar: "أجهزة تظهر عناوين ذاكرة خاصة.",
          en: "Devices appearing as special memory addresses.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "events = [('key', 'a'), ('key', 'b')]\nfor kind, value in events:\n    print('interrupt:', kind, value)\nprint('main program resumed')",
    quiz: [
      {
        questionAr: "ميزة المقاطعة على الاستطلاع؟",
        questionEn: "Interrupt advantage over polling?",
        optionsAr: [
          "لا حاجة لذاكرة",
          "لا دورات محروقة في انتظار جهاز بطيء",
          "لا حاجة لمعالج",
          "سرعة قرص أعلى",
        ],
        optionsEn: [
          "No memory needed",
          "No cycles burned waiting on a slow device",
          "No processor needed",
          "Faster disk",
        ],
        answer: 1,
        explanationAr: "الجهاز ينبّه عند الجاهزية فقط.",
        explanationEn: "The device signals only when ready.",
      },
      {
        questionAr: "DMA يفيد أساسًا في؟",
        questionEn: "DMA mainly helps with?",
        optionsAr: [
          "جمع الأعداد",
          "تنبؤ التفرع",
          "نقل كتل كبيرة دون إشغال المعالج",
          "تبريد الشريحة",
        ],
        optionsEn: [
          "Adding numbers",
          "Branch prediction",
          "Moving large blocks without occupying the CPU",
          "Cooling the chip",
        ],
        answer: 2,
        explanationAr: "مقاطعة اكتمال واحدة بدل ملايين الدورات.",
        explanationEn:
          "One completion interrupt instead of millions of cycles.",
      },
      {
        questionAr: "حفظ السياق يشمل؟",
        questionEn: "Context saving includes?",
        optionsAr: [
          "القرص كله",
          "الشاشة",
          "كلمات المرور",
          "PC والسجلات والأعلام",
        ],
        optionsEn: [
          "The whole disk",
          "The screen",
          "Passwords",
          "PC, registers, and flags",
        ],
        answer: 3,
        explanationAr: "كل ما يلزم استئنافًا شفافًا.",
        explanationEn: "Everything needed for transparent resume.",
      },
      {
        questionAr: "معالج مقاطعة جيد؟",
        questionEn: "A good interrupt handler?",
        optionsAr: [
          "قصير يؤجل العمل الثقيل لمهمة عادية",
          "طويل شامل",
          "يحجب كل المقاطعات دائمًا",
          "يستطلع القرص",
        ],
        optionsEn: [
          "Short, deferring heavy work to a normal task",
          "Long and comprehensive",
          "Masks all interrupts forever",
          "Polls the disk",
        ],
        answer: 0,
        explanationAr: "يحفظ استجابة النظام كله.",
        explanationEn: "Preserves whole-system responsiveness.",
      },
    ],
  },
];
