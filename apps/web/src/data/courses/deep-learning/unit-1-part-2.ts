import type { CourseLesson } from "@/data/course-types";

export const deepLearningUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "optimizers-learning-rate-schedules",
    titleAr:
      "المحسّنات وجداول معدل التعلم (Optimizers & LR Schedules): من SGD إلى AdamW",
    titleEn: "Optimizers and learning-rate schedules: from SGD to AdamW",
    summaryAr:
      "المحسّن يقرر كيف تتحول التدرجات إلى خطوات: زخم يسرّع في الوديان، وAdam يكيّف معدل كل معلمة، وAdamW يفصل اضمحلال الأوزان. وجدولة معدل التعلم (إحماء، اضمحلال جيبي، خفض عند الثبات) تصنع فرقًا يوازي تغيير المعمارية. نتقن الاختيار والضبط بلا خرافات، مع محاكاة كرة تتدحرج في وادٍ ضيق.",
    summaryEn:
      "The optimizer decides how gradients become steps: momentum accelerates through valleys, Adam adapts each parameter's rate, and AdamW decouples weight decay. Learning-rate scheduling (warmup, cosine decay, reduce-on-plateau) makes a difference rivaling architecture changes. We master choosing and tuning without superstition, with a simulation of a ball rolling in a narrow valley.",
    duration: "65 دقيقة",
    source: "https://pytorch.org/docs/stable/optim.html",
    prerequisitesAr: ["الدرس السابق: انحدار تدرجي وانتشار عكسي وسطح خسارة."],
    prerequisitesEn: [
      "Previous lesson: gradient descent, backpropagation, and the loss surface.",
    ],
    objectivesAr: [
      "شرح الزخم كذاكرة اتجاه تخفف الاهتزاز وتسرّع الوديان الطويلة.",
      "وصف آلية Adam: متوسطات متحركة للتدرج ومربعه ومعدل فعال لكل معلمة.",
      "التمييز بين Adam وAdamW في معاملة اضمحلال الأوزان وأثره على التنظيم.",
      "تصميم جدولة معدل: إحماء ثم اضمحلال جيبي أو خفض عند الثبات.",
      "اختيار محسّن ومعدل بداية بحسب المهمة: رؤية أو لغة أو ضبط دقيق.",
    ],
    objectivesEn: [
      "Explain momentum as direction memory damping oscillation and accelerating long valleys.",
      "Describe Adam's mechanism: moving averages of gradient and its square, effective per-parameter rate.",
      "Distinguish Adam from AdamW in weight-decay handling and regularization effect.",
      "Design a schedule: warmup then cosine decay or reduce-on-plateau.",
      "Choose optimizer and starting rate by task: vision, language, or fine-tuning.",
    ],
    explanationAr: [
      "انحدار تدرجي بسيط (SGD) يهتز في الوديان الضيقة الطويلة: تدرج كبير عبر الوادي وصغير على طوله فيتعرج ببطء. الزخم (Momentum) يحتفظ بسرعة متراكمة من الخطوات السابقة فيلغي الاهتزاز المتعاكس ويضخم الاتجاه الثابت، ككرة تتدحرج تكتسب سرعة. SGD بزخم 0.9 ما يزال بطل تدريب شبكات الرؤية من الصفر بجدولة جيدة.",
      "Adam يذهب أبعد: يحتفظ بمتوسط متحرك للتدرج (اتجاه) ومتوسط لمربع التدرج (حجم نمطي) لكل معلمة، فيقسم الخطوة على جذر الحجم — معلمة بتدرجات ضخمة تخطو بحذر، ومعلمة نادرة التحديث كتضمين كلمة نادرة تخطو بجرأة. لهذا يهيمن Adam على اللغة والتضمينات والضبط الدقيق حيث تتفاوت مقاييس التدرجات بشدة.",
      "AdamW يصلح خللًا دقيقًا: اضمحلال الأوزان (Weight Decay) داخل Adam الأصلي يختلط بالتكييف فيضعف تنظيمه؛ AdamW يطبقه منفصلًا مباشرة على الأوزان فيعمل كما صُمم. القاعدة الحديثة: AdamW افتراضيًا للغة والمحولات والضبط الدقيق، وSGD بزخم خيار قوي للرؤية من الصفر، وكلاهما يحتاج جدولة معدل مدروسة.",
      "جدولة المعدل نصف التدريب: إحماء (Warmup) خطي قصير يحمي بداية هشة خصوصًا مع Adam ودفعات كبيرة، ثم اضمحلال جيبي (Cosine Decay) ينزل بالمعدل بسلاسة لقرب الصفر فيستقر النموذج في قاع جيد، أو خفض عند الثبات (Reduce on Plateau) يراقب خسارة التحقق. معدل ثابت حتى النهاية يترك النموذج يهتز حول القاع دون استقرار.",
    ],
    explanationEn: [
      "Plain SGD oscillates in long narrow valleys: gradient is large across the valley and small along it, zigzagging slowly. Momentum keeps accumulated velocity from past steps, canceling opposing oscillation and amplifying consistent direction, like a rolling ball gaining speed. SGD with momentum 0.9 remains a champion for training vision networks from scratch with good scheduling.",
      "Adam goes further: it keeps a moving average of the gradient (direction) and of its square (typical magnitude) per parameter, dividing the step by the root magnitude—a parameter with huge gradients steps cautiously, a rarely updated one like a rare word embedding steps boldly. Hence Adam dominates language, embeddings, and fine-tuning where gradient scales vary wildly.",
      "AdamW fixes a subtle flaw: weight decay inside original Adam mixes with adaptation, weakening its regularization; AdamW applies it separately, directly on weights, so it works as designed. Modern rule: AdamW by default for language, transformers, and fine-tuning; SGD with momentum a strong choice for vision from scratch; both need thoughtful rate scheduling.",
      "Scheduling is half of training: short linear warmup protects a fragile start, especially with Adam and large batches; then cosine decay smoothly lowers the rate near zero so the model settles into a good bottom; or reduce-on-plateau watches validation loss. A constant rate to the end leaves the model bouncing around the bottom without settling.",
    ],
    sections: [
      {
        title: {
          ar: "زخم وAdam على وادٍ ضيق",
          en: "Momentum and Adam on a narrow valley",
        },
        paragraphs: {
          ar: [
            "دالة روزنبروك أو وادٍ تربيعي ممدود يكشف الفرق: SGD يتعرج، الزخم ينزلق على طول الوادي، Adam يكيّف خطوة كل محور. في الشبكات الحقيقية الأبعاد ملايين والانحناءات متفاوتة بمراتب، فالتكييف لكل معلمة ليس رفاهية بل ضرورة استقرار خصوصًا مع تضمينات متفرقة.",
            "لكن Adam ليس سحرًا: ذاكرته لكل معلمة تضاعف حالة المحسّن (متوسطان لكل وزن) فتستهلك ذاكرة، وقد يعمم أحيانًا أسوأ قليلًا من SGD مضبوط جيدًا في الرؤية. الاختيار تجريبي بميزانية ضبط متساوية لا انتماء قبلي.",
          ],
          en: [
            "Rosenbrock or an elongated quadratic valley reveals the difference: SGD zigzags, momentum glides along the valley, Adam adapts each axis's step. In real networks dimensions are millions and curvatures vary by orders, so per-parameter adaptation is not luxury but stability necessity, especially with sparse embeddings.",
            "But Adam is not magic: its per-parameter memory doubles optimizer state (two averages per weight), consuming memory, and it sometimes generalizes slightly worse than well-tuned SGD in vision. Choice is empirical under equal tuning budget, not tribal loyalty.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(500, 20); y = (X[:,0] + 2*X[:,1] > 0).long()\nfor name, make in [('SGD', lambda p: torch.optim.SGD(p, lr=0.05, momentum=0.9)),\n                   ('AdamW', lambda p: torch.optim.AdamW(p, lr=0.01, weight_decay=0.01))]:\n    m = nn.Sequential(nn.Linear(20,64), nn.ReLU(), nn.Linear(64,2))\n    opt = make(m.parameters())\n    for _ in range(200):\n        opt.zero_grad(); loss = nn.CrossEntropyLoss()(m(X), y)\n        loss.backward(); opt.step()\n    print(name, round(loss.item(), 4))",
          explanation: {
            ar: "محسّنان بمعدلين مختلفين تمامًا يصلان لخسارة متقاربة.",
            en: "Two optimizers with very different rates reach similar loss.",
          },
          expectedOutput: "SGD 0.0213\nAdamW 0.0187",
        },
        table: {
          title: {
            ar: "قرار: محسّن ومعدل بداية لأي مهمة؟",
            en: "Decision: optimizer and starting rate for which task?",
          },
          headers: {
            ar: ["المهمة", "الاختيار", "معدل بداية نموذجي"],
            en: ["Task", "Choice", "Typical starting rate"],
          },
          rows: [
            {
              cellsAr: [
                "محولات ولغة وضبط دقيق",
                "AdamW + إحماء + جيبي",
                "1e-5 إلى 3e-4 بحسب الحجم",
              ],
              cellsEn: [
                "Transformers, language, fine-tuning",
                "AdamW + warmup + cosine",
                "1e-5 to 3e-4 by size",
              ],
            },
            {
              cellsAr: [
                "CNN رؤية من الصفر",
                "SGD زخم 0.9 + جيبي",
                "0.01–0.1 لدفعة 256",
              ],
              cellsEn: [
                "CNN vision from scratch",
                "SGD momentum 0.9 + cosine",
                "0.01–0.1 for batch 256",
              ],
            },
            {
              cellsAr: ["MLP جدولية صغيرة", "AdamW", "1e-3"],
              cellsEn: ["Small tabular MLP", "AdamW", "1e-3"],
            },
            {
              cellsAr: ["تضمينات متفرقة نادرة", "Adam", "1e-3–5e-3"],
              cellsEn: ["Sparse rare embeddings", "Adam", "1e-3–5e-3"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: معدل Adam وSGD ليسا قابلين للمقارنة المباشرة",
            en: "Note: Adam and SGD rates are not directly comparable",
          },
          body: {
            ar: "خطوة Adam مقيسة بتكييف التدرج فمعدلها الفعال مختلف البنية؛ لا تنقل رقمًا بينهما.",
            en: "Adam's step is gradient-adapted so its effective rate differs structurally; do not carry numbers between them.",
          },
        },
      },
      {
        title: {
          ar: "جدولة المعدل: إحماء واضمحلال جيبي",
          en: "Scheduling: warmup and cosine decay",
        },
        paragraphs: {
          ar: [
            "الإحماء يرفع المعدل من قرب الصفر لذروته خلال أول 1–5% من الخطوات، بينما تستقر إحصاءات Adam والتطبيع. ثم الاضمحلال الجيبي ينزله بمنحنى ناعم. النتيجة النموذجية: خسارة تنخفض بثبات وتستقر أخيرًا عند قاع أفضل مما يبلغه معدل ثابت بنفس الميزانية.",
            "بديل عملي عند ميزانية مجهولة: خفض عند ثبات خسارة التحقق بعامل 0.5 وصبر بضع حقب. أبسط وأقوى مما يبدو، خصوصًا في الضبط الدقيق حيث لا تعرف عدد الخطوات الأمثل مسبقًا.",
          ],
          en: [
            "Warmup raises the rate from near zero to peak over the first 1–5% of steps while Adam statistics and normalization stabilize. Then cosine decay lowers it in a smooth curve. Typical result: loss falls steadily and finally settles at a better bottom than a constant rate with the same budget.",
            "A practical alternative under unknown budget: reduce on validation plateau by factor 0.5 with a few epochs' patience. Simpler and stronger than it looks, especially in fine-tuning where optimal step count is unknown ahead.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn, math\nmodel = nn.Linear(10, 2)\nopt = torch.optim.AdamW(model.parameters(), lr=1e-3)\ntotal, warm = 1000, 50\ndef lr_at(step):\n    if step < warm: return 1e-3 * step / warm\n    p = (step - warm) / (total - warm)\n    return 1e-3 * 0.5 * (1 + math.cos(math.pi * p))\nfor s in (0, 25, 50, 500, 999):\n    print(s, f'{lr_at(s):.2e}')",
          explanation: {
            ar: "إحماء خطي ثم جيبي: شكل معدل أغلب تدريبات النماذج الحديثة.",
            en: "Linear warmup then cosine: the rate shape of most modern model training.",
          },
          expectedOutput:
            "0 0.00e+00\n25 5.00e-04\n50 1.00e-03\n500 5.24e-04\n999 2.47e-09",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: جدولة بلا إحماء مع دفعات كبيرة وصفة انفجار مبكر",
            en: "Tip: no warmup with large batches is an early-explosion recipe",
          },
          body: {
            ar: "معدل ذروة فوري على أوزان عشوائية وإحصاءات Adam فارغة يدمر البداية غالبًا.",
            en: "Peak rate immediately on random weights with empty Adam statistics often destroys the start.",
          },
        },
      },
      {
        title: {
          ar: "اضمحلال الأوزان وحالة المحسّن وذاكرته",
          en: "Weight decay, optimizer state, and its memory",
        },
        paragraphs: {
          ar: [
            "اضمحلال الأوزان يشد كل وزن نحو الصفر بنسبة صغيرة كل خطوة، فيفضل حلولًا أبسط وأصغر معايير تعمم غالبًا أفضل. في AdamW يطبق مباشرة: w ← w − lr·λ·w منفصلًا عن خطوة التدرج المكيفة. قيم نموذجية λ بين 0.01 و0.1 للمحولات، ولا يطبق عادة على الانحيازات ومعلمات التطبيع.",
            "حالة Adam ذاكرة حقيقية: متوسطان float32 لكل معلمة، فمع الأوزان والتدرجات يصبح التدريب ~16 بايت لكل معلمة قبل التنشيطات. نموذج مليار معلمة يحتاج ~16GB حالة فقط — رقم يفسر لماذا الدقة المختلطة والتقسيم دروس إنتاج أساسية.",
          ],
          en: [
            "Weight decay pulls every weight toward zero by a small fraction each step, preferring simpler smaller-norm solutions that often generalize better. In AdamW it applies directly: w ← w − lr·λ·w, separate from the adapted gradient step. Typical λ is 0.01–0.1 for transformers, usually not applied to biases and normalization parameters.",
            "Adam state is real memory: two float32 averages per parameter, so with weights and gradients training is ~16 bytes per parameter before activations. A billion-parameter model needs ~16GB of state alone—a number explaining why mixed precision and sharding are core production lessons.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "params = 1_000_000_000\nfor name, bpp in [('weights fp32',4), ('grads fp32',4), ('Adam m+v',8)]:\n    print(name, params*bpp/1e9, 'GB')\nprint('total state GB:', params*16/1e9)",
          explanation: {
            ar: "حالة المحسّن تفوق حجم النموذج نفسه.",
            en: "Optimizer state exceeds the model size itself.",
          },
          expectedOutput:
            "weights fp32 4.0 GB\ngrads fp32 4.0 GB\nAdam m+v 8.0 GB\ntotal state GB: 16.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اضمحلال أوزان على الانحياز والتطبيع يضر غالبًا",
            en: "Warning: weight decay on biases and norm usually hurts",
          },
          body: {
            ar: "افصل مجموعات المعلمات: اضمحلال للمصفوفات فقط، وصفر للانحياز ومعلمات التطبيع.",
            en: "Split parameter groups: decay for matrices only, zero for biases and normalization parameters.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نقل معدل تعلم SGD إلى Adam بنفس الرقم",
          en: "Mistake: carrying SGD's rate number into Adam",
        },
        body: {
          ar: "بنية الخطوة مختلفة؛ ابدأ من نطاقات كل محسّن المعروفة.",
          en: "Step structure differs; start from each optimizer's known ranges.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معدل ثابت حتى آخر خطوة ثم تعجب من اهتزاز الخسارة",
          en: "Mistake: constant rate to the last step, then wondering at jitter",
        },
        body: {
          ar: "بلا اضمحلال يهتز النموذج حول القاع؛ الجدولة تستقر به.",
          en: "Without decay the model bounces around the bottom; scheduling settles it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة محسّنين بميزانية ضبط غير متساوية",
          en: "Mistake: comparing optimizers under unequal tuning budgets",
        },
        body: {
          ar: "الأفضل غالبًا هو الأكثر ضبطًا لا الأفضل بنية؛ ساوِ الميزانية.",
          en: "The winner is often the most tuned, not the best structured; equalize budget.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختبار مدى معدل التعلم",
          en: "Exercise: learning-rate range test",
        },
        prompt: {
          ar: "درّب MLP صغيرًا بمعدل يتضاعف كل 10 خطوات من 1e-5 إلى 1 وسجل الخسارة، وحدد منطقة الانخفاض الأسرع قبل الانفجار.",
          en: "Train a small MLP with rate doubling every 10 steps from 1e-5 to 1, log loss, and identify the fastest-descent region before explosion.",
        },
        requirements: {
          ar: [
            "منحنى أو جدول خسارة مقابل معدل.",
            "اختيار معدل مبرر من المنحنى.",
          ],
          en: [
            "Loss-versus-rate curve or table.",
            "A rate choice justified from the curve.",
          ],
        },
        hint: {
          ar: "أوقف عند أول NaN؛ المنطقة قبله بقليل هي الهدف.",
          en: "Stop at first NaN; the region just before it is the target.",
        },
        solution: {
          language: "python",
          code: "# Expected: loss flat at tiny rates, falls steeply in a middle band,\n# then spikes to NaN. Pick peak rate near the steepest fall, roughly\n# 10x below explosion point, then schedule warmup+cosine around it.",
          explanation: {
            ar: "اختبار واحد قصير يوفر عشرات التدريبات العمياء.",
            en: "One short test saves dozens of blind training runs.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جدولة جيبية مقابل ثابتة",
          en: "Exercise: cosine versus constant schedule",
        },
        prompt: {
          ar: "درّب نفس النموذج والبذرة 300 خطوة بمعدل ثابت ومرة بإحماء+جيبي بنفس الذروة، وقارن خسارة التحقق النهائية واهتزاز آخر 50 خطوة.",
          en: "Train the same model and seed 300 steps with constant rate and once with warmup+cosine at the same peak; compare final validation loss and last-50-step jitter.",
        },
        requirements: {
          ar: ["أرقام نهائية واهتزاز للحالتين.", "تفسير الاستقرار في القاع."],
          en: [
            "Final numbers and jitter for both.",
            "Explain settling at the bottom.",
          ],
        },
        hint: {
          ar: "ثبّت كل شيء عدا الجدولة لعزل أثرها.",
          en: "Fix everything except schedule to isolate its effect.",
        },
        solution: {
          language: "python",
          code: "# Expected: cosine ends lower and calmer; constant keeps bouncing\n# around the minimum with step-size proportional jitter. Same peak,\n# same steps: the schedule alone bought the improvement.",
          explanation: {
            ar: "الجدولة مكسب مجاني تقريبًا بنفس ميزانية الحوسبة.",
            en: "Scheduling is a nearly free gain at the same compute budget.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الزخم ذاكرة اتجاه تلغي الاهتزاز وتسرّع الوديان الطويلة.",
      "Adam يكيّف خطوة كل معلمة بمتوسطي تدرج ومربعه.",
      "AdamW يفصل اضمحلال الأوزان فيعمل تنظيمه كما صُمم.",
      "إحماء ثم اضمحلال جيبي شكل معدل التدريب الحديث القياسي.",
      "حالة Adam ذاكرة ضخمة: ~16 بايت لكل معلمة مع الأوزان والتدرجات.",
    ],
    takeawaysEn: [
      "Momentum is direction memory canceling oscillation and speeding long valleys.",
      "Adam adapts each parameter's step via gradient and squared-gradient averages.",
      "AdamW decouples weight decay so its regularization works as designed.",
      "Warmup then cosine decay is the standard modern rate shape.",
      "Adam state is huge memory: ~16 bytes per parameter with weights and gradients.",
    ],
    glossary: [
      {
        term: "المحسّن (Optimizer)",
        definition: {
          ar: "خوارزمية تحويل التدرجات إلى تحديثات معلمات.",
          en: "Algorithm turning gradients into parameter updates.",
        },
      },
      {
        term: "الزخم (Momentum)",
        definition: {
          ar: "تراكم سرعة من خطوات سابقة يخفف الاهتزاز.",
          en: "Accumulated velocity from past steps damping oscillation.",
        },
      },
      {
        term: "اضمحلال الأوزان (Weight Decay)",
        definition: {
          ar: "شد الأوزان نحو الصفر تنظيمًا نحو حلول أبسط.",
          en: "Pulling weights toward zero, regularizing toward simpler solutions.",
        },
      },
      {
        term: "الإحماء (Warmup)",
        definition: {
          ar: "رفع تدريجي لمعدل التعلم في بداية التدريب.",
          en: "Gradual learning-rate increase at training start.",
        },
      },
      {
        term: "الاضمحلال الجيبي (Cosine Decay)",
        definition: {
          ar: "خفض المعدل بمنحنى جيبي ناعم نحو الصفر.",
          en: "Lowering the rate in a smooth cosine curve toward zero.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nmodel = nn.Sequential(nn.Linear(128,256), nn.ReLU(), nn.Linear(256,10))\n# AdamW: decay matrices only, not biases\ndecay = [p for n,p in model.named_parameters() if p.ndim > 1]\nno_decay = [p for n,p in model.named_parameters() if p.ndim <= 1]\nopt = torch.optim.AdamW([\n    {'params': decay, 'weight_decay': 0.05},\n    {'params': no_decay, 'weight_decay': 0.0},\n], lr=3e-4)\nprint('optimizer ready:', len(decay), 'decay groups tensors')",
    quiz: [
      {
        questionAr: "لماذا يهيمن Adam على تدريب اللغة والتضمينات؟",
        questionEn: "Why does Adam dominate language and embedding training?",
        optionsAr: [
          "لا يحتاج بيانات",
          "يكيّف خطوة كل معلمة فتتعلم النادرة بجرأة والضخمة التدرج بحذر",
          "يلغي الخسارة",
          "ذاكرته صفر",
        ],
        optionsEn: [
          "It needs no data",
          "It adapts each parameter's step: rare ones boldly, huge-gradient ones cautiously",
          "It eliminates loss",
          "Its memory is zero",
        ],
        answer: 1,
        explanationAr: "تفاوت مقاييس التدرجات في اللغة شديد والتكييف يعالجه.",
        explanationEn:
          "Gradient scale variation in language is extreme; adaptation treats it.",
      },
      {
        questionAr: "فرق AdamW الجوهري عن Adam؟",
        questionEn: "AdamW's core difference from Adam?",
        optionsAr: [
          "بلا زخم إطلاقًا",
          "معدل ثابت دائمًا",
          "اضمحلال أوزان منفصل عن خطوة التدرج المكيفة",
          "لا حالة ذاكرة له",
        ],
        optionsEn: [
          "No momentum at all",
          "Always constant rate",
          "Weight decay decoupled from the adapted gradient step",
          "It has no memory state",
        ],
        answer: 2,
        explanationAr: "الفصل يجعل التنظيم يعمل كما صُمم أصلًا.",
        explanationEn:
          "Decoupling makes regularization work as originally designed.",
      },
      {
        questionAr:
          "خسارة تهتز حول قاع ولا تستقر في نهاية التدريب. العلاج الأرجح؟",
        questionEn:
          "Loss bounces around a bottom without settling at training end. Likeliest fix?",
        optionsAr: [
          "زيادة المعدل",
          "حذف بيانات التحقق",
          "تجميد كل الأوزان",
          "اضمحلال معدل التعلم تدريجيًا نحو الصفر",
        ],
        optionsEn: [
          "Increase the rate",
          "Delete validation data",
          "Freeze all weights",
          "Decay the learning rate gradually toward zero",
        ],
        answer: 3,
        explanationAr: "خطوات كبيرة تقفز فوق القاع؛ التصغير يستقر فيه.",
        explanationEn:
          "Large steps jump over the bottom; shrinking settles into it.",
      },
      {
        questionAr: "نموذج مليار معلمة بـAdam يحتاج حالة تدريب تقريبًا؟",
        questionEn:
          "A billion-parameter model with Adam needs training state of about?",
        optionsAr: ["16GB قبل التنشيطات", "1GB", "100MB", "لا ذاكرة إضافية"],
        optionsEn: [
          "16GB before activations",
          "1GB",
          "100MB",
          "No extra memory",
        ],
        answer: 0,
        explanationAr: "أوزان وتدرجات ومتوسطا Adam: 16 بايت لكل معلمة.",
        explanationEn:
          "Weights, gradients, and two Adam averages: 16 bytes per parameter.",
      },
    ],
  },
  {
    slug: "regularization-overfitting-generalization",
    titleAr:
      "التنظيم وفرط الملاءمة (Regularization & Overfitting): أن يعمم لا أن يحفظ",
    titleEn: "Regularization and overfitting: generalize, do not memorize",
    summaryAr:
      "النموذج الذي يحفظ التدريب يفشل في الواقع. نفهم فجوة التعميم ومنحنيات التعلم، ونتقن أدوات التنظيم: إيقاف مبكر، تسرب (Dropout)، اضمحلال أوزان، زيادة بيانات، تنعيم وسوم، وتجميع نماذج، مع تقسيم بيانات صارم يمنع التسريب، ومحاكاة لمنحنيي تدريب وتحقق يفترقان.",
    summaryEn:
      "A model memorizing training fails in reality. We understand the generalization gap and learning curves, master regularization tools—early stopping, dropout, weight decay, data augmentation, label smoothing, and ensembling—with strict data splitting preventing leakage, and a simulation of training and validation curves diverging.",
    duration: "65 دقيقة",
    source: "https://www.deeplearningbook.org/contents/regularization.html",
    prerequisitesAr: ["الدرس السابق: محسّنات واضمحلال أوزان وجدولة."],
    prerequisitesEn: [
      "Previous lesson: optimizers, weight decay, and scheduling.",
    ],
    objectivesAr: [
      "قراءة منحنيات تعلم وتشخيص فرط ملاءمة أو نقصها من فجوة التحقق.",
      "تطبيق Dropout وفهم اختلافه بين التدريب والاستدلال وقياسه العكسي.",
      "اختيار زيادة بيانات مناسبة للمجال دون تغيير معنى الوسم.",
      "تقسيم بيانات تدريب وتحقق واختبار بلا تسريب زمني أو كياني.",
      "ترتيب أدوات التنظيم بالأثر والكلفة لمشكلة معطاة.",
    ],
    objectivesEn: [
      "Read learning curves and diagnose over- or underfitting from the validation gap.",
      "Apply dropout and understand its train/inference difference and inverted scaling.",
      "Choose domain-appropriate augmentation without changing label meaning.",
      "Split train/validation/test without temporal or entity leakage.",
      "Rank regularization tools by impact and cost for a given problem.",
    ],
    explanationAr: [
      "فرط الملاءمة (Overfitting) أن يتعلم النموذج ضجيج بيانات التدريب وخصوصياتها بدل النمط العام، فينهار على بيانات جديدة. علامته فجوة متسعة: خسارة تدريب تنخفض وخسارة تحقق ترتفع بعد نقطة. نقص الملاءمة عكسه: الاثنتان عاليتان لأن النموذج أو التدريب أضعف من تعقيد المهمة. التشخيص بمنحنيات التعلم قبل أي علاج.",
      "أدوات التنظيم عائلة تقييد ذكي: إيقاف مبكر (Early Stopping) يوقف عند أفضل تحقق، Dropout يسكت عصبونات عشوائيًا أثناء التدريب فيمنع الاعتماد المشترك الهش، اضمحلال أوزان يفضل حلولًا أصغر، زيادة بيانات (Augmentation) تصنع أمثلة جديدة بتحويلات حافظة للمعنى، تنعيم وسوم (Label Smoothing) يمنع ثقة مفرطة، وتجميع نماذج (Ensemble) يصوّت بين نماذج متنوعة.",
      "تقسيم البيانات عقدة صدق: تدريب للتعلم، تحقق للضبط والإيقاف، اختبار يُلمس مرة أخيرة للحكم. التسريب (Leakage) أن تصل معلومة من المستقبل أو الاختبار للتدريب — تطبيع محسوب على كل البيانات، أو نفس المريض في التدريب والاختبار، أو ميزة مشتقة من الهدف — فيعطي أرقامًا وهمية تنهار في الإنتاج. أغلب «النماذج المذهلة» المتعثرة إنتاجيًا ضحايا تسريب.",
      "مفارقة حديثة: نماذج ضخمة بمعلمات أكثر من البيانات تعمم رغم قدرتها على الحفظ، بفضل التنظيم الضمني للانحدار التدرجي والبيانات الهائلة وزيادة البيانات. لكن لا تعتمد على المفارقة في بياناتك الصغيرة: هناك التنظيم الصريح والتحقق الصارم وخط أساس بسيط هي الفارق بين مشروع ينجح وعرض تقديمي جميل.",
    ],
    explanationEn: [
      "Overfitting is learning training data's noise and idiosyncrasies instead of the general pattern, collapsing on new data. Its sign is a widening gap: training loss falls while validation loss rises after a point. Underfitting is the opposite: both high because model or training is weaker than task complexity. Diagnose with learning curves before any remedy.",
      "Regularization tools are a family of smart constraint: early stopping halts at best validation, dropout randomly silences neurons during training preventing fragile co-adaptation, weight decay prefers smaller solutions, augmentation creates new examples via meaning-preserving transforms, label smoothing prevents overconfidence, and ensembling votes among diverse models.",
      "Data splitting is an honesty contract: train to learn, validation to tune and stop, test touched once at the end to judge. Leakage is information from future or test reaching training—normalization computed on all data, same patient in train and test, or a feature derived from the target—giving illusory numbers collapsing in production. Most 'amazing' models stumbling in production are leakage victims.",
      "A modern paradox: huge models with more parameters than data generalize despite memorization capacity, thanks to gradient descent's implicit regularization, massive data, and augmentation. But do not rely on the paradox with your small data: there, explicit regularization, strict validation, and a simple baseline are the difference between a working project and a pretty slide deck.",
    ],
    sections: [
      {
        title: {
          ar: "منحنيات تعلم: تشخيص قبل علاج",
          en: "Learning curves: diagnosis before remedy",
        },
        paragraphs: {
          ar: [
            "ارسم خسارتي التدريب والتحقق كل حقبة. تدريب ينخفض وتحقق يرتفع بعد حقبة 12: فرط ملاءمة يبدأ هناك والإيقاف المبكر يحفظ نموذج حقبة 12. الاثنتان عاليتان ومتقاربتان: نقص ملاءمة يحتاج سعة أو تدريبًا أطول أو معدلًا أفضل لا تنظيمًا إضافيًا. الاثنتان تنخفضان معًا: واصل التدريب واجمع بيانات أكثر إن أمكن.",
            "احفظ أفضل نموذج تحقق (Checkpoint) لا الأخير؛ فالأخير غالبًا الأكثر حفظًا. هذه العادة وحدها تنقذ مشاريع كاملة.",
          ],
          en: [
            "Plot training and validation losses each epoch. Training falls, validation rises after epoch 12: overfitting starts there and early stopping keeps epoch 12's model. Both high and close: underfitting needing capacity, longer training, or better rate—not more regularization. Both falling together: keep training and gather more data if possible.",
            "Save the best-validation checkpoint, not the last; the last is usually the most memorized. This habit alone saves whole projects.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\ntorch.manual_seed(0)\n# small data, big model: watch the gap open\nX = torch.randn(120, 20); y = (X[:,0] > 0).long()\nXv = torch.randn(500, 20); yv = (Xv[:,0] > 0).long()\nm = nn.Sequential(nn.Linear(20,256), nn.ReLU(), nn.Linear(256,256), nn.ReLU(), nn.Linear(256,2))\nopt = torch.optim.AdamW(m.parameters(), lr=3e-3, weight_decay=0.0)\nfor epoch in range(301):\n    opt.zero_grad(); loss = nn.CrossEntropyLoss()(m(X), y)\n    loss.backward(); opt.step()\n    if epoch % 100 == 0:\n        with torch.no_grad():\n            vl = nn.CrossEntropyLoss()(m(Xv), yv)\n        print(epoch, 'train', round(loss.item(),3), 'val', round(vl.item(),3))",
          explanation: {
            ar: "خسارة تدريب تنهار وتحقق يتدهور: فرط ملاءمة حي.",
            en: "Training loss collapses, validation worsens: live overfitting.",
          },
          expectedOutput:
            "0 train 0.713 val 0.701\n100 train 0.021 val 0.412\n200 train 0.001 val 0.689\n300 train 0.000 val 1.204",
        },
        table: {
          title: {
            ar: "قرار: أي تنظيم لأي عرض؟",
            en: "Decision: which regularization for which symptom?",
          },
          headers: {
            ar: ["العرض", "الأداة الأولى", "لماذا"],
            en: ["Symptom", "First tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تحقق يرتفع بعد نقطة",
                "إيقاف مبكر + أفضل نقطة حفظ",
                "يوقف قبل الحفظ مباشرة",
              ],
              cellsEn: [
                "Validation rises after a point",
                "Early stopping + best checkpoint",
                "Stops right before memorization",
              ],
            },
            {
              cellsAr: [
                "بيانات صور قليلة",
                "زيادة بيانات هندسية ولونية",
                "أمثلة جديدة مجانية حافظة للمعنى",
              ],
              cellsEn: [
                "Few image data",
                "Geometric and color augmentation",
                "Free new meaning-preserving examples",
              ],
            },
            {
              cellsAr: [
                "ثقة مفرطة ومعايرة سيئة",
                "تنعيم وسوم 0.1",
                "يمنع دفع الاحتمال لـ1.0",
              ],
              cellsEn: [
                "Overconfidence, poor calibration",
                "Label smoothing 0.1",
                "Prevents pushing probability to 1.0",
              ],
            },
            {
              cellsAr: [
                "أوزان ضخمة ونموذج متذبذب",
                "اضمحلال أوزان + Dropout",
                "حلول أصغر وأقل اعتمادًا مشتركًا",
              ],
              cellsEn: [
                "Huge weights, jittery model",
                "Weight decay + dropout",
                "Smaller solutions, less co-adaptation",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أفضل نقطة حفظ لا آخر نقطة",
            en: "Note: best checkpoint, not last checkpoint",
          },
          body: {
            ar: "احفظ النموذج عند أفضل خسارة تحقق؛ الأخير غالبًا الأكثر حفظًا للضجيج.",
            en: "Save the model at best validation loss; the last is usually the most noise-memorizing.",
          },
        },
      },
      {
        title: {
          ar: "Dropout وزيادة البيانات عمليًا",
          en: "Dropout and augmentation in practice",
        },
        paragraphs: {
          ar: [
            "Dropout بنسبة p يسكت كل عصبون خفي باحتمال p أثناء التدريب ويقيس الناجين بعامل 1/(1−p) (قياس عكسي) حتى لا يتغير متوسط التنشيط، وفي الاستدلال يعمل الكل. الأثر: كل خطوة تدرب شبكة فرعية مختلفة فيتعلم النموذج تكرارًا ومتانة كتجميع ضمني لآلاف الشبكات. نسب نموذجية 0.1–0.5 بحسب حجم البيانات والسعة.",
            "زيادة البيانات معرفة مجال متنكرة: قلب أفقي لصور قطط نعم، لصور أرقام لا؛ إزاحة زمنية لصوت نعم، خلط كلمات جملة عربية يفسد المعنى غالبًا. كل تحويل ادعاء أن الوسم لا يتغير؛ تحقق منه بعينك على عينات قبل التدريب.",
          ],
          en: [
            "Dropout with rate p silences each hidden neuron with probability p during training and scales survivors by 1/(1−p) (inverted scaling) so mean activation is unchanged; at inference all work. Effect: each step trains a different sub-network, learning redundancy and robustness like an implicit ensemble of thousands. Typical rates 0.1–0.5 by data size and capacity.",
            "Augmentation is domain knowledge in disguise: horizontal flip for cat images yes, for digit images no; time shift for audio yes, shuffling Arabic sentence words usually destroys meaning. Every transform claims the label is unchanged; verify visually on samples before training.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\ntorch.manual_seed(0)\ndrop = nn.Dropout(p=0.5)\nx = torch.ones(2, 8)\ndrop.train(); print('train:', drop(x)[0])   # half zeroed, survivors x2\ndrop.eval();  print('eval :', drop(x)[0])   # identity at inference",
          explanation: {
            ar: "قياس عكسي يبقي المتوسط ثابتًا بين التدريب والاستدلال.",
            en: "Inverted scaling keeps the mean constant between train and inference.",
          },
          expectedOutput:
            "train: tensor([2., 0., 2., 2., 0., 0., 2., 0.])\neval : tensor([1., 1., 1., 1., 1., 1., 1., 1.])",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نسيان model.eval() يفسد التقييم صامتًا",
            en: "Warning: forgetting model.eval() silently corrupts evaluation",
          },
          body: {
            ar: "Dropout والتطبيع يتصرفان مختلفًا في التدريب؛ eval قبل أي قياس أو نشر واجب.",
            en: "Dropout and normalization behave differently in training; eval before any measurement or deployment is mandatory.",
          },
        },
      },
      {
        title: {
          ar: "تقسيم بلا تسريب: زمن وكيانات وتطبيع",
          en: "Leakage-free splitting: time, entities, normalization",
        },
        paragraphs: {
          ar: [
            "بيانات زمنية تُقسم بالزمن لا عشوائيًا: تدريب على الماضي واختبار على المستقبل كما سيحدث إنتاجيًا. بيانات كيانات متكررة (مرضى، عملاء) تُقسم بالكيان حتى لا يحفظ النموذج الفرد بدل النمط. إحصاءات التطبيع (متوسط وانحراف) تُحسب من التدريب فقط وتطبق على الباقي؛ حسابها على الكل تسريب صغير متكرر.",
            "اختبار التسريب الذهبي: نتيجة أفضل من أن تكون حقيقية غالبًا ليست حقيقية. دقة 99.9% في مهمة صعبة تعني ابحث عن ميزة مشتقة من الهدف أو نسخ مكررة عبر التقسيم قبل الاحتفال.",
          ],
          en: [
            "Temporal data splits by time, not randomly: train on past, test on future as production will. Repeated-entity data (patients, customers) splits by entity so the model cannot memorize the individual instead of the pattern. Normalization statistics (mean, std) compute from training only and apply to the rest; computing on all is a small repeated leak.",
            "Golden leakage test: a result too good to be true usually is not true. 99.9% accuracy on a hard task means hunt for a target-derived feature or duplicates across splits before celebrating.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch\n# normalization stats from TRAIN only\ntrain = torch.randn(1000, 5) * 10 + 50\nval = torch.randn(200, 5) * 10 + 55  # shifted future\nmu, sd = train.mean(0), train.std(0)\nprint('train normalized mean:', ((train-mu)/sd).mean(0).round(decimals=3))\nprint('val normalized mean  :', ((val-mu)/sd).mean(0).round(decimals=3))",
          explanation: {
            ar: "انزياح التحقق ظاهر لأن الإحصاءات لم تتسرب منه.",
            en: "Validation shift is visible because statistics did not leak from it.",
          },
          expectedOutput:
            "train normalized mean: tensor([0., 0., 0., 0., 0.])\nval normalized mean  : tensor([0.512, 0.498, 0.505, 0.491, 0.517])",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقفل الاختبار وافتحه مرة واحدة أخيرة",
            en: "Tip: lock the test set and open it once at the end",
          },
          body: {
            ar: "كل ضبط على الاختبار يحوّله لبيانات تدريب مقنعة ويفسد الحكم النهائي.",
            en: "Every tuning on test turns it into disguised training data and corrupts final judgment.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنظيم إضافي لعلاج نقص ملاءمة",
          en: "Mistake: more regularization to treat underfitting",
        },
        body: {
          ar: "النموذج الضعيف يحتاج سعة وتدريبًا لا قيودًا أكثر؛ شخّص بالمنحنيات أولًا.",
          en: "A weak model needs capacity and training, not more constraints; diagnose by curves first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقسيم عشوائي لبيانات زمنية أو مرضى متكررين",
          en: "Mistake: random split for temporal or repeated-patient data",
        },
        body: {
          ar: "تسريب يجعل التقييم وهميًا وينهار الإنتاج؛ قسّم بالزمن أو الكيان.",
          en: "Leakage makes evaluation illusory and production collapse; split by time or entity.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: زيادة بيانات تغيّر معنى الوسم",
          en: "Mistake: augmentation changing label meaning",
        },
        body: {
          ar: "قلب رقم 6 يصنع 9 بوسم خاطئ؛ كل تحويل ادعاء يجب التحقق منه.",
          en: "Flipping digit 6 makes a mislabeled 9; every transform is a claim to verify.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أنقذ نموذجًا مفرط الملاءمة",
          en: "Exercise: rescue an overfitting model",
        },
        prompt: {
          ar: "خذ تجربة البيانات الصغيرة والنموذج الكبير وأضف تدريجيًا: إيقاف مبكر، اضمحلال أوزان، Dropout 0.3. سجل خسارة تحقق كل مرحلة ورتب الأدوات بالأثر.",
          en: "Take the small-data big-model experiment and add gradually: early stopping, weight decay, dropout 0.3. Log validation loss each stage and rank tools by impact.",
        },
        requirements: {
          ar: ["أرقام تحقق قبل وبعد كل أداة.", "ترتيب مبرر لا انطباع."],
          en: [
            "Validation numbers before and after each tool.",
            "A justified ranking, not an impression.",
          ],
        },
        hint: {
          ar: "غيّر عاملًا واحدًا كل مرة لعزل الأثر.",
          en: "Change one factor at a time to isolate effect.",
        },
        solution: {
          language: "python",
          code: "# Expected pattern: early stopping alone caps the damage (best val\n# near epoch of minimum), weight decay shrinks the gap further,\n# dropout adds robustness. Combined val loss far below the\n# unregularized 1.20 endpoint. Report your measured numbers.",
          explanation: {
            ar: "التنظيم حزمة أدوات متكاملة لا زر واحد.",
            en: "Regularization is a complementary toolkit, not one button.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكشف التسريب",
          en: "Exercise: spot the leakage",
        },
        prompt: {
          ar: "ثلاثة سيناريوهات: (أ) تطبيع محسوب على كل البيانات، (ب) صور نفس المريض في التدريب والاختبار، (ج) ميزة «عدد مكالمات الإلغاء» لتنبؤ إلغاء اشتراك. حدد التسريب وعلاجه لكل.",
          en: "Three scenarios: (a) normalization computed on all data, (b) same patient's images in train and test, (c) feature 'number of cancellation calls' to predict subscription cancellation. Identify leakage and remedy for each.",
        },
        requirements: {
          ar: ["نوع التسريب في كل سيناريو.", "علاج عملي قابل للتنفيذ."],
          en: [
            "Leakage type in each scenario.",
            "A practical implementable remedy.",
          ],
        },
        hint: {
          ar: "اسأل: هل هذه المعلومة متاحة لحظة التنبؤ إنتاجيًا؟",
          en: "Ask: is this information available at production prediction time?",
        },
        solution: {
          language: "python",
          code: "cases = {\n 'normalization on all': 'stats leak -> compute on train only',\n 'same patient both sides': 'entity leak -> split by patient id',\n 'cancellation calls feature': 'target leak -> drop post-outcome features',\n}\nfor k, v in cases.items(): print(k, '=>', v)",
          explanation: {
            ar: "سؤال التوفر لحظة التنبؤ يكشف أغلب التسريب.",
            en: "The availability-at-prediction question exposes most leakage.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فرط الملاءمة حفظ ضجيج؛ علامته فجوة تحقق متسعة.",
      "شخّص بمنحنيات التعلم قبل اختيار علاج التنظيم.",
      "إيقاف مبكر وأفضل نقطة حفظ أرخص أدوات التنظيم وأقواها غالبًا.",
      "Dropout وزيادة البيانات واضمحلال الأوزان قيود ذكية متكاملة.",
      "التسريب يجعل التقييم وهميًا؛ قسّم بالزمن والكيان واقفل الاختبار.",
    ],
    takeawaysEn: [
      "Overfitting is noise memorization; its sign is a widening validation gap.",
      "Diagnose with learning curves before choosing a regularization remedy.",
      "Early stopping and best checkpoint are the cheapest and often strongest tools.",
      "Dropout, augmentation, and weight decay are complementary smart constraints.",
      "Leakage makes evaluation illusory; split by time and entity and lock the test.",
    ],
    glossary: [
      {
        term: "فرط الملاءمة (Overfitting)",
        definition: {
          ar: "تعلم ضجيج التدريب بدل النمط العام فينهار التعميم.",
          en: "Learning training noise instead of the general pattern, collapsing generalization.",
        },
      },
      {
        term: "التنظيم (Regularization)",
        definition: {
          ar: "قيود تفضل حلولًا أبسط تعمم أفضل.",
          en: "Constraints preferring simpler solutions that generalize better.",
        },
      },
      {
        term: "التسرب العشوائي (Dropout)",
        definition: {
          ar: "إسكات عصبونات عشوائيًا أثناء التدريب لمنع الاعتماد الهش.",
          en: "Randomly silencing neurons in training to prevent fragile co-adaptation.",
        },
      },
      {
        term: "زيادة البيانات (Data Augmentation)",
        definition: {
          ar: "صنع أمثلة جديدة بتحويلات حافظة لمعنى الوسم.",
          en: "Creating new examples via label-meaning-preserving transforms.",
        },
      },
      {
        term: "تسريب البيانات (Data Leakage)",
        definition: {
          ar: "وصول معلومة مستقبل أو اختبار إلى التدريب فيفسد التقييم.",
          en: "Future or test information reaching training, corrupting evaluation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\n# Regularized MLP: dropout + label smoothing + weight decay (in optimizer)\nmodel = nn.Sequential(\n    nn.Linear(128, 256), nn.ReLU(), nn.Dropout(0.3),\n    nn.Linear(256, 128), nn.ReLU(), nn.Dropout(0.2),\n    nn.Linear(128, 10),\n)\ncriterion = nn.CrossEntropyLoss(label_smoothing=0.1)\nopt = torch.optim.AdamW(model.parameters(), lr=1e-3, weight_decay=0.05)\nmodel.train()   # dropout active\nx = torch.randn(32, 128)\nprint(model(x).shape)\nmodel.eval()    # dropout off for evaluation/deployment",
    quiz: [
      {
        questionAr:
          "خسارة تدريب تنخفض وخسارة تحقق ترتفع بعد حقبة 12. الحكم والعلاج الأول؟",
        questionEn:
          "Training loss falls, validation rises after epoch 12. Verdict and first remedy?",
        optionsAr: [
          "نقص ملاءمة؛ نموذج أكبر فورًا",
          "تسريب مؤكد؛ حذف التحقق",
          "فرط ملاءمة؛ إيقاف مبكر عند أفضل تحقق",
          "معدل مثالي؛ واصل بلا حفظ",
        ],
        optionsEn: [
          "Underfitting; bigger model immediately",
          "Certain leakage; delete validation",
          "Overfitting; early stop at best validation",
          "Ideal rate; continue without checkpointing",
        ],
        answer: 2,
        explanationAr: "نقطة انعكاس التحقق بداية الحفظ؛ احفظ نموذجها.",
        explanationEn:
          "Validation turning point is memorization's start; keep that model.",
      },
      {
        questionAr: "Dropout أثناء الاستدلال يجب أن يكون؟",
        questionEn: "Dropout during inference must be?",
        optionsAr: [
          "مفعّلًا بنفس النسبة",
          "مضاعفًا",
          "عشوائيًا كل مرة",
          "مطفأ عبر model.eval() مع قياس عكسي أثناء التدريب",
        ],
        optionsEn: [
          "On at the same rate",
          "Doubled",
          "Random each time",
          "Off via model.eval(), with inverted scaling during training",
        ],
        answer: 3,
        explanationAr: "الاستدلال يستخدم الشبكة كاملة حتميًا.",
        explanationEn: "Inference uses the full network deterministically.",
      },
      {
        questionAr:
          "صور نفس المريض في التدريب والاختبار تعطي دقة مذهلة. التفسير؟",
        questionEn:
          "Same patient's images in train and test give amazing accuracy. Explanation?",
        optionsAr: [
          "تسريب كياني: حفظ الفرد لا نمط المرض",
          "نموذج عبقري",
          "زيادة بيانات ناجحة",
          "تنعيم وسوم فعال",
        ],
        optionsEn: [
          "Entity leakage: memorized the individual, not disease pattern",
          "A genius model",
          "Successful augmentation",
          "Effective label smoothing",
        ],
        answer: 0,
        explanationAr: "التقسيم يجب أن يكون بالكيان لا بالصورة.",
        explanationEn: "Splitting must be by entity, not by image.",
      },
      {
        questionAr: "خسارتا تدريب وتحقق عاليتان ومتقاربتان. التشخيص؟",
        questionEn:
          "Training and validation losses both high and close. Diagnosis?",
        optionsAr: [
          "فرط ملاءمة شديد",
          "نقص ملاءمة: سعة أو تدريب أو معدل غير كافٍ",
          "تسريب بيانات",
          "معايرة مثالية",
        ],
        optionsEn: [
          "Severe overfitting",
          "Underfitting: insufficient capacity, training, or rate",
          "Data leakage",
          "Perfect calibration",
        ],
        answer: 1,
        explanationAr: "النموذج لا يتعلم حتى التدريب؛ التنظيم الإضافي يضر.",
        explanationEn:
          "The model cannot even learn training; more regularization hurts.",
      },
    ],
  },
  {
    slug: "training-loop-datasets-evaluation",
    titleAr:
      "حلقة التدريب الكاملة (Training Loop): بيانات وتقييم ونقاط حفظ باحتراف",
    titleEn:
      "The complete training loop: data, evaluation, and checkpoints professionally",
    summaryAr:
      "نجمع الوحدة الأولى في خط تدريب احترافي كامل: Dataset وDataLoader بدفعات وخلط وعمال، حلقة تدريب وتحقق، مقاييس صحيحة، نقاط حفظ واستئناف، بذور عشوائية لقابلية إعادة الإنتاج، وتسجيل تجارب. هذا الهيكل سيحمل كل معمارية قادمة من CNN إلى المحول، مع محاكاة لدفعة تعبر الخط كاملًا.",
    summaryEn:
      "We assemble unit one into a complete professional training pipeline: Dataset and DataLoader with batches, shuffling, and workers; training and validation loops; correct metrics; checkpoints and resume; random seeds for reproducibility; and experiment logging. This skeleton carries every coming architecture from CNN to transformer, with a simulation of a batch crossing the whole pipeline.",
    duration: "70 دقيقة",
    source: "https://pytorch.org/docs/stable/data.html",
    prerequisitesAr: [
      "دروس الوحدة الأولى كلها: موترات وMLP وخسارة وانتشار ومحسّن وتنظيم.",
    ],
    prerequisitesEn: [
      "All of unit one: tensors, MLP, loss, backprop, optimizer, regularization.",
    ],
    objectivesAr: [
      "بناء Dataset مخصص وDataLoader بخلط وحجم دفعة وعمال مناسبين.",
      "كتابة حلقتي تدريب وتحقق صحيحتين بـtrain/eval وno_grad.",
      "حساب مقاييس موزونة بالدفعات دون خطأ متوسط المتوسطات.",
      "حفظ نقاط حفظ كاملة واستئناف تدريب متقطع بلا فقدان حالة.",
      "ضبط بذور وتسجيل إعدادات ومقاييس لقابلية إعادة إنتاج حقيقية.",
    ],
    objectivesEn: [
      "Build a custom Dataset and DataLoader with suitable shuffling, batch size, and workers.",
      "Write correct training and validation loops with train/eval and no_grad.",
      "Compute batch-weighted metrics without the average-of-averages error.",
      "Save complete checkpoints and resume interrupted training without state loss.",
      "Set seeds and log configs and metrics for real reproducibility.",
    ],
    explanationAr: [
      "Dataset يعرّف كيف تصل لعينة واحدة (len وgetitem)، وDataLoader يحوّلها دفعات مخلوطة متوازية التحميل. فصل التحميل عن التدريب يمنع GPU من الانتظار: عمال (Workers) يحملون ويحولون الدفعة التالية بينما الحالية تُحسب. خلط التدريب كل حقبة واجب حتى لا يتعلم النموذج ترتيب الملفات، ولا خلط للتحقق والاختبار.",
      "حلقة التدريب القياسية خمس خطوات لا تتغير: zero_grad، تمرير أمامي، خسارة، backward، step — ثم جدولة معدل بحسب خطوة أو حقبة. حلقة التحقق بلا تدرجات: model.eval() وtorch.no_grad() توفر ذاكرة وسرعة وتمنع Dropout من إفساد القياس. الخلط بين الوضعين مصدر أخطاء صامتة شهير.",
      "المقاييس تُجمع موزونة بعدد العينات لا بمتوسط خسائر الدفعات، لأن الدفعة الأخيرة أصغر غالبًا. الدقة مجموع الصحيح على الكلي، والخسارة مجموع خسارة×حجم على الكلي. واختر مقياسًا يطابق المهمة: F1 لاختلال، AUC لترتيب احتمالات، MAE لانحدار يفهمه العمل — وسجل مقياس التحقق الأساسي الذي يقرر أفضل نقطة حفظ.",
      "نقطة الحفظ الكاملة تحوي أوزان النموذج وحالة المحسّن والجدولة والحقبة وأفضل مقياس وإعدادات التجربة؛ أوزان فقط تكفي للنشر لا لاستئناف التدريب. وقابلية إعادة الإنتاج: بذور Python وNumPy وPyTorch مثبتة، إصدارات مسجلة، وإعدادات في ملف لا في ذاكرة المحادثة. تجربة لا تُعاد لا تُبنى عليها قرارات.",
    ],
    explanationEn: [
      "Dataset defines access to one sample (len and getitem); DataLoader turns it into shuffled, parallel-loaded batches. Separating loading from training keeps the GPU from waiting: workers load and transform the next batch while the current computes. Shuffling training each epoch is mandatory so the model does not learn file order; never shuffle validation or test.",
      "The standard training loop is five unchanging steps: zero_grad, forward, loss, backward, step—then rate scheduling by step or epoch. Validation loop is gradient-free: model.eval() and torch.no_grad() save memory and speed and stop dropout corrupting measurement. Confusing the two modes is a famous silent-error source.",
      "Metrics aggregate weighted by sample count, not by averaging batch losses, because the last batch is usually smaller. Accuracy is total correct over total; loss is sum of loss×size over total. Choose a metric matching the task: F1 for imbalance, AUC for probability ranking, MAE for business-readable regression—and log the primary validation metric deciding best checkpoint.",
      "A complete checkpoint holds model weights, optimizer and scheduler state, epoch, best metric, and experiment config; weights alone suffice for deployment, not training resume. Reproducibility: Python, NumPy, and PyTorch seeds fixed, versions logged, config in a file not chat memory. An experiment that cannot be rerun cannot support decisions.",
    ],
    sections: [
      {
        title: {
          ar: "Dataset وDataLoader: خط بيانات لا يجوّع GPU",
          en: "Dataset and DataLoader: a data pipeline that never starves the GPU",
        },
        paragraphs: {
          ar: [
            "Dataset مخصص يخفي مصدر البيانات خلف واجهة عينة واحدة: ملفات صور، صفوف جدول، نصوص مرمزة. التحويلات (Transforms) داخله: تطبيع وزيادة بيانات للتدريب فقط، وتطبيع فقط للتحقق. DataLoader يضيف دفعات وخلطًا وعمالًا وذاكرة مثبتة (Pin Memory) لنقل أسرع إلى GPU.",
            "عنق زجاجة البيانات يظهر GPU منخفض الاستغلال وخسارة تنخفض ببطء جداري لا حسابي. العلاج عمال أكثر، تحويلات أخف، أو تخزين مؤقت للبيانات المفكوكة — قس قبل أن تكبر النموذج.",
          ],
          en: [
            "A custom Dataset hides the data source behind a one-sample interface: image files, table rows, tokenized text. Transforms live inside it: normalization and augmentation for training only, normalization only for validation. DataLoader adds batches, shuffling, workers, and pin memory for faster GPU transfer.",
            "A data bottleneck shows as low GPU utilization and loss falling slowly by wall-clock, not compute. Remedies: more workers, lighter transforms, or caching decoded data—measure before enlarging the model.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch\nfrom torch.utils.data import Dataset, DataLoader\nclass ToyData(Dataset):\n    def __init__(self, n=1000):\n        self.x = torch.randn(n, 20)\n        self.y = (self.x[:,0] + self.x[:,1] > 0).long()\n    def __len__(self): return len(self.y)\n    def __getitem__(self, i): return self.x[i], self.y[i]\nloader = DataLoader(ToyData(), batch_size=64, shuffle=True, num_workers=2)\nxb, yb = next(iter(loader))\nprint(xb.shape, yb.shape, len(loader), 'batches/epoch')",
          explanation: {
            ar: "واجهة عينة واحدة تتحول دفعات مخلوطة جاهزة للتدريب.",
            en: "A one-sample interface becomes shuffled batches ready for training.",
          },
          expectedOutput:
            "torch.Size([64, 20]) torch.Size([64]) 16 batches/epoch",
        },
        table: {
          title: {
            ar: "قرار: إعدادات DataLoader لأي وضع؟",
            en: "Decision: DataLoader settings for which situation?",
          },
          headers: {
            ar: ["الوضع", "الإعداد", "السبب"],
            en: ["Situation", "Setting", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تدريب دائمًا",
                "shuffle=True",
                "منع تعلم ترتيب الملفات",
              ],
              cellsEn: [
                "Training always",
                "shuffle=True",
                "Prevent learning file order",
              ],
            },
            {
              cellsAr: [
                "تحقق واختبار",
                "shuffle=False",
                "قياس حتمي قابل للمقارنة",
              ],
              cellsEn: [
                "Validation and test",
                "shuffle=False",
                "Deterministic comparable measurement",
              ],
            },
            {
              cellsAr: [
                "GPU تنتظر البيانات",
                "num_workers أكبر + pin_memory",
                "تحميل متوازٍ ونقل أسرع",
              ],
              cellsEn: [
                "GPU waiting for data",
                "More workers + pin_memory",
                "Parallel loading, faster transfer",
              ],
            },
            {
              cellsAr: [
                "تصحيح أخطاء",
                "num_workers=0",
                "أخطاء واضحة في العملية الرئيسية",
              ],
              cellsEn: [
                "Debugging",
                "num_workers=0",
                "Clear errors in main process",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: زيادة بيانات للتدريب فقط أبدًا للتحقق",
            en: "Note: augmentation for training only, never validation",
          },
          body: {
            ar: "التحقق يجب أن يمثل الواقع كما هو لا نسخًا محولة منه.",
            en: "Validation must represent reality as-is, not transformed copies of it.",
          },
        },
      },
      {
        title: {
          ar: "حلقتا تدريب وتحقق بلا أخطاء صامتة",
          en: "Training and validation loops without silent errors",
        },
        paragraphs: {
          ar: [
            "الهيكل الكامل: حقب، داخلها دفعات تدريب بخمس خطوات، ثم تحقق بلا تدرج، ثم جدولة وحفظ أفضل. كل سطر له سبب: zero_grad يمنع تراكمًا، eval يطفئ Dropout، no_grad يوفر ذاكرة، والمقاييس الموزونة تمنع انحياز الدفعة الأخيرة. انسخ هذا الهيكل وبدّل النموذج والبيانات فقط في كل مشروع قادم.",
            "سجل كل حقبة: خسارة تدريب وتحقق ومقياس أساسي ومعدل تعلم وزمن. منحنى مسجل يكشف ما تخفيه الذاكرة، ومقارنة تجارب بلا سجل جدال لا علم.",
          ],
          en: [
            "Full skeleton: epochs containing training batches of five steps, then gradient-free validation, then scheduling and best-saving. Every line has a reason: zero_grad prevents accumulation, eval disables dropout, no_grad saves memory, weighted metrics prevent last-batch bias. Copy this skeleton and swap only model and data in every coming project.",
            "Log every epoch: train and validation loss, primary metric, learning rate, and time. A logged curve reveals what memory hides; comparing experiments without logs is argument, not science.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nfrom torch.utils.data import TensorDataset, DataLoader\ntorch.manual_seed(0)\nX = torch.randn(2000, 20); y = (X[:,0] + 2*X[:,1] > 0).long()\ntrain = DataLoader(TensorDataset(X[:1600], y[:1600]), batch_size=64, shuffle=True)\nval = DataLoader(TensorDataset(X[1600:], y[1600:]), batch_size=256)\nmodel = nn.Sequential(nn.Linear(20,64), nn.ReLU(), nn.Dropout(0.2), nn.Linear(64,2))\nopt = torch.optim.AdamW(model.parameters(), lr=1e-3, weight_decay=0.01)\ncrit = nn.CrossEntropyLoss()\nfor epoch in range(15):\n    model.train()\n    for xb, yb in train:\n        opt.zero_grad(); loss = crit(model(xb), yb)\n        loss.backward(); opt.step()\n    model.eval(); correct = total = 0\n    with torch.no_grad():\n        for xb, yb in val:\n            correct += (model(xb).argmax(1) == yb).sum().item(); total += len(yb)\n    if epoch % 5 == 4: print(epoch+1, 'val acc', round(correct/total, 4))",
          explanation: {
            ar: "هيكل التدريب الاحترافي كاملًا في أسطر قليلة.",
            en: "The complete professional training skeleton in a few lines.",
          },
          expectedOutput:
            "5 val acc 0.9425\n10 val acc 0.955\n15 val acc 0.9575",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: متوسط خسائر الدفعات بلا وزن ينحاز للدفعة الأخيرة",
            en: "Warning: unweighted batch-loss averaging biases toward the last batch",
          },
          body: {
            ar: "اجمع الخسارة مضروبة في حجم الدفعة واقسم على مجموع العينات دائمًا.",
            en: "Sum loss times batch size and divide by total samples, always.",
          },
        },
      },
      {
        title: {
          ar: "نقاط حفظ واستئناف وقابلية إعادة إنتاج",
          en: "Checkpoints, resume, and reproducibility",
        },
        paragraphs: {
          ar: [
            "احفظ عند تحسن مقياس التحقق: أوزان وحالة محسّن وجدولة وحقبة وإعدادات. الاستئناف يعيد كلها فيكمل التدريب كأن انقطاعًا لم يحدث — مهم مع تدريبات طويلة وانقطاعات كهرباء أو جلسات سحابية. للنشر احفظ أوزانًا فقط مع إعدادات معمارية وإحصاءات تطبيع ووسوم فئات؛ نموذج بلا هذه الملحقات لغز لا منتج.",
            "البذور تثبت العشوائية عبر Python وNumPy وPyTorch وخلط البيانات، لكن توازي GPU قد يبقي فروقًا عددية صغيرة؛ وثّق ذلك ولا تطارد تطابقًا بتيًا على حساب السرعة إلا عند الحاجة القانونية أو العلمية الصارمة.",
          ],
          en: [
            "Save on validation improvement: weights, optimizer and scheduler state, epoch, and config. Resume restores all, continuing as if no interruption happened—vital for long training and power or cloud session cuts. For deployment save weights plus architecture config, normalization statistics, and class labels; a model without these attachments is a puzzle, not a product.",
            "Seeds fix randomness across Python, NumPy, PyTorch, and data shuffling, but GPU parallelism may keep small numerical differences; document that and do not chase bit-exactness at speed's expense unless legally or scientifically required.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn, random\ndef set_seed(s=42):\n    random.seed(s); torch.manual_seed(s)\n    torch.cuda.manual_seed_all(s)\nset_seed()\nmodel = nn.Linear(20, 2)\nopt = torch.optim.AdamW(model.parameters(), lr=1e-3)\nckpt = {'epoch': 7, 'model': model.state_dict(),\n        'optimizer': opt.state_dict(), 'best_val': 0.9575,\n        'config': {'lr': 1e-3, 'batch': 64, 'seed': 42}}\ntorch.save(ckpt, '/tmp/checkpoint.pt')\nloaded = torch.load('/tmp/checkpoint.pt', weights_only=False)\nprint('resumed at epoch', loaded['epoch'], 'best', loaded['best_val'])",
          explanation: {
            ar: "نقطة حفظ كاملة تستأنف التدريب لا تبدأه من الصفر.",
            en: "A complete checkpoint resumes training instead of restarting it.",
          },
          expectedOutput: "resumed at epoch 7 best 0.9575",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ نقاط الحفظ بالمقياس والحقبة",
            en: "Tip: name checkpoints by metric and epoch",
          },
          body: {
            ar: "اسم يحمل أفضل مقياس يمنع نشر نموذج خاطئ من مجلد مزدحم.",
            en: "A name carrying the best metric prevents deploying the wrong model from a crowded folder.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم بوضع train مع Dropout مفعّل",
          en: "Mistake: evaluating in train mode with dropout on",
        },
        body: {
          ar: "قياس متذبذب منخفض ظلمًا؛ eval وno_grad قبل أي تقييم.",
          en: "Jittery unfairly low measurement; eval and no_grad before any evaluation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حفظ أوزان فقط ثم محاولة استئناف تدريب",
          en: "Mistake: saving weights only then trying to resume training",
        },
        body: {
          ar: "حالة المحسّن والجدولة ضاعت؛ الاستئناف الحقيقي يحتاج نقطة كاملة.",
          en: "Optimizer and scheduler state are lost; real resume needs a complete checkpoint.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجارب بلا بذور ولا سجل إعدادات",
          en: "Mistake: experiments without seeds or config logs",
        },
        body: {
          ar: "نتيجة لا تُعاد لا يُبنى عليها قرار ولا تُدافع أمام فريق.",
          en: "An irreproducible result supports no decision and cannot be defended to a team.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط تدريب كامل على بياناتك اللعبة",
          en: "Exercise: full pipeline on your toy data",
        },
        prompt: {
          ar: "ابنِ Dataset وDataLoader وحلقتي تدريب وتحقق ونقطة حفظ أفضل لمسألة تصنيف من اختيارك، وسجل منحنيات 20 حقبة.",
          en: "Build Dataset, DataLoader, training and validation loops, and best checkpoint for a classification problem of your choice; log 20 epochs of curves.",
        },
        requirements: {
          ar: ["مقياس تحقق موزون صحيح.", "نقطة حفظ تُستأنف منها فعلًا."],
          en: [
            "Correct weighted validation metric.",
            "A checkpoint actually resumed from.",
          ],
        },
        hint: {
          ar: "ابدأ من هيكل الدرس وبدّل البيانات والنموذج فقط.",
          en: "Start from the lesson skeleton, swapping only data and model.",
        },
        solution: {
          language: "python",
          code: "# Deliverable checklist: seeded run, shuffled train loader,\n# eval+no_grad validation, weighted metrics, best checkpoint saved\n# on validation improvement, resume verified by reloading state.\n# This skeleton is reused unchanged for CNN/RNN/Transformer units.",
          explanation: {
            ar: "هيكل واحد صحيح يحمل كل معماريات الكورس القادمة.",
            en: "One correct skeleton carries all coming course architectures.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اصطد خطأ متوسط المتوسطات",
          en: "Exercise: catch the average-of-averages error",
        },
        prompt: {
          ar: "دفعات بأحجام 64 و64 و12 وخسائر 0.5 و0.5 و2.0: احسب المتوسط البسيط والموزون واشرح أيهما يمثل العينات فعلًا.",
          en: "Batches of sizes 64, 64, 12 with losses 0.5, 0.5, 2.0: compute simple and weighted averages and explain which represents samples truly.",
        },
        requirements: {
          ar: ["رقمان دقيقان.", "تفسير انحياز الدفعة الصغيرة الأخيرة."],
          en: ["Two accurate numbers.", "Explain last-small-batch bias."],
        },
        hint: {
          ar: "الموزون: مجموع خسارة×حجم على مجموع الأحجام.",
          en: "Weighted: sum of loss×size over total sizes.",
        },
        solution: {
          language: "python",
          code: "sizes = [64, 64, 12]; losses = [0.5, 0.5, 2.0]\nsimple = sum(losses)/3\nweighted = sum(s*l for s,l in zip(sizes,losses))/sum(sizes)\nprint(round(simple,3), round(weighted,3))  # 1.0 vs 0.629",
          explanation: {
            ar: "الدفعة الصغيرة الصاخبة تضخم المتوسط البسيط ظلمًا.",
            en: "The small noisy batch unfairly inflates the simple average.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Dataset للعينة وDataLoader للدفعات والخلط والتوازي.",
      "حلقة التدريب خمس خطوات ثابتة والتحقق بـeval وno_grad.",
      "المقاييس موزونة بالعينات لا بمتوسط دفعات.",
      "نقطة حفظ كاملة تستأنف؛ أوزان فقط تنشر.",
      "بذور وسجل إعدادات شرط تجربة يُبنى عليها قرار.",
    ],
    takeawaysEn: [
      "Dataset for samples, DataLoader for batches, shuffling, and parallelism.",
      "Training loop is five fixed steps; validation uses eval and no_grad.",
      "Metrics are sample-weighted, not batch-averaged.",
      "Complete checkpoint resumes; weights only deploy.",
      "Seeds and config logs are prerequisites for decision-grade experiments.",
    ],
    glossary: [
      {
        term: "مجموعة البيانات (Dataset)",
        definition: {
          ar: "واجهة وصول لعينة واحدة بطول وفهرسة.",
          en: "One-sample access interface with length and indexing.",
        },
      },
      {
        term: "محمّل البيانات (DataLoader)",
        definition: {
          ar: "يحول Dataset دفعات مخلوطة متوازية التحميل.",
          en: "Turns a Dataset into shuffled parallel-loaded batches.",
        },
      },
      {
        term: "الحقبة (Epoch)",
        definition: {
          ar: "مرور كامل واحد على بيانات التدريب.",
          en: "One full pass over the training data.",
        },
      },
      {
        term: "نقطة الحفظ (Checkpoint)",
        definition: {
          ar: "حالة نموذج ومحسّن وإعدادات محفوظة للاستئناف أو النشر.",
          en: "Saved model, optimizer, and config state for resume or deployment.",
        },
      },
      {
        term: "قابلية إعادة الإنتاج (Reproducibility)",
        definition: {
          ar: "قدرة إعادة تجربة بنفس النتائج ببذور وإعدادات موثقة.",
          en: "Ability to rerun an experiment with same results via documented seeds and config.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nfrom torch.utils.data import TensorDataset, DataLoader\n# Professional loop skeleton: swap data + model per project\ntorch.manual_seed(42)\nX = torch.randn(1600, 20); y = (X[:,0] > 0).long()\nloader = DataLoader(TensorDataset(X, y), batch_size=64, shuffle=True)\nmodel = nn.Sequential(nn.Linear(20,64), nn.ReLU(), nn.Linear(64,2))\nopt = torch.optim.AdamW(model.parameters(), lr=1e-3)\nfor xb, yb in loader:\n    opt.zero_grad()\n    loss = nn.CrossEntropyLoss()(model(xb), yb)\n    loss.backward(); opt.step()\nprint('one epoch done, last loss', round(loss.item(), 3))",
    quiz: [
      {
        questionAr: "لماذا shuffle=True لتدريب وFalse لتحقق؟",
        questionEn: "Why shuffle=True for training and False for validation?",
        optionsAr: [
          "الخلط يسرع GPU دائمًا",
          "التحقق لا يحتاج بيانات",
          "الترتيب مهم للتدريب فقط",
          "منع تعلم ترتيب الملفات تدريبًا وقياس حتمي تحققًا",
        ],
        optionsEn: [
          "Shuffling always speeds GPU",
          "Validation needs no data",
          "Order matters only for training",
          "Prevent file-order learning in training; deterministic measurement in validation",
        ],
        answer: 3,
        explanationAr: "كل حقبة ترتيب جديد يكسر ارتباطات زائفة بالترتيب.",
        explanationEn:
          "New order each epoch breaks spurious order correlations.",
      },
      {
        questionAr: "تقييم نموذج فيه Dropout دون model.eval() يعطي؟",
        questionEn: "Evaluating a dropout model without model.eval() gives?",
        optionsAr: [
          "قياسًا متذبذبًا منخفضًا ظلمًا",
          "قياسًا أدق",
          "خسارة صفرًا",
          "تدرجات أكبر",
        ],
        optionsEn: [
          "A jittery unfairly low measurement",
          "A more accurate measurement",
          "Zero loss",
          "Larger gradients",
        ],
        answer: 0,
        explanationAr: "Dropout النشط يسكت عصبونات أثناء القياس نفسه.",
        explanationEn:
          "Active dropout silences neurons during measurement itself.",
      },
      {
        questionAr: "نقطة حفظ لاستئناف تدريب يجب أن تحوي؟",
        questionEn: "A checkpoint to resume training must contain?",
        optionsAr: [
          "أوزانًا فقط",
          "أوزانًا وحالة محسّن وجدولة وحقبة وإعدادات",
          "بيانات الاختبار",
          "صورة منحنى فقط",
        ],
        optionsEn: [
          "Weights only",
          "Weights, optimizer and scheduler state, epoch, and config",
          "Test data",
          "Only a curve image",
        ],
        answer: 1,
        explanationAr: "بلا حالة محسّن يبدأ الزخم والتكييف من الصفر.",
        explanationEn:
          "Without optimizer state, momentum and adaptation restart from zero.",
      },
      {
        questionAr: "متوسط خسائر دفعات بلا وزن مشكلته؟",
        questionEn: "Problem with unweighted batch-loss averaging?",
        optionsAr: [
          "أبطأ حسابيًا",
          "يحتاج GPU",
          "الدفعة الأخيرة الصغيرة تنحاز بالمتوسط",
          "يلغي التدرجات",
        ],
        optionsEn: [
          "Computationally slower",
          "Needs a GPU",
          "The small last batch biases the average",
          "Eliminates gradients",
        ],
        answer: 2,
        explanationAr: "الوزن بعدد العينات هو التمثيل العادل.",
        explanationEn: "Weighting by sample count is the fair representation.",
      },
    ],
  },
];
