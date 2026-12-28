import type { CourseLesson } from "@/data/course-types";

export const azureUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "azure-governance-policy-cost-management",
    titleAr:
      "الحوكمة والسياسات وإدارة الكلفة: Azure Policy والامتثال والميزانيات (Governance, Azure Policy & Cost Management)",
    titleEn: "Governance and cost: Azure Policy, compliance, and budgets",
    summaryAr:
      "حوكمة تمنع الخطأ قبل حدوثه: سياسات Azure (Azure Policy) ومبادرات (Initiatives) وامتثال (Compliance)، وحواجز كلفة بميزانيات (Budgets) وتنبيهات وإدارة كلفة (Cost Management)، ومستشار Azure (Azure Advisor) ووسوم إلزامية وأقفال، حتى تبقى بيئة كبيرة آمنة ومفهومة الفاتورة.",
    summaryEn:
      "Governance that prevents mistakes before they happen: Azure Policy, Initiatives, and Compliance, cost guardrails with Budgets, alerts, and Cost Management, plus Azure Advisor, mandatory tags, and locks, keeping a large environment safe with an understandable bill.",
    duration: "60 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/azure/governance/policy/overview",
    prerequisitesAr: [
      "أساسيات حاسوب وشبكات: خادم (Server) وعنوان IP وزمن استجابة (Latency).",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Computer and networking basics: server, IP address, and latency.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "التمييز بين RBAC (من يفعل) وAzure Policy (ما يُسمح به).",
      "كتابة تعيين سياسة (Policy Assignment) بتأثير منع أو تدقيق أو إصلاح.",
      "تجميع سياسات في مبادرة (Initiative) لمعيار امتثال كامل.",
      "ضبط ميزانيات (Budgets) وتنبيهات كلفة قبل صدمة الفاتورة.",
      "قراءة تقارير إدارة الكلفة (Cost Management) بالوسوم والاشتراكات.",
    ],
    objectivesEn: [
      "Distinguish RBAC (who acts) from Azure Policy (what is allowed).",
      "Assign a policy with deny, audit, or remediate effect.",
      "Group policies into an Initiative for a full compliance standard.",
      "Set Budgets and cost alerts before bill shock.",
      "Read Cost Management reports by tags and subscriptions.",
    ],
    explanationAr: [
      "RBAC يقرر من يستطيع الفعل، وسياسات Azure (Azure Policy) تقرر ما يُسمح بفعله أصلًا: حتى المالك لا ينشئ آلة في منطقة محظورة أو تخزينًا عامًا إن منعته سياسة. تعريف السياسة (Policy Definition) قاعدة بشرط وتأثير، وتعيينها (Assignment) على نطاق، ومبادرة (Initiative) مجموعة تعريفات لمعيار كامل كأمن أساسي أو امتثال تنظيمي. لوحة الامتثال (Compliance) تريك الموارد المخالفة باستمرار لا مرة واحدة.",
      "تأثيرات السياسة درجات: تدقيق (Audit) يرصد فقط، ومنع (Deny) يرفض الإنشاء، وإلحاق أو تعديل (Append/Modify) يضيف وسمًا أو إعدادًا تلقائيًا، ونشر عند عدم الامتثال (DeployIfNotExists) يصلح كتفعيل تشخيصات، وتدقيق عند عدم الوجود (AuditIfNotExists) ينبه لغياب مرافق. ابدأ بالتدقيق لترى الواقع، ثم امنع الجديد، ثم أصلح القديم بمهام إصلاح (Remediation Tasks) بهوية مُدارة.",
      "إدارة الكلفة (Cost Management) تجيب: كم ننفق، على ماذا، ومن المسؤول؟ تحليل الكلفة (Cost Analysis) يقطع الفاتورة بالاشتراك والمجموعة والخدمة والوسم والمنطقة، والميزانيات (Budgets) تنبه عند نسب من حد شهري قبل تجاوزه، وتنبيهات الشذوذ تكشف قفزة غير معتادة. الميزانية تنبيه لا سقف صلب في اشتراكات الدفع عند الاستخدام، فالحاجز الحقيقي سياسات تمنع الأحجام الغالية وبيئات تجربة تُحذف تلقائيًا.",
      "مستشار Azure (Azure Advisor) يراجع بيئتك باستمرار ويقترح في خمس ركائز: كلفة وموثوقية وأمن وأداء وتميز تشغيلي، كآلة خاملة أو نسخ احتياطي غائب أو منفذ إدارة مفتوح. درجة المستشار (Advisor Score) مؤشر اتجاه لا هدف بحد ذاته. الحوكمة الناضجة حلقة: سياسة تمنع، ومراقبة تكشف، ومستشار يقترح، وفريق يقرر ويوثق الاستثناءات بمدة وانتهاء لا بإعفاء دائم منسي.",
    ],
    explanationEn: [
      "RBAC decides who may act; Azure Policy decides what is allowed at all: even an Owner cannot create a VM in a forbidden Region or public storage if policy denies it. A policy definition is a rule with condition and effect, assigned at a scope; an Initiative groups definitions into a full standard such as a security baseline. The compliance dashboard shows non-compliant resources continuously, not once.",
      "Policy effects are graduated: Audit only reports, Deny rejects creation, Append/Modify adds a tag or setting automatically, DeployIfNotExists remediates such as enabling diagnostics, and AuditIfNotExists flags a missing companion. Start with audit to see reality, then deny new violations, then fix old ones with remediation tasks under a managed identity.",
      "Cost Management answers how much, on what, and who owns it. Cost Analysis slices the bill by subscription, group, service, tag, and Region; Budgets alert at percentages of a monthly limit before exceeding it; anomaly alerts catch unusual spikes. A budget is an alert, not a hard cap, on pay-as-you-go, so the real guardrail is policy denying expensive sizes plus sandbox environments that auto-delete.",
      "Azure Advisor continuously reviews your environment across cost, reliability, security, performance, and operational excellence—an idle VM, missing backup, open management port. Advisor Score is a trend indicator, not a goal itself. Mature governance is a loop: policy prevents, monitoring detects, Advisor suggests, and the team decides, documenting exceptions with expiry rather than forgotten permanent exemptions.",
    ],
    sections: [
      {
        title: {
          ar: "سياسات عملية من اليوم الأول (Day-One Policies)",
          en: "Practical day-one policies",
        },
        paragraphs: {
          ar: [
            "حزمة بداية مجربة: منع المناطق غير المعتمدة، إلزام وسوم البيئة والمالك ومركز الكلفة، منع التخزين العام وHTTPS فقط، منع أحجام آلات غالية في التطوير، إلزام تشفير الأقراص، وتدقيق غياب النسخ الاحتياطي. عيّنها على مجموعة إدارة الإنتاج فترثها الاشتراكات الجديدة فورًا. كل سياسة بلا مالك وسبب موثق تصبح لغزًا يعطله أول مطور مستعجل، فاكتب وصف التعيين كأنه رسالة لفريق المستقبل.",
          ],
          en: [
            "A proven starter pack: deny unapproved Regions, require environment, owner, and cost-center tags, deny public storage and require HTTPS only, deny expensive VM sizes in development, require disk encryption, audit missing backup. Assign at the production management group so new subscriptions inherit instantly. Every policy without an owner and documented reason becomes a riddle the first rushed developer disables, so write the assignment description as a letter to the future team.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az policy assignment list --output table\naz policy state list --resource-group rg-shop-prod \\\n  --query "[].{resource:resourceId,state:complianceState}" --output table',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الحوكمة والسياسات وإدارة الكلفة: Azure Policy والامتثال والميزانيات.",
            en: "A runnable, reviewable practical example for: Governance and cost: Azure Policy, compliance, and budgets.",
          },
          expectedOutput: "Compliant  rg-shop-prod",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "ابدأ بالتدقيق أسبوعًا، ثم امنع؛ المنع المفاجئ يكسر نشرًا لا تعرفه.",
            en: "Audit for a week, then deny; sudden denial breaks deployments you do not know about.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي تأثير سياسة؟ (Decision: Which Effect?)",
            en: "Decision: which policy effect?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "تدقيق (Audit)",
                "فهم الواقع قبل المنع",
                "لا يمنع مخالفة جديدة",
              ],
              cellsEn: [
                "Audit",
                "Understand reality before denying",
                "Does not stop new violations",
              ],
            },
            {
              cellsAr: [
                "منع (Deny)",
                "قاعدة صلبة كمنطقة أو تخزين عام",
                "قد يكسر نشرًا غير متوقع",
              ],
              cellsEn: [
                "Deny",
                "Hard rule like Region or public storage",
                "May break unexpected deployments",
              ],
            },
            {
              cellsAr: [
                "تعديل (Modify)",
                "إضافة وسم أو إعداد تلقائيًا",
                "يحتاج هوية وإصلاحًا للقديم",
              ],
              cellsEn: [
                "Modify",
                "Add a tag or setting automatically",
                "Needs identity and remediation for old",
              ],
            },
            {
              cellsAr: [
                "إعفاء موثق",
                "حاجة مشروعة مؤقتة",
                "يجب أن ينتهي ويُراجع",
              ],
              cellsEn: [
                "Documented exemption",
                "Temporary legitimate need",
                "Must expire and be reviewed",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ميزانيات وتنبيهات بلا صدمة (Budgets & Alerts)",
          en: "Budgets and alerts without shock",
        },
        paragraphs: {
          ar: [
            "ضع ميزانية لكل اشتراك وبيئة بتنبيهات عند 50 و80 و100 بالمئة تصل مالكًا بشريًا لا صندوق بريد مهملًا، وميزانية أصغر صارمة لبيئة التجربة مع حذف تلقائي ليلي. راجع تحليل الكلفة أسبوعيًا بالوسم لتعرف أي مشروع ينمو، واربط النمو بمقياس عمل كطلبات أو مستخدمين حتى تميز نموًا صحيًا من تسريب موارد منسية: أقراص يتيمة وعناوين IP عامة غير مرتبطة ولقطات قديمة.",
          ],
          en: [
            "Set a budget per subscription and environment alerting at 50, 80, and 100 percent to a human owner, not a neglected mailbox, plus a small strict sandbox budget with nightly auto-delete. Review Cost Analysis weekly by tag to see which project grows, and tie growth to a business metric such as orders or users to distinguish healthy growth from forgotten resources: orphaned disks, unattached public IPs, old snapshots.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az consumption budget list --output table\naz costmanagement query --type ActualCost --timeframe MonthToDate \\\n  --dataset-grouping name=ServiceName type=Dimension",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الحوكمة والسياسات وإدارة الكلفة: Azure Policy والامتثال والميزانيات.",
            en: "A runnable, reviewable practical example for: Governance and cost: Azure Policy, compliance, and budgets.",
          },
          expectedOutput: "Virtual Machines  412.30",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "الفاتورة غير المفهومة تبدأ من مورد بلا وسم وبلا مالك.",
            en: "An unexplained bill starts with a resource with no tag and no owner.",
          },
        },
      },
      {
        title: {
          ar: "استثناءات وامتثال تنظيمي (Exemptions & Compliance)",
          en: "Exemptions and regulatory compliance",
        },
        paragraphs: {
          ar: [
            "أحيانًا يتعارض معيار مع حاجة مشروعة: تطبيق قديم يحتاج منطقة أو إعدادًا ممنوعًا. إعفاء السياسة (Policy Exemption) يوثق السبب والمالك وتاريخ انتهاء، فيبقى الاستثناء مرئيًا في لوحة الامتثال بدل تعطيل السياسة كلها. مبادرات الامتثال الجاهزة لمعايير كـISO وPCI تربط سياسات كثيرة بضوابطها، لكنها أداة قياس لا شهادة: الامتثال الحقيقي عملية ووثائق ومراجعة بشرية فوق لوحة خضراء.",
          ],
          en: [
            "Sometimes a standard conflicts with a legitimate need: a legacy app needs a forbidden Region or setting. A policy exemption documents reason, owner, and expiry, keeping the exception visible in compliance instead of disabling the whole policy. Built-in regulatory initiatives for ISO or PCI map many policies to controls, but they are measurement tools, not certificates: real compliance is process, documentation, and human review above a green dashboard.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az policy exemption list --output table\naz policy assignment list --query "[].{name:name,scope:scope}" --output table',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الحوكمة والسياسات وإدارة الكلفة: Azure Policy والامتثال والميزانيات.",
            en: "A runnable, reviewable practical example for: Governance and cost: Azure Policy, compliance, and budgets.",
          },
          expectedOutput: "legacy-region-exemption  expires 2027-03-01",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "إعفاء بلا تاريخ انتهاء سياسة ملغاة بصمت.",
            en: "An exemption without expiry is a silently repealed policy.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سياسات منع مفاجئة بلا تدقيق سابق",
          en: "Mistake: sudden deny policies without prior audit",
        },
        body: {
          ar: "تكسر نشرات إنتاج لا تعرفها؛ رصد ثم منع ثم إصلاح.",
          en: "They break production deployments you do not know; audit, then deny, then remediate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار الميزانية سقف إنفاق صلبًا",
          en: "Mistake: treating a budget as a hard spending cap",
        },
        body: {
          ar: "الميزانية تنبه ولا توقف؛ الحاجز سياسة وحذف تجربة وتنبيه بشري.",
          en: "Budgets alert, they do not stop; guardrails are policy, sandbox deletion, and human alerts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعفاءات دائمة منسية",
          en: "Mistake: forgotten permanent exemptions",
        },
        body: {
          ar: "تفرغ الحوكمة من معناها؛ كل إعفاء بمالك وانتهاء ومراجعة.",
          en: "They empty governance of meaning; every exemption needs owner, expiry, review.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حزمة حوكمة لبيئة إنتاج (Governance Pack)",
          en: "Exercise: governance pack for production",
        },
        prompt: {
          ar: "اختر خمس سياسات بتأثيراتها ونطاقاتها وميزانية بتنبيهات ووسومًا إلزامية، وبرر كل اختيار.",
          en: "Choose five policies with effects and scopes, a budget with alerts, and mandatory tags; justify each.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nDeny: unapproved Regions, public storage\nModify: inherit env/owner tags from resource group\nAudit: missing backup, open management ports\nBudget: prod 1000/mo alerts 50/80/100 to owner\nEOF",
          explanation: {
            ar: "حوكمة تمنع وترصد وتنبه بتوازن.",
            en: "Governance that prevents, detects, and alerts in balance.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حقق في قفزة فاتورة (Investigate a Bill Spike)",
          en: "Exercise: investigate a bill spike",
        },
        prompt: {
          ar: "فاتورة قفزت 60 بالمئة شهرًا: رتب خطوات تحليل بالخدمة والوسم والمنطقة والموارد المنسية حتى السبب.",
          en: "A bill jumped 60 percent in a month: order analysis steps by service, tag, Region, and forgotten resources to the cause.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "az costmanagement query --type ActualCost --timeframe MonthToDate \\\n  --dataset-grouping name=ResourceGroupName type=Dimension\naz disk list --query \"[?diskState=='Unattached'].name\" --output table",
          explanation: {
            ar: "تحقيق كلفة من الأكبر إلى المنسي.",
            en: "Cost investigation from largest to forgotten.",
          },
        },
      },
    ],
    takeawaysAr: [
      "RBAC من يفعل، وPolicy ما يُسمح به أصلًا.",
      "تدقيق ثم منع ثم إصلاح ترتيب آمن.",
      "الميزانية تنبيه لا سقف، والحاجز سياسة وأتمتة.",
      "الوسوم الإلزامية تجعل الفاتورة قابلة للمساءلة.",
      "كل إعفاء بمالك وسبب وتاريخ انتهاء.",
    ],
    takeawaysEn: [
      "RBAC is who acts; Policy is what is allowed at all.",
      "Audit, then deny, then remediate is the safe order.",
      "A budget alerts, not caps; guardrails are policy and automation.",
      "Mandatory tags make the bill accountable.",
      "Every exemption needs owner, reason, and expiry.",
    ],
    glossary: [
      {
        term: "سياسات Azure (Azure Policy)",
        definition: {
          ar: "خدمة قواعد تمنع أو تدقق أو تصلح تهيئات الموارد.",
          en: "Rules service that denies, audits, or remediates resource configuration.",
        },
      },
      {
        term: "مبادرة (Initiative)",
        definition: {
          ar: "مجموعة تعريفات سياسة لمعيار امتثال واحد.",
          en: "A set of policy definitions for one compliance standard.",
        },
      },
      {
        term: "امتثال (Compliance)",
        definition: {
          ar: "حالة مطابقة الموارد للسياسات المعينة عليها.",
          en: "State of resources matching their assigned policies.",
        },
      },
      {
        term: "ميزانية (Budget)",
        definition: {
          ar: "حد كلفة بتنبيهات عند نسب منه قبل تجاوزه.",
          en: "Cost limit alerting at percentages before it is exceeded.",
        },
      },
      {
        term: "مستشار Azure (Azure Advisor)",
        definition: {
          ar: "توصيات مستمرة في كلفة وموثوقية وأمن وأداء وتشغيل.",
          en: "Continuous recommendations across cost, reliability, security, performance, operations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: governance and cost at a glance\naz policy assignment list --output table\naz consumption budget list --output table\naz advisor recommendation list --output table",
    quiz: [
      {
        questionAr:
          "حتى مالك الاشتراك يجب ألا ينشئ تخزينًا عامًا أبدًا. الأداة الصحيحة؟",
        questionEn:
          "Even a subscription Owner must never create public storage. Correct tool?",
        optionsAr: [
          "دور RBAC أضيق للمالك",
          "وسم تحذيري على التخزين",
          "تنبيه بريدي بعد الإنشاء",
          "سياسة Azure بتأثير منع على نطاق مجموعة الإدارة",
        ],
        optionsEn: [
          "A narrower RBAC role for the Owner",
          "A warning tag on storage",
          "An email alert after creation",
          "Azure Policy with deny effect at management-group scope",
        ],
        answer: 3,
        explanationAr: "Policy تقرر ما يُسمح به أصلًا فوق صلاحيات RBAC.",
        explanationEn:
          "Policy decides what is allowed at all, above RBAC permissions.",
      },
      {
        questionAr:
          "فريق يريد فهم مخالفاته الحالية قبل منع أي نشر. تأثير البداية؟",
        questionEn:
          "A team wants to understand current violations before blocking deployments. Starting effect?",
        optionsAr: [
          "منع فوري على كل شيء",
          "حذف الموارد المخالفة",
          "تدقيق (Audit) ثم منع بعد الإصلاح",
          "إعفاء دائم للجميع",
        ],
        optionsEn: [
          "Immediate deny on everything",
          "Delete non-compliant resources",
          "Audit first, then deny after remediation",
          "Permanent exemption for everyone",
        ],
        answer: 2,
        explanationAr: "التدقيق يكشف الواقع بلا كسر، ثم يأتي المنع.",
        explanationEn: "Audit reveals reality without breaking; deny follows.",
      },
      {
        questionAr:
          "ميزانية شهرية وصلت 100 بالمئة والموارد ما زالت تعمل وتُفوتر. التفسير؟",
        questionEn:
          "A monthly budget hit 100 percent and resources still run and bill. Explanation?",
        optionsAr: [
          "خطأ في الفوترة حتمًا",
          "الميزانية تنبيه لا سقف صلب في الدفع عند الاستخدام",
          "الموارد مجانية بعد الميزانية",
          "التنبيه أوقف الفوترة",
        ],
        optionsEn: [
          "Certainly a billing error",
          "A budget is an alert, not a hard cap, on pay-as-you-go",
          "Resources are free after the budget",
          "The alert stopped billing",
        ],
        answer: 1,
        explanationAr: "الحاجز الحقيقي سياسات وأتمتة حذف وتنبيه بشري مبكر.",
        explanationEn:
          "Real guardrails are policy, deletion automation, and early human alerts.",
      },
      {
        questionAr:
          "تطبيق قديم يحتاج استثناء منطقة لثلاثة أشهر. التصرف الحوكمي الصحيح؟",
        questionEn:
          "A legacy app needs a Region exception for three months. Correct governance action?",
        optionsAr: [
          "إعفاء سياسة موثق بمالك وسبب وتاريخ انتهاء",
          "تعطيل السياسة عن كل الشركة",
          "تجاهل الامتثال",
          "إعفاء دائم بلا مراجعة",
        ],
        optionsEn: [
          "A documented policy exemption with owner, reason, and expiry",
          "Disable the policy company-wide",
          "Ignore compliance",
          "Permanent exemption without review",
        ],
        answer: 0,
        explanationAr: "الإعفاء المؤقت يبقي الاستثناء مرئيًا ومحدودًا.",
        explanationEn:
          "A temporary exemption keeps the exception visible and bounded.",
      },
    ],
  },
  {
    slug: "azure-virtual-machines-scale-sets",
    titleAr:
      "الآلات الافتراضية ومجموعات المقياس: حوسبة IaaS بتوافر وتوسع (Virtual Machines & Scale Sets)",
    titleEn:
      "Virtual machines and scale sets: IaaS compute with availability and scaling",
    summaryAr:
      "حوسبة البنية كخدمة (IaaS) في Azure: عائلات أحجام الآلات الافتراضية (VM Sizes) والصور (Images) والأقراص وشبكاتها، ومجموعات التوافر (Availability Sets) ومناطق التوافر، ومجموعات مقياس الآلات (VM Scale Sets) والتوسع التلقائي (Autoscale)، والوصول الآمن عبر Bastion وتحديثات ونسخ احتياطي.",
    summaryEn:
      "IaaS compute in Azure: VM size families, images, disks and networking, Availability Sets and Zones, VM Scale Sets and Autoscale, secure access via Bastion, patching, and backup.",
    duration: "60 دقيقة",
    source: "https://learn.microsoft.com/en-us/azure/virtual-machines/overview",
    prerequisitesAr: [
      "أساسيات حاسوب وشبكات: خادم (Server) وعنوان IP وزمن استجابة (Latency).",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Computer and networking basics: server, IP address, and latency.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "اختيار عائلة حجم آلة (VM Size Family) بحسب عبء العمل.",
      "نشر آلة بصورة (Image) وقرص وشبكة ومفاتيح SSH آمنة.",
      "التمييز بين مجموعة توافر (Availability Set) ومناطق توافر (AZs).",
      "بناء مجموعة مقياس (Scale Set) بتوسع تلقائي خلف موازن حمل.",
      "إدارة تحديثات ونسخ احتياطي ووصول Bastion دون منافذ مفتوحة.",
    ],
    objectivesEn: [
      "Choose a VM size family by workload.",
      "Deploy a VM with image, disk, network, and secure SSH keys.",
      "Distinguish Availability Sets from Availability Zones.",
      "Build a Scale Set with autoscale behind a load balancer.",
      "Manage patching, backup, and Bastion access without open ports.",
    ],
    explanationAr: [
      "الآلة الافتراضية (Virtual Machine) خادم كامل بنظام تشغيل تديره أنت: تحديثاته وتحصينه وبرمجياته. عائلات الأحجام تخاطب عبءًا: عامة الغرض (D) توازن معالج وذاكرة، ومحسنة حساب (F) لمعالج عالٍ، ومحسنة ذاكرة (E) لقواعد بيانات، وتخزين (L) لإدخال وإخراج عالٍ، وGPU لأعمال ذكاء اصطناعي، واقتصادية (B) قابلة للاندفاع لأحمال متقطعة. الحجم الخاطئ كلفة أو اختناق، وقابل للتغيير لاحقًا بإعادة تشغيل غالبًا.",
      "صورة الآلة (Image) قالب نظام التشغيل: صور سوق (Marketplace) جاهزة، أو صورة مخصصة من آلة ذهبية، أو معرض حوسبة Azure (Azure Compute Gallery) لنسخ صورك عبر المناطق بإصدارات. قرص نظام التشغيل وأقراص بيانات (Managed Disks) منفصلة عن الآلة وتعيش بعدها، وبيانات مخصصة (Custom Data) وملحقات (Extensions) تهيئ الآلة عند أول إقلاع كتثبيت وكيل مراقبة أو خادم ويب، فتصبح الآلة قابلة لإعادة الإنشاء لا تحفة يدوية.",
      "التوافر درجات: مجموعة التوافر (Availability Set) توزع الآلات على مجالات خطأ (Fault Domains) وتحديث (Update Domains) داخل مركز بيانات واحد فتحمي من عطل رف وصيانة مضيف. مناطق التوافر (Availability Zones) مراكز بيانات منفصلة فتحمي من عطل مركز كامل، وهي الخيار الإنتاجي الأقوى حيث تتوفر. آلة واحدة مهما كبرت نقطة فشل واحدة، واتفاقية مستوى خدمة (SLA) Azure تعكس ذلك رقميًا.",
      "مجموعة مقياس الآلات (VM Scale Set) أسطول آلات متماثلة خلف موازن حمل تُنشأ من صورة واحدة وتتوسع وتنكمش بقواعد توسع تلقائي (Autoscale) على معالج أو طلبات أو جدول. تحديثاتها متدرجة (Rolling Upgrades) بفحص صحة، وآلاتها عديمة الحالة تحمل الجلسات خارجها. هي جسر IaaS إلى مرونة السحابة: تحكم كامل بنظام التشغيل مع توسع منصة مُدارة.",
    ],
    explanationEn: [
      "A Virtual Machine is a full server whose OS you manage: patching, hardening, software. Size families target workloads: general purpose (D) balances CPU and memory, compute optimized (F) for high CPU, memory optimized (E) for databases, storage (L) for high IO, GPU for AI, burstable (B) for intermittent loads. Wrong size means cost or bottleneck, and resizing later usually needs a restart.",
      "A VM image is the OS template: ready Marketplace images, a custom image from a golden VM, or Azure Compute Gallery replicating your images across Regions with versions. OS and data managed disks are separate from the VM and outlive it, and custom data plus extensions configure first boot—monitoring agent, web server—making the VM recreatable, not a handcrafted artifact.",
      "Availability is graduated: an Availability Set spreads VMs across fault and update domains inside one data center, protecting from rack failure and host maintenance. Availability Zones are separate data centers, protecting from a whole facility failure—the stronger production choice where available. One VM, however large, is a single point of failure, and Azure SLA reflects that numerically.",
      "A VM Scale Set is a fleet of identical VMs behind a load balancer from one image, scaling out and in by autoscale rules on CPU, requests, or schedule. Upgrades roll with health checks, and stateless instances keep sessions outside. It bridges IaaS to cloud elasticity: full OS control with managed-platform scaling.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار الحجم وقياسه (Sizing & Benchmarking)",
          en: "Choosing and measuring size",
        },
        paragraphs: {
          ar: [
            "ابدأ من عبء العمل لا من أكبر حجم: تطبيق ويب صغير على حجم عام متوسط، وقاعدة ذاكرة على عائلة E، ومعالجة دفعات على F أو Spot رخيص قابل للمقاطعة. راقب معالجًا وذاكرة وقرصًا وشبكة أسبوعًا حقيقيًا ثم صغّر أو كبّر ببيانات، فالآلات الخاملة والمفرطة الحجم أكبر هدر سحابي. آلات Spot بخصم كبير مقابل استرداد Azure لها عند الحاجة، تناسب دفعات تتحمل المقاطعة لا إنتاجًا حساسًا.",
          ],
          en: [
            "Start from workload, not biggest size: a small web app on medium general purpose, a memory database on E family, batch processing on F or cheap interruptible Spot. Monitor CPU, memory, disk, and network for a real week, then resize with data; idle and oversized VMs are the biggest cloud waste. Spot VMs offer deep discounts for Azure reclaiming them, fitting interruptible batch, not sensitive production.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az vm list-sizes --location uaenorth --output table\naz vm create -g rg-shop-prod -n vm-web-1 --image Ubuntu2404 \\\n  --size Standard_D2s_v5 --zone 1 --generate-ssh-keys \\\n  --public-ip-address "" --nsg ""',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الآلات الافتراضية ومجموعات المقياس: حوسبة IaaS بتوافر وتوسع.",
            en: "A runnable, reviewable practical example for: Virtual machines and scale sets: IaaS compute with availability and scaling.",
          },
          expectedOutput: "vm-web-1  Succeeded",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "آلة بلا عنوان عام وخلف موازن حمل وباستيون أأمن من آلة مكشوفة بمنفذ SSH للعالم.",
            en: "A VM with no public IP behind a load balancer and Bastion is safer than SSH open to the world.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي نمط حوسبة؟ (Decision: Which Compute Pattern?)",
            en: "Decision: which compute pattern?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: ["آلة واحدة", "تجربة أو عبء خاص صغير", "نقطة فشل واحدة"],
              cellsEn: [
                "Single VM",
                "Experiment or small special workload",
                "Single point of failure",
              ],
            },
            {
              cellsAr: [
                "آلات بمجموعة توافر",
                "حماية رف وصيانة داخل مركز",
                "لا تحمي من عطل مركز كامل",
              ],
              cellsEn: [
                "VMs in availability set",
                "Rack and maintenance protection in one facility",
                "No whole-facility protection",
              ],
            },
            {
              cellsAr: [
                "آلات عبر مناطق توافر",
                "إنتاج يهمه التوافر العالي",
                "كلفة نسخ إضافية",
              ],
              cellsEn: [
                "VMs across AZs",
                "Production caring about high availability",
                "Extra instance cost",
              ],
            },
            {
              cellsAr: [
                "مجموعة مقياس وتوسع",
                "حمل متغير وتطبيق عديم حالة",
                "يحتاج صورة وأتمتة ناضجة",
              ],
              cellsEn: [
                "Scale set with autoscale",
                "Variable load, stateless app",
                "Needs image and mature automation",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "وصول آمن وتحديثات (Bastion & Patching)",
          en: "Secure access and patching",
        },
        paragraphs: {
          ar: [
            "Azure Bastion قفزة مُدارة عبر المتصفح إلى آلاتك الخاصة دون عنوان عام أو منفذ إدارة مفتوح، مع تسجيل جلسات وصلاحيات Entra. إدارة التحديثات (Update Manager) تجدول رقع نظام التشغيل بنوافذ صيانة وتقارير امتثال، لأن آلة IaaS غير محدثة مسؤوليتك في نموذج المسؤولية المشتركة. أغلق منافذ RDP وSSH عن الإنترنت بقواعد مجموعة أمن شبكة (NSG) واعتبر أي فتح مؤقت دينًا يغلق في اليوم نفسه.",
          ],
          en: [
            "Azure Bastion is a managed jump through the browser to private VMs with no public IP or open management port, with session recording and Entra permissions. Update Manager schedules OS patches with maintenance windows and compliance reports, because an unpatched IaaS VM is your shared-responsibility duty. Close RDP and SSH to the internet with NSG rules and treat any temporary opening as debt closed the same day.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az network bastion list -g rg-shop-prod --output table\naz vm run-command invoke -g rg-shop-prod -n vm-web-1 \\\n  --command-id RunShellScript --scripts "uptime && df -h /"',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الآلات الافتراضية ومجموعات المقياس: حوسبة IaaS بتوافر وتوسع.",
            en: "A runnable, reviewable practical example for: Virtual machines and scale sets: IaaS compute with availability and scaling.",
          },
          expectedOutput: "up 12 days, load average: 0.42",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "منفذ إدارة مفتوح للإنترنت يُمسح ويُهاجم خلال دقائق من إنشائه.",
            en: "An internet-open management port is scanned and attacked within minutes of creation.",
          },
        },
      },
      {
        title: {
          ar: "مجموعات مقياس وتوسع تلقائي (Scale Sets & Autoscale)",
          en: "Scale sets and autoscale",
        },
        paragraphs: {
          ar: [
            "عرّف مجموعة مقياس بصورة تطبيقك وحدًا أدنى نسختين في منطقتي توافر وحدًا أقصى بحسب ميزانية، وقاعدة توسع عند معالج فوق 70 بالمئة خمس دقائق وانكماش تحت 30 بفترة تهدئة تمنع التذبذب. فحص صحة موازن الحمل يخرج النسخة المريضة من الخدمة، والتحديث المتدرج يستبدل النسخ دفعات. اختبر التوسع بحمل مصطنع قبل يوم التخفيضات الحقيقي، فأول اختبار لا يكون في الذروة.",
          ],
          en: [
            "Define a scale set from your app image, minimum two instances across two AZs, maximum by budget, scale-out above 70 percent CPU for five minutes and in below 30 with cooldown preventing flapping. Load balancer health probes remove sick instances, and rolling upgrades replace instances in batches. Test scaling with synthetic load before the real sale day; the first test is never at peak.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az vmss create -g rg-shop-prod -n vmss-web --image Ubuntu2404 \\\n  --vm-sku Standard_D2s_v5 --instance-count 2 --zones 1 2 \\\n  --upgrade-policy-mode Rolling --load-balancer lb-shop\naz monitor autoscale create -g rg-shop-prod --resource vmss-web \\\n  --resource-type Microsoft.Compute/virtualMachineScaleSets \\\n  --min-count 2 --max-count 10 --count 2",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الآلات الافتراضية ومجموعات المقياس: حوسبة IaaS بتوافر وتوسع.",
            en: "A runnable, reviewable practical example for: Virtual machines and scale sets: IaaS compute with availability and scaling.",
          },
          expectedOutput: "vmss-web  Succeeded",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "حد أقصى للتوسع بلا ميزانية يحوّل هجومًا أو خطأ إلى فاتورة.",
            en: "A scale maximum without budget turns an attack or bug into a bill.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: آلة إنتاج واحدة كبيرة",
          en: "Mistake: one big production VM",
        },
        body: {
          ar: "عطل منطقة أو صيانة يسقط الخدمة؛ نسختان أصغر عبر منطقتي توافر أأمن.",
          en: "Zone failure or maintenance drops service; two smaller across AZs are safer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منفذ SSH أو RDP مفتوح للعالم",
          en: "Mistake: SSH or RDP open to the world",
        },
        body: {
          ar: "هجمات تخمين كلمات مرور فورية؛ استخدم Bastion وNSG مغلقة.",
          en: "Instant password-guessing attacks; use Bastion and closed NSGs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: آلات يدوية لا تُعاد إنشاؤها",
          en: "Mistake: handcrafted VMs that cannot be recreated",
        },
        body: {
          ar: "تموت معها المعرفة؛ صورة وبيانات مخصصة وبنية ككود تجعلها قابلة للاستبدال.",
          en: "Knowledge dies with them; image, custom data, and IaC make them replaceable.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: انشر آلة ويب آمنة (Deploy a Secure Web VM)",
          en: "Exercise: deploy a secure web VM",
        },
        prompt: {
          ar: "بأوامر CLI: آلة Ubuntu في منطقة توافر بلا عنوان عام، خادم ويب ببيانات مخصصة، وصول عبر Bastion فقط.",
          en: "With CLI: an Ubuntu VM in an AZ with no public IP, web server via custom data, Bastion-only access.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: 'az vm create -g rg-shop-prod -n vm-web-1 --image Ubuntu2404 \\\n  --size Standard_D2s_v5 --zone 1 --generate-ssh-keys --public-ip-address "" \\\n  --custom-data cloud-init.yaml\naz vm show -g rg-shop-prod -n vm-web-1 --query "{zone:zones[0],size:hardwareProfile.vmSize}"',
          explanation: {
            ar: "آلة آمنة قابلة لإعادة الإنشاء من أمر واحد.",
            en: "A secure VM recreatable from one command.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم توسع متجر تخفيضات (Design Sale Scaling)",
          en: "Exercise: design sale-day scaling",
        },
        prompt: {
          ar: "متجر ذروته عشرة أضعاف: حدد حدًا أدنى وأقصى وقواعد توسع وانكماش وفحص صحة واختبار حمل.",
          en: "A store peaking at ten times: define minimum, maximum, scale rules, health probe, and load test.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nVMSS min 2 (AZ1+AZ2) max 20, budget alert at 15 instances\nOut: CPU>70% 5m +2; In: CPU<30% 10m -1, cooldown 5m\nHealth: HTTP /healthz; load test at 8x before sale\nEOF",
          explanation: {
            ar: "توسع محسوب بميزانية واختبار مسبق.",
            en: "Scaling bounded by budget and pre-tested.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الآلة الافتراضية تحكم كامل وعبء تحديث كامل.",
      "عائلة الحجم بحسب عبء العمل لا بحسب الطموح.",
      "مناطق التوافر أقوى من مجموعة التوافر إنتاجيًا.",
      "مجموعة المقياس مرونة IaaS خلف موازن حمل.",
      "Bastion وNSG مغلقة بدل منافذ إدارة مكشوفة.",
    ],
    takeawaysEn: [
      "A VM means full control and full patching burden.",
      "Size family follows workload, not ambition.",
      "AZs beat availability sets for production.",
      "Scale sets bring IaaS elasticity behind a load balancer.",
      "Bastion and closed NSGs instead of exposed management ports.",
    ],
    glossary: [
      {
        term: "آلة افتراضية (Virtual Machine)",
        definition: {
          ar: "خادم كامل بنظام تشغيل يديره العميل في Azure.",
          en: "Full server whose OS the customer manages in Azure.",
        },
      },
      {
        term: "مجموعة مقياس (VM Scale Set)",
        definition: {
          ar: "أسطول آلات متماثلة يتوسع وينكمش تلقائيًا.",
          en: "Fleet of identical VMs scaling out and in automatically.",
        },
      },
      {
        term: "مجموعة توافر (Availability Set)",
        definition: {
          ar: "توزيع آلات على مجالات خطأ وتحديث داخل مركز بيانات.",
          en: "Spreading VMs across fault and update domains in one facility.",
        },
      },
      {
        term: "حصن Azure للوصول الإداري (Azure Bastion)",
        definition: {
          ar: "وصول إداري مُدار عبر المتصفح لآلات خاصة.",
          en: "Managed browser-based admin access to private VMs.",
        },
      },
      {
        term: "آلة Spot (Spot VM)",
        definition: {
          ar: "قدرة فائضة رخيصة قابلة للاسترداد عند حاجة Azure.",
          en: "Cheap spare capacity reclaimable when Azure needs it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: virtual machines at a glance\naz vm list -g rg-shop-prod --output table\naz vmss list -g rg-shop-prod --output table",
    quiz: [
      {
        questionAr:
          "تطبيق إنتاجي على آلة واحدة سقط عند صيانة مضيفها. الإصلاح المعماري الأول؟",
        questionEn:
          "A production app on one VM fell during host maintenance. First architectural fix?",
        optionsAr: [
          "نسختان عبر منطقتي توافر خلف موازن حمل",
          "آلة أكبر بذاكرة أكثر",
          "نسخة احتياطية أسبوعية",
          "إيقاف التحديثات نهائيًا",
        ],
        optionsEn: [
          "Two instances across two AZs behind a load balancer",
          "A bigger VM with more memory",
          "A weekly backup",
          "Stop patching forever",
        ],
        answer: 0,
        explanationAr: "التوافر بتعدد النسخ والمناطق لا بحجم آلة واحدة.",
        explanationEn:
          "Availability comes from multiple instances and zones, not one VM size.",
      },
      {
        questionAr:
          "عبء دفعات ليلي يتحمل المقاطعة وإعادة التشغيل ويريد أقل كلفة. اختيار الحوسبة؟",
        questionEn:
          "A nightly batch tolerates interruption and restart and wants lowest cost. Compute choice?",
        optionsAr: [
          "آلات GPU دائمة",
          "آلة واحدة عملاقة",
          "آلات Spot مع نقاط حفظ وإعادة محاولة",
          "حجز سنة كاملة",
        ],
        optionsEn: [
          "Permanent GPU VMs",
          "One giant VM",
          "Spot VMs with checkpointing and retries",
          "A one-year reservation",
        ],
        answer: 2,
        explanationAr:
          "Spot يبيع قدرة فائضة رخيصة مقابل الاسترداد، والدفعات تتحمله.",
        explanationEn:
          "Spot sells cheap spare capacity for reclaim; batch tolerates it.",
      },
      {
        questionAr:
          "مسؤول يفتح SSH للإنترنت كله ليدير آلة إنتاج بسرعة. البديل الآمن؟",
        questionEn:
          "An admin opens SSH to the whole internet to manage a production VM quickly. Safe alternative?",
        optionsAr: [
          "كلمة مرور أطول فقط",
          "منفذ SSH غير قياسي فقط",
          "فتح RDP أيضًا للاحتياط",
          "Azure Bastion مع NSG مغلقة وصلاحيات Entra",
        ],
        optionsEn: [
          "Only a longer password",
          "Only a non-standard SSH port",
          "Open RDP too as backup",
          "Azure Bastion with closed NSG and Entra permissions",
        ],
        answer: 3,
        explanationAr: "Bastion يعطي وصولًا مُدارًا بلا منفذ إدارة مكشوف.",
        explanationEn:
          "Bastion gives managed access with no exposed management port.",
      },
      {
        questionAr:
          "متجر حمله هادئ ليلًا وعشرون ضعفًا يوم تخفيضات، تطبيقه عديم حالة. النمط الأنسب؟",
        questionEn:
          "A store is quiet at night and twenty times on sale day; its app is stateless. Best pattern?",
        optionsAr: [
          "آلات ثابتة لذروة العام",
          "مجموعة مقياس بتوسع تلقائي وحد أقصى بميزانية",
          "آلة واحدة تتوسع عموديًا يدويًا",
          "إغلاق المتجر ليلًا",
        ],
        optionsEn: [
          "Fixed VMs for yearly peak",
          "Scale set with autoscale and a budget-bounded maximum",
          "One VM scaled vertically by hand",
          "Close the store at night",
        ],
        answer: 1,
        explanationAr: "مجموعة المقياس تطابق النسخ مع الطلب لحظيًا بحد مالي.",
        explanationEn:
          "Scale sets match instances to demand moment by moment within a financial bound.",
      },
    ],
  },
  {
    slug: "azure-load-balancing-application-gateway-front-door",
    titleAr:
      "موازنة الحمل وتوجيه التطبيقات: Load Balancer وApplication Gateway وFront Door (Load Balancing & Traffic Routing)",
    titleEn:
      "Load balancing and application routing: Load Balancer, Application Gateway, and Front Door",
    summaryAr:
      "كيف يصل الطلب إلى نسخة سليمة: موازن حمل Azure (Azure Load Balancer) على الطبقة الرابعة، وبوابة التطبيقات (Application Gateway) على الطبقة السابعة بجدار حماية ويب (WAF)، وAzure Front Door عالميًا عند الحافة، ومدير حركة المرور (Traffic Manager) بـDNS، مع فحوص صحة (Health Probes) وشهادات TLS.",
    summaryEn:
      "How a request reaches a healthy instance: Azure Load Balancer at layer 4, Application Gateway at layer 7 with WAF, global Azure Front Door at the edge, and DNS-based Traffic Manager, with health probes and TLS certificates.",
    duration: "60 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-overview",
    prerequisitesAr: [
      "أساسيات حاسوب وشبكات: خادم (Server) وعنوان IP وزمن استجابة (Latency).",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Computer and networking basics: server, IP address, and latency.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "التمييز بين موازنة طبقة رابعة (L4) وطبقة سابعة (L7).",
      "اختيار بين Load Balancer وApplication Gateway وFront Door وTraffic Manager.",
      "ضبط فحوص صحة (Health Probes) تخرج النسخ المريضة بسرعة وبلا تذبذب.",
      "إنهاء TLS وإعادة تشفيره وحماية WAF من هجمات ويب شائعة.",
      "تصميم توجيه متعدد المناطق بفشل تلقائي (Failover) محسوب.",
    ],
    objectivesEn: [
      "Distinguish layer-4 from layer-7 load balancing.",
      "Choose among Load Balancer, Application Gateway, Front Door, Traffic Manager.",
      "Tune health probes that remove sick instances fast without flapping.",
      "Terminate and re-encrypt TLS and protect with WAF against common web attacks.",
      "Design multi-Region routing with calculated failover.",
    ],
    explanationAr: [
      "موازن حمل Azure (Azure Load Balancer) يعمل على الطبقة الرابعة (Layer 4): يوزع اتصالات TCP وUDP على تجمع خلفي (Backend Pool) بفحص صحة، سريع وبسيط وأعمى عن محتوى HTTP. نوعان: عام بواجهة إنترنت وخاص (Internal) داخل شبكة افتراضية لخدمات داخلية. هو خيار آلات ومجموعات مقياس وبروتوكولات غير HTTP، ولا يفهم مسارات أو كوكيز أو ترويسات.",
      "بوابة التطبيقات (Application Gateway) موازن طبقة سابعة (Layer 7) إقليمي يفهم HTTP: توجيه بالمسار والمضيف (Path/Host Routing) لخدمات خلفية متعددة، إنهاء TLS، إعادة كتابة ترويسات، وجدار حماية تطبيقات ويب (Web Application Firewall - WAF) بقواعد مدارة ضد حقن SQL وXSS. هي واجهة تطبيق ويب إقليمي جاد يحتاج حماية وتوجيهًا ذكيًا داخل منطقة واحدة.",
      "Azure Front Door واجهة عالمية عند الحافة (Edge): نقطة دخول واحدة باسم واحد توجّه كل مستخدم لأقرب منطقة سليمة، مع تخزين مؤقت (Caching) وWAF عالمي وتسريع TLS. مدير حركة المرور (Traffic Manager) أبسط وأقدم: توجيه بـDNS فقط يرد بعنوان منطقة بحسب أولوية أو أداء أو جغرافيا، بلا وكيل للطلب نفسه فلا تخزين ولا WAF. اختيارك بينهما اختيار وكيل عالمي أم DNS ذكي.",
      "فحص الصحة (Health Probe) قلب الموازنة: طلب دوري لمسار صحة خفيف يتحقق من التطبيق وتبعياته الحرجة دون إغراقها، فتخرج النسخة المريضة من التوزيع وتعود عند شفائها. فحص سطحي يرد 200 دائمًا يخفي عطل قاعدة بيانات، وفحص عميق بطيء يسبب تذبذبًا يسقط نسخًا سليمة تحت الحمل. صمم مسار صحة سريعًا صادقًا وحدود فشل ونجاح متتالية مدروسة.",
    ],
    explanationEn: [
      "Azure Load Balancer works at layer 4: distributing TCP and UDP connections to a backend pool with health probes, fast and simple and blind to HTTP content. Two kinds: public with internet frontend and internal inside a virtual network for private services. It suits VMs, scale sets, and non-HTTP protocols, and understands no paths, cookies, or headers.",
      "Application Gateway is a regional layer-7 balancer understanding HTTP: path and host routing to multiple backends, TLS termination, header rewriting, and a Web Application Firewall (WAF) with managed rules against SQL injection and XSS. It fronts a serious regional web app needing protection and smart routing within one Region.",
      "Azure Front Door is a global edge front: one entry name routing each user to the nearest healthy Region, with caching, global WAF, and TLS acceleration. Traffic Manager is simpler and older: DNS-only routing answering with a Region address by priority, performance, or geography, proxying nothing, so no caching or WAF. Choosing between them is global proxy versus smart DNS.",
      "The health probe is the heart of balancing: a periodic request to a light health path checking the app and critical dependencies without flooding them, removing sick instances and returning healed ones. A shallow probe always returning 200 hides a database outage; a deep slow probe flaps healthy instances under load. Design a fast honest health path with considered consecutive failure and success thresholds.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار الموازن بحسب الطبقة والنطاق (Choosing a Balancer)",
          en: "Choosing a balancer by layer and scope",
        },
        paragraphs: {
          ar: [
            "اسأل سؤالين: هل أحتاج فهم HTTP؟ وهل النطاق إقليمي أم عالمي؟ TCP خام إقليمي لموازن الحمل، وHTTP إقليمي مع WAF لبوابة التطبيقات، وHTTP عالمي عند الحافة لـFront Door، وتوجيه DNS بسيط متعدد المناطق لمدير الحركة. تركيبها ممكن: Front Door عالمي أمام بوابات تطبيقات إقليمية أمام مجموعات مقياس، كل طبقة بوظيفة لا بتكرار. كل طبقة إضافية كلفة وزمن وتعقيد تشخيص، فلا تبنِ برج موازنات لتطبيق منطقة واحدة.",
          ],
          en: [
            "Ask two questions: must it understand HTTP, and is scope regional or global? Raw regional TCP goes to Load Balancer, regional HTTP with WAF to Application Gateway, global edge HTTP to Front Door, simple multi-Region DNS to Traffic Manager. They compose: global Front Door before regional Application Gateways before scale sets, each layer with a job, not duplication. Every extra layer costs money, latency, and diagnosis complexity, so do not build a balancer tower for a one-Region app.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az network lb list -g rg-shop-prod --output table\naz network application-gateway list -g rg-shop-prod --output table\naz afd profile list -g rg-shop-prod --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: موازنة الحمل وتوجيه التطبيقات: Load Balancer وApplication Gateway وFront Door.",
            en: "A runnable, reviewable practical example for: Load balancing and application routing: Load Balancer, Application Gateway, and Front Door.",
          },
          expectedOutput: "lb-shop  Succeeded",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "ابدأ بأبسط موازن يفي بالطبقة والنطاق، وأضف طبقة عند حاجة مثبتة.",
            en: "Start with the simplest balancer meeting layer and scope; add a layer on proven need.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي موازن وأين؟ (Decision Guide)",
            en: "Decision: which balancer where?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "Load Balancer L4",
                "TCP/UDP إقليمي وآلات ومقياس",
                "لا يفهم HTTP",
              ],
              cellsEn: [
                "Load Balancer L4",
                "Regional TCP/UDP, VMs and scale sets",
                "Does not understand HTTP",
              ],
            },
            {
              cellsAr: [
                "Application Gateway L7",
                "HTTP إقليمي وتوجيه مسار وWAF",
                "إقليمي فقط",
              ],
              cellsEn: [
                "Application Gateway L7",
                "Regional HTTP, path routing, WAF",
                "Regional only",
              ],
            },
            {
              cellsAr: [
                "Front Door عالمي",
                "HTTP عالمي وحافة وتخزين وWAF",
                "كلفة وتعقيد عالمي",
              ],
              cellsEn: [
                "Global Front Door",
                "Global HTTP, edge, cache, WAF",
                "Global cost and complexity",
              ],
            },
            {
              cellsAr: [
                "Traffic Manager DNS",
                "توجيه مناطق بسيط بلا وكيل",
                "لا تخزين ولا WAF وTTL يحكم",
              ],
              cellsEn: [
                "Traffic Manager DNS",
                "Simple Region routing, no proxy",
                "No cache or WAF; TTL governs",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "TLS وWAF وحماية الواجهة (TLS & WAF)",
          en: "TLS, WAF, and front protection",
        },
        paragraphs: {
          ar: [
            "شهادات TLS من خزنة مفاتيح (Key Vault) بتجديد تلقائي أفضل من ملفات يدوية تنتهي فجر إطلاق. إنهاء TLS عند البوابة ثم إعادة تشفير للخلفية يحمي الشبكة الداخلية ويتيح فحص WAF. قواعد WAF المدارة تبدأ بوضع كشف (Detection) لضبط الإيجابيات الكاذبة على حركة حقيقية، ثم منع (Prevention)، مع استثناءات ضيقة موثقة لمسارات مشروعة. WAF طبقة دفاع لا بديل عن شيفرة آمنة تتحقق من مدخلاتها.",
          ],
          en: [
            "TLS certificates from Key Vault with auto-renewal beat manual files expiring on launch dawn. Terminating TLS at the gateway and re-encrypting to backends protects the internal network and enables WAF inspection. Managed WAF rules start in detection mode to tune false positives on real traffic, then prevention, with narrow documented exclusions for legitimate paths. WAF is a defense layer, not a substitute for secure code validating its inputs.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az network application-gateway waf-policy list -g rg-shop-prod --output table\naz keyvault certificate list --vault-name kv-shop-prod --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: موازنة الحمل وتوجيه التطبيقات: Load Balancer وApplication Gateway وFront Door.",
            en: "A runnable, reviewable practical example for: Load balancing and application routing: Load Balancer, Application Gateway, and Front Door.",
          },
          expectedOutput: "waf-shop  Prevention",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "شهادة منتهية تسقط موقعًا سليمًا تمامًا؛ أتمت التجديد ونبّه قبل الانتهاء بأسابيع.",
            en: "An expired certificate drops a perfectly healthy site; automate renewal and alert weeks ahead.",
          },
        },
      },
      {
        title: {
          ar: "فشل منطقة وتوجيه عالمي (Regional Failover)",
          en: "Regional failover and global routing",
        },
        paragraphs: {
          ar: [
            "تطبيق بمنطقتين خلف Front Door: أساسية تستقبل الكل وثانوية جاهزة دافئة (Warm Standby) بقاعدة منسوخة، فحص صحة عالمي يحول الحركة عند فشل الأساسية خلال دقائق. لكن تحويل الواجهة بلا بيانات متزامنة وبلا اختبار فشل تمرين ورقي؛ اختبر إخلاء منطقة في بيئة غير إنتاج ثم إنتاج بجدولة، وقس زمن الاسترداد الفعلي (RTO) لا الموعود. جلسات مستخدمين وذاكرة تخزين مؤقت باردة في المنطقة الثانوية تفاصيل تقرر نجاح الفشل.",
          ],
          en: [
            "An app in two Regions behind Front Door: primary takes all, secondary warm standby with replicated data, global health checks shifting traffic within minutes of primary failure. But shifting the front without synchronized data and a tested failover is a paper drill; test Region evacuation in non-production then scheduled production, measuring actual RTO, not promised. User sessions and cold cache in the secondary decide failover success.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az afd origin-group list -g rg-shop-prod --profile-name fd-shop --output table\naz afd route list -g rg-shop-prod --profile-name fd-shop \\\n  --endpoint-name shop --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: موازنة الحمل وتوجيه التطبيقات: Load Balancer وApplication Gateway وFront Door.",
            en: "A runnable, reviewable practical example for: Load balancing and application routing: Load Balancer, Application Gateway, and Front Door.",
          },
          expectedOutput: "og-shop  2 origins",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "فشل لم يُختبر قط خطة أمل لا خطة استرداد.",
            en: "An untested failover is a hope plan, not a recovery plan.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص صحة يرد ناجحًا دائمًا",
          en: "Mistake: health probe always succeeding",
        },
        body: {
          ar: "يخفي عطل تبعيات ويوجه لنسخ ميتة وظيفيًا؛ افحص التطبيق وتبعياته الحرجة بخفة.",
          en: "It hides dependency failure and routes to functionally dead instances; lightly check app and critical dependencies.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: WAF بوضع منع من أول يوم بلا ضبط",
          en: "Mistake: WAF in prevention from day one untuned",
        },
        body: {
          ar: "يحظر عملاء شرعيين بطلبات غير معتادة؛ كشف ثم ضبط ثم منع.",
          en: "It blocks legitimate customers with unusual requests; detect, tune, then prevent.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شهادات TLS يدوية تنتهي فجأة",
          en: "Mistake: manual TLS certificates expiring suddenly",
        },
        body: {
          ar: "تسقط واجهة سليمة؛ خزنة مفاتيح وتجديد تلقائي وتنبيه مبكر.",
          en: "They drop a healthy front; Key Vault, auto-renewal, early alerts.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم واجهة متجر عالمي (Global Store Front)",
          en: "Exercise: design a global store front",
        },
        prompt: {
          ar: "متجر بمنطقتين ومستخدمين عالميين وحماية WAF وتخزين ثابت: اختر طبقات التوجيه وبرر كل طبقة.",
          en: "A store in two Regions with global users, WAF, and static caching: choose routing layers and justify each.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nFront Door (global, cache, WAF) -> App Gateway per Region (L7, WAF)\n  -> VMSS / App Service backends, health /healthz\nTLS from Key Vault, auto-renew, alert 30d before expiry\nEOF",
          explanation: {
            ar: "كل طبقة بوظيفة مبررة لا بتكرار.",
            en: "Every layer with a justified job, not duplication.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص نسخة مريضة لا تخرج (Sick Instance Stays)",
          en: "Exercise: diagnose a sick instance that stays",
        },
        prompt: {
          ar: "نسخة قاعدتها مقطوعة ما زالت تستقبل طلبات: افحص مسار الصحة وحدود الفشل وفحص الموازن.",
          en: "An instance with a cut database still receives requests: inspect health path, thresholds, and balancer probe.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "curl -i https://shop.example/healthz\naz network lb probe list -g rg-shop-prod --lb-name lb-shop --output table\n# fix: /healthz checks DB with 2s timeout, fail after 2 probes",
          explanation: {
            ar: "فحص صادق سريع يخرج المريض دون تذبذب.",
            en: "An honest fast probe removes the sick without flapping.",
          },
        },
      },
    ],
    takeawaysAr: [
      "L4 يوزع اتصالات، وL7 يفهم HTTP ويوجّه ويحمي.",
      "Front Door عالمي عند الحافة، وTraffic Manager توجيه DNS فقط.",
      "فحص الصحة الصادق قلب كل موازنة.",
      "WAF كشف ثم ضبط ثم منع، لا منع أعمى.",
      "شهادات TLS تلقائية التجديد من خزنة مفاتيح.",
    ],
    takeawaysEn: [
      "L4 distributes connections; L7 understands HTTP, routes, protects.",
      "Front Door is global edge; Traffic Manager is DNS routing only.",
      "An honest health probe is the heart of balancing.",
      "WAF: detect, tune, then prevent—never blind prevention.",
      "TLS certificates auto-renew from Key Vault.",
    ],
    glossary: [
      {
        term: "موازن حمل (Load Balancer)",
        definition: {
          ar: "موزع اتصالات طبقة رابعة على تجمع خلفي سليم.",
          en: "Layer-4 connection distributor to a healthy backend pool.",
        },
      },
      {
        term: "بوابة تطبيقات (Application Gateway)",
        definition: {
          ar: "موازن HTTP إقليمي بتوجيه مسار وWAF وإنهاء TLS.",
          en: "Regional HTTP balancer with path routing, WAF, TLS termination.",
        },
      },
      {
        term: "الباب الأمامي العالمي (Azure Front Door)",
        definition: {
          ar: "واجهة HTTP عالمية عند الحافة بتخزين وWAF.",
          en: "Global edge HTTP front with caching and WAF.",
        },
      },
      {
        term: "فحص صحة (Health Probe)",
        definition: {
          ar: "طلب دوري يقرر بقاء نسخة في التوزيع أو خروجها.",
          en: "Periodic request deciding whether an instance stays in rotation.",
        },
      },
      {
        term: "جدار حماية ويب (WAF)",
        definition: {
          ar: "قواعد تحظر هجمات ويب شائعة كحقن SQL وXSS.",
          en: "Rules blocking common web attacks like SQL injection and XSS.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: traffic front doors at a glance\naz network lb list -g rg-shop-prod --output table\naz afd profile list -g rg-shop-prod --output table",
    quiz: [
      {
        questionAr:
          "خدمة TCP خام لآلات في منطقة واحدة تحتاج توزيعًا وفحص صحة فقط. الاختيار؟",
        questionEn:
          "A raw TCP service for VMs in one Region needs distribution and health checks only. Choice?",
        optionsAr: [
          "بوابة تطبيقات HTTP",
          "Front Door عالمي",
          "موازن حمل Azure طبقة رابعة",
          "مدير حركة DNS",
        ],
        optionsEn: [
          "Application Gateway HTTP",
          "Global Front Door",
          "Azure Load Balancer at layer 4",
          "Traffic Manager DNS",
        ],
        answer: 2,
        explanationAr: "L4 أبسط وأسرع لما لا يحتاج فهم HTTP.",
        explanationEn:
          "L4 is simplest and fastest when HTTP understanding is unneeded.",
      },
      {
        questionAr:
          "تطبيق ويب إقليمي يحتاج توجيه /api و/web لخلفيتين وحماية حقن SQL. الاختيار؟",
        questionEn:
          "A regional web app needs /api and /web routed to two backends plus SQL-injection protection. Choice?",
        optionsAr: [
          "موازن حمل L4",
          "مدير حركة DNS",
          "عنوان IP عام واحد",
          "بوابة تطبيقات بتوجيه مسار وWAF",
        ],
        optionsEn: [
          "L4 Load Balancer",
          "Traffic Manager DNS",
          "One public IP",
          "Application Gateway with path routing and WAF",
        ],
        answer: 3,
        explanationAr: "توجيه المسار وWAF قدرات طبقة سابعة إقليمية.",
        explanationEn:
          "Path routing and WAF are regional layer-7 capabilities.",
      },
      {
        questionAr:
          "مستخدمون عالميون ومنطقتا تطبيق وتخزين محتوى ثابت قربهم وحماية حافة. الاختيار؟",
        questionEn:
          "Global users, two app Regions, static caching near them, edge protection. Choice?",
        optionsAr: [
          "موازن حمل إقليمي واحد",
          "Azure Front Door أمام المنطقتين",
          "DNS يدوي بلا فحص",
          "آلة وكيل واحدة",
        ],
        optionsEn: [
          "One regional load balancer",
          "Azure Front Door before both Regions",
          "Manual DNS without probes",
          "One proxy VM",
        ],
        answer: 1,
        explanationAr:
          "Front Door وكيل عالمي عند الحافة بتخزين وWAF وفشل منطقة.",
        explanationEn:
          "Front Door is a global edge proxy with cache, WAF, and Region failover.",
      },
      {
        questionAr:
          "نسخة ميتة وظيفيًا ما زالت تستقبل طلبات لأن فحص صحتها يرد 200 ثابتًا. الإصلاح؟",
        questionEn:
          "A functionally dead instance still gets requests because its probe returns fixed 200. Fix?",
        optionsAr: [
          "مسار صحة يفحص التطبيق وتبعياته الحرجة بخفة وحدود فشل مدروسة",
          "إلغاء فحص الصحة",
          "فحص أبطأ كل ساعة",
          "زيادة نسخ فقط",
        ],
        optionsEn: [
          "Health path lightly checking app and critical dependencies with considered thresholds",
          "Remove health probes",
          "Slower hourly probe",
          "Only add instances",
        ],
        answer: 0,
        explanationAr: "الفحص الصادق يخرج المريض، والسطحي يخفي العطل.",
        explanationEn:
          "An honest probe removes the sick; a shallow one hides failure.",
      },
    ],
  },
];
