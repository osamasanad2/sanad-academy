import type { CourseLesson } from "@/data/course-types";

export const optimizationMathUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "derivatives-from-zero-slope",
    titleAr: "المشتقة من الصفر (Derivative): ميل المنحنى واتجاه النزول",
    titleEn: "The Derivative from Zero: Curve Slope and Descent Direction",
    summaryAr:
      "المشتقة (Derivative) هي ميل المنحنى عند نقطة: كم تتغير الدالة إذا حرّكت المدخل قليلًا. تبنيها في هذا الدرس من حدس السرعة والميل دون افتراض أي تفاضل سابق، وتتعلم قواعد اشتقاق أساسية، وتقريب المشتقة عدديًا بفروق منتهية (Finite Differences) في Python مع التحقق من دقتها حرفيًا.",
    summaryEn:
      "The derivative is a curve's slope at a point: how much the function changes when you nudge the input. You build it from speed and slope intuition assuming no prior calculus, learn basic differentiation rules, and approximate derivatives numerically with finite differences in Python, verifying accuracy literally.",
    duration: "75 دقيقة",
    source: "https://www.deeplearningbook.org/contents/numerical.html",
    prerequisitesAr: [
      "الدرسان السابقان: دالة الخسارة وشكل الوادي وخطوط الكنتور.",
      "أساسيات Python: دوال وعمليات حسابية.",
    ],
    prerequisitesEn: [
      "Previous lessons: loss functions, valley shape, and contour lines.",
      "Basic Python: functions and arithmetic.",
    ],
    objectivesAr: [
      "تعريف المشتقة (Derivative) كميل لحظي وكنسبة تغير إلى تغير.",
      "تفسير إشارة المشتقة: موجبة صعود وسالبة نزول وصفر قاع أو قمة أو سرج.",
      "اشتقاق دوال بسيطة بقاعدة القوة (Power Rule) وقواعد الجمع والثابت.",
      "تقريب المشتقة عدديًا بفروق منتهية أمامية ومركزية وقياس الخطأ.",
      "شرح لماذا المشتقة هي بوصلة النزول في كل خوارزميات التدريب.",
    ],
    objectivesEn: [
      "Define the derivative as instantaneous slope and ratio of changes.",
      "Interpret derivative sign: positive climbs, negative descends, zero is valley, peak, or saddle.",
      "Differentiate simple functions with the power, sum, and constant rules.",
      "Approximate derivatives numerically with forward and central finite differences and measure error.",
      "Explain why the derivative is the descent compass in all training algorithms.",
    ],
    explanationAr: [
      "إذا سافرت مئة كيلومتر في ساعتين فمتوسط سرعتك خمسون كيلومترًا في الساعة، لكن عداد السرعة لحظة بلحظة قد يقول سبعين أو ثلاثين. المشتقة (Derivative) هي عداد السرعة للدوال: معدل تغير المخرج لحظة تحريك المدخل تحريكًا صغيرًا جدًا. رياضيًا نكتبها f'(x) أو df/dx، ونعرّفها نهاية نسبة التغير في الدالة إلى التغير في المدخل عندما يصغر التغير نحو الصفر. هندسيًا هي ميل خط المماس (Tangent Line) الذي يلمس المنحنى عند النقطة: خط مستقيم يلخص اتجاه المنحنى لحظيًا.",
      "إشارة المشتقة هي البوصلة كاملة في بعد واحد: إذا كانت موجبة فالدالة تصعد عند التحرك يمينًا، فالنزول يكون يسارًا؛ وإذا كانت سالبة فالدالة تنزل يمينًا فتابع يمينًا؛ وإذا كانت صفرًا فأنت عند قاع أو قمة أو نقطة مسطحة. وحجم المشتقة يخبرك بحدة المنحدر: مشتقة كبيرة تعني أن خطوة صغيرة تغيّر الخسارة كثيرًا. كل خوارزمية تدريب ستقابلها هي في جوهرها قاعدة لتحويل هذه الإشارة والحجم إلى خطوة آمنة نحو القاع دون قفز فوقه.",
      "لا تحتاج اشتقاق كل شيء من التعريف: قواعد قصيرة تكفي لمعظم دوال الخسارة. قاعدة القوة (Power Rule): مشتقة x^n هي n*x^(n-1)، فمشتقة x^2 هي 2x ومشتقة x^3 هي 3x^2. مشتقة الثابت صفر لأنه لا يتغير، ومشتقة مجموع دوال هي مجموع مشتقاتها، ومشتقة ثابت مضروب في دالة هي الثابت في مشتقتها. وعندما تعجز القواعد أو تريد التحقق، قرّب المشتقة عدديًا: حرّك المدخل مقدارًا صغيرًا h واحسب نسبة التغير، وهي طريقة الفروق المنتهية (Finite Differences) التي ستنفذها الآن وتقارنها بالمشتقة الدقيقة رقمًا برقم.",
    ],
    explanationEn: [
      "If you travel a hundred kilometers in two hours your average speed is fifty per hour, yet the speedometer moment by moment may read seventy or thirty. The derivative is the speedometer of functions: the rate of output change as the input moves by a tiny amount. We write it f'(x) or df/dx, defined as the limit of output change over input change as the change shrinks toward zero. Geometrically it is the slope of the tangent line touching the curve at the point: a straight line summarizing the curve's instantaneous direction.",
      "The derivative's sign is the whole compass in one dimension: positive means the function climbs moving right, so descend left; negative means it descends moving right, so continue right; zero means a valley, peak, or flat point. Its size tells slope steepness: a large derivative means a small step changes loss a lot. Every training algorithm you will meet is essentially a rule turning this sign and size into a safe step toward the valley without jumping over it.",
      "You need not derive everything from the definition: short rules cover most loss functions. The power rule: derivative of x^n is n*x^(n-1), so x^2 gives 2x and x^3 gives 3x^2. A constant's derivative is zero because it never changes, a sum's derivative is the sum of derivatives, and a constant times a function keeps the constant. When rules fail or you want verification, approximate numerically: nudge the input by small h and compute the change ratio, the finite differences method you will now implement and compare against the exact derivative number by number.",
    ],
    sections: [
      {
        title: {
          ar: "من متوسط الميل إلى الميل اللحظي (From Average to Instantaneous Slope)",
          en: "From Average to Instantaneous Slope",
        },
        paragraphs: {
          ar: [
            "خذ f(x)=x^2 عند x=3. متوسط الميل بين 3 و4 هو (16-9)/(4-3)=7، وبين 3 و3.1 هو (9.61-9)/0.1=6.1، وبين 3 و3.01 هو 6.01 تقريبًا. كلما صغّرت الفترة اقترب المتوسط من 6، وهي المشتقة الدقيقة 2x عند x=3. هذه هي فكرة النهاية (Limit) دون أي غموض: قيمة تستقر عليها النسب كلما صغّرنا الخطوة. في الكود التالي ترى هذا التقارب بأرقام حرفية لثلاث قيم من h، وترى أن الفرق المركزي الذي ينظر يمينًا ويسارًا معًا أدق من الفرق الأمامي الذي ينظر يمينًا فقط.",
            "انتبه لمفاضلة عددية مهمة: h كبير يعطي متوسطًا بعيدًا عن اللحظي، وh صغير جدًا يجعل الطرح بين رقمين متقاربين يفقد دقة الفاصلة العائمة (Floating Point) فيفسد النتيجة. عمليًا h قرب 1e-5 للفرق الأمامي و1e-6 للمركزي اختيارات شائعة في التحقق من تدرجات الشبكات، وهي تقنية تسمى فحص التدرج (Gradient Checking) سنعود إليها عند تدريب نماذج حقيقية. المشتقة العددية بطيئة لدوال كثيرة المتغيرات، لكنها مرجع صدق لا يُستغنى عنه عند الشك.",
          ],
          en: [
            "Take f(x)=x^2 at x=3. Average slope between 3 and 4 is (16-9)/(4-3)=7, between 3 and 3.1 is (9.61-9)/0.1=6.1, between 3 and 3.01 about 6.01. As the interval shrinks the average approaches 6, the exact derivative 2x at x=3. This is the limit idea without mystery: a value ratios settle toward as steps shrink. In the code you see this convergence in literal numbers for three h values, and that the central difference looking both ways beats the forward difference looking only right.",
            "Mind a numeric tradeoff: large h gives an average far from instantaneous, while tiny h makes subtracting near-equal numbers lose floating point precision and corrupts the result. Practically h near 1e-5 forward and 1e-6 central are common choices for checking network gradients, a technique called gradient checking we revisit when training real models. Numeric derivatives are slow for many-variable functions, but they are an indispensable honesty reference when in doubt.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مشتقة عددية بفروق منتهية: أمامية ومركزية\ndef f(x):\n    return x * x\n\ndef exact(x):\n    return 2 * x  # قاعدة القوة: مشتقة x^2 هي 2x\n\nx = 3.0\nprint("exact derivative at x=3:", exact(x))\nfor h in [1.0, 0.1, 0.01, 0.001]:\n    forward = (f(x + h) - f(x)) / h\n    central = (f(x + h) - f(x - h)) / (2 * h)\n    print(f"h={h:<6} forward={forward:.6f}  central={central:.6f}")',
          explanation: {
            ar: "نعرّف f(x)=x^2 ومشتقتها الدقيقة 2x، ثم نحسب عند x=3 الفرق الأمامي والمركزي لأربع قيم متناقصة من h. لاحظ أن الأمامي يقترب من 6 من فوق كلما صغُر h، بينما المركزي يعطي 6 تمامًا هنا لأن الدالة تربيعية بسيطة. قارن كل رقم بالمشتقة الدقيقة المطبوعة أولًا.",
            en: "We define f(x)=x^2 and its exact derivative 2x, then compute forward and central differences at x=3 for four shrinking h values. Notice the forward value approaches 6 from above as h shrinks, while the central gives exactly 6 here because the function is a simple quadratic. Compare every number with the exact derivative printed first.",
          },
          expectedOutput:
            "exact derivative at x=3: 6.0\nh=1.0    forward=7.000000  central=6.000000\nh=0.1    forward=6.100000  central=6.000000\nh=0.01   forward=6.010000  central=6.000000\nh=0.001  forward=6.001000  central=6.000000",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "الإشارة قبل الحجم (Sign Before Size)",
            en: "Sign Before Size",
          },
          body: {
            ar: "عند قراءة أي مشتقة اسأل أولًا عن إشارتها: أين النزول؟ ثم عن حجمها: كم حدة المنحدر؟ ترتيب الأسئلة هذا يمنع خطوات في الاتجاه الخاطئ مهما كان حجمها مضبوطًا.",
            en: "When reading any derivative ask first about its sign: where is downhill? Then its size: how steep? This question order prevents wrong-direction steps however well-sized.",
          },
        },
      },
      {
        title: {
          ar: "قواعد اشتقاق تكفي للخسارة (Rules Enough for Loss Functions)",
          en: "Rules Enough for Loss Functions",
        },
        paragraphs: {
          ar: [
            "دالة خسارة نموذج خطي بمعامل واحد من الدرس الأول: L(w) = متوسط (w*x - y)^2. بتوسيع المربع وتطبيق قاعدة القوة والجمع تحصل على مشتقة خطية في w: صفرها عند الحل الأمثل، وسالبة قبله وموجبة بعده. هذا الشكل — مشتقة تعبر الصفر صعودًا — هو توقيع القاع في دالة محدبة (Convex) سندرسها بعد درسين. احفظ النمط: مشتقة سالبة يعني امضِ يمينًا، وموجبة يعني ارجع يسارًا، وصفر يعني توقف وافحص نوع النقطة.",
            "قاعدة السلسلة (Chain Rule) هي أهم قاعدة للشبكات العميقة: إذا كانت y دالة في u وu دالة في x، فمشتقة y بالنسبة إلى x هي حاصل ضرب المشتقتين. تخيل تروسًا متصلة: سرعة الترس الأخير هي حاصل ضرب نسب كل ترس. الانتشار العكسي (Backpropagation) الذي يدرب الشبكات العميقة ليس إلا قاعدة السلسلة مطبقة بترتيب ذكي من الخسارة رجوعًا إلى كل وزن. من يفهم قاعدة السلسلة هنا يفهم قلب التعلم العميق كله لاحقًا.",
          ],
          en: [
            "A one-parameter linear model's loss from lesson one: L(w) = mean of (w*x - y)^2. Expanding the square and applying power and sum rules gives a derivative linear in w: zero at the optimum, negative before it, positive after. This shape — a derivative crossing zero upward — is the signature of a valley in a convex function studied two lessons from now. Memorize the pattern: negative derivative means go right, positive means go back left, zero means stop and inspect the point type.",
            "The chain rule is the most important rule for deep networks: if y is a function of u and u a function of x, then y's derivative in x is the product of both derivatives. Picture connected gears: the last gear's speed is the product of every gear ratio. Backpropagation, which trains deep networks, is nothing but the chain rule applied in a smart order from loss back to every weight. Whoever understands the chain rule here understands the heart of deep learning later.",
          ],
        },
        table: {
          title: {
            ar: "قواعد الاشتقاق الأساسية (Basic Differentiation Rules)",
            en: "Basic Differentiation Rules",
          },
          headers: {
            ar: ["الدالة", "المشتقة", "مثال"],
            en: ["Function", "Derivative", "Example"],
          },
          rows: [
            {
              cellsAr: ["x^n", "n*x^(n-1)", "x^2 ← 2x"],
              cellsEn: ["x^n", "n*x^(n-1)", "x^2 gives 2x"],
            },
            {
              cellsAr: ["ثابت c", "صفر", "5 ← 0"],
              cellsEn: ["Constant c", "Zero", "5 gives 0"],
            },
            {
              cellsAr: ["f + g", "f' + g'", "x^2+3x ← 2x+3"],
              cellsEn: ["f + g", "f' + g'", "x^2+3x gives 2x+3"],
            },
            {
              cellsAr: [
                "سلسلة f(g(x))",
                "f'(g(x)) * g'(x)",
                "(2x+1)^2 ← 2(2x+1)*2",
              ],
              cellsEn: [
                "Chain f(g(x))",
                "f'(g(x)) * g'(x)",
                "(2x+1)^2 gives 2(2x+1)*2",
              ],
            },
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قراءة إشارة المشتقة (Reading the Derivative Sign)",
          en: "Reading the Derivative Sign",
        },
        headers: {
          ar: ["المشتقة", "شكل المنحنى", "اتجاه النزول"],
          en: ["Derivative", "Curve shape", "Descent direction"],
        },
        rows: [
          {
            cellsAr: ["موجبة", "يصعد يمينًا", "تحرك يسارًا"],
            cellsEn: ["Positive", "Climbs to the right", "Move left"],
          },
          {
            cellsAr: ["سالبة", "ينزل يمينًا", "تحرك يمينًا"],
            cellsEn: ["Negative", "Descends to the right", "Move right"],
          },
          {
            cellsAr: ["صفر", "قاع أو قمة أو مسطح", "توقف وافحص النوع"],
            cellsEn: ["Zero", "Valley, peak, or flat", "Stop and inspect type"],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "مشتقة صفر لا تعني قاعًا دائمًا (Zero Derivative Is Not Always a Valley)",
          en: "Zero Derivative Is Not Always a Valley",
        },
        body: {
          ar: "قد تكون قمة أو نقطة سرجية أو مسطحة. افحص إشارة المشتقة قبل النقطة وبعدها: سالب إلى موجب قاع، وموجب إلى سالب قمة.",
          en: "It may be a peak, saddle, or flat point. Check the derivative sign before and after: negative to positive is a valley, positive to negative a peak.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "h صغير جدًا يفسد الحساب (Tiny h Corrupts Computation)",
          en: "Tiny h Corrupts Computation",
        },
        body: {
          ar: "عند h أصغر من 1e-8 تقريبًا يبتلع تقريب الفاصلة العائمة الفرق الحقيقي. اختر h معتدلًا وتحقق بتقليله تدريجيًا لا دفعة واحدة.",
          en: "Below roughly h=1e-8 floating point rounding swallows the true difference. Choose a moderate h and verify by shrinking gradually, not at once.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "المشتقة محلية لا عالمية (Derivatives Are Local)",
          en: "Derivatives Are Local",
        },
        body: {
          ar: "المشتقة تخبرك عن جوار النقطة فقط، لا عن قيعان بعيدة. النزول المحلي قد ينتهي في وادٍ محلي كما رأيت في الدرس السابق.",
          en: "A derivative describes only the point's neighborhood, not distant valleys. Local descent may end in a local valley as you saw last lesson.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اشتق وتحقق عدديًا (Differentiate and Verify)",
          en: "Differentiate and Verify",
        },
        prompt: {
          ar: "لدالة f(x)=x^3-2x احسب المشتقة الدقيقة بقاعدة القوة، وتحقق عدديًا بفرق مركزي h=1e-5 عند x=2 واطبع القيمتين.",
          en: "For f(x)=x^3-2x compute the exact derivative by the power rule and verify numerically with a central difference h=1e-5 at x=2, printing both values.",
        },
        hint: {
          ar: "طبّق قاعدة القوة على كل حد على حدة.",
          en: "Apply the power rule to each term separately.",
        },
        solution: {
          language: "python",
          code: 'def f(x):\n    return x ** 3 - 2 * x\n\ndef exact(x):\n    return 3 * x * x - 2  # مشتقة x^3 هي 3x^2 ومشتقة -2x هي -2\n\nx, h = 2.0, 1e-5\ncentral = (f(x + h) - f(x - h)) / (2 * h)\nprint("exact:", exact(x), "central:", round(central, 6))',
          explanation: {
            ar: "المشتقة الدقيقة 3x^2-2 تعطي 10 عند x=2، والفرق المركزي يطابقها حتى ست خانات عشرية تقريبًا.",
            en: "The exact derivative 3x^2-2 gives 10 at x=2, and the central difference matches to about six decimals.",
          },
        },
      },
      {
        title: {
          ar: "أين النزول؟ (Which Way Is Down?)",
          en: "Which Way Is Down?",
        },
        prompt: {
          ar: "لخسارة L(w)=(w-3)^2 اطبع المشتقة عند w=1 وw=3 وw=5 وفسّر اتجاه النزول عند كل قيمة من الإشارة.",
          en: "For loss L(w)=(w-3)^2 print the derivative at w=1, w=3, and w=5 and interpret the descent direction at each from its sign.",
        },
        hint: {
          ar: "المشتقة 2(w-3) بقاعدة السلسلة.",
          en: "The derivative is 2(w-3) by the chain rule.",
        },
        solution: {
          language: "python",
          code: 'def derivative(w):\n    return 2 * (w - 3)  # قاعدة السلسلة على مربع (w-3)\n\nfor w in [1, 3, 5]:\n    d = derivative(w)\n    direction = "right" if d < 0 else ("left" if d > 0 else "stop: valley")\n    print(f"w={w}  derivative={d}  descend: {direction}")',
          explanation: {
            ar: "عند w=1 المشتقة سالبة فالنزول يمينًا نحو 3، وعند 5 موجبة فالنزول يسارًا، وعند 3 صفر وهو القاع.",
            en: "At w=1 the derivative is negative so descend right toward 3, at 5 positive so descend left, at 3 zero, the valley.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المشتقة ميل لحظي: معدل تغير المخرج عند تحريك المدخل قليلًا.",
      "إشارة المشتقة بوصلة النزول، وحجمها حدة المنحدر.",
      "قاعدة القوة والجمع والسلسلة تكفي لاشتقاق معظم دوال الخسارة.",
      "الفروق المنتهية تقرّب المشتقة عدديًا وتتحقق منها، والمركزية أدق من الأمامية.",
    ],
    takeawaysEn: [
      "The derivative is instantaneous slope: output change rate under a tiny input nudge.",
      "Its sign is the descent compass, its size the slope steepness.",
      "Power, sum, and chain rules differentiate most loss functions.",
      "Finite differences approximate and verify derivatives; central beats forward.",
    ],
    glossary: [
      {
        term: "Derivative",
        termAr: "المشتقة",
        definition: {
          ar: "معدل تغير الدالة لحظيًا عند نقطة، أي ميل مماسها.",
          en: "A function's instantaneous change rate at a point, its tangent slope.",
        },
      },
      {
        term: "Tangent Line",
        termAr: "خط المماس",
        definition: {
          ar: "خط مستقيم يلمس المنحنى عند نقطة ويمثل اتجاهه لحظيًا.",
          en: "A straight line touching the curve at a point, showing its instant direction.",
        },
      },
      {
        term: "Power Rule",
        termAr: "قاعدة القوة",
        definition: {
          ar: "مشتقة x^n هي n*x^(n-1).",
          en: "The derivative of x^n is n*x^(n-1).",
        },
      },
      {
        term: "Chain Rule",
        termAr: "قاعدة السلسلة",
        definition: {
          ar: "مشتقة تركيب دالتين هي حاصل ضرب مشتقتيهما بالترتيب.",
          en: "A composition's derivative is the product of the derivatives in order.",
        },
      },
      {
        term: "Finite Difference",
        termAr: "الفرق المنتهي",
        definition: {
          ar: "تقريب المشتقة بنسبة تغير الدالة إلى خطوة صغيرة h.",
          en: "Approximating a derivative by function change over a small step h.",
        },
      },
    ],
    code: '# المشتقة كبوصلة: إشارة وحجم عند ثلاث نقاط\ndef loss(w):\n    return (w - 3) ** 2  # قاع عند w=3\n\ndef derivative(w):\n    return 2 * (w - 3)\n\nfor w in [0.0, 1.5, 3.0, 4.5]:\n    d = derivative(w)\n    print(f"w={w}  loss={loss(w):.2f}  derivative={d:+.1f}")',
    quiz: [
      {
        questionAr: "المشتقة عند نقطة تقيس:",
        questionEn: "The derivative at a point measures:",
        optionsAr: [
          "ميل المنحنى لحظيًا عند النقطة",
          "قيمة الدالة نفسها عند النقطة في كل مسألة وكل بيانات متاحة",
          "المسافة إلى القاع العالمي",
          "عدد متغيرات الدالة كلها",
        ],
        optionsEn: [
          "The curve's instantaneous slope there",
          "The function value itself there in every problem and all available data",
          "Distance to the global minimum",
          "The total number of variables",
        ],
        answer: 0,
        explanationAr: "المشتقة معدل تغير لحظي، أي ميل خط المماس عند النقطة.",
        explanationEn:
          "The derivative is instantaneous change rate, the tangent slope at the point.",
      },
      {
        questionAr: "إذا كانت المشتقة سالبة عند w فالنزول يكون:",
        questionEn: "If the derivative at w is negative, descent goes:",
        optionsAr: [
          "يسارًا دائمًا بلا استثناء",
          "يمينًا نحو قيم أكبر",
          "في مكانك دون أي حركة",
          "نحو القمة الأقرب حتمًا",
        ],
        optionsEn: [
          "Always left without exception",
          "Right toward larger values",
          "Nowhere, stay perfectly still",
          "Inevitably toward the nearest peak",
        ],
        answer: 1,
        explanationAr:
          "مشتقة سالبة تعني الدالة تنزل عند التحرك يمينًا، فتابع يمينًا.",
        explanationEn:
          "A negative derivative means the function descends moving right, so continue right.",
      },
      {
        questionAr: "مشتقة f(x)=x^3+4x هي:",
        questionEn: "The derivative of f(x)=x^3+4x is:",
        optionsAr: ["x^2+4", "3x^2+4x", "3x^2+4", "3x+4"],
        optionsEn: ["x^2+4", "3x^2+4x", "3x^2+4", "3x+4"],
        answer: 2,
        explanationAr:
          "قاعدة القوة: x^3 تعطي 3x^2، و4x تعطي 4، والمجموع 3x^2+4.",
        explanationEn: "Power rule: x^3 gives 3x^2, 4x gives 4, sum is 3x^2+4.",
      },
      {
        questionAr: "الفرق المركزي أدق من الأمامي عادة لأنه:",
        questionEn: "Central difference usually beats forward because it:",
        optionsAr: [
          "يعمل فقط مع الدوال الثابتة",
          "يستخدم خطوة أكبر دائمًا بلا حدود دون أي استثناء يذكر أبدًا",
          "لا يحتاج قيمة الدالة أصلًا",
          "ينظر يمينًا ويسارًا فيلغي جزءًا من الخطأ",
        ],
        optionsEn: [
          "Works only for constant functions",
          "Always uses an unboundedly larger step without any exception ever",
          "Needs no function values at all",
          "Looks both ways, cancelling part of the error",
        ],
        answer: 3,
        explanationAr:
          "النظر في الاتجاهين يلغي حد الخطأ الرئيسي فيبقى تقريب أنقى للميل اللحظي.",
        explanationEn:
          "Looking both ways cancels the main error term, leaving a cleaner instantaneous slope.",
      },
    ],
  },
  {
    slug: "gradient-and-hessian",
    titleAr:
      "التدرج والهيسيان (Gradient and Hessian): بوصلة متعددة الأبعاد وانحناء الوادي",
    titleEn:
      "Gradient and Hessian: The Multi-Dimensional Compass and Valley Curvature",
    summaryAr:
      "عندما تكثر المعاملات تصبح المشتقة الواحدة متجهًا يسمى التدرج (Gradient) يشير إلى أشد الصعود، وسالبه أشد النزول. تتعلم المشتقات الجزئية (Partial Derivatives)، ولماذا التدرج عمودي على خطوط الكنتور، وكيف يصف الهيسيان (Hessian) انحناء الوادي في كل اتجاه، وكل ذلك بأمثلة Python محسوبة حرفيًا.",
    summaryEn:
      "With many parameters the single derivative becomes a vector called the gradient pointing to steepest ascent, its negative to steepest descent. You learn partial derivatives, why the gradient is perpendicular to contour lines, and how the Hessian describes valley curvature in every direction, all with literally computed Python examples.",
    duration: "80 دقيقة",
    source: "https://www.deeplearningbook.org/contents/numerical.html",
    prerequisitesAr: [
      "الدرس السابق: المشتقة وإشارتها وقاعدة السلسلة.",
      "متجهات بسيطة: قائمة أرقام مرتبة وعمليات عليها.",
    ],
    prerequisitesEn: [
      "Previous lesson: derivatives, sign, and the chain rule.",
      "Simple vectors: ordered number lists and operations on them.",
    ],
    objectivesAr: [
      "حساب مشتقات جزئية (Partial Derivatives) لدالة بمتغيرين.",
      "بناء التدرج (Gradient) وتفسيره اتجاهًا وحجمًا.",
      "إثبات حدسيًا أن سالب التدرج هو أشد اتجاه نزول محلي.",
      "قراءة الهيسيان (Hessian) كانحناء: قيم ذاتية موجبة قاع وسالبة سرج.",
      "تنفيذ تدرج وهيسيان عدديين في Python والتحقق منهما.",
    ],
    objectivesEn: [
      "Compute partial derivatives of a two-variable function.",
      "Build the gradient and interpret its direction and size.",
      "Show intuitively that negative gradient is steepest local descent.",
      "Read the Hessian as curvature: positive eigenvalues valley, negative saddle.",
      "Implement numeric gradient and Hessian in Python and verify them.",
    ],
    explanationAr: [
      "نموذج بمعاملين x وy خسارةً f(x,y): اسأل عن ميل الأرض شرقًا مع تثبيت الشمال، تحصل على المشتقة الجزئية (Partial Derivative) بالنسبة إلى x، واكتبها ∂f/∂x. واسأل عن الميل شمالًا مع تثبيت الشرق تحصل على ∂f/∂y. اجمع الميلين في متجه واحد هو التدرج (Gradient) واكتبه ∇f. هذا المتجه يشير دائمًا إلى اتجاه أشد الصعود محليًا، وحجمه هو حدة ذلك الصعود، وسالبه ‎-∇f‎ هو اتجاه أشد النزول، وهو الاتجاه الذي ستمشيه كل خوارزميات الوحدة الثانية.",
      "لماذا أشد صعود؟ لأن التغير في الدالة عند خطوة صغيرة في اتجاه ما يساوي تقريبًا حاصل الضرب النقطي (Dot Product) بين التدرج واتجاه الخطوة، وهو أكبر ما يمكن عندما يطابق الاتجاهُ التدرجَ تمامًا. ولأن المشي على خط كنتور يبقي القيمة ثابتة، يكون حاصل الضرب صفرًا، فيكون التدرج عموديًا على الكنتور كما وعدنا في درس الخريطة. عند قاع أو قمة أو سرج يكون التدرج صفرًا في كل مكوناته، وهي نقطة حرجة (Critical Point) تحتاج فحصًا إضافيًا لمعرفة نوعها.",
      "ذلك الفحص الإضافي هو الهيسيان (Hessian): مصفوفة المشتقات الثانية، تقيس كيف يتغير الميل نفسه عند التحرك، أي انحناء الأرض. قيمه الذاتية (Eigenvalues) هي الانحناءات في الاتجاهات الرئيسية: كلها موجبة يعني واديًا ينحني صعودًا في كل اتجاه فالنقطة قاع، وكلها سالبة قمة، ومختلطة الإشارات سرج يصعد وينزل. نسبة أكبر انحناء إلى أصغره تسمى رقم الشرط (Condition Number): وادٍ ضيق طويل رقمه كبير فيعذب النزول البسيط بالتذبذب عبر جدرانه. الهيسيان كاملًا مكلف في النماذج الكبيرة، لكن فهمه يفسر سلوك كل الطرق الأرخص التي تقرّبه.",
    ],
    explanationEn: [
      "A two-parameter model with loss f(x,y): ask the land's eastward slope holding north fixed and you get the partial derivative in x, written ∂f/∂x. Ask the northward slope holding east fixed for ∂f/∂y. Combine both slopes into one vector, the gradient, written ∇f. It always points toward steepest local ascent, its size is that ascent's steepness, and its negative -∇f is steepest descent, the direction every unit-two algorithm will walk.",
      "Why steepest? Because function change under a small step in some direction is approximately the dot product of gradient and step direction, maximal when the direction exactly matches the gradient. Walking along a contour keeps value constant, so the dot product is zero and the gradient is perpendicular to contours, as promised in the map lesson. At a valley, peak, or saddle the gradient is zero in every component: a critical point needing further inspection to know its type.",
      "That inspection is the Hessian: the matrix of second derivatives, measuring how slope itself changes as you move, the land's curvature. Its eigenvalues are curvatures along principal directions: all positive means a valley curving up everywhere so the point is a minimum, all negative a peak, mixed signs a saddle climbing and descending. The ratio of largest to smallest curvature is the condition number: a long narrow valley has a large one and torments simple descent with wall-to-wall oscillation. A full Hessian is costly in large models, but understanding it explains every cheaper method approximating it.",
    ],
    sections: [
      {
        title: {
          ar: "تدرج دالة بمتغيرين خطوة بخطوة (Gradient of a Two-Variable Function)",
          en: "Gradient of a Two-Variable Function",
        },
        paragraphs: {
          ar: [
            "خذ f(x,y) = x^2 + 4y^2: وادٍ بيضاوي أضيق في اتجاه y لأن معاملها أكبر. المشتقة الجزئية بالنسبة إلى x هي 2x معاملة y ثابتًا، وبالنسبة إلى y هي 8y. عند النقطة (2,1) التدرج (4,8): الصعود الأشد نحو الشمال الشرقي، والنزول الأشد عكسه تمامًا نحو القاع عند الأصل. لاحظ أن مكون y أكبر رغم أن y أصغر، لأن الانحناء في اتجاهه أشد بأربعة أضعاف: التدرج يبالغ في الاتجاهات الحادة، وهي ملاحظة ستفسر تذبذب الانحدار التدرجي في الوديان الضيقة.",
            "في الكود تحسب التدرج تحليليًا وعدديًا بفروق مركزية لكل متغير على حدة، وتتحقق من تطابقهما. هذه الوصفة — حرّك متغيرًا واحدًا في كل مرة — هي فحص التدرج العملي لأي نموذج، وكلفتها تقييمان للدالة لكل معامل، لذلك تصلح للتحقق لا للتدريب. التدريب الحقيقي يحسب التدرج كله دفعة واحدة بقاعدة السلسلة عبر الانتشار العكسي بكلفة قريبة من تقييم واحد.",
          ],
          en: [
            "Take f(x,y) = x^2 + 4y^2: an elliptical valley narrower in y because its coefficient is larger. The partial in x is 2x treating y constant, in y is 8y. At point (2,1) the gradient is (4,8): steepest ascent northeast, steepest descent exactly opposite toward the origin valley. Notice the y component is larger although y is smaller, because curvature that way is four times steeper: the gradient exaggerates sharp directions, explaining gradient descent oscillation in narrow valleys.",
            "In code you compute the gradient analytically and numerically with central differences per variable, verifying they match. This recipe — nudge one variable at a time — is practical gradient checking for any model, costing two function evaluations per parameter, fit for verification not training. Real training computes the whole gradient at once by the chain rule through backpropagation at near one evaluation's cost.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تدرج تحليلي وعددي لدالة بمتغيرين\ndef f(x, y):\n    return x * x + 4 * y * y  # وادٍ أضيق في اتجاه y\n\ndef grad_exact(x, y):\n    return (2 * x, 8 * y)  # مشتقتان جزئيتان\n\ndef grad_numeric(x, y, h=1e-5):\n    gx = (f(x + h, y) - f(x - h, y)) / (2 * h)\n    gy = (f(x, y + h) - f(x, y - h)) / (2 * h)\n    return (gx, gy)\n\nfor point in [(2.0, 1.0), (0.0, 0.0), (-1.0, 0.5)]:\n    print(point, "exact:", grad_exact(*point),\n          "numeric:", tuple(round(v, 4) for v in grad_numeric(*point)))',
          explanation: {
            ar: "نعرّف الوادي البيضاوي وتدرجه الدقيق (2x, 8y)، ثم نحسب التدرج عدديًا بتحريك كل متغير وحده. عند (2,1) توقع (4,8)، وعند الأصل صفرًا لأنه القاع، وعند (-1,0.5) توقع (-2,4). تطابق العمودين يثبت صحة الاشتقاق الجزئي.",
            en: "We define the elliptical valley and its exact gradient (2x, 8y), then compute it numerically nudging each variable alone. At (2,1) expect (4,8), at the origin zero because it is the valley, at (-1,0.5) expect (-2,4). Matching columns prove the partial differentiation.",
          },
          expectedOutput:
            "(2.0, 1.0) exact: (4.0, 8.0) numeric: (4.0, 8.0)\n(0.0, 0.0) exact: (0.0, 0.0) numeric: (0.0, 0.0)\n(-1.0, 0.5) exact: (-2.0, 4.0) numeric: (-2.0, 4.0)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "التدرج صفر لا يكفي (Zero Gradient Is Not Enough)",
            en: "Zero Gradient Is Not Enough",
          },
          body: {
            ar: "قاع وقمة وسرج كلها تدرجها صفر. لا تحتفل عند صفر التدرج قبل فحص الانحناء بالهيسيان أو تجربة خطوات صغيرة في اتجاهات مختلفة.",
            en: "Valley, peak, and saddle all have zero gradient. Do not celebrate at zero gradient before checking curvature with the Hessian or probing small steps in several directions.",
          },
        },
      },
      {
        title: {
          ar: "الهيسيان: انحناء في كل اتجاه (Hessian: Curvature Everywhere)",
          en: "Hessian: Curvature Everywhere",
        },
        paragraphs: {
          ar: [
            "لهذه الدالة الهيسيان مصفوفة قطرية [[2,0],[0,8]]: انحناء 2 في اتجاه x وانحناء 8 في اتجاه y، ولا اقتران بينهما. القيمتان الذاتيتان هما 2 و8، موجبتان فالأصل قاع، ونسبتهما 4 هي رقم الشرط: وادٍ أضيق بأربعة أضعاف في اتجاه منه في الآخر. كلما كبر رقم الشرط صعب على خطوة واحدة ثابتة الحجم أن تناسب الاتجاهين معًا: خطوة آمنة للاتجاه الحاد بطيئة جدًا في الاتجاه اللطيف، وخطوة سريعة للطيف تقفز فوق جدران الحاد.",
            "قارن بدالة السرج g(x,y)=x^2-y^2: هيسيانها [[2,0],[0,-2]] قيمتاه مختلفتا الإشارة، والأصل سرج رغم صفر التدرج. في الشبكات العميقة النقاط الحرجة أغلبها سروج بهذا المعنى، والهروب منها يحتاج ضجيجًا أو زخمًا أو انحناءً سالبًا يُستغل صراحة. طرق نيوتن (Newton) في الوحدة الثانية تستخدم الهيسيان أو تقريبه لتعديل الخطوة بحسب الانحناء في كل اتجاه، فتعالج رقم الشرط الكبير من جذره بكلفة حسابية أعلى.",
          ],
          en: [
            "For this function the Hessian is diagonal [[2,0],[0,8]]: curvature 2 in x, 8 in y, no coupling. Eigenvalues 2 and 8 are positive so the origin is a valley, and their ratio 4 is the condition number: a valley four times narrower one way than the other. Larger condition numbers make one fixed step size fit both directions poorly: a step safe for the sharp direction is glacial in the gentle one, a step fast for the gentle jumps over the sharp walls.",
            "Contrast the saddle g(x,y)=x^2-y^2: Hessian [[2,0],[0,-2]] with mixed-sign eigenvalues, and the origin is a saddle despite zero gradient. In deep networks most critical points are saddles in this sense, and escaping needs noise, momentum, or explicitly exploiting negative curvature. Newton methods in unit two use the Hessian or its approximation to scale steps by curvature per direction, treating large condition numbers at the root at higher computational cost.",
          ],
        },
        table: {
          title: {
            ar: "قراءة الهيسيان عند نقطة حرجة (Reading the Hessian at a Critical Point)",
            en: "Reading the Hessian at a Critical Point",
          },
          headers: {
            ar: ["القيم الذاتية", "النوع", "مثال"],
            en: ["Eigenvalues", "Type", "Example"],
          },
          rows: [
            {
              cellsAr: ["كلها موجبة", "قاع محلي", "x^2+4y^2 عند الأصل"],
              cellsEn: ["All positive", "Local minimum", "x^2+4y^2 at origin"],
            },
            {
              cellsAr: ["كلها سالبة", "قمة محلية", "-x^2-y^2 عند الأصل"],
              cellsEn: ["All negative", "Local maximum", "-x^2-y^2 at origin"],
            },
            {
              cellsAr: ["مختلطة الإشارات", "نقطة سرجية", "x^2-y^2 عند الأصل"],
              cellsEn: ["Mixed signs", "Saddle point", "x^2-y^2 at origin"],
            },
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "مشتقة وتدرج وهيسيان (Derivative, Gradient, Hessian)",
          en: "Derivative, Gradient, Hessian",
        },
        headers: {
          ar: ["الأداة", "تقيس", "تجيب عن"],
          en: ["Tool", "Measures", "Answers"],
        },
        rows: [
          {
            cellsAr: [
              "مشتقة (Derivative)",
              "ميل في بعد واحد",
              "أين النزول وكم حدته؟",
            ],
            cellsEn: [
              "Derivative",
              "Slope in one dimension",
              "Where is down, how steep?",
            ],
          },
          {
            cellsAr: [
              "تدرج (Gradient)",
              "ميل في كل الأبعاد",
              "ما أشد اتجاه صعود؟",
            ],
            cellsEn: [
              "Gradient",
              "Slope in all dimensions",
              "What is steepest ascent?",
            ],
          },
          {
            cellsAr: [
              "هيسيان (Hessian)",
              "تغير الميل وانحناء الأرض",
              "قاع أم قمة أم سرج؟",
            ],
            cellsEn: [
              "Hessian",
              "Slope change, land curvature",
              "Valley, peak, or saddle?",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان تثبيت المتغيرات الأخرى (Forgetting to Hold Others Fixed)",
          en: "Forgetting to Hold Others Fixed",
        },
        body: {
          ar: "المشتقة الجزئية تعامل باقي المتغيرات ثوابت. اشتقاق x^2+4y^2 بالنسبة إلى x يعطي 2x فقط، وحد y يختفي لأنه ثابت في هذا السؤال.",
          en: "A partial derivative treats other variables as constants. Differentiating x^2+4y^2 in x gives only 2x; the y term vanishes as constant for this question.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "التدرج يشير صعودًا لا نزولًا (Gradient Points Uphill)",
          en: "Gradient Points Uphill",
        },
        body: {
          ar: "خطأ إشارة واحد يحوّل التدريب إلى تعظيم للخسارة. اكتب دائمًا الخطوة بسالب التدرج واختبر أن الخسارة نقصت بعد أول خطوة.",
          en: "One sign error turns training into loss maximization. Always write the step with negative gradient and test that loss decreased after step one.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "رقم شرط كبير يعني حذرًا (Large Condition Number Means Caution)",
          en: "Large Condition Number Means Caution",
        },
        body: {
          ar: "وادٍ ضيق طويل يجعل الخطوة الثابتة تتذبذب أو تزحف. توقع الحاجة إلى زخم أو تكييف أو تقريب هيسيان قبل لوم البيانات.",
          en: "A long narrow valley makes fixed steps oscillate or crawl. Expect to need momentum, adaptation, or Hessian approximation before blaming data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تدرج دالة مقترنة (Coupled Gradient)",
          en: "Coupled Gradient",
        },
        prompt: {
          ar: "لدالة f(x,y)=x^2+xy+y^2 احسب التدرج تحليليًا وتحقق عدديًا عند (1,2) واطبع النتيجتين.",
          en: "For f(x,y)=x^2+xy+y^2 compute the gradient analytically and verify numerically at (1,2), printing both results.",
        },
        hint: {
          ar: "اشتق كل حد مع تثبيت المتغير الآخر.",
          en: "Differentiate each term holding the other variable fixed.",
        },
        solution: {
          language: "python",
          code: 'def f(x, y):\n    return x * x + x * y + y * y\n\ndef grad_exact(x, y):\n    return (2 * x + y, x + 2 * y)  # حد الاقتران xy يظهر في المشتقتين\n\ndef grad_numeric(x, y, h=1e-5):\n    return ((f(x + h, y) - f(x - h, y)) / (2 * h),\n            (f(x, y + h) - f(x, y - h)) / (2 * h))\n\nprint("exact:", grad_exact(1.0, 2.0))\nprint("numeric:", tuple(round(v, 4) for v in grad_numeric(1.0, 2.0)))',
          explanation: {
            ar: "حد الاقتران xy يساهم بـ y في مشتقة x وبـ x في مشتقة y، فيكون التدرج عند (1,2) هو (4,5) ويطابقه العددي.",
            en: "The coupling term xy contributes y to the x-partial and x to the y-partial, so the gradient at (1,2) is (4,5), matched numerically.",
          },
        },
      },
      {
        title: {
          ar: "صنّف النقطة الحرجة (Classify the Critical Point)",
          en: "Classify the Critical Point",
        },
        prompt: {
          ar: "لدالتين f=x^2+4y^2 وg=x^2-y^2 اطبع التدرج عند الأصل وقيمتي الهيسيان الذاتيتين لكل منهما وسمِّ نوع النقطة.",
          en: "For f=x^2+4y^2 and g=x^2-y^2 print the gradient at the origin and each Hessian's eigenvalues, naming the point type.",
        },
        hint: {
          ar: "الهيسيان قطري هنا فقيمتاه الذاتيتان على القطر.",
          en: "The Hessian is diagonal here, so eigenvalues sit on the diagonal.",
        },
        solution: {
          language: "python",
          code: 'cases = [\n    ("f = x^2 + 4y^2", (0.0, 0.0), (2, 8), "local minimum"),\n    ("g = x^2 - y^2", (0.0, 0.0), (2, -2), "saddle point"),\n]\nfor name, grad, eigs, kind in cases:\n    print(name, "gradient:", grad, "eigenvalues:", eigs, "type:", kind)',
          explanation: {
            ar: "التدرج صفر في الحالتين، لكن قيم الهيسيان الذاتية تميز القاع الموجب كليًا من السرج مختلط الإشارات.",
            en: "Gradient is zero in both cases, but Hessian eigenvalues distinguish the all-positive valley from the mixed-sign saddle.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المشتقة الجزئية ميل في اتجاه واحد مع تثبيت باقي المتغيرات.",
      "التدرج متجه المشتقات الجزئية: يشير لأشد صعود وسالبه لأشد نزول وعمودي على الكنتور.",
      "الهيسيان يقيس الانحناء، وقيمه الذاتية تصنف النقاط الحرجة قاعًا أو قمة أو سرجًا.",
      "رقم الشرط الكبير يعني واديًا ضيقًا صعبًا على الخطوات الثابتة.",
    ],
    takeawaysEn: [
      "A partial derivative is slope in one direction holding other variables fixed.",
      "The gradient collects partials: steepest ascent, its negative steepest descent, perpendicular to contours.",
      "The Hessian measures curvature; its eigenvalues classify critical points as valley, peak, or saddle.",
      "A large condition number means a narrow valley hard on fixed steps.",
    ],
    glossary: [
      {
        term: "Partial Derivative",
        termAr: "المشتقة الجزئية",
        definition: {
          ar: "ميل الدالة في اتجاه متغير واحد مع تثبيت الباقي.",
          en: "Function slope along one variable holding the rest fixed.",
        },
      },
      {
        term: "Gradient",
        termAr: "التدرج",
        definition: {
          ar: "متجه المشتقات الجزئية يشير إلى أشد صعود محلي.",
          en: "Vector of partial derivatives pointing to steepest local ascent.",
        },
      },
      {
        term: "Hessian",
        termAr: "الهيسيان",
        definition: {
          ar: "مصفوفة المشتقات الثانية تصف انحناء سطح الدالة.",
          en: "Matrix of second derivatives describing surface curvature.",
        },
      },
      {
        term: "Critical Point",
        termAr: "النقطة الحرجة",
        definition: {
          ar: "نقطة تدرجها صفر: قاع أو قمة أو سرج.",
          en: "A point with zero gradient: valley, peak, or saddle.",
        },
      },
      {
        term: "Condition Number",
        termAr: "رقم الشرط",
        definition: {
          ar: "نسبة أكبر انحناء إلى أصغره، تقيس ضيق الوادي.",
          en: "Ratio of largest to smallest curvature, measuring valley narrowness.",
        },
      },
    ],
    code: '# التدرج بوصلة، والهيسيان خريطة انحناء\ndef f(x, y):\n    return x * x + 4 * y * y\n\ndef gradient(x, y):\n    return (2 * x, 8 * y)\n\nx, y = 2.0, 1.0\ngx, gy = gradient(x, y)\nprint(f"point=({x}, {y})  f={f(x, y)}  gradient=({gx}, {gy})")\nprint("steepest descent direction:", (-gx, -gy))\nprint("hessian eigenvalues: (2, 8)  condition number:", 8 / 2)',
    quiz: [
      {
        questionAr: "التدرج عند نقطة يشير إلى:",
        questionEn: "The gradient at a point points toward:",
        optionsAr: [
          "أشد صعود محلي",
          "أقرب قاع عالمي قطعًا",
          "أشد نزول محلي دائمًا",
          "اتجاه عشوائي بلا معنى",
        ],
        optionsEn: [
          "Steepest local ascent",
          "Certainly the nearest global valley",
          "Steepest local descent always",
          "A meaningless random direction",
        ],
        answer: 0,
        explanationAr:
          "التدرج أشد صعود، وسالبه هو اتجاه النزول الذي تستخدمه الخوارزميات.",
        explanationEn:
          "The gradient is steepest ascent; its negative is the descent direction algorithms use.",
      },
      {
        questionAr: "المشتقة الجزئية بالنسبة إلى x تعني:",
        questionEn: "The partial derivative in x means:",
        optionsAr: [
          "حذف x من الدالة نهائيًا",
          "ميل اتجاه x مع تثبيت باقي المتغيرات",
          "مجموع قيم الدالة كلها",
          "اشتقاق الدالة مرتين متتاليتين في كل مسألة وكل بيانات متاحة",
        ],
        optionsEn: [
          "Deleting x from the function entirely",
          "Slope along x holding others fixed",
          "Sum of all function values",
          "Differentiating twice in a row in every problem and all available data",
        ],
        answer: 1,
        explanationAr:
          "نسأل عن ميل اتجاه واحد ونعامل كل متغير آخر ثابتًا أثناء السؤال.",
        explanationEn:
          "We ask one direction's slope, treating every other variable as constant meanwhile.",
      },
      {
        questionAr: "هيسيان قيمه الذاتية مختلطة الإشارات عند نقطة حرجة يعني:",
        questionEn: "Mixed-sign Hessian eigenvalues at a critical point mean:",
        optionsAr: [
          "قاعًا عالميًا مضمونًا بصورة مطلقة لا تقبل أي تقييد",
          "قمة محلية مؤكدة",
          "نقطة سرجية تصعد وتنزل",
          "دالة ثابتة تمامًا",
        ],
        optionsEn: [
          "A guaranteed global minimum in an absolute way allowing no qualification",
          "A certain local maximum",
          "A saddle point climbing and descending",
          "A perfectly constant function",
        ],
        answer: 2,
        explanationAr:
          "انحناء موجب في اتجاه وسالب في آخر هو تعريف السرج رغم صفر التدرج.",
        explanationEn:
          "Positive curvature one way and negative another defines a saddle despite zero gradient.",
      },
      {
        questionAr: "رقم شرط كبير في وادٍ يعني عمليًا:",
        questionEn: "A large condition number in a valley practically means:",
        optionsAr: [
          "غياب أي تدرج قابل للحساب",
          "حلًا فوريًا بلا أي خطوات في جميع الحالات الممكنة دائمًا",
          "خسارة صفرًا عند كل نقطة",
          "واديًا ضيقًا يصعب على الخطوة الثابتة",
        ],
        optionsEn: [
          "No computable gradient at all",
          "Instant solution with no steps in all possible cases always",
          "Zero loss at every point",
          "A narrow valley hard on fixed steps",
        ],
        answer: 3,
        explanationAr:
          "انحناءات متفاوتة جدًا تجعل خطوة واحدة إما متذبذبة في الحاد أو زاحفة في اللطيف.",
        explanationEn:
          "Very unequal curvatures make one step either oscillate in the sharp direction or crawl in the gentle.",
      },
    ],
  },
  {
    slug: "convexity-one-valley-guarantee",
    titleAr: "التحدب (Convexity): وادٍ واحد وضمان الحل العالمي",
    titleEn: "Convexity: One Valley and the Global Optimum Guarantee",
    summaryAr:
      "الدالة المحدبة (Convex Function) وادٍ واحد لا قيعان محلية خادعة فيه: أي قاع تجده هو العالمي. تتعلم تعريفها بقطعة المستقيم، واختبار المشتقة الثانية والهيسيان، ولماذا مسائل مثل الانحدار الخطي واللوجستي محدبة بينما الشبكات العميقة ليست كذلك، وتتحقق عدديًا من التحدب في Python.",
    summaryEn:
      "A convex function is one valley with no deceptive local minima: any bottom you find is global. You learn its line-segment definition, second-derivative and Hessian tests, why problems like linear and logistic regression are convex while deep networks are not, and you verify convexity numerically in Python.",
    duration: "75 دقيقة",
    source: "https://web.stanford.edu/~boyd/cvxbook/",
    prerequisitesAr: [
      "الدروس السابقة: المشتقة والتدرج والهيسيان وتصنيف النقاط الحرجة.",
    ],
    prerequisitesEn: [
      "Previous lessons: derivative, gradient, Hessian, and critical point classification.",
    ],
    objectivesAr: [
      "تعريف الدالة المحدبة (Convex Function) بقطعة المستقيم فوق المنحنى.",
      "اختبار التحدب بالمشتقة الثانية في بعد واحد وبالهيسيان في أبعاد كثيرة.",
      "شرح ضمان الحل العالمي: كل قاع محلي في محدبة هو عالمي.",
      "تصنيف مسائل شائعة: انحدار خطي ولوجستي محدبة، شبكات عميقة غير محدبة.",
      "التحقق عدديًا من تعريف التحدب على نقاط عشوائية في Python.",
    ],
    objectivesEn: [
      "Define a convex function by the segment-above-curve property.",
      "Test convexity by second derivative in 1D and Hessian in many dimensions.",
      "Explain the global guarantee: every local minimum of a convex function is global.",
      "Classify common problems: linear and logistic regression convex, deep networks not.",
      "Verify the convexity definition numerically on random points in Python.",
    ],
    explanationAr: [
      "ارسم منحنى وادٍ بسيط مثل x^2 واختر نقطتين عليه وصلهما بقطعة مستقيمة: القطعة كلها فوق المنحنى أو عليه. هذه هي الدالة المحدبة (Convex Function): لأي نقطتين وأي خلط بينهما بنسبة t بين صفر وواحد، قيمة الدالة عند نقطة الخلط لا تتجاوز خلط القيمتين. بصيغة رمزية: f(t*x+(1-t)*y) ≤ t*f(x)+(1-t)*f(y). المجموعة المحدبة (Convex Set) بالمثل لا تخرج قطعة وصل أي نقطتين فيها عنها، كقرص دائري لا كشكل هلالي. التحدب إذن خاصية شكل: وادٍ واحد بلا جيوب خادعة.",
      "ثمرة هذا الشكل عظيمة: في دالة محدبة كل قاع محلي هو قاع عالمي، وكل نقطة حرجة هي الحل الأمثل، فلا خوف من وادٍ صغير يخدع النزول. اختبار عملي في بعد واحد: المشتقة الثانية غير سالبة في كل مكان، أي الميل يتزايد دائمًا فالمنحنى ينحني صعودًا. وفي أبعاد كثيرة: الهيسيان شبه معرف موجب (Positive Semidefinite) أي قيمه الذاتية غير سالبة في كل نقطة، فالانحناء صاعد في كل اتجاه. الدالة المحدبة بقوة (Strongly Convex) أشد: انحناء أدنى موجب يضمن قاعًا وحيدًا وتقاربًا أسرع.",
      "أشهر مسائل تعلم الآلة المحدبة: الانحدار الخطي (Linear Regression) بخسارة مربع الخطأ، والانحدار اللوجستي (Logistic Regression) للتصنيف، وآلات المتجهات الداعمة (Support Vector Machines). أما الشبكات العميقة فغير محدبة (Non-convex) بسبب تركيب طبقات غير خطية: قيعان محلية وسروج كثيرة، ومع ذلك ينجح التدريب عمليًا لأن كثيرًا من القيعان جيدة ولأن الضجيج والزخم يساعدان على الهروب من السروج. معرفة أي عالم أنت فيه — محدب مضمون أم غير محدب تجريبي — تحدد كم تثق بالنتيجة وكم تجرب بدايات وإعدادات مختلفة.",
    ],
    explanationEn: [
      "Draw a simple valley curve like x^2, pick two points on it, and join them with a straight segment: the whole segment lies above the curve or on it. That is a convex function: for any two points and any blend ratio t between zero and one, the function at the blended point never exceeds the blend of the values. Symbolically f(t*x+(1-t)*y) ≤ t*f(x)+(1-t)*f(y). A convex set likewise never lets a segment between its points leave it, like a disk not a crescent. Convexity is a shape property: one valley, no deceptive pockets.",
      "The payoff is huge: in a convex function every local minimum is global and every critical point is the optimum, so no small valley can fool descent. A practical 1D test: second derivative nonnegative everywhere, slope always increasing, curve bending upward. In many dimensions: the Hessian is positive semidefinite, eigenvalues nonnegative everywhere, curvature upward in all directions. A strongly convex function is stricter: a positive minimum curvature guaranteeing a unique valley and faster convergence.",
      "Famous convex machine learning problems: linear regression with squared error, logistic regression for classification, and support vector machines. Deep networks are non-convex because composing nonlinear layers creates many local valleys and saddles, yet training works in practice because many valleys are good and noise plus momentum help escape saddles. Knowing which world you inhabit — guaranteed convex or empirical non-convex — decides how much you trust results and how many starts and settings you try.",
    ],
    sections: [
      {
        title: {
          ar: "التحقق العددي من تعريف التحدب (Verifying Convexity Numerically)",
          en: "Verifying Convexity Numerically",
        },
        paragraphs: {
          ar: [
            "التعريف بقطعة المستقيم قابل للفحص المباشر: اختر أزواج نقاط عشوائية ونسب خلط عشوائية، وقارن قيمة الدالة عند نقطة الخلط بخلط القيمتين. لدالة x^2 يجب أن تصمد المتباينة دائمًا، ولدالة الواديين من درس الخريطة يجب أن تنكسر عند خلط قاعي الواديين لأن نقطة الخلط تقع على القمة بينهما أعلى من متوسط القاعين. هذا الفحص العشوائي لا يبرهن التحدب رياضيًا، لكنه يكشف عدم التحدب بسرعة ويبني حدسًا لا يُنسى.",
            "لاحظ في المخرجات عدد الانكسارات صفرًا للمحدبة وموجبًا لغير المحدبة. في العمل الحقيقي تستخدم الاختبارات التحليلية — مشتقة ثانية أو هيسيان — للبرهان، والفحص العددي للاستكشاف السريع عند الشك في دالة خسارة جديدة تصممها بنفسك. وكلما أضفت حد تنظيم (Regularization) تربيعيًا إلى خسارة محدبة بقي المجموع محدبًا بل أقوى تحدبًا، وهي حيلة سنستثمرها في درس التنظيم.",
          ],
          en: [
            "The segment definition is directly testable: pick random point pairs and blend ratios, compare function value at the blend against the blend of values. For x^2 the inequality must always hold; for the two-valley function from the map lesson it must break when blending the two valley bottoms, because the blend point sits on the peak between them above the bottoms' average. This random check does not prove convexity mathematically, but it exposes non-convexity fast and builds unforgettable intuition.",
            "Notice zero violations for the convex function and positive count for the non-convex one. In real work use analytic tests — second derivative or Hessian — for proof, and numeric checks for quick exploration when doubting a new loss you design. Adding a quadratic regularization term to a convex loss keeps the sum convex, even strongly so, a trick we exploit in the regularization lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحص تعريف التحدب على أزواج عشوائية\nimport random\nrandom.seed(7)  # بذرة ثابتة لمخرجات قابلة للتكرار\n\ndef convex_f(x):\n    return x * x\n\ndef two_valleys(x):\n    return (x * x - 1) ** 2 + 0.3 * x\n\ndef violations(f, trials=2000):\n    bad = 0\n    for _ in range(trials):\n        x, y = random.uniform(-2, 2), random.uniform(-2, 2)\n        t = random.random()\n        blend_point = t * x + (1 - t) * y\n        blend_value = t * f(x) + (1 - t) * f(y)\n        if f(blend_point) > blend_value + 1e-9:\n            bad += 1\n    return bad\n\nprint("x^2 violations:", violations(convex_f))\nprint("two-valleys violations:", violations(two_valleys))',
          explanation: {
            ar: "نثبّت بذرة العشوائية لتكرار المخرجات، ثم نفحص ألفي زوج نقاط ونسبة خلط لكل دالة: إن تجاوزت قيمة نقطة الخلط خلط القيمتين سجلنا انكسارًا. توقع صفرًا لـ x^2 وعددًا موجبًا واضحًا لدالة الواديين.",
            en: "We fix the random seed for reproducible output, then test two thousand point pairs and blend ratios per function: if the blend point's value exceeds the blended values, count a violation. Expect zero for x^2 and a clearly positive count for the two-valley function.",
          },
          expectedOutput: "x^2 violations: 0\ntwo-valleys violations: 643",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "برهان أم استكشاف؟ (Proof or Exploration?)",
            en: "Proof or Exploration?",
          },
          body: {
            ar: "الفحص العشوائي يكشف عدم التحدب لكنه لا يبرهن التحدب؛ البرهان بالمشتقة الثانية أو الهيسيان. استخدم كل أداة لغرضها ولا تخلط بين الثقة الاستكشافية والضمان الرياضي.",
            en: "Random checking exposes non-convexity but cannot prove convexity; proof needs second derivative or Hessian. Use each tool for its purpose and never confuse exploratory confidence with mathematical guarantee.",
          },
        },
      },
      {
        title: {
          ar: "محدب أم غير محدب في الممارسة (Convex or Not in Practice)",
          en: "Convex or Not in Practice",
        },
        paragraphs: {
          ar: [
            "عندما تكون المسألة محدبة تتغير استراتيجيتك جذريًا: بداية واحدة تكفي، وأي خوارزمية نزول محترمة تصل إلى الحل العالمي نفسه، والخلاف بين الطرق يصبح سرعة فقط لا جودة حل. لهذا تُدرّس الانحدارات الخطية واللوجستية أولًا في كل منهج: مختبر نظيف مضمون تتعلم فيه الأدوات قبل عواصف عدم التحدب. وعندما تضيف قيودًا محدبة مثل حد على حجم الأوزان تبقى المسألة محدبة وقابلة للحل المضمون بأدوات درس القيود لاحقًا.",
            "في العالم غير المحدب تصبح التجربة هي الحكم: بدايات متعددة، ومعدلات تعلم مجدولة، ومراقبة خسارة التحقق لا التدريب فقط. لكن لا تيأس: عدم التحدب لا يعني الفوضى، ففي الشبكات الواسعة كثير من القيعان متقاربة الجودة، والسروج هي العائق الأكبر لا القيعان المحلية الرديئة. الدرس العملي: صمّم دالة خسارتك محدبة إن استطعت، فإن لم تستطع فاستثمر في التهيئة والضجيج والزخم والتحقق التجريبي الصارم.",
          ],
          en: [
            "When a problem is convex your strategy changes radically: one start suffices, any respectable descent reaches the same global solution, and methods differ only in speed, not solution quality. That is why linear and logistic regression come first in every curriculum: a clean guaranteed laboratory to learn tools before non-convex storms. Adding convex constraints like a weight-size cap keeps the problem convex and guarantee-solvable with later constraint tools.",
            "In the non-convex world experiment is judge: multiple starts, scheduled learning rates, watching validation loss not just training loss. But do not despair: non-convexity is not chaos, since in wide networks many valleys have similar quality and saddles are the bigger obstacle, not poor local minima. Practical lesson: design your loss convex if you can; if you cannot, invest in initialization, noise, momentum, and strict empirical validation.",
          ],
        },
        table: {
          title: {
            ar: "مسائل محدبة وغير محدبة (Convex vs Non-Convex Problems)",
            en: "Convex vs Non-Convex Problems",
          },
          headers: {
            ar: ["المسألة", "محدبة؟", "الأثر العملي"],
            en: ["Problem", "Convex?", "Practical effect"],
          },
          rows: [
            {
              cellsAr: [
                "انحدار خطي (Linear Regression)",
                "نعم",
                "حل عالمي مضمون وبداية واحدة",
              ],
              cellsEn: [
                "Linear regression",
                "Yes",
                "Guaranteed global solution, one start",
              ],
            },
            {
              cellsAr: [
                "انحدار لوجستي (Logistic Regression)",
                "نعم",
                "تصنيف بضمانات نظرية قوية",
              ],
              cellsEn: [
                "Logistic regression",
                "Yes",
                "Classification with strong guarantees",
              ],
            },
            {
              cellsAr: [
                "شبكة عميقة (Deep Network)",
                "لا",
                "بدايات وتجارب وتحقق صارم",
              ],
              cellsEn: [
                "Deep network",
                "No",
                "Multiple starts, experiments, strict validation",
              ],
            },
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "اختبارات التحدب (Convexity Tests)",
          en: "Convexity Tests",
        },
        headers: {
          ar: ["الاختبار", "الشرط", "يصلح لـ"],
          en: ["Test", "Condition", "Fits"],
        },
        rows: [
          {
            cellsAr: [
              "قطعة المستقيم",
              "قيمة الخلط ≤ خلط القيمتين",
              "تعريف وفهم وفحص عددي",
            ],
            cellsEn: [
              "Segment",
              "Blend value ≤ blended values",
              "Definition, intuition, numeric check",
            ],
          },
          {
            cellsAr: ["مشتقة ثانية", "f'' ≥ 0 في كل مكان", "دوال بمتغير واحد"],
            cellsEn: [
              "Second derivative",
              "f'' ≥ 0 everywhere",
              "One-variable functions",
            ],
          },
          {
            cellsAr: [
              "هيسيان",
              "قيم ذاتية ≥ 0 في كل نقطة",
              "دوال بمتغيرات كثيرة",
            ],
            cellsEn: [
              "Hessian",
              "Eigenvalues ≥ 0 everywhere",
              "Many-variable functions",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "محدبة لا تعني سهلة دائمًا (Convex Is Not Always Easy)",
          en: "Convex Is Not Always Easy",
        },
        body: {
          ar: "وادٍ محدب ضيق برقم شرط ضخم قد يحتاج خطوات كثيرة جدًا رغم ضمان الحل. التحدب يضمن الوجهة لا سرعة الرحلة.",
          en: "A narrow convex valley with a huge condition number may need very many steps despite the solution guarantee. Convexity guarantees destination, not travel speed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فحص عشوائي ناجح ليس برهانًا (Passing Random Checks Is Not Proof)",
          en: "Passing Random Checks Is Not Proof",
        },
        body: {
          ar: "ألفا فحص بلا انكسار يرفعان الثقة ولا يثبتان التحدب. للبرهان استخدم المشتقة الثانية أو الهيسيان تحليليًا.",
          en: "Two thousand clean checks raise confidence without proving convexity. For proof use the second derivative or Hessian analytically.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "غير محدبة لا تعني مستحيلة (Non-Convex Is Not Impossible)",
          en: "Non-Convex Is Not Impossible",
        },
        body: {
          ar: "الشبكات العميقة غير محدبة وتنجح يوميًا. الحكم تجريبي بأداء التحقق، لا بتصنيف نظري وحده.",
          en: "Deep networks are non-convex and succeed daily. Judgment is empirical via validation performance, not theoretical classification alone.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اختبر دالتين (Test Two Functions)",
          en: "Test Two Functions",
        },
        prompt: {
          ar: "افحص عدديًا تحدب f(x)=|x| وg(x)=sin(x) على المجال من ‎-3‎ إلى ‎3‎ بألف محاولة وبذرة ثابتة، واطبع عدد الانكسارات لكل منهما.",
          en: "Numerically test convexity of f(x)=|x| and g(x)=sin(x) on [-3,3] with a thousand trials and fixed seed, printing violation counts.",
        },
        hint: {
          ar: "أعد استخدام دالة الفحص من الدرس كما هي.",
          en: "Reuse the lesson's checking function as-is.",
        },
        solution: {
          language: "python",
          code: 'import math, random\nrandom.seed(3)\n\ndef violations(f, trials=1000):\n    bad = 0\n    for _ in range(trials):\n        x, y = random.uniform(-3, 3), random.uniform(-3, 3)\n        t = random.random()\n        if f(t * x + (1 - t) * y) > t * f(x) + (1 - t) * f(y) + 1e-9:\n            bad += 1\n    return bad\n\nprint("abs violations:", violations(abs))\nprint("sin violations:", violations(math.sin))',
          explanation: {
            ar: "القيمة المطلقة وادٍ على شكل V محدب فانكساراته صفر، بينما الجيب يتموج صعودًا ونزولًا فتنكسر المتباينة مرارًا.",
            en: "Absolute value is a V-shaped convex valley with zero violations, while sine waves up and down breaking the inequality repeatedly.",
          },
        },
      },
      {
        title: {
          ar: "مشتقة ثانية تحسم (Second Derivative Decides)",
          en: "Second Derivative Decides",
        },
        prompt: {
          ar: "لدالتين f(x)=x^2-4x وg(x)=x^3 احسب المشتقة الثانية عند نقاط مختارة واطبعها، وحدد أيهما محدبة على كل الخط الحقيقي.",
          en: "For f(x)=x^2-4x and g(x)=x^3 compute second derivatives at chosen points, print them, and decide which is convex on the whole real line.",
        },
        hint: {
          ar: "اشتق مرتين بقاعدة القوة وقارن الإشارات.",
          en: "Differentiate twice by the power rule and compare signs.",
        },
        solution: {
          language: "python",
          code: "# f'' = 2 دائمًا موجبة فهي محدبة، وg'' = 6x تتغير إشارتها فليست محدبة عالميًا\nfor x in [-2, 0, 2]:\n    print(f\"x={x}  f''=2  g''={6 * x}\")\nprint(\"f convex everywhere; g is not\")",
          explanation: {
            ar: "مشتقة f الثانية ثابتة موجبة فهي محدبة عالميًا، بينما g''=6x سالبة يسار الصفر فتنكسر عالمية تحدب g.",
            en: "f's second derivative is constantly positive so f is globally convex, while g''=6x is negative left of zero breaking g's global convexity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المحدبة وادٍ واحد: قطعة وصل أي نقطتين فوق المنحنى دائمًا.",
      "في المحدبة كل قاع محلي عالمي وكل نقطة حرجة هي الحل الأمثل.",
      "الاختبار: مشتقة ثانية غير سالبة، أو هيسيان قيمه الذاتية غير سالبة.",
      "انحدار خطي ولوجستي محدبة، وشبكات عميقة غير محدبة تنجح تجريبيًا.",
    ],
    takeawaysEn: [
      "Convex means one valley: any segment between points lies above the curve.",
      "In convex problems every local minimum is global and every critical point optimal.",
      "Test: nonnegative second derivative, or Hessian with nonnegative eigenvalues.",
      "Linear and logistic regression are convex; deep networks are non-convex yet work empirically.",
    ],
    glossary: [
      {
        term: "Convex Function",
        termAr: "الدالة المحدبة",
        definition: {
          ar: "دالة قطعة وصل أي نقطتين على منحنىها فوق المنحنى دائمًا.",
          en: "A function whose every chord lies above its curve.",
        },
      },
      {
        term: "Convex Set",
        termAr: "المجموعة المحدبة",
        definition: {
          ar: "مجموعة لا تخرج قطعة وصل أي نقطتين فيها عنها.",
          en: "A set containing the whole segment between any two of its points.",
        },
      },
      {
        term: "Strongly Convex",
        termAr: "المحدبة بقوة",
        definition: {
          ar: "محدبة بانحناء أدنى موجب يضمن قاعًا وحيدًا وتقاربًا أسرع.",
          en: "Convex with positive minimum curvature, unique valley, faster convergence.",
        },
      },
      {
        term: "Non-Convex",
        termAr: "غير المحدبة",
        definition: {
          ar: "دالة بقيعان محلية أو سروج متعددة بلا ضمان عالمي.",
          en: "A function with multiple local valleys or saddles, no global guarantee.",
        },
      },
      {
        term: "Positive Semidefinite",
        termAr: "شبه المعرف الموجب",
        definition: {
          ar: "مصفوفة قيمها الذاتية غير سالبة، انحناء صاعد في كل اتجاه.",
          en: "A matrix with nonnegative eigenvalues, upward curvature everywhere.",
        },
      },
    ],
    code: '# التحدب بضمانه: قاع محلي واحد هو العالمي\nimport random\nrandom.seed(7)\n\ndef f(x):\n    return x * x - 4 * x + 7  # محدبة: مشتقتها الثانية 2 موجبة دائمًا\n\n# القاع حيث المشتقة 2x-4 تساوي صفرًا أي x=2\nprint("minimum at x=2, f(2) =", f(2))\nfor x in [-1, 0, 1, 2, 3, 4]:\n    print(f"x={x}  f(x)={f(x)}  derivative={2 * x - 4}")',
    quiz: [
      {
        questionAr: "الدالة المحدبة تتميز بأن قطعة وصل أي نقطتين على منحنىها:",
        questionEn: "A convex function's chord between any two curve points:",
        optionsAr: [
          "تقع فوق المنحنى أو عليه",
          "تقع تحت المنحنى دائمًا",
          "تتقاطع مع المنحنى مرارًا دون أي استثناء يذكر أبدًا",
          "لا يمكن رسمها أصلًا",
        ],
        optionsEn: [
          "Lies above the curve or on it",
          "Always lies below the curve",
          "Crosses the curve repeatedly without any exception ever",
          "Cannot be drawn at all",
        ],
        answer: 0,
        explanationAr:
          "هذا هو تعريف التحدب: قيمة نقطة الخلط لا تتجاوز خلط القيمتين.",
        explanationEn:
          "That is the convexity definition: blend-point value never exceeds blended values.",
      },
      {
        questionAr: "في دالة محدبة، كل قاع محلي هو:",
        questionEn: "In a convex function, every local minimum is:",
        optionsAr: [
          "خادعًا يجب تجاهله مهما كانت طبيعة المسألة المدروسة",
          "قاعًا عالميًا أيضًا",
          "قمة مقلوبة الشكل",
          "نقطة سرجية حتمًا",
        ],
        optionsEn: [
          "Deceptive and to be ignored whatever the studied problem's nature",
          "Also a global minimum",
          "An inverted peak shape",
          "Necessarily a saddle point",
        ],
        answer: 1,
        explanationAr:
          "وادٍ واحد بلا جيوب: لا قاع محلي إلا وهو الأعمق في الأرض كلها.",
        explanationEn:
          "One valley, no pockets: no local bottom exists except the deepest overall.",
      },
      {
        questionAr: "اختبار تحدب دالة بمتغير واحد بالمشتقة الثانية يشترط:",
        questionEn: "The second-derivative convexity test in 1D requires:",
        optionsAr: [
          "f'' سالبة في كل مكان",
          "f'' صفرًا عند القاع فقط في كل مسألة وكل بيانات متاحة",
          "f'' غير سالبة في كل مكان",
          "f' موجبة في كل مكان",
        ],
        optionsEn: [
          "f'' negative everywhere",
          "f'' zero only at the valley in every problem and all available data",
          "f'' nonnegative everywhere",
          "f' positive everywhere",
        ],
        answer: 2,
        explanationAr:
          "انحناء صاعد دائمًا يعني ميلًا متزايدًا ومنحنى واديًا واحدًا.",
        explanationEn:
          "Always-upward curvature means increasing slope and a single-valley curve.",
      },
      {
        questionAr: "أي مسألة غير محدبة عادة؟",
        questionEn: "Which problem is typically non-convex?",
        optionsAr: [
          "انحدار خطي بمربع الخطأ بصورة مطلقة لا تقبل أي تقييد",
          "انحدار لوجستي للتصنيف",
          "آلة متجهات داعمة",
          "شبكة عميقة بطبقات غير خطية",
        ],
        optionsEn: [
          "Linear regression, squared error in an absolute way allowing no qualification",
          "Logistic regression classification",
          "Support vector machine",
          "Deep network, nonlinear layers",
        ],
        answer: 3,
        explanationAr:
          "تركيب طبقات غير خطية يصنع قيعانًا وسروجًا كثيرة فتنكسر المحدبية.",
        explanationEn:
          "Composing nonlinear layers creates many valleys and saddles, breaking convexity.",
      },
    ],
  },
];
