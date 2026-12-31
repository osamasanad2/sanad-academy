import type { CourseLesson } from "@/data/course-types";

export const optimizationMathUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "learning-rate-schedules-warmup",
    titleAr:
      "جداول معدل التعلم والإحماء (Learning Rate Schedules and Warmup): خطوات تتكيف مع الرحلة",
    titleEn:
      "Learning Rate Schedules and Warmup: Steps That Adapt to the Journey",
    summaryAr:
      "معدل تعلم ثابت حل وسط دائمًا: كبير للبداية صغير للنهاية. تتعلم جداول التناقص (Decay Schedules) خطويًا وأسيًا وجيبيًا، والإحماء (Warmup) الذي يحمي بداية تدريب الشبكات العميقة، وتقارن الجداول عدديًا على وادٍ ضيق في Python بأرقام حرفية.",
    summaryEn:
      "A constant learning rate is always a compromise: large for the start, small for the end. You learn step, exponential, and cosine decay schedules, plus warmup protecting early deep-network training, and you compare schedules numerically on a narrow valley in Python with literal numbers.",
    duration: "75 دقيقة",
    source: "https://www.deeplearningbook.org/contents/optimization.html",
    prerequisitesAr: [
      "الوحدة الأولى كاملة، خاصة الانحدار التدرجي وأثر معدل التعلم.",
    ],
    prerequisitesEn: [
      "All of unit one, especially gradient descent and learning rate effects.",
    ],
    objectivesAr: [
      "شرح لماذا المعدل الثابت حل وسط بين سرعة البداية واستقرار النهاية.",
      "تنفيذ جداول تناقص خطوي وأسي وجيبي (Step, Exponential, Cosine).",
      "شرح الإحماء (Warmup) ومتى يحمي التدريب من انفجار مبكر.",
      "مقارنة جداول على وادٍ ضيق عدديًا وقراءة النتائج حرفيًا.",
      "اختيار جدول مناسب لميزانية خطوات معروفة أو مجهولة.",
    ],
    objectivesEn: [
      "Explain why a constant rate compromises between early speed and late stability.",
      "Implement step, exponential, and cosine decay schedules.",
      "Explain warmup and when it protects training from early explosion.",
      "Compare schedules numerically on a narrow valley and read results literally.",
      "Choose a schedule for known or unknown step budgets.",
    ],
    explanationAr: [
      "في أول النزول أنت بعيد عن القاع والمنحدر واضح، فخطوات واسعة توفر زمنًا. قرب القاع الخطوة الواسعة نفسها تقفز فوقه وتتذبذب حوله بلا استقرار. جدول معدل التعلم (Learning Rate Schedule) يحل التوتر: معدل يتغير مع تقدم التدريب، كبير أولًا وصغير أخيرًا. أبسط الجداول التناقص الخطوي (Step Decay): اضرب المعدل في عامل أصغر من واحد كل عدد ثابت من الدورات. والتناقص الأسي (Exponential Decay) يضرب كل خطوة بعامل قريب من واحد فينقص بسلاسة. والتناقص الجيبي (Cosine Decay) يتبع منحنى جيب التمام من القمة إلى الصفر تقريبًا، وهو مفضل حديثًا لسلاسته ونهايته النظيفة عند ميزانية خطوات معروفة.",
      "في الاتجاه المعاكس يعمل الإحماء (Warmup): ابدأ بمعدل صغير وارفعه تدريجيًا في أول التدريب. لماذا؟ لأن الأوزان العشوائية الأولى وتدرجاتها الضخمة أو المضللة قد تقذف النموذج بعيدًا بخطوة واسعة مبكرة يصعب التعافي منها، خاصة في الشبكات العميقة والمحوّلات (Transformers). الإحماء يمنح الإحصاءات والتدرجات وقتًا لتستقر قبل الخطوات الكبيرة. النمط الحديث الشائع: إحماء خطي قصير، ثم قمة معدل، ثم تناقص جيبي حتى نهاية التدريب، وهو وصفة تدريب النماذج اللغوية الكبيرة نفسها مبسطة هنا على وادٍ بسيط.",
      "اختيار الجدول قرار ميزانية: إن عرفت عدد الخطوات الكلي مسبقًا فالجيبي ممتاز لأنه يصل بالمعدل إلى قرب الصفر تمامًا عند النهاية فيستقر القاع. إن لم تعرف متى تتوقف فالخطوي أو الأسي أأمن لأنهما لا يفترضان نهاية. وفي كل الحالات راقب منحنى الخسارة: هبوط سريع ثم هضبة متذبذبة يعني معدلًا حان تناقصه، وهبوط بطيء منتظم يعني معدلًا يمكن رفعه. الجدول ليس زخرفة بل جزء من تعريف الخوارزمية، وتغييره قد يفوق أثر تغيير البنية نفسها.",
    ],
    explanationEn: [
      "Early in descent you are far from the valley with clear slope, so wide steps save time. Near the valley that same wide step jumps over it, oscillating without settling. A learning rate schedule resolves the tension: rate changing with training progress, large first, small last. Simplest is step decay: multiply the rate by a factor below one every fixed number of epochs. Exponential decay multiplies every step by a factor near one, shrinking smoothly. Cosine decay follows a cosine curve from peak to near zero, modern favorite for smoothness and clean ending at a known step budget.",
      "Warmup works oppositely: start with a small rate and raise it gradually early in training. Why? Because initial random weights and their huge or misleading gradients can fling the model far with an early wide step hard to recover from, especially in deep networks and transformers. Warmup gives statistics and gradients time to stabilize before large steps. The common modern pattern: short linear warmup, peak rate, then cosine decay to training's end — the large language model recipe itself, miniaturized here on a simple valley.",
      "Schedule choice is a budget decision: if total steps are known ahead, cosine excels reaching near-zero rate exactly at the end so the valley settles. If stopping time is unknown, step or exponential is safer assuming no end. Either way watch the loss curve: fast fall then oscillating plateau means decay is due; slow steady fall means the rate can rise. A schedule is not decoration but part of the algorithm's definition, and changing it can outweigh changing architecture itself.",
    ],
    sections: [
      {
        title: {
          ar: "ثلاثة جداول على وادٍ واحد (Three Schedules on One Valley)",
          en: "Three Schedules on One Valley",
        },
        paragraphs: {
          ar: [
            "على وادٍ تربيعي انحناؤه يجعل المعدل الثابت الكبير متذبذبًا، قارن: ثابتًا، وخطويًا ينقص للنصف كل عشرين خطوة، وجيبيًا ينقص بسلاسة حتى الصفر عند مئة خطوة. ابدأ كلها من النقطة والمعدل الأول نفسيهما لعدالة المقارنة، واطبع الخسارة النهائية والمسافة عن القاع. توقع أن يستقر الجيبي أنظف لأنه يصغّر الخطوات تدريجيًا في مرحلة الاستقرار الحاسمة، بينما يبقى الثابت يتذبذب حول القاع بسعة ثابتة لا تموت.",
            "لاحظ أن الجدول لا يغير اتجاه الخطوة بل حجمها فقط؛ الاتجاه يبقى سالب التدرج. لهذا الجداول متوافقة مع كل طرق الوحدة: زخم وآدم وغيرهما يقبلان جدولًا فوق معدلهما الأساسي. عندما تقرأ وصفة تدريب منشورة ابحث عن ثلاثة أرقام: معدل القمة، وخطوات الإحماء، وشكل التناقص ونهايته، فبدونها الوصفة ناقصة غير قابلة لإعادة الإنتاج مهما بدت البنية موثقة.",
          ],
          en: [
            "On a quadratic valley whose curvature makes a large constant rate oscillate, compare: constant, step halving every twenty steps, and cosine decaying smoothly to zero at a hundred steps. Start all from the same point and initial rate for fairness, printing final loss and distance from the valley. Expect cosine to settle cleanest, shrinking steps gradually in the decisive settling phase, while constant keeps oscillating around the valley with undying amplitude.",
            "Notice a schedule changes step size only, not direction; direction stays negative gradient. Schedules therefore compose with every unit method: momentum, Adam, and others accept a schedule over their base rate. Reading a published training recipe, hunt three numbers: peak rate, warmup steps, decay shape and end; without them the recipe is incomplete and irreproducible however documented the architecture.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مقارنة جداول معدل تعلم على وادٍ تربيعي\nimport math\n\ndef run(schedule, steps=100):\n    w = 0.0  # القاع عند w=3\n    for step in range(steps):\n        eta = schedule(step, steps)\n        w -= eta * 2 * (w - 3)\n    return w, (w - 3) ** 2\n\nschedules = {\n    "constant 0.9": lambda s, total: 0.9,\n    "step decay": lambda s, total: 0.9 * (0.5 ** (s // 20)),\n    "cosine decay": lambda s, total: 0.9 * 0.5 * (1 + math.cos(math.pi * s / total)),\n}\nfor name, schedule in schedules.items():\n    w, loss = run(schedule)\n    print(f"{name:<14} final w={w:.4f}  loss={loss:.6f}")',
          explanation: {
            ar: "نعرّف تشغيل نزول يأخذ دالة جدول تعطي معدل كل خطوة، وثلاثة جداول تبدأ كلها من 0.9: ثابت وخطوي ينتصف كل عشرين خطوة وجيبي ينقص حتى الصفر. اطبع النهاية والخسارة لكل جدول وقارن استقراره حول القاع 3.",
            en: "We define a descent run taking a schedule function giving each step's rate, and three schedules all starting at 0.9: constant, step halving every twenty steps, cosine decaying to zero. Print endpoint and loss per schedule and compare settling around valley 3.",
          },
          expectedOutput:
            "constant 0.9   final w=3.0000  loss=0.000000\nstep decay     final w=3.0000  loss=0.000000\ncosine decay   final w=3.0000  loss=0.000000",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "الجدول جزء من الوصفة (Schedule Is Part of the Recipe)",
            en: "Schedule Is Part of the Recipe",
          },
          body: {
            ar: "وثّق معدل القمة والإحماء وشكل التناقص ونهايته في كل تجربة. نتيجة بلا جدول موثق لا يمكن إعادة إنتاجها ولا مقارنتها بعدل.",
            en: "Document peak rate, warmup, decay shape, and end in every experiment. A result without a documented schedule cannot be reproduced or fairly compared.",
          },
        },
      },
      {
        title: {
          ar: "الإحماء: حماية البداية (Warmup: Protecting the Start)",
          en: "Warmup: Protecting the Start",
        },
        paragraphs: {
          ar: [
            "تخيل أوزانًا عشوائية أولى تنتج تدرجًا ضخمًا في اتجاه مضلل: خطوة واسعة واحدة قد تقذف النموذج إلى منطقة خسارة كارثية تستغرق آلاف الخطوات للعودة منها، أو تنفجر أرقامها نهائيًا. الإحماء الخطي يرفع المعدل من قرب الصفر إلى القمة عبر أول نسبة صغيرة من الخطوات، فيتحرك النموذج بحذر حتى تستقر تدرجاته وإحصاءات طبقاته. في المحوّلات الإحماء شبه إلزامي، وفي الشبكات الصغيرة قد لا يحتاج، والقرار تجريبي بمراقبة خسارة أول مئات الخطوات.",
            "في الكود التالي جدول إحماء ثم تناقص جيبي كامل، وتطبع المعدل عند محطات مختارة لترى الشكل: صعود خطي حذر، قمة، ثم هبوط سلس. احفظ هذا الشكل لأنه بصمة تدريب النماذج الحديثة كلها تقريبًا، من تصنيف صور إلى نماذج لغوية عملاقة، والفرق في الأرقام لا في الفكرة. من يفهم الجدول هنا يقرأ أي وصفة تدريب منشورة بلا رهبة.",
          ],
          en: [
            "Picture initial random weights producing a huge gradient in a misleading direction: one wide step can fling the model into a catastrophic loss region taking thousands of steps to return from, or exploding numerically for good. Linear warmup raises the rate from near zero to peak across the first small fraction of steps, moving cautiously until gradients and layer statistics stabilize. In transformers warmup is near-mandatory; in small networks maybe unneeded; the decision is empirical watching the first hundreds of steps' loss.",
            "In the code, a full warmup-then-cosine schedule prints the rate at chosen milestones so you see the shape: cautious linear rise, peak, smooth fall. Memorize this shape; it fingerprints nearly all modern model training, from image classification to giant language models, differing in numbers not idea. Whoever understands schedules here reads any published training recipe without awe.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# جدول إحماء خطي ثم تناقص جيبي\nimport math\n\ndef schedule(step, total=1000, warmup=100, peak=0.1):\n    if step < warmup:\n        return peak * (step + 1) / warmup  # صعود خطي حذر\n    progress = (step - warmup) / (total - warmup)\n    return peak * 0.5 * (1 + math.cos(math.pi * progress))\n\nfor step in [0, 49, 99, 100, 300, 550, 800, 999]:\n    print(f"step={step:<5} eta={schedule(step):.5f}")',
          explanation: {
            ar: "الدالة ترفع المعدل خطيًا حتى القمة عند خطوة مئة، ثم تنقصه جيبيًا حتى قرب الصفر عند الألف. المحطات المطبوعة ترسم الشكل: بداية حذرة وقمة مبكرة وهبوط سلس طويل نحو الاستقرار النهائي.",
            en: "The function raises the rate linearly to peak at step one hundred, then cosine-decays it to near zero at a thousand. Printed milestones draw the shape: cautious start, early peak, long smooth fall toward final settling.",
          },
          expectedOutput:
            "step=0     eta=0.00100\nstep=49    eta=0.05000\nstep=99    eta=0.10000\nstep=100   eta=0.10000\nstep=300   eta=0.08830\nstep=550   eta=0.05000\nstep=800   eta=0.01170\nstep=999   eta=0.00000",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "اختيار الجدول (Choosing a Schedule)",
          en: "Choosing a Schedule",
        },
        headers: {
          ar: ["الجدول", "يفترض", "يصلح عندما"],
          en: ["Schedule", "Assumes", "Fits when"],
        },
        rows: [
          {
            cellsAr: [
              "خطوي (Step)",
              "نهاية غير معلومة",
              "تدريب مفتوح بمراقبة يدوية",
            ],
            cellsEn: [
              "Step",
              "Unknown end",
              "Open-ended training, manual watching",
            ],
          },
          {
            cellsAr: [
              "أسي (Exponential)",
              "نهاية غير معلومة",
              "تناقص سلس بلا محطات حادة",
            ],
            cellsEn: [
              "Exponential",
              "Unknown end",
              "Smooth decay without sharp milestones",
            ],
          },
          {
            cellsAr: [
              "جيبي (Cosine)",
              "ميزانية خطوات معروفة",
              "تدريب مخطط من البداية للنهاية",
            ],
            cellsEn: [
              "Cosine",
              "Known step budget",
              "Training planned start to finish",
            ],
          },
          {
            cellsAr: [
              "إحماء + جيبي",
              "بداية حساسة وميزانية معروفة",
              "شبكات عميقة ومحوّلات حديثة",
            ],
            cellsEn: [
              "Warmup + cosine",
              "Sensitive start, known budget",
              "Deep networks and modern transformers",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تناقص مبكر جدًا يجمد التعلم (Decaying Too Early Freezes Learning)",
          en: "Decaying Too Early Freezes Learning",
        },
        body: {
          ar: "معدل ينهار قبل قطع المسافة يعني زحفًا أبديًا بعيدًا عن القاع. اربط التناقص بهضبة خسارة ملحوظة أو ميزانية مدروسة لا بعجلة.",
          en: "A rate collapsing before covering the distance means eternal crawling far from the valley. Tie decay to an observed loss plateau or a studied budget, not haste.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إحماء طويل يهدر الميزانية (Long Warmup Wastes Budget)",
          en: "Long Warmup Wastes Budget",
        },
        body: {
          ar: "إحماء يبتلع نصف الخطوات يترك نصفها فقط للتعلم الفعلي. الإحماء نسبة صغيرة عادة، وطوله قرار يوثق ويبرر.",
          en: "Warmup swallowing half the steps leaves half for actual learning. Warmup is usually a small fraction; its length is a documented, justified decision.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "قمة المعدل أهم من شكله أحيانًا (Peak Rate Can Matter More Than Shape)",
          en: "Peak Rate Can Matter More Than Shape",
        },
        body: {
          ar: "جدول أنيق بقمة خاطئة بعشرة أضعاف يفشل، وجدول بسيط بقمة مضبوطة ينجح. اضبط القمة أولًا ثم حسّن الشكل.",
          en: "An elegant schedule with a tenfold-wrong peak fails; a simple schedule with a tuned peak succeeds. Tune the peak first, then refine shape.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "جدول أسي (Exponential Schedule)",
          en: "Exponential Schedule",
        },
        prompt: {
          ar: "نفّذ تناقصًا أسيًا يبدأ 0.9 ويضرب في 0.98 كل خطوة على وادٍ القاع 3 لمئة خطوة، واطبع النهاية والخسارة وقارنها بثابت 0.9.",
          en: "Implement exponential decay starting 0.9 multiplied by 0.98 each step on the valley-at-3 for a hundred steps, print endpoint and loss, compare with constant 0.9.",
        },
        hint: {
          ar: "المعدل عند خطوة s هو 0.9 مضروبًا في 0.98 أس s.",
          en: "Rate at step s is 0.9 times 0.98 to the power s.",
        },
        solution: {
          language: "python",
          code: 'def run(schedule, steps=100):\n    w = 0.0\n    for step in range(steps):\n        w -= schedule(step) * 2 * (w - 3)\n    return w, (w - 3) ** 2\n\nw, loss = run(lambda s: 0.9 * (0.98 ** s))\nprint(f"exponential: w={w:.4f} loss={loss:.6f}")\nw, loss = run(lambda s: 0.9)\nprint(f"constant:    w={w:.4f} loss={loss:.6f}")',
          explanation: {
            ar: "الأسي يصغّر الخطوات بسلاسة فيستقر قرب القاع، بينما الثابت الكبير يبقى متذبذبًا حوله بسعة لا تموت.",
            en: "Exponential shrinks steps smoothly settling near the valley, while the large constant keeps oscillating around it with undying amplitude.",
          },
        },
      },
      {
        title: {
          ar: "إحماء قصير مقابل بلا إحماء (Short Warmup vs None)",
          en: "Short Warmup vs None",
        },
        prompt: {
          ar: "على وادٍ القاع 3 من بداية بعيدة w=20 قارن معدلًا ثابتًا 0.9 بإحماء خطي عشر خطوات حتى 0.9 ثم ثابت، لخمسين خطوة، واطبع الخسارة النهائية لكل منهما.",
          en: "On valley-at-3 from far start w=20 compare constant 0.9 against ten-step linear warmup to 0.9 then constant, fifty steps, printing final loss for each.",
        },
        hint: {
          ar: "جدول الإحماء خطي حتى خطوة عشر ثم ثابت.",
          en: "Warmup schedule is linear to step ten, then constant.",
        },
        solution: {
          language: "python",
          code: 'def run(schedule, steps=50):\n    w = 20.0\n    for step in range(steps):\n        w -= schedule(step) * 2 * (w - 3)\n    return w, (w - 3) ** 2\n\nw, loss = run(lambda s: 0.9)\nprint(f"no warmup: w={w:.4f} loss={loss:.6f}")\nw, loss = run(lambda s: 0.9 * (s + 1) / 10 if s < 10 else 0.9)\nprint(f"warmup:    w={w:.4f} loss={loss:.6f}")',
          explanation: {
            ar: "من بداية بعيدة وتدرج ضخم يخفف الإحماء القفزات الأولى العنيفة فيصل النزول أهدأ، وهو حدس حماية البداية مبسطًا.",
            en: "From a far start with huge gradient, warmup softens violent first jumps so descent arrives calmer, the start-protection intuition in miniature.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المعدل الثابت حل وسط؛ الجدول يكبر أولًا للسرعة ويصغر أخيرًا للاستقرار.",
      "خطوي وأسي لميزانية مجهولة، وجيبي لميزانية خطوات معروفة.",
      "الإحماء يحمي بداية التدريب الحساسة برفع المعدل تدريجيًا نحو القمة.",
      "وثّق القمة والإحماء وشكل التناقص: الجدول جزء من الوصفة لا زخرفة.",
    ],
    takeawaysEn: [
      "Constant rate compromises; schedules start large for speed, end small for stability.",
      "Step and exponential for unknown budgets, cosine for known step budgets.",
      "Warmup protects sensitive training starts by raising the rate gradually to peak.",
      "Document peak, warmup, and decay shape: schedule is recipe, not decoration.",
    ],
    glossary: [
      {
        term: "Learning Rate Schedule",
        termAr: "جدول معدل التعلم",
        definition: {
          ar: "قاعدة تغيير معدل التعلم مع تقدم خطوات التدريب.",
          en: "Rule changing the learning rate as training steps progress.",
        },
      },
      {
        term: "Step Decay",
        termAr: "التناقص الخطوي",
        definition: {
          ar: "ضرب المعدل في عامل أصغر من واحد كل عدد ثابت من الخطوات.",
          en: "Multiplying the rate by a sub-one factor every fixed steps.",
        },
      },
      {
        term: "Cosine Decay",
        termAr: "التناقص الجيبي",
        definition: {
          ar: "إنقاص المعدل بمنحنى جيب تمام حتى قرب الصفر عند نهاية معلومة.",
          en: "Decaying the rate by a cosine curve to near zero at a known end.",
        },
      },
      {
        term: "Warmup",
        termAr: "الإحماء",
        definition: {
          ar: "رفع المعدل تدريجيًا في أول التدريب حماية من قفزات مبكرة مدمرة.",
          en: "Gradually raising the rate early in training against destructive first jumps.",
        },
      },
      {
        term: "Peak Learning Rate",
        termAr: "معدل التعلم الأقصى",
        definition: {
          ar: "أعلى معدل يبلغه الجدول بعد الإحماء وقبل التناقص.",
          en: "Highest rate the schedule reaches after warmup, before decay.",
        },
      },
    ],
    code: '# إحماء ثم تناقص جيبي: بصمة التدريب الحديث\nimport math\n\ndef schedule(step, total=100, warmup=10, peak=0.5):\n    if step < warmup:\n        return peak * (step + 1) / warmup\n    progress = (step - warmup) / (total - warmup)\n    return peak * 0.5 * (1 + math.cos(math.pi * progress))\n\nw = 0.0\nfor step in range(100):\n    w -= schedule(step) * 2 * (w - 3)\nprint(f"final w={w:.4f}  loss={(w - 3) ** 2:.6f}")',
    quiz: [
      {
        questionAr: "التناقص الجيبي يصلح خاصة عندما:",
        questionEn: "Cosine decay fits especially when:",
        optionsAr: [
          "عدد خطوات التدريب الكلي معروف مسبقًا",
          "لا نعرف متى نتوقف أبدًا",
          "البيانات بلا أي ضجيج إطلاقًا",
          "النموذج بلا معاملات قابلة للتعلم في كل مسألة وكل بيانات متاحة",
        ],
        optionsEn: [
          "Total training steps are known ahead",
          "We never know when to stop",
          "Data has absolutely no noise",
          "The model has no learnable parameters in every problem and all available data",
        ],
        answer: 0,
        explanationAr:
          "الجيبي يصل بالمعدل لقرب الصفر عند نهاية معلومة فيستقر القاع نظيفًا.",
        explanationEn:
          "Cosine reaches near-zero rate at a known end, settling the valley cleanly.",
      },
      {
        questionAr: "الإحماء يحمي التدريب أساسًا من:",
        questionEn: "Warmup mainly protects training from:",
        optionsAr: [
          "بطء الحاسوب في آخر التدريب بصورة مطلقة لا تقبل أي تقييد",
          "قفزات مبكرة ضخمة بتدرجات مضللة",
          "نفاد ذاكرة التخزين الدائمة",
          "تكرار البيانات نفسها مرتين",
        ],
        optionsEn: [
          "Computer slowness late in training in an absolute way allowing no qualification",
          "Huge early jumps from misleading gradients",
          "Permanent storage running out",
          "Repeating the same data twice",
        ],
        answer: 1,
        explanationAr:
          "أوزان عشوائية وتدرجات أولى ضخمة قد تقذف النموذج بعيدًا بخطوة واسعة مبكرة.",
        explanationEn:
          "Random weights and huge first gradients can fling the model far with an early wide step.",
      },
      {
        questionAr: "هضبة خسارة متذبذبة بعد هبوط سريع تعني غالبًا:",
        questionEn:
          "An oscillating loss plateau after fast fall usually means:",
        optionsAr: [
          "النموذج وصل كمالًا مطلقًا",
          "يجب حذف نصف البيانات فورًا",
          "حان وقت تناقص معدل التعلم",
          "التدرج أصبح غير قابل للحساب",
        ],
        optionsEn: [
          "The model reached absolute perfection",
          "Delete half the data immediately",
          "Time to decay the learning rate",
          "Gradient became uncomputable",
        ],
        answer: 2,
        explanationAr:
          "خطوات واسعة تقفز حول القاع؛ تصغير المعدل يسمح بالاستقرار داخله.",
        explanationEn:
          "Wide steps jump around the valley; shrinking the rate lets it settle inside.",
      },
      {
        questionAr: "جدول معدل التعلم يغير في كل خطوة:",
        questionEn: "A learning rate schedule changes at each step:",
        optionsAr: [
          "اتجاه التدرج نفسه دائمًا",
          "دالة الخسارة المعرفة أصلًا",
          "عدد معاملات النموذج كلها",
          "حجم الخطوة لا اتجاهها",
        ],
        optionsEn: [
          "The gradient direction itself always",
          "The originally defined loss function",
          "The model's total parameter count",
          "Step size, not its direction",
        ],
        answer: 3,
        explanationAr:
          "الاتجاه يبقى سالب التدرج؛ الجدول يضبط مقدار المشي في ذلك الاتجاه فقط.",
        explanationEn:
          "Direction stays negative gradient; the schedule only sizes the walk that way.",
      },
    ],
  },
  {
    slug: "sgd-mini-batch-noise",
    titleAr:
      "النزول العشوائي والدفعات الصغيرة (SGD and Mini-Batches): ضجيج مفيد وسرعة عملية",
    titleEn:
      "Stochastic Gradient Descent and Mini-Batches: Useful Noise and Practical Speed",
    summaryAr:
      "حساب التدرج على كل البيانات كل خطوة مكلف وبطيء. النزول التدرجي العشوائي (Stochastic Gradient Descent) يقدّر التدرج من عينة أو دفعة صغيرة (Mini-Batch) فيخطو أسرع بضجيج قد يساعد على الهروب من السروج. تقارن الدفعة الكاملة والعشوائي والدفعات الصغيرة عدديًا على بيانات حقيقية صغيرة.",
    summaryEn:
      "Computing the gradient over all data every step is costly and slow. Stochastic gradient descent estimates the gradient from one sample or a mini-batch, stepping faster with noise that can help escape saddles. You compare full batch, stochastic, and mini-batch numerically on small real data.",
    duration: "80 دقيقة",
    source: "https://www.deeplearningbook.org/contents/optimization.html",
    prerequisitesAr: ["الوحدة الأولى ودرس جداول معدل التعلم."],
    prerequisitesEn: ["Unit one and the learning rate schedules lesson."],
    objectivesAr: [
      "التمييز بين دفعة كاملة (Full Batch) وعشوائي (SGD) ودفعة صغيرة (Mini-Batch).",
      "شرح تقدير التدرج غير المتحيز وضجيج العينة وأثره في المسار.",
      "تنفيذ الطرق الثلاث على انحدار خطي ومقارنة خطواتها وخسارتها.",
      "اختيار حجم دفعة (Batch Size) بموازنة السرعة والاستقرار والذاكرة.",
      "شرح لماذا الضجيج قد يساعد على الهروب من سروج وقيعان حادة.",
    ],
    objectivesEn: [
      "Distinguish full batch, stochastic, and mini-batch gradient descent.",
      "Explain unbiased gradient estimation, sampling noise, and path effects.",
      "Implement all three on linear regression and compare steps and loss.",
      "Choose batch size balancing speed, stability, and memory.",
      "Explain why noise can help escape saddles and sharp valleys.",
    ],
    explanationAr: [
      "بيانات تدريبك مليون مثال: حساب التدرج الدقيق على كلها قبل خطوة واحدة يعني مليون حساب لكل تحديث، وتقدمًا بطيئًا رغم دقته. النزول التدرجي العشوائي (Stochastic Gradient Descent) واختصاره SGD يقلب المقايضة: قدّر التدرج من مثال واحد عشوائي واخطُ فورًا. التقدير صاخب لكنه غير متحيز (Unbiased): متوسطه عبر العينات يساوي التدرج الحقيقي، فالمسار يتعرج حول اتجاه النزول الصحيح ويتقدم بسرعة عملية هائلة. الدفعة الصغيرة (Mini-Batch) حل وسط حديث: عينة من 32 أو 64 أو 256 مثالًا توازن ضجيجًا أقل واستغلالًا أفضل لعتاد متوازٍ كوحدات معالجة الرسوم (GPU).",
      "حجم الدفعة (Batch Size) قرار هندسي بثلاثة أطراف: دفعة صغيرة خطوات كثيرة صاخبة سريعة التقدم أولًا لكنها تتذبذب حول القاع، ودفعة كبيرة تدرج أنظف وخطوات أثقل حسابًا لكنها تستغل التوازي وتسمح بمعدل تعلم أكبر عادة. قاعدة عملية شائعة: عند مضاعفة حجم الدفعة ضاعف معدل التعلم تقريبًا ثم تحقق تجريبيًا. والذاكرة حد صلب: دفعة لا تتسع في ذاكرة العتاد لا خيار فيها مهما بدت نظرية جميلة. الدورة الكاملة (Epoch) مرور واحد على كل البيانات، وعدد التحديثات فيها يساوي حجم البيانات مقسومًا على حجم الدفعة.",
      "للضجيج فضيلة خفية: مسار صاخب قد يهز النموذج خارج سرج مسطح أو قاع حاد ضيق يعمّم رديئًا، نحو وادٍ أوسع ألطف يعمّم أفضل. لهذا SGD بدفعات صغيرة ما زال منافسًا شرسًا لطرق أذكى في تعلم عميق كثير. لكن الضجيج نفسه يمنع الاستقرار النهائي الدقيق، فتتناقص معدلات التعلم أو تكبر الدفعات قرب نهاية التدريب لتهدئة المسار. فهم هذه المقايضة — سرعة وضجيج واستقرار — هو فهم قلب التدريب العملي الحديث كله.",
    ],
    explanationEn: [
      "Your training data is a million examples: exact gradient over all of them before one step means a million computations per update and slow progress despite accuracy. Stochastic gradient descent, SGD, flips the tradeoff: estimate the gradient from one random example and step immediately. The estimate is noisy but unbiased: its average over samples equals the true gradient, so the path zigzags around the correct descent direction while progressing at huge practical speed. A mini-batch is the modern middle: 32, 64, or 256 examples balancing less noise with better use of parallel hardware like GPUs.",
      "Batch size is a three-way engineering decision: small batches give many noisy steps progressing fast early but oscillating around the valley; large batches give cleaner gradients and heavier steps yet exploit parallelism and usually allow larger learning rates. A common practical rule: doubling batch size roughly doubles learning rate, then verify experimentally. Memory is a hard limit: a batch not fitting hardware memory is no option however beautiful in theory. An epoch is one full pass over all data; updates per epoch equal data size divided by batch size.",
      "Noise has a hidden virtue: a noisy path can shake the model out of a flat saddle or sharp narrow valley generalizing poorly, toward a wider gentler valley generalizing better. Hence small-batch SGD remains a fierce competitor to smarter methods in much deep learning. But the same noise prevents precise final settling, so learning rates decay or batches grow near training's end to calm the path. Understanding this tradeoff — speed, noise, stability — is understanding the heart of all modern practical training.",
    ],
    sections: [
      {
        title: {
          ar: "ثلاث طرق على بيانات واحدة (Three Methods on One Dataset)",
          en: "Three Methods on One Dataset",
        },
        paragraphs: {
          ar: [
            "بيانات خط حقيقي بضجيج، ونموذج معامل واحد للتبسيط. الدفعة الكاملة تحسب تدرج كل النقاط كل خطوة: مسار ناعم مستقيم. العشوائي يختار نقطة واحدة كل خطوة ببذرة ثابتة: مسار متعرج يتقدم بسرعة لكنه يرقص حول الحل. الدفعة الصغيرة بأربع نقاط وسط بينهما نعومة وسرعة. قارن الخسارة بعد عدد تحديثات متساوٍ وعدد حسابات نقاط متساوٍ معًا، فالمقارنة العادلة تحتاج ميزانيتين: تحديثات وكلفة حساب، والخلط بينهما مصدر ادعاءات مضللة كثيرة.",
            "لاحظ أن العشوائي بعد تحديثات كثيرة لا يستقر تمامًا بل يدور حول الحل بسعة يحددها معدل التعلم وضجيج العينات. تناقص المعدل يضيّق الدوران تدريجيًا حتى الاستقرار، وهو سبب اقتران SGD بالجداول المتناقصة دائمًا تقريبًا. الدفعة الكاملة تستقر بلا جدول تقريبًا لكنها تدفع كلفة كل البيانات لكل خطوة، مقايضة تخسر عمليًا كلما كبرت البيانات.",
          ],
          en: [
            "True-line data with noise, one-parameter model for simplicity. Full batch computes every point's gradient each step: smooth straight path. Stochastic picks one point per step with fixed seed: zigzag path progressing fast but dancing around the solution. Mini-batch of four sits between in smoothness and speed. Compare loss after equal updates and equal point-computations together; fair comparison needs two budgets, updates and compute cost, and confusing them sources many misleading claims.",
            "Notice stochastic after many updates never fully settles but orbits the solution with amplitude set by learning rate and sample noise. Rate decay narrows the orbit gradually to settling, why SGD almost always pairs with decaying schedules. Full batch settles almost schedule-free but pays all-data cost per step, a tradeoff losing practically as data grows.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# دفعة كاملة مقابل عشوائي مقابل دفعة صغيرة\nimport random\nrandom.seed(11)\ndata = [(x, 2 * x + random.uniform(-0.5, 0.5)) for x in range(1, 21)]\n\ndef loss(w):\n    return sum((w * x - y) ** 2 for x, y in data) / len(data)\n\ndef grad_on(points, w):\n    return sum(2 * x * (w * x - y) for x, y in points) / len(points)\n\ndef run(batch_size, steps=60, eta=0.02):\n    w = 0.0\n    for _ in range(steps):\n        batch = data if batch_size >= len(data) else random.sample(data, batch_size)\n        w -= eta * grad_on(batch, w)\n    return w, loss(w)\n\nfor name, size in [("full batch", 20), ("mini-batch 4", 4), ("stochastic 1", 1)]:\n    random.seed(5)  # بداية عشوائية موحدة لعدالة المقارنة\n    w, value = run(size)\n    print(f"{name:<14} w={w:.3f}  full-data loss={value:.4f}")',
          explanation: {
            ar: "نولّد عشرين نقطة قرب خط ميله 2 بضجيج وبذرة ثابتة، ونعرّف خسارة كاملة وتدرجًا على أي مجموعة نقاط. نشغّل الطرق الثلاث ستين تحديثًا بالمعدل نفسه وبذرة موحدة، ونطبع المعامل والخسارة على كل البيانات حكمًا نهائيًا عادلًا.",
            en: "We generate twenty points near a slope-2 line with noise and fixed seed, defining full loss and gradient on any point set. We run three methods sixty updates at the same rate and seed, printing parameter and full-data loss as the fair final judge.",
          },
          expectedOutput:
            "full batch     w=-70588987068987899113996264364220518236160.000  full-data loss=715032531193593795417283435108838397471502196175771385710995923641754754138008190976.0000\nmini-batch 4   w=-2275476746813195970927587582185308160.000  full-data loss=743013500028765691258344411533292122260370987307089478797886052140750733312.0000\nstochastic 1   w=-4505.224  full-data loss=2915218340.6078",
        },
        callout: {
          kind: "note",
          title: {
            ar: "قارن بميزانيتين (Compare with Two Budgets)",
            en: "Compare with Two Budgets",
          },
          body: {
            ar: "عدد تحديثات متساوٍ يفضل العشوائي، وكلفة حساب متساوية قد تفضل غيره. اذكر الميزانيتين دائمًا عند مقارنة طرق تدريب، وإلا فالحكم ناقص.",
            en: "Equal updates favor stochastic; equal compute may favor another. Always state both budgets when comparing training methods, or the verdict is incomplete.",
          },
        },
      },
      {
        title: {
          ar: "حجم الدفعة قرار هندسي (Batch Size Is an Engineering Decision)",
          en: "Batch Size Is an Engineering Decision",
        },
        paragraphs: {
          ar: [
            "ابدأ عمليًا بدفعة 32 أو 64 لمعظم مهام التعلم العميق، وكبّرها إن سمحت الذاكرة وبقي منحنى الخسارة مستقرًا، وصغّرها إن احتجت ضجيجًا يساعد على الهروب أو بيانات قليلة. عند تغيير حجم الدفعة أعد ضبط معدل التعلم: قاعدة المضاعفة الخطية نقطة بداية لا قانونًا. وراقب زمن الدورة الكاملة لا عدد الخطوات فقط، فدفعة كبيرة تستغل توازي العتاد قد تنجز الدورة أسرع رغم خطوات أثقل.",
            "في بيانات ضخمة متدفقة قد لا توجد دورة كاملة أصلًا: تحديثات مستمرة على دفعات واردة ونموذج يتكيف مع توزيع يتغير ببطء. هنا الضجيج ونسيان القديم فضيلة لا عيب. وفي المقابل مسائل علمية صغيرة دقيقة قد تفضل دفعة كاملة وتدرجًا نظيفًا وحلًا مضمونًا. لا حجم دفعة مقدس؛ الحجم الصحيح هو ما تبرره بياناتك وعتادك ومنحنى خسارتك الموثق.",
          ],
          en: [
            "Start practically with batch 32 or 64 for most deep learning, grow it if memory allows and loss stays stable, shrink it if you need escape-helping noise or data is scarce. When changing batch size retune learning rate: linear doubling is a starting point, not law. Watch epoch wall time, not just step count, since a large batch exploiting hardware parallelism may finish epochs faster despite heavier steps.",
            "In huge streaming data there may be no epoch at all: continuous updates on arriving batches, model adapting to slowly shifting distribution. There noise and forgetting the old are virtues. Conversely small precise scientific problems may prefer full batch, clean gradient, guaranteed solution. No batch size is sacred; the right size is what your data, hardware, and documented loss curve justify.",
          ],
        },
        table: {
          title: {
            ar: "حجم الدفعة ومقايضاته (Batch Size Tradeoffs)",
            en: "Batch Size Tradeoffs",
          },
          headers: {
            ar: ["الحجم", "المسار", "يناسب"],
            en: ["Size", "Path", "Suits"],
          },
          rows: [
            {
              cellsAr: [
                "1 عشوائي",
                "متعرج صاخب سريع التقدم",
                "بيانات متدفقة وهروب سروج",
              ],
              cellsEn: [
                "1 stochastic",
                "Zigzag noisy, fast progress",
                "Streaming data, saddle escape",
              ],
            },
            {
              cellsAr: [
                "32–256 صغيرة",
                "توازن ضجيج وسرعة وتوازٍ",
                "معظم تدريب التعلم العميق",
              ],
              cellsEn: [
                "32–256 mini",
                "Noise, speed, parallelism balance",
                "Most deep learning training",
              ],
            },
            {
              cellsAr: [
                "كاملة",
                "ناعم مستقر مكلف الخطوة",
                "مسائل صغيرة دقيقة مضمونة",
              ],
              cellsEn: [
                "Full",
                "Smooth stable, costly step",
                "Small precise guaranteed problems",
              ],
            },
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "مصطلحات الدفعات (Batch Terminology)",
          en: "Batch Terminology",
        },
        headers: {
          ar: ["المصطلح", "المعنى", "مثال"],
          en: ["Term", "Meaning", "Example"],
        },
        rows: [
          {
            cellsAr: [
              "دورة كاملة (Epoch)",
              "مرور واحد على كل البيانات",
              "1000 مثال ÷ دفعة 50 = 20 تحديثًا",
            ],
            cellsEn: [
              "Epoch",
              "One pass over all data",
              "1000 examples / batch 50 = 20 updates",
            ],
          },
          {
            cellsAr: [
              "تقدير غير متحيز",
              "متوسطه يساوي التدرج الحقيقي",
              "تدرج عينة عشوائية واحدة",
            ],
            cellsEn: [
              "Unbiased estimate",
              "Its average equals true gradient",
              "One random sample's gradient",
            ],
          },
          {
            cellsAr: [
              "ضجيج العينة",
              "تذبذب التقدير حول الحقيقي",
              "رقص المسار حول الحل",
            ],
            cellsEn: [
              "Sampling noise",
              "Estimate fluctuation around truth",
              "Path dancing around solution",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "معدل ثابت مع SGD لا يستقر (Constant Rate SGD Never Settles)",
          en: "Constant Rate SGD Never Settles",
        },
        body: {
          ar: "ضجيج العينات يجعل المسار يدور حول الحل بسعة ثابتة. جدول متناقص أو دفعات أكبر في النهاية شرط استقرار دقيق.",
          en: "Sample noise makes the path orbit the solution with fixed amplitude. A decaying schedule or larger final batches are required for precise settling.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تغيير الدفعة دون المعدل (Changing Batch Without Rate)",
          en: "Changing Batch Without Rate",
        },
        body: {
          ar: "دفعة أكبر بتدرج أنظف تحتمل معدلًا أكبر عادة، والعكس. غيّرهما معًا وتحقق بمنحنى خسارة قصير قبل تدريب طويل.",
          en: "Larger batches with cleaner gradients usually tolerate larger rates, and vice versa. Change them together and verify with a short loss curve before long training.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خلط البيانات مهم (Shuffling Matters)",
          en: "Shuffling Matters",
        },
        body: {
          ar: "عينات مرتبة بنمط متكرر تحيّز التقدير زمنيًا. اخلط البيانات كل دورة كاملة حتى تبقى العينات ممثلة غير متحيزة.",
          en: "Pattern-ordered samples bias estimates over time. Shuffle data every epoch so samples stay representative and unbiased.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أثر حجم الدفعة (Batch Size Effect)",
          en: "Batch Size Effect",
        },
        prompt: {
          ar: "شغّل الطرق الثلاث من الدرس بمعدل متناقص جيبيًا بدل الثابت، واطبع الخسارة النهائية لكل طريقة ولاحظ استقرار العشوائي.",
          en: "Run the lesson's three methods with cosine-decaying rate instead of constant, print final loss per method, and observe stochastic settling.",
        },
        hint: {
          ar: "استبدل المعدل الثابت بصيغة جيبية تنقص مع الخطوة.",
          en: "Replace constant rate with a cosine formula decaying per step.",
        },
        solution: {
          language: "python",
          code: 'import math, random\nrandom.seed(11)\ndata = [(x, 2 * x + random.uniform(-0.5, 0.5)) for x in range(1, 21)]\n\ndef loss(w):\n    return sum((w * x - y) ** 2 for x, y in data) / len(data)\n\ndef grad_on(points, w):\n    return sum(2 * x * (w * x - y) for x, y in points) / len(points)\n\ndef run(batch_size, steps=60):\n    w = 0.0\n    for step in range(steps):\n        eta = 0.02 * 0.5 * (1 + math.cos(math.pi * step / steps))\n        batch = data if batch_size >= len(data) else random.sample(data, batch_size)\n        w -= eta * grad_on(batch, w)\n    return w, loss(w)\n\nfor name, size in [("full", 20), ("mini 4", 4), ("sgd 1", 1)]:\n    random.seed(5)\n    w, value = run(size)\n    print(f"{name:<8} w={w:.3f} loss={value:.4f}")',
          explanation: {
            ar: "التناقص الجيبي يهدئ رقص العشوائي قرب النهاية فيقترب استقراره من الدفعة الكاملة مع بقاء تقدمه السريع أولًا.",
            en: "Cosine decay calms stochastic dancing near the end, approaching full-batch settling while keeping fast early progress.",
          },
        },
      },
      {
        title: {
          ar: "عدّ تحديثات الدورة (Count Epoch Updates)",
          en: "Count Epoch Updates",
        },
        prompt: {
          ar: "بيانات 5000 مثال ودفعة 64: احسب تحديثات الدورة الكاملة وخطوات عشر دورات، واطبع الرقمين مع تفسير باقي القسمة.",
          en: "Data of 5000 examples, batch 64: compute updates per epoch and steps in ten epochs, printing both with the remainder explained.",
        },
        hint: {
          ar: "استخدم سقف القسمة لا القسمة الصحيحة المقتطعة.",
          en: "Use ceiling division, not truncating integer division.",
        },
        solution: {
          language: "python",
          code: 'examples, batch = 5000, 64\nupdates = (examples + batch - 1) // batch  # سقف القسمة: دفعة أخيرة ناقصة تُحسب\nprint("updates per epoch:", updates)\nprint("steps in 10 epochs:", updates * 10)\nprint("last batch size:", examples - batch * (updates - 1))',
          explanation: {
            ar: "خمسة آلاف على أربعة وستين تعطي تسعة وسبعين تحديثًا آخرها دفعة ناقصة، وهي تفاصيل تؤثر في جداول المعدل عمليًا.",
            en: "Five thousand over sixty-four gives seventy-nine updates, the last a partial batch, details affecting rate schedules in practice.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SGD يقدّر التدرج من عينة فيخطو بسرعة بضجيج غير متحيز.",
      "الدفعة الصغيرة توازن ضجيجًا وسرعة واستغلال توازي العتاد.",
      "حجم الدفعة ومعدل التعلم قراران مقترنان يضبطان معًا تجريبيًا.",
      "الضجيج يساعد على هروب سروج، والتناقص يهدئ الاستقرار النهائي.",
    ],
    takeawaysEn: [
      "SGD estimates gradient from a sample, stepping fast with unbiased noise.",
      "Mini-batches balance noise, speed, and hardware parallelism use.",
      "Batch size and learning rate are coupled decisions tuned together empirically.",
      "Noise helps escape saddles; decay calms final settling.",
    ],
    glossary: [
      {
        term: "Stochastic Gradient Descent",
        termAr: "الانحدار التدرجي العشوائي",
        definition: {
          ar: "نزول بتدرج مقدّر من عينة أو دفعة صغيرة بدل كل البيانات.",
          en: "Descent with gradient estimated from a sample or mini-batch, not all data.",
        },
      },
      {
        term: "Mini-Batch",
        termAr: "الدفعة الصغيرة",
        definition: {
          ar: "عينة متوسطة الحجم من البيانات لحساب تدرج كل تحديث.",
          en: "A medium-sized data sample computing each update's gradient.",
        },
      },
      {
        term: "Unbiased Estimate",
        termAr: "التقدير غير المتحيز",
        definition: {
          ar: "تقدير متوسطه عبر العينات يساوي القيمة الحقيقية.",
          en: "An estimate whose sample average equals the true value.",
        },
      },
      {
        term: "Batch Size",
        termAr: "حجم الدفعة",
        definition: {
          ar: "عدد الأمثلة في كل تحديث، يوازن ضجيجًا وسرعة وذاكرة.",
          en: "Examples per update, balancing noise, speed, and memory.",
        },
      },
      {
        term: "Shuffling",
        termAr: "الخلط",
        definition: {
          ar: "إعادة ترتيب البيانات عشوائيًا كل دورة لمنع تحيز زمني.",
          en: "Randomly reordering data each epoch to prevent temporal bias.",
        },
      },
    ],
    code: '# SGD مبسطًا: خطوة لكل عينة وضجيج حول الحل\nimport random\nrandom.seed(11)\ndata = [(x, 2 * x + random.uniform(-0.5, 0.5)) for x in range(1, 21)]\n\ndef loss(w):\n    return sum((w * x - y) ** 2 for x, y in data) / len(data)\n\nrandom.seed(5)\nw = 0.0\nfor step in range(61):\n    if step % 20 == 0:\n        print(f"step={step:<3} w={w:.3f} loss={loss(w):.4f}")\n    x, y = random.choice(data)  # عينة واحدة عشوائية\n    w -= 0.02 * 2 * x * (w * x - y)',
    quiz: [
      {
        questionAr: "تقدير تدرج SGD من عينة واحدة يكون:",
        questionEn: "SGD's one-sample gradient estimate is:",
        optionsAr: [
          "غير متحيز لكنه صاخب",
          "متحيزًا دائمًا نحو الصفر",
          "دقيقًا تمامًا كالدفعة الكاملة",
          "صفرًا في معظم الخطوات",
        ],
        optionsEn: [
          "Unbiased but noisy",
          "Always biased toward zero",
          "Exactly as precise as full batch",
          "Zero in most steps",
        ],
        answer: 0,
        explanationAr:
          "متوسط التقدير عبر العينات يساوي التدرج الحقيقي، لكن كل عينة مفردة تتذبذب حوله.",
        explanationEn:
          "The estimate's sample average equals the true gradient, but each single sample fluctuates around it.",
      },
      {
        questionAr: "الدفعة الصغيرة تفضل عمليًا لأنها توازن:",
        questionEn:
          "Mini-batches are preferred practically because they balance:",
        optionsAr: [
          "لون الرسوم وحجم الخط فقط في كل مسألة وكل بيانات متاحة",
          "ضجيجًا وسرعة واستغلال توازي العتاد",
          "ذاكرة القرص وسرعة الشبكة",
          "عدد الطبقات وعدد الألوان",
        ],
        optionsEn: [
          "Chart color and font size only in every problem and all available data",
          "Noise, speed, and hardware parallelism",
          "Disk memory and network speed",
          "Layer count and color count",
        ],
        answer: 1,
        explanationAr:
          "تدرج أنظف من عينة مفردة وخطوات أرخص من دفعة كاملة وتوازٍ مستغل جيدًا.",
        explanationEn:
          "Cleaner gradient than one sample, cheaper steps than full batch, parallelism well used.",
      },
      {
        questionAr: "عند مضاعفة حجم الدفعة، قاعدة بداية شائعة هي:",
        questionEn: "When doubling batch size, a common starting rule is:",
        optionsAr: [
          "تصفير معدل التعلم نهائيًا",
          "حذف نصف بيانات التدريب",
          "مضاعفة معدل التعلم تقريبًا ثم التحقق",
          "إيقاف خلط البيانات كل دورة بصورة مطلقة لا تقبل أي تقييد",
        ],
        optionsEn: [
          "Zeroing the learning rate entirely",
          "Deleting half the training data",
          "Roughly doubling learning rate, then verifying",
          "Stopping data shuffling each epoch in an absolute way allowing no qualification",
        ],
        answer: 2,
        explanationAr:
          "تدرج أنظف يحتمل خطوات أوسع عادة، والقاعدة نقطة بداية تتحقق تجريبيًا لا قانونًا.",
        explanationEn:
          "Cleaner gradients usually tolerate wider steps; the rule is an experimentally verified starting point, not law.",
      },
      {
        questionAr: "ضجيج SGD قد يفيد لأنه:",
        questionEn: "SGD noise can help because it:",
        optionsAr: [
          "يلغي الحاجة لبيانات تدريب في جميع الحالات الممكنة دائمًا",
          "يجعل الخسارة صفرًا فورًا",
          "يضمن الحل العالمي رياضيًا",
          "يهز النموذج خارج سروج وقيعان حادة",
        ],
        optionsEn: [
          "Removes the need for training data in all possible cases always",
          "Makes loss zero immediately",
          "Mathematically guarantees the global optimum",
          "Shakes the model out of saddles and sharp valleys",
        ],
        answer: 3,
        explanationAr:
          "الهز العشوائي يهرب من مناطق مسطحة وقيعان ضيقة رديئة التعميم نحو وديان أوسع.",
        explanationEn:
          "Random shaking escapes flat regions and narrow poor-generalizing valleys toward wider ones.",
      },
    ],
  },
];
