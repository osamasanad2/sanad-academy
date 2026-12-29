import type { CourseLesson } from "@/data/course-types";

export const compilersUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "loop-optimizations-inlining",
    titleAr:
      "تحسين الحلقات (Loop Optimizations) والتضمين (Inlining): نقل الثابت وفك الحلقة ومتغيرات الاستقراء",
    titleEn:
      "Loop optimizations and inlining: invariant motion, unrolling, and induction variables",
    summaryAr:
      "الحلقات حيث يقضي البرنامج وقته، فتحسينها أعلى عائد: نقل حساب ثابت الحلقة (Loop-Invariant Code Motion) خارجها، فك الحلقة (Unrolling) لتقليل قفزات وكشف توازي، متغيرات استقراء (Induction Variables) تخفض ضربًا لجمع، تضمين دوال (Inlining) يلغي كلفة نداء ويفتح تحسينات عبر الحدود، وتوجيه متجهي (Vectorization) يستعمل تعليمات SIMD. نتعلم شروط أمان كل تحويل وكلفته في حجم الشيفرة.",
    summaryEn:
      "Loops are where programs spend their time, so optimizing them pays most: loop-invariant code motion hoists constant computation out, unrolling reduces jumps and exposes parallelism, induction variables reduce multiplication to addition, function inlining eliminates call cost and opens cross-boundary optimizations, and vectorization uses SIMD instructions. We learn each transform's safety conditions and code-size cost.",
    duration: "80 دقيقة",
    source: "https://llvm.org/docs/Vectorizers.html",
    prerequisitesAr: [
      "الدرس السابق: التحسينات المحلية.",
      "رسم تدفق وحياة متغيرات؛ الحلقة سهم راجع وكتل هيمنة.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Local optimizations.",
      "Control flow and liveness; a loop is a back edge and dominating blocks.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "كشف حساب ثابت حلقة ونقله لقبلها بأمان.",
      "فك حلقة بمعامل وموازنة كلفة حجم مقابل سرعة.",
      "تخفيض متغير استقراء من ضرب متكرر إلى جمع.",
      "قرار تضمين دالة بمعايير حجم وسخونة وفتح تحسينات.",
      "شرح توجيه متجهي SIMD وشروط عدم تداخل ذاكرة.",
    ],
    objectivesEn: [
      "Detect loop-invariant computation and hoist it before the loop safely.",
      "Unroll a loop by a factor, balancing size cost against speed.",
      "Reduce an induction variable from repeated multiplication to addition.",
      "Decide function inlining by size, hotness, and unlocked optimizations.",
      "Explain SIMD vectorization and memory non-aliasing conditions.",
    ],
    explanationAr: [
      "حساب لا تتغير مدخلاته داخل الحلقة ثابت حلقة (Loop-Invariant): حد طول قائمة، أو حاصل ضرب ثابتين، أو قراءة حقل لا يُكتب. نقله إلى ما قبل الحلقة (LICM) يحسبه مرة بدل كل تكرار. شروط الأمان: لا آثار جانبية، ولا استثناء محتمل يصبح مؤكدًا إن لم تدخل الحلقة أصلًا، ولا كتابة وسيطة لمدخلاته في أي مسار داخل الحلقة.",
      "فك الحلقة (Unrolling) يكرر جسمها عدة مرات في تكرار واحد: قفزات وفحوص حدود أقل، وتعليمات مستقلة أكثر لجدولة المعالج وتوجيهه المتجهي. الثمن حجم شيفرة أكبر قد يضر ذاكرة تعليمات مخبأة، وبقايا تكرارات لا تقبل القسمة على معامل الفك تحتاج حلقة بقايا. الفك الجزئي بمعامل صغير غالبًا نقطة التوازن.",
      "متغير الاستقراء (Induction Variable) يتغير بخطوة ثابتة كل تكرار كمؤشر حلقة، والتعبيرات الخطية فيه كعنوان عنصر مصفوفة i*8+base يمكن تخفيضها لمتغير مساعد يزيد بمقدار ثابت جمعًا بدل ضرب كل مرة. تحليل متغيرات الاستقراء يتعرف هذه العائلات ويستبدلها، وهو من أقدم تحسينات المترجمات وأكثرها عائدًا في حلقات المصفوفات.",
      "التضمين (Inlining) نسخ جسم دالة مكان ندائها: يلغي كلفة إطار ونداء، والأهم يفتح تحسينات عبر الحد: ثوابت وسائط تنتشر، فروع تموت، حلقات تندمج. ثمنه حجم شيفرة وضغط ذاكرة تعليمات. قراره توازن حجم جسم وسخونة موقع نداء وعدد مواقع: دالة صغيرة ساخنة تضمّن، ضخمة باردة تبقى نداء. التضمين بوابة أغلب تحسينات البرامج الحقيقية.",
    ],
    explanationEn: [
      "Computation whose inputs never change inside a loop is loop-invariant: a list length bound, a product of constants, a field read never written. Hoisting it before the loop (LICM) computes it once instead of per iteration. Safety conditions: no side effects, no possible exception becoming certain if the loop never enters, and no intervening write to its inputs on any loop path.",
      "Loop unrolling repeats the body several times per iteration: fewer jumps and bound checks, more independent instructions for processor scheduling and vectorization. The cost is larger code that may hurt instruction cache, and remainder iterations not divisible by the unroll factor need a remainder loop. Partial unrolling by a small factor is usually the balance point.",
      "An induction variable changes by a constant step each iteration, like a loop index, and linear expressions in it, like array element address i*8+base, can reduce to a helper variable increasing by a constant addition instead of multiplying each time. Induction-variable analysis recognizes these families and replaces them, among the oldest and highest-yield compiler optimizations in array loops.",
      "Inlining copies a function body at its call site: it eliminates frame and call cost, and more importantly opens cross-boundary optimizations: argument constants propagate, branches die, loops fuse. Its cost is code size and instruction-cache pressure. The decision balances body size, call-site hotness, and site count: a small hot function inlines; a huge cold one stays a call. Inlining is the gateway to most real-program optimizations.",
    ],
    sections: [
      {
        title: {
          ar: "نقل ثابت الحلقة خارجها",
          en: "Hoisting loop invariants out",
        },
        paragraphs: {
          ar: [
            "داخل حلقة معالجة عناصر، حساب scale*offset أو قراءة config.factor لا يتغيران: احسبهما قبل الحلقة مرة. المترجم يحتاج إثبات عدم كتابة مدخلاتهما داخل الحلقة بما فيها عبر نداءات ومؤشرات مستعارة؛ عند الشك يبقي الحساب مكانه محافظًا.",
            "اكتب أنت الثابت خارج الحلقة حين يكون واضحًا؛ تساعد المترجم والقارئ وتوثق قصدك أن القيمة ثابتة فعلًا.",
          ],
          en: [
            "Inside an element-processing loop, computing scale*offset or reading config.factor never changes: compute them once before the loop. The compiler must prove their inputs are not written inside the loop, including through calls and aliased pointers; under doubt it conservatively leaves computation in place.",
            "Write invariants outside the loop yourself when clear; you help compiler and reader and document your intent that the value truly is constant.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# LICM: invariant computation hoisted out of the loop\nimport time\ndef slow(data, scale, offset):\n    out = []\n    for x in data:\n        factor = scale * offset + 1   # invariant: recomputed each time\n        out.append(x * factor)\n    return out\ndef fast(data, scale, offset):\n    factor = scale * offset + 1       # hoisted: computed once\n    return [x * factor for x in data]\ndata = list(range(1000))\nprint(slow(data, 2, 3)[:5])\nprint(fast(data, 2, 3)[:5])\nprint('same result, invariant computed once')",
          explanation: {
            ar: "مثال عملي على: نقل ثابت الحلقة خارجها.",
            en: "Worked example: Hoisting loop invariants out.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي تحسين حلقة يناسب؟",
            en: "Decision: which loop optimization fits?",
          },
          headers: {
            ar: ["الحالة", "التحسين", "الحذر"],
            en: ["Situation", "Optimization", "Caution"],
          },
          rows: [
            {
              cellsAr: [
                "حساب ثابت داخل حلقة",
                "نقل ثابت LICM",
                "استثناء أو أثر جانبي",
              ],
              cellsEn: [
                "Invariant computation in loop",
                "LICM hoisting",
                "Exception or side effect",
              ],
            },
            {
              cellsAr: [
                "حلقة صغيرة ساخنة",
                "فك جزئي",
                "حجم شيفرة وذاكرة تعليمات",
              ],
              cellsEn: [
                "Small hot loop",
                "Partial unrolling",
                "Code size, instruction cache",
              ],
            },
            {
              cellsAr: [
                "عنوان مصفوفة بمؤشر",
                "تخفيض متغير استقراء",
                "فيض مؤشر عند حدود",
              ],
              cellsEn: [
                "Array address by index",
                "Induction reduction",
                "Index overflow at bounds",
              ],
            },
            {
              cellsAr: [
                "عناصر مستقلة متشابهة",
                "توجيه متجهي SIMD",
                "تداخل ذاكرة محتمل",
              ],
              cellsEn: [
                "Independent similar elements",
                "SIMD vectorization",
                "Possible memory aliasing",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قِس قبل أن تحسّن حلقة",
            en: "Note: measure before optimizing a loop",
          },
          body: {
            ar: "حلقة باردة نادرًا ما تنفذ لا تستحق تعقيدًا؛ ملف أداء يحدد الساخن الحقيقي أولًا.",
            en: "A cold rarely executed loop deserves no complexity; a profiler identifies the truly hot first.",
          },
        },
      },
      {
        title: {
          ar: "فك وتوجيه متجهي",
          en: "Unrolling and vectorization",
        },
        paragraphs: {
          ar: [
            "فك بمعامل أربعة يعالج أربعة عناصر بتكرار واحد وفحص حدود واحد، ويعرض أربع عمليات مستقلة لخط أنابيب المعالج. التوجيه المتجهي أبعد: تعليمة SIMD واحدة تعالج 4 أو 8 أو 16 عنصرًا معًا في سجل عريض. شرطه استقلال التكرارات: لا كتابة عنصر تقرؤه تكرارات أخرى، أو إثبات عدم تداخل المصفوفتين.",
            "تلميحات للمترجم مثل restrict في C أو شرائح منفصلة في لغات آمنة تفتح التوجيه المتجهي بإثبات عدم التداخل الذي يعجز التحليل وحده عنه.",
          ],
          en: [
            "Unrolling by four processes four elements per iteration with one bound check, exposing four independent operations to the processor pipeline. Vectorization goes further: one SIMD instruction processes 4, 8, or 16 elements together in a wide register. Its condition is iteration independence: no element write read by other iterations, or proven non-aliasing of the arrays.",
            "Hints to the compiler like restrict in C or disjoint slices in safe languages unlock vectorization by proving non-aliasing analysis alone cannot.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Unrolling by 4 with a remainder loop\ndef sum_unrolled(a):\n    total = 0; i = 0; n = len(a)\n    while i + 4 <= n:\n        total += a[i] + a[i+1] + a[i+2] + a[i+3]\n        i += 4\n    while i < n:      # remainder\n        total += a[i]; i += 1\n    return total\nprint(sum_unrolled(list(range(1, 11))))  # 55\nprint('fewer bound checks, independent adds exposed')",
          explanation: {
            ar: "مثال عملي على: فك وتوجيه متجهي.",
            en: "Worked example: Unrolling and vectorization.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اجعل الحلقة بسيطة قابلة للتوجيه",
            en: "Tip: keep loops simple and vectorizable",
          },
          body: {
            ar: "جسم حلقة بلا نداءات مجهولة وفروع معقدة وتداخل ذاكرة يوجّهه المترجم متجهيًا تلقائيًا غالبًا.",
            en: "A loop body without unknown calls, complex branches, and memory aliasing is usually auto-vectorized by the compiler.",
          },
        },
      },
      {
        title: {
          ar: "تضمين يفتح تحسينات عبر الحدود",
          en: "Inlining opens cross-boundary optimizations",
        },
        paragraphs: {
          ar: [
            "دالة مربع صغيرة تُنادى بثابت 5 داخل حلقة: التضمين يكشف 5*5 فيطوى 25 ويموت النداء والحساب معًا. بلا تضمين حدود الدالة جدار لا يعبره انتشار الثوابت. لهذا ترتيب الممرات يضع التضمين مبكرًا ثم تحسينات محلية وحلقات بعده.",
            "التضمين المفرط ينفخ الشيفرة ويبطئ ذاكرة التعليمات ويطيل الترجمة؛ موازنات حجم وسخونة في المترجمات مضبوطة بقياسات على برامج حقيقية لا حدس.",
          ],
          en: [
            "A small square function called with constant 5 inside a loop: inlining exposes 5*5, folding to 25, and call and computation die together. Without inlining, the function boundary is a wall constant propagation cannot cross. That is why pass ordering places inlining early, then local and loop optimizations after it.",
            "Excessive inlining bloats code, slows instruction cache, and lengthens compilation; size and hotness balances in compilers are tuned by measurement on real programs, not intuition.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Inlining exposes constants to folding\ndef square(x): return x * x\n# call site in a hot loop with constant argument:\n# before inline:  y = square(5)   (call + multiply)\n# after inline:   y = 5 * 5       (exposed)\n# after folding:  y = 25          (no computation)\nprint('square(5) inlined and folded =', 5 * 5)",
          explanation: {
            ar: "مثال عملي على: تضمين يفتح تحسينات عبر الحدود.",
            en: "Worked example: Inlining opens cross-boundary optimizations.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تضمين يدوي مفرط يضر",
            en: "Warning: excessive manual inlining harms",
          },
          body: {
            ar: "نسخ أجسام دوال يدويًا في كل موقع يصعّب الصيانة وقد ينفخ الشيفرة؛ دع المترجم يقرر بقياساته.",
            en: "Hand-copying function bodies at every site hinders maintenance and may bloat code; let the compiler decide by its measurements.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نقل حساب قد يرمي استثناء قبل حلقة قد لا تدخل",
          en: "Hoisting possibly-throwing computation before a maybe-skipped loop",
        },
        body: {
          ar: "قسمة ثابتة على صفر محتمل تصبح خطأ مؤكدًا حتى لو الحلقة فارغة؛ شرط دخول أو إثبات أمان لازم.",
          en: "Constant division by possible zero becomes a certain error even if the loop is empty; an entry guard or safety proof is required.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فك حلقة بلا بقايا صحيحة",
          en: "Unrolling without a correct remainder",
        },
        body: {
          ar: "عدد تكرارات لا يقبل معامل الفك يفقد عناصر أو يتجاوز حدودًا؛ حلقة بقايا إلزامية.",
          en: "Iteration counts not divisible by the factor lose elements or overrun bounds; a remainder loop is mandatory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "توجيه متجهي مع تداخل ذاكرة",
          en: "Vectorizing with memory aliasing",
        },
        body: {
          ar: "كتابة عنصر تقرؤه تكرارات لاحقة تجعل المتجهي نتيجة مختلفة؛ إثبات استقلال أولًا.",
          en: "Writing an element later iterations read makes vectorized results differ; prove independence first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "انقل الثابت وخفّض الاستقراء",
          en: "Hoist invariant and reduce induction",
        },
        prompt: {
          ar: "حسّن حلقة تحسب داخلها base + i*8 عنوانًا وتقرأ config.scale كل تكرار: انقل الثابت وخفّض العنوان لجمع متكرر.",
          en: "Optimize a loop computing base + i*8 address and reading config.scale each iteration: hoist the invariant and reduce the address to repeated addition.",
        },
        requirements: {
          ar: [
            "شيفرة قبل وبعد مع تعليل كل تحويل.",
            "شرط أمان نقل قراءة config.",
          ],
          en: [
            "Before and after code justifying each transform.",
            "Safety condition for hoisting the config read.",
          ],
        },
        hint: {
          ar: "العنوان يزيد 8 كل تكرار؛ متغير مساعد يبدأ base ويجمع 8.",
          en: "The address grows by 8 each iteration; a helper starts at base and adds 8.",
        },
        solution: {
          language: "python",
          code: "# before: addr = base + i*8; s = config_scale  (each iteration)\n# after:\naddr = 1000; scale = 3  # hoisted invariant\nfor i in range(5):\n    print(i, addr, scale)\n    addr += 8           # induction reduction: add, not multiply",
          explanation: {
            ar: "ضرب كل تكرار صار جمعًا وثابت الحلقة حسابًا واحدًا.",
            en: "Per-iteration multiplication became addition; the invariant one computation.",
          },
        },
      },
      {
        title: {
          ar: "قرر تضمين ثلاث دوال",
          en: "Decide inlining three functions",
        },
        prompt: {
          ar: "قرر تضمين: دالة سطر واحد ساخنة بمواقع كثيرة، دالة ضخمة باردة بموقع واحد، دالة متوسطة ساخنة بوسائط ثابتة غالبًا. علل بمعايير حجم وسخونة وفتح تحسينات.",
          en: "Decide inlining: a one-line hot function with many sites, a huge cold function with one site, a medium hot function usually called with constant arguments. Justify by size, hotness, and unlocked optimizations.",
        },
        requirements: {
          ar: ["قرار لكل دالة بمعايير معلنة.", "أثر حجم شيفرة متوقع لكل قرار."],
          en: [
            "Decision per function by stated criteria.",
            "Expected code-size effect per decision.",
          ],
        },
        hint: {
          ar: "ثوابت الوسائط تجعل التضمين بوابة طي وحذف فروع.",
          en: "Constant arguments make inlining a gateway to folding and branch deletion.",
        },
        solution: {
          language: "python",
          code: "decisions = {\n 'one-line hot, many sites': 'inline: tiny, call cost dominates',\n 'huge cold, one site': 'no inline: bloat without hot benefit',\n 'medium hot, constant args': 'inline: exposes folding and dead branches',\n}\nfor k,v in decisions.items(): print(k,'->',v)",
          explanation: {
            ar: "الحجم والسخونة وفتح التحسينات معايير القرار الثلاثة.",
            en: "Size, hotness, and unlocked optimizations are the three decision criteria.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ثابت الحلقة يُحسب مرة قبلها بإثبات لا كتابة ولا أثر ولا استثناء مؤكد.",
      "فك الحلقة يقلل قفزات ويكشف توازيًا بثمن حجم وبقايا.",
      "متغيرات الاستقراء تخفض ضرب عناوين لجمع متكرر.",
      "التضمين بوابة تحسينات عبر حدود الدوال بموازنة حجم وسخونة.",
      "توجيه متجهي SIMD يشترط استقلال تكرارات وعدم تداخل.",
    ],
    takeawaysEn: [
      "Loop invariants compute once before the loop on proof of no writes, effects, or certain exceptions.",
      "Unrolling reduces jumps and exposes parallelism at size and remainder cost.",
      "Induction variables reduce address multiplication to repeated addition.",
      "Inlining is the gateway to cross-boundary optimization, balancing size and hotness.",
      "SIMD vectorization requires iteration independence and non-aliasing.",
    ],
    glossary: [
      {
        term: "ثابت الحلقة (Loop Invariant)",
        definition: {
          ar: "حساب لا تتغير مدخلاته داخل الحلقة.",
          en: "Computation whose inputs never change inside the loop.",
        },
      },
      {
        term: "فك الحلقة (Unrolling)",
        definition: {
          ar: "تكرار الجسم عدة مرات بتكرار واحد.",
          en: "Repeating the body several times per iteration.",
        },
      },
      {
        term: "متغير الاستقراء (Induction Variable)",
        definition: {
          ar: "متغير يتغير بخطوة ثابتة كل تكرار.",
          en: "A variable changing by a constant step each iteration.",
        },
      },
      {
        term: "التضمين (Inlining)",
        definition: {
          ar: "نسخ جسم دالة مكان ندائها.",
          en: "Copying a function body at its call site.",
        },
      },
      {
        term: "التوجيه المتجهي (Vectorization)",
        definition: {
          ar: "تعليمة SIMD تعالج عناصر كثيرة معًا.",
          en: "One SIMD instruction processing many elements together.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Loop optimization menu\nmenu = [\n ('LICM', 'hoist invariants out'),\n ('unroll', 'fewer jumps, more parallelism'),\n ('induction reduction', 'multiply -> add'),\n ('inline', 'open cross-boundary optimization'),\n ('vectorize', 'SIMD wide registers'),\n]\nfor name, gain in menu: print(f'{name:22s} {gain}')",
    quiz: [
      {
        questionAr: "نقل قسمة ثابتة قبل حلقة قد لا تدخل خطر لأن:",
        questionEn:
          "Hoisting constant division before a maybe-skipped loop is dangerous because:",
        optionsAr: [
          "القسمة بطيئة دائمًا",
          "الحلقة تكبر",
          "الأنواع تتغير",
          "استثناء صفر محتمل يصبح مؤكدًا حتى بحلقة فارغة",
        ],
        optionsEn: [
          "Division is always slow",
          "The loop grows",
          "Types change",
          "A possible zero exception becomes certain even with an empty loop",
        ],
        answer: 3,
        explanationAr: "تغيير توقيت الاستثناء تغيير سلوك ملاحظ.",
        explanationEn: "Changing exception timing changes observable behavior.",
      },
      {
        questionAr: "فك حلقة بمعامل 4 لعدد تكرارات 10 يحتاج:",
        questionEn: "Unrolling by 4 for 10 iterations needs:",
        optionsAr: [
          "حلقة بقايا لتكرارين أخيرين",
          "حذف عنصرين",
          "مصفوفة أكبر",
          "لا شيء",
        ],
        optionsEn: [
          "A remainder loop for the last two iterations",
          "Deleting two elements",
          "A larger array",
          "Nothing",
        ],
        answer: 0,
        explanationAr: "البقايا جزء صحة الفك لا زينة.",
        explanationEn:
          "The remainder is part of unrolling correctness, not decoration.",
      },
      {
        questionAr: "تضمين دالة بوسائط ثابتة يكسب أساسًا:",
        questionEn: "Inlining a function with constant arguments mainly gains:",
        optionsAr: [
          "حجم أصغر دائمًا",
          "فتح طي ثوابت وحذف فروع عبر الحد",
          "أنواع أضعف",
          "ذاكرة أقل دائمًا",
        ],
        optionsEn: [
          "Always smaller size",
          "Opening constant folding and branch deletion across the boundary",
          "Weaker types",
          "Always less memory",
        ],
        answer: 1,
        explanationAr: "الحد المزال يعبره انتشار الثوابت.",
        explanationEn: "The removed boundary lets constants propagate across.",
      },
      {
        questionAr: "توجيه متجهي حلقة تكتب عنصرًا تقرؤه تكرارات لاحقة:",
        questionEn:
          "Vectorizing a loop writing an element later iterations read is:",
        optionsAr: [
          "آمن دائمًا",
          "أسرع حتمًا",
          "غير آمن بلا إثبات استقلال أو إعادة هيكلة",
          "مطلوب",
        ],
        optionsEn: [
          "Always safe",
          "Necessarily faster",
          "Unsafe without independence proof or restructuring",
          "Required",
        ],
        answer: 2,
        explanationAr: "اعتماد بين تكرارات يكسر المعالجة المتزامنة.",
        explanationEn:
          "Inter-iteration dependence breaks simultaneous processing.",
      },
    ],
  },
  {
    slug: "instruction-selection-scheduling",
    titleAr:
      "اختيار التعليمات (Instruction Selection) وجدولتها (Scheduling): من تمثيل وسيط إلى تعليمات معالج",
    titleEn:
      "Instruction selection and scheduling: from IR to processor instructions",
    summaryAr:
      "الخلفية تبدأ باختيار التعليمات (Instruction Selection): تغطية شجرة التمثيل الوسيط بأنماط تعليمات المعالج الهدف بأقل كلفة، بمطابقة شجرية أو قواعد إعادة كتابة. ثم جدولة التعليمات (Instruction Scheduling) ترتبها لملء خط أنابيب المعالج وإخفاء زمن وصول الذاكرة دون كسر اعتماديات. نتعلم أنماط عنونة معقدة تدمج عمليات، واعتماديات بيانات وتحكم، وفرق معالجات داخل الترتيب وخارجه.",
    summaryEn:
      "The back end starts with instruction selection: covering the IR tree with target processor instruction patterns at least cost, by tree matching or rewrite rules. Then instruction scheduling orders them to fill the processor pipeline and hide memory latency without breaking dependencies. We learn complex addressing modes fusing operations, data and control dependencies, and in-order versus out-of-order processors.",
    duration: "75 دقيقة",
    source: "https://llvm.org/docs/CodeGenerator.html",
    prerequisitesAr: [
      "الدرس السابق: تحسين الحلقات.",
      "تمثيل وسيط SSA وكتل أساسية من دروس الوسط.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Loop optimizations and inlining.",
      "SSA IR and basic blocks from the middle-end lessons.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "تغطية شجرة تعبير بأنماط تعليمات هدف بأقل كلفة.",
      "استعمال أنماط عنونة معقدة تدمج جمعًا وضربًا ووصول ذاكرة.",
      "بناء رسم اعتماديات وجدولة تعليمات بلا كسرها.",
      "إخفاء زمن وصول ذاكرة بتقديم تحميلات مستقلة مبكرًا.",
      "موازنة جدولة ساكنة في المترجم وديناميكية في المعالج.",
    ],
    objectivesEn: [
      "Cover an expression tree with target instruction patterns at least cost.",
      "Use complex addressing modes fusing addition, scaling, and memory access.",
      "Build a dependency graph and schedule instructions without breaking it.",
      "Hide memory latency by hoisting independent loads early.",
      "Balance static scheduling in the compiler and dynamic in the processor.",
    ],
    explanationAr: [
      "اختيار التعليمات تغطية: كل عقدة تمثيل وسيط يجب أن تغطيها تعليمة هدف أو نمط يغطي عدة عقد معًا. وصول عنصر مصفوفة base + i*8 في x86-64 تعليمة تحميل واحدة بنمط عنونة معقد يجمع قاعدة ومؤشرًا مضروبًا وإزاحة، بدل ثلاث تعليمات حساب. الاختيار الأرخص بحث تكلفة: برمجة ديناميكية على الشجرة تختار تغطية دنيا الكلفة بحسب نموذج كلفة المعالج.",
      "الجدولة إعادة ترتيب تعليمات كتلة أساسية لملء خط الأنابيب: تعليمة تحميل من ذاكرة تستغرق دورات، فتقديمها مبكرًا ووضع حساب مستقل بينها وبين استعمال نتيجتها يخفي الانتظار. القيود اعتماديات: بيانات (نتيجة تُستعمل)، وذاكرة (كتابة وقراءة قد تتداخلان)، وتحكم (لا عبور فروع بلا حذر). جدولة قائمة (List Scheduling) تختار كل دورة تعليمات جاهزة اعتمادياتها منتهية بأولوية مسار حرج.",
      "المعالجات خارجة الترتيب (Out-of-Order) تعيد جدولة ديناميكيًا في العتاد بمعلومات واقعية، فيقل عبء جدولة المترجم عليها لكنه لا يختفي: ترتيب جيد يقلل ضغط نوافذ التعليمات وذاكرة التخزين. المعالجات داخل الترتيب في أنظمة مدمجة ورسومية تعتمد جدولة المترجم كليًا تقريبًا. معرفة الهدف تحدد جهد الجدولة المجدي.",
      "اختيار التعليمات والجدولة وتوزيع السجلات مثلث متفاعل: اختيار يولّد سجلات افتراضية أكثر يضغط التوزيع، وجدولة تقدم تحميلات تطيل حياة نتائجها فتزيد ضغط سجلات. المترجمات ترتب المراحل بتوازنات مقاسة وتعيد بعضها، ولا حل أمثل عام رخيص؛ حرفة هندسية بقياسات على أهداف حقيقية.",
    ],
    explanationEn: [
      "Instruction selection is covering: each IR node must be covered by a target instruction or a pattern covering several nodes together. Array element access base + i*8 on x86-64 is one load instruction with a complex addressing mode combining base, scaled index, and displacement, instead of three computation instructions. Cheapest selection is cost search: dynamic programming on the tree chooses a minimum-cost cover by the processor cost model.",
      "Scheduling reorders a basic block's instructions to fill the pipeline: a memory load takes cycles, so hoisting it early and placing independent computation between it and its result's use hides the wait. Constraints are dependencies: data (a result is used), memory (write and read may alias), and control (no careless branch crossing). List scheduling picks each cycle ready instructions whose dependencies finished, prioritized by critical path.",
      "Out-of-order processors reschedule dynamically in hardware with real information, reducing compiler scheduling burden without eliminating it: good ordering eases instruction-window and buffer pressure. In-order processors in embedded and graphics systems rely almost entirely on compiler scheduling. Knowing the target determines worthwhile scheduling effort.",
      "Instruction selection, scheduling, and register allocation form an interacting triangle: selection generating more virtual registers pressures allocation; scheduling hoisting loads lengthens their results' lifetimes, increasing register pressure. Compilers order stages by measured balances and repeat some; no cheap general optimum exists. It is engineering craft measured on real targets.",
    ],
    sections: [
      {
        title: {
          ar: "تغطية شجرة بأنماط هدف",
          en: "Covering a tree with target patterns",
        },
        paragraphs: {
          ar: [
            "تعبير تحميل من base + i*8 + 16: نمط عنونة x86-64 يغطي الجمع والضرب والتحميل بتعليمة واحدة. على معالج بسيط بلا عنونة معقدة ثلاث تعليمات. الشجرة نفسها وتغطيتان مختلفتا كلفة بحسب الهدف؛ لهذا التمثيل الوسيط محايد والاختيار خاص بالهدف.",
            "أنماط اندماج أخرى: مقارنة وفرع مدمجان، ضرب وجمع عائم مدمج FMA بدقة تقريب واحدة، وزيادة وفحص حدود. معرفة أنماط هدفك تجعل شيفرة مصدرية قابلة للاندماج أو تمنعه.",
          ],
          en: [
            "A load expression from base + i*8 + 16: an x86-64 addressing pattern covers addition, scaling, and load in one instruction. On a simple processor without complex addressing, three instructions. Same tree, two covers of different cost by target; that is why IR is neutral and selection is target-specific.",
            "Other fusion patterns: fused compare-and-branch, fused multiply-add FMA with single rounding, increment-and-bound-check. Knowing your target's patterns makes source code fusible or prevents fusion.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "; IR:  %v = load [base + i*8 + 16]\n; x86-64 one instruction with complex addressing:\nmov rax, [rbx + rcx*8 + 16]\n; simple target, three instructions:\n; shl r1, i, 3      ; i*8\n; add r1, base       ; base + i*8\n; load r0, [r1+16]   ; load",
          explanation: {
            ar: "مثال عملي على: تغطية شجرة بأنماط هدف.",
            en: "Worked example: Covering a tree with target patterns.",
          },
        },
        table: {
          title: {
            ar: "قرار: نمط مدمج أم تعليمات بسيطة؟",
            en: "Decision: fused pattern or simple instructions?",
          },
          headers: {
            ar: ["النمط", "يكسب", "يخاطر"],
            en: ["Pattern", "Gains", "Risks"],
          },
          rows: [
            {
              cellsAr: [
                "عنونة معقدة",
                "تعليمات أقل وسجلات أقل",
                "زمن وصول أطول أحيانًا",
              ],
              cellsEn: [
                "Complex addressing",
                "Fewer instructions and registers",
                "Sometimes longer latency",
              ],
            },
            {
              cellsAr: [
                "ضرب وجمع مدمج FMA",
                "سرعة ودقة تقريب واحدة",
                "نتيجة تختلف عن عمليتين",
              ],
              cellsEn: [
                "Fused multiply-add",
                "Speed, single-rounding accuracy",
                "Result differs from two operations",
              ],
            },
            {
              cellsAr: [
                "مقارنة وفرع مدمجان",
                "قفزة أسرع وتنبؤ أفضل",
                "مرونة أقل لنتيجة مقارنة",
              ],
              cellsEn: [
                "Fused compare-branch",
                "Faster jump, better prediction",
                "Less flexibility for comparison result",
              ],
            },
            {
              cellsAr: [
                "تعليمات بسيطة RISC",
                "جدولة وتوازٍ أسهل",
                "شيفرة أكبر وتعليمات أكثر",
              ],
              cellsEn: [
                "Simple RISC instructions",
                "Easier scheduling and parallelism",
                "Larger code, more instructions",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نموذج كلفة الهدف يقود الاختيار",
            en: "Note: the target cost model drives selection",
          },
          body: {
            ar: "تعليمة واحدة بطيئة قد تخسر أمام ثلاث سريعة متوازية؛ الكلفة دورات وطاقة وحجم لا عدد تعليمات فقط.",
            en: "One slow instruction may lose to three fast parallel ones; cost is cycles, energy, and size, not instruction count alone.",
          },
        },
      },
      {
        title: {
          ar: "جدولة تخفي زمن ذاكرة",
          en: "Scheduling hides memory latency",
        },
        paragraphs: {
          ar: [
            "تحميلان مستقلان وحساب يعتمد أحدهما: رتّب التحميلين أولًا ثم حسابًا مستقلًا ثم استعمال النتيجتين، فيعمل خط الأنابيب أثناء وصول الذاكرة بدل انتظار فارغ. رسم الاعتماديات يحدد ما يجوز تحريكه: لا استعمال قبل تعريفه، ولا قراءة ذاكرة تعبر كتابة قد تتداخل معها.",
            "المسار الحرج أطول سلسلة اعتماديات يحدد حدًا أدنى لزمن الكتلة مهما حسنت الجدولة؛ تقصيره يحتاج إعادة هيكلة حساب لا إعادة ترتيب فقط.",
          ],
          en: [
            "Two independent loads and computation depending on one: order both loads first, then independent computation, then use of both results, so the pipeline works during memory arrival instead of idle waiting. The dependency graph bounds what may move: no use before its definition, no memory read crossing a possibly aliasing write.",
            "The critical path, the longest dependency chain, bounds a block's minimum time however good scheduling is; shortening it needs computation restructuring, not just reordering.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Scheduling: hoist loads, fill latency with independent work\nbad = ['load a', 'use a (wait...)', 'load b', 'use b (wait...)']\ngood = ['load a', 'load b', 'independent math', 'use a', 'use b']\nprint('bad :', ' -> '.join(bad))\nprint('good:', ' -> '.join(good))\nprint('loads overlap memory latency instead of serializing waits')",
          explanation: {
            ar: "مثال عملي على: جدولة تخفي زمن ذاكرة.",
            en: "Worked example: Scheduling hides memory latency.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: افصل التحميل عن استعماله في شيفرتك",
            en: "Tip: separate loads from their uses in your code",
          },
          body: {
            ar: "تحميل مبكر وحساب مستقل بينه وبين استعماله نمط يساعد المترجم والمعالج معًا على إخفاء الذاكرة.",
            en: "An early load with independent computation before its use is a pattern helping compiler and processor hide memory together.",
          },
        },
      },
      {
        title: {
          ar: "مثلث الاختيار والجدولة والسجلات",
          en: "The selection-scheduling-registers triangle",
        },
        paragraphs: {
          ar: [
            "تقديم تحميلات كثيرة مبكرًا يخفي ذاكرة لكنه يبقي نتائجها حية معًا فيضغط السجلات وقد يسبب تسريبًا لذاكرة أغلى من الانتظار الموفر. جدولة واعية بضغط السجلات توازن زمن وصول مقابل حياة متزامنة. كل مرحلة خلفية تقايض بمورد محدود: دورات وسجلات وحجم شيفرة.",
            "لهذا لا توجد مرحلة مثلى منفردة؛ قياس برامج حقيقية على هدف حقيقي يحكم ترتيب المراحل ومعاملاتها.",
          ],
          en: [
            "Hoisting many loads early hides memory but keeps their results live together, pressuring registers and possibly causing spills costlier than the saved wait. Register-pressure-aware scheduling balances latency against simultaneous liveness. Every back-end stage trades a limited resource: cycles, registers, code size.",
            "That is why no single stage is optimal alone; measuring real programs on a real target governs stage ordering and parameters.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Tradeoff: hoisting loads vs register pressure\nfor hoisted in [1, 2, 4, 8, 16]:\n    live = hoisted  # results live simultaneously\n    spill = max(0, live - 8)  # assume 8 registers available\n    print(f'hoist {hoisted:2d} loads -> {live:2d} live values, spills={spill}')",
          explanation: {
            ar: "مثال عملي على: مثلث الاختيار والجدولة والسجلات.",
            en: "Worked example: The selection-scheduling-registers triangle.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إعادة ترتيب ذاكرة بلا إثبات تداخل",
            en: "Warning: reordering memory without aliasing proof",
          },
          body: {
            ar: "قراءة تعبر كتابة قد تشير للعنوان نفسه تغير النتيجة؛ اعتماديات الذاكرة قيود صلبة لا اقتراحات.",
            en: "A read crossing a write that may point to the same address changes results; memory dependencies are hard constraints, not suggestions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اختيار أرخص عدد تعليمات لا أرخص دورات",
          en: "Choosing fewest instructions, not fewest cycles",
        },
        body: {
          ar: "تعليمة معقدة بطيئة قد تخسر أمام بسيطة متوازية؛ نموذج الكلفة يحكم.",
          en: "A slow complex instruction may lose to parallel simple ones; the cost model governs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "جدولة تعبر اعتماديات ذاكرة",
          en: "Scheduling across memory dependencies",
        },
        body: {
          ar: "تداخل عناوين محتمل يجعل إعادة الترتيب تغيير معنى؛ أثبت عدم تداخل أولًا.",
          en: "Possible address aliasing makes reordering a meaning change; prove non-aliasing first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تقديم تحميلات بلا حساب ضغط سجلات",
          en: "Hoisting loads without register-pressure accounting",
        },
        body: {
          ar: "حياة متزامنة طويلة تسبب تسريب ذاكرة يلغي مكسب إخفاء الوصول.",
          en: "Long simultaneous liveness causes spills erasing latency-hiding gains.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "غطِّ تعبيرًا بهدفين",
          en: "Cover an expression for two targets",
        },
        prompt: {
          ar: "غطِّ تحميل عنصر مصفوفة ثنائية الأبعاد بتعليمات هدف بعنونة معقدة وهدف بسيط، وقارن عدد التعليمات والسجلات المؤقتة.",
          en: "Cover a two-dimensional array element load with complex-addressing target instructions and a simple target; compare instruction and temporary counts.",
        },
        requirements: {
          ar: [
            "تغطيتان كاملتان بتعليمات مسماة.",
            "حكم كلفة بمعيار دورات لا عدد فقط.",
          ],
          en: [
            "Two complete covers with named instructions.",
            "Cost verdict by cycles criterion, not count only.",
          ],
        },
        hint: {
          ar: "العنوان: base + (row*cols + col)*8؛ فكك الضربين والجمعين.",
          en: "Address: base + (row*cols + col)*8; decompose both multiplications and additions.",
        },
        solution: {
          language: "text",
          code: "; complex addressing target:\n; imul rax, row, cols\n; lea rax, [base + rax*8 + col*8]  (partial fusion)\n; mov rax, [rax]\n; simple target: mul, add, shl, add, load = 5 instructions",
          explanation: {
            ar: "اندماج العنونة يختصر حساب عنوان لا يلغيه كليًا دائمًا.",
            en: "Addressing fusion shortens address computation without always eliminating it wholly.",
          },
        },
      },
      {
        title: {
          ar: "جدول كتلة بتحميلين",
          en: "Schedule a block with two loads",
        },
        prompt: {
          ar: "جدول كتلة: تحميل a، تحميل b، جمع c=a+b، حساب مستقل d=x*y، استعمال c وd. رتب لإخفاء وصول الذاكرة وارسم اعتمادياتك.",
          en: "Schedule a block: load a, load b, add c=a+b, independent d=x*y, use c and d. Order to hide memory latency and draw your dependencies.",
        },
        requirements: {
          ar: [
            "ترتيب نهائي مع تعليل كل تقديم.",
            "اعتماديات بيانات وذاكرة مسماة.",
          ],
          en: [
            "Final order justifying each hoist.",
            "Named data and memory dependencies.",
          ],
        },
        hint: {
          ar: "التحميلان أولًا والحساب المستقل بينهما وبين استعمال نتيجتيهما.",
          en: "Both loads first, independent computation between them and their uses.",
        },
        solution: {
          language: "python",
          code: "order = ['load a','load b','d = x*y','c = a+b','use c','use d']\nprint(' -> '.join(order))\nprint('deps: c after a,b loads; d independent; uses after defs')",
          explanation: {
            ar: "حساب مستقل يملأ زمن وصول تحميلين متوازيين.",
            en: "Independent computation fills two parallel loads' latency.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختيار التعليمات تغطية شجرة بأنماط هدف بأقل كلفة نموذج.",
      "عنونة معقدة واندماج عمليات يختصران تعليمات وسجلات.",
      "جدولة ترتب بلا كسر اعتماديات بيانات وذاكرة وتحكم.",
      "تقديم تحميلات وحساب مستقل بينها وبين استعمالها يخفي ذاكرة.",
      "اختيار وجدولة وسجلات مثلث مقايضات يقاس على هدف حقيقي.",
    ],
    takeawaysEn: [
      "Instruction selection covers a tree with target patterns at least model cost.",
      "Complex addressing and operation fusion shorten instructions and registers.",
      "Scheduling reorders without breaking data, memory, and control dependencies.",
      "Hoisting loads with independent computation before use hides memory.",
      "Selection, scheduling, and registers form a tradeoff triangle measured on real targets.",
    ],
    glossary: [
      {
        term: "اختيار التعليمات (Instruction Selection)",
        definition: {
          ar: "تغطية تمثيل وسيط بأنماط تعليمات هدف.",
          en: "Covering IR with target instruction patterns.",
        },
      },
      {
        term: "نمط العنونة (Addressing Mode)",
        definition: {
          ar: "صيغة عنوان تجمع قاعدة ومؤشرًا وإزاحة.",
          en: "An address form combining base, index, and displacement.",
        },
      },
      {
        term: "الجدولة (Scheduling)",
        definition: {
          ar: "إعادة ترتيب تعليمات بلا كسر اعتماديات.",
          en: "Reordering instructions without breaking dependencies.",
        },
      },
      {
        term: "المسار الحرج (Critical Path)",
        definition: {
          ar: "أطول سلسلة اعتماديات تحدد حد زمن أدنى.",
          en: "The longest dependency chain bounding minimum time.",
        },
      },
      {
        term: "زمن الوصول (Latency)",
        definition: {
          ar: "دورات بين بدء عملية وجهوزية نتيجتها.",
          en: "Cycles between starting an operation and its result readiness.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Back-end triangle\nstages = [\n ('selection', 'which instructions'),\n ('scheduling', 'in what order'),\n ('allocation', 'in which registers'),\n]\nfor name, q in stages: print(f'{name:12s} {q}')\nprint('each stage trades cycles, registers, and code size')",
    quiz: [
      {
        questionAr: "تحميل base + i*8 بتعليمة واحدة مثال على:",
        questionEn: "Loading base + i*8 in one instruction exemplifies:",
        optionsAr: [
          "نمط عنونة معقد يدمج حساب عنوان",
          "طي ثوابت",
          "تضمين",
          "حذف ميت",
        ],
        optionsEn: [
          "Complex addressing mode fusing address computation",
          "Constant folding",
          "Inlining",
          "Dead deletion",
        ],
        answer: 0,
        explanationAr: "العنونة المعقدة تغطي جمعًا وضربًا وتحميلًا معًا.",
        explanationEn:
          "Complex addressing covers addition, scaling, and load together.",
      },
      {
        questionAr: "تقديم تحميل مبكرًا ووضع حساب مستقل بعده هدفه:",
        questionEn:
          "Hoisting a load early with independent computation after it aims to:",
        optionsAr: [
          "تقليل حجم الشيفرة دائمًا",
          "إخفاء زمن وصول الذاكرة في خط الأنابيب",
          "إلغاء السجلات",
          "تغيير النتيجة",
        ],
        optionsEn: [
          "Always reduce code size",
          "Hide memory latency in the pipeline",
          "Eliminate registers",
          "Change the result",
        ],
        answer: 1,
        explanationAr: "عمل مستقل أثناء انتظار الذاكرة مكسب الجدولة.",
        explanationEn:
          "Independent work during memory wait is scheduling's gain.",
      },
      {
        questionAr: "قراءة ذاكرة تعبر كتابة قد تتداخل معها في الجدولة:",
        questionEn:
          "A memory read crossing a possibly aliasing write in scheduling is:",
        optionsAr: [
          "مسموحة دائمًا",
          "أسرع حتمًا",
          "ممنوعة بلا إثبات عدم تداخل",
          "بلا أثر",
        ],
        optionsEn: [
          "Always allowed",
          "Necessarily faster",
          "Forbidden without non-aliasing proof",
          "Without effect",
        ],
        answer: 2,
        explanationAr: "اعتمادية الذاكرة قيد صلب.",
        explanationEn: "Memory dependency is a hard constraint.",
      },
      {
        questionAr: "تقديم تحميلات كثيرة جدًا قد يضر لأنه:",
        questionEn: "Hoisting too many loads may harm because it:",
        optionsAr: [
          "يقلل التعليمات",
          "يلغي الحلقات",
          "يغير الأنواع",
          "يطيل حياة نتائج متزامنة فيضغط السجلات ويسرب",
        ],
        optionsEn: [
          "Reduces instructions",
          "Eliminates loops",
          "Changes types",
          "Lengthens simultaneous result lifetimes, pressuring registers into spills",
        ],
        answer: 3,
        explanationAr: "إخفاء وصول مقابل ضغط سجلات مقايضة جدولة.",
        explanationEn:
          "Latency hiding versus register pressure is a scheduling tradeoff.",
      },
    ],
  },
  {
    slug: "register-allocation-graph-coloring",
    titleAr:
      "توزيع السجلات (Register Allocation): تلوين الرسم (Graph Coloring) والتسريب (Spilling) والحياة المتزامنة",
    titleEn:
      "Register allocation: graph coloring, spilling, and simultaneous liveness",
    summaryAr:
      "السجلات أسرع ذاكرة وأندرها: توزيع السجلات (Register Allocation) يسكن قيمًا افتراضية كثيرة في سجلات حقيقية قليلة. نبني رسم تداخل (Interference Graph) من حياة متزامنة، ونلوّنه (Graph Coloring) بعدد السجلات، وحين يستحيل نسرّب (Spill) قيمة لذاكرة بأقل كلفة، وندمج نسخًا (Coalescing) تلغي نقلات. نتعلم لماذا المسألة صعبة نظريًا ومحلولة عمليًا بحدسيات مقاسة.",
    summaryEn:
      "Registers are the fastest and scarcest memory: register allocation houses many virtual values in few real registers. We build an interference graph from simultaneous liveness, color it with the register count, spill a value to memory at least cost when impossible, and coalesce copies to eliminate moves. We learn why the problem is theoretically hard and practically solved by measured heuristics.",
    duration: "80 دقيقة",
    source: "https://llvm.org/docs/CodeGenerator.html",
    prerequisitesAr: [
      "الدرس السابق: اختيار التعليمات.",
      "حياة متغيرات من تحليل تدفق البيانات؛ متزامن الحياة لا يشارك سجلًا.",
      "المختبر: Python 3.11+ وgcc أو clang على جهازك؛ كل الأمثلة تعمل محليًا دون أي خدمة خارجية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Instruction selection and scheduling.",
      "Liveness from dataflow analysis; simultaneously live values share no register.",
      "Lab: Python 3.11+ and gcc or clang locally; every example runs offline with no external service.",
    ],
    objectivesAr: [
      "بناء رسم تداخل من حياة متزامنة لقيم افتراضية.",
      "تلوين رسم بعدد سجلات متاحة أو إثبات استحالة بزمرة أكبر.",
      "اختيار قيمة تسريب بأقل كلفة استعمال وحلقة.",
      "دمج نسخ متوافقة لإلغاء تعليمات نقل زائدة.",
      "موازنة ضغط سجلات مقابل جدولة وتضمين وفك حلقات.",
    ],
    objectivesEn: [
      "Build an interference graph from simultaneous liveness of virtual values.",
      "Color a graph with available registers or prove impossibility by a larger clique.",
      "Choose a spill value by least use and loop cost.",
      "Coalesce compatible copies to eliminate redundant move instructions.",
      "Balance register pressure against scheduling, inlining, and unrolling.",
    ],
    explanationAr: [
      "كل قيمة افتراضية في التمثيل الوسيط تحتاج سجلًا حقيقيًا أو موقع ذاكرة عند كل نقطة حياتها. قيمتان حيتان معًا عند نقطة ما متداخلتان (Interfering) فلا تشاركان سجلًا. رسم التداخل عقدُه القيم وأسهمه التداخلات، وتوزيع السجلات تلوين هذا الرسم بعدد السجلات المتاحة بحيث لا يتشابه لون متجاورين. زمرة (Clique) أكبر من عدد السجلات تعني استحالة بلا تسريب.",
      "التلوين العام مسألة صعبة حسابيًا، لكن رسوم برامج حقيقية متناثرة غالبًا فتنجح حدسيات: احذف عقدة درجتها أقل من عدد السجلات وادفعها لمكدس، وكرر؛ ثم أعد إدخالها عكسيًا ملونًا بجشع. إن علقت كل العقد بدرجة عالية، اختر مرشح تسريب: قيمة استعمالاتها قليلة وخارج حلقات ساخنة، سرّبها لذاكرة فتتحرر عقدتها وتتكسر الزمرة.",
      "النسخ بين قيمتين لا تتداخلان يمكن دمجه (Coalescing) في سجل واحد فتختفي تعليمة النقل. الدمج العدواني قد يصنع عقدة عالية الدرجة تستحيل تلوينها، فحدسيات محافظة تدمج حين يثبت بقاء التلوين ممكنًا. إلغاء النقلات مكسب حجم وسرعة صامت في كل دالة تقريبًا.",
      "ضغط السجلات مورد كل مراحل الخلفية: تضمين وفك حلقات وجدولة تحميلات مبكرة كلها ترفع حياة متزامنة. موزع سجلات خطي المسح (Linear Scan) في مترجمات فورية يضحي بمثالية التلوين لسرعة ترجمة، بينما مترجمات مسبقة تستثمر تلوينًا متقدمًا. الهدف واحد: أقل تسريب في أسخن شيفرة.",
    ],
    explanationEn: [
      "Each virtual value in the IR needs a real register or memory slot at every point of its life. Two values live together at some point interfere and cannot share a register. The interference graph has values as nodes and interferences as edges; register allocation colors this graph with the available register count so neighbors differ. A clique larger than the register count means impossibility without spilling.",
      "General coloring is computationally hard, but real program graphs are usually sparse, so heuristics succeed: remove a node whose degree is below the register count, push it on a stack, repeat; then reinsert in reverse coloring greedily. If all nodes stick at high degree, choose a spill candidate: a value with few uses outside hot loops; spill it to memory, freeing its node and breaking the clique.",
      "A copy between two non-interfering values can coalesce into one register, deleting the move instruction. Aggressive coalescing may create a high-degree node impossible to color, so conservative heuristics merge when colorability provably survives. Move elimination is a silent size and speed gain in nearly every function.",
      "Register pressure is every back-end stage's resource: inlining, unrolling, and early load scheduling all raise simultaneous liveness. Linear-scan allocation in JIT compilers sacrifices coloring optimality for compile speed, while ahead-of-time compilers invest in advanced coloring. One goal: least spilling in the hottest code.",
    ],
    sections: [
      {
        title: {
          ar: "رسم تداخل وتلوينه",
          en: "Interference graph and its coloring",
        },
        paragraphs: {
          ar: [
            "قيم a وb وc حية معًا عند نقطة، وd حية مع a فقط: أسهم تداخل بين كل زوج متزامن. بثلاثة سجلات يتلون الرسم: a أحمر وb أخضر وc أزرق وd أخضر لأنه لا يتداخل مع b. حياة كل قيمة مداها من تعريفها لآخر استعمالها، وتقاطع المدى تداخل.",
            "مديات حياة قصيرة متعاقبة تشارك سجلًا واحدًا بلا نهاية تقريبًا؛ شيفرة بمديات قصيرة صديقة السجلات، ومتغيرات طويلة العمر عدوها.",
          ],
          en: [
            "Values a, b, c live together at a point, and d live only with a: interference edges between each simultaneous pair. With three registers the graph colors: a red, b green, c blue, d green because it does not interfere with b. Each value's liveness range runs from definition to last use; range overlap is interference.",
            "Short successive live ranges share one register almost endlessly; code with short ranges is register-friendly, long-lived variables its enemy.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Interference graph coloring by greedy heuristic\ninterference = {\n 'a': {'b','c','d'}, 'b': {'a','c'}, 'c': {'a','b'}, 'd': {'a'},\n}\ncolors = {}\nfor v in sorted(interference, key=lambda x: -len(interference[x])):\n    used = {colors[n] for n in interference[v] if n in colors}\n    color = next(c for c in ['R1','R2','R3'] if c not in used)\n    colors[v] = color\n    print(v, '->', color)\nprint('d shares with b: never live together')",
          explanation: {
            ar: "مثال عملي على: رسم تداخل وتلوينه.",
            en: "Worked example: Interference graph and its coloring.",
          },
        },
        table: {
          title: {
            ar: "قرار: من يُسرّب عند ضغط سجلات؟",
            en: "Decision: who spills under register pressure?",
          },
          headers: {
            ar: ["المرشح", "كلفة تسريبه", "الحكم"],
            en: ["Candidate", "Spill cost", "Verdict"],
          },
          rows: [
            {
              cellsAr: [
                "قيمة تستعمل مرة خارج حلقة",
                "تحميل واحد رخيص",
                "سرّبها أولًا",
              ],
              cellsEn: [
                "Value used once outside loop",
                "One cheap load",
                "Spill it first",
              ],
            },
            {
              cellsAr: ["مؤشر حلقة ساخنة", "تحميل كل تكرار", "أبقها في سجل"],
              cellsEn: [
                "Hot loop index",
                "Load every iteration",
                "Keep in register",
              ],
            },
            {
              cellsAr: [
                "ثابت قابل إعادة حساب",
                "حساب بدل تحميل",
                "أعد حسابها Rematerialize",
              ],
              cellsEn: [
                "Recomputable constant",
                "Computation instead of load",
                "Rematerialize it",
              ],
            },
            {
              cellsAr: [
                "قيمة حية عبر نداءات كثيرة",
                "حفظ واستعادة كل نداء",
                "سجل محفوظ من المنادى أو تسريب",
              ],
              cellsEn: [
                "Value live across many calls",
                "Save/restore per call",
                "Callee-saved register or spill",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إعادة الحساب بديل تسريب ذكي",
            en: "Note: rematerialization is a smart spill alternative",
          },
          body: {
            ar: "قيمة رخيصة إعادة الحساب كعنوان ثابت تُعاد حسابها عند الاستعمال بدل تحميلها من ذاكرة مسربة.",
            en: "A cheaply recomputable value like a constant address is recomputed at use instead of loaded from spilled memory.",
          },
        },
      },
      {
        title: {
          ar: "تسريب بأقل كلفة",
          en: "Spilling at least cost",
        },
        paragraphs: {
          ar: [
            "زمرة خمس قيم متزامنة وأربعة سجلات: واحدة يجب أن تذهب لذاكرة. اختر الأقل استعمالًا والأبعد عن حلقات ساخنة، فتكلف تحميلًا نادرًا لا كل تكرار. بعد التسريب يعاد التلوين وقد ينكشف تسريب آخر أو يستقر الرسم.",
            "تقسيم مدى حياة (Live Range Splitting) بديل أنعم: قيمة تسكن سجلًا في مقطع ساخن وذاكرة في مقطع بارد، بنقلات عند الحدود. حرفة موزعات متقدمة توازن كل ذلك بقياسات.",
          ],
          en: [
            "A clique of five simultaneous values and four registers: one must go to memory. Choose the least used and farthest from hot loops, costing a rare load not per-iteration. After spilling, recolor; another spill may surface or the graph stabilizes.",
            "Live-range splitting is a softer alternative: a value lives in a register in a hot segment and memory in a cold one, with moves at boundaries. Advanced allocators balance all this by measurement.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Spill candidate by cost: uses weighted by loop depth\ncandidates = {\n 'loop_index': 100,   # used every iteration\n 'temp_once': 1,      # single use outside loop\n 'accumulator': 100,\n 'rare_flag': 2,\n}\nvictim = min(candidates, key=candidates.get)\nprint('spill:', victim, 'cost', candidates[victim])\nprint('keep hot values in registers')",
          explanation: {
            ar: "مثال عملي على: تسريب بأقل كلفة.",
            en: "Worked example: Spilling at least cost.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قصّر مديات حياة متغيراتك",
            en: "Tip: shorten your variables' live ranges",
          },
          body: {
            ar: "تعريف متغير قرب استعماله وإنهاء حياته مبكرًا يخفف ضغط سجلات أكثر من أي حيلة لاحقة.",
            en: "Defining a variable near its use and ending its life early eases register pressure more than any later trick.",
          },
        },
      },
      {
        title: {
          ar: "دمج نسخ وإلغاء نقلات",
          en: "Coalescing copies and eliminating moves",
        },
        paragraphs: {
          ar: [
            "نسخة y=x حيث لا تتداخل حياة x وy: ادمجهما سجلًا واحدًا واحذف النقلة. نسخ كثيرة تولدها مراحل خفض وتضمين وفاي، ودمجها تنظيف صامت واسع. دمج يصنع عقدة بدرجة تمنع التلوين يُرفض محافظًا وتبقى نقلة رخيصة بدل تسريب غالٍ.",
            "دوال فاي نفسها نسخ على حواف رسم؛ دمجها الناجح يجعل SSA بلا كلفة تنفيذية تقريبًا، وهو سر عملية الصيغة كلها.",
          ],
          en: [
            "A copy y=x where x and y lifetimes do not interfere: merge them into one register and delete the move. Many copies are born from lowering, inlining, and phi stages; coalescing them is wide silent cleanup. A merge creating a degree preventing coloring is conservatively refused, keeping a cheap move instead of an expensive spill.",
            "Phi functions themselves are copies on graph edges; their successful coalescing makes SSA nearly free at execution, the secret of the whole form's practicality.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Coalescing: copy between non-interfering values vanishes\nlive_ranges = {'x': (0, 3), 'y': (3, 6), 'z': (1, 5)}\ndef interferes(a, b):\n    (a1,a2),(b1,b2) = live_ranges[a], live_ranges[b]\n    return a1 < b2 and b1 < a2\nprint('x,y interfere?', interferes('x','y'), '-> coalesce, delete move y=x')\nprint('x,z interfere?', interferes('x','z'), '-> different registers')",
          explanation: {
            ar: "مثال عملي على: دمج نسخ وإلغاء نقلات.",
            en: "Worked example: Coalescing copies and eliminating moves.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: دمج عدواني يصنع تسريبًا",
            en: "Warning: aggressive coalescing creates spills",
          },
          body: {
            ar: "إلغاء نقلة رخيصة بدمج يمنع تلوينًا يستبدلها بتسريب ذاكرة غالٍ؛ المحافظة هنا ربح.",
            en: "Deleting a cheap move by a merge preventing coloring replaces it with an expensive memory spill; conservatism profits here.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "مشاركة سجل بين متزامني حياة",
          en: "Sharing a register between simultaneously live values",
        },
        body: {
          ar: "قيمة تسحق أخرى حية فتفسد حسابًا لاحقًا؛ التداخل قيد صلب.",
          en: "One value crushes another live one, corrupting later computation; interference is a hard constraint.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تسريب أسخن قيمة لسهولة اختيارها",
          en: "Spilling the hottest value for easy selection",
        },
        body: {
          ar: "تحميل كل تكرار يلغي مكسب سجلات؛ الكلفة بوزن حلقات لا عدد استعمال فقط.",
          en: "Per-iteration loads erase register gains; cost weighs loops, not use count only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "دمج نسخ بلا فحص تلوين",
          en: "Coalescing copies without colorability check",
        },
        body: {
          ar: "عقدة مدمجة عالية الدرجة تستحيل فتفرض تسريبًا أغلى من النقلة.",
          en: "A merged high-degree node becomes impossible, forcing a spill pricier than the move.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "لوّن رسمًا وسرّب عند الحاجة",
          en: "Color a graph, spill if needed",
        },
        prompt: {
          ar: "خمس قيم a-e كلها حية معًا عند نقطة وأربعة سجلات متاحة، واستعمالاتها: a وb كل تكرار، c مرتين، d مرة، e مرة خارج حلقة. قرر التسريب ولوّن الباقي.",
          en: "Five values a-e all live together at a point with four registers; uses: a and b every iteration, c twice, d once, e once outside the loop. Decide the spill and color the rest.",
        },
        requirements: {
          ar: [
            "إثبات استحالة بزمرة أكبر من السجلات.",
            "اختيار مسرّب بكلفة معللة وتلوين باقٍ كامل.",
          ],
          en: [
            "Impossibility proof by a clique larger than registers.",
            "Spill choice with cost justification and complete remaining coloring.",
          ],
        },
        hint: {
          ar: "زمرة خمسة بأربعة سجلات مستحيلة؛ سرّب الأرخص استعمالًا.",
          en: "A five-clique with four registers is impossible; spill the cheapest use.",
        },
        solution: {
          language: "python",
          code: "print('clique of 5 > 4 registers: spill required')\nprint('spill e (once, outside loop) or d (once); keep a,b hot')\nprint('color a=R1 b=R2 c=R3 d=R4, e in memory')",
          explanation: {
            ar: "الزمرة تثبت الحاجة والكلفة تختار الضحية.",
            en: "The clique proves need; cost chooses the victim.",
          },
        },
      },
      {
        title: {
          ar: "قصّر مدى حياة",
          en: "Shorten a live range",
        },
        prompt: {
          ar: "شيفرة تعرّف متغيرات كثيرة أول دالة وتستعملها متأخرًا فتضغط سجلات. أعد هيكلتها بتعريفات قرب الاستعمال وكتل نطاق أصغر، واشرح أثر مديات الحياة.",
          en: "Code defining many variables at function top and using them late pressures registers. Restructure with definitions near use and smaller scope blocks; explain live-range effects.",
        },
        requirements: {
          ar: [
            "قبل وبعد بمديات حياة مرسومة نصيًا.",
            "تقدير سجلات لازمة قبل وبعد.",
          ],
          en: [
            "Before and after with textually drawn live ranges.",
            "Estimated registers needed before and after.",
          ],
        },
        hint: {
          ar: "مدى حياة من تعريف لآخر استعمال؛ تقصيره يقلل تقاطعاته.",
          en: "Live range runs definition to last use; shortening reduces its overlaps.",
        },
        solution: {
          language: "python",
          code: "print('before: a,b,c,d live together long -> 4+ registers, spills')\nprint('after: define-use-drop sequentially -> 1-2 registers reused')\nprint('short ranges share registers; long ranges hoard them')",
          explanation: {
            ar: "مديات قصيرة متعاقبة تتشارك سجلًا واحدًا.",
            en: "Short successive ranges share one register.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متزامن الحياة لا يشارك سجلًا؛ رسم تداخل يجسد القيد.",
      "توزيع سجلات تلوين رسم بعدد سجلات متاحة.",
      "زمرة أكبر من السجلات تفرض تسريبًا لأرخص قيمة.",
      "دمج نسخ غير متداخلة يلغي نقلات بلا كلفة تنفيذ.",
      "ضغط سجلات مورد تقايضه كل مراحل الخلفية.",
    ],
    takeawaysEn: [
      "Simultaneously live values share no register; the interference graph embodies the constraint.",
      "Register allocation is graph coloring with the available register count.",
      "A clique larger than registers forces spilling the cheapest value.",
      "Coalescing non-interfering copies deletes moves at no execution cost.",
      "Register pressure is the resource every back-end stage trades.",
    ],
    glossary: [
      {
        term: "رسم التداخل (Interference Graph)",
        definition: {
          ar: "عقد قيم وأسهم حياة متزامنة تمنع مشاركة سجل.",
          en: "Value nodes and simultaneous-liveness edges forbidding register sharing.",
        },
      },
      {
        term: "تلوين الرسم (Graph Coloring)",
        definition: {
          ar: "إسناد سجلات بحيث لا يتشابه متجاوران.",
          en: "Assigning registers so neighbors differ.",
        },
      },
      {
        term: "التسريب (Spilling)",
        definition: {
          ar: "إسكان قيمة في ذاكرة عند نقص سجلات.",
          en: "Housing a value in memory under register shortage.",
        },
      },
      {
        term: "الدمج (Coalescing)",
        definition: {
          ar: "توحيد نسخة وأصلها في سجل واحد حذفًا لنقلة.",
          en: "Unifying a copy and its source in one register, deleting a move.",
        },
      },
      {
        term: "مدى الحياة (Live Range)",
        definition: {
          ar: "من تعريف قيمة إلى آخر استعمال لها.",
          en: "From a value's definition to its last use.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Register allocation in one picture\nprint('virtual values: many   real registers: few')\nprint('interference graph -> coloring -> spills if needed')\nprint('goal: least spilling in the hottest code')",
    quiz: [
      {
        questionAr: "قيمتان حيتان معًا عند نقطة ما:",
        questionEn: "Two values live together at some point:",
        optionsAr: [
          "تشاركان دائمًا",
          "لا تشاركان سجلًا أبدًا",
          "تدمجان حتمًا",
          "تسرّبان معًا",
        ],
        optionsEn: [
          "Always share",
          "Never share a register",
          "Must coalesce",
          "Spill together",
        ],
        answer: 1,
        explanationAr: "التداخل قيد صلب في رسم التلوين.",
        explanationEn: "Interference is a hard coloring constraint.",
      },
      {
        questionAr: "زمرة خمس قيم متزامنة وأربعة سجلات تعني:",
        questionEn:
          "A clique of five simultaneous values with four registers means:",
        optionsAr: [
          "تلوين ممكن بذكاء",
          "دمج الكل",
          "تسريب قيمة واحدة على الأقل حتمًا",
          "حذف قيمة",
        ],
        optionsEn: [
          "Clever coloring possible",
          "Merge all",
          "At least one value must spill",
          "Delete a value",
        ],
        answer: 2,
        explanationAr: "زمرة أكبر من الألوان استحالة رياضية.",
        explanationEn:
          "A clique larger than colors is mathematical impossibility.",
      },
      {
        questionAr: "أفضل مرشح تسريب عادة:",
        questionEn: "The best spill candidate is usually:",
        optionsAr: [
          "مؤشر الحلقة الساخنة",
          "المجمع الرئيسي",
          "أول قيمة معرفة",
          "قليل الاستعمال خارج حلقات ساخنة",
        ],
        optionsEn: [
          "The hot loop index",
          "The main accumulator",
          "The first defined value",
          "Little used, outside hot loops",
        ],
        answer: 3,
        explanationAr: "كلفة التسريب بوزن الاستعمال والحلقات.",
        explanationEn: "Spill cost weighs uses and loops.",
      },
      {
        questionAr: "دمج نسخة y=x آمن ومربح حين:",
        questionEn: "Coalescing copy y=x is safe and profitable when:",
        optionsAr: [
          "لا تتداخل حياة x وy ويبقى التلوين ممكنًا",
          "دائمًا",
          "x ثابت فقط",
          "y ميت",
        ],
        optionsEn: [
          "x and y lifetimes do not interfere and coloring stays possible",
          "Always",
          "Only when x is constant",
          "When y is dead",
        ],
        answer: 0,
        explanationAr: "لا تداخل وتلوين محفوظ شرطان معًا.",
        explanationEn: "Non-interference and preserved colorability together.",
      },
    ],
  },
];
