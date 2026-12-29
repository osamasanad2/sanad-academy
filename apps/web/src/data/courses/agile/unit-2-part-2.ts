import type { CourseLesson } from "@/data/course-types";

export const agileUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "sprint-review-retrospective",
    titleAr: "مراجعة السبرنت والريتروسبكتيف (Sprint Review and Retrospective)",
    titleEn: "Sprint Review and Retrospective",
    summaryAr:
      "المراجعة تفحص الزيادة مع أصحاب المصلحة وتكيّف قائمة المنتج، والريتروسبكتيف يحسن طريقة عمل الفريق بتجربة تحسين واحدة قابلة للقياس.",
    summaryEn:
      "Review inspects the increment with stakeholders and adapts the backlog; Retrospective improves team way of working with one measurable improvement experiment.",
    duration: "85 دقيقة",
    source: "https://scrumguides.org/scrum-guide.html",
    prerequisitesAr: [
      "الدرس السابق: الاجتماع اليومي والعوائق واللوحة (Daily Scrum, Impediments, and Board).",
      "زيادة عاملة وهدف سبرنت.",
    ],
    prerequisitesEn: [
      "Previous lesson: Daily Scrum, Impediments, and Board.",
      "Working increment and Sprint Goal.",
    ],
    objectivesAr: [
      "شرح مراجعة السبرنت (Sprint Review) مع موازنة القيمة والمخاطر.",
      "تطبيق أصحاب المصلحة (Stakeholders) في سياق منتج حقيقي.",
      "تحليل تكييف القائمة (Backlog Adaptation) عند اتخاذ قرار فريق.",
      "تصميم الريتروسبكتيف (Retrospective) قبل الالتزام بنطاق أو تاريخ.",
      "تقييم تجربة تحسين (Improvement Experiment) باستخدام دليل قابل للفحص.",
    ],
    objectivesEn: [
      "Explain sprint review balancing value and risk.",
      "Apply stakeholders in a real product context.",
      "Analyze backlog adaptation when making a team decision.",
      "Design retrospective before committing scope or date.",
      "Evaluate improvement experiment using inspectable evidence.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: جلسة عمل لفحص نتيجة السبرنت مع أصحاب المصلحة وتكييف قائمة المنتج بناء على التعلم. مثال عملي: inspect increment. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "في العمل اليومي يظهر ذلك عندما من يتأثر بالمنتج أو يملك معرفة وقرارًا، حضورهم يقلل مفاجآت القبول المتأخرة. مثال عملي: users + ops + sales. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: التغذية الراجعة تغير الترتيب أو النطاق أو الهدف، وإلا كانت المراجعة عرضًا بلا أثر. مثال عملي: reorder backlog. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: فحص الأفراد والتفاعلات والعمليات والأدوات لتحسين الجودة والفعالية في السبرنت التالي. مثال عملي: inspect way of working. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: Working session inspecting Sprint outcome with stakeholders and adapting backlog from learning. Practical example: inspect increment. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "In daily work this appears when Those affected by product or holding knowledge and decisions; presence reduces late acceptance surprises. Practical example: users + ops + sales. Its value appears when waiting, risk, or rework visibly falls.",
      "The professional decision here rests on observable evidence, not taste: Feedback changes ordering, scope, or goal, otherwise Review is a show without effect. Practical example: reorder backlog. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Inspecting individuals, interactions, processes, and tools to improve quality and effectiveness next Sprint. Practical example: inspect way of working. The real test is its effect on a decision or outcome, not activity around it.",
    ],
    sections: [
      {
        title: {
          ar: "مراجعة منتج لا عرض (Product Review Not Demo Show)",
          en: "Product Review Not Demo Show",
        },
        paragraphs: {
          ar: [
            "جلسة عمل لفحص نتيجة السبرنت مع أصحاب المصلحة وتكييف قائمة المنتج بناء على التعلم. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: inspect increment.",
            "من يتأثر بالمنتج أو يملك معرفة وقرارًا، حضورهم يقلل مفاجآت القبول المتأخرة. حوّل أصحاب المصلحة (Stakeholders) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: users + ops + sales.",
          ],
          en: [
            "Working session inspecting Sprint outcome with stakeholders and adapting backlog from learning. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: inspect increment.",
            "Those affected by product or holding knowledge and decisions; presence reduces late acceptance surprises. Turn stakeholders into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: users + ops + sales.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Retro experiment tracker\nexperiment = {'change':'WIP limit 3','owner':'team','measure':'review wait hours','before':26,'after':14}\nprint(experiment['change'], experiment['before'], '->', experiment['after'])",
          explanation: {
            ar: "تجربة تحسين بقياس قبل وبعد.",
            en: "Improvement experiment with before/after measure.",
          },
          expectedOutput: "WIP limit 3 26 -> 14",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: ماذا نفعل بالتغذية الراجعة؟ (What to Do With Feedback?)",
            en: "Decision guide: What to Do With Feedback?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "أصحاب مصلحة غائبون",
                "ادعُ مستخدمين حقيقيين وغيّر الموعد",
                "بلا فحص خارجي لا تعلم",
              ],
              cellsEn: [
                "Stakeholders absent",
                "Invite real users, change time",
                "No external inspection, no learning",
              ],
            },
            {
              cellsAr: [
                "تغذية راجعة متناقضة",
                "مالك المنتج يقرر ببيانات وهدف",
                "ليس تصويتًا بالأصوات",
              ],
              cellsEn: [
                "Conflicting feedback",
                "Product Owner decides with data and goal",
                "Not a vote by volume",
              ],
            },
            {
              cellsAr: [
                "ريترو ينتج 12 إجراء",
                "اختر تجربة أو اثنتين بمالك",
                "التركيز يصنع تغييرًا",
              ],
              cellsEn: [
                "Retro produces 12 actions",
                "Choose one or two owned experiments",
                "Focus creates change",
              ],
            },
            {
              cellsAr: [
                "لوم فردي",
                "أعد الصياغة لسبب نظامي",
                "النظام ينتج السلوك غالبًا",
              ],
              cellsEn: [
                "Individual blame",
                "Reframe to system cause",
                "System usually produces behavior",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: مراجعة شرائح (Mistake: Slide Review)",
            en: "Mistake: Slide Review",
          },
          body: {
            ar: "اعرض برمجية عاملة وبيانات استخدام لا وعودًا.",
            en: "Show working software and usage data, not promises.",
          },
        },
      },
      {
        title: {
          ar: "تغذية راجعة تتحول لقرار (Feedback Becomes Decision)",
          en: "Feedback Becomes Decision",
        },
        paragraphs: {
          ar: [
            "التغذية الراجعة تغير الترتيب أو النطاق أو الهدف، وإلا كانت المراجعة عرضًا بلا أثر. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: reorder backlog.",
            "فحص الأفراد والتفاعلات والعمليات والأدوات لتحسين الجودة والفعالية في السبرنت التالي. حوّل الريتروسبكتيف (Retrospective) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: inspect way of working.",
          ],
          en: [
            "Feedback changes ordering, scope, or goal, otherwise Review is a show without effect. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: reorder backlog.",
            "Inspecting individuals, interactions, processes, and tools to improve quality and effectiveness next Sprint. Turn retrospective into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: inspect way of working.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Review Decisions and Retro Experiment\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Backlog Adaptation: \n- Retrospective: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Review Decisions and Retro Experiment",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: ريترو شكاوى بلا تجربة (Mistake: Retro Complaints Without Experiment)",
            en: "Mistake: Retro Complaints Without Experiment",
          },
          body: {
            ar: "كل ريترو ينتهي بتغيير صغير قابل للفحص.",
            en: "Every retro ends with small inspectable change.",
          },
        },
      },
      {
        title: {
          ar: "ريترو يحسن النظام (Retro Improves System)",
          en: "Retro Improves System",
        },
        paragraphs: {
          ar: [
            "تغيير صغير بفرضية ومالك وقياس وموعد مراجعة، بدل قائمة أمنيات طويلة. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: WIP limit trial.",
            "بلا أمان نفسي تتحول الجلسة لمجاملات؛ الميسر يحمي الصراحة ويفصل الشخص عن النظام. حوّل الأمان في الريترو (Retro Safety) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: blameless retro.",
          ],
          en: [
            "Small change with hypothesis, owner, measure, and review date instead of long wish list. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: WIP limit trial.",
            "Without safety the session becomes politeness; facilitator protects candor and separates person from system. Turn retro safety into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: blameless retro.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Sprint Review', 'Stakeholders', 'Backlog Adaptation', 'Retrospective', 'Improvement Experiment', 'Retro Safety']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Sprint Review - attach evidence\n[ ] Stakeholders - attach evidence\n[ ] Backlog Adaptation - attach evidence\n[ ] Retrospective - attach evidence\n[ ] Improvement Experiment - attach evidence\n[ ] Retro Safety - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: إلغاء الريترو لضيق الوقت (Mistake: Cancelling Retro for Time)",
            en: "Mistake: Cancelling Retro for Time",
          },
          body: {
            ar: "إلغاء التحسين يجعل ضيق الوقت دائمًا.",
            en: "Cancelling improvement makes time pressure permanent.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراجعة شرائح (Mistake: Slide Review)",
          en: "Mistake: Slide Review",
        },
        body: {
          ar: "اعرض برمجية عاملة وبيانات استخدام لا وعودًا.",
          en: "Show working software and usage data, not promises.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ريترو شكاوى بلا تجربة (Mistake: Retro Complaints Without Experiment)",
          en: "Mistake: Retro Complaints Without Experiment",
        },
        body: {
          ar: "كل ريترو ينتهي بتغيير صغير قابل للفحص.",
          en: "Every retro ends with small inspectable change.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: إلغاء الريترو لضيق الوقت (Mistake: Cancelling Retro for Time)",
          en: "Mistake: Cancelling Retro for Time",
        },
        body: {
          ar: "إلغاء التحسين يجعل ضيق الوقت دائمًا.",
          en: "Cancelling improvement makes time pressure permanent.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أجندة مراجعة (Exercise: Review Agenda)",
          en: "Exercise: Review Agenda",
        },
        prompt: {
          ar: "صمم مراجعة 60 دقيقة بزيادة وبيانات وقرارات قائمة.",
          en: "Design 60-minute Review with increment, data, backlog decisions.",
        },
        requirements: {
          ar: ["أصحاب مصلحة محددون.", "قرارات مخرجة."],
          en: ["Named stakeholders.", "Decision outputs."],
        },
        hint: {
          ar: "ابدأ بهدف المنتج.",
          en: "Start with Product Goal.",
        },
        solution: {
          language: "markdown",
          code: "# Sprint Review\nGoal and outcome data (10m)\nHands-on increment (25m)\nFeedback and risks (15m)\nBacklog decisions (10m)",
          explanation: {
            ar: "المراجعة جلسة قرار.",
            en: "Review is a decision session.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تجربة ريترو (Exercise: Retro Experiment)",
          en: "Exercise: Retro Experiment",
        },
        prompt: {
          ar: "حوّل مشكلة مراجعات كود بطيئة إلى تجربة أسبوعين بقياس.",
          en: "Turn slow code review into two-week measured experiment.",
        },
        requirements: {
          ar: ["فرضية ومالك.", "قياس قبل وبعد."],
          en: ["Hypothesis and owner.", "Before/after measure."],
        },
        hint: {
          ar: "غيّر عاملًا واحدًا.",
          en: "Change one factor.",
        },
        solution: {
          language: "markdown",
          code: "# Experiment\nHypothesis: WIP limit 3 cuts review wait\nMeasure: median review hours\nReview: next retro",
          explanation: {
            ar: "التجربة الصغيرة تعلم بسرعة.",
            en: "Small experiment learns fast.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مراجعة السبرنت (Sprint Review): جلسة عمل لفحص نتيجة السبرنت مع أصحاب المصلحة وتكييف قائمة المنتج بناء على التعلم.",
      "أصحاب المصلحة (Stakeholders): من يتأثر بالمنتج أو يملك معرفة وقرارًا، حضورهم يقلل مفاجآت القبول المتأخرة.",
      "تكييف القائمة (Backlog Adaptation): التغذية الراجعة تغير الترتيب أو النطاق أو الهدف، وإلا كانت المراجعة عرضًا بلا أثر.",
      "الريتروسبكتيف (Retrospective): فحص الأفراد والتفاعلات والعمليات والأدوات لتحسين الجودة والفعالية في السبرنت التالي.",
      "تجربة تحسين (Improvement Experiment): تغيير صغير بفرضية ومالك وقياس وموعد مراجعة، بدل قائمة أمنيات طويلة.",
    ],
    takeawaysEn: [
      "Sprint Review: Working session inspecting Sprint outcome with stakeholders and adapting backlog from learning.",
      "Stakeholders: Those affected by product or holding knowledge and decisions; presence reduces late acceptance surprises.",
      "Backlog Adaptation: Feedback changes ordering, scope, or goal, otherwise Review is a show without effect.",
      "Retrospective: Inspecting individuals, interactions, processes, and tools to improve quality and effectiveness next Sprint.",
      "Improvement Experiment: Small change with hypothesis, owner, measure, and review date instead of long wish list.",
    ],
    glossary: [
      {
        term: "مراجعة السبرنت (Sprint Review)",
        definition: {
          ar: "جلسة عمل لفحص نتيجة السبرنت مع أصحاب المصلحة وتكييف قائمة المنتج بناء على التعلم.",
          en: "Working session inspecting Sprint outcome with stakeholders and adapting backlog from learning.",
        },
      },
      {
        term: "أصحاب المصلحة (Stakeholders)",
        definition: {
          ar: "من يتأثر بالمنتج أو يملك معرفة وقرارًا، حضورهم يقلل مفاجآت القبول المتأخرة.",
          en: "Those affected by product or holding knowledge and decisions; presence reduces late acceptance surprises.",
        },
      },
      {
        term: "تكييف القائمة (Backlog Adaptation)",
        definition: {
          ar: "التغذية الراجعة تغير الترتيب أو النطاق أو الهدف، وإلا كانت المراجعة عرضًا بلا أثر.",
          en: "Feedback changes ordering, scope, or goal, otherwise Review is a show without effect.",
        },
      },
      {
        term: "الريتروسبكتيف (Retrospective)",
        definition: {
          ar: "فحص الأفراد والتفاعلات والعمليات والأدوات لتحسين الجودة والفعالية في السبرنت التالي.",
          en: "Inspecting individuals, interactions, processes, and tools to improve quality and effectiveness next Sprint.",
        },
      },
      {
        term: "تجربة تحسين (Improvement Experiment)",
        definition: {
          ar: "تغيير صغير بفرضية ومالك وقياس وموعد مراجعة، بدل قائمة أمنيات طويلة.",
          en: "Small change with hypothesis, owner, measure, and review date instead of long wish list.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Retro experiment tracker\nexperiment = {'change':'WIP limit 3','owner':'team','measure':'review wait hours','before':26,'after':14}\nprint(experiment['change'], experiment['before'], '->', experiment['after'])",
    quiz: [
      {
        questionAr: "مراجعة بلا أصحاب مصلحة. المشكلة؟",
        questionEn: "Review without stakeholders. Problem?",
        optionsAr: [
          "أسرع دائمًا",
          "لا فحص قيمة خارجي ولا تكييف موثوق",
          "أفضل للتركيز",
          "لا مشكلة",
        ],
        optionsEn: [
          "Always faster",
          "No external value inspection or trustworthy adaptation",
          "Better focus",
          "No problem",
        ],
        answer: 1,
        explanationAr: "المراجعة تحتاج من يتأثر ويقرر.",
        explanationEn: "Review needs affected decision-makers.",
      },
      {
        questionAr: "تغذية راجعة مهمة لا تغير القائمة. الحكم؟",
        questionEn: "Important feedback does not change backlog. Verdict?",
        optionsAr: [
          "نجاح كامل",
          "ريترو ناجح",
          "المراجعة لم تكمل غرض التكييف",
          "هدف تحقق تلقائيًا",
        ],
        optionsEn: [
          "Full success",
          "Successful retro",
          "Review missed adaptation purpose",
          "Goal auto achieved",
        ],
        answer: 2,
        explanationAr: "التعلم بلا قرار ضائع.",
        explanationEn: "Learning without decision is lost.",
      },
      {
        questionAr: "ريترو أنتج إجراءات كثيرة بلا مالك. الإصلاح؟",
        questionEn: "Retro produced many ownerless actions. Fix?",
        optionsAr: [
          "اجتماع أطول",
          "لوم أكثر",
          "إلغاء ريترو",
          "تجربة أو اثنتان بمالك وقياس ومراجعة",
        ],
        optionsEn: [
          "Longer meeting",
          "More blame",
          "Cancel retro",
          "One or two experiments with owner, measure, review",
        ],
        answer: 3,
        explanationAr: "التركيز والملكية يصنعان تغييرًا.",
        explanationEn: "Focus and ownership create change.",
      },
      {
        questionAr: "عرض شرائح بدل زيادة. الخطر؟",
        questionEn: "Slides instead of increment. Risk?",
        optionsAr: [
          "إخفاء تكامل وجودة وتجربة حقيقية",
          "وضوح أكبر",
          "تعلم أسرع",
          "قبول مضمون",
        ],
        optionsEn: [
          "Hiding integration, quality, real experience",
          "Greater clarity",
          "Faster learning",
          "Guaranteed acceptance",
        ],
        answer: 0,
        explanationAr: "البرمجية العاملة دليل.",
        explanationEn: "Working software is evidence.",
      },
    ],
  },
  {
    slug: "kanban-flow-wip-limits",
    titleAr: "Kanban والتدفق وحدود العمل الجاري (Kanban, Flow, and WIP Limits)",
    titleEn: "Kanban, Flow, and WIP Limits",
    summaryAr:
      "Kanban يدير العمل بصريًا ويحد العمل الجاري ويقيس التدفق: زمن دورة وإنتاجية وعمر عمل، مع سياسات صريحة وسحب بدل دفع.",
    summaryEn:
      "Kanban manages work visually, limits work in progress, and measures flow: cycle time, throughput, and work age, with explicit policies and pull instead of push.",
    duration: "90 دقيقة",
    source: "https://kanbanguides.org/",
    prerequisitesAr: [
      "الدرس السابق: مراجعة السبرنت والريتروسبكتيف (Sprint Review and Retrospective).",
      "فهم لوحة العمل وWIP.",
    ],
    prerequisitesEn: [
      "Previous lesson: Sprint Review and Retrospective.",
      "Work board and WIP understanding.",
    ],
    objectivesAr: [
      "شرح تصور العمل (Visualize Work) في سياق منتج حقيقي.",
      "تطبيق سياسات صريحة (Explicit Policies) عند اتخاذ قرار فريق.",
      "تحليل حد العمل الجاري (WIP Limit) قبل الالتزام بنطاق أو تاريخ.",
      "تصميم نظام السحب (Pull System) باستخدام دليل قابل للفحص.",
      "تقييم زمن الدورة (Cycle Time) مع موازنة القيمة والمخاطر.",
    ],
    objectivesEn: [
      "Explain visualize work in a real product context.",
      "Apply explicit policies when making a team decision.",
      "Analyze wip limit before committing scope or date.",
      "Design pull system using inspectable evidence.",
      "Evaluate cycle time balancing value and risk.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: لوحة تظهر كل العمل والانتظار والتعثر، بما فيه العمل الخفي الذي يسرق السعة. مثال عملي: see all work. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "في العمل اليومي يظهر ذلك عندما قواعد دخول وخروج كل عمود مكتوبة ومتفق عليها، تقلل النزاع والانتظار الغامض. مثال عملي: ready means criteria. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: سقف عناصر في مرحلة أو نظام، يجبر على إنهاء ومساعدة العالق بدل بدء جديد. مثال عملي: Doing max 3. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: يبدأ العمل عند توفر سعة وإشارة طلب، لا بدفع مهام على فريق ممتلئ. مثال عملي: pull when slot free. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: Board showing all work, waiting, and blockage, including hidden work stealing capacity. Practical example: see all work. Its value appears when waiting, risk, or rework visibly falls.",
      "In daily work this appears when Written agreed entry and exit rules per column, reducing disputes and ambiguous waiting. Practical example: ready means criteria. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "The professional decision here rests on observable evidence, not taste: Cap on items in a stage or system, forcing finishing and helping blocked work instead of starting new. Practical example: Doing max 3. The real test is its effect on a decision or outcome, not activity around it.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Work starts when capacity and demand signal exist, not by pushing tasks onto a full team. Practical example: pull when slot free. If team behavior or user experience does not change, the concept has not entered the work yet.",
    ],
    sections: [
      {
        title: {
          ar: "تصور وسياسات صريحة (Visualize and Explicit Policies)",
          en: "Visualize and Explicit Policies",
        },
        paragraphs: {
          ar: [
            "لوحة تظهر كل العمل والانتظار والتعثر، بما فيه العمل الخفي الذي يسرق السعة. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: see all work.",
            "قواعد دخول وخروج كل عمود مكتوبة ومتفق عليها، تقلل النزاع والانتظار الغامض. حوّل سياسات صريحة (Explicit Policies) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: ready means criteria.",
          ],
          en: [
            "Board showing all work, waiting, and blockage, including hidden work stealing capacity. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: see all work.",
            "Written agreed entry and exit rules per column, reducing disputes and ambiguous waiting. Turn explicit policies into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: ready means criteria.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Little's Law: cycle time = WIP / throughput\nwip = 12\nthroughput_per_week = 3\nprint('cycle time weeks:', wip / throughput_per_week)\nprint('if WIP halves:', (wip/2) / throughput_per_week)",
          explanation: {
            ar: "يربط الازدحام بزمن الانتظار رقميًا.",
            en: "Links congestion to waiting time numerically.",
          },
          expectedOutput: "cycle time weeks: 4.0\nif WIP halves: 2.0",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: متى نبدأ عملًا جديدًا؟ (When to Start New Work?)",
            en: "Decision guide: When to Start New Work?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "عمود ممتلئ",
                "لا تسحب جديدًا؛ ساعد العالق",
                "الحد يكشف الاختناق",
              ],
              cellsEn: [
                "Column full",
                "Do not pull new; help blocked",
                "Limit reveals bottleneck",
              ],
            },
            {
              cellsAr: [
                "عمل عاجل حقيقي",
                "مسار عاجل محدود وصريح",
                "العاجل بلا حد يدمر التدفق",
              ],
              cellsEn: [
                "True urgent work",
                "Limited explicit expedite lane",
                "Unlimited expedite destroys flow",
              ],
            },
            {
              cellsAr: [
                "زمن دورة يتدهور",
                "افحص WIP والعمر والانتظار",
                "السبب غالبًا ازدحام",
              ],
              cellsEn: [
                "Cycle time worsening",
                "Inspect WIP, age, waiting",
                "Cause often congestion",
              ],
            },
            {
              cellsAr: [
                "سياسة غامضة",
                "اكتب دخول وخروج العمود",
                "الوضوح يقلل إعادة العمل",
              ],
              cellsEn: [
                "Ambiguous policy",
                "Write column entry/exit",
                "Clarity reduces rework",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: لوحة بلا حدود (Mistake: Board Without Limits)",
            en: "Mistake: Board Without Limits",
          },
          body: {
            ar: "التصور وحده لا يغير التدفق؛ الحدود تصنع السحب.",
            en: "Visualization alone does not change flow; limits create pull.",
          },
        },
      },
      {
        title: {
          ar: "حدود WIP وسحب (WIP Limits and Pull)",
          en: "WIP Limits and Pull",
        },
        paragraphs: {
          ar: [
            "سقف عناصر في مرحلة أو نظام، يجبر على إنهاء ومساعدة العالق بدل بدء جديد. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: Doing max 3.",
            "يبدأ العمل عند توفر سعة وإشارة طلب، لا بدفع مهام على فريق ممتلئ. حوّل نظام السحب (Pull System) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: pull when slot free.",
          ],
          en: [
            "Cap on items in a stage or system, forcing finishing and helping blocked work instead of starting new. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: Doing max 3.",
            "Work starts when capacity and demand signal exist, not by pushing tasks onto a full team. Turn pull system into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: pull when slot free.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Kanban Board Policies\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- WIP Limit: \n- Pull System: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Kanban Board Policies",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: حدود عالية جدًا (Mistake: Limits Too High)",
            en: "Mistake: Limits Too High",
          },
          body: {
            ar: "حد لا يُلمس أبدًا زخرفة لا نظام.",
            en: "A limit never touched is decoration, not system.",
          },
        },
      },
      {
        title: {
          ar: "مقاييس تدفق (Flow Metrics)",
          en: "Flow Metrics",
        },
        paragraphs: {
          ar: [
            "الزمن من بدء عنصر إلى إنهائه، توزيعه أهم من متوسطه للتنبؤ الصادق. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: 85th percentile 6d.",
            "متوسط WIP يساوي الإنتاجية مضروبة في زمن الدورة، في نظام مستقر تقريبًا. حوّل قانون ليتل (Little Law) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: WIP = TH x CT.",
          ],
          en: [
            "Time from starting an item to finishing it; distribution matters more than average for honest forecasting. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: 85th percentile 6d.",
            "Average WIP equals throughput times cycle time in a roughly stable system. Turn little law into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: WIP = TH x CT.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Visualize Work', 'Explicit Policies', 'WIP Limit', 'Pull System', 'Cycle Time', 'Little Law']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Visualize Work - attach evidence\n[ ] Explicit Policies - attach evidence\n[ ] WIP Limit - attach evidence\n[ ] Pull System - attach evidence\n[ ] Cycle Time - attach evidence\n[ ] Little Law - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: متوسط زمن دورة فقط (Mistake: Average Cycle Time Only)",
            en: "Mistake: Average Cycle Time Only",
          },
          body: {
            ar: "المتوسط يخفي ذيلًا طويلًا يهم العميل.",
            en: "Average hides long tail customers feel.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوحة بلا حدود (Mistake: Board Without Limits)",
          en: "Mistake: Board Without Limits",
        },
        body: {
          ar: "التصور وحده لا يغير التدفق؛ الحدود تصنع السحب.",
          en: "Visualization alone does not change flow; limits create pull.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حدود عالية جدًا (Mistake: Limits Too High)",
          en: "Mistake: Limits Too High",
        },
        body: {
          ar: "حد لا يُلمس أبدًا زخرفة لا نظام.",
          en: "A limit never touched is decoration, not system.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: متوسط زمن دورة فقط (Mistake: Average Cycle Time Only)",
          en: "Mistake: Average Cycle Time Only",
        },
        body: {
          ar: "المتوسط يخفي ذيلًا طويلًا يهم العميل.",
          en: "Average hides long tail customers feel.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم لوحة (Exercise: Design Board)",
          en: "Exercise: Design Board",
        },
        prompt: {
          ar: "صمم لوحة دعم بسياسات وحدود WIP ومسار عاجل.",
          en: "Design support board with policies, WIP limits, expedite lane.",
        },
        requirements: {
          ar: ["سياسة لكل عمود.", "حد عاجل واحد."],
          en: ["Policy per column.", "Expedite limit one."],
        },
        hint: {
          ar: "ابدأ من الطلب إلى القيمة.",
          en: "Start demand to value.",
        },
        solution: {
          language: "markdown",
          code: "# Board\nReady(5) -> Doing(3) -> Review(2) -> Done\nExpedite max 1\nExit Doing: tests pass + notes",
          explanation: {
            ar: "السياسات تجعل اللوحة نظامًا.",
            en: "Policies make board a system.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قانون ليتل (Exercise: Little Law)",
          en: "Exercise: Little Law",
        },
        prompt: {
          ar: "إذا WIP=12 والإنتاجية 3 أسبوعيًا فما زمن الدورة؟ وماذا لو خفض WIP؟",
          en: "If WIP=12 and throughput 3/week, cycle time? What if WIP drops?",
        },
        requirements: {
          ar: ["حساب وتفسير.", "افتراض استقرار."],
          en: ["Calculation and interpretation.", "Stability assumption."],
        },
        hint: {
          ar: "CT = WIP / TH.",
          en: "CT = WIP / TH.",
        },
        solution: {
          language: "python",
          code: "for wip in [12,9,6]:\n    print('WIP',wip,'cycle weeks',wip/3)",
          explanation: {
            ar: "خفض WIP يقصر الزمن غالبًا.",
            en: "Lower WIP usually shortens time.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تصور العمل (Visualize Work): لوحة تظهر كل العمل والانتظار والتعثر، بما فيه العمل الخفي الذي يسرق السعة.",
      "سياسات صريحة (Explicit Policies): قواعد دخول وخروج كل عمود مكتوبة ومتفق عليها، تقلل النزاع والانتظار الغامض.",
      "حد العمل الجاري (WIP Limit): سقف عناصر في مرحلة أو نظام، يجبر على إنهاء ومساعدة العالق بدل بدء جديد.",
      "نظام السحب (Pull System): يبدأ العمل عند توفر سعة وإشارة طلب، لا بدفع مهام على فريق ممتلئ.",
      "زمن الدورة (Cycle Time): الزمن من بدء عنصر إلى إنهائه، توزيعه أهم من متوسطه للتنبؤ الصادق.",
    ],
    takeawaysEn: [
      "Visualize Work: Board showing all work, waiting, and blockage, including hidden work stealing capacity.",
      "Explicit Policies: Written agreed entry and exit rules per column, reducing disputes and ambiguous waiting.",
      "WIP Limit: Cap on items in a stage or system, forcing finishing and helping blocked work instead of starting new.",
      "Pull System: Work starts when capacity and demand signal exist, not by pushing tasks onto a full team.",
      "Cycle Time: Time from starting an item to finishing it; distribution matters more than average for honest forecasting.",
    ],
    glossary: [
      {
        term: "تصور العمل (Visualize Work)",
        definition: {
          ar: "لوحة تظهر كل العمل والانتظار والتعثر، بما فيه العمل الخفي الذي يسرق السعة.",
          en: "Board showing all work, waiting, and blockage, including hidden work stealing capacity.",
        },
      },
      {
        term: "سياسات صريحة (Explicit Policies)",
        definition: {
          ar: "قواعد دخول وخروج كل عمود مكتوبة ومتفق عليها، تقلل النزاع والانتظار الغامض.",
          en: "Written agreed entry and exit rules per column, reducing disputes and ambiguous waiting.",
        },
      },
      {
        term: "حد العمل الجاري (WIP Limit)",
        definition: {
          ar: "سقف عناصر في مرحلة أو نظام، يجبر على إنهاء ومساعدة العالق بدل بدء جديد.",
          en: "Cap on items in a stage or system, forcing finishing and helping blocked work instead of starting new.",
        },
      },
      {
        term: "نظام السحب (Pull System)",
        definition: {
          ar: "يبدأ العمل عند توفر سعة وإشارة طلب، لا بدفع مهام على فريق ممتلئ.",
          en: "Work starts when capacity and demand signal exist, not by pushing tasks onto a full team.",
        },
      },
      {
        term: "زمن الدورة (Cycle Time)",
        definition: {
          ar: "الزمن من بدء عنصر إلى إنهائه، توزيعه أهم من متوسطه للتنبؤ الصادق.",
          en: "Time from starting an item to finishing it; distribution matters more than average for honest forecasting.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Little's Law: cycle time = WIP / throughput\nwip = 12\nthroughput_per_week = 3\nprint('cycle time weeks:', wip / throughput_per_week)\nprint('if WIP halves:', (wip/2) / throughput_per_week)",
    quiz: [
      {
        questionAr: "عمود Doing ممتلئ وعضو حر. الأفضل؟",
        questionEn: "Doing full, member free. Best?",
        optionsAr: [
          "بدء عنصر جديد",
          "تجاهل الحد",
          "مساعدة إنهاء أو فك تعثر بدل بدء جديد",
          "إخفاء عنصر",
        ],
        optionsEn: [
          "Start new item",
          "Ignore limit",
          "Help finish or unblock instead of starting new",
          "Hide item",
        ],
        answer: 2,
        explanationAr: "السحب يحترم الحد.",
        explanationEn: "Pull respects limit.",
      },
      {
        questionAr: "WIP ارتفع والإنتاجية ثابتة. زمن الدورة؟",
        questionEn: "WIP rises, throughput constant. Cycle time?",
        optionsAr: ["ينخفض", "ثابت دائمًا", "يختفي", "يرتفع بحسب قانون ليتل"],
        optionsEn: [
          "Falls",
          "Always constant",
          "Disappears",
          "Rises by Little Law",
        ],
        answer: 3,
        explanationAr: "ازدحام أكثر يعني انتظارًا أطول.",
        explanationEn: "More congestion means longer waiting.",
      },
      {
        questionAr: "مسار عاجل بلا حد. الخطر؟",
        questionEn: "Expedite lane without limit. Risk?",
        optionsAr: [
          "كل شيء عاجل فينهار التدفق",
          "سرعة دائمة",
          "جودة أعلى",
          "لا خطر",
        ],
        optionsEn: [
          "Everything urgent, flow collapses",
          "Permanent speed",
          "Higher quality",
          "No risk",
        ],
        answer: 0,
        explanationAr: "العاجل يحتاج ندرة.",
        explanationEn: "Expedite needs scarcity.",
      },
      {
        questionAr: "سياسة صريحة جيدة؟",
        questionEn: "Good explicit policy?",
        optionsAr: [
          "اعمل بجد",
          "لا يدخل Review إلا باختبارات ناجحة وملاحظات",
          "كن سريعًا",
          "اسأل المدير دائمًا",
        ],
        optionsEn: [
          "Work hard",
          "Enters Review only with passing tests and notes",
          "Be fast",
          "Always ask manager",
        ],
        answer: 1,
        explanationAr: "قاعدة قابلة للفحص.",
        explanationEn: "Inspectable rule.",
      },
    ],
  },
  {
    slug: "xp-engineering-practices-quality",
    titleAr:
      "ممارسات XP والجودة الهندسية (XP Engineering Practices and Quality)",
    titleEn: "XP Engineering Practices and Quality",
    summaryAr:
      "Agile بلا هندسة قوية يصبح وعودًا سريعة وديونًا أسرع: تطوير مدفوع بالاختبار، تكامل مستمر، إعادة هيكلة، برمجة ثنائية، وملكية جماعية.",
    summaryEn:
      "Agile without strong engineering becomes fast promises and faster debt: test-driven development, continuous integration, refactoring, pair programming, and collective ownership.",
    duration: "95 دقيقة",
    source: "https://martinfowler.com/bliki/ExtremeProgramming.html",
    prerequisitesAr: [
      "الدرس السابق: Kanban والتدفق وحدود العمل الجاري (Kanban, Flow, and WIP Limits).",
      "أساسيات برمجة واختبار وGit.",
    ],
    prerequisitesEn: [
      "Previous lesson: Kanban, Flow, and WIP Limits.",
      "Programming, testing, and Git basics.",
    ],
    objectivesAr: [
      "شرح التطوير المدفوع بالاختبار (Test-Driven Development) عند اتخاذ قرار فريق.",
      "تطبيق التكامل المستمر (Continuous Integration) قبل الالتزام بنطاق أو تاريخ.",
      "تحليل إعادة الهيكلة (Refactoring) باستخدام دليل قابل للفحص.",
      "تصميم البرمجة الثنائية (Pair Programming) مع موازنة القيمة والمخاطر.",
      "تقييم الملكية الجماعية (Collective Code Ownership) في سياق منتج حقيقي.",
    ],
    objectivesEn: [
      "Explain test-driven development when making a team decision.",
      "Apply continuous integration before committing scope or date.",
      "Analyze refactoring using inspectable evidence.",
      "Design pair programming balancing value and risk.",
      "Evaluate collective code ownership in a real product context.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: نكتب اختبارًا فاشلًا ثم أقل كود ينجحه ثم نحسن التصميم، فيقود السلوك المطلوب البناء. مثال عملي: red-green-refactor. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "في العمل اليومي يظهر ذلك عندما دمج متكرر لخط رئيسي مع بناء واختبار آلي، يكشف التعارض مبكرًا ويصغر الدفعات. مثال عملي: CI on every push. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: تحسين بنية الكود دون تغيير سلوكه الخارجي، مدعومًا باختبارات، لدفع فائدة الدين. مثال عملي: extract function. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: مطوران على مشكلة واحدة يتبادلان القيادة والملاحظة، مفيدة للتعقيد ونقل المعرفة. مثال عملي: driver/navigator. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: Write a failing test, then minimal code to pass, then improve design, so required behavior drives building. Practical example: red-green-refactor. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "In daily work this appears when Frequent integration to mainline with automated build and tests, exposing conflict early and shrinking batches. Practical example: CI on every push. The real test is its effect on a decision or outcome, not activity around it.",
      "The professional decision here rests on observable evidence, not taste: Improving code structure without changing external behavior, backed by tests, to pay debt interest. Practical example: extract function. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Two developers on one problem swapping driver and navigator, useful for complexity and knowledge sharing. Practical example: driver/navigator. Its value appears when waiting, risk, or rework visibly falls.",
    ],
    sections: [
      {
        title: {
          ar: "جودة مدمجة لا لاحقة (Built-In Quality)",
          en: "Built-In Quality",
        },
        paragraphs: {
          ar: [
            "نكتب اختبارًا فاشلًا ثم أقل كود ينجحه ثم نحسن التصميم، فيقود السلوك المطلوب البناء. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: red-green-refactor.",
            "دمج متكرر لخط رئيسي مع بناء واختبار آلي، يكشف التعارض مبكرًا ويصغر الدفعات. حوّل التكامل المستمر (Continuous Integration) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: CI on every push.",
          ],
          en: [
            "Write a failing test, then minimal code to pass, then improve design, so required behavior drives building. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: red-green-refactor.",
            "Frequent integration to mainline with automated build and tests, exposing conflict early and shrinking batches. Turn continuous integration into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: CI on every push.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Red-green-refactor in miniature\ndef total_with_discount(total):\n    return total * 0.9 if total >= 100 else total\nassert total_with_discount(50) == 50\nassert total_with_discount(100) == 90\nprint('all tests pass')",
          explanation: {
            ar: "مثال صغير لسلوك يقوده اختبار.",
            en: "Small example of test-driven behavior.",
          },
          expectedOutput: "all tests pass",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: أي ممارسة نبدأ بها؟ (Which Practice First?)",
            en: "Decision guide: Which Practice First?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "أخطاء انحدار متكررة",
                "اختبارات آلية وCI أولًا",
                "التغذية السريعة تمنع التكرار",
              ],
              cellsEn: [
                "Repeated regression bugs",
                "Automated tests and CI first",
                "Fast feedback prevents recurrence",
              ],
            },
            {
              cellsAr: [
                "كود مخيف لا يلمس",
                "اختبارات توصيف ثم إعادة هيكلة صغيرة",
                "الأمان قبل الجرأة",
              ],
              cellsEn: [
                "Scary untouchable code",
                "Characterization tests then small refactoring",
                "Safety before bravery",
              ],
            },
            {
              cellsAr: [
                "معرفة عند شخص واحد",
                "ثنائية وتناوب ومراجعة",
                "خطر رحيل وازدحام",
              ],
              cellsEn: [
                "Knowledge in one person",
                "Pairing, rotation, review",
                "Departure and bottleneck risk",
              ],
            },
            {
              cellsAr: [
                "تصميم مستقبلي معقد",
                "بسّط لحاجة اليوم القابلة للاختبار",
                "المستقبل المتخيل مكلف",
              ],
              cellsEn: [
                "Complex future design",
                "Simplify to today testable need",
                "Imagined future is costly",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: اختبارات بعد الكود دائمًا (Mistake: Tests Always After Code)",
            en: "Mistake: Tests Always After Code",
          },
          body: {
            ar: "الاختبار اللاحق قد يبرر التنفيذ بدل قيادة السلوك.",
            en: "Later tests may justify implementation instead of driving behavior.",
          },
        },
      },
      {
        title: {
          ar: "تغذية راجعة سريعة (Fast Feedback)",
          en: "Fast Feedback",
        },
        paragraphs: {
          ar: [
            "تحسين بنية الكود دون تغيير سلوكه الخارجي، مدعومًا باختبارات، لدفع فائدة الدين. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: extract function.",
            "مطوران على مشكلة واحدة يتبادلان القيادة والملاحظة، مفيدة للتعقيد ونقل المعرفة. حوّل البرمجة الثنائية (Pair Programming) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: driver/navigator.",
          ],
          en: [
            "Improving code structure without changing external behavior, backed by tests, to pay debt interest. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: extract function.",
            "Two developers on one problem swapping driver and navigator, useful for complexity and knowledge sharing. Turn pair programming into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: driver/navigator.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Engineering Quality Agreement\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Refactoring: \n- Pair Programming: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Engineering Quality Agreement",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: فرع طويل باسم CI (Mistake: Long Branch Called CI)",
            en: "Mistake: Long Branch Called CI",
          },
          body: {
            ar: "التكامل النادر ليس مستمرًا مهما كانت الأداة.",
            en: "Infrequent integration is not continuous whatever the tool.",
          },
        },
      },
      {
        title: {
          ar: "ملكية جماعية (Collective Ownership)",
          en: "Collective Ownership",
        },
        paragraphs: {
          ar: [
            "أي عضو يستطيع تحسين أي جزء بمسؤولية ومراجعة، فلا توجد جزر معرفة خطيرة. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: no code silos.",
            "أبسط تصميم يجتاز الاختبارات ويعبر عن النية دون تكرار، بلا تجريدات مستقبلية وهمية. حوّل بساطة التصميم (Simple Design) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: YAGNI.",
          ],
          en: [
            "Any member can improve any part responsibly with review, avoiding dangerous knowledge islands. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: no code silos.",
            "Simplest design passing tests, expressing intent without duplication, no imaginary future abstractions. Turn simple design into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: YAGNI.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Test-Driven Development', 'Continuous Integration', 'Refactoring', 'Pair Programming', 'Collective Code Ownership', 'Simple Design']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Test-Driven Development - attach evidence\n[ ] Continuous Integration - attach evidence\n[ ] Refactoring - attach evidence\n[ ] Pair Programming - attach evidence\n[ ] Collective Code Ownership - attach evidence\n[ ] Simple Design - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: إعادة كتابة شاملة (Mistake: Big Rewrite)",
            en: "Mistake: Big Rewrite",
          },
          body: {
            ar: "إعادة الكتابة تخاطر بفقدان سلوك خفي وقيمة حالية.",
            en: "Rewrites risk losing hidden behavior and current value.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبارات بعد الكود دائمًا (Mistake: Tests Always After Code)",
          en: "Mistake: Tests Always After Code",
        },
        body: {
          ar: "الاختبار اللاحق قد يبرر التنفيذ بدل قيادة السلوك.",
          en: "Later tests may justify implementation instead of driving behavior.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فرع طويل باسم CI (Mistake: Long Branch Called CI)",
          en: "Mistake: Long Branch Called CI",
        },
        body: {
          ar: "التكامل النادر ليس مستمرًا مهما كانت الأداة.",
          en: "Infrequent integration is not continuous whatever the tool.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: إعادة كتابة شاملة (Mistake: Big Rewrite)",
          en: "Mistake: Big Rewrite",
        },
        body: {
          ar: "إعادة الكتابة تخاطر بفقدان سلوك خفي وقيمة حالية.",
          en: "Rewrites risk losing hidden behavior and current value.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دورة TDD (Exercise: TDD Cycle)",
          en: "Exercise: TDD Cycle",
        },
        prompt: {
          ar: "اكتب اختبارًا وكودًا لقاعدة خصم ثم أعد هيكلة بأمان.",
          en: "Write test and code for discount rule, then refactor safely.",
        },
        requirements: {
          ar: ["اختبار فاشل أولًا.", "حالات حدود."],
          en: ["Failing test first.", "Boundary cases."],
        },
        hint: {
          ar: "ابدأ بأبسط حالة.",
          en: "Start simplest case.",
        },
        solution: {
          language: "python",
          code: "def discount(total):\n    return 0.1 if total >= 100 else 0\nassert discount(99)==0\nassert discount(100)==0.1\nprint('tests pass')",
          explanation: {
            ar: "الاختبار يقود السلوك.",
            en: "Test drives behavior.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خط CI (Exercise: CI Pipeline)",
          en: "Exercise: CI Pipeline",
        },
        prompt: {
          ar: "صمم خط CI ببناء واختبار وتحليل ونشر تجريبي وحد زمني.",
          en: "Design CI pipeline with build, test, analysis, staging deploy, time budget.",
        },
        requirements: {
          ar: ["تغذية أقل من 10 دقائق.", "فشل واضح ومالك إصلاح."],
          en: ["Feedback under 10 minutes.", "Clear failure and fix owner."],
        },
        hint: {
          ar: "الأسرع أولًا.",
          en: "Fastest checks first.",
        },
        solution: {
          language: "yaml",
          code: "name: ci\njobs:\n  test:\n    steps: [checkout, install, unit-tests, lint, build]",
          explanation: {
            ar: "CI سريع يغير السلوك.",
            en: "Fast CI changes behavior.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التطوير المدفوع بالاختبار (Test-Driven Development): نكتب اختبارًا فاشلًا ثم أقل كود ينجحه ثم نحسن التصميم، فيقود السلوك المطلوب البناء.",
      "التكامل المستمر (Continuous Integration): دمج متكرر لخط رئيسي مع بناء واختبار آلي، يكشف التعارض مبكرًا ويصغر الدفعات.",
      "إعادة الهيكلة (Refactoring): تحسين بنية الكود دون تغيير سلوكه الخارجي، مدعومًا باختبارات، لدفع فائدة الدين.",
      "البرمجة الثنائية (Pair Programming): مطوران على مشكلة واحدة يتبادلان القيادة والملاحظة، مفيدة للتعقيد ونقل المعرفة.",
      "الملكية الجماعية (Collective Code Ownership): أي عضو يستطيع تحسين أي جزء بمسؤولية ومراجعة، فلا توجد جزر معرفة خطيرة.",
    ],
    takeawaysEn: [
      "Test-Driven Development: Write a failing test, then minimal code to pass, then improve design, so required behavior drives building.",
      "Continuous Integration: Frequent integration to mainline with automated build and tests, exposing conflict early and shrinking batches.",
      "Refactoring: Improving code structure without changing external behavior, backed by tests, to pay debt interest.",
      "Pair Programming: Two developers on one problem swapping driver and navigator, useful for complexity and knowledge sharing.",
      "Collective Code Ownership: Any member can improve any part responsibly with review, avoiding dangerous knowledge islands.",
    ],
    glossary: [
      {
        term: "التطوير المدفوع بالاختبار (Test-Driven Development)",
        definition: {
          ar: "نكتب اختبارًا فاشلًا ثم أقل كود ينجحه ثم نحسن التصميم، فيقود السلوك المطلوب البناء.",
          en: "Write a failing test, then minimal code to pass, then improve design, so required behavior drives building.",
        },
      },
      {
        term: "التكامل المستمر (Continuous Integration)",
        definition: {
          ar: "دمج متكرر لخط رئيسي مع بناء واختبار آلي، يكشف التعارض مبكرًا ويصغر الدفعات.",
          en: "Frequent integration to mainline with automated build and tests, exposing conflict early and shrinking batches.",
        },
      },
      {
        term: "إعادة الهيكلة (Refactoring)",
        definition: {
          ar: "تحسين بنية الكود دون تغيير سلوكه الخارجي، مدعومًا باختبارات، لدفع فائدة الدين.",
          en: "Improving code structure without changing external behavior, backed by tests, to pay debt interest.",
        },
      },
      {
        term: "البرمجة الثنائية (Pair Programming)",
        definition: {
          ar: "مطوران على مشكلة واحدة يتبادلان القيادة والملاحظة، مفيدة للتعقيد ونقل المعرفة.",
          en: "Two developers on one problem swapping driver and navigator, useful for complexity and knowledge sharing.",
        },
      },
      {
        term: "الملكية الجماعية (Collective Code Ownership)",
        definition: {
          ar: "أي عضو يستطيع تحسين أي جزء بمسؤولية ومراجعة، فلا توجد جزر معرفة خطيرة.",
          en: "Any member can improve any part responsibly with review, avoiding dangerous knowledge islands.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Red-green-refactor in miniature\ndef total_with_discount(total):\n    return total * 0.9 if total >= 100 else total\nassert total_with_discount(50) == 50\nassert total_with_discount(100) == 90\nprint('all tests pass')",
    quiz: [
      {
        questionAr: "أخطاء تعود بعد كل إصلاح. أول استثمار؟",
        questionEn: "Bugs return after every fix. First investment?",
        optionsAr: [
          "اجتماعات أكثر",
          "إعادة كتابة فورية",
          "منع التغيير",
          "اختبارات انحدار آلية في CI",
        ],
        optionsEn: [
          "More meetings",
          "Immediate rewrite",
          "Ban change",
          "Automated regression tests in CI",
        ],
        answer: 3,
        explanationAr: "التغذية الآلية تحرس السلوك.",
        explanationEn: "Automated feedback guards behavior.",
      },
      {
        questionAr: "فرع يعيش شهرًا ثم يدمج. هل هذا CI؟",
        questionEn: "Branch lives a month then merges. Is this CI?",
        optionsAr: [
          "لا، التكامل ليس مستمرًا",
          "نعم لو الأداة حديثة",
          "نعم لو الاختبار نجح",
          "نعم لو الفريق صغير",
        ],
        optionsEn: [
          "No, integration is not continuous",
          "Yes if tool modern",
          "Yes if tests pass",
          "Yes if team small",
        ],
        answer: 0,
        explanationAr: "التكرار جوهر CI.",
        explanationEn: "Frequency is CI essence.",
      },
      {
        questionAr: "كود معقد بلا اختبارات. بداية آمنة؟",
        questionEn: "Complex code without tests. Safe start?",
        optionsAr: [
          "إعادة هيكلة جذرية",
          "اختبارات توصيف للسلوك الحالي ثم تغييرات صغيرة",
          "حذف الكود",
          "تجاهله للأبد",
        ],
        optionsEn: [
          "Radical refactoring",
          "Characterization tests of current behavior then small changes",
          "Delete code",
          "Ignore forever",
        ],
        answer: 1,
        explanationAr: "الأمان قبل التحسين.",
        explanationEn: "Safety before improvement.",
      },
      {
        questionAr: "برمجة ثنائية أنفع متى؟",
        questionEn: "Pair programming most useful when?",
        optionsAr: [
          "كل مهمة تافهة دائمًا",
          "لمراقبة الأفراد",
          "تعقيد عالٍ أو معرفة تحتاج انتشارًا",
          "لإلغاء المراجعة",
        ],
        optionsEn: [
          "Every trivial task always",
          "To monitor individuals",
          "High complexity or knowledge needing spread",
          "To abolish review",
        ],
        answer: 2,
        explanationAr: "الثنائية استثمار سياقي.",
        explanationEn: "Pairing is contextual investment.",
      },
    ],
  },
];
