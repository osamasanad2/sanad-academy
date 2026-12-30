import type { CourseLesson } from "@/data/course-types";

export const iamUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "iam-pam-privileged-access",
    titleAr:
      "إدارة الوصول المميز (Privileged Access Management): خزنة وجلسات مسجلة وامتياز مؤقت",
    titleEn:
      "Privileged access management: vault, recorded sessions, and temporary privilege",
    summaryAr:
      "PAM عمليًا: جرد حسابات مميزة وخزنة أسرار وتدوير، وصول عند الحاجة وموافقات، جلسات وسيطة مسجلة، حسابات كسر زجاج، وقياس نضج بلا شراء أداة قبل عملية.",
    summaryEn:
      "PAM in practice: privileged account inventory, secrets vault and rotation, just-in-time access and approvals, recorded brokered sessions, break-glass accounts, and maturity measurement without buying a tool before a process.",
    duration: "85 دقيقة",
    source:
      "https://www.cisa.gov/resources-tools/resources/privileged-access-management",
    prerequisitesAr: ["متطلب سابق: درس AD وEntra ID وطبقات إدارية"],
    prerequisitesEn: [
      "Prerequisite: AD and Entra ID lesson with administrative tiers",
    ],
    objectivesAr: [
      "جرد حسابات مميزة بشرية وخدمية",
      "تصميم خزنة وتدوير أسرار مميزة",
      "تطبيق وصول عند الحاجة بموافقة وسبب",
      "تسجيل جلسات مميزة ومراجعتها",
      "إعداد حسابات كسر زجاج واختبارها",
    ],
    objectivesEn: [
      "Inventory human and service privileged accounts",
      "design a vault with privileged secret rotation",
      "apply just-in-time access with approval and reason",
      "record and review privileged sessions",
      "set up and test break-glass accounts",
    ],
    explanationAr: [
      "إدارة الوصول المميز (PAM) حوكمة الحسابات الأقوى: مديرو نطاق وقواعد بيانات وشبكات وسحابة وحسابات خدمة واسعة. تبدأ بجرد كامل: كل حساب مميز ومالكه وسبب وجوده وآخر استخدام. ما لا تعرفه لا تستطيع حمايته، والحسابات المنسية أخطرها.",
      "الخزنة (Vault) تخزن أسرار مميزة مشفرة وتسلمها عند طلب معتمد أو تحقنها في جلسة دون أن يراها الإنسان، وتدورها بعد كل استخدام أو دوريًا. كلمة مدير يعرفها خمسة أشخاص ولا تتغير منذ سنوات ليست إدارة بل مخاطرة موثقة.",
      "الوصول عند الحاجة والجلسات الوسيطة: طلب بسبب وتذكرة وموافقة، جلسة عبر بوابة تسجل الشاشة والأوامر، امتياز ينتهي بانتهاء المهمة. التسجيل ردع وكشف وتحقيق، ويحتاج سياسة خصوصية ووصول للسجلات مقيدًا ومراجعة فعلية لا تخزينًا منسيًا.",
      "حسابات كسر الزجاج (Break-Glass) طوارئ عند تعطل المزوّد نفسه: اعتمادان قويان مخزنان منفصلين، تنبيه فوري عند أي استخدام، اختبار دوري موثق، ولا استخدام يومي أبدًا. بلا خطة طوارئ مجربة يقفل عطل هوية الشركة كلها.",
    ],
    explanationEn: [
      "Privileged access management governs the strongest accounts: domain, database, network, and cloud admins and broad service accounts. It starts with a complete inventory: every privileged account, owner, reason, and last use. What you do not know you cannot protect, and forgotten accounts are the most dangerous.",
      "A vault stores privileged secrets encrypted and releases them on approved request or injects them into a session unseen by the human, rotating after each use or periodically. An admin password known by five people unchanged for years is not management but documented risk.",
      "Just-in-time access and brokered sessions: request with reason, ticket, and approval; session through a gateway recording screen and commands; privilege ends with the task. Recording deters, detects, and investigates, needing a privacy policy, restricted log access, and actual review, not forgotten storage.",
      "Break-glass accounts are emergencies when the provider itself fails: two strong credentials stored separately, instant alert on any use, documented periodic testing, never daily use. Without a tested emergency plan, an identity outage locks the whole company out.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — مهندس يحتاج مدير قاعدة بيانات لساعة",
          en: "Start here: easy scenario — an engineer needs database admin for an hour",
        },
        paragraphs: {
          ar: [
            "(1) يقدم عمر طلب PAM مرتبطًا بتذكرة صيانة: قاعدة طلبات، ساعة واحدة، سبب ترقية مخطط.",
            "(2) يوافق مالك النظام ويتحقق النظام من MFA قوية لعمر وجهازه المدارة.",
            "(3) تفتح بوابة PAM جلسة لقاعدة البيانات بحقن سر الخزنة دون عرضه لعمر، ويبدأ التسجيل.",
            "(4) ينفذ عمر الترقية وينهي الجلسة، فيدور النظام كلمة حساب الخدمة المميز فورًا.",
            "(5) يراجع مسؤول أمن تسجيل الجلسة مقابل التذكرة، ويغلق الطلب بلا امتياز متبقٍ.",
          ],
          en: [
            "(1) Omar submits a PAM request tied to a maintenance ticket: orders database, one hour, schema upgrade reason.",
            "(2) The system owner approves and the system verifies Omar's strong MFA and managed device.",
            "(3) The PAM gateway opens a database session injecting the vault secret without showing it to Omar, and recording starts.",
            "(4) Omar runs the upgrade and ends the session; the system immediately rotates the privileged service account password.",
            "(5) A security officer reviews the session recording against the ticket and closes the request with no privilege remaining.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "PAM request #4821: db-orders admin, 60m, ticket CHG-991\napproved by owner · MFA passkey · managed device\nsession brokered + recorded · secret injected, not shown\nsession ended -> secret rotated -> review signed off",
          explanation: {
            ar: "طلب PAM كامل: موافقة وجلسة مسجلة وحقن سر وتدوير ومراجعة.",
            en: "Complete PAM request: approval, recorded session, secret injection, rotation, review.",
          },
          expectedOutput: "privilege granted 60m · recorded · rotated · closed",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "نضج PAM بلا وهم أداة",
          en: "PAM maturity without tool illusion",
        },
        paragraphs: {
          ar: [
            "شراء منصة PAM قبل جرد وملكية وعملية موافقة ينتج خزنة مليئة حسابات منسية. الترتيب: جرد ومالكون، إلغاء امتياز دائم تدريجيًا، خزنة وتدوير، جلسات وسيطة للأخطر، تحليلات سلوك مميز. قس نسبة امتياز دائم متبقٍ ومتوسط زمن منح وعدد حسابات بلا مالك.",
            "حسابات خدمة مميزة أصعب من بشرية: تطبيقات قديمة تنكسر بتدوير مفاجئ. جرد اعتماديات واختبار تدوير في بيئة مماثلة ونوافذ صيانة، وحسابات مدارة حيث أمكن. لا تدور سر إنتاج بلا خطة تراجع مجربة.",
          ],
          en: [
            "Buying a PAM platform before inventory, ownership, and approval process yields a vault full of forgotten accounts. Order: inventory and owners, gradually remove permanent privilege, vault and rotation, brokered sessions for the riskiest, privileged behavior analytics. Measure remaining permanent privilege, average grant time, and ownerless accounts.",
            "Privileged service accounts are harder than human ones: legacy apps break on sudden rotation. Inventory dependencies, test rotation in a like environment with maintenance windows, and use managed accounts where possible. Never rotate a production secret without a tested rollback plan.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أولوية PAM",
            en: "Decision table: PAM priorities",
          },
          headers: {
            ar: ["الأصل المميز", "الضابط الأول", "لماذا"],
            en: ["Privileged asset", "First control", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مدير نطاق أو سحابة عام",
                "امتياز مؤقت بموافقة وتنبيه",
                "أعلى أثر اختراق",
              ],
              cellsEn: [
                "Domain or global cloud admin",
                "Temporary privilege with approval and alert",
                "Highest compromise impact",
              ],
            },
            {
              cellsAr: [
                "حساب خدمة واسع قديم",
                "جرد اعتماديات ثم خزنة وتدوير مجرب",
                "كسر تشغيل إن عجلت",
              ],
              cellsEn: [
                "Broad legacy service account",
                "Dependency inventory, then vault and tested rotation",
                "Outage if rushed",
              ],
            },
            {
              cellsAr: [
                "مفاتيح SSH خوادم",
                "شهادات قصيرة أو خزنة جلسات",
                "مفاتيح منسوخة لا تنتهي خطر صامت",
              ],
              cellsEn: [
                "Server SSH keys",
                "Short certificates or session vault",
                "Copied non-expiring keys are silent risk",
              ],
            },
            {
              cellsAr: [
                "حساب كسر زجاج",
                "تخزين منفصل وتنبيه واختبار",
                "طوارئ فقط لا يومي",
              ],
              cellsEn: [
                "Break-glass account",
                "Separate storage, alert, testing",
                "Emergency only, never daily",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أداة قبل جرد وعملية",
          en: "Pitfall: tool before inventory and process",
        },
        body: {
          ar: "خزنة حسابات منسية لا تحمي؛ مالكون وموافقات أولًا.",
          en: "A vault of forgotten accounts protects nothing; owners and approvals first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسجيل جلسات لا يراجعه أحد",
          en: "Pitfall: session recordings nobody reviews",
        },
        body: {
          ar: "تخزين بلا مراجعة لا ردع ولا كشف؛ عينات ومراجعة موجهة بخطر.",
          en: "Storage without review neither deters nor detects; sample and risk-directed review.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كسر زجاج يستخدم يوميًا",
          en: "Pitfall: break-glass used daily",
        },
        body: {
          ar: "يصبح بابًا خلفيًا عاديًا؛ تنبيه واختبار وطوارئ فقط.",
          en: "It becomes an ordinary backdoor; alert, test, emergencies only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: جرد مميز تجريبي",
          en: "Exercise 1: test privileged inventory",
        },
        prompt: {
          ar: "لبيئة تجريبية اجرد حسابات مميزة بمالك وسبب وآخر استخدام وخطة إلغاء دائم.",
          en: "For a test environment inventory privileged accounts with owner, reason, last use, and permanent-removal plan.",
        },
        requirements: {
          ar: ["جدول كامل", "حساب بلا مالك معالج", "أولوية إلغاء دائم"],
          en: [
            "Complete table",
            "ownerless account handled",
            "permanent-removal priority",
          ],
        },
        hint: {
          ar: "ابدأ بالأقوى أثرًا لا الأسهل جردًا.",
          en: "Start with highest impact, not easiest to inventory.",
        },
        solution: {
          language: "text",
          code: "domain-admin | owner IT lead | daily use -> JIT only\nsvc-backup | owner ops | rotate via vault",
          explanation: {
            ar: "الجرد يحول خطرًا غامضًا لقائمة عمل.",
            en: "Inventory turns vague risk into a work list.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: سياسة كسر زجاج",
          en: "Exercise 2: break-glass policy",
        },
        prompt: {
          ar: "اكتب سياسة حسابي طوارئ: تخزين وتنبيه واختبار وتوثيق استخدام.",
          en: "Write a two-account emergency policy: storage, alerting, testing, use documentation.",
        },
        requirements: {
          ar: [
            "تخزين منفصل",
            "تنبيه فوري",
            "اختبار ربع سنوي",
            "تقرير بعد كل استخدام",
          ],
          en: [
            "Separate storage",
            "instant alert",
            "quarterly test",
            "report after each use",
          ],
        },
        hint: {
          ar: "طوارئ غير مجربة ليست خطة.",
          en: "Untested emergency access is not a plan.",
        },
        solution: {
          language: "text",
          code: "2 accounts, sealed separate storage, alert on sign-in,\nquarterly test, post-use report within 24h",
          explanation: {
            ar: "الندرة والتنبيه والاختبار جوهر كسر الزجاج.",
            en: "Rarity, alerting, and testing are break-glass essence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "PAM يبدأ بجرد ومالكين لا أداة",
      "خزنة وحقن سر وتدوير بعد استخدام",
      "امتياز مؤقت بجلسة مسجلة ومراجعة",
      "كسر زجاج منفصل منبه مجرب",
      "قس امتيازًا دائمًا متبقيًا",
    ],
    takeawaysEn: [
      "PAM starts with inventory and owners, not a tool",
      "vault, secret injection, rotation after use",
      "temporary privilege with recorded reviewed sessions",
      "separate alerted tested break-glass",
      "measure remaining permanent privilege",
    ],
    glossary: [
      {
        term: "PAM",
        termAr: "إدارة الوصول المميز",
        definition: {
          ar: "حوكمة حسابات قوية بخزنة وامتياز مؤقت وجلسات مسجلة.",
          en: "Governing powerful accounts with vault, temporary privilege, recorded sessions.",
        },
      },
      {
        term: "Vault",
        termAr: "الخزنة",
        definition: {
          ar: "مخزن أسرار مشفر يسلم أو يحقن عند طلب معتمد ويدور.",
          en: "Encrypted secret store releasing or injecting on approved request, with rotation.",
        },
      },
      {
        term: "Break-Glass Account",
        termAr: "حساب كسر الزجاج",
        definition: {
          ar: "حساب طوارئ لتعطل الهوية نفسها، منبه ومجرب ونادر.",
          en: "Emergency account for identity outage itself, alerted, tested, rare.",
        },
      },
      {
        term: "Session Recording",
        termAr: "تسجيل الجلسة",
        definition: {
          ar: "توثيق شاشة وأوامر جلسة مميزة للمراجعة والتحقيق.",
          en: "Documenting privileged session screen and commands for review and investigation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "PAM request #4821: db-orders admin, 60m, ticket CHG-991\napproved by owner · MFA passkey · managed device\nsession brokered + recorded · secret injected, not shown\nsession ended -> secret rotated -> review signed off",
    quiz: [
      {
        questionAr: "أول خطوة PAM صحيحة:",
        questionEn: "Correct first PAM step:",
        optionsAr: [
          "جرد حسابات مميزة بمالكين وأسباب",
          "شراء منصة",
          "تدوير كل الأسرار فورًا",
          "تسجيل كل الجلسات",
        ],
        optionsEn: [
          "Inventory privileged accounts with owners and reasons",
          "Buy platform",
          "rotate all secrets now",
          "record all sessions",
        ],
        answer: 0,
        explanationAr: "ما لا تعرفه لا تحميه.",
        explanationEn: "What you do not know you cannot protect.",
      },
      {
        questionAr: "حقن سر الخزنة في جلسة يعني:",
        questionEn: "Vault secret injection into a session means:",
        optionsAr: [
          "السر يرسل بالبريد",
          "المهندس يعمل دون رؤية كلمة الحساب المميز",
          "لا تسجيل",
          "امتياز دائم",
        ],
        optionsEn: [
          "Secret emailed",
          "Engineer works without seeing the privileged password",
          "no recording",
          "permanent privilege",
        ],
        answer: 1,
        explanationAr: "معرفة أقل وسر يدور بعد الاستخدام.",
        explanationEn: "Less knowledge, secret rotated after use.",
      },
      {
        questionAr: "حساب كسر زجاج يستخدم:",
        questionEn: "Break-glass account is used:",
        optionsAr: [
          "يوميًا للراحة",
          "عند نسيان كلمة",
          "طوارئ تعطل هوية فقط مع تنبيه واختبار دوري",
          "بلا توثيق",
        ],
        optionsEn: [
          "Daily for convenience",
          "forgotten password",
          "Identity-outage emergencies only, with alert and periodic testing",
          "undocumented",
        ],
        answer: 2,
        explanationAr: "ندرته وتنبيهه جزء من أمنه.",
        explanationEn: "Its rarity and alerting are part of its security.",
      },
      {
        questionAr: "تسجيل جلسات بلا مراجعة:",
        questionEn: "Session recording without review:",
        optionsAr: [
          "حماية كاملة",
          "بديل موافقة",
          "إلغاء امتياز",
          "تخزين لا ردع ولا كشف فعلي",
        ],
        optionsEn: [
          "Complete protection",
          "approval substitute",
          "privilege removal",
          "Storage with no real deterrence or detection",
        ],
        answer: 3,
        explanationAr: "القيمة في المراجعة الموجهة بالخطر.",
        explanationEn: "Value lies in risk-directed review.",
      },
    ],
  },
  {
    slug: "iam-identity-governance-lifecycle",
    titleAr:
      "حوكمة الهوية ودورة الحياة (Identity Governance & Lifecycle): منضم ومنتقل ومغادر",
    titleEn: "Identity governance and lifecycle: joiner, mover, leaver",
    summaryAr:
      "حوكمة هوية عملية: مصدر حقيقة وربط HR، عمليات منضم ومنتقل ومغادر آليًا، توفير وإلغاء توفير تطبيقات، أدوار عمل وطلبات وصول معتمدة، ومقاييس زمن إلغاء عند مغادرة.",
    summaryEn:
      "Practical identity governance: source of truth and HR integration, automated joiner, mover, and leaver processes, application provisioning and deprovisioning, business roles and approved access requests, and leaver revocation time metrics.",
    duration: "85 دقيقة",
    source: "https://www.nist.gov/identity-access-management",
    prerequisitesAr: ["متطلب سابق: دروس أدوار وPAM وAD وEntra ID"],
    prerequisitesEn: ["Prerequisite: roles, PAM, and AD/Entra ID lessons"],
    objectivesAr: [
      "تحديد مصدر حقيقة هوية وربطه بالموارد البشرية",
      "تصميم منضم ومنتقل ومغادر آليًا",
      "توفير تطبيقات وإلغاء توفيرها بمعايير",
      "بناء أدوار عمل وطلبات وصول معتمدة",
      "قياس زمن إلغاء مغادر واكتشاف حسابات يتيمة",
    ],
    objectivesEn: [
      "Define identity source of truth and HR integration",
      "design automated joiner, mover, and leaver",
      "provision and deprovision apps by standards",
      "build business roles and approved access requests",
      "measure leaver revocation time and find orphan accounts",
    ],
    explanationAr: [
      "حوكمة الهوية (Identity Governance) إجابة دائمة عن من يملك وصولًا لماذا وبموافقة من ومتى ينتهي. مصدر الحقيقة للموظفين نظام موارد بشرية غالبًا، وللعملاء نظام تسجيلهم، وللخدمات جرد أصول. بلا مصدر حقيقة تصبح كل قاعدة تطبيق جزيرة حسابات يتيمة.",
      "المنضم (Joiner) ينشأ حسابه ووصوله الأساسي بيومه الأول تلقائيًا بحسب قسمه ووظيفته. المنتقل (Mover) أخطر المنسيين: ينقل لقسم جديد فيأخذ جديدًا ويحتفظ بقديمه حتى يراكم امتيازًا لا يملكه أحد بقصد. المغادر (Leaver) يعطل فورًا بكل التطبيقات وتسلم أصوله وتراجع جلساته.",
      "التوفير (Provisioning) إنشاء وتحديث حسابات تطبيقات آليًا بمعايير مثل SCIM، وإلغاء التوفير عكسه عند مغادرة أو انتهاء حاجة. تطبيق لا يدعم إلغاء آليًا يحتاج عملية يدوية مراقبة وقائمة تحقق، لا أملًا أن يتذكر مسؤول.",
      "أدوار عمل (Business Roles) تجمع وصول وظيفة كاملة بموافقة مالك، وطلبات وصول استثنائية بمدة وانتهاء وموافق مسؤول ومالك تطبيق. وصول بلا انتهاء يتراكم؛ كل منح استثنائي له تاريخ مراجعة أو موت تلقائي.",
    ],
    explanationEn: [
      "Identity governance is the standing answer to who has access, why, approved by whom, and when it ends. The employee source of truth is usually the HR system, customers their registration system, services an asset inventory. Without a source of truth every app database becomes an island of orphan accounts.",
      "A joiner gets account and baseline access automatically by department and job on day one. The mover is the most forgotten danger: transferring to a new department, gaining new access while keeping old, accumulating privilege nobody intended. A leaver is disabled immediately across all apps, assets handed over, sessions reviewed.",
      "Provisioning creates and updates app accounts automatically via standards such as SCIM; deprovisioning reverses it on departure or need ending. An app without automated deprovisioning needs a monitored manual process and checklist, not hope that an admin remembers.",
      "Business roles bundle a whole job's access with owner approval; exceptional access requests carry duration, expiry, and manager plus app-owner approval. Access without expiry accumulates; every exceptional grant has a review date or automatic death.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — سارة تنضم ثم تنتقل ثم تغادر",
          en: "Start here: easy scenario — Sara joins, moves, then leaves",
        },
        paragraphs: {
          ar: [
            "(1) تسجل الموارد البشرية سارة محاسبة فينشأ حسابها وبريدها ووصول مالية أساسي قبل يومها الأول.",
            "(2) تطلب وصول تقارير متقدمًا لثلاثة أشهر فيوافق مديرها ومالك التطبيق وينتهي تلقائيًا.",
            "(3) تنتقل سارة للمبيعات فيضيف النظام وصول مبيعات ويزيل وصول مالية بنفس العملية، لا يراكم الاثنين.",
            "(4) تغادر الشركة فيعطل مصدر الحقيقة حسابها فتنتقل الإشارة لكل التطبيقات الموصولة وتغلق جلساتها.",
            "(5) تقرير بعد أسبوع يؤكد لا حساب يتيم باسمها في أي تطبيق، وزمن إلغاء كامل أربع ساعات.",
          ],
          en: [
            "(1) HR registers Sara as an accountant; her account, mail, and baseline finance access exist before day one.",
            "(2) She requests advanced reporting access for three months; manager and app owner approve, with automatic expiry.",
            "(3) Sara moves to sales; the system adds sales access and removes finance access in the same process, never accumulating both.",
            "(4) She leaves the company; the source of truth disables her account, the signal propagates to connected apps, and sessions close.",
            "(5) A report a week later confirms no orphan account in her name anywhere, full revocation time four hours.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HR event: joiner sara.lab dept=Finance -> provision mail+finance\nrequest: reports.advanced 90d -> approved, expiry set\nHR event: mover Finance->Sales -> add sales, remove finance\nHR event: leaver -> disable everywhere, sessions revoked (4h)",
          explanation: {
            ar: "أحداث دورة حياة حرفية من مصدر حقيقة إلى توفير وإلغاء.",
            en: "Literal lifecycle events from source of truth to provision and revoke.",
          },
          expectedOutput:
            "joiner ready day 1 · mover no accumulation · leaver revoked 4h",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "حسابات يتيمة ومقاييس حوكمة",
          en: "Orphan accounts and governance metrics",
        },
        paragraphs: {
          ar: [
            "الحساب اليتيم بلا مالك أو موظف غادر أو خدمة منسية. اكتشافه بمطابقة دورية بين مصدر الحقيقة وقوائم تطبيقات، وتعطيل أولًا ثم حذف بعد فترة أمان ونسخ. كل يتيم مميز حادثة تستحق تحقيقًا لا تنظيفًا صامتًا.",
            "مقاييس تهم مجلس إدارة: زمن إلغاء مغادر، نسبة وصول بانتهاء، طلبات متأخرة موافقة، حسابات يتيمة، ومراجعات متأخرة. حوكمة بلا مقاييس طقوس ورقية؛ مقاييس بلا مالك تحسين أرقام تجميلية.",
          ],
          en: [
            "An orphan account has no owner, a departed employee, or a forgotten service. Find it by periodic matching between source of truth and app lists; disable first, delete after a safety period and backup. Every privileged orphan is an incident deserving investigation, not silent cleanup.",
            "Metrics a board cares about: leaver revocation time, percentage of access with expiry, overdue approvals, orphan accounts, overdue reviews. Governance without metrics is paper ritual; metrics without owners are cosmetic number improvement.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: حدث دورة حياة وإجراءه",
            en: "Decision table: lifecycle event and action",
          },
          headers: {
            ar: ["الحدث", "الإجراء الآلي", "الخطر إن نسي"],
            en: ["Event", "Automated action", "Risk if forgotten"],
          },
          rows: [
            {
              cellsAr: [
                "منضم",
                "حساب ووصول أساسي قبل يوم أول",
                "مشاركة حسابات وانتظار يعطل عملًا",
              ],
              cellsEn: [
                "Joiner",
                "Account and baseline access before day one",
                "Account sharing and work-blocking waits",
              ],
            },
            {
              cellsAr: [
                "منتقل",
                "إضافة جديد وإزالة قديم معًا",
                "تراكم امتياز صامت",
              ],
              cellsEn: [
                "Mover",
                "Add new and remove old together",
                "Silent privilege accumulation",
              ],
            },
            {
              cellsAr: [
                "مغادر",
                "تعطيل شامل وإغلاق جلسات فورًا",
                "باب مفتوح لموظف سابق",
              ],
              cellsEn: [
                "Leaver",
                "Full disable and session closure immediately",
                "Open door for a former employee",
              ],
            },
            {
              cellsAr: [
                "انتهاء مشروع مقاول",
                "إلغاء توفير تلقائي بتاريخ",
                "وصول خارجي أبدي منسي",
              ],
              cellsEn: [
                "Contractor project end",
                "Automatic deprovisioning by date",
                "Forgotten eternal external access",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منتقل يراكم ولا يزال قديمه",
          en: "Pitfall: mover accumulates, old access stays",
        },
        body: {
          ar: "أخطر تراكم صامت؛ الإزالة جزء من عملية النقل لا خطوة لاحقة.",
          en: "Most dangerous silent accumulation; removal is part of transfer, not a later step.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مغادر يعطل بريده فقط",
          en: "Pitfall: leaver only mail disabled",
        },
        body: {
          ar: "تطبيقات منفصلة تبقى مفتوحة؛ إلغاء شامل مؤكد بتقرير.",
          en: "Disconnected apps stay open; full revocation confirmed by report.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منح استثنائي بلا انتهاء",
          en: "Pitfall: exceptional grant without expiry",
        },
        body: {
          ar: "المؤقت يصبح دائمًا منسيًا؛ تاريخ موت أو مراجعة إلزامي.",
          en: "Temporary becomes forgotten permanent; death or review date mandatory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صمم دورة حياة",
          en: "Exercise 1: design a lifecycle",
        },
        prompt: {
          ar: "صمم منضم ومنتقل ومغادر لشركة 80 موظفًا بتطبيقات موصولة ويدوية.",
          en: "Design joiner, mover, and leaver for an 80-employee company with connected and manual apps.",
        },
        requirements: {
          ar: [
            "مصدر حقيقة",
            "إجراءات آلية ويدوية",
            "زمن إلغاء مستهدف",
            "تقرير تأكيد",
          ],
          en: [
            "Source of truth",
            "automated and manual actions",
            "target revocation time",
            "confirmation report",
          ],
        },
        hint: {
          ar: "المنتقل يستحق تصميمًا بقدر المغادر.",
          en: "The mover deserves as much design as the leaver.",
        },
        solution: {
          language: "text",
          code: "HR source -> SCIM apps auto, manual checklist 2 apps,\nleaver SLA 4h, weekly orphan report",
          explanation: {
            ar: "عملية مكتوبة بمقاييس خير من نيات حسنة.",
            en: "Written process with metrics beats good intentions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دور عمل",
          en: "Exercise 2: business role",
        },
        prompt: {
          ar: "ابن دور عمل محاسب بوصول أساسي واستثناءات منفصلة بموافقة وانتهاء.",
          en: "Build an accountant business role with baseline access and separate approved expiring exceptions.",
        },
        requirements: {
          ar: ["وصول أساسي", "استثناءان", "مالك دور", "مراجعة دورية"],
          en: [
            "Baseline access",
            "two exceptions",
            "role owner",
            "periodic review",
          ],
        },
        hint: {
          ar: "الدور للوظيفة لا للشخص الاستثنائي.",
          en: "Role fits the job, not the exceptional person.",
        },
        solution: {
          language: "text",
          code: "accountant: mail, finance.read, invoices.issue\nexception reports.advanced 90d approved",
          explanation: {
            ar: "أدوار عمل نظيفة تقلل طلبات فردية فوضوية.",
            en: "Clean business roles reduce chaotic individual requests.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مصدر حقيقة واحد يقود دورة الحياة",
      "منتقل يزال قديمه كما يضاف جديده",
      "مغادر يعطل شاملًا بمقياس زمن",
      "توفير وإلغاء بمعايير وقوائم يدوية مراقبة",
      "كل استثناء بانتهاء",
    ],
    takeawaysEn: [
      "One source of truth drives lifecycle",
      "mover's old access removed as new is added",
      "leaver fully disabled with timed metric",
      "provisioning and deprovisioning by standards and monitored manual checklists",
      "every exception expires",
    ],
    glossary: [
      {
        term: "Joiner Mover Leaver",
        termAr: "منضم منتقل مغادر",
        definition: {
          ar: "أحداث دورة حياة هوية موظف من دخول لنقل لمغادرة.",
          en: "Employee identity lifecycle events from joining to moving to leaving.",
        },
      },
      {
        term: "Provisioning",
        termAr: "التوفير",
        definition: {
          ar: "إنشاء وتحديث حسابات تطبيقات آليًا من مصدر حقيقة.",
          en: "Automatically creating and updating app accounts from a source of truth.",
        },
      },
      {
        term: "SCIM",
        termAr: "معيار إدارة هوية عبر نطاقات",
        definition: {
          ar: "معيار مزامنة حسابات ومجموعات بين مزوّد وتطبيقات.",
          en: "Standard syncing accounts and groups between provider and apps.",
        },
      },
      {
        term: "Orphan Account",
        termAr: "الحساب اليتيم",
        definition: {
          ar: "حساب بلا مالك أو لموظف غادر أو خدمة منسية.",
          en: "Account with no owner, departed employee, or forgotten service.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "HR event: joiner sara.lab dept=Finance -> provision mail+finance\nrequest: reports.advanced 90d -> approved, expiry set\nHR event: mover Finance->Sales -> add sales, remove finance\nHR event: leaver -> disable everywhere, sessions revoked (4h)",
    quiz: [
      {
        questionAr: "أخطر حدث دورة حياة منسي غالبًا:",
        questionEn: "Most forgotten dangerous lifecycle event:",
        optionsAr: [
          "المنتقل يراكم وصول قسمين",
          "المنضم ينتظر يومًا",
          "المغادر يودع فريقه",
          "المقاول يبدأ",
        ],
        optionsEn: [
          "Mover accumulating two departments' access",
          "Joiner waits a day",
          "leaver says goodbye",
          "contractor starts",
        ],
        answer: 0,
        explanationAr: "الإضافة بلا إزالة تراكم صامت.",
        explanationEn: "Addition without removal is silent accumulation.",
      },
      {
        questionAr: "مصدر حقيقة موظفين غالبًا:",
        questionEn: "Employee source of truth is usually:",
        optionsAr: [
          "كل تطبيق وحده",
          "نظام الموارد البشرية",
          "جدول مدير",
          "بريد الموظف",
        ],
        optionsEn: [
          "Each app alone",
          "The HR system",
          "manager spreadsheet",
          "employee mail",
        ],
        answer: 1,
        explanationAr: "حدث HR يقود التوفير والإلغاء.",
        explanationEn: "HR events drive provisioning and revocation.",
      },
      {
        questionAr: "منح استثنائي سليم يحمل:",
        questionEn: "A sound exceptional grant carries:",
        optionsAr: [
          "امتيازًا دائمًا",
          "موافقة طالب نفسه",
          "موافقة ومدة وانتهاء أو مراجعة",
          "بلا سبب",
        ],
        optionsEn: [
          "Permanent privilege",
          "self-approval",
          "Approval, duration, and expiry or review",
          "no reason",
        ],
        answer: 2,
        explanationAr: "المؤقت بلا انتهاء دائم منسي.",
        explanationEn: "Temporary without expiry is forgotten permanent.",
      },
      {
        questionAr: "حساب يتيم مميز يعامل كـ:",
        questionEn: "A privileged orphan account is treated as:",
        optionsAr: [
          "تنظيف صامت",
          "حساب احتياطي",
          "تجاهل إن قديم",
          "حادثة تحقق وتعطل فورًا",
        ],
        optionsEn: [
          "Silent cleanup",
          "backup account",
          "ignore if old",
          "An incident: investigate and disable immediately",
        ],
        answer: 3,
        explanationAr: "قد يكون باب مهاجم أو مغادر.",
        explanationEn: "It may be an attacker or leaver door.",
      },
    ],
  },
  {
    slug: "iam-access-reviews-sod-certification",
    titleAr:
      "مراجعات الوصول وفصل المهام (Access Reviews, SoD & Certification): إثبات أن الوصول ما زال مستحقًا",
    titleEn:
      "Access reviews, separation of duties, and certification: proving access is still deserved",
    summaryAr:
      "حملات مراجعة وصول لا تتحول لختم مطاطي: نطاق بحسب خطر، مراجع مسؤول، إلغاء تلقائي عند عدم رد، تعارضات فصل مهام، وأدلة تدقيق ومقاييس جودة مراجعة.",
    summaryEn:
      "Access review campaigns that do not become rubber stamps: risk-based scoping, accountable reviewers, automatic revocation on non-response, separation-of-duties conflicts, and audit evidence with review-quality metrics.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview",
    prerequisitesAr: ["متطلب سابق: درس حوكمة الهوية ودورة الحياة"],
    prerequisitesEn: ["Prerequisite: identity governance and lifecycle lesson"],
    objectivesAr: [
      "تصميم حملة مراجعة بنطاق خطر وتكرار مناسب",
      "منع ختم مطاطي بسياق قرار وإلغاء عند صمت",
      "اكتشاف تعارضات فصل مهام ومعالجتها",
      "توثيق أدلة تدقيق قابلة لإعادة بناء",
      "قياس جودة مراجعة لا إتمامها فقط",
    ],
    objectivesEn: [
      "Design a review campaign with risk scope and cadence",
      "prevent rubber-stamping with decision context and silence-revokes",
      "detect and remediate separation-of-duties conflicts",
      "document reconstructable audit evidence",
      "measure review quality, not just completion",
    ],
    explanationAr: [
      "مراجعة الوصول (Access Review) سؤال دوري لمالك مسؤول: هل ما زال هؤلاء يستحقون هذا الوصول؟ شهادة (Certification) توثيق الجواب للتدقيق. بلا مراجعة يتراكم وصول مشاريع انتهت وموظفين انتقلوا حتى تصبح الصلاحيات أرشيف تاريخ الشركة لا حاجتها الحالية.",
      "الختم المطاطي عدو المراجعة: مدير يوافق على مئة اسم دون قراءة خوفًا من تعطيل عمل. علاجه نطاق أصغر بحسب خطر، سياق لكل قرار كآخر استخدام وسبب منح، إبراز شاذ وعالي امتياز أولًا، ووقت كافٍ، وعينة جودة تعيد فحص قرارات.",
      "الصمت يجب أن يلغي لا يبقي: عدم رد مراجع خلال مهلة يلغي وصولًا أو يصعد لمالك أعلى بحسب حساسية. بقاء الوصول عند غياب إثبات استحقاق قلب لعبء الإثبات؛ المستحق يثبت لا العكس.",
      "فصل المهام يراجع كتعارضات: من ينشئ موردًا ويدفع له، من يمنح صلاحية ويراجعها. اكتشاف آلي لقواعد تعارض، ومعالجة بإزالة أو ضابط تعويضي موثق بمراجعة مستقلة عند تعذر فصل فريق صغير. تعارض مقبول صامتًا ليس مقبولًا.",
    ],
    explanationEn: [
      "An access review periodically asks an accountable owner: do these people still deserve this access? Certification documents the answer for audit. Without reviews, access from finished projects and moved employees accumulates until permissions archive company history instead of current need.",
      "Rubber-stamping is the review enemy: a manager approving a hundred names unread for fear of breaking work. Cure with smaller risk-based scope, context per decision such as last use and grant reason, surfacing anomalous and high-privilege first, enough time, and quality sampling rechecking decisions.",
      "Silence must revoke, not retain: reviewer non-response within deadline revokes access or escalates to a higher owner by sensitivity. Keeping access without proof of desert inverts the burden of proof; desert must be proven, not assumed.",
      "Separation of duties is reviewed as conflicts: who creates a vendor and pays them, who grants access and reviews it. Automated conflict-rule detection, remediated by removal or a documented compensating control with independent review when small teams cannot separate. A silently accepted conflict is not accepted.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — مراجعة مجموعة رواتب ربع سنوية",
          en: "Start here: easy scenario — quarterly payroll group review",
        },
        paragraphs: {
          ar: [
            "(1) يطلق نظام الحوكمة مراجعة مجموعة قراءة رواتب: 14 عضوًا، آخر استخدام وسبب منح لكل.",
            "(2) يرى مالك الرواتب عضوين لم يستخدما الوصول منذ انتقالهما، وواحدًا بتعارض إنشاء ودفع.",
            "(3) يلغي الثلاثة ويبقي 11 بسبب موثق لكل، خلال مهلة أسبوعين.",
            "(4) عضو لم يرد مديره الفرعي على مراجعته فيلغى وصوله تلقائيًا عند انتهاء المهلة ويشعر بطلب جديد إن احتاج.",
            "(5) تحفظ الحملة أدلة: من راجع وماذا قرر ومتى ولماذا، وتقرير إلغاءات يصل للأمن والتدقيق.",
          ],
          en: [
            "(1) The governance system launches a payroll-read group review: 14 members, last use and grant reason for each.",
            "(2) The payroll owner sees two members unused since transferring, and one with create-and-pay conflict.",
            "(3) They revoke the three and keep eleven with a documented reason each, within a two-week deadline.",
            "(4) One member's sub-manager never responds, so access auto-revokes at deadline with notice to re-request if needed.",
            "(5) The campaign preserves evidence: who reviewed, decided what, when, and why; a revocation report reaches security and audit.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "review payroll.read: 14 members\nkeep 11 (reason documented) · revoke 2 unused · revoke 1 SoD conflict\nno-response 1 -> auto-revoked at deadline\nevidence pack exported for audit",
          explanation: {
            ar: "مراجعة وصول حرفية بقرارات وسبب وإلغاء صمت وأدلة.",
            en: "Literal access review with decisions, reasons, silence revocation, evidence.",
          },
          expectedOutput: "11 kept · 4 revoked · evidence exported",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "تكرار بحسب خطر وجودة قابلة للقياس",
          en: "Risk-based cadence and measurable quality",
        },
        paragraphs: {
          ar: [
            "مميز وحساس ربع سنوي أو شهري، عادي نصف سنوي أو سنوي، وخارجي عند كل تجديد عقد. مراجعة كل شيء شهريًا ترهق فتختم؛ نطاق خطر مركز يراجع بجدية. أحداث محفزة تطلق مراجعة فورية: انتقال فريق، حادثة، تطبيق جديد حساس.",
            "جودة تقاس بنسبة إلغاء معقولة، زمن قرار لكل عنصر، عينة إعادة فحص تختلف عن الأصل، ووصول ملغى أعيد طلبه فعلًا. حملة إتمام 100 بالمئة وإلغاء صفر دائمًا مشبوهة لا مثالية؛ إما وصول مثالي نادر أو ختم مطاطي.",
          ],
          en: [
            "Privileged and sensitive quarterly or monthly, ordinary semiannual or annual, external at each contract renewal. Reviewing everything monthly exhausts into stamping; focused risk scope gets serious review. Trigger events launch immediate review: team transfer, incident, new sensitive app.",
            "Quality is measured by reasonable revocation rate, decision time per item, resampling disagreeing with originals, and revoked access genuinely re-requested. A campaign with 100 percent completion and always zero revocations is suspicious, not ideal; either rare perfect access or rubber stamp.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: تكرار مراجعة بحسب خطر",
            en: "Decision table: review cadence by risk",
          },
          headers: {
            ar: ["الوصول", "التكرار", "المراجع"],
            en: ["Access", "Cadence", "Reviewer"],
          },
          rows: [
            {
              cellsAr: [
                "مدير عام ومميز",
                "شهري أو ربع سنوي",
                "مالك أمن وهوية مستقل",
              ],
              cellsEn: [
                "Global admin and privileged",
                "Monthly or quarterly",
                "Independent security and identity owner",
              ],
            },
            {
              cellsAr: [
                "رواتب ودفعات وبيانات حساسة",
                "ربع سنوي",
                "مالك عملية ومدير مباشر",
              ],
              cellsEn: [
                "Payroll, payments, sensitive data",
                "Quarterly",
                "Process owner and direct manager",
              ],
            },
            {
              cellsAr: [
                "تطبيقات عمل عادية",
                "نصف سنوي أو سنوي",
                "مدير مباشر بسياق استخدام",
              ],
              cellsEn: [
                "Ordinary work apps",
                "Semiannual or annual",
                "Direct manager with usage context",
              ],
            },
            {
              cellsAr: [
                "مقاولون وشركاء خارجيون",
                "عند تجديد ونهاية مشروع",
                "راعٍ داخلي مسؤول",
              ],
              cellsEn: [
                "Contractors and external partners",
                "At renewal and project end",
                "Accountable internal sponsor",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراجعة مئة اسم بلا سياق",
          en: "Pitfall: reviewing a hundred names without context",
        },
        body: {
          ar: "ختم مطاطي مضمون؛ آخر استخدام وسبب وشذوذ أولًا ونطاق أصغر.",
          en: "Guaranteed rubber stamp; last use, reason, anomalies first, smaller scope.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صمت يبقي الوصول",
          en: "Pitfall: silence keeps access",
        },
        body: {
          ar: "غياب إثبات يعني إلغاء أو تصعيدًا لا بقاءً صامتًا.",
          en: "No proof means revoke or escalate, not silent retention.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعارض فصل مهام مقبول شفهيًا",
          en: "Pitfall: SoD conflict accepted verbally",
        },
        body: {
          ar: "ضابط تعويضي موثق ومراجعة مستقلة أو إزالة، لا اتفاق ممرات.",
          en: "Documented compensating control with independent review, or removal—not hallway agreement.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صمم حملة",
          en: "Exercise 1: design a campaign",
        },
        prompt: {
          ar: "صمم مراجعة مجموعة حساسة: نطاق وسياق ومهلة وصمت يلغي وأدلة.",
          en: "Design a sensitive-group review: scope, context, deadline, silence-revokes, evidence.",
        },
        requirements: {
          ar: ["سياق قرار لكل عضو", "مهلة وتصعيد", "تقرير إلغاءات"],
          en: [
            "Decision context per member",
            "deadline and escalation",
            "revocation report",
          ],
        },
        hint: {
          ar: "أبرز عالي امتياز وشاذ الاستخدام أولًا.",
          en: "Surface high-privilege and anomalous use first.",
        },
        solution: {
          language: "text",
          code: "payroll.read quarterly, last-use shown,\n14d deadline, silence revokes, evidence exported",
          explanation: {
            ar: "تصميم الحملة يحدد صدق قراراتها.",
            en: "Campaign design determines decision honesty.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قواعد تعارض",
          en: "Exercise 2: conflict rules",
        },
        prompt: {
          ar: "اكتب خمس قواعد تعارض فصل مهام لمالية وتقنية ومعالجة كل.",
          en: "Write five separation-of-duties conflict rules for finance and IT with remediation each.",
        },
        requirements: {
          ar: ["خمس قواعد", "خطورة لكل", "إزالة أو ضابط تعويضي"],
          en: [
            "Five rules",
            "severity each",
            "removal or compensating control",
          ],
        },
        hint: {
          ar: "من يفعل ويراجع فعله تعارض دائمًا.",
          en: "Doing and reviewing your own act always conflicts.",
        },
        solution: {
          language: "text",
          code: "vendor.create + payment.approve -> forbidden\naccess.grant + access.review -> independent reviewer",
          explanation: {
            ar: "قواعد مكتوبة قابلة للأتمتة والتدقيق.",
            en: "Written rules are automatable and auditable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مراجعة تثبت استحقاقًا حاليًا لا تاريخيًا",
      "سياق ونطاق خطر ضد الختم المطاطي",
      "صمت يلغي أو يصعد",
      "تعارضات فصل مهام تعالج موثقة",
      "جودة تقاس لا إتمام فقط",
    ],
    takeawaysEn: [
      "Reviews prove current desert, not history",
      "context and risk scope against rubber stamps",
      "silence revokes or escalates",
      "SoD conflicts remediated documented",
      "measure quality, not only completion",
    ],
    glossary: [
      {
        term: "Access Review",
        termAr: "مراجعة الوصول",
        definition: {
          ar: "سؤال دوري لمالك مسؤول هل ما زال الوصول مستحقًا.",
          en: "Periodic question to accountable owner whether access is still deserved.",
        },
      },
      {
        term: "Certification",
        termAr: "الشهادة",
        definition: {
          ar: "توثيق قرارات مراجعة وصول لأدلة تدقيق وامتثال.",
          en: "Documenting access review decisions for audit and compliance evidence.",
        },
      },
      {
        term: "Rubber Stamp",
        termAr: "الختم المطاطي",
        definition: {
          ar: "موافقة جماعية بلا فحص حقيقي خوفًا أو إرهاقًا.",
          en: "Bulk approval without real checking from fear or fatigue.",
        },
      },
      {
        term: "Compensating Control",
        termAr: "الضابط التعويضي",
        definition: {
          ar: "ضابط بديل موثق عند تعذر فصل مهام كامل.",
          en: "Documented alternative control when full separation is impossible.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "review payroll.read: 14 members\nkeep 11 (reason documented) · revoke 2 unused · revoke 1 SoD conflict\nno-response 1 -> auto-revoked at deadline\nevidence pack exported for audit",
    quiz: [
      {
        questionAr: "صمت مراجع عن قرار وصول يجب أن:",
        questionEn: "Reviewer silence on access should:",
        optionsAr: [
          "يلغي الوصول أو يصعد بحسب حساسية",
          "يبقيه دائمًا",
          "يجدد سنة",
          "يخفيه عن تدقيق",
        ],
        optionsEn: [
          "Revoke access or escalate by sensitivity",
          "Always keep it",
          "renew a year",
          "hide from audit",
        ],
        answer: 0,
        explanationAr: "عبء إثبات الاستحقاق على البقاء.",
        explanationEn: "Burden of proving desert is on retention.",
      },
      {
        questionAr: "ضد الختم المطاطي الأقوى:",
        questionEn: "Strongest anti-rubber-stamp measure:",
        optionsAr: [
          "مهلة أقصر",
          "نطاق خطر وسياق آخر استخدام وسبب منح",
          "أسماء أكثر",
          "تذكيرات فقط",
        ],
        optionsEn: [
          "Shorter deadline",
          "Risk scope with last-use and grant-reason context",
          "more names",
          "reminders only",
        ],
        answer: 1,
        explanationAr: "قرار مستنير يحتاج سياقًا وحجمًا قابلًا للفحص.",
        explanationEn: "Informed decisions need context and reviewable size.",
      },
      {
        questionAr: "إتمام 100 بالمئة وإلغاء صفر دائمًا يعني غالبًا:",
        questionEn:
          "100 percent completion and always zero revocations usually means:",
        optionsAr: [
          "حوكمة مثالية",
          "لا حاجة مراجعة",
          "ختم مطاطي مشبوه لا وصول مثالي",
          "أمن كامل",
        ],
        optionsEn: [
          "Perfect governance",
          "no review needed",
          "Suspicious rubber stamp, not perfect access",
          "total security",
        ],
        answer: 2,
        explanationAr: "الجودة تقاس بقرارات حقيقية.",
        explanationEn: "Quality is measured by real decisions.",
      },
      {
        questionAr: "تعارض إنشاء مورد ودفع له يعالج بـ:",
        questionEn: "Vendor-create plus pay conflict is remediated by:",
        optionsAr: [
          "اتفاق شفهي",
          "MFA إضافية فقط",
          "تجاهل لفريق صغير",
          "إزالة أحد الدورين أو ضابط تعويضي موثق مستقل",
        ],
        optionsEn: [
          "Verbal agreement",
          "extra MFA only",
          "ignore for small team",
          "Removing one role or documented independent compensating control",
        ],
        answer: 3,
        explanationAr: "فصل مهام لا يلغى بالثقة الشخصية.",
        explanationEn: "Separation is not waived by personal trust.",
      },
    ],
  },
  {
    slug: "iam-conditional-access-policies",
    titleAr:
      "الوصول المشروط وسياساته (Conditional Access): قرار بحسب جهاز وموقع وخطر وسياق",
    titleEn:
      "Conditional access and policies: decisions by device, location, risk, and context",
    summaryAr:
      "محرك سياسات وصول مشروط: إشارات مستخدم وجهاز وموقع وخطر وتطبيق، قرارات سماح وحظر وMFA وجهاز مدار، وضع تقرير قبل فرض، واستثناءات منضبطة وحسابات طوارئ.",
    summaryEn:
      "Conditional access policy engine: user, device, location, risk, and application signals; allow, block, MFA, and managed-device decisions; report-only before enforcement; disciplined exclusions and emergency accounts.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview",
    prerequisitesAr: ["متطلب سابق: دروس MFA وEntra ID وحوكمة"],
    prerequisitesEn: ["Prerequisite: MFA, Entra ID, and governance lessons"],
    objectivesAr: [
      "تصميم سياسة بإشارات وقرارات واضحة",
      "استخدام وضع تقرير قبل فرض",
      "حماية مديرين وتطبيقات حساسة بجهاز مدار وMFA قوية",
      "إدارة استثناءات بانتهاء ومالك",
      "اختبار سياسات وحسابات طوارئ دون قفل منظمة",
    ],
    objectivesEn: [
      "Design a policy with clear signals and decisions",
      "use report-only before enforcement",
      "protect admins and sensitive apps with managed device and strong MFA",
      "manage exclusions with expiry and owner",
      "test policies and emergency accounts without locking out the organization",
    ],
    explanationAr: [
      "الوصول المشروط (Conditional Access) محرك قرار عند كل دخول: إن كان المستخدم مديرًا والتطبيق حساسًا والجهاز غير مدار والموقع غريبًا فاحظر أو اطلب تحققًا قويًا. ينقل الأمن من بوابة واحدة عند كلمة المرور إلى سياق كامل لكل طلب.",
      "إشارات: هوية ومجموعة ودور، جهاز مدار أو متوافق، موقع وشبكة، خطر دخول ومستخدم من كشف شذوذ، تطبيق وحساسيته، منصة عميل. قرارات: سماح، حظر، طلب MFA أو قوة مصادقة محددة كpasskey، جهاز مدار، جلسة مقيدة، أو شروط استخدام.",
      "وضع التقرير فقط (Report-Only) يحاكي سياسة على دخول حقيقي دون فرض، فيكشف من سيقفل قبل أن يقفل. كل سياسة جديدة تبدأ تقريرًا وتراجع أثرها ثم تفرض تدريجيًا بمجموعة تجريبية. فرض شامل مفاجئ يقفل شركة ويعلم الناس كره الأمن.",
      "استثناءات ضرورية وخطيرة: حساب طوارئ يستثنى من حظر موقع لكنه مراقب منبه، ومجموعة استثناء مؤقتة بمالك وانتهاء ومراجعة. استثناء دائم منسي ثغرة سياسة رسمية. اختبر حسابات طوارئ بعد كل تغيير سياسة كبير.",
    ],
    explanationEn: [
      "Conditional access is a decision engine at every sign-in: if the user is an admin, the app sensitive, the device unmanaged, and the location strange, block or demand strong verification. It moves security from one password gate to full context per request.",
      "Signals: identity, group, and role; managed or compliant device; location and network; sign-in and user risk from anomaly detection; application and sensitivity; client platform. Decisions: allow, block, require MFA or specific authentication strength such as passkey, managed device, restricted session, or terms of use.",
      "Report-only mode simulates a policy on real sign-ins without enforcing, revealing who would be locked out before they are. Every new policy starts in report, reviews impact, then enforces gradually with a pilot group. Sudden blanket enforcement locks out a company and teaches people to hate security.",
      "Exclusions are necessary and dangerous: an emergency account excluded from location block but monitored and alerted; a temporary exclusion group with owner, expiry, and review. A forgotten permanent exclusion is an official policy hole. Test emergency accounts after every major policy change.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — سارة تدخل من جهازها ومن جهاز غريب",
          en: "Start here: easy scenario — Sara signs in from her device and a strange one",
        },
        paragraphs: {
          ar: [
            "(1) تدخل سارة بريدها من محطتها المدارة في مكتبها بpasskey فيسمح الوصول المشروط فورًا.",
            "(2) مساءً تحاول فتح رواتب من حاسوب منزل غير مدار فتطلب السياسة جهازًا مدارًا وترفض الجلسة.",
            "(3) تسافر وتدخل من بلد جديد فيرتفع خطر الدخول فيطلب تحققًا إضافيًا ويشعرها بملخص موقع وجهاز.",
            "(4) مهاجم بكلمة مسروقة من شبكة مجهولة وجهاز غير معروف يحظر قبل MFA حتى، وينبه الأمن.",
            "(5) كل قرار يسجل بإشاراته وسياسته، فيفهم الدعم لماذا سمح أو حظر دون تخمين.",
          ],
          en: [
            "(1) Sara signs into mail from her managed office workstation with a passkey; conditional access allows immediately.",
            "(2) In the evening she tries payroll from an unmanaged home computer; policy requires a managed device and refuses the session.",
            "(3) Traveling, she signs in from a new country; sign-in risk rises, extra verification is demanded, and she is shown location and device summary.",
            "(4) An attacker with a stolen password from an unknown network and device is blocked even before MFA, alerting security.",
            "(5) Every decision logs its signals and policy, so support understands allow or block without guessing.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "policy: payroll-app requires managed device + phishing-resistant MFA\nsara office managed + passkey -> ALLOW\nsara home unmanaged -> BLOCK (device not compliant)\nunknown network + stolen password -> BLOCK, alert SOC",
          explanation: {
            ar: "سياسة وصول مشروط وقراراتها لثلاثة سياقات حرفيًا.",
            en: "Conditional access policy and its decisions for three contexts literally.",
          },
          expectedOutput:
            "ALLOW managed · BLOCK unmanaged · BLOCK + alert attacker",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "تصميم سياسات بلا فوضى ولا قفل ذاتي",
          en: "Designing policies without chaos or self-lockout",
        },
        paragraphs: {
          ar: [
            "سياسات قليلة واضحة بأسماء قصد: حماية مديرين، جهاز مدار لحساس، حظر بروتوكولات قديمة، خطر عالٍ يحظر. عشرات سياسات متداخلة باستثناءات لا يفهمها أحد تنتج قرارات لا تتنبأ. وثق قصد كل سياسة ومالكها واختبارها، وراجع تداخلها بمحاكاة ماذا لو.",
            "حظر بروتوكولات مصادقة قديمة لا تدعم MFA خطوة عالية الأثر، بعد تقرير يكشف عملاء قديمة. وبروتوكولات بريد قديمة كانت باب تجاوز MFA كلاسيكيًا؛ إغلاقها بقياس أثر لا بمفاجأة.",
          ],
          en: [
            "Few clear policies named by intent: protect admins, managed device for sensitive, block legacy protocols, high risk blocks. Dozens of overlapping policies with exclusions nobody understands produce unpredictable decisions. Document each policy's intent, owner, and test; review overlap with what-if simulation.",
            "Blocking legacy authentication protocols that cannot do MFA is high-impact, after a report reveals old clients. Legacy mail protocols were a classic MFA bypass door; close them with measured impact, not surprise.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: سياق وقرار وصول مشروط",
            en: "Decision table: context and conditional access decision",
          },
          headers: {
            ar: ["السياق", "القرار", "المبرر"],
            en: ["Context", "Decision", "Rationale"],
          },
          rows: [
            {
              cellsAr: [
                "مدير من جهاز مدار وموقع معتاد",
                "سماح بpasskey",
                "قوة مصادقة وسياق موثوق",
              ],
              cellsEn: [
                "Admin, managed device, usual location",
                "Allow with passkey",
                "Strong authentication, trusted context",
              ],
            },
            {
              cellsAr: [
                "موظف لتطبيق حساس من جهاز غير مدار",
                "حظر أو جلسة مقيدة",
                "بيانات حساسة لا تغادر إدارة",
              ],
              cellsEn: [
                "Employee to sensitive app, unmanaged device",
                "Block or restricted session",
                "Sensitive data stays managed",
              ],
            },
            {
              cellsAr: [
                "خطر دخول عالٍ وشذوذ موقع",
                "حظر وتنبيه وتحقيق",
                "احتمال استيلاء حساب",
              ],
              cellsEn: [
                "High sign-in risk, location anomaly",
                "Block, alert, investigate",
                "Likely account takeover",
              ],
            },
            {
              cellsAr: [
                "حساب طوارئ أثناء عطل موقع",
                "سماح مراقب منبه",
                "استمرارية بلا صمت",
              ],
              cellsEn: [
                "Emergency account during location outage",
                "Monitored alerted allow",
                "Continuity without silence",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فرض شامل بلا وضع تقرير",
          en: "Pitfall: blanket enforcement without report-only",
        },
        body: {
          ar: "يقفل مستخدمين شرعيين فجأة؛ حاكِ وراجع وطبق تدريجيًا.",
          en: "Locks out legitimate users suddenly; simulate, review, phase in.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استثناء دائم منسي",
          en: "Pitfall: forgotten permanent exclusion",
        },
        body: {
          ar: "ثغرة سياسة رسمية؛ مالك وانتهاء ومراجعة لكل استثناء.",
          en: "Official policy hole; owner, expiry, review for every exclusion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قفل حسابات الطوارئ بالسياسة نفسها",
          en: "Pitfall: locking emergency accounts with the same policy",
        },
        body: {
          ar: "عطل مزوّد أو موقع يقفل الجميع؛ استثناء مراقب واختبار بعد كل تغيير.",
          en: "Provider or location outage locks everyone; monitored exclusion and test after each change.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صمم ثلاث سياسات",
          en: "Exercise 1: design three policies",
        },
        prompt: {
          ar: "صمم حماية مديرين وجهاز مدار لحساس وحظر خطر عالٍ بإشارات وقرارات واستثناء طوارئ.",
          en: "Design admin protection, managed-device-for-sensitive, and high-risk block with signals, decisions, and emergency exclusion.",
        },
        requirements: {
          ar: ["ثلاث سياسات مسماة بقصد", "وضع تقرير أولًا", "استثناء مراقب"],
          en: [
            "Three intent-named policies",
            "report-only first",
            "monitored exclusion",
          ],
        },
        hint: {
          ar: "اسم السياسة يشرح قصدها لمراجع بعد سنة.",
          en: "Policy name explains intent to a reviewer a year later.",
        },
        solution: {
          language: "text",
          code: "CA01 admins passkey+managed, CA02 sensitive managed,\nCA03 high-risk block; break-glass excluded+alerted",
          explanation: {
            ar: "سياسات قليلة واضحة قابلة للتنبؤ والتدقيق.",
            en: "Few clear policies are predictable and auditable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خطة إطلاق آمن",
          en: "Exercise 2: safe rollout plan",
        },
        prompt: {
          ar: "اكتب خطة إطلاق سياسة جهاز مدار: تقرير ومجموعة تجريبية وقياس قفل ودعم.",
          en: "Write a managed-device policy rollout: report, pilot group, lockout measurement, support.",
        },
        requirements: {
          ar: ["مراحل بتواريخ", "مقياس أثر", "قناة دعم واستثناء مؤقت منضبط"],
          en: [
            "Dated phases",
            "impact metric",
            "support channel and disciplined temporary exclusion",
          ],
        },
        hint: {
          ar: "من سيقفل يعرف قبل أن يقفل.",
          en: "Who would lock out is known before lockout.",
        },
        solution: {
          language: "text",
          code: "week1 report-only, week2 pilot IT, week3 finance,\nweek4 all; lockout tickets tracked daily",
          explanation: {
            ar: "إطلاق مقاس يحمي الأمن وقبول المستخدمين معًا.",
            en: "Measured rollout protects security and user acceptance together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قرار لكل دخول بإشارات جهاز وموقع وخطر وتطبيق",
      "وضع تقرير قبل فرض تدريجي",
      "سياسات قليلة مسماة بقصد",
      "استثناءات بمالك وانتهاء وطوارئ مراقبة",
      "حظر بروتوكولات قديمة بقياس أثر",
    ],
    takeawaysEn: [
      "Per-sign-in decisions from device, location, risk, and app signals",
      "report-only before gradual enforcement",
      "few intent-named policies",
      "exclusions with owner and expiry, monitored emergency access",
      "block legacy protocols with measured impact",
    ],
    glossary: [
      {
        term: "Conditional Access",
        termAr: "الوصول المشروط",
        definition: {
          ar: "محرك سياسات يقرر دخولًا بإشارات سياق متعددة.",
          en: "Policy engine deciding sign-in from multiple context signals.",
        },
      },
      {
        term: "Report-Only Mode",
        termAr: "وضع التقرير فقط",
        definition: {
          ar: "محاكاة سياسة على دخول حقيقي دون فرض لقياس أثر.",
          en: "Simulating a policy on real sign-ins without enforcing, to measure impact.",
        },
      },
      {
        term: "Sign-In Risk",
        termAr: "خطر الدخول",
        definition: {
          ar: "احتمال أن دخولًا ما ليس صاحبه بحسب شذوذ إشارات.",
          en: "Probability a sign-in is not its owner, from signal anomalies.",
        },
      },
      {
        term: "Compliant Device",
        termAr: "الجهاز المتوافق",
        definition: {
          ar: "جهاز مدار يطابق سياسات تشفير وتحديث وحماية.",
          en: "Managed device meeting encryption, update, and protection policies.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "policy: payroll-app requires managed device + phishing-resistant MFA\nsara office managed + passkey -> ALLOW\nsara home unmanaged -> BLOCK (device not compliant)\nunknown network + stolen password -> BLOCK, alert SOC",
    quiz: [
      {
        questionAr: "قبل فرض سياسة وصول مشروط جديدة:",
        questionEn: "Before enforcing a new conditional access policy:",
        optionsAr: [
          "وضع تقرير لقياس من سيتأثر ثم تطبيق تدريجي",
          "فرض شامل فوري",
          "استثناء الجميع",
          "إلغاء MFA",
        ],
        optionsEn: [
          "Report-only to measure impact, then gradual enforcement",
          "Immediate blanket enforcement",
          "exclude everyone",
          "remove MFA",
        ],
        answer: 0,
        explanationAr: "المحاكاة تمنع قفلًا جماعيًا مفاجئًا.",
        explanationEn: "Simulation prevents sudden mass lockout.",
      },
      {
        questionAr: "استثناء سياسة سليم يحمل:",
        questionEn: "A sound policy exclusion carries:",
        optionsAr: [
          "ديمومة صامتة",
          "مالكًا وانتهاء ومراجعة وتنبيهًا بحسب خطر",
          "بلا مالك",
          "إخفاء عن سجلات",
        ],
        optionsEn: [
          "Silent permanence",
          "Owner, expiry, review, and risk-based alerting",
          "no owner",
          "hidden from logs",
        ],
        answer: 1,
        explanationAr: "الاستثناء المنسي ثغرة رسمية.",
        explanationEn: "Forgotten exclusion is an official hole.",
      },
      {
        questionAr: "بروتوكول بريد قديم بلا MFA يعالج بـ:",
        questionEn: "Legacy mail protocol without MFA is handled by:",
        optionsAr: [
          "تجاهله داخليًا",
          "كلمة أطول فقط",
          "تقرير أثر ثم حظر وصول مشروط",
          "SMS إضافية",
        ],
        optionsEn: [
          "Ignore internally",
          "longer password only",
          "Impact report then conditional access block",
          "extra SMS",
        ],
        answer: 2,
        explanationAr: "كان باب تجاوز MFA كلاسيكيًا.",
        explanationEn: "It was a classic MFA bypass door.",
      },
      {
        questionAr: "حساب طوارئ في سياسات صارمة:",
        questionEn: "Emergency account under strict policies:",
        optionsAr: [
          "محظور كالجميع",
          "مستخدم يوميًا",
          "بلا تنبيه",
          "مستثنى مراقب منبه ومختبر بعد التغييرات",
        ],
        optionsEn: [
          "Blocked like everyone",
          "used daily",
          "unalerted",
          "Excluded, monitored, alerted, tested after changes",
        ],
        answer: 3,
        explanationAr: "استمرارية بلا باب صامت.",
        explanationEn: "Continuity without a silent door.",
      },
    ],
  },
];
