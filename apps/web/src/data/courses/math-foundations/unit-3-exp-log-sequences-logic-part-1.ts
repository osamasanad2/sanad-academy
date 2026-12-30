import type { CourseLesson } from "@/data/course-types";

/** الأساسيات الرياضية — الوحدة 3 (الأسس واللوغاريتمات والمتتاليات والمنطق والمجموعات)، الجزء 1. */
export const mathFoundationsUnit3LessonsPart1: CourseLesson[] = [
  {
    slug: "exponential-functions-growth-decay",
    titleAr:
      "الدوال الأسية والنمو والاضمحلال (Exponential Functions, Growth and Decay): ضرب متكرر في الزمن",
    titleEn:
      "Exponential functions, growth and decay: repeated multiplication over time",
    summaryAr:
      "تعرّف الدالة الأسية (Exponential Function) أساسها وعامل نموها، وتميز النمو الأسي (Exponential Growth) من الاضمحلال (Decay) ومن النمو الخطي، وتحل مسائل فائدة مركبة ونصف عمر، وهي لغة النمو والاحتمالات والشبكات العصبية.",
    summaryEn:
      "Define the exponential function, its base and growth factor, distinguish exponential growth and decay from linear growth, and solve compound-interest and half-life problems — the language of growth, probability, and neural networks.",
    duration: "85 دقيقة",
    source: "https://www.khanacademy.org/math/algebra2",
    prerequisitesAr: [
      "الدروس السابقة: الأسس وقوانينها والدوال ورسومها.",
      "النسب المئوية وعامل الزيادة 1 + r.",
    ],
    prerequisitesEn: [
      "Previous lessons: exponents and their laws, functions and graphs.",
      "Percent and the growth factor 1 + r.",
    ],
    objectivesAr: [
      "تمييز الدالة الأسية f(x) = a·bˣ وتفسير a قيمة بداية وb عامل نمو.",
      "التمييز بين نمو أسي واضمحلال وخطي من جدول ورسم وقاعدة.",
      "بناء نموذج نمو بنسبة مئوية: عامل 1 + r أو اضمحلال 1 − r.",
      "حساب فائدة مركبة (Compound Interest) ونصف عمر (Half-Life).",
      "قراءة رسم أسي: خط تقارب أفقي ومجال ومدى.",
    ],
    objectivesEn: [
      "Recognize the exponential f(x) = a·bˣ and interpret a as starting value and b as growth factor.",
      "Distinguish exponential growth, decay, and linear growth from table, graph, and rule.",
      "Build a percent-growth model: factor 1 + r, or decay 1 − r.",
      "Compute compound interest and half-life quantities.",
      "Read an exponential graph: horizontal asymptote, domain, and range.",
    ],
    explanationAr: [
      "الدالة الأسية (Exponential Function) صورتها f(x) = a·bˣ حيث المتغير في الأس لا الأساس: a قيمة البداية عند x = 0، وb الأساس (Base) عامل النمو (Growth Factor) الذي تُضرب فيه القيمة كل خطوة. b أكبر من 1 نمو، وبين 0 و1 اضمحلال. الفرق عن الخطية: الخطية تضيف ثابتًا كل خطوة، والأسية تضرب في ثابت.",
      "النمو بنسبة r كل فترة عاملها 1 + r: نمو 5% سنويًا يعني ضربًا في 1.05 كل سنة، فبعد t سنة القيمة a(1.05)ᵗ. والاضمحلال بنسبة r عاملها 1 − r: فقدان 20% يعني ضربًا في 0.8. الفائدة المركبة (Compound Interest) نمو أسي لأن الفائدة نفسها تكسب فائدة.",
      "رسم النمو الأسي يصعد متسارعًا ويقترب من محور x يسارًا دون لمسه: خط تقارب أفقي (Horizontal Asymptote) y = 0 إن لا إزاحة. المجال كل الحقيقي والمدى موجب إن a موجبة. الاضمحلال ينعكس: يهبط متباطئًا نحو الصفر ولا يصله، كنصف عمر (Half-Life) مادة مشعة يتنصّف كل فترة ثابتة.",
      "قاعدة ذهنية: النمو الأسي يبدو بطيئًا ثم ينفجر. مضاعفة كل يوم من 1 تصل بعد 30 يومًا إلى أكثر من مليار. هذا سبب قوة الفائدة المركبة وانتشار العدوى ونمو البيانات، وسبب حذر النماذج من إسقاط أسي طويل بلا حدود واقعية.",
    ],
    explanationEn: [
      "An exponential function has form f(x) = a·bˣ with the variable in the exponent, not the base: a is the starting value at x = 0, b the base or growth factor multiplying the value each step. b above 1 is growth; between 0 and 1, decay. Versus linear: linear adds a constant each step; exponential multiplies by a constant.",
      "Growth at rate r per period has factor 1 + r: 5% yearly growth multiplies by 1.05 each year, so after t years value is a(1.05)ᵗ. Decay at rate r has factor 1 − r: losing 20% multiplies by 0.8. Compound interest is exponential growth because interest itself earns interest.",
      "An exponential growth graph climbs accelerating and approaches the x-axis leftward without touching: horizontal asymptote y = 0 without shift. Domain is all reals; range positive if a is positive. Decay mirrors it: falling ever slower toward zero, never reaching, like a radioactive half-life halving every fixed period.",
      "Mental rule: exponential growth looks slow, then explodes. Doubling daily from 1 passes a billion in 30 days. This is the power of compound interest, infection spread, and data growth — and why models distrust long exponential projections without real limits.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نقارن نموًا خطيًا وأسيًا يبدآن من القيمة نفسها.",
            "(1) السطر الأول يعرّف نموًا خطيًا يضيف 10 كل خطوة بدءًا من 100. (2) السطر الثاني يعرّف نموًا أسيًا يضرب في 1.1 كل خطوة من البداية نفسها. (3) السطر الثالث يطبع القيمتين بعد 10 خطوات: الخطي 200 والأسي نحو 259. جرّب 30 خطوة وسترى الفجوة تتسع بعنف.",
          ],
          en: [
            "Compare linear and exponential growth starting from the same value.",
            "(1) Line one defines linear growth adding 10 each step from 100. (2) Line two defines exponential growth multiplying by 1.1 each step from the same start. (3) Line three prints both after 10 steps: linear 200, exponential about 259. Try 30 steps and the gap widens violently.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def linear(t):\n    return 100 + 10 * t\ndef expo(t):\n    return 100 * 1.1 ** t\nprint(linear(10), round(expo(10), 1))",
          explanation: {
            ar: "نمو خطي مقابل أسي بعد عشر خطوات.",
            en: "Linear versus exponential growth after ten steps.",
          },
          expectedOutput: "200 259.4",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عامل النمو من النسبة مباشرة",
            en: "Tip: growth factor directly from the rate",
          },
          body: {
            ar: "نمو 7% عامل 1.07 واضمحلال 7% عامل 0.93؛ اكتب العامل قبل النموذج.",
            en: "7% growth is factor 1.07 and 7% decay is 0.93; write the factor before the model.",
          },
        },
      },
      {
        title: {
          ar: "فائدة مركبة ونصف عمر",
          en: "Compound interest and half-life",
        },
        paragraphs: {
          ar: [
            "مثال محلول: 1000 بفائدة مركبة 6% سنويًا لعشر سنوات: 1000×1.06¹⁰ ≈ 1790.85. الفائدة البسيطة كانت ستعطي 1600 فقط؛ الفرق فائدة على فائدة. ومثال اضمحلال: مادة 80 غرامًا نصف عمرها 5 سنوات، بعد 15 سنة ثلاثة أنصاف: 80×(1/2)³ = 10 غرامات.",
            "زمن المضاعفة تقريبًا 70 مقسومة على نسبة النمو: نمو 7% يضاعف في نحو 10 سنوات. قاعدة سريعة للتحقق من أي نموذج نمو.",
          ],
          en: [
            "Worked example: 1000 at 6% compound interest for ten years: 1000×1.06¹⁰ ≈ 1790.85. Simple interest would give only 1600; the difference is interest on interest. Decay example: 80 grams with half-life 5 years; after 15 years, three halvings: 80×(1/2)³ = 10 grams.",
            "Doubling time is roughly 70 divided by the growth percent: 7% growth doubles in about 10 years. A quick check for any growth model.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "print(round(1000 * 1.06 ** 10, 2))  # فائدة مركبة\nprint(80 * 0.5 ** 3)                # ثلاثة أنصاف عمر",
          explanation: {
            ar: "فائدة مركبة واضمحلال نصف عمر.",
            en: "Compound interest and half-life decay.",
          },
          expectedOutput: "1790.85\n10.0",
        },
        table: {
          title: {
            ar: "قرار: خطي أم أسي؟",
            en: "Decision: linear or exponential?",
          },
          headers: {
            ar: ["الملاحظة في جدول", "النوع", "مثال"],
            en: ["Table observation", "Type", "Example"],
          },
          rows: [
            {
              cellsAr: ["فروق ثابتة", "خطي", "100، 110، 120"],
              cellsEn: ["Constant differences", "Linear", "100, 110, 120"],
            },
            {
              cellsAr: ["نسب ثابتة أكبر من 1", "نمو أسي", "100، 110، 121"],
              cellsEn: [
                "Constant ratios above 1",
                "Exponential growth",
                "100, 110, 121",
              ],
            },
            {
              cellsAr: ["نسب ثابتة أصغر من 1", "اضمحلال أسي", "80، 40، 20"],
              cellsEn: [
                "Constant ratios below 1",
                "Exponential decay",
                "80, 40, 20",
              ],
            },
            {
              cellsAr: ["فروق تتضاعف", "أسي غالبًا", "فروق 10، 20، 40"],
              cellsEn: [
                "Differences doubling",
                "Usually exponential",
                "Differences 10, 20, 40",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الأساس سالب أو واحد ليس أسيًا نموذجيًا",
            en: "Warning: a negative base or base one is not a standard exponential",
          },
          body: {
            ar: "الأساس في نماذج النمو موجب لا يساوي 1؛ غير ذلك رسم متذبذب أو ثابت.",
            en: "Growth-model bases are positive and not 1; otherwise the graph oscillates or is constant.",
          },
        },
      },
      {
        title: {
          ar: "الأسية في بيانات وتعلم آلة",
          en: "Exponentials in data and machine learning",
        },
        paragraphs: {
          ar: [
            "دالة سيغمويد (Sigmoid) في الشبكات العصبية مبنية على eˣ تضغط أي عدد بين 0 و1 احتمالًا، ودالة سوفت ماكس (Softmax) أسية التطبيع. فهم النمو والاضمحلال الأسي يجعل هذه الدوال قراءة مفهومة لا رموزًا غامضة. ومعدل تعلم يضمحل أسيًا كل حقبة تدريب نمط شائع.",
            "العدد e ≈ 2.718 أساس النمو الطبيعي المستمر؛ سيظهر مع اللوغاريتم الطبيعي في الدرس التالي.",
          ],
          en: [
            "The sigmoid function in neural networks is built on eˣ, squashing any number between 0 and 1 as a probability; softmax is exponential normalization. Understanding exponential growth and decay makes these functions readable, not mysterious symbols. A learning rate decaying exponentially each training epoch is a common pattern.",
            "The number e ≈ 2.718 is the base of natural continuous growth; it appears with the natural logarithm next lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\ndef sigmoid(x):\n    return 1 / (1 + math.exp(-x))\nprint(round(sigmoid(0), 3), round(sigmoid(2), 3), round(sigmoid(-2), 3))",
          explanation: {
            ar: "سيغمويد مبنية على الأسية الطبيعية.",
            en: "Sigmoid built on the natural exponential.",
          },
          expectedOutput: "0.5 0.881 0.119",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا إسقاط أسي بلا حدود",
            en: "Note: no unbounded exponential projection",
          },
          body: {
            ar: "النمو الواقعي يصطدم بسعة وموارد؛ النموذج الأسي صالح محليًا غالبًا.",
            en: "Real growth hits capacity and resources; exponential models are usually locally valid.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع النسبة بدل ضرب عاملها",
          en: "Mistake: adding the rate instead of multiplying its factor",
        },
        body: {
          ar: "نمو 5% ثلاث سنوات ضرب في 1.05³ لا جمع 15% ببساطة.",
          en: "5% growth for three years multiplies by 1.05³, not simply adding 15%.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين الأساس والأس",
          en: "Mistake: confusing base and exponent",
        },
        body: {
          ar: "في 2ˣ المتغير أس والأساس 2 ثابت؛ عكس x² تمامًا.",
          en: "In 2ˣ the variable is the exponent and base 2 is fixed; exactly opposite x².",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اضمحلال يصل الصفر في زمن منتهٍ",
          en: "Mistake: decay reaching zero in finite time",
        },
        body: {
          ar: "التنصيف المتكرر يقترب من الصفر ولا يبلغه رياضيًا.",
          en: "Repeated halving approaches zero without mathematically reaching it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نمو سكان",
          en: "Exercise: population growth",
        },
        prompt: {
          ar: "مدينة 50000 تنمو 3% سنويًا. ما عددها بعد 8 سنوات؟ وما عامل النمو؟",
          en: "A city of 50000 grows 3% yearly. Its population after 8 years? The growth factor?",
        },
        requirements: {
          ar: ["عامل 1.03 وأس 8.", "تقريب لعدد صحيح أشخاص."],
          en: ["Factor 1.03, exponent 8.", "Round to whole people."],
        },
        hint: {
          ar: "50000×1.03⁸.",
          en: "50000×1.03⁸.",
        },
        solution: {
          language: "python",
          code: "print(round(50000 * 1.03 ** 8))",
          explanation: {
            ar: "نحو 63339 نسمة.",
            en: "About 63339 people.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اضمحلال دواء",
          en: "Exercise: drug decay",
        },
        prompt: {
          ar: "جرعة 200 ملغ تتنصّف كل 4 ساعات. كم يتبقى بعد 12 ساعة؟ وبعد 20؟",
          en: "A 200 mg dose halves every 4 hours. How much remains after 12 hours? After 20?",
        },
        requirements: {
          ar: ["عدد الأنصاف: 3 ثم 5.", "ضرب في قوى النصف."],
          en: ["Halvings: 3, then 5.", "Multiply by powers of one half."],
        },
        hint: {
          ar: "200×(1/2)³.",
          en: "200×(1/2)³.",
        },
        solution: {
          language: "python",
          code: "print(200 * 0.5 ** 3, 200 * 0.5 ** 5)",
          explanation: {
            ar: "25 ملغ بعد 12 ساعة و6.25 بعد 20.",
            en: "25 mg after 12 hours, 6.25 after 20.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأسي a·bˣ: بداية a وعامل نمو b والمتغير في الأس.",
      "الخطي يضيف ثابتًا والأسي يضرب في ثابت كل خطوة.",
      "نمو r عامل 1 + r واضمحلال r عامل 1 − r.",
      "رسم الأسي خط تقاربه الأفقي محور x بلا إزاحة.",
      "زمن المضاعفة تقريبًا 70 على نسبة النمو.",
    ],
    takeawaysEn: [
      "Exponential a·bˣ: start a, growth factor b, variable in the exponent.",
      "Linear adds a constant each step; exponential multiplies by one.",
      "Growth r has factor 1 + r; decay r has factor 1 − r.",
      "An exponential graph's horizontal asymptote is the x-axis without shift.",
      "Doubling time is roughly 70 over the growth percent.",
    ],
    glossary: [
      {
        term: "Exponential function",
        termAr: "دالة أسية",
        definition: {
          ar: "دالة صورتها a·bˣ المتغير فيها في الأس.",
          en: "A function of form a·bˣ with variable in the exponent.",
        },
      },
      {
        term: "Growth factor",
        termAr: "عامل نمو",
        definition: {
          ar: "العدد المضروب فيه كل فترة، 1 + r للنمو.",
          en: "The number multiplied each period, 1 + r for growth.",
        },
      },
      {
        term: "Exponential decay",
        termAr: "اضمحلال أسي",
        definition: {
          ar: "تناقص بضرب متكرر في عامل أصغر من 1.",
          en: "Decrease by repeated multiplication by a factor below 1.",
        },
      },
      {
        term: "Half-life",
        termAr: "نصف عمر",
        definition: {
          ar: "زمن تنصّف كمية مضمحلة.",
          en: "Time for a decaying quantity to halve.",
        },
      },
      {
        term: "Horizontal asymptote",
        termAr: "خط تقارب أفقي",
        definition: {
          ar: "خط يقترب منه الرسم دون لمسه غالبًا.",
          en: "A line the graph approaches, usually without touching.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print([round(100 * 1.1 ** t, 1) for t in range(6)])\nprint([80 * 0.5 ** t for t in range(5)])",
    quiz: [
      {
        questionAr: "في f(x) = 200·0.9ˣ ما البداية ونوع التغير؟",
        questionEn: "In f(x) = 200·0.9ˣ, start and change type?",
        optionsAr: [
          "بداية 0.9 ونمو",
          "بداية 200 ونمو 90%",
          "بداية 200 واضمحلال 10% كل خطوة",
          "بداية 200 واضمحلال 90%",
        ],
        optionsEn: [
          "Start 0.9, growth",
          "Start 200, growth 90%",
          "Start 200, decay 10% each step",
          "Start 200, decay 90%",
        ],
        answer: 2,
        explanationAr: "العامل 0.9 يعني بقاء 90% وفقدان 10%.",
        explanationEn: "Factor 0.9 means keeping 90%, losing 10%.",
      },
      {
        questionAr: "1000 بفائدة مركبة 10% سنتين تصبح؟",
        questionEn: "1000 at 10% compound interest for two years becomes?",
        optionsAr: ["1200", "1100", "1020", "1210"],
        optionsEn: ["1200", "1100", "1020", "1210"],
        answer: 3,
        explanationAr: "1000×1.1² = 1210؛ الثانية فائدة على فائدة.",
        explanationEn:
          "1000×1.1² = 1210; second year earns interest on interest.",
      },
      {
        questionAr: "جدول قيم: 5، 15، 45، 135. النوع؟",
        questionEn: "Table values: 5, 15, 45, 135. Type?",
        optionsAr: ["نمو أسي عامل 3", "خطي فرق 10", "اضمحلال", "تربيعي"],
        optionsEn: [
          "Exponential growth, factor 3",
          "Linear, difference 10",
          "Decay",
          "Quadratic",
        ],
        answer: 0,
        explanationAr: "كل قيمة ثلاثة أضعاف سابقتها: نسبة ثابتة.",
        explanationEn: "Each value triples the previous: constant ratio.",
      },
      {
        questionAr: "مادة نصف عمرها 3 سنوات بدأت 64. بعد 9 سنوات؟",
        questionEn: "Half-life 3 years, starting 64. After 9 years?",
        optionsAr: ["16", "8", "4", "21.3"],
        optionsEn: ["16", "8", "4", "21.3"],
        answer: 1,
        explanationAr: "ثلاثة أنصاف: 64 إلى 32 إلى 16 إلى 8.",
        explanationEn: "Three halvings: 64 to 32 to 16 to 8.",
      },
    ],
  },
  {
    slug: "logarithms-inverse-rules",
    titleAr:
      "اللوغاريتمات وقوانينها (Logarithms and Their Rules): سؤال الأس العكسي",
    titleEn: "Logarithms and their rules: the inverse exponent question",
    summaryAr:
      "تعرّف اللوغاريتم (Logarithm) عكسًا للدالة الأسية، وتطبق قوانينه في الضرب والقسمة والقوة، وتحل معادلات أسية ولوغاريتمية، وتقرأ مقاييس لوغاريتمية في البيانات والخسارة.",
    summaryEn:
      "Define the logarithm as the exponential's inverse, apply its product, quotient, and power rules, solve exponential and logarithmic equations, and read logarithmic scales in data and loss.",
    duration: "85 دقيقة",
    source: "https://www.khanacademy.org/math/algebra2",
    prerequisitesAr: [
      "الدرس السابق: الدوال الأسية والنمو والاضمحلال، وقبله قوانين الأسس.",
      "حل معادلات والتحقق بالمجال.",
    ],
    prerequisitesEn: [
      "Previous lesson: exponential functions, growth and decay; before it, exponent laws.",
      "Solving equations and checking domains.",
    ],
    objectivesAr: [
      "تعريف log_b(x) أسًا يجب رفع b إليه للحصول على x والتحويل بين الصورتين.",
      "حساب لوغاريتمات أساسية واللوغاريتم الطبيعي ln والعشري log.",
      "تطبيق قوانين الضرب والقسمة والقوة للوغاريتمات.",
      "حل معادلة أسية بأخذ لوغاريتم الطرفين ومعادلة لوغاريتمية بالتعريف.",
      "تفسير مقياس لوغاريتمي في رتبة مقدار وخسارة وانتروبيا.",
    ],
    objectivesEn: [
      "Define log_b(x) as the exponent b must be raised to for x, converting between forms.",
      "Compute basic logarithms, natural ln, and common log.",
      "Apply logarithm product, quotient, and power rules.",
      "Solve an exponential equation by taking logarithms and a logarithmic one by definition.",
      "Interpret logarithmic scales in order of magnitude, loss, and entropy.",
    ],
    explanationAr: [
      "اللوغاريتم (Logarithm) سؤال عكسي: log₂(8) يسأل «2 مرفوعة لأي أس تعطي 8؟» والجواب 3. التعريف: log_b(x) = y يعني bʸ = x، بشرط b موجب لا يساوي 1 وx موجب. اللوغاريتم والأسية عكسيتان: log_b(bˣ) = x وb^(log_b x) = x.",
      "أساسان مشهوران: اللوغاريتم العشري log أساسه 10 يقيس رتبة المقدار (Order of Magnitude): log(1000) = 3. والطبيعي ln أساسه e ≈ 2.718 رفيق النمو المستمر والتفاضل. في Python: math.log10 وmath.log للطبيعي، وانتبه أن log في الرياضيات المدرسية عشري وفي البرمجة والتعلم الآلي طبيعي غالبًا.",
      "قوانين اللوغاريتمات صورة قوانين الأسس: log(xy) = log x + log y لأن جمع الأسس يقابل ضرب القوى، وlog(x/y) = log x − log y، وlog(xⁿ) = n·log x. لا قانون بسيطًا لـlog(x + y)؛ اللوغاريتم لا يوزّع على الجمع، وهو خطأ كلاسيكي.",
      "حل معادلة أسية: 2ˣ = 50 لا حل صحيحًا، خذ لوغاريتم الطرفين: x·log 2 = log 50 فـx = log 50 / log 2 ≈ 5.64. وحل لوغاريتمية بالتعريف: log₃(x) = 4 يعني x = 3⁴ = 81 مع فحص موجبية المدخل. زمن مضاعفة مال بفائدة سؤال لوغاريتمي بطبيعته.",
    ],
    explanationEn: [
      "A logarithm is an inverse question: log₂(8) asks '2 raised to what exponent gives 8?' Answer 3. Definition: log_b(x) = y means bʸ = x, with b positive, not 1, and x positive. Logarithm and exponential are inverses: log_b(bˣ) = x and b^(log_b x) = x.",
      "Two famous bases: common log base 10 measures order of magnitude: log(1000) = 3. Natural ln base e ≈ 2.718 accompanies continuous growth and calculus. In Python: math.log10 and math.log for natural; note school math log is base 10 while programming and machine learning usually mean natural.",
      "Logarithm laws mirror exponent laws: log(xy) = log x + log y because adding exponents corresponds to multiplying powers; log(x/y) = log x − log y; log(xⁿ) = n·log x. There is no simple law for log(x + y); logarithms do not distribute over addition — a classic error.",
      "Solving an exponential equation: 2ˣ = 50 has no integer solution; take logarithms: x·log 2 = log 50, so x = log 50 / log 2 ≈ 5.64. Solve a logarithmic equation by definition: log₃(x) = 4 means x = 3⁴ = 81, checking input positivity. Money doubling time is inherently a logarithm question.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نحسب لوغاريتمات بأساس 2 ونرى السؤال العكسي يعمل.",
            "(1) السطر الأول يستورد مكتبة math الرياضية. (2) السطر الثاني يطبع log2(8) فيعطي 3.0 لأن 2³ = 8. (3) السطر الثالث يطبع log2(1024) فيعطي 10.0 وهو عدد البتات لتمثيل 1024 قيمة. جرّب log2(100) وستحصل على نحو 6.64 بين 6 و7 لأن 64 و128 حول 100.",
          ],
          en: [
            "Compute base-2 logarithms and see the inverse question work.",
            "(1) Line one imports the math library. (2) Line two prints log2(8) giving 3.0 because 2³ = 8. (3) Line three prints log2(1024) giving 10.0, the bits needed for 1024 values. Try log2(100), about 6.64 between 6 and 7 since 64 and 128 bracket 100.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nprint(math.log2(8))     # 2^3 = 8\nprint(math.log2(1024))  # 2^10 = 1024\nprint(round(math.log2(100), 2))",
          explanation: {
            ar: "لوغاريتمات أساس 2.",
            en: "Base-2 logarithms.",
          },
          expectedOutput: "3.0\n10.0\n6.64",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حوّل للصورة الأسية عند الشك",
            en: "Tip: convert to exponential form when unsure",
          },
          body: {
            ar: "log_b(x) = y تعني bʸ = x؛ الصورة الأسية أوضح للتحقق دائمًا.",
            en: "log_b(x) = y means bʸ = x; exponential form is always clearer for checking.",
          },
        },
      },
      {
        title: {
          ar: "قوانين اللوغاريتمات وحل المعادلات",
          en: "Logarithm laws and solving equations",
        },
        paragraphs: {
          ar: [
            "مثال محلول: بسّط log₂(32) − log₂(4) = log₂(8) = 3 بقانون القسمة، أو مباشرة 5 − 2 = 3. وحل 3ˣ = 81 بملاحظة 81 = 3⁴ فـx = 4، وحل 5ˣ = 200 باللوغاريتم: x = log 200 / log 5 ≈ 3.29. وحل ln(x) = 2 يعني x = e² ≈ 7.39.",
            "مجال اللوغاريتم موجب المدخل فقط: log(x − 2) يتطلب x > 2. حل يخرج خارج المجال يُرفض كما في المعادلات الكسرية.",
          ],
          en: [
            "Worked example: simplify log₂(32) − log₂(4) = log₂(8) = 3 by the quotient law, or directly 5 − 2 = 3. Solve 3ˣ = 81 noting 81 = 3⁴, x = 4; solve 5ˣ = 200 by logarithms: x = log 200 / log 5 ≈ 3.29. Solve ln(x) = 2 meaning x = e² ≈ 7.39.",
            "Logarithm domain is positive input only: log(x − 2) requires x > 2. A solution outside the domain is rejected, as with rational equations.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nprint(math.log2(32) - math.log2(4))\nprint(round(math.log(200) / math.log(5), 2))\nprint(round(math.exp(2), 2))  # e^2 حل ln(x)=2",
          explanation: {
            ar: "قانون قسمة وحل معادلتين.",
            en: "Quotient law and solving two equations.",
          },
          expectedOutput: "3.0\n3.29\n7.39",
        },
        table: {
          title: {
            ar: "قرار: أي قانون لوغاريتم؟",
            en: "Decision: which logarithm law?",
          },
          headers: {
            ar: ["الصورة", "القانون", "مثال"],
            en: ["Form", "Law", "Example"],
          },
          rows: [
            {
              cellsAr: ["log(xy)", "جمع اللوغاريتمين", "log 2 + log 5 = 1"],
              cellsEn: ["log(xy)", "Add logarithms", "log 2 + log 5 = 1"],
            },
            {
              cellsAr: ["log(x/y)", "طرح اللوغاريتمين", "log₂32 − log₂4 = 3"],
              cellsEn: [
                "log(x/y)",
                "Subtract logarithms",
                "log₂32 − log₂4 = 3",
              ],
            },
            {
              cellsAr: ["log(xⁿ)", "الأس معاملًا", "log 10³ = 3"],
              cellsEn: ["log(xⁿ)", "Exponent as coefficient", "log 10³ = 3"],
            },
            {
              cellsAr: ["log(x + y)", "لا قانون بسيط", "احسب المجموع أولًا"],
              cellsEn: ["log(x + y)", "No simple law", "Compute the sum first"],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا قانون للوغاريتم مجموع",
            en: "Warning: no law for logarithm of a sum",
          },
          body: {
            ar: "log(10 + 10) = log 20 ≈ 1.3 وليست log 10 + log 10 = 2؛ اختبر عدديًا.",
            en: "log(10 + 10) = log 20 ≈ 1.3, not log 10 + log 10 = 2; test numerically.",
          },
        },
      },
      {
        title: {
          ar: "المقاييس اللوغاريتمية في البيانات",
          en: "Logarithmic scales in data",
        },
        paragraphs: {
          ar: [
            "مقياس ريختر للزلازل وديسيبل الصوت ودرجة الحموضة pH لوغاريتمية: زيادة وحدة تعني ضربًا في 10 لا جمعًا. في تعلم الآلة خسارة الانتروبيا المتقاطعة (Cross-Entropy) سالب لوغاريتم احتمال الصواب: احتمال 0.9 خسارته نحو 0.105 واحتمال 0.1 خسارته نحو 2.3؛ اللوغاريتم يعاقب الثقة الخاطئة بشدة.",
            "رسم بمحور لوغاريتمي يكشف نموًا أسيًا خطًا مستقيمًا؛ أداة تشخيص قياسية في تحليل البيانات.",
          ],
          en: [
            "Richter earthquake scale, sound decibels, and pH are logarithmic: one unit up means multiply by 10, not add. In machine learning cross-entropy loss is the negative logarithm of correct-class probability: probability 0.9 gives loss about 0.105, probability 0.1 about 2.3; the logarithm punishes confident errors heavily.",
            "A logarithmic-axis plot reveals exponential growth as a straight line; a standard data-analysis diagnostic.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nfor p in [0.9, 0.5, 0.1]:\n    print(p, round(-math.log(p), 3))  # خسارة انتروبيا متقاطعة",
          explanation: {
            ar: "خسارة لوغاريتمية لاحتمالات مختلفة.",
            en: "Logarithmic loss for different probabilities.",
          },
          expectedOutput: "0.9 0.105\n0.5 0.693\n0.1 2.303",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أساس اللوغاريتم في الكود",
            en: "Note: logarithm base in code",
          },
          body: {
            ar: "math.log طبيعي وmath.log10 عشري وmath.log2 ثنائي؛ صرّح بالأساس في أسماء متغيراتك.",
            en: "math.log is natural, math.log10 common, math.log2 binary; state the base in variable names.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: توزيع اللوغاريتم على الجمع",
          en: "Mistake: distributing logarithm over addition",
        },
        body: {
          ar: "log(x + y) ليست log x + log y؛ القانون للضرب لا الجمع.",
          en: "log(x + y) is not log x + log y; the law is for products, not sums.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوغاريتم عدد سالب أو صفر",
          en: "Mistake: logarithm of a negative or zero",
        },
        body: {
          ar: "المدخل موجب حصرًا لأن قوة موجبة الأساس لا تعطي سالبًا ولا صفرًا.",
          en: "Input is strictly positive because a positive base's power is never negative or zero.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين log وln في الكود",
          en: "Mistake: confusing log and ln in code",
        },
        body: {
          ar: "في Python الدالة log طبيعية؛ تحقق من أساس كل مكتبة تستخدمها.",
          en: "In Python, log is natural; check every library's base you use.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حساب وقوانين",
          en: "Exercise: computation and laws",
        },
        prompt: {
          ar: "احسب log₃(27) وlog(10000) وبسّط log₂(16) + log₂(2) بقانون الضرب.",
          en: "Compute log₃(27) and log(10000), and simplify log₂(16) + log₂(2) by the product law.",
        },
        requirements: {
          ar: ["صورة أسية لكل لوغاريتم.", "جمع لوغاريتمين لوغاريتم حاصل ضرب."],
          en: [
            "Exponential form for each logarithm.",
            "Sum of logarithms is logarithm of product.",
          ],
        },
        hint: {
          ar: "3³ = 27 و10⁴ = 10000.",
          en: "3³ = 27 and 10⁴ = 10000.",
        },
        solution: {
          language: "python",
          code: "import math\nprint(math.log(27, 3), math.log10(10000))\nprint(math.log2(16) + math.log2(2), math.log2(32))",
          explanation: {
            ar: "القيم 3 و4 و5 على الترتيب.",
            en: "Values 3, 4, and 5 respectively.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: زمن مضاعفة مال",
          en: "Exercise: money doubling time",
        },
        prompt: {
          ar: "مال ينمو 8% سنويًا. في كم سنة يتضاعف؟ حل 1.08ᵗ = 2 باللوغاريتم.",
          en: "Money grows 8% yearly. In how many years does it double? Solve 1.08ᵗ = 2 by logarithms.",
        },
        requirements: {
          ar: ["أخذ لوغاريتم الطرفين.", "قانون القوة لإخراج t."],
          en: ["Take logarithms of both sides.", "Power law to bring down t."],
        },
        hint: {
          ar: "t = log 2 / log 1.08.",
          en: "t = log 2 / log 1.08.",
        },
        solution: {
          language: "python",
          code: "import math\nprint(round(math.log(2) / math.log(1.08), 2))",
          explanation: {
            ar: "نحو 9.01 سنوات، قريب من قاعدة 70/8 = 8.75.",
            en: "About 9.01 years, near the 70/8 = 8.75 rule.",
          },
        },
      },
    ],
    takeawaysAr: [
      "log_b(x) = y تعني bʸ = x: سؤال الأس العكسي.",
      "مدخل اللوغاريتم موجب وأساسه موجب لا يساوي 1.",
      "لوغاريتم ضرب جمع، وقسمة طرح، وقوة معامل.",
      "لا قانون بسيطًا للوغاريتم مجموع.",
      "حل الأسية بلوغاريتم الطرفين واللوغاريتمية بالتعريف مع فحص المجال.",
    ],
    takeawaysEn: [
      "log_b(x) = y means bʸ = x: the inverse exponent question.",
      "Logarithm input is positive; base positive and not 1.",
      "Log of product adds, quotient subtracts, power becomes coefficient.",
      "No simple law for logarithm of a sum.",
      "Solve exponentials by logging both sides, logarithmic by definition with domain check.",
    ],
    glossary: [
      {
        term: "Logarithm",
        termAr: "لوغاريتم",
        definition: {
          ar: "الأس الذي يُرفع إليه الأساس للحصول على العدد.",
          en: "The exponent the base must be raised to for the number.",
        },
      },
      {
        term: "Natural logarithm",
        termAr: "لوغاريتم طبيعي",
        definition: {
          ar: "لوغاريتم أساسه e ويكتب ln.",
          en: "Logarithm base e, written ln.",
        },
      },
      {
        term: "Common logarithm",
        termAr: "لوغاريتم عشري",
        definition: {
          ar: "لوغاريتم أساسه 10 ويكتب log.",
          en: "Logarithm base 10, written log.",
        },
      },
      {
        term: "Order of magnitude",
        termAr: "رتبة مقدار",
        definition: {
          ar: "قوة العشرة التقريبية لعدد يقيسها اللوغاريتم العشري.",
          en: "A number's approximate power of ten, measured by common log.",
        },
      },
      {
        term: "Inverse function",
        termAr: "دالة عكسية",
        definition: {
          ar: "دالة تفك عمل أخرى: اللوغاريتم عكس الأسية.",
          en: "A function undoing another: logarithm inverts exponential.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import math\nprint([round(math.log2(n), 2) for n in [1, 2, 4, 8, 16, 32]])",
    quiz: [
      {
        questionAr: "ما قيمة log₅(125)؟",
        questionEn: "What is log₅(125)?",
        optionsAr: ["25", "5", "2", "3"],
        optionsEn: ["25", "5", "2", "3"],
        answer: 3,
        explanationAr: "5³ = 125 فالأس 3.",
        explanationEn: "5³ = 125, so the exponent is 3.",
      },
      {
        questionAr: "بسّط log(4) + log(25) باللوغاريتم العشري",
        questionEn: "Simplify log(4) + log(25), common log",
        optionsAr: ["2", "log(29)", "100", "1"],
        optionsEn: ["2", "log(29)", "100", "1"],
        answer: 0,
        explanationAr: "لوغاريتم حاصل الضرب 100 وهو 2.",
        explanationEn: "Logarithm of product 100, which is 2.",
      },
      {
        questionAr: "حل 2ˣ = 64 وحل 2ˣ = 100 تقريبيًا",
        questionEn: "Solve 2ˣ = 64 and approximately 2ˣ = 100",
        optionsAr: ["32 و50", "6 ونحو 6.64", "6 و10", "8 ونحو 6.64"],
        optionsEn: [
          "32 and 50",
          "6 and about 6.64",
          "6 and 10",
          "8 and about 6.64",
        ],
        answer: 1,
        explanationAr: "2⁶ = 64، وlog₂(100) ≈ 6.64.",
        explanationEn: "2⁶ = 64 and log₂(100) ≈ 6.64.",
      },
      {
        questionAr: "احتمال صواب 0.01 خسارته اللوغاريتمية الطبيعية تقريبًا؟",
        questionEn: "Correct probability 0.01: natural log loss approximately?",
        optionsAr: ["0.01", "2", "4.6", "100"],
        optionsEn: ["0.01", "2", "4.6", "100"],
        answer: 2,
        explanationAr: "−ln(0.01) = ln(100) ≈ 4.6.",
        explanationEn: "−ln(0.01) = ln(100) ≈ 4.6.",
      },
    ],
  },
  {
    slug: "sequences-series-sigma",
    titleAr:
      "المتتاليات والمتسلسلات وترميز سيغما (Sequences, Series and Sigma Notation): أنماط تُجمع",
    titleEn: "Sequences, series, and sigma notation: patterns that sum",
    summaryAr:
      "تميز المتتالية الحسابية (Arithmetic Sequence) والهندسية (Geometric Sequence)، وتكتب حدها العام ومجموعها (Series) بترميز سيغما (Sigma Notation)، وهي لغة الحلقات والمجاميع في البرمجة والاحتمالات.",
    summaryEn:
      "Distinguish arithmetic and geometric sequences, write their general term and series sum in sigma notation — the language of loops and sums in programming and probability.",
    duration: "85 دقيقة",
    source: "https://www.khanacademy.org/math/algebra2",
    prerequisitesAr: [
      "الدروس السابقة: الدوال والأسية والخطية والمعدلات.",
      "جمع أعداد متتالية وحلقات برمجية بسيطة.",
    ],
    prerequisitesEn: [
      "Previous lessons: functions, exponentials, linear models, and rates.",
      "Adding consecutive numbers and simple programming loops.",
    ],
    objectivesAr: [
      "تمييز متتالية حسابية فرقها ثابت وهندسية نسبتها ثابتة من جدول.",
      "كتابة الحد العام (General Term) لمتتالية حسابية وهندسية.",
      "حساب مجموع متسلسلة حسابية وهندسية منتهية بصيغ مغلقة.",
      "قراءة وكتابة ترميز سيغما (Sigma Notation) لمجموع.",
      "ربط المتتاليات بحلقات برمجية وفائدة وادخار دوري.",
    ],
    objectivesEn: [
      "Distinguish an arithmetic sequence (constant difference) from geometric (constant ratio) in a table.",
      "Write the general term of arithmetic and geometric sequences.",
      "Compute finite arithmetic and geometric series sums by closed formulas.",
      "Read and write sigma notation for a sum.",
      "Connect sequences to programming loops, interest, and periodic saving.",
    ],
    explanationAr: [
      "المتتالية (Sequence) قائمة مرتبة من الأعداد حدودها a₁, a₂, a₃... الحسابية (Arithmetic) فرقها الثابت d يضاف كل حد: 3, 7, 11, 15 فرقها 4 وحدها العام aₙ = a₁ + (n−1)d. هي نمو خطي بزمن متقطع، ورسم حدودها نقاط على خط.",
      "الهندسية (Geometric) نسبتها الثابتة r تُضرب كل حد: 3, 6, 12, 24 نسبتها 2 وحدها العام aₙ = a₁·rⁿ⁻¹. هي نمو أسي بزمن متقطع. التمييز من جدول: افحص الفروق أولًا فإن ثبتت فحسابية، وإلا افحص النسب فإن ثبتت فهندسية.",
      "المتسلسلة (Series) مجموع حدود متتالية. مجموع حسابية Sₙ = n(a₁ + aₙ)/2: عدد الحدود في متوسط الأول والأخير، حيلة غاوس في جمع 1 إلى 100 = 5050. ومجموع هندسية Sₙ = a₁(rⁿ − 1)/(r − 1) عند r ≠ 1. صيغ مغلقة تختصر جمعًا طويلًا.",
      "ترميز سيغما (Sigma Notation) Σ يكتب مجموعًا باختصار: Σ من k=1 إلى n لـk يعني 1+2+...+n. تحت السيغما بداية المؤشر وفوقها نهايته وبجانبها قاعدة الحد. في البرمجة حلقة for تجمع، وفي تعلم الآلة مجموع الخسارة على أمثلة سيغما، وفي الاحتمالات مجموع احتمالات سيغما.",
    ],
    explanationEn: [
      "A sequence is an ordered list of numbers with terms a₁, a₂, a₃... An arithmetic sequence adds a constant difference d each term: 3, 7, 11, 15 has difference 4 and general term aₙ = a₁ + (n−1)d. It is linear growth in discrete time; its terms plot as points on a line.",
      "A geometric sequence multiplies by a constant ratio r each term: 3, 6, 12, 24 has ratio 2 and general term aₙ = a₁·rⁿ⁻¹. It is exponential growth in discrete time. To distinguish from a table: check differences first; if constant, arithmetic; else check ratios; if constant, geometric.",
      "A series is the sum of a sequence's terms. Arithmetic sum Sₙ = n(a₁ + aₙ)/2: number of terms times average of first and last — Gauss's trick summing 1 to 100 = 5050. Geometric sum Sₙ = a₁(rⁿ − 1)/(r − 1) for r ≠ 1. Closed formulas shortcut long addition.",
      "Sigma notation Σ writes a sum compactly: Σ from k=1 to n of k means 1+2+...+n. Below sigma is the index start, above its end, beside it the term rule. In programming a for loop sums; in machine learning loss over examples is a sigma; in probability, summed probabilities are a sigma.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نولّد متتاليتين ونرى الفرق والنسبة يعملان.",
            "(1) السطر الأول يبني حسابية تبدأ 3 وتضيف 4 كل حد لخمسة حدود. (2) السطر الثاني يبني هندسية تبدأ 3 وتضرب في 2. (3) السطر الثالث يطبع القائمتين ومجموعيهما. لاحظ الهندسية تتجاوز الحسابية سريعًا رغم البداية نفسها. غيّر الفرق والنسبة وقارن.",
          ],
          en: [
            "Generate two sequences and see difference and ratio at work.",
            "(1) Line one builds an arithmetic sequence starting 3, adding 4, five terms. (2) Line two builds a geometric starting 3, multiplying by 2. (3) Line three prints both lists and their sums. The geometric overtakes the arithmetic quickly despite the same start. Change difference and ratio and compare.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "arith = [3 + 4 * i for i in range(5)]\ngeom = [3 * 2 ** i for i in range(5)]\nprint(arith, sum(arith))\nprint(geom, sum(geom))",
          explanation: {
            ar: "متتاليتان حسابية وهندسية ومجموعاهما.",
            en: "Arithmetic and geometric sequences and their sums.",
          },
          expectedOutput: "[3, 7, 11, 15, 19] 55\n[3, 6, 12, 24, 48] 93",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: افحص الفروق ثم النسب",
            en: "Tip: check differences, then ratios",
          },
          body: {
            ar: "جدول مجهول النوع: فروق ثابتة حسابية، نسب ثابتة هندسية، غير ذلك نمط آخر.",
            en: "Unknown table type: constant differences mean arithmetic, constant ratios geometric, otherwise another pattern.",
          },
        },
      },
      {
        title: {
          ar: "مجاميع بصيغ مغلقة وسيغما",
          en: "Sums by closed formulas and sigma",
        },
        paragraphs: {
          ar: [
            "مثال محلول: مجموع أول 50 عددًا طبيعيًا بصيغة غاوس 50×51/2 = 1275. ومجموع هندسية 2 + 6 + 18 + ... لستة حدود: a₁=2 وr=3 فالمجموع 2(3⁶−1)/2 = 728. وبسيغما: Σ من k=1 إلى 50 لـk هو المجموع الأول نفسه مكتوبًا باختصار.",
            "تحقق من أي صيغة مجموع بحالة صغيرة n=1 أو 2 يدويًا قبل الوثوق بها على n كبيرة؛ عادة تحقق رخيصة تمنع أخطاء فهرسة.",
          ],
          en: [
            "Worked example: sum of first 50 naturals by Gauss's formula 50×51/2 = 1275. Geometric sum 2 + 6 + 18 + ... for six terms: a₁=2, r=3, sum 2(3⁶−1)/2 = 728. In sigma: Σ from k=1 to 50 of k is the first sum written compactly.",
            "Verify any sum formula on a small case n=1 or 2 by hand before trusting it for large n; a cheap checking habit preventing indexing errors.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "print(50 * 51 // 2)          # مجموع غاوس\nprint(2 * (3 ** 6 - 1) // 2)  # مجموع هندسية\nprint(sum(range(1, 51)))      # تحقق بالحلقة",
          explanation: {
            ar: "مجموعا غاوس وهندسية وتحقق بحلقة.",
            en: "Gauss and geometric sums verified by a loop.",
          },
          expectedOutput: "1275\n728\n1275",
        },
        table: {
          title: {
            ar: "قرار: حسابية أم هندسية؟",
            en: "Decision: arithmetic or geometric?",
          },
          headers: {
            ar: ["الفحص", "حسابية", "هندسية"],
            en: ["Check", "Arithmetic", "Geometric"],
          },
          rows: [
            {
              cellsAr: ["بين الحدود المتتالية", "فرق ثابت d", "نسبة ثابتة r"],
              cellsEn: [
                "Between consecutive terms",
                "Constant difference d",
                "Constant ratio r",
              ],
            },
            {
              cellsAr: ["الحد العام", "a₁ + (n−1)d", "a₁·rⁿ⁻¹"],
              cellsEn: ["General term", "a₁ + (n−1)d", "a₁·rⁿ⁻¹"],
            },
            {
              cellsAr: ["نموذج النمو", "خطي متقطع", "أسي متقطع"],
              cellsEn: [
                "Growth model",
                "Discrete linear",
                "Discrete exponential",
              ],
            },
            {
              cellsAr: ["مثال واقعي", "ادخار ثابت شهريًا", "فائدة مركبة"],
              cellsEn: [
                "Real example",
                "Fixed monthly saving",
                "Compound interest",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عدد الحدود في الحد العام",
            en: "Warning: term count in the general term",
          },
          body: {
            ar: "aₙ الحسابية فيها (n−1) لا n لأن الحد الأول بلا خطوات فرق بعد.",
            en: "Arithmetic aₙ uses (n−1), not n, because the first term has taken no difference steps yet.",
          },
        },
      },
      {
        title: {
          ar: "المتسلسلات في ادخار وحلقات",
          en: "Series in saving and loops",
        },
        paragraphs: {
          ar: [
            "ادخار 200 شهريًا بلا فائدة بعد 24 شهرًا مجموع حسابي 4800. وبفائدة شهرية تتحول الدفعات إلى متسلسلة هندسية قيمتها أكبر. في الكود كل حلقة تجمع خسارة أو درجات هي متسلسلة، وصيغتها المغلقة إن وجدت أسرع من الحلقة.",
            "متسلسلة هندسية لا نهائية بنسبة أصغر من 1 مجموعها منتهٍ a₁/(1−r): نصف + ربع + ثمن... = 1. بذرة فكرة النهاية في التفاضل.",
          ],
          en: [
            "Saving 200 monthly without interest for 24 months is an arithmetic sum 4800. With monthly interest, payments become a geometric series worth more. In code every loop summing losses or grades is a series, and its closed formula, when it exists, beats the loop.",
            "An infinite geometric series with ratio below 1 has finite sum a₁/(1−r): half + quarter + eighth... = 1. A seed of the limit idea in calculus.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "print(200 * 24)  # ادخار بلا فائدة\nprint(sum(0.5 ** k for k in range(1, 21)))  # يقترب من 1",
          explanation: {
            ar: "ادخار حسابي ومتسلسلة أنصاف لا نهائية تقريبًا.",
            en: "Arithmetic saving and a near-infinite halving series.",
          },
          expectedOutput: "4800\n0.9999990463256836",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مؤشر سيغما اسم حر",
            en: "Note: sigma's index is a free name",
          },
          body: {
            ar: "Σ بـk أو i أو n المؤشر نفسه؛ الاسم لا يغير المجموع، الحدود والقاعدة يغيرانه.",
            en: "Σ with k, i, or n is the same index; the name does not change the sum, bounds and rule do.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حد عام بـn بدل n−1",
          en: "Mistake: general term with n instead of n−1",
        },
        body: {
          ar: "تحقق عند n=1: يجب أن يعطي الحد الأول تمامًا.",
          en: "Check at n=1: it must give exactly the first term.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مجموع هندسية بنسبة 1 بالصيغة",
          en: "Mistake: geometric sum formula at ratio 1",
        },
        body: {
          ar: "عند r = 1 المجموع n·a₁ ببساطة؛ الصيغة تقسم على صفر.",
          en: "At r = 1 the sum is simply n·a₁; the formula divides by zero.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط متتالية بمتسلسلة",
          en: "Mistake: confusing sequence with series",
        },
        body: {
          ar: "المتتالية قائمة حدود والمتسلسلة مجموعها؛ اسأل: قائمة أم مجموع؟",
          en: "A sequence lists terms; a series sums them. Ask: list or sum?",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حد عام ومجموع حسابي",
          en: "Exercise: general term and arithmetic sum",
        },
        prompt: {
          ar: "متتالية 5, 9, 13, ... أوجد حدها العشرين ومجموع أول عشرين حدًا.",
          en: "Sequence 5, 9, 13, ... Find its 20th term and sum of first 20 terms.",
        },
        requirements: {
          ar: ["فرق 4 وحد عام a₁ + (n−1)d.", "مجموع n في متوسط الأول والأخير."],
          en: [
            "Difference 4, general term a₁ + (n−1)d.",
            "Sum: n times average of first and last.",
          ],
        },
        hint: {
          ar: "الحد العشرون 5 + 19×4.",
          en: "20th term 5 + 19×4.",
        },
        solution: {
          language: "python",
          code: "a20 = 5 + 19 * 4\nprint(a20, 20 * (5 + a20) // 2)",
          explanation: {
            ar: "الحد العشرون 81 والمجموع 860.",
            en: "20th term 81, sum 860.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هندسية وسيغما",
          en: "Exercise: geometric and sigma",
        },
        prompt: {
          ar: "اكتب بسيغما مجموع 3 + 6 + 12 + ... لثمانية حدود واحسبه بالصيغة والحلقة.",
          en: "Write in sigma the sum 3 + 6 + 12 + ... for eight terms and compute by formula and loop.",
        },
        requirements: {
          ar: ["قاعدة حد 3·2^(k−1).", "صيغة هندسية وتحقق حلقة."],
          en: ["Term rule 3·2^(k−1).", "Geometric formula and loop check."],
        },
        hint: {
          ar: "Σ من k=1 إلى 8 لـ3·2^(k−1).",
          en: "Σ from k=1 to 8 of 3·2^(k−1).",
        },
        solution: {
          language: "python",
          code: "print(3 * (2 ** 8 - 1))\nprint(sum(3 * 2 ** i for i in range(8)))",
          explanation: {
            ar: "المجموع 765 بالطريقتين.",
            en: "Sum 765 by both methods.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحسابية فرق ثابت وهندسية نسبة ثابتة.",
      "الحد العام حسابيًا a₁+(n−1)d وهندسيًا a₁·rⁿ⁻¹.",
      "مجموع حسابية n في متوسط الأول والأخير.",
      "مجموع هندسية a₁(rⁿ−1)/(r−1) عند r ≠ 1.",
      "سيغما اختصار مجموع بمؤشر وحدود وقاعدة حد.",
    ],
    takeawaysEn: [
      "Arithmetic means constant difference; geometric, constant ratio.",
      "General term: arithmetic a₁+(n−1)d, geometric a₁·rⁿ⁻¹.",
      "Arithmetic sum is n times average of first and last.",
      "Geometric sum is a₁(rⁿ−1)/(r−1) for r ≠ 1.",
      "Sigma abbreviates a sum with index, bounds, and term rule.",
    ],
    glossary: [
      {
        term: "Sequence",
        termAr: "متتالية",
        definition: {
          ar: "قائمة مرتبة من الأعداد حدودها مرقمة.",
          en: "An ordered list of numbers with numbered terms.",
        },
      },
      {
        term: "Series",
        termAr: "متسلسلة",
        definition: {
          ar: "مجموع حدود متتالية.",
          en: "The sum of a sequence's terms.",
        },
      },
      {
        term: "Arithmetic sequence",
        termAr: "متتالية حسابية",
        definition: {
          ar: "متتالية فرقها بين الحدود ثابت.",
          en: "A sequence with constant difference between terms.",
        },
      },
      {
        term: "Geometric sequence",
        termAr: "متتالية هندسية",
        definition: {
          ar: "متتالية نسبتها بين الحدود ثابتة.",
          en: "A sequence with constant ratio between terms.",
        },
      },
      {
        term: "Sigma notation",
        termAr: "ترميز سيغما",
        definition: {
          ar: "كتابة مجموع بـΣ ومؤشر وحدود وقاعدة.",
          en: "Writing a sum with Σ, index, bounds, and rule.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print([5 + 4 * i for i in range(6)])\nprint(sum(range(1, 101)))",
    quiz: [
      {
        questionAr: "متتالية 2, 6, 18, 54 نوعها وحدها الخامس؟",
        questionEn: "Sequence 2, 6, 18, 54: type and fifth term?",
        optionsAr: [
          "هندسية نسبة 3 والخامس 162",
          "حسابية فرق 4 والخامس 58",
          "هندسية والخامس 108",
          "حسابية والخامس 162",
        ],
        optionsEn: [
          "Geometric ratio 3, fifth 162",
          "Arithmetic difference 4, fifth 58",
          "Geometric, fifth 108",
          "Arithmetic, fifth 162",
        ],
        answer: 0,
        explanationAr: "كل حد ثلاثة أضعاف سابقه: 54×3 = 162.",
        explanationEn: "Each term triples the previous: 54×3 = 162.",
      },
      {
        questionAr: "مجموع أول 100 عدد طبيعي؟",
        questionEn: "Sum of first 100 natural numbers?",
        optionsAr: ["5000", "5050", "10000", "4950"],
        optionsEn: ["5000", "5050", "10000", "4950"],
        answer: 1,
        explanationAr: "100×101/2 = 5050 حيلة غاوس.",
        explanationEn: "100×101/2 = 5050, Gauss's trick.",
      },
      {
        questionAr: "حد عام متتالية حسابية أولها 7 وفرقها −3؟",
        questionEn: "General term: arithmetic, first 7, difference −3?",
        optionsAr: [
          "aₙ = 7 − 3n",
          "aₙ = −3 + 7(n−1)",
          "aₙ = 7 − 3(n−1)",
          "aₙ = 7·(−3)ⁿ⁻¹",
        ],
        optionsEn: [
          "aₙ = 7 − 3n",
          "aₙ = −3 + 7(n−1)",
          "aₙ = 7 − 3(n−1)",
          "aₙ = 7·(−3)ⁿ⁻¹",
        ],
        answer: 2,
        explanationAr: "الصيغة a₁ + (n−1)d بتعويض مباشر.",
        explanationEn: "Formula a₁ + (n−1)d by direct substitution.",
      },
      {
        questionAr: "Σ من k=1 إلى 4 لـ2k تساوي؟",
        questionEn: "Σ from k=1 to 4 of 2k equals?",
        optionsAr: ["8", "16", "24", "20"],
        optionsEn: ["8", "16", "24", "20"],
        answer: 3,
        explanationAr: "2+4+6+8 = 20.",
        explanationEn: "2+4+6+8 = 20.",
      },
    ],
  },
  {
    slug: "logic-propositions-truth-tables",
    titleAr:
      "مدخل المنطق والقضايا وجداول الصدق (Logic, Propositions and Truth Tables): تفكير بلا التباس",
    titleEn:
      "Introduction to logic, propositions, and truth tables: reasoning without ambiguity",
    summaryAr:
      "تعرّف القضية (Proposition) وروابط النفي والوصل والفصل والاستلزام (Negation, Conjunction, Disjunction, Implication)، وتبني جدول صدق (Truth Table)، وتميز العكس والنقيض، مدخلًا للرياضيات المتقطعة والبرمجة والبراهين.",
    summaryEn:
      "Define propositions and the connectives negation, conjunction, disjunction, and implication, build truth tables, and distinguish converse and contrapositive — an entry to discrete mathematics, programming, and proofs.",
    duration: "80 دقيقة",
    source:
      "https://www.khanacademy.org/computing/computer-science/cryptography",
    prerequisitesAr: [
      "الدروس السابقة: المتباينات والمجموعات الضمنية وشروط برمجية بسيطة.",
      "تمييز جملة خبرية من سؤال وأمر.",
    ],
    prerequisitesEn: [
      "Previous lessons: inequalities, implicit sets, and simple programming conditions.",
      "Distinguishing a statement from a question or command.",
    ],
    objectivesAr: [
      "تمييز القضية (Proposition) ذات قيمة صدق من سؤال وأمر ومجهول.",
      "حساب نفي ووصل وفصل قضيتين (¬, ∧, ∨) بجدول صدق.",
      "فهم الاستلزام (Implication) p → q وحالته الكاذبة الوحيدة.",
      "تمييز العكس (Converse) والمعكوس (Inverse) والنقيض (Contrapositive) وتكافؤ النقيض مع الأصل.",
      "ترجمة شرط برمجي وقاعدة واقعية إلى صيغة منطقية واختبارها بجدول.",
    ],
    objectivesEn: [
      "Distinguish a proposition with a truth value from questions, commands, and unknowns.",
      "Compute negation, conjunction, and disjunction (¬, ∧, ∨) with a truth table.",
      "Understand implication p → q and its single false case.",
      "Distinguish converse, inverse, and contrapositive, and the contrapositive's equivalence to the original.",
      "Translate a programming condition and a real rule into logical form and test by table.",
    ],
    explanationAr: [
      "القضية (Proposition) جملة خبرية لها قيمة صدق (Truth Value) واحدة: صادقة T أو كاذبة F. «7 عدد أولي» قضية صادقة، و«2 + 2 = 5» قضية كاذبة، أما «كم الساعة؟» و«أغلق الباب» فليستا قضيتين، و«x أكبر من 3» قضية مفتوحة تصبح قضية عند تعويض x. المنطق يدرس تركيب الصدق لا موضوع الجمل.",
      "الروابط (Connectives) تبني قضايا مركبة: النفي ¬p عكس قيمة p، والوصل p ∧ q صادق فقط إذا صدق الطرفان، والفصل p ∨ q كاذب فقط إذا كذب الطرفان وهو «أو» الشاملة لا الحصرية. جدول الصدق (Truth Table) يعدد كل تركيبات المداخل: لقضيتين أربعة صفوف، ولثلاث ثمانية.",
      "الاستلزام (Implication) p → q يقرأ «إذا p فإن q» ويكذب في حالة واحدة: p صادقة وq كاذبة، أي وعد مكسور. إن كذبت p فالاستلزام صادق مهما كانت q، لأن الوعد لم يُختبر. «إذا أمطرت أخذت مظلة» لا يكذب إلا بمطر بلا مظلة.",
      "من p → q نشتق: العكس (Converse) q → p، والمعكوس (Inverse) ¬p → ¬q، والنقيض (Contrapositive) ¬q → ¬p. النقيض يكافئ الأصل منطقيًا دائمًا، أما العكس والمعكوس فلا. «إذا كان العدد زوجيًا فهو يقبل القسمة على 2» نقيضه «إذا لم يقبل القسمة على 2 فليس زوجيًا» صادق كالأصل، وعكسه هنا صادق صدفة تعريف لا قاعدة عامة.",
    ],
    explanationEn: [
      "A proposition is a declarative sentence with one truth value: true T or false F. '7 is prime' is a true proposition; '2 + 2 = 5' a false one; 'What time is it?' and 'Close the door' are not propositions; 'x is greater than 3' is an open statement becoming a proposition when x is substituted. Logic studies truth structure, not sentence topics.",
      "Connectives build compound propositions: negation ¬p flips p's value; conjunction p ∧ q is true only if both are true; disjunction p ∨ q is false only if both are false — inclusive or, not exclusive. A truth table lists all input combinations: two propositions give four rows, three give eight.",
      "Implication p → q reads 'if p then q' and is false in one case only: p true and q false — a broken promise. If p is false the implication is true whatever q is, because the promise was untested. 'If it rains I take an umbrella' is false only with rain and no umbrella.",
      "From p → q we derive converse q → p, inverse ¬p → ¬q, and contrapositive ¬q → ¬p. The contrapositive is always logically equivalent to the original; converse and inverse are not. 'If a number is even it is divisible by 2' has contrapositive 'if not divisible by 2 then not even', true like the original; its converse happens to be true by definition, not by general rule.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نبني جدول صدق للوصل والفصل والاستلزام بالكود.",
            "(1) السطر الأول يمر على تركيبات p وq الأربع: True وFalse بترتيب منهجي. (2) السطر الثاني يطبع كل تركيبة مع الوصل and والفصل or والاستلزام المحسوب not p or q. لاحظ الاستلزام كاذب في صف واحد فقط p صادقة وq كاذبة. غيّر الترتيب وتحقق أن الصفوف الأربعة كاملة.",
          ],
          en: [
            "Build a truth table for conjunction, disjunction, and implication in code.",
            "(1) Line one loops over the four p, q combinations: True and False systematically. (2) Line two prints each combination with conjunction and, disjunction or, and implication computed as not p or q. Notice implication is false in one row only: p true, q false. Reorder and verify all four rows are complete.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for p in [True, False]:\n    for q in [True, False]:\n        print(p, q, p and q, p or q, (not p) or q)",
          explanation: {
            ar: "جدول صدق كامل لثلاثة روابط.",
            en: "A complete truth table for three connectives.",
          },
          expectedOutput:
            "True True True True True\nTrue False False True False\nFalse True False True True\nFalse False False False True",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الاستلزام وعد",
            en: "Tip: implication is a promise",
          },
          body: {
            ar: "اسأل: متى ينكسر الوعد؟ مقدمة صادقة ونتيجة كاذبة فقط؛ غير ذلك صادق.",
            en: "Ask: when is the promise broken? True premise with false conclusion only; otherwise true.",
          },
        },
      },
      {
        title: {
          ar: "تكافؤ ونقيض وبرهان أول",
          en: "Equivalence, contrapositive, and a first proof",
        },
        paragraphs: {
          ar: [
            "مثال محلول: أثبت أن p → q يكافئ ¬p ∨ q بجدول الصدق: الصفوف الأربعة تعطي القيم نفسها. واستخدم النقيض برهانيًا: لإثبات «إذا n² زوجي فإن n زوجي» نقيضه «إذا n فردي فإن n² فردي» أسهل لأن مربع فردي (2k+1)² = 4k² + 4k + 1 فردي ظاهر. اختيار النقيض أداة برهان قياسية.",
            "التكافؤ المنطقي (Logical Equivalence) تساوي قيم الصدق في كل الصفوف، ويكتب p ≡ q. قانونا دي مورغان: ¬(p ∧ q) ≡ ¬p ∨ ¬q و¬(p ∨ q) ≡ ¬p ∧ ¬q، أداتا تبسيط شروط الكود اليومية.",
          ],
          en: [
            "Worked example: prove p → q equivalent to ¬p ∨ q by truth table: four rows give identical values. Use contrapositive in proof: to prove 'if n² is even then n is even', its contrapositive 'if n is odd then n² is odd' is easier since an odd square (2k+1)² = 4k² + 4k + 1 is visibly odd. Choosing the contrapositive is a standard proof tool.",
            "Logical equivalence is equal truth values in every row, written p ≡ q. De Morgan's laws: ¬(p ∧ q) ≡ ¬p ∨ ¬q and ¬(p ∨ q) ≡ ¬p ∧ ¬q — daily tools for simplifying code conditions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for p in [True, False]:\n    for q in [True, False]:\n        print(p, q, (not (p and q)) == ((not p) or (not q)))",
          explanation: {
            ar: "التحقق من قانون دي مورغان بكل الصفوف.",
            en: "Verifying De Morgan's law on all rows.",
          },
          expectedOutput:
            "True True True\nTrue False True\nFalse True True\nFalse False True",
        },
        table: {
          title: {
            ar: "قرار: أي صورة مشتقة؟",
            en: "Decision: which derived form?",
          },
          headers: {
            ar: ["الصورة", "التركيب", "تكافئ الأصل؟"],
            en: ["Form", "Construction", "Equivalent to original?"],
          },
          rows: [
            {
              cellsAr: ["الأصل", "p → q", "—"],
              cellsEn: ["Original", "p → q", "—"],
            },
            {
              cellsAr: ["العكس", "q → p", "لا عمومًا"],
              cellsEn: ["Converse", "q → p", "Not in general"],
            },
            {
              cellsAr: ["المعكوس", "¬p → ¬q", "لا عمومًا"],
              cellsEn: ["Inverse", "¬p → ¬q", "Not in general"],
            },
            {
              cellsAr: ["النقيض", "¬q → ¬p", "نعم دائمًا"],
              cellsEn: ["Contrapositive", "¬q → ¬p", "Yes, always"],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: العكس ليس الأصل",
            en: "Warning: the converse is not the original",
          },
          body: {
            ar: "«إذا أمطرت ابتلت الأرض» لا يعني «إذا ابتلت الأرض أمطرت»؛ أسباب أخرى تبللها.",
            en: "'If it rains the ground is wet' does not mean 'if the ground is wet it rained'; other causes wet it.",
          },
        },
      },
      {
        title: {
          ar: "المنطق في شروط الكود والقواعد",
          en: "Logic in code conditions and rules",
        },
        paragraphs: {
          ar: [
            "شرط دخول: عمر 18 فأكثر وموافقة ولي أو اشتراك مدفوع. صياغته المنطقية بأقواس واضحة تمنع ثغرة: (age ≥ 18 and consent) or paid. بلا أقواس قد يقرأ الكود ترتيبًا غير مقصود. قواعد العمل والصلاحيات منطق قضايا متنكر، وجدول الصدق اختبارها الشامل.",
            "تبسيط شرط معقد بدي مورغان ونفي مزدوج يجعل الكود مقروءًا؛ المنطق هنا هندسة برمجيات عملية.",
          ],
          en: [
            "Entry condition: age 18 or more and guardian consent, or paid subscription. Logical form with clear parentheses prevents a loophole: (age ≥ 18 and consent) or paid. Without parentheses code may read an unintended order. Business rules and permissions are proposition logic in disguise, and the truth table is their exhaustive test.",
            "Simplifying a complex condition with De Morgan and double negation makes code readable; logic here is practical software engineering.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def can_enter(age, consent, paid):\n    return (age >= 18 and consent) or paid\nprint(can_enter(20, False, False))\nprint(can_enter(16, True, True))",
          explanation: {
            ar: "شرط دخول منطقي بحالتين.",
            en: "A logical entry condition with two cases.",
          },
          expectedOutput: "False\nTrue",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مدخل لا بديل عن المنطق الكامل",
            en: "Note: an entry, not a substitute for full logic",
          },
          body: {
            ar: "كورس المنطق الرياضي يعمّق المكمّمات والبراهين؛ هنا أساس يكفي للمتقطعة والبرمجة.",
            en: "The mathematical logic course deepens quantifiers and proofs; here is a foundation for discrete math and programming.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فصل حصري افتراضي",
          en: "Mistake: assuming exclusive or",
        },
        body: {
          ar: "∨ شاملة: صدق الطرفين يجعلها صادقة؛ الحصرية تحتاج تصريحًا.",
          en: "∨ is inclusive: both true makes it true; exclusivity needs stating.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استلزام بمقدمة كاذبة كاذب",
          en: "Mistake: implication with false premise is false",
        },
        body: {
          ar: "الوعد غير المختبر صادق منطقيًا؛ الكذب وعد مكسور فقط.",
          en: "An untested promise is logically true; falsity is a broken promise only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إثبات العكس بدل الأصل",
          en: "Mistake: proving the converse instead of the original",
        },
        body: {
          ar: "النقيض وحده يكافئ الأصل؛ العكس قضية مختلفة.",
          en: "Only the contrapositive equals the original; the converse is a different proposition.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جدول وتكافؤ",
          en: "Exercise: table and equivalence",
        },
        prompt: {
          ar: "ابنِ جدول صدق ¬(p ∨ q) وقارنه بـ¬p ∧ ¬q واذكر النتيجة.",
          en: "Build the truth table of ¬(p ∨ q), compare with ¬p ∧ ¬q, and state the result.",
        },
        requirements: {
          ar: ["أربعة صفوف كاملة.", "مقارنة عمودين صفًا صفًا."],
          en: ["All four rows.", "Compare columns row by row."],
        },
        hint: {
          ar: "قانون دي مورغان الثاني.",
          en: "De Morgan's second law.",
        },
        solution: {
          language: "python",
          code: "for p in [True, False]:\n    for q in [True, False]:\n        print(p, q, not (p or q), (not p) and (not q))",
          explanation: {
            ar: "العمودان متساويان: تكافؤ منطقي.",
            en: "Columns are equal: logical equivalence.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نقيض وعكس",
          en: "Exercise: contrapositive and converse",
        },
        prompt: {
          ar: "للقضية «إذا نجح الطالب في البوابة انتقل للوحدة التالية» اكتب العكس والنقيض وحدد المكافئ.",
          en: "For 'if the student passes the gate, they move to the next unit', write converse and contrapositive and identify the equivalent.",
        },
        requirements: {
          ar: ["عكس بتبديل الطرفين.", "نقيض بتبديل ونفي الطرفين."],
          en: [
            "Converse swaps sides.",
            "Contrapositive swaps and negates both.",
          ],
        },
        hint: {
          ar: "النقيض يبدأ بنفي الانتقال.",
          en: "Contrapositive starts by negating moving on.",
        },
        solution: {
          language: "python",
          code: "p, q = True, False\nprint((not p) or q, (not (not q)) or (not p))  # أصل ونقيض متساويان",
          explanation: {
            ar: "النقيض: إذا لم ينتقل فلم ينجح في البوابة، وهو المكافئ.",
            en: "Contrapositive: if they did not move on, they did not pass the gate — the equivalent.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القضية جملة خبرية بقيمة صدق واحدة.",
      "الوصل يحتاج الطرفين والفصل يكفيه طرف، وهو شامل.",
      "الاستلزام يكذب بوعد مكسور فقط: مقدمة صادقة ونتيجة كاذبة.",
      "النقيض يكافئ الأصل دائمًا والعكس والمعكوس لا.",
      "جدول الصدق اختبار شامل لأي صيغة منطقية صغيرة.",
    ],
    takeawaysEn: [
      "A proposition is a declarative sentence with one truth value.",
      "Conjunction needs both; disjunction needs one and is inclusive.",
      "Implication is false only as a broken promise: true premise, false conclusion.",
      "Contrapositive always equals the original; converse and inverse do not.",
      "A truth table exhaustively tests any small logical formula.",
    ],
    glossary: [
      {
        term: "Proposition",
        termAr: "قضية",
        definition: {
          ar: "جملة خبرية صادقة أو كاذبة.",
          en: "A declarative sentence, true or false.",
        },
      },
      {
        term: "Conjunction",
        termAr: "وصل",
        definition: {
          ar: "p ∧ q صادق بصدق الطرفين.",
          en: "p ∧ q, true when both are true.",
        },
      },
      {
        term: "Disjunction",
        termAr: "فصل",
        definition: {
          ar: "p ∨ q كاذب بكذب الطرفين فقط.",
          en: "p ∨ q, false only when both are false.",
        },
      },
      {
        term: "Implication",
        termAr: "استلزام",
        definition: {
          ar: "p → q يكذب بمقدمة صادقة ونتيجة كاذبة.",
          en: "p → q, false with true premise and false conclusion.",
        },
      },
      {
        term: "Contrapositive",
        termAr: "نقيض",
        definition: {
          ar: "¬q → ¬p يكافئ p → q دائمًا.",
          en: "¬q → ¬p, always equivalent to p → q.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "for p in [True, False]:\n    print(p, not p)",
    quiz: [
      {
        questionAr: "أي جملة قضية؟",
        questionEn: "Which sentence is a proposition?",
        optionsAr: ["هل 7 فردي؟", "7 عدد فردي", "اكتب 7", "x أكبر من 7"],
        optionsEn: [
          "Is 7 odd?",
          "7 is an odd number",
          "Write 7",
          "x is greater than 7",
        ],
        answer: 1,
        explanationAr: "جملة خبرية لها قيمة صدق محددة.",
        explanationEn: "A declarative sentence with a definite truth value.",
      },
      {
        questionAr: "p صادقة وq كاذبة. قيمة p → q وp ∨ q؟",
        questionEn: "p true, q false. Values of p → q and p ∨ q?",
        optionsAr: ["صادق وكاذب", "كلاهما صادق", "كاذب وصادق", "كلاهما كاذب"],
        optionsEn: [
          "True and false",
          "Both true",
          "False and true",
          "Both false",
        ],
        answer: 2,
        explanationAr: "الاستلزام وعد مكسور، والفصل يكفيه طرف صادق.",
        explanationEn:
          "Implication is a broken promise; disjunction needs one true side.",
      },
      {
        questionAr: "نقيض «إذا كان الشكل مربعًا فله أربع زوايا قائمة»؟",
        questionEn:
          "Contrapositive of 'if a shape is a square, it has four right angles'?",
        optionsAr: [
          "إذا كانت له أربع زوايا قائمة فهو مربع",
          "إذا لم يكن مربعًا فليست له أربع زوايا قائمة",
          "الشكل مربع وله أربع زوايا قائمة",
          "إذا لم تكن له أربع زوايا قائمة فليس مربعًا",
        ],
        optionsEn: [
          "If it has four right angles, it is a square",
          "If it is not a square, it does not have four right angles",
          "The shape is a square and has four right angles",
          "If it does not have four right angles, it is not a square",
        ],
        answer: 3,
        explanationAr: "تبديل الطرفين ونفيهما معًا.",
        explanationEn: "Swap both sides and negate both.",
      },
      {
        questionAr:
          "شرط (age ≥ 18 and consent) or paid مع age=16 وconsent=True وpaid=False نتيجته؟",
        questionEn:
          "Condition (age ≥ 18 and consent) or paid with age=16, consent=True, paid=False?",
        optionsAr: [
          "كاذب: لا يدخل",
          "صادق: يدخل بالموافقة",
          "صادق: يدخل بالعمر",
          "غير محدد",
        ],
        optionsEn: [
          "False: no entry",
          "True: enters by consent",
          "True: enters by age",
          "Undetermined",
        ],
        answer: 0,
        explanationAr: "الوصل الأول كاذب لصغر العمر والفصل الثاني كاذب.",
        explanationEn: "First conjunction false by age; second disjunct false.",
      },
    ],
  },
];
