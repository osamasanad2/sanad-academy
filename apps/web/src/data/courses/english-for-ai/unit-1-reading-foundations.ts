import type { CourseLesson } from "@/data/course-types";

export const englishForAiUnit1Lessons: CourseLesson[] = [
  {
    slug: "english-for-ai-roadmap-first-abstract",
    titleAr:
      "الإنجليزية للذكاء الاصطناعي من الصفر (English for AI): خريطتك وأول ملخص بحثي",
    titleEn:
      "English for AI from Zero: Your Roadmap and First Research Abstract",
    summaryAr:
      "برنامج مكثف يأخذك من إنجليزية المدرسة الأساسية إلى قراءة التوثيق والأوراق البحثية وكتابة البرومبتات والمقابلات في الذكاء الاصطناعي. في هذا الدرس الأول تفهم خريطة الطريق، وتتعلم تشريح الجملة الإنجليزية، وتقرأ أول ملخص بحثي (Abstract) حقيقي خطوة بخطوة.",
    summaryEn:
      "An intensive program taking you from basic school English to reading documentation and research papers, writing prompts, and interviewing in AI. In this first lesson you learn the roadmap, dissect the English sentence, and read your first real research abstract step by step.",
    duration: "60 دقيقة",
    source: "https://arxiv.org/abs/1706.03762",
    prerequisitesAr: [
      "إنجليزية مدرسية أساسية فقط: حروف وكلمات بسيطة وجمل قصيرة.",
      "لا تحتاج أي خبرة في الذكاء الاصطناعي؛ كل مصطلح يُشرح بالعربية عند أول ظهوره.",
    ],
    prerequisitesEn: [
      "Basic school English only: letters, simple words, short sentences.",
      "No AI experience needed; every term is explained in Arabic at first use.",
    ],
    objectivesAr: [
      "شرح لماذا الإنجليزية بوابة الذكاء الاصطناعي: التوثيق والأوراق والمجتمع.",
      "تشريح أي جملة إنجليزية إلى فاعل وفعل ومفعول به.",
      "قراءة ملخص بحثي قصير واستخراج المشكلة والطريقة والنتيجة.",
      "بناء خطة مذاكرة يومية واقعية من 25 دقيقة.",
    ],
    objectivesEn: [
      "Explain why English is the gateway to AI: docs, papers, community.",
      "Dissect any English sentence into subject, verb, and object.",
      "Read a short research abstract and extract problem, method, result.",
      "Build a realistic 25-minute daily study plan.",
    ],
    explanationAr: [
      "لماذا تتعلم الإنجليزية للذكاء الاصطناعي تحديدًا؟ لأن أحدث الأبحاث تُنشر بالإنجليزية أولًا، وتوثيق المكتبات (Documentation: الشرح الرسمي لاستخدام أداة) يُكتب بالإنجليزية، ورسائل الأخطاء (Error Messages) تظهر بالإنجليزية، والمقابلات في الشركات العالمية تُجرى بالإنجليزية. من ينتظر الترجمة العربية يصل متأخرًا دائمًا بخطوة. الخبر الجيد: إنجليزية الذكاء الاصطناعي أضيق بكثير من الإنجليزية العامة؛ بضع مئات من المصطلحات المتكررة وأنماط جمل ثابتة تغطي معظم ما ستواجهه.",
      "نبدأ من الصفر المطلق: الجملة الإنجليزية البسيطة ترتيبها فاعل ثم فعل ثم مفعول به، مثل «The model predicts the price» أي «النموذج يتنبأ بالسعر». كلمة Model تعني نموذجًا: برنامج تعلّم من البيانات. وكلمة Predict تعني يتنبأ. إذا عرفت أين الفاعل وأين الفعل في كل جملة، صارت الجمل الطويلة المخيفة مجرد جمل قصيرة متصلة بأدوات ربط مثل because (لأن) وhowever (لكن/مع ذلك) وtherefore (لذلك).",
      "هدف هذا البرنامج المكثف عملي بالكامل: في الوحدة الأولى تقرأ (مفردات، توثيق، أخطاء، أوراق، رموز رياضية)، وفي الثانية تكتب وتستمع (برومبتات، GitHub، بريد، محاضرات، بطاقات)، وفي الثالثة تتكلم وتُقيَّم (عرض مشروع، مقابلات، README، مشروع ختامي). كل درس فيه نصوص إنجليزية حقيقية الشكل مع شرح عربي، وجدول مفردات، وأخطاء شائعة عند المتعلم العربي، وتمارين بحلول، واختبار قصير.",
    ],
    explanationEn: [
      "Why learn English specifically for AI? Because the newest research is published in English first, library documentation is written in English, error messages appear in English, and interviews at global companies run in English. Whoever waits for an Arabic translation always arrives one step late. The good news: AI English is far narrower than general English; a few hundred recurring terms and fixed sentence patterns cover most of what you will face.",
      "We start from absolute zero: the simple English sentence is subject, then verb, then object — 'The model predicts the price'. A model is a program that learned from data; predict means to foretell. If you know where the subject and verb are in every sentence, long scary sentences become short sentences joined by connectors like because, however, and therefore.",
      "This intensive program is fully practical: unit one is reading (vocabulary, docs, errors, papers, math notation), unit two is writing and listening (prompts, GitHub, email, talks, flashcards), unit three is speaking and assessment (project presentation, interviews, README, capstone). Every lesson has realistic English texts with Arabic explanation, a vocabulary table, common Arab-learner errors, exercises with solutions, and a short quiz.",
    ],
    sections: [
      {
        title: {
          ar: "أول جمل إنجليزية: من البسيط إلى الحقيقي",
          en: "First English sentences: simple to real",
        },
        paragraphs: {
          ar: [
            "ثلاث جمل قصيرة تحمل هيكل معظم جمل الذكاء الاصطناعي. الأولى: النموذج (فاعل) يتعلم (فعل) من البيانات. الثانية: يتنبأ بسعر منزل. الثالثة تبدأ بـHowever أي «لكن»، فتتوقع عكس ما قبلها: البيانات صغيرة لذلك النتائج ضعيفة. كلمة so هنا تعني «لذلك». لاحظ أن كل جملة قصيرة وواضحة؛ الأوراق البحثية تجمع جملًا كهذه بأدوات ربط.",
            "طريقة القراءة هنا ثابتة في كل البرنامج: أولًا اقرأ النص الإنجليزي كاملًا دون قاموس وحاول التقاط الفكرة العامة، ثم أعد قراءته جملة جملة وابحث عن الفاعل (Subject: من فعل؟) والفعل (Verb: ماذا فعل؟) والمفعول به (Object: على ماذا وقع الفعل؟). أخيرًا ترجم فقط الكلمات التي تمنع الفهم، لا كل كلمة. هذه الطريقة أسرع من الترجمة الحرفية وتبني فهمًا حقيقيًا يبقى معك.",
          ],
          en: [
            "Three short sentences carry the structure of most AI sentences. First: the model (subject) learns (verb) from data. Second: it predicts a house price. Third starts with However, so expect a contrast: data is small, so results are weak. Notice each sentence is short and clear; papers join sentences like these with connectors.",
            "Our reading method stays constant across the program: first read the whole English text without a dictionary and catch the general idea, then reread sentence by sentence finding the subject (who?), the verb (did what?), and the object (to what?). Finally, look up only the words that block understanding, not every word. This is faster than word-by-word translation and builds real, lasting comprehension.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "The model learns from data.\nIt predicts the price of a house.\nHowever, the data is small, so the results are weak.",
          explanation: {
            ar: "اقرأ هذا النص بصوت مرتفع مرة، ثم غطِّ الشرح العربي وحاول أن تقول معناه بالعربية من ذاكرتك. إن نجحت في الفكرة العامة فأنت على الطريق الصحيح حتى لو فاتتك كلمة أو كلمتان.",
            en: "Read this text aloud once, then cover the Arabic explanation and say its meaning in Arabic from memory. If you got the general idea, you are on the right track even if you missed a word or two.",
          },
        },
      },
      {
        title: {
          ar: "ملخص بحثي قصير: المشكلة والطريقة والنتيجة",
          en: "A mini abstract: problem, method, result",
        },
        paragraphs: {
          ar: [
            "هذا ملخص بحثي قصير من ثلاث جمل يمثل هيكل كل ملخص حقيقي. الجملة الأولى الطريقة: «نقترح طريقة جديدة لتصنيف الصور»، وكلمة propose تعني نقترح. الثانية النتيجة برقم: «يحقق نموذجنا دقة 95%»، وكلمة accuracy تعني الدقة. الثالثة المقارنة: «يتفوق على الطرق السابقة بنسبة 2%»، وكلمة outperform تعني يتفوق على. إذا التقطت هذه الجمل الثلاث في أي ملخص فقد فهمت الورقة بنسبة كبيرة.",
            "جدول المفردات التالي هو قلب الدرس: كل مصطلح إنجليزي مع معناه العربي ومثال إنجليزي قصير. لا تحفظ الجدول دفعة واحدة؛ اقرأ كل مصطلح داخل مثاله، ثم اصنع جملة من عندك عن مشروعك أو دراستك. الكلمة التي تستخدمها في جملة من صنعك تثبت في الذاكرة أضعاف الكلمة التي تقرؤها فقط.",
          ],
          en: [
            "This three-sentence mini abstract mirrors every real abstract. Sentence one is the method: 'We propose a new method for image classification.' Sentence two is the result with a number: 95% accuracy. Sentence three is the comparison: it outperforms previous methods by 2%. Catch these three sentences in any abstract and you have understood most of the paper.",
            "The vocabulary table below is the heart of the lesson: each English term with its Arabic meaning and a short English example. Do not memorize the table at once; read each term inside its example, then make your own sentence about your project or studies. A word you use in your own sentence sticks far better than one you only read.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "We propose a new method for image classification.\nOur model achieves 95% accuracy on the test set.\nIt outperforms previous methods by 2%.",
          explanation: {
            ar: "لاحظ المصطلحات الجديدة داخل هذا النص وحاول تخمين معناها من السياق قبل النظر إلى الجدول. التخمين من السياق مهارة أساسية عند قراءة التوثيق والأوراق البحثية.",
            en: "Notice the new terms inside this text and guess their meaning from context before looking at the table. Guessing from context is a core skill when reading documentation and research papers.",
          },
        },
        table: {
          title: {
            ar: "جدول مفردات الدرس (Vocabulary)",
            en: "Lesson vocabulary table",
          },
          headers: {
            ar: ["المصطلح الإنجليزي", "المعنى بالعربية", "مثال إنجليزي"],
            en: ["English term", "Meaning in English", "English example"],
          },
          rows: [
            {
              cellsAr: ["model", "نموذج", "The model predicts house prices."],
              cellsEn: [
                "model",
                "A program that learned patterns from data to predict or classify.",
                "The model predicts house prices.",
              ],
            },
            {
              cellsAr: [
                "data",
                "بيانات",
                "We need more data to train the model.",
              ],
              cellsEn: [
                "data",
                "Raw information such as numbers, text, and images a model learns from.",
                "We need more data to train the model.",
              ],
            },
            {
              cellsAr: [
                "abstract",
                "ملخص بحثي",
                "Read the abstract before the full paper.",
              ],
              cellsEn: [
                "abstract",
                "A short paragraph at a paper's start summarizing problem, method, and result.",
                "Read the abstract before the full paper.",
              ],
            },
            {
              cellsAr: [
                "documentation",
                "توثيق",
                "Check the documentation for examples.",
              ],
              cellsEn: [
                "documentation",
                "The official guide for using a library or tool, shortened to docs.",
                "Check the documentation for examples.",
              ],
            },
            {
              cellsAr: [
                "however",
                "لكن / مع ذلك",
                "The model is fast. However, it is not accurate.",
              ],
              cellsEn: [
                "however",
                "A connector meaning what follows partly contrasts with what came before.",
                "The model is fast. However, it is not accurate.",
              ],
            },
            {
              cellsAr: [
                "therefore",
                "لذلك",
                "Data was small; therefore, results were weak.",
              ],
              cellsEn: [
                "therefore",
                "A connector meaning what follows is a result of what came before.",
                "Data was small; therefore, results were weak.",
              ],
            },
            {
              cellsAr: ["improve", "يُحسّن", "We improve accuracy by 3 percent."],
              cellsEn: [
                "improve",
                "To make something better; one of the most frequent paper verbs.",
                "We improve accuracy by 3 percent.",
              ],
            },
            {
              cellsAr: [
                "result",
                "نتيجة",
                "The results show a clear improvement.",
              ],
              cellsEn: [
                "result",
                "What an experiment reached, in numbers or conclusions.",
                "The results show a clear improvement.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ملخص أقرب للحقيقة: ورقة المحوّلات",
          en: "Closer to reality: the Transformer paper",
        },
        paragraphs: {
          ar: [
            "هاتان الجملتان من ملخص ورقة «Attention Is All You Need» الشهيرة عام 2017. لا تخف من الكلمات الصعبة: الجملة الأولى تقول إن النماذج السائدة معقدة، والثانية تقول «نقترح بنية جديدة بسيطة اسمها Transformer تعتمد فقط على آليات الانتباه». كلمة solely تعني «فقط»، وarchitecture تعني بنية/معمارية. لاحظ أنك فهمت الفكرة رغم كلمات مثل transduction التي لا تحتاجها الآن؛ هذه هي مهارة القراءة الحقيقية: الفكرة أولًا، والتفاصيل لاحقًا.",
            "أنماط جمل جاهزة للاستخدام الفوري: «We propose a new method for ...» وتعني نقترح طريقة جديدة لـ...، مثال: We propose a new method for text classification.؛ «Our model achieves X% accuracy» وتعني يحقق نموذجنا دقة X%، مثال: Our model achieves 92% accuracy.؛ «However, ...» وتعني لكن / مع ذلك...، مثال: However, training is slow.. انسخ النمط وغيّر الكلمات المتغيرة فقط؛ هكذا يتكلم المحترفون: قوالب ثابتة تملؤها بمحتوى جديد.",
          ],
          en: [
            "These two sentences are from the famous 2017 'Attention Is All You Need' abstract. Do not fear hard words: sentence one says dominant models are complex; sentence two says 'We propose a new simple architecture, the Transformer, based solely on attention.' You understood the idea despite words like transduction that you do not need now; that is real reading skill: idea first, details later.",
            "Ready-to-use sentence patterns: 'We propose a new method for ...' — for example: We propose a new method for text classification.; 'Our model achieves X% accuracy' — for example: Our model achieves 92% accuracy.; 'However, ...' — for example: However, training is slow.. Copy the pattern and change only the variable words; this is how professionals speak: fixed frames filled with new content.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms.",
          explanation: {
            ar: "هذا النص الثالث أصعب قليلًا عمدًا: إنه يشبه ما ستواجهه فعلًا في العمل والبحث. لا بأس أن تفهم 70% منه الآن؛ النسبة ترتفع مع كل درس.",
            en: "This third text is deliberately a little harder: it resembles what you will actually face at work and in research. Understanding 70% of it now is fine; the percentage rises with every lesson.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة عملية",
            en: "Practical tip",
          },
          body: {
            ar: "خصّص 25 دقيقة يوميًا: 10 قراءة نص إنجليزي، 10 بطاقات مفردات، 5 كتابة جمل من عندك. الاستمرارية اليومية القصيرة تهزم جلسات طويلة متقطعة.",
            en: "Set aside 25 minutes daily: 10 reading English text, 10 vocabulary flashcards, 5 writing your own sentences. Short daily consistency beats long occasional sessions.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: ماذا تقرأ أولًا في أي ورقة؟",
          en: "Decision: what to read first in any paper?",
        },
        headers: {
          ar: ["الموقف", "الاختيار الصحيح", "لماذا"],
          en: ["Situation", "Right choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "تريد معرفة هل الورقة تهمك",
              "Title + Abstract",
              "العنوان والملخص يكشفان المشكلة والنتيجة في دقيقتين",
            ],
            cellsEn: [
              "Deciding if a paper matters to you",
              "Title + Abstract",
              "Title and abstract reveal problem and result in two minutes",
            ],
          },
          {
            cellsAr: [
              "فهمت الملخص وتريد الطريقة",
              "Introduction + Figures",
              "المقدمة والرسوم تشرح الفكرة قبل المعادلات",
            ],
            cellsEn: [
              "You understood the abstract, want the method",
              "Introduction + Figures",
              "Introduction and figures explain the idea before equations",
            ],
          },
          {
            cellsAr: [
              "تريد إعادة تنفيذ التجربة",
              "Experiments + Code",
              "قسم التجارب والكود فيهما الأرقام والإعدادات",
            ],
            cellsEn: [
              "You want to reproduce the experiment",
              "Experiments + Code",
              "Experiments and code hold numbers and settings",
            ],
          },
          {
            cellsAr: [
              "كلمة صعبة واحدة توقفك",
              "Context first",
              "خمّن من السياق ثم تحقق بالقاموس إن لزم",
            ],
            cellsEn: [
              "One hard word blocks you",
              "Context first",
              "Guess from context, then verify with a dictionary if needed",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترجمة كل كلمة قبل فهم الجملة",
          en: "Mistake: translating every word before the sentence",
        },
        body: {
          ar: "الترجمة الحرفية كلمة كلمة تجعلك تنسى بداية الجملة قبل نهايتها. اقرأ الجملة كاملة، حدد الفاعل والفعل، ثم ترجم ما يمنع الفهم فقط.",
          en: "Word-by-word translation makes you forget the sentence start before its end. Read the whole sentence, find subject and verb, then translate only what blocks meaning.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخوف من الكلمات الطويلة",
          en: "Mistake: fearing long words",
        },
        body: {
          ar: "كلمات مثل classification تعني ببساطة «تصنيف». الكلمات الطويلة في الذكاء الاصطناعي غالبًا مصطلحات محددة تتكرر كثيرًا، فتعلّمها مرة واحدة يخدمك في كل ورقة.",
          en: "Words like classification simply mean sorting into classes. Long AI words are usually specific terms that repeat often, so learning one serves you in every paper.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: انتظار الإتقان قبل البدء",
          en: "Mistake: waiting for perfection before starting",
        },
        body: {
          ar: "لن تصل إلى إنجليزية كاملة ثم تبدأ الذكاء الاصطناعي؛ الطريق الصحيح أن تتعلمهما معًا: كل درس ذكاء اصطناعي يعلّمك إنجليزية، وكل نص إنجليزي يعلّمك ذكاءً اصطناعيًا.",
          en: "You will not reach perfect English and then start AI; the right path is learning both together: every AI lesson teaches English, and every English text teaches AI.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شريح الجمل",
          en: "Exercise: dissect the sentences",
        },
        prompt: {
          ar: "حدد الفاعل والفعل والمفعول به في: The model improves accuracy. / We train the model on new data.",
          en: "Find subject, verb, and object in: The model improves accuracy. / We train the model on new data.",
        },
        requirements: {
          ar: [
            "اكتب إجابتك بالإنجليزية أولًا ثم اشرح بالعربية إن احتجت.",
            "استخدم مصطلحين على الأقل من مفردات الدرس.",
          ],
          en: [
            "Write your answer in English first, then explain in Arabic if needed.",
            "Use at least two terms from the lesson vocabulary.",
          ],
        },
        hint: {
          ar: "ابدأ بأسهل جملة تعرفها ثم أضف التفاصيل؛ لا تنتظر الجملة الكاملة.",
          en: "Start with the easiest sentence you know, then add details; do not wait for the perfect sentence.",
        },
        solution: {
          language: "text",
          code: "1) Subject: The model | Verb: improves | Object: accuracy\n2) Subject: We | Verb: train | Object: the model",
          explanation: {
            ar: "في الأولى النموذج يُحسّن الدقة، وفي الثانية نحن ندرّب النموذج. لاحظ أن model فاعل مرة ومفعول به مرة أخرى حسب موقعه.",
            en: "In the first, the model improves accuracy; in the second, we train the model. Notice model is subject once and object once, depending on position.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكتب ملخصك القصير",
          en: "Exercise: write your mini abstract",
        },
        prompt: {
          ar: "اكتب ثلاث جمل بالإنجليزية عن مشروع تتخيله: طريقة تقترحها، نتيجة برقم، مقارنة بالسابق.",
          en: "Write three English sentences about an imagined project: a proposed method, a numeric result, a comparison.",
        },
        requirements: {
          ar: [
            "اكتب إجابتك بالإنجليزية أولًا ثم اشرح بالعربية إن احتجت.",
            "استخدم مصطلحين على الأقل من مفردات الدرس.",
          ],
          en: [
            "Write your answer in English first, then explain in Arabic if needed.",
            "Use at least two terms from the lesson vocabulary.",
          ],
        },
        hint: {
          ar: "ابدأ بأسهل جملة تعرفها ثم أضف التفاصيل؛ لا تنتظر الجملة الكاملة.",
          en: "Start with the easiest sentence you know, then add details; do not wait for the perfect sentence.",
        },
        solution: {
          language: "text",
          code: "We propose a simple method for spam detection.\nOur model achieves 97% accuracy.\nIt outperforms the old method by 4%.",
          explanation: {
            ar: "استخدمت الأنماط الثلاثة الجاهزة من الدرس وغيّرت المحتوى فقط. هذا بالضبط ما يفعله الباحثون في ملخصاتهم الحقيقية.",
            en: "You used the three ready patterns from the lesson and changed only the content. That is exactly what researchers do in real abstracts.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الإنجليزية بوابة الأبحاث والتوثيق والمقابلات في الذكاء الاصطناعي.",
      "كل جملة: فاعل ثم فعل ثم مفعول به، وأدوات ربط مثل however وtherefore.",
      "الملخص البحثي ثلاث جمل: طريقة، نتيجة برقم، مقارنة بالسابق.",
      "اقرأ للفكرة أولًا وترجم فقط ما يمنع الفهم.",
    ],
    takeawaysEn: [
      "English is the gateway to AI research, docs, and interviews.",
      "Every sentence: subject, verb, object, plus connectors like however and therefore.",
      "An abstract is three sentences: method, numeric result, comparison.",
      "Read for the idea first; translate only what blocks meaning.",
    ],
    glossary: [
      {
        term: "model",
        termAr: "نموذج",
        definition: {
          ar: "برنامج تعلّم أنماطًا من البيانات ليتنبأ أو يصنّف.",
          en: "A program that learned patterns from data to predict or classify.",
        },
      },
      {
        term: "data",
        termAr: "بيانات",
        definition: {
          ar: "معلومات خام مثل أرقام ونصوص وصور يتعلم منها النموذج.",
          en: "Raw information such as numbers, text, and images a model learns from.",
        },
      },
      {
        term: "abstract",
        termAr: "ملخص بحثي",
        definition: {
          ar: "فقرة قصيرة في أول الورقة تلخص المشكلة والطريقة والنتيجة.",
          en: "A short paragraph at a paper's start summarizing problem, method, and result.",
        },
      },
      {
        term: "documentation",
        termAr: "توثيق",
        definition: {
          ar: "الشرح الرسمي لاستخدام مكتبة أو أداة، ويُختصر docs.",
          en: "The official guide for using a library or tool, shortened to docs.",
        },
      },
      {
        term: "however",
        termAr: "لكن / مع ذلك",
        definition: {
          ar: "أداة ربط تعني أن ما بعدها يعاكس ما قبلها جزئيًا.",
          en: "A connector meaning what follows partly contrasts with what came before.",
        },
      },
      {
        term: "therefore",
        termAr: "لذلك",
        definition: {
          ar: "أداة ربط تعني أن ما بعدها نتيجة لما قبلها.",
          en: "A connector meaning what follows is a result of what came before.",
        },
      },
      {
        term: "improve",
        termAr: "يُحسّن",
        definition: {
          ar: "يجعل شيئًا أفضل، وهي من أكثر أفعال الأوراق تكرارًا.",
          en: "To make something better; one of the most frequent paper verbs.",
        },
      },
      {
        term: "result",
        termAr: "نتيجة",
        definition: {
          ar: "ما وصلت إليه التجربة من أرقام أو استنتاجات.",
          en: "What an experiment reached, in numbers or conclusions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "We propose a new method for image classification.\nOur model achieves 95% accuracy on the test set.\nHowever, training requires a large dataset.\nTherefore, we release our code and data for future research.",
    quiz: [
      {
        questionAr: "ماذا تعني كلمة abstract في ورقة بحثية؟",
        questionEn: "What does abstract mean in a research paper?",
        optionsAr: [
          "ملخص قصير للمشكلة والطريقة والنتيجة",
          "قائمة المراجع في نهاية الورقة",
          "الكود المصدري الكامل للمشروع",
          "سيرة الباحث الذاتية",
        ],
        optionsEn: [
          "A short summary of problem, method, result",
          "The reference list at the paper's end",
          "The project's full source code",
          "The researcher's biography",
        ],
        answer: 0,
        explanationAr: "الملخص أول فقرة ويلخص المشكلة والطريقة والنتيجة.",
        explanationEn:
          "The abstract is the first paragraph summarizing problem, method, and result.",
      },
      {
        questionAr: "في جملة The model predicts the price، ما الفعل؟",
        questionEn: "In 'The model predicts the price', what is the verb?",
        optionsAr: ["model", "predicts", "price", "the"],
        optionsEn: ["model", "predicts", "price", "the"],
        answer: 1,
        explanationAr:
          "predicts هو الفعل: يتنبأ، وmodel الفاعل وprice المفعول به.",
        explanationEn:
          "predicts is the verb; model is the subject and price the object.",
      },
      {
        questionAr: "ماذا تتوقع بعد كلمة However؟",
        questionEn: "What do you expect after the word However?",
        optionsAr: [
          "نتيجة مباشرة لما قبلها",
          "مثالًا رقميًا دائمًا",
          "معنى يعاكس ما قبلها جزئيًا",
          "نهاية الفقرة حتمًا",
        ],
        optionsEn: [
          "A direct result of what came before",
          "Always a numeric example",
          "A meaning partly contrasting what came before",
          "Necessarily the paragraph's end",
        ],
        answer: 2,
        explanationAr: "However تعني لكن/مع ذلك، فما بعدها يعاكس ما قبلها.",
        explanationEn: "However signals contrast with what came before.",
      },
      {
        questionAr: "ما أفضل طريقة لقراءة نص إنجليزي صعب؟",
        questionEn: "What is the best way to read a hard English text?",
        optionsAr: [
          "ترجمة كل كلمة قبل أي فهم",
          "حفظ النص كاملًا عن ظهر قلب",
          "تخطي النص إلى الترجمة العربية في معظم الحالات العملية المعتادة",
          "الفكرة العامة أولًا ثم التفاصيل",
        ],
        optionsEn: [
          "Translate every word before any understanding",
          "Memorize the whole text by heart",
          "Skip the text for an Arabic translation",
          "General idea first, then details",
        ],
        answer: 3,
        explanationAr: "الفكرة أولًا ثم التفاصيل، وترجمة ما يمنع الفهم فقط.",
        explanationEn:
          "Idea first, then details, translating only what blocks meaning.",
      },
    ],
  },
  {
    slug: "ai-vocabulary-core-model-training-inference",
    titleAr:
      "مفردات الذكاء الاصطناعي الأساسية (AI Vocabulary): النموذج والتدريب والاستدلال",
    titleEn: "Core AI Vocabulary: Model, Training, and Inference",
    summaryAr:
      "المئة كلمة التي تتكرر في كل توثيق وورقة ومقابلة: نموذج وتدريب واستدلال وبيانات تدريب واختبار ودقة وخسارة وفرط تخصيص. تتعلمها داخل جمل حقيقية مع فروق دقيقة تربك المتعلم العربي مثل train مقابل learn وaccuracy مقابل precision.",
    summaryEn:
      "The hundred words recurring in every doc, paper, and interview: model, training, inference, train/test data, accuracy, loss, overfitting. You learn them inside real sentences, with subtle distinctions that confuse Arab learners, like train vs learn and accuracy vs precision.",
    duration: "70 دقيقة",
    source: "https://developers.google.com/machine-learning/glossary",
    prerequisitesAr: [
      "الدرس الأول: تشريح الجملة وأنماط الملخص.",
      "لا رياضيات مطلوبة؛ المفاهيم تُشرح بأمثلة يومية.",
    ],
    prerequisitesEn: [
      "Lesson one: sentence dissection and abstract patterns.",
      "No math required; concepts are explained with daily examples.",
    ],
    objectivesAr: [
      "استخدام مفردات دورة حياة النموذج: بيانات، تدريب، تقييم، استدلال.",
      "التمييز بين accuracy وprecision وrecall بجمل إنجليزية صحيحة.",
      "شرح overfitting وunderfitting بالإنجليزية البسيطة.",
      "قراءة فقرة تقنية قصيرة دون قاموس.",
    ],
    objectivesEn: [
      "Use model lifecycle vocabulary: data, training, evaluation, inference.",
      "Distinguish accuracy, precision, and recall in correct English.",
      "Explain overfitting and underfitting in simple English.",
      "Read a short technical paragraph without a dictionary.",
    ],
    explanationAr: [
      "تخيل طالبًا يستعد لامتحان: يذاكر من كتاب فيه أسئلة محلولة، ثم يُختبر بأسئلة جديدة لم يرها، ثم يعمل في وظيفة حقيقية. النموذج (Model) كذلك تمامًا: يتدرب (Training: مرحلة التعلم من أمثلة) على بيانات تدريب (Training Data)، ثم يُقيَّم (Evaluation: قياس أدائه) على بيانات اختبار (Test Data) لم يرها، ثم يُستخدم فعليًا في الاستدلال (Inference: استخدام النموذج المدرَّب للتنبؤ بمدخلات جديدة). هذه الكلمات الأربع هي هيكل كل مشروع ذكاء اصطناعي.",
      "أثناء التدريب يقيس النموذج خطأه برقم يسمى الخسارة (Loss: رقم يعبّر عن حجم الخطأ، وكلما صغُر كان أفضل) ويعدّل نفسه لتقليله. أما الدقة (Accuracy) فهي نسبة الإجابات الصحيحة من الكل. وهناك مقياسان أدق: الضبط (Precision: من كل ما قال النموذج إنه إيجابي، كم كان صحيحًا فعلًا؟) والاستدعاء (Recall: من كل الإيجابيات الحقيقية، كم التقط النموذج؟). الخلط بينها خطأ شائع حتى عند الناطقين بالإنجليزية.",
      "خطرتان مشهورتان: فرط التخصيص (Overfitting: حفظ بيانات التدريب بدل تعلم النمط العام، كطالب يحفظ الأسئلة ولا يفهم) ونقص التخصيص (Underfitting: نموذج أبسط من أن يتعلم النمط أصلًا). وعندما تسمع كلمات مثل dataset (مجموعة بيانات) وfeatures (خصائص/مدخلات) وlabels (تصنيفات/إجابات صحيحة) وparameters (معاملات داخلية يتعلمها النموذج) فأنت الآن تعرف معناها قبل أن تراها في أي توثيق.",
    ],
    explanationEn: [
      "Imagine a student preparing for an exam: they study from a book with solved questions, then are tested on new questions, then work a real job. A model is exactly that: it undergoes training (learning from examples) on training data, then evaluation (measuring performance) on test data it has never seen, then inference (using the trained model to predict on new inputs). These four words structure every AI project.",
      "During training the model measures its error with a number called loss (smaller is better) and adjusts itself to reduce it. Accuracy is the share of correct answers overall. Two finer metrics: precision (of everything the model called positive, how much was truly positive?) and recall (of all true positives, how many did the model catch?). Confusing them is common even among native speakers.",
      "Two famous dangers: overfitting (memorizing training data instead of learning the general pattern, like a student memorizing questions without understanding) and underfitting (a model too simple to learn the pattern at all). And when you meet dataset, features (inputs), labels (correct answers), and parameters (internal values the model learns), you now know them before seeing any documentation.",
    ],
    sections: [
      {
        title: {
          ar: "دورة حياة النموذج في أربع جمل",
          en: "The model lifecycle in four sentences",
        },
        paragraphs: {
          ar: [
            "أربع جمل بأدوات ترتيب: First أولًا، Then ثم، Next بعد ذلك، Finally أخيرًا. نجمع مجموعة بيانات مصنّفة، ندرّب النموذج لتقليل الخسارة، نقيّمه على بيانات اختبار لم يرها (unseen تعني غير مرئية)، ثم ننشره (deploy تعني ينشر/يُطلق للاستخدام) للاستدلال في الإنتاج (production تعني بيئة الاستخدام الحقيقي). احفظ هذا التسلسل؛ ستسمعه في كل مقابلة.",
            "طريقة القراءة هنا ثابتة في كل البرنامج: أولًا اقرأ النص الإنجليزي كاملًا دون قاموس وحاول التقاط الفكرة العامة، ثم أعد قراءته جملة جملة وابحث عن الفاعل (Subject: من فعل؟) والفعل (Verb: ماذا فعل؟) والمفعول به (Object: على ماذا وقع الفعل؟). أخيرًا ترجم فقط الكلمات التي تمنع الفهم، لا كل كلمة. هذه الطريقة أسرع من الترجمة الحرفية وتبني فهمًا حقيقيًا يبقى معك.",
          ],
          en: [
            "Four sentences with ordering words: First, Then, Next, Finally. We collect a labeled dataset, train to minimize loss, evaluate on unseen test data, then deploy for inference in production. Memorize this sequence; you will hear it in every interview.",
            "Our reading method stays constant across the program: first read the whole English text without a dictionary and catch the general idea, then reread sentence by sentence finding the subject (who?), the verb (did what?), and the object (to what?). Finally, look up only the words that block understanding, not every word. This is faster than word-by-word translation and builds real, lasting comprehension.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "First, we collect a dataset of labeled examples.\nThen we train the model to minimize the loss.\nNext, we evaluate it on unseen test data.\nFinally, we deploy it for inference in production.",
          explanation: {
            ar: "اقرأ هذا النص بصوت مرتفع مرة، ثم غطِّ الشرح العربي وحاول أن تقول معناه بالعربية من ذاكرتك. إن نجحت في الفكرة العامة فأنت على الطريق الصحيح حتى لو فاتتك كلمة أو كلمتان.",
            en: "Read this text aloud once, then cover the Arabic explanation and say its meaning in Arabic from memory. If you got the general idea, you are on the right track even if you missed a word or two.",
          },
        },
      },
      {
        title: {
          ar: "الدقة والضبط والاستدعاء بمثال طبي",
          en: "Accuracy, precision, recall: a medical example",
        },
        paragraphs: {
          ar: [
            "كاشف سرطان ذو استدعاء عالٍ: يجد تقريبًا كل المرضى، وهذا مهم لأن تفويت مريض خطير. لكن ضبطه منخفض: كثير من الأصحاء يتلقون إنذارات كاذبة (false alarms). والجملة الأخيرة ذهبية: الدقة وحدها قد تخفي هذه المشكلة. لهذا لا يكفي أن تقول accuracy في مقابلة؛ اسأل دائمًا عن precision وrecall معًا.",
            "جدول المفردات التالي هو قلب الدرس: كل مصطلح إنجليزي مع معناه العربي ومثال إنجليزي قصير. لا تحفظ الجدول دفعة واحدة؛ اقرأ كل مصطلح داخل مثاله، ثم اصنع جملة من عندك عن مشروعك أو دراستك. الكلمة التي تستخدمها في جملة من صنعك تثبت في الذاكرة أضعاف الكلمة التي تقرؤها فقط.",
          ],
          en: [
            "A cancer detector with high recall finds almost all sick patients — vital, since missing a patient is dangerous. But low precision means many healthy people get false alarms. The last sentence is gold: accuracy alone can hide this problem. That is why saying only accuracy in an interview is not enough; always ask about precision and recall together.",
            "The vocabulary table below is the heart of the lesson: each English term with its Arabic meaning and a short English example. Do not memorize the table at once; read each term inside its example, then make your own sentence about your project or studies. A word you use in your own sentence sticks far better than one you only read.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "The cancer detector has high recall: it finds almost all sick patients.\nBut its precision is low: many healthy people get false alarms.\nAccuracy alone can hide this problem.",
          explanation: {
            ar: "لاحظ المصطلحات الجديدة داخل هذا النص وحاول تخمين معناها من السياق قبل النظر إلى الجدول. التخمين من السياق مهارة أساسية عند قراءة التوثيق والأوراق البحثية.",
            en: "Notice the new terms inside this text and guess their meaning from context before looking at the table. Guessing from context is a core skill when reading documentation and research papers.",
          },
        },
        table: {
          title: {
            ar: "جدول مفردات الدرس (Vocabulary)",
            en: "Lesson vocabulary table",
          },
          headers: {
            ar: ["المصطلح الإنجليزي", "المعنى بالعربية", "مثال إنجليزي"],
            en: ["English term", "Meaning in English", "English example"],
          },
          rows: [
            {
              cellsAr: [
                "training",
                "التدريب",
                "Training takes two hours on a GPU.",
              ],
              cellsEn: [
                "training",
                "The phase where a model learns from examples with known answers.",
                "Training takes two hours on a GPU.",
              ],
            },
            {
              cellsAr: [
                "inference",
                "الاستدلال / التشغيل",
                "Inference must be fast for real users.",
              ],
              cellsEn: [
                "inference",
                "Using a trained model to predict on new inputs.",
                "Inference must be fast for real users.",
              ],
            },
            {
              cellsAr: [
                "dataset",
                "مجموعة بيانات",
                "The dataset contains 50,000 images.",
              ],
              cellsEn: [
                "dataset",
                "An organized collection of examples for training or testing.",
                "The dataset contains 50,000 images.",
              ],
            },
            {
              cellsAr: [
                "features",
                "الخصائص / المدخلات",
                "Age and income are two features.",
              ],
              cellsEn: [
                "features",
                "The information fed into a model to predict from.",
                "Age and income are two features.",
              ],
            },
            {
              cellsAr: [
                "labels",
                "التصنيفات / الإجابات",
                "Each image has a label: cat or dog.",
              ],
              cellsEn: [
                "labels",
                "The known correct answers for training examples.",
                "Each image has a label: cat or dog.",
              ],
            },
            {
              cellsAr: [
                "loss",
                "الخسارة",
                "The loss decreased during training.",
              ],
              cellsEn: [
                "loss",
                "A number measuring model error; smaller is better.",
                "The loss decreased during training.",
              ],
            },
            {
              cellsAr: [
                "overfitting",
                "فرط التخصيص",
                "Overfitting hurts performance on new data.",
              ],
              cellsEn: [
                "overfitting",
                "Memorizing training data instead of learning the general pattern.",
                "Overfitting hurts performance on new data.",
              ],
            },
            {
              cellsAr: [
                "evaluate",
                "يُقيّم",
                "We evaluate the model on the test set.",
              ],
              cellsEn: [
                "evaluate",
                "To measure model performance on unseen data.",
                "We evaluate the model on the test set.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فقرة تقنية كاملة",
          en: "A full technical paragraph",
        },
        paragraphs: {
          ar: [
            "فقرة من ورقة أو تقرير حقيقي الشكل. Fine-tune تعني ضبطًا دقيقًا: أخذ نموذج مدرَّب مسبقًا (pretrained) وتدريبه أكثر على بياناتك. Early stopping إيقاف مبكر لمنع فرط التخصيص. Validation loss خسارة التحقق على بيانات وسيطة. Baseline خط أساس: أبسط نموذج للمقارنة. فهمتَ الفقرة؟ أنت الآن تقرأ إنجليزية تقنية حقيقية.",
            "أنماط جمل جاهزة للاستخدام الفوري: «We train the model on ...» وتعني ندرّب النموذج على...، مثال: We train the model on 50,000 images.؛ «The model achieves ... accuracy» وتعني يحقق النموذج دقة...، مثال: The model achieves 91% accuracy.؛ «To prevent overfitting, we ...» وتعني لمنع فرط التخصيص، نحن...، مثال: To prevent overfitting, we use more data.. انسخ النمط وغيّر الكلمات المتغيرة فقط؛ هكذا يتكلم المحترفون: قوالب ثابتة تملؤها بمحتوى جديد.",
          ],
          en: [
            "A paragraph shaped like a real paper or report. Fine-tune means taking a pretrained model and training it further on your data. Early stopping prevents overfitting. Validation loss is measured on held-out data. A baseline is the simplest comparison model. Understood it? You are now reading real technical English.",
            "Ready-to-use sentence patterns: 'We train the model on ...' — for example: We train the model on 50,000 images.; 'The model achieves ... accuracy' — for example: The model achieves 91% accuracy.; 'To prevent overfitting, we ...' — for example: To prevent overfitting, we use more data.. Copy the pattern and change only the variable words; this is how professionals speak: fixed frames filled with new content.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "We fine-tune a pretrained language model on 10,000 labeled reviews. To prevent overfitting, we use early stopping based on validation loss. The final model achieves 91% accuracy, outperforming the baseline by 6 points.",
          explanation: {
            ar: "هذا النص الثالث أصعب قليلًا عمدًا: إنه يشبه ما ستواجهه فعلًا في العمل والبحث. لا بأس أن تفهم 70% منه الآن؛ النسبة ترتفع مع كل درس.",
            en: "This third text is deliberately a little harder: it resembles what you will actually face at work and in research. Understanding 70% of it now is fine; the percentage rises with every lesson.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة عملية",
            en: "Practical tip",
          },
          body: {
            ar: "اصنع بطاقة لكل مصطلح: الوجه الإنجليزي مع جملة مثال، والظهر المعنى العربي. راجعها في درس البطاقات لاحقًا بأداة Anki.",
            en: "Make a card per term: English side with an example sentence, Arabic meaning on the back. You will review them later with Anki in the flashcards lesson.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: أي مقياس يهم في موقفك؟",
          en: "Decision: which metric matters in your situation?",
        },
        headers: {
          ar: ["الموقف", "الاختيار الصحيح", "لماذا"],
          en: ["Situation", "Right choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "تفويت حالة مرضية خطير جدًا",
              "Recall",
              "الاستدعاء العالي يعني التقاط كل الحالات تقريبًا",
            ],
            cellsEn: [
              "Missing a sick patient is very dangerous",
              "Recall",
              "High recall means catching almost all cases",
            ],
          },
          {
            cellsAr: [
              "الإنذارات الكاذبة مكلفة ومزعجة",
              "Precision",
              "الضبط العالي يعني إنذارات كاذبة أقل",
            ],
            cellsEn: [
              "False alarms are costly and annoying",
              "Precision",
              "High precision means fewer false alarms",
            ],
          },
          {
            cellsAr: [
              "أصناف متوازنة وخطأ متساوي الكلفة",
              "Accuracy",
              "الدقة العامة تكفي عندما تتساوى الأخطاء",
            ],
            cellsEn: [
              "Balanced classes, equal error cost",
              "Accuracy",
              "Overall accuracy suffices when errors cost equally",
            ],
          },
          {
            cellsAr: [
              "تقارن نموذجك بأبسط حل",
              "Baseline",
              "خط الأساس يكشف هل تعقيدك يستحق",
            ],
            cellsEn: [
              "Comparing against the simplest solution",
              "Baseline",
              "The baseline reveals whether your complexity pays off",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: train وlearn مترادفتان تمامًا",
          en: "Mistake: train and learn are exact synonyms",
        },
        body: {
          ar: "أنت تدرّب النموذج (train the model) والنموذج يتعلم (the model learns). الفاعل يختلف: المهندس يدرّب، والنموذج يتعلم.",
          en: "You train the model; the model learns. The subject differs: the engineer trains, the model learns.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: accuracy تعني دائمًا جودة النموذج",
          en: "Mistake: accuracy always means model quality",
        },
        body: {
          ar: "إذا كان 99% من البيانات صنفًا واحدًا، فنموذج يقول دائمًا هذا الصنف يحقق 99% دقة وهو عديم الفائدة. انظر دائمًا إلى precision وrecall.",
          en: "If 99% of data is one class, a model always predicting it scores 99% accuracy and is useless. Always check precision and recall.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطق وكتابة data ككلمة مفردة دائمًا",
          en: "Mistake: treating data as always singular",
        },
        body: {
          ar: "في الكتابة العلمية data جمع غالبًا: The data are clean. وفي الكلام اليومي تُعامل مفردًا: The data is ready. كلا الاستخدامين مفهوم، والأول أرسم في الأوراق.",
          en: "In scientific writing data is usually plural: The data are clean. In daily speech it is singular: The data is ready. Both are understood; the first is more formal in papers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اشرح دورة الحياة",
          en: "Exercise: explain the lifecycle",
        },
        prompt: {
          ar: "اكتب أربع جمل إنجليزية بأدوات ترتيب تصف مشروع تصنيف رسائل مزعجة من البيانات إلى النشر.",
          en: "Write four English sentences with ordering words describing a spam-classification project from data to deployment.",
        },
        requirements: {
          ar: [
            "اكتب إجابتك بالإنجليزية أولًا ثم اشرح بالعربية إن احتجت.",
            "استخدم مصطلحين على الأقل من مفردات الدرس.",
          ],
          en: [
            "Write your answer in English first, then explain in Arabic if needed.",
            "Use at least two terms from the lesson vocabulary.",
          ],
        },
        hint: {
          ar: "ابدأ بأسهل جملة تعرفها ثم أضف التفاصيل؛ لا تنتظر الجملة الكاملة.",
          en: "Start with the easiest sentence you know, then add details; do not wait for the perfect sentence.",
        },
        solution: {
          language: "text",
          code: "First, we collect labeled emails.\nThen, we train the model on the training set.\nNext, we evaluate accuracy, precision, and recall.\nFinally, we deploy the model for inference.",
          explanation: {
            ar: "استخدمت التسلسل نفسه من الدرس مع محتوى جديد؛ هذه هي الكتابة التقنية الحقيقية.",
            en: "You used the same sequence from the lesson with new content; that is real technical writing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أي مقياس؟",
          en: "Exercise: which metric?",
        },
        prompt: {
          ar: "نظام كشف احتيال بنكي: تفويت عملية احتيال يكلف مالًا، وإنذار كاذب يزعج عميلًا. أي مقياسين تراقب ولماذا؟ اكتب بالإنجليزية.",
          en: "A bank fraud detector: missing fraud costs money, a false alarm annoys a customer. Which two metrics do you watch and why? Write in English.",
        },
        requirements: {
          ar: [
            "اكتب إجابتك بالإنجليزية أولًا ثم اشرح بالعربية إن احتجت.",
            "استخدم مصطلحين على الأقل من مفردات الدرس.",
          ],
          en: [
            "Write your answer in English first, then explain in Arabic if needed.",
            "Use at least two terms from the lesson vocabulary.",
          ],
        },
        hint: {
          ar: "ابدأ بأسهل جملة تعرفها ثم أضف التفاصيل؛ لا تنتظر الجملة الكاملة.",
          en: "Start with the easiest sentence you know, then add details; do not wait for the perfect sentence.",
        },
        solution: {
          language: "text",
          code: "We monitor recall to catch most fraud cases.\nWe also monitor precision to avoid too many false alarms.",
          explanation: {
            ar: "جملتان قصيرتان بأداة also (أيضًا) تشرحان قرارًا مهنيًا كاملًا.",
            en: "Two short sentences with also explain a complete professional decision.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دورة الحياة: بيانات، تدريب، تقييم، استدلال في الإنتاج.",
      "الخسارة رقم الخطأ، والدقة نسبة الصحيح، والضبط والاستدعاء أدق منها.",
      "فرط التخصيص حفظٌ لا فهم، ويُمنع ببيانات أكثر وإيقاف مبكر.",
      "أنت تدرّب النموذج، والنموذج يتعلم.",
    ],
    takeawaysEn: [
      "Lifecycle: data, training, evaluation, inference in production.",
      "Loss is error size, accuracy is share correct, precision and recall are finer.",
      "Overfitting is memorization, not understanding; prevent it with more data and early stopping.",
      "You train the model; the model learns.",
    ],
    glossary: [
      {
        term: "training",
        termAr: "التدريب",
        definition: {
          ar: "مرحلة تعلّم النموذج من أمثلة معروفة الإجابة.",
          en: "The phase where a model learns from examples with known answers.",
        },
      },
      {
        term: "inference",
        termAr: "الاستدلال / التشغيل",
        definition: {
          ar: "استخدام النموذج المدرَّب للتنبؤ بمدخلات جديدة.",
          en: "Using a trained model to predict on new inputs.",
        },
      },
      {
        term: "dataset",
        termAr: "مجموعة بيانات",
        definition: {
          ar: "مجموعة منظمة من الأمثلة للتدريب أو الاختبار.",
          en: "An organized collection of examples for training or testing.",
        },
      },
      {
        term: "features",
        termAr: "الخصائص / المدخلات",
        definition: {
          ar: "المعلومات التي تدخل النموذج ليتنبأ منها.",
          en: "The information fed into a model to predict from.",
        },
      },
      {
        term: "labels",
        termAr: "التصنيفات / الإجابات",
        definition: {
          ar: "الإجابات الصحيحة المعروفة لأمثلة التدريب.",
          en: "The known correct answers for training examples.",
        },
      },
      {
        term: "loss",
        termAr: "الخسارة",
        definition: {
          ar: "رقم يقيس حجم خطأ النموذج؛ الأصغر أفضل.",
          en: "A number measuring model error; smaller is better.",
        },
      },
      {
        term: "overfitting",
        termAr: "فرط التخصيص",
        definition: {
          ar: "حفظ بيانات التدريب بدل تعلم النمط العام.",
          en: "Memorizing training data instead of learning the general pattern.",
        },
      },
      {
        term: "evaluate",
        termAr: "يُقيّم",
        definition: {
          ar: "يقيس أداء النموذج على بيانات لم يرها.",
          en: "To measure model performance on unseen data.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "First, we collect a dataset of labeled examples.\nThen we train the model to minimize the loss.\nNext, we evaluate it on unseen test data.\nFinally, we deploy it for inference in production.",
    quiz: [
      {
        questionAr: "ماذا يعني inference؟",
        questionEn: "What does inference mean?",
        optionsAr: [
          "استخدام النموذج المدرَّب للتنبؤ",
          "تدريب النموذج من الصفر في معظم الحالات العملية المعتادة",
          "جمع البيانات وتصنيفها",
          "حذف النموذج القديم",
        ],
        optionsEn: [
          "Using the trained model to predict",
          "Training the model from scratch in most usual practical cases",
          "Collecting and labeling data",
          "Deleting the old model",
        ],
        answer: 0,
        explanationAr: "الاستدلال تشغيل النموذج المدرَّب على مدخلات جديدة.",
        explanationEn: "Inference runs the trained model on new inputs.",
      },
      {
        questionAr: "نموذج حفظ بيانات التدريب ويفشل على الجديد يعاني من:",
        questionEn:
          "A model that memorized training data and fails on new data suffers from:",
        optionsAr: ["underfitting", "overfitting", "deployment", "inference"],
        optionsEn: ["underfitting", "overfitting", "deployment", "inference"],
        answer: 1,
        explanationAr: "هذا هو فرط التخصيص overfitting بعينه.",
        explanationEn: "That is exactly overfitting.",
      },
      {
        questionAr: "أي جملة صحيحة مهنيًا؟",
        questionEn: "Which sentence is professionally correct?",
        optionsAr: [
          "The model trains the engineer. في معظم الحالات العملية المعتادة",
          "We learn the model on data.",
          "We train the model; it learns.",
          "Accuracy trains the loss.",
        ],
        optionsEn: [
          "The model trains the engineer. in most usual practical cases",
          "We learn the model on data.",
          "We train the model; it learns.",
          "Accuracy trains the loss.",
        ],
        answer: 2,
        explanationAr: "المهندس يدرّب والنموذج يتعلم.",
        explanationEn: "The engineer trains; the model learns.",
      },
      {
        questionAr: "كاشف يجد كل المرضى لكنه ينذر أصحاء كثيرين:",
        questionEn:
          "A detector finding all patients but alarming many healthy people has:",
        optionsAr: [
          "ضبط عالٍ واستدعاء منخفض في معظم الحالات العملية المعتادة",
          "خسارة صفر دائمًا",
          "بيانات اختبار مفقودة",
          "استدعاء عالٍ وضبط منخفض",
        ],
        optionsEn: [
          "High precision, low recall in most usual practical cases",
          "Always zero loss",
          "Missing test data",
          "High recall, low precision",
        ],
        answer: 3,
        explanationAr:
          "يجد كل المرضى فاستدعاؤه عالٍ، وإنذاراته الكاذبة كثيرة فضبطه منخفض.",
        explanationEn:
          "It finds all patients (high recall) with many false alarms (low precision).",
      },
    ],
  },
  {
    slug: "reading-documentation-without-translating-everything",
    titleAr: "قراءة التوثيق (Reading Documentation) دون ترجمة كل كلمة",
    titleEn: "Reading Documentation Without Translating Everything",
    summaryAr:
      "توثيق المكتبات مثل PyTorch وHugging Face وscikit-learn له بنية ثابتة: نظرة عامة، تثبيت، بداية سريعة، مرجع API، أمثلة. تتعلم التنقل فيه كمحترف، وفهم كلمات مثل deprecated وparameter وreturns، وقراءة مثال كود مع شرحه الإنجليزي.",
    summaryEn:
      "Library documentation like PyTorch, Hugging Face, and scikit-learn has a fixed structure: overview, installation, quickstart, API reference, examples. You learn to navigate it like a professional, understand words like deprecated, parameter, and returns, and read a code example with its English explanation.",
    duration: "65 دقيقة",
    source: "https://huggingface.co/docs",
    prerequisitesAr: [
      "مفردات النموذج والتدريب والاستدلال من الدرس السابق.",
      "معرفة بسيطة بتشغيل كود Python أو أي لغة.",
    ],
    prerequisitesEn: [
      "Model, training, and inference vocabulary from the previous lesson.",
      "Basic ability to run Python or any language code.",
    ],
    objectivesAr: [
      "التنقل في بنية التوثيق: overview وquickstart وAPI reference.",
      "فهم كلمات التوثيق المتكررة: parameter وreturns وdeprecated.",
      "قراءة توقيع دالة (Function Signature) واستخراج المدخلات والمخرجات.",
      "استخدام البحث داخل التوثيق بدل محرك بحث عام.",
    ],
    objectivesEn: [
      "Navigate documentation structure: overview, quickstart, API reference.",
      "Understand recurring docs words: parameter, returns, deprecated.",
      "Read a function signature and extract inputs and outputs.",
      "Use search inside the docs instead of a general search engine.",
    ],
    explanationAr: [
      "التوثيق (Documentation ويُختصر Docs) هو الشرح الرسمي الذي تكتبه الجهة صاحبة المكتبة. شكله ثابت تقريبًا في كل المكتبات: صفحة نظرة عامة (Overview: ما هذه الأداة ولماذا)، ثم التثبيت (Installation)، ثم بداية سريعة (Quickstart: أول مثال يعمل في دقائق)، ثم مرجع واجهة البرمجة (API Reference: قائمة كل الدوال ومعاملاتها)، ثم أمثلة وأدلة (Examples / Guides). من يعرف هذه الخريطة لا يضيع أبدًا مهما تغيرت المكتبة.",
      "مرجع API يُقرأ بطريقة خاصة: كل دالة لها توقيع (Signature: اسمها ومعاملاتها وقيمها الافتراضية) ثم وصف قصير، ثم قسم Parameters (المعاملات: المدخلات وأنواعها) وقسم Returns (المخرجات: ما تعيده الدالة) وأحيانًا Raises (الأخطاء التي قد ترميها). كلمات ستقابلك دائمًا: default (القيمة الافتراضية إن لم تحدد شيئًا)، optional (اختياري)، required (إلزامي)، deprecated (مهجور: لا تستخدمه، سيُحذف قريبًا).",
      "القاعدة الذهبية: لا تقرأ التوثيق ككتاب من أوله لآخره؛ اقرأه كقاموس تبحث فيه عن حاجتك. ابدأ بـQuickstart لتشغيل أول مثال، ثم ابحث عن الدالة التي تحتاجها في API Reference، ثم انظر مثالًا واحدًا يطابق حالتك. الترجمة كلمة كلمة هنا مضيعة وقت لأن نصف الصفحة كود وأسماء دوال لا تُترجم أصلًا.",
    ],
    explanationEn: [
      "Documentation (shortened to docs) is the official guide written by the library's owners. Its shape is nearly fixed across libraries: an overview (what is this tool and why), installation, a quickstart (first working example in minutes), an API reference (every function and its parameters), then examples and guides. Whoever knows this map never gets lost, whatever the library.",
      "The API reference is read in a special way: each function has a signature (its name, parameters, and default values), a short description, then a Parameters section (inputs and their types), a Returns section (what it gives back), and sometimes Raises (errors it may throw). Words you will always meet: default (the value used if you specify nothing), optional, required, and deprecated (do not use it; it will be removed soon).",
      "The golden rule: do not read documentation like a book from start to finish; read it like a dictionary you search for your need. Start with the quickstart to run a first example, then find the function you need in the API reference, then look at one example matching your case. Word-by-word translation wastes time here because half the page is code and function names that are never translated.",
    ],
    sections: [
      {
        title: {
          ar: "صفحة توثيق نموذجية",
          en: "A typical documentation page",
        },
        paragraphs: {
          ar: [
            "ثلاثة عناوين ستراها في كل توثيق تقريبًا. التثبيت بأمر واحد، البداية السريعة تحمّل نموذجًا مدرَّبًا مسبقًا في ثلاثة أسطر، ومرجع API قائمة كاملة بالفئات والدوال. كلمة load تعني يحمّل، وclass تعني فئة/صنفًا في البرمجة. إذا عرفت أين أنت في الخريطة، عرفت ماذا تتوقع من الصفحة.",
            "طريقة القراءة هنا ثابتة في كل البرنامج: أولًا اقرأ النص الإنجليزي كاملًا دون قاموس وحاول التقاط الفكرة العامة، ثم أعد قراءته جملة جملة وابحث عن الفاعل (Subject: من فعل؟) والفعل (Verb: ماذا فعل؟) والمفعول به (Object: على ماذا وقع الفعل؟). أخيرًا ترجم فقط الكلمات التي تمنع الفهم، لا كل كلمة. هذه الطريقة أسرع من الترجمة الحرفية وتبني فهمًا حقيقيًا يبقى معك.",
          ],
          en: [
            "Three headings you will see in almost every documentation. Installation in one command, a quickstart loading a pretrained model in three lines, and an API reference listing all classes and functions. If you know where you are on the map, you know what to expect from the page.",
            "Our reading method stays constant across the program: first read the whole English text without a dictionary and catch the general idea, then reread sentence by sentence finding the subject (who?), the verb (did what?), and the object (to what?). Finally, look up only the words that block understanding, not every word. This is faster than word-by-word translation and builds real, lasting comprehension.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Installation: pip install transformers\nQuickstart: Load a pretrained model in three lines of code.\nAPI Reference: Full list of classes and functions.",
          explanation: {
            ar: "اقرأ هذا النص بصوت مرتفع مرة، ثم غطِّ الشرح العربي وحاول أن تقول معناه بالعربية من ذاكرتك. إن نجحت في الفكرة العامة فأنت على الطريق الصحيح حتى لو فاتتك كلمة أو كلمتان.",
            en: "Read this text aloud once, then cover the Arabic explanation and say its meaning in Arabic from memory. If you got the general idea, you are on the right track even if you missed a word or two.",
          },
        },
      },
      {
        title: {
          ar: "قراءة توقيع دالة",
          en: "Reading a function signature",
        },
        paragraphs: {
          ar: [
            "الدالة fit تعني «لائم/درّب» وهي أشهر دالة تدريب. مدخلاتها X الخصائص وy التصنيفات، وepochs عدد مرات مرور البيانات كاملة وقيمته الافتراضية 10، وbatch_size حجم الدفعة. المخرجات كائن history فيه خسارة كل دورة. لاحظ أنك فهمت الدالة كاملة من ثلاثة أسطر دون ترجمة أي كلمة تقريبًا؛ هكذا تُقرأ مراجع API.",
            "جدول المفردات التالي هو قلب الدرس: كل مصطلح إنجليزي مع معناه العربي ومثال إنجليزي قصير. لا تحفظ الجدول دفعة واحدة؛ اقرأ كل مصطلح داخل مثاله، ثم اصنع جملة من عندك عن مشروعك أو دراستك. الكلمة التي تستخدمها في جملة من صنعك تثبت في الذاكرة أضعاف الكلمة التي تقرؤها فقط.",
          ],
          en: [
            "The fit function means train, the most famous training call. Inputs: X features, y labels, epochs (full passes over data, default 10), batch_size. It returns a history object with loss per epoch. You understood the whole function from three lines with almost no translation; that is how API references are read.",
            "The vocabulary table below is the heart of the lesson: each English term with its Arabic meaning and a short English example. Do not memorize the table at once; read each term inside its example, then make your own sentence about your project or studies. A word you use in your own sentence sticks far better than one you only read.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "model.fit(X, y, epochs=10, batch_size=32)\nParameters: X (features), y (labels), epochs (int, optional)\nReturns: history object with training loss per epoch.",
          explanation: {
            ar: "لاحظ المصطلحات الجديدة داخل هذا النص وحاول تخمين معناها من السياق قبل النظر إلى الجدول. التخمين من السياق مهارة أساسية عند قراءة التوثيق والأوراق البحثية.",
            en: "Notice the new terms inside this text and guess their meaning from context before looking at the table. Guessing from context is a core skill when reading documentation and research papers.",
          },
        },
        table: {
          title: {
            ar: "جدول مفردات الدرس (Vocabulary)",
            en: "Lesson vocabulary table",
          },
          headers: {
            ar: ["المصطلح الإنجليزي", "المعنى بالعربية", "مثال إنجليزي"],
            en: ["English term", "Meaning in English", "English example"],
          },
          rows: [
            {
              cellsAr: [
                "quickstart",
                "بداية سريعة",
                "Follow the quickstart to run your first model.",
              ],
              cellsEn: [
                "quickstart",
                "A first working example in minutes introducing the tool.",
                "Follow the quickstart to run your first model.",
              ],
            },
            {
              cellsAr: [
                "parameter",
                "معامل / مُدخل",
                "The learning_rate parameter controls step size.",
              ],
              cellsEn: [
                "parameter",
                "A value you pass to a function to control its behavior.",
                "The learning_rate parameter controls step size.",
              ],
            },
            {
              cellsAr: [
                "returns",
                "يُعيد / المخرجات",
                "Returns a list of predicted labels.",
              ],
              cellsEn: [
                "returns",
                "The section describing what a function gives back.",
                "Returns a list of predicted labels.",
              ],
            },
            {
              cellsAr: ["default", "افتراضي", "The default batch size is 32."],
              cellsEn: [
                "default",
                "The value used if you do not specify one yourself.",
                "The default batch size is 32.",
              ],
            },
            {
              cellsAr: [
                "deprecated",
                "مهجور / سيُحذف",
                "This function is deprecated; use predict instead.",
              ],
              cellsEn: [
                "deprecated",
                "An old feature not to use because it will be removed soon.",
                "This function is deprecated; use predict instead.",
              ],
            },
            {
              cellsAr: [
                "optional",
                "اختياري",
                "The seed parameter is optional.",
              ],
              cellsEn: [
                "optional",
                "A parameter you may leave unspecified.",
                "The seed parameter is optional.",
              ],
            },
            {
              cellsAr: ["install", "يُثبّت", "Install the library with pip."],
              cellsEn: [
                "install",
                "To download a library and prepare it for use.",
                "Install the library with pip.",
              ],
            },
            {
              cellsAr: [
                "example",
                "مثال",
                "See the example below for details.",
              ],
              cellsEn: [
                "example",
                "Ready code showing practical usage.",
                "See the example below for details.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تحذير في التوثيق",
          en: "A warning in the documentation",
        },
        paragraphs: {
          ar: [
            "تحذير (Warning) يقول إن هذه الواجهة مهجورة وستُحذف في الإصدار 2.0، ويطلب الهجرة (migrate: الانتقال) إلى فئة Trainer الجديدة، مع إشارة إلى دليل الهجرة. كلمة version تعني إصدارًا. تجاهل تحذيرات deprecated سبب كلاسيكي لأعطال عند تحديث المكتبات؛ اقرأها دائمًا أول ما تقع عينك عليها.",
            "أنماط جمل جاهزة للاستخدام الفوري: «See the ... for details» وتعني انظر ... للتفاصيل، مثال: See the API reference for details.؛ «By default, ...» وتعني افتراضيًا، ...، مثال: By default, the model uses 10 epochs.؛ «Note that ...» وتعني لاحظ أن ...، مثال: Note that the input must be a list.. انسخ النمط وغيّر الكلمات المتغيرة فقط؛ هكذا يتكلم المحترفون: قوالب ثابتة تملؤها بمحتوى جديد.",
          ],
          en: [
            "A warning says this API is deprecated and will be removed in version 2.0, asking you to migrate to the new Trainer class, pointing to a migration guide. Ignoring deprecated warnings is a classic cause of breakage when updating libraries; always read them first.",
            "Ready-to-use sentence patterns: 'See the ... for details' — for example: See the API reference for details.; 'By default, ...' — for example: By default, the model uses 10 epochs.; 'Note that ...' — for example: Note that the input must be a list.. Copy the pattern and change only the variable words; this is how professionals speak: fixed frames filled with new content.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Warning: This API is deprecated and will be removed in version 2.0.\nPlease migrate to the new Trainer class.\nSee the migration guide for details.",
          explanation: {
            ar: "هذا النص الثالث أصعب قليلًا عمدًا: إنه يشبه ما ستواجهه فعلًا في العمل والبحث. لا بأس أن تفهم 70% منه الآن؛ النسبة ترتفع مع كل درس.",
            en: "This third text is deliberately a little harder: it resembles what you will actually face at work and in research. Understanding 70% of it now is fine; the percentage rises with every lesson.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة عملية",
            en: "Practical tip",
          },
          body: {
            ar: "عند فتح أي توثيق جديد، ابحث أولًا عن كلمة Quickstart وشغّل مثالها قبل قراءة أي شرح نظري؛ نجاح صغير مبكر يفتح الشهية للباقي.",
            en: "Opening any new documentation, first find Quickstart and run its example before reading theory; an early small success opens appetite for the rest.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: أين تبحث في التوثيق؟",
          en: "Decision: where to look in the docs?",
        },
        headers: {
          ar: ["الموقف", "الاختيار الصحيح", "لماذا"],
          en: ["Situation", "Right choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "أول مرة تستخدم المكتبة",
              "Quickstart",
              "مثال يعمل فورًا قبل أي نظرية",
            ],
            cellsEn: [
              "First time using the library",
              "Quickstart",
              "A working example before any theory",
            ],
          },
          {
            cellsAr: [
              "تريد معاملات دالة محددة",
              "API Reference",
              "التوقيع والمدخلات والمخرجات في مكان واحد",
            ],
            cellsEn: [
              "You want a specific function's parameters",
              "API Reference",
              "Signature, inputs, and outputs in one place",
            ],
          },
          {
            cellsAr: [
              "ظهر تحذير deprecated",
              "Migration Guide",
              "يشرح البديل الجديد خطوة بخطوة",
            ],
            cellsEn: [
              "A deprecated warning appeared",
              "Migration Guide",
              "Explains the new alternative step by step",
            ],
          },
          {
            cellsAr: [
              "تريد حالة استخدام كاملة",
              "Examples / Guides",
              "مشروع قصير من البداية للنهاية",
            ],
            cellsEn: [
              "You want a complete use case",
              "Examples / Guides",
              "A mini project from start to finish",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة التوثيق من أوله لآخره",
          en: "Mistake: reading docs start to finish",
        },
        body: {
          ar: "التوثيق مرجع لا كتاب؛ قراءته كاملة قبل البدء تؤجل التطبيق أسابيع. ابدأ بمثال يعمل ثم ابحث عند الحاجة.",
          en: "Docs are a reference, not a book; reading them fully before starting delays practice for weeks. Start with a working example, then search as needed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترجمة أسماء الدوال والمعاملات",
          en: "Mistake: translating function and parameter names",
        },
        body: {
          ar: "أسماء مثل fit وbatch_size لا تُترجم؛ هي أسماء علم في الكود. ترجم الشرح حولها فقط.",
          en: "Names like fit and batch_size are never translated; they are proper names in code. Translate only the explanation around them.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل القيم الافتراضية",
          en: "Mistake: ignoring default values",
        },
        body: {
          ar: "نصف سلوك الدالة تحدده قيم default التي لم تكتبها. قبل سؤال «لماذا النتيجة هكذا؟» انظر القيم الافتراضية في التوقيع.",
          en: "Half a function's behavior is set by defaults you did not write. Before asking why the result is so, check the signature's defaults.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اقرأ توقيعًا",
          en: "Exercise: read a signature",
        },
        prompt: {
          ar: "اشرح بالإنجليزية: predict(X, threshold=0.5) — Returns: labels above the threshold. ما المدخلات والمخرجات والقيمة الافتراضية؟",
          en: "Explain in English: predict(X, threshold=0.5) — Returns: labels above the threshold. What are inputs, output, and the default?",
        },
        requirements: {
          ar: [
            "اكتب إجابتك بالإنجليزية أولًا ثم اشرح بالعربية إن احتجت.",
            "استخدم مصطلحين على الأقل من مفردات الدرس.",
          ],
          en: [
            "Write your answer in English first, then explain in Arabic if needed.",
            "Use at least two terms from the lesson vocabulary.",
          ],
        },
        hint: {
          ar: "ابدأ بأسهل جملة تعرفها ثم أضف التفاصيل؛ لا تنتظر الجملة الكاملة.",
          en: "Start with the easiest sentence you know, then add details; do not wait for the perfect sentence.",
        },
        solution: {
          language: "text",
          code: "Inputs: X and an optional threshold.\nThe default threshold is 0.5.\nIt returns labels above the threshold.",
          explanation: {
            ar: "ثلاث جمل قصيرة تلخص أي توقيع دالة: مدخلات، افتراضي، مخرجات.",
            en: "Three short sentences summarize any function signature: inputs, default, output.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطط تنقلك",
          en: "Exercise: plan your navigation",
        },
        prompt: {
          ar: "تريد تدريب نموذج نصوص بمكتبة جديدة. اكتب بالإنجليزية ترتيب صفحات التوثيق التي ستزورها ولماذا.",
          en: "You want to train a text model with a new library. Write in English the order of docs pages you will visit and why.",
        },
        requirements: {
          ar: [
            "اكتب إجابتك بالإنجليزية أولًا ثم اشرح بالعربية إن احتجت.",
            "استخدم مصطلحين على الأقل من مفردات الدرس.",
          ],
          en: [
            "Write your answer in English first, then explain in Arabic if needed.",
            "Use at least two terms from the lesson vocabulary.",
          ],
        },
        hint: {
          ar: "ابدأ بأسهل جملة تعرفها ثم أضف التفاصيل؛ لا تنتظر الجملة الكاملة.",
          en: "Start with the easiest sentence you know, then add details; do not wait for the perfect sentence.",
        },
        solution: {
          language: "text",
          code: "First, I read the quickstart and run the example.\nThen, I check the API reference for training parameters.\nFinally, I look for a text classification example.",
          explanation: {
            ar: "ترتيب محترف: مثال يعمل، ثم مرجع، ثم مثال مطابق لحالتك.",
            en: "A professional order: working example, then reference, then a matching example.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بنية التوثيق ثابتة: نظرة عامة، تثبيت، بداية سريعة، مرجع API، أمثلة.",
      "اقرأ التوقيع: معاملات وقيم افتراضية ومخرجات.",
      "deprecated تعني لا تستخدم، وdefault تعني القيمة إن لم تحدد.",
      "التوثيق قاموس يُبحث فيه، لا كتاب يُقرأ كاملًا.",
    ],
    takeawaysEn: [
      "Docs structure is fixed: overview, install, quickstart, API reference, examples.",
      "Read the signature: parameters, defaults, returns.",
      "Deprecated means do not use; default is the value if unspecified.",
      "Documentation is a dictionary to search, not a book to finish.",
    ],
    glossary: [
      {
        term: "quickstart",
        termAr: "بداية سريعة",
        definition: {
          ar: "أول مثال يعمل في دقائق لتعريفك بالأداة.",
          en: "A first working example in minutes introducing the tool.",
        },
      },
      {
        term: "parameter",
        termAr: "معامل / مُدخل",
        definition: {
          ar: "قيمة تمررها للدالة لتتحكم في سلوكها.",
          en: "A value you pass to a function to control its behavior.",
        },
      },
      {
        term: "returns",
        termAr: "يُعيد / المخرجات",
        definition: {
          ar: "قسم يصف ما تعيده الدالة بعد تنفيذها.",
          en: "The section describing what a function gives back.",
        },
      },
      {
        term: "default",
        termAr: "افتراضي",
        definition: {
          ar: "القيمة المستخدمة إن لم تحدد قيمة بنفسك.",
          en: "The value used if you do not specify one yourself.",
        },
      },
      {
        term: "deprecated",
        termAr: "مهجور / سيُحذف",
        definition: {
          ar: "ميزة قديمة لا تستخدمها لأنها ستُزال قريبًا.",
          en: "An old feature not to use because it will be removed soon.",
        },
      },
      {
        term: "optional",
        termAr: "اختياري",
        definition: {
          ar: "معامل يمكنك تركه دون تحديد.",
          en: "A parameter you may leave unspecified.",
        },
      },
      {
        term: "install",
        termAr: "يُثبّت",
        definition: {
          ar: "ينزّل المكتبة ويجهزها للاستخدام.",
          en: "To download a library and prepare it for use.",
        },
      },
      {
        term: "example",
        termAr: "مثال",
        definition: {
          ar: "كود جاهز يوضح الاستخدام العملي.",
          en: "Ready code showing practical usage.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Installation: pip install transformers\nQuickstart: Load a pretrained model in three lines of code.\nmodel.fit(X, y, epochs=10, batch_size=32)\nReturns: history object with training loss per epoch.",
    quiz: [
      {
        questionAr: "ماذا تعني deprecated؟",
        questionEn: "What does deprecated mean?",
        optionsAr: [
          "ميزة مهجورة ستُحذف قريبًا",
          "ميزة جديدة تجريبية في معظم الحالات العملية المعتادة",
          "ميزة مدفوعة فقط",
          "ميزة سريعة جدًا",
        ],
        optionsEn: [
          "An abandoned feature to be removed soon",
          "A new experimental feature in most usual practical cases",
          "A paid-only feature",
          "A very fast feature",
        ],
        answer: 0,
        explanationAr: "deprecated تحذير بأن الميزة ستُزال، فاستخدم البديل.",
        explanationEn:
          "Deprecated warns the feature will be removed; use the alternative.",
      },
      {
        questionAr: "أين تجد معاملات دالة محددة؟",
        questionEn: "Where do you find a specific function's parameters?",
        optionsAr: [
          "Quickstart",
          "API Reference",
          "Overview",
          "Installation في معظم الحالات العملية المعتادة",
        ],
        optionsEn: [
          "Quickstart",
          "API Reference",
          "Overview",
          "Installation in most usual practical cases",
        ],
        answer: 1,
        explanationAr: "مرجع API فيه التوقيع والمعاملات والمخرجات.",
        explanationEn:
          "The API reference holds signature, parameters, and returns.",
      },
      {
        questionAr: "في epochs=10، الرقم 10 هو:",
        questionEn: "In epochs=10, the number 10 is:",
        optionsAr: [
          "عدد الأخطاء",
          "حجم البيانات",
          "القيمة الافتراضية",
          "رقم الإصدار",
        ],
        optionsEn: [
          "The number of errors",
          "The data size",
          "The default value",
          "The version number",
        ],
        answer: 2,
        explanationAr:
          "القيمة بعد علامة التساوي هي الافتراضية إن لم تحدد غيرها.",
        explanationEn:
          "The value after equals is the default if you specify nothing else.",
      },
      {
        questionAr: "أفضل بداية مع مكتبة جديدة:",
        questionEn: "The best start with a new library:",
        optionsAr: [
          "قراءة كل التوثيق أولًا",
          "ترجمة كل صفحة للعربية",
          "حفظ أسماء كل الدوال",
          "تشغيل مثال Quickstart",
        ],
        optionsEn: [
          "Read all the docs first",
          "Translate every page to Arabic",
          "Memorize all function names",
          "Run the Quickstart example",
        ],
        answer: 3,
        explanationAr: "مثال يعمل أولًا، ثم بحث عند الحاجة.",
        explanationEn: "A working example first, then search as needed.",
      },
    ],
  },
  {
    slug: "error-messages-and-github-issues",
    titleAr:
      "قراءة رسائل الأخطاء وقضايا GitHub (Error Messages & GitHub Issues)",
    titleEn: "Reading Error Messages and GitHub Issues",
    summaryAr:
      "رسالة الخطأ ليست عدوًا بل رسالة مكتوبة بإنجليزية بسيطة تخبرك أين المشكلة ولماذا. تتعلم تشريح Traceback، وفهم أشهر الأخطاء، وقراءة قضايا GitHub وحلولها، وكتابة بحث ذكي عن الخطأ.",
    summaryEn:
      "An error message is not an enemy but a note in simple English telling you where the problem is and why. You learn to dissect a traceback, understand the most common errors, read GitHub issues and their solutions, and write a smart error search.",
    duration: "65 دقيقة",
    source: "https://docs.github.com/en/issues",
    prerequisitesAr: [
      "قراءة التوثيق وتوقيع الدالة من الدرس السابق.",
      "تجربة تشغيل كود ولو بسيطة.",
    ],
    prerequisitesEn: [
      "Reading docs and function signatures from the previous lesson.",
      "Some experience running code, however simple.",
    ],
    objectivesAr: [
      "تشريح رسالة خطأ: نوع الخطأ وسطر حدوثه وسببه.",
      "فهم أشهر الأخطاء: TypeError وValueError وModuleNotFoundError.",
      "قراءة قضية GitHub: المشكلة وخطوات إعادة الإنتاج والحل.",
      "كتابة استعلام بحث فعال عن خطأ.",
    ],
    objectivesEn: [
      "Dissect an error: its type, line, and cause.",
      "Understand common errors: TypeError, ValueError, ModuleNotFoundError.",
      "Read a GitHub issue: problem, reproduction steps, solution.",
      "Write an effective error search query.",
    ],
    explanationAr: [
      "عندما يتعطل برنامجك تظهر رسالة خطأ (Error Message) وتتبع مكدس (Traceback: قائمة الأسطر التي مر بها التنفيذ حتى العطل). معظم المبتدئين يرون جدارًا أحمر فيخافون، بينما المحترف يقرأ آخر سطر أولًا: فيه نوع الخطأ (Error Type) ووصفه، ثم يصعد ليعرف في أي سطر من كوده حدث. رسائل الأخطاء مكتوبة بإنجليزية بسيطة متعمدة؛ إنها رسائل لك لا عليك.",
      "أشهر الأنواع: ModuleNotFoundError يعني مكتبة غير مثبتة، وNameError يعني اسم متغير غير معرف أو مكتوب خطأ، وTypeError يعني عملية على نوع بيانات لا يناسبها كجمع نص ورقم، وValueError يعني قيمة غير مقبولة كتحويل كلمة إلى رقم، وIndexError يعني طلب عنصر خارج حدود القائمة، وKeyError يعني مفتاح غير موجود في قاموس. حفظ هذه الستة يغطي معظم أعطال البداية.",
      "إذا لم تفهم الخطأ، ابحث عنه: انسخ نوع الخطأ ووصفه دون أسماء ملفاتك الخاصة، وأضف اسم المكتبة. وغالبًا تصل إلى قضية GitHub (Issue: تقرير مشكلة في مستودع المشروع) فيها وصف المشكلة وخطوات إعادة إنتاجها (Steps to Reproduce) وردود المشرفين (Maintainers) والحل أو الإصلاح في إصدار لاحق. قراءة القضايا مهارة مهنية بحد ذاتها: تعلمك كيف يصف المحترفون المشاكل بدقة.",
    ],
    explanationEn: [
      "When your program crashes, an error message and a traceback (the list of lines execution passed through until the crash) appear. Most beginners see a red wall and panic, while a professional reads the last line first: it holds the error type and description, then goes up to find which line of their code it happened on. Error messages are deliberately written in simple English; they are messages to you, not against you.",
      "The most common types: ModuleNotFoundError means a library is not installed; NameError means an undefined or misspelled variable; TypeError means an operation on an unsuitable data type, like adding text and number; ValueError means an unacceptable value, like converting a word to a number; IndexError means requesting an element outside a list; KeyError means a missing dictionary key. These six cover most early crashes.",
      "If you do not understand the error, search for it: copy the error type and description without your private file names, and add the library name. You often land on a GitHub issue (a problem report in the project repository) with the problem description, steps to reproduce, maintainer replies, and the solution or fix in a later version. Reading issues is itself a professional skill: it teaches how professionals describe problems precisely.",
    ],
    sections: [
      {
        title: {
          ar: "تشريح رسالة خطأ حقيقية الشكل",
          en: "Dissecting a realistic error message",
        },
        paragraphs: {
          ar: [
            "اقرأ من الأسفل: ValueError يعني قيمة غير مقبولة، والوصف يقول إن X وy أطوال غير متسقة (inconsistent lengths): ألف مقابل تسعمئة. السطر الأوسط يخبرك أن العطل في ملفك train.py سطر 12 عند استدعاء fit. المشكلة واضحة الآن: بياناتك ناقصة مئة تصنيف. لم تحتج قاموسًا؛ احتجت قراءة آخر سطر أولًا.",
            "طريقة القراءة هنا ثابتة في كل البرنامج: أولًا اقرأ النص الإنجليزي كاملًا دون قاموس وحاول التقاط الفكرة العامة، ثم أعد قراءته جملة جملة وابحث عن الفاعل (Subject: من فعل؟) والفعل (Verb: ماذا فعل؟) والمفعول به (Object: على ماذا وقع الفعل؟). أخيرًا ترجم فقط الكلمات التي تمنع الفهم، لا كل كلمة. هذه الطريقة أسرع من الترجمة الحرفية وتبني فهمًا حقيقيًا يبقى معك.",
          ],
          en: [
            "Read from the bottom: ValueError, and the description says X and y have inconsistent lengths: 1000 versus 900. The middle line says the crash is in your train.py line 12 at the fit call. The problem is clear: your data lacks a hundred labels. You needed no dictionary; you needed to read the last line first.",
            "Our reading method stays constant across the program: first read the whole English text without a dictionary and catch the general idea, then reread sentence by sentence finding the subject (who?), the verb (did what?), and the object (to what?). Finally, look up only the words that block understanding, not every word. This is faster than word-by-word translation and builds real, lasting comprehension.",
          ],
        },
        code: {
          language: "text",
          snippet:
            'Traceback (most recent call last):\n  File "train.py", line 12, in <module>\n    model.fit(X, y)\nValueError: X and y have inconsistent lengths: 1000 and 900',
          explanation: {
            ar: "اقرأ هذا النص بصوت مرتفع مرة، ثم غطِّ الشرح العربي وحاول أن تقول معناه بالعربية من ذاكرتك. إن نجحت في الفكرة العامة فأنت على الطريق الصحيح حتى لو فاتتك كلمة أو كلمتان.",
            en: "Read this text aloud once, then cover the Arabic explanation and say its meaning in Arabic from memory. If you got the general idea, you are on the right track even if you missed a word or two.",
          },
        },
      },
      {
        title: {
          ar: "قضية GitHub نموذجية",
          en: "A typical GitHub issue",
        },
        paragraphs: {
          ar: [
            "بنية قضية احترافية: عنوان يلخص، خطوات إعادة إنتاج، المتوقع (Expected) مقابل الفعلي (Actual). كلمة cryptic تعني غامضًا مبهمًا. عندما تكتب قضيتك بهذا الشكل يرد عليك المشرفون بسرعة لأنك وفرت عليهم التخمين. ولاحظ أن قراءة قضايا الآخرين تعلمك مفردات وصف المشاكل قبل أن تحتاج كتابتها.",
            "جدول المفردات التالي هو قلب الدرس: كل مصطلح إنجليزي مع معناه العربي ومثال إنجليزي قصير. لا تحفظ الجدول دفعة واحدة؛ اقرأ كل مصطلح داخل مثاله، ثم اصنع جملة من عندك عن مشروعك أو دراستك. الكلمة التي تستخدمها في جملة من صنعك تثبت في الذاكرة أضعاف الكلمة التي تقرؤها فقط.",
          ],
          en: [
            "A professional issue structure: summarizing title, steps to reproduce, expected versus actual. Cryptic means obscure. Write your issue this way and maintainers reply quickly because you saved them guessing. Reading others' issues teaches problem-description vocabulary before you need to write it.",
            "The vocabulary table below is the heart of the lesson: each English term with its Arabic meaning and a short English example. Do not memorize the table at once; read each term inside its example, then make your own sentence about your project or studies. A word you use in your own sentence sticks far better than one you only read.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Title: ValueError when training on empty dataset\nSteps to reproduce: load empty.csv, call model.fit(X, y)\nExpected: a clear error message\nActual: cryptic crash with no message",
          explanation: {
            ar: "لاحظ المصطلحات الجديدة داخل هذا النص وحاول تخمين معناها من السياق قبل النظر إلى الجدول. التخمين من السياق مهارة أساسية عند قراءة التوثيق والأوراق البحثية.",
            en: "Notice the new terms inside this text and guess their meaning from context before looking at the table. Guessing from context is a core skill when reading documentation and research papers.",
          },
        },
        table: {
          title: {
            ar: "جدول مفردات الدرس (Vocabulary)",
            en: "Lesson vocabulary table",
          },
          headers: {
            ar: ["المصطلح الإنجليزي", "المعنى بالعربية", "مثال إنجليزي"],
            en: ["English term", "Meaning in English", "English example"],
          },
          rows: [
            {
              cellsAr: [
                "traceback",
                "تتبع المكدس",
                "Read the last line of the traceback first.",
              ],
              cellsEn: [
                "traceback",
                "The list of execution lines up to the crash.",
                "Read the last line of the traceback first.",
              ],
            },
            {
              cellsAr: [
                "issue",
                "قضية / تقرير مشكلة",
                "Open an issue with steps to reproduce.",
              ],
              cellsEn: [
                "issue",
                "A problem report or feature request in a GitHub repository.",
                "Open an issue with steps to reproduce.",
              ],
            },
            {
              cellsAr: [
                "reproduce",
                "يعيد إنتاج المشكلة",
                "I can reproduce the bug with this code.",
              ],
              cellsEn: [
                "reproduce",
                "To make the error happen again with clear steps.",
                "I can reproduce the bug with this code.",
              ],
            },
            {
              cellsAr: [
                "bug",
                "عطل / خلل",
                "The bug appears only on large datasets.",
              ],
              cellsEn: [
                "bug",
                "A program flaw causing unexpected behavior.",
                "The bug appears only on large datasets.",
              ],
            },
            {
              cellsAr: [
                "fix",
                "يُصلح / إصلاح",
                "The fix was released in version 1.2.",
              ],
              cellsEn: [
                "fix",
                "A solution removing the bug, as verb and noun.",
                "The fix was released in version 1.2.",
              ],
            },
            {
              cellsAr: ["version", "إصدار", "Which version are you using?"],
              cellsEn: [
                "version",
                "A library release number like 1.2.0.",
                "Which version are you using?",
              ],
            },
            {
              cellsAr: ["expected", "متوقع", "Expected a list, got a string."],
              cellsEn: [
                "expected",
                "What should have happened by design.",
                "Expected a list, got a string.",
              ],
            },
            {
              cellsAr: [
                "workaround",
                "حل مؤقت بديل",
                "A workaround is to downgrade the library.",
              ],
              cellsEn: [
                "workaround",
                "A way around a problem until its root is fixed.",
                "A workaround is to downgrade the library.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "رد مشرف وحل",
          en: "A maintainer reply and solution",
        },
        paragraphs: {
          ar: [
            "رد مشرف نموذجي مهذب: شكر على التقرير، أُصلح في الإصدار 1.3، حدّث (upgrade) وأخبرنا إن استمرت المشكلة (persists تعني تستمر). وحل مؤقت بديل: احذف الصفوف الفارغة قبل التدريب. هذه الجمل الثلاث ستراها مئات المرات في GitHub؛ فهمها يفتح لك كنز حلول جاهزة.",
            "أنماط جمل جاهزة للاستخدام الفوري: «I get the following error: ...» وتعني يظهر لي الخطأ التالي: ...، مثال: I get the following error: ValueError.؛ «Steps to reproduce: ...» وتعني خطوات إعادة الإنتاج: ...، مثال: Steps to reproduce: run train.py.؛ «This was fixed in version ...» وتعني أُصلح هذا في الإصدار...، مثال: This was fixed in version 2.1.. انسخ النمط وغيّر الكلمات المتغيرة فقط؛ هكذا يتكلم المحترفون: قوالب ثابتة تملؤها بمحتوى جديد.",
          ],
          en: [
            "A typical polite maintainer reply: thanks for the report, fixed in version 1.3, upgrade and tell us if the issue persists, plus a workaround: drop empty rows before training. You will see these three sentences hundreds of times on GitHub; understanding them unlocks a treasure of ready solutions.",
            "Ready-to-use sentence patterns: 'I get the following error: ...' — for example: I get the following error: ValueError.; 'Steps to reproduce: ...' — for example: Steps to reproduce: run train.py.; 'This was fixed in version ...' — for example: This was fixed in version 2.1.. Copy the pattern and change only the variable words; this is how professionals speak: fixed frames filled with new content.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Thanks for the report! This was fixed in version 1.3.\nPlease upgrade and let us know if the issue persists.\nAs a workaround, you can drop empty rows before training.",
          explanation: {
            ar: "هذا النص الثالث أصعب قليلًا عمدًا: إنه يشبه ما ستواجهه فعلًا في العمل والبحث. لا بأس أن تفهم 70% منه الآن؛ النسبة ترتفع مع كل درس.",
            en: "This third text is deliberately a little harder: it resembles what you will actually face at work and in research. Understanding 70% of it now is fine; the percentage rises with every lesson.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة عملية",
            en: "Practical tip",
          },
          body: {
            ar: "احتفظ بملف «أخطائي» تكتب فيه كل خطأ واجهك وسببه وحله بجملة إنجليزية واحدة؛ بعد شهر يصبح مرجعك الشخصي الأسرع من أي بحث.",
            en: "Keep a 'my errors' file recording each error, its cause, and fix in one English sentence; after a month it becomes your fastest personal reference.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: ماذا تفعل عند خطأ جديد؟",
          en: "Decision: what to do with a new error?",
        },
        headers: {
          ar: ["الموقف", "الاختيار الصحيح", "لماذا"],
          en: ["Situation", "Right choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "آخر سطر واضح السبب",
              "Fix directly",
              "أصلح السبب المذكور في سطرك المحدد",
            ],
            cellsEn: [
              "Last line clearly states the cause",
              "Fix directly",
              "Fix the stated cause on your named line",
            ],
          },
          {
            cellsAr: [
              "نوع خطأ لم تره من قبل",
              "Search the message",
              "ابحث بالنوع والوصف واسم المكتبة",
            ],
            cellsEn: [
              "An error type you have never seen",
              "Search the message",
              "Search type, description, and library name",
            ],
          },
          {
            cellsAr: [
              "الخطأ من داخل المكتبة نفسها",
              "Check GitHub issues",
              "ربما عطل معروف له إصلاح أو حل مؤقت",
            ],
            cellsEn: [
              "Error from inside the library itself",
              "Check GitHub issues",
              "Possibly a known bug with a fix or workaround",
            ],
          },
          {
            cellsAr: [
              "لا تستطيع إعادة إنتاج الخطأ",
              "Add logging",
              "سجّل المدخلات لتعرف متى يحدث بالضبط",
            ],
            cellsEn: [
              "You cannot reproduce the error",
              "Add logging",
              "Log inputs to learn exactly when it happens",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة Traceback من الأعلى والذعر",
          en: "Mistake: reading the traceback top-down in panic",
        },
        body: {
          ar: "المعلومة الأهم في آخر سطر: نوع الخطأ وسببه. ابدأ من الأسفل ثم اصعد إلى سطرك في الكود.",
          en: "The key information is in the last line: error type and cause. Start at the bottom, then go up to your code line.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لصق الخطأ كاملًا في البحث بمساراتك الخاصة",
          en: "Mistake: pasting the whole error with your private paths",
        },
        body: {
          ar: "مسارات ملفاتك وأسماء متغيراتك تشوش نتائج البحث. ابحث بنوع الخطأ ووصفه العام واسم المكتبة فقط.",
          en: "Your file paths and variable names pollute search results. Search only the error type, general description, and library name.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قول «لا يعمل» دون تفاصيل في قضية",
          en: "Mistake: saying 'it doesn't work' without details in an issue",
        },
        body: {
          ar: "المشرفون لا يستطيعون مساعدتك دون خطوات إعادة إنتاج وإصدار المكتبة ورسالة الخطأ كاملة. التفاصيل هي نصف الحل.",
          en: "Maintainers cannot help without reproduction steps, library version, and the full error message. Details are half the solution.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شريح خطأ",
          en: "Exercise: dissect an error",
        },
        prompt: {
          ar: "اشرح بالإنجليزية: ModuleNotFoundError: No module named 'sklearn' عند سطر الاستيراد. ما السبب والحل؟",
          en: "Explain in English: ModuleNotFoundError: No module named 'sklearn' at the import line. Cause and solution?",
        },
        requirements: {
          ar: [
            "اكتب إجابتك بالإنجليزية أولًا ثم اشرح بالعربية إن احتجت.",
            "استخدم مصطلحين على الأقل من مفردات الدرس.",
          ],
          en: [
            "Write your answer in English first, then explain in Arabic if needed.",
            "Use at least two terms from the lesson vocabulary.",
          ],
        },
        hint: {
          ar: "ابدأ بأسهل جملة تعرفها ثم أضف التفاصيل؛ لا تنتظر الجملة الكاملة.",
          en: "Start with the easiest sentence you know, then add details; do not wait for the perfect sentence.",
        },
        solution: {
          language: "text",
          code: "The library scikit-learn is not installed.\nI install it with pip install scikit-learn.",
          explanation: {
            ar: "جملتان: سبب وحل. لاحظ أن اسم التثبيت scikit-learn يختلف عن اسم الاستيراد sklearn، فخ شائع.",
            en: "Two sentences: cause and solution. Note the install name scikit-learn differs from the import name sklearn, a common trap.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكتب قضية قصيرة",
          en: "Exercise: write a mini issue",
        },
        prompt: {
          ar: "اكتب قضية GitHub من أربعة أسطر: عنوان، خطوات إعادة إنتاج، متوقع، فعلي، لمشكلة تتخيلها.",
          en: "Write a four-line GitHub issue: title, steps to reproduce, expected, actual, for an imagined problem.",
        },
        requirements: {
          ar: [
            "اكتب إجابتك بالإنجليزية أولًا ثم اشرح بالعربية إن احتجت.",
            "استخدم مصطلحين على الأقل من مفردات الدرس.",
          ],
          en: [
            "Write your answer in English first, then explain in Arabic if needed.",
            "Use at least two terms from the lesson vocabulary.",
          ],
        },
        hint: {
          ar: "ابدأ بأسهل جملة تعرفها ثم أضف التفاصيل؛ لا تنتظر الجملة الكاملة.",
          en: "Start with the easiest sentence you know, then add details; do not wait for the perfect sentence.",
        },
        solution: {
          language: "text",
          code: "Title: Crash when the dataset has one class\nSteps to reproduce: load one_class.csv, call fit\nExpected: a clear warning\nActual: silent wrong predictions",
          explanation: {
            ar: "بنية احترافية كاملة في أربعة أسطر؛ هكذا تُكتب القضايا التي تُحل بسرعة.",
            en: "A complete professional structure in four lines; this is how quickly-solved issues are written.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اقرأ آخر سطر في Traceback أولًا: النوع والسبب.",
      "ستة أخطاء تغطي معظم أعطال البداية.",
      "قضية GitHub: عنوان وخطوات ومتوقع مقابل فعلي.",
      "ابحث بنوع الخطأ ووصفه واسم المكتبة دون مساراتك.",
    ],
    takeawaysEn: [
      "Read the traceback's last line first: type and cause.",
      "Six errors cover most early crashes.",
      "A GitHub issue: title, steps, expected versus actual.",
      "Search error type, description, and library name without your paths.",
    ],
    glossary: [
      {
        term: "traceback",
        termAr: "تتبع المكدس",
        definition: {
          ar: "قائمة أسطر التنفيذ حتى لحظة العطل.",
          en: "The list of execution lines up to the crash.",
        },
      },
      {
        term: "issue",
        termAr: "قضية / تقرير مشكلة",
        definition: {
          ar: "تقرير مشكلة أو طلب ميزة في مستودع GitHub.",
          en: "A problem report or feature request in a GitHub repository.",
        },
      },
      {
        term: "reproduce",
        termAr: "يعيد إنتاج المشكلة",
        definition: {
          ar: "يجعل الخطأ يحدث مجددًا بخطوات واضحة.",
          en: "To make the error happen again with clear steps.",
        },
      },
      {
        term: "bug",
        termAr: "عطل / خلل",
        definition: {
          ar: "خطأ في البرنامج يسبب سلوكًا غير متوقع.",
          en: "A program flaw causing unexpected behavior.",
        },
      },
      {
        term: "fix",
        termAr: "يُصلح / إصلاح",
        definition: {
          ar: "حل يزيل العطل، فعلًا واسمًا.",
          en: "A solution removing the bug, as verb and noun.",
        },
      },
      {
        term: "version",
        termAr: "إصدار",
        definition: {
          ar: "رقم نسخة المكتبة مثل 1.2.0.",
          en: "A library release number like 1.2.0.",
        },
      },
      {
        term: "expected",
        termAr: "متوقع",
        definition: {
          ar: "ما كان يجب أن يحدث حسب التصميم.",
          en: "What should have happened by design.",
        },
      },
      {
        term: "workaround",
        termAr: "حل مؤقت بديل",
        definition: {
          ar: "طريقة للالتفاف حول المشكلة حتى يُصلح أصلها.",
          en: "A way around a problem until its root is fixed.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'Traceback (most recent call last):\n  File "train.py", line 12, in <module>\n    model.fit(X, y)\nValueError: X and y have inconsistent lengths: 1000 and 900',
    quiz: [
      {
        questionAr: "أين تقرأ أولًا في Traceback؟",
        questionEn: "Where do you read first in a traceback?",
        optionsAr: [
          "آخر سطر: النوع والسبب",
          "أول سطر دائمًا",
          "اسم الملف فقط",
          "لا تقرأه أبدًا",
        ],
        optionsEn: [
          "The last line: type and cause",
          "Always the first line",
          "Only the file name",
          "Never read it",
        ],
        answer: 0,
        explanationAr: "آخر سطر فيه نوع الخطأ ووصفه المباشر.",
        explanationEn:
          "The last line holds the error type and direct description.",
      },
      {
        questionAr: "ModuleNotFoundError يعني:",
        questionEn: "ModuleNotFoundError means:",
        optionsAr: [
          "البيانات فارغة في معظم الحالات العملية المعتادة",
          "مكتبة غير مثبتة",
          "القائمة قصيرة",
          "المفتاح مفقود",
        ],
        optionsEn: [
          "Data is empty",
          "A library is not installed",
          "The list is short in most usual practical cases",
          "A key is missing",
        ],
        answer: 1,
        explanationAr: "المكتبة غير موجودة في البيئة وتحتاج تثبيتًا.",
        explanationEn:
          "The library is absent from the environment and needs installing.",
      },
      {
        questionAr: "ما أهم عنصر في قضية GitHub جيدة؟",
        questionEn:
          "What is the most important element of a good GitHub issue?",
        optionsAr: [
          "عنوان طويل مزخرف",
          "اعتذار مطول للمشرفين في معظم الحالات العملية المعتادة",
          "خطوات إعادة إنتاج واضحة",
          "صور كثيرة بلا شرح",
        ],
        optionsEn: [
          "A long decorated title",
          "A long apology to maintainers",
          "Clear steps to reproduce",
          "Many unexplained images",
        ],
        answer: 2,
        explanationAr: "خطوات إعادة الإنتاج تتيح للمشرف رؤية المشكلة بنفسه.",
        explanationEn:
          "Reproduction steps let the maintainer see the problem themselves.",
      },
      {
        questionAr: "workaround تعني:",
        questionEn: "Workaround means:",
        optionsAr: [
          "إصلاح جذري نهائي",
          "حذف المشروع كاملًا في معظم الحالات العملية المعتادة",
          "تحديث إجباري فوري",
          "حل مؤقت يلتف حول المشكلة",
        ],
        optionsEn: [
          "A final root fix",
          "Deleting the whole project in most usual practical cases",
          "A forced immediate update",
          "A temporary way around the problem",
        ],
        answer: 3,
        explanationAr: "حل مؤقت حتى يُصلح أصل المشكلة.",
        explanationEn: "A temporary route until the root problem is fixed.",
      },
    ],
  },
  {
    slug: "reading-paper-abstracts-and-structure",
    titleAr:
      "قراءة ملخصات الأوراق البحثية وبنيتها (Reading Paper Abstracts & Structure)",
    titleEn: "Reading Research Paper Abstracts and Structure",
    summaryAr:
      "الورقة البحثية لها هيكل ثابت: ملخص ومقدمة وأعمال سابقة وطريقة وتجارب وخاتمة. تتعلم قراءة الملخص في ثلاث طبقات، وفهم أفعال الأوراق مثل propose وdemonstrate، وتقييم ادعاءات النتائج نقديًا دون أن تخدعك الأرقام.",
    summaryEn:
      "A research paper has a fixed structure: abstract, introduction, related work, method, experiments, conclusion. You learn to read an abstract in three layers, understand paper verbs like propose and demonstrate, and evaluate result claims critically without being fooled by numbers.",
    duration: "70 دقيقة",
    source: "https://arxiv.org/abs/1706.03762",
    prerequisitesAr: [
      "أنماط الملخص الثلاثة من الدرس الأول.",
      "مفردات التقييم والدقة من الدرس الثاني.",
    ],
    prerequisitesEn: [
      "The three abstract patterns from lesson one.",
      "Evaluation and accuracy vocabulary from lesson two.",
    ],
    objectivesAr: [
      "تسمية أقسام الورقة البحثية ووظيفة كل قسم.",
      "قراءة ملخص في ثلاث طبقات: مشكلة وطريقة ونتيجة.",
      "فهم أفعال الادعاء: propose وshow وdemonstrate وsuggest.",
      "طرح أسئلة نقدية عن أي نتيجة معلنة.",
    ],
    objectivesEn: [
      "Name paper sections and each section's job.",
      "Read an abstract in three layers: problem, method, result.",
      "Understand claim verbs: propose, show, demonstrate, suggest.",
      "Ask critical questions about any reported result.",
    ],
    explanationAr: [
      "الورقة البحثية (Paper) ليست نصًا حرًا؛ هيكلها ثابت عالميًا: الملخص (Abstract) يلخص كل شيء، المقدمة (Introduction) تشرح المشكلة ولماذا تهم، الأعمال السابقة (Related Work) تعرض ما فعله الآخرون، الطريقة (Method) تصف الحل الجديد، التجارب (Experiments) تعرض الأرقام والمقارنات، والخاتمة (Conclusion) تلخص المساهمة وحدودها. معرفة الهيكل تعني أنك تعرف أين تبحث عن كل معلومة قبل قراءة سطر واحد.",
      "قراءة الملخص ثلاث طبقات: أولًا المشكلة، وغالبًا تبدأ بجمل مثل «Existing methods struggle with...» أي الطرق الحالية تعاني من. ثانيًا الطريقة وتبدأ بـ«We propose...» نقترح. ثالثًا النتيجة وفيها أرقام ومقارنة بخط أساس (Baseline). أضف طبقة رابعة عند الخبرة: الحدود، وتبحث عنها في كلمات مثل however وlimitation (قيد/حد). ملخص بلا أرقام أو بلا مقارنة ملخص ضعيف مهما بدت لغته مبهرة.",
      "أفعال الأوراق درجات قوة: suggest تعني يوحي/يشير بخفة، وshow تعني يُظهر، وdemonstrate تعني يبرهن بقوة، وprove تعني يثبت رياضيًا وهي نادرة خارج النظريات. عندما يقول باحث «results suggest» فهو حذر، وعندما يقول «we demonstrate» فهو واثق. قراءة درجة الثقة هذه جزء من فهم العلم لا اللغة فقط، وتحميك من تصديق كل ادعاء تسويقي يلبس ثوب البحث.",
    ],
    explanationEn: [
      "A research paper is not free text; its structure is globally fixed: the abstract summarizes everything, the introduction explains the problem and why it matters, related work presents what others did, the method describes the new solution, experiments show numbers and comparisons, and the conclusion summarizes the contribution and its limits. Knowing the structure means knowing where to look for each piece of information before reading a line.",
      "Reading an abstract has three layers: first the problem, often starting 'Existing methods struggle with...'; second the method, starting 'We propose...'; third the result, with numbers and a baseline comparison. Add a fourth layer with experience: limitations, found near words like however and limitation. An abstract without numbers or comparison is weak however impressive its language sounds.",
      "Paper verbs have strength levels: suggest is light, show is medium, demonstrate is strong, and prove means mathematical proof, rare outside theory. When a researcher writes 'results suggest' they are cautious; 'we demonstrate' is confident. Reading this confidence level is part of understanding science, not just language, and protects you from believing every marketing claim dressed as research.",
    ],
    sections: [
      {
        title: {
          ar: "ملخص كامل الطبقات",
          en: "A full-layered abstract",
        },
        paragraphs: {
          ar: [
            "ثلاث طبقات واضحة: مشكلة (الطرق الحالية بطيئة وتحتاج نماذج كبيرة)، طريقة (بنية خفيفة lightweight قائمة على التقطير distillation)، نتيجة برقم ومقارنة وسرعة. كلمة while هنا تعني «بينما/مع كونها». هذا ملخص قوي لأنه يعطيك رقمًا وخط أساس وكلفة. درّب عينك على التقاط هذه الطبقات في ثوانٍ.",
            "طريقة القراءة هنا ثابتة في كل البرنامج: أولًا اقرأ النص الإنجليزي كاملًا دون قاموس وحاول التقاط الفكرة العامة، ثم أعد قراءته جملة جملة وابحث عن الفاعل (Subject: من فعل؟) والفعل (Verb: ماذا فعل؟) والمفعول به (Object: على ماذا وقع الفعل؟). أخيرًا ترجم فقط الكلمات التي تمنع الفهم، لا كل كلمة. هذه الطريقة أسرع من الترجمة الحرفية وتبني فهمًا حقيقيًا يبقى معك.",
          ],
          en: [
            "Three clear layers: problem (existing methods are slow, need large models), method (lightweight architecture based on distillation), result with number, comparison, and speed. This is a strong abstract because it gives a number, a baseline, and a cost. Train your eye to catch these layers in seconds.",
            "Our reading method stays constant across the program: first read the whole English text without a dictionary and catch the general idea, then reread sentence by sentence finding the subject (who?), the verb (did what?), and the object (to what?). Finally, look up only the words that block understanding, not every word. This is faster than word-by-word translation and builds real, lasting comprehension.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Existing methods for text summarization are slow and require large models. We propose a lightweight architecture based on distillation. Our method achieves 41.2 ROUGE on CNN/DailyMail, outperforming the previous best by 1.3 points while being 5x faster.",
          explanation: {
            ar: "اقرأ هذا النص بصوت مرتفع مرة، ثم غطِّ الشرح العربي وحاول أن تقول معناه بالعربية من ذاكرتك. إن نجحت في الفكرة العامة فأنت على الطريق الصحيح حتى لو فاتتك كلمة أو كلمتان.",
            en: "Read this text aloud once, then cover the Arabic explanation and say its meaning in Arabic from memory. If you got the general idea, you are on the right track even if you missed a word or two.",
          },
        },
      },
      {
        title: {
          ar: "مقدمة ورقة: لماذا تهم المشكلة؟",
          en: "Paper introduction: why the problem matters",
        },
        paragraphs: {
          ar: [
            "مقدمة قصيرة: أهمية عامة (الترجمة الآلية أساسية للتواصل العالمي)، ثم however تقلب الاتجاه (الأنظمة الحالية تفشل في اللغات قليلة الموارد low-resource)، ثم وعد الورقة (نعالج هذه الفجوة gap). عبارة In this paper, we... ستقابلك في كل مقدمة تقريبًا؛ بعدها مباشرة مساهمة الباحثين.",
            "جدول المفردات التالي هو قلب الدرس: كل مصطلح إنجليزي مع معناه العربي ومثال إنجليزي قصير. لا تحفظ الجدول دفعة واحدة؛ اقرأ كل مصطلح داخل مثاله، ثم اصنع جملة من عندك عن مشروعك أو دراستك. الكلمة التي تستخدمها في جملة من صنعك تثبت في الذاكرة أضعاف الكلمة التي تقرؤها فقط.",
          ],
          en: [
            "A mini introduction: general importance (machine translation is essential for global communication), then however flips direction (current systems fail on low-resource languages), then the paper's promise (we address this gap). 'In this paper, we...' appears in nearly every introduction; right after it comes the contribution.",
            "The vocabulary table below is the heart of the lesson: each English term with its Arabic meaning and a short English example. Do not memorize the table at once; read each term inside its example, then make your own sentence about your project or studies. A word you use in your own sentence sticks far better than one you only read.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Machine translation is essential for global communication. However, current systems fail on low-resource languages. In this paper, we address this gap.",
          explanation: {
            ar: "لاحظ المصطلحات الجديدة داخل هذا النص وحاول تخمين معناها من السياق قبل النظر إلى الجدول. التخمين من السياق مهارة أساسية عند قراءة التوثيق والأوراق البحثية.",
            en: "Notice the new terms inside this text and guess their meaning from context before looking at the table. Guessing from context is a core skill when reading documentation and research papers.",
          },
        },
        table: {
          title: {
            ar: "جدول مفردات الدرس (Vocabulary)",
            en: "Lesson vocabulary table",
          },
          headers: {
            ar: ["المصطلح الإنجليزي", "المعنى بالعربية", "مثال إنجليزي"],
            en: ["English term", "Meaning in English", "English example"],
          },
          rows: [
            {
              cellsAr: [
                "propose",
                "يقترح",
                "We propose a simpler architecture.",
              ],
              cellsEn: [
                "propose",
                "To present a new method or idea in a paper.",
                "We propose a simpler architecture.",
              ],
            },
            {
              cellsAr: [
                "related work",
                "الأعمال السابقة",
                "Related work covers attention models.",
              ],
              cellsEn: [
                "related work",
                "The section presenting others' related research.",
                "Related work covers attention models.",
              ],
            },
            {
              cellsAr: [
                "baseline",
                "خط الأساس",
                "We compare against a strong baseline.",
              ],
              cellsEn: [
                "baseline",
                "The simplest model or method for fair comparison.",
                "We compare against a strong baseline.",
              ],
            },
            {
              cellsAr: [
                "demonstrate",
                "يبرهن / يُظهر بقوة",
                "Experiments demonstrate clear gains.",
              ],
              cellsEn: [
                "demonstrate",
                "To show by experiment with high confidence.",
                "Experiments demonstrate clear gains.",
              ],
            },
            {
              cellsAr: [
                "suggest",
                "يوحي / يشير",
                "Results suggest the method generalizes.",
              ],
              cellsEn: [
                "suggest",
                "To indicate lightly without a firm claim.",
                "Results suggest the method generalizes.",
              ],
            },
            {
              cellsAr: [
                "limitation",
                "قيد / حدّ",
                "A limitation is the large memory use.",
              ],
              cellsEn: [
                "limitation",
                "A weakness or condition beyond which the method fails.",
                "A limitation is the large memory use.",
              ],
            },
            {
              cellsAr: [
                "contribution",
                "مساهمة",
                "Our main contribution is speed.",
              ],
              cellsEn: [
                "contribution",
                "The new addition a paper provides.",
                "Our main contribution is speed.",
              ],
            },
            {
              cellsAr: [
                "state of the art",
                "الأحدث والأفضل",
                "We achieve state-of-the-art accuracy.",
              ],
              cellsEn: [
                "state of the art",
                "The best known result so far on a task, shortened SOTA.",
                "We achieve state-of-the-art accuracy.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خاتمة وحدود صادقة",
          en: "An honest conclusion with limitations",
        },
        paragraphs: {
          ar: [
            "خاتمة نموذجية: In conclusion أي في الختام، تلخيص الإنجاز، ثم حدّ صادق (اختُبر على الإنجليزية فقط)، ثم عمل مستقبلي (Future work). الورقة التي تعترف بحدودها أجدر بالثقة من التي تدعي الكمال. وابحث دائمًا عن قسم Limitations إن وجد قبل اعتماد طريقة في مشروعك.",
            "أنماط جمل جاهزة للاستخدام الفوري: «Existing methods struggle with ...» وتعني الطرق الحالية تعاني من...، مثال: Existing methods struggle with long texts.؛ «In this paper, we ...» وتعني في هذه الورقة، نحن...، مثال: In this paper, we propose a faster method.؛ «Future work will explore ...» وتعني سيستكشف العمل المستقبلي...، مثال: Future work will explore other languages.. انسخ النمط وغيّر الكلمات المتغيرة فقط؛ هكذا يتكلم المحترفون: قوالب ثابتة تملؤها بمحتوى جديد.",
          ],
          en: [
            "A typical conclusion: In conclusion, summary of achievement, then an honest limitation (tested only on English), then future work. A paper admitting its limits deserves more trust than one claiming perfection. Always look for a Limitations section before adopting a method in your project.",
            "Ready-to-use sentence patterns: 'Existing methods struggle with ...' — for example: Existing methods struggle with long texts.; 'In this paper, we ...' — for example: In this paper, we propose a faster method.; 'Future work will explore ...' — for example: Future work will explore other languages.. Copy the pattern and change only the variable words; this is how professionals speak: fixed frames filled with new content.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "In conclusion, our approach improves accuracy with less data. A limitation is that it was tested only on English. Future work will explore other languages.",
          explanation: {
            ar: "هذا النص الثالث أصعب قليلًا عمدًا: إنه يشبه ما ستواجهه فعلًا في العمل والبحث. لا بأس أن تفهم 70% منه الآن؛ النسبة ترتفع مع كل درس.",
            en: "This third text is deliberately a little harder: it resembles what you will actually face at work and in research. Understanding 70% of it now is fine; the percentage rises with every lesson.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة عملية",
            en: "Practical tip",
          },
          body: {
            ar: "اقرأ ملخصًا واحدًا يوميًا من arXiv في مجالك واكتب طبقاته الثلاث في ثلاثة أسطر إنجليزية؛ بعد شهر ستقرأ الملخصات في دقيقة واحدة.",
            en: "Read one arXiv abstract daily in your field and write its three layers in three English lines; after a month you will read abstracts in one minute.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: أي قسم تقرأ لهدفك؟",
          en: "Decision: which section for your goal?",
        },
        headers: {
          ar: ["الموقف", "الاختيار الصحيح", "لماذا"],
          en: ["Situation", "Right choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "هل الورقة تهمك أصلًا؟",
              "Abstract",
              "المشكلة والطريقة والنتيجة في فقرة",
            ],
            cellsEn: [
              "Does the paper matter to you at all?",
              "Abstract",
              "Problem, method, and result in one paragraph",
            ],
          },
          {
            cellsAr: [
              "تريد فهم الفكرة دون معادلات",
              "Introduction + Figures",
              "الشرح والرسوم قبل التفاصيل الرياضية",
            ],
            cellsEn: [
              "Understand the idea without equations",
              "Introduction + Figures",
              "Explanation and figures before math details",
            ],
          },
          {
            cellsAr: [
              "تريد الحكم على صدق النتائج",
              "Experiments + Limitations",
              "الأرقام وخطوط الأساس والحدود معًا",
            ],
            cellsEn: [
              "Judge whether results are honest",
              "Experiments + Limitations",
              "Numbers, baselines, and limitations together",
            ],
          },
          {
            cellsAr: [
              "تريد معرفة من سبقهم",
              "Related Work",
              "خريطة المجال وأهم الأسماء",
            ],
            cellsEn: [
              "Know who came before them",
              "Related Work",
              "A map of the field and key names",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصديق رقم بلا خط أساس",
          en: "Mistake: believing a number without a baseline",
        },
        body: {
          ar: "دقة 95% قد تكون رائعة أو تافهة حسب المهمة وخط الأساس. اسأل دائمًا: مقارنة بماذا؟ وعلى أي بيانات؟",
          en: "95% accuracy may be great or trivial depending on task and baseline. Always ask: compared to what? On which data?",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة الطريقة قبل الملخص والمقدمة",
          en: "Mistake: reading the method before abstract and introduction",
        },
        body: {
          ar: "الطريقة مليئة بالرموز والتفاصيل؛ دون فهم المشكلة أولًا ستبدو طلاسم. الفكرة قبل المعادلات دائمًا.",
          en: "The method is full of symbols and details; without the problem first it looks like magic. Idea before equations, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين suggest وprove",
          en: "Mistake: confusing suggest with prove",
        },
        body: {
          ar: "suggest إشارة حذرة وprove إثبات رياضي. درجة فعل الادعاء تخبرك بثقة الباحثين الحقيقية في نتيجتهم.",
          en: "Suggest is a cautious indication; prove is mathematical proof. The claim verb's strength tells you the researchers' real confidence.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فكك ملخصًا",
          en: "Exercise: unpack an abstract",
        },
        prompt: {
          ar: "حدد طبقات المشكلة والطريقة والنتيجة في: Current chatbots forget long conversations. We propose a memory module. It improves answer quality by 18% over the baseline.",
          en: "Identify problem, method, and result layers in: Current chatbots forget long conversations. We propose a memory module. It improves answer quality by 18% over the baseline.",
        },
        requirements: {
          ar: [
            "اكتب إجابتك بالإنجليزية أولًا ثم اشرح بالعربية إن احتجت.",
            "استخدم مصطلحين على الأقل من مفردات الدرس.",
          ],
          en: [
            "Write your answer in English first, then explain in Arabic if needed.",
            "Use at least two terms from the lesson vocabulary.",
          ],
        },
        hint: {
          ar: "ابدأ بأسهل جملة تعرفها ثم أضف التفاصيل؛ لا تنتظر الجملة الكاملة.",
          en: "Start with the easiest sentence you know, then add details; do not wait for the perfect sentence.",
        },
        solution: {
          language: "text",
          code: "Problem: chatbots forget long conversations.\nMethod: a memory module.\nResult: 18% better than the baseline.",
          explanation: {
            ar: "ثلاثة أسطر إنجليزية تلخص أي ورقة؛ هذا هو تمرينك الدائم مع كل ملخص جديد.",
            en: "Three English lines summarize any paper; this is your permanent drill with every new abstract.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أسئلة نقدية",
          en: "Exercise: critical questions",
        },
        prompt: {
          ar: "ورقة تدعي دقة 99%. اكتب ثلاثة أسئلة نقدية بالإنجليزية قبل تصديقها.",
          en: "A paper claims 99% accuracy. Write three critical questions in English before believing it.",
        },
        requirements: {
          ar: [
            "اكتب إجابتك بالإنجليزية أولًا ثم اشرح بالعربية إن احتجت.",
            "استخدم مصطلحين على الأقل من مفردات الدرس.",
          ],
          en: [
            "Write your answer in English first, then explain in Arabic if needed.",
            "Use at least two terms from the lesson vocabulary.",
          ],
        },
        hint: {
          ar: "ابدأ بأسهل جملة تعرفها ثم أضف التفاصيل؛ لا تنتظر الجملة الكاملة.",
          en: "Start with the easiest sentence you know, then add details; do not wait for the perfect sentence.",
        },
        solution: {
          language: "text",
          code: "Compared to which baseline?\nOn which dataset was it tested?\nWhat are the limitations?",
          explanation: {
            ar: "ثلاثة أسئلة قصيرة تحميك من معظم الادعاءات المبالغ فيها في البحث والتسويق معًا.",
            en: "Three short questions protect you from most exaggerated claims in research and marketing alike.",
          },
        },
      },
    ],
    takeawaysAr: [
      "هيكل الورقة ثابت: ملخص، مقدمة، أعمال سابقة، طريقة، تجارب، خاتمة.",
      "الملخص ثلاث طبقات: مشكلة، طريقة، نتيجة برقم ومقارنة.",
      "أفعال الادعاء درجات: suggest أخف من demonstrate.",
      "لا رقم بلا خط أساس وبيانات وحدود.",
    ],
    takeawaysEn: [
      "Paper structure is fixed: abstract, introduction, related work, method, experiments, conclusion.",
      "An abstract has three layers: problem, method, numeric result with comparison.",
      "Claim verbs have levels: suggest is lighter than demonstrate.",
      "No number without a baseline, dataset, and limitations.",
    ],
    glossary: [
      {
        term: "propose",
        termAr: "يقترح",
        definition: {
          ar: "يقدم طريقة أو فكرة جديدة في الورقة.",
          en: "To present a new method or idea in a paper.",
        },
      },
      {
        term: "related work",
        termAr: "الأعمال السابقة",
        definition: {
          ar: "قسم يعرض أبحاث الآخرين ذات الصلة.",
          en: "The section presenting others' related research.",
        },
      },
      {
        term: "baseline",
        termAr: "خط الأساس",
        definition: {
          ar: "أبسط نموذج أو طريقة للمقارنة العادلة.",
          en: "The simplest model or method for fair comparison.",
        },
      },
      {
        term: "demonstrate",
        termAr: "يبرهن / يُظهر بقوة",
        definition: {
          ar: "يثبت بالتجربة بثقة عالية.",
          en: "To show by experiment with high confidence.",
        },
      },
      {
        term: "suggest",
        termAr: "يوحي / يشير",
        definition: {
          ar: "يدل بخفة دون ادعاء قاطع.",
          en: "To indicate lightly without a firm claim.",
        },
      },
      {
        term: "limitation",
        termAr: "قيد / حدّ",
        definition: {
          ar: "نقطة ضعف أو شرط لا تعمل الطريقة خارجه.",
          en: "A weakness or condition beyond which the method fails.",
        },
      },
      {
        term: "contribution",
        termAr: "مساهمة",
        definition: {
          ar: "الإضافة الجديدة التي تقدمها الورقة.",
          en: "The new addition a paper provides.",
        },
      },
      {
        term: "state of the art",
        termAr: "الأحدث والأفضل",
        definition: {
          ar: "أفضل نتيجة معروفة حتى الآن في مهمة ما، ويُختصر SOTA.",
          en: "The best known result so far on a task, shortened SOTA.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Existing methods are slow and require large models.\nWe propose a lightweight architecture based on distillation.\nOur method outperforms the previous best by 1.3 points\nwhile being 5x faster.",
    quiz: [
      {
        questionAr: "أين تجد خريطة أبحاث الآخرين؟",
        questionEn: "Where do you find the map of others' research?",
        optionsAr: [
          "Related Work",
          "Experiments في معظم الحالات العملية المعتادة",
          "Conclusion",
          "Abstract",
        ],
        optionsEn: [
          "Related Work",
          "Experiments in most usual practical cases",
          "Conclusion",
          "Abstract",
        ],
        answer: 0,
        explanationAr: "قسم الأعمال السابقة يعرض ما فعله الآخرون.",
        explanationEn: "Related work presents what others did.",
      },
      {
        questionAr: "أي فعل ادعاء أضعف؟",
        questionEn: "Which claim verb is weakest?",
        optionsAr: ["demonstrate", "suggest", "prove", "show"],
        optionsEn: ["demonstrate", "suggest", "prove", "show"],
        answer: 1,
        explanationAr: "suggest إشارة حذرة خفيفة.",
        explanationEn: "Suggest is a light, cautious indication.",
      },
      {
        questionAr: "ملخص قوي يجب أن يحتوي:",
        questionEn: "A strong abstract should contain:",
        optionsAr: [
          "كلمات صعبة كثيرة فقط في معظم الحالات العملية المعتادة",
          "مدحًا ذاتيًا مطولًا",
          "أرقامًا ومقارنة بخط أساس",
          "قائمة مراجع كاملة",
        ],
        optionsEn: [
          "Only many difficult words in most usual practical cases",
          "Long self-praise",
          "Numbers and a baseline comparison",
          "A complete reference list",
        ],
        answer: 2,
        explanationAr: "الرقم والمقارنة هما دليل الادعاء.",
        explanationEn: "Number and comparison are the claim's evidence.",
      },
      {
        questionAr: "عبارة Future work تعني:",
        questionEn: "The phrase Future work means:",
        optionsAr: [
          "عملًا أنجز وانتهى في معظم الحالات العملية المعتادة",
          "خطأ في الورقة",
          "اسم مؤتمر قادم",
          "ما سيُستكشف لاحقًا",
        ],
        optionsEn: [
          "Work already finished",
          "An error in the paper",
          "A coming conference name in most usual practical cases",
          "What will be explored later",
        ],
        answer: 3,
        explanationAr: "العمل المستقبلي خطط الباحثين التالية.",
        explanationEn: "Future work is the researchers' next plans.",
      },
    ],
  },
  {
    slug: "math-ml-notation-in-english",
    titleAr:
      "الرموز الرياضية ورموز تعلم الآلة بالإنجليزية (Math & ML Notation in English)",
    titleEn: "Math and ML Notation in English",
    summaryAr:
      "المعادلات لغة عالمية لكن قراءتها بصوت مرتفع وشرحها يحتاج إنجليزية: كيف تقول x تربيع ومجموع ومشتقة واحتمال، وكيف تفهم رموز الأوراق مثل θ و∇ وargmax، وكيف تصف معادلة كاملة بجملة إنجليزية سليمة.",
    summaryEn:
      "Equations are a universal language, but reading them aloud and explaining them needs English: how to say x squared, sum, derivative, and probability, how to understand paper symbols like θ, ∇, and argmax, and how to describe a full equation in a sound English sentence.",
    duration: "65 دقيقة",
    source: "https://www.deeplearningbook.org/",
    prerequisitesAr: [
      "قراءة الملخصات وبنية الورقة من الدرس السابق.",
      "حساب مدرسي بسيط: جمع وضرب وأسس.",
    ],
    prerequisitesEn: [
      "Reading abstracts and paper structure from the previous lesson.",
      "Simple school arithmetic: addition, multiplication, powers.",
    ],
    objectivesAr: [
      "نطق العمليات والرموز الأساسية بالإنجليزية.",
      "فهم رموز تعلم الآلة: θ و∇ وΣ وargmax وsoftmax.",
      "وصف معادلة كاملة بجملة إنجليزية.",
      "قراءة جدول رموز (Notation) في أول ورقة.",
    ],
    objectivesEn: [
      "Pronounce basic operations and symbols in English.",
      "Understand ML symbols: θ, ∇, Σ, argmax, softmax.",
      "Describe a full equation in an English sentence.",
      "Read a notation table at a paper's start.",
    ],
    explanationAr: [
      "الرياضيات في الأوراق تُكتب بالرموز لكن تُشرح بالإنجليزية حولها، ومن لا يعرف أسماء الرموز يتعثر في الشرح والمقابلات والعروض. الأساسيات: x squared تعني x تربيع، وsquare root الجذر التربيعي، وsum المجموع ورمزه Σ، وproduct حاصل الضرب، وfraction الكسر، وequals يساوي، وapproximately يساوي تقريبًا ورمزها ≈، وgreater than أكبر من. هذه الكلمات تفتح لك شرح أي معادلة بسيطة.",
      "رموز تعلم الآلة المتكررة: θ (ثيتا) تمثل معاملات النموذج، و∇ (نابلا) تعني التدرج (Gradient: اتجاه أسرع زيادة للخسارة، ونمشي عكسه لتقليلها)، وargmax تعني القيمة التي تعطي أكبر نتيجة، وsoftmax دالة تحول الأرقام إلى احتمالات مجموعها واحد، وP(y|x) تُقرأ احتمال y بشرط x أي توقع التصنيف given المدخلات. وكلمة given هنا تعني «بشرط/بمعرفة» وهي مفتاح قراءة الاحتمالات.",
      "الأوراق الجيدة تضع جدول رموز (Notation) في أولها يعرّف كل رمز. اقرأه قبل الطريقة وستتحول المعادلات من طلاسم إلى جمل مختصرة. وعند وصف معادلة: ابدأ بـ«The loss is defined as...» أي تُعرَّف الخسارة بأنها، ثم اذكر المكونات بترتيبها. وعبارة «where x denotes...» تعني حيث يدل x على، وهي أشهر جملة شرح رموز في الأوراق.",
    ],
    explanationEn: [
      "Math in papers is written in symbols but explained in English around it; whoever does not know symbol names stumbles in explanations, interviews, and presentations. Basics: x squared, square root, sum (Σ), product, fraction, equals, approximately (≈), greater than. These words unlock explaining any simple equation.",
      "Recurring ML symbols: θ (theta) represents model parameters; ∇ (nabla) means gradient (direction of fastest loss increase; we walk opposite to reduce it); argmax means the value giving the largest result; softmax turns numbers into probabilities summing to one; P(y|x) reads probability of y given x, the predicted class given inputs. Given here means conditioned on, the key to reading probabilities.",
      "Good papers put a notation table early defining every symbol. Read it before the method and equations turn from magic into short sentences. Describing an equation: start 'The loss is defined as...', then list components in order. 'Where x denotes...' is the most famous symbol-explaining sentence in papers.",
    ],
    sections: [
      {
        title: {
          ar: "نطق معادلات بسيطة",
          en: "Pronouncing simple equations",
        },
        paragraphs: {
          ar: [
            "أربع قراءات أساسية: يساوي equals، ضرب times، زائد plus، تربيع squared، الجذر التربيعي square root، والاحتمال بشرط given. معادلة الخط المستقيم y=wx+b هي قلب الانحدار الخطي (Linear Regression) وأول نموذج في تعلم الآلة. إذا نطقت هذه بثقة، نطقت نصف معادلات الأوراق.",
            "طريقة القراءة هنا ثابتة في كل البرنامج: أولًا اقرأ النص الإنجليزي كاملًا دون قاموس وحاول التقاط الفكرة العامة، ثم أعد قراءته جملة جملة وابحث عن الفاعل (Subject: من فعل؟) والفعل (Verb: ماذا فعل؟) والمفعول به (Object: على ماذا وقع الفعل؟). أخيرًا ترجم فقط الكلمات التي تمنع الفهم، لا كل كلمة. هذه الطريقة أسرع من الترجمة الحرفية وتبني فهمًا حقيقيًا يبقى معك.",
          ],
          en: [
            "Four basic readings: equals, times, plus, squared, square root, and probability given. The line equation y=wx+b is the heart of linear regression, the first ML model. Pronounce these confidently and you can pronounce half of paper equations.",
            "Our reading method stays constant across the program: first read the whole English text without a dictionary and catch the general idea, then reread sentence by sentence finding the subject (who?), the verb (did what?), and the object (to what?). Finally, look up only the words that block understanding, not every word. This is faster than word-by-word translation and builds real, lasting comprehension.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "y = wx + b  ->  y equals w times x plus b\nx^2        ->  x squared\nsqrt(x)    ->  the square root of x\nP(y|x)     ->  probability of y given x",
          explanation: {
            ar: "اقرأ هذا النص بصوت مرتفع مرة، ثم غطِّ الشرح العربي وحاول أن تقول معناه بالعربية من ذاكرتك. إن نجحت في الفكرة العامة فأنت على الطريق الصحيح حتى لو فاتتك كلمة أو كلمتان.",
            en: "Read this text aloud once, then cover the Arabic explanation and say its meaning in Arabic from memory. If you got the general idea, you are on the right track even if you missed a word or two.",
          },
        },
      },
      {
        title: {
          ar: "شرح معادلة خسارة",
          en: "Explaining a loss equation",
        },
        paragraphs: {
          ar: [
            "ثلاث جمل شرح نموذجية: تُعرَّف الخسارة بأنها متوسط مربع الخطأ، حيث y التصنيف الحقيقي وy-hat (تُقرأ واي هات، والقبعة تعني تقديرًا) التنبؤ، ونقلل الخسارة بالانحدار التدرجي (Gradient Descent: النزول عكس التدرج خطوة خطوة). كلمة average تعني المتوسط، وminimize تعني يقلل إلى أدنى حد.",
            "جدول المفردات التالي هو قلب الدرس: كل مصطلح إنجليزي مع معناه العربي ومثال إنجليزي قصير. لا تحفظ الجدول دفعة واحدة؛ اقرأ كل مصطلح داخل مثاله، ثم اصنع جملة من عندك عن مشروعك أو دراستك. الكلمة التي تستخدمها في جملة من صنعك تثبت في الذاكرة أضعاف الكلمة التي تقرؤها فقط.",
          ],
          en: [
            "Three model explanation sentences: the loss is defined as the average squared error, where y is the true label and y-hat (the hat means an estimate) is the prediction, and we minimize the loss with gradient descent. Average and minimize are everyday paper words.",
            "The vocabulary table below is the heart of the lesson: each English term with its Arabic meaning and a short English example. Do not memorize the table at once; read each term inside its example, then make your own sentence about your project or studies. A word you use in your own sentence sticks far better than one you only read.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "The loss is defined as the average squared error.\nwhere y is the true label and y-hat is the prediction.\nWe minimize the loss with gradient descent.",
          explanation: {
            ar: "لاحظ المصطلحات الجديدة داخل هذا النص وحاول تخمين معناها من السياق قبل النظر إلى الجدول. التخمين من السياق مهارة أساسية عند قراءة التوثيق والأوراق البحثية.",
            en: "Notice the new terms inside this text and guess their meaning from context before looking at the table. Guessing from context is a core skill when reading documentation and research papers.",
          },
        },
        table: {
          title: {
            ar: "جدول مفردات الدرس (Vocabulary)",
            en: "Lesson vocabulary table",
          },
          headers: {
            ar: ["المصطلح الإنجليزي", "المعنى بالعربية", "مثال إنجليزي"],
            en: ["English term", "Meaning in English", "English example"],
          },
          rows: [
            {
              cellsAr: [
                "gradient",
                "التدرج",
                "We update parameters using the gradient.",
              ],
              cellsEn: [
                "gradient",
                "Direction of fastest loss increase, symbol ∇.",
                "We update parameters using the gradient.",
              ],
            },
            {
              cellsAr: [
                "parameter",
                "معامل",
                "The model has millions of parameters.",
              ],
              cellsEn: [
                "parameter",
                "An internal value the model learns, often θ.",
                "The model has millions of parameters.",
              ],
            },
            {
              cellsAr: [
                "probability",
                "احتمال",
                "The probability of rain is 0.8.",
              ],
              cellsEn: [
                "probability",
                "A number between zero and one expressing chance.",
                "The probability of rain is 0.8.",
              ],
            },
            {
              cellsAr: ["sum", "مجموع", "The sum of probabilities equals one."],
              cellsEn: [
                "sum",
                "The result of adding values, symbol Σ.",
                "The sum of probabilities equals one.",
              ],
            },
            {
              cellsAr: ["denote", "يدل على", "We denote the input by x."],
              cellsEn: [
                "denote",
                "To mean a symbol represents something specific.",
                "We denote the input by x.",
              ],
            },
            {
              cellsAr: [
                "approximately",
                "تقريبًا",
                "Accuracy is approximately 90 percent.",
              ],
              cellsEn: [
                "approximately",
                "Close to a value, not exactly equal, symbol ≈.",
                "Accuracy is approximately 90 percent.",
              ],
            },
            {
              cellsAr: [
                "vector",
                "متجه",
                "Each word is a vector of 300 numbers.",
              ],
              cellsEn: [
                "vector",
                "An ordered list of numbers representing a point or features.",
                "Each word is a vector of 300 numbers.",
              ],
            },
            {
              cellsAr: ["dimension", "بُعد", "The embedding dimension is 768."],
              cellsEn: [
                "dimension",
                "The number of elements in a vector or data axes.",
                "The embedding dimension is 768.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "جدول رموز في ورقة",
          en: "A notation table in a paper",
        },
        paragraphs: {
          ar: [
            "جدول رموز قصير: x مدخل، y تصنيف، θ معاملات، D مجموعة بيانات، N عدد الأمثلة، وL(θ) الخسارة دالة في المعاملات (as a function of تعني بوصفها دالة في). قراءة هذا الجدول دقيقتان توفر عليك ساعة تخمين أثناء قراءة الطريقة.",
            "أنماط جمل جاهزة للاستخدام الفوري: «The ... is defined as ...» وتعني يُعرَّف الـ... بأنه...، مثال: The loss is defined as the average error.؛ «where x denotes ...» وتعني حيث يدل x على...، مثال: where x denotes the input vector.؛ «We minimize ... with respect to ...» وتعني نقلل ... بالنسبة إلى...، مثال: We minimize the loss with respect to θ.. انسخ النمط وغيّر الكلمات المتغيرة فقط؛ هكذا يتكلم المحترفون: قوالب ثابتة تملؤها بمحتوى جديد.",
          ],
          en: [
            "A mini notation table: x input, y label, θ parameters, D dataset, N number of examples, L(θ) loss as a function of parameters. Reading this table for two minutes saves an hour of guessing while reading the method.",
            "Ready-to-use sentence patterns: 'The ... is defined as ...' — for example: The loss is defined as the average error.; 'where x denotes ...' — for example: where x denotes the input vector.; 'We minimize ... with respect to ...' — for example: We minimize the loss with respect to θ.. Copy the pattern and change only the variable words; this is how professionals speak: fixed frames filled with new content.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Notation: x = input, y = label, θ = parameters,\nD = dataset, N = number of examples,\nL(θ) = loss as a function of parameters.",
          explanation: {
            ar: "هذا النص الثالث أصعب قليلًا عمدًا: إنه يشبه ما ستواجهه فعلًا في العمل والبحث. لا بأس أن تفهم 70% منه الآن؛ النسبة ترتفع مع كل درس.",
            en: "This third text is deliberately a little harder: it resembles what you will actually face at work and in research. Understanding 70% of it now is fine; the percentage rises with every lesson.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة عملية",
            en: "Practical tip",
          },
          body: {
            ar: "عند قراءة أي معادلة، غطِّها وحاول كتابة معناها بجملة عربية، ثم اكشفها وقارن؛ تحويل الرمز إلى جملة هو الفهم الحقيقي لا النظر إليه.",
            en: "Reading any equation, cover it and write its meaning in an Arabic sentence, then uncover and compare; turning symbols into a sentence is real understanding.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: كيف تتعامل مع معادلة صعبة؟",
          en: "Decision: how to handle a hard equation?",
        },
        headers: {
          ar: ["الموقف", "الاختيار الصحيح", "لماذا"],
          en: ["Situation", "Right choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "رموز غير معرفة في النص",
              "Notation table",
              "جدول الرموز أول الورقة يعرّف كل رمز",
            ],
            cellsEn: [
              "Undefined symbols in the text",
              "Notation table",
              "The notation table defines every symbol",
            ],
          },
          {
            cellsAr: [
              "معادلة طويلة مخيفة",
              "Name the parts",
              "سمِّ كل مكون بالعربية أولًا ثم اجمع المعنى",
            ],
            cellsEn: [
              "A long scary equation",
              "Name the parts",
              "Name each part in Arabic first, then assemble meaning",
            ],
          },
          {
            cellsAr: [
              "تحتاج شرحها في عرض أو مقابلة",
              "Defined as + where",
              "ابدأ بالتعريف ثم اشرح الرموز واحدًا واحدًا",
            ],
            cellsEn: [
              "You must explain it in a talk or interview",
              "Defined as + where",
              "Start with the definition, then explain symbols one by one",
            ],
          },
          {
            cellsAr: [
              "المعادلة خارج مستواك الآن",
              "Skip and return",
              "افهم الفكرة من النص والرسوم وعد لاحقًا",
            ],
            cellsEn: [
              "The equation is beyond your level now",
              "Skip and return",
              "Grasp the idea from text and figures, return later",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة P(y|x) كقسمة",
          en: "Mistake: reading P(y|x) as division",
        },
        body: {
          ar: "الخط العمودي هنا يعني بشرط given لا قسمة. الاحتمال الشرطي قلب التصنيف: احتمال التصنيف بمعرفة المدخلات.",
          en: "The vertical bar means given, not division. Conditional probability is the heart of classification: probability of the class given the inputs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطق θ كحرف إنجليزي",
          en: "Mistake: pronouncing θ as an English letter",
        },
        body: {
          ar: "θ حرف يوناني اسمه theta ويمثل المعاملات غالبًا، و∇ اسمه nabla أو gradient. أسماء الرموز جزء من لغة المجال.",
          en: "θ is Greek theta, usually parameters; ∇ is nabla or gradient. Symbol names are part of the field's language.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل جدول الرموز",
          en: "Mistake: ignoring the notation table",
        },
        body: {
          ar: "دقيقتان في جدول الرموز توفران ساعة تخمين. كل ورقة تعرّف رموزها بنفسها لأن الرمز الواحد يختلف معناه بين الأوراق.",
          en: "Two minutes on the notation table save an hour of guessing. Each paper defines its own symbols because one symbol's meaning varies across papers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: انطق واشرح",
          en: "Exercise: pronounce and explain",
        },
        prompt: {
          ar: "اكتب بالإنجليزية قراءة: L = (1/N) Σ (y - y-hat)^2 واشرح كل رمز بجملة.",
          en: "Write in English the reading of L = (1/N) Σ (y - y-hat)^2 and explain each symbol in a sentence.",
        },
        requirements: {
          ar: [
            "اكتب إجابتك بالإنجليزية أولًا ثم اشرح بالعربية إن احتجت.",
            "استخدم مصطلحين على الأقل من مفردات الدرس.",
          ],
          en: [
            "Write your answer in English first, then explain in Arabic if needed.",
            "Use at least two terms from the lesson vocabulary.",
          ],
        },
        hint: {
          ar: "ابدأ بأسهل جملة تعرفها ثم أضف التفاصيل؛ لا تنتظر الجملة الكاملة.",
          en: "Start with the easiest sentence you know, then add details; do not wait for the perfect sentence.",
        },
        solution: {
          language: "text",
          code: "L equals one over N times the sum of squared errors.\nN is the number of examples.\ny is the true label; y-hat is the prediction.",
          explanation: {
            ar: "قراءة كاملة لمعادلة خسارة حقيقية؛ هذا مستوى شرح المقابلات والعروض.",
            en: "A complete reading of a real loss equation; this is interview and presentation explanation level.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اصنع جدول رموزك",
          en: "Exercise: make your notation table",
        },
        prompt: {
          ar: "لمشروع تصنيف صور، اكتب جدول رموز من خمسة رموز بالإنجليزية مع تعريف كل رمز.",
          en: "For an image classification project, write a five-symbol notation table in English defining each symbol.",
        },
        requirements: {
          ar: [
            "اكتب إجابتك بالإنجليزية أولًا ثم اشرح بالعربية إن احتجت.",
            "استخدم مصطلحين على الأقل من مفردات الدرس.",
          ],
          en: [
            "Write your answer in English first, then explain in Arabic if needed.",
            "Use at least two terms from the lesson vocabulary.",
          ],
        },
        hint: {
          ar: "ابدأ بأسهل جملة تعرفها ثم أضف التفاصيل؛ لا تنتظر الجملة الكاملة.",
          en: "Start with the easiest sentence you know, then add details; do not wait for the perfect sentence.",
        },
        solution: {
          language: "text",
          code: "x: input image\ny: true label\ny-hat: predicted label\nθ: model parameters\nL(θ): training loss",
          explanation: {
            ar: "جدول رموز نظيف يجعل أي تقرير أو عرض تكتبه يبدو احترافيًا فورًا.",
            en: "A clean notation table makes any report or talk you write look professional immediately.",
          },
        },
      },
    ],
    takeawaysAr: [
      "equals وtimes وsquared وgiven مفاتيح نطق المعادلات.",
      "θ معاملات، ∇ تدرج، Σ مجموع، argmax قيمة الأكبر.",
      "اشرح بـdefined as ثم where x denotes.",
      "اقرأ جدول الرموز قبل طريقة أي ورقة.",
    ],
    takeawaysEn: [
      "Equals, times, squared, and given unlock pronouncing equations.",
      "θ parameters, ∇ gradient, Σ sum, argmax the maximizing value.",
      "Explain with defined as, then where x denotes.",
      "Read the notation table before any paper's method.",
    ],
    glossary: [
      {
        term: "gradient",
        termAr: "التدرج",
        definition: {
          ar: "اتجاه أسرع زيادة للخسارة ورمزه ∇.",
          en: "Direction of fastest loss increase, symbol ∇.",
        },
      },
      {
        term: "parameter",
        termAr: "معامل",
        definition: {
          ar: "قيمة داخلية يتعلمها النموذج ورمزها غالبًا θ.",
          en: "An internal value the model learns, often θ.",
        },
      },
      {
        term: "probability",
        termAr: "احتمال",
        definition: {
          ar: "رقم بين صفر وواحد يعبّر عن فرصة حدوث شيء.",
          en: "A number between zero and one expressing chance.",
        },
      },
      {
        term: "sum",
        termAr: "مجموع",
        definition: {
          ar: "حاصل جمع قيم ورمزه Σ.",
          en: "The result of adding values, symbol Σ.",
        },
      },
      {
        term: "denote",
        termAr: "يدل على",
        definition: {
          ar: "يعني أن الرمز يمثل شيئًا محددًا في الشرح.",
          en: "To mean a symbol represents something specific.",
        },
      },
      {
        term: "approximately",
        termAr: "تقريبًا",
        definition: {
          ar: "قريب من القيمة لا مساوٍ لها تمامًا ورمزها ≈.",
          en: "Close to a value, not exactly equal, symbol ≈.",
        },
      },
      {
        term: "vector",
        termAr: "متجه",
        definition: {
          ar: "قائمة أرقام مرتبة تمثل نقطة أو خصائص.",
          en: "An ordered list of numbers representing a point or features.",
        },
      },
      {
        term: "dimension",
        termAr: "بُعد",
        definition: {
          ar: "عدد عناصر المتجه أو محاور البيانات.",
          en: "The number of elements in a vector or data axes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "y = wx + b  ->  y equals w times x plus b\nP(y|x)     ->  probability of y given x\nThe loss is defined as the average squared error,\nwhere y is the true label and y-hat is the prediction.",
    quiz: [
      {
        questionAr: "كيف تُقرأ P(y|x)؟",
        questionEn: "How is P(y|x) read?",
        optionsAr: [
          "احتمال y بشرط x",
          "احتمال y مقسومًا على x",
          "احتمال y زائد x",
          "احتمال y تربيع",
        ],
        optionsEn: [
          "Probability of y given x",
          "Probability of y divided by x",
          "Probability of y plus x",
          "Probability of y squared",
        ],
        answer: 0,
        explanationAr: "الخط العمودي يعني بشرط given.",
        explanationEn: "The vertical bar means given.",
      },
      {
        questionAr: "رمز ∇ يعني:",
        questionEn: "The symbol ∇ means:",
        optionsAr: ["المجموع", "التدرج", "المتوسط", "الجذر"],
        optionsEn: ["Sum", "Gradient", "Average", "Root"],
        answer: 1,
        explanationAr: "∇ هو التدرج، اتجاه أسرع زيادة للخسارة.",
        explanationEn: "∇ is the gradient, direction of fastest loss increase.",
      },
      {
        questionAr: "عبارة where x denotes تعني:",
        questionEn: "The phrase where x denotes means:",
        optionsAr: [
          "حيث يختفي x",
          "حيث يساوي x صفرًا",
          "حيث يدل x على",
          "حيث يُحذف x",
        ],
        optionsEn: [
          "Where x disappears",
          "Where x equals zero",
          "Where x stands for",
          "Where x is deleted",
        ],
        answer: 2,
        explanationAr: "denotes تعني يدل على أو يمثل.",
        explanationEn: "Denotes means stands for or represents.",
      },
      {
        questionAr: "أول ما تقرأه قبل طريقة ورقة مليئة بالرموز:",
        questionEn: "First thing to read before a symbol-heavy paper method:",
        optionsAr: [
          "المراجع كاملة",
          "سير المؤلفين",
          "إعلانات المؤتمر في معظم الحالات العملية المعتادة",
          "جدول الرموز Notation",
        ],
        optionsEn: [
          "The full references",
          "Author biographies",
          "Conference advertisements",
          "The notation table",
        ],
        answer: 3,
        explanationAr: "جدول الرموز يعرّف كل رمز قبل استخدامه.",
        explanationEn: "The notation table defines every symbol before use.",
      },
    ],
  },
];
