import type { CourseLesson } from "@/data/course-types";

export const agileUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "agile-mindset-manifesto-values",
    titleAr: "عقلية Agile وقيم البيان (Agile Mindset and Manifesto Values)",
    titleEn: "Agile Mindset and Manifesto Values",
    summaryAr:
      "لماذا تفشل الخطط الطويلة عندما تكون المتطلبات غير مؤكدة؟ ندرس قيم بيان Agile ومبادئه، والفرق بين التسليم المتسلسل والتكراري والتزايدي، وكيف نختار النهج بحسب عدم اليقين والمخاطر لا بحسب الموضة.",
    summaryEn:
      "Why do long plans fail when requirements are uncertain? We study the Agile Manifesto values and principles, sequential versus iterative and incremental delivery, and how to choose an approach by uncertainty and risk rather than fashion.",
    duration: "85 دقيقة",
    source: "https://agilemanifesto.org/",
    prerequisitesAr: [
      "لا متطلب تقني صارم؛ يكفي فهم دورة بناء برمجية من فكرة إلى إصدار.",
      "يفيد أن تكون قد شاركت في بناء برمجية أو مشروع جماعي، لكن لا تشترط خبرة إدارية سابقة.",
    ],
    prerequisitesEn: [
      "No strict technical prerequisite; understanding a software cycle from idea to release is enough.",
      "Experience building software or a team project helps, but no prior management experience is required.",
    ],
    objectivesAr: [
      "شرح عدم اليقين (Uncertainty) في سياق منتج حقيقي.",
      "تطبيق التسليم التزايدي (Incremental Delivery) عند اتخاذ قرار فريق.",
      "تحليل التطوير التكراري (Iterative Development) قبل الالتزام بنطاق أو تاريخ.",
      "تصميم الأفراد والتفاعلات (Individuals and Interactions) باستخدام دليل قابل للفحص.",
      "تقييم برمجية عاملة (Working Software) مع موازنة القيمة والمخاطر.",
    ],
    objectivesEn: [
      "Explain uncertainty in a real product context.",
      "Apply incremental delivery when making a team decision.",
      "Analyze iterative development before committing scope or date.",
      "Design individuals and interactions using inspectable evidence.",
      "Evaluate working software balancing value and risk.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: عندما لا نعرف ما يحتاجه المستخدم أو كيف نبنيه، تصبح الخطة المفصلة افتراضًا يحتاج اختبارًا سريعًا لا وعدًا مقدسًا. مثال عملي: unknown checkout behavior. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "في العمل اليومي يظهر ذلك عندما نبني شريحة صالحة للاستخدام ثم نضيف إليها، فيحصل المستخدم على قيمة مبكرة ونحصل على تغذية راجعة حقيقية. مثال عملي: login -> browse -> pay. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: نعيد زيارة الحل نفسه في دورات قصيرة لتحسين الفهم والجودة بناء على ما تعلمناه من النسخة السابقة. مثال عملي: prototype v1 -> v2. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: العمليات والأدوات تخدم التعاون ولا تستبدله؛ محادثة قصيرة مع صاحب القرار قد تختصر وثائق متضاربة. مثال عملي: 15-minute decision call. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: When we do not know what users need or how to build it, a detailed plan is an assumption needing a fast test, not a sacred promise. Practical example: unknown checkout behavior. The real test is its effect on a decision or outcome, not activity around it.",
      "In daily work this appears when We build a usable slice and add to it, so users get early value and we get real feedback. Practical example: login -> browse -> pay. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "The professional decision here rests on observable evidence, not taste: We revisit the same solution in short cycles to improve understanding and quality from what the previous version taught us. Practical example: prototype v1 -> v2. Its value appears when waiting, risk, or rework visibly falls.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Processes and tools serve collaboration rather than replace it; a short conversation with the decision-maker can cut through conflicting documents. Practical example: 15-minute decision call. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
    ],
    sections: [
      {
        title: {
          ar: "عدم اليقين واختيار النهج (Uncertainty and Approach Choice)",
          en: "Uncertainty and Approach Choice",
        },
        paragraphs: {
          ar: [
            "عندما لا نعرف ما يحتاجه المستخدم أو كيف نبنيه، تصبح الخطة المفصلة افتراضًا يحتاج اختبارًا سريعًا لا وعدًا مقدسًا. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: unknown checkout behavior.",
            "نبني شريحة صالحة للاستخدام ثم نضيف إليها، فيحصل المستخدم على قيمة مبكرة ونحصل على تغذية راجعة حقيقية. حوّل التسليم التزايدي (Incremental Delivery) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: login -> browse -> pay.",
          ],
          en: [
            "When we do not know what users need or how to build it, a detailed plan is an assumption needing a fast test, not a sacred promise. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: unknown checkout behavior.",
            "We build a usable slice and add to it, so users get early value and we get real feedback. Turn incremental delivery into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: login -> browse -> pay.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Choose delivery style from uncertainty\nuncertainty = {'requirements': 5, 'technology': 3, 'market': 4}\ntotal = sum(uncertainty.values())\nstyle = 'small agile slices' if total >= 9 else 'more planned delivery'\nprint('uncertainty score:', total)\nprint('recommended style:', style)",
          explanation: {
            ar: "نموذج بسيط يربط النهج بعدم اليقين لا باسم الإطار.",
            en: "A simple model linking approach to uncertainty, not framework name.",
          },
          expectedOutput: "uncertainty score: 12\nrecommended style: small agile slices",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: متى نثبّت ومتى نتكيف؟ (When to Fix and When to Adapt)",
            en: "Decision guide: When to Fix and When to Adapt",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "متطلبات مستقرة ومخاطر سلامة عالية",
                "نهج مخطط مع تحقق صارم",
                "اليقين العالي يجعل التثبيت اقتصاديًا",
              ],
              cellsEn: [
                "Stable requirements, high safety risk",
                "Planned approach with strict verification",
                "High certainty makes fixing scope economical",
              ],
            },
            {
              cellsAr: [
                "سوق جديد وسلوك مستخدم مجهول",
                "شرائح صغيرة وتجارب سريعة",
                "التعلم أغلى من بناء ميزات غير مؤكدة",
              ],
              cellsEn: [
                "New market, unknown user behavior",
                "Small slices and fast experiments",
                "Learning is worth more than uncertain features",
              ],
            },
            {
              cellsAr: [
                "موعد تنظيمي ثابت ونطاق قابل للتقليص",
                "ثبّت التاريخ وحرّك النطاق",
                "الأولوية تحمي الالتزام الحقيقي",
              ],
              cellsEn: [
                "Fixed regulatory date, reducible scope",
                "Fix the date, flex the scope",
                "Priority protects the real commitment",
              ],
            },
            {
              cellsAr: [
                "اعتماديات خارجية بطيئة",
                "واجهات محاكاة ومسارات بديلة",
                "لا تجعل تعلم الفريق رهينة طرف آخر",
              ],
              cellsEn: [
                "Slow external dependencies",
                "Mocks and fallback paths",
                "Do not make team learning hostage to another party",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: Agile يعني بلا خطة (Mistake: Agile Means No Plan)",
            en: "Mistake: Agile Means No Plan",
          },
          body: {
            ar: "Agile يعيد التخطيط باستمرار على آفاق قصيرة وطويلة، ولا يلغي الانضباط أو الالتزامات.",
            en: "Agile replans continuously across short and long horizons; it does not abolish discipline or commitments.",
          },
        },
      },
      {
        title: {
          ar: "القيم الأربع في قرارات يومية (Four Values in Daily Decisions)",
          en: "Four Values in Daily Decisions",
        },
        paragraphs: {
          ar: [
            "نعيد زيارة الحل نفسه في دورات قصيرة لتحسين الفهم والجودة بناء على ما تعلمناه من النسخة السابقة. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: prototype v1 -> v2.",
            "العمليات والأدوات تخدم التعاون ولا تستبدله؛ محادثة قصيرة مع صاحب القرار قد تختصر وثائق متضاربة. حوّل الأفراد والتفاعلات (Individuals and Interactions) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: 15-minute decision call.",
          ],
          en: [
            "We revisit the same solution in short cycles to improve understanding and quality from what the previous version taught us. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: prototype v1 -> v2.",
            "Processes and tools serve collaboration rather than replace it; a short conversation with the decision-maker can cut through conflicting documents. Turn individuals and interactions into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: 15-minute decision call.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Agile Approach Decision\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Iterative Development: \n- Individuals and Interactions: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Agile Approach Decision",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: الاجتماعات هي Agile (Mistake: Meetings Are Agile)",
            en: "Mistake: Meetings Are Agile",
          },
          body: {
            ar: "إذا لم يتغير قرار أو منتج أو تعلم، فالاجتماع طقس لا رشاقة مهما كان اسمه.",
            en: "If no decision, product, or learning changes, the meeting is ritual, not agility, whatever its name.",
          },
        },
      },
      {
        title: {
          ar: "مبادئ تتحول إلى سلوك فريق (Principles as Team Behavior)",
          en: "Principles as Team Behavior",
        },
        paragraphs: {
          ar: [
            "البرمجية القابلة للتجربة دليل أقوى من نسبة إنجاز أو عرض تقديمي، لأنها تكشف التكامل والأداء وتجربة الاستخدام. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: deployed staging increment.",
            "التغيير المتأخر ليس فشلًا تلقائيًا؛ قيمته تعتمد على كلفته وفائدته، والنهج الرشيق يجعل كلفة التعلم منخفضة. حوّل الاستجابة للتغيير (Responding to Change) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: swap scope, keep date.",
          ],
          en: [
            "Software that can be tried is stronger evidence than percent-complete or slides because it exposes integration, performance, and user experience. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: deployed staging increment.",
            "Late change is not automatically failure; its value depends on cost and benefit, and an agile approach keeps learning cheap. Turn responding to change into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: swap scope, keep date.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Uncertainty', 'Incremental Delivery', 'Iterative Development', 'Individuals and Interactions', 'Working Software', 'Responding to Change']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Uncertainty - attach evidence\n[ ] Incremental Delivery - attach evidence\n[ ] Iterative Development - attach evidence\n[ ] Individuals and Interactions - attach evidence\n[ ] Working Software - attach evidence\n[ ] Responding to Change - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: تغيير بلا كلفة (Mistake: Costless Change)",
            en: "Mistake: Costless Change",
          },
          body: {
            ar: "الترحيب بالتغيير لا يعني قبوله كله؛ قارن القيمة والكلفة وما سيخرج من النطاق.",
            en: "Welcoming change does not mean accepting all of it; compare value, cost, and what leaves scope.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Agile يعني بلا خطة (Mistake: Agile Means No Plan)",
          en: "Mistake: Agile Means No Plan",
        },
        body: {
          ar: "Agile يعيد التخطيط باستمرار على آفاق قصيرة وطويلة، ولا يلغي الانضباط أو الالتزامات.",
          en: "Agile replans continuously across short and long horizons; it does not abolish discipline or commitments.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاجتماعات هي Agile (Mistake: Meetings Are Agile)",
          en: "Mistake: Meetings Are Agile",
        },
        body: {
          ar: "إذا لم يتغير قرار أو منتج أو تعلم، فالاجتماع طقس لا رشاقة مهما كان اسمه.",
          en: "If no decision, product, or learning changes, the meeting is ritual, not agility, whatever its name.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: تغيير بلا كلفة (Mistake: Costless Change)",
          en: "Mistake: Costless Change",
        },
        body: {
          ar: "الترحيب بالتغيير لا يعني قبوله كله؛ قارن القيمة والكلفة وما سيخرج من النطاق.",
          en: "Welcoming change does not mean accepting all of it; compare value, cost, and what leaves scope.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف عدم اليقين (Exercise: Classify Uncertainty)",
          en: "Exercise: Classify Uncertainty",
        },
        prompt: {
          ar: "اختر ثلاثة مشاريع وصنّف عدم يقين المتطلبات والتقنية والسوق، ثم اختر نهج تسليم لكل مشروع.",
          en: "Pick three projects, classify requirements, technology, and market uncertainty, then choose a delivery approach for each.",
        },
        requirements: {
          ar: ["درجة لكل نوع عدم يقين.", "تعليل النهج بالدليل لا بالموضة."],
          en: [
            "A score per uncertainty type.",
            "Justify the approach with evidence, not fashion.",
          ],
        },
        hint: {
          ar: "اسأل: ما الذي سيتغير غالبًا بعد أول استخدام حقيقي؟",
          en: "Ask: what will most likely change after first real use?",
        },
        solution: {
          language: "python",
          code: "projects = {'payroll rules': (1,1,1), 'AI tutor': (5,4,5), 'clinic booking': (3,2,3)}\nfor name, scores in projects.items():\n    approach = 'planned' if sum(scores) <= 5 else 'agile slices'\n    print(name, sum(scores), approach)",
          explanation: {
            ar: "التصنيف يجعل اختيار النهج قرارًا قابلًا للنقاش.",
            en: "Classification turns approach choice into a discussable decision.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أعد صياغة وعد (Exercise: Rewrite a Promise)",
          en: "Exercise: Rewrite a Promise",
        },
        prompt: {
          ar: "حوّل وعدًا بنطاق وتاريخ ثابتين إلى التزام بنتيجة وتاريخ مع نطاق مرتب بالأولوية.",
          en: "Turn a fixed-scope fixed-date promise into an outcome and date commitment with prioritized scope.",
        },
        requirements: {
          ar: ["نتيجة قابلة للقياس.", "ثلاث طبقات نطاق: أساسي ومهم ولاحق."],
          en: [
            "A measurable outcome.",
            "Three scope layers: core, important, later.",
          ],
        },
        hint: {
          ar: "ما أصغر نتيجة تجعل الإطلاق ناجحًا؟",
          en: "What is the smallest outcome that makes launch successful?",
        },
        solution: {
          language: "markdown",
          code: "# Commitment\nOutcome: 80% of bookings completed without staff help\nDate: 30 June\nCore: search, book, pay\nImportant: reminders\nLater: loyalty points",
          explanation: {
            ar: "النطاق المرن يحمي التاريخ والنتيجة معًا.",
            en: "Flexible scope protects both date and outcome.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عدم اليقين (Uncertainty): عندما لا نعرف ما يحتاجه المستخدم أو كيف نبنيه، تصبح الخطة المفصلة افتراضًا يحتاج اختبارًا سريعًا لا وعدًا مقدسًا.",
      "التسليم التزايدي (Incremental Delivery): نبني شريحة صالحة للاستخدام ثم نضيف إليها، فيحصل المستخدم على قيمة مبكرة ونحصل على تغذية راجعة حقيقية.",
      "التطوير التكراري (Iterative Development): نعيد زيارة الحل نفسه في دورات قصيرة لتحسين الفهم والجودة بناء على ما تعلمناه من النسخة السابقة.",
      "الأفراد والتفاعلات (Individuals and Interactions): العمليات والأدوات تخدم التعاون ولا تستبدله؛ محادثة قصيرة مع صاحب القرار قد تختصر وثائق متضاربة.",
      "برمجية عاملة (Working Software): البرمجية القابلة للتجربة دليل أقوى من نسبة إنجاز أو عرض تقديمي، لأنها تكشف التكامل والأداء وتجربة الاستخدام.",
    ],
    takeawaysEn: [
      "Uncertainty: When we do not know what users need or how to build it, a detailed plan is an assumption needing a fast test, not a sacred promise.",
      "Incremental Delivery: We build a usable slice and add to it, so users get early value and we get real feedback.",
      "Iterative Development: We revisit the same solution in short cycles to improve understanding and quality from what the previous version taught us.",
      "Individuals and Interactions: Processes and tools serve collaboration rather than replace it; a short conversation with the decision-maker can cut through conflicting documents.",
      "Working Software: Software that can be tried is stronger evidence than percent-complete or slides because it exposes integration, performance, and user experience.",
    ],
    glossary: [
      {
        term: "عدم اليقين (Uncertainty)",
        definition: {
          ar: "عندما لا نعرف ما يحتاجه المستخدم أو كيف نبنيه، تصبح الخطة المفصلة افتراضًا يحتاج اختبارًا سريعًا لا وعدًا مقدسًا.",
          en: "When we do not know what users need or how to build it, a detailed plan is an assumption needing a fast test, not a sacred promise.",
        },
      },
      {
        term: "التسليم التزايدي (Incremental Delivery)",
        definition: {
          ar: "نبني شريحة صالحة للاستخدام ثم نضيف إليها، فيحصل المستخدم على قيمة مبكرة ونحصل على تغذية راجعة حقيقية.",
          en: "We build a usable slice and add to it, so users get early value and we get real feedback.",
        },
      },
      {
        term: "التطوير التكراري (Iterative Development)",
        definition: {
          ar: "نعيد زيارة الحل نفسه في دورات قصيرة لتحسين الفهم والجودة بناء على ما تعلمناه من النسخة السابقة.",
          en: "We revisit the same solution in short cycles to improve understanding and quality from what the previous version taught us.",
        },
      },
      {
        term: "الأفراد والتفاعلات (Individuals and Interactions)",
        definition: {
          ar: "العمليات والأدوات تخدم التعاون ولا تستبدله؛ محادثة قصيرة مع صاحب القرار قد تختصر وثائق متضاربة.",
          en: "Processes and tools serve collaboration rather than replace it; a short conversation with the decision-maker can cut through conflicting documents.",
        },
      },
      {
        term: "برمجية عاملة (Working Software)",
        definition: {
          ar: "البرمجية القابلة للتجربة دليل أقوى من نسبة إنجاز أو عرض تقديمي، لأنها تكشف التكامل والأداء وتجربة الاستخدام.",
          en: "Software that can be tried is stronger evidence than percent-complete or slides because it exposes integration, performance, and user experience.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Choose delivery style from uncertainty\nuncertainty = {'requirements': 5, 'technology': 3, 'market': 4}\ntotal = sum(uncertainty.values())\nstyle = 'small agile slices' if total >= 9 else 'more planned delivery'\nprint('uncertainty score:', total)\nprint('recommended style:', style)",
    quiz: [
      {
        questionAr:
          "فريق يبني تطبيق توصيات جديدًا ولا يعرف ما سيحبه المستخدمون. أفضل بداية؟",
        questionEn:
          "A team builds a new recommendation app and does not know what users will love. Best start?",
        optionsAr: [
          "شريحة صغيرة قابلة للقياس ثم تكرار بناء على السلوك",
          "خطة سنة كاملة بكل الميزات",
          "انتظار بحث سوق مثالي ستة أشهر",
          "بناء البنية كاملة قبل أي واجهة",
        ],
        optionsEn: [
          "A small measurable slice, then iterate from behavior",
          "A full-year plan with every feature",
          "Wait six months for perfect market research",
          "Build all infrastructure before any interface",
        ],
        answer: 0,
        explanationAr:
          "عدم اليقين العالي يجعل التعلم المبكر أعلى قيمة من اكتمال الخطة.",
        explanationEn:
          "High uncertainty makes early learning more valuable than a complete plan.",
      },
      {
        questionAr:
          "مدير يقول: نحن Agile لذلك لا نحتاج توثيق قرارات. الرد المهني؟",
        questionEn:
          "A manager says: we are Agile so we need no decision records. Professional reply?",
        optionsAr: [
          "صحيح، الوثائق ضد Agile دائمًا",
          "توثيق خفيف للقرارات المهمة يخدم التعاون والذاكرة",
          "نكتب وثيقة شاملة قبل أي كود",
          "نمنع النقاش حتى تكتمل الوثائق",
        ],
        optionsEn: [
          "Correct, documents are always anti-Agile",
          "Lightweight records of important decisions serve collaboration and memory",
          "Write a comprehensive document before any code",
          "Ban discussion until documents are complete",
        ],
        answer: 1,
        explanationAr:
          "القيمة تفضل الأفراد على العمليات، لا تلغي التوثيق المفيد.",
        explanationEn:
          "The value prefers individuals over processes; it does not abolish useful documentation.",
      },
      {
        questionAr: "ظهر طلب تغيير مهم قبل الإطلاق بأسبوعين. ما القرار الرشيق؟",
        questionEn:
          "An important change request appears two weeks before launch. Agile decision?",
        optionsAr: [
          "ارفضه لأنه متأخر دائمًا",
          "اقبله وأضفه فوق كل شيء",
          "قيّم القيمة والكلفة واستبدل نطاقًا أقل أولوية إن لزم",
          "أخّر الإطلاق دون نقاش",
        ],
        optionsEn: [
          "Reject it because it is late",
          "Accept and add it on top of everything",
          "Assess value and cost and swap out lower-priority scope if needed",
          "Delay launch without discussion",
        ],
        answer: 2,
        explanationAr:
          "الاستجابة للتغيير قرار اقتصادي واعٍ لا رفض أو قبول تلقائي.",
        explanationEn:
          "Responding to change is a conscious economic decision, not automatic rejection or acceptance.",
      },
      {
        questionAr: "أي دليل أقوى على تقدم منتج؟",
        questionEn: "Which is strongest evidence of product progress?",
        optionsAr: [
          "90% إنجاز في تقرير",
          "عدد الاجتماعات المنعقدة",
          "عدد صفحات المواصفات",
          "زيادة عاملة جرّبها مستخدمون حقيقيون",
        ],
        optionsEn: [
          "90% complete in a report",
          "Number of meetings held",
          "Number of specification pages",
          "A working increment tried by real users",
        ],
        answer: 3,
        explanationAr: "البرمجية العاملة والتغذية الراجعة دليل لا ادعاء.",
        explanationEn:
          "Working software and feedback are evidence, not claims.",
      },
    ],
  },
  {
    slug: "product-vision-outcomes-roadmap",
    titleAr:
      "رؤية المنتج والنتائج وخارطة الطريق (Product Vision, Outcomes, and Roadmap)",
    titleEn: "Product Vision, Outcomes, and Roadmap",
    summaryAr:
      "نحوّل الفكرة العامة إلى رؤية ملهمة ونتائج قابلة للقياس وخارطة طريق الآن/التالي/لاحقًا، ونفرّق بين المخرجات والنتائج والأثر حتى لا يتحول الفريق إلى مصنع ميزات.",
    summaryEn:
      "Turn a general idea into an inspiring vision, measurable outcomes, and a Now/Next/Later roadmap, distinguishing outputs, outcomes, and impact so the team does not become a feature factory.",
    duration: "90 دقيقة",
    source: "https://www.svpg.com/product-vision-vs-mission/",
    prerequisitesAr: [
      "الدرس السابق: عقلية Agile وقيم البيان (Agile Mindset and Manifesto Values).",
      "الدرس السابق عن عقلية Agile وقيمه.",
    ],
    prerequisitesEn: [
      "Previous lesson: Agile Mindset and Manifesto Values.",
      "The previous lesson on Agile mindset and values.",
    ],
    objectivesAr: [
      "شرح رؤية المنتج (Product Vision) عند اتخاذ قرار فريق.",
      "تطبيق المخرجات (Outputs) قبل الالتزام بنطاق أو تاريخ.",
      "تحليل النتائج (Outcomes) باستخدام دليل قابل للفحص.",
      "تصميم الأهداف والنتائج الرئيسة (Objectives and Key Results) مع موازنة القيمة والمخاطر.",
      "تقييم خارطة الآن التالي لاحقًا (Now Next Later Roadmap) في سياق منتج حقيقي.",
    ],
    objectivesEn: [
      "Explain product vision when making a team decision.",
      "Apply outputs before committing scope or date.",
      "Analyze outcomes using inspectable evidence.",
      "Design objectives and key results balancing value and risk.",
      "Evaluate now next later roadmap in a real product context.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: صورة مستقبلية واضحة لمن نخدم وما التغيير الذي نصنعه، تلهم القرارات ولا تعد بميزات محددة. مثال عملي: care without waiting rooms. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "في العمل اليومي يظهر ذلك عندما الميزات والتقارير والإصدارات التي ننتجها؛ ضرورية لكنها لا تثبت أن حياة المستخدم تحسنت. مثال عملي: reminder feature shipped. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: تغيّر قابل للقياس في سلوك المستخدم أو العمل، مثل إكمال الحجز أو تقليل زمن الانتظار. مثال عملي: no-show rate -20%. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: هدف نوعي ملهم تقيسه نتائج رئيسة كمية قليلة، مع مراجعة دورية لا ربط عقابي بالأداء الفردي. مثال عملي: OKR: activate clinics. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: A clear future picture of whom we serve and what change we create; it inspires decisions without promising specific features. Practical example: care without waiting rooms. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "In daily work this appears when Features, reports, and releases we produce; necessary, but they do not prove users lives improved. Practical example: reminder feature shipped. Its value appears when waiting, risk, or rework visibly falls.",
      "The professional decision here rests on observable evidence, not taste: A measurable change in user or business behavior, such as completed bookings or reduced waiting time. Practical example: no-show rate -20%. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: An inspiring qualitative objective measured by a few quantitative key results, reviewed periodically and not tied punitively to individual performance. Practical example: OKR: activate clinics. The real test is its effect on a decision or outcome, not activity around it.",
    ],
    sections: [
      {
        title: {
          ar: "الرؤية والاستراتيجية (Vision and Strategy)",
          en: "Vision and Strategy",
        },
        paragraphs: {
          ar: [
            "صورة مستقبلية واضحة لمن نخدم وما التغيير الذي نصنعه، تلهم القرارات ولا تعد بميزات محددة. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: care without waiting rooms.",
            "الميزات والتقارير والإصدارات التي ننتجها؛ ضرورية لكنها لا تثبت أن حياة المستخدم تحسنت. حوّل المخرجات (Outputs) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: reminder feature shipped.",
          ],
          en: [
            "A clear future picture of whom we serve and what change we create; it inspires decisions without promising specific features. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: care without waiting rooms.",
            "Features, reports, and releases we produce; necessary, but they do not prove users lives improved. Turn outputs into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: reminder feature shipped.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Outputs are not outcomes\nfeature = 'appointment reminders'\nbaseline_no_show = 28\ntarget_no_show = 18\nprint('output:', feature)\nprint('outcome: no-show', baseline_no_show, '% ->', target_no_show, '%')",
          explanation: {
            ar: "يفصل الكود بين ما نبنيه وما يجب أن يتغير.",
            en: "The code separates what we build from what must change.",
          },
          expectedOutput: "output: appointment reminders\noutcome: no-show 28 % -> 18 %",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: ماذا نضع في خارطة الطريق؟ (What Belongs on the Roadmap?)",
            en: "Decision guide: What Belongs on the Roadmap?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "طلب ميزة من عميل كبير",
                "اربطها بنتيجة واختبر عموميتها",
                "عميل واحد ليس السوق كله",
              ],
              cellsEn: [
                "Feature request from a large customer",
                "Tie it to an outcome and test generality",
                "One customer is not the whole market",
              ],
            },
            {
              cellsAr: [
                "تاريخ بعيد غير مؤكد",
                "ضعه في لاحقًا باتجاه لا وعد",
                "الثقة تنخفض مع البعد",
              ],
              cellsEn: [
                "Uncertain far-off date",
                "Put it in Later as direction, not promise",
                "Confidence falls with distance",
              ],
            },
            {
              cellsAr: [
                "مقياس يتحسن وسلوك لا يتغير",
                "راجع تعريف النتيجة",
                "قد تقيس نشاطًا لا قيمة",
              ],
              cellsEn: [
                "Metric improves, behavior unchanged",
                "Review the outcome definition",
                "You may measure activity, not value",
              ],
            },
            {
              cellsAr: [
                "رؤية عامة جدًا",
                "حدّد المستخدم والتغيير",
                "الرؤية يجب أن تستبعد خيارات",
              ],
              cellsEn: [
                "Overly generic vision",
                "Name the user and the change",
                "Vision should exclude options",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: خارطة الطريق عقد ميزات (Mistake: Roadmap as Feature Contract)",
            en: "Mistake: Roadmap as Feature Contract",
          },
          body: {
            ar: "تحويل الاتجاهات البعيدة إلى وعود يقتل التعلم ويصنع خيبة عند أول اكتشاف.",
            en: "Turning distant directions into promises kills learning and creates disappointment at first discovery.",
          },
        },
      },
      {
        title: {
          ar: "نتائج لا مخرجات (Outcomes Not Outputs)",
          en: "Outcomes Not Outputs",
        },
        paragraphs: {
          ar: [
            "تغيّر قابل للقياس في سلوك المستخدم أو العمل، مثل إكمال الحجز أو تقليل زمن الانتظار. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: no-show rate -20%.",
            "هدف نوعي ملهم تقيسه نتائج رئيسة كمية قليلة، مع مراجعة دورية لا ربط عقابي بالأداء الفردي. حوّل الأهداف والنتائج الرئيسة (Objectives and Key Results) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: OKR: activate clinics.",
          ],
          en: [
            "A measurable change in user or business behavior, such as completed bookings or reduced waiting time. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: no-show rate -20%.",
            "An inspiring qualitative objective measured by a few quantitative key results, reviewed periodically and not tied punitively to individual performance. Turn objectives and key results into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: OKR: activate clinics.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Product Vision and Outcomes\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Outcomes: \n- Objectives and Key Results: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Product Vision and Outcomes",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: OKR قائمة مهام (Mistake: OKRs as Task Lists)",
            en: "Mistake: OKRs as Task Lists",
          },
          body: {
            ar: "النتائج الرئيسة تقيس تغيرًا لا إكمال أنشطة مثل إطلاق صفحة أو عقد اجتماعات.",
            en: "Key results measure change, not completing activities such as launching a page or holding meetings.",
          },
        },
      },
      {
        title: {
          ar: "خارطة طريق بلا وعود زائفة (Roadmap Without False Promises)",
          en: "Roadmap Without False Promises",
        },
        paragraphs: {
          ar: [
            "ترتيب بحسب القرب والثقة: الآن مفصل، التالي اتجاهي، لاحقًا استكشافي، دون تواريخ وهمية بعيدة. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: Now/Next/Later.",
            "كل خارطة تخفي افتراضات عن المستخدم والسوق والتقنية؛ إظهارها مبكرًا يحولها إلى تجارب رخيصة. حوّل الافتراضات والمخاطر (Assumptions and Risks) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: clinics will share calendars.",
          ],
          en: [
            "Ordering by proximity and confidence: Now detailed, Next directional, Later exploratory, without fake far-off dates. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: Now/Next/Later.",
            "Every roadmap hides assumptions about users, market, and technology; surfacing them early turns them into cheap experiments. Turn assumptions and risks into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: clinics will share calendars.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Product Vision', 'Outputs', 'Outcomes', 'Objectives and Key Results', 'Now Next Later Roadmap', 'Assumptions and Risks']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Product Vision - attach evidence\n[ ] Outputs - attach evidence\n[ ] Outcomes - attach evidence\n[ ] Objectives and Key Results - attach evidence\n[ ] Now Next Later Roadmap - attach evidence\n[ ] Assumptions and Risks - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: رؤية بلا استبعاد (Mistake: Vision Without Exclusion)",
            en: "Mistake: Vision Without Exclusion",
          },
          body: {
            ar: "إذا بررت الرؤية كل طلب فهي شعار لا أداة قرار.",
            en: "If the vision justifies every request, it is a slogan, not a decision tool.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خارطة الطريق عقد ميزات (Mistake: Roadmap as Feature Contract)",
          en: "Mistake: Roadmap as Feature Contract",
        },
        body: {
          ar: "تحويل الاتجاهات البعيدة إلى وعود يقتل التعلم ويصنع خيبة عند أول اكتشاف.",
          en: "Turning distant directions into promises kills learning and creates disappointment at first discovery.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: OKR قائمة مهام (Mistake: OKRs as Task Lists)",
          en: "Mistake: OKRs as Task Lists",
        },
        body: {
          ar: "النتائج الرئيسة تقيس تغيرًا لا إكمال أنشطة مثل إطلاق صفحة أو عقد اجتماعات.",
          en: "Key results measure change, not completing activities such as launching a page or holding meetings.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: رؤية بلا استبعاد (Mistake: Vision Without Exclusion)",
          en: "Mistake: Vision Without Exclusion",
        },
        body: {
          ar: "إذا بررت الرؤية كل طلب فهي شعار لا أداة قرار.",
          en: "If the vision justifies every request, it is a slogan, not a decision tool.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اكتب رؤية (Exercise: Write a Vision)",
          en: "Exercise: Write a Vision",
        },
        prompt: {
          ar: "اكتب رؤية من جملتين لمنتج تعليمي وحدّد ما لن يفعله المنتج.",
          en: "Write a two-sentence vision for a learning product and state what it will not do.",
        },
        requirements: {
          ar: ["مستخدم محدد وتغيير واضح.", "استبعادان صريحان."],
          en: ["A specific user and clear change.", "Two explicit exclusions."],
        },
        hint: {
          ar: "ابدأ بـ: لطالبٍ يعمل نهارًا...",
          en: "Start with: for a student who works days...",
        },
        solution: {
          language: "markdown",
          code: "# Vision\nFor working students, learning programming in 20 focused minutes a day with proof of skill.\nNot: a video library without practice or certificates without projects.",
          explanation: {
            ar: "الرؤية الجيدة توجه وترفض.",
            en: "A good vision guides and refuses.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: من مخرج إلى نتيجة (Exercise: Output to Outcome)",
          en: "Exercise: Output to Outcome",
        },
        prompt: {
          ar: "حوّل ثلاث ميزات إلى نتائج قابلة للقياس مع خط أساس وهدف.",
          en: "Convert three features into measurable outcomes with baseline and target.",
        },
        requirements: {
          ar: ["خط أساس رقمي.", "هدف وزمن مراجعة."],
          en: ["A numeric baseline.", "Target and review time."],
        },
        hint: {
          ar: "اسأل: ما السلوك الذي سيتغير؟",
          en: "Ask: what behavior will change?",
        },
        solution: {
          language: "python",
          code: "items = [('reminders', 28, 18), ('one-click pay', 41, 25), ('search filters', 12, 30)]\nfor feature, base, target in items:\n    print(feature, 'baseline', base, '-> target', target)",
          explanation: {
            ar: "النتيجة تربط الميزة بسلوك.",
            en: "An outcome ties a feature to behavior.",
          },
        },
      },
    ],
    takeawaysAr: [
      "رؤية المنتج (Product Vision): صورة مستقبلية واضحة لمن نخدم وما التغيير الذي نصنعه، تلهم القرارات ولا تعد بميزات محددة.",
      "المخرجات (Outputs): الميزات والتقارير والإصدارات التي ننتجها؛ ضرورية لكنها لا تثبت أن حياة المستخدم تحسنت.",
      "النتائج (Outcomes): تغيّر قابل للقياس في سلوك المستخدم أو العمل، مثل إكمال الحجز أو تقليل زمن الانتظار.",
      "الأهداف والنتائج الرئيسة (Objectives and Key Results): هدف نوعي ملهم تقيسه نتائج رئيسة كمية قليلة، مع مراجعة دورية لا ربط عقابي بالأداء الفردي.",
      "خارطة الآن التالي لاحقًا (Now Next Later Roadmap): ترتيب بحسب القرب والثقة: الآن مفصل، التالي اتجاهي، لاحقًا استكشافي، دون تواريخ وهمية بعيدة.",
    ],
    takeawaysEn: [
      "Product Vision: A clear future picture of whom we serve and what change we create; it inspires decisions without promising specific features.",
      "Outputs: Features, reports, and releases we produce; necessary, but they do not prove users lives improved.",
      "Outcomes: A measurable change in user or business behavior, such as completed bookings or reduced waiting time.",
      "Objectives and Key Results: An inspiring qualitative objective measured by a few quantitative key results, reviewed periodically and not tied punitively to individual performance.",
      "Now Next Later Roadmap: Ordering by proximity and confidence: Now detailed, Next directional, Later exploratory, without fake far-off dates.",
    ],
    glossary: [
      {
        term: "رؤية المنتج (Product Vision)",
        definition: {
          ar: "صورة مستقبلية واضحة لمن نخدم وما التغيير الذي نصنعه، تلهم القرارات ولا تعد بميزات محددة.",
          en: "A clear future picture of whom we serve and what change we create; it inspires decisions without promising specific features.",
        },
      },
      {
        term: "المخرجات (Outputs)",
        definition: {
          ar: "الميزات والتقارير والإصدارات التي ننتجها؛ ضرورية لكنها لا تثبت أن حياة المستخدم تحسنت.",
          en: "Features, reports, and releases we produce; necessary, but they do not prove users lives improved.",
        },
      },
      {
        term: "النتائج (Outcomes)",
        definition: {
          ar: "تغيّر قابل للقياس في سلوك المستخدم أو العمل، مثل إكمال الحجز أو تقليل زمن الانتظار.",
          en: "A measurable change in user or business behavior, such as completed bookings or reduced waiting time.",
        },
      },
      {
        term: "الأهداف والنتائج الرئيسة (Objectives and Key Results)",
        definition: {
          ar: "هدف نوعي ملهم تقيسه نتائج رئيسة كمية قليلة، مع مراجعة دورية لا ربط عقابي بالأداء الفردي.",
          en: "An inspiring qualitative objective measured by a few quantitative key results, reviewed periodically and not tied punitively to individual performance.",
        },
      },
      {
        term: "خارطة الآن التالي لاحقًا (Now Next Later Roadmap)",
        definition: {
          ar: "ترتيب بحسب القرب والثقة: الآن مفصل، التالي اتجاهي، لاحقًا استكشافي، دون تواريخ وهمية بعيدة.",
          en: "Ordering by proximity and confidence: Now detailed, Next directional, Later exploratory, without fake far-off dates.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Outputs are not outcomes\nfeature = 'appointment reminders'\nbaseline_no_show = 28\ntarget_no_show = 18\nprint('output:', feature)\nprint('outcome: no-show', baseline_no_show, '% ->', target_no_show, '%')",
    quiz: [
      {
        questionAr: "أي عبارة نتيجة لا مخرج؟",
        questionEn: "Which statement is an outcome, not an output?",
        optionsAr: [
          "أطلقنا ميزة التذكير",
          "انخفضت المواعيد الفائتة من 28% إلى 18%",
          "عقدنا خمسة اجتماعات",
          "كتبنا 40 قصة",
        ],
        optionsEn: [
          "We shipped reminders",
          "Missed appointments fell from 28% to 18%",
          "We held five meetings",
          "We wrote 40 stories",
        ],
        answer: 1,
        explanationAr: "النتيجة تغيّر سلوك أو عمل قابل للقياس.",
        explanationEn: "An outcome is measurable behavior or business change.",
      },
      {
        questionAr:
          "عميل يطلب تاريخًا دقيقًا لميزة بعد تسعة أشهر غير مستكشفة. الأفضل؟",
        questionEn:
          "A customer asks an exact date for an unexplored feature nine months away. Best?",
        optionsAr: [
          "وعد بتاريخ لإرضائه",
          "رفض أي نقاش مستقبلي",
          "اتجاه في لاحقًا مع افتراضات وموعد مراجعة",
          "إخفاء الميزة من الخارطة",
        ],
        optionsEn: [
          "Promise a date to please them",
          "Refuse any future discussion",
          "A Later direction with assumptions and a review point",
          "Hide the feature from the roadmap",
        ],
        answer: 2,
        explanationAr: "الثقة البعيدة منخفضة؛ الشفافية أفضل من وعد زائف.",
        explanationEn:
          "Far confidence is low; transparency beats a false promise.",
      },
      {
        questionAr: "رؤية تقول: أفضل منصة للجميع في كل شيء. مشكلتها؟",
        questionEn:
          "A vision says: the best platform for everyone in everything. Problem?",
        optionsAr: [
          "قصيرة جدًا فقط",
          "لا تذكر تقنية محددة",
          "لا تحتوي تاريخ إطلاق",
          "لا تحدد مستخدمًا ولا تستبعد خيارات",
        ],
        optionsEn: [
          "Only that it is short",
          "It names no specific technology",
          "It has no launch date",
          "It names no user and excludes no options",
        ],
        answer: 3,
        explanationAr: "الرؤية أداة قرار لا شعار عام.",
        explanationEn: "Vision is a decision tool, not a generic slogan.",
      },
      {
        questionAr: "نتيجة رئيسة جيدة؟",
        questionEn: "A good key result?",
        optionsAr: [
          "رفع إكمال الدرس الأول من 35% إلى 55%",
          "إطلاق صفحة جديدة",
          "العمل بجد أكبر",
          "عقد اجتماع أسبوعي",
        ],
        optionsEn: [
          "Raise first-lesson completion from 35% to 55%",
          "Launch a new page",
          "Work harder",
          "Hold a weekly meeting",
        ],
        answer: 0,
        explanationAr: "النتيجة الرئيسة كمية وتقيس تغيرًا.",
        explanationEn: "A key result is quantitative and measures change.",
      },
    ],
  },
  {
    slug: "product-discovery-user-research",
    titleAr:
      "اكتشاف المنتج وبحث المستخدم (Product Discovery and User Research)",
    titleEn: "Product Discovery and User Research",
    summaryAr:
      "قبل بناء الحل نتأكد أن المشكلة حقيقية ومتكررة ومؤلمة: مقابلات سلوكية، مهام يريد المستخدم إنجازها، شجرة فرص وحلول، وتجارب صغيرة تختبر القيمة والقابلية والجدوى.",
    summaryEn:
      "Before building the solution, verify the problem is real, frequent, and painful: behavioral interviews, jobs to be done, opportunity-solution trees, and small experiments testing value, usability, and feasibility.",
    duration: "95 دقيقة",
    source: "https://www.producttalk.org/2021/08/opportunity-solution-trees/",
    prerequisitesAr: [
      "الدرس السابق: رؤية المنتج والنتائج وخارطة الطريق (Product Vision, Outcomes, and Roadmap).",
      "رؤية ونتيجة مستهدفة من الدرس السابق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Product Vision, Outcomes, and Roadmap.",
      "A vision and target outcome from the previous lesson.",
    ],
    objectivesAr: [
      "شرح اكتشاف المنتج (Product Discovery) قبل الالتزام بنطاق أو تاريخ.",
      "تطبيق المهمة المراد إنجازها (Jobs to Be Done) باستخدام دليل قابل للفحص.",
      "تحليل مقابلة سلوكية (Behavioral Interview) مع موازنة القيمة والمخاطر.",
      "تصميم شجرة الفرص والحلول (Opportunity Solution Tree) في سياق منتج حقيقي.",
      "تقييم تجربة افتراض (Assumption Test) عند اتخاذ قرار فريق.",
    ],
    objectivesEn: [
      "Explain product discovery before committing scope or date.",
      "Apply jobs to be done using inspectable evidence.",
      "Analyze behavioral interview balancing value and risk.",
      "Design opportunity solution tree in a real product context.",
      "Evaluate assumption test when making a team decision.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: عمل مستمر لفهم المشكلة واختبار الحلول قبل الالتزام ببناء مكلف، لا مرحلة تنتهي قبل التطوير. مثال عملي: weekly discovery. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "في العمل اليومي يظهر ذلك عندما الناس يوظفون المنتج لتقدم في ظرف معين؛ فهم الظرف والدافع أفضل من قائمة خصائص ديموغرافية. مثال عملي: book care after work. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: نسأل عن آخر مرة حدثت المشكلة فعلًا وما فعله الشخص، لا عن رأيه في ميزة مستقبلية متخيلة. مثال عملي: tell me about last time. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: تربط النتيجة بفرص مستخدم ثم حلول ثم تجارب، فتمنع القفز من هدف إلى ميزة مفضلة. مثال عملي: outcome -> opportunity -> test. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: Continuous work to understand the problem and test solutions before committing to expensive building, not a phase ending before development. Practical example: weekly discovery. Its value appears when waiting, risk, or rework visibly falls.",
      "In daily work this appears when People hire a product to make progress in a situation; understanding situation and motivation beats demographic lists. Practical example: book care after work. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "The professional decision here rests on observable evidence, not taste: Ask about the last time the problem actually happened and what the person did, not opinions about an imagined future feature. Practical example: tell me about last time. The real test is its effect on a decision or outcome, not activity around it.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Links outcome to user opportunities, then solutions, then experiments, preventing a jump from goal to favorite feature. Practical example: outcome -> opportunity -> test. If team behavior or user experience does not change, the concept has not entered the work yet.",
    ],
    sections: [
      {
        title: {
          ar: "مشكلة قبل حل (Problem Before Solution)",
          en: "Problem Before Solution",
        },
        paragraphs: {
          ar: [
            "عمل مستمر لفهم المشكلة واختبار الحلول قبل الالتزام ببناء مكلف، لا مرحلة تنتهي قبل التطوير. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: weekly discovery.",
            "الناس يوظفون المنتج لتقدم في ظرف معين؛ فهم الظرف والدافع أفضل من قائمة خصائص ديموغرافية. حوّل المهمة المراد إنجازها (Jobs to Be Done) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: book care after work.",
          ],
          en: [
            "Continuous work to understand the problem and test solutions before committing to expensive building, not a phase ending before development. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: weekly discovery.",
            "People hire a product to make progress in a situation; understanding situation and motivation beats demographic lists. Turn jobs to be done into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: book care after work.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Score an opportunity by frequency, pain, and lack of alternatives\nopportunities = {'find slot': (5,4,3), 'pretty profile': (2,1,1), 'pay easily': (4,5,4)}\nfor name, (freq, pain, gap) in opportunities.items():\n    print(name, 'score', freq * pain * gap)",
          explanation: {
            ar: "ترتيب أولي للفرص لا يغني عن مقابلات حقيقية.",
            en: "Initial opportunity ranking does not replace real interviews.",
          },
          expectedOutput: "find slot score 60\npretty profile score 2\npay easily score 80",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: ما الدليل الكافي للبناء؟ (What Evidence Justifies Building?)",
            en: "Decision guide: What Evidence Justifies Building?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "المستخدمون يقولون فكرة رائعة",
                "اطلب سلوكًا ماضيًا أو التزامًا",
                "الأدب ليس طلبًا حقيقيًا",
              ],
              cellsEn: [
                "Users say great idea",
                "Ask for past behavior or commitment",
                "Politeness is not real demand",
              ],
            },
            {
              cellsAr: [
                "مشكلة نادرة لكن مؤلمة جدًا",
                "قارن التكرار والألم والبدائل",
                "القيمة حاصل ضرب عوامل",
              ],
              cellsEn: [
                "Rare but very painful problem",
                "Compare frequency, pain, alternatives",
                "Value is a product of factors",
              ],
            },
            {
              cellsAr: [
                "حل تقني غير مؤكد",
                "نموذج إثبات جدوى محدود",
                "اختبر الخطر الأكبر أولًا",
              ],
              cellsEn: [
                "Uncertain technical solution",
                "A bounded feasibility spike",
                "Test the biggest risk first",
              ],
            },
            {
              cellsAr: [
                "نتائج تجربة غامضة",
                "راجع المعيار والعينة قبل التوسع",
                "لا تحرك خط الهدف بعد اللعب",
              ],
              cellsEn: [
                "Ambiguous experiment results",
                "Review criteria and sample before scaling",
                "Do not move the goalposts after play",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: سؤال هل ستستخدم؟ (Mistake: Asking Would You Use It?)",
            en: "Mistake: Asking Would You Use It?",
          },
          body: {
            ar: "الإجابة المستقبلية رخيصة؛ السلوك الماضي والالتزام الحقيقي أصدق.",
            en: "Future answers are cheap; past behavior and real commitment are truer.",
          },
        },
      },
      {
        title: {
          ar: "مقابلات تكشف سلوكًا (Interviews Reveal Behavior)",
          en: "Interviews Reveal Behavior",
        },
        paragraphs: {
          ar: [
            "نسأل عن آخر مرة حدثت المشكلة فعلًا وما فعله الشخص، لا عن رأيه في ميزة مستقبلية متخيلة. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: tell me about last time.",
            "تربط النتيجة بفرص مستخدم ثم حلول ثم تجارب، فتمنع القفز من هدف إلى ميزة مفضلة. حوّل شجرة الفرص والحلول (Opportunity Solution Tree) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: outcome -> opportunity -> test.",
          ],
          en: [
            "Ask about the last time the problem actually happened and what the person did, not opinions about an imagined future feature. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: tell me about last time.",
            "Links outcome to user opportunities, then solutions, then experiments, preventing a jump from goal to favorite feature. Turn opportunity solution tree into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: outcome -> opportunity -> test.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Discovery Evidence Log\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Behavioral Interview: \n- Opportunity Solution Tree: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Discovery Evidence Log",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: شخصية خيالية مفصلة (Mistake: Detailed Fictional Persona)",
            en: "Mistake: Detailed Fictional Persona",
          },
          body: {
            ar: "العمر والهوايات لا يفسران القرار؛ الظرف والمهمة والعائق أهم.",
            en: "Age and hobbies do not explain decisions; situation, job, and obstacle matter more.",
          },
        },
      },
      {
        title: {
          ar: "تجارب رخيصة وحاسمة (Cheap Decisive Experiments)",
          en: "Cheap Decisive Experiments",
        },
        paragraphs: {
          ar: [
            "اختبار صغير مصمم لدحض أخطر افتراض بسرعة، بمعيار نجاح مكتوب قبل رؤية النتائج. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: fake door with ethics.",
            "القيمة وقابلية الاستخدام والجدوى التقنية والجدوى التجارية مخاطر مختلفة تحتاج أدلة مختلفة. حوّل مخاطر المنتج (Product Risks) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: four product risks.",
          ],
          en: [
            "A small test designed to falsify the riskiest assumption quickly, with success criteria written before seeing results. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: fake door with ethics.",
            "Value, usability, technical feasibility, and business viability are different risks needing different evidence. Turn product risks into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: four product risks.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Product Discovery', 'Jobs to Be Done', 'Behavioral Interview', 'Opportunity Solution Tree', 'Assumption Test', 'Product Risks']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Product Discovery - attach evidence\n[ ] Jobs to Be Done - attach evidence\n[ ] Behavioral Interview - attach evidence\n[ ] Opportunity Solution Tree - attach evidence\n[ ] Assumption Test - attach evidence\n[ ] Product Risks - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: تجربة بلا معيار (Mistake: Experiment Without Criteria)",
            en: "Mistake: Experiment Without Criteria",
          },
          body: {
            ar: "بلا عتبة مسبقة ستفسر أي نتيجة على أنها نجاح.",
            en: "Without a prior threshold you will interpret any result as success.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سؤال هل ستستخدم؟ (Mistake: Asking Would You Use It?)",
          en: "Mistake: Asking Would You Use It?",
        },
        body: {
          ar: "الإجابة المستقبلية رخيصة؛ السلوك الماضي والالتزام الحقيقي أصدق.",
          en: "Future answers are cheap; past behavior and real commitment are truer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شخصية خيالية مفصلة (Mistake: Detailed Fictional Persona)",
          en: "Mistake: Detailed Fictional Persona",
        },
        body: {
          ar: "العمر والهوايات لا يفسران القرار؛ الظرف والمهمة والعائق أهم.",
          en: "Age and hobbies do not explain decisions; situation, job, and obstacle matter more.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: تجربة بلا معيار (Mistake: Experiment Without Criteria)",
          en: "Mistake: Experiment Without Criteria",
        },
        body: {
          ar: "بلا عتبة مسبقة ستفسر أي نتيجة على أنها نجاح.",
          en: "Without a prior threshold you will interpret any result as success.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دليل مقابلة (Exercise: Interview Guide)",
          en: "Exercise: Interview Guide",
        },
        prompt: {
          ar: "اكتب خمسة أسئلة سلوكية عن آخر مرة حجز فيها مستخدم موعدًا طبيًا.",
          en: "Write five behavioral questions about the last time a user booked a medical appointment.",
        },
        requirements: {
          ar: ["أسئلة ماضية لا مستقبلية.", "سؤال عن البديل والكلفة."],
          en: [
            "Past-tense questions.",
            "A question about alternatives and cost.",
          ],
        },
        hint: {
          ar: "ابدأ بـ: حدثني عن آخر مرة...",
          en: "Start with: tell me about the last time...",
        },
        solution: {
          language: "markdown",
          code: "# Interview\n- Tell me about the last time you booked care.\n- What triggered it?\n- What did you try first?\n- Where did it get hard?\n- What did that cost you?",
          explanation: {
            ar: "الأسئلة الجيدة تستخرج قصة لا رأيًا.",
            en: "Good questions extract a story, not an opinion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شجرة فرص (Exercise: Opportunity Tree)",
          en: "Exercise: Opportunity Tree",
        },
        prompt: {
          ar: "ارسم نتيجة وثلاث فرص وحلين وتجربة لكل حل.",
          en: "Draw an outcome, three opportunities, two solutions, and an experiment per solution.",
        },
        requirements: {
          ar: ["فرص بصيغة حاجة مستخدم.", "معيار نجاح لكل تجربة."],
          en: [
            "Opportunities as user needs.",
            "Success criteria per experiment.",
          ],
        },
        hint: {
          ar: "لا تبدأ بالحل المفضل.",
          en: "Do not start with the favorite solution.",
        },
        solution: {
          language: "python",
          code: "tree = {'outcome':'more completed bookings','opportunities':['find slot fast','trust doctor','pay easily']}\nprint(tree['outcome'])\nfor item in tree['opportunities']: print('- opportunity:', item)",
          explanation: {
            ar: "الشجرة تربط الحل بفرصة ونتيجة.",
            en: "The tree links solution to opportunity and outcome.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اكتشاف المنتج (Product Discovery): عمل مستمر لفهم المشكلة واختبار الحلول قبل الالتزام ببناء مكلف، لا مرحلة تنتهي قبل التطوير.",
      "المهمة المراد إنجازها (Jobs to Be Done): الناس يوظفون المنتج لتقدم في ظرف معين؛ فهم الظرف والدافع أفضل من قائمة خصائص ديموغرافية.",
      "مقابلة سلوكية (Behavioral Interview): نسأل عن آخر مرة حدثت المشكلة فعلًا وما فعله الشخص، لا عن رأيه في ميزة مستقبلية متخيلة.",
      "شجرة الفرص والحلول (Opportunity Solution Tree): تربط النتيجة بفرص مستخدم ثم حلول ثم تجارب، فتمنع القفز من هدف إلى ميزة مفضلة.",
      "تجربة افتراض (Assumption Test): اختبار صغير مصمم لدحض أخطر افتراض بسرعة، بمعيار نجاح مكتوب قبل رؤية النتائج.",
    ],
    takeawaysEn: [
      "Product Discovery: Continuous work to understand the problem and test solutions before committing to expensive building, not a phase ending before development.",
      "Jobs to Be Done: People hire a product to make progress in a situation; understanding situation and motivation beats demographic lists.",
      "Behavioral Interview: Ask about the last time the problem actually happened and what the person did, not opinions about an imagined future feature.",
      "Opportunity Solution Tree: Links outcome to user opportunities, then solutions, then experiments, preventing a jump from goal to favorite feature.",
      "Assumption Test: A small test designed to falsify the riskiest assumption quickly, with success criteria written before seeing results.",
    ],
    glossary: [
      {
        term: "اكتشاف المنتج (Product Discovery)",
        definition: {
          ar: "عمل مستمر لفهم المشكلة واختبار الحلول قبل الالتزام ببناء مكلف، لا مرحلة تنتهي قبل التطوير.",
          en: "Continuous work to understand the problem and test solutions before committing to expensive building, not a phase ending before development.",
        },
      },
      {
        term: "المهمة المراد إنجازها (Jobs to Be Done)",
        definition: {
          ar: "الناس يوظفون المنتج لتقدم في ظرف معين؛ فهم الظرف والدافع أفضل من قائمة خصائص ديموغرافية.",
          en: "People hire a product to make progress in a situation; understanding situation and motivation beats demographic lists.",
        },
      },
      {
        term: "مقابلة سلوكية (Behavioral Interview)",
        definition: {
          ar: "نسأل عن آخر مرة حدثت المشكلة فعلًا وما فعله الشخص، لا عن رأيه في ميزة مستقبلية متخيلة.",
          en: "Ask about the last time the problem actually happened and what the person did, not opinions about an imagined future feature.",
        },
      },
      {
        term: "شجرة الفرص والحلول (Opportunity Solution Tree)",
        definition: {
          ar: "تربط النتيجة بفرص مستخدم ثم حلول ثم تجارب، فتمنع القفز من هدف إلى ميزة مفضلة.",
          en: "Links outcome to user opportunities, then solutions, then experiments, preventing a jump from goal to favorite feature.",
        },
      },
      {
        term: "تجربة افتراض (Assumption Test)",
        definition: {
          ar: "اختبار صغير مصمم لدحض أخطر افتراض بسرعة، بمعيار نجاح مكتوب قبل رؤية النتائج.",
          en: "A small test designed to falsify the riskiest assumption quickly, with success criteria written before seeing results.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Score an opportunity by frequency, pain, and lack of alternatives\nopportunities = {'find slot': (5,4,3), 'pretty profile': (2,1,1), 'pay easily': (4,5,4)}\nfor name, (freq, pain, gap) in opportunities.items():\n    print(name, 'score', freq * pain * gap)",
    quiz: [
      {
        questionAr: "أفضل سؤال مقابلة؟",
        questionEn: "Best interview question?",
        optionsAr: [
          "هل تحب تطبيقنا الجديد؟",
          "هل ستدفع مستقبلًا؟",
          "حدثني عن آخر مرة فشل فيها الحجز وماذا فعلت",
          "ما لونك المفضل للزر؟",
        ],
        optionsEn: [
          "Do you love our new app?",
          "Will you pay in future?",
          "Tell me about the last time booking failed and what you did",
          "What is your favorite button color?",
        ],
        answer: 2,
        explanationAr: "السلوك الماضي يكشف المشكلة والبدائل.",
        explanationEn: "Past behavior reveals problem and alternatives.",
      },
      {
        questionAr:
          "فريق متحمس لحل لكن لا يعرف إن كان المستخدم يريد النتيجة. الخطر الأكبر؟",
        questionEn:
          "Team loves a solution but does not know if users want the outcome. Biggest risk?",
        optionsAr: [
          "خطر قابلية الاستخدام فقط",
          "خطر الجدوى التقنية فقط",
          "لا خطر",
          "خطر القيمة",
        ],
        optionsEn: [
          "Usability risk only",
          "Technical feasibility only",
          "No risk",
          "Value risk",
        ],
        answer: 3,
        explanationAr: "قبل سهولة الاستخدام يجب إثبات الرغبة في النتيجة.",
        explanationEn: "Before ease of use, prove desire for the outcome.",
      },
      {
        questionAr: "تجربة ناجحة التصميم تحتاج؟",
        questionEn: "A well-designed experiment needs?",
        optionsAr: [
          "افتراضًا خطيرًا ومعيار نجاح مسبقًا",
          "عينة ضخمة دائمًا",
          "منتجًا كاملًا",
          "تفسيرًا بعد النتائج فقط",
        ],
        optionsEn: [
          "A risky assumption and prior success criteria",
          "Always a huge sample",
          "A complete product",
          "Interpretation only after results",
        ],
        answer: 0,
        explanationAr: "المعيار المسبق يمنع خداع الذات.",
        explanationEn: "Prior criteria prevent self-deception.",
      },
      {
        questionAr: "شجرة الفرص تمنع ماذا؟",
        questionEn: "What does an opportunity tree prevent?",
        optionsAr: [
          "كل توثيق",
          "القفز من النتيجة إلى حل مفضل دون فرص وتجارب",
          "التحدث للمستخدمين",
          "قياس النتائج",
        ],
        optionsEn: [
          "All documentation",
          "Jumping from outcome to a favorite solution without opportunities and tests",
          "Talking to users",
          "Measuring outcomes",
        ],
        answer: 1,
        explanationAr: "الشجرة تجعل الخيارات والبدائل مرئية.",
        explanationEn: "The tree makes options and alternatives visible.",
      },
    ],
  },
];
