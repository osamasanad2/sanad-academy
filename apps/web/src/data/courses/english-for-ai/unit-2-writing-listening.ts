import type { CourseLesson } from "@/data/course-types";

export const englishForAiUnit2Lessons: CourseLesson[] = [
  {
    slug: "writing-prompts-in-english",
    titleAr: "كتابة البرومبتات بالإنجليزية (Writing Prompts in English)",
    titleEn: "Writing Prompts in English",
    summaryAr:
      "النموذج اللغوي يفهم العربية لكن أفضل نتائجه غالبًا بالإنجليزية، خاصة في المهام التقنية. تتعلم بنية البرومبت الاحترافي: دور وسياق ومهمة وقيود ومثال وشكل مخرجات، وأفعال الطلب الدقيقة، وحلقة التحسين بالتغذية الراجعة.",
    summaryEn:
      "Language models understand Arabic, but their best results are often in English, especially for technical tasks. You learn the professional prompt structure: role, context, task, constraints, example, output format, precise request verbs, and the feedback improvement loop.",
    duration: "70 دقيقة",
    source: "https://platform.openai.com/docs/guides/prompt-engineering",
    prerequisitesAr: [
      "مفردات الذكاء الاصطناعي الأساسية من الوحدة الأولى.",
      "تجربة استخدام أي نموذج لغوي ولو مرة واحدة.",
    ],
    prerequisitesEn: [
      "Core AI vocabulary from unit one.",
      "Experience using any language model at least once.",
    ],
    objectivesAr: [
      "بناء برومبت كامل: دور وسياق ومهمة وقيود وشكل مخرجات.",
      "استخدام أفعال طلب دقيقة: summarize وcompare وextract وrewrite.",
      "إعطاء أمثلة داخل البرومبت (Few-shot) لتثبيت الشكل.",
      "تحسين النتيجة بحلقة تغذية راجعة قصيرة.",
    ],
    objectivesEn: [
      "Build a complete prompt: role, context, task, constraints, output format.",
      "Use precise request verbs: summarize, compare, extract, rewrite.",
      "Give examples inside the prompt (few-shot) to fix the format.",
      "Improve results with a short feedback loop.",
    ],
    explanationAr: [
      "البرومبت (Prompt: النص الذي تكتبه للنموذج اللغوي) ليس سؤالًا عابرًا بل مواصفة عمل. البرومبت الاحترافي له ستة أجزاء: الدور (Role: من أنت؟ مثل «You are a senior data scientist»)، السياق (Context: خلفية المهمة)، المهمة (Task: المطلوب بالضبط)، القيود (Constraints: حدود مثل الطول واللغة وما يجب تجنبه)، مثال (Example: نموذج للمخرجات المطلوبة)، وشكل المخرجات (Output Format: جدول أو قائمة أو JSON). كل جزء ناقص يترك للنموذج تخمينًا قد يخطئه.",
      "أفعال الطلب تصنع الفرق: summarize لخّص، compare قارن، extract استخرج، classify صنّف، rewrite أعد الصياغة، translate ترجم، explain اشرح، list اذكر في قائمة، step by step خطوة بخطوة. قارن بين «Tell me about overfitting» الغامضة و«Explain overfitting to a beginner in 3 sentences with one daily-life example» الدقيقة؛ الثانية تحدد الجمهور والطول والمثال فتأتي النتيجة جاهزة للاستخدام.",
      "تقنية الأمثلة القليلة (Few-shot Prompting: إعطاء مثالين أو ثلاثة قبل الطلب) تثبّت شكل المخرجات دون شرح طويل: تعطي مدخلًا ومخرجه الصحيح مرتين ثم مدخلك الجديد فيكمل النموذج النمط. وبعد النتيجة الأولى لا تبدأ من الصفر؛ استخدم حلقة التحسين: «Make it shorter» اجعله أقصر، «Add a table» أضف جدولًا، «Use simpler English» استخدم إنجليزية أبسط. البرومبت الجيد حوار قصير لا طلقة واحدة.",
    ],
    explanationEn: [
      "A prompt is not a casual question but a work specification. A professional prompt has six parts: role (who are you? e.g. 'You are a senior data scientist'), context (task background), task (exactly what is wanted), constraints (limits like length, language, what to avoid), an example (a model of desired output), and output format (table, list, or JSON). Every missing part leaves the model a guess it may get wrong.",
      "Request verbs make the difference: summarize, compare, extract, classify, rewrite, translate, explain, list, step by step. Compare vague 'Tell me about overfitting' with precise 'Explain overfitting to a beginner in 3 sentences with one daily-life example'; the second fixes audience, length, and example, so the result arrives ready to use.",
      "Few-shot prompting (giving two or three examples before the request) fixes output format without long explanation: give input and correct output twice, then your new input, and the model completes the pattern. After the first result, do not restart; use the improvement loop: 'Make it shorter', 'Add a table', 'Use simpler English'. A good prompt is a short dialogue, not a single shot.",
    ],
    sections: [
      {
        title: {
          ar: "برومبت ضعيف مقابل احترافي",
          en: "Weak versus professional prompt",
        },
        paragraphs: {
          ar: [
            "البرومبت الضعيف سطر غامض نتيجته مقال عام. القوي يحدد الدور (معلم صبور)، الجمهور (مبتدئ)، الطول (5 جمل)، المثال (من الحياة اليومية)، القيد (تجنب الرياضيات)، والخاتمة (سؤال تحقق). لاحظ أن كل جملة في البرومبت القوي قرار تصميمي؛ كتابة البرومبتات مهارة هندسية لا حظ.",
            "طريقة القراءة هنا ثابتة في كل البرنامج: أولًا اقرأ النص الإنجليزي كاملًا دون قاموس وحاول التقاط الفكرة العامة، ثم أعد قراءته جملة جملة وابحث عن الفاعل (Subject: من فعل؟) والفعل (Verb: ماذا فعل؟) والمفعول به (Object: على ماذا وقع الفعل؟). أخيرًا ترجم فقط الكلمات التي تمنع الفهم، لا كل كلمة. هذه الطريقة أسرع من الترجمة الحرفية وتبني فهمًا حقيقيًا يبقى معك.",
          ],
          en: [
            "The weak prompt is one vague line yielding a generic essay. The strong one fixes role (patient teacher), audience (beginner), length (5 sentences), example (daily life), constraint (avoid math), and ending (a check question). Every sentence in the strong prompt is a design decision; prompt writing is engineering, not luck.",
            "Our reading method stays constant across the program: first read the whole English text without a dictionary and catch the general idea, then reread sentence by sentence finding the subject (who?), the verb (did what?), and the object (to what?). Finally, look up only the words that block understanding, not every word. This is faster than word-by-word translation and builds real, lasting comprehension.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Weak: Tell me about neural networks.\nStrong: You are a patient teacher. Explain neural networks\nto a beginner in 5 sentences. Use one daily-life example.\nAvoid math. End with one question to check understanding.",
          explanation: {
            ar: "اقرأ هذا النص بصوت مرتفع مرة، ثم غطِّ الشرح العربي وحاول أن تقول معناه بالعربية من ذاكرتك. إن نجحت في الفكرة العامة فأنت على الطريق الصحيح حتى لو فاتتك كلمة أو كلمتان.",
            en: "Read this text aloud once, then cover the Arabic explanation and say its meaning in Arabic from memory. If you got the general idea, you are on the right track even if you missed a word or two.",
          },
        },
      },
      {
        title: {
          ar: "برومبت أمثلة قليلة",
          en: "A few-shot prompt",
        },
        paragraphs: {
          ar: [
            "مثالان يكفيان لتعليم النموذج المهمة والشكل معًا: صنّف المشاعر (sentiment) إلى إيجابي أو سلبي. لاحظ السهم يفصل المدخل عن المخرج، والنص الأخير بلا إجابة ليكملها النموذج. هذه التقنية أقوى من شرح طويل لما تريده، خاصة في التصنيف والاستخراج والتنسيق.",
            "جدول المفردات التالي هو قلب الدرس: كل مصطلح إنجليزي مع معناه العربي ومثال إنجليزي قصير. لا تحفظ الجدول دفعة واحدة؛ اقرأ كل مصطلح داخل مثاله، ثم اصنع جملة من عندك عن مشروعك أو دراستك. الكلمة التي تستخدمها في جملة من صنعك تثبت في الذاكرة أضعاف الكلمة التي تقرؤها فقط.",
          ],
          en: [
            "Two examples teach the model task and format together: classify sentiment as positive or negative. The arrow separates input from output, and the last text has no answer for the model to complete. This beats long explanations of what you want, especially for classification, extraction, and formatting.",
            "The vocabulary table below is the heart of the lesson: each English term with its Arabic meaning and a short English example. Do not memorize the table at once; read each term inside its example, then make your own sentence about your project or studies. A word you use in your own sentence sticks far better than one you only read.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Classify the sentiment:\nText: I love this course! -> Positive\nText: The video was boring. -> Negative\nText: The lesson was okay, but long. ->",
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
                "prompt",
                "برومبت / نص الطلب",
                "Write a clear prompt with constraints.",
              ],
              cellsEn: [
                "prompt",
                "The text you write for a language model to respond to.",
                "Write a clear prompt with constraints.",
              ],
            },
            {
              cellsAr: ["role", "دور", "You are a senior data scientist."],
              cellsEn: [
                "role",
                "The persona or expertise you ask the model to adopt.",
                "You are a senior data scientist.",
              ],
            },
            {
              cellsAr: [
                "context",
                "سياق",
                "Context: I am a beginner learning Python.",
              ],
              cellsEn: [
                "context",
                "Task background helping the model understand correctly.",
                "Context: I am a beginner learning Python.",
              ],
            },
            {
              cellsAr: [
                "constraints",
                "قيود",
                "Constraints: maximum 100 words, simple English.",
              ],
              cellsEn: [
                "constraints",
                "Limits on the result such as length, language, exclusions.",
                "Constraints: maximum 100 words, simple English.",
              ],
            },
            {
              cellsAr: [
                "summarize",
                "يلخص",
                "Summarize this paper in five bullets.",
              ],
              cellsEn: [
                "summarize",
                "To shorten a text keeping its core ideas.",
                "Summarize this paper in five bullets.",
              ],
            },
            {
              cellsAr: [
                "extract",
                "يستخرج",
                "Extract all dates from the document.",
              ],
              cellsEn: [
                "extract",
                "To pull specific information from a larger text.",
                "Extract all dates from the document.",
              ],
            },
            {
              cellsAr: [
                "few-shot",
                "أمثلة قليلة",
                "Few-shot examples improve consistency.",
              ],
              cellsEn: [
                "few-shot",
                "Giving two or three examples before the request to fix format.",
                "Few-shot examples improve consistency.",
              ],
            },
            {
              cellsAr: [
                "output format",
                "شكل المخرجات",
                "Output format: a markdown table.",
              ],
              cellsEn: [
                "output format",
                "The required result shape: table, list, or JSON.",
                "Output format: a markdown table.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حلقة تحسين النتيجة",
          en: "The result improvement loop",
        },
        paragraphs: {
          ar: [
            "ثلاث رسائل متابعة قصيرة تحوّل إجابة جيدة إلى إجابة مثالية لحاجتك: أقصر، مع جدول مقارنة، بإنجليزية أبسط. لا تعيد كتابة البرومبت من الصفر كل مرة؛ عدّل النتيجة القائمة. وكلمة maximum تعني بحد أقصى، وهي قيد طول صريح يفهمه النموذج جيدًا.",
            "أنماط جمل جاهزة للاستخدام الفوري: «You are a ... Explain ... to ...» وتعني أنت... اشرح... لـ...، مثال: You are a teacher. Explain gradients to a beginner.؛ «Summarize ... in ... bullets» وتعني لخّص... في... نقاط، مثال: Summarize this abstract in 3 bullets.؛ «Avoid ... and use ... instead» وتعني تجنب... واستخدم... بدلًا، مثال: Avoid jargon and use simple words instead.. انسخ النمط وغيّر الكلمات المتغيرة فقط؛ هكذا يتكلم المحترفون: قوالب ثابتة تملؤها بمحتوى جديد.",
          ],
          en: [
            "Three short follow-ups turn a good answer into a perfect one for your need: shorter, with a comparison table, in simpler English. Do not rewrite the prompt from scratch each time; adjust the existing result. Maximum is an explicit length constraint models understand well.",
            "Ready-to-use sentence patterns: 'You are a ... Explain ... to ...' — for example: You are a teacher. Explain gradients to a beginner.; 'Summarize ... in ... bullets' — for example: Summarize this abstract in 3 bullets.; 'Avoid ... and use ... instead' — for example: Avoid jargon and use simple words instead.. Copy the pattern and change only the variable words; this is how professionals speak: fixed frames filled with new content.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "First answer received. Then:\n- Make it shorter, maximum 80 words.\n- Add a comparison table.\n- Rewrite in simpler English for beginners.",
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
            ar: "احتفظ بمكتبة برومبتاتك الناجحة في ملف واحد مصنفة بالمهمة؛ بعد أشهر تصبح لديك أدوات جاهزة تعيد استخدامها وتطوّرها بدل البدء كل مرة من فراغ.",
            en: "Keep your successful prompts in one file organized by task; after months you own ready tools to reuse and improve instead of starting from blank each time.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: أي تقنية برومبت لمهمتك؟",
          en: "Decision: which prompt technique for your task?",
        },
        headers: {
          ar: ["الموقف", "الاختيار الصحيح", "لماذا"],
          en: ["Situation", "Right choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "شكل مخرجات ثابت متكرر",
              "Few-shot examples",
              "المثالان يثبتان الشكل دون شرح طويل",
            ],
            cellsEn: [
              "A fixed recurring output format",
              "Few-shot examples",
              "Two examples fix format without long explanation",
            ],
          },
          {
            cellsAr: [
              "شرح لمستوى محدد",
              "Role + audience",
              "الدور والجمهور يحددان العمق والأسلوب",
            ],
            cellsEn: [
              "Explanation for a specific level",
              "Role + audience",
              "Role and audience set depth and style",
            ],
          },
          {
            cellsAr: [
              "نتيجة طويلة أو معقدة",
              "Feedback loop",
              "عدّل القائم بقيود قصيرة بدل إعادة البدء",
            ],
            cellsEn: [
              "Result too long or complex",
              "Feedback loop",
              "Adjust the existing result with short constraints",
            ],
          },
          {
            cellsAr: [
              "مهمة متعددة الخطوات",
              "Step by step",
              "اطلب التفكير خطوة بخطوة قبل الإجابة",
            ],
            cellsEn: [
              "A multi-step task",
              "Step by step",
              "Ask for step-by-step reasoning before the answer",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: برومبت غامض وتوقع نتيجة دقيقة",
          en: "Mistake: vague prompt, precise expectation",
        },
        body: {
          ar: "النموذج لا يقرأ أفكارك؛ كل ما لم تحدده سيخمنه. حدد الجمهور والطول والشكل والمثال قبل أن تلوم النتيجة.",
          en: "The model cannot read your mind; whatever you do not specify, it guesses. Fix audience, length, format, and example before blaming the result.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: طلبات كثيرة متناقضة في رسالة واحدة",
          en: "Mistake: many contradictory requests in one message",
        },
        body: {
          ar: "«اشرح بعمق في جملة واحدة للمبتدئين والخبراء» طلب مستحيل. مهمة رئيسية واحدة لكل برومبت، والباقي في المتابعات.",
          en: "'Explain deeply in one sentence for beginners and experts' is impossible. One main task per prompt; the rest in follow-ups.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصديق كل مخرجات النموذج دون تحقق",
          en: "Mistake: believing all model output without verification",
        },
        body: {
          ar: "النماذج قد تخترع مراجع وأرقامًا بثقة كاملة. تحقق من الحقائق والأكواد قبل استخدامها في عمل أو بحث.",
          en: "Models can invent references and numbers with full confidence. Verify facts and code before using them in work or research.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اكتب برومبتًا احترافيًا",
          en: "Exercise: write a professional prompt",
        },
        prompt: {
          ar: "اكتب برومبتًا إنجليزيًا من خمس جمل يطلب شرح الانحدار الخطي لمبتدئ مع دور وقيود وشكل مخرجات.",
          en: "Write a five-sentence English prompt asking for a linear regression explanation for a beginner, with role, constraints, and output format.",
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
          code: "You are a patient AI teacher.\nExplain linear regression to a complete beginner.\nUse one daily-life example and avoid math formulas.\nMaximum 120 words.\nEnd with a short summary in 2 bullets.",
          explanation: {
            ar: "خمس جمل فيها دور ومهمة وقيدان وشكل خاتمة؛ برومبت جاهز للاستخدام الفعلي.",
            en: "Five sentences with role, task, two constraints, and ending format; a prompt ready for real use.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: برومبت أمثلة قليلة",
          en: "Exercise: few-shot prompt",
        },
        prompt: {
          ar: "اصنع برومبت تصنيف رسائل بريد إلى عاجل أو عادي بمثالين ثم رسالة جديدة.",
          en: "Create an email classification prompt (urgent or normal) with two examples and a new email.",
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
          code: "Classify each email as Urgent or Normal:\nEmail: Server is down now! -> Urgent\nEmail: Monthly newsletter -> Normal\nEmail: Meeting moved to tomorrow ->",
          explanation: {
            ar: "مثالان واضحان ونمط ثابت؛ النموذج سيكمل التصنيف بالشكل نفسه.",
            en: "Two clear examples and a fixed pattern; the model completes classification in the same format.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البرومبت مواصفة: دور وسياق ومهمة وقيود ومثال وشكل مخرجات.",
      "أفعال دقيقة: summarize وcompare وextract وrewrite.",
      "الأمثلة القليلة تثبّت الشكل أقوى من الشرح الطويل.",
      "حسّن النتيجة بحلقة متابعات قصيرة ولا تبدأ من الصفر.",
    ],
    takeawaysEn: [
      "A prompt is a specification: role, context, task, constraints, example, output format.",
      "Precise verbs: summarize, compare, extract, rewrite.",
      "Few-shot examples fix format better than long explanations.",
      "Improve with a short feedback loop; do not restart from zero.",
    ],
    glossary: [
      {
        term: "prompt",
        termAr: "برومبت / نص الطلب",
        definition: {
          ar: "النص الذي تكتبه للنموذج اللغوي ليستجيب له.",
          en: "The text you write for a language model to respond to.",
        },
      },
      {
        term: "role",
        termAr: "دور",
        definition: {
          ar: "الشخصية أو الخبرة التي تطلب من النموذج تقمصها.",
          en: "The persona or expertise you ask the model to adopt.",
        },
      },
      {
        term: "context",
        termAr: "سياق",
        definition: {
          ar: "خلفية المهمة التي تساعد النموذج على الفهم الصحيح.",
          en: "Task background helping the model understand correctly.",
        },
      },
      {
        term: "constraints",
        termAr: "قيود",
        definition: {
          ar: "حدود على النتيجة مثل الطول واللغة والممنوعات.",
          en: "Limits on the result such as length, language, exclusions.",
        },
      },
      {
        term: "summarize",
        termAr: "يلخص",
        definition: {
          ar: "يختصر نصًا مع الحفاظ على أفكاره الأساسية.",
          en: "To shorten a text keeping its core ideas.",
        },
      },
      {
        term: "extract",
        termAr: "يستخرج",
        definition: {
          ar: "يسحب معلومات محددة من نص أكبر.",
          en: "To pull specific information from a larger text.",
        },
      },
      {
        term: "few-shot",
        termAr: "أمثلة قليلة",
        definition: {
          ar: "إعطاء مثالين أو ثلاثة قبل الطلب لتثبيت الشكل.",
          en: "Giving two or three examples before the request to fix format.",
        },
      },
      {
        term: "output format",
        termAr: "شكل المخرجات",
        definition: {
          ar: "الصيغة المطلوبة للنتيجة: جدول أو قائمة أو JSON.",
          en: "The required result shape: table, list, or JSON.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "You are a patient teacher. Explain neural networks\nto a beginner in 5 sentences. Use one daily-life example.\nAvoid math. End with one question to check understanding.",
    quiz: [
      {
        questionAr: "ما أول جزء في البرومبت الاحترافي غالبًا؟",
        questionEn: "What is usually the first part of a professional prompt?",
        optionsAr: [
          "الدور Role",
          "الاعتذار",
          "قائمة المراجع",
          "التوقيع الشخصي",
        ],
        optionsEn: [
          "The role",
          "An apology",
          "A reference list",
          "A personal signature",
        ],
        answer: 0,
        explanationAr: "الدور يحدد خبرة النموذج وأسلوبه من أول سطر.",
        explanationEn:
          "The role sets the model's expertise and style from line one.",
      },
      {
        questionAr: "Few-shot تعني:",
        questionEn: "Few-shot means:",
        optionsAr: [
          "طلبًا قصيرًا جدًا",
          "إعطاء أمثلة قبل الطلب",
          "نموذجًا صغير الحجم في معظم الحالات العملية المعتادة",
          "إجابة واحدة فقط",
        ],
        optionsEn: [
          "A very short request in most usual practical cases",
          "Giving examples before the request",
          "A small-sized model",
          "Only one answer",
        ],
        answer: 1,
        explanationAr: "أمثلة قليلة قبل الطلب تثبّت الشكل والمهمة.",
        explanationEn: "Few examples before the request fix format and task.",
      },
      {
        questionAr: "أي فعل يعني استخرج معلومات محددة؟",
        questionEn: "Which verb means pull specific information?",
        optionsAr: [
          "avoid",
          "rewrite في معظم الحالات العملية المعتادة",
          "extract",
          "compare",
        ],
        optionsEn: [
          "avoid",
          "rewrite in most usual practical cases",
          "extract",
          "compare",
        ],
        answer: 2,
        explanationAr: "extract يستخرج عناصر محددة من نص أكبر.",
        explanationEn: "Extract pulls specific items from a larger text.",
      },
      {
        questionAr: "النتيجة طويلة جدًا، أفضل خطوة:",
        questionEn: "The result is too long; best step:",
        optionsAr: [
          "حذف المحادثة والبدء من الصفر في معظم الحالات العملية المعتادة",
          "قبولها كما هي دائمًا",
          "تغيير الموضوع كاملًا",
          "متابعة قصيرة: Make it shorter",
        ],
        optionsEn: [
          "Delete the chat and restart in most usual practical cases",
          "Always accept it as is",
          "Change the topic completely",
          "Short follow-up: Make it shorter",
        ],
        answer: 3,
        explanationAr: "حلقة التحسين تعدّل القائم بقيود قصيرة.",
        explanationEn:
          "The feedback loop adjusts the existing result with short constraints.",
      },
    ],
  },
  {
    slug: "writing-commit-messages-prs-issues",
    titleAr:
      "كتابة رسائل الالتزام وطلبات الدمج والقضايا (Commits, PRs & Issues)",
    titleEn: "Writing Commit Messages, Pull Requests, and Issues",
    summaryAr:
      "إنجليزية GitHub اليومية: رسالة التزام واضحة بصيغة الأمر، ووصف طلب دمج يشرح ماذا ولماذا وكيف اختُبر، وقضية احترافية، وردود مهذبة على مراجعات الكود دون حساسية.",
    summaryEn:
      "Everyday GitHub English: a clear imperative commit message, a pull request description explaining what, why, and how it was tested, a professional issue, and polite replies to code reviews without defensiveness.",
    duration: "65 دقيقة",
    source: "https://www.conventionalcommits.org/",
    prerequisitesAr: [
      "قراءة قضايا GitHub من درس رسائل الأخطاء.",
      "معرفة أساسية بـGit: commit وbranch وpush.",
    ],
    prerequisitesEn: [
      "Reading GitHub issues from the error-messages lesson.",
      "Basic Git knowledge: commit, branch, push.",
    ],
    objectivesAr: [
      "كتابة رسالة التزام بصيغة الأمر وبنية متعارف عليها.",
      "وصف طلب دمج: ماذا ولماذا وكيف اختُبر.",
      "الرد على تعليقات مراجعة الكود بمهنية وهدوء.",
      "استخدام أفعال التغيير: add وfix وupdate وremove وrefactor.",
    ],
    objectivesEn: [
      "Write an imperative commit message in conventional structure.",
      "Describe a pull request: what, why, how tested.",
      "Reply to code review comments professionally and calmly.",
      "Use change verbs: add, fix, update, remove, refactor.",
    ],
    explanationAr: [
      "رسالة الالتزام (Commit Message: وصف قصير لتغيير حفظته في Git) تُكتب بصيغة الأمر (Imperative: فعل أمر مثل Add وFix) كأنك تأمر الكود: «Add login page» أضف صفحة دخول، لا «Added» ولا «Adding». الصيغة المتعارف عليها (Conventional Commits) تبدأ بنوع: feat لميزة جديدة، fix لإصلاح عطل، docs للتوثيق، refactor لإعادة هيكلة دون تغيير سلوك، test للاختبارات. مثال كامل: «fix: handle empty dataset in training».",
      "طلب الدمج (Pull Request ويُختصر PR: طلب دمج تغييراتك في المشروع) يحتاج وصفًا يجيب ثلاثة أسئلة: ماذا غيّرت؟ (What) ولماذا؟ (Why) وكيف اختبرته؟ (How tested) مع ربط القضية ذات الصلة بعبارة «Closes #12» أي يغلق القضية رقم 12 عند الدمج. الوصف الجيد يجعل المراجع يفهم في دقيقة ويوافق بسرعة؛ الوصف الفارغ يجعل تغييرك ينتظر أيامًا.",
      "مراجعة الكود (Code Review) ليست هجومًا شخصيًا بل ثقافة مهنية: تعليقات مثل «Please rename this variable» و«Consider extracting this into a function» اقتراحات تحسين. الرد المهذب: «Good point, fixed in the latest commit» نقطة جيدة، أُصلحت في آخر التزام، أو «I kept it this way because...» أبقيته هكذا لأن. الدفاعية والحدة تدمر سمعتك المهنية أكثر من أي عطل برمجي.",
    ],
    explanationEn: [
      "A commit message is written in the imperative (Add, Fix) as if commanding the code: 'Add login page', not 'Added' or 'Adding'. Conventional Commits start with a type: feat for a new feature, fix for a bug fix, docs for documentation, refactor for restructuring without behavior change, test for tests. Full example: 'fix: handle empty dataset in training'.",
      "A pull request (PR) needs a description answering three questions: What did you change? Why? How did you test it? — linking the related issue with 'Closes #12'. A good description lets the reviewer understand in a minute and approve quickly; an empty one leaves your change waiting for days.",
      "Code review is not a personal attack but a professional culture: comments like 'Please rename this variable' and 'Consider extracting this into a function' are improvement suggestions. Polite replies: 'Good point, fixed in the latest commit', or 'I kept it this way because...'. Defensiveness and sharpness damage your professional reputation more than any bug.",
    ],
    sections: [
      {
        title: {
          ar: "رسائل التزام جيدة وسيئة",
          en: "Good and bad commit messages",
        },
        paragraphs: {
          ar: [
            "الرسائل السيئة لا تخبر أحدًا بشيء بعد شهر. الجيدة تبدأ بنوع ثم فعل أمر ثم وصف محدد: أضف محمّل بيانات مشاعر عربية، عالج المدخل الفارغ في دالة التنبؤ، اشرح التثبيت على ويندوز. لاحظ الحروف الصغيرة بعد النقطتين وغياب النقطة في النهاية؛ أسلوب متعارف عليه في المشاريع المفتوحة.",
            "طريقة القراءة هنا ثابتة في كل البرنامج: أولًا اقرأ النص الإنجليزي كاملًا دون قاموس وحاول التقاط الفكرة العامة، ثم أعد قراءته جملة جملة وابحث عن الفاعل (Subject: من فعل؟) والفعل (Verb: ماذا فعل؟) والمفعول به (Object: على ماذا وقع الفعل؟). أخيرًا ترجم فقط الكلمات التي تمنع الفهم، لا كل كلمة. هذه الطريقة أسرع من الترجمة الحرفية وتبني فهمًا حقيقيًا يبقى معك.",
          ],
          en: [
            "Bad messages tell nobody anything after a month. Good ones start with a type, imperative verb, and specific description. Note lowercase after the colon and no final period; the conventional style in open-source projects.",
            "Our reading method stays constant across the program: first read the whole English text without a dictionary and catch the general idea, then reread sentence by sentence finding the subject (who?), the verb (did what?), and the object (to what?). Finally, look up only the words that block understanding, not every word. This is faster than word-by-word translation and builds real, lasting comprehension.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Bad:  stuff / fix bug / final version 2\nGood: feat: add Arabic sentiment dataset loader\nGood: fix: handle empty input in predict()\nGood: docs: explain installation on Windows",
          explanation: {
            ar: "اقرأ هذا النص بصوت مرتفع مرة، ثم غطِّ الشرح العربي وحاول أن تقول معناه بالعربية من ذاكرتك. إن نجحت في الفكرة العامة فأنت على الطريق الصحيح حتى لو فاتتك كلمة أو كلمتان.",
            en: "Read this text aloud once, then cover the Arabic explanation and say its meaning in Arabic from memory. If you got the general idea, you are on the right track even if you missed a word or two.",
          },
        },
      },
      {
        title: {
          ar: "وصف طلب دمج كامل",
          en: "A complete pull request description",
        },
        paragraphs: {
          ar: [
            "أربعة أسطر تجيب كل أسئلة المراجع: ماذا ولماذا وكيف اختُبر وربط القضية. كلمة unit tests تعني اختبارات وحدة صغيرة آلية. هذا الوصف يجعل طلبك يُراجع ويُدمج بسرعة، ويبني سمعتك كمساهم محترف في أي مشروع مفتوح المصدر.",
            "جدول المفردات التالي هو قلب الدرس: كل مصطلح إنجليزي مع معناه العربي ومثال إنجليزي قصير. لا تحفظ الجدول دفعة واحدة؛ اقرأ كل مصطلح داخل مثاله، ثم اصنع جملة من عندك عن مشروعك أو دراستك. الكلمة التي تستخدمها في جملة من صنعك تثبت في الذاكرة أضعاف الكلمة التي تقرؤها فقط.",
          ],
          en: [
            "Four lines answering every reviewer question: what, why, how tested, and the issue link. This description gets your request reviewed and merged quickly and builds your reputation as a professional contributor to any open-source project.",
            "The vocabulary table below is the heart of the lesson: each English term with its Arabic meaning and a short English example. Do not memorize the table at once; read each term inside its example, then make your own sentence about your project or studies. A word you use in your own sentence sticks far better than one you only read.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "What: Add early stopping to the training loop.\nWhy: Prevent overfitting on small datasets.\nHow tested: Ran unit tests; accuracy improved 2% on validation.\nCloses #45",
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
                "commit",
                "التزام / حفظ تغيير",
                "Commit small changes with clear messages.",
              ],
              cellsEn: [
                "commit",
                "Saving a set of changes in Git with a descriptive message.",
                "Commit small changes with clear messages.",
              ],
            },
            {
              cellsAr: [
                "pull request",
                "طلب دمج",
                "Open a pull request for review.",
              ],
              cellsEn: [
                "pull request",
                "A request to merge your branch changes into the main project.",
                "Open a pull request for review.",
              ],
            },
            {
              cellsAr: [
                "refactor",
                "يعيد هيكلة",
                "Refactor the training loop for clarity.",
              ],
              cellsEn: [
                "refactor",
                "To improve code structure without changing external behavior.",
                "Refactor the training loop for clarity.",
              ],
            },
            {
              cellsAr: [
                "review",
                "مراجعة",
                "Thanks for the review; I addressed the comments.",
              ],
              cellsEn: [
                "review",
                "A teammate checking your code before merge, suggesting improvements.",
                "Thanks for the review; I addressed the comments.",
              ],
            },
            {
              cellsAr: ["merge", "يدمج", "Merge the feature branch into main."],
              cellsEn: [
                "merge",
                "To combine one branch's changes into another.",
                "Merge the feature branch into main.",
              ],
            },
            {
              cellsAr: [
                "branch",
                "فرع",
                "Create a branch for the new feature.",
              ],
              cellsEn: [
                "branch",
                "A development line separate from the main code.",
                "Create a branch for the new feature.",
              ],
            },
            {
              cellsAr: [
                "approve",
                "يوافق / يعتمد",
                "Two reviewers approved the change.",
              ],
              cellsEn: [
                "approve",
                "To accept a pull request after review.",
                "Two reviewers approved the change.",
              ],
            },
            {
              cellsAr: [
                "address",
                "يعالج / يرد على",
                "I addressed all review comments.",
              ],
              cellsEn: [
                "address",
                "To handle a comment or problem and resolve it.",
                "I addressed all review comments.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ردود على مراجعة كود",
          en: "Replies to code review",
        },
        paragraphs: {
          ar: [
            "حوار مراجعة مهذب: المراجع يطلب إعادة تسمية للوضوح (clarity)، وأنت تشكر وتصلح. يسأل عن مكتبة، فتشرح سببك بهدوء: تجنب تبعية ثقيلة (heavy dependency). لا دفاعية ولا جدال؛ شرح وأدلة. هكذا تُبنى الثقة المهنية في فرق البرمجيات العالمية.",
            "أنماط جمل جاهزة للاستخدام الفوري: «feat: add ...» وتعني ميزة: أضف...، مثال: feat: add export to CSV.؛ «Closes #...» وتعني يغلق القضية رقم...، مثال: Closes #45؛ «Good point, fixed in ...» وتعني نقطة جيدة، أُصلحت في...، مثال: Good point, fixed in the latest commit.. انسخ النمط وغيّر الكلمات المتغيرة فقط؛ هكذا يتكلم المحترفون: قوالب ثابتة تملؤها بمحتوى جديد.",
          ],
          en: [
            "A polite review dialogue: the reviewer asks for a rename for clarity; you thank and fix. Asked about a library, you calmly explain: avoiding a heavy dependency. No defensiveness, no argument; explanation and evidence. That is how professional trust is built in global software teams.",
            "Ready-to-use sentence patterns: 'feat: add ...' — for example: feat: add export to CSV.; 'Closes #...' — for example: Closes #45; 'Good point, fixed in ...' — for example: Good point, fixed in the latest commit.. Copy the pattern and change only the variable words; this is how professionals speak: fixed frames filled with new content.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Reviewer: Please rename x to input_features for clarity.\nYou: Good point, renamed in the latest commit.\nReviewer: Why not use a library here?\nYou: I kept it manual to avoid a heavy dependency.",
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
            ar: "قبل فتح طلب دمج، اقرأ وصفك بعين مراجع لا يعرف شيئًا عن عملك؛ إن فهم الماذا واللماذا في دقيقة فوصفك جاهز.",
            en: "Before opening a pull request, read your description with a reviewer's eyes who knows nothing of your work; if they grasp what and why in a minute, it is ready.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: أي نوع التزام؟",
          en: "Decision: which commit type?",
        },
        headers: {
          ar: ["الموقف", "الاختيار الصحيح", "لماذا"],
          en: ["Situation", "Right choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "ميزة جديدة للمستخدم",
              "feat",
              "نوع الميزات الجديدة في الصيغة المتعارف عليها",
            ],
            cellsEn: [
              "A new user-facing feature",
              "feat",
              "The new-feature type in conventional commits",
            ],
          },
          {
            cellsAr: ["إصلاح عطل قائم", "fix", "نوع الإصلاحات مهما صغُر العطل"],
            cellsEn: [
              "Fixing an existing bug",
              "fix",
              "The fix type however small the bug",
            ],
          },
          {
            cellsAr: [
              "تعديل شرح أو README فقط",
              "docs",
              "توثيق لا يمس سلوك الكود",
            ],
            cellsEn: [
              "Only explanation or README changes",
              "docs",
              "Documentation not touching code behavior",
            ],
          },
          {
            cellsAr: [
              "تحسين بنية دون تغيير سلوك",
              "refactor",
              "إعادة هيكلة آمنة بلا تغيير خارجي",
            ],
            cellsEn: [
              "Structure improvement, same behavior",
              "refactor",
              "Safe restructuring with no external change",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: رسائل التزام غامضة مثل update",
          en: "Mistake: vague commit messages like update",
        },
        body: {
          ar: "بعد شهر لن يعرف أحد ماذا حدّثت ولماذا، وأنت أولهم. فعل محدد ووصف محدد في كل رسالة.",
          en: "After a month nobody will know what you updated or why, you first. A specific verb and description in every message.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: طلب دمج ضخم يغير كل شيء",
          en: "Mistake: a huge pull request changing everything",
        },
        body: {
          ar: "طلبات الدمج الصغيرة تُراجع بسرعة وتُدمج بأمان؛ الضخمة تخيف المراجعين وتتعطل. قسّم عملك تغييرات صغيرة مترابطة.",
          en: "Small pull requests are reviewed fast and merged safely; huge ones scare reviewers and stall. Split work into small coherent changes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أخذ تعليقات المراجعة شخصيًا",
          en: "Mistake: taking review comments personally",
        },
        body: {
          ar: "التعليق على الكود لا عليك. اشكر، أصلح أو اشرح بهدوء، وتذكر أن المراجع يهديك وقتًا مجانيًا لتحسين عملك.",
          en: "The comment is on the code, not on you. Thank, fix or calmly explain, and remember the reviewer gifts you free time to improve your work.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اكتب ثلاث رسائل التزام",
          en: "Exercise: write three commit messages",
        },
        prompt: {
          ar: "اكتب رسائل التزام متعارف عليها: ميزة تصدير نتائج، إصلاح عطل قسمة على صفر، تحديث README.",
          en: "Write conventional commit messages: export-results feature, division-by-zero fix, README update.",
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
          code: "feat: add results export to CSV\nfix: handle division by zero in metrics\ndocs: update README with installation steps",
          explanation: {
            ar: "ثلاث رسائل بأنواع صحيحة وأفعال أمر ووصف محدد؛ سجل Git نظيف واحترافي.",
            en: "Three messages with correct types, imperative verbs, and specific descriptions; a clean professional Git history.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وصف طلب دمج",
          en: "Exercise: pull request description",
        },
        prompt: {
          ar: "اكتب وصف طلب دمج من أربعة أسطر لإضافة دعم اللغة العربية لواجهة مشروعك.",
          en: "Write a four-line pull request description for adding Arabic language support to your project's interface.",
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
          code: "What: Add Arabic translations for the main screens.\nWhy: Most of our users prefer Arabic.\nHow tested: Checked every screen in RTL mode.\nCloses #12",
          explanation: {
            ar: "ماذا ولماذا وكيف اختُبر وربط قضية؛ وصف يراجَع في دقيقة.",
            en: "What, why, how tested, and issue link; a description reviewed in a minute.",
          },
        },
      },
    ],
    takeawaysAr: [
      "رسالة الالتزام بصيغة الأمر مع نوع: feat وfix وdocs وrefactor.",
      "وصف طلب الدمج: ماذا ولماذا وكيف اختُبر وCloses رقم القضية.",
      "مراجعة الكود ثقافة تحسين لا هجوم شخصي.",
      "طلبات دمج صغيرة تُدمج بسرعة وأمان.",
    ],
    takeawaysEn: [
      "Commit messages in imperative with a type: feat, fix, docs, refactor.",
      "PR description: what, why, how tested, and Closes issue number.",
      "Code review is an improvement culture, not a personal attack.",
      "Small pull requests merge fast and safely.",
    ],
    glossary: [
      {
        term: "commit",
        termAr: "التزام / حفظ تغيير",
        definition: {
          ar: "حفظ مجموعة تغييرات في Git مع رسالة وصفية.",
          en: "Saving a set of changes in Git with a descriptive message.",
        },
      },
      {
        term: "pull request",
        termAr: "طلب دمج",
        definition: {
          ar: "طلب دمج تغييرات فرعك في المشروع الرئيسي.",
          en: "A request to merge your branch changes into the main project.",
        },
      },
      {
        term: "refactor",
        termAr: "يعيد هيكلة",
        definition: {
          ar: "يحسّن بنية الكود دون تغيير سلوكه الخارجي.",
          en: "To improve code structure without changing external behavior.",
        },
      },
      {
        term: "review",
        termAr: "مراجعة",
        definition: {
          ar: "فحص زميل لكودك قبل الدمج واقتراح تحسينات.",
          en: "A teammate checking your code before merge, suggesting improvements.",
        },
      },
      {
        term: "merge",
        termAr: "يدمج",
        definition: {
          ar: "يضم تغييرات فرع إلى فرع آخر.",
          en: "To combine one branch's changes into another.",
        },
      },
      {
        term: "branch",
        termAr: "فرع",
        definition: {
          ar: "خط تطوير منفصل عن الكود الرئيسي.",
          en: "A development line separate from the main code.",
        },
      },
      {
        term: "approve",
        termAr: "يوافق / يعتمد",
        definition: {
          ar: "يقبل طلب الدمج بعد المراجعة.",
          en: "To accept a pull request after review.",
        },
      },
      {
        term: "address",
        termAr: "يعالج / يرد على",
        definition: {
          ar: "يتناول تعليقًا أو مشكلة ويحلها.",
          en: "To handle a comment or problem and resolve it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "feat: add Arabic sentiment dataset loader\nfix: handle empty input in predict()\ndocs: explain installation on Windows\n\nWhat: Add early stopping. Why: prevent overfitting.\nHow tested: unit tests pass. Closes #45",
    quiz: [
      {
        questionAr: "أي رسالة التزام صحيحة الأسلوب؟",
        questionEn: "Which commit message has correct style?",
        optionsAr: [
          "feat: add export to CSV",
          "Added new feature yesterday",
          "adding stuff and things",
          "FINAL version please merge",
        ],
        optionsEn: [
          "feat: add export to CSV",
          "Added new feature yesterday",
          "adding stuff and things",
          "FINAL version please merge",
        ],
        answer: 0,
        explanationAr: "نوع ثم فعل أمر ثم وصف محدد.",
        explanationEn: "Type, imperative verb, specific description.",
      },
      {
        questionAr: "عبارة Closes #45 في طلب دمج تعني:",
        questionEn: "Closes #45 in a pull request means:",
        optionsAr: [
          "حذف القضية يدويًا في معظم الحالات العملية المعتادة",
          "إغلاق القضية 45 عند الدمج",
          "رفض طلب الدمج",
          "تأجيل المراجعة",
        ],
        optionsEn: [
          "Delete the issue manually in most usual practical cases",
          "Close issue 45 upon merge",
          "Reject the pull request",
          "Postpone the review",
        ],
        answer: 1,
        explanationAr: "الدمج يغلق القضية المرتبطة تلقائيًا.",
        explanationEn: "Merging automatically closes the linked issue.",
      },
      {
        questionAr: "refactor يعني:",
        questionEn: "Refactor means:",
        optionsAr: [
          "إضافة ميزة للمستخدم",
          "حذف المشروع وإعادة بنائه",
          "تحسين بنية الكود دون تغيير سلوكه",
          "إصلاح عطل عاجل",
        ],
        optionsEn: [
          "Adding a user feature",
          "Deleting and rebuilding the project",
          "Improving code structure without changing behavior",
          "Fixing an urgent bug",
        ],
        answer: 2,
        explanationAr: "إعادة هيكلة داخلية بسلوك خارجي ثابت.",
        explanationEn: "Internal restructuring with fixed external behavior.",
      },
      {
        questionAr: "أفضل رد على تعليق مراجعة صحيح:",
        questionEn: "Best reply to a correct review comment:",
        optionsAr: [
          "تجاهله تمامًا",
          "الجدال الحاد دفاعًا عن الكود",
          "حذف طلب الدمج غاضبًا",
          "شكر وإصلاح في التزام جديد",
        ],
        optionsEn: [
          "Ignore it completely",
          "Argue sharply defending the code",
          "Delete the PR angrily",
          "Thank and fix in a new commit",
        ],
        answer: 3,
        explanationAr: "الشكر والإصلاح يبنيان سمعة مهنية قوية.",
        explanationEn:
          "Thanking and fixing build a strong professional reputation.",
      },
    ],
  },
  {
    slug: "technical-email-and-standup-english",
    titleAr:
      "إنجليزية البريد التقني والاجتماع اليومي (Technical Email & Standup English)",
    titleEn: "Technical Email and Daily Standup English",
    summaryAr:
      "إنجليزية العمل اليومية: بريد مهني قصير وواضح بموضوع دقيق وطلب صريح، وتحديث اجتماع يومي في ثلاث جمل: أمس واليوم والعوائق، وعبارات مهذبة للطلب والاعتذار وتأجيل المواعيد.",
    summaryEn:
      "Everyday work English: a short clear professional email with a precise subject and explicit request, a daily standup update in three sentences — yesterday, today, blockers — and polite phrases for asking, apologizing, and moving deadlines.",
    duration: "60 دقيقة",
    source: "https://developers.google.com/tech-writing",
    prerequisitesAr: [
      "كتابة طلبات الدمج والقضايا من الدرس السابق.",
      "لا خبرة عمل سابقة مطلوبة؛ أمثلة من الصفر.",
    ],
    prerequisitesEn: [
      "Writing pull requests and issues from the previous lesson.",
      "No prior work experience required; examples from zero.",
    ],
    objectivesAr: [
      "كتابة بريد مهني: موضوع وسياق وطلب وموعد.",
      "تقديم تحديث اجتماع يومي في ثلاث جمل واثقة.",
      "استخدام عبارات مهذبة للطلب والمتابعة والاعتذار.",
      "تجنب الترجمة الحرفية من العربية في البريد.",
    ],
    objectivesEn: [
      "Write a professional email: subject, context, request, deadline.",
      "Give a daily standup update in three confident sentences.",
      "Use polite phrases for asking, following up, and apologizing.",
      "Avoid literal translation from Arabic in email.",
    ],
    explanationAr: [
      "البريد المهني (Professional Email) قصير ومباشر بلا مقدمات طويلة: موضوع (Subject) دقيق يلخص الطلب، سطر سياق واحد، الطلب صريحًا، وموعد نهائي (Deadline) إن وجد، وشكر قصير. قارن موضوعًا غامضًا مثل «Question» بموضوع دقيق مثل «Request: GPU access for training experiment by Thursday». القارئ المشغول يقرر من الموضوع وحده متى يفتح بريدك ومتى يرد.",
      "الاجتماع اليومي (Daily Standup: اجتماع قصير واقفًا غالبًا لا يتجاوز ربع ساعة) تحديثه ثلاث جمل ثابتة: ماذا أنجزت أمس؟ (Yesterday, I...) وماذا ستفعل اليوم؟ (Today, I will...) وهل توجد عوائق؟ (Blockers: ما يوقف تقدمك وتحتاج مساعدة فيه). مثال: «Yesterday, I finished data cleaning. Today, I will train the first model. No blockers.» ثلاث جمل تنهي تحديثك بثقة في عشرين ثانية.",
      "الأدب الإنجليزي المهني له صيغ جاهزة: «Could you please...?» هل يمكنك من فضلك، ألطف من أمر مباشر. و«Just following up on...» مجرد متابعة لموضوع سابق، و«Sorry for the delay» آسف على التأخير، و«Please let me know if...» أخبرني إن، و«Thanks for your time» شكرًا لوقتك. هذه الصيغ ليست تكلفًا؛ هي إشارات احترافية يقرؤها الطرف الآخر فورًا.",
    ],
    explanationEn: [
      "A professional email is short and direct without long introductions: a precise subject summarizing the request, one context line, the explicit request, a deadline if any, and a short thanks. Compare a vague subject like 'Question' with a precise one like 'Request: GPU access for training experiment by Thursday'. A busy reader decides from the subject alone when to open and reply.",
      "The daily standup update is three fixed sentences: Yesterday, I... Today, I will... and Blockers (what stops your progress and needs help). Example: 'Yesterday, I finished data cleaning. Today, I will train the first model. No blockers.' Three sentences finish your update confidently in twenty seconds.",
      "Professional English politeness has ready formulas: 'Could you please...?' is softer than a direct order; 'Just following up on...' for a previous topic; 'Sorry for the delay'; 'Please let me know if...'; 'Thanks for your time'. These are not affectation; they are professional signals the other side reads instantly.",
    ],
    sections: [
      {
        title: {
          ar: "بريد مهني كامل",
          en: "A complete professional email",
        },
        paragraphs: {
          ar: [
            "بريد مثالي في ستة أسطر: موضوع دقيق فيه الطلب والموعد، تحية قصيرة، سطر سياق، طلب مهذب بـCould you please مع موعد، شكر، خاتمة مهنية. لا مقدمات طويلة ولا اعتذارات زائدة. هذا هو شكل البريد الذي يُرد عليه بسرعة في الشركات العالمية.",
            "طريقة القراءة هنا ثابتة في كل البرنامج: أولًا اقرأ النص الإنجليزي كاملًا دون قاموس وحاول التقاط الفكرة العامة، ثم أعد قراءته جملة جملة وابحث عن الفاعل (Subject: من فعل؟) والفعل (Verb: ماذا فعل؟) والمفعول به (Object: على ماذا وقع الفعل؟). أخيرًا ترجم فقط الكلمات التي تمنع الفهم، لا كل كلمة. هذه الطريقة أسرع من الترجمة الحرفية وتبني فهمًا حقيقيًا يبقى معك.",
          ],
          en: [
            "A perfect email in six lines: precise subject with request and deadline, short greeting, one context line, polite Could you please request with a date, thanks, professional closing. No long introductions or excessive apologies. This is the email shape answered quickly in global companies.",
            "Our reading method stays constant across the program: first read the whole English text without a dictionary and catch the general idea, then reread sentence by sentence finding the subject (who?), the verb (did what?), and the object (to what?). Finally, look up only the words that block understanding, not every word. This is faster than word-by-word translation and builds real, lasting comprehension.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Subject: Request: GPU access for training by Thursday\nHi Sara,\nI am training a text classification model and need GPU access.\nCould you please approve my request by Thursday?\nThanks for your time.\nBest regards, Ahmed",
          explanation: {
            ar: "اقرأ هذا النص بصوت مرتفع مرة، ثم غطِّ الشرح العربي وحاول أن تقول معناه بالعربية من ذاكرتك. إن نجحت في الفكرة العامة فأنت على الطريق الصحيح حتى لو فاتتك كلمة أو كلمتان.",
            en: "Read this text aloud once, then cover the Arabic explanation and say its meaning in Arabic from memory. If you got the general idea, you are on the right track even if you missed a word or two.",
          },
        },
      },
      {
        title: {
          ar: "تحديث اجتماع يومي",
          en: "A daily standup update",
        },
        paragraphs: {
          ar: [
            "ثلاث جمل بالبنية الثابتة: أمس أنجزت تنظيف البيانات وإصلاح عطلين، اليوم سأدرّب نموذج خط الأساس، وعائق واحد: أحتاج صلاحية خادم الاختبار. لاحظ الماضي البسيط cleaned وfixed لأمس، وwill لليوم. احفظ البنية وغيّر المحتوى كل يوم؛ الثقة تأتي من التكرار.",
            "جدول المفردات التالي هو قلب الدرس: كل مصطلح إنجليزي مع معناه العربي ومثال إنجليزي قصير. لا تحفظ الجدول دفعة واحدة؛ اقرأ كل مصطلح داخل مثاله، ثم اصنع جملة من عندك عن مشروعك أو دراستك. الكلمة التي تستخدمها في جملة من صنعك تثبت في الذاكرة أضعاف الكلمة التي تقرؤها فقط.",
          ],
          en: [
            "Three sentences in the fixed structure: yesterday I cleaned data and fixed two bugs, today I will train the baseline, one blocker: test server access. Note simple past for yesterday and will for today. Memorize the structure and change content daily; confidence comes from repetition.",
            "The vocabulary table below is the heart of the lesson: each English term with its Arabic meaning and a short English example. Do not memorize the table at once; read each term inside its example, then make your own sentence about your project or studies. A word you use in your own sentence sticks far better than one you only read.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Yesterday, I cleaned the dataset and fixed two bugs.\nToday, I will train the baseline model.\nI have one blocker: I need access to the test server.",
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
                "subject",
                "موضوع البريد",
                "Write a clear subject line.",
              ],
              cellsEn: [
                "subject",
                "The email title line summarizing its request.",
                "Write a clear subject line.",
              ],
            },
            {
              cellsAr: [
                "deadline",
                "موعد نهائي",
                "The deadline is Thursday evening.",
              ],
              cellsEn: [
                "deadline",
                "The last acceptable time to finish a task or reply.",
                "The deadline is Thursday evening.",
              ],
            },
            {
              cellsAr: [
                "blocker",
                "عائق",
                "My blocker is waiting for data access.",
              ],
              cellsEn: [
                "blocker",
                "A problem stopping your progress needing help.",
                "My blocker is waiting for data access.",
              ],
            },
            {
              cellsAr: [
                "follow up",
                "يتابع",
                "I am following up on my previous email.",
              ],
              cellsEn: [
                "follow up",
                "To send a polite reminder about a previous topic.",
                "I am following up on my previous email.",
              ],
            },
            {
              cellsAr: ["attach", "يُرفق", "I attached the report as a PDF."],
              cellsEn: [
                "attach",
                "To include a file with the sent email.",
                "I attached the report as a PDF.",
              ],
            },
            {
              cellsAr: [
                "schedule",
                "يجدول / موعد",
                "Can we schedule a call tomorrow?",
              ],
              cellsEn: [
                "schedule",
                "To set a time for a meeting or task.",
                "Can we schedule a call tomorrow?",
              ],
            },
            {
              cellsAr: [
                "update",
                "تحديث",
                "Here is a quick update on the project.",
              ],
              cellsEn: [
                "update",
                "Informing the team of the latest work progress.",
                "Here is a quick update on the project.",
              ],
            },
            {
              cellsAr: ["regards", "مع التحية", "Best regards, Ahmed"],
              cellsEn: [
                "regards",
                "A polite professional email closing before the name.",
                "Best regards, Ahmed",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "متابعة واعتذار مهذبان",
          en: "Polite follow-up and apology",
        },
        paragraphs: {
          ar: [
            "ثلاث صيغ مهنية: متابعة لطيفة دون إلحاح، اعتذار قصير مع سبب مختصر دون إفراط، وعرض مساعدة ختامي. كلمة sessions تعني جلسات. هذه الصيغ تحافظ على العلاقات المهنية حتى عند التأخير أو الإلحاح الضروري.",
            "أنماط جمل جاهزة للاستخدام الفوري: «Could you please ... by ...?» وتعني هل يمكنك من فضلك... بحلول...؟، مثال: Could you please review this by Friday?؛ «Yesterday, I ... Today, I will ...» وتعني أمس أنجزت... اليوم سأ...، مثال: Yesterday, I fixed the bug. Today, I will test it.؛ «Please let me know if ...» وتعني أخبرني إن...، مثال: Please let me know if you need help.. انسخ النمط وغيّر الكلمات المتغيرة فقط؛ هكذا يتكلم المحترفون: قوالب ثابتة تملؤها بمحتوى جديد.",
          ],
          en: [
            "Three professional formulas: a gentle follow-up without pressure, a short apology with a brief reason, and a closing offer of help. These formulas preserve professional relationships even when delaying or necessarily pressing.",
            "Ready-to-use sentence patterns: 'Could you please ... by ...?' — for example: Could you please review this by Friday?; 'Yesterday, I ... Today, I will ...' — for example: Yesterday, I fixed the bug. Today, I will test it.; 'Please let me know if ...' — for example: Please let me know if you need help.. Copy the pattern and change only the variable words; this is how professionals speak: fixed frames filled with new content.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Hi Omar, just following up on the dataset request.\nSorry for the delay in my reply; I was in training sessions.\nPlease let me know if you need anything else.",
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
            ar: "اكتب تحديث اجتماع يومي لنفسك كل صباح بالإنجليزية حتى لو كنت تذاكر وحدك؛ بعد شهر تصبح الجمل الثلاث تلقائية في أي فريق حقيقي.",
            en: "Write yourself a standup update every morning in English even studying alone; after a month the three sentences become automatic in any real team.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: بريد أم اجتماع أم رسالة سريعة؟",
          en: "Decision: email, meeting, or quick message?",
        },
        headers: {
          ar: ["الموقف", "الاختيار الصحيح", "لماذا"],
          en: ["Situation", "Right choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "طلب رسمي يحتاج توثيقًا وموعدًا",
              "Email",
              "البريد يوثق الطلب والموعد والمسؤولية",
            ],
            cellsEn: [
              "A formal request needing record and deadline",
              "Email",
              "Email records request, deadline, and ownership",
            ],
          },
          {
            cellsAr: [
              "تحديث تقدم يومي للفريق",
              "Standup",
              "ثلاث جمل أمس واليوم والعوائق تكفي",
            ],
            cellsEn: [
              "Daily progress update to the team",
              "Standup",
              "Three sentences: yesterday, today, blockers suffice",
            ],
          },
          {
            cellsAr: [
              "سؤال سريع بسيط لزميل",
              "Chat message",
              "الرسالة السريعة أخف من بريد رسمي",
            ],
            cellsEn: [
              "A quick simple question to a teammate",
              "Chat message",
              "A quick message is lighter than formal email",
            ],
          },
          {
            cellsAr: [
              "مشكلة معقدة تحتاج نقاشًا",
              "Meeting",
              "النقاش المباشر أسرع من سلسلة بريد طويلة",
            ],
            cellsEn: [
              "A complex problem needing discussion",
              "Meeting",
              "Live discussion beats a long email thread",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: موضوع بريد غامض مثل Hello أو Question",
          en: "Mistake: vague email subject like Hello or Question",
        },
        body: {
          ar: "الموضوع الغامض يُؤجل أو يُنسى. اجعل الموضوع ملخص الطلب مع موعد إن وجد.",
          en: "A vague subject gets postponed or forgotten. Make the subject a request summary with a deadline if any.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترجمة التحيات العربية الطويلة حرفيًا",
          en: "Mistake: literally translating long Arabic greetings",
        },
        body: {
          ar: "البريد الإنجليزي المهني يبدأ مباشرة بعد تحية قصيرة. المقدمات الطويلة تبدو غريبة وتؤخر وصول القارئ لطلبك.",
          en: "Professional English email starts directly after a short greeting. Long introductions look odd and delay the reader reaching your request.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء العوائق في الاجتماع اليومي خجلًا",
          en: "Mistake: hiding blockers in standup out of shyness",
        },
        body: {
          ar: "الاجتماع اليومي وُجد أصلًا لكشف العوائق مبكرًا. ذكر عائقك ليس ضعفًا بل احترافية تنقذ المشروع من تأخير أكبر.",
          en: "Standup exists precisely to surface blockers early. Naming your blocker is not weakness but professionalism saving the project from bigger delay.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اكتب بريد طلب",
          en: "Exercise: write a request email",
        },
        prompt: {
          ar: "اكتب بريدًا إنجليزيًا من خمسة أسطر تطلب فيه مراجعة كودك قبل يوم الجمعة مع موضوع دقيق.",
          en: "Write a five-line English email requesting a code review before Friday with a precise subject.",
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
          code: "Subject: Request: code review for data loader by Friday\nHi Sara,\nI finished the data loader and opened a pull request.\nCould you please review it by Friday?\nThanks for your time. Best regards, Ahmed",
          explanation: {
            ar: "موضوع وسياق وطلب مهذب بموعد وشكر؛ بريد يُرد عليه بسرعة.",
            en: "Subject, context, polite request with deadline, thanks; an email answered quickly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تحديثك اليومي",
          en: "Exercise: your daily update",
        },
        prompt: {
          ar: "اكتب تحديث اجتماع يومي من ثلاث جمل عن مذاكرتك: أمس واليوم وعائق أو لا عوائق.",
          en: "Write a three-sentence standup update about your studying: yesterday, today, and a blocker or none.",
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
          code: "Yesterday, I studied prompt writing in English.\nToday, I will practice listening to a talk.\nNo blockers.",
          explanation: {
            ar: "بنية ثابتة ومحتوى حقيقي؛ هكذا تبدو الثقة المهنية في عشرين ثانية.",
            en: "Fixed structure, real content; that is professional confidence in twenty seconds.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البريد المهني: موضوع دقيق وسياق وطلب صريح وموعد وشكر.",
      "الاجتماع اليومي ثلاث جمل: أمس واليوم والعوائق.",
      "Could you please وfollowing up صيغ أدب جاهزة.",
      "ذكر العائق احترافية لا ضعف.",
    ],
    takeawaysEn: [
      "Professional email: precise subject, context, explicit request, deadline, thanks.",
      "Standup is three sentences: yesterday, today, blockers.",
      "Could you please and following up are ready politeness formulas.",
      "Naming a blocker is professionalism, not weakness.",
    ],
    glossary: [
      {
        term: "subject",
        termAr: "موضوع البريد",
        definition: {
          ar: "سطر عنوان البريد الذي يلخص طلبه.",
          en: "The email title line summarizing its request.",
        },
      },
      {
        term: "deadline",
        termAr: "موعد نهائي",
        definition: {
          ar: "آخر وقت مقبول لإنهاء مهمة أو الرد.",
          en: "The last acceptable time to finish a task or reply.",
        },
      },
      {
        term: "blocker",
        termAr: "عائق",
        definition: {
          ar: "مشكلة توقف تقدمك وتحتاج مساعدة لحلها.",
          en: "A problem stopping your progress needing help.",
        },
      },
      {
        term: "follow up",
        termAr: "يتابع",
        definition: {
          ar: "يرسل تذكيرًا مهذبًا عن موضوع سابق.",
          en: "To send a polite reminder about a previous topic.",
        },
      },
      {
        term: "attach",
        termAr: "يُرفق",
        definition: {
          ar: "يضم ملفًا مع البريد المرسل.",
          en: "To include a file with the sent email.",
        },
      },
      {
        term: "schedule",
        termAr: "يجدول / موعد",
        definition: {
          ar: "يحدد وقت اجتماع أو مهمة.",
          en: "To set a time for a meeting or task.",
        },
      },
      {
        term: "update",
        termAr: "تحديث",
        definition: {
          ar: "إخبار الفريق بآخر تقدم العمل.",
          en: "Informing the team of the latest work progress.",
        },
      },
      {
        term: "regards",
        termAr: "مع التحية",
        definition: {
          ar: "خاتمة بريد مهنية مهذبة قبل الاسم.",
          en: "A polite professional email closing before the name.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Subject: Request: GPU access for training by Thursday\nHi Sara, I am training a text classification model.\nCould you please approve my request by Thursday?\nThanks for your time. Best regards, Ahmed",
    quiz: [
      {
        questionAr: "أفضل موضوع بريد لطلب مراجعة:",
        questionEn: "Best email subject for a review request:",
        optionsAr: [
          "Request: code review by Friday",
          "Hello",
          "Question",
          "Important!!!",
        ],
        optionsEn: [
          "Request: code review by Friday",
          "Hello",
          "Question",
          "Important!!!",
        ],
        answer: 0,
        explanationAr: "موضوع دقيق فيه الطلب والموعد.",
        explanationEn: "A precise subject with request and deadline.",
      },
      {
        questionAr: "جمل الاجتماع اليومي الثلاث هي:",
        questionEn: "The three standup sentences are:",
        optionsAr: [
          "التحية والطلب والشكر",
          "أمس واليوم والعوائق",
          "المشكلة والحل والخاتمة",
          "العنوان والسياق والموعد",
        ],
        optionsEn: [
          "Greeting, request, thanks",
          "Yesterday, today, blockers",
          "Problem, solution, conclusion",
          "Subject, context, deadline",
        ],
        answer: 1,
        explanationAr: "أمس أنجزت، اليوم سأفعل، وهذه عوائقي.",
        explanationEn: "Yesterday I did, today I will, here are my blockers.",
      },
      {
        questionAr: "عبارة Just following up تعني:",
        questionEn: "Just following up means:",
        optionsAr: [
          "أبدأ موضوعًا جديدًا",
          "أعتذر عن خطأ كبير",
          "مجرد متابعة لموضوع سابق",
          "ألغي الاجتماع نهائيًا في معظم الحالات العملية المعتادة",
        ],
        optionsEn: [
          "Starting a new topic",
          "Apologizing for a big error",
          "A gentle reminder on a previous topic",
          "Cancelling the meeting for good in most usual practical cases",
        ],
        answer: 2,
        explanationAr: "متابعة مهذبة لطلب أو بريد سابق.",
        explanationEn: "A polite reminder about a previous request or email.",
      },
      {
        questionAr: "ذكر العائق في الاجتماع اليومي:",
        questionEn: "Naming a blocker in standup is:",
        optionsAr: [
          "ضعف يجب إخفاؤه",
          "ممنوع في الفرق العالمية في معظم الحالات العملية المعتادة",
          "يؤخر المشروع دائمًا",
          "احترافية تكشف المشكلة مبكرًا",
        ],
        optionsEn: [
          "Weakness to hide",
          "Forbidden in global teams in most usual practical cases",
          "Always delays the project",
          "Professionalism surfacing problems early",
        ],
        answer: 3,
        explanationAr: "الاجتماع وُجد لكشف العوائق مبكرًا وحلها.",
        explanationEn: "Standup exists to surface and solve blockers early.",
      },
    ],
  },
  {
    slug: "listening-talks-and-podcasts",
    titleAr:
      "استراتيجيات الاستماع للمحاضرات والبودكاست (Listening to Talks & Podcasts)",
    titleEn: "Listening Strategies for Talks and Podcasts",
    summaryAr:
      "فهم محاضرة إنجليزية سريعة مهارة تُبنى باستراتيجية لا بموهبة: التحضير بالمفردات، والاستماع للفكرة ثم التفاصيل، واستخدام النص المفرّغ بذكاء، وملاحقة الكلمات المفتاحية وإشارات المتحدث.",
    summaryEn:
      "Understanding a fast English talk is a skill built by strategy, not talent: preparing vocabulary, listening for idea then details, using transcripts wisely, and tracking keywords and speaker signposts.",
    duration: "60 دقيقة",
    source: "https://www.ted.com/talks",
    prerequisitesAr: [
      "مفردات الذكاء الاصطناعي والتوثيق من الوحدة الأولى.",
      "سماعات وهاتف أو حاسوب لتشغيل محاضرات قصيرة.",
    ],
    prerequisitesEn: [
      "AI and documentation vocabulary from unit one.",
      "Headphones and a phone or computer for short talks.",
    ],
    objectivesAr: [
      "التحضير قبل الاستماع بقراءة العنوان والمفردات.",
      "الاستماع على طبقات: فكرة عامة ثم تفاصيل ثم نص مفرّغ.",
      "التقاط إشارات المتحدث: firstly وhowever وin summary.",
      "بناء روتين استماع يومي قصير قابل للاستمرار.",
    ],
    objectivesEn: [
      "Prepare before listening by reading title and vocabulary.",
      "Listen in layers: general idea, then details, then transcript.",
      "Catch speaker signposts: firstly, however, in summary.",
      "Build a short sustainable daily listening routine.",
    ],
    explanationAr: [
      "الاستماع (Listening) أصعب مهارات اللغة لأنه لا يمنحك وقتًا للترجمة؛ الكلام يمر ولا ينتظر. السر أن المحاضرات التقنية متوقعة البنية: المتحدث يعلن خطته (In this talk, I will cover three points)، ثم ينتقل بإشارات واضحة (First... Next... Finally)، ثم يلخص (In summary). إذا التقطت الإشارات عرفت أين أنت في الخريطة حتى لو فاتتك جمل كاملة.",
      "طريقة الطبقات الثلاث: استمع أول مرة دون نص مفرّغ (Transcript: النص المكتوب لكلام المحاضرة) والتقط الفكرة العامة فقط. استمع ثانية ودوّن الكلمات المفتاحية والأرقام. استمع ثالثة مع النص المفرّغ وحدد أين أخطأ سمعك: كلمة لم تعرفها أم كلمة تعرفها ولم تلتقط نطقها؟ الفرق مهم؛ الأولى تحتاج مفردات والثانية تحتاج تدريب أذن على النطق المتصل.",
      "ابدأ بمحاضرات قصيرة واضحة النطق مع ترجمة إنجليزية (Subtitles) لا عربية، لأن الترجمة العربية تعلّم عينك القراءة لا أذنك السمع. عشر دقائق يوميًا بمحاضرة واحدة تعيدها ثلاث مرات أفضل من ساعة محاضرات جديدة لا تفهم نصفها. وبودكاستات الذكاء الاصطناعي تأتي بعد بناء الأساس؛ السرعة واللهجات المتنوعة مرحلة ثانية لا أولى.",
    ],
    explanationEn: [
      "Listening is the hardest language skill because it gives no time to translate; speech passes and does not wait. The secret is that technical talks have predictable structure: the speaker announces the plan (In this talk, I will cover three points), moves with clear signposts (First... Next... Finally), then summarizes (In summary). Catch the signposts and you know where you are on the map even if whole sentences escape you.",
      "The three-layer method: listen first without a transcript and catch only the general idea. Listen again noting keywords and numbers. Listen third with the transcript and locate where your ear failed: a word you did not know, or a word you know but did not catch pronounced? The difference matters; the first needs vocabulary, the second needs ear training on connected speech.",
      "Start with short talks with clear pronunciation and English subtitles, not Arabic, because Arabic subtitles teach your eye reading, not your ear hearing. Ten minutes daily with one talk repeated three times beats an hour of new talks half understood. AI podcasts come after the foundation; speed and varied accents are a second stage, not the first.",
    ],
    sections: [
      {
        title: {
          ar: "افتتاحية محاضرة نموذجية",
          en: "A typical talk opening",
        },
        paragraphs: {
          ar: [
            "افتتاحية تعلن الخريطة كاملة: ثلاث نقاط، أولًا فشل النماذج الحالية مع النصوص الطويلة، ثم الحل المقترح، أخيرًا النتائج والحدود. كلمة cover هنا تعني يتناول/يغطي موضوعًا. إذا سمعت هذه الافتتاحية عرفت بنية المحاضرة كلها قبل أن تبدأ فعليًا.",
            "طريقة القراءة هنا ثابتة في كل البرنامج: أولًا اقرأ النص الإنجليزي كاملًا دون قاموس وحاول التقاط الفكرة العامة، ثم أعد قراءته جملة جملة وابحث عن الفاعل (Subject: من فعل؟) والفعل (Verb: ماذا فعل؟) والمفعول به (Object: على ماذا وقع الفعل؟). أخيرًا ترجم فقط الكلمات التي تمنع الفهم، لا كل كلمة. هذه الطريقة أسرع من الترجمة الحرفية وتبني فهمًا حقيقيًا يبقى معك.",
          ],
          en: [
            "An opening announcing the full map: three points, first current models failing on long texts, next the proposed solution, finally results and limitations. Cover here means discuss a topic. Hear this opening and you know the whole talk's structure before it really starts.",
            "Our reading method stays constant across the program: first read the whole English text without a dictionary and catch the general idea, then reread sentence by sentence finding the subject (who?), the verb (did what?), and the object (to what?). Finally, look up only the words that block understanding, not every word. This is faster than word-by-word translation and builds real, lasting comprehension.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "In this talk, I will cover three points.\nFirst, why current models fail on long texts.\nNext, our proposed solution. Finally, results and limitations.",
          explanation: {
            ar: "اقرأ هذا النص بصوت مرتفع مرة، ثم غطِّ الشرح العربي وحاول أن تقول معناه بالعربية من ذاكرتك. إن نجحت في الفكرة العامة فأنت على الطريق الصحيح حتى لو فاتتك كلمة أو كلمتان.",
            en: "Read this text aloud once, then cover the Arabic explanation and say its meaning in Arabic from memory. If you got the general idea, you are on the right track even if you missed a word or two.",
          },
        },
      },
      {
        title: {
          ar: "إشارات انتقال داخل المحاضرة",
          en: "Transition signposts inside a talk",
        },
        paragraphs: {
          ar: [
            "ثلاث إشارات ذهبية: However تعلن مشكلة أو عكسًا، As a result تعلن نتيجة، In summary تعلن الخلاصة النهائية. المتحدث الجيد يزرع هذه الإشارات لتتبعه؛ والمستمع الذكي يلتقطها كمحطات طريق حتى لو ضاع بينها قليلًا.",
            "جدول المفردات التالي هو قلب الدرس: كل مصطلح إنجليزي مع معناه العربي ومثال إنجليزي قصير. لا تحفظ الجدول دفعة واحدة؛ اقرأ كل مصطلح داخل مثاله، ثم اصنع جملة من عندك عن مشروعك أو دراستك. الكلمة التي تستخدمها في جملة من صنعك تثبت في الذاكرة أضعاف الكلمة التي تقرؤها فقط.",
          ],
          en: [
            "Three golden signposts: However announces a problem or contrast, As a result announces a consequence, In summary announces the final takeaway. Good speakers plant these for you to follow; smart listeners catch them as road stations even if slightly lost between them.",
            "The vocabulary table below is the heart of the lesson: each English term with its Arabic meaning and a short English example. Do not memorize the table at once; read each term inside its example, then make your own sentence about your project or studies. A word you use in your own sentence sticks far better than one you only read.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "However, this approach has a problem.\nAs a result, we changed the design.\nIn summary, smaller models can be better.",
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
                "transcript",
                "نص مفرّغ",
                "Read the transcript after listening twice.",
              ],
              cellsEn: [
                "transcript",
                "The full written text of a talk or podcast speech.",
                "Read the transcript after listening twice.",
              ],
            },
            {
              cellsAr: [
                "subtitles",
                "ترجمة مصاحبة",
                "Use English subtitles, not Arabic ones.",
              ],
              cellsEn: [
                "subtitles",
                "Text at the video bottom matching or translating speech.",
                "Use English subtitles, not Arabic ones.",
              ],
            },
            {
              cellsAr: [
                "signpost",
                "إشارة توجيه",
                "However is a contrast signpost.",
              ],
              cellsEn: [
                "signpost",
                "A word a speaker uses to announce moving to a new point.",
                "However is a contrast signpost.",
              ],
            },
            {
              cellsAr: [
                "keyword",
                "كلمة مفتاحية",
                "Catch keywords, not every word.",
              ],
              cellsEn: [
                "keyword",
                "A word carrying the sentence's core idea.",
                "Catch keywords, not every word.",
              ],
            },
            {
              cellsAr: ["accent", "لهجة", "Speakers have different accents."],
              cellsEn: [
                "accent",
                "A distinctive pronunciation of a region or native language.",
                "Speakers have different accents.",
              ],
            },
            {
              cellsAr: [
                "episode",
                "حلقة",
                "This episode is about transformers.",
              ],
              cellsEn: [
                "episode",
                "One part of a podcast or talk series.",
                "This episode is about transformers.",
              ],
            },
            {
              cellsAr: [
                "summarize",
                "يلخص",
                "Summarize the talk in three sentences.",
              ],
              cellsEn: [
                "summarize",
                "To restate the idea briefly after listening.",
                "Summarize the talk in three sentences.",
              ],
            },
            {
              cellsAr: ["speed", "سرعة", "Play it at 0.75 speed first."],
              cellsEn: [
                "speed",
                "The speaker's rate, adjustable in players.",
                "Play it at 0.75 speed first.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خطة استماع أسبوعية",
          en: "A weekly listening plan",
        },
        paragraphs: {
          ar: [
            "خطة واقعية: الاثنين محاضرة عشر دقائق ثلاث مرات، الأربعاء مع النص المفرّغ وتدوين كلمات جديدة، الجمعة تلخيص صوتي بالإنجليزية دقيقتين. لاحظ أن التكرار العميق لمحاضرة واحدة يبني الأذن أسرع من التنقل السطحي بين محاضرات كثيرة.",
            "أنماط جمل جاهزة للاستخدام الفوري: «In this talk, I will cover ...» وتعني في هذه المحاضرة سأتناول...، مثال: In this talk, I will cover three points.؛ «As a result, ...» وتعني نتيجة لذلك، ...، مثال: As a result, accuracy improved.؛ «In summary, ...» وتعني خلاصة القول، ...، مثال: In summary, data quality matters most.. انسخ النمط وغيّر الكلمات المتغيرة فقط؛ هكذا يتكلم المحترفون: قوالب ثابتة تملؤها بمحتوى جديد.",
          ],
          en: [
            "A realistic plan: Monday a ten-minute talk three times, Wednesday with transcript noting new words, Friday a two-minute spoken English summary. Deep repetition of one talk builds the ear faster than shallow hopping between many talks.",
            "Ready-to-use sentence patterns: 'In this talk, I will cover ...' — for example: In this talk, I will cover three points.; 'As a result, ...' — for example: As a result, accuracy improved.; 'In summary, ...' — for example: In summary, data quality matters most.. Copy the pattern and change only the variable words; this is how professionals speak: fixed frames filled with new content.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Monday: one 10-minute talk, listen three times.\nWednesday: same talk with transcript, note new words.\nFriday: summarize the talk aloud in English for 2 minutes.",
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
            ar: "عشر دقائق استماع يومية ثابتة في وقت محدد، كأثناء المشي أو قبل النوم، تبني أذنًا إنجليزية خلال أشهر دون أن تشعر بعبء.",
            en: "Ten fixed daily listening minutes at a set time, like walking or before sleep, build an English ear within months without feeling burdened.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: كيف تستخدم الترجمة والنص؟",
          en: "Decision: how to use subtitles and transcript?",
        },
        headers: {
          ar: ["الموقف", "الاختيار الصحيح", "لماذا"],
          en: ["Situation", "Right choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "أول استماع لمحاضرة جديدة",
              "No subtitles",
              "درّب الأذن على الفكرة العامة دون عكاز قراءة",
            ],
            cellsEn: [
              "First listen to a new talk",
              "No subtitles",
              "Train the ear on the general idea without a reading crutch",
            ],
          },
          {
            cellsAr: [
              "ثاني استماع للتفاصيل",
              "English subtitles",
              "اربط النطق بالكتابة الإنجليزية",
            ],
            cellsEn: [
              "Second listen for details",
              "English subtitles",
              "Connect pronunciation to English spelling",
            ],
          },
          {
            cellsAr: [
              "تحديد أخطاء سمعك بدقة",
              "Transcript",
              "قارن ما سمعته بما قيل فعلًا",
            ],
            cellsEn: [
              "Pinpointing your hearing errors",
              "Transcript",
              "Compare what you heard with what was said",
            ],
          },
          {
            cellsAr: [
              "محاضرة أصعب من مستواك بكثير",
              "0.75 speed + subtitles",
              "أبطئ السرعة مؤقتًا ثم عد للطبيعية تدريجيًا",
            ],
            cellsEn: [
              "A talk far above your level",
              "0.75 speed + subtitles",
              "Slow down temporarily, then return to normal gradually",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترجمة عربية مصاحبة دائمًا",
          en: "Mistake: always Arabic subtitles",
        },
        body: {
          ar: "عينك تقرأ العربية وأذنك لا تتعلم شيئًا. الترجمة الإنجليزية تربط الصوت بالكلمة، وبلا ترجمة تدرب الفكرة العامة.",
          en: "Your eye reads Arabic and your ear learns nothing. English subtitles link sound to word, and no subtitles train the general idea.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محاضرة جديدة كل يوم دون تكرار",
          en: "Mistake: a new talk daily without repetition",
        },
        body: {
          ar: "الأذن تتعلم بالتكرار العميق لا بالمرور السطحي. محاضرة واحدة ثلاث مرات تبني أكثر من ثلاث محاضرات مرة واحدة.",
          en: "The ear learns by deep repetition, not shallow passing. One talk three times builds more than three talks once.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: التوقف عند كل كلمة فائتة",
          en: "Mistake: stopping at every missed word",
        },
        body: {
          ar: "الكلام لا ينتظرك؛ التوقف الذهني عند كلمة يفوّت عليك الجمل التالية. التقط الإشارات والكلمات المفتاحية وأكمل.",
          en: "Speech does not wait; mentally stopping at a word makes you miss following sentences. Catch signposts and keywords and continue.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: طبّق الطبقات الثلاث",
          en: "Exercise: apply the three layers",
        },
        prompt: {
          ar: "اختر محاضرة قصيرة عن الذكاء الاصطناعي واستمع ثلاث مرات كما في الدرس، ثم اكتب بالإنجليزية فكرتها في ثلاث جمل.",
          en: "Choose a short AI talk, listen three times as in the lesson, then write its idea in three English sentences.",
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
          code: "The talk explains why small models can be better.\nThe speaker proposes training on cleaner data.\nResults show higher accuracy with less cost.",
          explanation: {
            ar: "ثلاث جمل: مشكلة وحل ونتيجة؛ ملخص محاضرة كاملة كما يفعل المحترفون.",
            en: "Three sentences: problem, solution, result; a full talk summary as professionals do.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اصطد الإشارات",
          en: "Exercise: hunt the signposts",
        },
        prompt: {
          ar: "أثناء استماعك التالي دوّن خمس إشارات انتقال سمعتها واكتب معنى كل واحدة بالعربية.",
          en: "During your next listen, note five transition signposts you heard and write each meaning in Arabic.",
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
          code: "First = أولًا\nHowever = لكن\nAs a result = نتيجة لذلك\nFor example = على سبيل المثال\nIn summary = خلاصة القول",
          explanation: {
            ar: "خمس إشارات هي خريطة أي محاضرة؛ التقاطها يعني أنك لن تضيع فيها أبدًا.",
            en: "Five signposts are any talk's map; catching them means never getting lost in it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المحاضرات متوقعة البنية: خطة ثم إشارات ثم خلاصة.",
      "استمع ثلاث طبقات: فكرة، تفاصيل، نص مفرّغ.",
      "ترجمة إنجليزية لا عربية، وتكرار عميق لا تنقل سطحي.",
      "التقط الإشارات والكلمات المفتاحية ولا تتوقف عند كلمة.",
    ],
    takeawaysEn: [
      "Talks have predictable structure: plan, signposts, summary.",
      "Listen in three layers: idea, details, transcript.",
      "English subtitles not Arabic; deep repetition not shallow hopping.",
      "Catch signposts and keywords; never stop at one word.",
    ],
    glossary: [
      {
        term: "transcript",
        termAr: "نص مفرّغ",
        definition: {
          ar: "النص المكتوب الكامل لكلام محاضرة أو بودكاست.",
          en: "The full written text of a talk or podcast speech.",
        },
      },
      {
        term: "subtitles",
        termAr: "ترجمة مصاحبة",
        definition: {
          ar: "نص يظهر أسفل الفيديو مطابقًا للكلام أو مترجمًا.",
          en: "Text at the video bottom matching or translating speech.",
        },
      },
      {
        term: "signpost",
        termAr: "إشارة توجيه",
        definition: {
          ar: "كلمة يعلن بها المتحدث انتقاله لنقطة جديدة.",
          en: "A word a speaker uses to announce moving to a new point.",
        },
      },
      {
        term: "keyword",
        termAr: "كلمة مفتاحية",
        definition: {
          ar: "كلمة تحمل الفكرة الأساسية في الجملة.",
          en: "A word carrying the sentence's core idea.",
        },
      },
      {
        term: "accent",
        termAr: "لهجة",
        definition: {
          ar: "طريقة نطق مميزة لمنطقة أو لغة أم.",
          en: "A distinctive pronunciation of a region or native language.",
        },
      },
      {
        term: "episode",
        termAr: "حلقة",
        definition: {
          ar: "جزء واحد من بودكاست أو سلسلة محاضرات.",
          en: "One part of a podcast or talk series.",
        },
      },
      {
        term: "summarize",
        termAr: "يلخص",
        definition: {
          ar: "يعيد الفكرة بإيجاز بعد الاستماع.",
          en: "To restate the idea briefly after listening.",
        },
      },
      {
        term: "speed",
        termAr: "سرعة",
        definition: {
          ar: "معدل كلام المتحدث، ويمكن إبطاؤه في المشغلات.",
          en: "The speaker's rate, adjustable in players.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "In this talk, I will cover three points.\nFirst, why current models fail on long texts.\nHowever, this approach has a problem.\nIn summary, smaller models can be better.",
    quiz: [
      {
        questionAr: "أول استماع لمحاضرة جديدة يكون:",
        questionEn: "The first listen to a new talk should be:",
        optionsAr: [
          "دون ترجمة للفكرة العامة",
          "مع ترجمة عربية",
          "مع النص المفرّغ كاملًا في معظم الحالات العملية المعتادة",
          "بسرعة مضاعفة",
        ],
        optionsEn: [
          "Without subtitles, for the general idea",
          "With Arabic subtitles",
          "With the full transcript in most usual practical cases",
          "At double speed",
        ],
        answer: 0,
        explanationAr: "الأذن أولًا للفكرة، والنص يأتي في الطبقة الثالثة.",
        explanationEn:
          "Ear first for the idea; transcript comes in layer three.",
      },
      {
        questionAr: "إشارة In summary تعلن:",
        questionEn: "The signpost In summary announces:",
        optionsAr: [
          "بداية المحاضرة في معظم الحالات العملية المعتادة",
          "الخلاصة النهائية",
          "مثالًا جديدًا",
          "سؤالًا للجمهور",
        ],
        optionsEn: [
          "The talk's start",
          "The final takeaway",
          "A new example",
          "A question to the audience",
        ],
        answer: 1,
        explanationAr: "in summary تعني خلاصة القول قبل الخاتمة.",
        explanationEn: "In summary introduces the closing takeaway.",
      },
      {
        questionAr: "لماذا الترجمة الإنجليزية أفضل من العربية للتعلم؟",
        questionEn:
          "Why are English subtitles better than Arabic for learning?",
        optionsAr: [
          "أسهل قراءة دائمًا في معظم الحالات العملية المعتادة",
          "أقصر من العربية",
          "تربط الصوت بالكلمة الإنجليزية",
          "لا تحتاج سماعات",
        ],
        optionsEn: [
          "Always easier to read in most usual practical cases",
          "Shorter than Arabic",
          "They link sound to the English word",
          "Need no headphones",
        ],
        answer: 2,
        explanationAr:
          "ربط النطق بالكتابة الإنجليزية يبني الأذن والمفردات معًا.",
        explanationEn:
          "Linking pronunciation to English spelling builds ear and vocabulary together.",
      },
      {
        questionAr: "فاتتك كلمة أثناء المحاضرة، الأفضل:",
        questionEn: "You missed a word during the talk; best is:",
        optionsAr: [
          "إيقاف كل شيء والبحث عنها في معظم الحالات العملية المعتادة",
          "التخلي عن المحاضرة كاملة",
          "رفع الصوت لأقصى حد",
          "إكمال الاستماع والتقاط الإشارات",
        ],
        optionsEn: [
          "Stop everything and search it in most usual practical cases",
          "Abandon the whole talk",
          "Maximize the volume",
          "Keep listening, catch signposts",
        ],
        answer: 3,
        explanationAr: "الكلام لا ينتظر؛ الإشارات والكلمات المفتاحية تنقذك.",
        explanationEn:
          "Speech does not wait; signposts and keywords rescue you.",
      },
    ],
  },
  {
    slug: "note-taking-flashcards-anki",
    titleAr:
      "تدوين الملاحظات والبطاقات التعليمية (Note-Taking & Anki Flashcards)",
    titleEn: "Note-Taking and Anki Flashcards",
    summaryAr:
      "الذاكرة لا تحفظ بالقراءة بل بالاسترجاع المتكرر المتباعد. تتعلم تدوين ملاحظات إنجليزية مختصرة أثناء المحاضرات، وبناء بطاقات Anki فعالة: سؤال قصير وإجابة واحدة ومثال، ونظام مراجعة يومي لا ينهار.",
    summaryEn:
      "Memory does not retain by reading but by spaced repeated retrieval. You learn to take short English notes during talks, build effective Anki flashcards — short question, one answer, an example — and a daily review system that does not collapse.",
    duration: "60 دقيقة",
    source: "https://www.ankiweb.net/",
    prerequisitesAr: [
      "استراتيجيات الاستماع من الدرس السابق.",
      "هاتف أو حاسوب لتثبيت تطبيق Anki المجاني.",
    ],
    prerequisitesEn: [
      "Listening strategies from the previous lesson.",
      "A phone or computer to install the free Anki app.",
    ],
    objectivesAr: [
      "تدوين ملاحظات إنجليزية مختصرة بكلمات مفتاحية لا جمل كاملة.",
      "بناء بطاقة فعالة: سؤال واحد وإجابة واحدة ومثال.",
      "فهم التكرار المتباعد ولماذا يهزم الحفظ المكثف.",
      "تصميم روتين مراجعة يومي مستدام.",
    ],
    objectivesEn: [
      "Take short English notes in keywords, not full sentences.",
      "Build an effective card: one question, one answer, an example.",
      "Understand spaced repetition and why it beats cramming.",
      "Design a sustainable daily review routine.",
    ],
    explanationAr: [
      "التكرار المتباعد (Spaced Repetition: مراجعة المعلومة على فترات متزايدة قبل نسيانها بقليل) هو أقوى تقنية ذاكرة مثبتة علميًا. تطبيق Anki أشهر أدواته: يعرض عليك البطاقة، تحاول تذكر الإجابة، ثم تخبره بسهولتها فيجدول ظهورها التالي بعد يوم أو أسبوع أو شهر. البطاقة السهلة تبتعد، والصعبة تقترب، فتتركز مراجعتك دائمًا على ما توشك أن تنساه.",
      "البطاقة الفعالة لها قواعد صارمة: سؤال واحد قصير، إجابة واحدة قصيرة، ومثال إنجليزي يربط المصطلح بسياق. بطاقة سيئة: «اشرح كل شيء عن overfitting» وإجابة فقرة كاملة. بطاقة جيدة: وجهها «What is overfitting?» وظهرها «Memorizing training data; fails on new data. Example: 99% train, 70% test.» لاحظ أن البطاقة بالإنجليزية لأنك تتعلم المصطلح داخل لغته لا ترجمته فقط.",
      "تدوين الملاحظات (Note-Taking) أثناء محاضرة أو قراءة يكون بكلمات مفتاحية وأسهم واختصارات لا جمل كاملة؛ أنت تلتقط الهيكل لا تنسخ النص. بعد المحاضرة حوّل أهم خمس نقاط إلى بطاقات، واكتب ملخصًا من ثلاثة أسطر بإنجليزيتك أنت. الملاحظة التي لا تتحول إلى بطاقة أو ملخص تموت في دفترها خلال أسبوع.",
    ],
    explanationEn: [
      "Spaced repetition (reviewing information at growing intervals just before forgetting) is the strongest scientifically proven memory technique. Anki is its most famous tool: it shows a card, you try to recall the answer, then rate its ease and it schedules the next appearance after a day, week, or month. Easy cards move away, hard ones come closer, so review always focuses on what you are about to forget.",
      "An effective card has strict rules: one short question, one short answer, and an English example tying the term to context. Bad card: 'Explain everything about overfitting' with a paragraph answer. Good card: front 'What is overfitting?', back 'Memorizing training data; fails on new data. Example: 99% train, 70% test.' Note the card is in English because you learn the term inside its language, not only its translation.",
      "Note-taking during a talk or reading uses keywords, arrows, and abbreviations, not full sentences; you capture structure, not copy text. After the talk, turn the five most important points into cards and write a three-line summary in your own English. A note that becomes neither card nor summary dies in its notebook within a week.",
    ],
    sections: [
      {
        title: {
          ar: "بطاقات جيدة وسيئة",
          en: "Good and bad flashcards",
        },
        paragraphs: {
          ar: [
            "البطاقة السيئة سؤالها مفتوح وإجابتها فقرة، فلا تعرف هل تذكرت أم لا. الجيدة سؤال محدد وإجابة سطر واحد ومثال. قاعدة ذهبية: إن لم تستطع تقييم تذكرك بثقة خلال ثوانٍ فالبطاقة كبيرة وتحتاج تقسيمًا.",
            "طريقة القراءة هنا ثابتة في كل البرنامج: أولًا اقرأ النص الإنجليزي كاملًا دون قاموس وحاول التقاط الفكرة العامة، ثم أعد قراءته جملة جملة وابحث عن الفاعل (Subject: من فعل؟) والفعل (Verb: ماذا فعل؟) والمفعول به (Object: على ماذا وقع الفعل؟). أخيرًا ترجم فقط الكلمات التي تمنع الفهم، لا كل كلمة. هذه الطريقة أسرع من الترجمة الحرفية وتبني فهمًا حقيقيًا يبقى معك.",
          ],
          en: [
            "The bad card's question is open and answer a paragraph, so you cannot tell whether you recalled. The good one has a specific question, one-line answer, and example. Golden rule: if you cannot confidently rate your recall within seconds, the card is too big and needs splitting.",
            "Our reading method stays constant across the program: first read the whole English text without a dictionary and catch the general idea, then reread sentence by sentence finding the subject (who?), the verb (did what?), and the object (to what?). Finally, look up only the words that block understanding, not every word. This is faster than word-by-word translation and builds real, lasting comprehension.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Bad front: Explain everything about training.\nGood front: What does training do?\nGood back: The model learns patterns from labeled data.\nExample: Training took 2 hours on a GPU.",
          explanation: {
            ar: "اقرأ هذا النص بصوت مرتفع مرة، ثم غطِّ الشرح العربي وحاول أن تقول معناه بالعربية من ذاكرتك. إن نجحت في الفكرة العامة فأنت على الطريق الصحيح حتى لو فاتتك كلمة أو كلمتان.",
            en: "Read this text aloud once, then cover the Arabic explanation and say its meaning in Arabic from memory. If you got the general idea, you are on the right track even if you missed a word or two.",
          },
        },
      },
      {
        title: {
          ar: "ملاحظات محاضرة مختصرة",
          en: "Short talk notes",
        },
        paragraphs: {
          ar: [
            "ملاحظات بكلمات مفتاحية وأسهم: مشكلة وحل برقم وحدّ ومستقبل. ثلاث أسطر تلتقط محاضرة كاملة لأنها هيكل لا نسخ. بعدها تتحول النقاط الخمس الأهم إلى بطاقات، والملخص الثلاثي إلى فقرة بإنجليزيتك.",
            "جدول المفردات التالي هو قلب الدرس: كل مصطلح إنجليزي مع معناه العربي ومثال إنجليزي قصير. لا تحفظ الجدول دفعة واحدة؛ اقرأ كل مصطلح داخل مثاله، ثم اصنع جملة من عندك عن مشروعك أو دراستك. الكلمة التي تستخدمها في جملة من صنعك تثبت في الذاكرة أضعاف الكلمة التي تقرؤها فقط.",
          ],
          en: [
            "Notes in keywords and arrows: problem, solution with number, limit, future. Three lines capture a whole talk because they are structure, not copying. Then the five key points become cards and the triple summary a paragraph in your English.",
            "The vocabulary table below is the heart of the lesson: each English term with its Arabic meaning and a short English example. Do not memorize the table at once; read each term inside its example, then make your own sentence about your project or studies. A word you use in your own sentence sticks far better than one you only read.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Problem: models forget long texts\nSolution: memory module -> +18% quality\nLimit: English only, future: other languages",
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
                "flashcard",
                "بطاقة تعليمية",
                "Make a flashcard for each new term.",
              ],
              cellsEn: [
                "flashcard",
                "A card with a question on front and answer on back for review.",
                "Make a flashcard for each new term.",
              ],
            },
            {
              cellsAr: [
                "spaced repetition",
                "تكرار متباعد",
                "Spaced repetition beats cramming.",
              ],
              cellsEn: [
                "spaced repetition",
                "Reviewing at growing intervals just before forgetting.",
                "Spaced repetition beats cramming.",
              ],
            },
            {
              cellsAr: [
                "recall",
                "استرجاع / تذكّر",
                "Active recall builds strong memory.",
              ],
              cellsEn: [
                "recall",
                "Trying to remember the answer before seeing the solution.",
                "Active recall builds strong memory.",
              ],
            },
            {
              cellsAr: ["review", "مراجعة", "Review your cards every morning."],
              cellsEn: [
                "review",
                "Restudying cards due on their day.",
                "Review your cards every morning.",
              ],
            },
            {
              cellsAr: [
                "abbreviation",
                "اختصار",
                "ML is an abbreviation for machine learning.",
              ],
              cellsEn: [
                "abbreviation",
                "A short form of a long word or phrase.",
                "ML is an abbreviation for machine learning.",
              ],
            },
            {
              cellsAr: [
                "deck",
                "مجموعة بطاقات",
                "I have a deck for AI vocabulary.",
              ],
              cellsEn: [
                "deck",
                "A pack of cards on one topic inside Anki.",
                "I have a deck for AI vocabulary.",
              ],
            },
            {
              cellsAr: ["due", "مستحق", "Twenty cards are due today."],
              cellsEn: [
                "due",
                "A card whose review time is today.",
                "Twenty cards are due today.",
              ],
            },
            {
              cellsAr: [
                "cramming",
                "حفظ مكثف سريع",
                "Cramming fails after one week.",
              ],
              cellsEn: [
                "cramming",
                "Massive study right before an exam, after which memory collapses.",
                "Cramming fails after one week.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "روتين مراجعة مستدام",
          en: "A sustainable review routine",
        },
        paragraphs: {
          ar: [
            "روتين لا ينهار: مراجعة المستحق ربع ساعة صباحًا، إضافة عشر بطاقات جديدة كحد أقصى يوميًا، وتنظيف أسبوعي للبطاقات السيئة. أكبر خطأ هو إضافة مئة بطاقة في يوم حماس ثم الانهيار تحت مئات المستحقات؛ البطء الثابت يهزم الحماس المتقطع.",
            "أنماط جمل جاهزة للاستخدام الفوري: «What does ... mean?» وتعني ماذا يعني...؟، مثال: What does inference mean?؛ «Example: ...» وتعني مثال: ...، مثال: Example: Training took 2 hours.؛ «Maximum ... new cards per day» وتعني بحد أقصى... بطاقات جديدة يوميًا، مثال: Maximum 10 new cards per day.. انسخ النمط وغيّر الكلمات المتغيرة فقط؛ هكذا يتكلم المحترفون: قوالب ثابتة تملؤها بمحتوى جديد.",
          ],
          en: [
            "A routine that does not collapse: review due cards fifteen minutes in the morning, add at most ten new cards daily, clean bad cards weekly. The biggest mistake is adding a hundred cards on an enthusiastic day then collapsing under hundreds due; steady slowness beats intermittent enthusiasm.",
            "Ready-to-use sentence patterns: 'What does ... mean?' — for example: What does inference mean?; 'Example: ...' — for example: Example: Training took 2 hours.; 'Maximum ... new cards per day' — for example: Maximum 10 new cards per day.. Copy the pattern and change only the variable words; this is how professionals speak: fixed frames filled with new content.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Daily: review due cards (15 minutes, morning).\nAdd maximum 10 new cards per day.\nWeekly: delete or fix bad cards.",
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
            ar: "اربط مراجعة البطاقات بعادة قائمة كفطور الصباح أو ركوب المواصلات؛ العادة المرتبطة بعادة أخرى تصمد سنوات.",
            en: "Attach card review to an existing habit like breakfast or commuting; a habit tied to another habit lasts for years.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: ماذا يتحول إلى بطاقة؟",
          en: "Decision: what becomes a card?",
        },
        headers: {
          ar: ["الموقف", "الاختيار الصحيح", "لماذا"],
          en: ["Situation", "Right choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "مصطلح جديد ستقابله كثيرًا",
              "Flashcard",
              "المصطلحات المتكررة تستحق التكرار المتباعد",
            ],
            cellsEn: [
              "A new term you will meet often",
              "Flashcard",
              "Recurring terms deserve spaced repetition",
            ],
          },
          {
            cellsAr: [
              "فكرة كبيرة مترابطة",
              "Summary paragraph",
              "الأفكار الكبيرة تُفهم بالكتابة لا بالبطاقات",
            ],
            cellsEn: [
              "A large connected idea",
              "Summary paragraph",
              "Big ideas are understood by writing, not cards",
            ],
          },
          {
            cellsAr: [
              "خطأ لغوي تكرره دائمًا",
              "Error card",
              "بطاقة تصحيح تمنع تكرار الخطأ نفسه",
            ],
            cellsEn: [
              "A language error you always repeat",
              "Error card",
              "A correction card prevents repeating the same error",
            ],
          },
          {
            cellsAr: [
              "معلومة عابرة لمرة واحدة",
              "No card",
              "لا تثقل مجموعتك بما لن تحتاجه مجددًا",
            ],
            cellsEn: [
              "One-time passing information",
              "No card",
              "Do not burden your deck with what you will not need again",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بطاقة ضخمة بإجابة فقرة",
          en: "Mistake: a huge card with paragraph answer",
        },
        body: {
          ar: "لا تستطيع تقييم تذكرك فتخدع نفسك بسهولتها. قسّم كل بطاقة كبيرة إلى أسئلة صغيرة محددة.",
          en: "You cannot rate your recall, so you fool yourself it is easy. Split every big card into small specific questions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إضافة بطاقات كثيرة دفعة واحدة",
          en: "Mistake: adding many cards at once",
        },
        body: {
          ar: "مئات المستحقات بعد أيام تقتل الروتين كله. عشر بطاقات جديدة يوميًا كحد أقصى ومراجعة المستحق أولًا دائمًا.",
          en: "Hundreds due after days kill the whole routine. At most ten new cards daily, and always review due cards first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بطاقات ترجمة فقط بلا مثال",
          en: "Mistake: translation-only cards without examples",
        },
        body: {
          ar: "ترجمة المصطلح وحدها لا تعلمك استخدامه. أضف جملة مثال إنجليزية لكل بطاقة لترى المصطلح حيًا في سياقه.",
          en: "A term's translation alone does not teach its use. Add an English example sentence per card to see the term alive in context.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اصنع ثلاث بطاقات",
          en: "Exercise: make three cards",
        },
        prompt: {
          ar: "اصنع ثلاث بطاقات إنجليزية لمصطلحات: inference وbaseline وdeprecated، كل واحدة سؤال وإجابة ومثال.",
          en: "Make three English cards for inference, baseline, and deprecated, each with question, answer, and example.",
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
          code: "Q: What is inference? A: Using a trained model to predict. Ex: Inference is fast.\nQ: What is a baseline? A: Simplest comparison model. Ex: Beat the baseline by 2%.\nQ: What does deprecated mean? A: Old, will be removed. Ex: This API is deprecated.",
          explanation: {
            ar: "ثلاث بطاقات نموذجية جاهزة للإدخال في Anki فورًا.",
            en: "Three model cards ready to enter into Anki immediately.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ملخص ثلاثة أسطر",
          en: "Exercise: three-line summary",
        },
        prompt: {
          ar: "لخّص هذا الدرس في ثلاثة أسطر إنجليزية من صياغتك دون النظر للنص.",
          en: "Summarize this lesson in three English lines of your own wording without looking at the text.",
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
          code: "Spaced repetition reviews cards just before forgetting.\nGood cards have one question, one answer, one example.\nReview due cards daily; add few new ones.",
          explanation: {
            ar: "تلخيص بأسلوبك هو أقوى اختبار فهم واسترجاع معًا.",
            en: "Summarizing in your own words is the strongest test of understanding and recall together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التكرار المتباعد يراجع قبل النسيان بقليل فيثبّت الذاكرة.",
      "بطاقة جيدة: سؤال واحد وإجابة واحدة ومثال إنجليزي.",
      "ملاحظات بكلمات مفتاحية تتحول لبطاقات وملخص ثلاثي.",
      "عشر بطاقات جديدة يوميًا كحد أقصى ومراجعة المستحق أولًا.",
    ],
    takeawaysEn: [
      "Spaced repetition reviews just before forgetting, fixing memory.",
      "A good card: one question, one answer, one English example.",
      "Keyword notes become cards and a three-line summary.",
      "At most ten new cards daily; review due cards first.",
    ],
    glossary: [
      {
        term: "flashcard",
        termAr: "بطاقة تعليمية",
        definition: {
          ar: "بطاقة بسؤال في وجه وإجابة في ظهر للمراجعة.",
          en: "A card with a question on front and answer on back for review.",
        },
      },
      {
        term: "spaced repetition",
        termAr: "تكرار متباعد",
        definition: {
          ar: "مراجعة على فترات متزايدة قبل النسيان بقليل.",
          en: "Reviewing at growing intervals just before forgetting.",
        },
      },
      {
        term: "recall",
        termAr: "استرجاع / تذكّر",
        definition: {
          ar: "محاولة تذكر الإجابة قبل رؤية الحل.",
          en: "Trying to remember the answer before seeing the solution.",
        },
      },
      {
        term: "review",
        termAr: "مراجعة",
        definition: {
          ar: "إعادة دراسة بطاقات مستحقة في يومها.",
          en: "Restudying cards due on their day.",
        },
      },
      {
        term: "abbreviation",
        termAr: "اختصار",
        definition: {
          ar: "صيغة قصيرة لكلمة أو عبارة طويلة.",
          en: "A short form of a long word or phrase.",
        },
      },
      {
        term: "deck",
        termAr: "مجموعة بطاقات",
        definition: {
          ar: "حزمة بطاقات في موضوع واحد داخل Anki.",
          en: "A pack of cards on one topic inside Anki.",
        },
      },
      {
        term: "due",
        termAr: "مستحق",
        definition: {
          ar: "بطاقة حان وقت مراجعتها اليوم.",
          en: "A card whose review time is today.",
        },
      },
      {
        term: "cramming",
        termAr: "حفظ مكثف سريع",
        definition: {
          ar: "مذاكرة ضخمة قبل الامتحان مباشرة تنهار بعدها الذاكرة.",
          en: "Massive study right before an exam, after which memory collapses.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Q: What is overfitting?\nA: Memorizing training data; fails on new data.\nExample: 99% train accuracy, 70% test accuracy.\nDaily: review due cards, add maximum 10 new.",
    quiz: [
      {
        questionAr: "التكرار المتباعد يعني مراجعة:",
        questionEn: "Spaced repetition means reviewing:",
        optionsAr: [
          "قبل النسيان بقليل على فترات متزايدة",
          "كل شيء كل يوم بالتساوي",
          "مرة واحدة قبل الامتحان",
          "فقط البطاقات السهلة",
        ],
        optionsEn: [
          "Just before forgetting, at growing intervals",
          "Everything daily equally",
          "Once before the exam",
          "Only easy cards",
        ],
        answer: 0,
        explanationAr: "فترات متزايدة مضبوطة على منحنى النسيان.",
        explanationEn: "Growing intervals tuned to the forgetting curve.",
      },
      {
        questionAr: "بطاقة فعالة تحتوي:",
        questionEn: "An effective card contains:",
        optionsAr: [
          "فقرة شرح كاملة",
          "سؤالًا واحدًا وإجابة واحدة ومثالًا",
          "عشرة أسئلة مترابطة",
          "ترجمة فقط دون سياق",
        ],
        optionsEn: [
          "A full explanation paragraph",
          "One question, one answer, an example",
          "Ten connected questions",
          "Translation only, no context",
        ],
        answer: 1,
        explanationAr: "الصغر والتحديد والمثال سر البطاقة الفعالة.",
        explanationEn:
          "Smallness, specificity, and example are the effective card's secret.",
      },
      {
        questionAr: "أكبر خطأ في بدء Anki:",
        questionEn: "The biggest mistake starting Anki:",
        optionsAr: [
          "مراجعة صباحية قصيرة",
          "حذف بطاقات سيئة",
          "إضافة مئة بطاقة في يوم واحد",
          "استخدام أمثلة إنجليزية",
        ],
        optionsEn: [
          "Short morning review",
          "Deleting bad cards",
          "Adding a hundred cards in one day",
          "Using English examples",
        ],
        answer: 2,
        explanationAr: "مئات المستحقات تقتل الروتين؛ ابدأ بعشر يوميًا.",
        explanationEn: "Hundreds due kill the routine; start with ten daily.",
      },
      {
        questionAr: "ملاحظات المحاضرة الجيدة تكون:",
        questionEn: "Good talk notes are:",
        optionsAr: [
          "نسخًا حرفيًا كاملًا في معظم الحالات العملية المعتادة",
          "جملًا طويلة مفصلة",
          "رسمًا فقط دون كلمات",
          "كلمات مفتاحية وأسهمًا وهيكلًا",
        ],
        optionsEn: [
          "Complete verbatim copying in most usual practical cases",
          "Long detailed sentences",
          "Drawing only, no words",
          "Keywords, arrows, and structure",
        ],
        answer: 3,
        explanationAr: "الهيكل والكلمات المفتاحية لا النسخ الحرفي.",
        explanationEn: "Structure and keywords, not verbatim copying.",
      },
    ],
  },
];
