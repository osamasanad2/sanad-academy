import type { CourseLesson } from "@/data/course-types";

export const ctUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "problem-solving-strategies",
    titleAr:
      "استراتيجيات حل المشكلات: قوة غاشمة وجشعة وتقسيم ومحاكاة (Problem-Solving Strategies)",
    titleEn:
      "Problem-Solving Strategies: Brute Force, Greedy, Divide and Conquer, Simulation",
    summaryAr:
      "حين لا يظهر الحل مباشرة توجد استراتيجيات مجربة: القوة الغاشمة (Brute Force) تجرب كل الاحتمالات، والجشعة (Greedy) تأخذ الأفضل محليًا، والتقسيم والغزو (Divide and Conquer) ينصّف المشكلة، والمحاكاة (Simulation) تجرب نموذجًا آمنًا، والعمل عكسيًا (Working Backwards) يبدأ من الهدف. ستتعلم اختيار الاستراتيجية وحدود كل منها.",
    summaryEn:
      "When no solution appears directly, proven strategies exist: brute force tries all possibilities, greedy takes the locally best, divide and conquer halves the problem, simulation trials a safe model, and working backwards starts from the goal. You will learn choosing a strategy and each one's limits.",
    duration: "95 دقيقة",
    source: "https://www.khanacademy.org/computing/computer-science/algorithms",
    prerequisitesAr: [
      "كفاءة وBig-O ونمو الخطوات.",
      "بحث ثنائي بوصفه تقسيمًا للاحتمالات.",
    ],
    prerequisitesEn: [
      "Efficiency, Big-O, and step growth.",
      "Binary search as possibility division.",
    ],
    objectivesAr: [
      "تمييز خمس استراتيجيات حل ومواضع قوتها.",
      "تقدير كلفة القوة الغاشمة قبل تجربتها.",
      "فحص صلاحية الحل الجشع بمثال مضاد.",
      "تطبيق تقسيم وغزو على مشكلة قابلة للتنصيف.",
      "استخدام محاكاة وعمل عكسيًا بأمان.",
    ],
    objectivesEn: [
      "Distinguish five solving strategies and their strengths.",
      "Estimate brute-force cost before trying it.",
      "Check greedy validity with a counterexample.",
      "Apply divide and conquer to a halvable problem.",
      "Use simulation and working backwards safely.",
    ],
    explanationAr: [
      "القوة الغاشمة (Brute Force) تجربة كل الاحتمالات حتى النجاح: مضمونة إن كان فضاء الاحتمالات محدودًا، وقاتلة إن انفجر تركيبيًا. كلمة سر من أربعة أرقام عشرة آلاف احتمال تُجرب، ومن اثني عشر حرفًا فضاء فلكي لا يُجرب.",
      "الجشعة (Greedy) اختيار الأفضل محليًا كل خطوة أملًا في أمثل كلي: صرف مبلغ بأكبر عملات أولًا ينجح في أنظمة عملات قياسية ويفشل في أخرى مصممة ضده. الجشع يحتاج برهانًا أو مثالًا مضادًا قبل الوثوق.",
      "التقسيم والغزو (Divide and Conquer) تنصيف المشكلة وحل النصفين ودمج النتائج: بحث ثنائي وفرز دمج. قوته أن نصفين صغيرين أرخص بكثير من كل كبير، خاصة حين تكون كلفة الدمج رخيصة.",
      "المحاكاة (Simulation) بناء نموذج آمن وتجربة قرارات عليه قبل الواقع: جدولة افتراضية وميزانية تجريبية. والعمل عكسيًا (Working Backwards) بدء من الهدف المطلوب وسؤال ما الذي يسبقه مباشرة، حتى تصل لنقطة البداية.",
    ],
    explanationEn: [
      "Brute force tries every possibility until success: guaranteed if the possibility space is bounded, lethal if it explodes combinatorially. A four-digit password is ten thousand possibilities to try; twelve characters is an astronomical space never tried.",
      "Greedy chooses the locally best each step hoping for a global optimum: making change with largest coins first succeeds in standard coin systems and fails in others designed against it. Greedy needs proof or a counterexample before trust.",
      "Divide and conquer halves the problem, solves both halves, and merges results: binary search and merge sort. Its power is that two small halves are far cheaper than one big whole, especially when merging is cheap.",
      "Simulation builds a safe model and trials decisions on it before reality: a hypothetical schedule, a trial budget. Working backwards starts from the required goal asking what immediately precedes it, until reaching the starting point.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قوة غاشمة صغيرة: تجربة كل الأزواج (Start here: an easy example first)",
          en: "Start here: an easy example first — small brute force: trying all pairs",
        },
        paragraphs: {
          ar: [
            "أعداد قليلة نبحث فيها عن زوج مجموعه 10: نجرب كل الأزواج بلا ذكاء خاص. فضاء صغير فالقوة الغاشمة مضمونة ورخيصة هنا.",
            "شرح سطرًا سطرًا: (1) قائمة الأعداد الخمسة فضاء الاحتمالات الصغير. (2) حلقة خارجية تختار العنصر الأول من الزوج. (3) حلقة داخلية تختار الثاني بعده حتى لا يتكرر الزوج. (4) قرار: هل مجموع الزوج يساوي 10؟ (5) طباعة كل زوج ناجح؛ التجربة الشاملة لا تفوّت حلًا.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "A few numbers searched for a pair summing to 10: try all pairs with no special cleverness. The space is small, so brute force is guaranteed and cheap here.",
            "Line by line: (1) Five-number list is the small possibility space. (2) Outer loop chooses the pair's first item. (3) Inner loop chooses the second after it, avoiding repeated pairs. (4) Decision: does the pair sum to 10? (5) Print every successful pair; exhaustive trial misses no solution.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'numbers = [2, 7, 4, 6, 3]\nfor i in range(len(numbers)):\n    for j in range(i + 1, len(numbers)):\n        if numbers[i] + numbers[j] == 10:\n            print("pair:", numbers[i], numbers[j])',
          explanation: {
            ar: "تجربة شاملة مضمونة في فضاء صغير.",
            en: "Exhaustive trial guaranteed in a small space.",
          },
          expectedOutput: "pair: 7 3\npair: 4 6",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict before you run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقّع المكتوب قبل التشغيل يحوّل المثال من مشاهدة إلى تدريب تفكير؛ إن خالف التوقّع النتيجة فهذا هو موضع التعلم الحقيقي.",
            en: "A written prediction before running turns the example from watching into thinking practice; a mismatch is exactly where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "جشع العملات: نجاح قياسي وفشل بمثال مضاد (Greedy coins: standard success, counterexample failure)",
          en: "Greedy coins: standard success and counterexample failure",
        },
        paragraphs: {
          ar: [
            "صرف 30 بعملات 25 و10 و5 و1 جشعًا: 25 ثم 5، عملتان وهو الأمثل. لكن عملات 25 و20 و10 لصرف 40 جشعًا تعطي 25+10+5 بلا 5 أصلًا فيتعثر، بينما 20+20 أمثل. المثال المضاد الواحد يهدم ادعاء عمومية الجشع.",
            "القاعدة: استخدم الجشع حين تبرهنه خاصية المشكلة أو تختبره بمقارنة حلول شاملة على حالات صغيرة، وإلا فهو حدس سريع قد يخدع بصمت.",
          ],
          en: [
            "Making 30 with coins 25, 10, 5, 1 greedily: 25 then 5, two coins and optimal. But coins 25, 20, 10 for 40 greedily gives 25+10 then stuck without 5, while 20+20 is optimal. One counterexample demolishes greedy universality claims.",
            "The rule: use greedy when the problem's property proves it or test it against exhaustive solutions on small cases; otherwise it is a fast intuition that may silently deceive.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def greedy_change(amount, coins):\n    result = []\n    for coin in sorted(coins, reverse=True):\n        while amount >= coin:\n            result.append(coin)\n            amount -= coin\n    return result, amount\n\nprint(greedy_change(30, [25, 10, 5, 1]))\nprint(greedy_change(40, [25, 20, 10]))",
          explanation: {
            ar: "نجاح قياسي وفشل مكشوف بباقٍ غير مصروف.",
            en: "Standard success and failure exposed by unmade remainder.",
          },
          expectedOutput: "([25, 5], 0)\n([25, 10], 5)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فضاء احتمالات ينفجر تركيبيًا (Possibility spaces explode combinatorially)",
            en: "Warning: possibility spaces explode combinatorially",
          },
          body: {
            ar: "قبل القوة الغاشمة قدّر عدد الاحتمالات: كل عنصر إضافي قد يضاعف الفضاء، فتتحول دقائق إلى قرون.",
            en: "Before brute force estimate possibility count: each added item may double the space, turning minutes into centuries.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: اختر استراتيجيتك بحسب بنية المشكلة (Decision guide)",
          en: "Decision guide: Choose your strategy by problem structure",
        },
        paragraphs: {
          ar: ["لكل استراتيجية شرط قوة وحد انكسار معلن."],
          en: [
            "Each strategy has a strength condition and a declared breaking limit.",
          ],
        },
        table: {
          title: {
            ar: "اختر استراتيجيتك بحسب بنية المشكلة",
            en: "Choose your strategy by problem structure",
          },
          headers: {
            ar: ["الاستراتيجية", "تتألق حين", "تنكسر حين"],
            en: ["Strategy", "Shines when", "Breaks when"],
          },
          rows: [
            {
              cellsAr: [
                "قوة غاشمة (Brute Force)",
                "فضاء احتمالات صغير محدود",
                "انفجار تركيبي",
              ],
              cellsEn: [
                "Brute force",
                "Small bounded possibility space",
                "Combinatorial explosion",
              ],
            },
            {
              cellsAr: [
                "جشعة (Greedy)",
                "خاصية محلية تقود لأمثل كلي مبرهنة",
                "مثال مضاد واحد",
              ],
              cellsEn: [
                "Greedy",
                "Proven local property leading to global optimum",
                "One counterexample",
              ],
            },
            {
              cellsAr: [
                "تقسيم وغزو (Divide & Conquer)",
                "مشكلة تنصّف ودمج رخيص",
                "دمج أغلى من الحل",
              ],
              cellsEn: [
                "Divide and conquer",
                "Halvable problem, cheap merge",
                "Merge costlier than solving",
              ],
            },
            {
              cellsAr: [
                "محاكاة (Simulation)",
                "واقع خطر أو مكلف التجربة",
                "نموذج لا يشبه الواقع",
              ],
              cellsEn: [
                "Simulation",
                "Reality dangerous or costly to trial",
                "Model unlike reality",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: قوة غاشمة بلا تقدير فضاء",
          en: "Common mistake: brute force without space estimate",
        },
        body: {
          ar: "تجربة كل الاحتمالات في فضاء فلكي لا تنتهي؛ قدّر العدد قبل البدء.",
          en: "Trying all possibilities in an astronomical space never ends; estimate the count before starting.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: جشع بلا برهان أو اختبار",
          en: "Common mistake: greedy without proof or test",
        },
        body: {
          ar: "أفضل محلي قد يسرق أمثلًا كليًا؛ ابحث عن مثال مضاد صغير.",
          en: "Local best may steal the global optimum; search for a small counterexample.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: محاكاة بنموذج وهمي",
          en: "Common mistake: simulation with an imaginary model",
        },
        body: {
          ar: "نموذج يفترض ما يتمناه صانعه يعطي ثقة كاذبة؛ عايره ببيانات واقعية.",
          en: "A model assuming its maker's wishes gives false confidence; calibrate it with real data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تقدير فضاء كلمات سر",
          en: "Exercise 1: estimate password space",
        },
        prompt: {
          ar: "احسب احتمالات كلمة سر رقمية من 4 خانات ومن 8 خانات وقارن زمن تجربة ألف احتمال بالثانية.",
          en: "Compute possibilities for 4-digit and 8-digit numeric passwords and compare trial time at a thousand per second.",
        },
        requirements: {
          ar: ["فضاءان محسوبان.", "زمنان مقارنان بالأرقام."],
          en: ["Two spaces computed.", "Two times compared numerically."],
        },
        hint: {
          ar: "كل خانة رقمية عشرة احتمالات.",
          en: "Each digit has ten possibilities.",
        },
        solution: {
          language: "python",
          code: 'for digits in [4, 8]:\n    space = 10 ** digits\n    seconds = space / 1000\n    print(digits, "digits:", space, "possibilities,", seconds, "seconds")',
          explanation: {
            ar: "تقدير فضاء يسبق قرار القوة الغاشمة.",
            en: "Space estimation preceding the brute-force decision.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: عمل عكسيًا من هدف ادخار",
          en: "Exercise 2: working backwards from a savings goal",
        },
        prompt: {
          ar: "هدف ادخار 1200 في 6 أشهر: اعمل عكسيًا لحساب الادخار الشهري والأسبوعي التقريبي.",
          en: "Savings goal 1200 in 6 months: work backwards to monthly and approximate weekly saving.",
        },
        requirements: {
          ar: ["بدء من الهدف النهائي.", "خطوات سابقة محسوبة ومطبوعة."],
          en: [
            "Starting from the final goal.",
            "Preceding steps computed and printed.",
          ],
        },
        hint: {
          ar: "اقسم الهدف على المدة المتاحة.",
          en: "Divide the goal by available duration.",
        },
        solution: {
          language: "python",
          code: 'goal = 1200\nmonths = 6\nmonthly = goal / months\nweekly = monthly / 4\nprint("goal:", goal)\nprint("monthly saving:", monthly)\nprint("weekly saving approx:", weekly)',
          explanation: {
            ar: "من الهدف إلى خطوة اليوم عكسيًا.",
            en: "From goal back to today's step.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قوة غاشمة مضمونة في فضاء صغير وقاتلة في منفجر.",
      "جشع يحتاج برهانًا أو اختبار مثال مضاد.",
      "تقسيم وغزو ينصّف المشكلة ويدمج رخيصًا.",
      "محاكاة آمنة بنموذج معاير بالواقع.",
      "عمل عكسيًا يبدأ من الهدف إلى خطوة اليوم.",
    ],
    takeawaysEn: [
      "Brute force guaranteed in small space, lethal in exploding.",
      "Greedy needs proof or counterexample testing.",
      "Divide and conquer halves the problem and merges cheaply.",
      "Safe simulation uses a reality-calibrated model.",
      "Working backwards starts from goal to today's step.",
    ],
    glossary: [
      {
        term: "القوة الغاشمة (Brute Force)",
        definition: {
          ar: "تجربة كل الاحتمالات حتى النجاح.",
          en: "Trying every possibility until success.",
        },
      },
      {
        term: "الجشعة (Greedy)",
        definition: {
          ar: "اختيار الأفضل محليًا كل خطوة.",
          en: "Choosing the locally best each step.",
        },
      },
      {
        term: "التقسيم والغزو (Divide and Conquer)",
        definition: {
          ar: "تنصيف المشكلة وحل الأجزاء ودمجها.",
          en: "Halving the problem, solving parts, merging.",
        },
      },
      {
        term: "المحاكاة (Simulation)",
        definition: {
          ar: "تجربة قرارات على نموذج آمن قبل الواقع.",
          en: "Trialing decisions on a safe model before reality.",
        },
      },
      {
        term: "المثال المضاد (Counterexample)",
        definition: {
          ar: "حالة واحدة تهدم ادعاء عمومية قاعدة.",
          en: "One case demolishing a rule's universality claim.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — استراتيجية تناسب بنية المشكلة\nstrategies = ["brute force", "greedy", "divide", "simulate", "backwards"]\nfor s in strategies:\n    print("strategy:", s)',
    quiz: [
      {
        questionAr:
          "كلمة سر رقمية 4 خانات منسية وحاسوب يجرب ألفًا بالثانية. الاستراتيجية المعقولة؟",
        questionEn:
          "A forgotten 4-digit numeric password, computer trying a thousand per second. Reasonable strategy?",
        optionsAr: [
          "قوة غاشمة: عشرة آلاف احتمال تنتهي في ثوانٍ",
          "محاكاة اجتماعية",
          "جشع عملات",
          "تجاهل الحساب",
        ],
        optionsEn: [
          "Brute force: ten thousand possibilities end in seconds",
          "Social simulation",
          "Coin greedy",
          "Ignore the account",
        ],
        answer: 0,
        explanationAr: "فضاء صغير محدود يجعل الشمول مضمونًا ورخيصًا.",
        explanationEn:
          "Small bounded space makes exhaustiveness guaranteed and cheap.",
      },
      {
        questionAr:
          "خوارزمية جشعة نجحت على عشر حالات تجريبية. حكم الوثوق بها إنتاجيًا؟",
        questionEn:
          "A greedy algorithm succeeded on ten test cases. Trust it in production?",
        optionsAr: [
          "نعم فورًا",
          "لا قبل برهان خاصية أو بحث مثال مضاد ومقارنة شاملة صغيرة",
          "نعم إن كانت سريعة",
          "نعم إن أعجبت الفريق",
        ],
        optionsEn: [
          "Yes immediately",
          "Not before a property proof or counterexample search and small exhaustive comparison",
          "Yes if fast",
          "Yes if the team likes it",
        ],
        answer: 1,
        explanationAr: "أفضل محلي قد يخدع في حالة غير مجربة.",
        explanationEn: "Local best may deceive in an untried case.",
      },
      {
        questionAr:
          "مشكلة تنصّف طبيعيًا ودمج نتائجها رخيص. الاستراتيجية المتألقة؟",
        questionEn:
          "A problem halving naturally with cheap result merging. The shining strategy?",
        optionsAr: [
          "قوة غاشمة شاملة",
          "جشع بلا اختبار",
          "التقسيم والغزو (Divide and Conquer)",
          "عمل عكسيًا فقط",
        ],
        optionsEn: [
          "Exhaustive brute force",
          "Untested greedy",
          "Divide and conquer",
          "Working backwards only",
        ],
        answer: 2,
        explanationAr: "نصفان صغيران أرخص من كل كبير.",
        explanationEn: "Two small halves are cheaper than one big whole.",
      },
      {
        questionAr:
          "تجربة خطة إخلاء مبنى على نموذج حاسوبي قبل تمرين واقعي. الاستراتيجية؟",
        questionEn:
          "Trialing a building evacuation plan on a computer model before a real drill. The strategy?",
        optionsAr: [
          "قوة غاشمة",
          "جشعة",
          "بحث خطي",
          "محاكاة (Simulation) آمنة معايرة ببيانات واقعية",
        ],
        optionsEn: [
          "Brute force",
          "Greedy",
          "Linear search",
          "Simulation, safe and calibrated with real data",
        ],
        answer: 3,
        explanationAr: "واقع خطر يُجرَّب على نموذج أولًا.",
        explanationEn: "Dangerous reality is trialed on a model first.",
      },
    ],
  },
  {
    slug: "constraints-tradeoffs-optimization",
    titleAr:
      "القيود والمقايضات والتحسين: لا حل مجاني (Constraints, Trade-offs, Optimization)",
    titleEn: "Constraints, Trade-offs, and Optimization: No Free Solution",
    summaryAr:
      "كل حل حقيقي يعيش داخل قيود (Constraints) ويقايض (Trade-offs) بين وقت وكلفة وجودة وأمان، والتحسين (Optimization) بحث عن أفضل توازن لا كمال مطلق. ستتعلم صياغة دالة هدف (Objective Function)، وحدود باريتو (Pareto Frontier)، وقرارات موثقة بمعايير معلنة.",
    summaryEn:
      "Every real solution lives within constraints and trades off time, cost, quality, and safety; optimization seeks the best balance, not absolute perfection. You will learn formulating an objective function, the Pareto frontier, and decisions documented with declared criteria.",
    duration: "90 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/",
    prerequisitesAr: [
      "استراتيجيات حل وحدود كل منها.",
      "قيود في صياغة المشكلة وكفاءة Big-O.",
    ],
    prerequisitesEn: [
      "Solving strategies and their limits.",
      "Constraints in framing and Big-O efficiency.",
    ],
    objectivesAr: [
      "تمييز قيد صلب من تفضيل قابل للمقايضة.",
      "صياغة دالة هدف بمعايير وأوزان معلنة.",
      "رسم حدود باريتو لحلول متنافسة.",
      "توثيق قرار مقايضة بمبررات قابلة للمراجعة.",
      "إدراك أن التحسين بلا قيود وهم خطير.",
    ],
    objectivesEn: [
      "Distinguish a hard constraint from a tradable preference.",
      "Formulate an objective function with declared criteria and weights.",
      "Draw the Pareto frontier of competing solutions.",
      "Document a trade-off decision with reviewable justifications.",
      "Realize optimization without constraints is a dangerous illusion.",
    ],
    explanationAr: [
      "القيد الصلب (Hard Constraint) حد لا يجوز كسره: قانون وسلامة وميزانية قصوى وموعد نهائي. والتفضيل (Preference) ما تتمناه وقابل للمقايضة: سرعة أعلى أو واجهة أجمل. خلطهما يجعل كل شيء «ضروريًا» فلا يُقرر شيء.",
      "دالة الهدف (Objective Function) ترجمة «الأفضل» إلى حساب: نقاط للسعر والسرعة والجودة بأوزان معلنة. بلا أوزان معلنة يخفي كل مقيّم ذوقه في كلمة «أفضل» فتتصادم القرارات بلا معيار حسم.",
      "حدود باريتو (Pareto Frontier) مجموعة حلول لا يهيمن أحدها على آخر في كل المعايير: أرخص وأبطأ، وأغلى وأسرع، ومتوسط متوازن. التحسين الحقيقي اختيار نقطة على الحدود بحسب أولويات معلنة، لا ادعاء حل يفوز في كل شيء.",
      "وثّق المقايضة: ماذا كسبنا وماذا دفعنا ولماذا قبلنا؟ قرار موثق يُراجع ويُعدّل حين تتغير الأولويات، وقرار صامت يتحول لغزًا يخشى الجميع لمسه.",
    ],
    explanationEn: [
      "A hard constraint must not break: law, safety, maximum budget, final deadline. A preference is what you wish for and can trade: higher speed or prettier interface. Confusing them makes everything necessary so nothing gets decided.",
      "An objective function translates best into calculation: points for price, speed, and quality with declared weights. Without declared weights each evaluator hides taste inside the word best, so decisions collide with no deciding criterion.",
      "The Pareto frontier is the set of solutions none dominating another on all criteria: cheaper and slower, pricier and faster, balanced middle. Real optimization chooses a frontier point by declared priorities, not claiming a solution winning at everything.",
      "Document the trade-off: what did we gain, what did we pay, why did we accept? A documented decision is reviewed and adjusted when priorities change; a silent decision becomes a mystery everyone fears touching.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — اختيار هاتف بنقاط معلنة (Start here: an easy example first)",
          en: "Start here: an easy example first — choosing a phone with declared points",
        },
        paragraphs: {
          ar: [
            "هاتفان: واحد أرخص وآخر أسرع. دالة هدف بسيطة تجمع نقاط السعر والأداء بأوزان معلنة فيفوز واحد بحساب قابل للمراجعة لا بانطباع.",
            "شرح سطرًا سطرًا: (1) هاتفان بنقاط سعر وأداء؛ السعر الأعلى نقاطًا يعني أرخص. (2) حلقة تمر على كل هاتف بنقاطه. (3) دالة الهدف: وزن السعر ضعف الأداء لأن الميزانية أولوية معلنة. (4) طباعة مجموع كل هاتف لمقارنة عادلة بنفس المعيار.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "Two phones: one cheaper, another faster. A simple objective function sums price and performance points with declared weights, so one wins by reviewable calculation, not impression.",
            "Line by line: (1) Two phones with price and performance points; higher price points mean cheaper. (2) Loop visits each phone with its points. (3) Objective function: price weight double performance because budget is declared priority. (4) Prints each phone's total for fair same-criterion comparison.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'phones = [("Budget", 8, 5), ("Fast", 4, 9)]\nfor name, price_score, speed_score in phones:\n    total = price_score * 2 + speed_score\n    print(name, "total score:", total)',
          explanation: {
            ar: "أوزان معلنة تحسم «الأفضل» بحساب.",
            en: "Declared weights settle best by calculation.",
          },
          expectedOutput: "Budget total score: 21\nFast total score: 17",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict before you run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقّع المكتوب قبل التشغيل يحوّل المثال من مشاهدة إلى تدريب تفكير؛ إن خالف التوقّع النتيجة فهذا هو موضع التعلم الحقيقي.",
            en: "A written prediction before running turns the example from watching into thinking practice; a mismatch is exactly where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "حدود باريتو: لا حل يفوز في كل شيء (Pareto frontier: no solution wins everything)",
          en: "Pareto frontier: no solution wins everything",
        },
        paragraphs: {
          ar: [
            "ثلاث خطط توصيل: رخيصة بطيئة، ومتوسطة متوازنة، وسريعة غالية. لا خطة تهيمن على أخرى في السعر والسرعة معًا، فكلها على حدود باريتو. اختيارك يعلن أولويتك: مال أم وقت أم توازن.",
            "خطة رابعة غالية وبطيئة معًا مهيمن عليها وتُستبعد فورًا. فحص الهيمنة ينظّف الخيارات قبل جدل الأولويات، فيضيق النقاش لحلول جديرة فعلًا.",
          ],
          en: [
            "Three delivery plans: cheap slow, balanced middle, fast expensive. No plan dominates another on price and speed together, so all sit on the Pareto frontier. Your choice declares your priority: money, time, or balance.",
            "A fourth plan expensive and slow together is dominated and excluded immediately. Dominance checking cleans options before priority debate, narrowing discussion to truly worthy solutions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'plans = [("cheap-slow", 10, 5), ("balanced", 20, 3), ("fast-expensive", 40, 1), ("bad", 50, 6)]\nfor name, cost, days in plans:\n    dominated = any(c <= cost and d <= days and (c < cost or d < days)\n                    for _, c, d in plans if _ != name)\n    print(name, "cost", cost, "days", days, "dominated:" if dominated else "on frontier")',
          explanation: {
            ar: "فحص هيمنة يستبعد خطة غالية بطيئة معًا.",
            en: "Dominance check excluding an expensive-and-slow plan.",
          },
          expectedOutput:
            "cheap-slow cost 10 days 5 on frontier\nbalanced cost 20 days 3 on frontier\nfast-expensive cost 40 days 1 on frontier\nbad cost 50 days 6 dominated:",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تحسين معيار واحد قد يدمر آخر (Optimizing one criterion may destroy another)",
            en: "Note: optimizing one criterion may destroy another",
          },
          body: {
            ar: "سرعة قصوى بلا أمان، وسعر أدنى بلا جودة: دالة هدف ناقصة تنتج وحشًا مطيعًا لمعيارها الوحيد.",
            en: "Maximum speed without safety, minimum price without quality: an incomplete objective function produces a monster obedient to its sole criterion.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: قيد صلب أم تفضيل قابل للمقايضة؟ (Decision guide)",
          en: "Decision guide: Hard constraint or tradable preference?",
        },
        paragraphs: {
          ar: ["تصنيف صحيح يحرر القرار من جمود «كل شيء ضروري»."],
          en: [
            "Correct classification frees decisions from everything-is-necessary rigidity.",
          ],
        },
        table: {
          title: {
            ar: "قيد صلب أم تفضيل قابل للمقايضة؟",
            en: "Hard constraint or tradable preference?",
          },
          headers: {
            ar: ["العنصر", "التصنيف", "التعامل"],
            en: ["Item", "Classification", "Handling"],
          },
          rows: [
            {
              cellsAr: ["قانون حماية بيانات", "قيد صلب (Hard)", "لا يُكسر أبدًا"],
              cellsEn: [
                "Data-protection law",
                "Hard constraint",
                "Never broken",
              ],
            },
            {
              cellsAr: ["ميزانية قصوى معتمدة", "قيد صلب", "سقف لا يُتجاوز"],
              cellsEn: [
                "Approved maximum budget",
                "Hard constraint",
                "Ceiling not exceeded",
              ],
            },
            {
              cellsAr: [
                "سرعة أعلى مرغوبة",
                "تفضيل (Preference)",
                "يُقايض بسعر وجودة",
              ],
              cellsEn: [
                "Higher speed desired",
                "Preference",
                "Traded against price and quality",
              ],
            },
            {
              cellsAr: ["لون واجهة مفضل", "تفضيل", "يُضحى به عند الحاجة"],
              cellsEn: [
                "Preferred interface color",
                "Preference",
                "Sacrificed when needed",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: كل شيء قيد صلب",
          en: "Common mistake: everything is a hard constraint",
        },
        body: {
          ar: "تضخم الضروريات يشل القرار؛ اسأل عن كل عنصر: ماذا يحدث إن كُسر؟",
          en: "Inflated necessities paralyze decisions; ask of each item: what happens if broken?",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: أوزان مخفية في «الأفضل»",
          en: "Common mistake: weights hidden inside best",
        },
        body: {
          ar: "مقيّمون بأذواق مختلفة يتصادمون بلا معيار؛ أعلن الأوزان قبل الحساب.",
          en: "Evaluators with different tastes collide without criterion; declare weights before calculating.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: تحسين معيار وحيد",
          en: "Common mistake: optimizing a sole criterion",
        },
        body: {
          ar: "أرخص حل يدمر جودة وأمانًا لم يدخلا دالة الهدف؛ راجع اكتمال المعايير.",
          en: "Cheapest solution destroys quality and safety absent from the objective; review criterion completeness.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: دالة هدف بأوزان معلنة",
          en: "Exercise 1: objective function with declared weights",
        },
        prompt: {
          ar: "قيّم ثلاث دورات تدريبية بسعر وجودة ومدة بأوزان تعلنها، واطبع الفائزة.",
          en: "Evaluate three training courses by price, quality, and duration with weights you declare; print the winner.",
        },
        requirements: {
          ar: ["أوزان مكتوبة في تعليق.", "فائزة بحساب قابل للمراجعة."],
          en: [
            "Weights written in a comment.",
            "Winner by reviewable calculation.",
          ],
        },
        hint: {
          ar: "نقاط أعلى تعني أفضل في كل معيار.",
          en: "Higher points mean better on each criterion.",
        },
        solution: {
          language: "python",
          code: '# weights: quality x3, price x2, duration x1 (higher points better)\ncourses = [("A", 6, 9, 5), ("B", 9, 6, 8), ("C", 7, 8, 7)]\nbest = None\nfor name, price, quality, duration in courses:\n    score = quality * 3 + price * 2 + duration\n    print(name, score)\n    if best is None or score > best[1]:\n        best = (name, score)\nprint("winner:", best)',
          explanation: {
            ar: "أولويات معلنة تحسم اختيارًا قابلًا للنقاش العادل.",
            en: "Declared priorities settle a fairly debatable choice.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: استبعاد مهيمن عليه",
          en: "Exercise 2: exclude dominated options",
        },
        prompt: {
          ar: "من خطط سفر بسعر ومدة استبعد كل خطة أغلى وأبطأ من أخرى معًا.",
          en: "From travel plans by price and duration, exclude every plan both pricier and slower than another.",
        },
        requirements: {
          ar: ["فحص هيمنة برمجي.", "حدود باريتو مطبوعة."],
          en: ["Programmatic dominance check.", "Pareto frontier printed."],
        },
        hint: {
          ar: "مهيمن عليها تعني أسوأ في المعيارين معًا.",
          en: "Dominated means worse on both criteria together.",
        },
        solution: {
          language: "python",
          code: 'plans = [("bus", 50, 8), ("train", 90, 4), ("plane", 200, 1), ("slow-car", 120, 9)]\nfor name, cost, hours in plans:\n    dominated = any(c <= cost and h <= hours and (c < cost or h < hours)\n                    for n, c, h in plans if n != name)\n    print(name, "excluded" if dominated else "frontier")',
          explanation: {
            ar: "تنظيف خيارات قبل جدل الأولويات.",
            en: "Cleaning options before priority debate.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قيد صلب لا يُكسر وتفضيل يُقايض.",
      "دالة هدف بأوزان معلنة تحسم الأفضل.",
      "حدود باريتو حلول لا يهيمن أحدها على آخر.",
      "استبعد المهيمن عليه قبل جدل الأولويات.",
      "وثّق ماذا كسبت وماذا دفعت ولماذا.",
    ],
    takeawaysEn: [
      "Hard constraints never break; preferences trade.",
      "Objective function with declared weights settles best.",
      "Pareto frontier solutions dominate none of each other.",
      "Exclude dominated options before priority debate.",
      "Document what you gained, paid, and why.",
    ],
    glossary: [
      {
        term: "القيد الصلب (Hard Constraint)",
        definition: {
          ar: "حد لا يجوز للحل كسره أبدًا.",
          en: "A limit the solution must never break.",
        },
      },
      {
        term: "المقايضة (Trade-off)",
        definition: {
          ar: "كسب في معيار مقابل دفع في آخر.",
          en: "Gain on one criterion paid on another.",
        },
      },
      {
        term: "دالة الهدف (Objective Function)",
        definition: {
          ar: "حساب الأفضل بمعايير وأوزان معلنة.",
          en: "Calculating best with declared criteria and weights.",
        },
      },
      {
        term: "حدود باريتو (Pareto Frontier)",
        definition: {
          ar: "حلول لا يهيمن أحدها على آخر في كل المعايير.",
          en: "Solutions none dominating another on all criteria.",
        },
      },
      {
        term: "التحسين (Optimization)",
        definition: {
          ar: "بحث أفضل توازن داخل قيود لا كمال مطلق.",
          en: "Seeking best balance within constraints, not absolute perfection.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — لا حل مجاني: كسب ودفع موثقان\nprint("gain: speed | pay: cost | why: deadline is hard")',
    quiz: [
      {
        questionAr:
          "فريق يرفض كل حل لأن السرعة والسعر والجمال كلها «ضرورية قصوى». التشخيص؟",
        questionEn:
          "A team rejects every solution because speed, price, and beauty are all top necessities. Diagnosis?",
        optionsAr: [
          "دقة هندسية مثالية",
          "خلط تفضيلات قابلة للمقايضة بقيود صلبة فشلّ القرار",
          "حدود باريتو فارغة",
          "لا مشكلة",
        ],
        optionsEn: [
          "Perfect engineering precision",
          "Confusing tradable preferences with hard constraints, paralyzing decision",
          "Empty Pareto frontier",
          "No problem",
        ],
        answer: 1,
        explanationAr: "تصنيف القيد والتفضيل يحرر المقايضة.",
        explanationEn:
          "Classifying constraint versus preference frees trade-offs.",
      },
      {
        questionAr: "خطتان: أرخص وأبطأ، وأغلى وأسرع. علاقتهما بحدود باريتو؟",
        questionEn:
          "Two plans: cheaper slower, pricier faster. Their Pareto relation?",
        optionsAr: [
          "الأرخص تهيمن دائمًا",
          "الأسرع تهيمن دائمًا",
          "كلتاهما على الحدود؛ لا هيمنة لأي منهما على الأخرى",
          "كلتاهما مستبعدة",
        ],
        optionsEn: [
          "Cheaper always dominates",
          "Faster always dominates",
          "Both on the frontier; neither dominates the other",
          "Both excluded",
        ],
        answer: 2,
        explanationAr: "الاختيار بينهما إعلان أولوية لا حساب هيمنة.",
        explanationEn:
          "Choosing between them declares priority, not dominance calculation.",
      },
      {
        questionAr: "دالة هدف سعر فقط اختارت موردًا رخيصًا ينهار أمنيًا. الخلل؟",
        questionEn:
          "A price-only objective chose a cheap supplier collapsing on security. The flaw?",
        optionsAr: [
          "السعر منخفض جدًا",
          "المورد سريع",
          "لا خلل",
          "معيار وحيد ناقص أهمل أمانًا مؤثرًا في القرار",
        ],
        optionsEn: [
          "Price too low",
          "Supplier too fast",
          "No flaw",
          "Incomplete sole criterion neglecting decision-relevant security",
        ],
        answer: 3,
        explanationAr: "اكتمال المعايير قبل أوزانها.",
        explanationEn: "Criterion completeness before their weights.",
      },
      {
        questionAr: "قيمة توثيق مقايضة قرار بعد سنة؟",
        questionEn: "Value of documenting a decision trade-off after a year?",
        optionsAr: [
          "مراجعة المبررات وتعديلها حين تتغير الأولويات بلا لغز",
          "لا قيمة",
          "تجميل أرشيف فقط",
          "إبطاء الفريق",
        ],
        optionsEn: [
          "Reviewing justifications and adjusting when priorities change, without mystery",
          "No value",
          "Archive beautification only",
          "Slowing the team",
        ],
        answer: 0,
        explanationAr: "قرار موثق يُراجع، وصامت يُخاف لمسه.",
        explanationEn:
          "Documented decisions get reviewed; silent ones feared to touch.",
      },
    ],
  },
  {
    slug: "testing-verification-generalization",
    titleAr:
      "اختبار الحل والتحقق والتعميم: هل يعمل دائمًا؟ (Testing, Verification, Generalization)",
    titleEn: "Testing, Verification, and Generalization: Does It Always Work?",
    summaryAr:
      "حل يعمل على مثال واحد لم يُثبت بعد. الاختبار (Testing) تجربة حالات مصممة، والتحقق (Verification) إثبات منطقي بثابت حلقة (Loop Invariant) أو استقراء، والتعميم (Generalization) نقل الحل لحالات أوسع بحدود معلنة. ستتعلم تصميم حالات اختبار تغطي الحدود والفروع.",
    summaryEn:
      "A solution working on one example is not yet proven. Testing trials designed cases, verification proves logically with a loop invariant or induction, and generalization transfers the solution to wider cases with declared limits. You will learn designing test cases covering boundaries and branches.",
    duration: "90 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/",
    prerequisitesAr: [
      "تصحيح منهجي واختبار منع تكرار.",
      "حالات حدية وجدول حقيقة.",
    ],
    prerequisitesEn: [
      "Systematic debugging and regression tests.",
      "Edge cases and truth tables.",
    ],
    objectivesAr: [
      "تصميم حالات اختبار تغطي فروعًا وحدودًا.",
      "تمييز اختبار يكشف عطلًا من تحقق يثبت صحة.",
      "صياغة ثابت حلقة يبرهن نتيجة خوارزمية.",
      "تعميم حل بحدود صلاحية معلنة.",
      "بناء مجموعة اختبار صغيرة عالية القيمة.",
    ],
    objectivesEn: [
      "Design test cases covering branches and boundaries.",
      "Distinguish testing revealing faults from verification proving correctness.",
      "Formulate a loop invariant proving an algorithm's result.",
      "Generalize a solution with declared validity limits.",
      "Build a small high-value test suite.",
    ],
    explanationAr: [
      "الاختبار (Testing) تجربة حالات مصممة لكشف العطل: حالة ناجحة نموذجية، وحالة حدية عند كل حد، وحالة رافضة، ومدخل فارغ أو ضخم. اختبار يعيد تأكيد ما تعرفه أصلًا قيمته قليلة؛ صمّم حالات تحاول كسر حلك.",
      "تغطية الفروع (Branch Coverage) تعني أن كل فرع قرار نُفّذ في اختبار واحد على الأقل. فرع لم يُختبر فرع مجهول السلوك، وغالبًا يسكنه العطل الذي سيظهر في الإنتاج أمام أهم عميل.",
      "التحقق (Verification) أقوى من الاختبار: ثابت الحلقة (Loop Invariant) عبارة صحيحة قبل كل تكرار وبعده تبرهن النتيجة النهائية. في حلقة مجموع: «المجموع يساوي مجموع العناصر المفحوصة حتى الآن» ثابت يقود لصحة النتيجة عند الانتهاء.",
      "التعميم (Generalization) نقل حل مثبت لحالات أوسع بحدود معلنة: دالة متوسط أعداد تعمل لأي قائمة غير فارغة، لا لقوائم نصوص. تعميم بلا حدود ادعاء، وتعميم بحدود موثقة أداة يعتمد عليها.",
    ],
    explanationEn: [
      "Testing trials designed cases to reveal faults: a typical passing case, a boundary case at each limit, a failing case, and empty or huge input. A test reconfirming what you already know has little value; design cases trying to break your solution.",
      "Branch coverage means every decision branch executes in at least one test. An untested branch has unknown behavior, and usually houses the fault appearing in production before your most important customer.",
      "Verification is stronger than testing: a loop invariant is a statement true before and after each iteration proving the final result. In a sum loop, the total equals the sum of items checked so far is an invariant leading to result correctness at termination.",
      "Generalization transfers a proven solution to wider cases with declared limits: a number-average function works for any non-empty list, not text lists. Generalization without limits is a claim; with documented limits, a dependable tool.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — اختبار دالة متوسط بثلاث حالات (Start here: an easy example first)",
          en: "Start here: an easy example first — testing an average function with three cases",
        },
        paragraphs: {
          ar: [
            "دالة متوسط تُختبر بقائمة نموذجية وعنصر واحد وقائمة فارغة. ثلاث حالات صغيرة تغطي السلوك الأساسي والحدي والرافض.",
            "شرح سطرًا سطرًا: (1) تعريف دالة المتوسط بمدخل قائمة أعداد. (2) قرار حالة حدية: قائمة فارغة؟ (3) إرجاع None معلنًا بدل انهيار قسمة على صفر. (4) حساب المتوسط مجموعًا مقسومًا على العدد. (5) حالة نموذجية: متوسط 10 و20 و30 يساوي 20. (6) حالة عنصر واحد حدية: المتوسط هو العنصر نفسه. (7) حالة فارغة رافضة: None بلا انهيار.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "An average function tested with a typical list, one item, and an empty list. Three small cases cover basic, boundary, and failing behavior.",
            "Line by line: (1) Defines average function taking a number list. (2) Edge-case decision: empty list? (3) Returns declared None instead of division-by-zero crash. (4) Computes average as sum divided by count. (5) Typical case: average of 10, 20, 30 equals 20. (6) One-item boundary case: average is the item itself. (7) Empty failing case: None without crashing.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def average(numbers):\n    if not numbers:\n        return None\n    return sum(numbers) / len(numbers)\n\nprint(average([10, 20, 30]))\nprint(average([7]))\nprint(average([]))",
          explanation: {
            ar: "ثلاث حالات تغطي نموذجيًا وحديًا وفارغًا.",
            en: "Three cases covering typical, boundary, and empty.",
          },
          expectedOutput: "20.0\n7.0\nNone",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict before you run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقّع المكتوب قبل التشغيل يحوّل المثال من مشاهدة إلى تدريب تفكير؛ إن خالف التوقّع النتيجة فهذا هو موضع التعلم الحقيقي.",
            en: "A written prediction before running turns the example from watching into thinking practice; a mismatch is exactly where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "ثابت حلقة يبرهن مجموعًا (A loop invariant proving a sum)",
          en: "A loop invariant proving a sum",
        },
        paragraphs: {
          ar: [
            "حلقة تجمع أعدادًا: قبل أي تكرار المجموع صفر يساوي مجموع لا عناصر مفحوصة، وكل تكرار يضيف عنصرًا جديدًا للمجموع وللمفحوصة معًا فيبقى الثابت صحيحًا، وعند الانتهاء فُحصت كل العناصر فالمجموع كلي صحيح بيقين منطقي لا بتجربة واحدة.",
            "صياغة الثابت تجبرك على فهم خوارزميتك فهمًا يصطاد خطأ التهيئة وخطأ الحدود قبل أي تشغيل. من لا يستطيع صياغة ثابت حلقته لا يفهمها بعد فهمًا كاملًا.",
          ],
          en: [
            "A loop summing numbers: before any iteration total zero equals sum of no checked items; each iteration adds a new item to both total and checked set, keeping the invariant true; at termination all items are checked, so the total is certainly correct by logic, not one trial.",
            "Formulating the invariant forces understanding that catches initialization and boundary errors before any run. Whoever cannot state their loop's invariant does not yet fully understand it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'numbers = [4, 8, 15, 16]\ntotal = 0\nchecked = 0\nfor n in numbers:\n    total += n\n    checked += 1\n    print("checked", checked, "running total", total)\nprint("final total:", total)',
          explanation: {
            ar: "ثابت ظاهر: مجموع مرحلي يساوي مجموع المفحوص.",
            en: "Visible invariant: running total equals checked sum.",
          },
          expectedOutput:
            "checked 1 running total 4\nchecked 2 running total 12\nchecked 3 running total 27\nchecked 4 running total 43\nfinal total: 43",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صمّم اختبارًا يحاول كسر حلك (Design a test trying to break your solution)",
            en: "Tip: design a test trying to break your solution",
          },
          body: {
            ar: "حالة تؤكد نجاحك المتوقع مريحة قليلة القيمة؛ حد وفارغ وضخم ورافض حالات تصطاد أعطالًا حقيقية.",
            en: "A case confirming expected success is comfortable and low-value; boundary, empty, huge, and failing cases catch real faults.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: مجموعة اختبار صغيرة عالية القيمة (Decision guide)",
          en: "Decision guide: A small high-value test suite",
        },
        paragraphs: {
          ar: ["خمس فئات حالات تغطي أكثر أعطال الخوارزميات اليومية."],
          en: ["Five case categories cover most daily algorithm faults."],
        },
        table: {
          title: {
            ar: "مجموعة اختبار صغيرة عالية القيمة",
            en: "A small high-value test suite",
          },
          headers: {
            ar: ["فئة الحالة", "مثال", "عطل تصطاده"],
            en: ["Case category", "Example", "Fault it catches"],
          },
          rows: [
            {
              cellsAr: [
                "نموذجية (Typical)",
                "قائمة عادية متوسطة",
                "خطأ منطق أساسي",
              ],
              cellsEn: ["Typical", "Ordinary medium list", "Basic logic error"],
            },
            {
              cellsAr: [
                "حدية (Boundary)",
                "قيمة عند الحد تمامًا",
                "تساوٍ مستبعد خطأ",
              ],
              cellsEn: [
                "Boundary",
                "Value exactly at limit",
                "Wrongly excluded equality",
              ],
            },
            {
              cellsAr: [
                "فارغة (Empty)",
                "قائمة بلا عناصر",
                "قسمة على صفر وانهيار",
              ],
              cellsEn: [
                "Empty",
                "List with no items",
                "Division by zero and crash",
              ],
            },
            {
              cellsAr: ["ضخمة (Huge)", "مليون عنصر", "نمو كلفة منفجر"],
              cellsEn: ["Huge", "A million items", "Exploding cost growth"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: اختبار حالة النجاح فقط",
          en: "Common mistake: testing success case only",
        },
        body: {
          ar: "حلول تنجح نموذجيًا وتنهار حديًا؛ صمّم حالات كسر لا تأكيد.",
          en: "Solutions succeeding typically and collapsing at boundaries; design breaking, not confirming, cases.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: فرع لم يُختبر قط",
          en: "Common mistake: a branch never tested",
        },
        body: {
          ar: "فرع رفض مجهول السلوك يسكنه عطل إنتاج؛ غطِّ كل فرع مرة على الأقل.",
          en: "Unknown-behavior refusal branch houses a production fault; cover every branch at least once.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: تعميم بلا حدود",
          en: "Common mistake: generalization without limits",
        },
        body: {
          ar: "دالة أعداد تُدّعى لكل مدخل تنهار عند نص؛ أعلن مجال الصلاحية.",
          en: "A number function claimed for every input collapses on text; declare validity domain.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مجموعة اختبار خصم",
          en: "Exercise 1: discount test suite",
        },
        prompt: {
          ar: "ابنِ مجموعة اختبار لقاعدة خصم تغطي كل فرع وحد 90 تمامًا، مع نتيجة متوقعة لكل حالة.",
          en: "Build a discount-rule test suite covering every branch and the exact 90 boundary, with expected result per case.",
        },
        requirements: {
          ar: ["كل فرع مغطى مرة على الأقل.", "حالة حدية 90 موجودة."],
          en: [
            "Every branch covered at least once.",
            "Boundary 90 case present.",
          ],
        },
        hint: {
          ar: "ثلاث حالات لثلاثة فروع.",
          en: "Three cases for three branches.",
        },
        solution: {
          language: "python",
          code: 'def discount(is_student, average):\n    if is_student and average >= 90:\n        return 30\n    if is_student:\n        return 10\n    return 0\n\ncases = [((True, 90), 30), ((True, 70), 10), ((False, 95), 0)]\nfor args, expected in cases:\n    got = discount(*args)\n    print(args, "pass" if got == expected else f"FAIL got {got}")',
          explanation: {
            ar: "تغطية فروع وحد في مجموعة صغيرة حاسمة.",
            en: "Branch and boundary coverage in a small decisive suite.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: ثابت حلقة أكبر قيمة",
          en: "Exercise 2: largest-value loop invariant",
        },
        prompt: {
          ar: "صِغ ثابت حلقة بحث عن أكبر قيمة في تعليق، ونفّذ الحلقة مطبعًا الأكبر المرحلي.",
          en: "State a largest-value search loop invariant in a comment; implement the loop printing running largest.",
        },
        requirements: {
          ar: ["ثابت مكتوب بلغة واضحة.", "أكبر مرحلي مطبوع كل خطوة."],
          en: [
            "Invariant written in clear language.",
            "Running largest printed each step.",
          ],
        },
        hint: {
          ar: "ابدأ الأكبر من أول عنصر فعلي.",
          en: "Start largest from the actual first item.",
        },
        solution: {
          language: "python",
          code: '# invariant: best equals the largest value among items checked so far\nnumbers = [3, 9, 4, 12, 7]\nbest = numbers[0]\nfor n in numbers[1:]:\n    if n > best:\n        best = n\n    print("checked up to", n, "best so far", best)\nprint("largest:", best)',
          explanation: {
            ar: "ثابت يبرهن النتيجة النهائية منطقيًا.",
            en: "An invariant logically proving the final result.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبار مصمم يكسر الحل لا يؤكده فقط.",
      "غطِّ كل فرع وكل حد بحالة واحدة على الأقل.",
      "ثابت الحلقة برهان صحة أقوى من تجربة.",
      "تعميم بحدود صلاحية معلنة أداة موثوقة.",
      "مجموعة صغيرة حاسمة خير من مئات مكررة.",
    ],
    takeawaysEn: [
      "Designed testing breaks the solution, not only confirms it.",
      "Cover every branch and boundary with at least one case.",
      "Loop invariant is correctness proof stronger than trial.",
      "Generalization with declared validity limits is a trusted tool.",
      "A small decisive suite beats hundreds of duplicates.",
    ],
    glossary: [
      {
        term: "الاختبار (Testing)",
        definition: {
          ar: "تجربة حالات مصممة لكشف أعطال الحل.",
          en: "Trialing designed cases to reveal solution faults.",
        },
      },
      {
        term: "التحقق (Verification)",
        definition: {
          ar: "إثبات منطقي لصحة الحل لكل الحالات.",
          en: "Logical proof of solution correctness for all cases.",
        },
      },
      {
        term: "ثابت الحلقة (Loop Invariant)",
        definition: {
          ar: "عبارة صحيحة قبل كل تكرار وبعده تبرهن النتيجة.",
          en: "Statement true before and after each iteration proving the result.",
        },
      },
      {
        term: "تغطية الفروع (Branch Coverage)",
        definition: {
          ar: "تنفيذ كل فرع قرار في اختبار واحد على الأقل.",
          en: "Executing every decision branch in at least one test.",
        },
      },
      {
        term: "التعميم (Generalization)",
        definition: {
          ar: "نقل حل مثبت لحالات أوسع بحدود معلنة.",
          en: "Transferring a proven solution to wider cases with declared limits.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — اختبر حدودك قبل أن يختبرها الإنتاج\nfor value in [89, 90, 91]:\n    print(value, "eligible:", value >= 90)',
    quiz: [
      {
        questionAr: "حل نجح على مثال نموذجي واحد ويُدفع للإنتاج. الحكم المنهجي؟",
        questionEn:
          "A solution succeeded on one typical example and ships to production. Methodical judgment?",
        optionsAr: [
          "مثبت تمامًا",
          "يكفي إن كان سريعًا",
          "غير مثبت؛ يلزم حدي وفارغ ورافض وتغطية فروع قبل الثقة",
          "يكفي إن أعجب الفريق",
        ],
        optionsEn: [
          "Fully proven",
          "Enough if fast",
          "Unproven; boundary, empty, failing, and branch coverage required before trust",
          "Enough if team likes it",
        ],
        answer: 2,
        explanationAr: "حالة نجاح واحدة أضعف أدلة الصحة.",
        explanationEn: "One success case is the weakest correctness evidence.",
      },
      {
        questionAr: "ثابت حلقة مجموع صحيح الصياغة؟",
        questionEn: "Correctly formulated sum-loop invariant?",
        optionsAr: [
          "المجموع كبير دائمًا",
          "الحلقة سريعة",
          "العناصر مرتبة",
          "المجموع المرحلي يساوي مجموع العناصر المفحوصة حتى الآن دائمًا",
        ],
        optionsEn: [
          "Total is always large",
          "Loop is fast",
          "Items are sorted",
          "Running total always equals sum of items checked so far",
        ],
        answer: 3,
        explanationAr: "ثابت يربط الحالة المرحلية بالنتيجة النهائية.",
        explanationEn: "An invariant links intermediate state to final result.",
      },
      {
        questionAr: "فرع رفض في قاعدة أهلية لم يُختبر قط. الخطر؟",
        questionEn:
          "A refusal branch in an eligibility rule never tested. The danger?",
        optionsAr: [
          "سلوك مجهول قد يظهر عطلًا في إنتاج أمام مستخدم حقيقي",
          "لا خطر إن نجح فرع القبول",
          "الفرع ميت حتمًا",
          "الاختبار أسرع بدونه",
        ],
        optionsEn: [
          "Unknown behavior may surface as a production fault before a real user",
          "No danger if acceptance branch passed",
          "Branch certainly dead",
          "Testing faster without it",
        ],
        answer: 0,
        explanationAr: "تغطية الفروع شرط معرفة سلوك كامل.",
        explanationEn:
          "Branch coverage is a complete-behavior knowledge condition.",
      },
      {
        questionAr:
          "دالة متوسط أعداد عُممت ادعاءً لكل المدخلات فانهارت عند نصوص. الإصلاح؟",
        questionEn:
          "A number-average function claimed for all inputs collapsed on text. The fix?",
        optionsAr: [
          "حذف الدالة",
          "إعلان مجال صلاحية: قوائم أعداد غير فارغة فقط وفحص مدخل",
          "تجاهل النصوص صامتًا",
          "ادعاء أوسع",
        ],
        optionsEn: [
          "Delete the function",
          "Declare validity domain: non-empty number lists only, with input checking",
          "Silently ignore text",
          "Wider claim",
        ],
        answer: 1,
        explanationAr: "تعميم موثوق يعلن حدوده.",
        explanationEn: "Trusted generalization declares its limits.",
      },
    ],
  },
];
