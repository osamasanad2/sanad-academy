import type { CourseLesson } from "@/data/course-types";

export const optimizationMathUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "momentum-nesterov-acceleration",
    titleAr: "الزخم ونستيروف (Momentum and Nesterov): كرة تتدحرج لا تتذبذب",
    titleEn: "Momentum and Nesterov: A Rolling Ball That Does Not Oscillate",
    summaryAr:
      "الزخم (Momentum) يمنح النزول ذاكرة: سرعة متراكمة تخمد التذبذب عبر جدران الوادي الضيق وتسرّع التقدم على طوله. تتعلم قاعدة السرعة ومعامل الزخم، وتسريع نستيروف (Nesterov Acceleration) الذي ينظر قبل القفز، وتقارنهما عدديًا بانحدار بسيط على وادٍ ضيق طويل.",
    summaryEn:
      "Momentum gives descent memory: accumulated velocity damping oscillation across a narrow valley's walls while speeding progress along it. You learn the velocity rule and momentum coefficient, Nesterov acceleration that looks before leaping, and you compare both numerically against plain descent on a long narrow valley.",
    duration: "80 دقيقة",
    source: "https://www.deeplearningbook.org/contents/optimization.html",
    prerequisitesAr: ["الانحدار التدرجي وجداول المعدل وSGD من الدروس السابقة."],
    prerequisitesEn: [
      "Gradient descent, schedules, and SGD from previous lessons.",
    ],
    objectivesAr: [
      "كتابة قاعدة تحديث الزخم (Momentum) بمتجه سرعة ومعامل μ.",
      "شرح كيف يخمد الزخم تذبذب الاتجاه الحاد ويسرّع الاتجاه اللطيف.",
      "تنفيذ زخم ونستيروف (Nesterov) ومقارنتهما بنزول بسيط عدديًا.",
      "اختيار معامل زخم عملي وفهم أثر اقترابه من واحد.",
      "تشخيص متى يضر الزخم: تجاوز قاع ضيق أو منحنى حاد مفاجئ.",
    ],
    objectivesEn: [
      "Write the momentum update with velocity vector and coefficient μ.",
      "Explain how momentum damps sharp-direction oscillation and speeds gentle progress.",
      "Implement momentum and Nesterov, comparing numerically with plain descent.",
      "Choose a practical momentum coefficient and understand near-one effects.",
      "Diagnose when momentum hurts: overshooting narrow valleys or sudden sharp bends.",
    ],
    explanationAr: [
      "كرة تتدحرج في وادٍ ضيق طويل لا تغير اتجاهها كل لحظة مع كل ميل صغير؛ كتلتها وسرعتها تحملانها على طول الوادي وتخمدان ارتدادها بين الجدران. الزخم (Momentum) ينقل الفكرة إلى النزول: احتفظ بمتجه سرعة v يتراكم من التدرجات السابقة: v ← μv - η∇f(w)، ثم w ← w + v. المعامل μ بين صفر وواحد يحدد ذاكرة السرعة: صفر يعيد النزول البسيط، و0.9 شائع عمليًا، وقرب واحد ذاكرة طويلة قد تتجاوز المنعطفات. التدرجات المتفقة الاتجاه تتراكم فتسرع، والمتعاكسة عبر جدران الوادي تتلاشى فتخمد.",
      "تسريع نستيروف (Nesterov Acceleration) تحسين ذكي: بدل حساب التدرج عند الموضع الحالي ثم القفز بالسرعة، احسبه عند الموضع المتوقع بعد خطوة السرعة، كمن ينظر إلى حيث سيهبط قبل القفز فيصحح مساره مبكرًا. نظريًا يحسّن معدل التقارب في مسائل محدبة ناعمة من رتبة أبطأ إلى أسرع، وعمليًا يقلل التجاوز حول القاع. الصيغ المكافئة متعددة في المكتبات، فانتبه عند نقل وصفة بين إطارين: قد يختلف موضع حساب التدرج ومعنى معدل التعلم رغم اسم الطريقة نفسه.",
      "الزخم ليس مجانيًا: سرعة متراكمة قد تتجاوز قاعًا ضيقًا وتصعد الجدار المقابل قبل أن تخمد، ومعدل تعلم كان آمنًا بلا زخم قد ينفجر معه لأن الخطوة الفعالة تكبر بعامل يقارب 1/(1-μ). عند إضافة زخم 0.9 خفّض المعدل غالبًا وراقب. وفي مسائل ضجيجها عالٍ قد يراكم الزخم ضجيجًا قديمًا لا إشارة. القاعدة: زخم لوديان ضيقة ومسارات متذبذبة، وحذر عند منعطفات حادة وقيعان ضيقة وقرب نهاية التدريب حيث يفيد تخفيضه أو تناقص المعدل.",
    ],
    explanationEn: [
      "A ball rolling in a long narrow valley does not change direction every instant with each small tilt; its mass and velocity carry it along the valley and damp bouncing between walls. Momentum transfers this to descent: keep a velocity vector v accumulating past gradients: v ← μv - η∇f(w), then w ← w + v. Coefficient μ between zero and one sets velocity memory: zero restores plain descent, 0.9 is practical common, near one is long memory possibly overshooting bends. Agreeing gradients accumulate and accelerate; opposing ones across valley walls cancel and damp.",
      "Nesterov acceleration is a smart refinement: instead of gradient at the current position then leaping with velocity, compute it at the anticipated position after the velocity step, like looking where you will land before jumping and correcting early. Theoretically it improves convergence rate on smooth convex problems from a slower to faster order; practically it reduces valley overshoot. Equivalent formulations vary across libraries, so beware porting recipes between frameworks: gradient position and learning rate meaning may differ despite the same method name.",
      "Momentum is not free: accumulated velocity can overshoot a narrow valley and climb the opposite wall before damping, and a rate safe without momentum may explode with it because effective step grows by about 1/(1-μ). Adding momentum 0.9, usually lower the rate and watch. In high-noise problems momentum may accumulate old noise, not signal. Rule: momentum for narrow valleys and oscillating paths; caution at sharp bends, narrow valleys, and near training's end where reducing it or decaying rate helps.",
    ],
    sections: [
      {
        title: {
          ar: "وادٍ ضيق: بسيط مقابل زخم مقابل نستيروف (Narrow Valley: Plain vs Momentum vs Nesterov)",
          en: "Narrow Valley: Plain vs Momentum vs Nesterov",
        },
        paragraphs: {
          ar: [
            "دالة f(x,y)=x^2+25y^2 وادٍ أضيق بخمسة وعشرين ضعفًا في اتجاه y. نزول بسيط بمعدل آمن للاتجاه الحاد يزحف في الاتجاه اللطيف، وبمعدل سريع للطيف ينفجر عبر الحاد. الزخم يحل المعضلة: تذبذب y المتعاكس يتلاشى في السرعة، وتقدم x المتفق يتراكم فيسرع. نستيروف ينظر موضع الهبوط فيصحح أبكر. شغّل الثلاثة من البداية نفسها وعدد الخطوات نفسه واطبع الخسارة النهائية والموضع، وقارن بصدق مع ذكر معدلات كل طريقة لأن ضبطها جزء من المقارنة.",
            "لاحظ أن الزخم يحتاج معدلًا أصغر من البسيط غالبًا لأن سرعته تضخم الخطوة الفعالة. مقارنة عادلة تضبط كل طريقة ضبطًا معقولًا ثم تحكم، لا تفرض أرقامًا واحدة على طرق مختلفة الطبيعة. هذا درس منهجي عام: خوارزمية بمعدل مضبوط تهزم خوارزمية أفضل نظريًا بمعدل مهمل، وتقارير المقارنة الصادقة تذكر جهد الضبط لكل طرف.",
          ],
          en: [
            "Function f(x,y)=x^2+25y^2 is a valley twenty-five times narrower in y. Plain descent at a rate safe for the sharp direction crawls in the gentle one; at a rate fast for gentle it explodes across sharp. Momentum resolves the dilemma: opposing y oscillation cancels in velocity, agreeing x progress accumulates and speeds. Nesterov looks at the landing spot correcting earlier. Run all three from the same start and step count, printing final loss and position, comparing honestly with each method's rates stated because tuning is part of comparison.",
            "Notice momentum usually needs a smaller rate than plain because velocity amplifies effective step. Fair comparison tunes each method reasonably then judges, never imposing identical numbers on differently-natured methods. General methodological lesson: a tuned algorithm beats a theoretically better one with neglected rate, and honest comparison reports state tuning effort per side.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# وادٍ ضيق: نزول بسيط وزخم ونستيروف\ndef f(x, y):\n    return x * x + 25 * y * y\n\ndef grad(x, y):\n    return (2 * x, 50 * y)\n\ndef plain(steps=60, eta=0.03):\n    x, y = 4.0, 1.0\n    for _ in range(steps):\n        gx, gy = grad(x, y)\n        x, y = x - eta * gx, y - eta * gy\n    return x, y\n\ndef momentum(steps=60, eta=0.01, mu=0.9):\n    x, y, vx, vy = 4.0, 1.0, 0.0, 0.0\n    for _ in range(steps):\n        gx, gy = grad(x, y)\n        vx, vy = mu * vx - eta * gx, mu * vy - eta * gy\n        x, y = x + vx, y + vy\n    return x, y\n\ndef nesterov(steps=60, eta=0.01, mu=0.9):\n    x, y, vx, vy = 4.0, 1.0, 0.0, 0.0\n    for _ in range(steps):\n        gx, gy = grad(x + mu * vx, y + mu * vy)  # نظر قبل القفز\n        vx, vy = mu * vx - eta * gx, mu * vy - eta * gy\n        x, y = x + vx, y + vy\n    return x, y\n\nfor name, method in [("plain", plain), ("momentum", momentum), ("nesterov", nesterov)]:\n    x, y = method()\n    print(f"{name:<10} x={x:+.3f} y={y:+.3f} loss={f(x, y):.5f}")',
          explanation: {
            ar: "نعرّف الوادي الضيق وتدرجه وثلاث طرق من البداية نفسها ستين خطوة بمعدلات مضبوطة لكل طريقة. نستيروف يحسب التدرج عند الموضع المتوقع بعد السرعة. قارن الخسارة النهائية والبعد عن الأصل بين الطرق الثلاث.",
            en: "We define the narrow valley, its gradient, and three methods from the same start for sixty steps with per-method tuned rates. Nesterov computes gradient at the anticipated post-velocity position. Compare final loss and distance from origin across methods.",
          },
          expectedOutput:
            "plain      x=+0.098 y=+0.000 loss=0.00954\nmomentum   x=+0.006 y=+0.032 loss=0.02524\nnesterov   x=+0.032 y=-0.000 loss=0.00099",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "اضبط كل طريقة بعدل (Tune Each Method Fairly)",
            en: "Tune Each Method Fairly",
          },
          body: {
            ar: "فرض معدل واحد على طرق مختلفة الطبيعة مقارنة ظالمة. اضبط كل طريقة ضبطًا معقولًا واذكر أرقامها، ثم احكم على الأداء والكلفة وجهد الضبط معًا.",
            en: "Imposing one rate on differently-natured methods is an unfair comparison. Tune each reasonably, state its numbers, then judge performance, cost, and tuning effort together.",
          },
        },
      },
      {
        title: {
          ar: "معامل الزخم وذاكرة السرعة (Momentum Coefficient and Velocity Memory)",
          en: "Momentum Coefficient and Velocity Memory",
        },
        paragraphs: {
          ar: [
            "معامل μ=0.9 يعني أن تدرجًا قبل عشر خطوات ما زال يساهم بوزن 0.9^10 أي نحو ثلث وزنه الأصلي: ذاكرة فعالة بعشرات الخطوات. μ=0.99 ذاكرة بمئات الخطوات قد تتجاوز منعطفات وتقاوم تغيير الاتجاه عند الحاجة. ابدأ بـ 0.9 في معظم مهام التعلم العميق، وجرّب 0.95 أو 0.99 مع تناقص معدل ومراقبة، واخفضه عند تذبذب متزايد أو تجاوز متكرر للقاع. الزخم والمعدل والجدول ثلاثي يضبط معًا لا فرادى.",
            "في SGD صاخب يعمل الزخم أيضًا مرشح تنعيم: متوسط متحرك للتدرجات يقلل رقص العينات ويبرز إشارة الاتجاه الثابت. لهذا ثنائية SGD مع زخم 0.9 وجدول متناقص وصفة كلاسيكية قوية في رؤية الحاسوب حتى اليوم، تنافس آدم وتتفوق عليه أحيانًا في تعميم نهائي رغم بساطتها. لا تستهن ببساطة مجربة مضبوطة جيدًا أمام حداثة معقدة مهملة الضبط.",
          ],
          en: [
            "Coefficient μ=0.9 means a gradient from ten steps ago still contributes weight 0.9^10, about a third of original: effective memory of tens of steps. μ=0.99 is hundreds of steps' memory possibly overshooting bends and resisting needed direction changes. Start at 0.9 for most deep learning, try 0.95 or 0.99 with rate decay and watching, lower it on growing oscillation or repeated valley overshoot. Momentum, rate, and schedule are a trio tuned together, not separately.",
            "In noisy SGD momentum also smooths: a moving average of gradients reducing sample dancing and highlighting steady direction signal. Hence SGD with momentum 0.9 and decaying schedule is a strong classic computer-vision recipe still today, rivaling Adam and sometimes beating its final generalization despite simplicity. Never underestimate well-tuned tried simplicity against complex novelty with neglected tuning.",
          ],
        },
        table: {
          title: {
            ar: "معامل الزخم وأثره (Momentum Coefficient Effects)",
            en: "Momentum Coefficient Effects",
          },
          headers: {
            ar: ["μ", "الذاكرة", "الأثر النموذجي"],
            en: ["μ", "Memory", "Typical effect"],
          },
          rows: [
            {
              cellsAr: ["0", "لا ذاكرة", "نزول بسيط يتذبذب في الوديان الضيقة"],
              cellsEn: [
                "0",
                "None",
                "Plain descent oscillating in narrow valleys",
              ],
            },
            {
              cellsAr: [
                "0.9",
                "عشرات الخطوات",
                "توازن عملي شائع في التعلم العميق",
              ],
              cellsEn: [
                "0.9",
                "Tens of steps",
                "Common practical deep learning balance",
              ],
            },
            {
              cellsAr: [
                "0.99",
                "مئات الخطوات",
                "تسريع قوي وخطر تجاوز المنعطفات",
              ],
              cellsEn: [
                "0.99",
                "Hundreds of steps",
                "Strong acceleration, bend overshoot risk",
              ],
            },
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "بسيط وزخم ونستيروف (Plain, Momentum, Nesterov)",
          en: "Plain, Momentum, Nesterov",
        },
        headers: {
          ar: ["الطريقة", "الفكرة", "موضع التدرج"],
          en: ["Method", "Idea", "Gradient position"],
        },
        rows: [
          {
            cellsAr: [
              "بسيط (Plain)",
              "خطوة عكس التدرج الحالي",
              "الموضع الحالي",
            ],
            cellsEn: [
              "Plain",
              "Step against current gradient",
              "Current position",
            ],
          },
          {
            cellsAr: [
              "زخم (Momentum)",
              "سرعة متراكمة من تدرجات سابقة",
              "الموضع الحالي",
            ],
            cellsEn: [
              "Momentum",
              "Velocity accumulated from past gradients",
              "Current position",
            ],
          },
          {
            cellsAr: [
              "نستيروف (Nesterov)",
              "سرعة مع نظر قبل القفز",
              "الموضع المتوقع بعد السرعة",
            ],
            cellsEn: [
              "Nesterov",
              "Velocity with look-before-leap",
              "Anticipated post-velocity position",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "زخم بمعدل قديم ينفجر (Momentum with Old Rate Explodes)",
          en: "Momentum with Old Rate Explodes",
        },
        body: {
          ar: "الخطوة الفعالة تكبر بنحو 1/(1-μ)، فمعدل آمن بلا زخم قد يدمر معه. خفّض المعدل عند إضافة زخم وراقب أول خطوات.",
          en: "Effective step grows by about 1/(1-μ), so a rate safe without momentum may destroy with it. Lower the rate when adding momentum and watch early steps.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تجاوز قاع ضيق (Overshooting a Narrow Valley)",
          en: "Overshooting a Narrow Valley",
        },
        body: {
          ar: "سرعة متراكمة قد تعبر القاع وتصعد الجدار المقابل مرارًا. تناقص معدل أو خفض زخم قرب النهاية يهدئ الاستقرار.",
          en: "Accumulated velocity can cross the valley and climb the opposite wall repeatedly. Rate decay or lower late momentum calms settling.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "صيغ مكتبات مختلفة (Library Formulas Differ)",
          en: "Library Formulas Differ",
        },
        body: {
          ar: "اسم نستيروف واحد وصيغ مكافئة متعددة تختلف بموضع التدرج ومعنى المعدل. تحقق من توثيق مكتبتك قبل نقل أرقام وصفة منشورة.",
          en: "One Nesterov name, multiple equivalent formulas differing in gradient position and rate meaning. Check your library docs before porting published recipe numbers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "امسح معامل الزخم (Sweep Momentum Coefficient)",
          en: "Sweep Momentum Coefficient",
        },
        prompt: {
          ar: "على الوادي الضيق من الدرس شغّل الزخم بمعاملات 0 و0.5 و0.9 و0.99 بمعدل ثابت مناسب واطبع الخسارة النهائية لكل معامل.",
          en: "On the lesson's narrow valley run momentum with coefficients 0, 0.5, 0.9, and 0.99 at a suitable fixed rate, printing final loss per coefficient.",
        },
        hint: {
          ar: "غيّر μ فقط وثبّت البداية والمعدل والخطوات.",
          en: "Vary only μ, fixing start, rate, and steps.",
        },
        solution: {
          language: "python",
          code: 'def f(x, y):\n    return x * x + 25 * y * y\n\ndef run(mu, steps=60, eta=0.01):\n    x, y, vx, vy = 4.0, 1.0, 0.0, 0.0\n    for _ in range(steps):\n        vx, vy = mu * vx - eta * 2 * x, mu * vy - eta * 50 * y\n        x, y = x + vx, y + vy\n    return f(x, y)\n\nfor mu in [0.0, 0.5, 0.9, 0.99]:\n    print(f"mu={mu:<5} final loss={run(mu):.5f}")',
          explanation: {
            ar: "معامل صفر نزول بسيط بطيء، و0.9 توازن سريع مستقر، و0.99 قد يتجاوز أو يتذبذب بحسب المعدل، فالذاكرة الأطول ليست دائمًا أفضل.",
            en: "Zero is slow plain descent, 0.9 a fast stable balance, 0.99 may overshoot or oscillate depending on rate; longer memory is not always better.",
          },
        },
      },
      {
        title: {
          ar: "زخم مع SGD صاخب (Momentum with Noisy SGD)",
          en: "Momentum with Noisy SGD",
        },
        prompt: {
          ar: "طبّق SGD بزخم 0.9 على بيانات الخط من درس الدفعات وقارن خسارته النهائية بـ SGD بلا زخم عند الخطوات والمعدل نفسيهما.",
          en: "Apply SGD with momentum 0.9 to the batch lesson's line data and compare final loss against momentum-free SGD at identical steps and rate.",
        },
        hint: {
          ar: "سرعة واحدة تتراكم من تدرجات عينات مفردة.",
          en: "One velocity accumulates single-sample gradients.",
        },
        solution: {
          language: "python",
          code: 'import random\nrandom.seed(11)\ndata = [(x, 2 * x + random.uniform(-0.5, 0.5)) for x in range(1, 21)]\n\ndef loss(w):\n    return sum((w * x - y) ** 2 for x, y in data) / len(data)\n\ndef run(mu, steps=200, eta=0.005):\n    random.seed(5)\n    w, v = 0.0, 0.0\n    for _ in range(steps):\n        x, y = random.choice(data)\n        v = mu * v - eta * 2 * x * (w * x - y)\n        w += v\n    return w, loss(w)\n\nfor mu in [0.0, 0.9]:\n    w, value = run(mu)\n    print(f"mu={mu} w={w:.3f} loss={value:.4f}")',
          explanation: {
            ar: "الزخم ينعّم ضجيج العينات بمتوسط متحرك فيستقر المسار أهدأ حول الحل من SGD الخام عند الميزانية نفسها.",
            en: "Momentum smooths sample noise with a moving average, settling calmer around the solution than raw SGD at the same budget.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الزخم سرعة متراكمة: متفقة تسرع ومتعاكسة عبر الجدران تتلاشى.",
      "نستيروف يحسب التدرج عند موضع الهبوط المتوقع فيصحح مبكرًا.",
      "معامل 0.9 بداية عملية، وقرب واحد ذاكرة طويلة خطر تجاوز.",
      "أضف زخمًا وخفّض المعدل: الخطوة الفعالة تكبر بنحو 1/(1-μ).",
    ],
    takeawaysEn: [
      "Momentum is accumulated velocity: agreeing speeds, opposing across walls cancels.",
      "Nesterov computes gradient at the anticipated landing spot, correcting early.",
      "Coefficient 0.9 is a practical start; near one is long memory with overshoot risk.",
      "Add momentum and lower rate: effective step grows by about 1/(1-μ).",
    ],
    glossary: [
      {
        term: "Momentum",
        termAr: "الزخم",
        definition: {
          ar: "سرعة متراكمة من تدرجات سابقة تخمد التذبذب وتسرع التقدم المتفق.",
          en: "Velocity accumulated from past gradients damping oscillation, speeding agreeing progress.",
        },
      },
      {
        term: "Velocity Vector",
        termAr: "متجه السرعة",
        definition: {
          ar: "حالة الطريقة التي تحمل اتجاه وحجم الحركة المتراكمة.",
          en: "Method state carrying accumulated motion direction and size.",
        },
      },
      {
        term: "Nesterov Acceleration",
        termAr: "تسريع نستيروف",
        definition: {
          ar: "زخم يحسب التدرج عند الموضع المتوقع بعد السرعة لا الحالي.",
          en: "Momentum computing gradient at anticipated post-velocity position, not current.",
        },
      },
      {
        term: "Momentum Coefficient",
        termAr: "معامل الزخم",
        definition: {
          ar: "رقم μ بين صفر وواحد يحدد طول ذاكرة السرعة.",
          en: "Number μ between zero and one setting velocity memory length.",
        },
      },
      {
        term: "Overshoot",
        termAr: "التجاوز",
        definition: {
          ar: "عبور القاع بفعل سرعة متراكمة وصعود الجدار المقابل.",
          en: "Crossing the valley from accumulated velocity, climbing the opposite wall.",
        },
      },
    ],
    code: '# الزخم مبسطًا: سرعة تتراكم في وادٍ ضيق\ndef f(x, y):\n    return x * x + 25 * y * y\n\nx, y, vx, vy = 4.0, 1.0, 0.0, 0.0\neta, mu = 0.01, 0.9\nfor step in range(61):\n    if step % 20 == 0:\n        print(f"step={step:<3} x={x:+.3f} y={y:+.3f} loss={f(x, y):.4f}")\n    vx, vy = mu * vx - eta * 2 * x, mu * vy - eta * 50 * y\n    x, y = x + vx, y + vy',
    quiz: [
      {
        questionAr:
          "الزخم يخمد تذبذب الوادي الضيق لأن تدرجات الجدران المتعاكسة:",
        questionEn:
          "Momentum damps narrow-valley oscillation because opposing wall gradients:",
        optionsAr: [
          "تتلاشى جزئيًا في السرعة المتراكمة",
          "تتراكم فتضخم التذبذب",
          "تلغي دالة الخسارة نفسها",
          "توقف حساب التدرج نهائيًا دون أي استثناء يذكر أبدًا",
        ],
        optionsEn: [
          "Partially cancel in accumulated velocity",
          "Accumulate amplifying oscillation",
          "Cancel the loss function itself",
          "Stop gradient computation entirely without any exception ever",
        ],
        answer: 0,
        explanationAr:
          "اتجاهات متعاكسة متناوبة تلغي بعضها في متوسط السرعة، بينما تقدم القاع المتفق يتراكم.",
        explanationEn:
          "Alternating opposing directions cancel in velocity average, while agreeing valley progress accumulates.",
      },
      {
        questionAr: "نستيروف يختلف عن الزخم العادي بأنه يحسب التدرج:",
        questionEn:
          "Nesterov differs from plain momentum by computing gradient:",
        optionsAr: [
          "عند نقطة عشوائية بعيدة",
          "عند الموضع المتوقع بعد خطوة السرعة",
          "بعد انتهاء التدريب كله",
          "دون أي بيانات تدريب إطلاقًا مهما كانت طبيعة المسألة المدروسة",
        ],
        optionsEn: [
          "At a far random point",
          "At the anticipated post-velocity position",
          "After all training ends",
          "With absolutely no training data whatever the studied problem's nature",
        ],
        answer: 1,
        explanationAr: "النظر قبل القفز يصحح المسار مبكرًا ويقلل تجاوز القاع.",
        explanationEn:
          "Looking before leaping corrects the path early and reduces valley overshoot.",
      },
      {
        questionAr: "عند إضافة زخم 0.9 يجب غالبًا:",
        questionEn: "When adding momentum 0.9 you should usually:",
        optionsAr: [
          "رفع معدل التعلم عشرة أضعاف في كل مسألة وكل بيانات متاحة",
          "تثبيت المعدل دون أي مراقبة",
          "تخفيض معدل التعلم ومراقبة البداية",
          "حذف جدول التناقص نهائيًا",
        ],
        optionsEn: [
          "Raise learning rate tenfold in every problem and all available data",
          "Fix the rate with no watching",
          "Lower learning rate and watch the start",
          "Delete the decay schedule entirely",
        ],
        answer: 2,
        explanationAr:
          "الخطوة الفعالة تكبر بنحو عشرة أضعاف عند μ=0.9، فالمعدل القديم قد ينفجر.",
        explanationEn:
          "Effective step grows about tenfold at μ=0.9, so the old rate may explode.",
      },
      {
        questionAr: "معامل زخم قريب جدًا من واحد يعني:",
        questionEn: "A momentum coefficient very near one means:",
        optionsAr: [
          "تدرجًا غير قابل للحساب أبدًا بصورة مطلقة لا تقبل أي تقييد",
          "نزولًا بسيطًا بلا أي ذاكرة",
          "خسارة صفرًا مضمونة فورًا",
          "ذاكرة سرعة طويلة وخطر تجاوز منعطفات",
        ],
        optionsEn: [
          "Gradient never computable in an absolute way allowing no qualification",
          "Plain descent with no memory",
          "Guaranteed instant zero loss",
          "Long velocity memory, bend overshoot risk",
        ],
        answer: 3,
        explanationAr:
          "تدرجات قديمة كثيرة تبقى مؤثرة فتقاوم تغيير الاتجاه عند المنعطفات الحادة.",
        explanationEn:
          "Many old gradients stay influential, resisting direction change at sharp bends.",
      },
    ],
  },
  {
    slug: "adam-rmsprop-adagrad-adaptive",
    titleAr:
      "آدم وRMSProp وAdaGrad (Adam, RMSProp, AdaGrad): معدل تعلم لكل معامل",
    titleEn: "Adam, RMSProp, and AdaGrad: A Learning Rate per Parameter",
    summaryAr:
      "الطرق التكيفية (Adaptive Methods) تمنح كل معامل معدل تعلم خاصًا بحسب تاريخ تدرجاته: AdaGrad يتراكم فيتوقف، وRMSProp ينسى تدريجيًا، وآدم (Adam) يجمع زخمًا وتكييفًا مع تصحيح انحياز. تنفذ الثلاثة من الصفر وتقارنها على وادٍ ضيق ومسألة متناثرة التدرجات.",
    summaryEn:
      "Adaptive methods give each parameter its own learning rate from its gradient history: AdaGrad accumulates and stalls, RMSProp forgets gradually, and Adam combines momentum with adaptation plus bias correction. You implement all three from scratch and compare them on a narrow valley and a sparse-gradient problem.",
    duration: "85 دقيقة",
    source: "https://arxiv.org/abs/1412.6980",
    prerequisitesAr: ["الزخم وSGD وجداول المعدل من الدروس السابقة."],
    prerequisitesEn: ["Momentum, SGD, and schedules from previous lessons."],
    objectivesAr: [
      "شرح فكرة معدل خاص لكل معامل بحسب تاريخ مربعات تدرجاته.",
      "تنفيذ AdaGrad وRMSProp وآدم (Adam) من الصفر بصيغها الكاملة.",
      "شرح تصحيح الانحياز (Bias Correction) في آدم وسبب الحاجة إليه.",
      "مقارنة الطرق التكيفية عدديًا على وادٍ ضيق وتدرجات متناثرة.",
      "اختيار بين آدم وSGD بزخم بحسب طبيعة المسألة والتعميم.",
    ],
    objectivesEn: [
      "Explain per-parameter rates from squared-gradient history.",
      "Implement AdaGrad, RMSProp, and Adam from scratch with full formulas.",
      "Explain Adam's bias correction and why it is needed.",
      "Compare adaptive methods numerically on a narrow valley and sparse gradients.",
      "Choose between Adam and momentum SGD by problem nature and generalization.",
    ],
    explanationAr: [
      "معامل يتدرج بعنف دائمًا يحتاج خطوات أصغر، ومعامل نادر التدرج يحتاج خطوات أكبر عندما يظهر. الطرق التكيفية (Adaptive Methods) تنفذ هذا الحدس: تتبع لكل معامل متوسط مربعات تدرجاته، واقسم خطوته على جذر ذلك المتوسط، فيصغر معدل الحاد ويكبر معدل النادر تلقائيًا. AdaGrad يجمع مربعات كل التدرجات السابقة جمعًا لا ينسى، فيتناقص معدله حتى يتجمد التعلم عمليًا في تدريب طويل، لكنه ممتاز لتدرجات متناثرة (Sparse Gradients) كتضمينات الكلمات النادرة. RMSProp يصلح التجمد بمتوسط متحرك أسي ينسى القديم تدريجيًا بعامل اضمحلال قرب 0.9.",
      "آدم (Adam) واسمه من تقدير العزوم التكيفي (Adaptive Moment Estimation) يجمع فكرتين: عزم أول m متوسط متحرك للتدرج نفسه كزخم منعم، وعزم ثانٍ v متوسط متحرك لمربعات التدرج كتكييف RMSProp، وخطوة η مضروبة في m مقسومًا على جذر v. ولأن m وv يبدآن من صفر فهما منحازان نحو الصفر أول التدريب، فيصحح آدم انحيازهما (Bias Correction) بالقسمة على (1-β^t) حيث t رقم الخطوة. ثوابت شائعة: β1=0.9 للعزم الأول وβ2=0.999 للثاني وε صغير لمنع قسمة على صفر. آدم متسامح مع معدل التعلم وسريع بداية، فصار افتراضيًا في مهام كثيرة خاصة معالجة اللغة والمحوّلات.",
      "لكن التكييف ليس تفوقًا مطلقًا: في رؤية الحاسوب كثيرًا ما يعمّم SGD بزخم وجدول مضبوط أفضل نهائيًا من آدم رغم بطء بدايته، وآدم قد يستقر في قيعان حادة أو يحتاج تناقص معدل وإيقاف وزن (Weight Decay) مضبوطين بعناية، ونسخته آدمW (AdamW) تفصل إيقاف الوزن عن التدرج إصلاحًا معروفًا. القاعدة العملية: ابدأ بآدم لخط أساس سريع ومسائل متناثرة ولغة، وجرّب SGD بزخم عندما يهم التعميم النهائي وتملك وقت ضبط، واحكم دائمًا بأداء تحقق موثق لا بسمعة الطريقة.",
    ],
    explanationEn: [
      "A parameter always gradienting violently needs smaller steps; a rarely-gradienting one needs larger steps when it appears. Adaptive methods implement this intuition: track each parameter's mean squared gradient, divide its step by that mean's square root, so sharp parameters shrink and rare ones grow automatically. AdaGrad sums all past squared gradients never forgetting, its rate decaying until learning practically freezes in long training, yet excellent for sparse gradients like rare word embeddings. RMSProp fixes freezing with an exponential moving average forgetting the old gradually at decay near 0.9.",
      "Adam, from Adaptive Moment Estimation, combines two ideas: first moment m, a moving average of the gradient itself like smoothed momentum, and second moment v, a moving average of squared gradients like RMSProp adaptation, stepping η times m over square root of v. Since m and v start at zero they are biased toward zero early, so Adam bias-corrects them dividing by (1-β^t) where t is step number. Common constants: β1=0.9 first moment, β2=0.999 second, small ε preventing division by zero. Adam forgives learning rate choice and starts fast, becoming default in many tasks especially language processing and transformers.",
      "Adaptation is not absolute superiority: in computer vision momentum SGD with tuned schedule often generalizes better finally than Adam despite slower start, and Adam may settle in sharp valleys or need carefully tuned rate decay and weight decay, its AdamW variant decoupling weight decay from gradient as a known fix. Practical rule: start Adam for fast baselines, sparse problems, and language; try momentum SGD when final generalization matters and tuning time exists; always judge by documented validation performance, not method reputation.",
    ],
    sections: [
      {
        title: {
          ar: "ثلاث طرق تكيفية من الصفر (Three Adaptive Methods from Scratch)",
          en: "Three Adaptive Methods from Scratch",
        },
        paragraphs: {
          ar: [
            "على الوادي الضيق نفسه f(x,y)=x^2+25y^2 نفّذ AdaGrad وRMSProp وآدم بمعدلات أساسية مضبوطة لكل طريقة، من البداية والخطوات نفسيهما. لاحظ كيف يصغّر التكييف خطوات اتجاه y الحاد تلقائيًا دون أن تخبره أي اتجاه حاد: تاريخ مربعات التدرج يكشف الحدة بنفسه. هذه هي عبقرية التكييف: ضبط لكل معامل مستنتج من البيانات لا من حدس المهندس، وهو ما يجعله قويًا عندما تختلف مقاييس المعاملات اختلافًا هائلًا كطبقات شبكة عميقة.",
            "راقب AdaGrad خاصة عبر خطوات كثيرة: معدله الفعال يتناقص بلا عودة لأن مجموع المربعات لا ينقص أبدًا، فيتباطأ تقدمه أخيرًا حتى التجمد. RMSProp وآدم بنسيانهما الأسي يبقيان معدلًا حيًا يستجيب لتغير التدرجات. اختيار عامل الاضمحلال قرار ذاكرة: أقرب لواحد ذاكرة أطول واستقرار أكبر وبطء تكيف مع تغير مفاجئ، والعكس بالعكس.",
          ],
          en: [
            "On the same narrow valley f(x,y)=x^2+25y^2 implement AdaGrad, RMSProp, and Adam with per-method tuned base rates, same start and steps. Notice adaptation shrinking sharp y-direction steps automatically without being told which direction is sharp: squared-gradient history reveals sharpness itself. That is adaptation's genius: per-parameter tuning inferred from data, not engineer intuition, powerful when parameter scales differ hugely as in deep network layers.",
            "Watch AdaGrad across many steps especially: its effective rate decays irreversibly because the squared sum never decreases, progress slowing finally to freezing. RMSProp and Adam with exponential forgetting keep a living rate responding to gradient changes. Decay factor is a memory decision: nearer one, longer memory, more stability, slower adaptation to sudden change, and vice versa.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# AdaGrad وRMSProp وآدم على وادٍ ضيق\nimport math\n\ndef f(x, y):\n    return x * x + 25 * y * y\n\ndef grad(x, y):\n    return (2 * x, 50 * y)\n\ndef adagrad(steps=80, eta=0.5):\n    x, y, gx2, gy2 = 4.0, 1.0, 0.0, 0.0\n    for _ in range(steps):\n        gx, gy = grad(x, y)\n        gx2 += gx * gx\n        gy2 += gy * gy  # مجموع لا ينسى أبدًا\n        x -= eta * gx / (math.sqrt(gx2) + 1e-8)\n        y -= eta * gy / (math.sqrt(gy2) + 1e-8)\n    return x, y\n\ndef rmsprop(steps=80, eta=0.05, rho=0.9):\n    x, y, vx, vy = 4.0, 1.0, 0.0, 0.0\n    for _ in range(steps):\n        gx, gy = grad(x, y)\n        vx = rho * vx + (1 - rho) * gx * gx  # متوسط ينسى تدريجيًا\n        vy = rho * vy + (1 - rho) * gy * gy\n        x -= eta * gx / (math.sqrt(vx) + 1e-8)\n        y -= eta * gy / (math.sqrt(vy) + 1e-8)\n    return x, y\n\ndef adam(steps=80, eta=0.1, b1=0.9, b2=0.999):\n    x, y = 4.0, 1.0\n    mx = my = vx = vy = 0.0\n    for t in range(1, steps + 1):\n        gx, gy = grad(x, y)\n        mx, my = b1 * mx + (1 - b1) * gx, b1 * my + (1 - b1) * gy\n        vx, vy = b2 * vx + (1 - b2) * gx * gx, b2 * vy + (1 - b2) * gy * gy\n        mxh, myh = mx / (1 - b1 ** t), my / (1 - b1 ** t)  # تصحيح انحياز\n        vxh, vyh = vx / (1 - b2 ** t), vy / (1 - b2 ** t)\n        x -= eta * mxh / (math.sqrt(vxh) + 1e-8)\n        y -= eta * myh / (math.sqrt(vyh) + 1e-8)\n    return x, y\n\nfor name, method in [("adagrad", adagrad), ("rmsprop", rmsprop), ("adam", adam)]:\n    x, y = method()\n    print(f"{name:<9} x={x:+.3f} y={y:+.3f} loss={f(x, y):.5f}")',
          explanation: {
            ar: "ثلاث دوال من البداية نفسها ثمانين خطوة: AdaGrad يجمع المربعات بلا نسيان، وRMSProp بمتوسط أسي ناسٍ، وآدم بعزمين وتصحيح انحياز. قارن المواضع والخسارة النهائية ولاحظ تكييف كل طريقة لحدة اتجاه y تلقائيًا.",
            en: "Three functions from the same start for eighty steps: AdaGrad summing squares without forgetting, RMSProp with forgetting exponential average, Adam with two moments and bias correction. Compare positions and final loss, noting each method adapting to y sharpness automatically.",
          },
          expectedOutput:
            "adagrad   x=+0.059 y=+0.000 loss=0.00348\nrmsprop   x=+0.375 y=+0.000 loss=0.14039\nadam      x=-0.088 y=+0.005 loss=0.00854",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ε صغير لكنه حارس (Small ε, Vital Guard)",
            en: "Small ε, Vital Guard",
          },
          body: {
            ar: "الثابت ε في المقام يمنع قسمة على صفر عندما تنعدم التدرجات، وقيمته قد تؤثر في مسائل متناثرة. لا تحذفه اختصارًا ولا تغيّره دون توثيق.",
            en: "The ε constant in the denominator prevents division by zero when gradients vanish, and its value can matter in sparse problems. Never delete it as shorthand or change it undocumented.",
          },
        },
      },
      {
        title: {
          ar: "آدم أم SGD بزخم؟ (Adam or Momentum SGD?)",
          en: "Adam or Momentum SGD?",
        },
        paragraphs: {
          ar: [
            "ابدأ بآدم عندما تريد خط أساس سريعًا، أو تدرجات متناثرة كتضمينات لغة، أو مقاييس معاملات متفاوتة بعنف، أو وقت ضبط قصيرًا. جرّب SGD بزخم وجدول متناقص عندما تكون المهمة رؤية حاسوب كلاسيكية والتعميم النهائي حاسمًا ووقت الضبط متاحًا. وفي الحالتين جدول معدل وتناقصه وإيقاف وزن مضبوط أجزاء من الوصفة لا إضافات تجميلية، وآدمW يفضل غالبًا على آدم عندما تستخدم إيقاف وزن.",
            "لا تحسم بالسمعة: شغّل تجربة قصيرة مضبوطة لكل طريقة على بيانات تحقق منفصلة، ووثّق المعدل والجدول والخطوات والزمن، ثم اختر بالأرقام. طريقة أسرع بداية قد تخسر نهاية، وطريقة أبطأ قد تعمّم أفضل، والحكم الوحيد المحترم أداء تحقق قابل لإعادة الإنتاج ضمن ميزانية حساب معلنة. هذا الانضباط التجريبي يميز مهندس تعلم آلة محترفًا عن ناسخ وصفات.",
          ],
          en: [
            "Start Adam for fast baselines, sparse gradients like language embeddings, violently differing parameter scales, or short tuning time. Try momentum SGD with decaying schedule when the task is classic computer vision, final generalization is decisive, and tuning time exists. Either way rate schedule, decay, and tuned weight decay are recipe parts, not cosmetic extras, and AdamW is usually preferred over Adam when using weight decay.",
            "Never decide by reputation: run a short tuned trial per method on separate validation data, document rate, schedule, steps, and time, then choose by numbers. A faster-starting method may lose finally; a slower one may generalize better; the only respectable judge is reproducible validation performance within a declared compute budget. This experimental discipline distinguishes a professional machine learning engineer from a recipe copier.",
          ],
        },
        table: {
          title: {
            ar: "اختيار الطريقة التكيفية (Choosing the Adaptive Method)",
            en: "Choosing the Adaptive Method",
          },
          headers: {
            ar: ["الطريقة", "ذاكرة التدرج", "تتألق عندما"],
            en: ["Method", "Gradient memory", "Shines when"],
          },
          rows: [
            {
              cellsAr: [
                "AdaGrad",
                "مجموع لا ينسى",
                "تدرجات متناثرة وتدريب قصير",
              ],
              cellsEn: [
                "AdaGrad",
                "Never-forgetting sum",
                "Sparse gradients, short training",
              ],
            },
            {
              cellsAr: [
                "RMSProp",
                "متوسط أسي ناسٍ",
                "أهداف غير مستقرة وشبكات متكررة",
              ],
              cellsEn: [
                "RMSProp",
                "Forgetting exponential average",
                "Non-stationary objectives, recurrent nets",
              ],
            },
            {
              cellsAr: [
                "Adam",
                "عزمان مع تصحيح انحياز",
                "لغة ومحوّلات وخط أساس سريع",
              ],
              cellsEn: [
                "Adam",
                "Two moments, bias correction",
                "Language, transformers, fast baselines",
              ],
            },
            {
              cellsAr: [
                "SGD + زخم",
                "سرعة متراكمة فقط",
                "تعميم نهائي في رؤية الحاسوب",
              ],
              cellsEn: [
                "SGD + momentum",
                "Accumulated velocity only",
                "Final generalization in computer vision",
              ],
            },
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "رموز آدم (Adam Symbols)",
          en: "Adam Symbols",
        },
        headers: {
          ar: ["الرمز", "المعنى", "قيمة شائعة"],
          en: ["Symbol", "Meaning", "Common value"],
        },
        rows: [
          {
            cellsAr: ["m", "متوسط متحرك للتدرج نفسه", "β1 = 0.9"],
            cellsEn: ["m", "Moving average of gradient itself", "β1 = 0.9"],
          },
          {
            cellsAr: ["v", "متوسط متحرك لمربعات التدرج", "β2 = 0.999"],
            cellsEn: ["v", "Moving average of squared gradients", "β2 = 0.999"],
          },
          {
            cellsAr: ["ε", "حارس قسمة على صفر", "1e-8"],
            cellsEn: ["ε", "Division-by-zero guard", "1e-8"],
          },
          {
            cellsAr: [
              "تصحيح انحياز",
              "قسمة على 1-β^t لبداية صفرية",
              "يتلاشى أثره مع الخطوات",
            ],
            cellsEn: [
              "Bias correction",
              "Divide by 1-β^t for zero start",
              "Effect fades with steps",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "AdaGrad يتجمد في تدريب طويل (AdaGrad Freezes in Long Training)",
          en: "AdaGrad Freezes in Long Training",
        },
        body: {
          ar: "مجموع المربعات لا ينقص فالمعدل الفعال يموت تدريجيًا. لتدريب طويل استخدم نسيانًا أسيًا كما في RMSProp وآدم.",
          en: "The squared sum never decreases so effective rate dies gradually. For long training use exponential forgetting as in RMSProp and Adam.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "آدم بلا تناقص قد لا يستقر (Adam Without Decay May Not Settle)",
          en: "Adam Without Decay May Not Settle",
        },
        body: {
          ar: "تكييف آدم يبقي خطوات حية قرب القاع فرقص حوله. جدول متناقص وإيقاف وزن مضبوط جزء من وصفته العملية.",
          en: "Adam adaptation keeps steps alive near the valley, dancing around it. Decaying schedule and tuned weight decay are part of its practical recipe.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "معدل آدم الأساسي ليس حرًا تمامًا (Adam Base Rate Is Not Fully Free)",
          en: "Adam Base Rate Is Not Fully Free",
        },
        body: {
          ar: "تسامح آدم نسبي لا مطلق؛ معدل بعشرة أضعاف قد يفسد رغم التكييف. جرّب قيمًا لوغاريتمية وراقب منحنى الخسارة.",
          en: "Adam's forgiveness is relative, not absolute; a tenfold rate can still ruin despite adaptation. Try log-scale values and watch the loss curve.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "آدم بلا تصحيح انحياز (Adam Without Bias Correction)",
          en: "Adam Without Bias Correction",
        },
        prompt: {
          ar: "عدّل آدم من الدرس لحذف تصحيح الانحياز وقارن خسارته بعد عشر خطوات فقط بنسخة مصححة، وفسّر فرق البداية.",
          en: "Modify the lesson's Adam to remove bias correction and compare its loss after only ten steps against the corrected version, explaining the early difference.",
        },
        hint: {
          ar: "قارن عند خطوات قليلة حيث أثر الانحياز أكبر.",
          en: "Compare at few steps where bias effect is largest.",
        },
        solution: {
          language: "python",
          code: 'import math\n\ndef f(x, y):\n    return x * x + 25 * y * y\n\ndef adam(steps=10, eta=0.1, correct=True):\n    x, y = 4.0, 1.0\n    mx = my = vx = vy = 0.0\n    for t in range(1, steps + 1):\n        gx, gy = 2 * x, 50 * y\n        mx, my = 0.9 * mx + 0.1 * gx, 0.9 * my + 0.1 * gy\n        vx, vy = 0.999 * vx + 0.001 * gx * gx, 0.999 * vy + 0.001 * gy * gy\n        if correct:\n            mxh, myh = mx / (1 - 0.9 ** t), my / (1 - 0.9 ** t)\n            vxh, vyh = vx / (1 - 0.999 ** t), vy / (1 - 0.999 ** t)\n        else:\n            mxh, myh, vxh, vyh = mx, my, vx, vy\n        x -= eta * mxh / (math.sqrt(vxh) + 1e-8)\n        y -= eta * myh / (math.sqrt(vyh) + 1e-8)\n    return f(x, y)\n\nprint("with correction loss:", round(adam(correct=True), 4))\nprint("without correction loss:", round(adam(correct=False), 4))',
          explanation: {
            ar: "بلا تصحيح تكون العزوم منحازة للصفر فخطوات البداية مشوهة الحجم، والتصحيح يعيدها لمقياسها الصحيح منذ الخطوة الأولى.",
            en: "Without correction moments are zero-biased distorting early step sizes; correction restores their proper scale from step one.",
          },
        },
      },
      {
        title: {
          ar: "تدرج متناثر (Sparse Gradient)",
          en: "Sparse Gradient",
        },
        prompt: {
          ar: "معاملان: أول يتدرج كل خطوة وثانٍ كل عشر خطوات فقط. شغّل AdaGrad مئة خطوة واطبع موضعيهما ولاحظ خطوة النادر الكبيرة نسبيًا.",
          en: "Two parameters: first gradients every step, second only every ten steps. Run AdaGrad a hundred steps, print both positions, note the rare one's relatively large steps.",
        },
        hint: {
          ar: "حدّث y فقط عندما تقبل الخطوة القسمة على عشرة.",
          en: "Update y only when the step is divisible by ten.",
        },
        solution: {
          language: "python",
          code: 'import math\n\n# هدف: x نحو 1 بتدرج دائم، وy نحو 1 بتدرج نادر كل عشر خطوات\nx, y, gx2, gy2, eta = 0.0, 0.0, 0.0, 0.0, 0.3\nfor step in range(100):\n    gx = 2 * (x - 1)\n    gx2 += gx * gx\n    x -= eta * gx / (math.sqrt(gx2) + 1e-8)\n    if step % 10 == 0:\n        gy = 2 * (y - 1)\n        gy2 += gy * gy\n        y -= eta * gy / (math.sqrt(gy2) + 1e-8)\nprint(f"x={x:.3f}  y={y:.3f}")',
          explanation: {
            ar: "مجموع مربعات النادر صغير فخطوته كبيرة عند ظهوره، وهو سبب تألق AdaGrad في تضمينات كلمات نادرة.",
            en: "The rare parameter's squared sum stays small so its steps are large when it appears, why AdaGrad shines in rare-word embeddings.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التكييف معدل خاص لكل معامل من تاريخ مربعات تدرجاته.",
      "AdaGrad لا ينسى فيتجمد طويلًا، وRMSProp ينسى أسيًا فيبقى حيًا.",
      "آدم عزم أول وثانٍ مع تصحيح انحياز، متسامح وسريع بداية.",
      "آدم لخط أساس ولغة ومتناثر، وSGD بزخم قد يعمّم أفضل أخيرًا.",
    ],
    takeawaysEn: [
      "Adaptation gives each parameter a rate from its squared-gradient history.",
      "AdaGrad never forgets and freezes long-term; RMSProp forgets exponentially staying alive.",
      "Adam combines first and second moments with bias correction, forgiving and fast-starting.",
      "Adam for baselines, language, sparse; momentum SGD may generalize better finally.",
    ],
    glossary: [
      {
        term: "Adaptive Method",
        termAr: "الطريقة التكيفية",
        definition: {
          ar: "طريقة تمنح كل معامل معدلًا خاصًا بحسب تاريخ تدرجاته.",
          en: "A method giving each parameter its own rate from gradient history.",
        },
      },
      {
        term: "AdaGrad",
        termAr: "آداغراد",
        definition: {
          ar: "طريقة تكيفية تجمع مربعات التدرجات بلا نسيان فتتجمد طويلًا.",
          en: "Adaptive method summing squared gradients without forgetting, freezing long-term.",
        },
      },
      {
        term: "RMSProp",
        termAr: "آر إم إس بروب",
        definition: {
          ar: "طريقة تكيفية بمتوسط أسي ناسٍ لمربعات التدرج.",
          en: "Adaptive method with forgetting exponential average of squared gradients.",
        },
      },
      {
        term: "Adam",
        termAr: "آدم",
        definition: {
          ar: "طريقة تجمع عزمًا أول وثانيًا مع تصحيح انحياز وتكييف لكل معامل.",
          en: "Method combining first and second moments with bias correction and per-parameter adaptation.",
        },
      },
      {
        term: "Bias Correction",
        termAr: "تصحيح الانحياز",
        definition: {
          ar: "قسمة العزوم على 1-β^t لتعويض بدايتها الصفرية المنحازة.",
          en: "Dividing moments by 1-β^t compensating their zero-biased start.",
        },
      },
    ],
    code: '# آدم مبسطًا على وادٍ ضيق\nimport math\n\ndef f(x, y):\n    return x * x + 25 * y * y\n\nx, y = 4.0, 1.0\nmx = my = vx = vy = 0.0\nfor t in range(1, 81):\n    gx, gy = 2 * x, 50 * y\n    mx, my = 0.9 * mx + 0.1 * gx, 0.9 * my + 0.1 * gy\n    vx, vy = 0.999 * vx + 0.001 * gx * gx, 0.999 * vy + 0.001 * gy * gy\n    mxh, myh = mx / (1 - 0.9 ** t), my / (1 - 0.9 ** t)\n    vxh, vyh = vx / (1 - 0.999 ** t), vy / (1 - 0.999 ** t)\n    x -= 0.1 * mxh / (math.sqrt(vxh) + 1e-8)\n    y -= 0.1 * myh / (math.sqrt(vyh) + 1e-8)\nprint(f"x={x:+.3f} y={y:+.3f} loss={f(x, y):.5f}")',
    quiz: [
      {
        questionAr: "الطريقة التكيفية تمنح كل معامل معدلًا بحسب:",
        questionEn: "An adaptive method gives each parameter a rate based on:",
        optionsAr: [
          "تاريخ مربعات تدرجاته",
          "اسمه في قائمة المعاملات",
          "لون طبقة النموذج الأخيرة",
          "عدد بيانات التحقق فقط",
        ],
        optionsEn: [
          "Its squared-gradient history",
          "Its name in the parameter list",
          "The last layer's color",
          "Validation data count only",
        ],
        answer: 0,
        explanationAr:
          "مربعات تدرج كبيرة تعني خطوات أصغر، ونادرة تعني خطوات أكبر عند الظهور.",
        explanationEn:
          "Large squared gradients mean smaller steps; rare ones mean larger steps when appearing.",
      },
      {
        questionAr: "عيب AdaGrad في تدريب طويل هو:",
        questionEn: "AdaGrad's flaw in long training is:",
        optionsAr: [
          "نسيان التدرجات بسرعة مفرطة",
          "تجمد المعدل الفعال تدريجيًا",
          "انفجار المعدل بلا حدود",
          "حذف المعاملات النادرة نهائيًا",
        ],
        optionsEn: [
          "Forgetting gradients excessively fast",
          "Effective rate gradually freezing",
          "Rate exploding without limit",
          "Deleting rare parameters entirely",
        ],
        answer: 1,
        explanationAr:
          "مجموع المربعات لا ينقص أبدًا فيموت المعدل الفعال مع طول التدريب.",
        explanationEn:
          "The squared sum never decreases, so effective rate dies as training lengthens.",
      },
      {
        questionAr: "تصحيح الانحياز في آدم يعوض:",
        questionEn: "Adam's bias correction compensates:",
        optionsAr: [
          "غياب جدول معدل تعلم كليًا",
          "نقص بيانات التدريب المتاحة مهما كانت طبيعة المسألة المدروسة",
          "بداية العزوم من صفر منحازة نحو الصفر",
          "كبر حجم الدفعة عن الذاكرة",
        ],
        optionsEn: [
          "Total absence of a rate schedule",
          "Shortage of available training data whatever the studied problem's nature",
          "Moments starting at zero, biased toward zero",
          "Batch size exceeding memory",
        ],
        answer: 2,
        explanationAr:
          "عزوم تبدأ صفرًا تقلل تقديرها أولًا، والقسمة على 1-β^t تعيد مقياسها الصحيح.",
        explanationEn:
          "Zero-started moments underestimate early; dividing by 1-β^t restores proper scale.",
      },
      {
        questionAr: "متى قد يفضل SGD بزخم على آدم؟",
        questionEn: "When may momentum SGD beat Adam?",
        optionsAr: [
          "عندما نريد خط أساس فوريًا بلا ضبط",
          "عندما لا توجد بيانات تدريب أصلًا",
          "عندما التدرجات متناثرة جدًا دائمًا في كل مسألة وكل بيانات متاحة",
          "عندما يهم التعميم النهائي ووقت الضبط متاح",
        ],
        optionsEn: [
          "When we want instant baseline without tuning",
          "When no training data exists at all",
          "When gradients are always very sparse in every problem and all available data",
          "When final generalization matters and tuning time exists",
        ],
        answer: 3,
        explanationAr:
          "في رؤية حاسوب كلاسيكية يعمّم SGD المضبوط أفضل أخيرًا أحيانًا رغم بطء بدايته.",
        explanationEn:
          "In classic computer vision tuned SGD sometimes generalizes better finally despite slower start.",
      },
    ],
  },
];
