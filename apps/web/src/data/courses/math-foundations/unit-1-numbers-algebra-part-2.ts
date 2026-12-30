import type { CourseLesson } from "@/data/course-types";

/** الأساسيات الرياضية — الوحدة 1 (الأعداد والكسور والجبر الأول)، الجزء 2. */
export const mathFoundationsUnit1LessonsPart2: CourseLesson[] = [
  {
    slug: "variables-expressions-simplifying",
    titleAr:
      "المتغيرات والتعبيرات الجبرية (Variables and Algebraic Expressions): حرف يمثل عددًا مجهولًا أو متغيرًا",
    titleEn:
      "Variables and algebraic expressions: a letter standing for an unknown or changing number",
    summaryAr:
      "تدخل الجبر (Algebra) من بابه: المتغير (Variable) والثابت والمعامل والحد، وبناء تعبير جبري (Algebraic Expression) من كلمات، وتبسيطه بجمع الحدود المتشابهة (Like Terms)، والتعويض بقيم.",
    summaryEn:
      "Enter algebra through its door: variable, constant, coefficient, and term; building an algebraic expression from words, simplifying by combining like terms, and substituting values.",
    duration: "80 دقيقة",
    source: "https://www.khanacademy.org/math/algebra-basics",
    prerequisitesAr: [
      "الدروس السابقة: الحساب والتوزيع والكسور والنسب.",
      "فهم أن الحرف قد يمثل عددًا.",
    ],
    prerequisitesEn: [
      "Previous lessons: arithmetic, distribution, fractions, and ratios.",
      "Understanding that a letter can stand for a number.",
    ],
    objectivesAr: [
      "تمييز المتغير والثابت والمعامل والحد (Variable, Constant, Coefficient, Term).",
      "ترجمة عبارة كلامية إلى تعبير جبري والعكس.",
      "جمع الحدود المتشابهة (Like Terms) وتبسيط تعبير.",
      "فك أقواس بالتوزيع ثم التبسيط بترتيب صحيح.",
      "التعويض (Substitution) بقيمة في تعبير وحساب النتيجة.",
    ],
    objectivesEn: [
      "Distinguish variable, constant, coefficient, and term.",
      "Translate a verbal phrase to an algebraic expression and back.",
      "Combine like terms and simplify an expression.",
      "Expand parentheses by distribution then simplify in the right order.",
      "Substitute a value into an expression and compute the result.",
    ],
    explanationAr: [
      "المتغير (Variable) حرف مثل x يمثل عددًا مجهولًا نبحث عنه أو كمية تتغير. في التعبير 3x + 5: العدد 3 معامل (Coefficient) أي ثلاث نسخ من x، و5 ثابت (Constant) لا يتغير، و3x و5 حدّان (Terms) يفصل بينهما جمع. كتابة 3x تعني 3×x اختصارًا، وx وحدها تعني 1x، و−x تعني −1x.",
      "الترجمة من الكلمات مهارة النمذجة الأولى: «خمسة أكثر من ضعف عدد» هي 2x + 5، و«خمسة أقل من ضعف عدد» هي 2x − 5، و«ضعف مجموع عدد وخمسة» هي 2(x + 5). موضع القوس يغير المعنى، فاقرأ العبارة ببطء وحدّد ما يُحسب أولًا.",
      "الحدود المتشابهة (Like Terms) لها المتغير نفسه وبنفس الأس: 4x و−7x متشابهان مجموعهما −3x، أما 4x و4x² فليسا متشابهين لأن الأس مختلف، و4x و4y مختلفان لأن الحرف مختلف. التبسيط جمع المتشابه فقط؛ جمع 2x + 3 إلى 5x خطأ كلاسيكي لأن 3 ثابت لا نسخ من x.",
      "التعويض (Substitution) وضع قيمة مكان المتغير: قيمة 3x + 5 عند x = 4 هي 17. التعبير آلة: تدخل قيمة وتخرج قيمة، وهذه بذرة فكرة الدالة (Function) التي سنبنيها في الوحدة الثانية. في Python المتغير اسم يخزن قيمة، وفي الجبر المتغير مجهول أو كمية عامة؛ الفكرة قريبة والفرق أن الجبر يعمّم على كل القيم دفعة واحدة.",
    ],
    explanationEn: [
      "A variable is a letter such as x standing for an unknown we seek or a quantity that changes. In 3x + 5: 3 is the coefficient (three copies of x), 5 is a constant, and 3x and 5 are terms separated by addition. Writing 3x abbreviates 3×x; x alone means 1x; −x means −1x.",
      "Translating words is the first modeling skill: 'five more than twice a number' is 2x + 5; 'five less than twice a number' is 2x − 5; 'twice the sum of a number and five' is 2(x + 5). Parenthesis placement changes meaning, so read slowly and identify what is computed first.",
      "Like terms share the same variable with the same exponent: 4x and −7x combine to −3x, but 4x and 4x² do not (different exponent) and 4x and 4y do not (different letter). Simplifying combines only like terms; turning 2x + 3 into 5x is the classic error because 3 is a constant, not copies of x.",
      "Substitution puts a value in place of the variable: 3x + 5 at x = 4 is 17. An expression is a machine: value in, value out — the seed of the function idea we build in unit two. In Python a variable is a name storing a value; in algebra it is an unknown or a general quantity. The ideas are close; algebra generalizes over all values at once.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نعرّف تعبيرًا في Python كدالة صغيرة ونعوّض بقيمتين.",
            "(1) السطر الأول يعرّف دالة اسمها f تأخذ x وتعيد 3*x + 5، وكلمة def تعني تعريف دالة وreturn تعني أعد النتيجة. (2) السطر الثاني يطبع f(4) أي التعويض x=4 فيعطي 17. (3) السطر الثالث يعوّض x=0 فيعطي 5 وهو الثابت وحده. غيّر المعامل إلى 10 ولاحظ كيف تتضخم النتائج.",
          ],
          en: [
            "Define an expression in Python as a small function and substitute two values.",
            "(1) Line one defines a function f taking x and returning 3*x + 5; def means define a function, return means give back the result. (2) Line two prints f(4), substituting x=4, giving 17. (3) Line three substitutes x=0 giving 5, the constant alone. Change the coefficient to 10 and watch results grow.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def f(x):\n    return 3 * x + 5\nprint(f(4))  # تعويض x=4\nprint(f(0))  # الثابت وحده",
          explanation: {
            ar: "تعبير جبري كدالة وتعويض.",
            en: "An algebraic expression as a function, with substitution.",
          },
          expectedOutput: "17\n5",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عوّض برقم صغير للتحقق",
            en: "Tip: substitute a small number to check",
          },
          body: {
            ar: "للتأكد من تبسيط، عوّض x=2 في الأصلي والمبسّط؛ تساوي النتيجتين علامة صحة قوية.",
            en: "To verify a simplification, substitute x=2 into original and simplified; equal results are strong evidence.",
          },
        },
      },
      {
        title: {
          ar: "تبسيط التعبيرات خطوة خطوة",
          en: "Simplifying expressions step by step",
        },
        paragraphs: {
          ar: [
            "مثال محلول: بسّط 4x + 7 − 2x + 3. الحدود المتشابهة في x: 4x − 2x = 2x، والثوابت: 7 + 3 = 10، فالنتيجة 2x + 10. ومثال بأقواس: 3(x + 2) − x = 3x + 6 − x = 2x + 6. الترتيب: فك الأقواس أولًا، ثم اجمع المتشابه.",
            "إشارة الحد جزء منه: في 5x − 3x الحد الثاني معامله −3. نقل الحدود ذهنيًا بلا إشاراتها مصدر أخطاء؛ ضع دائرة حول كل حد بإشارته.",
          ],
          en: [
            "Worked example: simplify 4x + 7 − 2x + 3. Like terms in x: 4x − 2x = 2x; constants: 7 + 3 = 10; result 2x + 10. With parentheses: 3(x + 2) − x = 3x + 6 − x = 2x + 6. Order: expand first, then combine like terms.",
            "A term's sign is part of it: in 5x − 3x the second coefficient is −3. Moving terms mentally without their signs breeds errors; circle each term with its sign.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def original(x):\n    return 4 * x + 7 - 2 * x + 3\ndef simplified(x):\n    return 2 * x + 10\nprint(original(2), simplified(2))  # تحقق بالتعويض\nprint(original(5), simplified(5))",
          explanation: {
            ar: "التحقق من تبسيط بالتعويض بقيمتين.",
            en: "Verifying a simplification by substituting two values.",
          },
          expectedOutput: "14 14\n20 20",
        },
        table: {
          title: {
            ar: "قرار: هل الحدان متشابهان؟",
            en: "Decision: are the terms like terms?",
          },
          headers: {
            ar: ["الحدان", "متشابهان؟", "السبب"],
            en: ["Terms", "Like?", "Why"],
          },
          rows: [
            {
              cellsAr: ["4x و−7x", "نعم", "نفس الحرف والأس"],
              cellsEn: ["4x and −7x", "Yes", "Same letter and exponent"],
            },
            {
              cellsAr: ["4x و4x²", "لا", "الأس مختلف"],
              cellsEn: ["4x and 4x²", "No", "Different exponent"],
            },
            {
              cellsAr: ["4x و4y", "لا", "الحرف مختلف"],
              cellsEn: ["4x and 4y", "No", "Different letter"],
            },
            {
              cellsAr: ["5 و−2", "نعم", "ثابتان"],
              cellsEn: ["5 and −2", "Yes", "Both constants"],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: 2x + 3 ليست 5x",
            en: "Warning: 2x + 3 is not 5x",
          },
          body: {
            ar: "الثابت ليس نسخًا من x؛ عند x=10 الأصلي 23 و5x تساوي 50. عوّض لتكشف الخطأ.",
            en: "The constant is not copies of x; at x=10 the original is 23 while 5x is 50. Substitute to expose the error.",
          },
        },
      },
      {
        title: {
          ar: "التعبيرات في كلفة ونماذج",
          en: "Expressions in cost and models",
        },
        paragraphs: {
          ar: [
            "اشتراك شهري ثابت 20 وكل غيغابايت إضافية بـ3: كلفة x غيغابايت هي 3x + 20. عند x=10 الكلفة 50. هذا التعبير نموذج (Model): ثابت زائد معدل في كمية، وسيتحول إلى خط مستقيم في درس الرسوم وإلى انحدار خطي في تعلم الآلة.",
            "كل نموذج يبدأ بسؤالين: ما الثابت؟ وما المعدل لكل وحدة؟ من يجيب عنهما كتب نصف المعادلة.",
          ],
          en: [
            "A fixed monthly subscription 20 plus 3 per extra gigabyte: cost for x gigabytes is 3x + 20. At x=10 the cost is 50. This expression is a model: constant plus rate times quantity; it becomes a straight line in the graphing lesson and linear regression in machine learning.",
            "Every model starts with two questions: what is fixed, and what is the per-unit rate? Answering both writes half the equation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def cost(gb):\n    return 3 * gb + 20\nfor gb in [0, 5, 10]:\n    print(gb, cost(gb))",
          explanation: {
            ar: "نموذج كلفة: ثابت ومعدل.",
            en: "A cost model: fixed part and rate.",
          },
          expectedOutput: "0 20\n5 35\n10 50",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أسماء المتغيرات ذات معنى",
            en: "Note: meaningful variable names",
          },
          body: {
            ar: "في النماذج الحقيقية استخدم أسماء مثل price وcount بدل x وحده؛ الوضوح يمنع أخطاء.",
            en: "In real models use names like price and count instead of bare x; clarity prevents errors.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع غير المتشابه",
          en: "Mistake: combining unlike terms",
        },
        body: {
          ar: "2x + 3 تبقى كما هي؛ لا تجمع ثابتًا مع حد متغير.",
          en: "2x + 3 stays as is; never merge a constant with a variable term.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان توزيع الإشارة",
          en: "Mistake: forgetting to distribute the sign",
        },
        body: {
          ar: "−(x − 4) = −x + 4؛ السالب أمام القوس يقلب كل إشارة داخله.",
          en: "−(x − 4) = −x + 4; a minus before parentheses flips every sign inside.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترجمة «أقل من» بترتيب الكلمات",
          en: "Mistake: translating 'less than' in word order",
        },
        body: {
          ar: "«خمسة أقل من x» هي x − 5 لا 5 − x؛ المطروح منه هو x.",
          en: "'Five less than x' is x − 5, not 5 − x; x is what we subtract from.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بسّط وتحقق",
          en: "Exercise: simplify and verify",
        },
        prompt: {
          ar: "بسّط 5(x − 2) + 3x + 4 ثم تحقق بالتعويض x = 3 في الصورتين.",
          en: "Simplify 5(x − 2) + 3x + 4, then verify by substituting x = 3 in both forms.",
        },
        requirements: {
          ar: ["فك القوس أولًا.", "جمع متشابه وثوابت."],
          en: ["Expand first.", "Combine like terms and constants."],
        },
        hint: {
          ar: "5x − 10 + 3x + 4.",
          en: "5x − 10 + 3x + 4.",
        },
        solution: {
          language: "python",
          code: "x = 3\nprint(5 * (x - 2) + 3 * x + 4)\nprint(8 * x - 6)",
          explanation: {
            ar: "المبسّط 8x − 6 وقيمته عند 3 هي 18 كالأصلي.",
            en: "Simplified 8x − 6, value 18 at x=3, matching the original.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ترجم وابنِ نموذجًا",
          en: "Exercise: translate and model",
        },
        prompt: {
          ar: "أجرة توصيل ثابتة 7 وكل كيلومتر بـ2. اكتب تعبير كلفة x كم واحسب كلفة 12 كم.",
          en: "Delivery has a fixed fee 7 plus 2 per kilometer. Write the cost expression for x km and compute 12 km.",
        },
        requirements: {
          ar: ["ثابت ومعدل في التعبير.", "تعويض صحيح."],
          en: [
            "Fixed part and rate in the expression.",
            "Correct substitution.",
          ],
        },
        hint: {
          ar: "2x + 7.",
          en: "2x + 7.",
        },
        solution: {
          language: "python",
          code: "x = 12\nprint(2 * x + 7)",
          explanation: {
            ar: "الكلفة 31.",
            en: "The cost is 31.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المتغير حرف لعدد مجهول أو متغير، والمعامل عدد نسخه.",
      "3x تعني 3×x، وx تعني 1x، و−x تعني −1x.",
      "التبسيط جمع الحدود المتشابهة فقط.",
      "فك الأقواس بالتوزيع قبل جمع المتشابه.",
      "التعويض برقم صغير يتحقق من صحة التبسيط.",
    ],
    takeawaysEn: [
      "A variable is a letter for an unknown or changing number; the coefficient counts its copies.",
      "3x means 3×x, x means 1x, −x means −1x.",
      "Simplifying combines like terms only.",
      "Expand parentheses before combining like terms.",
      "Substituting a small number verifies a simplification.",
    ],
    glossary: [
      {
        term: "Variable",
        termAr: "متغير",
        definition: {
          ar: "حرف يمثل عددًا مجهولًا أو متغيرًا.",
          en: "A letter standing for an unknown or changing number.",
        },
      },
      {
        term: "Coefficient",
        termAr: "معامل",
        definition: {
          ar: "العدد المضروب في المتغير.",
          en: "The number multiplied by the variable.",
        },
      },
      {
        term: "Constant",
        termAr: "ثابت",
        definition: {
          ar: "حد بلا متغير لا تتغير قيمته.",
          en: "A term without a variable; its value does not change.",
        },
      },
      {
        term: "Like terms",
        termAr: "حدود متشابهة",
        definition: {
          ar: "حدود بنفس المتغير ونفس الأس.",
          en: "Terms with the same variable and exponent.",
        },
      },
      {
        term: "Substitution",
        termAr: "تعويض",
        definition: {
          ar: "وضع قيمة مكان المتغير لحساب التعبير.",
          en: "Putting a value in place of the variable to evaluate.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def f(x):\n    return 2 * x + 10\nprint([f(x) for x in range(5)])",
    quiz: [
      {
        questionAr: "بسّط 6x − 4 + 2x + 9",
        questionEn: "Simplify 6x − 4 + 2x + 9",
        optionsAr: ["8x + 5", "8x − 13", "13x", "4x + 5"],
        optionsEn: ["8x + 5", "8x − 13", "13x", "4x + 5"],
        answer: 0,
        explanationAr: "6x+2x=8x و−4+9=5.",
        explanationEn: "6x+2x=8x and −4+9=5.",
      },
      {
        questionAr: "«ثلاثة أقل من ضعف عدد» تعبيرها؟",
        questionEn: "'Three less than twice a number' is?",
        optionsAr: ["3 − 2x", "2x − 3", "2(x − 3)", "2x + 3"],
        optionsEn: ["3 − 2x", "2x − 3", "2(x − 3)", "2x + 3"],
        answer: 1,
        explanationAr: "ضعف العدد 2x ثم ننقص 3.",
        explanationEn: "Twice the number 2x, then subtract 3.",
      },
      {
        questionAr: "قيمة 4x − 1 عند x = −2؟",
        questionEn: "Value of 4x − 1 at x = −2?",
        optionsAr: ["7", "−7", "−9", "9"],
        optionsEn: ["7", "−7", "−9", "9"],
        answer: 2,
        explanationAr: "4×(−2) − 1 = −8 − 1 = −9.",
        explanationEn: "4×(−2) − 1 = −8 − 1 = −9.",
      },
      {
        questionAr: "اشتراك ثابت 15 وكل وحدة بـ4. كلفة 6 وحدات؟",
        questionEn: "Fixed subscription 15 plus 4 per unit. Cost of 6 units?",
        optionsAr: ["24", "90", "25", "39"],
        optionsEn: ["24", "90", "25", "39"],
        answer: 3,
        explanationAr: "4×6 + 15 = 39.",
        explanationEn: "4×6 + 15 = 39.",
      },
    ],
  },
  {
    slug: "powers-roots-scientific-notation",
    titleAr:
      "الأسس والجذور والترميز العلمي (Powers, Roots and Scientific Notation): ضرب متكرر وأعداد ضخمة وصغيرة",
    titleEn:
      "Powers, roots, and scientific notation: repeated multiplication and huge or tiny numbers",
    summaryAr:
      "تتقن الأس (Exponent) وقوانينه، والجذر التربيعي (Square Root) بوصفه عملية عكسية، والترميز العلمي (Scientific Notation) للأعداد الضخمة والصغيرة، وهي لغة النمو والمساحات والاحتمالات.",
    summaryEn:
      "Master exponents and their laws, the square root as inverse operation, and scientific notation for huge and tiny numbers — the language of growth, area, and probability.",
    duration: "80 دقيقة",
    source: "https://www.khanacademy.org/math/pre-algebra",
    prerequisitesAr: [
      "الدروس السابقة: الحساب والتعبيرات الجبرية.",
      "الضرب المتكرر للعدد نفسه.",
    ],
    prerequisitesEn: [
      "Previous lessons: arithmetic and algebraic expressions.",
      "Repeated multiplication of the same number.",
    ],
    objectivesAr: [
      "قراءة الأساس والأس (Base and Exponent) وحساب قوى صغيرة.",
      "تطبيق قوانين الأسس: ضرب وقسمة وقوة القوة والأس الصفري والسالب.",
      "حساب الجذر التربيعي (Square Root) وتقدير جذور غير كاملة.",
      "كتابة أعداد بالترميز العلمي (Scientific Notation) والتحويل منه وإليه.",
      "التمييز بين (−2)² و−2² وبين 2x² و(2x)².",
    ],
    objectivesEn: [
      "Read base and exponent and compute small powers.",
      "Apply exponent laws: product, quotient, power of a power, zero and negative exponents.",
      "Compute square roots and estimate non-perfect ones.",
      "Write numbers in scientific notation and convert both ways.",
      "Distinguish (−2)² from −2² and 2x² from (2x)².",
    ],
    explanationAr: [
      "الأس (Exponent) اختصار ضرب متكرر: 2⁵ = 2×2×2×2×2 = 32، حيث 2 الأساس (Base) و5 الأس يعدّ مرات الضرب. الأس 2 يسمى تربيعًا (Squaring) لأنه مساحة مربع، والأس 3 تكعيبًا (Cubing) لحجم مكعب. في Python علامة الأس ** فـ2**5 تساوي 32.",
      "قوانين الأسس عدّ للعوامل: ضرب قوتين بنفس الأساس يجمع الأسين xᵃ·xᵇ = xᵃ⁺ᵇ، وقسمتهما تطرح xᵃ/xᵇ = xᵃ⁻ᵇ، وقوة القوة تضرب (xᵃ)ᵇ = xᵃᵇ. ومنها x⁰ = 1 لأي x غير صفر، وx⁻ⁿ = 1/xⁿ. كل قانون نتيجة مباشرة لعدّ عوامل الضرب لا قاعدة محفوظة.",
      "الجذر التربيعي (Square Root) عكس التربيع: √25 = 5 لأن 5² = 25، ونأخذ الجذر الموجب اصطلاحًا. √2 ≈ 1.414 عدد غير نسبي نقدّره بين 1.4 و1.5 لأن مربعيهما 1.96 و2.25. الجذر يجيب: ما طول ضلع مربع مساحته كذا؟ وسيظهر في المسافة وفيثاغورس والانحراف المعياري.",
      "الترميز العلمي (Scientific Notation) يكتب العدد معاملًا بين 1 و10 في قوة للعشرة: 3.2×10⁶ = 3,200,000 و4.5×10⁻³ = 0.0045. به نقارن أعدادًا فلكية ومجهرية ونحسب بها بضرب المعاملات وجمع الأسس. في Python يكتب 3.2e6.",
    ],
    explanationEn: [
      "An exponent abbreviates repeated multiplication: 2⁵ = 2×2×2×2×2 = 32, where 2 is the base and 5 the exponent counting multiplications. Exponent 2 is squaring (area of a square); exponent 3 is cubing (volume of a cube). In Python the power operator is **, so 2**5 equals 32.",
      "Exponent laws count factors: multiplying same-base powers adds exponents xᵃ·xᵇ = xᵃ⁺ᵇ; dividing subtracts xᵃ/xᵇ = xᵃ⁻ᵇ; a power of a power multiplies (xᵃ)ᵇ = xᵃᵇ. Hence x⁰ = 1 for nonzero x, and x⁻ⁿ = 1/xⁿ. Each law follows directly from counting multiplication factors, not memorization.",
      "The square root inverts squaring: √25 = 5 because 5² = 25, taking the positive root by convention. √2 ≈ 1.414 is irrational, estimated between 1.4 and 1.5 whose squares are 1.96 and 2.25. A root answers: what is the side of a square with this area? It returns in distance, Pythagoras, and standard deviation.",
      "Scientific notation writes a number as a coefficient between 1 and 10 times a power of ten: 3.2×10⁶ = 3,200,000 and 4.5×10⁻³ = 0.0045. It lets us compare astronomical and microscopic numbers and compute by multiplying coefficients and adding exponents. In Python it is written 3.2e6.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نحسب قوى للعدد 2 ونرى النمو السريع بأعيننا.",
            "(1) السطر الأول يطبع 2**5 أي 2 مضروبة في نفسها خمس مرات فيعطي 32. (2) السطر الثاني يطبع 2**10 فيعطي 1024 وهو عدد مشهور في الحوسبة. (3) السطر الثالث يطبع 2**0 فيعطي 1 كما يقول قانون الأس الصفري. جرّب 2**20 ولاحظ تجاوز المليون.",
          ],
          en: [
            "Compute powers of 2 and watch fast growth with our own eyes.",
            "(1) Line one prints 2**5, 2 multiplied by itself five times, giving 32. (2) Line two prints 2**10 giving 1024, a famous computing number. (3) Line three prints 2**0 giving 1, as the zero-exponent law says. Try 2**20 and watch it pass a million.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "print(2 ** 5)   # ضرب متكرر خمس مرات\nprint(2 ** 10)  # عدد مشهور في الحوسبة\nprint(2 ** 0)   # الأس الصفري",
          explanation: {
            ar: "قوى العدد 2 والأس الصفري.",
            en: "Powers of 2 and the zero exponent.",
          },
          expectedOutput: "32\n1024\n1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الأس يعدّ العوامل",
            en: "Tip: the exponent counts factors",
          },
          body: {
            ar: "عند الشك في قانون، اكتب العوامل صراحة: x³·x² خمسة عوامل فهي x⁵.",
            en: "When unsure of a law, write factors explicitly: x³·x² is five factors, hence x⁵.",
          },
        },
      },
      {
        title: {
          ar: "قوانين الأسس والجذور خطوة خطوة",
          en: "Exponent laws and roots step by step",
        },
        paragraphs: {
          ar: [
            "مثال محلول: x³·x⁴ = x⁷ بجمع الأسين، وx⁷/x² = x⁵ بطرحهما، و(x²)³ = x⁶ بضربهما. عدديًا عند x=2: 8×16=128=2⁷. ومثال جذر: طول ضلع مربع مساحته 144 هو √144 = 12، وتقدير √50 بين 7 و8 وأقرب إلى 7.07 لأن 7.07² ≈ 50.",
            "انتبه للأقواس: (−2)² = 4 لأن السالب مضروب في نفسه، أما −2² = −4 لأن الأس يعمل على 2 فقط ثم تأتي الإشارة. وبالمثل (2x)² = 4x² بينما 2x² تعني 2×x² فقط.",
          ],
          en: [
            "Worked example: x³·x⁴ = x⁷ by adding exponents, x⁷/x² = x⁵ by subtracting, (x²)³ = x⁶ by multiplying. Numerically at x=2: 8×16=128=2⁷. Root example: side of a square with area 144 is √144 = 12; √50 lies between 7 and 8, near 7.07 since 7.07² ≈ 50.",
            "Mind parentheses: (−2)² = 4 because the negative multiplies itself, while −2² = −4 because the exponent acts on 2 only, then the sign applies. Likewise (2x)² = 4x² while 2x² means only 2×x².",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nx = 2\nprint(x ** 3 * x ** 4, x ** 7)\nprint(math.sqrt(144))\nprint(round(math.sqrt(50), 2))",
          explanation: {
            ar: "قانون ضرب الأسس وجذران.",
            en: "Product law of exponents and two square roots.",
          },
          expectedOutput: "128 128\n12.0\n7.07",
        },
        table: {
          title: {
            ar: "قرار: أي قانون أسس؟",
            en: "Decision: which exponent law?",
          },
          headers: {
            ar: ["الصورة", "القانون", "مثال"],
            en: ["Form", "Law", "Example"],
          },
          rows: [
            {
              cellsAr: ["xᵃ · xᵇ", "جمع الأسين", "x³·x⁴ = x⁷"],
              cellsEn: ["xᵃ · xᵇ", "Add exponents", "x³·x⁴ = x⁷"],
            },
            {
              cellsAr: ["xᵃ / xᵇ", "طرح الأسين", "x⁷/x² = x⁵"],
              cellsEn: ["xᵃ / xᵇ", "Subtract exponents", "x⁷/x² = x⁵"],
            },
            {
              cellsAr: ["(xᵃ)ᵇ", "ضرب الأسين", "(x²)³ = x⁶"],
              cellsEn: ["(xᵃ)ᵇ", "Multiply exponents", "(x²)³ = x⁶"],
            },
            {
              cellsAr: ["x⁻ⁿ", "مقلوب القوة", "2⁻³ = 1/8"],
              cellsEn: ["x⁻ⁿ", "Reciprocal power", "2⁻³ = 1/8"],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تجمع الأسس عند جمع القوى",
            en: "Warning: do not add exponents when adding powers",
          },
          body: {
            ar: "2³ + 2² = 8 + 4 = 12 لا 2⁵؛ جمع الأسس لضرب القوى فقط.",
            en: "2³ + 2² = 8 + 4 = 12, not 2⁵; adding exponents is for multiplying powers only.",
          },
        },
      },
      {
        title: {
          ar: "الترميز العلمي في البيانات",
          en: "Scientific notation in data",
        },
        paragraphs: {
          ar: [
            "عدد خلايا بكتيريا 4.5×10⁹ وطول موجة 6×10⁻⁷ متر: الترميز العلمي يجعل المقارنة فورية من الأس وحده. ضرب عددين: (2×10³)(3×10⁴) = 6×10⁷ بضرب المعاملين وجمع الأسين. في تعلم الآلة تظهر أعداد صغيرة جدًا في الاحتمالات ومعدلات التعلم، وقراءتها صحيحة مهارة يومية.",
            "أس سالب يعني عددًا صغيرًا لا عددًا سالبًا: 10⁻³ = 0.001 موجب. الخلط بين إشارة الأس وإشارة العدد خطأ شائع.",
          ],
          en: [
            "A bacteria count 4.5×10⁹ and a wavelength 6×10⁻⁷ meters: scientific notation makes comparison instant from the exponent alone. Multiplying: (2×10³)(3×10⁴) = 6×10⁷ by multiplying coefficients and adding exponents. In machine learning very small numbers appear in probabilities and learning rates; reading them correctly is a daily skill.",
            "A negative exponent means a small number, not a negative number: 10⁻³ = 0.001, positive. Confusing exponent sign with number sign is common.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "print(3.2e6)          # 3.2 × 10^6\nprint(4.5e-3)         # عدد صغير موجب\nprint(2e3 * 3e4)      # ضرب بالترميز العلمي",
          explanation: {
            ar: "ترميز علمي وضرب عددين به.",
            en: "Scientific notation and multiplying two such numbers.",
          },
          expectedOutput: "3200000.0\n0.0045\n60000000.0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الأس الكسري جذر",
            en: "Note: a fractional exponent is a root",
          },
          body: {
            ar: "x^(1/2) هي √x نفسها؛ سنستخدمها في درس الأسس واللوغاريتمات لاحقًا.",
            en: "x^(1/2) is √x itself; we use it later in the exponents and logarithms lesson.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: 2³ تعني 2×3",
          en: "Mistake: 2³ means 2×3",
        },
        body: {
          ar: "الأس يعدّ مرات ضرب الأساس في نفسه: 2³ = 8 لا 6.",
          en: "The exponent counts multiplications of the base by itself: 2³ = 8, not 6.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: √(9+16) = 3+4",
          en: "Mistake: √(9+16) = 3+4",
        },
        body: {
          ar: "√25 = 5 لا 7؛ الجذر لا يوزّع على الجمع.",
          en: "√25 = 5, not 7; roots do not distribute over addition.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: 10⁻² عدد سالب",
          en: "Mistake: 10⁻² is a negative number",
        },
        body: {
          ar: "10⁻² = 0.01 موجب صغير؛ السالب في الأس يعني مقلوبًا.",
          en: "10⁻² = 0.01, small and positive; a negative exponent means reciprocal.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قوانين أسس",
          en: "Exercise: exponent laws",
        },
        prompt: {
          ar: "بسّط x⁵·x⁻² و(x³)² واكتب 0.00072 بالترميز العلمي، وتحقق عدديًا عند x = 2.",
          en: "Simplify x⁵·x⁻² and (x³)², write 0.00072 in scientific notation, and verify numerically at x = 2.",
        },
        requirements: {
          ar: ["جمع أسين وضرب أسين.", "معامل بين 1 و10."],
          en: [
            "Add exponents; multiply exponents.",
            "Coefficient between 1 and 10.",
          ],
        },
        hint: {
          ar: "5 + (−2) = 3.",
          en: "5 + (−2) = 3.",
        },
        solution: {
          language: "python",
          code: "x = 2\nprint(x ** 5 * x ** -2, x ** 3)\nprint((x ** 3) ** 2, x ** 6)\nprint(7.2e-4)",
          explanation: {
            ar: "النتيجتان x³ وx⁶، والترميز 7.2×10⁻⁴.",
            en: "Results x³ and x⁶; notation 7.2×10⁻⁴.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جذر وتقدير",
          en: "Exercise: root and estimate",
        },
        prompt: {
          ar: "مربع مساحته 81: ما طول ضلعه؟ وقدّر √30 بين عددين صحيحين متتاليين.",
          en: "A square has area 81: what is its side? Estimate √30 between consecutive integers.",
        },
        requirements: {
          ar: ["جذر 81 الكامل.", "مربعا 5 و6 حول 30."],
          en: ["The exact root of 81.", "Squares of 5 and 6 around 30."],
        },
        hint: {
          ar: "9² = 81 و25 < 30 < 36.",
          en: "9² = 81 and 25 < 30 < 36.",
        },
        solution: {
          language: "python",
          code: "import math\nprint(math.sqrt(81))\nprint(round(math.sqrt(30), 2))",
          explanation: {
            ar: "الضلع 9، و√30 ≈ 5.48 بين 5 و6.",
            en: "Side 9; √30 ≈ 5.48 between 5 and 6.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأس يعدّ مرات ضرب الأساس في نفسه.",
      "ضرب القوى يجمع الأسس، وقسمتها تطرح، وقوة القوة تضرب.",
      "x⁰ = 1 وx⁻ⁿ = 1/xⁿ لغير الصفر.",
      "الجذر التربيعي عكس التربيع ونأخذ الموجب.",
      "الترميز العلمي معامل بين 1 و10 في قوة للعشرة.",
    ],
    takeawaysEn: [
      "The exponent counts multiplications of the base by itself.",
      "Multiplying powers adds exponents, dividing subtracts, power of power multiplies.",
      "x⁰ = 1 and x⁻ⁿ = 1/xⁿ for nonzero x.",
      "The square root inverts squaring; we take the positive root.",
      "Scientific notation is a coefficient in [1,10) times a power of ten.",
    ],
    glossary: [
      {
        term: "Exponent",
        termAr: "أس",
        definition: {
          ar: "عدد مرات ضرب الأساس في نفسه.",
          en: "How many times the base multiplies itself.",
        },
      },
      {
        term: "Base",
        termAr: "أساس",
        definition: {
          ar: "العدد المضروب في نفسه في القوة.",
          en: "The number multiplied by itself in a power.",
        },
      },
      {
        term: "Square root",
        termAr: "جذر تربيعي",
        definition: {
          ar: "العدد الموجب الذي مربعه العدد المعطى.",
          en: "The positive number whose square is the given number.",
        },
      },
      {
        term: "Scientific notation",
        termAr: "ترميز علمي",
        definition: {
          ar: "كتابة العدد معاملًا في قوة للعشرة.",
          en: "Writing a number as a coefficient times a power of ten.",
        },
      },
      {
        term: "Power",
        termAr: "قوة",
        definition: {
          ar: "ناتج رفع أساس إلى أس.",
          en: "The result of raising a base to an exponent.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print([2 ** n for n in range(8)])\nprint(10 ** -3)",
    quiz: [
      {
        questionAr: "ما قيمة 3⁴؟",
        questionEn: "What is 3⁴?",
        optionsAr: ["12", "81", "64", "27"],
        optionsEn: ["12", "81", "64", "27"],
        answer: 1,
        explanationAr: "3×3×3×3 = 81.",
        explanationEn: "3×3×3×3 = 81.",
      },
      {
        questionAr: "بسّط x⁶ / x²",
        questionEn: "Simplify x⁶ / x²",
        optionsAr: ["x³", "x⁸", "x⁴", "x¹²"],
        optionsEn: ["x³", "x⁸", "x⁴", "x¹²"],
        answer: 2,
        explanationAr: "طرح الأسين: 6 − 2 = 4.",
        explanationEn: "Subtract exponents: 6 − 2 = 4.",
      },
      {
        questionAr: "ما قيمة (−3)² و−3² على الترتيب؟",
        questionEn: "Values of (−3)² and −3² respectively?",
        optionsAr: ["−9 و9", "9 و9", "−9 و−9", "9 و−9"],
        optionsEn: ["−9 and 9", "9 and 9", "−9 and −9", "9 and −9"],
        answer: 3,
        explanationAr: "الأقواس تجعل السالب جزءًا من الأساس.",
        explanationEn: "Parentheses make the negative part of the base.",
      },
      {
        questionAr: "العدد 0.00045 بالترميز العلمي؟",
        questionEn: "0.00045 in scientific notation?",
        optionsAr: ["4.5×10⁻⁴", "4.5×10⁻³", "45×10⁻⁵", "4.5×10⁴"],
        optionsEn: ["4.5×10⁻⁴", "4.5×10⁻³", "45×10⁻⁵", "4.5×10⁴"],
        answer: 0,
        explanationAr: "نحرّك الفاصلة أربع خانات يمينًا فالأس −4.",
        explanationEn: "Move the decimal four places right, so exponent −4.",
      },
    ],
  },
  {
    slug: "linear-equations-one-variable",
    titleAr:
      "المعادلات الخطية بمتغير واحد (Linear Equations in One Variable): ميزان نحافظ على توازنه",
    titleEn: "Linear equations in one variable: a balance we keep level",
    summaryAr:
      "تحل معادلة خطية (Linear Equation) بعمليات عكسية على الطرفين، وتتحقق بالتعويض، وتبني معادلة من مسألة كلامية، وهي مهارة الجبر المركزية وبوابة الوحدة الأولى.",
    summaryEn:
      "Solve a linear equation with inverse operations on both sides, verify by substitution, and build an equation from a word problem — algebra's central skill and the first unit gate.",
    duration: "85 دقيقة",
    source: "https://www.khanacademy.org/math/algebra-basics",
    prerequisitesAr: [
      "الدروس السابقة: التعبيرات والتبسيط والتوزيع.",
      "العمليات العكسية: الجمع والطرح، الضرب والقسمة.",
    ],
    prerequisitesEn: [
      "Previous lessons: expressions, simplifying, and distribution.",
      "Inverse operations: addition/subtraction, multiplication/division.",
    ],
    objectivesAr: [
      "تمييز المعادلة من التعبير وفهم الحل (Solution) قيمة تجعل الطرفين متساويين.",
      "حل معادلة بخطوة وخطوتين بعمليات عكسية على الطرفين.",
      "حل معادلة فيها متغير في الطرفين وأقواس وكسور.",
      "التحقق من الحل بالتعويض في المعادلة الأصلية.",
      "ترجمة مسألة كلامية إلى معادلة وحلها وتفسير النتيجة بوحدتها.",
    ],
    objectivesEn: [
      "Distinguish equation from expression and understand a solution as a value making both sides equal.",
      "Solve one- and two-step equations with inverse operations on both sides.",
      "Solve equations with the variable on both sides, parentheses, and fractions.",
      "Verify the solution by substituting into the original equation.",
      "Translate a word problem into an equation, solve it, and interpret the result with its unit.",
    ],
    explanationAr: [
      "المعادلة (Equation) مساواة بين طرفين فيها مجهول، مثل 2x + 3 = 11. حلّها (Solution) قيمة x التي تجعل الطرفين متساويين فعلًا، وهي هنا 4. التعبير وحده لا حل له؛ المعادلة سؤال: لأي قيمة يتوازن الميزان؟",
      "مبدأ الميزان: ما تفعله بطرف افعله بالآخر فيبقى التوازن. لحل 2x + 3 = 11 نعكس ترتيب البناء: اطرح 3 من الطرفين فيبقى 2x = 8، ثم اقسم على 2 فيبقى x = 4. العمليات العكسية (Inverse Operations) تفك ما بُني آخرًا أولًا.",
      "إذا كان المتغير في الطرفين اجمعه في طرف واحد: 5x − 2 = 3x + 6، اطرح 3x فيبقى 2x − 2 = 6، ثم x = 4. الأقواس تُفك بالتوزيع أولًا، والكسور تُزال بضرب الطرفين في المقام المشترك. بعض المعادلات بلا حل (x + 1 = x + 2) وبعضها كل عدد حل لها (2(x+1) = 2x+2).",
      "بناء المعادلة من كلمات: عرّف المجهول بجملة، وترجم العلاقة، وحل، ثم فسّر بوحدة وتحقق بالمعنى. اشتراك 20 وكل وحدة 3 وميزانية 65: 3x + 20 = 65 فـx = 15 وحدة. الحل بلا تفسير نصف إجابة.",
    ],
    explanationEn: [
      "An equation is an equality between two sides containing an unknown, such as 2x + 3 = 11. Its solution is the x value making both sides truly equal, here 4. An expression alone has no solution; an equation asks: for which value does the balance level?",
      "The balance principle: whatever you do to one side, do to the other, and balance remains. To solve 2x + 3 = 11 undo construction in reverse: subtract 3 from both sides giving 2x = 8, then divide by 2 giving x = 4. Inverse operations undo last-built first.",
      "If the variable is on both sides, gather it on one: 5x − 2 = 3x + 6, subtract 3x giving 2x − 2 = 6, then x = 4. Parentheses expand first; fractions clear by multiplying both sides by the common denominator. Some equations have no solution (x + 1 = x + 2); some have every number as solution (2(x+1) = 2x+2).",
      "Building an equation from words: define the unknown in a sentence, translate the relation, solve, then interpret with a unit and sanity-check. Subscription 20, each unit 3, budget 65: 3x + 20 = 65, so x = 15 units. A solution without interpretation is half an answer.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نحل 2x + 3 = 11 ونتحقق بالتعويض في سطرين.",
            "(1) السطر الأول يحسب x بطرح 3 ثم القسمة على 2 فيعطي 4.0، والأقواس تجبر الطرح أولًا. (2) السطر الثاني يعوّض في الطرف الأيسر 2*x + 3 فيطبع 11.0 مساويًا الطرف الأيمن، فالحل صحيح. غيّر 11 إلى 15 ولاحظ الحل الجديد 6.",
          ],
          en: [
            "Solve 2x + 3 = 11 and verify by substitution in two lines.",
            "(1) Line one computes x by subtracting 3 then dividing by 2, giving 4.0; parentheses force subtraction first. (2) Line two substitutes into the left side 2*x + 3, printing 11.0, equal to the right side, so the solution is correct. Change 11 to 15 and see the new solution 6.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "x = (11 - 3) / 2   # اطرح 3 ثم اقسم على 2\nprint(x)\nprint(2 * x + 3)   # تحقق: يجب أن يساوي 11",
          explanation: {
            ar: "حل معادلة والتحقق بالتعويض.",
            en: "Solving an equation and verifying by substitution.",
          },
          expectedOutput: "4.0\n11.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تحقق دائمًا بالتعويض",
            en: "Tip: always verify by substitution",
          },
          body: {
            ar: "عشر ثوانٍ تعويض في الأصلية تكشف أي خطأ إشارة قبل تسليم الإجابة.",
            en: "Ten seconds substituting into the original exposes any sign error before you submit.",
          },
        },
      },
      {
        title: {
          ar: "معادلات أصعب: طرفان وأقواس وكسور",
          en: "Harder equations: both sides, parentheses, fractions",
        },
        paragraphs: {
          ar: [
            "مثال محلول: 3(x − 2) = x + 8. فك القوس: 3x − 6 = x + 8. اطرح x: 2x − 6 = 8. أضف 6: 2x = 14. اقسم: x = 7. تحقق: الأيسر 3×5 = 15 والأيمن 7 + 8 = 15. ومثال كسور: x/2 + x/3 = 10، اضرب في 6: 3x + 2x = 60 فـx = 12.",
            "ترتيب العمل الثابت: فك أقواس، أزل كسورًا، اجمع المتغير في طرف والثوابت في آخر، اقسم على المعامل، تحقق. روتين ثابت يمنع التشتت.",
          ],
          en: [
            "Worked example: 3(x − 2) = x + 8. Expand: 3x − 6 = x + 8. Subtract x: 2x − 6 = 8. Add 6: 2x = 14. Divide: x = 7. Check: left 3×5 = 15, right 7 + 8 = 15. Fractions example: x/2 + x/3 = 10; multiply by 6: 3x + 2x = 60, so x = 12.",
            "A fixed routine: expand, clear fractions, gather variable on one side and constants on the other, divide by the coefficient, verify. A fixed routine prevents scatter.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "x = 7\nprint(3 * (x - 2), x + 8)  # تحقق الطرفين\nx = 12\nprint(x / 2 + x / 3)       # يجب أن يساوي 10",
          explanation: {
            ar: "التحقق من حلين بالتعويض.",
            en: "Verifying two solutions by substitution.",
          },
          expectedOutput: "15 15\n10.0",
        },
        table: {
          title: {
            ar: "قرار: ما العملية العكسية؟",
            en: "Decision: which inverse operation?",
          },
          headers: {
            ar: ["البناء حول x", "الفك بالعكس", "مثال"],
            en: ["Built around x", "Undo with", "Example"],
          },
          rows: [
            {
              cellsAr: ["x + 5", "اطرح 5", "x + 5 = 9 → x = 4"],
              cellsEn: ["x + 5", "Subtract 5", "x + 5 = 9 → x = 4"],
            },
            {
              cellsAr: ["x − 5", "أضف 5", "x − 5 = 9 → x = 14"],
              cellsEn: ["x − 5", "Add 5", "x − 5 = 9 → x = 14"],
            },
            {
              cellsAr: ["4x", "اقسم على 4", "4x = 20 → x = 5"],
              cellsEn: ["4x", "Divide by 4", "4x = 20 → x = 5"],
            },
            {
              cellsAr: ["x/4", "اضرب في 4", "x/4 = 5 → x = 20"],
              cellsEn: ["x/4", "Multiply by 4", "x/4 = 5 → x = 20"],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: القسمة على المعامل لا على الحد",
            en: "Warning: divide by the coefficient, not a term",
          },
          body: {
            ar: "من 2x = 14 نقسم الطرفين كاملين على 2؛ لا تقسم حدًا واحدًا من طرف متعدد الحدود.",
            en: "From 2x = 14 divide both whole sides by 2; never divide only one term of a multi-term side.",
          },
        },
      },
      {
        title: {
          ar: "معادلة من مسألة حقيقية",
          en: "An equation from a real problem",
        },
        paragraphs: {
          ar: [
            "مستطيل طوله ضعف عرضه و5 ومحيطه 46. عرّف العرض w فالطول 2w + 5، والمحيط 2(w + 2w + 5) = 46 أي 6w + 10 = 46 فـw = 6 والطول 17. تحقق بالمعنى: المحيط 2(6+17) = 46. تعريف المجهول بجملة أول خطوة لا تُختصر.",
            "في نماذج البيانات المعادلة نفسها تظهر بصورة: كلفة = ثابت + معدل × كمية، وحلّها لكمية مستهدفة هو التخطيط العكسي الذي تستخدمه الشركات يوميًا.",
          ],
          en: [
            "A rectangle's length is twice its width plus 5, perimeter 46. Define width w, length 2w + 5; perimeter 2(w + 2w + 5) = 46, i.e. 6w + 10 = 46, so w = 6 and length 17. Sanity check: perimeter 2(6+17) = 46. Defining the unknown in a sentence is the first step, never skipped.",
            "In data models the same equation appears as cost = fixed + rate × quantity; solving it for a target quantity is the reverse planning companies use daily.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "w = (46 - 10) / 6\nlength = 2 * w + 5\nprint(w, length)\nprint(2 * (w + length))  # تحقق المحيط",
          explanation: {
            ar: "حل مسألة محيط مستطيل والتحقق.",
            en: "Solving a rectangle perimeter problem and verifying.",
          },
          expectedOutput: "6.0 17.0\n46.0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بوابة الوحدة الأولى",
            en: "Note: first unit gate",
          },
          body: {
            ar: "اجتز اختبار الوحدة بنسبة 60% على الأقل قبل الوحدة الثانية؛ المعادلات أساس الدوال والرسوم.",
            en: "Pass the unit gate at 60% or more before unit two; equations underpin functions and graphs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عملية على طرف واحد",
          en: "Mistake: operating on one side only",
        },
        body: {
          ar: "الميزان يختل؛ كل عملية على الطرفين معًا.",
          en: "The balance breaks; every operation applies to both sides.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نقل حد بلا قلب إشارة مفهوميًا",
          en: "Mistake: moving a term without understanding the sign flip",
        },
        body: {
          ar: "النقل اختصار لعملية عكسية على الطرفين؛ افهمها لا تحفظها.",
          en: "Moving is shorthand for an inverse operation on both sides; understand it, do not memorize.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حل بلا تحقق ولا وحدة",
          en: "Mistake: a solution with no check or unit",
        },
        body: {
          ar: "عوّض في الأصلية وفسّر النتيجة بوحدتها ومعناها.",
          en: "Substitute into the original and interpret with unit and meaning.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: معادلة بطرفين",
          en: "Exercise: equation with both sides",
        },
        prompt: {
          ar: "حل 4x + 5 = 2x + 17 وتحقق بالتعويض.",
          en: "Solve 4x + 5 = 2x + 17 and verify by substitution.",
        },
        requirements: {
          ar: ["جمع المتغير في طرف واحد.", "تحقق في الأصلية."],
          en: ["Gather the variable on one side.", "Verify in the original."],
        },
        hint: {
          ar: "اطرح 2x و5 من الطرفين.",
          en: "Subtract 2x and 5 from both sides.",
        },
        solution: {
          language: "python",
          code: "x = (17 - 5) / (4 - 2)\nprint(x)\nprint(4 * x + 5, 2 * x + 17)",
          explanation: {
            ar: "x = 6 والطرفان 29.",
            en: "x = 6 and both sides are 29.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ميزانية اشتراك",
          en: "Exercise: subscription budget",
        },
        prompt: {
          ar: "اشتراك ثابت 30 وكل وحدة بـ4 وميزانيتك 110. كم وحدة تشتري؟ ابنِ المعادلة وحلها وفسّر.",
          en: "Fixed subscription 30, each unit 4, budget 110. How many units? Build, solve, interpret.",
        },
        requirements: {
          ar: ["معادلة 4x + 30 = 110.", "تفسير بوحدة."],
          en: ["Equation 4x + 30 = 110.", "Interpretation with a unit."],
        },
        hint: {
          ar: "اطرح 30 ثم اقسم على 4.",
          en: "Subtract 30, then divide by 4.",
        },
        solution: {
          language: "python",
          code: "x = (110 - 30) / 4\nprint(x)",
          explanation: {
            ar: "تشتري 20 وحدة بالضبط.",
            en: "You buy exactly 20 units.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحل قيمة تجعل طرفي المعادلة متساويين.",
      "ما تفعله بطرف افعله بالآخر: مبدأ الميزان.",
      "فك البناء بالعمليات العكسية آخرًا أولًا.",
      "فك أقواس وأزل كسورًا واجمع المتغير ثم اقسم.",
      "تحقق بالتعويض وفسّر بوحدة دائمًا.",
    ],
    takeawaysEn: [
      "A solution makes both sides of the equation equal.",
      "Whatever you do to one side, do to the other: the balance principle.",
      "Undo construction with inverse operations, last-built first.",
      "Expand, clear fractions, gather the variable, then divide.",
      "Always verify by substitution and interpret with a unit.",
    ],
    glossary: [
      {
        term: "Equation",
        termAr: "معادلة",
        definition: {
          ar: "مساواة بين طرفين فيها مجهول.",
          en: "An equality between two sides containing an unknown.",
        },
      },
      {
        term: "Solution",
        termAr: "حل",
        definition: {
          ar: "قيمة المجهول التي تحقق المساواة.",
          en: "The unknown's value making the equality true.",
        },
      },
      {
        term: "Inverse operations",
        termAr: "عمليات عكسية",
        definition: {
          ar: "عمليات تفك بعضها: جمع وطرح، ضرب وقسمة.",
          en: "Operations undoing each other: add/subtract, multiply/divide.",
        },
      },
      {
        term: "Linear equation",
        termAr: "معادلة خطية",
        definition: {
          ar: "معادلة أعلى أس فيها للمتغير واحد.",
          en: "An equation whose variable's highest exponent is one.",
        },
      },
      {
        term: "Balance principle",
        termAr: "مبدأ الميزان",
        definition: {
          ar: "عملية على طرف تلزم على الآخر لبقاء المساواة.",
          en: "An operation on one side must apply to the other to keep equality.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def solve(a, b, c):  # ax + b = c\n    return (c - b) / a\nprint(solve(2, 3, 11))\nprint(solve(4, 30, 110))",
    quiz: [
      {
        questionAr: "حل 3x − 7 = 14",
        questionEn: "Solve 3x − 7 = 14",
        optionsAr: ["x = 3", "x = 21", "x = 7", "x = 7/3"],
        optionsEn: ["x = 3", "x = 21", "x = 7", "x = 7/3"],
        answer: 2,
        explanationAr: "أضف 7: 3x = 21 ثم اقسم على 3.",
        explanationEn: "Add 7: 3x = 21, then divide by 3.",
      },
      {
        questionAr: "حل 2(x + 4) = 18",
        questionEn: "Solve 2(x + 4) = 18",
        optionsAr: ["x = 7", "x = 9", "x = 14", "x = 5"],
        optionsEn: ["x = 7", "x = 9", "x = 14", "x = 5"],
        answer: 3,
        explanationAr: "اقسم على 2: x + 4 = 9 فـx = 5.",
        explanationEn: "Divide by 2: x + 4 = 9, so x = 5.",
      },
      {
        questionAr: "أي معادلة بلا حل؟",
        questionEn: "Which equation has no solution?",
        optionsAr: ["x + 3 = x + 7", "2x = 8", "x − 1 = 0", "3(x+1) = 3x + 3"],
        optionsEn: ["x + 3 = x + 7", "2x = 8", "x − 1 = 0", "3(x+1) = 3x + 3"],
        answer: 0,
        explanationAr: "طرح x يعطي 3 = 7 وهي كاذبة دائمًا.",
        explanationEn: "Subtracting x gives 3 = 7, always false.",
      },
      {
        questionAr: "كلفة 5x + 10 وميزانية 60. قيمة x؟",
        questionEn: "Cost 5x + 10 with budget 60. Value of x?",
        optionsAr: ["14", "10", "12", "50"],
        optionsEn: ["14", "10", "12", "50"],
        answer: 1,
        explanationAr: "5x = 50 فـx = 10.",
        explanationEn: "5x = 50, so x = 10.",
      },
    ],
  },
];
