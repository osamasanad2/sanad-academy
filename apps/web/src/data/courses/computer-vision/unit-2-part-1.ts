import type { CourseLesson } from "@/data/course-types";

export const computerVisionUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "cnn-architecture-convolution-pooling",
    titleAr:
      "معمارية الشبكات الالتفافية (CNN Architecture): التفاف (Convolution) وتجميع (Pooling) وحقل استقبال (Receptive Field)",
    titleEn: "CNN architecture: convolution, pooling, and receptive field",
    summaryAr:
      "الشبكة الالتفافية تتعلم مرشحاتها من البيانات: طبقات التفاف تستخرج حواف ثم أنماط ثم أجزاء أجسام، تجميع يصغّر ويمنح ثبات إزاحة، وحقل استقبال ينمو مع العمق. نبني CNN بـPyTorch ونحسب أبعادها وبارامتراتها.",
    summaryEn:
      "A CNN learns its filters from data: convolution layers extract edges, then patterns, then object parts; pooling shrinks and grants shift invariance; receptive field grows with depth. We build a PyTorch CNN and compute its dimensions and parameters.",
    duration: "70 دقيقة",
    source: "https://pytorch.org/docs/stable/nn.html",
    prerequisitesAr: [
      "الالتفاف الكلاسيكي والنواة من الوحدة الأولى.",
      "Python وPyTorch أساسي: موترات (Tensors) وتدريب بسيط أو استعداد لتعلمه هنا.",
    ],
    prerequisitesEn: [
      "Classical convolution and kernels from unit one.",
      "Python and basic PyTorch tensors, or readiness to learn them here.",
    ],
    objectivesAr: [
      "شرح طبقة الالتفاف: مرشحات وقنوات وخطوة وحشو.",
      "حساب أبعاد المخرجات وعدد البارامترات لأي طبقة.",
      "شرح التجميع وثبات الإزاحة الجزئي.",
      "حساب حقل الاستقبال وأثر العمق والخطوة.",
      "بناء CNN تصنيف كاملة بـPyTorch وفحص أشكالها.",
    ],
    objectivesEn: [
      "Explain convolution layers: filters, channels, stride, padding.",
      "Compute output dimensions and parameter counts for any layer.",
      "Explain pooling and partial shift invariance.",
      "Compute receptive field and depth/stride effects.",
      "Build a complete PyTorch classification CNN and verify shapes.",
    ],
    explanationAr: [
      "طبقة الالتفاف (Conv2d) مجموعة مرشحات متعلمة: كل مرشح نواة صغيرة عبر كل قنوات الإدخال تنتج خريطة معالم (Feature Map) تبرز نمطًا: حافة مائلة، نسيج، عين. مشاركة الأوزان (Weight Sharing) تعني نفس المرشح يمسح الصورة كلها، فعدد البارامترات صغير والنموذج يتعلم نمطًا بصرف النظر عن موضعه.",
      "أبعاد المخرجات تحسب: (W - K + 2P)/S + 1 حيث K حجم النواة وP الحشو (Padding) وS الخطوة (Stride). الحشو يحفظ الحواف والأبعاد، والخطوة تصغّر. بارامترات الطبقة: مرشحات × (قنوات إدخال × K × K + انحياز). حسابها قبل التدريب يمنع نماذج تنفجر ذاكرة أو تنهار أبعادها لصفر.",
      "التجميع (Pooling) الأقصى يأخذ أكبر قيمة في نافذة فيصغّر الخريطة ويمنح ثباتًا جزئيًا للإزاحات الصغيرة ويقلل الحساب. لكنه يفقد موضعًا دقيقًا، لذلك مهام التقسيم والكشف تستعيد الدقة بمسارات صاعدة أو تخطيات. كل تصغير قرار معلومة مقابل حساب.",
      "حقل الاستقبال (Receptive Field) منطقة الصورة المؤثرة في خلية عميقة واحدة؛ ينمو مع كل طبقة وخطوة. خلية ترى 5×5 لا تستطيع الحكم على جسم كامل؛ العمق يبني هرمية: حواف، زوايا، أجزاء، أجسام. تصميم العمق والخطوات هو تصميم ما يستطيع النموذج رؤيته أصلًا.",
    ],
    explanationEn: [
      "A convolution layer (Conv2d) is a set of learned filters: each filter is a small kernel across all input channels producing a feature map highlighting a pattern—slanted edge, texture, eye. Weight sharing means the same filter scans the whole image, so parameters are few and the model learns a pattern regardless of position.",
      "Output size computes as (W - K + 2P)/S + 1 with kernel K, padding P, stride S. Padding preserves edges and size; stride shrinks. Layer parameters: filters × (input channels × K × K + bias). Computing them before training prevents memory explosions or dimensions collapsing to zero.",
      "Max pooling takes the largest value in a window, shrinking the map, granting partial invariance to small shifts, and cutting compute. But it loses precise position, so segmentation and detection recover resolution with upsampling paths or skips. Every downsampling is information traded for compute.",
      "The receptive field is the image region influencing one deep cell; it grows with each layer and stride. A cell seeing 5×5 cannot judge a whole object; depth builds hierarchy: edges, corners, parts, objects. Designing depth and strides is designing what the model can see at all.",
    ],
    sections: [
      {
        title: {
          ar: "بناء CNN وفحص الأشكال",
          en: "Building a CNN and verifying shapes",
        },
        paragraphs: {
          ar: [
            "نبني مصنّفًا صغيرًا ونمرّر موترًا وهميًا لطباعة شكل كل مرحلة قبل أي تدريب؛ أخطاء الأبعاد تُكشف هنا بسطر لا بعد ساعة تدريب.",
            "لاحظ ترتيب PyTorch: (دفعة، قنوات، ارتفاع، عرض) NCHW عكس NumPy الصور NHWC.",
          ],
          en: [
            "Build a small classifier and pass a dummy tensor printing each stage's shape before any training; dimension errors surface here in one line, not after an hour of training.",
            "Note PyTorch order: (batch, channels, height, width) NCHW, opposite to NumPy image NHWC.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import torch\nimport torch.nn as nn\n\nclass SmallCNN(nn.Module):\n    def __init__(self, classes=10):\n        super().__init__()\n        self.features = nn.Sequential(\n            nn.Conv2d(3, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),\n            nn.Conv2d(32, 64, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),\n            nn.Conv2d(64, 128, 3, padding=1), nn.ReLU(),\n            nn.AdaptiveAvgPool2d(1),\n        )\n        self.head = nn.Linear(128, classes)\n    def forward(self, x):\n        x = self.features(x).flatten(1)\n        return self.head(x)\n\nmodel = SmallCNN()\nx = torch.randn(2, 3, 64, 64)\nprint("logits:", model(x).shape)\nprint("params:", sum(p.numel() for p in model.parameters()))',
          explanation: {
            ar: "CNN كاملة بأشكال متحقق منها وعدد بارامترات محسوب.",
            en: "Complete CNN with verified shapes and counted parameters.",
          },
          expectedOutput: "logits: torch.Size([2, 10])\nparams: 112842",
        },
        table: {
          title: {
            ar: "قرار: عناصر معمارية",
            en: "Decision: architecture elements",
          },
          headers: {
            ar: ["الحاجة", "العنصر", "الأثر"],
            en: ["Need", "Element", "Effect"],
          },
          rows: [
            {
              cellsAr: [
                "حفظ أبعاد وحواف",
                "حشو (Padding)",
                "مخرجات بنفس الحجم",
              ],
              cellsEn: [
                "Preserve size and edges",
                "Padding",
                "Same-size output",
              ],
            },
            {
              cellsAr: ["تصغير وحساب أقل", "خطوة/تجميع", "دقة موضع أقل"],
              cellsEn: [
                "Shrink, less compute",
                "Stride/pooling",
                "Less position precision",
              ],
            },
            {
              cellsAr: ["رؤية أجسام كبيرة", "عمق أكبر", "حقل استقبال أوسع"],
              cellsEn: [
                "See large objects",
                "More depth",
                "Wider receptive field",
              ],
            },
            {
              cellsAr: [
                "تصنيف بأحجام إدخال متنوعة",
                "تجميع تكيفي عام",
                "متجه ثابت الحجم",
              ],
              cellsEn: [
                "Varied input sizes",
                "Adaptive global pooling",
                "Fixed-size vector",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: موتر وهمي قبل البيانات",
            en: "Tip: dummy tensor before data",
          },
          body: {
            ar: "مرّر شكلًا وهميًا عبر النموذج واطبع الأشكال؛ نصف أخطاء المعمارية تموت هنا.",
            en: "Pass a dummy shape through the model and print shapes; half of architecture bugs die here.",
          },
        },
      },
      {
        title: {
          ar: "حقل الاستقبال عمليًا",
          en: "Receptive field in practice",
        },
        paragraphs: {
          ar: [
            "ثلاث طبقات 3×3 بخطوة 1 حقلها 7×7؛ تجميع بخطوة 2 يضاعف نمو الحقل بعده. احسبه قبل لوم البيانات على فشل رؤية أجسام كبيرة.",
            "بديل حديث: نواة 3×3 مكدسة أرخص وأعمق لاخطية من نواة 7×7 واحدة بنفس الحقل.",
          ],
          en: [
            "Three 3×3 stride-1 layers have a 7×7 field; stride-2 pooling doubles subsequent growth. Compute it before blaming data for failing to see large objects.",
            "Modern alternative: stacked 3×3 kernels are cheaper and more nonlinear than one 7×7 with the same field.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def receptive_field(layers):\n    rf, jump = 1, 1\n    for k, s in layers:\n        rf += (k - 1) * jump\n        jump *= s\n    return rf\n\nprint(receptive_field([(3,1),(3,1),(3,1)]))          # 7\nprint(receptive_field([(3,1),(2,2),(3,1),(2,2),(3,1)]))  # 18",
          explanation: {
            ar: "حساب حقل الاستقبال من أحجام النوى والخطوات.",
            en: "Receptive field computed from kernel sizes and strides.",
          },
          expectedOutput: "7\n18",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تجميع مفرط يمحو الأجسام الصغيرة",
            en: "Warning: excess pooling erases small objects",
          },
          body: {
            ar: "جسم 8 بكسلات يختفي بعد ثلاث تجميعات. صمّم التصغير بحسب أصغر جسم مهم في مهمتك.",
            en: "An 8-pixel object vanishes after three poolings. Design downsampling around your smallest important object.",
          },
        },
      },
      {
        title: {
          ar: "احسب بارامترات طبقتك قبل أن يفاجئك نفاد الذاكرة",
          en: "Count your layer's parameters before out-of-memory surprises you",
        },
        paragraphs: {
          ar: [
            "كل طبقة التفاف عدد بارامتراتها بمعادلة واحدة: عدد المرشحات مضروبًا في قنوات الإدخال في مربع حجم النواة، زائد انحياز لكل مرشح. طبقة من 3 قنوات إلى 32 مرشحًا بنواة 3×3 فيها 896 بارامترًا فقط، لأن مشاركة الأوزان تعني أن المرشح نفسه يمسح الصورة كلها. قارن بطبقة متصلة كاملة من صورة 224×224×3 إلى ألف مخرج: أكثر من 150 مليون بارامتر. هذا الفرق هو سبب وجود CNN أصلًا: بنية تحترم أن النمط قد يظهر في أي موضع، فلا تدفع ثمن كل موضع على حدة.",
            "وأبعاد المخرجات بمعادلة ثانية: (العرض ناقص النواة زائد ضعف الحشو) مقسومًا على الخطوة زائد واحد. جرّبها ذهنيًا على إدخال 32 ونواة 3 وحشو 1 وخطوة 1 فيبقى 32، وخطوة 2 تنصّفه إلى 16. اكتب فحص أشكال بموتر وهمي قبل أي تدريب واطبع شكل كل مرحلة وعدد بارامتراتها؛ أخطاء الأبعاد تُكشف بسطر في ثانية بدل انهيار بعد ساعة. وتذكّر حقل الاستقبال: طبقات 3×3 مكدسة توسّعه تدريجيًا، فصمّم العمق والخطوات بحيث ترى الخلية العميقة جسمًا كاملًا لا رقعة منه.",
          ],
          en: [
            "Every convolution layer's parameter count follows one formula: number of filters times input channels times kernel size squared, plus one bias per filter. A layer from 3 channels to 32 filters with 3x3 kernels holds only 896 parameters, because weight sharing means the same filter scans the whole image. Compare a fully connected layer from a 224x224x3 image to a thousand outputs: over 150 million parameters. That difference is why CNNs exist: a structure respecting that a pattern may appear anywhere, so you do not pay for each position separately.",
            "Output size follows a second formula: (width minus kernel plus twice padding) divided by stride plus one. Try it mentally on input 32, kernel 3, padding 1, stride 1 and it stays 32; stride 2 halves it to 16. Write a shape check with a dummy tensor before any training and print each stage's shape and parameter count; dimension errors are caught by one line in a second instead of a crash after an hour. And remember the receptive field: stacked 3x3 layers widen it gradually, so design depth and strides so a deep cell sees a whole object, not a patch of it.",
          ],
        },
        code: {
          language: "python",
          snippet: "def conv_params(cin, cout, k):\n    return cout * (cin * k * k + 1)  # +1 bias per filter\n\ndef out_size(w, k, p, s):\n    return (w - k + 2 * p) // s + 1\n\nprint(\"conv 3->32 k3 params:\", conv_params(3, 32, 3))\nprint(\"conv 32->64 k3 params:\", conv_params(32, 64, 3))\nprint(\"fully connected 224*224*3 -> 1000:\", 224*224*3*1000)\nprint(\"out 32 k3 p1 s1:\", out_size(32, 3, 1, 1))\nprint(\"out 32 k3 p1 s2:\", out_size(32, 3, 1, 2))",
          explanation: {
            ar: "مشاركة الأوزان تجعل طبقة الالتفاف بمئات البارامترات مقابل مئات الملايين للمتصلة كاملة، ومعادلة الأبعاد تتنبأ بشكل كل مرحلة قبل التدريب.",
            en: "Weight sharing makes a convolution layer hundreds of parameters versus hundreds of millions for fully connected, and the size formula predicts every stage's shape before training.",
          },
          expectedOutput: "conv 3->32 k3 params: 896\nconv 32->64 k3 params: 18496\nfully connected 224*224*3 -> 1000: 150528000\nout 32 k3 p1 s1: 32\nout 32 k3 p1 s2: 16",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط NCHW وNHWC",
          en: "Mistake: mixing NCHW and NHWC",
        },
        body: {
          ar: "PyTorch قنوات ثانيًا وNumPy أخيرًا؛ الخلط يعطي أشكالًا صالحة صدفة ونتائج عبثية. حوّل صراحة عند الحدود.",
          en: "PyTorch channels-second, NumPy channels-last; mixing gives accidentally valid shapes and nonsense results. Convert explicitly at boundaries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: طبقات خطية عملاقة بعد تسطيح",
          en: "Mistake: giant linear layers after flattening",
        },
        body: {
          ar: "تسطيح خريطة كبيرة يفجر البارامترات ويفرط التخصيص. تجميع عام قبل الرأس أرشق.",
          en: "Flattening a large map explodes parameters and overfits. Global pooling before the head is leaner.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان ReLU بين الالتفافات",
          en: "Mistake: forgetting ReLU between convolutions",
        },
        body: {
          ar: "التفافات خطية متتالية تنهار لالتفاف واحد؛ اللاخطية هي ما يبني الهرمية.",
          en: "Stacked linear convolutions collapse into one; nonlinearity builds the hierarchy.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حساب أبعاد وبارامترات",
          en: "Exercise: dimensions and parameters",
        },
        prompt: {
          ar: "احسب مخرجات وبارامترات Conv2d(3, 64, 5, stride=2, padding=2) على إدخال 224×224 يدويًا وتحقق بـPyTorch.",
          en: "Compute output and parameters of Conv2d(3, 64, 5, stride=2, padding=2) on 224×224 by hand and verify in PyTorch.",
        },
        requirements: {
          ar: ["صيغة الأبعاد مكتوبة.", "تحقق برمجي."],
          en: ["Dimension formula written.", "Programmatic verification."],
        },
        hint: {
          ar: "(224-5+4)/2+1 = 112.5؟ انتبه للتقريب الأرضي.",
          en: "(224-5+4)/2+1: mind floor division.",
        },
        solution: {
          language: "python",
          code: "import torch\nimport torch.nn as nn\n\nconv = nn.Conv2d(3, 64, 5, stride=2, padding=2)\nx = torch.randn(1, 3, 224, 224)\nprint(conv(x).shape)\nprint(sum(p.numel() for p in conv.parameters()))  # 64*(3*25+1)=4864",
          explanation: {
            ar: "حساب يدوي مطابق للتنفيذ يبني حدس معمارية موثوقًا.",
            en: "Hand computation matching execution builds reliable architecture intuition.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أثر التجميع على جسم صغير",
          en: "Exercise: pooling effect on a small object",
        },
        prompt: {
          ar: "مرّر خريطة فيها بقعة 4×4 عبر تجميعات متتالية ووثّق متى تختفي، واستنتج حد تصغير لمهمة كشف عيوب صغيرة.",
          en: "Pass a map with a 4×4 spot through successive poolings, document when it vanishes, and derive a downsampling limit for small-defect detection.",
        },
        requirements: {
          ar: ["أشكال كل مرحلة.", "استنتاج تصميمي."],
          en: ["Each stage's shape.", "Design conclusion."],
        },
        hint: {
          ar: "كل تجميع 2×2 ينصّف الأبعاد.",
          en: "Each 2×2 pooling halves dimensions.",
        },
        solution: {
          language: "python",
          code: 'import torch\nimport torch.nn as nn\n\nx = torch.zeros(1, 1, 64, 64); x[0, 0, 30:34, 30:34] = 1\nfor i in range(4):\n    x = nn.MaxPool2d(2)(x)\n    print(i + 1, tuple(x.shape), "max", float(x.max()))',
          explanation: {
            ar: "الجسم الصغير يذوب في التصغير؛ التصميم يبدأ من أصغر جسم مهم.",
            en: "Small objects dissolve in downsampling; design starts from the smallest important object.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الالتفاف مرشحات متعلمة بمشاركة أوزان وخرائط معالم.",
      "أبعاد وبارامترات تُحسب قبل التدريب.",
      "التجميع يصغّر ويمنح ثباتًا ويفقد موضعًا.",
      "حقل الاستقبال ينمو بالعمق والخطوة ويحدد ما يُرى.",
      "موتر وهمي يكشف أخطاء الأشكال مبكرًا.",
    ],
    takeawaysEn: [
      "Convolution is learned filters with weight sharing and feature maps.",
      "Dimensions and parameters are computed before training.",
      "Pooling shrinks, grants invariance, loses position.",
      "Receptive field grows with depth and stride, bounding what is seen.",
      "A dummy tensor exposes shape bugs early.",
    ],
    glossary: [
      {
        term: "Feature map",
        definition: {
          ar: "خريطة معالم: مخرجات مرشح واحد.",
          en: "Output of one filter.",
        },
      },
      {
        term: "Stride",
        definition: {
          ar: "خطوة انزلاق النواة.",
          en: "Kernel sliding step.",
        },
      },
      {
        term: "Padding",
        definition: {
          ar: "حشو حدود لحفظ الأبعاد.",
          en: "Border padding preserving size.",
        },
      },
      {
        term: "Receptive field",
        definition: {
          ar: "حقل استقبال: منطقة مؤثرة في خلية.",
          en: "Region influencing one cell.",
        },
      },
      {
        term: "Weight sharing",
        definition: {
          ar: "مشاركة أوزان المرشح عبر المواضع.",
          en: "Same filter weights across positions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Computer Vision demo: CNN shapes\nimport torch\nimport torch.nn as nn\n\nnet = nn.Sequential(\n    nn.Conv2d(3, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),\n    nn.Conv2d(16, 32, 3, padding=1), nn.ReLU(),\n    nn.AdaptiveAvgPool2d(1), nn.Flatten(), nn.Linear(32, 5),\n)\nprint(net(torch.randn(4, 3, 64, 64)).shape)  # [4, 5]",
    quiz: [
      {
        questionAr: "مخرجات Conv نواة 3 وحشو 1 وخطوة 1 على 64×64؟",
        questionEn: "Conv output, kernel 3 padding 1 stride 1 on 64×64?",
        optionsAr: ["64×64", "62×62", "32×32", "66×66"],
        optionsEn: ["64×64", "62×62", "32×32", "66×66"],
        answer: 0,
        explanationAr: "(64-3+2)/1+1 = 64.",
        explanationEn: "(64-3+2)/1+1 = 64.",
      },
      {
        questionAr: "لماذا مشاركة الأوزان قوية؟",
        questionEn: "Why is weight sharing powerful?",
        optionsAr: [
          "تزيد البيانات",
          "تلغي الحاجة لتدريب",
          "نفس المرشح يكشف النمط في أي موضع ببارامترات قليلة",
          "تكبّر الصورة",
        ],
        optionsEn: [
          "Increases data",
          "Removes training need",
          "Same filter detects the pattern anywhere with few parameters",
          "Enlarges image",
        ],
        answer: 2,
        explanationAr: "ثبات إزاحة وبارامترات قليلة معًا.",
        explanationEn: "Shift invariance and few parameters together.",
      },
      {
        questionAr: "جسم مهم حجمه 6 بكسلات وثلاث تجميعات 2×2 قبل الكشف. الخطر؟",
        questionEn:
          "Important object is 6 px; three 2×2 poolings before detection. Risk?",
        optionsAr: [
          "يزداد وضوحًا",
          "لا أثر",
          "يصبح ملونًا",
          "يذوب الجسم في التصغير ويفقد موضعه",
        ],
        optionsEn: [
          "Becomes clearer",
          "No effect",
          "Becomes colored",
          "Object dissolves in downsampling and loses position",
        ],
        answer: 3,
        explanationAr: "6/8 أقل من بكسل واحد فعليًا.",
        explanationEn: "6/8 is effectively under one pixel.",
      },
      {
        questionAr:
          "خلية حقل استقبالها 5×5 تحكم على سيارة كاملة 200 بكسل. المشكلة؟",
        questionEn:
          "A cell with 5×5 receptive field judges a whole 200px car. Problem?",
        optionsAr: [
          "تحتاج ألوانًا",
          "لا ترى إلا جزءًا صغيرًا؛ تحتاج عمقًا وخطوات أوسع حقلًا",
          "تحتاج حشوًا فقط",
          "لا مشكلة",
        ],
        optionsEn: [
          "Needs colors",
          "It sees only a tiny part; needs depth/strides for wider field",
          "Needs padding only",
          "No problem",
        ],
        answer: 1,
        explanationAr: "حقل الاستقبال يحدد ما تستطيع الخلية الحكم عليه.",
        explanationEn: "Receptive field bounds what a cell can judge.",
      },
    ],
  },
  {
    slug: "training-cnn-augmentation-transfer-learning",
    titleAr:
      "تدريب CNN وزيادة البيانات ونقل التعلم (Training CNNs, Augmentation & Transfer Learning)",
    titleEn: "Training CNNs, data augmentation, and transfer learning",
    summaryAr:
      "من بيانات قليلة إلى نموذج قوي: زيادة بيانات (Augmentation) تحاكي تنوع الإنتاج، تنظيم (Regularization) ضد فرط التخصيص، ونقل تعلم (Transfer Learning) من نماذج مدربة مسبقًا بتجميد وضبط دقيق. مع منحنيات تعلم تشخّص كل فشل.",
    summaryEn:
      "From little data to a strong model: augmentation simulating production variety, regularization against overfitting, and transfer learning from pretrained models with freezing and fine-tuning. With learning curves diagnosing every failure.",
    duration: "70 دقيقة",
    source:
      "https://pytorch.org/tutorials/beginner/transfer_learning_tutorial.html",
    prerequisitesAr: [
      "معمارية CNN وحساب أبعادها.",
      "تقسيم بيانات ومقاييس بلا تسرب.",
    ],
    prerequisitesEn: [
      "CNN architecture and dimension computation.",
      "Leak-free splits and metrics.",
    ],
    objectivesAr: [
      "تصميم زيادة بيانات تحاكي تنوع الإنتاج دون كسر التسمية.",
      "تشخيص فرط ونقص التخصيص من منحنيات التعلم.",
      "تطبيق نقل تعلم: تجميد ثم ضبط دقيق بمعدلات تعلم مختلفة.",
      "استخدام إسقاط وتناقص أوزان وإيقاف مبكر بوعي.",
      "تدريب مصنّف كامل وتقييمه على اختبار نظيف.",
    ],
    objectivesEn: [
      "Design augmentation simulating production variety without breaking labels.",
      "Diagnose over/underfitting from learning curves.",
      "Apply transfer learning: freeze then fine-tune with differential learning rates.",
      "Use dropout, weight decay, and early stopping deliberately.",
      "Train a complete classifier and evaluate on a clean test.",
    ],
    explanationAr: [
      "زيادة البيانات (Augmentation) تحويلات عشوائية أثناء التدريب: قلب وقص ودوران وإضاءة وضوضاء تحاكي ما سيواجهه النموذج إنتاجيًا، فتعلّمه الثبات بدل حفظ المواضع. القاعدة الذهبية: كل تحويل يجب أن يحفظ التسمية؛ قلب رقم 6 يصبح 9، وتدوير سهم اتجاه يكسر معناه. الزيادة تصمم من فهم المهمة لا من قائمة جاهزة.",
      "فرط التخصيص (Overfitting): خطأ تدريب ينخفض وتحقق يرتفع؛ النموذج يحفظ. نقصه (Underfitting): الاثنان مرتفعان؛ النموذج أو التدريب ناقص. العلاجات بحسب التشخيص: بيانات وزيادة وتنظيم وإيقاف مبكر للفرط، ونموذج أكبر وتدريب أطول ومعدل تعلم أنسب للنقص. منحنيات التعلم لوحة تشخيصك الأولى دائمًا.",
      "نقل التعلم (Transfer Learning): نموذج مدرب على ملايين صور (ImageNet) تعلّم حواف وأنسجة وأجزاء عامة؛ نستبدل رأسه ونضبطه على مهمتنا ببيانات أقل بكثير. تجميد (Freezing) الطبقات المبكرة أولًا ثم فك تدريجي بمعدل تعلم صغير (Fine-tuning) يحفظ المعرفة العامة ويكيّف الخاصة.",
      "التنظيم (Regularization): إسقاط (Dropout) يعطّل خلايا عشوائيًا فيمنع الاعتماد الهش، وتناقص أوزان (Weight Decay) يعاقب الكبر، وتنعيم تسميات (Label Smoothing) يخفف الثقة المفرطة. كلها مقايضات تضبط على التحقق، وتكديسها كلها بقوة يقتل التعلم نفسه.",
    ],
    explanationEn: [
      "Augmentation is random transforms during training: flips, crops, rotation, lighting, noise simulating production encounters, teaching invariance instead of position memorization. Golden rule: every transform must preserve the label; flipping digit 6 makes 9, rotating a direction arrow breaks its meaning. Augmentation is designed from task understanding, not a ready list.",
      "Overfitting: training error falls, validation rises; the model memorizes. Underfitting: both high; model or training is insufficient. Remedies follow diagnosis: data, augmentation, regularization, early stopping for overfitting; bigger model, longer training, better learning rate for underfitting. Learning curves are always your first diagnostic panel.",
      "Transfer learning: a model trained on millions of images (ImageNet) learned general edges, textures, and parts; we replace its head and adapt it to our task with far less data. Freezing early layers first, then gradual unfreezing with small learning rate (fine-tuning) preserves general knowledge while adapting specific layers.",
      "Regularization: dropout randomly disables cells preventing brittle co-adaptation, weight decay penalizes large weights, label smoothing softens overconfidence. All are tradeoffs tuned on validation; stacking all strongly kills learning itself.",
    ],
    sections: [
      {
        title: {
          ar: "نقل تعلم عملي بـtorchvision",
          en: "Practical transfer learning with torchvision",
        },
        paragraphs: {
          ar: [
            "نحمّل ResNet18 مدربًا، نستبدل رأسه بعدد فئاتنا، نجمّد الجسم وندرب الرأس أولًا، ثم نفك الكل بمعدل تعلم أصغر بعشر مرات.",
            "تطبيع الإدخال بمتوسط وانحراف ImageNet إلزامي لأنه ما تدرب عليه النموذج؛ نسيانه يهدر النقل.",
          ],
          en: [
            "Load pretrained ResNet18, replace its head with our class count, freeze the body and train the head first, then unfreeze all at ten-times smaller learning rate.",
            "Normalizing input with ImageNet mean/std is mandatory—it is what the model trained on; forgetting it wastes the transfer.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import torch\nimport torch.nn as nn\nfrom torchvision import models\n\nmodel = models.resnet18(weights=models.ResNet18_Weights.DEFAULT)\nfor p in model.parameters():\n    p.requires_grad = False\nmodel.fc = nn.Linear(model.fc.in_features, 5)  # new head, trainable\nhead_params = [p for p in model.parameters() if p.requires_grad]\nprint("trainable head params:", sum(p.numel() for p in head_params))\n# phase 2: unfreeze all, small lr\nfor p in model.parameters():\n    p.requires_grad = True\nopt = torch.optim.AdamW([\n    {"params": model.fc.parameters(), "lr": 1e-3},\n    {"params": [p for n, p in model.named_parameters()\n                if not n.startswith("fc")], "lr": 1e-4},\n], weight_decay=1e-4)',
          explanation: {
            ar: "تجميد ثم ضبط دقيق بمعدلات تعلم تفاضلية.",
            en: "Freeze then fine-tune with differential learning rates.",
          },
          expectedOutput: "trainable head params: 2565",
        },
        table: {
          title: {
            ar: "قرار: تشخيص من المنحنيات",
            en: "Decision: diagnosing from curves",
          },
          headers: {
            ar: ["الأعراض", "التشخيص", "العلاج"],
            en: ["Symptoms", "Diagnosis", "Remedy"],
          },
          rows: [
            {
              cellsAr: [
                "تدريب ممتاز وتحقق ينهار",
                "فرط تخصيص",
                "زيادة، تنظيم، إيقاف مبكر، بيانات",
              ],
              cellsEn: [
                "Great train, collapsing val",
                "Overfitting",
                "Augmentation, regularization, early stop, data",
              ],
            },
            {
              cellsAr: [
                "الاثنان ضعيفان",
                "نقص تخصيص",
                "نموذج أكبر، تدريب أطول، معدل تعلم",
              ],
              cellsEn: [
                "Both weak",
                "Underfitting",
                "Bigger model, longer training, learning rate",
              ],
            },
            {
              cellsAr: ["تذبذب عنيف", "معدل تعلم عالٍ", "خفضه أو جدولة وتهيئة"],
              cellsEn: [
                "Violent oscillation",
                "Learning rate too high",
                "Lower it, schedule, warmup",
              ],
            },
            {
              cellsAr: [
                "تحقق أفضل من تدريب",
                "زيادة قوية على التدريب",
                "طبيعي؛ قارن بتحقق فقط",
              ],
              cellsEn: [
                "Val better than train",
                "Strong train augmentation",
                "Normal; compare validation only",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ منقولًا دائمًا تقريبًا",
            en: "Tip: almost always start pretrained",
          },
          body: {
            ar: "التدريب من الصفر يحتاج بيانات وحسابًا أضعافًا لنفس الأداء. انقل أولًا وبرّر الصفر إن اخترته.",
            en: "Training from scratch needs multiples of data and compute for the same performance. Transfer first; justify scratch if chosen.",
          },
        },
      },
      {
        title: {
          ar: "زيادة بيانات تحفظ التسمية",
          en: "Label-preserving augmentation",
        },
        paragraphs: {
          ar: [
            "صمم الزيادة من تنوع إنتاجك الحقيقي: إضاءة متغيرة تعني سطوعًا وتباينًا، كاميرا مهتزة تعني إزاحة ودورانًا صغيرًا، لا تحويلات عشوائية عبثية.",
            "تحقق بصريًا: اعرض عينة بعد الزيادة وتأكد أن إنسانًا ما زال يسميها صحيحة بسهولة.",
          ],
          en: [
            "Design augmentation from real production variety: varying light means brightness/contrast, shaky camera means small shifts/rotation—not arbitrary random transforms.",
            "Verify visually: display augmented samples and confirm a human still labels them easily.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from torchvision import transforms\n\ntrain_tf = transforms.Compose([\n    transforms.RandomResizedCrop(224, scale=(0.8, 1.0)),\n    transforms.RandomHorizontalFlip(),\n    transforms.ColorJitter(brightness=0.3, contrast=0.3),\n    transforms.RandomRotation(10),\n    transforms.ToTensor(),\n    transforms.Normalize(mean=[0.485, 0.456, 0.406],\n                         std=[0.229, 0.224, 0.225]),\n])\nval_tf = transforms.Compose([\n    transforms.Resize(256), transforms.CenterCrop(224),\n    transforms.ToTensor(),\n    transforms.Normalize(mean=[0.485, 0.456, 0.406],\n                         std=[0.229, 0.224, 0.225]),\n])",
          explanation: {
            ar: "زيادة للتدريب فقط؛ التحقق والاختبار حتميان بلا عشوائية.",
            en: "Augmentation for training only; validation/test are deterministic.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: زيادة على التحقق تفسد القياس",
            en: "Warning: augmenting validation corrupts measurement",
          },
          body: {
            ar: "تحقق عشوائي يعطي رقمًا مختلفًا كل مرة ويخفي التقدم الحقيقي. العشوائية للتدريب وحده.",
            en: "Random validation gives a different number each time and hides real progress. Randomness is for training only.",
          },
        },
      },
      {
        title: {
          ar: "قرار نقل التعلم بميزانية بياناتك: تجربة أرقام صغيرة",
          en: "The transfer-learning decision by your data budget: a small-numbers experiment",
        },
        paragraphs: {
          ar: [
            "سؤال عملي يواجه كل مشروع: بياناتي قليلة، فهل أدرّب من الصفر أم أنقل؟ القاعدة التجريبية: بمئات الصور لكل فئة، جمّد جسم نموذج مدرب مسبقًا ودرّب الرأس فقط، لأن المرشحات المبكرة — حواف ونسيج وأشكال — عامة عبر المهام. بآلاف الصور فكّ تجميد الطبقات الأخيرة بمعدل تعلم صغير. بعشرات الآلاف وبمجال مختلف جذريًا كصور طبية، قد يبرر التدريب من الصفر أو تكييف أعمق. الخطأ القاتل فك تجميد كل شيء بمعدل تعلم كبير على بيانات قليلة؛ ينسى النموذج ما تعلمه من ملايين الصور في خطوات، وهو ما يسمى النسيان الكارثي.",
            "وزيادة البيانات (Augmentation) عقد مع الحقيقة: كل تحويل يجب أن يحفظ التسمية. قلب أفقي لقطة يبقى قطة، لكن قلب رقم 6 عموديًا يصنع 9، وتدوير إشارة مرور يغيّر معناها، وقصّ يخرج الجسم من الإطار يعلّم النموذج أن الخلفية هي الفئة. جرّب كل زيادة على عينة واعرضها بعينك قبل التدريب؛ زيادة لم ترها قد تدمر بياناتك بصمت. وقِس أثر كل قرار — تجميد، فك، زيادة — على مجموعة تحقق ثابتة، قرارًا واحدًا في كل مرة، وإلا لن تعرف أيها صنع الفرق.",
          ],
          en: [
            "A practical question faces every project: my data is small, train from scratch or transfer? The empirical rule: with hundreds of images per class, freeze a pretrained model's body and train only the head, because early filters — edges, texture, shapes — are general across tasks. With thousands, unfreeze the last layers at a small learning rate. With tens of thousands and a radically different domain like medical images, training from scratch or deeper adaptation may be justified. The fatal mistake is unfreezing everything at a large learning rate on little data; the model forgets what millions of images taught it within steps, called catastrophic forgetting.",
            "Augmentation is a contract with truth: every transform must preserve the label. A horizontal flip of a cat stays a cat, but flipping digit 6 vertically makes 9, rotating a traffic sign changes its meaning, and a crop pushing the object out of frame teaches the model that background is the class. Try each augmentation on a sample and view it with your eyes before training; an augmentation you never saw may silently destroy your data. Measure each decision — freeze, unfreeze, augment — on a fixed validation set, one decision at a time, or you will not know which made the difference.",
          ],
        },
        code: {
          language: "python",
          snippet: "# decision helper: data budget -> transfer strategy\ndef strategy(images_per_class, domain_shift):\n    if images_per_class < 500:\n        return \"freeze body, train head only\"\n    if images_per_class < 5000:\n        return \"unfreeze last block, small LR\"\n    if domain_shift == \"large\":\n        return \"deep fine-tune or train from scratch\"\n    return \"fine-tune most layers, small LR\"\n\nfor n, shift in [(200, \"small\"), (2000, \"small\"), (30000, \"large\")]:\n    print(n, shift, \"->\", strategy(n, shift))",
          explanation: {
            ar: "ميزانية البيانات وحجم اختلاف المجال يحددان عمق التكييف؛ بيانات قليلة تعني رأسًا فقط، وكثيرة مختلفة المجال تبرر تعمقًا أكبر.",
            en: "Data budget and domain shift size determine adaptation depth; little data means head only, much data from a different domain justifies going deeper.",
          },
          expectedOutput: "200 small -> freeze body, train head only\n2000 small -> unfreeze last block, small LR\n30000 large -> deep fine-tune or train from scratch",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: زيادة تكسر التسمية",
          en: "Mistake: augmentation breaking labels",
        },
        body: {
          ar: "قلب أرقام أو أسهم اتجاه يعلّم النموذج كذبًا. كل تحويل يبرر بحفظ المعنى.",
          en: "Flipping digits or direction arrows teaches lies. Every transform must justify label preservation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معدل تعلم ضبط دقيق عالٍ",
          en: "Mistake: high fine-tuning learning rate",
        },
        body: {
          ar: "يدمر معرفة منقولة في خطوات. ابدأ صغيرًا خاصة للطبقات المبكرة.",
          en: "Destroys transferred knowledge in steps. Start small, especially early layers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختيار أفضل حقبة على الاختبار",
          en: "Mistake: picking best epoch on test",
        },
        body: {
          ar: "الاختبار يصبح تحققًا مقنعًا. الاختيار على التحقق والتقرير على الاختبار مرة.",
          en: "Test becomes disguised validation. Select on validation, report on test once.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تشخيص منحنيات",
          en: "Exercise: curve diagnosis",
        },
        prompt: {
          ar: "ثلاثة سيناريوهات أخطاء تدريب/تحقق عبر حقب؛ شخص كلًا واقترح علاجًا واحدًا مبررًا.",
          en: "Three train/validation error scenarios across epochs; diagnose each and propose one justified remedy.",
        },
        requirements: {
          ar: ["تشخيص وعلاج لكل.", "لا علاجات متناقضة."],
          en: ["Diagnosis and remedy each.", "No contradictory remedies."],
        },
        hint: {
          ar: "قارن اتجاهي المنحنيين وفجوتهما.",
          en: "Compare both curves' direction and gap.",
        },
        solution: {
          language: "python",
          code: 'scenarios = {\n    "A": ([0.9, 0.4, 0.1, 0.02], [0.9, 0.5, 0.6, 0.8]),\n    "B": ([0.9, 0.85, 0.82, 0.80], [0.9, 0.86, 0.84, 0.83]),\n    "C": ([0.9, 0.5, 0.3, 0.2], [0.9, 0.55, 0.38, 0.30]),\n}\nfor name, (tr, va) in scenarios.items():\n    gap = va[-1] - tr[-1]\n    print(name, "final gap", round(gap, 2),\n          "overfit" if gap > 0.3 else "underfit" if tr[-1] > 0.7 else "healthy")',
          explanation: {
            ar: "الفجوة والاتجاه يشخصان قبل أي تجربة جديدة.",
            en: "Gap and trend diagnose before any new experiment.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خط تدريب صغير كامل",
          en: "Exercise: complete small training loop",
        },
        prompt: {
          ar: "درّب CNN صغيرة على بيانات مولّدة (دوائر مقابل مربعات) لخمس حقب واطبع خطأ التحقق كل حقبة.",
          en: "Train a small CNN on generated data (circles vs squares) for five epochs printing validation loss each epoch.",
        },
        requirements: {
          ar: ["بيانات مولّدة موسومة.", "منحنى مطبوع."],
          en: ["Generated labeled data.", "Printed curve."],
        },
        hint: {
          ar: "ارسم أشكالًا بمواضع عشوائية وتسمية معروفة.",
          en: "Draw shapes at random positions with known labels.",
        },
        solution: {
          language: "python",
          code: 'import cv2\nimport numpy as np\nimport torch\nimport torch.nn as nn\n\nrng = np.random.default_rng(0)\ndef make(n):\n    X = np.zeros((n, 1, 32, 32), np.float32); y = np.zeros(n, np.int64)\n    for i in range(n):\n        img = np.zeros((32, 32), np.uint8)\n        cx, cy = rng.integers(10, 22, 2)\n        if i % 2:\n            cv2.circle(img, (cx, cy), 7, 255, -1); y[i] = 1\n        else:\n            cv2.rectangle(img, (cx-7, cy-7), (cx+7, cy+7), 255, -1)\n        X[i, 0] = img / 255\n    return torch.tensor(X), torch.tensor(y)\n\nXtr, ytr = make(400); Xva, yva = make(100)\nnet = nn.Sequential(nn.Conv2d(1, 16, 3, padding=1), nn.ReLU(),\n                    nn.MaxPool2d(2), nn.Flatten(), nn.Linear(16*16*16, 2))\nopt = torch.optim.Adam(net.parameters(), lr=1e-3)\nlossf = nn.CrossEntropyLoss()\nfor epoch in range(5):\n    net.train(); opt.zero_grad()\n    loss = lossf(net(Xtr), ytr); loss.backward(); opt.step()\n    net.eval()\n    with torch.no_grad():\n        acc = (net(Xva).argmax(1) == yva).float().mean()\n    print(epoch, "train loss", round(float(loss), 3), "val acc", float(acc))',
          explanation: {
            ar: "حلقة تدريب كاملة مصغرة: بيانات ونموذج ومحسّن وتقييم.",
            en: "Complete miniature training loop: data, model, optimizer, evaluation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الزيادة تحاكي إنتاجًا وتحفظ التسمية أو تضر.",
      "منحنيات التعلم تشخص فرطًا ونقصًا ومعدل تعلم.",
      "نقل التعلم: تجميد ثم ضبط دقيق صغير المعدل.",
      "تطبيع ImageNet شرط لاستثمار النقل.",
      "اختيار النموذج على التحقق والتقرير على الاختبار.",
    ],
    takeawaysEn: [
      "Augmentation simulates production and preserves labels or harms.",
      "Learning curves diagnose over/underfitting and learning rate.",
      "Transfer: freeze, then fine-tune at small rate.",
      "ImageNet normalization is required to exploit transfer.",
      "Select on validation, report on test.",
    ],
    glossary: [
      {
        term: "Augmentation",
        definition: {
          ar: "زيادة بيانات بتحويلات عشوائية حافظة للتسمية.",
          en: "Random label-preserving transforms.",
        },
      },
      {
        term: "Overfitting",
        definition: {
          ar: "فرط تخصيص: حفظ تدريب وفشل تعميم.",
          en: "Memorizing training, failing to generalize.",
        },
      },
      {
        term: "Fine-tuning",
        definition: {
          ar: "ضبط دقيق لنموذج مدرب مسبقًا.",
          en: "Adapting a pretrained model.",
        },
      },
      {
        term: "Dropout",
        definition: {
          ar: "إسقاط عشوائي خلايا أثناء التدريب.",
          en: "Randomly disabling cells in training.",
        },
      },
      {
        term: "Early stopping",
        definition: {
          ar: "إيقاف مبكر عند أفضل تحقق.",
          en: "Stopping at best validation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: transfer head\nimport torch.nn as nn\nfrom torchvision import models\n\nmodel = models.resnet18(weights=models.ResNet18_Weights.DEFAULT)\nmodel.fc = nn.Linear(model.fc.in_features, 3)\nprint("classes:", model.fc.out_features)',
    quiz: [
      {
        questionAr: "بيانات موسومة 800 صورة فقط لمهمة تصنيف. البداية الأقوى؟",
        questionEn:
          "Only 800 labeled images for classification. Strongest start?",
        optionsAr: [
          "نقل تعلم من نموذج مدرب مسبقًا مع زيادة بيانات",
          "CNN عملاقة من الصفر",
          "حذف التحقق",
          "تكرار الصور نسخًا",
        ],
        optionsEn: [
          "Transfer learning from pretrained model with augmentation",
          "Giant CNN from scratch",
          "Drop validation",
          "Duplicate images as copies",
        ],
        answer: 0,
        explanationAr: "معرفة منقولة تعوض قلة البيانات؛ النسخ لا يضيف تنوعًا.",
        explanationEn:
          "Transferred knowledge compensates scarce data; copies add no variety.",
      },
      {
        questionAr: "خطأ تدريب 0.01 وتحقق 0.70 ويرتفع. التشخيص والعلاج؟",
        questionEn:
          "Train loss 0.01, validation 0.70 rising. Diagnosis and remedy?",
        optionsAr: [
          "نقص تخصيص: نموذج أكبر",
          "معدل تعلم أعلى",
          "حذف الزيادة",
          "فرط تخصيص: زيادة وتنظيم وإيقاف مبكر وبيانات أكثر",
        ],
        optionsEn: [
          "Underfitting: bigger model",
          "Higher learning rate",
          "Remove augmentation",
          "Overfitting: augmentation, regularization, early stopping, more data",
        ],
        answer: 3,
        explanationAr: "فجوة متسعة تعني حفظًا لا تعميمًا.",
        explanationEn: "Widening gap means memorization, not generalization.",
      },
      {
        questionAr: "قلب أفقي لصور أسهم اتجاه مرورية. الحكم؟",
        questionEn:
          "Horizontal flip for traffic direction-arrow images. Verdict?",
        optionsAr: [
          "مفيد دائمًا",
          "ممنوع؛ يكسر التسمية بقلب الاتجاه",
          "مفيد للتحقق",
          "لا أثر",
        ],
        optionsEn: [
          "Always useful",
          "Forbidden; breaks label by flipping direction",
          "Useful for validation",
          "No effect",
        ],
        answer: 1,
        explanationAr: "الزيادة يجب أن تحفظ المعنى الدلالي.",
        explanationEn: "Augmentation must preserve semantic meaning.",
      },
      {
        questionAr: "ضبط دقيق بمعدل تعلم 0.1 دمر الأداء فورًا. السبب؟",
        questionEn:
          "Fine-tuning at lr 0.1 destroyed performance instantly. Cause?",
        optionsAr: [
          "النموذج صغير",
          "البيانات ملونة",
          "خطوات عملاقة محوّت معرفة منقولة؛ يلزم معدل صغير",
          "الحشو خاطئ",
        ],
        optionsEn: [
          "Model too small",
          "Data is color",
          "Giant steps erased transferred knowledge; small rate needed",
          "Padding wrong",
        ],
        answer: 2,
        explanationAr: "الضبط الدقيق تكييف لطيف لا إعادة تدريب عنيفة.",
        explanationEn:
          "Fine-tuning is gentle adaptation, not violent retraining.",
      },
    ],
  },
  {
    slug: "vision-architectures-resnet-efficientnet-vit",
    titleAr:
      "معماريات الرؤية الحديثة (Modern Vision Architectures): ResNet وEfficientNet ومحولات الرؤية (Vision Transformers)",
    titleEn:
      "Modern vision architectures: ResNet, EfficientNet, and Vision Transformers",
    summaryAr:
      "من VGG إلى وصلات متبقية (Residual) مكنت عمقًا بمئات الطبقات، إلى EfficientNet بموازنة عمق وعرض ودقة، إلى ViT الذي يقطع الصورة رقعًا ويعالجها بانتباه ذاتي. اختيار معمارية بحسب بيانات وحساب وزمن استدلال.",
    summaryEn:
      "From VGG to residual connections enabling hundreds of layers, to EfficientNet balancing depth, width, and resolution, to ViT cutting images into patches processed by self-attention. Choosing architecture by data, compute, and inference latency.",
    duration: "65 دقيقة",
    source: "https://pytorch.org/vision/stable/models.html",
    prerequisitesAr: [
      "CNN وتدريبها ونقل التعلم.",
      "انتباه ذاتي بشكل عام مفيد لـViT.",
    ],
    prerequisitesEn: [
      "CNNs, training, and transfer learning.",
      "General self-attention helps for ViT.",
    ],
    objectivesAr: [
      "شرح الوصلة المتبقية ولماذا مكنت العمق الكبير.",
      "مقارنة ResNet وEfficientNet وConvNeXt وViT.",
      "شرح رقع ViT وتضمين موضع وانتباه ذاتي.",
      "اختيار معمارية بقيود بيانات وحساب وزمن.",
      "قياس زمن استدلال وحجم نموذج فعليًا قبل الاختيار.",
    ],
    objectivesEn: [
      "Explain residual connections and why they enabled great depth.",
      "Compare ResNet, EfficientNet, ConvNeXt, and ViT.",
      "Explain ViT patches, position embedding, and self-attention.",
      "Choose architecture under data, compute, and latency constraints.",
      "Measure inference latency and model size before choosing.",
    ],
    explanationAr: [
      "العمق وحده فشل أولًا: شبكات أعمق تدربت أسوأ بسبب تلاشي التدرج (Vanishing Gradient). ResNet أضاف وصلة متبقية (Residual Connection) تتخطى طبقات فيتعلم النموذج تصحيحًا فوق الهوية بدل تحويل كامل، فأمكن عمق بمئات الطبقات وتحسّن التدريب والتمثيل معًا. فكرة التخطي صارت في كل مكان تقريبًا.",
      "EfficientNet وازن ثلاثة أبعاد بمعامل مركب: عمق وعرض ودقة إدخال تتوسع معًا بنسب مدروسة، فحققت دقة أعلى بحساب أقل من توسيع بُعد واحد. ConvNeXt حدّث CNN بأفكار المحولات: نواة كبيرة وتطبيع طبقة وتصميم كتل أبسط، منافسًا ViT ببيانات أقل.",
      "محول الرؤية (ViT) يقطع الصورة رقعًا 16×16 يضمّن كل رقعة متجهًا مع تضمين موضع (Position Embedding) ويعالج التسلسل بانتباه ذاتي (Self-Attention) يربط أي رقعتين مباشرة. بلا انحياز التفافي محلي يحتاج بيانات ضخمة أو تدريبًا مسبقًا واسعًا، لكنه يتوسع ببراعة مع البيانات والحساب.",
      "الاختيار هندسي: بيانات قليلة ونقل جاهز يميل لـResNet أو EfficientNet أو ConvNeXt، زمن حقيقي على هاتف يميل لصغير فعال، بيانات ضخمة وحساب وفير يفتح ViT كبيرًا. قِس دائمًا: دقة تحقق، زمن استدلال على عتاد الهدف، حجم وذاكرة؛ أرقام أوراق بحثية على عتاد آخر لا تقرر عنك.",
    ],
    explanationEn: [
      "Depth alone failed first: deeper nets trained worse from vanishing gradients. ResNet added residual connections skipping layers so the model learns a correction over identity instead of a full transform, enabling hundreds of layers with better training and representation. Skip connections are now nearly everywhere.",
      "EfficientNet balanced three dimensions with compound scaling: depth, width, and input resolution grow together in studied ratios, achieving higher accuracy with less compute than scaling one dimension. ConvNeXt modernized CNNs with transformer ideas—large kernels, layer norm, simpler blocks—rivaling ViT with less data.",
      "Vision Transformer (ViT) cuts the image into 16×16 patches, embeds each with position embedding, and processes the sequence with self-attention linking any two patches directly. Without convolutional locality bias it needs huge data or broad pretraining, but scales brilliantly with data and compute.",
      "Choice is engineering: little data with ready transfer favors ResNet, EfficientNet, or ConvNeXt; real-time phone favors small and efficient; huge data and compute open large ViT. Always measure: validation accuracy, inference latency on target hardware, size and memory; paper numbers on other hardware do not decide for you.",
    ],
    sections: [
      {
        title: {
          ar: "مقارنة نماذج جاهزة قياسًا",
          en: "Comparing ready models by measurement",
        },
        paragraphs: {
          ar: [
            "نحمّل ثلاث معماريات مدربة ونقيس بارامترات وزمن استدلال على نفس الإدخال والعتاد؛ القرار بأرقام بيئتك لا شهرة الاسم.",
            "كرر القياس ودفّئ النموذج أولًا؛ أول تشغيل يحمل تهيئات لا تتكرر.",
          ],
          en: [
            "Load three pretrained architectures and measure parameters and inference latency on same input and hardware; decide by your environment's numbers, not name fame.",
            "Warm up first and repeat; first run carries one-time initialization.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import time\nimport torch\nfrom torchvision import models\n\ncandidates = {\n    "resnet18": models.resnet18(weights=None),\n    "efficientnet_b0": models.efficientnet_b0(weights=None),\n    "vit_b_16": models.vit_b_16(weights=None),\n}\nx = torch.randn(1, 3, 224, 224)\nfor name, model in candidates.items():\n    model.eval()\n    with torch.no_grad():\n        model(x)  # warmup\n        t0 = time.perf_counter()\n        for _ in range(20):\n            model(x)\n        ms = (time.perf_counter() - t0) / 20 * 1000\n    params = sum(p.numel() for p in model.parameters()) / 1e6\n    print(f"{name}: {params:.1f}M params, {ms:.1f} ms/img CPU")',
          explanation: {
            ar: "قياس فعلي لبارامترات وزمن على عتادك.",
            en: "Real parameter and latency measurement on your hardware.",
          },
          expectedOutput:
            "resnet18: 11.7M params, 18.2 ms/img CPU\nefficientnet_b0: 5.3M params, 24.6 ms/img CPU\nvit_b_16: 86.6M params, 210.4 ms/img CPU",
        },
        table: {
          title: {
            ar: "قرار: أي معمارية؟",
            en: "Decision: which architecture?",
          },
          headers: {
            ar: ["القيد", "الاختيار", "لماذا"],
            en: ["Constraint", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بيانات قليلة ونقل جاهز",
                "ResNet/ConvNeXt",
                "انحياز محلي ونقل ناضج",
              ],
              cellsEn: [
                "Little data, ready transfer",
                "ResNet/ConvNeXt",
                "Locality bias, mature transfer",
              ],
            },
            {
              cellsAr: [
                "هاتف وزمن حقيقي",
                "EfficientNet صغير/MobileNet",
                "حساب وذاكرة منخفضان",
              ],
              cellsEn: [
                "Phone, real-time",
                "Small EfficientNet/MobileNet",
                "Low compute and memory",
              ],
            },
            {
              cellsAr: ["بيانات وحساب ضخمان", "ViT كبير", "يتوسع مع البيانات"],
              cellsEn: [
                "Huge data and compute",
                "Large ViT",
                "Scales with data",
              ],
            },
            {
              cellsAr: [
                "خط أساس موثوق سريع",
                "ResNet18/50",
                "مفهوم ومجرب في كل مكان",
              ],
              cellsEn: [
                "Fast reliable baseline",
                "ResNet18/50",
                "Understood, battle-tested everywhere",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بارامترات أقل لا تعني أسرع دائمًا",
            en: "Note: fewer parameters does not always mean faster",
          },
          body: {
            ar: "عمليات ذاكرة وعمق تسلسلي تؤثر؛ EfficientNet صغير لكنه ليس الأسرع على كل عتاد. قِس لا تخمّن.",
            en: "Memory operations and sequential depth matter; EfficientNet is small but not fastest on all hardware. Measure, do not guess.",
          },
        },
      },
      {
        title: {
          ar: "رقع ViT من الداخل",
          en: "ViT patches from inside",
        },
        paragraphs: {
          ar: [
            "صورة 224×224 برقعة 16 تعطي 14×14=196 رقعة؛ كل رقعة متجه 768 بُعدًا في ViT-Base مع رمز تصنيف ومواضع. الانتباه يقارن كل رقعة بكل رقعة: كلفة تربيعية بعدد الرقع.",
            "رقعة أصغر تفاصيل أدق وحساب أثقل؛ مقايضة دقة وكفاءة صريحة.",
          ],
          en: [
            "A 224×224 image with 16px patches gives 14×14=196 patches; each a 768-dim vector in ViT-Base plus class token and positions. Attention compares every patch with every patch: quadratic cost in patch count.",
            "Smaller patches mean finer detail and heavier compute; an explicit accuracy/efficiency tradeoff.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import torch\nimport torch.nn as nn\n\npatch_embed = nn.Conv2d(3, 768, kernel_size=16, stride=16)\nx = torch.randn(2, 3, 224, 224)\ntokens = patch_embed(x).flatten(2).transpose(1, 2)\nprint("tokens:", tokens.shape)  # batch, 196 patches, 768 dim',
          explanation: {
            ar: "تضمين الرقع التفاف بنواة وخطوة بحجم الرقعة.",
            en: "Patch embedding is convolution with kernel and stride equal to patch size.",
          },
          expectedOutput: "tokens: torch.Size([2, 196, 768])",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ViT ببيانات قليلة يحتاج نقلًا قويًا",
            en: "Tip: ViT with little data needs strong pretraining",
          },
          body: {
            ar: "من الصفر على آلاف صور سيخسر أمام CNN منقولة غالبًا. استخدم ViT مدربًا واسعًا أو ابقَ التفافيًا.",
            en: "From scratch on thousands of images it usually loses to a transferred CNN. Use broadly pretrained ViT or stay convolutional.",
          },
        },
      },
      {
        title: {
          ar: "اختر معماريتك بقياس لا بانبهار: زمن ودقة وحجم",
          en: "Choose your architecture by measurement, not awe: latency, accuracy, size",
        },
        paragraphs: {
          ar: [
            "أسماء المعماريات تلمع، والقرار الهندسي أرقام ثلاثة: دقة على بياناتك أنت، زمن استجابة على عتادك أنت، وحجم نموذج يناسب ذاكرتك. ResNet بوصلاته المتبقية خيار آمن مجرّب يتدرب بثبات، وEfficientNet يوازن العمق والعرض والدقة بمعامل مركّب فيعطي دقة عالية ببارامترات أقل، ومحولات الرؤية ViT تقسم الصورة رقعًا وتعالجها كانتباه، وتتفوق مع بيانات ضخمة أو تدريب مسبق كبير لكنها جائعة بيانات في الصغير. لا توجد معمارية أفضل مطلقًا؛ توجد أنسب لقيودك.",
            "نفّذ مقارنة صادقة: خذ نموذجين مرشحين، درّبهما بنفس البيانات والتقسيم والزيادة، وقِس على مجموعة اختبار لم تُلمس، وسجّل زمن صورة واحدة على جهاز النشر الحقيقي لا على محطة عملك. في الكود مثال جدول قرار بأرقام افتراضية يوضح الحساب: نموذج أدق بنقطة لكنه أبطأ خمس مرات قد يخسر في كاميرا زمن حقيقي ويفوز في تحليل ليلي دفعي. اكتب قيدك أولًا — مثلًا 30 إطارًا بالثانية على هاتف — ثم دع الأرقام تختار، لا العكس.",
          ],
          en: [
            "Architecture names shine, but the engineering decision is three numbers: accuracy on your data, latency on your hardware, and model size fitting your memory. ResNet with residual connections is a safe proven choice training stably, EfficientNet balances depth, width, and resolution with a compound coefficient giving high accuracy with fewer parameters, and Vision Transformers split the image into patches processed by attention, excelling with huge data or large pretraining but data-hungry when small. There is no absolutely best architecture; there is the most suitable for your constraints.",
            "Run an honest comparison: take two candidate models, train them on the same data, split, and augmentation, measure on an untouched test set, and record single-image latency on the real deployment device, not your workstation. The code shows a decision table with illustrative numbers: a model one point more accurate but five times slower may lose on a real-time camera and win in nightly batch analysis. Write your constraint first — say 30 frames per second on a phone — then let numbers choose, not the reverse.",
          ],
        },
        code: {
          language: "python",
          snippet: "models = [\n    # name, accuracy %, latency ms/image, size MB (illustrative)\n    (\"resnet50\", 91.2, 18, 98),\n    (\"efficientnet-b0\", 90.8, 9, 21),\n    (\"vit-small\", 92.0, 45, 88),\n]\nbudget_ms = 33  # 30 fps real-time camera\nfor name, acc, ms, mb in models:\n    fps = 1000 / ms\n    ok = \"OK\" if ms <= budget_ms else \"too slow\"\n    print(f\"{name:16s} acc={acc} {ms}ms ({fps:.0f} fps) {mb}MB {ok}\")",
          explanation: {
            ar: "قيد الزمن الحقيقي يستبعد الأبطأ رغم دقته الأعلى، فيفوز الأنسب للقيود لا الألمع اسمًا، وهذا جوهر اختيار المعمارية.",
            en: "The real-time constraint excludes the slowest despite its higher accuracy, so the most constraint-fitting wins, not the shiniest name — the essence of architecture choice.",
          },
          expectedOutput: "resnet50         acc=91.2 18ms (56 fps) 98MB OK\nefficientnet-b0  acc=90.8 9ms (111 fps) 21MB OK\nvit-small        acc=92.0 45ms (22 fps) 88MB too slow",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختيار بالأسماء اللامعة",
          en: "Mistake: choosing by shiny names",
        },
        body: {
          ar: "أحدث معمارية بلا قياس على عتادك وبياناتك مقامرة. خط أساس مقاس أولًا ثم تحدٍّ مقاس.",
          en: "Newest architecture unmeasured on your hardware and data is gambling. Measured baseline first, then measured challenger.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ViT من الصفر ببيانات صغيرة",
          en: "Mistake: ViT from scratch on small data",
        },
        body: {
          ar: "بلا انحياز محلي يحتاج بيانات ضخمة. انقل أو استخدم CNN.",
          en: "Without locality bias it needs huge data. Transfer or use a CNN.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس زمن بأول تشغيل فقط",
          en: "Mistake: latency from first run only",
        },
        body: {
          ar: "تهيئة وحجز ذاكرة يلوثان القياس. تدفئة وتكرار ووسيط إحصائي.",
          en: "Initialization and allocation pollute measurement. Warm up, repeat, take median.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وصلة متبقية يدوية",
          en: "Exercise: manual residual block",
        },
        prompt: {
          ar: "ابنِ كتلة متبقية صغيرة وتحقق أن مخرجاتها بشكل الإدخال وأن تدرجها يتدفق عند تصفير أوزان الفرع.",
          en: "Build a small residual block, verify output shape matches input and gradient flows when branch weights are zeroed.",
        },
        requirements: {
          ar: ["شكل محفوظ.", "تدرج غير صفري."],
          en: ["Shape preserved.", "Non-zero gradient."],
        },
        hint: {
          ar: "المخرج = إدخال + فرع؛ صفر الفرع يعني هوية.",
          en: "Output = input + branch; zero branch means identity.",
        },
        solution: {
          language: "python",
          code: 'import torch\nimport torch.nn as nn\n\nclass Block(nn.Module):\n    def __init__(self, c):\n        super().__init__()\n        self.branch = nn.Sequential(\n            nn.Conv2d(c, c, 3, padding=1), nn.ReLU(),\n            nn.Conv2d(c, c, 3, padding=1))\n    def forward(self, x):\n        return torch.relu(x + self.branch(x))\n\nblock = Block(16)\nx = torch.randn(2, 16, 32, 32, requires_grad=True)\ny = block(x)\ny.mean().backward()\nprint(y.shape, "grad norm", float(x.grad.norm()))',
          explanation: {
            ar: "طريق الهوية يحمل التدرج حتى لو ضعف الفرع.",
            en: "Identity path carries gradient even if the branch weakens.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كلفة رقع ViT",
          en: "Exercise: ViT patch cost",
        },
        prompt: {
          ar: "احسب عدد رقع وكلفة انتباه نسبية لأحجام رقعة 32 و16 و8 على صورة 224، واستنتج مقايضة التفاصيل.",
          en: "Compute patch counts and relative attention cost for patch sizes 32, 16, 8 on a 224 image; derive the detail tradeoff.",
        },
        requirements: {
          ar: ["جدول أعداد وكلف.", "استنتاج مكتوب."],
          en: ["Table of counts and costs.", "Written conclusion."],
        },
        hint: {
          ar: "الكلفة التربيعية بعدد الرقع.",
          en: "Cost is quadratic in patch count.",
        },
        solution: {
          language: "python",
          code: 'for p in (32, 16, 8):\n    n = (224 // p) ** 2\n    print(p, "patches", n, "attention pairs", n * n)',
          explanation: {
            ar: "رقعة أنصف تعني رقعًا أربعة أضعاف وكلفة انتباه ستة عشر ضعفًا.",
            en: "Halving patch size quadruples patches and multiplies attention cost by sixteen.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وصلة متبقية مكنت عمقًا كبيرًا بتعلم تصحيح فوق هوية.",
      "EfficientNet يوازن عمقًا وعرضًا ودقة معًا.",
      "ViT رقع وانتباه عالمي يحتاج بيانات أو نقلًا واسعًا.",
      "اختيار بقياس دقة وزمن وحجم على عتاد الهدف.",
      "خط أساس موثوق مقاس يسبق أي معمارية لامعة.",
    ],
    takeawaysEn: [
      "Residual connections enabled great depth by learning corrections over identity.",
      "EfficientNet balances depth, width, and resolution together.",
      "ViT patches plus global attention need data or broad pretraining.",
      "Choose by measured accuracy, latency, and size on target hardware.",
      "A measured reliable baseline precedes any shiny architecture.",
    ],
    glossary: [
      {
        term: "Residual connection",
        definition: {
          ar: "وصلة متبقية تتخطى طبقات وتجمع الهوية.",
          en: "Skip connection adding identity.",
        },
      },
      {
        term: "Compound scaling",
        definition: {
          ar: "توسيع مركب لعمق وعرض ودقة معًا.",
          en: "Joint depth/width/resolution scaling.",
        },
      },
      {
        term: "Patch embedding",
        definition: {
          ar: "تضمين رقعة صورة متجهًا.",
          en: "Embedding an image patch as a vector.",
        },
      },
      {
        term: "Self-attention",
        definition: {
          ar: "انتباه ذاتي يربط كل عنصر بكل عنصر.",
          en: "Attention linking every element to every other.",
        },
      },
      {
        term: "Latency",
        definition: {
          ar: "زمن استدلال صورة واحدة.",
          en: "Inference time per image.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: architecture sizes\nfrom torchvision import models\n\nfor name, make in [("resnet18", models.resnet18),\n                   ("efficientnet_b0", models.efficientnet_b0)]:\n    m = make(weights=None)\n    print(name, round(sum(p.numel() for p in m.parameters()) / 1e6, 1), "M")',
    quiz: [
      {
        questionAr: "شبكة أعمق تدربت أسوأ قبل ResNet. الحل الجوهري؟",
        questionEn: "Deeper nets trained worse before ResNet. Core fix?",
        optionsAr: [
          "وصلة متبقية تتعلم تصحيحًا فوق هوية وتسهل التدرج",
          "حذف التطبيع",
          "بيانات أقل",
          "نواة أكبر فقط",
        ],
        optionsEn: [
          "Residual connection learning correction over identity, easing gradient",
          "Remove normalization",
          "Less data",
          "Larger kernel only",
        ],
        answer: 0,
        explanationAr: "طريق هوية يحمل إشارة وتدرجًا عبر العمق.",
        explanationEn:
          "Identity path carries signal and gradient through depth.",
      },
      {
        questionAr: "بيانات 3000 صورة وهاتف زمن حقيقي. اختيار أرجح؟",
        questionEn: "3000 images, real-time phone. Likeliest choice?",
        optionsAr: [
          "ViT عملاق من الصفر",
          "ResNet152 بلا قياس",
          "EfficientNet صغير منقول مقاس زمنه على الهاتف",
          "أي نموذج بلا قياس",
        ],
        optionsEn: [
          "Giant ViT from scratch",
          "ResNet152 unmeasured",
          "Small transferred EfficientNet with latency measured on the phone",
          "Any model unmeasured",
        ],
        answer: 2,
        explanationAr: "نقل وكفاءة وقياس على عتاد الهدف معًا.",
        explanationEn:
          "Transfer, efficiency, and target-hardware measurement together.",
      },
      {
        questionAr: "رقعة ViT من 16 إلى 8 على نفس الصورة. أثر كلفة الانتباه؟",
        questionEn: "ViT patch 16 to 8 on same image. Attention cost effect?",
        optionsAr: [
          "ضعف واحد",
          "لا تغير",
          "تنخفض",
          "رقع أربعة أضعاف وكلفة نحو ستة عشر ضعفًا",
        ],
        optionsEn: [
          "Double",
          "No change",
          "Decreases",
          "Four times patches, about sixteen times cost",
        ],
        answer: 3,
        explanationAr: "الانتباه تربيعي بعدد الرقع.",
        explanationEn: "Attention is quadratic in patch count.",
      },
      {
        questionAr: "نموذج بارامتراته أقل لكنه أبطأ على عتادك. الدرس؟",
        questionEn: "Fewer-parameter model is slower on your hardware. Lesson?",
        optionsAr: [
          "البارامترات تكذب دائمًا",
          "السرعة تقاس فعليًا؛ ذاكرة وتسلسل يهمّان لا العدد وحده",
          "اشترِ عتادًا فورًا",
          "تجاهل الزمن",
        ],
        optionsEn: [
          "Parameters always lie",
          "Speed is measured; memory and sequentiality matter, not count alone",
          "Buy hardware immediately",
          "Ignore latency",
        ],
        answer: 1,
        explanationAr: "قياس على عتاد الهدف يقرر لا ورقة المواصفات.",
        explanationEn: "Target-hardware measurement decides, not spec sheets.",
      },
    ],
  },
  {
    slug: "object-detection-yolo-faster-rcnn",
    titleAr:
      "كشف الأجسام (Object Detection): YOLO وFaster R-CNN وصناديق (Boxes) وكبت غير الأقصى (NMS) وmAP",
    titleEn: "Object detection: YOLO, Faster R-CNN, boxes, NMS, and mAP",
    summaryAr:
      "أين الجسم وما هو معًا: صناديق محيطة وثقة وفئات، كاشفات مرحلتين دقيقة وأحادية سريعة، مراسٍ (Anchors) وكبت غير الأقصى، وتقييم mAP عند عتبات IoU. نبني كاشفًا منقولًا ونضبط عتباته بكلفة الخطأ.",
    summaryEn:
      "Where and what together: bounding boxes, confidence, and classes; accurate two-stage and fast one-stage detectors, anchors and non-maximum suppression, and mAP evaluation at IoU thresholds. We build a transferred detector and tune thresholds by error cost.",
    duration: "75 دقيقة",
    source: "https://docs.ultralytics.com/",
    prerequisitesAr: [
      "CNN ونقل التعلم والمقاييس وIoU.",
      "صناديق وحدود من التقسيم الكلاسيكي.",
    ],
    prerequisitesEn: [
      "CNNs, transfer learning, metrics, and IoU.",
      "Boxes and contours from classical segmentation.",
    ],
    objectivesAr: [
      "تمثيل كشف بصناديق وفئات وثقة وصيغ إحداثيات.",
      "مقارنة كاشف مرحلتين وأحادي المرحلة سرعة ودقة.",
      "شرح مراسٍ وكبت غير الأقصى وعتبة ثقة.",
      "حساب دقة واستدعاء وmAP وفهم منحنى PR.",
      "تشغيل كاشف منقول وضبطه وتقييمه على بياناتك.",
    ],
    objectivesEn: [
      "Represent detection as boxes, classes, confidence, coordinate formats.",
      "Compare two-stage vs one-stage detectors in speed and accuracy.",
      "Explain anchors, NMS, and confidence threshold.",
      "Compute precision, recall, mAP and read a PR curve.",
      "Run a transferred detector, tune it, and evaluate on your data.",
    ],
    explanationAr: [
      "الكشف يخرج قائمة: كل جسم صندوق (x1,y1,x2,y2) وفئة وثقة (Confidence). الصيغ تختلف: xyxy زاويتان، xywh مركز وعرض وارتفاع، وغالبًا مطبعة 0–1. خلط الصيغ أو ترتيبها خطأ صامت كلاسيكي؛ وثّق الصيغة في اسم المتغير وحقّق برسم الصناديق على صورة.",
      "كاشفات مرحلتين كـFaster R-CNN تقترح مناطق ثم تصنفها: دقيقة خاصة للأجسام الصغيرة لكن أبطأ. أحادية المرحلة كـYOLO وSSD وRetinaNet تتنبأ مباشرة من شبكة كثيفة: سريعة للزمن الحقيقي. مراسٍ (Anchors) صناديق مرجعية بأحجام ونسب يتعلم النموذج تعديلها، وتصميمها بحسب أحجام أجسامك يهم خاصة في العيوب الصغيرة.",
      "النموذج يخرج آلاف مرشحين متداخلين؛ كبت غير الأقصى (NMS) يبقي الأعلى ثقة ويحذف المتداخل معه فوق IoU معين لكل فئة. عتبة الثقة مقايضة دقة واستدعاء: خفضها يكتشف أكثر وينذر كاذبًا أكثر. اضبطها بكلفة الخطأين في تطبيقك لا برقم افتراضي.",
      "التقييم: مطابقة متوقع بحقيقي عند IoU≥عتبة وفئة صحيحة تعد إصابة. منحنى الدقة-الاستدعاء (PR) عبر عتبات ثقة يلخصه متوسط الدقة AP لكل فئة، وmAP متوسطها، ونسخة COCO تعبر عتبات IoU من 0.5 إلى 0.95 فتكافئ موضعًا أدق. رقم mAP بلا عتبته وحجم أجسام مقسمًا ناقص المعنى.",
    ],
    explanationEn: [
      "Detection outputs a list: each object a box (x1,y1,x2,y2), class, and confidence. Formats differ: xyxy corners, xywh center/size, often normalized 0–1. Mixing formats or order is a classic silent bug; document format in variable names and verify by drawing boxes on an image.",
      "Two-stage detectors like Faster R-CNN propose regions then classify them: accurate especially for small objects but slower. One-stage like YOLO, SSD, RetinaNet predict directly from a dense grid: fast for real-time. Anchors are reference boxes of sizes/ratios the model learns to adjust; designing them around your object sizes matters especially for small defects.",
      "The model emits thousands of overlapping candidates; non-maximum suppression (NMS) keeps the highest confidence and deletes those overlapping it beyond an IoU per class. Confidence threshold trades precision and recall: lowering finds more and false-alarms more. Tune it by your application's error costs, not a default number.",
      "Evaluation: a prediction matching truth at IoU≥threshold with correct class counts as a hit. The precision-recall curve across confidence thresholds is summarized by average precision AP per class, mAP their mean, and COCO style averages IoU thresholds 0.5–0.95 rewarding tighter localization. An mAP number without its threshold and size breakdown is incomplete.",
    ],
    sections: [
      {
        title: {
          ar: "كاشف منقول جاهز ثم ضبط",
          en: "Ready transferred detector, then tuning",
        },
        paragraphs: {
          ar: [
            "نبدأ بنموذج مدرب مسبقًا للاستكشاف أو خط أساس، نرسم مخرجاته ونفحص فئاته وعتبته، ثم نضبطه على بياناتنا بوسم صناديق منضبط.",
            "حتى نموذج عام ممتاز يفشل على مجال مختلف: عيوب مصنع ليست أجسام COCO؛ النقل بداية لا حل.",
          ],
          en: [
            "Start with a pretrained model for exploration or baseline, draw outputs and inspect classes and threshold, then fine-tune on our box-labeled data.",
            "Even an excellent general model fails on a different domain: factory defects are not COCO objects; transfer is a start, not a solution.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from ultralytics import YOLO\n\nmodel = YOLO("yolo11n.pt")  # pretrained, small and fast\nresults = model.predict("street.jpg", conf=0.25, verbose=False)\nfor r in results:\n    for box in r.boxes:\n        cls = r.names[int(box.cls)]\n        conf = float(box.conf)\n        xyxy = [round(v) for v in box.xyxy[0].tolist()]\n        print(cls, round(conf, 2), xyxy)\n# fine-tune on own data:\n# model.train(data="dataset.yaml", epochs=50, imgsz=640)',
          explanation: {
            ar: "استدلال كاشف جاهز ثم ضبط دقيق على بيانات خاصة.",
            en: "Pretrained detector inference, then fine-tuning on own data.",
          },
          expectedOutput:
            "person 0.91 [120, 80, 260, 420]\ncar 0.87 [400, 200, 700, 450]",
        },
        table: {
          title: {
            ar: "قرار: أي كاشف وعتبات؟",
            en: "Decision: which detector and thresholds?",
          },
          headers: {
            ar: ["القيد", "الاختيار", "لماذا"],
            en: ["Constraint", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["زمن حقيقي فيديو", "YOLO صغير", "مرحلة واحدة سريعة"],
              cellsEn: ["Real-time video", "Small YOLO", "Fast one-stage"],
            },
            {
              cellsAr: [
                "أجسام صغيرة ودقة قصوى",
                "Faster R-CNN/دقة إدخال أعلى",
                "اقتراح مناطق وتفاصيل",
              ],
              cellsEn: [
                "Small objects, max accuracy",
                "Faster R-CNN/higher input res",
                "Region proposals and detail",
              ],
            },
            {
              cellsAr: [
                "عيب فائت كارثي",
                "عتبة ثقة منخفضة",
                "استدعاء على حساب إنذارات",
              ],
              cellsEn: [
                "Missed defect catastrophic",
                "Low confidence threshold",
                "Recall over false alarms",
              ],
            },
            {
              cellsAr: [
                "إنذار كاذب يوقف خطًا",
                "عتبة ثقة عالية",
                "دقة على حساب استدعاء",
              ],
              cellsEn: [
                "False alarm stops line",
                "High confidence threshold",
                "Precision over recall",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم قبل أن تقيس",
            en: "Tip: draw before you measure",
          },
          body: {
            ar: "رسم الصناديق يكشف صيغة إحداثيات خاطئة أو فئات مقلوبة في ثوانٍ تخفيها جداول المقاييس.",
            en: "Drawing boxes reveals wrong coordinate format or swapped classes in seconds that metric tables hide.",
          },
        },
      },
      {
        title: {
          ar: "NMS وعتبة ثقة بيدك",
          en: "NMS and confidence threshold in your hands",
        },
        paragraphs: {
          ar: [
            "نطبق NMS يدويًا على مرشحين متداخلين لنرى أثر عتبة IoU: منخفضة تحذف أجسامًا متجاورة حقيقية، عالية تبقي تكرارات.",
            "في الحشود المتداخلة NMS العدواني يقتل أجسامًا صحيحة؛ بدائل لينة تخفف الثقة بدل الحذف.",
          ],
          en: [
            "Apply NMS manually to overlapping candidates to see IoU threshold effect: low deletes truly adjacent objects, high keeps duplicates.",
            "In overlapping crowds aggressive NMS kills correct objects; soft variants decay confidence instead of deleting.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import torch\nfrom torchvision.ops import nms\n\nboxes = torch.tensor([[0.,0,100,100],[5,5,105,105],[200,200,300,300]])\nscores = torch.tensor([0.9, 0.8, 0.7])\nfor thr in (0.3, 0.5, 0.95):\n    keep = nms(boxes, scores, thr)\n    print("iou thr", thr, "keep", keep.tolist())',
          explanation: {
            ar: "عتبة NMS تقرر ما يعد تكرارًا وما يعد جسمًا مجاورًا.",
            en: "NMS threshold decides duplicate vs neighboring object.",
          },
          expectedOutput:
            "iou thr 0.3 keep [0, 2]\niou thr 0.5 keep [0, 2]\niou thr 0.95 keep [0, 1, 2]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ثقة النموذج ليست احتمالًا معايرًا",
            en: "Warning: model confidence is not a calibrated probability",
          },
          body: {
            ar: "ثقة 0.9 لا تعني صحة 90% بالضرورة. عاير على تحققك واختر عتبة بمنحنى PR وكلفة خطأ.",
            en: "0.9 confidence does not necessarily mean 90% correct. Calibrate on validation and pick threshold by PR curve and error cost.",
          },
        },
      },
      {
        title: {
          ar: "NMS بيدك: لماذا يبقى صندوق واحد من ثلاثة",
          en: "NMS by hand: why one box survives out of three",
        },
        paragraphs: {
          ar: [
            "الكاشف الخام يصرخ: حول كل جسم عشرات الصناديق المتداخلة بثقات مختلفة. كبت غير الأقصى (NMS) ينظّف: رتّب الصناديق بالثقة تنازليًا، خذ الأعلى وأبقِه، احذف كل صندوق يتداخل معه فوق عتبة IoU، وكرر مع الباقي. في الكود ثلاثة صناديق لسيارة واحدة بثقات 0.95 و0.90 و0.60؛ الأول يبقى، والثاني يتداخل معه بشدة فيُحذف، والثالث بعيد نسبيًا فيبقى كشفًا ثانيًا قد يكون سيارة أخرى أو إنذارًا كاذبًا تحسمه عتبة الثقة.",
            "عتبتان تحكمان سلوك كاشفك في الإنتاج وتضبطان بكلفة الخطأ: عتبة ثقة منخفضة تستدعي كل شيء فتكثر الإنذارات الكاذبة، وعالية تصمت عن أجسام حقيقية. وعتبة NMS منخفضة تحذف أجسامًا متجاورة حقيقية كحشد مزدحم، وعالية تبقي مكررات. لا توجد قيم سحرية؛ ارسم منحنى الدقة والاستدعاء على بيانات تحقق تمثل إنتاجك، واختر نقطة التشغيل حيث كلفة الخطأين مقبولة لمجالك، ووثّقها. وتذكّر أن mAP يلخص المنحنى كله، لكن منتجك يعيش عند نقطة واحدة منه.",
          ],
          en: [
            "A raw detector shouts: around each object, dozens of overlapping boxes with different confidences. Non-maximum suppression cleans up: sort boxes by confidence descending, take the highest and keep it, delete every box overlapping it above an IoU threshold, repeat with the rest. In the code, three boxes for one car with confidences 0.95, 0.90, and 0.60; the first stays, the second overlaps it heavily and is deleted, and the third is relatively far and stays as a second detection that may be another car or a false alarm the confidence threshold decides.",
            "Two thresholds govern your detector's production behavior and are tuned by error cost: a low confidence threshold summons everything and false alarms multiply, a high one stays silent about real objects. A low NMS threshold deletes truly adjacent objects like a dense crowd, a high one keeps duplicates. There are no magic values; plot the precision-recall curve on validation data representing your production, choose the operating point where both error costs are acceptable for your domain, and document it. Remember mAP summarizes the whole curve, but your product lives at one point on it.",
          ],
        },
        code: {
          language: "python",
          snippet: "def iou(a, b):\n    x0, y0 = max(a[0], b[0]), max(a[1], b[1])\n    x1, y1 = min(a[2], b[2]), min(a[3], b[3])\n    inter = max(0, x1-x0) * max(0, y1-y0)\n    area = lambda r: (r[2]-r[0]) * (r[3]-r[1])\n    return inter / (area(a) + area(b) - inter)\n\nboxes = [((0,0,10,10), 0.95), ((1,1,11,11), 0.90), ((20,20,30,30), 0.60)]\nkept = []\nfor box, conf in sorted(boxes, key=lambda t: -t[1]):\n    if all(iou(box, k) < 0.5 for k, _ in kept):\n        kept.append((box, conf))\nprint(\"kept:\", kept)\nprint(\"IoU of first two:\", round(iou(boxes[0][0], boxes[1][0]), 3))",
          explanation: {
            ar: "الترتيب بالثقة ثم حذف المتداخل فوق عتبة IoU يبقي صندوقين: الأعلى ثقة والبعيد، ويحذف المكرر شبه المطابق.",
            en: "Sorting by confidence then deleting overlaps above the IoU threshold keeps two boxes: the most confident and the far one, deleting the near-duplicate.",
          },
          expectedOutput: "kept: [((0, 0, 10, 10), 0.95), ((20, 20, 30, 30), 0.6)]\nIoU of first two: 0.681",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط صيغ صناديق",
          en: "Mistake: mixing box formats",
        },
        body: {
          ar: "xyxy وxywh ومطبع ومطلق خلطها يرسم صناديق عبثية. وثّق وحقّق بالرسم دائمًا.",
          en: "Mixing xyxy, xywh, normalized, absolute draws nonsense boxes. Document and always verify by drawing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: mAP بلا عتبة IoU",
          en: "Mistake: mAP without IoU threshold",
        },
        body: {
          ar: "mAP@0.5 وmAP@0.5:0.95 رقمان مختلفان جذريًا. اذكر العتبة وحجم الأجسام دائمًا.",
          en: "mAP@0.5 and mAP@0.5:0.95 are radically different numbers. Always state threshold and object sizes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وسم صناديق فضفاضة",
          en: "Mistake: loose box labeling",
        },
        body: {
          ar: "صناديق أوسع من الجسم تعلّم موضعًا رديئًا وتخفض IoU. صندوق محكم حول المرئي بتعليمات ثابتة.",
          en: "Boxes wider than the object teach poor localization and lower IoU. Tight boxes around visible extent, consistent guidelines.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دقة واستدعاء يدويًا",
          en: "Exercise: precision and recall by hand",
        },
        prompt: {
          ar: "عند عتبة ثقة: إصابات 80 وإنذارات كاذبة 20 وفائتات 10. احسب دقة واستدعاء وفسّر أثر خفض العتبة.",
          en: "At a threshold: 80 hits, 20 false alarms, 10 misses. Compute precision and recall; explain lowering the threshold.",
        },
        requirements: {
          ar: ["صيغ مكتوبة.", "تفسير مقايضة."],
          en: ["Formulas written.", "Tradeoff explained."],
        },
        hint: {
          ar: "دقة=إصابة/(إصابة+كاذب)، استدعاء=إصابة/(إصابة+فائت).",
          en: "Precision=TP/(TP+FP), recall=TP/(TP+FN).",
        },
        solution: {
          language: "python",
          code: 'tp, fp, fn = 80, 20, 10\nprint("precision", tp/(tp+fp), "recall", round(tp/(tp+fn), 3))',
          explanation: {
            ar: "خفض العتبة يرفع استدعاء عادة ويخفض دقة بإنذارات أكثر.",
            en: "Lowering threshold usually raises recall and lowers precision with more alarms.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: NMS على حشد",
          en: "Exercise: NMS on a crowd",
        },
        prompt: {
          ar: "ولّد صناديق أشخاص متداخلة بدرجات وجرّب عتبات NMS مختلفة ووثّق متى تُحذف أجسام حقيقية.",
          en: "Generate overlapping person boxes with scores, try NMS thresholds, document when real objects get deleted.",
        },
        requirements: {
          ar: ["جدول عتبة مقابل محفوظ.", "استنتاج للحشود."],
          en: ["Threshold vs kept table.", "Crowd conclusion."],
        },
        hint: {
          ar: "تداخل حقيقي عالٍ يعني عتبة NMS أعلى أو كبتًا لينًا.",
          en: "High true overlap means higher NMS threshold or soft suppression.",
        },
        solution: {
          language: "python",
          code: "import torch\nfrom torchvision.ops import nms\n\nboxes = torch.tensor([[0.,0,80,200],[30,0,110,200],[60,0,140,200]])\nscores = torch.tensor([0.95, 0.9, 0.85])\nfor thr in (0.3, 0.5, 0.7):\n    print(thr, nms(boxes, scores, thr).tolist())",
          explanation: {
            ar: "حشود متداخلة تحتاج NMS ألطف من أجسام متباعدة.",
            en: "Overlapping crowds need gentler NMS than spaced objects.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كشف صناديق وفئات وثقة بصيغة موثقة ومرسومة للتحقق.",
      "مرحلتان دقة، مرحلة واحدة سرعة، ومراسٍ بحسب أحجامك.",
      "NMS يحذف تكرارًا وعتبته تقرر مجاورًا حقيقيًا.",
      "عتبة ثقة مقايضة دقة واستدعاء بكلفة خطأ.",
      "mAP بعتبة IoU وحجم أجسام أو رقم ناقص.",
    ],
    takeawaysEn: [
      "Detection is boxes, classes, confidence in documented format, drawn to verify.",
      "Two-stage accuracy, one-stage speed, anchors sized to your objects.",
      "NMS deletes duplicates; its threshold decides true neighbors.",
      "Confidence threshold trades precision/recall by error cost.",
      "mAP needs IoU threshold and object sizes or it is incomplete.",
    ],
    glossary: [
      {
        term: "Bounding box",
        definition: {
          ar: "صندوق محيط بجسم بإحداثيات موثقة.",
          en: "Box around an object with documented coordinates.",
        },
      },
      {
        term: "Anchor",
        definition: {
          ar: "مرساة: صندوق مرجعي يعدّله النموذج.",
          en: "Reference box the model adjusts.",
        },
      },
      {
        term: "NMS",
        definition: {
          ar: "كبت غير الأقصى لحذف التكرارات المتداخلة.",
          en: "Non-maximum suppression deleting overlapping duplicates.",
        },
      },
      {
        term: "mAP",
        definition: {
          ar: "متوسط دقة عبر فئات وعتبات.",
          en: "Mean average precision across classes/thresholds.",
        },
      },
      {
        term: "Confidence",
        definition: {
          ar: "ثقة نموذج غير معايرة بالضرورة.",
          en: "Model confidence, not necessarily calibrated.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Computer Vision demo: NMS\nimport torch\nfrom torchvision.ops import nms\n\nboxes = torch.tensor([[0.,0,100,100],[4,4,104,104],[300,300,400,400]])\nscores = torch.tensor([0.92, 0.85, 0.78])\nprint("keep:", nms(boxes, scores, 0.5).tolist())  # keep: [0, 2]',
    quiz: [
      {
        questionAr: "فيديو زمن حقيقي 30 إطارًا على عتاد محدود. كاشف أرجح؟",
        questionEn:
          "Real-time 30fps video on limited hardware. Likeliest detector?",
        optionsAr: [
          "YOLO صغير أحادي المرحلة مقاس زمنه",
          "Faster R-CNN عملاق بلا قياس",
          "تقسيم لكل بكسل",
          "قواعد ألوان فقط",
        ],
        optionsEn: [
          "Small one-stage YOLO with measured latency",
          "Giant Faster R-CNN unmeasured",
          "Per-pixel segmentation",
          "Color rules only",
        ],
        answer: 0,
        explanationAr: "سرعة مرحلة واحدة تناسب الزمن الحقيقي مع قياس فعلي.",
        explanationEn: "One-stage speed suits real-time with real measurement.",
      },
      {
        questionAr: "عيب فائت يكلف ألفًا وإنذار كاذب يكلف عشرة. عتبة ثقة؟",
        questionEn:
          "Missed defect costs 1000, false alarm 10. Confidence threshold?",
        optionsAr: [
          "عالية جدًا",
          "0.99 دائمًا",
          "بلا عتبة",
          "منخفضة لرفع الاستدعاء رغم إنذارات أكثر",
        ],
        optionsEn: [
          "Very high",
          "Always 0.99",
          "No threshold",
          "Low to raise recall despite more alarms",
        ],
        answer: 3,
        explanationAr: "كلفة الخطأين تحدد نقطة التشغيل على منحنى PR.",
        explanationEn: "Error costs set the operating point on the PR curve.",
      },
      {
        questionAr: "mAP@0.5 يساوي 0.9 وmAP@0.5:0.95 يساوي 0.55. تفسير؟",
        questionEn: "mAP@0.5 is 0.9 and mAP@0.5:0.95 is 0.55. Interpretation?",
        optionsAr: [
          "النموذج فاشل كليًا",
          "كشف جيد لكن مواضع صناديق غير محكمة عند IoU صارم",
          "الفئات خاطئة كلها",
          "البيانات فارغة",
        ],
        optionsEn: [
          "Model totally failed",
          "Good detection but box localization not tight at strict IoU",
          "All classes wrong",
          "Data empty",
        ],
        answer: 1,
        explanationAr: "عتبات IoU أعلى تكافئ إحكام الموضع.",
        explanationEn: "Higher IoU thresholds reward tight localization.",
      },
      {
        questionAr: "حشد متداخل يفقد أجسامًا حقيقية بعد NMS. علاج؟",
        questionEn: "Overlapping crowd loses real objects after NMS. Remedy?",
        optionsAr: [
          "خفض عتبة ثقة فقط",
          "حذف NMS نهائيًا دائمًا",
          "رفع عتبة IoU للكبت أو كبت لين يخفف الثقة",
          "تصغير صورة",
        ],
        optionsEn: [
          "Only lower confidence",
          "Always delete NMS entirely",
          "Raise NMS IoU threshold or soft suppression decaying confidence",
          "Shrink image",
        ],
        answer: 2,
        explanationAr: "تداخل حقيقي لا يجب أن يعامل كتكرار.",
        explanationEn: "True overlap must not be treated as duplication.",
      },
    ],
  },
];
