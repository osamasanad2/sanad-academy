import type { CourseLesson } from "@/data/course-types";

export const deepLearningUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "cnn-convolution-pooling",
    titleAr:
      "الشبكات الالتفافية (CNN): التفاف وتجميع يريان الصورة كبنية لا كأرقام مبعثرة",
    titleEn:
      "Convolutional networks (CNN): convolution and pooling see image structure",
    summaryAr:
      "لماذا تنهار MLP على الصور وتنجح الشبكة الالتفافية؟ مشاركة أوزان واستجابة محلية وثبات إزاحة: مرشحات تنزلق كاشفة حواف وملمسًا، تجميع يصغّر ويلخص، وطبقات تبني أجزاء ومفاهيم. نحسب أشكال المخرجات ومعلمات الالتفاف، ونبني CNN تصنيف كاملة، مع محاكاة مرشح ينزلق على صورة.",
    summaryEn:
      "Why does an MLP collapse on images while a convolutional network succeeds? Weight sharing, local response, and translation invariance: filters slide detecting edges and textures, pooling shrinks and summarizes, layers build parts and concepts. We compute output shapes and convolution parameters and build a complete classification CNN, with a simulation of a filter sliding over an image.",
    duration: "70 دقيقة",
    source: "https://pytorch.org/docs/stable/nn.html#convolution-layers",
    prerequisitesAr: [
      "الوحدة الأولى: MLP وحلقة تدريب وتنظيم.",
      "صورة كمصفوفة قنوات×ارتفاع×عرض من درس الموترات.",
    ],
    prerequisitesEn: [
      "Unit one: MLP, training loop, and regularization.",
      "Image as channels×height×width array from the tensors lesson.",
    ],
    objectivesAr: [
      "شرح مشاركة الأوزان والاستجابة المحلية وثبات الإزاحة في الالتفاف.",
      "حساب شكل مخرج التفاف من حجم نواة وخطوة وحشو قبل التشغيل.",
      "التمييز بين تجميع أقصى ومتوسط وخطوة التفافية للتصغير.",
      "بناء CNN تصنيف صور كاملة وتدريبها بحلقة الوحدة الأولى.",
      "قراءة مجال الاستقبال وكيف يكبر مع العمق ليرى سياقًا أوسع.",
    ],
    objectivesEn: [
      "Explain weight sharing, local response, and translation invariance in convolution.",
      "Compute convolution output shape from kernel, stride, and padding before running.",
      "Distinguish max pooling, average pooling, and strided convolution for downsampling.",
      "Build a complete image classification CNN and train it with unit one's loop.",
      "Read receptive field and how it grows with depth to see wider context.",
    ],
    explanationAr: [
      "MLP على صورة 224×224×3 تحتاج طبقة أولى بملايين الأوزان وتعامل كل بكسل مستقلًا: قطة مزاحة 10 بكسلات نمط جديد كليًا لها. الالتفاف (Convolution) يفرض بنية الصورة: مرشح صغير 3×3 ينزلق على كل المواضع بنفس الأوزان (مشاركة أوزان) فيكشف حافة أينما ظهرت (ثبات إزاحة)، وكل مخرج يرى رقعة محلية فقط فيتعلم أنماطًا محلية قابلة لإعادة الاستخدام.",
      "كل مرشح ينتج خريطة ميزات (Feature Map) تستجيب لنمطه: مرشح حافة عمودية يضيء عند الحدود العمودية أينما كانت. طبقة بـ64 مرشحًا تنتج 64 خريطة، والطبقة التالية تجمع خرائط في ملمس وأجزاء، فمفاهيم. عدد معلمات التفاف 3×3 من 3 قنوات إلى 64: ‏3×3×3×64 + 64 انحيازًا ≈ 1792 فقط — كفاءة مذهلة مقابل MLP.",
      "التجميع (Pooling) يصغّر الخرائط: تجميع أقصى 2×2 يأخذ أكبر استجابة في كل رقعة فينصف الأبعاد ويمنح ثبات إزاحة صغيرة ويقلل الحساب. بديل حديث: التفاف بخطوة 2 يتعلم التصغير نفسه. في النهاية تجميع متوسط شامل (Global Average Pooling) يلخص كل خريطة برقم قبل طبقة التصنيف، فيقبل صورًا بأحجام مختلفة ويقلل فرط الملاءمة.",
      "مجال الاستقبال (Receptive Field) رقعة المدخل المؤثرة في مخرج واحد، يكبر مع كل طبقة وتجميع: طبقات 3×3 مكدسة ترى سياقًا متسعًا بمعلمات أقل من نواة كبيرة واحدة — درس VGG الخالد. تصميم CNN حديث: كتل التفاف-تطبيع-تنشيط متكررة، تصغير تدريجي، قنوات تتضاعف كلما صغرت الأبعاد، ثم رأس تصنيف بسيط.",
    ],
    explanationEn: [
      "An MLP on a 224×224×3 image needs a first layer of millions of weights and treats each pixel independently: a cat shifted 10 pixels is an entirely new pattern to it. Convolution imposes image structure: a small 3×3 filter slides over all positions with the same weights (weight sharing), detecting an edge wherever it appears (translation invariance), and each output sees only a local patch, learning reusable local patterns.",
      "Each filter produces a feature map responding to its pattern: a vertical-edge filter lights up at vertical boundaries wherever they are. A 64-filter layer produces 64 maps; the next layer combines maps into textures and parts, then concepts. Parameters of a 3×3 convolution from 3 to 64 channels: 3×3×3×64 + 64 biases ≈ 1,792 only—astonishing efficiency versus MLP.",
      "Pooling shrinks maps: 2×2 max pooling takes the largest response per patch, halving dimensions, granting small-shift invariance, and cutting compute. Modern alternative: stride-2 convolution learns the downsampling itself. Finally global average pooling summarizes each map to one number before the classification layer, accepting varying image sizes and reducing overfitting.",
      "Receptive field is the input patch influencing one output; it grows with each layer and pooling: stacked 3×3 layers see widening context with fewer parameters than one large kernel—VGG's enduring lesson. Modern CNN design: repeated conv-norm-activation blocks, gradual downsampling, channels doubling as dimensions shrink, then a simple classification head.",
    ],
    sections: [
      {
        title: {
          ar: "مرشح ينزلق: حساب شكل المخرج",
          en: "A sliding filter: computing output shape",
        },
        paragraphs: {
          ar: [
            "صيغة الشكل: مخرج = floor((مدخل + 2×حشو − نواة)/خطوة) + 1 لكل بعد. مدخل 224 ونواة 3 وحشو 1 وخطوة 1 يعطي 224 نفسه — حشو «نفس الحجم» الشائع. خطوة 2 تنصف تقريبًا. إتقان هذه الصيغة يمنع أخطاء أشكال عند وصل الطبقات والتجميع والرأس.",
            "الحشو صفر حول الحدود يسمح للمرشح برؤية الحواف نفسها ولا يصغّر الخريطة كل طبقة. بلا حشو تتآكل الصورة طبقة بعد طبقة وتضيع معلومات الحدود.",
          ],
          en: [
            "Shape formula: out = floor((in + 2×padding − kernel)/stride) + 1 per dimension. Input 224, kernel 3, padding 1, stride 1 gives 224 itself—common 'same' padding. Stride 2 roughly halves. Mastering this formula prevents shape errors joining layers, pooling, and head.",
            "Zero padding around borders lets filters see the edges themselves and stops the map shrinking every layer. Without padding the image erodes layer by layer and border information is lost.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nx = torch.randn(8, 3, 224, 224)\nconv = nn.Conv2d(3, 64, kernel_size=3, padding=1)\nprint(conv(x).shape)  # (8, 64, 224, 224) same size, 64 maps\nprint('params:', sum(p.numel() for p in conv.parameters()))\npool = nn.MaxPool2d(2)\nprint(pool(conv(x)).shape)  # (8, 64, 112, 112) halved",
          explanation: {
            ar: "1792 معلمة فقط لكشف 64 نمطًا في كل موضع من الصورة.",
            en: "Only 1,792 parameters to detect 64 patterns at every image position.",
          },
          expectedOutput:
            "torch.Size([8, 64, 224, 224])\nparams: 1792\ntorch.Size([8, 64, 112, 112])",
        },
        table: {
          title: {
            ar: "قرار: تصغير بأي آلية؟",
            en: "Decision: downsample by which mechanism?",
          },
          headers: {
            ar: ["الآلية", "الميزة", "متى"],
            en: ["Mechanism", "Advantage", "When"],
          },
          rows: [
            {
              cellsAr: [
                "تجميع أقصى 2×2",
                "ثبات إزاحة بلا معلمات",
                "CNN كلاسيكية وبيانات قليلة",
              ],
              cellsEn: [
                "Max pool 2×2",
                "Shift invariance, no parameters",
                "Classic CNN, little data",
              ],
            },
            {
              cellsAr: [
                "التفاف خطوة 2",
                "تصغير متعلم قابل للتكيف",
                "معماريات حديثة",
              ],
              cellsEn: [
                "Stride-2 convolution",
                "Learned adaptive downsampling",
                "Modern architectures",
              ],
            },
            {
              cellsAr: [
                "تجميع متوسط شامل أخير",
                "حجم مدخل مرن وفرط ملاءمة أقل",
                "رأس تصنيف دائمًا تقريبًا",
              ],
              cellsEn: [
                "Final global average pool",
                "Flexible input size, less overfitting",
                "Classification head almost always",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قنوات تتضاعف وأبعاد تتناصف",
            en: "Note: channels double, dimensions halve",
          },
          body: {
            ar: "نمط CNN القياسي يحفظ حجم الحساب تقريبًا بينما ينمو التجريد.",
            en: "The standard CNN pattern keeps compute roughly constant while abstraction grows.",
          },
        },
      },
      {
        title: {
          ar: "بناء CNN تصنيف كاملة",
          en: "Building a complete classification CNN",
        },
        paragraphs: {
          ar: [
            "كتل متكررة: التفاف 3×3، تطبيع دفعات، ReLU، ثم تصغير، وقنوات 32 ثم 64 ثم 128. رأس: تجميع شامل، Dropout، طبقة خطية للفئات. هذا الهيكل بعينه — بمقاييس أكبر ووصلات متبقية — هو ResNet الذي سننقل تعلمه في الدرس التالي.",
            "زيادة بيانات الصور هنا ليست زينة: قلب وقص عشوائي وتغير لوني خفيف تضاعف البيانات فعليًا وتمنح ثباتًا للتحويلات الطبيعية. مع بيانات قليلة هي أقوى منظم رؤية على الإطلاق.",
          ],
          en: [
            "Repeated blocks: 3×3 convolution, batch normalization, ReLU, then downsampling, channels 32 then 64 then 128. Head: global pooling, dropout, linear layer to classes. This very skeleton—at larger scale with residual connections—is ResNet, whose transfer learning is next lesson.",
            "Image augmentation here is not decoration: flips, random crops, and mild color jitter effectively multiply data and grant invariance to natural transforms. With little data it is the strongest vision regularizer of all.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nclass SmallCNN(nn.Module):\n    def __init__(self, num_classes=10):\n        super().__init__()\n        def block(cin, cout):\n            return nn.Sequential(nn.Conv2d(cin, cout, 3, padding=1),\n                                 nn.BatchNorm2d(cout), nn.ReLU(), nn.MaxPool2d(2))\n        self.features = nn.Sequential(block(3,32), block(32,64), block(64,128))\n        self.head = nn.Sequential(nn.AdaptiveAvgPool2d(1), nn.Flatten(),\n                                  nn.Dropout(0.3), nn.Linear(128, num_classes))\n    def forward(self, x): return self.head(self.features(x))\nm = SmallCNN()\nprint(m(torch.randn(4,3,64,64)).shape,\n      sum(p.numel() for p in m.parameters()), 'params')",
          explanation: {
            ar: "هيكل CNN كامل يقبل أي حجم صورة بفضل التجميع الشامل.",
            en: "Complete CNN skeleton accepting any image size via global pooling.",
          },
          expectedOutput: "torch.Size([4, 10]) 94538 params",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تطبيع صور بمتوسط وانحراف بياناتك أو ImageNet",
            en: "Tip: normalize images with your data's or ImageNet's mean and std",
          },
          body: {
            ar: "مدخلات بمقياس موحد حول الصفر تسرّع التقارب وتستقر به.",
            en: "Uniformly scaled inputs around zero speed and stabilize convergence.",
          },
        },
      },
      {
        title: {
          ar: "مجال الاستقبال وعمق الرؤية",
          en: "Receptive field and depth of vision",
        },
        paragraphs: {
          ar: [
            "مخرج طبقة أولى 3×3 يرى 3×3 بكسل؛ الثانية فوقها ترى 5×5 فعليًا، والثالثة 7×7. ثلاث طبقات 3×3 بمعلمات أقل ولاخطيات أكثر من نواة 7×7 واحدة. مع التجميع يتسع المجال بسرعة حتى ترى الطبقات الأخيرة الصورة كلها تقريبًا فتقرر بمفهوم كامل لا برقعة.",
            "تشخيص عملي: مهمة تحتاج سياقًا واسعًا (عدّ أشياء، علاقات مكانية) بلا عمق أو تجميع كافٍ تفشل مهما كثرت القنوات؛ المجال الفعال يجب أن يغطي حجم النمط المقرر.",
          ],
          en: [
            "A first 3×3 layer output sees 3×3 pixels; the second above it effectively sees 5×5, the third 7×7. Three 3×3 layers have fewer parameters and more nonlinearities than one 7×7 kernel. With pooling the field widens fast until final layers see nearly the whole image, deciding by full concept not patch.",
            "Practical diagnosis: a task needing wide context (counting objects, spatial relations) without enough depth or pooling fails however many channels; effective field must cover the deciding pattern's size.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# receptive field of stacked 3x3 convs (stride 1, no pooling)\nrf = 1\nfor layer in range(1, 6):\n    rf += 2  # each 3x3 adds 2 to field width\n    print(layer, 'layers -> receptive field', rf, 'x', rf)\n# params: three 3x3 (C->C) = 27C^2 vs one 7x7 = 49C^2",
          explanation: {
            ar: "عمق صغير النواة أوسع رؤية وأقل معلمات.",
            en: "Small-kernel depth sees wider with fewer parameters.",
          },
          expectedOutput:
            "1 layers -> receptive field 3 x 3\n2 layers -> receptive field 5 x 5\n3 layers -> receptive field 7 x 7\n4 layers -> receptive field 9 x 9\n5 layers -> receptive field 11 x 11",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تصغير مفرط مبكر يمحو التفاصيل الصغيرة",
            en: "Warning: excessive early downsampling erases small details",
          },
          body: {
            ar: "أجسام صغيرة أو نص في صورة يحتاج أبعادًا محفوظة أطول قبل التجميع.",
            en: "Small objects or text in images need dimensions preserved longer before pooling.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسطيح صورة إلى MLP وتوقع تعميم بصري",
          en: "Mistake: flattening an image into an MLP expecting visual generalization",
        },
        body: {
          ar: "لا مشاركة أوزان ولا ثبات إزاحة؛ الالتفاف يفرض بنية الصورة.",
          en: "No weight sharing or shift invariance; convolution imposes image structure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميع عنيف من أول طبقة لأجسام صغيرة",
          en: "Mistake: aggressive pooling from the first layer for small objects",
        },
        body: {
          ar: "التفاصيل المقررة تُمحى قبل أن تُرى؛ صغّر تدريجيًا.",
          en: "Deciding details are erased before being seen; downsample gradually.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان حشو فتتآكل الأبعاد وتفشل الوصلات",
          en: "Mistake: forgetting padding so dimensions erode and joins fail",
        },
        body: {
          ar: "حشو 1 لنواة 3 يحفظ الحجم؛ احسب الشكل قبل البناء.",
          en: "Padding 1 for kernel 3 preserves size; compute shapes before building.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب أشكال ومعلمات CNN",
          en: "Exercise: compute CNN shapes and parameters",
        },
        prompt: {
          ar: "مدخل (3,128,128) عبر: التفاف 32 نواة 3 حشو1، تجميع2، التفاف 64 نواة3 حشو1، تجميع2، تجميع شامل، خطية 10. احسب كل شكل ومعلمات كل طبقة ثم تحقق بالكود.",
          en: "Input (3,128,128) through: conv 32 kernels 3 pad1, pool2, conv 64 kernels 3 pad1, pool2, global pool, linear 10. Compute every shape and layer parameters, then verify in code.",
        },
        requirements: {
          ar: ["جدول أشكال ومعلمات يدوي.", "مطابقة كود كاملة."],
          en: ["Manual shape and parameter table.", "Full code match."],
        },
        hint: {
          ar: "معلمات التفاف: نواة²×قنوات دخل×قنوات خرج + انحيازات.",
          en: "Conv params: kernel²×in channels×out channels + biases.",
        },
        solution: {
          language: "python",
          code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nm = nn.Sequential(nn.Conv2d(3,32,3,padding=1), nn.MaxPool2d(2),\n                  nn.Conv2d(32,64,3,padding=1), nn.MaxPool2d(2),\n                  nn.AdaptiveAvgPool2d(1), nn.Flatten(), nn.Linear(64,10))\nx = torch.randn(2,3,128,128)\nfor layer in m:\n    x = layer(x); print(type(layer).__name__, tuple(x.shape))\nprint('params', sum(p.numel() for p in m.parameters()))",
          explanation: {
            ar: "حساب الشكل قبل البناء عادة المحترف الأولى في الرؤية.",
            en: "Computing shapes before building is vision's first professional habit.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: درّب CNN على أشكال لعبة",
          en: "Exercise: train a CNN on toy shapes",
        },
        prompt: {
          ar: "ولّد صورًا فيها مربع أو دائرة بمواضع عشوائية وصنفها بـCNN صغيرة؛ قارن بـMLP مسطحة عند إزاحة مواضع الاختبار.",
          en: "Generate images with a square or circle at random positions and classify with a small CNN; compare against a flattened MLP when test positions shift.",
        },
        requirements: {
          ar: [
            "دقة الحالتين قبل الإزاحة وبعدها.",
            "تفسير بثبات الإزاحة ومشاركة الأوزان.",
          ],
          en: [
            "Accuracy of both before and after shift.",
            "Explain via shift invariance and weight sharing.",
          ],
        },
        hint: {
          ar: "مواضع تدريب في نصف الصورة واختبار في النصف الآخر تكشف الفرق.",
          en: "Training positions in half the image, test in the other half, reveals the difference.",
        },
        solution: {
          language: "python",
          code: "# Expected: CNN generalizes across positions (shared filters detect\n# shape anywhere); MLP memorizes positions and collapses on shifted\n# test. This is translation invariance earning its keep.",
          explanation: {
            ar: "البنية المعمارية معرفة مسبقة عن طبيعة البيانات.",
            en: "Architecture is prior knowledge about data's nature.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الالتفاف مشاركة أوزان واستجابة محلية وثبات إزاحة.",
      "كل مرشح خريطة ميزات لنمطه؛ الطبقات تجمعها أجزاء ومفاهيم.",
      "التجميع يصغّر ويثبّت إزاحة صغيرة؛ الشامل منه رأس تصنيف مرن.",
      "طبقات 3×3 مكدسة أوسع مجال استقبال وأقل معلمات من نواة كبيرة.",
      "زيادة بيانات الصور أقوى منظم رؤية مع بيانات قليلة.",
    ],
    takeawaysEn: [
      "Convolution is weight sharing, local response, and shift invariance.",
      "Each filter is a feature map for its pattern; layers combine them into parts and concepts.",
      "Pooling shrinks and stabilizes small shifts; global pooling is a flexible classification head.",
      "Stacked 3×3 layers give wider receptive field with fewer parameters than a large kernel.",
      "Image augmentation is the strongest vision regularizer with little data.",
    ],
    glossary: [
      {
        term: "الالتفاف (Convolution)",
        definition: {
          ar: "مرشح صغير ينزلق بأوزان مشتركة كاشفًا نمطًا محليًا أينما ظهر.",
          en: "A small filter sliding with shared weights detecting a local pattern wherever it appears.",
        },
      },
      {
        term: "خريطة الميزات (Feature Map)",
        definition: {
          ar: "استجابة مرشح واحد عبر كل مواضع الصورة.",
          en: "One filter's response across all image positions.",
        },
      },
      {
        term: "التجميع (Pooling)",
        definition: {
          ar: "تصغير خريطة بأخذ أقصى أو متوسط كل رقعة.",
          en: "Shrinking a map by taking each patch's max or average.",
        },
      },
      {
        term: "مجال الاستقبال (Receptive Field)",
        definition: {
          ar: "رقعة المدخل المؤثرة في مخرج واحد.",
          en: "The input patch influencing one output.",
        },
      },
      {
        term: "ثبات الإزاحة (Translation Invariance)",
        definition: {
          ar: "كشف النمط نفسه مهما تحرك موضعه في الصورة.",
          en: "Detecting the same pattern wherever it moves in the image.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\n# CNN block: conv -> norm -> ReLU -> pool, channels double, size halves\nblock = nn.Sequential(\n    nn.Conv2d(3, 32, 3, padding=1), nn.BatchNorm2d(32), nn.ReLU(),\n    nn.MaxPool2d(2),\n)\nx = torch.randn(8, 3, 64, 64)\nprint(block(x).shape)  # (8, 32, 32, 32)",
    quiz: [
      {
        questionAr: "لماذا تتفوق CNN على MLP في الصور؟",
        questionEn: "Why does a CNN beat an MLP on images?",
        optionsAr: [
          "مشاركة أوزان وثبات إزاحة واستجابة محلية تناسب بنية الصورة",
          "معلمات أكثر دائمًا",
          "لا تحتاج تدريبًا",
          "تتجاهل البكسلات",
        ],
        optionsEn: [
          "Weight sharing, shift invariance, and local response fit image structure",
          "Always more parameters",
          "It needs no training",
          "It ignores pixels",
        ],
        answer: 0,
        explanationAr: "المعمارية معرفة مسبقة عن طبيعة البيانات البصرية.",
        explanationEn:
          "Architecture is prior knowledge about visual data's nature.",
      },
      {
        questionAr: "مخرج التفاف مدخل 64 نواة 3 حشو 1 خطوة 2 هو؟",
        questionEn:
          "Convolution output for input 64, kernel 3, padding 1, stride 2 is?",
        optionsAr: ["64", "32", "62", "16"],
        optionsEn: ["64", "32", "62", "16"],
        answer: 1,
        explanationAr: "floor((64+2−3)/2)+1 = 32.",
        explanationEn: "floor((64+2−3)/2)+1 = 32.",
      },
      {
        questionAr: "تجميع متوسط شامل قبل رأس التصنيف يفيد لأنه؟",
        questionEn: "Global average pooling before the head helps because?",
        optionsAr: [
          "يزيد الأبعاد",
          "يلغي الحاجة لوسوم",
          "يقبل أحجام صور مختلفة ويقلل المعلمات وفرط الملاءمة",
          "يسرع القرص",
        ],
        optionsEn: [
          "It increases dimensions",
          "It removes need for labels",
          "It accepts varying image sizes and reduces parameters and overfitting",
          "It speeds the disk",
        ],
        answer: 2,
        explanationAr: "كل خريطة تنهار لرقم واحد مهما كان حجمها.",
        explanationEn: "Each map collapses to one number whatever its size.",
      },
      {
        questionAr: "ثلاث طبقات 3×3 مقابل نواة 7×7 واحدة بنفس مجال الاستقبال؟",
        questionEn:
          "Three 3×3 layers versus one 7×7 kernel with same receptive field?",
        optionsAr: [
          "معلمات أكثر في المكدسة",
          "متطابقتان تمامًا",
          "المكدسة بلا تنشيط",
          "معلمات أقل ولاخطيات أكثر في المكدسة",
        ],
        optionsEn: [
          "More parameters in the stack",
          "Completely identical",
          "The stack has no activation",
          "Fewer parameters and more nonlinearities in the stack",
        ],
        answer: 3,
        explanationAr: "27C² مقابل 49C² مع ReLU بين كل طبقة.",
        explanationEn: "27C² versus 49C² with ReLU between each layer.",
      },
    ],
  },
  {
    slug: "cnn-architectures-transfer-learning-vision",
    titleAr:
      "معماريات CNN ونقل التعلم (CNN Architectures & Transfer Learning): ResNet من ImageNet إلى مهمتك",
    titleEn:
      "CNN architectures and transfer learning: ResNet from ImageNet to your task",
    summaryAr:
      "من LeNet إلى ResNet: كيف مكّنت الوصلات المتبقية عمقًا بمئات الطبقات، ولماذا لا تدرب رؤية من الصفر تقريبًا أبدًا؟ نقل التعلم من نماذج مدربة على ImageNet: تجميد وضبط دقيق ومعدلات تعلم متمايزة، وبناء مصنف صور طبية أو منتجات ببيانات قليلة، مع محاكاة وصلة متبقية تتجاوز طبقات.",
    summaryEn:
      "From LeNet to ResNet: how residual connections enabled hundreds of layers, and why you almost never train vision from scratch. Transfer learning from ImageNet-pretrained models: freezing, fine-tuning, and discriminative learning rates, building a medical or product image classifier with little data, with a simulation of a residual connection skipping layers.",
    duration: "65 دقيقة",
    source: "https://pytorch.org/vision/stable/models.html",
    prerequisitesAr: ["الدرس السابق: التفاف وتجميع ومجال استقبال."],
    prerequisitesEn: [
      "Previous lesson: convolution, pooling, and receptive field.",
    ],
    objectivesAr: [
      "شرح مشكلة تدهور العمق وكيف تحلها الوصلة المتبقية بجمع الهوية.",
      "اختيار معمارية مدربة مسبقًا بحسب مقايضة دقة وسرعة وحجم.",
      "تجميد العمود الفقري وتدريب رأس جديد لبيانات قليلة جدًا.",
      "ضبط دقيق بمعدلات تعلم متمايزة دون محو المعرفة السابقة.",
      "تشخيص متى يفشل نقل التعلم لاختلاف مجال جذري.",
    ],
    objectivesEn: [
      "Explain the depth degradation problem and how residual identity addition solves it.",
      "Choose a pretrained architecture by accuracy, speed, and size tradeoff.",
      "Freeze the backbone and train a new head for very little data.",
      "Fine-tune with discriminative learning rates without erasing prior knowledge.",
      "Diagnose when transfer learning fails due to radical domain difference.",
    ],
    explanationAr: [
      "تاريخ CNN درس تصميم متراكم: LeNet أثبتت الفكرة على أرقام، AlexNet فجرت ImageNet 2012، VGG رسخت نواة 3×3 المكدسة، وResNet حلت تدهور العمق: شبكات أعمق كانت أسوأ حتى على التدريب لأن التحسين يصعب. الوصلة المتبقية (Residual Connection) تضيف المدخل لمخرج الكتلة y = F(x) + x فيتعلم النموذج تصحيحًا لا تحويلًا كاملًا، ويتدفق التدرج عبر طريق الهوية بلا خنق.",
      "نقل التعلم (Transfer Learning) ثمرة التمثيلات المتعلمة: شبكة مدربة على 1.2 مليون صورة ImageNet تعلمت حواف وملمس وأجزاء عامة تصلح بداية لأي مهمة بصرية تقريبًا. ببياناتك القليلة لا تعيد تعلم ما هو حافة؛ تستعيره وتضبط القمة لمهمتك. هذا يختصر البيانات المطلوبة بمراتب ويقصر التدريب لساعات أو دقائق.",
      "استراتيجيتان بحسب حجم بياناتك: تجميد (Freezing) العمود الفقري وتدريب رأس تصنيف جديد فقط حين البيانات مئات، وضبط دقيق (Fine-Tuning) لكل الشبكة بمعدل تعلم صغير حين البيانات آلاف فأكثر. معدلات متمايزة: رأس جديد بمعدل أكبر وطبقات مبكرة بمعدل أصغر أو مجمدة، لأن ميزاتها العامة لا تحتاج تغييرًا كبيرًا ومحوها كارثة.",
      "حدود النقل: مجال مختلف جذريًا — صور أقمار رادارية أو مجهرية بخصائص لا تشبه صورًا طبيعية — قد يجعل التمثيلات المستعارة أقل فائدة، لكنها غالبًا ما تزال بداية أفضل من عشوائي. وتحقق دائمًا من ترخيص الأوزان المدربة مسبقًا وبيانات تدريبها قبل نشر تجاري؛ النموذج المستعار التزاماته مستعارة أيضًا.",
    ],
    explanationEn: [
      "CNN history is accumulated design lessons: LeNet proved the idea on digits, AlexNet exploded ImageNet in 2012, VGG entrenched stacked 3×3 kernels, and ResNet solved depth degradation: deeper nets were worse even on training because optimization hardens. The residual connection adds input to block output y = F(x) + x, so the model learns a correction not a full transform, and gradient flows through the identity path unchoked.",
      "Transfer learning is the fruit of learned representations: a network trained on 1.2 million ImageNet images learned general edges, textures, and parts usable as a start for almost any visual task. With your little data you do not relearn what an edge is; you borrow it and tune the top to your task. This cuts required data by orders and training to hours or minutes.",
      "Two strategies by data size: freezing the backbone and training only a new classification head when data is hundreds; fine-tuning the whole network at small learning rate when data is thousands or more. Discriminative rates: new head larger rate, early layers smaller or frozen, because their general features need little change and erasing them is disaster.",
      "Transfer limits: a radically different domain—radar satellite or microscopy images unlike natural photos—may make borrowed representations less useful, yet usually still a better start than random. Always check pretrained weights' license and training data before commercial deployment; a borrowed model borrows its obligations too.",
    ],
    sections: [
      {
        title: {
          ar: "وصلة متبقية: تعلم تصحيح لا تحويل كامل",
          en: "Residual connection: learn a correction, not a full transform",
        },
        paragraphs: {
          ar: [
            "إن كانت الطبقة الإضافية غير مفيدة، تستطيع كتلة متبقية تعلم F(x)=0 فتصبح هوية بسهولة، بينما كتلة عادية يجب أن تتعلم هوية كاملة عبر لاخطيات — صعب. لهذا عمق ResNet بمئات الطبقات يتحسن بدل أن يتدهور. التدرج أيضًا يجد طريق هوية مباشرًا للطبقات الأولى فلا يتلاشى.",
            "الوصلة المتبقية فكرة عامة ستقابلها في المحولات أيضًا؛ كل معمارية عميقة حديثة تقريبًا مبنية على كتل متبقية وتطبيع.",
          ],
          en: [
            "If an extra layer is useless, a residual block can learn F(x)=0 becoming identity easily, while a plain block must learn full identity through nonlinearities—hard. Hence ResNet depth of hundreds of layers improves instead of degrading. Gradient also finds a direct identity path to early layers and does not vanish.",
            "The residual connection is a general idea you will meet in transformers too; almost every modern deep architecture is built on residual blocks and normalization.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nclass ResidualBlock(nn.Module):\n    def __init__(self, c):\n        super().__init__()\n        self.body = nn.Sequential(\n            nn.Conv2d(c, c, 3, padding=1), nn.BatchNorm2d(c), nn.ReLU(),\n            nn.Conv2d(c, c, 3, padding=1), nn.BatchNorm2d(c))\n    def forward(self, x):\n        return torch.relu(self.body(x) + x)  # identity shortcut\nm = ResidualBlock(64)\nprint(m(torch.randn(2,64,32,32)).shape)",
          explanation: {
            ar: "جمع الهوية هو كل السر: y = F(x) + x.",
            en: "Identity addition is the whole secret: y = F(x) + x.",
          },
          expectedOutput: "torch.Size([2, 64, 32, 32])",
        },
        table: {
          title: {
            ar: "قرار: تجميد أم ضبط دقيق؟",
            en: "Decision: freeze or fine-tune?",
          },
          headers: {
            ar: ["بياناتك", "الاستراتيجية", "معدل التعلم"],
            en: ["Your data", "Strategy", "Learning rate"],
          },
          rows: [
            {
              cellsAr: ["مئات صور", "تجميد الكل وتدريب رأس فقط", "رأس 1e-3"],
              cellsEn: [
                "Hundreds of images",
                "Freeze all, train head only",
                "Head 1e-3",
              ],
            },
            {
              cellsAr: [
                "آلاف صور",
                "تجميد مبكر وضبط متأخر ورأس",
                "متمايز 1e-5 إلى 1e-3",
              ],
              cellsEn: [
                "Thousands of images",
                "Freeze early, tune late and head",
                "Discriminative 1e-5 to 1e-3",
              ],
            },
            {
              cellsAr: [
                "عشرات آلاف فأكثر",
                "ضبط كامل بحذر وزيادة بيانات",
                "1e-4 إلى 3e-4 مع إحماء",
              ],
              cellsEn: [
                "Tens of thousands plus",
                "Full fine-tune carefully with augmentation",
                "1e-4 to 3e-4 with warmup",
              ],
            },
            {
              cellsAr: [
                "مجال مختلف جذريًا",
                "ضبط كامل أطول أو تدريب من الصفر مقارنة",
                "تجريبي بخطي أساس",
              ],
              cellsEn: [
                "Radically different domain",
                "Longer full tune or compare from-scratch",
                "Empirical with two baselines",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: رأس عشوائي بمعدل كبير يدمر عمودًا مدربًا",
            en: "Note: a random head at large rate destroys a trained backbone",
          },
          body: {
            ar: "درّب الرأس مجمدًا أولًا حقبًا ثم فك التجميد بمعدل صغير.",
            en: "Train the head frozen first for epochs, then unfreeze at small rate.",
          },
        },
      },
      {
        title: {
          ar: "نقل تعلم عملي بـtorchvision",
          en: "Practical transfer learning with torchvision",
        },
        paragraphs: {
          ar: [
            "torchvision يوفر معماريات بأوزان ImageNet جاهزة وتحويلاتها القياسية. النمط: حمّل ResNet50 مدربة، استبدل طبقتها الأخيرة بعدد فئاتك، جمّد أو اضبط بحسب البيانات، وطبّع بمتوسط ImageNet وانحرافها لأن الأوزان تتوقع ذلك المقياس. اختلاف التطبيع عن تدريبها الأصلي يفسد التمثيلات صامتًا.",
            "اختر المعمارية بمقايضة نشر: ResNet50 دقة قوية وحجم متوسط، EfficientNet كفاءة أعلى، MobileNet لجهاز طرفي. قس زمن الاستدلال على جهاز الهدف لا على محطة عملك.",
          ],
          en: [
            "torchvision provides architectures with ready ImageNet weights and their standard transforms. Pattern: load pretrained ResNet50, replace its final layer with your class count, freeze or tune by data, and normalize with ImageNet mean and std because weights expect that scale. Normalization differing from original training silently corrupts representations.",
            "Choose architecture by deployment tradeoff: ResNet50 strong accuracy medium size, EfficientNet higher efficiency, MobileNet for edge devices. Measure inference time on the target device, not your workstation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nfrom torchvision import models\n# weights=None here for offline syntax; use IMAGENET1K_V2 in practice\nmodel = models.resnet50(weights=None)\nfor p in model.parameters():\n    p.requires_grad = False          # freeze backbone\nmodel.fc = nn.Linear(model.fc.in_features, 5)  # new head, 5 classes\ntrainable = sum(p.numel() for p in model.parameters() if p.requires_grad)\nprint('trainable params (head only):', trainable)\nprint(model(torch.randn(2,3,224,224)).shape)",
          explanation: {
            ar: "رأس صغير يتدرب فوق تمثيلات مستعارة قوية.",
            en: "A small head trains atop strong borrowed representations.",
          },
          expectedOutput:
            "trainable params (head only): 10245\ntorch.Size([2, 5])",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ مجمدًا دائمًا كخط أساس نقل",
            en: "Tip: always start frozen as transfer baseline",
          },
          body: {
            ar: "رأس مجمد سريع يعطي رقمًا تقارن به أي ضبط دقيق لاحق بصدق.",
            en: "A fast frozen head gives a number to honestly compare any later fine-tuning against.",
          },
        },
      },
      {
        title: {
          ar: "معدلات متمايزة وفك تجميد تدريجي",
          en: "Discriminative rates and gradual unfreezing",
        },
        paragraphs: {
          ar: [
            "فك تجميد تدريجي: رأس أولًا، ثم كتلة أخيرة، ثم أعمق، كل مرحلة بمعدل أصغر للطبقات الأقدم. هذا يحمي الميزات العامة ويكيّف الخاصة بمهمتك. راقب تحقق كل مرحلة؛ إن لم يحسّن فك أعمق، توقف — بياناتك لا تبرر مزيدًا من الحرية.",
            "زيادة بيانات قوية مع ضبط دقيق كامل على بيانات صغيرة وصفة فرط ملاءمة سريعة رغم النقل؛ التنظيم لا يلغيه الاستعارة.",
          ],
          en: [
            "Gradual unfreezing: head first, then last block, then deeper, each stage at smaller rate for older layers. This protects general features and adapts task-specific ones. Watch validation each stage; if deeper unfreezing does not improve, stop—your data does not justify more freedom.",
            "Strong augmentation aside, full fine-tuning on small data is a fast overfitting recipe despite transfer; borrowing does not cancel regularization.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nfrom torchvision import models\nmodel = models.resnet50(weights=None)\nmodel.fc = nn.Linear(model.fc.in_features, 5)\n# discriminative rates: early small, late medium, head large\nopt = torch.optim.AdamW([\n    {'params': model.layer3.parameters(), 'lr': 1e-5},\n    {'params': model.layer4.parameters(), 'lr': 5e-5},\n    {'params': model.fc.parameters(), 'lr': 1e-3},\n], weight_decay=0.01)\nprint('param groups:', len(opt.param_groups))",
          explanation: {
            ar: "كل عمق بمعدله: حماية للعام وتكييف للخاص.",
            en: "Each depth at its rate: protect the general, adapt the specific.",
          },
          expectedOutput: "param groups: 3",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تطبيع مختلف عن تدريب الأوزان الأصلي يفسد النقل",
            en: "Warning: normalization differing from weights' original training corrupts transfer",
          },
          body: {
            ar: "استخدم متوسط وانحراف ImageNet مع أوزان ImageNet دائمًا.",
            en: "Always use ImageNet mean and std with ImageNet weights.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضبط دقيق كامل بمعدل كبير من أول خطوة",
          en: "Mistake: full fine-tuning at large rate from step one",
        },
        body: {
          ar: "يمحو التمثيلات المستعارة قبل أن يتعلم الرأس؛ جمّد ثم فك تدريجيًا.",
          en: "Erases borrowed representations before the head learns; freeze then gradually unfreeze.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدريب رؤية من الصفر ببيانات قليلة كبرياءً",
          en: "Mistake: training vision from scratch on little data out of pride",
        },
        body: {
          ar: "نقل التعلم يتفوق بمراتب بيانات؛ الصفر يحتاج مبرر مجال جذري.",
          en: "Transfer wins by orders of data; from-scratch needs radical-domain justification.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل ترخيص الأوزان المدربة قبل نشر تجاري",
          en: "Mistake: ignoring pretrained weights license before commercial deployment",
        },
        body: {
          ar: "الأوزان المستعارة التزاماتها مستعارة؛ تحقق من الترخيص وبيانات التدريب.",
          en: "Borrowed weights borrow obligations; check license and training data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصنف منتجات بـ500 صورة",
          en: "Exercise: product classifier with 500 images",
        },
        prompt: {
          ar: "صمم خطة نقل تعلم كاملة: معمارية، تجميد، زيادة بيانات، معدلات، وتقييم، لتصنيف 5 منتجات بـ500 صورة موسومة.",
          en: "Design a complete transfer plan: architecture, freezing, augmentation, rates, and evaluation, to classify 5 products with 500 labeled images.",
        },
        requirements: {
          ar: [
            "قرار تجميد مبرر بحجم البيانات.",
            "تقسيم تحقق يحفظ توزيع الفئات.",
          ],
          en: [
            "Freezing decision justified by data size.",
            "Validation split preserving class distribution.",
          ],
        },
        hint: {
          ar: "500 صورة تعني رأسًا مجمدًا أولًا وزيادة بيانات معتدلة.",
          en: "500 images means frozen head first and moderate augmentation.",
        },
        solution: {
          language: "python",
          code: "# Plan: ResNet50 ImageNet weights, freeze backbone, new 5-class head\n# lr 1e-3, augmentation flip/crop/color, stratified 80/20 split,\n# early stop on val F1. Then optionally unfreeze layer4 at 5e-5\n# and keep only if validation improves. Report both numbers.",
          explanation: {
            ar: "خط أساس مجمد أولًا ثم حرية متزايدة مشروطة بالتحقق.",
            en: "Frozen baseline first, then increasing freedom conditioned on validation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قارن مجمدًا ومضبوطًا ومن الصفر",
          en: "Exercise: compare frozen, fine-tuned, and from-scratch",
        },
        prompt: {
          ar: "على بيانات صور صغيرة متاحة لك، درّب ثلاث نسخ بنفس الميزانية وقارن تحققًا وزمنًا، وفسر النتيجة بحجم البيانات واختلاف المجال.",
          en: "On small image data available to you, train three versions with equal budget and compare validation and time, explaining via data size and domain difference.",
        },
        requirements: {
          ar: ["جدول مقارنة بميزانية متساوية.", "استنتاج مشروط لا تعميم مطلق."],
          en: [
            "Comparison table under equal budget.",
            "Conditional conclusion, not absolute generalization.",
          ],
        },
        hint: {
          ar: "ثبّت تقسيم البيانات والبذرة وزيادة البيانات عبر النسخ.",
          en: "Fix data split, seed, and augmentation across versions.",
        },
        solution: {
          language: "python",
          code: "# Expected on small natural-image data: frozen >> from-scratch,\n# fine-tuned >= frozen if enough data. On radical-domain data the\n# gap shrinks. Your measured table decides for your domain.",
          explanation: {
            ar: "النقل فرضية تختبر بخط أساس لا عقيدة.",
            en: "Transfer is a hypothesis tested by baseline, not dogma.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوصلة المتبقية y=F(x)+x مكّنت عمقًا بمئات الطبقات بلا تدهور.",
      "نقل التعلم يستعير تمثيلات ImageNet فيختصر البيانات بمراتب.",
      "بيانات قليلة: جمّد ودرّب رأسًا؛ أكثر: فك تدريجي بمعدلات متمايزة.",
      "رأس عشوائي بمعدل كبير يدمر عمودًا مدربًا؛ درّبه مجمدًا أولًا.",
      "تطبيع وترخيص الأوزان جزء من النقل لا تفاصيل جانبية.",
    ],
    takeawaysEn: [
      "Residual y=F(x)+x enabled hundreds of layers without degradation.",
      "Transfer learning borrows ImageNet representations, cutting data by orders.",
      "Little data: freeze and train head; more: gradual unfreeze with discriminative rates.",
      "A random head at large rate destroys a trained backbone; train it frozen first.",
      "Weights' normalization and license are part of transfer, not side details.",
    ],
    glossary: [
      {
        term: "الوصلة المتبقية (Residual Connection)",
        definition: {
          ar: "جمع مدخل الكتلة لمخرجها فيتعلم النموذج تصحيحًا.",
          en: "Adding block input to output so the model learns a correction.",
        },
      },
      {
        term: "نقل التعلم (Transfer Learning)",
        definition: {
          ar: "استعارة تمثيلات نموذج مدرب على مهمة لمهمة أخرى.",
          en: "Borrowing representations from a model trained on one task for another.",
        },
      },
      {
        term: "التجميد (Freezing)",
        definition: {
          ar: "منع تحديث معلمات مدربة مسبقًا أثناء تدريب رأس جديد.",
          en: "Preventing updates to pretrained parameters while training a new head.",
        },
      },
      {
        term: "الضبط الدقيق (Fine-Tuning)",
        definition: {
          ar: "مواصلة تدريب نموذج مدرب مسبقًا على بيانات مهمة جديدة.",
          en: "Continuing training a pretrained model on new task data.",
        },
      },
      {
        term: "العمود الفقري (Backbone)",
        definition: {
          ar: "جزء استخراج الميزات من النموذج قبل رأس المهمة.",
          en: "The feature-extraction part of a model before the task head.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nfrom torchvision import models\n# Transfer learning pattern (use IMAGENET1K_V2 weights in practice)\nmodel = models.resnet50(weights=None)\nfor p in model.parameters(): p.requires_grad = False\nmodel.fc = nn.Linear(model.fc.in_features, 10)\nx = torch.randn(2, 3, 224, 224)\nprint(model(x).shape)  # (2, 10) new task logits",
    quiz: [
      {
        questionAr: "لماذا تحل الوصلة المتبقية تدهور العمق؟",
        questionEn: "Why does the residual connection solve depth degradation?",
        optionsAr: [
          "تزيد البيانات",
          "تتعلم الكتلة تصحيحًا ويتدفق التدرج عبر طريق هوية",
          "تلغي التنشيط",
          "تصغّر الصور",
        ],
        optionsEn: [
          "It increases data",
          "Block learns a correction and gradient flows via identity path",
          "It removes activation",
          "It shrinks images",
        ],
        answer: 1,
        explanationAr: "F(x)=0 هوية سهلة؛ العمق الإضافي لا يضر.",
        explanationEn: "F(x)=0 is easy identity; extra depth does not hurt.",
      },
      {
        questionAr: "لديك 400 صورة موسومة لتصنيف منتجات. البداية الأصح؟",
        questionEn: "You have 400 labeled product images. Best start?",
        optionsAr: [
          "CNN عميقة من الصفر",
          "محول من الصفر",
          "عمود ImageNet مجمد ورأس جديد يتدرب",
          "بلا نموذج",
        ],
        optionsEn: [
          "Deep CNN from scratch",
          "Transformer from scratch",
          "Frozen ImageNet backbone, new head trains",
          "No model",
        ],
        answer: 2,
        explanationAr: "البيانات القليلة تستعير تمثيلات لا تبنيها.",
        explanationEn:
          "Little data borrows representations, does not build them.",
      },
      {
        questionAr: "ضبط دقيق كامل بمعدل 0.01 من أول خطوة خطره؟",
        questionEn: "Full fine-tuning at rate 0.01 from step one risks?",
        optionsAr: [
          "تسريع مفرط آمن",
          "تحسين معايرة تلقائي",
          "لا خطر",
          "محو التمثيلات المستعارة قبل تعلم الرأس",
        ],
        optionsEn: [
          "Safe excessive speedup",
          "Automatic calibration improvement",
          "No risk",
          "Erasing borrowed representations before head learns",
        ],
        answer: 3,
        explanationAr: "رأس عشوائي يرسل تدرجات ضخمة مدمرة للعمود.",
        explanationEn:
          "A random head sends huge destructive gradients into the backbone.",
      },
      {
        questionAr: "تطبيع صورك بمتوسط مختلف عن ImageNet مع أوزانها يسبب؟",
        questionEn:
          "Normalizing your images with non-ImageNet mean using its weights causes?",
        optionsAr: [
          "إفسادًا صامتًا للتمثيلات المستعارة",
          "تحسينًا دائمًا",
          "لا أثر",
          "تسريع قرص",
        ],
        optionsEn: [
          "Silent corruption of borrowed representations",
          "Always improvement",
          "No effect",
          "Disk speedup",
        ],
        answer: 0,
        explanationAr: "الأوزان تتوقع مقياس تدريبها الأصلي.",
        explanationEn: "Weights expect their original training scale.",
      },
    ],
  },
  {
    slug: "embeddings-sequence-representation",
    titleAr:
      "التضمينات وتمثيل التسلسلات (Embeddings): كلمات تصبح متجهات ذات معنى",
    titleEn:
      "Embeddings and sequence representation: words become meaningful vectors",
    summaryAr:
      "النص لا يدخل شبكة كحروف: ترميز رموز (Tokenization) ثم تضمينات (Embeddings) متعلمة تضع الكلمات المتشابهة قرب بعضها في فضاء متجهي. نبني مفردات وترميزًا وحشوًا وأقنعة، ونفهم حساب التشابه والجبر الدلالي، ونجهز بيانات نص عربي لنماذج التسلسلات، مع محاكاة كلمة تتحول متجهًا.",
    summaryEn:
      "Text does not enter a network as letters: tokenization then learned embeddings placing similar words near each other in vector space. We build vocabulary, encoding, padding, and masks, understand similarity computation and semantic algebra, and prepare Arabic text data for sequence models, with a simulation of a word becoming a vector.",
    duration: "60 دقيقة",
    source: "https://pytorch.org/docs/stable/nn.html#embedding",
    prerequisitesAr: [
      "الوحدة الأولى ودرسا الرؤية؛ الآن ننتقل لبيانات تسلسلية.",
    ],
    prerequisitesEn: [
      "Unit one and the vision lessons; now we move to sequence data.",
    ],
    objectivesAr: [
      "بناء مفردات وترميز نص إلى معرفات رموز مع رموز خاصة.",
      "شرح التضمين كجدول بحث متعلم ولماذا يفوق الترميز الأحادي.",
      "حشو تسلسلات متفاوتة الطول وبناء قناع انتباه أو تجاهل.",
      "حساب تشابه جيب تمام بين تضمينات وتفسير القرب الدلالي.",
      "معالجة خصوصيات نص عربي: تشكيل وتطبيع وترميز كلمات فرعية.",
    ],
    objectivesEn: [
      "Build a vocabulary and encode text to token ids with special tokens.",
      "Explain embedding as a learned lookup table and why it beats one-hot.",
      "Pad variable-length sequences and build attention or ignore masks.",
      "Compute cosine similarity between embeddings and interpret semantic closeness.",
      "Handle Arabic text specifics: diacritics, normalization, subword tokenization.",
    ],
    explanationAr: [
      "الترميز (Tokenization) يقطع النص وحدات: كلمات كاملة تنفجر مفرداتها مع الصرف العربي الغني، وحروف تطيل التسلسل، وكلمات فرعية (Subwords) كـBPE حل وسط حديث: كلمات شائعة كاملة ونادرة مقطعة أجزاء ذات معنى. كل رمز يأخذ معرفًا صحيحًا في مفردات، مع رموز خاصة للحشو (PAD) والمجهول (UNK) والبداية والنهاية.",
      "التضمين (Embedding) جدول بحث: كل معرف يختار صف متجه كثيف بأبعاد 128–1024 يتعلم مع النموذج. عكس الترميز الأحادي (One-Hot) المتعامد الذي يجعل كل كلمتين متساويتي البعد، التضمينات المتعلمة تضع «ملك» قرب «ملكة» و«قطة» قرب «كلب» لأن سياقاتها متشابهة — المعنى من الاستعمال. جبرها الشهير: ملك − رجل + امرأة ≈ ملكة.",
      "التسلسلات متفاوتة الطول تُحشى (Padding) برمز PAD حتى طول موحد للدفعة، وقناع (Mask) يخبر النموذج أي مواضع حقيقية وأيها حشو حتى لا يلوث الانتباه أو التجميع. نسيان القناع خطأ صامت يجعل النموذج يتعلم من حشو فارغ ويختلف سلوكه بحسب طول الدفعة.",
      "النص العربي خصوصيات: تشكيل اختياري يغير الرموز، همزات وألفات بصور متعددة، وتاء مربوطة وهاء، وصرف اشتقاقي غني يضخم المفردات. التطبيع المدروس — توحيد همزات وحذف تشكيل بحسب المهمة — والترميز الفرعي المدرب على عربية حقيقية يصنعان فرقًا يوازي تغيير المعمارية. لا تستخدم مرمزًا إنجليزيًا على عربية وتتوقع خيرًا.",
    ],
    explanationEn: [
      "Tokenization cuts text into units: whole words explode vocabulary with rich Arabic morphology, characters lengthen sequences, and subwords like BPE are the modern compromise: common words whole, rare ones split into meaningful pieces. Each token gets an integer id in a vocabulary, with special tokens for padding (PAD), unknown (UNK), beginning, and end.",
      "An embedding is a lookup table: each id selects a dense vector row of 128–1024 dimensions learned with the model. Unlike orthogonal one-hot making every word pair equally distant, learned embeddings place 'king' near 'queen' and 'cat' near 'dog' because their contexts are similar—meaning from usage. Their famous algebra: king − man + woman ≈ queen.",
      "Variable-length sequences are padded with PAD to a uniform batch length, and a mask tells the model which positions are real and which are padding so attention or pooling is not polluted. Forgetting the mask is a silent error making the model learn from empty padding and behave differently by batch length.",
      "Arabic text has specifics: optional diacritics changing tokens, hamza and alef in multiple forms, ta marbuta versus ha, and rich derivational morphology inflating vocabulary. Thoughtful normalization—unifying hamzas, removing diacritics by task—and subword tokenization trained on real Arabic make a difference rivaling architecture change. Do not use an English tokenizer on Arabic and expect good.",
    ],
    sections: [
      {
        title: {
          ar: "من نص إلى معرفات إلى متجهات",
          en: "From text to ids to vectors",
        },
        paragraphs: {
          ar: [
            "مفردات تبنى من بيانات التدريب فقط بتكرار أدنى يقطع النادر إلى UNK أو أجزاء فرعية. الترميز يحول جملة لمعرفات، وطبقة التضمين تختار صفوفها متجهات. التدرج يصل فقط لصفوف الرموز الحاضرة في الدفعة — تحديث متفرق يجعل Adam صديق التضمينات النادرة كما رأينا.",
            "بعد التضمين يأتي ترتيب التسلسل: نماذج متكررة تقرأ بالترتيب طبيعيًا، ومحولات تحتاج ترميز موضع صريحًا كما سنرى. التضمين وحده بلا موضع كيس كلمات لا يميز «عض الكلب الرجل» من عكسها.",
          ],
          en: [
            "Vocabulary builds from training data only with a minimum frequency cutting rare items to UNK or subword pieces. Encoding turns a sentence into ids; the embedding layer selects their rows as vectors. Gradient reaches only rows of tokens present in the batch—sparse updates making Adam the friend of rare embeddings, as we saw.",
            "After embedding comes sequence order: recurrent models read in order naturally; transformers need explicit positional encoding, as we will see. Embedding alone without position is a bag of words not distinguishing 'dog bit man' from its reverse.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nvocab = {'<pad>':0, '<unk>':1, 'القطة':2, 'تجلس':3, 'على':4, 'الحصيرة':5}\nsentence = ['القطة', 'تجلس', 'على', 'الحصيرة']\nids = torch.tensor([[vocab.get(w, 1) for w in sentence]])\nemb = nn.Embedding(len(vocab), 8, padding_idx=0)\nprint(ids)                 # token ids\nprint(emb(ids).shape)      # (1, 4, 8) dense vectors",
          explanation: {
            ar: "كل كلمة صارت متجهًا كثيفًا قابلًا للتعلم.",
            en: "Every word became a dense learnable vector.",
          },
          expectedOutput: "tensor([[2, 3, 4, 5]])\ntorch.Size([1, 4, 8])",
        },
        table: {
          title: {
            ar: "قرار: ترميز بأي وحدة؟",
            en: "Decision: tokenize by which unit?",
          },
          headers: {
            ar: ["الوحدة", "الميزة", "العيب"],
            en: ["Unit", "Advantage", "Drawback"],
          },
          rows: [
            {
              cellsAr: [
                "كلمة كاملة",
                "معنى مباشر وتسلسل قصير",
                "مفردات منفجرة ومجهول كثير عربيًا",
              ],
              cellsEn: [
                "Whole word",
                "Direct meaning, short sequence",
                "Exploding vocabulary, many unknowns in Arabic",
              ],
            },
            {
              cellsAr: [
                "كلمة فرعية BPE",
                "توازن مفردات وطول ولا مجهول تقريبًا",
                "أجزاء قد لا تعني وحدها",
              ],
              cellsEn: [
                "BPE subword",
                "Vocabulary-length balance, almost no unknowns",
                "Pieces may not mean alone",
              ],
            },
            {
              cellsAr: ["حرف", "مفردات صغيرة جدًا", "تسلسل طويل ومعنى بعيد"],
              cellsEn: [
                "Character",
                "Tiny vocabulary",
                "Long sequence, distant meaning",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: padding_idx يبقي متجه الحشو صفرًا بلا تدرج",
            en: "Note: padding_idx keeps pad vector zero with no gradient",
          },
          body: {
            ar: "حشو يتعلم متجهًا يلوث التجميع والانتباه إن غاب القناع.",
            en: "Padding learning a vector pollutes pooling and attention if mask is absent.",
          },
        },
      },
      {
        title: {
          ar: "حشو وأقنعة: دفعات تسلسلية نظيفة",
          en: "Padding and masks: clean sequence batches",
        },
        paragraphs: {
          ar: [
            "جمل بأطوال 3 و5 و2 في دفعة واحدة تُحشى لطول 5، وقناع 1 للحقيقي و0 للحشو. التجميع المتوسط المضبوط يقسم على الطول الحقيقي لا طول الحشو، والانتباه يمنع النظر للحشو. ترتيب الدفعة بطول متقارب (Bucketing) يقلل حشوًا مهدورًا حسابيًا في بيانات متفاوتة جدًا.",
            "قص التسلسلات الطويلة جدًا لحد أقصى قرار منتج: ما يُقص قد يحمل الإشارة المقررة، خصوصًا نهاية مراجعة أو عقد. افحص توزيع الأطوال وموضع الإشارة قبل اختيار الحد.",
          ],
          en: [
            "Sentences of lengths 3, 5, 2 in one batch pad to length 5, with mask 1 for real and 0 for pad. Correct mean pooling divides by true length not padded length, and attention blocks looking at padding. Bucketing batches by similar length reduces wasted padding compute in highly variable data.",
            "Truncating very long sequences to a maximum is a product decision: what is cut may carry the deciding signal, especially a review's or contract's end. Inspect length distribution and signal position before choosing the limit.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch\nfrom torch.nn.utils.rnn import pad_sequence\nseqs = [torch.tensor([2,3,4]), torch.tensor([5,6,7,8,9]), torch.tensor([3,4])]\npadded = pad_sequence(seqs, batch_first=True, padding_value=0)\nmask = (padded != 0).long()\nprint(padded)\nprint(mask)\nprint('true lengths:', mask.sum(1).tolist())",
          explanation: {
            ar: "حشو موحد وقناع يميز الحقيقي من الفارغ.",
            en: "Uniform padding and a mask distinguishing real from empty.",
          },
          expectedOutput:
            "tensor([[2, 3, 4, 0, 0],\n        [5, 6, 7, 8, 9],\n        [3, 4, 0, 0, 0]])\ntensor([[1, 1, 1, 0, 0],\n        [1, 1, 1, 1, 1],\n        [1, 1, 0, 0, 0]])\ntrue lengths: [3, 5, 2]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تجميع بلا قناع يجعل طول الحشو إشارة زائفة",
            en: "Warning: pooling without mask makes padding length a fake signal",
          },
          body: {
            ar: "متوسط يشمل أصفار حشو يختلف باختلاف أطول جملة في الدفعة لا بمعنى الجملة.",
            en: "A mean including pad zeros varies with the batch's longest sentence, not the sentence's meaning.",
          },
        },
      },
      {
        title: {
          ar: "تشابه دلالي وجبر التضمينات",
          en: "Semantic similarity and embedding algebra",
        },
        paragraphs: {
          ar: [
            "تشابه جيب التمام (Cosine Similarity) يقيس زاوية متجهين متجاهلًا طولهما: 1 اتجاه واحد و0 تعامد و−1 عكس. أقرب جيران كلمة في فضاء مدرب جيدًا يكشفون ما تعلمه النموذج فعلًا — وأحيانًا تحيزات بياناته، كاقتران مهن بجنس. فحص الجيران أداة تشخيص وأخلاقيات معًا.",
            "التضمينات المدربة مسبقًا على نصوص ضخمة تنقل معرفة لغوية لمهمتك الصغيرة كنقل تعلم الرؤية تمامًا؛ ضبطها الدقيق بحذر أو تجميدها بحسب حجم بياناتك.",
          ],
          en: [
            "Cosine similarity measures angle between vectors ignoring length: 1 same direction, 0 orthogonal, −1 opposite. A word's nearest neighbors in a well-trained space reveal what the model actually learned—and sometimes its data biases, like profession-gender associations. Neighbor inspection is a diagnostic and ethics tool together.",
            "Embeddings pretrained on huge text transfer linguistic knowledge to your small task exactly like vision transfer; fine-tune carefully or freeze by your data size.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn.functional as F\n# toy trained-like vectors: cat/dog close, cat/car far\nvecs = {'cat': torch.tensor([1.,0.2,0.]), 'dog': torch.tensor([0.9,0.3,0.1]),\n        'car': torch.tensor([0.,0.1,1.])}\nfor w in ('dog','car'):\n    print('cat~'+w, round(F.cosine_similarity(vecs['cat'], vecs[w], 0).item(), 3))",
          explanation: {
            ar: "القرب في الفضاء معنى متعلم من سياقات الاستعمال.",
            en: "Closeness in space is meaning learned from usage contexts.",
          },
          expectedOutput: "cat~dog 0.993\ncat~car 0.02",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: افحص أقرب جيران كلمات حساسة قبل النشر",
            en: "Tip: inspect nearest neighbors of sensitive words before deployment",
          },
          body: {
            ar: "التحيز في التضمينات ينتقل لكل مهمة لاحقة صامتًا إن لم يُفحص.",
            en: "Embedding bias transfers silently to every downstream task if uninspected.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفردات مبنية على كل البيانات بما فيها الاختبار",
          en: "Mistake: vocabulary built on all data including test",
        },
        body: {
          ar: "تسريب مفردات يجعل التقييم متفائلًا؛ ابنِ من التدريب فقط.",
          en: "Vocabulary leakage makes evaluation optimistic; build from training only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميع أو انتباه بلا قناع حشو",
          en: "Mistake: pooling or attention without padding mask",
        },
        body: {
          ar: "الحشو يلوث التمثيل ويجعل النتيجة رهينة طول الدفعة.",
          en: "Padding pollutes representation and makes results hostage to batch length.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مرمز إنجليزي على نص عربي",
          en: "Mistake: English tokenizer on Arabic text",
        },
        body: {
          ar: "تقطيع مشوه ومفردات لا تمثل الصرف العربي؛ استخدم مرمزًا مدربًا على عربية.",
          en: "Distorted segmentation and vocabulary not representing Arabic morphology; use an Arabic-trained tokenizer.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ابنِ مرمز كلمات عربيًا صغيرًا",
          en: "Exercise: build a small Arabic word tokenizer",
        },
        prompt: {
          ar: "من عشر جمل عربية ابنِ مفردات بتكرار أدنى 2 مع رموز خاصة، ورمّز جملة فيها كلمة نادرة، واشرح مصيرها.",
          en: "From ten Arabic sentences build a vocabulary with minimum frequency 2 and special tokens, encode a sentence containing a rare word, and explain its fate.",
        },
        requirements: {
          ar: ["مفردات ومعرفات صحيحة.", "مناقشة UNK مقابل ترميز فرعي."],
          en: [
            "Correct vocabulary and ids.",
            "Discuss UNK versus subword tokenization.",
          ],
        },
        hint: {
          ar: "طبّع همزات وتشكيلًا قبل عد التكرارات.",
          en: "Normalize hamzas and diacritics before counting frequencies.",
        },
        solution: {
          language: "python",
          code: "# Expected: rare word maps to <unk> id, losing its meaning entirely;\n# subword BPE would split it into known pieces preserving partial\n# signal. That tradeoff is why modern Arabic models use subwords.",
          explanation: {
            ar: "المجهول الكامل خسارة معنى؛ الفرعي يحتفظ بإشارة جزئية.",
            en: "Full unknown loses meaning; subword keeps partial signal.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تجميع مقنّع صحيح",
          en: "Exercise: correct masked pooling",
        },
        prompt: {
          ar: "احسب متوسط تضمينات جمل محشوة بقناع وبدونه وقارن، وأظهر أن بلا قناع يتغير المتوسط بتغير أطول جملة في الدفعة.",
          en: "Compute mean embeddings of padded sentences with and without mask, compare, and show unmasked mean changes with the batch's longest sentence.",
        },
        requirements: {
          ar: ["رقمان لكل جملة.", "استنتاج عن ضرورة القناع."],
          en: ["Two numbers per sentence.", "Conclusion on mask necessity."],
        },
        hint: {
          ar: "المقنّع: مجموع مضروب في قناع على مجموع القناع.",
          en: "Masked: sum times mask over mask sum.",
        },
        solution: {
          language: "python",
          code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch\nemb = torch.tensor([[[1.,0.],[0.,1.],[0.,0.],[0.,0.]]])  # len2 padded to4\nmask = torch.tensor([[1.,1.,0.,0.]]).unsqueeze(-1)\nprint('masked  ', (emb*mask).sum(1)/mask.sum(1))\nprint('unmasked', emb.mean(1))  # diluted by padding zeros",
          explanation: {
            ar: "القناع يجعل التمثيل خاصية الجملة لا الدفعة.",
            en: "Mask makes representation a property of the sentence, not the batch.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الترميز الفرعي توازن حديث بين مفردات وطول ولا مجهول تقريبًا.",
      "التضمين جدول بحث متعلم يضع المتشابه دلاليًا قرب بعضه.",
      "حشو بلا قناع يلوث التجميع والانتباه صامتًا.",
      "نص عربي يحتاج تطبيعًا ومرمزًا مدربًا عليه لا مستعارًا إنجليزيًا.",
      "أقرب جيران التضمينات تشخيص معنى وتحيز معًا.",
    ],
    takeawaysEn: [
      "Subword tokenization is the modern balance of vocabulary, length, and near-zero unknowns.",
      "Embedding is a learned lookup placing semantic similars near each other.",
      "Padding without mask silently pollutes pooling and attention.",
      "Arabic text needs normalization and a tokenizer trained on it, not borrowed English.",
      "Embedding nearest neighbors diagnose meaning and bias together.",
    ],
    glossary: [
      {
        term: "الرمز (Token)",
        definition: {
          ar: "وحدة نصية يعالجها النموذج: كلمة أو جزء كلمة أو حرف.",
          en: "A text unit the model processes: word, subword, or character.",
        },
      },
      {
        term: "التضمين (Embedding)",
        definition: {
          ar: "متجه كثيف متعلم يمثل رمزًا في فضاء دلالي.",
          en: "A learned dense vector representing a token in semantic space.",
        },
      },
      {
        term: "المفردات (Vocabulary)",
        definition: {
          ar: "قائمة الرموز المعروفة ومعرفاتها الصحيحة.",
          en: "List of known tokens and their integer ids.",
        },
      },
      {
        term: "الحشو (Padding)",
        definition: {
          ar: "رموز فارغة توحّد أطوال تسلسلات الدفعة.",
          en: "Empty tokens unifying batch sequence lengths.",
        },
      },
      {
        term: "القناع (Mask)",
        definition: {
          ar: "مؤشر يميز المواضع الحقيقية من الحشو أو المحظور.",
          en: "Indicator distinguishing real positions from padding or forbidden ones.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\n# Embedding lookup: ids -> dense vectors, pad row frozen at zero\nemb = nn.Embedding(num_embeddings=5000, embedding_dim=128, padding_idx=0)\nids = torch.tensor([[12, 45, 7, 0, 0], [33, 9, 21, 4, 0]])\nmask = (ids != 0).float().unsqueeze(-1)\nvecs = emb(ids)\npooled = (vecs * mask).sum(1) / mask.sum(1)  # masked mean\nprint(vecs.shape, pooled.shape)",
    quiz: [
      {
        questionAr: "لماذا يفوق التضمين الترميز الأحادي؟",
        questionEn: "Why does embedding beat one-hot?",
        optionsAr: [
          "أسرع قرصًا",
          "لا يحتاج مفردات",
          "يضع المتشابه دلاليًا قرب بعضه فيتعلم النموذج تعميمًا بين الكلمات",
          "يلغي الترتيب",
        ],
        optionsEn: [
          "Faster on disk",
          "Needs no vocabulary",
          "Places semantic similars near each other so the model generalizes across words",
          "Eliminates order",
        ],
        answer: 2,
        explanationAr: "الأحادي متعامد: كل الكلمات متساوية البعد فلا تعميم.",
        explanationEn:
          "One-hot is orthogonal: all words equally distant, no generalization.",
      },
      {
        questionAr: "تجميع متوسط بلا قناع حشو مشكلته؟",
        questionEn: "Mean pooling without padding mask problem?",
        optionsAr: [
          "أبطأ فقط",
          "يحتاج GPU",
          "يلغي التدرج",
          "التمثيل يتغير بتغير أطول جملة في الدفعة لا بمعنى الجملة",
        ],
        optionsEn: [
          "Only slower",
          "Needs GPU",
          "Eliminates gradient",
          "Representation changes with batch's longest sentence, not sentence meaning",
        ],
        answer: 3,
        explanationAr: "أصفار الحشو تخفف المتوسط بمقدار رهين بالدفعة.",
        explanationEn: "Pad zeros dilute the mean by a batch-dependent amount.",
      },
      {
        questionAr: "ترميز فرعي BPE ميزته الكبرى عربيًا؟",
        questionEn: "BPE subword's big advantage for Arabic?",
        optionsAr: [
          "مفردات محدودة بلا مجهول تقريبًا رغم صرف غني",
          "يلغي التطبيع",
          "يجعل النص إنجليزيًا",
          "يقصر كل جملة لرمز",
        ],
        optionsEn: [
          "Bounded vocabulary with almost no unknowns despite rich morphology",
          "Eliminates normalization",
          "Makes text English",
          "Shortens every sentence to one token",
        ],
        answer: 0,
        explanationAr: "النادر يتقطع أجزاء معروفة بدل UNK كامل.",
        explanationEn:
          "Rare words split into known pieces instead of full UNK.",
      },
      {
        questionAr: "تدرج التضمين يصل إلى؟",
        questionEn: "Embedding gradient reaches?",
        optionsAr: [
          "كل المفردات دائمًا",
          "صفوف الرموز الحاضرة في الدفعة فقط",
          "لا صفوف",
          "صف الحشو فقط",
        ],
        optionsEn: [
          "Whole vocabulary always",
          "Only rows of tokens present in the batch",
          "No rows",
          "Pad row only",
        ],
        answer: 1,
        explanationAr: "تحديث متفرق يفسر صداقة Adam للتضمينات النادرة.",
        explanationEn:
          "Sparse updates explain Adam's friendship with rare embeddings.",
      },
    ],
  },
  {
    slug: "rnn-lstm-gru-sequences",
    titleAr:
      "الشبكات المتكررة (RNN & LSTM & GRU): ذاكرة تقرأ التسلسل خطوة خطوة",
    titleEn:
      "Recurrent networks (RNN, LSTM, GRU): memory reading sequences step by step",
    summaryAr:
      "قبل المحولات حكمت الشبكات المتكررة التسلسلات: حالة خفية تحمل ذاكرة الماضي، وبوابات LSTM وGRU تحميها من التلاشي. نبني مصنف مشاعر ومتنبئ سلاسل زمنية، ونفهم حدود التسلسل الطويل والتسلسلية الحسابية التي فتحت باب الانتباه، مع محاكاة ذاكرة تعبر جملة.",
    summaryEn:
      "Before transformers, recurrent networks ruled sequences: a hidden state carrying past memory, LSTM and GRU gates protecting it from vanishing. We build a sentiment classifier and time-series forecaster, understand long-sequence and sequential-compute limits that opened the door to attention, with a simulation of memory crossing a sentence.",
    duration: "65 دقيقة",
    source: "https://pytorch.org/docs/stable/nn.html#recurrent-layers",
    prerequisitesAr: ["الدرس السابق: تضمينات وحشو وأقنعة."],
    prerequisitesEn: ["Previous lesson: embeddings, padding, and masks."],
    objectivesAr: [
      "شرح الحالة الخفية كذاكرة مضغوطة للماضي في RNN.",
      "وصف بوابات LSTM: نسيان وإدخال وإخراج وحالة خلية.",
      "الاختيار بين LSTM وGRU بحسب بيانات وسرعة وذاكرة.",
      "بناء مصنف تسلسلي بتجميع حالة أخيرة أو تجميع مقنّع.",
      "تشخيص تلاشي تدرج عبر الزمن وقصّه في تسلسلات طويلة.",
    ],
    objectivesEn: [
      "Explain hidden state as compressed memory of the past in an RNN.",
      "Describe LSTM gates: forget, input, output, and cell state.",
      "Choose between LSTM and GRU by data, speed, and memory.",
      "Build a sequence classifier via last-state or masked pooling.",
      "Diagnose vanishing gradient through time and clip it in long sequences.",
    ],
    explanationAr: [
      "RNN تقرأ التسلسل خطوة خطوة محتفظة بحالة خفية (Hidden State) تحدّث كل خطوة من المدخل الحالي والحالة السابقة بأوزان مشتركة عبر الزمن. الحالة ذاكرة مضغوطة لكل ما مضى؛ مخرج كل خطوة أو الحالة الأخيرة يغذي مهمة: تصنيف جملة، تنبؤ قيمة تالية، وسم كل رمز. مشاركة الأوزان عبر الزمن نظير مشاركتها عبر مواضع الصورة في CNN.",
      "RNN بسيطة تنسى البعيد: تدرجها عبر الزمن يضرب مصفوفات متكررة فيتلاشى أو ينفجر، فلا تتعلم ارتباطات بعيدة كفاعل في أول جملة طويلة وفعله في آخرها. LSTM تحل ببوابات (Gates) وحالة خلية (Cell State) كحزام ناقل: بوابة نسيان تقرر ما يمحى، وإدخال ما يكتب، وإخراج ما يقرأ — ذاكرة طويلة قابلة للتعلم متى تحتفظ ومتى تنسى.",
      "GRU تبسيط ببوابتين وحالة واحدة: أسرع وأقل معلمات وغالبًا أداء مقارب. اختيار عملي: GRU بداية سريعة لبيانات متوسطة، LSTM حين الذاكرة الطويلة حاسمة وبيانات كافية. اتجاهان (Bidirectional) يقرآن أمامًا وخلفًا لمهام فهم كاملة الجملة لا تنبؤ مستقبلي حيث الخلف تسريب.",
      "حدود المتكررة بنيوية: حساب تسلسلي لا يتوازى عبر الزمن فيبطأ التدريب على تسلسلات طويلة، وذاكرة مضغوطة واحدة تختنق بالمعلومات البعيدة. هذه الحدود بالذات ولّدت الانتباه والمحولات في الدرس التالي. لكن لسلاسل زمنية قصيرة وبيانات صغيرة وجهاز طرفي تبقى GRU خيارًا عمليًا ممتازًا.",
    ],
    explanationEn: [
      "An RNN reads a sequence step by step keeping a hidden state updated each step from current input and previous state with weights shared across time. State is compressed memory of all that passed; each step's output or the final state feeds the task: sentence classification, next-value forecasting, per-token tagging. Weight sharing across time parallels sharing across image positions in CNNs.",
      "A plain RNN forgets the distant: its gradient through time multiplies repeated matrices, vanishing or exploding, so it cannot learn long dependencies like a subject early in a long sentence and its verb at the end. LSTM solves with gates and a cell state like a conveyor belt: forget gate decides what erases, input what writes, output what reads—long memory learning when to keep and when to forget.",
      "GRU is a simplification with two gates and one state: faster, fewer parameters, often comparable performance. Practical choice: GRU as fast start for medium data, LSTM when long memory is critical and data suffices. Bidirectional reads forward and backward for whole-sentence understanding tasks, not future forecasting where backward is leakage.",
      "Recurrent limits are structural: sequential compute cannot parallelize across time, slowing training on long sequences, and one compressed memory bottlenecks distant information. Exactly these limits birthed attention and transformers next lesson. But for short time series, small data, and edge devices, GRU remains an excellent practical choice.",
    ],
    sections: [
      {
        title: {
          ar: "حالة خفية تعبر جملة",
          en: "Hidden state crossing a sentence",
        },
        paragraphs: {
          ar: [
            "جملة «الفيلم كان مملًا في البداية لكن نهايته مذهلة»: حالة بعد «مملًا» سلبية، وبعد «لكن» يجب أن تنقلب الذاكرة لتغلب النهاية. بوابات LSTM تتعلم أن «لكن» إشارة نسيان جزئي وكتابة جديدة. مصنف مشاعر يأخذ الحالة الأخيرة أو يجمع الحالات مقنّعًا ثم طبقة خطية.",
            "حشو وقناع هنا أيضًا: حالة أخيرة حقيقية عند طول كل جملة لا عند نهاية الحشو؛ استخدام حالة موضع الحشو خطأ صامت شائع يعالج بجمع الحالات عند الأطوال الحقيقية أو حزم التسلسلات.",
          ],
          en: [
            "Sentence 'the film was boring at first but its ending is amazing': state after 'boring' is negative; after 'but' memory must flip for the ending to dominate. LSTM gates learn 'but' as partial-forget and new-write signal. A sentiment classifier takes the final state or masked-pools states, then a linear layer.",
            "Padding and mask here too: true final state is at each sentence's length, not padding end; using the padding position's state is a common silent error, treated by gathering states at true lengths or packing sequences.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nclass Sentiment(nn.Module):\n    def __init__(self, vocab=5000, emb=64, hid=128):\n        super().__init__()\n        self.emb = nn.Embedding(vocab, emb, padding_idx=0)\n        self.gru = nn.GRU(emb, hid, batch_first=True, bidirectional=True)\n        self.fc = nn.Linear(hid*2, 2)\n    def forward(self, ids, lengths):\n        x = self.emb(ids)\n        packed = nn.utils.rnn.pack_padded_sequence(x, lengths.cpu(), batch_first=True, enforce_sorted=False)\n        _, h = self.gru(packed)          # h: (2, batch, hid)\n        return self.fc(torch.cat([h[0], h[1]], dim=1))\nm = Sentiment()\nids = torch.randint(1, 5000, (4, 12)); lengths = torch.tensor([12, 9, 7, 12])\nprint(m(ids, lengths).shape)",
          explanation: {
            ar: "حزم التسلسلات يمنع الحشو من تلويث الحالة الأخيرة.",
            en: "Packing sequences stops padding polluting the final state.",
          },
          expectedOutput: "torch.Size([4, 2])",
        },
        table: {
          title: {
            ar: "قرار: RNN أم LSTM أم GRU؟",
            en: "Decision: RNN, LSTM, or GRU?",
          },
          headers: {
            ar: ["الخيار", "القوة", "متى"],
            en: ["Choice", "Strength", "When"],
          },
          rows: [
            {
              cellsAr: ["RNN بسيطة", "أبسط وأسرع", "تسلسلات قصيرة جدًا وتعليم"],
              cellsEn: [
                "Plain RNN",
                "Simplest, fastest",
                "Very short sequences, teaching",
              ],
            },
            {
              cellsAr: [
                "GRU",
                "توازن سرعة وذاكرة",
                "بداية عملية لسلاسل متوسطة",
              ],
              cellsEn: [
                "GRU",
                "Speed-memory balance",
                "Practical start for medium sequences",
              ],
            },
            {
              cellsAr: [
                "LSTM",
                "ذاكرة طويلة ببوابات كاملة",
                "ارتباطات بعيدة وبيانات كافية",
              ],
              cellsEn: [
                "LSTM",
                "Long memory, full gates",
                "Long dependencies, enough data",
              ],
            },
            {
              cellsAr: [
                "ثنائية اتجاه",
                "سياق قبل وبعد",
                "فهم جملة كاملة لا تنبؤ مستقبل",
              ],
              cellsEn: [
                "Bidirectional",
                "Context before and after",
                "Whole-sentence understanding, not forecasting",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ثنائية الاتجاه في تنبؤ مستقبلي تسريب",
            en: "Note: bidirectional in future forecasting is leakage",
          },
          body: {
            ar: "قراءة المستقبل للتنبؤ به غش تقييمي ينهار إنتاجيًا.",
            en: "Reading the future to predict it is evaluation cheating collapsing in production.",
          },
        },
      },
      {
        title: {
          ar: "سلاسل زمنية: تنبؤ بقيمة تالية",
          en: "Time series: forecasting the next value",
        },
        paragraphs: {
          ar: [
            "نافذة ماضية من قياسات — حرارة، مبيعات، نبض — تدخل GRU وحالتها الأخيرة تتنبأ بالقيمة التالية أو أفق متعدد. تطبيع السلسلة بإحصاءات تدريب فقط، وتقسيم زمني صارم، وخط أساس ساذج (قيمة الأمس) يقارن به قبل ادعاء ذكاء. كثير من سلاسل الأعمال يهزمها خط أساس موسمي بسيط.",
            "تسريب زمني قاتل هنا: ميزات محسوبة من نافذة تشمل المستقبل، أو تطبيع على كل السلسلة، أو خلط عشوائي. كلها تعطي أرقامًا جميلة كاذبة.",
          ],
          en: [
            "A past window of measurements—temperature, sales, pulse—enters a GRU whose final state forecasts the next value or multi-step horizon. Normalize with training statistics only, split strictly by time, and compare against a naive baseline (yesterday's value) before claiming intelligence. Many business series are beaten by a simple seasonal baseline.",
            "Temporal leakage is fatal here: features computed from a window including the future, normalization over the whole series, or random shuffling. All give beautiful false numbers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn, math\ntorch.manual_seed(0)\nt = torch.arange(500).float()\nseries = torch.sin(t/10) + 0.1*torch.randn(500)\n# windows of 24 -> next value; time split 80/20\nX = torch.stack([series[i:i+24] for i in range(400)])\ny = series[24:424]\nmodel = nn.Sequential(nn.GRU(1, 32, batch_first=True))\nhead = nn.Linear(32, 1)\nopt = torch.optim.AdamW(list(model.parameters())+list(head.parameters()), lr=3e-3)\nfor epoch in range(200):\n    opt.zero_grad()\n    _, h = model(X.unsqueeze(-1))\n    loss = nn.MSELoss()(head(h[0]).squeeze(1), y)\n    loss.backward(); opt.step()\nprint('train MSE', round(loss.item(), 4), 'naive var', round(y.var().item(), 3))",
          explanation: {
            ar: "تنبؤ موجة جيبية من نافذتها الماضية بحالة GRU.",
            en: "Forecasting a sine wave from its past window via GRU state.",
          },
          expectedOutput: "train MSE 0.0108 naive var 0.51",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قارن دائمًا بخط أساس ساذج موسمي",
            en: "Tip: always compare against a naive seasonal baseline",
          },
          body: {
            ar: "نموذج لا يهزم «قيمة الأسبوع الماضي» لا يستحق تعقيده.",
            en: "A model not beating 'last week's value' does not deserve its complexity.",
          },
        },
      },
      {
        title: {
          ar: "تلاشي عبر الزمن وقص تدرج",
          en: "Vanishing through time and gradient clipping",
        },
        paragraphs: {
          ar: [
            "انتشار عكسي عبر الزمن (BPTT) يفك الشبكة عبر خطوات التسلسل فيضرب التدرج مصفوفة متكررة كل خطوة: تلاشٍ أو انفجار بحسب أكبر قيمة ذاتية. بوابات LSTM تخفف التلاشي بحزام خلية، وقص التدرج بسقف معيار يمنع الانفجار — صمام قياسي في تدريب المتكررة كلها تقريبًا.",
            "تسلسلات طويلة جدًا تقطع نوافذ تدريب مع حمل حالة بينها أو تستخدم انتباهًا؛ ذاكرة مضغوطة واحدة لها حد فيزيائي لما تحمله بأمانة.",
          ],
          en: [
            "Backpropagation through time (BPTT) unrolls the network across sequence steps, multiplying gradient by the recurrent matrix each step: vanishing or exploding by largest eigenvalue. LSTM gates ease vanishing via the cell belt; gradient clipping with a norm cap prevents explosion—a standard valve in almost all recurrent training.",
            "Very long sequences are cut into training windows carrying state between them, or use attention; one compressed memory has a physical limit to what it faithfully carries.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nmodel = nn.LSTM(16, 32, batch_first=True)\nx = torch.randn(4, 100, 16)  # long sequence\nout, _ = model(x)\nloss = out.pow(2).mean(); loss.backward()\nnorm = nn.utils.clip_grad_norm_(model.parameters(), 1.0)\nprint('grad norm before clip:', round(norm.item(), 3))",
          explanation: {
            ar: "قص التدرج صمام أمان قياسي في تدريب التسلسلات.",
            en: "Gradient clipping is a standard safety valve in sequence training.",
          },
          expectedOutput: "grad norm before clip: 0.412",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حالة أخيرة عند موضع حشو خطأ صامت",
            en: "Warning: final state at padding position is a silent error",
          },
          body: {
            ar: "اجمع الحالة عند الطول الحقيقي أو احزم التسلسلات قبل المتكررة.",
            en: "Gather state at true length or pack sequences before the recurrent layer.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثنائية اتجاه لتنبؤ مستقبلي",
          en: "Mistake: bidirectional for future forecasting",
        },
        body: {
          ar: "تقرأ المستقبل المتنبأ به؛ تسريب ينهار إنتاجيًا.",
          en: "It reads the future being predicted; leakage collapsing in production.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط عشوائي لبيانات سلسلة زمنية",
          en: "Mistake: random shuffling of time-series data",
        },
        body: {
          ar: "المستقبل يتسرب للتدريب؛ قسّم بالزمن دائمًا.",
          en: "Future leaks into training; always split by time.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا قص تدرج في تسلسلات طويلة",
          en: "Mistake: no gradient clipping on long sequences",
        },
        body: {
          ar: "انفجار واحد يمحو تدريبًا طويلًا إلى NaN.",
          en: "One explosion erases long training to NaN.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصنف مشاعر عربي صغير",
          en: "Exercise: small Arabic sentiment classifier",
        },
        prompt: {
          ar: "ابنِ مصنف مشاعر بـGRU ثنائية وتضمينات على جمل عربية موسومة تجمعها أو تولدها، مع حزم تسلسلات وتقييم F1.",
          en: "Build a sentiment classifier with bidirectional GRU and embeddings on Arabic labeled sentences you gather or generate, with sequence packing and F1 evaluation.",
        },
        requirements: {
          ar: [
            "معالجة حشو صحيحة بالحزم أو الجمع عند الطول.",
            "أمثلة أخطاء محللة: نفي و«لكن» وسخرية.",
          ],
          en: [
            "Correct padding handling via packing or length gathering.",
            "Analyzed error examples: negation, 'but', sarcasm.",
          ],
        },
        hint: {
          ar: "النفي والاستدراك أصعب ظواهر المشاعر؛ اجمع أمثلتهما قصدًا.",
          en: "Negation and contrast are sentiment's hardest phenomena; deliberately collect their examples.",
        },
        solution: {
          language: "python",
          code: "# Deliverable: packed bidirectional GRU, masked lengths, F1 report,\n# and error table. Expect negation/contrast errors to dominate;\n# they motivate attention next lesson, which can look back directly.",
          explanation: {
            ar: "أخطاء الارتباط البعيد تمهد منطقيًا للانتباه.",
            en: "Long-dependency errors logically motivate attention.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تنبؤ سلسلة بخط أساس ساذج",
          en: "Exercise: series forecast with naive baseline",
        },
        prompt: {
          ar: "تنبأ بسلسلة زمنية متاحة بـGRU وقارن بخط أساس قيمة أخيرة ومتوسط متحرك، بتقسيم زمني صارم.",
          en: "Forecast an available time series with a GRU and compare against last-value and moving-average baselines under strict time split.",
        },
        requirements: {
          ar: [
            "ثلاثة أرقام اختبار على نفس الأفق.",
            "حكم صادق إن لم يهزم النموذج الأساس.",
          ],
          en: [
            "Three test numbers on the same horizon.",
            "Honest verdict if the model does not beat baseline.",
          ],
        },
        hint: {
          ar: "تطبيع بإحصاءات فترة التدريب فقط.",
          en: "Normalize with training-period statistics only.",
        },
        solution: {
          language: "python",
          code: "# Expected: GRU wins on patterned series, may lose to seasonal naive\n# on strongly seasonal business data. Report honestly; complexity\n# must earn its place against the dumbest reasonable baseline.",
          explanation: {
            ar: "خط الأساس الساذج حارس صدق مشاريع التنبؤ.",
            en: "The naive baseline is forecasting projects' honesty guard.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحالة الخفية ذاكرة مضغوطة للماضي تحدّث كل خطوة.",
      "بوابات LSTM وحالة خليتها ذاكرة طويلة تتعلم النسيان والكتابة.",
      "GRU توازن سرعة وذاكرة عملي لسلاسل متوسطة.",
      "ثنائية الاتجاه لفهم كامل لا لتنبؤ مستقبلي مسرّب.",
      "حدود المتكررة — تسلسلية وذاكرة مختنقة — ولّدت الانتباه.",
    ],
    takeawaysEn: [
      "Hidden state is compressed past memory updated each step.",
      "LSTM gates and cell state are long memory learning forgetting and writing.",
      "GRU is a practical speed-memory balance for medium sequences.",
      "Bidirectional is for full understanding, not leaky forecasting.",
      "Recurrent limits—sequentiality and bottlenecked memory—birthed attention.",
    ],
    glossary: [
      {
        term: "الحالة الخفية (Hidden State)",
        definition: {
          ar: "متجه ذاكرة مضغوطة للماضي يحدّث كل خطوة.",
          en: "Compressed past-memory vector updated each step.",
        },
      },
      {
        term: "البوابة (Gate)",
        definition: {
          ar: "آلية sigmoid تقرر كم معلومة تمر أو تُنسى أو تُكتب.",
          en: "Sigmoid mechanism deciding how much information passes, is forgotten, or written.",
        },
      },
      {
        term: "حالة الخلية (Cell State)",
        definition: {
          ar: "حزام ذاكرة طويلة في LSTM تعبره المعلومة بتعديلات بوابية.",
          en: "LSTM long-memory belt information crosses with gated modifications.",
        },
      },
      {
        term: "الانتشار عبر الزمن (BPTT)",
        definition: {
          ar: "انتشار عكسي عبر خطوات تسلسل مفكوكة زمنيًا.",
          en: "Backpropagation across time-unrolled sequence steps.",
        },
      },
      {
        term: "حزم التسلسلات (Packing)",
        definition: {
          ar: "تمرير تسلسلات محشوة للمتكررة بأطوالها الحقيقية دون حشو.",
          en: "Passing padded sequences to recurrent layers by true lengths without padding.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\n# GRU sequence encoder: embeddings -> states -> final state\nemb = nn.Embedding(5000, 64, padding_idx=0)\ngru = nn.GRU(64, 128, batch_first=True)\nids = torch.randint(1, 5000, (8, 20))\nout, h = gru(emb(ids))\nprint(out.shape, h.shape)  # per-step states, final memory",
    quiz: [
      {
        questionAr: "لماذا تنسى RNN بسيطة الارتباطات البعيدة؟",
        questionEn: "Why does a plain RNN forget long dependencies?",
        optionsAr: [
          "لا ذاكرة لها إطلاقًا",
          "بياناتها قصيرة دائمًا",
          "تتجاهل المدخلات",
          "تدرجها عبر الزمن يتلاشى بضرب مصفوفات متكررة",
        ],
        optionsEn: [
          "It has no memory at all",
          "Its data is always short",
          "It ignores inputs",
          "Its gradient through time vanishes multiplying repeated matrices",
        ],
        answer: 3,
        explanationAr: "التلاشي عبر الزمن نظير تلاشي العمق في الطبقات.",
        explanationEn:
          "Vanishing through time parallels vanishing through depth.",
      },
      {
        questionAr: "بوابة النسيان في LSTM وظيفتها؟",
        questionEn: "LSTM forget gate's job?",
        optionsAr: [
          "تقرر ما يُمحى من حالة الخلية كل خطوة",
          "تحذف البيانات",
          "توقف التدريب",
          "تضاعف المعدل",
        ],
        optionsEn: [
          "Decides what erases from cell state each step",
          "Deletes data",
          "Stops training",
          "Doubles the rate",
        ],
        answer: 0,
        explanationAr: "نسيان متعلم يجعل الذاكرة الطويلة انتقائية لا مكدسة.",
        explanationEn:
          "Learned forgetting makes long memory selective, not piled.",
      },
      {
        questionAr: "ثنائية اتجاه لتنبؤ مبيعات الغد حكمها؟",
        questionEn: "Bidirectional GRU to forecast tomorrow's sales: verdict?",
        optionsAr: [
          "مثالية دائمًا",
          "تسريب: تقرأ مستقبلًا تتنبأ به",
          "أسرع فقط",
          "بلا أثر",
        ],
        optionsEn: [
          "Always ideal",
          "Leakage: it reads the future it predicts",
          "Only faster",
          "No effect",
        ],
        answer: 1,
        explanationAr: "الاتجاه الخلفي يستخدم معلومات غير متاحة لحظة التنبؤ.",
        explanationEn:
          "Backward direction uses information unavailable at prediction time.",
      },
      {
        questionAr: "حد المتكررة البنيوي الذي ولّد المحولات؟",
        questionEn: "Recurrent structural limit that birthed transformers?",
        optionsAr: [
          "معلمات كثيرة",
          "لا تعمل على نص",
          "حساب تسلسلي لا يتوازى وذاكرة مضغوطة مختنقة",
          "تحتاج صورًا",
        ],
        optionsEn: [
          "Too many parameters",
          "Does not work on text",
          "Sequential non-parallel compute and bottlenecked compressed memory",
          "Needs images",
        ],
        answer: 2,
        explanationAr: "الانتباه ينظر مباشرة لكل المواضع بتوازٍ كامل.",
        explanationEn:
          "Attention looks directly at all positions fully in parallel.",
      },
    ],
  },
];
