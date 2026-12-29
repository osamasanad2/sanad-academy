import type { CourseLesson } from "@/data/course-types";

export const discreteUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "mathematical-induction",
    titleAr:
      "الاستقراء الرياضي (Mathematical Induction): قاعدة (Base Case) وخطوة (Inductive Step) تثبتان الكل",
    titleEn:
      "Mathematical induction: a base case and an inductive step proving all cases",
    summaryAr:
      "الاستقراء الرياضي (Mathematical Induction) برهان عبارات على كل الأعداد الطبيعية بحالتين: قاعدة (Base Case) وخطوة استقرائية (Inductive Step). أساس إثبات صحة الخوارزميات التكرارية والحلقات، ويميَّز عن الاستقراء القوي (Strong Induction).",
    summaryEn:
      "Mathematical induction proves statements over all natural numbers with two parts: a base case and an inductive step. The basis for proving recursive algorithms and loops correct, distinguished from strong induction.",
    duration: "85 دقيقة",
    source: "https://discrete.openmathbooks.org/dmoi3.html",
    prerequisitesAr: [
      "الدرس السابق: تقنيات البرهان.",
      "متتاليات ومجاميع بسيطة.",
    ],
    prerequisitesEn: [
      "Previous lesson: proof techniques.",
      "Simple sequences and sums.",
    ],
    objectivesAr: [
      "بناء برهان استقرائي كامل بقاعدة وفرض وخطوة.",
      "إثبات صيغ مجاميع مثل مجموع أول n عددًا.",
      "استخدام الاستقراء القوي (Strong Induction) عند الحاجة لكل السابق.",
      "ربط الاستقراء بثابت الحلقة (Loop Invariant) وصحة الخوارزميات.",
      "اكتشاف برهان استقرائي معيب: قاعدة مفقودة أو خطوة لا تعمل عند البداية.",
    ],
    objectivesEn: [
      "Build a complete induction proof: base, hypothesis, step.",
      "Prove sum formulas such as the sum of the first n numbers.",
      "Use strong induction when all previous cases are needed.",
      "Connect induction to loop invariants and algorithm correctness.",
      "Spot a flawed induction: missing base or a step failing at the start.",
    ],
    explanationAr: [
      "الاستقراء الرياضي (Mathematical Induction) يثبت P(n) لكل طبيعي n بجزأين: القاعدة (Base Case) P(0) أو P(1) تتحقق مباشرة، والخطوة الاستقرائية (Inductive Step) تثبت أن P(k) تستلزم P(k+1) لأي k. صورة الدومينو: أول قطعة تسقط، وكل قطعة تُسقط تاليتها، فيسقط الكل. فرض الاستقراء (Inductive Hypothesis) هو افتراض P(k) مؤقتًا داخل الخطوة، لا افتراض المطلوب كله.",
      "مثال كلاسيكي: مجموع أول n عددًا موجبًا يساوي n(n+1)/2. القاعدة n=1: الطرفان 1. الخطوة: افترض الصيغة عند k، فمجموع k+1 حدًا يساوي k(k+1)/2 + (k+1) = (k+1)(k+2)/2، وهي الصيغة عند k+1. لاحظ أننا استخدمنا الفرض فعلًا؛ خطوة لا تستخدم الفرض غالبًا برهان مباشر متنكر أو خطأ.",
      "الاستقراء القوي (Strong Induction) يفترض P عند كل القيم الأصغر من k+1 لا عند k فقط، ويناسب مسائل تنقسم لأجزاء أصغر غير متجاورة: كل عدد أكبر من 1 له عامل أولي، لأن العدد إما أولي أو حاصل ضرب أصغر منه ينطبق عليه الفرض. القوي والعادي متكافئان قوة، والاختيار بحسب بنية المسألة.",
      "في البرمجة، ثابت الحلقة (Loop Invariant) استقراء متنكر: خاصية تصدق قبل الحلقة (قاعدة)، وتحافظ عليها كل دورة (خطوة)، وعند الانتهاء تعطي النتيجة. إثبات صحة خوارزمية تكرارية كحساب القوة أو البحث الثنائي يجري بالاستقراء على حجم المدخل. برهان بلا قاعدة كدومينو لا تُدفع أول قطعة فيه.",
    ],
    explanationEn: [
      "Mathematical induction proves P(n) for all naturals n in two parts: the base case P(0) or P(1) checked directly, and the inductive step proving P(k) implies P(k+1) for any k. Domino picture: first piece falls, each piece topples the next, so all fall. The inductive hypothesis is assuming P(k) temporarily inside the step, not assuming the whole goal.",
      "Classic example: the sum of the first n positive integers equals n(n+1)/2. Base n=1: both sides 1. Step: assume the formula at k; the sum of k+1 terms is k(k+1)/2 + (k+1) = (k+1)(k+2)/2, the formula at k+1. Notice we actually used the hypothesis; a step not using it is often a disguised direct proof or an error.",
      "Strong induction assumes P at all values below k+1, not only k, suiting problems splitting into smaller non-adjacent parts: every integer above 1 has a prime factor, since it is prime or a product of smaller numbers covered by the hypothesis. Strong and ordinary induction are equal in power; choose by problem structure.",
      "In programming, a loop invariant is induction in disguise: a property true before the loop (base), preserved by each iteration (step), yielding the result at exit. Proving a recursive algorithm such as power or binary search correct runs by induction on input size. A proof without a base is dominoes whose first piece is never pushed.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نشاهد صيغة المجموع تعمل على قيم صغيرة قبل برهانها للكل.",
            "(1) لكل n من 1 إلى 5 نحسب المجموع الفعلي sum. (2) ونحسب الصيغة n(n+1)/2. (3) الطباعة تقارنهما. تطابق خمس قيم إحساس لا برهان؛ البرهان بالاستقراء في الشرح يغطي كل n دفعة واحدة.",
          ],
          en: [
            "Watch the sum formula work on small values before proving it for all.",
            "(1) For each n from 1 to 5 compute the actual sum. (2) Compute the formula n(n+1)/2. (3) Print the comparison. Five matching values give intuition, not proof; induction in the explanation covers every n at once.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for n in range(1, 6):\n    print(n, sum(range(1, n + 1)), n * (n + 1) // 2)",
          explanation: {
            ar: "المجموع الفعلي يساوي الصيغة في الأمثلة.",
            en: "Actual sum equals the formula in examples.",
          },
          expectedOutput: "1 1 1\n2 3 3\n3 6 6\n4 10 10\n5 15 15",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب P(n) صراحة",
            en: "Tip: write P(n) explicitly",
          },
          body: {
            ar: "قبل البدء صِغ العبارة P(n) بجملة كاملة؛ أغلب التعثر من هدف غير مصاغ.",
            en: "State P(n) in a full sentence first; most stalls come from an unformulated goal.",
          },
        },
      },
      {
        title: {
          ar: "خطوة الاستقراء بعناية جبرية",
          en: "The inductive step with algebraic care",
        },
        paragraphs: {
          ar: [
            "في الخطوة نبدأ من مجموع k+1 حدًا، ونفصل الحد الأخير، ونعوّض بفرض الاستقراء، ثم نعيد الترتيب جبريًا حتى صيغة k+1. كل تحويل معلل: فصل، تعويض، إخراج عامل مشترك.",
            "خطأ شائع: البدء من صيغة k+1 والوصول إلى فرض k، وهو اتجاه معكوس لا يثبت شيئًا إلا إن كانت الخطوات قابلة للعكس كلها ومعلنة. اعمل دائمًا من المعروف إلى المطلوب.",
          ],
          en: [
            "In the step, start from the sum of k+1 terms, split off the last term, substitute the hypothesis, then rearrange algebraically into the k+1 formula. Each move justified: split, substitute, factor.",
            "Common error: starting from the k+1 formula and arriving at the k hypothesis, a reversed direction proving nothing unless every step is reversible and declared. Always work from known to goal.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for k in range(1, 6):\n    lhs = k * (k + 1) // 2 + (k + 1)\n    rhs = (k + 1) * (k + 2) // 2\n    print(k, lhs == rhs)",
          explanation: {
            ar: "فحص جبري عددي لخطوة الاستقراء.",
            en: "Numeric check of the inductive step algebra.",
          },
          expectedOutput: "1 True\n2 True\n3 True\n4 True\n5 True",
        },
        table: {
          title: {
            ar: "قرار: أي استقراء لهذه المسألة؟",
            en: "Decision: which induction for this problem?",
          },
          headers: {
            ar: ["بنية المسألة", "النوع", "الفرض المستخدم"],
            en: ["Problem structure", "Type", "Hypothesis used"],
          },
          rows: [
            {
              cellsAr: ["صيغة مجموع متسلسلة", "عادي", "P(k) فقط"],
              cellsEn: ["Series sum formula", "Ordinary", "P(k) only"],
            },
            {
              cellsAr: ["تفكيك لعوامل أصغر", "قوي", "كل P(m) حيث m<k+1"],
              cellsEn: [
                "Factoring into smaller parts",
                "Strong",
                "All P(m), m<k+1",
              ],
            },
            {
              cellsAr: ["حلقة بعدّاد", "ثابت حلقة", "خاصية قبل كل دورة"],
              cellsEn: [
                "Counter loop",
                "Loop invariant",
                "Property before each iteration",
              ],
            },
            {
              cellsAr: [
                "خوارزمية تقسيم وغزو",
                "قوي على الحجم",
                "أحجام أصغر من n",
              ],
              cellsEn: [
                "Divide and conquer",
                "Strong on size",
                "Sizes below n",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: القاعدة قد تبدأ من أي نقطة",
            en: "Note: the base may start anywhere",
          },
          body: {
            ar: "لإثبات عبارة من n≥5 ابدأ القاعدة عند 5؛ الاستقراء لا يفرض البدء من 1.",
            en: "To prove a statement for n≥5, base at 5; induction does not force starting at 1.",
          },
        },
      },
      {
        title: {
          ar: "الاستقراء القوي وثابت الحلقة",
          en: "Strong induction and loop invariants",
        },
        paragraphs: {
          ar: [
            "كل مبلغ من 12 فأكثر يُدفع بعملات 4 و5: القواعد 12 و13 و14 و15 تتحقق يدويًا، وأي مبلغ أكبر نطرح منه 4 فيبقى مبلغ أصغر لا يقل عن 12 ينطبق عليه الفرض القوي ثم نضيف عملة 4. قواعد متعددة أحيانًا ضرورة لا ترف.",
            "ثابت حلقة جمع عناصر قائمة: قبل كل دورة، المجموع الجزئي يساوي مجموع العناصر المعالجة. القاعدة صفر عناصر ومجموع صفر، والخطوة إضافة عنصر تحافظ على المساواة، وعند الانتهاء المجموع كلي.",
          ],
          en: [
            "Every amount from 12 up is payable with 4 and 5 coins: bases 12, 13, 14, 15 checked by hand; any larger amount minus 4 stays at least 12 and smaller, covered by the strong hypothesis, then add a 4 coin. Multiple bases are sometimes necessity, not luxury.",
            "Loop invariant for summing a list: before each iteration, the partial sum equals the sum of processed elements. Base: zero elements, sum zero. Step: adding an element preserves equality. At exit, the sum is total.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def payable(n):\n    return any((n - 4 * a) % 5 == 0 and n >= 4 * a for a in range(n // 4 + 1))\nprint([payable(n) for n in range(12, 21)])",
          explanation: {
            ar: "كل مبلغ من 12 إلى 20 قابل للدفع بعملات 4 و5.",
            en: "Every amount 12 to 20 is payable with 4 and 5 coins.",
          },
          expectedOutput:
            "[True, True, True, True, True, True, True, True, True]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خطوة تعمل من k كبير فقط",
            en: "Warning: a step working only for large k",
          },
          body: {
            ar: "إن احتاجت الخطوة k≥2 فالقاعدة يجب أن تغطي حتى 2؛ فجوة واحدة تسقط البرهان.",
            en: "If the step needs k≥2, the base must cover up to 2; one gap collapses the proof.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان القاعدة",
          en: "Mistake: forgetting the base case",
        },
        body: {
          ar: "خطوة سليمة بلا قاعدة تثبت سلسلة لا تبدأ.",
          en: "A sound step without a base proves a chain that never starts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض P(k+1)",
          en: "Mistake: assuming P(k+1)",
        },
        body: {
          ar: "الفرض عند k فقط؛ افتراض الهدف برهان دائري.",
          en: "Hypothesis is at k only; assuming the goal is circular.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطوة لا تستخدم الفرض",
          en: "Mistake: a step ignoring the hypothesis",
        },
        body: {
          ar: "غالبًا علامة قفزة مخفية أو عبارة مباشرة لا استقرائية.",
          en: "Often a hidden jump, or a direct rather than inductive statement.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مجموع الأعداد الفردية",
          en: "Exercise: sum of odd numbers",
        },
        prompt: {
          ar: "أثبت بالاستقراء أن مجموع أول n عددًا فرديًا يساوي n².",
          en: "Prove by induction that the sum of the first n odd numbers equals n².",
        },
        requirements: {
          ar: ["قاعدة n=1.", "خطوة تضيف 2k+1 إلى k²."],
          en: ["Base n=1.", "Step adds 2k+1 to k²."],
        },
        hint: {
          ar: "k²+2k+1=(k+1)².",
          en: "k²+2k+1=(k+1)².",
        },
        solution: {
          language: "python",
          code: "for n in range(1, 7):\n    print(n, sum(2*i - 1 for i in range(1, n + 1)), n * n)",
          explanation: {
            ar: "أمثلة تؤيد والبرهان الاستقرائي يعمّم.",
            en: "Examples support; the induction proof generalizes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قابلية قسمة بالاستقراء",
          en: "Exercise: divisibility by induction",
        },
        prompt: {
          ar: "أثبت أن 3 يقسم n³−n لكل طبيعي n بالاستقراء.",
          en: "Prove 3 divides n³−n for every natural n by induction.",
        },
        requirements: {
          ar: ["فرق الخطوة يحلَّل لعوامل.", "استخدام فرض القسمة صراحة."],
          en: [
            "Factor the step difference.",
            "Use the divisibility hypothesis explicitly.",
          ],
        },
        hint: {
          ar: "(k+1)³−(k+1) = (k³−k) + 3(k²+k).",
          en: "(k+1)³−(k+1) = (k³−k) + 3(k²+k).",
        },
        solution: {
          language: "python",
          code: "print(all((n**3 - n) % 3 == 0 for n in range(50)))",
          explanation: {
            ar: "فحص عددي واسع يرافق البرهان.",
            en: "Wide numeric check accompanying the proof.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاستقراء: قاعدة وخطوة تثبتان كل الطبيعية.",
      "فرض الاستقراء عند k فقط داخل الخطوة.",
      "القوي يفترض كل الأصغر ويناسب التفكيك.",
      "ثابت الحلقة استقراء في ثوب برمجي.",
      "فجوة عند البداية تسقط البرهان كله.",
    ],
    takeawaysEn: [
      "Induction: base and step prove all naturals.",
      "The hypothesis is at k only, inside the step.",
      "Strong induction assumes all smaller cases, suiting decomposition.",
      "A loop invariant is induction in programming dress.",
      "A gap at the start collapses the whole proof.",
    ],
    glossary: [
      {
        term: "Mathematical induction",
        termAr: "الاستقراء الرياضي",
        definition: {
          ar: "برهان بقاعدة وخطوة على الطبيعية.",
          en: "Proof by base and step over naturals.",
        },
      },
      {
        term: "Base case",
        termAr: "القاعدة",
        definition: {
          ar: "أول حالة تتحقق مباشرة.",
          en: "First case checked directly.",
        },
      },
      {
        term: "Inductive hypothesis",
        termAr: "فرض الاستقراء",
        definition: {
          ar: "افتراض P(k) داخل الخطوة.",
          en: "Assuming P(k) inside the step.",
        },
      },
      {
        term: "Strong induction",
        termAr: "الاستقراء القوي",
        definition: {
          ar: "افتراض كل الحالات الأصغر.",
          en: "Assuming all smaller cases.",
        },
      },
      {
        term: "Loop invariant",
        termAr: "ثابت الحلقة",
        definition: {
          ar: "خاصية تصدق قبل كل دورة وبعدها.",
          en: "Property true before and after each iteration.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print([n * (n + 1) // 2 for n in range(1, 7)])",
    quiz: [
      {
        questionAr: "برهان استقرائي خطوته سليمة وقاعدته مفقودة. حكمه؟",
        questionEn: "An induction with sound step but missing base. Verdict?",
        optionsAr: [
          "صالح إن كانت الخطوة قوية",
          "صالح للقيم الكبيرة",
          "يحتاج مثالًا مضادًا فقط",
          "غير صالح؛ السلسلة لا تبدأ",
        ],
        optionsEn: [
          "Valid if the step is strong",
          "Valid for large values",
          "Only needs a counterexample",
          "Invalid; the chain never starts",
        ],
        answer: 3,
        explanationAr: "الدومينو يحتاج قطعة أولى تسقط فعلًا.",
        explanationEn: "Dominoes need a first piece actually falling.",
      },
      {
        questionAr: "في خطوة الاستقراء نفترض؟",
        questionEn: "In the inductive step we assume?",
        optionsAr: [
          "P(k) لنثبت P(k+1)",
          "P(k+1) لنثبت P(k)",
          "P(n) لكل n",
          "نفي P(k)",
        ],
        optionsEn: [
          "P(k) to prove P(k+1)",
          "P(k+1) to prove P(k)",
          "P(n) for all n",
          "Negation of P(k)",
        ],
        answer: 0,
        explanationAr: "الفرض عند k والهدف عند k+1.",
        explanationEn: "Hypothesis at k, goal at k+1.",
      },
      {
        questionAr: "مجموع أول 100 عدد موجب بصيغة الدرس؟",
        questionEn: "Sum of first 100 positive integers by the lesson formula?",
        optionsAr: ["5000", "5050", "10000", "4950"],
        optionsEn: ["5000", "5050", "10000", "4950"],
        answer: 1,
        explanationAr: "100×101/2=5050.",
        explanationEn: "100×101/2=5050.",
      },
      {
        questionAr: "مسألة تفكك العدد لعوامل أصغر غير متجاورة يناسبها؟",
        questionEn:
          "A problem factoring into smaller non-adjacent parts suits?",
        optionsAr: [
          "مثال مضاد",
          "برهان بالعكس",
          "الاستقراء القوي",
          "جدول حقيقة",
        ],
        optionsEn: [
          "Counterexample",
          "Proof of converse",
          "Strong induction",
          "Truth table",
        ],
        answer: 2,
        explanationAr: "نحتاج الفرض عند كل الأصغر لا عند k فقط.",
        explanationEn:
          "We need the hypothesis at all smaller values, not only k.",
      },
    ],
  },
  {
    slug: "recursion-sequences-recurrences",
    titleAr:
      "التعريفات التكرارية (Recursive Definitions) والمتتاليات (Sequences) وعلاقات التكرار (Recurrence Relations)",
    titleEn: "Recursive definitions, sequences, and recurrence relations",
    summaryAr:
      "التعريف التكراري (Recursive Definition) يبني كائنات كبيرة من أصغر منها بقاعدة وخطوة، والمتتالية (Sequence) دالة على الطبيعية، وعلاقة التكرار (Recurrence Relation) تصف حدًّا بسابقيه. أساس الخوارزميات التكرارية وتحليل زمنها، من فيبوناتشي (Fibonacci) إلى برج هانوي (Tower of Hanoi).",
    summaryEn:
      "A recursive definition builds large objects from smaller ones with a base and a step; a sequence is a function on naturals; a recurrence relation describes a term by its predecessors. The basis of recursive algorithms and their running-time analysis, from Fibonacci to the Tower of Hanoi.",
    duration: "85 دقيقة",
    source: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: [
      "الدرس السابق: الاستقراء الرياضي.",
      "دوال ومجاميع بسيطة.",
    ],
    prerequisitesEn: [
      "Previous lesson: mathematical induction.",
      "Functions and simple sums.",
    ],
    objectivesAr: [
      "كتابة تعريف تكراري بقاعدة وخطوة توليد سليمتين.",
      "تمييز المتتالية الحسابية والهندسية وصيغ حدها العام.",
      "حل علاقات تكرار خطية بسيطة بالتخمين والتحقق أو المعادلة المميزة.",
      "حساب حدود فيبوناتشي بكفاءة وتجنب التكرار الأسي الساذج.",
      "نمذجة زمن خوارزمية تكرارية بعلاقة تكرار وتقدير نموها.",
    ],
    objectivesEn: [
      "Write a recursive definition with sound base and generating step.",
      "Distinguish arithmetic and geometric sequences and their general terms.",
      "Solve simple linear recurrences by guess-and-verify or characteristic equation.",
      "Compute Fibonacci terms efficiently, avoiding naive exponential recursion.",
      "Model a recursive algorithm's time by a recurrence and estimate growth.",
    ],
    explanationAr: [
      "التعريف التكراري (Recursive Definition) له قاعدة (Base) تعطي كائنات ابتدائية، وخطوة (Recursive Step) تبني كائنات جديدة من موجودة، وشرط إغلاق: لا كائنات إلا ما تولّد هكذا. المضروب (Factorial): ‏0!=1 قاعدة، وn!=n×(n−1)! خطوة. بلا قاعدة لا يتوقف التعريف، وبلا خطوة لا ينمو، وهي بنية الاستقراء نفسها بثوب تعريف.",
      "المتتالية (Sequence) دالة مجالها الطبيعية: aₙ حدها النوني. الحسابية (Arithmetic) فرقها ثابت: aₙ=a₁+(n−1)d. والهندسية (Geometric) نسبتها ثابتة: aₙ=a₁rⁿ⁻¹. مجاميعها صيغ مغلقة (Closed Forms) تختصر حسابًا طويلًا، ونمو الهندسية بنسبة أكبر من 1 أسي يفوق أي حسابية مهما كبر فرقها.",
      "علاقة التكرار (Recurrence Relation) تعرّف حدًّا بسابقيه وشروط ابتدائية (Initial Conditions): فيبوناتشي F(n)=F(n−1)+F(n−2) مع F(0)=0 وF(1)=1. حلها يعني صيغة مغلقة بلا رجوع للسابقين: بالتخمين والتحقق بالاستقراء، أو بالمعادلة المميزة (Characteristic Equation) لعلاقات خطية ثابتة المعاملات.",
      "زمن الخوارزميات التكرارية علاقة تكرار: برج هانوي T(n)=2T(n−1)+1 وحله 2ⁿ−1 حركة، نمو أسي يجعل 64 قرصًا مستحيلًا عمليًا. وفيبوناتشي الساذج تكراريًا يعيد حساب الحدود نفسها أسيًّا، بينما الحفظ (Memoization) أو الحلقة يجعلانه خطيًا. العلاقة نفسها قد تصف قيمة أو زمنًا؛ قراءتها مهارة واحدة.",
    ],
    explanationEn: [
      "A recursive definition has a base giving initial objects, a recursive step building new objects from existing ones, and closure: nothing else counts. Factorial: 0!=1 base, n!=n×(n−1)! step. Without a base it never stops; without a step it never grows; the same structure as induction in definitional dress.",
      "A sequence is a function on naturals: aₙ is its nth term. Arithmetic sequences have constant difference: aₙ=a₁+(n−1)d. Geometric sequences have constant ratio: aₙ=a₁rⁿ⁻¹. Their sums have closed forms shortening long computation, and geometric growth with ratio above 1 is exponential, outrunning any arithmetic sequence.",
      "A recurrence relation defines a term by predecessors plus initial conditions: Fibonacci F(n)=F(n−1)+F(n−2) with F(0)=0, F(1)=1. Solving it means a closed form with no reference to predecessors: by guess-and-verify with induction, or by the characteristic equation for linear constant-coefficient recurrences.",
      "Recursive algorithm time is a recurrence: Tower of Hanoi T(n)=2T(n−1)+1 solves to 2ⁿ−1 moves, exponential growth making 64 disks practically impossible. Naive recursive Fibonacci recomputes the same terms exponentially, while memoization or a loop makes it linear. One recurrence may describe a value or a running time; reading it is one skill.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مضروب عدد صغير خطوة خطوة قبل تعميمه.",
            "(1) تعريف الدالة fact. (2) القاعدة: إن كان n صفرًا فالناتج 1، وهنا يتوقف الرجوع. (3) الخطوة: n مضروبًا في مضروب الأصغر منه. (4) fact(4) تتفكك 4×3×2×1×1 وتطبع 24. احذف القاعدة ذهنيًا ولاحظ أن الرجوع لا ينتهي.",
          ],
          en: [
            "Factorial of a small number step by step before generalizing.",
            "(1) Define fact. (2) Base: if n is zero the result is 1, where recursion stops. (3) Step: n times factorial of the smaller number. (4) fact(4) unfolds to 4×3×2×1×1 and prints 24. Mentally delete the base and notice recursion never ends.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def fact(n):\n    if n == 0:\n        return 1\n    return n * fact(n - 1)\nprint(fact(4))",
          explanation: {
            ar: "تعريف تكراري بقاعدة وخطوة.",
            en: "Recursive definition with base and step.",
          },
          expectedOutput: "24",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: القاعدة أولًا دائمًا",
            en: "Tip: base case first, always",
          },
          body: {
            ar: "اكتب حالة التوقف قبل الخطوة التكرارية في أي دالة أو تعريف.",
            en: "Write the stopping case before the recursive step in any function or definition.",
          },
        },
      },
      {
        title: {
          ar: "فيبوناتشي: ساذج أسي وحلقة خطية",
          en: "Fibonacci: naive exponential, loop linear",
        },
        paragraphs: {
          ar: [
            "التعريف التكراري المباشر لفيبوناتشي يعيد حساب F(n−2) مرتين في كل مستوى، فيتضاعف العمل أسيًّا. الحلقة تحتفظ بآخر حدين فقط فتحسب حتى F(50) فورًا.",
            "الدرس تصميمي: صحة التعريف لا تعني كفاءة تنفيذه الحرفي. الحفظ (Memoization) يخزن النتائج المحسوبة فيحوّل الشجرة المتكررة إلى سلسلة خطية.",
          ],
          en: [
            "The direct recursive Fibonacci definition recomputes F(n−2) twice per level, so work doubles exponentially. A loop keeping only the last two terms computes even F(50) instantly.",
            "Design lesson: a correct definition does not imply efficient literal execution. Memoization stores computed results, turning the repeated tree into a linear chain.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "a, b = 0, 1\nfor _ in range(10):\n    a, b = b, a + b\nprint(a)",
          explanation: {
            ar: "الحد العاشر لفيبوناتشي بحلقة خطية.",
            en: "Tenth Fibonacci term by a linear loop.",
          },
          expectedOutput: "55",
        },
        table: {
          title: {
            ar: "قرار: أي نمو لهذه المتتالية؟",
            en: "Decision: what growth is this sequence?",
          },
          headers: {
            ar: ["المتتالية", "القاعدة", "النمو"],
            en: ["Sequence", "Rule", "Growth"],
          },
          rows: [
            {
              cellsAr: ["حسابية فرق 3", "aₙ=a₁+3(n−1)", "خطي"],
              cellsEn: ["Arithmetic, difference 3", "aₙ=a₁+3(n−1)", "Linear"],
            },
            {
              cellsAr: ["هندسية نسبة 2", "aₙ=a₁·2ⁿ⁻¹", "أسي"],
              cellsEn: ["Geometric, ratio 2", "aₙ=a₁·2ⁿ⁻¹", "Exponential"],
            },
            {
              cellsAr: ["فيبوناتشي", "F(n)=F(n−1)+F(n−2)", "أسي بنسبة ذهبية"],
              cellsEn: [
                "Fibonacci",
                "F(n)=F(n−1)+F(n−2)",
                "Exponential, golden ratio",
              ],
            },
            {
              cellsAr: ["هانوي T(n)=2T(n−1)+1", "حلها 2ⁿ−1", "أسي"],
              cellsEn: [
                "Hanoi T(n)=2T(n−1)+1",
                "Solves to 2ⁿ−1",
                "Exponential",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: شروط ابتدائية بعدد رتبة العلاقة",
            en: "Note: initial conditions match the order",
          },
          body: {
            ar: "علاقة ترجع لحدين سابقين تحتاج قيمتين ابتدائيتين لتتحدد تمامًا.",
            en: "A recurrence reaching back two terms needs two initial values to be fully determined.",
          },
        },
      },
      {
        title: {
          ar: "حل علاقة تكرار بالتخمين والتحقق",
          en: "Solving a recurrence by guess and verify",
        },
        paragraphs: {
          ar: [
            "العلاقة aₙ=2aₙ₋₁+1 مع a₀=0 تعطي 0،1،3،7،15، فيُخمَّن الحل aₙ=2ⁿ−1. التحقق بالاستقراء: القاعدة 2⁰−1=0، والخطوة 2(2ᵏ−1)+1=2ᵏ⁺¹−1. التخمين من حدود محسوبة ثم البرهان منهج كامل.",
            "لعلاقات خطية متجانسة كـaₙ=5aₙ₋₁−6aₙ₋₂ تعطي المعادلة المميزة x²=5x−6 جذريها 2 و3، فالحل تركيب من 2ⁿ و3ⁿ تحدده الشروط الابتدائية.",
          ],
          en: [
            "Recurrence aₙ=2aₙ₋₁+1 with a₀=0 gives 0,1,3,7,15, suggesting aₙ=2ⁿ−1. Verify by induction: base 2⁰−1=0; step 2(2ᵏ−1)+1=2ᵏ⁺¹−1. Guessing from computed terms then proving is a complete method.",
            "For homogeneous linear recurrences like aₙ=5aₙ₋₁−6aₙ₋₂, the characteristic equation x²=5x−6 has roots 2 and 3, so the solution combines 2ⁿ and 3ⁿ fixed by initial conditions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "a = 0\nseq = [a]\nfor _ in range(5):\n    a = 2 * a + 1\n    seq.append(a)\nprint(seq, [2 ** n - 1 for n in range(6)])",
          explanation: {
            ar: "الحدود المحسوبة تطابق الصيغة المخمّنة.",
            en: "Computed terms match the guessed formula.",
          },
          expectedOutput: "[0, 1, 3, 7, 15, 31] [0, 1, 3, 7, 15, 31]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تخمين بلا تحقق",
            en: "Warning: guessing without verifying",
          },
          body: {
            ar: "نمط يصمد خمسة حدود قد ينكسر عند السادس؛ الاستقراء هو الحكم.",
            en: "A pattern surviving five terms may break at the sixth; induction is the judge.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعريف تكراري بلا قاعدة",
          en: "Mistake: recursive definition without a base",
        },
        body: {
          ar: "رجوع لا ينتهي ولا كائنات ابتدائية تُبنى عليها.",
          en: "Endless regress with no initial objects to build on.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شروط ابتدائية ناقصة",
          en: "Mistake: missing initial conditions",
        },
        body: {
          ar: "علاقة من رتبة ثانية بقيمة واحدة لا تتحدد.",
          en: "A second-order recurrence with one value is undetermined.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنفيذ حرفي أسي",
          en: "Mistake: literal exponential execution",
        },
        body: {
          ar: "فيبوناتشي الساذج صحيح وبطيء؛ الحفظ أو الحلقة يصلحانه.",
          en: "Naive Fibonacci is correct and slow; memoization or a loop fixes it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حدود وصيغة مغلقة",
          en: "Exercise: terms and closed form",
        },
        prompt: {
          ar: "احسب حدود aₙ=3aₙ₋₁ مع a₀=2 لأول ستة حدود وخمّن الصيغة المغلقة وتحقق.",
          en: "Compute terms of aₙ=3aₙ₋₁ with a₀=2 for six terms, guess the closed form, and verify.",
        },
        requirements: {
          ar: ["حدود محسوبة مرتبة.", "صيغة مغلقة مع تحقق استقرائي موجز."],
          en: [
            "Ordered computed terms.",
            "Closed form with brief induction verification.",
          ],
        },
        hint: {
          ar: "aₙ=2·3ⁿ.",
          en: "aₙ=2·3ⁿ.",
        },
        solution: {
          language: "python",
          code: "a, seq = 2, [2]\nfor _ in range(5):\n    a *= 3; seq.append(a)\nprint(seq, [2 * 3 ** n for n in range(6)])",
          explanation: {
            ar: "الحدود تطابق 2·3ⁿ.",
            en: "Terms match 2·3ⁿ.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: زمن هانوي",
          en: "Exercise: Hanoi time",
        },
        prompt: {
          ar: "كم حركة لبرج هانوي بـ10 أقراص وبـ20 قرصًا بصيغة 2ⁿ−1؟ علّق على النمو.",
          en: "How many moves for Tower of Hanoi with 10 and 20 disks by 2ⁿ−1? Comment on growth.",
        },
        requirements: {
          ar: ["حساب الصيغة لقيمتين.", "تعليق على مضاعفة العمل."],
          en: ["Evaluate the formula twice.", "Comment on work doubling."],
        },
        hint: {
          ar: "كل قرص إضافي يضاعف الحركات تقريبًا.",
          en: "Each extra disk roughly doubles the moves.",
        },
        solution: {
          language: "python",
          code: "print(2 ** 10 - 1, 2 ** 20 - 1)",
          explanation: {
            ar: "1023 ثم أكثر من مليون حركة.",
            en: "1023 then over a million moves.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التعريف التكراري قاعدة وخطوة وإغلاق.",
      "الحسابية خطية والهندسية أسية النمو.",
      "علاقة التكرار تحتاج شروطًا ابتدائية بعدد رتبتها.",
      "الحل صيغة مغلقة تُخمَّن وتُتحقق بالاستقراء.",
      "زمن الخوارزمية التكرارية علاقة تكرار تُقرأ كنمو.",
    ],
    takeawaysEn: [
      "Recursive definition: base, step, closure.",
      "Arithmetic grows linearly; geometric exponentially.",
      "A recurrence needs initial conditions matching its order.",
      "Solution is a closed form, guessed and verified by induction.",
      "Recursive algorithm time is a recurrence read as growth.",
    ],
    glossary: [
      {
        term: "Recursive definition",
        termAr: "التعريف التكراري",
        definition: {
          ar: "قاعدة وخطوة توليد وإغلاق.",
          en: "Base, generating step, and closure.",
        },
      },
      {
        term: "Sequence",
        termAr: "المتتالية",
        definition: {
          ar: "دالة مجالها الأعداد الطبيعية.",
          en: "A function on the natural numbers.",
        },
      },
      {
        term: "Recurrence relation",
        termAr: "علاقة التكرار",
        definition: {
          ar: "حد معرّف بسابقيه وشروط ابتدائية.",
          en: "Term defined by predecessors plus initial conditions.",
        },
      },
      {
        term: "Closed form",
        termAr: "الصيغة المغلقة",
        definition: {
          ar: "تعبير مباشر بلا رجوع للسابقين.",
          en: "Direct expression without referencing predecessors.",
        },
      },
      {
        term: "Memoization",
        termAr: "الحفظ",
        definition: {
          ar: "تخزين نتائج محسوبة لتجنب تكرارها.",
          en: "Storing computed results to avoid recomputation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "a, b = 0, 1\nseq = []\nfor _ in range(8):\n    seq.append(a); a, b = b, a + b\nprint(seq)",
    quiz: [
      {
        questionAr: "تعريف تكراري بلا قاعدة يعاني؟",
        questionEn: "A recursive definition without a base suffers?",
        optionsAr: [
          "رجوعًا لا ينتهي ولا بداية للبناء",
          "نموًا أسرع فقط",
          "لا مشكلة إن كانت الخطوة صحيحة",
          "فئات متداخلة",
        ],
        optionsEn: [
          "Endless regress and no starting point",
          "Only faster growth",
          "No problem if the step is right",
          "Overlapping classes",
        ],
        answer: 0,
        explanationAr: "القاعدة توقف الرجوع وتمنح كائنات ابتدائية.",
        explanationEn: "The base stops regress and supplies initial objects.",
      },
      {
        questionAr: "الحد العاشر لمتتالية حسابية أولها 3 وفرقها 4؟",
        questionEn:
          "Tenth term of arithmetic sequence starting 3, difference 4?",
        optionsAr: ["43", "39", "40", "37"],
        optionsEn: ["43", "39", "40", "37"],
        answer: 1,
        explanationAr: "3+9×4=39.",
        explanationEn: "3+9×4=39.",
      },
      {
        questionAr: "حل T(n)=2T(n−1)+1 مع T(0)=0 هو؟",
        questionEn: "Solution of T(n)=2T(n−1)+1 with T(0)=0?",
        optionsAr: ["2n", "n²", "2ⁿ−1", "2ⁿ"],
        optionsEn: ["2n", "n²", "2ⁿ−1", "2ⁿ"],
        answer: 2,
        explanationAr: "الحدود 0،1،3،7،15 وهي 2ⁿ−1.",
        explanationEn: "Terms 0,1,3,7,15 equal 2ⁿ−1.",
      },
      {
        questionAr: "لماذا فيبوناتشي التكراري الساذج بطيء؟",
        questionEn: "Why is naive recursive Fibonacci slow?",
        optionsAr: [
          "لأنه بلا قاعدة",
          "لأن حدوده كسرية",
          "لأنه يستخدم حلقة",
          "يعيد حساب الحدود نفسها أسيًّا",
        ],
        optionsEn: [
          "Because it has no base",
          "Because terms are fractional",
          "Because it uses a loop",
          "It recomputes the same terms exponentially",
        ],
        answer: 3,
        explanationAr: "شجرة استدعاءات متكررة تتضاعف كل مستوى.",
        explanationEn: "A repeated call tree doubling each level.",
      },
    ],
  },
  {
    slug: "counting-principles-pigeonhole",
    titleAr:
      "مبادئ العدّ (Counting Principles): جمع (Sum Rule) وضرب (Product Rule) وشمول واستبعاد وبرج الحمام (Pigeonhole)",
    titleEn:
      "Counting principles: sum rule, product rule, inclusion-exclusion, and pigeonhole",
    summaryAr:
      "العدّ (Counting) حساب عدد الإمكانيات دون سردها: مبدأ الجمع (Sum Rule) للبدائل المنفصلة، ومبدأ الضرب (Product Rule) للاختيارات المتسلسلة، والشمول والاستبعاد (Inclusion-Exclusion) للمتداخلة، ومبدأ برج الحمام (Pigeonhole Principle) لضمان التصادم. أساس الاحتمالات وتحليل الخوارزميات وقوة كلمات المرور.",
    summaryEn:
      "Counting computes the number of possibilities without listing them: the sum rule for disjoint alternatives, the product rule for sequential choices, inclusion-exclusion for overlaps, and the pigeonhole principle guaranteeing collisions. The basis of probability, algorithm analysis, and password strength.",
    duration: "80 دقيقة",
    source: "https://discrete.openmathbooks.org/dmoi3.html",
    prerequisitesAr: [
      "الدرس السابق: المتتاليات وعلاقات التكرار.",
      "المجموعات والاتحاد والتقاطع.",
    ],
    prerequisitesEn: [
      "Previous lesson: sequences and recurrences.",
      "Sets, union, and intersection.",
    ],
    objectivesAr: [
      "اختيار مبدأ الجمع أو الضرب بحسب بنية الاختيار.",
      "عدّ سلاسل وكلمات مرور بقيود على المواضع.",
      "تطبيق الشمول والاستبعاد على مجموعتين وثلاث.",
      "استخدام مبدأ برج الحمام لإثبات وجود تصادم حتمي.",
      "تقدير فضاء بحث (Search Space) وربطه بالأمن والخوارزميات.",
    ],
    objectivesEn: [
      "Choose sum or product rule by the choice structure.",
      "Count strings and passwords with position constraints.",
      "Apply inclusion-exclusion to two and three sets.",
      "Use the pigeonhole principle to prove a forced collision.",
      "Estimate a search space and connect it to security and algorithms.",
    ],
    explanationAr: [
      "مبدأ الجمع (Sum Rule): إذا اخترت بديلًا واحدًا من مجموعتين منفصلتين فالعدد مجموع الحجمين. ومبدأ الضرب (Product Rule): إذا تتابع اختيار من m طريقة ثم اختيار من n طريقة فالعدد m×n. السؤال الحاسم: «أو» بين بدائل متنافية جمع، و«ثم» بين مراحل متسلسلة ضرب. وجبة من 3 أطباق رئيسية و4 مشروبات: 12 توليفة بالضرب، واختيار طبق أو مشروب: 7 بالجمع.",
      "سلاسل الطول k من أبجدية حجمها m عددها mᵏ بالضرب المتكرر: كلمة مرور من 8 أحرف صغيرة 26⁸ احتمالًا، وإضافة أرقام ورموز وطول أكبر توسّع فضاء البحث (Search Space) أسيًّا. القيود على المواضع تعالج مرحلة مرحلة: أول حرف كبير وباقيه صغير مثلًا يضرب 26 في 26⁷. العدّ الدقيق أساس تقدير زمن الهجوم بالقوة الغاشمة (Brute Force).",
      "الشمول والاستبعاد (Inclusion-Exclusion) يعدّ الاتحاد المتداخل: اجمع الأحجام واطرح التقاطعات الثنائية وأضف الثلاثي، متناوب الإشارات. لمجموعتين رأيته في درس المجموعات، ولثلاث يمتد النمط. الفكرة تصحيح عدّ مكرر: كل عنصر يجب أن يُحسب مرة واحدة بالضبط في المحصلة.",
      "مبدأ برج الحمام (Pigeonhole Principle): إذا وُضعت n+1 حمامة في n عشًّا فعشٌّ فيه حمامتان على الأقل. بصيغته المعممة، m عنصرًا في n صندوقًا يعني صندوقًا فيه ⌈m/n⌉ على الأقل. به نثبت أن بين 13 شخصًا اثنين وُلدا في الشهر نفسه، وأن أي دالة من مجموعة أكبر إلى أصغر غير حاقنة، وأن تصادمات التجزئة حتمية رياضيًا لا عيب تنفيذ.",
    ],
    explanationEn: [
      "Sum rule: choosing one alternative from two disjoint sets gives the sum of sizes. Product rule: a choice in m ways followed by a choice in n ways gives m×n. The decisive question: 'or' between exclusive alternatives adds; 'then' between sequential stages multiplies. A meal of 3 mains and 4 drinks: 12 combinations by product; choosing a main or a drink: 7 by sum.",
      "Strings of length k over an alphabet of size m number mᵏ by repeated multiplication: an 8-lowercase-letter password has 26⁸ possibilities, and adding digits, symbols, and length expands the search space exponentially. Position constraints are handled stage by stage: first letter uppercase, rest lowercase multiplies 26 by 26⁷. Exact counting underlies brute-force time estimates.",
      "Inclusion-exclusion counts overlapping unions: add sizes, subtract pairwise intersections, add the triple, alternating signs. You saw two sets in the sets lesson; three extend the pattern. The idea corrects repeated counting: each element must count exactly once in the final total.",
      "Pigeonhole principle: n+1 pigeons in n holes force a hole with at least two pigeons. Generalized, m items in n boxes force a box with at least ⌈m/n⌉. It proves two of 13 people share a birth month, any function from a larger set to a smaller is non-injective, and hash collisions are mathematically inevitable, not an implementation flaw.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "وجبة صغيرة: طبق رئيسي ثم مشروب، نعدّ التوليفات بالسرد والضرب.",
            "(1) قائمتا الأطباق والمشروبات. (2) كل توليفة زوج (طبق، مشروب) نبنيه بحلقتين. (3) الطباعة تعرض العدد 6، وهو 3×2 بمبدأ الضرب. أضف طبقًا رابعًا ولاحظ أن العدد يصير 8 لا 7.",
          ],
          en: [
            "A small meal: a main then a drink; count combinations by listing and by product.",
            "(1) The main and drink lists. (2) Each combination is a pair built by two loops. (3) Printing shows 6, which is 3×2 by the product rule. Add a fourth main and the count becomes 8, not 7.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "mains = ['rice', 'pasta', 'salad']\ndrinks = ['tea', 'juice']\ncombos = [(m, d) for m in mains for d in drinks]\nprint(len(combos))",
          explanation: {
            ar: "ثلاثة أطباق في مشروبين يساوي ست توليفات.",
            en: "Three mains times two drinks equals six combinations.",
          },
          expectedOutput: "6",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: «أو» جمع و«ثم» ضرب",
            en: "Tip: 'or' adds, 'then' multiplies",
          },
          body: {
            ar: "ترجم المسألة إلى مراحل وبدائل قبل أي حساب.",
            en: "Translate the problem into stages and alternatives before computing.",
          },
        },
      },
      {
        title: {
          ar: "كلمات المرور وفضاء البحث",
          en: "Passwords and search space",
        },
        paragraphs: {
          ar: [
            "كلمة من 8 أحرف صغيرة: 26⁸ ≈ 2×10¹¹ احتمالًا. بثمانية مواضع من 62 رمزًا (صغير وكبير ورقم) يصير 62⁸ ≈ 2×10¹⁴، ألف ضعف تقريبًا. كل موضع إضافي يضرب الفضاء في حجم الأبجدية.",
            "لذلك الطول أقوى من التعقيد الشكلي غالبًا: عبارة مرور طويلة من كلمات عشوائية فضاؤها ضخم ويسهل حفظها. العدّ هنا قرار أمني مباشر لا تمرين نظري.",
          ],
          en: [
            "An 8-lowercase-letter password: 26⁸ ≈ 2×10¹¹ possibilities. Eight positions from 62 symbols (lower, upper, digit) gives 62⁸ ≈ 2×10¹⁴, about a thousand times more. Each extra position multiplies the space by alphabet size.",
            "Hence length usually beats formal complexity: a long passphrase of random words has a huge space and is memorable. Counting here is a direct security decision, not a theory exercise.",
          ],
        },
        code: {
          language: "python",
          snippet: "print(26 ** 8)\nprint(62 ** 8)\nprint(62 ** 8 // 26 ** 8)",
          explanation: {
            ar: "فضاءا بحث ونسبتهما.",
            en: "Two search spaces and their ratio.",
          },
          expectedOutput: "208827064576\n218340105584896\n1045",
        },
        table: {
          title: {
            ar: "قرار: أي مبدأ عدّ؟",
            en: "Decision: which counting principle?",
          },
          headers: {
            ar: ["البنية", "المبدأ", "المثال"],
            en: ["Structure", "Principle", "Example"],
          },
          rows: [
            {
              cellsAr: ["بدائل متنافية «أو»", "الجمع", "طبق أو مشروب"],
              cellsEn: ["Exclusive alternatives 'or'", "Sum", "Main or drink"],
            },
            {
              cellsAr: ["مراحل متسلسلة «ثم»", "الضرب", "طبق ثم مشروب"],
              cellsEn: [
                "Sequential stages 'then'",
                "Product",
                "Main then drink",
              ],
            },
            {
              cellsAr: [
                "مجموعات متداخلة",
                "الشمول والاستبعاد",
                "يدرس مادة على الأقل",
              ],
              cellsEn: [
                "Overlapping sets",
                "Inclusion-exclusion",
                "Studies at least one subject",
              ],
            },
            {
              cellsAr: [
                "عناصر أكثر من الصناديق",
                "برج الحمام",
                "13 شخصًا و12 شهرًا",
              ],
              cellsEn: [
                "More items than boxes",
                "Pigeonhole",
                "13 people, 12 months",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: القيود تنقص الفضاء",
            en: "Note: constraints shrink the space",
          },
          body: {
            ar: "إلزام موضع برقم وآخر برمز يقلل الاحتمالات عن الحرية الكاملة؛ احسبه مرحلة مرحلة.",
            en: "Forcing one position digit and another symbol reduces possibilities versus full freedom; count stage by stage.",
          },
        },
      },
      {
        title: {
          ar: "برج الحمام: تصادم مضمون",
          en: "Pigeonhole: guaranteed collision",
        },
        paragraphs: {
          ar: [
            "بين أي 13 شخصًا اثنان على الأقل وُلدا في الشهر نفسه: الأشخاص حمام والأشهر أعشاش. وبين 367 شخصًا اثنان يشاركان يوم ميلاد كاملًا مع اعتبار السنة الكبيسة.",
            "الصيغة المعممة: 100 طالب في 9 فصول يعني فصلًا فيه 12 على الأقل لأن ⌈100/9⌉=12. تخطيط السعة يستخدم هذا الحد الأدنى المضمون لا المتوسط المتفائل.",
          ],
          en: [
            "Among any 13 people, at least two share a birth month: people are pigeons, months are holes. Among 367 people, two share a full birthday counting leap years.",
            "Generalized form: 100 students in 9 classrooms force a classroom with at least 12, since ⌈100/9⌉=12. Capacity planning uses this guaranteed minimum, not the optimistic average.",
          ],
        },
        code: {
          language: "python",
          snippet: "import math\nprint(math.ceil(100 / 9))\nprint(13 > 12)",
          explanation: {
            ar: "الحد المضمون في الصيغة المعممة.",
            en: "Guaranteed bound in the generalized form.",
          },
          expectedOutput: "12\nTrue",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: جمع متداخل بلا طرح",
            en: "Warning: adding overlaps without subtracting",
          },
          body: {
            ar: "مبدأ الجمع يشترط الانفصال؛ عند التداخل استخدم الشمول والاستبعاد.",
            en: "The sum rule requires disjointness; with overlap use inclusion-exclusion.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضرب بدائل متنافية",
          en: "Mistake: multiplying exclusive alternatives",
        },
        body: {
          ar: "«أو» جمع لا ضرب؛ حدّد البنية قبل الحساب.",
          en: "'Or' adds, not multiplies; identify structure before computing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان قيد موضع",
          en: "Mistake: forgetting a position constraint",
        },
        body: {
          ar: "أول رمز غير صفري مثلًا ينقص خيارات المرحلة الأولى.",
          en: "A nonzero first digit, for example, reduces first-stage choices.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط بدل حد مضمون",
          en: "Mistake: average instead of guaranteed bound",
        },
        body: {
          ar: "برج الحمام يعطي حدًا أدنى مضمونًا للصندوق الأكبر لا متوسطًا.",
          en: "Pigeonhole gives a guaranteed minimum for the fullest box, not an average.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عدّ رموز PIN",
          en: "Exercise: counting PIN codes",
        },
        prompt: {
          ar: "كم رمز PIN من 4 أرقام؟ وكم رمزًا لا يتكرر فيه رقم؟ وكم رمزًا يبدأ برقم زوجي غير صفري؟",
          en: "How many 4-digit PINs? How many with no repeated digit? How many starting with a nonzero even digit?",
        },
        requirements: {
          ar: ["حساب مرحلة مرحلة لكل حالة.", "تعليل خيارات كل موضع."],
          en: [
            "Stage-by-stage count per case.",
            "Justify choices per position.",
          ],
        },
        hint: {
          ar: "10⁴، ثم 10×9×8×7، ثم 4×10³.",
          en: "10⁴, then 10×9×8×7, then 4×10³.",
        },
        solution: {
          language: "python",
          code: "print(10 ** 4, 10 * 9 * 8 * 7, 4 * 10 ** 3)",
          explanation: {
            ar: "10000 و5040 و4000 على الترتيب.",
            en: "10000, 5040, and 4000 respectively.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شمول واستبعاد ثلاثي",
          en: "Exercise: three-set inclusion-exclusion",
        },
        prompt: {
          ar: "في فصل 30: رياضيات 18، فيزياء 15، كيمياء 12، رياضيات وفيزياء 8، رياضيات وكيمياء 6، فيزياء وكيمياء 5، الثلاث 3. كم يدرس مادة على الأقل؟",
          en: "Class of 30: mathematics 18, physics 15, chemistry 12, math-physics 8, math-chemistry 6, physics-chemistry 5, all three 3. How many study at least one?",
        },
        requirements: {
          ar: ["إشارات متناوبة معلنة.", "تحقق أن الناتج لا يتجاوز 30."],
          en: [
            "Declared alternating signs.",
            "Check the result does not exceed 30.",
          ],
        },
        hint: {
          ar: "اجمع المفردة واطرح الثنائية وأضف الثلاثي.",
          en: "Add singles, subtract pairs, add triple.",
        },
        solution: {
          language: "python",
          code: "print(18 + 15 + 12 - 8 - 6 - 5 + 3)",
          explanation: {
            ar: "29 طالبًا يدرسون مادة على الأقل.",
            en: "29 students study at least one subject.",
          },
        },
      },
    ],
    takeawaysAr: [
      "«أو» المتنافية جمع و«ثم» المتسلسلة ضرب.",
      "سلاسل طول k من m رمزًا عددها mᵏ.",
      "الشمول والاستبعاد يصحح العدّ المكرر بإشارات متناوبة.",
      "برج الحمام يضمن تصادمًا عند فائض العناصر.",
      "فضاء البحث الأسي أساس قوة كلمة المرور.",
    ],
    takeawaysEn: [
      "Exclusive 'or' adds; sequential 'then' multiplies.",
      "Length-k strings over m symbols number mᵏ.",
      "Inclusion-exclusion corrects repeated counting with alternating signs.",
      "Pigeonhole guarantees collision when items exceed boxes.",
      "Exponential search space underlies password strength.",
    ],
    glossary: [
      {
        term: "Sum rule",
        termAr: "مبدأ الجمع",
        definition: {
          ar: "بدائل منفصلة تُجمع أعدادها.",
          en: "Disjoint alternatives add.",
        },
      },
      {
        term: "Product rule",
        termAr: "مبدأ الضرب",
        definition: {
          ar: "مراحل متسلسلة تُضرب أعدادها.",
          en: "Sequential stages multiply.",
        },
      },
      {
        term: "Inclusion-exclusion",
        termAr: "الشمول والاستبعاد",
        definition: {
          ar: "عدّ اتحاد متداخل بإشارات متناوبة.",
          en: "Counting overlapping unions with alternating signs.",
        },
      },
      {
        term: "Pigeonhole principle",
        termAr: "مبدأ برج الحمام",
        definition: {
          ar: "عناصر أكثر من الصناديق تعني تصادمًا.",
          en: "More items than boxes means collision.",
        },
      },
      {
        term: "Search space",
        termAr: "فضاء البحث",
        definition: {
          ar: "كل الاحتمالات التي يفحصها مهاجم أو خوارزمية.",
          en: "All possibilities an attacker or algorithm checks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print(3 * 4, 26 ** 6)",
    quiz: [
      {
        questionAr:
          "قائمة فيها 5 أطباق و3 مشروبات. وجبة طبق ثم مشروب كم توليفة؟",
        questionEn: "Menu with 5 mains and 3 drinks. Main-then-drink meals?",
        optionsAr: ["8 توليفات", "15 توليفة", "2 توليفتان", "125 توليفة"],
        optionsEn: [
          "8 combinations",
          "15 combinations",
          "2 combinations",
          "125 combinations",
        ],
        answer: 1,
        explanationAr: "مرحلتان متسلسلتان: 5×3=15.",
        explanationEn: "Two sequential stages: 5×3=15.",
      },
      {
        questionAr: "لوحة سيارة: حرفان ثم 3 أرقام، الأحرف 26. العدد؟",
        questionEn: "Plate: two letters then three digits, 26 letters. Count?",
        optionsAr: ["26×10", "26²+10³", "26²×10³", "52×30"],
        optionsEn: ["26×10", "26²+10³", "26²×10³", "52×30"],
        answer: 2,
        explanationAr: "ضرب خيارات المواضع الخمسة.",
        explanationEn: "Multiply choices of the five positions.",
      },
      {
        questionAr: "|A|=20 و|B|=14 و|A∩B|=6. عدد من في أيٍّ منهما؟",
        questionEn: "|A|=20, |B|=14, |A∩B|=6. In either?",
        optionsAr: ["34", "40", "8", "28"],
        optionsEn: ["34", "40", "8", "28"],
        answer: 3,
        explanationAr: "20+14−6=28.",
        explanationEn: "20+14−6=28.",
      },
      {
        questionAr: "أقل عدد أشخاص يضمن اثنين بنفس شهر الميلاد؟",
        questionEn: "Fewest people guaranteeing two share a birth month?",
        optionsAr: ["13 شخصًا", "12 شخصًا", "24 شخصًا", "7 أشخاص"],
        optionsEn: ["13 people", "12 people", "24 people", "7 people"],
        answer: 0,
        explanationAr: "12 شهرًا، فالشخص الثالث عشر يصادم حتمًا.",
        explanationEn: "12 months, so the thirteenth person must collide.",
      },
    ],
  },
  {
    slug: "permutations-combinations-binomial",
    titleAr:
      "التباديل (Permutations) والتوافيق (Combinations) ونظرية ذات الحدين (Binomial Theorem)",
    titleEn: "Permutations, combinations, and the binomial theorem",
    summaryAr:
      "التبديل (Permutation) ترتيب يهم فيه التسلسل، والتوفيق (Combination) اختيار لا يهم فيه الترتيب. تتعلّم المضروب (Factorial) وصيغ P(n,r) وC(n,r) ومثلث باسكال (Pascal's Triangle) ونظرية ذات الحدين (Binomial Theorem) وتطبيقاتها في الاحتمالات واختيار الفرق واللجان.",
    summaryEn:
      "A permutation is an arrangement where order matters; a combination is a selection where it does not. You learn factorial, the formulas P(n,r) and C(n,r), Pascal's triangle, and the binomial theorem, with applications to probability and choosing teams and committees.",
    duration: "85 دقيقة",
    source: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: [
      "الدرس السابق: مبادئ العدّ وبرج الحمام.",
      "المضروب من درس التكرار.",
    ],
    prerequisitesEn: [
      "Previous lesson: counting principles and pigeonhole.",
      "Factorial from the recursion lesson.",
    ],
    objectivesAr: [
      "التمييز بين مسائل الترتيب والاختيار من صياغتها.",
      "حساب P(n,r) وC(n,r) وفهم اشتقاقهما من مبدأ الضرب.",
      "استخدام تناظر C(n,r)=C(n,n−r) وهوية باسكال.",
      "توسيع (x+y)ⁿ بنظرية ذات الحدين ومعاملاتها.",
      "نمذجة اختيار فرق ولجان وترتيب مقاعد عدديًا.",
    ],
    objectivesEn: [
      "Distinguish ordering from selection problems by wording.",
      "Compute P(n,r) and C(n,r) and understand their derivation from the product rule.",
      "Use symmetry C(n,r)=C(n,n−r) and Pascal's identity.",
      "Expand (x+y)ⁿ by the binomial theorem and its coefficients.",
      "Model team selection, committees, and seating arrangements numerically.",
    ],
    explanationAr: [
      "التبديل (Permutation) ترتيب مرتب: ترتيب n عنصرًا مختلفًا كلها عددها n! بمبدأ الضرب: n خيارًا للأول ثم n−1 للثاني وهكذا. وترتيب r عنصرًا مختارًا من n عددها P(n,r)=n!/(n−r)!. كلمات المرور بلا تكرار وترتيب المتسابقين على منصة تتويج مسائل تبديل لأن الترتيب يغيّر النتيجة.",
      "التوفيق (Combination) اختيار بلا ترتيب: اختيار r من n عددها C(n,r)=n!/(r!(n−r)!). الاشتقاق: كل اختيار غير مرتب يقابله r! ترتيبًا، فنقسم التباديل عليها. اختيار لجنة من 3 من 10 أشخاص توفيق، واختيار رئيس ونائب وأمين منهم تبديل لأن الأدوار تميّز الترتيب. السؤال الحاسم دائمًا: هل تبادل عنصرين ينتج نتيجة جديدة؟",
      "معاملات ذات الحدين (Binomial Coefficients) C(n,r) تظهر في مثلث باسكال (Pascal's Triangle) حيث كل عدد مجموع ما فوقه: C(n,r)=C(n−1,r−1)+C(n−1,r)، لأن عنصرًا مميزًا إما داخل الاختيار أو خارجه. والتناظر C(n,r)=C(n,n−r) لأن اختيار الداخلين يعيّن الخارجين. مجموع صف n يساوي 2ⁿ: كل عنصر داخل أو خارج.",
      "نظرية ذات الحدين (Binomial Theorem): ‏(x+y)ⁿ = مجموع C(n,r) xⁿ⁻ʳ yʳ، لأن حدًّا فيه yʳ يأتي باختيار r عاملًا من n يساهم بـy. بها تُحسب احتمالات تكرار تجربة مستقلة: نجاحات r في n محاولة عدد طرقها C(n,r). الجسر من العدّ إلى الاحتمالات يمر من هنا.",
    ],
    explanationEn: [
      "A permutation is an ordered arrangement: ordering all n distinct elements gives n! by the product rule: n choices for first, n−1 for second, and so on. Ordering r chosen from n gives P(n,r)=n!/(n−r)!. Passwords without repetition and podium orderings are permutation problems because order changes the outcome.",
      "A combination is unordered selection: choosing r from n gives C(n,r)=n!/(r!(n−r)!). Derivation: each unordered selection corresponds to r! orderings, so divide permutations by that. Choosing a committee of 3 from 10 is a combination; choosing president, deputy, and secretary is a permutation because roles distinguish order. The decisive question: does swapping two elements create a new outcome?",
      "Binomial coefficients C(n,r) appear in Pascal's triangle where each entry sums the two above: C(n,r)=C(n−1,r−1)+C(n−1,r), because a distinguished element is either in or out of the selection. Symmetry C(n,r)=C(n,n−r) holds because choosing insiders fixes outsiders. Row n sums to 2ⁿ: each element in or out.",
      "The binomial theorem: (x+y)ⁿ equals the sum of C(n,r) xⁿ⁻ʳ yʳ, because a term with yʳ comes from choosing r of n factors to contribute y. It computes repeated independent trial probabilities: r successes in n trials can happen in C(n,r) ways. The bridge from counting to probability passes here.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "ثلاثة أصدقاء على مقاعد مرتبة مقابل اختيار اثنين منهم لفريق.",
            "(1) قائمة الأسماء. (2) permutations تولّد كل الترتيبات المرتبة لاثنين. (3) combinations تولّد الاختيارات غير المرتبة. (4) الطباعة تقارن العددين: 6 ترتيبات مقابل 3 اختيارات، لأن كل اختيار له ترتيبان.",
          ],
          en: [
            "Three friends in ordered seats versus choosing two of them for a team.",
            "(1) The name list. (2) permutations generates all ordered arrangements of two. (3) combinations generates unordered selections. (4) Printing compares counts: 6 arrangements versus 3 selections, since each selection has two orders.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from itertools import permutations, combinations\nnames = ['sara', 'omar', 'lina']\nprint(len(list(permutations(names, 2))))\nprint(len(list(combinations(names, 2))))",
          explanation: {
            ar: "الترتيب يضاعف العدد هنا لأن 2!=2.",
            en: "Order doubles the count here because 2!=2.",
          },
          expectedOutput: "6\n3",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سؤال التبادل",
            en: "Tip: the swap question",
          },
          body: {
            ar: "اسأل: هل تبادل عنصرين يعطي نتيجة جديدة؟ نعم تبديل، لا توفيق.",
            en: "Ask: does swapping two elements give a new outcome? Yes permutation, no combination.",
          },
        },
      },
      {
        title: {
          ar: "صيغتان من مبدأ واحد",
          en: "Two formulas from one principle",
        },
        paragraphs: {
          ar: [
            "P(10,3)=10×9×8=720 ترتيبًا لثلاثة أدوار من عشرة. وC(10,3)=720/6=120 لجنة، لأن كل لجنة لها 3!=6 ترتيبات داخلية لا تميّزها اللجنة.",
            "احسب بذكاء: اختصر قبل الضرب الكبير، واستخدم التناظر C(100,98)=C(100,2)=4950 بدل مضروبات عملاقة. مكتبة math.comb وmath.perm في بايثون تنفذان ذلك بأعداد صحيحة دقيقة.",
          ],
          en: [
            "P(10,3)=10×9×8=720 arrangements of three roles from ten. C(10,3)=720/6=120 committees, since each committee has 3!=6 internal orders it does not distinguish.",
            "Compute smartly: cancel before big multiplication and use symmetry C(100,98)=C(100,2)=4950 instead of giant factorials. Python math.comb and math.perm do this with exact integers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nprint(math.perm(10, 3), math.comb(10, 3), math.comb(100, 98))",
          explanation: {
            ar: "تباديل وتوافيق وتناظر في سطر.",
            en: "Permutations, combinations, and symmetry in one line.",
          },
          expectedOutput: "720 120 4950",
        },
        table: {
          title: {
            ar: "قرار: تبديل أم توفيق؟",
            en: "Decision: permutation or combination?",
          },
          headers: {
            ar: ["المسألة", "النوع", "السبب"],
            en: ["Problem", "Type", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "منصة تتويج أول وثانٍ وثالث",
                "تبديل",
                "الأدوار تميّز الترتيب",
              ],
              cellsEn: [
                "Podium first, second, third",
                "Permutation",
                "Roles distinguish order",
              ],
            },
            {
              cellsAr: ["لجنة من 3 أعضاء", "توفيق", "لا أدوار داخلية"],
              cellsEn: [
                "Committee of 3 members",
                "Combination",
                "No internal roles",
              ],
            },
            {
              cellsAr: ["كلمة مرور بلا تكرار", "تبديل", "مواضع مرتبة"],
              cellsEn: [
                "Password without repetition",
                "Permutation",
                "Ordered positions",
              ],
            },
            {
              cellsAr: ["يد ورق من 5 أوراق", "توفيق", "الترتيب في اليد لا يهم"],
              cellsEn: [
                "Poker hand of 5 cards",
                "Combination",
                "Order in hand irrelevant",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التكرار يغيّر الصيغة",
            en: "Note: repetition changes the formula",
          },
          body: {
            ar: "ترتيب مع سماح بالتكرار mᵏ بمبدأ الضرب، لا P(n,r)؛ حدّد شرط التكرار أولًا.",
            en: "Arrangement with repetition allowed is mᵏ by product rule, not P(n,r); fix the repetition condition first.",
          },
        },
      },
      {
        title: {
          ar: "ذات الحدين وباسكال",
          en: "Binomial theorem and Pascal",
        },
        paragraphs: {
          ar: [
            "توسيع (x+y)⁴ معاملاته 1،4،6،4،1 وهي صف باسكال الرابع وتوافيق C(4,r). كل معامل يعدّ طرق اختيار عوامل y.",
            "مجموع المعاملات 16=2⁴ يطابق وضع x=y=1. فحص سريع كهذا يكشف أخطاء التوسيع قبل استخدامها في احتمال.",
          ],
          en: [
            "Expanding (x+y)⁴ gives coefficients 1,4,6,4,1, Pascal's fourth row and combinations C(4,r). Each coefficient counts ways to choose y factors.",
            "Coefficients sum to 16=2⁴, matching x=y=1. A quick check like this catches expansion errors before probability use.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\ncoeffs = [math.comb(4, r) for r in range(5)]\nprint(coeffs, sum(coeffs))",
          explanation: {
            ar: "معاملات ذات الحدين للأس 4 ومجموعها.",
            en: "Binomial coefficients for power 4 and their sum.",
          },
          expectedOutput: "[1, 4, 6, 4, 1] 16",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قسمة على r! منسية",
            en: "Warning: forgetting division by r!",
          },
          body: {
            ar: "استخدام P مكان C يضخّم العدد r! مرة؛ سؤال التبادل يحسم قبل الصيغة.",
            en: "Using P instead of C inflates by r!; the swap question decides before formulas.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب لا يهم عومل كأنه يهم",
          en: "Mistake: treating irrelevant order as relevant",
        },
        body: {
          ar: "لجنة بلا أدوار توفيق؛ التبديل يعدّها مرات كثيرة.",
          en: "A roleless committee is a combination; permutation overcounts it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إهمال شرط التكرار",
          en: "Mistake: ignoring the repetition condition",
        },
        body: {
          ar: "مع التكرار mᵏ وبدونه P(n,r)؛ صرّح بالشرط.",
          en: "With repetition mᵏ, without P(n,r); declare the condition.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مضروبات عملاقة بلا اختصار",
          en: "Mistake: giant factorials without cancelling",
        },
        body: {
          ar: "استخدم التناظر والاختصار أو math.comb الدقيقة.",
          en: "Use symmetry and cancellation, or exact math.comb.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: لجنة وأدوار",
          en: "Exercise: committee and roles",
        },
        prompt: {
          ar: "من 12 طالبًا: كم لجنة من 4؟ وكم اختيارًا لرئيس ونائب وأمين وعضو؟ قارن وعلّل.",
          en: "From 12 students: how many committees of 4? How many choices of president, deputy, secretary, member? Compare and justify.",
        },
        requirements: {
          ar: ["صيغة لكل حالة مع سبب الترتيب.", "حساب عددي دقيق."],
          en: [
            "Formula per case with order justification.",
            "Exact numeric computation.",
          ],
        },
        hint: {
          ar: "C(12,4) مقابل P(12,4).",
          en: "C(12,4) versus P(12,4).",
        },
        solution: {
          language: "python",
          code: "import math\nprint(math.comb(12, 4), math.perm(12, 4))",
          explanation: {
            ar: "495 لجنة مقابل 11880 ترتيب أدوار.",
            en: "495 committees versus 11880 role arrangements.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حد في توسيع",
          en: "Exercise: a term in an expansion",
        },
        prompt: {
          ar: "أوجد معامل x³y² في توسيع (x+y)⁵، وتحقق بمجموع المعاملات.",
          en: "Find the coefficient of x³y² in (x+y)⁵ and verify with the coefficient sum.",
        },
        requirements: {
          ar: ["ربط المعامل بتوفيق.", "فحص مجموع الصف."],
          en: ["Link coefficient to a combination.", "Check the row sum."],
        },
        hint: {
          ar: "المعامل C(5,2)=10.",
          en: "Coefficient is C(5,2)=10.",
        },
        solution: {
          language: "python",
          code: "import math\nprint(math.comb(5, 2), sum(math.comb(5, r) for r in range(6)))",
          explanation: {
            ar: "المعامل 10 والمجموع 32=2⁵.",
            en: "Coefficient 10 and sum 32=2⁵.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الترتيب يهم: تبديل P(n,r). الترتيب لا يهم: توفيق C(n,r).",
      "C(n,r)=P(n,r)/r! لأن كل اختيار له r! ترتيبًا.",
      "التناظر وهوية باسكال يبسطان الحساب.",
      "معاملات (x+y)ⁿ هي C(n,r) ومجموعها 2ⁿ.",
      "سؤال التبادل يحسم النوع قبل الصيغة.",
    ],
    takeawaysEn: [
      "Order matters: permutation P(n,r). Order irrelevant: combination C(n,r).",
      "C(n,r)=P(n,r)/r! since each selection has r! orders.",
      "Symmetry and Pascal's identity simplify computation.",
      "Coefficients of (x+y)ⁿ are C(n,r), summing to 2ⁿ.",
      "The swap question decides the type before formulas.",
    ],
    glossary: [
      {
        term: "Permutation",
        termAr: "التبديل",
        definition: {
          ar: "ترتيب مرتب يهم فيه التسلسل.",
          en: "Ordered arrangement where sequence matters.",
        },
      },
      {
        term: "Combination",
        termAr: "التوفيق",
        definition: {
          ar: "اختيار لا يهم فيه الترتيب.",
          en: "Selection where order does not matter.",
        },
      },
      {
        term: "Factorial",
        termAr: "المضروب",
        definition: {
          ar: "n! حاصل ضرب الأعداد حتى n.",
          en: "n! product of numbers up to n.",
        },
      },
      {
        term: "Binomial coefficient",
        termAr: "معامل ذات الحدين",
        definition: {
          ar: "C(n,r) عدد اختيارات r من n.",
          en: "C(n,r), ways to choose r from n.",
        },
      },
      {
        term: "Pascal's triangle",
        termAr: "مثلث باسكال",
        definition: {
          ar: "صفوف معاملات ذات الحدين بهوية الجمع.",
          en: "Rows of binomial coefficients by the addition identity.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import math\nprint(math.perm(8, 3), math.comb(8, 3))",
    quiz: [
      {
        questionAr: "اختيار فريق من 5 لاعبين من 11 دون أدوار: النوع والعدد؟",
        questionEn:
          "Choosing a team of 5 from 11 without roles: type and count?",
        optionsAr: [
          "تبديل P(11,5)",
          "11⁵",
          "توفيق C(11,5)=462",
          "توفيق C(11,6) فقط بلا عدد",
        ],
        optionsEn: [
          "Permutation P(11,5)",
          "11⁵",
          "Combination C(11,5)=462",
          "Combination C(11,6) only",
        ],
        answer: 2,
        explanationAr: "لا أدوار فالترتيب لا يهم، وC(11,5)=462.",
        explanationEn: "No roles, order irrelevant, C(11,5)=462.",
      },
      {
        questionAr: "P(7,3) يساوي؟",
        questionEn: "P(7,3) equals?",
        optionsAr: ["35", "343", "5040", "210"],
        optionsEn: ["35", "343", "5040", "210"],
        answer: 3,
        explanationAr: "7×6×5=210.",
        explanationEn: "7×6×5=210.",
      },
      {
        questionAr: "C(9,7) باستخدام التناظر يساوي؟",
        questionEn: "C(9,7) by symmetry equals?",
        optionsAr: ["C(9,2)=36", "C(9,7)=72", "C(7,2)=21", "9×7=63"],
        optionsEn: ["C(9,2)=36", "C(9,7)=72", "C(7,2)=21", "9×7=63"],
        answer: 0,
        explanationAr: "اختيار 7 داخليين يعيّن خارجيين اثنين.",
        explanationEn: "Choosing 7 insiders fixes 2 outsiders.",
      },
      {
        questionAr: "معامل x²y³ في (x+y)⁵؟",
        questionEn: "Coefficient of x²y³ in (x+y)⁵?",
        optionsAr: ["5", "10", "20", "1"],
        optionsEn: ["5", "10", "20", "1"],
        answer: 1,
        explanationAr: "C(5,3)=10 طرق لاختيار عوامل y.",
        explanationEn: "C(5,3)=10 ways to choose y factors.",
      },
    ],
  },
];
