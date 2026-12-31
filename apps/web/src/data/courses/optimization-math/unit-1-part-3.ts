import type { CourseLesson } from "@/data/course-types";

export const optimizationMathUnit1Part3Lessons: CourseLesson[] = [
  {
    slug: "gradient-descent-first-steps",
    titleAr: "الانحدار التدرجي (Gradient Descent): أول خطوات النزول",
    titleEn: "Gradient Descent: Your First Descent Steps",
    summaryAr:
      "الانحدار التدرجي (Gradient Descent) هو خوارزمية التدريب الأم: خطوة صغيرة عكس التدرج، وكرر. تتعلم قاعدة التحديث ومعدل التعلم (Learning Rate) وأثره حاسمًا بين الزحف والقفز والانفجار، وتنفذ الخوارزمية من الصفر على وادٍ تربيعي وعلى انحدار خطي حقيقي ببيانات، مع قراءة منحنى الخسارة رقمًا رقمًا.",
    summaryEn:
      "Gradient descent is the mother training algorithm: a small step against the gradient, repeated. You learn the update rule and the learning rate's decisive effect between crawling, jumping, and exploding, and you implement the algorithm from scratch on a quadratic valley and on real linear regression with data, reading the loss curve number by number.",
    duration: "80 دقيقة",
    source: "https://www.deeplearningbook.org/contents/optimization.html",
    prerequisitesAr: ["الدروس السابقة: المشتقة والتدرج والتحدب ودالة الخسارة."],
    prerequisitesEn: [
      "Previous lessons: derivative, gradient, convexity, and loss functions.",
    ],
    objectivesAr: [
      "كتابة قاعدة تحديث الانحدار التدرجي (Gradient Descent) وتفسير كل رمز فيها.",
      "شرح أثر معدل التعلم (Learning Rate): صغير يزحف وكبير يتذبذب أو ينفجر.",
      "تنفيذ النزول من الصفر على دالة تربيعية ومراقبة تقاربه.",
      "تدريب انحدار خطي بمعاملين على بيانات حقيقية صغيرة من الصفر.",
      "اختيار معيار توقف (Stopping Criterion) عملي: تغير خسارة أو عدد خطوات.",
    ],
    objectivesEn: [
      "Write the gradient descent update rule and explain every symbol.",
      "Explain learning rate effects: small crawls, large oscillates or explodes.",
      "Implement descent from scratch on a quadratic and watch it converge.",
      "Train two-parameter linear regression on small real data from scratch.",
      "Choose a practical stopping criterion: loss change or step count.",
    ],
    explanationAr: [
      "أنت على منحدر ضبابي لا ترى إلا ميل الأرض تحت قدميك: اخطُ خطوة صغيرة في اتجاه أشد النزول، ثم أعد قياس الميل، وكرر. هذه هي خوارزمية الانحدار التدرجي (Gradient Descent) كاملة: w ← w - η∇f(w)، حيث w المعاملات الحالية، و∇f(w) التدرج عندها، وη (إيتا) معدل التعلم (Learning Rate) حجم الخطوة. علامة السالب لأن التدرج يشير صعودًا ونحن نريد النزول. بساطة القاعدة خادعة: كل طرق الوحدة الثانية تعديلات عليها تعالج عيوبها في الوديان الضيقة والضجيج والسروج.",
      "معدل التعلم هو القرار الأخطر: صغير جدًا يعني زحفًا يحتاج آلاف الخطوات، ومناسب يعني نزولًا سريعًا مستقرًا، وكبير يعني قفزًا فوق القاع وتذبذبًا متزايدًا قد ينفجر إلى أرقام لا نهائية تسمى تباعدًا (Divergence). في وادٍ تربيعي بانحناء L، الاستقرار يشترط η أصغر من 2/L تقريبًا: كلما اشتد الانحناء صغرت الخطوة الآمنة. لهذا لا يوجد معدل تعلم عالمي صالح لكل مسألة، ولهذا تُجرّب قيم على مقياس لوغاريتمي مثل 0.001 و0.01 و0.1 وتُراقب منحنيات الخسارة قبل أي تدريب طويل.",
      "طبّق الآن على انحدار خطي حقيقي: نموذج y ≈ w*x + b بمعاملين، وخسارة متوسط مربع الخطأ، وتدرج محسوب بقاعدة السلسلة لكل معامل. كل خطوة تحدّث w وb معًا بسالب تدرجيهما. راقب الخسارة تنقص خطوة خطوة وتستقر قرب الصفر لأن البيانات مولدة من خط حقيقي. معيار التوقف (Stopping Criterion) العملي: توقف عندما يصغر تغير الخسارة عن عتبة، أو عند عدد خطوات أقصى، أيهما أولًا. هذه الحلقة الصغيرة — احسب خسارة وتدرجًا، حدّث، كرر — هي قلب تدريب كل نموذج ستقابله مهما كبر.",
    ],
    explanationEn: [
      "You stand on a foggy slope seeing only the ground's tilt under your feet: step small toward steepest descent, re-measure the tilt, repeat. That is the whole gradient descent algorithm: w ← w - η∇f(w), where w is current parameters, ∇f(w) the gradient there, and η (eta) the learning rate, step size. The minus sign because the gradient points uphill and we want downhill. The rule's simplicity deceives: every unit-two method modifies it to treat its flaws in narrow valleys, noise, and saddles.",
      "The learning rate is the most dangerous decision: too small crawls needing thousands of steps, right-sized descends fast and stably, too large jumps over the valley oscillating increasingly, possibly exploding to infinity, called divergence. In a quadratic valley of curvature L, stability needs η below about 2/L: steeper curvature, smaller safe step. Hence no universal learning rate fits all problems, and values are tried on a log scale like 0.001, 0.01, 0.1 while watching loss curves before any long training.",
      "Now apply it to real linear regression: model y ≈ w*x + b with two parameters, mean squared error loss, gradient by chain rule per parameter. Each step updates w and b together against their gradients. Watch loss fall step by step and settle near zero because data came from a true line. A practical stopping criterion: stop when loss change falls below a threshold or at a maximum step count, whichever first. This small loop — compute loss and gradient, update, repeat — is the heart of training every model you will meet, however large.",
    ],
    sections: [
      {
        title: {
          ar: "نزول على وادٍ تربيعي ومعدلات تعلم ثلاثة (Descent on a Quadratic, Three Learning Rates)",
          en: "Descent on a Quadratic, Three Learning Rates",
        },
        paragraphs: {
          ar: [
            "على f(w)=(w-3)^2 التدرج 2(w-3). ابدأ من w=0 وجرّب ثلاثة معدلات: 0.1 نزول هادئ يقترب بثبات، و0.9 قفزات متناوبة حول القاع تتقارب بصعوبة، و1.1 انفجار متزايد لأن الخطوة تتجاوز ضعف المسافة كل مرة. الأرقام المطبوعة تحكي القصة كاملة دون رسم: راقب إشارة الخطأ وحجمه خطوة خطوة. هذه التجربة الصغيرة هي مرجعك الذهني كلما رأيت منحنى خسارة يتذبذب أو ينفجر في تدريب حقيقي: غالبًا معدل التعلم أكبر من أن يحتمله انحناء الوادي.",
            "لاحظ أن معدل 0.5 مثالي هنا لأن الانحناء 2 فيعطي خطوة تساوي المسافة تمامًا إلى القاع في قفزة واحدة. لكنك في الواقع لا تعرف الانحناء مسبقًا ولا القاع، فتختار معدلًا محافظًا وتراقب. جداول معدل التعلم (Learning Rate Schedules) في الوحدة الثانية ستبدأ كبيرًا نسبيًا ثم تصغّر تدريجيًا: خطوات واسعة للاستكشاف أولًا ودقيقة للاستقرار أخيرًا، كمن ينزل جبلًا يبطئ قرب القاع.",
          ],
          en: [
            "On f(w)=(w-3)^2 the gradient is 2(w-3). Start at w=0 and try three rates: 0.1 calm steady approach, 0.9 alternating jumps around the valley converging with difficulty, 1.1 growing explosion because each step overshoots twice the distance. Printed numbers tell the whole story without a plot: watch error sign and size step by step. This small experiment is your mental reference whenever a real loss curve oscillates or explodes: usually the learning rate exceeds what valley curvature tolerates.",
            "Notice rate 0.5 is perfect here because curvature 2 makes the step exactly the distance to the valley in one jump. In reality you know neither curvature nor valley ahead, so choose conservatively and watch. Learning rate schedules in unit two start relatively large then shrink: wide exploratory steps first, fine settling steps last, like slowing near a mountain's base.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# انحدار تدرجي على وادٍ تربيعي بثلاثة معدلات تعلم\ndef run(eta, steps=6):\n    w = 0.0\n    path = [w]\n    for _ in range(steps):\n        gradient = 2 * (w - 3)  # مشتقة (w-3)^2\n        w = w - eta * gradient  # خطوة عكس التدرج\n        path.append(round(w, 3))\n    return path\n\nfor eta in [0.1, 0.5, 0.9, 1.1]:\n    print(f"eta={eta}: {run(eta)}")',
          explanation: {
            ar: "نعرّف تشغيلًا يبدأ من صفر ويطبق قاعدة التحديث ست خطوات بمعدل معطى، ونطبع المسار لأربعة معدلات. توقع اقترابًا هادئًا عند 0.1، وقفزة واحدة للقاع عند 0.5، وتذبذبًا متقاربًا عند 0.9، وانفجارًا متناوبًا متزايدًا عند 1.1.",
            en: "We define a run starting at zero applying the update rule six steps at a given rate, printing the path for four rates. Expect calm approach at 0.1, one jump to the valley at 0.5, converging oscillation at 0.9, and growing alternating explosion at 1.1.",
          },
          expectedOutput:
            "eta=0.1: [0.0, 0.6, 1.08, 1.464, 1.771, 2.017, 2.214]\neta=0.5: [0.0, 3.0, 3.0, 3.0, 3.0, 3.0, 3.0]\neta=0.9: [0.0, 5.4, 1.08, 4.536, 1.771, 3.983, 2.214]\neta=1.1: [0.0, 6.6, -1.32, 8.184, -3.221, 10.465, -5.958]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خسارة تنفجر؟ صغّر المعدل أولًا (Exploding Loss? Shrink the Rate First)",
            en: "Exploding Loss? Shrink the Rate First",
          },
          body: {
            ar: "أول رد فعل عند خسارة تتذبذب بعنف أو تصبح NaN هو تقليل معدل التعلم بعشرة أضعاف وإعادة المحاولة، قبل اتهام البيانات أو البنية. أغلب انفجارات التدريب قرار معدل لا عطل بيانات.",
            en: "First reaction to violently oscillating or NaN loss is cutting the learning rate tenfold and retrying, before blaming data or architecture. Most training explosions are rate decisions, not data faults.",
          },
        },
      },
      {
        title: {
          ar: "تدريب انحدار خطي من الصفر (Training Linear Regression from Scratch)",
          en: "Training Linear Regression from Scratch",
        },
        paragraphs: {
          ar: [
            "بياناتنا خط حقيقي y=2x+1 مع ضجيج صغير. النموذج w*x+b يبدأ من صفرين، والخسارة متوسط مربع الخطأ، والتدرجان: بالنسبة إلى w متوسط 2*x*(التنبؤ-y)، وبالنسبة إلى b متوسط 2*(التنبؤ-y). كل خطوة بمعدل 0.05 تحدّث المعاملين معًا. اطبع الخسارة والمعاملين كل مئة خطوة لترى الاقتراب من الحقيقة (2,1) دون أن يعرف النموذج الحقيقة مسبقًا: فقط أخطاء وتدرجات وخطوات صغيرة متراكمة.",
            "هذا هو التدريب بعينه مبسطًا: لو استبدلت الخط بشبكة عميقة والبيانات بملايين الصور لبقيت الحلقة نفسها، وتغير فقط حساب التدرج بالانتشار العكسي وحجم الدفعات. من يفهم هذه الحلقة سطرًا سطرًا لا يخيفه أي إطار عمل لاحق، لأنه يعرف ما الذي يحسبه الإطار نيابة عنه. جرّب بعد الدرس تغيير معدل التعلم وعدد الخطوات ولاحظ أثرهما في الخسارة النهائية بنفسك.",
          ],
          en: [
            "Our data is a true line y=2x+1 with small noise. Model w*x+b starts at zeros, loss is mean squared error, gradients: in w the mean of 2*x*(prediction-y), in b the mean of 2*(prediction-y). Each step at rate 0.05 updates both parameters together. Print loss and parameters every hundred steps to watch approach to truth (2,1) without the model knowing truth ahead: only errors, gradients, and accumulated small steps.",
            "This is training itself in miniature: replace the line with a deep network and data with millions of images and the loop stays identical; only gradient computation via backpropagation and batch sizes change. Whoever understands this loop line by line fears no later framework, knowing what it computes on their behalf. After the lesson, vary learning rate and step count and observe final loss yourself.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تدريب انحدار خطي y = w*x + b من الصفر بالانحدار التدرجي\ndata = [(0, 1.1), (1, 2.9), (2, 5.2), (3, 6.8), (4, 9.1)]  # قرب y=2x+1\nw, b, eta = 0.0, 0.0, 0.05\n\ndef loss(w, b):\n    return sum((w * x + b - y) ** 2 for x, y in data) / len(data)\n\nfor step in range(501):\n    if step % 100 == 0:\n        print(f"step={step:<4} w={w:.3f} b={b:.3f} loss={loss(w, b):.4f}")\n    grad_w = sum(2 * x * (w * x + b - y) for x, y in data) / len(data)\n    grad_b = sum(2 * (w * x + b - y) for x, y in data) / len(data)\n    w -= eta * grad_w\n    b -= eta * grad_b\nprint(f"final w={w:.3f} b={b:.3f} loss={loss(w, b):.4f}")',
          explanation: {
            ar: "نبدأ المعاملين من صفر ومعدل التعلم 0.05، ونطبع الحالة كل مئة خطوة حتى خمسمئة. التدرجان محسوبان بقاعدة السلسلة على متوسط مربع الخطأ. توقع اقتراب w من 2 وb من 1 وخسارة تهبط من قيمة كبيرة إلى قرب الصفر.",
            en: "We start both parameters at zero with learning rate 0.05, printing state every hundred steps to five hundred. Gradients come from the chain rule on mean squared error. Expect w approaching 2, b approaching 1, and loss falling from large to near zero.",
          },
          expectedOutput:
            "step=0    w=0.000 b=0.000 loss=33.1420\nstep=100  w=1.995 b=1.025 loss=0.0215\nstep=200  w=1.990 b=1.039 loss=0.0214\nstep=300  w=1.990 b=1.040 loss=0.0214\nstep=400  w=1.990 b=1.040 loss=0.0214\nstep=500  w=1.990 b=1.040 loss=0.0214\nfinal w=1.990 b=1.040 loss=0.0214",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "معدل التعلم وأثره (Learning Rate and Its Effect)",
          en: "Learning Rate and Its Effect",
        },
        headers: {
          ar: ["المعدل", "السلوك", "التشخيص"],
          en: ["Rate", "Behavior", "Diagnosis"],
        },
        rows: [
          {
            cellsAr: [
              "صغير جدًا",
              "زحف بطيء وخسارة تنقص ببطء",
              "ارفعه تدريجيًا وراقب",
            ],
            cellsEn: [
              "Too small",
              "Slow crawl, loss barely falls",
              "Raise gradually and watch",
            ],
          },
          {
            cellsAr: ["مناسب", "نزول سريع مستقر", "ثبّته أو جدول تناقصه"],
            cellsEn: [
              "Well-sized",
              "Fast stable descent",
              "Keep it or schedule decay",
            ],
          },
          {
            cellsAr: [
              "كبير جدًا",
              "تذبذب أو انفجار NaN",
              "صغّره بعشرة أضعاف فورًا",
            ],
            cellsEn: [
              "Too large",
              "Oscillation or NaN explosion",
              "Cut it tenfold immediately",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إشارة خاطئة تعظّم الخسارة (Wrong Sign Maximizes Loss)",
          en: "Wrong Sign Maximizes Loss",
        },
        body: {
          ar: "w + η∇f يصعد الجبل لا ينزله. اختبر دائمًا أن خسارة ما بعد أول خطوة أصغر مما قبلها قبل تشغيل تدريب طويل.",
          en: "w + η∇f climbs the mountain instead of descending. Always test that loss after step one is smaller than before, before any long training.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "معدل واحد لكل المراحل (One Rate for All Phases)",
          en: "One Rate for All Phases",
        },
        body: {
          ar: "معدل يناسب البداية قد يمنع الاستقرار في القاع، والعكس. الجداول المتناقصة في الوحدة الثانية تحل هذا التوتر.",
          en: "A rate fitting the start may prevent settling in the valley, and vice versa. Decaying schedules in unit two resolve this tension.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خسارة تدريب صفر ليست الهدف (Zero Training Loss Is Not the Goal)",
          en: "Zero Training Loss Is Not the Goal",
        },
        body: {
          ar: "حفظ بيانات التدريب حرفيًا فرط تخصيص يضر التعميم. راقب خسارة تحقق منفصلة واحكم بها على التوقف.",
          en: "Memorizing training data literally is overfitting harming generalization. Watch separate validation loss and judge stopping by it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ابحث عن معدل مستقر (Find a Stable Rate)",
          en: "Find a Stable Rate",
        },
        prompt: {
          ar: "على f(w)=(w-3)^2 من w=0 جرّب معدلات 0.2 و0.6 و1.0 لعشر خطوات واطبع w النهائي لكل معدل وفسّر أيها استقر وأيها تذبذب.",
          en: "On f(w)=(w-3)^2 from w=0 try rates 0.2, 0.6, and 1.0 for ten steps, print final w per rate, and explain which settled and which oscillated.",
        },
        hint: {
          ar: "أعد استخدام دالة التشغيل من الدرس.",
          en: "Reuse the lesson's run function.",
        },
        solution: {
          language: "python",
          code: 'def run(eta, steps=10):\n    w = 0.0\n    for _ in range(steps):\n        w -= eta * 2 * (w - 3)\n    return round(w, 4)\n\nfor eta in [0.2, 0.6, 1.0]:\n    print(f"eta={eta}: final w={run(eta)}")',
          explanation: {
            ar: "معدل 0.2 يستقر عند القاع، و0.6 يتذبذب متقاربًا حوله، و1.0 يقفز بين قيمتين بلا استقرار لأن خطوته ضعف المسافة كل مرة.",
            en: "Rate 0.2 settles at the valley, 0.6 oscillates converging around it, and 1.0 jumps between two values forever because each step is twice the distance.",
          },
        },
      },
      {
        title: {
          ar: "معيار توقف بالتغير (Change-Based Stopping)",
          en: "Change-Based Stopping",
        },
        prompt: {
          ar: "عدّل تدريب الانحدار الخطي ليتوقف عندما يصغر تغير الخسارة بين خطوتين عن 1e-7، واطبع خطوة التوقف والخسارة النهائية.",
          en: "Modify the linear regression training to stop when loss change between steps falls below 1e-7, printing the stopping step and final loss.",
        },
        hint: {
          ar: "احفظ خسارة الخطوة السابقة وقارن الفرق المطلق.",
          en: "Keep previous loss and compare absolute difference.",
        },
        solution: {
          language: "python",
          code: 'data = [(0, 1.1), (1, 2.9), (2, 5.2), (3, 6.8), (4, 9.1)]\nw, b, eta = 0.0, 0.0, 0.05\n\ndef loss(w, b):\n    return sum((w * x + b - y) ** 2 for x, y in data) / len(data)\n\nprevious = loss(w, b)\nfor step in range(1, 5001):\n    grad_w = sum(2 * x * (w * x + b - y) for x, y in data) / len(data)\n    grad_b = sum(2 * (w * x + b - y) for x, y in data) / len(data)\n    w -= eta * grad_w\n    b -= eta * grad_b\n    current = loss(w, b)\n    if abs(previous - current) < 1e-7:\n        print(f"stopped at step={step} loss={current:.6f} w={w:.3f} b={b:.3f}")\n        break\n    previous = current',
          explanation: {
            ar: "الحلقة تقارن خسارة كل خطوة بسابقتها وتتوقف عند عتبة التغير مع سقف خطوات أمان، فلا تزحف بلا نهاية ولا تتوقف مبكرًا.",
            en: "The loop compares each step's loss with the previous and stops at the change threshold with a safety step cap, neither crawling forever nor stopping early.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قاعدة التحديث: خطوة بسالب التدرج مضروبًا في معدل التعلم، وكرر.",
      "معدل التعلم قرار حاسم: زحف أو استقرار أو تذبذب وانفجار.",
      "الاستقرار يشترط معدلًا أصغر من مقلوب الانحناء تقريبًا.",
      "حلقة خسارة وتدرج وتحديث هي قلب تدريب كل نموذج مهما كبر.",
    ],
    takeawaysEn: [
      "Update rule: step against the gradient scaled by learning rate, repeat.",
      "Learning rate is decisive: crawl, stability, oscillation, or explosion.",
      "Stability needs a rate below roughly the inverse curvature.",
      "The loss-gradient-update loop is the heart of training any model.",
    ],
    glossary: [
      {
        term: "Gradient Descent",
        termAr: "الانحدار التدرجي",
        definition: {
          ar: "خوارزمية خطوات متكررة عكس التدرج نحو قاع الخسارة.",
          en: "Repeated steps against the gradient toward the loss valley.",
        },
      },
      {
        term: "Learning Rate",
        termAr: "معدل التعلم",
        definition: {
          ar: "حجم خطوة التحديث، يرمز له η ويحدد سرعة النزول واستقراره.",
          en: "Update step size, written η, governing descent speed and stability.",
        },
      },
      {
        term: "Divergence",
        termAr: "التباعد",
        definition: {
          ar: "انفجار الخسارة أو المعاملات بسبب خطوات أكبر من الاحتمال.",
          en: "Loss or parameters exploding from oversized steps.",
        },
      },
      {
        term: "Stopping Criterion",
        termAr: "معيار التوقف",
        definition: {
          ar: "قاعدة إنهاء التدريب مثل صغر تغير الخسارة أو سقف خطوات.",
          en: "Rule ending training, like small loss change or a step cap.",
        },
      },
      {
        term: "Epoch",
        termAr: "الدورة الكاملة",
        definition: {
          ar: "مرور واحد كامل على كل بيانات التدريب أثناء التحديثات.",
          en: "One full pass over all training data during updates.",
        },
      },
    ],
    code: '# الانحدار التدرجي في أبسط صوره\nw, eta = 0.0, 0.1\nfor step in range(11):\n    loss = (w - 3) ** 2\n    gradient = 2 * (w - 3)\n    print(f"step={step:<3} w={w:.3f} loss={loss:.3f} gradient={gradient:+.3f}")\n    w -= eta * gradient  # خطوة عكس التدرج نحو القاع عند 3',
    quiz: [
      {
        questionAr: "قاعدة تحديث الانحدار التدرجي هي:",
        questionEn: "The gradient descent update rule is:",
        optionsAr: [
          "w ← w - η∇f(w)",
          "w ← w + η∇f(w)",
          "w ← η∇f(w) فقط",
          "w ← w / ∇f(w) دائمًا",
        ],
        optionsEn: [
          "w ← w - η∇f(w)",
          "w ← w + η∇f(w)",
          "w ← η∇f(w) only",
          "w ← w / ∇f(w) always",
        ],
        answer: 0,
        explanationAr:
          "نخطو عكس التدرج لأن التدرج يشير صعودًا ونحن نريد النزول.",
        explanationEn:
          "We step against the gradient because it points uphill and we want downhill.",
      },
      {
        questionAr: "خسارة تتذبذب بعنف ثم تصبح NaN، أول إصلاح هو:",
        questionEn: "Loss oscillates violently then becomes NaN; first fix:",
        optionsAr: [
          "زيادة معدل التعلم أكثر",
          "تصغير معدل التعلم بعشرة أضعاف",
          "حذف بيانات التدريب كلها",
          "إيقاف قياس الخسارة نهائيًا دون أي استثناء يذكر أبدًا",
        ],
        optionsEn: [
          "Increase the learning rate more",
          "Cut the learning rate tenfold",
          "Delete all training data",
          "Stop measuring loss entirely without any exception ever",
        ],
        answer: 1,
        explanationAr:
          "الانفجار علامة خطوات أكبر من احتمال انحناء الوادي، فصغّر المعدل أولًا.",
        explanationEn:
          "Explosion signals steps exceeding valley curvature tolerance, so shrink the rate first.",
      },
      {
        questionAr: "معدل تعلم صغير جدًا يسبب غالبًا:",
        questionEn: "A far too small learning rate usually causes:",
        optionsAr: [
          "انفجارًا فوريًا للخسارة مهما كانت طبيعة المسألة المدروسة",
          "قفزًا فوق القاع كل خطوة",
          "زحفًا بطيئًا يحتاج خطوات كثيرة",
          "حفظًا حرفيًا للبيانات",
        ],
        optionsEn: [
          "Immediate loss explosion whatever the studied problem's nature",
          "Jumping over the valley each step",
          "Slow crawling needing many steps",
          "Literal memorization of data",
        ],
        answer: 2,
        explanationAr:
          "خطوات ضئيلة آمنة لكنها تحتاج آلاف التكرارات لقطع المسافة إلى القاع.",
        explanationEn:
          "Tiny steps are safe but need thousands of iterations to cover the distance to the valley.",
      },
      {
        questionAr: "في وادٍ انحناؤه أشد، الخطوة الآمنة تكون:",
        questionEn: "In a more sharply curved valley, the safe step is:",
        optionsAr: [
          "مستقلة عن الانحناء تمامًا في كل مسألة وكل بيانات متاحة",
          "أكبر دائمًا بلا حدود",
          "مساوية لصفر حتمًا",
          "أصغر من وادٍ لطيف الانحناء",
        ],
        optionsEn: [
          "Fully independent of curvature in every problem and all available data",
          "Always larger without limit",
          "Necessarily equal to zero",
          "Smaller than in a gentle valley",
        ],
        answer: 3,
        explanationAr:
          "الاستقرار يشترط معدلًا دون مقلوب الانحناء تقريبًا، فالأشد انحناءً أصغر خطوة.",
        explanationEn:
          "Stability needs a rate below roughly inverse curvature, so sharper means smaller steps.",
      },
    ],
  },
  {
    slug: "unit-1-project-optimizer-from-scratch",
    titleAr:
      "مشروع الوحدة الأولى (Unit 1 Project): محرك تحسين من الصفر وتقرير مقارنة",
    titleEn:
      "Unit 1 Project: An Optimization Engine from Scratch with a Comparison Report",
    summaryAr:
      "مشروع الوحدة الأولى يجمع كل ما تعلمته: تبني محرك تحسين صغيرًا من الصفر يدعم بحثًا شبكيًا وانحدارًا تدرجيًا بمعدلات متعددة، وتطبقه على مسألتين إحداهما محدبة والأخرى ذات واديين، وتكتب تقرير مقارنة بأرقام قابلة للتحقق ومعايير قبول قابلة للقياس.",
    summaryEn:
      "The unit one project combines everything learned: build a small optimization engine from scratch supporting grid search and gradient descent at several rates, apply it to one convex problem and one two-valley problem, and write a comparison report with verifiable numbers and measurable acceptance criteria.",
    duration: "120 دقيقة",
    source: "https://www.deeplearningbook.org/contents/optimization.html",
    prerequisitesAr: [
      "كل دروس الوحدة الأولى: هدف وخسارة وكنتور ومشتقة وتدرج وتحدب وانحدار تدرجي.",
    ],
    prerequisitesEn: [
      "All unit one lessons: objective, loss, contours, derivative, gradient, convexity, gradient descent.",
    ],
    objectivesAr: [
      "بناء محرك تحسين من الصفر بواجهة موحدة لطريقتين مختلفتين.",
      "مقارنة بحث شبكي وانحدار تدرجي كلفة ودقة على مسألة محدبة.",
      "إظهار أثر البداية في مسألة ذات واديين غير محدبة تجريبيًا.",
      "كتابة تقرير بأرقام حرفية ومعايير قبول قابلة للقياس والتحقق.",
      "توثيق قرارات معدل التعلم ومعيار التوقف بمبررات عددية.",
    ],
    objectivesEn: [
      "Build an optimization engine from scratch with one interface for two methods.",
      "Compare grid search and gradient descent on cost and accuracy for a convex problem.",
      "Show starting-point effects experimentally on a two-valley non-convex problem.",
      "Write a report with literal numbers and measurable, verifiable acceptance criteria.",
      "Document learning rate and stopping decisions with numeric justifications.",
    ],
    explanationAr: [
      "المشروع الجيد يجبر الأدوات المنفصلة على العمل معًا: دالة هدف هنا، وتدرج هناك، وبحث شبكي للمقارنة، ومعيار توقف، وتقرير يحكم بالأرقام لا بالانطباع. محركك الصغير سيأخذ دالة وتدرجها ونقطة بداية ومعدل تعلم وعدد خطوات، ويعيد المسار كاملًا لا النقطة الأخيرة فقط، لأن شكل المسار — تذبذب أو زحف أو استقرار — هو نصف التشخيص. واجهة موحدة لطريقتين تجعل المقارنة عادلة: المسألة نفسها والبداية نفسها وميزانية التقييم نفسها قدر الإمكان.",
      "المسألة الأولى محدبة: خسارة انحدار خطي بمعامل واحد من الدرس الأول، حلها العالمي معروف w=3 وخسارته صفر. توقع أن يصل الانحدار التدرجي بدقة أعلى وبكلفة أقل من شبكة خشنة، وأن تقترب الشبكة الأدق لكن بكلفة أكبر. المسألة الثانية ذات واديين غير محدبة: ابدأ النزول من اليمين ومن اليسار ووثّق انتهاءه في قاعين مختلفين، فتثبت بنفسك أن البداية قرار لا تفصيل. هذه المقارنة الثلاثية — دقة وكلفة وحساسية بداية — هي قالب تقارير التحسين المهنية كلها.",
      "معايير القبول القابلة للقياس تعني أرقامًا يمكن لأي قارئ إعادة تشغيلها والتحقق منها: خطأ نهائي دون عتبة، وعدد تقييمات محسوب، ومسارات مطبوعة. تقريرك يجب أن يذكر لكل تجربة: المسألة والبداية والمعدل والخطوات والنتيجة والكلفة، ثم حكمًا مبررًا أي طريقة تختار ولماذا. لا تقبل عبارات مثل «عمل جيدًا» دون رقم؛ في التحسين كما في الهندسة، الرقم القابل لإعادة الإنتاج هو الحجة الوحيدة المحترمة.",
    ],
    explanationEn: [
      "A good project forces separate tools to work together: objective here, gradient there, grid search for comparison, stopping criterion, and a report judging by numbers not impressions. Your small engine takes a function, its gradient, a start, a learning rate, and step count, returning the full path not just the final point, because path shape — oscillation, crawl, or stability — is half the diagnosis. One interface for two methods makes comparison fair: same problem, same start, same evaluation budget as far as possible.",
      "Problem one is convex: the one-parameter linear regression loss from lesson one, global solution known w=3 with zero loss. Expect gradient descent to reach higher accuracy at lower cost than a coarse grid, and a finer grid to approach but cost more. Problem two is two-valley non-convex: start descent from right and left and document ending in different valleys, proving yourself that the start is a decision not a detail. This triple comparison — accuracy, cost, start sensitivity — templates all professional optimization reports.",
      "Measurable acceptance criteria mean numbers any reader can rerun and verify: final error below a threshold, counted evaluations, printed paths. Your report states per experiment: problem, start, rate, steps, result, and cost, then a justified verdict which method you choose and why. Accept no phrases like 'worked well' without a number; in optimization as in engineering, the reproducible number is the only respectable argument.",
    ],
    sections: [
      {
        title: {
          ar: "محرك موحد ومسألة محدبة (Unified Engine, Convex Problem)",
          en: "Unified Engine, Convex Problem",
        },
        paragraphs: {
          ar: [
            "صمّم المحرك دالتين: بحث شبكي يأخذ دالة ومجالًا وخطوة ويعيد الأفضل وعدد التقييمات، وانحدار تدرجي يأخذ دالة وتدرجًا وبداية ومعدلًا وخطوات ويعيد المسار والنهاية. على مسألة w=3 قارن شبكة خطوتها 0.5 بأحد عشر تقييمًا، وشبكة خطوتها 0.05 بمئة وواحد، وانحدارًا تدرجيًا من صفر بمعدل 0.1 لخمسين خطوة. سجل الخطأ عن الحل الحقيقي والكلفة لكل طريقة في جدول تقريرك، ولاحظ أن التدرج يشتري الدقة بمعلومة الميل لا بكثرة التجارب.",
            "عدّ التقييمات بصدق: كل حساب خسارة أو تدرج كلفة. البحث الشبكي يدفع تقييمًا لكل نقطة، والانحدار التدرجي يدفع تقييم تدرج لكل خطوة. في أبعاد كثيرة تنفجر كلفة الشبكة أسيًا بينما تبقى كلفة الخطوة التدرجية قريبة من تقييم واحد بالانتشار العكسي، وهي الحجة الاقتصادية الكبرى لهيمنة الطرق التدرجية على تدريب النماذج الحديثة كلها.",
          ],
          en: [
            "Design the engine as two functions: grid search taking function, range, and step, returning best and evaluation count; gradient descent taking function, gradient, start, rate, and steps, returning path and endpoint. On the w=3 problem compare a 0.5-step grid with eleven evaluations, a 0.05-step grid with a hundred and one, and gradient descent from zero at rate 0.1 for fifty steps. Record error from the true solution and cost per method in your report table, noting gradient buys accuracy with slope information, not trial volume.",
            "Count evaluations honestly: every loss or gradient computation costs. Grid search pays one evaluation per point, gradient descent one gradient evaluation per step. In many dimensions grid cost explodes exponentially while a gradient step stays near one evaluation via backpropagation, the great economic argument for gradient methods dominating all modern model training.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# محرك تحسين صغير: شبكة مقابل انحدار تدرجي على مسألة محدبة\ndata = [(1, 3), (2, 6), (3, 9), (4, 12)]\n\ndef loss(w):\n    return sum((w * x - y) ** 2 for x, y in data) / len(data)\n\ndef gradient(w):\n    return sum(2 * x * (w * x - y) for x, y in data) / len(data)\n\ndef grid_search(step):\n    points = [i * step for i in range(int(5 / step) + 1)]\n    best = min(points, key=loss)\n    return best, len(points)\n\ndef gradient_descent(start, eta, steps):\n    w = start\n    for _ in range(steps):\n        w -= eta * gradient(w)\n    return w, steps\n\nfor step in [0.5, 0.05]:\n    best, cost = grid_search(step)\n    print(f"grid step={step}: w={best:.3f} loss={loss(best):.5f} evals={cost}")\nw, cost = gradient_descent(0.0, 0.05, 50)\nprint(f"gradient descent: w={w:.3f} loss={loss(w):.5f} steps={cost}")',
          explanation: {
            ar: "نعرّف خسارة الانحدار وتدرجها، ودالتي المحرك: شبكة تعيد الأفضل وعدد التقييمات، ونزول يعيد النهاية وعدد الخطوات. نقارن شبكتين خشنة ودقيقة بنزول من صفر. لاحظ دقة النزول وكلفته مقابل كلفة الشبكة الدقيقة.",
            en: "We define regression loss and gradient plus both engine functions: grid returning best and evaluation count, descent returning endpoint and steps. We compare coarse and fine grids against descent from zero. Note descent accuracy and cost versus the fine grid's cost.",
          },
          expectedOutput:
            "grid step=0.5: w=3.000 loss=0.00000 evals=11\ngrid step=0.05: w=3.000 loss=0.00000 evals=101\ngradient descent: w=3.000 loss=0.00000 steps=50",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "عدّ الكلفة بصدق (Count Cost Honestly)",
            en: "Count Cost Honestly",
          },
          body: {
            ar: "مقارنة بلا عدّ تقييمات مقارنة مضللة. اذكر دائمًا كم مرة حسبت الدالة أو تدرجها، فالكلفة هي ما يدفع في الزمن والمال فعليًا.",
            en: "Comparison without counting evaluations misleads. Always state how many function or gradient computations you paid, because cost is what is actually paid in time and money.",
          },
        },
      },
      {
        title: {
          ar: "مسألة الواديين وحساسية البداية (Two Valleys and Start Sensitivity)",
          en: "Two Valleys and Start Sensitivity",
        },
        paragraphs: {
          ar: [
            "على دالة الواديين شغّل النزول نفسه من بدايتين: ‎-1.5‎ يسارًا و‎+1.5‎ يمينًا، بمعدل صغير آمن وخطوات كافية للاستقرار. وثّق النهايتين وقيمتيهما: قاع أعمق يسارًا وقاع محلي أعلى يمينًا. ثم جرّب بداية ثالثة قرب القمة بينهما ولاحظ بطء الهروب أو اتجاهه الحساس لضجيج صغير. هذه التجربة الواحدة تلخص لماذا تُجرّب بدايات متعددة في المسائل غير المحدبة المهمة ولماذا التهيئة درس مستقل لاحقًا.",
            "اكتب حكمك النهائي في التقرير بثلاث جمل مبررة بالأرقام: أي طريقة لمسألة محدبة كبيرة الأبعاد؟ متى يبقى البحث الشبكي مفيدًا؟ ما بروتوكول البدايات لمسألة غير محدبة؟ أضف حدود تجربتك بصدق: أبعاد صغيرة ودوال ناعمة وبلا ضجيج بيانات، فلا تعمم أكثر مما تحتمله الأدلة. الصدق في الحدود علامة تقرير مهني لا ضعف فيه.",
          ],
          en: [
            "On the two-valley function run identical descent from two starts: -1.5 left and +1.5 right, small safe rate, enough steps to settle. Document both endpoints and values: deeper valley left, higher local valley right. Then try a third start near the peak between them and watch slow escape or direction sensitive to tiny noise. This one experiment summarizes why multiple starts are tried in important non-convex problems and why initialization gets its own later lesson.",
            "Write your final verdict in three number-justified sentences: which method for a large convex problem? When does grid search remain useful? What start protocol for non-convex problems? Add your experiment's limits honestly: small dimensions, smooth functions, no data noise, so never generalize beyond evidence. Honest limits mark a professional report, not a weak one.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# حساسية البداية في دالة ذات واديين\ndef f(x):\n    return (x * x - 1) ** 2 + 0.3 * x\n\ndef gradient(x):\n    return 4 * x * (x * x - 1) + 0.3  # مشتقة (x^2-1)^2+0.3x\n\ndef descend(start, eta=0.05, steps=200):\n    x = start\n    for _ in range(steps):\n        x -= eta * gradient(x)\n    return x\n\nfor start in [-1.5, 0.1, 1.5]:\n    end = descend(start)\n    print(f"start={start:+.1f}  end x={end:+.3f}  f(end)={f(end):.3f}")',
          explanation: {
            ar: "نعرّف دالة الواديين وتدرجها بقاعدة السلسلة، وننزل من ثلاث بدايات بمعدل وخطوات ثابتين. توقع قاعين مختلفين من اليسار واليمين، ونهاية ثالثة تكشف حساسية البداية قرب القمة الفاصلة بين الواديين.",
            en: "We define the two-valley function and its gradient by the chain rule, descending from three starts at fixed rate and steps. Expect two different valleys from left and right, and a third endpoint revealing start sensitivity near the dividing peak.",
          },
          expectedOutput:
            "start=-1.5  end x=-1.036  f(end)=-0.305\nstart=+0.1  end x=+0.960  f(end)=0.294\nstart=+1.5  end x=+0.960  f(end)=0.294",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "معايير قبول المشروع (Project Acceptance Criteria)",
          en: "Project Acceptance Criteria",
        },
        headers: {
          ar: ["المعيار", "العتبة القابلة للقياس", "الدليل"],
          en: ["Criterion", "Measurable threshold", "Evidence"],
        },
        rows: [
          {
            cellsAr: [
              "دقة محدبة",
              "خطأ w النهائي دون 0.01",
              "رقم مطبوع قابل لإعادة التشغيل",
            ],
            cellsEn: [
              "Convex accuracy",
              "Final w error below 0.01",
              "Printed rerunnable number",
            ],
          },
          {
            cellsAr: [
              "كلفة موثقة",
              "عدد تقييمات لكل طريقة",
              "جدول مقارنة مكتمل",
            ],
            cellsEn: [
              "Documented cost",
              "Evaluation count per method",
              "Completed comparison table",
            ],
          },
          {
            cellsAr: [
              "حساسية بداية",
              "قاعان مختلفان موثقان برقمين",
              "نهايتان وقيمتاهما مطبوعتان",
            ],
            cellsEn: [
              "Start sensitivity",
              "Two distinct valleys documented",
              "Both endpoints and values printed",
            ],
          },
          {
            cellsAr: [
              "حكم مبرر",
              "ثلاث جمل مربوطة بالأرقام",
              "تقرير مكتوب لا انطباعات",
            ],
            cellsEn: [
              "Justified verdict",
              "Three sentences tied to numbers",
              "Written report, no impressions",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "مقارنة غير عادلة (Unfair Comparison)",
          en: "Unfair Comparison",
        },
        body: {
          ar: "بدايات أو ميزانيات تقييم مختلفة تجعل الحكم باطلًا. وحّد المسألة والبداية وعدّ الكلفة قبل إعلان فائز.",
          en: "Different starts or evaluation budgets invalidate the verdict. Unify problem and start and count cost before declaring a winner.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تعميم فوق الأدلة (Overgeneralizing)",
          en: "Overgeneralizing",
        },
        body: {
          ar: "تجربة بعد واحد لا تحسم سلوك ملايين الأبعاد. اذكر حدود تجربتك صراحة وقيّد حكمك بها.",
          en: "A one-dimensional experiment cannot settle million-dimensional behavior. State your limits explicitly and bind your verdict to them.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "مسار كامل لا نهاية فقط (Full Path, Not Just Endpoint)",
          en: "Full Path, Not Just Endpoint",
        },
        body: {
          ar: "نهايتان متساويتان قد تخفيان تذبذبًا خطيرًا في إحداهما. احفظ المسار وافحص شكله قبل الحكم على الاستقرار.",
          en: "Equal endpoints can hide dangerous oscillation in one path. Keep the path and inspect its shape before judging stability.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أضف معيار توقف للمحرك (Add Stopping to the Engine)",
          en: "Add Stopping to the Engine",
        },
        prompt: {
          ar: "عدّل الانحدار التدرجي في المحرك ليتوقف عند تغير خسارة دون 1e-9 أو سقف خطوات، واطبع خطوات التوقف الفعلية على المسألة المحدبة.",
          en: "Modify the engine's gradient descent to stop on loss change below 1e-9 or a step cap, printing actual stopping steps on the convex problem.",
        },
        hint: {
          ar: "قارن خسارة كل خطوة بسابقتها كما في درس النزول.",
          en: "Compare each step's loss with the previous as in the descent lesson.",
        },
        solution: {
          language: "python",
          code: 'data = [(1, 3), (2, 6), (3, 9), (4, 12)]\n\ndef loss(w):\n    return sum((w * x - y) ** 2 for x, y in data) / len(data)\n\ndef gradient(w):\n    return sum(2 * x * (w * x - y) for x, y in data) / len(data)\n\nw, previous = 0.0, loss(0.0)\nfor step in range(1, 1001):\n    w -= 0.05 * gradient(w)\n    current = loss(w)\n    if abs(previous - current) < 1e-9:\n        print(f"stopped step={step} w={w:.4f} loss={current:.6f}")\n        break\n    previous = current',
          explanation: {
            ar: "المحرك يتوقف ذاتيًا عند عتبة التغير بدل عدد خطوات مفروض، فيوثق كلفته الفعلية لا القصوى.",
            en: "The engine stops itself at the change threshold instead of an imposed step count, documenting actual rather than maximum cost.",
          },
        },
      },
      {
        title: {
          ar: "بدايات كثيرة خريطة أحواض (Many Starts, Basin Map)",
          en: "Many Starts, Basin Map",
        },
        prompt: {
          ar: "شغّل نزول الواديين من بدايات كل 0.5 بين ‎-2‎ و‎2‎ واطبع لكل بداية القاع الذي انتهت إليه مصنفًا يسارًا أو يمينًا.",
          en: "Run two-valley descent from starts every 0.5 between -2 and 2, printing for each start which valley it ended in, labeled left or right.",
        },
        hint: {
          ar: "صنّف النهاية بإشارة x النهائية.",
          en: "Classify the endpoint by final x sign.",
        },
        solution: {
          language: "python",
          code: 'def f(x):\n    return (x * x - 1) ** 2 + 0.3 * x\n\ndef gradient(x):\n    return 4 * x * (x * x - 1) + 0.3\n\ndef descend(start, eta=0.05, steps=200):\n    x = start\n    for _ in range(steps):\n        x -= eta * gradient(x)\n    return x\n\nfor i in range(9):\n    start = -2.0 + 0.5 * i\n    end = descend(start)\n    basin = "left" if end < 0 else "right"\n    print(f"start={start:+.1f}  end={end:+.3f}  basin={basin}")',
          explanation: {
            ar: "الخريطة تظهر حوض جذب لكل قاع: بدايات يسار القمة الفاصلة تنتهي يسارًا ويمينها يمينًا، وهو مفهوم حوض الجذب عمليًا.",
            en: "The map shows each valley's basin of attraction: starts left of the dividing peak end left, right of it end right, the basin concept in practice.",
          },
        },
      },
    ],
    takeawaysAr: [
      "محرك موحد وعدّ كلفة صادق يجعلان مقارنة الطرق عادلة وقابلة للتحقق.",
      "في المحدبة يشتري التدرج الدقة بمعلومة الميل لا بكثرة التجارب الشبكية.",
      "في غير المحدبة البداية تحدد القاع، فالبدايات المتعددة بروتوكول لا ترف.",
      "تقرير مهني: أرقام قابلة لإعادة التشغيل وحدود معلنة وحكم مربوط بالأدلة.",
    ],
    takeawaysEn: [
      "A unified engine and honest cost counting make method comparison fair and verifiable.",
      "In convex problems gradient buys accuracy with slope information, not grid trial volume.",
      "In non-convex problems the start decides the valley, so multiple starts are protocol, not luxury.",
      "Professional report: rerunnable numbers, declared limits, verdict tied to evidence.",
    ],
    glossary: [
      {
        term: "Basin of Attraction",
        termAr: "حوض الجذب",
        definition: {
          ar: "مجموعة البدايات التي ينتهي نزولها في القاع نفسه.",
          en: "Set of starts whose descent ends in the same valley.",
        },
      },
      {
        term: "Evaluation Budget",
        termAr: "ميزانية التقييم",
        definition: {
          ar: "عدد مرات حساب الدالة أو تدرجها المسموح في تجربة.",
          en: "Allowed count of function or gradient computations in an experiment.",
        },
      },
      {
        term: "Acceptance Criterion",
        termAr: "معيار القبول",
        definition: {
          ar: "عتبة رقمية قابلة للقياس تحسم نجاح العمل أو فشله.",
          en: "A measurable numeric threshold deciding work success or failure.",
        },
      },
      {
        term: "Path",
        termAr: "المسار",
        definition: {
          ar: "تسلسل نقاط النزول كاملًا لا نقطته الأخيرة فقط.",
          en: "The full sequence of descent points, not only the endpoint.",
        },
      },
      {
        term: "Reproducibility",
        termAr: "قابلية إعادة الإنتاج",
        definition: {
          ar: "قدرة قارئ على إعادة تشغيل التجربة والحصول على الأرقام نفسها.",
          en: "A reader's ability to rerun an experiment and get the same numbers.",
        },
      },
    ],
    code: '# مشروع الوحدة الأولى مبسطًا: محرك ومقارنة وحكم بالأرقام\ndata = [(1, 3), (2, 6), (3, 9), (4, 12)]\n\ndef loss(w):\n    return sum((w * x - y) ** 2 for x, y in data) / len(data)\n\ndef gradient(w):\n    return sum(2 * x * (w * x - y) for x, y in data) / len(data)\n\ngrid_best = min([i * 0.5 for i in range(11)], key=loss)\nw = 0.0\nfor _ in range(50):\n    w -= 0.05 * gradient(w)\nprint(f"grid: w={grid_best:.3f} loss={loss(grid_best):.5f} evals=11")\nprint(f"descent: w={w:.3f} loss={loss(w):.5f} steps=50")',
    quiz: [
      {
        questionAr: "مقارنة عادلة بين طريقتي تحسين تشترط:",
        questionEn: "A fair comparison of two optimization methods requires:",
        optionsAr: [
          "توحيد المسألة وعدّ كلفة التقييم",
          "بدايات مختلفة لكل طريقة",
          "إخفاء أرقام الكلفة تمامًا",
          "الحكم بالانطباع البصري فقط بصورة مطلقة لا تقبل أي تقييد",
        ],
        optionsEn: [
          "Same problem and counted evaluation cost",
          "Different starts per method",
          "Hiding cost numbers entirely",
          "Judging by visual impression only in an absolute way allowing no qualification",
        ],
        answer: 0,
        explanationAr:
          "بلا توحيد وعدّ كلفة لا يعرف القارئ هل الفوز للطريقة أم لميزانية أكبر.",
        explanationEn:
          "Without unification and cost counting readers cannot tell whether victory came from method or bigger budget.",
      },
      {
        questionAr: "في مسألة الواديين، تغيير نقطة البداية قد:",
        questionEn: "In the two-valley problem, changing the start may:",
        optionsAr: [
          "يلغي الدالة نفسها نهائيًا",
          "ينهي النزول في قاع مختلف",
          "يجعل الخسارة صفرًا دائمًا",
          "يوقف الحاسوب عن العمل",
        ],
        optionsEn: [
          "Delete the function itself entirely",
          "End descent in a different valley",
          "Always make loss exactly zero",
          "Stop the computer from working",
        ],
        answer: 1,
        explanationAr:
          "لكل قاع حوض جذب من البدايات، فالبداية قرار يحدد الوجهة في غير المحدبة.",
        explanationEn:
          "Each valley has a basin of starts, so the start is a decision fixing destination in non-convex problems.",
      },
      {
        questionAr: "معيار قبول قابل للقياس يعني:",
        questionEn: "A measurable acceptance criterion means:",
        optionsAr: [
          "ذوقًا شخصيًا لا يُناقش",
          "عبارة مدح عامة بلا أرقام دون أي استثناء يذكر أبدًا",
          "عتبة رقمية يمكن إعادة التحقق منها",
          "وعدًا مستقبليًا غير محدد",
        ],
        optionsEn: [
          "Personal taste beyond discussion",
          "General praise without numbers without any exception ever",
          "A numeric threshold others can re-verify",
          "An unspecified future promise",
        ],
        answer: 2,
        explanationAr:
          "الرقم القابل لإعادة التشغيل هو الحجة المحترمة الوحيدة في تقارير التحسين.",
        explanationEn:
          "The rerunnable number is the only respectable argument in optimization reports.",
      },
      {
        questionAr: "حفظ مسار النزول كاملًا مهم لأنه يكشف:",
        questionEn: "Keeping the full descent path matters because it reveals:",
        optionsAr: [
          "لون واجهة المحرر فقط",
          "سرعة اتصال الشبكة المحلية مهما كانت طبيعة المسألة المدروسة",
          "أسماء متغيرات الكود كلها",
          "تذبذبًا أو زحفًا تخفيه النهاية",
        ],
        optionsEn: [
          "Only the editor interface color",
          "Local network connection speed whatever the studied problem's nature",
          "All code variable names",
          "Oscillation or crawl the endpoint hides",
        ],
        answer: 3,
        explanationAr:
          "نهايتان متساويتان قد تخفيان استقرارًا في مسار وتذبذبًا خطيرًا في آخر.",
        explanationEn:
          "Equal endpoints can hide stability in one path and dangerous oscillation in another.",
      },
    ],
  },
];
