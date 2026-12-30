import type { CourseLesson } from "@/data/course-types";

export const dataGovernanceUnit2Lessons: CourseLesson[] = [
  {
    slug: "access-control-rbac-abac-least-privilege",
    titleAr: "التحكم في الوصول (Access Control): RBAC وABAC وأقل امتياز",
    titleEn: "Access Control: RBAC, ABAC, and Least Privilege",
    summaryAr:
      "من يرى ماذا ولماذا؟ ابنِ تحكمًا في الوصول (Access Control) لمتجر نور: أدوار RBAC وسمات ABAC ومبدأ أقل امتياز (Least Privilege)، وطلب وصول موثق من الطلب إلى الموافقة إلى المراجعة الدورية، مع محرك سياسات Python قابل للتشغيل.",
    summaryEn:
      "Who sees what, and why? Build access control for Noor Store: RBAC roles, ABAC attributes, and least privilege, plus a documented access request from ask to approval to periodic review, with a runnable Python policy engine.",
    duration: "85 دقيقة",
    source: "https://csrc.nist.gov/projects/role-based-access-control",
    prerequisitesAr: [
      "وحدة الأساس: التصنيف والأدوار والكتالوج.",
      "معرفة بسيطة بحسابات مستخدمين وصلاحيات.",
    ],
    prerequisitesEn: [
      "Foundation unit: classification, roles, catalog.",
      "Basic familiarity with user accounts and permissions.",
    ],
    objectivesAr: [
      "تطبيق مبدأ أقل امتياز (Least Privilege) على جداول متجر نور.",
      "التمييز بين RBAC بالأدوار وABAC بالسمات ومتى يكفي كل منهما.",
      "تصميم تدفق طلب وصول: طلب، تحقق، موافقة مالك، تنفيذ، انتهاء، مراجعة.",
      "تنفيذ محرك سياسات Python يقرر سماح/رفض بأسباب حرفية.",
      "مراجعة صلاحيات دورية (Access Review) وسحب ما لا يلزم.",
    ],
    objectivesEn: [
      "Apply least privilege to Noor Store tables.",
      "Distinguish RBAC by roles from ABAC by attributes and when each suffices.",
      "Design an access-request flow: request, check, owner approval, grant, expiry, review.",
      "Implement a Python policy engine deciding allow/deny with literal reasons.",
      "Run periodic access reviews and revoke what is not needed.",
    ],
    explanationAr: [
      "التحكم في الوصول (Access Control) إجابة منظمة عن: من (الهوية Identity)، ماذا يفعل (قراءة، تعديل، حذف، تصدير)، على أي بيانات (مصنفة بدرجتها)، وبأي شروط (وقت، جهاز، غرض). مبدأ أقل امتياز (Least Privilege) يحكم الكل: كل شخص ونظام يأخذ الحد الأدنى اللازم لعمله، لا أكثر، ولمدة لازمة فقط. موظف شحن يحتاج عنوان طلبات اليوم، لا قاعدة عملاء خمس سنوات قابلة للتصدير. كل صلاحية زائدة خطر صامت: حساب مخترق واحد يسرّب بقدر صلاحياته، وموظف فضولي يتصفح بلا حاجة، وخطأ واحد يحذف بلا قصد.",
      "نموذجان مشهوران: التحكم بالأدوار (Role-Based Access Control - RBAC) يمنح الصلاحيات لأدوار كـ«محلل» و«دعم» و«مالية»، وينضم الأشخاص للأدوار؛ بسيط وواضح ويكفي معظم الشركات بدايةً. التحكم بالسمات (Attribute-Based Access Control - ABAC) يقرر بسمات: دور الشخص، حساسية البيانات، الغرض المعلن، الوقت، والجهاز؛ أدق وأقوى، كأن يرى المحلل بيانات منطقته فقط وفي ساعات العمل ولغرض معتمد. القاعدة العملية: ابدأ RBAC نظيفًا بأدوار قليلة مفهومة، وأضف سمات ABAC حيث الخطر يستحق، خاصة للبيانات السرية والمقيّدة. أدوار متكاثرة بلا مراجعة تتحول لغابة صلاحيات لا يفهمها أحد.",
      "الوصول عملية حية لا منحًا أبديًا: طلب موثق بغرض ومدة، تحقق المشرف من الحاجة والتصنيف، موافقة مالك البيانات، تنفيذ الحارس بأضيق نطاق، انتهاء تلقائي (Expiry) عند انتهاء المدة، ومراجعة دورية (Access Review) ربع سنوية يؤكد فيها المالكون أن كل وصول ما زال لازمًا أو يُسحب. وصول الطوارئ (Break-Glass) استثناء مصمم: صلاحية واسعة لحادث حقيقي، بتنبيه فوري وتدقيق لاحق إلزامي. في متجر نور سنبني محرك سياسات صغيرًا يقرر السماح والرفض بأسباب واضحة، لأن سياسة لا تستطيع شرح قرارها لا تستحق الثقة.",
    ],
    explanationEn: [
      "Access control is an organized answer to: who (identity), does what (read, edit, delete, export), on which data (at its classification level), under what conditions (time, device, purpose). Least privilege governs all: every person and system gets the minimum needed for its work, no more, for only as long as needed. A shipping employee needs today's order addresses, not an exportable five-year customer database. Every excess permission is silent risk: one compromised account leaks as much as its permissions allow, a curious employee browses without need, one mistake deletes unintended.",
      "Two famous models: role-based access control (RBAC) grants permissions to roles like analyst, support, finance, and people join roles; simple, clear, enough for most companies at first. Attribute-based access control (ABAC) decides by attributes: person's role, data sensitivity, stated purpose, time, device; finer and stronger, like an analyst seeing only their region's data, in work hours, for an approved purpose. Practical rule: start with clean RBAC of few understandable roles, add ABAC attributes where risk deserves, especially confidential and restricted data. Roles multiplying without review become a permission jungle nobody understands.",
      "Access is a living process, not an eternal grant: documented request with purpose and duration, steward checks need and classification, data owner approves, custodian grants narrowest scope, automatic expiry at term end, and quarterly access review where owners confirm each access is still needed or it is revoked. Break-glass access is a designed exception: wide permission for a real incident, with instant alert and mandatory later audit. At Noor Store we build a small policy engine deciding allow and deny with clear reasons, because a policy that cannot explain its decision does not deserve trust.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: محرك سياسات يقرر ويشرح",
          en: "From zero: a policy engine that decides and explains",
        },
        paragraphs: {
          ar: [
            "سياسة متجر نور: المحلل يرى الطلبات مجمعة لا العناوين، الدعم يرى عميلًا واحدًا بغرض تذكرة، المالية ترى المبالغ لا أسماء التسويق. سنبرمج دالة تقرر سماح أو رفض مع سبب، ونجرب ثلاثة طلبات. غيّر غرض الدعم إلى «تسويق» ولاحظ الرفض: الغرض جزء من القرار لا شكليات.",
            "هذا ABAC مبسط: دور وحساسية وغرض. في الإنتاج تنفذ السياسات قواعد بيانات ومنصات هوية، لكن منطق القرار والشرح واحد.",
          ],
          en: [
            "Noor Store policy: analysts see aggregated orders, not addresses; support sees one customer for a ticket purpose; finance sees amounts, not marketing names. We program a function deciding allow or deny with a reason, and try three requests. Change support's purpose to 'marketing' and watch denial: purpose is part of the decision, not formality.",
            "This is miniature ABAC: role, sensitivity, purpose. In production databases and identity platforms enforce policies, but decision-and-explanation logic is the same.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# محرك سياسات وصول مبسط لمتجر نور\ndef decide(role, resource, purpose):\n    if resource == 'addresses' and role == 'analyst':\n        return 'DENY: analysts use aggregated data, no addresses'\n    if resource == 'customer_record' and role == 'support' and purpose == 'ticket':\n        return 'ALLOW: support, one customer, ticket purpose'\n    if resource == 'amounts' and role == 'finance':\n        return 'ALLOW: finance sees amounts'\n    return 'DENY: no matching policy (default deny)'\nprint(decide('analyst', 'addresses', 'report'))\nprint(decide('support', 'customer_record', 'ticket'))\nprint(decide('support', 'customer_record', 'marketing'))",
          explanation: {
            ar: "سطرًا سطرًا: (1-8) قواعد صريحة ورفض افتراضي (Default Deny) لما لا قاعدة له. (9) المحلل والعناوين: رفض مع بديل مجمع. (10) الدعم لغرض تذكرة: سماح ضيق. (11) الدعم نفسه لغرض تسويق: رفض، لأن الغرض تغيّر. الرفض الافتراضي أهم سطر: ما لم يُسمح صراحة ممنوع.",
            en: "Line by line: (1-8) explicit rules and default deny for anything unmatched. (9) analyst and addresses: deny with aggregated alternative. (10) support for ticket purpose: narrow allow. (11) same support for marketing: deny, purpose changed. Default deny is the most important line: what is not explicitly allowed is forbidden.",
          },
          expectedOutput:
            "DENY: analysts use aggregated data, no addresses\nALLOW: support, one customer, ticket purpose\nDENY: no matching policy (default deny)",
        },
      },
      {
        title: {
          ar: "تدفق طلب الوصول من الطلب إلى المراجعة",
          en: "Access-request flow from ask to review",
        },
        paragraphs: {
          ar: [
            "طلب جيد يقول: من، أي أصل، أي حقول، لماذا، كم المدة. «أحتاج قاعدة العملاء» طلب مرفوض الشكل؛ «أحتاج مدن الطلبات مجمعة لتحليل شحن، شهرًا واحدًا» طلب قابل للموافقة. المشرف يتحقق من بديل أقل حساسية، والمالك يوافق، والحارس ينفذ ويسجل، والانتهاء تلقائي.",
            "المراجعة الدورية حيث تموت الصلاحيات الزائدة: كل ربع، قائمة بمن يرى البيانات السرية، والمالك يؤكد أو يسحب، ومن غيّر وظيفته أو غادر يُسحب فورًا لا ربع سنويًا. صلاحية لم تُستخدم منذ 90 يومًا مرشحة سحب تلقائي مع إشعار.",
          ],
          en: [
            "A good request says: who, which asset, which fields, why, how long. 'I need the customer database' is malformed; 'I need aggregated order cities for shipping analysis, one month' is approvable. Steward checks a less-sensitive alternative, owner approves, custodian grants and logs, expiry is automatic.",
            "Periodic review is where excess permissions die: quarterly, a list of who sees confidential data; owner confirms or revokes; job-changers and leavers are revoked immediately, not quarterly. A permission unused for 90 days is a candidate for automatic revocation with notice.",
          ],
        },
        table: {
          title: {
            ar: "قرار: RBAC أم ABAC أم كلاهما؟",
            en: "Decision: RBAC, ABAC, or both?",
          },
          headers: {
            ar: ["الحالة", "النموذج", "لماذا"],
            en: ["Situation", "Model", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "فريق صغير وبيانات داخلية",
                "RBAC بأدوار قليلة",
                "بساطة ووضوح يكفيان",
              ],
              cellsEn: [
                "Small team, internal data",
                "RBAC, few roles",
                "Simplicity and clarity suffice",
              ],
            },
            {
              cellsAr: [
                "بيانات سرية بمناطق وأغراض",
                "RBAC + سمات ABAC",
                "الغرض والمنطقة والوقت شروط قرار",
              ],
              cellsEn: [
                "Confidential data with regions/purposes",
                "RBAC + ABAC attributes",
                "Purpose, region, time as decision conditions",
              ],
            },
            {
              cellsAr: [
                "وصول طارئ لحادث",
                "Break-Glass بتنبيه وتدقيق",
                "سرعة مع مساءلة لاحقة إلزامية",
              ],
              cellsEn: [
                "Emergency incident access",
                "Break-glass with alert and audit",
                "Speed with mandatory later accountability",
              ],
            },
            {
              cellsAr: [
                "حساب خدمة خط نقل",
                "هوية آلية بأقل امتياز",
                "لا حسابات بشرية مشتركة للأنظمة",
              ],
              cellsEn: [
                "Pipeline service account",
                "Machine identity, least privilege",
                "No shared human accounts for systems",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أقل امتياز في الممارسة اليومية",
          en: "Least privilege in daily practice",
        },
        paragraphs: {
          ar: [
            "طبّقه على نفسك أولًا: حسابك اليومي بلا صلاحيات إدارية، وحساب إداري منفصل تستخدمه عند الحاجة ويسجل كل فعل. وطبّقه على الأنظمة: خط نقل يقرأ مصدره ويكتب هدفه فقط، لا «مدير قاعدة بيانات» لكل شيء لأنه أسهل.",
            "علامة نضج: حين يشتكي فريق أن الوصول «ضيق» أحيانًا ويُحل بطلب موثق سريع، النظام يعمل. وحين لا يشتكي أحد أبدًا، غالبًا الجميع يرى كل شيء. الاحتكاك المدروس عند البيانات السرية ميزة، بشرط مسار موافقة سريع لا يعاقب العمل المشروع.",
          ],
          en: [
            "Apply it to yourself first: daily account without admin rights, separate admin account used when needed, logging every action. Apply to systems: a pipeline reads its source and writes its target only, not 'database admin' for everything because it is easier.",
            "A maturity sign: when a team sometimes complains access is 'tight' and it resolves via a quick documented request, the system works. When nobody ever complains, probably everyone sees everything. Deliberate friction at confidential data is a feature, provided approval paths are fast and do not punish legitimate work.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: التصدير أخطر حق",
            en: "Security: export is the most dangerous right",
          },
          body: {
            ar: "قراءة داخل النظام مسجلة ومحدودة؛ تصدير ملف يخرج بالبيانات عن كل سيطرة. اجعل التصدير حقًا منفصلًا نادرًا وموافقًا عليه ومسجلًا دائمًا.",
            en: "Reading inside the system is logged and bounded; exporting a file takes data beyond all control. Make export a separate, rare, approved, always-logged right.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: صلاحيات واسعة «مؤقتًا» بلا انتهاء",
          en: "Mistake: wide permissions 'temporarily' with no expiry",
        },
        body: {
          ar: "المؤقت بلا تاريخ انتهاء دائم. كل منح استثنائي بانتهاء تلقائي ومراجعة.",
          en: "Temporary without an expiry date is permanent. Every exceptional grant gets automatic expiry and review.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حسابات مشتركة بين الفريق",
          en: "Mistake: shared team accounts",
        },
        body: {
          ar: "حساب «support1» للجميع يعني لا مساءلة لأحد عند التسريب أو الخطأ. هوية لكل شخص ونظام.",
          en: "A 'support1' account for everyone means accountability for nobody at leak or error. Identity per person and system.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: موافقة المالك بلا تحقق غرض",
          en: "Mistake: owner approval without purpose check",
        },
        body: {
          ar: "توقيع بلا سؤال عن البديل الأقل حساسية ختم مطاطي. المشرف يتحقق، والمالك يقرر بمعلومة.",
          en: "Signing without asking about a less-sensitive alternative is a rubber stamp. Steward checks; owner decides informed.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وسّع محرك السياسات",
          en: "Exercise: extend the policy engine",
        },
        prompt: {
          ar: "أضف قاعدتين: المالية تُرفض عن عناوين العملاء، والدعم يُسمح له بطلبات عميل واحد لغرض تذكرة فقط. اختبر أربع حالات واطبع القرارات والأسباب.",
          en: "Add two rules: finance denied customer addresses; support allowed one customer's orders for ticket purpose only. Test four cases and print decisions with reasons.",
        },
        requirements: {
          ar: ["قاعدتان جديدتان تعملان.", "رفض افتراضي باقٍ لما لا قاعدة له."],
          en: [
            "Two new working rules.",
            "Default deny remains for unmatched cases.",
          ],
        },
        hint: {
          ar: "رتّب القواعد من الأضيق إلى الأعم، واترك الرفض الافتراضي أخيرًا دائمًا.",
          en: "Order rules narrowest to broadest, default deny always last.",
        },
        solution: {
          language: "python",
          code: "def decide(role, resource, purpose):\n    if role == 'finance' and resource == 'addresses':\n        return 'DENY: finance needs amounts, not addresses'\n    if role == 'support' and resource == 'customer_orders' and purpose == 'ticket':\n        return 'ALLOW: support, one customer orders, ticket'\n    if role == 'finance' and resource == 'amounts':\n        return 'ALLOW: finance amounts'\n    return 'DENY: default deny'\nprint(decide('finance', 'addresses', 'audit'))\nprint(decide('support', 'customer_orders', 'ticket'))\nprint(decide('support', 'customer_orders', 'marketing'))\nprint(decide('intern', 'amounts', 'curiosity'))",
          explanation: {
            ar: "أربعة قرارات مفسرة، والفضول وحده لا يفتح بابًا في سياسة سليمة.",
            en: "Four explained decisions; curiosity alone opens no door in a sound policy.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة صلاحيات ربع سنوية",
          en: "Exercise: quarterly access review",
        },
        prompt: {
          ar: "صمم جدول مراجعة لمتجر نور: 6 صفوف وصول حالي (شخص، أصل، حق، آخر استخدام، قرار مالك: إبقاء/سحب). ضع صفًا لمستخدم غادر وصفًا لصلاحية لم تُستخدم 120 يومًا وعالجهما.",
          en: "Design a review table for Noor Store: 6 current access rows (person, asset, right, last use, owner decision keep/revoke). Include a departed user and a permission unused 120 days, and handle both.",
        },
        requirements: {
          ar: [
            "6 صفوف بقرارات معللة.",
            "معالجة فورية للمغادر لا انتظار الربع.",
          ],
          en: [
            "6 rows with reasoned decisions.",
            "Immediate handling for the leaver, not waiting for the quarter.",
          ],
        },
        hint: {
          ar: "آخر استخدام قديم وغرض منتهٍ إشارتا سحب قويتان.",
          en: "Old last-use and expired purpose are strong revoke signals.",
        },
        solution: {
          language: "bash",
          code: "cat > access-review.txt <<'EOF'\nperson        asset           right    last_use  decision\nanalyst_a     mart_sales      read     2d        keep\nsupport_b     customers       read     1d        keep (ticket-scoped)\nmarketer_c    customers       export   120d      revoke: unused + export risk\nex_employee_d orders          read     200d      revoke NOW: departed\nfinance_e     amounts         read     3d        keep\nintern_f      addresses       read     never     revoke: no need\nEOF\ncat access-review.txt",
          explanation: {
            ar: "مراجعة بهذا الشكل ربع سنويًا تبقي الصلاحيات حية ومبررة، وتكشف الخطر قبل أن يستغله أحد.",
            en: "A review like this quarterly keeps permissions alive and justified, revealing risk before anyone exploits it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أقل امتياز: الحد الأدنى اللازم، لأضيق نطاق، لأقصر مدة.",
      "RBAC بداية نظيفة، وABAC يضيف الغرض والمنطقة والوقت عند الخطر.",
      "الرفض الافتراضي أهم قاعدة: ما لم يُسمح صراحة ممنوع.",
      "طلب موثق وموافقة مالك وانتهاء تلقائي ومراجعة دورية.",
      "التصدير حق منفصل نادر ومسجل دائمًا.",
    ],
    takeawaysEn: [
      "Least privilege: minimum needed, narrowest scope, shortest duration.",
      "Clean RBAC first; ABAC adds purpose, region, time where risk warrants.",
      "Default deny is the key rule: not explicitly allowed means forbidden.",
      "Documented request, owner approval, automatic expiry, periodic review.",
      "Export is a separate, rare, always-logged right.",
    ],
    glossary: [
      {
        term: "التحكم في الوصول (Access Control)",
        definition: {
          ar: "نظام يقرر من يفعل ماذا على أي بيانات وبأي شروط.",
          en: "System deciding who does what on which data under what conditions.",
        },
      },
      {
        term: "أقل امتياز (Least Privilege)",
        definition: {
          ar: "منح الحد الأدنى اللازم للعمل فقط، نطاقًا ومدة.",
          en: "Granting only the minimum needed for work, in scope and duration.",
        },
      },
      {
        term: "RBAC",
        definition: {
          ar: "تحكم بالأدوار: صلاحيات لأدوار وينضم الأشخاص إليها.",
          en: "Role-based control: permissions to roles, people join roles.",
        },
      },
      {
        term: "ABAC",
        definition: {
          ar: "تحكم بالسمات: قرار حسب الدور والحساسية والغرض والوقت والجهاز.",
          en: "Attribute-based control: decision by role, sensitivity, purpose, time, device.",
        },
      },
      {
        term: "الرفض الافتراضي (Default Deny)",
        definition: {
          ar: "ما لم تسمح به قاعدة صريحة فهو ممنوع.",
          en: "Whatever no explicit rule allows is forbidden.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# قرار وصول واحد بسطرين\nrole, resource = 'analyst', 'addresses'\nprint('DENY' if resource == 'addresses' and role == 'analyst' else 'check policy')",
    quiz: [
      {
        questionAr:
          "موظف شحن يطلب تصدير قاعدة العملاء كاملة «للاحتياط». القرار؟",
        questionEn:
          "Shipping employee requests exporting the full customer database 'just in case'. Decision?",
        optionsAr: [
          "سماح، الاحتياط حكمة، مهما كانت حساسية البيانات أو حجمها، اعتمادًا على الانطباع العام وحده",
          "رفض؛ أقل امتياز يعطيه عناوين طلبات اليوم داخل النظام بلا تصدير",
          "سماح بلا تسجيل",
          "سماح إن كان قديمًا",
        ],
        optionsEn: [
          "Allow, precaution is wisdom, whatever the data sensitivity or volume, relying on general impression alone",
          "Deny; least privilege gives today's order addresses in-system, no export",
          "Allow without logging",
          "Allow if long-serving",
        ],
        answer: 1,
        explanationAr: "الحاجة الحقيقية ضيقة، والتصدير الكامل خطر بلا غرض.",
        explanationEn:
          "Real need is narrow; full export is risk without purpose.",
      },
      {
        questionAr:
          "محلل يرى بيانات منطقته فقط وفي ساعات العمل لغرض معتمد. هذا؟",
        questionEn:
          "Analyst sees only their region's data, in work hours, for approved purpose. This is?",
        optionsAr: [
          "RBAC وحده، اعتمادًا على الانطباع العام وحده",
          "ABAC بسمات المنطقة والوقت والغرض",
          "تشفير",
          "نسخ احتياطي",
        ],
        optionsEn: [
          "RBAC alone, relying on general impression alone",
          "ABAC with region, time, and purpose attributes",
          "Encryption",
          "Backup",
        ],
        answer: 1,
        explanationAr: "شروط متعددة السمات فوق الدور هي جوهر ABAC.",
        explanationEn:
          "Multi-attribute conditions beyond role are ABAC's essence.",
      },
      {
        questionAr: "صلاحية واسعة مُنحت لحادث قبل سنة وما زالت فعالة. الخلل؟",
        questionEn:
          "Wide permission granted for an incident a year ago is still active. The flaw?",
        optionsAr: [
          "لا خلل، دون توثيق أو مسؤول محدد، في كل الأنظمة والبلدان بالطريقة نفسها",
          "لا انتهاء تلقائي ولا مراجعة دورية؛ المؤقت صار دائمًا",
          "الحادث كان حقيقيًا",
          "الصلاحية ضيقة",
        ],
        optionsEn: [
          "No flaw, without documentation or a named owner, in all systems and countries identically",
          "No automatic expiry or periodic review; temporary became permanent",
          "The incident was real",
          "Permission is narrow",
        ],
        answer: 1,
        explanationAr: "كل استثناء بانتهاء ومراجعة، وإلا تراكم الخطر بصمت.",
        explanationEn:
          "Every exception needs expiry and review, else risk accumulates silently.",
      },
      {
        questionAr: "طلب وصول يقول «أحتاج كل البيانات». الرد المهني؟",
        questionEn:
          "Access request says 'I need all data'. Professional reply?",
        optionsAr: [
          "موافقة فورية",
          "طلب تحديد الأصل والحقول والغرض والمدة، وبحث بديل أقل حساسية",
          "رفض نهائي بلا نقاش",
          "منح التصدير",
        ],
        optionsEn: [
          "Immediate approval",
          "Ask to specify asset, fields, purpose, duration, and seek a less-sensitive alternative",
          "Final refusal without discussion",
          "Grant export",
        ],
        answer: 1,
        explanationAr: "الطلب المحدد قابل للموافقة الآمنة؛ العام لا.",
        explanationEn:
          "Specific requests are safely approvable; generic ones are not.",
      },
    ],
  },
  {
    slug: "masking-tokenization-encryption-dlp",
    titleAr:
      "الإخفاء والترميز والتشفير (Masking, Tokenization, Encryption) ومنع التسرب DLP",
    titleEn:
      "Masking, Tokenization, Encryption, and Data Loss Prevention (DLP)",
    summaryAr:
      "حين يجب استخدام البيانات دون كشفها: إخفاء (Masking) للعرض، ترميز (Tokenization) لاستبدال القيم الحساسة، تشفير (Encryption) أثناء النقل والتخزين، ومنع تسرب (DLP) يراقب الخروج. طبّقها على متجر نور بـPython وSQL ومخرجات حرفية.",
    summaryEn:
      "When data must be used without exposing it: masking for display, tokenization to replace sensitive values, encryption in transit and at rest, and DLP watching the exits. Apply them at Noor Store with Python and SQL and literal output.",
    duration: "85 دقيقة",
    source: "https://owasp.org/www-project-top-ten/",
    prerequisitesAr: [
      "الدرس السابق: التحكم في الوصول وأقل امتياز.",
      "التصنيف: ما السري وما المقيّد.",
    ],
    prerequisitesEn: [
      "Previous lesson: access control and least privilege.",
      "Classification: what is confidential and restricted.",
    ],
    objectivesAr: [
      "التمييز بين الإخفاء (Masking) والتعمية والترميز (Tokenization) والتجهيل.",
      "تطبيق إخفاء ديناميكي في SQL بأمثلة عربية التعليقات ومخرجات متوقعة.",
      "شرح التشفير أثناء النقل (TLS) وأثناء التخزين وإدارة المفاتيح.",
      "تصميم قواعد منع تسرب (DLP) متناسبة لا تعيق العمل المشروع.",
      "بناء إخفاء وترميز Python قابلين للتشغيل والتحقق.",
    ],
    objectivesEn: [
      "Distinguish masking, pseudonymization, tokenization, and anonymization.",
      "Apply dynamic masking in SQL with Arabic-commented examples and expected output.",
      "Explain encryption in transit (TLS) and at rest, and key management.",
      "Design proportionate DLP rules that do not block legitimate work.",
      "Build runnable, verifiable Python masking and tokenization.",
    ],
    explanationAr: [
      "أقوى حماية ألا ترى العين ما لا تحتاجه. الإخفاء (Masking) يعرض جزءًا ويحجب الباقي: بريد s***@example.com وهاتف ينتهي بـ4567، فيستطيع الدعم التأكد من هوية عميلة دون رؤية الرقم كاملًا. إخفاء ثابت (Static) يصنع نسخة مخفاة لبيئة اختبار، وديناميكي (Dynamic) يخفي لحظة العرض حسب دور الرائي، فترى المالية المبلغ كاملًا ويراه التسويق مجمعًا. التعمية أو الاستعارة (Pseudonymization) تستبدل المعرّف برمز قابل للربط بمفتاح منفصل، فتبقى التحليلات ممكنة والهوية محجوبة، لكنها قابلة للعكس لمن يملك المفتاح فتظل بيانات شخصية قانونًا في كثير من الأنظمة.",
      "الترميز (Tokenization) يستبدل القيمة الحساسة برمز عشوائي لا معنى له، والقيمة الأصلية في خزنة (Vault) منفصلة مشددة؛ هكذا تعمل مدفوعات كثيرة: متجر نور يحفظ رمز بطاقة لا رقمها، فيخرج من نطاق أخطر مسؤولية. التجهيل (Anonymization) أقوى: إزالة إمكانية التعريف نهائيًا بالتجميع والحذف والتعميم، فلا عودة للفرد، وهو هدف المشاركة البحثية والإحصائية. التشفير (Encryption) يحوّل البيانات لنص غير مقروء بمفتاح: أثناء النقل (In Transit) ببروتوكول TLS بين المتصفح والخادم، وأثناء التخزين (At Rest) على القرص وقاعدة البيانات. التشفير بلا إدارة مفاتيح (Key Management) سليمة مسرح: مفتاح بجانب البيانات كقفل ومفتاحه معلق عليه.",
      "منع تسرب البيانات (Data Loss Prevention - DLP) يراقب مخارج البيانات: بريد خارجي، رفع لخدمة ملفات، نسخ لذاكرة محمولة، وينبّه أو يمنع عند رؤية أنماط حساسة كأرقام بطاقات أو ملف عملاء كامل. DLP ناجح متناسب ومتدرج: تنبيه وتوعية أولًا، منع للمقيّد الواضح، واستثناء موثق للعمل المشروع؛ DLP يمنع كل شيء يعلّم الموظفين الالتفاف حوله. وتذكّر الترتيب: قلّل الجمع، صنّف، قيّد الوصول، اخفِ وشفّر، ثم راقب الخروج؛ طبقات دفاع (Defense in Depth) لا طبقة واحدة سحرية.",
    ],
    explanationEn: [
      "The strongest protection is the eye not seeing what it does not need. Masking shows part and hides the rest: email s***@example.com, phone ending 4567, so support can verify a customer without seeing the full number. Static masking makes a masked copy for test environments; dynamic masking hides at display time by viewer role, so finance sees the full amount and marketing sees aggregates. Pseudonymization replaces the identifier with a code linkable via a separate key, keeping analysis possible and identity hidden, but reversible for the key holder, so it remains personal data legally in many regimes.",
      "Tokenization replaces a sensitive value with a meaningless random token, the original in a separate hardened vault; many payments work this way: Noor Store keeps a card token, not its number, exiting the most dangerous liability scope. Anonymization is strongest: irreversibly removing identifiability by aggregation, deletion, and generalization, so no return to the individual — the goal for research and statistical sharing. Encryption turns data into unreadable text with a key: in transit via TLS between browser and server, at rest on disk and database. Encryption without sound key management is theatre: a key beside the data is a lock with its key hanging on it.",
      "Data loss prevention (DLP) watches data exits: external email, upload to file services, copy to removable media, alerting or blocking on sensitive patterns like card numbers or a full customer file. Successful DLP is proportionate and graduated: alert and educate first, block clear restricted exfiltration, documented exception for legitimate work; DLP blocking everything teaches staff to circumvent it. Remember the order: collect less, classify, restrict access, mask and encrypt, then watch exits; defense in depth, not one magic layer.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: إخفاء وترميز بيدك في Python",
          en: "From zero: masking and tokenization by hand in Python",
        },
        paragraphs: {
          ar: [
            "سنخفي بريدًا وهاتفًا للعرض، ونرمّز معرّف عميلة برمز ثابت عبر بصمة تجزئة (Hash) مع ملح سري، فيبقى الربط التحليلي ممكنًا دون كشف المعرّف. غيّر الملح ولاحظ تغيّر الرمز: الملح سرّ يحفظ منفصلًا عن البيانات.",
            "تحذير منهجي: تجزئة بلا ملح لمعرّفات قصيرة قابلة للكسر بالتخمين، لأن المهاجم يجرّب كل الأرقام الممكنة. لذلك الملح السري وإدارة المفاتيح جزء من التصميم لا إضافة لاحقة.",
          ],
          en: [
            "We mask an email and phone for display, and tokenize a customer ID with a salted hash fingerprint, keeping analytical linkage possible without exposing the ID. Change the salt and watch the token change: the salt is a secret kept separate from data.",
            "Method warning: unsalted hashing of short identifiers is breakable by guessing, since an attacker tries every possible number. So secret salt and key management are part of the design, not a later add-on.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# إخفاء للعرض وترميز بملح سري (بيانات خيالية)\nimport hashlib\nemail, phone, customer_id = 'sara@example.com', '01001234567', 'CUST-1042'\nmasked_email = email[0] + '***@' + email.split('@')[1]\nmasked_phone = '*' * 7 + phone[-4:]\nsalt = 'store-secret-salt'  # في الإنتاج: سر في خزنة مفاتيح\ntoken = hashlib.sha256((salt + customer_id).encode()).hexdigest()[:12]\nprint(f'email={masked_email}')\nprint(f'phone={masked_phone}')\nprint(f'token={token}')",
          explanation: {
            ar: "سطرًا سطرًا: (1) مكتبة التجزئة. (2) بيانات خيالية. (3) بريد مخفي يبقي أول حرف والنطاق. (4) هاتف يبقي آخر أربعة أرقام. (5) ملح سري مثالي للتعليم فقط. (6) رمز من بصمة SHA-256 مختصرة. (7-9) مخرجات آمنة للعرض والسجلات: تعرّف كافٍ للعمل، كشف غير كافٍ للضرر.",
            en: "Line by line: (1) hashing library. (2) fictional data. (3) masked email keeping first letter and domain. (4) phone keeping last four digits. (5) teaching-only secret salt. (6) token from shortened SHA-256 fingerprint. (7-9) display- and log-safe output: enough recognition to work, not enough exposure to harm.",
          },
          expectedOutput:
            "email=s***@example.com\nphone=*******4567\ntoken=fade363531c6",
        },
      },
      {
        title: {
          ar: "إخفاء ديناميكي في SQL حسب الدور",
          en: "Dynamic masking in SQL by role",
        },
        paragraphs: {
          ar: [
            "قواعد بيانات حديثة تدعم إخفاءً ديناميكيًا: العمود نفسه يظهر كاملًا للمالية ومخفيًا لغيرها، دون نسخ بيانات. المثال التالي بصيغة عامة قريبة من SQL Server وPostgreSQL بامتدادات؛ الفكرة تنتقل بين الأنظمة وإن اختلفت الصياغة، فتحقق من وثائق نظامك.",
            "اجمع الإخفاء مع أقل امتياز: الدعم يرى آخر أربعة أرقام فقط، والمحلل لا يرى العمود أصلًا، والمالية ترى المبالغ لا الهواتف. كل دور يرى شريحة عمله لا أكثر.",
          ],
          en: [
            "Modern databases support dynamic masking: the same column appears full to finance and masked to others, without copying data. The example is generic, close to SQL Server and PostgreSQL with extensions; the idea transfers across systems though syntax differs, so check your system's docs.",
            "Combine masking with least privilege: support sees only last four digits, analyst does not see the column at all, finance sees amounts not phones. Each role sees its work slice, no more.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- عرض مخفي للهاتف لفريق الدعم: آخر أربعة أرقام فقط\nSELECT customer_id,\n       '*******' || RIGHT(phone, 4) AS phone_masked,\n       city\nFROM customers\nWHERE customer_id = 'CUST-1042';\n-- النتيجة المتوقعة: CUST-1042 | *******4567 | Cairo\n-- المالية ترى المبالغ من جدول آخر، لا الهواتف أصلًا",
          explanation: {
            ar: "الاستعلام يبني هاتفًا مخفيًا بدمج نجوم مع آخر أربعة أرقام، فيتحقق الدعم من العميلة دون كشف الرقم. النتيجة المتوقعة مكتوبة في التعليق لتقارنها عند التشغيل على بيانات تجريبية.",
            en: "The query builds a masked phone joining stars with the last four digits, so support verifies the customer without exposing the number. Expected result is in the comment to compare when running on test data.",
          },
        },
      },
      {
        title: {
          ar: "تشفير وDLP: طبقات لا عصا سحرية",
          en: "Encryption and DLP: layers, not a magic wand",
        },
        paragraphs: {
          ar: [
            "تشفير النقل TLS يحمي البيانات في الطريق من التنصت، وتشفير التخزين يحمي قرصًا مسروقًا أو نسخة احتياطية ضائعة، لكن لا أحد منهما يحمي من حساب مخوّل يصدّر بإرادته؛ هنا يأتي أقل امتياز وDLP والتسجيل. كل طبقة تغطي ثغرة أختها.",
            "قاعدة DLP عملية لمتجر نور: تنبيه عند إرسال ملف فيه أكثر من 100 بريد عميل لخارج الشركة، منع عند رصد نمط بطاقة كامل، واستثناء موثق بموافقة مالك لشريك معالجة معتمد. راجع التنبيهات أسبوعيًا واضبط العتبات حتى لا يتحول DLP لضجيج يُهمل.",
          ],
          en: [
            "TLS transit encryption protects data on the road from eavesdropping; storage encryption protects a stolen disk or lost backup; neither protects against an authorized account exporting willingly — there least privilege, DLP, and logging come in. Each layer covers its sister's gap.",
            "A practical DLP rule for Noor Store: alert when a file with over 100 customer emails is sent externally, block on a full card pattern, documented exception with owner approval for an approved processing partner. Review alerts weekly and tune thresholds so DLP does not become ignored noise.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي تقنية لأي حاجة؟",
            en: "Decision: which technique for which need?",
          },
          headers: {
            ar: ["الحاجة", "التقنية", "مثال"],
            en: ["Need", "Technique", "Example"],
          },
          rows: [
            {
              cellsAr: ["عرض آمن للدعم", "إخفاء (Masking)", "هاتف *******4567"],
              cellsEn: [
                "Safe display for support",
                "Masking",
                "Phone *******4567",
              ],
            },
            {
              cellsAr: [
                "تحليل بلا هوية قابلة للربط بمفتاح",
                "تعمية (Pseudonymization)",
                "رمز عميلة بملح سري",
              ],
              cellsEn: [
                "Analysis without identity, key-linkable",
                "Pseudonymization",
                "Salted customer token",
              ],
            },
            {
              cellsAr: [
                "مدفوعات بلا حفظ أرقام",
                "ترميز (Tokenization)",
                "رمز بطاقة عند مزود متخصص",
              ],
              cellsEn: [
                "Payments without storing numbers",
                "Tokenization",
                "Card token at specialist provider",
              ],
            },
            {
              cellsAr: [
                "مشاركة إحصائية لا عودة فيها",
                "تجهيل (Anonymization)",
                "مبيعات مجمعة بمدن كبيرة",
              ],
              cellsEn: [
                "Statistical sharing, no way back",
                "Anonymization",
                "Aggregated sales by large cities",
              ],
            },
            {
              cellsAr: [
                "حماية طريق وقرص",
                "تشفير (Encryption)",
                "TLS للنقل وتشفير تخزين",
              ],
              cellsEn: [
                "Protect road and disk",
                "Encryption",
                "TLS in transit, storage encryption",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: طبقات لا عصا سحرية",
            en: "Security: layers, not a magic wand",
          },
          body: {
            ar: "إخفاء وتشفير وDLP وأقل امتياز طبقات تتكامل؛ طبقة واحدة وحدها تترك ثغرة تغطيها أختها.",
            en: "Masking, encryption, DLP, and least privilege are integrated layers; any single layer leaves a gap its sister covers.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء في الواجهة وكشف في التصدير",
          en: "Mistake: masking in UI, exposing in export",
        },
        body: {
          ar: "إن كان التصدير يعطي القيم الكاملة، الإخفاء تجميل. طبّق السياسة على كل مخارج البيانات.",
          en: "If export gives full values, masking is decoration. Apply policy to every data exit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح التشفير بجانب البيانات",
          en: "Mistake: encryption key beside the data",
        },
        body: {
          ar: "قفل ومفتاحه معلق عليه لا يحمي. مفاتيح في خزنة منفصلة بصلاحيات وتدوير وتدقيق.",
          en: "A lock with its key hanging on it protects nothing. Keys in a separate vault with permissions, rotation, audit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: DLP يمنع كل شيء",
          en: "Mistake: DLP that blocks everything",
        },
        body: {
          ar: "منع شامل يعلّم الالتفاف ويعاقب العمل المشروع. تدرّج: توعية وتنبيه ثم منع للمقيّد الواضح.",
          en: "Total blocking teaches circumvention and punishes legitimate work. Graduate: educate, alert, then block clear restricted cases.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اخفِ ثلاثة حقول",
          en: "Exercise: mask three fields",
        },
        prompt: {
          ar: "اكتب Python يخفي: بريدًا، ورقم هوية خياليًا من 14 خانة يبقي آخر 3، وعنوانًا يبقي المدينة فقط. اطبع النتائج وبرّر ما أبقيته ظاهرًا لكل حقل.",
          en: "Write Python masking: an email, a fictional 14-digit ID keeping last 3, and an address keeping only city. Print results and justify what you kept visible per field.",
        },
        requirements: {
          ar: ["ثلاثة إخفاءات تعمل بمخرجات.", "تبرير عمل لكل جزء ظاهر."],
          en: [
            "Three working masks with output.",
            "Work justification for each visible part.",
          ],
        },
        hint: {
          ar: "اسأل: ما أقل ما يحتاجه الموظف لإنجاز مهمته؟ أبقِ ذلك فقط.",
          en: "Ask: what is the least the employee needs to do the task? Keep only that.",
        },
        solution: {
          language: "python",
          code: "email = 'omar@example.com'\nnational_id = '29001011234567'\naddress = '12 Nile Street, Cairo'\nprint(email[0] + '***@' + email.split('@')[1])\nprint('*' * 11 + national_id[-3:])\nprint('***, ' + address.split(', ')[1])",
          explanation: {
            ar: "أجزاء ظاهرة تكفي للتحقق والعمل، ومخفية تمنع الضرر؛ هذا توازن الإخفاء الجيد.",
            en: "Visible parts enough to verify and work, hidden parts preventing harm; that is good masking balance.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قواعد DLP متدرجة",
          en: "Exercise: graduated DLP rules",
        },
        prompt: {
          ar: "صمم 4 قواعد DLP لمتجر نور: لكل قاعدة النمط المرصود، الإجراء (تنبيه/منع)، الاستثناء المشروع، ومن يراجع التنبيهات ومتى.",
          en: "Design 4 DLP rules for Noor Store: per rule the detected pattern, action (alert/block), legitimate exception, and who reviews alerts and when.",
        },
        requirements: {
          ar: ["4 قواعد بأنماط محددة لا عامة.", "تدرج واضح لا منع شامل."],
          en: [
            "4 rules with specific patterns, not generic.",
            "Clear graduation, not total blocking.",
          ],
        },
        hint: {
          ar: "ابدأ بأخطر مخرج: ملف عملاء كامل وبطاقات، ثم وسّع.",
          en: "Start with the most dangerous exit: full customer file and cards, then expand.",
        },
        solution: {
          language: "bash",
          code: "cat > dlp-rules.txt <<'EOF'\n1. >100 customer emails to external mail -> alert owner, educate sender\n2. full card pattern anywhere outbound   -> block + security alert\n3. customers table export to USB        -> block, exception: owner approval\n4. support notes with phone patterns    -> weekly sample review, coaching\nReview: steward + security, weekly, tune thresholds\nEOF\ncat dlp-rules.txt",
          explanation: {
            ar: "قواعد متدرجة بمراجعة أسبوعية تحمي دون خنق العمل، وتتحسن بالضبط المستمر.",
            en: "Graduated rules with weekly review protect without strangling work, improving by continuous tuning.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الإخفاء للعرض، التعمية للربط بمفتاح، الترميز لاستبدال القيمة، التجهيل لقطع العودة.",
      "التشفير نقلًا وتخزينًا، والمفاتيح في خزنة منفصلة مدوّرة ومدققة.",
      "DLP متدرج متناسب يراقب المخارج ولا يعلّم الالتفاف.",
      "طبقات دفاع: تقليل وتصنيف ووصول وإخفاء وتشفير ومراقبة خروج.",
      "سياسة على كل المخارج، لا الواجهة وحدها.",
    ],
    takeawaysEn: [
      "Masking for display, pseudonymization for key-linkage, tokenization to replace value, anonymization to cut the way back.",
      "Encryption in transit and at rest; keys in a separate rotated audited vault.",
      "Proportionate graduated DLP watches exits without teaching circumvention.",
      "Defense in depth: minimize, classify, access, mask, encrypt, watch exits.",
      "Policy on every exit, not the UI alone.",
    ],
    glossary: [
      {
        term: "الإخفاء (Masking)",
        definition: {
          ar: "عرض جزء من القيمة وحجب باقيها كالهاتف المنتهي بأربعة أرقام.",
          en: "Showing part of a value and hiding the rest, like a phone ending in four digits.",
        },
      },
      {
        term: "الترميز (Tokenization)",
        definition: {
          ar: "استبدال القيمة الحساسة برمز عشوائي والأصل في خزنة منفصلة.",
          en: "Replacing a sensitive value with a random token, original in a separate vault.",
        },
      },
      {
        term: "التعمية (Pseudonymization)",
        definition: {
          ar: "استبدال المعرّف برمز قابل للربط بمفتاح منفصل، وتبقى بيانات شخصية.",
          en: "Replacing identifier with a key-linkable code; still personal data.",
        },
      },
      {
        term: "التجهيل (Anonymization)",
        definition: {
          ar: "إزالة إمكانية تعريف الفرد نهائيًا بالتجميع والتعميم والحذف.",
          en: "Irreversibly removing individual identifiability by aggregation, generalization, deletion.",
        },
      },
      {
        term: "منع التسرب (DLP)",
        definition: {
          ar: "مراقبة مخارج البيانات والتنبيه أو المنع عند أنماط حساسة.",
          en: "Watching data exits and alerting or blocking on sensitive patterns.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# إخفاء سريع لهاتف خيالي\nphone = '01001234567'\nprint('*' * 7 + phone[-4:])",
    quiz: [
      {
        questionAr: "دعم يرى هاتفًا *******4567. التقنية والغرض؟",
        questionEn: "Support sees phone *******4567. Technique and purpose?",
        optionsAr: [
          "تشفير تخزين، ولو تعارض ذلك مع غرض الجمع الأصلي",
          "إخفاء (Masking) للتحقق دون كشف الرقم كاملًا",
          "تجهيل نهائي",
          "نسخ احتياطي",
        ],
        optionsEn: [
          "Storage encryption, even if it conflicts with the original collection purpose",
          "Masking to verify without exposing the full number",
          "Final anonymization",
          "Backup",
        ],
        answer: 1,
        explanationAr: "إخفاء العرض يعطي كفاية عمل بلا كشف ضار.",
        explanationEn:
          "Display masking gives work sufficiency without harmful exposure.",
      },
      {
        questionAr:
          "رمز عميلة بملح سري قابل للربط بمفتاح منفصل. الحكم القانوني غالبًا؟",
        questionEn:
          "Salted customer token linkable via separate key. Likely legal status?",
        optionsAr: [
          "مجهول تمامًا، دون قياس أثره على العملاء أو الفرق، لأن الأداة وحدها تضمن النتيجة دائمًا",
          "تعمية (Pseudonymization) تبقى بيانات شخصية لأن العكس ممكن بالمفتاح",
          "عام",
          "محذوف",
        ],
        optionsEn: [
          "Fully anonymous, without measuring impact on customers or teams, because the tool alone always guarantees the outcome",
          "Pseudonymization; still personal data because reversal is possible with the key",
          "Public",
          "Deleted",
        ],
        answer: 1,
        explanationAr: "قابلية العكس بالمفتاح تبقيها شخصية في أنظمة كثيرة.",
        explanationEn: "Key-reversibility keeps it personal in many regimes.",
      },
      {
        questionAr:
          "قرص خادم سُرق والبيانات مشفرة تخزينًا ومفاتيحها بخزنة منفصلة. النتيجة؟",
        questionEn:
          "Server disk stolen; data encrypted at rest, keys in separate vault. Result?",
        optionsAr: [
          "تسريب مؤكد، لأن الأداة وحدها تضمن النتيجة دائمًا",
          "القرص وحده غير مقروء؛ التشفير أدى دوره",
          "لا فائدة للتشفير",
          "العملاء يُبلَّغون حتمًا بتسريب مؤكد",
        ],
        optionsEn: [
          "Certain leak, because the tool alone always guarantees the outcome",
          "Disk alone unreadable; encryption did its job",
          "Encryption useless",
          "Customers must be told of a certain leak",
        ],
        answer: 1,
        explanationAr:
          "فصل المفتاح عن البيانات هو ما يجعل تشفير التخزين حقيقيًا.",
        explanationEn:
          "Separating key from data is what makes storage encryption real.",
      },
      {
        questionAr:
          "DLP يمنع كل مرفق خارجي فبدأ الموظفون استخدام بريدهم الشخصي. الدرس؟",
        questionEn:
          "DLP blocks every external attachment; staff start using personal email. Lesson?",
        optionsAr: [
          "زد المنع",
          "منع شامل يعلّم الالتفاف؛ تدرّج متناسب مع استثناء مشروع",
          "الموظفون أعداء",
          "أوقف البريد",
        ],
        optionsEn: [
          "Block more",
          "Total blocking teaches circumvention; proportionate graduation with legitimate exception",
          "Staff are enemies",
          "Stop email",
        ],
        answer: 1,
        explanationAr: "حماية تعاقب العمل المشروع تُهزم من الداخل.",
        explanationEn:
          "Protection punishing legitimate work is defeated from inside.",
      },
    ],
  },
  {
    slug: "privacy-principles-data-subject-rights",
    titleAr: "مبادئ الخصوصية (Privacy Principles) وحقوق أصحاب البيانات",
    titleEn: "Privacy Principles and Data Subject Rights",
    summaryAr:
      "الخصوصية (Privacy) ليست سياسة منشورة بل ممارسة يومية: مبادئ الخصوصية بالتصميم (Privacy by Design)، وحقوق أصحاب البيانات (Data Subject Rights) في الوصول والتصحيح والحذف والنقل، وكيف ينفذها متجر نور في مهلة محددة بسجل موثق.",
    summaryEn:
      "Privacy is not a published policy but daily practice: privacy by design principles and data subject rights of access, rectification, erasure, and portability, and how Noor Store fulfils them within a set deadline with a documented record.",
    duration: "80 دقيقة",
    source: "https://www.nist.gov/privacy-framework",
    prerequisitesAr: [
      "التصنيف والوصول والإخفاء من الدروس السابقة.",
      "معرفة عامة بحسابات عملاء وطلبات دعم.",
    ],
    prerequisitesEn: [
      "Classification, access, and masking from previous lessons.",
      "General familiarity with customer accounts and support requests.",
    ],
    objectivesAr: [
      "تطبيق مبادئ الخصوصية: تقليل وغرض وشفافية وأمن ومساءلة.",
      "شرح الخصوصية بالتصميم (Privacy by Design) والإعدادات الافتراضية الحامية.",
      "تنفيذ حقوق الوصول والتصحيح والحذف والنقل والاعتراض عمليًا.",
      "بناء تدفق طلب حقوق بمهلة وتحقق هوية وسجل تنفيذ.",
      "التمييز بين الحذف والتجهيل والاحتفاظ القانوني المتعارض.",
    ],
    objectivesEn: [
      "Apply privacy principles: minimization, purpose, transparency, security, accountability.",
      "Explain privacy by design and protective defaults.",
      "Implement access, rectification, erasure, portability, and objection rights practically.",
      "Build a rights-request flow with deadline, identity check, and execution log.",
      "Distinguish erasure, anonymization, and conflicting legal retention.",
    ],
    explanationAr: [
      "الخصوصية (Privacy) حق الإنسان في التحكم بمعلوماته: ماذا يُجمع عنه، ولماذا، ومن يراه، وكم يبقى. مبادئها العملية عبر الأنظمة الحديثة متقاربة: مشروعية وشفافية (Lawfulness & Transparency) فلا جمع خفي، تحديد الغرض (Purpose Limitation) فبيانات الشحن لا تصبح تسويقًا بلا أساس، تقليل البيانات (Minimization)، الدقة (Accuracy)، تحديد الاحتفاظ (Storage Limitation)، السلامة والسرية (Integrity & Confidentiality)، والمساءلة (Accountability) أي إثبات الامتثال لا ادعاؤه. هذه ليست شعارات قانونية؛ كل مبدأ قرار تصميم يومي في نموذج تسجيل وحقل قاعدة وصلاحية وصول.",
      "الخصوصية بالتصميم (Privacy by Design) تعني بناء الحماية في المنتج منذ أول رسم، لا ترقيعها بعد إطلاق: إعدادات افتراضية حامية (Privacy by Default) فالمشاركة التسويقية مغلقة حتى يوافق العميل، جمع أقل، وصول أضيق، وحذف تلقائي بجدولة. تعديل منتج حي لاحقًا أغلى وأصعب وأخطر من تصميمه حاميًا ابتداءً، تمامًا كأمن البرمجيات. في متجر نور: نموذج طلب بلا تاريخ ميلاد، موافقة تسويق منفصلة غير مفعّلة مسبقًا، وصفحة حساب تعرض للعميلة بياناتها وزر حذف واضح لا مدفون.",
      "حقوق أصحاب البيانات (Data Subject Rights) ترجمة المبادئ لطلبات ملموسة: الوصول (Access) أن تعرف العميلة ماذا نحفظ عنها، التصحيح (Rectification) إصلاح خطأ، الحذف (Erasure) محو ما لا أساس لبقائه، النقل (Portability) أخذ بياناتها بصيغة قابلة للقراءة آليًا، الاعتراض (Objection) على تسويق أو معالجة معينة، وتقييد المعالجة (Restriction) أثناء نزاع. تنفيذها يحتاج ما بنيناه: جرد يعرف أماكن النسخ، هوية متحقق منها حتى لا نسلّم بيانات لمنتّحل، مهلة محددة غالبًا شهر في أنظمة كثيرة، وسجل تنفيذ يثبت ما حُذف ومتى وما بقي لسبب قانوني كفواتير محاسبية تُجهَّل هويتها بعد مدتها. حق بلا عملية تنفيذ موثقة وعد فارغ.",
    ],
    explanationEn: [
      "Privacy is a person's right to control their information: what is collected about them, why, who sees it, how long it stays. Its practical principles across modern regimes converge: lawfulness and transparency — no secret collection; purpose limitation — shipping data does not become marketing without a basis; minimization; accuracy; storage limitation; integrity and confidentiality; and accountability — proving compliance, not claiming it. These are not legal slogans; each principle is a daily design decision in a signup form, a database field, an access permission.",
      "Privacy by design means building protection into the product from the first sketch, not patching after launch: privacy by default so marketing sharing is off until the customer agrees, collect less, narrower access, scheduled automatic deletion. Retrofitting a live product later is costlier, harder, and riskier than designing it protective from the start, exactly like software security. At Noor Store: an order form with no birthdate, separate marketing consent not pre-ticked, and an account page showing the customer her data with a clear, not buried, delete button.",
      "Data subject rights translate principles into concrete requests: access — the customer learns what we hold; rectification — fixing an error; erasure — removing what has no basis to remain; portability — taking her data in machine-readable form; objection to marketing or certain processing; restriction during a dispute. Fulfilling them needs what we built: inventory knowing copy locations, verified identity so we do not hand data to an impersonator, a set deadline often one month in many regimes, and an execution log proving what was deleted, when, and what remained for legal reasons like accounting invoices anonymized after their term. A right without a documented fulfilment process is an empty promise.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: تصدير بيانات عميلة وحذفها في Python",
          en: "From zero: exporting and deleting a customer's data in Python",
        },
        paragraphs: {
          ar: [
            "نمثّل سجلات متجر نور في قاموسين: عملاء وطلبات. طلب وصول يصدّر بيانات عميلة واحدة، وطلب حذف يزيلها ويجهّل طلباتها المحاسبية بإبقاء المبلغ بلا هوية. لاحظ أن الحذف الصحيح ليس زرًا واحدًا بل قرار لكل نظام ونسخة.",
            "في الإنتاج تتعدد الأنظمة: قاعدة، تسويق، دعم، نسخ احتياطية بجدولة حذف، وسجلات. لذلك الجرد والنسب شرطا تنفيذ الحقوق، لا رفاهية توثيق.",
          ],
          en: [
            "We model Noor Store records in two dictionaries: customers and orders. An access request exports one customer's data; an erasure request removes her and anonymizes her accounting orders keeping amount without identity. Notice correct erasure is not one button but a decision per system and copy.",
            "In production systems multiply: database, marketing, support, backups with deletion scheduling, logs. So inventory and lineage are preconditions for fulfilling rights, not documentation luxury.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# طلب وصول ثم حذف لعميلة خيالية في متجر نور\ncustomers = {'C1': 'sara@example.com', 'C2': 'omar@example.com'}\norders = [{'customer': 'C1', 'amount': 450}, {'customer': 'C2', 'amount': 300}]\n# حق الوصول: تصدير بيانات C1 فقط\nexport = {'customer': customers['C1'],\n          'orders': [o for o in orders if o['customer'] == 'C1']}\nprint(f\"export={export}\")\n# حق الحذف: إزالة الهوية وتجهيل الطلبات المحاسبية\ndel customers['C1']\nfor o in orders:\n    if o['customer'] == 'C1':\n        o['customer'] = 'ANONYMIZED'\nprint(f'customers_left={list(customers)} orders={orders}')",
          explanation: {
            ar: "سطرًا سطرًا: (1-2) عميلان وطلبان خياليان. (3-5) تصدير بيانات C1 وحدها دون تسريب C2. (6) طباعة التصدير. (7-11) حذف هوية C1 وتجهيل طلبها مع بقاء المبلغ للمحاسبة. النتيجة: حقان منفذان، وبيانات عميل آخر لم تُمس، وسجل مالي بلا هوية.",
            en: "Line by line: (1-2) two fictional customers and orders. (3-5) export only C1's data without leaking C2. (6) print export. (7-11) delete C1 identity, anonymize her order keeping amount for accounting. Result: two rights fulfilled, another customer's data untouched, financial record without identity.",
          },
          expectedOutput:
            "export={'customer': 'sara@example.com', 'orders': [{'customer': 'C1', 'amount': 450}]}\ncustomers_left=['C2'] orders=[{'customer': 'ANONYMIZED', 'amount': 450}, {'customer': 'C2', 'amount': 300}]",
        },
      },
      {
        title: {
          ar: "تدفق طلب حقوق بمهلة وسجل",
          en: "Rights-request flow with deadline and log",
        },
        paragraphs: {
          ar: [
            "التدفق السليم: استلام وتسجيل بتاريخ، تحقق هوية متناسب لا يطلب بيانات زائدة، بحث في الجرد عن كل النسخ، تنفيذ أو رفض معلل جزئيًا لسبب قانوني، رد للعميلة بما تم، وسجل تنفيذ محفوظ. مهلة داخلية أقصر من القانونية، كأسبوعين، تترك هامشًا للتعقيد.",
            "أخطاء قاتلة: تسليم تصدير لمنتّحل بلا تحقق، حذف من القاعدة ونسيان أداة التسويق والنسخ الاحتياطية، ورفض شامل بلا تعليل. كلها تُمنع بالجرد والتدفق والسجل، وهي ثمرة الدروس السابقة مجتمعة.",
          ],
          en: [
            "Sound flow: receive and date-log, proportionate identity check asking no excess data, search inventory for all copies, fulfil or partially refuse with legal reasoning, reply to the customer with what was done, keep an execution log. An internal deadline shorter than the legal one, like two weeks, leaves margin for complexity.",
            "Fatal errors: handing an export to an impersonator without verification, deleting from the database and forgetting the marketing tool and backups, blanket refusal without reasoning. All are prevented by inventory, flow, and log — the combined fruit of previous lessons.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي حق وأي إجراء؟",
            en: "Decision: which right, which action?",
          },
          headers: {
            ar: ["طلب العميلة", "الحق", "إجراء متجر نور"],
            en: ["Customer request", "Right", "Noor Store action"],
          },
          rows: [
            {
              cellsAr: [
                "ماذا تحفظون عني؟",
                "الوصول (Access)",
                "تصدير موثق بعد تحقق هوية",
              ],
              cellsEn: [
                "What do you hold about me?",
                "Access",
                "Documented export after identity check",
              ],
            },
            {
              cellsAr: [
                "رقم هاتفي خطأ",
                "التصحيح (Rectification)",
                "إصلاح في كل الأنظمة وتأكيد",
              ],
              cellsEn: [
                "My phone number is wrong",
                "Rectification",
                "Fix in all systems and confirm",
              ],
            },
            {
              cellsAr: [
                "احذفوا حسابي",
                "الحذف (Erasure)",
                "حذف الهوية وتجهيل ما يلزم قانونًا",
              ],
              cellsEn: [
                "Delete my account",
                "Erasure",
                "Delete identity, anonymize legally required records",
              ],
            },
            {
              cellsAr: [
                "أريد بياناتي لمتجر آخر",
                "النقل (Portability)",
                "ملف JSON/CSV قابل للقراءة آليًا",
              ],
              cellsEn: [
                "I want my data for another store",
                "Portability",
                "Machine-readable JSON/CSV file",
              ],
            },
            {
              cellsAr: [
                "أوقفوا رسائل التسويق",
                "الاعتراض (Objection)",
                "إيقاف فوري وقائمة كبح محدثة",
              ],
              cellsEn: [
                "Stop marketing messages",
                "Objection",
                "Immediate stop, updated suppression list",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الخصوصية بالتصميم في قرارات صغيرة",
          en: "Privacy by design in small decisions",
        },
        paragraphs: {
          ar: [
            "نموذج تسجيل يطلب الجنس وتاريخ الميلاد لشراء مصباح ينتهك التقليل؛ خانة موافقة مفعّلة مسبقًا تنتهك الافتراضي الحامي؛ زر حذف مدفون في خمس قوائم ينتهك الشفافية. الخصوصية تُبنى أو تُهدم في تفاصيل كهذه، لا في وثيقة سياسة طويلة لا يقرأها أحد.",
            "راجع منتجك بعين عميلة: هل أفهم ماذا يُجمع ولماذا؟ هل أستطيع الرفض دون خسارة الخدمة الأساسية؟ هل أرى بياناتي وأصححها وأحذفها بسهولة؟ إجابات صادقة بنعم هي الخصوصية الحقيقية، وما عداها تسويق.",
          ],
          en: [
            "A signup form asking gender and birthdate to buy a lamp violates minimization; a pre-ticked consent box violates protective defaults; a delete button buried in five menus violates transparency. Privacy is built or demolished in such details, not in a long policy document nobody reads.",
            "Review your product with a customer's eyes: do I understand what is collected and why? Can I refuse without losing the core service? Can I see, correct, and delete my data easily? Honest yes answers are real privacy; anything else is marketing.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ليست استشارة قانونية",
            en: "Note: not legal advice",
          },
          body: {
            ar: "هذا الدرس تعليم عام في مبادئ الخصوصية وحقوقها؛ القوانين تختلف ببلدك وقطاعك وتتغير، فتحقق من القانون الحالي واستشر مختصًا قبل قرارات ملزمة.",
            en: "This lesson is general education in privacy principles and rights; laws differ by country and sector and change, so verify current law and consult a specialist before binding decisions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سياسة خصوصية منسوخة لا تطابق الواقع",
          en: "Mistake: copied privacy policy not matching reality",
        },
        body: {
          ar: "وثيقة تعد بحذف خلال أسبوع وعملية تستغرق شهرين كذب موثق. اكتب ما تفعل، وافعل ما تكتب.",
          en: "A document promising deletion in a week while the process takes two months is documented falsehood. Write what you do; do what you write.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحقق هوية يطلب بيانات أكثر مما يحمي",
          en: "Mistake: identity check asking more data than it protects",
        },
        body: {
          ar: "طلب صورة هوية لحذف حساب تسوق عادي جمع زائد وخطر جديد. تحقق متناسب: رابط لبريد مسجل غالبًا يكفي.",
          en: "Demanding ID photo to delete a normal shopping account is excess collection and new risk. Proportionate check: a link to the registered email often suffices.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف القاعدة ونسيان النسخ",
          en: "Mistake: deleting the database, forgetting copies",
        },
        body: {
          ar: "تسويق ودعم ونسخ احتياطية وملفات تصدير نسخ كاملة الخطر. الجرد قائمة الحذف الإلزامية.",
          en: "Marketing, support, backups, and export files are full-risk copies. The inventory is the mandatory deletion checklist.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدفق طلب حذف كامل",
          en: "Exercise: complete erasure-request flow",
        },
        prompt: {
          ar: "اكتب تدفق حذف لمتجر نور في 7 خطوات: من الاستلام إلى الرد، مع مهلة كل خطوة ومسؤولها، ونقطة تعارض الاحتفاظ المحاسبي وكيف تُعالج.",
          en: "Write Noor Store's erasure flow in 7 steps: receipt to reply, with each step's deadline and owner, and the accounting-retention conflict point and its handling.",
        },
        requirements: {
          ar: [
            "7 خطوات بمهل ومسؤولين.",
            "معالجة صريحة للنسخ الاحتياطية والتسويق.",
          ],
          en: [
            "7 steps with deadlines and owners.",
            "Explicit handling of backups and marketing.",
          ],
        },
        hint: {
          ar: "ابدأ بتحقق هوية متناسب وانتهِ بسجل تنفيذ ورد للعميلة.",
          en: "Start with proportionate identity check, end with execution log and customer reply.",
        },
        solution: {
          language: "bash",
          code: "cat > erasure-flow.txt <<'EOF'\n1 receive+log date        support      day 0\n2 verify identity (email link) support day 1\n3 search inventory copies steward      day 2\n4 delete db+marketing+support custodian day 5\n5 backups: schedule purge custodian    next cycle <=30d\n6 accounting: anonymize identity, keep amounts finance\n7 reply + execution log   owner        day 7\nEOF\ncat erasure-flow.txt",
          explanation: {
            ar: "تدفق بمهل ومسؤولين يحوّل الحق من وعد إلى عملية قابلة للقياس والتدقيق.",
            en: "A flow with deadlines and owners turns a right from promise into measurable, auditable process.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق خصوصية بالتصميم",
          en: "Exercise: privacy-by-design audit",
        },
        prompt: {
          ar: "افحص نموذج تسجيل خدمة تعرفها واكتب 5 ملاحظات: حقول زائدة، موافقات مفعّلة مسبقًا، غموض غرض، صعوبة حذف، إعدادات مشاركة افتراضية. اقترح إصلاحًا لكل ملاحظة.",
          en: "Examine a signup form of a service you know and write 5 observations: excess fields, pre-ticked consents, purpose ambiguity, deletion difficulty, default sharing settings. Propose a fix per observation.",
        },
        requirements: {
          ar: ["5 ملاحظات حقيقية محددة.", "إصلاح عملي لكل ملاحظة."],
          en: [
            "5 specific real observations.",
            "Practical fix per observation.",
          ],
        },
        hint: {
          ar: "جرّب إنشاء حساب وحذفه بنفسك وعدّ الخطوات والعقبات.",
          en: "Try creating and deleting an account yourself; count steps and obstacles.",
        },
        solution: {
          language: "bash",
          code: "cat > privacy-audit.txt <<'EOF'\n1 birthdate required to buy lamp -> make optional/remove\n2 marketing consent pre-ticked   -> default off, separate\n3 purpose text vague             -> one clear sentence per use\n4 delete buried in 5 menus       -> account page button\n5 profile public by default      -> private by default\nEOF\ncat privacy-audit.txt",
          explanation: {
            ar: "خمسة إصلاحات صغيرة كهذه تصنع خصوصية حقيقية أكثر من وثيقة سياسة جديدة.",
            en: "Five small fixes like these make more real privacy than a new policy document.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مبادئ الخصوصية قرارات تصميم يومية: تقليل وغرض وشفافية ومساءلة.",
      "الخصوصية بالتصميم وافتراضيات حامية منذ أول رسم.",
      "الحقوق عملية تنفيذ: تحقق وبحث جرد ومهلة وسجل ورد.",
      "الحذف يشمل كل النسخ، والمحاسبي يُجهَّل لا يبقى بهوية.",
      "اكتب ما تفعل وافعل ما تكتب؛ تحقق من قانون بلدك الحالي.",
    ],
    takeawaysEn: [
      "Privacy principles are daily design decisions: minimization, purpose, transparency, accountability.",
      "Privacy by design and protective defaults from the first sketch.",
      "Rights are a fulfilment process: verify, inventory search, deadline, log, reply.",
      "Erasure covers all copies; accounting records are anonymized, not kept identified.",
      "Write what you do and do what you write; verify your country's current law.",
    ],
    glossary: [
      {
        term: "الخصوصية (Privacy)",
        definition: {
          ar: "حق الإنسان في التحكم بمعلوماته جمعًا واستخدامًا واحتفاظًا.",
          en: "A person's right to control their information in collection, use, and retention.",
        },
      },
      {
        term: "الخصوصية بالتصميم (Privacy by Design)",
        definition: {
          ar: "بناء الحماية في المنتج منذ التصميم لا ترقيعها بعد الإطلاق.",
          en: "Building protection into the product from design, not patching after launch.",
        },
      },
      {
        term: "حق الوصول (Right of Access)",
        definition: {
          ar: "معرفة صاحب البيانات ماذا يُحفظ عنه والحصول على نسخة.",
          en: "Data subject knowing what is held about them and obtaining a copy.",
        },
      },
      {
        term: "حق الحذف (Right to Erasure)",
        definition: {
          ar: "محو البيانات الشخصية حين لا أساس مشروع لبقائها.",
          en: "Removing personal data when no lawful basis remains to keep it.",
        },
      },
      {
        term: "المساءلة (Accountability)",
        definition: {
          ar: "إثبات الامتثال بسجلات وعمليات لا ادعاؤه بالكلام.",
          en: "Proving compliance with records and processes, not claiming it in words.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# حالة طلب حقوق واحد\nrequest = {'type': 'erasure', 'day': 3, 'deadline': 14}\nprint('on track' if request['day'] <= request['deadline'] else 'ESCALATE')",
    quiz: [
      {
        questionAr:
          "نموذج شراء مصباح يطلب تاريخ ميلاد وجنس إلزاميًا. المبدأ المنتهك؟",
        questionEn:
          "Lamp purchase form requires birthdate and gender. Principle violated?",
        optionsAr: [
          "الحداثة، مهما كانت حساسية البيانات أو حجمها",
          "تقليل البيانات (Minimization)",
          "التفرّد",
          "النسب",
        ],
        optionsEn: [
          "Freshness, whatever the data sensitivity or volume",
          "Data minimization",
          "Uniqueness",
          "Lineage",
        ],
        answer: 1,
        explanationAr: "جمع ما لا يحتاجه الغرض انتهاك تقليل وخطر زائد.",
        explanationEn:
          "Collecting what the purpose does not need violates minimization and adds risk.",
      },
      {
        questionAr: "عميلة تطلب حذفها وفواتيرها لازمة محاسبيًا. الحل؟",
        questionEn:
          "Customer requests erasure; her invoices are legally required for accounting. Solution?",
        optionsAr: [
          "رفض كامل، اعتمادًا على الانطباع العام وحده، دون توثيق أو مسؤول محدد",
          "حذف الهوية وتجهيل الفواتير مع إبقاء المبالغ، وتعليل ذلك لها",
          "تجاهل الطلب",
          "حذف الفواتير فورًا مخالفًا القانون",
        ],
        optionsEn: [
          "Full refusal, relying on general impression alone, without documentation or a named owner",
          "Delete identity, anonymize invoices keeping amounts, and explain this to her",
          "Ignore the request",
          "Delete invoices immediately against the law",
        ],
        answer: 1,
        explanationAr: "توازن الحق والالتزام القانوني بالتجهيل والشفافية.",
        explanationEn:
          "Balance right and legal duty by anonymization and transparency.",
      },
      {
        questionAr: "موافقة تسويق مفعّلة مسبقًا في نموذج التسجيل. الحكم؟",
        questionEn: "Marketing consent pre-ticked in signup form. Verdict?",
        optionsAr: [
          "خصوصية بالتصميم، دون توثيق أو مسؤول محدد، في كل الأنظمة والبلدان بالطريقة نفسها",
          "انتهاك افتراضي حامٍ؛ الموافقة يجب أن تكون فعلًا حرًا واضحًا",
          "ذكاء تسويقي",
          "مطلوب قانونًا",
        ],
        optionsEn: [
          "Privacy by design, without documentation or a named owner, in all systems and countries identically",
          "Violates protective defaults; consent must be a free clear act",
          "Marketing cleverness",
          "Legally required",
        ],
        answer: 1,
        explanationAr: "الافتراضي الحامي مغلق حتى يوافق الإنسان بوعي.",
        explanationEn:
          "Protective default is off until the person consciously agrees.",
      },
      {
        questionAr: "تصدير بيانات أُرسل دون تحقق هوية لمن طلب بالبريد. الخطر؟",
        questionEn:
          "Data export sent without identity check to whoever emailed. The risk?",
        optionsAr: [
          "لا خطر",
          "تسليم بيانات عميلة لمنتّحل محتمل؛ تحقق متناسب شرط",
          "بطء فقط",
          "زيادة مبيعات",
        ],
        optionsEn: [
          "No risk",
          "Handing a customer's data to a possible impersonator; proportionate verification is required",
          "Only slowness",
          "More sales",
        ],
        answer: 1,
        explanationAr: "حق الوصول نفسه يصبح ثغرة بلا تحقق هوية.",
        explanationEn:
          "The access right itself becomes a hole without identity verification.",
      },
    ],
  },
  {
    slug: "consent-lawful-basis-purpose",
    titleAr: "الموافقة والأساس المشروع (Consent & Lawful Basis) وتحديد الغرض",
    titleEn: "Consent, Lawful Basis, and Purpose Limitation",
    summaryAr:
      "لا معالجة بلا أساس. تعلّم الأسس المشروعة (Lawful Bases) للمعالجة، وشروط موافقة (Consent) صحيحة قابلة للسحب، وتحديد الغرض (Purpose Limitation) الذي يمنع تحويل بيانات الشحن إلى تسويق خفي، مع سجل موافقات قابل للتشغيل في متجر نور.",
    summaryEn:
      "No processing without a basis. Learn lawful bases for processing, conditions of valid withdrawable consent, and purpose limitation preventing shipping data becoming hidden marketing, with a runnable consent registry at Noor Store.",
    duration: "75 دقيقة",
    source: "https://gdpr.eu/article-6-how-to-process-personal-data-legally/",
    prerequisitesAr: [
      "الدرس السابق: مبادئ الخصوصية والحقوق.",
      "معرفة عامة بنماذج تسجيل ورسائل تسويقية.",
    ],
    prerequisitesEn: [
      "Previous lesson: privacy principles and rights.",
      "General familiarity with signup forms and marketing messages.",
    ],
    objectivesAr: [
      "اختيار أساس مشروع مناسب لكل معالجة في متجر نور.",
      "بناء موافقة صحيحة: حرة ومحددة ومستنيرة وواضحة وقابلة للسحب.",
      "إدارة سحب الموافقة وقوائم الكبح (Suppression Lists) فورًا.",
      "تطبيق تحديد الغرض عند إعادة استخدام البيانات لغرض جديد.",
      "بناء سجل موافقات Python يقرر الإرسال أو المنع بأسباب.",
    ],
    objectivesEn: [
      "Choose a fitting lawful basis for each Noor Store processing activity.",
      "Build valid consent: free, specific, informed, clear, and withdrawable.",
      "Manage consent withdrawal and suppression lists immediately.",
      "Apply purpose limitation when reusing data for a new purpose.",
      "Build a Python consent registry deciding send or block with reasons.",
    ],
    explanationAr: [
      "كل معالجة بيانات شخصية تحتاج أساسًا مشروعًا (Lawful Basis) يبررها قبل أن تبدأ، لا تبريرًا يُخترع بعد الشكوى. الأسس المشهورة في أنظمة كثيرة: تنفيذ عقد (Contract) كاستخدام العنوان لشحن طلب اشترته العميلة، التزام قانوني (Legal Obligation) كحفظ فواتير للمحاسبة، مصلحة مشروعة (Legitimate Interests) كمنع الاحتيال بموازنة موثقة ضد حقوق الفرد، موافقة (Consent) كرسائل تسويقية اختيارية، وحماية مصالح حيوية أو مهمة عامة في سياقات خاصة. اختيار الأساس قرار موثق في سجل المعالجة، ولا يصح التنقل بين الأسس انتهازيًا حين يفشل أحدها؛ إن بنيت التسويق على الموافقة وسُحبت، لا تدّعِ فجأة مصلحة مشروعة للاستمرار.",
      "الموافقة الصحيحة لها شروط صارمة لأنها تُساء كثيرًا: حرة (Freely Given) بلا إكراه ولا ربط بخدمة لا تحتاجها، محددة (Specific) لغرض بعينه لا «كل شيء»، مستنيرة (Informed) بلغة مفهومة لا نص قانوني غامض، واضحة بفعل إيجابي (Unambiguous) كخانة غير مفعّلة يختارها الإنسان، وقابلة للسحب (Withdrawable) بسهولة منحها نفسها. خانة مفعّلة مسبقًا، وموافقة مدفونة في شروط طويلة، وزر إلغاء اشتراك يحتاج مكالمة هاتفية، كلها موافقات باطلة أخلاقًا وغالبًا قانونًا. وسجل الموافقة يثبت من وافق ومتى وعلى أي نص وبأي وسيلة.",
      "تحديد الغرض (Purpose Limitation) جدار بين الاستخدامات: بيانات جُمعت للشحن تُستخدم للشحن، وإعادة استخدامها لتسويق أو تدريب نموذج ذكاء اصطناعي غرض جديد يحتاج أساسه وتقييم توافقه مع الغرض الأصلي وتوقعات العميلة المعقولة. في متجر نور: بريد الطلب لرسائل حالة الشحن أساسه العقد، ونفس البريد لنشرة عروض أسبوعية يحتاج موافقة منفصلة، وسحبها يوقف النشرة فورًا ولا يوقف رسائل الشحن لأن أساسها مختلف. هذا الفصل الدقيق هو ما يجعل الخصوصية عملية لا شعارًا، وسنبرمجه الآن.",
    ],
    explanationEn: [
      "Every personal-data processing needs a lawful basis justifying it before it starts, not a justification invented after a complaint. Famous bases in many regimes: contract — using the address to ship an order the customer bought; legal obligation — keeping invoices for accounting; legitimate interests — fraud prevention with documented balancing against individual rights; consent — optional marketing messages; vital interests or public task in special contexts. Choosing the basis is a documented decision in the processing record, and hopping between bases opportunistically when one fails is not allowed; if you built marketing on consent and it is withdrawn, do not suddenly claim legitimate interests to continue.",
      "Valid consent has strict conditions because it is much abused: freely given, without coercion or tying to a service that does not need it; specific to a defined purpose, not 'everything'; informed, in understandable language, not obscure legalese; unambiguous, by a positive act like an unticked box the person chooses; and withdrawable as easily as it was given. A pre-ticked box, consent buried in long terms, and an unsubscribe requiring a phone call are all void consent ethically and usually legally. The consent record proves who agreed, when, to what text, by what means.",
      "Purpose limitation is a wall between uses: data collected for shipping is used for shipping, and reusing it for marketing or training an AI model is a new purpose needing its own basis and compatibility assessment with the original purpose and the customer's reasonable expectations. At Noor Store: order email for shipment-status messages rests on contract; the same email for a weekly offers newsletter needs separate consent, and withdrawing it stops the newsletter immediately but not shipment messages, whose basis differs. This precise separation makes privacy practical, not a slogan, and we program it now.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: سجل موافقات يقرر الإرسال",
          en: "From zero: consent registry deciding sends",
        },
        paragraphs: {
          ar: [
            "سجل موافقات مبسط: لكل عميلة حالة موافقة تسويق وتاريخها. دالة تقرر إرسال نشرة أو منعها، ورسالة شحن تُرسل بأساس العقد بغض النظر عن موافقة التسويق. اسحب موافقة سارة وشغّل مجددًا ولاحظ توقف النشرة وبقاء الشحن.",
            "هذا الفصل بين الأسس في كود: سحب الموافقة لا يعطّل الخدمة، وغياب الموافقة لا يمنع ما يوجبه العقد أو القانون.",
          ],
          en: [
            "A miniature consent registry: each customer has marketing-consent status and date. A function decides newsletter send or block, while a shipment message sends on contract basis regardless of marketing consent. Withdraw Sara's consent, rerun, and watch the newsletter stop while shipping continues.",
            "This is basis separation in code: withdrawing consent does not disable the service, and absent consent does not block what contract or law requires.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# سجل موافقات متجر نور: تسويق بالموافقة وشحن بالعقد\nconsents = {\n    'sara@example.com': {'marketing': True, 'date': '2027-01-05'},\n    'omar@example.com': {'marketing': False, 'date': None},\n}\ndef can_send(email, kind):\n    if kind == 'shipment':\n        return 'SEND: contract basis'\n    if kind == 'newsletter' and consents[email]['marketing']:\n        return 'SEND: consent on ' + consents[email]['date']\n    return 'BLOCK: no marketing consent'\nprint(can_send('sara@example.com', 'newsletter'))\nprint(can_send('omar@example.com', 'newsletter'))\nprint(can_send('omar@example.com', 'shipment'))",
          explanation: {
            ar: "سطرًا سطرًا: (1-4) سجل بموافقة سارة وتاريخها ورفض عمر. (5-10) دالة: الشحن يُرسل بالعقد دائمًا، النشرة بموافقة مسجلة فقط، وغير ذلك منع. (11-13) النتائج: نشرة سارة تُرسل، نشرة عمر تُمنع، وشحن عمر يُرسل. ثلاثة قرارات صحيحة من سجل واحد واضح.",
            en: "Line by line: (1-4) registry with Sara's consent and date, Omar's refusal. (5-10) function: shipment always sends by contract, newsletter only with recorded consent, else block. (11-13) results: Sara's newsletter sends, Omar's newsletter blocks, Omar's shipment sends. Three correct decisions from one clear registry.",
          },
          expectedOutput:
            "SEND: consent on 2027-01-05\nBLOCK: no marketing consent\nSEND: contract basis",
        },
      },
      {
        title: {
          ar: "اختيار الأساس لكل معالجة",
          en: "Choosing the basis per processing activity",
        },
        paragraphs: {
          ar: [
            "الجدول التالي خريطة أسس متجر نور. لاحظ أن النشاط الواحد قد تتعدد معالجاته بأسس مختلفة، وأن الموافقة ليست الأساس الافتراضي لكل شيء؛ طلب موافقة على ما يوجبه العقد يربك العميلة ويوحي بخيار غير موجود.",
            "المصلحة المشروعة ليست بطاقة مفتوحة: تحتاج اختبار موازنة موثقًا (Balancing Test): الغرض، الضرورة، أثره على الفرد، وضمانات تخفيف، وحق اعتراض فعّال. بلا توثيق، هي ادعاء لا أساس.",
          ],
          en: [
            "The table maps Noor Store bases. Notice one activity may hold several processing operations on different bases, and consent is not the default basis for everything; asking consent for what contract requires confuses the customer and implies a choice that does not exist.",
            "Legitimate interests is not an open card: it needs a documented balancing test — purpose, necessity, impact on the individual, mitigating safeguards, effective objection right. Without documentation it is a claim, not a basis.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أساس مشروع لكل معالجة",
            en: "Decision: lawful basis per processing",
          },
          headers: {
            ar: ["المعالجة", "الأساس", "تعليل"],
            en: ["Processing", "Basis", "Reasoning"],
          },
          rows: [
            {
              cellsAr: [
                "عنوان لشحن طلب",
                "عقد (Contract)",
                "لا تنفيذ للطلب بدونه",
              ],
              cellsEn: [
                "Address to ship an order",
                "Contract",
                "Order cannot be fulfilled without it",
              ],
            },
            {
              cellsAr: [
                "حفظ فواتير سنوات",
                "التزام قانوني",
                "محاسبة وضريبة يوجبها القانون",
              ],
              cellsEn: [
                "Keeping invoices for years",
                "Legal obligation",
                "Accounting and tax law requires it",
              ],
            },
            {
              cellsAr: [
                "كشف احتيال دفع",
                "مصلحة مشروعة موازنة",
                "حماية متجر وعملاء بضمانات",
              ],
              cellsEn: [
                "Payment fraud detection",
                "Balanced legitimate interests",
                "Protect store and customers with safeguards",
              ],
            },
            {
              cellsAr: [
                "نشرة عروض أسبوعية",
                "موافقة (Consent)",
                "اختياري تمامًا وقابل للسحب",
              ],
              cellsEn: [
                "Weekly offers newsletter",
                "Consent",
                "Fully optional and withdrawable",
              ],
            },
            {
              cellsAr: [
                "تدريب نموذج على رسائل دعم",
                "غرض جديد يحتاج تقييمًا",
                "توافق وأساس وإخفاء هوية أولًا",
              ],
              cellsEn: [
                "Training a model on support chats",
                "New purpose needing assessment",
                "Compatibility, basis, de-identification first",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سحب الموافقة وقوائم الكبح",
          en: "Withdrawal and suppression lists",
        },
        paragraphs: {
          ar: [
            "سحب الموافقة يجب أن يسري فورًا على كل أنظمة الإرسال، لا بعد أسبوع ولا في أداة واحدة. قائمة الكبح (Suppression List) سجل من رفضوا التسويق يُستبعدون من كل حملة، وهي بذاتها بيانات تُحفظ بأقل قدر لغرض احترام الرفض، فلا تُحذف بحجة الحذف الكامل ثم يُراسل الرافض مجددًا.",
            "اختبر سحبك بنفسك: اشترك، اسحب، وراقب وصول أي رسالة بعدها. رسالة واحدة بعد السحب تهدم ثقة بنيتها حملات كاملة، وقد تكون مخالفة موثقة بتاريخها في صندوق العميلة.",
          ],
          en: [
            "Withdrawal must take effect immediately across all sending systems, not after a week or in one tool only. A suppression list records who refused marketing, excluded from every campaign; it is itself data kept minimally to honor refusal, so it is not deleted in the name of full erasure only to message the refuser again.",
            "Test your withdrawal yourself: subscribe, withdraw, watch for any later message. One message after withdrawal demolishes trust built by whole campaigns, and may be a violation timestamped in the customer's inbox.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تقفز بين الأسس",
            en: "Warning: do not hop between bases",
          },
          body: {
            ar: "إن سُحبت موافقة التسويق فلا تدّعِ مصلحة مشروعة لمواصلة الرسائل نفسها. الأساس يُختار قبل المعالجة ويوثق، والقفز انتهازية مكشوفة.",
            en: "If marketing consent is withdrawn, do not claim legitimate interests to continue the same messages. Basis is chosen before processing and documented; hopping is exposed opportunism.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: موافقة شاملة لكل شيء",
          en: "Mistake: blanket consent for everything",
        },
        body: {
          ar: "«أوافق على كل استخدامات بياناتي» ليست محددة ولا مستنيرة. موافقة لكل غرض متميز بلغة واضحة.",
          en: "'I agree to all uses of my data' is neither specific nor informed. Consent per distinct purpose in clear language.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سحب أصعب من منح",
          en: "Mistake: withdrawal harder than granting",
        },
        body: {
          ar: "منح بنقرة وسحب بمكالمة وهوية وانتظار احتيال تصميم. السهولة نفسها شرط صحة.",
          en: "Grant by click, withdraw by phone call, ID, and waiting is design fraud. Equal ease is a validity condition.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة استخدام بيانات الشحن تسويقيًا",
          en: "Mistake: reusing shipping data for marketing",
        },
        body: {
          ar: "غرض جديد بلا أساس وتقييم توافق انتهاك تحديد غرض، ولو كانت النية حسنة.",
          en: "A new purpose without basis and compatibility assessment violates purpose limitation, however good the intention.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة أسس لنشاطك",
          en: "Exercise: basis map for your activity",
        },
        prompt: {
          ar: "اكتب 6 معالجات في نشاط تعرفه ولكل منها الأساس المشروع والتعليل بسطر، وحدد معالجة واحدة تحتاج موافقة منفصلة وصياغة طلبها بلغة واضحة.",
          en: "Write 6 processing activities in an activity you know, each with lawful basis and one-line reasoning; identify one needing separate consent and draft its request in clear language.",
        },
        requirements: {
          ar: [
            "6 معالجات بأسس متنوعة معللة.",
            "صياغة موافقة محددة قابلة للسحب.",
          ],
          en: [
            "6 activities with varied reasoned bases.",
            "Specific withdrawable consent wording.",
          ],
        },
        hint: {
          ar: "اسأل لكل معالجة: ماذا يحدث لو رفض العميل؟ إن توقفت الخدمة فغالبًا عقد لا موافقة.",
          en: "Ask per activity: what if the customer refuses? If service stops, it is likely contract, not consent.",
        },
        solution: {
          language: "bash",
          code: "cat > lawful-basis.txt <<'EOF'\nship order address      contract\nkeep invoices           legal obligation\nfraud checks            legitimate interests (balanced)\nweekly offers           consent (separate, withdrawable)\nsupport ticket replies  contract\nproduct analytics       legitimate interests / consent by region\nConsent text: 'Send me weekly offers by email. I can stop anytime.'\nEOF\ncat lawful-basis.txt",
          explanation: {
            ar: "خريطة كهذه في سجل المعالجة تجيب أي سؤال امتثال بثقة وسرعة.",
            en: "A map like this in the processing record answers any compliance question confidently and fast.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبار سحب موافقة",
          en: "Exercise: consent-withdrawal test",
        },
        prompt: {
          ar: "وسّع سجل موافقات الدرس: اسحب موافقة سارة برمجيًا ثم اطبع قرار النشرة والشحن لها، واكتب قاعدة كبح واحدة تمنع إعادة إضافتها لحملة لاحقة.",
          en: "Extend the lesson registry: withdraw Sara's consent in code, print her newsletter and shipment decisions, and write one suppression rule preventing re-adding her to a later campaign.",
        },
        requirements: {
          ar: ["كود يعمل بمخرجات صحيحة بعد السحب.", "قاعدة كبح صريحة."],
          en: [
            "Working code with correct post-withdrawal output.",
            "Explicit suppression rule.",
          ],
        },
        hint: {
          ar: "السحب يغيّر الحالة فورًا، وقائمة الكبح تحفظ الرفض من النسيان.",
          en: "Withdrawal changes state immediately; suppression list preserves refusal from forgetting.",
        },
        solution: {
          language: "python",
          code: "consents = {'sara@example.com': {'marketing': True}}\nsuppression = set()\n# سحب الموافقة: تحديث فوري + قائمة كبح\nconsents['sara@example.com']['marketing'] = False\nsuppression.add('sara@example.com')\nnewsletter = 'SEND' if consents['sara@example.com']['marketing'] else 'BLOCK'\nprint(f'newsletter={newsletter} shipment=SEND (contract)')\nprint(f'suppressed={sorted(suppression)}')",
          explanation: {
            ar: "بعد السحب تُمنع النشرة ويستمر الشحن بالعقد، وقائمة الكبح تمنع إعادة الإضافة خطأً.",
            en: "After withdrawal the newsletter blocks, shipping continues by contract, and suppression prevents mistaken re-adding.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا معالجة بلا أساس مشروع موثق قبل أن تبدأ.",
      "موافقة صحيحة: حرة ومحددة ومستنيرة وواضحة وقابلة للسحب بسهولة المنح.",
      "تحديد الغرض جدار بين الشحن والتسويق والتدريب.",
      "سحب فوري وقائمة كبح تحفظ الرفض.",
      "لا قفز بين الأسس عند فشل أحدها.",
    ],
    takeawaysEn: [
      "No processing without a documented lawful basis before it starts.",
      "Valid consent: free, specific, informed, clear, withdrawable as easily as given.",
      "Purpose limitation is a wall between shipping, marketing, and training.",
      "Immediate withdrawal and a suppression list preserving refusal.",
      "No hopping between bases when one fails.",
    ],
    glossary: [
      {
        term: "الأساس المشروع (Lawful Basis)",
        definition: {
          ar: "مبرر قانوني موثق لمعالجة بيانات شخصية قبل بدئها.",
          en: "Documented legal justification for processing personal data before it starts.",
        },
      },
      {
        term: "الموافقة (Consent)",
        definition: {
          ar: "اتفاق حر محدد مستنير واضح قابل للسحب بفعل إيجابي.",
          en: "Free, specific, informed, clear, withdrawable agreement by positive act.",
        },
      },
      {
        term: "تحديد الغرض (Purpose Limitation)",
        definition: {
          ar: "استخدام البيانات للغرض الذي جُمعت له، وغرض جديد يحتاج أساسًا وتقييمًا.",
          en: "Using data for its collection purpose; a new purpose needs basis and assessment.",
        },
      },
      {
        term: "المصلحة المشروعة (Legitimate Interests)",
        definition: {
          ar: "أساس بموازنة موثقة بين غرض المعالج وحقوق الفرد وضمانات.",
          en: "Basis with documented balancing between processor purpose, individual rights, safeguards.",
        },
      },
      {
        term: "قائمة الكبح (Suppression List)",
        definition: {
          ar: "سجل رافضي التسويق المستبعدين من كل حملة احترامًا لرفضهم.",
          en: "Record of marketing refusers excluded from every campaign honoring refusal.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# قرار إرسال واحد\nconsent = False\nprint('SEND newsletter' if consent else 'BLOCK newsletter, shipment still by contract')",
    quiz: [
      {
        questionAr:
          "بريد شحن لرسائل حالة الطلب، وبريد نفسه لنشرة عروض. الأساسان؟",
        questionEn:
          "Order email for shipment status, same email for offers newsletter. The bases?",
        optionsAr: [
          "كلاهما موافقة، ولو تعارض ذلك مع غرض الجمع الأصلي",
          "الشحن عقد، والنشرة موافقة منفصلة قابلة للسحب",
          "كلاهما عقد",
          "بلا أساس",
        ],
        optionsEn: [
          "Both consent, even if it conflicts with the original collection purpose",
          "Shipment contract; newsletter separate withdrawable consent",
          "Both contract",
          "No basis",
        ],
        answer: 1,
        explanationAr:
          "الغرضان مختلفان فالأساسان مختلفان، وسحب النشرة لا يوقف الشحن.",
        explanationEn:
          "Different purposes, different bases; withdrawing newsletter does not stop shipping.",
      },
      {
        questionAr: "خانة موافقة مفعّلة مسبقًا ومدفونة في شروط طويلة. الحكم؟",
        questionEn: "Pre-ticked consent box buried in long terms. Verdict?",
        optionsAr: [
          "موافقة مثالية، دون قياس أثره على العملاء أو الفرق",
          "باطلة: ليست فعلًا إيجابيًا حرًا مستنيرًا",
          "كافية إن كان الخط صغيرًا",
          "مطلوبة",
        ],
        optionsEn: [
          "Ideal consent, without measuring impact on customers or teams",
          "Void: not a free informed positive act",
          "Enough if font is small",
          "Required",
        ],
        answer: 1,
        explanationAr: "الموافقة فعل واعٍ واضح، لا صمت ولا فخ تصميم.",
        explanationEn:
          "Consent is a conscious clear act, not silence or design trap.",
      },
      {
        questionAr:
          "سُحبت موافقة التسويق فادعت الشركة مصلحة مشروعة للرسائل نفسها. هذا؟",
        questionEn:
          "Marketing consent withdrawn; company claims legitimate interests for same messages. This is?",
        optionsAr: [
          "ذكاء قانوني، لأن الأداة وحدها تضمن النتيجة دائمًا، دون أي استثناء أو مراجعة لاحقة",
          "قفز بين الأسس انتهازيًا؛ الأساس يوثق قبل المعالجة",
          "امتثال كامل",
          "حق شركة",
        ],
        optionsEn: [
          "Legal cleverness, because the tool alone always guarantees the outcome, with no exception or later review",
          "Opportunistic basis-hopping; basis is documented before processing",
          "Full compliance",
          "Company right",
        ],
        answer: 1,
        explanationAr: "لا تبديل أساس بعد سحب الموافقة لمواصلة الفعل نفسه.",
        explanationEn:
          "No basis-switching after withdrawal to continue the same act.",
      },
      {
        questionAr: "لماذا تُحفظ قائمة كبح رافضي التسويق رغم طلبات الحذف؟",
        questionEn:
          "Why keep a suppression list of marketing refusers despite erasure requests?",
        optionsAr: [
          "للتسويق لاحقًا",
          "بأقل قدر لغرض احترام الرفض ومنع إعادة المراسلة خطأً",
          "لبيعها",
          "عادة قديمة",
        ],
        optionsEn: [
          "For later marketing",
          "Minimally, to honor refusal and prevent mistaken re-messaging",
          "To sell it",
          "Old habit",
        ],
        answer: 1,
        explanationAr: "حذف الكبح يعيد مراسلة الرافض، وهو عكس احترام حقه.",
        explanationEn:
          "Deleting suppression re-messages the refuser, opposite of honoring their right.",
      },
    ],
  },
  {
    slug: "privacy-laws-gdpr-ccpa-pipl-arab-region",
    titleAr:
      "خريطة القوانين (Privacy Laws): GDPR وCCPA وPIPL وقوانين المنطقة العربية",
    titleEn: "Privacy Laws Map: GDPR, CCPA, PIPL, and Arab-Region Laws",
    summaryAr:
      "جولة تعليمية في أنظمة الخصوصية الكبرى: اللائحة الأوروبية GDPR، وقانون كاليفورنيا CCPA/CPRA، وقانون الصين PIPL، وملامح قوانين عربية كالسعودية والإمارات ومصر، مع قاعدة ذهبية: تحقق من القانون الحالي، فهذا ليس استشارة قانونية.",
    summaryEn:
      "An educational tour of major privacy regimes: Europe's GDPR, California's CCPA/CPRA, China's PIPL, and outlines of Arab laws such as Saudi, UAE, and Egypt, with a golden rule: verify current law; this is not legal advice.",
    duration: "80 دقيقة",
    source: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
    prerequisitesAr: [
      "الدرس السابق: الموافقة والأساس المشروع.",
      "مبادئ الخصوصية وحقوق أصحاب البيانات.",
    ],
    prerequisitesEn: [
      "Previous lesson: consent and lawful basis.",
      "Privacy principles and data subject rights.",
    ],
    objectivesAr: [
      "مقارنة GDPR وCCPA/CPRA وPIPL في النطاق والحقوق والعقوبات.",
      "معرفة ملامح قوانين عربية مختارة واتجاهها العام.",
      "تحديد أي قانون قد ينطبق على متجر يبيع عبر الحدود.",
      "بناء مصفوفة امتثال عملية لا حفظ نصوص قانونية.",
      "معرفة حدود التعليم العام ومتى تستشير مختصًا قانونيًا.",
    ],
    objectivesEn: [
      "Compare GDPR, CCPA/CPRA, and PIPL in scope, rights, and penalties.",
      "Know outlines of selected Arab laws and their general direction.",
      "Determine which law may apply to a cross-border store.",
      "Build a practical compliance matrix, not memorize legal texts.",
      "Know general-education limits and when to consult a legal specialist.",
    ],
    explanationAr: [
      "تنبيه تأسيسي: هذا الدرس تعليم عام لا استشارة قانونية، والقوانين تتغير وتختلف تفاصيلها وتفسيراتها؛ تحقق دائمًا من النص الحالي واستشر مختصًا قبل قرارات ملزمة. اللائحة العامة لحماية البيانات الأوروبية (General Data Protection Regulation - GDPR) منذ 2018 هي المرجع الأشهر عالميًا: تنطبق على من يعالج بيانات أشخاص في الاتحاد الأوروبي ولو كان مقره خارجه إن استهدفهم بسلع أو خدمات أو تتبع سلوكهم. مبادئها وأسسها وحقوقها هي ما درسناه، وعقوباتها قد تصل لنسب كبيرة من الإيراد العالمي، وجهات رقابية مستقلة ومسؤول حماية بيانات (Data Protection Officer - DPO) في حالات محددة، وإبلاغ عن اختراقات بمهل قصيرة.",
      "في الولايات المتحدة لا قانون فدرالي شامل واحد حتى كتابة هذا الدرس، بل قوانين ولايات وقطاعات؛ أشهرها قانون خصوصية مستهلك كاليفورنيا (California Consumer Privacy Act - CCPA) المعدّل بـCPRA: حقوق معرفة وحذف وتصحيح ورفض بيع أو مشاركة البيانات الشخصية وتقييد الحساسة منها، ونطاقه مرتبط بأعمال تستهدف سكان كاليفورنيا وتتجاوز عتبات حجم. في الصين قانون حماية المعلومات الشخصية (Personal Information Protection Law - PIPL) شامل صارم بموافقة منفصلة لمعالجات حساسة ونقل عبر الحدود وشروطه، وغرامات كبيرة. القاسم المشترك عالميًا يتسع: شفافية وحقوق وأمن ومساءلة، والاختلاف في التفاصيل والمهل والعتبات.",
      "في المنطقة العربية تتسارع التشريعات: السعودية نظام حماية البيانات الشخصية (PDPL) بجهة إشرافية وضوابط نقل وموافقة وحقوق، والإمارات قانون اتحادي لحماية البيانات الشخصية مع مناطق حرة بأنظمتها، ومصر قانون حماية البيانات الشخصية ولائحته التنفيذية المتطورة، ودول عربية أخرى بقوانين أو مشاريع بمراحل مختلفة. لا تحفظ التواريخ والأرقام من درس؛ ابنِ عادة التحقق: أي بلدان عملاؤك؟ أين تُخزن البيانات وتُنقل؟ ما القطاع؟ ثم مصفوفة امتثال بأعلى قاسم مشترك عمليًا: تقليل وشفافية وحقوق وأمن وسجلات، لأن بناءها مرة بمعيار عالٍ أرخص من نسخ لكل بلد، مع تكييف التفاصيل المحلية بمشورة مختص.",
    ],
    explanationEn: [
      "Foundational warning: this lesson is general education, not legal advice; laws change and details and interpretations differ; always verify the current text and consult a specialist before binding decisions. Europe's General Data Protection Regulation (GDPR), since 2018, is the world's most famous reference: it applies to those processing data of people in the EU even if based outside, if targeting them with goods, services, or behavior tracking. Its principles, bases, and rights are what we studied; penalties can reach large shares of global revenue; independent regulators; a data protection officer (DPO) in defined cases; breach notification on short deadlines.",
      "In the United States there is no single comprehensive federal law as of this lesson, but state and sector laws; most famous is the California Consumer Privacy Act (CCPA) amended by CPRA: rights to know, delete, correct, opt out of sale or sharing of personal information, and limit sensitive data, scoped to businesses targeting California residents above size thresholds. China's Personal Information Protection Law (PIPL) is comprehensive and strict, with separate consent for sensitive processing and cross-border transfer conditions, and large fines. The global common ground widens: transparency, rights, security, accountability; differences lie in details, deadlines, thresholds.",
      "In the Arab region legislation accelerates: Saudi Arabia's Personal Data Protection Law (PDPL) with a supervisory authority, transfer controls, consent, and rights; the UAE federal personal-data law with free zones under their own regimes; Egypt's personal-data protection law with evolving executive regulations; other Arab states with laws or drafts at varied stages. Do not memorize dates and numbers from a lesson; build a verification habit: which countries are your customers in? Where is data stored and transferred? What sector? Then a compliance matrix at the highest practical common denominator — minimization, transparency, rights, security, records — because building once to a high standard is cheaper than a copy per country, adapting local details with specialist advice.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: أي قانون قد ينطبق على متجر نور؟",
          en: "From zero: which law may apply to Noor Store?",
        },
        paragraphs: {
          ar: [
            "متجر نور يبيع لعملاء في مصر والسعودية والإمارات، وموقعه بالعربية والإنجليزية ويشحن لأوروبا أحيانًا. أسئلة الانطباق: أين العميل؟ هل نستهدفه بلغة وعملة وشحن؟ أين الخوادم؟ هل نبيع بيانات أو نشاركها تسويقيًا؟ إجاباتها تحدد قائمة قوانين محتملة تُراجع بمختص، لا تخمينًا من فريق تقني.",
            "سنبرمج فحصًا تعليميًا بسيطًا يربط بلد العميل بأنظمة محتملة للمراجعة، مع تحذير صريح أن النتيجة قائمة مراجعة لا حكم قانوني.",
          ],
          en: [
            "Noor Store sells to customers in Egypt, Saudi Arabia, and the UAE; its site is Arabic and English and sometimes ships to Europe. Applicability questions: where is the customer? Do we target them by language, currency, shipping? Where are servers? Do we sell or share data for marketing? Answers define a candidate-law list reviewed with a specialist, not guessed by a technical team.",
            "We program a simple educational check mapping customer country to candidate regimes for review, with an explicit warning that output is a review list, not a legal ruling.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# فحص تعليمي: أنظمة محتملة للمراجعة حسب بلد العميل\nregimes = {\n    'DE': ['GDPR'], 'FR': ['GDPR'],\n    'US-CA': ['CCPA/CPRA'], 'CN': ['PIPL'],\n    'SA': ['Saudi PDPL'], 'AE': ['UAE PDPL'], 'EG': ['Egypt PDPL'],\n}\nfor country in ['EG', 'SA', 'DE', 'US-CA']:\n    print(country, '->', regimes.get(country, ['review needed']))\nprint('NOTE: review list only, not legal advice; verify current law')",
          explanation: {
            ar: "سطرًا سطرًا: (1-5) خريطة بلدان بأنظمة محتملة للمراجعة. (6-7) طباعة لكل بلد عميل. (8) تحذير صريح: قائمة مراجعة لا استشارة. في الواقع الانطباق أعقد: استهداف وعتبات وقطاع ونقل عبر حدود، ومختص قانوني يحسم.",
            en: "Line by line: (1-5) map of countries to candidate regimes for review. (6-7) print per customer country. (8) explicit warning: review list, not advice. In reality applicability is more complex: targeting, thresholds, sector, cross-border transfer; a legal specialist decides.",
          },
          expectedOutput:
            "EG -> ['Egypt PDPL']\nSA -> ['Saudi PDPL']\nDE -> ['GDPR']\nUS-CA -> ['CCPA/CPRA']\nNOTE: review list only, not legal advice; verify current law",
        },
      },
      {
        title: {
          ar: "مقارنة عملية بين الأنظمة الكبرى",
          en: "Practical comparison of major regimes",
        },
        paragraphs: {
          ar: [
            "قارن بما يهم الباني: النطاق، الحقوق، الموافقة، النقل عبر الحدود، الإبلاغ عن الاختراق، والعقوبات. ستلاحظ تقاربًا في الروح واختلافًا في التفاصيل؛ لذلك مصفوفة أعلى قاسم مشترك مع تكييف محلي هي الاستراتيجية العملية للشركات الصغيرة العابرة للحدود.",
            "انتبه لمفاهيم خاصة: «بيع البيانات» في CCPA أوسع من البيع النقدي وقد يشمل مشاركة تسويقية، و«الموافقة المنفصلة» في PIPL لمعالجات محددة، ومسؤول حماية البيانات في GDPR لحالات معينة. التفاصيل المحلية لا تُخمن.",
          ],
          en: [
            "Compare what matters to a builder: scope, rights, consent, cross-border transfer, breach notification, penalties. You will notice converging spirit, differing details; hence a highest-common-denominator matrix with local adaptation is the practical strategy for small cross-border companies.",
            "Mind special concepts: 'sale of data' in CCPA is broader than cash sale and may include marketing sharing; 'separate consent' in PIPL for defined processing; data protection officer in GDPR for certain cases. Local details are not guessed.",
          ],
        },
        table: {
          title: {
            ar: "قرار: مقارنة أنظمة خصوصية كبرى",
            en: "Decision: comparing major privacy regimes",
          },
          headers: {
            ar: ["النظام", "نطاقه البارز", "ملمح مميز"],
            en: ["Regime", "Notable scope", "Distinctive feature"],
          },
          rows: [
            {
              cellsAr: [
                "GDPR أوروبا",
                "أشخاص في الاتحاد الأوروبي ولو المعالج خارجه مستهدفًا",
                "مبادئ وحقوق شاملة وغرامات إيرادية كبيرة",
              ],
              cellsEn: [
                "GDPR Europe",
                "People in EU even if processor outside targeting them",
                "Comprehensive principles/rights, large revenue fines",
              ],
            },
            {
              cellsAr: [
                "CCPA/CPRA كاليفورنيا",
                "أعمال تستهدف سكان كاليفورنيا فوق عتبات",
                "رفض بيع/مشاركة البيانات وتقييد الحساسة",
              ],
              cellsEn: [
                "CCPA/CPRA California",
                "Businesses targeting California residents above thresholds",
                "Opt out of sale/sharing, limit sensitive data",
              ],
            },
            {
              cellsAr: [
                "PIPL الصين",
                "معالجة معلومات شخصية في الصين وامتدادات خارجية",
                "موافقة منفصلة وشروط نقل عبر حدود صارمة",
              ],
              cellsEn: [
                "PIPL China",
                "Personal information processing in China, extraterritorial reach",
                "Separate consent, strict cross-border conditions",
              ],
            },
            {
              cellsAr: [
                "قوانين عربية مختارة",
                "سعودية وإمارات ومصر وغيرها بمراحل مختلفة",
                "اتجاه متسارع لموافقة وحقوق ونقل منظم",
              ],
              cellsEn: [
                "Selected Arab laws",
                "Saudi, UAE, Egypt and others at varied stages",
                "Accelerating direction: consent, rights, regulated transfer",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مصفوفة امتثال عملية لمتجر صغير",
          en: "Practical compliance matrix for a small store",
        },
        paragraphs: {
          ar: [
            "ابنِ صفًا لكل التزام: شفافية، أسس موثقة، حقوق بمهلة، أمن وتشفير، سجل معالجة، عقود معالجين، إبلاغ اختراق، نقل عبر حدود. وعمودًا لكل سوق تعمل فيه، وعلّم ما يختلف محليًا لمراجعة مختص. المصفوفة وثيقة حية تُراجع عند دخول سوق أو إطلاق ميزة تجمع بيانات جديدة.",
            "تقييم أثر حماية البيانات (Data Protection Impact Assessment - DPIA) أداة عند معالجة عالية الخطر: تتبع واسع، بيانات حساسة، تقنية جديدة. اسأل قبل الإطلاق: ما الخطر على الناس؟ كيف نخففه؟ ومن وافق؟ توثيق هذا يحمي العميل والشركة معًا.",
          ],
          en: [
            "Build a row per obligation: transparency, documented bases, rights with deadline, security and encryption, processing record, processor contracts, breach notification, cross-border transfer. A column per market you serve; mark local differences for specialist review. The matrix is a living document reviewed on entering a market or launching a feature collecting new data.",
            "A data protection impact assessment (DPIA) is the tool for high-risk processing: wide tracking, sensitive data, new technology. Ask before launch: what is the risk to people? How do we mitigate? Who approved? Documenting this protects customer and company together.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحقق من القانون الحالي دائمًا",
            en: "Warning: always verify current law",
          },
          body: {
            ar: "أسماء القوانين وملامحها هنا تعليم عام قد يتقادم؛ النصوص واللوائح والمهل تتغير. قبل إطلاق أو توسع، راجع المصدر الرسمي الحالي واستشر مختصًا في بلد عملائك.",
            en: "Law names and outlines here are general education that may age; texts, regulations, and deadlines change. Before launch or expansion, check the current official source and consult a specialist in your customers' country.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ سياسة شركة عالمية",
          en: "Mistake: copying a global company's policy",
        },
        body: {
          ar: "سياسة لا تطابق معالجتك وأسواقك وعد كاذب وخطر امتثال. اكتب واقعك وراجعه بمختص.",
          en: "A policy not matching your processing and markets is a false promise and compliance risk. Write your reality, review with a specialist.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض قانون بلد المقر فقط",
          en: "Mistake: assuming only headquarters-country law",
        },
        body: {
          ar: "استهداف عملاء في بلد قد يجلب قانونه إليك ولو خوادمك بعيدة. أين العميل سؤال أول.",
          en: "Targeting customers in a country may bring its law to you though servers are far. Where is the customer is the first question.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حفظ أرقام غرامات ومهل من ذاكرة",
          en: "Mistake: memorizing fines and deadlines from memory",
        },
        body: {
          ar: "الأرقام تتغير وتختلف بالحالة. ابنِ عملية تحقق من مصدر رسمي حالي، لا ذاكرة درس.",
          en: "Numbers change and vary by case. Build a verification process from current official sources, not lesson memory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصفوفة أسواق متجرك",
          en: "Exercise: your store's market matrix",
        },
        prompt: {
          ar: "لنشاط يبيع في 3 بلدان، اكتب مصفوفة: البلد، النظام المحتمل للمراجعة، سؤال انطباق واحد، والتزام عملي واحد تبنيه بمعيار عالٍ مشترك. اختم بسطر تحقق من قانون حالي.",
          en: "For an activity selling in 3 countries, write a matrix: country, candidate regime for review, one applicability question, one practical obligation built to a high common standard. End with a current-law verification line.",
        },
        requirements: {
          ar: [
            "3 بلدان بأسئلة انطباق حقيقية.",
            "التزام مشترك واحد على الأقل بمعيار عالٍ.",
          ],
          en: [
            "3 countries with real applicability questions.",
            "At least one high-standard common obligation.",
          ],
        },
        hint: {
          ar: "اسأل عن الاستهداف بلغة وعملة وشحن، لا عن مكان الخادم فقط.",
          en: "Ask about targeting by language, currency, shipping — not server location only.",
        },
        solution: {
          language: "bash",
          code: "cat > market-matrix.txt <<'EOF'\ncountry  candidate regime   applicability question        common obligation\nEG       Egypt PDPL         customers in Egypt?           rights flow + records\nSA       Saudi PDPL         targeting Saudi customers?    consent + transfer review\nDE       GDPR               shipping/targeting EU?        DPIA for high-risk features\nVerify current official law + specialist before launch. Not legal advice.\nEOF\ncat market-matrix.txt",
          explanation: {
            ar: "مصفوفة كهذه توجه أسئلة المختص القانوني بدقة وتختصر كلفة الاستشارة.",
            en: "A matrix like this focuses legal-specialist questions precisely and cuts consultation cost.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقييم أثر مبسط DPIA",
          en: "Exercise: miniature DPIA",
        },
        prompt: {
          ar: "ميزة مقترحة: تتبع موقع عملاء متجر نور لعروض قريبة. اكتب DPIA مبسطًا: الغرض، البيانات، الخطر على الناس، تخفيفات، بديل أقل تتبعًا، وقرار إطلاق أو رفض معلل.",
          en: "Proposed feature: tracking Noor Store customers' location for nearby offers. Write a miniature DPIA: purpose, data, risk to people, mitigations, less-tracking alternative, and a reasoned launch or reject decision.",
        },
        requirements: {
          ar: [
            "خطر محدد على الناس لا على الشركة فقط.",
            "بديل أقل تتبعًا مقترح بجدية.",
          ],
          en: [
            "Specific risk to people, not only the company.",
            "Seriously proposed less-tracking alternative.",
          ],
        },
        hint: {
          ar: "اسأل: هل تعمل الميزة بمدينة تقريبية بدل موقع دقيق مستمر؟",
          en: "Ask: does the feature work with approximate city instead of continuous precise location?",
        },
        solution: {
          language: "bash",
          code: "cat > dpia.txt <<'EOF'\nfeature: nearby offers by location\nrisk: continuous precise location reveals home/work patterns\nmitigation: opt-in only, city-level, no history retention\nAlternative: customer picks city manually, no tracking\ndecision: launch city-level opt-in only; reject precise tracking\nEOF\ncat dpia.txt",
          explanation: {
            ar: "DPIA جيد قد يغيّر تصميم الميزة نفسها، وهذا نجاحه لا فشله.",
            en: "A good DPIA may change the feature design itself; that is its success, not failure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "GDPR وCCPA/CPRA وPIPL وقوانين عربية تتقارب روحًا وتختلف تفصيلًا.",
      "أين العميل وهل تستهدفه سؤال انطباق أول.",
      "مصفوفة أعلى قاسم مشترك مع تكييف محلي بمختص.",
      "DPIA قبل معالجة عالية الخطر قد يغيّر التصميم.",
      "تعليم عام لا استشارة؛ تحقق من القانون الحالي دائمًا.",
    ],
    takeawaysEn: [
      "GDPR, CCPA/CPRA, PIPL, and Arab laws converge in spirit, differ in detail.",
      "Where the customer is and whether you target them is the first applicability question.",
      "Highest-common-denominator matrix with local adaptation via specialist.",
      "DPIA before high-risk processing may change the design.",
      "General education, not advice; always verify current law.",
    ],
    glossary: [
      {
        term: "GDPR",
        definition: {
          ar: "لائحة أوروبية شاملة لحماية البيانات بمبادئ وحقوق وغرامات كبيرة.",
          en: "Comprehensive European data-protection regulation with principles, rights, large fines.",
        },
      },
      {
        term: "CCPA/CPRA",
        definition: {
          ar: "قانون خصوصية كاليفورنيا بحقوق معرفة وحذف ورفض بيع أو مشاركة.",
          en: "California privacy law with know, delete, and opt-out-of-sale/sharing rights.",
        },
      },
      {
        term: "PIPL",
        definition: {
          ar: "قانون الصين لحماية المعلومات الشخصية بموافقة منفصلة ونقل منظم.",
          en: "China's personal-information law with separate consent and regulated transfer.",
        },
      },
      {
        term: "مسؤول حماية البيانات (DPO)",
        definition: {
          ar: "دور مستقل يراقب الامتثال وينصح في حالات يحددها القانون.",
          en: "Independent role monitoring compliance and advising in law-defined cases.",
        },
      },
      {
        term: "تقييم أثر حماية البيانات (DPIA)",
        definition: {
          ar: "تقييم مخاطر معالجة عالية الخطر على الناس وتخفيفاتها قبل الإطلاق.",
          en: "Assessing high-risk processing risks to people and mitigations before launch.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أسواق متجر نور للمراجعة القانونية\nmarkets = ['EG', 'SA', 'AE', 'DE']\nprint('review regimes for:', ', '.join(markets))\nprint('verify current law; not legal advice')",
    quiz: [
      {
        questionAr: "متجر خارج أوروبا يستهدف عملاء أوروبيين بلغة وشحن. GDPR؟",
        questionEn:
          "Store outside Europe targets European customers by language and shipping. GDPR?",
        optionsAr: [
          "لا ينطبق أبدًا، مهما كانت حساسية البيانات أو حجمها، اعتمادًا على الانطباع العام وحده",
          "قد ينطبق لاستهداف أشخاص في الاتحاد الأوروبي؛ يُتحقق بمختص",
          "ينطبق على الخوادم فقط",
          "اختياري",
        ],
        optionsEn: [
          "Never applies, whatever the data sensitivity or volume, relying on general impression alone",
          "May apply for targeting people in the EU; verify with a specialist",
          "Applies to servers only",
          "Optional",
        ],
        answer: 1,
        explanationAr:
          "الاستهداف عبر الحدود قد يجلب القانون، والحسم لمختص بالنص الحالي.",
        explanationEn:
          "Cross-border targeting may bring the law; a specialist with current text decides.",
      },
      {
        questionAr: "«بيع البيانات» في CCPA يعني؟",
        questionEn: "'Sale of data' in CCPA means?",
        optionsAr: [
          "نقد مقابل ملف فقط، اعتمادًا على الانطباع العام وحده، دون توثيق أو مسؤول محدد",
          "مفهوم أوسع قد يشمل مشاركة تسويقية مقابل قيمة",
          "بيع أجهزة",
          "لا معنى له",
        ],
        optionsEn: [
          "Cash for a file only, relying on general impression alone, without documentation or a named owner",
          "Broader concept possibly including marketing sharing for value",
          "Selling devices",
          "Meaningless",
        ],
        answer: 1,
        explanationAr: "المفاهيم المحلية الخاصة لا تُفهم بالمعنى اليومي وحده.",
        explanationEn:
          "Special local concepts are not understood by everyday meaning alone.",
      },
      {
        questionAr: "أفضل استراتيجية امتثال لمتجر صغير متعدد الأسواق؟",
        questionEn: "Best compliance strategy for a small multi-market store?",
        optionsAr: [
          "نسخ سياسة عالمية، دون توثيق أو مسؤول محدد، في كل الأنظمة والبلدان بالطريقة نفسها",
          "مصفوفة أعلى قاسم مشترك عملي وتكييف محلي بمشورة مختص وتحقق حالي",
          "تجاهل القوانين حتى الشكوى",
          "حفظ الغرامات",
        ],
        optionsEn: [
          "Copy a global policy, without documentation or a named owner, in all systems and countries identically",
          "Highest-common-denominator matrix, local adaptation with specialist advice and current verification",
          "Ignore laws until complaint",
          "Memorize fines",
        ],
        answer: 1,
        explanationAr: "بناء عالٍ مرة وتكييف تفاصيل أرخص وأصدق من نسخ متناثرة.",
        explanationEn:
          "Building high once and adapting details is cheaper and truer than scattered copies.",
      },
      {
        questionAr: "قبل إطلاق تتبع موقع دقيق مستمر، الأداة الصحيحة؟",
        questionEn:
          "Before launching continuous precise location tracking, the right tool?",
        optionsAr: [
          "إعلان تسويقي",
          "تقييم أثر DPIA: خطر على الناس وتخفيف وبديل أقل تتبعًا",
          "خانة موافقة مفعّلة",
          "لا شيء",
        ],
        optionsEn: [
          "Marketing announcement",
          "DPIA: risk to people, mitigation, less-tracking alternative",
          "Pre-ticked consent box",
          "Nothing",
        ],
        answer: 1,
        explanationAr:
          "المعالجة عالية الخطر تُقيَّم قبل الإطلاق وقد يتغير تصميمها.",
        explanationEn:
          "High-risk processing is assessed before launch and its design may change.",
      },
    ],
  },
  {
    slug: "security-controls-dlp-breach-response-unit-project",
    titleAr:
      "ضوابط الأمن (Security Controls) والاستجابة للاختراق ومشروع الوحدة",
    titleEn: "Security Controls, Breach Response, and the Unit Project",
    summaryAr:
      "حين يقع الأسوأ رغم كل شيء: ضوابط أمن (Security Controls) متعددة الطبقات، وكشف وتسجيل، وخطة استجابة لاختراق (Breach Response) بمهل إبلاغ وتواصل صادق، ثم مشروع وحدة يجمع الوصول والخصوصية والأمن لمتجر نور.",
    summaryEn:
      "When the worst happens despite everything: layered security controls, detection and logging, and a breach-response plan with notification deadlines and honest communication, then a unit project combining access, privacy, and security for Noor Store.",
    duration: "90 دقيقة",
    source: "https://www.nist.gov/cyberframework",
    prerequisitesAr: [
      "دروس الوحدة: وصول وإخفاء وخصوصية وموافقة وقوانين.",
      "تصنيف البيانات وحساسيتها.",
    ],
    prerequisitesEn: [
      "Unit lessons: access, masking, privacy, consent, laws.",
      "Data classification and sensitivity.",
    ],
    objectivesAr: [
      "بناء ضوابط أمن وقائية وكاشفة وتصحيحية متناسبة مع التصنيف.",
      "تصميم تسجيل وتدقيق (Audit Logging) يكشف إساءة الوصول دون كشف بيانات زائدة.",
      "تنفيذ خطة استجابة اختراق: احتواء وتقييم وإبلاغ وتوثيق ودروس.",
      "صياغة تواصل صادق مع العملاء والجهات بمهل قانونية متحقق منها.",
      "مشروع وحدة: حزمة وصول وخصوصية وأمن كاملة لمتجر نور.",
    ],
    objectivesEn: [
      "Build preventive, detective, and corrective security controls proportionate to classification.",
      "Design audit logging revealing access abuse without exposing excess data.",
      "Execute a breach-response plan: contain, assess, notify, document, lessons.",
      "Draft honest communication to customers and authorities on verified legal deadlines.",
      "Unit project: complete access, privacy, and security pack for Noor Store.",
    ],
    explanationAr: [
      "أمن البيانات (Data Security) حمايتها من وصول غير مصرح وتعديل وتدمير وتسريب، بضوابط (Controls) ثلاث عائلات: وقائية (Preventive) تمنع كأقل امتياز وتشفير ومصادقة متعددة العوامل (Multi-Factor Authentication - MFA)، كاشفة (Detective) ترصد كتسجيل تدقيق وتنبيه تصدير غير معتاد، وتصحيحية (Corrective) تستعيد كنسخ احتياطية مختبرة وخطة استجابة. إطار NIST للأمن السيبراني ينظمها وظائف: حوكمة وتحديد وحماية وكشف واستجابة واستعادة. لا ضابط واحد يكفي؛ المهاجم يحتاج ثغرة واحدة، والدفاع يحتاج طبقات تتكامل وتُختبر، لأن نسخة احتياطية لم تُختبر استعادتها أمنية لا خطة.",
      "تسجيل التدقيق (Audit Logging) ذاكرة النظام: من رأى أي أصل حساس ومتى وماذا فعل، بلا تسجيل محتوى حساس نفسه في السجل فيصبح السجل تسريبًا جديدًا. سجلات تُراجع وتنبّه على أنماط: تصدير ضخم ليلًا، وصول لبيانات مقيّدة من حساب نائم، محاولات فاشلة متكررة. وسجلات محمية من التعديل ومحتفظ بها مدة محددة، لأن تحقيق حادث بلا سجلات تخمين، ومهاجمًا يمحو آثاره إن استطاع تعديلها.",
      "الاختراق (Data Breach) وصول أو كشف غير مصرح لبيانات، وخطة الاستجابة تُكتب وتُتمرن قبل وقوعه لا أثناء ذعره: احتواء (Contain) بعزل نظام وإلغاء مفاتيح، تقييم (Assess) ماذا تسرّب ولمن ومتى من السجلات والنسب، إبلاغ (Notify) جهات رقابية وعملاء بمهل يحددها القانون المنطبق الحالي وتتحقق منه، تواصل صادق بلا تهوين ولا تخمين، توثيق كامل، ودروس مستفادة تصلح الجذر. في متجر نور سنتمرن على سيناريو ملف عملاء مُصدَّر لحساب خارجي، لأن فريقًا تمرّن مرة يتصرف بهدوء، وفريقًا يقرأ الخطة أول مرة أثناء الحادث يرتجل.",
    ],
    explanationEn: [
      "Data security protects data from unauthorized access, alteration, destruction, and leakage, with three control families: preventive — least privilege, encryption, multi-factor authentication (MFA); detective — audit logging, unusual-export alerts; corrective — tested backups and a response plan. The NIST Cybersecurity Framework organizes functions: govern, identify, protect, detect, respond, recover. No single control suffices; an attacker needs one hole, defense needs integrated tested layers, because a backup whose restore was never tested is a wish, not a plan.",
      "Audit logging is the system's memory: who saw which sensitive asset, when, and did what, without logging the sensitive content itself lest the log become a new leak. Logs are reviewed and alert on patterns: huge night export, restricted-data access from a dormant account, repeated failures. Logs are tamper-protected and kept a defined period, because incident investigation without logs is guessing, and an attacker erases traces if they can edit them.",
      "A data breach is unauthorized access or disclosure of data, and the response plan is written and drilled before it happens, not during its panic: contain by isolating systems and revoking keys; assess what leaked, whose, and when from logs and lineage; notify regulators and customers on deadlines set by currently applicable law, which you verify; honest communication without minimization or guessing; full documentation; lessons fixing the root. At Noor Store we drill a customer-file export to an external account, because a team drilled once acts calmly, and a team reading the plan first time during the incident improvises.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: كشف تصدير غير معتاد من السجلات",
          en: "From zero: detecting unusual export from logs",
        },
        paragraphs: {
          ar: [
            "سجلات وصول خيالية: مستخدمون وأفعال وأحجام. قاعدة كشف بسيطة تنبّه عند تصدير أكبر من 1000 صف خارج ساعات العمل. غيّر الحجم إلى 50 ولاحظ اختفاء التنبيه، ثم فكّر في مهاجم يصدّر دفعات صغيرة: قواعد الكشف تحتاج تجميعًا عبر الزمن لا عتبة لحظية فقط.",
            "لاحظ أن السجل لا يحتوي بيانات عملاء نفسها، فقط من وماذا وكم ومتى؛ هكذا يكشف الإساءة دون أن يصبح هدفًا.",
          ],
          en: [
            "Fictional access logs: users, actions, volumes. A simple detection rule alerts on export over 1,000 rows outside work hours. Change volume to 50 and watch the alert vanish, then consider an attacker exporting small batches: detection needs aggregation over time, not only instant thresholds.",
            "Notice the log holds no customer data itself, only who, what, how much, when; thus it reveals abuse without becoming a target.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# كشف تصدير غير معتاد من سجلات تدقيق خيالية\nlogs = [\n    {'user': 'analyst_a', 'action': 'read', 'rows': 120, 'hour': 10},\n    {'user': 'support_b', 'action': 'export', 'rows': 50, 'hour': 11},\n    {'user': 'dormant_c', 'action': 'export', 'rows': 15000, 'hour': 3},\n]\nfor log in logs:\n    if log['action'] == 'export' and log['rows'] > 1000 and log['hour'] < 6:\n        print(f\"ALERT: {log['user']} exported {log['rows']} rows at {log['hour']}:00\")\nprint('scan complete')",
          explanation: {
            ar: "سطرًا سطرًا: (1-5) ثلاثة سجلات، آخرها حساب نائم يصدّر 15000 صف فجرًا. (6-8) قاعدة: تصدير كبير خارج ساعات العمل تنبيه. (9) إتمام الفحص. النتيجة تنبيه واحد دقيق؛ في الإنتاج تُجمع القواعد عبر أيام وتُربط بهوية وجهاز وموقع.",
            en: "Line by line: (1-5) three logs, last a dormant account exporting 15,000 rows at dawn. (6-8) rule: large export outside work hours alerts. (9) scan complete. One precise alert; in production rules aggregate over days and bind identity, device, location.",
          },
          expectedOutput:
            "ALERT: dormant_c exported 15000 rows at 3:00\nscan complete",
        },
      },
      {
        title: {
          ar: "خطة استجابة اختراق خطوة خطوة",
          en: "Breach-response plan step by step",
        },
        paragraphs: {
          ar: [
            "السيناريو: تنبيه تصدير ملف عملاء لحساب خارجي. الساعة الأولى: تأكيد التنبيه، عزل الحساب وإلغاء جلساته ومفاتيحه، حفظ الأدلة والسجلات دون عبث، وإبلاغ قائد حادث معيّن مسبقًا. لا حذف أدلة بحسن نية، ولا إعلان تخميني قبل تقييم.",
            "ثم تقييم من السجلات والجرد والنسب: أي حقول، كم عميلة، هل بيانات مقيّدة؟ ثم إبلاغ جهات وعملاء بمهل القانون المنطبق الحالي المتحقق منه وبمشورة مختص، بتواصل يقول ما نعرف وما لا نعرف وما نفعل وما ينصح العميلة به كتغيير كلمة مرور وحذر تصيّد. وأخيرًا إصلاح جذر وتمرين دروس موثق.",
          ],
          en: [
            "Scenario: alert of customer-file export to an external account. First hour: confirm alert, isolate account and revoke sessions and keys, preserve evidence and logs untouched, notify a pre-named incident lead. No well-meaning evidence deletion, no speculative announcement before assessment.",
            "Then assess from logs, inventory, and lineage: which fields, how many customers, any restricted data? Then notify authorities and customers on currently applicable verified legal deadlines with specialist advice, communicating what we know, do not know, are doing, and advise customers like password change and phishing caution. Finally root fix and documented lessons drill.",
          ],
        },
        table: {
          title: {
            ar: "قرار: ضوابط أمن حسب العائلة",
            en: "Decision: security controls by family",
          },
          headers: {
            ar: ["العائلة", "أمثلة متجر نور", "تختبر كيف؟"],
            en: ["Family", "Noor Store examples", "Tested how?"],
          },
          rows: [
            {
              cellsAr: [
                "وقائية (Preventive)",
                "MFA، أقل امتياز، تشفير، إخفاء",
                "محاولة وصول مرفوضة موثقة",
              ],
              cellsEn: [
                "Preventive",
                "MFA, least privilege, encryption, masking",
                "Documented denied-access attempt",
              ],
            },
            {
              cellsAr: [
                "كاشفة (Detective)",
                "سجلات تدقيق، تنبيه تصدير، DLP",
                "تمرين تنبيه وقياس زمن استجابة",
              ],
              cellsEn: [
                "Detective",
                "Audit logs, export alerts, DLP",
                "Alert drill, response-time measurement",
              ],
            },
            {
              cellsAr: [
                "تصحيحية (Corrective)",
                "نسخ احتياطية، خطة استجابة، إلغاء مفاتيح",
                "استعادة فعلية مجدولة وتمرين حادث",
              ],
              cellsEn: [
                "Corrective",
                "Backups, response plan, key revocation",
                "Scheduled real restore, incident drill",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مشروع الوحدة: حزمة وصول وخصوصية وأمن",
          en: "Unit project: access, privacy, and security pack",
        },
        paragraphs: {
          ar: [
            "اجمع وحدة الوصول والخصوصية والأمن لمتجر نور أو نشاطك: (1) مصفوفة RBAC/ABAC وطلب وصول بمراجعة دورية. (2) إخفاء وترميز وتشفير وDLP بقواعد محددة. (3) مبادئ خصوصية وحقوق بتدفق مهلة. (4) خريطة أسس مشروع وموافقات بسجل وكبح. (5) مصفوفة قوانين أسواقك مع تحقق حالي. (6) ضوابط أمن وخطة اختراق متمرنة بسيناريو.",
            "التقييم من 100: وصول وأقل امتياز 20، إخفاء وتشفير وDLP 20، خصوصية وحقوق وموافقة 25، قوانين ومصفوفة تحقق 15، أمن واستجابة اختراق 20. وثيقة واحدة، واذكر ما لم تتحقق منه قانونيًا أو تقنيًا صراحة.",
          ],
          en: [
            "Assemble the access, privacy, and security unit for Noor Store or your activity: (1) RBAC/ABAC matrix and access request with periodic review. (2) masking, tokenization, encryption, DLP with defined rules. (3) privacy principles and rights with deadline flow. (4) lawful-basis map and consents with registry and suppression. (5) market-law matrix with current verification. (6) security controls and drilled breach plan with scenario.",
            "Rubric out of 100: access and least privilege 20, masking/encryption/DLP 20, privacy/rights/consent 25, laws and verification matrix 15, security and breach response 20. One document, stating plainly what you did not verify legally or technically.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: تمرّن على الاختراق قبل وقوعه",
            en: "Security: drill the breach before it happens",
          },
          body: {
            ar: "تمرين محاكاة (Tabletop Exercise) نصف ساعة بسيناريو واقعي يكشف غياب قائد الحادث وجهات الاتصال والمهل، وهو أرخص اكتشاف ممكن لهذه الثغرات.",
            en: "A half-hour tabletop exercise with a realistic scenario reveals missing incident lead, contacts, and deadlines — the cheapest possible discovery of these gaps.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ احتياطية لم تُختبر استعادتها",
          en: "Mistake: backups whose restore was never tested",
        },
        body: {
          ar: "نسخة لا تُستعاد وقت الحادث ليست خطة. استعادة مجدولة موثقة بزمن ومسؤول.",
          en: "A backup that cannot restore during incident is not a plan. Scheduled documented restore with time and owner.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء الاختراق أو تهوينه",
          en: "Mistake: hiding or minimizing a breach",
        },
        body: {
          ar: "تأخير إبلاغ وتهوين يضاعفان الضرر القانوني والثقة. تواصل صادق بمهل متحقق منها ومشورة مختص.",
          en: "Delayed notification and minimization multiply legal and trust damage. Honest communication on verified deadlines with specialist advice.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجلات تحتوي بيانات حساسة نفسها",
          en: "Mistake: logs containing sensitive data itself",
        },
        body: {
          ar: "سجل مليء بهواتف وبطاقات هدف جديد. سجّل من وماذا وكم ومتى، لا المحتوى الحساس.",
          en: "A log full of phones and cards is a new target. Log who, what, how much, when — not sensitive content.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تمرين محاكاة اختراق",
          en: "Exercise: breach tabletop drill",
        },
        prompt: {
          ar: "شغّل تمرينًا مكتوبًا: تنبيه تصدير 15000 صف فجرًا. اكتب قرارات الساعة الأولى واليوم الأول والأسبوع الأول، بمسؤول لكل قرار، وسؤال قانوني واحد تتحقق منه بمختص.",
          en: "Run a written drill: alert of 15,000-row dawn export. Write first-hour, first-day, first-week decisions with an owner each, and one legal question to verify with a specialist.",
        },
        requirements: {
          ar: [
            "قرارات بمراحل زمنية ومسؤولين.",
            "حفظ أدلة وتواصل صادق مذكوران صراحة.",
          ],
          en: [
            "Decisions by time phase with owners.",
            "Evidence preservation and honest communication explicit.",
          ],
        },
        hint: {
          ar: "ابدأ بالاحتواء وحفظ الأدلة قبل أي إعلان، وقيّم من السجلات لا التخمين.",
          en: "Start with containment and evidence preservation before any announcement; assess from logs, not guessing.",
        },
        solution: {
          language: "bash",
          code: "cat > breach-drill.txt <<'EOF'\nhour 1: confirm alert, isolate account, revoke keys, preserve logs (incident lead)\nday 1: assess fields/customers from logs+inventory, legal advice on notify deadlines\nweek 1: notify as required, customer guidance, root fix, lessons documented\nlegal check: current notification deadline in each affected market?\nEOF\ncat breach-drill.txt",
          explanation: {
            ar: "تمرين مكتوب كهذا يكشف ثغرات الاتصال والمهل في هدوء، لا في ذعر حادث حقيقي.",
            en: "A written drill like this reveals contact and deadline gaps in calm, not real-incident panic.",
          },
        },
      },
      {
        title: {
          ar: "تمرين مشروع الوحدة: الحزمة الكاملة",
          en: "Exercise, unit project: the complete pack",
        },
        prompt: {
          ar: "نفّذ مشروع الوحدة بأقسامه الستة لمتجر نور أو نشاطك في وثيقة واحدة مرتبة، مع ذكر صريح لما لم تتحقق منه قانونيًا أو تقنيًا وخطوة التحقق التالية.",
          en: "Execute the unit project in its six sections for Noor Store or your activity in one organized document, explicitly stating what you did not verify legally or technically and the next verification step.",
        },
        requirements: {
          ar: [
            "الأقسام الستة موجودة بأرقام وقواعد محددة.",
            "قسم حدود تحقق صريح.",
          ],
          en: [
            "Six sections present with numbers and defined rules.",
            "Explicit verification-limits section.",
          ],
        },
        hint: {
          ar: "وحّد مخرجات تمارين الدروس الستة وجوّدها؛ لا تبدأ من الصفر.",
          en: "Unify and refine the six lessons' exercise outputs; do not start from zero.",
        },
        solution: {
          language: "bash",
          code: "cat > unit2-pack.md <<'EOF'\n# Access, Privacy, Security Pack\n1 RBAC/ABAC matrix + access flow + quarterly review\n2 Masking/tokenization/encryption/DLP rules\n3 Privacy principles + rights flow (14-day internal deadline)\n4 Lawful-basis map + consent registry + suppression\n5 Market-law matrix (verify current law, specialist review)\n6 Security controls + breach plan + tabletop drill record\nUnverified: current notification deadlines per market -> legal check\nEOF\ncat unit2-pack.md",
          explanation: {
            ar: "حزمة كهذه فوق أساس الوحدة الأولى تجعل متجرًا صغيرًا جاهزًا لأسئلة عملاء وجهات رقابية بثقة.",
            en: "A pack like this over unit one's foundation makes a small store ready for customer and regulator questions with confidence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ضوابط وقائية وكاشفة وتصحيحية طبقات متكاملة مختبرة.",
      "سجلات تدقيق تكشف الإساءة دون أن تصبح تسريبًا.",
      "خطة اختراق مكتوبة ومتمرنة: احتواء وتقييم وإبلاغ وتوثيق ودروس.",
      "تواصل صادق بمهل قانونية متحقق منها، لا تهوين ولا تخمين.",
      "مشروع الوحدة يجمع الوصول والخصوصية والأمن في حزمة واحدة.",
    ],
    takeawaysEn: [
      "Preventive, detective, corrective controls as integrated tested layers.",
      "Audit logs reveal abuse without becoming a leak.",
      "Written drilled breach plan: contain, assess, notify, document, lessons.",
      "Honest communication on verified legal deadlines, no minimization or guessing.",
      "Unit project combines access, privacy, and security in one pack.",
    ],
    glossary: [
      {
        term: "ضوابط الأمن (Security Controls)",
        definition: {
          ar: "إجراءات وقائية وكاشفة وتصحيحية لحماية البيانات متناسبة مع خطرها.",
          en: "Preventive, detective, and corrective measures protecting data proportionate to risk.",
        },
      },
      {
        term: "المصادقة متعددة العوامل (MFA)",
        definition: {
          ar: "إثبات هوية بأكثر من عامل ككلمة مرور ورمز جهاز.",
          en: "Proving identity with more than one factor, like password plus device code.",
        },
      },
      {
        term: "تسجيل التدقيق (Audit Logging)",
        definition: {
          ar: "سجل من فعل ماذا على أي أصل ومتى، محمي من التعديل.",
          en: "Record of who did what on which asset and when, tamper-protected.",
        },
      },
      {
        term: "الاختراق (Data Breach)",
        definition: {
          ar: "وصول أو كشف غير مصرح لبيانات شخصية أو حساسة.",
          en: "Unauthorized access to or disclosure of personal or sensitive data.",
        },
      },
      {
        term: "تمرين محاكاة (Tabletop Exercise)",
        definition: {
          ar: "تدريب نقاشي بسيناريو حادث لاختبار الخطة والأدوار قبل وقوعه.",
          en: "Discussion drill with an incident scenario testing plan and roles before it happens.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# حالة ضوابط سريعة\ncontrols = {'mfa': True, 'backups_tested': True, 'audit_logs': True}\nprint('ready' if all(controls.values()) else 'gaps remain')",
    quiz: [
      {
        questionAr: "تنبيه تصدير ضخم فجرًا من حساب نائم. أول إجراء؟",
        questionEn:
          "Huge dawn export alert from a dormant account. First action?",
        optionsAr: [
          "حذف السجلات، ولو تعارض ذلك مع غرض الجمع الأصلي، دون قياس أثره على العملاء أو الفرق",
          "تأكيد وعزل الحساب وإلغاء مفاتيحه وحفظ الأدلة وإبلاغ قائد الحادث",
          "إعلان فوري بتخمين",
          "تجاهل حتى الصباح",
        ],
        optionsEn: [
          "Delete logs, even if it conflicts with the original collection purpose, without measuring impact on customers or teams",
          "Confirm, isolate account, revoke keys, preserve evidence, notify incident lead",
          "Immediate speculative announcement",
          "Ignore until morning",
        ],
        answer: 1,
        explanationAr:
          "احتواء وحفظ أدلة أولًا، ثم تقييم وإبلاغ بمهل متحقق منها.",
        explanationEn:
          "Contain and preserve evidence first, then assess and notify on verified deadlines.",
      },
      {
        questionAr: "نسخة احتياطية لم تُستعد أبدًا في اختبار. تقييمها؟",
        questionEn: "Backup never restored in a test. Assessment?",
        optionsAr: [
          "خطة استعادة مضمونة، دون قياس أثره على العملاء أو الفرق",
          "أمنية لا خطة؛ الاستعادة المجدولة الموثقة هي الاختبار",
          "تشفير كافٍ",
          "لا حاجة لها",
        ],
        optionsEn: [
          "Guaranteed recovery plan, without measuring impact on customers or teams",
          "A wish, not a plan; scheduled documented restore is the test",
          "Enough encryption",
          "Not needed",
        ],
        answer: 1,
        explanationAr: "ما لم يُختبر لا يُعتمد عليه وقت الحادث.",
        explanationEn:
          "What was never tested cannot be relied on during incident.",
      },
      {
        questionAr: "سجل تدقيق يحتوي أرقام بطاقات كاملة. الخلل؟",
        questionEn: "Audit log contains full card numbers. The flaw?",
        optionsAr: [
          "السجل قصير، لأن الأداة وحدها تضمن النتيجة دائمًا، دون أي استثناء أو مراجعة لاحقة",
          "السجل نفسه أصبح هدفًا وتسريبًا؛ سجّل من وماذا وكم لا المحتوى الحساس",
          "البطاقات عامة",
          "لا خلل",
        ],
        optionsEn: [
          "Log is short, because the tool alone always guarantees the outcome, with no exception or later review",
          "The log itself became target and leak; log who/what/how much, not sensitive content",
          "Cards are public",
          "No flaw",
        ],
        answer: 1,
        explanationAr: "الكشف عن الإساءة لا يحتاج إعادة تخزين الخطر.",
        explanationEn:
          "Revealing abuse does not require re-storing the danger.",
      },
      {
        questionAr: "بعد اختراق مؤكد، تواصل الشركة الصحيح؟",
        questionEn: "After a confirmed breach, correct company communication?",
        optionsAr: [
          "تهوين وصمت",
          "صدق بما نعرف ولا نعرف ونفعل، بمهل قانونية متحقق منها ومشورة مختص",
          "لوم العملاء",
          "وعد بأن لا شيء حدث",
        ],
        optionsEn: [
          "Minimize and stay silent",
          "Honest about known, unknown, actions, on verified legal deadlines with specialist advice",
          "Blame customers",
          "Promise nothing happened",
        ],
        answer: 1,
        explanationAr: "الصدق المنظم يحفظ الثقة والامتثال معًا.",
        explanationEn:
          "Organized honesty preserves trust and compliance together.",
      },
    ],
  },
];
