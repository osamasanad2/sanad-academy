import type { CourseLesson } from "@/data/course-types";

export const optimizationMathUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "constrained-optimization-lagrange",
    titleAr:
      "التحسين المقيد ومضاعفات لاغرانج (Constrained Optimization and Lagrange Multipliers)",
    titleEn: "Constrained Optimization and Lagrange Multipliers",
    summaryAr:
      "أفضل حل بلا قيود قد يكون ممنوعًا: ميزانية محدودة أو وزن مقيد أو موارد ناقصة. تتعلم صياغة قيود مساواة وعدم مساواة، ومضاعفات لاغرانج (Lagrange Multipliers) التي تحول مقيدًا إلى غير مقيد، وتفسير المضاعف سعرًا ظليًا، وتحل مسائل مقيدة عدديًا في Python.",
    summaryEn:
      "The best unconstrained solution may be forbidden: limited budget, capped weights, scarce resources. You learn formulating equality and inequality constraints, Lagrange multipliers turning constrained into unconstrained, interpreting the multiplier as shadow price, and solving constrained problems numerically in Python.",
    duration: "85 دقيقة",
    source: "https://web.stanford.edu/~boyd/cvxbook/",
    prerequisitesAr: ["التدرج والتحدب وخطوط الكنتور من الوحدة الأولى."],
    prerequisitesEn: ["Gradient, convexity, and contour lines from unit one."],
    objectivesAr: [
      "صياغة قيود مساواة وعدم مساواة (Equality, Inequality Constraints) وتمييز منطقة مجدية.",
      "شرح مضاعفات لاغرانج (Lagrange Multipliers) ودالة لاغرانجيان (Lagrangian).",
      "حل مسألة مقيدة بمساواة تحليليًا وعدديًا والتحقق من شرط التماس.",
      "تفسير المضاعف سعرًا ظليًا (Shadow Price) لقيمة تخفيف القيد.",
      "ربط قيود تعلم آلة بميزانية وعدالة وحدود أوزان عملية.",
    ],
    objectivesEn: [
      "Formulate equality and inequality constraints, identifying the feasible region.",
      "Explain Lagrange multipliers and the Lagrangian function.",
      "Solve an equality-constrained problem analytically and numerically, verifying tangency.",
      "Interpret the multiplier as shadow price of relaxing the constraint.",
      "Connect machine learning constraints to budget, fairness, and practical weight limits.",
    ],
    explanationAr: [
      "تريد أرخص سلة غذاء بشرط سعرات كافية، أو أفضل نموذج بشرط زمن استجابة أقصى، أو أكبر ربح بميزانية إعلان محدودة. المنطقة المجدية (Feasible Region) هي كل الحلول المحققة للقيود، والحل الأمثل المقيد أفضل نقطة داخلها لا خارجها مهما بدا الخارج مغريًا. قيد مساواة (Equality Constraint) يفرض قيمة دقيقة كميزانية تُنفق كاملة، وقيد عدم مساواة (Inequality Constraint) يفرض حدًا لا يُتجاوز كسقف إنفاق. هندسيًا: خطوط كنتور الهدف تتماس مع حدود المنطقة المجدية عند الحل الأمثل غالبًا، لأن أي تحرك داخل المنطقة لا يحسّن وأي تحسن يخرج منها.",
      "مضاعفات لاغرانج (Lagrange Multipliers) تحول مسألة مقيدة بمساواة إلى معادلات أنيقة: ابنِ دالة لاغرانجيان (Lagrangian) تجمع الهدف زائد مضاعف λ في القيد، واشترط تدرجها صفرًا مع تحقق القيد نفسه. المعنى الهندسي أن تدرج الهدف وتدرج القيد متوازيان عند الحل: خط كنتور الهدف مماس لخط القيد فلا اتجاه مجدٍ يحسّن. المضاعف λ نفسه له معنى اقتصادي بديع: سعر ظلي (Shadow Price) يخبرك كم يتحسن الهدف الأمثل لو خففت القيد وحدة واحدة، معلومة قرار ذهبية عند التفاوض على ميزانيات وموارد.",
      "في تعلم الآلة القيود في كل مكان: حد على حجم أوزان لمنع فرط تخصيص، وميزانية زمن تدريب واستدلال، وقيود عدالة تحد تفاوت أداء بين مجموعات، وحدود أمان على مخرجات. كثير منها يتحول عمليًا إلى حدود جزاء في دالة الهدف كما في درس التنظيم، لكن فهم الصياغة المقيدة الصريحة يمنحك لغة دقيقة لما تفرضه فعلًا وسعر كل قيد. مسألة بلا قيود معلنة قد تخفي قيودًا ضمنية خطرة، فاكتب قيودك دائمًا كما تكتب هدفك.",
    ],
    explanationEn: [
      "You want the cheapest food basket subject to enough calories, the best model subject to maximum response time, or largest profit under limited ad budget. The feasible region is all solutions satisfying constraints, and the constrained optimum is the best point inside it, not outside however tempting. An equality constraint imposes an exact value like a fully spent budget; an inequality constraint imposes a cap like spending ceiling. Geometrically, objective contour lines touch the feasible region boundary at the optimum usually, because any move inside does not improve and any improvement exits.",
      "Lagrange multipliers turn equality-constrained problems into elegant equations: build the Lagrangian combining objective plus multiplier λ times constraint, require its gradient zero together with the constraint itself. Geometric meaning: objective and constraint gradients are parallel at the solution; objective contour is tangent to constraint line so no feasible direction improves. Multiplier λ itself has a beautiful economic meaning: shadow price telling how much the optimal objective improves if you relax the constraint by one unit, golden decision information when negotiating budgets and resources.",
      "In machine learning constraints are everywhere: weight-size caps preventing overfitting, training and inference time budgets, fairness constraints limiting performance gaps between groups, safety bounds on outputs. Many become penalty terms in the objective practically as in the regularization lesson, but understanding explicit constrained formulation gives precise language for what you truly impose and each constraint's price. A problem without declared constraints may hide dangerous implicit ones, so always write constraints as you write your objective.",
    ],
    sections: [
      {
        title: {
          ar: "مسألة مقيدة تحل بلاغرانج (A Constrained Problem Solved by Lagrange)",
          en: "A Constrained Problem Solved by Lagrange",
        },
        paragraphs: {
          ar: [
            "أقرب نقطة إلى الأصل على خط x+y=4: صغّر x^2+y^2 بشرط x+y=4. لاغرانجيان L=x^2+y^2+λ(x+y-4)، ومشتقتاه 2x+λ=0 و2y+λ=0 فيتساوى x وy، ومع القيد كل منهما 2. هندسيًا دوائر كنتور الهدف تتماس مع خط القيد عند (2,2). في الكود تحقق عدديًا بمسح نقاط الخط كلها أن (2,2) الأصغر فعلًا، واربط التحليل بالمسح كما تعودت: صيغة تبرهن ومسح يطمئن.",
            "غيّر القيد إلى x+y=6 فيصبح الحل (3,3) وقيمة الهدف من 8 إلى 18: تخفيف القيد هنا بمعنى إبعاد الخط زاد كلفة القرب. المضاعف λ=-4 عند الحل الأول يلخص حساسية الهدف الأمثل لتغير ثابت القيد، إشارته وحجمه معلومة قرار لا فضول رياضي. عندما يخبرك مضاعف أن قيد ميزانية يكلفك كثيرًا لكل وحدة، فالتفاوض على الميزانية قد يفوق تحسين الخوارزمية نفسها عائدًا.",
          ],
          en: [
            "Closest point to origin on line x+y=4: minimize x^2+y^2 subject to x+y=4. Lagrangian L=x^2+y^2+λ(x+y-4), derivatives 2x+λ=0 and 2y+λ=0 so x equals y, with constraint each is 2. Geometrically objective contour circles touch the constraint line at (2,2). In code verify numerically scanning all line points that (2,2) is truly smallest, linking analysis with scan as you are used to: formula proves, scan reassures.",
            "Change constraint to x+y=6 and solution becomes (3,3), objective rising from 8 to 18: relaxing here by moving the line raised closeness cost. Multiplier λ=-4 at first solution summarizes optimal objective sensitivity to constraint constant change; its sign and size are decision information, not mathematical curiosity. When a multiplier says a budget constraint costs you much per unit, negotiating budget may out-return improving the algorithm itself.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# أقرب نقطة للأصل على خط مقيد: تحليل لاغرانج ومسح تحقق\ndef objective(x, y):\n    return x * x + y * y\n\n# حل لاغرانج التحليلي: x=y والقيد x+y=4 فيعطي (2,2)\nx_star, y_star = 2.0, 2.0\nprint(f"lagrange solution: ({x_star}, {y_star}) objective={objective(x_star, y_star)}")\n\n# مسح عددي على نقاط الخط كلها للتحقق\nbest = min(((i / 10, 4 - i / 10) for i in range(81)),\n           key=lambda point: objective(*point))\nprint(f"scan best: {best} objective={objective(*best):.2f}")\n\n# حساسية القيد: خط أبعد x+y=6\nprint(f"constraint x+y=6 solution: (3, 3) objective={objective(3, 3)}")',
          explanation: {
            ar: "نطبع حل لاغرانج التحليلي (2,2) وقيمته، ثم نمسح إحدى وثمانين نقطة على خط القيد للتحقق أن الأفضل يطابقه، ثم نعرض أثر إبعاد القيد. تطابق التحليل والمسح يثبت فهم التماس الهندسي.",
            en: "We print analytic Lagrange solution (2,2) and its value, scan eighty-one points on the constraint line verifying the best matches, then show moving the constraint. Analysis-scan agreement proves geometric tangency understanding.",
          },
          expectedOutput:
            "lagrange solution: (2.0, 2.0) objective=8.0\nscan best: (2.0, 2.0) objective=8.00\nconstraint x+y=6 solution: (3, 3) objective=18",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "المضاعف معلومة قرار (Multiplier Is Decision Information)",
            en: "Multiplier Is Decision Information",
          },
          body: {
            ar: "اسأل دائمًا ماذا يكلفني كل قيد لكل وحدة تخفيف. قيد غالٍ يستحق تفاوضًا على موارده قبل أي تحسين خوارزمي إضافي.",
            en: "Always ask what each constraint costs per unit of relaxation. An expensive constraint deserves resource negotiation before any further algorithmic improvement.",
          },
        },
      },
      {
        title: {
          ar: "قيود عدم مساواة ومنطقة مجدية (Inequality Constraints and Feasible Region)",
          en: "Inequality Constraints and Feasible Region",
        },
        paragraphs: {
          ar: [
            "قيد عدم مساواة مثل x+y≤4 مع x,y≥0 يرسم منطقة مثلثة مجدية: الحل الأمثل إما داخلها إن كان قاع الهدف الحر داخلًا فالقيد غير فعال، أو على حدها إن كان القاع خارجًا فالقيد فعال ملزم. التمييز بين قيد فعال وغير فعال جوهري: غير الفعال لا يكلف شيئًا ومضاعفه صفر، والفعال يحدد الحل وسعره الظلي موجب الأثر. درس KKT التالي يصيغ هذا التمييز شروطًا دقيقة كاملة.",
            "عمليًا كثير من قيود عدم المساواة تتحول إلى جزاءات ناعمة في الهدف: عقوبة على تجاوز حد أوزان بدل منع صارم، لأن الجزاء أسهل حسابيًا مع SGD صاخب. لكن الجزاء الناعم قد يُنتهك عند ضغط هدف قوي، بينما القيد الصارم لا يُنتهك أبدًا. في أمان وعدالة وحدود قانونية الفرق مصيري: اختر صرامة القيد بحسب كلفة انتهاكه الحقيقية لا سهولة برمجته فقط.",
          ],
          en: [
            "An inequality like x+y≤4 with x,y≥0 draws a triangular feasible region: optimum either inside it if the free objective valley lies inside, constraint inactive, or on its boundary if valley lies outside, constraint active and binding. Distinguishing active from inactive is essential: inactive costs nothing with zero multiplier; active determines solution with effective shadow price. Next lesson's KKT formalizes this distinction into complete precise conditions.",
            "Practically many inequality constraints become soft penalties in the objective: punishment for exceeding a weight cap instead of strict prohibition, because penalties compute easier with noisy SGD. But soft penalties may be violated under strong objective pressure, while strict constraints never are. In safety, fairness, and legal limits the difference is fateful: choose constraint strictness by true violation cost, not programming ease alone.",
          ],
        },
        table: {
          title: {
            ar: "أنواع القيود (Constraint Types)",
            en: "Constraint Types",
          },
          headers: {
            ar: ["النوع", "الصيغة", "مثال عملي"],
            en: ["Type", "Form", "Practical example"],
          },
          rows: [
            {
              cellsAr: [
                "مساواة (Equality)",
                "g(x) = 0",
                "ميزانية تنفق كاملة تمامًا",
              ],
              cellsEn: ["Equality", "g(x) = 0", "Budget spent exactly in full"],
            },
            {
              cellsAr: [
                "عدم مساواة (Inequality)",
                "g(x) ≤ 0",
                "سقف زمن استجابة لا يتجاوز",
              ],
              cellsEn: [
                "Inequality",
                "g(x) ≤ 0",
                "Response time ceiling never exceeded",
              ],
            },
            {
              cellsAr: [
                "حدود صندوق (Box)",
                "a ≤ x ≤ b",
                "وزن بين سالب واحد وموجب واحد",
              ],
              cellsEn: [
                "Box bounds",
                "a ≤ x ≤ b",
                "Weight between minus one and plus one",
              ],
            },
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "مفاهيم مقيدة أساسية (Core Constrained Concepts)",
          en: "Core Constrained Concepts",
        },
        headers: {
          ar: ["المفهوم", "المعنى", "علامته"],
          en: ["Concept", "Meaning", "Sign"],
        },
        rows: [
          {
            cellsAr: [
              "منطقة مجدية",
              "كل حلول محققة للقيود",
              "الحل الأمثل داخلها حتمًا",
            ],
            cellsEn: [
              "Feasible region",
              "All constraint-satisfying solutions",
              "Optimum necessarily inside it",
            ],
          },
          {
            cellsAr: ["قيد فعال", "ملزم عند الحل الأمثل", "مضاعف غير صفري"],
            cellsEn: [
              "Active constraint",
              "Binding at the optimum",
              "Nonzero multiplier",
            ],
          },
          {
            cellsAr: [
              "سعر ظلي",
              "تحسن الهدف لكل وحدة تخفيف قيد",
              "قيمة المضاعف λ",
            ],
            cellsEn: [
              "Shadow price",
              "Objective gain per constraint relaxation unit",
              "Multiplier λ value",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حل حر خارج المنطقة ليس حلًا (Free Solution Outside Is No Solution)",
          en: "Free Solution Outside Is No Solution",
        },
        body: {
          ar: "قاع بلا قيود ممنوع عمليًا لا قيمة له قراريًا. احكم دائمًا داخل المنطقة المجدية واذكر قيودك صراحة.",
          en: "An unconstrained valley that is practically forbidden has no decision value. Always judge inside the feasible region, stating constraints explicitly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "جزاء ناعم قد يُنتهك (Soft Penalty Can Be Violated)",
          en: "Soft Penalty Can Be Violated",
        },
        body: {
          ar: "عقوبة في الهدف قد يدفعها النموذج ويتجاوز الحد عند ضغط قوي. أمان وعدالة وقانون تحتاج قيودًا صارمة لا جزاءات قابلة للشراء.",
          en: "An objective penalty may be paid by the model exceeding the limit under strong pressure. Safety, fairness, and law need strict constraints, not purchasable penalties.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "إشارة مضاعف تربك (Multiplier Sign Confuses)",
          en: "Multiplier Sign Confuses",
        },
        body: {
          ar: "اتفاقيات إشارة لاغرانجيان تختلف بين مراجع. وثّق صيغتك وتحقق بتخفيف قيد عدديًا قبل تفسير سعر ظلي لقرار.",
          en: "Lagrangian sign conventions differ across references. Document your form and verify by numerically relaxing a constraint before interpreting shadow price for a decision.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أقرب نقطة على خط آخر (Closest Point on Another Line)",
          en: "Closest Point on Another Line",
        },
        prompt: {
          ar: "صغّر x^2+y^2 بشرط 2x+y=5 بلاغرانج تحليليًا في تعليق، وتحقق بمسح عددي في كود واطبع الحل وقيمته.",
          en: "Minimize x^2+y^2 subject to 2x+y=5 by Lagrange analytically in a comment, verify by numeric scan in code, print solution and value.",
        },
        hint: {
          ar: "ساوِ مشتقتي لاغرانجيان بالصفر مع القيد.",
          en: "Set both Lagrangian derivatives zero with the constraint.",
        },
        solution: {
          language: "python",
          code: '# لاغرانج: 2x+2λ=0 و2y+λ=0 فيكون x=2y، ومع 2x+y=5 نحصل y=1 وx=2\ndef objective(x, y):\n    return x * x + y * y\n\nbest = min(((i / 20, 5 - 2 * i / 20) for i in range(101)),\n           key=lambda point: objective(*point))\nprint(f"scan best: {best} objective={objective(*best):.2f}")\nprint(f"analytic (2, 1) objective={objective(2, 1)}")',
          explanation: {
            ar: "تحليل لاغرانج يعطي x ضعف y فيقع الحل (2,1) بقيمة 5، والمسح العددي على الخط يؤكده نقطة بنقطة.",
            en: "Lagrange analysis gives x twice y, solution (2,1) value 5, confirmed point by point by numeric line scan.",
          },
        },
      },
      {
        title: {
          ar: "قيد فعال أم لا؟ (Active or Not?)",
          en: "Active or Not?",
        },
        prompt: {
          ar: "صغّر (x-1)^2 بشرط x≤3 ثم بشرط x≤0، واطبع الحلين وحدد في كل حالة هل القيد فعال ملزم أم غير فعال.",
          en: "Minimize (x-1)^2 subject to x≤3 then x≤0, print both solutions, stating each case whether constraint is active binding or inactive.",
        },
        hint: {
          ar: "قارن موضع القاع الحر بحد القيد.",
          en: "Compare free valley position against constraint bound.",
        },
        solution: {
          language: "python",
          code: 'def solve(cap):\n    # قاع حر عند x=1؛ إن تجاوز السقف وقفنا عنده\n    return min(1.0, cap)\n\nfor cap in [3.0, 0.0]:\n    x = solve(cap)\n    active = x == cap and cap < 1.0\n    print(f"cap={cap} solution x={x} active={active}")',
          explanation: {
            ar: "سقف 3 لا يلزم لأن القاع الحر 1 داخله فالقيد غير فعال، وسقف صفر يلزم الحل عنده فهو فعال ملزم بسعر ظلي.",
            en: "Cap 3 does not bind since free valley 1 lies inside, inactive; cap zero binds solution there, active with shadow price.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحل المقيد أفضل نقطة داخل منطقة مجدية لا قاع حر ممنوع.",
      "لاغرانجيان يجمع هدفًا وقيدًا بمضاعف، وتدرجه الصفري تماس هندسي.",
      "المضاعف سعر ظلي: قيمة تخفيف القيد وحدة واحدة قراريًا.",
      "قيد فعال ملزم يكلف، وغير فعال لا أثر له عند الحل.",
    ],
    takeawaysEn: [
      "Constrained solution is best point inside feasible region, not a forbidden free valley.",
      "Lagrangian combines objective and constraint with multiplier; zero gradient is geometric tangency.",
      "Multiplier is shadow price: decision value of relaxing constraint one unit.",
      "Active binding constraints cost; inactive ones have no effect at solution.",
    ],
    glossary: [
      {
        term: "Feasible Region",
        termAr: "المنطقة المجدية",
        definition: {
          ar: "كل الحلول المحققة لجميع القيود معًا.",
          en: "All solutions satisfying every constraint together.",
        },
      },
      {
        term: "Lagrange Multiplier",
        termAr: "مضاعف لاغرانج",
        definition: {
          ar: "معامل λ يربط قيدًا بالهدف في لاغرانجيان ويسعّر تخفيفه.",
          en: "Coefficient λ linking constraint to objective in Lagrangian, pricing its relaxation.",
        },
      },
      {
        term: "Lagrangian",
        termAr: "لاغرانجيان",
        definition: {
          ar: "دالة تجمع الهدف ومضاعفات في القيود لتحويل مقيد إلى شروط صفرية.",
          en: "Function combining objective and multiplier-weighted constraints into zero conditions.",
        },
      },
      {
        term: "Shadow Price",
        termAr: "السعر الظلي",
        definition: {
          ar: "تحسن الهدف الأمثل لكل وحدة تخفيف في قيد ملزم.",
          en: "Optimal objective improvement per unit relaxation of a binding constraint.",
        },
      },
      {
        term: "Active Constraint",
        termAr: "القيد الفعال",
        definition: {
          ar: "قيد ملزم عند الحل الأمثل يحدد موضعه ويكلف سعرًا ظليًا.",
          en: "Constraint binding at optimum, determining its position at a shadow-price cost.",
        },
      },
    ],
    code: '# تحسين مقيد مبسطًا: تماس كنتور وقيد\ndef objective(x, y):\n    return x * x + y * y\n\n# قيد x + y = 4 وحل لاغرانج (2, 2)\nfor point in [(0, 4), (1, 3), (2, 2), (3, 1), (4, 0)]:\n    print(point, "objective:", objective(*point))',
    quiz: [
      {
        questionAr: "الحل الأمثل المقيد هو أفضل نقطة:",
        questionEn: "The constrained optimum is the best point:",
        optionsAr: [
          "داخل المنطقة المجدية المحققة للقيود",
          "خارج المنطقة المجدية دائمًا",
          "بلا أي اعتبار للقيود إطلاقًا دون أي استثناء يذكر أبدًا",
          "عند أكبر قيمة هدف ممكنة",
        ],
        optionsEn: [
          "Inside the feasible region satisfying constraints",
          "Always outside the feasible region",
          "With absolutely no regard to constraints without any exception ever",
          "At the largest possible objective value",
        ],
        answer: 0,
        explanationAr:
          "قيود تعرّف المسموح، والأمثل أفضل مسموح لا أفضل ممنوع مغرٍ.",
        explanationEn:
          "Constraints define the allowed; optimum is best allowed, not best tempting forbidden.",
      },
      {
        questionAr: "مضاعف لاغرانج λ يفسر قراريًا بأنه:",
        questionEn: "Lagrange multiplier λ is decision-interpreted as:",
        optionsAr: [
          "عدد خطوات التدريب الكلي",
          "سعر ظلي لتخفيف القيد وحدة واحدة",
          "حجم دفعة التدريب الصغيرة",
          "معدل تعلم الخوارزمية الأساسي مهما كانت طبيعة المسألة المدروسة",
        ],
        optionsEn: [
          "Total training step count",
          "Shadow price of relaxing constraint one unit",
          "Mini-batch training size",
          "Algorithm's base learning rate whatever the studied problem's nature",
        ],
        answer: 1,
        explanationAr:
          "قيمة كل وحدة تخفيف قيد ملزم معلومة تفاوض على موارد وميزانيات.",
        explanationEn:
          "Value per unit relaxation of a binding constraint is resource and budget negotiation information.",
      },
      {
        questionAr: "قيد غير فعال عند الحل يعني:",
        questionEn: "An inactive constraint at the solution means:",
        optionsAr: [
          "الحل يقع على حده ملزمًا به في كل مسألة وكل بيانات متاحة",
          "القيد مستحيل التحقق أصلًا",
          "الحل داخله بلا إلزام ومضاعفه صفر",
          "الهدف صفر عند الحل حتمًا",
        ],
        optionsEn: [
          "Solution lies bound on its boundary in every problem and all available data",
          "Constraint is impossible to satisfy at all",
          "Solution lies inside unbound, multiplier zero",
          "Objective is necessarily zero at solution",
        ],
        answer: 2,
        explanationAr:
          "قاع حر داخل المنطقة لا يحتاج القيد، فلا كلفة له ولا سعر ظلي.",
        explanationEn:
          "A free valley inside the region needs no constraint, so it has no cost or shadow price.",
      },
      {
        questionAr: "هندسيًا عند حل مقيد بمساواة يكون خط كنتور الهدف:",
        questionEn:
          "Geometrically at an equality-constrained solution, objective contour is:",
        optionsAr: [
          "عموديًا على خط القيد دائمًا",
          "دائرة حول أبعد نقطة ممكنة",
          "بعيدًا عن المنطقة المجدية كلها بصورة مطلقة لا تقبل أي تقييد",
          "مماسًا لخط القيد فلا اتجاه مجدٍ يحسّن",
        ],
        optionsEn: [
          "Always perpendicular to constraint line",
          "A circle around the farthest possible point",
          "Far from the whole feasible region in an absolute way allowing no qualification",
          "Tangent to constraint line, no feasible improving direction",
        ],
        answer: 3,
        explanationAr:
          "توازي تدرجي الهدف والقيد يعني تماسًا وانعدام اتجاه مجدٍ محسّن.",
        explanationEn:
          "Parallel objective and constraint gradients mean tangency and no feasible improving direction.",
      },
    ],
  },
  {
    slug: "kkt-conditions-optimality",
    titleAr: "شروط KKT (KKT Conditions): شهادة الأمثلية الكاملة",
    titleEn: "KKT Conditions: The Complete Optimality Certificate",
    summaryAr:
      "شروط كاروش كون تاكر (Karush-Kuhn-Tucker) واختصارها KKT هي شهادة أمثلية مسائل مقيدة بعدم مساواة: جدوى ومضاعفات غير سالبة وتكاملية وتوازن تدرج. تفهم كل شرط حدسيًا، وتتحقق منها عدديًا على مسألة صغيرة، وتربطها بتنظيم L1 وآلات متجهات داعمة.",
    summaryEn:
      "Karush-Kuhn-Tucker conditions, KKT, certify optimality for inequality-constrained problems: feasibility, nonnegative multipliers, complementary slackness, and gradient balance. You understand each condition intuitively, verify them numerically on a small problem, and connect them to L1 regularization and support vector machines.",
    duration: "80 دقيقة",
    source: "https://web.stanford.edu/~boyd/cvxbook/",
    prerequisitesAr: [
      "التحسين المقيد ومضاعفات لاغرانج والتحدب من الدروس السابقة.",
    ],
    prerequisitesEn: [
      "Constrained optimization, Lagrange multipliers, and convexity from previous lessons.",
    ],
    objectivesAr: [
      "سرد شروط KKT الأربعة وشرح معنى كل شرط حدسيًا.",
      "شرح التكاملية (Complementary Slackness): قيد رخو مضاعفه صفر.",
      "التحقق عدديًا من KKT على مسألة صغيرة وحلها.",
      "ربط KKT بتنظيم L1 وندرة معاملات وآلات متجهات داعمة.",
      "استخدام KKT شهادة تحقق من حل مقترح دون إعادة حل المسألة.",
    ],
    objectivesEn: [
      "List the four KKT conditions and explain each intuitively.",
      "Explain complementary slackness: a slack constraint has zero multiplier.",
      "Verify KKT numerically on a small problem and its solution.",
      "Connect KKT to L1 regularization, parameter sparsity, and support vector machines.",
      "Use KKT as a certificate checking a proposed solution without re-solving.",
    ],
    explanationAr: [
      "كيف تتأكد أن حلًا مقيدًا مقترحًا هو الأمثل فعلًا دون تجربة كل المنطقة المجدية؟ شروط كاروش كون تاكر (Karush-Kuhn-Tucker) واختصارها KKT تجيب بشهادة من أربعة شروط: جدوى أولية (Primal Feasibility) الحل يحقق كل القيود، وجدوى ثنائية (Dual Feasibility) مضاعفات قيود عدم المساواة غير سالبة باتفاقية صياغة قياسية، وتكاملية (Complementary Slackness) كل قيد إما ملزم عند حده أو مضاعفه صفر، وتوازن (Stationarity) تدرج لاغرانجيان صفر. في مسائل محدبة هذه الشروط كافية وضرورية معًا: تحققها يبرهن الأمثلية العالمية، وانكسار أي منها ينفيها.",
      "التكاملية أجمل الشروط حدسًا: قيد رخو لا يلمس الحل لا يكلف شيئًا فمضاعفه صفر، وقيد يكلف سعرًا ظليًا موجبًا يجب أن يكون ملزمًا عند حده تمامًا. لا قيد نصف ملزم بنصف سعر في عالم KKT النظيف. هذه الثنائية تفسر ندرة تنظيم L1: معاملات كثيرة تنضغط إلى صفر تمامًا عند حدود قيود ضمنية، وتفسر آلات المتجهات الداعمة (Support Vector Machines) حيث نقاط قليلة فقط على حد الهامش تحمل مضاعفات موجبة وهي المتجهات الداعمة، وباقي البيانات مضاعفاتها صفر لا تؤثر في الحل.",
      "عمليًا KKT أداة تحقق وتشخيص: حلّال يعيد حلًا ومضاعفات، فتفحص الشروط الأربعة عدديًا بسماحيات صغيرة قبل الوثوق. وانكسار شرط يخبرك أين الخلل: جدوى منكسرة حل ممنوع، وتكاملية منكسرة قيد مسعّر بلا إلزام، وتوازن منكسر اتجاه محسّن ما زال موجودًا. وفي تعلم آلة حديث تظهر KKT ضمنيًا في كل مسألة مقيدة محدبة وطبقات إسقاط وقيود عدالة، وفهمها يمنحك لغة شهادات أمثلية لا مجرد أرقام حلّال صامتة.",
    ],
    explanationEn: [
      "How do you confirm a proposed constrained solution is truly optimal without trying the whole feasible region? Karush-Kuhn-Tucker conditions, KKT, answer with a four-condition certificate: primal feasibility, solution satisfies all constraints; dual feasibility, inequality multipliers nonnegative under standard form; complementary slackness, each constraint either binding at its bound or its multiplier zero; stationarity, Lagrangian gradient zero. In convex problems these are sufficient and necessary together: satisfying them proves global optimality, breaking any refutes it.",
      "Complementary slackness is the most intuitive condition: a slack constraint not touching the solution costs nothing, multiplier zero; a constraint costing positive shadow price must be exactly binding at its bound. No half-binding constraint at half price in clean KKT world. This duality explains L1 regularization sparsity: many parameters compress to exactly zero at implicit constraint bounds, and support vector machines where only few points on the margin boundary carry positive multipliers, the support vectors, while remaining data has zero multipliers not affecting solution.",
      "Practically KKT is a verification and diagnosis tool: a solver returns solution and multipliers, you check four conditions numerically with small tolerances before trusting. A broken condition tells where the flaw is: broken feasibility is a forbidden solution, broken slackness a priced constraint without binding, broken stationarity an improving direction still existing. In modern machine learning KKT appears implicitly in every convex constrained problem, projection layers, and fairness constraints; understanding it gives optimality-certificate language, not just silent solver numbers.",
    ],
    sections: [
      {
        title: {
          ar: "شهادة KKT على مسألة صغيرة (KKT Certificate on a Small Problem)",
          en: "KKT Certificate on a Small Problem",
        },
        paragraphs: {
          ar: [
            "صغّر (x-2)^2 بشرط x≤1: قاع حر عند 2 ممنوع، فالحل المقيد عند حد القيد x=1. صياغة قياسية قيد g(x)=x-1≤0، ولاغرانجيان (x-2)^2+λ(x-1). التوازن 2(x-2)+λ=0 عند x=1 يعطي λ=2 موجبًا، والتكاملية λ(x-1)=0 محققة لأن القيد ملزم، والجدويتان محققتان. شهادة كاملة بأربعة شروط تبرهن أن x=1 أمثل عالميًا في هذه المحدبة دون مسح أي نقاط أخرى.",
            "غيّر القيد إلى x≤3 فيصبح الحل الحر x=2 داخلًا والقيد رخوًا ومضاعفه صفرًا بالتكاملية، والتوازن 2(2-2)+0=0. الحالتان معًا تعلمان التكاملية عمليًا: إما قيد ملزم بسعر أو رخو بلا سعر. في الكود دالة فحص KKT عامة لهذه المسألة تتحقق من الشروط الأربعة بسماحية عددية وتطبع حكم كل شرط، قالب فحص تعيد استخدامه مع أي حلّال مقيد لاحقًا.",
          ],
          en: [
            "Minimize (x-2)^2 subject to x≤1: free valley at 2 forbidden, constrained solution at constraint bound x=1. Standard form g(x)=x-1≤0, Lagrangian (x-2)^2+λ(x-1). Stationarity 2(x-2)+λ=0 at x=1 gives λ=2 positive, complementary slackness λ(x-1)=0 holds since constraint binds, both feasibilities hold. A complete four-condition certificate proving x=1 globally optimal in this convex problem without scanning other points.",
            "Change constraint to x≤3 and free solution x=2 lies inside, constraint slack, multiplier zero by slackness, stationarity 2(2-2)+0=0. Both cases together teach slackness practically: either binding constraint with price or slack without. Code has a general KKT checker for this problem verifying four conditions with numeric tolerance printing each verdict, a checking template reusable with any later constrained solver.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحص شروط KKT لمسألة تصغير (x-2)^2 بشرط x<=cap\ndef check_kkt(x, lam, cap):\n    primal = x <= cap + 1e-9                    # جدوى أولية\n    dual = lam >= -1e-9                         # جدوى ثنائية\n    slackness = abs(lam * (x - cap)) < 1e-9     # تكاملية\n    stationarity = abs(2 * (x - 2) + lam) < 1e-9  # توازن تدرج\n    return primal, dual, slackness, stationarity\n\ncases = [\n    ("binding cap=1", 1.0, 2.0, 1.0),\n    ("slack cap=3", 2.0, 0.0, 3.0),\n    ("wrong claim cap=1", 0.5, 0.0, 1.0),\n]\nfor name, x, lam, cap in cases:\n    print(name, "primal/dual/slack/stationary:", check_kkt(x, lam, cap))',
          explanation: {
            ar: "دالة تفحص الشروط الأربعة بسماحية عددية: جدوى ومضاعف غير سالب وتكاملية وتوازن. حالتا قيد ملزم ورخو تنجحان كاملًا، وادعاء خاطئ عند x=0.5 ينكسر توازنه فينكشف غير أمثل دون أي مسح.",
            en: "A function checks four conditions with numeric tolerance: feasibility, nonnegative multiplier, slackness, stationarity. Binding and slack cases pass fully; a wrong claim at x=0.5 breaks stationarity, exposed non-optimal without any scan.",
          },
          expectedOutput:
            "binding cap=1 primal/dual/slack/stationary: (True, True, True, True)\nslack cap=3 primal/dual/slack/stationary: (True, True, True, True)\nwrong claim cap=1 primal/dual/slack/stationary: (True, True, True, False)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "شهادة لا انطباع (Certificate, Not Impression)",
            en: "Certificate, Not Impression",
          },
          body: {
            ar: "حل مقيد بلا فحص KKT ادعاء، وبفحصها شهادة أمثلية في المحدبة. اطلب المضاعفات من حلّالك وافحص الشروط الأربعة قبل اعتماد أي حل قراري.",
            en: "A constrained solution without KKT checking is a claim; with it, an optimality certificate in convex problems. Request multipliers from your solver and check four conditions before adopting any decision solution.",
          },
        },
      },
      {
        title: {
          ar: "KKT في تنظيم ومتجهات داعمة (KKT in Regularization and Support Vectors)",
          en: "KKT in Regularization and Support Vectors",
        },
        paragraphs: {
          ar: [
            "تنظيم L1 يضيف عقوبة مجموع قيم مطلقة فيضغط معاملات كثيرة إلى صفر تمامًا: تفسير KKT أن كل معامل صفري عند حد قيد ضمني مضاعفه يوازن تدرج الخسارة فلا يتحرك. الندرة إذن ليست صدفة عددية بل بنية تكاملية: معاملات إما حية بسعر أو صفرية عند حد. فهم هذا يفسر لماذا L1 يختار سمات وL2 يصغّرها فقط دون تصفير غالبًا، قرار نمذجة جوهري في بيانات عالية الأبعاد.",
            "آلة متجهات داعمة تصنف بهامش أقصى مقيدًا بأن كل نقطة تدريب خارج الهامش أو عليه: تكاملية KKT تجعل مضاعفات النقاط البعيدة صفرًا، ولا يحمل الحل إلا نقاط الحد القليلة، المتجهات الداعمة. حذف باقي البيانات لا يغير الحل، خاصية مذهلة تفسرها التكاملية وحدها. كلما رأيت حلًا مقيدًا تحمله عناصر قليلة فعالة، ابحث عن بنية KKT خلفه.",
          ],
          en: [
            "L1 regularization adds absolute-value sum penalty compressing many parameters to exactly zero: KKT interpretation is each zero parameter sits at an implicit constraint bound whose multiplier balances loss gradient so it does not move. Sparsity is thus not numeric coincidence but slackness structure: parameters either alive with price or zero at a bound. Understanding this explains why L1 selects features while L2 mostly shrinks without zeroing, a core modeling decision in high-dimensional data.",
            "A support vector machine classifies with maximum margin constrained so every training point lies outside or on the margin: KKT slackness zeroes far points' multipliers, only few boundary points carrying the solution, the support vectors. Deleting remaining data does not change solution, an astonishing property slackness alone explains. Whenever a constrained solution is carried by few active elements, hunt KKT structure behind it.",
          ],
        },
        table: {
          title: {
            ar: "شروط KKT الأربعة (The Four KKT Conditions)",
            en: "The Four KKT Conditions",
          },
          headers: {
            ar: ["الشرط", "الصيغة", "المعنى"],
            en: ["Condition", "Form", "Meaning"],
          },
          rows: [
            {
              cellsAr: ["جدوى أولية", "كل القيود محققة", "حل مسموح غير ممنوع"],
              cellsEn: [
                "Primal feasibility",
                "All constraints satisfied",
                "Allowed, not forbidden, solution",
              ],
            },
            {
              cellsAr: [
                "جدوى ثنائية",
                "λ ≥ 0 لعدم مساواة",
                "أسعار ظلية غير سالبة",
              ],
              cellsEn: [
                "Dual feasibility",
                "λ ≥ 0 for inequalities",
                "Nonnegative shadow prices",
              ],
            },
            {
              cellsAr: [
                "تكاملية",
                "λ × رخو القيد = 0",
                "ملزم بسعر أو رخو بلا سعر",
              ],
              cellsEn: [
                "Complementary slackness",
                "λ × constraint slack = 0",
                "Binding with price or slack without",
              ],
            },
            {
              cellsAr: [
                "توازن",
                "تدرج لاغرانجيان = 0",
                "لا اتجاه مجدٍ محسّن باقٍ",
              ],
              cellsEn: [
                "Stationarity",
                "Lagrangian gradient = 0",
                "No feasible improving direction remains",
              ],
            },
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "KKT في تطبيقات (KKT in Applications)",
          en: "KKT in Applications",
        },
        headers: {
          ar: ["التطبيق", "بنية تكاملية", "الأثر"],
          en: ["Application", "Slackness structure", "Effect"],
        },
        rows: [
          {
            cellsAr: [
              "تنظيم L1",
              "معاملات صفرية عند حدود ضمنية",
              "ندرة واختيار سمات",
            ],
            cellsEn: [
              "L1 regularization",
              "Zero parameters at implicit bounds",
              "Sparsity and feature selection",
            ],
          },
          {
            cellsAr: [
              "متجهات داعمة",
              "نقاط حد فقط مضاعفاتها موجبة",
              "حل تحمله نقاط قليلة",
            ],
            cellsEn: [
              "Support vectors",
              "Only boundary points positive multipliers",
              "Solution carried by few points",
            ],
          },
          {
            cellsAr: [
              "قيود عدالة",
              "مجموعات ملزمة فقط مسعرة",
              "معرفة أي قيد عدالة يكلف فعلًا",
            ],
            cellsEn: [
              "Fairness constraints",
              "Only binding groups priced",
              "Knowing which fairness constraint truly costs",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "KKT كافية في محدبة فقط بضمان كامل (KKT Sufficiency Needs Convexity)",
          en: "KKT Sufficiency Needs Convexity",
        },
        body: {
          ar: "في غير محدبة شروط KKT ضرورية غالبًا لا كافية لعالمية، فقد تتحقق عند سرج أو قاع محلي. لا تعلن عالمية خارج محدبة بشهادة KKT وحدها.",
          en: "In non-convex problems KKT is usually necessary not sufficient for globality, possibly holding at saddles or local valleys. Never declare globality outside convexity by KKT alone.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اتفاقية إشارة تقلب جدوى ثنائية (Sign Convention Flips Dual Feasibility)",
          en: "Sign Convention Flips Dual Feasibility",
        },
        body: {
          ar: "صياغة قيد بعلامة معاكسة تقلب إشارة مضاعفه المطلوبة. وثّق صياغتك القياسية قبل فحص λ≥0 أو تفسير أي سعر.",
          en: "Constraint written with opposite sign flips required multiplier sign. Document your standard form before checking λ≥0 or interpreting any price.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "سماحية عددية واقعية (Realistic Numeric Tolerance)",
          en: "Realistic Numeric Tolerance",
        },
        body: {
          ar: "حلّالات عددية تحقق KKT تقريبًا لا تمامًا. افحص بسماحيات متناسبة مع مقياس مسألتك لا بصفر مطلق يرفض كل حل عملي.",
          en: "Numeric solvers satisfy KKT approximately, not exactly. Check with tolerances proportional to problem scale, not absolute zero rejecting every practical solution.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "افحص ادعاء أمثلية (Check an Optimality Claim)",
          en: "Check an Optimality Claim",
        },
        prompt: {
          ar: "لمسألة تصغير (x+1)^2 بشرط x≥0 ادّعى أحدهم الحل x=0 بمضاعف مناسب. اشتق المضاعف من التوازن وافحص KKT كاملة في كود.",
          en: "For minimizing (x+1)^2 subject to x≥0 someone claims solution x=0 with suitable multiplier. Derive multiplier from stationarity and check full KKT in code.",
        },
        hint: {
          ar: "حوّل القيد لصيغة قياسية واشتق المضاعف من التوازن.",
          en: "Convert constraint to standard form, derive multiplier from stationarity.",
        },
        solution: {
          language: "python",
          code: '# صياغة قياسية: قيد -x<=0 ولاغرانجيان (x+1)^2 - lam*x\n# توازن: 2(x+1)-lam=0 عند x=0 يعطي lam=2\nx, lam = 0.0, 2.0\nprimal = x >= 0\ndual = lam >= 0\nslackness = abs(lam * x) < 1e-9\nstationarity = abs(2 * (x + 1) - lam) < 1e-9\nprint("primal:", primal, "dual:", dual)\nprint("slackness:", slackness, "stationarity:", stationarity)',
          explanation: {
            ar: "قاع حر عند سالب واحد ممنوع، فالحل عند حد صفر ملزم بمضاعف موجب اثنين وتتحقق الشروط الأربعة شهادة أمثلية محدبة.",
            en: "Free valley at minus one is forbidden, solution at bound zero binding with positive multiplier two, four conditions holding as convex optimality certificate.",
          },
        },
      },
      {
        title: {
          ar: "تكاملية تكشف خطأ (Slackness Exposes Error)",
          en: "Slackness Exposes Error",
        },
        prompt: {
          ar: "حل مقترح x=1 لقيد x≤3 بمضاعف λ=2: افحص التكاملية والتوازن لمسألة تصغير (x-2)^2 وبيّن لماذا الادعاء باطل.",
          en: "Proposed solution x=1 for constraint x≤3 with multiplier λ=2: check slackness and stationarity for minimizing (x-2)^2 and show why the claim is false.",
        },
        hint: {
          ar: "اضرب المضاعف في رخو القيد وقارن بالصفر.",
          en: "Multiply multiplier by constraint slack, compare with zero.",
        },
        solution: {
          language: "python",
          code: 'x, lam, cap = 1.0, 2.0, 3.0\nslackness = abs(lam * (x - cap))\nstationarity = abs(2 * (x - 2) + lam)\nprint("slackness value:", slackness, "must be 0")\nprint("stationarity value:", stationarity, "must be 0")\nprint("claim invalid: priced constraint is not binding")',
          explanation: {
            ar: "قيد رخو عند x=1 وسقف 3 لا يجوز أن يحمل مضاعفًا موجبًا بالتكاملية، فالادعاء باطل رغم تحقق التوازن وحده.",
            en: "A slack constraint at x=1 with cap 3 cannot carry positive multiplier by slackness, so claim is false despite stationarity alone holding.",
          },
        },
      },
    ],
    takeawaysAr: [
      "KKT أربعة شروط: جدويتان وتكاملية وتوازن تدرج لاغرانجيان.",
      "في محدبة تحقق KKT شهادة أمثلية عالمية كاملة.",
      "تكاملية: قيد ملزم بسعر أو رخو بمضاعف صفر، لا بين بين.",
      "ندرة L1 ومتجهات داعمة بنيتا تكاملية KKT في تطبيقات شهيرة.",
    ],
    takeawaysEn: [
      "KKT is four conditions: two feasibilities, slackness, Lagrangian stationarity.",
      "In convex problems satisfying KKT certifies global optimality completely.",
      "Slackness: binding constraint with price or slack with zero multiplier, no in-between.",
      "L1 sparsity and support vectors are KKT slackness structures in famous applications.",
    ],
    glossary: [
      {
        term: "KKT Conditions",
        termAr: "شروط KKT",
        definition: {
          ar: "أربعة شروط شهادة أمثلية مسائل مقيدة: جدويتان وتكاملية وتوازن.",
          en: "Four optimality-certificate conditions for constrained problems: two feasibilities, slackness, stationarity.",
        },
      },
      {
        term: "Complementary Slackness",
        termAr: "التكاملية",
        definition: {
          ar: "حاصل مضاعف قيد في رخوته صفر: ملزم بسعر أو رخو بلا سعر.",
          en: "Multiplier times constraint slack is zero: binding with price or slack without.",
        },
      },
      {
        term: "Stationarity",
        termAr: "التوازن",
        definition: {
          ar: "تدرج لاغرانجيان صفر فلا اتجاه مجدٍ محسّن باقٍ عند الحل.",
          en: "Lagrangian gradient zero, no feasible improving direction remaining at solution.",
        },
      },
      {
        term: "Dual Feasibility",
        termAr: "الجدوى الثنائية",
        definition: {
          ar: "مضاعفات قيود عدم المساواة غير سالبة بصياغة قياسية.",
          en: "Inequality constraint multipliers nonnegative in standard form.",
        },
      },
      {
        term: "Support Vector",
        termAr: "المتجه الداعم",
        definition: {
          ar: "نقطة تدريب على حد هامش مضاعفها موجب تحمل حل التصنيف.",
          en: "Training point on margin boundary with positive multiplier carrying classification solution.",
        },
      },
    ],
    code: '# شهادة KKT مبسطة: قيد ملزم بسعر\nx, lam, cap = 1.0, 2.0, 1.0  # تصغير (x-2)^2 بشرط x<=1\nprint("primal feasible:", x <= cap)\nprint("dual feasible:", lam >= 0)\nprint("slackness:", lam * (x - cap))\nprint("stationarity:", 2 * (x - 2) + lam)',
    quiz: [
      {
        questionAr: "التكاملية في KKT تعني أن كل قيد:",
        questionEn: "Complementary slackness in KKT means each constraint is:",
        optionsAr: [
          "ملزم بسعر أو رخو بمضاعف صفر",
          "ملزم دائمًا مهما كان الحل في جميع الحالات الممكنة دائمًا",
          "ممنوع التحقق عند الحل الأمثل",
          "بلا مضاعف في أي حالة",
        ],
        optionsEn: [
          "Binding with price or slack with zero multiplier",
          "Always binding whatever the solution in all possible cases always",
          "Forbidden to satisfy at the optimum",
          "Without multiplier in every case",
        ],
        answer: 0,
        explanationAr:
          "حاصل المضاعف في الرخو صفر يفرض ثنائية صارمة بين إلزام وسعر.",
        explanationEn:
          "Multiplier times slack zero forces strict duality between binding and price.",
      },
      {
        questionAr: "في مسألة محدبة، تحقق KKT كاملة يعني:",
        questionEn: "In a convex problem, full KKT satisfaction means:",
        optionsAr: [
          "حلًا محليًا فقط بلا ضمان دون أي استثناء يذكر أبدًا",
          "شهادة أمثلية عالمية للحل",
          "انفجارًا وشيكًا في التدريب",
          "غياب أي قيد فعال حتمًا",
        ],
        optionsEn: [
          "Only a local solution, no guarantee without any exception ever",
          "Global optimality certificate for the solution",
          "Imminent training explosion",
          "Necessarily no active constraint",
        ],
        answer: 1,
        explanationAr:
          "كفاية وضرورة معًا في محدبة تجعلان الشروط الأربعة برهان عالمية كاملًا.",
        explanationEn:
          "Sufficiency and necessity together in convex problems make four conditions a complete globality proof.",
      },
      {
        questionAr: "ندرة معاملات تنظيم L1 تفسيرها KKT أنها:",
        questionEn: "L1 parameter sparsity's KKT explanation is parameters:",
        optionsAr: [
          "عشوائية بلا بنية رياضية",
          "محذوفة من البيانات قبل التدريب مهما كانت طبيعة المسألة المدروسة",
          "صفرية عند حدود ضمنية توازنها مضاعفات",
          "مضاعفة القيمة كل خطوة تدريب",
        ],
        optionsEn: [
          "Random without mathematical structure",
          "Deleted from data before training whatever the studied problem's nature",
          "Zero at implicit bounds balanced by multipliers",
          "Doubling in value every training step",
        ],
        answer: 2,
        explanationAr:
          "معامل عند حد صفري ملزم بمضاعف يوازن تدرج الخسارة فلا يتحرك.",
        explanationEn:
          "A parameter at zero bound binds with multiplier balancing loss gradient, so it does not move.",
      },
      {
        questionAr: "انكسار توازن KKT عند حل مقترح يعني:",
        questionEn: "Broken KKT stationarity at a proposed solution means:",
        optionsAr: [
          "المضاعفات كلها صفر يقينًا",
          "الحل عالمي مضمون رغم الانكسار في كل مسألة وكل بيانات متاحة",
          "القيود كلها رخوة حتمًا",
          "اتجاهًا مجديًا محسّنًا ما زال موجودًا",
        ],
        optionsEn: [
          "All multipliers are certainly zero",
          "Solution is guaranteed global despite break in every problem and all available data",
          "All constraints are necessarily slack",
          "A feasible improving direction still exists",
        ],
        answer: 3,
        explanationAr:
          "تدرج لاغرانجيان غير صفري يكشف حركة مجدية تخفض الهدف فالحل غير أمثل.",
        explanationEn:
          "Nonzero Lagrangian gradient reveals a feasible move lowering objective, so solution is not optimal.",
      },
    ],
  },
];
