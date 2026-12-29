import type { CourseLesson } from "@/data/course-types";

/** الأساسيات الرياضية — الوحدة 2 (المعادلات والدوال والرسوم)، الجزء 1. */
export const mathFoundationsUnit2LessonsPart1: CourseLesson[] = [
  {
    slug: "inequalities-intervals-absolute-value",
    titleAr:
      "المتباينات والفترات والقيمة المطلقة (Inequalities, Intervals and Absolute Value): حلول كثيرة لا حل واحد",
    titleEn:
      "Inequalities, intervals, and absolute value: many solutions, not one",
    summaryAr:
      "تحل متباينة خطية (Linear Inequality) وتمثل حلها على خط الأعداد وبترميز الفترة (Interval Notation)، وتتعامل مع المتباينات المركبة ومعادلات القيمة المطلقة، وهي لغة القيود في التحسين والبرمجة.",
    summaryEn:
      "Solve a linear inequality, represent its solution on the number line and in interval notation, and handle compound inequalities and absolute-value equations — the language of constraints in optimization and programming.",
    duration: "80 دقيقة",
    source: "https://www.khanacademy.org/math/algebra",
    prerequisitesAr: [
      "الوحدة الأولى: المعادلات الخطية والقيمة المطلقة.",
      "مقارنة الأعداد على خط الأعداد.",
    ],
    prerequisitesEn: [
      "Unit one: linear equations and absolute value.",
      "Comparing numbers on the number line.",
    ],
    objectivesAr: [
      "حل متباينة خطية بعمليات عكسية مع قلب الإشارة عند الضرب أو القسمة على سالب.",
      "تمثيل الحل على خط الأعداد وبترميز الفترة (Interval Notation).",
      "حل متباينة مركبة (Compound Inequality) بصيغة «و» و«أو».",
      "حل معادلة ومتباينة قيمة مطلقة بتفسير المسافة.",
      "ترجمة قيد واقعي (ميزانية، سعة، حد أدنى) إلى متباينة وحلها.",
    ],
    objectivesEn: [
      "Solve a linear inequality with inverse operations, flipping the sign when multiplying or dividing by a negative.",
      "Represent the solution on the number line and in interval notation.",
      "Solve compound inequalities with 'and' and 'or'.",
      "Solve absolute-value equations and inequalities via distance.",
      "Translate a real constraint (budget, capacity, minimum) into an inequality and solve it.",
    ],
    explanationAr: [
      "المتباينة (Inequality) مقارنة غير متساوية: 2x + 3 < 11 تعني أن الطرف الأيسر أصغر، وحلها ليس عددًا واحدًا بل كل x أصغر من 4. الرموز: < أصغر، > أكبر، ≤ أصغر أو يساوي، ≥ أكبر أو يساوي. الحل مجموعة (Set) من القيم نمثلها على الخط بتظليل جهة كاملة.",
      "الحل كالمعادلة بعمليات على الطرفين، بقاعدة واحدة إضافية: الضرب أو القسمة على عدد سالب يقلب اتجاه المتباينة. السبب على الخط: −2 < 3 لكن ضرب الطرفين في −1 يعكس المواضع فيصبح 2 > −3. مثال: −3x > 12 نقسم على −3 ونقلب: x < −4.",
      "ترميز الفترة (Interval Notation) يكتب الحل بين قوسين: x < 4 هي (−∞, 4)، وx ≥ 2 هي [2, ∞)، و−1 ≤ x < 5 هي [−1, 5). القوس المربع يعني الطرف مشمول، والدائري يعني غير مشمول، واللانهاية ∞ دائمًا بقوس دائري لأنها ليست عددًا نصل إليه.",
      "القيمة المطلقة مسافة: |x − 3| = 5 تعني بعد x عن 3 خمس وحدات، فالحلان 8 و−2. و|x − 3| < 5 تعني داخل خمس وحدات من 3 أي الفترة (−2, 8)، و|x − 3| > 5 خارجها. تفسير المسافة يحل ما تحفظه القواعد بصعوبة.",
    ],
    explanationEn: [
      "An inequality is an unequal comparison: 2x + 3 < 11 means the left side is smaller, and its solution is not one number but every x less than 4. Symbols: < less, > greater, ≤ less or equal, ≥ greater or equal. The solution is a set of values, shown by shading a whole side of the line.",
      "Solving mirrors equations, with one extra rule: multiplying or dividing by a negative flips the inequality direction. On the line: −2 < 3, but multiplying both sides by −1 mirrors positions, giving 2 > −3. Example: −3x > 12; divide by −3 and flip: x < −4.",
      "Interval notation writes the solution between brackets: x < 4 is (−∞, 4); x ≥ 2 is [2, ∞); −1 ≤ x < 5 is [−1, 5). A square bracket includes the endpoint, a round one excludes it, and infinity ∞ always takes a round bracket because it is not a number we reach.",
      "Absolute value is distance: |x − 3| = 5 means x is five units from 3, so solutions 8 and −2. |x − 3| < 5 means within five units of 3, the interval (−2, 8); |x − 3| > 5 is outside it. The distance reading solves what memorized rules struggle with.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نختبر قيمًا في متباينة ونرى أن الحلول كثيرة.",
            "(1) السطر الأول يعرّف قائمة قيم مرشحة بين قوسين مربعين. (2) السطر الثاني يمر على كل قيمة ويطبعها مع نتيجة اختبار 2*x + 3 < 11 وهي True أو False. لاحظ أن 3 تنجح و4 تفشل لأن 11 ليست أصغر من 11. جرّب إضافة 3.9 وستنجح، فالحل كل ما دون 4.",
          ],
          en: [
            "Test values in an inequality and see many solutions.",
            "(1) Line one defines a list of candidate values in square brackets. (2) Line two loops over each value printing it with the test 2*x + 3 < 11 as True or False. Notice 3 passes and 4 fails because 11 is not less than 11. Add 3.9 and it passes: the solution is everything below 4.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "candidates = [0, 3, 4, 5]\nfor x in candidates:\n    print(x, 2 * x + 3 < 11)",
          explanation: {
            ar: "اختبار قيم مرشحة في متباينة.",
            en: "Testing candidate values in an inequality.",
          },
          expectedOutput: "0 True\n3 True\n4 False\n5 False",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر قيمة داخل الحل وخارجه",
            en: "Tip: test a value inside and outside",
          },
          body: {
            ar: "بعد حل متباينة عوّض بقيمة من الحل وأخرى خارجه؛ الأولى تحقق والثانية لا.",
            en: "After solving, substitute one value from the solution and one outside; the first must satisfy, the second must not.",
          },
        },
      },
      {
        title: {
          ar: "قلب الإشارة والفترات",
          en: "Flipping the sign and intervals",
        },
        paragraphs: {
          ar: [
            "مثال محلول: −2x + 6 ≥ 10. اطرح 6: −2x ≥ 4. اقسم على −2 واقلب: x ≤ −2، وبترميز الفترة (−∞, −2]. تحقق: x = −3 يعطي 12 ≥ 10 صحيح، وx = 0 يعطي 6 ≥ 10 خطأ. ومثال مركب: −1 < 2x + 1 ≤ 7 نطرح 1 من الأجزاء الثلاثة: −2 < 2x ≤ 6 ثم نقسم: −1 < x ≤ 3 أي الفترة (−1, 3].",
            "«و» تعني تقاطع الحلين (داخل الفترة)، و«أو» تعني اتحادهما (خارجها غالبًا). القيمة المطلقة الأصغر من عدد «و» ضمنية، والأكبر «أو» ضمنية.",
          ],
          en: [
            "Worked example: −2x + 6 ≥ 10. Subtract 6: −2x ≥ 4. Divide by −2 and flip: x ≤ −2, in interval notation (−∞, −2]. Check: x = −3 gives 12 ≥ 10 true; x = 0 gives 6 ≥ 10 false. Compound example: −1 < 2x + 1 ≤ 7; subtract 1 from all three parts: −2 < 2x ≤ 6; divide: −1 < x ≤ 3, the interval (−1, 3].",
            "'And' means intersection of solutions (inside an interval); 'or' means union (often outside). Absolute value less than a number is an implicit 'and'; greater than is an implicit 'or'.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for x in [-3, -2, 0]:\n    print(x, -2 * x + 6 >= 10)\nprint([x for x in range(-2, 5) if -1 < x <= 3])",
          explanation: {
            ar: "التحقق من حل متباينة وفترة مركبة.",
            en: "Verifying an inequality solution and a compound interval.",
          },
          expectedOutput: "-3 True\n-2 True\n0 False\n[0, 1, 2, 3]",
        },
        table: {
          title: {
            ar: "قرار: أي ترميز للحل؟",
            en: "Decision: which notation for the solution?",
          },
          headers: {
            ar: ["الحل بالكلمات", "المتباينة", "الفترة"],
            en: ["Solution in words", "Inequality", "Interval"],
          },
          rows: [
            {
              cellsAr: ["أصغر من 4", "x < 4", "(−∞, 4)"],
              cellsEn: ["Less than 4", "x < 4", "(−∞, 4)"],
            },
            {
              cellsAr: ["2 فأكثر", "x ≥ 2", "[2, ∞)"],
              cellsEn: ["2 or more", "x ≥ 2", "[2, ∞)"],
            },
            {
              cellsAr: ["بين −1 و5 شاملًا −1", "−1 ≤ x < 5", "[−1, 5)"],
              cellsEn: [
                "Between −1 and 5 including −1",
                "−1 ≤ x < 5",
                "[−1, 5)",
              ],
            },
            {
              cellsAr: ["خارج −2 و8", "x < −2 أو x > 8", "(−∞, −2) ∪ (8, ∞)"],
              cellsEn: [
                "Outside −2 and 8",
                "x < −2 or x > 8",
                "(−∞, −2) ∪ (8, ∞)",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: القلب عند الضرب في سالب فقط",
            en: "Warning: flip only when multiplying by a negative",
          },
          body: {
            ar: "الجمع والطرح لا يقلبان الاتجاه أبدًا؛ القلب للضرب والقسمة على سالب حصرًا.",
            en: "Addition and subtraction never flip direction; flipping is only for multiplying or dividing by a negative.",
          },
        },
      },
      {
        title: {
          ar: "القيود في ميزانية وسعة",
          en: "Constraints in budgets and capacity",
        },
        paragraphs: {
          ar: [
            "ميزانية 100 واشتراك ثابت 20 وكل وحدة 8: القيد 8x + 20 ≤ 100 فيعطي x ≤ 10 وحدات. وسعة خادم: استخدام بين 30% و85% منطقة آمنة هي متباينة مركبة. القيود هي لغة التحسين (Optimization) الذي سيقابلنا في رياضيات التعلم الآلي.",
            "في البرمجة شرط if هو متباينة: if usage > 85: تنبيه. فهم الحل مجموعة قيم يجعل شروط الكود قراءة رياضية واعية.",
          ],
          en: [
            "Budget 100, fixed subscription 20, each unit 8: the constraint 8x + 20 ≤ 100 gives x ≤ 10 units. Server capacity: usage between 30% and 85% as a safe zone is a compound inequality. Constraints are the language of optimization, which we meet in machine-learning mathematics.",
            "In programming an if condition is an inequality: if usage > 85: alert. Seeing solutions as value sets makes code conditions a conscious mathematical reading.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "budget, fixed, per_unit = 100, 20, 8\nmax_units = (budget - fixed) // per_unit\nprint(max_units)\nprint(8 * max_units + fixed <= budget)",
          explanation: {
            ar: "قيد ميزانية وأقصى وحدات.",
            en: "A budget constraint and maximum units.",
          },
          expectedOutput: "10\nTrue",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الحل العملي قد يكون صحيحًا فقط",
            en: "Note: the practical solution may be integers only",
          },
          body: {
            ar: "وحدات الشراء أعداد صحيحة؛ x ≤ 10.4 عمليًا تعني 10 وحدات كاملة.",
            en: "Purchased units are whole; x ≤ 10.4 practically means 10 whole units.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان قلب الإشارة",
          en: "Mistake: forgetting to flip the sign",
        },
        body: {
          ar: "القسمة على سالب تقلب الاتجاه؛ تحقق بقيمة اختبار دائمًا.",
          en: "Dividing by a negative flips direction; always verify with a test value.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قوس مربع مع اللانهاية",
          en: "Mistake: a square bracket with infinity",
        },
        body: {
          ar: "اللانهاية ليست عددًا يُشمل؛ دائمًا قوس دائري مع ∞.",
          en: "Infinity is not a number to include; always a round bracket with ∞.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حل واحد للمتباينة",
          en: "Mistake: one solution for an inequality",
        },
        body: {
          ar: "الحل مجموعة قيم وفترة، لا عدد منفرد إلا في حالات خاصة.",
          en: "The solution is a set of values and an interval, not a lone number except in special cases.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حل ومثّل",
          en: "Exercise: solve and represent",
        },
        prompt: {
          ar: "حل 5 − 2x > 11 واكتب الحل بترميز الفترة وتحقق بقيمتين.",
          en: "Solve 5 − 2x > 11, write the interval, and verify with two values.",
        },
        requirements: {
          ar: [
            "عزل حد x ثم قسمة على سالب مع قلب.",
            "قيمة داخل الحل وأخرى خارجه.",
          ],
          en: [
            "Isolate the x term, then divide by a negative with a flip.",
            "One value inside, one outside.",
          ],
        },
        hint: {
          ar: "−2x > 6.",
          en: "−2x > 6.",
        },
        solution: {
          language: "python",
          code: "for x in [-4, 0]:\n    print(x, 5 - 2 * x > 11)",
          explanation: {
            ar: "الحل x < −3 أي (−∞, −3)؛ −4 تحقق و0 لا.",
            en: "Solution x < −3, i.e. (−∞, −3); −4 satisfies, 0 does not.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قيمة مطلقة مسافة",
          en: "Exercise: absolute value as distance",
        },
        prompt: {
          ar: "حل |x − 2| ≤ 3 وفسرها مسافة واكتب الفترة.",
          en: "Solve |x − 2| ≤ 3, interpret as distance, and write the interval.",
        },
        requirements: {
          ar: ["بعد عن 2 لا يتجاوز 3.", "طرفان مشمولان."],
          en: ["Distance from 2 at most 3.", "Both endpoints included."],
        },
        hint: {
          ar: "من 2−3 إلى 2+3.",
          en: "From 2−3 to 2+3.",
        },
        solution: {
          language: "python",
          code: "print([x for x in range(-3, 8) if abs(x - 2) <= 3])",
          explanation: {
            ar: "الفترة [−1, 5].",
            en: "The interval [−1, 5].",
          },
        },
      },
    ],
    takeawaysAr: [
      "حل المتباينة مجموعة قيم تُمثل بفترة وتظليل.",
      "الضرب أو القسمة على سالب يقلب اتجاه المتباينة.",
      "المربع يشمل الطرف والدائري يستبعده، واللانهاية دائرية دائمًا.",
      "|x − a| مسافة x عن a؛ الأصغر داخل فترة والأكبر خارجها.",
      "تحقق بقيمة داخل الحل وأخرى خارجه.",
    ],
    takeawaysEn: [
      "An inequality's solution is a value set shown as an interval and shading.",
      "Multiplying or dividing by a negative flips the inequality.",
      "Square includes the endpoint, round excludes it, infinity is always round.",
      "|x − a| is x's distance from a; less-than is inside an interval, greater-than outside.",
      "Verify with a value inside and one outside the solution.",
    ],
    glossary: [
      {
        term: "Inequality",
        termAr: "متباينة",
        definition: {
          ar: "مقارنة غير متساوية برموز < > ≤ ≥.",
          en: "An unequal comparison with < > ≤ ≥.",
        },
      },
      {
        term: "Interval notation",
        termAr: "ترميز الفترة",
        definition: {
          ar: "كتابة مجموعة حل بين قوسين مربع ودائري.",
          en: "Writing a solution set between square and round brackets.",
        },
      },
      {
        term: "Compound inequality",
        termAr: "متباينة مركبة",
        definition: {
          ar: "متباينتان تربطهما «و» أو «أو».",
          en: "Two inequalities joined by 'and' or 'or'.",
        },
      },
      {
        term: "Constraint",
        termAr: "قيد",
        definition: {
          ar: "شرط يحدد القيم المسموحة في نموذج.",
          en: "A condition limiting allowed values in a model.",
        },
      },
      {
        term: "Infinity",
        termAr: "لانهاية",
        definition: {
          ar: "رمز ∞ لامتداد بلا حد، وليس عددًا.",
          en: "The symbol ∞ for unbounded extent, not a number.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print([x for x in range(-5, 6) if 2 * x + 3 < 11])\nprint([x for x in range(-5, 10) if abs(x - 3) == 5])",
    quiz: [
      {
        questionAr: "حل −4x ≥ 20",
        questionEn: "Solve −4x ≥ 20",
        optionsAr: ["x ≥ −5", "x ≤ 5", "x ≥ 5", "x ≤ −5"],
        optionsEn: ["x ≥ −5", "x ≤ 5", "x ≥ 5", "x ≤ −5"],
        answer: 3,
        explanationAr: "القسمة على −4 تقلب الاتجاه.",
        explanationEn: "Dividing by −4 flips the direction.",
      },
      {
        questionAr: "الحل −2 < x ≤ 6 بترميز الفترة؟",
        questionEn: "The solution −2 < x ≤ 6 in interval notation?",
        optionsAr: ["(−2, 6]", "[−2, 6)", "(−2, 6)", "[−2, 6]"],
        optionsEn: ["(−2, 6]", "[−2, 6)", "(−2, 6)", "[−2, 6]"],
        answer: 0,
        explanationAr: "−2 غير مشمولة دائري، و6 مشمولة مربع.",
        explanationEn: "−2 excluded (round), 6 included (square).",
      },
      {
        questionAr: "حل |x + 1| = 4",
        questionEn: "Solve |x + 1| = 4",
        optionsAr: ["x = 3 فقط", "x = 3 أو x = −5", "x = 5 أو x = −3", "لا حل"],
        optionsEn: [
          "x = 3 only",
          "x = 3 or x = −5",
          "x = 5 or x = −3",
          "No solution",
        ],
        answer: 1,
        explanationAr: "بعد x عن −1 يساوي 4: −1±4.",
        explanationEn: "x is 4 units from −1: −1±4.",
      },
      {
        questionAr: "ميزانية 90 وثابت 10 وكل وحدة 16. أقصى وحدات كاملة؟",
        questionEn: "Budget 90, fixed 10, each unit 16. Maximum whole units?",
        optionsAr: ["6", "4", "5", "5.625 وحدة"],
        optionsEn: ["6", "4", "5", "5.625 units"],
        answer: 2,
        explanationAr: "(90−10)/16 = 5 وحدات كاملة بالضبط.",
        explanationEn: "(90−10)/16 = exactly 5 whole units.",
      },
    ],
  },
  {
    slug: "coordinate-plane-slope-lines",
    titleAr:
      "المستوى الإحداثي والميل والخطوط (Coordinate Plane, Slope and Lines): من نقطة إلى معادلة خط",
    titleEn:
      "Coordinate plane, slope, and lines: from a point to a line's equation",
    summaryAr:
      "تقرأ النقاط في المستوى الإحداثي (Coordinate Plane)، وتحسب الميل (Slope) معدلَ تغير، وتكتب معادلة خط بصيغة الميل والمقطع (Slope-Intercept Form)، وهي جسر الجبر إلى الرسوم والانحدار الخطي.",
    summaryEn:
      "Read points in the coordinate plane, compute slope as a rate of change, and write a line's equation in slope-intercept form — the bridge from algebra to graphs and linear regression.",
    duration: "85 دقيقة",
    source: "https://www.khanacademy.org/math/algebra",
    prerequisitesAr: [
      "الوحدة الأولى: المعادلات والتعبيرات والمعدلات.",
      "خط الأعداد والإشارات.",
    ],
    prerequisitesEn: [
      "Unit one: equations, expressions, and rates.",
      "The number line and signs.",
    ],
    objectivesAr: [
      "تحديد نقطة (x, y) في المستوى الإحداثي وأرباعه (Quadrants).",
      "حساب الميل (Slope) بين نقطتين وتفسير إشارته ومقداره.",
      "كتابة معادلة خط بصيغة y = mx + b من ميل ومقطع أو نقطتين.",
      "رسم خط من معادلته وقراءة ميله ومقطعه من الرسم.",
      "تمييز الخطوط الأفقية والعمودية والمتوازية والمتعامدة بالميل.",
    ],
    objectivesEn: [
      "Locate a point (x, y) in the coordinate plane and its quadrants.",
      "Compute slope between two points and interpret its sign and size.",
      "Write a line's equation as y = mx + b from slope and intercept or two points.",
      "Graph a line from its equation and read slope and intercept from a graph.",
      "Distinguish horizontal, vertical, parallel, and perpendicular lines by slope.",
    ],
    explanationAr: [
      "المستوى الإحداثي (Coordinate Plane) خطا أعداد متعامدان: الأفقي محور x والعمودي محور y، يتقاطعان عند الأصل (Origin) (0,0). النقطة (x, y) إحداثيان مرتبان: الأول أفقي والثاني عمودي، فالنقطة (3, −2) يمينًا 3 ونزولًا 2. الأرباع (Quadrants) أربعة مناطق تحددها إشارتا الإحداثيين.",
      "الميل (Slope) معدل تغير y مقابل x: m = (y₂ − y₁)/(x₂ − x₁) أي الارتفاع على الامتداد. ميل موجب يصعد يمينًا، وسالب ينزل، وصفر خط أفقي، وعمودي ميله غير معرّف لأن المقام صفر. الميل 2 يعني كل خطوة يمينًا تصعد وحدتين.",
      "صيغة الميل والمقطع (Slope-Intercept Form) هي y = mx + b حيث m الميل وb المقطع الصادي (y-intercept) قيمة y عند x = 0 أي نقطة قطع محور y. من نقطتين: احسب الميل أولًا ثم عوّض بنقطة لإيجاد b. المعادلة والرسم والجدول ثلاث صور لعلاقة واحدة.",
      "خطان متوازيان (Parallel) لهما الميل نفسه ولا يتقاطعان، ومتعامدان (Perpendicular) حاصل ضرب ميليهما −1 مثل 2 و−1/2. في البيانات الميل معدل: نمو مبيعات لكل شهر، وb قيمة البداية؛ وهذا هو الانحدار الخطي (Linear Regression) قبل اسمه.",
    ],
    explanationEn: [
      "The coordinate plane is two perpendicular number lines: horizontal x-axis and vertical y-axis, meeting at the origin (0,0). A point (x, y) is an ordered pair: first horizontal, second vertical, so (3, −2) is right 3, down 2. The quadrants are four regions fixed by the coordinates' signs.",
      "Slope is the rate of change of y against x: m = (y₂ − y₁)/(x₂ − x₁), rise over run. Positive slope climbs rightward, negative descends, zero is horizontal, and vertical slope is undefined because the denominator is zero. Slope 2 means each step right climbs two units.",
      "Slope-intercept form is y = mx + b, where m is slope and b the y-intercept, the y value at x = 0 where the line crosses the y-axis. From two points: compute slope first, then substitute a point to find b. Equation, graph, and table are three views of one relation.",
      "Parallel lines share the same slope and never meet; perpendicular lines have slopes whose product is −1, such as 2 and −1/2. In data, slope is a rate: sales growth per month, with b the starting value — this is linear regression before its name.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نحسب ميل خط يمر بنقطتين ونرى معادلته تعمل.",
            "(1) السطر الأول يخزن نقطتين كل منهما زوج مرتب بين قوسين. (2) السطر الثاني يحسب الميل: فرق y مقسومًا على فرق x فيعطي 2.0. (3) السطر الثالث يحسب المقطع b بتعويض النقطة الأولى فيعطي 1.0. (4) السطر الرابع يطبع الميل والمقطع، والخامس يتحقق عند x=4 فيعطي 9. غيّر النقطة الثانية ولاحظ الميل.",
          ],
          en: [
            "Compute the slope of a line through two points and see its equation work.",
            "(1) Line one stores two points, each an ordered pair in parentheses. (2) Line two computes slope: y difference over x difference, giving 2.0. (3) Line three finds intercept b by substituting the first point, giving 1.0. (4) Line four prints slope and intercept; line five checks x=4 giving 9. Change the second point and watch the slope.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "p1, p2 = (1, 3), (4, 9)\nm = (p2[1] - p1[1]) / (p2[0] - p1[0])\nb = p1[1] - m * p1[0]\nprint(m, b)\nprint(m * 4 + b)  # تحقق عند النقطة الثانية",
          explanation: {
            ar: "ميل ومقطع من نقطتين وتحقق.",
            en: "Slope and intercept from two points, with a check.",
          },
          expectedOutput: "2.0 1.0\n9.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الميل معدل بوحدة",
            en: "Tip: slope is a rate with a unit",
          },
          body: {
            ar: "اذكر وحدة الميل دائمًا: جنيه لكل شهر، متر لكل ثانية؛ الرقم وحده ناقص المعنى.",
            en: "Always state slope's unit: pounds per month, meters per second; the bare number lacks meaning.",
          },
        },
      },
      {
        title: {
          ar: "من المعادلة إلى الرسم والعكس",
          en: "From equation to graph and back",
        },
        paragraphs: {
          ar: [
            "مثال محلول: ارسم y = −x + 4. المقطع 4 نقطة (0,4)، والميل −1 يعني نزول وحدة لكل خطوة يمينًا فنصل (4,0). نقطتان تكفيان لرسم خط. وعكسيًا خط يمر بـ(0,−2) و(3,4): الميل (4−(−2))/3 = 2 والمقطع −2 فالمعادلة y = 2x − 2.",
            "جدول قيم صغير يرسم أي خط: اختر x = 0 وx = 1 واحسب y. ثلاث نقاط تحقق الاستقامة وتكشف خطأ حسابيًا إن لم تصطف.",
          ],
          en: [
            "Worked example: graph y = −x + 4. Intercept 4 gives point (0,4); slope −1 descends one per step right, reaching (4,0). Two points suffice to draw a line. Conversely, a line through (0,−2) and (3,4): slope (4−(−2))/3 = 2, intercept −2, equation y = 2x − 2.",
            "A small value table graphs any line: choose x = 0 and x = 1, compute y. A third point checks straightness and exposes arithmetic errors if it does not align.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for x in range(5):\n    print(x, -x + 4)\nprint((4 - -2) / 3)  # ميل الخط الثاني",
          explanation: {
            ar: "جدول قيم خط وميل خط آخر.",
            en: "A line's value table and another line's slope.",
          },
          expectedOutput: "0 4\n1 3\n2 2\n3 1\n4 0\n2.0",
        },
        table: {
          title: {
            ar: "قرار: ماذا يقول الميل؟",
            en: "Decision: what does the slope say?",
          },
          headers: {
            ar: ["الميل", "شكل الخط", "معنى في بيانات"],
            en: ["Slope", "Line shape", "Data meaning"],
          },
          rows: [
            {
              cellsAr: ["موجب كبير", "صاعد حاد", "نمو سريع"],
              cellsEn: ["Large positive", "Steep climb", "Fast growth"],
            },
            {
              cellsAr: ["موجب صغير", "صاعد لطيف", "نمو بطيء"],
              cellsEn: ["Small positive", "Gentle climb", "Slow growth"],
            },
            {
              cellsAr: ["صفر", "أفقي", "ثبات"],
              cellsEn: ["Zero", "Horizontal", "No change"],
            },
            {
              cellsAr: ["سالب", "نازل", "تناقص"],
              cellsEn: ["Negative", "Descending", "Decline"],
            },
            {
              cellsAr: ["غير معرّف", "عمودي x = a", "ليس دالة"],
              cellsEn: ["Undefined", "Vertical x = a", "Not a function"],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ترتيب الإحداثيين مهم",
            en: "Warning: coordinate order matters",
          },
          body: {
            ar: "(3, −2) ليست (−2, 3)؛ الأول أفقي دائمًا. قلب الترتيب ينقل النقطة لمكان آخر.",
            en: "(3, −2) is not (−2, 3); the first is always horizontal. Swapping moves the point elsewhere.",
          },
        },
      },
      {
        title: {
          ar: "الخط في نمو مبيعات",
          en: "The line in sales growth",
        },
        paragraphs: {
          ar: [
            "مبيعات تبدأ 50 ألفًا وتنمو 8 آلاف شهريًا: y = 8x + 50 حيث x أشهر وy آلاف. بعد 6 أشهر: 98 ألفًا. الميل 8 معدل النمو والمقطع 50 نقطة البداية. سؤال «متى نصل 150؟» معادلة 8x + 50 = 150 حلها x = 12.5 شهرًا.",
            "النموذج الخطي تقريب محلي؛ النمو الحقيقي قد يتباطأ. اسأل دائمًا: إلى أي مدى يصلح الخط؟",
          ],
          en: [
            "Sales start at 50 thousand and grow 8 thousand monthly: y = 8x + 50, x in months, y in thousands. After 6 months: 98 thousand. Slope 8 is growth rate, intercept 50 the start. 'When do we reach 150?' is the equation 8x + 50 = 150, solved by x = 12.5 months.",
            "A linear model is a local approximation; real growth may slow. Always ask: how far does the line remain valid?",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def sales(month):\n    return 8 * month + 50\nprint(sales(6))\nprint((150 - 50) / 8)  # شهر الوصول إلى 150",
          explanation: {
            ar: "نموذج مبيعات خطي وسؤال عكسي.",
            en: "A linear sales model and an inverse question.",
          },
          expectedOutput: "98\n12.5",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بوابة الدوال قادمة",
            en: "Note: the functions gate is coming",
          },
          body: {
            ar: "الخط العمودي x = a ليس دالة لأن x الواحدة تقابلها قيم y كثيرة؛ سنبني التعريف في درس الدوال.",
            en: "A vertical line x = a is not a function because one x has many y values; we build the definition in the functions lesson.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قلب فرقَي الميل",
          en: "Mistake: inverting the slope differences",
        },
        body: {
          ar: "الميل فرق y على فرق x لا العكس؛ الارتفاع على الامتداد.",
          en: "Slope is y difference over x difference, not the reverse; rise over run.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: المقطع هو نقطة قطع محور x",
          en: "Mistake: intercept means x-axis crossing",
        },
        body: {
          ar: "b في y = mx + b قطع محور y عند x = 0.",
          en: "b in y = mx + b is the y-axis crossing at x = 0.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ميل عمودي يساوي صفرًا",
          en: "Mistake: vertical slope equals zero",
        },
        body: {
          ar: "الأفقي ميله صفر والعمودي ميله غير معرّف؛ لا تخلط بينهما.",
          en: "Horizontal slope is zero; vertical slope is undefined. Do not confuse them.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: معادلة من نقطتين",
          en: "Exercise: equation from two points",
        },
        prompt: {
          ar: "أوجد معادلة الخط المار بـ(2, 5) و(6, 13) وتحقق بالنقطتين.",
          en: "Find the line through (2, 5) and (6, 13) and verify with both points.",
        },
        requirements: {
          ar: ["الميل أولًا ثم المقطع.", "تعويض النقطتين."],
          en: ["Slope first, then intercept.", "Substitute both points."],
        },
        hint: {
          ar: "الميل 8/4 = 2.",
          en: "Slope 8/4 = 2.",
        },
        solution: {
          language: "python",
          code: "m = (13 - 5) / (6 - 2)\nb = 5 - m * 2\nprint(m, b)\nprint(m * 6 + b)",
          explanation: {
            ar: "المعادلة y = 2x + 1 وتتحقق عند 6 بقيمة 13.",
            en: "Equation y = 2x + 1, verified at x=6 giving 13.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: متوازٍ ومتعامد",
          en: "Exercise: parallel and perpendicular",
        },
        prompt: {
          ar: "خط معادلته y = 3x − 4. ما ميل موازٍ له؟ وميل عمودي عليه؟",
          en: "A line is y = 3x − 4. What are the slopes of a parallel and a perpendicular line?",
        },
        requirements: {
          ar: ["الموازي الميل نفسه.", "العمودي مقلوب سالب."],
          en: ["Parallel: same slope.", "Perpendicular: negative reciprocal."],
        },
        hint: {
          ar: "حاصل ضرب الميلين المتعامدين −1.",
          en: "Perpendicular slopes multiply to −1.",
        },
        solution: {
          language: "python",
          code: "m = 3\nprint(m, -1 / m, m * (-1 / m))",
          explanation: {
            ar: "الموازي 3 والعمودي −1/3 وحاصل ضربهما −1.",
            en: "Parallel 3, perpendicular −1/3, product −1.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النقطة (x, y) أفقي ثم عمودي بهذا الترتيب.",
      "الميل معدل تغير: فرق y على فرق x.",
      "y = mx + b: الميل m والمقطع الصادي b.",
      "المتوازيان ميلهما واحد والمتعامدان حاصل ضرب ميليهما −1.",
      "الأفقي ميله صفر والعمودي ميله غير معرّف.",
    ],
    takeawaysEn: [
      "A point (x, y) is horizontal then vertical, in that order.",
      "Slope is a rate of change: y difference over x difference.",
      "y = mx + b: slope m and y-intercept b.",
      "Parallel lines share slope; perpendicular slopes multiply to −1.",
      "Horizontal slope is zero; vertical slope is undefined.",
    ],
    glossary: [
      {
        term: "Coordinate plane",
        termAr: "مستوى إحداثي",
        definition: {
          ar: "محوران متعامدان لتحديد النقاط بأزواج مرتبة.",
          en: "Two perpendicular axes locating points by ordered pairs.",
        },
      },
      {
        term: "Slope",
        termAr: "ميل",
        definition: {
          ar: "معدل تغير y مقابل x، فرق y على فرق x.",
          en: "Rate of change of y against x, y difference over x difference.",
        },
      },
      {
        term: "y-intercept",
        termAr: "مقطع صادي",
        definition: {
          ar: "قيمة y عند x = 0 حيث يقطع الخط محور y.",
          en: "The y value at x = 0 where the line crosses the y-axis.",
        },
      },
      {
        term: "Origin",
        termAr: "أصل",
        definition: {
          ar: "نقطة تقاطع المحورين (0, 0).",
          en: "The axes' intersection point (0, 0).",
        },
      },
      {
        term: "Parallel lines",
        termAr: "خطوط متوازية",
        definition: {
          ar: "خطوط بنفس الميل لا تتقاطع.",
          en: "Lines with the same slope that never meet.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def line(x):\n    return 2 * x + 1\nprint([(x, line(x)) for x in range(4)])",
    quiz: [
      {
        questionAr: "ميل الخط المار بـ(1, 2) و(3, 8)؟",
        questionEn: "Slope through (1, 2) and (3, 8)?",
        optionsAr: ["3", "1/3", "6", "2"],
        optionsEn: ["3", "1/3", "6", "2"],
        answer: 0,
        explanationAr: "(8−2)/(3−1) = 6/2 = 3.",
        explanationEn: "(8−2)/(3−1) = 6/2 = 3.",
      },
      {
        questionAr: "في y = −4x + 7 ما المقطع الصادي؟",
        questionEn: "In y = −4x + 7, the y-intercept is?",
        optionsAr: ["−4", "7", "4", "−7"],
        optionsEn: ["−4", "7", "4", "−7"],
        answer: 1,
        explanationAr: "قيمة y عند x = 0 هي 7.",
        explanationEn: "The y value at x = 0 is 7.",
      },
      {
        questionAr: "خط ميله 5. ميل العمودي عليه؟",
        questionEn: "A line has slope 5. Perpendicular slope?",
        optionsAr: ["5", "1/5", "−1/5", "−5"],
        optionsEn: ["5", "1/5", "−1/5", "−5"],
        answer: 2,
        explanationAr: "المقلوب السالب: حاصل الضرب −1.",
        explanationEn: "Negative reciprocal: product −1.",
      },
      {
        questionAr: "مبيعات y = 8x + 50. قيمة البداية ومعدل النمو؟",
        questionEn: "Sales y = 8x + 50. Starting value and growth rate?",
        optionsAr: [
          "البداية 8 والنمو 50",
          "كلاهما 58",
          "البداية 0 والنمو 8",
          "البداية 50 والنمو 8 لكل شهر",
        ],
        optionsEn: [
          "Start 8, growth 50",
          "Both 58",
          "Start 0, growth 8",
          "Start 50, growth 8 per month",
        ],
        answer: 3,
        explanationAr: "المقطع بداية والميل معدل.",
        explanationEn: "Intercept is the start; slope is the rate.",
      },
    ],
  },
  {
    slug: "systems-of-linear-equations",
    titleAr:
      "أنظمة المعادلات الخطية (Systems of Linear Equations): معادلتان ومجهولان ونقطة تقاطع",
    titleEn:
      "Systems of linear equations: two equations, two unknowns, one intersection point",
    summaryAr:
      "تحل نظامًا من معادلتين خطيتين بالتعويض (Substitution) والحذف (Elimination) والرسم، وتصنّف الحلول: واحد أو لا حل أو لا نهائي، وهي بوابة الجبر الخطي Ax = b.",
    summaryEn:
      "Solve a system of two linear equations by substitution, elimination, and graphing, and classify solutions: one, none, or infinitely many — the gate to linear algebra's Ax = b.",
    duration: "85 دقيقة",
    source: "https://www.khanacademy.org/math/algebra",
    prerequisitesAr: [
      "الدرس السابق: الميل ومعادلة الخط، وقبله المعادلات بمتغير واحد.",
      "رسم خط من معادلته.",
    ],
    prerequisitesEn: [
      "Previous lesson: slope and line equations; before it, one-variable equations.",
      "Graphing a line from its equation.",
    ],
    objectivesAr: [
      "فهم حل النظام نقطة تحقق المعادلتين معًا وهي تقاطع الخطين.",
      "الحل بالتعويض (Substitution) عندما يكون متغير معزولًا أو سهل العزل.",
      "الحل بالحذف (Elimination) بجمع المعادلتين أو طرحهما بعد موازنة المعاملات.",
      "تصنيف النظام: حل واحد أو لا حل (متوازيان) أو حلول لا نهائية (خط واحد).",
      "بناء نظام من مسألة واقعية بمجهولين وحله وتفسيره.",
    ],
    objectivesEn: [
      "Understand a system's solution as a point satisfying both equations: the lines' intersection.",
      "Solve by substitution when a variable is isolated or easy to isolate.",
      "Solve by elimination, adding or subtracting equations after balancing coefficients.",
      "Classify a system: one solution, no solution (parallel), or infinitely many (same line).",
      "Build a system from a real two-unknown problem, solve, and interpret.",
    ],
    explanationAr: [
      "نظام المعادلات (System of Equations) معادلتان أو أكثر بمجهولين x وy، وحلّه زوج (x, y) يحقق كل المعادلات دفعة واحدة. هندسيًا كل معادلة خط، والحل نقطة تقاطع الخطين. معادلة واحدة بمجهولين حلولها لا نهائية على خط كامل؛ المعادلة الثانية تختار نقطة منه.",
      "التعويض (Substitution): اعزل متغيرًا في معادلة وعوّضه في الأخرى. من y = 2x + 1 وx + y = 7 نعوّض: x + 2x + 1 = 7 فـx = 2 ثم y = 5. التعويض أنسب عندما يكون متغير معزولًا جاهزًا أو معامله واحدًا.",
      "الحذف (Elimination): وازِن معاملات متغير ثم اجمع أو اطرح لتختفي. x + y = 7 وx − y = 1 بجمعهما: 2x = 8 فـx = 4 وy = 3. إن لم تتوازن المعاملات اضرب معادلة أو كلتيهما في أعداد مناسبة أولًا. الحذف هو بذرة حذف غاوس (Gaussian Elimination) في الجبر الخطي.",
      "ثلاث حالات: خطان متقاطعان حل واحد، ومتوازيان بميل واحد ومقطعين مختلفين لا حل، وخط واحد مكرر حلول لا نهائية. جبريًا: اختفاء المتغيرين مع بقاء مساواة كاذبة 0 = 5 يعني لا حل، ومع 0 = 0 يعني لا نهائي. في الجبر الخطي هذه حالات Ax = b نفسها بحجم أكبر.",
    ],
    explanationEn: [
      "A system of equations is two or more equations in unknowns x and y; its solution is a pair (x, y) satisfying all equations at once. Geometrically each equation is a line and the solution is their intersection point. One equation in two unknowns has infinitely many solutions along a whole line; the second equation selects one point.",
      "Substitution: isolate a variable in one equation and substitute into the other. From y = 2x + 1 and x + y = 7: x + 2x + 1 = 7, so x = 2 and y = 5. Substitution suits a variable already isolated or with coefficient one.",
      "Elimination: balance a variable's coefficients, then add or subtract to make it vanish. x + y = 7 and x − y = 1 add to 2x = 8, so x = 4, y = 3. If coefficients are unbalanced, multiply one or both equations first. Elimination is the seed of Gaussian elimination in linear algebra.",
      "Three cases: intersecting lines, one solution; parallel lines with same slope and different intercepts, no solution; the same line repeated, infinitely many. Algebraically, variables vanishing leaving a false 0 = 5 means no solution; 0 = 0 means infinitely many. In linear algebra these are exactly the cases of Ax = b at larger scale.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نحل نظامًا صغيرًا بالحذف ونتحقق في المعادلتين.",
            "(1) السطر الأول يجمع المعادلتين ذهنيًا في الكود: x من (7+1)/2 فيعطي 4.0 لأن جمع x+y=7 وx−y=1 يعطي 2x=8. (2) السطر الثاني يحسب y = 7 − x فيعطي 3.0. (3) السطر الثالث يتحقق في المعادلتين فيطبع 7.0 و1.0. غيّر الثوابت ولاحظ الحل الجديد.",
          ],
          en: [
            "Solve a small system by elimination and verify in both equations.",
            "(1) Line one adds the equations in code: x from (7+1)/2 giving 4.0, because adding x+y=7 and x−y=1 gives 2x=8. (2) Line two computes y = 7 − x giving 3.0. (3) Line three verifies both equations printing 7.0 and 1.0. Change the constants and watch the new solution.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "x = (7 + 1) / 2   # جمع المعادلتين: 2x = 8\ny = 7 - x\nprint(x, y)\nprint(x + y, x - y)  # تحقق: 7 و1",
          explanation: {
            ar: "حذف بسيط وتحقق مزدوج.",
            en: "Simple elimination with double verification.",
          },
          expectedOutput: "4.0 3.0\n7.0 1.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تحقق في المعادلتين الأصليتين",
            en: "Tip: verify in both original equations",
          },
          body: {
            ar: "حل يحقق واحدة دون الأخرى ليس حل نظام؛ التعويض المزدوج عشر ثوانٍ.",
            en: "A solution satisfying one equation but not the other is no system solution; double substitution takes ten seconds.",
          },
        },
      },
      {
        title: {
          ar: "تعويض وحذف: اختيار الطريقة",
          en: "Substitution and elimination: choosing the method",
        },
        paragraphs: {
          ar: [
            "مثال تعويض محلول: y = 3x − 2 و2x + y = 8. عوّض: 2x + 3x − 2 = 8 فـ5x = 10 وx = 2 وy = 4. ومثال حذف بموازنة: 2x + 3y = 12 وx − y = 1؛ اضرب الثانية في 3: 3x − 3y = 3 واجمع: 5x = 15 فـx = 3 وy = 2. تحقق: 6 + 6 = 12 و3 − 2 = 1.",
            "القاعدة العملية: متغير معزول أو معامل واحد يعني تعويضًا، ومعاملات متوازنة أو قابلة للموازنة بضربة واحدة يعني حذفًا. الطريقتان صحيحتان دائمًا؛ اختر الأقل حسابًا.",
          ],
          en: [
            "Substitution example: y = 3x − 2 and 2x + y = 8. Substitute: 2x + 3x − 2 = 8, so 5x = 10, x = 2, y = 4. Elimination with balancing: 2x + 3y = 12 and x − y = 1; multiply the second by 3: 3x − 3y = 3; add: 5x = 15, x = 3, y = 2. Check: 6 + 6 = 12 and 3 − 2 = 1.",
            "Practical rule: an isolated variable or coefficient one suggests substitution; balanced coefficients or one-step balancing suggests elimination. Both are always correct; choose less arithmetic.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "x, y = 2, 4\nprint(3 * x - 2, 2 * x + y)  # تحقق التعويض\nx, y = 3, 2\nprint(2 * x + 3 * y, x - y)  # تحقق الحذف",
          explanation: {
            ar: "التحقق من حلّي تعويض وحذف.",
            en: "Verifying substitution and elimination solutions.",
          },
          expectedOutput: "4 8\n12 1",
        },
        table: {
          title: {
            ar: "قرار: أي طريقة وأي حالة؟",
            en: "Decision: which method, which case?",
          },
          headers: {
            ar: ["الملاحظة", "القرار", "مثال"],
            en: ["Observation", "Decision", "Example"],
          },
          rows: [
            {
              cellsAr: ["متغير معزول", "تعويض", "y = 2x + 1"],
              cellsEn: ["Variable isolated", "Substitution", "y = 2x + 1"],
            },
            {
              cellsAr: ["معاملات متقابلة", "حذف بالجمع", "x+y وx−y"],
              cellsEn: [
                "Opposite coefficients",
                "Elimination by adding",
                "x+y and x−y",
              ],
            },
            {
              cellsAr: ["ميل واحد ومقطعان مختلفان", "لا حل", "y=2x+1 وy=2x+5"],
              cellsEn: [
                "Same slope, different intercepts",
                "No solution",
                "y=2x+1 and y=2x+5",
              ],
            },
            {
              cellsAr: [
                "معادلة مضاعفة الأخرى",
                "حلول لا نهائية",
                "x+y=3 و2x+2y=6",
              ],
              cellsEn: [
                "One equation a multiple of the other",
                "Infinitely many",
                "x+y=3 and 2x+2y=6",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ضرب معادلة يعني ضرب كل حدودها",
            en: "Warning: multiplying an equation multiplies every term",
          },
          body: {
            ar: "ضرب x − y = 1 في 3 يعطي 3x − 3y = 3؛ نسيان ضرب الثابت يفسد النظام كله.",
            en: "Multiplying x − y = 1 by 3 gives 3x − 3y = 3; forgetting the constant corrupts the whole system.",
          },
        },
      },
      {
        title: {
          ar: "نظام من تذاكر وأسعار",
          en: "A system from tickets and prices",
        },
        paragraphs: {
          ar: [
            "تذاكر كبار وصغار: مجموع التذاكر 50 والمبلغ 420، وسعر الكبير 10 والصغير 6. عرّف a كبارًا وc صغارًا: a + c = 50 و10a + 6c = 420. بالحذف: اضرب الأولى في 6 واطرح: 4a = 120 فـa = 30 وc = 20. تحقق بالمبلغ: 300 + 120 = 420.",
            "معادلتان من نوعين: معادلة عدد ومعادلة قيمة، نمط يتكرر في الخلطات والاستثمار والمخزون. عرّف المجهولين بجملتين قبل كتابة أي معادلة.",
          ],
          en: [
            "Adult and child tickets: 50 tickets total, amount 420, adult price 10, child 6. Define a adults, c children: a + c = 50 and 10a + 6c = 420. Eliminate: multiply the first by 6 and subtract: 4a = 120, a = 30, c = 20. Check amount: 300 + 120 = 420.",
            "Two equation types: a count equation and a value equation, a pattern recurring in mixtures, investment, and inventory. Define both unknowns in sentences before writing any equation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "a = (420 - 6 * 50) / (10 - 6)\nc = 50 - a\nprint(a, c)\nprint(10 * a + 6 * c)  # تحقق المبلغ",
          explanation: {
            ar: "حل نظام تذاكر والتحقق بالمبلغ.",
            en: "Solving a ticket system and verifying the amount.",
          },
          expectedOutput: "30.0 20.0\n420.0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: جسر إلى الجبر الخطي",
            en: "Note: a bridge to linear algebra",
          },
          body: {
            ar: "نظام أكبر بمعادلات ومجاهيل أكثر هو Ax = b؛ الحذف الذي تعلمته هنا هو حذف غاوس مصغرًا.",
            en: "A larger system with more equations and unknowns is Ax = b; the elimination you learned here is Gaussian elimination in miniature.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حل يحقق معادلة واحدة",
          en: "Mistake: a solution satisfying only one equation",
        },
        body: {
          ar: "حل النظام يحقق الكل معًا؛ تحقق في كل معادلة أصلية.",
          en: "A system solution satisfies all together; verify in every original equation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضرب بعض حدود المعادلة",
          en: "Mistake: multiplying only some terms",
        },
        body: {
          ar: "الضرب يشمل كل حد والثابت؛ وإلا تغيرت المعادلة.",
          en: "Multiplication covers every term and the constant, or the equation changes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار المتوازيين حلًا واحدًا بعيدًا",
          en: "Mistake: treating parallels as one far solution",
        },
        body: {
          ar: "ميل واحد ومقطعان مختلفان يعني لا تقاطع أبدًا: لا حل.",
          en: "Same slope, different intercepts means never meeting: no solution.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تعويض",
          en: "Exercise: substitution",
        },
        prompt: {
          ar: "حل y = x + 3 و2x + y = 12 بالتعويض وتحقق.",
          en: "Solve y = x + 3 and 2x + y = 12 by substitution and verify.",
        },
        requirements: {
          ar: ["تعويض y في الثانية.", "تحقق مزدوج."],
          en: ["Substitute y into the second.", "Double verification."],
        },
        hint: {
          ar: "2x + x + 3 = 12.",
          en: "2x + x + 3 = 12.",
        },
        solution: {
          language: "python",
          code: "x = (12 - 3) / 3\ny = x + 3\nprint(x, y)\nprint(2 * x + y)",
          explanation: {
            ar: "x = 3 وy = 6 ويتحقق المجموع 12.",
            en: "x = 3, y = 6, and the sum checks to 12.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صنّف وحل",
          en: "Exercise: classify and solve",
        },
        prompt: {
          ar: "صنّف ثم حل إن أمكن: 3x + 2y = 16 وx − y = 2.",
          en: "Classify, then solve if possible: 3x + 2y = 16 and x − y = 2.",
        },
        requirements: {
          ar: ["ميلان مختلفان فحل واحد.", "حذف بموازنة y."],
          en: [
            "Different slopes, so one solution.",
            "Eliminate by balancing y.",
          ],
        },
        hint: {
          ar: "اضرب الثانية في 2 واجمع.",
          en: "Multiply the second by 2 and add.",
        },
        solution: {
          language: "python",
          code: "x = (16 + 4) / 5\ny = x - 2\nprint(x, y)\nprint(3 * x + 2 * y, x - y)",
          explanation: {
            ar: "x = 4 وy = 2 ويتحققان في المعادلتين.",
            en: "x = 4, y = 2, satisfying both equations.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حل النظام نقطة تقاطع الخطين تحقق كل المعادلات.",
      "التعويض لمتغير معزول، والحذف لمعاملات متوازنة.",
      "ضرب معادلة يشمل كل حدودها وثابتها.",
      "متوازيان لا حل، وخط مكرر حلول لا نهائية.",
      "تحقق في المعادلتين الأصليتين دائمًا.",
    ],
    takeawaysEn: [
      "A system's solution is the lines' intersection satisfying every equation.",
      "Substitution for an isolated variable; elimination for balanced coefficients.",
      "Multiplying an equation covers all its terms and constant.",
      "Parallel means no solution; a repeated line means infinitely many.",
      "Always verify in both original equations.",
    ],
    glossary: [
      {
        term: "System of equations",
        termAr: "نظام معادلات",
        definition: {
          ar: "معادلات بمجاهيل مشتركة تُحل معًا.",
          en: "Equations with shared unknowns solved together.",
        },
      },
      {
        term: "Substitution",
        termAr: "تعويض",
        definition: {
          ar: "عزل متغير ووضع تعبيره في معادلة أخرى.",
          en: "Isolating a variable and putting its expression into another equation.",
        },
      },
      {
        term: "Elimination",
        termAr: "حذف",
        definition: {
          ar: "جمع أو طرح معادلتين لاختفاء متغير.",
          en: "Adding or subtracting equations to make a variable vanish.",
        },
      },
      {
        term: "Intersection point",
        termAr: "نقطة تقاطع",
        definition: {
          ar: "نقطة مشتركة بين خطين وهي حل النظام.",
          en: "A point shared by two lines; the system's solution.",
        },
      },
      {
        term: "No solution",
        termAr: "لا حل",
        definition: {
          ar: "نظام خطاه متوازيان لا يتقاطعان.",
          en: "A system whose lines are parallel and never meet.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "x, y = 4, 3\nprint(x + y, x - y)\nprint([ (a, 7 - a) for a in range(8) if a - (7 - a) == 1 ])",
    quiz: [
      {
        questionAr: "حل x + y = 9 وx − y = 3",
        questionEn: "Solve x + y = 9 and x − y = 3",
        optionsAr: [
          "x = 3، y = 6",
          "x = 6، y = 3",
          "x = 9، y = 0",
          "x = 6، y = −3",
        ],
        optionsEn: [
          "x = 3, y = 6",
          "x = 6, y = 3",
          "x = 9, y = 0",
          "x = 6, y = −3",
        ],
        answer: 1,
        explanationAr: "بالجمع 2x = 12 فـx = 6 وy = 3.",
        explanationEn: "Adding gives 2x = 12, x = 6, y = 3.",
      },
      {
        questionAr: "نظام y = 2x + 1 وy = 2x + 5 حالته؟",
        questionEn: "System y = 2x + 1 and y = 2x + 5: its case?",
        optionsAr: ["حل واحد", "حلول لا نهائية", "لا حل: متوازيان", "حلان"],
        optionsEn: [
          "One solution",
          "Infinitely many",
          "No solution: parallel",
          "Two solutions",
        ],
        answer: 2,
        explanationAr: "ميل واحد ومقطعان مختلفان.",
        explanationEn: "Same slope, different intercepts.",
      },
      {
        questionAr: "أفضل طريقة أولى لنظام y = 5x − 1 وx + y = 11؟",
        questionEn: "Best first method for y = 5x − 1 and x + y = 11?",
        optionsAr: [
          "الرسم فقط",
          "لا يمكن الحل",
          "حذف بضرب المعادلتين في 5",
          "التعويض لأن y معزولة",
        ],
        optionsEn: [
          "Graphing only",
          "Unsolvable",
          "Elimination multiplying both by 5",
          "Substitution, since y is isolated",
        ],
        answer: 3,
        explanationAr: "y جاهزة للتعويض مباشرة في الثانية.",
        explanationEn: "y is ready to substitute directly into the second.",
      },
      {
        questionAr: "عدد + آخر = 20 وفرقهما 4. العددان؟",
        questionEn: "Two numbers sum to 20 and differ by 4. The numbers?",
        optionsAr: ["12 و8", "10 و10", "14 و6", "16 و4"],
        optionsEn: ["12 and 8", "10 and 10", "14 and 6", "16 and 4"],
        answer: 0,
        explanationAr: "بالجمع ضعف الأكبر 24 فهو 12 والآخر 8.",
        explanationEn: "Adding: twice the larger is 24, so 12 and 8.",
      },
    ],
  },
  {
    slug: "functions-notation-domain-range",
    titleAr:
      "الدوال وترميزها والمجال والمدى (Functions, Notation, Domain and Range): لكل مدخل مخرج واحد",
    titleEn:
      "Functions, notation, domain, and range: one output for each input",
    summaryAr:
      "تعرّف الدالة (Function) قاعدة تربط كل مدخل بمخرج واحد، وتقرأ ترميز f(x)، وتحدد المجال (Domain) والمدى (Range)، وتميز الدالة من غيرها باختبار الخط العمودي، وهي لغة التفاضل وتعلم الآلة.",
    summaryEn:
      "Define a function as a rule giving each input exactly one output, read f(x) notation, find domain and range, and distinguish functions by the vertical line test — the language of calculus and machine learning.",
    duration: "85 دقيقة",
    source: "https://www.khanacademy.org/math/algebra",
    prerequisitesAr: [
      "الدروس السابقة: التعبيرات والمعادلات والخطوط والميل.",
      "التعويض بقيم في تعبير.",
    ],
    prerequisitesEn: [
      "Previous lessons: expressions, equations, lines, and slope.",
      "Substituting values into an expression.",
    ],
    objectivesAr: [
      "تعريف الدالة (Function) وتمييزها في جدول ورسم ومعادلة.",
      "قراءة وحساب f(x) لمداخل عددية وتعبيرية.",
      "تحديد المجال (Domain) والمدى (Range) من قاعدة ورسم وسياق.",
      "تطبيق اختبار الخط العمودي (Vertical Line Test).",
      "حساب معدل تغير متوسط (Average Rate of Change) لدالة على فترة.",
    ],
    objectivesEn: [
      "Define a function and recognize it in a table, graph, and equation.",
      "Read and compute f(x) for numeric and expression inputs.",
      "Determine domain and range from a rule, graph, and context.",
      "Apply the vertical line test.",
      "Compute a function's average rate of change over an interval.",
    ],
    explanationAr: [
      "الدالة (Function) قاعدة تربط كل مدخل (Input) بمخرج (Output) واحد بالضبط. آلة: تدخل x فيخرج f(x). جدول درجات طالب لكل مادة دالة إذا لكل مادة درجة واحدة، أما عكسه فقد لا يكون دالة إذا تكررت الدرجة لمواد مختلفة. الشرط على المدخل لا على المخرج: تكرار المخرج مسموح، وتعدد مخرجات المدخل الواحد ممنوع.",
      "ترميز f(x) يُقرأ «f عند x» وليس ضربًا: f(3) قيمة الدالة عندما المدخل 3. إذا f(x) = x² − 2x فـf(3) = 9 − 6 = 3 وf(−1) = 1 + 2 = 3 أيضًا؛ مدخلان مختلفان بمخرج واحد أمر طبيعي. وf(x+1) تعويض بالتعبير كاملًا مع أقواس: (x+1)² − 2(x+1).",
      "المجال (Domain) مجموعة المداخل المسموحة، والمدى (Range) مجموعة المخرجات الفعلية. قيود المجال: مقام لا يصفر، وجذر زوجي لا يكون سالبًا، وسياق واقعي كعدد أشخاص صحيح موجب. دالة f(x) = 1/(x−2) مجالها كل الحقيقي عدا 2، وg(x) = √x مجالها x ≥ 0 ومداها y ≥ 0.",
      "اختبار الخط العمودي (Vertical Line Test): إذا قطع خط عمودي الرسم في أكثر من نقطة فليس دالة، لأن x الواحدة لها مخرجان. الدائرة ليست دالة، والقطع المكافئ y = x² دالة. معدل التغير المتوسط (Average Rate of Change) على [a, b] هو (f(b) − f(a))/(b − a)، ميل الخط القاطع، وبذرة المشتقة في التفاضل.",
    ],
    explanationEn: [
      "A function is a rule assigning each input exactly one output. A machine: x goes in, f(x) comes out. A student's grades by subject form a function if each subject has one grade; the reverse may not, if a grade repeats across subjects. The condition is on inputs, not outputs: repeated outputs are allowed; multiple outputs for one input are forbidden.",
      "Notation f(x) reads 'f at x', not multiplication: f(3) is the value when input is 3. If f(x) = x² − 2x then f(3) = 9 − 6 = 3 and f(−1) = 1 + 2 = 3 as well; two inputs sharing an output is normal. f(x+1) substitutes the whole expression with parentheses: (x+1)² − 2(x+1).",
      "The domain is the set of allowed inputs; the range is the set of actual outputs. Domain restrictions: denominators nonzero, even roots of non-negative numbers, and real contexts such as positive whole people. f(x) = 1/(x−2) has domain all reals except 2; g(x) = √x has domain x ≥ 0 and range y ≥ 0.",
      "The vertical line test: if a vertical line cuts a graph more than once, it is not a function, because one x has two outputs. A circle is not a function; the parabola y = x² is. The average rate of change on [a, b] is (f(b) − f(a))/(b − a), the secant line's slope and the seed of the derivative in calculus.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نعرّف دالة في Python ونحسب قيمها لمداخل مختلفة.",
            "(1) السطر الأول يعرّف دالة f تعيد x*x − 2*x، وهي صورة f(x) = x² − 2x في الكود. (2) الأسطر التالية تطبع f(3) وf(-1) فتخرج 3 في الحالتين: مدخلان بمخرج واحد مسموح. (3) السطر الأخير يطبع قائمة قيم لمداخل من −2 إلى 4. غيّر القاعدة إلى x*x + 1 ولاحظ المدى الجديد.",
          ],
          en: [
            "Define a function in Python and compute values for different inputs.",
            "(1) Line one defines f returning x*x − 2*x, the code form of f(x) = x² − 2x. (2) Next lines print f(3) and f(-1), both giving 3: two inputs, one output, allowed. (3) The last line prints values for inputs −2 to 4. Change the rule to x*x + 1 and watch the new range.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def f(x):\n    return x * x - 2 * x\nprint(f(3))\nprint(f(-1))\nprint([f(x) for x in range(-2, 5)])",
          explanation: {
            ar: "دالة تربيعية وقيمها.",
            en: "A quadratic function and its values.",
          },
          expectedOutput: "3\n3\n[8, 3, 0, -1, 0, 3, 8]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: f(x) ليست ضربًا",
            en: "Tip: f(x) is not multiplication",
          },
          body: {
            ar: "الأقواس هنا مدخل الآلة لا عامل ضرب؛ f(3) قيمة واحدة محسوبة بالقاعدة.",
            en: "Parentheses here are the machine's input, not a multiplication factor; f(3) is one value computed by the rule.",
          },
        },
      },
      {
        title: {
          ar: "المجال والمدى خطوة خطوة",
          en: "Domain and range step by step",
        },
        paragraphs: {
          ar: [
            "مثال محلول: f(x) = √(x − 1). داخل الجذر لا يسلب: x − 1 ≥ 0 فالمجال x ≥ 1 أي [1, ∞)، والمدى y ≥ 0 أي [0, ∞) لأن الجذر الموجب. ومثال: h(x) = 3/(x + 4) مقامها يصفر عند x = −4 فالمجال كل الحقيقي عدا −4، والمدى كل الحقيقي عدا 0 لأن كسرًا بسطه ثابت لا يصفر.",
            "في سياق واقعي المجال أضيق: دالة كلفة لعدد وحدات مجالها أعداد صحيحة غير سالبة مهما قالت القاعدة الجبرية. السياق جزء من تعريف النموذج.",
          ],
          en: [
            "Worked example: f(x) = √(x − 1). Inside the root must be non-negative: x − 1 ≥ 0, domain x ≥ 1, i.e. [1, ∞); range y ≥ 0, i.e. [0, ∞), since roots are positive. Example: h(x) = 3/(x + 4) has denominator zero at x = −4, domain all reals except −4; range all reals except 0, since a fraction with constant numerator never equals zero.",
            "In real contexts the domain is narrower: a cost function of unit count has non-negative integer domain whatever the algebraic rule says. Context is part of a model's definition.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\ndef f(x):\n    return math.sqrt(x - 1)\nprint(f(1), f(2), f(5))\nprint(3 / (0 + 4))  # h(0) قيمة مسموحة",
          explanation: {
            ar: "قيم دالة جذرية عند حدود المجال.",
            en: "Square-root function values at domain edges.",
          },
          expectedOutput: "0.0 1.0 2.0\n0.75",
        },
        table: {
          title: {
            ar: "قرار: ما قيد المجال؟",
            en: "Decision: what restricts the domain?",
          },
          headers: {
            ar: ["الصورة", "القيد", "مثال"],
            en: ["Form", "Restriction", "Example"],
          },
          rows: [
            {
              cellsAr: ["كسر بمقام متغير", "المقام ≠ 0", "1/(x−2): x ≠ 2"],
              cellsEn: [
                "Fraction with variable denominator",
                "Denominator ≠ 0",
                "1/(x−2): x ≠ 2",
              ],
            },
            {
              cellsAr: ["جذر تربيعي", "الداخل ≥ 0", "√(x−1): x ≥ 1"],
              cellsEn: ["Square root", "Inside ≥ 0", "√(x−1): x ≥ 1"],
            },
            {
              cellsAr: ["كثير حدود", "لا قيد", "x² − 2x: كل الحقيقي"],
              cellsEn: ["Polynomial", "No restriction", "x² − 2x: all reals"],
            },
            {
              cellsAr: ["عدد أشخاص أو وحدات", "صحيح غير سالب", "كلفة وحدات"],
              cellsEn: [
                "People or unit count",
                "Non-negative integer",
                "Unit cost",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مجال الجذر والمقام قبل الحساب",
            en: "Warning: root and denominator domains before computing",
          },
          body: {
            ar: "عوّض بقيمة محظورة في الكود وسيتوقف بخطأ؛ حدّد المجال رياضيًا قبل التشغيل.",
            en: "Substituting a forbidden value crashes code; determine the domain mathematically before running.",
          },
        },
      },
      {
        title: {
          ar: "الدالة في نموذج ونمو",
          en: "Functions in models and growth",
        },
        paragraphs: {
          ar: [
            "درجة حرارة مدينة دالة في الزمن T(t): لكل لحظة حرارة واحدة. وسعر سهم دالة في اليوم، وخسارة نموذج تعلم آلة دالة في معاملاته. معدل التغير المتوسط لحرارة من 20 عند الساعة 8 إلى 32 عند 14 هو (32−20)/6 = 2 درجة/ساعة، وصف إجمالي لا لحظي.",
            "في التفاضل سنصغّر الفترة حتى تصبح لحظة فنحصل على المشتقة. معدل التغير المتوسط هنا هو نصف الطريق.",
          ],
          en: [
            "A city's temperature is a function of time T(t): each moment one temperature. A stock price is a function of day; a machine-learning model's loss is a function of its parameters. Average rate of temperature change from 20 at hour 8 to 32 at 14 is (32−20)/6 = 2 degrees/hour, an overall not instant description.",
            "In calculus we shrink the interval to an instant to get the derivative. Average rate of change here is halfway there.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def temp(hour):\n    return 2 * hour + 4\nprint(temp(8), temp(14))\nprint((temp(14) - temp(8)) / (14 - 8))  # معدل متوسط",
          explanation: {
            ar: "دالة حرارة ومعدل تغيرها المتوسط.",
            en: "A temperature function and its average rate of change.",
          },
          expectedOutput: "20 32\n2.0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بوابة الوحدة الثانية تقترب",
            en: "Note: the second unit gate approaches",
          },
          body: {
            ar: "الدوال والرسوم قلب الوحدة؛ اجتز بوابتها 60% قبل الأسس واللوغاريتمات.",
            en: "Functions and graphs are this unit's heart; pass its 60% gate before exponents and logarithms.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار تكرار المخرج مانعًا",
          en: "Mistake: treating repeated outputs as forbidden",
        },
        body: {
          ar: "الممنوع تعدد مخرجات مدخل واحد؛ مدخلان بمخرج واحد طبيعي.",
          en: "Forbidden is multiple outputs for one input; two inputs sharing an output is normal.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: f(x+1) تساوي f(x)+1 دائمًا",
          en: "Mistake: f(x+1) always equals f(x)+1",
        },
        body: {
          ar: "عوّض بالتعبير كاملًا داخل القاعدة؛ لا توزّع اسم الدالة.",
          en: "Substitute the whole expression into the rule; do not distribute the function name.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مجال بلا سياق",
          en: "Mistake: domain without context",
        },
        body: {
          ar: "عدد الوحدات لا يكون كسرًا سالبًا؛ السياق يقيّد المجال الجبري.",
          en: "Unit counts are not negative fractions; context restricts the algebraic domain.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قيم ومجال",
          en: "Exercise: values and domain",
        },
        prompt: {
          ar: "إذا f(x) = 2x² − 3 فاحسب f(2) وf(−2) وحدّد المجال والمدى تقريبيًا من الرسم الذهني.",
          en: "If f(x) = 2x² − 3, compute f(2) and f(−2) and state domain and range from a mental graph.",
        },
        requirements: {
          ar: ["تعويض مع أقواس للسالب.", "أدنى قيمة عند x = 0."],
          en: [
            "Substitute with parentheses for the negative.",
            "Minimum value at x = 0.",
          ],
        },
        hint: {
          ar: "f(0) = −3 هي القاع.",
          en: "f(0) = −3 is the bottom.",
        },
        solution: {
          language: "python",
          code: "def f(x):\n    return 2 * x * x - 3\nprint(f(2), f(-2), f(0))",
          explanation: {
            ar: "القيمتان 5 و5، المجال كل الحقيقي والمدى y ≥ −3.",
            en: "Both values 5; domain all reals, range y ≥ −3.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: معدل تغير متوسط",
          en: "Exercise: average rate of change",
        },
        prompt: {
          ar: "لدالة f(x) = x² احسب معدل التغير المتوسط على [1, 4] وفسره ميل قاطع.",
          en: "For f(x) = x² compute the average rate of change on [1, 4] and interpret as secant slope.",
        },
        requirements: {
          ar: ["(f(4) − f(1))/(4 − 1).", "تفسير بوحدة تغير لكل وحدة x."],
          en: ["(f(4) − f(1))/(4 − 1).", "Interpret as change per unit x."],
        },
        hint: {
          ar: "(16 − 1)/3 = 5.",
          en: "(16 − 1)/3 = 5.",
        },
        solution: {
          language: "python",
          code: "def f(x):\n    return x * x\nprint((f(4) - f(1)) / (4 - 1))",
          explanation: {
            ar: "المعدل 5 وحدات y لكل وحدة x على الفترة.",
            en: "Rate 5 y-units per x-unit over the interval.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الدالة لكل مدخل مخرج واحد بالضبط.",
      "f(a) قيمة الدالة عند المدخل a لا ضرب.",
      "المجال مداخل مسموحة والمدى مخرجات فعلية.",
      "المقام لا يصفر وداخل الجذر الزوجي لا يسلب.",
      "معدل التغير المتوسط ميل القاطع وبذرة المشتقة.",
    ],
    takeawaysEn: [
      "A function gives each input exactly one output.",
      "f(a) is the function's value at input a, not multiplication.",
      "Domain is allowed inputs; range is actual outputs.",
      "Denominators never zero; even-root insides never negative.",
      "Average rate of change is secant slope and the derivative's seed.",
    ],
    glossary: [
      {
        term: "Function",
        termAr: "دالة",
        definition: {
          ar: "قاعدة لكل مدخل فيها مخرج واحد.",
          en: "A rule where each input has exactly one output.",
        },
      },
      {
        term: "Domain",
        termAr: "مجال",
        definition: {
          ar: "مجموعة المداخل المسموحة للدالة.",
          en: "The set of a function's allowed inputs.",
        },
      },
      {
        term: "Range",
        termAr: "مدى",
        definition: {
          ar: "مجموعة المخرجات الفعلية للدالة.",
          en: "The set of a function's actual outputs.",
        },
      },
      {
        term: "Vertical line test",
        termAr: "اختبار الخط العمودي",
        definition: {
          ar: "رسم دالة إذا قطعه أي عمودي مرة واحدة على الأكثر.",
          en: "A graph is a function if every vertical line cuts it at most once.",
        },
      },
      {
        term: "Average rate of change",
        termAr: "معدل تغير متوسط",
        definition: {
          ar: "تغير المخرج على تغير المدخل في فترة.",
          en: "Output change over input change on an interval.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def f(x):\n    return x * x - 2 * x\nprint([(x, f(x)) for x in range(-1, 5)])",
    quiz: [
      {
        questionAr: "أي علاقة ليست دالة؟",
        questionEn: "Which relation is not a function?",
        optionsAr: [
          "مدخلان 1 و2 مخرجهما 3",
          "y = x²",
          "مدخل 2 مخرجاه 3 و5",
          "y = 3x + 1",
        ],
        optionsEn: [
          "Inputs 1 and 2 both output 3",
          "y = x²",
          "Input 2 with outputs 3 and 5",
          "y = 3x + 1",
        ],
        answer: 2,
        explanationAr: "مدخل واحد بمخرجين يكسر تعريف الدالة.",
        explanationEn: "One input with two outputs breaks the definition.",
      },
      {
        questionAr: "إذا f(x) = 3x − 4 فما f(5)؟",
        questionEn: "If f(x) = 3x − 4, what is f(5)?",
        optionsAr: ["15", "1", "−11", "11"],
        optionsEn: ["15", "1", "−11", "11"],
        answer: 3,
        explanationAr: "3×5 − 4 = 11.",
        explanationEn: "3×5 − 4 = 11.",
      },
      {
        questionAr: "مجال f(x) = 5/(x − 3)؟",
        questionEn: "Domain of f(x) = 5/(x − 3)?",
        optionsAr: ["كل الحقيقي عدا 3", "x ≥ 3", "كل الحقيقي", "x ≠ 5"],
        optionsEn: ["All reals except 3", "x ≥ 3", "All reals", "x ≠ 5"],
        answer: 0,
        explanationAr: "المقام يصفر عند x = 3 فقط.",
        explanationEn: "Denominator zeros only at x = 3.",
      },
      {
        questionAr: "معدل تغير f(x) = 2x + 1 المتوسط على أي فترة؟",
        questionEn: "Average rate of change of f(x) = 2x + 1 on any interval?",
        optionsAr: ["يتغير مع الفترة", "2 دائمًا لأنه خطي ميله 2", "1", "صفر"],
        optionsEn: [
          "It varies with interval",
          "Always 2, since it is linear with slope 2",
          "1",
          "Zero",
        ],
        answer: 1,
        explanationAr: "الدالة الخطية معدلها ثابت يساوي ميلها.",
        explanationEn:
          "A linear function's rate is constant, equal to its slope.",
      },
    ],
  },
];
