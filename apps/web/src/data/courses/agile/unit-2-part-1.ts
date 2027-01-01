import type { CourseLesson } from "@/data/course-types";

export const agileUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "scrum-framework-sprint-cycle",
    titleAr: "إطار Scrum ودورة السبرنت (Scrum Framework and Sprint Cycle)",
    titleEn: "Scrum Framework and Sprint Cycle",
    summaryAr:
      "Scrum إطار خفيف لتوليد القيمة عبر حلول تكيفية: مسؤوليات وأحداث وartefacts والتزامات، وسبرنت ثابت الإيقاع يحول عدم اليقين إلى زيادة قابلة للفحص وتعلم دوري.",
    summaryEn:
      "Scrum is a lightweight framework for generating value through adaptive solutions: accountabilities, events, artifacts, and commitments, with a fixed-cadence Sprint turning uncertainty into an inspectable increment and periodic learning.",
    duration: "90 دقيقة",
    source: "https://scrumguides.org/scrum-guide.html",
    prerequisitesAr: [
      "الدرس السابق: أدوار الفريق وصحته (Agile Team Roles and Health).",
      "أدوار الفريق وقائمة المنتج.",
    ],
    prerequisitesEn: [
      "Previous lesson: Agile Team Roles and Health.",
      "Team roles and product backlog.",
    ],
    objectivesAr: [
      "شرح التجريبية (Empiricism) عند اتخاذ قرار فريق.",
      "تطبيق السبرنت (Sprint) قبل الالتزام بنطاق أو تاريخ.",
      "تحليل هدف المنتج (Product Goal) باستخدام دليل قابل للفحص.",
      "تصميم قائمة السبرنت (Sprint Backlog) مع موازنة القيمة والمخاطر.",
      "تقييم الزيادة (Increment) في سياق منتج حقيقي.",
    ],
    objectivesEn: [
      "Explain empiricism when making a team decision.",
      "Apply sprint before committing scope or date.",
      "Analyze product goal using inspectable evidence.",
      "Design sprint backlog balancing value and risk.",
      "Evaluate increment in a real product context.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: المعرفة تأتي من التجربة واتخاذ القرار بناء على الملاحظة، عبر شفافية وفحص وتكيّف. مثال عملي: inspect and adapt. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "في العمل اليومي يظهر ذلك عندما حاوية زمنية ثابتة شهر أو أقل تنتج زيادة قيمة وتحدّ المخاطر وتخلق إيقاع تعلم. مثال عملي: 2-week sprint. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: هدف مستقبلي طويل يصف حالة المنتج المرغوبة ويوجه ترتيب القائمة وقياس التقدم. مثال عملي: clinics self-onboard. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: هدف السبرنت والعناصر المختارة وخطة تسليمها، يملكها المطورون وتتحدث أثناء العمل. مثال عملي: goal + items + plan. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: Knowledge comes from experience and decisions from observation, through transparency, inspection, and adaptation. Practical example: inspect and adapt. Its value appears when waiting, risk, or rework visibly falls.",
      "In daily work this appears when A fixed timebox of a month or less producing a valuable increment, limiting risk and creating learning rhythm. Practical example: 2-week sprint. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "The professional decision here rests on observable evidence, not taste: A long-term future objective describing desired product state, guiding backlog order and progress. Practical example: clinics self-onboard. The real test is its effect on a decision or outcome, not activity around it.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Sprint Goal, selected items, and delivery plan, owned by Developers and updated during work. Practical example: goal + items + plan. If team behavior or user experience does not change, the concept has not entered the work yet.",
    ],
    sections: [
      {
        title: {
          ar: "قلب Scrum التجريبي (Empirical Heart of Scrum)",
          en: "Empirical Heart of Scrum",
        },
        paragraphs: {
          ar: [
            "المعرفة تأتي من التجربة واتخاذ القرار بناء على الملاحظة، عبر شفافية وفحص وتكيّف. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: inspect and adapt.",
            "حاوية زمنية ثابتة شهر أو أقل تنتج زيادة قيمة وتحدّ المخاطر وتخلق إيقاع تعلم. حوّل السبرنت (Sprint) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: 2-week sprint.",
          ],
          en: [
            "Knowledge comes from experience and decisions from observation, through transparency, inspection, and adaptation. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: inspect and adapt.",
            "A fixed timebox of a month or less producing a valuable increment, limiting risk and creating learning rhythm. Turn sprint into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: 2-week sprint.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Sprint commitments\nartifacts = {'Product Backlog':'Product Goal','Sprint Backlog':'Sprint Goal','Increment':'Definition of Done'}\nfor artifact, commitment in artifacts.items():\n    print(artifact, '->', commitment)",
          explanation: {
            ar: "لكل artefact التزام يجعله قابلًا للفحص.",
            en: "Each artifact has a commitment making it inspectable.",
          },
          expectedOutput: "Product Backlog -> Product Goal\nSprint Backlog -> Sprint Goal\nIncrement -> Definition of Done",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: هل نستخدم Scrum كما هو؟ (Use Scrum as Designed?)",
            en: "Decision guide: Use Scrum as Designed?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "عمل معقد ومتغير",
                "Scrum بسبرنتات قصيرة",
                "التعلم الدوري يقلل المخاطر",
              ],
              cellsEn: [
                "Complex changing work",
                "Scrum with short Sprints",
                "Periodic learning reduces risk",
              ],
            },
            {
              cellsAr: [
                "عمل تشغيلي متدفق بلا دفعات",
                "Kanban غالبًا أنسب",
                "الإيقاع الثابت قد يعيق التدفق",
              ],
              cellsEn: [
                "Flowing operations, no batches",
                "Kanban often fits better",
                "Fixed cadence may hinder flow",
              ],
            },
            {
              cellsAr: [
                "لا مالك منتج متاح",
                "عالج المسؤولية قبل الأحداث",
                "الطقوس بلا قرار فارغة",
              ],
              cellsEn: [
                "No available Product Owner",
                "Fix accountability before events",
                "Rituals without decisions are empty",
              ],
            },
            {
              cellsAr: [
                "زيادة لا تُنشر أبدًا",
                "راجع تعريف الإنجاز والعوائق",
                "القيمة تحتاج وصولًا للمستخدم",
              ],
              cellsEn: [
                "Increment never released",
                "Review Done and impediments",
                "Value needs reaching users",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: Scrum منهجية إدارة مشاريع كاملة (Mistake: Scrum as Complete Project Methodology)",
            en: "Mistake: Scrum as Complete Project Methodology",
          },
          body: {
            ar: "Scrum إطار خفيف يحتاج ممارسات منتج وهندسة تكميلية.",
            en: "Scrum is lightweight and needs complementary product and engineering practices.",
          },
        },
      },
      {
        title: {
          ar: "أحداث السبرنت (Sprint Events)",
          en: "Sprint Events",
        },
        paragraphs: {
          ar: [
            "هدف مستقبلي طويل يصف حالة المنتج المرغوبة ويوجه ترتيب القائمة وقياس التقدم. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: clinics self-onboard.",
            "هدف السبرنت والعناصر المختارة وخطة تسليمها، يملكها المطورون وتتحدث أثناء العمل. حوّل قائمة السبرنت (Sprint Backlog) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: goal + items + plan.",
          ],
          en: [
            "A long-term future objective describing desired product state, guiding backlog order and progress. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: clinics self-onboard.",
            "Sprint Goal, selected items, and delivery plan, owned by Developers and updated during work. Turn sprint backlog into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: goal + items + plan.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Sprint Cycle Map\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Product Goal: \n- Sprint Backlog: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Sprint Cycle Map",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: تغيير طول السبرنت كل مرة (Mistake: Changing Sprint Length Constantly)",
            en: "Mistake: Changing Sprint Length Constantly",
          },
          body: {
            ar: "الإيقاع الثابت يجعل التخطيط والتعلم قابلين للمقارنة.",
            en: "Fixed cadence makes planning and learning comparable.",
          },
        },
      },
      {
        title: {
          ar: "مخرجات والتزامات (Artifacts and Commitments)",
          en: "Artifacts and Commitments",
        },
        paragraphs: {
          ar: [
            "خطوة ملموسة نحو هدف المنتج تستوفي تعريف الإنجاز وقابلة للاستخدام أو الإصدار. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: working increment.",
            "غرض واحد متماسك للسبرنت يمنح مرونة في النطاق وتركيزًا عند ظهور مفاجآت. حوّل هدف السبرنت (Sprint Goal) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: patients can pay.",
          ],
          en: [
            "A concrete step toward the Product Goal meeting Definition of Done and usable or releasable. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: working increment.",
            "One coherent Sprint purpose giving scope flexibility and focus when surprises appear. Turn sprint goal into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: patients can pay.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Empiricism', 'Sprint', 'Product Goal', 'Sprint Backlog', 'Increment', 'Sprint Goal']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Empiricism - attach evidence\n[ ] Sprint - attach evidence\n[ ] Product Goal - attach evidence\n[ ] Sprint Backlog - attach evidence\n[ ] Increment - attach evidence\n[ ] Sprint Goal - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: إلغاء الريترو عند الضغط (Mistake: Cancelling Retro Under Pressure)",
            en: "Mistake: Cancelling Retro Under Pressure",
          },
          body: {
            ar: "الضغط علامة حاجة للتحسين لا سبب لإلغائه.",
            en: "Pressure signals need for improvement, not cancellation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Scrum منهجية إدارة مشاريع كاملة (Mistake: Scrum as Complete Project Methodology)",
          en: "Mistake: Scrum as Complete Project Methodology",
        },
        body: {
          ar: "Scrum إطار خفيف يحتاج ممارسات منتج وهندسة تكميلية.",
          en: "Scrum is lightweight and needs complementary product and engineering practices.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغيير طول السبرنت كل مرة (Mistake: Changing Sprint Length Constantly)",
          en: "Mistake: Changing Sprint Length Constantly",
        },
        body: {
          ar: "الإيقاع الثابت يجعل التخطيط والتعلم قابلين للمقارنة.",
          en: "Fixed cadence makes planning and learning comparable.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: إلغاء الريترو عند الضغط (Mistake: Cancelling Retro Under Pressure)",
          en: "Mistake: Cancelling Retro Under Pressure",
        },
        body: {
          ar: "الضغط علامة حاجة للتحسين لا سبب لإلغائه.",
          en: "Pressure signals need for improvement, not cancellation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة سبرنت (Exercise: Sprint Map)",
          en: "Exercise: Sprint Map",
        },
        prompt: {
          ar: "ارسم دورة سبرنت أسبوعين بأحداثها ومخرجاتها ومالك كل قرار.",
          en: "Map a two-week Sprint with events, artifacts, and decision owners.",
        },
        requirements: {
          ar: ["كل حدث له غرض.", "التزام لكل artefact."],
          en: ["Purpose per event.", "Commitment per artifact."],
        },
        hint: {
          ar: "ابدأ بهدف السبرنت.",
          en: "Start with Sprint Goal.",
        },
        solution: {
          language: "markdown",
          code: "# Sprint map\nPlanning -> Sprint Goal + backlog\nDaily -> adapt plan\nReview -> inspect increment\nRetrospective -> improve process",
          explanation: {
            ar: "الخريطة تكشف الغرض لا المواعيد فقط.",
            en: "The map reveals purpose, not only dates.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هدف منتج (Exercise: Product Goal)",
          en: "Exercise: Product Goal",
        },
        prompt: {
          ar: "اكتب هدف منتج وثلاث علامات تقدم قابلة للقياس.",
          en: "Write a Product Goal and three measurable progress signs.",
        },
        requirements: {
          ar: ["حالة مستقبلية واضحة.", "علامات سلوكية لا ميزات."],
          en: ["Clear future state.", "Behavioral signs, not features."],
        },
        hint: {
          ar: "اسأل كيف يبدو النجاح بعد 6 أشهر؟",
          en: "Ask what success looks like in six months.",
        },
        solution: {
          language: "markdown",
          code: "# Product Goal\nSmall clinics onboard and accept bookings without staff help.\nSigns: activation, first booking, support tickets.",
          explanation: {
            ar: "الهدف يوجه الترتيب.",
            en: "The goal guides ordering.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التجريبية (Empiricism): المعرفة تأتي من التجربة واتخاذ القرار بناء على الملاحظة، عبر شفافية وفحص وتكيّف.",
      "السبرنت (Sprint): حاوية زمنية ثابتة شهر أو أقل تنتج زيادة قيمة وتحدّ المخاطر وتخلق إيقاع تعلم.",
      "هدف المنتج (Product Goal): هدف مستقبلي طويل يصف حالة المنتج المرغوبة ويوجه ترتيب القائمة وقياس التقدم.",
      "قائمة السبرنت (Sprint Backlog): هدف السبرنت والعناصر المختارة وخطة تسليمها، يملكها المطورون وتتحدث أثناء العمل.",
      "الزيادة (Increment): خطوة ملموسة نحو هدف المنتج تستوفي تعريف الإنجاز وقابلة للاستخدام أو الإصدار.",
    ],
    takeawaysEn: [
      "Empiricism: Knowledge comes from experience and decisions from observation, through transparency, inspection, and adaptation.",
      "Sprint: A fixed timebox of a month or less producing a valuable increment, limiting risk and creating learning rhythm.",
      "Product Goal: A long-term future objective describing desired product state, guiding backlog order and progress.",
      "Sprint Backlog: Sprint Goal, selected items, and delivery plan, owned by Developers and updated during work.",
      "Increment: A concrete step toward the Product Goal meeting Definition of Done and usable or releasable.",
    ],
    glossary: [
      {
        term: "التجريبية (Empiricism)",
        definition: {
          ar: "المعرفة تأتي من التجربة واتخاذ القرار بناء على الملاحظة، عبر شفافية وفحص وتكيّف.",
          en: "Knowledge comes from experience and decisions from observation, through transparency, inspection, and adaptation.",
        },
      },
      {
        term: "السبرنت (Sprint)",
        definition: {
          ar: "حاوية زمنية ثابتة شهر أو أقل تنتج زيادة قيمة وتحدّ المخاطر وتخلق إيقاع تعلم.",
          en: "A fixed timebox of a month or less producing a valuable increment, limiting risk and creating learning rhythm.",
        },
      },
      {
        term: "هدف المنتج (Product Goal)",
        definition: {
          ar: "هدف مستقبلي طويل يصف حالة المنتج المرغوبة ويوجه ترتيب القائمة وقياس التقدم.",
          en: "A long-term future objective describing desired product state, guiding backlog order and progress.",
        },
      },
      {
        term: "قائمة السبرنت (Sprint Backlog)",
        definition: {
          ar: "هدف السبرنت والعناصر المختارة وخطة تسليمها، يملكها المطورون وتتحدث أثناء العمل.",
          en: "Sprint Goal, selected items, and delivery plan, owned by Developers and updated during work.",
        },
      },
      {
        term: "الزيادة (Increment)",
        definition: {
          ar: "خطوة ملموسة نحو هدف المنتج تستوفي تعريف الإنجاز وقابلة للاستخدام أو الإصدار.",
          en: "A concrete step toward the Product Goal meeting Definition of Done and usable or releasable.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sprint commitments\nartifacts = {'Product Backlog':'Product Goal','Sprint Backlog':'Sprint Goal','Increment':'Definition of Done'}\nfor artifact, commitment in artifacts.items():\n    print(artifact, '->', commitment)",
    quiz: [
      {
        questionAr: "قلب Scrum؟",
        questionEn: "Heart of Scrum?",
        optionsAr: [
          "وثائق شاملة مقدمًا",
          "مدير يوزع مهام",
          "شفافية وفحص وتكيّف تجريبي",
          "سرعة فردية قصوى",
        ],
        optionsEn: [
          "Comprehensive upfront documents",
          "Manager assigns tasks",
          "Empirical transparency, inspection, adaptation",
          "Maximum individual speed",
        ],
        answer: 2,
        explanationAr: "التجريبية أساس الإطار.",
        explanationEn: "Empiricism is the framework basis.",
      },
      {
        questionAr: "زيادة لم تستوف تعريف الإنجاز. حكمها؟",
        questionEn: "Increment does not meet Definition of Done. Verdict?",
        optionsAr: [
          "منجزة إذا كتب الكود",
          "منجزة بنسبة 90%",
          "تُخفى عن المراجعة",
          "ليست زيادة مكتملة ولا تُعرض كمنجزة",
        ],
        optionsEn: [
          "Done if code written",
          "90% done",
          "Hide from review",
          "Not a complete increment and not presented as done",
        ],
        answer: 3,
        explanationAr: "الإنجاز معيار صارم مشترك.",
        explanationEn: "Done is a strict shared standard.",
      },
      {
        questionAr: "هدف السبرنت يفيد عند مفاجأة لأنه؟",
        questionEn: "Sprint Goal helps in surprises because?",
        optionsAr: [
          "يحفظ التركيز ويسمح بمرونة النطاق",
          "يمنع أي تغيير",
          "يحدد كل مهمة",
          "يلغي مالك المنتج",
        ],
        optionsEn: [
          "Keeps focus and allows scope flexibility",
          "Prevents all change",
          "Defines every task",
          "Removes Product Owner",
        ],
        answer: 0,
        explanationAr: "الغرض ثابت والنطاق مرن.",
        explanationEn: "Purpose fixed, scope flexible.",
      },
      {
        questionAr: "عمل دعم متدفق طوال اليوم. الأنسب غالبًا؟",
        questionEn: "All-day flowing support work. Usually best?",
        optionsAr: [
          "سبرنت شهر بلا تغيير",
          "Kanban بحدود عمل جارٍ",
          "خطة سنوية ثابتة",
          "لا نظام",
        ],
        optionsEn: [
          "Month Sprint, no change",
          "Kanban with WIP limits",
          "Fixed annual plan",
          "No system",
        ],
        answer: 1,
        explanationAr: "التدفق يناسب Kanban.",
        explanationEn: "Flow suits Kanban.",
      },
    ],
  },
  {
    slug: "sprint-planning-forecasting-capacity",
    titleAr:
      "تخطيط السبرنت والتنبؤ والسعة (Sprint Planning, Forecasting, and Capacity)",
    titleEn: "Sprint Planning, Forecasting, and Capacity",
    summaryAr:
      "نخطط سبرنتًا بهدف واحد وسعة واقعية وتنبؤ احتمالي، ونراعي الإجازات والدعم والاعتماديات، ونترك هامشًا للمفاجآت بدل ملء كل ساعة.",
    summaryEn:
      "Plan a Sprint with one goal, realistic capacity, and probabilistic forecasting, accounting for leave, support, and dependencies, leaving slack for surprises instead of filling every hour.",
    duration: "90 دقيقة",
    source: "https://scrumguides.org/scrum-guide.html",
    prerequisitesAr: [
      "الدرس السابق: إطار Scrum ودورة السبرنت (Scrum Framework and Sprint Cycle).",
      "دورة Scrum وقائمة منتج مرتبة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Scrum Framework and Sprint Cycle.",
      "Scrum cycle and ordered backlog.",
    ],
    objectivesAr: [
      "شرح تخطيط السبرنت (Sprint Planning) قبل الالتزام بنطاق أو تاريخ.",
      "تطبيق السعة (Capacity) باستخدام دليل قابل للفحص.",
      "تحليل السرعة (Velocity) مع موازنة القيمة والمخاطر.",
      "تصميم التنبؤ الاحتمالي (Probabilistic Forecast) في سياق منتج حقيقي.",
      "تقييم هامش الأمان (Slack) عند اتخاذ قرار فريق.",
    ],
    objectivesEn: [
      "Explain sprint planning before committing scope or date.",
      "Apply capacity using inspectable evidence.",
      "Analyze velocity balancing value and risk.",
      "Design probabilistic forecast in a real product context.",
      "Evaluate slack when making a team decision.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: حدث يجيب لماذا هذا السبرنت قيم، وماذا يمكن إنجازه، وكيف سيُسلّم العمل المختار. مثال عملي: why/what/how. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "في العمل اليومي يظهر ذلك عندما الوقت والمهارات المتاحة فعلًا بعد الإجازات والدعم والاجتماعات والعمل غير المخطط. مثال عملي: focus factor 65%. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: كمية عمل منجز تاريخيًا بوحدة الفريق نفسها، أداة تنبؤ داخلية لا مقارنة بين فرق. مثال عملي: last 5 sprints. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: مدى نتائج باحتمالات بدل رقم واحد وهمي، مبني على بيانات إنجاز سابقة. مثال عملي: 70% by June. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: An event answering why this Sprint is valuable, what can be done, and how chosen work will be delivered. Practical example: why/what/how. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "In daily work this appears when Time and skills actually available after leave, support, meetings, and unplanned work. Practical example: focus factor 65%. The real test is its effect on a decision or outcome, not activity around it.",
      "The professional decision here rests on observable evidence, not taste: Historical completed work in the team own unit, an internal forecasting aid, not cross-team comparison. Practical example: last 5 sprints. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: A range of outcomes with probabilities instead of one fake number, based on past completion data. Practical example: 70% by June. Its value appears when waiting, risk, or rework visibly falls.",
    ],
    sections: [
      {
        title: {
          ar: "لماذا وماذا وكيف (Why What How)",
          en: "Why What How",
        },
        paragraphs: {
          ar: [
            "حدث يجيب لماذا هذا السبرنت قيم، وماذا يمكن إنجازه، وكيف سيُسلّم العمل المختار. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: why/what/how.",
            "الوقت والمهارات المتاحة فعلًا بعد الإجازات والدعم والاجتماعات والعمل غير المخطط. حوّل السعة (Capacity) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: focus factor 65%.",
          ],
          en: [
            "An event answering why this Sprint is valuable, what can be done, and how chosen work will be delivered. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: why/what/how.",
            "Time and skills actually available after leave, support, meetings, and unplanned work. Turn capacity into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: focus factor 65%.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Forecast range from recent velocity\nvelocity = [18, 22, 20, 25, 19]\nremaining = 120\nprint('typical sprints:', round(remaining / sorted(velocity)[2], 1))\nprint('slow sprints:', round(remaining / min(velocity), 1))",
          explanation: {
            ar: "تنبؤ بمدى من بيانات الفريق نفسه.",
            en: "Range forecast from the team own data.",
          },
          expectedOutput: "typical sprints: 6.0\nslow sprints: 6.7",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: كم نأخذ في السبرنت؟ (How Much to Pull?)",
            en: "Decision guide: How Much to Pull?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: ["إجازات كثيرة", "قلل التنبؤ صراحة", "السعة تغيرت فعلًا"],
              cellsEn: [
                "Heavy leave",
                "Reduce forecast explicitly",
                "Capacity really changed",
              ],
            },
            {
              cellsAr: [
                "سرعة متذبذبة",
                "استخدم مدى واحتمالًا",
                "المتوسط يخفي الخطر",
              ],
              cellsEn: [
                "Volatile velocity",
                "Use range and probability",
                "Average hides risk",
              ],
            },
            {
              cellsAr: [
                "اعتمادية حرجة",
                "خطة بديلة وموعد فحص",
                "الانتظار يقتل الهدف",
              ],
              cellsEn: [
                "Critical dependency",
                "Fallback and check date",
                "Waiting kills the goal",
              ],
            },
            {
              cellsAr: [
                "ضغط لملء 100%",
                "اترك هامشًا واحمِ الجودة",
                "الازدحام يبطئ التدفق",
              ],
              cellsEn: [
                "Pressure to fill 100%",
                "Leave slack and protect quality",
                "Congestion slows flow",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: السرعة هدف أداء (Mistake: Velocity as Performance Target)",
            en: "Mistake: Velocity as Performance Target",
          },
          body: {
            ar: "ربط السرعة بالتقييم يضخم النقاط ويشوه البيانات.",
            en: "Tying velocity to evaluation inflates points and corrupts data.",
          },
        },
      },
      {
        title: {
          ar: "سعة واقعية (Realistic Capacity)",
          en: "Realistic Capacity",
        },
        paragraphs: {
          ar: [
            "كمية عمل منجز تاريخيًا بوحدة الفريق نفسها، أداة تنبؤ داخلية لا مقارنة بين فرق. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: last 5 sprints.",
            "مدى نتائج باحتمالات بدل رقم واحد وهمي، مبني على بيانات إنجاز سابقة. حوّل التنبؤ الاحتمالي (Probabilistic Forecast) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: 70% by June.",
          ],
          en: [
            "Historical completed work in the team own unit, an internal forecasting aid, not cross-team comparison. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: last 5 sprints.",
            "A range of outcomes with probabilities instead of one fake number, based on past completion data. Turn probabilistic forecast into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: 70% by June.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Sprint Planning Record\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Velocity: \n- Probabilistic Forecast: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Sprint Planning Record",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: خطة مهام بالساعة (Mistake: Hour-by-Hour Task Plan)",
            en: "Mistake: Hour-by-Hour Task Plan",
          },
          body: {
            ar: "التفصيل الزائد ينهار عند أول اكتشاف ويخنق التكيف.",
            en: "Excess detail collapses at first discovery and chokes adaptation.",
          },
        },
      },
      {
        title: {
          ar: "تنبؤ لا وعد (Forecast Not Promise)",
          en: "Forecast Not Promise",
        },
        paragraphs: {
          ar: [
            "سعة غير مخصصة تمتص المفاجآت وتحسن التدفق والجودة، وليست كسلًا. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: 20% buffer.",
            "عمل يحتاج فريقًا أو نظامًا أو قرارًا خارجيًا؛ إظهارها مبكرًا يمنع انتظارًا صامتًا. حوّل الاعتماديات (Dependencies) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: API ready day 3.",
          ],
          en: [
            "Unallocated capacity absorbing surprises and improving flow and quality; it is not laziness. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: 20% buffer.",
            "Work needing another team, system, or decision; surfacing early prevents silent waiting. Turn dependencies into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: API ready day 3.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Sprint Planning', 'Capacity', 'Velocity', 'Probabilistic Forecast', 'Slack', 'Dependencies']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Sprint Planning - attach evidence\n[ ] Capacity - attach evidence\n[ ] Velocity - attach evidence\n[ ] Probabilistic Forecast - attach evidence\n[ ] Slack - attach evidence\n[ ] Dependencies - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: تجاهل عمل الدعم (Mistake: Ignoring Support Work)",
            en: "Mistake: Ignoring Support Work",
          },
          body: {
            ar: "العمل غير المخطط حقيقي؛ إن لم يُحسب سرق السبرنت.",
            en: "Unplanned work is real; uncounted, it steals the Sprint.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: السرعة هدف أداء (Mistake: Velocity as Performance Target)",
          en: "Mistake: Velocity as Performance Target",
        },
        body: {
          ar: "ربط السرعة بالتقييم يضخم النقاط ويشوه البيانات.",
          en: "Tying velocity to evaluation inflates points and corrupts data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطة مهام بالساعة (Mistake: Hour-by-Hour Task Plan)",
          en: "Mistake: Hour-by-Hour Task Plan",
        },
        body: {
          ar: "التفصيل الزائد ينهار عند أول اكتشاف ويخنق التكيف.",
          en: "Excess detail collapses at first discovery and chokes adaptation.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: تجاهل عمل الدعم (Mistake: Ignoring Support Work)",
          en: "Mistake: Ignoring Support Work",
        },
        body: {
          ar: "العمل غير المخطط حقيقي؛ إن لم يُحسب سرق السبرنت.",
          en: "Unplanned work is real; uncounted, it steals the Sprint.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب سعة (Exercise: Calculate Capacity)",
          en: "Exercise: Calculate Capacity",
        },
        prompt: {
          ar: "احسب سعة فريق خمسة أشخاص في سبرنت أسبوعين مع إجازات ودعم.",
          en: "Calculate capacity for five people in a two-week Sprint with leave and support.",
        },
        requirements: {
          ar: ["ساعات متاحة وعامل تركيز.", "هامش مفاجآت."],
          en: ["Available hours and focus factor.", "Surprise slack."],
        },
        hint: {
          ar: "لا تحسب 8 ساعات تركيز يوميًا.",
          en: "Do not assume 8 focus hours daily.",
        },
        solution: {
          language: "python",
          code: "people=5; days=10; focus=0.65; leave_days=3; support=0.15\ncapacity=(people*days-leave_days)*6*focus*(1-support)\nprint('focus hours', round(capacity))",
          explanation: {
            ar: "السعة الواقعية تحمي الالتزام.",
            en: "Realistic capacity protects commitment.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تنبؤ بمدى (Exercise: Range Forecast)",
          en: "Exercise: Range Forecast",
        },
        prompt: {
          ar: "من سرعات آخر خمسة سبرنتات تنبأ بموعد 120 نقطة بمدى.",
          en: "From last five velocities forecast 120 points as a range.",
        },
        requirements: {
          ar: ["سيناريو متحفظ ومتوقع.", "افتراضات مكتوبة."],
          en: ["Conservative and expected scenarios.", "Written assumptions."],
        },
        hint: {
          ar: "استخدم التوزيع لا المتوسط فقط.",
          en: "Use distribution, not average only.",
        },
        solution: {
          language: "python",
          code: "vel=[18,22,20,25,19]; remaining=120\nfor label,v in [('slow',min(vel)),('typical',sorted(vel)[2]),('fast',max(vel))]:\n    print(label, round(remaining/v,1), 'sprints')",
          explanation: {
            ar: "المدى أصدق من رقم واحد.",
            en: "A range is honester than one number.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تخطيط السبرنت (Sprint Planning): حدث يجيب لماذا هذا السبرنت قيم، وماذا يمكن إنجازه، وكيف سيُسلّم العمل المختار.",
      "السعة (Capacity): الوقت والمهارات المتاحة فعلًا بعد الإجازات والدعم والاجتماعات والعمل غير المخطط.",
      "السرعة (Velocity): كمية عمل منجز تاريخيًا بوحدة الفريق نفسها، أداة تنبؤ داخلية لا مقارنة بين فرق.",
      "التنبؤ الاحتمالي (Probabilistic Forecast): مدى نتائج باحتمالات بدل رقم واحد وهمي، مبني على بيانات إنجاز سابقة.",
      "هامش الأمان (Slack): سعة غير مخصصة تمتص المفاجآت وتحسن التدفق والجودة، وليست كسلًا.",
    ],
    takeawaysEn: [
      "Sprint Planning: An event answering why this Sprint is valuable, what can be done, and how chosen work will be delivered.",
      "Capacity: Time and skills actually available after leave, support, meetings, and unplanned work.",
      "Velocity: Historical completed work in the team own unit, an internal forecasting aid, not cross-team comparison.",
      "Probabilistic Forecast: A range of outcomes with probabilities instead of one fake number, based on past completion data.",
      "Slack: Unallocated capacity absorbing surprises and improving flow and quality; it is not laziness.",
    ],
    glossary: [
      {
        term: "تخطيط السبرنت (Sprint Planning)",
        definition: {
          ar: "حدث يجيب لماذا هذا السبرنت قيم، وماذا يمكن إنجازه، وكيف سيُسلّم العمل المختار.",
          en: "An event answering why this Sprint is valuable, what can be done, and how chosen work will be delivered.",
        },
      },
      {
        term: "السعة (Capacity)",
        definition: {
          ar: "الوقت والمهارات المتاحة فعلًا بعد الإجازات والدعم والاجتماعات والعمل غير المخطط.",
          en: "Time and skills actually available after leave, support, meetings, and unplanned work.",
        },
      },
      {
        term: "السرعة (Velocity)",
        definition: {
          ar: "كمية عمل منجز تاريخيًا بوحدة الفريق نفسها، أداة تنبؤ داخلية لا مقارنة بين فرق.",
          en: "Historical completed work in the team own unit, an internal forecasting aid, not cross-team comparison.",
        },
      },
      {
        term: "التنبؤ الاحتمالي (Probabilistic Forecast)",
        definition: {
          ar: "مدى نتائج باحتمالات بدل رقم واحد وهمي، مبني على بيانات إنجاز سابقة.",
          en: "A range of outcomes with probabilities instead of one fake number, based on past completion data.",
        },
      },
      {
        term: "هامش الأمان (Slack)",
        definition: {
          ar: "سعة غير مخصصة تمتص المفاجآت وتحسن التدفق والجودة، وليست كسلًا.",
          en: "Unallocated capacity absorbing surprises and improving flow and quality; it is not laziness.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Forecast range from recent velocity\nvelocity = [18, 22, 20, 25, 19]\nremaining = 120\nprint('typical sprints:', round(remaining / sorted(velocity)[2], 1))\nprint('slow sprints:', round(remaining / min(velocity), 1))",
    quiz: [
      {
        questionAr: "فريق سرعته 20 وطلب المدير 35 هذا السبرنت. الرد؟",
        questionEn: "Velocity 20, manager demands 35 this Sprint. Reply?",
        optionsAr: [
          "وعد بـ35",
          "خفض الجودة سرًا",
          "تضخيم النقاط",
          "تنبؤ بمدى وخيارات نطاق/سعة/جودة",
        ],
        optionsEn: [
          "Promise 35",
          "Secretly cut quality",
          "Inflate points",
          "Range forecast with scope/capacity/quality options",
        ],
        answer: 3,
        explanationAr: "البيانات والخيارات بدل الوعد.",
        explanationEn: "Data and options instead of promise.",
      },
      {
        questionAr: "إجازة نصف الفريق. أثر التخطيط؟",
        questionEn: "Half team on leave. Planning effect?",
        optionsAr: [
          "خفض السعة والتنبؤ صراحة",
          "نفس الالتزام",
          "إلغاء تعريف الإنجاز",
          "عمل إضافي إجباري",
        ],
        optionsEn: [
          "Explicitly reduce capacity and forecast",
          "Same commitment",
          "Cancel Definition of Done",
          "Mandatory overtime",
        ],
        answer: 0,
        explanationAr: "السعة مدخل تخطيط أساسي.",
        explanationEn: "Capacity is a core planning input.",
      },
      {
        questionAr: "سرعة فريقين مختلفة. المقارنة؟",
        questionEn: "Two teams velocities differ. Comparison?",
        optionsAr: [
          "الأعلى أفضل دائمًا",
          "غير صالحة لاختلاف وحدة التقدير",
          "الأقل يعاقب",
          "توحد النقاط قسرًا",
        ],
        optionsEn: [
          "Higher always better",
          "Invalid because estimation units differ",
          "Lower punished",
          "Force common points",
        ],
        answer: 1,
        explanationAr: "النقاط وحدة محلية.",
        explanationEn: "Points are a local unit.",
      },
      {
        questionAr: "هامش الأمان يفيد لأنه؟",
        questionEn: "Slack helps because?",
        optionsAr: [
          "يخفي كسلًا",
          "يلغي التخطيط",
          "يمتص مفاجآت ويحسن تدفقًا وجودة",
          "يزيد الاجتماعات",
        ],
        optionsEn: [
          "Hides laziness",
          "Abolishes planning",
          "Absorbs surprises, improves flow and quality",
          "Increases meetings",
        ],
        answer: 2,
        explanationAr: "الازدحام الكامل يبطئ النظام.",
        explanationEn: "Full congestion slows the system.",
      },
    ],
  },
  {
    slug: "daily-scrum-impediments-board",
    titleAr:
      "الاجتماع اليومي والعوائق واللوحة (Daily Scrum, Impediments, and Board)",
    titleEn: "Daily Scrum, Impediments, and Board",
    summaryAr:
      "الاجتماع اليومي حدث تخطيط للمطورين حول هدف السبرنت، لا تقرير حالة للإدارة: فحص تقدم، تكييف خطة، رفع عوائق، ولوحة تعكس الحقيقة.",
    summaryEn:
      "Daily Scrum is a Developers planning event around the Sprint Goal, not a status report to management: inspect progress, adapt plan, raise impediments, and keep a truthful board.",
    duration: "80 دقيقة",
    source: "https://scrumguides.org/scrum-guide.html",
    prerequisitesAr: [
      "الدرس السابق: تخطيط السبرنت والتنبؤ والسعة (Sprint Planning, Forecasting, and Capacity).",
      "هدف سبرنت وقائمة سبرنت.",
    ],
    prerequisitesEn: [
      "Previous lesson: Sprint Planning, Forecasting, and Capacity.",
      "Sprint Goal and Sprint Backlog.",
    ],
    objectivesAr: [
      "شرح الاجتماع اليومي (Daily Scrum) باستخدام دليل قابل للفحص.",
      "تطبيق هدف السبرنت اليومي (Daily Focus on Sprint Goal) مع موازنة القيمة والمخاطر.",
      "تحليل العائق (Impediment) في سياق منتج حقيقي.",
      "تصميم لوحة العمل (Work Board) عند اتخاذ قرار فريق.",
      "تقييم العمل الجاري (Work in Progress) قبل الالتزام بنطاق أو تاريخ.",
    ],
    objectivesEn: [
      "Explain daily scrum using inspectable evidence.",
      "Apply daily focus on sprint goal balancing value and risk.",
      "Analyze impediment in a real product context.",
      "Design work board when making a team decision.",
      "Evaluate work in progress before committing scope or date.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: حدث 15 دقيقة للمطورين لفحص التقدم نحو هدف السبرنت وتكييف خطة اليوم. مثال عملي: 15 minutes. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "في العمل اليومي يظهر ذلك عندما النقاش حول العمل والهدف لا حول نشاط كل فرد، فيظهر التعثر مبكرًا. مثال عملي: walk the board. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: أي شيء يبطئ الفريق ولا يستطيع إزالته وحده بسرعة، يحتاج مالكًا وتصعيدًا واضحًا. مثال عملي: waiting approval. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: تصور مرئي لحالة العمل والانتظار والتعثر، قيمته في صدقه وتحديثه لا جماله. مثال عملي: blocked column. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: A 15-minute Developers event to inspect progress toward Sprint Goal and adapt today plan. Practical example: 15 minutes. The real test is its effect on a decision or outcome, not activity around it.",
      "In daily work this appears when Discussion centers on work and goal, not each person activity, exposing stuck work early. Practical example: walk the board. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "The professional decision here rests on observable evidence, not taste: Anything slowing the team it cannot quickly remove alone, needing an owner and clear escalation. Practical example: waiting approval. Its value appears when waiting, risk, or rework visibly falls.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Visual representation of work state, waiting, and blockage; value lies in truth and freshness, not beauty. Practical example: blocked column. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
    ],
    sections: [
      {
        title: {
          ar: "تخطيط يومي لا تقرير (Daily Planning Not Reporting)",
          en: "Daily Planning Not Reporting",
        },
        paragraphs: {
          ar: [
            "حدث 15 دقيقة للمطورين لفحص التقدم نحو هدف السبرنت وتكييف خطة اليوم. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: 15 minutes.",
            "النقاش حول العمل والهدف لا حول نشاط كل فرد، فيظهر التعثر مبكرًا. حوّل هدف السبرنت اليومي (Daily Focus on Sprint Goal) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: walk the board.",
          ],
          en: [
            "A 15-minute Developers event to inspect progress toward Sprint Goal and adapt today plan. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: 15 minutes.",
            "Discussion centers on work and goal, not each person activity, exposing stuck work early. Turn daily focus on sprint goal into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: walk the board.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Aging work alert\nitems = {'pay API': 1, 'login UI': 4, 'report': 2}\nfor name, days in items.items():\n    print(name, days, 'days', 'ESCALATE' if days >= 3 else 'ok')",
          explanation: {
            ar: "عمر العمل يكشف التعثر قبل فوات الهدف.",
            en: "Work age reveals blockage before goal is lost.",
          },
          expectedOutput: "pay API 1 days ok\nlogin UI 4 days ESCALATE\nreport 2 days ok",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: كيف نتعامل مع التعثر؟ (How to Handle Stuck Work?)",
            en: "Decision guide: How to Handle Stuck Work?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "عنصر عالق يومين",
                "صعّد بمالك وأثر وموعد",
                "الانتظار الصامت مكلف",
              ],
              cellsEn: [
                "Item blocked two days",
                "Escalate with owner, impact, date",
                "Silent waiting is costly",
              ],
            },
            {
              cellsAr: [
                "كل فرد مشغول ولا شيء ينتهي",
                "قلل WIP وركز على إنهاء",
                "البدء ليس تقدمًا",
              ],
              cellsEn: [
                "Everyone busy, nothing finishes",
                "Reduce WIP, focus finishing",
                "Starting is not progress",
              ],
            },
            {
              cellsAr: [
                "مدير يطلب تقرير فردي",
                "أعد التركيز لهدف ولوحة",
                "الحدث للمطورين",
              ],
              cellsEn: [
                "Manager wants individual report",
                "Refocus on goal and board",
                "Event is for Developers",
              ],
            },
            {
              cellsAr: [
                "لوحة قديمة",
                "حدّث قبل الاجتماع أو أثناءه",
                "قرار على بيانات كاذبة",
              ],
              cellsEn: [
                "Stale board",
                "Update before or during event",
                "Decisions on false data",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: ثلاث أسئلة طقسية (Mistake: Ritual Three Questions)",
            en: "Mistake: Ritual Three Questions",
          },
          body: {
            ar: "الأسئلة وسيلة لا غاية؛ الغاية تكييف خطة نحو الهدف.",
            en: "Questions are means; purpose is adapting plan toward goal.",
          },
        },
      },
      {
        title: {
          ar: "لوحة حقيقية (Truthful Board)",
          en: "Truthful Board",
        },
        paragraphs: {
          ar: [
            "أي شيء يبطئ الفريق ولا يستطيع إزالته وحده بسرعة، يحتاج مالكًا وتصعيدًا واضحًا. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: waiting approval.",
            "تصور مرئي لحالة العمل والانتظار والتعثر، قيمته في صدقه وتحديثه لا جماله. حوّل لوحة العمل (Work Board) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: blocked column.",
          ],
          en: [
            "Anything slowing the team it cannot quickly remove alone, needing an owner and clear escalation. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: waiting approval.",
            "Visual representation of work state, waiting, and blockage; value lies in truth and freshness, not beauty. Turn work board into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: blocked column.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Daily Scrum and Impediment Log\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Impediment: \n- Work Board: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Daily Scrum and Impediment Log",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: حل كل مشكلة في الاجتماع (Mistake: Solving Everything in Daily)",
            en: "Mistake: Solving Everything in Daily",
          },
          body: {
            ar: "حدد من يجتمع بعدها ومتى، وحافظ على الإيقاع.",
            en: "Decide who meets after and when; protect cadence.",
          },
        },
      },
      {
        title: {
          ar: "عوائق تُزال (Impediments Removed)",
          en: "Impediments Removed",
        },
        paragraphs: {
          ar: [
            "عدد العناصر المبدوءة غير المنتهية؛ زيادته تطيل زمن الإنجاز وتخفي التعثر. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: WIP = 7.",
            "نقل عائق لمستوى يملك القرار أو المورد مع أثر وموعد حاجة واضحين. حوّل التصعيد (Escalation) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: decision by Thursday.",
          ],
          en: [
            "Started but unfinished items; increasing it lengthens lead time and hides blockage. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: WIP = 7.",
            "Moving an impediment to the level owning decision or resource, with clear impact and need-by date. Turn escalation into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: decision by Thursday.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Daily Scrum', 'Daily Focus on Sprint Goal', 'Impediment', 'Work Board', 'Work in Progress', 'Escalation']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Daily Scrum - attach evidence\n[ ] Daily Focus on Sprint Goal - attach evidence\n[ ] Impediment - attach evidence\n[ ] Work Board - attach evidence\n[ ] Work in Progress - attach evidence\n[ ] Escalation - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: إخفاء التعثر (Mistake: Hiding Blockage)",
            en: "Mistake: Hiding Blockage",
          },
          body: {
            ar: "التعثر المبكر معلومة قيمة لا فشل شخصي.",
            en: "Early blockage is valuable information, not personal failure.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثلاث أسئلة طقسية (Mistake: Ritual Three Questions)",
          en: "Mistake: Ritual Three Questions",
        },
        body: {
          ar: "الأسئلة وسيلة لا غاية؛ الغاية تكييف خطة نحو الهدف.",
          en: "Questions are means; purpose is adapting plan toward goal.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حل كل مشكلة في الاجتماع (Mistake: Solving Everything in Daily)",
          en: "Mistake: Solving Everything in Daily",
        },
        body: {
          ar: "حدد من يجتمع بعدها ومتى، وحافظ على الإيقاع.",
          en: "Decide who meets after and when; protect cadence.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: إخفاء التعثر (Mistake: Hiding Blockage)",
          en: "Mistake: Hiding Blockage",
        },
        body: {
          ar: "التعثر المبكر معلومة قيمة لا فشل شخصي.",
          en: "Early blockage is valuable information, not personal failure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: امشِ اللوحة (Exercise: Walk the Board)",
          en: "Exercise: Walk the Board",
        },
        prompt: {
          ar: "صمم أجندة يومي 15 دقيقة تبدأ من الأقرب للإنجاز والعالق.",
          en: "Design a 15-minute Daily agenda starting nearest done and blocked.",
        },
        requirements: {
          ar: ["تركيز هدف سبرنت.", "مخرج خطة يوم."],
          en: ["Sprint Goal focus.", "Today plan output."],
        },
        hint: {
          ar: "ابدأ من اليمين لا الأشخاص.",
          en: "Start from right, not people.",
        },
        solution: {
          language: "markdown",
          code: "# Daily 15m\n1. Goal health (2m)\n2. Blocked and aging work (6m)\n3. Finish-first help (5m)\n4. Today plan and owners (2m)",
          explanation: {
            ar: "المشي على اللوحة يكشف التدفق.",
            en: "Walking board reveals flow.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سجل عائق (Exercise: Impediment Log)",
          en: "Exercise: Impediment Log",
        },
        prompt: {
          ar: "اكتب عائقًا بأثر ومالك وموعد تصعيد وخطة بديلة.",
          en: "Write an impediment with impact, owner, escalation date, fallback.",
        },
        requirements: {
          ar: ["أثر على هدف السبرنت.", "حاجة قرار محددة."],
          en: ["Impact on Sprint Goal.", "Specific decision needed."],
        },
        hint: {
          ar: "لا تكتب ننتظر فقط.",
          en: "Do not write only waiting.",
        },
        solution: {
          language: "markdown",
          code: "# Impediment\nBlocked: payment sandbox access\nImpact: Sprint Goal at risk Friday\nOwner: Scrum Master\nNeed: approval by Wed or use mock",
          explanation: {
            ar: "العائق الجيد قابل للتصعيد.",
            en: "A good impediment is escalatable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاجتماع اليومي (Daily Scrum): حدث 15 دقيقة للمطورين لفحص التقدم نحو هدف السبرنت وتكييف خطة اليوم.",
      "هدف السبرنت اليومي (Daily Focus on Sprint Goal): النقاش حول العمل والهدف لا حول نشاط كل فرد، فيظهر التعثر مبكرًا.",
      "العائق (Impediment): أي شيء يبطئ الفريق ولا يستطيع إزالته وحده بسرعة، يحتاج مالكًا وتصعيدًا واضحًا.",
      "لوحة العمل (Work Board): تصور مرئي لحالة العمل والانتظار والتعثر، قيمته في صدقه وتحديثه لا جماله.",
      "العمل الجاري (Work in Progress): عدد العناصر المبدوءة غير المنتهية؛ زيادته تطيل زمن الإنجاز وتخفي التعثر.",
    ],
    takeawaysEn: [
      "Daily Scrum: A 15-minute Developers event to inspect progress toward Sprint Goal and adapt today plan.",
      "Daily Focus on Sprint Goal: Discussion centers on work and goal, not each person activity, exposing stuck work early.",
      "Impediment: Anything slowing the team it cannot quickly remove alone, needing an owner and clear escalation.",
      "Work Board: Visual representation of work state, waiting, and blockage; value lies in truth and freshness, not beauty.",
      "Work in Progress: Started but unfinished items; increasing it lengthens lead time and hides blockage.",
    ],
    glossary: [
      {
        term: "الاجتماع اليومي (Daily Scrum)",
        definition: {
          ar: "حدث 15 دقيقة للمطورين لفحص التقدم نحو هدف السبرنت وتكييف خطة اليوم.",
          en: "A 15-minute Developers event to inspect progress toward Sprint Goal and adapt today plan.",
        },
      },
      {
        term: "هدف السبرنت اليومي (Daily Focus on Sprint Goal)",
        definition: {
          ar: "النقاش حول العمل والهدف لا حول نشاط كل فرد، فيظهر التعثر مبكرًا.",
          en: "Discussion centers on work and goal, not each person activity, exposing stuck work early.",
        },
      },
      {
        term: "العائق (Impediment)",
        definition: {
          ar: "أي شيء يبطئ الفريق ولا يستطيع إزالته وحده بسرعة، يحتاج مالكًا وتصعيدًا واضحًا.",
          en: "Anything slowing the team it cannot quickly remove alone, needing an owner and clear escalation.",
        },
      },
      {
        term: "لوحة العمل (Work Board)",
        definition: {
          ar: "تصور مرئي لحالة العمل والانتظار والتعثر، قيمته في صدقه وتحديثه لا جماله.",
          en: "Visual representation of work state, waiting, and blockage; value lies in truth and freshness, not beauty.",
        },
      },
      {
        term: "العمل الجاري (Work in Progress)",
        definition: {
          ar: "عدد العناصر المبدوءة غير المنتهية؛ زيادته تطيل زمن الإنجاز وتخفي التعثر.",
          en: "Started but unfinished items; increasing it lengthens lead time and hides blockage.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Aging work alert\nitems = {'pay API': 1, 'login UI': 4, 'report': 2}\nfor name, days in items.items():\n    print(name, days, 'days', 'ESCALATE' if days >= 3 else 'ok')",
    quiz: [
      {
        questionAr: "يومي يتحول لتقرير للمدير. الإصلاح؟",
        questionEn: "Daily becomes manager report. Fix?",
        optionsAr: [
          "إعادته تخطيط مطورين حول الهدف واللوحة",
          "إطالته لساعة",
          "إلغاء اللوحة",
          "تقرير مكتوب فردي",
        ],
        optionsEn: [
          "Restore Developers planning around goal and board",
          "Extend to an hour",
          "Remove board",
          "Individual written report",
        ],
        answer: 0,
        explanationAr: "الحدث ملك المطورين وهدفه التكييف.",
        explanationEn: "Event belongs to Developers; purpose adaptation.",
      },
      {
        questionAr: "عناصر مبدوءة كثيرة ولا إنجاز. التشخيص؟",
        questionEn: "Many started items, no finishing. Diagnosis?",
        optionsAr: [
          "نحتاج بدء المزيد",
          "WIP مرتفع يطيل الزمن ويشتت",
          "السرعة منخفضة فقط",
          "الاجتماع قصير",
        ],
        optionsEn: [
          "Need start more",
          "High WIP lengthens time and scatters focus",
          "Only low velocity",
          "Meeting too short",
        ],
        answer: 1,
        explanationAr: "إنهاء العمل أهم من بدئه.",
        explanationEn: "Finishing beats starting.",
      },
      {
        questionAr: "عائق يحتاج قرار إدارة. التصعيد الجيد يشمل؟",
        questionEn:
          "Impediment needs management decision. Good escalation includes?",
        optionsAr: [
          "شكوى عامة",
          "لوم شخص",
          "أثر ومالك وموعد حاجة وبديل",
          "انتظار صامت",
        ],
        optionsEn: [
          "General complaint",
          "Blame a person",
          "Impact, owner, need-by date, fallback",
          "Silent waiting",
        ],
        answer: 2,
        explanationAr: "التصعيد طلب قرار واضح.",
        explanationEn: "Escalation is a clear decision request.",
      },
      {
        questionAr: "لوحة لا تعكس الواقع. الخطر؟",
        questionEn: "Board does not reflect reality. Risk?",
        optionsAr: [
          "جمال أقل فقط",
          "لا خطر",
          "سرعة أعلى",
          "فحص وتكييف على بيانات كاذبة",
        ],
        optionsEn: [
          "Only less beauty",
          "No risk",
          "Higher speed",
          "Inspection and adaptation on false data",
        ],
        answer: 3,
        explanationAr: "الشفافية شرط التجريبية.",
        explanationEn: "Transparency is empiricism condition.",
      },
    ],
  },
];
