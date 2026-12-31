import type { CourseLesson } from "@/data/course-types";

export const englishForAiUnit3Lessons: CourseLesson[] = [
  {
    slug: "presenting-your-ai-project",
    titleAr: "عرض مشروعك في الذكاء الاصطناعي (Presenting Your AI Project)",
    titleEn: "Presenting Your AI Project",
    summaryAr:
      "عرض مشروع في خمس دقائق بالإنجليزية: مشكلة وحل وعرض حي ونتائج وحدود وأسئلة. تتعلم افتتاحية تجذب الانتباه، وشرح رسم بياني، والتعامل مع سؤال لا تعرف إجابته بثقة مهنية.",
    summaryEn:
      "Presenting a project in five minutes in English: problem, solution, live demo, results, limitations, questions. You learn an attention-grabbing opening, explaining a chart, and handling a question you cannot answer with professional confidence.",
    duration: "65 دقيقة",
    source: "https://developers.google.com/tech-writing",
    prerequisitesAr: [
      "استماع المحاضرات وإشارات المتحدث من الوحدة الثانية.",
      "مشروع صغير أو فكرة مشروع تتحدث عنها.",
    ],
    prerequisitesEn: [
      "Listening to talks and signposts from unit two.",
      "A small project or project idea to talk about.",
    ],
    objectivesAr: [
      "بناء عرض خمس دقائق: مشكلة وحل وعرض ونتائج وحدود.",
      "افتتاحية قوية في أول ثلاثين ثانية.",
      "شرح رسم بياني بجمل إنجليزية دقيقة.",
      "الرد المهني على سؤال لا تعرف إجابته.",
    ],
    objectivesEn: [
      "Build a five-minute talk: problem, solution, demo, results, limitations.",
      "A strong opening in the first thirty seconds.",
      "Explain a chart in precise English sentences.",
      "Respond professionally to a question you cannot answer.",
    ],
    explanationAr: [
      "عرض المشروع (Presentation) قصة لا قائمة مواصفات: مشكلة يعاني منها ناس حقيقيون، حل بنيته، عرض حي (Demo: تشغيل المشروع أمام الجمهور)، نتائج بأرقام، وحدود صادقة وخطوات تالية. أول ثلاثين ثانية تحدد انتباه الجمهور؛ ابدأ بالمشكلة المؤلمة لا باسمك وتقنياتك: «Every day, support teams read thousands of Arabic messages manually» أي كل يوم تقرأ فرق الدعم آلاف الرسائل العربية يدويًا.",
      "شرح الرسوم البيانية له لغة ثابتة: المحور الأفقي (x-axis) والعمودي (y-axis)، والخط يرتفع (increases) أو ينخفض (decreases) أو يستقر (plateaus)، ونقطة الذروة (peak). جملة نموذجية: «As training data increases, accuracy improves and then plateaus at 92%» أي كلما زادت بيانات التدريب تحسنت الدقة ثم استقرت عند 92%. من يشرح رسمه بهذه الدقة يبدو باحثًا لا هاويًا.",
      "أسئلة الجمهور (Q&A) ليست امتحانًا؛ سؤال لا تعرف إجابته يُقابل بثقة: «That is a great question. I have not tested that yet, but I will check and follow up» سؤال رائع، لم أختبر ذلك بعد لكن سأتحقق وأتابع. الاعتراف الصادق مع خطة متابعة أقوى مهنيًا من اختراع إجابة. وحضّر دائمًا إجابات لأربعة أسئلة متوقعة: لماذا هذه الطريقة؟ ما خط الأساس؟ ما الحدود؟ ما الخطوة التالية؟",
    ],
    explanationEn: [
      "A project presentation is a story, not a specification list: a problem real people suffer, a solution you built, a live demo, numeric results, honest limitations, and next steps. The first thirty seconds decide audience attention; start with the painful problem, not your name and technologies: 'Every day, support teams read thousands of Arabic messages manually.'",
      "Explaining charts has fixed language: x-axis and y-axis, the line increases, decreases, or plateaus, and the peak point. Model sentence: 'As training data increases, accuracy improves and then plateaus at 92%.' Whoever explains a chart this precisely looks like a researcher, not a hobbyist.",
      "Audience Q&A is not an exam; a question you cannot answer meets confidence: 'That is a great question. I have not tested that yet, but I will check and follow up.' Honest admission with a follow-up plan is professionally stronger than inventing an answer. Always prepare answers to four expected questions: why this method? What is the baseline? What are the limitations? What is next?",
    ],
    sections: [
      {
        title: {
          ar: "افتتاحية عرض قوية",
          en: "A strong presentation opening",
        },
        paragraphs: {
          ar: [
            "افتتاحية بثلاث ضربات: مشكلة يومية مؤلمة، كلفتها (بطيئة ومكلفة وعرضة للخطأ error-prone)، ووعد العرض (نموذج يصنفها في ثوانٍ). لم يذكر المتحدث اسمه ولا تقنياته بعد، لكن الجمهور صار مهتمًا. هكذا تبدأ العروض التي تُتذكر.",
            "طريقة القراءة هنا ثابتة في كل البرنامج: أولًا اقرأ النص الإنجليزي كاملًا دون قاموس وحاول التقاط الفكرة العامة، ثم أعد قراءته جملة جملة وابحث عن الفاعل (Subject: من فعل؟) والفعل (Verb: ماذا فعل؟) والمفعول به (Object: على ماذا وقع الفعل؟). أخيرًا ترجم فقط الكلمات التي تمنع الفهم، لا كل كلمة. هذه الطريقة أسرع من الترجمة الحرفية وتبني فهمًا حقيقيًا يبقى معك.",
          ],
          en: [
            "A three-strike opening: a painful daily problem, its cost (slow, expensive, error-prone), and the talk's promise (a model classifying them in seconds). The speaker has not mentioned name or technologies yet, but the audience is hooked. That is how memorable talks start.",
            "Our reading method stays constant across the program: first read the whole English text without a dictionary and catch the general idea, then reread sentence by sentence finding the subject (who?), the verb (did what?), and the object (to what?). Finally, look up only the words that block understanding, not every word. This is faster than word-by-word translation and builds real, lasting comprehension.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Every day, support teams read thousands of Arabic messages manually.\nThis is slow, expensive, and error-prone.\nToday, I will show you a model that classifies them in seconds.",
          explanation: {
            ar: "اقرأ هذا النص بصوت مرتفع مرة، ثم غطِّ الشرح العربي وحاول أن تقول معناه بالعربية من ذاكرتك. إن نجحت في الفكرة العامة فأنت على الطريق الصحيح حتى لو فاتتك كلمة أو كلمتان.",
            en: "Read this text aloud once, then cover the Arabic explanation and say its meaning in Arabic from memory. If you got the general idea, you are on the right track even if you missed a word or two.",
          },
        },
      },
      {
        title: {
          ar: "شرح رسم بياني",
          en: "Explaining a chart",
        },
        paragraphs: {
          ar: [
            "شرح رسم نموذجي: تعريف المحورين، وصف المنحنى (يرتفع سريعًا ثم يستقر)، والمقارنة بخط الأساس. كلمة at every size تعني عند كل حجم. ثلاث جمل تجعل أي رسم واضحًا لجمهور لم يره من قبل.",
            "جدول المفردات التالي هو قلب الدرس: كل مصطلح إنجليزي مع معناه العربي ومثال إنجليزي قصير. لا تحفظ الجدول دفعة واحدة؛ اقرأ كل مصطلح داخل مثاله، ثم اصنع جملة من عندك عن مشروعك أو دراستك. الكلمة التي تستخدمها في جملة من صنعك تثبت في الذاكرة أضعاف الكلمة التي تقرؤها فقط.",
          ],
          en: [
            "A model chart explanation: define both axes, describe the curve (increases quickly, then plateaus), and compare with the baseline. Three sentences make any chart clear to an audience seeing it first time.",
            "The vocabulary table below is the heart of the lesson: each English term with its Arabic meaning and a short English example. Do not memorize the table at once; read each term inside its example, then make your own sentence about your project or studies. A word you use in your own sentence sticks far better than one you only read.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "The x-axis shows training data size; the y-axis shows accuracy.\nAccuracy increases quickly at first, then plateaus at 92%.\nOur model outperforms the baseline at every size.",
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
              cellsAr: ["demo", "عرض حي", "Let me show you a quick demo."],
              cellsEn: [
                "demo",
                "Running the project live in front of the audience.",
                "Let me show you a quick demo.",
              ],
            },
            {
              cellsAr: [
                "audience",
                "جمهور",
                "The audience asked great questions.",
              ],
              cellsEn: [
                "audience",
                "The people listening to your presentation.",
                "The audience asked great questions.",
              ],
            },
            {
              cellsAr: [
                "chart",
                "رسم بياني",
                "This chart shows accuracy over time.",
              ],
              cellsEn: [
                "chart",
                "A visual representation of numbers as lines or bars.",
                "This chart shows accuracy over time.",
              ],
            },
            {
              cellsAr: ["axis", "محور", "The x-axis is training data size."],
              cellsEn: [
                "axis",
                "The horizontal or vertical measurement line in a chart.",
                "The x-axis is training data size.",
              ],
            },
            {
              cellsAr: [
                "increase",
                "يزيد / يرتفع",
                "Accuracy increases with more data.",
              ],
              cellsEn: [
                "increase",
                "To become larger gradually in a chart or result.",
                "Accuracy increases with more data.",
              ],
            },
            {
              cellsAr: [
                "plateau",
                "يستقر بعد ارتفاع",
                "Performance plateaus at 92 percent.",
              ],
              cellsEn: [
                "plateau",
                "To stop improving despite continued effort.",
                "Performance plateaus at 92 percent.",
              ],
            },
            {
              cellsAr: [
                "limitation",
                "قيد / حدّ",
                "One limitation is the small dataset.",
              ],
              cellsEn: [
                "limitation",
                "An honest weakness in your project you admit.",
                "One limitation is the small dataset.",
              ],
            },
            {
              cellsAr: [
                "follow up",
                "يتابع لاحقًا",
                "I will follow up by email tomorrow.",
              ],
              cellsEn: [
                "follow up",
                "To return with information or an answer after the talk.",
                "I will follow up by email tomorrow.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سؤال صعب بثقة",
          en: "A hard question with confidence",
        },
        paragraphs: {
          ar: [
            "سؤال عن العربية العامية مقابل الفصحى، وإجابة صادقة: اختبرنا الفصحى فقط، والعاميات خطوتنا التالية وسنشارك النتائج قريبًا. لا مراوغة ولا اختراع؛ صدق مع خطة. الجمهور يحترم هذا أكثر من إجابة مصطنعة تنهار عند أول متابعة.",
            "أنماط جمل جاهزة للاستخدام الفوري: «Today, I will show you ...» وتعني اليوم سأعرض لكم...، مثال: Today, I will show you our classifier.؛ «As ... increases, ... improves» وتعني كلما زاد... تحسّن...، مثال: As data increases, accuracy improves.؛ «That is a great question. I will follow up.» وتعني سؤال رائع. سأتابع لاحقًا.، مثال: That is a great question. I will follow up by email.. انسخ النمط وغيّر الكلمات المتغيرة فقط؛ هكذا يتكلم المحترفون: قوالب ثابتة تملؤها بمحتوى جديد.",
          ],
          en: [
            "A question on dialectal versus standard Arabic, and an honest answer: we tested only standard Arabic; dialects are next and results will be shared soon. No evasion, no invention; honesty with a plan. Audiences respect this more than a fabricated answer collapsing at first follow-up.",
            "Ready-to-use sentence patterns: 'Today, I will show you ...' — for example: Today, I will show you our classifier.; 'As ... increases, ... improves' — for example: As data increases, accuracy improves.; 'That is a great question. I will follow up.' — for example: That is a great question. I will follow up by email.. Copy the pattern and change only the variable words; this is how professionals speak: fixed frames filled with new content.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Q: What happens with dialectal Arabic, not standard Arabic?\nA: That is a great question. We tested only standard Arabic.\nDialects are our next step, and I will share results soon.",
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
            ar: "سجّل عرضك بهاتفك واستمع له مرة واحدة؛ ستسمع بنفسك أين تتعثر وأين تسرع، وتصلح في دقائق ما لا تصلحه عشر قراءات صامتة.",
            en: "Record your talk on your phone and listen once; you will hear where you stumble and rush, fixing in minutes what ten silent readings cannot.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: ماذا تعرض في خمس دقائق؟",
          en: "Decision: what to show in five minutes?",
        },
        headers: {
          ar: ["الموقف", "الاختيار الصحيح", "لماذا"],
          en: ["Situation", "Right choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "أول ثلاثين ثانية",
              "The painful problem",
              "المشكلة تجذب الانتباه قبل التقنيات",
            ],
            cellsEn: [
              "The first thirty seconds",
              "The painful problem",
              "The problem hooks attention before technologies",
            ],
          },
          {
            cellsAr: [
              "قلب العرض",
              "Live demo",
              "رؤية المشروع يعمل أقوى من وصفه",
            ],
            cellsEn: [
              "The talk's heart",
              "Live demo",
              "Seeing it work beats describing it",
            ],
          },
          {
            cellsAr: [
              "إثبات القيمة",
              "Numbers vs baseline",
              "رقم مقارنة بخط أساس يقنع أكثر من مدح",
            ],
            cellsEn: [
              "Proving value",
              "Numbers vs baseline",
              "A number against a baseline convinces more than praise",
            ],
          },
          {
            cellsAr: [
              "قبل الأسئلة",
              "Honest limitations",
              "الاعتراف بالحدود يبني الثقة ويمنع المفاجآت",
            ],
            cellsEn: [
              "Before questions",
              "Honest limitations",
              "Admitting limits builds trust and prevents surprises",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: البدء باسمك وقائمة تقنياتك",
          en: "Mistake: starting with your name and technology list",
        },
        body: {
          ar: "الجمهور يهتم بمشكلته لا بسيرتك. ابدأ بالمشكلة المؤلمة وسيأتي اهتمامهم بك وبأدواتك تلقائيًا.",
          en: "The audience cares about its problem, not your biography. Start with the painful problem and interest in you and your tools follows automatically.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة الشرائح حرفيًا",
          en: "Mistake: reading slides verbatim",
        },
        body: {
          ar: "الشريحة دعم بصري لا نص تلاوة. كلمات مفتاحية ورسم واحد في الشريحة، والشرح منك أنت بصوتك.",
          en: "Slides are visual support, not a recitation text. Keywords and one chart per slide; explanation comes from your voice.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختراع إجابة لسؤال لا تعرفه",
          en: "Mistake: inventing an answer you do not know",
        },
        body: {
          ar: "الإجابة المخترعة تنهار عند المتابعة وتدمر الثقة. اعترف وخطط للمتابعة؛ هذا سلوك الباحثين الحقيقيين.",
          en: "An invented answer collapses on follow-up and destroys trust. Admit and plan to follow up; that is real researchers' behavior.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: افتتاحية مشروعك",
          en: "Exercise: your project opening",
        },
        prompt: {
          ar: "اكتب افتتاحية عرض من ثلاث جمل إنجليزية لمشروع تتخيله: مشكلة وكلفتها ووعد الحل.",
          en: "Write a three-sentence English presentation opening for an imagined project: problem, its cost, solution promise.",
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
          code: "Students waste hours searching for the right course.\nThis is slow and frustrating.\nToday, I will show you a recommender that finds it in seconds.",
          explanation: {
            ar: "مشكلة وكلفة ووعد؛ افتتاحية تجعل الجمهور يكمل الاستماع.",
            en: "Problem, cost, promise; an opening that makes the audience keep listening.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اشرح رسمًا",
          en: "Exercise: explain a chart",
        },
        prompt: {
          ar: "اشرح بالإنجليزية رسمًا: المحور الأفقي عدد الدورات، العمودي الخسارة، تنخفض بسرعة ثم تستقر.",
          en: "Explain in English a chart: x-axis epochs, y-axis loss, decreasing fast then plateauing.",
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
          code: "The x-axis shows epochs; the y-axis shows loss.\nLoss decreases quickly at first.\nThen it plateaus, so training can stop.",
          explanation: {
            ar: "محوران ووصف منحنى واستنتاج عملي؛ شرح رسم احترافي كامل.",
            en: "Axes, curve description, practical conclusion; a complete professional chart explanation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العرض قصة: مشكلة وحل وعرض حي ونتائج وحدود.",
      "ابدأ بالمشكلة المؤلمة لا باسمك وتقنياتك.",
      "اشرح الرسم: محوران ومنحنى ومقارنة بخط أساس.",
      "سؤال لا تعرفه: صدق وخطة متابعة لا اختراع.",
    ],
    takeawaysEn: [
      "A presentation is a story: problem, solution, demo, results, limitations.",
      "Start with the painful problem, not your name and technologies.",
      "Explain charts: axes, curve, baseline comparison.",
      "Unknown question: honesty and a follow-up plan, not invention.",
    ],
    glossary: [
      {
        term: "demo",
        termAr: "عرض حي",
        definition: {
          ar: "تشغيل المشروع فعليًا أمام الجمهور.",
          en: "Running the project live in front of the audience.",
        },
      },
      {
        term: "audience",
        termAr: "جمهور",
        definition: {
          ar: "الناس الذين يستمعون لعرضك.",
          en: "The people listening to your presentation.",
        },
      },
      {
        term: "chart",
        termAr: "رسم بياني",
        definition: {
          ar: "تمثيل بصري للأرقام كخطوط أو أعمدة.",
          en: "A visual representation of numbers as lines or bars.",
        },
      },
      {
        term: "axis",
        termAr: "محور",
        definition: {
          ar: "خط القياس الأفقي أو العمودي في الرسم.",
          en: "The horizontal or vertical measurement line in a chart.",
        },
      },
      {
        term: "increase",
        termAr: "يزيد / يرتفع",
        definition: {
          ar: "يصبح أكبر تدريجيًا في الرسم أو النتيجة.",
          en: "To become larger gradually in a chart or result.",
        },
      },
      {
        term: "plateau",
        termAr: "يستقر بعد ارتفاع",
        definition: {
          ar: "يتوقف عن التحسن رغم استمرار الجهد.",
          en: "To stop improving despite continued effort.",
        },
      },
      {
        term: "limitation",
        termAr: "قيد / حدّ",
        definition: {
          ar: "نقطة ضعف صادقة في مشروعك تعترف بها.",
          en: "An honest weakness in your project you admit.",
        },
      },
      {
        term: "follow up",
        termAr: "يتابع لاحقًا",
        definition: {
          ar: "يعود بمعلومة أو إجابة بعد العرض.",
          en: "To return with information or an answer after the talk.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Every day, support teams read thousands of Arabic\nmessages manually. This is slow and error-prone.\nToday, I will show you a model that classifies\nthem in seconds, with 94% accuracy.",
    quiz: [
      {
        questionAr: "أفضل بداية لعرض مشروع:",
        questionEn: "Best start for a project presentation:",
        optionsAr: [
          "المشكلة المؤلمة للجمهور",
          "اسمك وقائمة تقنياتك",
          "اعتذار عن لغتك الإنجليزية",
          "تاريخ الشركة الكامل",
        ],
        optionsEn: [
          "The audience's painful problem",
          "Your name and technology list in most usual practical cases",
          "Apologizing for your English",
          "The company's full history",
        ],
        answer: 0,
        explanationAr: "المشكلة أولًا تجذب الانتباه في ثلاثين ثانية.",
        explanationEn: "Problem first hooks attention in thirty seconds.",
      },
      {
        questionAr: "كلمة plateau في رسم تعني:",
        questionEn: "Plateau in a chart means:",
        optionsAr: [
          "ارتفاع حاد مفاجئ في معظم الحالات العملية المعتادة",
          "استقرار بعد تحسن",
          "انخفاض إلى الصفر",
          "اختفاء البيانات",
        ],
        optionsEn: [
          "A sudden sharp rise in most usual practical cases",
          "Leveling off after improvement",
          "Falling to zero",
          "Data disappearing",
        ],
        answer: 1,
        explanationAr: "يستقر المنحنى رغم استمرار الجهد.",
        explanationEn: "The curve levels off despite continued effort.",
      },
      {
        questionAr: "سؤال لا تعرف إجابته، الأفضل:",
        questionEn: "A question you cannot answer; best is:",
        optionsAr: [
          "اختراع إجابة واثقة",
          "تجاهل السائل تمامًا",
          "صدق وخطة متابعة",
          "إنهاء العرض فورًا",
        ],
        optionsEn: [
          "Invent a confident answer",
          "Ignore the asker completely in most usual practical cases",
          "Honesty and a follow-up plan",
          "End the talk immediately",
        ],
        answer: 2,
        explanationAr: "الاعتراف مع متابعة أقوى من الاختراع.",
        explanationEn: "Admission with follow-up beats invention.",
      },
      {
        questionAr: "Demo تعني:",
        questionEn: "Demo means:",
        optionsAr: [
          "قائمة مراجع العرض في معظم الحالات العملية المعتادة",
          "استراحة قصيرة",
          "تصويت الجمهور",
          "عرض المشروع يعمل حيًا",
        ],
        optionsEn: [
          "The talk's reference list in most usual practical cases",
          "A short break",
          "Audience voting",
          "Showing the project working live",
        ],
        answer: 3,
        explanationAr: "تشغيل فعلي أمام الجمهور لا وصف فقط.",
        explanationEn:
          "Actually running it before the audience, not only describing.",
      },
    ],
  },
  {
    slug: "interviews-for-ai-roles",
    titleAr: "مقابلات وظائف الذكاء الاصطناعي (Interviews for AI Roles)",
    titleEn: "Interviews for AI Roles",
    summaryAr:
      "إنجليزية المقابلة من التعريف بنفسك في دقيقة إلى شرح مشروعك بطريقة STAR، وأسئلة تقنية شائعة عن فرط التخصيص وتقسيم البيانات، وأسئلة ذكية تطرحها أنت على الشركة في النهاية.",
    summaryEn:
      "Interview English from introducing yourself in one minute to explaining your project with the STAR method, common technical questions on overfitting and data splitting, and smart questions you ask the company at the end.",
    duration: "70 دقيقة",
    source: "https://developers.google.com/machine-learning/glossary",
    prerequisitesAr: [
      "عرض المشروع من الدرس السابق.",
      "مفردات النموذج والتقييم من الوحدة الأولى.",
    ],
    prerequisitesEn: [
      "Presenting your project from the previous lesson.",
      "Model and evaluation vocabulary from unit one.",
    ],
    objectivesAr: [
      "تعريف بنفسك مهنيًا في ستين ثانية.",
      "شرح مشروع بطريقة STAR: موقف ومهمة وفعل ونتيجة.",
      "الإجابة عن أسئلة تقنية شائعة بإنجليزية واضحة.",
      "طرح أسئلة ذكية على الشركة في نهاية المقابلة.",
    ],
    objectivesEn: [
      "Introduce yourself professionally in sixty seconds.",
      "Explain a project with STAR: situation, task, action, result.",
      "Answer common technical questions in clear English.",
      "Ask smart questions to the company at the interview's end.",
    ],
    explanationAr: [
      "سؤال «Tell me about yourself» حدثني عن نفسك يفتح كل مقابلة تقريبًا، وإجابته ستون ثانية ببنية: حاضر (من أنت الآن ومهارتك الأساسية)، ماضٍ مختصر (مشروع أو خبرة دالة)، مستقبل (لماذا هذه الشركة وهذا الدور). لا سرد سيرة كاملة ولا اعتذار عن مستواك؛ قصة قصيرة تقود المحاور لأسئلة تريدها أنت.",
      "شرح المشاريع بطريقة STAR: الموقف (Situation: المشكلة والسياق)، المهمة (Task: مسؤوليتك أنت تحديدًا)، الفعل (Action: ما فعلته تقنيًا)، النتيجة (Result: رقم أو أثر قابل للقياس). المحاور يبحث عن أثرك الشخصي لا عن وصف عام للفريق؛ قل «I built» بنيتُ و«I improved» حسّنتُ بأرقام، لا «we did everything» فعلنا كل شيء.",
      "أسئلة تقنية تتكرر في كل مقابلة ذكاء اصطناعي: ما فرط التخصيص وكيف تمنعه؟ لماذا نقسم البيانات تدريبًا واختبارًا؟ متى تختار الضبط على الاستدعاء؟ إجاباتك جاهزة من وحدات هذا البرنامج؛ المطلوب الآن صياغتها بإنجليزية هادئة قصيرة: تعريف في جملة، مثال في جملة، تطبيق في جملة. وفي النهاية اسأل أنت: عن الفريق والبيانات ومعايير النجاح؛ أسئلتك تكشف احترافيتك كما تكشفها إجاباتك.",
    ],
    explanationEn: [
      "'Tell me about yourself' opens almost every interview; its answer is sixty seconds structured: present (who you are now and your core skill), brief past (a telling project or experience), future (why this company and role). No full biography recital, no apologizing for your level; a short story leading the interviewer to questions you want.",
      "Explaining projects with STAR: Situation (problem and context), Task (your specific responsibility), Action (what you did technically), Result (a measurable number or impact). The interviewer seeks your personal impact, not a general team description; say 'I built' and 'I improved' with numbers, not 'we did everything'.",
      "Technical questions recur in every AI interview: What is overfitting and how do you prevent it? Why split data into train and test? When do you choose precision over recall? Your answers are ready from this program's units; now phrase them in calm short English: definition in a sentence, example in a sentence, application in a sentence. At the end, you ask: about the team, data, and success criteria; your questions reveal professionalism as much as answers.",
    ],
    sections: [
      {
        title: {
          ar: "عرّف بنفسك في دقيقة",
          en: "Introduce yourself in one minute",
        },
        paragraphs: {
          ar: [
            "ثلاث جمل ببنية الحاضر والماضي والمستقبل: مهندس ذكاء اصطناعي متخصص في تصنيف النص العربي، بنيت نموذج مشاعر بدقة 94%، ومتحمس للدور لأن مستخدميكم ناطقون بالعربية. ستون ثانية تفتح باب أسئلة تحبها عن مشروعك واهتمامك الحقيقي.",
            "طريقة القراءة هنا ثابتة في كل البرنامج: أولًا اقرأ النص الإنجليزي كاملًا دون قاموس وحاول التقاط الفكرة العامة، ثم أعد قراءته جملة جملة وابحث عن الفاعل (Subject: من فعل؟) والفعل (Verb: ماذا فعل؟) والمفعول به (Object: على ماذا وقع الفعل؟). أخيرًا ترجم فقط الكلمات التي تمنع الفهم، لا كل كلمة. هذه الطريقة أسرع من الترجمة الحرفية وتبني فهمًا حقيقيًا يبقى معك.",
          ],
          en: [
            "Three sentences in present-past-future structure: AI engineer focused on Arabic text classification, built a sentiment model at 94% accuracy, excited about the role because your users are Arabic speakers. Sixty seconds opening questions you welcome about your project and genuine interest.",
            "Our reading method stays constant across the program: first read the whole English text without a dictionary and catch the general idea, then reread sentence by sentence finding the subject (who?), the verb (did what?), and the object (to what?). Finally, look up only the words that block understanding, not every word. This is faster than word-by-word translation and builds real, lasting comprehension.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "I am an AI engineer focused on Arabic text classification.\nI built a sentiment model reaching 94% accuracy.\nI am excited about this role because your users are Arabic speakers.",
          explanation: {
            ar: "اقرأ هذا النص بصوت مرتفع مرة، ثم غطِّ الشرح العربي وحاول أن تقول معناه بالعربية من ذاكرتك. إن نجحت في الفكرة العامة فأنت على الطريق الصحيح حتى لو فاتتك كلمة أو كلمتان.",
            en: "Read this text aloud once, then cover the Arabic explanation and say its meaning in Arabic from memory. If you got the general idea, you are on the right track even if you missed a word or two.",
          },
        },
      },
      {
        title: {
          ar: "مشروع بطريقة STAR",
          en: "A project with STAR",
        },
        paragraphs: {
          ar: [
            "STAR كاملة: موقف مؤلم، مسؤولية شخصية واضحة (owned تعني توليت المسؤولية كاملة)، فعل تقني محدد بأرقام، نتيجة زمنية ودقة. لاحظ أن كل سطر يبدأ بكلمة البنية؛ في المقابلة تقولها بسلاسة دون تسمية الأجزاء.",
            "جدول المفردات التالي هو قلب الدرس: كل مصطلح إنجليزي مع معناه العربي ومثال إنجليزي قصير. لا تحفظ الجدول دفعة واحدة؛ اقرأ كل مصطلح داخل مثاله، ثم اصنع جملة من عندك عن مشروعك أو دراستك. الكلمة التي تستخدمها في جملة من صنعك تثبت في الذاكرة أضعاف الكلمة التي تقرؤها فقط.",
          ],
          en: [
            "Complete STAR: painful situation, clear personal ownership, specific technical action with numbers, time and accuracy result. Each line starts with the structure word; in the interview you say it smoothly without naming parts.",
            "The vocabulary table below is the heart of the lesson: each English term with its Arabic meaning and a short English example. Do not memorize the table at once; read each term inside its example, then make your own sentence about your project or studies. A word you use in your own sentence sticks far better than one you only read.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Situation: Support tickets were classified manually, taking hours.\nTask: I owned the automation project end to end.\nAction: I fine-tuned an Arabic transformer with 8,000 labeled tickets.\nResult: Classification time dropped from hours to seconds, 93% accuracy.",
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
                "interview",
                "مقابلة",
                "The interview is tomorrow at ten.",
              ],
              cellsEn: [
                "interview",
                "An evaluation meeting for hiring with questions and answers.",
                "The interview is tomorrow at ten.",
              ],
            },
            {
              cellsAr: [
                "candidate",
                "مرشح",
                "Every candidate presents a project.",
              ],
              cellsEn: [
                "candidate",
                "The person applying for the job being evaluated.",
                "Every candidate presents a project.",
              ],
            },
            {
              cellsAr: [
                "experience",
                "خبرة",
                "I have experience with text classification.",
              ],
              cellsEn: [
                "experience",
                "What you actually practiced in past work and projects.",
                "I have experience with text classification.",
              ],
            },
            {
              cellsAr: [
                "strength",
                "نقطة قوة",
                "My strength is clean data pipelines.",
              ],
              cellsEn: [
                "strength",
                "A skill or quality you professionally excel at.",
                "My strength is clean data pipelines.",
              ],
            },
            {
              cellsAr: [
                "challenge",
                "تحدٍّ",
                "The biggest challenge was small data.",
              ],
              cellsEn: [
                "challenge",
                "A difficulty you faced and how you handled it.",
                "The biggest challenge was small data.",
              ],
            },
            {
              cellsAr: ["team", "فريق", "How large is the data team?"],
              cellsEn: [
                "team",
                "The work group you will work with.",
                "How large is the data team?",
              ],
            },
            {
              cellsAr: [
                "role",
                "دور / وظيفة",
                "This role focuses on Arabic NLP.",
              ],
              cellsEn: [
                "role",
                "The specific position and its responsibilities.",
                "This role focuses on Arabic NLP.",
              ],
            },
            {
              cellsAr: [
                "salary",
                "راتب",
                "We can discuss salary after the offer.",
              ],
              cellsEn: [
                "salary",
                "The monthly or yearly pay for the job.",
                "We can discuss salary after the offer.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أسئلة تطرحها أنت",
          en: "Questions you ask",
        },
        paragraphs: {
          ar: [
            "ثلاثة أسئلة ذكية في نهاية المقابلة: معايير نجاح الدور، البيانات التي ستعمل عليها، وأكبر التحديات التقنية. تظهر أنك تفكر كعضو فريق مستقبلي لا كطالب وظيفة فقط، وتمنحك معلومات حقيقية لتقرر قبول العرض.",
            "أنماط جمل جاهزة للاستخدام الفوري: «I am focused on ...» وتعني تركيزي على...، مثال: I am focused on Arabic NLP.؛ «I built ... reaching ... accuracy» وتعني بنيت... محققًا دقة...، مثال: I built a classifier reaching 94% accuracy.؛ «How does the team measure ...?» وتعني كيف يقيس الفريق...؟، مثال: How does the team measure success?. انسخ النمط وغيّر الكلمات المتغيرة فقط؛ هكذا يتكلم المحترفون: قوالب ثابتة تملؤها بمحتوى جديد.",
          ],
          en: [
            "Three smart end-of-interview questions: role success criteria, data you will work with, biggest technical challenges. They show you think like a future team member, not only a job seeker, and give you real information to decide on an offer.",
            "Ready-to-use sentence patterns: 'I am focused on ...' — for example: I am focused on Arabic NLP.; 'I built ... reaching ... accuracy' — for example: I built a classifier reaching 94% accuracy.; 'How does the team measure ...?' — for example: How does the team measure success?. Copy the pattern and change only the variable words; this is how professionals speak: fixed frames filled with new content.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "How does the team measure success for this role?\nWhat data will I work with in the first months?\nWhat are the biggest technical challenges right now?",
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
            ar: "تدرّب على إجاباتك بصوت مرتفع مسجلًا بهاتفك لا قراءة صامتة؛ المقابلة أداء صوتي، واللسان يحتاج تدريبًا كالأذن تمامًا.",
            en: "Practice answers aloud recorded on your phone, not silent reading; an interview is a vocal performance, and the tongue needs training like the ear.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: كيف تجيب عن سؤال تقني؟",
          en: "Decision: how to answer a technical question?",
        },
        headers: {
          ar: ["الموقف", "الاختيار الصحيح", "لماذا"],
          en: ["Situation", "Right choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "مفهوم تعرفه جيدًا",
              "Define + example + apply",
              "تعريف ومثال وتطبيق في ثلاث جمل",
            ],
            cellsEn: [
              "A concept you know well",
              "Define + example + apply",
              "Definition, example, application in three sentences",
            ],
          },
          {
            cellsAr: [
              "سؤال لا تعرف إجابته",
              "Think aloud honestly",
              "اشرح ما تعرفه وخطتك للوصول للإجابة",
            ],
            cellsEn: [
              "A question you cannot answer",
              "Think aloud honestly",
              "Explain what you know and your path to the answer",
            ],
          },
          {
            cellsAr: [
              "سؤال عن مشروعك",
              "STAR structure",
              "موقف ومهمة وفعل ونتيجة برقم",
            ],
            cellsEn: [
              "A question about your project",
              "STAR structure",
              "Situation, task, action, numeric result",
            ],
          },
          {
            cellsAr: [
              "نهاية المقابلة",
              "Ask smart questions",
              "اسأل عن الفريق والبيانات ومعايير النجاح",
            ],
            cellsEn: [
              "The interview's end",
              "Ask smart questions",
              "Ask about team, data, and success criteria",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاعتذار عن إنجليزيتك في البداية",
          en: "Mistake: apologizing for your English at the start",
        },
        body: {
          ar: "الاعتذار يوجّه انتباه المحاور لضعف لم يلاحظه. تحدث بهدوء وبجمل قصيرة واضحة؛ الوضوح أهم من الكمال النحوي.",
          en: "Apologizing directs the interviewer's attention to a weakness unnoticed. Speak calmly in short clear sentences; clarity beats grammatical perfection.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسبة كل شيء للفريق دون أثرك الشخصي",
          en: "Mistake: crediting everything to the team without your impact",
        },
        body: {
          ar: "المحاور يوظفك أنت لا فريقك السابق. اذكر مسؤوليتك وأفعالك وأرقامك بضمير I مع احترام زملائك.",
          en: "The interviewer hires you, not your previous team. State your responsibility, actions, and numbers with I, while respecting teammates.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إجابات طويلة متشعبة بلا بنية",
          en: "Mistake: long rambling answers without structure",
        },
        body: {
          ar: "الإجابة الطويلة تضيع الفكرة وتستهلك وقت أسئلة أخرى. بنية ثابتة وجمل قصيرة ونتيجة برقم؛ ثم توقف واترك المحاور يقود.",
          en: "Long answers lose the idea and consume other questions' time. Fixed structure, short sentences, numeric result; then stop and let the interviewer lead.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عرّف بنفسك",
          en: "Exercise: introduce yourself",
        },
        prompt: {
          ar: "اكتب تعريفًا بنفسك من ثلاث جمل إنجليزية: حاضر ومهارة، مشروع برقم، سبب اهتمامك بدور تتخيله.",
          en: "Write a three-sentence English self-introduction: present and skill, a project with a number, why you want an imagined role.",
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
          code: "I am a data scientist focused on Arabic language models.\nI built a question-answering system with 89% accuracy.\nI want this role because education is my passion.",
          explanation: {
            ar: "بنية الحاضر والماضي والمستقبل في ثلاث جمل جاهزة لأي مقابلة.",
            en: "Present-past-future structure in three sentences ready for any interview.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سؤال تقني شائع",
          en: "Exercise: a common technical question",
        },
        prompt: {
          ar: "أجب بالإنجليزية في ثلاث جمل: ما فرط التخصيص وكيف تمنعه؟ تعريف ومثال وتطبيق.",
          en: "Answer in English in three sentences: What is overfitting and how do you prevent it? Definition, example, application.",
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
          code: "Overfitting is memorizing training data instead of learning patterns.\nFor example, 99% train accuracy but 70% on test data.\nI prevent it with more data, regularization, and early stopping.",
          explanation: {
            ar: "تعريف ومثال رقمي وحلول عملية؛ إجابة مقابلة نموذجية كاملة.",
            en: "Definition, numeric example, practical solutions; a complete model interview answer.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عرّف بنفسك: حاضر وماضٍ ومستقبل في ستين ثانية.",
      "مشروعك بطريقة STAR ونتيجة برقم وأثر شخصي واضح.",
      "سؤال تقني: تعريف ومثال وتطبيق في ثلاث جمل.",
      "أسئلتك الذكية في النهاية جزء من تقييمك.",
    ],
    takeawaysEn: [
      "Introduce yourself: present, past, future in sixty seconds.",
      "Your project via STAR with a numeric result and clear personal impact.",
      "Technical question: definition, example, application in three sentences.",
      "Your smart closing questions are part of your evaluation.",
    ],
    glossary: [
      {
        term: "interview",
        termAr: "مقابلة",
        definition: {
          ar: "لقاء تقييم للتوظيف بأسئلة وإجابات.",
          en: "An evaluation meeting for hiring with questions and answers.",
        },
      },
      {
        term: "candidate",
        termAr: "مرشح",
        definition: {
          ar: "الشخص المتقدم للوظيفة ويُقابَل لتقييمه.",
          en: "The person applying for the job being evaluated.",
        },
      },
      {
        term: "experience",
        termAr: "خبرة",
        definition: {
          ar: "ما مارسته فعليًا من عمل ومشاريع سابقة.",
          en: "What you actually practiced in past work and projects.",
        },
      },
      {
        term: "strength",
        termAr: "نقطة قوة",
        definition: {
          ar: "مهارة أو صفة تتميز بها مهنيًا.",
          en: "A skill or quality you professionally excel at.",
        },
      },
      {
        term: "challenge",
        termAr: "تحدٍّ",
        definition: {
          ar: "صعوبة واجهتك وكيف تعاملت معها.",
          en: "A difficulty you faced and how you handled it.",
        },
      },
      {
        term: "team",
        termAr: "فريق",
        definition: {
          ar: "مجموعة العمل التي ستعمل معها.",
          en: "The work group you will work with.",
        },
      },
      {
        term: "role",
        termAr: "دور / وظيفة",
        definition: {
          ar: "المنصب المحدد ومسؤولياته في الشركة.",
          en: "The specific position and its responsibilities.",
        },
      },
      {
        term: "salary",
        termAr: "راتب",
        definition: {
          ar: "المقابل المالي الشهري أو السنوي للوظيفة.",
          en: "The monthly or yearly pay for the job.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "I am an AI engineer focused on Arabic text classification.\nI built a sentiment model reaching 94% accuracy.\nI am excited about this role because your users\nare Arabic speakers.",
    quiz: [
      {
        questionAr: "بنية التعريف بالنفس في المقابلة:",
        questionEn: "Self-introduction structure in an interview:",
        optionsAr: [
          "حاضر وماضٍ مختصر ومستقبل",
          "ماضٍ كامل منذ الطفولة في معظم الحالات العملية المعتادة",
          "قائمة مهارات فقط",
          "اعتذار ثم صمت",
        ],
        optionsEn: [
          "Present, brief past, future",
          "Full past since childhood in most usual practical cases",
          "Skills list only",
          "Apology then silence",
        ],
        answer: 0,
        explanationAr: "ستون ثانية: من أنت، ماذا أنجزت، لماذا هذا الدور.",
        explanationEn:
          "Sixty seconds: who you are, what you achieved, why this role.",
      },
      {
        questionAr: "STAR تعني:",
        questionEn: "STAR means:",
        optionsAr: [
          "نجمة الأداء السنوية في معظم الحالات العملية المعتادة",
          "موقف ومهمة وفعل ونتيجة",
          "أربعة أنواع بيانات",
          "خطة راتب مستقبلية",
        ],
        optionsEn: [
          "Annual performance star in most usual practical cases",
          "Situation, task, action, result",
          "Four data types",
          "Future salary plan",
        ],
        answer: 1,
        explanationAr: "بنية شرح المشروع بأثر شخصي ونتيجة رقمية.",
        explanationEn:
          "Project explanation structure with personal impact and numeric result.",
      },
      {
        questionAr: "أفضل إجابة عن سؤال تقني تعرفه:",
        questionEn: "Best answer to a technical question you know:",
        optionsAr: [
          "محاضرة طويلة بكل التفاصيل",
          "كلمة واحدة فقط",
          "تعريف ومثال وتطبيق قصير",
          "تغيير الموضوع لمشروعك",
        ],
        optionsEn: [
          "A long lecture with all details",
          "One word only",
          "Definition, example, short application",
          "Changing topic to your project",
        ],
        answer: 2,
        explanationAr: "ثلاث جمل منظمة تظهر فهمًا وتطبيقًا معًا.",
        explanationEn:
          "Three organized sentences show understanding and application together.",
      },
      {
        questionAr: "سؤال ذكي في نهاية المقابلة:",
        questionEn: "A smart closing interview question:",
        optionsAr: [
          "كم عدد أيام الإجازة فقط؟",
          "هل يمكنني المغادرة مبكرًا يوميًا؟",
          "لا أسئلة أبدًا",
          "كيف يقيس الفريق نجاح هذا الدور؟",
        ],
        optionsEn: [
          "Only how many vacation days?",
          "Can I leave early daily?",
          "No questions ever",
          "How does the team measure this role's success?",
        ],
        answer: 3,
        explanationAr: "معايير النجاح سؤال عضو فريق مستقبلي محترف.",
        explanationEn:
          "Success criteria is a future team member's professional question.",
      },
    ],
  },
  {
    slug: "writing-readme-and-project-docs",
    titleAr: "كتابة ملف README وتوثيق المشروع (Writing README & Project Docs)",
    titleEn: "Writing a README and Project Documentation",
    summaryAr:
      "ملف README واجهة مشروعك على GitHub وبوابة فرصك المهنية. تتعلم بنيته الاحترافية: عنوان ووصف وميزات وتثبيت واستخدام ونتائج ومساهمة وترخيص، وكتابة كل قسم بإنجليزية واضحة مختصرة.",
    summaryEn:
      "The README is your project's GitHub storefront and gateway to professional opportunities. You learn its professional structure: title, description, features, installation, usage, results, contributing, license, writing each section in clear concise English.",
    duration: "60 دقيقة",
    source:
      "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes",
    prerequisitesAr: [
      "عرض المشروع والمقابلات من الدرسين السابقين.",
      "مشروع على GitHub أو فكرة مشروع توثقها.",
    ],
    prerequisitesEn: [
      "Presenting projects and interviews from the previous two lessons.",
      "A GitHub project or project idea to document.",
    ],
    objectivesAr: [
      "بناء README ببنية احترافية كاملة.",
      "كتابة وصف مشروع في جملتين يجيب ماذا ولماذا.",
      "توثيق التثبيت والاستخدام بأمثلة قابلة للنسخ.",
      "عرض النتائج والحدود والترخيص بوضوح.",
    ],
    objectivesEn: [
      "Build a README with complete professional structure.",
      "Write a two-sentence project description answering what and why.",
      "Document installation and usage with copyable examples.",
      "Present results, limitations, and license clearly.",
    ],
    explanationAr: [
      "ملف README (اقرأني: أول ملف يراه زائر مستودعك على GitHub) يقرر في ثلاثين ثانية هل مشروعك يستحق وقت القارئ أم لا. بنيته الاحترافية ثابتة: عنوان ووصف من جملتين (ماذا يفعل ولماذا يهم)، ميزات (Features) في نقاط، تثبيت (Installation) بأوامر قابلة للنسخ، استخدام (Usage) بمثال يعمل، نتائج (Results) بأرقام، حدود وخطط، مساهمة (Contributing) للآخرين، وترخيص (License) يحدد حقوق الاستخدام.",
      "الوصف الجيد يبدأ بالفائدة لا بالتقنية: «Classify Arabic support tickets in seconds with 93% accuracy» صنّف تذاكر دعم عربية في ثوانٍ بدقة 93%، أفضل من «A transformer model using PyTorch» نموذج محوّل يستخدم بايتورش. القارئ يسأل ماذا سأستفيد قبل كيف بُني. والتقنيات تأتي في قسم لاحق لمن يريد التفاصيل.",
      "أمثلة الاستخدام يجب أن تعمل بالنسخ واللصق فعلًا؛ مثال مكسور في README يدمر الثقة أكثر من غياب المثال. اختبر أوامر التثبيت والاستخدام في بيئة نظيفة قبل النشر، واذكر متطلبات الإصدارات صراحة. والنتائج بأرقام وخط أساس كما تعلمت في قراءة الأوراق، والحدود بصدق كما في العروض؛ README صادق واضح هو أفضل سيرة ذاتية لمهندس.",
    ],
    explanationEn: [
      "The README decides in thirty seconds whether your project deserves a reader's time. Its professional structure is fixed: title and two-sentence description (what it does and why it matters), features in bullets, installation with copyable commands, usage with a working example, results with numbers, limitations and plans, contributing for others, and a license defining usage rights.",
      "A good description starts with benefit, not technology: 'Classify Arabic support tickets in seconds with 93% accuracy' beats 'A transformer model using PyTorch'. Readers ask what they gain before how it was built. Technologies come in a later section for detail seekers.",
      "Usage examples must actually work by copy-paste; a broken README example destroys trust more than no example. Test installation and usage commands in a clean environment before publishing, and state version requirements explicitly. Results with numbers and a baseline as in paper reading, limitations honestly as in presentations; a clear honest README is an engineer's best CV.",
    ],
    sections: [
      {
        title: {
          ar: "بداية README احترافية",
          en: "A professional README opening",
        },
        paragraphs: {
          ar: [
            "بداية مثالية: عنوان واضح، وصف فائدة برقم، جملة جمهور مستهدف (فرق دعم تغرق في الفرز اليدوي)، ثم ميزات في نقاط. لاحظ أن التقنيات لم تُذكر بعد؛ الفائدة أولًا دائمًا. وعلامة # عنوان رئيسي و## عنوان فرعي في لغة Markdown التي يُكتب بها README.",
            "طريقة القراءة هنا ثابتة في كل البرنامج: أولًا اقرأ النص الإنجليزي كاملًا دون قاموس وحاول التقاط الفكرة العامة، ثم أعد قراءته جملة جملة وابحث عن الفاعل (Subject: من فعل؟) والفعل (Verb: ماذا فعل؟) والمفعول به (Object: على ماذا وقع الفعل؟). أخيرًا ترجم فقط الكلمات التي تمنع الفهم، لا كل كلمة. هذه الطريقة أسرع من الترجمة الحرفية وتبني فهمًا حقيقيًا يبقى معك.",
          ],
          en: [
            "A perfect opening: clear title, benefit description with a number, target audience sentence, then features in bullets. Technologies are not mentioned yet; benefit always first. # is a main heading and ## a subheading in Markdown, the README language.",
            "Our reading method stays constant across the program: first read the whole English text without a dictionary and catch the general idea, then reread sentence by sentence finding the subject (who?), the verb (did what?), and the object (to what?). Finally, look up only the words that block understanding, not every word. This is faster than word-by-word translation and builds real, lasting comprehension.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# Arabic Ticket Classifier\nClassify Arabic support tickets in seconds with 93% accuracy.\nBuilt for support teams drowning in manual sorting.\n## Features\n- Standard and dialectal Arabic\n- Fast inference, CPU friendly",
          explanation: {
            ar: "اقرأ هذا النص بصوت مرتفع مرة، ثم غطِّ الشرح العربي وحاول أن تقول معناه بالعربية من ذاكرتك. إن نجحت في الفكرة العامة فأنت على الطريق الصحيح حتى لو فاتتك كلمة أو كلمتان.",
            en: "Read this text aloud once, then cover the Arabic explanation and say its meaning in Arabic from memory. If you got the general idea, you are on the right track even if you missed a word or two.",
          },
        },
      },
      {
        title: {
          ar: "تثبيت واستخدام قابلان للنسخ",
          en: "Copyable installation and usage",
        },
        paragraphs: {
          ar: [
            "تثبيت بأمر واحد واستخدام بثلاثة أسطر تنتهي بنتيجة متوقعة في تعليق. القارئ ينسخ ويلصق ويحصل على نتيجة في دقيقة؛ هذه تجربة README الناجحة. لاحظ أن مثال الإدخال بالعربية لأن المشروع عربي، والشرح حوله بالإنجليزية ليصل لجمهور عالمي.",
            "جدول المفردات التالي هو قلب الدرس: كل مصطلح إنجليزي مع معناه العربي ومثال إنجليزي قصير. لا تحفظ الجدول دفعة واحدة؛ اقرأ كل مصطلح داخل مثاله، ثم اصنع جملة من عندك عن مشروعك أو دراستك. الكلمة التي تستخدمها في جملة من صنعك تثبت في الذاكرة أضعاف الكلمة التي تقرؤها فقط.",
          ],
          en: [
            "Installation in one command and usage in three lines ending with the expected result in a comment. The reader copy-pastes and gets a result in a minute; that is the successful README experience. The input example is Arabic because the project is Arabic, explanation in English for a global audience.",
            "The vocabulary table below is the heart of the lesson: each English term with its Arabic meaning and a short English example. Do not memorize the table at once; read each term inside its example, then make your own sentence about your project or studies. A word you use in your own sentence sticks far better than one you only read.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "## Installation\npip install arabic-ticket-classifier\n## Usage\nfrom classifier import predict\npredict('مشكلتي في تسجيل الدخول')  # -> 'account'",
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
                "repository",
                "مستودع",
                "Clone the repository to start.",
              ],
              cellsEn: [
                "repository",
                "Where your project and code live on GitHub, shortened repo.",
                "Clone the repository to start.",
              ],
            },
            {
              cellsAr: [
                "features",
                "ميزات",
                "Features include Arabic dialect support.",
              ],
              cellsEn: [
                "features",
                "The project's core capabilities in short bullets.",
                "Features include Arabic dialect support.",
              ],
            },
            {
              cellsAr: [
                "installation",
                "تثبيت",
                "Installation takes two commands.",
              ],
              cellsEn: [
                "installation",
                "Steps to prepare the project to run on a new machine.",
                "Installation takes two commands.",
              ],
            },
            {
              cellsAr: ["usage", "استخدام", "See usage examples below."],
              cellsEn: [
                "usage",
                "A practical example of running the project after installing.",
                "See usage examples below.",
              ],
            },
            {
              cellsAr: [
                "requirements",
                "متطلبات",
                "Requirements: Python 3.10 or higher.",
              ],
              cellsEn: [
                "requirements",
                "Libraries and versions needed to run the project.",
                "Requirements: Python 3.10 or higher.",
              ],
            },
            {
              cellsAr: ["license", "ترخيص", "Released under the MIT License."],
              cellsEn: [
                "license",
                "Legal terms for using, modifying, and distributing code.",
                "Released under the MIT License.",
              ],
            },
            {
              cellsAr: [
                "contributing",
                "مساهمة",
                "Contributions are welcome; open an issue first.",
              ],
              cellsEn: [
                "contributing",
                "Guidance for others wanting to develop the project with you.",
                "Contributions are welcome; open an issue first.",
              ],
            },
            {
              cellsAr: [
                "screenshot",
                "لقطة شاشة",
                "Add a screenshot of the dashboard.",
              ],
              cellsEn: [
                "screenshot",
                "An image of the project interface or results in the README.",
                "Add a screenshot of the dashboard.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "نتائج وحدود وترخيص",
          en: "Results, limitations, license",
        },
        paragraphs: {
          ar: [
            "نتائج برقم وحجم بيانات وخط أساس، حدود صادقة محددة، ترخيص واضح ودعوة مساهمة. هذا القسم الختامي يحوّل قارئًا فضوليًا إلى مستخدم واثق وربما مساهم أو صاحب عمل. الصدق والدقة هنا استثمار مهني مباشر.",
            "أنماط جمل جاهزة للاستخدام الفوري: «Built for ... who ...» وتعني مبني لـ... الذين...، مثال: Built for teachers who grade essays.؛ «Requirements: ... or higher» وتعني المتطلبات: ... أو أعلى، مثال: Requirements: Python 3.10 or higher.؛ «Contributions are welcome!» وتعني المساهمات مرحب بها!، مثال: Contributions are welcome! Open an issue first.. انسخ النمط وغيّر الكلمات المتغيرة فقط؛ هكذا يتكلم المحترفون: قوالب ثابتة تملؤها بمحتوى جديد.",
          ],
          en: [
            "Results with number, data size, and baseline; specific honest limitations; clear license and contribution invitation. This closing section turns a curious reader into a confident user and possibly a contributor or employer. Honesty and precision here are direct professional investment.",
            "Ready-to-use sentence patterns: 'Built for ... who ...' — for example: Built for teachers who grade essays.; 'Requirements: ... or higher' — for example: Requirements: Python 3.10 or higher.; 'Contributions are welcome!' — for example: Contributions are welcome! Open an issue first.. Copy the pattern and change only the variable words; this is how professionals speak: fixed frames filled with new content.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "## Results\n93% accuracy on 2,000 test tickets (baseline: 81%).\n## Limitations\nDialects beyond Egyptian and Levantine are not tested yet.\n## License\nMIT License. Contributions are welcome!",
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
            ar: "اطلب من صديق لم ير مشروعك أن يثبته من README وحده وأنت صامت تراقب؛ كل موضع يتعثر فيه هو سطر يحتاج إصلاحًا في توثيقك.",
            en: "Ask a friend who never saw your project to install it from the README alone while you silently watch; every stumble is a line needing fixing in your docs.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: ماذا يتصدر README؟",
          en: "Decision: what leads the README?",
        },
        headers: {
          ar: ["الموقف", "الاختيار الصحيح", "لماذا"],
          en: ["Situation", "Right choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "أول جملتين",
              "Benefit + number",
              "الفائدة برقم تجذب قبل أي تقنية",
            ],
            cellsEn: [
              "The first two sentences",
              "Benefit + number",
              "Benefit with a number hooks before any technology",
            ],
          },
          {
            cellsAr: [
              "بعد الوصف مباشرة",
              "Features bullets",
              "نقاط سريعة المسح بالعين للقدرات",
            ],
            cellsEn: [
              "Right after the description",
              "Features bullets",
              "Eye-scannable bullets of capabilities",
            ],
          },
          {
            cellsAr: [
              "لمن يريد التجربة فورًا",
              "Installation + Usage",
              "أوامر نسخ ولصق تعمل فعلًا",
            ],
            cellsEn: [
              "For whoever wants to try now",
              "Installation + Usage",
              "Copy-paste commands that actually work",
            ],
          },
          {
            cellsAr: [
              "لمن يقيّم الجودة",
              "Results + Limitations",
              "أرقام بخط أساس وحدود صادقة",
            ],
            cellsEn: [
              "For whoever evaluates quality",
              "Results + Limitations",
              "Numbers with baseline and honest limits",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: README يبدأ بالتقنيات لا الفائدة",
          en: "Mistake: README starting with technologies, not benefit",
        },
        body: {
          ar: "القارئ يسأل ماذا أستفيد قبل كيف بُني. الفائدة والجمهور أولًا، والتقنيات قسم لاحق للمهتمين بالتفاصيل.",
          en: "Readers ask what they gain before how it was built. Benefit and audience first; technologies a later section for detail seekers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أمثلة تثبيت واستخدام لا تعمل",
          en: "Mistake: installation and usage examples that do not work",
        },
        body: {
          ar: "مثال مكسور يدمر الثقة فورًا. اختبر كل أمر في بيئة نظيفة قبل النشر كما يختبره قارئ جديد تمامًا.",
          en: "A broken example destroys trust instantly. Test every command in a clean environment before publishing, as a brand-new reader would.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نتائج بلا خط أساس أو حدود",
          en: "Mistake: results without baseline or limitations",
        },
        body: {
          ar: "دقة وحيدة بلا مقارنة تبدو تسويقًا. رقم وبيانات وخط أساس وحدود صادقة هي لغة المهندسين الموثوقين.",
          en: "Lone accuracy without comparison looks like marketing. Number, data, baseline, and honest limits are trusted engineers' language.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وصف مشروعك",
          en: "Exercise: describe your project",
        },
        prompt: {
          ar: "اكتب عنوان README ووصفًا من جملتين إنجليزيتين لمشروع تتخيله: فائدة برقم وجمهور مستهدف.",
          en: "Write a README title and two-sentence English description for an imagined project: benefit with number and target audience.",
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
          code: "# Arabic Essay Grader\nGrade Arabic student essays in seconds with 90% agreement.\nBuilt for teachers with hundreds of papers every week.",
          explanation: {
            ar: "عنوان وفائدة برقم وجمهور؛ بداية README تجذب في ثلاثين ثانية.",
            en: "Title, benefit with number, audience; a README opening hooking in thirty seconds.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قسم نتائج وحدود",
          en: "Exercise: results and limitations section",
        },
        prompt: {
          ar: "اكتب قسمي نتائج وحدود بالإنجليزية لمشروعك المتخيل مع خط أساس وحدّ صادق.",
          en: "Write results and limitations sections in English for your imagined project with a baseline and honest limit.",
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
          code: "## Results\n90% agreement on 500 essays (baseline: 74%).\n## Limitations\nHandwritten essays are not supported yet.",
          explanation: {
            ar: "رقم وبيانات وخط أساس وحدّ محدد؛ ختام README احترافي كامل.",
            en: "Number, data, baseline, specific limit; a complete professional README closing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "README يقرر في ثلاثين ثانية: فائدة برقم وجمهور أولًا.",
      "بنية ثابتة: وصف وميزات وتثبيت واستخدام ونتائج وحدود وترخيص.",
      "أمثلة نسخ ولصق تعمل فعلًا بعد اختبارها نظيفة.",
      "نتائج بخط أساس وحدود صادقة تبني الثقة المهنية.",
    ],
    takeawaysEn: [
      "README decides in thirty seconds: benefit with number and audience first.",
      "Fixed structure: description, features, installation, usage, results, limitations, license.",
      "Copy-paste examples that actually work after clean testing.",
      "Results with baseline and honest limits build professional trust.",
    ],
    glossary: [
      {
        term: "repository",
        termAr: "مستودع",
        definition: {
          ar: "مكان حفظ مشروعك وكوده على GitHub ويُختصر repo.",
          en: "Where your project and code live on GitHub, shortened repo.",
        },
      },
      {
        term: "features",
        termAr: "ميزات",
        definition: {
          ar: "قدرات المشروع الأساسية في نقاط قصيرة.",
          en: "The project's core capabilities in short bullets.",
        },
      },
      {
        term: "installation",
        termAr: "تثبيت",
        definition: {
          ar: "خطوات تجهيز المشروع للتشغيل على جهاز جديد.",
          en: "Steps to prepare the project to run on a new machine.",
        },
      },
      {
        term: "usage",
        termAr: "استخدام",
        definition: {
          ar: "مثال عملي لتشغيل المشروع بعد تثبيته.",
          en: "A practical example of running the project after installing.",
        },
      },
      {
        term: "requirements",
        termAr: "متطلبات",
        definition: {
          ar: "المكتبات والإصدارات اللازمة لتشغيل المشروع.",
          en: "Libraries and versions needed to run the project.",
        },
      },
      {
        term: "license",
        termAr: "ترخيص",
        definition: {
          ar: "شروط قانونية لاستخدام الكود وتعديله وتوزيعه.",
          en: "Legal terms for using, modifying, and distributing code.",
        },
      },
      {
        term: "contributing",
        termAr: "مساهمة",
        definition: {
          ar: "إرشادات للآخرين الراغبين في تطوير المشروع معك.",
          en: "Guidance for others wanting to develop the project with you.",
        },
      },
      {
        term: "screenshot",
        termAr: "لقطة شاشة",
        definition: {
          ar: "صورة لواجهة المشروع أو نتائجه في README.",
          en: "An image of the project interface or results in the README.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Arabic Ticket Classifier\nClassify Arabic support tickets in seconds\nwith 93% accuracy. Built for support teams.\n## Installation\npip install arabic-ticket-classifier",
    quiz: [
      {
        questionAr: "أول جملتين في README يجب أن تجيبا:",
        questionEn: "The README's first two sentences should answer:",
        optionsAr: [
          "ماذا يفعل المشروع ولماذا يهم؟",
          "ما التقنيات المستخدمة بالتفصيل؟",
          "من كتب كل سطر كود؟",
          "تاريخ إنشاء المستودع؟",
        ],
        optionsEn: [
          "What does it do and why does it matter?",
          "Which technologies in detail?",
          "Who wrote every code line?",
          "The repository creation date?",
        ],
        answer: 0,
        explanationAr: "الفائدة والجمهور قبل التقنيات دائمًا.",
        explanationEn: "Benefit and audience before technologies, always.",
      },
      {
        questionAr: "مثال استخدام جيد في README:",
        questionEn: "A good README usage example:",
        optionsAr: [
          "طويل نظري بلا تشغيل في معظم الحالات العملية المعتادة",
          "يعمل بالنسخ واللصق فعلًا",
          "يحتاج كلمة سر خاصة",
          "بلا نتيجة متوقعة",
        ],
        optionsEn: [
          "Long and theoretical, unrun in most usual practical cases",
          "Actually works by copy-paste",
          "Needs a private password",
          "Without expected result",
        ],
        answer: 1,
        explanationAr: "تجربة دقيقة واحدة ناجحة تبني الثقة.",
        explanationEn: "A one-minute successful experience builds trust.",
      },
      {
        questionAr: "قسم Results الاحترافي يحتوي:",
        questionEn: "A professional Results section contains:",
        optionsAr: [
          "مدحًا عامًا فقط",
          "صورًا بلا أرقام",
          "رقمًا وبيانات وخط أساس",
          "وعودًا مستقبلية فقط في معظم الحالات العملية المعتادة",
        ],
        optionsEn: [
          "Only general praise",
          "Images without numbers in most usual practical cases",
          "Number, data, and baseline",
          "Only future promises",
        ],
        answer: 2,
        explanationAr: "الرقم المقارن بخط أساس على بيانات محددة هو الدليل.",
        explanationEn:
          "A number compared to a baseline on specific data is the evidence.",
      },
      {
        questionAr: "License في README تحدد:",
        questionEn: "The License in a README defines:",
        optionsAr: [
          "سرعة تشغيل المشروع",
          "عدد المساهمين المطلوب في معظم الحالات العملية المعتادة",
          "لغة واجهة المشروع",
          "حقوق استخدام الكود وتعديله",
        ],
        optionsEn: [
          "Project running speed",
          "Required contributor count in most usual practical cases",
          "Project interface language",
          "Rights to use and modify code",
        ],
        answer: 3,
        explanationAr: "الترخيص شروط قانونية للاستخدام والتوزيع.",
        explanationEn: "The license is legal terms for use and distribution.",
      },
    ],
  },
  {
    slug: "building-daily-english-system",
    titleAr: "بناء نظام إنجليزية يومي مستدام (Building a Daily English System)",
    titleEn: "Building a Sustainable Daily English System",
    summaryAr:
      "المهارة لا تأتي من حماس أسبوع بل من نظام يومي صغير يصمد سنوات: قراءة واستماع وبطاقات وكتابة وتحدث في جرعات قصيرة، وقياس تقدمك بمؤشرات حقيقية، وتجاوز فترات الفتور دون انهيار.",
    summaryEn:
      "Skill does not come from a week's enthusiasm but from a small daily system lasting years: reading, listening, flashcards, writing, and speaking in short doses, measuring progress with real indicators, and surviving low-motivation periods without collapse.",
    duration: "55 دقيقة",
    source: "https://www.ankiweb.net/",
    prerequisitesAr: [
      "كل مهارات البرنامج السابقة: قراءة وكتابة واستماع وتحدث.",
      "رغبة في الاستمرار بعد انتهاء هذا البرنامج المكثف.",
    ],
    prerequisitesEn: [
      "All previous program skills: reading, writing, listening, speaking.",
      "Desire to continue after this intensive program ends.",
    ],
    objectivesAr: [
      "تصميم نظام يومي من 30 دقيقة يغطي المهارات الخمس.",
      "قياس التقدم بمؤشرات قابلة للملاحظة لا بالمشاعر.",
      "تجاوز فترات الفتور بقاعدة الحد الأدنى.",
      "ربط الإنجليزية بمشاريع ذكاء اصطناعي حقيقية لا تمارين معزولة.",
    ],
    objectivesEn: [
      "Design a 30-minute daily system covering five skills.",
      "Measure progress with observable indicators, not feelings.",
      "Survive low periods with the minimum rule.",
      "Tie English to real AI projects, not isolated exercises.",
    ],
    explanationAr: [
      "النظام (System: روتين ثابت بوقت ومكان ومحفز) يهزم الحماس دائمًا لأن الحماس يتقلب والنظام يستمر. نظام إنجليزية الذكاء الاصطناعي اليومي ثلاثون دقيقة: عشر دقائق قراءة (ملخص ورقة أو توثيق)، عشر استماع (محاضرة قصيرة بطبقاتها)، خمس بطاقات Anki، وخمس كتابة أو تحدث (ملخص ثلاثة أسطر أو تحديث اجتماع صوتي). جرعات صغيرة ثابتة تبني مهارة مركبة كالفائدة البنكية.",
      "قياس التقدم بمؤشرات حقيقية: كم دقيقة استغرقت قراءة ملخص؟ كم كلمة جديدة في محاضرة؟ كم بطاقة مستحقة أنجزت؟ سجّل رقمًا واحدًا أسبوعيًا وسترى منحنى تحسنك بعينك بدل الاعتماد على شعور متقلب يقول أحيانًا إنك لا تتقدم. ومن لا يقيس يظن أنه ثابت وهو يتحرك، أو يظن أنه يتحرك وهو ثابت.",
      "فترات الفتور (Plateau: مرحلة استقرار يبدو فيها التقدم متوقفًا) طبيعية في كل تعلم لغات، وعلاجها قاعدة الحد الأدنى: في أسوأ يوم افعل خمس دقائق فقط، بطاقات أو استماعًا، ولا تكسر السلسلة. يوم سيئ بخمس دقائق يحافظ على الهوية والعادة، بينما أسبوع انقطاع يجعل العودة مشروعًا ثقيلًا. الهدف ليس الكمال اليومي بل عدم الانقطاع الطويل أبدًا.",
    ],
    explanationEn: [
      "A system (fixed routine with time, place, and trigger) always beats enthusiasm because enthusiasm fluctuates and systems continue. The daily AI English system is thirty minutes: ten reading (paper abstract or docs), ten listening (short talk in layers), five Anki cards, five writing or speaking (three-line summary or spoken standup). Small fixed doses build compound skill like bank interest.",
      "Measure progress with real indicators: how many minutes did an abstract take? How many new words in a talk? How many due cards done? Record one weekly number and see your improvement curve with your eyes instead of relying on a fluctuating feeling sometimes saying you are not progressing. Whoever does not measure thinks they are still while moving, or moving while still.",
      "Plateaus (stages where progress seems stopped) are natural in all language learning; their cure is the minimum rule: on your worst day do only five minutes, cards or listening, and do not break the chain. A bad day with five minutes preserves identity and habit, while a week off makes returning a heavy project. The goal is not daily perfection but never a long break.",
    ],
    sections: [
      {
        title: {
          ar: "نظام ثلاثين دقيقة",
          en: "A thirty-minute system",
        },
        paragraphs: {
          ar: [
            "نظام كامل في أربع جرعات يغطي القراءة والاستماع والذاكرة والتحدث والكتابة معًا. لاحظ أن كل جرعة تنتج شيئًا ملموسًا: ثلاثة أسطر، إشارات مدونة، بطاقات منجزة، تحديث صوتي. الإنتاج اليومي الصغير هو وقود الاستمرار.",
            "طريقة القراءة هنا ثابتة في كل البرنامج: أولًا اقرأ النص الإنجليزي كاملًا دون قاموس وحاول التقاط الفكرة العامة، ثم أعد قراءته جملة جملة وابحث عن الفاعل (Subject: من فعل؟) والفعل (Verb: ماذا فعل؟) والمفعول به (Object: على ماذا وقع الفعل؟). أخيرًا ترجم فقط الكلمات التي تمنع الفهم، لا كل كلمة. هذه الطريقة أسرع من الترجمة الحرفية وتبني فهمًا حقيقيًا يبقى معك.",
          ],
          en: [
            "A complete system in four doses covering reading, listening, memory, speaking, and writing together. Each dose produces something tangible: three lines, noted signposts, finished cards, a spoken update. Small daily production fuels continuation.",
            "Our reading method stays constant across the program: first read the whole English text without a dictionary and catch the general idea, then reread sentence by sentence finding the subject (who?), the verb (did what?), and the object (to what?). Finally, look up only the words that block understanding, not every word. This is faster than word-by-word translation and builds real, lasting comprehension.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "10 min: read one paper abstract, write 3 lines.\n10 min: listen to a short talk, note signposts.\n5 min: review due Anki cards.\n5 min: speak your standup update aloud.",
          explanation: {
            ar: "اقرأ هذا النص بصوت مرتفع مرة، ثم غطِّ الشرح العربي وحاول أن تقول معناه بالعربية من ذاكرتك. إن نجحت في الفكرة العامة فأنت على الطريق الصحيح حتى لو فاتتك كلمة أو كلمتان.",
            en: "Read this text aloud once, then cover the Arabic explanation and say its meaning in Arabic from memory. If you got the general idea, you are on the right track even if you missed a word or two.",
          },
        },
      },
      {
        title: {
          ar: "قياس تقدم أسبوعي",
          en: "Weekly progress measurement",
        },
        paragraphs: {
          ar: [
            "قياس بسيط يكشف تقدمًا حقيقيًا: زمن قراءة الملخص انخفض للنصف والكلمات الجديدة قلّت، عند صعوبة ثابتة. دون هذا التسجيل كنت ستشعر أنك ثابت. رقم واحد أسبوعيًا يكفي ليحول الشعور إلى حقيقة مرئية.",
            "جدول المفردات التالي هو قلب الدرس: كل مصطلح إنجليزي مع معناه العربي ومثال إنجليزي قصير. لا تحفظ الجدول دفعة واحدة؛ اقرأ كل مصطلح داخل مثاله، ثم اصنع جملة من عندك عن مشروعك أو دراستك. الكلمة التي تستخدمها في جملة من صنعك تثبت في الذاكرة أضعاف الكلمة التي تقرؤها فقط.",
          ],
          en: [
            "Simple measurement reveals real progress: abstract reading time halved and new words dropped, at constant difficulty. Without this record you would feel stuck. One weekly number turns feeling into visible truth.",
            "The vocabulary table below is the heart of the lesson: each English term with its Arabic meaning and a short English example. Do not memorize the table at once; read each term inside its example, then make your own sentence about your project or studies. A word you use in your own sentence sticks far better than one you only read.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Week 1: abstract reading took 12 minutes, 15 new words.\nWeek 4: abstract reading took 6 minutes, 6 new words.\nSame difficulty, half the time: real progress.",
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
              cellsAr: ["habit", "عادة", "Morning review is my habit."],
              cellsEn: [
                "habit",
                "Behavior repeating automatically with fixed time or trigger.",
                "Morning review is my habit.",
              ],
            },
            {
              cellsAr: ["routine", "روتين", "My routine takes thirty minutes."],
              cellsEn: [
                "routine",
                "A fixed sequence of planned daily activities.",
                "My routine takes thirty minutes.",
              ],
            },
            {
              cellsAr: ["progress", "تقدم", "Track your progress weekly."],
              cellsEn: [
                "progress",
                "Observable measurable improvement over time.",
                "Track your progress weekly.",
              ],
            },
            {
              cellsAr: [
                "plateau",
                "مرحلة استقرار",
                "Every learner hits a plateau.",
              ],
              cellsEn: [
                "plateau",
                "A period where progress seems stopped despite effort.",
                "Every learner hits a plateau.",
              ],
            },
            {
              cellsAr: [
                "consistent",
                "ثابت / منتظم",
                "Consistent practice beats intensity.",
              ],
              cellsEn: [
                "consistent",
                "Continuing regularly without long breaks.",
                "Consistent practice beats intensity.",
              ],
            },
            {
              cellsAr: ["goal", "هدف", "My goal is reading one paper weekly."],
              cellsEn: [
                "goal",
                "A specific result you seek by a date.",
                "My goal is reading one paper weekly.",
              ],
            },
            {
              cellsAr: [
                "track",
                "يتتبع / يسجل",
                "Track minutes and new words.",
              ],
              cellsEn: [
                "track",
                "To record your progress numbers regularly to see them.",
                "Track minutes and new words.",
              ],
            },
            {
              cellsAr: [
                "motivation",
                "حماس / دافعية",
                "Systems beat motivation.",
              ],
              cellsEn: [
                "motivation",
                "Fluctuating inner desire driving work, unreliable alone.",
                "Systems beat motivation.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قاعدة الحد الأدنى في يوم سيئ",
          en: "The minimum rule on a bad day",
        },
        paragraphs: {
          ar: [
            "ثلاث قواعد نجاة: في اليوم السيئ الحد الأدنى خمس دقائق بطاقات، لا تغب مرتين متتاليتين أبدًا، والسلسلة أهم من الجرعة. كلمة chain تعني سلسلة الأيام المتتالية. هذه القواعد تحمي سنوات التعلم من أسبوع فتور واحد.",
            "أنماط جمل جاهزة للاستخدام الفوري: «Every day, I ... for ... minutes» وتعني كل يوم أ... لمدة... دقائق، مثال: Every day, I read abstracts for 10 minutes.؛ «Never miss twice in a row» وتعني لا تغب مرتين متتاليتين أبدًا، مثال: Never miss twice in a row.؛ «Track your ... weekly» وتعني تتبع... أسبوعيًا، مثال: Track your reading time weekly.. انسخ النمط وغيّر الكلمات المتغيرة فقط؛ هكذا يتكلم المحترفون: قوالب ثابتة تملؤها بمحتوى جديد.",
          ],
          en: [
            "Three survival rules: on a bad day the minimum is five minutes of cards, never miss twice in a row, and the chain matters more than the dose. These rules protect years of learning from one low week.",
            "Ready-to-use sentence patterns: 'Every day, I ... for ... minutes' — for example: Every day, I read abstracts for 10 minutes.; 'Never miss twice in a row' — for example: Never miss twice in a row.; 'Track your ... weekly' — for example: Track your reading time weekly.. Copy the pattern and change only the variable words; this is how professionals speak: fixed frames filled with new content.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Bad day? Do the minimum: 5 minutes of cards.\nNever miss twice in a row.\nThe chain matters more than the dose.",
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
            ar: "ضع نظامك مكتوبًا في مكان تراه كل صباح، وعلّم كل يوم تنجزه بعلامة بسيطة؛ رؤية السلسلة تكبر تصبح دافعًا بحد ذاتها.",
            en: "Put your written system where you see it every morning and mark each completed day simply; watching the chain grow becomes motivation itself.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: ماذا تفعل حسب يومك؟",
          en: "Decision: what to do by your day type?",
        },
        headers: {
          ar: ["الموقف", "الاختيار الصحيح", "لماذا"],
          en: ["Situation", "Right choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "يوم عادي بطاقة جيدة",
              "Full 30-minute system",
              "الجرعات الأربع كاملة قراءة واستماعًا وبطاقات وتحدثًا",
            ],
            cellsEn: [
              "A normal day with good energy",
              "Full 30-minute system",
              "All four doses: reading, listening, cards, speaking",
            ],
          },
          {
            cellsAr: [
              "يوم مزدحم أو متعب",
              "5-minute minimum",
              "بطاقات فقط ولا تكسر السلسلة",
            ],
            cellsEn: [
              "A busy or tired day",
              "5-minute minimum",
              "Cards only; do not break the chain",
            ],
          },
          {
            cellsAr: [
              "يوم إجازة وحماس عالٍ",
              "Deep project session",
              "ورقة كاملة أو عرض مسجل لا بطاقات إضافية مفرطة",
            ],
            cellsEn: [
              "A free day with high enthusiasm",
              "Deep project session",
              "A full paper or recorded talk, not excessive extra cards",
            ],
          },
          {
            cellsAr: [
              "شعور بالثبات أسابيع",
              "Check your numbers",
              "قارن مؤشراتك قبل تغيير النظام كله",
            ],
            cellsEn: [
              "Feeling stuck for weeks",
              "Check your numbers",
              "Compare indicators before changing the whole system",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاعتماد على الحماس وحده",
          en: "Mistake: relying on motivation alone",
        },
        body: {
          ar: "الحماس يتقلب مع النوم والمزاج والعمل. نظام بوقت ومحفز ثابت يعمل في الأيام التي يختفي فيها الحماس تمامًا.",
          en: "Motivation fluctuates with sleep, mood, and work. A system with fixed time and trigger works on days motivation vanishes completely.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جرعات ضخمة متقطعة",
          en: "Mistake: huge intermittent doses",
        },
        body: {
          ar: "خمس ساعات يوم سبت ثم أسبوع صمت أضعف من ثلاثين دقيقة يوميًا؛ الذاكرة والعادة تبنيان بالتوزيع لا بالتكثيف.",
          en: "Five Saturday hours then a silent week is weaker than thirty daily minutes; memory and habit build by distribution, not cramming.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إنجليزية معزولة عن مشاريعك",
          en: "Mistake: English isolated from your projects",
        },
        body: {
          ar: "تمارين لغة عامة بلا صلة بعملك تموت سريعًا. اقرأ أوراق مجالك واكتب README مشاريعك واعرض نتائجك؛ اللغة في خدمة هدف حقيقي تصمد.",
          en: "General language exercises unrelated to your work die quickly. Read your field's papers, write your projects' READMEs, present your results; language serving a real goal endures.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم نظامك",
          en: "Exercise: design your system",
        },
        prompt: {
          ar: "اكتب نظامك اليومي بالإنجليزية في أربعة أسطر بجرعات وأوقات تناسب حياتك فعلًا.",
          en: "Write your daily system in English in four lines with doses and times truly fitting your life.",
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
          code: "Morning: 10 minutes reading one abstract.\nCommute: 10 minutes listening to a talk.\nBreakfast: 5 minutes Anki cards.\nEvening: 5 minutes speaking my standup aloud.",
          explanation: {
            ar: "نظام مرتبط بأوقات حقيقية في يومك؛ هذا ما يجعله يصمد لا الأمنيات العامة.",
            en: "A system tied to real times in your day; that is what makes it last, not general wishes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مؤشر تقدمك",
          en: "Exercise: your progress indicator",
        },
        prompt: {
          ar: "اختر مؤشرين أسبوعيين واكتبهما بالإنجليزية مع قيمتهما الحالية وهدفك بعد شهر.",
          en: "Choose two weekly indicators and write them in English with current values and your one-month goal.",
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
          code: "Abstract reading time: now 12 minutes, goal 7 minutes.\nNew words per talk: now 15, goal 8.",
          explanation: {
            ar: "مؤشران رقميان يحولان شعور التقدم إلى حقيقة تقاس وتُحتفى بها.",
            en: "Two numeric indicators turn the feeling of progress into measured, celebrated truth.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نظام ثلاثين دقيقة: قراءة واستماع وبطاقات وتحدث يوميًا.",
      "قِس تقدمك برقم أسبوعي لا بشعور متقلب.",
      "يوم سيئ: خمس دقائق حد أدنى ولا تغب مرتين.",
      "اربط الإنجليزية بمشاريعك الحقيقية لتصمد سنوات.",
    ],
    takeawaysEn: [
      "Thirty-minute system: reading, listening, cards, speaking daily.",
      "Measure progress with a weekly number, not fluctuating feeling.",
      "Bad day: five-minute minimum, never miss twice.",
      "Tie English to your real projects to last for years.",
    ],
    glossary: [
      {
        term: "habit",
        termAr: "عادة",
        definition: {
          ar: "سلوك يتكرر تلقائيًا بوقت أو محفز ثابت.",
          en: "Behavior repeating automatically with fixed time or trigger.",
        },
      },
      {
        term: "routine",
        termAr: "روتين",
        definition: {
          ar: "تسلسل ثابت من الأنشطة اليومية المخططة.",
          en: "A fixed sequence of planned daily activities.",
        },
      },
      {
        term: "progress",
        termAr: "تقدم",
        definition: {
          ar: "تحسن قابل للملاحظة والقياس عبر الزمن.",
          en: "Observable measurable improvement over time.",
        },
      },
      {
        term: "plateau",
        termAr: "مرحلة استقرار",
        definition: {
          ar: "فترة يبدو فيها التقدم متوقفًا رغم الجهد.",
          en: "A period where progress seems stopped despite effort.",
        },
      },
      {
        term: "consistent",
        termAr: "ثابت / منتظم",
        definition: {
          ar: "يستمر بانتظام دون انقطاعات طويلة.",
          en: "Continuing regularly without long breaks.",
        },
      },
      {
        term: "goal",
        termAr: "هدف",
        definition: {
          ar: "نتيجة محددة تسعى لتحقيقها بموعد.",
          en: "A specific result you seek by a date.",
        },
      },
      {
        term: "track",
        termAr: "يتتبع / يسجل",
        definition: {
          ar: "يرصد أرقام تقدمك بانتظام ليراها.",
          en: "To record your progress numbers regularly to see them.",
        },
      },
      {
        term: "motivation",
        termAr: "حماس / دافعية",
        definition: {
          ar: "رغبة داخلية متقلبة تدفع للعمل ولا يُعتمد عليها وحدها.",
          en: "Fluctuating inner desire driving work, unreliable alone.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "10 min: read one paper abstract, write 3 lines.\n10 min: listen to a short talk, note signposts.\n5 min: review due Anki cards.\n5 min: speak your standup update aloud.\nBad day? Minimum 5 minutes. Never miss twice.",
    quiz: [
      {
        questionAr: "أقوى أساس لتعلم طويل الأمد:",
        questionEn: "The strongest base for long-term learning:",
        optionsAr: [
          "نظام يومي ثابت صغير",
          "حماس أسبوعي متقلب",
          "جرعات ضخمة متقطعة",
          "انتظار وقت فراغ كبير",
        ],
        optionsEn: [
          "A small fixed daily system",
          "Fluctuating weekly enthusiasm",
          "Huge intermittent doses",
          "Waiting for large free time",
        ],
        answer: 0,
        explanationAr: "النظام يستمر حين يختفي الحماس.",
        explanationEn: "The system continues when motivation vanishes.",
      },
      {
        questionAr: "قاعدة اليوم السيئ هي:",
        questionEn: "The bad-day rule is:",
        optionsAr: [
          "تخطي الأسبوع كاملًا",
          "خمس دقائق حد أدنى ولا غياب مزدوج",
          "تعويض مضاعف غدًا حتمًا",
          "حذف النظام والبدء جديدًا في معظم الحالات العملية المعتادة",
        ],
        optionsEn: [
          "Skip the whole week",
          "Five-minute minimum, never miss twice",
          "Mandatory double compensation tomorrow",
          "Delete the system and restart",
        ],
        answer: 1,
        explanationAr: "السلسلة أهم من الجرعة في الأيام الصعبة.",
        explanationEn: "The chain matters more than the dose on hard days.",
      },
      {
        questionAr: "قياس التقدم الأصدق يكون بـ:",
        questionEn: "The truest progress measurement is by:",
        optionsAr: [
          "شعورك العام اليومي في معظم الحالات العملية المعتادة",
          "عدد الكتب المشتراة",
          "مؤشرات رقمية أسبوعية",
          "مدح الأصدقاء فقط",
        ],
        optionsEn: [
          "Your daily general feeling",
          "Number of books bought",
          "Weekly numeric indicators",
          "Friends' praise only",
        ],
        answer: 2,
        explanationAr: "الأرقام تكشف تقدمًا لا يشعر به المزاج المتقلب.",
        explanationEn: "Numbers reveal progress fluctuating mood cannot feel.",
      },
      {
        questionAr: "إنجليزية تصمد سنوات هي المرتبطة بـ:",
        questionEn: "English lasting years is tied to:",
        optionsAr: [
          "تمارين عامة معزولة",
          "حفظ قواميس كاملة",
          "أفلام بلا ترجمة فقط في معظم الحالات العملية المعتادة",
          "مشاريعك الحقيقية في مجالك",
        ],
        optionsEn: [
          "Isolated general exercises",
          "Memorizing whole dictionaries in most usual practical cases",
          "Movies without subtitles only",
          "Your real projects in your field",
        ],
        answer: 3,
        explanationAr: "اللغة في خدمة هدف حقيقي تستمر وتتعمق.",
        explanationEn: "Language serving a real goal continues and deepens.",
      },
    ],
  },
  {
    slug: "capstone-read-abstract-readme-mock-interview",
    titleAr: "المشروع الختامي (Capstone): ملخص حقيقي وREADME ومقابلة تجريبية",
    titleEn: "Capstone: Real Abstract, README, and Mock Interview",
    summaryAr:
      "تتويج البرنامج المكثف في مشروع واحد متكامل: تقرأ ملخص ورقة حقيقية وتفككه، وتكتب README احترافيًا لمشروعك، وتجيب عن أسئلة مقابلة تجريبية، وكل ذلك بمعيار تقييم من مئة نقطة يحدد مستواك بدقة.",
    summaryEn:
      "The intensive program's culmination in one integrated project: read and unpack a real paper abstract, write a professional README for your project, and answer mock interview questions, all with a 100-point rubric pinpointing your level.",
    duration: "180 دقيقة",
    source: "https://arxiv.org/",
    prerequisitesAr: [
      "إتمام وحدات البرنامج الثلاث: قراءة وكتابة وتحدث.",
      "مشروع ذكاء اصطناعي صغير موثق أو قابل للتوثيق.",
    ],
    prerequisitesEn: [
      "Completing the program's three units: reading, writing, speaking.",
      "A small AI project documented or ready to document.",
    ],
    objectivesAr: [
      "قراءة ملخص ورقة حقيقية واستخراج طبقاته الثلاث ونقده.",
      "كتابة README احترافي كامل لمشروعك بالإنجليزية.",
      "الإجابة عن خمسة أسئلة مقابلة تجريبية ببنى البرنامج.",
      "تقييم نفسك بمعيار مئة نقطة وتحديد خطوتك التالية.",
    ],
    objectivesEn: [
      "Read a real paper abstract, extract its three layers, and critique it.",
      "Write a complete professional README for your project in English.",
      "Answer five mock interview questions with the program's structures.",
      "Assess yourself with a 100-point rubric and set your next step.",
    ],
    explanationAr: [
      "المشروع الختامي (Capstone: مشروع تتويجي يجمع كل مهارات البرنامج) ثلاث مهام متكاملة تحاكي حياة مهندس الذكاء الاصطناعي الحقيقية. المهمة الأولى قراءة: اختر ورقة حديثة من arXiv في مجالك، اقرأ ملخصها، واكتب بالإنجليزية طبقاته الثلاث (مشكلة وطريقة ونتيجة) وثلاثة أسئلة نقدية عن خط الأساس والبيانات والحدود. هذه هي مهارة الباحث اليومية بعينها.",
      "المهمة الثانية كتابة: README كامل لمشروعك ببنية الدرس الرابع عشر: عنوان وفائدة برقم وميزات وتثبيت واستخدام يعمل بالنسخ ونتائج بخط أساس وحدود وترخيص. اختبر أوامره في بيئة نظيفة، واعرضه على قارئ لم ير مشروعك. README هذا يصبح واجهتك المهنية على GitHub ودليل مهارتك في أي مقابلة قادمة.",
      "المهمة الثالثة تحدث: مقابلة تجريبية (Mock Interview: مقابلة تدريبية تحاكي الحقيقية) من خمسة أسئلة: عرّف بنفسك، اشرح مشروعك بـSTAR، ما فرط التخصيص وكيف تمنعه؟ لماذا تقسم البيانات؟ وما أسئلتك لنا؟ سجّل إجاباتك صوتيًا واستمع لها. ومعيار التقييم (Rubric: جدول نقاط مفصل لكل مهارة) من مئة نقطة: قراءة ثلاثون، كتابة ثلاثون، تحدث ثلاثون، ونظام استمرارية عشر. نتيجتك خريطة خطوتك التالية لا حكم نهائي عليك.",
    ],
    explanationEn: [
      "The capstone is three integrated tasks simulating a real AI engineer's life. Task one, reading: choose a recent arXiv paper in your field, read its abstract, and write in English its three layers (problem, method, result) plus three critical questions on baseline, data, and limitations. This is the researcher's daily skill itself.",
      "Task two, writing: a complete README for your project with lesson fourteen's structure: title, benefit with number, features, copy-paste working installation and usage, results with baseline, limitations, license. Test its commands in a clean environment and show it to a reader who never saw your project. This README becomes your professional GitHub storefront and skill evidence in any coming interview.",
      "Task three, speaking: a mock interview of five questions: introduce yourself, explain your project with STAR, what is overfitting and how do you prevent it, why split data, and what are your questions for us? Record answers and listen. The rubric is 100 points: reading thirty, writing thirty, speaking thirty, continuity system ten. Your score is a map for your next step, not a final judgment.",
    ],
    sections: [
      {
        title: {
          ar: "مهمة القراءة: تفكيك ملخص حقيقي",
          en: "Reading task: unpacking a real abstract",
        },
        paragraphs: {
          ar: [
            "قالب مهمة القراءة: عنوان الورقة ورابطها، الطبقات الثلاث بجملك أنت لا نسخًا، وثلاثة أسئلة نقدية. كتابة الطبقات بأسلوبك تثبت الفهم، والأسئلة النقدية تثبت أنك قارئ باحث لا متلقٍ سلبي. ثلاثون نقطة توزع: طبقات صحيحة خمس عشرة، أسئلة نقدية عشر، وضوح إنجليزي خمس.",
            "طريقة القراءة هنا ثابتة في كل البرنامج: أولًا اقرأ النص الإنجليزي كاملًا دون قاموس وحاول التقاط الفكرة العامة، ثم أعد قراءته جملة جملة وابحث عن الفاعل (Subject: من فعل؟) والفعل (Verb: ماذا فعل؟) والمفعول به (Object: على ماذا وقع الفعل؟). أخيرًا ترجم فقط الكلمات التي تمنع الفهم، لا كل كلمة. هذه الطريقة أسرع من الترجمة الحرفية وتبني فهمًا حقيقيًا يبقى معك.",
          ],
          en: [
            "The reading task template: paper title and link, three layers in your own sentences not copying, and three critical questions. Writing layers in your words proves understanding; critical questions prove you are a researcher-reader, not a passive receiver. Thirty points: correct layers fifteen, critical questions ten, English clarity five.",
            "Our reading method stays constant across the program: first read the whole English text without a dictionary and catch the general idea, then reread sentence by sentence finding the subject (who?), the verb (did what?), and the object (to what?). Finally, look up only the words that block understanding, not every word. This is faster than word-by-word translation and builds real, lasting comprehension.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Paper: (title and arXiv link)\nProblem: ... Method: ... Result: ... vs baseline ...\nCritical questions: Which dataset? Which baseline? What limitations?",
          explanation: {
            ar: "اقرأ هذا النص بصوت مرتفع مرة، ثم غطِّ الشرح العربي وحاول أن تقول معناه بالعربية من ذاكرتك. إن نجحت في الفكرة العامة فأنت على الطريق الصحيح حتى لو فاتتك كلمة أو كلمتان.",
            en: "Read this text aloud once, then cover the Arabic explanation and say its meaning in Arabic from memory. If you got the general idea, you are on the right track even if you missed a word or two.",
          },
        },
      },
      {
        title: {
          ar: "مهمة الكتابة: README كامل",
          en: "Writing task: complete README",
        },
        paragraphs: {
          ar: [
            "هيكل مهمة الكتابة باختصار؛ التفاصيل في درس README. ثلاثون نقطة: وصف وميزات عشر، تثبيت واستخدام يعملان عشر، نتائج وحدود وترخيص عشر. اختبار النسخ واللصق في بيئة نظيفة شرط لا رفاهية؛ README مكسور يخسر نقاط الاستخدام كاملة.",
            "جدول المفردات التالي هو قلب الدرس: كل مصطلح إنجليزي مع معناه العربي ومثال إنجليزي قصير. لا تحفظ الجدول دفعة واحدة؛ اقرأ كل مصطلح داخل مثاله، ثم اصنع جملة من عندك عن مشروعك أو دراستك. الكلمة التي تستخدمها في جملة من صنعك تثبت في الذاكرة أضعاف الكلمة التي تقرؤها فقط.",
          ],
          en: [
            "The writing task structure in brief; details in the README lesson. Thirty points: description and features ten, working installation and usage ten, results, limitations, license ten. Clean-environment copy-paste testing is a requirement, not luxury; a broken README loses all usage points.",
            "The vocabulary table below is the heart of the lesson: each English term with its Arabic meaning and a short English example. Do not memorize the table at once; read each term inside its example, then make your own sentence about your project or studies. A word you use in your own sentence sticks far better than one you only read.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# Title: benefit with a number\nFeatures / Installation / Usage (copy-paste works)\nResults vs baseline / Limitations / License",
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
                "capstone",
                "مشروع ختامي تتويجي",
                "The capstone has three tasks.",
              ],
              cellsEn: [
                "capstone",
                "A final project combining all program skills in one work.",
                "The capstone has three tasks.",
              ],
            },
            {
              cellsAr: [
                "rubric",
                "معيار تقييم مفصل",
                "The rubric totals 100 points.",
              ],
              cellsEn: [
                "rubric",
                "A scoring table distributing points across skills and criteria.",
                "The rubric totals 100 points.",
              ],
            },
            {
              cellsAr: [
                "mock interview",
                "مقابلة تجريبية",
                "Record your mock interview answers.",
              ],
              cellsEn: [
                "mock interview",
                "A practice interview simulating the real one without hiring pressure.",
                "Record your mock interview answers.",
              ],
            },
            {
              cellsAr: [
                "critique",
                "نقد تحليلي",
                "Write a short critique of the paper.",
              ],
              cellsEn: [
                "critique",
                "Systematic evaluation of a work's strengths and weaknesses.",
                "Write a short critique of the paper.",
              ],
            },
            {
              cellsAr: [
                "portfolio",
                "ملف أعمال",
                "Your README joins your portfolio.",
              ],
              cellsEn: [
                "portfolio",
                "Your documented projects showcasing professional skill.",
                "Your README joins your portfolio.",
              ],
            },
            {
              cellsAr: ["assess", "يُقيّم", "Assess yourself with the rubric."],
              cellsEn: [
                "assess",
                "To measure level by specific criteria, not general impression.",
                "Assess yourself with the rubric.",
              ],
            },
            {
              cellsAr: [
                "milestone",
                "محطة إنجاز",
                "Finishing the capstone is a milestone.",
              ],
              cellsEn: [
                "milestone",
                "An important progress point toward a bigger goal.",
                "Finishing the capstone is a milestone.",
              ],
            },
            {
              cellsAr: [
                "next step",
                "خطوة تالية",
                "Your next step is a daily system.",
              ],
              cellsEn: [
                "next step",
                "The immediate practical action after a current achievement.",
                "Your next step is a daily system.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مهمة التحدث ومعيار المئة",
          en: "Speaking task and the 100-point rubric",
        },
        paragraphs: {
          ar: [
            "المقابلة التجريبية خمسة أسئلة مسجلة، ومعيار المئة يوزع القراءة والكتابة والتحدث ثلاثين لكل ونظام الاستمرارية عشرًا. تسعون فأكثر جاهز لمقابلات حقيقية، وسبعون إلى تسعة وثمانين قوي يحتاج صقل مهارة ضعيفة، ودون السبعين أعد أضعف وحدة مع نظامك اليومي. النتيجة خريطة لا حكم.",
            "أنماط جمل جاهزة للاستخدام الفوري: «Problem: ... Method: ... Result: ...» وتعني مشكلة: ... طريقة: ... نتيجة: ...، مثال: Problem: slow sorting. Method: classifier. Result: 93% accuracy.؛ «My score is ... out of 100» وتعني نتيجتي... من مئة، مثال: My score is 84 out of 100.؛ «My next step is ...» وتعني خطوتي التالية هي...، مثال: My next step is daily listening practice.. انسخ النمط وغيّر الكلمات المتغيرة فقط؛ هكذا يتكلم المحترفون: قوالب ثابتة تملؤها بمحتوى جديد.",
          ],
          en: [
            "The mock interview is five recorded questions; the rubric gives reading, writing, speaking thirty each and continuity system ten. Ninety plus: ready for real interviews; seventy to eighty-nine: strong, polish the weak skill; below seventy: repeat the weakest unit with your daily system. The score is a map, not a judgment.",
            "Ready-to-use sentence patterns: 'Problem: ... Method: ... Result: ...' — for example: Problem: slow sorting. Method: classifier. Result: 93% accuracy.; 'My score is ... out of 100' — for example: My score is 84 out of 100.; 'My next step is ...' — for example: My next step is daily listening practice.. Copy the pattern and change only the variable words; this is how professionals speak: fixed frames filled with new content.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Mock interview: 5 questions, recorded answers.\nRubric: Reading 30 + Writing 30 + Speaking 30 + System 10 = 100.\n90+: ready for real interviews. 70-89: strong, polish weak skill.\nBelow 70: repeat weakest unit with daily system.",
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
            ar: "انشر README مشروعك وملخص قراءتك على GitHub بعد إتمامهما؛ العمل المنشور الموثق يفتح أبوابًا لا تفتحها الشهادات وحدها.",
            en: "Publish your project README and reading summary on GitHub after completing them; documented published work opens doors certificates alone do not.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: كيف تفسر نتيجتك وتتحرك؟",
          en: "Decision: how to interpret your score and move?",
        },
        headers: {
          ar: ["الموقف", "الاختيار الصحيح", "لماذا"],
          en: ["Situation", "Right choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "90 نقطة فأكثر",
              "Real interviews + papers weekly",
              "جاهز لسوق العمل ومواصلة قراءة الأوراق أسبوعيًا",
            ],
            cellsEn: [
              "90 points or more",
              "Real interviews + papers weekly",
              "Ready for the job market and weekly paper reading",
            ],
          },
          {
            cellsAr: [
              "70 إلى 89 نقطة",
              "Polish the weakest skill",
              "ركز نظامك اليومي على أضعف مهارة في المعيار",
            ],
            cellsEn: [
              "70 to 89 points",
              "Polish the weakest skill",
              "Focus your daily system on the rubric's weakest skill",
            ],
          },
          {
            cellsAr: [
              "50 إلى 69 نقطة",
              "Repeat weakest unit",
              "أعد وحدة المهارة الأضعف مع تطبيق يومي",
            ],
            cellsEn: [
              "50 to 69 points",
              "Repeat weakest unit",
              "Repeat the weakest skill's unit with daily practice",
            ],
          },
          {
            cellsAr: [
              "دون 50 نقطة",
              "Restart with system first",
              "ابن نظامًا يوميًا ثابتًا ثم أعد البرنامج بجرعات أصغر",
            ],
            cellsEn: [
              "Below 50 points",
              "Restart with system first",
              "Build a fixed daily system, then redo the program in smaller doses",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ الملخص بدل كتابة طبقاته بأسلوبك",
          en: "Mistake: copying the abstract instead of writing layers in your words",
        },
        body: {
          ar: "النسخ لا يثبت فهمًا ولا يبني لغة. اكتب المشكلة والطريقة والنتيجة بجملك أنت ولو أبسط من الأصل.",
          en: "Copying proves no understanding and builds no language. Write problem, method, and result in your own sentences, even simpler than the original.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: README لم تُختبر أوامره",
          en: "Mistake: README whose commands were never tested",
        },
        body: {
          ar: "أمر تثبيت مكسور واحد يهدم ثقة القارئ بالمشروع كله. بيئة نظيفة ونسخ ولصق فعلي قبل أي نشر.",
          en: "One broken installation command demolishes reader trust in the whole project. Clean environment and actual copy-paste before any publishing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقابلة تجريبية صامتة بلا تسجيل",
          en: "Mistake: silent mock interview without recording",
        },
        body: {
          ar: "القراءة الصامتة لا تدرب اللسان ولا تكشف التعثر. سجّل واستمع ولاحظ أين توقفت وأين أطلت، ثم أعد التسجيل مرة واحدة.",
          en: "Silent reading trains neither tongue nor reveals stumbling. Record, listen, note where you stopped and rambled, then re-record once.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نفّذ مهمة القراءة",
          en: "Exercise: do the reading task",
        },
        prompt: {
          ar: "اختر ملخص ورقة حقيقية من arXiv واكتب طبقاته الثلاث وثلاثة أسئلة نقدية بالإنجليزية.",
          en: "Choose a real arXiv abstract and write its three layers and three critical questions in English.",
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
          code: "Problem: ... Method: ... Result: ... vs baseline ...\nQuestions: Which dataset? Which baseline? What limitations?\n(Replace dots with your paper's real content in your own words.)",
          explanation: {
            ar: "القالب جاهز والمحتوى من ورقتك الحقيقية؛ هذه مهمة القراءة كاملة بثلاثين نقطة.",
            en: "The template is ready and content from your real paper; this is the full thirty-point reading task.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قيّم نفسك بالمعيار",
          en: "Exercise: assess yourself with the rubric",
        },
        prompt: {
          ar: "بعد إتمام المهام الثلاث، وزع نقاطك: قراءة 30 وكتابة 30 وتحدث 30 ونظام 10، واكتب خطوتك التالية بالإنجليزية.",
          en: "After the three tasks, distribute your points: reading 30, writing 30, speaking 30, system 10, and write your next step in English.",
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
          code: "Reading: 26/30. Writing: 24/30. Speaking: 21/30. System: 8/10.\nTotal: 79/100. My weakest skill is speaking.\nMy next step is daily recorded standup practice.",
          explanation: {
            ar: "تقييم رقمي صادق ومهارة أضعف محددة وخطوة تالية عملية؛ هكذا يختم المحترفون برامجهم.",
            en: "Honest numeric assessment, identified weakest skill, practical next step; that is how professionals close their programs.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المشروع الختامي ثلاث مهام: قراءة ملخص وكتابة README ومقابلة تجريبية.",
      "معيار مئة نقطة: قراءة وكتابة وتحدث ثلاثون لكل ونظام عشر.",
      "نتيجتك خريطة خطوة تالية لا حكم نهائي عليك.",
      "نظامك اليومي بعد البرنامج هو ما يحول المهارة إلى مسار مهني.",
    ],
    takeawaysEn: [
      "The capstone is three tasks: abstract reading, README writing, mock interview.",
      "100-point rubric: reading, writing, speaking thirty each, system ten.",
      "Your score is a next-step map, not a final judgment.",
      "Your daily system after the program turns skill into a career path.",
    ],
    glossary: [
      {
        term: "capstone",
        termAr: "مشروع ختامي تتويجي",
        definition: {
          ar: "مشروع أخير يجمع كل مهارات البرنامج في عمل واحد.",
          en: "A final project combining all program skills in one work.",
        },
      },
      {
        term: "rubric",
        termAr: "معيار تقييم مفصل",
        definition: {
          ar: "جدول نقاط يوزع الدرجات على كل مهارة ومعيار.",
          en: "A scoring table distributing points across skills and criteria.",
        },
      },
      {
        term: "mock interview",
        termAr: "مقابلة تجريبية",
        definition: {
          ar: "مقابلة تدريبية تحاكي الحقيقية دون ضغط التوظيف.",
          en: "A practice interview simulating the real one without hiring pressure.",
        },
      },
      {
        term: "critique",
        termAr: "نقد تحليلي",
        definition: {
          ar: "تقييم منهجي لنقاط قوة عمل ما وضعفه.",
          en: "Systematic evaluation of a work's strengths and weaknesses.",
        },
      },
      {
        term: "portfolio",
        termAr: "ملف أعمال",
        definition: {
          ar: "مجموعة مشاريعك الموثقة التي تعرض مهارتك مهنيا.",
          en: "Your documented projects showcasing professional skill.",
        },
      },
      {
        term: "assess",
        termAr: "يُقيّم",
        definition: {
          ar: "يقيس المستوى بمعايير محددة لا بانطباع عام.",
          en: "To measure level by specific criteria, not general impression.",
        },
      },
      {
        term: "milestone",
        termAr: "محطة إنجاز",
        definition: {
          ar: "نقطة تقدم مهمة في طريق هدف أكبر.",
          en: "An important progress point toward a bigger goal.",
        },
      },
      {
        term: "next step",
        termAr: "خطوة تالية",
        definition: {
          ar: "الإجراء العملي المباشر بعد إنجاز حالي.",
          en: "The immediate practical action after a current achievement.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Capstone rubric (100 points):\nReading a real abstract: 30\nWriting a complete README: 30\nMock interview speaking: 30\nDaily continuity system: 10\nMy next step is: _______________",
    quiz: [
      {
        questionAr: "مهام المشروع الختامي الثلاث هي:",
        questionEn: "The capstone's three tasks are:",
        optionsAr: [
          "قراءة ملخص وكتابة README ومقابلة تجريبية",
          "حفظ قاموس وترجمة وامتحان",
          "تصميم شعار وتسويق ومبيعات",
          "تثبيت أدوات فقط",
        ],
        optionsEn: [
          "Abstract reading, README writing, mock interview",
          "Dictionary memorization, translation, exam",
          "Logo design, marketing, sales",
          "Only installing tools",
        ],
        answer: 0,
        explanationAr:
          "قراءة وكتابة وتحدث مجتمعة كما في حياة المهندس الحقيقية.",
        explanationEn:
          "Reading, writing, and speaking together as in a real engineer's life.",
      },
      {
        questionAr: "توزيع معيار المئة نقطة:",
        questionEn: "The 100-point rubric distribution:",
        optionsAr: [
          "قراءة 50 وكتابة 50",
          "قراءة وكتابة وتحدث 30 لكل ونظام 10",
          "كل مهارة 25 بالتساوي",
          "تحدث 100 وحده",
        ],
        optionsEn: [
          "Reading 50, writing 50",
          "Reading, writing, speaking 30 each, system 10",
          "Each skill 25 equally",
          "Speaking 100 alone",
        ],
        answer: 1,
        explanationAr: "ثلاث مهارات ثلاثون لكل ونظام الاستمرارية عشر.",
        explanationEn: "Three skills thirty each and continuity system ten.",
      },
      {
        questionAr: "نتيجة 79 من مئة تعني:",
        questionEn: "A score of 79 out of 100 means:",
        optionsAr: [
          "فشل نهائي لا أمل بعده",
          "جاهز تمامًا بلا أي تحسين",
          "قوي يحتاج صقل أضعف مهارة",
          "إعادة البرنامج من الصفر حتمًا",
        ],
        optionsEn: [
          "Final failure with no hope",
          "Fully ready with no improvement",
          "Strong, needs polishing the weakest skill",
          "Must restart the program from zero",
        ],
        answer: 2,
        explanationAr: "سبعون إلى تسعة وثمانين مستوى قوي يصقل أضعف مهارة.",
        explanationEn:
          "Seventy to eighty-nine is strong, polishing the weakest skill.",
      },
      {
        questionAr: "بعد إنهاء البرنامج، ما يحفظ مهارتك؟",
        questionEn: "After finishing the program, what preserves your skill?",
        optionsAr: [
          "شهادة الإتمام وحدها",
          "حماس يوم التخرج",
          "نسيان كل شيء والبدء مجددًا",
          "نظام يومي صغير مستمر",
        ],
        optionsEn: [
          "The completion certificate alone",
          "Graduation day enthusiasm",
          "Forgetting everything and restarting",
          "A small continuous daily system",
        ],
        answer: 3,
        explanationAr: "النظام اليومي يحول مهارة البرنامج إلى مسار مهني دائم.",
        explanationEn:
          "The daily system turns program skill into a lasting career path.",
      },
    ],
  },
];
