import type { CourseLesson } from "@/data/course-types";

export const calculusUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "calculus-from-zero-functions-rates",
    titleAr:
      "التفاضل والتكامل من الصفر (Calculus from Zero): دوال ورسوم ومعدلات تغير قبل أي صيغة",
    titleEn:
      "Calculus from zero: functions, graphs, and rates of change before any formula",
    summaryAr:
      "بداية كورس التفاضل والتكامل بلا خلفية: ما الدالة ومدخلها ومخرجها، قراءة رسوم وميل، معدل تغير متوسط لرحلة ودرجة حرارة، ولماذا نحتاج لحظة بدل متوسط.",
    summaryEn:
      "Start of the Calculus course with no background: what a function, input, and output are, reading graphs and slope, average rate of change for a trip and temperature, and why we need an instant instead of an average.",
    duration: "90 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-1",
    prerequisitesAr: [
      "لا متطلب سابق: كورس من الصفر بلا خلفية؛ نراجع الدوال والرسوم والكسور والأسس داخل الدرس الأول قبل أي تفاضل، وPython تُشرح عند أول استخدام.",
      "موضع الكورس: عائلة الرياضيات، يمهّد للفيزياء والهندسة والرسوميات وتعلم الآلة.",
    ],
    prerequisitesEn: [
      "No prerequisite: a from-zero course; functions, graphs, fractions, and exponents are reviewed inside lesson one before any calculus, and Python is explained at first use.",
      "Course placement: mathematics family, preparing for physics, engineering, graphics, and machine learning.",
    ],
    objectivesAr: [
      "تعريف دالة كقاعدة مدخل واحد لمخرج واحد وقراءتها جدولًا ورسمًا وصيغة.",
      "حساب قيمة دالة عند نقطة وتفسيرها بوحدات.",
      "حساب ميل خط ومعدل تغير متوسط بين نقطتين.",
      "تمييز معدل متوسط من لحظي بسؤال سرعة عداد.",
      "تشغيل Python لحساب قيم ومعدلات ورسم نقاط نصيًا.",
    ],
    objectivesEn: [
      "Define a function as one input to one output and read it as table, graph, formula.",
      "Evaluate a function at a point and interpret with units.",
      "Compute line slope and average rate of change between two points.",
      "Distinguish average from instantaneous rate via speedometer question.",
      "Run Python to compute values and rates and print points.",
    ],
    explanationAr: [
      "الدالة (Function) قاعدة تعطي كل مدخل (Input) مخرجًا (Output) واحدًا بالضبط: f(x)=x² مدخل 3 مخرجه 9، ودرجة حرارة كل ساعة قيمة واحدة. x متغير مستقل وf(x) تابع له. جدول ورسم وصيغة ثلاث لغات لعلاقة واحدة؛ إتقان الترجمة بينها نصف التفاضل.",
      "رسم الدالة نقاط (x, f(x))؛ صعوده يعني تزايدًا وهبوطه تناقصًا وانحناؤه تغير معدل. ميل (Slope) خط مستقيم ارتفاع على امتداد: Δy/Δx بوحدات y لكل x. خط سرعة ثابتة ميله السرعة نفسها.",
      "معدل التغير المتوسط (Average Rate of Change) بين a وb هو [f(b)−f(a)]/(b−a): ميل قاطع (Secant Line) يصل نقطتين. رحلة 120 كم في ساعتين متوسطها 60 كم/ساعة ولو توقفت وتسارعت. المتوسط يخفي تفاصيل اللحظة.",
      "سؤال التفاضل: سرعة العداد الآن؟ معدل لحظي (Instantaneous Rate) عند نقطة، وهو نهاية معدلات متوسطة على فترات تتقلص. والتكامل عكسه: من معدل لحظي إلى تراكم كلي. الكورس كله هاتان الفكرتان بأدوات دقيقة.",
    ],
    explanationEn: [
      "A function is a rule giving each input exactly one output: f(x)=x² input 3 output 9; temperature each hour one value. X is independent variable, f(x) dependent. Table, graph, formula are three languages for one relation; translating between them is half of calculus.",
      "A function's graph is points (x, f(x)); rising means increasing, falling decreasing, curving changing rate. Slope of a straight line is rise over run Δy/Δx in y units per x. A constant-speed line's slope is the speed itself.",
      "Average rate of change between a and b is [f(b)−f(a)]/(b−a): slope of a secant line joining two points. A 120 km trip in two hours averages 60 km/h even with stops and acceleration. Average hides instant detail.",
      "Calculus question: speedometer speed now? Instantaneous rate at a point, limit of average rates over shrinking intervals. Integration is its inverse: from instantaneous rate to total accumulation. The whole course is these two ideas with precise tools.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — دالة مربع ومعدل متوسط",
          en: "Start here: an easy example first — square function and average rate",
        },
        paragraphs: {
          ar: [
            "دالة f(x)=x²: عند x=2 القيمة 4 وعند x=4 القيمة 16. معدل تغيرها المتوسط بينهما (16−4)/(4−2)=6 وحدات y لكل وحدة x. البرنامج يحسب قيمًا ومعدلًا.",
            "شرح سطرًا سطرًا: (1) def f(x) تعرّف دالة اسمها f مدخلها x، وreturn يعيد x*x مخرجًا. (2) نطبع f(2) وf(4) بتطبيق القاعدة. (3) rate معدل متوسط فرق مخرجين على فرق مدخلين. (4) نطبعه؛ لاحظ أنه ميل خط يصل (2,4) بـ(4,16).",
            "احسب معدلًا بين 4 و5 بيدك (25−16)/1=9 قبل تعديل الكود، ولاحظ المعدل يكبر لأن المنحنى يشتد صعودًا.",
          ],
          en: [
            "Function f(x)=x²: at x=2 value 4, at x=4 value 16. Average rate between them (16−4)/(4−2)=6 y-units per x-unit. Program computes values and rate.",
            "Line by line: (1) def f(x) defines function f with input x; return gives x*x output. (2) print f(2) and f(4) applying rule. (3) rate is average rate: output difference over input difference. (4) print it; note it is slope of line joining (2,4) to (4,16).",
            "Hand-compute rate between 4 and 5, (25−16)/1=9, before editing code; notice rate grows as curve steepens.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def f(x):\n    return x * x\nprint("f(2) =", f(2), "f(4) =", f(4))\nrate = (f(4) - f(2)) / (4 - 2)\nprint("average rate 2 to 4:", rate)',
          explanation: {
            ar: "دالة ومعدل تغير متوسط بميل قاطع.",
            en: "Function and average rate as secant slope.",
          },
          expectedOutput: "f(2) = 4 f(4) = 16\naverage rate 2 to 4: 6.0",
        },
      },
      {
        title: {
          ar: "من الصفر: أدواتك وخريطة الكورس",
          en: "From zero: tools and course map",
        },
        paragraphs: {
          ar: [
            "تحتاج حساب كسور وأسس بسيطًا يراجع داخل الدروس، وPython آلة حساب ورسم عددي لا بديل فهم. المحرر مكان كتابة كود والطرفية مكان تشغيله؛ كل سطر يشرح. ارسم بيدك دائمًا قبل حساب: صورة صحيحة تختصر صيغًا.",
            "خريطة: وحدة نهايات ومشتقات وتطبيقات، ثانية تكامل ومعادلات تفاضلية، ثالثة متسلسلات ومتعدد متغيرات ومشروع. مشتقة وتكامل عكسان يربطان الكل.",
          ],
          en: [
            "You need simple fraction and exponent arithmetic reviewed inside lessons, and Python as calculator and numeric plotter, not understanding substitute. Editor writes code, terminal runs it; every line explained. Always hand-sketch before computing: a correct picture shortens formulas.",
            "Map: unit limits, derivatives, applications; second integrals and differential equations; third series, multivariable, project. Derivative and integral inverses tie all together.",
          ],
        },
      },
      {
        title: {
          ar: "عائلات دوال ستقابلك",
          en: "Function families you will meet",
        },
        paragraphs: {
          ar: [
            "خطية f=mx+b معدل ثابت، تربيعية x² قطع مكافئ، جذر وقلب 1/x، أسية 2^x نمو مضاعف، لوغاريتم ln x عكس أسية، مثلثية sin وcos دورية. كل عائلة شكل ومعدل مميز؛ التعرف عليها من رسم مهارة قبل اشتقاقها.",
            "مجال (Domain) مدخلات مسموحة ومدى (Range) مخرجات محققة: جذر x مجالها x≥0 وقلبها يستثني صفرًا. تجاهل مجال ينتج حلولًا وهمية.",
          ],
          en: [
            "Linear f=mx+b constant rate, quadratic x² parabola, root and reciprocal 1/x, exponential 2^x doubling growth, logarithm ln x inverse exponential, trigonometric sin and cos periodic. Each family has shape and characteristic rate; recognizing from graph is a skill before differentiating.",
            "Domain is allowed inputs, range achieved outputs: sqrt(x) domain x≥0, reciprocal excludes zero. Ignoring domain produces phantom solutions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import math\nfor x in [0, 1, 2, 3]:\n    print(x, "x^2", x*x, "2^x", 2**x, "sin", round(math.sin(x),3))',
          explanation: {
            ar: "قيم عائلات دوال عند نقاط.",
            en: "Function family values at points.",
          },
          expectedOutput:
            "0 x^2 0 2^x 1 sin 0.0\n1 x^2 1 2^x 2 sin 0.841\n2 x^2 4 2^x 4 sin 0.909\n3 x^2 9 2^x 8 sin 0.141",
        },
      },
      {
        title: {
          ar: "سرعة متوسطة ولحظية في رحلة",
          en: "Average and instant speed on a trip",
        },
        paragraphs: {
          ar: [
            "موضع سيارة s(t)=t² كم بعد t ساعة نموذجًا: متوسط سرعة بين 1 و3 هو (9−1)/2=4 كم/ساعة، وبين 2 و2.1 يقترب 4.1، ولحظية عند 2 تساوي 4. تقليص فترة يقرب متوسطًا من لحظي؛ نهاية الدرس التالي تصوغها بدقة.",
            "عداد سرعة يقيس لحظيًا تقريبًا، وعداد مسافة تراكمًا؛ مشتقة وتكامل في لوحة سيارتك.",
          ],
          en: [
            "Car position s(t)=t² km after t hours as model: average speed between 1 and 3 is (9−1)/2=4 km/h, between 2 and 2.1 near 4.1, instantaneous at 2 equals 4. Shrinking interval approaches instant; next lesson's limit formalizes it.",
            "Speedometer measures roughly instantaneous, odometer accumulation; derivative and integral on your dashboard.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def s(t):\n    return t*t\nfor h in [1, 0.5, 0.1, 0.01]:\n    print(h, round((s(2+h)-s(2))/h, 4))",
          explanation: {
            ar: "معدلات متوسطة تتقارب لسرعة لحظية.",
            en: "Average rates converging to instantaneous speed.",
          },
          expectedOutput: "1 5.0\n0.5 4.5\n0.1 4.1\n0.01 4.01",
        },
        table: {
          title: {
            ar: "قرار: أي لغة دالة تستخدم؟",
            en: "Decision: which function language?",
          },
          headers: {
            ar: ["الحاجة", "اللغة", "مثال"],
            en: ["Need", "Language", "Example"],
          },
          rows: [
            {
              cellsAr: ["قيم دقيقة وحساب", "صيغة", "f(x)=x²"],
              cellsEn: ["Exact values and computation", "Formula", "f(x)=x²"],
            },
            {
              cellsAr: ["شكل وسلوك عام", "رسم", "صعود وانحناء"],
              cellsEn: [
                "Shape and general behavior",
                "Graph",
                "Rise and curvature",
              ],
            },
            {
              cellsAr: ["بيانات مقاسة", "جدول", "حرارة كل ساعة"],
              cellsEn: ["Measured data", "Table", "Hourly temperature"],
            },
            {
              cellsAr: ["معدل بين نقطتين", "ميل قاطع", "متوسط سرعة"],
              cellsEn: [
                "Rate between two points",
                "Secant slope",
                "Average speed",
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
          ar: "خطأ: f(x) ضرب f في x",
          en: "Mistake: f(x) as f times x",
        },
        body: {
          ar: "قوسا دالة تطبيق قاعدة على مدخل لا ضرب؛ f(3) مخرج عند 3.",
          en: "Function parentheses apply rule to input, not multiplication; f(3) is output at 3.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معدل متوسط كسرعة لحظة",
          en: "Mistake: average rate as instant speed",
        },
        body: {
          ar: "متوسط رحلة يخفي توقفًا وتسارعًا؛ لحظي نهاية فترات متقلصة.",
          en: "Trip average hides stops and acceleration; instant is shrinking-interval limit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل مجال دالة",
          en: "Mistake: ignoring function domain",
        },
        body: {
          ar: "جذر سالب وقلب صفر غير معرفين حقيقيًا؛ مجال قبل حساب.",
          en: "Negative root and reciprocal zero undefined in reals; domain before computation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قيم ومعدل دالة مكعب",
          en: "Exercise: cube function values and rate",
        },
        prompt: {
          ar: "لدالة f(x)=x³ احسب f(2) وf(3) ومعدل متوسط بينهما.",
          en: "For f(x)=x³ compute f(2), f(3), average rate between them.",
        },
        requirements: {
          ar: ["عوض مباشرة.", "فرق مخرج على فرق مدخل."],
          en: [
            "Substitute directly.",
            "Output difference over input difference.",
          ],
        },
        hint: {
          ar: "8 و27 وفرقهما 19.",
          en: "8 and 27, difference 19.",
        },
        solution: {
          language: "python",
          code: "def f(x):\n    return x**3\nprint(f(2), f(3), (f(3)-f(2))/(3-2))",
          explanation: {
            ar: "قيم 8 و27 ومعدل متوسط 19.",
            en: "Values 8 and 27, average rate 19.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: معدل حرارة",
          en: "Exercise: temperature rate",
        },
        prompt: {
          ar: "حرارة 20 عند ساعة 8 و32 عند ساعة 14. معدل تغير متوسط بوحدات؟",
          en: "Temperature 20 at hour 8, 32 at hour 14. Average rate with units?",
        },
        requirements: {
          ar: ["فرق حرارة على فرق زمن.", "درجة لكل ساعة."],
          en: [
            "Temperature difference over time difference.",
            "Degrees per hour.",
          ],
        },
        hint: {
          ar: "12 درجة على 6 ساعات.",
          en: "12 degrees over 6 hours.",
        },
        solution: {
          language: "python",
          code: 'print((32-20)/(14-8), "degrees per hour")',
          explanation: {
            ar: "درجتان لكل ساعة متوسطًا.",
            en: "Two degrees per hour on average.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دالة مدخل واحد لمخرج واحد.",
      "جدول ورسم وصيغة لغات علاقة واحدة.",
      "معدل متوسط ميل قاطع بوحدات.",
      "لحظي نهاية معدلات متقلصة.",
      "مجال قبل أي حساب.",
    ],
    takeawaysEn: [
      "Function: one input, one output.",
      "Table, graph, formula are relation languages.",
      "Average rate is secant slope with units.",
      "Instantaneous is shrinking-rate limit.",
      "Domain before any computation.",
    ],
    glossary: [
      {
        term: "Function",
        termAr: "دالة",
        definition: {
          ar: "قاعدة تعطي كل مدخل مخرجًا واحدًا.",
          en: "Rule giving each input exactly one output.",
        },
      },
      {
        term: "Domain / Range",
        termAr: "مجال / مدى",
        definition: {
          ar: "مدخلات مسموحة ومخرجات محققة.",
          en: "Allowed inputs and achieved outputs.",
        },
      },
      {
        term: "Slope",
        termAr: "ميل",
        definition: {
          ar: "ارتفاع على امتداد بوحدات y لكل x.",
          en: "Rise over run in y units per x.",
        },
      },
      {
        term: "Average rate of change",
        termAr: "معدل تغير متوسط",
        definition: {
          ar: "فرق مخرجين على فرق مدخلين وميل قاطع.",
          en: "Output difference over input difference, secant slope.",
        },
      },
      {
        term: "Secant line",
        termAr: "خط قاطع",
        definition: {
          ar: "خط يصل نقطتين على منحنى.",
          en: "Line joining two points on a curve.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Functions demo: values and average rate\ndef f(x):\n    return x*x - 3*x + 2\nfor x in range(5):\n    print(x, f(x))\nprint("avg rate 0..4:", (f(4)-f(0))/4)',
    quiz: [
      {
        questionAr: "أي علاقة ليست دالة؟",
        questionEn: "Which relation is not a function?",
        optionsAr: [
          "مدخل واحد له مخرجان مختلفان",
          "كل مدخل مخرج واحد",
          "مخرج يتكرر لمدخلين",
          "خط أفقي",
        ],
        optionsEn: [
          "One input with two different outputs",
          "Each input one output",
          "Output repeats for two inputs",
          "Horizontal line",
        ],
        answer: 0,
        explanationAr: "تعريف دالة يمنع مخرجين لمدخل واحد.",
        explanationEn: "Function definition forbids two outputs for one input.",
      },
      {
        questionAr: "f(x)=2x+1، قيمة f(3)؟",
        questionEn: "f(x)=2x+1, f(3)?",
        optionsAr: ["5", "7", "6", "9"],
        optionsEn: ["5", "7", "6", "9"],
        answer: 1,
        explanationAr: "تعويض: 2×3+1=7.",
        explanationEn: "Substitute: 2×3+1=7.",
      },
      {
        questionAr: "موضع من 10 كم إلى 70 كم في ساعتين. متوسط سرعة؟",
        questionEn: "Position 10 km to 70 km in two hours. Average speed?",
        optionsAr: ["60 كم/ساعة", "35 كم/ساعة", "30 كم/ساعة", "40 كم/ساعة"],
        optionsEn: ["60 km/h", "35 km/h", "30 km/h", "40 km/h"],
        answer: 2,
        explanationAr: "فرق 60 على ساعتين.",
        explanationEn: "Difference 60 over two hours.",
      },
      {
        questionAr: "ميل خط بوحدات درجة لكل ساعة يعني؟",
        questionEn: "Line slope in degrees per hour means?",
        optionsAr: [
          "حرارة قصوى",
          "زمن بداية",
          "لا معنى وحدات",
          "معدل تغير حرارة مع زمن",
        ],
        optionsEn: [
          "Maximum temperature",
          "Start time",
          "No unit meaning",
          "Temperature change rate with time",
        ],
        answer: 3,
        explanationAr: "ميل معدل بوحدات مخرج لكل مدخل.",
        explanationEn: "Slope is rate in output units per input.",
      },
    ],
  },
  {
    slug: "limits-intuition-computation",
    titleAr:
      "النهايات حدسًا وحسابًا (Limits: Intuition and Computation): الاقتراب دون الوصول",
    titleEn: "Limits: intuition and computation — approaching without arriving",
    summaryAr:
      "مفهوم نهاية من جدول ورسم، نهايات جانبية ولا نهائية، قوانين نهايات وحساب جبري بعامل مشترك ومرافق، ونهايات عند لا نهاية وسلوك طرفي.",
    summaryEn:
      "Limit concept from table and graph, one-sided and infinite limits, limit laws and algebraic computation by factoring and conjugates, and limits at infinity and end behavior.",
    duration: "95 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-1",
    prerequisitesAr: [
      "الدرس السابق: التفاضل والتكامل من الصفر (Calculus from Zero): دوال ورسوم ومعدلات تغير قبل أي صيغة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Calculus from zero: functions, graphs, and rates of change before any formula.",
    ],
    objectivesAr: [
      "تعريف نهاية كقيمة اقتراب لا قيمة عند نقطة بالضرورة.",
      "قراءة نهايات جانبية وتمييز وجود نهاية من عدمه.",
      "حساب نهايات بقوانين وتعويض وعامل ومرافق.",
      "وصف نهايات لا نهائية وخطوط تقارب رأسية.",
      "حساب نهايات عند لا نهاية وسلوك طرفي كسري.",
    ],
    objectivesEn: [
      "Define limit as approached value, not necessarily point value.",
      "Read one-sided limits and distinguish existence.",
      "Compute limits by laws, substitution, factoring, conjugates.",
      "Describe infinite limits and vertical asymptotes.",
      "Compute limits at infinity and rational end behavior.",
    ],
    explanationAr: [
      "نهاية (Limit) lim x→a f(x)=L تعني قيم f تقترب من L كلما اقترب x من a، دون اشتراط تعريف أو قيمة عند a نفسها. ثقب في رسم قد تكون نهايته موجودة وقيمته مفقودة أو مختلفة. الاقتراب سلوك جوار لا نقطة.",
      "نهاية يسرى x→a⁻ ويمنى x→a⁺؛ نهاية ثنائية توجد فقط إن تساوتا. قفزة عند نقطة تعني لا نهاية ثنائية. نهاية لا نهائية قيم تكبر بلا حد قرب a وخط تقارب رأسي (Vertical Asymptote)، وهي وصف انفجار لا عدد.",
      "حساب: تعويض مباشر للدوال المستمرة، قوانين جمع وضرب وقسمة نهايات، وعند 0/0 عامل مشترك يختصر أو مرافق للجذور أو إعادة كتابة. 0/0 صورة غير معينة (Indeterminate Form) تخفي نهاية تحتاج جبرًا لا إجابة.",
      "نهاية عند لا نهاية سلوك طرفي: كسرية تقارن درجتي بسط ومقام، وخط تقارب أفقي (Horizontal Asymptote) قيمة اقتراب بعيد. نمو أسي يهزم كثير حدود ولوغاريتم أبطأهما؛ ترتيب نمو يحسم نهايات كثيرة.",
    ],
    explanationEn: [
      "Limit lim x→a f(x)=L means f values approach L as x approaches a, without requiring definition or value at a itself. A graph hole may have existing limit and missing or different value. Approach is neighborhood behavior, not point.",
      "Left limit x→a⁻ and right x→a⁺; two-sided limit exists only if equal. A jump means no two-sided limit. Infinite limit values grow unbounded near a with vertical asymptote, describing explosion, not a number.",
      "Computation: direct substitution for continuous functions, limit laws for sum/product/quotient, and at 0/0 factor cancellation or conjugate for roots or rewriting. 0/0 is an indeterminate form hiding a limit needing algebra, not an answer.",
      "Limit at infinity is end behavior: rational compares numerator and denominator degrees; horizontal asymptote is far-approach value. Exponential growth beats polynomial, logarithm slowest; growth order settles many limits.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "دالة (x²−1)/(x−1) غير معرفة عند x=1 لأن مقامها صفر، لكن قرب 1 تقترب من 2 لأنها تساوي x+1 لكل x≠1. جدول قيم يري الاقتراب من جهتين.",
            "شرح سطرًا سطرًا: (1) f تعرّف الكسر. (2) قائمة قيم تقترب من 1 يسارًا ويمينًا. (3) حلقة تطبع كل x وقيمته؛ لاحظ اقتراب مخرجات من 2 رغم غياب عند 1. (4) تعليق جبري: تحليل بسط يختصر عاملًا. النهاية 2 والقيمة غير معرفة.",
            "جرّب x=0.999 و1.001 وتوقع مخرجين قرب 2 قبل التشغيل، ثم اسأل قيمة عند 1 بالضبط: قسمة صفر.",
          ],
          en: [
            "Function (x²−1)/(x−1) undefined at x=1 as denominator zero, but near 1 approaches 2 because it equals x+1 for all x≠1. A value table shows approach from both sides.",
            "Line by line: (1) f defines fraction. (2) list of values approaching 1 left and right. (3) loop prints each x and value; outputs approach 2 despite absence at 1. (4) algebraic note: factoring numerator cancels a factor. Limit 2, value undefined.",
            "Try x=0.999 and 1.001, predict outputs near 2 before running, then ask value at exactly 1: division by zero.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def f(x):\n    return (x*x - 1) / (x - 1)\nfor x in [0.9, 0.99, 0.999, 1.001, 1.01, 1.1]:\n    print(x, round(f(x), 4))\nprint("limit as x->1 is 2; f(1) undefined")',
          explanation: {
            ar: "نهاية عند ثقب بجدول اقتراب جهتين.",
            en: "Limit at a hole by two-sided approach table.",
          },
          expectedOutput:
            "0.9 1.9\n0.99 1.99\n0.999 1.999\n1.001 2.001\n1.01 2.01\n1.1 2.1\nlimit as x->1 is 2; f(1) undefined",
        },
      },
      {
        title: {
          ar: "نهايات جانبية وقفزات",
          en: "One-sided limits and jumps",
        },
        paragraphs: {
          ar: [
            "دالة درجية شحن: حتى 1 كغ بسعر 5 وفوقه 8. عند 1 يسرى 5 ويمنى 8 فلا نهاية ثنائية. تسعير وضرائب وحدود سرعة نماذج قفزات واقعية؛ سؤال جانب يحدد إجابة.",
            "قيمة عند نقطة قد تساوي إحدى الجانبيتين ولا تصنع نهاية ثنائية.",
          ],
          en: [
            "Step shipping function: up to 1 kg price 5, above it 8. At 1 left limit 5, right 8, no two-sided limit. Pricing, taxes, speed limits are real jump models; side question determines answer.",
            "Point value may equal one side and does not create two-sided limit.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def ship(w):\n    return 5 if w <= 1 else 8\nprint(ship(0.999), ship(1), ship(1.001))",
          explanation: {
            ar: "قفزة سعر عند حد وزن.",
            en: "Price jump at weight threshold.",
          },
          expectedOutput: "5 5 8",
        },
      },
      {
        title: {
          ar: "جبر نهايات: مرافق وجذور",
          en: "Limit algebra: conjugates and roots",
        },
        paragraphs: {
          ar: [
            "نهاية (√(x+4)−2)/x عند صفر صورة 0/0؛ ضرب مرافق (√(x+4)+2) يعطي x/[x(√(x+4)+2)] فيختصر إلى 1/(√(x+4)+2) ونهايته 1/4. مرافق يحول فرق جذور لفرق مربعات.",
            "نهاية sin x/x عند صفر تساوي 1 بالراديان، حجر أساس مشتقة جيب؛ بدرجات تختلف. وحدات زاوية في تفاضل راديان دائمًا.",
          ],
          en: [
            "Limit (√(x+4)−2)/x at zero is 0/0; multiplying conjugate (√(x+4)+2) gives x/[x(√(x+4)+2)], cancel to 1/(√(x+4)+2), limit 1/4. Conjugate turns root difference into square difference.",
            "Limit sin x/x at zero equals 1 in radians, cornerstone of sine derivative; in degrees it differs. Calculus angles are always radians.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nfor x in [0.1, 0.01, 0.001]:\n    print(x, round((math.sqrt(x+4)-2)/x, 4), round(math.sin(x)/x, 4))",
          explanation: {
            ar: "نهايتا مرافق وجيب عدديًا.",
            en: "Conjugate and sine limits numerically.",
          },
          expectedOutput: "0.1 0.2485 0.9983\n0.01 0.2498 1.0\n0.001 0.25 1.0",
        },
      },
      {
        title: {
          ar: "سلوك طرفي وخطوط تقارب",
          en: "End behavior and asymptotes",
        },
        paragraphs: {
          ar: [
            "كسرية (3x²+1)/(x²−5) عند لا نهاية تقترب 3 بقسمة بسط ومقام على x²، وخط أفقي y=3. عند x=√5 مقام صفر ونهاية لا نهائية وخط رأسي. رسم كسرية يقرأ من تقاربات واعتراضات وإشارة.",
            "نموذج تشبع دواء أو تعلم يقترب سقفًا أفقيًا؛ لا نهاية عملية تعني بعيدًا بما يكفي لا زمنًا حرفيًا لا نهائيًا.",
          ],
          en: [
            "Rational (3x²+1)/(x²−5) at infinity approaches 3 dividing numerator and denominator by x², horizontal line y=3. At x=√5 denominator zero, infinite limit, vertical line. Rational graph reads from asymptotes, intercepts, sign.",
            "Drug saturation or learning model approaches horizontal ceiling; practical infinity means far enough, not literal endless time.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for x in [10, 100, 1000]:\n    print(x, round((3*x*x+1)/(x*x-5), 4))",
          explanation: {
            ar: "اقتراب كسرية من خط أفقي.",
            en: "Rational approaching horizontal asymptote.",
          },
          expectedOutput: "10 3.1684\n100 3.0016\n1000 3.0",
        },
        table: {
          title: {
            ar: "قرار: نهاية بأي طريقة؟",
            en: "Decision: limit by which method?",
          },
          headers: {
            ar: ["الصورة", "الطريقة", "مثال"],
            en: ["Form", "Method", "Example"],
          },
          rows: [
            {
              cellsAr: ["تعويض يعطي عددًا", "تعويض مباشر", "كثير حدود"],
              cellsEn: [
                "Substitution gives number",
                "Direct substitution",
                "Polynomial",
              ],
            },
            {
              cellsAr: ["0/0 بعامل مشترك", "تحليل واختصار", "(x²−1)/(x−1)"],
              cellsEn: [
                "0/0 common factor",
                "Factor and cancel",
                "(x²−1)/(x−1)",
              ],
            },
            {
              cellsAr: ["0/0 بجذور", "ضرب مرافق", "(√(x+4)−2)/x"],
              cellsEn: ["0/0 with roots", "Conjugate multiply", "(√(x+4)−2)/x"],
            },
            {
              cellsAr: [
                "x إلى لا نهاية كسرية",
                "درجات وقسمة قوة عليا",
                "خط أفقي",
              ],
              cellsEn: [
                "x to infinity rational",
                "Degrees, divide top power",
                "Horizontal asymptote",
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
          ar: "خطأ: نهاية تساوي قيمة نقطة دائمًا",
          en: "Mistake: limit always equals point value",
        },
        body: {
          ar: "ثقب وقفزة يفصلانهما؛ نهاية جوار وقيمة نقطة سؤالان.",
          en: "Hole and jump separate them; neighborhood limit and point value are two questions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: 0/0 إجابة صفر أو واحد",
          en: "Mistake: 0/0 answer zero or one",
        },
        body: {
          ar: "صورة غير معينة تحتاج جبرًا أو قاعدة لاحقة؛ قد تكون أي قيمة.",
          en: "Indeterminate form needs algebra or later rule; could be any value.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: درجات في نهاية جيب",
          en: "Mistake: degrees in sine limit",
        },
        body: {
          ar: "sin x/x إلى 1 بالراديان فقط؛ تفاضل مثلثي راديان دائمًا.",
          en: "sin x/x to 1 in radians only; trigonometric calculus always radians.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نهاية بعامل مشترك",
          en: "Exercise: limit by factoring",
        },
        prompt: {
          ar: "احسب نهاية (x²−9)/(x−3) عند 3 جبريًا وعدديًا بقيم قريبة.",
          en: "Compute limit (x²−9)/(x−3) at 3 algebraically and numerically nearby.",
        },
        requirements: {
          ar: ["حلل فرق مربعين.", "جدول جهتين."],
          en: ["Factor difference of squares.", "Two-sided table."],
        },
        hint: {
          ar: "تساوي x+3 لغير 3.",
          en: "Equals x+3 for x≠3.",
        },
        solution: {
          language: "python",
          code: 'for x in [2.99, 3.01]:\n    print(x, round((x*x-9)/(x-3),3))\nprint("limit = 6")',
          explanation: {
            ar: "نهاية 6 وقيمة عند 3 غير معرفة.",
            en: "Limit 6, value at 3 undefined.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نهاية عند لا نهاية",
          en: "Exercise: limit at infinity",
        },
        prompt: {
          ar: "احسب نهاية (5x+2)/(2x−1) عند لا نهاية واشرح بدرجات.",
          en: "Compute limit (5x+2)/(2x−1) at infinity and explain by degrees.",
        },
        requirements: {
          ar: ["اقسم على x.", "نسبة معاملين قائدين."],
          en: ["Divide by x.", "Ratio of leading coefficients."],
        },
        hint: {
          ar: "درجتان متساويتان.",
          en: "Equal degrees.",
        },
        solution: {
          language: "python",
          code: 'for x in [10,100,1000]:\n    print(round((5*x+2)/(2*x-1),4))\nprint("limit = 2.5")',
          explanation: {
            ar: "تقترب 2.5 خطًا أفقيًا.",
            en: "Approaches 2.5 horizontal asymptote.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نهاية اقتراب جوار لا قيمة نقطة.",
      "جانبيتان متساويتان لنهاية ثنائية.",
      "0/0 تحتاج جبرًا لا إجابة.",
      "لا نهائية انفجار وخط رأسي.",
      "طرفي كسرية بدرجات وخط أفقي.",
    ],
    takeawaysEn: [
      "Limit is neighborhood approach, not point value.",
      "Equal one-sided limits make two-sided.",
      "0/0 needs algebra, not an answer.",
      "Infinite limit is explosion, vertical asymptote.",
      "Rational end behavior by degrees, horizontal asymptote.",
    ],
    glossary: [
      {
        term: "Limit",
        termAr: "نهاية",
        definition: {
          ar: "قيمة تقتربها دالة قرب مدخل معين.",
          en: "Value function approaches near an input.",
        },
      },
      {
        term: "One-sided limit",
        termAr: "نهاية جانبية",
        definition: {
          ar: "اقتراب من يسار أو يمين فقط.",
          en: "Approach from left or right only.",
        },
      },
      {
        term: "Indeterminate form",
        termAr: "صورة غير معينة",
        definition: {
          ar: "صورة ك0/0 لا تحدد نهاية بلا عمل إضافي.",
          en: "Form like 0/0 not determining limit without more work.",
        },
      },
      {
        term: "Asymptote",
        termAr: "خط تقارب",
        definition: {
          ar: "خط يقتربه منحنى بلا وصول لازم.",
          en: "Line curve approaches without necessary arrival.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Limits demo: approach a hole\ndef f(x):\n    return (x*x-4)/(x-2)\nfor x in [1.9,1.99,2.01,2.1]:\n    print(x, round(f(x),3))",
    quiz: [
      {
        questionAr: "نهاية يسرى 3 ويمنى 5 عند نقطة. نهاية ثنائية؟",
        questionEn: "Left limit 3, right 5 at a point. Two-sided limit?",
        optionsAr: ["4 متوسطهما", "غير موجودة", "3", "5"],
        optionsEn: ["4, their average", "Does not exist", "3", "5"],
        answer: 1,
        explanationAr: "تساوي جانبيتين شرط وجود.",
        explanationEn: "Equal one-sided limits required.",
      },
      {
        questionAr: "نهاية (x²−4)/(x−2) عند 2؟",
        questionEn: "Limit (x²−4)/(x−2) at 2?",
        optionsAr: ["غير معرفة فلا نهاية", "0", "4", "2"],
        optionsEn: ["Undefined so no limit", "0", "4", "2"],
        answer: 2,
        explanationAr: "تساوي x+2 قرب 2 فتقترب 4.",
        explanationEn: "Equals x+2 near 2, approaches 4.",
      },
      {
        questionAr: "نهاية 1/x عند صفر من يمين؟",
        questionEn: "Limit 1/x at zero from right?",
        optionsAr: ["0", "1", "−∞", "+∞ انفجار موجب"],
        optionsEn: ["0", "1", "−∞", "+∞ positive explosion"],
        answer: 3,
        explanationAr: "مقام موجب صغير يعطي قيمة موجبة ضخمة.",
        explanationEn: "Small positive denominator gives huge positive value.",
      },
      {
        questionAr: "نهاية (2x²)/(x²+1) عند لا نهاية؟",
        questionEn: "Limit (2x²)/(x²+1) at infinity?",
        optionsAr: ["2", "0", "∞", "1"],
        optionsEn: ["2", "0", "∞", "1"],
        answer: 0,
        explanationAr: "درجتان متساويتان نسبة قائدين 2.",
        explanationEn: "Equal degrees, leading ratio 2.",
      },
    ],
  },
  {
    slug: "continuity-intermediate-value",
    titleAr:
      "الاستمرارية ونظرية القيمة الوسيطة (Continuity and the Intermediate Value Theorem): رسم بلا رفع قلم",
    titleEn:
      "Continuity and the intermediate value theorem: drawing without lifting the pen",
    summaryAr:
      "شروط استمرارية عند نقطة وعلى فترة، أنواع انقطاع قابلة إزالة وقفزة ولا نهائي، نظرية قيمة وسيطة ووجود جذور، واستمرارية عائلات دوال وتركيبها.",
    summaryEn:
      "Continuity conditions at a point and on an interval, removable, jump, and infinite discontinuities, intermediate value theorem and root existence, and continuity of function families and compositions.",
    duration: "90 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-1",
    prerequisitesAr: [
      "الدرس السابق: النهايات حدسًا وحسابًا (Limits: Intuition and Computation): الاقتراب دون الوصول.",
    ],
    prerequisitesEn: [
      "Previous lesson: Limits: intuition and computation — approaching without arriving.",
    ],
    objectivesAr: [
      "فحص استمرارية بثلاثة شروط: تعريف ونهاية وتساوٍ.",
      "تصنيف انقطاع قابل إزالة وقفزة ولا نهائي.",
      "إثبات وجود جذر بقيمة وسيطة وإشارة طرفين.",
      "استخدام استمرارية كثيرات حدود وكسريات وتركيب.",
      "تمييز استمرارية من قابلية اشتقاق بزاوية حادة.",
    ],
    objectivesEn: [
      "Check continuity by three conditions: defined, limit, equality.",
      "Classify removable, jump, infinite discontinuities.",
      "Prove root existence by intermediate value and endpoint signs.",
      "Use continuity of polynomials, rationals, compositions.",
      "Distinguish continuity from differentiability at a corner.",
    ],
    explanationAr: [
      "استمرارية (Continuity) عند a: f(a) معرفة، ونهاية عند a موجودة، ومتساويتان. رسم بلا قفز أو ثقب أو انفجار عند نقطة. على فترة كل نقاطها، وطرفا مغلقة بجانبية مناسبة. كثيرات حدود مستمرة everywhere، وكسرية حيث مقامها غير صفر، وجذر ولوغاريتم ومثلثية على مجالاتها، وتركيب مستمرتين مستمر.",
      "انقطاع قابل إزالة (Removable) ثقب نهاية موجودة وقيمة مفقودة/مختلفة يصلح بتعريف نقطة. قفزة (Jump) جانبيتان مختلفتان. لا نهائي (Infinite) خط رأسي. تصنيف يحدد إصلاحًا أو نموذجًا واقعيًا كتسعير درج.",
      "نظرية قيمة وسيطة (Intermediate Value Theorem, IVT): دالة مستمرة على [a,b] تأخذ كل قيمة بين f(a) وf(b). إشارتان مختلفتان تعني جذرًا بينهما؛ تنصيف فترة عدديًا يطارد جذرًا بدقة. وجود مضمون لا صيغة مغلقة.",
      "استمرارية لا تعني نعومة: |x| مستمرة عند صفر بزاوية حادة غير قابلة اشتقاق هناك. قابلية اشتقاق تستلزم استمرارية وعكسها غير صحيح؛ درس مشتقة يبني على هذا الفرق.",
    ],
    explanationEn: [
      "Continuity at a: f(a) defined, limit at a exists, and they are equal. Graph without jump, hole, or explosion at the point. On an interval, all its points, closed endpoints by suitable one-sided limits. Polynomials continuous everywhere, rationals where denominator nonzero, root/log/trig on domains, composition of continuous is continuous.",
      "Removable discontinuity is a hole with existing limit and missing/different value, fixable by defining point. Jump has unequal one-sided limits. Infinite has vertical asymptote. Classification determines repair or realistic model like step pricing.",
      "Intermediate value theorem: continuous function on [a,b] takes every value between f(a) and f(b). Opposite signs mean a root between; interval bisection numerically hunts root precisely. Guaranteed existence, not closed formula.",
      "Continuity does not mean smoothness: |x| continuous at zero with sharp corner, not differentiable there. Differentiability implies continuity, converse false; derivative lesson builds on this difference.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "دالة (x²−1)/(x−1) ثقبها عند 1 قابل إزالة: نهاية 2، فتعريف f(1)=2 يجعلها مستمرة ومساوية x+1. البرنامج يفحص قرب النقطة وقيمتها بعد إصلاح.",
            "شرح سطرًا سطرًا: (1) f تعيد 2 عند x=1 تعريف إصلاح، والكسر غيرها؛ شرط if يفرع. (2) قيم قرب 1 من جهتين تقترب 2. (3) f(1) تساوي نهاية فشروط استمرارية تتحقق. قارن قبل إصلاح: قيمة مفقودة فانقطاع.",
            "غيّر قيمة إصلاح إلى 5 ولاحظ قفزة نقطة رغم نهاية 2: تعريف خاطئ لا يصلح ثقبًا.",
          ],
          en: [
            "Function (x²−1)/(x−1) hole at 1 is removable: limit 2, defining f(1)=2 makes it continuous and equal x+1. Program checks near point and repaired value.",
            "Line by line: (1) f returns 2 at x=1 as repair definition, fraction otherwise; if branches. (2) values near 1 both sides approach 2. (3) f(1) equals limit so continuity conditions hold. Compare before repair: missing value, discontinuity.",
            "Change repair value to 5 and see point jump despite limit 2: wrong definition does not fix hole.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def f(x):\n    if x == 1:\n        return 2\n    return (x*x - 1) / (x - 1)\nfor x in [0.99, 1, 1.01]:\n    print(x, round(f(x), 3))",
          explanation: {
            ar: "إصلاح ثقب قابل إزالة بتعريف نقطة.",
            en: "Repairing removable hole by defining point.",
          },
          expectedOutput: "0.99 1.99\n1 2\n1.01 2.01",
        },
      },
      {
        title: {
          ar: "جذر مضمون وتنصيف عددي",
          en: "Guaranteed root and numeric bisection",
        },
        paragraphs: {
          ar: [
            "f(x)=x³−x−2 مستمرة، f(1)=−2 وf(2)=4 فجذر بينهما بقيمة وسيطة. تنصيف يختار نصفًا بإشارتين مختلفتين ويضيق حتى دقة مطلوبة؛ خوارزمية جذور بسيطة مضمونة باستمرارية.",
            "لا إشارة مختلفة لا يعني لا جذر؛ قد يمس منحنى محورًا ويعود. IVT شرط كافٍ لا لازم.",
          ],
          en: [
            "f(x)=x³−x−2 continuous, f(1)=−2, f(2)=4, so root between by IVT. Bisection chooses half with opposite signs and narrows to required precision; simple root algorithm guaranteed by continuity.",
            "No sign change does not mean no root; curve may touch axis and return. IVT is sufficient, not necessary.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def f(x):\n    return x**3 - x - 2\na, b = 1.0, 2.0\nfor _ in range(20):\n    m = (a+b)/2\n    if f(a)*f(m) <= 0:\n        b = m\n    else:\n        a = m\nprint(round((a+b)/2, 6), round(f((a+b)/2), 6))",
          explanation: {
            ar: "تنصيف جذر مضمون بقيمة وسيطة.",
            en: "Bisecting IVT-guaranteed root.",
          },
          expectedOutput: "1.52138 1e-06",
        },
      },
      {
        title: {
          ar: "استمرارية نماذج واقعية",
          en: "Continuity of real models",
        },
        paragraphs: {
          ar: [
            "موضع سيارة مستمر زمنيًا لا يقفز، وسرعتها قد تتغير بسرعة لكن بلا قفز فيزيائي مثالي. رصيد بنكي يقفز بمعاملات، وسعر سهم يقفز بأخبار. اختيار نموذج مستمر أو درج قرار ظاهرة لا ذوق رياضي.",
            "حساس يقيس بعينات متقطعة يرسم درجًا تقريبًا لظاهرة مستمرة؛ دقة عينة تحدد خطأ.",
          ],
          en: [
            "Car position is continuous in time, does not teleport; velocity may change rapidly without ideal physical jump. Bank balance jumps by transactions, stock price by news. Continuous or step model choice is phenomenon decision, not mathematical taste.",
            "A sensor sampling discretely draws steps approximating continuous phenomenon; sample resolution determines error.",
          ],
        },
      },
      {
        title: {
          ar: "زاوية حادة: مستمر غير ناعم",
          en: "Sharp corner: continuous, not smooth",
        },
        paragraphs: {
          ar: [
            "|x| عند صفر قيمتها ونهايتها صفر فمستمرة، وميل يسارها −1 ويمينها +1 فلا مشتقة. رسم بلا رفع قلم لكن بزاوية. دوال كلفة وغرامات بزوايا عند حدود شائعة؛ تحسين عند زاوية يحتاج فحص جانبي.",
            "قابلية اشتقاق أقوى من استمرارية؛ كل مشتقة مستمرة وليس كل مستمر مشتقًا.",
          ],
          en: [
            "|x| at zero value and limit zero, continuous; left slope −1, right +1, no derivative. Drawn without lifting pen but with corner. Cost and penalty functions with threshold corners are common; optimization at corner needs side checks.",
            "Differentiability is stronger than continuity; every differentiable is continuous, not every continuous differentiable.",
          ],
        },
        code: {
          language: "python",
          snippet: "for x in [-0.1, 0, 0.1]:\n    print(x, abs(x))",
          explanation: {
            ar: "قيم مطلقة حول زاوية صفر.",
            en: "Absolute values around zero corner.",
          },
          expectedOutput: "-0.1 0.1\n0 0\n0.1 0.1",
        },
        table: {
          title: {
            ar: "قرار: انقطاع بأي نوع؟",
            en: "Decision: discontinuity of which type?",
          },
          headers: {
            ar: ["الصورة", "النوع", "إصلاح/معنى"],
            en: ["Picture", "Type", "Repair/meaning"],
          },
          rows: [
            {
              cellsAr: ["ثقب ونهاية موجودة", "قابل إزالة", "عرّف قيمة نهاية"],
              cellsEn: [
                "Hole, limit exists",
                "Removable",
                "Define limit value",
              ],
            },
            {
              cellsAr: ["جانبيتان مختلفتان", "قفزة", "نموذج درج واقعي"],
              cellsEn: ["Unequal one-sided", "Jump", "Real step model"],
            },
            {
              cellsAr: ["قيم تنفجر قرب نقطة", "لا نهائي", "خط تقارب رأسي"],
              cellsEn: [
                "Values explode near point",
                "Infinite",
                "Vertical asymptote",
              ],
            },
            {
              cellsAr: ["زاوية حادة متصلة", "مستمر غير مشتق", "فحص ميل جانبي"],
              cellsEn: [
                "Connected sharp corner",
                "Continuous not differentiable",
                "Check side slopes",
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
          ar: "خطأ: مستمرة لأن رسمها يبدو متصلًا بعيدًا",
          en: "Mistake: continuous because graph looks connected from afar",
        },
        body: {
          ar: "ثقب نقطة قد يخفى؛ افحص شروطًا ثلاثًا جبريًا عند نقاط مشبوهة.",
          en: "Point hole may hide; check three conditions algebraically at suspect points.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: IVT بلا استمرارية",
          en: "Mistake: IVT without continuity",
        },
        body: {
          ar: "قفزة قد تتخطى قيمة وسيطة بلا أخذها؛ استمرارية شرط نظرية.",
          en: "Jump may skip intermediate value without taking it; continuity is theorem condition.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مستمر يعني قابل اشتقاق",
          en: "Mistake: continuous means differentiable",
        },
        body: {
          ar: "زاوية |x| مستمرة بلا مشتقة عند صفر.",
          en: "|x| corner continuous without derivative at zero.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إصلاح ثقب",
          en: "Exercise: repairing a hole",
        },
        prompt: {
          ar: "دالة (x²−9)/(x−3) لغير 3. ما قيمة تعريف عند 3 لاستمرارية؟",
          en: "Function (x²−9)/(x−3) for x≠3. Defining value at 3 for continuity?",
        },
        requirements: {
          ar: ["نهاية عند 3 أولًا.", "قيمة تساوي نهاية."],
          en: ["Limit at 3 first.", "Value equals limit."],
        },
        hint: {
          ar: "تساوي x+3 قرب 3.",
          en: "Equals x+3 near 3.",
        },
        solution: {
          language: "python",
          code: 'for x in [2.99,3.01]:\n    print(round((x*x-9)/(x-3),3))\nprint("define f(3)=6")',
          explanation: {
            ar: "تعريف 6 يصلح ثقبًا قابل إزالة.",
            en: "Defining 6 repairs removable hole.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جذر بقيمة وسيطة",
          en: "Exercise: root by IVT",
        },
        prompt: {
          ar: "أثبت جذرًا لx²−5 بين 2 و3 وحدده بتنصيف خمس خطوات برمجيًا.",
          en: "Prove root of x²−5 between 2 and 3 and locate by five bisection steps in code.",
        },
        requirements: {
          ar: ["إشارتا طرفين.", "تنصيف يحفظ إشارتين."],
          en: ["Endpoint signs.", "Bisection preserves opposite signs."],
        },
        hint: {
          ar: "f(2)=−1 وf(3)=4.",
          en: "f(2)=−1, f(3)=4.",
        },
        solution: {
          language: "python",
          code: "def f(x): return x*x-5\na,b=2.0,3.0\nfor _ in range(5):\n    m=(a+b)/2\n    if f(a)*f(m)<=0: b=m\n    else: a=m\nprint(round(a,4), round(b,4))",
          explanation: {
            ar: "فترة ضيقة حول جذر 5 التربيعي.",
            en: "Narrow interval around sqrt(5).",
          },
        },
      },
    ],
    takeawaysAr: [
      "استمرارية تعريف ونهاية وتساوٍ.",
      "ثقب قابل إزالة وقفزة ولا نهائي أنواع.",
      "قيمة وسيطة تضمن جذورًا بإشارتين.",
      "كثيرات حدود مستمرة وكسرية بمجالها.",
      "مستمر قد يكون بزاوية غير مشتقة.",
    ],
    takeawaysEn: [
      "Continuity: defined, limit, equality.",
      "Removable hole, jump, infinite types.",
      "IVT guarantees roots by opposite signs.",
      "Polynomials continuous; rationals on domain.",
      "Continuous may have non-differentiable corner.",
    ],
    glossary: [
      {
        term: "Continuity",
        termAr: "استمرارية",
        definition: {
          ar: "نهاية عند نقطة تساوي قيمتها المعرفة.",
          en: "Limit at point equals defined value.",
        },
      },
      {
        term: "Removable discontinuity",
        termAr: "انقطاع قابل إزالة",
        definition: {
          ar: "ثقب نهاية موجودة يصلح بتعريف نقطة.",
          en: "Hole with existing limit fixable by point definition.",
        },
      },
      {
        term: "Jump discontinuity",
        termAr: "انقطاع قفزة",
        definition: {
          ar: "نهايتان جانبيتان مختلفتان.",
          en: "Unequal one-sided limits.",
        },
      },
      {
        term: "Intermediate value theorem",
        termAr: "نظرية قيمة وسيطة",
        definition: {
          ar: "مستمرة تأخذ كل قيمة بين طرفي فترة.",
          en: "Continuous takes every value between interval endpoints.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Continuity demo: IVT sign change\ndef f(x): return x**3-x-2\nprint(f(1), f(2), "root between by IVT")',
    quiz: [
      {
        questionAr: "نهاية عند a تساوي 5 وقيمة f(a)=5 ومعرفة. حكم؟",
        questionEn: "Limit at a is 5, f(a)=5 defined. Verdict?",
        optionsAr: ["قفزة", "ثقب", "مستمرة عند a", "لا نهائي"],
        optionsEn: ["Jump", "Hole", "Continuous at a", "Infinite"],
        answer: 2,
        explanationAr: "شروط ثلاثة متحققة.",
        explanationEn: "Three conditions hold.",
      },
      {
        questionAr: "مستمرة على [0,2] وf(0)=−1 وf(2)=3. مضمون؟",
        questionEn: "Continuous on [0,2], f(0)=−1, f(2)=3. Guaranteed?",
        optionsAr: [
          "جذر عند طرف حتمًا",
          "تزايد دائمًا",
          "مشتقة صفر",
          "قيمة صفر عند نقطة بينهما",
        ],
        optionsEn: [
          "Root at endpoint necessarily",
          "Always increasing",
          "Derivative zero",
          "Zero value at some point between",
        ],
        answer: 3,
        explanationAr: "قيمة وسيطة بين −1 و3 تشمل صفرًا.",
        explanationEn: "Intermediate values between −1 and 3 include zero.",
      },
      {
        questionAr: "|x| عند صفر؟",
        questionEn: "|x| at zero?",
        optionsAr: [
          "مستمرة غير قابلة اشتقاق",
          "منقطعة قفزة",
          "قابلة اشتقاق بميل صفر",
          "غير معرفة",
        ],
        optionsEn: [
          "Continuous, not differentiable",
          "Jump discontinuous",
          "Differentiable slope zero",
          "Undefined",
        ],
        answer: 0,
        explanationAr: "زاوية بميلين جانبيين مختلفين.",
        explanationEn: "Corner with different side slopes.",
      },
      {
        questionAr: "كسرية مقامها صفر عند نقطة ونهايتها منتهية وقيمتها مفقودة؟",
        questionEn:
          "Rational denominator zero at point, finite limit, value missing?",
        optionsAr: [
          "مستمرة",
          "انقطاع قابل إزالة غالبًا",
          "لا نهائي حتمًا",
          "قفزة حتمًا",
        ],
        optionsEn: [
          "Continuous",
          "Usually removable discontinuity",
          "Necessarily infinite",
          "Necessarily jump",
        ],
        answer: 1,
        explanationAr: "ثقب نهاية موجودة يصلح بتعريف.",
        explanationEn: "Hole with existing limit fixable by definition.",
      },
    ],
  },
  {
    slug: "derivative-definition-tangent",
    titleAr:
      "المشتقة تعريفًا ومماسًا (Derivative Definition and Tangent Line): معدل لحظي من نهاية قاطع",
    titleEn:
      "Derivative definition and tangent line: instantaneous rate from secant limit",
    summaryAr:
      "تعريف مشتقة كنهاية خارج قسمة فرق، حسابها من تعريف لدوال بسيطة، خط مماس وتقريب خطي، رموز مشتقة ووحدات، وقابلية اشتقاق وشروطها.",
    summaryEn:
      "Derivative definition as difference-quotient limit, computing from definition for simple functions, tangent line and linear approximation, derivative notation and units, and differentiability conditions.",
    duration: "95 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-1",
    prerequisitesAr: [
      "الدرس السابق: الاستمرارية ونظرية القيمة الوسيطة (Continuity and the Intermediate Value Theorem): رسم بلا رفع قلم.",
    ],
    prerequisitesEn: [
      "Previous lesson: Continuity and the intermediate value theorem: drawing without lifting the pen.",
    ],
    objectivesAr: [
      "اشتقاق مشتقة من نهاية معدلات متوسطة متقلصة.",
      "حساب مشتقة x² وخطية وجذر من تعريف.",
      "بناء معادلة مماس عند نقطة وتفسير ميله.",
      "استخدام تقريب خطي قرب نقطة وتقدير خطأ حدسي.",
      "فحص قابلية اشتقاق عند زاوية وقفزة وعمودي.",
    ],
    objectivesEn: [
      "Derive derivative from shrinking average-rate limit.",
      "Compute derivative of x², linear, root from definition.",
      "Build tangent line equation at a point and interpret slope.",
      "Use linear approximation near a point and intuitive error.",
      "Check differentiability at corner, jump, vertical tangent.",
    ],
    explanationAr: [
      "مشتقة (Derivative) f'(a)=lim h→0 [f(a+h)−f(a)]/h نهاية معدلات متوسطة على فترات تتقلص حول a. هي ميل مماس (Tangent Line) ومعدل لحظي بوحدات y لكل x. دالة مشتقة f'(x) تعطي ميلًا عند كل x حيث توجد.",
      "لx²: [(x+h)²−x²]/h = 2x+h → 2x. عند x=3 ميل 6: قربها زيادة x بوحدة تزيد y بنحو 6. مماس عند (3,9): y=9+6(x−3). تقريب خطي (Linear Approximation) يستخدم مماسًا بديل منحنى قرب نقطة ويتحسن قربها.",
      "رموز: f'(x) وdy/dx وdf/dx معانٍ واحدة بسياقات؛ dy/dx ليست كسرًا عاديًا رغم سلوك شبيه أحيانًا. مشتقة ثانية f'' معدل تغير ميل وانحناء وتسارع إن موضعًا.",
      "قابلية اشتقاق عند نقطة تستلزم استمرارية وميلًا جانبيًا واحدًا منتهيًا. قفزة وثقب وزاوية ومماس عمودي تمنعها. سرعة لحظية وتكلفة حدية ونمو لحظي تطبيقات معدل واحد.",
    ],
    explanationEn: [
      "Derivative f'(a)=lim h→0 [f(a+h)−f(a)]/h is limit of average rates over shrinking intervals around a. It is tangent slope and instantaneous rate in y units per x. Derivative function f'(x) gives slope at each x where it exists.",
      "For x²: [(x+h)²−x²]/h = 2x+h → 2x. At x=3 slope 6: near it, one x-unit increase raises y about 6. Tangent at (3,9): y=9+6(x−3). Linear approximation uses tangent instead of curve near point, improving closer.",
      "Notation f'(x), dy/dx, df/dx same meaning in contexts; dy/dx is not ordinary fraction despite sometimes fraction-like behavior. Second derivative f'' is slope change rate, curvature, acceleration if position.",
      "Differentiability at a point requires continuity and one finite side slope. Jump, hole, corner, vertical tangent prevent it. Instantaneous velocity, marginal cost, instantaneous growth are one rate's applications.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مشتقة x² عند 3 من معدلات متوسطة: فترات h أصغر تعطي خارج قسمة يقترب 6. البرنامج يري التقارب عدديًا قبل جبر التعريف.",
            "شرح سطرًا سطرًا: (1) f دالة مربع. (2) قيم h تتقلص نحو صفر. (3) خارج قسمة فرق [f(3+h)−f(3)]/h معدل متوسط. (4) نطبع؛ اقتراب 6 هو مشتقة. لاحظ h لا يساوي صفرًا أبدًا في حساب، نهاية فقط.",
            "جرّب h سالبة صغيرة وتوقع اقتراب 6 من تحت، ثم نقطة x=0 وتوقع ميلًا صفرًا لقاع قطع.",
          ],
          en: [
            "Derivative of x² at 3 from average rates: smaller h intervals give quotients approaching 6. Program shows numeric convergence before definition algebra.",
            "Line by line: (1) f square function. (2) h values shrink toward zero. (3) difference quotient [f(3+h)−f(3)]/h is average rate. (4) print; approaching 6 is derivative. Note h never equals zero in computation, only limit.",
            "Try small negative h, predict approach to 6 from below, then point x=0 predicting zero slope at parabola bottom.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def f(x):\n    return x * x\nfor h in [1, 0.5, 0.1, 0.01, 0.001]:\n    print(h, round((f(3+h)-f(3))/h, 4))\nprint("derivative at 3 is 6")',
          explanation: {
            ar: "خارج قسمة فرق يتقارب لمشتقة.",
            en: "Difference quotient converging to derivative.",
          },
          expectedOutput:
            "1 7.0\n0.5 6.5\n0.1 6.1\n0.01 6.01\n0.001 6.001\nderivative at 3 is 6",
        },
      },
      {
        title: {
          ar: "من تعريف: جذر وقلب",
          en: "From definition: root and reciprocal",
        },
        paragraphs: {
          ar: [
            "مشتقة √x بمرافق خارج قسمة تعطي 1/(2√x): ميل يتناقص مع x وينفجر قرب صفر بمماس عمودي. مشتقة 1/x هي −1/x² سالبة دائمًا لموجب x. تعريف مرة يولد قواعد درس تالٍ.",
            "حساب تعريف لكل دالة مرهق؛ قواعد اشتقاق اختصارات مبرهنة لا سحر.",
          ],
          en: [
            "Derivative of √x by conjugate difference quotient gives 1/(2√x): slope decreases with x, explodes near zero with vertical tangent. Derivative of 1/x is −1/x², always negative for positive x. Definition once generates next lesson's rules.",
            "Definition computation for every function is tedious; derivative rules are proven shortcuts, not magic.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nfor x in [1,4,9]:\n    print(x, round(1/(2*math.sqrt(x)),3), round(-1/x**2,3))",
          explanation: {
            ar: "ميلا جذر وقلب عند نقاط.",
            en: "Root and reciprocal slopes at points.",
          },
          expectedOutput: "1 0.5 -1.0\n4 0.25 -0.062\n9 0.167 -0.012",
        },
      },
      {
        title: {
          ar: "تقريب خطي عملي",
          en: "Practical linear approximation",
        },
        paragraphs: {
          ar: [
            "√10 قرب 9: مماس جذر عند 9 قيمته 3 وميله 1/6، فتقريب 3+1/6≈3.167 مقابل حقيقي 3.162. آلة حاسبة قبل إلكترونيات وتقدير هندسي سريع وتحديث نموذج محلي كلها تقريب خطي. خطأ يكبر ببعد وانحناء.",
            "تفاضل dy=f'(x)dx تغير تقريبي صغير؛ قياس خطأ أداة ينتقل لمخرج بمشتقة.",
          ],
          en: [
            "√10 near 9: root tangent at 9 value 3 slope 1/6, approximation 3+1/6≈3.167 versus true 3.162. Pre-electronic calculators, quick engineering estimates, local model updates are linear approximation. Error grows with distance and curvature.",
            "Differential dy=f'(x)dx is approximate small change; instrument measurement error transfers to output by derivative.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\napprox = 3 + 1/6\nprint(round(approx,4), round(math.sqrt(10),4))",
          explanation: {
            ar: "تقريب جذر عشرة بمماس.",
            en: "Approximating sqrt(10) by tangent.",
          },
          expectedOutput: "3.1667 3.1623",
        },
      },
      {
        title: {
          ar: "كلفة حدية وسرعة وتسارع",
          en: "Marginal cost, velocity, acceleration",
        },
        paragraphs: {
          ar: [
            "كلفة إنتاج C(q) مشتقتها كلفة حدية (Marginal Cost) وحدة إضافية تقريبًا؛ قرار إنتاج يقارنها بسعر. موضع s(t) مشتقته سرعة وثانيته تسارع. وحدات مشتقة تكشف معنى: دينار لكل وحدة ومتر لكل ثانية.",
            "مشتقة صفر عند قمة أو قاع أو نقطة انعطاف أفقية؛ سياق يميز.",
          ],
          en: [
            "Production cost C(q) derivative is marginal cost of approximately one more unit; production decision compares with price. Position s(t) derivative velocity, second acceleration. Derivative units reveal meaning: dinars per unit, meters per second.",
            "Zero derivative at peak, valley, or horizontal inflection; context distinguishes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def C(q): return 100 + 5*q + 0.1*q*q\nfor q in [0,10,20]:\n    print(q, "marginal approx", 5+0.2*q)',
          explanation: {
            ar: "كلفة حدية متزايدة مع إنتاج.",
            en: "Marginal cost rising with production.",
          },
          expectedOutput:
            "0 marginal approx 5.0\n10 marginal approx 7.0\n20 marginal approx 9.0",
        },
        table: {
          title: {
            ar: "قرار: مشتقة عند نقطة؟",
            en: "Decision: derivative at a point?",
          },
          headers: {
            ar: ["الصورة", "قابلية", "سبب"],
            en: ["Picture", "Differentiable?", "Reason"],
          },
          rows: [
            {
              cellsAr: ["منحنى ناعم ميل واحد", "نعم", "نهاية خارج قسمة موجودة"],
              cellsEn: [
                "Smooth curve one slope",
                "Yes",
                "Difference quotient limit exists",
              ],
            },
            {
              cellsAr: ["زاوية حادة", "لا", "ميلان جانبيان مختلفان"],
              cellsEn: ["Sharp corner", "No", "Different side slopes"],
            },
            {
              cellsAr: ["قفزة أو ثقب", "لا", "غير مستمرة أصلًا"],
              cellsEn: ["Jump or hole", "No", "Not even continuous"],
            },
            {
              cellsAr: ["مماس عمودي", "لا منتهية", "ميل ينفجر"],
              cellsEn: ["Vertical tangent", "No finite", "Slope explodes"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: وضع h=0 في خارج قسمة",
          en: "Mistake: setting h=0 in quotient",
        },
        body: {
          ar: "يعطي 0/0؛ مشتقة نهاية اقتراب لا تعويض صفر.",
          en: "Gives 0/0; derivative is approach limit, not zero substitution.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مماس يمس مرة واحدة دائمًا",
          en: "Mistake: tangent touches exactly once always",
        },
        body: {
          ar: "مماس قد يقطع منحنى بعيدًا أو عند انعطاف؛ تعريفه ميل نهاية محلي.",
          en: "Tangent may cross curve far away or at inflection; definition is local limit slope.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشتقة بلا وحدات",
          en: "Mistake: derivative without units",
        },
        body: {
          ar: "ميل 6 درجات لكل ساعة غير 6 أمتار لكل ثانية؛ وحدات معنى قرار.",
          en: "Slope 6 degrees/hour differs from 6 m/s; units are decision meaning.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مماس x² عند 2",
          en: "Exercise: tangent to x² at 2",
        },
        prompt: {
          ar: "معادلة مماس f(x)=x² عند x=2 وقيمة تقريبية عند 2.1.",
          en: "Tangent equation for f(x)=x² at x=2 and approximate value at 2.1.",
        },
        requirements: {
          ar: ["نقطة (2,4) وميل 4.", "تقريب خطي."],
          en: ["Point (2,4), slope 4.", "Linear approximation."],
        },
        hint: {
          ar: "y=4+4(x−2).",
          en: "y=4+4(x−2).",
        },
        solution: {
          language: "python",
          code: 'print("y = 4 + 4(x-2)")\nprint("approx f(2.1):", 4+4*0.1, "exact:", 2.1**2)',
          explanation: {
            ar: "تقريب 4.4 مقابل دقيق 4.41.",
            en: "Approximation 4.4 versus exact 4.41.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مشتقة من تعريف عند نقطة",
          en: "Exercise: derivative from definition at a point",
        },
        prompt: {
          ar: "عدديًا قدّر مشتقة f(x)=x³ عند 2 بخارج قسمة h=0.001 وقارن 12.",
          en: "Numerically estimate derivative of f(x)=x³ at 2 with h=0.001, compare 12.",
        },
        requirements: {
          ar: ["خارج قسمة فرق.", "h صغيرة موجبة وسالبة."],
          en: ["Difference quotient.", "Small positive and negative h."],
        },
        hint: {
          ar: "قاعدة قوة لاحقًا 3x².",
          en: "Power rule later 3x².",
        },
        solution: {
          language: "python",
          code: "def f(x): return x**3\nfor h in [0.01,0.001,-0.001]:\n    print(h, round((f(2+h)-f(2))/h,4))",
          explanation: {
            ar: "تقترب 12 من جهتين.",
            en: "Approaches 12 from both sides.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشتقة نهاية معدلات متوسطة متقلصة.",
      "ميل مماس ومعدل لحظي بوحدات.",
      "تقريب خطي مماس قرب نقطة.",
      "قابلية اشتقاق تستلزم استمرارية ونعومة ميل.",
      "كلفة حدية وسرعة مشتقتان بسياق.",
    ],
    takeawaysEn: [
      "Derivative is shrinking average-rate limit.",
      "Tangent slope and instantaneous rate with units.",
      "Linear approximation is tangent near point.",
      "Differentiability requires continuity and one slope.",
      "Marginal cost and velocity are contextual derivatives.",
    ],
    glossary: [
      {
        term: "Derivative",
        termAr: "مشتقة",
        definition: {
          ar: "نهاية خارج قسمة فرق ومعدل لحظي.",
          en: "Difference-quotient limit and instantaneous rate.",
        },
      },
      {
        term: "Tangent line",
        termAr: "خط مماس",
        definition: {
          ar: "خط بميل مشتقة يمر بنقطة منحنى.",
          en: "Line with derivative slope through curve point.",
        },
      },
      {
        term: "Difference quotient",
        termAr: "خارج قسمة فرق",
        definition: {
          ar: "معدل متوسط على فترة h.",
          en: "Average rate over interval h.",
        },
      },
      {
        term: "Linear approximation",
        termAr: "تقريب خطي",
        definition: {
          ar: "استخدام مماس بديل منحنى قرب نقطة.",
          en: "Using tangent instead of curve near point.",
        },
      },
      {
        term: "Marginal cost",
        termAr: "كلفة حدية",
        definition: {
          ar: "مشتقة كلفة: كلفة وحدة إضافية تقريبًا.",
          en: "Cost derivative: approximate one more unit cost.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Derivative demo: secant slopes to tangent\ndef f(x): return x*x\nfor h in [1,0.1,0.01]:\n    print(h, (f(3+h)-f(3))/h)",
    quiz: [
      {
        questionAr: "مشتقة x² عند 5؟",
        questionEn: "Derivative of x² at 5?",
        optionsAr: ["25", "5", "2", "10"],
        optionsEn: ["25", "5", "2", "10"],
        answer: 3,
        explanationAr: "2x عند 5 تساوي 10.",
        explanationEn: "2x at 5 equals 10.",
      },
      {
        questionAr: "f'(a)=0 ورسم قمة ناعمة يعني؟",
        questionEn: "f'(a)=0 with smooth peak means?",
        optionsAr: [
          "مماس أفقي عند قمة محلية",
          "دالة صفر",
          "انقطاع",
          "ميل عمودي",
        ],
        optionsEn: [
          "Horizontal tangent at local peak",
          "Function zero",
          "Discontinuity",
          "Vertical slope",
        ],
        answer: 0,
        explanationAr: "معدل لحظي صفر عند قمة.",
        explanationEn: "Instantaneous rate zero at peak.",
      },
      {
        questionAr: "زاوية حادة مستمرة عند نقطة. مشتقة؟",
        questionEn: "Sharp continuous corner at point. Derivative?",
        optionsAr: [
          "صفر",
          "غير موجودة لاختلاف ميلين جانبيين",
          "متوسط ميلين",
          "لا نهائية دائمًا",
        ],
        optionsEn: [
          "Zero",
          "Does not exist, side slopes differ",
          "Average of slopes",
          "Always infinite",
        ],
        answer: 1,
        explanationAr: "نهاية خارج قسمة جهتين مختلفة.",
        explanationEn: "Two-sided quotient limits differ.",
      },
      {
        questionAr: "تقريب خطي يتحسن عندما؟",
        questionEn: "Linear approximation improves when?",
        optionsAr: [
          "نبتعد كثيرًا",
          "منحنى يشتد انحناء",
          "نقترب من نقطة مماس وانحناء صغير",
          "h تساوي صفرًا تعويضًا",
        ],
        optionsEn: [
          "Far away",
          "Curve bends sharply",
          "Near tangent point with small curvature",
          "Substituting h zero",
        ],
        answer: 2,
        explanationAr: "مماس محلي بديل منحنى قرب نقطة.",
        explanationEn: "Tangent is local curve substitute near point.",
      },
    ],
  },
];
