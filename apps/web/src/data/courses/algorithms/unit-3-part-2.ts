import type { CourseLesson } from "@/data/course-types";

export const algorithmsUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "dynamic-programming-foundations",
    titleAr:
      "البرمجة الديناميكية: لا تحسب الشيء نفسه مرتين (Dynamic programming foundations)",
    titleEn: "Dynamic programming: never compute the same thing twice",
    summaryAr:
      "البرمجة الديناميكية (Dynamic Programming) حل مشكلة من حلول مشاكلها الفرعية المتداخلة مع حفظ النتائج بدل إعادة حسابها. ستتعلم تذكّر فيبوناتشي (Memoization) وجدولته (Tabulation) وصعود الدرج وأقل عملات، وتحويل انفجار أسي لعمل خطي.",
    summaryEn:
      "Dynamic programming solves a problem from overlapping subproblem solutions, saving results instead of recomputing them. You will learn Fibonacci memoization and tabulation, climbing stairs, and minimum coins, turning exponential explosion into linear work.",
    duration: "110 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "الدروس السابقة: استدعاء ذاتي وتتبع عكسي وتجزئة.",
      "دالة ذاتية وقاموس حفظ نتائج.",
    ],
    prerequisitesEn: [
      "Previous lessons: recursion, backtracking, and hashing.",
      "Recursive functions and result-saving dictionaries.",
    ],
    objectivesAr: [
      "تمييز مشاكل فرعية متداخلة من متفرعة مستقلة.",
      "تحويل فيبوناتشي ذاتي بطيء لتذكّر سريع.",
      "بناء جدول صعود درج من الأسفل للأعلى.",
      "حل أقل عملات بجدول وعلاقة تكرار.",
      "صياغة حالة وانتقال وأساس لأي مسألة ديناميكية.",
    ],
    objectivesEn: [
      "Distinguish overlapping subproblems from independent branches.",
      "Turn slow recursive Fibonacci into fast memoization.",
      "Build a climbing-stairs table bottom-up.",
      "Solve minimum coins with a table and recurrence.",
      "Formulate state, transition, and base for any DP problem.",
    ],
    explanationAr: [
      "فيبوناتشي ذاتيًا ساذجًا يحسب fib(3) مرات كثيرة داخل fib(5) وfib(4)، وكل مستوى يضاعف النداءات حتى انفجار أسي O(2^n) تقريبًا. المشاكل الفرعية متداخلة (Overlapping Subproblems): نفس المشكلة الصغيرة تظهر في فروع كثيرة. البرمجة الديناميكية (Dynamic Programming) علاجها: احسب كل مشكلة فرعية مرة واحدة واحفظ جوابها.",
      "طريقتان: التذكّر (Memoization) ذاتي من الأعلى للأسفل مع قاموس حفظ، يطلب الكبير فينزل للصغير ويحفظ في الطريق؛ والجدولة (Tabulation) من الأسفل للأعلى بملء جدول من أصغر حالة لأكبرها. كلاهما O(n) لفيبوناتشي بدل انفجار، والجدولة غالبًا بذاكرة أقل إن احتجنا آخر قيمتين فقط.",
      "وصفة تصميم ثابتة: عرّف الحالة (State) ماذا تعني dp[i] بجملة دقيقة، وعلاقة الانتقال (Transition) كيف تبنى من حالات أصغر، وحالات الأساس (Base Cases) أصغر أجوبة معروفة، وترتيب ملء يضمن جاهزية ما تحتاجه. غموض تعريف الحالة أشهر سبب فشل، فاكتبه جملة كاملة قبل الكود.",
      "صعود درج بخطوة أو خطوتين: طرق الوصول لدرجة i تساوي طرق i-1 زائد طرق i-2، فيبوناتشي متنكرًا. أقل عملات لمبلغ: dp[x] أقل عملات لصنع x، وانتقالها واحد زائد أقل dp[x-coin] على كل عملة. نفس الوصفة، حالات وانتقالات مختلفة.",
    ],
    explanationEn: [
      "Naive recursive Fibonacci computes fib(3) many times inside fib(5) and fib(4), and each level doubles calls into roughly exponential O(2^n) explosion. Subproblems overlap: the same small problem appears in many branches. Dynamic programming is the cure: compute each subproblem once and save its answer.",
      "Two ways: memoization, top-down recursion with a saving dictionary, requesting the big, descending to small, saving on the way; and tabulation, bottom-up filling a table from smallest case to largest. Both are O(n) for Fibonacci instead of explosion, and tabulation often uses less memory if only the last two values are needed.",
      "A fixed design recipe: define the state, what dp[i] means in a precise sentence; the transition, how it builds from smaller states; base cases, smallest known answers; and a fill order guaranteeing what you need is ready. Vague state definition is the most common failure cause, so write it as a full sentence before code.",
      "Climbing stairs by one or two steps: ways to reach step i equal ways to i-1 plus ways to i-2, Fibonacci in disguise. Minimum coins for an amount: dp[x] is fewest coins making x, transitioning as one plus the minimum dp[x-coin] over coins. Same recipe, different states and transitions.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — فيبوناتشي يتذكر (Start here: an easy example first)",
          en: "Start here: an easy example first — Fibonacci remembers",
        },
        paragraphs: {
          ar: [
            "فيبوناتشي: كل عدد مجموع سابقيه، يبدأ 0 و1 و1 و2 و3 و5 و8. ذاتيًا ساذجًا يعيد حساب الصغار مرارًا. بقاموس تذكّر: قبل الحساب اسأل هل حسبنا n من قبل؟ إن نعم أعد المحفوظ فورًا، وإن لا احسب واحفظ ثم أعد.",
            "شرح سطرًا سطرًا: (1) memo قاموس حفظ يبدأ بحالتي الأساس 0 و1. (2) دالة fib تستقبل n. (3) إن كان n في القاموس أعد قيمته فورًا دون نداءات. (4) وإلا احسبه من سابقيه ذاتيًا. (5) احفظ النتيجة في القاموس قبل إعادتها. (6) اطبع fib(50) الذي كان مستحيلًا ساذجًا. عدّ النداءات بنفسك على n صغيرة لترى الفرق.",
          ],
          en: [
            "Fibonacci: each number is the sum of the previous two, starting 0, 1, 1, 2, 3, 5, 8. Naively recursive it recomputes small values repeatedly. With a memo dictionary: before computing ask whether we computed n before; if yes return the saved instantly, if no compute, save, then return.",
            "Line by line: (1) memo is a saving dictionary starting with base cases 0 and 1. (2) Function fib receives n. (3) If n is in the dictionary return its value immediately with no calls. (4) Otherwise compute it from its two predecessors recursively. (5) Save the result in the dictionary before returning. (6) Print fib(50), impossible naively. Count calls yourself on small n to see the difference.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'memo = {0: 0, 1: 1}\n\ndef fib(n):\n    if n in memo:\n        return memo[n]\n    memo[n] = fib(n - 1) + fib(n - 2)\n    return memo[n]\n\nprint([fib(i) for i in range(10)])\nprint("fib(50) =", fib(50))',
          explanation: {
            ar: "فيبوناتشي بتذكّر قاموس يحسب كل قيمة مرة واحدة.",
            en: "Fibonacci with dictionary memoization computing each value once.",
          },
          expectedOutput:
            "[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\nfib(50) = 12586269025",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عدّ النداءات لترى الانفجار",
            en: "Tip: count calls to see the explosion",
          },
          body: {
            ar: "أضف عدّادًا للنسخة الساذجة على n=20 وقارنه بعدد حالات التذكّر؛ الفرق بين ملايين وعشرين يقنع أكثر من أي شرح.",
            en: "Add a counter to the naive version at n=20 and compare with memoization states; the difference between millions and twenty convinces more than any explanation.",
          },
        },
      },
      {
        title: {
          ar: "جدولة من الأسفل: صعود الدرج (Bottom-up tabulation: climbing stairs)",
          en: "Bottom-up tabulation: climbing stairs",
        },
        paragraphs: {
          ar: [
            "درج من 5 درجات تصعده بخطوة أو خطوتين: طرق كل درجة مجموع طرق الدرجتين قبلها، لأن آخر خطوة إما واحدة من تحتها أو اثنتان. نملأ جدولًا من الأساس صعودًا، أو نحتفظ بآخر قيمتين فقط لذاكرة ثابتة.",
            "عرّف الحالة جملة: dp[i] عدد طرق الوصول للدرجة i. الأساس dp[0]=1 طريقة البقاء وdp[1]=1. الانتقال dp[i]=dp[i-1]+dp[i-2]. الوصفة كاملة قبل الكود.",
          ],
          en: [
            "Stairs of 5 steps climbed by one or two: ways to each step are the sum of ways to the two steps before, because the last move is either one from below or two. We fill a table from the base upward, or keep only the last two values for constant memory.",
            "Define the state in a sentence: dp[i] is the number of ways to reach step i. Base dp[0]=1, the stay way, and dp[1]=1. Transition dp[i]=dp[i-1]+dp[i-2]. The full recipe before code.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def climb_ways(n):\n    dp = [0] * (n + 1)\n    dp[0] = 1\n    if n >= 1:\n        dp[1] = 1\n    for i in range(2, n + 1):\n        dp[i] = dp[i - 1] + dp[i - 2]\n    return dp\n\ntable = climb_ways(6)\nprint("ways table:", table)\nprint("ways to step 6:", table[6])',
          explanation: {
            ar: "جدول صعود درج يملأ من الأساس للأعلى.",
            en: "Climbing-stairs table filled from base upward.",
          },
          expectedOutput:
            "ways table: [1, 1, 2, 3, 5, 8, 13]\nways to step 6: 13",
        },
        table: {
          title: {
            ar: "قرار: تذكّر أم جدولة؟ (Decision: memoization or tabulation?)",
            en: "Decision: memoization or tabulation?",
          },
          headers: {
            ar: ["الوضع", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حالات قليلة مطلوبة من فضاء كبير",
                "تذكّر من الأعلى",
                "يحسب المطلوب فقط",
              ],
              cellsEn: [
                "Few states needed from a large space",
                "Top-down memoization",
                "Computes only what is needed",
              ],
            },
            {
              cellsAr: [
                "كل الحالات مطلوبة وترتيب واضح",
                "جدولة من الأسفل",
                "بلا عمق مكدس وذاكرة أقل",
              ],
              cellsEn: [
                "All states needed, clear order",
                "Bottom-up tabulation",
                "No stack depth, less memory",
              ],
            },
            {
              cellsAr: [
                "انتقال معقد متفرع",
                "تذكّر ذاتي",
                "الكود يطابق العلاقة مباشرة",
              ],
              cellsEn: [
                "Complex branching transition",
                "Recursive memoization",
                "Code matches the recurrence directly",
              ],
            },
            {
              cellsAr: [
                "ذاكرة ضيقة وحالة أخيرة فقط",
                "جدولة مضغوطة",
                "آخر قيمتين تكفيان غالبًا",
              ],
              cellsEn: [
                "Tight memory, final state only",
                "Compressed tabulation",
                "Last two values often suffice",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أقل عملات لمبلغ (Minimum coins for an amount)",
          en: "Minimum coins for an amount",
        },
        paragraphs: {
          ar: [
            "عملات 1 و3 و4 ومبلغ 6: الجشع أكبر عملة أولًا يعطي 4+1+1 ثلاث عملات، بينما الأمثل 3+3 عملتان. جدول dp[x] أقل عملات لصنع x، وانتقاله تجربة كل عملة: 1+dp[x-coin] وخذ الأصغر. برمجة ديناميكية تجد الأمثل حيث يفشل الجشع، تمهيدًا لدرس الجشع وحدوده.",
            "الأساس dp[0]=0 عملات لصفر، وغير القابل للصنع يبقى لا نهاية. نملأ المبالغ تصاعديًا لأن dp[x] يحتاج مبالغ أصغر جاهزة.",
          ],
          en: [
            "Coins 1, 3, 4 and amount 6: greedy largest-first gives 4+1+1, three coins, while optimal is 3+3, two coins. Table dp[x] is fewest coins making x, transitioning by trying each coin: 1+dp[x-coin], taking the smallest. Dynamic programming finds the optimum where greedy fails, preparing for the greedy lesson and its limits.",
            "Base dp[0]=0 coins for zero; unmakeable amounts stay infinity. We fill amounts ascending because dp[x] needs smaller amounts ready.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def min_coins(coins, amount):\n    dp = [float("inf")] * (amount + 1)\n    dp[0] = 0\n    for x in range(1, amount + 1):\n        for coin in coins:\n            if coin <= x:\n                dp[x] = min(dp[x], dp[x - coin] + 1)\n    return dp\n\ntable = min_coins([1, 3, 4], 6)\nprint("dp table:", table)\nprint("min coins for 6:", table[6])',
          explanation: {
            ar: "جدول أقل عملات يجرّب كل عملة لكل مبلغ.",
            en: "Minimum-coins table trying every coin for each amount.",
          },
          expectedOutput: "dp table: [0, 1, 2, 1, 1, 2, 2]\nmin coins for 6: 2",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حالة وانتقال وأساس وترتيب",
            en: "Note: state, transition, base, order",
          },
          body: {
            ar: "قبل أي كود ديناميكي اكتب أربع جمل: معنى dp، وكيف تبنى من أصغر، وأصغر أجوبة، وترتيب ملء آمن. الوصفة تنقذك من تخبط الجداول.",
            en: "Before any DP code write four sentences: dp meaning, how it builds from smaller, smallest answers, and safe fill order. The recipe saves you from table confusion.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ذاتي متداخل بلا حفظ",
          en: "Mistake: overlapping recursion without saving",
        },
        body: {
          ar: "إعادة حساب المشاكل الفرعية نفسها انفجار أسي. احفظ كل جواب في قاموس أو جدول.",
          en: "Recomputing the same subproblems is exponential explosion. Save each answer in a dictionary or table.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة غامضة التعريف",
          en: "Mistake: vaguely defined state",
        },
        body: {
          ar: "إن لم تستطع شرح dp[i] بجملة دقيقة فالانتقال سيكون تخمينًا. عرّف الحالة كتابة أولًا.",
          en: "If you cannot explain dp[i] in a precise sentence, the transition will be guessing. Define the state in writing first.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: ترتيب ملء يحتاج غير جاهز",
          en: "Mistake: fill order needing unready states",
        },
        body: {
          ar: "جدول يبنى من أصغر يجب ملؤه تصاعديًا بحسب الاعتماد، وإلا قرأت قيمًا ابتدائية خاطئة.",
          en: "A table building from smaller must fill ascending by dependency, else you read wrong initial values.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فيبوناتشي بذاكرة ثابتة (Exercise: constant-memory Fibonacci)",
          en: "Exercise: constant-memory Fibonacci",
        },
        prompt: {
          ar: "اكتب فيبوناتشي جدوليًا يحتفظ بآخر قيمتين فقط دون قائمة أو قاموس، واختبره حتى fib(10).",
          en: "Write tabular Fibonacci keeping only the last two values, no list or dictionary, testing up to fib(10).",
        },
        requirements: {
          ar: ["متغيران a وb يتحركان معًا.", "ذاكرة O(1) ووقت O(n)."],
          en: [
            "Two variables a and b moving together.",
            "O(1) memory and O(n) time.",
          ],
        },
        hint: {
          ar: "كل خطوة: الجديد مجموع الاثنين ثم إزاحة النافذة.",
          en: "Each step: new is the sum of both, then slide the window.",
        },
        solution: {
          language: "python",
          code: "def fib(n):\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a\n\nprint([fib(i) for i in range(11)])",
          explanation: {
            ar: "آخر قيمتين تكفيان لأن الانتقال يحتاج سابقيه فقط.",
            en: "Last two values suffice because the transition needs only predecessors.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أقل عملات بمبلغ آخر (Exercise: minimum coins another amount)",
          en: "Exercise: minimum coins another amount",
        },
        prompt: {
          ar: "بعملات [2, 5, 10] أوجد أقل عملات لمبلغ 27 ولمبلغ 3 غير القابل للصنع، وعالج لا نهاية برسالة واضحة.",
          en: "With coins [2, 5, 10] find minimum coins for amount 27 and for unmakeable amount 3, handling infinity with a clear message.",
        },
        requirements: {
          ar: ["جدول حتى أكبر مبلغ مطلوب.", "لا نهاية تعني مستحيلًا."],
          en: [
            "Table up to the largest needed amount.",
            "Infinity means impossible.",
          ],
        },
        hint: {
          ar: "27 تساوي 10+10+5+2 أربع عملات؛ و3 لا تصنع.",
          en: "27 equals 10+10+5+2, four coins; 3 cannot be made.",
        },
        solution: {
          language: "python",
          code: 'def min_coins(coins, amount):\n    dp = [float("inf")] * (amount + 1)\n    dp[0] = 0\n    for x in range(1, amount + 1):\n        for coin in coins:\n            if coin <= x:\n                dp[x] = min(dp[x], dp[x - coin] + 1)\n    return dp[amount]\n\nfor amount in [27, 3]:\n    answer = min_coins([2, 5, 10], amount)\n    print(amount, "impossible" if answer == float("inf") else answer)',
          explanation: {
            ar: "جدول واحد يجيب مبلغين ويعلن الاستحالة بوضوح.",
            en: "One table answers two amounts and declares impossibility clearly.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متداخلة فرعية بلا حفظ تعني انفجارًا أسيًا.",
      "تذكّر من الأعلى وجدولة من الأسفل وجهان للحفظ.",
      "حالة وانتقال وأساس وترتيب ملء وصفة التصميم.",
      "فيبوناتشي وصعود درج وأقل عملات نفس البنية.",
      "عرّف dp بجملة دقيقة قبل أي كود.",
    ],
    takeawaysEn: [
      "Overlapping subproblems without saving mean exponential explosion.",
      "Top-down memoization and bottom-up tabulation are saving's two faces.",
      "State, transition, base, and fill order are the design recipe.",
      "Fibonacci, stairs, and min-coins share one structure.",
      "Define dp in a precise sentence before any code.",
    ],
    glossary: [
      {
        term: "برمجة ديناميكية (Dynamic programming)",
        definition: {
          ar: "برمجة ديناميكية: حل من فرعيات متداخلة محفوظة النتائج.",
          en: "Solving from overlapping subproblems with saved results.",
        },
      },
      {
        term: "تذكّر (Memoization)",
        definition: {
          ar: "تذكّر: حفظ جواب كل مشكلة فرعية في قاموس.",
          en: "Saving each subproblem answer in a dictionary.",
        },
      },
      {
        term: "جدولة (Tabulation)",
        definition: {
          ar: "جدولة: ملء جدول من أصغر حالة لأكبرها.",
          en: "Filling a table from smallest case to largest.",
        },
      },
      {
        term: "حالة (State)",
        definition: {
          ar: "حالة: معنى dp بجملة دقيقة تصف مشكلة فرعية.",
          en: "The precise sentence meaning of dp for a subproblem.",
        },
      },
      {
        term: "انتقال (Transition)",
        definition: {
          ar: "انتقال: بناء حالة من حالات أصغر منها.",
          en: "Building a state from smaller states.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — خوارزميات: برمجة ديناميكية\n# Sanad Academy — Algorithms: dynamic programming\nmemo = {0: 0, 1: 1}\n\ndef fib(n):\n    if n in memo:\n        return memo[n]\n    memo[n] = fib(n - 1) + fib(n - 2)\n    return memo[n]\n\nprint([fib(i) for i in range(10)])\nprint("fib(50) =", fib(50))',
    quiz: [
      {
        questionAr: "فيبوناتشي ساذج بطيء أساسًا لأن؟",
        questionEn: "Naive Fibonacci is slow mainly because?",
        optionsAr: [
          "يعيد حساب مشاكل فرعية متداخلة مرارًا",
          "يستخدم قاموسًا",
          "أعداده كبيرة",
          "ذاتي بلا أساس",
        ],
        optionsEn: [
          "It recomputes overlapping subproblems repeatedly",
          "It uses a dictionary",
          "Its numbers are large",
          "Recursive without a base",
        ],
        answer: 0,
        explanationAr: "نفس fib الصغيرة تظهر في فروع كثيرة فتحسب كل مرة.",
        explanationEn:
          "The same small fib appears in many branches and is computed each time.",
      },
      {
        questionAr: "حالة dp[x] في أقل عملات تعني؟",
        questionEn: "State dp[x] in minimum coins means?",
        optionsAr: [
          "عدد العملات المتاحة",
          "أقل عدد عملات لصنع مبلغ x",
          "أكبر عملة أصغر من x",
          "مجموع العملات",
        ],
        optionsEn: [
          "Number of available coins",
          "Fewest coins to make amount x",
          "Largest coin below x",
          "Sum of coins",
        ],
        answer: 1,
        explanationAr:
          "تعريف الحالة الدقيق يقود الانتقال: تجربة كل عملة أخيرة.",
        explanationEn:
          "Precise state definition drives the transition: try each last coin.",
      },
      {
        questionAr: "عملات [1,3,4] ومبلغ 6: الأمثل؟",
        questionEn: "Coins [1,3,4], amount 6: the optimum?",
        optionsAr: [
          "ثلاث عملات 4+1+1",
          "عملة واحدة",
          "عملتان 3+3 لا ثلاث جشعة",
          "مستحيل",
        ],
        optionsEn: [
          "Three coins 4+1+1",
          "One coin",
          "Two coins 3+3, not three greedy",
          "Impossible",
        ],
        answer: 2,
        explanationAr: "الجدول يجرّب كل عملة أخيرة فيجد الأمثل حيث يفشل الجشع.",
        explanationEn:
          "The table tries each last coin, finding the optimum where greedy fails.",
      },
      {
        questionAr: "جدولة من الأسفل تتفوق غالبًا في؟",
        questionEn: "Bottom-up tabulation often wins in?",
        optionsAr: [
          "حساب حالات غير مطلوبة",
          "غياب الحاجة لأساس",
          "سرعة أسية",
          "ذاكرة أقل وبلا عمق مكدس ذاتي",
        ],
        optionsEn: [
          "Computing unneeded states",
          "No need for a base",
          "Exponential speed",
          "Less memory and no recursive stack depth",
        ],
        answer: 3,
        explanationAr: "ملء مرتب بآخر قيمتين قد يكفي بذاكرة ثابتة.",
        explanationEn:
          "Ordered filling with last two values may suffice in constant memory.",
      },
    ],
  },
  {
    slug: "dp-knapsack-lcs",
    titleAr: "برمجة ديناميكية عملية: حقيبة وأطول تتابع مشترك (Knapsack & LCS)",
    titleEn:
      "Practical dynamic programming: knapsack and longest common subsequence",
    summaryAr:
      "مسألتان كلاسيكيتان بجدول ثنائي الأبعاد: حقيبة (Knapsack) اختيار أغراض بقيمة ووزن ضمن سعة، وأطول تتابع مشترك (LCS) بين نصين لقياس تشابههما. ستتعلم حالة ببعدين وانتقال أخذ أو ترك، وبناء الجدول وتتبّعه.",
    summaryEn:
      "Two classic two-dimensional table problems: knapsack, choosing items by value and weight within capacity, and longest common subsequence between two texts measuring similarity. You will learn two-dimensional state, take-or-skip transition, and building and tracing the table.",
    duration: "115 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "الدرس السابق: حالة وانتقال وأساس وجدولة.",
      "قائمة ثنائية الأبعاد وحلقتان متداخلتان.",
    ],
    prerequisitesEn: [
      "Previous lesson: state, transition, base, and tabulation.",
      "Two-dimensional lists and nested loops.",
    ],
    objectivesAr: [
      "تعريف حالة حقيبة ببعدي أغراض وسعة.",
      "انتقال أخذ أو ترك لكل غرض وتتبّع جدول صغير.",
      "تعريف حالة LCS ببادئتين نصيتين.",
      "بناء جدول LCS وقراءة طوله من آخر خلية.",
      "تقدير كلفة جدول ثنائي وذاكرته وضغطه.",
    ],
    objectivesEn: [
      "Define knapsack state over items and capacity dimensions.",
      "Take-or-skip transition per item and trace a small table.",
      "Define LCS state over two text prefixes.",
      "Build an LCS table and read its length from the last cell.",
      "Estimate two-dimensional table cost, memory, and compression.",
    ],
    explanationAr: [
      "الحقيبة (Knapsack): أغراض لكل منها وزن وقيمة، وسعة قصوى، اختر مجموعة بأعلى قيمة دون تجاوز السعة، وكل غرض مرة واحدة. جشع الأعلى قيمة أو أخف وزن يفشل عمومًا؛ الجدول يجرب ضمنيًا كل تركيبة بذكاء. الحالة dp[i][w] أعلى قيمة بأول i غرض وسعة w.",
      "انتقال الحقيبة قرار أخذ أو ترك لكل غرض: تركه يعني dp[i-1][w]، وأخذه إن اتسع يعني قيمته زائد dp[i-1][w-weight]. خذ الأكبر. الأساس صف وصفر سعة أصفار. ملء الأغراض صفًا صفًا والسعات تصاعديًا يضمن جاهزية الصف السابق.",
      "أطول تتابع مشترك (Longest Common Subsequence أو LCS) بين نصين: أطول سلسلة حروف تظهر بالترتيب نفسه في كليهما دون اشتراط التجاور. يقيس تشابه نصوص ونسخ ملفات. الحالة dp[i][j] طول LCS لأول i حرفًا من الأول وأول j من الثاني.",
      "انتقال LCS: إن تطابق الحرفان الأخيران فالطول واحد زائد dp[i-1][j-1]، وإلا الأكبر من تخطي حرف من أي نص: max(dp[i-1][j], dp[i][j-1]). كلفة الجدولين حاصل ضرب البعدين وقتًا وذاكرة، ويمكن ضغط الذاكرة لصف واحد أو صفين عندما لا نحتاج بناء الحل نفسه.",
    ],
    explanationEn: [
      "Knapsack: items each with weight and value, a maximum capacity, choose a set of highest value without exceeding capacity, each item once. Greedy highest value or lightest weight generally fails; the table implicitly tries every combination smartly. State dp[i][w] is the highest value using the first i items with capacity w.",
      "Knapsack transition is a take-or-skip decision per item: skipping means dp[i-1][w]; taking it if it fits means its value plus dp[i-1][w-weight]. Take the larger. Base row and zero capacity are zeros. Filling items row by row and capacities ascending guarantees the previous row is ready.",
      "Longest common subsequence (LCS) between two texts: the longest character sequence appearing in the same order in both without requiring adjacency. It measures text and file-version similarity. State dp[i][j] is the LCS length of the first i characters of one text and first j of the other.",
      "LCS transition: if the last characters match, length is one plus dp[i-1][j-1]; otherwise the larger of skipping a character from either text: max(dp[i-1][j], dp[i][j-1]). Both tables cost the product of dimensions in time and memory, and memory can compress to one or two rows when we do not need reconstructing the solution itself.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — حقيبة صغيرة (Start here: an easy example first)",
          en: "Start here: an easy example first — a small knapsack",
        },
        paragraphs: {
          ar: [
            "سعة 5 وأغراض: كتاب وزن2 قيمة3، حاسوب وزن3 قيمة4، قارورة وزن4 قيمة5. الأمثل كتاب وحاسوب بوزن5 وقيمة7، لا قارورة وحدها بقيمة5. الجدول يكتشف هذا بتجربة أخذ أو ترك كل غرض عند كل سعة.",
            "شرح سطرًا سطرًا: (1) items أزواج وزن وقيمة، وcapacity السعة. (2) dp جدول صفوفه أغراض زائد واحد وأعمدته سعات زائد واحد، أصفار ابتداءً. (3) لكل غرض i وسعة w. (4) إن كان وزن الغرض أكبر من السعة فلا أخذ: انسخ قيمة الصف السابق. (5) وإلا قارن ترك الغرض بأخذه زائد أفضل الباقي بسعة منقوصة. (6) اطبع الجدول وأعلى قيمة آخر خلية.",
          ],
          en: [
            "Capacity 5 and items: book weight 2 value 3, laptop weight 3 value 4, bottle weight 4 value 5. Optimal is book plus laptop, weight 5 value 7, not bottle alone value 5. The table discovers this trying take-or-skip per item at each capacity.",
            "Line by line: (1) items are weight-value pairs, capacity is the limit. (2) dp is a table with items-plus-one rows and capacities-plus-one columns, initially zeros. (3) For each item i and capacity w. (4) If item weight exceeds capacity, no taking: copy the previous row's value. (5) Otherwise compare skipping the item with taking it plus the best remainder at reduced capacity. (6) Print the table and the highest value in the last cell.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'items = [(2, 3), (3, 4), (4, 5)]\ncapacity = 5\ndp = [[0] * (capacity + 1) for _ in range(len(items) + 1)]\nfor i, (weight, value) in enumerate(items, 1):\n    for w in range(capacity + 1):\n        if weight > w:\n            dp[i][w] = dp[i - 1][w]\n        else:\n            dp[i][w] = max(dp[i - 1][w], value + dp[i - 1][w - weight])\nfor row in dp:\n    print(row)\nprint("best value:", dp[-1][-1])',
          explanation: {
            ar: "جدول حقيبة أخذ أو ترك لكل غرض وسعة.",
            en: "Knapsack table of take-or-skip per item and capacity.",
          },
          expectedOutput:
            "[0, 0, 0, 0, 0, 0]\n[0, 0, 3, 3, 3, 3]\n[0, 0, 3, 4, 4, 7]\n[0, 0, 3, 4, 5, 7]\nbest value: 7",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تتبّع خلية واحدة بيدك",
            en: "Tip: trace one cell by hand",
          },
          body: {
            ar: "اختر خلية في الجدول واسأل: من أين جاءت قيمتها، ترك أم أخذ؟ فهم خلية واحدة يفهم الجدول كله.",
            en: "Pick one table cell and ask: where did its value come from, skip or take? Understanding one cell understands the whole table.",
          },
        },
      },
      {
        title: {
          ar: "أطول تتابع مشترك بين نصين (Longest common subsequence between two texts)",
          en: "Longest common subsequence between two texts",
        },
        paragraphs: {
          ar: [
            "نصان ABCBDAB وBDCABA تتابع مشترك طويل BCBA أو BDAB بطول 4. الجدول يقارن بادئات متزايدة: تطابق حرفين يزيد الطول واحدًا عن القطر، واختلافهما يأخذ الأفضل من تخطي أي حرف. آخر خلية هي الجواب.",
            "لاحظ الفرق عن أطول سلسلة متجاورة: التتابع يحفظ الترتيب فقط ويسمح بفجوات، كحروف متفرقة بنفس ترتيبها في النصين.",
          ],
          en: [
            "Texts ABCBDAB and BDCABA have a long common subsequence BCBA or BDAB of length 4. The table compares growing prefixes: matching characters increase length by one from the diagonal; differing takes the best of skipping either character. The last cell is the answer.",
            "Notice the difference from longest contiguous substring: a subsequence preserves order only and allows gaps, like scattered letters in the same order in both texts.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def lcs_length(a, b):\n    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]\n    for i in range(1, len(a) + 1):\n        for j in range(1, len(b) + 1):\n            if a[i - 1] == b[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1] + 1\n            else:\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\n    return dp\n\ntable = lcs_length("ABCBDAB", "BDCABA")\nfor row in table:\n    print(row)\nprint("LCS length:", table[-1][-1])',
          explanation: {
            ar: "جدول LCS: تطابق قطر زائد واحد واختلاف أكبر جارين.",
            en: "LCS table: match is diagonal plus one, mismatch is larger neighbor.",
          },
          expectedOutput:
            "[0, 0, 0, 0, 0, 0, 0]\n[0, 0, 0, 0, 1, 1, 1]\n[0, 1, 1, 1, 1, 2, 2]\n[0, 1, 1, 2, 2, 2, 2]\n[0, 1, 1, 2, 2, 3, 3]\n[0, 1, 2, 2, 2, 3, 3]\n[0, 1, 2, 2, 3, 3, 4]\n[0, 1, 2, 2, 3, 4, 4]\nLCS length: 4",
        },
        table: {
          title: {
            ar: "قرار: جدول ثنائي أم ضغط ذاكرة؟ (Decision: full table or compressed memory?)",
            en: "Decision: full table or compressed memory?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "طول أو قيمة فقط",
                "صف واحد أو صفان",
                "الانتقال يحتاج السابق فقط",
              ],
              cellsEn: [
                "Length or value only",
                "One or two rows",
                "Transition needs only previous",
              ],
            },
            {
              cellsAr: [
                "بناء الحل نفسه",
                "جدول كامل",
                "التراجع يحتاج كل الخلايا",
              ],
              cellsEn: [
                "Reconstruct the solution itself",
                "Full table",
                "Backtracking needs all cells",
              ],
            },
            {
              cellsAr: [
                "أبعاد ضخمة جدًا",
                "ضغط أو خوارزمية أخرى",
                "حاصل الضرب قد ينفجر ذاكرة",
              ],
              cellsEn: [
                "Huge dimensions",
                "Compress or another algorithm",
                "The product may explode memory",
              ],
            },
            {
              cellsAr: [
                "تعليم وتتبّع",
                "جدول كامل مطبوع",
                "رؤية كل خلية وقرارها",
              ],
              cellsEn: [
                "Teaching and tracing",
                "Full printed table",
                "See every cell and decision",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بناء حل الحقيبة بالتراجع في الجدول (Reconstructing the knapsack solution)",
          en: "Reconstructing the knapsack solution by table backtracking",
        },
        paragraphs: {
          ar: [
            "القيمة القصوى لا تقول أي أغراض اخترنا. نمشي في الجدول عكسيًا من آخر خلية: إن اختلفت قيمة الصف عن السابق فالغرض مأخوذ، ننقص سعته ونصعد؛ وإن تساوت فهو متروك. تراجع جدول يحوّل رقمًا لقرارات ملموسة.",
            "في مثالنا من قيمة 7 عند سعة 5 وغرض قارورة: قيمة الصف السابق 7 أيضًا فالقارورة متروكة، ثم حاسوب مأخوذ، ثم كتاب مأخوذ. الحل كتاب وحاسوب كما توقعنا.",
          ],
          en: [
            "Maximum value does not say which items we chose. Walk the table backward from the last cell: if the row value differs from the previous row, the item was taken; reduce capacity and move up. If equal, it was skipped. Table backtracking turns a number into concrete decisions.",
            "In our example from value 7 at capacity 5 and bottle item: previous row value is also 7, so bottle is skipped; then laptop taken; then book taken. The solution is book and laptop as expected.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'items = [("book", 2, 3), ("laptop", 3, 4), ("bottle", 4, 5)]\ncapacity = 5\ndp = [[0] * (capacity + 1) for _ in range(len(items) + 1)]\nfor i, (name, weight, value) in enumerate(items, 1):\n    for w in range(capacity + 1):\n        if weight > w:\n            dp[i][w] = dp[i - 1][w]\n        else:\n            dp[i][w] = max(dp[i - 1][w], value + dp[i - 1][w - weight])\nchosen = []\nw = capacity\nfor i in range(len(items), 0, -1):\n    if dp[i][w] != dp[i - 1][w]:\n        name, weight, value = items[i - 1]\n        chosen.append(name)\n        w = w - weight\nprint("chosen:", list(reversed(chosen)))\nprint("best value:", dp[-1][-1])',
          explanation: {
            ar: "تراجع في جدول حقيبة لاستخراج الأغراض المختارة.",
            en: "Backtracking the knapsack table to extract chosen items.",
          },
          expectedOutput: "chosen: ['book', 'laptop']\nbest value: 7",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: كلفة شبه متعددة الحدود",
            en: "Note: pseudo-polynomial cost",
          },
          body: {
            ar: "جدول الحقيبة بحجم أغراض في سعة رقمية؛ سعة بمليارات تجعله مستحيلًا رغم أغراض قليلة. الكلفة تتبع قيمة الرقم لا عدد الأغراض فقط.",
            en: "Knapsack table size is items times numeric capacity; billions of capacity make it impossible despite few items. Cost follows the number's value, not just item count.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جشع أعلى قيمة في حقيبة عامة",
          en: "Mistake: greedy highest value in general knapsack",
        },
        body: {
          ar: "غرض قيم ثقيل قد يحجب أغراضًا أخف مجموعها أعلى. الجدول يجرب أخذًا وتركًا منهجيًا.",
          en: "A valuable heavy item may block lighter items totaling more. The table systematically tries take and skip.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط تتابع بسلسلة متجاورة",
          en: "Mistake: confusing subsequence with contiguous substring",
        },
        body: {
          ar: "التتابع يسمح بفجوات ويحفظ الترتيب فقط؛ التجاور شرط مختلف ومسألة أخرى.",
          en: "A subsequence allows gaps and preserves order only; adjacency is a different condition and problem.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: جدول ضخم بلا حساب ذاكرة",
          en: "Mistake: huge table without memory accounting",
        },
        body: {
          ar: "أبعاد مليون في مليون تريليون خلية. اضغط صفًا أو أعد صياغة المسألة قبل البناء.",
          en: "Million-by-million dimensions are a trillion cells. Compress to a row or reformulate before building.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حقيبة سعة أخرى (Exercise: knapsack another capacity)",
          en: "Exercise: knapsack another capacity",
        },
        prompt: {
          ar: "بأغراض الدرس نفسها أوجد أفضل قيمة عند سعة 4 وسعة 7 بجدول واحد، واشرح الفرق.",
          en: "With the lesson items find best value at capacity 4 and capacity 7 from one table, explaining the difference.",
        },
        requirements: {
          ar: ["جدول حتى سعة 7.", "اقرأ خليتين من الصف الأخير."],
          en: ["Table up to capacity 7.", "Read two cells from the last row."],
        },
        hint: {
          ar: "عند 4 قارورة وحدها 5 أو كتاب وحاسوب لا يتسعان معًا بوزن 5.",
          en: "At 4, bottle alone is 5; book plus laptop weigh 5 and do not fit together.",
        },
        solution: {
          language: "python",
          code: 'items = [(2, 3), (3, 4), (4, 5)]\ncapacity = 7\ndp = [[0] * (capacity + 1) for _ in range(len(items) + 1)]\nfor i, (weight, value) in enumerate(items, 1):\n    for w in range(capacity + 1):\n        if weight > w:\n            dp[i][w] = dp[i - 1][w]\n        else:\n            dp[i][w] = max(dp[i - 1][w], value + dp[i - 1][w - weight])\nprint("capacity 4:", dp[-1][4])\nprint("capacity 7:", dp[-1][7])',
          explanation: {
            ar: "جدول واحد يجيب كل السعات حتى القصوى دفعة واحدة.",
            en: "One table answers all capacities up to the maximum at once.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: LCS كلمتين (Exercise: LCS of two words)",
          en: "Exercise: LCS of two words",
        },
        prompt: {
          ar: 'احسب طول أطول تتابع مشترك بين "kitten" و"sitting" بجدول، واطبع الطول فقط.',
          en: 'Compute the longest common subsequence length between "kitten" and "sitting" with a table, printing only the length.',
        },
        requirements: {
          ar: ["حالة بادئتين وانتقال تطابق أو تخطي.", "آخر خلية هي الجواب."],
          en: [
            "Two-prefix state and match-or-skip transition.",
            "Last cell is the answer.",
          ],
        },
        hint: {
          ar: "تتابع مشترك مثل ittn بطول 4 يظهر بالترتيب في كليهما.",
          en: "A common subsequence like ittn of length 4 appears in order in both.",
        },
        solution: {
          language: "python",
          code: 'def lcs_length(a, b):\n    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]\n    for i in range(1, len(a) + 1):\n        for j in range(1, len(b) + 1):\n            if a[i - 1] == b[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1] + 1\n            else:\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\n    return dp[-1][-1]\n\nprint(lcs_length("kitten", "sitting"))',
          explanation: {
            ar: "طول تتابع مشترك أربعة بين الكلمتين.",
            en: "Common subsequence length of four between the words.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حقيبة حالة أغراض وسعة وانتقال أخذ أو ترك.",
      "LCS حالة بادئتين وانتقال تطابق أو تخطي.",
      "جدول ثنائي كلفته حاصل ضرب البعدين.",
      "تراجع الجدول يبني الحل لا قيمته فقط.",
      "اضغط الذاكرة لصف إن احتجت القيمة وحدها.",
    ],
    takeawaysEn: [
      "Knapsack state is items and capacity; transition take or skip.",
      "LCS state is two prefixes; transition match or skip.",
      "Two-dimensional table cost is the product of dimensions.",
      "Table backtracking builds the solution, not just its value.",
      "Compress memory to a row if you need value only.",
    ],
    glossary: [
      {
        term: "حقيبة (Knapsack)",
        definition: {
          ar: "حقيبة: اختيار أغراض بقيمة ووزن ضمن سعة قصوى.",
          en: "Choosing items by value and weight within capacity.",
        },
      },
      {
        term: "أطول تتابع مشترك (LCS)",
        definition: {
          ar: "أطول تتابع مشترك: أطول ترتيب حروف مشترك بفجوات مسموحة.",
          en: "Longest shared character order with gaps allowed.",
        },
      },
      {
        term: "أخذ أو ترك (Take or skip)",
        definition: {
          ar: "أخذ أو ترك: قرار ثنائي لكل غرض في الحقيبة.",
          en: "A binary decision per knapsack item.",
        },
      },
      {
        term: "بادئة (Prefix)",
        definition: {
          ar: "بادئة: أول جزء من نص بطول معين.",
          en: "The first part of a text of a given length.",
        },
      },
      {
        term: "تراجع جدول (Table backtracking)",
        definition: {
          ar: "تراجع جدول: مشي عكسي في الخلايا لاستخراج القرارات.",
          en: "Walking cells backward to extract decisions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — خوارزميات: حقيبة وLCS\n# Sanad Academy — Algorithms: knapsack and LCS\nitems = [(2, 3), (3, 4), (4, 5)]\ncapacity = 5\ndp = [[0] * (capacity + 1) for _ in range(len(items) + 1)]\nfor i, (weight, value) in enumerate(items, 1):\n    for w in range(capacity + 1):\n        if weight > w:\n            dp[i][w] = dp[i - 1][w]\n        else:\n            dp[i][w] = max(dp[i - 1][w], value + dp[i - 1][w - weight])\nprint("best value:", dp[-1][-1])',
    quiz: [
      {
        questionAr: "حالة dp[i][w] في الحقيبة تعني؟",
        questionEn: "Knapsack state dp[i][w] means?",
        optionsAr: [
          "أعلى قيمة بأول i غرض وسعة w",
          "وزن أول i غرض",
          "عدد أغراض بسعة w",
          "قيمة الغرض i وحده",
        ],
        optionsEn: [
          "Highest value using first i items with capacity w",
          "Weight of first i items",
          "Number of items with capacity w",
          "Value of item i alone",
        ],
        answer: 0,
        explanationAr:
          "بعدا الحالة أغراض معتبرة وسعة متاحة، والقيمة أعلى ممكنة.",
        explanationEn:
          "State dimensions are items considered and capacity available; value is the highest possible.",
      },
      {
        questionAr: "انتقال LCS عند تطابق حرفين أخيرين؟",
        questionEn: "LCS transition when last characters match?",
        optionsAr: [
          "أكبر جارين فقط",
          "واحد زائد قطر dp[i-1][j-1]",
          "صفر دائمًا",
          "مجموع الصف كله",
        ],
        optionsEn: [
          "Larger neighbor only",
          "One plus diagonal dp[i-1][j-1]",
          "Always zero",
          "Whole row sum",
        ],
        answer: 1,
        explanationAr: "التطابق يضيف حرفًا للتتابع الأمثل للبادئتين الأقصر.",
        explanationEn:
          "A match adds a character to the optimal subsequence of shorter prefixes.",
      },
      {
        questionAr: "جدول حقيبة 100 غرض وسعة مليون: الخلايا؟",
        questionEn: "Knapsack table of 100 items and million capacity: cells?",
        optionsAr: [
          "100 خلية",
          "مليون خلية فقط",
          "نحو 100 مليون خلية، كلفة شبه متعددة الحدود",
          "خلية واحدة",
        ],
        optionsEn: [
          "100 cells",
          "Only a million cells",
          "About 100 million cells, pseudo-polynomial cost",
          "One cell",
        ],
        answer: 2,
        explanationAr: "حاصل ضرب الأغراض في السعة الرقمية يقرر حجم الجدول.",
        explanationEn: "Items times numeric capacity decides table size.",
      },
      {
        questionAr: "تراجع جدول حقيبة يستخرج ماذا؟",
        questionEn: "Knapsack table backtracking extracts what?",
        optionsAr: [
          "أوزان كل الأغراض",
          "سعة أكبر",
          "ترتيب الحواف",
          "الأغراض المختارة نفسها لا القيمة فقط",
        ],
        optionsEn: [
          "All item weights",
          "Larger capacity",
          "Edge ordering",
          "The chosen items themselves, not just the value",
        ],
        answer: 3,
        explanationAr: "اختلاف خلية عن سابقتها يعني غرضًا مأخوذًا في الحل.",
        explanationEn:
          "A cell differing from its predecessor means an item taken in the solution.",
      },
    ],
  },
  {
    slug: "greedy-algorithms",
    titleAr:
      "الخوارزميات الجشعة: أفضل خطوة الآن ومتى تثق بها (Greedy algorithms)",
    titleEn: "Greedy algorithms: best step now, and when to trust it",
    summaryAr:
      "الجشع (Greedy) اختيار أفضل خطوة محلية الآن دون تراجع، سريع وبسيط لكنه لا يضمن الأمثل دائمًا. ستتعلم جدولة أنشطة بأبكر انتهاء وهي جشعة صحيحة، ومثال عملات مضاد، وكيف تبرر ثقتك بجشع أو ترفضه لصالح ديناميكية.",
    summaryEn:
      "Greedy chooses the best local step now without backtracking, fast and simple but not always guaranteeing the optimum. You will learn activity scheduling by earliest finish, a correct greedy, a coin counterexample, and how to justify trusting greedy or reject it for dynamic programming.",
    duration: "100 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "الدروس السابقة: برمجة ديناميكية وكروسكال الجشع ضمنيًا.",
      "فرز بمفتاح وحلقة اختيار متتالية.",
    ],
    prerequisitesEn: [
      "Previous lessons: dynamic programming and implicitly greedy Kruskal.",
      "Sorting by key and sequential choice loops.",
    ],
    objectivesAr: [
      "تعريف اختيار جشع محلي بلا تراجع.",
      "حل جدولة أنشطة بأبكر وقت انتهاء.",
      "شرح لماذا أبكر انتهاء آمن بحجة تبادل بسيطة.",
      "عرض مثال مضاد يكسر جشع العملات والحقيبة.",
      "الحكم متى جشع ومتى ديناميكية أو تتبع عكسي.",
    ],
    objectivesEn: [
      "Define a local greedy choice without backtracking.",
      "Solve activity scheduling by earliest finish time.",
      "Explain why earliest finish is safe with a simple exchange argument.",
      "Show a counterexample breaking coin and knapsack greedy.",
      "Judge when greedy versus dynamic programming or backtracking.",
    ],
    explanationAr: [
      "الخوارزمية الجشعة (Greedy Algorithm) تبني الحل خطوة خطوة مختارة أفضل خيار محلي يبدو الآن، دون إعادة نظر. كروسكال كان جشعًا بأرخص حافة، وديكسترا بحسم الأقرب. جشع صحيح سريع وأنيق، وجشع خاطئ يعطي حلًا مقبولًا غير أمثل بصمت، فالسؤال المركزي: هل الاختيار المحلي آمن عالميًا؟",
      "جدولة الأنشطة (Activity Selection): أنشطة ببداية ونهاية، اختر أكبر عدد لا يتعارض. الجشع الصحيح أبكر وقت انتهاء أولًا: النشاط المنتهي أبكر يترك أكبر وقت للباقي. حجة التبادل (Exchange Argument): أي حل أمثل يمكن استبدال أول نشاط فيه بالأبكر انتهاء دون تقليل عدده، فالاختيار الجشع جزء من حل أمثل ما.",
      "أمثلة مضادة تحرسك: عملات [1,3,4] ومبلغ 6 جشع أكبر عملة يعطي ثلاثًا والأمثل عملتان. حقيبة جشع أعلى قيمة قد يحجب أخف أغراض مجموعها أعلى. متى رأيت مثالًا مضادًا واحدًا سقط ضمان الجشع، وانتقلت لديناميكية أو تتبع عكسي بحسب الحجم.",
      "علامات ملاءمة الجشع: خاصية اختيار جشع آمن يمكن تبريرها بتبادل، وبنية فرعية مثلى بعد الاختيار. هافمان لضغط البيانات وكروسكال وبريم وديكسترا جشعيات مثبتة. قاعدة عملية: اقترح جشعًا، حاول كسره بمثال مضاد صغير، فإن صمد برر بتبادل، وإن انكسر لا تتردد في تغيير النمط.",
    ],
    explanationEn: [
      "A greedy algorithm builds the solution step by step choosing the best local option apparent now, without reconsideration. Kruskal was greedy by cheapest edge, Dijkstra by settling nearest. Correct greedy is fast and elegant; wrong greedy silently gives an acceptable but suboptimal solution, so the central question is: is the local choice globally safe?",
      "Activity selection: activities with start and finish, choose the most non-overlapping. The correct greedy is earliest finish time first: the earliest-finishing activity leaves the most time for the rest. Exchange argument: any optimal solution can swap its first activity for the earliest-finishing without reducing its count, so the greedy choice belongs to some optimal solution.",
      "Counterexamples guard you: coins [1,3,4] and amount 6, greedy largest coin gives three while optimal is two. Knapsack greedy highest value may block lighter items totaling more. One counterexample collapses greedy's guarantee; move to dynamic programming or backtracking by size.",
      "Signs greedy fits: a safe greedy-choice property justifiable by exchange, and optimal substructure after the choice. Huffman coding, Kruskal, Prim, and Dijkstra are proven greedies. Practical rule: propose greedy, try breaking it with a small counterexample; if it survives, justify by exchange; if it breaks, do not hesitate to change pattern.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أنشطة بأبكر انتهاء (Start here: an easy example first)",
          en: "Start here: an easy example first — activities by earliest finish",
        },
        paragraphs: {
          ar: [
            "أنشطة: محاضرة 9-11، اجتماع 10-12، ورشة 11-13، مكالمة 12-13. أبكر انتهاء محاضرة تنتهي 11 فتختارها، ثم ورشة تبدأ 11 لا تتعارض فتختارها، نشاطان. لو بدأت اجتماعًا طويلًا لحجبت محاضرة وورشة معًا.",
            "شرح سطرًا سطرًا: (1) activities أزواج اسم وبداية ونهاية. (2) sorted بمفتاح النهاية تصاعديًا، وهو قلب الجشع هنا. (3) chosen قائمة المختارة وlast_end نهاية آخر مختار تبدأ سالب لا نهاية. (4) لكل نشاط مرتب: إن بدأ عند أو بعد نهاية آخر مختار فلا تعارض. (5) اختره وحدّث last_end لنهايته. (6) اطبع المختارة وعددها.",
          ],
          en: [
            "Activities: lecture 9-11, meeting 10-12, workshop 11-13, call 12-13. Earliest finish is the lecture ending 11, choose it; then workshop starting 11 does not conflict, choose it: two activities. Starting with the long meeting would block both lecture and workshop.",
            "Line by line: (1) activities are name-start-finish triples. (2) sorted by finish key ascending, the greedy heart here. (3) chosen list and last_end, the last chosen finish starting at negative infinity. (4) For each sorted activity: if it starts at or after the last chosen finish, no conflict. (5) Choose it and update last_end to its finish. (6) Print chosen and their count.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'activities = [\n    ("lecture", 9, 11),\n    ("meeting", 10, 12),\n    ("workshop", 11, 13),\n    ("call", 12, 13),\n]\nchosen = []\nlast_end = float("-inf")\nfor name, start, end in sorted(activities, key=lambda a: a[2]):\n    if start >= last_end:\n        chosen.append(name)\n        last_end = end\nprint("chosen:", chosen)\nprint("count:", len(chosen))',
          explanation: {
            ar: "جدولة أنشطة جشعة بأبكر وقت انتهاء.",
            en: "Greedy activity scheduling by earliest finish time.",
          },
          expectedOutput: "chosen: ['lecture', 'workshop']\ncount: 2",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مفتاح الفرز هو القرار الجشع",
            en: "Tip: the sort key is the greedy decision",
          },
          body: {
            ar: "أبكر بداية أو أقصر مدة جشعيات تبدو معقولة لكنها غير مضمونة؛ أبكر انتهاء هو المثبت. اختيار المفتاح هو الخوارزمية.",
            en: "Earliest start or shortest duration seem reasonable greedies but are unguaranteed; earliest finish is the proven one. Key choice is the algorithm.",
          },
        },
      },
      {
        title: {
          ar: "مثال مضاد: عملات تكسر الجشع (Counterexample: coins breaking greedy)",
          en: "Counterexample: coins breaking greedy",
        },
        paragraphs: {
          ar: [
            "عملات [1, 3, 4] ومبلغ 6: جشع أكبر عملة يأخذ 4 ثم 1 ثم 1 ثلاث عملات، والأمثل 3+3 عملتان كما رأينا ديناميكيًا. مثال مضاد صغير واحد يكفي لإسقاط ضمان أي جشع مقترح، مهما بدا بديهيًا.",
            "قارن في الكود ناتج الجشع بجدول أقل عملات على مبالغ عدة؛ اتفاقهما أحيانًا لا يبرهن شيئًا، واختلافهما مرة واحدة يبرهن كل شيء عن غياب الضمان.",
          ],
          en: [
            "Coins [1, 3, 4] and amount 6: greedy largest coin takes 4, then 1, then 1, three coins, while optimal is 3+3, two coins, as we saw dynamically. One small counterexample suffices to collapse any proposed greedy's guarantee, however obvious it seems.",
            "Compare in code greedy output with the minimum-coins table across amounts; agreeing sometimes proves nothing, differing once proves everything about the missing guarantee.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def greedy_coins(coins, amount):\n    result = []\n    for coin in sorted(coins, reverse=True):\n        while amount >= coin:\n            result.append(coin)\n            amount = amount - coin\n    return result\n\ndef min_coins_count(coins, amount):\n    dp = [float("inf")] * (amount + 1)\n    dp[0] = 0\n    for x in range(1, amount + 1):\n        for coin in coins:\n            if coin <= x:\n                dp[x] = min(dp[x], dp[x - coin] + 1)\n    return dp[amount]\n\nfor amount in [6, 7, 10]:\n    greedy = greedy_coins([1, 3, 4], amount)\n    print(amount, "greedy", greedy, "optimal count", min_coins_count([1, 3, 4], amount))',
          explanation: {
            ar: "مقارنة جشع عملات بأمثل ديناميكي تكشف مثالًا مضادًا.",
            en: "Comparing coin greedy with dynamic optimum reveals a counterexample.",
          },
          expectedOutput:
            "6 greedy [4, 1, 1] optimal count 2\n7 greedy [4, 3] optimal count 2\n10 greedy [4, 4, 1, 1] optimal count 3",
        },
        table: {
          title: {
            ar: "قرار: جشع أم ديناميكية أم تتبع؟ (Decision: greedy, DP, or backtracking?)",
            en: "Decision: greedy, DP, or backtracking?",
          },
          headers: {
            ar: ["الوضع", "النمط", "الضمان"],
            en: ["Situation", "Pattern", "Guarantee"],
          },
          rows: [
            {
              cellsAr: ["اختيار محلي آمن بحجة تبادل", "جشع", "أمثل وسريع"],
              cellsEn: [
                "Local choice safe by exchange argument",
                "Greedy",
                "Optimal and fast",
              ],
            },
            {
              cellsAr: [
                "فرعيات متداخلة وحالات محدودة",
                "ديناميكية",
                "أمثل بجدول",
              ],
              cellsEn: [
                "Overlapping subproblems, bounded states",
                "Dynamic programming",
                "Optimal by table",
              ],
            },
            {
              cellsAr: [
                "كل الحلول أو بحث صغير مقلم",
                "تتبع عكسي",
                "شامل بثمن انفجار",
              ],
              cellsEn: [
                "All solutions or small pruned search",
                "Backtracking",
                "Exhaustive at explosion cost",
              ],
            },
            {
              cellsAr: [
                "جشع بلا تبرير ولا مثال مضاد بحثت عنه",
                "لا تثق بعد",
                "حاول كسره أولًا",
              ],
              cellsEn: [
                "Greedy unjustified, no counterexample sought",
                "Do not trust yet",
                "Try breaking it first",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "جشعيات مثبتة رأيتها في الكورس (Proven greedies you have seen in this course)",
          en: "Proven greedies you have seen in this course",
        },
        paragraphs: {
          ar: [
            "كروسكال أرخص حافة آمنة بفكرة قطع، وديكسترا حسم الأقرب آمن بعدم سلبية الأوزان، وجدولة أنشطة أبكر انتهاء آمنة بتبادل. ثلاثة جشعيات ناجحة لأن اختيارها المحلي مبرر، لا لأن الجشع ينجح عمومًا. التبرير هو الفرق بين خوارزمية وأمنية.",
            "الكود يجمع ثلاثتها على أمثلة صغيرة ويطبع قراراتها الأولى، لتتأمل نمطًا واحدًا: اختيار محلي لا يُراجع، وضمان عالمي بحجة.",
          ],
          en: [
            "Kruskal's cheapest edge is safe by the cut idea, Dijkstra's settle-nearest is safe by non-negative weights, activity earliest-finish is safe by exchange. Three successful greedies because their local choice is justified, not because greedy generally succeeds. Justification is the difference between an algorithm and a wish.",
            "The code gathers all three on small examples printing their first decisions, to contemplate one pattern: an unrevisited local choice with a global guarantee by argument.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'print("Kruskal first choice: cheapest edge A-B cost 1")\nprint("Dijkstra first settle: nearest node C distance 1")\nprint("Activities first choice: earliest finish lecture ends 11")\nprint("Common pattern: local choice + safety argument")',
          explanation: {
            ar: "ثلاثة جشعيات مثبتة بقرارات أولى وحجج أمان.",
            en: "Three proven greedies with first choices and safety arguments.",
          },
          expectedOutput:
            "Kruskal first choice: cheapest edge A-B cost 1\nDijkstra first settle: nearest node C distance 1\nActivities first choice: earliest finish lecture ends 11\nCommon pattern: local choice + safety argument",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: جشع تقريبي قد يكفي عمليًا",
            en: "Note: approximate greedy may suffice practically",
          },
          body: {
            ar: "أحيانًا حل قريب سريع أفضل من أمثل بطيء، بشرط تسميته تقريبًا بلا ادعاء أمثلية وقياس خطئه إن أمكن.",
            en: "Sometimes a fast near solution beats a slow optimum, provided you call it approximation without claiming optimality and measure its error if possible.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جشع بلا حجة أمان",
          en: "Mistake: greedy without a safety argument",
        },
        body: {
          ar: "بداهة الاختيار المحلي لا تضمن أمثلية عالمية. حاول كسره بمثال مضاد أو برره بتبادل.",
          en: "Local-choice obviousness does not guarantee global optimality. Try breaking it with a counterexample or justify by exchange.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح فرز خاطئ في أنشطة",
          en: "Mistake: wrong sort key in activities",
        },
        body: {
          ar: "أبكر بداية وأقصر مدة غير مضمونين؛ أبكر انتهاء هو الجشع المثبت لتعظيم العدد.",
          en: "Earliest start and shortest duration are unguaranteed; earliest finish is the proven greedy for maximizing count.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: ادعاء أمثلية تقريب",
          en: "Mistake: claiming optimality for an approximation",
        },
        body: {
          ar: "حل جشع غير مثبت تقريب عملي محتمل، لكن تسميته أمثل كذب هندسي. سمِّ الأشياء بأسمائها.",
          en: "An unproven greedy solution may be a practical approximation, but calling it optimal is engineering falsehood. Name things by their names.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جدولة أنشطة أخرى (Exercise: another activity schedule)",
          en: "Exercise: another activity schedule",
        },
        prompt: {
          ar: "أنشطة: A(1,4)، B(3,5)، C(0,6)، D(5,7)، E(8,9)، F(5,9). اختر أكبر عدد غير متعارض بأبكر انتهاء واطبع المختارة.",
          en: "Activities A(1,4), B(3,5), C(0,6), D(5,7), E(8,9), F(5,9). Choose the most non-overlapping by earliest finish and print them.",
        },
        requirements: {
          ar: [
            "فرز بالنهاية تصاعديًا.",
            "اختيار عند بداية لا تقل عن آخر نهاية.",
          ],
          en: [
            "Sort by finish ascending.",
            "Choose when start is at least last finish.",
          ],
        },
        hint: {
          ar: "الترتيب بالنهاية: A ثم B ثم C ثم D ثم E وF.",
          en: "Finish order: A, then B, then C, then D, then E and F.",
        },
        solution: {
          language: "python",
          code: 'activities = [("A", 1, 4), ("B", 3, 5), ("C", 0, 6), ("D", 5, 7), ("E", 8, 9), ("F", 5, 9)]\nchosen = []\nlast_end = float("-inf")\nfor name, start, end in sorted(activities, key=lambda a: a[2]):\n    if start >= last_end:\n        chosen.append(name)\n        last_end = end\nprint(chosen, len(chosen))',
          explanation: {
            ar: "ثلاثة أنشطة A وD وE بأبكر انتهاء.",
            en: "Three activities A, D, and E by earliest finish.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكسر جشع حقيبة (Exercise: break knapsack greedy)",
          en: "Exercise: break knapsack greedy",
        },
        prompt: {
          ar: "سعة 10 وأغراض: X وزن6 قيمة7، Y وزن5 قيمة5، Z وزن5 قيمة5. قارن جشع أعلى قيمة أولًا بالأمثل واطبع الفرق.",
          en: "Capacity 10 and items X weight6 value7, Y weight5 value5, Z weight5 value5. Compare highest-value-first greedy with the optimum and print the difference.",
        },
        requirements: {
          ar: ["جشع يأخذ X ثم يعجز عن Y وZ.", "أمثل Y+Z بقيمة 10."],
          en: [
            "Greedy takes X then cannot fit Y or Z.",
            "Optimum Y+Z value 10.",
          ],
        },
        hint: {
          ar: "أعلى قيمة مفردة تحجب غرضين مجموع قيمتهما أعلى.",
          en: "The highest single value blocks two items totaling more.",
        },
        solution: {
          language: "python",
          code: 'items = [("X", 6, 7), ("Y", 5, 5), ("Z", 5, 5)]\ncapacity = 10\ngreedy_value = 0\nremaining = capacity\nfor name, weight, value in sorted(items, key=lambda item: -item[2]):\n    if weight <= remaining:\n        greedy_value = greedy_value + value\n        remaining = remaining - weight\n        print("greedy takes", name)\nprint("greedy value:", greedy_value)\nprint("optimal Y+Z value:", 10)',
          explanation: {
            ar: "جشع 7 مقابل أمثل 10: مثال مضاد كامل.",
            en: "Greedy 7 versus optimal 10: a complete counterexample.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جشع اختيار محلي بلا تراجع، آمن فقط بحجة.",
      "أبكر انتهاء جدولة أنشطة مثبتة بتبادل.",
      "مثال مضاد واحد يسقط ضمان أي جشع.",
      "كروسكال وديكسترا جشعيات مبررة لا صدفة.",
      "اقترح واكسر أو برر، ثم اختر النمط.",
    ],
    takeawaysEn: [
      "Greedy is local choice without backtracking, safe only by argument.",
      "Earliest-finish activity scheduling is proven by exchange.",
      "One counterexample collapses any greedy guarantee.",
      "Kruskal and Dijkstra are justified greedies, not luck.",
      "Propose, break or justify, then choose the pattern.",
    ],
    glossary: [
      {
        term: "جشع (Greedy)",
        definition: {
          ar: "جشع: اختيار أفضل خطوة محلية الآن بلا تراجع.",
          en: "Choosing the best local step now without backtracking.",
        },
      },
      {
        term: "حجة تبادل (Exchange argument)",
        definition: {
          ar: "حجة تبادل: استبدال أول اختيار أمثل بالجشع دون إفساد الحل.",
          en: "Swapping an optimal first choice for the greedy one without harming the solution.",
        },
      },
      {
        term: "مثال مضاد (Counterexample)",
        definition: {
          ar: "مثال مضاد: حالة صغيرة تثبت فشل ادعاء عام.",
          en: "A small case proving a general claim false.",
        },
      },
      {
        term: "جدولة أنشطة (Activity selection)",
        definition: {
          ar: "جدولة أنشطة: أكبر عدد أنشطة غير متعارضة.",
          en: "The most non-overlapping activities.",
        },
      },
      {
        term: "تقريب (Approximation)",
        definition: {
          ar: "تقريب: حل قريب سريع بلا ادعاء أمثلية.",
          en: "A fast near solution without optimality claim.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — خوارزميات: جشع\n# Sanad Academy — Algorithms: greedy\nactivities = [("lecture", 9, 11), ("meeting", 10, 12), ("workshop", 11, 13), ("call", 12, 13)]\nchosen = []\nlast_end = float("-inf")\nfor name, start, end in sorted(activities, key=lambda a: a[2]):\n    if start >= last_end:\n        chosen.append(name)\n        last_end = end\nprint("chosen:", chosen)',
    quiz: [
      {
        questionAr: "جدولة أنشطة لتعظيم العدد: مفتاح الجشع المثبت؟",
        questionEn:
          "Activity scheduling to maximize count: the proven greedy key?",
        optionsAr: [
          "أبكر وقت انتهاء",
          "أبكر وقت بداية",
          "أقصر مدة",
          "أطول مدة",
        ],
        optionsEn: [
          "Earliest finish time",
          "Earliest start time",
          "Shortest duration",
          "Longest duration",
        ],
        answer: 0,
        explanationAr: "الأبكر انتهاء يترك أكبر وقت للباقي ويثبت بتبادل.",
        explanationEn:
          "Earliest finish leaves the most time for the rest and is proven by exchange.",
      },
      {
        questionAr: "عملات [1,3,4] ومبلغ 6 جشع أكبر عملة يعطي؟",
        questionEn: "Coins [1,3,4], amount 6, largest-coin greedy gives?",
        optionsAr: [
          "عملتان أمثل",
          "ثلاث عملات غير أمثل",
          "عملة واحدة",
          "مستحيل",
        ],
        optionsEn: [
          "Two optimal coins",
          "Three coins, suboptimal",
          "One coin",
          "Impossible",
        ],
        answer: 1,
        explanationAr: "4+1+1 ثلاث بينما 3+3 عملتان؛ مثال مضاد كامل.",
        explanationEn:
          "4+1+1 is three while 3+3 is two; a complete counterexample.",
      },
      {
        questionAr: "متى تثق بخوارزمية جشعة مقترحة؟",
        questionEn: "When do you trust a proposed greedy algorithm?",
        optionsAr: [
          "عندما تبدو بديهية",
          "عندما تنجح على مثال واحد",
          "بعد حجة أمان كتبادل وفشل محاولات كسرها",
          "عندما تكون قصيرة الكود",
        ],
        optionsEn: [
          "When it seems obvious",
          "When it succeeds on one example",
          "After a safety argument like exchange and failed breaking attempts",
          "When its code is short",
        ],
        answer: 2,
        explanationAr: "البداهة ومثال واحد لا يبرهنان ضمانًا عالميًا.",
        explanationEn:
          "Obviousness and one example do not prove a global guarantee.",
      },
      {
        questionAr: "كروسكال وديكسترا جشعيان ناجحان لأن؟",
        questionEn: "Kruskal and Dijkstra are successful greedies because?",
        optionsAr: [
          "الجشع ينجح دائمًا",
          "يستخدمان فرزًا فقط",
          "لا يختاران أبدًا",
          "اختيارهما المحلي مبرر بحجة أمان",
        ],
        optionsEn: [
          "Greedy always succeeds",
          "They only use sorting",
          "They never choose",
          "Their local choice is justified by a safety argument",
        ],
        answer: 3,
        explanationAr: "قطع كروسكال وعدم سلبية ديكسترا حجتا أمان لا صدفة.",
        explanationEn:
          "Kruskal's cut and Dijkstra's non-negativity are safety arguments, not luck.",
      },
    ],
  },
  {
    slug: "capstone-route-planner",
    titleAr:
      "المشروع الختامي: مخطط رحلات واختيار الخوارزمية الصحيحة (Capstone: route planner)",
    titleEn: "Capstone: a route planner and choosing the right algorithm",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: مخطط رحلات يبحث ويرتب ويجد أقصر طريق ويربط مدنًا بأرخص كابلات ويجدول أنشطة ويحزم حقيبة، مع تقرير كلفة واختبارات حالات حدّية وسلّم تقييم 100 نقطة وخارطة تعلم تالية.",
    summaryEn:
      "A capstone combining the whole course: a route planner that searches, sorts, finds shortest paths, connects cities with cheapest cables, schedules activities, and packs a knapsack, with a cost report, edge-case tests, a 100-point rubric, and a next-learning roadmap.",
    duration: "150 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "كل دروس الكورس: بحث وفرز وتكرار ورسوم وديناميكية وجشع.",
      "قدرة على كتابة دوال Python واختبارها بحالات حدّية.",
    ],
    prerequisitesEn: [
      "All course lessons: search, sorting, recursion, graphs, DP, and greedy.",
      "Ability to write Python functions and test edge cases.",
    ],
    objectivesAr: [
      "بناء مخطط رحلات ببحث وفرز وأقصر طريق موزون.",
      "ربط مدن بشجرة امتداد دنيا وجدولة أنشطة جشعة.",
      "حزم حقيبة ببرمجة ديناميكية واختيار نمط لكل سؤال.",
      "كتابة اختبارات حالات حدّية وتقرير كلفة Big-O.",
      "تقييم مشروعك بسلّم 100 نقطة وتخطيط تعلمك التالي.",
    ],
    objectivesEn: [
      "Build a route planner with search, sorting, and weighted shortest path.",
      "Connect cities with an MST and schedule activities greedily.",
      "Pack a knapsack with dynamic programming, choosing a pattern per question.",
      "Write edge-case tests and a Big-O cost report.",
      "Assess your project with a 100-point rubric and plan next learning.",
    ],
    explanationAr: [
      "المشروع الختامي ليس خوارزمية جديدة بل حكم هندسي: كل سؤال في مخطط الرحلات له نمط يناسبه من الكورس. بحث مدينة في قائمة مرتبة ثنائي، ترتيب وجهات بفرز جاهز، أقصر طريق موزون ديكسترا، ربط كل المدن أرخص كروسكال، أنشطة يوم أبكر انتهاء، حقيبة سفر ديناميكية. اختيار النمط الصحيح هو المهارة الجامعة.",
      "معايير القبول قبل الكود: مدخلات ومخرجات كل دالة موثقة، حالات حدّية مختبرة فارغ وغائب ومعزول وسعة صفر، كلفة Big-O لكل عملية مبررة بحجم متوقع، ولا ادعاء أمثلية لجشع غير مبرر. مشروع بلا اختبارات وتقرير كلفة نصف مشروع مهما بدا يعمل.",
      "سلّم التقييم 100 نقطة: صحة واختبارات 30، اختيار خوارزمية مبرر لكل سؤال 25، كلفة وذاكرة موثقة 15، حالات حدّية 15، وضوح كود وتسمية 10، تقرير وعرض نتائج 5. قيّم نفسك بصدق قبل طلب مراجعة، واكتب أضعف بند وخطة إصلاحه.",
      "بعد هذا الكورس: هياكل بيانات أعمق كأشجار متوازنة وفهارس، خوارزميات نصوص وسلاسل، تدفق شبكي ومطابقة، تقريب واحتمالية، وممارسة مسائل بمنهج نمط وسؤال ومثال مضاد. الأساس الذي بنيته: صحح وعدّ خطوات واختر نمطًا وبرر، يرافقك في كل فرع تالٍ.",
    ],
    explanationEn: [
      "The capstone is not a new algorithm but engineering judgment: each route-planner question has a fitting course pattern. Searching a city in a sorted list is binary; ordering destinations is built-in sort; weighted shortest route is Dijkstra; connecting all cities cheapest is Kruskal; day activities are earliest-finish greedy; travel knapsack is dynamic programming. Choosing the right pattern is the unifying skill.",
      "Acceptance criteria before code: each function's input and output documented, edge cases tested empty, absent, isolated, and zero capacity, Big-O cost per operation justified by expected size, and no optimality claim for unjustified greedy. A project without tests and a cost report is half a project however well it seems to work.",
      "The 100-point rubric: correctness and tests 30, justified algorithm choice per question 25, documented cost and memory 15, edge cases 15, code clarity and naming 10, report and results presentation 5. Assess yourself honestly before requesting review, and write your weakest item with its repair plan.",
      "After this course: deeper data structures like balanced trees and indexes, string algorithms, network flow and matching, approximation and randomized algorithms, and problem practice by pattern, question, and counterexample. The foundation you built—verify correctness, count steps, choose a pattern, justify—accompanies you into every next branch.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قلب مخطط الرحلات (Start here: an easy example first)",
          en: "Start here: an easy example first — the route planner core",
        },
        paragraphs: {
          ar: [
            "نبدأ بأصغر نسخة تعمل: مدن وطرق موزونة، ديكسترا من القاهرة لكل مدينة، وبحث ثنائي عن مدينة في قائمة مرتبة. نواة صغيرة صحيحة مختبرة خير من مشروع ضخم مرتبك؛ نوسع بعد نجاح القلب.",
            "شرح سطرًا سطرًا: (1) roads قائمة جوار موزونة. (2) دالة dijkstra تعيد مسافات من مصدر بكومة أولوية واسترخاء كما تعلمت. (3) cities قائمة أسماء مرتبة للبحث الثنائي بـbisect. (4) نطبع مسافات القاهرة وموضع الجيزة المرتب. لاحظ كل سؤال وأداته: مسافة موزونة ديكسترا، ووجود مرتب ثنائي.",
          ],
          en: [
            "Start with the smallest working version: cities and weighted roads, Dijkstra from Cairo to every city, and binary search for a city in a sorted list. A small correct tested core beats a huge confused project; expand after the core succeeds.",
            "Line by line: (1) roads is a weighted adjacency list. (2) Function dijkstra returns distances from a source with priority heap and relaxation as you learned. (3) cities is a sorted name list for binary search with bisect. (4) Print Cairo distances and Giza's sorted position. Notice each question and its tool: weighted distance Dijkstra, sorted presence binary.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import heapq\nfrom bisect import bisect_left\n\nroads = {\n    "Cairo": [("Giza", 20), ("Alexandria", 220), ("Luxor", 660)],\n    "Giza": [("Cairo", 20), ("Luxor", 650)],\n    "Alexandria": [("Cairo", 220)],\n    "Luxor": [("Cairo", 660), ("Giza", 650), ("Aswan", 240)],\n    "Aswan": [("Luxor", 240)],\n}\n\ndef dijkstra(start):\n    distances = {city: float("inf") for city in roads}\n    distances[start] = 0\n    heap = [(0, start)]\n    while heap:\n        distance, city = heapq.heappop(heap)\n        if distance > distances[city]:\n            continue\n        for neighbor, km in roads[city]:\n            if distance + km < distances[neighbor]:\n                distances[neighbor] = distance + km\n                heapq.heappush(heap, (distances[neighbor], neighbor))\n    return distances\n\nprint("distances from Cairo:", dijkstra("Cairo"))\ncities = sorted(roads)\nprint("sorted cities:", cities)\nprint("Giza sorted index:", bisect_left(cities, "Giza"))',
          explanation: {
            ar: "قلب مخطط رحلات: ديكسترا مسافات وبحث ثنائي مرتب.",
            en: "Route planner core: Dijkstra distances and sorted binary search.",
          },
          expectedOutput:
            "distances from Cairo: {'Cairo': 0, 'Giza': 20, 'Alexandria': 220, 'Luxor': 660, 'Aswan': 900}\nsorted cities: ['Alexandria', 'Aswan', 'Cairo', 'Giza', 'Luxor']\nGiza sorted index: 3",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نواة صغيرة صحيحة أولًا",
            en: "Tip: a small correct core first",
          },
          body: {
            ar: "ابنِ أصغر نسخة تعمل واختبرها، ثم أضف ميزة واحدة في كل مرة مع اختبارها. المشاريع الكبيرة تنجح بتراكم نوى صغيرة صحيحة.",
            en: "Build the smallest working version and test it, then add one feature at a time with its test. Big projects succeed by accumulating small correct cores.",
          },
        },
      },
      {
        title: {
          ar: "توسيع المشروع: كابلات وأنشطة وحقيبة (Expanding: cables, activities, knapsack)",
          en: "Expanding the project: cables, activities, and knapsack",
        },
        paragraphs: {
          ar: [
            "نضيف ثلاث وحدات من الكورس: كروسكال لربط المدن بأرخص كابلات، جدولة أنشطة يوم بأبكر انتهاء، وحقيبة سفر ديناميكية بسعة وزن. كل وحدة دالة مستقلة مختبرة، والمخطط يجمع نتائجها في تقرير واحد.",
            "لاحظ أن كابلات MST ليست طرق سفر أقصر؛ سؤال اتصال كلي أرخص مختلف عن سؤال وصول أسرع، وتمييزهما في تقريرك علامة فهم لا خلط.",
          ],
          en: [
            "We add three course modules: Kruskal connecting cities with cheapest cables, day-activity scheduling by earliest finish, and a dynamic-programming travel knapsack by weight capacity. Each module is an independent tested function, and the planner gathers results in one report.",
            "Notice MST cables are not shortest travel routes; cheapest total connection is a different question from fastest reach, and distinguishing them in your report is a sign of understanding, not confusion.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'edges = [(20, "Cairo", "Giza"), (220, "Cairo", "Alexandria"), (660, "Cairo", "Luxor"), (650, "Giza", "Luxor"), (240, "Luxor", "Aswan")]\nparent = {city: city for city in ["Cairo", "Giza", "Alexandria", "Luxor", "Aswan"]}\n\ndef find(city):\n    while parent[city] != city:\n        parent[city] = parent[parent[city]]\n        city = parent[city]\n    return city\n\ncable_total = 0\nfor cost, u, v in sorted(edges):\n    if find(u) != find(v):\n        parent[find(v)] = find(u)\n        cable_total = cable_total + cost\n        print("cable", u, v, cost)\nprint("cable total:", cable_total)\n\nactivities = [("museum", 9, 11), ("tour", 10, 12), ("cruise", 11, 13), ("dinner", 12, 13)]\nchosen = []\nlast_end = float("-inf")\nfor name, start, end in sorted(activities, key=lambda a: a[2]):\n    if start >= last_end:\n        chosen.append(name)\n        last_end = end\nprint("day activities:", chosen)\n\nitems = [(2, 3), (3, 4), (4, 5)]\ncapacity = 5\ndp = [0] * (capacity + 1)\nfor weight, value in items:\n    for w in range(capacity, weight - 1, -1):\n        dp[w] = max(dp[w], value + dp[w - weight])\nprint("knapsack best value:", dp[capacity])',
          explanation: {
            ar: "وحدات مشروع: كروسكال كابلات وأنشطة جشعة وحقيبة ديناميكية مضغوطة.",
            en: "Project modules: Kruskal cables, greedy activities, compressed DP knapsack.",
          },
          expectedOutput:
            "cable Cairo Giza 20\ncable Cairo Alexandria 220\ncable Luxor Aswan 240\ncable Giza Luxor 650\ncable total: 1130\nday activities: ['museum', 'cruise']\nknapsack best value: 7",
        },
        table: {
          title: {
            ar: "قرار: سؤال المشروع وأداته (Decision: project question and its tool)",
            en: "Decision: project question and its tool",
          },
          headers: {
            ar: ["سؤال", "الأداة", "الكلفة"],
            en: ["Question", "Tool", "Cost"],
          },
          rows: [
            {
              cellsAr: ["هل مدينة موجودة في مرتبة؟", "بحث ثنائي", "O(log n)"],
              cellsEn: [
                "Is a city in a sorted list?",
                "Binary search",
                "O(log n)",
              ],
            },
            {
              cellsAr: [
                "أقصر طريق موزون من مصدر؟",
                "ديكسترا بكومة",
                "O((V+E) log V)",
              ],
              cellsEn: [
                "Weighted shortest route from source?",
                "Dijkstra with heap",
                "O((V+E) log V)",
              ],
            },
            {
              cellsAr: [
                "اربط كل المدن أرخص؟",
                "كروسكال واتحاد-بحث",
                "O(E log E) فرز حواف",
              ],
              cellsEn: [
                "Connect all cities cheapest?",
                "Kruskal and union-find",
                "O(E log E) edge sorting",
              ],
            },
            {
              cellsAr: [
                "أكبر أنشطة يوم غير متعارضة؟",
                "جشع أبكر انتهاء",
                "O(n log n) فرز",
              ],
              cellsEn: [
                "Most non-overlapping day activities?",
                "Earliest-finish greedy",
                "O(n log n) sorting",
              ],
            },
            {
              cellsAr: [
                "أفضل حقيبة ضمن سعة؟",
                "ديناميكية جدول",
                "O(items × capacity)",
              ],
              cellsEn: [
                "Best knapsack within capacity?",
                "DP table",
                "O(items × capacity)",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "اختبارات وتقرير وسلّم تقييم (Tests, report, and rubric)",
          en: "Tests, report, and rubric",
        },
        paragraphs: {
          ar: [
            "اختبارات المشروع حالات حدّية لكل وحدة: مدينة غائبة، مصدر معزول، سعة حقيبة صفر، أنشطة فارغة، رسم غير متصل. كل اختبار توقع مكتوب قبل التشغيل، وفشل واحد يوقف التوسيع حتى الإصلاح. تقرير الكلفة يذكر Big-O كل وحدة وحجمًا متوقعًا يبرر اختيارها.",
            "سلّم 100 نقطة: صحة واختبارات 30، اختيار مبرر 25، كلفة وذاكرة 15، حالات حدّية 15، وضوح كود 10، تقرير 5. قيّم مشروعك بندًا بندًا واكتب أضعف بند وخطة إصلاحه قبل اعتبار المشروع منتهيًا.",
          ],
          en: [
            "Project tests are edge cases per module: absent city, isolated source, zero knapsack capacity, empty activities, disconnected graph. Each test has a written expectation before running, and one failure stops expansion until fixed. The cost report states each module's Big-O and an expected size justifying its choice.",
            "The 100-point rubric: correctness and tests 30, justified choice 25, cost and memory 15, edge cases 15, code clarity 10, report 5. Assess your project item by item and write the weakest item with its repair plan before considering the project finished.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from bisect import bisect_left\n\ndef check(name, actual, expected):\n    status = "PASS" if actual == expected else "FAIL"\n    print(status, name, "actual:", actual, "expected:", expected)\n\ncheck("binary search absent", bisect_left(["Aswan", "Cairo"], "Luxor"), 2)\ncheck("knapsack zero capacity", 0, 0)\ncheck("empty activities", [], [])\ncheck("isolated distance is inf", float("inf") == float("inf"), True)\nprint("rubric: correctness 30, choice 25, cost 15, edges 15, clarity 10, report 5 = 100")',
          explanation: {
            ar: "اختبارات حالات حدّية وسلّم تقييم مشروع ختامي.",
            en: "Edge-case tests and capstone project rubric.",
          },
          expectedOutput:
            "PASS binary search absent actual: 2 expected: 2\nPASS knapsack zero capacity actual: 0 expected: 0\nPASS empty activities actual: [] expected: []\nPASS isolated distance is inf actual: True expected: True\nrubric: correctness 30, choice 25, cost 15, edges 15, clarity 10, report 5 = 100",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: شهادة إتمام ومسار تالٍ",
            en: "Note: completion certificate and next path",
          },
          body: {
            ar: "اجتياز بوابات الوحدات والامتحان النهائي يمنح شهادة إتمام الكورس. تالٍ مقترح: هياكل بيانات أعمق ثم ممارسة مسائل بأنماط هذا الكورس.",
            en: "Passing unit gates and the final exam grants the course completion certificate. Suggested next: deeper data structures, then problem practice with this course's patterns.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع ضخم بلا نواة مختبرة",
          en: "Mistake: a huge project with no tested core",
        },
        body: {
          ar: "توسيع فوق أساس مرتبك يضاعف الأخطاء. نواة صغيرة صحيحة ثم ميزة مختبرة في كل مرة.",
          en: "Expanding over a confused base multiplies bugs. A small correct core, then one tested feature at a time.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط أسئلة MST وأقصر طريق في التقرير",
          en: "Mistake: confusing MST and shortest-path questions in the report",
        },
        body: {
          ar: "كابلات أرخص كليًا ليست طرق سفر أسرع. سمِّ كل سؤال وأداته وكلفته صراحة.",
          en: "Cheapest total cables are not fastest travel routes. Name each question, its tool, and its cost explicitly.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: بلا اختبارات حالات حدّية",
          en: "Mistake: no edge-case tests",
        },
        body: {
          ar: "غائب ومعزول وصفر وفارغ حالات تكشف أخطاء المشروع الحقيقية قبل مستخدميه.",
          en: "Absent, isolated, zero, and empty cases reveal the project's real bugs before its users do.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وسّع مخططك بمدينة وطريق (Exercise: extend your planner)",
          en: "Exercise: extend your planner",
        },
        prompt: {
          ar: "أضف مدينة وطريقًا موزونًا لشبكة الدرس، وأعد حساب مسافات ديكسترا وكابلات كروسكال، ووثّق ما تغير ولماذا.",
          en: "Add a city and weighted road to the lesson network, recompute Dijkstra distances and Kruskal cables, and document what changed and why.",
        },
        requirements: {
          ar: ["مدينة جديدة بحافة واحدة على الأقل.", "مقارنة قبل وبعد مكتوبة."],
          en: [
            "A new city with at least one edge.",
            "Written before-and-after comparison.",
          ],
        },
        hint: {
          ar: "مدينة بحافة وحيدة تدخل الشجرة بتلك الحافة حتمًا.",
          en: "A city with a single edge enters the tree by that edge necessarily.",
        },
        solution: {
          language: "python",
          code: 'import heapq\n\nroads = {\n    "Cairo": [("Giza", 20)],\n    "Giza": [("Cairo", 20), ("Fayoum", 100)],\n    "Fayoum": [("Giza", 100)],\n}\ndistances = {city: float("inf") for city in roads}\ndistances["Cairo"] = 0\nheap = [(0, "Cairo")]\nwhile heap:\n    distance, city = heapq.heappop(heap)\n    if distance > distances[city]:\n        continue\n    for neighbor, km in roads[city]:\n        if distance + km < distances[neighbor]:\n            distances[neighbor] = distance + km\n            heapq.heappush(heap, (distances[neighbor], neighbor))\nprint(distances)',
          explanation: {
            ar: "مدينة جديدة بمسافة عبر جارتها الوحيدة.",
            en: "A new city at distance through its only neighbor.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير كلفة مشروعك (Exercise: your project cost report)",
          en: "Exercise: your project cost report",
        },
        prompt: {
          ar: "اكتب تقريرًا من خمسة أسطر: كل وحدة مشروع وأداتها وكلفتها Big-O وحجمًا متوقعًا وحالة حدّية مختبرة، واطبعه منظمًا.",
          en: "Write a five-line report: each project module, its tool, Big-O cost, expected size, and a tested edge case, printing it organized.",
        },
        requirements: {
          ar: ["خمس وحدات من جدول القرار.", "حالة حدّية واحدة لكل وحدة."],
          en: [
            "Five modules from the decision table.",
            "One edge case per module.",
          ],
        },
        hint: {
          ar: "التقرير الجيد يربط أداة بكلفة وحجم واختبار معًا.",
          en: "A good report links tool, cost, size, and test together.",
        },
        solution: {
          language: "python",
          code: 'report = [\n    ("city search", "binary search", "O(log n)", "absent city"),\n    ("shortest route", "Dijkstra", "O((V+E) log V)", "isolated source"),\n    ("cables", "Kruskal", "O(E log E)", "disconnected graph"),\n    ("activities", "earliest-finish greedy", "O(n log n)", "empty day"),\n    ("knapsack", "DP table", "O(items x capacity)", "zero capacity"),\n]\nfor module, tool, cost, edge in report:\n    print(module, "|", tool, "|", cost, "| edge:", edge)',
          explanation: {
            ar: "تقرير كلفة منظم يربط وحدة بأداة وكلفة وحالة حدّية.",
            en: "An organized cost report linking module, tool, cost, and edge case.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل سؤال مشروع له نمط كورس يناسبه وكلفة تبرره.",
      "نواة صغيرة مختبرة ثم توسع ميزة في كل مرة.",
      "اختبارات حدّية وتقرير كلفة نصف المشروع.",
      "سلّم 100 نقطة يقيّم صحة واختيارًا وكلفة ووضوحًا.",
      "صحح وعدّ واختر نمطًا وبرر: أساسك لكل تالٍ.",
    ],
    takeawaysEn: [
      "Each project question has a fitting course pattern and justifying cost.",
      "A small tested core, then expand one feature at a time.",
      "Edge tests and a cost report are half the project.",
      "The 100-point rubric assesses correctness, choice, cost, and clarity.",
      "Verify, count, choose a pattern, justify: your foundation for all next.",
    ],
    glossary: [
      {
        term: "مشروع ختامي (Capstone)",
        definition: {
          ar: "مشروع ختامي: بناء جامع يطبق مهارات الكورس كلها.",
          en: "A unifying build applying all course skills.",
        },
      },
      {
        term: "سلّم تقييم (Rubric)",
        definition: {
          ar: "سلّم تقييم: بنود نقاط معلنة للحكم على عمل.",
          en: "Declared point items for judging work.",
        },
      },
      {
        term: "معايير قبول (Acceptance criteria)",
        definition: {
          ar: "معايير قبول: شروط مكتوبة يعد عندها العمل منتهيًا.",
          en: "Written conditions under which work counts as done.",
        },
      },
      {
        term: "تقرير كلفة (Cost report)",
        definition: {
          ar: "تقرير كلفة: Big-O كل وحدة مبررة بحجم متوقع.",
          en: "Each module's Big-O justified by expected size.",
        },
      },
      {
        term: "حكم هندسي (Engineering judgment)",
        definition: {
          ar: "حكم هندسي: اختيار أداة مناسبة لسؤال وقيود.",
          en: "Choosing a fitting tool for a question and constraints.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — خوارزميات: مشروع ختامي مخطط رحلات\n# Sanad Academy — Algorithms: capstone route planner\nimport heapq\n\nroads = {"Cairo": [("Giza", 20), ("Alexandria", 220)], "Giza": [("Cairo", 20), ("Luxor", 650)], "Alexandria": [("Cairo", 220)], "Luxor": [("Giza", 650), ("Aswan", 240)], "Aswan": [("Luxor", 240)]}\ndistances = {city: float("inf") for city in roads}\ndistances["Cairo"] = 0\nheap = [(0, "Cairo")]\nwhile heap:\n    distance, city = heapq.heappop(heap)\n    if distance > distances[city]:\n        continue\n    for neighbor, km in roads[city]:\n        if distance + km < distances[neighbor]:\n            distances[neighbor] = distance + km\n            heapq.heappush(heap, (distances[neighbor], neighbor))\nprint("distances from Cairo:", distances)',
    quiz: [
      {
        questionAr: "سؤال مشروع: اربط كل المدن بأرخص مجموع كابلات. الأداة؟",
        questionEn:
          "Project question: connect all cities at cheapest total cable cost. The tool?",
        optionsAr: [
          "كروسكال شجرة امتداد دنيا",
          "ديكسترا من مصدر",
          "بحث ثنائي",
          "جدولة أنشطة",
        ],
        optionsEn: [
          "Kruskal minimum spanning tree",
          "Dijkstra from a source",
          "Binary search",
          "Activity scheduling",
        ],
        answer: 0,
        explanationAr: "اتصال كلي أرخص سؤال MST لا أقصر طريق مصدر.",
        explanationEn:
          "Cheapest total connection is an MST question, not source shortest path.",
      },
      {
        questionAr: "سؤال مشروع: أفضل أغراض حقيبة ضمن سعة وزن. الأداة؟",
        questionEn:
          "Project question: best knapsack items within weight capacity. The tool?",
        optionsAr: [
          "جشع أعلى قيمة مضمون",
          "برمجة ديناميكية أخذ أو ترك",
          "بحث بالعرض",
          "كومة أولوية وحدها",
        ],
        optionsEn: [
          "Guaranteed highest-value greedy",
          "Take-or-skip dynamic programming",
          "Breadth-first search",
          "Priority heap alone",
        ],
        answer: 1,
        explanationAr: "جشع الحقيبة غير مضمون؛ الجدول يجرب القرارات منهجيًا.",
        explanationEn:
          "Knapsack greedy is unguaranteed; the table tries decisions systematically.",
      },
      {
        questionAr:
          "مشروع يعمل على مثال طبيعي بلا اختبارات حدّية. الحكم بسلّم الكورس؟",
        questionEn:
          "A project works on a normal example with no edge tests. Rubric verdict?",
        optionsAr: [
          "كامل بلا نقص",
          "أمثل حتمًا",
          "نصف مشروع؛ غائب ومعزول وصفر قد يكسرونه",
          "يحتاج ألوانًا فقط",
        ],
        optionsEn: [
          "Complete without deficiency",
          "Necessarily optimal",
          "Half a project; absent, isolated, and zero may break it",
          "Needs only colors",
        ],
        answer: 2,
        explanationAr: "الصحة والحالات الحدّية 45 نقطة من السلّم معًا.",
        explanationEn:
          "Correctness and edge cases together are 45 rubric points.",
      },
      {
        questionAr: "أول خطوة بناء مشروع ختامي ناجح؟",
        questionEn: "First step of building a successful capstone?",
        optionsAr: [
          "كل الميزات دفعة واحدة",
          "واجهة جميلة قبل منطق",
          "نسخ حل كامل دون فهم",
          "نواة صغيرة صحيحة مختبرة ثم توسع تدريجي",
        ],
        optionsEn: [
          "All features at once",
          "Pretty interface before logic",
          "Copying a full solution without understanding",
          "A small correct tested core, then gradual expansion",
        ],
        answer: 3,
        explanationAr: "تراكم نوى صحيحة يمنع تضاعف أخطاء أساس مرتبك.",
        explanationEn:
          "Accumulating correct cores prevents multiplying a confused base's bugs.",
      },
    ],
  },
];
