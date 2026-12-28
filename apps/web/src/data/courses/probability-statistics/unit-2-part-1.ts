import type { CourseLesson } from "@/data/course-types";

export const probabilityUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "random-variables-expected-value",
    titleAr:
      "المتغيرات العشوائية والقيمة المتوقعة (Random Variables and Expected Value): من حدث إلى رقم",
    titleEn: "Random variables and expected value: from event to number",
    summaryAr:
      "تعريف المتغير العشوائي المتقطع، توزيعه الاحتمالي كجدول ودالة، القيمة المتوقعة كمتوسط طويل الأمد مرجح، وتطبيقات لعبة عادلة وتأمين وقرارات.",
    summaryEn:
      "Defining a discrete random variable, its probability distribution as table and function, expected value as a weighted long-run average, and applications to fair games, insurance, and decisions.",
    duration: "90 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: مقاييس الانتشار والدرجات المعيارية (Measures of Spread and Z-Scores): مدى وربيعي وتباين وانحراف معياري.",
    ],
    prerequisitesEn: [
      "Previous lesson: Measures of spread and z-scores: range, IQR, variance, and standard deviation.",
    ],
    objectivesAr: [
      "تعريف متغير عشوائي كدالة من النتائج إلى أعداد.",
      "بناء توزيع احتمالي متقطع والتحقق من مجموع 1.",
      "حساب قيمة متوقعة E(X) وتفسيرها طويل الأمد.",
      "حساب احتمالات أحداث من جدول التوزيع.",
      "تقييم لعبة أو قرار بقيمته المتوقعة وحدودها.",
    ],
    objectivesEn: [
      "Define a random variable as a function from outcomes to numbers.",
      "Build a discrete probability distribution and verify it sums to 1.",
      "Compute expected value E(X) and interpret it long-run.",
      "Compute event probabilities from a distribution table.",
      "Evaluate a game or decision by expected value and its limits.",
    ],
    explanationAr: [
      "المتغير العشوائي (Random Variable) دالة تربط كل نتيجة برقم: عدد الصور في رميتين، ربح لعبة، عدد أعطال يوم. الحرف الكبير X للمتغير قبل التحقق والصغير x لقيمته بعدها. التحويل لرقم يفتح الحساب: متوسط وانتشار ومقارنات.",
      "التوزيع الاحتمالي (Probability Distribution) جدول قيم X واحتمالاتها، كل احتمال بين 0 و1 والمجموع 1. عدد صور رميتين: 0 باحتمال 0.25 و1 باحتمال 0.5 و2 باحتمال 0.25. من الجدول أي حدث جمع خلاياه.",
      "القيمة المتوقعة (Expected Value) E(X) = Σ x·P(x) متوسط مرجح بالاحتمالات: مركز ثقل التوزيع ومتوسط التكرار الطويل. لعدد الصور: 0×0.25+1×0.5+2×0.25 = 1. قد لا تكون قيمة ممكنة أصلًا: نرد متوسطه 3.5 ولا وجه يحمله.",
      "لعبة عادلة (Fair Game) قيمتها المتوقعة صفر صافيًا؛ كازينو يصمم سالبة للاعب. التأمين قسطه أعلى من خسارتك المتوقعة ويربح بالتجميع، وتشتريه لخفض التباين لا لربح متوقع. القرار العقلاني يوازن المتوقع والمخاطرة والقدرة على تحمل الأسوأ.",
    ],
    explanationEn: [
      "A random variable is a function mapping each outcome to a number: head count in two tosses, game profit, daily failures. Capital X is the variable before realization, lowercase x its value after. Turning outcomes into numbers opens computation: means, spreads, comparisons.",
      "A probability distribution tables X values and probabilities, each in [0,1], summing to 1. Heads in two tosses: 0 with 0.25, 1 with 0.5, 2 with 0.25. Any event probability sums its cells.",
      "Expected value E(X) = Σ x·P(x) is a probability-weighted average: the distribution's center of mass and long-run repeat average. For head count: 0×0.25+1×0.5+2×0.25 = 1. It need not be a possible value: a die averages 3.5, no face shows it.",
      "A fair game has zero net expected value; a casino designs negative for the player. Insurance premiums exceed your expected loss and profit by pooling; you buy variance reduction, not expected profit. Rational decisions balance expectation, risk, and capacity to bear the worst.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "لعبة: ترمي نردًا، تربح 6 دنانير إن ظهر 6 وتخسر دينارًا غير ذلك. القيمة المتوقعة = 6×(1/6) + (−1)×(5/6) = 1 − 0.833 = 0.167 دينار لصالحك كل لعبة على المدى الطويل.",
            "شرح سطرًا سطرًا: (1) outcomes قائمة أزواج (قيمة، احتمال)؛ الزوج بين قوسين عاديين. (2) expected يجمع x×p لكل زوج بحلقة مولدة داخل sum. (3) نطبع مقربًا. غيّر الربح إلى 5: تصبح اللعبة عادلة تمامًا، وتحقق بنفسك.",
            "شغّل محاكاة ذهنية: العب 600 مرة، الربح المتوقع الكلي نحو 100 دينار، لكن أي 10 ألعاب قد تخسر. المتوقع وعد طويل لا قصير.",
          ],
          en: [
            "Game: roll a die, win 6 dinars on a six, lose 1 otherwise. Expected value = 6×(1/6) + (−1)×(5/6) = 1 − 0.833 = 0.167 dinars in your favor per game long-run.",
            "Line by line: (1) outcomes lists (value, probability) pairs; pairs use round brackets. (2) expected sums x×p per pair via a generator inside sum. (3) print rounded. Change the win to 5: the game becomes exactly fair; verify yourself.",
            "Mental simulation: play 600 times, expected total profit about 100 dinars, yet any 10 games may lose. Expectation is a long-run promise, not short-run.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'outcomes = [(6, 1/6), (-1, 5/6)]\nexpected = sum(x * p for x, p in outcomes)\nprint("E(X) =", round(expected, 3), "dinars per game")\nprint("fair win would be 5:", round(5*(1/6) - 1*(5/6), 3))',
          explanation: {
            ar: "قيمة متوقعة للعبة نرد وشرط عدالتها.",
            en: "Expected value of a dice game and its fairness condition.",
          },
          expectedOutput:
            "E(X) = 0.167 dinars per game\nfair win would be 5: -0.0",
        },
      },
      {
        title: {
          ar: "توزيع عدد أعطال يومية",
          en: "Distribution of daily failures",
        },
        paragraphs: {
          ar: [
            "خوادم تعطل 0 مرة باحتمال 0.7 ومرة 0.2 ومرتين 0.1. المتوقع 0×0.7+1×0.2+2×0.1 = 0.4 عطل يوميًا، واحتمال عطل على الأقل 0.3. فريق مناوبة يُبنى على التوزيع كله لا المتوقع وحده: يوم العطلين يحتاج خطة.",
            "تحقق دائمًا: احتمالات غير سالبة ومجموعها 1، وإلا الجدول ليس توزيعًا.",
          ],
          en: [
            "Servers fail 0 times with probability 0.7, once 0.2, twice 0.1. Expected 0×0.7+1×0.2+2×0.1 = 0.4 failures daily; P(at least one) = 0.3. An on-call rota is built on the whole distribution, not expectation alone: the two-failure day needs a plan.",
            "Always verify: probabilities non-negative and summing to 1, else the table is not a distribution.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'dist = {0: 0.7, 1: 0.2, 2: 0.1}\nprint("sum:", sum(dist.values()))\nprint("E(X):", sum(x*p for x, p in dist.items()))\nprint("P(X>=1):", 1 - dist[0])',
          explanation: {
            ar: "توزيع أعطال ومتوقعه واحتمال حدث.",
            en: "Failure distribution, expectation, event probability.",
          },
          expectedOutput: "sum: 1.0\nE(X): 0.4\nP(X>=1): 0.30000000000000004",
        },
      },
      {
        title: {
          ar: "متوقع قرارات: إعلان وخصم ومخزون",
          en: "Expected decisions: ads, discounts, inventory",
        },
        paragraphs: {
          ar: [
            "حملة تكلف 1000 وتجلب عميلًا كبيرًا باحتمال 0.1 ربحه 15000: متوقع صافٍ 1500−1000=500 موجب. لكن 90% تخسر الألف؛ شركة صغيرة قد لا تتحمل تكرار الخسارة. المتوقع يرشد من يكرر القرار كثيرًا أو يتحمل المخاطرة.",
            "قرارات لمرة واحدة بمصير وجودي لا تُحسم بالمتوقع وحده: إفلاس باحتمال صغير يزن أكثر من قيمته الحسابية.",
          ],
          en: [
            "A campaign costs 1000 and brings a big client with probability 0.1 worth 15000 profit: expected net 1500−1000=500 positive. But 90% of the time you lose the thousand; a small firm may not survive repeated losses. Expectation guides repeaters and risk-bearers.",
            "One-off existential decisions are not settled by expectation alone: small-probability ruin weighs more than its arithmetic value.",
          ],
        },
        code: {
          language: "python",
          snippet: 'print("expected net:", 0.1*15000 - 1000)',
          explanation: {
            ar: "متوقع حملة تسويقية.",
            en: "Expected value of a marketing campaign.",
          },
          expectedOutput: "expected net: 500.0",
        },
      },
      {
        title: {
          ar: "دالة توزيع تراكمية",
          en: "Cumulative distribution function",
        },
        paragraphs: {
          ar: [
            "الدالة التراكمية (Cumulative Distribution Function, CDF) F(x)=P(X≤x) تجمع الاحتمالات حتى x، تصعد من 0 إلى 1 بخطوات عند القيم الممكنة للمتقطع. أسئلة «حتى» و«على الأكثر» قراءة مباشرة منها، وستصبح منحنى سلسًا للمتغيرات المتصلة.",
            "احتمال بين قيمتين فرق تراكميين: P(a<X≤b)=F(b)−F(a).",
          ],
          en: [
            "The cumulative distribution function F(x)=P(X≤x) accumulates probabilities up to x, rising 0 to 1 in steps at possible values for discrete variables. 'Up to' and 'at most' questions read directly from it; it becomes a smooth curve for continuous variables.",
            "Probability between values is a CDF difference: P(a<X≤b)=F(b)−F(a).",
          ],
        },
        code: {
          language: "python",
          snippet:
            'dist = {0: 0.25, 1: 0.5, 2: 0.25}\ncum = 0\nfor x in sorted(dist):\n    cum += dist[x]\n    print(f"F({x}) = {cum}")',
          explanation: {
            ar: "تراكمي عدد صور رميتين.",
            en: "CDF of head count in two tosses.",
          },
          expectedOutput: "F(0) = 0.25\nF(1) = 0.75\nF(2) = 1.0",
        },
        table: {
          title: {
            ar: "قرار: ماذا تسأل من التوزيع؟",
            en: "Decision: what do you ask the distribution?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "مثال"],
            en: ["Question", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: ["متوسط طويل الأمد", "قيمة متوقعة", "ربح لعبة لكل مرة"],
              cellsEn: [
                "Long-run average",
                "Expected value",
                "Game profit per play",
              ],
            },
            {
              cellsAr: ["احتمال حدث", "جمع خلايا", "P(X≥1)"],
              cellsEn: ["Event probability", "Sum cells", "P(X≥1)"],
            },
            {
              cellsAr: ["حتى قيمة معينة", "تراكمية F(x)", "P(X≤2)"],
              cellsEn: ["Up to a value", "CDF F(x)", "P(X≤2)"],
            },
            {
              cellsAr: ["عدالة لعبة", "متوقع صافٍ صفر", "سعر دخول عادل"],
              cellsEn: [
                "Game fairness",
                "Zero net expectation",
                "Fair entry price",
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
          ar: "خطأ: متوقع كقيمة مضمونة أو ممكنة",
          en: "Mistake: expectation as guaranteed or possible value",
        },
        body: {
          ar: "3.5 للنرد لا تظهر أبدًا؛ المتوقع متوسط تكرار لا تنبؤ مرة.",
          en: "Die 3.5 never appears; expectation is a repeat average, not a single prediction.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توزيع لا يجمع 1",
          en: "Mistake: distribution not summing to 1",
        },
        body: {
          ar: "احتمالات منقوصة أو مكررة تفسد كل حساب؛ تحقق قبل أي استخدام.",
          en: "Missing or duplicated probabilities corrupt every computation; verify first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قرار وجودي بالمتوقع وحده",
          en: "Mistake: existential decision by expectation alone",
        },
        body: {
          ar: "مخاطرة إفلاس صغيرة الاحتمال قد ترفض رغم متوقع موجب؛ انظر للذيل.",
          en: "Small-probability ruin may be refused despite positive expectation; look at the tail.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: متوقع سحب كرات بربح",
          en: "Exercise: expected profit drawing balls",
        },
        prompt: {
          ar: "كيس 3 حمراء تربح 4 و7 زرقاء تخسر 2. القيمة المتوقعة للسحبة؟ وسعر دخول عادل؟",
          en: "Bag: 3 red win 4, 7 blue lose 2. Expected value per draw? Fair entry price?",
        },
        requirements: {
          ar: ["احتمالا 0.3 و0.7.", "العادل يساوي المتوقع."],
          en: ["Probabilities 0.3 and 0.7.", "Fair price equals expectation."],
        },
        hint: {
          ar: "4×0.3 − 2×0.7.",
          en: "4×0.3 − 2×0.7.",
        },
        solution: {
          language: "python",
          code: "ev = 4*0.3 - 2*0.7\nprint(round(ev, 2))",
          explanation: {
            ar: "المتوقع −0.2: لعبة خاسرة، والدخول العادل تعويض 0.2 لك.",
            en: "Expectation −0.2: a losing game; fair entry compensates you 0.2.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: توزيع مجموع نردين جزئي",
          en: "Exercise: partial two-dice sum distribution",
        },
        prompt: {
          ar: "ابنِ توزيع مجموع نردين بالتوليد واحسب متوقعه، وتحقق أنه 7.",
          en: "Build the two-dice sum distribution by generation, compute its expectation, verify 7.",
        },
        requirements: {
          ar: ["عدّ 36 نتيجة بـCounter.", "المتوقع مجموع مرجح."],
          en: [
            "Count 36 outcomes with Counter.",
            "Expectation is weighted sum.",
          ],
        },
        hint: {
          ar: "تماثل التوزيع حول 7.",
          en: "Distribution symmetry around 7.",
        },
        solution: {
          language: "python",
          code: 'from itertools import product\nfrom collections import Counter\nsums = Counter(a+b for a, b in product(range(1,7), repeat=2))\nev = sum(s*c/36 for s, c in sums.items())\nprint(sorted(sums.items()))\nprint("E(sum) =", ev)',
          explanation: {
            ar: "توزيع مثلثي قمته 7 ومتوقعه 7.",
            en: "Triangular distribution peaking at 7, expectation 7.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المتغير العشوائي يرقّم النتائج.",
      "التوزيع احتمالات تجمع 1.",
      "المتوقع متوسط مرجح طويل الأمد.",
      "العادل متوقعه الصافي صفر.",
      "القرار يوازن متوقعًا ومخاطرة.",
    ],
    takeawaysEn: [
      "A random variable numbers outcomes.",
      "A distribution's probabilities sum to 1.",
      "Expectation is a weighted long-run average.",
      "Fair means zero net expectation.",
      "Decisions balance expectation and risk.",
    ],
    glossary: [
      {
        term: "Random variable",
        termAr: "متغير عشوائي",
        definition: {
          ar: "دالة من نتائج التجربة إلى أعداد.",
          en: "Function from experiment outcomes to numbers.",
        },
      },
      {
        term: "Probability distribution",
        termAr: "توزيع احتمالي",
        definition: {
          ar: "قيم المتغير واحتمالاتها مجمعة 1.",
          en: "Variable values and probabilities summing to 1.",
        },
      },
      {
        term: "Expected value",
        termAr: "قيمة متوقعة",
        definition: {
          ar: "متوسط مرجح بالاحتمالات طويل الأمد.",
          en: "Probability-weighted long-run average.",
        },
      },
      {
        term: "CDF",
        termAr: "دالة توزيع تراكمية",
        definition: {
          ar: "P(X≤x) لكل x.",
          en: "P(X≤x) for each x.",
        },
      },
      {
        term: "Fair game",
        termAr: "لعبة عادلة",
        definition: {
          ar: "متوقع صافٍ صفر للاعب.",
          en: "Zero net expectation for the player.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Expected value demo: heads in two tosses\ndist = {0: 0.25, 1: 0.5, 2: 0.25}\nprint("E(X) =", sum(x*p for x, p in dist.items()))\nprint("P(X>=1) =", 1 - dist[0])',
    quiz: [
      {
        questionAr: "توزيع: X=0 باحتمال 0.2 وX=10 باحتمال 0.8. E(X)؟",
        questionEn: "Distribution: X=0 p=0.2, X=10 p=0.8. E(X)?",
        optionsAr: ["5", "10", "2", "8"],
        optionsEn: ["5", "10", "2", "8"],
        answer: 3,
        explanationAr: "0×0.2+10×0.8=8.",
        explanationEn: "0×0.2+10×0.8=8.",
      },
      {
        questionAr: "أي جدول ليس توزيعًا احتماليًا؟",
        questionEn: "Which table is not a probability distribution?",
        optionsAr: [
          "احتمالات 0.5 و0.6 لقيمتين فقط",
          "0.3 و0.7",
          "1 لقيمة واحدة",
          "0.25 أربع مرات",
        ],
        optionsEn: [
          "Probabilities 0.5 and 0.6 for only two values",
          "0.3 and 0.7",
          "1 for one value",
          "0.25 four times",
        ],
        answer: 0,
        explanationAr: "المجموع 1.1 يتجاوز 1.",
        explanationEn: "Sum 1.1 exceeds 1.",
      },
      {
        questionAr: "متوقع ربح لعبة −0.5 لكل مرة. لعب 1000 مرة يعني غالبًا؟",
        questionEn:
          "Game expectation −0.5 per play. Playing 1000 times most likely?",
        optionsAr: [
          "ربح قرب 500",
          "خسارة كلية قرب 500",
          "تعادل مضمون",
          "خسارة 0.5 فقط",
        ],
        optionsEn: [
          "Profit near 500",
          "Total loss near 500",
          "Guaranteed break-even",
          "Loss of only 0.5",
        ],
        answer: 1,
        explanationAr: "قانون الأعداد الكبيرة يقرب المتوسط من المتوقع.",
        explanationEn:
          "Law of large numbers pulls the average toward expectation.",
      },
      {
        questionAr: "F(2)=0.9 لمتغير متقطع تعني؟",
        questionEn: "F(2)=0.9 for a discrete variable means?",
        optionsAr: ["P(X=2)=0.9", "P(X>2)=0.9", "P(X≤2)=0.9", "E(X)=0.9"],
        optionsEn: ["P(X=2)=0.9", "P(X>2)=0.9", "P(X≤2)=0.9", "E(X)=0.9"],
        answer: 2,
        explanationAr: "التراكمية حتى القيمة شاملة.",
        explanationEn: "Cumulative up to and including the value.",
      },
    ],
  },
  {
    slug: "variance-binomial-distribution",
    titleAr:
      "تباين متغير عشوائي وتوزيع ذات الحدين (Variance and the Binomial Distribution): نجاحات متكررة مستقلة",
    titleEn:
      "Variance of a random variable and the binomial distribution: repeated independent successes",
    summaryAr:
      "تباين وانحراف متغير عشوائي، تجربة برنولي، شروط ذات الحدين الأربعة، صيغة الاحتمال والمتوسط والتباين، وتطبيقات جودة وتحويل وتخمين اختبار.",
    summaryEn:
      "Variance and deviation of a random variable, Bernoulli trials, the four binomial conditions, probability formula, mean and variance, and applications to quality, conversion, and test guessing.",
    duration: "95 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: المتغيرات العشوائية والقيمة المتوقعة (Random Variables and Expected Value): من حدث إلى رقم.",
    ],
    prerequisitesEn: [
      "Previous lesson: Random variables and expected value: from event to number.",
    ],
    objectivesAr: [
      "حساب Var(X) وSD(X) من توزيع متقطع.",
      "تمييز تجربة برنولي وشروط ذات الحدين.",
      "حساب P(X=k) بصيغة التوافيق والقوى.",
      "استخدام متوسط np وتباين np(1−p).",
      "تقييم نموذج ذات حدين لبيانات حقيقية وحدوده.",
    ],
    objectivesEn: [
      "Compute Var(X) and SD(X) from a discrete distribution.",
      "Identify Bernoulli trials and binomial conditions.",
      "Compute P(X=k) with combinations and powers.",
      "Use mean np and variance np(1−p).",
      "Judge a binomial model for real data and its limits.",
    ],
    explanationAr: [
      "تباين المتغير العشوائي Var(X) = E[(X−μ)²] متوسط مربع البعد عن المتوقع، وانحرافه جذره. متوقعان متساويان بمخاطرة مختلفة: لعبة ثابتة 1 دائمًا مقابل ±100 باحتمالين. التباين ثمن المخاطرة الرقمي ويدخل كل استدلال لاحق.",
      "تجربة برنولي (Bernoulli Trial) محاولة بنتيجتين: نجاح باحتمال p وفشل 1−p. ذات الحدين (Binomial) عدّ نجاحات n محاولة مستقلة بنفس p. الشروط أربعة: عدد ثابت، نتيجتان، استقلال، p ثابت. اختلال شرط يبطل النموذج ولو بدت الصيغة مغرية.",
      "P(X=k) = C(n,k) p^k (1−p)^(n−k): توافيق اختيار مواضع النجاح × احتمال أي ترتيب محدد. المتوسط np والتباين np(1−p). عشرة أسئلة اختيار من 4 بالتخمين: نجاحات متوقعة 2.5 واحتمال 7 فأكثر ضئيل يكشف الغش أو المعرفة.",
      "تطبيقات: عيوب إنتاج، تحويل زوار موقع، إجابات صحيحة، أعطال مكونات. إن تغير p عبر الزمن أو ترابطت المحاولات فالنموذج يكذب بهدوء؛ افحص الشروط قبل الصيغة دائمًا.",
    ],
    explanationEn: [
      "Variance Var(X) = E[(X−μ)²] averages squared distance from expectation; deviation is its root. Equal expectations, different risk: a certain 1 versus ±100 equally likely. Variance is risk's numeric price and enters all later inference.",
      "A Bernoulli trial has two outcomes: success with probability p, failure 1−p. Binomial counts successes in n independent trials with same p. Four conditions: fixed n, two outcomes, independence, constant p. Violating one voids the model however tempting the formula.",
      "P(X=k) = C(n,k) p^k (1−p)^(n−k): combinations choosing success positions times any specific order's probability. Mean np, variance np(1−p). Ten four-choice questions guessed: expected 2.5 correct, and 7+ is tiny enough to signal knowledge or cheating.",
      "Applications: production defects, website conversion, correct answers, component failures. If p drifts or trials correlate, the model lies quietly; check conditions before formula, always.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "تخمين 10 أسئلة اختيار من أربعة: p=0.25 لكل سؤال. احتمال 3 صحيحة بالضبط نحو 25%، والمتوقع 2.5. البرنامج يحسب بصيغة ذات الحدين.",
            "شرح سطرًا سطرًا: (1) n وp وk متغيرات المسألة. (2) comb(10,3) طرق اختيار مواضع الصحيحة. (3) p**k احتمال الصحيحة في مواضعها و(1−p)**(n−k) للخاطئة؛ ** تعني أسًا. (4) نطبع الاحتمال والمتوسط np والانحراف جذر np(1−p).",
            "غيّر p إلى 0.5 (طالب يعرف نصف المادة) وتوقع المتوسط قبل التشغيل، ثم اسأل احتمال 8 فأكثر بالتخمين الصرف واحسبه بجمع ثلاث قيم.",
          ],
          en: [
            "Guessing 10 four-choice questions: p=0.25 each. P(exactly 3 correct) about 25%, expected 2.5. The program computes by the binomial formula.",
            "Line by line: (1) n, p, k are the problem variables. (2) comb(10,3) ways to choose correct positions. (3) p**k for correct in place, (1−p)**(n−k) for wrong; ** means power. (4) print probability, mean np, deviation sqrt(np(1−p)).",
            "Change p to 0.5 (student knows half) and predict the mean before running, then ask P(8 or more) by pure guessing, summing three values.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from math import comb, sqrt\nn, p, k = 10, 0.25, 3\nprob = comb(n, k) * p**k * (1-p)**(n-k)\nprint("P(X=3) =", round(prob, 3))\nprint("mean:", n*p, "sd:", round(sqrt(n*p*(1-p)), 2))',
          explanation: {
            ar: "ذات حدين لتخمين اختبار: احتمال ومتوسط وانحراف.",
            en: "Binomial for test guessing: probability, mean, deviation.",
          },
          expectedOutput: "P(X=3) = 0.25\nmean: 2.5 sd: 1.37",
        },
      },
      {
        title: {
          ar: "جودة إنتاج بذات الحدين",
          en: "Production quality with binomial",
        },
        paragraphs: {
          ar: [
            "خط عيبه 2% وعينة 50 قطعة: متوقع عيب واحد، واحتمال صفر عيوب 0.98^50 ≈ 0.364، واحتمال 3 فأكثر نحو 0.078. خطة قبول ترفض عند 3 عيوب ترفض خطًا سليمًا 7.8% من المرات؛ مخاطرة منتج تُحسب قبل اعتماد الخطة.",
            "هكذا تُصمم خطط معاينة القبول في الصناعة: منحنى تشغيل يربط جودة الخط باحتمال قبوله.",
          ],
          en: [
            "A line with 2% defects, sample 50: expected one defect, P(zero defects) 0.98^50 ≈ 0.364, P(3 or more) about 0.078. An acceptance plan rejecting at 3 defects rejects a healthy line 7.8% of the time; producer risk computed before adopting the plan.",
            "Acceptance sampling plans in industry are designed this way: an operating curve linking line quality to acceptance probability.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from math import comb\nn, p = 50, 0.02\np0 = (1-p)**n\np_ge3 = 1 - sum(comb(n,k)*p**k*(1-p)**(n-k) for k in range(3))\nprint("P(0 defects):", round(p0, 3))\nprint("P(3+ defects):", round(p_ge3, 3))',
          explanation: {
            ar: "احتمالات قبول عينة جودة.",
            en: "Quality sample acceptance probabilities.",
          },
          expectedOutput: "P(0 defects): 0.364\nP(3+ defects): 0.078",
        },
      },
      {
        title: {
          ar: "تباين لعبتين بمتوقع واحد",
          en: "Variance of two games, one expectation",
        },
        paragraphs: {
          ar: [
            "لعبة أ تربح 1 مؤكدًا: متوقع 1 وتباين 0. لعبة ب تربح 101 أو تخسر 99 باحتمالين متساويين: متوقع 1 وتباين 10000 وانحراف 100. عقلاني يفضل أ ما لم يعشق المخاطرة؛ المتوقع وحده أعمى عن الفرق.",
            "المحافظ الاستثمارية توازن متوقع عائد وتباينه؛ نظرية المحفظة كلها تعميم لهذا المثال.",
          ],
          en: [
            "Game A wins 1 for certain: expectation 1, variance 0. Game B wins 101 or loses 99 equally likely: expectation 1, variance 10000, deviation 100. A rational person prefers A unless risk-loving; expectation alone is blind to the difference.",
            "Investment portfolios balance expected return and its variance; portfolio theory generalizes this example.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def var(dist):\n    mu = sum(x*p for x,p in dist.items())\n    return sum((x-mu)**2*p for x,p in dist.items())\nprint("A var:", var({1: 1.0}))\nprint("B var:", var({101: 0.5, -99: 0.5}))',
          explanation: {
            ar: "تباين صفر مقابل تباين ضخم بمتوقع واحد.",
            en: "Zero versus huge variance at one expectation.",
          },
          expectedOutput: "A var: 0.0\nB var: 10000.0",
        },
      },
      {
        title: {
          ar: "متى تنهار ذات الحدين؟",
          en: "When does binomial collapse?",
        },
        paragraphs: {
          ar: [
            "زوار موقع يأتون بمجموعات من حملة واحدة فتترابط تحويلاتهم، وp يتغير بعطلة نهاية أسبوع، وعدد المحاولات نفسه عشوائي. النموذج يقلل التباين الحقيقي فيعطي ثقة زائفة. بدائل لاحقة: بواسون للأحداث، ونماذج بتباين زائد.",
            "قاعدة مهنية: اكتب الشروط الأربعة وعلّم تحقق كل منها بدليل، لا بأمل.",
          ],
          en: [
            "Website visitors arrive in campaign clusters so conversions correlate, p shifts on weekends, and trial count itself is random. The model understates true variance, giving false confidence. Later alternatives: Poisson for events, overdispersed models.",
            "Professional rule: write the four conditions and mark each verified by evidence, not hope.",
          ],
        },
        table: {
          title: {
            ar: "قرار: هل ذات الحدين صالحة؟",
            en: "Decision: is binomial valid?",
          },
          headers: {
            ar: ["الشرط", "سؤال الفحص", "مثال انهيار"],
            en: ["Condition", "Check question", "Collapse example"],
          },
          rows: [
            {
              cellsAr: [
                "n ثابت",
                "عدد محاولات معروف سلفًا؟",
                "زوار حتى نفاد ميزانية",
              ],
              cellsEn: [
                "Fixed n",
                "Trial count known in advance?",
                "Visitors until budget ends",
              ],
            },
            {
              cellsAr: ["نتيجتان", "نجاح/فشل فقط؟", "درجات متعددة المستويات"],
              cellsEn: [
                "Two outcomes",
                "Success/failure only?",
                "Multi-level grades",
              ],
            },
            {
              cellsAr: ["استقلال", "محاولة تؤثر في أخرى؟", "عدوى بين أفراد"],
              cellsEn: [
                "Independence",
                "Does one trial affect another?",
                "Contagion between people",
              ],
            },
            {
              cellsAr: [
                "p ثابت",
                "احتمال يتغير بزمن أو مجموعة؟",
                "تحويل يختلف بقناة",
              ],
              cellsEn: [
                "Constant p",
                "Probability shifts by time/group?",
                "Conversion differs by channel",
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
          ar: "خطأ: ذات حدين بلا فحص شروط",
          en: "Mistake: binomial without checking conditions",
        },
        body: {
          ar: "ترابط أو p متغير يجعل الاحتمالات واثقة وكاذبة؛ الشروط قبل الصيغة.",
          en: "Correlation or shifting p makes probabilities confident and false; conditions before formula.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان عامل التوافيق",
          en: "Mistake: forgetting the combination factor",
        },
        body: {
          ar: "p^k(1−p)^(n−k) احتمال ترتيب واحد محدد؛ اضرب بطرق اختيار المواضع.",
          en: "p^k(1−p)^(n−k) is one specific order; multiply by position choices.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط np كقيمة مضمونة",
          en: "Mistake: mean np as guaranteed value",
        },
        body: {
          ar: "متوقع 2.5 صحيحة لا يعني نتيجة قريبة حتمًا؛ الانحراف يصف التذبذب.",
          en: "Expected 2.5 correct does not guarantee a near result; deviation describes fluctuation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحويل موقع",
          en: "Exercise: website conversion",
        },
        prompt: {
          ar: "تحويل زائر 5% و20 زائرًا مستقلًا. احتمال تحويلين بالضبط؟ ومتوقع التحويلات؟",
          en: "Visitor conversion 5%, 20 independent visitors. P(exactly two conversions)? Expected conversions?",
        },
        requirements: {
          ar: ["ذات حدين n=20 وp=0.05.", "اطبع المتوسط والانحراف."],
          en: ["Binomial n=20, p=0.05.", "Print mean and deviation."],
        },
        hint: {
          ar: "comb(20,2)×0.05²×0.95¹⁸.",
          en: "comb(20,2)×0.05²×0.95¹⁸.",
        },
        solution: {
          language: "python",
          code: "from math import comb, sqrt\nn, p = 20, 0.05\nprint(round(comb(n,2)*p**2*(1-p)**18, 3))\nprint(n*p, round(sqrt(n*p*(1-p)), 2))",
          explanation: {
            ar: "نحو 0.189 ومتوقع تحويل واحد.",
            en: "About 0.189, expected one conversion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تباين نرد",
          en: "Exercise: variance of a die",
        },
        prompt: {
          ar: "احسب تباين وانحراف وجه نرد عادل من توزيعه المنتظم.",
          en: "Compute variance and deviation of a fair die face from its uniform distribution.",
        },
        requirements: {
          ar: ["المتوقع 3.5.", "اجمع مربعات الانحرافات ÷6."],
          en: ["Expectation 3.5.", "Sum squared deviations / 6."],
        },
        hint: {
          ar: "انحرافات ±0.5 و±1.5 و±2.5.",
          en: "Deviations ±0.5, ±1.5, ±2.5.",
        },
        solution: {
          language: "python",
          code: "from math import sqrt\nmu = 3.5\nvar = sum((x-mu)**2 for x in range(1,7)) / 6\nprint(round(var, 3), round(sqrt(var), 3))",
          explanation: {
            ar: "تباين نحو 2.917 وانحراف نحو 1.708.",
            en: "Variance about 2.917, deviation about 1.708.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التباين مخاطرة مرقمة حول المتوقع.",
      "برنولي محاولة وذات حدين عدّ نجاحات.",
      "أربعة شروط قبل أي صيغة.",
      "متوسط np وتباين np(1−p).",
      "عامل التوافيق لمواضع النجاح.",
    ],
    takeawaysEn: [
      "Variance is numbered risk around expectation.",
      "Bernoulli is a trial; binomial counts successes.",
      "Four conditions before any formula.",
      "Mean np, variance np(1−p).",
      "Combination factor counts success positions.",
    ],
    glossary: [
      {
        term: "Bernoulli trial",
        termAr: "تجربة برنولي",
        definition: {
          ar: "محاولة بنتيجتين: نجاح باحتمال p أو فشل.",
          en: "Two-outcome trial: success p or failure.",
        },
      },
      {
        term: "Binomial distribution",
        termAr: "توزيع ذات الحدين",
        definition: {
          ar: "عدد نجاحات n محاولة برنولي مستقلة.",
          en: "Success count in n independent Bernoulli trials.",
        },
      },
      {
        term: "Variance of X",
        termAr: "تباين متغير",
        definition: {
          ar: "متوسط مربع البعد عن القيمة المتوقعة.",
          en: "Mean squared distance from expected value.",
        },
      },
      {
        term: "Overdispersion",
        termAr: "تباين زائد",
        definition: {
          ar: "انتشار حقيقي أكبر مما يتنبأ النموذج.",
          en: "Real spread larger than model predicts.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Binomial demo: guessing a quiz\nfrom math import comb\nn, p = 10, 0.25\nfor k in range(0, 6):\n    print(k, round(comb(n,k)*p**k*(1-p)**(n-k), 3))",
    quiz: [
      {
        questionAr: "n=100 وp=0.3 لذات حدين. المتوسط والتباين؟",
        questionEn: "Binomial n=100, p=0.3. Mean and variance?",
        optionsAr: [
          "متوسط 30 وتباين 21",
          "متوسط 30 وتباين 30",
          "متوسط 3 وتباين 21",
          "متوسط 70 وتباين 21",
        ],
        optionsEn: [
          "Mean 30, variance 21",
          "Mean 30, variance 30",
          "Mean 3, variance 21",
          "Mean 70, variance 21",
        ],
        answer: 0,
        explanationAr: "np=30 وnp(1−p)=21.",
        explanationEn: "np=30 and np(1−p)=21.",
      },
      {
        questionAr: "أي حالة تخالف شروط ذات الحدين؟",
        questionEn: "Which violates binomial conditions?",
        optionsAr: [
          "20 محاولة ثابتة",
          "احتمال نجاح يتغير بعد كل محاولة بسبب التعلم",
          "نتيجتا نجاح وفشل",
          "محاولات مستقلة",
        ],
        optionsEn: [
          "Fixed 20 trials",
          "Success probability changes after each trial due to learning",
          "Success/failure outcomes",
          "Independent trials",
        ],
        answer: 1,
        explanationAr: "p غير ثابت يبطل النموذج.",
        explanationEn: "Non-constant p voids the model.",
      },
      {
        questionAr: "P(X=k) في ذات الحدين تتضمن C(n,k) لأن؟",
        questionEn: "Binomial P(X=k) includes C(n,k) because?",
        optionsAr: [
          "احتمالات تجمع أكثر من 1",
          "p يتغير",
          "مواضع النجاحات k بين n طرق كثيرة",
          "ترتيب الفشل فقط يهم",
        ],
        optionsEn: [
          "Probabilities sum above 1",
          "p changes",
          "Positions of k successes among n have many ways",
          "Only failure order matters",
        ],
        answer: 2,
        explanationAr: "كل ترتيب نجاحات له الاحتمال نفسه وعددها التوافيق.",
        explanationEn:
          "Each success ordering has equal probability; combinations count them.",
      },
      {
        questionAr: "لعبتان متوقع كل منهما 5 وتبايناهما 0 و400. الفرق العملي؟",
        questionEn:
          "Two games, expectation 5 each, variances 0 and 400. Practical difference?",
        optionsAr: [
          "الثانية أفضل حتمًا",
          "لا فرق إطلاقًا",
          "الأولى مستحيلة",
          "الثانية مخاطرة عالية رغم تساوي المتوقع",
        ],
        optionsEn: [
          "Second necessarily better",
          "No difference at all",
          "First is impossible",
          "Second is high-risk despite equal expectation",
        ],
        answer: 3,
        explanationAr: "التباين يقيس تذبذب النتائج حول المتوقع.",
        explanationEn:
          "Variance measures outcome fluctuation around expectation.",
      },
    ],
  },
  {
    slug: "poisson-geometric-distributions",
    titleAr:
      "توزيعا بواسون والهندسي (Poisson and Geometric Distributions): أحداث نادرة وزمن انتظار أول نجاح",
    titleEn:
      "Poisson and geometric distributions: rare events and waiting time to first success",
    summaryAr:
      "بواسون لعدّ أحداث في فترة بمعدل ثابت، الهندسي لعدد المحاولات حتى أول نجاح وخاصية انعدام الذاكرة، اختيار النموذج بين ذات حدين وبواسون، وتطبيقات مكالمات وأعطال ومبيعات.",
    summaryEn:
      "Poisson for counting events in an interval at a constant rate, geometric for trials until first success and memorylessness, choosing between binomial and Poisson, and applications to calls, failures, and sales.",
    duration: "90 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: تباين متغير عشوائي وتوزيع ذات الحدين (Variance and the Binomial Distribution): نجاحات متكررة مستقلة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Variance of a random variable and the binomial distribution: repeated independent successes.",
    ],
    objectivesAr: [
      "تمييز عدّ أحداث بواسون من نجاحات ذات حدين.",
      "حساب P(X=k) بواسون بمعدل λ وتفسير تساوي متوسطه وتباينه.",
      "حساب احتمالات هندسي لزمن أول نجاح ومتوسطه 1/p.",
      "شرح انعدام الذاكرة وحدوده الواقعية.",
      "اختيار نموذج عدّ بمعايير الشروط لا التشابه.",
    ],
    objectivesEn: [
      "Distinguish Poisson event counts from binomial successes.",
      "Compute Poisson P(X=k) with rate λ and interpret equal mean and variance.",
      "Compute geometric probabilities for first-success waiting and mean 1/p.",
      "Explain memorylessness and its real-world limits.",
      "Choose a count model by condition criteria, not resemblance.",
    ],
    explanationAr: [
      "بواسون (Poisson) يعدّ أحداثًا في فترة أو مساحة بمعدل متوسط λ (لامبدا): مكالمات ساعة، أعطال شهر، زبائن يدخلون. P(X=k) = e^(−λ) λ^k/k! ومتوسطه وتباينه كلاهما λ. شروطه: أحداث مستقلة، معدل ثابت، ولا حدثين في لحظة واحدة عمليًا.",
      "هو حد ذات الحدين عندما تكبر n وتصغر p ويبقى np=λ: محاولات كثيرة نادرة النجاح. عيوب قماش بمعدل 0.5 للمتر: احتمال متر نظيف e^(−0.5) ≈ 0.607.",
      "الهندسي (Geometric) عدد المحاولات حتى أول نجاح شاملة الناجحة: P(X=k) = (1−p)^(k−1) p ومتوسطه 1/p. رمي عملة حتى صورة: متوقع رميتين. خاصية انعدام الذاكرة (Memoryless): فشل سابق لا يقرب النجاح، P(X>m+n|X>m)=P(X>n).",
      "اختيار النموذج: n محاولات معلومة ونجاحات؟ ذات حدين. أحداث في فترة بمعدل؟ بواسون. انتظار أول نجاح؟ هندسي. النماذج الثلاثة عائلة برنولي واحدة بأسئلة مختلفة.",
    ],
    explanationEn: [
      "Poisson counts events in an interval or area at average rate λ (lambda): calls per hour, failures per month, entering customers. P(X=k) = e^(−λ) λ^k/k!, mean and variance both λ. Conditions: independent events, constant rate, practically no two events in one instant.",
      "It is the binomial limit as n grows, p shrinks, np=λ stays: many rare-success trials. Fabric defects at 0.5 per meter: P(clean meter) e^(−0.5) ≈ 0.607.",
      "Geometric counts trials until first success inclusive: P(X=k) = (1−p)^(k−1) p, mean 1/p. Tossing until head: expected two tosses. Memorylessness: past failures do not bring success closer, P(X>m+n|X>m)=P(X>n).",
      "Choosing: known n trials and successes? Binomial. Events in an interval at a rate? Poisson. Waiting for first success? Geometric. The three models are one Bernoulli family with different questions.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مركز اتصال يستقبل بمعدل 3 مكالمات في الساعة. احتمال مكالمتين بالضبط في ساعة: e^(−3)×3²/2! ≈ 0.224، واحتمال صفر مكالمات e^(−3) ≈ 0.05.",
            "شرح سطرًا سطرًا: (1) lam المعدل λ وexp الدالة الأسية e^x وfactorial المضروب. (2) دالة poisson تحسب الصيغة لأي k؛ def تعرّف دالة جديدة وreturn يعيد نتيجتها. (3) نطبع احتمالات 0 إلى 4؛ لاحظ قمته قرب المعدل 3 وذيله يمينًا.",
            "غيّر المعدل إلى 0.5 ولاحظ الشكل ينهار نحو الصفر، ثم إلى 10 ولاحظ يقترب من جرس متماثل: بواسون الكبير يشبه الطبيعي.",
          ],
          en: [
            "A call center averages 3 calls per hour. P(exactly two in an hour) = e^(−3)×3²/2! ≈ 0.224; P(zero) = e^(−3) ≈ 0.05.",
            "Line by line: (1) lam is rate λ, exp is e^x, factorial is n!. (2) function poisson computes the formula for any k; def defines a new function, return gives its result. (3) print probabilities 0 to 4; note peak near rate 3 and right tail.",
            "Change rate to 0.5 and watch shape collapse toward zero, then 10 and watch it approach a symmetric bell: large Poisson resembles normal.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from math import exp, factorial\nlam = 3\ndef poisson(k):\n    return exp(-lam) * lam**k / factorial(k)\nfor k in range(5):\n    print(k, round(poisson(k), 3))",
          explanation: {
            ar: "توزيع بواسون لمكالمات بمعدل 3.",
            en: "Poisson distribution for calls at rate 3.",
          },
          expectedOutput: "0 0.05\n1 0.149\n2 0.224\n3 0.224\n4 0.168",
        },
      },
      {
        title: {
          ar: "تخطيط طاقة بمعدل بواسون",
          en: "Capacity planning with a Poisson rate",
        },
        paragraphs: {
          ar: [
            "خادم يتلقى طلبات ذروة بمعدل 20 في الدقيقة؛ احتمال تجاوز 30 طلبًا في دقيقة يقرر سعة إضافية. بواسون يحول معدلًا متوسطًا إلى مخاطر ذيل: التخطيط للمتوسط وحده ينهار نصف الوقت تقريبًا.",
            "إن جاءت الطلبات دفعات مترابطة (حملة، عطل يعيد المحاولة) فبواسون يقلل الذيل. راقب تباين العدّ الفعلي: إن فاق المتوسط كثيرًا فالنموذج ناقص.",
          ],
          en: [
            "A server receives peak requests at 20 per minute; P(over 30 in a minute) decides extra capacity. Poisson turns an average rate into tail risk: planning for the mean alone fails about half the time.",
            "If requests arrive in correlated bursts (campaign, retry storms), Poisson understates the tail. Watch actual count variance: far above the mean, the model is lacking.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from math import exp, factorial\nlam = 20\np_le30 = sum(exp(-lam)*lam**k/factorial(k) for k in range(31))\nprint("P(X>30) =", round(1-p_le30, 3))',
          explanation: {
            ar: "احتمال ذيل طلبات خادم.",
            en: "Server request tail probability.",
          },
          expectedOutput: "P(X>30) = 0.013",
        },
      },
      {
        title: {
          ar: "هندسي: محاولات حتى أول تحويل",
          en: "Geometric: trials until first conversion",
        },
        paragraphs: {
          ar: [
            "صفحة هبوط تحويلها 10%: متوقع زوار حتى أول عميل 10، واحتمال أول عميل عند الزائر الخامس 0.9^4×0.1 ≈ 0.066، واحتمال لا عميل في أول 20 زائرًا 0.9^20 ≈ 0.122. فريق مبيعات يفهم التذبذب لا ييأس عند عشرة إخفاقات.",
            "انعدام الذاكرة يعني الزائر الحادي عشر كالأول احتمالًا إن ثبت p؛ تعلم الفريق يغير p فيكسر النموذج لصالحك.",
          ],
          en: [
            "A landing page converts 10%: expected visitors to first customer 10, P(first customer at visitor five) 0.9^4×0.1 ≈ 0.066, P(no customer in first 20) 0.9^20 ≈ 0.122. A sales team understanding fluctuation does not despair at ten failures.",
            "Memorylessness means visitor eleven is like the first if p is fixed; team learning changes p and breaks the model in your favor.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'p = 0.10\nprint("expected trials:", 1/p)\nprint("P(first at 5):", round((1-p)**4 * p, 3))\nprint("P(none in 20):", round((1-p)**20, 3))',
          explanation: {
            ar: "هندسي تحويل صفحة هبوط.",
            en: "Geometric landing-page conversion.",
          },
          expectedOutput:
            "expected trials: 10.0\nP(first at 5): 0.066\nP(none in 20): 0.122",
        },
      },
      {
        title: {
          ar: "بواسون تقريب ذات حدين",
          en: "Poisson approximating binomial",
        },
        paragraphs: {
          ar: [
            "1000 منتج عيب كل منها 0.002 مستقلًا: ذات حدين بمتوسط 2 وبواسون λ=2 تقريب ممتاز وأسهل. القاعدة العملية: n كبيرة وp صغيرة وnp معتدل. التقريب الجيد يوفر حسابًا بلا خسارة قرار.",
            "تحقق عدديًا من قرب الاحتمالين قبل اعتماد تقريب في تقرير.",
          ],
          en: [
            "1000 products each defective with probability 0.002 independently: binomial mean 2, Poisson λ=2 is an excellent easier approximation. Practical rule: large n, small p, moderate np. Good approximation saves computation without losing decisions.",
            "Numerically verify closeness before adopting an approximation in a report.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from math import comb, exp, factorial\nbinom = comb(1000,2)*0.002**2*0.998**998\npois = exp(-2)*2**2/factorial(2)\nprint(round(binom, 4), round(pois, 4))",
          explanation: {
            ar: "تقريب بواسون لذات حدين نادرة.",
            en: "Poisson approximation to rare binomial.",
          },
          expectedOutput: "0.2709 0.2707",
        },
        table: {
          title: {
            ar: "قرار: أي نموذج عدّ؟",
            en: "Decision: which count model?",
          },
          headers: {
            ar: ["السؤال", "النموذج", "معلمته"],
            en: ["Question", "Model", "Parameter"],
          },
          rows: [
            {
              cellsAr: ["نجاحات من n محاولة", "ذات حدين", "n وp"],
              cellsEn: ["Successes in n trials", "Binomial", "n and p"],
            },
            {
              cellsAr: ["أحداث في فترة/مساحة", "بواسون", "معدل λ"],
              cellsEn: ["Events in interval/area", "Poisson", "Rate λ"],
            },
            {
              cellsAr: ["محاولات حتى أول نجاح", "هندسي", "p ومتوسط 1/p"],
              cellsEn: ["Trials to first success", "Geometric", "p, mean 1/p"],
            },
            {
              cellsAr: ["n ضخمة وp ضئيلة", "بواسون تقريبًا", "λ=np"],
              cellsEn: ["Huge n, tiny p", "Poisson approx.", "λ=np"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بواسون بمعدل متغير",
          en: "Mistake: Poisson with changing rate",
        },
        body: {
          ar: "مكالمات ذروة وليل بمعدل واحد يكذب؛ قسّم الفترات أو نمذج المعدل متغيرًا.",
          en: "Peak and night calls under one rate lies; split intervals or model varying rate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: هندسي بلا شمول الناجحة",
          en: "Mistake: geometric excluding the success trial",
        },
        body: {
          ar: "تعريفات تختلف: عدد محاولات حتى النجاح شاملة أو إخفاقات قبله؛ صرّح بتعريفك.",
          en: "Definitions differ: trials including success or failures before it; declare yours.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: انعدام ذاكرة في أعمار مكونات",
          en: "Mistake: memorylessness for component lifetimes",
        },
        body: {
          ar: "مكون يهرم فيزيد عطله؛ الهندسي والأسي لا يصفان تآكلًا، بل أحداثًا بلا عمر.",
          en: "Aging components fail more; geometric/exponential do not describe wear, only ageless events.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أعطال شهرية",
          en: "Exercise: monthly failures",
        },
        prompt: {
          ar: "أعطال بمعدل 1.5 شهريًا بواسون. احتمال صفر أعطال؟ واحتمال 3 فأكثر؟",
          en: "Failures Poisson rate 1.5 monthly. P(zero)? P(3 or more)?",
        },
        requirements: {
          ar: ["استخدم صيغة بواسون.", "المتمم لثلاثة فأكثر."],
          en: ["Use Poisson formula.", "Complement for 3+."],
        },
        hint: {
          ar: "e^(−1.5) للصفر.",
          en: "e^(−1.5) for zero.",
        },
        solution: {
          language: "python",
          code: "from math import exp, factorial\nlam = 1.5\np = lambda k: exp(-lam)*lam**k/factorial(k)\nprint(round(p(0), 3), round(1-p(0)-p(1)-p(2), 3))",
          explanation: {
            ar: "نحو 0.223 صفرًا و0.191 ثلاثة فأكثر.",
            en: "About 0.223 zero, 0.191 three or more.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: انتظار صورة",
          en: "Exercise: waiting for a head",
        },
        prompt: {
          ar: "احتمال أن تحتاج أكثر من 4 رميات لأول صورة؟ ومتوقع الرميات؟",
          en: "Probability of needing more than 4 tosses for first head? Expected tosses?",
        },
        requirements: {
          ar: ["أكثر من 4 يعني 4 كتابات أولًا.", "متوسط هندسي 1/p."],
          en: ["More than 4 means 4 tails first.", "Geometric mean 1/p."],
        },
        hint: {
          ar: "(1/2)^4.",
          en: "(1/2)^4.",
        },
        solution: {
          language: "python",
          code: "print((1/2)**4)\nprint(1/0.5)",
          explanation: {
            ar: "0.0625 ومتوقع رميتين.",
            en: "0.0625 and expected two tosses.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بواسون أحداث فترة بمعدل λ.",
      "متوسط بواسون وتباينه λ.",
      "الهندسي انتظار أول نجاح بمتوسط 1/p.",
      "انعدام الذاكرة: الماضي لا يقرب النجاح.",
      "النموذج يختار بسؤال وشروط.",
    ],
    takeawaysEn: [
      "Poisson counts interval events at rate λ.",
      "Poisson mean and variance are λ.",
      "Geometric waits for first success, mean 1/p.",
      "Memoryless: past does not hasten success.",
      "Model choice follows question and conditions.",
    ],
    glossary: [
      {
        term: "Poisson distribution",
        termAr: "توزيع بواسون",
        definition: {
          ar: "عدّ أحداث مستقلة بمعدل ثابت في فترة.",
          en: "Count of independent events at constant rate in an interval.",
        },
      },
      {
        term: "Rate lambda",
        termAr: "معدل لامبدا",
        definition: {
          ar: "متوسط عدد الأحداث في الفترة.",
          en: "Average event count per interval.",
        },
      },
      {
        term: "Geometric distribution",
        termAr: "توزيع هندسي",
        definition: {
          ar: "عدد المحاولات حتى أول نجاح شاملة.",
          en: "Trials until first success inclusive.",
        },
      },
      {
        term: "Memoryless",
        termAr: "انعدام الذاكرة",
        definition: {
          ar: "الماضي لا يغير احتمال الانتظار المتبقي.",
          en: "Past does not change remaining-wait probability.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Poisson demo: defects per meter\nfrom math import exp, factorial\nlam = 0.5\nfor k in range(4):\n    print(k, round(exp(-lam)*lam**k/factorial(k), 3))",
    quiz: [
      {
        questionAr: "بواسون λ=4. متوسطه وتباينه؟",
        questionEn: "Poisson λ=4. Mean and variance?",
        optionsAr: [
          "متوسط 4 وتباين 2",
          "كلاهما 4",
          "متوسط 2 وتباين 4",
          "كلاهما 16",
        ],
        optionsEn: [
          "Mean 4, variance 2",
          "Both 4",
          "Mean 2, variance 4",
          "Both 16",
        ],
        answer: 1,
        explanationAr: "خاصية بواسون المميزة تساوي المتوسط والتباين.",
        explanationEn: "Poisson's signature: mean equals variance.",
      },
      {
        questionAr: "نجاح p=0.2 هندسي. متوقع محاولات أول نجاح؟",
        questionEn: "Geometric p=0.2. Expected trials to first success?",
        optionsAr: ["0.2", "4", "5", "25"],
        optionsEn: ["0.2", "4", "5", "25"],
        answer: 2,
        explanationAr: "1/p = 5.",
        explanationEn: "1/p = 5.",
      },
      {
        questionAr: "عدّ زبائن يدخلون ساعة بمعدل ثابت مستقلين. النموذج؟",
        questionEn:
          "Counting customers entering per hour, constant rate, independent. Model?",
        optionsAr: ["ذات حدين حتمًا", "هندسي", "طبيعي فقط", "بواسون"],
        optionsEn: [
          "Necessarily binomial",
          "Geometric",
          "Normal only",
          "Poisson",
        ],
        answer: 3,
        explanationAr: "أحداث فترة بمعدل: بواسون.",
        explanationEn: "Interval events at a rate: Poisson.",
      },
      {
        questionAr: "بعد 6 إخفاقات هندسية p=0.5، احتمال نجاح التالية؟",
        questionEn:
          "After 6 geometric failures p=0.5, next success probability?",
        optionsAr: [
          "0.5 بانعدام الذاكرة",
          "أعلى لأن النجاح مستحق",
          "أدنى لأن الحظ سيئ",
          "1 مؤكد",
        ],
        optionsEn: [
          "0.5 by memorylessness",
          "Higher, success is due",
          "Lower, bad luck",
          "Certain 1",
        ],
        answer: 0,
        explanationAr: "المحاولات مستقلة والماضي لا يغير p.",
        explanationEn: "Trials independent; past does not change p.",
      },
    ],
  },
  {
    slug: "continuous-uniform-exponential",
    titleAr:
      "المتغيرات المتصلة: منتظم وأسي (Continuous Variables: Uniform and Exponential) وكثافة لا احتمال نقطة",
    titleEn:
      "Continuous variables: uniform and exponential, and density is not point probability",
    summaryAr:
      "الفرق بين متقطع ومتصل، دالة كثافة الاحتمال ومساحة تحت منحنى، التوزيع المنتظم والأسي بلا ذاكرة، واحتمالات فترات لأزمنة انتظار وأطوال.",
    summaryEn:
      "Discrete versus continuous, probability density function and area under the curve, uniform and memoryless exponential distributions, and interval probabilities for waiting times and lengths.",
    duration: "90 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: توزيعا بواسون والهندسي (Poisson and Geometric Distributions): أحداث نادرة وزمن انتظار أول نجاح.",
    ],
    prerequisitesEn: [
      "Previous lesson: Poisson and geometric distributions: rare events and waiting time to first success.",
    ],
    objectivesAr: [
      "تمييز متصل من متقطع وسبب صفر احتمال النقطة.",
      "قراءة كثافة PDF كمساحة احتمال لفترة.",
      "حساب احتمالات منتظم على فترة ومتوسطه.",
      "حساب احتمالات أسي ومتوسطه وانعدام ذاكرته.",
      "ربط أسي ببواسون: عدّ وانتظار وجهان.",
    ],
    objectivesEn: [
      "Distinguish continuous from discrete and why point probability is zero.",
      "Read a PDF density as interval probability area.",
      "Compute uniform interval probabilities and mean.",
      "Compute exponential probabilities, mean, and memorylessness.",
      "Link exponential with Poisson: count and waiting are two faces.",
    ],
    explanationAr: [
      "المتصل (Continuous) قيم على مدى: طول وزمن وحرارة. احتمال قيمة دقيقة واحدة صفر لأن نقاطًا لا نهائية تتقاسم احتمالًا كليًا 1؛ نسأل عن فترات: P(170<طول<180). دالة الكثافة (Probability Density Function, PDF) منحنى مساحته الكلية 1 ومساحة أي فترة احتمالها. ارتفاع الكثافة ليس احتمالًا وقد يتجاوز 1.",
      "المنتظم (Uniform) كثافة ثابتة على [a,b]: وصول عشوائي خلال ساعة، أو مولد أرقام. احتمال فترة نسبتها من الطول الكلي، والمتوسط منتصف الفترة. بساطته تجعله نموذج جهل منظم وأساس محاكاة لاحقة.",
      "الأسي (Exponential) زمن انتظار حدث بواسون: مكالمة تالية، عطل تالٍ. كثافته λe^(−λx) ومتوسطه 1/λ واحتمال تجاوز t هو e^(−λt). انعدام ذاكرة: انتظار مضى لا يقرب الحدث إن ثبت المعدل. أزمنة خدمة وانتظار كثيرة أسية تقريبًا.",
      "بواسون يعدّ الأحداث في فترة والأسي ينتظر بينها؛ معدل واحد λ يصفهما معًا. اختيار الوجه بحسب السؤال: كم حدثًا؟ أم كم أنتظر؟",
    ],
    explanationEn: [
      "Continuous variables take values on a range: length, time, temperature. Exact point probability is zero because infinitely many points share total probability 1; we ask intervals: P(170<height<180). The probability density function is a curve of total area 1; any interval's area is its probability. Density height is not probability and may exceed 1.",
      "Uniform has constant density on [a,b]: random arrival within an hour, or a number generator. Interval probability is its share of total length; mean is the midpoint. Its simplicity makes it organized ignorance and a later simulation basis.",
      "Exponential is waiting time for a Poisson event: next call, next failure. Density λe^(−λx), mean 1/λ, P(exceed t) = e^(−λt). Memoryless: elapsed waiting does not hasten the event at constant rate. Many service and waiting times are roughly exponential.",
      "Poisson counts events in an interval; exponential waits between them; one rate λ describes both. Choose the face by question: how many events, or how long to wait?",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "حافلة كل 20 دقيقة ووصولك عشوائي: انتظارك منتظم بين 0 و20، ومتوسطه 10 دقائق، واحتمال انتظار أقل من 5 دقائق ربع. البرنامج يحسب فترات منتظمة.",
            "شرح سطرًا سطرًا: (1) a وb طرفا الفترة. (2) دالة prob تقسم طول الفترة المطلوبة على الطول الكلي. (3) نطبع احتمال أقل من 5 واحتمال بين 15 و20؛ كلاهما ربع لأن الطولين متساويان. الكثافة ثابتة فالمساحة تتناسب مع الطول فقط.",
            "غيّر الفترة إلى 30 دقيقة وتوقع احتمال أقل من 5 قبل التشغيل: سدس. ثم اسأل احتمال انتظار 10 دقائق بالضبط: صفر نظريًا.",
          ],
          en: [
            "A bus every 20 minutes, your arrival random: waiting is uniform 0 to 20, mean 10 minutes, P(wait under 5) one quarter. The program computes uniform intervals.",
            "Line by line: (1) a and b are interval endpoints. (2) function prob divides desired interval length by total length. (3) print P(under 5) and P(between 15 and 20); both quarters as lengths equal. Constant density makes area proportional to length only.",
            "Change interval to 30 minutes and predict P(under 5) before running: one sixth. Then ask P(wait exactly 10): theoretically zero.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'a, b = 0, 20\ndef prob(lo, hi):\n    return (hi - lo) / (b - a)\nprint("P(wait < 5):", prob(0, 5))\nprint("P(15 < wait < 20):", prob(15, 20))\nprint("mean wait:", (a + b) / 2)',
          explanation: {
            ar: "منتظم انتظار حافلة: فترات ومتوسط.",
            en: "Uniform bus waiting: intervals and mean.",
          },
          expectedOutput:
            "P(wait < 5): 0.25\nP(15 < wait < 20): 0.25\nmean wait: 10.0",
        },
      },
      {
        title: {
          ar: "أسي: زمن حتى عطل تالٍ",
          en: "Exponential: time to next failure",
        },
        paragraphs: {
          ar: [
            "أعطال بمعدل 0.5 شهريًا: متوسط انتظار شهرين، واحتمال صمود أكثر من 3 أشهر e^(−1.5) ≈ 0.223. صمدت 3 أشهر؟ احتمال صمود شهرين إضافيين كاحتمال صمود شهرين من البداية بانعدام الذاكرة، إن لم تتآكل المعدة.",
            "ضمانات المنتجات تستغل شكل الخطر: عطل مبكر وتآكل متأخر يكسرا الأسية، فيستخدم توزيع وايبول لاحقًا في هندسة الموثوقية.",
          ],
          en: [
            "Failures at rate 0.5 monthly: mean wait two months, P(survive over 3 months) e^(−1.5) ≈ 0.223. Survived 3 months? P(two more months) equals P(two months from start) by memorylessness, if equipment does not wear.",
            "Product warranties exploit hazard shape: early failure and late wear break exponentiality, so reliability engineering later uses Weibull.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from math import exp\nlam = 0.5\nprint("mean wait months:", 1/lam)\nprint("P(survive > 3):", round(exp(-lam*3), 3))\nprint("P(survive > 1):", round(exp(-lam*1), 3))',
          explanation: {
            ar: "بقاء أسي بمعدل نصف شهريًا.",
            en: "Exponential survival at half per month.",
          },
          expectedOutput:
            "mean wait months: 2.0\nP(survive > 3): 0.223\nP(survive > 1): 0.607",
        },
      },
      {
        title: {
          ar: "كثافة قد تتجاوز واحدًا",
          en: "Density can exceed one",
        },
        paragraphs: {
          ar: [
            "منتظم على [0,0.5] كثافته 2 لأن المساحة 2×0.5=1. من يقرأ الارتفاع احتمالًا يخطئ؛ المساحة وحدها احتمال. في رسوم الكثافة اسأل عن مساحة الفترة لا ارتفاع النقطة.",
            "مدرج تكراري بمقياس كثافة يقترب من PDF مع كبر العينة وصغر الفئات: جسر الوصفي بالنظري.",
          ],
          en: [
            "Uniform on [0,0.5] has density 2 because area 2×0.5=1. Reading height as probability errs; only area is probability. In density charts ask interval area, not point height.",
            "A density-scaled histogram approaches the PDF as sample grows and bins shrink: bridge from descriptive to theory.",
          ],
        },
        code: {
          language: "python",
          snippet: 'print("density on [0,0.5]:", 1/0.5)\nprint("area:", 2*0.5)',
          explanation: {
            ar: "كثافة 2 ومساحة كلية 1.",
            en: "Density 2, total area 1.",
          },
          expectedOutput: "density on [0,0.5]: 2.0\narea: 1.0",
        },
      },
      {
        title: {
          ar: "تراكمية متصلة وسلاسة",
          en: "Continuous CDF and smoothness",
        },
        paragraphs: {
          ar: [
            "F(x)=P(X≤x) للمنتظم خط صاعد، وللأسي 1−e^(−λx) منحنى يقترب من 1. احتمال فترة فرق تراكميين كما في المتقطع، لكن بلا قفزات. المئويات عكس التراكمية: قيمة عندها F تساوي النسبة.",
            "كل استدلال لاحق يقرأ تراكميات طبيعية وتائية؛ إتقان F هنا استثمار.",
          ],
          en: [
            "F(x)=P(X≤x) for uniform is a rising line; for exponential 1−e^(−λx), a curve approaching 1. Interval probability is a CDF difference as in discrete, but without jumps. Percentiles invert the CDF: value where F equals the proportion.",
            "All later inference reads normal and t CDFs; mastering F here is an investment.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from math import exp\nlam = 0.5\nfor t in [1, 2, 4]:\n    print(t, round(1-exp(-lam*t), 3))",
          explanation: {
            ar: "تراكمية أسي عند أزمنة متزايدة.",
            en: "Exponential CDF at increasing times.",
          },
          expectedOutput: "1 0.393\n2 0.632\n4 0.865",
        },
        table: {
          title: {
            ar: "قرار: منتظم أم أسي أم بواسون؟",
            en: "Decision: uniform, exponential, or Poisson?",
          },
          headers: {
            ar: ["السؤال", "النموذج", "علامة"],
            en: ["Question", "Model", "Signal"],
          },
          rows: [
            {
              cellsAr: ["موضع عشوائي في فترة", "منتظم", "كثافة ثابتة"],
              cellsEn: [
                "Random position in interval",
                "Uniform",
                "Constant density",
              ],
            },
            {
              cellsAr: ["زمن حتى حدث تالٍ", "أسي", "معدل ثابت وذاكرة معدومة"],
              cellsEn: [
                "Time to next event",
                "Exponential",
                "Constant rate, memoryless",
              ],
            },
            {
              cellsAr: ["عدد أحداث في فترة", "بواسون", "عدّ لا زمن"],
              cellsEn: [
                "Event count in interval",
                "Poisson",
                "Count, not time",
              ],
            },
            {
              cellsAr: ["احتمال قيمة دقيقة متصلة", "صفر دائمًا", "اسأل عن فترة"],
              cellsEn: [
                "Exact continuous value",
                "Always zero",
                "Ask an interval",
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
          ar: "خطأ: ارتفاع كثافة كاحتمال",
          en: "Mistake: density height as probability",
        },
        body: {
          ar: "الكثافة قد تتجاوز 1؛ الاحتمال مساحة فترة فقط.",
          en: "Density may exceed 1; probability is interval area only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسي لأعمار تتآكل",
          en: "Mistake: exponential for wearing lifetimes",
        },
        body: {
          ar: "خطر متزايد مع العمر يكسر انعدام الذاكرة؛ افحص شكل الخطر.",
          en: "Age-increasing hazard breaks memorylessness; check hazard shape.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منتظم لظاهرة متركزة",
          en: "Mistake: uniform for a concentrated phenomenon",
        },
        body: {
          ar: "أطوال بشرية ليست منتظمة؛ المنتظم افتراض جهل لا وصف طبيعة غالبًا.",
          en: "Human heights are not uniform; uniform is an ignorance assumption, rarely nature's description.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منتظم مولد أرقام",
          en: "Exercise: uniform number generator",
        },
        prompt: {
          ar: "عدد منتظم بين 0 و1. احتمال وقوعه بين 0.3 و0.7؟ ومتوسطه؟",
          en: "Uniform number between 0 and 1. P(between 0.3 and 0.7)? Mean?",
        },
        requirements: {
          ar: ["طول فترة على طول كلي.", "منتصف الفترة."],
          en: ["Interval length over total length.", "Interval midpoint."],
        },
        hint: {
          ar: "0.4 من الطول الكلي 1.",
          en: "0.4 of total length 1.",
        },
        solution: {
          language: "python",
          code: "print(0.7-0.3)\nprint((0+1)/2)",
          explanation: {
            ar: "احتمال 0.4 ومتوسط 0.5.",
            en: "Probability 0.4, mean 0.5.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أسي مكالمات",
          en: "Exercise: exponential calls",
        },
        prompt: {
          ar: "مكالمات بمعدل 3 ساعة. احتمال انتظار أكثر من 30 دقيقة للمكالمة التالية؟",
          en: "Calls at rate 3 per hour. P(wait over 30 minutes for next call)?",
        },
        requirements: {
          ar: ["حوّل 30 دقيقة إلى 0.5 ساعة.", "e^(−λt)."],
          en: ["Convert 30 minutes to 0.5 hour.", "e^(−λt)."],
        },
        hint: {
          ar: "λt = 1.5.",
          en: "λt = 1.5.",
        },
        solution: {
          language: "python",
          code: "from math import exp\nprint(round(exp(-3*0.5), 3))",
          explanation: {
            ar: "نحو 0.223.",
            en: "About 0.223.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المتصل احتماله مساحة فترة.",
      "الكثافة ارتفاعها ليس احتمالًا.",
      "المنتظم نسبة أطوال ومتوسطه منتصف.",
      "الأسي انتظار بواسون بلا ذاكرة.",
      "بواسون عدّ والأسي انتظار.",
    ],
    takeawaysEn: [
      "Continuous probability is interval area.",
      "Density height is not probability.",
      "Uniform is length ratio, mean midpoint.",
      "Exponential is memoryless Poisson waiting.",
      "Poisson counts; exponential waits.",
    ],
    glossary: [
      {
        term: "Continuous variable",
        termAr: "متغير متصل",
        definition: {
          ar: "قيم على مدى عددي متصل كالزمن والطول.",
          en: "Values on a numeric continuum like time and length.",
        },
      },
      {
        term: "PDF",
        termAr: "دالة كثافة الاحتمال",
        definition: {
          ar: "منحنى مساحته الكلية 1 ومساحة الفترة احتمالها.",
          en: "Curve of total area 1; interval area is probability.",
        },
      },
      {
        term: "Uniform distribution",
        termAr: "توزيع منتظم",
        definition: {
          ar: "كثافة ثابتة على فترة محددة.",
          en: "Constant density on a fixed interval.",
        },
      },
      {
        term: "Exponential distribution",
        termAr: "توزيع أسي",
        definition: {
          ar: "زمن انتظار حدث بمعدل ثابت بلا ذاكرة.",
          en: "Waiting time for constant-rate event, memoryless.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Continuous demo: uniform and exponential\nfrom math import exp\nprint("uniform P(0.3<X<0.7):", 0.7-0.3)\nprint("exponential P(T>2), lam=0.5:", round(exp(-0.5*2), 3))',
    quiz: [
      {
        questionAr: "طول متصل، P(الطول = 170.000 تمامًا)؟",
        questionEn: "Continuous height, P(height = 170.000 exactly)?",
        optionsAr: [
          "0.5",
          "يعتمد على الكثافة عندها كاحتمال",
          "صفر؛ نسأل عن فترة",
          "1",
        ],
        optionsEn: [
          "0.5",
          "Equals density there as probability",
          "Zero; ask an interval",
          "1",
        ],
        answer: 2,
        explanationAr: "نقطة واحدة مساحتها صفر في متصل.",
        explanationEn: "A single point has zero area in a continuum.",
      },
      {
        questionAr: "منتظم [10,30]، P(X<15)؟",
        questionEn: "Uniform [10,30], P(X<15)?",
        optionsAr: ["0.5", "5/30", "0.15", "0.25"],
        optionsEn: ["0.5", "5/30", "0.15", "0.25"],
        answer: 3,
        explanationAr: "طول 5 من كلي 20.",
        explanationEn: "Length 5 of total 20.",
      },
      {
        questionAr: "أسي متوسطه 4 دقائق. معدله λ؟",
        questionEn: "Exponential mean 4 minutes. Rate λ?",
        optionsAr: ["0.25 في الدقيقة", "4 في الدقيقة", "16", "0.5"],
        optionsEn: ["0.25 per minute", "4 per minute", "16", "0.5"],
        answer: 0,
        explanationAr: "المتوسط 1/λ فيكون λ=1/4.",
        explanationEn: "Mean 1/λ so λ=1/4.",
      },
      {
        questionAr: "كثافة منتظم [0,0.25] ارتفاعها؟",
        questionEn: "Uniform [0,0.25] density height?",
        optionsAr: ["0.25", "4 ومساحتها الكلية 1", "1", "مستحيلة لأنها فوق 1"],
        optionsEn: ["0.25", "4, total area 1", "1", "Impossible above 1"],
        answer: 1,
        explanationAr: "ارتفاع × عرض 0.25 = 1.",
        explanationEn: "Height × width 0.25 = 1.",
      },
    ],
  },
];
