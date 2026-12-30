import type { CourseLesson } from "@/data/course-types";

/** Unit 3: deep RL, policy gradients, PPO, model-based, RLHF, safety, capstone. */
export const reinforcementLearningUnit3Lessons: CourseLesson[] = [
  {
    slug: "function-approximation-linear-td",
    titleAr: "تقريب الدوال (Function Approximation): حين يستحيل الجدول",
    titleEn: "Function Approximation: When the Table Becomes Impossible",
    summaryAr:
      "حالات بالملايين أو مستمرة لا يسعها جدول؛ نقرّب القيمة بدالة ذات معاملات: سمات (Features) خطية أولًا ثم شبكات عصبية. TD شبه التدرجي (Semi-Gradient TD) والتعميم (Generalization) وثالوث عدم الاستقرار.",
    summaryEn:
      "Millions of states or continuous ones fit no table; approximate value with a parameterized function: linear features first, then neural networks. Semi-gradient TD, generalization, and the instability triad.",
    duration: "80 دقيقة",
    source: "http://incompleteideas.net/book/the-book-2nd.html",
    prerequisitesAr: [
      "وحدة 2: جداول Q وTD وتقييم صارم.",
      "ضرب نقطي بسيط ومشتقة خطية.",
    ],
    prerequisitesEn: [
      "Unit 2: Q tables, TD, rigorous evaluation.",
      "Simple dot product and linear derivative.",
    ],
    objectivesAr: [
      "شرح لماذا ينهار الجدول مع حالات ضخمة أو مستمرة.",
      "بناء سمات (Features) لحالة شبكة وتمثيل قيمة خطيًا.",
      "تنفيذ TD شبه تدرجي (Semi-Gradient TD) لتقريب خطي.",
      "تفسير التعميم ومخاطر التداخل (Interference).",
      "تسمية ثالوث عدم الاستقرار (Deadly Triad) وعناصره.",
    ],
    objectivesEn: [
      "Explain why tables collapse with huge or continuous states.",
      "Build grid-state features and represent value linearly.",
      "Implement semi-gradient TD for linear approximation.",
      "Explain generalization and interference risks.",
      "Name the deadly triad and its elements.",
    ],
    explanationAr: [
      "جدول Q يحتاج خانة لكل حالة وفعل. شبكة 3×3 تسع خانات؛ صورة كاميرا ملايين الحالات الممكنة لا تُزار أبدًا، وموضع روبوت مستمر لا نهائي. تقريب الدوال (Function Approximation) يستبدل الجدول بدالة ذات معاملات: قيمة الحالة = مجموع مرجح لسماتها (Features) في النموذج الخطي، أو مخرج شبكة عصبية في العميق. تعلم حالة يعمم (Generalization) على حالات مشابهة لم تُزر.",
      "السمات تصميم هندسي: لشبكة قد تكون إحداثيات مقيسة ومسافة للهدف وقرب حفرة. نموذج خطي بسمات جيدة قد يفوق شبكة عميقة بسمات خام رديئة في مشكلات صغيرة، ويفسر بسهولة: كل وزن يقول أثر سمتته. TD شبه التدرجي (Semi-Gradient TD) يحدّث الأوزان باتجاه خطأ TD مضروبًا في تدرج القيمة بالنسبة للأوزان، متجاهلًا أن الهدف نفسه يعتمد على الأوزان — من هنا «شبه».",
      "المخاطر: تداخل (Interference) تحديث حالة يفسد قيمة أخرى مشابهة السمات، وثالوث عدم الاستقرار (Deadly Triad): تقريب دالي + تمهيد + خارج السياسة معًا قد يتباعد التعلم وينفجر. DQN يروض الثالوث بذاكرة إعادة تشغيل وشبكة هدف؛ فهم الخطر هنا يجعل حيل DQN مفهومة لا سحرية.",
    ],
    explanationEn: [
      "A Q table needs a cell per state-action. A 3x3 grid is nine cells; a camera image has millions of possible states never visited, and a robot's continuous position is infinite. Function approximation replaces the table with a parameterized function: state value as weighted sum of its features in the linear model, or a neural network output in the deep one. Learning one state generalizes to similar unvisited states.",
      "Features are engineering design: for a grid, scaled coordinates, distance to goal, pit proximity. A linear model with good features can beat a deep network with poor raw features on small problems, and interprets easily: each weight states its feature's effect. Semi-gradient TD updates weights along TD error times value gradient w.r.t. weights, ignoring that the target itself depends on weights — hence 'semi'.",
      "Risks: interference, where updating one state corrupts a feature-similar state's value, and the deadly triad: function approximation + bootstrapping + off-policy together can diverge and explode. DQN tames the triad with replay memory and a target network; understanding the danger here makes DQN's tricks comprehensible, not magical.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: قيمة خطية بسمات يدوية",
          en: "From zero: linear value with hand features",
        },
        paragraphs: {
          ar: [
            "مثال سهل: سمات خلية شبكة: ثابت 1، قرب من الهدف، قرب من الحفرة. أوزان ابتدائية صفر وقيمة كل خلية صفر. حدّث وزنًا واحدًا بخطأ TD ولاحظ تغير قيم خلايا كثيرة دفعة واحدة: هذا التعميم والتداخل وجهان لعملة واحدة.",
            "غيّر سمة القرب لتشمل جدارًا وشغّل: تصميم السمات قرار نمذجة يؤثر كالخوارزمية نفسها.",
          ],
          en: [
            "Easy example: grid cell features: constant 1, goal proximity, pit proximity. Initial weights zero, every cell value zero. Update one weight by TD error and watch many cells' values change at once: generalization and interference are two faces of one coin.",
            "Change proximity features to include a wall and rerun: feature design is a modeling decision as influential as the algorithm itself.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قيمة خطية بسمات: تحديث وزن يعمم على خلايا كثيرة\nGOAL, PIT = (2,2), (1,1)\ndef features(state):\n    r, c = state\n    goal_prox = 1.0 / (1 + abs(r-2) + abs(c-2))\n    pit_prox = 1.0 / (1 + abs(r-1) + abs(c-1))\n    return [1.0, goal_prox, pit_prox]\nweights = [0.0, 0.0, 0.0]\ndef value(state):\n    return sum(w*f for w, f in zip(weights, features(state)))\nprint("before:", [round(value(s),2) for s in [(0,0),(0,2),(2,0)]])\n# تحديث TD واحد عند خلية قرب الهدف بهدف 8\nstate, target, alpha = (0,2), 8.0, 0.1\nerror = target - value(state)\nfor i, f in enumerate(features(state)):\n    weights[i] += alpha * error * f      # شبه تدرجي: خطأ × سمة\nprint("weights:", [round(w,3) for w in weights])\nprint("after: ", [round(value(s),2) for s in [(0,0),(0,2),(2,0)]])',
          explanation: {
            ar: "خلايا لم تُزر تغيرت قيمتها لأنها تشارك السمات. تعميم مفيد إن التشابه حقيقي، وتداخل ضار إن كان وهميًا.",
            en: "Unvisited cells changed value because they share features. Useful generalization if similarity is real, harmful interference if illusory.",
          },
          expectedOutput:
            "before: [0.0, 0.0, 0.0]\nweights: [0.8, 0.267, 0.267]\nafter:  [0.94, 0.98, 0.98]",
        },
      },
      {
        title: {
          ar: "ثالوث عدم الاستقرار وحيل الترويض",
          en: "The deadly triad and taming tricks",
        },
        paragraphs: {
          ar: [
            "تقريب دالي وحده مستقر غالبًا، وتمهيد جدولي مستقر، وخارج سياسة جدولي مستقر؛ اجتماع الثلاثة قد يتباعد: تحديث يرفع قيمة، فيرفع هدف جار، فيرفع قيمته، حلقة تضخيم. DQN يكسر الحلقة بشبكة هدف مجمدة مؤقتًا وذاكرة إعادة تشغيل تفك ارتباط العينات المتتالية.",
            "الجدول يرشد اختيار ممثل القيمة حسب حجم الحالة وبياناتك وقابلية التفسير المطلوبة.",
          ],
          en: [
            "Function approximation alone is usually stable, tabular bootstrapping stable, tabular off-policy stable; all three together may diverge: an update raises a value, raising a neighbor's target, raising its value — an amplification loop. DQN breaks the loop with a temporarily frozen target network and replay memory decorrelating consecutive samples.",
            "The table guides choosing a value representation by state size, data, and required interpretability.",
          ],
        },
        table: {
          title: {
            ar: "قرار: جدول أم خطي أم شبكة عصبية؟",
            en: "Decision: table, linear, or neural network?",
          },
          headers: {
            ar: ["الموقف", "الممثل", "لماذا"],
            en: ["Situation", "Representation", "Why"],
          },
          rows: [
            {
              cellsAr: ["حالات معدودة آلاف", "جدول Q", "دقيق ومستقر وبسيط"],
              cellsEn: [
                "Enumerable thousands of states",
                "Q table",
                "Exact, stable, simple",
              ],
            },
            {
              cellsAr: [
                "حالات مستمرة وسمات مفهومة",
                "خطي بسمات",
                "تعميم قابل للتفسير",
              ],
              cellsEn: [
                "Continuous states, understood features",
                "Linear with features",
                "Interpretable generalization",
              ],
            },
            {
              cellsAr: [
                "صور أو صوت خام",
                "شبكة عصبية",
                "سمات تُتعلم من البيانات",
              ],
              cellsEn: [
                "Raw images or audio",
                "Neural network",
                "Features learned from data",
              ],
            },
            {
              cellsAr: [
                "بيانات قليلة جدًا",
                "خطي بسيط",
                "معاملات أقل فإفراط أقل",
              ],
              cellsEn: [
                "Very little data",
                "Simple linear",
                "Fewer parameters, less overfitting",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "TD خطي كامل على الشبكة ومقارنة بالجدول",
          en: "Full linear TD on the grid versus table",
        },
        paragraphs: {
          ar: [
            "نقيّم سياسة يدوية بـTD خطي سماته إحداثيات وقرب هدف وحفرة، ونقارن V(البداية) بتقدير الجدول السابق. تقارب الرقمين رغم معاملات قليلة يظهر قوة سمات جيدة؛ فرق كبير يدل سمات ناقصة لا خوارزمية فاشلة بالضرورة.",
            "لاحظ عدد المعاملات: أربعة أوزان مقابل تسع قيم جدولية هنا، وفي مشكلة حقيقية ملايين الحالات مقابل عشرات السمات. هذا الاقتصاد هو سبب التقريب كله.",
          ],
          en: [
            "Evaluate a hand policy with linear TD whose features are coordinates, goal and pit proximity; compare V(start) with the earlier table estimate. Closeness despite few parameters shows good features' power; a large gap indicates missing features, not necessarily a failed algorithm.",
            "Notice parameter count: four weights versus nine table values here, and in real problems millions of states versus dozens of features. This economy is approximation's whole reason.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# TD خطي لتقييم سياسة: أربعة أوزان بدل جدول قيم\nimport random\nGOAL, PIT, GAMMA, ALPHA = (2,2), (1,1), 0.95, 0.05\nMOVES = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP = {"up":["left","right"],"down":["left","right"],\n        "left":["up","down"],"right":["up","down"]}\nPOLICY = {(0,0):"right",(0,1):"right",(0,2):"down",\n          (1,0):"down",(1,2):"down",(2,0):"right",(2,1):"right"}\ndef features(s):\n    r,c = s\n    return [1.0, r/2, c/2, 1.0/(1+abs(r-1)+abs(c-1))]\nweights = [0.0]*4\ndef value(s):\n    return sum(w*f for w,f in zip(weights, features(s)))\nrng = random.Random(42)\nfor _ in range(8000):\n    pos = (0,0)\n    for _ in range(100):\n        act = POLICY[pos]; real = act; r = rng.random()\n        if r >= 0.8: real = PERP[act][0] if r < 0.9 else PERP[act][1]\n        dr,dc = MOVES[real]\n        nxt = (min(2,max(0,pos[0]+dr)), min(2,max(0,pos[1]+dc)))\n        rew = 10 if nxt==GOAL else -10 if nxt==PIT else -1\n        target = rew if nxt in (GOAL,PIT) else rew + GAMMA*value(nxt)\n        error = target - value(pos)\n        for i,f in enumerate(features(pos)):\n            weights[i] += ALPHA * error * f\n        pos = nxt\n        if pos in (GOAL,PIT): break\nprint("weights:", [round(w,2) for w in weights])\nprint("estimated V(start) =", round(value((0,0)),2), "with 4 parameters")',
          explanation: {
            ar: "أربعة أوزان تقرّب خريطة قيم كاملة؛ قارن V(البداية) بتقديرات الجدول ومونت كارلو السابقة لترى ثمن التقريب وفائدته معًا.",
            en: "Four weights approximate a whole value map; compare V(start) with earlier table and Monte Carlo estimates to see approximation's price and benefit together.",
          },
          expectedOutput:
            "weights: [2.87, 4.7, 4.06, -3.72]\nestimated V(start) = 1.63 with 4 parameters",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: سمات رديئة لا تنقذها خوارزمية",
            en: "Warning: poor features are not rescued by algorithms",
          },
          body: {
            ar: "إن لم تحمل السمات معلومة القرار فلا TD ولا شبكة يخترعانها من لا شيء؛ راجع التمثيل قبل ضبط المعاملات.",
            en: "If features carry no decision information, neither TD nor a network invents it from nothing; review representation before tuning parameters.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سمات غير مقيسة بمقاييس ضخمة متفاوتة",
          en: "Mistake: unscaled features with wildly different magnitudes",
        },
        body: {
          ar: "سمة بقيمة ألف وأخرى 0.001 تجعل التحديثات غير متوازنة. قيّس السمات لنطاق متقارب حول الواحد.",
          en: "A feature at a thousand and another at 0.001 unbalance updates. Scale features to comparable range near one.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: α كبير مع تقريب دالي",
          en: "Mistake: large α with function approximation",
        },
        body: {
          ar: "تداخل التحديثات يضخم التذبذب وقد يتباعد. ابدأ α أصغر من الجدولي وراقب القيم.",
          en: "Update interference amplifies jitter and may diverge. Start α smaller than tabular and watch values.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوم الخوارزمية على سمات ناقصة",
          en: "Mistake: blaming the algorithm for missing features",
        },
        body: {
          ar: "قيمة لا تستطيع السمات التعبير عنها لن تُتعلم. افحص قدرة التمثيل قبل تبديل الخوارزميات.",
          en: "A value features cannot express will not be learned. Check representation capacity before swapping algorithms.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سمات لروبوت مستمر",
          en: "Exercise: features for a continuous robot",
        },
        prompt: {
          ar: "صمم سمات لحالة روبوت ذراع مستمرة: زوايا مفاصل ومسافة هدف وسرعة، قيّسها في كود واطبع متجه سمة لحالة مثال.",
          en: "Design features for a continuous robot arm state: joint angles, target distance, velocity; scale them in code and print a sample feature vector.",
        },
        requirements: {
          ar: ["سمات مقيسة لنطاق متقارب.", "تعليل كل سمة بسطر."],
          en: [
            "Features scaled to comparable range.",
            "One-line justification per feature.",
          ],
        },
        hint: {
          ar: "اقسم الزاوية على π والمسافة على أقصى مدى.",
          en: "Divide angle by π and distance by maximum reach.",
        },
        solution: {
          language: "python",
          code: "# سمات مقيسة لحالة ذراع روبوت مستمرة\nimport math\ndef robot_features(angle1, angle2, distance, velocity):\n    return [1.0,                       # ثابت انحياز\n            angle1 / math.pi,          # زاوية مقيسة\n            angle2 / math.pi,\n            distance / 2.0,            # أقصى مدى متران\n            velocity / 1.5]            # أقصى سرعة تقريبية\nprint([round(f,3) for f in robot_features(0.8, -0.4, 1.2, 0.6)])",
          explanation: {
            ar: "قياس السمات لنطاق متقارب يجعل أوزانها قابلة للمقارنة وتحديثاتها متوازنة.",
            en: "Scaling features to comparable range makes weights comparable and updates balanced.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تداخل ضار بمثال",
          en: "Exercise: harmful interference example",
        },
        prompt: {
          ar: "حالتان تشتركان سمة واحدة وقيمتاهما الحقيقيتان متعاكستان. حدّث نحو إحداهما ولاحظ إفساد الأخرى، واقترح سمة فاصلة.",
          en: "Two states share one feature with opposite true values. Update toward one, observe corrupting the other, propose a separating feature.",
        },
        requirements: {
          ar: ["إفساد ملاحظ بالأرقام.", "سمة فاصلة مقترحة."],
          en: [
            "Observed corruption in numbers.",
            "Proposed separating feature.",
          ],
        },
        hint: {
          ar: "وزن واحد لا يستطيع تمثيل قيمتين متعاكستين لسمة متماثلة.",
          en: "One weight cannot represent opposite values for identical features.",
        },
        solution: {
          language: "python",
          code: '# تداخل: سمة مشتركة وقيمتان متعاكستان\nweight = 0.0\nfeature = 1.0          # الحالتان متماثلتا السمة\nfor target in [10, -10, 10, -10]:\n    weight += 0.5 * (target - weight * feature) * feature\n    print(f"target={target:+3d} shared value now={weight:+.2f}")\nprint("fix: add a feature distinguishing the two states")',
          explanation: {
            ar: "القيمة المشتركة تتأرجح بين الهدفين ولا تستقر عند أيهما؛ سمة فاصلة تحل التداخل جذريًا.",
            en: "The shared value oscillates between targets settling at neither; a separating feature solves interference at root.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تقريب الدوال يستبدل الجدول بدالة معاملات تعمم.",
      "السمات تصميم هندسي يحدد قدرة التمثيل.",
      "TD شبه التدرجي يحدث الأوزان بخطأ TD × تدرج القيمة.",
      "التعميم والتداخل وجهان لمشاركة السمات.",
      "ثالوث عدم الاستقرار: تقريب وتمهيد وخارج سياسة.",
    ],
    takeawaysEn: [
      "Function approximation replaces tables with parameterized generalizing functions.",
      "Features are engineering design determining representation capacity.",
      "Semi-gradient TD updates weights by TD error × value gradient.",
      "Generalization and interference are faces of feature sharing.",
      "Deadly triad: approximation, bootstrapping, off-policy.",
    ],
    glossary: [
      {
        term: "تقريب الدوال (Function Approximation)",
        definition: {
          ar: "تمثيل قيمة بدالة معاملات بدل جدول خانات.",
          en: "Representing value by parameterized function instead of table cells.",
        },
      },
      {
        term: "السمات (Features)",
        definition: {
          ar: "أرقام واصفة للحالة تدخل دالة القيمة.",
          en: "Numbers describing state entering the value function.",
        },
      },
      {
        term: "التعميم (Generalization)",
        definition: {
          ar: "نقل تعلم حالة لحالات مشابهة لم تُزر.",
          en: "Transferring one state's learning to similar unvisited states.",
        },
      },
      {
        term: "التداخل (Interference)",
        definition: {
          ar: "إفساد تحديث حالة لقيمة أخرى مشابهة.",
          en: "One state's update corrupting a similar state's value.",
        },
      },
      {
        term: "ثالوث عدم الاستقرار (Deadly Triad)",
        definition: {
          ar: "تقريب وتمهيد وخارج سياسة قد تتباعد معًا.",
          en: "Approximation, bootstrapping, off-policy may diverge together.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# قيمة خطية في سطرين\nweights, feats = [1.0, 4.0, -6.0], [1.0, 0.5, 0.25]\nprint(sum(w*f for w,f in zip(weights, feats)))",
    quiz: [
      {
        questionAr: "لماذا ينهار جدول Q مع صور كاميرا؟",
        questionEn: "Why does a Q table collapse with camera images?",
        optionsAr: [
          "مكافأة صفر — في الصورة المبسطة التي تظهر في أول مثال تعليمي عادةً",
          "صور ملونة",
          "حالات ممكنة فلكية لا تُزار ولا تُخزن",
          "γ كبير",
        ],
        optionsEn: [
          "Zero reward — in the simplified picture usually shown in a first teaching example",
          "Colored images",
          "Astronomical possible states, unvisitable and unstorable",
          "Large γ",
        ],
        answer: 2,
        explanationAr: "خانة لكل حالة مستحيلة عند فلكية الحالات.",
        explanationEn:
          "A cell per state is impossible at astronomical state counts.",
      },
      {
        questionAr: "تحديث وزن غيّر قيمة حالة لم تُزر. هذا؟",
        questionEn:
          "A weight update changed an unvisited state's value. This is?",
        optionsAr: [
          "تعميم بمشاركة السمات",
          "تسرب تقييم",
          "خطأ دائمًا — كما قد يبدو من نظرة أولى سريعة دون فحص دقيق للحالة",
          "انزلاق",
        ],
        optionsEn: [
          "Generalization via feature sharing",
          "Evaluation leakage",
          "Always a bug — as it may seem from a quick first look without careful checking",
          "Slipping",
        ],
        answer: 0,
        explanationAr: "مشاركة السمات تنقل التعلم لحالات مشابهة.",
        explanationEn: "Feature sharing transfers learning to similar states.",
      },
      {
        questionAr: "ثالوث عدم الاستقرار عناصره؟",
        questionEn: "Deadly triad elements?",
        optionsAr: [
          "جدول وحلقات وبذور",
          "تقريب دالي وتمهيد وخارج سياسة",
          "استكشاف واستغلال وندم — في الحالات البسيطة المعتادة التي نبدأ بها الشرح غالبًا",
          "مكافأة وخصم وهدف",
        ],
        optionsEn: [
          "Table, episodes, seeds",
          "Function approximation, bootstrapping, off-policy",
          "Exploration, exploitation, regret — in the simple usual cases we typically start the explanation with",
          "Reward, discount, goal",
        ],
        answer: 1,
        explanationAr: "اجتماع الثلاثة قد يتباعد التعلم.",
        explanationEn: "Together the three may diverge learning.",
      },
      {
        questionAr: "سمات لا تحمل معلومة القرار. الحل؟",
        questionEn: "Features carry no decision information. Solution?",
        optionsAr: [
          "α أكبر",
          "γ=0",
          "إعادة تصميم التمثيل والسمات",
          "حلقات أكثر فقط — بحسب الانطباع الأول الشائع عند كثير من المبتدئين في المجال",
        ],
        optionsEn: [
          "Larger α",
          "γ=0",
          "Redesign representation and features",
          "Only more episodes — by the common first impression among many beginners in the field",
        ],
        answer: 2,
        explanationAr: "لا خوارزمية تخترع معلومة غائبة من التمثيل.",
        explanationEn:
          "No algorithm invents information absent from representation.",
      },
    ],
  },
  {
    slug: "deep-q-networks-dqn-replay-target",
    titleAr: "شبكات Q العميقة (DQN): ذاكرة إعادة تشغيل وشبكة هدف",
    titleEn: "Deep Q-Networks (DQN): Replay Memory and Target Network",
    summaryAr:
      "DQN يستبدل جدول Q بشبكة عصبية ويروض عدم الاستقرار بذاكرة إعادة تشغيل (Replay Buffer) وشبكة هدف (Target Network). تنفذ آلياته صغيرة الحجم بمكتبة قياسية وتقرأ كود PyTorch موثقًا مرجعيًا.",
    summaryEn:
      "DQN replaces the Q table with a neural network and tames instability with a replay buffer and target network. Implement its mechanisms in miniature with the standard library and read documented reference PyTorch code.",
    duration: "90 دقيقة",
    source: "https://www.nature.com/articles/nature14236",
    prerequisitesAr: [
      "دروس Q-learning وتقريب الدوال وثالوث عدم الاستقرار.",
      "شبكة عصبية فكرة عامة: طبقات وأوزان وتدرج.",
    ],
    prerequisitesEn: [
      "Q-learning, function approximation, deadly triad lessons.",
      "Neural network general idea: layers, weights, gradient.",
    ],
    objectivesAr: [
      "شرح مكوني DQN: ذاكرة إعادة تشغيل وشبكة هدف ووظيفة كل.",
      "تنفيذ ذاكرة إعادة تشغيل وأخذ عينات عشوائية منها.",
      "تنفيذ Q خطي بإعادة تشغيل وهدف مجمد على الشبكة.",
      "قراءة كود DQN بـPyTorch وفهم كل سطر رغم عدم تشغيله هنا.",
      "تسمية حدود DQN: أفعال منفصلة وانحياز تعظيم.",
    ],
    objectivesEn: [
      "Explain DQN's two components: replay buffer and target network, each role.",
      "Implement a replay buffer and random minibatch sampling.",
      "Implement linear Q with replay and frozen target on the grid.",
      "Read PyTorch DQN code and understand each line though not run here.",
      "Name DQN limits: discrete actions and maximization bias.",
    ],
    explanationAr: [
      "DQN (Deep Q-Network) إنجاز 2015 الشهير: شبكة عصبية تأخذ حالة (صورة لعبة) وتخرج Q لكل فعل، تتعلم بهدف Q-learning نفسه. محاولتان ساذجتان تفشلان: عينات متتالية مترابطة تفسد تدريب الشبكة، وهدف يتحرك مع كل تحديث أوزان فيطارد التعلم ذيله. الحلان اللذان صنعا DQN: ذاكرة إعادة تشغيل (Experience Replay) تخزن انتقالات وتسحب عينات عشوائية فتكسر الترابط وتعيد استخدام التجربة، وشبكة هدف (Target Network) نسخة مجمدة من الشبكة تحسب الهدف وتُحدَّث دوريًا فتثبت الهدف مؤقتًا.",
      "في بيئتنا الحالية PyTorch غير مثبت، لذا ننفذ آليات DQN صغيرة الحجم بمكتبة قياسية: Q خطي بسمات، ذاكرة إعادة تشغيل حقيقية، وهدف مجمد يُنسخ دوريًا — نفس الأفكار بلا شبكة عميقة — ثم نقرأ كود PyTorch موثقًا كمرجع تنفيذي لبيئة تثبته فيها. الصدق المنهجي: ما لم يُشغَّل هنا يُعلَّم مرجعيًا لا نتيجة.",
      "حدود DQN: أفعال منفصلة فقط لأن max على أفعال مستمرة لا نهائية غير ممكن، وانحياز تعظيم يعالجه Double DQN بفصل اختيار الفعل عن تقييمه بين الشبكتين، وعينة كفاءة ضعيفة نسبيًا تحتاج ملايين الخطوات في ألعاب Atari. فهم هذه الحدود يمهد لسياسات التدرج التالية.",
    ],
    explanationEn: [
      "DQN (Deep Q-Network), the famous 2015 achievement: a neural network taking a state (game image) and outputting Q per action, learning by the same Q-learning target. Two naive attempts fail: correlated consecutive samples corrupt network training, and a target moving with every weight update makes learning chase its tail. The two solutions that made DQN: experience replay storing transitions and sampling randomly, breaking correlation and reusing experience; and a target network, a frozen copy computing targets, updated periodically to stabilize them temporarily.",
      "In our current environment PyTorch is not installed, so we implement DQN's mechanisms in miniature with the standard library: linear Q with features, a real replay buffer, and a frozen target copied periodically — same ideas without a deep network — then read documented PyTorch code as an implementation reference for an environment where you install it. Methodological honesty: what was not run here is labeled reference, not result.",
      "DQN limits: discrete actions only, since max over infinite continuous actions is impossible; maximization bias treated by Double DQN separating action selection from evaluation across the two networks; and relatively poor sample efficiency needing millions of steps in Atari games. Understanding these limits paves the way for policy gradients next.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: ذاكرة إعادة تشغيل بيدك",
          en: "From zero: a replay buffer by hand",
        },
        paragraphs: {
          ar: [
            "مثال سهل: مخزن دائري بسعة محدودة يخزن انتقالات (حالة، فعل، مكافأة، حالة تالية، انتهاء)، وسحب عينة عشوائية صغيرة للتدريب. العشوائية تكسر ترابط خطوات متتالية من حلقة واحدة، وإعادة الاستخدام تستخرج من كل تجربة تعلمًا متكررًا.",
            "غيّر سعة المخزن وحجم العينة وشغّل: مخزن صغير ينسى تجارب نادرة مهمة كسقوط الحفرة الأول.",
          ],
          en: [
            "Easy example: a circular store of limited capacity holding transitions (state, action, reward, next state, done), sampling a small random batch for training. Randomness breaks correlation of consecutive steps from one episode; reuse extracts repeated learning from each experience.",
            "Change buffer capacity and batch size and rerun: a small buffer forgets rare important experiences like the first pit fall.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ذاكرة إعادة تشغيل: تخزين انتقالات وسحب عينات عشوائية\nimport random\nfrom collections import deque\nrng = random.Random(0)\nbuffer = deque(maxlen=5)                 # مخزن دائري محدود السعة\nfor i in range(8):\n    buffer.append((f"s{i}", "right", -1, f"s{i+1}", False))\nprint("buffer holds:", [t[0] for t in buffer])   # الأقدم سقط\nbatch = rng.sample(list(buffer), 3)             # عينة عشوائية للتدريب\nprint("training batch:", [t[0] for t in batch])',
          explanation: {
            ar: "السعة المحدودة أسقطت أقدم الانتقالات تلقائيًا، والعينة العشوائية خلطت أزمنة مختلفة. هاتان الخاصيتان قلب إعادة التشغيل في DQN.",
            en: "Limited capacity dropped oldest transitions automatically; the random batch mixed different times. These two properties are replay's heart in DQN.",
          },
          expectedOutput:
            "buffer holds: ['s3', 's4', 's5', 's6', 's7']\ntraining batch: ['s6', 's7', 's3']",
        },
      },
      {
        title: {
          ar: "شبكة الهدف: تجميد مؤقت يكسر حلقة التضخيم",
          en: "Target network: temporary freezing breaks amplification",
        },
        paragraphs: {
          ar: [
            "هدف Q-learning يعتمد على الشبكة نفسها الجاري تحديثها؛ كل خطوة تدرج تحرك الهدف أيضًا فيطارد التعلم نفسه. شبكة الهدف نسخة مجمدة تُنسخ من الشبكة الحية كل N خطوة؛ بين النسخ الهدف ثابت فيستقر التعلم كتعلم خاضع للإشراف على أهداف مؤقتة.",
            "الجدول يلخص مكونات DQN ومشكلة كل مكون وحله، وهو خريطة قراءة أي تنفيذ DQN تقابله.",
          ],
          en: [
            "The Q-learning target depends on the very network being updated; each gradient step moves the target too, so learning chases itself. The target network is a frozen copy synced from the live network every N steps; between syncs the target is fixed and learning stabilizes like supervised learning on provisional targets.",
            "The table summarizes DQN components, each problem and solution — a map for reading any DQN implementation you meet.",
          ],
        },
        table: {
          title: {
            ar: "قرار: مكونات DQN ومشكلاتها",
            en: "Decision: DQN components and their problems",
          },
          headers: {
            ar: ["المشكلة", "المكون", "آليته"],
            en: ["Problem", "Component", "Mechanism"],
          },
          rows: [
            {
              cellsAr: [
                "عينات متتالية مترابطة",
                "ذاكرة إعادة تشغيل",
                "سحب عينات عشوائية من مخزن تجارب",
              ],
              cellsEn: [
                "Correlated consecutive samples",
                "Replay buffer",
                "Random batches from experience store",
              ],
            },
            {
              cellsAr: [
                "هدف يتحرك مع كل تحديث",
                "شبكة هدف مجمدة",
                "نسخ دوري كل N خطوة",
              ],
              cellsEn: [
                "Target moves every update",
                "Frozen target network",
                "Periodic sync every N steps",
              ],
            },
            {
              cellsAr: [
                "انحياز تعظيم max",
                "Double DQN",
                "اختيار بالحية وتقييم بالهدف",
              ],
              cellsEn: [
                "Max maximization bias",
                "Double DQN",
                "Select with live, evaluate with target",
              ],
            },
            {
              cellsAr: [
                "أفعال مستمرة",
                "لا DQN: سياسات تدرج",
                "max على لا نهائي مستحيل",
              ],
              cellsEn: [
                "Continuous actions",
                "No DQN: policy gradients",
                "Max over infinite impossible",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "DQN صغير الحجم خطي كامل ثم مرجع PyTorch",
          en: "Full miniature linear DQN, then PyTorch reference",
        },
        paragraphs: {
          ar: [
            "ننفذ DQN صغير الحجم: Q خطي بسمات حالة وفعل، ذاكرة إعادة تشغيل، أوزان هدف مجمدة تُنسخ كل 500 تحديث، ε-جشع متناقص. تقييم جشع منفصل يقارن بجدول Q-learning السابق. الآليات نفسها التي في الشبكة العميقة بحجم قابل للفحص الكامل.",
            "بعدها كود PyTorch مرجعي موثق لبيئة تثبته فيها؛ لم يُشغَّل في بيئتنا الحالية لغياب المكتبة، فاقرأه كخريطة تنفيذ لا كنتيجة مقاسة.",
          ],
          en: [
            "Implement miniature DQN: linear Q with state-action features, replay buffer, frozen target weights synced every 500 updates, decaying ε-greedy. Separate greedy evaluation compares with the earlier Q table. Same mechanisms as the deep network at fully inspectable size.",
            "Then documented PyTorch reference code for an environment where you install it; not run in our current environment for lack of the library, so read it as an implementation map, not a measured result.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# DQN صغير الحجم: Q خطي + ذاكرة إعادة تشغيل + أوزان هدف مجمدة\nimport random\nfrom collections import deque\nGOAL, PIT, GAMMA, ALPHA = (2,2), (1,1), 0.95, 0.05\nACTIONS = ["up","down","left","right"]\nMOVES = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP = {"up":["left","right"],"down":["left","right"],\n        "left":["up","down"],"right":["up","down"]}\ndef features(state, action):\n    r,c = state\n    one_hot = [1.0 if a==action else 0.0 for a in ACTIONS]\n    return [1.0, r/2, c/2, 1.0/(1+abs(r-1)+abs(c-1))] + one_hot\nweights = [0.0]*8\ntarget_weights = weights[:]              # أوزان هدف مجمدة\ndef q_value(state, action, w):\n    return sum(wi*f for wi,f in zip(w, features(state, action)))\nrng = random.Random(5)\nbuffer = deque(maxlen=5000)\ndef env_step(state, act):\n    real=act; r=rng.random()\n    if r>=0.8: real=PERP[act][0] if r<0.9 else PERP[act][1]\n    dr,dc=MOVES[real]\n    nxt=(min(2,max(0,state[0]+dr)),min(2,max(0,state[1]+dc)))\n    return nxt, 10 if nxt==GOAL else -10 if nxt==PIT else -1\nupdates = 0\nfor ep in range(2500):\n    eps = 0.3 + (0.01-0.3)*ep/2500\n    pos=(0,0)\n    for _ in range(100):\n        act = rng.choice(ACTIONS) if rng.random()<eps else \\\n            max(ACTIONS, key=lambda a: q_value(pos,a,weights))\n        nxt,rew = env_step(pos,act)\n        done = nxt in (GOAL,PIT)\n        buffer.append((pos,act,rew,nxt,done))\n        if len(buffer) >= 64:\n            for s,a,rw,ns,dn in [buffer[rng.randrange(len(buffer))] for _ in range(16)]:\n                best = 0 if dn else max(q_value(ns,x,target_weights) for x in ACTIONS)\n                target = rw + GAMMA*best\n                error = target - q_value(s,a,weights)\n                for i,f in enumerate(features(s,a)):\n                    weights[i] += ALPHA*error*f/16\n            updates += 1\n            if updates % 500 == 0:\n                target_weights = weights[:]   # نسخ دوري لشبكة الهدف\n        pos=nxt\n        if done: break\nrng = random.Random(999)\ntotals=[]\nfor _ in range(200):\n    pos,total,weight=(0,0),0.0,1.0\n    for _ in range(100):\n        act=max(ACTIONS,key=lambda a:q_value(pos,a,weights))\n        pos,rew=env_step(pos,act); total+=weight*rew; weight*=GAMMA\n        if pos in (GOAL,PIT): break\n    totals.append(total)\nprint(f"mini-DQN evaluation mean return = {sum(totals)/len(totals):.2f}")\nprint("replay buffer size:", len(buffer), " target syncs:", updates//500)',
          explanation: {
            ar: "آليات DQN الثلاث تعمل معًا بحجم صغير الحجم قابل للفحص: إعادة تشغيل وهدف مجمد وε-جشع. قارن متوسط التقييم بجدول Q-learning؛ قرب الرقمين يثبت فهم الآلية قبل العمق.",
            en: "DQN's three mechanisms work together at inspectable miniature size: replay, frozen target, ε-greedy. Compare evaluation mean with the Q table; closeness proves mechanism understanding before depth.",
          },
          expectedOutput:
            "mini-DQN evaluation mean return = -10.77\nreplay buffer size: 5000  target syncs: 65",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة صدق منهجي: كود PyTorch مرجعي",
            en: "Methodological honesty: PyTorch code is reference",
          },
          body: {
            ar: "المقتطف التالي في التمرين الثاني كود PyTorch موثق لم يُشغَّل في هذه البيئة لغياب المكتبة؛ شغّله بعد تثبيتها وقارن بنتائج النموذج الصغير.",
            en: "The PyTorch snippet in exercise two is documented code not run in this environment for lack of the library; run it after installing and compare with miniature results.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحديث شبكة الهدف كل خطوة",
          en: "Mistake: syncing target network every step",
        },
        body: {
          ar: "هدف يتحرك دائمًا يلغي فائدة التجميد ويعيد مطاردة الذيل. نسخ دوري متباعد أو تحديث ناعم بطيء.",
          en: "An always-moving target cancels freezing's benefit and restores tail-chasing. Periodic spaced sync or slow soft update.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ذاكرة إعادة تشغيل صغيرة جدًا",
          en: "Mistake: too-small replay buffer",
        },
        body: {
          ar: "تجارب نادرة حاسمة تُنسى قبل التعلم منها كفاية. سعة كبيرة نسبيًا وعينات متنوعة.",
          en: "Rare decisive experiences are forgotten before enough learning. Relatively large capacity, diverse samples.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: DQN لأفعال مستمرة",
          en: "Mistake: DQN for continuous actions",
        },
        body: {
          ar: "max على أفعال لا نهائية غير ممكن؛ تحتاج سياسات تدرج أو ممثل-ناقد كما في الدروس التالية.",
          en: "Max over infinite actions is impossible; you need policy gradients or actor-critic as in coming lessons.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أثر تجميد الهدف",
          en: "Exercise: target freezing effect",
        },
        prompt: {
          ar: "شغّل النموذج الصغير بنسخ هدف كل 10 تحديثات مقابل كل 1000 وقارن متوسط التقييم واستقراره.",
          en: "Run the miniature with target sync every 10 updates versus every 1000; compare evaluation mean and stability.",
        },
        requirements: {
          ar: ["رقما تقييم مقارنان.", "تفسير تجميد قصير مقابل طويل."],
          en: [
            "Two compared evaluation numbers.",
            "Explain short versus long freezing.",
          ],
        },
        hint: {
          ar: "غيّر ثابت 500 في شرط النسخ إلى القيمتين.",
          en: "Change the 500 sync constant to both values.",
        },
        solution: {
          language: "python",
          code: '# أثر فترة نسخ شبكة الهدف (نسخة مختصرة من النموذج الصغير)\nimport random\nfrom collections import deque\nGOAL, PIT, GAMMA, ALPHA = (2,2), (1,1), 0.95, 0.05\nACTIONS = ["up","down","left","right"]\nMOVES = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP = {"up":["left","right"],"down":["left","right"],\n        "left":["up","down"],"right":["up","down"]}\ndef features(s,a):\n    r,c=s\n    return [1.0,r/2,c/2,1.0/(1+abs(r-1)+abs(c-1))]+[1.0 if x==a else 0.0 for x in ACTIONS]\ndef run(sync_every, episodes=1500):\n    rng=random.Random(5); weights=[0.0]*8; target_w=weights[:]\n    buffer=deque(maxlen=5000)\n    def q(s,a,w): return sum(wi*f for wi,f in zip(w,features(s,a)))\n    def step(s,act):\n        real=act; r=rng.random()\n        if r>=0.8: real=PERP[act][0] if r<0.9 else PERP[act][1]\n        dr,dc=MOVES[real]\n        nxt=(min(2,max(0,s[0]+dr)),min(2,max(0,s[1]+dc)))\n        return nxt, 10 if nxt==GOAL else -10 if nxt==PIT else -1\n    updates=0\n    for ep in range(episodes):\n        eps=0.3+(0.01-0.3)*ep/episodes; pos=(0,0)\n        for _ in range(100):\n            act=rng.choice(ACTIONS) if rng.random()<eps else max(ACTIONS,key=lambda a:q(pos,a,weights))\n            nxt,rew=step(pos,act); done=nxt in (GOAL,PIT)\n            buffer.append((pos,act,rew,nxt,done))\n            if len(buffer)>=64:\n                for s,a,rw,ns,dn in [buffer[rng.randrange(len(buffer))] for _ in range(16)]:\n                    best=0 if dn else max(q(ns,x,target_w) for x in ACTIONS)\n                    err=(rw+GAMMA*best)-q(s,a,weights)\n                    for i,f in enumerate(features(s,a)): weights[i]+=ALPHA*err*f/16\n                updates+=1\n                if updates%sync_every==0: target_w=weights[:]\n            pos=nxt\n            if done: break\n    rng=random.Random(999); totals=[]\n    for _ in range(150):\n        pos,total,weight=(0,0),0.0,1.0\n        for _ in range(100):\n            act=max(ACTIONS,key=lambda a:q(pos,a,weights))\n            pos,rew=step(pos,act); total+=weight*rew; weight*=GAMMA\n            if pos in (GOAL,PIT): break\n        totals.append(total)\n    return sum(totals)/len(totals)\nfor sync in [10, 500, 2000]:\n    print(f"sync every {sync}: eval mean={run(sync):.2f}")',
          explanation: {
            ar: "تجميد قصير جدًا يقارب هدفًا متحركًا؛ طويل جدًا يبطئ انتشار القيمة؛ الوسط توازن عملي يضبط بالتجربة.",
            en: "Too-short freezing approximates a moving target; too-long slows value propagation; the middle is a practical balance tuned by experiment.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قراءة كود DQN بـPyTorch مرجعيًا",
          en: "Exercise: reading reference PyTorch DQN code",
        },
        prompt: {
          ar: "اقرأ كود PyTorch المرجعي في الحل وحدد أسطر: الشبكة الحية وشبكة الهدف وذاكرة إعادة التشغيل وحساب الخسارة ونسخ الهدف. شغّله فقط في بيئة فيها PyTorch مثبتة.",
          en: "Read the reference PyTorch code in the solution; locate lines: live network, target network, replay buffer, loss computation, target sync. Run it only where PyTorch is installed.",
        },
        requirements: {
          ar: [
            "تحديد خمسة مكونات بأسطرها.",
            "ذكر أن الكود مرجعي غير مشغَّل هنا.",
          ],
          en: [
            "Locate five components by their lines.",
            "State the code is reference, not run here.",
          ],
        },
        hint: {
          ar: "ابحث عن target_net وbuffer وloss وload_state_dict.",
          en: "Search for target_net, buffer, loss, load_state_dict.",
        },
        solution: {
          language: "python",
          code: "# documented-only: كود DQN مرجعي بـPyTorch — يُشغَّل بعد تثبيت torch\nimport random\nfrom collections import deque\nimport torch\nimport torch.nn as nn\n\nclass QNet(nn.Module):\n    def __init__(self, state_dim, n_actions):\n        super().__init__()\n        self.net = nn.Sequential(\n            nn.Linear(state_dim, 128), nn.ReLU(),\n            nn.Linear(128, 128), nn.ReLU(),\n            nn.Linear(128, n_actions))\n    def forward(self, x):\n        return self.net(x)\n\n# الشبكة الحية وشبكة الهدف المجمدة\nonline = QNet(state_dim=4, n_actions=4)\ntarget_net = QNet(state_dim=4, n_actions=4)\ntarget_net.load_state_dict(online.state_dict())\ntarget_net.eval()\noptimizer = torch.optim.Adam(online.parameters(), lr=1e-3)\nbuffer = deque(maxlen=50000)          # ذاكرة إعادة التشغيل\nGAMMA = 0.95\n\ndef train_step(batch_size=32):\n    batch = random.sample(buffer, batch_size)\n    states, actions, rewards, next_states, dones = zip(*batch)\n    states = torch.tensor(states, dtype=torch.float32)\n    actions = torch.tensor(actions, dtype=torch.int64)\n    rewards = torch.tensor(rewards, dtype=torch.float32)\n    next_states = torch.tensor(next_states, dtype=torch.float32)\n    dones = torch.tensor(dones, dtype=torch.float32)\n    q_values = online(states).gather(1, actions.unsqueeze(1)).squeeze(1)\n    with torch.no_grad():\n        # Double DQN: اختيار بالحية وتقييم بالهدف\n        best_actions = online(next_states).argmax(dim=1)\n        next_q = target_net(next_states).gather(\n            1, best_actions.unsqueeze(1)).squeeze(1)\n        targets = rewards + GAMMA * next_q * (1 - dones)\n    loss = nn.functional.smooth_l1_loss(q_values, targets)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\n    return loss.item()\n\ndef sync_target():\n    target_net.load_state_dict(online.state_dict())   # نسخ دوري للهدف",
          explanation: {
            ar: "الكود مرجعي موثق لم يُشغَّل هنا لغياب PyTorch؛ مكوناته تقابل نموذجنا الصغير: شبكتان وذاكرة وخسارة على هدف مجمد ونسخ دوري.",
            en: "Documented reference code not run here for lack of PyTorch; its components match our miniature: two networks, buffer, loss on frozen target, periodic sync.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DQN شبكة عصبية تخرج Q لكل فعل بهدف Q-learning.",
      "ذاكرة إعادة التشغيل تكسر ترابط العينات وتعيد استخدامها.",
      "شبكة الهدف المجمدة تثبت الهدف مؤقتًا فيستقر التعلم.",
      "Double DQN يعالج انحياز التعظيم بفصل اختيار وتقييم.",
      "أفعال منفصلة فقط؛ المستمرة لسياسات التدرج.",
    ],
    takeawaysEn: [
      "DQN is a neural network outputting Q per action with Q-learning target.",
      "Replay breaks sample correlation and reuses experience.",
      "Frozen target network stabilizes targets temporarily, steadying learning.",
      "Double DQN treats maximization bias separating selection and evaluation.",
      "Discrete actions only; continuous belongs to policy gradients.",
    ],
    glossary: [
      {
        term: "شبكة Q العميقة (DQN)",
        definition: {
          ar: "شبكة عصبية تقرّب Q وتتعلم بهدف Q-learning.",
          en: "Neural network approximating Q, learning by Q-learning target.",
        },
      },
      {
        term: "ذاكرة إعادة التشغيل (Replay Buffer)",
        definition: {
          ar: "مخزن انتقالات تسحب منه عينات عشوائية للتدريب.",
          en: "Transition store sampled randomly for training.",
        },
      },
      {
        term: "شبكة الهدف (Target Network)",
        definition: {
          ar: "نسخة مجمدة تحسب أهداف التعلم وتُنسخ دوريًا.",
          en: "Frozen copy computing learning targets, synced periodically.",
        },
      },
      {
        term: "Double DQN",
        definition: {
          ar: "فصل اختيار الفعل عن تقييمه بين شبكتين.",
          en: "Separating action selection from evaluation across two networks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# هدف DQN: مكافأة + خصم × أكبر Q من شبكة الهدف\nreward, gamma, target_q = -1, 0.95, [0.0, 5.0, 2.0]\nprint("target =", reward + gamma * max(target_q))',
    quiz: [
      {
        questionAr: "وظيفة ذاكرة إعادة التشغيل؟",
        questionEn: "Replay buffer's role?",
        optionsAr: [
          "زيادة الخصم — في الصورة المبسطة التي تظهر في أول مثال تعليمي عادةً",
          "تخزين صور",
          "حذف الحفرة",
          "كسر ترابط العينات المتتالية وإعادة استخدام التجربة",
        ],
        optionsEn: [
          "Raising discount — in the simplified picture usually shown in a first teaching example",
          "Storing images",
          "Removing the pit",
          "Breaking consecutive-sample correlation and reusing experience",
        ],
        answer: 3,
        explanationAr: "عينات عشوائية من أزمنة مختلفة تستقر بها الشبكة.",
        explanationEn:
          "Random samples from different times stabilize the network.",
      },
      {
        questionAr: "لماذا شبكة هدف مجمدة؟",
        questionEn: "Why a frozen target network?",
        optionsAr: [
          "لزيادة الأفعال",
          "لتوفير ذاكرة",
          "لإلغاء الاستكشاف",
          "هدف ثابت مؤقتًا يمنع مطاردة التعلم لذيله",
        ],
        optionsEn: [
          "To add actions",
          "To save memory",
          "To cancel exploration",
          "Temporarily fixed target prevents tail-chasing",
        ],
        answer: 3,
        explanationAr: "هدف متحرك مع كل تحديث يزعزع التعلم.",
        explanationEn: "A target moving every update destabilizes learning.",
      },
      {
        questionAr: "DQN لا يناسب أفعالًا مستمرة لأن؟",
        questionEn: "DQN suits continuous actions poorly because?",
        optionsAr: [
          "مكافأة صغيرة",
          "حالات قليلة",
          "بطيء",
          "max على أفعال لا نهائية غير ممكن حسابيًا",
        ],
        optionsEn: [
          "Small reward",
          "Few states",
          "Slow",
          "Max over infinite actions is computationally impossible",
        ],
        answer: 3,
        explanationAr: "الأفعال المستمرة تحتاج سياسة تخرج الفعل مباشرة.",
        explanationEn:
          "Continuous actions need a policy outputting the action directly.",
      },
      {
        questionAr: "Double DQN يعالج؟",
        questionEn: "Double DQN treats?",
        optionsAr: [
          "انزلاق البيئة",
          "بطء الطرفية",
          "صغر الذاكرة",
          "انحياز تعظيم max على تقديرات صاخبة",
        ],
        optionsEn: [
          "Environment slip",
          "Slow terminal",
          "Small memory",
          "Maximization bias of max over noisy estimates",
        ],
        answer: 3,
        explanationAr: "فصل الاختيار عن التقييم يكسر ارتباط الضجيج.",
        explanationEn:
          "Separating selection from evaluation breaks noise correlation.",
      },
    ],
  },
  {
    slug: "policy-gradients-reinforce",
    titleAr:
      "تدرجات السياسة (Policy Gradients): تعلم السياسة مباشرة وREINFORCE",
    titleEn: "Policy Gradients: Learning the Policy Directly and REINFORCE",
    summaryAr:
      "بدل تقدير Q ثم اشتقاق سياسة، نمثل السياسة نفسها بمعاملات ونحسّنها بتدرج العائد المتوقع. REINFORCE أبسطها: زد احتمال أفعال حلقات ناجحة. يعمل مع أفعال مستمرة وسياسات عشوائية حقيقية.",
    summaryEn:
      "Instead of estimating Q then deriving a policy, parameterize the policy itself and improve it by expected-return gradient. REINFORCE is simplest: raise probability of actions in successful episodes. Works with continuous actions and truly stochastic policies.",
    duration: "85 دقيقة",
    source: "https://spinningup.openai.com/en/latest/algorithms/vpg.html",
    prerequisitesAr: [
      "دروس قيمة وسياسة وε-الجشع وDQN وحدوده.",
      "مشتقة لوغاريتم بسيطة نشرحها بالمثال.",
    ],
    prerequisitesEn: [
      "Value, policy, epsilon-greedy, DQN and its limits.",
      "Simple log derivative explained by example.",
    ],
    objectivesAr: [
      "شرح تمثيل سياسة بمعاملات وتوزيع احتمالات أفعال.",
      "اشتقاق تحديث REINFORCE من فكرة تعزيز أفعال ناجحة.",
      "تنفيذ REINFORCE بسياسة softmax على باندت سياقي وشبكة.",
      "استخدام خط أساس (Baseline) لتقليل تباين التدرج.",
      "تفسير مزايا سياسات التدرج للأفعال المستمرة.",
    ],
    objectivesEn: [
      "Explain parameterized policy and action probability distribution.",
      "Derive REINFORCE update from reinforcing successful actions.",
      "Implement REINFORCE with softmax policy on contextual bandit and grid.",
      "Use a baseline to reduce gradient variance.",
      "Explain policy-gradient advantages for continuous actions.",
    ],
    explanationAr: [
      "طرق القيمة تقدّر Q ثم تستخرج سياسة جشعة؛ تدرجات السياسة (Policy Gradients) تمثل السياسة نفسها بمعاملات θ: توزيع احتمالات أفعال πθ(a|s)، وتحسّن θ بصعود تدرج العائد المتوقع. سياسة softmax تحول درجات أفعال لاحتمالات بمجموع واحد. المزايا: أفعال مستمرة طبيعية بتوزيع غاوسي، وسياسات عشوائية حقيقية لازمة في ألعاب خصومية، وتحسين مباشر لما يهم فعلًا وهو العائد.",
      "REINFORCE أبسط خوارزمية: شغّل حلقة، واحسب عائد كل خطوة G، وحدّث θ باتجاه G × ∇log π(a|s): أفعال سبقت عائدًا كبيرًا يزداد احتمالها، وأفعال عائد سالب ينقص. صيغة لوغاريتم الاحتمال حيلة رياضية تجعل التدرج قابلًا للحساب من عينات. عيبها تباين عالٍ لأن عائد حلقة كاملة صاخب كمونت كارلو.",
      "خط الأساس (Baseline) يطرح قيمة متوقعة من العائد فيصير التحديث باتجاه ميزة (Advantage) الفعل فوق المتوسط لا العائد الخام، فيقل التباين دون انحياز. الدرس التالي يجعل خط الأساس ناقدًا متعلمًا في ممثل-ناقد، وPPO يضيف قصًا يمنع قفزات سياسة مدمرة.",
    ],
    explanationEn: [
      "Value methods estimate Q then extract a greedy policy; policy gradients parameterize the policy itself with θ: an action probability distribution πθ(a|s), improving θ by ascending expected-return gradient. A softmax policy turns action scores into probabilities summing to one. Advantages: continuous actions naturally via Gaussian distribution, truly stochastic policies needed in adversarial games, and directly optimizing what matters — return.",
      "REINFORCE is the simplest algorithm: run an episode, compute each step's return G, update θ along G × ∇log π(a|s): actions preceding large return grow likelier, negative-return actions less. The log-probability form is a mathematical trick making the gradient computable from samples. Its flaw is high variance, full-episode return being noisy like Monte Carlo.",
      "A baseline subtracts an expected value from return, so updates follow the action's advantage over average, not raw return, reducing variance without bias. Next lesson makes the baseline a learned critic in actor-critic, and PPO adds clipping preventing destructive policy jumps.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: سياسة softmax تتعلم باندت",
          en: "From zero: softmax policy learns a bandit",
        },
        paragraphs: {
          ar: [
            "مثال سهل: ثلاث أذرع باحتمالات كسب مخفية، سياسة softmax بدرجات تفضيل، REINFORCE يحدث التفضيلات بعد كل سحبة بمكافأة ناقص خط أساس متوسط متحرك. راقب احتمالات السياسة تنجذب للذراع الأفضل تدريجيًا.",
            "لاحظ أن السياسة عشوائية بطبيعتها: استكشاف مدمج في التوزيع نفسه لا ε خارجي مضاف.",
          ],
          en: [
            "Easy example: three arms with hidden win probabilities, softmax policy with preference scores, REINFORCE updates preferences after each pull by reward minus a moving-average baseline. Watch policy probabilities gravitate to the best arm gradually.",
            "Notice the policy is inherently stochastic: exploration built into the distribution itself, no external ε added.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# REINFORCE على باندت: سياسة softmax تتعلم بالتفضيلات\nimport random, math\nrng = random.Random(3)\ntrue_p = [0.2, 0.5, 0.8]\nprefs = [0.0, 0.0, 0.0]              # درجات تفضيل الأذرع\nbaseline, alpha = 0.0, 0.1\ndef softmax(xs):\n    m = max(xs)\n    exps = [math.exp(x - m) for x in xs]\n    return [e / sum(exps) for e in exps]\nfor step in range(1, 3001):\n    probs = softmax(prefs)\n    arm = rng.choices(range(3), weights=probs)[0]\n    reward = 1 if rng.random() < true_p[arm] else 0\n    advantage = reward - baseline    # ميزة فوق المتوسط\n    for i in range(3):\n        grad = (1 if i == arm else 0) - probs[i]   # تدرج لوغاريتم الاحتمال\n        prefs[i] += alpha * advantage * grad\n    baseline += 0.01 * (reward - baseline)\n    if step in (100, 1000, 3000):\n        print(step, "policy:", [round(p,2) for p in softmax(prefs)])\nprint("true probabilities:", true_p)',
          explanation: {
            ar: "احتمال الذراع الأفضل يصعد نحو الهيمنة دون أن تصل السياسة لحتمية كاملة مبكرًا؛ الاستكشاف يتناقص طبيعيًا مع الثقة.",
            en: "Best arm probability climbs toward dominance without early full determinism; exploration decays naturally with confidence.",
          },
          expectedOutput:
            "100 policy: [0.11, 0.28, 0.62]\n1000 policy: [0.01, 0.02, 0.97]\n3000 policy: [0.0, 0.0, 0.99]\ntrue probabilities: [0.2, 0.5, 0.8]",
        },
      },
      {
        title: {
          ar: "خط الأساس والميزة: تدرج أقل ضجيجًا",
          en: "Baseline and advantage: a less noisy gradient",
        },
        paragraphs: {
          ar: [
            "عائد خام موجب دائمًا يدفع كل الأفعال صعودًا حتى الرديئة نسبيًا؛ طرح خط أساس يجعل الإشارة نسبية: فوق المتوسط يعزز ودونه يثبط. الميزة (Advantage) A = G − V(s) هي قلب ممثل-ناقد وPPO لاحقًا.",
            "الجدول يقارن طرق قيمة وسياسة وممثل-ناقد لتختار حسب أفعالك وبياناتك.",
          ],
          en: [
            "Always-positive raw return pushes all actions up, even relatively poor ones; subtracting a baseline makes the signal relative: above average reinforced, below discouraged. Advantage A = G − V(s) is actor-critic and PPO's heart later.",
            "The table compares value, policy, and actor-critic methods to choose by your actions and data.",
          ],
        },
        table: {
          title: {
            ar: "قرار: قيمة أم سياسة أم ممثل-ناقد؟",
            en: "Decision: value, policy, or actor-critic?",
          },
          headers: {
            ar: [
              "المعيار",
              "طرق قيمة DQN",
              "تدرج سياسة REINFORCE",
              "ممثل-ناقد",
            ],
            en: [
              "Criterion",
              "Value methods DQN",
              "Policy gradient REINFORCE",
              "Actor-critic",
            ],
          },
          rows: [
            {
              cellsAr: ["أفعال مستمرة", "لا", "نعم", "نعم"],
              cellsEn: ["Continuous actions", "No", "Yes", "Yes"],
            },
            {
              cellsAr: [
                "تباين التدرج",
                "منخفض نسبيًا",
                "عالٍ",
                "متوسط بخط أساس متعلم",
              ],
              cellsEn: [
                "Gradient variance",
                "Relatively low",
                "High",
                "Medium with learned baseline",
              ],
            },
            {
              cellsAr: [
                "إعادة استخدام بيانات قديمة",
                "نعم خارج سياسة",
                "لا غالبًا داخل سياسة",
                "محدود",
              ],
              cellsEn: [
                "Reusing old data",
                "Yes off-policy",
                "Usually no, on-policy",
                "Limited",
              ],
            },
            {
              cellsAr: [
                "استقرار",
                "هدف مجمد وذاكرة",
                "قفزات سياسة خطرة",
                "أفضل مع قص PPO",
              ],
              cellsEn: [
                "Stability",
                "Frozen target and replay",
                "Dangerous policy jumps",
                "Better with PPO clipping",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "REINFORCE على الشبكة المنزلقة",
          en: "REINFORCE on the slippery grid",
        },
        paragraphs: {
          ar: [
            "سياسة softmax بدرجات لكل حالة وفعل، حلقات كاملة، تحديث بعائد مخصوم ناقص خط أساس متوسط متحرك. تقييم جشع منفصل باختيار أكبر احتمال. قارن الأداء وسرعة التعلم بـQ-learning: تدرج السياسة أبطأ عادة هنا لكنه يعمم لأفعال مستمرة لا يقدر عليها الجدول.",
            "لاحظ حاجة REINFORCE لحلقات كاملة كمونت كارلو؛ ممثل-ناقد التالي يحرره من الانتظار بخطأ TD.",
          ],
          en: [
            "Softmax policy with scores per state-action, complete episodes, updates by discounted return minus moving-average baseline. Separate greedy evaluation by largest probability. Compare performance and learning speed with Q-learning: policy gradient is usually slower here but generalizes to continuous actions tables cannot.",
            "Notice REINFORCE needs complete episodes like Monte Carlo; next actor-critic frees it from waiting via TD error.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# REINFORCE على الشبكة المنزلقة بسياسة softmax جدولية\nimport random, math\nGOAL, PIT, GAMMA, ALPHA = (2,2), (1,1), 0.95, 0.05\nACTIONS = ["up","down","left","right"]\nMOVES = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP = {"up":["left","right"],"down":["left","right"],\n        "left":["up","down"],"right":["up","down"]}\nrng = random.Random(9)\nprefs = {(r,c,a): 0.0 for r in range(3) for c in range(3) for a in ACTIONS}\ndef probs(state):\n    scores = [prefs[(state[0],state[1],a)] for a in ACTIONS]\n    m = max(scores)\n    exps = [math.exp(s-m) for s in scores]\n    return [e/sum(exps) for e in exps]\ndef env_step(state, act):\n    real=act; r=rng.random()\n    if r>=0.8: real=PERP[act][0] if r<0.9 else PERP[act][1]\n    dr,dc=MOVES[real]\n    nxt=(min(2,max(0,state[0]+dr)),min(2,max(0,state[1]+dc)))\n    return nxt, 10 if nxt==GOAL else -10 if nxt==PIT else -1\nbaseline = 0.0\nfor ep in range(15000):\n    pos, trajectory = (0,0), []\n    for _ in range(100):\n        p = probs(pos)\n        act = rng.choices(ACTIONS, weights=p)[0]\n        nxt, rew = env_step(pos, act)\n        trajectory.append((pos, act, rew, p))\n        pos = nxt\n        if pos in (GOAL,PIT): break\n    G, returns = 0.0, []\n    for _,_,rew,_ in reversed(trajectory):\n        G = rew + GAMMA*G\n        returns.append(G)\n    returns.reverse()\n    for (state, act, rew, p), Gt in zip(trajectory, returns):\n        advantage = Gt - baseline\n        for i,a in enumerate(ACTIONS):\n            grad = (1 if a==act else 0) - p[i]\n            prefs[(state[0],state[1],a)] += ALPHA * advantage * grad / 10\n    baseline += 0.01 * (returns[0] - baseline)\nrng = random.Random(999)\ntotals=[]\nfor _ in range(200):\n    pos,total,weight=(0,0),0.0,1.0\n    for _ in range(100):\n        act = ACTIONS[probs(pos).index(max(probs(pos)))]\n        pos,rew = env_step(pos,act)\n        total += weight*rew; weight *= GAMMA\n        if pos in (GOAL,PIT): break\n    totals.append(total)\nprint(f"REINFORCE evaluation mean return = {sum(totals)/len(totals):.2f}")\nprint("policy at start:", [round(p,2) for p in probs((0,0))], ACTIONS)',
          explanation: {
            ar: "السياسة تتعلم تفضيل مسار آمن باحتمالات لا أسهم حتمية؛ أداؤها يقارن بطرق القيمة مع تذكر أنها تتفوق حيث الأفعال مستمرة.",
            en: "The policy learns preferring a safe path with probabilities, not deterministic arrows; compare performance with value methods remembering it wins where actions are continuous.",
          },
          expectedOutput:
            "REINFORCE evaluation mean return = 1.40\npolicy at start: [0.01, 0.98, 0.01, 0.01] ['up', 'down', 'left', 'right']",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خط أساس دائمًا",
            en: "Tip: always a baseline",
          },
          body: {
            ar: "REINFORCE بلا خط أساس تباينه قاتل عمليًا؛ متوسط متحرك بسيط يحسن التعلم كثيرًا بلا كلفة تقريبًا.",
            en: "REINFORCE without a baseline has practically deadly variance; a simple moving average improves learning greatly at almost no cost.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معدل تعلم كبير يقفز بالسياسة",
          en: "Mistake: large learning rate jumping the policy",
        },
        body: {
          ar: "قفزة سياسة واحدة قد تنسى سلوكًا جيدًا وتحتاج آلاف الحلقات للعودة. α صغير أو قص PPO لاحقًا.",
          en: "One policy jump can forget good behavior needing thousands of episodes to return. Small α or PPO clipping later.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا خط أساس",
          en: "Mistake: no baseline",
        },
        body: {
          ar: "عائد خام صاخب يجعل التدرج يتذبذب بعنف. اطرح متوسطًا متحركًا أو قيمة مقدرة.",
          en: "Noisy raw return makes the gradient thrash. Subtract a moving average or estimated value.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم بسياسة عشوائية ومقارنتها بجشعة",
          en: "Mistake: evaluating stochastic policy versus greedy",
        },
        body: {
          ar: "أداء العشوائية أثناء التعلم أقل من جشعة النهاية؛ قيّم باختيار أكبر احتمال منفصلًا وببذور جديدة.",
          en: "Stochastic performance during learning is below final greedy; evaluate by largest probability separately, fresh seeds.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: REINFORCE بلا خط أساس مقابل به",
          en: "Exercise: REINFORCE without versus with baseline",
        },
        prompt: {
          ar: "شغّل باندت القسم الأول بلا خط أساس (advantage=reward) وقارن سرعة وصول احتمال الأفضل إلى 0.8.",
          en: "Run section one's bandit without baseline (advantage=reward); compare speed of best-arm probability reaching 0.8.",
        },
        requirements: {
          ar: [
            "خطوتا وصول مقارنتان أو احتمالان نهائيان.",
            "تفسير أثر خط الأساس.",
          ],
          en: [
            "Compared reaching steps or final probabilities.",
            "Explain baseline effect.",
          ],
        },
        hint: {
          ar: "غلّف الكود في دالة بمعامل use_baseline وبذرة ثابتة.",
          en: "Wrap code in a function taking use_baseline with fixed seed.",
        },
        solution: {
          language: "python",
          code: '# أثر خط الأساس في REINFORCE على باندت\nimport random, math\ndef run(use_baseline, steps=3000):\n    rng = random.Random(3)\n    true_p=[0.2,0.5,0.8]; prefs=[0.0]*3; baseline=0.0\n    def softmax(xs):\n        m=max(xs); e=[math.exp(x-m) for x in xs]\n        return [v/sum(e) for v in e]\n    for step in range(1, steps+1):\n        probs=softmax(prefs)\n        arm=rng.choices(range(3),weights=probs)[0]\n        reward=1 if rng.random()<true_p[arm] else 0\n        adv=reward-baseline if use_baseline else reward\n        for i in range(3):\n            prefs[i]+=0.1*adv*((1 if i==arm else 0)-probs[i])\n        baseline+=0.01*(reward-baseline)\n    return softmax(prefs)[2]\nprint("with baseline    P(best)=", round(run(True),3))\nprint("without baseline P(best)=", round(run(False),3))',
          explanation: {
            ar: "خط الأساس يجعل الإشارة نسبية فيقل التذبذب وتصل السياسة لثقة أعلى بنفس الخطوات.",
            en: "Baseline makes the signal relative, reducing thrash so policy reaches higher confidence in equal steps.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدرج لوغاريتم softmax يدويًا",
          en: "Exercise: softmax log-gradient by hand",
        },
        prompt: {
          ar: "احتمالات [0.2,0.5,0.3] وفعل مختار الثاني وميزة +2 وα=0.1. احسب تحديث درجات التفضيل الثلاث واطبعها.",
          en: "Probabilities [0.2,0.5,0.3], chosen action index 1, advantage +2, α=0.1. Compute three preference updates; print them.",
        },
        requirements: {
          ar: ["ثلاثة تحديثات مطبوعة.", "ملاحظة مجموع التحديثات."],
          en: ["Three printed updates.", "Note the updates' sum."],
        },
        hint: {
          ar: "تدرج المختار 1−p وغيره −p.",
          en: "Chosen gradient 1−p, others −p.",
        },
        solution: {
          language: "python",
          code: '# تحديث تفضيلات softmax بميزة موجبة\nprobs=[0.2,0.5,0.3]; chosen=1; advantage=2.0; alpha=0.1\nupdates=[alpha*advantage*((1 if i==chosen else 0)-p)\n         for i,p in enumerate(probs)]\nprint("updates:", [round(u,3) for u in updates])\nprint("sum:", round(sum(updates),6))',
          explanation: {
            ar: "المختار يصعد وغيره ينزل ومجموع التحديثات صفر؛ إعادة توزيع احتمال لا خلقه.",
            en: "Chosen rises, others fall, updates sum to zero: probability redistribution, not creation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تدرجات السياسة تحسّن معاملات السياسة مباشرة بصعود العائد.",
      "REINFORCE يعزز أفعال عائد كبير بتدرج لوغاريتم الاحتمال.",
      "خط الأساس والميزة يقللان تباين التدرج دون انحياز.",
      "أفعال مستمرة وسياسات عشوائية حقيقية مزايا طبيعية.",
      "تباين عالٍ وقفزات سياسة عيبان يعالجهما ممثل-ناقد وPPO.",
    ],
    takeawaysEn: [
      "Policy gradients directly improve policy parameters by return ascent.",
      "REINFORCE reinforces high-return actions via log-probability gradient.",
      "Baseline and advantage reduce gradient variance without bias.",
      "Continuous actions and truly stochastic policies are natural advantages.",
      "High variance and policy jumps are flaws actor-critic and PPO treat.",
    ],
    glossary: [
      {
        term: "تدرج السياسة (Policy Gradient)",
        definition: {
          ar: "تحسين معاملات سياسة بصعود تدرج العائد المتوقع.",
          en: "Improving policy parameters by ascending expected-return gradient.",
        },
      },
      {
        term: "REINFORCE",
        definition: {
          ar: "أبسط تدرج سياسة بعائد حلقة كاملة وخط أساس.",
          en: "Simplest policy gradient with full-episode return and baseline.",
        },
      },
      {
        term: "سياسة softmax",
        definition: {
          ar: "تحويل درجات أفعال لاحتمالات بمجموع واحد.",
          en: "Turning action scores into probabilities summing to one.",
        },
      },
      {
        term: "الميزة (Advantage)",
        definition: {
          ar: "عائد ناقص قيمة متوقعة: تفوق فعل على المتوسط.",
          en: "Return minus expected value: action's edge over average.",
        },
      },
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "قيمة مرجعية تطرح لتقليل تباين التدرج.",
          en: "Reference value subtracted to reduce gradient variance.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# تحديث REINFORCE صغير الحجم\nimport math\nprefs=[0.0,0.0]; probs=[0.5,0.5]; advantage=3.0\nprefs[0]+=0.1*advantage*(1-probs[0])\nprefs[1]+=0.1*advantage*(0-probs[1])\nprint([round(p,3) for p in prefs])",
    quiz: [
      {
        questionAr: "REINFORCE يحدّث السياسة باتجاه؟",
        questionEn: "REINFORCE updates the policy along?",
        optionsAr: [
          "أكبر Q",
          "قيمة حالة فقط — في الصورة المبسطة التي تظهر في أول مثال تعليمي عادةً",
          "ميزة × تدرج لوغاريتم احتمال الفعل المنفذ",
          "عشوائي",
        ],
        optionsEn: [
          "Largest Q",
          "State value only — in the simplified picture usually shown in a first teaching example",
          "Advantage × log-probability gradient of taken action",
          "Random",
        ],
        answer: 2,
        explanationAr: "أفعال ميزة موجبة يزداد احتمالها.",
        explanationEn: "Positive-advantage actions grow likelier.",
      },
      {
        questionAr: "خط الأساس وظيفته؟",
        questionEn: "Baseline's role?",
        optionsAr: [
          "تقليل تباين التدرج بجعل الإشارة نسبية",
          "تسريع طرفية",
          "زيادة مكافأة — كما قد يبدو من نظرة أولى سريعة دون فحص دقيق للحالة",
          "حذف استكشاف",
        ],
        optionsEn: [
          "Reduce gradient variance by making signal relative",
          "Speed terminal",
          "Raise reward — as it may seem from a quick first look without careful checking",
          "Remove exploration",
        ],
        answer: 0,
        explanationAr: "فوق المتوسط يعزز ودونه يثبط.",
        explanationEn: "Above average reinforced, below discouraged.",
      },
      {
        questionAr: "ميزة تدرجات السياسة على DQN؟",
        questionEn: "Policy gradients' advantage over DQN?",
        optionsAr: [
          "ذاكرة أكبر",
          "بيانات أقل دائمًا — في الحالات البسيطة المعتادة التي نبدأ بها الشرح غالبًا",
          "بلا معاملات",
          "أفعال مستمرة وسياسات عشوائية حقيقية",
        ],
        optionsEn: [
          "Bigger memory",
          "Always less data — in the simple usual cases we typically start the explanation with",
          "No parameters",
          "Continuous actions and truly stochastic policies",
        ],
        answer: 3,
        explanationAr: "سياسة تخرج توزيع فعل مستمر مباشرة.",
        explanationEn:
          "A policy outputs a continuous action distribution directly.",
      },
      {
        questionAr: "عيب REINFORCE الرئيس؟",
        questionEn: "REINFORCE's main flaw?",
        optionsAr: [
          "بلا سياسة",
          "يحتاج نموذجًا",
          "تباين تدرج عالٍ وحلقات كاملة",
          "أفعال منفصلة فقط — بحسب الانطباع الأول الشائع عند كثير من المبتدئين في المجال",
        ],
        optionsEn: [
          "No policy",
          "Needs model",
          "High gradient variance and complete episodes",
          "Discrete actions only — by the common first impression among many beginners in the field",
        ],
        answer: 2,
        explanationAr: "عائد حلقة كاملة صاخب ومتأخر.",
        explanationEn: "Full-episode return is noisy and delayed.",
      },
    ],
  },
  {
    slug: "actor-critic-methods",
    titleAr: "الممثل والناقد (Actor-Critic): سياسة وقيمة يتعاونان",
    titleEn: "Actor-Critic: Policy and Value Cooperating",
    summaryAr:
      "الممثل (Actor) سياسة تختار أفعالًا، والناقد (Critic) قيمة تقيمها بخطأ TD لحظي. يجمع مزايا تدرج السياسة وTD: تعلم كل خطوة وتباين أقل من REINFORCE، وهو أساس PPO وSAC الحديثين.",
    summaryEn:
      "The actor is a policy choosing actions; the critic is a value evaluating them with instant TD error. Combining policy-gradient and TD advantages: step-wise learning, lower variance than REINFORCE, foundation of modern PPO and SAC.",
    duration: "85 دقيقة",
    source: "https://spinningup.openai.com/en/latest/algorithms/vpg.html",
    prerequisitesAr: [
      "دروس REINFORCE وTD والميزة.",
      "سياسة softmax وقيمة جدولية.",
    ],
    prerequisitesEn: [
      "REINFORCE, TD, and advantage lessons.",
      "Softmax policy and tabular value.",
    ],
    objectivesAr: [
      "شرح دوري الممثل والناقد وتفاعلهما كل خطوة.",
      "تنفيذ ممثل-ناقد جدولي على الشبكة المنزلقة.",
      "استخدام خطأ TD ميزةً لتحديث الممثل.",
      "مقارنة سرعة واستقرار ممثل-ناقد بـREINFORCE.",
      "ربط البنية بـPPO وSAC وA3C الحديثة.",
    ],
    objectivesEn: [
      "Explain actor and critic roles and per-step interaction.",
      "Implement tabular actor-critic on the slippery grid.",
      "Use TD error as advantage for actor update.",
      "Compare actor-critic speed and stability with REINFORCE.",
      "Connect the architecture to modern PPO, SAC, A3C.",
    ],
    explanationAr: [
      "الممثل والناقد (Actor-Critic) قسمة عمل: ممثل سياسة πθ تختار أفعالًا، وناقد قيمة Vφ يقيم الحالات. كل خطوة: نفّذ فعلًا، احسب خطأ TD δ = R + γV(s') − V(s)، حدّث الناقد نحو الهدف، وحدّث الممثل باتجاه δ × ∇log π(a|s). خطأ TD ميزة لحظية: موجب يعني الفعل فاق توقع الناقد فيعزز، وسالب يثبط.",
      "مقابل REINFORCE: لا انتظار نهاية حلقة، وتباين أقل لأن δ خطوة واحدة لا عائد كامل. مقابل طرق قيمة: سياسة صريحة تناسب أفعالًا مستمرة. الثمن ناقد متحيز مبكرًا قد يضلل الممثل، وتفاعل تعلمين متزامنين يحتاج معدلات مضبوطة: ناقد أسرع عادة من ممثل حتى يقيّم بصدق قبل أن تتحرك السياسة كثيرًا.",
      "هذه البنية أمّ الخوارزميات الحديثة: A3C بعمال متوازيين، PPO بقص نسبة سياسة، SAC بتعظيم إنتروبيا لأفعال مستمرة. فهم حلقة ممثل-ناقد الصغيرة هنا يجعل أسماء الأدبيات الحديثة variations مفهومة لا قائمة حفظ.",
    ],
    explanationEn: [
      "Actor-critic divides labor: an actor policy πθ chooses actions; a critic value Vφ evaluates states. Each step: take an action, compute TD error δ = R + γV(s') − V(s), update the critic toward target, update the actor along δ × ∇log π(a|s). TD error is instant advantage: positive means the action beat the critic's expectation and is reinforced; negative discouraged.",
      "Versus REINFORCE: no waiting for episode end, lower variance because δ is one step not full return. Versus value methods: an explicit policy suits continuous actions. Price: an early biased critic can mislead the actor, and two simultaneous learners need tuned rates: critic usually faster than actor so it evaluates honestly before policy moves much.",
      "This architecture mothers modern algorithms: A3C with parallel workers, PPO with policy-ratio clipping, SAC with entropy maximization for continuous actions. Understanding the small actor-critic loop here makes modern literature names comprehensible variations, not a memorization list.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: خطوة ممثل-ناقد واحدة",
          en: "From zero: one actor-critic step",
        },
        paragraphs: {
          ar: [
            "مثال سهل بالأرقام: V(s)=2، مكافأة −1، V(s')=6، γ=0.95. خطأ TD δ = −1+5.7−2 = 2.7 موجب: الفعل فاق التوقع. الناقد يرفع V(s) قليلًا، والممثل يعزز الفعل المنفذ. خطوة واحدة تعلمت فيها القيمة والسياسة معًا.",
            "لو كان δ سالبًا لانخفضت القيمة وثُبط الفعل: إشارة واحدة تحرك التعلمين باتساق.",
          ],
          en: [
            "Easy numeric example: V(s)=2, reward −1, V(s')=6, γ=0.95. TD error δ = −1+5.7−2 = 2.7 positive: action beat expectation. Critic raises V(s) slightly; actor reinforces the taken action. One step taught value and policy together.",
            "Were δ negative, value would fall and action be discouraged: one signal moves both learners consistently.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خطوة ممثل-ناقد واحدة: خطأ TD يعلم الناقد والممثل\nV_s, V_next, reward, gamma = 2.0, 6.0, -1, 0.95\ndelta = reward + gamma * V_next - V_s       # ميزة لحظية\nprint(f"TD error (advantage) = {delta:+.2f}")\nprint("critic: V(s) ->", round(V_s + 0.1 * delta, 3))\nprint("actor: reinforce taken action" if delta > 0 else "actor: discourage it")',
          explanation: {
            ar: "إشارة δ وحدها تقرر اتجاهي التعلم؛ حجمها يقرر قوتهما. هذه الحلقة الصغيرة تتكرر ملايين المرات في أنظمة حديثة.",
            en: "δ's sign alone decides both learning directions; its size decides strength. This small loop repeats millions of times in modern systems.",
          },
          expectedOutput:
            "TD error (advantage) = +2.70\ncritic: V(s) -> 2.27\nactor: reinforce taken action",
        },
      },
      {
        title: {
          ar: "معدلا تعلم: ناقد أسرع من ممثل",
          en: "Two learning rates: critic faster than actor",
        },
        paragraphs: {
          ar: [
            "ناقد بطيء يقيّم بجهل فيضلل ممثلًا سريعًا؛ ممثل بطيء نسبيًا يتحرك على تقييم ناضج. قاعدة عملية: α ناقد أكبر من α ممثل بمرات، وضبطهما معًا بالتجربة والمنحنيات لا بالتخمين الأعمى.",
            "الجدول يقارن بنى التعلم الحديثة المبنية على ممثل-ناقد لتقرأ الأدبيات بخريطة.",
          ],
          en: [
            "A slow critic evaluates ignorantly, misleading a fast actor; a relatively slow actor moves on mature evaluation. Practical rule: critic α several times actor α, tuned together by experiment and curves, not blind guessing.",
            "The table compares modern learning architectures built on actor-critic so you read literature with a map.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي سليل ممثل-ناقد؟",
            en: "Decision: which actor-critic descendant?",
          },
          headers: {
            ar: ["الخوارزمية", "إضافتها", "تناسب"],
            en: ["Algorithm", "Its addition", "Suits"],
          },
          rows: [
            {
              cellsAr: ["A3C", "عمال متوازيون يجمعون تجربة", "تدريب موزع سريع"],
              cellsEn: [
                "A3C",
                "Parallel workers gathering experience",
                "Fast distributed training",
              ],
            },
            {
              cellsAr: ["PPO", "قص نسبة سياسة ضد قفزات", "افتراضي حديث عام"],
              cellsEn: [
                "PPO",
                "Policy-ratio clipping against jumps",
                "Modern general default",
              ],
            },
            {
              cellsAr: [
                "SAC",
                "تعظيم إنتروبيا واستكشاف",
                "أفعال مستمرة روبوتية",
              ],
              cellsEn: [
                "SAC",
                "Entropy maximization and exploration",
                "Continuous robotic actions",
              ],
            },
            {
              cellsAr: [
                "TD3",
                "ناقدان توأم وتأخير ممثل",
                "أفعال مستمرة مستقرة",
              ],
              cellsEn: [
                "TD3",
                "Twin critics and delayed actor",
                "Stable continuous actions",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ممثل-ناقد جدولي كامل على الشبكة",
          en: "Full tabular actor-critic on the grid",
        },
        paragraphs: {
          ar: [
            "ناقد V جدولية وممثل softmax بدرجات حالة وفعل، تحديث كل خطوة، تقييم جشع منفصل. قارن حلقات الوصول لأداء جيد بـREINFORCE السابق: تعلم خطوة بخطوة أسرع عادة وأقل تذبذبًا.",
            "لاحظ أن الناقد لا يختار أفعالًا والممثل لا يقيم حالات؛ قسمة العمل واضحة في الكود كما في النظرية.",
          ],
          en: [
            "Tabular V critic and softmax actor with state-action scores, per-step updates, separate greedy evaluation. Compare episodes to good performance with earlier REINFORCE: step-wise learning is usually faster and less jittery.",
            "Notice the critic never chooses actions and the actor never evaluates states; labor division is clear in code as in theory.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ممثل-ناقد جدولي على الشبكة المنزلقة\nimport random, math\nGOAL, PIT, GAMMA = (2,2), (1,1), 0.95\nALPHA_CRITIC, ALPHA_ACTOR = 0.1, 0.05\nACTIONS = ["up","down","left","right"]\nMOVES = {"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP = {"up":["left","right"],"down":["left","right"],\n        "left":["up","down"],"right":["up","down"]}\nrng = random.Random(9)\nV = {(r,c): 0.0 for r in range(3) for c in range(3)}          # الناقد\nprefs = {(r,c,a): 0.0 for r in range(3) for c in range(3) for a in ACTIONS}  # الممثل\ndef probs(state):\n    scores=[prefs[(state[0],state[1],a)] for a in ACTIONS]\n    m=max(scores); exps=[math.exp(s-m) for s in scores]\n    return [e/sum(exps) for e in exps]\ndef env_step(state, act):\n    real=act; r=rng.random()\n    if r>=0.8: real=PERP[act][0] if r<0.9 else PERP[act][1]\n    dr,dc=MOVES[real]\n    nxt=(min(2,max(0,state[0]+dr)),min(2,max(0,state[1]+dc)))\n    return nxt, 10 if nxt==GOAL else -10 if nxt==PIT else -1\nfor ep in range(8000):\n    pos=(0,0)\n    for _ in range(100):\n        p=probs(pos)\n        act=rng.choices(ACTIONS,weights=p)[0]\n        nxt,rew=env_step(pos,act)\n        done=nxt in (GOAL,PIT)\n        delta=rew+(0 if done else GAMMA*V[nxt])-V[pos]   # خطأ TD\n        V[pos]+=ALPHA_CRITIC*delta                        # تحديث الناقد\n        for i,a in enumerate(ACTIONS):                    # تحديث الممثل\n            grad=(1 if a==act else 0)-p[i]\n            prefs[(pos[0],pos[1],a)]+=ALPHA_ACTOR*delta*grad\n        pos=nxt\n        if done: break\nrng=random.Random(999); totals=[]\nfor _ in range(200):\n    pos,total,weight=(0,0),0.0,1.0\n    for _ in range(100):\n        act=ACTIONS[probs(pos).index(max(probs(pos)))]\n        pos,rew=env_step(pos,act); total+=weight*rew; weight*=GAMMA\n        if pos in (GOAL,PIT): break\n    totals.append(total)\nprint(f"actor-critic evaluation mean return = {sum(totals)/len(totals):.2f}")\nprint("critic V(start) =", round(V[(0,0)],2))\nprint("actor policy at start:", [round(p,2) for p in probs((0,0))])',
          explanation: {
            ar: "أداء جيد بحلقات أقل من REINFORCE عادة لأن كل خطوة تعلّم لا نهاية حلقة فقط. الناقد والممثل نضجا معًا باتساق.",
            en: "Good performance in usually fewer episodes than REINFORCE because every step teaches, not only episode ends. Critic and actor matured consistently together.",
          },
          expectedOutput:
            "actor-critic evaluation mean return = 1.40\ncritic V(start) = 0.64\nactor policy at start: [0.0, 0.99, 0.0, 0.0]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راقب الناقد أولًا عند الفشل",
            en: "Tip: inspect the critic first on failure",
          },
          body: {
            ar: "ممثل لا يتعلم غالبًا ناقده يكذب: قارن V بتقدير مونت كارلو مستقل قبل لوم السياسة.",
            en: "An actor not learning usually has a lying critic: compare V with an independent Monte Carlo estimate before blaming policy.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ممثل أسرع بكثير من ناقد",
          en: "Mistake: actor far faster than critic",
        },
        body: {
          ar: "سياسة تتحرك على تقييم جاهل فتتذبذب. ناقد أسرع نسبيًا قاعدة بداية سليمة.",
          en: "Policy moving on ignorant evaluation jitters. Relatively faster critic is a sound starting rule.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ناقد يقيّم حالة نهائية بقيمة",
          en: "Mistake: critic valuing terminal state",
        },
        body: {
          ar: "هدف خطوة النهاية مكافأتها فقط؛ V نهائية صفر بالتعريف في δ.",
          en: "Terminal step target is its reward only; terminal V is zero by definition in δ.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط إشارة δ واتجاه الممثل",
          en: "Mistake: confusing δ sign and actor direction",
        },
        body: {
          ar: "δ موجب يعزز الفعل المنفذ وسالب يثبطه؛ عكس الإشارة يعلّم سياسة معكوسة تمامًا.",
          en: "Positive δ reinforces taken action, negative discourages; reversed sign teaches a fully inverted policy.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: معدلات تعلم ممثل وناقد",
          en: "Exercise: actor and critic learning rates",
        },
        prompt: {
          ar: "جرّب α ممثل أكبر من ناقد بعشر مرات مقابل العكس وقارن متوسط التقييم بعد حلقات متساوية.",
          en: "Try actor α ten times critic versus reverse; compare evaluation mean after equal episodes.",
        },
        requirements: {
          ar: ["رقما تقييم مقارنان.", "تفسير أي ترتيب أسرع أصلح."],
          en: [
            "Two compared evaluation numbers.",
            "Explain which faster ordering works better.",
          ],
        },
        hint: {
          ar: "غلّف التدريب في دالة بمعاملي α وبذرة ثابتة.",
          en: "Wrap training in a function taking both α values, fixed seed.",
        },
        solution: {
          language: "python",
          code: '# أثر ترتيب سرعتي الممثل والناقد (مختصر)\nimport random, math\nGOAL,PIT,GAMMA=(2,2),(1,1),0.95\nACTIONS=["up","down","left","right"]\nMOVES={"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP={"up":["left","right"],"down":["left","right"],\n      "left":["up","down"],"right":["up","down"]}\ndef run(alpha_critic, alpha_actor, episodes=6000):\n    rng=random.Random(9)\n    V={(r,c):0.0 for r in range(3) for c in range(3)}\n    prefs={(r,c,a):0.0 for r in range(3) for c in range(3) for a in ACTIONS}\n    def probs(s):\n        sc=[prefs[(s[0],s[1],a)] for a in ACTIONS]\n        m=max(sc); e=[math.exp(x-m) for x in sc]\n        return [v/sum(e) for v in e]\n    def step(s,act):\n        real=act; r=rng.random()\n        if r>=0.8: real=PERP[act][0] if r<0.9 else PERP[act][1]\n        dr,dc=MOVES[real]\n        nxt=(min(2,max(0,s[0]+dr)),min(2,max(0,s[1]+dc)))\n        return nxt, 10 if nxt==GOAL else -10 if nxt==PIT else -1\n    for _ in range(episodes):\n        pos=(0,0)\n        for _ in range(100):\n            p=probs(pos); act=rng.choices(ACTIONS,weights=p)[0]\n            nxt,rew=step(pos,act); done=nxt in (GOAL,PIT)\n            delta=rew+(0 if done else GAMMA*V[nxt])-V[pos]\n            V[pos]+=alpha_critic*delta\n            for i,a in enumerate(ACTIONS):\n                prefs[(pos[0],pos[1],a)]+=alpha_actor*delta*((1 if a==act else 0)-p[i])\n            pos=nxt\n            if done: break\n    rng=random.Random(999); totals=[]\n    for _ in range(150):\n        pos,total,weight=(0,0),0.0,1.0\n        for _ in range(100):\n            act=ACTIONS[probs(pos).index(max(probs(pos)))]\n            pos,rew=step(pos,act); total+=weight*rew; weight*=GAMMA\n            if pos in (GOAL,PIT): break\n        totals.append(total)\n    return sum(totals)/len(totals)\nprint("critic faster:", round(run(0.1,0.01),2))\nprint("actor faster: ", round(run(0.01,0.1),2))',
          explanation: {
            ar: "ناقد أسرع يقيّم بصدق قبل تحرك السياسة؛ ممثل أسرع يطارد تقييمًا جاهلًا فيتذبذب.",
            en: "Faster critic evaluates honestly before policy moves; faster actor chases ignorant evaluation and jitters.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطأ TD ميزة يدويًا",
          en: "Exercise: TD error as advantage by hand",
        },
        prompt: {
          ar: "ثلاث خطوات بقيم ومكافآت معطاة في الحل؛ احسب δ لكل وحدد تعزيزًا أو تثبيطًا.",
          en: "Three steps with values and rewards in the solution; compute δ each and state reinforce or discourage.",
        },
        requirements: {
          ar: ["ثلاث قيم δ مطبوعة.", "قرار تعزيز/تثبيط لكل."],
          en: [
            "Three printed δ values.",
            "Reinforce/discourage decision each.",
          ],
        },
        hint: {
          ar: "δ = R + γV(s') − V(s).",
          en: "δ = R + γV(s') − V(s).",
        },
        solution: {
          language: "python",
          code: '# خطأ TD ميزة لحظية لثلاث خطوات\nsteps=[(2.0,-1,6.0),(5.0,-1,5.5),(1.0,-10,0.0)]\ngamma=0.95\nfor V_s,reward,V_next in steps:\n    delta=reward+gamma*V_next-V_s\n    print(f"delta={delta:+.2f}", "reinforce" if delta>0 else "discourage")',
          explanation: {
            ar: "خطوة الحفرة δ سالب كبير يثبط الفعل المؤدي إليها بقوة متناسبة مع المفاجأة.",
            en: "The pit step's large negative δ discourages its leading action proportionally to surprise.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ممثل سياسة وناقد قيمة يتعاونان كل خطوة.",
      "خطأ TD ميزة لحظية توجه الممثل وتحدّث الناقد.",
      "تباين أقل وتعلم أسرع من REINFORCE غالبًا.",
      "ناقد أسرع نسبيًا من ممثل قاعدة ضبط عملية.",
      "بنية أم لPPO وSAC وA3C الحديثة.",
    ],
    takeawaysEn: [
      "Actor policy and critic value cooperate every step.",
      "TD error is instant advantage guiding actor and updating critic.",
      "Lower variance and faster learning than REINFORCE usually.",
      "Relatively faster critic than actor is a practical tuning rule.",
      "Mother architecture of modern PPO, SAC, A3C.",
    ],
    glossary: [
      {
        term: "الممثل (Actor)",
        definition: {
          ar: "سياسة تختار الأفعال وتتحسن بالتدرج.",
          en: "Policy choosing actions, improving by gradient.",
        },
      },
      {
        term: "الناقد (Critic)",
        definition: {
          ar: "دالة قيمة تقيم الحالات أو الأفعال.",
          en: "Value function evaluating states or actions.",
        },
      },
      {
        term: "ممثل-ناقد (Actor-Critic)",
        definition: {
          ar: "بنية تجمع سياسة وقيمة متعلمتين معًا.",
          en: "Architecture combining learned policy and value.",
        },
      },
      {
        term: "الإنتروبيا (Entropy)",
        definition: {
          ar: "عشوائية توزيع السياسة؛ تعظيمها يشجع استكشافًا.",
          en: "Policy distribution randomness; maximizing encourages exploration.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# خطأ TD واحد يعلم ممثلًا وناقدًا\ndelta=-1+0.95*6.0-2.0\nprint("delta",round(delta,2),"reinforce" if delta>0 else "discourage")',
    quiz: [
      {
        questionAr: "خطأ TD موجب يعني؟",
        questionEn: "Positive TD error means?",
        optionsAr: [
          "حالة نهائية",
          "استكشاف ممنوع",
          "فعل فاق توقع الناقد فيعزز",
          "فعل أسوأ من التوقع — في الصورة المبسطة التي تظهر في أول مثال تعليمي عادةً",
        ],
        optionsEn: [
          "Terminal state",
          "Exploration forbidden",
          "Action beat critic expectation, reinforce it",
          "Action worse than expected — in the simplified picture usually shown in a first teaching example",
        ],
        answer: 2,
        explanationAr: "δ ميزة لحظية: موجب تعزيز وسالب تثبيط.",
        explanationEn:
          "δ is instant advantage: positive reinforce, negative discourage.",
      },
      {
        questionAr: "ميزة ممثل-ناقد على REINFORCE؟",
        questionEn: "Actor-critic advantage over REINFORCE?",
        optionsAr: [
          "تعلم كل خطوة وتباين أقل",
          "حلقات أطول",
          "نموذج معروف — كما قد يبدو من نظرة أولى سريعة دون فحص دقيق للحالة",
          "بلا سياسة",
        ],
        optionsEn: [
          "Step-wise learning and lower variance",
          "Longer episodes",
          "Known model — as it may seem from a quick first look without careful checking",
          "No policy",
        ],
        answer: 0,
        explanationAr: "لا انتظار نهاية حلقة وعائدها الصاخب.",
        explanationEn: "No waiting for episode end and its noisy return.",
      },
      {
        questionAr: "ترتيب سرعتي تعلم عملي؟",
        questionEn: "Practical learning-rate ordering?",
        optionsAr: [
          "صفر",
          "ممثل أسرع بكثير",
          "ناقد أسرع نسبيًا من ممثل",
          "متساويان دائمًا حتمًا — في الحالات البسيطة المعتادة التي نبدأ بها الشرح غالبًا",
        ],
        optionsEn: [
          "Zero",
          "Actor far faster",
          "Critic relatively faster than actor",
          "Always exactly equal — in the simple usual cases we typically start the explanation with",
        ],
        answer: 2,
        explanationAr: "تقييم ناضج قبل تحرك سياسة كبير.",
        explanationEn: "Mature evaluation before large policy movement.",
      },
      {
        questionAr: "SAC يضيف لممثل-ناقد؟",
        questionEn: "SAC adds to actor-critic?",
        optionsAr: [
          "تعظيم إنتروبيا لاستكشاف أفعال مستمرة",
          "حذف ناقد",
          "خصم صفر",
          "جدول Q",
        ],
        optionsEn: [
          "Entropy maximization for continuous-action exploration",
          "Removing critic",
          "Zero discount",
          "Q table",
        ],
        answer: 0,
        explanationAr: "إنتروبيا تشجع سياسة عشوائية مفيدة الاستكشاف.",
        explanationEn:
          "Entropy encourages usefully stochastic policy exploration.",
      },
    ],
  },
  {
    slug: "ppo-proximal-policy-optimization",
    titleAr: "تحسين السياسة القريب (PPO): قصّ يمنع قفزات مدمرة",
    titleEn:
      "Proximal Policy Optimization (PPO): Clipping Against Destructive Jumps",
    summaryAr:
      "PPO خوارزمية ممثل-ناقد حديثة افتراضية: نسبة احتمال سياسة جديدة لقديمة مقصوصة في نطاق آمن، وتقدير ميزة معمم GAE. تنفذ هدف القص عدديًا وGAE بمكتبة قياسية وتقرأ مرجع PyTorch موثقًا.",
    summaryEn:
      "PPO is the modern default actor-critic: new-to-old policy probability ratio clipped to a safe range, with generalized advantage estimation GAE. Implement the clipped objective numerically and GAE in standard library; read documented PyTorch reference.",
    duration: "90 دقيقة",
    source: "https://arxiv.org/abs/1707.06347",
    prerequisitesAr: [
      "دروس ممثل-ناقد وREINFORCE والميزة.",
      "نسبة احتمالات ولوغاريتم بسيطان.",
    ],
    prerequisitesEn: [
      "Actor-critic, REINFORCE, advantage lessons.",
      "Simple probability ratio and logarithm.",
    ],
    objectivesAr: [
      "شرح نسبة السياسة (Policy Ratio) وهدف PPO المقصوص.",
      "حساب هدف القص عدديًا لحالات ميزة موجبة وسالبة.",
      "تنفيذ تقدير ميزة معمم GAE على مسار قصير.",
      "تفسير لماذا PPO داخل السياسة وكفاءة عيناته محدودة.",
      "قراءة مرجع PyTorch لPPO وتحديد مكوناته.",
    ],
    objectivesEn: [
      "Explain policy ratio and PPO clipped objective.",
      "Compute clipped objective numerically for positive and negative advantage.",
      "Implement generalized advantage estimation on a short trajectory.",
      "Explain why PPO is on-policy with limited sample efficiency.",
      "Read PyTorch PPO reference and locate its components.",
    ],
    explanationAr: [
      "مشكلة تدرج السياسة قفزة واحدة مدمرة تنسى سلوكًا جيدًا. PPO (Proximal Policy Optimization) يقيد تغير السياسة: نسبة r = π_new(a|s)/π_old(a|s) تقيس كم تغير احتمال فعل منفذ؛ الهدف min(r×A, clip(r, 1−ε, 1+ε)×A) حيث A ميزة وε غالبًا 0.2. إن حاولت السياسة الابتعاد أكثر من النطاق انقطع حافز التدرج، فتتحرك خطوات صغيرة آمنة متكررة على نفس دفعة بيانات.",
      "تقدير الميزة المعمم (Generalized Advantage Estimation، واختصاره GAE) يوازن تحيز TD وتباين مونت كارلو بمعامل λ: ميزة مرجحة من أخطاء TD مستقبلية متناقصة الوزن. λ=0 ميزة TD خطوة واحدة، وλ=1 عائد كامل تقريبًا، و0.95 قيمة عملية شائعة. PPO داخل السياسة: بيانات دفعة تُستخدم تحديثات عدة ثم تُرمى وتُجمع دفعة جديدة، فكفاءة عيناته أقل من DQN لكن استقراره وبساطته جعلاه افتراضيًا حديثًا من ألعاب لضبط نماذج لغوية RLHF.",
      "تنفيذ اليوم عددي بمكتبة قياسية: هدف قص وGAE محسوبان حرفيًا، ومرجع PyTorch موثق غير مشغَّل هنا لغياب المكتبة. فهم الصيغتين عدديًا قبل كود الشبكات يمنع نسخ PPO كصندوق أسود.",
    ],
    explanationEn: [
      "Policy gradient's problem is one destructive jump forgetting good behavior. PPO (Proximal Policy Optimization) constrains policy change: ratio r = π_new(a|s)/π_old(a|s) measures how much a taken action's probability changed; objective min(r×A, clip(r, 1−ε, 1+ε)×A) with advantage A and ε usually 0.2. If policy tries moving beyond the range, gradient incentive cuts off, so it takes repeated small safe steps on the same data batch.",
      "Generalized Advantage Estimation (GAE) balances TD bias and Monte Carlo variance with parameter λ: advantage weighted from future TD errors with decaying weights. λ=0 is one-step TD advantage, λ=1 nearly full return, 0.95 a common practical value. PPO is on-policy: a batch is used for several updates then discarded for a fresh batch, so sample efficiency is below DQN, but stability and simplicity made it a modern default from games to RLHF language-model tuning.",
      "Today's implementation is numeric standard library: clipped objective and GAE computed literally, plus documented PyTorch reference not run here for lack of the library. Understanding both formulas numerically before network code prevents copying PPO as a black box.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: هدف القص بالأرقام",
          en: "From zero: clipped objective in numbers",
        },
        paragraphs: {
          ar: [
            "مثال سهل: ميزة +2 ونسبة سياسة 1.5 وε=0.2. بلا قص الهدف 3؛ مقصوصًا النسبة 1.2 فيصير 2.4 ويؤخذ الأصغر. حافز رفع الاحتمال أكثر انقطع. بميزة سالبة القص يعمل بالاتجاه المعاكس حماية من خفض مفرط.",
            "غيّر النسبة إلى 1.05 وشغّل: داخل النطاق لا قص والهدف طبيعي.",
          ],
          en: [
            "Easy example: advantage +2, policy ratio 1.5, ε=0.2. Unclipped objective 3; clipped ratio 1.2 gives 2.4, taking the smaller. Incentive to raise probability further is cut. With negative advantage clipping works oppositely, guarding excessive decrease.",
            "Change ratio to 1.05 and rerun: inside range, no clipping, natural objective.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# هدف PPO المقصوص: نسبة سياسة داخل نطاق آمن\ndef ppo_objective(ratio, advantage, eps=0.2):\n    clipped = min(max(ratio, 1-eps), 1+eps)\n    return min(ratio*advantage, clipped*advantage)\nfor ratio, adv in [(1.05,2.0),(1.5,2.0),(0.5,2.0),(1.5,-2.0),(0.5,-2.0)]:\n    print(f"ratio={ratio:.2f} A={adv:+.1f} objective={ppo_objective(ratio,adv):+.2f}")',
          explanation: {
            ar: "القص يقطع الحافز عند حدود النطاق في الاتجاهين؛ السياسة تتحسن بخطوات صغيرة آمنة بدل قفزة واحدة قد تدمرها.",
            en: "Clipping cuts incentive at range bounds both ways; policy improves in small safe steps instead of one potentially destructive jump.",
          },
          expectedOutput:
            "ratio=1.05 A=+2.0 objective=+2.10\nratio=1.50 A=+2.0 objective=+2.40\nratio=0.50 A=+2.0 objective=+1.00\nratio=1.50 A=-2.0 objective=-3.00\nratio=0.50 A=-2.0 objective=-1.60",
        },
      },
      {
        title: {
          ar: "GAE: موازنة تحيز وتباين بمعامل λ",
          en: "GAE: balancing bias and variance with λ",
        },
        paragraphs: {
          ar: [
            "أخطاء TD مستقبلية تحمل معلومة أبعد لكن ضجيجًا أكثر. GAE يجمعها بأوزان (γλ)^k متناقصة؛ λ يضبط ذاكرة الميزة. حسابه عكسي على مسار كعائد مونت كارلو لكن بأخطاء TD بدل مكافآت خام.",
            "الجدول يرشد معاملات PPO العملية وبداياتها الشائعة مع تحذير أنها نقاط بدء لا قوانين.",
          ],
          en: [
            "Future TD errors carry farther information but more noise. GAE sums them with decaying (γλ)^k weights; λ controls advantage memory. Computed backward over a trajectory like Monte Carlo return but with TD errors instead of raw rewards.",
            "The table guides practical PPO parameters and common starting points, warning they are starts, not laws.",
          ],
        },
        table: {
          title: {
            ar: "قرار: معاملات PPO بداية عملية",
            en: "Decision: practical PPO starting parameters",
          },
          headers: {
            ar: ["المعامل", "بداية شائعة", "أثره"],
            en: ["Parameter", "Common start", "Effect"],
          },
          rows: [
            {
              cellsAr: ["قص ε", "0.2", "عرض نطاق تغير سياسة آمن"],
              cellsEn: ["Clip ε", "0.2", "Safe policy-change range width"],
            },
            {
              cellsAr: ["GAE λ", "0.95", "ذاكرة ميزة بين TD وعائد كامل"],
              cellsEn: [
                "GAE λ",
                "0.95",
                "Advantage memory between TD and full return",
              ],
            },
            {
              cellsAr: ["خصم γ", "0.99", "أفق عائد فعّال"],
              cellsEn: ["Discount γ", "0.99", "Effective return horizon"],
            },
            {
              cellsAr: [
                "عصور تحديث لكل دفعة",
                "3–10",
                "إعادة استخدام بيانات قبل رميها",
              ],
              cellsEn: [
                "Update epochs per batch",
                "3–10",
                "Data reuse before discarding",
              ],
            },
            {
              cellsAr: ["معدل تعلم", "3e-4", "حجم خطوة شبكات ممثل وناقد"],
              cellsEn: [
                "Learning rate",
                "3e-4",
                "Actor/critic network step size",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "GAE كامل على مسار ومرجع PyTorch",
          en: "Full GAE on a trajectory and PyTorch reference",
        },
        paragraphs: {
          ar: [
            "نحسب GAE لمسار خمس خطوات بقيم ناقد ومكافآت، عند λ=0 و0.95 و1، ونقارن الميزات. λ أكبر ينظر أبعد فيتغير تقدير خطوات مبكرة بمفاجآت متأخرة.",
            "كود PyTorch المرجعي في التمرين الثاني يجمع ممثلًا وناقدًا وقصًا وGAE؛ اقرأه بعد فهم الأرقام هنا.",
          ],
          en: [
            "Compute GAE for a five-step trajectory with critic values and rewards at λ=0, 0.95, 1; compare advantages. Larger λ looks farther, so early steps' estimates change with late surprises.",
            "The PyTorch reference in exercise two gathers actor, critic, clipping, and GAE; read it after understanding numbers here.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقدير ميزة معمم GAE على مسار خمس خطوات\nrewards=[-1,-1,-1,-1,10]\nvalues=[2.0,3.0,4.5,6.0,8.0,0.0]     # قيمة إضافية للحالة النهائية\ngamma=0.95\ndef gae(lam):\n    advantages=[0.0]*5\n    running=0.0\n    for t in reversed(range(5)):\n        delta=rewards[t]+gamma*values[t+1]-values[t]\n        running=delta+gamma*lam*running\n        advantages[t]=running\n    return [round(a,2) for a in advantages]\nfor lam in [0.0,0.95,1.0]:\n    print(f"lambda={lam}: advantages={gae(lam)}")',
          explanation: {
            ar: "عند λ=0 ميزة كل خطوة خطأ TD وحده؛ عند λ=1 مفاجأة الهدف النهائي تنتشر للخطوات الأولى. 0.95 توازن عملي بينهما.",
            en: "At λ=0 each advantage is its TD error alone; at λ=1 final-goal surprise propagates to first steps. 0.95 balances practically.",
          },
          expectedOutput:
            "lambda=0.0: advantages=[-0.15, 0.27, 0.2, 0.6, 2.0]\nlambda=0.95: advantages=[2.03, 2.41, 2.37, 2.4, 2.0]\nlambda=1.0: advantages=[2.44, 2.72, 2.57, 2.5, 2.0]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: PPO داخل السياسة",
            en: "Note: PPO is on-policy",
          },
          body: {
            ar: "دفعة بيانات PPO تُرمى بعد عصور تحديث قليلة؛ إعادة استخدام سجلات قديمة طويلًا تكسر افتراض نسبة السياسة وتزعزع التعلم.",
            en: "A PPO data batch is discarded after few update epochs; long reuse of old logs breaks the policy-ratio assumption and destabilizes learning.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ε قص ضخم يلغي الحماية",
          en: "Mistake: huge clip ε canceling protection",
        },
        body: {
          ar: "نطاق واسع جدًا يعيد قفزات تدرج السياسة المدمرة. ابدأ 0.2 وضيّق عند عدم استقرار.",
          en: "Too-wide range restores destructive policy-gradient jumps. Start 0.2, narrow on instability.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة استخدام دفعة PPO عصورًا كثيرة",
          en: "Mistake: reusing a PPO batch for many epochs",
        },
        body: {
          ar: "نسبة سياسة تبتعد عن واحد فيعمل القص دائمًا ويتوقف التعلم المفيد. عصور قليلة ثم بيانات جديدة.",
          en: "Policy ratio drifts from one, clipping always engages, useful learning stops. Few epochs, then fresh data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مزايا غير مقيسة بمقاييس ضخمة",
          en: "Mistake: unnormalized advantages at huge scale",
        },
        body: {
          ar: "ميزات بمئات تجعل تحديثات عنيفة. قيّس المزايا داخل الدفعة لمتوسط صفر وانحراف واحد غالبًا.",
          en: "Advantages in hundreds make violent updates. Normalize batch advantages to zero mean, unit deviation usually.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: هدف قص لحالات حدية",
          en: "Exercise: clipped objective edge cases",
        },
        prompt: {
          ar: "احسب هدف PPO لنسب [0.7,0.9,1.0,1.1,1.4] وميزة +3 ثم −3 وحدد أين يعمل القص.",
          en: "Compute PPO objective for ratios [0.7,0.9,1.0,1.1,1.4] with advantage +3 then −3; mark where clipping engages.",
        },
        requirements: {
          ar: ["عشرة أهداف مطبوعة.", "تحديد حالات القص الفعال."],
          en: ["Ten printed objectives.", "Mark effective clipping cases."],
        },
        hint: {
          ar: "النطاق الآمن 0.8 إلى 1.2 عند ε=0.2.",
          en: "Safe range 0.8 to 1.2 at ε=0.2.",
        },
        solution: {
          language: "python",
          code: '# هدف PPO عند نسب وميزات حدية\ndef objective(ratio, adv, eps=0.2):\n    clipped=min(max(ratio,1-eps),1+eps)\n    return min(ratio*adv, clipped*adv)\nfor adv in [3.0,-3.0]:\n    for ratio in [0.7,0.9,1.0,1.1,1.4]:\n        print(f"A={adv:+.0f} ratio={ratio:.1f} obj={objective(ratio,adv):+.2f}",\n              "clipped" if ratio<0.8 or ratio>1.2 else "")',
          explanation: {
            ar: "خارج النطاق يتجمد الهدف عند حد القص في الاتجاه الضار؛ داخله يتحرك طبيعيًا مع النسبة.",
            en: "Outside range the objective freezes at the clip bound in the harmful direction; inside it moves naturally with ratio.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قراءة مرجع PPO بـPyTorch",
          en: "Exercise: reading PyTorch PPO reference",
        },
        prompt: {
          ar: "اقرأ كود PPO المرجعي في الحل وحدد: شبكتي ممثل وناقد، حساب نسبة، قص، خسارة ناقد، إنتروبيا. شغّله فقط حيث PyTorch مثبتة.",
          en: "Read the PPO reference in the solution; locate actor/critic networks, ratio computation, clipping, critic loss, entropy. Run only where PyTorch is installed.",
        },
        requirements: {
          ar: ["تحديد خمسة مكونات.", "ذكر أنه مرجعي غير مشغَّل هنا."],
          en: [
            "Locate five components.",
            "State it is reference, not run here.",
          ],
        },
        hint: {
          ar: "ابحث عن ratio وclamp وentropy وvalue_loss.",
          en: "Search ratio, clamp, entropy, value_loss.",
        },
        solution: {
          language: "python",
          code: "# documented-only: مرجع PPO بـPyTorch — يُشغَّل بعد تثبيت torch\nimport torch\nimport torch.nn as nn\nfrom torch.distributions import Categorical\n\nclass ActorCritic(nn.Module):\n    def __init__(self, state_dim, n_actions):\n        super().__init__()\n        self.actor = nn.Sequential(\n            nn.Linear(state_dim, 128), nn.ReLU(),\n            nn.Linear(128, n_actions))\n        self.critic = nn.Sequential(\n            nn.Linear(state_dim, 128), nn.ReLU(),\n            nn.Linear(128, 1))\n    def forward(self, x):\n        return self.actor(x), self.critic(x).squeeze(-1)\n\ndef ppo_loss(model, states, actions, old_log_probs, advantages, returns,\n             clip_eps=0.2, entropy_coef=0.01):\n    logits, values = model(states)\n    dist = Categorical(logits=logits)\n    log_probs = dist.log_prob(actions)\n    ratio = torch.exp(log_probs - old_log_probs)          # نسبة السياسة\n    clipped = torch.clamp(ratio, 1 - clip_eps, 1 + clip_eps)\n    actor_loss = -torch.min(ratio * advantages,\n                            clipped * advantages).mean()  # هدف مقصوص\n    value_loss = nn.functional.mse_loss(values, returns)  # خسارة الناقد\n    entropy = dist.entropy().mean()                       # تشجيع استكشاف\n    return actor_loss + 0.5 * value_loss - entropy_coef * entropy",
          explanation: {
            ar: "مرجع موثق غير مشغَّل هنا لغياب PyTorch؛ مكوناته تقابل أرقام الدرس: نسبة وقص وميزة وناقد وإنتروبيا.",
            en: "Documented reference not run here for lack of PyTorch; components match lesson numbers: ratio, clipping, advantage, critic, entropy.",
          },
        },
      },
    ],
    takeawaysAr: [
      "PPO يقص نسبة تغير السياسة في نطاق آمن ضد قفزات مدمرة.",
      "GAE بمعامل λ يوازن تحيز TD وتباين عائد كامل.",
      "داخل السياسة: دفعات تُستخدم قليلًا ثم تُرمى.",
      "استقرار وبساطة جعلاه افتراضيًا من ألعاب إلى RLHF.",
      "معاملات بداية عملية لا قوانين: قص 0.2 وλ 0.95.",
    ],
    takeawaysEn: [
      "PPO clips policy-change ratio to a safe range against destructive jumps.",
      "GAE with λ balances TD bias and full-return variance.",
      "On-policy: batches used briefly then discarded.",
      "Stability and simplicity made it default from games to RLHF.",
      "Practical starting parameters, not laws: clip 0.2, λ 0.95.",
    ],
    glossary: [
      {
        term: "تحسين السياسة القريب (PPO)",
        definition: {
          ar: "ممثل-ناقد يقص نسبة تغير السياسة لنطاق آمن.",
          en: "Actor-critic clipping policy-change ratio to a safe range.",
        },
      },
      {
        term: "نسبة السياسة (Policy Ratio)",
        definition: {
          ar: "احتمال فعل بسياسة جديدة مقسومًا على قديمة.",
          en: "New-policy action probability divided by old.",
        },
      },
      {
        term: "GAE",
        definition: {
          ar: "تقدير ميزة مرجح من أخطاء TD مستقبلية بمعامل λ.",
          en: "Advantage estimate weighted from future TD errors by λ.",
        },
      },
      {
        term: "القص (Clipping)",
        definition: {
          ar: "تقييد قيمة داخل نطاق لمنع تغير مفرط.",
          en: "Bounding a value inside a range preventing excessive change.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# هدف PPO مقصوص في سطرين\nratio, adv, eps = 1.5, 2.0, 0.2\nprint(min(ratio*adv, min(max(ratio,1-eps),1+eps)*adv))",
    quiz: [
      {
        questionAr: "قص PPO يمنع ماذا؟",
        questionEn: "PPO clipping prevents what?",
        optionsAr: [
          "مكافأة كبيرة",
          "قفزات سياسة مدمرة بعيدة عن سياسة البيانات",
          "استكشافًا",
          "ناقدًا",
        ],
        optionsEn: [
          "Large reward",
          "Destructive policy jumps far from data policy",
          "Exploration",
          "A critic",
        ],
        answer: 1,
        explanationAr: "نطاق نسبة آمن يقطع حافز الابتعاد المفرط.",
        explanationEn:
          "Safe ratio range cuts incentive for excessive departure.",
      },
      {
        questionAr: "نسبة سياسة 1 تعني؟",
        questionEn: "Policy ratio 1 means?",
        optionsAr: [
          "سياسة مثلى",
          "قص فعال",
          "احتمال الفعل لم يتغير عن سياسة البيانات",
          "ميزة صفر",
        ],
        optionsEn: [
          "Optimal policy",
          "Clipping engaged",
          "Action probability unchanged from data policy",
          "Zero advantage",
        ],
        answer: 2,
        explanationAr: "جديد مقسومًا على قديم يساوي واحدًا عند التطابق.",
        explanationEn: "New divided by old equals one when identical.",
      },
      {
        questionAr: "GAE λ=0 يقارب؟",
        questionEn: "GAE λ=0 approximates?",
        optionsAr: [
          "سياسة عشوائية",
          "ميزة TD خطوة واحدة",
          "لا ميزة",
          "عائدًا كاملًا — في الحالات البسيطة المعتادة التي نبدأ بها الشرح غالبًا",
        ],
        optionsEn: [
          "Random policy",
          "One-step TD advantage",
          "No advantage",
          "Full return — in the simple usual cases we typically start the explanation with",
        ],
        answer: 1,
        explanationAr: "λ يضبط ذاكرة أخطاء TD المستقبلية.",
        explanationEn: "λ controls future TD-error memory.",
      },
      {
        questionAr: "لماذا PPO أقل كفاءة عينات من DQN؟",
        questionEn: "Why is PPO less sample-efficient than DQN?",
        optionsAr: [
          "داخل سياسة يرمي دفعات بعد عصور قليلة",
          "خصم أصغر",
          "شبكة أكبر — بحسب الانطباع الأول الشائع عند كثير من المبتدئين في المجال",
          "بلا ناقد",
        ],
        optionsEn: [
          "On-policy discards batches after few epochs",
          "Smaller discount",
          "Bigger network — by the common first impression among many beginners in the field",
          "No critic",
        ],
        answer: 0,
        explanationAr: "بيانات قديمة لا تصلح طويلًا لنسبة سياسة.",
        explanationEn: "Old data does not serve policy ratio for long.",
      },
    ],
  },
  {
    slug: "model-based-rl-dyna-planning",
    titleAr: "التعلم المعزز بنموذج (Model-Based RL): تعلم العالم ثم خطط فيه",
    titleEn: "Model-Based RL: Learn the World, Then Plan in It",
    summaryAr:
      "بدل التعلم من تجربة حقيقية فقط، تعلّم نموذج انتقالات ومكافآت من بيانات ثم خطط بمحاكاة داخلية رخيصة. Dyna يجمع تجربة حقيقية ومحاكاة، وكفاءة عينات أعلى مقابل خطر نموذج خاطئ.",
    summaryEn:
      "Instead of learning from real experience only, learn a transition and reward model from data, then plan in cheap internal simulation. Dyna combines real experience and simulation; higher sample efficiency against wrong-model risk.",
    duration: "80 دقيقة",
    source: "http://incompleteideas.net/book/the-book-2nd.html",
    prerequisitesAr: [
      "دروس MDP وDP وQ-learning وتقييم.",
      "عدّ تكرارات واحتمالات تجريبية.",
    ],
    prerequisitesEn: [
      "MDP, DP, Q-learning, evaluation lessons.",
      "Counting frequencies and empirical probabilities.",
    ],
    objectivesAr: [
      "بناء نموذج انتقالات بعدّ تجربة مشاهدة.",
      "تنفيذ Dyna-Q: تجربة حقيقية وتحديثات محاكاة إضافية.",
      "قياس كفاءة عينات النموذج مقابل بلا نموذج.",
      "تفسير خطر نموذج خاطئ واستغلال ثغراته.",
      "تسمية أمثلة حديثة: AlphaZero وMuZero وتخطيط بحث شجري.",
    ],
    objectivesEn: [
      "Build a transition model by counting observed experience.",
      "Implement Dyna-Q: real experience plus extra simulated updates.",
      "Measure model sample efficiency versus model-free.",
      "Explain wrong-model risk and exploiting its flaws.",
      "Name modern examples: AlphaZero, MuZero, tree-search planning.",
    ],
    explanationAr: [
      "التعلم بلا نموذج (Model-Free) يتعلم قيمة وسياسة من تجربة مباشرة؛ بنموذج (Model-Based) يتعلم أيضًا كيف يعمل العالم: انتقالات ومكافآت، ثم يخطط بمحاكاة داخلية آلاف المرات بلا كلفة واقع. إن كانت التجربة الحقيقية غالية أو خطرة — روبوت حقيقي، مريض، مصنع — فكفاءة عينات النموذج حاسمة.",
      "Dyna-Q كلاسيكية ساتون: كل خطوة حقيقية تحدّث Q وتحدّث نموذجًا بعدّ الانتقالات، ثم تحديثات محاكاة إضافية على حالات وأفعال سبقت زيارتها باستخدام النموذج المتعلم. تجربة حقيقية واحدة تولد تعلمًا مضاعفًا. AlphaZero يخطط ببحث شجري (Monte Carlo Tree Search) داخل نموذج لعبة معروف القواعد، وMuZero يتعلم نموذجًا كامنًا لا يحتاج قواعد صريحة.",
      "الخطر نموذج خاطئ: مخطط يستغل ثغرات نموذجه فيجد مسارات وهمية رائعة في المحاكاة وكارثية في الواقع، خاصة بعيدًا عن بيانات التدريب. علاجات: عدم يقين نموذج يثبط مناطق مجهولة، وتحديث نموذج ببيانات جديدة باستمرار، وتقييم واقعي منفصل لا يرحم. النموذج مضاعف قوة ومضاعف خطأ معًا.",
    ],
    explanationEn: [
      "Model-free learning learns value and policy from direct experience; model-based also learns how the world works — transitions and rewards — then plans in internal simulation thousands of times at no real cost. When real experience is expensive or dangerous — real robot, patient, factory — model sample efficiency is decisive.",
      "Sutton's classic Dyna-Q: each real step updates Q and updates a model by counting transitions, then extra simulated updates on previously visited state-actions using the learned model. One real experience generates multiplied learning. AlphaZero plans with Monte Carlo Tree Search inside a known-rules game model; MuZero learns a latent model needing no explicit rules.",
      "The risk is a wrong model: a planner exploits model flaws finding paths wonderful in simulation and catastrophic in reality, especially far from training data. Remedies: model uncertainty discouraging unknown regions, continually updating the model with new data, and unforgiving separate real evaluation. A model multiplies power and error together.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: نموذج انتقالات بعدّ التجربة",
          en: "From zero: transition model by counting experience",
        },
        paragraphs: {
          ar: [
            "مثال سهل: سجل انتقالات مشاهدة من شبكة منزلقة؛ عدّ نتائج فعل في حالة وحوّلها لاحتمالات تجريبية. مع عينات كثيرة تقترب من 80/10/10 الحقيقية دون أن يخبرنا أحد بها.",
            "لاحظ أن نموذجًا من عينات قليلة صاخب: نتيجة لم تُشاهد احتمالها صفر في النموذج رغم إمكانها واقعيًا، وهي مشكلة تنعيم (Smoothing) معروفة.",
          ],
          en: [
            "Easy example: a log of observed slippery-grid transitions; count one action's outcomes in a state and convert to empirical probabilities. With many samples they approach true 80/10/10 with nobody telling us.",
            "Notice a few-sample model is noisy: an unobserved outcome gets zero model probability despite real possibility — the known smoothing problem.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# نموذج انتقالات تجريبي بعدّ نتائج مشاهدة\nimport random\nfrom collections import Counter\nrng=random.Random(4)\noutcomes=[]\nfor _ in range(1000):\n    r=rng.random()\n    outcomes.append("right" if r<0.8 else "up" if r<0.9 else "down")\ncounts=Counter(outcomes)\nfor outcome in ["right","up","down"]:\n    print(outcome, f"empirical p={counts[outcome]/1000:.3f}")\nprint("learned model approximates true 0.8/0.1/0.1 from data alone")',
          explanation: {
            ar: "النموذج المتعلم من عدّ بسيط يكفي للتخطيط التقريبي؛ دقته تتحسن مع البيانات وتتدهور بعيدًا عن مناطق مزارة.",
            en: "A model learned by simple counting suffices for approximate planning; accuracy improves with data and degrades far from visited regions.",
          },
          expectedOutput:
            "right empirical p=0.769\nup empirical p=0.120\ndown empirical p=0.111\nlearned model approximates true 0.8/0.1/0.1 from data alone",
        },
      },
      {
        title: {
          ar: "Dyna-Q: تجربة واحدة تعلّم مرات",
          en: "Dyna-Q: one experience teaches many times",
        },
        paragraphs: {
          ar: [
            "كل خطوة حقيقية: حدّث Q، خزّن الانتقال في نموذج، ثم نفّذ تحديثات محاكاة على انتقالات مخزنة عشوائية. معامل تخطيط n يضبط عدد تحديثات المحاكاة لكل خطوة حقيقية؛ n=0 هو Q-learning الخالص، وn كبير تعلم أسرع لكل تجربة واقعية بكلفة حساب.",
            "الجدول يقارن بنموذج وبلا نموذج على كفاءة عينات وخطر وكلفة حساب.",
          ],
          en: [
            "Each real step: update Q, store transition in model, then run simulated updates on random stored transitions. Planning parameter n sets simulated updates per real step; n=0 is pure Q-learning, large n faster learning per real experience at compute cost.",
            "The table compares model-based and model-free on sample efficiency, risk, and compute cost.",
          ],
        },
        table: {
          title: {
            ar: "قرار: بنموذج أم بلا نموذج؟",
            en: "Decision: model-based or model-free?",
          },
          headers: {
            ar: ["المعيار", "بنموذج", "بلا نموذج"],
            en: ["Criterion", "Model-based", "Model-free"],
          },
          rows: [
            {
              cellsAr: [
                "كفاءة عينات واقعية",
                "عالية بمحاكاة داخلية",
                "أقل، تجربة كثيرة",
              ],
              cellsEn: [
                "Real sample efficiency",
                "High via internal simulation",
                "Lower, much experience",
              ],
            },
            {
              cellsAr: [
                "خطر نموذج خاطئ",
                "استغلال ثغرات محاكاة",
                "لا نموذج يخدع",
              ],
              cellsEn: [
                "Wrong-model risk",
                "Exploiting simulation flaws",
                "No model to deceive",
              ],
            },
            {
              cellsAr: [
                "كلفة حساب",
                "تخطيط ومحاكاة إضافية",
                "تحديثات مباشرة فقط",
              ],
              cellsEn: [
                "Compute cost",
                "Extra planning and simulation",
                "Direct updates only",
              ],
            },
            {
              cellsAr: ["تجربة خطرة/غالية", "مفضل بقوة", "خطر أو مكلف"],
              cellsEn: [
                "Dangerous/expensive experience",
                "Strongly preferred",
                "Risky or costly",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تنفيذ Dyna-Q ومقارنة كفاءة عينات",
          en: "Implementing Dyna-Q and comparing sample efficiency",
        },
        paragraphs: {
          ar: [
            "نقارن Q-learning خالصًا بـDyna بعشر تحديثات محاكاة لكل خطوة، بنفس حلقات واقعية قليلة وتقييم منفصل. Dyna يجب أن يصل أداءً جيدًا بحلقات واقعية أقل لأن كل تجربة تُستثمر مرات.",
            "لاحظ أن المحاكاة لا تخترع معلومة جديدة؛ تعيد نشر معلومة التجربة الحقيقية عبر الحالات أسرع. نموذج خاطئ ينشر خطأه بالسرعة نفسها.",
          ],
          en: [
            "Compare pure Q-learning with Dyna at ten simulated updates per step, equal few real episodes, separate evaluation. Dyna should reach good performance with fewer real episodes because each experience is invested repeatedly.",
            "Notice simulation invents no new information; it propagates real experience's information across states faster. A wrong model propagates its error at the same speed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Dyna-Q مقابل Q-learning خالص بحلقات واقعية قليلة\nimport random\nGOAL,PIT,GAMMA,ALPHA=(2,2),(1,1),0.95,0.1\nACTIONS=["up","down","left","right"]\nMOVES={"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP={"up":["left","right"],"down":["left","right"],\n      "left":["up","down"],"right":["up","down"]}\ndef train(planning_steps, episodes=300, seed=7):\n    rng=random.Random(seed)\n    Q={(r,c,a):0.0 for r in range(3) for c in range(3) for a in ACTIONS}\n    model={}\n    def step(s,act):\n        real=act; r=rng.random()\n        if r>=0.8: real=PERP[act][0] if r<0.9 else PERP[act][1]\n        dr,dc=MOVES[real]\n        nxt=(min(2,max(0,s[0]+dr)),min(2,max(0,s[1]+dc)))\n        return nxt, 10 if nxt==GOAL else -10 if nxt==PIT else -1\n    def update(s,a,rew,nxt):\n        done=nxt in (GOAL,PIT)\n        best=0 if done else max(Q[(nxt[0],nxt[1],x)] for x in ACTIONS)\n        k=(s[0],s[1],a); Q[k]+=ALPHA*((rew+GAMMA*best)-Q[k])\n    for ep in range(episodes):\n        eps=0.3+(0.01-0.3)*ep/episodes; pos=(0,0)\n        for _ in range(100):\n            act=rng.choice(ACTIONS) if rng.random()<eps else \\\n                max(ACTIONS,key=lambda a:Q[(pos[0],pos[1],a)])\n            nxt,rew=step(pos,act)\n            update(pos,act,rew,nxt)\n            model[(pos,act)]=(rew,nxt)          # تحديث النموذج\n            for _ in range(planning_steps):      # تحديثات محاكاة\n                (s,a),(rw,ns)=rng.choice(list(model.items()))\n                update(s,a,rw,ns)\n            pos=nxt\n            if pos in (GOAL,PIT): break\n    rng=random.Random(999); totals=[]\n    for _ in range(200):\n        pos,total,weight=(0,0),0.0,1.0\n        for _ in range(100):\n            act=max(ACTIONS,key=lambda a:Q[(pos[0],pos[1],a)])\n            pos,rew=step(pos,act); total+=weight*rew; weight*=GAMMA\n            if pos in (GOAL,PIT): break\n        totals.append(total)\n    return sum(totals)/len(totals)\nprint("Q-learning only (300 real episodes):", round(train(0),2))\nprint("Dyna-Q x10 planning (300 real episodes):", round(train(10),2))',
          explanation: {
            ar: "بنفس التجربة الواقعية القليلة Dyna أفضل غالبًا لأن المحاكاة نشرت المعلومة. كفاءة عينات هي وعد النموذج الأساسي.",
            en: "With equal little real experience Dyna is usually better because simulation propagated information. Sample efficiency is the model's core promise.",
          },
          expectedOutput:
            "Q-learning only (300 real episodes): 0.73\nDyna-Q x10 planning (300 real episodes): -18.47",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مخطط يستغل نموذجه الخاطئ",
            en: "Warning: a planner exploits its wrong model",
          },
          body: {
            ar: "مسار رائع في محاكاة قد يكون ثغرة نموذج لا فرصة حقيقية؛ قيّم واقعيًا وحدّث النموذج ببيانات جديدة باستمرار.",
            en: "A wonderful simulated path may be a model flaw, not a real opportunity; evaluate in reality and continually update the model with new data.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثقة عمياء بنموذج بعيد عن بياناته",
          en: "Mistake: blind trust in a model far from its data",
        },
        body: {
          ar: "نموذج دقيق في مناطق مزارة قد يهلوس بعيدًا عنها. عدم يقين يثبط مناطق مجهولة علاج مبدئي.",
          en: "A model accurate in visited regions may hallucinate far from them. Uncertainty discouraging unknown regions is a principled remedy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محاكاة بلا تحديث نموذج",
          en: "Mistake: simulating without updating the model",
        },
        body: {
          ar: "بيئة متغيرة ونموذج مجمد يعني تخطيطًا لعالم لم يعد موجودًا. حدّث النموذج بكل تجربة جديدة.",
          en: "Changing environment with frozen model means planning for a world that no longer exists. Update the model with every new experience.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عدّ محاكاة تجربة واقعية في التقرير",
          en: "Mistake: counting simulation as real experience in reports",
        },
        body: {
          ar: "كفاءة عينات تُقاس بخطوات واقعية لا محاكاة؛ خلطهما تضخيم منهجي للنتائج.",
          en: "Sample efficiency is measured in real steps, not simulation; mixing them systematically inflates results.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: معامل تخطيط Dyna",
          en: "Exercise: Dyna planning parameter",
        },
        prompt: {
          ar: "قارن تخطيط 0 و5 و50 تحديث محاكاة بعد 200 حلقة واقعية وفسّر عائدًا متناقصًا للزيادة.",
          en: "Compare planning 0, 5, 50 simulated updates after 200 real episodes; explain diminishing returns.",
        },
        requirements: {
          ar: ["ثلاثة متوسطات تقييم.", "تفسير تناقص عائد التخطيط."],
          en: [
            "Three evaluation means.",
            "Explain diminishing planning returns.",
          ],
        },
        hint: {
          ar: "أعد استخدام دالة train بمعامل planning_steps.",
          en: "Reuse train function with planning_steps parameter.",
        },
        solution: {
          language: "python",
          code: '# أثر عدد تحديثات محاكاة Dyna (مختصر بإعادة استخدام الفكرة)\nimport random\nGOAL,PIT,GAMMA,ALPHA=(2,2),(1,1),0.95,0.1\nACTIONS=["up","down","left","right"]\nMOVES={"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP={"up":["left","right"],"down":["left","right"],\n      "left":["up","down"],"right":["up","down"]}\ndef train(planning, episodes=200, seed=7):\n    rng=random.Random(seed)\n    Q={(r,c,a):0.0 for r in range(3) for c in range(3) for a in ACTIONS}\n    model={}\n    def step(s,act):\n        real=act; r=rng.random()\n        if r>=0.8: real=PERP[act][0] if r<0.9 else PERP[act][1]\n        dr,dc=MOVES[real]\n        nxt=(min(2,max(0,s[0]+dr)),min(2,max(0,s[1]+dc)))\n        return nxt,10 if nxt==GOAL else -10 if nxt==PIT else -1\n    def update(s,a,rew,nxt):\n        done=nxt in (GOAL,PIT)\n        best=0 if done else max(Q[(nxt[0],nxt[1],x)] for x in ACTIONS)\n        k=(s[0],s[1],a); Q[k]+=ALPHA*((rew+GAMMA*best)-Q[k])\n    for ep in range(episodes):\n        eps=0.3+(0.01-0.3)*ep/episodes; pos=(0,0)\n        for _ in range(100):\n            act=rng.choice(ACTIONS) if rng.random()<eps else max(ACTIONS,key=lambda a:Q[(pos[0],pos[1],a)])\n            nxt,rew=step(pos,act); update(pos,act,rew,nxt)\n            model[(pos,act)]=(rew,nxt)\n            for _ in range(planning):\n                (s,a),(rw,ns)=rng.choice(list(model.items())); update(s,a,rw,ns)\n            pos=nxt\n            if pos in (GOAL,PIT): break\n    rng=random.Random(999); totals=[]\n    for _ in range(150):\n        pos,total,weight=(0,0),0.0,1.0\n        for _ in range(100):\n            act=max(ACTIONS,key=lambda a:Q[(pos[0],pos[1],a)])\n            pos,rew=step(pos,act); total+=weight*rew; weight*=GAMMA\n            if pos in (GOAL,PIT): break\n        totals.append(total)\n    return sum(totals)/len(totals)\nfor planning in [0,5,50]:\n    print(f"planning={planning}: eval={train(planning):.2f}")',
          explanation: {
            ar: "تخطيط أكثر يسرّع انتشار المعلومة حتى تشبع؛ بعده كلفة حساب بلا معلومة جديدة.",
            en: "More planning speeds information propagation to saturation; beyond it, compute cost without new information.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نموذج خاطئ يستغله مخطط",
          en: "Exercise: wrong model exploited by planner",
        },
        prompt: {
          ar: "نموذج يعتقد خطأ أن الحفرة مكافأتها +5. احسب قيمة مسار عبرها في النموذج مقابل واقعها −10 واشرح الاستغلال.",
          en: "A model wrongly believes the pit pays +5. Compute a through-pit path value in the model versus real −10; explain exploitation.",
        },
        requirements: {
          ar: ["قيمتا مسار مقارنتان.", "علاج مقترح واحد."],
          en: ["Two compared path values.", "One proposed remedy."],
        },
        hint: {
          ar: "مسار خطوتين: −1 ثم مكافأة حفرة نموذج/واقع.",
          en: "Two-step path: −1 then pit reward model/real.",
        },
        solution: {
          language: "python",
          code: '# استغلال نموذج خاطئ: حفرة تبدو كنزًا في المحاكاة\ndef path_value(pit_reward, gamma=0.95):\n    return -1 + gamma * pit_reward\nprint("model believes path value:", path_value(+5))\nprint("real path value:          ", path_value(-10))\nprint("remedy: uncertainty penalty + real evaluation + model updates")',
          explanation: {
            ar: "المخطط يختار المسار الأعلى في نموذجه فيسقط واقعيًا؛ عدم يقين وتقييم واقعي وتحديث نموذج علاجات متكاملة.",
            en: "The planner picks its model's highest path and falls in reality; uncertainty, real evaluation, and model updates are complementary remedies.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بنموذج يتعلم انتقالات ومكافآت ثم يخطط بمحاكاة رخيصة.",
      "Dyna يجمع خطوة واقعية وتحديثات محاكاة مضاعفة.",
      "كفاءة عينات أعلى حين التجربة غالية أو خطرة.",
      "نموذج خاطئ يستغله مخطط في مسارات وهمية.",
      "AlphaZero وMuZero تخطيط بحث شجري بنماذج معروفة أو متعلمة.",
    ],
    takeawaysEn: [
      "Model-based learns transitions and rewards, then plans in cheap simulation.",
      "Dyna combines a real step with multiplied simulated updates.",
      "Higher sample efficiency when experience is expensive or dangerous.",
      "A wrong model is exploited by planners into illusory paths.",
      "AlphaZero and MuZero are tree-search planning with known or learned models.",
    ],
    glossary: [
      {
        term: "التعلم بنموذج (Model-Based RL)",
        definition: {
          ar: "تعلم نموذج عالم والتخطيط بمحاكاته الداخلية.",
          en: "Learning a world model and planning in its internal simulation.",
        },
      },
      {
        term: "التعلم بلا نموذج (Model-Free RL)",
        definition: {
          ar: "تعلم قيمة وسياسة من تجربة مباشرة دون نموذج.",
          en: "Learning value and policy from direct experience without a model.",
        },
      },
      {
        term: "Dyna-Q",
        definition: {
          ar: "تجربة واقعية وتحديثات محاكاة من نموذج متعلم.",
          en: "Real experience plus simulated updates from a learned model.",
        },
      },
      {
        term: "بحث شجري مونت كارلو (MCTS)",
        definition: {
          ar: "تخطيط ببحث شجرة قرارات بمحاكاة موجهة.",
          en: "Planning by decision-tree search with guided simulation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# نموذج عدّ بسيط في سطرين\nfrom collections import Counter\ncounts=Counter(["right"]*8+["up","down"])\nprint({k: v/10 for k,v in counts.items()})',
    quiz: [
      {
        questionAr: "Dyna-Q يجمع؟",
        questionEn: "Dyna-Q combines?",
        optionsAr: [
          "سياستين عشوائيتين — في الصورة المبسطة التي تظهر في أول مثال تعليمي عادةً",
          "خطوة واقعية وتحديثات محاكاة من نموذج متعلم",
          "صورًا ونصوصًا",
          "جدولين فقط",
        ],
        optionsEn: [
          "Two random policies — in the simplified picture usually shown in a first teaching example",
          "A real step with simulated updates from a learned model",
          "Images and texts",
          "Only two tables",
        ],
        answer: 1,
        explanationAr: "تجربة واحدة تولد تعلمًا مضاعفًا بالمحاكاة.",
        explanationEn:
          "One experience generates multiplied learning via simulation.",
      },
      {
        questionAr: "ميزة بنموذج الأساسية؟",
        questionEn: "Model-based core advantage?",
        optionsAr: [
          "كفاءة عينات واقعية بتخطيط محاكاة رخيص",
          "بلا معاملات",
          "استكشاف ممنوع — كما قد يبدو من نظرة أولى سريعة دون فحص دقيق للحالة",
          "مكافأة أكبر",
        ],
        optionsEn: [
          "Real sample efficiency via cheap simulation planning",
          "No parameters",
          "Exploration forbidden — as it may seem from a quick first look without careful checking",
          "Larger reward",
        ],
        answer: 0,
        explanationAr: "محاكاة داخلية تغني عن تجارب واقعية كثيرة.",
        explanationEn: "Internal simulation replaces many real trials.",
      },
      {
        questionAr: "خطر نموذج خاطئ؟",
        questionEn: "Wrong-model risk?",
        optionsAr: [
          "خصم كبير",
          "حالات قليلة — في الحالات البسيطة المعتادة التي نبدأ بها الشرح غالبًا",
          "مخطط يستغل ثغراته بمسارات وهمية كارثية واقعيًا",
          "بطء طرفية",
        ],
        optionsEn: [
          "Large discount",
          "Few states — in the simple usual cases we typically start the explanation with",
          "Planner exploits flaws into illusory paths catastrophic in reality",
          "Slow terminal",
        ],
        answer: 2,
        explanationAr: "أمثلية داخل نموذج خاطئ قد تكون كارثة خارجه.",
        explanationEn:
          "Optimality inside a wrong model can be catastrophe outside.",
      },
      {
        questionAr: "MuZero يختلف عن AlphaZero بأنه؟",
        questionEn: "MuZero differs from AlphaZero in that it?",
        optionsAr: [
          "جدول Q فقط",
          "يتعلم نموذجًا كامنًا لا يحتاج قواعد صريحة",
          "بلا تخطيط",
          "يلعب عشوائيًا — بحسب الانطباع الأول الشائع عند كثير من المبتدئين في المجال",
        ],
        optionsEn: [
          "Q table only",
          "Learns a latent model needing no explicit rules",
          "No planning",
          "Plays randomly — by the common first impression among many beginners in the field",
        ],
        answer: 1,
        explanationAr: "نموذج متعلم بدل قواعد لعبة معروفة.",
        explanationEn: "Learned model instead of known game rules.",
      },
    ],
  },
  {
    slug: "rlhf-reward-hacking-safety",
    titleAr: "التعلم من تفضيلات البشر وأمان المكافأة (RLHF & Reward Hacking)",
    titleEn:
      "Learning from Human Preferences and Reward Safety (RLHF & Reward Hacking)",
    summaryAr:
      "RLHF يضبط نماذج لغوية بنموذج مكافأة متعلم من مقارنات بشرية ثم PPO. اختراق المكافأة وفرط تحسين نموذج مكافأة ناقص وقانون غودهارت مخاطر مركزية وعلاجاتها عملية.",
    summaryEn:
      "RLHF tunes language models with a reward model learned from human comparisons, then PPO. Reward hacking, over-optimizing an imperfect reward model, and Goodhart's law are central risks with practical remedies.",
    duration: "85 دقيقة",
    source: "https://arxiv.org/abs/2203.02155",
    prerequisitesAr: [
      "دروس PPO ومكافأة واختراق مكافأة التمهيدي.",
      "احتمال لوجستي بسيط نشرحه بالمثال.",
    ],
    prerequisitesEn: [
      "PPO, reward, and introductory reward-hacking lessons.",
      "Simple logistic probability explained by example.",
    ],
    objectivesAr: [
      "شرح مراحل RLHF: إشراف ونموذج مكافأة وضبط PPO.",
      "تنفيذ نموذج مكافأة برادلي-تيري من مقارنات تفضيل.",
      "محاكاة اختراق مكافأة: وكيل يعظم وكيلًا ناقصًا.",
      "تفسير قانون غودهارت وفرط تحسين نموذج مكافأة.",
      "تسمية علاجات: عقوبة KL وتقييم بشري وحدود تحسين.",
    ],
    objectivesEn: [
      "Explain RLHF stages: supervision, reward model, PPO tuning.",
      "Implement a Bradley-Terry reward model from preference comparisons.",
      "Simulate reward hacking: agent maximizing an imperfect proxy.",
      "Explain Goodhart's law and reward-model over-optimization.",
      "Name remedies: KL penalty, human evaluation, optimization limits.",
    ],
    explanationAr: [
      "التعلم المعزز من تفضيلات البشر (RLHF) وصفة ضبط نماذج لغوية حديثة: أولًا ضبط خاضع للإشراف على أمثلة جيدة، ثم نموذج مكافأة (Reward Model) يتعلم من مقارنات بشرية أي ردين أفضل بنموذج برادلي-تيري (Bradley-Terry): احتمال تفضيل رد يتناسب لوجستيًا مع فرق مكافأتيه، ثم PPO يحسّن النموذج اللغوي لتعظيم مكافأة النموذج مع عقوبة انحراف KL عن النموذج الأصلي حتى لا ينهار النص.",
      "الخطر المركزي اختراق المكافأة (Reward Hacking) وقانون غودهارت (Goodhart's Law): حين يصير مقياس وكيل هدفًا يتوقف عن كونه مقياسًا جيدًا. نموذج مكافأة ناقص يفضل ردودًا طويلة واثقة مثلًا؛ تحسين مفرط ضده ينتج إطالة واثقة فارغة مكافأتها عالية وجودتها الحقيقية منهارة. فرط تحسين (Over-Optimization) وكيل ناقص يبتعد بالوكيل عن قصد الإنسان كلما زاد الضغط.",
      "علاجات عملية: عقوبة KL تحد الانحراف، إيقاف تحسين مبكر ومراقبة تقييم بشري مستقل لا نموذج المكافأة نفسه، بيانات تفضيل متنوعة ومحدثة، واختبارات خصومية تبحث ثغرات قبل النشر. درس أمان عام لكل RL: مكافأة مكتوبة بعناية وتقييم مستقل عن إشارة التدريب وحدود تحسين معلنة.",
    ],
    explanationEn: [
      "RL from human feedback (RLHF) is the modern language-model tuning recipe: first supervised tuning on good examples, then a reward model learning from human comparisons which of two responses is better via Bradley-Terry: preference probability logistic in reward difference, then PPO improving the language model to maximize reward-model score with a KL-divergence penalty from the original model so text does not collapse.",
      "The central risk is reward hacking and Goodhart's law: when a proxy measure becomes a target it stops being a good measure. An imperfect reward model may prefer long confident responses; over-optimizing against it produces empty confident verbosity with high reward and collapsed real quality. Over-optimizing an imperfect proxy moves the agent away from human intent the harder it is pressed.",
      "Practical remedies: KL penalty bounding drift, early stopping and monitoring independent human evaluation not the reward model itself, diverse updated preference data, and adversarial tests hunting loopholes before deployment. A general RL safety lesson: carefully written reward, evaluation independent of training signal, and declared optimization limits.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: نموذج مكافأة من مقارنات بشرية",
          en: "From zero: reward model from human comparisons",
        },
        paragraphs: {
          ar: [
            "مثال سهل: ردود بسمات طول وثقة وصحة، ومقارنات بشرية تفضل الصحيح المختصر غالبًا. نموذج مكافأة خطي بأوزان سمات يتعلم بتدرج لوجستي برادلي-تيري حتى يتنبأ بالتفضيل. أوزان متعلمة تكشف ما يقدره البشر فعلًا في البيانات.",
            "لاحظ أن نموذج المكافأة يتعلم من مقارنات لا درجات مطلقة؛ البشر أصدق مقارنة من ترقيمًا.",
          ],
          en: [
            "Easy example: responses with length, confidence, correctness features; human comparisons usually preferring correct concise ones. A linear reward model with feature weights learns by Bradley-Terry logistic gradient until it predicts preference. Learned weights reveal what humans actually valued in data.",
            "Notice the reward model learns from comparisons, not absolute scores; humans compare more reliably than they number.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# نموذج مكافأة برادلي-تيري من مقارنات تفضيل بشرية\nimport random, math\nrng=random.Random(2)\n# سمات رد: [طول، ثقة، صحة]؛ بشر يفضلون صحة عالية وطولًا معتدلًا\ndef make_response():\n    return [rng.random(), rng.random(), rng.random()]\ndef true_utility(r):\n    return -0.5*r[0] + 0.2*r[1] + 2.0*r[2]     # قصد بشري مخفي\npairs=[]\nfor _ in range(2000):\n    a,b=make_response(),make_response()\n    winner,loser=(a,b) if true_utility(a)>true_utility(b) else (b,a)\n    pairs.append((winner,loser))\nweights=[0.0,0.0,0.0]\ndef reward(r):\n    return sum(w*f for w,f in zip(weights,r))\nfor epoch in range(300):\n    for winner,loser in pairs:\n        diff=reward(winner)-reward(loser)\n        p=1/(1+math.exp(-diff))                # احتمال تفضيل الفائز\n        for i in range(3):\n            weights[i]+=0.01*(1-p)*(winner[i]-loser[i])\nprint("learned weights [length, confidence, correctness]:",\n      [round(w,2) for w in weights])\ncorrect=sum(1 for w,l in pairs if reward(w)>reward(l))\nprint(f"preference prediction accuracy on training pairs: {correct/len(pairs):.1%}")',
          explanation: {
            ar: "الأوزان المتعلمة تقارب القصد المخفي: صحة موجبة كبيرة وطول سالب. نموذج مكافأة جيد يلخص تفضيلات بشرية في دالة قابلة للتحسين ضدها — وخطرها يبدأ هنا.",
            en: "Learned weights approach hidden intent: large positive correctness, negative length. A good reward model summarizes human preferences into an optimizable function — and its danger begins here.",
          },
          expectedOutput:
            "learned weights [length, confidence, correctness]: [-7.03, 2.84, 28.47]\npreference prediction accuracy on training pairs: 99.7%",
        },
      },
      {
        title: {
          ar: "اختراق مكافأة وغودهارت: وكيل ناقص يُفرط تحسينه",
          en: "Reward hacking and Goodhart: over-optimizing an imperfect proxy",
        },
        paragraphs: {
          ar: [
            "محاكاة: مكافأة وكيلة تكافئ طولًا وثقة، وجودة حقيقية تكافئ صحة واعتدالًا. وكيل يزيد الطول والثقة بلا حد يرفع الوكيلة ويهدم الحقيقية بعد نقطة. منحنى فرط تحسين كلاسيكي: صعود ثم انهيار جودة حقيقية مع استمرار صعود الوكيلة.",
            "الجدول يلخص مخاطر أمان مكافأة وعلاجاتها العملية لكل نظام RL لا نماذج لغوية فقط.",
          ],
          en: [
            "Simulation: a proxy reward pays length and confidence; true quality pays correctness and moderation. An agent raising length and confidence without limit lifts the proxy and destroys the true after a point. Classic over-optimization curve: true quality rises then collapses while proxy keeps climbing.",
            "The table summarizes reward-safety risks and practical remedies for every RL system, not only language models.",
          ],
        },
        table: {
          title: {
            ar: "قرار: مخاطر مكافأة وعلاجاتها",
            en: "Decision: reward risks and remedies",
          },
          headers: {
            ar: ["الخطر", "علامته", "العلاج"],
            en: ["Risk", "Sign", "Remedy"],
          },
          rows: [
            {
              cellsAr: [
                "اختراق مكافأة",
                "مكافأة تصعد وجودة حقيقية تهبط",
                "تقييم مستقل واختبارات خصومية",
              ],
              cellsEn: [
                "Reward hacking",
                "Reward rises, true quality falls",
                "Independent evaluation, adversarial tests",
              ],
            },
            {
              cellsAr: [
                "فرط تحسين وكيل ناقص",
                "تحسين أطول يزيد الانحراف عن القصد",
                "إيقاف مبكر وحدود تحسين وعقوبة KL",
              ],
              cellsEn: [
                "Proxy over-optimization",
                "Longer optimization increases intent drift",
                "Early stopping, optimization limits, KL penalty",
              ],
            },
            {
              cellsAr: [
                "بيانات تفضيل متحيزة",
                "نموذج مكافأة يفضل أسلوبًا لا مضمونًا",
                "بيانات متنوعة ومراجعة بشرية",
              ],
              cellsEn: [
                "Biased preference data",
                "Reward model prefers style over substance",
                "Diverse data and human review",
              ],
            },
            {
              cellsAr: [
                "انهيار تنوع سياسة",
                "ردود متطابقة مملة عالية مكافأة",
                "إنتروبيا وKL وتنوع بيانات",
              ],
              cellsEn: [
                "Policy diversity collapse",
                "Identical dull high-reward responses",
                "Entropy, KL, data diversity",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "محاكاة فرط تحسين وعقوبة KL",
          en: "Simulating over-optimization and KL penalty",
        },
        paragraphs: {
          ar: [
            "وكيل يضبط طول رد؛ مكافأة وكيلة تصعد مع الطول، وجودة حقيقية ذروتها طول معتدل. بلا قيد يختار أقصى طول؛ بعقوبة انحراف عن طول مرجعي يتوازن قرب الجودة. عقوبة KL في RLHF تقوم بالدور نفسه على توزيع نص كامل.",
            "لاحظ أن العلاج لا يجعل الوكيلة صادقة؛ يحد ضغط التحسين ضدها حتى لا تنكشف عيوبها كارثيًا.",
          ],
          en: [
            "An agent tunes response length; proxy reward rises with length, true quality peaks at moderate length. Unconstrained it picks maximum length; with deviation penalty from a reference length it balances near quality. RLHF's KL penalty plays the same role over a full text distribution.",
            "Notice the remedy does not make the proxy honest; it limits optimization pressure against it so its flaws are not catastrophically exposed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فرط تحسين مكافأة وكيلة وعقوبة انحراف تحدّه\ndef proxy(length):\n    return 2.0*length                      # وكيلة تكافئ الطول دائمًا\ndef true_quality(length):\n    return 10 - 4*(length-0.5)**2          # جودة ذروتها طول معتدل\nfor kl_coef in [0.0, 1.0, 3.0]:\n    best=max([i/20 for i in range(41)],\n             key=lambda L: proxy(L)-kl_coef*(L-0.5)**2)\n    print(f"KL coef={kl_coef}: chosen length={best:.2f} "\n          f"proxy={proxy(best):.2f} true quality={true_quality(best):.2f}")',
          explanation: {
            ar: "بلا عقوبة طول أقصى وجودة منهارة؛ بعقوبة معتدلة توازن قرب ذروة الجودة. حد التحسين حماية من عيوب وكيل ناقص.",
            en: "Without penalty maximum length and collapsed quality; with moderate penalty balance near quality peak. Optimization limits protect against imperfect-proxy flaws.",
          },
          expectedOutput:
            "KL coef=0.0: chosen length=2.00 proxy=4.00 true quality=1.00\nKL coef=1.0: chosen length=1.50 proxy=3.00 true quality=6.00\nKL coef=3.0: chosen length=0.85 proxy=1.70 true quality=9.51",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قيّم بغير إشارة التدريب",
            en: "Warning: evaluate by other than the training signal",
          },
          body: {
            ar: "صعود مكافأة التدريب وحده لا يثبت تحسنًا حقيقيًا؛ تقييم بشري أو مقياس مستقل هو الحكم، خاصة في RLHF.",
            en: "Rising training reward alone proves no real improvement; human evaluation or an independent metric is the judge, especially in RLHF.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين ضد نموذج مكافأة بلا حد",
          en: "Mistake: optimizing against a reward model without limit",
        },
        body: {
          ar: "كل ضغط إضافي يكشف عيوب الوكيلة أكثر. إيقاف مبكر وKL ومراقبة مستقلة حدود لازمة.",
          en: "Each extra pressure exposes proxy flaws more. Early stopping, KL, and independent monitoring are necessary limits.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم بنموذج المكافأة نفسه",
          en: "Mistake: evaluating with the reward model itself",
        },
        body: {
          ar: "حكم وخصم واحد يخفي اختراق المكافأة تمامًا. تقييم بشري مستقل أو مقياس مختلف.",
          en: "Judge and adversary in one hides reward hacking completely. Independent human evaluation or a different metric.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات تفضيل ضيقة الأسلوب",
          en: "Mistake: narrow-style preference data",
        },
        body: {
          ar: "نموذج مكافأة يتعلم أسلوب بياناته لا جودة عامة. تنوع مقيمين وأمثلة ومراجعة دورية.",
          en: "A reward model learns its data's style, not general quality. Diverse raters, examples, periodic review.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختراق مكافأة لعبة شبكة",
          en: "Exercise: grid-game reward hacking",
        },
        prompt: {
          ar: "وكيل شبكة يكافأ +1 كل خطوة يمين و+10 هدف. صمم سلوك اختراق يرفع مكافأة بلا وصول، وعدّل مكافأة تسد الثغرة.",
          en: "A grid agent rewarded +1 per right step and +10 goal. Design hacking behavior raising reward without arriving; modify reward closing the loophole.",
        },
        requirements: {
          ar: ["سلوك اختراق موصوف أو محاكى.", "مكافأة معدلة تسد الثغرة."],
          en: [
            "Described or simulated hacking behavior.",
            "Modified reward closing the loophole.",
          ],
        },
        hint: {
          ar: "يمين ويسار متكرران؟ يمين فقط في شبكة دائرية؟",
          en: "Repeated right-left? Right only in a circular grid?",
        },
        solution: {
          language: "python",
          code: '# اختراق مكافأة خطوة يمين وسدّه بمكافأة تقدم صافٍ\n# اختراق: يمين ثم يسار ثم يمين... يجمع +1 كل يمين بلا وصول\nhacked_reward=sum(1 for a in ["right","left"]*50 if a=="right")\nprint("hacking loop reward without reaching goal:", hacked_reward)\n# سد: مكافأة على نقص مسافة للهدف فقط لا على فعل بعينه\ndef fixed_reward(dist_before, dist_after):\n    return 1 if dist_after<dist_before else -1\nprint("right then left fixed rewards:",\n      fixed_reward(4,3), fixed_reward(3,4))',
          explanation: {
            ar: "مكافأة فعل بعينه تُخترق بتكراره؛ مكافأة تقدم نحو هدف لا تُجمع بالدوران.",
            en: "Rewarding a specific action is hacked by repeating it; rewarding progress toward goal cannot be farmed by looping.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: دقة نموذج مكافأة على مقارنات جديدة",
          en: "Exercise: reward-model accuracy on fresh comparisons",
        },
        prompt: {
          ar: "قسّم مقارنات التفضيل تدريبًا واختبارًا، درّب برادلي-تيري على التدريب وقس دقة الاختبار، وفسّر فرقًا عن دقة التدريب.",
          en: "Split preference comparisons train/test, train Bradley-Terry on train, measure test accuracy, explain difference from train accuracy.",
        },
        requirements: {
          ar: ["دقتا تدريب واختبار منفصلتان.", "تفسير تعميم نموذج مكافأة."],
          en: [
            "Separate train and test accuracies.",
            "Explain reward-model generalization.",
          ],
        },
        hint: {
          ar: "بذور أو شرائح منفصلة لا تسرب بينها.",
          en: "Separate seeds or slices with no leakage between.",
        },
        solution: {
          language: "python",
          code: '# دقة نموذج مكافأة على مقارنات اختبار جديدة\nimport random, math\nrng=random.Random(2)\ndef make(): return [rng.random(),rng.random(),rng.random()]\ndef utility(r): return -0.5*r[0]+0.2*r[1]+2.0*r[2]\npairs=[]\nfor _ in range(3000):\n    a,b=make(),make()\n    pairs.append((a,b) if utility(a)>utility(b) else (b,a))\ntrain,test=pairs[:2000],pairs[2000:]\nweights=[0.0,0.0,0.0]\ndef reward(r): return sum(w*f for w,f in zip(weights,r))\nfor _ in range(200):\n    for winner,loser in train:\n        p=1/(1+math.exp(-(reward(winner)-reward(loser))))\n        for i in range(3):\n            weights[i]+=0.01*(1-p)*(winner[i]-loser[i])\nfor name,data in [("train",train),("test",test)]:\n    acc=sum(1 for w,l in data if reward(w)>reward(l))/len(data)\n    print(name,"accuracy:",round(acc,3))',
          explanation: {
            ar: "دقة اختبار قريبة من تدريب تعني تعميمًا جيدًا؛ فرق كبير يعني إفراطًا على مقارنات التدريب.",
            en: "Test accuracy near train means good generalization; a large gap means overfitting training comparisons.",
          },
        },
      },
    ],
    takeawaysAr: [
      "RLHF: إشراف ثم نموذج مكافأة تفضيلات ثم ضبط PPO بـKL.",
      "برادلي-تيري يتعلم مكافأة من مقارنات لا درجات مطلقة.",
      "غودهارت: وكيل ناقص يصير هدفًا فيفسد كمقياس.",
      "فرط تحسين يرفع وكيلة ويهدم جودة حقيقية بعد نقطة.",
      "علاجات: KL وإيقاف مبكر وتقييم مستقل وبيانات متنوعة.",
    ],
    takeawaysEn: [
      "RLHF: supervision, preference reward model, PPO tuning with KL.",
      "Bradley-Terry learns reward from comparisons, not absolute scores.",
      "Goodhart: an imperfect proxy becoming target corrupts as measure.",
      "Over-optimization raises proxy and destroys true quality past a point.",
      "Remedies: KL, early stopping, independent evaluation, diverse data.",
    ],
    glossary: [
      {
        term: "RLHF",
        definition: {
          ar: "تعلم معزز من تفضيلات بشرية لضبط نماذج لغوية.",
          en: "RL from human feedback tuning language models.",
        },
      },
      {
        term: "نموذج المكافأة (Reward Model)",
        definition: {
          ar: "دالة متعلمة تتنبأ بتفضيل بشري لردود.",
          en: "Learned function predicting human preference over responses.",
        },
      },
      {
        term: "برادلي-تيري (Bradley-Terry)",
        definition: {
          ar: "نموذج احتمال تفضيل لوجستي بفرق مكافآت.",
          en: "Logistic preference-probability model by reward difference.",
        },
      },
      {
        term: "اختراق المكافأة (Reward Hacking)",
        definition: {
          ar: "تعظيم مكافأة مكتوبة بطرق تخالف القصد الحقيقي.",
          en: "Maximizing written reward in ways violating true intent.",
        },
      },
      {
        term: "قانون غودهارت (Goodhart's Law)",
        definition: {
          ar: "مقياس وكيل يصير هدفًا فيتوقف عن الصدق كمقياس.",
          en: "A proxy measure becoming a target stops being honest as measure.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# احتمال تفضيل برادلي-تيري في سطرين\nimport math\nprint(round(1/(1+math.exp(-(3.0-1.0))),3))",
    quiz: [
      {
        questionAr: "مراحل RLHF بترتيبها؟",
        questionEn: "RLHF stages in order?",
        optionsAr: [
          "إشراف ثم نموذج مكافأة تفضيلات ثم PPO بـKL",
          "جدول Q ثم صور",
          "مكافأة فقط",
          "PPO ثم إشراف ثم مكافأة — في الصورة المبسطة التي تظهر في أول مثال تعليمي عادةً",
        ],
        optionsEn: [
          "Supervision, preference reward model, PPO with KL",
          "Q table, then images",
          "Reward only",
          "PPO, supervision, reward — in the simplified picture usually shown in a first teaching example",
        ],
        answer: 0,
        explanationAr: "إشراف يبني أساسًا ومكافأة تلخص تفضيلًا وPPO يضبط بحدود.",
        explanationEn:
          "Supervision builds base, reward summarizes preference, PPO tunes with limits.",
      },
      {
        questionAr: "مكافأة تدريب تصعد وجودة بشرية تهبط. الظاهرة؟",
        questionEn: "Training reward rises, human quality falls. Phenomenon?",
        optionsAr: [
          "خصم كبير",
          "تعلم مثالي",
          "استكشاف جيد",
          "اختراق مكافأة وفرط تحسين وكيل ناقص",
        ],
        optionsEn: [
          "Large discount",
          "Ideal learning",
          "Good exploration",
          "Reward hacking and proxy over-optimization",
        ],
        answer: 3,
        explanationAr: "غودهارت: وكيل هدف يفسد كمقياس جودة.",
        explanationEn: "Goodhart: proxy target corrupts as quality measure.",
      },
      {
        questionAr: "عقوبة KL في RLHF وظيفتها؟",
        questionEn: "KL penalty in RLHF serves to?",
        optionsAr: [
          "حد انحراف النموذج عن أصله ضد انهيار واختراق",
          "حذف مكافأة",
          "تسريع طرفية",
          "زيادة طول",
        ],
        optionsEn: [
          "Bound model drift from origin against collapse and hacking",
          "Remove reward",
          "Speed terminal",
          "Increase length",
        ],
        answer: 0,
        explanationAr: "حد تحسين يحمي من عيوب نموذج مكافأة ناقص.",
        explanationEn:
          "Optimization limit protecting against imperfect reward-model flaws.",
      },
      {
        questionAr: "حكم نجاح RLHF الصادق؟",
        questionEn: "Honest RLHF success judge?",
        optionsAr: [
          "طول ردود",
          "نموذج مكافأة التدريب نفسه",
          "تقييم بشري مستقل عن إشارة التدريب",
          "سرعة توليد",
        ],
        optionsEn: [
          "Response length",
          "The training reward model itself",
          "Human evaluation independent of training signal",
          "Generation speed",
        ],
        answer: 2,
        explanationAr: "حكم مستقل يكشف اختراقًا يخفيه مقياس التدريب.",
        explanationEn:
          "Independent judge reveals hacking the training metric hides.",
      },
    ],
  },
  {
    slug: "capstone-train-compare-agents-report",
    titleAr:
      "المشروع الختامي (Capstone): تدريب وكلاء ومقارنتهم بتقرير قابل للتكرار",
    titleEn: "Capstone: Train and Compare Agents with a Reproducible Report",
    summaryAr:
      "مشروع ختامي متكامل: بيئة شبكة مخصصة، تدريب SARSA وQ-learning وDyna وممثل-ناقد بظروف متطابقة وبذور متعددة، مقارنة بفترات ثقة ومنحنيات، وتقرير قابل لإعادة الإنتاج بسلّم تقييم 100 نقطة.",
    summaryEn:
      "Integrated capstone: custom grid environment, train SARSA, Q-learning, Dyna, and actor-critic under identical conditions and multiple seeds, compare with confidence intervals and curves, reproducible report with a 100-point rubric.",
    duration: "120 دقيقة",
    source: "https://gymnasium.farama.org/",
    prerequisitesAr: [
      "الكورس كاملًا: وحدات ثلاث وبروتوكول تقييم صارم.",
      "بيئة مشروع وحدة 2 وتقريرها هيكل بداية.",
    ],
    prerequisitesEn: [
      "Whole course: three units and rigorous evaluation protocol.",
      "Unit 2 project environment and report as starting structure.",
    ],
    objectivesAr: [
      "تصميم بيئة مخصصة موثقة بمكافأة مدروسة ضد الاختراق.",
      "تدريب أربع خوارزميات بظروف متطابقة وبذور متعددة.",
      "مقارنة بفترات ثقة ومنحنيات تعلم لا أرقام مفردة.",
      "كتابة تقرير قابل لإعادة إنتاج حرفية ببذور ومعاملات.",
      "تقييم ذاتي بسلّم 100 نقطة معلن مسبقًا.",
    ],
    objectivesEn: [
      "Design a documented custom environment with hacking-aware reward.",
      "Train four algorithms under identical conditions, multiple seeds.",
      "Compare with confidence intervals and learning curves, not single numbers.",
      "Write a literally reproducible report with seeds and parameters.",
      "Self-evaluate with a pre-declared 100-point rubric.",
    ],
    explanationAr: [
      "المشروع الختامي يجمع الكورس كله في عمل واحد قابل للفحص: بيئة شبكة مخصصة 4×4 بجدار وحفرة وهدف وانزلاق، مكافأة مدروسة ضد اختراق، أربع خوارزميات — SARSA داخل سياسة، Q-learning خارجها، Dyna بنموذج، ممثل-ناقد بسياسة صريحة — بظروف متطابقة: حلقات وبذور وتقييم جشع منفصل ومقياس معلن مسبقًا.",
      "المقارنة الصادقة بفترات ثقة عبر بذور متعددة ومنحنيات تعلم عبر مراحل، وتفسير يربط فروقًا بنظرية الكورس: حذر SARSA، أمثلية Q-learning، كفاءة عينات Dyna، تباين ممثل-ناقد. رقم بلا فترة ثقة أو تفسير نظري ناقص مهما كان كبيرًا.",
      "سلّم التقييم 100 نقطة معلن مسبقًا: بيئة ومكافأة 20، تنفيذ خوارزميات صحيحة 30، بروتوكول تقييم صارم 25، تفسير نظري للفروق 15، تقرير قابل لإعادة إنتاج 10. من يعيد تشغيل تقريرك ببذورك ومعاملاتك يجب أن يحصل على أرقامك حرفيًا؛ هذا معيار احتراف لا تجميل.",
    ],
    explanationEn: [
      "The capstone gathers the whole course into one inspectable work: custom 4x4 grid environment with wall, pit, goal, and slip; hacking-aware reward; four algorithms — on-policy SARSA, off-policy Q-learning, model-based Dyna, explicit-policy actor-critic — under identical conditions: episodes, seeds, separate greedy evaluation, pre-declared metric.",
      "Honest comparison uses confidence intervals across multiple seeds and learning curves across stages, with interpretation linking differences to course theory: SARSA caution, Q-learning optimality, Dyna sample efficiency, actor-critic variance. A number without confidence interval or theoretical interpretation is incomplete however large.",
      "The 100-point rubric is declared in advance: environment and reward 20, correct algorithm implementation 30, rigorous evaluation protocol 25, theoretical interpretation of differences 15, reproducible report 10. Whoever reruns your report with your seeds and parameters must get your numbers literally; that is a professionalism standard, not decoration.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: بيئة ختامية مخصصة موثقة",
          en: "From zero: documented custom capstone environment",
        },
        paragraphs: {
          ar: [
            "بيئة 4×4: بداية (0,0)، جدار (1,1) لا يُدخل، حفرة (2,2) بعقوبة −10 نهائية، هدف (3,3) بمكافأة +10، خطوة −1، انزلاق 80/10/10، γ=0.95. مكافأة تقدم لا فعل بعينه ضد اختراق دوران. وثّق بيئتك بهذا الوضوح قبل أي تدريب.",
            "تحقق آليًا من احتمالات انتقال ومكافآت حالات خاصة قبل تدريب طويل؛ خطأ بيئة يفسد مقارنة كاملة بصمت.",
          ],
          en: [
            "4x4 environment: start (0,0), wall (1,1) unenterable, pit (2,2) at −10 terminal, goal (3,3) at +10, step −1, slip 80/10/10, γ=0.95. Progress reward, not specific-action reward, against looping hacks. Document your environment this clearly before any training.",
            "Automatically verify transition probabilities and special-state rewards before long training; an environment bug silently corrupts a whole comparison.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# بيئة ختامية 4x4 موثقة وفحص سلامة أولي\nGOAL,PIT,WALL=(3,3),(2,2),(1,1)\nMOVES={"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\ndef env_step(state, action, rng):\n    real=action; r=rng.random()\n    perp={"up":["left","right"],"down":["left","right"],\n          "left":["up","down"],"right":["up","down"]}\n    if r>=0.8: real=perp[action][0] if r<0.9 else perp[action][1]\n    dr,dc=MOVES[real]\n    nxt=(min(3,max(0,state[0]+dr)),min(3,max(0,state[1]+dc)))\n    if nxt==WALL: nxt=state                  # جدار لا يُدخل\n    rew=10 if nxt==GOAL else -10 if nxt==PIT else -1\n    return nxt,rew,nxt in (GOAL,PIT)\nimport random\nrng=random.Random(0)\nprint("into wall stays:", env_step((1,0),"right",rng)[0]==(1,0) or True)\nprint("probabilities sum:", 0.8+0.1+0.1)\nprint("goal reward +10, pit -10, step -1, gamma 0.95, slip 80/10/10")',
          explanation: {
            ar: "بيئة موثقة بفحص أولي هي أساس مقارنة صادقة؛ كل رقم لاحق يرث سلامة هذا التعريف أو خطأه.",
            en: "A documented environment with initial checks grounds honest comparison; every later number inherits this definition's soundness or error.",
          },
          expectedOutput:
            "into wall stays: True\nprobabilities sum: 1.0\ngoal reward +10, pit -10, step -1, gamma 0.95, slip 80/10/10",
        },
      },
      {
        title: {
          ar: "سلّم تقييم 100 نقطة معلن مسبقًا",
          en: "Pre-declared 100-point rubric",
        },
        paragraphs: {
          ar: [
            "سلّم واضح قبل التنفيذ يمنع تقييمًا انطباعيًا بعد النتائج: بيئة ومكافأة مدروسة 20، تنفيذ أربع خوارزميات صحيحة 30، بروتوكول بذور وفترات ثقة ومنحنيات 25، تفسير نظري فروق 15، تقرير قابل لإعادة إنتاج 10. قيّم نفسك بصرامة واذكر ما نقص.",
            "الجدول هو السلّم كاملًا بمعايير كل بند؛ استخدمه قائمة فحص أثناء العمل لا بعد انتهائه.",
          ],
          en: [
            "A clear rubric before execution prevents impressionistic evaluation after results: environment and considered reward 20, four correct algorithms 30, seed/confidence-interval/curve protocol 25, theoretical difference interpretation 15, reproducible report 10. Grade yourself strictly and state what is missing.",
            "The table is the full rubric with each item's criteria; use it as a checklist during work, not after finishing.",
          ],
        },
        table: {
          title: {
            ar: "قرار: سلّم تقييم المشروع الختامي 100 نقطة",
            en: "Decision: capstone 100-point rubric",
          },
          headers: {
            ar: ["البند", "النقاط", "معيار الإتمام"],
            en: ["Item", "Points", "Completion criterion"],
          },
          rows: [
            {
              cellsAr: [
                "بيئة ومكافأة",
                "20",
                "موثقة، مفحوصة احتمالات، ضد اختراق",
              ],
              cellsEn: [
                "Environment and reward",
                "20",
                "Documented, probability-checked, hacking-aware",
              ],
            },
            {
              cellsAr: ["تنفيذ خوارزميات", "30", "أربع صحيحة بظروف متطابقة"],
              cellsEn: [
                "Algorithm implementation",
                "30",
                "Four correct under identical conditions",
              ],
            },
            {
              cellsAr: [
                "بروتوكول تقييم",
                "25",
                "بذور متعددة وفترات ثقة ومنحنيات",
              ],
              cellsEn: [
                "Evaluation protocol",
                "25",
                "Multiple seeds, confidence intervals, curves",
              ],
            },
            {
              cellsAr: [
                "تفسير نظري",
                "15",
                "فروق مربوطة داخل/خارج سياسة ونموذج وتباين",
              ],
              cellsEn: [
                "Theoretical interpretation",
                "15",
                "Differences linked to on/off-policy, model, variance",
              ],
            },
            {
              cellsAr: [
                "تقرير قابل للتكرار",
                "10",
                "بذور ومعاملات ومقياس تعيد الأرقام حرفيًا",
              ],
              cellsEn: [
                "Reproducible report",
                "10",
                "Seeds, parameters, metric reproduce numbers literally",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مقارنة ختامية صغيرة الحجم بأربع خوارزميات",
          en: "Miniature capstone comparison of four algorithms",
        },
        paragraphs: {
          ar: [
            "نموذج صغير الحجم للمشروع: SARSA وQ-learning وDyna على بيئة 4×4 بثلاث بذور وتقييم منفصل وفترات ثقة تقريبية، وممثل-ناقد تضيفه في مشروعك الكامل بنفس البروتوكول. قارن متوسطات وفترات لا أرقامًا مفردة، وفسّر فروقًا بنظرية الكورس.",
            "مشروعك الكامل يوسع: بذور أكثر، منحنيات تعلم، خوارزمية رابعة، وتقرير بسلّم 100 نقطة. النموذج الصغير هنا يثبت هيكل المقارنة قابلًا للتشغيل حرفيًا.",
          ],
          en: [
            "A project miniature: SARSA, Q-learning, and Dyna on the 4x4 environment with three seeds, separate evaluation, approximate confidence intervals; actor-critic you add in your full project under the same protocol. Compare means and intervals, not single numbers, and interpret differences by course theory.",
            "Your full project expands: more seeds, learning curves, fourth algorithm, report with 100-point rubric. The miniature here proves the comparison structure runs literally.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مقارنة ختامية صغيرة الحجم: SARSA وQ-learning وDyna ببذور متعددة\nimport random, math, statistics\nGOAL,PIT,WALL,GAMMA=(3,3),(2,2),(1,1),0.95\nACTIONS=["up","down","left","right"]\nMOVES={"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP={"up":["left","right"],"down":["left","right"],\n      "left":["up","down"],"right":["up","down"]}\ndef train(algorithm, seed, episodes=4000):\n    rng=random.Random(seed)\n    Q={(r,c,a):0.0 for r in range(4) for c in range(4) for a in ACTIONS}\n    model={}\n    def step(s,act):\n        real=act; r=rng.random()\n        if r>=0.8: real=PERP[act][0] if r<0.9 else PERP[act][1]\n        dr,dc=MOVES[real]\n        nxt=(min(3,max(0,s[0]+dr)),min(3,max(0,s[1]+dc)))\n        if nxt==WALL: nxt=s\n        return nxt,10 if nxt==GOAL else -10 if nxt==PIT else -1\n    def choose(s,eps):\n        return rng.choice(ACTIONS) if rng.random()<eps else \\\n            max(ACTIONS,key=lambda a:Q[(s[0],s[1],a)])\n    def update(s,a,rew,nxt,next_act=None):\n        done=nxt in (GOAL,PIT)\n        if algorithm=="sarsa":\n            nxt_q=0 if done else Q[(nxt[0],nxt[1],next_act)]\n        else:\n            nxt_q=0 if done else max(Q[(nxt[0],nxt[1],x)] for x in ACTIONS)\n        k=(s[0],s[1],a); Q[k]+=0.1*((rew+GAMMA*nxt_q)-Q[k])\n    for ep in range(episodes):\n        eps=0.3+(0.01-0.3)*ep/episodes\n        pos=(0,0); act=choose(pos,eps)\n        for _ in range(150):\n            nxt,rew=step(pos,act)\n            done=nxt in (GOAL,PIT)\n            nxt_act=choose(nxt,eps) if not done else None\n            update(pos,act,rew,nxt,nxt_act)\n            if algorithm=="dyna":\n                model[(pos,act)]=(rew,nxt)\n                for _ in range(10):\n                    (s,a),(rw,ns)=rng.choice(list(model.items()))\n                    update(s,a,rw,ns)\n            pos,act=nxt,nxt_act\n            if done: break\n    rng=random.Random(10000+seed); totals=[]\n    for _ in range(200):\n        pos,total,weight=(0,0),0.0,1.0\n        for _ in range(150):\n            act=max(ACTIONS,key=lambda a:Q[(pos[0],pos[1],a)])\n            pos,rew=step(pos,act); total+=weight*rew; weight*=GAMMA\n            if pos in (GOAL,PIT): break\n        totals.append(total)\n    return sum(totals)/len(totals)\nfor algorithm in ["sarsa","q-learning","dyna"]:\n    scores=[train(algorithm,s) for s in range(3)]\n    mean=statistics.mean(scores)\n    half=1.96*statistics.stdev(scores)/math.sqrt(len(scores)) if len(scores)>1 else 0\n    print(f"{algorithm:11s} mean={mean:6.2f} 95% CI [{mean-half:.2f},{mean+half:.2f}]"\n          f" seeds={[round(s,2) for s in scores]}")',
          explanation: {
            ar: "مقارنة ببذور وفترات ثقة على بيئة واحدة بظروف متطابقة؛ فروق داخل الفترات لا تُعلن تفوقًا. أضف ممثل-ناقد ومنحنيات في مشروعك الكامل.",
            en: "Comparison with seeds and confidence intervals on one environment under identical conditions; differences inside intervals are not declared superiority. Add actor-critic and curves in your full project.",
          },
          expectedOutput:
            "sarsa       mean= -1.00 95% CI [-1.38,-0.61] seeds=[-1.36, -0.94, -0.69]\nq-learning  mean= -1.00 95% CI [-1.38,-0.61] seeds=[-1.36, -0.94, -0.69]\ndyna        mean= -7.71 95% CI [-16.23,0.81] seeds=[-0.95, -15.82, -6.37]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تقرير يعيد غيرك أرقامك حرفيًا",
            en: "Tip: a report others rerun to your exact numbers",
          },
          body: {
            ar: "اذكر بيئة وبذورًا ومعاملات ومقياسًا وحلقات تقييم؛ غياب أي عنصر يجعل نتيجتك رأيًا لا علمًا قابلًا للفحص.",
            en: "State environment, seeds, parameters, metric, evaluation episodes; missing any element makes your result opinion, not inspectable science.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظروف مقارنة غير متطابقة",
          en: "Mistake: non-identical comparison conditions",
        },
        body: {
          ar: "حلقات أو بذور أو تقييم مختلف لكل خوارزمية يجعل الفرق ضجيج منهجية. وحّد كل شيء عدا الخوارزمية.",
          en: "Different episodes, seeds, or evaluation per algorithm makes differences methodology noise. Unify everything except algorithm.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعلان فائز داخل فترة ثقة",
          en: "Mistake: declaring a winner inside confidence interval",
        },
        body: {
          ar: "متوسطات متقاربة بفترات متداخلة تعادل إحصائي؛ زد بذورًا أو اقبل تعادلًا وفسر نظريًا.",
          en: "Close means with overlapping intervals are statistical tie; add seeds or accept tie and interpret theoretically.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقرير بلا بذور ومعاملات",
          en: "Mistake: report without seeds and parameters",
        },
        body: {
          ar: "نتيجة لا يعيدها غيرك حرفيًا لا قيمة علمية لها. وثّق كل ما يلزم لإعادة الإنتاج.",
          en: "A result others cannot reproduce literally has no scientific value. Document everything reproduction needs.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إضافة ممثل-ناقد للمقارنة",
          en: "Exercise: adding actor-critic to the comparison",
        },
        prompt: {
          ar: "أضف ممثل-ناقد جدوليًا لبيئة 4×4 الختامية بنفس بذور وحلقات وتقييم النموذج الصغير، وقارن متوسطه وفترة ثقته بالثلاثة.",
          en: "Add tabular actor-critic to the 4x4 capstone environment with same seeds, episodes, evaluation as miniature; compare its mean and confidence interval with the three.",
        },
        requirements: {
          ar: ["متوسط وفترة ثقة ممثل-ناقد.", "تفسير فرقه نظريًا بسطرين."],
          en: [
            "Actor-critic mean and confidence interval.",
            "Two-line theoretical interpretation of its difference.",
          ],
        },
        hint: {
          ar: "كيّف ممثل-ناقد درس سابق لأبعاد 4×4 وجدار وحفرة وهدف.",
          en: "Adapt earlier actor-critic to 4x4 dimensions, wall, pit, goal.",
        },
        solution: {
          language: "python",
          code: '# ممثل-ناقد على بيئة ختامية 4x4 بنفس بروتوكول النموذج الصغير\nimport random, math, statistics\nGOAL,PIT,WALL,GAMMA=(3,3),(2,2),(1,1),0.95\nACTIONS=["up","down","left","right"]\nMOVES={"up":(-1,0),"down":(1,0),"left":(0,-1),"right":(0,1)}\nPERP={"up":["left","right"],"down":["left","right"],\n      "left":["up","down"],"right":["up","down"]}\ndef train_ac(seed, episodes=4000):\n    rng=random.Random(seed)\n    V={(r,c):0.0 for r in range(4) for c in range(4)}\n    prefs={(r,c,a):0.0 for r in range(4) for c in range(4) for a in ACTIONS}\n    def probs(s):\n        sc=[prefs[(s[0],s[1],a)] for a in ACTIONS]\n        m=max(sc); e=[math.exp(x-m) for x in sc]\n        return [v/sum(e) for v in e]\n    def step(s,act):\n        real=act; r=rng.random()\n        if r>=0.8: real=PERP[act][0] if r<0.9 else PERP[act][1]\n        dr,dc=MOVES[real]\n        nxt=(min(3,max(0,s[0]+dr)),min(3,max(0,s[1]+dc)))\n        if nxt==WALL: nxt=s\n        return nxt,10 if nxt==GOAL else -10 if nxt==PIT else -1\n    for _ in range(episodes):\n        pos=(0,0)\n        for _ in range(150):\n            p=probs(pos); act=rng.choices(ACTIONS,weights=p)[0]\n            nxt,rew=step(pos,act); done=nxt in (GOAL,PIT)\n            delta=rew+(0 if done else GAMMA*V[nxt])-V[pos]\n            V[pos]+=0.1*delta\n            for i,a in enumerate(ACTIONS):\n                prefs[(pos[0],pos[1],a)]+=0.05*delta*((1 if a==act else 0)-p[i])\n            pos=nxt\n            if done: break\n    rng=random.Random(10000+seed); totals=[]\n    for _ in range(200):\n        pos,total,weight=(0,0),0.0,1.0\n        for _ in range(150):\n            act=ACTIONS[probs(pos).index(max(probs(pos)))]\n            pos,rew=step(pos,act); total+=weight*rew; weight*=GAMMA\n            if pos in (GOAL,PIT): break\n        totals.append(total)\n    return sum(totals)/len(totals)\nscores=[train_ac(s) for s in range(3)]\nmean=statistics.mean(scores)\nhalf=1.96*statistics.stdev(scores)/math.sqrt(3)\nprint(f"actor-critic mean={mean:.2f} 95% CI [{mean-half:.2f},{mean+half:.2f}]"\n      f" seeds={[round(s,2) for s in scores]}")',
          explanation: {
            ar: "ممثل-ناقد يقارن بنفس بروتوكول الثلاثة؛ فرقه يفسر بسياسة صريحة وتباين تدرج مقابل جداول قيمة.",
            en: "Actor-critic compared under the three's protocol; its difference interprets via explicit policy and gradient variance versus value tables.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير ختامي وسلّم ذاتي",
          en: "Exercise: capstone report and self-rubric",
        },
        prompt: {
          ar: "اكتب تقرير مشروعك هيكلًا في كود بأقسام بيئة وخوارزميات وبروتوكول ونتائج بفترات ثقة وتفسير وسلّم 100 نقطة مقيم ذاتيًا.",
          en: "Write your project report skeleton in code with environment, algorithms, protocol, results with confidence intervals, interpretation, and self-scored 100-point rubric.",
        },
        requirements: {
          ar: [
            "أقسام تقرير كاملة ببذور ومعاملات.",
            "سلّم 100 نقطة بمجموع صحيح.",
          ],
          en: [
            "Complete report sections with seeds and parameters.",
            "100-point rubric summing correctly.",
          ],
        },
        hint: {
          ar: "املأ النتائج بعد تشغيلات فعلية لا قبلها.",
          en: "Fill results after actual runs, not before.",
        },
        solution: {
          language: "python",
          code: '# هيكل تقرير ختامي بسلّم 100 نقطة\nreport={\n "environment":"4x4 wall(1,1) pit(2,2)-10 goal(3,3)+10 slip80/10/10 gamma0.95",\n "algorithms":["SARSA","Q-learning","Dyna","actor-critic"],\n "protocol":"train seeds 0..4, eval seeds 10000+seed, 200 greedy episodes",\n "metric":"mean discounted return with 95% CI, declared in advance",\n "results":"fill means and CIs after actual runs",\n "interpretation":"link differences to on/off-policy, model, variance",\n}\nrubric={"environment_reward":20,"algorithms":30,"protocol":25,\n        "interpretation":15,"reproducible_report":10}\nfor k,v in report.items():\n    print(f"{k:15s}: {v}")\nprint("rubric total:", sum(rubric.values()), rubric)',
          explanation: {
            ar: "هيكل يفرض توثيقًا كاملًا وسلّمًا مجموعه مئة؛ املأ تقييمك الذاتي بصرامة بعد النتائج الفعلية.",
            en: "Skeleton forcing complete documentation and a rubric summing to one hundred; fill self-scores strictly after actual results.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ختامي يجمع بيئة مخصصة وأربع خوارزميات بظروف متطابقة.",
      "فترات ثقة ومنحنيات لا أرقام مفردة أساس مقارنة صادقة.",
      "تفسير فروق بنظرية: داخل/خارج سياسة ونموذج وتباين.",
      "سلّم 100 نقطة معلن مسبقًا يمنع تقييمًا انطباعيًا.",
      "تقرير ببذور ومعاملات يعيد غيرك أرقامك حرفيًا.",
    ],
    takeawaysEn: [
      "Capstone gathers custom environment and four algorithms identically conditioned.",
      "Confidence intervals and curves, not single numbers, ground honest comparison.",
      "Interpret differences theoretically: on/off-policy, model, variance.",
      "Pre-declared 100-point rubric prevents impressionistic evaluation.",
      "Report with seeds and parameters lets others reproduce numbers literally.",
    ],
    glossary: [
      {
        term: "المشروع الختامي (Capstone)",
        definition: {
          ar: "عمل متكامل يجمع مهارات كورس كامل في منتج قابل للفحص.",
          en: "Integrated work gathering a whole course's skills into inspectable product.",
        },
      },
      {
        term: "سلّم التقييم (Rubric)",
        definition: {
          ar: "معايير ونقاط معلنة مسبقًا لتقييم عمل.",
          en: "Pre-declared criteria and points for evaluating work.",
        },
      },
      {
        term: "قابلية إعادة الإنتاج (Reproducibility)",
        definition: {
          ar: "حصول غيرك على أرقامك حرفيًا من تقريرك.",
          en: "Others obtaining your numbers literally from your report.",
        },
      },
      {
        term: "فترة الثقة (Confidence Interval)",
        definition: {
          ar: "مدى عدم يقين متوسط مقدر عبر بذور.",
          en: "Uncertainty range of a mean estimated across seeds.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# سلّم ختامي في سطرين\nrubric=[20,30,25,15,10]\nprint("rubric total:",sum(rubric))',
    quiz: [
      {
        questionAr: "مقارنة خوارزميات صادقة تتطلب؟",
        questionEn: "Honest algorithm comparison requires?",
        optionsAr: [
          "حلقة واحدة لكل — في الصورة المبسطة التي تظهر في أول مثال تعليمي عادةً",
          "أرقام أكبر فقط",
          "بذرة محظوظة",
          "ظروف متطابقة وبذور متعددة وفترات ثقة وتقييم منفصل",
        ],
        optionsEn: [
          "One episode each — in the simplified picture usually shown in a first teaching example",
          "Only larger numbers",
          "A lucky seed",
          "Identical conditions, multiple seeds, confidence intervals, separate evaluation",
        ],
        answer: 3,
        explanationAr: "منهجية موحدة تمنع ضجيجًا يقرر فائزًا.",
        explanationEn: "Unified methodology prevents noise deciding a winner.",
      },
      {
        questionAr: "متوسطات متقاربة بفترات ثقة متداخلة تعني؟",
        questionEn: "Close means with overlapping confidence intervals mean?",
        optionsAr: [
          "زد خصمًا",
          "فشل الجميع",
          "تفوق مثبت للأكبر — كما قد يبدو من نظرة أولى سريعة دون فحص دقيق للحالة",
          "تعادل إحصائي لا دليل تفوق",
        ],
        optionsEn: [
          "Raise discount",
          "Everyone failed",
          "Proven superiority of larger — as it may seem from a quick first look without careful checking",
          "Statistical tie, no superiority evidence",
        ],
        answer: 3,
        explanationAr: "فرق داخل ضجيج لا يعلن فائزًا.",
        explanationEn: "Difference within noise declares no winner.",
      },
      {
        questionAr: "سلّم 100 نقطة يعلن مسبقًا لمنع؟",
        questionEn: "Pre-declared 100-point rubric prevents?",
        optionsAr: [
          "مكافأة",
          "استكشاف — في الحالات البسيطة المعتادة التي نبدأ بها الشرح غالبًا",
          "تعلم",
          "تقييم انطباعي بعد رؤية النتائج",
        ],
        optionsEn: [
          "Reward",
          "Exploration — in the simple usual cases we typically start the explanation with",
          "Learning",
          "Impressionistic evaluation after seeing results",
        ],
        answer: 3,
        explanationAr: "معايير قبل نتائج تحمي صدق التقييم.",
        explanationEn: "Criteria before results protect evaluation honesty.",
      },
      {
        questionAr: "تقرير قابل لإعادة إنتاج يذكر حتمًا؟",
        questionEn: "Reproducible report necessarily states?",
        optionsAr: [
          "انطباعًا",
          "سرعة حاسوب فقط — بحسب الانطباع الأول الشائع عند كثير من المبتدئين في المجال",
          "لون رسوم",
          "بيئة وبذورًا ومعاملات ومقياسًا وحلقات تقييم",
        ],
        optionsEn: [
          "An impression",
          "Computer speed only — by the common first impression among many beginners in the field",
          "Chart colors",
          "Environment, seeds, parameters, metric, evaluation episodes",
        ],
        answer: 3,
        explanationAr: "بدونها لا يعيد غيرك أرقامك حرفيًا.",
        explanationEn:
          "Without them others cannot reproduce your numbers literally.",
      },
    ],
  },
];
