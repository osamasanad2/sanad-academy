import type { CourseLesson } from "@/data/course-types";

export const csFoundationsUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "theory-of-computation-overview",
    titleAr:
      "نظرية الحوسبة لمحة: تورينغ وقابلية حساب وتعقيد وP مقابل NP (Theory of computation overview)",
    titleEn:
      "Theory of computation overview: Turing, computability, complexity, and P versus NP",
    summaryAr:
      "أسئلة عميقة تحدد حدود الحوسبة ذاتها: آلة تورينغ ونموذج حساب عام، ومشاكل لا خوارزمية لها أصلا كمشكلة التوقف، وفئات تعقيد P وNP وسؤال المليون دولار، وحوسبة كمومية بلا مبالغة، قبل رياضيات ومنطق متخصصين.",
    summaryEn:
      "Deep questions defining computation's own limits: Turing machine and universal computation model, problems with no algorithm at all like halting, complexity classes P and NP and the million-dollar question, and quantum computing without hype, before specialized mathematics and logic.",
    duration: "65 دقيقة",
    source: "https://www.claymath.org/millennium/p-vs-np/",
    prerequisitesAr: [
      "خوارزميات وBig-O ومنطق بوليني.",
      "فكرة برنامج يأخذ برنامجا مدخلا.",
      "فضول حدود: ما الذي لا تستطيع آلة فعله؟",
    ],
    prerequisitesEn: [
      "Algorithms, Big-O, and Boolean logic.",
      "Idea of a program taking a program as input.",
      "Curiosity about limits: what can a machine not do?",
    ],
    objectivesAr: [
      "شرح آلة تورينغ ونموذج حساب عام.",
      "شرح مشكلة توقف ولماذا لا حل عام لها.",
      "التمييز بين P وNP وتحقق حل مقابل إيجاده.",
      "تقدير أثر عملي لحدود نظرية على هندسة يومية.",
      "وصف حوسبة كمومية بواقعية بلا مبالغة.",
    ],
    objectivesEn: [
      "Explain Turing machine and universal computation model.",
      "Explain halting problem and why no general solution exists.",
      "Distinguish P and NP, verifying versus finding solutions.",
      "Estimate practical effect of theoretical limits on daily engineering.",
      "Describe quantum computing realistically without hype.",
    ],
    explanationAr: [
      "آلة تورينغ نموذج رياضي بسيط: شريط لا نهائي ورأس يقرأ ويكتب ويتحرك وحالات وقواعد انتقال. بساطتها تخدع: كل ما يحسبه حاسوب حديث تحسبه آلة تورينغ ببطء أكبر، وهي تعريف دقيق لقابلية حساب. حاسوبك وهاتفك وخادم سحابي نماذج تنفيذ مختلفة لقدرة حسابية واحدة أساسا.",
      "مشكلة التوقف: هل توجد خوارزمية تقرر لأي برنامج ومدخل هل سيتوقف أم يدور للأبد؟ أثبت تورينغ استحالتها بحجة قطرية أنيقة: افترض وجودها وابن برنامجا يناقض تنبؤها عن نفسه. ليست حدود عتاد بل منطق؛ بعض أسئلة لا حل عام كامل لها، فنهندس تقريبا وفحصا جزئيا ومهلات زمنية.",
      "فئة P مشاكل تحل بزمن متعدد حدود عملي غالبا: فرز وبحث وأقصر مسار. NP مشاكل يتحقق من حل مقترح بسرعة وإن صعب إيجاده: جدولة ومسارات وتغليف. سؤال P مقابل NP: هل كل ما يتحقق بسرعة يحل بسرعة؟ مفتوح منذ عقود وجائزة مليون دولار. تشفير حديث يعتمد عمليا صعوبة مشاكل معينة وإن لم يثبت نظريا كاملا.",
      "حوسبة كمومية تستغل تراكب وتشابك كيوبتات لتسريع مشاكل محددة بنيويا: تحليل أعداد بخوارزمية شور وبحث غير مرتب بغرور تربيعي، لا تسريع كل شيء. أجهزة حالية صاخبة محدودة وتصحيح أخطاء بحث نشط. مهندس واع يميز وعدا علميا حقيقيا من تسويق يبيع ثورة غدا.",
    ],
    explanationEn: [
      "A Turing machine is a simple mathematical model: infinite tape, head reading, writing, moving, states and transition rules. Its simplicity deceives: everything a modern computer computes, a Turing machine computes more slowly; it precisely defines computability. Your computer, phone, and cloud server are different implementations of essentially one computational power.",
      "Halting problem: does an algorithm exist deciding for any program and input whether it stops or loops forever? Turing proved impossibility by elegant diagonal argument: assume it exists and build a program contradicting its prediction about itself. Not hardware limits but logic; some questions have no complete general solution, so we engineer approximation, partial checking, and timeouts.",
      "Class P problems solve in polynomial time, usually practical: sorting, search, shortest path. NP problems have proposed solutions verifiable fast though finding may be hard: scheduling, routes, packing. P versus NP: is everything quickly verifiable quickly solvable? Open for decades with million-dollar prize. Modern cryptography practically relies on certain problem hardness though not fully proven theoretically.",
      "Quantum computing exploits qubit superposition and entanglement speeding structurally specific problems: factoring by Shor and unstructured search quadratically by Grover, not everything. Current devices are noisy and limited; error correction is active research. Aware engineers distinguish real scientific promise from marketing selling tomorrow's revolution.",
    ],
    sections: [
      {
        title: {
          ar: "آلة تورينغ مصغرة على شريط (A tiny Turing machine on tape)",
          en: "A tiny Turing machine on tape",
        },
        paragraphs: {
          ar: [
            "قواعد انتقال: في حالة قارئا رمزا اكتب وحرك وانتقل لحالة. محاكاة صغيرة تقلب بتات شريط حتى حالة توقف. كل برنامجك المعقد قابل لترجمة نظريا لآلة كهذه، والفرق سرعة وذاكرة وراحة بشرية لا قدرة حسابية جوهرية. نموذج بسيط يعرّف مجالا كاملا، قوة تجريد رياضي.",
            "آلة تورينغ عالمية تقرأ وصف آلة أخرى ومدخلها وتحاكيها: بذرة فكرة برنامج مخزن وحاسوب عام الغرض الذي تعيش عليه اليوم.",
          ],
          en: [
            "Transition rules: in a state reading a symbol, write, move, go to a state. A small simulation flips tape bits until halt state. Your complex program is theoretically translatable to such a machine; difference is speed, memory, and human comfort, not essential computational power. A simple model defining a whole field—power of mathematical abstraction.",
            "A universal Turing machine reads another machine's description and input and simulates it: seed of stored-program and general-purpose computer you live on today.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'tape = [0, 1, 0, 1]\nhead = 0\nsteps = 0\nwhile head < len(tape):  # flip every bit, move right\n    tape[head] = 1 - tape[head]\n    head += 1\n    steps += 1\nprint("tape after:", tape, "steps:", steps, "HALT")',
          explanation: {
            ar: "آلة شريط تقلب بتات حتى توقف.",
            en: "Tape machine flipping bits until halt.",
          },
          expectedOutput: "tape after: [1, 0, 1, 0] steps: 4 HALT",
        },
        table: {
          title: {
            ar: "قرار: أي مشكلة بأي فئة؟ (Decision: which problem in which class?)",
            en: "Decision: which problem in which class?",
          },
          headers: {
            ar: ["المشكلة", "الفئة/الحكم", "السبب"],
            en: ["Problem", "Class/verdict", "Why"],
          },
          rows: [
            {
              cellsAr: ["فرز قائمة", "P عملي", "O(n log n) معروف"],
              cellsEn: ["Sorting a list", "Practical P", "Known O(n log n)"],
            },
            {
              cellsAr: [
                "جدولة مثلى بقيود كثيرة",
                "NP صعبة غالبًا",
                "تحقق سريع وإيجاد صعب",
              ],
              cellsEn: [
                "Optimal scheduling many constraints",
                "Often NP-hard",
                "Fast verify, hard find",
              ],
            },
            {
              cellsAr: [
                "توقف أي برنامج عامًا",
                "غير قابلة حساب",
                "إثبات استحالة تورينغ",
              ],
              cellsEn: [
                "Halting of any program generally",
                "Uncomputable",
                "Turing impossibility proof",
              ],
            },
            {
              cellsAr: [
                "تحليل عدد ضخم كموميًا",
                "وعد شور نظري",
                "تسريع بنيوي محدد",
              ],
              cellsEn: [
                "Factoring huge number quantumly",
                "Shor theoretical promise",
                "Specific structural speedup",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بساطة نموذج لا تعني ضعف قدرة",
            en: "Note: model simplicity does not mean weak power",
          },
          body: {
            ar: "شريط وحالات يعرّفان كل حساب ممكن؛ تعقيد حديث سرعة وراحة لا قدرة جديدة جوهرية.",
            en: "Tape and states define all possible computation; modern complexity is speed and comfort, not essentially new power.",
          },
        },
      },
      {
        title: {
          ar: "مشكلة توقف وحدود هندسة عملية (Halting problem and practical engineering limits)",
          en: "Halting problem and practical engineering limits",
        },
        paragraphs: {
          ar: [
            "لا أداة تقرر توقف كل برامج، لكن محللات ثابتة تكشف حلقات واضحة وأخطاء كثيرة، ومهلات تقتل عمليات عالقة، واختبارات تغطي مسارات. حدود نظرية لا تعني يأسا بل هندسة جزئية صادقة: افحص ما تستطيع، وحدد زمنا، وراقب، واعزل فشلا.",
            "حجة قطرية تعود في منطق ورياضيات: افترض حلا كاملا وابن حالة تناقضه عن نفسه. نمط إثبات تراه في كورسات منطق ورياضيات متقطعة لاحقا.",
          ],
          en: [
            "No tool decides halting for all programs, but static analyzers catch obvious loops and many bugs, timeouts kill stuck processes, tests cover paths. Theoretical limits do not mean despair but honest partial engineering: check what you can, bound time, monitor, isolate failure.",
            "Diagonal argument returns in logic and mathematics: assume complete solution and build a case contradicting it about itself. A proof pattern you will see in later logic and discrete math courses.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# timeout as practical answer to undecidable halting\nimport time\ndeadline = time.time() + 0.05\ncount = 0\nwhile time.time() < deadline:\n    count += 1\nprint("stopped by timeout after iterations:", count > 0)',
          explanation: {
            ar: "مهلة زمنية جواب عملي لعدم قابلية قرار عام.",
            en: "Timeout as practical answer to general undecidability.",
          },
          expectedOutput: "stopped by timeout after iterations: True",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حدّد مهلات لكل عملية خارجية",
            en: "Tip: bound every external operation with timeouts",
          },
          body: {
            ar: "شبكة وملف وخدمة قد تعلق للأبد؛ مهلة وإعادة مدروسة وعزل فشل هندسة ناضجة.",
            en: "Network, file, and service may hang forever; timeout, thoughtful retry, and failure isolation are mature engineering.",
          },
        },
      },
      {
        title: {
          ar: "P مقابل NP وتشفير وحوسبة كمومية بواقعية (P versus NP, cryptography, and quantum realism)",
          en: "P versus NP, cryptography, and quantum realism",
        },
        paragraphs: {
          ar: [
            "جدولة مثلى لآلاف مهام بقيود قد تستحيل مثلى بزمن معقول، فتستخدم خوارزميات تقريبية وتجريبية تعطي جيدا كافيا بسرعة. مهندس يعرف متى يطلب أمثل ومتى يقبل جيدا موثقا بحدود. كثير منتجات ناجحة تقريب ذكي لا حل مثالي مستحيل.",
            "تشفير مفتاح عام يعتمد صعوبة تحليل أعداد أو لوغاريتم متقطع عمليا؛ كموم ناضج بشور يهدده مستقبلا، ومعايير تشفير ما بعد كمومي تنشر تدريجيا. تخطيط هجرة تشفير جزء أمن طويل أجل لا ذعر يومي.",
          ],
          en: [
            "Optimal scheduling thousands of constrained tasks may be impossible optimally in reasonable time, so approximation and heuristic algorithms give good enough quickly. An engineer knows when to demand optimal and when to accept documented good. Many successful products are smart approximation, not impossible perfection.",
            "Public-key cryptography relies practically on factoring or discrete-log hardness; mature quantum with Shor threatens it futurely, and post-quantum standards deploy gradually. Crypto migration planning is long-term security, not daily panic.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# verify fast, find hard: subset sum check\nnumbers = [3, 7, 11, 19, 25]\nproposed = [7, 19]\nprint("verify sum:", sum(proposed), "target 26:", sum(proposed) == 26)\nprint("checking a proposed solution is easy; finding one may be hard")',
          explanation: {
            ar: "تحقق حل مقترح سريع وإيجاده قد يصعب.",
            en: "Verifying proposed solution fast; finding may be hard.",
          },
          expectedOutput: `verify sum: 26 target 26: True
checking a proposed solution is easy; finding one may be hard`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كموم لا يسرّع كل شيء",
            en: "Warning: quantum does not speed everything",
          },
          body: {
            ar: "تسريعات بنيوية لمشاكل محددة وأجهزة صاخبة حاليًا؛ ميّز علمًا حقيقيًا من تسويق ثورة فورية.",
            en: "Structural speedups for specific problems and noisy devices currently; distinguish real science from instant-revolution marketing.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: غير قابل حساب يعني حاسوب أسرع يحله",
          en: "Mistake: uncomputable means faster computer solves it",
        },
        body: {
          ar: "استحالة منطقية لا سرعة؛ لا عتاد مستقبلي يقرر توقفا عاما كاملا.",
          en: "Logical impossibility, not speed; no future hardware decides general halting completely.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: NP تعني غير متعدد حدود أو مستحيل",
          en: "Mistake: NP means non-polynomial or impossible",
        },
        body: {
          ar: "NP تحقق متعدد حدود؛ بعضها يحل عمليا بتقريب أو أحجام صغيرة أو بنية خاصة.",
          en: "NP is polynomial verification; some solve practically by approximation, small sizes, or special structure.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: أمثل دائما هدف هندسي",
          en: "Mistake: optimal is always engineering goal",
        },
        body: {
          ar: "جيد كاف بزمن وكلفة معقولين يهزم مثالي متأخر مستحيل في منتجات حقيقية.",
          en: "Good enough in reasonable time and cost beats late impossible optimal in real products.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنف مشاكل يومية (Exercise: classify daily problems)",
          en: "Exercise: classify daily problems",
        },
        prompt: {
          ar: "صنف: فرز أسماء، جدولة حصص مثلى، توقف برنامج عام، بحث اسم بقائمة مرتبة، وبرر فئة كل.",
          en: "Classify: sorting names, optimal class scheduling, general program halting, searching sorted names; justify each class.",
        },
        requirements: {
          ar: ["أربعة تصنيفات مبررة بجملة.", "تمييز تحقق وإيجاد في صعبة."],
          en: [
            "Four classifications justified in a sentence.",
            "Verify versus find distinguished in hard one.",
          ],
        },
        hint: {
          ar: "اسأل: أحل بسرعة؟ أتحقق بسرعة؟ مستحيل عاما؟",
          en: "Ask: solve fast? verify fast? generally impossible?",
        },
        solution: {
          language: "python",
          code: 'problems = {\n    "sort names": "P practical",\n    "optimal timetable": "NP-hard often, approximate",\n    "general halting": "uncomputable",\n    "binary search": "P logarithmic",\n}\nfor name, verdict in problems.items():\n    print(name, "->", verdict)',
          explanation: {
            ar: "تصنيف مشاكل يرشد استراتيجية حل.",
            en: "Problem classification guides solution strategy.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقريب جدولة بدل أمثل مستحيل (Exercise: approximate scheduling instead of impossible optimal)",
          en: "Exercise: approximate scheduling instead of impossible optimal",
        },
        prompt: {
          ar: "جدول مهام بمدد على عاملين بخوارزمية جشعة أطول أولا، وقارن توازنا بحل عشوائي واشرح تقريبا.",
          en: "Schedule tasks with durations on two workers by longest-first greedy, compare balance with random, explain approximation.",
        },
        requirements: {
          ar: ["جدولة جشعة منفذة ومقاسة.", "شرح لماذا تقريب مقبول عمليا."],
          en: [
            "Greedy schedule implemented and measured.",
            "Why approximation is practically acceptable.",
          ],
        },
        hint: {
          ar: "أطول مهمة أولا يوازن حملا غالبا.",
          en: "Longest task first usually balances load.",
        },
        solution: {
          language: "python",
          code: 'tasks = [8, 7, 6, 5, 4, 3]\nworkers = [0, 0]\nfor task in sorted(tasks, reverse=True):\n    i = workers.index(min(workers))\n    workers[i] += task\nprint("worker loads:", workers, "makespan:", max(workers))',
          explanation: {
            ar: "تقريب جشع يعطي توازنا جيدا بسرعة.",
            en: "Greedy approximation gives good balance quickly.",
          },
        },
      },
    ],
    takeawaysAr: [
      "آلة تورينغ تعرف قابلية حساب ببساطة مذهلة.",
      "مشكلة توقف مستحيلة عاما بمنطق لا عتاد.",
      "P حل سريع وNP تحقق سريع وسؤال مفتوح.",
      "تقريب جيد يهزم أمثل مستحيل عمليا.",
      "كموم وعد بنيوي محدد لا تسريع شامل.",
    ],
    takeawaysEn: [
      "Turing machine defines computability with astonishing simplicity.",
      "Halting problem generally impossible by logic, not hardware.",
      "P fast solve, NP fast verify, open question.",
      "Good approximation beats practically impossible optimal.",
      "Quantum is specific structural promise, not universal speedup.",
    ],
    glossary: [
      {
        term: "آلة تورينغ (Turing machine)",
        definition: {
          ar: "آلة تورينغ: شريط وحالات تعرف حسابا.",
          en: "Tape and states defining computation.",
        },
      },
      {
        term: "مشكلة توقف (Halting problem)",
        definition: {
          ar: "مشكلة توقف: قرار توقف برنامج عام مستحيل.",
          en: "Deciding general program halting is impossible.",
        },
      },
      {
        term: "فئتا P / NP",
        definition: {
          ar: "حل سريع مقابل تحقق سريع.",
          en: "Fast solving versus fast verifying.",
        },
      },
      {
        term: "تجريبي تقريبي (Heuristic)",
        definition: {
          ar: "تجريبي تقريبي: جيد كاف بسرعة.",
          en: "Approximate heuristic: good enough quickly.",
        },
      },
      {
        term: "كيوبت (Qubit)",
        definition: {
          ar: "كيوبت: وحدة حوسبة كمومية بتراكب.",
          en: "Quantum computing unit with superposition.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — CS demo: limits and approximation\nprint("verify proposed schedule quickly: True")\nprint("finding optimal may be hard; approximate wisely")',
    quiz: [
      {
        questionAr:
          "أداة تدعي قرار توقف أي برنامج ومدخل دائما وبلا خطأ. حكم نظري؟",
        questionEn:
          "Tool claims deciding halting for any program and input always without error. Theoretical verdict?",
        optionsAr: [
          "مستحيل بإثبات تورينغ",
          "ممكن بمعالج أسرع",
          "ممكن بذاكرة أكبر",
          "ممكن بذكاء اصطناعي فقط",
        ],
        optionsEn: [
          "Impossible by Turing proof",
          "Possible with faster CPU",
          "Possible with more memory",
          "Possible only with AI",
        ],
        answer: 0,
        explanationAr: "استحالة منطقية قطرية لا حدود عتاد.",
        explanationEn: "Diagonal logical impossibility, not hardware limits.",
      },
      {
        questionAr: "حل مقترح لجدولة يتحقق بثوان وإيجاده الأمثل صعب جدا. فئة؟",
        questionEn:
          "Proposed schedule verifies in seconds, finding optimal very hard. Class?",
        optionsAr: ["P حتمًا", "NP صعبة غالبًا", "غير قابلة حساب", "خطية دائمًا"],
        optionsEn: [
          "Certainly P",
          "Often NP-hard",
          "Uncomputable",
          "Always linear",
        ],
        answer: 1,
        explanationAr: "تحقق سريع وإيجاد صعب توقيع NP.",
        explanationEn: "Fast verify, hard find is NP signature.",
      },
      {
        questionAr:
          "جدولة آلاف مهام بقيود وموعد تسليم قريب. استراتيجية هندسية؟",
        questionEn:
          "Scheduling thousands of constrained tasks with near deadline. Engineering strategy?",
        optionsAr: [
          "بحث أمثل شامل مهما طال",
          "رفض مشروع",
          "تقريب تجريبي جيد موثق بحدود",
          "عشوائية بلا قياس",
        ],
        optionsEn: [
          "Exhaustive optimal search however long",
          "Reject project",
          "Good documented heuristic approximation",
          "Randomness without measurement",
        ],
        answer: 2,
        explanationAr: "جيد كاف بزمن معقول يهزم أمثل مستحيل.",
        explanationEn:
          "Good enough in reasonable time beats impossible optimal.",
      },
      {
        questionAr: "حوسبة كمومية بواقعية اليوم؟",
        questionEn: "Quantum computing realistically today?",
        optionsAr: [
          "تسرع كل برامج فورًا",
          "تلغي تشفيرًا اليوم كليًا",
          "بديل هاتف قريب",
          "وعد بنيوي لمشاكل محددة وأجهزة صاخبة محدودة",
        ],
        optionsEn: [
          "Speeds all programs immediately",
          "Abolishes encryption entirely today",
          "Near phone replacement",
          "Structural promise for specific problems, noisy limited devices",
        ],
        answer: 3,
        explanationAr: "شور وغرور محددان لا سحر شامل.",
        explanationEn: "Shor and Grover are specific, not universal magic.",
      },
    ],
  },
  {
    slug: "databases-information-systems-overview",
    titleAr:
      "قواعد البيانات ونظم المعلومات لمحة: جداول وSQL وفهارس ومعاملات (Databases and information systems overview)",
    titleEn:
      "Databases and information systems overview: tables, SQL, indexes, and transactions",
    summaryAr:
      "بيانات تطبيقك أثمن من شيفرته: نموذج علائقي وجداول ومفاتيح وSQL استعلاما، وفهارس تسرع بحثا، ومعاملات ACID تحفظ سلامة مال وطلبات، وNoSQL واختيار مخزن حسب شكل بيانات وعمليات، قبل كورسات SQL وقواعد البيانات المتخصصة.",
    summaryEn:
      "Your application's data is more valuable than its code: relational model, tables, keys, and SQL querying, indexes speeding search, ACID transactions preserving money and order integrity, and NoSQL and store choice by data shape and operations, before specialized SQL and database courses.",
    duration: "65 دقيقة",
    source: "https://www.postgresql.org/docs/current/tutorial.html",
    prerequisitesAr: [
      "هياكل بيانات وتجزئة وشجرة بحث لمحة.",
      "ملفات وصلاحيات من أنظمة تشغيل.",
      "فكرة جدول صفوف وأعمدة من جداول حسابية.",
    ],
    prerequisitesEn: [
      "Data structures, hashing, and search tree overview.",
      "Files and permissions from operating systems.",
      "Rows and columns idea from spreadsheets.",
    ],
    objectivesAr: [
      "تصميم جداول بمفاتيح وعلاقات بلا تكرار مفسد.",
      "كتابة استعلام SQL اختيار وترشيح وربط وتجميع.",
      "شرح فهرس وكلفة كتابة مقابل سرعة قراءة.",
      "شرح معاملات ACID بمثال تحويل مال.",
      "اختيار علائقي أو NoSQL حسب بيانات وعمليات.",
    ],
    objectivesEn: [
      "Design tables with keys and relationships without corrupting duplication.",
      "Write SQL select, filter, join, and aggregate queries.",
      "Explain indexes and write cost versus read speed.",
      "Explain ACID transactions with money transfer example.",
      "Choose relational or NoSQL by data and operations.",
    ],
    explanationAr: [
      "قاعدة بيانات نظام يحفظ بيانات منظمة دائمة ويستعلمها ويحمي سلامتها تحت تزامن وفشل. نموذج علائقي: جداول صفوفها كيانات وأعمدتها خصائص، ومفتاح أساسي يعرف صفا، ومفتاح أجنبي يربط جداول. تطبيع (Normalization) يمنع تكرارا يفسد تحديثا: اسم عميل بمكانه واحد لا بكل طلب.",
      "SQL لغة تصريحية: تصف ماذا تريد باختيار وترشيح وربط وتجميع وترتيب، ومحسن استعلام يختار خطة تنفيذ وفهارس. استعلام جيد يقرأ كسؤال عمل واضح. حقن SQL ثغرة كلاسيكية عند دمج مدخل مستخدم بنص استعلام، وعلاجها استعلامات ممعلمة دائما لا تنقية يدوية.",
      "فهرس (Index) هيكل B-tree غالبا يسرع بحثا بعمود من مسح كامل O(n) للوغاريتمي، بكلفة مساحة وبطء كتابة تحدث فهارس. فهرس كل عمود عبء، وغياب فهرس عمود بحث متكرر كارثة أداء. قس استعلامات حقيقية وخطط تنفيذ قبل فهرسة عمياء.",
      "معاملة (Transaction) مجموعة عمليات كلها أو لا شيء بخصائص ACID: ذرية واتساق وعزل وديمومة. تحويل مال يخصم ويضيف معا أو يلغى كله عند فشل، وتزامن مستخدمين لا يفسد رصيدا. NoSQL وثائقي ومفتاح قيمة ورسمي يناسب أشكال بيانات ومرونة وتوسعا معينا، واختيار حسب علاقات واتساق وعمليات لا موضة.",
    ],
    explanationEn: [
      "A database system stores organized persistent data, queries it, and protects integrity under concurrency and failure. Relational model: tables whose rows are entities and columns attributes, primary key identifying a row, foreign key linking tables. Normalization prevents duplication corrupting updates: customer name in one place, not every order.",
      "SQL is declarative: describe what you want with select, filter, join, aggregate, order; query optimizer chooses execution plan and indexes. A good query reads as a clear business question. SQL injection is a classic flaw when merging user input into query text; cure is parameterized queries always, not manual sanitizing.",
      "An index, usually B-tree structure, speeds column search from full scan O(n) to logarithmic, at space cost and write slowdown updating indexes. Indexing every column is burden; missing index on frequent search column is performance disaster. Measure real queries and execution plans before blind indexing.",
      "A transaction is operations all-or-nothing with ACID properties: atomicity, consistency, isolation, durability. Money transfer debits and credits together or rolls back wholly on failure; concurrent users do not corrupt balance. NoSQL document, key-value, and graph fit certain data shapes, flexibility, and scaling; choose by relationships, consistency, and operations, not fashion.",
    ],
    sections: [
      {
        title: {
          ar: "جداول ومفاتيح وعلاقات بلا تكرار (Tables, keys, and relationships without duplication)",
          en: "Tables, keys, and relationships without duplication",
        },
        paragraphs: {
          ar: [
            "متجر: عملاء وطلبات ومنتجات وبنود طلب. طلب يشير لعميل بمفتاح أجنبي، وبند يربط طلبا ومنتجا بكمية وسعر وقت شراء. تغيير اسم عميل يحدث مرة، وحذف عميل بطلبات يمنع أو يعامل بسياسة. تصميم مخطط جيد يمنع بيانات مستحيلة قبل أن تولد.",
            "قيود قاعدة بيانات (فريد وغير فارغ وفحص ومفتاح أجنبي) حارس أخير حتى لو أخطأ تطبيق. سلامة بيانات مسؤولية مشتركة مخطط وشيفرة واختبارات.",
          ],
          en: [
            "Store: customers, orders, products, order items. Order references customer by foreign key; item links order and product with quantity and purchase-time price. Customer name changes once; deleting customer with orders is prevented or policy-handled. Good schema design prevents impossible data before birth.",
            "Database constraints (unique, not null, check, foreign key) are last guard even if application errs. Data integrity is shared responsibility of schema, code, and tests.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'customers = {1: "Sara", 2: "Omar"}\norders = [{"id": 10, "customer_id": 1, "total": 250},\n          {"id": 11, "customer_id": 2, "total": 90}]\nfor order in orders:\n    print(order["id"], customers[order["customer_id"]], order["total"])',
          explanation: {
            ar: "مفتاح أجنبي يربط طلبا بعميل بلا تكرار اسم.",
            en: "Foreign key links order to customer without name duplication.",
          },
          expectedOutput: `10 Sara 250
11 Omar 90`,
        },
        table: {
          title: {
            ar: "قرار: علائقي أم NoSQL؟ (Decision: relational or NoSQL?)",
            en: "Decision: relational or NoSQL?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار غالبًا", "السبب"],
            en: ["Need", "Usual choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["علاقات ومعاملات مال", "علائقي SQL", "ACID وربط ناضج"],
              cellsEn: [
                "Relationships and money transactions",
                "Relational SQL",
                "ACID and mature joins",
              ],
            },
            {
              cellsAr: [
                "وثائق مرنة متغيرة شكل",
                "وثائقي NoSQL",
                "مخطط مرن وتوسع",
              ],
              cellsEn: [
                "Flexible changing documents",
                "Document NoSQL",
                "Flexible schema and scaling",
              ],
            },
            {
              cellsAr: ["ذاكرة مؤقتة مفتاح قيمة", "مفتاح قيمة", "سرعة وبساطة"],
              cellsEn: ["Key-value cache", "Key-value", "Speed and simplicity"],
            },
            {
              cellsAr: ["علاقات شبكية عميقة", "رسمي", "اجتياز علاقات طبيعي"],
              cellsEn: [
                "Deep network relationships",
                "Graph",
                "Natural relationship traversal",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صمّم مخططًا لأسئلة عملك",
            en: "Tip: design schema for your business questions",
          },
          body: {
            ar: "استعلامات متوقعة وعلاقات وقيود قبل جداول؛ مخطط يخدم أسئلة لا يخزن حقائق متناثرة.",
            en: "Expected queries, relationships, and constraints before tables; schema serves questions, not scattered facts.",
          },
        },
      },
      {
        title: {
          ar: "SQL استعلاما وفهرسا وحقنا ممنوعا (SQL querying, indexes, and forbidden injection)",
          en: "SQL querying, indexes, and forbidden injection",
        },
        paragraphs: {
          ar: [
            "استعلام مبيعات شهرية بعميل يجمع ويربط ويرشح ويرتب، ومحسن يختار فهارس وخططا. اقرأ خطة تنفيذ عند بطء: مسح كامل جدول ضخم علامة فهرس غائب أو استعلام غير قابل فهرسة. أرقام قبل حدس دائما.",
            "مدخل مستخدم لا يدمج نص استعلام أبدا؛ معلمات مربوطة تفصل شيفرة عن بيانات فتمنع حقنا. قاعدة أمان واحدة تحفظ قواعد بيانات عالم كامل إن طبقت بلا استثناء.",
          ],
          en: [
            "A monthly sales by customer query aggregates, joins, filters, orders; optimizer chooses indexes and plans. Read execution plan when slow: full scan of huge table signals missing index or unindexable query. Numbers before intuition always.",
            "User input never merges into query text; bound parameters separate code from data preventing injection. One security rule protects a world's databases if applied without exception.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE orders (id INTEGER, customer TEXT, total INTEGER)")\ndb.executemany("INSERT INTO orders VALUES (?, ?, ?)",\n               [(1, "Sara", 250), (2, "Omar", 90), (3, "Sara", 150)])\nfor row in db.execute(\n    "SELECT customer, SUM(total) FROM orders GROUP BY customer ORDER BY 2 DESC"):\n    print(row)',
          explanation: {
            ar: "SQL حقيقي بتجميع وترتيب ومعلمات آمنة.",
            en: "Real SQL with aggregation, ordering, safe parameters.",
          },
          expectedOutput: `('Sara', 400)
('Omar', 90)`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حقن SQL يبدأ بدمج مدخل بنص",
            en: "Warning: SQL injection starts by merging input into text",
          },
          body: {
            ar: "استعلامات ممعلمة دائمًا بلا استثناء؛ تنقية يدوية تنسى حالة وتفتح قاعدة كاملة.",
            en: "Parameterized queries always without exception; manual sanitizing forgets a case and opens a whole database.",
          },
        },
      },
      {
        title: {
          ar: "معاملات ACID وتزامن وفشل (ACID transactions, concurrency, and failure)",
          en: "ACID transactions, concurrency, and failure",
        },
        paragraphs: {
          ar: [
            "تحويل بين حسابين: خصم وإضافة وسجل، إن انقطع كهرباء بينها تعيد قاعدة بيانات عند إقلاع حالة متسقة بلا مال مخلوق أو مفقود. عزل يمنع قراءة نصف تحويل، وديمومة تعني ملتزم يبقى بعد عطل. أنظمة مال وحجز ومخزون تعيش على هذه الضمانات.",
            "نسخ احتياطي ونسخ متماثل وتوسع قراءة طبقات لاحقة، لكن معاملة صحيحة أساس لا يعوضه نسخ سريع لبيانات فاسدة.",
          ],
          en: [
            "Transfer between accounts: debit, credit, record; if power cuts between, database recovers consistent state on restart with no created or lost money. Isolation prevents reading half a transfer; durability means committed survives crash. Money, booking, and inventory systems live on these guarantees.",
            "Backup, replication, and read scaling are later layers, but correct transactions are a foundation fast copying of corrupt data cannot replace.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE accounts (name TEXT, balance INTEGER)")\ndb.executemany("INSERT INTO accounts VALUES (?, ?)", [("A", 100), ("B", 50)])\nwith db:  # transaction: all or nothing\n    db.execute("UPDATE accounts SET balance = balance - 30 WHERE name = \'A\'")\n    db.execute("UPDATE accounts SET balance = balance + 30 WHERE name = \'B\'")\nprint(list(db.execute("SELECT * FROM accounts ORDER BY name")))',
          explanation: {
            ar: "تحويل مال معاملة ذرية كلها أو لا شيء.",
            en: "Money transfer as atomic all-or-nothing transaction.",
          },
          expectedOutput: "[('A', 70), ('B', 80)]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اتساق يسبق سرعة في مال وحجز",
            en: "Note: consistency precedes speed in money and booking",
          },
          body: {
            ar: "رصيد خاطئ سريع أسوأ من رد أبطأ صحيح؛ اختر ضمانات حسب حساسية بيانات.",
            en: "Fast wrong balance is worse than slower correct response; choose guarantees by data sensitivity.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جدول واحد عملاق بكل شيء مكرر",
          en: "Mistake: one giant table with everything duplicated",
        },
        body: {
          ar: "تكرار يفسد تحديثا ويخلق تناقضات؛ علاقات ومفاتيح وتطبيع مدروس.",
          en: "Duplication corrupts updates and creates contradictions; relationships, keys, thoughtful normalization.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فهرسة كل عمود احتياطًا",
          en: "Mistake: indexing every column just in case",
        },
        body: {
          ar: "فهارس تكلف كتابة ومساحة وصيانة؛ فهرس بقياس استعلامات حقيقية.",
          en: "Indexes cost writes, space, maintenance; index by real query measurement.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: NoSQL يعني بلا تصميم مخطط",
          en: "Mistake: NoSQL means no schema design",
        },
        body: {
          ar: "شكل وثيقة وعمليات واتساق تصمم بعناية أكبر أحيانا؛ مرونة لا فوضى.",
          en: "Document shape, operations, and consistency design carefully, sometimes more; flexibility is not chaos.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مخطط مكتبة واستعلامات (Exercise: library schema and queries)",
          en: "Exercise: library schema and queries",
        },
        prompt: {
          ar: "صمم جداول كتب وأعضاء واستعارات بمفاتيح وقيود، واكتب استعلام كتب متأخرة وأكثر أعضاء استعارة.",
          en: "Design books, members, loans tables with keys and constraints; write overdue books and top borrowing members queries.",
        },
        requirements: {
          ar: [
            "مخطط ثلاث جداول بعلاقات واضحة.",
            "استعلامان SQL مكتوبان ومشروحان.",
          ],
          en: [
            "Three-table schema with clear relationships.",
            "Two written explained SQL queries.",
          ],
        },
        hint: {
          ar: "استعارة تربط كتابا وعضوا وتواريخ.",
          en: "Loan links book, member, and dates.",
        },
        solution: {
          language: "python",
          code: 'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE loans (book TEXT, member TEXT, due TEXT)")\ndb.executemany("INSERT INTO loans VALUES (?, ?, ?)",\n               [("Algorithms", "Sara", "2026-01-01"),\n                ("Networks", "Omar", "2027-01-01")])\nprint(list(db.execute(\n    "SELECT book, member FROM loans WHERE due < date(\'now\')")))',
          explanation: {
            ar: "مخطط واستعلام تأخير بتواريخ حقيقية.",
            en: "Schema and overdue query with real dates.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فهرس يقاس لا يخمن (Exercise: index measured, not guessed)",
          en: "Exercise: index measured, not guessed",
        },
        prompt: {
          ar: "أنشئ جدولا كبيرا نسبيا وقس بحثا بعمود قبل فهرس وبعده، وسجل زمنا وخطة واستنتاجا.",
          en: "Create a relatively large table, measure column search before and after index, record time, plan, conclusion.",
        },
        requirements: {
          ar: [
            "قياس قبل وبعد بأرقام فعلية.",
            "استنتاج كلفة كتابة مقابل قراءة.",
          ],
          en: [
            "Before/after measurement with real numbers.",
            "Write versus read cost conclusion.",
          ],
        },
        hint: {
          ar: "بيانات كافية تظهر فرقا لا عشر صفوف.",
          en: "Enough data shows difference, not ten rows.",
        },
        solution: {
          language: "python",
          code: 'import sqlite3, time\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (id INTEGER, code TEXT)")\ndb.executemany("INSERT INTO t VALUES (?, ?)",\n               [(i, f"C{i}") for i in range(50000)])\nstart = time.time()\ndb.execute("SELECT * FROM t WHERE code = \'C49999\'").fetchall()\nprint("before index ms:", round((time.time() - start) * 1000, 2))\ndb.execute("CREATE INDEX idx_code ON t(code)")\nstart = time.time()\ndb.execute("SELECT * FROM t WHERE code = \'C49999\'").fetchall()\nprint("after index ms:", round((time.time() - start) * 1000, 2))',
          explanation: {
            ar: "قياس فهرس بأرقام لا انطباعات.",
            en: "Index measurement in numbers, not impressions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "علائقي جداول ومفاتيح وعلاقات بلا تكرار مفسد.",
      "SQL تصريحي واستعلامات ممعلمة تمنع حقنا.",
      "فهرس سرعة قراءة بكلفة كتابة ومساحة.",
      "ACID معاملات كلها أو لا شيء بسلامة.",
      "مخزن يختار بعلاقات واتساق وعمليات لا موضة.",
    ],
    takeawaysEn: [
      "Relational tables, keys, relationships without corrupting duplication.",
      "Declarative SQL; parameterized queries prevent injection.",
      "Index read speed at write and space cost.",
      "ACID transactions all-or-nothing with integrity.",
      "Store chosen by relationships, consistency, operations, not fashion.",
    ],
    glossary: [
      {
        term: "نموذج علائقي (Relational model)",
        definition: {
          ar: "نموذج علائقي: جداول ومفاتيح وعلاقات.",
          en: "Tables, keys, and relationships.",
        },
      },
      {
        term: "لغة SQL",
        definition: {
          ar: "لغة استعلام تصريحية لقواعد علائقية.",
          en: "Declarative query language for relational databases.",
        },
      },
      {
        term: "فهرس (Index)",
        definition: {
          ar: "فهرس B-tree يسرع بحث عمود.",
          en: "B-tree speeding column search.",
        },
      },
      {
        term: "معاملة ACID (ACID transaction)",
        definition: {
          ar: "معاملة ذرية متسقة معزولة دائمة.",
          en: "Atomic, consistent, isolated, durable transaction.",
        },
      },
      {
        term: "مخازن NoSQL",
        definition: {
          ar: "مخازن وثائق ومفتاح قيمة ورسم مرنة.",
          en: "Flexible document, key-value, graph stores.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — CS demo: data with integrity\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (name TEXT, score INTEGER)")\ndb.executemany("INSERT INTO t VALUES (?, ?)", [("Sara", 90), ("Omar", 75)])\nprint(list(db.execute("SELECT name FROM t WHERE score >= 80")))',
    quiz: [
      {
        questionAr: "تحويل مال خصم ولم يضف لانقطاع كهرباء. ضمان يمنع فسادا؟",
        questionEn:
          "Money transfer debited but not credited due power cut. Guarantee preventing corruption?",
        optionsAr: [
          "فهرس أسرع",
          "ذرية معاملة ACID كلها أو لا شيء",
          "ضغط جدول",
          "اسم عمود أوضح",
        ],
        optionsEn: [
          "Faster index",
          "ACID transaction atomicity all-or-nothing",
          "Table compression",
          "Clearer column name",
        ],
        answer: 1,
        explanationAr: "معاملة تلغى كاملة عند فشل جزئي.",
        explanationEn: "Transaction rolls back wholly on partial failure.",
      },
      {
        questionAr:
          "بحث متكرر ببريد عميل في مليون صف بطيء مسحا كاملا. علاج أول؟",
        questionEn:
          "Repeated customer-email search in million rows slow full scan. First cure?",
        optionsAr: [
          "حذف عملاء قدامى",
          "تكرار جدول",
          "فهرس على عمود بريد بعد قياس",
          "إعادة تسمية قاعدة",
        ],
        optionsEn: [
          "Delete old customers",
          "Duplicate table",
          "Index on email column after measuring",
          "Rename database",
        ],
        answer: 2,
        explanationAr: "فهرس يحول مسحا خطيا لبحث لوغاريتمي.",
        explanationEn: "Index turns linear scan into logarithmic search.",
      },
      {
        questionAr: "مدخل مستخدم يدمج بنص SQL مباشرة. خطر وعلاج؟",
        questionEn: "User input merged directly into SQL text. Risk and cure?",
        optionsAr: [
          "بطء فقط وعلاج فهرس",
          "تشفير قرص وعلاج نسخ",
          "لا خطر إن كان مدخل قصيرا",
          "حقن SQL وعلاج استعلامات ممعلمة",
        ],
        optionsEn: [
          "Slowness only; cure index",
          "Disk encryption; cure backup",
          "No risk if input short",
          "SQL injection; cure parameterized queries",
        ],
        answer: 3,
        explanationAr: "معلمات تفصل شيفرة عن بيانات تماما.",
        explanationEn: "Parameters separate code from data completely.",
      },
      {
        questionAr: "اسم عميل مكرر بكل طلب وتغير في بعضها فقط. مشكلة تصميم؟",
        questionEn:
          "Customer name duplicated in every order, changed in some only. Design problem?",
        optionsAr: [
          "تكرار بلا تطبيع يخلق تناقض تحديث",
          "فهرس زائد",
          "معاملة طويلة",
          "منفذ شبكة خطأ",
        ],
        optionsEn: [
          "Unnormalized duplication creating update inconsistency",
          "Excess index",
          "Long transaction",
          "Wrong network port",
        ],
        answer: 0,
        explanationAr: "حقيقة بمكان واحد وعلاقة بمفتاح أجنبي.",
        explanationEn: "Fact in one place, relationship by foreign key.",
      },
    ],
  },
  {
    slug: "history-of-computing",
    titleAr:
      "تاريخ الحوسبة: من آلة تحليلية إلى إنترنت وذكاء اصطناعي (History of computing)",
    titleEn:
      "History of computing: from analytical engine to internet and artificial intelligence",
    summaryAr:
      "رحلة أفكار وبشر صنعت مجالك: خوارزميات خوارزمي وآلة باباج وبرمجة آدا لوفلايس وتورينغ وترانزستور ودوائر متكاملة وحاسوب شخصي وويب ومصدر مفتوح وهواتف وسحابة وذكاء اصطناعي، دروس تاريخ لمهندس يبني مستقبلا.",
    summaryEn:
      "A journey of ideas and people who made your field: al-Khwarizmi algorithms, Babbage engine, Ada Lovelace programming, Turing, transistor, integrated circuits, personal computer, web, open source, phones, cloud, and artificial intelligence—history lessons for an engineer building the future.",
    duration: "60 دقيقة",
    source: "https://www.computerhistory.org/timeline/",
    prerequisitesAr: [
      "دروس كورس كاملة تقريبا خريطة مجال.",
      "فضول بشر خلف تقنيات تستخدمها يوميا.",
      "تواريخ تقريبية وسياق أهم من حفظ دقيق.",
    ],
    prerequisitesEn: [
      "Nearly whole course as field map.",
      "Curiosity about people behind daily technologies.",
      "Approximate dates and context over exact memorization.",
    ],
    objectivesAr: [
      "تتبع خط زمني من خوارزمية لذكاء اصطناعي.",
      "نسب إسهامات محورية لأصحابها بعدل.",
      "شرح قفزات تقنية: ترانزستور ومتكاملة وويب.",
      "استخلاص دروس تصميم من تاريخ: معايير مفتوحة وتجريد.",
      "تمييز أسطورة مخترع وحيد عن عمل جماعي متراكم.",
    ],
    objectivesEn: [
      "Trace timeline from algorithm to artificial intelligence.",
      "Attribute pivotal contributions fairly to their makers.",
      "Explain technology leaps: transistor, integrated circuits, web.",
      "Draw design lessons from history: open standards and abstraction.",
      "Distinguish lone-inventor myth from cumulative collective work.",
    ],
    explanationAr: [
      "كلمة خوارزمية من اسم الخوارزمي عالم رياضيات بغداد القرن التاسع وكتابه في الحساب والجبر، وجبر Algebra من عنوانه. حسابات فلك وتقاويم وتجارة دفعت أدوات حساب عبر حضارات: عداد وأسطرلاب ولوغاريتمات وآلات ميكانيكية. علوم حاسوب وريث رياضيات وهندسة وفلسفة منطق عبر قرون لا اختراع مفاجئ.",
      "تشارلز باباج صمم محركا تحليليا ميكانيكيا قابلا برمجة ببطاقات في القرن التاسع عشر، وآدا لوفلايس كتبت خوارزمية له ورأت إمكانات تتجاوز أعدادا لموسيقى وصور، فتعد أول مبرمجة. آلان تورينغ عرّف حسابا بآلته وفك شيفرات حرب عالمية ببلتشلي، وكلود شانون ربط منطقا بولينيا بدوائر ونظرية معلومات.",
      "حواسيب إلكترونية مبكرة كـENIAC صمامات ضخمة، ثم ترانزستور 1947 صغر وسرع، ودائرة متكاملة جمعت مكونات بشريحة، وقانون مور ضاعف كثافة ترانزستورات دوريا عقودا. حواسيب رئيسية لمؤسسات، ثم شخصية لبيوت بثمانينيات، وواجهات رسومية وفأرة من مختبرات بحث، وبرمجيات بمنتجات جماهيرية.",
      "إنترنت من شبكات بحث ببروتوكولات TCP/IP مفتوحة، وويب تيم بيرنرز لي 1989 روابط وHTTP ومتصفح حر، ومصدر مفتوح لينكس وأدوات، وهواتف ذكية حواسيب جيب بحساسات ومتاجر تطبيقات، وسحابة حوسبة عند طلب، وذكاء اصطناعي تعلم عميق ببيانات ومعالجات رسومية ونماذج لغوية. كل قفزة تجريد ومعيار مفتوح وعمل جماعي متراكم.",
    ],
    explanationEn: [
      "The word algorithm comes from al-Khwarizmi, ninth-century Baghdad mathematician, and his book on calculation and algebra; algebra from its title. Astronomy, calendars, and trade drove calculating tools across civilizations: abacus, astrolabe, logarithms, mechanical machines. Computer science inherits mathematics, engineering, and logic philosophy over centuries, not sudden invention.",
      "Charles Babbage designed a programmable mechanical Analytical Engine with cards in the nineteenth century; Ada Lovelace wrote an algorithm for it and saw potential beyond numbers to music and images, regarded as first programmer. Alan Turing defined computation with his machine and broke wartime codes at Bletchley; Claude Shannon linked Boolean logic to circuits and information theory.",
      "Early electronic computers like ENIAC were huge vacuum tubes; transistor 1947 shrank and sped; integrated circuit gathered components on a chip; Moore's law doubled transistor density periodically for decades. Mainframes for institutions, then personal computers for homes in the eighties, graphical interfaces and mouse from research labs, software as mass products.",
      "Internet from research networks with open TCP/IP protocols; Tim Berners-Lee web 1989 with links, HTTP, free browser; open source Linux and tools; smartphones pocket computers with sensors and app stores; cloud on-demand computing; AI deep learning with data, GPUs, language models. Every leap is abstraction, open standard, and cumulative collective work.",
    ],
    sections: [
      {
        title: {
          ar: "خط زمني يربط دروس كورسك ببشرها (Timeline linking your course lessons to their people)",
          en: "Timeline linking your course lessons to their people",
        },
        paragraphs: {
          ar: [
            "خوارزمي خوارزمياتك، وبول منطقك، وتورينغ نظريتك، وشانون معلوماتك وتمثيلك، وباباج وآدا برمجتك، وبيرنرز لي ويبك. تاريخ ليس زخرفة؛ فهم سياق فكرة يعمق فهمها ويذكرك أن مجالك بشري متنوع عبر حضارات وأجناس ومؤسسات، وباب إسهامك مفتوح.",
            "نساء رائدات كثيرات: آدا، وغريس هوبر مترجمات وCOBOL ومصطلح تصحيح، وكاثرين جونسون حسابات فضاء، ومارغريت هاملتون برمجيات أبولو. نسب فضل بعدل جزء أخلاق مهنة وذاكرة مجال.",
          ],
          en: [
            "Al-Khwarizmi your algorithms, Boole your logic, Turing your theory, Shannon your information and representation, Babbage and Ada your programming, Berners-Lee your web. History is not decoration; understanding an idea's context deepens it and reminds you the field is humanly diverse across civilizations, genders, and institutions, and your contribution door is open.",
            "Many pioneering women: Ada, Grace Hopper compilers, COBOL, and debugging term, Katherine Johnson space calculations, Margaret Hamilton Apollo software. Fair attribution is professional ethics and field memory.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'timeline = [\n    (825, "al-Khwarizmi: algebra and algorithms"),\n    (1843, "Ada Lovelace: first published algorithm"),\n    (1936, "Turing: computability model"),\n    (1947, "transistor"),\n    (1989, "Berners-Lee: the web"),\n    (2007, "smartphone era"),\n]\nfor year, event in timeline:\n    print(year, event)',
          explanation: {
            ar: "خط زمني محوري من خوارزمية لهاتف ذكي.",
            en: "Pivotal timeline from algorithm to smartphone.",
          },
          expectedOutput: `825 al-Khwarizmi: algebra and algorithms
1843 Ada Lovelace: first published algorithm
1936 Turing: computability model
1947 transistor
1989 Berners-Lee: the web
2007 smartphone era`,
        },
        table: {
          title: {
            ar: "قرار: أي درس تاريخي لأي قرار اليوم؟ (Decision: which history lesson for which decision today?)",
            en: "Decision: which history lesson for which decision today?",
          },
          headers: {
            ar: ["الدرس", "قرار حديث", "مثال"],
            en: ["Lesson", "Modern decision", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "معايير مفتوحة تنتصر انتشارًا",
                "بروتوكولات وصيغ مفتوحة",
                "ويب وTCP/IP",
              ],
              cellsEn: [
                "Open standards win adoption",
                "Open protocols and formats",
                "Web and TCP/IP",
              ],
            },
            {
              cellsAr: [
                "تجريد يضاعف قدرة بشر",
                "لغات وأدوات أعلى مستوى",
                "مترجمات هوبر",
              ],
              cellsEn: [
                "Abstraction multiplies human power",
                "Higher-level languages and tools",
                "Hopper compilers",
              ],
            },
            {
              cellsAr: [
                "صمود بلا مركزية",
                "تصميم موزع متسامح فشل",
                "حزم إنترنت",
              ],
              cellsEn: [
                "Resilience without centralization",
                "Distributed fault-tolerant design",
                "Internet packets",
              ],
            },
            {
              cellsAr: [
                "أخلاق ومسؤولية مبكرة",
                "خصوصية وأمان بتصميم",
                "دروس تسريبات وتحيز",
              ],
              cellsEn: [
                "Early ethics and responsibility",
                "Privacy and security by design",
                "Leak and bias lessons",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مخترع وحيد أسطورة تبسيطية",
            en: "Note: lone inventor is simplifying myth",
          },
          body: {
            ar: "كل قفزة فرق ومؤسسات وأفكار سابقة متراكمة؛ نسب جماعي أصدق وألهم.",
            en: "Every leap is teams, institutions, and prior accumulated ideas; collective attribution is truer and more inspiring.",
          },
        },
      },
      {
        title: {
          ar: "قفزات عتاد: صمام وترانزستور وشريحة وهاتف (Hardware leaps)",
          en: "Hardware leaps: tube, transistor, chip, phone",
        },
        paragraphs: {
          ar: [
            "كل جيل عتاد أصغر وأسرع وأرخص وأقل طاقة لكل عملية بمراتب: غرفة صمامات لهاتف جيب أقوى بملايين مرات. قانون مور تباطأ فيزيائيا لكن معماريات متخصصة وGPU ومسرعات ذكاء اصطناعي تواصل مكاسب بتصميم لا تصغير فقط.",
            "برمجيات تستغل عتادا جديدا بعد سنوات غالبا: واجهات رسومية وويب وجوال وذكاء اصطناعي انتظرت قدرة وانتشارا. توقيت منتج تقنية ونضج نظام بيئي معا.",
          ],
          en: [
            "Each hardware generation smaller, faster, cheaper, less energy per operation by orders: a room of tubes to a pocket phone millions of times stronger. Moore's law slowed physically, but specialized architectures, GPUs, and AI accelerators continue gains by design, not shrinking alone.",
            "Software often exploits new hardware years later: graphical interfaces, web, mobile, and AI waited for capability and spread. Product timing is technology and ecosystem maturity together.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'eras = [("ENIAC room", 1945), ("mainframe", 1960),\n        ("personal computer", 1981), ("web", 1989),\n        ("smartphone", 2007), ("cloud + AI", 2020)]\nfor name, year in eras:\n    print(year, name)',
          explanation: {
            ar: "عصور عتاد وبرمجيات متعاقبة.",
            en: "Successive hardware and software eras.",
          },
          expectedOutput: `1945 ENIAC room
1960 mainframe
1981 personal computer
1989 web
2007 smartphone
2020 cloud + AI`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تعلّم مبادئ تبقى لا أدوات عابرة",
            en: "Tip: learn enduring principles, not passing tools",
          },
          body: {
            ar: "أدوات كل عقد تتغير وخوارزميات ومنطق وأنظمة تبقى؛ تاريخ يثبت استثمار أساسك.",
            en: "Each decade's tools change; algorithms, logic, and systems endure—history proves your foundation investment.",
          },
        },
      },
      {
        title: {
          ar: "ويب مفتوح ومصدر مفتوح وسحابة وذكاء اصطناعي (Open web, open source, cloud, and AI)",
          en: "Open web, open source, cloud, and AI",
        },
        paragraphs: {
          ar: [
            "بيرنرز لي أطلق ويب بلا براءة احتكار فانتشر عالميا، ولينكس ومصدر مفتوح بنيا خوادم وهواتف وأدوات تعلمك. سحابة حولت عتادا لخدمة عند طلب فأطلقت شركات ناشئة بلا مراكز بيانات. تعلم عميق ببيانات ضخمة وGPU ونماذج لغوية يعيد تشكيل برمجة وبحث وإنتاجية الآن، بفرص ومخاطر تحيز وخصوصية ووظائف.",
            "موجة ذكاء اصطناعي لا تلغي أساسياتك بل ترفع قيمتها: من يفهم بيانات وخوارزميات وأنظمة وأمنا يقيم مخرجات نموذج ويبني حوله منتجا موثوقا، ومن يعتمد نسخا أعمى يرث أخطاءه.",
          ],
          en: [
            "Berners-Lee released the web without patent monopoly so it spread globally; Linux and open source built servers, phones, and your learning tools. Cloud turned hardware into on-demand service launching startups without data centers. Deep learning with big data, GPUs, and language models reshapes programming, search, and productivity now, with opportunities and risks of bias, privacy, and jobs.",
            "The AI wave does not abolish your foundations but raises their value: whoever understands data, algorithms, systems, and security evaluates model output and builds reliable product around it; blind copying inherits its errors.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'waves = ["mainframe", "personal computer", "web",\n         "mobile", "cloud", "AI"]\nfor i, wave in enumerate(waves, 1):\n    print(i, wave)\nprint("each wave built on open standards and abstraction")',
          explanation: {
            ar: "موجات حوسبة متعاقبة تبني على سابقتها.",
            en: "Successive computing waves building on previous.",
          },
          expectedOutput: `1 mainframe
2 personal computer
3 web
4 mobile
5 cloud
6 AI
each wave built on open standards and abstraction`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كل موجة وعدت بنهاية برمجة",
            en: "Warning: every wave promised programming's end",
          },
          body: {
            ar: "أدوات أعلى مستوى غيرت عمل مبرمج ولم تلغ حاجة فهم وتصميم ومسؤولية؛ تكيف بأساس قوي.",
            en: "Higher-level tools changed programmer work without abolishing need for understanding, design, and responsibility; adapt with strong foundations.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تاريخ تقنية قائمة مخترعين منفردين",
          en: "Mistake: tech history as lone inventor list",
        },
        body: {
          ar: "فرق ومؤسسات وحضارات متراكمة؛ تبسيط بطولي يشوه فهما وينسب فضلا بغير عدل.",
          en: "Teams, institutions, and civilizations accumulate; heroic simplification distorts understanding and misattributes credit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جديد يعني أفضل دائمًا",
          en: "Mistake: new always means better",
        },
        body: {
          ar: "تقنيات ناضجة مستقرة تخدم مليارات؛ تبن جديدا بقياس حاجة ونضج لا موضة.",
          en: "Mature stable technologies serve billions; adopt new by measured need and maturity, not fashion.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: ذكاء اصطناعي يلغي أساسيات",
          en: "Mistake: AI abolishes foundations",
        },
        body: {
          ar: "يرفع قيمة فهم بيانات وأنظمة وأمن وتقييم؛ نسخ أعمى يرث أخطاء نموذج.",
          en: "It raises value of data, systems, security, evaluation understanding; blind copying inherits model errors.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سيرة فكرة واحدة (Exercise: biography of one idea)",
          en: "Exercise: biography of one idea",
        },
        prompt: {
          ar: "اختر فكرة من كورسك (خوارزمية، بوابة، حزمة، مترجم) وتتبع أصلها وتطورها وأثرها اليوم بمصادر موثوقة.",
          en: "Pick one course idea (algorithm, gate, packet, compiler), trace origin, evolution, and today's impact with reliable sources.",
        },
        requirements: {
          ar: ["خط زمني ثلاث محطات على الأقل.", "مصدران موثوقان مذكوران."],
          en: [
            "Timeline of at least three milestones.",
            "Two reliable sources cited.",
          ],
        },
        hint: {
          ar: "متاحف حوسبة وجامعات مصادر ممتازة.",
          en: "Computing museums and universities are excellent sources.",
        },
        solution: {
          language: "python",
          code: 'idea = "compiler"\nmilestones = [(1952, "Hopper A-0"), (1957, "FORTRAN"),\n              (1970, "C and Unix"), (2020, "JIT and AI-assisted code")]\nprint(idea)\nfor year, event in milestones:\n    print(year, event)',
          explanation: {
            ar: "سيرة فكرة تربط ماضيا بحاضر عملك.",
            en: "Idea biography links past to your present work.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: درس تاريخي لقرار منتج (Exercise: history lesson for a product decision)",
          en: "Exercise: history lesson for a product decision",
        },
        prompt: {
          ar: "اختر قرار منتج حديث (صيغة مفتوحة، مصدر مفتوح، سحابة) وبرره بدرس تاريخي ومقايضة صريحة.",
          en: "Pick a modern product decision (open format, open source, cloud) and justify with a history lesson and explicit trade-off.",
        },
        requirements: {
          ar: [
            "قرار ودرس تاريخي مرتبط بوضوح.",
            "مقايضة واحدة على الأقل مصرحة.",
          ],
          en: [
            "Decision and history lesson clearly linked.",
            "At least one explicit trade-off.",
          ],
        },
        hint: {
          ar: "ويب مفتوح مقابل منصات مغلقة مثال غني.",
          en: "Open web versus closed platforms is a rich example.",
        },
        solution: {
          language: "python",
          code: 'decision = "use open data formats"\nlesson = "web spread because standards were open"\ntradeoff = "less lock-in, more compatibility work"\nprint(decision)\nprint("lesson:", lesson)\nprint("trade-off:", tradeoff)',
          explanation: {
            ar: "تاريخ يرشد قرارا لا يزين عرضا.",
            en: "History guides a decision, not decorates a presentation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خوارزمية وجبر من حضارة عربية إسلامية وريث عالمي.",
      "باباج وآدا وتورينغ وشانون أسسوا برمجة وحسابا ومعلومات.",
      "ترانزستور وشريحة وقانون مور صغروا حوسبة لجيب.",
      "معايير مفتوحة ومصدر مفتوح نشرا ويب وأدوات.",
      "ذكاء اصطناعي موجة ترفع قيمة أساسيات لا تلغيها.",
    ],
    takeawaysEn: [
      "Algorithm and algebra from Arab-Islamic civilization, global heritage.",
      "Babbage, Ada, Turing, and Shannon founded programming, computation, information.",
      "Transistor, chip, and Moore's law shrank computing to pocket.",
      "Open standards and open source spread web and tools.",
      "AI wave raises foundations value, not abolishes.",
    ],
    glossary: [
      {
        term: "المحرك التحليلي (Analytical Engine)",
        definition: {
          ar: "محرك باباج التحليلي القابل برمجة ميكانيكيا.",
          en: "Babbage programmable mechanical engine.",
        },
      },
      {
        term: "ترانزستور (Transistor)",
        definition: {
          ar: "ترانزستور: مفتاح إلكتروني صغر حوسبة.",
          en: "Electronic switch shrinking computing.",
        },
      },
      {
        term: "قانون مور (Moore's law)",
        definition: {
          ar: "قانون مور: تضاعف كثافة ترانزستورات دوريا.",
          en: "Periodic doubling of transistor density.",
        },
      },
      {
        term: "معيار مفتوح / مصدر مفتوح (Open standard / Source)",
        definition: {
          ar: "معيار ومصدر مفتوحان انتشار وتعاون.",
          en: "Open standard and source: spread and collaboration.",
        },
      },
      {
        term: "تعلم عميق (Deep learning)",
        definition: {
          ar: "تعلم عميق: شبكات عصبية ببيانات وGPU.",
          en: "Neural networks with data and GPUs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — CS demo: ideas have lineage\nlineage = ["al-Khwarizmi", "Ada Lovelace", "Turing",\n           "Shannon", "Berners-Lee", "open source"]\nprint(" -> ".join(lineage))',
    quiz: [
      {
        questionAr: "كلمة Algorithm مشتقة تاريخيًا من؟",
        questionEn: "Word algorithm historically derives from?",
        optionsAr: [
          "اسم شركة حواسيب",
          "كلمة يونانية لشريحة",
          "اسم الخوارزمي عالم رياضيات بغداد",
          "مخترع ترانزستور",
        ],
        optionsEn: [
          "Computer company name",
          "Greek word for chip",
          "Name of al-Khwarizmi, Baghdad mathematician",
          "Transistor inventor",
        ],
        answer: 2,
        explanationAr: "جبر وخوارزمية إرث رياضيات عربية إسلامية.",
        explanationEn:
          "Algebra and algorithm are Arab-Islamic mathematics heritage.",
      },
      {
        questionAr: "آدا لوفلايس أهميتها أساسًا؟",
        questionEn: "Ada Lovelace's main significance?",
        optionsAr: [
          "اختراع ترانزستور",
          "تأسيس ويب",
          "بناء أول هاتف",
          "خوارزمية منشورة لمحرك تحليلي ورؤية إمكانات تتجاوز أعدادا",
        ],
        optionsEn: [
          "Inventing transistor",
          "Founding web",
          "Building first phone",
          "Published algorithm for Analytical Engine and vision beyond numbers",
        ],
        answer: 3,
        explanationAr: "أول مبرمجة ورؤية حوسبة عامة مبكرة.",
        explanationEn: "First programmer and early general-computing vision.",
      },
      {
        questionAr: "ويب انتشر عالميا بسرعة عامل حاسم؟",
        questionEn: "Web spread globally fast, decisive factor?",
        optionsAr: [
          "معايير مفتوحة بلا احتكار براءة",
          "عتاد سري",
          "لغة واحدة إجبارية",
          "خادم مركزي واحد",
        ],
        optionsEn: [
          "Open standards without patent monopoly",
          "Secret hardware",
          "One mandatory language",
          "One central server",
        ],
        answer: 0,
        explanationAr: "انفتاح بيرنرز لي أطلق انتشارا عالميا.",
        explanationEn: "Berners-Lee openness launched global spread.",
      },
      {
        questionAr: "موجة ذكاء اصطناعي أثرها على أساسيات علوم حاسوب؟",
        questionEn: "AI wave effect on CS foundations?",
        optionsAr: [
          "تلغي حاجة فهم كليًا",
          "ترفع قيمة فهم بيانات وأنظمة وأمن وتقييم",
          "تجعل خوارزميات بلا معنى",
          "تمنع برمجة بشرية",
        ],
        optionsEn: [
          "Abolishes understanding need entirely",
          "Raises value of data, systems, security, evaluation understanding",
          "Makes algorithms meaningless",
          "Prevents human programming",
        ],
        answer: 1,
        explanationAr: "نموذج قوي يحتاج مهندسا يقيم ويبني موثوقا.",
        explanationEn:
          "Powerful model needs engineer evaluating and building reliably.",
      },
    ],
  },
];
