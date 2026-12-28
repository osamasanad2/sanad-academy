import type { CourseLesson } from "@/data/course-types";

export const calculusUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "derivative-rules-power-product-quotient",
    titleAr:
      "قواعد الاشتقاق: قوة وجمع وضرب وقسمة (Derivative Rules: Power, Sum, Product and Quotient) بلا تعريف كل مرة",
    titleEn:
      "Derivative rules: power, sum, product, and quotient without definition every time",
    summaryAr:
      "قاعدة قوة وثابت ومضاعف وجمع وفرق، ضرب وقسمة بمبرر حدسي، مشتقات كثيرات حدود وكسريات، وأخطاء ضرب مشتقات شائعة.",
    summaryEn:
      "Power, constant, multiple, sum and difference rules, product and quotient with intuitive justification, derivatives of polynomials and rationals, and common product-of-derivatives errors.",
    duration: "90 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-1",
    prerequisitesAr: [
      "الدرس السابق: المشتقة تعريفًا ومماسًا (Derivative Definition and Tangent Line): معدل لحظي من نهاية قاطع.",
    ],
    prerequisitesEn: [
      "Previous lesson: Derivative definition and tangent line: instantaneous rate from secant limit.",
    ],
    objectivesAr: [
      "تطبيق قاعدة قوة على أسس صحيحة وكسرية وسالبة.",
      "اشتقاق مجموع وفرق ومضاعف ثابت حدًا حدًا.",
      "تطبيق قاعدتي ضرب وقسمة بترتيب صحيح.",
      "تبسيط مشتقة وتقييمها عند نقطة بوحدات.",
      "تمييز مشتقة ضرب من ضرب مشتقات بخطأ شائع.",
    ],
    objectivesEn: [
      "Apply power rule to integer, fractional, negative exponents.",
      "Differentiate sum, difference, constant multiple term by term.",
      "Apply product and quotient rules in correct order.",
      "Simplify derivative and evaluate at a point with units.",
      "Distinguish derivative of product from product of derivatives.",
    ],
    explanationAr: [
      "قاعدة قوة (Power Rule): مشتقة x^n هي n x^(n−1) لأي أس حقيقي حيث معرفة. ثابت مشتقته صفر، ومضاعف ثابت يخرج، ومجموع يشتق حدًا حدًا. كثير حدود يشتق في سطر: 3x⁴−5x²+7 مشتقتها 12x³−10x.",
      "قاعدة ضرب (Product Rule): (uv)'=u'v+uv'؛ كل عامل يشتق مرة والآخر ثابت دوره. ليست u'v'؛ مثال x·x مشتقته 2x لا 1. حدس مساحة مستطيل يتغير طولاه: شريطان جديدان.",
      "قاعدة قسمة (Quotient Rule): (u/v)'=(u'v−uv')/v²، ترتيب بسط حاسم وإشارة سالبة. أحيانًا إعادة كتابة كضرب بقوة سالبة أو قسمة حدود أبسط من قاعدة قسمة طويلة؛ اختيار تمثيل مهارة.",
      "أسس كسرية جذور وسالبة مقلوبات: √x=x^(1/2) مشتقتها 1/(2√x)، و1/x=x^(−1) مشتقتها −1/x². قواعد تختصر تعريفًا ولا تلغي فحص مجال ونقاط غير قابلة.",
    ],
    explanationEn: [
      "Power rule: derivative of x^n is n x^(n−1) for real exponent where defined. Constant derivative zero, constant multiple factors out, sum differentiates term by term. Polynomial in one line: 3x⁴−5x²+7 derivative 12x³−10x.",
      "Product rule: (uv)'=u'v+uv'; each factor differentiates once while other holds role. Not u'v'; x·x derivative 2x not 1. Intuition: rectangle area with both sides changing: two new strips.",
      "Quotient rule: (u/v)'=(u'v−uv')/v²; numerator order crucial, minus sign. Sometimes rewriting as negative-power product or term division is simpler than long quotient; representation choice is skill.",
      "Fractional exponents are roots, negative reciprocals: √x=x^(1/2) derivative 1/(2√x), 1/x=x^(−1) derivative −1/x². Rules shortcut definition, not domain and non-differentiable point checks.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "دالة f(x)=3x⁴−5x²+7 مشتقتها حدًا حدًا 12x³−10x، وعند x=1 ميلها 2. البرنامج يحسب مشتقة بصيغة ويتحقق عدديًا بخارج قسمة صغير.",
            "شرح سطرًا سطرًا: (1) f وfp دالتا أصلية ومشتقة بصيغتين. (2) نطبع مشتقة عند 1. (3) خارج قسمة فرق h=0.0001 يقرب مشتقة عدديًا. (4) تطابق تقريبي يتحقق من قاعدة قوة وجمع. تحقق عددي عادة مهنية بعد جبر.",
            "غيّر حدًا إلى x^(1/2) في ذهنك واشتق: نصف x^(−1/2). ثم تحقق عند 4 ميله ربع.",
          ],
          en: [
            "Function f(x)=3x⁴−5x²+7 derivative termwise 12x³−10x; at x=1 slope 2. Program computes formula derivative and verifies numerically by small quotient.",
            "Line by line: (1) f and fp original and derivative formulas. (2) print derivative at 1. (3) difference quotient h=0.0001 approximates derivative numerically. (4) approximate agreement verifies power and sum rules. Numeric checking is professional habit after algebra.",
            "Change a term mentally to x^(1/2) and differentiate: half x^(−1/2). Verify at 4 slope one quarter.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def f(x):\n    return 3*x**4 - 5*x**2 + 7\ndef fp(x):\n    return 12*x**3 - 10*x\nh = 0.0001\nprint("formula f\'(1):", fp(1))\nprint("numeric:", round((f(1+h)-f(1))/h, 4))',
          explanation: {
            ar: "مشتقة كثير حدود وتحقق عددي.",
            en: "Polynomial derivative with numeric verification.",
          },
          expectedOutput: "formula f'(1): 2\nnumeric: 2.0013",
        },
      },
      {
        title: {
          ar: "قاعدة ضرب بمساحة مستطيل",
          en: "Product rule by rectangle area",
        },
        paragraphs: {
          ar: [
            "مستطيل طوله x وعرضه x² مساحته x³ مشتقتها 3x². قاعدة ضرب: 1·x²+x·2x=3x². ضرب مشتقات 1·2x=2x ناقص شريط. كل عامل يتغير يسهم حدًا.",
            "إيراد سعر×كمية وكلاهما زمني: مشتقة إيراد تجمع أثر سعر وأثر كمية.",
          ],
          en: [
            "Rectangle length x width x² area x³ derivative 3x². Product rule: 1·x²+x·2x=3x². Product of derivatives 1·2x=2x misses a strip. Each changing factor contributes a term.",
            "Revenue price×quantity both time-varying: revenue derivative sums price effect and quantity effect.",
          ],
        },
        code: {
          language: "python",
          snippet: "for x in [1,2,3]:\n    print(x, 3*x*x, 1*x*x + x*2*x)",
          explanation: {
            ar: "قاعدة ضرب تطابق قاعدة قوة.",
            en: "Product rule matches power rule.",
          },
          expectedOutput: "1 3 3\n2 12 12\n3 27 27",
        },
      },
      {
        title: {
          ar: "قاعدة قسمة وتبسيط قبلها",
          en: "Quotient rule and simplifying first",
        },
        paragraphs: {
          ar: [
            "(x²+1)/x تبسط x+1/x مشتقتها 1−1/x² أسرع من قسمة كاملة. (2x)/(x+1) تحتاج قسمة: [2(x+1)−2x]/(x+1)²=2/(x+1)² موجبة دائمًا لمجالها. تبسيط مشتقة يكشف إشارة وسلوكًا.",
            "متوسط كلفة C(q)/q مشتقته إشارة فرق حدية ومتوسطة؛ اقتصاد بمشتقة قسمة.",
          ],
          en: [
            "(x²+1)/x simplifies x+1/x derivative 1−1/x² faster than full quotient. (2x)/(x+1) needs quotient: [2(x+1)−2x]/(x+1)²=2/(x+1)² always positive on domain. Simplifying derivative reveals sign and behavior.",
            "Average cost C(q)/q derivative sign is marginal versus average difference; economics by quotient derivative.",
          ],
        },
        code: {
          language: "python",
          snippet: "for x in [0,1,3]:\n    print(x, round(2/(x+1)**2,3))",
          explanation: {
            ar: "مشتقة كسرية مبسطة موجبة.",
            en: "Simplified rational derivative positive.",
          },
          expectedOutput: "0 2.0\n1 0.5\n3 0.125",
        },
      },
      {
        title: {
          ar: "أسس كسرية وسالبة ومجال",
          en: "Fractional and negative exponents and domain",
        },
        paragraphs: {
          ar: [
            "x^(2/3) مشتقتها (2/3)x^(−1/3) تنفجر عند صفر بزاوية/عمودي رغم استمرارية. قواعد تعطي صيغة ولا تضمن قابلية عند كل نقطة؛ مجال ومشتقة جانبية يفحصان.",
            "إعادة كتابة جذر ومقلوب أسسًا قبل اشتقاق تقلل أخطاء إشارة وأس.",
          ],
          en: [
            "x^(2/3) derivative (2/3)x^(−1/3) explodes at zero with cusp/vertical despite continuity. Rules give formula, not differentiability everywhere; domain and side derivative checked.",
            "Rewriting roots and reciprocals as exponents before differentiating reduces sign and exponent errors.",
          ],
        },
        code: {
          language: "python",
          snippet: "for x in [1,8,27]:\n    print(x, round((2/3)*x**(-1/3),3))",
          explanation: {
            ar: "مشتقة قوة كسرية عند نقاط.",
            en: "Fractional-power derivative at points.",
          },
          expectedOutput: "1 0.667\n8 0.333\n27 0.222",
        },
        table: {
          title: {
            ar: "قرار: قاعدة اشتقاق بأي بنية؟",
            en: "Decision: derivative rule by which structure?",
          },
          headers: {
            ar: ["البنية", "القاعدة", "تنبيه"],
            en: ["Structure", "Rule", "Caution"],
          },
          rows: [
            {
              cellsAr: ["x^n", "قوة n x^(n−1)", "أس ينقص واحدًا"],
              cellsEn: ["x^n", "Power n x^(n−1)", "Exponent drops one"],
            },
            {
              cellsAr: ["مجموع حدود", "حدًا حدًا", "ثابت صفر"],
              cellsEn: ["Sum of terms", "Term by term", "Constant zero"],
            },
            {
              cellsAr: ["ضرب دالتين", "u'v+uv'", "ليست ضرب مشتقات"],
              cellsEn: [
                "Product of functions",
                "u'v+uv'",
                "Not product of derivatives",
              ],
            },
            {
              cellsAr: ["قسمة دالتين", "(u'v−uv')/v²", "ترتيب وإشارة بسط"],
              cellsEn: [
                "Quotient of functions",
                "(u'v−uv')/v²",
                "Numerator order and sign",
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
          ar: "خطأ: مشتقة ضرب تساوي ضرب مشتقات",
          en: "Mistake: derivative of product equals product of derivatives",
        },
        body: {
          ar: "x·x مشتقتها 2x لا 1؛ كل عامل يسهم حدًا بقاعدة ضرب.",
          en: "x·x derivative 2x not 1; each factor contributes product-rule term.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عكس بسط قسمة",
          en: "Mistake: reversing quotient numerator",
        },
        body: {
          ar: "u'v−uv' ترتيبها يقلب إشارة؛ اكتب u وv ومشتقتيهما قبل تعويض.",
          en: "u'v−uv' order flips sign; write u, v, derivatives before substituting.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان نقص أس بواحد",
          en: "Mistake: forgetting exponent drops by one",
        },
        body: {
          ar: "x⁵ مشتقتها 5x⁴ لا 5x⁵؛ أس جديد أقل بواحد دائمًا.",
          en: "x⁵ derivative 5x⁴ not 5x⁵; new exponent always one less.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مشتقة ضرب",
          en: "Exercise: product derivative",
        },
        prompt: {
          ar: "اشتق f(x)=(x²+1)(x³−2) وبسط، وتحقق عدديًا عند x=1.",
          en: "Differentiate f(x)=(x²+1)(x³−2), simplify, verify numerically at x=1.",
        },
        requirements: {
          ar: ["قاعدة ضرب ثم جمع حدود.", "خارج قسمة صغير تحقق."],
          en: [
            "Product rule then collect terms.",
            "Small quotient verification.",
          ],
        },
        hint: {
          ar: "2x(x³−2)+(x²+1)3x².",
          en: "2x(x³−2)+(x²+1)3x².",
        },
        solution: {
          language: "python",
          code: "def f(x): return (x*x+1)*(x**3-2)\ndef fp(x): return 2*x*(x**3-2)+(x*x+1)*3*x*x\nh=0.0001\nprint(fp(1), round((f(1+h)-f(1))/h,3))",
          explanation: {
            ar: "مشتقة عند 1 تساوي 4 تقريبًا عدديًا.",
            en: "Derivative at 1 equals 4, numeric approx.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مشتقة قسمة",
          en: "Exercise: quotient derivative",
        },
        prompt: {
          ar: "اشتق (3x)/(x+2) وبسط وقيم عند صفر.",
          en: "Differentiate (3x)/(x+2), simplify, evaluate at zero.",
        },
        requirements: {
          ar: ["بسط 3(x+2)−3x.", "مقام مربع."],
          en: ["Numerator 3(x+2)−3x.", "Denominator squared."],
        },
        hint: {
          ar: "يبسط 6/(x+2)².",
          en: "Simplifies 6/(x+2)².",
        },
        solution: {
          language: "python",
          code: "for x in [0,1,4]:\n    print(x, round(6/(x+2)**2,3))",
          explanation: {
            ar: "عند صفر ميل 1.5 موجب متناقص.",
            en: "At zero slope 1.5, positive decreasing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قوة: أس ينزل وينقص واحدًا.",
      "مجموع يشتق حدًا حدًا وثابت صفر.",
      "ضرب: u'v+uv' لا ضرب مشتقات.",
      "قسمة ترتيب بسط وإشارة حاسمان.",
      "بسّط قبل وبعد وتحقق عدديًا.",
    ],
    takeawaysEn: [
      "Power: exponent down, drops one.",
      "Sum termwise; constant zero.",
      "Product: u'v+uv', not derivative product.",
      "Quotient numerator order and sign crucial.",
      "Simplify before/after, verify numerically.",
    ],
    glossary: [
      {
        term: "Power rule",
        termAr: "قاعدة قوة",
        definition: {
          ar: "مشتقة x^n هي n x^(n−1).",
          en: "Derivative of x^n is n x^(n−1).",
        },
      },
      {
        term: "Product rule",
        termAr: "قاعدة ضرب",
        definition: {
          ar: "مشتقة uv هي u'v+uv'.",
          en: "Derivative of uv is u'v+uv'.",
        },
      },
      {
        term: "Quotient rule",
        termAr: "قاعدة قسمة",
        definition: {
          ar: "مشتقة u/v هي (u'v−uv')/v².",
          en: "Derivative of u/v is (u'v−uv')/v².",
        },
      },
      {
        term: "Polynomial",
        termAr: "كثير حدود",
        definition: {
          ar: "مجموع حدود قوى صحيحة غير سالبة.",
          en: "Sum of nonnegative integer-power terms.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Derivative rules demo\ndef fp(x): return 12*x**3-10*x\nprint([fp(x) for x in [0,1,2]])",
    quiz: [
      {
        questionAr: "مشتقة 4x³−2x+9؟",
        questionEn: "Derivative of 4x³−2x+9?",
        optionsAr: ["12x²−2", "12x³−2", "4x²−2", "12x²−2x"],
        optionsEn: ["12x²−2", "12x³−2", "4x²−2", "12x²−2x"],
        answer: 0,
        explanationAr: "قوة حدًا حدًا وثابت صفر.",
        explanationEn: "Power termwise, constant zero.",
      },
      {
        questionAr: "مشتقة x·x بقاعدة ضرب؟",
        questionEn: "Derivative x·x by product rule?",
        optionsAr: ["1", "2x", "x²", "2"],
        optionsEn: ["1", "2x", "x²", "2"],
        answer: 1,
        explanationAr: "1·x+x·1=2x.",
        explanationEn: "1·x+x·1=2x.",
      },
      {
        questionAr: "مشتقة 1/x؟",
        questionEn: "Derivative of 1/x?",
        optionsAr: ["1/x²", "ln x", "−1/x²", "0"],
        optionsEn: ["1/x²", "ln x", "−1/x²", "0"],
        answer: 2,
        explanationAr: "قوة سالبة −1 تنزل وتنقص أسًا.",
        explanationEn: "Negative power −1 down, exponent drops.",
      },
      {
        questionAr: "مشتقة √x عند 4؟",
        questionEn: "Derivative sqrt(x) at 4?",
        optionsAr: ["2", "1/2", "4", "1/4"],
        optionsEn: ["2", "1/2", "4", "1/4"],
        answer: 3,
        explanationAr: "1/(2√4)=1/4.",
        explanationEn: "1/(2√4)=1/4.",
      },
    ],
  },
  {
    slug: "chain-rule-trig-exp-log",
    titleAr:
      "قاعدة السلسلة ومشتقات مثلثية وأسية ولوغاريتمية (Chain Rule, Trigonometric, Exponential and Logarithmic Derivatives)",
    titleEn:
      "Chain rule and trigonometric, exponential, and logarithmic derivatives",
    summaryAr:
      "تركيب دوال وقاعدة سلسلة خارجي في داخلي، مشتقات sin وcos وe^x وa^x وln x، اشتقاق ضمني تمهيدي، ونماذج نمو واهتزاز.",
    summaryEn:
      "Function composition and chain rule outer times inner, derivatives of sin, cos, e^x, a^x, and ln x, introductory implicit differentiation, and growth and oscillation models.",
    duration: "100 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-1",
    prerequisitesAr: [
      "الدرس السابق: قواعد الاشتقاق: قوة وجمع وضرب وقسمة (Derivative Rules: Power, Sum, Product and Quotient) بلا تعريف كل مرة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Derivative rules: power, sum, product, and quotient without definition every time.",
    ],
    objectivesAr: [
      "تمييز دالة خارجية وداخلية في تركيب.",
      "تطبيق قاعدة سلسلة وضرب مشتقة داخلية.",
      "اشتقاق sin وcos وe^x وa^x وln x بتراكيبها.",
      "حل اشتقاق ضمني بسيط لعلاقة دائرة.",
      "نمذجة نمو أسي واهتزاز بمشتقاتهما.",
    ],
    objectivesEn: [
      "Identify outer and inner functions in composition.",
      "Apply chain rule multiplying inner derivative.",
      "Differentiate sin, cos, e^x, a^x, ln x in compositions.",
      "Solve simple implicit differentiation for circle relation.",
      "Model exponential growth and oscillation by derivatives.",
    ],
    explanationAr: [
      "تركيب (Composition) دالة داخل دالة: sin(x²) خارجية جيب وداخلية مربع، و(3x+1)⁵ خارجية قوة وداخلية خطية. قاعدة سلسلة (Chain Rule): مشتقة خارجية عند داخلية × مشتقة داخلية. نسيان عامل داخلي أشهر خطأ اشتقاق.",
      "مشتقات أساسية بالراديان: sin x مشتقتها cos x، وcos x مشتقتها −sin x، وe^x مشتقتها نفسها خاصية نمو يتناسب مع حجم، وa^x مشتقتها a^x ln a، وln x مشتقتها 1/x لموجب x. مع سلسلة: e^(3x) مشتقتها 3e^(3x)، وln(x²+1) مشتقتها 2x/(x²+1).",
      "اشتقاق ضمني (Implicit Differentiation) علاقة لا تحل y صراحة كx²+y²=25: اشتق طرفين مع y دالة x بسلسلة، 2x+2y y'=0 فy'=−x/y ميل دائرة. منحنيات ومعدلات مرتبطة تعتمد عليه.",
      "نمو أسي P'=kP حلوله أسية، واهتزاز y=sin(ωt) سرعته ωcos(ωt) وتسارعه −ω²y. مشتقات عائلات لغة نماذج طبيعة وهندسة واقتصاد.",
    ],
    explanationEn: [
      "Composition is function inside function: sin(x²) outer sine inner square; (3x+1)⁵ outer power inner linear. Chain rule: outer derivative at inner times inner derivative. Forgetting inner factor is the most famous differentiation error.",
      "Basic derivatives in radians: sin x derivative cos x; cos x derivative −sin x; e^x derivative itself, growth proportional to size; a^x derivative a^x ln a; ln x derivative 1/x for positive x. With chain: e^(3x) derivative 3e^(3x); ln(x²+1) derivative 2x/(x²+1).",
      "Implicit differentiation for relation not solving y explicitly like x²+y²=25: differentiate both sides with y as function of x by chain, 2x+2y y'=0 so y'=−x/y circle slope. Curves and related rates depend on it.",
      "Exponential growth P'=kP solutions exponential; oscillation y=sin(ωt) velocity ωcos(ωt), acceleration −ω²y. Family derivatives are language of nature, engineering, economics models.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "دالة (3x+1)² خارجية مربع وداخلية 3x+1. مشتقتها 2(3x+1)×3=6(3x+1)، وعند x=1 تساوي 24. تحقق عددي بخارج قسمة.",
            "شرح سطرًا سطرًا: (1) f تركيب قوة وخطية. (2) fp صيغة سلسلة: خارجية 2(3x+1) في داخلية 3. (3) نطبع عند 1. (4) خارج قسمة صغير يتحقق عدديًا. لو نسيت عامل 3 لحصلت 8 لا 24.",
            "جرّب (5x−2)³ ذهنيًا: 3(5x−2)²×5، وحدد خارجية وداخلية قبل حساب.",
          ],
          en: [
            "Function (3x+1)² outer square inner 3x+1. Derivative 2(3x+1)×3=6(3x+1); at x=1 equals 24. Numeric quotient verification.",
            "Line by line: (1) f composition power and linear. (2) fp chain formula: outer 2(3x+1) times inner 3. (3) print at 1. (4) small quotient verifies numerically. Forgetting factor 3 gives 8 not 24.",
            "Try (5x−2)³ mentally: 3(5x−2)²×5, identifying outer and inner before computing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def f(x):\n    return (3*x + 1) ** 2\ndef fp(x):\n    return 6 * (3*x + 1)\nh = 0.0001\nprint(fp(1), round((f(1+h)-f(1))/h, 3))",
          explanation: {
            ar: "قاعدة سلسلة قوة خطية وتحقق عددي.",
            en: "Chain rule linear power with numeric check.",
          },
          expectedOutput: "24 24.001",
        },
      },
      {
        title: {
          ar: "أسية ولوغاريتمية بتراكيب",
          en: "Exponential and logarithmic compositions",
        },
        paragraphs: {
          ar: [
            "نمو بكتيريا P=100e^(0.3t) معدلها 30e^(0.3t) يتناسب وحجمها، وزمن مضاعفة ln2/0.3. اضمحلال إشعاعي إشارة سالبة ونصف عمر. ln(قيمة) مشتقتها نسبية: مشتقة ln P هي P'/P معدل نمو نسبي.",
            "a^x تحويل e^(x ln a) يفسر عامل ln a؛ قاعدة e طبيعية لأن عاملها واحد.",
          ],
          en: [
            "Bacteria P=100e^(0.3t) rate 30e^(0.3t) proportional to size; doubling time ln2/0.3. Radioactive decay negative sign and half-life. Derivative of ln P is P'/P relative growth rate.",
            "A^x as e^(x ln a) explains ln a factor; base e natural because factor one.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import math\nfor t in [0,2,4]:\n    print(t, round(100*math.exp(0.3*t),1), round(30*math.exp(0.3*t),1))\nprint("doubling", round(math.log(2)/0.3,2))',
          explanation: {
            ar: "نمو أسي ومعدله وزمن مضاعفة.",
            en: "Exponential growth, rate, doubling time.",
          },
          expectedOutput:
            "0 100.0 30.0\n2 182.2 54.7\n4 332.0 99.6\ndoubling 2.31",
        },
      },
      {
        title: {
          ar: "مثلثية واهتزاز",
          en: "Trigonometric oscillation",
        },
        paragraphs: {
          ar: [
            "موضع نابض y=2sin(3t): سرعة 6cos(3t) وتسارع −18sin(3t)=−9y. طور وسعة وتردد زاوي يقرأ من صيغة، ومشتقات بسلسلة عامل تردد كل مرة. راديان شرط صيغ.",
            "tan x مشتقتها sec²x بقسمة جيب على جيب تمام، وتنفجر عند تقاربات.",
          ],
          en: [
            "Spring position y=2sin(3t): velocity 6cos(3t), acceleration −18sin(3t)=−9y. Phase, amplitude, angular frequency read from formula; derivatives chain frequency factor each time. Radians required for formulas.",
            "Tan x derivative sec²x by sine over cosine quotient, exploding at asymptotes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nfor t in [0, 0.5, 1]:\n    print(t, round(2*math.sin(3*t),3), round(6*math.cos(3*t),3))",
          explanation: {
            ar: "موضع وسرعة اهتزاز توافقي.",
            en: "Harmonic oscillation position and velocity.",
          },
          expectedOutput: "0 0.0 6.0\n0.5 1.995 0.424\n1 0.282 -5.94",
        },
      },
      {
        title: {
          ar: "اشتقاق ضمني وميل دائرة",
          en: "Implicit differentiation and circle slope",
        },
        paragraphs: {
          ar: [
            "دائرة x²+y²=25 عند (3,4) ميل مماس −3/4 عمودي على نصف قطر ميله 4/3. اشتقاق ضمني بلا حل y=√(25−x²) ونصف دائرة فقط. عند (5,0) مماس عمودي ومشتقة غير منتهية.",
            "معدلات مرتبطة: سلم منزلق وبالون منتفخ يشتق علاقة هندسية زمنيًا بسلسلة.",
          ],
          en: [
            "Circle x²+y²=25 at (3,4) tangent slope −3/4 perpendicular to radius slope 4/3. Implicit differentiation without solving y=sqrt(25−x²) half-circle only. At (5,0) vertical tangent, derivative non-finite.",
            "Related rates: sliding ladder and inflating balloon differentiate geometric relation in time by chain.",
          ],
        },
        code: {
          language: "python",
          snippet: 'x, y = 3, 4\nprint("tangent slope:", -x/y)',
          explanation: {
            ar: "ميل مماس دائرة باشتقاق ضمني.",
            en: "Circle tangent slope by implicit differentiation.",
          },
          expectedOutput: "tangent slope: -0.75",
        },
        table: {
          title: {
            ar: "قرار: خارجية وداخلية؟",
            en: "Decision: outer and inner?",
          },
          headers: {
            ar: ["الدالة", "خارجية", "داخلية ومشتقتها"],
            en: ["Function", "Outer", "Inner and derivative"],
          },
          rows: [
            {
              cellsAr: ["sin(x²)", "جيب", "x² ومشتقة 2x"],
              cellsEn: ["sin(x²)", "Sine", "x² derivative 2x"],
            },
            {
              cellsAr: ["e^(3x)", "أسية e", "3x ومشتقة 3"],
              cellsEn: ["e^(3x)", "Exponential e", "3x derivative 3"],
            },
            {
              cellsAr: ["ln(x²+1)", "لوغاريتم", "x²+1 ومشتقة 2x"],
              cellsEn: ["ln(x²+1)", "Logarithm", "x²+1 derivative 2x"],
            },
            {
              cellsAr: ["(5x−2)³", "قوة مكعب", "5x−2 ومشتقة 5"],
              cellsEn: ["(5x−2)³", "Cube power", "5x−2 derivative 5"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان مشتقة داخلية",
          en: "Mistake: forgetting inner derivative",
        },
        body: {
          ar: "e^(3x) مشتقتها 3e^(3x) لا e^(3x)؛ سلسلة عاملان دائمًا.",
          en: "e^(3x) derivative 3e^(3x) not e^(3x); chain always two factors.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشتقة cos موجبة sin",
          en: "Mistake: cos derivative positive sin",
        },
        body: {
          ar: "cos تناقص قرب صفر فمشتقتها −sin x بإشارة سالبة.",
          en: "Cos decreases near zero so derivative −sin x negative sign.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ln x مشتقة 1/x لكل x",
          en: "Mistake: ln x derivative 1/x for all x",
        },
        body: {
          ar: "مجال لوغاريتم حقيقي موجب؛ ln|x| صيغة أوسع بمشتقة 1/x لغير صفر.",
          en: "Real logarithm domain positive; ln|x| broader formula derivative 1/x nonzero.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سلسلة مثلثية",
          en: "Exercise: trigonometric chain",
        },
        prompt: {
          ar: "اشتق sin(4x) وcos(x²) وقيم أولى عند صفر.",
          en: "Differentiate sin(4x) and cos(x²); evaluate first at zero.",
        },
        requirements: {
          ar: ["خارجية في داخلية.", "cos إشارة سالبة."],
          en: ["Outer times inner.", "Cos negative sign."],
        },
        hint: {
          ar: "4cos(4x) و−2x sin(x²).",
          en: "4cos(4x) and −2x sin(x²).",
        },
        solution: {
          language: "python",
          code: 'import math\nprint(4*math.cos(0))\nprint("d cos(x^2) = -2x sin(x^2)")',
          explanation: {
            ar: "أولى عند صفر تساوي 4.",
            en: "First at zero equals 4.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نمو أسي",
          en: "Exercise: exponential growth",
        },
        prompt: {
          ar: "P=500e^(0.1t). معدل نمو عند t=0 وزمن مضاعفة؟",
          en: "P=500e^(0.1t). Growth rate at t=0 and doubling time?",
        },
        requirements: {
          ar: ["مشتقة 50e^(0.1t).", "ln2/0.1."],
          en: ["Derivative 50e^(0.1t).", "ln2/0.1."],
        },
        hint: {
          ar: "عند صفر 50 لكل زمن.",
          en: "At zero 50 per time.",
        },
        solution: {
          language: "python",
          code: "import math\nprint(50, round(math.log(2)/0.1,2))",
          explanation: {
            ar: "معدل 50 ومضاعفة نحو 6.93.",
            en: "Rate 50, doubling about 6.93.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سلسلة خارجي عند داخلي في مشتقة داخلي.",
      "sin إلى cos وcos إلى −sin بالراديان.",
      "e^x مشتقتها نفسها وln x إلى 1/x.",
      "ضمني يشتق علاقة بلا حل صريح.",
      "نمو واهتزاز لغة مشتقات عائلات.",
    ],
    takeawaysEn: [
      "Chain: outer at inner times inner derivative.",
      "Sin to cos, cos to −sin in radians.",
      "E^x derivative itself; ln x to 1/x.",
      "Implicit differentiates relation without explicit solve.",
      "Growth and oscillation are family-derivative language.",
    ],
    glossary: [
      {
        term: "Chain rule",
        termAr: "قاعدة سلسلة",
        definition: {
          ar: "مشتقة تركيب خارجية في مشتقة داخلية.",
          en: "Composition derivative outer times inner derivative.",
        },
      },
      {
        term: "Composition",
        termAr: "تركيب دوال",
        definition: {
          ar: "دالة داخل دالة خارجية وداخلية.",
          en: "Function inside function, outer and inner.",
        },
      },
      {
        term: "Implicit differentiation",
        termAr: "اشتقاق ضمني",
        definition: {
          ar: "اشتقاق علاقة مع y دالة x بسلسلة.",
          en: "Differentiating relation with y as function of x by chain.",
        },
      },
      {
        term: "Exponential growth",
        termAr: "نمو أسي",
        definition: {
          ar: "معدل يتناسب مع حجم حالي.",
          en: "Rate proportional to current size.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Chain rule demo\nimport math\ndef f(x): return math.sin(x*x)\ndef fp(x): return 2*x*math.cos(x*x)\nprint(round(fp(1),4))",
    quiz: [
      {
        questionAr: "مشتقة e^(5x)؟",
        questionEn: "Derivative e^(5x)?",
        optionsAr: ["e^(5x)", "5e^(5x)", "5e^x", "e^(5x)/5"],
        optionsEn: ["e^(5x)", "5e^(5x)", "5e^x", "e^(5x)/5"],
        answer: 1,
        explanationAr: "سلسلة عامل داخلي 5.",
        explanationEn: "Chain inner factor 5.",
      },
      {
        questionAr: "مشتقة ln(3x) لx موجب؟",
        questionEn: "Derivative ln(3x), x positive?",
        optionsAr: ["3/x", "1/(3x)", "1/x", "3"],
        optionsEn: ["3/x", "1/(3x)", "1/x", "3"],
        answer: 2,
        explanationAr: "1/(3x)×3=1/x.",
        explanationEn: "1/(3x)×3=1/x.",
      },
      {
        questionAr: "مشتقة cos(2x)؟",
        questionEn: "Derivative cos(2x)?",
        optionsAr: ["2sin(2x)", "−sin(2x)", "2cos(2x)", "−2sin(2x)"],
        optionsEn: ["2sin(2x)", "−sin(2x)", "2cos(2x)", "−2sin(2x)"],
        answer: 3,
        explanationAr: "خارجية −sin وداخلية 2.",
        explanationEn: "Outer −sin, inner 2.",
      },
      {
        questionAr: "دائرة x²+y²=25 عند (4,3) ميل مماس؟",
        questionEn: "Circle x²+y²=25 at (4,3) tangent slope?",
        optionsAr: ["−4/3", "4/3", "−3/4", "0"],
        optionsEn: ["−4/3", "4/3", "−3/4", "0"],
        answer: 0,
        explanationAr: "ضمني y'=−x/y.",
        explanationEn: "Implicit y'=−x/y.",
      },
    ],
  },
  {
    slug: "derivative-applications-optimization",
    titleAr:
      "تطبيقات مشتقة وتحسين (Derivative Applications and Optimization): تزايد وقيم قصوى ومعدلات مرتبطة",
    titleEn:
      "Derivative applications and optimization: monotonicity, extrema, and related rates",
    summaryAr:
      "إشارة مشتقة أولى وثانية، نقاط حرجة وقيم قصوى محلية ومطلقة على فترة، تحسين مقيد بسياق، معدلات مرتبطة، ومشروع وحدة تصميم أمثل.",
    summaryEn:
      "First and second derivative signs, critical points and local/absolute extrema on intervals, context-constrained optimization, related rates, and a unit optimal-design project.",
    duration: "100 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-1",
    prerequisitesAr: [
      "الدرس السابق: قاعدة السلسلة ومشتقات مثلثية وأسية ولوغاريتمية (Chain Rule, Trigonometric, Exponential and Logarithmic Derivatives).",
    ],
    prerequisitesEn: [
      "Previous lesson: Chain rule and trigonometric, exponential, and logarithmic derivatives.",
    ],
    objectivesAr: [
      "ربط إشارة مشتقة بتزايد وتناقص ونقاط حرجة.",
      "تصنيف قيم قصوى باختبار أول وثانٍ وطرفي فترة.",
      "حل تحسين بمتغير مقيد وفحص سياق وطرفين.",
      "حل معدل مرتبط باشتقاق علاقة زمنية.",
      "بناء مشروع تصميم أمثل بتقرير حساسية.",
    ],
    objectivesEn: [
      "Link derivative sign to increase, decrease, critical points.",
      "Classify extrema by first/second tests and interval endpoints.",
      "Solve constrained optimization checking context and endpoints.",
      "Solve related rate by differentiating time relation.",
      "Build optimal-design project with sensitivity report.",
    ],
    explanationAr: [
      "مشتقة موجبة تزايد وسالبة تناقص وصفر أو غير موجودة نقطة حرجة (Critical Point) مرشحة قصوى. اختبار أول تغير إشارة حول حرجة، وثانٍ تقعر: f'' موجبة قاع محلي وسالبة قمة إن f'=0. على فترة مغلقة قصوى مطلقة عند حرجة أو طرف؛ نسيان طرفين خطأ كلاسيكي.",
      "تحسين (Optimization): عرّف هدفًا وقيودًا ومتغيرًا واحدًا بعلاقة قيد، مجالًا واقعيًا، اشتق وساوِ صفرًا، قارن حرجة وطرفين وسياق أعداد صحيحة أو حدود. سياج مستطيل محيط ثابت أمثل مربع، وعلبة حجم بأقل سطح توازن أبعاد.",
      "معدلات مرتبطة (Related Rates): علاقة هندسية/فيزيائية بين متغيرات زمنية تشتق ضمنيًا بسلسلة، تعوض لحظة معروفة بعد اشتقاق لا قبله. بالون كروي حجم ومعدل نصف قطر، سلم منزلق، ظل متحرك.",
      "مشروع وحدة: تصميم علبة أو سياج أو تسعير ربح بقيود واقعية وحساسية معلمات وحدود نموذج. سلّم: نموذج وقيود 25، اشتقاق وحل 30، فحص طرفين وسياق 20، حساسية وتقرير 25.",
    ],
    explanationEn: [
      "Positive derivative increasing, negative decreasing, zero or undefined critical point candidate extremum. First derivative test sign change around critical; second concavity: f'' positive local valley, negative peak if f'=0. On closed interval absolute extrema at critical or endpoints; forgetting endpoints is classic error.",
      "Optimization: define objective, constraints, one variable by constraint relation, realistic domain, differentiate set zero, compare critical, endpoints, context integers or bounds. Fixed-perimeter rectangle optimal square; volume box least surface balances dimensions.",
      "Related rates: geometric/physical relation among time variables differentiated implicitly by chain; substitute known instant after differentiating, not before. Spherical balloon volume and radius rate, sliding ladder, moving shadow.",
      "Unit project: design box, fence, or profit pricing with realistic constraints, parameter sensitivity, model limits. Rubric: model and constraints 25, derivation and solution 30, endpoints/context check 20, sensitivity and report 25.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "ربح P(x)=−x²+10x حيث x وحدات. مشتقة −2x+10 صفر عند x=5، وربح أقصى 25. البرنامج يجد حرجة ويقارن طرفي مجال 0 إلى 10.",
            "شرح سطرًا سطرًا: (1) P دالة ربح تربيعية مقعرة لأسفل. (2) مشتقة −2x+10 وحل صفرها x=5. (3) قيم عند حرجة وطرفين. (4) أكبرها عند حرجة. مشتقة ثانية −2 تؤكد قمة.",
            "غيّر معامل خطي إلى 12 وتوقع أمثل x=6 قبل حساب، ولاحظ حساسية قرار لمعلمة سوق.",
          ],
          en: [
            "Profit P(x)=−x²+10x, x units. Derivative −2x+10 zero at x=5, maximum profit 25. Program finds critical and compares domain endpoints 0 to 10.",
            "Line by line: (1) P concave-down quadratic profit. (2) derivative −2x+10, zero solution x=5. (3) values at critical and endpoints. (4) largest at critical. Second derivative −2 confirms peak.",
            "Change linear coefficient to 12, predict optimum x=6 before computing; note decision sensitivity to market parameter.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def P(x):\n    return -x*x + 10*x\ncritical = 5\nfor x in [0, critical, 10]:\n    print(x, P(x))\nprint("maximum at x=5, profit 25")',
          explanation: {
            ar: "تحسين ربح بنقطة حرجة وطرفين.",
            en: "Profit optimization by critical point and endpoints.",
          },
          expectedOutput: "0 0\n5 25\n10 0\nmaximum at x=5, profit 25",
        },
      },
      {
        title: {
          ar: "سياج أمثل بقيد محيط",
          en: "Optimal fence with perimeter constraint",
        },
        paragraphs: {
          ar: [
            "سياج 40 مترًا مستطيلًا: عرض x وطول 20−x ومساحة x(20−x) مشتقتها 20−2x صفر عند 10، مربع مساحته 100. قيد حول متغيرين لواحد ومجال بين صفر و20 وطرفان مساحة صفر.",
            "جدار جانب يغير قيدًا وأمثل غير مربع؛ نموذج قيود دقيق قبل اشتقاق.",
          ],
          en: [
            "Fence 40 meters rectangle: width x length 20−x area x(20−x) derivative 20−2x zero at 10, square area 100. Constraint turned two variables into one, domain 0 to 20, endpoints area zero.",
            "Wall side changes constraint and optimum non-square; precise constraint model before differentiating.",
          ],
        },
        code: {
          language: "python",
          snippet: "for x in [5,10,15]:\n    print(x, x*(20-x))",
          explanation: {
            ar: "مساحة سياج عند عروض مختلفة.",
            en: "Fence area at different widths.",
          },
          expectedOutput: "5 75\n10 100\n15 75",
        },
      },
      {
        title: {
          ar: "معدل مرتبط: بالون كروي",
          en: "Related rate: spherical balloon",
        },
        paragraphs: {
          ar: [
            "حجم كرة V=4/3πr³ يزيد 100 سم³/ثانية عند r=5: اشتق زمنيًا dV/dt=4πr² dr/dt فيكون dr/dt=100/(100π)=1/π سم/ثانية. تعويض r بعد اشتقاق يحفظ علاقة عامة.",
            "وحدات تتحقق: حجم/زمن على مساحة يعطي طول/زمن.",
          ],
          en: [
            "Sphere volume V=4/3πr³ increases 100 cm³/s at r=5: differentiate in time dV/dt=4πr² dr/dt so dr/dt=100/(100π)=1/π cm/s. Substituting r after differentiating preserves general relation.",
            "Units check: volume/time over area gives length/time.",
          ],
        },
        code: {
          language: "python",
          snippet: "import math\nprint(round(100/(4*math.pi*25),4))",
          explanation: {
            ar: "معدل نصف قطر بالون منتفخ.",
            en: "Inflating balloon radius rate.",
          },
          expectedOutput: "0.3183",
        },
      },
      {
        title: {
          ar: "تقعر ونقطة انعطاف",
          en: "Concavity and inflection point",
        },
        paragraphs: {
          ar: [
            "f'' موجبة تقعر لأعلى وميل متزايد، وسالبة تقعر لأسفل. انعطاف تغير تقعر عند مماس موجود غالبًا، كx³ عند صفر. نمو مبيعات يتسارع ثم يتباطأ انعطافه ذروة معدل نمو لا ذروة مبيعات.",
            "اختبار ثانٍ صامت عند f''=0؛ اختبار أول يحسم.",
          ],
          en: [
            "F'' positive concave up, slope increasing; negative concave down. Inflection changes concavity usually with tangent, like x³ at zero. Sales growth accelerating then slowing inflection is peak growth rate, not peak sales.",
            "Second test silent at f''=0; first test decides.",
          ],
        },
        code: {
          language: "python",
          snippet: "for x in [-2,-1,0,1,2]:\n    print(x, x**3, 6*x)",
          explanation: {
            ar: "قيم وانحناء مكعب حول انعطاف.",
            en: "Cube values and curvature around inflection.",
          },
          expectedOutput: "-2 -8 -12\n-1 -1 -6\n0 0 0\n1 1 6\n2 8 12",
        },
        table: {
          title: {
            ar: "قرار: قصوى بأي فحص؟",
            en: "Decision: extremum by which check?",
          },
          headers: {
            ar: ["الحالة", "الفحص", "تنبيه"],
            en: ["Situation", "Check", "Caution"],
          },
          rows: [
            {
              cellsAr: [
                "حرجة داخل مجال",
                "إشارة أولى أو ثانية",
                "تغير إشارة/تقعر",
              ],
              cellsEn: [
                "Critical inside domain",
                "First sign or second",
                "Sign change/concavity",
              ],
            },
            {
              cellsAr: ["فترة مغلقة مطلقة", "حرجة وطرفان معًا", "لا تنس طرفين"],
              cellsEn: [
                "Closed interval absolute",
                "Critical and endpoints",
                "Do not forget endpoints",
              ],
            },
            {
              cellsAr: [
                "قيد سياقي",
                "مجال واقعي وصحيح",
                "حل رياضي قد يستحيل عمليًا",
              ],
              cellsEn: [
                "Context constraint",
                "Realistic/integer domain",
                "Math solution may be impractical",
              ],
            },
            {
              cellsAr: [
                "معدل مرتبط",
                "اشتق علاقة ثم عوض",
                "تعويض مبكر يجمد متغيرًا",
              ],
              cellsEn: [
                "Related rate",
                "Differentiate relation then substitute",
                "Early substitution freezes variable",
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
          ar: "خطأ: حرجة تعني قصوى حتمًا",
          en: "Mistake: critical means necessarily extremum",
        },
        body: {
          ar: "x³ حرجة صفر انعطاف لا قصوى؛ فحص إشارة أو تقعر واجب.",
          en: "x³ critical zero is inflection not extremum; sign or concavity check required.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان طرفي فترة مغلقة",
          en: "Mistake: forgetting closed interval endpoints",
        },
        body: {
          ar: "قصوى مطلقة قد عند طرف بلا مشتقة صفر؛ قارن كل مرشحين.",
          en: "Absolute extremum may be endpoint without zero derivative; compare all candidates.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعويض لحظة قبل اشتقاق مرتبط",
          en: "Mistake: substituting instant before related differentiation",
        },
        body: {
          ar: "يجمد متغيرًا زمنيًا فيختفي معدله؛ اشتق علاقة عامة أولًا.",
          en: "Freezes time variable so its rate vanishes; differentiate general relation first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: علبة بلا غطاء مبسطة",
          en: "Exercise: simplified open box",
        },
        prompt: {
          ar: "مساحة قاعدة مربعة x² وارتفاع 2 وحجم 2x² بقيد سطح تقريبي تجاهله: أوجد x لحجم 200 واشتق حجمًا بالنسبة x عندها.",
          en: "Square base x² height 2 volume 2x² ignoring surface constraint: find x for volume 200 and derivative there.",
        },
        requirements: {
          ar: ["حل x²=100 موجبًا.", "مشتقة 4x."],
          en: ["Solve x²=100 positive.", "Derivative 4x."],
        },
        hint: {
          ar: "x=10 ومعدل حجم 40 لكل x.",
          en: "x=10, volume rate 40 per x.",
        },
        solution: {
          language: "python",
          code: "import math\nx=math.sqrt(100)\nprint(x, 4*x)",
          explanation: {
            ar: "ضلع 10 ومشتقة حجم 40.",
            en: "Side 10, volume derivative 40.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قصوى على فترة",
          en: "Exercise: extrema on interval",
        },
        prompt: {
          ar: "f(x)=x³−3x على [−2,2]. حرجة وقيم طرفين وقصوى مطلقة؟",
          en: "f(x)=x³−3x on [−2,2]. Critical points, endpoint values, absolute extrema?",
        },
        requirements: {
          ar: ["مشتقة 3x²−3.", "قارن −2 و−1 و1 و2."],
          en: ["Derivative 3x²−3.", "Compare −2,−1,1,2."],
        },
        hint: {
          ar: "حرجة ±1.",
          en: "Critical ±1.",
        },
        solution: {
          language: "python",
          code: "def f(x): return x**3-3*x\nfor x in [-2,-1,1,2]: print(x,f(x))",
          explanation: {
            ar: "قصوى مطلقة 2 عند −1 و2، ودنيا −2 عند 1 و−2.",
            en: "Absolute max 2 at −1 and 2; min −2 at 1 and −2.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إشارة مشتقة تزايد وتناقص.",
      "حرجة مرشحة لا قصوى مضمونة.",
      "فترة مغلقة حرجة وطرفان.",
      "تحسين هدف وقيد ومجال وسياق.",
      "معدل مرتبط اشتق ثم عوض.",
    ],
    takeawaysEn: [
      "Derivative sign: increase and decrease.",
      "Critical is candidate, not guaranteed extremum.",
      "Closed interval: critical and endpoints.",
      "Optimization: objective, constraint, domain, context.",
      "Related rates: differentiate, then substitute.",
    ],
    glossary: [
      {
        term: "Critical point",
        termAr: "نقطة حرجة",
        definition: {
          ar: "مشتقة صفر أو غير موجودة داخل مجال.",
          en: "Derivative zero or undefined inside domain.",
        },
      },
      {
        term: "Local / absolute extremum",
        termAr: "قيمة قصوى محلية / مطلقة",
        definition: {
          ar: "أكبر أو أصغر قرب نقطة أو على كل مجال.",
          en: "Largest/smallest near point or over whole domain.",
        },
      },
      {
        term: "Concavity",
        termAr: "تقعر",
        definition: {
          ar: "انحناء منحنى لأعلى أو لأسفل بمشتقة ثانية.",
          en: "Curve bending up or down by second derivative.",
        },
      },
      {
        term: "Related rates",
        termAr: "معدلات مرتبطة",
        definition: {
          ar: "معدلات زمنية تربطها علاقة تشتق ضمنيًا.",
          en: "Time rates linked by relation differentiated implicitly.",
        },
      },
      {
        term: "Optimization",
        termAr: "تحسين",
        definition: {
          ar: "اختيار أفضل قيمة هدف تحت قيود.",
          en: "Choosing best objective value under constraints.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Optimization demo: fence area\nfor x in range(0,21,5):\n    print(x, x*(20-x))",
    quiz: [
      {
        questionAr: "f' موجبة على فترة تعني؟",
        questionEn: "F' positive on interval means?",
        optionsAr: [
          "دالة موجبة حتمًا",
          "تقعر لأعلى حتمًا",
          "دالة متزايدة هناك",
          "قصوى عند كل نقطة",
        ],
        optionsEn: [
          "Function necessarily positive",
          "Necessarily concave up",
          "Function increasing there",
          "Extremum at every point",
        ],
        answer: 2,
        explanationAr: "ميل موجب صعود منحنى.",
        explanationEn: "Positive slope is curve rising.",
      },
      {
        questionAr: "حرجة f'=0 وf'' سالبة. تصنيف؟",
        questionEn: "Critical f'=0, f'' negative. Classification?",
        optionsAr: ["قاع محلي", "انعطاف حتمًا", "طرف فترة", "قمة محلية"],
        optionsEn: [
          "Local valley",
          "Necessarily inflection",
          "Interval endpoint",
          "Local peak",
        ],
        answer: 3,
        explanationAr: "تقعر لأسفل عند حرجة قمة.",
        explanationEn: "Concave down at critical is peak.",
      },
      {
        questionAr: "قصوى مطلقة على مغلقة تبحث عند؟",
        questionEn: "Absolute extrema on closed interval searched at?",
        optionsAr: [
          "نقاط حرجة وطرفين",
          "حرجة فقط",
          "طرفين فقط",
          "أصفار دالة فقط",
        ],
        optionsEn: [
          "Critical points and endpoints",
          "Critical only",
          "Endpoints only",
          "Function zeros only",
        ],
        answer: 0,
        explanationAr: "مرشحون كلهم يقارنون.",
        explanationEn: "All candidates compared.",
      },
      {
        questionAr: "معدل مرتبط تعويض لحظة يكون؟",
        questionEn: "Related-rate instant substitution occurs?",
        optionsAr: [
          "قبل اشتقاق دائمًا",
          "بعد اشتقاق علاقة عامة",
          "لا تعويض أبدًا",
          "قبل تعريف متغيرات",
        ],
        optionsEn: [
          "Always before differentiating",
          "After differentiating general relation",
          "Never substitute",
          "Before defining variables",
        ],
        answer: 1,
        explanationAr: "تعويض مبكر يجمد متغيرًا زمنيًا.",
        explanationEn: "Early substitution freezes time variable.",
      },
    ],
  },
];
