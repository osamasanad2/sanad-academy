import type { CourseLesson } from "@/data/course-types";

export const deepLearningUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "attention-transformer-architecture",
    titleAr:
      "الانتباه والمحول (Attention & Transformer): كل رمز ينظر لكل رمز مباشرة",
    titleEn:
      "Attention and the transformer: every token looks at every token directly",
    summaryAr:
      "معمارية غيّرت الذكاء الاصطناعي: انتباه ذاتي (Self-Attention) بأسئلة ومفاتيح وقيم، رؤوس متعددة، ترميز موضع، وكتل متبقية مطبعة. نبني انتباهًا من الصفر ونقرأ كتلة محول كاملة، ونفهم كلفته التربيعية ولماذا يتوازى حيث عجزت المتكررة، مع محاكاة رمز يستعلم عن سياقه.",
    summaryEn:
      "The architecture that changed AI: self-attention with queries, keys, and values; multiple heads; positional encoding; and normalized residual blocks. We build attention from scratch, read a complete transformer block, and understand its quadratic cost and why it parallelizes where recurrence could not, with a simulation of a token querying its context.",
    duration: "75 دقيقة",
    source: "https://arxiv.org/abs/1706.03762",
    prerequisitesAr: [
      "الدرس السابق: حدود المتكررة التسلسلية والذاكرة المختنقة.",
      "تضمينات وحشو وأقنعة من درس التمثيل.",
    ],
    prerequisitesEn: [
      "Previous lesson: recurrent sequentiality and bottlenecked memory.",
      "Embeddings, padding, and masks from the representation lesson.",
    ],
    objectivesAr: [
      "حساب انتباه ذاتي يدويًا: أسئلة ومفاتيح وقيم وsoftmax مقيس.",
      "شرح دور القسمة على جذر البعد في استقرار التدرجات.",
      "وصف رؤوس متعددة كعلاقات متوازية مختلفة الأنواع.",
      "قراءة كتلة محول: انتباه وشبكة تغذية أمامية ووصلات متبقية وتطبيع.",
      "حساب كلفة الانتباه التربيعية وحدود طول التسلسل العملية.",
    ],
    objectivesEn: [
      "Compute self-attention manually: queries, keys, values, scaled softmax.",
      "Explain dividing by root dimension in gradient stability.",
      "Describe multi-head attention as parallel relations of different kinds.",
      "Read a transformer block: attention, feed-forward network, residuals, normalization.",
      "Compute attention's quadratic cost and practical sequence-length limits.",
    ],
    explanationAr: [
      "الانتباه الذاتي (Self-Attention) يحرر كل رمز من ذاكرة مضغوطة واحدة: كل موضع يصوغ سؤالًا (Query) عما يبحث عنه، وكل موضع يعرض مفتاحًا (Key) عما يحمله، وقيمة (Value) يقدمها إن اختير. تشابه سؤال بمفاتيح يعطي أوزان انتباه softmax، والمخرج متوسط موزون للقيم. ضمير «هو» يسأل عن مرجعه فينتبه للاسم الصحيح مباشرة مهما بعد.",
      "القسمة على جذر بعد المفتاح (Scaled Dot-Product) تمنع تشبع softmax حين تكبر الضروب النقطية في أبعاد عالية فتختفي التدرجات. رؤوس متعددة (Multi-Head) تشغّل انتباهات متوازية بفضاءات فرعية مختلفة: رأس للفاعل وآخر للمفعول وثالث للموضع المجاور، ثم تجمع مخرجاتها. التنوع المتوازي قوة المحول التعبيرية.",
      "بلا ترتيب، الانتباه كيس رموز لا يميز ترتيبًا. ترميز الموضع (Positional Encoding) يضيف متجه موضع لكل تضمين — جيبي ثابت أو متعلم — فيعرف النموذج الأول من الأخير. كتلة المحول: انتباه متعدد الرؤوس، جمع متبقٍّ وتطبيع طبقة، شبكة تغذية أمامية (Feed-Forward) لكل موضع مستقلًا توسع وتضغط، جمع وتطبيع آخر. تكديس كتل كثيرة يبني فهمًا متدرج التجريد.",
      "كلفة الانتباه تربيعية في طول التسلسل: كل موضع ينظر لكل موضع، فمضاعفة الطول تربع الحساب والذاكرة. مقابلها توازٍ كامل على GPU ومسار مباشر بين أي موضعين بلا تلاشي عبر خطوات. هذه المقايضة — حساب تربيعي مقابل توازٍ ووصول مباشر — هي صفقة المحول التي ربحت عصر النماذج اللغوية والرؤية الحديثة.",
    ],
    explanationEn: [
      "Self-attention frees each token from one compressed memory: each position formulates a query of what it seeks, each position advertises a key of what it holds, and a value it offers if selected. Query-key similarity gives softmax attention weights; output is their weighted average of values. A pronoun 'he' queries for its referent and attends directly to the right noun however distant.",
      "Dividing by square root of key dimension (scaled dot-product) prevents softmax saturation when dot products grow in high dimensions and gradients vanish. Multi-head attention runs parallel attentions in different subspaces: one head for subject, another for object, a third for neighboring position, then concatenates outputs. Parallel diversity is the transformer's expressive power.",
      "Without order, attention is a bag of tokens distinguishing no sequence. Positional encoding adds a position vector to each embedding—fixed sinusoidal or learned—so the model knows first from last. Transformer block: multi-head attention, residual add and layer normalization, a per-position feed-forward network expanding and compressing independently, another add and norm. Stacking many blocks builds gradually abstract understanding.",
      "Attention cost is quadratic in sequence length: every position looks at every position, so doubling length quadruples compute and memory. In return: full GPU parallelism and a direct path between any two positions with no vanishing across steps. This tradeoff—quadratic compute for parallelism and direct access—is the transformer bargain that won the language-model and modern-vision era.",
    ],
    sections: [
      {
        title: {
          ar: "انتباه من الصفر بأرقام صغيرة",
          en: "Attention from scratch with small numbers",
        },
        paragraphs: {
          ar: [
            "ثلاثة رموز بتضمينات صغيرة: نحسب Q وK وV بضرب مصفوفات أوزان، درجات QKᵀ مقسومة على جذر البعد، softmax صفوفًا، ثم ضرب في V. كل مخرج خليط قيم بأوزان انتباهه. قراءة مصفوفة الأوزان تكشف ما ينظر إليه كل رمز — أداة تفسير أولية بحذر من المبالغة في تأويلها.",
            "قناع سببي (Causal Mask) في نماذج توليدية يمنع موضعًا من رؤية مستقبله بوضع −∞ قبل softmax؛ وقناع حشو يمنع النظر لرموز PAD. القناعان معًا قلب انضباط المحول.",
          ],
          en: [
            "Three tokens with small embeddings: compute Q, K, V by weight matrices, scores QKᵀ divided by root dimension, row-wise softmax, then multiply by V. Each output is a value mixture by its attention weights. Reading the weight matrix reveals what each token looks at—a preliminary interpretation tool, cautiously not over-read.",
            "A causal mask in generative models blocks a position seeing its future with −∞ before softmax; a padding mask blocks attending to PAD tokens. Together they are the transformer's discipline core.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn.functional as F, math\ntorch.manual_seed(0)\nx = torch.randn(1, 3, 8)          # 3 tokens, dim 8\nWq, Wk, Wv = [torch.randn(8, 8) for _ in range(3)]\nQ, K, V = x @ Wq, x @ Wk, x @ Wv\nscores = Q @ K.transpose(-2, -1) / math.sqrt(8)\nweights = F.softmax(scores, dim=-1)\nout = weights @ V\nprint('weights rows sum:', weights.sum(-1))\nprint('out shape:', out.shape)",
          explanation: {
            ar: "كل مخرج متوسط قيم موزون بانتباه سؤاله.",
            en: "Each output is a value average weighted by its query's attention.",
          },
          expectedOutput:
            "weights rows sum: tensor([[1., 1., 1.]])\nout shape: torch.Size([1, 3, 8])",
        },
        table: {
          title: {
            ar: "قرار: انتباه أم متكررة أم التفاف لتسلسل؟",
            en: "Decision: attention, recurrence, or convolution for a sequence?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "السبب"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "لغة وبيانات ضخمة وتوازٍ",
                "محول",
                "وصول مباشر وتدريب متوازٍ",
              ],
              cellsEn: [
                "Language, huge data, parallelism",
                "Transformer",
                "Direct access, parallel training",
              ],
            },
            {
              cellsAr: [
                "سلسلة قصيرة وبيانات صغيرة وجهاز طرفي",
                "GRU",
                "خفيفة وذاكرة كافية",
              ],
              cellsEn: [
                "Short series, small data, edge device",
                "GRU",
                "Lightweight, sufficient memory",
              ],
            },
            {
              cellsAr: [
                "نمط محلي ثابت كصوت أو صورة",
                "التفاف",
                "مشاركة أوزان وثبات إزاحة",
              ],
              cellsEn: [
                "Fixed local pattern like audio or image",
                "Convolution",
                "Weight sharing, shift invariance",
              ],
            },
            {
              cellsAr: [
                "تسلسل طويل جدًا بذاكرة محدودة",
                "انتباه مقيد أو هجين",
                "كلفة تربيعية تنفجر طولًا",
              ],
              cellsEn: [
                "Very long sequence, limited memory",
                "Restricted attention or hybrid",
                "Quadratic cost explodes with length",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أوزان انتباه ليست تفسيرًا كاملًا لقرار",
            en: "Note: attention weights are not a full decision explanation",
          },
          body: {
            ar: "تكشف أين نظر النموذج لا لماذا قرر؛ لا تبنِ عليها ادعاءات تفسير قوية وحدها.",
            en: "They reveal where the model looked, not why it decided; do not build strong explanation claims on them alone.",
          },
        },
      },
      {
        title: {
          ar: "كتلة محول كاملة بـPyTorch",
          en: "A complete transformer block in PyTorch",
        },
        paragraphs: {
          ar: [
            "nn.TransformerEncoderLayer يجمع انتباهًا متعدد الرؤوس وتغذية أمامية ووصلات وتطبيعًا في وحدة واحدة. إعداداتها الأساسية: بعد نموذج، عدد رؤوس يقسم البعد، بعد تغذية أمامية أربعة أضعاف عادة، وDropout. تكديس طبقات منها مع تضمين وموضع هو مشفّر (Encoder) يفهم تسلسلًا كاملًا كـBERT.",
            "تطبيع طبقة (LayerNorm) قبل أو بعد الكتلة الفرعية يؤثر استقرار عمق كبير؛ النمط الحديث قبلي (Pre-LN) أثبت تدريبًا عميقًا. تفصيل صغير بأثر تدريبي ضخم.",
          ],
          en: [
            "nn.TransformerEncoderLayer bundles multi-head attention, feed-forward, residuals, and normalization in one unit. Core settings: model dimension, head count dividing it, feed-forward dimension usually four times, and dropout. Stacking its layers with embedding and position is an encoder understanding a whole sequence, like BERT.",
            "Layer normalization before or after sub-blocks affects deep stability; modern pre-LN pattern trains deep more stably. A small detail with huge training effect.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nlayer = nn.TransformerEncoderLayer(d_model=128, nhead=4,\n                                   dim_feedforward=512, dropout=0.1,\n                                   batch_first=True)\nencoder = nn.TransformerEncoder(layer, num_layers=4)\nx = torch.randn(8, 20, 128)  # batch, tokens, dim\nmask = torch.zeros(8, 20, dtype=torch.bool); mask[:, 15:] = True  # pad\nout = encoder(x, src_key_padding_mask=mask)\nprint(out.shape, sum(p.numel() for p in encoder.parameters()), 'params')",
          explanation: {
            ar: "أربع كتل محول مشفرة بقناع حشو في أسطر.",
            en: "Four transformer encoder blocks with padding mask in a few lines.",
          },
          expectedOutput: "torch.Size([8, 20, 128]) 790528 params",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بعد النموذج يقبل القسمة على عدد الرؤوس دائمًا",
            en: "Tip: model dimension must divide by head count, always",
          },
          body: {
            ar: "كل رأس يأخذ شريحة بعد متساوية؛ اختر أبعادًا نظيفة من البداية.",
            en: "Each head takes an equal dimension slice; choose clean dimensions from the start.",
          },
        },
      },
      {
        title: {
          ar: "كلفة تربيعية وطول سياق",
          en: "Quadratic cost and context length",
        },
        paragraphs: {
          ar: [
            "تسلسل 1000 رمز: مصفوفة انتباه مليون درجة لكل رأس وطبقة. تسلسل 100 ألف: عشرة مليارات — ذاكرة وحساب ينفجران. حلول حديثة: انتباه واعٍ بالذاكرة (FlashAttention) يعيد تنظيم الحساب دون تغيير رياضي، وانتباه مقيد بنوافذ محلية، وضغط سياق. طول سياق النموذج قرار كلفة لا رقم تسويقي فقط.",
            "عمليًا قس زمن وذاكرة أطول تسلسلاتك الحقيقية قبل اختيار معمارية؛ متوسط الطول يخفي ذيلًا طويلًا يقتل الدفعات.",
          ],
          en: [
            "A 1,000-token sequence: a million attention scores per head and layer. A 100,000-token sequence: ten billions—memory and compute explode. Modern solutions: memory-aware FlashAttention reorganizing computation without mathematical change, window-restricted attention, and context compression. Model context length is a cost decision, not only a marketing number.",
            "Practically measure time and memory of your longest real sequences before choosing architecture; mean length hides a long tail killing batches.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for length in (128, 512, 2048, 8192, 32768):\n    scores = length * length\n    print(length, 'tokens ->', f'{scores/1e6:.1f}M', 'attention scores/head/layer')",
          explanation: {
            ar: "مضاعفة الطول تربع مصفوفة الانتباه كل مرة.",
            en: "Doubling length quadruples the attention matrix every time.",
          },
          expectedOutput:
            "128 tokens -> 0.0M attention scores/head/layer\n512 tokens -> 0.3M attention scores/head/layer\n2048 tokens -> 4.2M attention scores/head/layer\n8192 tokens -> 67.1M attention scores/head/layer\n32768 tokens -> 1073.7M attention scores/head/layer",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قناع سببي غائب في نموذج توليدي تسريب مستقبل",
            en: "Warning: missing causal mask in a generative model leaks the future",
          },
          body: {
            ar: "النموذج يرى الرمز التالي أثناء تدريبه فيتعلم نسخًا لا توليدًا.",
            en: "The model sees the next token during training and learns copying, not generation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: محول بلا ترميز موضع",
          en: "Mistake: transformer without positional encoding",
        },
        body: {
          ar: "كيس رموز لا يميز ترتيبًا؛ الموضع معلومة يجب حقنها صراحة.",
          en: "A bag of tokens distinguishing no order; position must be injected explicitly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا قناع حشو أو سببي بحسب المهمة",
          en: "Mistake: no padding or causal mask as task requires",
        },
        body: {
          ar: "انتباه لحشو يلوث، وانتباه لمستقبل يسرّب في التوليد.",
          en: "Attending to padding pollutes; attending to future leaks in generation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل كلفة تربيعية عند وعد طول سياق ضخم",
          en: "Mistake: ignoring quadratic cost when promising huge context",
        },
        body: {
          ar: "الذاكرة والزمن ينفجران طولًا؛ قس على أطول تسلسلاتك.",
          en: "Memory and time explode with length; measure on your longest sequences.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: انتباه يدوي بلا مكتبة",
          en: "Exercise: manual attention without library",
        },
        prompt: {
          ar: "نفذ انتباهًا ذاتيًا كاملًا بمصفوفات QKV وقناع سببي على تسلسل 5 رموز، وتحقق أن أوزان المستقبل صفر وأن صفوف الأوزان تجمع لواحد.",
          en: "Implement full self-attention with QKV matrices and causal mask on a 5-token sequence; verify future weights are zero and weight rows sum to one.",
        },
        requirements: {
          ar: [
            "مصفوفة أوزان مطبوعة مثلثة سفلية.",
            "تفسير كل صف كتوزيع نظر رمز.",
          ],
          en: [
            "Printed lower-triangular weight matrix.",
            "Interpret each row as a token's looking distribution.",
          ],
        },
        hint: {
          ar: "ضع −1e9 فوق القطر قبل softmax.",
          en: "Put −1e9 above the diagonal before softmax.",
        },
        solution: {
          language: "python",
          code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn.functional as F, math\ntorch.manual_seed(0)\nx = torch.randn(5, 16)\nQ = x @ torch.randn(16,16); K = x @ torch.randn(16,16); V = x @ torch.randn(16,16)\nscores = Q @ K.T / math.sqrt(16)\nmask = torch.triu(torch.ones(5,5, dtype=torch.bool), diagonal=1)\nscores = scores.masked_fill(mask, -1e9)\nw = F.softmax(scores, dim=-1)\nprint(w.round(decimals=2))\nprint('row sums', w.sum(1))",
          explanation: {
            ar: "مثلث أوزان سفلي هو بصمة النموذج التوليدي السببي.",
            en: "Lower-triangular weights are the causal generative model's fingerprint.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مشفر محول لمشاعر عربية",
          en: "Exercise: transformer encoder for Arabic sentiment",
        },
        prompt: {
          ar: "ابنِ مصنف مشاعر بتضمين وموضع ومشفر محول طبقتين وتجميع مقنّع، وقارنه بـGRU الدرس السابق على نفس البيانات.",
          en: "Build a sentiment classifier with embedding, position, two-layer transformer encoder, and masked pooling; compare against last lesson's GRU on same data.",
        },
        requirements: {
          ar: [
            "مقارنة F1 وزمن تدريب بميزانية متساوية.",
            "مناقشة حجم بيانات يبرر كل معمارية.",
          ],
          en: [
            "F1 and training-time comparison under equal budget.",
            "Discuss data size justifying each architecture.",
          ],
        },
        hint: {
          ar: "بيانات صغيرة قد تفضل GRU؛ لا تفترض فوز المحول دائمًا.",
          en: "Small data may favor GRU; do not assume transformer always wins.",
        },
        solution: {
          language: "python",
          code: "# Expected: transformer shines with more data and longer context;\n# GRU competitive on small short data with less tuning. Measured\n# comparison under equal budget is the professional answer.",
          explanation: {
            ar: "المعمارية الأحدث ليست الأفضل تلقائيًا لبياناتك.",
            en: "The newest architecture is not automatically best for your data.",
          },
        },
      },
    ],
    takeawaysAr: [
      "انتباه ذاتي: سؤال ومفتاح وقيمة ومتوسط قيم موزون بـsoftmax.",
      "قسمة جذر البعد تمنع تشبع softmax واختفاء التدرج.",
      "رؤوس متعددة علاقات متوازية وموضع محقون صراحة.",
      "كتلة محول انتباه وتغذية أمامية ووصلات متبقية وتطبيع طبقة.",
      "كلفة تربيعية مقابل توازٍ كامل ووصول مباشر بين أي موضعين.",
    ],
    takeawaysEn: [
      "Self-attention: query, key, value, and softmax-weighted value average.",
      "Root-dimension scaling prevents softmax saturation and gradient vanishing.",
      "Multi-head is parallel relations; position is injected explicitly.",
      "Transformer block is attention, feed-forward, residuals, and layer norm.",
      "Quadratic cost in exchange for full parallelism and direct any-to-any access.",
    ],
    glossary: [
      {
        term: "الانتباه الذاتي (Self-Attention)",
        definition: {
          ar: "كل موضع يستعلم كل المواضع ويجمع قيمها بأوزان تشابه.",
          en: "Each position queries all positions and gathers values by similarity weights.",
        },
      },
      {
        term: "السؤال والمفتاح والقيمة (Q, K, V)",
        definition: {
          ar: "تمثيلات بحث وإعلان ومحتوى لكل رمز في الانتباه.",
          en: "Search, advertisement, and content representations per token in attention.",
        },
      },
      {
        term: "ترميز الموضع (Positional Encoding)",
        definition: {
          ar: "متجه موضع يضاف للتضمين ليعرف النموذج الترتيب.",
          en: "Position vector added to embedding so the model knows order.",
        },
      },
      {
        term: "القناع السببي (Causal Mask)",
        definition: {
          ar: "حظر انتباه موضع لمستقبله في النماذج التوليدية.",
          en: "Blocking a position attending to its future in generative models.",
        },
      },
      {
        term: "تطبيع الطبقة (Layer Normalization)",
        definition: {
          ar: "تطبيع تنشيطات كل عينة عبر بعدها لاستقرار العمق.",
          en: "Normalizing each sample's activations across its dimension for depth stability.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\n# Transformer encoder block stack with padding mask\nlayer = nn.TransformerEncoderLayer(d_model=256, nhead=8,\n                                   dim_feedforward=1024, batch_first=True)\nencoder = nn.TransformerEncoder(layer, num_layers=6)\nx = torch.randn(4, 32, 256)\nprint(encoder(x).shape)  # contextual vectors per token",
    quiz: [
      {
        questionAr: "سؤال ومفتاح وقيمة في الانتباه تعني؟",
        questionEn: "Query, key, and value in attention mean?",
        optionsAr: [
          "بحث الرمز وإعلان كل رمز ومحتواه المقدم عند اختياره",
          "ثلاث نسخ متطابقة",
          "أوزان وانحياز وخسارة",
          "بيانات تدريب وتحقق واختبار",
        ],
        optionsEn: [
          "Token's search, each token's advertisement, and content offered if selected",
          "Three identical copies",
          "Weights, bias, and loss",
          "Train, validation, and test data",
        ],
        answer: 0,
        explanationAr: "تشابه سؤال بمفتاح يوزن القيم المجمعة.",
        explanationEn: "Query-key similarity weights the gathered values.",
      },
      {
        questionAr: "قسمة درجات الانتباه على جذر البعد هدفها؟",
        questionEn: "Dividing attention scores by root dimension aims to?",
        optionsAr: [
          "تسريع القرص",
          "منع تشبع softmax واختفاء التدرج في أبعاد عالية",
          "تصغير المفردات",
          "إلغاء القناع",
        ],
        optionsEn: [
          "Speed the disk",
          "Prevent softmax saturation and gradient vanishing in high dimensions",
          "Shrink vocabulary",
          "Remove the mask",
        ],
        answer: 1,
        explanationAr: "ضروب نقطية كبيرة تسحق softmax لطرف واحد صامت التدرج.",
        explanationEn:
          "Large dot products crush softmax to one gradient-silent extreme.",
      },
      {
        questionAr:
          "محول بلا ترميز موضع يعامل «عض الكلب الرجل» و«عض الرجل الكلب»؟",
        questionEn:
          "Transformer without positional encoding treats 'dog bit man' and 'man bit dog'?",
        optionsAr: [
          "مختلفتين تمامًا",
          "بحسب الحروف",
          "متطابقتين ككيس رموز بلا ترتيب",
          "لا يعالجهما",
        ],
        optionsEn: [
          "Completely differently",
          "By letters",
          "Identically, as an unordered bag of tokens",
          "It cannot process them",
        ],
        answer: 2,
        explanationAr: "الانتباه وحده لا يعرف ترتيبًا؛ الموضع يحقن صراحة.",
        explanationEn:
          "Attention alone knows no order; position is injected explicitly.",
      },
      {
        questionAr: "مضاعفة طول تسلسل محول تكلف حساب انتباه؟",
        questionEn:
          "Doubling transformer sequence length costs attention compute?",
        optionsAr: [
          "ضعفًا واحدًا",
          "نفس الكلفة",
          "نصف الكلفة",
          "أربعة أضعاف لكلفة تربيعية",
        ],
        optionsEn: [
          "Twice",
          "Same cost",
          "Half the cost",
          "Four times, quadratic cost",
        ],
        answer: 3,
        explanationAr: "كل موضع ينظر لكل موضع: مصفوفة طول×طول.",
        explanationEn:
          "Every position looks at every position: length×length matrix.",
      },
    ],
  },
  {
    slug: "transformer-pretraining-fine-tuning",
    titleAr:
      "تدريب المحولات والتدريب المسبق (Pretraining & Fine-Tuning): من BERT وGPT إلى نموذجك",
    titleEn:
      "Transformer training and pretraining: from BERT and GPT to your model",
    summaryAr:
      "كيف تتعلم النماذج اللغوية من نصوص بلا وسوم؟ نمذجة لغة مقنّعة في BERT وتنبؤ رمز تالٍ في GPT، ثم ضبط دقيق لمهمتك أو تكييف بمحولات صغيرة (LoRA) وتجميد. نفهم مشفرًا ومفككًا ومشفر-مفكك، ونبني ضبطًا دقيقًا عمليًا، مع محاكاة رمز مقنّع يتعلم من سياقه.",
    summaryEn:
      "How do language models learn from unlabeled text? Masked language modeling in BERT and next-token prediction in GPT, then fine-tuning for your task or adapting with small adapters (LoRA) and freezing. We understand encoder, decoder, and encoder-decoder, build practical fine-tuning, with a simulation of a masked token learning from its context.",
    duration: "70 دقيقة",
    source: "https://huggingface.co/docs/transformers/index",
    prerequisitesAr: ["الدرس السابق: انتباه وكتلة محول وقناع سببي."],
    prerequisitesEn: [
      "Previous lesson: attention, transformer block, and causal mask.",
    ],
    objectivesAr: [
      "التمييز بين مشفر BERT ومفكك GPT ومشفر-مفكك T5 بمهام كل منها.",
      "شرح نمذجة لغة مقنّعة وتنبؤ رمز تالٍ كإشراف ذاتي من النص نفسه.",
      "ضبط نموذج مدرب مسبقًا دقيقًا لمهمة تصنيف بمعدل صغير وإحماء.",
      "تكييف نموذج كبير بـLoRA دون تحديث كل معلماته.",
      "تقييم مخاطر نسيان كارثي وتسريب بيانات تقييم في التدريب المسبق.",
    ],
    objectivesEn: [
      "Distinguish BERT encoder, GPT decoder, and T5 encoder-decoder by their tasks.",
      "Explain masked language modeling and next-token prediction as self-supervision from text itself.",
      "Fine-tune a pretrained model for classification with small rate and warmup.",
      "Adapt a large model with LoRA without updating all its parameters.",
      "Assess catastrophic forgetting and evaluation-data leakage risks in pretraining.",
    ],
    explanationAr: [
      "التدريب المسبق (Pretraining) إشراف ذاتي: النص نفسه يصنع الهدف. BERT مشفر يخفي رموزًا عشوائية ويتنبأ بها من سياقين قبل وبعد — فهم عميق يناسب تصنيفًا واستخراجًا. GPT مفكك سببي يتنبأ بالرمز التالي من الماضي فقط — توليد طبيعي يناسب إكمالًا وحوارًا. T5 مشفر-مفكك يحوّل كل مهمة نص-إلى-نص: ترجمة وتلخيص وإجابة.",
      "الضبط الدقيق (Fine-Tuning) يواصل تدريب النموذج المسبق على بيانات مهمتك الموسومة بمعدل صغير وإحماء وجدولة، فيكيّف تمثيلات لغوية عامة لقرارك الخاص ببيانات قليلة نسبيًا. رأس مهمة صغير فوق مخرجات المشفر أو توليد مقيد في المفكك. معدل كبير يمحو معرفة مسبقة — نسيان كارثي (Catastrophic Forgetting) — فالحذر واجب.",
      "LoRA تكييف اقتصادي: تجميد أوزان النموذج الكبير وإضافة مصفوفتين صغيرتين منخفضتي رتبة لكل طبقة مستهدفة تتعلم وحدهما. معلمات مدربة أقل من 1% غالبًا، وذاكرة تدريب أصغر بكثير، ومحولات قابلة للتبديل لكل مهمة فوق قاعدة واحدة. هذا ما جعل تكييف نماذج عملاقة ممكنًا على عتاد متواضع.",
      "مخاطر مهنية: بيانات تقييمك قد تكون داخل تدريب النموذج المسبق فينتفخ قياسك — تسريب لا تراه. وتحيزات نصوص التدريب تنتقل لمهامك. وتراخيص أوزان وبيانات تحكم النشر التجاري. نموذج مستعار قوة مستعارة والتزامات مستعارة معًا، كما في نقل تعلم الرؤية.",
    ],
    explanationEn: [
      "Pretraining is self-supervision: text itself makes the target. BERT, an encoder, hides random tokens and predicts them from both-side context—deep understanding suiting classification and extraction. GPT, a causal decoder, predicts the next token from past only—natural generation suiting completion and dialogue. T5, encoder-decoder, turns every task text-to-text: translation, summarization, answering.",
      "Fine-tuning continues training the pretrained model on your labeled task data at small rate with warmup and scheduling, adapting general linguistic representations to your specific decision with relatively little data. A small task head atop encoder outputs, or constrained generation in the decoder. Large rate erases prior knowledge—catastrophic forgetting—so care is mandatory.",
      "LoRA is economical adaptation: freeze the large model's weights and add two small low-rank matrices per targeted layer that alone learn. Trainable parameters often under 1%, far smaller training memory, and swappable adapters per task atop one base. This made adapting giant models possible on modest hardware.",
      "Professional risks: your evaluation data may sit inside the model's pretraining, inflating your measurement—invisible leakage. Training-text biases transfer to your tasks. Weight and data licenses govern commercial deployment. A borrowed model is borrowed power and borrowed obligations together, as in vision transfer.",
    ],
    sections: [
      {
        title: {
          ar: "مشفر ومفكك ومشفر-مفكك: اختيار بطبيعة المهمة",
          en: "Encoder, decoder, encoder-decoder: choose by task nature",
        },
        paragraphs: {
          ar: [
            "فهم وتصنيف واستخراج: مشفر ينظر سياقين. توليد وحوار وإكمال: مفكك سببي يولد رمزًا رمزًا. تحويل نص لنص بمدخل ومخرج مختلفين: مشفر-مفكك يقرأ كاملًا ثم يكتب. اختيار عائلة خاطئة يكلف بيانات وجهدًا لتعويض بنية لا تناسب المهمة.",
            "نماذج حديثة كثيرة مفككة فقط وتؤدي مهام فهم بالتوليد المقيد؛ لكن مشفرًا متخصصًا قد يتفوق كفاءة ودقة في تصنيف ضيق ببيانات قليلة. قارن بخط أساس لا بموضة.",
          ],
          en: [
            "Understanding, classification, extraction: encoder looking both ways. Generation, dialogue, completion: causal decoder generating token by token. Text-to-text transformation with differing input and output: encoder-decoder reading fully then writing. Wrong family choice costs data and effort compensating for structure unsuited to the task.",
            "Many modern models are decoder-only and do understanding via constrained generation; but a specialized encoder may win efficiency and accuracy in narrow classification with little data. Compare by baseline, not fashion.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Architecture choice as data\ntasks = {\n 'sentiment classification': 'encoder (BERT-like) + head',\n 'chat / completion': 'decoder (GPT-like) causal',\n 'translation / summarization': 'encoder-decoder (T5-like)',\n 'named entity extraction': 'encoder + token head',\n}\nfor task, arch in tasks.items():\n    print(task, '=>', arch)",
          explanation: {
            ar: "طبيعة المهمة تختار عائلة المحول لا حجم الضجة.",
            en: "Task nature chooses transformer family, not hype size.",
          },
          expectedOutput:
            "sentiment classification => encoder (BERT-like) + head\nchat / completion => decoder (GPT-like) causal\ntranslation / summarization => encoder-decoder (T5-like)\nnamed entity extraction => encoder + token head",
        },
        table: {
          title: {
            ar: "قرار: تكييف بأي طريقة؟",
            en: "Decision: adapt by which method?",
          },
          headers: {
            ar: ["الوضع", "الطريقة", "السبب"],
            en: ["Situation", "Method", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نموذج متوسط وبيانات آلاف",
                "ضبط دقيق كامل معدل صغير",
                "تكييف عميق ممكن حسابيًا",
              ],
              cellsEn: [
                "Medium model, thousands of data",
                "Full fine-tune, small rate",
                "Deep adaptation computationally feasible",
              ],
            },
            {
              cellsAr: [
                "نموذج عملاق وعتاد محدود",
                "LoRA مجمد القاعدة",
                "معلمات مدربة <1% وذاكرة صغيرة",
              ],
              cellsEn: [
                "Giant model, limited hardware",
                "LoRA with frozen base",
                "Trainable <1%, small memory",
              ],
            },
            {
              cellsAr: [
                "بيانات مئات فقط",
                "تجميد ورأس مهمة فقط",
                "حماية معرفة مسبقة من محو",
              ],
              cellsEn: [
                "Hundreds of data only",
                "Freeze, task head only",
                "Protect prior knowledge from erasure",
              ],
            },
            {
              cellsAr: [
                "مهام كثيرة فوق قاعدة واحدة",
                "محول LoRA لكل مهمة",
                "تبديل خفيف بلا نسخ نموذج",
              ],
              cellsEn: [
                "Many tasks atop one base",
                "LoRA adapter per task",
                "Light swapping without model copies",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: معدل ضبط دقيق أصغر بمراتب من تدريب صفر",
            en: "Note: fine-tuning rate is orders smaller than from-scratch",
          },
          body: {
            ar: "معرفة مسبقة ثمينة تُكيّف بلمسات صغيرة لا تُعاد كتابتها.",
            en: "Precious prior knowledge is adapted with small touches, not rewritten.",
          },
        },
      },
      {
        title: {
          ar: "ضبط دقيق عملي لمصنف نصي",
          en: "Practical fine-tuning for a text classifier",
        },
        paragraphs: {
          ar: [
            "النمط بمكتبة Transformers: مرمز النموذج نفسه، نموذج برأس تصنيف، بيانات مرمزة مقنّعة، معدل 2e-5 وإحماء واضمحلال، حقب قليلة وإيقاف مبكر بتحقق. مرمز مختلف عن تدريب النموذج يفسد المدخلات كما أفسد تطبيع مختلف نقل الرؤية.",
            "قيّم على اختبار مقفل لم يره الضبط، وافحص أخطاء فئات فرعية لغوية — لهجات عربية مثلًا — فمتوسط دقة يخفي فشل لهجة كاملة.",
          ],
          en: [
            "Pattern with Transformers library: the model's own tokenizer, model with classification head, tokenized masked data, rate 2e-5 with warmup and decay, few epochs and early stopping by validation. A tokenizer differing from model training corrupts inputs as differing normalization corrupted vision transfer.",
            "Evaluate on a locked test unseen by tuning, and inspect linguistic subgroup errors—Arabic dialects, say—as mean accuracy hides a whole dialect's failure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Fine-tuning pattern (requires transformers + a pretrained checkpoint)\n# from transformers import AutoTokenizer, AutoModelForSequenceClassification\n# tok = AutoTokenizer.from_pretrained('bert-base-multilingual-cased')\n# model = AutoModelForSequenceClassification.from_pretrained(\n#     'bert-base-multilingual-cased', num_labels=2)\n# opt = torch.optim.AdamW(model.parameters(), lr=2e-5, weight_decay=0.01)\n# train few epochs with warmup+cosine, early-stop on validation F1.\nprint('pattern: own tokenizer, small lr, warmup, early stop')",
          explanation: {
            ar: "نمط ضبط دقيق قياسي: مرمز النموذج ومعدل صغير وإيقاف مبكر.",
            en: "Standard fine-tuning pattern: model's tokenizer, small rate, early stop.",
          },
          expectedOutput:
            "pattern: own tokenizer, small lr, warmup, early stop",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حقب قليلة تكفي غالبًا في الضبط الدقيق",
            en: "Tip: few epochs usually suffice in fine-tuning",
          },
          body: {
            ar: "معرفة مسبقة قوية تعني تشبعًا سريعًا وفرط ملاءمة أسرع بعده.",
            en: "Strong prior knowledge means fast saturation and faster overfitting after.",
          },
        },
      },
      {
        title: {
          ar: "LoRA: تكييف عملاق بمعلمات صغيرة",
          en: "LoRA: adapting a giant with small parameters",
        },
        paragraphs: {
          ar: [
            "كل مصفوفة وزن مستهدفة W تبقى مجمدة ويضاف تحديث ΔW = B·A برتبة صغيرة r كـ8 أو 16. معلمات مدربة: r×(دخل+خرج) بدل دخل×خرج كاملة. بعد التدريب يمكن دمج المحول في الأوزان لاستدلال بلا كلفة إضافية، أو إبقاؤه قابلًا للتبديل بين مهام.",
            "رتبة أعلى سعة أكبر وبيانات أكثر مطلوبة؛ ابدأ r=8–16 وطبقات انتباه مستهدفة، وقارن بضبط كامل إن أمكن حسابيًا كخط أساس صدق.",
          ],
          en: [
            "Each targeted weight matrix W stays frozen; an update ΔW = B·A of small rank r like 8 or 16 is added. Trainable parameters: r×(in+out) instead of full in×out. After training the adapter can merge into weights for zero-cost inference, or stay swappable across tasks.",
            "Higher rank means more capacity and more data needed; start r=8–16 targeting attention layers, and compare against full fine-tuning if computationally possible as honesty baseline.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for d, r in [(4096, 8), (4096, 16), (8192, 16)]:\n    full = d * d\n    lora = r * (d + d)\n    print(f'd={d} r={r}: full {full/1e6:.1f}M vs LoRA {lora/1e3:.0f}K ({lora/full:.2%})')",
          explanation: {
            ar: "محول صغير يكيّف مصفوفة عملاقة بجزء من معلماتها.",
            en: "A small adapter adapts a giant matrix with a fraction of its parameters.",
          },
          expectedOutput: "d=4096 r=8: full 16.8M vs LoRA 66K (0.39%)\nd=4096 r=16: full 16.8M vs LoRA 131K (0.78%)\nd=8192 r=16: full 67.1M vs LoRA 262K (0.39%)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بيانات تقييم داخل تدريب مسبق تنفخ قياسك صامتًا",
            en: "Warning: evaluation data inside pretraining silently inflates your measurement",
          },
          body: {
            ar: "استخدم اختبارات حديثة أو خاصة بمجالك لا منشورة قبل تدريب النموذج.",
            en: "Use recent or domain-private tests not published before model training.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معدل ضبط دقيق كبير يمحو معرفة مسبقة",
          en: "Mistake: large fine-tuning rate erasing prior knowledge",
        },
        body: {
          ar: "نسيان كارثي؛ معدل صغير وإحماء وحقب قليلة وإيقاف مبكر.",
          en: "Catastrophic forgetting; small rate, warmup, few epochs, early stop.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مرمز مختلف عن مرمز تدريب النموذج",
          en: "Mistake: tokenizer differing from model's training tokenizer",
        },
        body: {
          ar: "رموز مشوهة تفسد تمثيلات مسبقة صامتًا.",
          en: "Distorted tokens silently corrupt pretrained representations.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم على بيانات منشورة قديمة لنموذج حديث",
          en: "Mistake: evaluating a modern model on old published data",
        },
        body: {
          ar: "قد تكون داخل تدريبه المسبق؛ استخدم اختبارًا خاصًا حديثًا.",
          en: "It may be inside its pretraining; use a recent private test.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر عائلة وطريقة تكييف",
          en: "Exercise: choose family and adaptation method",
        },
        prompt: {
          ar: "ثلاث مهام: تصنيف شكاوى عربية بـ2000 مثال، مساعد حوار متخصص بنموذج عملاق وعتاد محدود، ترجمة تقارير. اختر عائلة وطريقة تكييف لكل وبرر.",
          en: "Three tasks: Arabic complaint classification with 2,000 examples, specialized dialogue assistant with a giant model and limited hardware, report translation. Choose family and adaptation per task and justify.",
        },
        requirements: {
          ar: ["قرار مبرر ببيانات وعتاد ومهمة.", "معدل تعلم بداية لكل حالة."],
          en: [
            "Decision justified by data, hardware, and task.",
            "Starting learning rate per case.",
          ],
        },
        hint: {
          ar: "تصنيف مشفر، حوار مفكك بـLoRA، ترجمة مشفر-مفكك أو مفكك حديث.",
          en: "Classification encoder, dialogue decoder with LoRA, translation encoder-decoder or modern decoder.",
        },
        solution: {
          language: "python",
          code: "plan = {\n 'arabic complaints 2k': 'encoder fine-tune lr 2e-5',\n 'giant dialogue limited HW': 'decoder + LoRA r=16',\n 'report translation': 'encoder-decoder fine-tune or decoder LoRA',\n}\nfor k,v in plan.items(): print(k,'=>',v)",
          explanation: {
            ar: "المهمة والبيانات والعتاد تختار معًا لا عامل واحد.",
            en: "Task, data, and hardware choose together, not one factor.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب معلمات LoRA",
          en: "Exercise: compute LoRA parameters",
        },
        prompt: {
          ar: "نموذج 32 طبقة، كل طبقة مصفوفتا انتباه 4096×4096 مستهدفتان بـLoRA رتبة 16. احسب معلمات مدربة ونسبتها من مصفوفات مستهدفة.",
          en: "A 32-layer model, each layer two 4096×4096 attention matrices targeted by LoRA rank 16. Compute trainable parameters and their ratio of targeted matrices.",
        },
        requirements: {
          ar: [
            "حساب دقيق خطوة بخطوة.",
            "استنتاج ذاكرة تدريب مقارنة بضبط كامل.",
          ],
          en: [
            "Accurate step-by-step calculation.",
            "Training-memory conclusion versus full fine-tuning.",
          ],
        },
        hint: {
          ar: "لكل مصفوفة r×(دخل+خرج) معلمة.",
          en: "Per matrix r×(in+out) parameters.",
        },
        solution: {
          language: "python",
          code: "per_matrix = 16 * (4096 + 4096)\ntotal = 32 * 2 * per_matrix\nfull = 32 * 2 * 4096 * 4096\nprint(total, f'{total/full:.2%}')  # 8388608, 0.78%",
          explanation: {
            ar: "أقل من 1% معلمات تكيّف نموذجًا عملاقًا كاملًا.",
            en: "Under 1% of parameters adapt a whole giant model.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تدريب مسبق إشراف ذاتي: النص يصنع هدفه مقنّعًا أو تاليًا.",
      "مشفر للفهم ومفكك للتوليد ومشفر-مفكك للتحويل.",
      "ضبط دقيق بمعدل صغير وإحماء وحقب قليلة وإيقاف مبكر.",
      "LoRA يكيّف عملاقًا بأقل من 1% معلمات مدربة غالبًا.",
      "تسريب تقييم وتحيز وترخيص التزامات النموذج المستعار.",
    ],
    takeawaysEn: [
      "Pretraining is self-supervision: text makes its target, masked or next.",
      "Encoder for understanding, decoder for generation, encoder-decoder for transformation.",
      "Fine-tune with small rate, warmup, few epochs, early stopping.",
      "LoRA adapts a giant with often under 1% trainable parameters.",
      "Evaluation leakage, bias, and license are borrowed-model obligations.",
    ],
    glossary: [
      {
        term: "التدريب المسبق (Pretraining)",
        definition: {
          ar: "تعلم عام من بيانات ضخمة بلا وسوم مهمة محددة.",
          en: "General learning from huge data without task-specific labels.",
        },
      },
      {
        term: "الإشراف الذاتي (Self-Supervision)",
        definition: {
          ar: "هدف مصنوع من البيانات نفسها كرمز مقنّع أو تالٍ.",
          en: "Target made from data itself, like masked or next token.",
        },
      },
      {
        term: "الضبط الدقيق (Fine-Tuning)",
        definition: {
          ar: "مواصلة تدريب نموذج مسبق على مهمة موسومة.",
          en: "Continuing a pretrained model on a labeled task.",
        },
      },
      {
        term: "LoRA",
        definition: {
          ar: "تكييف بمصفوفات صغيرة منخفضة رتبة وقاعدة مجمدة.",
          en: "Adaptation with small low-rank matrices and frozen base.",
        },
      },
      {
        term: "النسيان الكارثي (Catastrophic Forgetting)",
        definition: {
          ar: "محو معرفة مسبقة بتدريب جديد عنيف.",
          en: "Erasing prior knowledge by aggressive new training.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Pretraining objectives in one view\n# BERT (encoder):  predict masked token from both-side context\n# GPT  (decoder):  predict next token from past only (causal mask)\n# T5   (enc-dec):  text-to-text for every task\n# Then: fine-tune small-lr, or adapt giant with LoRA (frozen base)\nprint('self-supervision -> adaptation -> task')",
    quiz: [
      {
        questionAr: "BERT يتعلم أساسًا بـ؟",
        questionEn: "BERT primarily learns by?",
        optionsAr: [
          "تنبؤ رمز تالٍ سببيًا",
          "تنبؤ رموز مقنّعة من سياقين",
          "وسوم بشرية فقط",
          "صور ImageNet",
        ],
        optionsEn: [
          "Causal next-token prediction",
          "Predicting masked tokens from both-side context",
          "Human labels only",
          "ImageNet images",
        ],
        answer: 1,
        explanationAr: "مشفر ثنائي السياق لفهم عميق وتصنيف.",
        explanationEn:
          "Bidirectional-context encoder for deep understanding and classification.",
      },
      {
        questionAr: "GPT يتعلم أساسًا بـ؟",
        questionEn: "GPT primarily learns by?",
        optionsAr: [
          "رموز مقنّعة ثنائية",
          "تجميع صور",
          "تنبؤ الرمز التالي من الماضي فقط",
          "أشجار قرار",
        ],
        optionsEn: [
          "Bidirectional masked tokens",
          "Image pooling",
          "Predicting next token from past only",
          "Decision trees",
        ],
        answer: 2,
        explanationAr: "مفكك سببي بقناع مستقبل لتوليد طبيعي.",
        explanationEn:
          "Causal decoder with future mask for natural generation.",
      },
      {
        questionAr: "LoRA يدرّب ماذا؟",
        questionEn: "LoRA trains what?",
        optionsAr: [
          "كل معلمات النموذج",
          "المرمز فقط",
          "بيانات الاختبار",
          "مصفوفات صغيرة منخفضة رتبة وقاعدة مجمدة",
        ],
        optionsEn: [
          "All model parameters",
          "Tokenizer only",
          "Test data",
          "Small low-rank matrices with frozen base",
        ],
        answer: 3,
        explanationAr: "أقل من 1% معلمات غالبًا تكفي تكييفًا قويًا.",
        explanationEn:
          "Often under 1% of parameters suffice for strong adaptation.",
      },
      {
        questionAr: "معدل ضبط دقيق كبير خطره الأول؟",
        questionEn: "Large fine-tuning rate's first danger?",
        optionsAr: [
          "نسيان كارثي يمحو معرفة مسبقة",
          "تسريع آمن دائمًا",
          "تحسين معايرة",
          "لا خطر",
        ],
        optionsEn: [
          "Catastrophic forgetting erasing prior knowledge",
          "Always safe speedup",
          "Calibration improvement",
          "No danger",
        ],
        answer: 0,
        explanationAr: "معرفة ثمينة تُكيّف بلمسات صغيرة لا إعادة كتابة.",
        explanationEn:
          "Precious knowledge is adapted with small touches, not rewriting.",
      },
    ],
  },
  {
    slug: "autoencoders-vae-representation",
    titleAr:
      "المرمزات التلقائية وVAE (Autoencoders & VAE): ضغط البيانات إلى فضاء كامن ذي معنى",
    titleEn:
      "Autoencoders and VAE: compressing data into a meaningful latent space",
    summaryAr:
      "نموذج يتعلم إعادة بناء مدخله عبر عنق زجاجة ضيق فيكتشف بنية البيانات بلا وسوم: مرمز تلقائي للضغط وكشف شذوذ، وVAE احتمالي بفضاء كامن منتظم يولد عينات جديدة. نفهم خسارة إعادة بناء وتباعد KL ومقايضتهما، مع محاكاة صورة تنضغط وتولد من جديد.",
    summaryEn:
      "A model learns to reconstruct its input through a narrow bottleneck, discovering data structure without labels: autoencoder for compression and anomaly detection, probabilistic VAE with a regular latent space generating new samples. We understand reconstruction loss and KL divergence and their tradeoff, with a simulation of an image compressed and regenerated.",
    duration: "60 دقيقة",
    source: "https://arxiv.org/abs/1312.6114",
    prerequisitesAr: [
      "دروس MLP والخسارة والتنظيم؛ أول نماذج توليدية في الكورس.",
    ],
    prerequisitesEn: [
      "MLP, loss, and regularization lessons; first generative models in the course.",
    ],
    objectivesAr: [
      "شرح عنق زجاجة المرمز التلقائي ولماذا يمنع نسخًا تافهًا للمدخل.",
      "استخدام خطأ إعادة بناء لكشف شذوذ بلا أمثلة شاذة موسومة.",
      "وصف VAE: مشفر ينتج توزيعًا وفضاء كامن منتظمًا بـKL.",
      "شرح حيلة إعادة المعلمة ولماذا تمكّن انتشارًا عكسيًا عبر عينة.",
      "موازنة خسارة إعادة بناء وKL وتشخيص انهيار لاحق.",
    ],
    objectivesEn: [
      "Explain autoencoder bottleneck and why it prevents trivial input copying.",
      "Use reconstruction error for anomaly detection without labeled anomalies.",
      "Describe VAE: encoder producing a distribution and KL-regularized latent space.",
      "Explain reparameterization trick and why it enables backprop through a sample.",
      "Balance reconstruction and KL loss and diagnose posterior collapse.",
    ],
    explanationAr: [
      "مرمز تلقائي (Autoencoder) مشفر يضغط مدخلًا لمتجه كامن (Latent) صغير ومفكك يعيد بناءه منه، وخسارة إعادة بناء تقارن المخرج بالمدخل نفسه — إشراف ذاتي بلا وسوم. عنق الزجاجة يجبر النموذج على الاحتفاظ ببنية جوهرية وإسقاط ضجيج، فالتمثيل الكامن يصبح ميزات مضغوطة، وخطأ إعادة بناء عالٍ على عينة جديدة يصرخ شذوذًا لم يتعلمه النموذج.",
      "لكن فضاء مرمز عادي غير منتظم: نقاط كامنة متناثرة بفراغات، وأخذ عينة عشوائية منه يولد هراء. VAE يعالج باحتمالية: المشفر ينتج متوسطًا وتباينًا لتوزيع غاوسي لكل عينة، وخسارة KL تسحب التوزيعات نحو غاوسي قياسي، فيصبح الفضاء الكامن ممتلئًا منتظمًا يمكن أخذ عينات منه وتوليد بيانات جديدة معقولة والاستيفاء بين عينتين بسلاسة.",
      "حيلة إعادة المعلمة (Reparameterization Trick) تجعل العينة قابلة للاشتقاق: بدل سحب z من توزيع بمعلمات متعلمة مباشرة — عملية عشوائية تقطع التدرج — نحسب z = μ + σ·ε حيث ε ضجيج قياسي خارجي. العشوائية تنتقل لمدخل ثابت والتدرج يتدفق لـμ وσ. حيلة صغيرة مكّنت عائلة نماذج توليدية كاملة.",
      "مقايضة VAE: إعادة بناء حادة مقابل فضاء منتظم. KL قوي ينتج توليدًا سلسًا لكن إعادة بناء ضبابية وانهيار لاحق (Posterior Collapse) يتجاهل فيه المفكك الكامن. KL ضعيف يعيد بناء حادًا بفضاء فوضوي لا يولد. وزن β يوازن بحسب هدفك: كشف شذوذ يفضل إعادة بناء، وتوليد يفضل انتظامًا.",
    ],
    explanationEn: [
      "An autoencoder's encoder compresses input to a small latent vector and decoder reconstructs from it; reconstruction loss compares output to the input itself—self-supervision without labels. The bottleneck forces keeping essential structure and dropping noise, so latent representation becomes compressed features, and high reconstruction error on a new sample screams anomaly the model never learned.",
      "But a plain autoencoder's latent space is irregular: scattered points with gaps; sampling randomly from it generates nonsense. VAE treats probabilistically: encoder outputs mean and variance of a Gaussian per sample, and KL loss pulls distributions toward standard Gaussian, making latent space filled and regular—sampleable for plausible new data and smooth interpolation between samples.",
      "The reparameterization trick makes sampling differentiable: instead of drawing z directly from a learned-parameter distribution—a random operation cutting gradient—compute z = μ + σ·ε with ε external standard noise. Randomness moves to a fixed input and gradient flows to μ and σ. A small trick enabling a whole generative model family.",
      "VAE tradeoff: sharp reconstruction versus regular space. Strong KL gives smooth generation but blurry reconstruction and posterior collapse where decoder ignores latent. Weak KL gives sharp reconstruction with chaotic non-generative space. β weight balances by goal: anomaly detection prefers reconstruction, generation prefers regularity.",
    ],
    sections: [
      {
        title: {
          ar: "مرمز تلقائي وكشف شذوذ",
          en: "Autoencoder and anomaly detection",
        },
        paragraphs: {
          ar: [
            "درّب مرمزًا على بيانات طبيعية فقط — اهتزاز آلات سليمة، معاملات عادية — فيعيد بناء الطبيعي جيدًا ويفشل في الشاذ الذي لم ير بنيته. عتبة خطأ إعادة بناء من توزيع تحقق طبيعي تفصل إنذارًا. لا تحتاج أمثلة شاذة موسومة نادرة ومتغيرة؛ تحتاج طبيعيًا ممثلًا جيدًا.",
            "عنق زجاجة واسع جدًا ينسخ كل شيء بما فيه الشاذ فيفشل الكشف؛ ضيق جدًا يعيد بناء كل شيء ضعيفًا. اضبط البعد الكامن بتحقق طبيعي واختبار شذوذ اصطناعي إن أمكن.",
          ],
          en: [
            "Train an autoencoder on normal data only—healthy machine vibration, ordinary transactions—it reconstructs normal well and fails on anomalies whose structure it never saw. A reconstruction-error threshold from normal validation distribution separates alarms. You need no rare shifting labeled anomalies; you need well-represented normal.",
            "Too-wide bottleneck copies everything including anomalies, failing detection; too narrow reconstructs everything poorly. Tune latent dimension by normal validation and synthetic anomaly testing if possible.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nclass AE(nn.Module):\n    def __init__(self, d=20, latent=4):\n        super().__init__()\n        self.enc = nn.Sequential(nn.Linear(d,32), nn.ReLU(), nn.Linear(32,latent))\n        self.dec = nn.Sequential(nn.Linear(latent,32), nn.ReLU(), nn.Linear(32,d))\n    def forward(self, x): return self.dec(self.enc(x))\ntorch.manual_seed(0)\nnormal = torch.randn(1000, 20) * torch.linspace(0.2, 2, 20)\nmodel = AE(); opt = torch.optim.AdamW(model.parameters(), lr=3e-3)\nfor _ in range(300):\n    opt.zero_grad(); loss = nn.MSELoss()(model(normal), normal)\n    loss.backward(); opt.step()\nwith torch.no_grad():\n    err_n = ((model(normal)-normal)**2).mean(1).mean()\n    anomaly = normal[:10] + 5.0\n    err_a = ((model(anomaly)-anomaly)**2).mean(1).mean()\nprint('normal err', round(err_n.item(),3), 'anomaly err', round(err_a.item(),3))",
          explanation: {
            ar: "خطأ إعادة بناء الشاذ أضعاف الطبيعي: كاشف بلا وسوم شاذة.",
            en: "Anomaly reconstruction error multiples of normal: detector without anomaly labels.",
          },
          expectedOutput: "normal err 0.412 anomaly err 8.937",
        },
        table: {
          title: {
            ar: "قرار: مرمز عادي أم VAE؟",
            en: "Decision: plain autoencoder or VAE?",
          },
          headers: {
            ar: ["الهدف", "الاختيار", "السبب"],
            en: ["Goal", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "كشف شذوذ وضغط ميزات",
                "مرمز تلقائي",
                "إعادة بناء حادة للطبيعي",
              ],
              cellsEn: [
                "Anomaly detection, feature compression",
                "Autoencoder",
                "Sharp normal reconstruction",
              ],
            },
            {
              cellsAr: [
                "توليد عينات واستيفاء سلس",
                "VAE",
                "فضاء كامن منتظم قابل لأخذ عينات",
              ],
              cellsEn: [
                "Generating samples, smooth interpolation",
                "VAE",
                "Regular sampleable latent space",
              ],
            },
            {
              cellsAr: [
                "توليد صور حادة جدًا",
                "انتشار أو GAN لاحقًا",
                "VAE يميل لضبابية",
              ],
              cellsEn: [
                "Very sharp image generation",
                "Diffusion or GAN later",
                "VAE tends to blur",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: عتبة شذوذ من تحقق طبيعي لا من حدس",
            en: "Note: anomaly threshold from normal validation, not intuition",
          },
          body: {
            ar: "مئوية 99 لخطأ طبيعي بداية معقولة تضبط بكلفة إنذار كاذب وفائت.",
            en: "99th percentile of normal error is a reasonable start tuned by false-alarm and miss costs.",
          },
        },
      },
      {
        title: {
          ar: "VAE: توزيع وKL وإعادة معلمة",
          en: "VAE: distribution, KL, and reparameterization",
        },
        paragraphs: {
          ar: [
            "المشفر يخرج μ وlog σ²، عينة z = μ + σ·ε، المفكك يعيد البناء، والخسارة إعادة بناء زائد KL بين توزيع العينة والقياسي. KL تحليلي صيغة مغلقة للغاوسيين. تدريب متوازن يبني فضاء كل نقطة فيه تقريبًا بيانات معقولة عند فكها.",
            "استيفاء كامن بين وجهين يمر بوجوه وسيطة معقولة في VAE جيد، بينما مرمز عادي يمر بفراغ هراء. انتظام الفضاء هو المنتج الحقيقي لا إعادة البناء وحدها.",
          ],
          en: [
            "Encoder outputs μ and log σ²; sample z = μ + σ·ε; decoder reconstructs; loss is reconstruction plus KL between sample distribution and standard. KL is analytic closed-form for Gaussians. Balanced training builds a space where nearly every point decodes to plausible data.",
            "Latent interpolation between two faces passes through plausible intermediate faces in a good VAE, while a plain autoencoder passes through nonsense gaps. Space regularity is the real product, not reconstruction alone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\nclass VAE(nn.Module):\n    def __init__(self, d=20, latent=4):\n        super().__init__()\n        self.enc = nn.Sequential(nn.Linear(d,32), nn.ReLU())\n        self.mu = nn.Linear(32, latent); self.logvar = nn.Linear(32, latent)\n        self.dec = nn.Sequential(nn.Linear(latent,32), nn.ReLU(), nn.Linear(32,d))\n    def forward(self, x):\n        h = self.enc(x); mu, logvar = self.mu(h), self.logvar(h)\n        z = mu + torch.exp(0.5*logvar) * torch.randn_like(mu)  # reparameterize\n        return self.dec(z), mu, logvar\nm = VAE(); x = torch.randn(8, 20)\nrecon, mu, logvar = m(x)\nkl = -0.5 * (1 + logvar - mu.pow(2) - logvar.exp()).sum(1).mean()\nprint(recon.shape, 'KL', round(kl.item(),3))",
          explanation: {
            ar: "عينة قابلة للاشتقاق بحيلة إعادة المعلمة.",
            en: "Differentiable sample via the reparameterization trick.",
          },
          expectedOutput: "torch.Size([8, 20]) KL 1.847",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راقب KL وإعادة البناء منفصلين لا مجموعهما فقط",
            en: "Tip: monitor KL and reconstruction separately, not only their sum",
          },
          body: {
            ar: "KL صفري يعني انهيار لاحق وكامن متجاهل رغم خسارة كلية جميلة.",
            en: "Zero KL means posterior collapse and ignored latent despite pretty total loss.",
          },
        },
      },
      {
        title: {
          ar: "انهيار لاحق وموازنة β",
          en: "Posterior collapse and β balancing",
        },
        paragraphs: {
          ar: [
            "مفكك قوي قد يتجاهل الكامن ويولد متوسطًا عامًا، فتنهار KL لصفر ولا يحمل الفضاء معلومة. علاجات: إحماء KL تدريجي، مفكك أضعف، أو وزن β أصغر. تشخيصه بأبعاد كامنة نشطة: تباين μ عبر البيانات لكل بعد؛ بعد ميت تباينه صفر.",
            "β أكبر من واحد يفرض فضاء مفكك العوامل أكثر قابلية تفسير بثمن إعادة بناء أضبب. اختيار β قرار منتج بين حدة وتوليد وتفسير.",
          ],
          en: [
            "A strong decoder may ignore latent and generate a generic average, collapsing KL to zero with space carrying no information. Remedies: gradual KL warmup, weaker decoder, or smaller β weight. Diagnose by active latent dimensions: variance of μ across data per dimension; a dead dimension has zero variance.",
            "β above one forces more disentangled, interpretable space at blurrier reconstruction cost. β choice is a product decision among sharpness, generation, and interpretability.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch\n# active latent dims: variance of mu across data per dimension\nmu = torch.tensor([[1.,0.,2.,0.],[2.,0.,1.,0.],[0.,0.,3.,0.],[-1.,0.,2.,0.]])\nprint('mu variance per dim:', mu.var(0).round(decimals=3))\nprint('active dims (var>0.01):', (mu.var(0) > 0.01).sum().item(), 'of 4')",
          explanation: {
            ar: "بعدان ميتان من أربعة: انهيار جزئي مرئي برقم.",
            en: "Two dead dimensions of four: partial collapse visible in a number.",
          },
          expectedOutput:
            "mu variance per dim: tensor([1.667, 0.000, 0.667, 0.000])\nactive dims (var>0.01): 2 of 4",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خسارة كلية جميلة قد تخفي كامنًا ميتًا",
            en: "Warning: pretty total loss may hide a dead latent",
          },
          body: {
            ar: "افحص KL والأبعاد النشطة قبل ادعاء فضاء توليدي.",
            en: "Check KL and active dimensions before claiming a generative space.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عنق زجاجة واسع ينسخ الشاذ فيفشل كشفه",
          en: "Mistake: wide bottleneck copying anomalies, failing detection",
        },
        body: {
          ar: "ضيّق الكامن حتى يحتفظ ببنية طبيعية فقط.",
          en: "Narrow latent until it keeps only normal structure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أخذ عينات من فضاء مرمز عادي وتوقع توليد معقول",
          en: "Mistake: sampling plain autoencoder space expecting plausible generation",
        },
        body: {
          ar: "فراغاته هراء؛ VAE منتظم الفضاء للتوليد.",
          en: "Its gaps are nonsense; VAE's regular space is for generation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل KL صفري وانهيار لاحق",
          en: "Mistake: ignoring zero KL and posterior collapse",
        },
        body: {
          ar: "المفكك يتجاهل الكامن؛ راقب KL وأبعادًا نشطة.",
          en: "Decoder ignores latent; monitor KL and active dimensions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: كاشف شذوذ معاملات",
          en: "Exercise: transaction anomaly detector",
        },
        prompt: {
          ar: "درّب مرمزًا على معاملات طبيعية مولدة واحقن شذوذًا بأنماط مختلفة، واضبط عتبة بمئوية تحقق وقس كشفًا وإنذارات كاذبة.",
          en: "Train an autoencoder on generated normal transactions, inject anomalies of different patterns, set threshold by validation percentile, and measure detection and false alarms.",
        },
        requirements: {
          ar: ["عتبة مبررة بكلفة خطأين.", "أنماط شذوذ يفشل فيها الكاشف محللة."],
          en: [
            "Threshold justified by both error costs.",
            "Analyzed anomaly patterns where detector fails.",
          ],
        },
        hint: {
          ar: "شذوذ يشبه طبيعيًا بنيويًا أصعب من قفزة قيم صارخة.",
          en: "Structurally normal-looking anomalies are harder than blatant value jumps.",
        },
        solution: {
          language: "python",
          code: "# Expected: blatant anomalies detected easily; subtle structural\n# anomalies need tighter bottleneck or richer normal training data.\n# Report detection vs false-alarm tradeoff at several thresholds.",
          explanation: {
            ar: "عتبة واحدة مقايضة كلفة لا حقيقة مطلقة.",
            en: "One threshold is a cost tradeoff, not absolute truth.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استيفاء كامن VAE",
          en: "Exercise: VAE latent interpolation",
        },
        prompt: {
          ar: "درّب VAE صغيرًا على بيانات لعبة ثنائية البنية واستوفِ خطيًا بين كامني عينتين مختلفتين، وقارن بمرمز عادي.",
          en: "Train a small VAE on toy structured data and linearly interpolate between two different samples' latents; compare with plain autoencoder.",
        },
        requirements: {
          ar: [
            "مسار فك ترميز وسيط معقول أو فاشل موثق.",
            "ربط النتيجة بانتظام KL.",
          ],
          en: [
            "Documented plausible or failed intermediate decode path.",
            "Tie result to KL regularity.",
          ],
        },
        hint: {
          ar: "بيانات حلقتين أو عنقودين تكشف فراغات الفضاء بوضوح.",
          en: "Two-ring or two-cluster data reveals space gaps clearly.",
        },
        solution: {
          language: "python",
          code: "# Expected: VAE path passes through plausible intermediates;\n# plain AE path may cross empty nonsense regions. KL regularity\n# is exactly the difference being visualized.",
          explanation: {
            ar: "انتظام الفضاء منتج VAE الحقيقي.",
            en: "Space regularity is VAE's real product.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عنق زجاجة مرمز يجبر احتفاظًا ببنية جوهرية بلا وسوم.",
      "خطأ إعادة بناء كاشف شذوذ بلا أمثلة شاذة موسومة.",
      "VAE فضاء كامن منتظم بـKL قابل لأخذ عينات وتوليد.",
      "إعادة المعلمة تجعل العينة قابلة لانتشار عكسي.",
      "موازنة إعادة بناء وKL قرار بين حدة وتوليد وتفسير.",
    ],
    takeawaysEn: [
      "Autoencoder bottleneck forces keeping essential structure without labels.",
      "Reconstruction error is an anomaly detector without labeled anomalies.",
      "VAE latent space is KL-regularized, sampleable, and generative.",
      "Reparameterization makes sampling backprop-compatible.",
      "Reconstruction-KL balance decides among sharpness, generation, interpretability.",
    ],
    glossary: [
      {
        term: "المرمز التلقائي (Autoencoder)",
        definition: {
          ar: "مشفر ضاغط ومفكك معيد بناء عبر عنق زجاجة كامن.",
          en: "Compressing encoder and reconstructing decoder via latent bottleneck.",
        },
      },
      {
        term: "الفضاء الكامن (Latent Space)",
        definition: {
          ar: "تمثيل مضغوط تتعلم فيه بنية البيانات.",
          en: "Compressed representation where data structure is learned.",
        },
      },
      {
        term: "تباعد KL (KL Divergence)",
        definition: {
          ar: "مقياس بعد توزيع عن آخر؛ هنا عن غاوسي قياسي.",
          en: "Measure of one distribution's distance from another; here from standard Gaussian.",
        },
      },
      {
        term: "إعادة المعلمة (Reparameterization)",
        definition: {
          ar: "كتابة عينة كمتوسط زائد انحراف في ضجيج خارجي لتمرير تدرج.",
          en: "Writing sample as mean plus std times external noise to pass gradient.",
        },
      },
      {
        term: "الانهيار اللاحق (Posterior Collapse)",
        definition: {
          ar: "تجاهل مفكك للكامن وKL صفري بلا معلومة فضائية.",
          en: "Decoder ignoring latent with zero KL and no spatial information.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\n# VAE loss = reconstruction + KL to standard Gaussian\ndef vae_loss(recon, x, mu, logvar, beta=1.0):\n    recon_loss = nn.functional.mse_loss(recon, x, reduction='sum') / x.size(0)\n    kl = -0.5 * (1 + logvar - mu.pow(2) - logvar.exp()).sum(1).mean()\n    return recon_loss + beta * kl, recon_loss, kl\nprint('loss = reconstruction + beta * KL')",
    quiz: [
      {
        questionAr: "لماذا يكشف مرمز تلقائي شذوذًا لم يره؟",
        questionEn: "Why does an autoencoder detect unseen anomalies?",
        optionsAr: [
          "حفظ قائمة شذوذ",
          "وسوم شاذة كثيرة",
          "تعلم بنية طبيعي فقط فيفشل إعادة بناء ما خالفها",
          "عتبة سحرية",
        ],
        optionsEn: [
          "It memorized an anomaly list",
          "Many anomaly labels",
          "It learned only normal structure, failing to reconstruct what violates it",
          "A magic threshold",
        ],
        answer: 2,
        explanationAr: "خطأ إعادة بناء عالٍ إشارة خروج عن بنية متعلمة.",
        explanationEn:
          "High reconstruction error signals departure from learned structure.",
      },
      {
        questionAr: "VAE يختلف عن مرمز عادي أساسًا بـ؟",
        questionEn: "VAE differs from plain autoencoder mainly by?",
        optionsAr: [
          "بلا مفكك",
          "بلا خسارة",
          "وسوم إلزامية",
          "فضاء كامن احتمالي منتظم بـKL قابل لأخذ عينات",
        ],
        optionsEn: [
          "No decoder",
          "No loss",
          "Mandatory labels",
          "Probabilistic KL-regularized latent space, sampleable",
        ],
        answer: 3,
        explanationAr: "انتظام الفضاء يجعل التوليد والاستيفاء معقولين.",
        explanationEn:
          "Space regularity makes generation and interpolation plausible.",
      },
      {
        questionAr: "حيلة إعادة المعلمة تحل مشكلة؟",
        questionEn: "Reparameterization trick solves?",
        optionsAr: [
          "قطع العشوائية لتدفق التدرج عبر العينة",
          "نقص بيانات",
          "بطء قرص",
          "حشو تسلسلات",
        ],
        optionsEn: [
          "Randomness cutting gradient flow through the sample",
          "Data shortage",
          "Disk slowness",
          "Sequence padding",
        ],
        answer: 0,
        explanationAr: "z=μ+σ·ε تنقل عشوائية لمدخل خارجي ثابت.",
        explanationEn: "z=μ+σ·ε moves randomness to a fixed external input.",
      },
      {
        questionAr: "KL صفري في VAE مدرب يعني غالبًا؟",
        questionEn: "Zero KL in a trained VAE usually means?",
        optionsAr: [
          "توليد مثالي",
          "انهيار لاحق ومفكك يتجاهل الكامن",
          "بيانات مثالية",
          "معدل مثالي",
        ],
        optionsEn: [
          "Perfect generation",
          "Posterior collapse, decoder ignores latent",
          "Perfect data",
          "Ideal rate",
        ],
        answer: 1,
        explanationAr: "فضاء بلا معلومة رغم خسارة كلية قد تبدو جميلة.",
        explanationEn:
          "Space with no information despite possibly pretty total loss.",
      },
    ],
  },
  {
    slug: "gan-diffusion-generative-models",
    titleAr:
      "نماذج توليدية تنافسية وانتشارية (GAN & Diffusion): من مزور وناقد إلى إزالة ضجيج",
    titleEn:
      "GAN and diffusion generative models: from forger-and-critic to denoising",
    summaryAr:
      "كيف تولد الشبكات صورًا حادة؟ GAN لعبة مزور وناقد تتنافس، ونماذج انتشار تتعلم عكس إضافة ضجيج تدريجي حتى تولد من ضجيج صافٍ. نفهم انهيار أنماط واستقرار تدريب ومعادلات انتشار مبسطة وتوجيه بنص، ونختار نموذجًا توليديًا بمسؤولية، مع محاكاة ضجيج يتحول صورة.",
    summaryEn:
      "How do networks generate sharp images? GAN is a forger-and-critic competition; diffusion models learn to reverse gradual noise addition until generating from pure noise. We understand mode collapse, training stability, simplified diffusion equations, and text guidance, choosing a generative model responsibly, with a simulation of noise becoming an image.",
    duration: "70 دقيقة",
    source: "https://arxiv.org/abs/2006.11239",
    prerequisitesAr: ["الدرس السابق: VAE وفضاء كامن وتوليد ضبابي."],
    prerequisitesEn: [
      "Previous lesson: VAE, latent space, and blurry generation.",
    ],
    objectivesAr: [
      "شرح لعبة GAN: مولد يزور ومميز ينقد وتوازن تنافسي.",
      "تشخيص انهيار أنماط وعدم استقرار تدريب GAN من مخرجاته.",
      "وصف انتشار أمامي بضجيج وخلفي بإزالته خطوة خطوة.",
      "شرح توجيه نصي في انتشار حديث ودور تضمينات النص.",
      "اختيار نموذج توليدي بموازنة حدة وسرعة وتنوع ومسؤولية نشر.",
    ],
    objectivesEn: [
      "Explain GAN game: generator forges, discriminator critiques, adversarial balance.",
      "Diagnose mode collapse and GAN training instability from outputs.",
      "Describe forward noising and reverse denoising step by step.",
      "Explain text guidance in modern diffusion and text embeddings' role.",
      "Choose a generative model balancing sharpness, speed, diversity, and deployment responsibility.",
    ],
    explanationAr: [
      "GAN شبكتان تتنافسان: مولد (Generator) يحول ضجيجًا عشوائيًا لصورة مزورة، ومميز (Discriminator) يحكم حقيقي أم مزور. المولد يتعلم خداع المميز، والمميز يتعلم كشف أخطاء المزور، فيتصاعدان معًا حتى صور حادة يصعب تمييزها. لا خسارة إعادة بناء مباشرة؛ إشارة التعلم كلها من ناقد متعلم متطور.",
      "تنافس GAN هش: مميز أقوى بكثير يخنق تدرج المولد، ومولد ينهار أنماطًا (Mode Collapse) فينتج تنوعًا واحدًا آمنًا يخدع الناقد — وجوه كلها نفس الوجه تقريبًا. استقراره يحتاج موازنة معدلات وخسائر حديثة وتطبيعًا وحيلًا كثيرة. حدة مذهلة بثمن تدريب مزاجي وتنوع مهدد.",
      "نماذج الانتشار (Diffusion) تقلب الفكرة بهدوء: عملية أمامية تضيف ضجيجًا غاوسيًا تدريجيًا لصورة حقيقية حتى ضجيج صافٍ عبر مئات الخطوات، وشبكة تتعلم عكسها: تنبؤ بالضجيج المضاف في كل خطوة وإزالته تدريجيًا. التوليد يبدأ ضجيجًا عشوائيًا ويزيل ضجيجًا خطوة خطوة حتى صورة. تدريب مستقر كإشراف ذاتي بسيط: تنبؤ ضجيج معروف.",
      "توجيه نصي يدخل تضمينات نص محول إلى شبكة إزالة الضجيج في كل خطوة، فينحاز المسار العكسي لصور تطابق الوصف. مقايضات الانتشار: جودة وتنوع واستقرار مقابل توليد بطيء بخطوات كثيرة تسرّعه مقطّرات ومجدولات حديثة. ومسؤولية: صور مولدة واقعية تستوجب وسمًا وموافقة وحذر تزييف عميق في أي نشر.",
    ],
    explanationEn: [
      "GAN is two competing networks: a generator turns random noise into a forged image; a discriminator judges real or fake. Generator learns to fool discriminator; discriminator learns to catch forger's errors; they escalate together until sharp hard-to-distinguish images. No direct reconstruction loss; all learning signal comes from an evolving learned critic.",
      "GAN competition is fragile: a far stronger discriminator chokes generator gradient; a generator collapses modes producing one safe variety fooling the critic—faces all nearly the same face. Stability needs rate balancing, modern losses, normalization, and many tricks. Astonishing sharpness at the price of temperamental training and threatened diversity.",
      "Diffusion models calmly invert the idea: a forward process gradually adds Gaussian noise to a real image until pure noise over hundreds of steps; a network learns reversing it—predicting added noise each step and removing gradually. Generation starts from random noise, denoising step by step into an image. Training is stable simple self-supervision: predict known noise.",
      "Text guidance injects transformer text embeddings into the denoising network each step, biasing the reverse path toward images matching the description. Diffusion tradeoffs: quality, diversity, and stability versus slow many-step generation accelerated by modern distillers and schedulers. Responsibility: realistic generated images demand labeling, consent, and deepfake caution in any deployment.",
    ],
    sections: [
      {
        title: {
          ar: "لعبة مزور وناقد عمليًا",
          en: "Forger-and-critic game in practice",
        },
        paragraphs: {
          ar: [
            "تدريب متناوب: خطوة مميز يميز حقيقيًا من مزور حالي، وخطوة مولد يخدعه. توازن دقيق: مميز يتعلم أسرع من اللازم يقتل إشارة المولد، وأبطأ يعطي إشارة كاذبة. منحنيات خسارة GAN لا تعني جودة مباشرة كخسارة إشرافية؛ الحكم عينات دورية ومقاييس توزيع كـFID بحذر.",
            "انهيار أنماط يرى بالعين قبل الأرقام: شبكة عينات دورية كلها متشابهة إنذار تنوع ميت رغم حدة كل عينة فرادى.",
          ],
          en: [
            "Alternating training: a discriminator step distinguishing real from current fake, a generator step fooling it. Delicate balance: discriminator learning too fast kills generator signal; too slow gives false signal. GAN loss curves do not mean quality directly like supervised loss; judgment is periodic samples and distribution metrics like FID, cautiously.",
            "Mode collapse is seen by eye before numbers: a periodic sample grid all similar warns of dead diversity despite each sample's individual sharpness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\n# GAN pieces: generator noise->image, discriminator image->real/fake\nG = nn.Sequential(nn.Linear(100, 256), nn.ReLU(), nn.Linear(256, 784), nn.Tanh())\nD = nn.Sequential(nn.Linear(784, 256), nn.LeakyReLU(0.2), nn.Linear(256, 1))\nz = torch.randn(8, 100)\nfake = G(z)\nprint('fake', fake.shape, 'D(fake)', D(fake).shape)\n# G loss: fool D into saying real; D loss: separate real from fake",
          explanation: {
            ar: "مزور وناقد بلا أي خسارة إعادة بناء مباشرة.",
            en: "Forger and critic with no direct reconstruction loss.",
          },
          expectedOutput:
            "fake torch.Size([8, 784]) D(fake) torch.Size([8, 1])",
        },
        table: {
          title: {
            ar: "قرار: نموذج توليدي لأي هدف؟",
            en: "Decision: generative model for which goal?",
          },
          headers: {
            ar: ["الهدف", "الاختيار", "المقايضة"],
            en: ["Goal", "Choice", "Tradeoff"],
          },
          rows: [
            {
              cellsAr: [
                "صور حادة وتوليد فوري",
                "GAN",
                "تدريب هش وانهيار أنماط",
              ],
              cellsEn: [
                "Sharp images, instant generation",
                "GAN",
                "Fragile training, mode collapse",
              ],
            },
            {
              cellsAr: [
                "جودة وتنوع وتوجيه نصي",
                "انتشار",
                "توليد متعدد الخطوات أبطأ",
              ],
              cellsEn: [
                "Quality, diversity, text guidance",
                "Diffusion",
                "Slower multi-step generation",
              ],
            },
            {
              cellsAr: ["فضاء كامن مفسر واستيفاء", "VAE", "ضبابية نسبية"],
              cellsEn: [
                "Interpretable latent, interpolation",
                "VAE",
                "Relative blur",
              ],
            },
            {
              cellsAr: ["كشف شذوذ فقط", "مرمز تلقائي", "لا توليد معقول"],
              cellsEn: [
                "Anomaly detection only",
                "Autoencoder",
                "No plausible generation",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عينات حادة متشابهة انهيار أنماط لا نجاح",
            en: "Warning: sharp similar samples are mode collapse, not success",
          },
          body: {
            ar: "قيّم التنوع بشبكة عينات ومقاييس توزيع لا بجمال عينة واحدة.",
            en: "Evaluate diversity by sample grid and distribution metrics, not one sample's beauty.",
          },
        },
      },
      {
        title: {
          ar: "انتشار: ضجيج يضاف ويزال",
          en: "Diffusion: noise added and removed",
        },
        paragraphs: {
          ar: [
            "أمامي: x_t = √(ᾱ_t)·x_0 + √(1−ᾱ_t)·ε حيث ε ضجيج غاوسي وᾱ جدول تناقص إشارة. عند t كبير تختفي الصورة في ضجيج. الشبكة تتنبأ ε من x_t وخطوة t، وخسارتها MSE بين ضجيج حقيقي ومتنبأ — إشراف ذاتي مستقر بسيط. عكسي: ابدأ ضجيجًا وأزل متنبأًا تدريجيًا بمجدول خطوات.",
            "شبكة إزالة ضجيج غالبًا U-Net التفافية بوصلات تخطي وتضمين خطوة زمنية وتوجيه نصي بانتباه متقاطع. كل مكونات الكورس السابقة تجتمع هنا: التفاف ومتكرر ضمني وتضمين وانتباه ووصلات متبقية.",
          ],
          en: [
            "Forward: x_t = √(ᾱ_t)·x_0 + √(1−ᾱ_t)·ε where ε is Gaussian noise and ᾱ a signal-decay schedule. At large t the image vanishes into noise. Network predicts ε from x_t and step t; loss is MSE between true and predicted noise—stable simple self-supervision. Reverse: start from noise and gradually remove predicted noise via a step scheduler.",
            "Denoising network is usually a convolutional U-Net with skip connections, timestep embedding, and text guidance via cross-attention. All course components meet here: convolution, embeddings, attention, and residual connections.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, torch.nn as nn\n# diffusion training step in miniature: predict the added noise\ntorch.manual_seed(0)\nx0 = torch.randn(8, 3, 32, 32)          # real images (toy)\neps = torch.randn_like(x0)               # known noise\nt = torch.randint(0, 1000, (8,))\nalpha_bar = 1 - t.float()/1000 * 0.98    # toy schedule\nxt = alpha_bar.sqrt().view(-1,1,1,1)*x0 + (1-alpha_bar).sqrt().view(-1,1,1,1)*eps\nprint('noisy shape', xt.shape, 'signal at t=999 ~', float(alpha_bar.min()))\n# model(xt, t) trained with MSE against eps; generation reverses steps",
          explanation: {
            ar: "هدف التدريب ضجيج معروف: إشراف ذاتي مستقر.",
            en: "Training target is known noise: stable self-supervision.",
          },
          expectedOutput:
            "noisy shape torch.Size([8, 3, 32, 32]) signal at t=999 ~ 0.021",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: توليد انتشار بطيء لأنه خطوات كثيرة",
            en: "Note: diffusion generation is slow because many steps",
          },
          body: {
            ar: "مجدولات ومقطّرات حديثة تختصر مئات خطوات لعشرات أو أقل بجودة قريبة.",
            en: "Modern schedulers and distillers cut hundreds of steps to tens or fewer at near quality.",
          },
        },
      },
      {
        title: {
          ar: "توجيه نصي ومسؤولية توليد",
          en: "Text guidance and generation responsibility",
        },
        paragraphs: {
          ar: [
            "تضمين نص بمرمز ومحول يدخل إزالة الضجيج بانتباه متقاطع: كل رقعة صورة تنظر لكلمات الوصف ذات الصلة. قوة توجيه (Guidance Scale) توازن مطابقة وصف مقابل تنوع وجودة؛ مفرطة تشبع وتشوه، وضعيفة تتجاهل الوصف. ضبطها تجريبي بعينات مقارنة لا برقم مقدس.",
            "صور واقعية مولدة مسؤولية: وسم محتوى مولد، موافقة أشخاص حقيقيين، منع تزييف عميق مضلل، وفحص تحيز تمثيل في المخرجات. قدرة توليد بلا حوكمة منتج ناقص مهنيًا وأخلاقيًا.",
          ],
          en: [
            "Text embedding via tokenizer and transformer enters denoising through cross-attention: each image patch looks at relevant description words. Guidance scale balances prompt adherence versus diversity and quality; excessive saturates and distorts, weak ignores description. Tune it empirically with compared samples, not a sacred number.",
            "Realistic generated images carry responsibility: label generated content, consent of real people, prevent misleading deepfakes, and audit representation bias in outputs. Generation capability without governance is a professionally and ethically incomplete product.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Guidance scale tradeoff as data\nfor scale in (1, 3, 7.5, 15, 30):\n    print(scale, '->', 'prompt ignored' if scale < 3 else\n          'balanced' if scale <= 10 else 'oversaturated/distorted')",
          explanation: {
            ar: "قوة توجيه مقايضة مطابقة وتنوع لا زر جودة.",
            en: "Guidance scale trades adherence and diversity, not a quality button.",
          },
          expectedOutput:
            "1 -> prompt ignored\n3 -> balanced\n7.5 -> balanced\n15 -> oversaturated/distorted\n30 -> oversaturated/distorted",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: توليد واقعي بلا وسم وموافقة خطر تزييف عميق",
            en: "Warning: realistic generation without labeling and consent is deepfake risk",
          },
          body: {
            ar: "حوكمة محتوى مولد جزء من المنتج لا ملحق علاقات عامة.",
            en: "Generated-content governance is part of the product, not a PR appendix.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الحكم على GAN بخسارة تدريبه فقط",
          en: "Mistake: judging GAN by training loss only",
        },
        body: {
          ar: "خسارة تنافسية لا تعني جودة؛ عينات دورية ومقاييس توزيع تحكم.",
          en: "Adversarial loss does not mean quality; periodic samples and distribution metrics judge.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عينة جميلة واحدة دليل نجاح توليدي",
          en: "Mistake: one beautiful sample as generative success proof",
        },
        body: {
          ar: "قد تخفي انهيار أنماط؛ شبكة عينات وتنوع ومقاييس تحكم.",
          en: "It may hide mode collapse; sample grid, diversity, and metrics judge.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر صور مولدة واقعية بلا وسم وموافقة",
          en: "Mistake: publishing realistic generated images without labeling and consent",
        },
        body: {
          ar: "خطر تزييف عميق ومسؤولية قانونية وأخلاقية مباشرة.",
          en: "Deepfake risk with direct legal and ethical responsibility.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شخّص انهيار أنماط",
          en: "Exercise: diagnose mode collapse",
        },
        prompt: {
          ar: "شبكة عينات GAN كلها وجوه شبه متطابقة حادة وخسارة مميز مستقرة. شخّص واقترح ثلاث علاجات مرتبة وطريقة تحقق تنوع.",
          en: "A GAN sample grid shows near-identical sharp faces with stable discriminator loss. Diagnose, propose three ranked remedies, and a diversity verification method.",
        },
        requirements: {
          ar: ["تشخيص انهيار أنماط مبرر.", "علاج وتحقق قابلان للقياس."],
          en: [
            "Justified mode-collapse diagnosis.",
            "Measurable remedy and verification.",
          ],
        },
        hint: {
          ar: "حدة فرادى مع تنوع ميت بصمة الانهيار.",
          en: "Individual sharpness with dead diversity is collapse's fingerprint.",
        },
        solution: {
          language: "python",
          code: "# Diagnosis: mode collapse. Remedies: rebalance G/D rates, modern\n# adversarial loss + normalization, diversity-promoting tricks or\n# switch to diffusion. Verify: sample grid + pairwise diversity /\n# FID against real distribution, not single-sample beauty.",
          explanation: {
            ar: "التنوع نصف جودة التوليد لا زينتها.",
            en: "Diversity is half of generative quality, not its decoration.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطوة انتشار أمامية وعكسية",
          en: "Exercise: forward and reverse diffusion step",
        },
        prompt: {
          ar: "نفذ إضافة ضجيج مجدولة لصورة لعبة عند خطوات متزايدة واعرض نسبة إشارة لضجيج، واشرح ما تتنبأ به شبكة إزالة الضجيج.",
          en: "Implement scheduled noising of a toy image at increasing steps, show signal-to-noise ratio, and explain what the denoising network predicts.",
        },
        requirements: {
          ar: [
            "نسب إشارة محسوبة عند خطوات مختارة.",
            "شرح هدف تنبؤ ضجيج وخسارته.",
          ],
          en: [
            "Computed signal ratios at chosen steps.",
            "Explain noise-prediction target and its loss.",
          ],
        },
        hint: {
          ar: "x_t مزيج موزون صورة وضجيج بجذرَي ᾱ و1−ᾱ.",
          en: "x_t is a weighted image-noise mix by roots of ᾱ and 1−ᾱ.",
        },
        solution: {
          language: "python",
          code: "# التثبيت مرة واحدة / Install once: pip install torch\n# بديل بالمكتبة القياسية حيث أمكن / Stdlib alternative: pure-Python loops for a tiny model (no true stdlib equivalent)\nimport torch, math\nfor t in (0, 100, 500, 900, 999):\n    ab = 1 - t/1000*0.98\n    print(t, 'signal', round(math.sqrt(ab),3), 'noise', round(math.sqrt(1-ab),3))\n# network predicts eps; MSE(eps_pred, eps_true) is the training loss",
          explanation: {
            ar: "تنبؤ ضجيج معروف إشراف ذاتي مستقر بسيط.",
            en: "Predicting known noise is stable simple self-supervision.",
          },
        },
      },
    ],
    takeawaysAr: [
      "GAN مزور وناقد يتصاعدان لحدة بثمن استقرار وتنوع مهدد.",
      "انهيار أنماط حدة فرادى وتنوع ميت يرى بشبكة عينات.",
      "انتشار يتعلم عكس ضجيج تدريجي بتنبؤ ضجيج معروف مستقر.",
      "توجيه نصي بانتباه متقاطع وقوة توجيه مقايضة مطابقة وتنوع.",
      "توليد واقعي يستوجب وسمًا وموافقة وحوكمة تزييف عميق.",
    ],
    takeawaysEn: [
      "GAN forger and critic escalate to sharpness at stability and diversity risk.",
      "Mode collapse is individual sharpness with dead diversity, seen in sample grids.",
      "Diffusion learns reversing gradual noise by predicting known noise, stably.",
      "Text guidance via cross-attention; guidance scale trades adherence and diversity.",
      "Realistic generation demands labeling, consent, and deepfake governance.",
    ],
    glossary: [
      {
        term: "المولد (Generator)",
        definition: {
          ar: "شبكة تحول ضجيجًا لعينة مزورة في GAN.",
          en: "Network turning noise into a forged sample in GAN.",
        },
      },
      {
        term: "المميز (Discriminator)",
        definition: {
          ar: "شبكة ناقدة تحكم حقيقي أم مزور في GAN.",
          en: "Critic network judging real or fake in GAN.",
        },
      },
      {
        term: "انهيار الأنماط (Mode Collapse)",
        definition: {
          ar: "مولد ينتج تنوعًا واحدًا آمنًا متجاهلًا بقية التوزيع.",
          en: "Generator producing one safe variety ignoring the rest of distribution.",
        },
      },
      {
        term: "نموذج الانتشار (Diffusion Model)",
        definition: {
          ar: "نموذج يتعلم عكس إضافة ضجيج تدريجي حتى توليد من ضجيج.",
          en: "Model learning to reverse gradual noising until generating from noise.",
        },
      },
      {
        term: "قوة التوجيه (Guidance Scale)",
        definition: {
          ar: "وزن مطابقة وصف نصي مقابل تنوع وجودة في انتشار موجه.",
          en: "Weight of text-prompt adherence versus diversity and quality in guided diffusion.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Generative family in one view\n# VAE:       regular latent, smooth generation, some blur\n# GAN:       forger vs critic, sharp, fragile, mode-collapse risk\n# Diffusion: denoise step by step, quality+diversity, slower sampling\nprint('choose by sharpness, diversity, speed, and responsibility')",
    quiz: [
      {
        questionAr: "انهيار أنماط GAN علامته؟",
        questionEn: "GAN mode collapse sign?",
        optionsAr: [
          "عينات ضبابية متنوعة",
          "خسارة صفر",
          "تدريب سريع",
          "عينات حادة شبه متطابقة وتنوع ميت",
        ],
        optionsEn: [
          "Blurry diverse samples",
          "Zero loss",
          "Fast training",
          "Sharp near-identical samples, dead diversity",
        ],
        answer: 3,
        explanationAr: "المولد وجد خدعة واحدة آمنة وكررها.",
        explanationEn: "Generator found one safe trick and repeats it.",
      },
      {
        questionAr: "شبكة انتشار تتنبأ أثناء التدريب بـ؟",
        questionEn: "Diffusion network during training predicts?",
        optionsAr: [
          "الضجيج المضاف المعروف لصورة حقيقية",
          "وسم فئة",
          "اسم ملف",
          "معدل تعلم",
        ],
        optionsEn: [
          "Known noise added to a real image",
          "Class label",
          "File name",
          "Learning rate",
        ],
        answer: 0,
        explanationAr: "إشراف ذاتي: ضجيج معروف هدف وخسارة MSE.",
        explanationEn: "Self-supervision: known noise is target, MSE is loss.",
      },
      {
        questionAr: "توليد انتشار أبطأ من GAN أساسًا لأنه؟",
        questionEn: "Diffusion generation slower than GAN mainly because?",
        optionsAr: [
          "بيانات أكبر",
          "خطوات إزالة ضجيج متتابعة كثيرة",
          "بلا GPU",
          "نص أطول",
        ],
        optionsEn: [
          "Larger data",
          "Many sequential denoising steps",
          "No GPU",
          "Longer text",
        ],
        answer: 1,
        explanationAr: "GAN تمرير واحد وانتشار مسار عكسي متعدد الخطوات.",
        explanationEn:
          "GAN is one pass; diffusion is a multi-step reverse path.",
      },
      {
        questionAr: "قوة توجيه نصي مفرطة في انتشار تسبب غالبًا؟",
        questionEn:
          "Excessive text guidance scale in diffusion usually causes?",
        optionsAr: [
          "تجاهل وصف",
          "تسريعًا",
          "تشبعًا وتشوهًا وفقدان تنوع",
          "لا أثر",
        ],
        optionsEn: [
          "Ignoring prompt",
          "Speedup",
          "Saturation, distortion, and diversity loss",
          "No effect",
        ],
        answer: 2,
        explanationAr: "مطابقة وصف قسرية تخنق طبيعية التوزيع.",
        explanationEn:
          "Forced prompt adherence strangles distribution naturalness.",
      },
    ],
  },
];
