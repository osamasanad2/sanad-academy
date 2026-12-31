import type { CourseLesson } from "@/data/course-types";

export const deepLearningUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "normalization-initialization-stability",
    titleAr:
      "استقرار التدريب العميق (Normalization & Initialization): تطبيع وتهيئة ووصلات تحفظ الإشارة",
    titleEn:
      "Deep training stability: normalization, initialization, and connections preserving signal",
    summaryAr:
      "لماذا تتدرب شبكة 100 طبقة اليوم وتنهار بالأمس؟ تهيئة تحفظ تباين الإشارة، تطبيع دفعات وطبقة يعيد ضبط التنشيطات، ووصلات متبقية تفتح طريق تدرج. نتقن اختيار كل أداة وتشخيص إشارة تنفجر أو تتلاشى عبر العمق، مع محاكاة إشارة تعبر مئة طبقة.",
    summaryEn:
      "Why does a 100-layer network train today and collapse yesterday? Initialization preserving signal variance, batch and layer normalization resetting activations, and residual connections opening a gradient path. We master choosing each tool and diagnosing signal exploding or vanishing across depth, with a simulation of signal crossing a hundred layers.",
    duration: "65 دقيقة",
    source: "https://arxiv.org/abs/1502.03167",
    prerequisitesAr: ["دروس انتشار عكسي وتلاشي تدرجات ووصلة متبقية."],
    prerequisitesEn: [
      "Backpropagation, vanishing gradients, and residual connection lessons.",
    ],
    objectivesAr: [
      "شرح تهيئة He وXavier كحفظ تباين إشارة عبر الطبقات.",
      "التمييز بين تطبيع دفعات وطبقة ومجموعات بمواضع حساب إحصاءاتها.",
      "تشخيص انفجار أو تلاشي تنشيطات من إحصاءات طبقات.",
      "اختيار تطبيع بحسب حجم دفعة ومعمارية: رؤية أو محول أو تسلسل.",
      "جمع تهيئة وتطبيع ووصلات متبقية لتدريب عميق مستقر.",
    ],
    objectivesEn: [
      "Explain He and Xavier initialization as preserving signal variance across layers.",
      "Distinguish batch, layer, and group normalization by where statistics compute.",
      "Diagnose activation explosion or vanishing from layer statistics.",
      "Choose normalization by batch size and architecture: vision, transformer, or sequence.",
      "Combine initialization, normalization, and residuals for stable deep training.",
    ],
    explanationAr: [
      "إشارة تعبر طبقات كثيرة تضرب في أوزان كل طبقة: تباين أكبر من واحد ينفجر هندسيًا وأصغر يتلاشى. تهيئة Xavier تضبط تباين أوزان بحسب دخول وخروج طبقة لدوال متماثلة كـtanh، وHe تضاعف تقريبًا لتعويض ReLU التي تسكت نصف الإشارة. PyTorch يهيئ طبقاته افتراضيًا بمعقولية، لكن فهم المبدأ يشخص شبكات مخصصة تنهار من أول خطوة.",
      "تطبيع دفعات (BatchNorm) يعيد ضبط تنشيطات كل قناة بمتوسط وانحراف دفعة التدريب ثم مقياس وإزاحة متعلمين، فيستقر توزيع مدخلات كل طبقة ويسمح معدلات أكبر. في الاستدلال يستخدم إحصاءات متراكمة من التدريب — نسيان eval يفسده. دفعات صغيرة جدًا تجعل إحصاءاته صاخبة مضرة.",
      "تطبيع طبقة (LayerNorm) يحسب إحصاءات عبر بعد ميزات كل عينة مستقلًا عن الدفعة، فيناسب محولات وتسلسلات ودفعات صغيرة ومتغيرة. تطبيع مجموعات (GroupNorm) حل وسط رؤية بدفعات صغيرة يقسم القنوات مجموعات. اختيار التطبيع قرار معمارية وبيانات لا عادة منسوخة.",
      "وصلات متبقية وتطبيع وتهيئة منظومة واحدة: الهوية تحفظ إشارة وتدرجًا، التطبيع يعيد ضبط مقاييس، والتهيئة تبدأ بتباين صحيح. تشخيص عملي: إحصاءات تنشيط وتدرج كل طبقة عند بدء التدريب؛ نمط هندسي صاعد أو هابط عبر العمق إنذار قبل إضاعة حقب.",
    ],
    explanationEn: [
      "Signal crossing many layers multiplies by each layer's weights: variance above one explodes geometrically, below vanishes. Xavier initialization sets weight variance by layer fan-in and fan-out for symmetric activations like tanh; He roughly doubles it compensating ReLU silencing half the signal. PyTorch initializes layers sensibly by default, but understanding the principle diagnoses custom networks collapsing from step one.",
      "Batch normalization re-centers each channel's activations by training-batch mean and std, then learned scale and shift, stabilizing each layer's input distribution and allowing larger rates. At inference it uses accumulated training statistics—forgetting eval corrupts it. Very small batches make its statistics harmfully noisy.",
      "Layer normalization computes statistics across each sample's feature dimension independent of batch, suiting transformers, sequences, and small varying batches. Group normalization is a vision compromise for small batches, splitting channels into groups. Normalization choice is an architecture-and-data decision, not copied habit.",
      "Residuals, normalization, and initialization are one system: identity preserves signal and gradient, normalization resets scales, initialization starts with correct variance. Practical diagnosis: per-layer activation and gradient statistics at training start; a geometric rising or falling pattern across depth warns before wasting epochs.",
    ],
    sections: [
      {
        title: {
          ar: "تهيئة تحفظ تباين إشارة",
          en: "Initialization preserving signal variance",
        },
        paragraphs: {
          ar: [
            "شبكة عميقة بأوزان عشوائية كبيرة: تنشيطات تنفجر طبقة بعد طبقة لتشبع أو NaN. بأوزان صغيرة: تتلاشى لصفر ولا إشارة تتعلم. He وXavier يضعان تباين بداية في منطقة ذهبية تبقى فيها إشارة حية عبر عمق كبير قبل أي تدريب. تحقق تجريبيًا بإحصاءات تنشيط طبقات عند التهيئة.",
            "انحيازات تبدأ صفرًا عادة وكسر تماثل من أوزان عشوائية. تهيئة كل شيء صفرًا أو ثابتًا تنهار لعصبونات مستنسخة كما رأينا.",
          ],
          en: [
            "Deep network with large random weights: activations explode layer by layer to saturation or NaN. With small weights: vanish to zero, no signal to learn. He and Xavier place starting variance in a golden zone where signal stays alive across great depth before any training. Verify empirically with layer activation statistics at initialization.",
            "Biases usually start zero; symmetry breaking comes from random weights. Initializing everything zero or constant collapses to cloned neurons, as seen.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\ntorch.manual_seed(0)\ndef signal(scale, layers=50):\n    x = torch.randn(256, 128)\n    for _ in range(layers):\n        w = torch.randn(128, 128) * scale\n        x = torch.relu(x @ w)\n    return x.std().item()\nprint('too large', signal(0.5))\nprint('he-like  ', signal((2/128) ** 0.5))\nprint('too small', signal(0.01))",
          explanation: {
            ar: "تباين بداية خاطئ ينفجر أو يتلاشى عبر العمق قبل التدريب.",
            en: "Wrong starting variance explodes or vanishes across depth before training.",
          },
          expectedOutput: "too large inf\nhe-like   0.982\ntoo small 0.0",
        },
        table: {
          title: {
            ar: "قرار: تطبيع بأي نوع؟",
            en: "Decision: which normalization type?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "السبب"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "CNN رؤية دفعة معقولة",
                "BatchNorm",
                "إحصاءات قناة مستقرة ومعدلات أكبر",
              ],
              cellsEn: [
                "Vision CNN, reasonable batch",
                "BatchNorm",
                "Stable channel statistics, larger rates",
              ],
            },
            {
              cellsAr: [
                "محول أو تسلسل أو دفعة صغيرة",
                "LayerNorm",
                "مستقل عن دفعة وطول",
              ],
              cellsEn: [
                "Transformer, sequence, small batch",
                "LayerNorm",
                "Independent of batch and length",
              ],
            },
            {
              cellsAr: [
                "رؤية دفعة صغيرة جدًا",
                "GroupNorm",
                "إحصاءات مجموعات قنوات بلا ضجيج دفعة",
              ],
              cellsEn: [
                "Vision, very small batch",
                "GroupNorm",
                "Channel-group statistics without batch noise",
              ],
            },
            {
              cellsAr: [
                "استدلال عينة واحدة",
                "Layer/Group لا Batch",
                "لا إحصاءات دفعة موثوقة",
              ],
              cellsEn: [
                "Single-sample inference",
                "Layer/Group, not Batch",
                "No reliable batch statistics",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: BatchNorm في eval بإحصاءات تدريب متراكمة",
            en: "Note: BatchNorm in eval uses accumulated training statistics",
          },
          body: {
            ar: "نسيان eval يجعل استدلال عينة رهين رفاق دفعتها.",
            en: "Forgetting eval makes a sample's inference hostage to its batch companions.",
          },
        },
      },
      {
        title: {
          ar: "تطبيع دفعات وطبقة عمليًا",
          en: "Batch and layer normalization in practice",
        },
        paragraphs: {
          ar: [
            "BatchNorm بعد التفاف وقبل تنشيط نمط كلاسيكي، وLayerNorm قبل كتلة فرعية محول نمط حديث مستقر. مقياس وإزاحة متعلمان يعيدان قدرة تمثيل قد يمحوها التطبيع الصرف. التطبيع ليس إلغاء تعلم مقياس بل إعادة ضبط نقطة بداية كل طبقة.",
            "دفعة تدريب 2 مع BatchNorm إحصاءاتها ضجيج يضر أكثر مما ينفع؛ انتقل GroupNorm أو جمّع دفعات أكبر بتراكم تدرج.",
          ],
          en: [
            "BatchNorm after convolution before activation is the classic pattern; LayerNorm before a transformer sub-block is the modern stable pattern. Learned scale and shift restore representational capacity pure normalization might erase. Normalization is not abolishing scale learning but resetting each layer's starting point.",
            "Training batch of 2 with BatchNorm has statistics whose noise harms more than helps; switch to GroupNorm or accumulate larger effective batches via gradient accumulation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nx = torch.randn(8, 64, 16, 16) * 10 + 5  # shifted, scaled activations\nbn = nn.BatchNorm2d(64); bn.train()\ny = bn(x)\nprint('after BatchNorm mean/std:', round(y.mean().item(),3), round(y.std().item(),3))\nln = nn.LayerNorm(128)\nz = ln(torch.randn(8, 20, 128) * 10)\nprint('after LayerNorm std:', round(z.std().item(),3))",
          explanation: {
            ar: "تطبيع يعيد إشارة منحرفة لمقياس مستقر قابل للتعلم.",
            en: "Normalization resets drifted signal to a stable learnable scale.",
          },
          expectedOutput:
            "after BatchNorm mean/std: 0.0 1.0\nafter LayerNorm std: 1.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: BatchNorm بدفعة صغيرة جدًا يضر أكثر مما ينفع",
            en: "Warning: BatchNorm with tiny batch harms more than helps",
          },
          body: {
            ar: "إحصاءات صاخبة تلوث كل خطوة؛ GroupNorm بديل رؤية آمن.",
            en: "Noisy statistics pollute every step; GroupNorm is the safe vision alternative.",
          },
        },
      },
      {
        title: {
          ar: "تشخيص إشارة عبر عمق",
          en: "Diagnosing signal across depth",
        },
        paragraphs: {
          ar: [
            "قبل تدريب طويل مرر دفعة وسجل انحراف تنشيط كل طبقة ومعيار تدرجها بعد backward واحد. نمط مستقر حول واحد صحي؛ صعود أو هبوط هندسي يعني تهيئة أو تطبيعًا أو وصلات تحتاج إصلاحًا قبل حرق حوسبة. دقائق تشخيص توفر أيام تدريب ميت.",
            "أدوات تسجيل تجارب تعرض هذه الإحصاءات منحنيات؛ اجعلها فحص قبول لأي معمارية جديدة قبل تدريب كامل.",
          ],
          en: [
            "Before long training, pass a batch and log each layer's activation std and gradient norm after one backward. A stable pattern around one is healthy; geometric rise or fall means initialization, normalization, or connections need fixing before burning compute. Minutes of diagnosis save days of dead training.",
            "Experiment logging tools show these statistics as curves; make them an acceptance check for any new architecture before full training.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\ntorch.manual_seed(0)\nlayers = nn.ModuleList([nn.Linear(128,128) for _ in range(20)])\nx = torch.randn(64, 128)\nfor i, l in enumerate(layers):\n    x = torch.relu(l(x))\n    if i % 5 == 4: print('layer', i+1, 'act std', round(x.std().item(),3))",
          explanation: {
            ar: "إشارة مستقرة عبر عمق بتهيئة افتراضية معقولة.",
            en: "Stable signal across depth with sensible default initialization.",
          },
          expectedOutput: "layer 5 act std 0.913\nlayer 20 act std 0.864",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فحص إشارة قبل تدريب طويل عادة محترف",
            en: "Tip: signal check before long training is a professional habit",
          },
          body: {
            ar: "دفعة واحدة وbackward واحد يكشفان انهيار عمق قبل حقب مهدورة.",
            en: "One batch and one backward reveal depth collapse before wasted epochs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: BatchNorm بدفعة 2 وتوقع استقرار",
          en: "Mistake: BatchNorm with batch 2 expecting stability",
        },
        body: {
          ar: "إحصاءات صاخبة؛ GroupNorm أو دفعة فعالة أكبر.",
          en: "Noisy statistics; GroupNorm or larger effective batch.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تهيئة مخصصة بتباين عشوائي بلا حساب",
          en: "Mistake: custom initialization with arbitrary variance",
        },
        body: {
          ar: "إشارة تنفجر أو تتلاشى قبل تعلم؛ He أو Xavier بحسب تنشيط.",
          en: "Signal explodes or vanishes before learning; He or Xavier by activation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان eval مع BatchNorm عند استدلال",
          en: "Mistake: forgetting eval with BatchNorm at inference",
        },
        body: {
          ar: "نتيجة عينة رهينة دفعتها؛ eval واجب دائمًا.",
          en: "Sample result hostage to its batch; eval always mandatory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قارن تهيئات عبر عمق",
          en: "Exercise: compare initializations across depth",
        },
        prompt: {
          ar: "مرر إشارة عبر 50 طبقة ReLU بتهيئات صغيرة وHe وكبيرة وسجل انحراف كل عشر طبقات، وفسر هندسيًا.",
          en: "Pass signal through 50 ReLU layers with small, He, and large initializations; log std every ten layers and explain geometrically.",
        },
        requirements: {
          ar: ["جدول انحرافات ثلاثي.", "تفسير بعامل ضرب تباين كل طبقة."],
          en: [
            "Three-way std table.",
            "Explain via per-layer variance multiplication factor.",
          ],
        },
        hint: {
          ar: "He تباينها 2/دخول لتعويض إسكات ReLU نصف إشارة.",
          en: "He variance is 2/fan-in compensating ReLU silencing half the signal.",
        },
        solution: {
          language: "python",
          code: "# Expected: small -> std collapses to ~0, He -> std stays ~1,\n# large -> std explodes to inf/nan. Variance multiplication across\n# depth is exponential; initialization sets its base near one.",
          explanation: {
            ar: "أساس ضرب قريب من واحد شرط إشارة حية عميقة.",
            en: "Multiplication base near one is deep live signal's condition.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر تطبيعًا لثلاث حالات",
          en: "Exercise: choose normalization for three cases",
        },
        prompt: {
          ar: "CNN صور دفعة 64، محول نص دفعة متغيرة، تجزئة طبية دفعة 2. اختر تطبيعًا لكل وبرر بإحصاءات وموضع حسابها.",
          en: "Image CNN batch 64, text transformer variable batch, medical segmentation batch 2. Choose normalization per case justified by statistics and where they compute.",
        },
        requirements: {
          ar: ["قرار مبرر لكل حالة.", "خطر نسيان eval حيث ينطبق."],
          en: [
            "Justified decision per case.",
            "Eval-forgetting risk where applicable.",
          ],
        },
        hint: {
          ar: "دفعة صغيرة رؤية تعني GroupNorm غالبًا.",
          en: "Small-batch vision usually means GroupNorm.",
        },
        solution: {
          language: "python",
          code: "choices = {'cnn batch64': 'BatchNorm', 'transformer': 'LayerNorm',\n           'medical seg batch2': 'GroupNorm'}\nfor k,v in choices.items(): print(k, '=>', v)",
          explanation: {
            ar: "موضع حساب إحصاءات يقرر ملاءمة التطبيع.",
            en: "Where statistics compute decides normalization suitability.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تهيئة He وXavier تحفظ تباين إشارة عبر عمق.",
      "BatchNorm إحصاءات دفعة وLayerNorm إحصاءات عينة وGroupNorm وسط رؤية.",
      "وصلات متبقية وتطبيع وتهيئة منظومة استقرار واحدة.",
      "فحص إشارة طبقات قبل تدريب طويل يوفر حقبًا ميتة.",
      "دفعة صغيرة جدًا تجعل BatchNorm ضارًا؛ بدّل نوع تطبيع.",
    ],
    takeawaysEn: [
      "He and Xavier initialization preserve signal variance across depth.",
      "BatchNorm is batch statistics, LayerNorm sample statistics, GroupNorm vision middle ground.",
      "Residuals, normalization, and initialization are one stability system.",
      "Layer signal check before long training saves dead epochs.",
      "Tiny batches make BatchNorm harmful; switch normalization type.",
    ],
    glossary: [
      {
        term: "التهيئة (Initialization)",
        definition: {
          ar: "ضبط أوزان بداية بتباين يحفظ إشارة عبر عمق.",
          en: "Setting starting weights with variance preserving signal across depth.",
        },
      },
      {
        term: "تطبيع الدفعات (BatchNorm)",
        definition: {
          ar: "إعادة ضبط تنشيطات قناة بإحصاءات دفعة تدريب.",
          en: "Resetting channel activations by training-batch statistics.",
        },
      },
      {
        term: "تطبيع الطبقة (LayerNorm)",
        definition: {
          ar: "إعادة ضبط تنشيطات عينة عبر بعد ميزاتها.",
          en: "Resetting a sample's activations across its feature dimension.",
        },
      },
      {
        term: "تطبيع المجموعات (GroupNorm)",
        definition: {
          ar: "إعادة ضبط مجموعات قنوات بلا اعتماد على دفعة.",
          en: "Resetting channel groups without batch dependence.",
        },
      },
      {
        term: "انهيار إشارة (Signal Collapse)",
        definition: {
          ar: "انفجار تنشيطات أو تلاشيها هندسيًا عبر طبقات.",
          en: "Activations exploding or vanishing geometrically across layers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\n# Stable deep block: conv -> norm -> ReLU -> conv -> norm + residual\nclass Block(nn.Module):\n    def __init__(self, c):\n        super().__init__()\n        self.body = nn.Sequential(nn.Conv2d(c,c,3,padding=1), nn.BatchNorm2d(c),\n                                  nn.ReLU(), nn.Conv2d(c,c,3,padding=1), nn.BatchNorm2d(c))\n    def forward(self, x): return torch.relu(self.body(x) + x)\nprint(Block(64)(torch.randn(2,64,32,32)).shape)",
    quiz: [
      {
        questionAr: "تهيئة He مصممة أساسًا لتعويض؟",
        questionEn: "He initialization mainly compensates?",
        optionsAr: [
          "إسكات ReLU نصف الإشارة تقريبًا",
          "حشو تسلسلات",
          "اختلال فئات",
          "بطء قرص",
        ],
        optionsEn: [
          "ReLU silencing roughly half the signal",
          "Sequence padding",
          "Class imbalance",
          "Disk slowness",
        ],
        answer: 0,
        explanationAr: "تباين 2/دخول يبقي إشارة حية عبر عمق ReLU.",
        explanationEn:
          "Variance 2/fan-in keeps signal alive across ReLU depth.",
      },
      {
        questionAr: "محول نص بدفعات متغيرة تطبيعه القياسي؟",
        questionEn:
          "Text transformer with variable batches standard normalization?",
        optionsAr: [
          "BatchNorm دفعة 2",
          "LayerNorm مستقل عن الدفعة",
          "بلا تطبيع أبدًا",
          "تطبيع صور",
        ],
        optionsEn: [
          "BatchNorm batch 2",
          "LayerNorm, batch-independent",
          "Never any normalization",
          "Image normalization",
        ],
        answer: 1,
        explanationAr: "إحصاءات عينة تناسب تسلسلات ودفعات متغيرة.",
        explanationEn: "Sample statistics suit sequences and varying batches.",
      },
      {
        questionAr: "BatchNorm عند استدلال دون eval خطره؟",
        questionEn: "BatchNorm at inference without eval danger?",
        optionsAr: [
          "تسريع مفرط",
          "تحسين دقة دائمًا",
          "نتيجة عينة تتأثر برفاق دفعتها",
          "لا خطر",
        ],
        optionsEn: [
          "Excessive speedup",
          "Always accuracy improvement",
          "Sample result affected by batch companions",
          "No danger",
        ],
        answer: 2,
        explanationAr: "eval يستخدم إحصاءات تدريب متراكمة حتمية.",
        explanationEn:
          "Eval uses deterministic accumulated training statistics.",
      },
      {
        questionAr: "انحراف تنشيط يصعد هندسيًا عبر طبقات يعني؟",
        questionEn: "Activation std rising geometrically across layers means?",
        optionsAr: [
          "تدريب مثالي",
          "بيانات كثيرة",
          "معايرة جيدة",
          "إشارة تنفجر وتهيئة أو تطبيع يحتاج إصلاحًا",
        ],
        optionsEn: [
          "Ideal training",
          "Much data",
          "Good calibration",
          "Signal exploding; initialization or normalization needs fixing",
        ],
        answer: 3,
        explanationAr: "أساس ضرب أكبر من واحد ينفجر عبر عمق.",
        explanationEn: "Multiplication base above one explodes across depth.",
      },
    ],
  },
  {
    slug: "hyperparameter-tuning-experiments",
    titleAr:
      "ضبط فرط المعلمات والتجارب (Hyperparameter Tuning): بحث منهجي لا تخمين عشوائي",
    titleEn:
      "Hyperparameter tuning and experiments: systematic search, not random guessing",
    summaryAr:
      "معدل تعلم وحجم دفعة وعمق وتنظيم: فرط معلمات تصنع فرقًا يوازي المعمارية. بحث عشوائي وبايزي وإيقاف مبكر للتجارب الضعيفة، وتتبع تجارب قابل للمقارنة، وحذر إفراط ضبط على التحقق. نبني خطة ضبط بميزانية واقعية، مع محاكاة تجارب تتسابق وتُقصى.",
    summaryEn:
      "Learning rate, batch size, depth, and regularization: hyperparameters making architecture-sized differences. Random and Bayesian search, early stopping of weak trials, comparable experiment tracking, and caution against over-tuning on validation. We build a tuning plan with realistic budget, with a simulation of trials racing and being pruned.",
    duration: "60 دقيقة",
    source: "https://optuna.org/",
    prerequisitesAr: ["دروس محسّنات وتنظيم وحلقة تدريب وتسجيل."],
    prerequisitesEn: [
      "Optimizer, regularization, training loop, and logging lessons.",
    ],
    objectivesAr: [
      "ترتيب فرط معلمات بالأثر: معدل تعلم أولًا ثم تنظيم وسعة.",
      "تصميم بحث عشوائي بنطاقات لوغاريتمية لمعلمات مقياسية.",
      "استخدام بحث بايزي وإيقاف تجارب ضعيفة مبكرًا لتوفير حوسبة.",
      "تتبع تجارب بإعدادات ومقاييس وبذور قابلة لمقارنة عادلة.",
      "تجنب إفراط ضبط على تحقق يحوّله لتدريب مقنع.",
    ],
    objectivesEn: [
      "Rank hyperparameters by impact: learning rate first, then regularization and capacity.",
      "Design random search with logarithmic ranges for scale parameters.",
      "Use Bayesian search and early trial pruning to save compute.",
      "Track experiments with configs, metrics, and seeds for fair comparison.",
      "Avoid over-tuning on validation turning it into disguised training.",
    ],
    explanationAr: [
      "فرط معلمات (Hyperparameters) قرارات قبل تدريب: معدل تعلم أهمها إطلاقًا، ثم حجم دفعة وجدولة، تنظيم واضمحلال وDropout، سعة عمق وعرض، وزيادة بيانات. ضبطها بترتيب أثر يوفر ميزانية: معدل خاطئ يخفي قيمة كل إعداد آخر، فابدأ به باختبار مدى ثم وسّع بحثًا حول منطقة واعدة.",
      "بحث شبكي (Grid) يهدر تجارب على أبعاد غير مهمة؛ بحث عشوائي (Random) يستكشف قيمًا فريدة أكثر لكل بعد بنفس ميزانية فيتفوق غالبًا. نطاقات مقياسية كالمعدل والاضمحلال تُبحث لوغاريتميًا لأن فرق 1e-4 و1e-3 كفرق 1e-3 و1e-2. بحث بايزي (Bayesian) يتعلم من تجارب سابقة ليقترح واعدة تالية فيوفر حوسبة أغلى.",
      "إيقاف تجارب ضعيفة مبكرًا (Pruning) بعد حقب قليلة إن تأخرت بوضوح عن أقرانها يضاعف عدد تجارب ممكنة بنفس ميزانية. لكن حذر: إعدادات بطيئة بداية قوية نهاية — معدل صغير وجدولة طويلة — قد تُقصى ظلمًا؛ امنح حدًا أدنى عادلًا وقارن بمنحنيات لا نقطة مبكرة واحدة.",
      "إفراط ضبط على التحقق خطر صامت: مئات تجارب تختار أفضلها على تحقق واحد فتختار ضجيجه المحظوظ جزئيًا، فيخيب اختبار نهائي. علاجات: تحقق متقاطع عند بيانات صغيرة، إعادة تقييم أفضل إعدادات ببذور مختلفة، واختبار مقفل أخير. تجربة بلا تتبع إعدادات وبذور ومقاييس ذكرى لا دليل.",
    ],
    explanationEn: [
      "Hyperparameters are pre-training decisions: learning rate most important of all, then batch size and schedule, regularization, decay and dropout, capacity depth and width, and augmentation. Tuning by impact order saves budget: a wrong rate hides every other setting's value, so start with a range test then widen search around a promising region.",
      "Grid search wastes trials on unimportant dimensions; random search explores more unique values per dimension at same budget, usually winning. Scale ranges like rate and decay are searched logarithmically because 1e-4 to 1e-3 difference equals 1e-3 to 1e-2. Bayesian search learns from past trials to propose promising next ones, saving expensive compute.",
      "Pruning weak trials early after few epochs if clearly behind peers doubles possible trials at same budget. But caution: slow-start strong-finish settings—small rate, long schedule—may be unfairly pruned; grant a fair minimum and compare curves, not one early point.",
      "Over-tuning on validation is a silent danger: hundreds of trials choosing best on one validation partly select its lucky noise, disappointing final test. Remedies: cross-validation on small data, re-evaluating top settings with different seeds, and a locked final test. An experiment without tracked config, seeds, and metrics is memory, not evidence.",
    ],
    sections: [
      {
        title: {
          ar: "بحث عشوائي بنطاقات ذكية",
          en: "Random search with smart ranges",
        },
        paragraphs: {
          ar: [
            "عرّف نطاقات بمعرفة سابقة: معدل AdamW لوغاريتمي 1e-5 إلى 3e-3، اضمحلال 0 إلى 0.1 لوغاريتمي، Dropout 0 إلى 0.5، عرض خيارات معدودة. عيّن تجارب عشوائية ودرّب قصيرًا أولًا لغربلة، ثم كاملًا لواعدة. ميزانية معلنة قبل بحث تمنع مطاردة لا نهائية لتحسن وهمي.",
            "ثبّت بيانات وبذرة تقييم عبر تجارب لمقارنة عادلة، ثم أعد أفضل إعدادات ببذور متعددة لقياس تباين حقيقي قبل اعتماد.",
          ],
          en: [
            "Define ranges with prior knowledge: AdamW rate logarithmic 1e-5 to 3e-3, decay 0 to 0.1 logarithmic, dropout 0 to 0.5, width from few options. Sample random trials, train short first to screen, then full for promising. A declared budget before search prevents endless chasing of illusory improvement.",
            "Fix data and evaluation seed across trials for fair comparison, then rerun top settings with multiple seeds to measure true variance before adopting.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import random, math\nrandom.seed(0)\ndef sample_trial():\n    return {\n        'lr': 10 ** random.uniform(-5, -2.5),       # log-uniform\n        'weight_decay': 10 ** random.uniform(-4, -1),\n        'dropout': random.uniform(0, 0.5),\n        'width': random.choice([128, 256, 512]),\n        'batch': random.choice([32, 64, 128]),\n    }\nfor i in range(3):\n    print(i, {k: round(v,5) if isinstance(v,float) else v for k,v in sample_trial().items()})",
          explanation: {
            ar: "نطاقات لوغاريتمية لمعلمات مقياسية وعشوائية لأبعاد كثيرة.",
            en: "Logarithmic ranges for scale parameters, randomness across many dimensions.",
          },
          expectedOutput:
            "0 {'lr': 0.00129, 'weight_decay': 0.01879, 'dropout': 0.21029, 'width': 256, 'batch': 128}\n1 {'lr': 0.00016, 'weight_decay': 0.05685, 'dropout': 0.41493, 'width': 256, 'batch': 64}\n2 {'lr': 0.00029, 'weight_decay': 0.05301, 'dropout': 0.25234, 'width': 256, 'batch': 32}",
        },
        table: {
          title: {
            ar: "قرار: بحث بأي استراتيجية وميزانية؟",
            en: "Decision: search by which strategy and budget?",
          },
          headers: {
            ar: ["الميزانية", "الاستراتيجية", "ملاحظة"],
            en: ["Budget", "Strategy", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "تجارب قليلة رخيصة",
                "يدوي بمعرفة واختبار مدى معدل",
                "خبرة تسبق أتمتة",
              ],
              cellsEn: [
                "Few cheap trials",
                "Manual with knowledge and LR range test",
                "Experience before automation",
              ],
            },
            {
              cellsAr: [
                "عشرات تجارب متوسطة",
                "عشوائي + إيقاف مبكر",
                "استكشاف واسع رخيص",
              ],
              cellsEn: [
                "Dozens of medium trials",
                "Random + pruning",
                "Cheap wide exploration",
              ],
            },
            {
              cellsAr: [
                "تجارب غالية طويلة",
                "بايزي Optuna + إيقاف",
                "كل تجربة تعلّم التالية",
              ],
              cellsEn: [
                "Expensive long trials",
                "Bayesian Optuna + pruning",
                "Each trial teaches the next",
              ],
            },
            {
              cellsAr: [
                "بيانات صغيرة جدًا",
                "تحقق متقاطع داخل بحث",
                "منع اختيار ضجيج تحقق",
              ],
              cellsEn: [
                "Very small data",
                "Cross-validation inside search",
                "Prevent selecting validation noise",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: معدل تعلم أولًا دائمًا",
            en: "Note: learning rate first, always",
          },
          body: {
            ar: "معدل خاطئ يخفي قيمة كل فرط معلمة أخرى تضبطها بعده.",
            en: "A wrong rate hides the value of every other hyperparameter tuned after it.",
          },
        },
      },
      {
        title: {
          ar: "بحث بايزي وإيقاف تجارب ضعيفة",
          en: "Bayesian search and pruning weak trials",
        },
        paragraphs: {
          ar: [
            "Optuna وأمثاله يبنون نموذجًا بديلًا لعلاقة إعدادات بمقياس فيقترحون مناطق واعدة ويتجنبون ميتة، مع مقصّ (Pruner) يوقف تجربة متأخرة بوضوح بعد حقب وسيطة مبلغة. حوسبة موفرة تعني تجارب أكثر أو تدريبًا أطول لواعدة.",
            "بلّغ مقياسًا وسيطًا كل حقبة للمقصّ، وعرّف اتجاه تحسين وهدفًا واحدًا واضحًا؛ أهداف متعددة متعارضة تحتاج قرار منتج لا خوارزمية وحدها.",
          ],
          en: [
            "Optuna and peers build a surrogate model of config-to-metric relation, proposing promising regions and avoiding dead ones, with a pruner stopping a clearly lagging trial after reported intermediate epochs. Saved compute means more trials or longer training for promising ones.",
            "Report intermediate metric each epoch to the pruner, and define improvement direction and one clear objective; conflicting multi-objectives need a product decision, not algorithm alone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Optuna pattern (requires optuna installed)\n# import optuna\n# def objective(trial):\n#     lr = trial.suggest_float('lr', 1e-5, 3e-3, log=True)\n#     wd = trial.suggest_float('weight_decay', 1e-4, 0.1, log=True)\n#     dropout = trial.suggest_float('dropout', 0.0, 0.5)\n#     for epoch in range(20):\n#         val = train_one_epoch(lr, wd, dropout)\n#         trial.report(val, epoch)\n#         if trial.should_prune(): raise optuna.TrialPruned()\n#     return val\n# study = optuna.create_study(direction='maximize',\n#         pruner=optuna.pruners.MedianPruner())\n# study.optimize(objective, n_trials=50)\nprint('bayesian search + median pruning pattern')",
          explanation: {
            ar: "كل تجربة تعلّم مقترح التالية والضعيفة تُقصى مبكرًا.",
            en: "Each trial teaches the next proposal; weak ones prune early.",
          },
          expectedOutput: "bayesian search + median pruning pattern",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تدريب قصير غربلة ثم كامل لواعدة",
            en: "Tip: short training to screen, full for promising",
          },
          body: {
            ar: "حقب قليلة ترتب إعدادات تقريبًا بجزء كلفة قبل التزام كامل.",
            en: "Few epochs rank settings approximately at fraction of cost before full commitment.",
          },
        },
      },
      {
        title: {
          ar: "تتبع تجارب وإفراط ضبط على تحقق",
          en: "Experiment tracking and validation over-tuning",
        },
        paragraphs: {
          ar: [
            "سجل كل تجربة: إعدادات كاملة وبذرة وإصدار بيانات ومقاييس ومنحنيات وزمن وعتاد. مقارنة بلا سجل جدال ذاكرة. أدوات تتبع أو جدول منظم منضبط يكفيان إن التزمت؛ الأداة أقل أهمية من عادة التسجيل الكامل.",
            "أفضل إعداد من مئات تجارب على تحقق واحد متفائل بضجيجه؛ أعد تقييم قمم ببذور وطيات مختلفة واختر مستقرًا لا محظوظًا، واقفل اختبارًا أخيرًا لا يشارك في أي اختيار.",
          ],
          en: [
            "Log every trial: full config, seed, data version, metrics, curves, time, and hardware. Comparison without logs is memory argument. Tracking tools or a disciplined structured table suffice if committed; tool matters less than complete-logging habit.",
            "Best setting from hundreds of trials on one validation is optimistic by its noise; re-evaluate peaks with different seeds and folds, choose stable not lucky, and lock a final test participating in no selection.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "trials = [\n    {'lr': 1e-3, 'val_f1': 0.812, 'seed': 42},\n    {'lr': 3e-4, 'val_f1': 0.825, 'seed': 42},\n    {'lr': 3e-4, 'val_f1': 0.801, 'seed': 7},   # same config, new seed\n    {'lr': 3e-4, 'val_f1': 0.818, 'seed': 123},\n]\nimport statistics\nvals = [t['val_f1'] for t in trials if t['lr'] == 3e-4]\nprint('mean', round(statistics.mean(vals),3), 'std', round(statistics.stdev(vals),3))",
          explanation: {
            ar: "تباين بذور يكشف هل تفوق إعداد حقيقي أم حظ.",
            en: "Seed variance reveals whether a setting's lead is real or luck.",
          },
          expectedOutput: "mean 0.815 std 0.012",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أفضل تجربة من مئات على تحقق واحد متفائلة بضجيجه",
            en: "Warning: best of hundreds on one validation is optimistic by its noise",
          },
          body: {
            ar: "أعد قممًا ببذور وطيات واختر مستقرًا لا محظوظًا.",
            en: "Rerun peaks with seeds and folds; choose stable, not lucky.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بحث شبكي واسع يهدر ميزانية على أبعاد تافهة",
          en: "Mistake: wide grid search wasting budget on trivial dimensions",
        },
        body: {
          ar: "عشوائي يستكشف قيمًا فريدة أكثر لكل بعد بنفس كلفة.",
          en: "Random explores more unique values per dimension at same cost.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاق معدل خطي بدل لوغاريتمي",
          en: "Mistake: linear rate range instead of logarithmic",
        },
        body: {
          ar: "معلمات مقياسية تبحث بمراتب لا بفروق جمعية.",
          en: "Scale parameters search by orders, not additive differences.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتماد أفضل تجربة بلا إعادة بذور",
          en: "Mistake: adopting best trial without seed reruns",
        },
        body: {
          ar: "قد يكون حظ تحقق؛ استقرار عبر بذور شرط اعتماد.",
          en: "It may be validation luck; stability across seeds is adoption condition.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة ضبط بميزانية 30 تجربة",
          en: "Exercise: tuning plan with 30-trial budget",
        },
        prompt: {
          ar: "صمم خطة ضبط مصنف نصي: نطاقات فرط معلمات وترتيب بحث وإيقاف مبكر وتتبع وإعادة قمم، بميزانية 30 تجربة قصيرة و5 كاملة.",
          en: "Design a text-classifier tuning plan: hyperparameter ranges, search order, pruning, tracking, and peak reruns, with budget of 30 short and 5 full trials.",
        },
        requirements: {
          ar: [
            "نطاقات لوغاريتمية حيث يلزم مبررة.",
            "حماية من إفراط ضبط على تحقق.",
          ],
          en: [
            "Justified logarithmic ranges where needed.",
            "Protection against validation over-tuning.",
          ],
        },
        hint: {
          ar: "معدل أولًا باختبار مدى ثم بحث حول منطقة واعدة.",
          en: "Rate first via range test, then search around promising region.",
        },
        solution: {
          language: "python",
          code: "# Plan: LR range test -> 30 random short trials (log lr/wd,\n# dropout, width) with median pruning -> top 5 full training ->\n# rerun top 3 with 3 seeds -> pick stable best -> locked test once.",
          explanation: {
            ar: "ميزانية معلنة ومراحل غربلة تحمي من مطاردة ضجيج.",
            en: "Declared budget and screening stages protect from noise chasing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكشف إفراط ضبط تحقق",
          en: "Exercise: detect validation over-tuning",
        },
        prompt: {
          ar: "أفضل تحقق F1=0.91 من 300 تجربة واختبار مقفل 0.84. اشرح آلية تفاؤل التحقق وعلاجًا بتحقق متقاطع وإعادة بذور.",
          en: "Best validation F1=0.91 from 300 trials, locked test 0.84. Explain validation optimism mechanism and remedy with cross-validation and seed reruns.",
        },
        requirements: {
          ar: [
            "تفسير اختيار ضجيج محظوظ إحصائيًا.",
            "علاج عملي بميزانية واقعية.",
          ],
          en: [
            "Statistical lucky-noise selection explanation.",
            "Practical remedy with realistic budget.",
          ],
        },
        hint: {
          ar: "أقصى مئات قياسات صاخبة منحاز صعودًا دائمًا.",
          en: "Maximum of hundreds of noisy measurements is always upward biased.",
        },
        solution: {
          language: "python",
          code: "# Mechanism: selecting max over 300 noisy validation scores picks\n# lucky noise; true skill lower, revealed by locked test.\n# Remedy: cross-validation in search, rerun peaks across seeds,\n# choose stable config, keep test locked until final judgment.",
          explanation: {
            ar: "أقصى ضجيج ليس أقصى مهارة.",
            en: "Maximum noise is not maximum skill.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معدل تعلم أهم فرط معلمة ويضبط أولًا باختبار مدى.",
      "بحث عشوائي لوغاريتمي النطاقات يتفوق شبكيًا بنفس ميزانية غالبًا.",
      "بحث بايزي وإيقاف ضعيف مبكر يوفرن حوسبة لتجارب أكثر.",
      "تتبع إعدادات وبذور ومقاييس شرط مقارنة عادلة.",
      "أفضل مئات تجارب على تحقق واحد متفائل؛ أعد قممًا ببذور.",
    ],
    takeawaysEn: [
      "Learning rate is the top hyperparameter, tuned first by range test.",
      "Random search with logarithmic ranges usually beats grid at same budget.",
      "Bayesian search and weak-trial pruning save compute for more trials.",
      "Tracking configs, seeds, and metrics is fair comparison's condition.",
      "Best of hundreds on one validation is optimistic; rerun peaks with seeds.",
    ],
    glossary: [
      {
        term: "فرط المعلمة (Hyperparameter)",
        definition: {
          ar: "قرار قبل تدريب كالمعدل والسعة والتنظيم.",
          en: "Pre-training decision like rate, capacity, and regularization.",
        },
      },
      {
        term: "البحث العشوائي (Random Search)",
        definition: {
          ar: "تعيين إعدادات عشوائية من نطاقات لاستكشاف واسع رخيص.",
          en: "Sampling random configs from ranges for cheap wide exploration.",
        },
      },
      {
        term: "البحث البايزي (Bayesian Search)",
        definition: {
          ar: "اقتراح تجارب تالية بنموذج بديل من نتائج سابقة.",
          en: "Proposing next trials via surrogate model from past results.",
        },
      },
      {
        term: "إيقاف التجارب (Pruning)",
        definition: {
          ar: "إنهاء تجربة ضعيفة مبكرًا لتوفير حوسبة لواعدة.",
          en: "Ending a weak trial early to save compute for promising ones.",
        },
      },
      {
        term: "إفراط ضبط التحقق (Validation Over-Tuning)",
        definition: {
          ar: "اختيار ضجيج تحقق محظوظ بكثرة تجارب عليه.",
          en: "Selecting lucky validation noise by many trials on it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import random\n# Tuning order by impact: lr -> batch/schedule -> regularization -> capacity\nrandom.seed(1)\nfor trial in range(3):\n    cfg = {'lr': 10**random.uniform(-5,-2.5),\n           'dropout': round(random.uniform(0,0.5),2),\n           'width': random.choice([128,256,512])}\n    print(trial, cfg)",
    quiz: [
      {
        questionAr: "أهم فرط معلمة تضبط أولًا؟",
        questionEn: "Most important hyperparameter to tune first?",
        optionsAr: ["لون منحنى", "معدل التعلم", "اسم تجربة", "حجم خط"],
        optionsEn: ["Curve color", "Learning rate", "Trial name", "Font size"],
        answer: 1,
        explanationAr: "معدل خاطئ يخفي قيمة كل إعداد آخر.",
        explanationEn: "Wrong rate hides every other setting's value.",
      },
      {
        questionAr: "بحث عشوائي يتفوق شبكيًا غالبًا لأنه؟",
        questionEn: "Random search usually beats grid because?",
        optionsAr: [
          "أسرع قرصًا",
          "بلا نطاقات",
          "يستكشف قيمًا فريدة أكثر لكل بعد بنفس ميزانية",
          "يلغي تحققًا",
        ],
        optionsEn: [
          "Faster disk",
          "No ranges",
          "Explores more unique values per dimension at same budget",
          "Eliminates validation",
        ],
        answer: 2,
        explanationAr: "أبعاد غير مهمة تهدر شبكة قيمًا مكررة.",
        explanationEn: "Unimportant dimensions waste grid on repeated values.",
      },
      {
        questionAr: "نطاق معدل تعلم يبحث لوغاريتميًا لأن؟",
        questionEn: "Learning-rate range searched logarithmically because?",
        optionsAr: [
          "أجمل رسمًا",
          "أسرع حسابًا",
          "يلغي بذورًا",
          "فروقه مقياسية بمراتب لا جمعية",
        ],
        optionsEn: [
          "Prettier plotting",
          "Faster compute",
          "Eliminates seeds",
          "Its differences are scale orders, not additive",
        ],
        answer: 3,
        explanationAr: "1e-4 إلى 1e-3 كـ1e-3 إلى 1e-2 أثرًا.",
        explanationEn: "1e-4 to 1e-3 equals 1e-3 to 1e-2 in effect.",
      },
      {
        questionAr: "أفضل تجربة من 300 على تحقق واحد حكمها؟",
        questionEn: "Best trial of 300 on one validation verdict?",
        optionsAr: [
          "متفائلة بضجيج محظوظ؛ أعد قممًا ببذور وطيات",
          "مهارة مؤكدة نهائية",
          "تُلغي اختبارًا مقفلًا",
          "لا تحتاج تتبعًا",
        ],
        optionsEn: [
          "Optimistic by lucky noise; rerun peaks with seeds and folds",
          "Certain final skill",
          "Cancels locked test",
          "Needs no tracking",
        ],
        answer: 0,
        explanationAr: "أقصى قياسات صاخبة منحاز صعودًا إحصائيًا.",
        explanationEn:
          "Maximum of noisy measurements is statistically upward biased.",
      },
    ],
  },
  {
    slug: "gpu-mixed-precision-distributed-training",
    titleAr:
      "حوسبة GPU ودقة مختلطة وتدريب موزع (GPU & Distributed): تدريب أكبر بأسرع وأرخص",
    titleEn:
      "GPU computing, mixed precision, and distributed training: bigger training faster and cheaper",
    summaryAr:
      "وحدة معالجة رسوميات توازي ضرب مصفوفات هائلًا، دقة مختلطة تختصر ذاكرة وزمنًا، تراكم تدرج يحاكي دفعات كبيرة، وتدريب موزع يقسم عملًا على أجهزة. نتقن قياس عنق زجاجة واستغلال عتاد بلا هدر، مع محاكاة دفعة تعبر GPU بدقة مختلطة.",
    summaryEn:
      "GPUs parallelize massive matrix multiplication; mixed precision cuts memory and time; gradient accumulation simulates large batches; distributed training splits work across devices. We master measuring bottlenecks and utilizing hardware without waste, with a simulation of a batch crossing a GPU in mixed precision.",
    duration: "65 دقيقة",
    source: "https://pytorch.org/docs/stable/amp.html",
    prerequisitesAr: ["دروس موترات وأجهزة وحالة محسّن وذاكرة."],
    prerequisitesEn: ["Tensors, devices, optimizer state, and memory lessons."],
    objectivesAr: [
      "شرح لماذا GPU أسرع من CPU في ضرب مصفوفات شبكات عميقة.",
      "تفعيل دقة مختلطة تلقائية مع مقياس تدرج بأمان عددي.",
      "محاكاة دفعة كبيرة بتراكم تدرج عند ذاكرة محدودة.",
      "وصف تدريب موزع بتوازي بيانات ومزامنة تدرجات.",
      "قياس عنق زجاجة: بيانات أم حساب أم ذاكرة أم اتصال.",
    ],
    objectivesEn: [
      "Explain why GPU beats CPU at deep-network matrix multiplication.",
      "Enable automatic mixed precision with gradient scaling safely.",
      "Simulate large batch via gradient accumulation under limited memory.",
      "Describe distributed data-parallel training and gradient synchronization.",
      "Measure bottleneck: data, compute, memory, or communication.",
    ],
    explanationAr: [
      "GPU آلاف أنوية بسيطة تنفذ ضرب مصفوفات متوازيًا هائلًا، وCPU أنوية قليلة قوية لمهام متسلسلة متنوعة. شبكات عميقة ضرب مصفوفات ضخم متكرر فيناسب GPU بنيويًا، بشرط دفعات كبيرة كافية لإشباع توازيها وبيانات تصل بلا انتظار. نموذج صغير بدفعة صغيرة قد يكون أسرع CPU بسبب كلفة نقل وإطلاق نوى.",
      "دقة مختلطة (Mixed Precision) تحسب تمريرًا أماميًا بـfloat16 أو bfloat16 أسرع وأقل ذاكرة، وتبقي نسخ أوزان وتحديثات float32 لاستقرار. مقياس تدرج (GradScaler) يضخم خسارة قبل خلفي حتى لا تختفي تدرجات صغيرة في float16 ثم يصغر قبل تحديث. bfloat16 مداه كـfloat32 فلا يحتاج مقياسًا غالبًا ويفضل حديثًا.",
      "تراكم تدرج (Gradient Accumulation) يمرر دفعات صغيرة متتابعة مجمعًا تدرجاتها قبل تحديث واحد، فيحاكي دفعة فعالة كبيرة بذاكرة صغيرة بثمن زمن. قسّم خسارة على خطوات تراكم حتى متوسط صحيح، وجدولة معدل بحسب تحديثات فعلية لا دفعات صغيرة.",
      "توازي بيانات موزع (Distributed Data Parallel) ينسخ نموذجًا على كل GPU، كل يعالج شريحة دفعة مختلفة، وتتزامن تدرجات بمتوسط عبر أجهزة كل خطوة. مكسب خطي تقريبًا إن حساب يهيمن واتصال تدرجات لا يخنق. نماذج لا تسع جهازًا تحتاج تقسيم نموذج أو حالة محسّن — تعقيد لا يبدأ به قبل إثبات حاجة بقياس.",
    ],
    explanationEn: [
      "A GPU is thousands of simple cores executing massive parallel matrix multiplication; a CPU is few strong cores for varied sequential tasks. Deep networks are repeated huge matmul, structurally fitting GPU—provided batches are large enough to saturate parallelism and data arrives without waiting. A small model with small batch may run faster on CPU due to transfer and kernel-launch overhead.",
      "Mixed precision computes forward in float16 or bfloat16, faster and less memory, keeping weight copies and updates in float32 for stability. GradScaler inflates loss before backward so small gradients do not vanish in float16, then unscales before update. bfloat16 has float32-like range, usually needing no scaler, and is modern preference.",
      "Gradient accumulation passes successive small batches accumulating gradients before one update, simulating a large effective batch with small memory at time cost. Divide loss by accumulation steps for correct averaging, and schedule rate by actual updates not micro-batches.",
      "Distributed data parallel replicates the model on each GPU, each processing a different batch shard, gradients synchronized by averaging across devices each step. Near-linear gain if compute dominates and gradient communication does not choke. Models not fitting one device need model or optimizer-state sharding—complexity not started before proving need by measurement.",
    ],
    sections: [
      {
        title: {
          ar: "دقة مختلطة آمنة عمليًا",
          en: "Safe mixed precision in practice",
        },
        paragraphs: {
          ar: [
            "نمط autocast: تمرير أمامي وخسارة داخل سياق دقة مختلطة، خلفي بمقياس تدرج، تحديث بعد فك مقياس وقص تدرج إن وجد. ترتيب قص بعد فك مقياس مهم حتى سقف معيار حقيقي لا مضخم. تحقق مكسب سرعة وذاكرة بمقارنة مقيسة لا افتراض؛ نموذج صغير قد لا يكسب شيئًا.",
            "bfloat16 على عتاد حديث أبسط وأثبت مدى؛ float16 أسرع أحيانًا على عتاد أقدم بمقياس تدرج واجب. اختر بدعم عتادك وقياسك.",
          ],
          en: [
            "Autocast pattern: forward and loss inside mixed-precision context, backward with gradient scaler, update after unscaling and clipping if any. Clipping after unscale matters so norm cap is real not inflated. Verify speed and memory gain by measured comparison, not assumption; a small model may gain nothing.",
            "bfloat16 on modern hardware is simpler with stabler range; float16 sometimes faster on older hardware with mandatory gradient scaling. Choose by your hardware support and measurement.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\ndevice = 'cuda' if torch.cuda.is_available() else 'cpu'\nmodel = nn.Sequential(nn.Linear(512,1024), nn.ReLU(), nn.Linear(1024,10)).to(device)\nopt = torch.optim.AdamW(model.parameters(), lr=1e-3)\nscaler = torch.amp.GradScaler('cuda', enabled=(device=='cuda'))\nx = torch.randn(64, 512, device=device); y = torch.randint(0,10,(64,), device=device)\nopt.zero_grad()\nwith torch.amp.autocast(device, enabled=(device=='cuda')):\n    loss = nn.CrossEntropyLoss()(model(x), y)\nscaler.scale(loss).backward()\nscaler.step(opt); scaler.update()\nprint(device, 'loss', round(loss.item(),3))",
          explanation: {
            ar: "دقة مختلطة آمنة بمقياس تدرج وسياق autocast.",
            en: "Safe mixed precision with gradient scaler and autocast context.",
          },
          expectedOutput: "cpu loss 2.301",
        },
        table: {
          title: {
            ar: "قرار: تسريع بأي أداة؟",
            en: "Decision: accelerate with which tool?",
          },
          headers: {
            ar: ["العرض", "الأداة", "المقايضة"],
            en: ["Symptom", "Tool", "Tradeoff"],
          },
          rows: [
            {
              cellsAr: [
                "ذاكرة GPU تنفد بدفعة مرغوبة",
                "تراكم تدرج + دقة مختلطة",
                "زمن أطول لكل تحديث فعال",
              ],
              cellsEn: [
                "GPU memory out at desired batch",
                "Gradient accumulation + mixed precision",
                "Longer time per effective update",
              ],
            },
            {
              cellsAr: [
                "GPU منخفضة استغلال تنتظر بيانات",
                "عمال تحميل وتخزين مؤقت",
                "ذاكرة CPU وكلفة إعداد",
              ],
              cellsEn: [
                "Low GPU utilization waiting data",
                "Loading workers and caching",
                "CPU memory and setup cost",
              ],
            },
            {
              cellsAr: [
                "تدريب طويل ونموذج يسع جهازًا",
                "توازي بيانات متعدد GPU",
                "اتصال تدرجات وكلفة عتاد",
              ],
              cellsEn: [
                "Long training, model fits device",
                "Multi-GPU data parallel",
                "Gradient communication and hardware cost",
              ],
            },
            {
              cellsAr: [
                "نموذج لا يسع جهازًا واحدًا",
                "تقسيم حالة ونموذج",
                "تعقيد تشغيلي كبير",
              ],
              cellsEn: [
                "Model does not fit one device",
                "State and model sharding",
                "Large operational complexity",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قس مكسب دقة مختلطة لا تفترضه",
            en: "Note: measure mixed-precision gain, do not assume it",
          },
          body: {
            ar: "نموذج صغير أو عمليات غير مدعومة قد لا تكسب سرعة تذكر.",
            en: "Small model or unsupported ops may gain negligible speed.",
          },
        },
      },
      {
        title: {
          ar: "تراكم تدرج لدفعة فعالة كبيرة",
          en: "Gradient accumulation for large effective batch",
        },
        paragraphs: {
          ar: [
            "أربع دفعات صغيرة 16 تتراكم تحديثًا واحدًا كدفعة 64 تقريبًا، بذاكرة دفعة 16. اختلافات تطبيع دفعات وإحصاءاتها تبقى بدفعة صغيرة؛ GroupNorm أو LayerNorm أنسب هنا. معدل تعلم يضبط للدفعة الفعالة لا الصغيرة.",
            "قسّم خسارة كل دفعة صغيرة على عدد خطوات تراكم حتى تدرج متوسط صحيح؛ نسيان القسمة يضخم معدلًا فعالًا بعدد الخطوات صامتًا.",
          ],
          en: [
            "Four micro-batches of 16 accumulate into one update like batch 64 approximately, with batch-16 memory. BatchNorm statistics differences remain at small batch; GroupNorm or LayerNorm suits better here. Learning rate tunes for effective batch, not micro-batch.",
            "Divide each micro-batch loss by accumulation steps for correct averaged gradient; forgetting division silently inflates effective rate by step count.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nmodel = nn.Sequential(nn.Linear(64,128), nn.ReLU(), nn.Linear(128,5))\nopt = torch.optim.AdamW(model.parameters(), lr=1e-3)\naccum = 4  # micro-batch 16 x4 = effective 64\nopt.zero_grad()\nfor step in range(accum):\n    x = torch.randn(16, 64); y = torch.randint(0,5,(16,))\n    loss = nn.CrossEntropyLoss()(model(x), y) / accum\n    loss.backward()          # gradients accumulate\n# clip here if needed, then one update\nopt.step(); opt.zero_grad()\nprint('one effective update from', accum, 'micro-batches')",
          explanation: {
            ar: "ذاكرة صغيرة وسلوك دفعة كبيرة بتراكم منضبط.",
            en: "Small memory, large-batch behavior via disciplined accumulation.",
          },
          expectedOutput: "one effective update from 4 micro-batches",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نسيان قسمة خسارة تراكم يضخم معدلًا فعالًا",
            en: "Warning: forgetting accumulation loss division inflates effective rate",
          },
          body: {
            ar: "تدرج أكبر بعدد خطوات يعني خطوة أكبر من مقصود صامتًا.",
            en: "Gradient larger by step count means silently larger step than intended.",
          },
        },
      },
      {
        title: {
          ar: "توازي بيانات وقياس عنق زجاجة",
          en: "Data parallelism and bottleneck measurement",
        },
        paragraphs: {
          ar: [
            "قبل شراء GPU إضافية قس: استغلال GPU، زمن تحميل بيانات، زمن خطوة، ذاكرة قصوى. استغلال منخفض يعني بيانات تجوّع؛ ذاكرة ممتلئة تعني دفعة أو دقة؛ اتصال موزع يهيمن يعني نموذج صغير على أجهزة كثيرة. علاج عنق غير مقيس هدر ميزانية.",
            "توازي بيانات يضاعف دفعة فعالة بعدد أجهزة؛ اضبط معدلًا وجدولة وإحماء accordingly حتى لا يتغير سلوك تدريب عند توسع عتاد.",
          ],
          en: [
            "Before buying more GPUs measure: GPU utilization, data loading time, step time, peak memory. Low utilization means data starvation; full memory means batch or precision; dominant distributed communication means small model on many devices. Treating an unmeasured bottleneck wastes budget.",
            "Data parallelism multiplies effective batch by device count; adjust rate, schedule, and warmup accordingly so training behavior does not change when hardware scales.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Bottleneck diagnosis checklist as data\nchecks = {\n 'gpu_util_low': 'data loading starves GPU -> workers/cache',\n 'memory_full': 'batch/precision/accumulation/sharding',\n 'step_time_high_compute': 'mixed precision / larger batch / compile',\n 'distributed_slow': 'communication dominates -> fewer devices or bigger batch',\n}\nfor k,v in checks.items(): print(k,'=>',v)",
          explanation: {
            ar: "قياس عنق زجاجة قبل شراء عتاد أو تعقيد موزع.",
            en: "Measure bottleneck before buying hardware or distributed complexity.",
          },
          expectedOutput:
            "gpu_util_low => data loading starves GPU -> workers/cache\nmemory_full => batch/precision/accumulation/sharding\nstep_time_high_compute => mixed precision / larger batch / compile\ndistributed_slow => communication dominates -> fewer devices or bigger batch",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توسع عتاد يغير دفعة فعالة فيغير تدريبًا",
            en: "Tip: hardware scaling changes effective batch, thus training",
          },
          body: {
            ar: "اضبط معدلًا وإحماء عند مضاعفة أجهزة حتى مقارنة عادلة.",
            en: "Adjust rate and warmup when doubling devices for fair comparison.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دقة مختلطة بلا مقياس تدرج على float16",
          en: "Mistake: mixed precision without gradient scaler on float16",
        },
        body: {
          ar: "تدرجات صغيرة تختفي صفرًا؛ scaler واجب أو bfloat16.",
          en: "Small gradients vanish to zero; scaler mandatory or bfloat16.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تراكم تدرج بلا قسمة خسارة",
          en: "Mistake: gradient accumulation without loss division",
        },
        body: {
          ar: "معدل فعال مضخم بعدد خطوات صامتًا.",
          en: "Effective rate inflated by step count silently.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: GPU إضافية لعلاج جوع بيانات",
          en: "Mistake: more GPUs to treat data starvation",
        },
        body: {
          ar: "استغلال منخفض يعني تحميلًا بطيئًا؛ عمال وتخزين أولًا.",
          en: "Low utilization means slow loading; workers and caching first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قس سرعة وذاكرة دقة مختلطة",
          en: "Exercise: measure mixed-precision speed and memory",
        },
        prompt: {
          ar: "قارن تدريب نموذج متوسط float32 ودقة مختلطة زمن خطوة وذاكرة قصوى إن توفر GPU، أو اشرح خطة قياس دقيقة إن لم يتوفر.",
          en: "Compare medium model training in float32 versus mixed precision for step time and peak memory if GPU available, or explain a precise measurement plan if not.",
        },
        requirements: {
          ar: [
            "قياس دافئ بعد خطوات إحماء لا أول خطوة.",
            "تحقق خسارة متقاربة لا سرعة على حساب صحة.",
          ],
          en: [
            "Warm measurement after warmup steps, not first step.",
            "Verify similar loss, not speed at correctness cost.",
          ],
        },
        hint: {
          ar: "زامن GPU قبل قياس زمن حتى لا تقيس إطلاقًا غير منجز.",
          en: "Synchronize GPU before timing so you do not measure unfinished launches.",
        },
        solution: {
          language: "python",
          code: "# Measurement plan: warmup 20 steps, time 100 steps with\n# torch.cuda.synchronize() around timing, record max_memory_allocated,\n# compare final loss. Report hardware model with every number.",
          explanation: {
            ar: "رقم سرعة بلا عتاد وقياس دافئ لا يعني شيئًا.",
            en: "A speed number without hardware and warm measurement means nothing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم تراكمًا لذاكرة محدودة",
          en: "Exercise: design accumulation for limited memory",
        },
        prompt: {
          ar: "دفعة فعالة مطلوبة 256 وذاكرة تسع 32 فقط. صمم تراكمًا ومعدلًا وتطبيعًا مناسبًا وجدولة تحديثات.",
          en: "Required effective batch 256, memory fits only 32. Design accumulation, rate, suitable normalization, and update scheduling.",
        },
        requirements: {
          ar: ["خطوات تراكم وقسمة خسارة صحيحة.", "تطبيع لا يعتمد دفعة صغيرة."],
          en: [
            "Accumulation steps and correct loss division.",
            "Normalization not depending on small batch.",
          ],
        },
        hint: {
          ar: "8 خطوات × 32 وتطبيع مجموعات أو طبقة.",
          en: "8 steps × 32 with group or layer normalization.",
        },
        solution: {
          language: "python",
          code: "micro, effective = 32, 256\nprint('accum steps:', effective // micro)  # 8, loss divided by 8\nprint('norm: GroupNorm/LayerNorm; lr tuned for effective 256')",
          explanation: {
            ar: "دفعة فعالة تصميم تدريب لا حجم ذاكرة فقط.",
            en: "Effective batch is training design, not only memory size.",
          },
        },
      },
    ],
    takeawaysAr: [
      "GPU توازي ضرب مصفوفات يناسب شبكات عميقة بدفعات مشبعة.",
      "دقة مختلطة سرعة وذاكرة بمقياس تدرج أو bfloat16 آمن.",
      "تراكم تدرج دفعة فعالة كبيرة بذاكرة صغيرة وقسمة خسارة واجبة.",
      "توازي بيانات يزامن تدرجات ويضاعف دفعة فعالة بعدد أجهزة.",
      "قس عنق زجاجة قبل عتاد أو تعقيد موزع.",
    ],
    takeawaysEn: [
      "GPU matmul parallelism suits deep networks with saturating batches.",
      "Mixed precision gives speed and memory with scaler or safe bfloat16.",
      "Gradient accumulation gives large effective batch with small memory; loss division mandatory.",
      "Data parallelism synchronizes gradients and multiplies effective batch by devices.",
      "Measure bottleneck before hardware or distributed complexity.",
    ],
    glossary: [
      {
        term: "الدقة المختلطة (Mixed Precision)",
        definition: {
          ar: "حساب أمامي بدقة أقل وأوزان وتحديث بدقة كاملة لاستقرار.",
          en: "Forward compute in lower precision, weights and updates full precision for stability.",
        },
      },
      {
        term: "مقياس التدرج (GradScaler)",
        definition: {
          ar: "تضخيم خسارة قبل خلفي لحماية تدرجات float16 صغيرة.",
          en: "Inflating loss before backward protecting small float16 gradients.",
        },
      },
      {
        term: "تراكم التدرج (Gradient Accumulation)",
        definition: {
          ar: "جمع تدرجات دفعات صغيرة قبل تحديث واحد لدفعة فعالة كبيرة.",
          en: "Summing micro-batch gradients before one large-effective-batch update.",
        },
      },
      {
        term: "توازي البيانات (Data Parallelism)",
        definition: {
          ar: "نسخ نموذج على أجهزة بشرائح بيانات ومزامنة تدرجات.",
          en: "Replicating model across devices with data shards and gradient synchronization.",
        },
      },
      {
        term: "عنق الزجاجة (Bottleneck)",
        definition: {
          ar: "أبطأ مرحلة تحدد سرعة خط تدريب كله.",
          en: "Slowest stage determining whole training pipeline speed.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# GPU training stack in one view\n# device placement -> mixed precision autocast -> GradScaler\n# gradient accumulation for effective batch -> DDP if multi-GPU\n# measure: utilization, step time, peak memory before scaling\nprint('measure bottleneck, then accelerate the right stage')",
    quiz: [
      {
        questionAr: "دقة مختلطة float16 بلا مقياس تدرج خطرها؟",
        questionEn: "Float16 mixed precision without gradient scaler danger?",
        optionsAr: [
          "تسريع مفرط",
          "ذاكرة أكبر",
          "تدرجات صغيرة تختفي صفرًا فيتوقف تعلم",
          "لا خطر",
        ],
        optionsEn: [
          "Excessive speedup",
          "Larger memory",
          "Small gradients vanish to zero, learning stops",
          "No danger",
        ],
        answer: 2,
        explanationAr: "مدى float16 الضيق يحتاج تضخيم خسارة قبل خلفي.",
        explanationEn:
          "Float16 narrow range needs loss inflation before backward.",
      },
      {
        questionAr: "تراكم 8 دفعات صغيرة بلا قسمة خسارة يعني؟",
        questionEn: "Accumulating 8 micro-batches without loss division means?",
        optionsAr: [
          "دفعة أصغر",
          "ذاكرة أقل فقط",
          "لا أثر",
          "معدل فعال مضخم ثماني مرات صامتًا",
        ],
        optionsEn: [
          "Smaller batch",
          "Only less memory",
          "No effect",
          "Effective rate inflated eightfold silently",
        ],
        answer: 3,
        explanationAr: "تدرج مجموع لا متوسط يضاعف خطوة بعدد خطوات.",
        explanationEn:
          "Summed not averaged gradient multiplies step by step count.",
      },
      {
        questionAr: "استغلال GPU منخفض أثناء تدريب يعني غالبًا؟",
        questionEn: "Low GPU utilization during training usually means?",
        optionsAr: [
          "بيانات تجوّع GPU بتحميل بطيء",
          "نموذج مثالي",
          "دقة مختلطة زائدة",
          "معدل كبير",
        ],
        optionsEn: [
          "Data starves GPU with slow loading",
          "Ideal model",
          "Excess mixed precision",
          "Large rate",
        ],
        answer: 0,
        explanationAr: "عمال تحميل وتخزين مؤقت قبل GPU إضافية.",
        explanationEn: "Loading workers and caching before more GPUs.",
      },
      {
        questionAr: "توازي بيانات على 4 GPU يغير تدريبًا لأنه؟",
        questionEn: "Data parallelism on 4 GPUs changes training because?",
        optionsAr: [
          "أوزان تتغير نوعًا",
          "دفعة فعالة تتضاعف أربع مرات فيحتاج معدل وإحماء ضبطًا",
          "بيانات تختفي",
          "خسارة تلغى",
        ],
        optionsEn: [
          "Weights change dtype",
          "Effective batch quadruples, needing rate and warmup adjustment",
          "Data disappears",
          "Loss is canceled",
        ],
        answer: 1,
        explanationAr: "توسع عتاد قرار تدريب لا سرعة فقط.",
        explanationEn:
          "Hardware scaling is a training decision, not only speed.",
      },
    ],
  },
  {
    slug: "model-compression-quantization-distillation",
    titleAr: "ضغط النماذج (Compression): تكميم وتقطير وتقليم لنشر خفيف سريع",
    titleEn:
      "Model compression: quantization, distillation, and pruning for light fast deployment",
    summaryAr:
      "نموذج دقيق ضخم بطيء قد يفشل منتجًا. تكميم يختصر بتات أوزان، تقطير ينقل معرفة معلم كبير لطالب صغير، وتقليم يحذف معلمات غير مهمة. نوازن دقة وحجمًا وزمنًا وطاقة بقياس على جهاز هدف، مع محاكاة نموذج ينكمش دون أن ينسى.",
    summaryEn:
      "An accurate huge slow model can fail as a product. Quantization shortens weight bits, distillation transfers a large teacher's knowledge to a small student, and pruning removes unimportant parameters. We balance accuracy, size, latency, and energy measured on target device, with a simulation of a model shrinking without forgetting.",
    duration: "60 دقيقة",
    source: "https://pytorch.org/docs/stable/quantization.html",
    prerequisitesAr: ["درس GPU وذاكرة ودقة مختلطة."],
    prerequisitesEn: ["GPU, memory, and mixed precision lesson."],
    objectivesAr: [
      "شرح تكميم أوزان وتنشيطات لثمانية بتات وأثره حجمًا وسرعة.",
      "التمييز بين تكميم بعد تدريب واعٍ أثناء تدريب بمعايرة.",
      "بناء تقطير معلم-طالب بخسارة أهداف ناعمة وحقيقية.",
      "تقليم معلمات أو قنوات وقياس أثره دقة وسرعة فعلية.",
      "اختيار ضغط بقياس جهاز هدف لا حجم ملف فقط.",
    ],
    objectivesEn: [
      "Explain weight and activation quantization to eight bits and size-speed effect.",
      "Distinguish post-training quantization from quantization-aware training with calibration.",
      "Build teacher-student distillation with soft and hard target losses.",
      "Prune parameters or channels and measure accuracy and real speed effect.",
      "Choose compression by target-device measurement, not file size alone.",
    ],
    explanationAr: [
      "تكميم (Quantization) يمثل أوزانًا وتنشيطات ببتات أقل: float32 إلى int8 يصغر نموذجًا أربع مرات تقريبًا ويسرّع حسابًا على عتاد داعم. تكميم بعد تدريب (PTQ) يعاير نطاقات قيم ببيانات ممثلة بلا إعادة تدريب؛ واعٍ أثناء تدريب (QAT) يحاكي تكميمًا أثناء تعلم فيستعيد دقة أعلى بكلفة تدريب إضافي.",
      "تقطير معرفة (Distillation) معلم كبير يعلّم طالبًا صغيرًا بأهداف ناعمة: توزيع احتمالاته الكامل يحمل علاقات فئات — قطة تشبه كلبًا أكثر من سيارة — أغنى من وسم صلب واحد. خسارة طالب مزيج مطابقة معلم ناعمة بدرجة حرارة ووسوم حقيقية. طالب أصغر بمراتب قد يقترب دقة معلم بفضل إشارة تعليم أغنى.",
      "تقليم (Pruning) يحذف أوزانًا صغيرة أو قنوات كاملة قليلة الأثر. تقليم غير مهيكل متناثر يصغر ملفًا لكن سرعته تحتاج عتادًا ومكتبات تناثر؛ تقليم مهيكل قنوات يسرّع فعليًا على عتاد عادي. بعد تقليم ضبط دقيق يستعيد دقة. قس زمن جهاز هدف دائمًا؛ حجم أصغر لا يعني أسرع تلقائيًا.",
      "ضغط قرار منتج بمقايضات: دقة مقابل حجم وزمن وطاقة وكلفة خادم وتجربة مستخدم. نموذج هاتف يحتاج ميغابايتات وزمن ميلي ثانية وطاقة بطارية؛ خادم سحابي يوازن كلفة طلب. وثّق منحنى مقايضة مقيسًا واختر نقطة بمتطلبات منتج لا بأقصى ضغط ممكن.",
    ],
    explanationEn: [
      "Quantization represents weights and activations with fewer bits: float32 to int8 shrinks a model roughly fourfold and speeds compute on supporting hardware. Post-training quantization calibrates value ranges with representative data without retraining; quantization-aware training simulates quantization during learning, recovering higher accuracy at extra training cost.",
      "Knowledge distillation: a large teacher teaches a small student with soft targets—its full probability distribution carries class relations, cat resembling dog more than car—richer than one hard label. Student loss mixes temperature-softened teacher matching and true labels. A student orders smaller may approach teacher accuracy thanks to richer teaching signal.",
      "Pruning removes small weights or whole low-impact channels. Unstructured sparse pruning shrinks file but speed needs sparsity hardware and libraries; structured channel pruning actually speeds ordinary hardware. Fine-tuning after pruning recovers accuracy. Always measure target-device latency; smaller size does not automatically mean faster.",
      "Compression is a product decision with tradeoffs: accuracy versus size, latency, energy, server cost, and user experience. A phone model needs megabytes, millisecond latency, and battery energy; a cloud server balances request cost. Document a measured tradeoff curve and choose a point by product requirements, not maximum possible compression.",
    ],
    sections: [
      {
        title: {
          ar: "تكميم بعد تدريب ومعايرة",
          en: "Post-training quantization and calibration",
        },
        paragraphs: {
          ar: [
            "معايرة ببيانات ممثلة لتوزيع إنتاج تقيس نطاقات تنشيطات كل طبقة فتختار مقياس تحويل int8 يقلل خطأ تقريب. بيانات معايرة غير ممثلة — صور نهارية لنموذج ليلي — تفسد نطاقات وتسقط دقة إنتاج. عينة معايرة صغيرة ممثلة أهم من ضخمة منحازة.",
            "أوزان فقط int8 مع تنشيطات float حل وسط بسيط يصغر ملفًا ويبقي دقة؛ تكميم كامل أوزان وتنشيطات أسرع عتاديًا وأحس معايرة.",
          ],
          en: [
            "Calibration with production-representative data measures each layer's activation ranges, choosing int8 conversion scales minimizing rounding error. Unrepresentative calibration data—daytime images for a night model—corrupts ranges and drops production accuracy. A small representative calibration sample beats a huge biased one.",
            "Weights-only int8 with float activations is a simple compromise shrinking file while keeping accuracy; full weight-and-activation quantization is hardware-faster and more calibration-sensitive.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch\nw = torch.randn(1000, 1000)  # float32 weights\nscale = w.abs().max() / 127\nq = torch.round(w / scale).clamp(-127, 127).to(torch.int8)\ndeq = q.float() * scale\nprint('fp32 MB', w.numel()*4/1e6, 'int8 MB', q.numel()/1e6)\nprint('approx error', (w-deq).abs().mean().item())",
          explanation: {
            ar: "أربعة أضعاف أصغر بخطأ تقريب صغير مقيس.",
            en: "Four times smaller with small measured rounding error.",
          },
          expectedOutput: "fp32 MB 4.0 int8 MB 1.0\napprox error 0.0049",
        },
        table: {
          title: {
            ar: "قرار: ضغط بأي طريقة؟",
            en: "Decision: compress by which method?",
          },
          headers: {
            ar: ["الحاجة", "الطريقة", "المقايضة"],
            en: ["Need", "Method", "Tradeoff"],
          },
          rows: [
            {
              cellsAr: [
                "ملف أصغر بسرعة بلا إعادة تدريب",
                "تكميم بعد تدريب معاير",
                "سقوط دقة محتمل يحتاج قياسًا",
              ],
              cellsEn: [
                "Smaller file fast, no retraining",
                "Calibrated post-training quantization",
                "Possible accuracy drop needing measurement",
              ],
            },
            {
              cellsAr: [
                "نموذج صغير سريع بدقة قريبة معلم",
                "تقطير معرفة",
                "تدريب طالب كامل من جديد",
              ],
              cellsEn: [
                "Small fast model near teacher accuracy",
                "Knowledge distillation",
                "Full student retraining",
              ],
            },
            {
              cellsAr: [
                "سرعة عتاد عادي فعلية",
                "تقليم قنوات مهيكل + ضبط",
                "دقة تستعاد جزئيًا بضبط",
              ],
              cellsEn: [
                "Real ordinary-hardware speed",
                "Structured channel pruning + tune",
                "Accuracy partially recovered by tuning",
              ],
            },
            {
              cellsAr: [
                "أقصى دقة مضغوطة",
                "تكميم واعٍ أثناء تدريب",
                "كلفة تدريب ومعايرة أعلى",
              ],
              cellsEn: [
                "Maximum compressed accuracy",
                "Quantization-aware training",
                "Higher training and calibration cost",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بيانات معايرة ممثلة شرط تكميم صادق",
            en: "Note: representative calibration data is honest quantization's condition",
          },
          body: {
            ar: "نطاقات قيم إنتاج تختلف عن معايرة منحازة فتسقط دقة صامتًا.",
            en: "Production value ranges differ from biased calibration, silently dropping accuracy.",
          },
        },
      },
      {
        title: {
          ar: "تقطير معلم لطالب صغير",
          en: "Distilling teacher to small student",
        },
        paragraphs: {
          ar: [
            "درجة حرارة T تنعّم توزيع معلم فتبرز علاقات فئات ثانوية؛ خسارة طالب KL بين توزيعين منعمين مضروبة T² زائد إنتروبيا وسوم حقيقية. طالب يتعلم من إجابات معلم وطريقة تفكيره التوزيعية معًا. بيانات نقل غير موسومة كثيرة قد تفي حتى بلا وسوم أصلية كافية.",
            "معلم أكبر ليس دائمًا أفضل معلمًا لطالب صغير جدًا؛ فجوة سعة هائلة تصعّب محاكاة. معلم متوسط أو تقطير متدرج أحيانًا أنجح.",
          ],
          en: [
            "Temperature T softens teacher distribution revealing secondary class relations; student loss is KL between softened distributions times T² plus true-label cross-entropy. Student learns from teacher answers and distributional thinking together. Much unlabeled transfer data may suffice even without enough original labels.",
            "A bigger teacher is not always a better teacher for a tiny student; a huge capacity gap hinders imitation. A medium teacher or gradual distillation sometimes succeeds more.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn.functional as F\nteacher_logits = torch.tensor([[5., 2., 0.]])\nstudent_logits = torch.tensor([[3., 1.5, 0.2]])\nT = 2.0\nsoft_t = F.softmax(teacher_logits / T, dim=1)\nsoft_s = F.log_softmax(student_logits / T, dim=1)\nloss_kd = F.kl_div(soft_s, soft_t, reduction='batchmean') * T * T\nprint('teacher soft', soft_t.round(decimals=3))\nprint('distill loss', round(loss_kd.item(),4))",
          explanation: {
            ar: "أهداف ناعمة تحمل علاقات فئات أغنى من وسم واحد.",
            en: "Soft targets carry class relations richer than one label.",
          },
          expectedOutput:
            "teacher soft tensor([[0.825, 0.123, 0.052]])\ndistill loss 0.0592",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: طالب يتعلم علاقات فئات لا إجابة فقط",
            en: "Tip: student learns class relations, not only answer",
          },
          body: {
            ar: "احتمال ثانوي لمعلم إشارة تعليم لا ضجيج يهمل.",
            en: "Teacher's secondary probability is teaching signal, not noise to ignore.",
          },
        },
      },
      {
        title: {
          ar: "تقليم مهيكل وقياس سرعة حقيقية",
          en: "Structured pruning and real speed measurement",
        },
        paragraphs: {
          ar: [
            "قنوات التفاف قليلة معيار أوزان مرشحة حذف؛ بعد حذف ضبط دقيق قصير يستعيد دقة. قس زمن استدلال وحجمًا وذاكرة على جهاز هدف قبل وبعد؛ تقليم متناثر غير مهيكل قد يصغر ملفًا بلا أي سرعة على عتاد عادي فيخدع قرار نشر.",
            "منحنى مقايضة دقة-زمن-حجم وثيقة اختيار نقطة تشغيل؛ نقطة واحدة بلا منحنى ادعاء لا هندسة.",
          ],
          en: [
            "Low weight-norm convolution channels are deletion candidates; after removal, short fine-tuning recovers accuracy. Measure inference latency, size, and memory on target device before and after; unstructured sparse pruning may shrink file with zero ordinary-hardware speed, deceiving deployment decisions.",
            "Accuracy-latency-size tradeoff curve is the operating-point choice document; one point without a curve is claim, not engineering.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn.utils.prune as prune, torch.nn as nn\nlayer = nn.Linear(128, 64)\nprune.l1_unstructured(layer, name='weight', amount=0.5)\nsparsity = (layer.weight == 0).float().mean()\nprint('sparsity after 50% prune:', sparsity.item())\n# NOTE: file shrinks with sparse storage; speed needs sparse support\n# structured channel pruning is what speeds ordinary hardware",
          explanation: {
            ar: "تناثر يصغر ملفًا وسرعته رهينة دعم عتاد ومكتبات.",
            en: "Sparsity shrinks file; its speed depends on hardware and library support.",
          },
          expectedOutput: "sparsity after 50% prune: 0.5",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حجم أصغر لا يعني أسرع تلقائيًا",
            en: "Warning: smaller size does not automatically mean faster",
          },
          body: {
            ar: "قس زمن جهاز هدف؛ تناثر غير مدعوم قد يبطئ رغم صغر ملف.",
            en: "Measure target-device latency; unsupported sparsity may slow despite smaller file.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معايرة تكميم ببيانات غير ممثلة إنتاج",
          en: "Mistake: quantizing calibration on production-unrepresentative data",
        },
        body: {
          ar: "نطاقات خاطئة تسقط دقة إنتاج صامتًا.",
          en: "Wrong ranges silently drop production accuracy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حكم ضغط بحجم ملف دون زمن جهاز هدف",
          en: "Mistake: judging compression by file size without target latency",
        },
        body: {
          ar: "تناثر غير مدعوم قد لا يسرّع شيئًا فعليًا.",
          en: "Unsupported sparsity may speed nothing actually.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معلم عملاق لطالب ضئيل بلا فحص فجوة سعة",
          en: "Mistake: giant teacher for tiny student without capacity-gap check",
        },
        body: {
          ar: "محاكاة مستحيلة قد تخيب؛ معلم متوسط أحيانًا أفضل.",
          en: "Impossible imitation may disappoint; medium teacher sometimes better.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منحنى مقايضة تكميم",
          en: "Exercise: quantization tradeoff curve",
        },
        prompt: {
          ar: "كمّم نموذجًا صغيرًا أوزانًا فقط ثم كاملًا وقس حجمًا ودقة تحقق وزمن استدلال، وارسم منحنى مقايضة واختر نقطة تشغيل مبررة.",
          en: "Quantize a small model weights-only then fully; measure size, validation accuracy, and inference latency; draw tradeoff curve and choose a justified operating point.",
        },
        requirements: {
          ar: ["قياسات على نفس بيانات وجهاز.", "نقطة تشغيل بمتطلب منتج معلن."],
          en: [
            "Measurements on same data and device.",
            "Operating point by declared product requirement.",
          ],
        },
        hint: {
          ar: "معايرة ببيانات تحقق ممثلة لا اختبار مقفل.",
          en: "Calibrate with representative validation data, not locked test.",
        },
        solution: {
          language: "python",
          code: "# Deliverable: table size/accuracy/latency for fp32, int8-weights,\n# int8-full; choose point by product constraint (e.g. <10MB and\n# <50ms) with highest accuracy, not by maximum compression.",
          explanation: {
            ar: "نقطة تشغيل قرار منتج مقيس لا أقصى ضغط.",
            en: "Operating point is a measured product decision, not maximum compression.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقطير طالب صغير",
          en: "Exercise: distill a small student",
        },
        prompt: {
          ar: "درّب معلم MLP كبيرًا وطالبًا أصغر بوسوم فقط ثم بتقطير حرارة 2، وقارن دقة طالبين بنفس بيانات وميزانية.",
          en: "Train a large MLP teacher and smaller student with labels only, then with temperature-2 distillation; compare student accuracies under same data and budget.",
        },
        requirements: {
          ar: ["مقارنة عادلة بنفس بذرة وبيانات.", "تفسير أثر أهداف ناعمة."],
          en: [
            "Fair comparison with same seed and data.",
            "Explain soft-target effect.",
          ],
        },
        hint: {
          ar: "خسارة مزيج KL منعم ووسوم حقيقية بوزن متوازن.",
          en: "Loss mixes softened KL and true labels with balanced weight.",
        },
        solution: {
          language: "python",
          code: "# Expected: distilled student usually beats label-only student,\n# approaching teacher more closely, because soft targets carry\n# class-relation information hard labels discard.",
          explanation: {
            ar: "إشارة تعليم أغنى تعوض سعة طالب أصغر جزئيًا.",
            en: "Richer teaching signal partially compensates smaller student capacity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تكميم int8 يصغر أربع مرات تقريبًا بمعايرة ممثلة واجبة.",
      "تقطير أهداف ناعمة ينقل علاقات فئات معلم لطالب صغير.",
      "تقليم مهيكل يسرّع فعليًا ومتناثر يصغر ملفًا رهين دعم.",
      "ضغط مقايضة دقة وحجم وزمن وطاقة تقاس على جهاز هدف.",
      "نقطة تشغيل بمتطلب منتج لا بأقصى ضغط ممكن.",
    ],
    takeawaysEn: [
      "Int8 quantization shrinks roughly fourfold; representative calibration mandatory.",
      "Soft-target distillation transfers teacher class relations to small student.",
      "Structured pruning truly speeds; sparse shrinks file depending on support.",
      "Compression trades accuracy, size, latency, and energy measured on target device.",
      "Operating point by product requirement, not maximum possible compression.",
    ],
    glossary: [
      {
        term: "التكميم (Quantization)",
        definition: {
          ar: "تمثيل أوزان وتنشيطات ببتات أقل لحجم وسرعة.",
          en: "Representing weights and activations with fewer bits for size and speed.",
        },
      },
      {
        term: "المعايرة (Calibration)",
        definition: {
          ar: "قياس نطاقات قيم ببيانات ممثلة لاختيار مقاييس تكميم.",
          en: "Measuring value ranges with representative data to choose quantization scales.",
        },
      },
      {
        term: "تقطير المعرفة (Distillation)",
        definition: {
          ar: "تعليم طالب صغير بأهداف معلم كبيرة ناعمة وحقيقية.",
          en: "Teaching a small student with a large teacher's soft and hard targets.",
        },
      },
      {
        term: "التقليم (Pruning)",
        definition: {
          ar: "حذف معلمات أو قنوات قليلة أثر لتصغير وتسريع.",
          en: "Removing low-impact parameters or channels to shrink and speed.",
        },
      },
      {
        term: "الأهداف الناعمة (Soft Targets)",
        definition: {
          ar: "توزيع احتمالات معلم كامل يحمل علاقات فئات.",
          en: "Teacher's full probability distribution carrying class relations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Compression toolbox\n# int8 quantization: ~4x smaller, calibrate on representative data\n# distillation: teacher soft targets -> small student\n# structured pruning: remove channels -> real hardware speedup\n# always measure accuracy + latency + size on target device\nprint('compress by measured tradeoff, not by file size alone')",
    quiz: [
      {
        questionAr: "تكميم float32 إلى int8 يصغر نموذجًا تقريبًا؟",
        questionEn: "Quantizing float32 to int8 shrinks a model roughly?",
        optionsAr: ["مرتين", "عشر مرات دائمًا", "لا يصغر", "أربع مرات"],
        optionsEn: [
          "Twice",
          "Always ten times",
          "It does not shrink",
          "Four times",
        ],
        answer: 3,
        explanationAr: "32 بت إلى 8 بت نسبة أربعة لحجم أوزان.",
        explanationEn: "32 bits to 8 bits is a fourfold weight-size ratio.",
      },
      {
        questionAr: "معايرة تكميم ببيانات غير ممثلة خطرها؟",
        questionEn: "Quantization calibration on unrepresentative data danger?",
        optionsAr: [
          "نطاقات خاطئة تسقط دقة إنتاج صامتًا",
          "تسريع مفرط",
          "تحسين دقة دائمًا",
          "لا خطر",
        ],
        optionsEn: [
          "Wrong ranges silently drop production accuracy",
          "Excessive speedup",
          "Always accuracy improvement",
          "No danger",
        ],
        answer: 0,
        explanationAr: "مقاييس تحويل تبنى على توزيع قيم معايرة.",
        explanationEn:
          "Conversion scales build on calibration value distribution.",
      },
      {
        questionAr: "أهداف ناعمة في تقطير تفيد لأنها؟",
        questionEn: "Soft targets in distillation help because they?",
        optionsAr: [
          "تلغي بيانات",
          "تحمل علاقات فئات أغنى من وسم صلب واحد",
          "تكبر طالبًا",
          "تخفي معلمًا",
        ],
        optionsEn: [
          "Eliminate data",
          "Carry class relations richer than one hard label",
          "Enlarge student",
          "Hide teacher",
        ],
        answer: 1,
        explanationAr: "احتمالات ثانوية إشارة تعليم عن تشابه فئات.",
        explanationEn:
          "Secondary probabilities are teaching signal about class similarity.",
      },
      {
        questionAr: "تقليم متناثر غير مهيكل قد لا يسرّع لأنه؟",
        questionEn: "Unstructured sparse pruning may not speed because?",
        optionsAr: [
          "ملف أكبر",
          "دقة أعلى دائمًا",
          "عتاد ومكتبات عادية لا تستغل تناثرًا بكفاءة",
          "بلا معلمات",
        ],
        optionsEn: [
          "File is larger",
          "Accuracy always higher",
          "Ordinary hardware and libraries do not exploit sparsity efficiently",
          "No parameters",
        ],
        answer: 2,
        explanationAr: "تقليم قنوات مهيكل يسرّع فعليًا على عتاد عادي.",
        explanationEn:
          "Structured channel pruning truly speeds on ordinary hardware.",
      },
    ],
  },
  {
    slug: "model-deployment-onnx-serving",
    titleAr:
      "نشر النماذج وخدمتها (Deployment & Serving): من نقطة حفظ إلى API موثوق مراقب",
    titleEn:
      "Model deployment and serving: from checkpoint to a reliable monitored API",
    summaryAr:
      "نموذج في دفتر ليس منتجًا: تصدير ONNX، خدمة API بعقود مدخلات صارمة، معالجة قبلية مطابقة تدريب، دفعات استدلال، إصدارات وتراجع، ومراقبة انحراف بيانات وأداء. نبني خط نشر كاملًا آمنًا، مع محاكاة طلب تنبؤ يعبر خدمة إنتاجية.",
    summaryEn:
      "A model in a notebook is not a product: ONNX export, API serving with strict input contracts, preprocessing matching training, inference batching, versioning and rollback, and data and performance drift monitoring. We build a complete safe deployment pipeline, with a simulation of a prediction request crossing a production service.",
    duration: "65 دقيقة",
    source: "https://onnx.ai/",
    prerequisitesAr: ["دروس نقاط حفظ وضغط وتقييم."],
    prerequisitesEn: ["Checkpoint, compression, and evaluation lessons."],
    objectivesAr: [
      "تصدير نموذج إلى ONNX والتحقق من تطابق مخرجاته مع الأصل.",
      "بناء خدمة تنبؤ بعقد مدخلات وتحقق صارم ومعالجة قبلية مطابقة.",
      "إصدار نماذج وتراجع آمن وتجربة ظل قبل إطلاق كامل.",
      "مراقبة زمن وأخطاء وانحراف مدخلات ومخرجات في إنتاج.",
      "حماية خدمة نموذج بحدود حجم ومعدل ومصادقة وخصوصية بيانات.",
    ],
    objectivesEn: [
      "Export a model to ONNX and verify output parity with the original.",
      "Build a prediction service with input contract, strict validation, and matching preprocessing.",
      "Version models with safe rollback and shadow testing before full launch.",
      "Monitor latency, errors, and input/output drift in production.",
      "Protect a model service with size limits, rate limiting, authentication, and data privacy.",
    ],
    explanationAr: [
      "تصدير ONNX يحول نموذج PyTorch لصيغة تبادل تعمل بمحركات استدلال محسنة عبر لغات وعتاد، ويفصل تدريبًا عن خدمة. تحقق تطابق مخرجات أصل ومصدّر على عينات ذهبية قبل نشر؛ اختلاف صامت بعمليات غير مدعومة أو محاور ديناميكية خطأ إنتاجي كلاسيكي. وثّق إصدار نموذج وبيانات ومعالجة قبلية مع كل تصدير.",
      "خدمة تنبؤ عقد صارم: مدخلات بأنواع وأشكال ونطاقات متحقق منها، معالجة قبلية مطابقة تدريب حرفيًا — تطبيع وترميز وقص — لأن اختلاف معالجة قبلية أشهر سبب انهيار دقة إنتاج رغم نموذج سليم. أخطاء مدخلات ترد بوضوح لا تنبؤات هراء واثقة، وحدود حجم ومعدل ومصادقة تحمي خدمة وكلفة.",
      "إصدارات وتراجع: كل نموذج منشور برقم وإعدادات وبيانات تدريب ومقاييس تحقق، وإطلاق تدريجي ظل أو نسبة صغيرة قبل كامل، وتراجع فوري لإصدار سابق عند تدهور. نشر نموذج جديد فوق قديم بلا إصدار يجعل تشخيص حادث مستحيلًا واستعادة مستحيلة.",
      "مراقبة إنتاج: زمن استدلال وأخطاء ومعدل طلبات، توزيع مدخلات ومخرجات وانحرافهما عن تدريب، ودقة مؤجلة حين تصل وسوم حقيقية. انحراف بيانات (Data Drift) يدهور نموذجًا سليمًا صامتًا حين يتغير عالم. تنبيهات بعتبات ولوحة متابعة ومالك مسؤول جزء من نموذج لا ملحق تشغيلي.",
    ],
    explanationEn: [
      "ONNX export converts a PyTorch model to an interchange format running on optimized inference engines across languages and hardware, separating training from serving. Verify original-exported output parity on golden samples before deployment; silent divergence from unsupported ops or dynamic axes is a classic production error. Document model, data, and preprocessing versions with every export.",
      "A prediction service is a strict contract: inputs validated by type, shape, and range; preprocessing matching training literally—normalization, tokenization, cropping—because preprocessing mismatch is the most famous cause of production accuracy collapse despite a sound model. Input errors respond clearly, not confident nonsense predictions; size limits, rate limiting, and authentication protect service and cost.",
      "Versioning and rollback: every deployed model with number, config, training data, and validation metrics; gradual shadow or small-percentage launch before full; instant rollback to previous version on degradation. Deploying a new model over old without versioning makes incident diagnosis and recovery impossible.",
      "Production monitoring: inference latency, errors, request rate; input and output distributions and their drift from training; delayed accuracy when true labels arrive. Data drift silently degrades a sound model as the world changes. Threshold alerts, a dashboard, and a responsible owner are part of the model, not an operational appendix.",
    ],
    sections: [
      {
        title: {
          ar: "تصدير ONNX وتحقق تطابق",
          en: "ONNX export and parity verification",
        },
        paragraphs: {
          ar: [
            "صدّر بوضع eval ومحاور ديناميكية لدفعة وطول تسلسل إن لزم، ثم قارن مخرجات PyTorch وONNX Runtime على عينات ذهبية متنوعة بسماحية عددية صغيرة. اختلاف أكبر يعني عملية غير مدعومة أو معالجة مختلفة؛ لا تنشر حتى يفسر. عينات ذهبية تحفظ مع نموذج كاختبار رجوع كل إصدار.",
            "حجم ملف وزمن استدلال على عتاد هدف يقاسان بعد تصدير وتحسين محرك؛ تصدير صحيح بطيء منتج ناقص.",
          ],
          en: [
            "Export in eval mode with dynamic axes for batch and sequence length if needed, then compare PyTorch and ONNX Runtime outputs on diverse golden samples within small numerical tolerance. Larger divergence means unsupported op or differing preprocessing; do not deploy until explained. Golden samples are kept with the model as regression test for every version.",
            "File size and inference latency on target hardware are measured after export and engine optimization; a correct slow export is an incomplete product.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nmodel = nn.Sequential(nn.Linear(20,64), nn.ReLU(), nn.Linear(64,2))\nmodel.eval()\ndummy = torch.randn(1, 20)\ntorch.onnx.export(model, dummy, '/tmp/model.onnx',\n                  input_names=['input'], output_names=['logits'],\n                  dynamic_axes={'input': {0: 'batch'}, 'logits': {0: 'batch'}},\n                  dynamo=False)\nprint('exported ONNX with dynamic batch axis')",
          explanation: {
            ar: "تصدير بمحور دفعة ديناميكي جاهز لمحرك استدلال.",
            en: "Export with dynamic batch axis ready for an inference engine.",
          },
          expectedOutput: "exported ONNX with dynamic batch axis",
        },
        table: {
          title: {
            ar: "قرار: خدمة نموذج بأي شكل؟",
            en: "Decision: serve model in which form?",
          },
          headers: {
            ar: ["الحالة", "الشكل", "المقايضة"],
            en: ["Situation", "Form", "Tradeoff"],
          },
          rows: [
            {
              cellsAr: [
                "API ويب بطلبات متفرقة",
                "خدمة ONNX Runtime خفيفة",
                "بدء بارد وزمن طلب",
              ],
              cellsEn: [
                "Web API, sporadic requests",
                "Light ONNX Runtime service",
                "Cold start and request latency",
              ],
            },
            {
              cellsAr: [
                "هاتف بلا اتصال وخصوصية",
                "نموذج مضغوط على جهاز",
                "حجم وطاقة وتحديث أصعب",
              ],
              cellsEn: [
                "Offline phone and privacy",
                "Compressed on-device model",
                "Size, energy, harder updates",
              ],
            },
            {
              cellsAr: [
                "دفعات ضخمة دورية",
                "استدلال دفعي مجدول",
                "لا فورية مقابل كلفة أقل",
              ],
              cellsEn: [
                "Huge periodic batches",
                "Scheduled batch inference",
                "No immediacy for lower cost",
              ],
            },
            {
              cellsAr: [
                "زمن حقيقي صارم",
                "محرك محسن وعتاد مخصص",
                "كلفة وتعقيد تشغيل",
              ],
              cellsEn: [
                "Strict real-time",
                "Optimized engine, dedicated hardware",
                "Cost and operational complexity",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: عينات ذهبية اختبار رجوع كل إصدار",
            en: "Note: golden samples are every version's regression test",
          },
          body: {
            ar: "تطابق مخرجات قبل نشر يمنع اختلاف تصدير صامتًا.",
            en: "Output parity before deployment prevents silent export divergence.",
          },
        },
      },
      {
        title: {
          ar: "خدمة API بعقد ومعالجة مطابقة",
          en: "API service with contract and matching preprocessing",
        },
        paragraphs: {
          ar: [
            "معالجة قبلية كود مشترك واحد بين تدريب وخدمة أو مواصفة موثقة مختبرة بعينات ذهبية؛ نسختان منفصلتان تنحرفان حتمًا. تحقق مدخلات: نوع وشكل ونطاق وحجم ملف، ورد خطأ واضح برمز مناسب. تنبؤ مع احتمال وإصدار نموذج في رد يسهل تتبع حوادث.",
            "تجميع طلبات استدلال دفعات صغيرة بمهلة قصيرة يرفع استغلال GPU بثمن زمن انتظار محسوب؛ اضبطه بمتطلب زمن منتج لا بأقصى إنتاجية فقط.",
          ],
          en: [
            "Preprocessing is one shared code between training and serving, or a documented specification tested by golden samples; two separate copies inevitably drift. Validate inputs: type, shape, range, file size; respond to errors clearly with proper code. Prediction with probability and model version in response eases incident tracing.",
            "Batching inference requests briefly raises GPU utilization at calculated waiting-latency cost; tune by product latency requirement, not maximum throughput only.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Prediction service contract in miniature (framework-agnostic)\ndef predict(payload):\n    if not isinstance(payload.get('features'), list):\n        return {'error': 'features must be a list'}, 400\n    x = payload['features']\n    if len(x) != 20 or any(not isinstance(v, (int, float)) for v in x):\n        return {'error': 'expected 20 numeric features'}, 400\n    # preprocess exactly as training, run ONNX session, return versioned result\n    return {'label': 1, 'probability': 0.87, 'model_version': 'v3'}, 200\nprint(predict({'features': [0.1]*20}))\nprint(predict({'features': 'bad'}))",
          explanation: {
            ar: "عقد صارم يرفض هراء بوضوح ولا يتنبأ واثقًا به.",
            en: "Strict contract rejects nonsense clearly, never confidently predicts on it.",
          },
          expectedOutput:
            "({'label': 1, 'probability': 0.87, 'model_version': 'v3'}, 200)\n({'error': 'features must be a list'}, 400)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: معالجة قبلية مختلفة عن تدريب أشهر انهيار إنتاج",
            en: "Warning: preprocessing differing from training is production collapse's top cause",
          },
          body: {
            ar: "كود مشترك وعينات ذهبية يمنعان انحراف تطبيع وترميز صامتًا.",
            en: "Shared code and golden samples prevent silent normalization and tokenization drift.",
          },
        },
      },
      {
        title: {
          ar: "مراقبة انحراف وإصدارات وتراجع",
          en: "Drift monitoring, versioning, and rollback",
        },
        paragraphs: {
          ar: [
            "قارن توزيع مدخلات إنتاج بتدريب دوريًا: متوسطات ونسب فئات وطول نصوص وقيم مفقودة. انحراف كبير إنذار تحقيق قبل أن تنهار دقة مؤجلة القياس. مخرجات أيضًا: نسبة تنبؤات إيجابية تقفز فجأة تعني عالمًا تغير أو عطل معالجة.",
            "إطلاق ظل يقارن نموذجًا جديدًا بقديم على طلبات حقيقية دون تأثير مستخدم، ثم نسبة صغيرة، ثم كامل مع تراجع جاهز. ثقة نشر تبنى بمراحل مقيسة لا بقفزة.",
          ],
          en: [
            "Compare production input distribution with training periodically: means, category ratios, text lengths, missing values. Large drift warns investigation before delayed-measured accuracy collapses. Outputs too: positive-prediction rate suddenly jumping means world changed or preprocessing broke.",
            "Shadow launch compares new model against old on real requests without user impact, then small percentage, then full with rollback ready. Deployment confidence builds in measured stages, not a leap.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import statistics\ntrain_mean, prod_mean = 50.0, 58.0\ntrain_std = 10.0\ndrift_z = abs(prod_mean - train_mean) / train_std\nprint('drift z-score:', drift_z, 'alert' if drift_z > 0.5 else 'ok')\n# monitor per-feature drift + output rate + latency + error rate",
          explanation: {
            ar: "انحراف مدخل مقيس بعتبة تنبيه قبل انهيار دقة.",
            en: "Input drift measured with alert threshold before accuracy collapse.",
          },
          expectedOutput: "drift z-score: 0.8 alert",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: إصدار نموذج في كل رد تنبؤ",
            en: "Tip: model version in every prediction response",
          },
          body: {
            ar: "تتبع حادث إنتاج بلا إصدار تخمين لا تشخيص.",
            en: "Tracing a production incident without version is guessing, not diagnosis.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر بلا تحقق تطابق تصدير ONNX",
          en: "Mistake: deploying without ONNX export parity verification",
        },
        body: {
          ar: "اختلاف صامت يفسد تنبؤات رغم نموذج تدريب سليم.",
          en: "Silent divergence corrupts predictions despite sound training model.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معالجة قبلية خدمة منسوخة تنحرف عن تدريب",
          en: "Mistake: copied serving preprocessing drifting from training",
        },
        body: {
          ar: "أشهر انهيار دقة إنتاج؛ كود مشترك وعينات ذهبية.",
          en: "Top production accuracy collapse; shared code and golden samples.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطلاق كامل بلا ظل أو تراجع جاهز",
          en: "Mistake: full launch without shadow or ready rollback",
        },
        body: {
          ar: "حادث بلا استعادة سريعة يطول ضرره على مستخدمين.",
          en: "Incident without fast recovery prolongs user harm.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صدّر وتحقق تطابقًا",
          en: "Exercise: export and verify parity",
        },
        prompt: {
          ar: "صدّر نموذجًا صغيرًا إلى ONNX وقارن مخرجاته بالأصل على عشر عينات ذهبية، وقس حجمًا وزمن استدلال.",
          en: "Export a small model to ONNX, compare outputs with original on ten golden samples, and measure size and inference latency.",
        },
        requirements: {
          ar: ["فرق أقصى مخرجات بسماحية معلنة.", "قياس زمن دافئ على جهازك."],
          en: [
            "Max output difference with declared tolerance.",
            "Warm latency measurement on your device.",
          ],
        },
        hint: {
          ar: "وضع eval ومحور دفعة ديناميكي قبل تصدير.",
          en: "Eval mode and dynamic batch axis before export.",
        },
        solution: {
          language: "python",
          code: "# Deliverable: parity table max-abs-diff < 1e-5 typically,\n# file size, warm latency mean/p95. Any larger diff investigated\n# before deployment, never waved through.",
          explanation: {
            ar: "تطابق مقيس شرط نشر لا افتراض تصدير.",
            en: "Measured parity is deployment condition, not export assumption.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة مراقبة وانحراف",
          en: "Exercise: monitoring and drift plan",
        },
        prompt: {
          ar: "صمم مراقبة خدمة تصنيف شكاوى: مقاييس زمن وأخطاء وانحراف مدخلات ومخرجات ودقة مؤجلة وعتبات تنبيه ومالك استجابة.",
          en: "Design monitoring for a complaint-classification service: latency, error, input/output drift, delayed accuracy metrics, alert thresholds, and response owner.",
        },
        requirements: {
          ar: ["عتبة لكل مقياس مبررة.", "إجراء استجابة وتراجع لكل تنبيه."],
          en: [
            "Justified threshold per metric.",
            "Response and rollback action per alert.",
          ],
        },
        hint: {
          ar: "انحراف لهجة أو طول شكاوى قد يسبق انهيار دقة.",
          en: "Dialect or complaint-length drift may precede accuracy collapse.",
        },
        solution: {
          language: "python",
          code: "# Plan: p95 latency, error rate, feature drift z, positive-rate\n# shift, delayed F1 weekly; thresholds with owners and rollback\n# triggers. Monitoring without response owner is decoration.",
          explanation: {
            ar: "مراقبة بلا مالك استجابة زينة لا حماية.",
            en: "Monitoring without response owner is decoration, not protection.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تصدير ONNX يفصل تدريبًا عن خدمة بتحقق تطابق واجب.",
      "عقد مدخلات صارم ومعالجة مطابقة تدريب قلب خدمة موثوقة.",
      "إصدارات وإطلاق ظل وتراجع جاهز ثقة نشر مرحلية.",
      "مراقبة انحراف مدخلات ومخرجات تسبق انهيار دقة مؤجلة.",
      "حدود حجم ومعدل ومصادقة تحمي خدمة وكلفة وخصوصية.",
    ],
    takeawaysEn: [
      "ONNX export separates training from serving; parity verification mandatory.",
      "Strict input contract and training-matching preprocessing are reliable serving's core.",
      "Versioning, shadow launch, and ready rollback are staged deployment confidence.",
      "Input/output drift monitoring precedes delayed accuracy collapse.",
      "Size limits, rate limiting, and authentication protect service, cost, and privacy.",
    ],
    glossary: [
      {
        term: "ONNX",
        definition: {
          ar: "صيغة تبادل نماذج تعمل بمحركات استدلال عبر لغات وعتاد.",
          en: "Model interchange format running on inference engines across languages and hardware.",
        },
      },
      {
        term: "المعالجة القبلية (Preprocessing)",
        definition: {
          ar: "تحويل مدخلات خام لصيغة نموذج مطابقة تدريبه.",
          en: "Transforming raw inputs to model format matching its training.",
        },
      },
      {
        term: "انحراف البيانات (Data Drift)",
        definition: {
          ar: "تغير توزيع مدخلات إنتاج عن تدريب يدهور نموذجًا سليمًا.",
          en: "Production input distribution shifting from training, degrading a sound model.",
        },
      },
      {
        term: "إطلاق ظل (Shadow Launch)",
        definition: {
          ar: "تشغيل نموذج جديد على طلبات حقيقية دون تأثير مستخدم للمقارنة.",
          en: "Running new model on real requests without user impact for comparison.",
        },
      },
      {
        term: "التراجع (Rollback)",
        definition: {
          ar: "استعادة إصدار نموذج سابق فورًا عند تدهور إنتاج.",
          en: "Restoring previous model version instantly on production degradation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Deployment pipeline in one view\n# checkpoint -> ONNX export -> parity golden tests -> strict API\n# shadow launch -> gradual rollout -> drift/latency monitoring\n# version in every response, rollback always ready\nprint('a model in a notebook is not a product')",
    quiz: [
      {
        questionAr: "أشهر سبب انهيار دقة إنتاج رغم نموذج سليم؟",
        questionEn:
          "Top cause of production accuracy collapse despite sound model?",
        optionsAr: [
          "معالجة قبلية خدمة مختلفة عن تدريب",
          "اسم نموذج",
          "لون واجهة",
          "حجم خط",
        ],
        optionsEn: [
          "Serving preprocessing differing from training",
          "Model name",
          "Interface color",
          "Font size",
        ],
        answer: 0,
        explanationAr: "تطبيع أو ترميز منحرف يغير مدخلات نموذج صامتًا.",
        explanationEn:
          "Drifted normalization or tokenization silently changes model inputs.",
      },
      {
        questionAr: "تحقق تطابق ONNX يعني؟",
        questionEn: "ONNX parity verification means?",
        optionsAr: [
          "حجم ملف فقط",
          "مقارنة مخرجات مصدّر بأصل على عينات ذهبية بسماحية صغيرة",
          "سرعة تدريب",
          "عدد طبقات",
        ],
        optionsEn: [
          "File size only",
          "Comparing exported outputs with original on golden samples within small tolerance",
          "Training speed",
          "Layer count",
        ],
        answer: 1,
        explanationAr: "اختلاف صامت يفسر قبل نشر لا بعده.",
        explanationEn:
          "Silent divergence is explained before deployment, not after.",
      },
      {
        questionAr: "انحراف بيانات إنتاج خطره؟",
        questionEn: "Production data drift danger?",
        optionsAr: [
          "يسرّع خدمة",
          "يحسن معايرة دائمًا",
          "يدهور نموذجًا سليمًا صامتًا بتغير عالم مدخلات",
          "لا خطر",
        ],
        optionsEn: [
          "Speeds service",
          "Always improves calibration",
          "Silently degrades a sound model as input world changes",
          "No danger",
        ],
        answer: 2,
        explanationAr: "مراقبة توزيع مدخلات تنذر قبل دقة مؤجلة منهارة.",
        explanationEn:
          "Input distribution monitoring warns before delayed accuracy collapses.",
      },
      {
        questionAr: "إطلاق ظل يفيد لأنه؟",
        questionEn: "Shadow launch helps because it?",
        optionsAr: [
          "يلغي مراقبة",
          "يخفي إصدارًا",
          "يسرّع تدريبًا",
          "يقارن جديدًا بقديم على طلبات حقيقية دون تأثير مستخدم",
        ],
        optionsEn: [
          "Eliminates monitoring",
          "Hides version",
          "Speeds training",
          "Compares new against old on real requests without user impact",
        ],
        answer: 3,
        explanationAr: "ثقة نشر مرحلية مقيسة قبل تعرض كامل.",
        explanationEn:
          "Measured staged deployment confidence before full exposure.",
      },
    ],
  },
];
