import type { CourseLesson } from "@/data/course-types";

export const calculusUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "calculus-ml-physics-applications",
    titleAr:
      "التفاضل في تعلم الآلة والفيزياء (Calculus in Machine Learning and Physics): تدرج وسرعة وتحسين",
    titleEn:
      "Calculus in machine learning and physics: gradient, velocity, and optimization",
    summaryAr:
      "سرعة وتسارع وطاقة، معادلات حركة، خسارة وتدرج وانتشار خلفي بسلسلة، تحسين مقيد وحساسية، ونمذجة تغير ببيانات وحدود.",
    summaryEn:
      "Velocity, acceleration, energy, motion equations, loss, gradient, backpropagation by chain, constrained optimization and sensitivity, and change modeling with data and limits.",
    duration: "100 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-1",
    prerequisitesAr: [
      "الدرس السابق: تكاملات مزدوجة وتحسين متعدد (Double Integrals and Multivariable Optimization): حجم وتراكم على منطقة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Double integrals and multivariable optimization: volume and accumulation over a region.",
    ],
    objectivesAr: [
      "ربط موضع وسرعة وتسارع بمشتقات وتكاملات.",
      "حساب شغل وطاقة وتراكم قوة متغيرة.",
      "شرح خسارة وتدرج وانتشار خلفي بسلسلة.",
      "تحليل حساسية نموذج بمشتقات جزئية.",
      "تقييم حدود نموذج رياضي ببيانات وسياق.",
    ],
    objectivesEn: [
      "Link position, velocity, acceleration derivatives and integrals.",
      "Compute work, energy, variable-force accumulation.",
      "Explain loss, gradient, backpropagation by chain.",
      "Analyze model sensitivity by partial derivatives.",
      "Evaluate mathematical model limits with data and context.",
    ],
    explanationAr: [
      "فيزياء حركة: موضع s مشتقته سرعة v وثانيته تسارع a، وتكامل تسارع سرعة وتكامل سرعة إزاحة. قوة متغيرة شغلها تكامل، وطاقة حركية نصف كتلة مربع سرعة. قوانين حفظ تربط تراكمات ومعدلات.",
      "تعلم آلة: نموذج تنبؤ وخسارة (Loss) خطأ، تدرج خسارة بمعلمات اتجاه زيادة، نزول تدرجي تحديث، وانتشار خلفي (Backpropagation) سلسلة منظمة تحسب جزئيات كل معلمة بكفاءة. مشتقات لا تفهم بيانات؛ تصميم خسارة وبيانات يقرران ما يتعلم.",
      "حساسية (Sensitivity) مشتقة مخرج لمدخل تقيس أثرًا محليًا وتوجه قياسًا وتحكمًا. تحسين مقيد موارد وسلامة بلاغرانج أو عقوبات. نموذج رياضي تقريب بافتراضات؛ تحقق تجريبي وحدود أفق شرط استخدام.",
      "تفاضل لغة تغير عبر علوم: انتشار وباء، تبريد، إشارة، اقتصاد حدي، رسوميات إضاءة. إتقان ترجمة ظاهرة لمعدل وتراكم هو مهارة الكورس الختامية قبل مشروع.",
    ],
    explanationEn: [
      "Motion physics: position s derivative velocity v second acceleration a; integral acceleration velocity, integral velocity displacement. Variable force work integral; kinetic energy half mass velocity squared. Conservation laws link accumulations and rates.",
      "Machine learning: prediction model and loss error, loss gradient parameters increase direction, gradient descent update, backpropagation organized chain computes each parameter partial efficiently. Derivatives do not understand data; loss design and data decide what learns.",
      "Sensitivity output derivative input measures local effect guiding measurement and control. Constrained optimization resources and safety by Lagrange or penalties. Mathematical model approximation assumptions; empirical validation and horizon limits use conditions.",
      "Calculus change language across sciences: epidemic spread, cooling, signal, marginal economics, graphics lighting. Translating phenomenon to rate and accumulation is course final skill before project.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "موضع s(t)=t³−6t²+9t: سرعة مشتقة3t²−12t+9 وتسارع6t−12. عند t=1 سرعة صفر وتسارع سالب قمة موضع محلية. برنامج قيم ومشتقات.",
            "شرح سطرًا سطرًا: (1) s وv وa دوال موضع ومشتقتين. (2) قيم عند أزمنة. (3) سرعة صفر عند1 و3 نقاط تحول اتجاه. (4) تسارع إشارة يصنف قمة وقاعًا. وحدات متر ومتر/ثانية ومتر/ثانية².",
            "احسب إزاحة من0 إلى2 بتكامل سرعة أو فرق موضع وتحقق عدديًا.",
          ],
          en: [
            "Position s(t)=t³−6t²+9t: velocity derivative3t²−12t+9 acceleration6t−12. At t=1 velocity zero acceleration negative local position peak. Program values and derivatives.",
            "Line by line: (1) s,v,a position and two derivative functions. (2) values at times. (3) velocity zero at1 and3 direction turning points. (4) acceleration sign classifies peak and valley. Units meters, m/s, m/s².",
            "Compute displacement0 to2 integrating velocity or position difference verify numerically.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def s(t): return t**3-6*t*t+9*t\ndef v(t): return 3*t*t-12*t+9\ndef a(t): return 6*t-12\nfor t in [0,1,2,3]:\n    print(t, s(t), v(t), a(t))",
          explanation: {
            ar: "موضع وسرعة وتسارع بمشتقات.",
            en: "Position velocity acceleration derivatives.",
          },
          expectedOutput: "0 0 9 -12\n1 4 0 -6\n2 2 -3 0\n3 0 0 6",
        },
      },
      {
        title: {
          ar: "خسارة وانتشار خلفي بسلسلة",
          en: "Loss and backpropagation by chain",
        },
        paragraphs: {
          ar: [
            "تنبؤ ŷ=wx وخسارة L=(ŷ−y)²: مشتقة w هي2(ŷ−y)x سلسلة خسارة لتنبؤ لمعلمة. شبكة عميقة مسارات كثيرة تجمع جزئيات بمصفوفات. تدرج صغير قد تلاشي إشارة طبقات عميقة بدوال مشبعة.",
            "بيانات متحيزة وخسارة مصممة خطأ يعلمان هدفًا خاطئًا بكفاءة رياضية.",
          ],
          en: [
            "Prediction ŷ=wx loss L=(ŷ−y)²: w derivative2(ŷ−y)x chain loss to prediction to parameter. Deep network many paths sum partials matrices. Small gradient may vanish deep layers saturated functions.",
            "Biased data and wrongly designed loss teach wrong objective with mathematical efficiency.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'w,x,y=0.5,2,3\npred=w*x\ngrad=2*(pred-y)*x\nprint(pred, grad)\nprint("update w", w-0.1*grad)',
          explanation: {
            ar: "تدرج خسارة خطية وتحديث معلمة.",
            en: "Linear loss gradient parameter update.",
          },
          expectedOutput: "1.0 -8.0\nupdate w 1.3",
        },
      },
      {
        title: {
          ar: "طاقة وشغل وحفظ",
          en: "Energy, work, conservation",
        },
        paragraphs: {
          ar: [
            "نابض طاقة وضع نصف kx² مشتقتها قوة kx بإشارة استعادة، وشغل قوة متغيرة تكاملها. تحويل طاقة حركية ووضع بلا احتكاك حفظ مجموع. مشتقة وتكامل يربطان قوة وطاقة.",
            "احتكاك يبدد طاقة ميكانيكية حرارة؛ نموذج مثالي حدوده معلنة.",
          ],
          en: [
            "Spring potential energy half kx² derivative force kx restoring sign; variable force work integral. Kinetic/potential conversion without friction total conserved. Derivative and integral link force and energy.",
            "Friction dissipates mechanical energy heat; ideal model limits declared.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'k,x=100,0.2\nprint("potential",0.5*k*x*x,"force magnitude",k*x)',
          explanation: {
            ar: "طاقة وضع نابض وقوته.",
            en: "Spring potential energy and force.",
          },
          expectedOutput: "potential 2.0 force magnitude 20.0",
        },
      },
      {
        title: {
          ar: "حساسية وتحكم وحدود نموذج",
          en: "Sensitivity, control, model limits",
        },
        paragraphs: {
          ar: [
            "مشتقة مخرج لمعلمة توجه أي قياس يحسن تنبؤًا وأي تحكم أثره أكبر. حساسية محلية قد تتغير بعيد نقطة تشغيل؛ سيناريوهات ومحاكاة تكمل. نموذج بلا تحقق بيانات قصة رياضية لا أداة قرار.",
            "عدم يقين معلمات ينتقل لمخرج بمشتقات أو محاكاة مونت كارلو.",
          ],
          en: [
            "Output derivative parameter guides which measurement improves prediction and control largest effect. Local sensitivity may change far operating point; scenarios and simulation complete. Model without data validation mathematical story not decision tool.",
            "Parameter uncertainty propagates output by derivatives or Monte Carlo simulation.",
          ],
        },
        table: {
          title: {
            ar: "قرار: معدل أم تراكم في تطبيق؟",
            en: "Decision: rate or accumulation in application?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "مثال"],
            en: ["Question", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: ["سرعة لحظة من موضع", "مشتقة", "عداد سرعة"],
              cellsEn: [
                "Instant speed from position",
                "Derivative",
                "Speedometer",
              ],
            },
            {
              cellsAr: ["إزاحة من سرعة زمنية", "تكامل", "عداد مسافة"],
              cellsEn: [
                "Displacement from velocity time",
                "Integral",
                "Odometer",
              ],
            },
            {
              cellsAr: ["تحسين معلمات خسارة", "تدرج ونزول", "تعلم آلة"],
              cellsEn: [
                "Optimize loss parameters",
                "Gradient descent",
                "Machine learning",
              ],
            },
            {
              cellsAr: ["أثر مدخل محلي", "جزئية حساسية", "تحكم وقياس"],
              cellsEn: [
                "Local input effect",
                "Sensitivity partial",
                "Control and measurement",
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
          ar: "خطأ: تدرج خسارة يعني نموذجًا عادلًا",
          en: "Mistake: loss gradient means fair model",
        },
        body: {
          ar: "بيانات وخسارة متحيزة تعلم ظلمًا بكفاءة؛ تدقيق سياق واجب.",
          en: "Biased data and loss teach injustice efficiently; context audit required.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سرعة صفر تعني تسارع صفر",
          en: "Mistake: zero velocity means zero acceleration",
        },
        body: {
          ar: "قمة موضع سرعة صفر وتسارع سالب؛ مشتقتان مستقلتان لحظيًا.",
          en: "Position peak velocity zero acceleration negative; derivatives independent instantaneously.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نموذج رياضي بلا تحقق تجريبي",
          en: "Mistake: mathematical model without empirical validation",
        },
        body: {
          ar: "افتراضات قد تنهار خارج أفق؛ بيانات وحدود شرط قرار.",
          en: "Assumptions may collapse outside horizon; data and limits decision condition.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حركة وإزاحة",
          en: "Exercise: motion and displacement",
        },
        prompt: {
          ar: "سرعة v(t)=3t²−12t+9 من0 إلى2 إزاحة بتكامل وفرق موضع s=t³−6t²+9t.",
          en: "Velocity v(t)=3t²−12t+9 0 to2 displacement integral and position difference s=t³−6t²+9t.",
        },
        requirements: {
          ar: ["مشتقة عكسية سرعة.", "s(2)−s(0)."],
          en: ["Velocity antiderivative.", "s(2)−s(0)."],
        },
        hint: {
          ar: "s(2)=2 وs(0)=0.",
          en: "s(2)=2 s(0)=0.",
        },
        solution: {
          language: "python",
          code: "def s(t): return t**3-6*t*t+9*t\nprint(s(2)-s(0))",
          explanation: {
            ar: "إزاحة2 رغم تغير اتجاه سرعة.",
            en: "Displacement2 despite velocity direction change.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تحديث خسارة",
          en: "Exercise: loss update",
        },
        prompt: {
          ar: "ŷ=wx وw=1,x=3,y=5 وخسارة مربعة وخطوة0.05. تدرج وw جديد؟",
          en: "ŷ=wx w=1,x=3,y=5 squared loss step0.05. Gradient and new w?",
        },
        requirements: {
          ar: ["تدرج2(ŷ−y)x.", "تحديث عكس تدرج."],
          en: ["Gradient2(ŷ−y)x.", "Update opposite gradient."],
        },
        hint: {
          ar: "تنبؤ3 وخطأ−2 وتدرج−12.",
          en: "Prediction3 error−2 gradient−12.",
        },
        solution: {
          language: "python",
          code: "w,x,y=1,3,5\ngrad=2*(w*x-y)*x\nprint(grad, w-0.05*grad)",
          explanation: {
            ar: "w جديد1.6 يقرب تنبؤًا لهدف.",
            en: "New w1.6 moves prediction toward target.",
          },
        },
      },
    ],
    takeawaysAr: [
      "موضع وسرعة وتسارع مشتقات متسلسلة.",
      "تكامل معدل تراكم وشغل وطاقة.",
      "خسارة وتدرج وسلسلة تعلم آلة.",
      "حساسية جزئية أثر محلي.",
      "نموذج بتحقق وحدود أفق.",
    ],
    takeawaysEn: [
      "Position velocity acceleration chained derivatives.",
      "Rate integral accumulation work energy.",
      "Loss gradient chain machine learning.",
      "Sensitivity partial local effect.",
      "Model validation and horizon limits.",
    ],
    glossary: [
      {
        term: "Velocity / acceleration",
        termAr: "سرعة / تسارع",
        definition: {
          ar: "مشتقة موضع أولى وثانية زمنيًا.",
          en: "Position first and second time derivatives.",
        },
      },
      {
        term: "Loss function",
        termAr: "دالة خسارة",
        definition: {
          ar: "مقياس خطأ نموذج يقلل بتدرج.",
          en: "Model error measure minimized by gradient.",
        },
      },
      {
        term: "Backpropagation",
        termAr: "انتشار خلفي",
        definition: {
          ar: "سلسلة منظمة لحساب جزئيات خسارة معلمات.",
          en: "Organized chain computing loss parameter partials.",
        },
      },
      {
        term: "Sensitivity",
        termAr: "حساسية",
        definition: {
          ar: "مشتقة مخرج لمدخل أثر محلي.",
          en: "Output derivative input local effect.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Calculus applications demo: motion\ndef s(t): return t**3-6*t*t+9*t\nprint([s(t) for t in range(4)])",
    quiz: [
      {
        questionAr: "سرعة صفر وتسارع سالب عند لحظة يعني؟",
        questionEn: "Zero velocity negative acceleration instant means?",
        optionsAr: [
          "سكون دائم",
          "تسارع صفر",
          "قمة موضع محلية وتحول اتجاه",
          "موضع صفر",
        ],
        optionsEn: [
          "Permanent rest",
          "Zero acceleration",
          "Local position peak direction turn",
          "Zero position",
        ],
        answer: 2,
        explanationAr: "مشتقة أولى صفر وثانية سالبة.",
        explanationEn: "First derivative zero second negative.",
      },
      {
        questionAr: "تدرج خسارة لمعلمة يستخدم في نزول؟",
        questionEn: "Loss parameter gradient used descent?",
        optionsAr: [
          "تحديث باتجاه تدرج لزيادة خسارة",
          "حذف معلمة",
          "تكامل بيانات",
          "تحديث عكس تدرج بخطوة تعلم",
        ],
        optionsEn: [
          "Update gradient direction increase loss",
          "Delete parameter",
          "Integrate data",
          "Update opposite gradient learning step",
        ],
        answer: 3,
        explanationAr: "عكس صعود خسارة يقللها محليًا.",
        explanationEn: "Opposite loss ascent locally reduces it.",
      },
      {
        questionAr: "شغل قوة متغيرة على مسافة؟",
        questionEn: "Variable force work over distance?",
        optionsAr: [
          "تكامل قوة بالنسبة موضع",
          "مشتقة قوة فقط",
          "قوة قصوى فقط",
          "متوسط بلا مسافة",
        ],
        optionsEn: [
          "Integral force with respect position",
          "Force derivative only",
          "Maximum force only",
          "Average without distance",
        ],
        answer: 0,
        explanationAr: "تراكم قوة في مسافات صغيرة.",
        explanationEn: "Accumulate force small distances.",
      },
      {
        questionAr: "انتشار خلفي رياضيًا؟",
        questionEn: "Backpropagation mathematically?",
        optionsAr: [
          "تكامل مزدوج فقط",
          "قاعدة سلسلة منظمة لجزئيات خسارة",
          "نهاية جانبية",
          "كسور جزئية",
        ],
        optionsEn: [
          "Double integral only",
          "Organized chain rule loss partials",
          "One-sided limit",
          "Partial fractions",
        ],
        answer: 1,
        explanationAr: "مسارات تأثير معلمات تجمع بسلسلة.",
        explanationEn: "Parameter influence paths sum by chain.",
      },
    ],
  },
  {
    slug: "calculus-capstone-model",
    titleAr:
      "مشروع ختامي: نموذج تغير كامل (Capstone: A Complete Change Model) من ظاهرة إلى قرار",
    titleEn: "Capstone: a complete change model from phenomenon to decision",
    summaryAr:
      "تتويج الكورس: اختيار ظاهرة تغير، نموذج مشتقة وتكامل أو معادلة تفاضلية، تقدير معلمات ببيانات، تحسين وحساسية، تقرير قرار وحدود وإعادة إنتاج وسلّم100.",
    summaryEn:
      "Course culmination: choose change phenomenon, derivative/integral or differential-equation model, parameter estimation with data, optimization and sensitivity, decision report, limits, reproducibility, and 100-point rubric.",
    duration: "180 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-1",
    prerequisitesAr: [
      "الدرس السابق: التفاضل في تعلم الآلة والفيزياء (Calculus in Machine Learning and Physics): تدرج وسرعة وتحسين.",
    ],
    prerequisitesEn: [
      "Previous lesson: Calculus in machine learning and physics: gradient, velocity, and optimization.",
    ],
    objectivesAr: [
      "ترجمة ظاهرة تغير لمتغيرات ومعدل وتراكم وقيد.",
      "بناء نموذج تفاضلي أو تحسين وتقدير معلمات ببيانات.",
      "حل وتحقق عددي/تجريبي وحساسية معلمات.",
      "تقرير قرار بحدود أفق وافتراضات وإعادة إنتاج.",
      "عرض مشروع بسلّم100 وخارطة تعلم تالية.",
    ],
    objectivesEn: [
      "Translate change phenomenon variables, rate, accumulation, constraint.",
      "Build differential or optimization model estimate parameters data.",
      "Solve and validate numerically/empirically sensitivity parameters.",
      "Decision report horizon limits assumptions reproducibility.",
      "Present project 100 rubric next-learning roadmap.",
    ],
    explanationAr: [
      "مشروعك نموذج تغير كامل: ظاهرة حركة أو نمو أو تبريد أو انتشار أو تسعير أو طاقة، متغيرات ووحدات ومعدل وتراكم وقيد وهدف قرار. نموذج بلا سؤال قرار تمرين رموز؛ سؤال بلا نموذج رأي. اربطهما ببروتوكول قبل حساب.",
      "قدر معلمات ببيانات حقيقية أو محاكاة موثقة مصدر وبذرة، حل تحليليًا أو عدديًا، تحقق بنقاط لم تستخدم تقديرًا وبوحدات وحالات حدية. حساسية معلمة رئيسية وسيناريوهات تكشف هشاشة تنبؤ.",
      "حسن قرارًا بقيد أو تنبأ بأفق معلن، واعرض حدود افتراضات وانكسار نموذج خارج مدى. إعادة إنتاج كود وبيانات وخطوات؛ قارئ مستقل يصل نتيجة. أخلاقيات إن أثر نموذج في بشر: تحيز وخصوصية ومراجعة.",
      "سلّم100: ظاهرة ونموذج20، معلمات وبيانات20، حل وتحقق25، تحسين/حساسية20، تقرير وحدود وإعادة إنتاج15. اجتياز وحدات60% ومشروع وامتحان شهادة تفاضل وتكامل. تالٍ: معادلات تفاضلية متقدمة وتحليل عددي وفيزياء وتعلم آلة وتحسين.",
    ],
    explanationEn: [
      "Your project complete change model: motion, growth, cooling, diffusion, pricing, energy phenomenon, variables units rate accumulation constraint decision objective. Model without decision question symbol exercise; question without model opinion. Link by protocol before computation.",
      "Estimate parameters real data or documented simulation source seed, solve analytically or numerically, validate points not used estimating, units and edge cases. Main parameter sensitivity and scenarios reveal prediction fragility.",
      "Optimize decision constraint or predict declared horizon, show assumption limits and model breakdown outside range. Reproducibility code data steps; independent reader reaches result. Ethics if model affects people: bias privacy review.",
      "Rubric100: phenomenon/model20, parameters/data20, solution/validation25, optimization/sensitivity20, report/limits/reproducibility15. Passing units60%, project, exam Calculus certificate. Next: advanced differential equations, numerical analysis, physics, machine learning, optimization.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نموذج مصغر تبريد قهوة: T=20+70e^(−0.1t)، قرار متى تصل45° حل لوغاريتمي نحو10.3 دقيقة. حساسية k±20% تغير زمنًا وحدود كوب وبيئة تعلن.",
            "شرح سطرًا سطرًا: (1) معلمات بيئة وابتدائية وk. (2) حل زمن بعكس أسية ولوغاريتم نسبة فروق. (3) حساسية k مضروب0.8 و1.2. (4) طباعة قرار ومدى. نموذج صغير بكل عناصر مشروع: معادلة وحل وحساسية وحدود.",
            "صمم نسختك بظاهرة تهمك واكتب سؤال قرار وبيانات تقدير قبل أي صيغة.",
          ],
          en: [
            "Miniature coffee cooling model: T=20+70e^(−0.1t), decision when reaches45° logarithmic solution about10.3 minutes. Sensitivity k±20% changes time; cup/environment limits declared.",
            "Line by line: (1) environment initial k parameters. (2) solve time inverting exponential log difference ratio. (3) sensitivity k times0.8 and1.2. (4) print decision and range. Small model all project elements: equation, solution, sensitivity, limits.",
            "Design your version phenomenon you care, write decision question and estimation data before any formula.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\ndef time_to(k):\n    return -math.log((45-20)/70) / k\nfor factor in [0.8, 1.0, 1.2]:\n    print(factor, round(time_to(0.1*factor),2))",
          explanation: {
            ar: "نموذج تبريد مصغر بحل وحساسية.",
            en: "Miniature cooling model solution sensitivity.",
          },
          expectedOutput: "0.8 12.87\n1.0 10.3\n1.2 8.58",
        },
      },
      {
        title: {
          ar: "بروتوكول نموذج قبل حساب",
          en: "Model protocol before computation",
        },
        paragraphs: {
          ar: [
            "اكتب ظاهرة وسؤال قرار ومتغيرات ووحدات وقانون معدل وافتراضات وبيانات تقدير وتحقق ومعيار نجاح وأفق. بروتوكول يمنع اختيار نموذج بعد رؤية نتيجة مرغوبة ويجعل حدودًا قابلة نقد.",
            "بيانات محاكاة تعلن توليدها وبذرتها ولا تقدم كقياس واقعي.",
          ],
          en: [
            "Write phenomenon, decision question, variables, units, rate law, assumptions, estimation/validation data, success criterion, horizon. Protocol prevents choosing model after desired result and makes limits criticizable.",
            "Simulated data declares generation and seed, not presented as real measurement.",
          ],
        },
      },
      {
        title: {
          ar: "حل وتحقق وحساسية",
          en: "Solution, validation, sensitivity",
        },
        paragraphs: {
          ar: [
            "حل تحليلي إن أمكن وعددي بخطوات معلنة إن تعقد، تحقق وحدات وحالات حدية ونقاط محتجزة وبواقي تنبؤ. حساسية معلمات وسيناريوهات ترسم مدى قرار لا رقمًا مقدسًا. خطأ نموذج وقياس وعددي يفصل قدر الإمكان.",
            "تنبؤ خارج مدى بيانات استقراء يعلن مخاطرة لا يقدم كقياس.",
          ],
          en: [
            "Analytic solution if possible, numeric declared steps if complex; validate units, edge cases, held-out points, prediction residuals. Parameter sensitivity and scenarios draw decision range not sacred number. Model, measurement, numeric error separated as possible.",
            "Prediction outside data range extrapolation declares risk, not presented as measurement.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nfor k in [0.08,0.1,0.12]:\n    print(k, round(20+70*math.exp(-k*10),1))",
          explanation: {
            ar: "حساسية تبريد لمعلمة k.",
            en: "Cooling sensitivity parameter k.",
          },
          expectedOutput: "0.08 51.5\n0.1 45.8\n0.12 41.1",
        },
      },
      {
        title: {
          ar: "عرض وشهادة وخارطة تالية",
          en: "Presentation, certificate, next roadmap",
        },
        paragraphs: {
          ar: [
            "اعرض عشر دقائق: ظاهرة وقرار، نموذج ومعلمات، نتيجة وتحقق، حساسية وحدود، توصية. أسئلة لجنة: لماذا قانون معدل؟ مصدر معلمات؟ أين ينكسر نموذج؟ ما كلفة خطأ؟ إجابات موثقة بسلّم.",
            "تالٍ بحسب هدف: معادلات تفاضلية وفيزياء، تحليل عددي، تحسين وتعلم آلة، احتمال وعمليات عشوائية. أساس معدل وتراكم الآن لغة مشتركة.",
          ],
          en: [
            "Present ten minutes: phenomenon and decision, model and parameters, result and validation, sensitivity and limits, recommendation. Panel questions: why rate law? parameter source? where model breaks? error cost? Documented rubric answers.",
            "Next by goal: differential equations and physics, numerical analysis, optimization and machine learning, probability and stochastic processes. Rate and accumulation foundation now shared language.",
          ],
        },
        table: {
          title: {
            ar: "قرار: سلّم مشروع تفاضل ختامي",
            en: "Decision: calculus capstone rubric",
          },
          headers: {
            ar: ["البند", "نقاط", "دليل"],
            en: ["Item", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "ظاهرة ونموذج وافتراضات",
                "20",
                "متغيرات ووحدات وقانون معدل",
              ],
              cellsEn: [
                "Phenomenon model assumptions",
                "20",
                "Variables units rate law",
              ],
            },
            {
              cellsAr: ["معلمات وبيانات", "20", "مصدر وتقدير وتحقق"],
              cellsEn: [
                "Parameters and data",
                "20",
                "Source estimation validation",
              ],
            },
            {
              cellsAr: ["حل وتحسين/تنبؤ", "25", "اشتقاق وتكامل وقيد"],
              cellsEn: [
                "Solution optimization/prediction",
                "25",
                "Derivative integral constraint",
              ],
            },
            {
              cellsAr: [
                "حساسية وحدود وإعادة إنتاج",
                "35",
                "سيناريوهات وكود وعرض",
              ],
              cellsEn: [
                "Sensitivity limits reproducibility",
                "35",
                "Scenarios code presentation",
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
          ar: "خطأ: نموذج بلا سؤال قرار",
          en: "Mistake: model without decision question",
        },
        body: {
          ar: "رموز صحيحة بلا استخدام؛ اربط ظاهرة بقرار ومعيار نجاح.",
          en: "Correct symbols no use; link phenomenon decision success criterion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معلمات مخترعة وتنبؤ واثق",
          en: "Mistake: invented parameters confident prediction",
        },
        body: {
          ar: "قدر ببيانات وحساسية وحدود أفق أو اعلن محاكاة تعليمية.",
          en: "Estimate data sensitivity horizon limits or declare educational simulation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استقراء خارج مدى بلا تحذير",
          en: "Mistake: extrapolation outside range no warning",
        },
        body: {
          ar: "نموذج ينكسر بقيود وسعة؛ أفق صلاحية جزء نتيجة.",
          en: "Model breaks constraints capacity; validity horizon part of result.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مشروع: نموذج تغير كامل",
          en: "Project: complete change model",
        },
        prompt: {
          ar: "نفذ نموذج ظاهرة بسؤال قرار وبروتوكول ومعلمات بيانات وحل وتحقق وحساسية وتقرير حدود وإعادة إنتاج.",
          en: "Execute phenomenon model decision question, protocol, data parameters, solution, validation, sensitivity, limits report, reproducibility.",
        },
        requirements: {
          ar: [
            "وحدات وافتراضات معلنة.",
            "تحقق بنقطة محتجزة أو حالة حدية.",
            "حساسية معلمة رئيسية وسيناريو.",
          ],
          en: [
            "Units assumptions declared.",
            "Validate held-out point or edge case.",
            "Main parameter sensitivity scenario.",
          ],
        },
        hint: {
          ar: "ابدأ قانون معدل بسيط قابل دحض ببيانات.",
          en: "Start simple rate law falsifiable by data.",
        },
        solution: {
          language: "python",
          code: "import math\n# skeleton: cooling model, replace with your phenomenon\nTenv,T0,k=20,90,0.1\nfor t in [0,5,10]:\n    print(t, round(Tenv+(T0-Tenv)*math.exp(-k*t),1))",
          explanation: {
            ar: "هيكل نموذج تبريد بداية مشروعك.",
            en: "Cooling model skeleton project start.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة نموذج زميل",
          en: "Exercise: peer model review",
        },
        prompt: {
          ar: "راجع مشروعًا بسلّم: ظاهرة ومعلمات وحل وتحقق وحساسية وحدود وإعادة إنتاج، ثلاث ملاحظات قابلة تنفيذ.",
          en: "Review project rubric: phenomenon, parameters, solution, validation, sensitivity, limits, reproducibility; three actionable notes.",
        },
        requirements: {
          ar: ["نقد منهج لا شخص.", "كل ملاحظة دليل واقتراح."],
          en: ["Critique method not person.", "Each note evidence suggestion."],
        },
        hint: {
          ar: "ابحث قفزة صيغة لقرار بلا حدود.",
          en: "Find formula-to-decision leap without limits.",
        },
        solution: {
          language: "python",
          code: "checks=['phenomenon','parameters','validation','sensitivity','limits','seed']\nfor c in checks: print('review',c)",
          explanation: {
            ar: "قائمة مراجعة نموذج تغير.",
            en: "Change-model review checklist.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ظاهرة وسؤال قرار قبل نموذج.",
      "معدل وتراكم وقيد بلغة واحدة.",
      "معلمات بيانات وتحقق محتجَز.",
      "حساسية وحدود أفق جزء نتيجة.",
      "إعادة إنتاج كود وبيانات وخطوات.",
    ],
    takeawaysEn: [
      "Phenomenon and decision question before model.",
      "Rate, accumulation, constraint one language.",
      "Data parameters and held-out validation.",
      "Sensitivity and horizon limits part result.",
      "Reproducibility code, data, steps.",
    ],
    glossary: [
      {
        term: "Change model",
        termAr: "نموذج تغير",
        definition: {
          ar: "قانون معدل وتراكم يصف ظاهرة وقرارًا.",
          en: "Rate and accumulation law describing phenomenon and decision.",
        },
      },
      {
        term: "Parameter estimation",
        termAr: "تقدير معلمات",
        definition: {
          ar: "استنتاج ثوابت نموذج من بيانات قياس.",
          en: "Inferring model constants from measurement data.",
        },
      },
      {
        term: "Sensitivity analysis",
        termAr: "تحليل حساسية",
        definition: {
          ar: "أثر تغير معلمات في نتيجة وقرار.",
          en: "Parameter change effect on result and decision.",
        },
      },
      {
        term: "Validity horizon",
        termAr: "أفق صلاحية",
        definition: {
          ar: "مدى زمن/قيم يثق فيه بنموذج.",
          en: "Time/value range model trusted.",
        },
      },
      {
        term: "Reproducibility",
        termAr: "قابلية إعادة إنتاج",
        definition: {
          ar: "مستقل يصل نتيجة بكود وبيانات موثقة.",
          en: "Independent reaches result documented code data.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Capstone demo: cooling decision\nimport math\nprint(round(-math.log(25/70)/0.1,2), 'minutes to 45C')",
    quiz: [
      {
        questionAr: "أول خطوة مشروع نموذج تغير؟",
        questionEn: "First step change-model project?",
        optionsAr: [
          "صيغة معقدة فورًا",
          "تنبؤ بلا بيانات",
          "رسم بلا وحدات",
          "ظاهرة وسؤال قرار وبروتوكول قبل حساب",
        ],
        optionsEn: [
          "Complex formula immediately",
          "Prediction without data",
          "Graph without units",
          "Phenomenon, decision question, protocol before computation",
        ],
        answer: 3,
        explanationAr: "تصميم يحدد نموذجًا وبيانات صالحة.",
        explanationEn: "Design determines valid model and data.",
      },
      {
        questionAr: "تحقق نموذج قوي يشمل؟",
        questionEn: "Strong model validation includes?",
        optionsAr: [
          "نقاط محتجزة ووحدات وحالات حدية وبواقي",
          "نقاط تقدير نفسها فقط",
          "شكل منحنى جميل فقط",
          "معلمة مخترعة",
        ],
        optionsEn: [
          "Held-out points, units, edge cases, residuals",
          "Estimation points only",
          "Pretty curve shape only",
          "Invented parameter",
        ],
        answer: 0,
        explanationAr: "اختبار خارج بناء نموذج يكشف تعميمًا.",
        explanationEn: "Test outside model building reveals generalization.",
      },
      {
        questionAr: "حساسية معلمة رئيسية هدفها؟",
        questionEn: "Main parameter sensitivity purpose?",
        optionsAr: [
          "إخفاء عدم يقين",
          "مدى نتيجة وهشاشة قرار بتغير افتراض",
          "إلغاء بيانات",
          "ضمان تنبؤ",
        ],
        optionsEn: [
          "Hide uncertainty",
          "Result range and decision fragility under assumption change",
          "Cancel data",
          "Guarantee prediction",
        ],
        answer: 1,
        explanationAr: "سيناريوهات ترسم مخاطرة قرار.",
        explanationEn: "Scenarios draw decision risk.",
      },
      {
        questionAr: "استقراء بعيد خارج بيانات حكمه؟",
        questionEn: "Far extrapolation outside data verdict?",
        optionsAr: [
          "دقيق حتمًا بصيغة",
          "ممنوع رياضيًا دائمًا",
          "مخاطرة معلنة بحدود أفق لا قياس واثق",
          "لا يحتاج تحذيرًا",
        ],
        optionsEn: [
          "Certainly exact by formula",
          "Always mathematically forbidden",
          "Declared risk horizon limits, not confident measurement",
          "Needs no warning",
        ],
        answer: 2,
        explanationAr: "نموذج قد ينكسر بقيود وسعة.",
        explanationEn: "Model may break constraints capacity.",
      },
    ],
  },
];
