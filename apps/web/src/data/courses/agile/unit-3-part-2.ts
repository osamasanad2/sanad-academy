import type { CourseLesson } from "@/data/course-types";

export const agileUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "stakeholders-communication-governance",
    titleAr:
      "أصحاب المصلحة والتواصل والحوكمة (Stakeholders, Communication, and Governance)",
    titleEn: "Stakeholders, Communication, and Governance",
    summaryAr:
      "نرسم خريطة أصحاب مصلحة ونصمم تواصلًا بحسب القرار والحاجة، ونبني حوكمة خفيفة: حقوق قرار، تصعيد، وتقارير صادقة بلا تجميل.",
    summaryEn:
      "Map stakeholders and design communication by decision and need, building lightweight governance: decision rights, escalation, and honest reporting without cosmetic polish.",
    duration: "85 دقيقة",
    source: "https://www.pmi.org/learning/library/stakeholder-management-6097",
    prerequisitesAr: [
      "الدرس السابق: المخاطر والاعتماديات وسجل RAID (Risk, Dependencies, and RAID Log).",
      "هدف منتج وخطة إصدار.",
    ],
    prerequisitesEn: [
      "Previous lesson: Risk, Dependencies, and RAID Log.",
      "Product goal and release plan.",
    ],
    objectivesAr: [
      "شرح صاحب المصلحة (Stakeholder) في سياق منتج حقيقي.",
      "تطبيق خريطة التأثير والاهتمام (Power Interest Grid) عند اتخاذ قرار فريق.",
      "تحليل خطة التواصل (Communication Plan) قبل الالتزام بنطاق أو تاريخ.",
      "تصميم حقوق القرار (Decision Rights) باستخدام دليل قابل للفحص.",
      "تقييم تقرير الحالة (Status Report) مع موازنة القيمة والمخاطر.",
    ],
    objectivesEn: [
      "Explain stakeholder in a real product context.",
      "Apply power interest grid when making a team decision.",
      "Analyze communication plan before committing scope or date.",
      "Design decision rights using inspectable evidence.",
      "Evaluate status report balancing value and risk.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: من يؤثر أو يتأثر بالمشروع، من مستخدم وعميل إلى قانون وتشغيل ودعم. مثال عملي: support team. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "في العمل اليومي يظهر ذلك عندما تصنيف أصحاب المصلحة لتحديد إشراك أو إرضاء أو إبلاغ أو مراقبة. مثال عملي: high power high interest. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: من يتلقى ماذا ومتى وبأي قناة ولأي قرار، بدل رسائل عامة للجميع. مثال عملي: weekly decision brief. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: وضوح من يقرر ومن يوصي ومن يُستشار ومن يُبلّغ في القرارات المتكررة. مثال عملي: RACI / RAPID. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: Who affects or is affected by project, from user and customer to legal, operations, support. Practical example: support team. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "In daily work this appears when Classifying stakeholders to manage closely, keep satisfied, inform, or monitor. Practical example: high power high interest. The real test is its effect on a decision or outcome, not activity around it.",
      "The professional decision here rests on observable evidence, not taste: Who receives what, when, through which channel, for which decision, instead of generic messages to all. Practical example: weekly decision brief. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Clarity on who decides, recommends, is consulted, informed in recurring decisions. Practical example: RACI / RAPID. Its value appears when waiting, risk, or rework visibly falls.",
    ],
    sections: [
      {
        title: {
          ar: "خريطة تأثير واهتمام (Power Interest Map)",
          en: "Power Interest Map",
        },
        paragraphs: {
          ar: [
            "من يؤثر أو يتأثر بالمشروع، من مستخدم وعميل إلى قانون وتشغيل ودعم. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: support team.",
            "تصنيف أصحاب المصلحة لتحديد إشراك أو إرضاء أو إبلاغ أو مراقبة. حوّل خريطة التأثير والاهتمام (Power Interest Grid) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: high power high interest.",
          ],
          en: [
            "Who affects or is affected by project, from user and customer to legal, operations, support. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: support team.",
            "Classifying stakeholders to manage closely, keep satisfied, inform, or monitor. Turn power interest grid into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: high power high interest.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Stakeholder communication cadence\nstakeholders = {'sponsor':'weekly decision brief','users':'review + research','support':'release notes'}\nfor who, how in stakeholders.items(): print(who, '->', how)",
          explanation: {
            ar: "تواصل مصمم بحسب الحاجة لا بث عام.",
            en: "Communication designed by need, not broadcast.",
          },
          expectedOutput: "sponsor -> weekly decision brief\nusers -> review + research\nsupport -> release notes",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: من يحتاج ماذا ومتى؟ (Who Needs What When?)",
            en: "Decision guide: Who Needs What When?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "صاحب تأثير واهتمام عالٍ",
                "إشراك قريب وقرارات مشتركة",
                "مفاجأته مكلفة",
              ],
              cellsEn: [
                "High power and interest",
                "Manage closely, shared decisions",
                "Surprising them is costly",
              ],
            },
            {
              cellsAr: [
                "مستخدم متأثر بلا سلطة",
                "بحث ومراجعة وتمثيل صوت",
                "الأثر لا يحتاج سلطة ليهم",
              ],
              cellsEn: [
                "Affected user without power",
                "Research, review, voice representation",
                "Impact matters without power",
              ],
            },
            {
              cellsAr: [
                "حالة حمراء مبكرة",
                "إبلاغ بخيارات وطلب قرار",
                "الخبر السيئ مبكرًا هدية",
              ],
              cellsEn: [
                "Early red status",
                "Report options and request decision",
                "Early bad news is a gift",
              ],
            },
            {
              cellsAr: [
                "اجتماع بلا قرار",
                "موجز مكتوب أو إلغاء",
                "وقت الناس مورد",
              ],
              cellsEn: [
                "Meeting without decision",
                "Written brief or cancel",
                "People time is resource",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: إرضاء الجميع (Mistake: Pleasing Everyone)",
            en: "Mistake: Pleasing Everyone",
          },
          body: {
            ar: "المقايضات حقيقية؛ وضوح الأولوية أرحم من وعود متناقضة.",
            en: "Trade-offs are real; clear priority is kinder than contradictory promises.",
          },
        },
      },
      {
        title: {
          ar: "تواصل يقود قرارًا (Communication Driving Decisions)",
          en: "Communication Driving Decisions",
        },
        paragraphs: {
          ar: [
            "من يتلقى ماذا ومتى وبأي قناة ولأي قرار، بدل رسائل عامة للجميع. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: weekly decision brief.",
            "وضوح من يقرر ومن يوصي ومن يُستشار ومن يُبلّغ في القرارات المتكررة. حوّل حقوق القرار (Decision Rights) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: RACI / RAPID.",
          ],
          en: [
            "Who receives what, when, through which channel, for which decision, instead of generic messages to all. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: weekly decision brief.",
            "Clarity on who decides, recommends, is consulted, informed in recurring decisions. Turn decision rights into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: RACI / RAPID.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Stakeholder and Communication Plan\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Communication Plan: \n- Decision Rights: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Stakeholder and Communication Plan",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: أخضر حتى ينفجر (Mistake: Green Until Explosion)",
            en: "Mistake: Green Until Explosion",
          },
          body: {
            ar: "تجميل الحالة يمنع المساعدة المبكرة.",
            en: "Cosmetic status prevents early help.",
          },
        },
      },
      {
        title: {
          ar: "حوكمة خفيفة صادقة (Light Honest Governance)",
          en: "Light Honest Governance",
        },
        paragraphs: {
          ar: [
            "صورة صادقة عن هدف ونطاق وتاريخ ومخاطر وقرارات مطلوبة، لا نسبة إنجاز وحدها. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: red/amber/green with reason.",
            "رفع قرار أو عائق لمستوى قادر مع خيارات وأثر وموعد، لا شكوى مفتوحة. حوّل التصعيد (Escalation) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: decision needed Friday.",
          ],
          en: [
            "Honest picture of goal, scope, date, risks, decisions needed, not percent complete alone. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: red/amber/green with reason.",
            "Raising decision or impediment to capable level with options, impact, date, not open complaint. Turn escalation into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: decision needed Friday.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Stakeholder', 'Power Interest Grid', 'Communication Plan', 'Decision Rights', 'Status Report', 'Escalation']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Stakeholder - attach evidence\n[ ] Power Interest Grid - attach evidence\n[ ] Communication Plan - attach evidence\n[ ] Decision Rights - attach evidence\n[ ] Status Report - attach evidence\n[ ] Escalation - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: تواصل بلا قرار (Mistake: Communication Without Decision)",
            en: "Mistake: Communication Without Decision",
          },
          body: {
            ar: "كل تحديث مهم يجيب: ماذا تغير وماذا نحتاج؟",
            en: "Every important update answers: what changed, what do we need?",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إرضاء الجميع (Mistake: Pleasing Everyone)",
          en: "Mistake: Pleasing Everyone",
        },
        body: {
          ar: "المقايضات حقيقية؛ وضوح الأولوية أرحم من وعود متناقضة.",
          en: "Trade-offs are real; clear priority is kinder than contradictory promises.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أخضر حتى ينفجر (Mistake: Green Until Explosion)",
          en: "Mistake: Green Until Explosion",
        },
        body: {
          ar: "تجميل الحالة يمنع المساعدة المبكرة.",
          en: "Cosmetic status prevents early help.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: تواصل بلا قرار (Mistake: Communication Without Decision)",
          en: "Mistake: Communication Without Decision",
        },
        body: {
          ar: "كل تحديث مهم يجيب: ماذا تغير وماذا نحتاج؟",
          en: "Every important update answers: what changed, what do we need?",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة أصحاب مصلحة (Exercise: Stakeholder Map)",
          en: "Exercise: Stakeholder Map",
        },
        prompt: {
          ar: "صنّف ثمانية أصحاب مصلحة وحدد تواصلًا لكل فئة.",
          en: "Classify eight stakeholders and define communication per group.",
        },
        requirements: {
          ar: ["تأثير واهتمام.", "قناة وتكرار."],
          en: ["Power and interest.", "Channel and cadence."],
        },
        hint: {
          ar: "لا تنس الدعم والقانون.",
          en: "Do not forget support and legal.",
        },
        solution: {
          language: "markdown",
          code: "# Stakeholders\nManage closely: sponsor, product owner\nInform: support, sales\nConsult: legal, security\nRepresent: end users via research",
          explanation: {
            ar: "الخريطة تصمم التواصل.",
            en: "Map designs communication.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير حالة صادق (Exercise: Honest Status)",
          en: "Exercise: Honest Status",
        },
        prompt: {
          ar: "اكتب تقريرًا من صفحة بهدف ومخاطر وقرار مطلوب.",
          en: "Write one-page status with goal, risks, decision needed.",
        },
        requirements: {
          ar: ["حالة بلون وسبب.", "خيارات لا شكوى."],
          en: ["Color status with reason.", "Options not complaint."],
        },
        hint: {
          ar: "ابدأ بالقرار المطلوب.",
          en: "Start with decision needed.",
        },
        solution: {
          language: "markdown",
          code: "# Status: AMBER\nGoal at risk: payment approval\nOptions: mock now / delay scope / add reviewer\nDecision needed: Thursday",
          explanation: {
            ar: "التقرير الجيد يطلب قرارًا.",
            en: "Good status requests decision.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صاحب المصلحة (Stakeholder): من يؤثر أو يتأثر بالمشروع، من مستخدم وعميل إلى قانون وتشغيل ودعم.",
      "خريطة التأثير والاهتمام (Power Interest Grid): تصنيف أصحاب المصلحة لتحديد إشراك أو إرضاء أو إبلاغ أو مراقبة.",
      "خطة التواصل (Communication Plan): من يتلقى ماذا ومتى وبأي قناة ولأي قرار، بدل رسائل عامة للجميع.",
      "حقوق القرار (Decision Rights): وضوح من يقرر ومن يوصي ومن يُستشار ومن يُبلّغ في القرارات المتكررة.",
      "تقرير الحالة (Status Report): صورة صادقة عن هدف ونطاق وتاريخ ومخاطر وقرارات مطلوبة، لا نسبة إنجاز وحدها.",
    ],
    takeawaysEn: [
      "Stakeholder: Who affects or is affected by project, from user and customer to legal, operations, support.",
      "Power Interest Grid: Classifying stakeholders to manage closely, keep satisfied, inform, or monitor.",
      "Communication Plan: Who receives what, when, through which channel, for which decision, instead of generic messages to all.",
      "Decision Rights: Clarity on who decides, recommends, is consulted, informed in recurring decisions.",
      "Status Report: Honest picture of goal, scope, date, risks, decisions needed, not percent complete alone.",
    ],
    glossary: [
      {
        term: "صاحب المصلحة (Stakeholder)",
        definition: {
          ar: "من يؤثر أو يتأثر بالمشروع، من مستخدم وعميل إلى قانون وتشغيل ودعم.",
          en: "Who affects or is affected by project, from user and customer to legal, operations, support.",
        },
      },
      {
        term: "خريطة التأثير والاهتمام (Power Interest Grid)",
        definition: {
          ar: "تصنيف أصحاب المصلحة لتحديد إشراك أو إرضاء أو إبلاغ أو مراقبة.",
          en: "Classifying stakeholders to manage closely, keep satisfied, inform, or monitor.",
        },
      },
      {
        term: "خطة التواصل (Communication Plan)",
        definition: {
          ar: "من يتلقى ماذا ومتى وبأي قناة ولأي قرار، بدل رسائل عامة للجميع.",
          en: "Who receives what, when, through which channel, for which decision, instead of generic messages to all.",
        },
      },
      {
        term: "حقوق القرار (Decision Rights)",
        definition: {
          ar: "وضوح من يقرر ومن يوصي ومن يُستشار ومن يُبلّغ في القرارات المتكررة.",
          en: "Clarity on who decides, recommends, is consulted, informed in recurring decisions.",
        },
      },
      {
        term: "تقرير الحالة (Status Report)",
        definition: {
          ar: "صورة صادقة عن هدف ونطاق وتاريخ ومخاطر وقرارات مطلوبة، لا نسبة إنجاز وحدها.",
          en: "Honest picture of goal, scope, date, risks, decisions needed, not percent complete alone.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Stakeholder communication cadence\nstakeholders = {'sponsor':'weekly decision brief','users':'review + research','support':'release notes'}\nfor who, how in stakeholders.items(): print(who, '->', how)",
    quiz: [
      {
        questionAr: "حالة خضراء رغم خطر معروف. المشكلة؟",
        questionEn: "Green status despite known risk. Problem?",
        optionsAr: [
          "تفاؤل مفيد",
          "حماية فريق",
          "حوكمة قوية",
          "منع مساعدة وقرار مبكرين",
        ],
        optionsEn: [
          "Useful optimism",
          "Protecting team",
          "Strong governance",
          "Prevents early help and decision",
        ],
        answer: 3,
        explanationAr: "الصدق المبكر يقلل الكلفة.",
        explanationEn: "Early honesty reduces cost.",
      },
      {
        questionAr: "صاحب تأثير عالٍ واهتمام منخفض. التعامل؟",
        questionEn: "High power, low interest. Approach?",
        optionsAr: [
          "إبقاؤه راضيًا بموجزات وقرارات عند الحاجة",
          "إشراك يومي مفصل",
          "تجاهله",
          "إغراقه بتقارير",
        ],
        optionsEn: [
          "Keep satisfied with briefs and decisions when needed",
          "Daily detailed involvement",
          "Ignore them",
          "Flood with reports",
        ],
        answer: 0,
        explanationAr: "التواصل بحسب الحاجة.",
        explanationEn: "Communication by need.",
      },
      {
        questionAr: "تصعيد جيد يحتوي؟",
        questionEn: "Good escalation contains?",
        optionsAr: [
          "شكوى طويلة",
          "أثر وخيارات وتوصية وموعد قرار",
          "لوم أفراد",
          "طلب عام للمساعدة",
        ],
        optionsEn: [
          "Long complaint",
          "Impact, options, recommendation, decision date",
          "Blame individuals",
          "Generic help request",
        ],
        answer: 1,
        explanationAr: "التصعيد قرار مصمم.",
        explanationEn: "Escalation is designed decision.",
      },
      {
        questionAr: "مستخدمون متأثرون بلا سلطة. واجب الفريق؟",
        questionEn: "Affected users without power. Team duty?",
        optionsAr: [
          "تجاهلهم",
          "سؤال المدير فقط",
          "تمثيل صوتهم ببحث ومراجعة وبيانات",
          "افتراض رضاهم",
        ],
        optionsEn: [
          "Ignore them",
          "Ask manager only",
          "Represent voice via research, review, data",
          "Assume satisfaction",
        ],
        answer: 2,
        explanationAr: "الأثر يستحق صوتًا.",
        explanationEn: "Impact deserves voice.",
      },
    ],
  },
  {
    slug: "metrics-dora-flow-outcomes",
    titleAr:
      "المقاييس وDORA والتدفق والنتائج (Metrics, DORA, Flow, and Outcomes)",
    titleEn: "Metrics, DORA, Flow, and Outcomes",
    summaryAr:
      "نقيس ما يهم دون تحويل المقاييس إلى أهداف مشوهة: مقاييس DORA، تدفق، نتائج منتج، وصحة فريق، مع خطوط أساس وتفسير سياقي.",
    summaryEn:
      "Measure what matters without turning metrics into distorted targets: DORA metrics, flow, product outcomes, and team health, with baselines and contextual interpretation.",
    duration: "95 دقيقة",
    source: "https://dora.dev/",
    prerequisitesAr: [
      "الدرس السابق: أصحاب المصلحة والتواصل والحوكمة (Stakeholders, Communication, and Governance).",
      "تدفق عمل وإصدارات قابلة للملاحظة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Stakeholders, Communication, and Governance.",
      "Observable workflow and releases.",
    ],
    objectivesAr: [
      "شرح تكرار النشر (Deployment Frequency) عند اتخاذ قرار فريق.",
      "تطبيق زمن التغيير (Lead Time for Changes) قبل الالتزام بنطاق أو تاريخ.",
      "تحليل معدل فشل التغيير (Change Failure Rate) باستخدام دليل قابل للفحص.",
      "تصميم زمن استعادة الخدمة (Failed Deployment Recovery Time) مع موازنة القيمة والمخاطر.",
      "تقييم مقاييس التدفق (Flow Metrics) في سياق منتج حقيقي.",
    ],
    objectivesEn: [
      "Explain deployment frequency when making a team decision.",
      "Apply lead time for changes before committing scope or date.",
      "Analyze change failure rate using inspectable evidence.",
      "Design failed deployment recovery time balancing value and risk.",
      "Evaluate flow metrics in a real product context.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: كم مرة ننشر تغييرًا للإنتاج، يعكس صغر الدفعات وثقة الأتمتة. مثال عملي: daily deploys. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "في العمل اليومي يظهر ذلك عندما من التزام كود إلى تشغيله في الإنتاج، يكشف انتظار المراجعة والنشر. مثال عملي: commit to prod 4h. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: نسبة النشرات المسببة لتدهور يحتاج إصلاحًا، توازن السرعة بالاستقرار. مثال عملي: CFR 8%. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: سرعة التعافي من نشر فاشل، تعكس مراقبة وتراجعًا وملكية تشغيل. مثال عملي: recover in 35m. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: How often we deploy change to production, reflecting small batches and automation confidence. Practical example: daily deploys. The real test is its effect on a decision or outcome, not activity around it.",
      "In daily work this appears when From code commit to running in production, revealing review and release waiting. Practical example: commit to prod 4h. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "The professional decision here rests on observable evidence, not taste: Share of deployments causing degradation needing fix, balancing speed with stability. Practical example: CFR 8%. Its value appears when waiting, risk, or rework visibly falls.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Speed of recovering from failed deployment, reflecting monitoring, rollback, operational ownership. Practical example: recover in 35m. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
    ],
    sections: [
      {
        title: {
          ar: "مقاييس تسليم DORA (DORA Delivery Metrics)",
          en: "DORA Delivery Metrics",
        },
        paragraphs: {
          ar: [
            "كم مرة ننشر تغييرًا للإنتاج، يعكس صغر الدفعات وثقة الأتمتة. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: daily deploys.",
            "من التزام كود إلى تشغيله في الإنتاج، يكشف انتظار المراجعة والنشر. حوّل زمن التغيير (Lead Time for Changes) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: commit to prod 4h.",
          ],
          en: [
            "How often we deploy change to production, reflecting small batches and automation confidence. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: daily deploys.",
            "From code commit to running in production, revealing review and release waiting. Turn lead time for changes into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: commit to prod 4h.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Balanced delivery metrics\ndeploys, failures = 40, 3\nprint('change failure rate:', round(failures/deploys*100,1), '%')\nprint('pair speed with stability and outcomes')",
          explanation: {
            ar: "مقياس استقرار يوازن سرعة النشر.",
            en: "Stability metric balancing deployment speed.",
          },
          expectedOutput: "change failure rate: 7.5 %\npair speed with stability and outcomes",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: أي مقياس لأي سؤال؟ (Which Metric for Which Question?)",
            en: "Decision guide: Which Metric for Which Question?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "سرعة عالية وأعطال كثيرة",
                "وازن DORA سرعة واستقرارًا",
                "زوج المقاييس يمنع الغش",
              ],
              cellsEn: [
                "High speed, many failures",
                "Balance DORA speed and stability",
                "Metric pairs prevent gaming",
              ],
            },
            {
              cellsAr: [
                "مقياس فردي للمطور",
                "استبدله بمقياس نظام وفريق",
                "العمل جماعي ومعقد",
              ],
              cellsEn: [
                "Individual developer metric",
                "Replace with system/team metric",
                "Work is collaborative and complex",
              ],
            },
            {
              cellsAr: [
                "تحسن رقم بلا نتيجة",
                "راجع تعريف القيمة",
                "نشاط ليس أثرًا",
              ],
              cellsEn: [
                "Number improves, no outcome",
                "Review value definition",
                "Activity is not impact",
              ],
            },
            {
              cellsAr: [
                "خط أساس غائب",
                "قس قبل التدخل",
                "بلا أساس لا تحسن مثبت",
              ],
              cellsEn: [
                "No baseline",
                "Measure before intervention",
                "No baseline, no proven improvement",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: سرعة نقاط كإنتاجية (Mistake: Velocity as Productivity)",
            en: "Mistake: Velocity as Productivity",
          },
          body: {
            ar: "النقاط تقدير محلي قابل للتضخيم لا قيمة مسلمة.",
            en: "Points are local inflatable estimate, not delivered value.",
          },
        },
      },
      {
        title: {
          ar: "تدفق ونتائج وصحة (Flow Outcomes Health)",
          en: "Flow Outcomes Health",
        },
        paragraphs: {
          ar: [
            "نسبة النشرات المسببة لتدهور يحتاج إصلاحًا، توازن السرعة بالاستقرار. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: CFR 8%.",
            "سرعة التعافي من نشر فاشل، تعكس مراقبة وتراجعًا وملكية تشغيل. حوّل زمن استعادة الخدمة (Failed Deployment Recovery Time) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: recover in 35m.",
          ],
          en: [
            "Share of deployments causing degradation needing fix, balancing speed with stability. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: CFR 8%.",
            "Speed of recovering from failed deployment, reflecting monitoring, rollback, operational ownership. Turn failed deployment recovery time into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: recover in 35m.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Balanced Metrics Dashboard\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Change Failure Rate: \n- Failed Deployment Recovery Time: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Balanced Metrics Dashboard",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: مقياس واحد يحكم (Mistake: One Metric Rules)",
            en: "Mistake: One Metric Rules",
          },
          body: {
            ar: "المقياس الواحد يشوه السلوك؛ وازن سرعة وجودة ونتيجة وصحة.",
            en: "Single metric distorts behavior; balance speed, quality, outcome, health.",
          },
        },
      },
      {
        title: {
          ar: "قياس بلا تشويه (Measurement Without Distortion)",
          en: "Measurement Without Distortion",
        },
        paragraphs: {
          ar: [
            "زمن دورة وإنتاجية وعمر عمل وWIP تصف نظام العمل لا أفرادًا. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: aging WIP.",
            "عندما يصبح المقياس هدفًا يفقد قيمته كمقياس بسبب التلاعب والتكيف. حوّل قانون غودهارت (Goodhart Law) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: points inflation.",
          ],
          en: [
            "Cycle time, throughput, work age, WIP describe work system, not individuals. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: aging WIP.",
            "When a measure becomes a target it ceases to be a good measure due to gaming and adaptation. Turn goodhart law into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: points inflation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Deployment Frequency', 'Lead Time for Changes', 'Change Failure Rate', 'Failed Deployment Recovery Time', 'Flow Metrics', 'Goodhart Law']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Deployment Frequency - attach evidence\n[ ] Lead Time for Changes - attach evidence\n[ ] Change Failure Rate - attach evidence\n[ ] Failed Deployment Recovery Time - attach evidence\n[ ] Flow Metrics - attach evidence\n[ ] Goodhart Law - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: مقارنة فرق مختلفة (Mistake: Comparing Different Teams)",
            en: "Mistake: Comparing Different Teams",
          },
          body: {
            ar: "سياقات ومنتجات مختلفة تجعل الترتيب ظالمًا ومضللًا.",
            en: "Different contexts and products make ranking unfair and misleading.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سرعة نقاط كإنتاجية (Mistake: Velocity as Productivity)",
          en: "Mistake: Velocity as Productivity",
        },
        body: {
          ar: "النقاط تقدير محلي قابل للتضخيم لا قيمة مسلمة.",
          en: "Points are local inflatable estimate, not delivered value.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقياس واحد يحكم (Mistake: One Metric Rules)",
          en: "Mistake: One Metric Rules",
        },
        body: {
          ar: "المقياس الواحد يشوه السلوك؛ وازن سرعة وجودة ونتيجة وصحة.",
          en: "Single metric distorts behavior; balance speed, quality, outcome, health.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: مقارنة فرق مختلفة (Mistake: Comparing Different Teams)",
          en: "Mistake: Comparing Different Teams",
        },
        body: {
          ar: "سياقات ومنتجات مختلفة تجعل الترتيب ظالمًا ومضللًا.",
          en: "Different contexts and products make ranking unfair and misleading.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: لوحة مقاييس (Exercise: Metrics Dashboard)",
          en: "Exercise: Metrics Dashboard",
        },
        prompt: {
          ar: "صمم لوحة بDORA وتدفق ونتيجة وصحة وخط أساس.",
          en: "Design dashboard with DORA, flow, outcome, health, baseline.",
        },
        requirements: {
          ar: ["مقياس لكل فئة.", "قرار يرتبط بكل مقياس."],
          en: ["Metric per category.", "Decision linked per metric."],
        },
        hint: {
          ar: "لا مقياس بلا سؤال.",
          en: "No metric without question.",
        },
        solution: {
          language: "markdown",
          code: "# Metrics\nDORA: deploy freq, lead time, CFR, recovery\nFlow: cycle time p85, aging WIP\nOutcome: activation\nHealth: retro safety pulse",
          explanation: {
            ar: "اللوحة المتوازنة تمنع التشويه.",
            en: "Balanced dashboard prevents distortion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب DORA (Exercise: Calculate DORA)",
          en: "Exercise: Calculate DORA",
        },
        prompt: {
          ar: "من بيانات نشر احسب تكرارًا ومعدل فشل وزمن استعادة.",
          en: "From deployment data calculate frequency, failure rate, recovery.",
        },
        requirements: {
          ar: ["تعريف فشل واضح.", "فترة زمنية محددة."],
          en: ["Clear failure definition.", "Defined period."],
        },
        hint: {
          ar: "وازن سرعة واستقرارًا.",
          en: "Balance speed and stability.",
        },
        solution: {
          language: "python",
          code: "deploys=40; failures=3; weeks=4\nprint('deploys/week',deploys/weeks)\nprint('change failure %',round(failures/deploys*100,1))",
          explanation: {
            ar: "الحساب بداية تفسير لا حكم.",
            en: "Calculation starts interpretation, not judgment.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تكرار النشر (Deployment Frequency): كم مرة ننشر تغييرًا للإنتاج، يعكس صغر الدفعات وثقة الأتمتة.",
      "زمن التغيير (Lead Time for Changes): من التزام كود إلى تشغيله في الإنتاج، يكشف انتظار المراجعة والنشر.",
      "معدل فشل التغيير (Change Failure Rate): نسبة النشرات المسببة لتدهور يحتاج إصلاحًا، توازن السرعة بالاستقرار.",
      "زمن استعادة الخدمة (Failed Deployment Recovery Time): سرعة التعافي من نشر فاشل، تعكس مراقبة وتراجعًا وملكية تشغيل.",
      "مقاييس التدفق (Flow Metrics): زمن دورة وإنتاجية وعمر عمل وWIP تصف نظام العمل لا أفرادًا.",
    ],
    takeawaysEn: [
      "Deployment Frequency: How often we deploy change to production, reflecting small batches and automation confidence.",
      "Lead Time for Changes: From code commit to running in production, revealing review and release waiting.",
      "Change Failure Rate: Share of deployments causing degradation needing fix, balancing speed with stability.",
      "Failed Deployment Recovery Time: Speed of recovering from failed deployment, reflecting monitoring, rollback, operational ownership.",
      "Flow Metrics: Cycle time, throughput, work age, WIP describe work system, not individuals.",
    ],
    glossary: [
      {
        term: "تكرار النشر (Deployment Frequency)",
        definition: {
          ar: "كم مرة ننشر تغييرًا للإنتاج، يعكس صغر الدفعات وثقة الأتمتة.",
          en: "How often we deploy change to production, reflecting small batches and automation confidence.",
        },
      },
      {
        term: "زمن التغيير (Lead Time for Changes)",
        definition: {
          ar: "من التزام كود إلى تشغيله في الإنتاج، يكشف انتظار المراجعة والنشر.",
          en: "From code commit to running in production, revealing review and release waiting.",
        },
      },
      {
        term: "معدل فشل التغيير (Change Failure Rate)",
        definition: {
          ar: "نسبة النشرات المسببة لتدهور يحتاج إصلاحًا، توازن السرعة بالاستقرار.",
          en: "Share of deployments causing degradation needing fix, balancing speed with stability.",
        },
      },
      {
        term: "زمن استعادة الخدمة (Failed Deployment Recovery Time)",
        definition: {
          ar: "سرعة التعافي من نشر فاشل، تعكس مراقبة وتراجعًا وملكية تشغيل.",
          en: "Speed of recovering from failed deployment, reflecting monitoring, rollback, operational ownership.",
        },
      },
      {
        term: "مقاييس التدفق (Flow Metrics)",
        definition: {
          ar: "زمن دورة وإنتاجية وعمر عمل وWIP تصف نظام العمل لا أفرادًا.",
          en: "Cycle time, throughput, work age, WIP describe work system, not individuals.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Balanced delivery metrics\ndeploys, failures = 40, 3\nprint('change failure rate:', round(failures/deploys*100,1), '%')\nprint('pair speed with stability and outcomes')",
    quiz: [
      {
        questionAr: "نشر يومي وفشل تغيير 40%. القراءة؟",
        questionEn: "Daily deploys, 40% change failure. Reading?",
        optionsAr: [
          "سرعة بلا استقرار تحتاج توازنًا",
          "أداء ممتاز كامل",
          "أبطئ النشر لشهري حتمًا",
          "أخفِ الفشل",
        ],
        optionsEn: [
          "Speed without stability needs balance",
          "Fully excellent",
          "Slow to monthly necessarily",
          "Hide failures",
        ],
        answer: 0,
        explanationAr: "DORA توازن سرعة واستقرار.",
        explanationEn: "DORA balances speed and stability.",
      },
      {
        questionAr: "ربط مكافأة بسرعة النقاط. الخطر؟",
        questionEn: "Tie bonus to velocity points. Risk?",
        optionsAr: [
          "جودة أعلى حتمًا",
          "تضخيم نقاط وتشويه مقياس",
          "تعلم أسرع",
          "لا أثر",
        ],
        optionsEn: [
          "Certainly higher quality",
          "Point inflation and metric distortion",
          "Faster learning",
          "No effect",
        ],
        answer: 1,
        explanationAr: "غودهارت في العمل.",
        explanationEn: "Goodhart at work.",
      },
      {
        questionAr: "مقياس إنتاجية مطور بعدد الأسطر. الحكم؟",
        questionEn: "Developer productivity by lines of code. Verdict?",
        optionsAr: [
          "دقيق وعادل",
          "أفضل مقياس",
          "مضلل ويشجع تضخيمًا لا قيمة",
          "يكفي وحده",
        ],
        optionsEn: [
          "Accurate and fair",
          "Best metric",
          "Misleading, encourages bloat not value",
          "Sufficient alone",
        ],
        answer: 2,
        explanationAr: "الأسطر نشاط لا أثر.",
        explanationEn: "Lines are activity, not impact.",
      },
      {
        questionAr: "قبل تجربة تحسين نحتاج؟",
        questionEn: "Before improvement experiment need?",
        optionsAr: [
          "رأي متحمس",
          "هدف فردي",
          "مقياس جديد بعد",
          "خط أساس وقياس بعد بنفس التعريف",
        ],
        optionsEn: [
          "Enthusiastic opinion",
          "Individual target",
          "New metric after",
          "Baseline and after measure with same definition",
        ],
        answer: 3,
        explanationAr: "المقارنة تحتاج ثبات تعريف.",
        explanationEn: "Comparison needs stable definition.",
      },
    ],
  },
  {
    slug: "quality-security-compliance-agile",
    titleAr:
      "الجودة والأمن والامتثال في Agile (Quality, Security, and Compliance in Agile)",
    titleEn: "Quality, Security, and Compliance in Agile",
    summaryAr:
      "الجودة والأمن والامتثال ليست مراحل أخيرة: متطلبات غير وظيفية في القائمة، اختبار مبكر، نمذجة تهديد خفيفة، وأدلة امتثال تولد أثناء العمل.",
    summaryEn:
      "Quality, security, and compliance are not final phases: non-functional requirements in backlog, early testing, lightweight threat modeling, and compliance evidence generated during work.",
    duration: "95 دقيقة",
    source:
      "https://owasp.org/www-project-application-security-verification-standard/",
    prerequisitesAr: [
      "الدرس السابق: المقاييس وDORA والتدفق والنتائج (Metrics, DORA, Flow, and Outcomes).",
      "ممارسات هندسية وCI.",
    ],
    prerequisitesEn: [
      "Previous lesson: Metrics, DORA, Flow, and Outcomes.",
      "Engineering practices and CI.",
    ],
    objectivesAr: [
      "شرح متطلبات غير وظيفية (Non-Functional Requirements) قبل الالتزام بنطاق أو تاريخ.",
      "تطبيق الاختبار المبكر (Shift-Left Testing) باستخدام دليل قابل للفحص.",
      "تحليل نمذجة التهديد (Threat Modeling) مع موازنة القيمة والمخاطر.",
      "تصميم حالات إساءة الاستخدام (Abuse Cases) في سياق منتج حقيقي.",
      "تقييم دليل الامتثال (Compliance Evidence) عند اتخاذ قرار فريق.",
    ],
    objectivesEn: [
      "Explain non-functional requirements before committing scope or date.",
      "Apply shift-left testing using inspectable evidence.",
      "Analyze threat modeling balancing value and risk.",
      "Design abuse cases in a real product context.",
      "Evaluate compliance evidence when making a team decision.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: أداء وأمن وإتاحة وموثوقية كمعايير قابلة للقياس في قصص وتعريف إنجاز. مثال عملي: p95 < 300ms. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "في العمل اليومي يظهر ذلك عندما نقل الاختبار والمراجعة لبداية العمل حيث كلفة الإصلاح أقل والفهم أسرع. مثال عملي: test in story. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: تفكير منظم في أصول ومهاجمين وحدود ثقة وإساءات استخدام قبل البناء. مثال عملي: STRIDE light. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: سيناريوهات مهاجم أو مستخدم ضار تتحول لمعايير قبول واختبارات أمن. مثال عملي: credential stuffing. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: Performance, security, accessibility, reliability as measurable criteria in stories and Definition of Done. Practical example: p95 < 300ms. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "In daily work this appears when Moving testing and review to start of work where fix cost is lower and understanding faster. Practical example: test in story. Its value appears when waiting, risk, or rework visibly falls.",
      "The professional decision here rests on observable evidence, not taste: Structured thinking about assets, attackers, trust boundaries, abuse cases before building. Practical example: STRIDE light. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Attacker or malicious user scenarios becoming acceptance criteria and security tests. Practical example: credential stuffing. The real test is its effect on a decision or outcome, not activity around it.",
    ],
    sections: [
      {
        title: {
          ar: "متطلبات غير وظيفية (Non-Functional Requirements)",
          en: "Non-Functional Requirements",
        },
        paragraphs: {
          ar: [
            "أداء وأمن وإتاحة وموثوقية كمعايير قابلة للقياس في قصص وتعريف إنجاز. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: p95 < 300ms.",
            "نقل الاختبار والمراجعة لبداية العمل حيث كلفة الإصلاح أقل والفهم أسرع. حوّل الاختبار المبكر (Shift-Left Testing) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: test in story.",
          ],
          en: [
            "Performance, security, accessibility, reliability as measurable criteria in stories and Definition of Done. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: p95 < 300ms.",
            "Moving testing and review to start of work where fix cost is lower and understanding faster. Turn shift-left testing into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: test in story.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Quality gate example\ngates = {'tests':'pass','p95_ms':240,'critical_vulns':0,'a11y_errors':0}\nready = gates['tests']=='pass' and gates['p95_ms']<300 and gates['critical_vulns']==0\nprint('release quality gate:', ready)",
          explanation: {
            ar: "بوابة جودة بأرقام لا انطباعات.",
            en: "Quality gate with numbers, not impressions.",
          },
          expectedOutput: "release quality gate: True",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: أين تدخل الجودة؟ (Where Does Quality Enter?)",
            en: "Decision guide: Where Does Quality Enter?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "ميزة دفع جديدة",
                "نمذجة تهديد ومعايير أمن قبل بناء",
                "الخطر عالٍ مبكرًا",
              ],
              cellsEn: [
                "New payment feature",
                "Threat model and security criteria before building",
                "Risk high early",
              ],
            },
            {
              cellsAr: [
                "أداء غير محدد",
                "معيار p95 وحمل في القبول",
                "سريع ليست مواصفة",
              ],
              cellsEn: [
                "Unspecified performance",
                "p95 and load criterion in acceptance",
                "Fast is not specification",
              ],
            },
            {
              cellsAr: [
                "تدقيق بعد شهر",
                "أدلة آلية من CI وصلاحيات",
                "لا تجميع مذعور",
              ],
              cellsEn: [
                "Audit in a month",
                "Automated evidence from CI and access",
                "No panicked gathering",
              ],
            },
            {
              cellsAr: [
                "ثغرة حرجة معروفة",
                "إصلاح أو عزل بموعد ومالك",
                "الدين الأمني ينفجر",
              ],
              cellsEn: [
                "Known critical vulnerability",
                "Fix or isolate with date and owner",
                "Security debt explodes",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: أمن في النهاية (Mistake: Security at End)",
            en: "Mistake: Security at End",
          },
          body: {
            ar: "الإصلاح المتأخر يعيد تصميمًا ويؤخر إطلاقًا.",
            en: "Late fixing redesigns and delays launch.",
          },
        },
      },
      {
        title: {
          ar: "أمن مبكر خفيف (Early Lightweight Security)",
          en: "Early Lightweight Security",
        },
        paragraphs: {
          ar: [
            "تفكير منظم في أصول ومهاجمين وحدود ثقة وإساءات استخدام قبل البناء. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: STRIDE light.",
            "سيناريوهات مهاجم أو مستخدم ضار تتحول لمعايير قبول واختبارات أمن. حوّل حالات إساءة الاستخدام (Abuse Cases) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: credential stuffing.",
          ],
          en: [
            "Structured thinking about assets, attackers, trust boundaries, abuse cases before building. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: STRIDE light.",
            "Attacker or malicious user scenarios becoming acceptance criteria and security tests. Turn abuse cases into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: credential stuffing.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Quality Security Compliance Checklist\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Threat Modeling: \n- Abuse Cases: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Quality Security Compliance Checklist",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: امتثال ورقي (Mistake: Paper Compliance)",
            en: "Mistake: Paper Compliance",
          },
          body: {
            ar: "وثائق بلا ضوابط عاملة لا تحمي مستخدمًا.",
            en: "Documents without working controls protect no user.",
          },
        },
      },
      {
        title: {
          ar: "امتثال كدليل مستمر (Compliance as Continuous Evidence)",
          en: "Compliance as Continuous Evidence",
        },
        paragraphs: {
          ar: [
            "سجلات اختبار ومراجعة ونشر وصلاحيات تولد آليًا أثناء العمل لا تجمع مذعورة أخيرًا. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: audit trail.",
            "تأجيل إصلاحات أمنية معروفة بفوائد خطر متزايدة تحتاج مالكًا وموعدًا. حوّل الدين الأمني (Security Debt) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: patch overdue.",
          ],
          en: [
            "Test, review, deployment, access records generated automatically during work, not gathered panicked at end. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: audit trail.",
            "Deferred known security fixes with growing risk interest needing owner and date. Turn security debt into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: patch overdue.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Non-Functional Requirements', 'Shift-Left Testing', 'Threat Modeling', 'Abuse Cases', 'Compliance Evidence', 'Security Debt']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Non-Functional Requirements - attach evidence\n[ ] Shift-Left Testing - attach evidence\n[ ] Threat Modeling - attach evidence\n[ ] Abuse Cases - attach evidence\n[ ] Compliance Evidence - attach evidence\n[ ] Security Debt - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: جودة مسؤولية QA فقط (Mistake: Quality Only QA Responsibility)",
            en: "Mistake: Quality Only QA Responsibility",
          },
          body: {
            ar: "الجودة مدمجة بملكية فريق كامل.",
            en: "Quality is built in with whole-team ownership.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أمن في النهاية (Mistake: Security at End)",
          en: "Mistake: Security at End",
        },
        body: {
          ar: "الإصلاح المتأخر يعيد تصميمًا ويؤخر إطلاقًا.",
          en: "Late fixing redesigns and delays launch.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: امتثال ورقي (Mistake: Paper Compliance)",
          en: "Mistake: Paper Compliance",
        },
        body: {
          ar: "وثائق بلا ضوابط عاملة لا تحمي مستخدمًا.",
          en: "Documents without working controls protect no user.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: جودة مسؤولية QA فقط (Mistake: Quality Only QA Responsibility)",
          en: "Mistake: Quality Only QA Responsibility",
        },
        body: {
          ar: "الجودة مدمجة بملكية فريق كامل.",
          en: "Quality is built in with whole-team ownership.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: معايير غير وظيفية (Exercise: NFR Criteria)",
          en: "Exercise: NFR Criteria",
        },
        prompt: {
          ar: "اكتب معايير أداء وأمن وإتاحة لقصة دفع.",
          en: "Write performance, security, accessibility criteria for payment story.",
        },
        requirements: {
          ar: ["أرقام قابلة للقياس.", "اختبار لكل معيار."],
          en: ["Measurable numbers.", "Test per criterion."],
        },
        hint: {
          ar: "تجنب سريع وآمن فقط.",
          en: "Avoid only fast and secure.",
        },
        solution: {
          language: "markdown",
          code: "# Payment NFR\n- p95 checkout < 800ms at 100 rps\n- No card data stored; token only\n- Keyboard-only completion possible",
          explanation: {
            ar: "المعيار القابل للقياس يحمي الجودة.",
            en: "Measurable criterion protects quality.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نمذجة تهديد خفيفة (Exercise: Light Threat Model)",
          en: "Exercise: Light Threat Model",
        },
        prompt: {
          ar: "ارسم حدود ثقة وثلاث إساءات استخدام وضوابطها.",
          en: "Draw trust boundaries, three abuse cases, controls.",
        },
        requirements: {
          ar: ["أصل حساس محدد.", "ضابط واختبار لكل إساءة."],
          en: ["Named sensitive asset.", "Control and test per abuse."],
        },
        hint: {
          ar: "فكر كمهاجم ودافع.",
          en: "Think attacker and defender.",
        },
        solution: {
          language: "markdown",
          code: "# Threat model\nAsset: payment token\nAbuse: replay token -> nonce + expiry + test\nAbuse: IDOR order -> authz test",
          explanation: {
            ar: "التهديد المبكر أرخص.",
            en: "Early threat thinking is cheaper.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متطلبات غير وظيفية (Non-Functional Requirements): أداء وأمن وإتاحة وموثوقية كمعايير قابلة للقياس في قصص وتعريف إنجاز.",
      "الاختبار المبكر (Shift-Left Testing): نقل الاختبار والمراجعة لبداية العمل حيث كلفة الإصلاح أقل والفهم أسرع.",
      "نمذجة التهديد (Threat Modeling): تفكير منظم في أصول ومهاجمين وحدود ثقة وإساءات استخدام قبل البناء.",
      "حالات إساءة الاستخدام (Abuse Cases): سيناريوهات مهاجم أو مستخدم ضار تتحول لمعايير قبول واختبارات أمن.",
      "دليل الامتثال (Compliance Evidence): سجلات اختبار ومراجعة ونشر وصلاحيات تولد آليًا أثناء العمل لا تجمع مذعورة أخيرًا.",
    ],
    takeawaysEn: [
      "Non-Functional Requirements: Performance, security, accessibility, reliability as measurable criteria in stories and Definition of Done.",
      "Shift-Left Testing: Moving testing and review to start of work where fix cost is lower and understanding faster.",
      "Threat Modeling: Structured thinking about assets, attackers, trust boundaries, abuse cases before building.",
      "Abuse Cases: Attacker or malicious user scenarios becoming acceptance criteria and security tests.",
      "Compliance Evidence: Test, review, deployment, access records generated automatically during work, not gathered panicked at end.",
    ],
    glossary: [
      {
        term: "متطلبات غير وظيفية (Non-Functional Requirements)",
        definition: {
          ar: "أداء وأمن وإتاحة وموثوقية كمعايير قابلة للقياس في قصص وتعريف إنجاز.",
          en: "Performance, security, accessibility, reliability as measurable criteria in stories and Definition of Done.",
        },
      },
      {
        term: "الاختبار المبكر (Shift-Left Testing)",
        definition: {
          ar: "نقل الاختبار والمراجعة لبداية العمل حيث كلفة الإصلاح أقل والفهم أسرع.",
          en: "Moving testing and review to start of work where fix cost is lower and understanding faster.",
        },
      },
      {
        term: "نمذجة التهديد (Threat Modeling)",
        definition: {
          ar: "تفكير منظم في أصول ومهاجمين وحدود ثقة وإساءات استخدام قبل البناء.",
          en: "Structured thinking about assets, attackers, trust boundaries, abuse cases before building.",
        },
      },
      {
        term: "حالات إساءة الاستخدام (Abuse Cases)",
        definition: {
          ar: "سيناريوهات مهاجم أو مستخدم ضار تتحول لمعايير قبول واختبارات أمن.",
          en: "Attacker or malicious user scenarios becoming acceptance criteria and security tests.",
        },
      },
      {
        term: "دليل الامتثال (Compliance Evidence)",
        definition: {
          ar: "سجلات اختبار ومراجعة ونشر وصلاحيات تولد آليًا أثناء العمل لا تجمع مذعورة أخيرًا.",
          en: "Test, review, deployment, access records generated automatically during work, not gathered panicked at end.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Quality gate example\ngates = {'tests':'pass','p95_ms':240,'critical_vulns':0,'a11y_errors':0}\nready = gates['tests']=='pass' and gates['p95_ms']<300 and gates['critical_vulns']==0\nprint('release quality gate:', ready)",
    quiz: [
      {
        questionAr: "قصة دفع بلا معايير أمن. القرار؟",
        questionEn: "Payment story without security criteria. Decision?",
        optionsAr: [
          "بناء ثم تدقيق أخير",
          "إضافة تهديد وضوابط واختبارات قبل بناء",
          "إلغاء الدفع",
          "إخفاء المخاطر",
        ],
        optionsEn: [
          "Build then final audit",
          "Add threats, controls, tests before building",
          "Cancel payment",
          "Hide risks",
        ],
        answer: 1,
        explanationAr: "الأمن المبكر أرخص وأقوى.",
        explanationEn: "Early security cheaper and stronger.",
      },
      {
        questionAr: "معيار أداء جيد؟",
        questionEn: "Good performance criterion?",
        optionsAr: [
          "سريع جدًا",
          "أسرع من المنافس",
          "p95 أقل من 300ms عند حمل محدد",
          "بلا بطء",
        ],
        optionsEn: [
          "Very fast",
          "Faster than competitor",
          "p95 under 300ms at defined load",
          "No slowness",
        ],
        answer: 2,
        explanationAr: "رقم وحمل وقياس.",
        explanationEn: "Number, load, measurement.",
      },
      {
        questionAr: "امتثال قوي يعني؟",
        questionEn: "Strong compliance means?",
        optionsAr: [
          "مجلد وثائق فقط",
          "وعد شفهي",
          "تدقيق مفاجئ فقط",
          "ضوابط عاملة وأدلة مستمرة",
        ],
        optionsEn: [
          "Document folder only",
          "Verbal promise",
          "Surprise audit only",
          "Working controls and continuous evidence",
        ],
        answer: 3,
        explanationAr: "الدليل يولد أثناء العمل.",
        explanationEn: "Evidence generated during work.",
      },
      {
        questionAr: "ثغرة حرجة مؤجلة بلا مالك. الحكم؟",
        questionEn: "Critical vulnerability deferred ownerless. Verdict?",
        optionsAr: [
          "دين أمني خطير يحتاج مالكًا وموعدًا أو عزلًا",
          "مقبول دائمًا",
          "ليست مسؤولية فريق",
          "تخفى عن القائمة",
        ],
        optionsEn: [
          "Dangerous security debt needing owner/date or isolation",
          "Always acceptable",
          "Not team responsibility",
          "Hide from backlog",
        ],
        answer: 0,
        explanationAr: "الخطر المعروف يدار صراحة.",
        explanationEn: "Known risk managed explicitly.",
      },
    ],
  },
];
