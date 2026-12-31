import type { CourseLesson } from "@/data/course-types";

export const agileUnit4Part1Lessons: CourseLesson[] = [
  {
    slug: "agile-tools-jira-github-boards",
    titleAr:
      "أدوات Agile: Jira وGitHub Projects واللوحات (Agile Tools: Jira, GitHub Projects, and Boards)",
    titleEn: "Agile Tools: Jira, GitHub Projects, and Boards",
    summaryAr:
      "نستخدم أدوات ملموسة دون عبادة الأداة: Jira وGitHub Projects وTrello وAzure Boards، حقول وسير عمل وأتمتة وتقارير تخدم التدفق والشفافية.",
    summaryEn:
      "Use concrete tools without tool worship: Jira, GitHub Projects, Trello, and Azure Boards, with fields, workflows, automation, and reports serving flow and transparency.",
    duration: "90 دقيقة",
    source: "https://www.atlassian.com/software/jira/guides",
    prerequisitesAr: [
      "الدرس السابق: الجودة والأمن والامتثال في Agile (Quality, Security, and Compliance in Agile).",
      "لوحة عمل وسياسات صريحة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Quality, Security, and Compliance in Agile.",
      "Work board and explicit policies.",
    ],
    objectivesAr: [
      "شرح Jira (Jira) باستخدام دليل قابل للفحص.",
      "تطبيق GitHub Projects (GitHub Projects) مع موازنة القيمة والمخاطر.",
      "تحليل Trello (Trello) في سياق منتج حقيقي.",
      "تصميم Azure Boards (Azure Boards) عند اتخاذ قرار فريق.",
      "تقييم سير العمل (Workflow) قبل الالتزام بنطاق أو تاريخ.",
    ],
    objectivesEn: [
      "Explain jira using inspectable evidence.",
      "Apply github projects balancing value and risk.",
      "Analyze trello in a real product context.",
      "Design azure boards when making a team decision.",
      "Evaluate workflow before committing scope or date.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: أداة واسعة لقضايا وسبرنتات ولوحات وتقارير، قوية لكن إفراط الحقول وسير العمل يخنقها. مثال عملي: Jira Software. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "في العمل اليومي يظهر ذلك عندما لوحات وجداول مرتبطة بقضايا وسحب كود، مناسبة لفرق تعيش في GitHub. مثال عملي: Projects + PRs. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: لوحات بطاقات بسيطة بصرية، ممتازة لبداية خفيفة وحدودها تظهر مع تعقيد التقارير. مثال عملي: simple Kanban. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: تخطيط وتتبع داخل Azure DevOps مع عناصر عمل وسبرنتات وتكامل هندسي. مثال عملي: Azure DevOps. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: Broad tool for issues, sprints, boards, reports; powerful but excess fields and workflows choke it. Practical example: Jira Software. Its value appears when waiting, risk, or rework visibly falls.",
      "In daily work this appears when Boards and tables linked to issues and pull requests, fitting teams living in GitHub. Practical example: Projects + PRs. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "The professional decision here rests on observable evidence, not taste: Simple visual card boards, excellent for light start; limits appear with reporting complexity. Practical example: simple Kanban. The real test is its effect on a decision or outcome, not activity around it.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Planning and tracking inside Azure DevOps with work items, sprints, engineering integration. Practical example: Azure DevOps. If team behavior or user experience does not change, the concept has not entered the work yet.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار الأداة (Choosing the Tool)",
          en: "Choosing the Tool",
        },
        paragraphs: {
          ar: [
            "أداة واسعة لقضايا وسبرنتات ولوحات وتقارير، قوية لكن إفراط الحقول وسير العمل يخنقها. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: Jira Software.",
            "لوحات وجداول مرتبطة بقضايا وسحب كود، مناسبة لفرق تعيش في GitHub. حوّل GitHub Projects (GitHub Projects) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: Projects + PRs.",
          ],
          en: [
            "Broad tool for issues, sprints, boards, reports; powerful but excess fields and workflows choke it. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: Jira Software.",
            "Boards and tables linked to issues and pull requests, fitting teams living in GitHub. Turn github projects into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: Projects + PRs.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Board hygiene check\ncards = [{'id':1,'owner':'Sara','blocked_days':0},{'id':2,'owner':'','blocked_days':3}]\nfor card in cards:\n    print(card['id'], 'needs owner' if not card['owner'] else 'ok', 'aging blocker' if card['blocked_days']>=2 else '')",
          explanation: {
            ar: "فحص نظافة لوحة يكشف مالكًا وعائقًا قديمًا.",
            en: "Board hygiene check revealing owner and aging blocker.",
          },
          expectedOutput: "1 ok\n2 needs owner aging blocker",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: أي أداة وأي إعداد؟ (Which Tool and Setup?)",
            en: "Decision guide: Which Tool and Setup?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "فريق صغير بسيط",
                "Trello أو GitHub Projects خفيف",
                "البساطة سرعة",
              ],
              cellsEn: [
                "Small simple team",
                "Light Trello or GitHub Projects",
                "Simplicity is speed",
              ],
            },
            {
              cellsAr: [
                "فرق كثيرة وتقارير معقدة",
                "Jira أو Azure Boards بحوكمة",
                "التعقيد يحتاج بنية",
              ],
              cellsEn: [
                "Many teams, complex reports",
                "Jira or Azure Boards with governance",
                "Complexity needs structure",
              ],
            },
            {
              cellsAr: [
                "حقول كثيرة فارغة",
                "احذف أو اجعل اختياريًا",
                "كل حقل كلفة إدخال",
              ],
              cellsEn: [
                "Many empty fields",
                "Delete or make optional",
                "Every field costs entry",
              ],
            },
            {
              cellsAr: [
                "حالات كثيرة متشابهة",
                "ادمج لتعكس قرارًا حقيقيًا",
                "الحالة بلا قرار ضجيج",
              ],
              cellsEn: [
                "Many similar states",
                "Merge to reflect real decision",
                "State without decision is noise",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: الأداة هي العملية (Mistake: Tool Is Process)",
            en: "Mistake: Tool Is Process",
          },
          body: {
            ar: "شراء Jira لا يصنع Agile؛ السلوك والسياسات تصنعه.",
            en: "Buying Jira does not create Agile; behavior and policies do.",
          },
        },
      },
      {
        title: {
          ar: "سير عمل وحقول نظيفة (Clean Workflow and Fields)",
          en: "Clean Workflow and Fields",
        },
        paragraphs: {
          ar: [
            "لوحات بطاقات بسيطة بصرية، ممتازة لبداية خفيفة وحدودها تظهر مع تعقيد التقارير. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: simple Kanban.",
            "تخطيط وتتبع داخل Azure DevOps مع عناصر عمل وسبرنتات وتكامل هندسي. حوّل Azure Boards (Azure Boards) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: Azure DevOps.",
          ],
          en: [
            "Simple visual card boards, excellent for light start; limits appear with reporting complexity. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: simple Kanban.",
            "Planning and tracking inside Azure DevOps with work items, sprints, engineering integration. Turn azure boards into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: Azure DevOps.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Agile Tool Board Setup\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Trello: \n- Azure Boards: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Agile Tool Board Setup",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: تقارير لمراقبة أفراد (Mistake: Reports to Monitor Individuals)",
            en: "Mistake: Reports to Monitor Individuals",
          },
          body: {
            ar: "تقارير النظام تحسن تدفقًا؛ مراقبة الأفراد تشوهه.",
            en: "System reports improve flow; individual monitoring distorts it.",
          },
        },
      },
      {
        title: {
          ar: "أتمتة وتقارير مفيدة (Useful Automation and Reports)",
          en: "Useful Automation and Reports",
        },
        paragraphs: {
          ar: [
            "حالات وانتقالات تعكس عملية حقيقية قليلة الخطوات، لا كل استثناء تاريخي. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: Ready-Doing-Review-Done.",
            "قواعد تنقل بطاقات وتذكر بعوائق وتغلق عند دمج، لتقليل عمل إداري لا لفرض بيروقراطية. حوّل الأتمتة (Automation) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: PR merged -> Done.",
          ],
          en: [
            "States and transitions reflecting real few-step process, not every historical exception. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: Ready-Doing-Review-Done.",
            "Rules moving cards, reminding blockers, closing on merge, reducing admin not imposing bureaucracy. Turn automation into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: PR merged -> Done.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Jira', 'GitHub Projects', 'Trello', 'Azure Boards', 'Workflow', 'Automation']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Jira - attach evidence\n[ ] GitHub Projects - attach evidence\n[ ] Trello - attach evidence\n[ ] Azure Boards - attach evidence\n[ ] Workflow - attach evidence\n[ ] Automation - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: أتمتة فوضى (Mistake: Automating Chaos)",
            en: "Mistake: Automating Chaos",
          },
          body: {
            ar: "بسّط سير العمل قبل أتمتته.",
            en: "Simplify workflow before automating it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الأداة هي العملية (Mistake: Tool Is Process)",
          en: "Mistake: Tool Is Process",
        },
        body: {
          ar: "شراء Jira لا يصنع Agile؛ السلوك والسياسات تصنعه.",
          en: "Buying Jira does not create Agile; behavior and policies do.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقارير لمراقبة أفراد (Mistake: Reports to Monitor Individuals)",
          en: "Mistake: Reports to Monitor Individuals",
        },
        body: {
          ar: "تقارير النظام تحسن تدفقًا؛ مراقبة الأفراد تشوهه.",
          en: "System reports improve flow; individual monitoring distorts it.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: أتمتة فوضى (Mistake: Automating Chaos)",
          en: "Mistake: Automating Chaos",
        },
        body: {
          ar: "بسّط سير العمل قبل أتمتته.",
          en: "Simplify workflow before automating it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إعداد لوحة (Exercise: Board Setup)",
          en: "Exercise: Board Setup",
        },
        prompt: {
          ar: "صمم لوحة GitHub Projects أو Jira بحالات وسياسات وحقول قليلة.",
          en: "Design GitHub Projects or Jira board with states, policies, few fields.",
        },
        requirements: {
          ar: ["خمس حالات كحد أقصى.", "حقل مالك وعائق فقط إلزامي."],
          en: [
            "Maximum five states.",
            "Only owner and blocker fields required.",
          ],
        },
        hint: {
          ar: "ابدأ بسيطًا.",
          en: "Start simple.",
        },
        solution: {
          language: "markdown",
          code: "# Board\nBacklog -> Ready -> Doing(WIP3) -> Review(WIP2) -> Done\nFields: owner, goal link, blocked reason",
          explanation: {
            ar: "البساطة تحافظ على الصدق.",
            en: "Simplicity preserves truth.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أتمتة مفيدة (Exercise: Useful Automation)",
          en: "Exercise: Useful Automation",
        },
        prompt: {
          ar: "اكتب ثلاث قواعد أتمتة تقلل إدارة ولا تخفي تعثرًا.",
          en: "Write three automation rules reducing admin without hiding blockage.",
        },
        requirements: {
          ar: ["زناد وفعل واضح.", "تنبيه عائق قديم."],
          en: ["Clear trigger and action.", "Aging blocker alert."],
        },
        hint: {
          ar: "أتمت النقل لا الحكم.",
          en: "Automate movement, not judgment.",
        },
        solution: {
          language: "yaml",
          code: "rules:\n  - when: PR merged\n    then: move card to Done\n  - when: blocked > 2 days\n    then: notify owner and Scrum Master",
          explanation: {
            ar: "الأتمتة الجيدة تزيل احتكاكًا.",
            en: "Good automation removes friction.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Jira (Jira): أداة واسعة لقضايا وسبرنتات ولوحات وتقارير، قوية لكن إفراط الحقول وسير العمل يخنقها.",
      "GitHub Projects (GitHub Projects): لوحات وجداول مرتبطة بقضايا وسحب كود، مناسبة لفرق تعيش في GitHub.",
      "Trello (Trello): لوحات بطاقات بسيطة بصرية، ممتازة لبداية خفيفة وحدودها تظهر مع تعقيد التقارير.",
      "Azure Boards (Azure Boards): تخطيط وتتبع داخل Azure DevOps مع عناصر عمل وسبرنتات وتكامل هندسي.",
      "سير العمل (Workflow): حالات وانتقالات تعكس عملية حقيقية قليلة الخطوات، لا كل استثناء تاريخي.",
    ],
    takeawaysEn: [
      "Jira: Broad tool for issues, sprints, boards, reports; powerful but excess fields and workflows choke it.",
      "GitHub Projects: Boards and tables linked to issues and pull requests, fitting teams living in GitHub.",
      "Trello: Simple visual card boards, excellent for light start; limits appear with reporting complexity.",
      "Azure Boards: Planning and tracking inside Azure DevOps with work items, sprints, engineering integration.",
      "Workflow: States and transitions reflecting real few-step process, not every historical exception.",
    ],
    glossary: [
      {
        term: "Jira (Jira)",
        definition: {
          ar: "أداة واسعة لقضايا وسبرنتات ولوحات وتقارير، قوية لكن إفراط الحقول وسير العمل يخنقها.",
          en: "Broad tool for issues, sprints, boards, reports; powerful but excess fields and workflows choke it.",
        },
      },
      {
        term: "GitHub Projects (GitHub Projects)",
        definition: {
          ar: "لوحات وجداول مرتبطة بقضايا وسحب كود، مناسبة لفرق تعيش في GitHub.",
          en: "Boards and tables linked to issues and pull requests, fitting teams living in GitHub.",
        },
      },
      {
        term: "Trello (Trello)",
        definition: {
          ar: "لوحات بطاقات بسيطة بصرية، ممتازة لبداية خفيفة وحدودها تظهر مع تعقيد التقارير.",
          en: "Simple visual card boards, excellent for light start; limits appear with reporting complexity.",
        },
      },
      {
        term: "Azure Boards (Azure Boards)",
        definition: {
          ar: "تخطيط وتتبع داخل Azure DevOps مع عناصر عمل وسبرنتات وتكامل هندسي.",
          en: "Planning and tracking inside Azure DevOps with work items, sprints, engineering integration.",
        },
      },
      {
        term: "سير العمل (Workflow)",
        definition: {
          ar: "حالات وانتقالات تعكس عملية حقيقية قليلة الخطوات، لا كل استثناء تاريخي.",
          en: "States and transitions reflecting real few-step process, not every historical exception.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Board hygiene check\ncards = [{'id':1,'owner':'Sara','blocked_days':0},{'id':2,'owner':'','blocked_days':3}]\nfor card in cards:\n    print(card['id'], 'needs owner' if not card['owner'] else 'ok', 'aging blocker' if card['blocked_days']>=2 else '')",
    quiz: [
      {
        questionAr: "فريق خمسة في GitHub يريد لوحة بسيطة. اختيار مناسب؟",
        questionEn: "Five-person GitHub team wants simple board. Fit?",
        optionsAr: [
          "Jira معقد بحقول كثيرة فورًا",
          "جداول بريدية",
          "GitHub Projects مرتبط بقضايا وسحب",
          "لا لوحة",
        ],
        optionsEn: [
          "Complex Jira many fields immediately",
          "Email tables",
          "GitHub Projects linked to issues and PRs",
          "No board",
        ],
        answer: 2,
        explanationAr: "الأداة بحسب سياق الفريق.",
        explanationEn: "Tool by team context.",
      },
      {
        questionAr: "لوحة بحالات 14 وحقول 30 فارغة. الإصلاح؟",
        questionEn: "Board with 14 states, 30 empty fields. Fix?",
        optionsAr: [
          "إضافة تقارير",
          "إلزام كل الحقول",
          "لوم الفريق",
          "تبسيط حالات وحقول لتعكس قرارات حقيقية",
        ],
        optionsEn: [
          "Add reports",
          "Require all fields",
          "Blame team",
          "Simplify states/fields to real decisions",
        ],
        answer: 3,
        explanationAr: "التعقيد الإداري يقتل الصدق.",
        explanationEn: "Admin complexity kills truth.",
      },
      {
        questionAr: "أتمتة جيدة؟",
        questionEn: "Good automation?",
        optionsAr: [
          "دمج PR ينقل بطاقة وتنبيه عائق قديم",
          "إغلاق عائق تلقائيًا",
          "تقييم مطور",
          "إخفاء بطاقات قديمة",
        ],
        optionsEn: [
          "PR merge moves card; aging blocker alert",
          "Auto-close blocker",
          "Score developer",
          "Hide old cards",
        ],
        answer: 0,
        explanationAr: "أتمتة تزيل احتكاكًا وتظهر خطرًا.",
        explanationEn: "Automation removes friction, surfaces risk.",
      },
      {
        questionAr: "تقرير سرعة فردي للإدارة. الخطر؟",
        questionEn: "Individual velocity report for management. Risk?",
        optionsAr: [
          "تحسين تدفق",
          "تشويه سلوك ومراقبة بدل تحسين نظام",
          "أمان نفسي",
          "جودة أعلى",
        ],
        optionsEn: [
          "Flow improvement",
          "Behavior distortion and monitoring instead of system improvement",
          "Psychological safety",
          "Higher quality",
        ],
        answer: 1,
        explanationAr: "قِس النظام لا الأفراد.",
        explanationEn: "Measure system, not individuals.",
      },
    ],
  },
  {
    slug: "scaling-agile-multi-team",
    titleAr: "توسيع Agile لفرق متعددة (Scaling Agile Across Multiple Teams)",
    titleEn: "Scaling Agile Across Multiple Teams",
    summaryAr:
      "عندما تتعدد الفرق تظهر اعتماديات ومعمارية وحوكمة: LeSS وSAFe وNexus بلا تعصب، وفرق منتج مستقرة وواجهات واضحة وتكامل متكرر.",
    summaryEn:
      "When teams multiply, dependencies, architecture, and governance appear: LeSS, SAFe, and Nexus without dogma, stable product teams, clear interfaces, and frequent integration.",
    duration: "95 دقيقة",
    source: "https://less.works/",
    prerequisitesAr: [
      "الدرس السابق: أدوات Agile: Jira وGitHub Projects واللوحات (Agile Tools: Jira, GitHub Projects, and Boards).",
      "Scrum وKanban لفريق واحد.",
    ],
    prerequisitesEn: [
      "Previous lesson: Agile Tools: Jira, GitHub Projects, and Boards.",
      "Single-team Scrum and Kanban.",
    ],
    objectivesAr: [
      "شرح اعتماديات الفرق (Team Dependencies) مع موازنة القيمة والمخاطر.",
      "تطبيق LeSS (Large-Scale Scrum) في سياق منتج حقيقي.",
      "تحليل SAFe (Scaled Agile Framework) عند اتخاذ قرار فريق.",
      "تصميم Nexus (Nexus) قبل الالتزام بنطاق أو تاريخ.",
      "تقييم مدرج المعمارية (Architectural Runway) باستخدام دليل قابل للفحص.",
    ],
    objectivesEn: [
      "Explain team dependencies balancing value and risk.",
      "Apply large-scale scrum in a real product context.",
      "Analyze scaled agile framework when making a team decision.",
      "Design nexus before committing scope or date.",
      "Evaluate architectural runway using inspectable evidence.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: حاجة فريق لعمل أو قرار فريق آخر، أخطر مصادر الانتظار وإعادة العمل عند التوسع. مثال عملي: shared API. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
      "في العمل اليومي يظهر ذلك عندما توسيع Scrum بمالك منتج واحد وقائمة واحدة وفرق متعددة على منتج واحد، ببساطة مقصودة. مثال عملي: one backlog. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: إطار واسع لمحافظ وبرامج وقطارات إصدار، قوي في منظمات كبيرة ومعرض للبيروقراطية. مثال عملي: PI Planning. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: توسيع Scrum لثلاثة إلى تسعة فرق بهدف تكامل وفريق تكامل Nexus. مثال عملي: integration team. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: One team needing another work or decision, top source of waiting and rework at scale. Practical example: shared API. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
      "In daily work this appears when Scaling Scrum with one Product Owner, one backlog, multiple teams on one product, deliberate simplicity. Practical example: one backlog. The real test is its effect on a decision or outcome, not activity around it.",
      "The professional decision here rests on observable evidence, not taste: Broad framework for portfolios, programs, release trains; powerful in large orgs, prone to bureaucracy. Practical example: PI Planning. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Scaling Scrum for three to nine teams with integration goal and Nexus Integration Team. Practical example: integration team. Its value appears when waiting, risk, or rework visibly falls.",
    ],
    sections: [
      {
        title: {
          ar: "مشكلة التوسع الحقيقية (Real Scaling Problem)",
          en: "Real Scaling Problem",
        },
        paragraphs: {
          ar: [
            "حاجة فريق لعمل أو قرار فريق آخر، أخطر مصادر الانتظار وإعادة العمل عند التوسع. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: shared API.",
            "توسيع Scrum بمالك منتج واحد وقائمة واحدة وفرق متعددة على منتج واحد، ببساطة مقصودة. حوّل LeSS (Large-Scale Scrum) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: one backlog.",
          ],
          en: [
            "One team needing another work or decision, top source of waiting and rework at scale. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: shared API.",
            "Scaling Scrum with one Product Owner, one backlog, multiple teams on one product, deliberate simplicity. Turn large-scale scrum into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: one backlog.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Dependency waiting share\nlead_days = 20\nwaiting_days = 13\nprint('waiting share %:', round(waiting_days/lead_days*100))\nprint('fix team interfaces before adding ceremonies')",
          explanation: {
            ar: "نسبة الانتظار تكشف كلفة الاعتماديات.",
            en: "Waiting share reveals dependency cost.",
          },
          expectedOutput: "waiting share %: 65\nfix team interfaces before adding ceremonies",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: كيف ننسق بلا بيروقراطية؟ (Coordinate Without Bureaucracy?)",
            en: "Decision guide: Coordinate Without Bureaucracy?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "منتج واحد فرق قليلة",
                "LeSS أو Nexus ببساطة",
                "قائمة وهدف واحد",
              ],
              cellsEn: [
                "One product, few teams",
                "LeSS or Nexus simply",
                "One backlog and goal",
              ],
            },
            {
              cellsAr: [
                "منظمة ضخمة وامتثال",
                "SAFe مخفف بحوكمة واضحة",
                "تنسيق واسع يحتاج بنية",
              ],
              cellsEn: [
                "Huge org and compliance",
                "Lightened SAFe with clear governance",
                "Wide coordination needs structure",
              ],
            },
            {
              cellsAr: [
                "اعتماديات كثيرة",
                "إعادة تصميم فرق وواجهات",
                "الإطار لا يصلح تقسيمًا سيئًا",
              ],
              cellsEn: [
                "Many dependencies",
                "Redesign teams and interfaces",
                "Framework cannot fix bad split",
              ],
            },
            {
              cellsAr: [
                "تكامل متأخر",
                "تكامل مستمر وهدف تكامل",
                "اكتشاف التعارض مبكرًا",
              ],
              cellsEn: [
                "Late integration",
                "Continuous integration and integration goal",
                "Expose conflict early",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: توسع قبل إتقان فريق (Mistake: Scaling Before One Team Works)",
            en: "Mistake: Scaling Before One Team Works",
          },
          body: {
            ar: "توسيع فوضى يضاعفها؛ أصلح فريقًا ومنتجًا أولًا.",
            en: "Scaling chaos multiplies it; fix one team and product first.",
          },
        },
      },
      {
        title: {
          ar: "أطر توسع بلا تعصب (Scaling Frameworks Without Dogma)",
          en: "Scaling Frameworks Without Dogma",
        },
        paragraphs: {
          ar: [
            "إطار واسع لمحافظ وبرامج وقطارات إصدار، قوي في منظمات كبيرة ومعرض للبيروقراطية. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: PI Planning.",
            "توسيع Scrum لثلاثة إلى تسعة فرق بهدف تكامل وفريق تكامل Nexus. حوّل Nexus (Nexus) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: integration team.",
          ],
          en: [
            "Broad framework for portfolios, programs, release trains; powerful in large orgs, prone to bureaucracy. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: PI Planning.",
            "Scaling Scrum for three to nine teams with integration goal and Nexus Integration Team. Turn nexus into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: integration team.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Multi-Team Coordination Design\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Scaled Agile Framework: \n- Nexus: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Multi-Team Coordination Design",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: إطار كهدف (Mistake: Framework as Goal)",
            en: "Mistake: Framework as Goal",
          },
          body: {
            ar: "الهدف تدفق قيمة لا شهادة إطار.",
            en: "Goal is value flow, not framework certificate.",
          },
        },
      },
      {
        title: {
          ar: "معمارية وتكامل (Architecture and Integration)",
          en: "Architecture and Integration",
        },
        paragraphs: {
          ar: [
            "قدرات تقنية جاهزة تسمح بميزات قريبة دون إعادة بناء كل مرة، توازن مع قيمة فورية. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: platform runway.",
            "فريق يقدم قدرات داخلية كمنتج لفرق أخرى، بواجهات وخدمة ذاتية وقياس رضا. حوّل فريق منصة (Platform Team) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: internal platform.",
          ],
          en: [
            "Ready technical capabilities enabling near features without rebuilding each time, balanced with immediate value. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: platform runway.",
            "Team providing internal capabilities as product to other teams, with interfaces, self-service, satisfaction measurement. Turn platform team into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: internal platform.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Team Dependencies', 'Large-Scale Scrum', 'Scaled Agile Framework', 'Nexus', 'Architectural Runway', 'Platform Team']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Team Dependencies - attach evidence\n[ ] Large-Scale Scrum - attach evidence\n[ ] Scaled Agile Framework - attach evidence\n[ ] Nexus - attach evidence\n[ ] Architectural Runway - attach evidence\n[ ] Platform Team - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: فرق مكونات معزولة (Mistake: Isolated Component Teams)",
            en: "Mistake: Isolated Component Teams",
          },
          body: {
            ar: "تقسيم بطبقات يصنع تسليمات وانتظارًا.",
            en: "Layer split creates handoffs and waiting.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: توسع قبل إتقان فريق (Mistake: Scaling Before One Team Works)",
          en: "Mistake: Scaling Before One Team Works",
        },
        body: {
          ar: "توسيع فوضى يضاعفها؛ أصلح فريقًا ومنتجًا أولًا.",
          en: "Scaling chaos multiplies it; fix one team and product first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطار كهدف (Mistake: Framework as Goal)",
          en: "Mistake: Framework as Goal",
        },
        body: {
          ar: "الهدف تدفق قيمة لا شهادة إطار.",
          en: "Goal is value flow, not framework certificate.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: فرق مكونات معزولة (Mistake: Isolated Component Teams)",
          en: "Mistake: Isolated Component Teams",
        },
        body: {
          ar: "تقسيم بطبقات يصنع تسليمات وانتظارًا.",
          en: "Layer split creates handoffs and waiting.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة اعتماديات فرق (Exercise: Team Dependency Map)",
          en: "Exercise: Team Dependency Map",
        },
        prompt: {
          ar: "ارسم اعتماديات أربعة فرق واقترح إعادة تقسيم أو واجهة.",
          en: "Map four team dependencies and propose resplit or interface.",
        },
        requirements: {
          ar: ["اعتمادية حرجة واحدة.", "حل تنظيمي أو تقني."],
          en: [
            "One critical dependency.",
            "Organizational or technical solution.",
          ],
        },
        hint: {
          ar: "ابحث عن انتظار متكرر.",
          en: "Find repeated waiting.",
        },
        solution: {
          language: "markdown",
          code: "# Dependencies\nCheckout -> Payments API (wait 6d)\nSolution: contract tests + mock + platform API versioning",
          explanation: {
            ar: "الاعتمادية تصميم لا قدر.",
            en: "Dependency is design, not fate.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختيار إطار توسع (Exercise: Choose Scaling Framework)",
          en: "Exercise: Choose Scaling Framework",
        },
        prompt: {
          ar: "قارن LeSS وSAFe وNexus لسياقين مختلفين.",
          en: "Compare LeSS, SAFe, Nexus for two contexts.",
        },
        requirements: {
          ar: ["حجم وتعقيد وامتثال.", "كلفة بيروقراطية."],
          en: ["Size, complexity, compliance.", "Bureaucracy cost."],
        },
        hint: {
          ar: "ابدأ بالأبسط الكافي.",
          en: "Start simplest sufficient.",
        },
        solution: {
          language: "markdown",
          code: "| Context | Choice | Why |\n|---|---|---|\n| 4 teams one product | Nexus/LeSS | one goal, light |\n| 200 teams regulated | SAFe light | portfolio governance |",
          explanation: {
            ar: "الإطار يخدم السياق.",
            en: "Framework serves context.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اعتماديات الفرق (Team Dependencies): حاجة فريق لعمل أو قرار فريق آخر، أخطر مصادر الانتظار وإعادة العمل عند التوسع.",
      "LeSS (Large-Scale Scrum): توسيع Scrum بمالك منتج واحد وقائمة واحدة وفرق متعددة على منتج واحد، ببساطة مقصودة.",
      "SAFe (Scaled Agile Framework): إطار واسع لمحافظ وبرامج وقطارات إصدار، قوي في منظمات كبيرة ومعرض للبيروقراطية.",
      "Nexus (Nexus): توسيع Scrum لثلاثة إلى تسعة فرق بهدف تكامل وفريق تكامل Nexus.",
      "مدرج المعمارية (Architectural Runway): قدرات تقنية جاهزة تسمح بميزات قريبة دون إعادة بناء كل مرة، توازن مع قيمة فورية.",
    ],
    takeawaysEn: [
      "Team Dependencies: One team needing another work or decision, top source of waiting and rework at scale.",
      "Large-Scale Scrum: Scaling Scrum with one Product Owner, one backlog, multiple teams on one product, deliberate simplicity.",
      "Scaled Agile Framework: Broad framework for portfolios, programs, release trains; powerful in large orgs, prone to bureaucracy.",
      "Nexus: Scaling Scrum for three to nine teams with integration goal and Nexus Integration Team.",
      "Architectural Runway: Ready technical capabilities enabling near features without rebuilding each time, balanced with immediate value.",
    ],
    glossary: [
      {
        term: "اعتماديات الفرق (Team Dependencies)",
        definition: {
          ar: "حاجة فريق لعمل أو قرار فريق آخر، أخطر مصادر الانتظار وإعادة العمل عند التوسع.",
          en: "One team needing another work or decision, top source of waiting and rework at scale.",
        },
      },
      {
        term: "LeSS (Large-Scale Scrum)",
        definition: {
          ar: "توسيع Scrum بمالك منتج واحد وقائمة واحدة وفرق متعددة على منتج واحد، ببساطة مقصودة.",
          en: "Scaling Scrum with one Product Owner, one backlog, multiple teams on one product, deliberate simplicity.",
        },
      },
      {
        term: "SAFe (Scaled Agile Framework)",
        definition: {
          ar: "إطار واسع لمحافظ وبرامج وقطارات إصدار، قوي في منظمات كبيرة ومعرض للبيروقراطية.",
          en: "Broad framework for portfolios, programs, release trains; powerful in large orgs, prone to bureaucracy.",
        },
      },
      {
        term: "Nexus (Nexus)",
        definition: {
          ar: "توسيع Scrum لثلاثة إلى تسعة فرق بهدف تكامل وفريق تكامل Nexus.",
          en: "Scaling Scrum for three to nine teams with integration goal and Nexus Integration Team.",
        },
      },
      {
        term: "مدرج المعمارية (Architectural Runway)",
        definition: {
          ar: "قدرات تقنية جاهزة تسمح بميزات قريبة دون إعادة بناء كل مرة، توازن مع قيمة فورية.",
          en: "Ready technical capabilities enabling near features without rebuilding each time, balanced with immediate value.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Dependency waiting share\nlead_days = 20\nwaiting_days = 13\nprint('waiting share %:', round(waiting_days/lead_days*100))\nprint('fix team interfaces before adding ceremonies')",
    quiz: [
      {
        questionAr: "فرق كثيرة تنتظر بعضها. أول تشخيص؟",
        questionEn: "Many teams wait on each other. First diagnosis?",
        optionsAr: [
          "اجتماعات أكثر فقط",
          "أداة جديدة",
          "نقاط موحدة",
          "تقسيم فرق واعتماديات وواجهات",
        ],
        optionsEn: [
          "Only more meetings",
          "New tool",
          "Unified points",
          "Team split, dependencies, interfaces",
        ],
        answer: 3,
        explanationAr: "الانتظار غالبًا تصميم تنظيمي.",
        explanationEn: "Waiting often organizational design.",
      },
      {
        questionAr: "منتج واحد أربعة فرق. بداية أخف؟",
        questionEn: "One product four teams. Lighter start?",
        optionsAr: [
          "LeSS أو Nexus بقائمة وهدف تكامل",
          "SAFe كامل فورًا",
          "قوائم متنافسة",
          "لا تنسيق",
        ],
        optionsEn: [
          "LeSS or Nexus with one backlog/integration goal",
          "Full SAFe immediately",
          "Competing backlogs",
          "No coordination",
        ],
        answer: 0,
        explanationAr: "البساطة الكافية أولًا.",
        explanationEn: "Simplest sufficient first.",
      },
      {
        questionAr: "تكامل يحدث نهاية ربع. الخطر؟",
        questionEn: "Integration at quarter end. Risk?",
        optionsAr: [
          "جودة أعلى",
          "تعارضات ضخمة متأخرة وإعادة عمل",
          "تعلم أسرع",
          "لا خطر",
        ],
        optionsEn: [
          "Higher quality",
          "Huge late conflicts and rework",
          "Faster learning",
          "No risk",
        ],
        answer: 1,
        explanationAr: "التكامل المتكرر يكشف مبكرًا.",
        explanationEn: "Frequent integration exposes early.",
      },
      {
        questionAr: "فريق منصة ناجح يقاس بـ؟",
        questionEn: "Successful platform team measured by?",
        optionsAr: [
          "عدد تذاكر مغلقة فقط",
          "حجم كود",
          "رضا فرق داخلية وزمن تسليمها",
          "اجتماعات",
        ],
        optionsEn: [
          "Only tickets closed",
          "Code size",
          "Internal team satisfaction and their lead time",
          "Meetings",
        ],
        answer: 2,
        explanationAr: "المنصة منتج داخلي.",
        explanationEn: "Platform is internal product.",
      },
    ],
  },
  {
    slug: "traditional-hybrid-project-management",
    titleAr:
      "إدارة المشاريع التقليدية والهجينة (Traditional and Hybrid Project Management)",
    titleEn: "Traditional and Hybrid Project Management",
    summaryAr:
      "ليست كل المشاريع Agile خالصًا: ميثاق مشروع، هيكل تجزئة عمل، مسار حرج، قيمة مكتسبة، عقود ومشتريات، ودمج هجين واعٍ بالمخاطر.",
    summaryEn:
      "Not every project is pure Agile: project charter, work breakdown structure, critical path, earned value, contracts and procurement, and risk-aware hybrid blending.",
    duration: "95 دقيقة",
    source: "https://www.pmi.org/standards/pmbok",
    prerequisitesAr: [
      "الدرس السابق: توسيع Agile لفرق متعددة (Scaling Agile Across Multiple Teams).",
      "اختيار نهج بحسب عدم اليقين.",
    ],
    prerequisitesEn: [
      "Previous lesson: Scaling Agile Across Multiple Teams.",
      "Approach choice by uncertainty.",
    ],
    objectivesAr: [
      "شرح ميثاق المشروع (Project Charter) في سياق منتج حقيقي.",
      "تطبيق هيكل تجزئة العمل (Work Breakdown Structure) عند اتخاذ قرار فريق.",
      "تحليل المسار الحرج (Critical Path) قبل الالتزام بنطاق أو تاريخ.",
      "تصميم القيمة المكتسبة (Earned Value) باستخدام دليل قابل للفحص.",
      "تقييم العقد ثابت السعر (Fixed-Price Contract) مع موازنة القيمة والمخاطر.",
    ],
    objectivesEn: [
      "Explain project charter in a real product context.",
      "Apply work breakdown structure when making a team decision.",
      "Analyze critical path before committing scope or date.",
      "Design earned value using inspectable evidence.",
      "Evaluate fixed-price contract balancing value and risk.",
    ],
    explanationAr: [
      "نبدأ من المشكلة لا من اسم الإطار: وثيقة تفويض تحدد غرضًا وراعيًا ومديرًا وحدودًا ومعايير نجاح عالية المستوى. مثال عملي: charter signed. المعيار الحقيقي هو أثره في قرار أو نتيجة، لا كثرة النشاط حوله.",
      "في العمل اليومي يظهر ذلك عندما تفكيك هرمي لنطاق المشروع إلى حزم عمل قابلة للإدارة والتقدير والمسؤولية. مثال عملي: WBS dictionary. إذا لم يتغير سلوك الفريق أو تجربة المستخدم، فالمفهوم لم يدخل العمل بعد.",
      "القرار المهني هنا لا يعتمد على الذوق، بل على دليل قابل للملاحظة: أطول سلسلة اعتماديات تحدد أقصر زمن مشروع؛ تأخيرها يؤخر النهاية. مثال عملي: zero float. قيمته تظهر عندما يقل الانتظار أو الخطر أو إعادة العمل بصورة يمكن ملاحظتها.",
      "وعندما يتعارض الوقت مع النطاق، تحمي الأولوية الواضحة الفريق من وعود مستحيلة: مقارنة قيمة العمل المنجز بالمخطط والتكلفة الفعلية لكشف انحراف جدول وميزانية. مثال عملي: CPI SPI. لذلك يرتبط دائمًا بمالك ودليل وموعد مراجعة، لا بشعار عام.",
    ],
    explanationEn: [
      "Start from the problem, not the framework name: Authorizing document defining purpose, sponsor, manager, boundaries, high-level success criteria. Practical example: charter signed. The real test is its effect on a decision or outcome, not activity around it.",
      "In daily work this appears when Hierarchical decomposition of project scope into manageable, estimable, ownable work packages. Practical example: WBS dictionary. If team behavior or user experience does not change, the concept has not entered the work yet.",
      "The professional decision here rests on observable evidence, not taste: Longest dependency chain determining shortest project duration; delaying it delays finish. Practical example: zero float. Its value appears when waiting, risk, or rework visibly falls.",
      "When time conflicts with scope, clear priority protects the team from impossible promises: Comparing value of work done with planned and actual cost to reveal schedule and budget variance. Practical example: CPI SPI. It therefore always needs an owner, evidence, and a review point, not a generic slogan.",
    ],
    sections: [
      {
        title: {
          ar: "ميثاق ونطاق وWBS (Charter Scope WBS)",
          en: "Charter Scope WBS",
        },
        paragraphs: {
          ar: [
            "وثيقة تفويض تحدد غرضًا وراعيًا ومديرًا وحدودًا ومعايير نجاح عالية المستوى. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: charter signed.",
            "تفكيك هرمي لنطاق المشروع إلى حزم عمل قابلة للإدارة والتقدير والمسؤولية. حوّل هيكل تجزئة العمل (Work Breakdown Structure) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: WBS dictionary.",
          ],
          en: [
            "Authorizing document defining purpose, sponsor, manager, boundaries, high-level success criteria. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: charter signed.",
            "Hierarchical decomposition of project scope into manageable, estimable, ownable work packages. Turn work breakdown structure into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: WBS dictionary.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Earned value indicators\nPV, EV, AC = 100, 80, 95\nprint('CPI:', round(EV/AC, 2))\nprint('SPI:', round(EV/PV, 2))\nprint('over budget and behind schedule')",
          explanation: {
            ar: "مؤشرا كلفة وجدول من قيمة مكتسبة.",
            en: "Cost and schedule indicators from earned value.",
          },
          expectedOutput: "CPI: 0.84\nSPI: 0.8\nover budget and behind schedule",
        },
        table: {
          title: {
            ar: "جدول إرشاد لاتخاذ القرار: أين نخطط وأين نتكيف؟ (Where Plan, Where Adapt?)",
            en: "Decision guide: Where Plan, Where Adapt?",
          },
          headers: {
            ar: ["الحالة", "القرار", "السبب"],
            en: ["Situation", "Decision", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "بنية تحتية واضحة وبرمجية غير مؤكدة",
                "هجين: مراحل للثابت وسبرنتات للبرمجية",
                "كل جزء بحسب يقينه",
              ],
              cellsEn: [
                "Clear infrastructure, uncertain software",
                "Hybrid: phases for fixed, sprints for software",
                "Each part by its certainty",
              ],
            },
            {
              cellsAr: [
                "نطاق ثابت تعاقديًا",
                "تحكم تغيير صارم وWBS",
                "العقد يحكم المقايضة",
              ],
              cellsEn: [
                "Contractually fixed scope",
                "Strict change control and WBS",
                "Contract governs trade-off",
              ],
            },
            {
              cellsAr: [
                "مسار حرج يتأخر",
                "تسريع أو إعادة تسلسل بوعي كلفة",
                "تأخيره يؤخر المشروع",
              ],
              cellsEn: [
                "Critical path delays",
                "Crash or resequence with cost awareness",
                "Its delay delays project",
              ],
            },
            {
              cellsAr: [
                "CPI أقل من واحد",
                "كلفة أعلى من قيمة منجزة؛ تدخل",
                "إنذار ميزانية مبكر",
              ],
              cellsEn: [
                "CPI below one",
                "Cost above earned value; intervene",
                "Early budget warning",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "خطأ: هجين يعني فوضى (Mistake: Hybrid Means Chaos)",
            en: "Mistake: Hybrid Means Chaos",
          },
          body: {
            ar: "الهجين تصميم واعٍ بحدود وحوكمة لكل جزء.",
            en: "Hybrid is conscious design with boundaries and governance per part.",
          },
        },
      },
      {
        title: {
          ar: "جدول ومسار حرج وقيمة مكتسبة (Schedule Critical Path Earned Value)",
          en: "Schedule Critical Path Earned Value",
        },
        paragraphs: {
          ar: [
            "أطول سلسلة اعتماديات تحدد أقصر زمن مشروع؛ تأخيرها يؤخر النهاية. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: zero float.",
            "مقارنة قيمة العمل المنجز بالمخطط والتكلفة الفعلية لكشف انحراف جدول وميزانية. حوّل القيمة المكتسبة (Earned Value) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: CPI SPI.",
          ],
          en: [
            "Longest dependency chain determining shortest project duration; delaying it delays finish. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: zero float.",
            "Comparing value of work done with planned and actual cost to reveal schedule and budget variance. Turn earned value into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: CPI SPI.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# Project Charter and Control Plan\n\n## Problem / المشكلة\n- User and context:\n- Evidence:\n- Desired outcome:\n\n## Decision / القرار\n- Critical Path: \n- Earned Value: \n- Alternatives rejected and why:\n\n## Next check / الفحص التالي\n- Owner:\n- Date:\n- Metric or acceptance evidence:",
          explanation: {
            ar: "قالب عمل قابل للنسخ إلى أداة الفريق؛ املأه بالدليل لا بالانطباعات.",
            en: "A copy-ready working template for the team tool; fill it with evidence, not impressions.",
          },
          expectedOutput: "# Project Charter and Control Plan",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خطأ: WBS قائمة مهام عشوائية (Mistake: WBS as Random Task List)",
            en: "Mistake: WBS as Random Task List",
          },
          body: {
            ar: "WBS يفكك نطاقًا ومخرجات قبل أنشطة وجدول.",
            en: "WBS decomposes scope and deliverables before activities and schedule.",
          },
        },
      },
      {
        title: {
          ar: "هجين وعقود (Hybrid and Contracts)",
          en: "Hybrid and Contracts",
        },
        paragraphs: {
          ar: [
            "نطاق وسعر متفقان، مناسب لعمل واضح ومخاطر مفهومة، خطير مع عدم يقين عالٍ. قبل التنفيذ صِغ المشكلة والمتأثر والدليل الحالي وأصغر خطوة تكشف إن كنا على صواب. مثال: fixed scope.",
            "دمج تخطيط مرحلي للثوابت مع تكرار رشيق للمكونات غير المؤكدة. حوّل النهج الهجين (Hybrid Approach) إلى مخرج قابل للفحص: قرار مكتوب أو نموذج قابل للتجربة أو قياس قبل/بعد. مثال: plan + iterate.",
          ],
          en: [
            "Agreed scope and price, fitting clear work and understood risk, dangerous with high uncertainty. Before execution, state the problem, who is affected, current evidence, and the smallest step revealing whether we are right. Example: fixed scope.",
            "Blending phased planning for fixed elements with agile iteration for uncertain components. Turn hybrid approach into an inspectable output: a written decision, testable prototype, or before/after measurement. Example: plan + iterate.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Delivery checklist: evidence before claiming done\nchecks = ['Project Charter', 'Work Breakdown Structure', 'Critical Path', 'Earned Value', 'Fixed-Price Contract', 'Hybrid Approach']\nfor item in checks:\n    print('[ ]', item, '- attach evidence')\nprint('ready when every item has evidence')",
          explanation: {
            ar: "قائمة تحقق صغيرة تمنع إعلان الاكتمال دون دليل قابل للفحص.",
            en: "A small checklist preventing a done claim without inspectable evidence.",
          },
          expectedOutput: "[ ] Project Charter - attach evidence\n[ ] Work Breakdown Structure - attach evidence\n[ ] Critical Path - attach evidence\n[ ] Earned Value - attach evidence\n[ ] Fixed-Price Contract - attach evidence\n[ ] Hybrid Approach - attach evidence\nready when every item has evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خطأ: نسبة إنجاز بلا قيمة مكتسبة (Mistake: Percent Complete Without Earned Value)",
            en: "Mistake: Percent Complete Without Earned Value",
          },
          body: {
            ar: "النسبة الذاتية تخفي انحراف كلفة وجدول.",
            en: "Subjective percent hides cost and schedule variance.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: هجين يعني فوضى (Mistake: Hybrid Means Chaos)",
          en: "Mistake: Hybrid Means Chaos",
        },
        body: {
          ar: "الهجين تصميم واعٍ بحدود وحوكمة لكل جزء.",
          en: "Hybrid is conscious design with boundaries and governance per part.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: WBS قائمة مهام عشوائية (Mistake: WBS as Random Task List)",
          en: "Mistake: WBS as Random Task List",
        },
        body: {
          ar: "WBS يفكك نطاقًا ومخرجات قبل أنشطة وجدول.",
          en: "WBS decomposes scope and deliverables before activities and schedule.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "خطأ: نسبة إنجاز بلا قيمة مكتسبة (Mistake: Percent Complete Without Earned Value)",
          en: "Mistake: Percent Complete Without Earned Value",
        },
        body: {
          ar: "النسبة الذاتية تخفي انحراف كلفة وجدول.",
          en: "Subjective percent hides cost and schedule variance.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: WBS ومسار حرج (Exercise: WBS and Critical Path)",
          en: "Exercise: WBS and Critical Path",
        },
        prompt: {
          ar: "فكك مشروع ترحيل نظام واحسب مسارًا حرجًا بسيطًا.",
          en: "Decompose system migration and calculate simple critical path.",
        },
        requirements: {
          ar: ["حزم عمل واعتماديات.", "أطول سلسلة."],
          en: ["Work packages and dependencies.", "Longest chain."],
        },
        hint: {
          ar: "ابدأ بالمخرجات.",
          en: "Start deliverables.",
        },
        solution: {
          language: "python",
          code: "paths={'A-B-D':3+5+2,'A-C-D':3+2+2}\nfor name,days in paths.items(): print(name,days)\nprint('critical',max(paths,key=paths.get))",
          explanation: {
            ar: "المسار الحرج يحكم الزمن.",
            en: "Critical path governs time.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قيمة مكتسبة (Exercise: Earned Value)",
          en: "Exercise: Earned Value",
        },
        prompt: {
          ar: "احسب CPI وSPI من PV وEV وAC وفسرهما.",
          en: "Calculate CPI and SPI from PV, EV, AC and interpret.",
        },
        requirements: {
          ar: ["صيغ صحيحة.", "قرار تصحيحي."],
          en: ["Correct formulas.", "Corrective decision."],
        },
        hint: {
          ar: "CPI=EV/AC وSPI=EV/PV.",
          en: "CPI=EV/AC, SPI=EV/PV.",
        },
        solution: {
          language: "python",
          code: "PV,EV,AC=100,80,95\nprint('CPI',round(EV/AC,2),'SPI',round(EV/PV,2))",
          explanation: {
            ar: "الأقل من واحد إنذار.",
            en: "Below one is warning.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ميثاق المشروع (Project Charter): وثيقة تفويض تحدد غرضًا وراعيًا ومديرًا وحدودًا ومعايير نجاح عالية المستوى.",
      "هيكل تجزئة العمل (Work Breakdown Structure): تفكيك هرمي لنطاق المشروع إلى حزم عمل قابلة للإدارة والتقدير والمسؤولية.",
      "المسار الحرج (Critical Path): أطول سلسلة اعتماديات تحدد أقصر زمن مشروع؛ تأخيرها يؤخر النهاية.",
      "القيمة المكتسبة (Earned Value): مقارنة قيمة العمل المنجز بالمخطط والتكلفة الفعلية لكشف انحراف جدول وميزانية.",
      "العقد ثابت السعر (Fixed-Price Contract): نطاق وسعر متفقان، مناسب لعمل واضح ومخاطر مفهومة، خطير مع عدم يقين عالٍ.",
    ],
    takeawaysEn: [
      "Project Charter: Authorizing document defining purpose, sponsor, manager, boundaries, high-level success criteria.",
      "Work Breakdown Structure: Hierarchical decomposition of project scope into manageable, estimable, ownable work packages.",
      "Critical Path: Longest dependency chain determining shortest project duration; delaying it delays finish.",
      "Earned Value: Comparing value of work done with planned and actual cost to reveal schedule and budget variance.",
      "Fixed-Price Contract: Agreed scope and price, fitting clear work and understood risk, dangerous with high uncertainty.",
    ],
    glossary: [
      {
        term: "ميثاق المشروع (Project Charter)",
        definition: {
          ar: "وثيقة تفويض تحدد غرضًا وراعيًا ومديرًا وحدودًا ومعايير نجاح عالية المستوى.",
          en: "Authorizing document defining purpose, sponsor, manager, boundaries, high-level success criteria.",
        },
      },
      {
        term: "هيكل تجزئة العمل (Work Breakdown Structure)",
        definition: {
          ar: "تفكيك هرمي لنطاق المشروع إلى حزم عمل قابلة للإدارة والتقدير والمسؤولية.",
          en: "Hierarchical decomposition of project scope into manageable, estimable, ownable work packages.",
        },
      },
      {
        term: "المسار الحرج (Critical Path)",
        definition: {
          ar: "أطول سلسلة اعتماديات تحدد أقصر زمن مشروع؛ تأخيرها يؤخر النهاية.",
          en: "Longest dependency chain determining shortest project duration; delaying it delays finish.",
        },
      },
      {
        term: "القيمة المكتسبة (Earned Value)",
        definition: {
          ar: "مقارنة قيمة العمل المنجز بالمخطط والتكلفة الفعلية لكشف انحراف جدول وميزانية.",
          en: "Comparing value of work done with planned and actual cost to reveal schedule and budget variance.",
        },
      },
      {
        term: "العقد ثابت السعر (Fixed-Price Contract)",
        definition: {
          ar: "نطاق وسعر متفقان، مناسب لعمل واضح ومخاطر مفهومة، خطير مع عدم يقين عالٍ.",
          en: "Agreed scope and price, fitting clear work and understood risk, dangerous with high uncertainty.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Earned value indicators\nPV, EV, AC = 100, 80, 95\nprint('CPI:', round(EV/AC, 2))\nprint('SPI:', round(EV/PV, 2))\nprint('over budget and behind schedule')",
    quiz: [
      {
        questionAr: "CPI=0.8 وSPI=0.9. القراءة؟",
        questionEn: "CPI=0.8, SPI=0.9. Reading?",
        optionsAr: [
          "فوق الميزانية ومتأخر عن الجدول",
          "تحت الميزانية ومتقدم",
          "مثالي",
          "لا معنى",
        ],
        optionsEn: [
          "Over budget and behind schedule",
          "Under budget ahead",
          "Perfect",
          "Meaningless",
        ],
        answer: 0,
        explanationAr: "القيمة المكتسبة تكشف انحرافين.",
        explanationEn: "Earned value reveals both variances.",
      },
      {
        questionAr: "جزء ثابت وجزء غير مؤكد. نهج؟",
        questionEn: "Fixed part and uncertain part. Approach?",
        optionsAr: [
          "Agile للكل قسرًا",
          "هجين مصمم بحدود واضحة",
          "شلال للكل قسرًا",
          "لا إدارة",
        ],
        optionsEn: [
          "Force Agile all",
          "Designed hybrid with clear boundaries",
          "Force waterfall all",
          "No management",
        ],
        answer: 1,
        explanationAr: "اليقين يحدد النهج.",
        explanationEn: "Certainty determines approach.",
      },
      {
        questionAr: "تأخير نشاط على مسار حرج بلا هامش. الأثر؟",
        questionEn: "Delay critical activity with no float. Effect?",
        optionsAr: [
          "لا أثر",
          "يسرع المشروع",
          "تأخير نهاية المشروع غالبًا",
          "يخفض كلفة حتمًا",
        ],
        optionsEn: [
          "No effect",
          "Speeds project",
          "Usually delays project finish",
          "Certainly cuts cost",
        ],
        answer: 2,
        explanationAr: "المسار الحرج أطول سلسلة.",
        explanationEn: "Critical path is longest chain.",
      },
      {
        questionAr: "عقد ثابت سعر ونطاق غامض. الخطر؟",
        questionEn: "Fixed-price contract, vague scope. Risk?",
        optionsAr: [
          "يقين كامل",
          "مرونة مجانية",
          "لا خطر",
          "نزاعات وتغييرات مكلفة وجودة مهددة",
        ],
        optionsEn: [
          "Full certainty",
          "Free flexibility",
          "No risk",
          "Disputes, costly changes, threatened quality",
        ],
        answer: 3,
        explanationAr: "عدم اليقين لا يختفي بالعقد.",
        explanationEn: "Uncertainty does not vanish by contract.",
      },
    ],
  },
];
