import type { CourseLesson } from "@/data/course-types";

/** Unit 2: self-attention, masking, multi-head, residual/LayerNorm/MLP, architectures, block project. */
export const transformersLlmsUnit2Lessons: CourseLesson[] = [
  {
    slug: "self-attention-qkv",
    titleAr:
      "الانتباه الذاتي (Self-Attention): الاستعلام والمفتاح والقيمة Q/K/V",
    titleEn: "Self-Attention: Query, Key, and Value Q/K/V",
    summaryAr:
      "قلب المحوّل: كل رمز يسأل الرموز الأخرى «من منكم يهمني؟» عبر استعلام (Query)، ويعلن عن نفسه بمفتاح (Key)، ويقدم محتواه بقيمة (Value). نبني الانتباه من الصفر بـNumPy ونقرأ مصفوفة الأوزان صفًا صفًا حتى يصبح الغموض آلية واضحة.",
    summaryEn:
      "The transformer's heart: each token asks others 'who matters to me?' via a query, advertises itself with a key, and offers content as a value. We build attention from scratch in NumPy and read the weight matrix row by row until mystery becomes clear mechanism.",
    duration: "85 دقيقة",
    source: "https://arxiv.org/abs/1706.03762",
    prerequisitesAr: [
      "التضمينات والترميز الموضعي.",
      "ضرب المصفوفات بحدس الأشكال.",
    ],
    prerequisitesEn: [
      "Embeddings and positional encoding.",
      "Matrix multiplication with shape intuition.",
    ],
    objectivesAr: [
      "شرح أدوار Q وK وV بمثال لغوي ملموس.",
      "تنفيذ انتباه ذاتي كامل بـNumPy من الصفر.",
      "قراءة مصفوفة أوزان الانتباه وتفسير صفوفها.",
      "تتبع أشكال المصفوفات عبر كل خطوة.",
    ],
    objectivesEn: [
      "Explain Q, K, V roles with a concrete language example.",
      "Implement full self-attention in NumPy from scratch.",
      "Read an attention weight matrix and interpret its rows.",
      "Trace matrix shapes through every step.",
    ],
    explanationAr: [
      "تخيّل مكتبة ذكية: كل رمز يصل بثلاث بطاقات يصنعها من تضمينه بثلاث مصفوفات متعلمة مختلفة. الاستعلام (Query) سؤال الرمز عما يبحث عنه، مثل ضمير يبحث عن مرجعه. والمفتاح (Key) إعلان الرمز عما يقدمه، مثل اسم يعلن أنه مذكر مفرد. والقيمة (Value) المحتوى الفعلي الذي سيسلمه إذا اختير. فصل الأدوار الثلاثة هو العبقرية: ما يبحث عنه الرمز قد يختلف عما يعلنه وعما يسلمه، فالفعل يبحث عن فاعله بمفتاح مختلف عن محتواه الدلالي الذي يقدمه لغيره.",
      "آليًا: نضرب مصفوفة التضمينات X في ثلاث مصفوفات أوزان فنحصل على Q وK وV. ثم درجة توافق كل استعلام مع كل مفتاح هي ضربهما النقطي (Dot Product): اتجاهان متقاربان درجة عالية. نقسم على جذر البعد تثبيتًا، ونمرر كل صف في softmax فيتحول إلى أوزان موجبة مجموعها واحد. أخيرًا مخرج كل رمز مجموع موزون لقيم الرموز كلها بأوزان صفّه. في مثالنا ثلاثة رموز في أربعة أبعاد، ومصفوفة الأوزان الحرفية تظهر أن الرمز الأول يركز 0.79 على الثاني، والثالث يوزع انتباهه بين الأول والثاني. هذه الأوزان ليست مبرمجة؛ تتعلمها مصفوفات Q وK وV من مهمة التوقّع.",
      "لاحظ ما تغير جذريًا عن الشبكات المتكررة: كل رمز يتصل بكل رمز آخر مباشرة في خطوة واحدة، فلا مسافة طويلة تضعف الإشارة عبر خطوات وسيطة، والحساب متوازٍ بالكامل على التسلسل فتستغله GPU بكفاءة. الثمن أن عدد الأزواج تربيعي في طول التسلسل، وهو ما يطاردنا في دروس السياق والكفاءة. ولاحظ أيضًا أن الانتباه وحده لا يخلق محتوى جديدًا بل يخلط قيمًا موجودة بأوزان متعلمة؛ المحتوى الجديد تصنعه طبقات MLP لاحقًا. الخلط الذكي ثم المعالجة الفردية، بالتناوب، هو إيقاع المحوّل كله.",
    ],
    explanationEn: [
      "Imagine a smart library: each token arrives with three cards made from its embedding by three different learned matrices. The query is what the token seeks, like a pronoun seeking its referent. The key is what the token advertises, like a noun announcing masculine singular. The value is the actual content it will deliver if chosen. Separating the three roles is the genius: what a token seeks may differ from what it advertises and delivers; a verb seeks its subject with a key different from the semantic content it offers others.",
      "Mechanically: multiply embedding matrix X by three weight matrices to get Q, K, V. Each query-key compatibility score is their dot product: similar directions, high score. Divide by square root of dimension for stability, pass each row through softmax into positive weights summing to one. Finally each token's output is a weighted sum of all tokens' values by its row weights. In our example three tokens in four dimensions, and the literal weight matrix shows token one focusing 0.79 on token two, token three spreading between one and two. These weights are not programmed; Q, K, V matrices learn them from the prediction task.",
      "Note the radical change from recurrent networks: every token connects directly to every other in one step, so no long distance weakens signal through intermediate steps, and computation is fully parallel over the sequence for GPU efficiency. The price is pair count quadratic in sequence length, haunting us in context and efficiency lessons. Also note attention alone creates no new content; it mixes existing values with learned weights. New content is made by MLP layers later. Smart mixing then individual processing, alternating, is the whole transformer's rhythm.",
    ],
    sections: [
      {
        title: {
          ar: "انتباه كامل من الصفر بـNumPy",
          en: "Full attention from scratch in NumPy",
        },
        paragraphs: {
          ar: [
            "اقرأ الشيفرة الأولى متتبعًا الأشكال: X ثلاثة رموز في أربعة أبعاد، وثلاث مصفوفات أوزان 4×4 تنتج Q وK وV بنفس الشكل. ضرب Q في منقول K يعطي مصفوفة درجات 3×3: صف لكل مستعلِم وعمود لكل مفتاح. القسمة على جذر 4 أي 2 تثبّت الحجم. طرح أكبر قيمة في الصف قبل الأسّ حيلة استقرار عددي لا تغير النتيجة رياضيًا. ثم softmax يجعل كل صف توزيعًا، وضرب الأوزان في V يعطي مخرجات 3×4: كل رمز نسخة مخلوطة من قيم الجميع بحسب اهتمامه.",
            "الأوزان عشوائية هنا لأن المصفوفات غير مدربة، فلا تتوقع معنى لغويًا في 0.79؛ المعنى يظهر بعد التدريب حين تتعلم المصفوفات أن استعلام الضمير يناسب مفتاح مرجعه. لكن الآلية كاملة أمامك الآن: لا سحر إضافيًا في النماذج الكبيرة سوى أبعاد أكبر ورؤوس أكثر وطبقات أعمق وبيانات أضخم. من يفهم هذه الشيفرة ذات الأسطر العشرة يفهم قلب كل نموذج لغوي حديث، والباقي هندسة حوله.",
          ],
          en: [
            "Read the first code tracing shapes: X is three tokens by four dimensions, three 4x4 weight matrices produce Q, K, V of same shape. Q times transposed K gives a 3x3 score matrix: row per querier, column per key. Dividing by sqrt(4)=2 stabilizes magnitude. Subtracting each row's max before exponentiating is a numerical stability trick not changing the math. Softmax makes each row a distribution, and weights times V gives 3x4 outputs: each token a mixture of everyone's values by its interest.",
            "Weights are random here because matrices are untrained, so expect no linguistic meaning in 0.79; meaning appears after training when matrices learn that a pronoun's query fits its referent's key. But the mechanism is complete before you: no extra magic in large models beyond bigger dimensions, more heads, deeper layers, huger data. Whoever understands this ten-line code understands every modern language model's heart; the rest is engineering around it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# الانتباه الذاتي من الصفر: Q وK وV بأبعاد صغيرة\nimport numpy as np\nnp.random.seed(0)\n\nX = np.random.randn(3, 4)          # 3 رموز، كل رمز متجه من 4 أبعاد\nWq, Wk, Wv = (np.random.randn(4, 4) * 0.5 for _ in range(3))\nQ, K, V = X @ Wq, X @ Wk, X @ Wv   # الاستعلامات والمفاتيح والقيم\n\nscores = Q @ K.T / np.sqrt(4)      # درجة التوافق مقسومة على جذر البعد\ne = np.exp(scores - scores.max(axis=1, keepdims=True))\nattn = e / e.sum(axis=1, keepdims=True)   # softmax: كل صف مجموعُه 1\nprint("attention weights:\\n", np.round(attn, 3))\nprint("output shape:", (attn @ V).shape)',
          explanation: {
            ar: "مصفوفة الأوزان صفوفها مجموعها واحد، والمخرج شكله (3,4) كالمدخل تمامًا؛ الانتباه يخلط ولا يغير الأبعاد.",
            en: "Weight matrix rows sum to one, output shape (3,4) exactly like input; attention mixes without changing dimensions.",
          },
          expectedOutput:
            "attention weights:\n [[0.124 0.79  0.086]\n [0.254 0.237 0.508]\n [0.28  0.53  0.189]]\noutput shape: (3, 4)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "الأوزان توزيع لا درجات خام",
            en: "Weights are a distribution, not raw scores",
          },
          body: {
            ar: "بعد softmax كل صف احتمالات موجبة مجموعها واحد؛ زيادة انتباه لرمز تعني حتمًا نقصانه عن آخر.",
            en: "After softmax each row is positive probabilities summing to one; more attention to one token necessarily means less to another.",
          },
        },
      },
      {
        title: {
          ar: "درجة توافق واحدة بيدك",
          en: "One compatibility score by hand",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يصغّر الفكرة إلى متجهين ثنائيين: استعلام [1,0] يتوافق تمامًا مع مفتاح [1,0] بدرجة 1، ويتعامد مع مفتاح [0,1] بدرجة صفر. الضرب النقطي إذن مقياس توافق اتجاهي: كلما تقارب اتجاها الاستعلام والمفتاح كبرت الدرجة. التدريب يعدّل مصفوفات الإسقاط حتى تصبح الاستعلامات والمفاتيح المتكاملة لغويًا متقاربة الاتجاه، كسؤال الضمير عن مرجع وإعلان الاسم عن نفسه. لا قواعد نحوية مكتوبة؛ هندسة متجهات متعلمة تحاكي القواعد إحصائيًا.",
            "تمرين تصور مفيد: في جملة «أعطى المعلمُ الطالبَ كتابَه» ضمير الملكية في «كتابه» يحتاج مرجعًا؛ استعلامه المتعلم قد يتوافق بقوة مع مفتاح «المعلم» أو «الطالب» بحسب السياق الأوسع، فيخلط قيمة المرجع الصحيح في تمثيله. هكذا يحل الانتباه إحالة الضمائر واتفاق الفاعل والفعل وعلاقات بعيدة المدى بآلية واحدة عامة. وحين يخطئ النموذج في مرجع ضمير فغالبًا لأن أوزان انتباهه توزعت على مرشح خاطئ، وهو خطأ يمكن تصوره وقياسه لا غموضًا مطلقًا.",
          ],
          en: [
            "The second example shrinks the idea to 2D vectors: query [1,0] matches key [1,0] with score 1 and is orthogonal to key [0,1] with score zero. Dot product is thus directional compatibility: closer query-key directions, bigger score. Training adjusts projection matrices until linguistically complementary queries and keys align directionally, like a pronoun's question for a referent and a noun's self-advertisement. No written grammar rules; learned vector geometry statistically mimics rules.",
            "A useful visualization exercise: in 'the teacher gave the student his book', the possessive pronoun needs a referent; its learned query may match strongly the key of 'teacher' or 'student' by wider context, mixing the correct referent's value into its representation. Thus attention resolves pronoun reference, subject-verb agreement, and long-range relations with one general mechanism. When the model errs on a pronoun referent, usually its attention weights spread to a wrong candidate, an error that can be visualized and measured, not absolute mystery.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# درجة توافق واحدة يدويًا: ضرب نقطي بين استعلام ومفتاح\nimport numpy as np\nq = np.array([1.0, 0.0]); k1 = np.array([1.0, 0.0]); k2 = np.array([0.0, 1.0])\nprint("q.k1 =", q @ k1, "| q.k2 =", q @ k2)',
          explanation: {
            ar: "درجة التوافق 1.0 مع المفتاح الموازي وصفر مع المتعامد؛ الاتجاه هو لغة التوافق.",
            en: "Compatibility 1.0 with the parallel key, zero with the orthogonal; direction is compatibility's language.",
          },
          expectedOutput: "q.k1 = 1.0 | q.k2 = 0.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "صوّر مصفوفة الأوزان",
            en: "Visualize the weight matrix",
          },
          body: {
            ar: "عند تجربة نموذج حقيقي ارسم أوزان الانتباه خريطة حرارية؛ سترى أنماطًا كالانتباه للرمز السابق أو لبداية الجملة.",
            en: "When experimenting with a real model, draw attention weights as a heatmap; you will see patterns like attending to previous token or sentence start.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أدوار Q وK وV",
          en: "Roles of Q, K, and V",
        },
        headers: {
          ar: ["المتجه", "سؤاله", "مثال لغوي"],
          en: ["Vector", "Its question", "Language example"],
        },
        rows: [
          {
            cellsAr: ["الاستعلام Q", "ماذا أبحث عنه؟", "ضمير يبحث عن مرجعه"],
            cellsEn: [
              "Query Q",
              "What do I seek?",
              "Pronoun seeking its referent",
            ],
          },
          {
            cellsAr: ["المفتاح K", "ماذا أعلن عن نفسي؟", "اسم يعلن جنسه وعدده"],
            cellsEn: [
              "Key K",
              "What do I advertise?",
              "Noun announcing gender and number",
            ],
          },
          {
            cellsAr: [
              "القيمة V",
              "ما المحتوى الذي أسلمه؟",
              "معنى الاسم الدلالي الكامل",
            ],
            cellsEn: [
              "Value V",
              "What content do I deliver?",
              "The noun's full semantic meaning",
            ],
          },
          {
            cellsAr: ["الوزن", "كم آخذ من كل قيمة؟", "0.79 من رمز و0.21 موزعة"],
            cellsEn: [
              "Weight",
              "How much of each value?",
              "0.79 from one token, 0.21 spread",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الانتباه ليس تفسيرًا كاملًا",
          en: "Attention is not a full explanation",
        },
        body: {
          ar: "وزن انتباه عالٍ لا يعني وحده أن الرمز سبب القرار؛ القيم والطبقات اللاحقة تشارك. عامل خرائط الانتباه كقرينة لا كحكم نهائي.",
          en: "A high attention weight alone does not mean that token caused the decision; values and later layers participate. Treat attention maps as evidence, not final verdict.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان القسمة على جذر البعد",
          en: "Forgetting division by sqrt dimension",
        },
        body: {
          ar: "درجات ضخمة تشبّع softmax فيتجه التدرج للصفر ويتعطل التعلم؛ الدرس التالي يثبت ذلك عدديًا.",
          en: "Huge scores saturate softmax, gradients vanish, learning stalls; next lesson proves this numerically.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "انتباه بلا مكتبات",
          en: "Attention without libraries",
        },
        prompt: {
          ar: "نفّذ انتباهًا لرمزين في بعدين باستخدام قوائم Python وmath فقط، واطبع الأوزان والمخرجات.",
          en: "Implement attention for two tokens in two dimensions using only Python lists and math, print weights and outputs.",
        },
        requirements: {
          ar: ["ضرب نقطي يدوي وsoftmax يدوي.", "تحقق أن مجموع كل صف واحد."],
          en: [
            "Manual dot product and softmax.",
            "Verify each row sums to one.",
          ],
        },
        hint: {
          ar: "ابدأ بـQ=K=V هي التضمينات نفسها تبسيطًا.",
          en: "Start with Q=K=V as the embeddings themselves for simplicity.",
        },
        solution: {
          language: "python",
          code: "import math\nX = [[1.0, 0.0], [0.0, 1.0]]\ndef dot(a, b): return sum(x * y for x, y in zip(a, b))\nfor q in X:\n    scores = [dot(q, k) / math.sqrt(2) for k in X]\n    e = [math.exp(s) for s in scores]\n    w = [v / sum(e) for v in e]\n    print([round(v, 3) for v in w])",
          explanation: {
            ar: "كل رمز ينتبه لنفسه أكثر لأن استعلامه يطابق مفتاحه؛ بداية طبيعية قبل التعلم.",
            en: "Each token attends most to itself since its query matches its key; a natural pre-learning start.",
          },
        },
      },
      {
        title: {
          ar: "تتبع الأشكال",
          en: "Trace the shapes",
        },
        prompt: {
          ar: "تسلسل 10 رموز وبعد 64 ورأس انتباه واحد: ما أشكال Q وK وV ومصفوفة الدرجات والمخرج؟ برر كل شكل.",
          en: "Sequence 10 tokens, dimension 64, one attention head: what are shapes of Q, K, V, score matrix, output? Justify each.",
        },
        requirements: {
          ar: ["شكل لكل مصفوفة مع تعليل.", "ذكر أين يظهر التربيع."],
          en: [
            "A shape per matrix with justification.",
            "Note where squaring appears.",
          ],
        },
        hint: {
          ar: "الدرجات رموز × رموز.",
          en: "Scores are tokens by tokens.",
        },
        solution: {
          language: "python",
          code: "# Q,K,V: (10,64) لأن كل رمز متجه 64\n# الدرجات QK^T: (10,10) صف لكل مستعلم وعمود لكل مفتاح\n# المخرج: (10,64) خلط قيم بنفس البعد\nprint('scores 10x10: quadratic in sequence length')",
          explanation: {
            ar: "مصفوفة الدرجات وحدها تنمو تربيعيًا؛ بذرة مشكلة السياق الطويل كلها هنا.",
            en: "The score matrix alone grows quadratically; the seed of the whole long-context problem is here.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Q سؤال وK إعلان وV محتوى مسلّم.",
      "الدرجة ضرب نقطي والقسمة على جذر البعد تثبيت.",
      "softmax يجعل كل صف توزيع أوزان مجموعه واحد.",
      "المخرج خلط موزون للقيم بنفس أبعاد المدخل.",
    ],
    takeawaysEn: [
      "Q asks, K advertises, V delivers content.",
      "Score is dot product; dividing by sqrt dimension stabilizes.",
      "Softmax makes each row a weight distribution summing to one.",
      "Output is a weighted mix of values, same dimensions as input.",
    ],
    glossary: [
      {
        term: "Self-Attention",
        termAr: "الانتباه الذاتي",
        definition: {
          ar: "آلية يخلط فيها كل رمز قيم الرموز الأخرى بأوزان توافق متعلمة.",
          en: "Mechanism where each token mixes others' values by learned compatibility weights.",
        },
      },
      {
        term: "Query",
        termAr: "الاستعلام",
        definition: {
          ar: "متجه يعبّر عما يبحث عنه الرمز في الرموز الأخرى.",
          en: "Vector expressing what a token seeks in other tokens.",
        },
      },
      {
        term: "Key",
        termAr: "المفتاح",
        definition: {
          ar: "متجه يعلن ما يقدمه الرمز ليطابق استعلامات غيره.",
          en: "Vector advertising what a token offers to match others' queries.",
        },
      },
      {
        term: "Value",
        termAr: "القيمة",
        definition: {
          ar: "المحتوى الفعلي الذي يسلمه الرمز عند اختياره بالانتباه.",
          en: "Actual content a token delivers when selected by attention.",
        },
      },
      {
        term: "Softmax",
        termAr: "سوفت ماكس",
        definition: {
          ar: "دالة تحول درجات خام إلى احتمالات موجبة مجموعها واحد.",
          en: "Function converting raw scores into positive probabilities summing to one.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# الانتباه الذاتي من الصفر: Q وK وV بأبعاد صغيرة\nimport numpy as np\nnp.random.seed(0)\n\nX = np.random.randn(3, 4)          # 3 رموز، كل رمز متجه من 4 أبعاد\nWq, Wk, Wv = (np.random.randn(4, 4) * 0.5 for _ in range(3))\nQ, K, V = X @ Wq, X @ Wk, X @ Wv   # الاستعلامات والمفاتيح والقيم\n\nscores = Q @ K.T / np.sqrt(4)      # درجة التوافق مقسومة على جذر البعد\ne = np.exp(scores - scores.max(axis=1, keepdims=True))\nattn = e / e.sum(axis=1, keepdims=True)   # softmax: كل صف مجموعُه 1\nprint("attention weights:\\n", np.round(attn, 3))\nprint("output shape:", (attn @ V).shape)',
    quiz: [
      {
        questionAr: "أي متجه يعبّر عما يبحث عنه الرمز؟",
        questionEn: "Which vector expresses what a token seeks?",
        optionsAr: [
          "الاستعلام Q لأنه سؤال الرمز",
          "المفتاح K لأنه إعلان الرمز",
          "التضمين الأصلي دون أي إسقاط",
          "القيمة V لأنها المحتوى المسلم",
        ],
        optionsEn: [
          "Query Q, the token's question",
          "Key K, the token's advertisement",
          "Original embedding with no projection",
          "Value V, the delivered content",
        ],
        answer: 0,
        explanationAr: "Q سؤال وK إعلان وV محتوى.",
        explanationEn: "Q asks, K advertises, V is content.",
      },
      {
        questionAr: "درجة توافق استعلام ومفتاح تُحسب بـ؟",
        questionEn: "Query-key compatibility score is computed by?",
        optionsAr: [
          "جمع عناصرهما عنصرًا بعنصر فقط",
          "ضربهما النقطي مقسومًا على جذر البعد",
          "طرح طوليهما من بعضهما مباشرة",
          "عدّ العناصر المتساوية بينهما تمامًا",
        ],
        optionsEn: [
          "Adding their elements elementwise only",
          "Their dot product divided by sqrt dimension",
          "Subtracting their lengths directly",
          "Counting exactly equal elements between them",
        ],
        answer: 1,
        explanationAr: "الضرب النقطي المثبّت هو درجة التوافق.",
        explanationEn: "Stabilized dot product is the compatibility score.",
      },
      {
        questionAr: "بعد softmax، مجموع أوزان كل صف؟",
        questionEn: "After softmax, each row's weights sum to?",
        optionsAr: [
          "يتغير بحسب أكبر درجة خام",
          "يساوي طول التسلسل دائمًا",
          "يساوي واحدًا بالتعريف",
          "يساوي البعد مقسومًا على اثنين",
        ],
        optionsEn: [
          "Varies with the largest raw score",
          "Always equals sequence length",
          "Equals one by definition",
          "Equals dimension divided by two",
        ],
        answer: 2,
        explanationAr: "softmax ينتج توزيعًا احتماليًا مجموعه واحد.",
        explanationEn:
          "Softmax produces a probability distribution summing to one.",
      },
      {
        questionAr: "مخرج الانتباه لرمز ما هو؟",
        questionEn: "A token's attention output is?",
        optionsAr: [
          "أكبر قيمة مفردة بين قيم الرموز",
          "متوسط حسابي بسيط لكل التضمينات",
          "قيمته وحده دون خلط بغيره أبدًا دون أي حاجة إلى تدريب أو بيانات إضافية",
          "مجموع موزون لقيم الرموز كلها بأوزان صفّه",
        ],
        optionsEn: [
          "The single largest value among tokens",
          "Simple arithmetic mean of all embeddings",
          "Its own value alone, never mixed without any need for extra training or data",
          "Weighted sum of all tokens' values by its row weights",
        ],
        answer: 3,
        explanationAr: "الخلط الموزون هو جوهر الانتباه.",
        explanationEn: "Weighted mixing is attention's essence.",
      },
    ],
  },
  {
    slug: "scaled-dot-product-causal-mask",
    titleAr:
      "الضرب النقطي المقيّس والقناع السببي (Scaled Dot-Product & Causal Mask)",
    titleEn: "Scaled Dot-Product and the Causal Mask",
    summaryAr:
      "تفصيلان يصنعان الفرق بين آلية تعمل وأخرى تنهار: القسمة على جذر البعد تمنع تشبع softmax، والقناع السببي (Causal Mask) يمنع كل موضع من رؤية المستقبل فيحفظ صدق التدريب والتوليد. نثبت الأول عدديًا ونبني الثاني مصفوفة.",
    summaryEn:
      "Two details separate a working mechanism from a collapsing one: dividing by sqrt dimension prevents softmax saturation, and the causal mask prevents each position from seeing the future, preserving honest training and generation. We prove the first numerically and build the second as a matrix.",
    duration: "75 دقيقة",
    source: "https://arxiv.org/abs/1706.03762",
    prerequisitesAr: [
      "الانتباه الذاتي Q/K/V من الدرس السابق.",
      "الهدف المزاح في التدريب.",
    ],
    prerequisitesEn: [
      "Self-attention Q/K/V from previous lesson.",
      "Shifted target in training.",
    ],
    objectivesAr: [
      "إثبات نمو تباين الضرب النقطي مع البعد عدديًا.",
      "شرح تشبع softmax وأثره على التدرج.",
      "بناء قناع سببي وتطبيقه قبل softmax.",
      "التمييز بين قناع سببي وقناع حشو (Padding Mask).",
    ],
    objectivesEn: [
      "Prove dot-product variance grows with dimension numerically.",
      "Explain softmax saturation and its gradient effect.",
      "Build a causal mask and apply it before softmax.",
      "Distinguish causal mask from padding mask.",
    ],
    explanationAr: [
      "لماذا نقسم على جذر البعد تحديدًا؟ الضرب النقطي مجموع حاصل ضرب أزواج عناصر؛ إن كانت العناصر عشوائية بمتوسط صفر وتباين واحد، فتباين المجموع يساوي عدد الحدود أي البعد نفسه، وانحرافه المعياري جذر البعد. في مثالنا العددي انحراف الدرجات عند بعد 4 نحو 1.99، وعند 64 نحو 7.97، وعند 512 نحو 22.96. درجات بهذا الحجم تدفع softmax إلى التشبع: وزن واحد يقترب من واحد والباقي من صفر، فتصبح التدرجات ضئيلة ويتعطل تعلم مصفوفات الانتباه. القسمة على جذر البعد تعيد تباين الدرجات إلى نحو واحد مهما كبر البعد، فيبقى softmax في منطقة حساسة قابلة للتعلم.",
      "القناع السببي (Causal Mask) يعالج صدق الزمن: عند تدريب نموذج يتنبأ بالرمز التالي في كل موضع بالتوازي، يجب ألا يرى موضعٌ الرموزَ التي بعده وإلا نسخ الإجابة. التنفيذ أنيق: قبل softmax نضيف سالب ما لا نهاية عمليًا، أي رقمًا سالبًا ضخمًا، إلى درجات الأزواج المستقبلية، فيصبح وزنها بعد الأسّ صفرًا. في مثالنا مصفوفة الأوزان مثلثية سفلية: الصف الأول [1,0,0] لا يرى إلا نفسه، والثاني يوزع بين الأول والثاني، والثالث يرى الكل. هكذا يحاكي التدريب المتوازي التوليد التسلسلي تمامًا: كل موضع يتصرف كأن المستقبل غير موجود.",
      "لا تخلط بين قناعين: السببي يمنع المستقبل لصدق التنبؤ، وقناع الحشو (Padding Mask) يمنع رموز الحشو التي تملأ التسلسلات القصيرة في دفعة واحدة من تلويث الانتباه. وقد يجتمعان في نموذج واحد. ولاحظ أن المشفّرات (Encoders) لا تستخدم قناعًا سببيًا لأن مهمتها فهم نص كامل متاح، بينما المفكّكات (Decoders) ملزمة به. اختيار القناع إذن قرار مهمة لا ذوق: هل المستقبل متاح شرعيًا وقت الاستخدام؟ إن لم يكن، فالقناع واجب في التدريب والاستدلال معًا.",
    ],
    explanationEn: [
      "Why divide by sqrt dimension specifically? A dot product sums products of element pairs; if elements are random with zero mean and unit variance, the sum's variance equals the number of terms, the dimension itself, and its standard deviation is sqrt dimension. In our numeric example score deviation at dimension 4 is about 1.99, at 64 about 7.97, at 512 about 22.96. Scores that large push softmax to saturation: one weight near one, rest near zero, gradients tiny, attention-matrix learning stalls. Dividing by sqrt dimension restores score variance near one however large the dimension, keeping softmax in a sensitive learnable region.",
      "The causal mask handles time honesty: training a model predicting next token at every position in parallel, no position may see later tokens or it copies the answer. Implementation is elegant: before softmax add negative infinity practically, a huge negative number, to future pair scores, making their post-exponential weight zero. In our example the weight matrix is lower-triangular: first row [1,0,0] sees only itself, second spreads over first two, third sees all. Parallel training thus exactly simulates sequential generation: each position acts as if the future does not exist.",
      "Do not confuse two masks: causal prevents the future for prediction honesty; padding mask prevents padding tokens filling short sequences in a batch from polluting attention. Both may coexist in one model. Encoders use no causal mask because their task is understanding fully available text, while decoders are bound by it. Mask choice is thus a task decision, not taste: is the future legitimately available at use time? If not, the mask is obligatory in training and inference alike.",
    ],
    sections: [
      {
        title: {
          ar: "القناع السببي مصفوفة مثلثية",
          en: "The causal mask as a triangular matrix",
        },
        paragraphs: {
          ar: [
            "الشيفرة الأولى تبدأ بمصفوفة درجات 3×3، وتبني قناعًا للمثلث العلوي فوق القطر، وتستبدل درجات المستقبل بسالب مليار، ثم softmax. المخرجات الحرفية مثلثية سفلية تمامًا كما يجب: أصفار فوق القطر وصفوف مجموعها واحد. لاحظ أننا لم نحذف الرموز المستقبلية من الحساب بل صفّرنا أوزانها؛ المصفوفات تبقى مستطيلة منتظمة تستغلها GPU، والمنع منطقي بالأرقام لا بنيوي بالحذف. هذه حيلة عامة في الشبكات: عبّر عن القيود بأرقام متطرفة داخل الحساب المنتظم.",
            "تأمل الصف الأول [1,0,0]: أول رمز في النص لا ماضي له فينتبه لنفسه حتمًا، ولهذا تضع كثير من النماذج رمز بداية خاصًا (BOS) ليكون مرساة انتباه آمنة. وتأمل أن القناع يجعل تمثيل كل موضع دالة في الماضي فقط، فيمكن إعادة استخدام حسابات الماضي عند التوليد، وهي بذرة ذاكرة KV في وحدة الاستدلال. قرار صغير في التدريب يفتح باب كفاءة كبير في الاستدلال؛ هكذا تترابط هندسة المحوّلات.",
          ],
          en: [
            "The first code starts with a 3x3 score matrix, builds a mask for the upper triangle above the diagonal, replaces future scores with negative billion, then softmax. Literal output is exactly lower-triangular as required: zeros above diagonal, rows summing to one. Note we did not delete future tokens from computation but zeroed their weights; matrices stay regular rectangles GPUs exploit, and prohibition is numeric, not structural deletion. A general network trick: express constraints as extreme numbers inside regular computation.",
            "Consider first row [1,0,0]: the text's first token has no past so necessarily attends to itself, which is why many models place a special beginning token (BOS) as a safe attention anchor. And the mask makes each position's representation a function of past only, so past computations can be reused at generation, the seed of KV cache in the inference unit. A small training decision opens a large inference-efficiency door; thus transformer engineering interconnects.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# القناع السببي: كل رمز يرى نفسه وما قبله فقط\nimport numpy as np\n\nscores = np.array([[2.0, 1.0, 0.5],\n                   [1.0, 2.0, 1.0],\n                   [0.5, 1.0, 2.0]])\nmask = np.triu(np.ones((3, 3), dtype=bool), k=1)  # المستقبل فوق القطر\nscores = np.where(mask, -1e9, scores)             # امنع النظر للأمام\ne = np.exp(scores - scores.max(axis=1, keepdims=True))\nattn = e / e.sum(axis=1, keepdims=True)\nprint(np.round(attn, 3))",
          explanation: {
            ar: "الأوزان مثلثية سفلية: [1,0,0] ثم [0.269,0.731,0] ثم [0.14,0.231,0.629]؛ المستقبل صفر دائمًا.",
            en: "Weights lower-triangular: [1,0,0], then [0.269,0.731,0], then [0.14,0.231,0.629]; future always zero.",
          },
          expectedOutput:
            "[[1.    0.    0.   ]\n [0.269 0.731 0.   ]\n [0.14  0.231 0.629]]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "سالب ضخم لا حذف",
            en: "Huge negative, not deletion",
          },
          body: {
            ar: "إضافة سالب مليار قبل softmax تصفّر الوزن بعد الأسّ وتبقي أشكال المصفوفات منتظمة للحوسبة المتوازية.",
            en: "Adding negative billion before softmax zeros the weight after exponentiation while keeping matrix shapes regular for parallel compute.",
          },
        },
      },
      {
        title: {
          ar: "لماذا جذر البعد؟ إثبات عددي",
          en: "Why sqrt dimension? A numeric proof",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يولّد آلاف أزواج المتجهات العشوائية بأبعاد 4 و64 و512 ويقيس انحراف ضربها النقطي: 1.99 ثم 7.97 ثم 22.96، وهي تقريبًا جذور الأبعاد 2 و8 و22.6. هذا تأكيد تجريبي للنظرية: الدرجات الخام تكبر بجذر البعد. دون قسمة، نموذج ببعد 4096 درجاته بانحراف 64، فيشبع softmax كليًا منذ البداية العشوائية ولا يتعلم الانتباه شيئًا يذكر. القسمة إذن ليست تحسينًا بل شرط عمل عند الأبعاد الكبيرة، واسمها الكامل في الورقة الأصلية الانتباه بالضرب النقطي المقيّس (Scaled Dot-Product Attention).",
            "بدائل فكر فيها الباحثون: انتباه جمعي (Additive Attention) بشبكة صغيرة لحساب الدرجات كان أبطأ، وتطبيع الدرجات بطرق أخرى ممكن لكن القسمة البسيطة انتصرت لبساطتها وفعاليتها. الدرس الهندسي الأعم: عند تصميم أي عملية شبكية اسأل عن حجم الأرقام المتدفقة وتباينها عبر الطبقات؛ انفجار الأرقام أو تلاشيها يقتل التعلم قبل أن تبدأ الأفكار الذكية. تطبيع الطبقة لاحقًا في الكورس يعالج المشكلة نفسها على مستوى التمثيلات.",
          ],
          en: [
            "The second example generates thousands of random vector pairs at dimensions 4, 64, 512 and measures dot-product deviation: 1.99, 7.97, 22.96, approximately the dimensions' square roots 2, 8, 22.6. Experimental confirmation of theory: raw scores grow with sqrt dimension. Without division, a 4096-dimension model's scores deviate by 64, saturating softmax completely from random start and attention learns almost nothing. Division is thus not an improvement but a working condition at large dimensions; its full name in the original paper is scaled dot-product attention.",
            "Alternatives researchers considered: additive attention with a small network for scores was slower, other score normalizations possible, but simple division won for simplicity and effectiveness. The broader engineering lesson: designing any network operation, ask about magnitude and variance of flowing numbers across layers; exploding or vanishing numbers kill learning before clever ideas start. Layer normalization later in this course treats the same problem at representation level.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# لماذا القسمة على جذر البعد؟ تباين الضرب النقطي يكبر مع البعد\nimport numpy as np\nnp.random.seed(0)\nfor d in [4, 64, 512]:\n    q, k = np.random.randn(2000, d), np.random.randn(2000, d)\n    print("d =", d, "std of dot:", round(float((q * k).sum(1).std()), 2))',
          explanation: {
            ar: "انحراف الدرجات 1.99 و7.97 و22.96 يقارب جذور الأبعاد؛ النظرية والتجربة متفقتان.",
            en: "Score deviations 1.99, 7.97, 22.96 approximate dimension square roots; theory and experiment agree.",
          },
          expectedOutput:
            "d = 4 std of dot: 1.99\nd = 64 std of dot: 7.97\nd = 512 std of dot: 22.96",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "التشبع يقتل التدرج",
            en: "Saturation kills gradients",
          },
          body: {
            ar: "softmax مشبع يعني وزنًا واحدًا مهيمنًا وتدرجات شبه صفرية؛ النموذج يبدو واثقًا وهو عاجز عن التعلم.",
            en: "Saturated softmax means one dominant weight and near-zero gradients; the model looks confident while unable to learn.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أنواع الأقنعة في الانتباه",
          en: "Mask types in attention",
        },
        headers: {
          ar: ["القناع", "يمنع ماذا؟", "متى يستخدم؟"],
          en: ["Mask", "Prevents what?", "When used?"],
        },
        rows: [
          {
            cellsAr: [
              "سببي (Causal)",
              "رؤية الرموز المستقبلية",
              "مفكّكات توليد النص",
            ],
            cellsEn: [
              "Causal",
              "Seeing future tokens",
              "Text-generation decoders",
            ],
          },
          {
            cellsAr: [
              "حشو (Padding)",
              "الانتباه لرموز الحشو",
              "دفعات متفاوتة الأطوال",
            ],
            cellsEn: [
              "Padding",
              "Attending to padding tokens",
              "Batches of unequal lengths",
            ],
          },
          {
            cellsAr: [
              "بلا قناع سببي",
              "لا شيء من المستقبل",
              "مشفّرات فهم النص الكامل",
            ],
            cellsEn: [
              "No causal mask",
              "Nothing from the future",
              "Encoders understanding full text",
            ],
          },
          {
            cellsAr: [
              "انتباه متقاطع مقنع",
              "أجزاء من مصدر الترجمة",
              "ترجمة وتوليد مشروط بمصدر",
            ],
            cellsEn: [
              "Masked cross-attention",
              "Parts of translation source",
              "Translation and source-conditioned generation",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تطبيق القناع بعد softmax خطأ",
          en: "Masking after softmax is wrong",
        },
        body: {
          ar: "تصفير أوزان المستقبل بعد softmax يكسر مجموع الصف الواحد ويشوه التوزيع؛ القناع يطبق على الدرجات قبل softmax دائمًا.",
          en: "Zeroing future weights after softmax breaks row-sum-to-one and distorts distribution; mask applies to scores before softmax always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تسرب المستقبل خفي أحيانًا",
          en: "Future leakage can be subtle",
        },
        body: {
          ar: "تطبيع أو تجميع عبر التسلسل كله قد يسرّب معلومات مستقبلية دون قناع صريح؛ راجع كل عملية تخلط المواضع.",
          en: "Normalization or pooling across the whole sequence may leak future information without explicit mask; audit every position-mixing operation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "قناع لأربعة رموز",
          en: "Mask for four tokens",
        },
        prompt: {
          ar: "ابنِ قناعًا سببيًا 4×4 وطبّقه على درجات عشوائية ببذرة ثابتة وتحقق أن الأوزان فوق القطر صفر ومجموع الصفوف واحد.",
          en: "Build a 4x4 causal mask, apply to random scores with fixed seed, verify above-diagonal weights zero and rows sum to one.",
        },
        requirements: {
          ar: ["تحقق برمجي بصيغة assert.", "طباعة مصفوفة الأوزان."],
          en: ["Programmatic assert verification.", "Print weight matrix."],
        },
        hint: {
          ar: "np.triu مع k=1 يحدد المستقبل.",
          en: "np.triu with k=1 marks the future.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nnp.random.seed(0)\ns = np.random.randn(4, 4)\ns = np.where(np.triu(np.ones((4, 4), bool), 1), -1e9, s)\ne = np.exp(s - s.max(1, keepdims=True))\nw = e / e.sum(1, keepdims=True)\nassert np.allclose(np.triu(w, 1), 0) and np.allclose(w.sum(1), 1)\nprint(np.round(w, 3))",
          explanation: {
            ar: "التحقق الآلي بالأصفار والمجاميع عادة هندسية تحمي من أخطاء القناع الصامتة.",
            en: "Automatic verification of zeros and sums is an engineering habit guarding against silent mask bugs.",
          },
        },
      },
      {
        title: {
          ar: "أثر القسمة عدديًا",
          en: "Division effect numerically",
        },
        prompt: {
          ar: "لدرجات خام [20, 10, 0] احسب softmax قبل القسمة على 8 وبعدها وقارن حدة التوزيعين.",
          en: "For raw scores [20, 10, 0] compute softmax before and after dividing by 8 and compare distribution sharpness.",
        },
        requirements: {
          ar: ["طباعة التوزيعين.", "تعليق على التشبع والتدرج."],
          en: [
            "Print both distributions.",
            "Comment on saturation and gradient.",
          ],
        },
        hint: {
          ar: "الأسّ يضخم الفروق الكبيرة انفجاريًا.",
          en: "Exponentiation explosively amplifies large differences.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\ndef sm(z):\n    e = np.exp(z - z.max()); return e / e.sum()\ns = np.array([20., 10., 0.])\nprint(np.round(sm(s), 6), np.round(sm(s / 8), 3))",
          explanation: {
            ar: "قبل القسمة وزن شبه كامل للأول فلا تدرج يذكر؛ بعدها توزيع حي قابل للتعلم.",
            en: "Before division near-total weight on first, negligible gradient; after, a live learnable distribution.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تباين الضرب النقطي ينمو مع البعد وانحرافه بجذره.",
      "القسمة على جذر البعد تمنع تشبع softmax وموت التدرج.",
      "القناع السببي سالب ضخم قبل softmax يصفّر المستقبل.",
      "القناع قرار مهمة: هل المستقبل متاح شرعيًا؟",
    ],
    takeawaysEn: [
      "Dot-product variance grows with dimension, deviation with its root.",
      "Dividing by sqrt dimension prevents softmax saturation and gradient death.",
      "Causal mask is huge negative before softmax, zeroing the future.",
      "Mask is a task decision: is the future legitimately available?",
    ],
    glossary: [
      {
        term: "Scaled Dot-Product",
        termAr: "الضرب النقطي المقيّس",
        definition: {
          ar: "درجة توافق مقسومة على جذر البعد لتثبيت تباينها.",
          en: "Compatibility score divided by sqrt dimension to stabilize variance.",
        },
      },
      {
        term: "Causal Mask",
        termAr: "القناع السببي",
        definition: {
          ar: "منع كل موضع من الانتباه إلى الرموز المستقبلية.",
          en: "Preventing each position from attending to future tokens.",
        },
      },
      {
        term: "Padding Mask",
        termAr: "قناع الحشو",
        definition: {
          ar: "منع الانتباه إلى رموز حشو تملأ التسلسلات القصيرة.",
          en: "Preventing attention to padding tokens filling short sequences.",
        },
      },
      {
        term: "Saturation",
        termAr: "التشبع",
        definition: {
          ar: "هيمنة وزن واحد في softmax فتتلاشى التدرجات.",
          en: "One softmax weight dominating so gradients vanish.",
        },
      },
      {
        term: "Variance",
        termAr: "التباين",
        definition: {
          ar: "مقياس انتشار الأرقام حول متوسطها؛ جذره الانحراف المعياري.",
          en: "Measure of number spread around mean; its root is standard deviation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# القناع السببي: كل رمز يرى نفسه وما قبله فقط\nimport numpy as np\n\nscores = np.array([[2.0, 1.0, 0.5],\n                   [1.0, 2.0, 1.0],\n                   [0.5, 1.0, 2.0]])\nmask = np.triu(np.ones((3, 3), dtype=bool), k=1)  # المستقبل فوق القطر\nscores = np.where(mask, -1e9, scores)             # امنع النظر للأمام\ne = np.exp(scores - scores.max(axis=1, keepdims=True))\nattn = e / e.sum(axis=1, keepdims=True)\nprint(np.round(attn, 3))",
    quiz: [
      {
        questionAr: "انحراف درجات الضرب النقطي عند بعد 64 يقارب؟",
        questionEn: "Dot-product score deviation at dimension 64 is about?",
        optionsAr: [
          "8 لأنه يقارب جذر البعد",
          "1 دائمًا مهما كبر البعد المستخدم",
          "4096 لأنه مربع البعد الكامل",
          "64 لأن الانحراف يساوي البعد نفسه",
        ],
        optionsEn: [
          "8, approximating sqrt dimension",
          "1 always however large the dimension",
          "4096, the full dimension squared",
          "64, deviation equals dimension itself",
        ],
        answer: 0,
        explanationAr: "الانحراف جذر البعد: جذر 64 يساوي 8.",
        explanationEn: "Deviation is sqrt dimension: sqrt(64)=8.",
      },
      {
        questionAr: "أين يطبق القناع السببي؟",
        questionEn: "Where is the causal mask applied?",
        optionsAr: [
          "على الأوزان بعد softmax مباشرة",
          "على الدرجات قبل softmax بسالب ضخم",
          "على التضمينات قبل أي حساب انتباه في كل طبقة من طبقات النموذج على حد سواء",
          "على مخرجات الطبقة الأخيرة فقط",
        ],
        optionsEn: [
          "On weights right after softmax",
          "On scores before softmax with huge negative",
          "On embeddings before any attention computation in every layer of the model alike",
          "On final layer outputs only",
        ],
        answer: 1,
        explanationAr:
          "قبل softmax ليصبح وزن المستقبل صفرًا ويبقى المجموع واحدًا.",
        explanationEn:
          "Before softmax so future weight becomes zero and sum stays one.",
      },
      {
        questionAr: "صف أول في مصفوفة أوزان مقنعة سببيًا لثلاثة رموز؟",
        questionEn:
          "First row of a causally masked weight matrix for three tokens?",
        optionsAr: [
          "[0.5, 0.5, 0] لأنه يرى رمزًا مستقبليًا",
          "[0.33, 0.33, 0.34] بالتساوي دائمًا",
          "[1, 0, 0] لأنه لا يرى إلا نفسه",
          "[0, 0, 1] لأنه يرى آخر رمز فقط",
        ],
        optionsEn: [
          "[0.5, 0.5, 0] because it sees a future token",
          "[0.33, 0.33, 0.34] always equal",
          "[1, 0, 0] because it sees only itself",
          "[0, 0, 1] because it sees only last token",
        ],
        answer: 2,
        explanationAr: "لا ماضي للرمز الأول فينتبه لنفسه حتمًا.",
        explanationEn:
          "First token has no past, necessarily attends to itself.",
      },
      {
        questionAr: "أي نموذج لا يحتاج قناعًا سببيًا؟",
        questionEn: "Which model needs no causal mask?",
        optionsAr: [
          "نموذج لغة يتنبأ بالرمز التالي تدريبيًا دون أن يتأثر ذلك بجودة البيانات المستخدمة",
          "مولّد محادثة يرد على المستخدم تباعًا",
          "مفكّك يولّد نصًا رمزًا رمزًا",
          "مشفّر يفهم نصًا كاملًا متاحًا دفعة واحدة",
        ],
        optionsEn: [
          "Language model training to predict next token without being affected by the quality of data used",
          "Chat generator replying to user sequentially",
          "Decoder generating text token by token",
          "Encoder understanding fully available text at once",
        ],
        answer: 3,
        explanationAr: "الفهم الكامل لا مستقبل ممنوعًا فيه.",
        explanationEn: "Full understanding has no forbidden future.",
      },
    ],
  },
  {
    slug: "multi-head-attention",
    titleAr:
      "الانتباه متعدد الرؤوس (Multi-Head Attention): علاقات متوازية في طبقة واحدة",
    titleEn: "Multi-Head Attention: Parallel Relations in One Layer",
    summaryAr:
      "رأس انتباه واحد يلتقط نوع علاقة واحدًا؛ رؤوس متوازية تلتقط النحو والمرجع والموضع والمحتوى معًا. نقسم البعد على رؤوس، نحسب انتباه كل رأس مستقلًا، ثم ندمج بمصفوفة إخراج، ونناقش بدائل الكفاءة الحديثة مثل GQA التي تشارك المفاتيح والقيم.",
    summaryEn:
      "One attention head captures one relation type; parallel heads capture syntax, reference, position, and content together. We split dimension across heads, compute each independently, merge with an output matrix, and discuss modern efficiency variants like GQA sharing keys and values.",
    duration: "75 دقيقة",
    source: "https://arxiv.org/abs/1706.03762",
    prerequisitesAr: [
      "الانتباه الذاتي والقناع السببي.",
      "تقسيم متجه إلى شرائح متساوية.",
    ],
    prerequisitesEn: [
      "Self-attention and causal mask.",
      "Splitting a vector into equal slices.",
    ],
    objectivesAr: [
      "تنفيذ انتباه متعدد الرؤوس بتقسيم الأبعاد ودمجها.",
      "شرح لماذا تعدد الرؤوس أغنى من رأس واحد عريض.",
      "حساب بعد الرأس من البعد الكلي وعدد الرؤوس.",
      "وصف GQA وفائدته لذاكرة KV.",
    ],
    objectivesEn: [
      "Implement multi-head attention splitting and merging dimensions.",
      "Explain why many heads beat one wide head.",
      "Compute head dimension from total dimension and head count.",
      "Describe GQA and its KV-memory benefit.",
    ],
    explanationAr: [
      "رمز واحد يحتاج علاقات متزامنة مختلفة: الفعل يرتبط بفاعله نحويًا، وبمفعوله دلاليًا، وبالرمز السابق موضعيًا، وبموضوع الفقرة عموميًا. رأس انتباه واحد بمصفوفة أوزان واحدة يخلط كل ذلك في توزيع واحد فيضيع التخصص. الحل تقسيم بعد النموذج على رؤوس (Heads) متوازية: نموذج بعده 512 و8 رؤوس يعني كل رأس يعمل في فضاء 64 بعدًا بمصفوفات Q وK وV خاصة به، فيتعلم كل رأس نوع علاقة مختلفًا. ثم تُجمع مخرجات الرؤوس جنبًا لجنب وتُدمج بمصفوفة إخراج (Output Projection) تعيد خلطها في البعد الكلي.",
      "في مثالنا أربعة رموز وبعد 8 ورأسان كل منهما 4 أبعاد، والمخرج النهائي شكله (4,8) كالمدخل. تبسيطًا استخدمنا شرائح المدخل نفسها Q وK وV دون مصفوفات إسقاط، لكن البنية واضحة: تقسيم، انتباه مستقل لكل رأس، تجميع. في النموذج الحقيقي كل رأس له إسقاطاته المتعلمة، والكلفة الكلية تقارب رأسًا واحدًا عريضًا لأن مجموع أبعاد الرؤوس يساوي البعد الكلي؛ المكسب تعبيري لا حسابي إضافي تقريبًا. دراسات تصور الرؤوس وجدت رؤوسًا تنتبه للرمز السابق، وأخرى لبداية الجملة، وأخرى لعلاقات نحوية، دون برمجة أي منها.",
      "كفاءة الاستدلال دفعت بدائل: الانتباه متعدد الاستعلامات MQA يجعل كل الرؤوس تشارك مفتاحًا وقيمة واحدة فيصغّر ذاكرة KV جذريًا مع خسارة جودة محتملة، وانتباه الاستعلامات المجمعة GQA حل وسط: مجموعات رؤوس تشارك مفاتيح وقيمًا. أغلب النماذج المفتوحة الحديثة حتى 2026 تستخدم GQA لأنه يوازن الجودة وسرعة التوليد. فهمك للرؤوس الآن يجعل ذاكرة KV لاحقًا بديهية: كل رأس في كل طبقة له مفاتيح وقيم محفوظة لكل رمز سابق.",
    ],
    explanationEn: [
      "One token needs different simultaneous relations: a verb links to its subject syntactically, its object semantically, the previous token positionally, and the paragraph topic generally. One attention head with one weight matrix mixes all into a single distribution, losing specialization. The fix splits model dimension across parallel heads: dimension 512 with 8 heads means each head works in 64-dimensional space with its own Q, K, V matrices, learning a different relation type. Head outputs concatenate side by side and merge through an output projection back to full dimension.",
      "In our example four tokens, dimension 8, two heads of 4 dimensions each, final output shape (4,8) like input. For simplicity we used input slices themselves as Q, K, V without projection matrices, but structure is clear: split, independent attention per head, concatenate. In a real model each head has learned projections, and total cost approximates one wide head because head dimensions sum to total dimension; the gain is expressive, not extra compute. Head-visualization studies found heads attending to previous token, sentence start, grammatical relations, none programmed.",
      "Inference efficiency drove variants: multi-query attention MQA makes all heads share one key and value, shrinking KV memory radically with possible quality loss; grouped-query attention GQA is a middle ground where head groups share keys and values. Most modern open models as of 2026 use GQA balancing quality and generation speed. Understanding heads now makes KV cache later intuitive: every head in every layer has stored keys and values for each previous token.",
    ],
    sections: [
      {
        title: {
          ar: "تقسيم ودمج: بنية الرؤوس",
          en: "Split and merge: head structure",
        },
        paragraphs: {
          ar: [
            "الشيفرة الأولى تقسم أعمدة X الثمانية شريحتين، وتحسب انتباه كل شريحة بدالة مستقلة، ثم تجمع الناتجين أفقيًا. لاحظ أن كل رأس يرى جزءًا فقط من أبعاد كل رمز، فتخصصه جزئيًا مفروض بالبنية: لا يستطيع رأس واحد رؤية كل المعلومات، فيضطر النظام لتوزيع العلاقات. مصفوفة الإخراج في النموذج الكامل تتعلم كيف تزن مساهمات الرؤوس وتخلطها؛ رأس صاخب يمكن خفض صوته، ورأس حاسم يمكن تضخيمه، وكل ذلك بمعاملات متعلمة لا قرارات يدوية.",
            "اختيار عدد الرؤوس مقايضة: رؤوس أكثر تعني بعد رأس أصغر فقدرة كل رأس على تمييز التوافق أضعف، ورؤوس أقل تعني علاقات متوازية أقل. قاعدة شائعة بعد رأس 64 أو 128 في النماذج الكبيرة. ولا تنخدع بعدد الرؤوس تسويقيًا؛ نموذج برؤوس كثيرة صغيرة قد يكون أضعف من آخر برؤوس أقل مدروسة. الحكم دائمًا للأداء المقاس على مهام حقيقية لا لمواصفات الورقة.",
          ],
          en: [
            "The first code splits X's eight columns into two slices, computes each slice's attention independently, then concatenates horizontally. Note each head sees only part of each token's dimensions, so specialization is partly structurally forced: no single head sees all information, so the system must distribute relations. The output projection in a full model learns how to weight and mix head contributions; a noisy head can be turned down, a crucial one amplified, all by learned parameters not manual decisions.",
            "Head count is a trade-off: more heads mean smaller head dimension and weaker per-head compatibility discrimination; fewer heads mean fewer parallel relations. A common rule is head dimension 64 or 128 in large models. Do not be fooled by head count marketing; a model with many tiny heads may be weaker than one with fewer well-chosen. Judgment always belongs to measured performance on real tasks, not spec sheets.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# انتباه متعدد الرؤوس: قسّم الأبعاد على رؤوس متوازية\nimport numpy as np\nnp.random.seed(1)\n\nX = np.random.randn(4, 8)              # 4 رموز × 8 أبعاد\nheads, d_head = 2, 4                   # رأسان، كل رأس 4 أبعاد\n\ndef attention(Q, K, V):\n    s = Q @ K.T / np.sqrt(Q.shape[1])\n    e = np.exp(s - s.max(axis=1, keepdims=True))\n    return (e / e.sum(axis=1, keepdims=True)) @ V\n\nouts = []\nfor h in range(heads):\n    sl = slice(h * d_head, (h + 1) * d_head)   # شريحة هذا الرأس\n    outs.append(attention(X[:, sl], X[:, sl], X[:, sl]))\nY = np.concatenate(outs, axis=1)               # اجمع الرؤوس جنبًا لجنب\nprint("heads:", heads, "output shape:", Y.shape)',
          explanation: {
            ar: "رأسان والمخرج (4,8)؛ الأبعاد محفوظة والتخصص موزع على الرؤوس.",
            en: "Two heads, output (4,8); dimensions preserved, specialization distributed across heads.",
          },
          expectedOutput: "heads: 2 output shape: (4, 8)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "الكلفة تقارب رأسًا عريضًا",
            en: "Cost approximates one wide head",
          },
          body: {
            ar: "مجموع أبعاد الرؤوس يساوي البعد الكلي، فالتعدد مكسب تعبيري بلا كلفة مضاعفة تقريبًا.",
            en: "Head dimensions sum to total dimension, so multiplicity is expressive gain without roughly multiplied cost.",
          },
        },
      },
      {
        title: {
          ar: "رؤوس تتخصص دون برمجة",
          en: "Heads specialize without programming",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يوضح فكرة التخصص بأوزان مصنوعة: رأس نحوي يركز على الرمز الأول بوزن 0.8، ورأس مفعول يركز على الثالث بوزن 0.7. في نموذج مدرب تظهر أنماط مشابهة من البيانات: رأس يتبع الرمز السابق دائمًا مفيد لبناء عبارات محلية، ورأس ينظر لبداية التسلسل كمرساة، ورؤوس تربط الضمائر بمراجعها. لكن احذر التفسير المتعجل: كثير من الرؤوس زائدة يمكن حذفها دون خسارة كبيرة، وتسمية رأس بوظيفة واحدة تبسيط قد يضلل.",
            "هذا التخصص الناشئ درس عام في التعلم العميق: البنية تفتح إمكانات، والبيانات والهدف يختاران منها. مصمم المعمارية لا يكتب قواعد نحو؛ يصمم فضاء حلول غنيًا بما يكفي ويدع التدرج يكتشف. لذلك تتقدم المعماريات ببطء وتراكم: كل تعديل بنيوي يجب أن يثبت أنه يوسع فضاء الحلول المفيدة دون كلفة قاتلة. الرؤوس المتعددة نجت لأنها فعلت ذلك بكلفة شبه صفرية.",
          ],
          en: [
            "The second example illustrates specialization with made-up weights: a syntax head focuses token one at 0.8, an object head token three at 0.7. In a trained model similar patterns emerge from data: a head always following previous token useful for local phrases, a head watching sequence start as anchor, heads linking pronouns to referents. But beware hasty interpretation: many heads are redundant and removable with little loss, and naming a head by one function is a possibly misleading simplification.",
            "This emergent specialization is a general deep-learning lesson: structure opens possibilities, data and objective select among them. The architecture designer writes no grammar rules; they design a rich enough solution space and let gradients discover. Architectures thus advance slowly and cumulatively: each structural change must prove it widens useful solution space without fatal cost. Multi-head survived because it did so at near-zero cost.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# رأس يركّز على الفاعل ورأس على المفعول: أوزان مختلفة\nimport numpy as np\nhead_syntax = np.array([0.8, 0.1, 0.1])\nhead_object = np.array([0.1, 0.2, 0.7])\nprint("syntax head argmax:", head_syntax.argmax(), "| object head:", head_object.argmax())',
          explanation: {
            ar: "الرأس النحوي يختار الموضع صفر ورأس المفعول الموضع اثنين؛ تخصص متوازٍ في طبقة واحدة.",
            en: "Syntax head picks position zero, object head position two; parallel specialization in one layer.",
          },
          expectedOutput: "syntax head argmax: 0 | object head: 2",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "لا تقدّس عدد الرؤوس",
            en: "Do not worship head count",
          },
          body: {
            ar: "قارن النماذج بأداء مهامك لا بعدد الرؤوس أو المعاملات وحده؛ المواصفات قرائن لا أحكام.",
            en: "Compare models by your tasks' performance, not head or parameter count alone; specs are clues, not verdicts.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "بدائل تنظيم الرؤوس",
          en: "Head organization variants",
        },
        headers: {
          ar: ["النوع", "المفاتيح والقيم", "الأثر"],
          en: ["Type", "Keys and values", "Effect"],
        },
        rows: [
          {
            cellsAr: [
              "MHA تقليدي",
              "لكل رأس مفاتيحه وقيمه",
              "جودة كاملة وذاكرة KV أكبر",
            ],
            cellsEn: [
              "Classic MHA",
              "Each head its own keys/values",
              "Full quality, larger KV memory",
            ],
          },
          {
            cellsAr: [
              "MQA",
              "مفتاح وقيمة واحدة للكل",
              "ذاكرة صغرى وخسارة جودة محتملة",
            ],
            cellsEn: [
              "MQA",
              "One key/value for all",
              "Minimal memory, possible quality loss",
            ],
          },
          {
            cellsAr: ["GQA", "مجموعات رؤوس تشارك", "توازن جودة وسرعة توليد"],
            cellsEn: [
              "GQA",
              "Head groups share",
              "Quality and generation-speed balance",
            ],
          },
          {
            cellsAr: [
              "رأس واحد عريض",
              "لا تقسيم أصلًا",
              "علاقة واحدة مخلوطة بلا تخصص",
            ],
            cellsEn: [
              "One wide head",
              "No splitting at all",
              "One mixed relation, no specialization",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان مصفوفة الإخراج",
          en: "Forgetting the output projection",
        },
        body: {
          ar: "تجميع الرؤوس دون دمج متعلم يترك مساهماتها معزولة في شرائح أبعاد منفصلة؛ مصفوفة الإخراج هي من يخلطها للطبقة التالية.",
          en: "Concatenating heads without learned merging leaves contributions isolated in separate dimension slices; output projection mixes them for the next layer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "رؤوس كثيرة صغيرة جدًا",
          en: "Too many tiny heads",
        },
        body: {
          ar: "بعد رأس ضئيل يضعف تمييز التوافق ويشبع الانتباه؛ التعدد مفيد حتى حد ثم ينقلب عبئًا.",
          en: "Tiny head dimension weakens compatibility discrimination and saturates attention; multiplicity helps to a limit then becomes burden.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "احسب بعد الرأس",
          en: "Compute head dimension",
        },
        prompt: {
          ar: "نموذج بعده 4096 و32 رأسًا: بعد الرأس؟ وإن استخدم GQA ب8 مجموعات مفاتيح، كم رأسًا يشارك كل مجموعة؟",
          en: "Model dimension 4096, 32 heads: head dimension? With GQA 8 key groups, how many heads share each group?",
        },
        requirements: {
          ar: ["قسمة مباشرة مع تعليل.", "ربط بذاكرة KV."],
          en: ["Direct division with justification.", "Link to KV memory."],
        },
        hint: {
          ar: "البعد الكلي على عدد الرؤوس.",
          en: "Total dimension over head count.",
        },
        solution: {
          language: "python",
          code: "print(4096 // 32, 32 // 8)  # بعد رأس 128، و4 رؤوس لكل مجموعة",
          explanation: {
            ar: "ذاكرة KV تتناسب مع مجموعات المفاتيح لا رؤوس الاستعلام، فتوفر GQA أربعة أضعاف هنا.",
            en: "KV memory scales with key groups not query heads, so GQA saves fourfold here.",
          },
        },
      },
      {
        title: {
          ar: "رأسان بأوزان مختلفة",
          en: "Two heads, different weights",
        },
        prompt: {
          ar: "باستخدام شيفرة الدرس غيّر البذرة العشوائية ولاحظ تغير مخرجات الرؤوس، ثم اشرح لماذا لا يعني ذلك معنى لغويًا قبل التدريب.",
          en: "Using lesson code change the random seed, observe head outputs change, explain why that implies no linguistic meaning before training.",
        },
        requirements: {
          ar: ["تشغيل ببذرتين ومقارنة.", "تفسير مكتوب."],
          en: ["Run with two seeds and compare.", "Written interpretation."],
        },
        hint: {
          ar: "الأوزان العشوائية لا تعرف لغة.",
          en: "Random weights know no language.",
        },
        solution: {
          language: "python",
          code: "# غيّر np.random.seed(1) إلى seed(7) في شيفرة الدرس وشغّل\nprint('different random heads, still no meaning before training')",
          explanation: {
            ar: "المعنى يأتي من التدريب على هدف التوقّع لا من البنية وحدها.",
            en: "Meaning comes from training on the prediction objective, not structure alone.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تقسيم البعد على رؤوس متوازية متخصصة بالتعلم.",
      "مصفوفة الإخراج تدمج مساهمات الرؤوس للطبقة التالية.",
      "الكلفة تقارب رأسًا عريضًا والمكسب تعبيري.",
      "GQA يشارك المفاتيح والقيم فيصغّر ذاكرة KV.",
    ],
    takeawaysEn: [
      "Split dimension across parallel heads specializing by learning.",
      "Output projection merges head contributions for the next layer.",
      "Cost approximates one wide head; gain is expressive.",
      "GQA shares keys/values, shrinking KV memory.",
    ],
    glossary: [
      {
        term: "Multi-Head Attention",
        termAr: "الانتباه متعدد الرؤوس",
        definition: {
          ar: "رؤوس انتباه متوازية كل منها في فضاء جزئي ثم دمج مخرجاتها.",
          en: "Parallel attention heads each in a subspace, outputs merged.",
        },
      },
      {
        term: "Head Dimension",
        termAr: "بعد الرأس",
        definition: {
          ar: "حصة كل رأس من البعد الكلي؛ البعد مقسومًا على عدد الرؤوس.",
          en: "Each head's share of total dimension; dimension over head count.",
        },
      },
      {
        term: "Output Projection",
        termAr: "مصفوفة الإخراج",
        definition: {
          ar: "مصفوفة متعلمة تخلط مخرجات الرؤوس المجمعة في البعد الكلي.",
          en: "Learned matrix mixing concatenated head outputs into full dimension.",
        },
      },
      {
        term: "GQA",
        termAr: "انتباه الاستعلامات المجمعة",
        definition: {
          ar: "مجموعات رؤوس استعلام تشارك مفاتيح وقيمًا لتوفير الذاكرة.",
          en: "Query-head groups sharing keys/values to save memory.",
        },
      },
      {
        term: "MQA",
        termAr: "انتباه متعدد الاستعلامات",
        definition: {
          ar: "كل الرؤوس تشارك مفتاحًا وقيمة واحدة لأقصى توفير ذاكرة.",
          en: "All heads share one key/value for maximum memory saving.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# انتباه متعدد الرؤوس: قسّم الأبعاد على رؤوس متوازية\nimport numpy as np\nnp.random.seed(1)\n\nX = np.random.randn(4, 8)              # 4 رموز × 8 أبعاد\nheads, d_head = 2, 4                   # رأسان، كل رأس 4 أبعاد\n\ndef attention(Q, K, V):\n    s = Q @ K.T / np.sqrt(Q.shape[1])\n    e = np.exp(s - s.max(axis=1, keepdims=True))\n    return (e / e.sum(axis=1, keepdims=True)) @ V\n\nouts = []\nfor h in range(heads):\n    sl = slice(h * d_head, (h + 1) * d_head)   # شريحة هذا الرأس\n    outs.append(attention(X[:, sl], X[:, sl], X[:, sl]))\nY = np.concatenate(outs, axis=1)               # اجمع الرؤوس جنبًا لجنب\nprint("heads:", heads, "output shape:", Y.shape)',
    quiz: [
      {
        questionAr: "بعد نموذج 512 و8 رؤوس يعني بعد رأس؟",
        questionEn: "Dimension 512 with 8 heads means head dimension?",
        optionsAr: [
          "64 لأن البعد يقسم على الرؤوس",
          "8 لأن بعد الرأس يساوي عدد الرؤوس",
          "4096 لأن الأبعاد تضرب في الرؤوس",
          "512 لأن كل رأس يرى البعد كاملًا",
        ],
        optionsEn: [
          "64, dimension divided among heads",
          "8, head dimension equals head count",
          "4096, dimensions multiply by heads",
          "512, each head sees full dimension",
        ],
        answer: 0,
        explanationAr: "512 على 8 يساوي 64.",
        explanationEn: "512 over 8 equals 64.",
      },
      {
        questionAr: "وظيفة مصفوفة الإخراج بعد تجميع الرؤوس؟",
        questionEn: "Output projection's role after concatenating heads?",
        optionsAr: [
          "حذف الرؤوس الضعيفة نهائيًا من النموذج",
          "خلط مساهمات الرؤوس بوزن متعلم للطبقة التالية",
          "تحويل المخرجات إلى احتمالات رموز نهائية مهما كان عدد الرموز أو أبعاد التمثيل الداخلي",
          "تطبيق القناع السببي على الأوزان كلها",
        ],
        optionsEn: [
          "Permanently deleting weak heads from model",
          "Mixing head contributions with learned weights for next layer",
          "Converting outputs to final token probabilities whatever the token count or internal representation dimension",
          "Applying causal mask to all weights",
        ],
        answer: 1,
        explanationAr: "الدمج المتعلم يزن الرؤوس ويخلط شرائحها.",
        explanationEn: "Learned merging weights heads and mixes their slices.",
      },
      {
        questionAr: "GQA يوفر أساسًا في؟",
        questionEn: "GQA mainly saves in?",
        optionsAr: [
          "عدد رموز بيانات التدريب المسبق",
          "عدد طبقات النموذج الكلي",
          "ذاكرة المفاتيح والقيم المحفوظة",
          "حجم مفردات المقطّع المستخدم",
        ],
        optionsEn: [
          "Pretraining data token count",
          "Total model layer count",
          "Stored key/value memory",
          "Tokenizer vocabulary size used",
        ],
        answer: 2,
        explanationAr: "مشاركة المفاتيح والقيم تصغّر ذاكرة KV.",
        explanationEn: "Sharing keys/values shrinks KV memory.",
      },
      {
        questionAr: "لماذا رؤوس متعددة بدل رأس عريض؟",
        questionEn: "Why multiple heads instead of one wide head?",
        optionsAr: [
          "لأن رأسًا واحدًا لا يمكن تدريبه بالتدرج",
          "لأن GPU لا تنفذ مصفوفات عريضة أصلًا",
          "لأنها تضاعف الكلفة الحسابية فيتحسن الأداء",
          "لأنها تلتقط أنواع علاقات مختلفة بالتوازي",
        ],
        optionsEn: [
          "One head cannot be trained by gradient",
          "GPUs cannot execute wide matrices at all",
          "It multiplies compute cost so performance improves",
          "It captures different relation types in parallel",
        ],
        answer: 3,
        explanationAr: "التخصص المتوازي هو المكسب التعبيري.",
        explanationEn: "Parallel specialization is the expressive gain.",
      },
    ],
  },
  {
    slug: "residual-layernorm-mlp-block",
    titleAr:
      "المتبقي وتطبيع الطبقة والشبكة الأمامية (Residual, LayerNorm, MLP)",
    titleEn: "Residual Connections, LayerNorm, and the MLP Block",
    summaryAr:
      "الانتباه يخلط بين الرموز، لكن كل رمز يحتاج معالجة فردية عميقة وحماية من تلاشي التدرج. الوصلة المتبقية (Residual Connection) تحفظ طريقًا سريعًا للمعلومات، وتطبيع الطبقة (LayerNorm) يثبّت الأرقام، والشبكة الأمامية MLP توسّع وتضغط بلاخطية. هذه الثلاثية مع الانتباه تصنع كتلة المحوّل.",
    summaryEn:
      "Attention mixes tokens, but each token needs deep individual processing and protection from vanishing gradients. Residual connections keep an information highway, LayerNorm stabilizes numbers, and the MLP expands and compresses with nonlinearity. This trio with attention makes the transformer block.",
    duration: "80 دقيقة",
    source: "https://arxiv.org/abs/1512.03385",
    prerequisitesAr: [
      "الانتباه متعدد الرؤوس.",
      "الخلية والطبقة واللاخطية من الوحدة الأولى.",
    ],
    prerequisitesEn: [
      "Multi-head attention.",
      "Neuron, layer, nonlinearity from unit one.",
    ],
    objectivesAr: [
      "شرح الوصلة المتبقية وأثرها على التدرج والعمق.",
      "تنفيذ LayerNorm وتفسير متوسطه وتباينه.",
      "وصف MLP التوسيع والضغط ودور اللاخطية فيه.",
      "رسم كتلة محوّل كاملة بترتيب عملياتها.",
    ],
    objectivesEn: [
      "Explain residual connections and their gradient/depth effect.",
      "Implement LayerNorm and interpret its mean/variance.",
      "Describe MLP expansion/compression and nonlinearity role.",
      "Sketch a full transformer block in operation order.",
    ],
    explanationAr: [
      "شبكة عميقة بلا مساعدة تعاني تلاشي التدرج (Vanishing Gradient): إشارة التعلم تضعف عبر طبقات كثيرة فلا تتعلم الطبقات المبكرة. الوصلة المتبقية (Residual Connection) حل بسيط عبقري من شبكات ResNet: مخرج الطبقة الفرعية يضاف إلى مدخلها بدل أن يحل محله، فيتعلم كل فرع تصحيحًا صغيرًا على تيار معلومات رئيسي يتدفق بلا عائق من المدخل إلى المخرج. التدرج أيضًا يجد طريقًا سريعًا رجوعًا. لهذا تستطيع النماذج الحديثة تكديس عشرات أو مئات الكتل؛ كل كتلة تعدّل التمثيل ولا تعيد بناءه من الصفر.",
      "تطبيع الطبقة (Layer Normalization) يثبّت أرقام كل رمز على حدة: يطرح متوسط أبعاده ويقسم على انحرافها، فيصبح المتوسط صفرًا والتباين واحدًا، ثم معاملا قياس وإزاحة متعلمان يعيدان مرونة. في مثالنا متجه بعد المتبقي [1.1,1.9,3.2,3.8] يصبح بعد التطبيع [-1.32,-0.566,0.66,1.226] بمتوسط صفر. هذا يمنع انفجار الأرقام أو تلاشيها عبر الطبقات ويسرّع التدريب ويستقر. ترتيب التطبيع قبل الطبقة الفرعية (Pre-Norm) هو الشائع حديثًا لاستقراره في النماذج العميقة، مقابل ترتيب الورقة الأصلية بعدها.",
      "الشبكة الأمامية (MLP أو Feed-Forward Network) تعالج كل رمز منفردًا بلا خلط بين الرموز: طبقة خطية توسّع البعد عادة أربع مرات، لاخطية مثل ReLU أو GELU أو SwiGLU الحديثة، ثم طبقة تضغط عودة للبعد الأصلي. في مثالنا 8 إلى 32 إلى 8. التوسيع يمنح فضاء واسعًا لتركيب سمات معقدة، واللاخطية تختار أيها ينشط لهذا الرمز. يعتقد كثير من الباحثين أن MLP مخزن حقائق النموذج الرئيسي، بينما الانتباه محرك استرجاع وخلط. كتلة المحوّل إذن: تطبيع، انتباه، متبقٍّ، تطبيع، MLP، متبقٍّ، وتكرارها عشرات المرات هو النموذج.",
    ],
    explanationEn: [
      "A deep network unaided suffers vanishing gradients: learning signal weakens across many layers so early layers do not learn. The residual connection, a simple brilliant ResNet solution: sublayer output adds to its input instead of replacing it, so each branch learns a small correction on a main information stream flowing unimpeded from input to output. Gradients also find a highway back. Modern models can thus stack dozens or hundreds of blocks; each block adjusts representation rather than rebuilding it from zero.",
      "Layer normalization stabilizes each token's numbers individually: subtract its dimensions' mean, divide by their deviation, giving zero mean and unit variance, then learned scale and shift parameters restore flexibility. In our example post-residual vector [1.1,1.9,3.2,3.8] becomes [-1.32,-0.566,0.66,1.226] with zero mean after normalization. This prevents numbers exploding or vanishing across layers, speeding and stabilizing training. Normalizing before the sublayer (pre-norm) is the modern common order for deep-model stability, versus the original paper's after.",
      "The MLP (feed-forward network) processes each token individually with no cross-token mixing: a linear layer expanding dimension usually fourfold, nonlinearity like ReLU, GELU, or modern SwiGLU, then a layer compressing back to original dimension. In our example 8 to 32 to 8. Expansion gives wide space to compose complex features; nonlinearity selects which activate for this token. Many researchers believe the MLP is the model's main fact store, while attention is retrieval and mixing engine. A transformer block is thus: norm, attention, residual, norm, MLP, residual, repeated dozens of times is the model.",
    ],
    sections: [
      {
        title: {
          ar: "المتبقي والتطبيع بأرقام حقيقية",
          en: "Residual and normalization with real numbers",
        },
        paragraphs: {
          ar: [
            "الشيفرة الأولى تضيف تصحيحًا صغيرًا إلى متجه، ثم تطبّع الناتج وتطبع متوسطه صفرًا تقريبًا. لاحظ أن التطبيع لا يمحو المعلومات: ترتيب القيم وفروقها النسبية باقية، لكن مقياسها موحد. الشبكة تستطيع بمعاملي القياس والإزاحة المتعلمين استعادة أي مقياس تحتاجه، فالتطبيع لا يفرض فقرًا تمثيليًا بل يمنع انحرافًا عدديًا غير مضبوط. هذه فلسفة متكررة: قيّد الأرقام في نطاق صحي ودع المعاملات المتعلمة تقرر الباقي.",
            "تخيل بلا متبقٍّ: كل طبقة يجب أن تمرر كل المعلومات اللازمة عبر تحويلها، وأي طبقة سيئة التدريب تخنق التيار. بالمتبقي، طبقة لم تتعلم شيئًا بعد مخرجها قريب من الصفر فيمر التيار سالمًا، والتعلم يضيف تحسينات تدريجية. لهذا تبدأ الشبكات العميقة بالمتبقي قريبة من دالة الهوية ثم تتشكل. وعند تحليل نموذج مدرب، تيار المتبقي (Residual Stream) هو المسرح الذي تكتب عليه كل طبقة قراءتها وتعديلها، ومفهوم مركزي في أبحاث تفسير النماذج الحديثة.",
          ],
          en: [
            "The first code adds a small correction to a vector, then normalizes the result printing near-zero mean. Note normalization does not erase information: value ordering and relative differences remain, but scale is unified. Learned scale/shift parameters can restore any needed scale, so normalization imposes no representational poverty, only prevents uncontrolled numeric drift. A recurring philosophy: constrain numbers to a healthy range and let learned parameters decide the rest.",
            "Imagine without residual: each layer must pass all needed information through its transformation, and any poorly trained layer chokes the stream. With residual, an unlearned layer outputs near zero and the stream passes safely; learning adds gradual improvements. Deep residual networks thus start near identity function then take shape. Analyzing a trained model, the residual stream is the stage each layer reads and edits, a central concept in modern interpretability research.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# الوصلة المتبقية وتطبيع الطبقة (LayerNorm)\nimport numpy as np\n\nx = np.array([1.0, 2.0, 3.0, 4.0])\nsub = np.array([0.1, -0.1, 0.2, -0.2])     # ناتج الطبقة الفرعية\ny = x + sub                                 # المتبقي: أضف لا تستبدل\nmu, var = y.mean(), y.var()\nnormed = (y - mu) / np.sqrt(var + 1e-5)     # متوسط صفر وتباين واحد\nprint("residual:", y)\nprint("layernorm:", np.round(normed, 3), "mean:", round(normed.mean(), 6))',
          explanation: {
            ar: "بعد المتبقي [1.1,1.9,3.2,3.8] وبعد التطبيع متوسط صفر وتباين واحد؛ المعلومات باقية والمقياس موحد.",
            en: "After residual [1.1,1.9,3.2,3.8], after normalization zero mean unit variance; information remains, scale unified.",
          },
          expectedOutput:
            "residual: [1.1 1.9 3.2 3.8]\nlayernorm: [-1.32  -0.566  0.66   1.226] mean: -0.0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "كل فرع يتعلم تصحيحًا",
            en: "Each branch learns a correction",
          },
          body: {
            ar: "المتبقي يحول مهمة الطبقة من إعادة بناء التمثيل إلى تعديله؛ أسهل تعلمًا وأعمق تكديسًا.",
            en: "Residual turns a layer's job from rebuilding representation to adjusting it; easier learning, deeper stacking.",
          },
        },
      },
      {
        title: {
          ar: "MLP: توسيع ثم اختيار ثم ضغط",
          en: "MLP: expand, select, compress",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يتتبع أشكال MLP: ثلاثة رموز ببعد 8 تتوسع إلى 32 بعد ReLU ثم تضغط عودة إلى 8. التوسيع الرباعي قاعدة تاريخية من الورقة الأصلية، وبدائل SwiGLU الحديثة تستخدم بوابة تضرب فرعين فتتحكم أدق في تدفق السمات، وغالبًا بتوسيع أقل تعويضًا عن معاملات البوابة. لاحظ أن MLP يطبق على كل رمز بنفس الأوزان مستقلًا، فهو أشبه بمعالج سمات فردي، بينما الانتباه وحده يخلط الرموز. تناوب الخلط والمعالجة الفردية يعطي النموذج قدرة تركيبية: اجمع سياقًا، فكّر فيه فرديًا، اجمع مجددًا أعمق.",
            "حصة MLP من المعاملات كبيرة: مصفوفتا 4096×16384 و16384×4096 تعني نحو 134 مليون معامل في كتلة واحدة، أكثر من انتباهها غالبًا. لهذا تحسينات الكفاءة مثل مزيج الخبراء (Mixture of Experts) تستهدف MLP: خبراء متعددون ينشط منهم قلة لكل رمز، فيكبر النموذج دون كلفة حساب كاملة. سنلمح لذلك في دروس الكفاءة. الآن احفظ الإيقاع: انتباه يخلط، MLP يفكر، متبقٍّ يحفظ، تطبيع يثبّت.",
          ],
          en: [
            "The second example traces MLP shapes: three tokens dimension 8 expand to 32 after ReLU then compress back to 8. Fourfold expansion is a historical rule from the original paper; modern SwiGLU variants use a gate multiplying two branches controlling feature flow finer, often with less expansion compensating gate parameters. Note MLP applies to each token with same weights independently, a per-token feature processor, while attention alone mixes tokens. Alternating mixing and individual processing gives compositional power: gather context, think individually, gather again deeper.",
            "MLP's parameter share is large: matrices 4096x16384 and 16384x4096 mean about 134 million parameters in one block, usually more than its attention. Efficiency improvements like mixture of experts thus target MLP: many experts, few active per token, growing model without full compute cost. We will hint at this in efficiency lessons. For now keep the rhythm: attention mixes, MLP thinks, residual preserves, normalization stabilizes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# MLP يوسّع ثم يضغط: 8 إلى 32 إلى 8\nimport numpy as np\nnp.random.seed(0)\nx = np.random.randn(3, 8)\nh = np.maximum(0, x @ np.random.randn(8, 32) * 0.3)\nprint(x.shape, "->", h.shape, "->", (h @ np.random.randn(32, 8) * 0.3).shape)',
          explanation: {
            ar: "الأشكال (3,8) إلى (3,32) إلى (3,8)؛ توسيع رباعي ثم ضغط للبعد الأصلي.",
            en: "Shapes (3,8) to (3,32) to (3,8); fourfold expansion then compression to original dimension.",
          },
          expectedOutput: "(3, 8) -> (3, 32) -> (3, 8)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "إيقاع الكتلة",
            en: "The block rhythm",
          },
          body: {
            ar: "انتباه يخلط بين الرموز، MLP يعالج كل رمز وحده، والمتبقي والتطبيع يحفظان التيار مستقرًا عبر العمق.",
            en: "Attention mixes tokens, MLP processes each alone, residual and normalization keep the stream stable through depth.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "مكونات كتلة المحوّل",
          en: "Transformer block components",
        },
        headers: {
          ar: ["المكون", "يخلط الرموز؟", "وظيفته"],
          en: ["Component", "Mixes tokens?", "Role"],
        },
        rows: [
          {
            cellsAr: ["الانتباه", "نعم", "استرجاع وخلط سياقي موزون"],
            cellsEn: [
              "Attention",
              "Yes",
              "Weighted contextual retrieval and mixing",
            ],
          },
          {
            cellsAr: [
              "MLP",
              "لا، كل رمز وحده",
              "تركيب سمات وتخزين حقائق محتمل",
            ],
            cellsEn: [
              "MLP",
              "No, per token",
              "Feature composition, possible fact storage",
            ],
          },
          {
            cellsAr: ["المتبقي", "لا", "طريق سريع للمعلومات والتدرج"],
            cellsEn: ["Residual", "No", "Highway for information and gradient"],
          },
          {
            cellsAr: ["LayerNorm", "لا", "تثبيت مقياس أرقام كل رمز"],
            cellsEn: [
              "LayerNorm",
              "No",
              "Stabilizing each token's number scale",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تطبيع عبر الدفعة بدل الرمز",
          en: "Normalizing across batch instead of token",
        },
        body: {
          ar: "LayerNorm يطبّع أبعاد كل رمز مستقلًا؛ خلطه بتطبيع الدفعة BatchNorm يغير السلوك مع حجم الدفعة وطول التسلسل.",
          en: "LayerNorm normalizes each token's dimensions independently; confusing it with BatchNorm changes behavior with batch size and sequence length.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "MLP بلا لاخطية انهيار خطي",
          en: "MLP without nonlinearity is linear collapse",
        },
        body: {
          ar: "توسيع وضغط خطيان متتاليان يعادلان مصفوفة واحدة؛ اللاخطية بينهما هي روح MLP كله.",
          en: "Successive linear expand/compress equal one matrix; nonlinearity between them is MLP's whole spirit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "نفّذ LayerNorm بمعاملين",
          en: "Implement LayerNorm with parameters",
        },
        prompt: {
          ar: "اكتب دالة تطبيع بمعامل قياس gamma وإزاحة beta قابلين للتمرير، وتحقق أن gamma=1 وbeta=0 يعطيان متوسط صفر.",
          en: "Write normalization with passable scale gamma and shift beta, verify gamma=1 beta=0 gives zero mean.",
        },
        requirements: {
          ar: ["دالة تأخذ متجهًا ومعاملين.", "تحقق عددي مطبوع."],
          en: [
            "Function taking vector and two parameters.",
            "Printed numeric verification.",
          ],
        },
        hint: {
          ar: "طبّع أولًا ثم اضرب وأضف.",
          en: "Normalize first, then scale and shift.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\ndef ln(x, gamma=1.0, beta=0.0):\n    y = (x - x.mean()) / np.sqrt(x.var() + 1e-5)\n    return gamma * y + beta\nout = ln(np.array([1.1, 1.9, 3.2, 3.8]))\nprint(np.round(out, 3), round(out.mean(), 6))",
          explanation: {
            ar: "المعاملان المتعلمان يعيدان للشبكة حرية المقياس بعد فرض الاستقرار.",
            en: "Learned parameters restore scale freedom after imposing stability.",
          },
        },
      },
      {
        title: {
          ar: "عدّ معاملات MLP",
          en: "Count MLP parameters",
        },
        prompt: {
          ar: "احسب معاملات MLP ببعد 1024 وتوسيع رباعي، وقارنها بمعاملات انتباه بنفس البعد تقريبًا 4d².",
          en: "Compute MLP parameters at dimension 1024 fourfold expansion, compare with attention's roughly 4d² at same dimension.",
        },
        requirements: {
          ar: ["حساب المصفوفتين.", "نسبة MLP إلى الانتباه."],
          en: ["Compute both matrices.", "MLP-to-attention ratio."],
        },
        hint: {
          ar: "MLP مصفوفتان d×4d و4d×d.",
          en: "MLP two matrices d x 4d and 4d x d.",
        },
        solution: {
          language: "python",
          code: "d = 1024\nmlp = 2 * d * 4 * d\nattn = 4 * d * d\nprint(mlp, attn, mlp / attn)  # MLP ضعف الانتباه تقريبًا",
          explanation: {
            ar: "MLP يهيمن على معاملات الكتلة؛ لهذا تستهدفه تحسينات الخبراء والكفاءة.",
            en: "MLP dominates block parameters; hence expert and efficiency improvements target it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المتبقي طريق سريع يحفظ المعلومات والتدرج عبر العمق.",
      "LayerNorm يثبّت كل رمز متوسطًا صفرًا وتباينًا واحدًا.",
      "MLP يوسّع ويلاخطي ويضغط لكل رمز منفردًا.",
      "الكتلة: تطبيع، انتباه، متبقٍّ، تطبيع، MLP، متبقٍّ.",
    ],
    takeawaysEn: [
      "Residual is a highway preserving information and gradient through depth.",
      "LayerNorm stabilizes each token to zero mean, unit variance.",
      "MLP expands, nonlinearizes, compresses per token individually.",
      "Block: norm, attention, residual, norm, MLP, residual.",
    ],
    glossary: [
      {
        term: "Residual Connection",
        termAr: "الوصلة المتبقية",
        definition: {
          ar: "إضافة مخرج الطبقة الفرعية إلى مدخلها بدل استبداله.",
          en: "Adding sublayer output to its input instead of replacing it.",
        },
      },
      {
        term: "LayerNorm",
        termAr: "تطبيع الطبقة",
        definition: {
          ar: "توحيد متوسط أبعاد كل رمز وتباينها مع معاملين متعلمين.",
          en: "Standardizing each token's dimension mean/variance with learned parameters.",
        },
      },
      {
        term: "MLP",
        termAr: "الشبكة الأمامية",
        definition: {
          ar: "طبقتان خطيتان بينهما لاخطية تعالجان كل رمز منفردًا.",
          en: "Two linear layers with nonlinearity processing each token individually.",
        },
      },
      {
        term: "Vanishing Gradient",
        termAr: "تلاشي التدرج",
        definition: {
          ar: "ضعف إشارة التعلم عبر طبقات كثيرة فلا تتعلم المبكرة.",
          en: "Learning signal weakening across many layers so early ones stall.",
        },
      },
      {
        term: "Residual Stream",
        termAr: "تيار المتبقي",
        definition: {
          ar: "المسار الرئيسي الذي تقرأ عليه الطبقات وتكتب تعديلاتها.",
          en: "Main pathway layers read from and write adjustments to.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# الوصلة المتبقية وتطبيع الطبقة (LayerNorm)\nimport numpy as np\n\nx = np.array([1.0, 2.0, 3.0, 4.0])\nsub = np.array([0.1, -0.1, 0.2, -0.2])     # ناتج الطبقة الفرعية\ny = x + sub                                 # المتبقي: أضف لا تستبدل\nmu, var = y.mean(), y.var()\nnormed = (y - mu) / np.sqrt(var + 1e-5)     # متوسط صفر وتباين واحد\nprint("residual:", y)\nprint("layernorm:", np.round(normed, 3), "mean:", round(normed.mean(), 6))',
    quiz: [
      {
        questionAr: "الوصلة المتبقية تفعل ماذا؟",
        questionEn: "What does a residual connection do?",
        optionsAr: [
          "تضيف مخرج الفرع إلى مدخله فيتعلم تصحيحًا",
          "تحذف الطبقات الضعيفة من الشبكة تلقائيًا",
          "تطبّع أرقام كل رمز قبل الانتباه",
          "تستبدل مدخل الطبقة بمخرجها كليًا",
        ],
        optionsEn: [
          "Adds branch output to input, learning a correction",
          "Automatically deletes weak layers from network",
          "Normalizes each token before attention",
          "Wholly replaces layer input with output",
        ],
        answer: 0,
        explanationAr: "الإضافة لا الاستبدال هي جوهر المتبقي.",
        explanationEn: "Addition not replacement is residual's essence.",
      },
      {
        questionAr: "LayerNorm يطبّع عبر ماذا؟",
        questionEn: "LayerNorm normalizes across what?",
        optionsAr: [
          "كل رموز الدفعة في بعد واحد",
          "أبعاد كل رمز مستقلًا عن غيره",
          "كل طبقات النموذج دفعة واحدة مهما تغيرت البيانات أو حجم النموذج",
          "مفردات المقطّع كلها مجتمعة",
        ],
        optionsEn: [
          "All batch tokens in one dimension",
          "Each token's dimensions independently",
          "All model layers at once however the data or model size changes",
          "The whole tokenizer vocabulary together",
        ],
        answer: 1,
        explanationAr: "كل رمز يطبّع وحده عبر أبعاده.",
        explanationEn: "Each token normalizes alone across its dimensions.",
      },
      {
        questionAr: "MLP يعالج الرموز كيف؟",
        questionEn: "How does MLP process tokens?",
        optionsAr: [
          "يحذف الرموز منخفضة الاحتمال تباعًا حتى في أصغر النماذج وأبسط المهام",
          "يخلط كل رمز بجيرانه بأوزان انتباه",
          "كل رمز منفردًا بنفس الأوزان دون خلط",
          "يرتب الرموز بحسب أهميتها تنازليًا",
        ],
        optionsEn: [
          "Deletes low-probability tokens sequentially even in the smallest models and simplest tasks",
          "Mixes each token with neighbors by attention weights",
          "Each token individually, same weights, no mixing",
          "Sorts tokens by importance descending",
        ],
        answer: 2,
        explanationAr: "الخلط للانتباه والمعالجة الفردية لـMLP.",
        explanationEn: "Mixing is attention's; individual processing is MLP's.",
      },
      {
        questionAr: "توسيع MLP الرباعي ببعد 8 يعني بعدًا وسيطًا؟",
        questionEn:
          "Fourfold MLP expansion at dimension 8 means intermediate dimension?",
        optionsAr: [
          "2 بقسمة البعد على أربعة",
          "8 لأن التوسيع لا يغير الأبعاد",
          "12 بجمع البعد والتوسيع",
          "32 بضرب البعد في أربعة",
        ],
        optionsEn: [
          "2 by dividing dimension by four",
          "8 because expansion changes no dimensions",
          "12 by adding dimension and expansion",
          "32 by multiplying dimension by four",
        ],
        answer: 3,
        explanationAr: "8×4=32 ثم ضغط عودة إلى 8.",
        explanationEn: "8x4=32 then compress back to 8.",
      },
    ],
  },
  {
    slug: "encoder-decoder-architectures",
    titleAr: "المشفّر والمفكّك والمفكّك فقط (Encoder, Decoder, Decoder-Only)",
    titleEn: "Encoder, Decoder, and Decoder-Only Architectures",
    summaryAr:
      "ثلاثة ترتيبات لكتل المحوّل تصنع عائلات النماذج: مشفّر يفهم نصًا كاملًا، ومفكّك يولّد بلا رؤية مستقبل، ومشفّر-مفكّك يترجم بين تسلسلين بانتباه متقاطع. نربط كل نمط بمهامه ونفهم لماذا انتصر المفكّك فقط في النماذج اللغوية الكبيرة الحديثة.",
    summaryEn:
      "Three arrangements of transformer blocks make model families: an encoder understanding full text, a decoder generating without seeing future, and encoder-decoder translating between sequences with cross-attention. We link each pattern to its tasks and why decoder-only won in modern large language models.",
    duration: "75 دقيقة",
    source: "https://arxiv.org/abs/1706.03762",
    prerequisitesAr: [
      "كتلة المحوّل والقناع السببي.",
      "الفرق بين فهم نص وتوليد نص.",
    ],
    prerequisitesEn: [
      "Transformer block and causal mask.",
      "Difference between understanding and generating text.",
    ],
    objectivesAr: [
      "مقارنة الأنماط الثلاثة من حيث القناع والمهمة.",
      "شرح الانتباه المتقاطع (Cross-Attention) في الترجمة.",
      "تعليل هيمنة المفكّك فقط على النماذج اللغوية الكبيرة.",
      "اختيار النمط المناسب لمهمة معطاة وتبريره.",
    ],
    objectivesEn: [
      "Compare three patterns by mask and task.",
      "Explain cross-attention in translation.",
      "Justify decoder-only dominance in large language models.",
      "Choose and justify the right pattern for a given task.",
    ],
    explanationAr: [
      "المشفّر (Encoder) يكدّس كتل محوّل بانتباه غير مقنع: كل رمز يرى النص كله يمينًا ويسارًا، فينتج تمثيلات سياقية غنية للفهم. نماذج مثل BERT تاريخيًا درّبت بإخفاء رموز وتوقّعها، وتألقت في التصنيف واستخراج المعلومات والبحث الدلالي بالتضمينات. المفكّك (Decoder) يكدّس كتلًا مقنعة سببيًا: كل رمز يرى الماضي فقط، ويدرّب على توقّع التالي، فيولّد نصًا. عائلة GPT تاريخيًا من هذا النمط، والنماذج اللغوية الكبيرة الحديثة أغلبها مفكّك فقط (Decoder-Only) لأن التوليد العام مهمتها المركزية.",
      "المشفّر-المفكّك (Encoder-Decoder) يجمعهما: مشفّر يقرأ مصدرًا كاملًا كجملة إنجليزية، ومفكّك يولّد ترجمة عربية رمزًا رمزًا، وبينهما انتباه متقاطع (Cross-Attention) استعلاماته من المفكّك ومفاتيحه وقيمه من مخرجات المشفّر، فينظر المفكّك إلى المصدر كله عند كل خطوة توليد. نماذج مثل T5 تاريخيًا عممت الفكرة بتحويل كل مهمة إلى نص داخل ونص خارج. النمط ممتاز حين يوجد مصدر واضح وهدف مولّد كالترجمة والتلخيص، لكنه أعقد تدريبًا ونشرًا من مفكّك واحد يقرأ المطالبة ويكملها.",
      "لماذا انتصر المفكّك فقط؟ بساطة وعمومية: مهمة واحدة هي توقّع التالي تتعلم من أي نص خام بلا تسميات، والمطالبة نفسها تصبح مدخلًا يقرأه النموذج ثم يكمله، فتتحول الترجمة والتلخيص والإجابة إلى إكمال نص مشروط. القياس الضخم كافأ هذه البساطة. لكن الانتصار ليس مطلقًا: مهام فهم وتصنيف واسترجاع قد تخدمها مشفّرات أصغر أرخص وأدق، ونماذج التضمين للبحث الدلالي مشفّرات غالبًا. المهندس الجيد يختار النمط بحسب المهمة والكلفة لا بحسب الموضة.",
    ],
    explanationEn: [
      "An encoder stacks transformer blocks with unmasked attention: each token sees the whole text both ways, producing rich contextual representations for understanding. Models like BERT historically trained by masking tokens and predicting them, excelling at classification, information extraction, and semantic search embeddings. A decoder stacks causally masked blocks: each token sees past only, trains on next-token prediction, and generates text. The GPT family historically is this pattern, and most modern large language models are decoder-only because general generation is their central task.",
      "Encoder-decoder combines both: an encoder reads a full source like an English sentence, a decoder generates Arabic translation token by token, and between them cross-attention whose queries come from the decoder and keys/values from encoder outputs, so the decoder views the whole source at each generation step. Models like T5 historically generalized this by converting every task to text-in text-out. The pattern excels with a clear source and generated target like translation and summarization, but is more complex to train and deploy than one decoder reading a prompt and completing it.",
      "Why did decoder-only win? Simplicity and generality: one task, next-token prediction, learns from any raw text without labels, and the prompt itself becomes input the model reads then completes, turning translation, summarization, and answering into conditional text completion. Massive scaling rewarded this simplicity. But victory is not absolute: understanding, classification, and retrieval tasks may be served by smaller cheaper more accurate encoders, and semantic-search embedding models are usually encoders. A good engineer chooses pattern by task and cost, not fashion.",
    ],
    sections: [
      {
        title: {
          ar: "من يرى من؟ مصفوفات الرؤية",
          en: "Who sees whom? Visibility matrices",
        },
        paragraphs: {
          ar: [
            "الشيفرة الأولى تطبع مصفوفتي رؤية: مشفّر كلها آحاد فكل رمز يرى الكل، ومفكّك مثلثية سفلية فكل رمز يرى ماضيه فقط. هذه المصفوفة الواحدة تلخص الفرق المعماري الجوهري؛ باقي المكونات من تضمين وMLP ومتبقٍّ وتطبيع مشتركة تقريبًا. حين تقرأ ورقة نموذج جديد اسأل أولًا: ما مصفوفة الرؤية؟ ومن أين تأتي الاستعلامات والمفاتيح والقيم؟ إجابتان تصنفان النموذج في عائلته فورًا وتتنبآن بمهامه وحدوده.",
            "الانتباه المتقاطع يستحق وقفة: استعلام من المفكّك يسأل «أي جزء من المصدر أحتاج الآن؟» ومفاتيح المشفّر تعلن أجزاء المصدر، وقيمه تسلم محتواها. في الترجمة، عند توليد كلمة عربية ينظر النموذج إلى الكلمة الإنجليزية المقابلة غالبًا، وهو محاذاة (Alignment) متعلمة تشبه ما كانت أنظمة الترجمة الإحصائية تبنيه صراحة. النماذج متعددة الوسائط لاحقًا تستخدم الفكرة نفسها: استعلامات نص تنظر إلى مفاتيح صورة.",
          ],
          en: [
            "The first code prints two visibility matrices: encoder all ones, each token sees all; decoder lower-triangular, each sees past only. This one matrix summarizes the essential architectural difference; remaining components of embedding, MLP, residual, normalization are nearly shared. Reading a new model paper, ask first: what is the visibility matrix, and where do queries, keys, values come from? Two answers classify the model into its family immediately and predict tasks and limits.",
            "Cross-attention deserves a pause: a decoder query asks 'which source part do I need now?', encoder keys advertise source parts, its values deliver content. In translation, generating an Arabic word, the model usually looks at the corresponding English word, a learned alignment resembling what statistical translation built explicitly. Multimodal models later use the same idea: text queries looking at image keys.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ثلاثة أنماط: مشفّر فقط، مفكّك فقط، مشفّر-مفكّك — من يرى من؟\nimport numpy as np\n\ndef visible(pattern, n=4):\n    if pattern == "encoder":      # كل رمز يرى الكل\n        return np.ones((n, n), dtype=int)\n    if pattern == "decoder":      # كل رمز يرى الماضي فقط\n        return np.tril(np.ones((n, n), dtype=int))\n    return np.ones((n, n), dtype=int)  # cross-attention: المفكك يرى المشفر كله\n\nfor p in ["encoder", "decoder"]:\n    print(p); print(visible(p))',
          explanation: {
            ar: "مصفوفة المشفّر آحاد كاملة والمفكّك مثلثية سفلية؛ الرؤية هي الفرق الجوهري بين العائلتين.",
            en: "Encoder matrix full ones, decoder lower-triangular; visibility is the essential family difference.",
          },
          expectedOutput:
            "encoder\n[[1 1 1 1]\n [1 1 1 1]\n [1 1 1 1]\n [1 1 1 1]]\ndecoder\n[[1 0 0 0]\n [1 1 0 0]\n [1 1 1 0]\n [1 1 1 1]]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "صنّف أي نموذج بسؤالين",
            en: "Classify any model with two questions",
          },
          body: {
            ar: "ما مصفوفة الرؤية؟ ومن أين تأتي Q وK وV؟ إجابتان تكشفان العائلة والمهام والحدود.",
            en: "What is the visibility matrix? Where do Q, K, V come from? Two answers reveal family, tasks, and limits.",
          },
        },
      },
      {
        title: {
          ar: "اختيار النمط بحسب المهمة",
          en: "Choosing pattern by task",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يربط مهام بأنماط: تصنيف مشاعر لمشفّر لأنه فهم نص كامل، ومحادثة لمفكّك فقط لأنها توليد مشروط، وترجمة لمشفّر-مفكّك لوجود مصدر وهدف. لكن الحدود مرنة حديثًا: مفكّك كبير قد يصنف بالمطالبة، ومشفّر قد يولّد بطرق غير ذاتية الانحدار. الاختيار العملي يوازن الدقة والكلفة وزمن الاستجابة وحجم البيانات المسماة المتاحة. نموذج مشفّر صغير مدرب على مهمة تصنيف واحدة قد يتفوق عمليًا على نموذج لغوي ضخم في الكلفة والثبات وقابلية التدقيق.",
            "تاريخيًا تنافست العائلات ثم حسم القياس والبساطة لصالح المفكّك في التوليد العام، بينما بقيت المشفّرات حية في التضمين والاسترجاع والتصنيف. لا تقرأ هذا كنهاية تاريخ؛ معماريات بديلة كنماذج فضاء الحالة (State Space Models) تنافس في السياق الطويل والكفاءة حتى 2026. فهمك للأنماط الثلاثة يجعلك تقيم أي جديد بأسئلة ثابتة: الرؤية؟ الهدف التدريبي؟ كلفة التسلسل الطويل؟ قابلية القياس؟",
          ],
          en: [
            "The second example links tasks to patterns: sentiment classification to encoder as full-text understanding, chat to decoder-only as conditional generation, translation to encoder-decoder for source and target. But boundaries are flexible today: a large decoder can classify by prompting, an encoder can generate non-autoregressively. Practical choice balances accuracy, cost, latency, and available labeled data. A small encoder trained on one classification task may practically beat a huge language model in cost, stability, and auditability.",
            "Historically families competed, then scale and simplicity decided for decoder in general generation, while encoders stayed alive in embedding, retrieval, and classification. Do not read this as history's end; alternative architectures like state space models compete in long context and efficiency as of 2026. Understanding the three patterns lets you evaluate any newcomer with fixed questions: visibility? training objective? long-sequence cost? scalability?",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# اختيار النمط حسب المهمة\ntasks = {"تصنيف مشاعر": "encoder", "محادثة": "decoder-only", "ترجمة": "encoder-decoder"}\nfor t, p in tasks.items():\n    print(t, "->", p)',
          explanation: {
            ar: "تصنيف لمشفّر ومحادثة لمفكّك فقط وترجمة لمشفّر-مفكّك؛ المهمة تقود المعمارية.",
            en: "Classification to encoder, chat to decoder-only, translation to encoder-decoder; task drives architecture.",
          },
          expectedOutput:
            "تصنيف مشاعر -> encoder\nمحادثة -> decoder-only\nترجمة -> encoder-decoder",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "الأصغر الكافي أذكى هندسيًا",
            en: "Smallest sufficient is smarter engineering",
          },
          body: {
            ar: "نموذج صغير متخصص قد يتفوق كلفة وثباتًا على ضخم عام في مهمة ضيقة محددة جيدًا.",
            en: "A small specialized model may beat a huge general one in cost and stability on a well-defined narrow task.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "العائلات الثلاث مقارنة",
          en: "Three families compared",
        },
        headers: {
          ar: ["النمط", "الرؤية", "هدف تدريبي نموذجي", "مهام قوية"],
          en: ["Pattern", "Visibility", "Typical objective", "Strong tasks"],
        },
        rows: [
          {
            cellsAr: [
              "مشفّر",
              "كاملة بلا قناع سببي",
              "توقّع رموز مخفية",
              "تصنيف واسترجاع وتضمين",
            ],
            cellsEn: [
              "Encoder",
              "Full, no causal mask",
              "Predict masked tokens",
              "Classification, retrieval, embedding",
            ],
          },
          {
            cellsAr: [
              "مفكّك فقط",
              "ماضٍ فقط بقناع سببي",
              "توقّع الرمز التالي",
              "محادثة وتوليد عام",
            ],
            cellsEn: [
              "Decoder-only",
              "Past only, causal mask",
              "Predict next token",
              "Chat and general generation",
            ],
          },
          {
            cellsAr: [
              "مشفّر-مفكّك",
              "مصدر كامل وهدف سببي",
              "توليد هدف مشروط بمصدر",
              "ترجمة وتلخيص",
            ],
            cellsEn: [
              "Encoder-decoder",
              "Full source, causal target",
              "Generate target conditioned on source",
              "Translation and summarization",
            ],
          },
          {
            cellsAr: [
              "متعدد وسائط",
              "نص ينظر لصورة أو صوت",
              "توقّع تالٍ أو محاذاة",
              "فهم صورة ونص معًا",
            ],
            cellsEn: [
              "Multimodal",
              "Text looks at image/audio",
              "Next prediction or alignment",
              "Joint image-text understanding",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "مفكّك يرى المستقبل تسرب لا قدرة",
          en: "A decoder seeing future is leakage, not ability",
        },
        body: {
          ar: "أداء تدريبي مذهل مع قناع معطوب وهم؛ عند التوليد الحقيقي ينهار النموذج لأنه اعتمد على إجابات مسربة.",
          en: "Amazing training performance with a broken mask is illusion; at real generation the model collapses having relied on leaked answers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الأكبر العام ليس دائمًا الأنسب",
          en: "Biggest general is not always fittest",
        },
        body: {
          ar: "استخدام نموذج ضخم لتصنيف بسيط قد يكلف أضعافًا ويقل ثباتًا عن مشفّر صغير متخصص مدرب جيدًا.",
          en: "Using a huge model for simple classification may cost multiples and be less stable than a well-trained small specialized encoder.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "صنّف خمس مهام",
          en: "Classify five tasks",
        },
        prompt: {
          ar: "اختر نمطًا لكل: كشف سبام، كتابة قصة، ترجمة وثائق، بحث دلالي، تلخيص اجتماع، وبرر كل اختيار بجملة.",
          en: "Choose a pattern for each: spam detection, story writing, document translation, semantic search, meeting summarization; justify each in one sentence.",
        },
        requirements: {
          ar: ["نمط وتبرير لكل مهمة.", "ذكر بديل ممكن لواحدة منها."],
          en: [
            "Pattern and justification per task.",
            "Mention a possible alternative for one.",
          ],
        },
        hint: {
          ar: "اسأل: فهم أم توليد؟ وهل يوجد مصدر واضح؟",
          en: "Ask: understanding or generation? Is there a clear source?",
        },
        solution: {
          language: "python",
          code: "# سبام: مشفر تصنيف | قصة: مفكك فقط توليد\n# ترجمة: مشفر-مفكك أو مفكك بالمطالبة | بحث دلالي: مشفر تضمين\n# تلخيص: مشفر-مفكك أو مفكك فقط\nprint('task drives architecture')",
          explanation: {
            ar: "لا إجابة وحيدة لكل مهمة؛ التبرير بالكلفة والبيانات والثبات هو المهارة.",
            en: "No single answer per task; justifying by cost, data, and stability is the skill.",
          },
        },
      },
      {
        title: {
          ar: "انتباه متقاطع مبسط",
          en: "Miniature cross-attention",
        },
        prompt: {
          ar: "نفّذ انتباهًا استعلاماته من مصفوفة هدف 2×4 ومفاتيحه وقيمه من مصدر 3×4 واطبع شكل الأوزان والمخرج.",
          en: "Implement attention with queries from a 2x4 target matrix and keys/values from a 3x4 source; print weight and output shapes.",
        },
        requirements: {
          ar: ["أشكال صحيحة للأوزان 2×3.", "تعليل مصدر كل مصفوفة."],
          en: ["Correct 2x3 weight shape.", "Justify each matrix's source."],
        },
        hint: {
          ar: "الأوزان مواضع هدف × مواضع مصدر.",
          en: "Weights are target positions by source positions.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nnp.random.seed(0)\nQ = np.random.randn(2, 4)      # من المفكك\nK = V = np.random.randn(3, 4)  # من المشفر تبسيطًا\ns = Q @ K.T / 2\ne = np.exp(s - s.max(1, keepdims=True))\nw = e / e.sum(1, keepdims=True)\nprint(w.shape, (w @ V).shape)  # (2,3) ثم (2,4)",
          explanation: {
            ar: "كل موضع هدف يوزع انتباهه على مواضع المصدر كلها؛ هذه المحاذاة المتعلمة.",
            en: "Each target position spreads attention over all source positions; this is learned alignment.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المشفّر يرى الكل للفهم والمفكّك الماضي للتوليد.",
      "الانتباه المتقاطع يربط مفكّكًا بمصدر مشفّر كامل.",
      "المفكّك فقط انتصر ببساطة هدف التالي وعموميته.",
      "اختر النمط بالمهمة والكلفة لا بالموضة.",
    ],
    takeawaysEn: [
      "Encoder sees all for understanding; decoder past for generation.",
      "Cross-attention links a decoder to a full encoder source.",
      "Decoder-only won by next-token objective simplicity and generality.",
      "Choose pattern by task and cost, not fashion.",
    ],
    glossary: [
      {
        term: "Encoder",
        termAr: "المشفّر",
        definition: {
          ar: "مكدس كتل بانتباه كامل ينتج تمثيلات فهم لنص متاح كله.",
          en: "Stack of full-attention blocks producing understanding representations.",
        },
      },
      {
        term: "Decoder",
        termAr: "المفكّك",
        definition: {
          ar: "مكدس كتل مقنعة سببيًا يولّد رمزًا بعد رمز.",
          en: "Stack of causally masked blocks generating token after token.",
        },
      },
      {
        term: "Cross-Attention",
        termAr: "الانتباه المتقاطع",
        definition: {
          ar: "استعلامات من تسلسل ومفاتيح وقيم من تسلسل آخر.",
          en: "Queries from one sequence, keys/values from another.",
        },
      },
      {
        term: "Decoder-Only",
        termAr: "المفكّك فقط",
        definition: {
          ar: "نموذج بلا مشفّر منفصل؛ المطالبة مدخل يكمله التوليد.",
          en: "Model with no separate encoder; prompt is input generation completes.",
        },
      },
      {
        term: "Alignment",
        termAr: "المحاذاة",
        definition: {
          ar: "ربط متعلم بين أجزاء مصدر وأجزاء هدف ككلمات الترجمة.",
          en: "Learned linking between source and target parts, like translation words.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ثلاثة أنماط: مشفّر فقط، مفكّك فقط، مشفّر-مفكّك — من يرى من؟\nimport numpy as np\n\ndef visible(pattern, n=4):\n    if pattern == "encoder":      # كل رمز يرى الكل\n        return np.ones((n, n), dtype=int)\n    if pattern == "decoder":      # كل رمز يرى الماضي فقط\n        return np.tril(np.ones((n, n), dtype=int))\n    return np.ones((n, n), dtype=int)  # cross-attention: المفكك يرى المشفر كله\n\nfor p in ["encoder", "decoder"]:\n    print(p); print(visible(p))',
    quiz: [
      {
        questionAr: "المشفّر يختلف عن المفكّك أساسًا في؟",
        questionEn: "Encoder differs from decoder mainly in?",
        optionsAr: [
          "الرؤية الكاملة بلا قناع سببي",
          "غياب التضمينات من مدخله تمامًا",
          "تدريبه بلا أي بيانات نصية أصلًا",
          "استخدام MLP بدل الانتباه كليًا",
        ],
        optionsEn: [
          "Full visibility without causal mask",
          "Complete absence of embeddings at input",
          "Training with no text data at all",
          "Using MLP instead of attention entirely",
        ],
        answer: 0,
        explanationAr: "مصفوفة الرؤية هي الفرق الجوهري.",
        explanationEn: "Visibility matrix is the essential difference.",
      },
      {
        questionAr: "في الانتباه المتقاطع، المفاتيح والقيم تأتي من؟",
        questionEn: "In cross-attention, keys and values come from?",
        optionsAr: [
          "دالة الخسارة أثناء التدريب فقط",
          "مخرجات المشفّر لمصدر النص",
          "الرمز التالي الذي سيولّد لاحقًا",
          "جدول تضمين المفردات وحده",
        ],
        optionsEn: [
          "Loss function during training only",
          "Encoder outputs for source text",
          "The next token to be generated later",
          "Vocabulary embedding table alone",
        ],
        answer: 1,
        explanationAr: "الاستعلام من المفكّك والمفاتيح والقيم من المصدر المشفّر.",
        explanationEn: "Query from decoder, keys/values from encoded source.",
      },
      {
        questionAr: "لماذا هيمن المفكّك فقط على النماذج الكبيرة؟",
        questionEn: "Why did decoder-only dominate large models?",
        optionsAr: [
          "لأنه يمنع الهلوسة بنيويًا بلا ضبط",
          "لأنه لا يحتاج بيانات تدريب إطلاقًا",
          "لبساطة هدف التالي وعمومية الإكمال المشروط",
          "لأنه أسرع من أي معمارية بكل المقاييس حتى عند استخدام أطول سياق متاح للنموذج",
        ],
        optionsEn: [
          "It structurally prevents hallucination without tuning",
          "It needs no training data at all",
          "Next-token objective simplicity and conditional completion generality",
          "It is faster than every architecture by all measures even when using the model's longest available context",
        ],
        answer: 2,
        explanationAr:
          "مهمة واحدة عامة تتعلم من نص خام وتخدم مهام كثيرة بالمطالبة.",
        explanationEn:
          "One general task learns from raw text and serves many tasks by prompting.",
      },
      {
        questionAr: "بحث دلالي بالتضمينات يناسبه غالبًا؟",
        questionEn: "Semantic search by embeddings usually suits?",
        optionsAr: [
          "مفكّك يولّد نصًا طويلًا لكل استعلام",
          "قناع سببي صارم على كل الرموز",
          "بلا أي شبكة عصبية بالضرورة دائمًا",
          "مشفّر ينتج تمثيلًا واحدًا للنص",
        ],
        optionsEn: [
          "Decoder generating long text per query",
          "Strict causal mask on all tokens",
          "Necessarily no neural network always",
          "Encoder producing one representation per text",
        ],
        answer: 3,
        explanationAr: "الفهم والتمثيل مهمة مشفّر نموذجية.",
        explanationEn:
          "Understanding and representation are classic encoder tasks.",
      },
    ],
  },
  {
    slug: "build-transformer-block-project",
    titleAr: "مشروع الوحدة: بناء كتلة محوّل كاملة (Build a Transformer Block)",
    titleEn: "Unit Project: Build a Complete Transformer Block",
    summaryAr:
      "نجمع كل ما بنيناه: تطبيع وانتباه مقنع ومتبقٍّ وMLP في كتلة محوّل واحدة تعمل بـNumPy، نعدّ معاملاتها، ونختبر أشكالها وسببية قناعها آليًا. هذا مشروع الوحدة الثانية وبوابة إتقانها قبل الانتقال إلى التدريب.",
    summaryEn:
      "We assemble everything built: normalization, masked attention, residual, and MLP in one working NumPy transformer block, count its parameters, and automatically test its shapes and mask causality. This is unit two's project and mastery gate before moving to training.",
    duration: "100 دقيقة",
    source: "https://arxiv.org/abs/1706.03762",
    prerequisitesAr: [
      "دروس الوحدة الثانية كلها: انتباه وقناع ورؤوس ومتبقٍّ وتطبيع وMLP.",
      "NumPy أساسي: مصفوفات وبث أشكال.",
    ],
    prerequisitesEn: [
      "All unit two lessons: attention, mask, heads, residual, norm, MLP.",
      "Basic NumPy: matrices and shape broadcasting.",
    ],
    objectivesAr: [
      "تجميع كتلة محوّل كاملة بترتيب Pre-Norm صحيح.",
      "اختبار الشكل والسببية آليًا بصيغ assert.",
      "عدّ معاملات كتلة بأبعاد مختلفة وتقدير حجم نموذج.",
      "تشخيص أخطاء أشكال وقناع شائعة وإصلاحها.",
    ],
    objectivesEn: [
      "Assemble a complete transformer block in correct pre-norm order.",
      "Automatically test shape and causality with asserts.",
      "Count block parameters at different dimensions and estimate model size.",
      "Diagnose and fix common shape and mask bugs.",
    ],
    explanationAr: [
      "الكتلة الكاملة بترتيب Pre-Norm الحديث: مدخل X يمر بتطبيع طبقة ثم انتباه مقنع سببيًا ثم يضاف الناتج إلى X بالمتبقي، ثم تطبيع ثانٍ ثم MLP ثم يضاف إلى التيار. في شيفرتنا تبسيط تعليمي: الانتباه يستخدم X نفسه استعلامًا ومفتاحًا وقيمة دون مصفوفات إسقاط منفصلة، لكن القناع والتطبيع والمتبقي وMLP حقيقية. المخرج شكله كالمدخل (3,8) ومتوسطه -0.5466 في التشغيل الحرفي. تكديس كتل كهذه مع تضمينات ومواضع ورأس إخراج احتمالات هو نموذج لغوي كامل البنية، ينقصه التدريب فقط ليصبح ذا معنى.",
      "عدّ المعاملات يكشف أين يسكن الحجم: انتباه ببعد d فيه أربع مصفوفات d×d أي 4d²، وMLP بتوسيع رباعي فيه 8d²، فالكتلة نحو 12d². عند d=512 نحو 3.1 مليون، وعند 1024 نحو 12.6 مليون، وعند 4096 نحو 201 مليون في الكتلة الواحدة، فاثنتان وثلاثون كتلة تتجاوز ستة مليارات قبل التضمينات. هذه الحسابات السريعة مهارة مهندس النماذج اليومية: تقدير الحجم والذاكرة والكلفة من البعد والطبقات قبل أي تشغيل.",
      "الاختبار الآلي جزء من المشروع لا زينة: تحقق أن شكل المخرج يساوي المدخل، وأن تغيير رمز مستقبلي لا يغير مخرجات المواضع الماضية، وهو اختبار سببية يكشف تسرب القناع فورًا. أخطاء شائعة ستواجهها: قناع مثلثي باتجاه معكوس، تطبيع عبر محور خاطئ، نسيان متبقٍّ، أشكال بث لا تتطابق. عالجها واحدًا واحدًا باختبارات صغيرة. من يجتاز هذا المشروع بفهم يستطيع قراءة شيفرة أي نموذج مفتوح وتصنيف مكوناتها، وهي بوابة الوحدة التالية عن التدريب الذي يملأ هذه البنية بالمعرفة.",
    ],
    explanationEn: [
      "The complete block in modern pre-norm order: input X passes layer norm then causally masked attention, output added back to X by residual; then second norm, MLP, added to stream. Our code has a teaching simplification: attention uses X itself as query, key, value without separate projection matrices, but mask, norm, residual, MLP are real. Output shape matches input (3,8), mean -0.5466 in the literal run. Stacking such blocks with embeddings, positions, and a probability output head is a structurally complete language model; only training is missing to make it meaningful.",
      "Parameter counting reveals where size lives: attention at dimension d has four d×d matrices, 4d²; MLP with fourfold expansion has 8d²; block about 12d². At d=512 about 3.1 million, at 1024 about 12.6 million, at 4096 about 201 million in one block, so thirty-two blocks exceed six billion before embeddings. These quick calculations are a model engineer's daily skill: estimating size, memory, and cost from dimension and layers before any run.",
      "Automatic testing is part of the project, not decoration: verify output shape equals input, and changing a future token does not change past positions' outputs, a causality test exposing mask leakage instantly. Common bugs you will meet: triangular mask in wrong direction, normalization over wrong axis, forgotten residual, mismatched broadcast shapes. Fix them one by one with small tests. Whoever passes this project with understanding can read any open model's code and classify its components, the gate to next unit on training that fills this structure with knowledge.",
    ],
    sections: [
      {
        title: {
          ar: "الكتلة كاملة تعمل أمامك",
          en: "The complete block working before you",
        },
        paragraphs: {
          ar: [
            "اقرأ الشيفرة الأولى بترتيب التيار: دالة ln تطبّع كل صف، ودالة attn تحسب انتباهًا مقنعًا، ثم h تساوي X زائد انتباه المطبّع، ثم MLP على مطبّع h بلاخطية ReLU بين مصفوفتين، ثم y تساوي h زائد ناتج MLP. كل سطر يقابل درسًا سابقًا؛ لا مكون جديدًا هنا سوى التجميع. هذا هو سر المعماريات الناجحة: مكونات بسيطة مفهومة مرتبة بعناية، لا تعقيد غامض. جرّب حذف المتبقي ذهنيًا ولاحظ كيف يصبح التيار رهينة كل فرع.",
            "التبسيط التعليمي الوحيد غياب مصفوفات إسقاط Q وK وV ومصفوفة إخراج الرؤوس؛ إضافتها تمرينك الأول في هذا الدرس. بعد إضافتها تصبح كتلتك مطابقة بنيويًا لكتل نماذج مفتوحة حقيقية مع اختلافات تفصيلية كـRoPE وSwiGLU وGQA. لا تستصغر هذا: الفجوة بين كتلتك ونموذج بمليارات المعاملات هي الحجم والبيانات والتدريب والهندسة، لا فكرة سرية أخرى.",
          ],
          en: [
            "Read the first code in stream order: ln normalizes each row, attn computes masked attention, h equals X plus attention of normalized, then MLP on normalized h with ReLU between two matrices, y equals h plus MLP output. Every line corresponds to a previous lesson; nothing new here except assembly. That is successful architectures' secret: simple understood components carefully ordered, not mysterious complexity. Mentally delete residual and notice how the stream becomes hostage to each branch.",
            "The only teaching simplification is missing Q, K, V projection matrices and head output matrix; adding them is your first exercise in this lesson. After adding, your block structurally matches real open-model blocks with detail differences like RoPE, SwiGLU, GQA. Do not belittle this: the gap between your block and a billion-parameter model is scale, data, training, and engineering, not another secret idea.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# كتلة محوّل كاملة مصغّرة: انتباه + متبقٍّ + تطبيع + MLP\nimport numpy as np\nnp.random.seed(2)\nd = 8\nX = np.random.randn(3, d)\n\ndef ln(x):\n    return (x - x.mean(-1, keepdims=True)) / np.sqrt(x.var(-1, keepdims=True) + 1e-5)\n\ndef attn(x):\n    s = x @ x.T / np.sqrt(d)\n    s = np.where(np.triu(np.ones_like(s, bool), 1), -1e9, s)  # قناع سببي\n    e = np.exp(s - s.max(-1, keepdims=True))\n    return (e / e.sum(-1, keepdims=True)) @ x\n\nh = X + attn(ln(X))                       # فرع الانتباه مع المتبقي\nW1, W2 = np.random.randn(d, 4 * d) * 0.3, np.random.randn(4 * d, d) * 0.3\nmlp = np.maximum(0, ln(h) @ W1) @ W2      # ReLU بين طبقتين خطيتين\ny = h + mlp                               # فرع MLP مع المتبقي\nprint("in:", X.shape, "out:", y.shape, "mean:", round(float(y.mean()), 4))',
          explanation: {
            ar: "المدخل والمخرج (3,8) والمتوسط -0.5466؛ كتلة كاملة تحفظ الشكل وتعدّل التمثيل.",
            en: "Input and output (3,8), mean -0.5466; a complete block preserving shape, adjusting representation.",
          },
          expectedOutput: "in: (3, 8) out: (3, 8) mean: -0.5466",
        },
        callout: {
          kind: "note",
          title: {
            ar: "لا فكرة سرية إضافية",
            en: "No additional secret idea",
          },
          body: {
            ar: "بين كتلتك ونموذج ضخم: حجم وبيانات وتدريب وهندسة، لا مكون غامض آخر ينتظرك.",
            en: "Between your block and a huge model: scale, data, training, engineering, no other mysterious component awaiting you.",
          },
        },
      },
      {
        title: {
          ar: "عدّ المعاملات وتقدير الحجم",
          en: "Counting parameters and estimating size",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يحسب معاملات كتلة تقريبية 12d² لأبعاد 512 و1024 و4096: 3.1 و12.6 ونحو 201 مليون. لاحظ النمو التربيعي: مضاعفة البعد تربع معاملات الكتلة، فقرار البعد أخطر قرارات الحجم. نموذج 32 كتلة ببعد 4096 يقارب 6.4 مليار معامل كتل، زائد تضمينات، فيفسر اسم فئة 7 مليارات تقريبًا. ذاكرة الأوزان بدقة FP16 بايتان لكل معامل، فسبعة مليارات تعني 14 غيغابايت قبل ذاكرة KV وعبء التشغيل، حساب ستستخدمه في درس التكميم.",
            "مشروعك يكتمل بثلاثة اختبارات آلية: الشكل، السببية بتغيير رمز أخير ومراقبة ثبات مخرجات الماضي، وعدّ المعاملات مقابل صيغة 12d². وثّق نتائجك واشرح كل مكون بجملة. معايير قبول المشروع: شيفرة تعمل ببذرة ثابتة، اختبارات تنجح، شرح يربط كل سطر بمفهومه، وتقدير حجم نموذج افتراضي من اختيارك. هذه بوابة إتقان الوحدة؛ لا تنتقل للتدريب قبل اجتيازها بصدق.",
          ],
          en: [
            "The second example computes approximate block parameters 12d² for dimensions 512, 1024, 4096: 3.1, 12.6, about 201 million. Note quadratic growth: doubling dimension quadruples block parameters, so dimension is the most consequential size decision. A 32-block model at dimension 4096 approaches 6.4 billion block parameters plus embeddings, explaining the roughly 7-billion class name. Weight memory at FP16 is two bytes per parameter, so seven billion means 14 gigabytes before KV memory and runtime overhead, a calculation you will use in the quantization lesson.",
            "Your project completes with three automatic tests: shape, causality by changing a last token and watching past outputs stay fixed, and parameter count against 12d² formula. Document results and explain each component in a sentence. Project acceptance criteria: code runs with fixed seed, tests pass, explanation links each line to its concept, and a size estimate for a hypothetical model of your choice. This is the unit mastery gate; do not move to training before honestly passing it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# عدّ معاملات كتلة واحدة: انتباه 4d² وMLP 8d² تقريبًا\nfor d in [512, 1024, 4096]:\n    print("d =", d, "params per block ~", f"{12 * d * d / 1e6:.1f}M")',
          explanation: {
            ar: "معاملات الكتلة 3.1M و12.6M ونحو 201M للأبعاد الثلاثة؛ النمو تربيعي في البعد.",
            en: "Block parameters 3.1M, 12.6M, about 201M for three dimensions; growth quadratic in dimension.",
          },
          expectedOutput:
            "d = 512 params per block ~ 3.1M\nd = 1024 params per block ~ 12.6M\nd = 4096 params per block ~ 201.3M",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "اختبر السببية دائمًا",
            en: "Always test causality",
          },
          body: {
            ar: "غيّر آخر رمز وتحقق أن مخرجات المواضع السابقة لم تتغير؛ اختبار واحد يكشف تسرب المستقبل كله.",
            en: "Change the last token and verify earlier positions' outputs unchanged; one test exposes all future leakage.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "معايير قبول مشروع الكتلة",
          en: "Block project acceptance criteria",
        },
        headers: {
          ar: ["المعيار", "الدليل المطلوب", "وزنه"],
          en: ["Criterion", "Required evidence", "Weight"],
        },
        rows: [
          {
            cellsAr: [
              "بنية صحيحة",
              "تطبيع وانتباه مقنع ومتبقٍّ وMLP بترتيب سليم",
              "30%",
            ],
            cellsEn: [
              "Correct structure",
              "Norm, masked attention, residual, MLP in sound order",
              "30%",
            ],
          },
          {
            cellsAr: ["اختبارات آلية", "شكل وسببية تنجح بصيغ assert", "25%"],
            cellsEn: [
              "Automatic tests",
              "Shape and causality pass with asserts",
              "25%",
            ],
          },
          {
            cellsAr: ["عدّ معاملات", "حساب مقابل 12d² وتقدير حجم نموذج", "20%"],
            cellsEn: [
              "Parameter count",
              "Calculation vs 12d² and model size estimate",
              "20%",
            ],
          },
          {
            cellsAr: ["شرح مفاهيمي", "جملة لكل مكون تربطه بوظيفته", "25%"],
            cellsEn: [
              "Conceptual explanation",
              "One sentence per component linking function",
              "25%",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قناع معكوس الاتجاه",
          en: "Reversed-direction mask",
        },
        body: {
          ar: "مثلث علوي وسفلي يتبادلان بسهولة في الشيفرة؛ اختبار السببية وحده يكشف الخطأ بثقة فلا تثق بالعين.",
          en: "Upper and lower triangles swap easily in code; causality test alone exposes the error confidently, do not trust the eye.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تطبيع عبر محور خاطئ",
          en: "Normalizing over wrong axis",
        },
        body: {
          ar: "LayerNorm عبر أبعاد كل رمز لا عبر الرموز؛ محور خاطئ يسرّب معلومات بين المواضع ويكسر السببية خفية.",
          en: "LayerNorm over each token's dimensions, not across tokens; wrong axis leaks information between positions and secretly breaks causality.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أضف إسقاطات QKV",
          en: "Add QKV projections",
        },
        prompt: {
          ar: "وسّع كتلة الدرس بمصفوفات Wq وWk وWv ومصفوفة إخراج Wo، وتحقق أن الشكل محفوظ وأن عدّ المعاملات يقارب 12d².",
          en: "Extend the lesson block with Wq, Wk, Wv, and output Wo matrices; verify shape preserved and parameter count near 12d².",
        },
        requirements: {
          ar: ["أربع مصفوفات انتباه d×d.", "اختبار شكل وسببية بعد التوسيع."],
          en: [
            "Four d×d attention matrices.",
            "Shape and causality test after extension.",
          ],
        },
        hint: {
          ar: "Q=X@Wq وهكذا، والمخرج يضرب في Wo.",
          en: "Q=X@Wq etc., output times Wo.",
        },
        solution: {
          language: "python",
          code: "import numpy as np\nnp.random.seed(0)\nd = 8\nWq, Wk, Wv, Wo = [np.random.randn(d, d) * 0.3 for _ in range(4)]\nprint('attention params:', 4 * d * d, '| block approx:', 12 * d * d)",
          explanation: {
            ar: "بإضافة الإسقاطات اكتملت الكتلة بنيويًا؛ الباقي رؤوس متعددة وتفاصيل حديثة.",
            en: "With projections added the block is structurally complete; remaining is multi-head and modern details.",
          },
        },
      },
      {
        title: {
          ar: "اختبار سببية آلي",
          en: "Automatic causality test",
        },
        prompt: {
          ar: "اكتب اختبارًا يغير آخر رمز في مدخل كتلة الدرس ويتحقق أن مخرجات المواضع السابقة ثابتة ضمن تسامح عددي.",
          en: "Write a test changing the last token in the lesson block's input and verifying earlier positions' outputs fixed within numeric tolerance.",
        },
        requirements: {
          ar: ["استخدام assert مع np.allclose.", "طباعة نجاح الاختبار."],
          en: ["Use assert with np.allclose.", "Print test success."],
        },
        hint: {
          ar: "قارن المخرجات قبل التغيير وبعده للصفوف الأولى.",
          en: "Compare outputs before/after change for first rows.",
        },
        solution: {
          language: "python",
          code: "# شغّل كتلة الدرس على X ثم على X معدّل آخر صف\n# assert np.allclose(y1[:-1], y2[:-1], atol=1e-6)\nprint('causality test pattern ready')",
          explanation: {
            ar: "ثبات الماضي عند تغيير المستقبل هو تعريف السببية عمليًا واختبارها الذهبي.",
            en: "Past stability under future change is causality's practical definition and golden test.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الكتلة: تطبيع، انتباه مقنع، متبقٍّ، تطبيع، MLP، متبقٍّ.",
      "معاملات الكتلة نحو 12d² وتنمو تربيعيًا مع البعد.",
      "اختبارا الشكل والسببية بوابة قبول أي تنفيذ.",
      "بين كتلتك ونموذج ضخم حجم وبيانات وتدريب لا سر آخر.",
    ],
    takeawaysEn: [
      "Block: norm, masked attention, residual, norm, MLP, residual.",
      "Block parameters about 12d², growing quadratically with dimension.",
      "Shape and causality tests gate any implementation's acceptance.",
      "Between your block and a huge model: scale, data, training, no other secret.",
    ],
    glossary: [
      {
        term: "Transformer Block",
        termAr: "كتلة المحوّل",
        definition: {
          ar: "وحدة متكررة فيها انتباه وMLP ومتبقٍّ وتطبيع بترتيب ثابت.",
          en: "Repeated unit with attention, MLP, residual, normalization in fixed order.",
        },
      },
      {
        term: "Pre-Norm",
        termAr: "التطبيع القبلي",
        definition: {
          ar: "تطبيع الطبقة قبل الفرع الفرعي لاستقرار النماذج العميقة.",
          en: "Layer normalization before sublayer for deep-model stability.",
        },
      },
      {
        term: "Causality Test",
        termAr: "اختبار السببية",
        definition: {
          ar: "تغيير رمز مستقبلي والتحقق من ثبات مخرجات الماضي.",
          en: "Changing a future token and verifying past outputs stay fixed.",
        },
      },
      {
        term: "Parameter Count",
        termAr: "عدد المعاملات",
        definition: {
          ar: "مجموع الأوزان المتعلمة؛ يحدد الحجم والذاكرة تقريبًا.",
          en: "Total learned weights; roughly determines size and memory.",
        },
      },
      {
        term: "FP16",
        termAr: "الدقة النصفية",
        definition: {
          ar: "تمثيل عددي ببايتين لكل معامل شائع في نشر النماذج.",
          en: "Two-byte-per-parameter numeric format common in model deployment.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# كتلة محوّل كاملة مصغّرة: انتباه + متبقٍّ + تطبيع + MLP\nimport numpy as np\nnp.random.seed(2)\nd = 8\nX = np.random.randn(3, d)\n\ndef ln(x):\n    return (x - x.mean(-1, keepdims=True)) / np.sqrt(x.var(-1, keepdims=True) + 1e-5)\n\ndef attn(x):\n    s = x @ x.T / np.sqrt(d)\n    s = np.where(np.triu(np.ones_like(s, bool), 1), -1e9, s)  # قناع سببي\n    e = np.exp(s - s.max(-1, keepdims=True))\n    return (e / e.sum(-1, keepdims=True)) @ x\n\nh = X + attn(ln(X))                       # فرع الانتباه مع المتبقي\nW1, W2 = np.random.randn(d, 4 * d) * 0.3, np.random.randn(4 * d, d) * 0.3\nmlp = np.maximum(0, ln(h) @ W1) @ W2      # ReLU بين طبقتين خطيتين\ny = h + mlp                               # فرع MLP مع المتبقي\nprint("in:", X.shape, "out:", y.shape, "mean:", round(float(y.mean()), 4))',
    quiz: [
      {
        questionAr: "ترتيب Pre-Norm الصحيح لفرع الانتباه؟",
        questionEn: "Correct pre-norm order for attention branch?",
        optionsAr: [
          "تطبيع ثم انتباه مقنع ثم إضافة للمتبقي",
          "متبقٍّ ثم حذف التطبيع ثم MLP مباشرة",
          "MLP ثم انتباه ثم تطبيع أخير فقط",
          "انتباه ثم تطبيع ثم حذف المتبقي",
        ],
        optionsEn: [
          "Norm, masked attention, add to residual",
          "Residual, delete norm, MLP directly",
          "MLP, attention, final norm only",
          "Attention, norm, delete residual",
        ],
        answer: 0,
        explanationAr: "تطبيع قبلي ثم فرع ثم إضافة للتيار.",
        explanationEn: "Pre-norm, branch, add to stream.",
      },
      {
        questionAr: "معاملات كتلة ببعد 1024 تقارب؟",
        questionEn: "Block parameters at dimension 1024 about?",
        optionsAr: [
          "1.2 مليون لأنها 12 في البعد",
          "12.6 مليون لأنها نحو 12d²",
          "1024 معاملًا بعدد الأبعاد فقط",
          "مليار معامل لأن النمو أسي دائمًا",
        ],
        optionsEn: [
          "1.2 million, 12 times dimension",
          "12.6 million, about 12d²",
          "1024 parameters, dimension count only",
          "A billion, growth always exponential",
        ],
        answer: 1,
        explanationAr: "12×1024² يساوي نحو 12.6 مليون.",
        explanationEn: "12x1024² is about 12.6 million.",
      },
      {
        questionAr: "اختبار السببية يتحقق من؟",
        questionEn: "Causality test verifies?",
        optionsAr: [
          "غياب أي معاملات متعلمة في الكتلة حتى لو تغيرت المعمارية أو طريقة الضبط المتبعة",
          "سرعة الكتلة على وحدة GPU",
          "ثبات مخرجات الماضي عند تغيير المستقبل",
          "تساوي كل أوزان الانتباه عدديًا",
        ],
        optionsEn: [
          "Absence of any learned parameters in block even if architecture or tuning method changes",
          "Block speed on GPU",
          "Past outputs fixed when future changes",
          "All attention weights numerically equal",
        ],
        answer: 2,
        explanationAr: "المستقبل لا يؤثر في الماضي تعريف السببية.",
        explanationEn: "Future not affecting past defines causality.",
      },
      {
        questionAr: "أكبر حصة معاملات في الكتلة غالبًا؟",
        questionEn: "Largest parameter share in a block usually?",
        optionsAr: [
          "بصمات الموضع الجيبية الثابتة",
          "القناع السببي المثلثي وحده",
          "معاملا LayerNorm الصغيران",
          "MLP بمصفوفتي التوسيع والضغط",
        ],
        optionsEn: [
          "Fixed sinusoidal position fingerprints",
          "Triangular causal mask alone",
          "LayerNorm's two small parameters",
          "MLP expansion/compression matrices",
        ],
        answer: 3,
        explanationAr: "MLP نحو 8d² مقابل انتباه 4d².",
        explanationEn: "MLP about 8d² versus attention 4d².",
      },
    ],
  },
];
