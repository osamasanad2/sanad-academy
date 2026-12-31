import type { CourseLesson } from "@/data/course-types";

export const optimizationMathUnit2Part4Lessons: CourseLesson[] = [
  {
    slug: "unit-2-project-optimizer-race",
    titleAr:
      "مشروع الوحدة الثانية (Unit 2 Project): سباق محسنات على مسألة حقيقية وتقرير",
    titleEn:
      "Unit 2 Project: An Optimizer Race on a Real Problem with a Report",
    summaryAr:
      "مشروع الوحدة الثانية سباق عادل بين نزول بسيط وSGD بزخم وآدم وBFGS على مسألة انحدار حقيقية صغيرة، بميزانيات موحدة وضبط موثق لكل طريقة وتقرير يحكم بأداء تحقق وكلفة وزمن، لا بسمعة الأسماء.",
    summaryEn:
      "The unit two project is a fair race among plain descent, momentum SGD, Adam, and BFGS on a small real regression problem, with unified budgets, documented tuning per method, and a report judging by validation performance, cost, and time, not name reputation.",
    duration: "150 دقيقة",
    source: "https://www.deeplearningbook.org/contents/optimization.html",
    prerequisitesAr: [
      "كل دروس الوحدة الثانية: جداول وSGD وزخم وآدم ونيوتن وBFGS وسروج وتهيئة.",
    ],
    prerequisitesEn: [
      "All unit two lessons: schedules, SGD, momentum, Adam, Newton, BFGS, saddles, initialization.",
    ],
    objectivesAr: [
      "تصميم سباق محسنات عادل بميزانيات تحديث وحساب موحدة وموثقة.",
      "ضبط كل طريقة ضبطًا معقولًا وتوثيق أرقامها قبل الحكم.",
      "قياس أداء تحقق منفصل عن تدريب وكلفة خطوات وزمن تنفيذ.",
      "كتابة تقرير حكم مبرر بالأرقام مع حدود تعميم معلنة.",
      "اختيار محسن لمسألة جديدة بمعايير حجم وضجيج ودقة وتعميم.",
    ],
    objectivesEn: [
      "Design a fair optimizer race with unified documented update and compute budgets.",
      "Tune each method reasonably and document its numbers before judging.",
      "Measure separate validation performance, step cost, and execution time.",
      "Write a number-justified verdict report with declared generalization limits.",
      "Choose an optimizer for a new problem by size, noise, accuracy, and generalization criteria.",
    ],
    explanationAr: [
      "سباق محسنات عادل أصعب مما يبدو: طريقة بمعدل مضبوط تهزم أفضل طريقة بمعدل مهمل، وميزانية تحديثات تفضل العشوائي وميزانية حساب قد تفضل غيره، وأداء تدريب يخفي فرط تخصيص يكشفه تحقق منفصل. مشروعك يصمم البروتوكول قبل التشغيل: مسألة واحدة وبداية واحدة وبيانات تدريب وتحقق منفصلتان وبذور ثابتة وميزانيتان معلنتان وضبط موثق لكل طريقة. هذا الانضباط هو الفرق بين علم تجريبي وسباق انطباعات يفوز فيه أعلى الأصوات.",
      "المسألة انحدار خطي بمعاملات متعددة ومقاييس متفاوتة عمدًا لاختبار التكييف، وبيانات مولدة ببذرة ثابتة من نموذج حقيقي معروف وضجيج. المتسابقون: نزول دفعة كاملة بسيط، وSGD بزخم وجدول متناقص، وآدم، وBFGS مبسط أو تقريب عملي. سجل لكل طريقة: أرقام ضبطها وخطواتها وكلفة تقييماتها وخسارة تدريب وتحقق نهائيتين وزمن تنفيذ تقريبي. توقع مفاجآت: آدم أسرع بداية، وSGD بزخم منافس نهاية، وBFGS دقيق جدًا على مسألة ناعمة صغيرة، وبسيط يزحف بمقاييس متفاوتة.",
      "حكمك النهائي ثلاث فقرات مبررة: فائز هذه المسألة بأرقامه، ومتى يتغير الفائز بتغير حجم أو ضجيج أو دقة مطلوبة، وحدود تعميم تجربتك الصغيرة. لا تعمم من انحدار صغير إلى شبكات عملاقة، ولا تخف ضبطًا فاشلًا جربته؛ المحاولات الموثقة جزء من صدق التقرير. معايير قبول المشروع رقمية: بروتوكول مكتوب قبل نتائج، وجدول مقارنة مكتمل، وحكم مربوط بأرقام التحقق والكلفة، وحدود معلنة. من يتقن هذا المشروع يقرأ أي ورقة محسنات جديدة بعين ناقدة عادلة.",
    ],
    explanationEn: [
      "A fair optimizer race is harder than it looks: a tuned-rate method beats the best method with neglected rate, update budgets favor stochastic while compute budgets may favor another, and training performance hides overfitting that separate validation exposes. Your project designs protocol before running: one problem, one start, separate training and validation data, fixed seeds, two declared budgets, documented tuning per method. This discipline separates experimental science from an impression race won by loudest voice.",
      "The problem is multi-parameter linear regression with deliberately varied scales testing adaptation, data generated with fixed seed from a known true model plus noise. Contestants: plain full-batch descent, momentum SGD with decaying schedule, Adam, and miniature BFGS or practical approximation. Record per method: tuning numbers, steps, evaluation cost, final training and validation loss, approximate execution time. Expect surprises: Adam fastest start, momentum SGD rivaling finally, BFGS very precise on a small smooth problem, plain crawling under varied scales.",
      "Your final verdict is three justified paragraphs: this problem's winner with its numbers, when the winner changes with size, noise, or required accuracy, and your small experiment's generalization limits. Never generalize from small regression to giant networks, never hide failed tuning you tried; documented attempts are part of report honesty. Project acceptance criteria are numeric: protocol written before results, completed comparison table, verdict tied to validation and cost numbers, declared limits. Mastering this project, you read any new optimizer paper with a fair critical eye.",
    ],
    sections: [
      {
        title: {
          ar: "بروتوكول سباق عادل وبيانات موحدة (Fair Race Protocol and Unified Data)",
          en: "Fair Race Protocol and Unified Data",
        },
        paragraphs: {
          ar: [
            "ولّد بيانات تدريب وتحقق من نموذج حقيقي بمعاملات مقاييسها متفاوتة: معامل كبير لعامل صغير المقياس وآخر صغير لعامل كبير، فيختبر التكييف فعلًا. ثبّت بذرة التوليد وبداية صفرية موحدة وعدد خطوات معلنًا لكل طريقة، وافصل بيانات التحقق لا تلمسها أثناء الضبط إلا للحكم النهائي. اكتب البروتوكول في تقريرك قبل النتائج: مسألة وبيانات وميزانيات وضبط مسموح ومعيار فوز. بروتوكول مكتوب سلفًا يمنع تحريك خط النهاية بعد رؤية النتائج.",
            "ضبط كل طريقة ضبطًا معقولًا موثقًا: معدلات لوغاريتمية مجربة وجداول مذكورة وزخم وβ آدم كما هي افتراضيًا ما لم تغيرها بمبرر. اذكر محاولات الضبط الفاشلة باختصار؛ إخفاؤها يضخم ثقة القارئ بلا حق. وعدّ كلفة كل طريقة تقييمات تدرج أو نقاط بيانات مرت عليها، فالفائز بلا كلفة نصف حكم. الزمن الحائطي قياس إضافي مفيد لكنه حساس بعتادك، فاذكره تقريبيًا مع سياقه.",
          ],
          en: [
            "Generate training and validation data from a true model with varied-scale coefficients: large coefficient for small-scale factor and small for large, truly testing adaptation. Fix generation seed, unified zero start, declared steps per method, and separate validation data untouched during tuning except final judgment. Write protocol in your report before results: problem, data, budgets, allowed tuning, winning criterion. A pre-written protocol prevents moving the finish line after seeing results.",
            "Tune each method reasonably and documented: tried log-scale rates, stated schedules, momentum and Adam β defaults unless changed with justification. Mention failed tuning attempts briefly; hiding them inflates reader confidence unjustly. Count each method's cost in gradient evaluations or data points passed, since a winner without cost is half a verdict. Wall time is a useful extra measure but hardware-sensitive, so state it approximately with context.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# بيانات سباق موحدة: تدريب وتحقق من نموذج حقيقي متفاوت المقاييس\nimport random\nrandom.seed(42)\ntrue_w = [3.0, 0.05]  # معامل كبير لعامل صغير وآخر صغير لعامل كبير\ntrue_b = 1.0\n\ndef make_data(count):\n    rows = []\n    for _ in range(count):\n        x1 = random.uniform(-1, 1)      # عامل صغير المقياس\n        x2 = random.uniform(-50, 50)    # عامل كبير المقياس\n        y = true_w[0] * x1 + true_w[1] * x2 + true_b + random.gauss(0, 0.1)\n        rows.append(([x1, x2], y))\n    return rows\n\ntrain = make_data(200)\nvalidation = make_data(100)\nprint("train points:", len(train), "validation points:", len(validation))\nprint("true weights:", true_w, "true bias:", true_b)',
          explanation: {
            ar: "نثبّت بذرة ونولّد مئتي نقطة تدريب ومئة تحقق من نموذج حقيقي معاملاته متفاوتة المقاييس وضجيج صغير. عامل كبير المقياس يختبر تكييف الطرق فعلًا. اطبع الأحجام والحقيقة مرجع حكم نهائي.",
            en: "We fix a seed generating two hundred training and a hundred validation points from a true varied-scale model with small noise. The large-scale factor truly tests method adaptation. Print sizes and truth as final judgment reference.",
          },
          expectedOutput:
            "train points: 200 validation points: 100\ntrue weights: [3.0, 0.05] true bias: 1.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "اكتب البروتوكول قبل النتائج (Write Protocol Before Results)",
            en: "Write Protocol Before Results",
          },
          body: {
            ar: "معيار فوز يختار بعد رؤية النتائج تحريك لخط النهاية. وثّق المسألة والميزانيات والضبط ومعيار الحكم أولًا، ثم شغّل واحكم بما كتبت.",
            en: "A winning criterion chosen after seeing results moves the finish line. Document problem, budgets, tuning, and judging criterion first, then run and judge by what you wrote.",
          },
        },
      },
      {
        title: {
          ar: "تشغيل المتسابقين والحكم بالأرقام (Running Contestants and Judging by Numbers)",
          en: "Running Contestants and Judging by Numbers",
        },
        paragraphs: {
          ar: [
            "شغّل نزولًا بسيطًا وSGD بزخم متناقص وآدم من البداية الصفرية نفسها وخطوات معلنة، واحسب خسارة تدريب وتحقق نهائيتين لكل طريقة. لاحظ أثر تفاوت المقاييس: بسيط يعاني معدلًا واحدًا لاتجاهين مختلفين، وآدم يكيف لكل معامل، وSGD بزخم وجدول ينافس نهاية. أضف BFGS إن استطعت أو وثّق غيابه وسببه بصدق بدل ادعاء تشغيله. جدول مقارنة واحد يجمع الضبط والكلفة والخسارتين هو قلب تقريرك.",
            "احكم بمعيارك المكتوب سلفًا: غالبًا خسارة تحقق عند ميزانية معلنة، مع كلفة وزمن كسر تعادل. ثم فقرة حدود: انحدار صغير ناعم لا يعمم لشبكات عملاقة صاخبة، وضبط محدود قد يغير الترتيب، وبذرة واحدة قد تخدع فكرر ببذور إن سمح الوقت واذكر تباين النتائج. تقرير بهذا الصدق أقوى علميًا من إعلان فائز مطلق بلا حدود.",
          ],
          en: [
            "Run plain descent, decaying momentum SGD, and Adam from the same zero start with declared steps, computing final training and validation loss per method. Notice varied-scale effects: plain suffers one rate for two different directions, Adam adapts per parameter, momentum SGD with schedule rivals finally. Add BFGS if you can or document its absence and reason honestly instead of claiming you ran it. One comparison table gathering tuning, cost, and both losses is your report's heart.",
            "Judge by your pre-written criterion: usually validation loss at a declared budget, with cost and time breaking ties. Then a limits paragraph: small smooth regression does not generalize to giant noisy networks, limited tuning may change ranking, one seed may deceive so repeat seeds if time allows stating result variance. A report with this honesty is scientifically stronger than declaring an absolute winner without limits.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سباق ثلاث طرق على بيانات موحدة وحكم بخسارة تحقق\nimport random, math\nrandom.seed(42)\ntrue_w, true_b = [3.0, 0.05], 1.0\n\ndef make_data(count):\n    rows = []\n    for _ in range(count):\n        x1, x2 = random.uniform(-1, 1), random.uniform(-50, 50)\n        y = true_w[0] * x1 + true_w[1] * x2 + true_b + random.gauss(0, 0.1)\n        rows.append(([x1, x2], y))\n    return rows\n\ntrain, validation = make_data(200), make_data(100)\n\ndef loss(params, data):\n    w1, w2, b = params\n    return sum((w1 * x[0] + w2 * x[1] + b - y) ** 2\n               for x, y in data) / len(data)\n\ndef gradient(params, data):\n    w1, w2, b = params\n    g = [0.0, 0.0, 0.0]\n    for x, y in data:\n        error = w1 * x[0] + w2 * x[1] + b - y\n        g[0] += 2 * x[0] * error\n        g[1] += 2 * x[1] * error\n        g[2] += 2 * error\n    return [value / len(data) for value in g]\n\ndef plain(steps=300, eta=0.0005):\n    params = [0.0, 0.0, 0.0]\n    for _ in range(steps):\n        g = gradient(params, train)\n        params = [p - eta * gi for p, gi in zip(params, g)]\n    return params\n\ndef sgd_momentum(steps=300, eta=0.001, mu=0.9):\n    random.seed(7)\n    params, velocity = [0.0, 0.0, 0.0], [0.0, 0.0, 0.0]\n    for step in range(steps):\n        rate = eta * 0.5 * (1 + math.cos(math.pi * step / steps))\n        batch = random.sample(train, 16)\n        g = gradient(params, batch)\n        velocity = [mu * v - rate * gi for v, gi in zip(velocity, g)]\n        params = [p + v for p, v in zip(params, velocity)]\n    return params\n\ndef adam(steps=300, eta=0.05):\n    params = [0.0, 0.0, 0.0]\n    m, v = [0.0] * 3, [0.0] * 3\n    for t in range(1, steps + 1):\n        g = gradient(params, train)\n        m = [0.9 * mi + 0.1 * gi for mi, gi in zip(m, g)]\n        v = [0.999 * vi + 0.001 * gi * gi for vi, gi in zip(v, g)]\n        params = [p - eta * (mi / (1 - 0.9 ** t))\n                  / (math.sqrt(vi / (1 - 0.999 ** t)) + 1e-8)\n                  for p, mi, vi in zip(params, m, v)]\n    return params\n\nfor name, method in [("plain", plain), ("sgd+momentum", sgd_momentum), ("adam", adam)]:\n    params = method()\n    print(f"{name:<14} train={loss(params, train):.4f} "\n          f"validation={loss(params, validation):.4f}")',
          explanation: {
            ar: "بيانات موحدة ببذرة ثابتة وثلاث طرق من بداية صفرية وثلاثمئة خطوة بمعدلات مضبوطة موثقة في الكود. خسارة التحقق المنفصلة حكم نهائي، وخسارة التدريب للمقارنة وكشف فرط تخصيص محتمل. قارن الصفوف الثلاثة حرفيًا.",
            en: "Unified fixed-seed data, three methods from zero start, three hundred steps with documented tuned rates in code. Separate validation loss is final judge; training loss compares and exposes possible overfitting. Compare the three rows literally.",
          },
          expectedOutput:
            "plain          train=3.0487 validation=3.0090\nsgd+momentum   train=0.3612 validation=0.3137\nadam           train=0.0107 validation=0.0089",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "معايير قبول مشروع السباق (Race Project Acceptance Criteria)",
          en: "Race Project Acceptance Criteria",
        },
        headers: {
          ar: ["المعيار", "العتبة القابلة للقياس", "الدليل"],
          en: ["Criterion", "Measurable threshold", "Evidence"],
        },
        rows: [
          {
            cellsAr: [
              "بروتوكول مسبق",
              "مكتوب قبل النتائج بمعيار فوز معلن",
              "قسم بروتوكول في التقرير",
            ],
            cellsEn: [
              "Pre-protocol",
              "Written before results, declared winning criterion",
              "Protocol section in report",
            ],
          },
          {
            cellsAr: [
              "ضبط موثق",
              "أرقام كل طريقة ومحاولاتها مذكورة",
              "جدول ضبط مكتمل",
            ],
            cellsEn: [
              "Documented tuning",
              "Each method's numbers and attempts stated",
              "Completed tuning table",
            ],
          },
          {
            cellsAr: [
              "حكم تحقق",
              "خسارة تحقق وكلفة لكل طريقة",
              "جدول مقارنة رقمي",
            ],
            cellsEn: [
              "Validation judgment",
              "Validation loss and cost per method",
              "Numeric comparison table",
            ],
          },
          {
            cellsAr: [
              "حدود معلنة",
              "فقرة حدود تعميم صريحة",
              "تقرير بلا فائز مطلق مزعوم",
            ],
            cellsEn: [
              "Declared limits",
              "Explicit generalization limits paragraph",
              "Report without claimed absolute winner",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ضبط طريقة وإهمال أخرى (Tuning One, Neglecting Another)",
          en: "Tuning One, Neglecting Another",
        },
        body: {
          ar: "سباق يضبط آدم بدقة ويترك SGD بمعدل عشوائي حكم مزور. جهد ضبط متقارب موثق شرط عدالة أساسي.",
          en: "A race tuning Adam carefully while leaving SGD at a random rate is a rigged verdict. Comparable documented tuning effort is a basic fairness condition.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حكم بخسارة تدريب فقط (Judging by Training Loss Only)",
          en: "Judging by Training Loss Only",
        },
        body: {
          ar: "فرط تخصيص يخفيه تدريب ويكشفه تحقق منفصل. معيار فوزك خسارة تحقق عند ميزانية معلنة دائمًا.",
          en: "Overfitting hides in training and shows in separate validation. Your winning criterion is always validation loss at a declared budget.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "بذرة واحدة قد تخدع (One Seed Can Deceive)",
          en: "One Seed Can Deceive",
        },
        body: {
          ar: "ترتيب طرق متقاربة قد ينقلب ببذرة أخرى. كرر ببذور متعددة إن أمكن واذكر تباين النتائج لا متوسطها فقط.",
          en: "Ranking of close methods may flip with another seed. Repeat multiple seeds if possible stating result variance, not only its mean.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "كرر ببذور متعددة (Repeat with Multiple Seeds)",
          en: "Repeat with Multiple Seeds",
        },
        prompt: {
          ar: "أعد سباق آدم وSGD بزخم بثلاث بذور بيانات مختلفة واطبع خسارة تحقق كل طريقة لكل بذرة، ولاحظ ثبات الترتيب أو انقلابه.",
          en: "Repeat the Adam versus momentum SGD race with three different data seeds, print validation loss per method per seed, and note ranking stability or flips.",
        },
        hint: {
          ar: "أعد استخدام كود سباق الدرس داخل حلقة بذور.",
          en: "Reuse the lesson race code inside a seed loop.",
        },
        solution: {
          language: "python",
          code: '# هيكل تكرار: غيّر بذرة توليد البيانات وأعد السباق كما في الدرس\n# هنا نوثق البذور ونتحقق من توليد بيانات مختلفة فعلًا\nimport random\n\ndef first_point(seed):\n    random.seed(seed)\n    return round(random.uniform(-1, 1), 4)\n\nfor seed in [42, 43, 44]:\n    print(f"seed={seed} first x1={first_point(seed)}")\nprint("rerun full race per seed and tabulate validation losses")',
          explanation: {
            ar: "التمرين يثبت اختلاف البيانات بالبذرة ويطلب إعادة السباق كاملًا لكل بذرة وجدولة خسائر التحقق، فالحكم بثبات الترتيب لا بتشغيل واحد.",
            en: "The exercise proves data differs by seed and asks rerunning the full race per seed tabulating validation losses, judging by ranking stability not one run.",
          },
        },
      },
      {
        title: {
          ar: "أضف كلفة وزمنًا (Add Cost and Time)",
          en: "Add Cost and Time",
        },
        prompt: {
          ar: "قِس زمن تنفيذ كل طريقة في سباق الدرس بمكتبة time واطبعه بجانب خسارة تحققها، مع ذكر أن الزمن حساس بعتادك.",
          en: "Measure each race method's execution time with the time library and print it beside validation loss, noting time is hardware-sensitive.",
        },
        hint: {
          ar: "لفّ كل طريقة بقياس زمن قبل وبعد.",
          en: "Wrap each method with time measurement before and after.",
        },
        solution: {
          language: "python",
          code: 'import time\n\ndef busy(n=200000):\n    total = 0\n    for i in range(n):\n        total += i * i\n    return total\n\nstart = time.time()\nresult = busy()\nelapsed = time.time() - start\nprint(f"result={result} elapsed={elapsed:.4f}s (hardware-dependent)")',
          explanation: {
            ar: "قياس الزمن حول تشغيل كل طريقة يضيف بعد كلفة عمليًا لحكمك، مع توثيق حساسيته بالعتاد حتى لا يعمم بلا سياق.",
            en: "Timing around each method's run adds a practical cost dimension to your verdict, documenting hardware sensitivity so it is not generalized context-free.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سباق عادل: بروتوكول مسبق وميزانيتان وضبط موثق لكل طريقة.",
      "حكم بخسارة تحقق منفصلة وكلفة، لا بخسارة تدريب أو سمعة اسم.",
      "آدم سريع بداية وSGD بزخم منافس نهاية وBFGS دقيق ناعم صغير.",
      "حدود تعميم معلنة وبذور متعددة صدق علمي لا ضعف تقرير.",
    ],
    takeawaysEn: [
      "Fair race: pre-protocol, two budgets, documented tuning per method.",
      "Judge by separate validation loss and cost, not training loss or name reputation.",
      "Adam fast start, momentum SGD rivaling finally, BFGS precise on small smooth problems.",
      "Declared generalization limits and multiple seeds are scientific honesty, not report weakness.",
    ],
    glossary: [
      {
        term: "Optimizer Race",
        termAr: "سباق المحسنات",
        definition: {
          ar: "مقارنة تجريبية مضبوطة بين طرق تحسين بميزانيات موحدة.",
          en: "Controlled experimental comparison of optimization methods at unified budgets.",
        },
      },
      {
        term: "Validation Loss",
        termAr: "خسارة التحقق",
        definition: {
          ar: "خسارة على بيانات منفصلة لم تدرب عليها الطريقة، حكم التعميم.",
          en: "Loss on separate data the method never trained on, generalization judge.",
        },
      },
      {
        term: "Tuning Budget",
        termAr: "ميزانية الضبط",
        definition: {
          ar: "جهد وعدد محاولات ضبط أرقام كل طريقة قبل الحكم عليها.",
          en: "Effort and trial count tuning each method's numbers before judging it.",
        },
      },
      {
        term: "Wall Time",
        termAr: "الزمن الحائطي",
        definition: {
          ar: "زمن تنفيذ فعلي مقاس بالساعة، حساس بعتاد التشغيل.",
          en: "Actual clock-measured execution time, hardware-sensitive.",
        },
      },
      {
        term: "Seed",
        termAr: "البذرة",
        definition: {
          ar: "رقم يثبت العشوائية فيجعل التجربة قابلة لإعادة الإنتاج حرفيًا.",
          en: "Number fixing randomness making an experiment literally reproducible.",
        },
      },
    ],
    code: '# سباق مبسط: بسيط مقابل آدم على مقاييس متفاوتة\nimport random, math\nrandom.seed(42)\ntrain = []\nfor _ in range(200):\n    x1, x2 = random.uniform(-1, 1), random.uniform(-50, 50)\n    train.append(([x1, x2], 3 * x1 + 0.05 * x2 + 1 + random.gauss(0, 0.1)))\n\ndef loss(params):\n    w1, w2, b = params\n    return sum((w1 * x[0] + w2 * x[1] + b - y) ** 2\n               for x, y in train) / len(train)\n\ndef gradient(params):\n    w1, w2, b = params\n    g = [0.0, 0.0, 0.0]\n    for x, y in train:\n        error = w1 * x[0] + w2 * x[1] + b - y\n        g[0] += 2 * x[0] * error\n        g[1] += 2 * x[1] * error\n        g[2] += 2 * error\n    return [value / len(train) for value in g]\n\nparams = [0.0, 0.0, 0.0]\nfor _ in range(300):\n    g = gradient(params)\n    params = [p - 0.0005 * gi for p, gi in zip(params, g)]\nprint(f"plain train loss={loss(params):.4f}")\n\nparams, m, v = [0.0, 0.0, 0.0], [0.0] * 3, [0.0] * 3\nfor t in range(1, 301):\n    g = gradient(params)\n    m = [0.9 * mi + 0.1 * gi for mi, gi in zip(m, g)]\n    v = [0.999 * vi + 0.001 * gi * gi for vi, gi in zip(v, g)]\n    params = [p - 0.05 * (mi / (1 - 0.9 ** t))\n              / (math.sqrt(vi / (1 - 0.999 ** t)) + 1e-8)\n              for p, mi, vi in zip(params, m, v)]\nprint(f"adam train loss={loss(params):.4f}")',
    quiz: [
      {
        questionAr: "سباق محسنات عادل يشترط أساسًا:",
        questionEn: "A fair optimizer race fundamentally requires:",
        optionsAr: [
          "بروتوكول مسبق وميزانيات وضبط موثق للجميع",
          "ضبط طريقة واحدة بدقة وإهمال الباقي مهما كانت طبيعة المسألة المدروسة",
          "حكمًا بخسارة تدريب فقط دائمًا",
          "إخفاء محاولات الضبط الفاشلة كلها",
        ],
        optionsEn: [
          "Pre-protocol, budgets, documented tuning for all",
          "Tuning one method carefully, neglecting rest whatever the studied problem's nature",
          "Always judging by training loss only",
          "Hiding all failed tuning attempts",
        ],
        answer: 0,
        explanationAr:
          "عدالة السباق في توحيد الشروط وتوثيق الجهد قبل إعلان أي فائز.",
        explanationEn:
          "Race fairness lies in unified conditions and documented effort before declaring any winner.",
      },
      {
        questionAr: "معيار فوز سليم في سباق محسنات هو:",
        questionEn: "A sound winning criterion in an optimizer race is:",
        optionsAr: [
          "أشهر اسم طريقة في السوق",
          "خسارة تحقق عند ميزانية معلنة مع كلفة",
          "أسرع بداية في أول خطوة فقط",
          "أكبر عدد معاملات في النموذج في كل مسألة وكل بيانات متاحة",
        ],
        optionsEn: [
          "Most famous method name on market",
          "Validation loss at declared budget with cost",
          "Fastest start in first step only",
          "Largest parameter count in model in every problem and all available data",
        ],
        answer: 1,
        explanationAr:
          "تعميم مقاس بتحقق منفصل وكلفة معلنة حكم محترم، لا سمعة ولا بداية خاطفة.",
        explanationEn:
          "Generalization measured by separate validation with declared cost is respectable judgment, not reputation or flashy start.",
      },
      {
        questionAr: "بيانات تحقق منفصلة تكشف أساسًا:",
        questionEn: "Separate validation data mainly exposes:",
        optionsAr: [
          "لون منحنى الخسارة المرسوم بصورة مطلقة لا تقبل أي تقييد",
          "عدد طبقات النموذج الدقيق",
          "فرط تخصيص يخفيه أداء التدريب",
          "سرعة اتصال الشبكة المحلية",
        ],
        optionsEn: [
          "Color of the plotted loss curve in an absolute way allowing no qualification",
          "Exact model layer count",
          "Overfitting hidden by training performance",
          "Local network connection speed",
        ],
        answer: 2,
        explanationAr:
          "حفظ تدريب بلا تعميم يظهر فورًا على بيانات لم ترها الطريقة أثناء التدريب.",
        explanationEn:
          "Memorizing training without generalization shows immediately on data unseen during training.",
      },
      {
        questionAr: "حدود تعميم معلنة في تقرير سباق تعني:",
        questionEn: "Declared generalization limits in a race report mean:",
        optionsAr: [
          "اعترافًا بفشل التجربة كلها",
          "منع أي قارئ من استخدام النتائج في جميع الحالات الممكنة دائمًا",
          "حذف أرقام النتائج من التقرير",
          "تقييد الحكم بحجم وضجيج ودقة التجربة الفعلية",
        ],
        optionsEn: [
          "Admitting total experiment failure",
          "Preventing any reader using results in all possible cases always",
          "Deleting result numbers from report",
          "Binding verdict to actual experiment size, noise, accuracy",
        ],
        answer: 3,
        explanationAr:
          "صدق علمي يمنع تعميم انحدار صغير إلى شبكات عملاقة بلا أدلة.",
        explanationEn:
          "Scientific honesty preventing generalizing small regression to giant networks without evidence.",
      },
    ],
  },
];
