import type { CourseLesson } from "@/data/course-types";

export const platformEngineeringUnit3Lessons: CourseLesson[] = [
  {
    slug: "self-service-infra-crossplane-terraform",
    titleAr:
      "بنية ذاتية الخدمة: Crossplane وTerraform (Self-Service Infrastructure)",
    titleEn: "Self-Service Infrastructure: Crossplane and Terraform",
    summaryAr:
      "خدمة ذاتية للبنية: مطور يطلب قاعدة بيانات بمورد بسيط، Crossplane يوفق (Provision) موارد سحابية من Kubernetes بتركيبات (Compositions)، Terraform بوحدات (Modules) وحالة (State)، وحدود كلفة وصلاحيات تمنع فاتورة مفاجئة.",
    summaryEn:
      "Self-service infrastructure: a developer requests a database with a simple resource, Crossplane provisions cloud resources from Kubernetes with compositions, Terraform with modules and state, and cost and permission boundaries preventing a surprise bill.",
    duration: "85 دقيقة",
    source: "https://docs.crossplane.io/latest/",
    prerequisitesAr: [
      "IDP ومسارات ذهبية وGitOps.",
      "قاعدة بيانات وخدمة سحابية كمفاهيم عامة.",
    ],
    prerequisitesEn: [
      "IDP, golden paths, and GitOps.",
      "Database and cloud service as general concepts.",
    ],
    objectivesAr: [
      "شرح بنية ذاتية الخدمة من طلب مطور لمورد جاهز.",
      "قراءة مطلب Crossplane وتركيبة تخفي تعقيد سحابة.",
      "التمييز بين Crossplane وTerraform بمعايير تشغيل.",
      "وضع حدود كلفة وصلاحيات لطلبات البنية الذاتية.",
    ],
    objectivesEn: [
      "Explain self-service infrastructure from developer request to ready resource.",
      "Read a Crossplane claim and composition hiding cloud complexity.",
      "Distinguish Crossplane and Terraform by operational criteria.",
      "Set cost and permission boundaries for self-service infrastructure requests.",
    ],
    explanationAr: [
      "ألم متكرر في الشركات: مطور يحتاج قاعدة بيانات أو قائمة انتظار، فيفتح تذكرة وينتظر أيامًا فريق بنية مشغولًا ينشئها يدويًا بإعدادات تختلف كل مرة. البنية ذاتية الخدمة (Self-Service Infrastructure) تقلب المعادلة: المطور يعلن مطلبًا بسيطًا — قاعدة PostgreSQL صغيرة لخدمتي — والمنصة توفق (Provision) المورد الحقيقي في السحابة بإعدادات آمنة موحدة ووسوم كلفة ونسخ احتياطي، في دقائق وبلا تذكرة.",
      "Crossplane مشروع CNCF يجعل Kubernetes لوحة تحكم للسحابة كلها: مطلب (Claim) بسيط من المطور، وتركيبة (Composition) كتبها فريق المنصة تترجمه لموارد سحابية حقيقية — قاعدة وشبكة وصلاحيات وتشفير — ووكيل يصالحها باستمرار كGitOps للبنية. Terraform من HashiCorp أقدم وأوسع انتشارًا: ملفات HCL تصف بنية ووحدات (Modules) قابلة لإعادة الاستخدام وحالة (State) تتتبع الواقع، وتشغل في خطوط بناء بمراجعة خطة (Plan) قبل التطبيق.",
      "الاختيار عملي: Crossplane يناسب منصة Kubernetes مركزية تريد مطالب مطورين ومصالحة مستمرة؛ Terraform يناسب بنية واسعة خارج العنقود وخبرة فريق راسخة وخطة مراجعة صريحة. وكثيرون يجمعون: Terraform يبني الأساس الكبير — شبكات وعناقيد — وCrossplane يخدم طلبات الفرق اليومية فوقه. وفي الحالتين حدود كلفة وصلاحيات: أحجام مسموحة ووسوم مالك وتنبيه ميزانية، فالخدمة الذاتية بلا حدود فاتورة مفاجئة بانتظار آخر الشهر.",
      "الخلاصة العملية من مطلب قاعدة بيانات صغيرة لخدمة مدفوعات أن حجم قاعدة البيانات المسموح ليس تفصيلًا تقنيًا بل قرار منتج وتشغيل معًا: يؤثر في زمن من مطلب قاعدة بيانات حتى اتصال ناجح وفي ثقة الفرق وفي كلفة الحوادث. احذر طلبات بلا حدود كلفة ففاتورة سحابة مفاجئة بتصميم يجعله مرئيًا بقياس أو ممنوعًا بضابط أو قابلًا للتراجع بخطوة موثقة، وراجع قرارك دوريًا لأن حجم الفرق والحركة والمخاطر يتغير فتتغير الإجابة الصحيحة معه. بلا مراجعة دورية يتحول قرار صائب اليوم إلى عادة ضارة غدًا.",
    ],
    explanationEn: [
      "A repeated company pain: a developer needs a database or queue, opens a ticket, and waits days for a busy infrastructure team to create it manually with settings differing every time. Self-service infrastructure flips the equation: the developer declares a simple claim — a small PostgreSQL database for my service — and the platform provisions the real cloud resource with unified safe settings, cost tags, and backups, in minutes without a ticket.",
      "Crossplane, a CNCF project, makes Kubernetes a control plane for the whole cloud: a simple claim from the developer, and a composition written by the platform team translating it into real cloud resources — database, networking, permissions, encryption — with an agent continuously reconciling them, GitOps for infrastructure. Terraform from HashiCorp is older and wider: HCL files describing infrastructure, reusable modules, and state tracking reality, run in pipelines with a plan reviewed before applying.",
      "The choice is practical: Crossplane suits a Kubernetes-centric platform wanting developer claims and continuous reconciliation; Terraform suits wide infrastructure beyond the cluster, established team expertise, and explicit plan review. Many combine: Terraform builds the big foundation — networks and clusters — and Crossplane serves teams' daily requests on top. Either way, cost and permission boundaries: allowed sizes, owner tags, budget alerts, because self-service without boundaries is a surprise bill waiting at month's end.",
      "The practical summary from a small database claim for the payments service is that the allowed database size is not a technical detail but a product and operations decision together: it affects time from database claim to successful connection, team trust, and incident cost. Guard against unbounded requests producing a surprise cloud bill with a design making it visible by measurement, prevented by a guardrail, or reversible by a documented step, and review your decision periodically because team size, traffic, and risk change, and the right answer changes with them. Without periodic review, today's correct decision becomes tomorrow's harmful habit.",
    ],
    sections: [
      {
        title: {
          ar: "مطلب مطور بسيط وتركيبة تخفي السحابة",
          en: "A simple developer claim and a composition hiding the cloud",
        },
        paragraphs: {
          ar: [
            "المطلب التالي كل ما يكتبه المطور: اسم وحجم ومالك. التركيبة خلفه — لا يراها المطور — تنشئ قاعدة مشفرة بنسخ احتياطي وشبكة خاصة وصلاحية وصول لخدمته فقط ووسوم كلفة. هذا هو التجريد الصحيح: قرارات ذات معنى للمطور، وتعقيد سحابة لفريق المنصة مرة واحدة لا لكل فريق.",
            "حين تتغير سياسة الشركة — تشفير أقوى أو نسخ أطول — يعدل فريق المنصة التركيبة مرة فتصالح كل القواعد نحو الجديد تدريجيًا. قارن بطلبات يدوية متفرقة لا يعرف أحد إعداداتها ولا يستطيع تحديثها جماعيًا.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — حجم قاعدة البيانات المسموح — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "The claim below is all the developer writes: name, size, owner. The composition behind it — invisible to the developer — creates an encrypted database with backups, private networking, access permission for their service only, and cost tags. This is correct abstraction: meaningful decisions for the developer, cloud complexity handled once by the platform team, not by every team.",
            "When company policy changes — stronger encryption or longer backups — the platform team edits the composition once and all databases reconcile toward the new gradually. Compare scattered manual requests whose settings nobody knows and nobody can update collectively.",
            "Try it yourself now: change one value in the example above — the allowed database size — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# مطلب قاعدة بيانات: كل ما يكتبه المطور\napiVersion: platform.example.io/v1alpha1\nkind: PostgresClaim\nmetadata:\n  name: payments-db\n  namespace: production\nspec:\n  size: small              # حجم مسموح من قائمة المنصة\n  owner: team-checkout     # وسم كلفة ومسؤولية\n  backupDays: 7            # نسخ احتياطي أسبوع\n  # التركيبة خلف الستار: تشفير وشبكة خاصة وصلاحيات",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "claim=payments-db size=small backupDays=7 (تحقق YAML محلي؛ توفيق سحابي موثق)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خدمة ذاتية بلا حدود فاتورة مفاجئة",
            en: "Self-service without boundaries is a surprise bill",
          },
          body: {
            ar: "أحجام مسموحة ووسوم مالك وتنبيه ميزانية قبل فتح الباب.",
            en: "Allowed sizes, owner tags, and a budget alert before opening the door.",
          },
        },
      },
      {
        title: {
          ar: "Terraform بوحدات وخطة مراجعة",
          en: "Terraform with modules and plan review",
        },
        paragraphs: {
          ar: [
            "ملف Terraform التالي يستدعي وحدة قاعدة بيانات كتبها فريق المنصة بمتغيرات قليلة. خط البناء يولد خطة (Plan) تري المراجع ما سينشأ ويتغير ويحذف قبل التطبيق، والحالة (State) تحفظ خريطة الواقع في مخزن آمن مقفل. قوة Terraform نضج وانتشار ووحدات مجتمع، وثمنه حالة حساسة يجب حمايتها وانحراف لا يصالح ذاتيًا باستمرار كCrossplane.",
            "وحدة جيدة كقالب ذهبي: مدخلات قليلة ذات معنى ومخرجات واضحة وقيم آمنة افتراضيًا واختبارات. وحدة بستين متغيرًا بلا افتراضيات عبء معرفي متنكر في زي إعادة استخدام.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — حجم قاعدة البيانات المسموح — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "The Terraform file below calls a database module the platform team wrote with few variables. The pipeline generates a plan showing the reviewer what will be created, changed, and destroyed before applying, and state keeps the reality map in a secure locked store. Terraform's strength is maturity, spread, and community modules; its price is sensitive state needing protection and drift not continuously self-reconciled like Crossplane.",
            "A good module is like a golden template: few meaningful inputs, clear outputs, safe defaults, and tests. A module with sixty variables and no defaults is cognitive load disguised as reuse.",
            "Try it yourself now: change one value in the example above — the allowed database size — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            '# استدعاء وحدة قاعدة بيانات بمتغيرات قليلة\nmodule "payments_db" {\n  source = "./modules/postgres"  # وحدة فريق المنصة\n\n  name        = "payments-db"\n  size        = "small"          # حجم مسموح\n  owner       = "team-checkout"  # وسم كلفة\n  backup_days = 7\n}\n\noutput "db_endpoint" {\n  value = module.payments_db.endpoint  # عنوان اتصال للخدمة\n}',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "module=payments_db size=small backup_days=7 (HCL موثق؛ خطة Terraform لم تنفذ هنا)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "وحدة بمدخلات قليلة أو لا وحدة",
            en: "A module with few inputs or no module",
          },
          body: {
            ar: "ستون متغيرًا بلا افتراضيات عبء معرفي متنكر.",
            en: "Sixty variables with no defaults are cognitive load in disguise.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: Crossplane أم Terraform؟",
          en: "Decision table: Crossplane or Terraform?",
        },
        headers: {
          ar: ["الوجه", "Crossplane", "Terraform"],
          en: ["Aspect", "Crossplane", "Terraform"],
        },
        rows: [
          {
            cellsAr: [
              "تجربة المطور",
              "مطالب Kubernetes بسيطة",
              "ملفات HCL وخطة خط بناء",
            ],
            cellsEn: [
              "Developer experience",
              "Simple Kubernetes claims",
              "HCL files and pipeline plan",
            ],
          },
          {
            cellsAr: [
              "المصالحة",
              "مستمرة ذاتية الإصلاح",
              "عند تشغيل خطة وتطبيق",
            ],
            cellsEn: [
              "Reconciliation",
              "Continuous self-healing",
              "When plan and apply run",
            ],
          },
          {
            cellsAr: [
              "النطاق الأنسب",
              "طلبات فرق فوق عنقود",
              "أساس واسع خارج العنقود",
            ],
            cellsEn: [
              "Best scope",
              "Team requests atop a cluster",
              "Wide foundation beyond the cluster",
            ],
          },
          {
            cellsAr: [
              "نقطة حساسة",
              "تركيبات معقدة تحتاج خبرة",
              "حالة State يجب حمايتها وقفلها",
            ],
            cellsEn: [
              "Sensitive point",
              "Complex compositions need expertise",
              "State must be protected and locked",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: صلاحيات سحابة واسعة للمطالب",
          en: "Mistake: wide cloud permissions for claims",
        },
        body: {
          ar: "مطلب صغير بصلاحية إدارية كارثة تنتظر؛ أقل صلاحية لازمة فقط.",
          en: "A small claim with admin permission is a waiting disaster; least privilege only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة Terraform في Git أو بلا قفل",
          en: "Mistake: Terraform state in Git or unlocked",
        },
        body: {
          ar: "حالة حساسة ومتزامنة التعديل تفسد الواقع؛ مخزن آمن مقفل مشفر.",
          en: "Sensitive state with concurrent edits corrupts reality; secure locked encrypted store.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: موارد بلا وسم مالك وكلفة",
          en: "Mistake: resources without owner and cost tags",
        },
        body: {
          ar: "موارد يتيمة تتراكم فواتيرها بلا مسؤول؛ وسم إلزامي بسياسة.",
          en: "Orphan resources accumulate bills with no owner; mandatory tags by policy.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مطلب قائمة انتظار",
          en: "Exercise: a queue claim",
        },
        prompt: {
          ar: "اكتب مطلب QueueClaim لخدمة إشعارات: اسم notifications-queue، حجم small، مالك team-comms، احتفاظ رسائل 3 أيام. واذكر ثلاث قرارات تخفيها التركيبة.",
          en: "Write a QueueClaim for a notifications service: name notifications-queue, size small, owner team-comms, message retention 3 days. Name three decisions the composition hides.",
        },
        requirements: {
          ar: ["مطلب بسيط كامل", "ثلاثة قرارات مخفية معقولة"],
          en: ["Simple complete claim", "Three reasonable hidden decisions"],
        },
        hint: {
          ar: "المطور يقرر المعنى والتركيبة تخفي السحابة.",
          en: "Developer decides meaning; composition hides cloud.",
        },
        solution: {
          language: "yaml",
          code: "apiVersion: platform.example.io/v1alpha1\nkind: QueueClaim\nmetadata: {name: notifications-queue, namespace: production}\nspec:\n  size: small\n  owner: team-comms\n  retentionDays: 3\n# مخفي: تشفير وصلاحية خدمة فقط ووسوم كلفة وتنبيه تراكم",
          explanation: {
            ar: "مطلب بسيط وقرارات سحابة مخفية خلف التركيبة.",
            en: "A simple claim with cloud decisions hidden behind the composition.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حدود كلفة ذاتية الخدمة",
          en: "Exercise: self-service cost boundaries",
        },
        prompt: {
          ar: "صمم حدود طلبات قاعدة بيانات ذاتية: أحجام مسموحة، سقف شهري لكل فريق، وسم مالك، وتنبيه عند 80%. في YAML موثق مع تعليل سطر لكل حد.",
          en: "Design self-service database boundaries: allowed sizes, monthly cap per team, owner tag, and an 80% alert, as documented YAML with one-line justification per boundary.",
        },
        requirements: {
          ar: ["أربعة حدود واضحة", "تعليل لكل حد"],
          en: ["Four clear boundaries", "Justification per boundary"],
        },
        hint: {
          ar: "الحدود تحمي الميزانية دون قتل السرعة.",
          en: "Boundaries protect budget without killing speed.",
        },
        solution: {
          language: "yaml",
          code: "boundaries:\n  allowed_sizes: [small, medium]   # كبير بمراجعة منصة\n  monthly_cap_usd_per_team: 500    # سقف يمنع المفاجأة\n  required_tags: [owner, service]  # لا موارد يتيمة\n  budget_alert_pct: 80             # تنبيه قبل السقف",
          explanation: {
            ar: "حدود تحفظ السرعة والميزانية معًا.",
            en: "Boundaries preserving speed and budget together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بنية ذاتية الخدمة مطلب بسيط ومورد آمن في دقائق.",
      "Crossplane مطالب وتركيبات ومصالحة مستمرة.",
      "Terraform وحدات وخطة مراجعة وحالة محمية.",
      "الجمع شائع: أساس Terraform وطلبات Crossplane.",
      "حدود كلفة وصلاحيات ووسوم مالك شرط فتح الباب.",
    ],
    takeawaysEn: [
      "Self-service infrastructure: a simple claim and a safe resource in minutes.",
      "Crossplane: claims, compositions, continuous reconciliation.",
      "Terraform: modules, plan review, protected state.",
      "Combining is common: Terraform foundation, Crossplane requests.",
      "Cost, permission, and owner-tag boundaries are conditions for opening the door.",
    ],
    glossary: [
      {
        term: "التوفيق (Provisioning)",
        definition: {
          ar: "إنشاء مورد بنية حقيقي وإعداده للاستخدام.",
          en: "Creating a real infrastructure resource and preparing it for use.",
        },
      },
      {
        term: "المطلب (Claim)",
        definition: {
          ar: "طلب مطور بسيط لمورد بنية بمواصفات ذات معنى.",
          en: "A developer's simple request for an infrastructure resource with meaningful specs.",
        },
      },
      {
        term: "التركيبة (Composition)",
        definition: {
          ar: "وصفة منصة تترجم مطلبًا لموارد سحابية حقيقية.",
          en: "A platform recipe translating a claim into real cloud resources.",
        },
      },
      {
        term: "الوحدة (Module)",
        definition: {
          ar: "حزمة Terraform قابلة لإعادة الاستخدام بمتغيرات.",
          en: "A reusable Terraform package with variables.",
        },
      },
      {
        term: "الحالة (State)",
        definition: {
          ar: "خريطة Terraform للموارد الواقعية المدارة.",
          en: "Terraform's map of managed real resources.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# زمن توفيق قاعدة بيانات قبل وبعد\nbefore_days, after_min = 3, 8\nprint(f"before={before_days}d after={after_min}m")',
    quiz: [
      {
        questionAr: "مطور يطلب قاعدة بمطلب بسيط فتجهز بدقائق. هذا؟",
        questionEn:
          "A developer requests a database with a simple claim, ready in minutes. This is?",
        optionsAr: [
          "تذكرة يدوية سريعة الحظ في يوم هادئ للفريق",
          "صلاحيات إدارية كاملة لكل مطور في السحابة",
          "بنية ذاتية الخدمة بتركيبة منصة آمنة موحدة",
          "حذف فريق البنية وإلغاء كل ضوابط الكلفة",
        ],
        optionsEn: [
          "A fast manual ticket on a lucky quiet team day in all cases without any exception",
          "Full admin permissions for every developer in the cloud",
          "Self-service infrastructure with a unified safe platform composition",
          "Deleting the infrastructure team and all cost guardrails",
        ],
        answer: 2,
        explanationAr: "مطلب بسيط وتركيبة تخفي التعقيد.",
        explanationEn: "Simple claim, composition hides complexity.",
      },
      {
        questionAr: "حالة Terraform تحفظ أين؟",
        questionEn: "Where is Terraform state kept?",
        optionsAr: [
          "في مستودع Git العام بجانب الكود للشفافية",
          "على حاسوب كل مهندس نسخة خاصة به وحده",
          "في رسالة محادثة مثبتة بقناة الفريق العامة",
          "مخزن آمن مقفل مشفر بصلاحيات محدودة",
        ],
        optionsEn: [
          "In the public Git repository beside code for transparency",
          "On each engineer's laptop, a private copy alone",
          "In a pinned chat message in the team's public channel",
          "A secure locked encrypted store with limited permissions",
        ],
        answer: 3,
        explanationAr: "حالة حساسة تحتاج حماية وقفلًا.",
        explanationEn: "Sensitive state needs protection and locking.",
      },
      {
        questionAr: "خدمة ذاتية بلا حدود كلفة خطرها الأبرز؟",
        questionEn: "Self-service without cost boundaries: biggest risk?",
        optionsAr: [
          "فاتورة سحابة مفاجئة وموارد يتيمة بلا مالك",
          "بطء إنشاء الموارد بسبب كثرة الخيارات المتاحة",
          "ألوان لوحة الفوترة لا تعجب فرق التطوير",
          "حاجة لاجتماعات أكثر لمناقشة كل طلب صغير",
        ],
        optionsEn: [
          "A surprise cloud bill and orphan resources with no owner",
          "Slow resource creation because of many available options",
          "Billing dashboard colors displeasing development teams",
          "Need for more meetings to discuss every small request",
        ],
        answer: 0,
        explanationAr: "الحدود والوسوم تحمي الميزانية.",
        explanationEn: "Boundaries and tags protect budget.",
      },
      {
        questionAr: "تركيبة Crossplane وظيفتها؟",
        questionEn: "A Crossplane composition's job?",
        optionsAr: [
          "تشفير أسرار Git وفكها داخل العنقود فقط",
          "ترجمة مطلب مطور بسيط لموارد سحابية حقيقية آمنة",
          "رسم واجهات مستخدم جميلة لفرق التطوير كلها",
          "جدولة اجتماعات فريق المنصة الأسبوعية تلقائيًا",
        ],
        optionsEn: [
          "Encrypting Git secrets and decrypting only inside cluster in all cases without any exception",
          "Translating a simple developer claim into safe real cloud resources",
          "Drawing beautiful user interfaces for all development teams",
          "Scheduling the platform team's weekly meetings automatically",
        ],
        answer: 1,
        explanationAr: "ترجمة المعنى لموارد حقيقية.",
        explanationEn: "Translating meaning into real resources.",
      },
    ],
  },
  {
    slug: "progressive-delivery-argo-rollouts",
    titleAr: "التسليم التدريجي وArgo Rollouts (Progressive Delivery)",
    titleEn: "Progressive Delivery and Argo Rollouts",
    summaryAr:
      "تسليم تدريجي (Progressive Delivery): نشر كناري (Canary) بنسب حركة متزايدة وتحليل آلي (Analysis) يوقف أو يتراجع عند تدهور، أزرق وأخضر (Blue-Green)، وArgo Rollouts بموارد Rollout وخطوات وتحليل مقاييس.",
    summaryEn:
      "Progressive delivery: canary releases with growing traffic shares and automated analysis halting or rolling back on degradation, blue-green, and Argo Rollouts with Rollout resources, steps, and metric analysis.",
    duration: "85 دقيقة",
    source: "https://argoproj.github.io/argo-rollouts/",
    prerequisitesAr: [
      "GitOps وترويج بيئات وبوابات.",
      "مقاييس أخطاء وزمن استجابة كمفاهيم.",
    ],
    prerequisitesEn: [
      "GitOps, environment promotion, and gates.",
      "Error and latency metrics as concepts.",
    ],
    objectivesAr: [
      "شرح كناري وأزرق أخضر ومتى يصلح كل منهما.",
      "كتابة Rollout بخطوات نسب وتحليل مقاييس.",
      "تصميم تحليل آلي بعتبات تراجع واضحة.",
      "ربط تسليم تدريجي بGitOps وترويج آمن.",
    ],
    objectivesEn: [
      "Explain canary and blue-green and when each fits.",
      "Write a Rollout with traffic steps and metric analysis.",
      "Design automated analysis with clear rollback thresholds.",
      "Bind progressive delivery to GitOps and safe promotion.",
    ],
    explanationAr: [
      "النشر دفعة واحدة لكل المستخدمين مقامرة: عيب واحد يصيب الجميع معًا. التسليم التدريجي (Progressive Delivery) ينشر على مراحل صغيرة قابلة للقياس والتراجع. الكناري (Canary) — اسم طائر كان يحذر عمال المناجم — يعرض الإصدار الجديد لنسبة صغيرة من الحركة أولًا، 5% ثم 25% ثم النصف ثم الكل، وبين كل خطوة تحليل آلي لمقاييس أخطاء وزمن استجابة؛ تدهور يعني إيقافًا وتراجعًا آليًا قبل أن يتأذى الأغلب.",
      "الأزرق والأخضر (Blue-Green) نسختان كاملتان متوازيتان: أخضر جديد يختبر بلا حركة ثم تحول الحركة كلها إليه دفعة واحدة، والتراجع إعادة تحويل فورية للأزرق القديم. يصلح حين تحتاج اختبارًا كاملًا قبل أي مستخدم وتراجعًا لحظيًا، وثمنه ضعف موارد مؤقتًا وتعقيد ترحيلات بيانات بين نسختين. الكناري أرخص وأدق قياسًا بحركة حقيقية، والأزرق أخضر أسرع تراجعًا.",
      "Argo Rollouts مشروع شقيق لArgo CD يستبدل Deployment بمورد Rollout يصف خطوات كناري وتحليلًا (Analysis) يستعلم مقاييس Prometheus ويحكم نجاحًا أو فشلًا. مع GitOps يبقى الإصدار المرغوب في Git، وRollouts يدير رحلة الوصول إليه بأمان. أهم قرار تصميمي عتبات التحليل: أخطاء فوق 1% أو زمن p95 فوق ثانية تعني تراجعًا؛ عتبات متساهلة تمرر عيوبًا وصارمة توقف كل نشر بريء.",
      "طبّق هذا على كناري مدفوعات من 5% إلى الكل بتحليل أخطاء: لو غيّرت عتبة أخطاء التحليل الآلي دون قياس، قد تظهر النتيجة في نسبة أخطاء الكناري مقارنة بالمستقر متأخرة بعد أن يتأثر مستخدمون حقيقيون، بينما التغيير الصغير المراجع مع قياس قبل وبعد يكشف الأثر مبكرًا ويجعل التراجع قرارًا هادئًا لا ذعرًا. والفشل الذي يجب أن تتذكره دائمًا هو عتبة متساهلة تمرر عيبًا لكل المستخدمين؛ تصميمك الجيد يجعل هذا الفشل صعبًا أو مرئيًا فورًا أو قابلًا للعكس بلا خسارة، لا مستحيلًا بالتمني.",
    ],
    explanationEn: [
      "Deploying to all users at once is gambling: one flaw hits everyone together. Progressive delivery releases in small measurable, reversible stages. Canary — named for the bird that warned miners — exposes the new version to a small traffic share first, 5% then 25% then half then all, with automated analysis of error and latency metrics between steps; degradation means automatic halt and rollback before most users are hurt.",
      "Blue-green runs two complete parallel versions: new green is tested with no traffic, then all traffic switches to it at once, and rollback is instant switch-back to old blue. It fits when you need full testing before any user and instant rollback; its price is temporarily double resources and data-migration complexity between two versions. Canary is cheaper and measures precisely with real traffic; blue-green rolls back faster.",
      "Argo Rollouts, Argo CD's sibling project, replaces Deployment with a Rollout resource describing canary steps and analysis querying Prometheus metrics to judge success or failure. With GitOps the desired version stays in Git, and Rollouts manages the safe journey to it. The key design decision is analysis thresholds: errors above 1% or p95 latency above one second means rollback; lax thresholds pass flaws and strict ones halt every innocent release.",
      "Apply this to a payments canary from 5% to all with error analysis: changing the automated analysis error threshold without measurement may surface in canary error rate versus stable late, after real users are affected, while a small reviewed change with before-and-after measurement reveals impact early and makes rollback a calm decision, not panic. The failure to always remember is a lax threshold passing a flaw to all users; good design makes it hard, immediately visible, or losslessly reversible — never impossible by wishing.",
    ],
    sections: [
      {
        title: {
          ar: "Rollout كناري بخطوات سطرًا سطرًا",
          en: "A canary Rollout with steps, line by line",
        },
        paragraphs: {
          ar: [
            "المورد التالي يشبه Deployment لكنه يضيف استراتيجية كناري: خطوات وزن حركة ووقفات تحليل. خطوة 5% ثم وقفة تحليل آلي، ثم 25% ووقفة، ثم 50% ثم الكل. الوقفة ليست انتظارًا أعمى بل نافذة قياس بحركة حقيقية كافية للحكم؛ خدمة قليلة الحركة تحتاج وقفات أطول أو اختبارات صناعية.",
            "لاحظ أن الإصدار الجديد في Git هو المرغوب، وRollouts يدير الطريق إليه. فشل تحليل يعيد الحركة للمستقر آليًا ويبقى الإصدار المعيب خارج الحركة حتى يصلح في Git بإصدار جديد.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — عتبة أخطاء التحليل الآلي — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "The resource below resembles a Deployment but adds a canary strategy: traffic-weight steps and analysis pauses. Step 5%, then an automated analysis pause, then 25% and pause, then 50%, then all. A pause is not blind waiting but a measurement window with enough real traffic to judge; a low-traffic service needs longer pauses or synthetic tests.",
            "Notice the new version in Git is the desired state, and Rollouts manages the road to it. Analysis failure returns traffic to stable automatically, and the flawed version stays out of traffic until fixed in Git with a new version.",
            "Try it yourself now: change one value in the example above — the automated analysis error threshold — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# Rollout كناري: نسب حركة متزايدة وتحليل بينها\napiVersion: argoproj.io/v1alpha1\nkind: Rollout\nmetadata:\n  name: payments\n  namespace: production\nspec:\n  replicas: 5\n  selector:\n    matchLabels: {app: payments}\n  template:\n    metadata:\n      labels: {app: payments}\n    spec:\n      containers:\n        - name: payments\n          image: registry.example.io/payments:1.4.3  # إصدار جديد\n          ports: [{containerPort: 8080}]\n  strategy:\n    canary:\n      steps:\n        - setWeight: 5          # خمسة بالمئة من الحركة\n        - pause: {duration: 10m}  # نافذة تحليل آلي\n        - setWeight: 25\n        - pause: {duration: 10m}\n        - setWeight: 50\n        - pause: {duration: 10m}\n        # بعدها الكل إن نجح التحليل",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "rollout=payments canary=5,25,50,100 (تحقق YAML محلي؛ حركة عنقود موثقة)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "الوقفة نافذة قياس لا انتظار أعمى",
            en: "A pause is a measurement window, not blind waiting",
          },
          body: {
            ar: "حركة قليلة تحتاج وقفة أطول أو اختبارات صناعية للحكم.",
            en: "Low traffic needs a longer pause or synthetic tests to judge.",
          },
        },
      },
      {
        title: {
          ar: "تحليل آلي بعتبات تراجع واضحة",
          en: "Automated analysis with clear rollback thresholds",
        },
        paragraphs: {
          ar: [
            "قالب تحليل (AnalysisTemplate) يستعلم Prometheus عن نسبة أخطاء الكناري كل دقيقة ويحكم: فوق 1% فشل يوقف ويتراجع. قارن دائمًا بالمستقر لا برقم مطلق وحده؛ يوم عطل خارجي يرفع أخطاء الجميع فلا تعاقب إصدارًا بريئًا. عتبات نسبية ومطلقة معًا حكم أعدل.",
            "المحاكاة التالية تحكم على خطوات كناري بأرقام أخطاء: خطوة تتجاوز العتبة توقف الرحلة. جرّب تغيير رقم ولاحظ الحكم؛ هكذا تصمم عتباتك قبل أن تحكم على إنتاج حقيقي.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — عتبة أخطاء التحليل الآلي — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "An AnalysisTemplate queries Prometheus for canary error rate every minute and judges: above 1% is failure, halting and rolling back. Always compare with stable, not an absolute number alone; an external outage day raises everyone's errors, so do not punish an innocent release. Relative and absolute thresholds together judge fairer.",
            "The simulation below judges canary steps by error numbers: a step crossing the threshold halts the journey. Change a number and watch the verdict; that is how you design thresholds before they judge real production.",
            "Try it yourself now: change one value in the example above — the automated analysis error threshold — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# حكم تحليل كناري بعتبة أخطاء\nthreshold = 1.0\nfor weight, errors in [(5, 0.3), (25, 0.4), (50, 2.8)]:\n    verdict = "continue" if errors <= threshold else "rollback"\n    print(f"weight={weight}% errors={errors}% {verdict}")\n    if verdict == "rollback":\n        break',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "weight=5% errors=0.3% continue\nweight=25% errors=0.4% continue\nweight=50% errors=2.8% rollback",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "عتبة متساهلة تمرر عيبًا للكل",
            en: "A lax threshold passes a flaw to everyone",
          },
          body: {
            ar: "عتبات من خط أساس خدمتك الحقيقي لا من أمنيات.",
            en: "Thresholds from your service's real baseline, not from wishes.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: كناري أم أزرق أخضر أم مباشر؟",
          en: "Decision table: canary, blue-green, or direct?",
        },
        headers: {
          ar: ["الوضع", "الاستراتيجية", "السبب"],
          en: ["Situation", "Strategy", "Reason"],
        },
        rows: [
          {
            cellsAr: [
              "خدمة حرجة بحركة عالية",
              "كناري بتحليل آلي",
              "قياس حقيقي وتراجع مبكر",
            ],
            cellsEn: [
              "Critical high-traffic service",
              "Canary with automated analysis",
              "Real measurement, early rollback",
            ],
          },
          {
            cellsAr: [
              "اختبار كامل قبل أي مستخدم",
              "أزرق أخضر",
              "تحويل وتراجع لحظيان",
            ],
            cellsEn: [
              "Full testing before any user",
              "Blue-green",
              "Instant switch and rollback",
            ],
          },
          {
            cellsAr: [
              "خدمة داخلية قليلة الخطر",
              "مباشر ببوابات عادية",
              "بساطة تبررها المخاطرة",
            ],
            cellsEn: [
              "Low-risk internal service",
              "Direct with normal gates",
              "Simplicity justified by risk",
            ],
          },
          {
            cellsAr: [
              "ترحيل بيانات لا يعكس بسهولة",
              "كناري حذر بخطة بيانات",
              "نسختان تتعايشان بتوافق",
            ],
            cellsEn: [
              "Hard-to-reverse data migration",
              "Careful canary with data plan",
              "Two versions coexisting compatibly",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كناري بلا تحليل آلي",
          en: "Mistake: canary without automated analysis",
        },
        body: {
          ar: "نسب بلا حكم مقاييس نشر بطيء لا أمان؛ التحليل قلب الكناري.",
          en: "Percentages without metric judgment are slow deployment, not safety; analysis is canary's heart.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عتبات من أمنيات لا خط أساس",
          en: "Mistake: thresholds from wishes, not baseline",
        },
        body: {
          ar: "عتبة لا تعرف طبيعي خدمتك إما تمرر عيبًا أو توقف بريئًا.",
          en: "A threshold ignorant of your service's normal either passes flaws or halts innocents.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسختان ببيانات غير متوافقة",
          en: "Mistake: two versions with incompatible data",
        },
        body: {
          ar: "كناري يكتب صيغة لا يقرأها المستقر يكسر التراجع؛ توافق بيانات أولًا.",
          en: "A canary writing a format stable cannot read breaks rollback; data compatibility first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطوات كناري لخدمة بحث",
          en: "Exercise: canary steps for search",
        },
        prompt: {
          ar: "اكتب استراتيجية كناري Rollout لخدمة search: أوزان 10 و50 ثم الكل، وقفات 15 دقيقة، وصورة search:3.2.0 وثلاث نسخ.",
          en: "Write a canary Rollout strategy for search: weights 10 and 50 then all, 15-minute pauses, image search:3.2.0, three replicas.",
        },
        requirements: {
          ar: ["خطوات ووقفات واضحة", "صورة مثبتة ونسخ محددة"],
          en: ["Clear steps and pauses", "Pinned image and replica count"],
        },
        hint: {
          ar: "انسخ بنية مثال الدرس وعدّل الأرقام.",
          en: "Copy the lesson structure and change numbers.",
        },
        solution: {
          language: "yaml",
          code: "apiVersion: argoproj.io/v1alpha1\nkind: Rollout\nmetadata: {name: search, namespace: production}\nspec:\n  replicas: 3\n  selector: {matchLabels: {app: search}}\n  template:\n    metadata: {labels: {app: search}}\n    spec:\n      containers:\n        - name: search\n          image: registry.example.io/search:3.2.0\n          ports: [{containerPort: 8080}]\n  strategy:\n    canary:\n      steps:\n        - setWeight: 10\n        - pause: {duration: 15m}\n        - setWeight: 50\n        - pause: {duration: 15m}",
          explanation: {
            ar: "كناري بحث بخطوتين ووقفتي قياس.",
            en: "A search canary with two steps and two measurement pauses.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم عتبة عادلة",
          en: "Exercise: design a fair threshold",
        },
        prompt: {
          ar: "مستقر أخطاؤه 0.4% عادة، وكناري أخطاؤه 0.9%. عتبة مطلقة 1% تمرره ونسبية ضعف المستقر توقفه. قرر حكمًا مبررًا واذكر عامل حركة يغير قرارك.",
          en: "Stable normally errors 0.4%, canary errors 0.9%. An absolute 1% threshold passes it; a relative double-stable threshold halts it. Decide with justification and name a traffic factor changing your decision.",
        },
        requirements: {
          ar: ["حكم مبرر برقمين", "عامل حركة مذكور"],
          en: ["Verdict justified by both numbers", "Traffic factor named"],
        },
        hint: {
          ar: "قارن بالمستقر لا برقم مطلق وحده.",
          en: "Compare with stable, not absolute alone.",
        },
        solution: {
          language: "text",
          code: "الحكم: إيقاف وتحقيق؛ الكناري أكثر من ضعف المستقر\nعامل يغير القرار: حركة كناري ضئيلة تجعل النسبة ضجيجًا إحصائيًا",
          explanation: {
            ar: "حكم نسبي حذر مع وعي بحجم عينة الحركة.",
            en: "Cautious relative judgment aware of traffic sample size.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تسليم تدريجي مراحل صغيرة قابلة للقياس والتراجع.",
      "كناري نسب حركة وتحليل آلي بين الخطوات.",
      "أزرق أخضر اختبار كامل وتراجع لحظي بكلفة موارد.",
      "Argo Rollouts يدير الطريق لإصدار Git المرغوب.",
      "عتبات من خط أساس حقيقي ومقارنة بالمستقر.",
    ],
    takeawaysEn: [
      "Progressive delivery is small measurable, reversible stages.",
      "Canary is traffic shares with automated analysis between steps.",
      "Blue-green is full testing and instant rollback at resource cost.",
      "Argo Rollouts manages the road to Git's desired version.",
      "Thresholds from a real baseline, compared with stable.",
    ],
    glossary: [
      {
        term: "التسليم التدريجي (Progressive Delivery)",
        definition: {
          ar: "نشر بمراحل صغيرة قابلة للقياس والتراجع.",
          en: "Releasing in small measurable, reversible stages.",
        },
      },
      {
        term: "الكناري (Canary)",
        definition: {
          ar: "عرض إصدار جديد لنسبة حركة صغيرة أولًا.",
          en: "Exposing a new version to a small traffic share first.",
        },
      },
      {
        term: "الأزرق والأخضر (Blue-Green)",
        definition: {
          ar: "نسختان كاملتان وتحويل حركة لحظي بينهما.",
          en: "Two complete versions with instant traffic switching.",
        },
      },
      {
        term: "التحليل الآلي (Automated Analysis)",
        definition: {
          ar: "حكم مقاييس يوقف أو يكمل النشر دون بشر.",
          en: "Metric judgment halting or continuing deployment without humans.",
        },
      },
      {
        term: "العتبة (Threshold)",
        definition: {
          ar: "حد رقمي يفصل نجاح خطوة عن فشلها.",
          en: "A numeric limit separating a step's success from failure.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# خطوات كناري ونسب حركة\nfor weight in [5, 25, 50, 100]:\n    print(f"canary weight={weight}%")',
    quiz: [
      {
        questionAr: "كناري بنسب متزايدة بلا تحليل مقاييس. وصف أدق؟",
        questionEn:
          "Canary with growing percentages but no metric analysis. Most accurate description?",
        optionsAr: [
          "تسليم تدريجي كامل الأمان والقياس والتراجع الآلي",
          "أزرق أخضر متنكر في صورة نسب حركة متزايدة",
          "GitOps بلا مصدر حقيقة ولا سجل تدقيق كامل",
          "نشر بطيء فقط؛ التحليل قلب أمان الكناري الحقيقي",
        ],
        optionsEn: [
          "Complete progressive delivery with safety, measurement, auto-rollback",
          "Blue-green disguised as growing traffic percentages",
          "GitOps with no source of truth or complete audit record",
          "Only slow deployment; analysis is canary safety's heart",
        ],
        answer: 3,
        explanationAr: "النسب بلا حكم لا تحمي.",
        explanationEn: "Percentages without judgment do not protect.",
      },
      {
        questionAr: "متى يفضل أزرق أخضر على كناري؟",
        questionEn: "When is blue-green preferred over canary?",
        optionsAr: [
          "اختبار كامل قبل أي مستخدم وتراجع لحظي مطلوب",
          "حين تريد قياسًا دقيقًا بحركة حقيقية صغيرة أولًا",
          "حين الموارد شحيحة جدًا ولا تحتمل نسختين معًا",
          "خدمة داخلية قليلة الخطر والحركة والمستخدمين",
        ],
        optionsEn: [
          "Full testing before any user and instant rollback required",
          "When you want precise measurement with small real traffic first",
          "When resources are very scarce and cannot bear two versions",
          "A low-risk internal service with little traffic and users",
        ],
        answer: 0,
        explanationAr: "اختبار كامل وتراجع لحظي ميدانه.",
        explanationEn: "Full testing and instant rollback are its field.",
      },
      {
        questionAr: "كناري أخطاؤه ضعف المستقر لكن تحت عتبة مطلقة. حكم حذر؟",
        questionEn:
          "Canary errors double stable but under an absolute threshold. Cautious verdict?",
        optionsAr: [
          "تمرير فوري لأن الرقم المطلق وحده يكفي دائمًا",
          "إيقاف وتحقيق؛ المقارنة بالمستقر أعدل من مطلق وحده",
          "حذف مقاييس المستقر حتى لا تقارن بها لاحقًا",
          "رفع العتبة المطلقة حتى يمر كل إصدار مستقبلًا",
        ],
        optionsEn: [
          "Pass immediately because the absolute number alone always suffices in all cases without any exception",
          "Halt and investigate; comparison with stable is fairer than absolute",
          "Delete stable metrics so no later comparison happens",
          "Raise the absolute threshold so every future release passes",
        ],
        answer: 1,
        explanationAr: "النسبي يكشف تدهورًا يخفيه المطلق.",
        explanationEn: "Relative reveals degradation absolute hides.",
      },
      {
        questionAr: "كناري يكتب بيانات بصيغة لا يقرأها المستقر. الخطر؟",
        questionEn:
          "A canary writes data in a format stable cannot read. The danger?",
        optionsAr: [
          "ألوان لوحة المراقبة تختلف بين النسختين فقط",
          "سرعة النشر تزداد أكثر من اللازم على المستخدمين",
          "التراجع ينكسر لأن المستقر لا يفهم بيانات الكناري",
          "اسم الإصدار يصبح طويلًا صعب الحفظ على الفريق",
        ],
        optionsEn: [
          "Monitoring dashboard colors differ between the two versions only",
          "Deployment speed increases more than users can bear",
          "Rollback breaks because stable cannot understand canary data",
          "Version name becomes long and hard for team to memorize",
        ],
        answer: 2,
        explanationAr: "توافق البيانات شرط تراجع.",
        explanationEn: "Data compatibility is a rollback condition.",
      },
    ],
  },
  {
    slug: "platform-observability-slos",
    titleAr: "قابلية ملاحظة المنصة نفسها (Platform Observability)",
    titleEn: "Observability of the Platform Itself",
    summaryAr:
      "المنصة منتج يحتاج ملاحظة: مؤشرات مستوى خدمة (SLI) للمنصة — نجاح مزامنة GitOps وزمن توفيق وقبول سياسات — أهداف (SLO) وميزانية خطأ، لوحات صحة منصة وتنبيهات على تجربة المطور لا على حرارة خوادم فقط.",
    summaryEn:
      "The platform is a product needing observability: platform service-level indicators — GitOps sync success, provisioning time, policy admission — objectives and error budget, platform health dashboards, and alerts on developer experience, not just server heat.",
    duration: "80 دقيقة",
    source: "https://sre.google/sre-book/service-level-objectives/",
    prerequisitesAr: [
      "GitOps وكناري وتحليل مقاييس.",
      "مقياس وتنبيه كمفاهيم عامة.",
    ],
    prerequisitesEn: [
      "GitOps, canary, and metric analysis.",
      "Metric and alert as general concepts.",
    ],
    objectivesAr: [
      "تعريف SLI وSLO وميزانية خطأ بلغة بسيطة.",
      "اختيار مؤشرات منصة تقيس تجربة المطور.",
      "بناء لوحة صحة منصة وتنبيهات قابلة للتصرف.",
      "استخدام ميزانية خطأ لقرار سرعة مقابل موثوقية.",
    ],
    objectivesEn: [
      "Define SLI, SLO, and error budget in plain language.",
      "Choose platform indicators measuring developer experience.",
      "Build a platform health dashboard and actionable alerts.",
      "Use error budget for speed-versus-reliability decisions.",
    ],
    explanationAr: [
      "مفارقة شائعة: منصة تراقب كل خدمات الشركة ولا أحد يراقب المنصة نفسها، فيتعطل النشر للجميع ويكتشف فريق المنصة من شكاوى المطورين. المنصة منتج له مستخدمون، فله مؤشرات مستوى خدمة (Service Level Indicators, SLI): نسبة قياس لنجاح تجربة، مثل نسبة مزامنات GitOps الناجحة، وزمن توفيق قاعدة بيانات، ونسبة قبول سياسات بلا خطأ أداة. وهدف مستوى خدمة (Service Level Objective, SLO) عتبة وعد: 99.5% مزامنات ناجحة شهريًا.",
      "ميزانية الخطأ (Error Budget) هي المسموح من الفشل قبل كسر الهدف: 0.5% من الشهر. إن بقيت ميزانية، انشر تغييرات منصة جريئة؛ إن استنفدت، جمد الميزات وأصلح الموثوقية. هكذا يتحول صراع سرعة مقابل استقرار من رأي إلى رقم متفق عليه مسبقًا، وهو درس SRE الأثمن الذي تستعيره هندسة المنصات.",
      "لوحة صحة منصة جيدة تبدأ بتجربة المطور: زمن من دمج Git حتى نشر سليم، نجاح إنشاء خدمة من قالب، زمن توفيق بنية، أخطاء قبول سياسات. تحتها أسباب تقنية: صحة Argo CD وFlux وCrossplane وcert-manager. تنبيه قابل للتصرف يقول ماذا تأثر ومن يتصرف ورابط وثائق تشغيل؛ تنبيه حرارة معالج وحده ضجيج يتعلم الفريق تجاهله.",
      "في مثال مزامنة GitOps ناجحة مؤشر تجربة مطور اسأل ثلاثة أسئلة قبل أي قرار: من المستفيد، وما نسبة مزامنات GitOps الناجحة الذي سيتحرك، وما أسوأ فشل محتمل مثل منصة معطلة يكتشفها الفريق من شكاوى المطورين؟ إن لم تستطع الإجابة بأرقام وأسماء، فالقرار رأي لم ينضج بعد. جرّب تغيير هدف نجاح المزامنة الشهري في بيئة آمنة أولًا، وقارن النتيجة بخط أساس موثق، ووثق ما تعلمته حيث يجده زميلك القادم لا في ذاكرتك وحدها.",
    ],
    explanationEn: [
      "A common paradox: a platform monitors every company service while nobody monitors the platform itself, so deployment breaks for everyone and the platform team learns from developer complaints. The platform is a product with users, so it has service level indicators (SLIs): measured ratios of experience success, like successful GitOps sync share, database provisioning time, and policy admission without tool error. A service level objective (SLO) is a promised threshold: 99.5% successful syncs monthly.",
      "The error budget is the allowed failure before breaking the objective: 0.5% of the month. If budget remains, ship bold platform changes; if exhausted, freeze features and fix reliability. Speed-versus-stability conflict thus becomes a pre-agreed number, not opinion — SRE's most valuable lesson that platform engineering borrows.",
      "A good platform health dashboard starts with developer experience: time from Git merge to healthy deployment, template service-creation success, infrastructure provisioning time, policy admission errors. Beneath it technical causes: Argo CD, Flux, Crossplane, and cert-manager health. An actionable alert says what is affected, who acts, and links a runbook; a lone CPU-heat alert is noise the team learns to ignore.",
      "In the example of successful GitOps sync as a developer-experience indicator, ask three questions before any decision: who benefits, which successful GitOps sync ratio will move, and what is the worst plausible failure such as a broken platform discovered through developer complaints? If you cannot answer with numbers and names, the decision is an unripe opinion. Try changing the monthly sync success objective in a safe environment first, compare with a documented baseline, and record what you learned where your next colleague finds it, not only in your memory.",
    ],
    sections: [
      {
        title: {
          ar: "مؤشرات منصة موثقة كبيانات",
          en: "Platform indicators documented as data",
        },
        paragraphs: {
          ar: [
            "الوصف التالي يوثق مؤشرات منصة وأهدافها ومالكها كبيانات تراجع وتحدث، لا كلوحة رسوم منسية. لاحظ أن كل مؤشر تجربة مطور: مزامنة وتوفيق وإنشاء خدمة، لا حرارة خوادم. الأهداف واقعية قابلة للقياس من أدواتك الحالية؛ هدف لا تستطيع قياسه وعد كاذب.",
            "ابدأ بثلاثة مؤشرات فقط تقيسها فعلًا أسبوعيًا، وأضف حين تنضج. لوحة بعشرين رسمًا لا ينظر إليها أحد أسوأ من ثلاثة أرقام تحكم قرارات حقيقية كتجميد تغييرات عند استنفاد ميزانية.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — هدف نجاح المزامنة الشهري — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "The descriptor below documents platform indicators, objectives, and owner as reviewable, updatable data, not a forgotten chart board. Notice every indicator is developer experience: sync, provisioning, service creation — not server heat. Objectives are realistic and measurable from your current tools; an objective you cannot measure is a false promise.",
            "Start with only three indicators you actually measure weekly, and add as you mature. A board of twenty charts nobody looks at is worse than three numbers governing real decisions like freezing changes when budget is exhausted.",
            "Try it yourself now: change one value in the example above — the monthly sync success objective — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# مؤشرات مستوى خدمة المنصة وأهدافها\nplatform_slos:\n  owner: platform-team\n  window: 30d\n  indicators:\n    - name: gitops_sync_success\n      sli: نسبة مزامنات ناجحة من كل المحاولات\n      slo_pct: 99.5\n    - name: db_provision_p95_minutes\n      sli: زمن توفيق قاعدة بيانات عند الشريحة 95\n      slo_max: 15\n    - name: template_create_success\n      sli: نسبة إنشاء خدمة من قالب بلا تدخل بشري\n      slo_pct: 98.0",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "slos=3 sync=99.5% provision_p95<=15m (تحقق YAML محلي؛ قياس موثق كهدف)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "ثلاثة مؤشرات تحكم قرارات",
            en: "Three indicators governing decisions",
          },
          body: {
            ar: "لوحة عشرين رسمًا مهملة أسوأ من ثلاثة أرقام حية.",
            en: "A board of twenty neglected charts is worse than three living numbers.",
          },
        },
      },
      {
        title: {
          ar: "ميزانية خطأ تحكم قرار سرعة",
          en: "Error budget governing a speed decision",
        },
        paragraphs: {
          ar: [
            "هدف 99.5% شهريًا يعني ميزانية خطأ 0.5%، أي نحو 3.6 ساعة تعطل مزامنة في شهر. استهلكت الميزانية كلها في أسبوعين؟ جمد تغييرات منصة غير ضرورية وركز موثوقية حتى يتجدد الشهر. بقيت 80%؟ انشر تحسينًا جريئًا بثقة محسوبة. الرقم ينهي جدلًا عاطفيًا متكررًا.",
            "المحاكاة التالية تحسب ميزانية متبقية من نجاحات ومحاولات وتطبع حكم نشر أو تجميد. غيّر الأرقام ولاحظ نقطة الانقلاب؛ هكذا تتفق الفرق على قاعدة قبل الأزمة لا أثناءها.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — هدف نجاح المزامنة الشهري — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "A 99.5% monthly objective means a 0.5% error budget, about 3.6 hours of sync downtime in a month. Consumed it all in two weeks? Freeze non-essential platform changes and focus on reliability until the month renews. Eighty percent remains? Ship a bold improvement with calculated confidence. The number ends a recurring emotional argument.",
            "The simulation below computes remaining budget from successes and attempts and prints a ship-or-freeze verdict. Change numbers and watch the flip point; that is how teams agree on a rule before a crisis, not during it.",
            "Try it yourself now: change one value in the example above — the monthly sync success objective — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ميزانية خطأ مزامنة GitOps\nattempts, successes, slo = 10000, 9940, 99.5\nallowed_failures = attempts * (100 - slo) / 100\nactual_failures = attempts - successes\nremaining = allowed_failures - actual_failures\nprint(f"allowed={allowed_failures:.0f} actual={actual_failures} remaining={remaining:.0f}")\nprint("verdict=freeze" if remaining < 0 else "verdict=ship")',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput: "allowed=50 actual=60 remaining=-10\nverdict=freeze",
        },
        callout: {
          kind: "note",
          title: {
            ar: "اتفق على القاعدة قبل الأزمة",
            en: "Agree on the rule before the crisis",
          },
          body: {
            ar: "ميزانية مستنفدة تجمد الميزات بقاعدة متفق عليها لا بمزاج.",
            en: "Exhausted budget freezes features by agreed rule, not by mood.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: مؤشرات منصة ذات معنى",
          en: "Decision table: meaningful platform indicators",
        },
        headers: {
          ar: ["تجربة مطور", "مؤشر SLI", "هدف نموذجي"],
          en: ["Developer experience", "SLI", "Typical objective"],
        },
        rows: [
          {
            cellsAr: [
              "نشر من Git",
              "نجاح مزامنة وزمن حتى سليم",
              "99.5% ودقائق قليلة",
            ],
            cellsEn: [
              "Deploy from Git",
              "Sync success and time to healthy",
              "99.5% and few minutes",
            ],
          },
          {
            cellsAr: ["طلب بنية", "زمن توفيق عند p95", "أقل من 15 دقيقة"],
            cellsEn: [
              "Request infrastructure",
              "Provisioning time at p95",
              "Under 15 minutes",
            ],
          },
          {
            cellsAr: ["إنشاء خدمة", "نجاح قالب بلا تدخل بشري", "98% فأكثر"],
            cellsEn: [
              "Create a service",
              "Template success without human help",
              "98% or more",
            ],
          },
          {
            cellsAr: [
              "ضوابط سياسات",
              "أخطاء أداة قبول لا رفض صحيح",
              "قريب من الصفر",
            ],
            cellsEn: [
              "Policy guardrails",
              "Admission tool errors, not correct denials",
              "Near zero",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراقبة خوادم لا تجربة",
          en: "Mistake: monitoring servers, not experience",
        },
        body: {
          ar: "معالج هادئ ونشر معطل لكل الفرق؛ ابدأ بمؤشر تجربة مطور.",
          en: "Calm CPU and broken deployment for all teams; start with developer-experience indicators.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: هدف لا يقاس",
          en: "Mistake: an unmeasurable objective",
        },
        body: {
          ar: "وعد بلا قياس مسرحية؛ اختر مؤشرًا من أدواتك الحالية فعلًا.",
          en: "A promise without measurement is theater; choose an indicator from your actual current tools.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيه بلا تصرف ووثائق",
          en: "Mistake: alert without action and runbook",
        },
        body: {
          ar: "تنبيه لا يقول من يفعل ماذا ضجيج يتعلم الفريق تجاهله.",
          en: "An alert not saying who does what is noise the team learns to ignore.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب ميزانية خطأ",
          en: "Exercise: compute an error budget",
        },
        prompt: {
          ar: "هدف نجاح إنشاء خدمة 98% شهريًا، محاولات 500 ونجاحات 485. احسب فشلًا مسموحًا وفعليًا ومتبقيًا وحكم نشر أو تجميد.",
          en: "Service-creation success objective 98% monthly, 500 attempts, 485 successes. Compute allowed, actual, and remaining failures and a ship-or-freeze verdict.",
        },
        requirements: {
          ar: ["أرقام صحيحة", "حكم متسق مع المتبقي"],
          en: ["Correct numbers", "Verdict consistent with remaining"],
        },
        hint: {
          ar: "المسموح نسبة الهدف من المحاولات.",
          en: "Allowed is the objective ratio of attempts.",
        },
        solution: {
          language: "python",
          code: '# ميزانية خطأ إنشاء خدمة\nallowed = 500 * 0.02\nactual = 500 - 485\nprint(f"allowed={allowed:.0f} actual={actual} remaining={allowed-actual:.0f}")',
          explanation: {
            ar: "مسموح 10 وفعلي 15 ومتبقي سالب: تجميد وإصلاح موثوقية.",
            en: "Allowed 10, actual 15, remaining negative: freeze and fix reliability.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تنبيه قابل للتصرف",
          en: "Exercise: an actionable alert",
        },
        prompt: {
          ar: "اكتب تنبيه تعطل مزامنة GitOps: أثر على المطورين، مؤشر ورقم، من يتصرف، ورابط وثائق تشغيل وخطوة أولى.",
          en: "Write a GitOps sync outage alert: developer impact, indicator and number, who acts, runbook link, and first step.",
        },
        requirements: {
          ar: ["أثر ورقم ومالك تصرف", "رابط وثائق وخطوة أولى"],
          en: ["Impact, number, acting owner", "Runbook link and first step"],
        },
        hint: {
          ar: "تنبيه يجيب: ماذا ومن وأين أبدأ.",
          en: "An alert answers: what, who, where do I start.",
        },
        solution: {
          language: "text",
          code: "تنبيه: مزامنة GitOps ناجحة 92% آخر ساعة (هدف 99.5%)\nالأثر: نشرات الفرق تتأخر؛ المتصرف: مناوب المنصة\nوثائق: https://docs.example.io/runbooks/gitops-sync\nخطوة أولى: فحص صحة Argo CD واتصال مستودع Git",
          explanation: {
            ar: "تنبيه كامل الأثر والرقم والتصرف والوثائق.",
            en: "An alert complete with impact, number, action, and runbook.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المنصة منتج يراقب بمؤشرات تجربة مطور.",
      "SLI قياس وSLO وعد وميزانية خطأ مسموح فشل.",
      "ميزانية مستنفدة تجمد ميزات بقاعدة متفق عليها.",
      "لوحة صحة تبدأ بتجربة وتنزل لأسباب تقنية.",
      "تنبيه قابل للتصرف أثر ورقم ومالك ووثائق.",
    ],
    takeawaysEn: [
      "The platform is a product monitored by developer-experience indicators.",
      "SLI is measurement, SLO is promise, error budget is allowed failure.",
      "Exhausted budget freezes features by pre-agreed rule.",
      "A health dashboard starts with experience and drills to technical causes.",
      "An actionable alert has impact, number, owner, and runbook.",
    ],
    glossary: [
      {
        term: "مؤشر مستوى الخدمة (SLI)",
        definition: {
          ar: "قياس نسبة نجاح تجربة مستخدم محددة.",
          en: "A measured success ratio of a specific user experience.",
        },
      },
      {
        term: "هدف مستوى الخدمة (SLO)",
        definition: {
          ar: "عتبة وعد لمؤشر خلال نافذة زمنية.",
          en: "A promised threshold for an indicator over a time window.",
        },
      },
      {
        term: "ميزانية الخطأ (Error Budget)",
        definition: {
          ar: "فشل مسموح قبل كسر هدف مستوى الخدمة.",
          en: "Allowed failure before breaking the service level objective.",
        },
      },
      {
        term: "وثائق التشغيل (Runbook)",
        definition: {
          ar: "خطوات معالجة حادثة مجربة مسبقًا.",
          en: "Pre-rehearsed steps for handling an incident.",
        },
      },
      {
        term: "الشريحة 95 (p95)",
        definition: {
          ar: "قيمة لا يتجاوزها 95% من القياسات.",
          en: "A value 95% of measurements do not exceed.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# نجاح مزامنة GitOps أسبوعي\nattempts, successes = 2000, 1992\nprint(f"sync_success={successes/attempts:.1%}")',
    quiz: [
      {
        questionAr: "هدف مزامنة 99.5% واستهلكت ميزانية الخطأ كلها. قرار؟",
        questionEn:
          "Sync objective 99.5% and the error budget is fully consumed. Decision?",
        optionsAr: [
          "تجميد تغييرات غير ضرورية وتركيز على الموثوقية",
          "نشر ميزات منصة جريئة أكثر لتعويض الوقت الضائع",
          "حذف الهدف حتى تتحسن الأرقام من تلقاء نفسها",
          "إخفاء المؤشر عن المطورين حتى نهاية الشهر الحالي",
        ],
        optionsEn: [
          "Freeze non-essential changes and focus on reliability",
          "Ship bolder platform features to compensate for lost time",
          "Delete the objective until numbers improve by themselves",
          "Hide the indicator from developers until month's end",
        ],
        answer: 0,
        explanationAr: "الميزانية المستنفدة تجمد بقاعدة متفق عليها.",
        explanationEn: "Exhausted budget freezes by agreed rule.",
      },
      {
        questionAr: "أي مؤشر منصة يقيس تجربة مطور فعلًا؟",
        questionEn:
          "Which platform indicator truly measures developer experience?",
        optionsAr: [
          "حرارة معالج خادم المنصة في غرفة الخوادم الباردة",
          "زمن من دمج Git حتى نشر سليم لكل الفرق",
          "عدد ملفات YAML في مستودع GitOps الكلي مجمعة",
          "لون لوحة صحة المنصة وشكل رسومها البيانية",
        ],
        optionsEn: [
          "Platform server CPU heat in the cold server room in all cases without any exception",
          "Time from Git merge to healthy deployment for all teams",
          "Number of YAML files in the total GitOps repository",
          "Platform health board color and shape of its charts",
        ],
        answer: 1,
        explanationAr: "التجربة زمن ونجاح لا حرارة.",
        explanationEn: "Experience is time and success, not heat.",
      },
      {
        questionAr: "تنبيه قابل للتصرف يحتوي؟",
        questionEn: "An actionable alert contains?",
        optionsAr: [
          "رمزًا غامضًا فقط يفهمه كاتبه وحده في الفريق",
          "اسم كل مطور تأثر نشره بقائمة طويلة مفصلة",
          "أثرًا ورقم مؤشر ومالك تصرف ورابط وثائق تشغيل",
          "تهديدًا بإغلاق المنصة إن لم يتصرف أحد فورًا",
        ],
        optionsEn: [
          "A cryptic code only its author in the team understands",
          "Names of every affected developer in a long detailed list",
          "Impact, indicator number, acting owner, and runbook link",
          "A threat to shut the platform if nobody acts immediately",
        ],
        answer: 2,
        explanationAr: "ماذا ومن وأين أبدأ.",
        explanationEn: "What, who, where do I start.",
      },
      {
        questionAr: "هدف منصة لا تستطيع قياسه بأدواتك. حكمه؟",
        questionEn:
          "A platform objective you cannot measure with your tools. Verdict?",
        optionsAr: [
          "وعد طموح يكفي إعلانه دون أي قياس فعلي لاحق",
          "دليل نضج لأن الأهداف الصعبة لا تقاس أبدًا",
          "مشكلة ألوان لوحة فقط لا علاقة لها بالوعد",
          "مسرحية؛ اختر مؤشرًا يقاس فعلًا من أدواتك",
        ],
        optionsEn: [
          "An ambitious promise suffices announced with no actual measurement",
          "Proof of maturity because hard objectives are never measured",
          "Only a board-color problem unrelated to the promise",
          "Theater; choose an indicator actually measured from your tools",
        ],
        answer: 3,
        explanationAr: "لا قياس لا هدف.",
        explanationEn: "No measurement, no objective.",
      },
    ],
  },
  {
    slug: "multi-tenancy-cost-management",
    titleAr: "تعدد المستأجرين وإدارة الكلفة (Multi-Tenancy & Cost)",
    titleEn: "Multi-Tenancy and Cost Management",
    summaryAr:
      "عنقود واحد فرق كثيرة: عزل مساحات أسماء وحصص موارد (Resource Quotas) وسياسات شبكة (Network Policies) وصلاحيات RBAC، إظهار كلفة لكل فريق (Showback) وميزانيات وتنبيهات، ومتى تعزل بعنقود منفصل فعلًا.",
    summaryEn:
      "One cluster, many teams: namespace isolation, resource quotas, network policies, and RBAC permissions, per-team cost showback with budgets and alerts, and when to truly isolate with a separate cluster.",
    duration: "85 دقيقة",
    source: "https://kubernetes.io/docs/concepts/policy/resource-quotas/",
    prerequisitesAr: [
      "مساحات أسماء وسياسات ضوابط ووسوم مالك.",
      "كلفة سحابة وموارد كفاهيم عامة.",
    ],
    prerequisitesEn: [
      "Namespaces, guardrail policies, and owner tags.",
      "Cloud cost and resources as general concepts.",
    ],
    objectivesAr: [
      "شرح تعدد مستأجرين وعزل لين وصلب.",
      "كتابة حصة موارد وسياسة شبكة لمساحة فريق.",
      "تصميم إظهار كلفة وميزانية فريق بتنبيهات.",
      "الحكم متى يكفي عزل لين ومتى يلزم عنقود منفصل.",
    ],
    objectivesEn: [
      "Explain multi-tenancy and soft versus hard isolation.",
      "Write a resource quota and network policy for a team namespace.",
      "Design per-team cost showback and budgets with alerts.",
      "Judge when soft isolation suffices and when a separate cluster is required.",
    ],
    explanationAr: [
      "تعدد المستأجرين (Multi-Tenancy) مشاركة بنية واحدة بين فرق أو عملاء متعددين بعزل يحمي كلًا من أخطاء وفضول الآخرين. في Kubernetes مساحة الأسماء (Namespace) لكل فريق بداية العزل اللين (Soft Isolation): حصص موارد (Resource Quotas) تسقف معالجًا وذاكرة وعدد موارد، وسياسات شبكة (Network Policies) تمنع اتصالًا غير مصرح بين الفرق، وصلاحيات RBAC تحدد من يفعل ماذا أين. فريق يستهلك كل الموارد أو يعبث بخدمة جاره يصبح مستحيلًا تقريبًا.",
      "العزل الصلب (Hard Isolation) عنقود منفصل أو حساب سحابة منفصل لكل مستأجر حساس: بيانات منظمة بامتثال صارم، عميل يطالب بعزل تعاقدي، أو خطر أمني لا يحتمل جيرانًا. ثمنه كلفة وتشغيل مضاعفان. القاعدة: ابدأ لينًا بضوابط قوية لفرق داخلية موثوقة نسبيًا، واصعد لصلب حين يفرضه امتثال أو عقد أو خطر مثبت، لا خوفًا عامًا يضاعف فاتورتك.",
      "الكلفة وجه العزل الآخر: موارد مشتركة بلا إظهار كلفة (Showback) لكل فريق تعني لا أحد يشعر بفاتورته فيتضخم الاستهلاك. وسوم مالك وخدمة إلزامية بسياسة، وتقارير كلفة شهرية لكل فريق، وميزانيات بتنبيه عند 80% و100%، وربما تحميل فعلي (Chargeback) في شركات ناضجة. الشفافية وحدها تخفض هدرًا كثيرًا قبل أي عقوبة؛ فرق ترى فاتورتها تطفئ بيئات منسية بنفسها.",
      "الخلاصة العملية من مساحة أسماء فريق مدفوعات بحصة وسياسة شبكة أن حصة معالج مساحة الفريق ليس تفصيلًا تقنيًا بل قرار منتج وتشغيل معًا: يؤثر في كلفة شهرية لكل فريق وخدمة وفي ثقة الفرق وفي كلفة الحوادث. احذر فريق يستهلك كل موارد عنقود مشترك فيخنق جيرانه بتصميم يجعله مرئيًا بقياس أو ممنوعًا بضابط أو قابلًا للتراجع بخطوة موثقة، وراجع قرارك دوريًا لأن حجم الفرق والحركة والمخاطر يتغير فتتغير الإجابة الصحيحة معه. بلا مراجعة دورية يتحول قرار صائب اليوم إلى عادة ضارة غدًا.",
    ],
    explanationEn: [
      "Multi-tenancy is sharing one infrastructure among multiple teams or customers with isolation protecting each from others' mistakes and curiosity. In Kubernetes a namespace per team starts soft isolation: resource quotas cap CPU, memory, and resource counts, network policies prevent unauthorized cross-team communication, and RBAC permissions define who does what where. A team consuming all resources or tampering with a neighbor's service becomes nearly impossible.",
      "Hard isolation is a separate cluster or cloud account per sensitive tenant: strictly regulated data, a customer demanding contractual isolation, or security risk tolerating no neighbors. Its price is multiplied cost and operations. The rule: start soft with strong guardrails for relatively trusted internal teams, and climb to hard when compliance, contract, or proven risk demands it, not general fear multiplying your bill.",
      "Cost is isolation's other face: shared resources without per-team cost showback mean nobody feels their bill, so consumption bloats. Mandatory owner and service tags by policy, monthly per-team cost reports, budgets alerting at 80% and 100%, and perhaps actual chargeback in mature companies. Transparency alone cuts much waste before any penalty; teams seeing their bill switch off forgotten environments themselves.",
      "The practical summary from a payments team namespace with quota and network policy is that the team namespace CPU quota is not a technical detail but a product and operations decision together: it affects monthly cost per team and service, team trust, and incident cost. Guard against a team consuming all shared cluster resources and choking neighbors with a design making it visible by measurement, prevented by a guardrail, or reversible by a documented step, and review your decision periodically because team size, traffic, and risk change, and the right answer changes with them. Without periodic review, today's correct decision becomes tomorrow's harmful habit.",
    ],
    sections: [
      {
        title: {
          ar: "حصة موارد وسياسة شبكة لمساحة فريق",
          en: "Resource quota and network policy for a team namespace",
        },
        paragraphs: {
          ar: [
            "حصة الموارد التالية تسقف مساحة مدفوعات: معالج وذاكرة وعدد Pods. طلب يتجاوز الحصة يرفض برسالة واضحة بدل أن يخنق جيرانًا صامتًا. الحصص قرار عدالة وكلفة معًا: فريق يحتاج أكثر يطلب رفعًا مبررًا بميزانية، لا يسرق من صمت الجيران.",
            "سياسة الشبكة تمنع افتراضيًا ثم تسمح صراحة: خدمة مدفوعات تقبل من بوابة واجهات فقط وتتصل بقاعدة بياناتها فقط. الافتراض المنع (Default Deny) أصل أمن شبكي؛ سماح واسع افتراضيًا باب مفتوح ينسى إغلاقه.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — حصة معالج مساحة الفريق — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "The resource quota below caps the payments namespace: CPU, memory, and Pod count. A request exceeding quota is denied with a clear message instead of silently choking neighbors. Quotas are fairness and cost decisions together: a team needing more requests a justified raise with budget, not stealing from neighbors' silence.",
            "The network policy denies by default then allows explicitly: payments accepts only from the API gateway and connects only to its database. Default deny is the network security foundation; wide default allow is an open door forgotten to close.",
            "Try it yourself now: change one value in the example above — the team namespace CPU quota — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# حصة موارد مساحة فريق مدفوعات\napiVersion: v1\nkind: ResourceQuota\nmetadata:\n  name: team-quota\n  namespace: payments\nspec:\n  hard:\n    requests.cpu: "10"        # سقف معالج مطلوب\n    requests.memory: 20Gi     # سقف ذاكرة مطلوبة\n    pods: "50"                # سقف عدد حاويات تشغيل\n---\n# سياسة شبكة: منع افتراضي وسماح صريح ضيق\napiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: payments-isolation\n  namespace: payments\nspec:\n  podSelector:\n    matchLabels: {app: payments}\n  policyTypes: [Ingress, Egress]\n  ingress:\n    - from:\n        - namespaceSelector:\n            matchLabels: {name: api-gateway}  # بوابة فقط\n  egress:\n    - to:\n        - namespaceSelector:\n            matchLabels: {name: data}         # قاعدة بيانات فقط',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "quota cpu=10 memory=20Gi pods=50 policy=default-deny (تحقق YAML محلي؛ عنقود موثق)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "المنع الافتراضي أصل أمن الشبكة",
            en: "Default deny is network security's foundation",
          },
          body: {
            ar: "اسمح صراحة بالضيق اللازم؛ الواسع الافتراضي باب منسي.",
            en: "Allow explicitly the narrow necessary; wide default is a forgotten door.",
          },
        },
      },
      {
        title: {
          ar: "إظهار كلفة وميزانية فريق",
          en: "Per-team cost showback and budget",
        },
        paragraphs: {
          ar: [
            "تقرير كلفة شهري لكل فريق بوسوم مالك وخدمة وبيئة يكشف بيئات منسية وموارد مبالغًا فيها. ميزانية فريق بتنبيه 80% تحذير و100% تصعيد يمنع مفاجأة آخر الشهر. ابدأ إظهارًا (Showback) بلا تحميل فعلي؛ الشفافية تغير سلوكًا قبل العقوبات، والتحميل المبكر القاسي يعلم إخفاء الاستهلاك لا ترشيده.",
            "المحاكاة التالية تحسب نسبة استهلاك ميزانية فريق وتنبيهها. أرقام بسيطة تراها الفرق شهريًا تصنع قرارات إطفاء وتقليص طوعية لا تصنعها أوامر مركزية.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — حصة معالج مساحة الفريق — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "A monthly per-team cost report by owner, service, and environment tags reveals forgotten environments and oversized resources. A team budget alerting at 80% warning and 100% escalation prevents month-end surprise. Start with showback without actual chargeback; transparency changes behavior before penalties, and harsh early chargeback teaches hiding consumption, not rationalizing it.",
            "The simulation below computes a team's budget consumption ratio and its alert. Simple numbers teams see monthly create voluntary switch-off and shrink decisions central orders never create.",
            "Try it yourself now: change one value in the example above — the team namespace CPU quota — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# استهلاك ميزانية فريق وتنبيه\nbudget, spent = 500, 430\npct = spent / budget * 100\nalert = "warn" if pct >= 80 else "ok"\nprint(f"spent={spent}/{budget} pct={pct:.0f}% alert={alert}")',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput: "spent=430/500 pct=86% alert=warn",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "الشفافية قبل العقوبة",
            en: "Transparency before penalty",
          },
          body: {
            ar: "فرق ترى فاتورتها تطفئ المنسي بنفسها غالبًا.",
            en: "Teams seeing their bill usually switch off the forgotten themselves.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: عزل لين أم صلب؟",
          en: "Decision table: soft or hard isolation?",
        },
        headers: {
          ar: ["الوضع", "العزل", "السبب"],
          en: ["Situation", "Isolation", "Reason"],
        },
        rows: [
          {
            cellsAr: [
              "فرق داخلية موثوقة نسبيًا",
              "لين بمساحات وحصص وسياسات",
              "كفاءة مشاركة بضوابط",
            ],
            cellsEn: [
              "Relatively trusted internal teams",
              "Soft with namespaces, quotas, policies",
              "Sharing efficiency with guardrails",
            ],
          },
          {
            cellsAr: [
              "بيانات امتثال صارم منظم",
              "صلب بعنقود أو حساب منفصل",
              "متطلب قانوني لا ذوق",
            ],
            cellsEn: [
              "Strictly regulated compliance data",
              "Hard with separate cluster or account",
              "Legal requirement, not taste",
            ],
          },
          {
            cellsAr: [
              "عميل تعاقدي يطالب بعزل",
              "صلب موثق تعاقديًا",
              "التزام عقد ومسؤولية",
            ],
            cellsEn: [
              "Contractual customer demanding isolation",
              "Hard, contractually documented",
              "Contract commitment and liability",
            ],
          },
          {
            cellsAr: [
              "خوف عام بلا خطر مثبت",
              "لين قوي ومراقبة",
              "لا تضاعف كلفة بلا دليل",
            ],
            cellsEn: [
              "General fear without proven risk",
              "Strong soft with monitoring",
              "Do not multiply cost without evidence",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مساحات أسماء بلا حصص وسياسات",
          en: "Mistake: namespaces without quotas and policies",
        },
        body: {
          ar: "أسماء منفصلة بلا حدود تجميل لا عزل؛ حصة وشبكة وصلاحيات معًا.",
          en: "Separate names without limits are decoration, not isolation; quota, network, and permissions together.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وسوم كلفة اختيارية",
          en: "Mistake: optional cost tags",
        },
        body: {
          ar: "موارد بلا مالك تتراكم يتيمة؛ وسم إلزامي بسياسة قبول.",
          en: "Ownerless resources accumulate as orphans; mandatory tags by admission policy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عنقود لكل فريق خوفًا",
          en: "Mistake: a cluster per team from fear",
        },
        body: {
          ar: "كلفة وتشغيل مضاعفان بلا امتثال أو عقد يفرضه؛ ابدأ لينًا قويًا.",
          en: "Multiplied cost and operations with no compliance or contract demanding it; start strong-soft.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حصة فريق بحث",
          en: "Exercise: a search team quota",
        },
        prompt: {
          ar: "اكتب ResourceQuota لمساحة search: معالج مطلوب 6، ذاكرة 12Gi، Pods عدد 30. واذكر كيف يطلب الفريق رفعًا مبررًا.",
          en: "Write a ResourceQuota for the search namespace: requested CPU 6, memory 12Gi, 30 Pods. State how the team requests a justified raise.",
        },
        requirements: {
          ar: ["حصة كاملة صالحة", "طريق رفع مبرر بميزانية"],
          en: ["Complete valid quota", "Justified raise path with budget"],
        },
        hint: {
          ar: "انسخ بنية مثال الدرس وغيّر الأرقام.",
          en: "Copy the lesson structure and change numbers.",
        },
        solution: {
          language: "yaml",
          code: 'apiVersion: v1\nkind: ResourceQuota\nmetadata: {name: team-quota, namespace: search}\nspec:\n  hard:\n    requests.cpu: "6"\n    requests.memory: 12Gi\n    pods: "30"\n# رفع الحصة: طلب بميزانية واستخدام فعلي موثق',
          explanation: {
            ar: "حصة عادلة وطريق رفع مبرر لا سرقة صامتة.",
            en: "A fair quota and a justified raise path, not silent stealing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرر عزلًا لثلاث حالات",
          en: "Exercise: decide isolation for three cases",
        },
        prompt: {
          ar: "قرر لينًا أو صلبًا: (1) فرق داخلية منتج واحد، (2) بيانات صحية منظمة بامتثال صارم، (3) عميل مصرفي تعاقدي. علل كلًا بسطر.",
          en: "Decide soft or hard: (1) internal teams, one product; (2) strictly regulated health data; (3) a contractual banking customer. Justify each in one line.",
        },
        requirements: {
          ar: ["ثلاثة قرارات معللة", "لا صلب بلا سبب ملزم"],
          en: [
            "Three justified decisions",
            "No hard isolation without binding cause",
          ],
        },
        hint: {
          ar: "امتثال وعقد يفرضان الصلب.",
          en: "Compliance and contract impose hard isolation.",
        },
        solution: {
          language: "text",
          code: "1 لين قوي: فرق داخلية بضوابط وحصص\n2 صلب: امتثال صحي صارم يفرض فصلًا\n3 صلب: التزام تعاقدي مصرفي موثق",
          explanation: {
            ar: "قرار بسبب ملزم لا بخوف عام.",
            en: "Decisions by binding cause, not general fear.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تعدد مستأجرين عزل يحمي الجيران من أخطاء بعضهم.",
      "لين بمساحات وحصص وسياسات شبكة وصلاحيات.",
      "صلب بعنقود منفصل لامتثال أو عقد أو خطر مثبت.",
      "إظهار كلفة وميزانيات وتنبيهات يرشد الاستهلاك.",
      "وسوم مالك إلزامية تمنع موارد يتيمة.",
    ],
    takeawaysEn: [
      "Multi-tenancy is isolation protecting neighbors from each other's mistakes.",
      "Soft: namespaces, quotas, network policies, permissions.",
      "Hard: separate cluster for compliance, contract, or proven risk.",
      "Cost showback, budgets, and alerts rationalize consumption.",
      "Mandatory owner tags prevent orphan resources.",
    ],
    glossary: [
      {
        term: "تعدد المستأجرين (Multi-Tenancy)",
        definition: {
          ar: "مشاركة بنية واحدة بين فرق أو عملاء بعزل.",
          en: "Sharing one infrastructure among teams or customers with isolation.",
        },
      },
      {
        term: "حصة الموارد (Resource Quota)",
        definition: {
          ar: "سقف موارد مساحة أسماء لا يتجاوز.",
          en: "A namespace resource ceiling that must not be exceeded.",
        },
      },
      {
        term: "سياسة الشبكة (Network Policy)",
        definition: {
          ar: "قواعد اتصال مسموح بين موارد ومساحات.",
          en: "Allowed communication rules between resources and namespaces.",
        },
      },
      {
        term: "إظهار الكلفة (Showback)",
        definition: {
          ar: "تقرير كلفة لكل فريق بلا تحميل فعلي.",
          en: "Per-team cost reporting without actual charging.",
        },
      },
      {
        term: "العزل الصلب (Hard Isolation)",
        definition: {
          ar: "عنقود أو حساب منفصل لمستأجر حساس.",
          en: "A separate cluster or account for a sensitive tenant.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# كلفة فرق شهرية بوسوم مالك\nfor team, cost in [("checkout", 430), ("search", 210), ("comms", 95)]:\n    print(f"{team} cost=${cost}")',
    quiz: [
      {
        questionAr: "مساحات أسماء بلا حصص ولا سياسات شبكة. وصف العزل؟",
        questionEn:
          "Namespaces without quotas or network policies. Isolation description?",
        optionsAr: [
          "عزل صلب كامل بعناقيد منفصلة لكل فريق داخلي",
          "تجميل أسماء لا عزل حقيقي يحمي الجيران",
          "امتثال صارم يرضي كل الجهات المنظمة والعملاء",
          "كلفة صفر لأن الموارد مشتركة بلا أي حدود",
        ],
        optionsEn: [
          "Hard full isolation with separate clusters per internal team",
          "Name decoration, not real isolation protecting neighbors",
          "Strict compliance satisfying all regulators and customers",
          "Zero cost because resources are shared with no limits",
        ],
        answer: 1,
        explanationAr: "الحدود تصنع العزل لا الأسماء.",
        explanationEn: "Limits make isolation, not names.",
      },
      {
        questionAr: "بيانات صحية بامتثال صارم. العزل الأقرب؟",
        questionEn: "Health data under strict compliance. Closest isolation?",
        optionsAr: [
          "لين بمساحة أسماء وحصة موارد صغيرة فقط",
          "بلا عزل لأن الفرق الداخلية موثوقة دائمًا",
          "صلب بعنقود أو حساب منفصل موثق الامتثال",
          "وسوم كلفة فقط تكفي لحماية البيانات الحساسة",
        ],
        optionsEn: [
          "Soft with a namespace and small resource quota only in all cases without any exception",
          "No isolation because internal teams are always trusted",
          "Hard with a separate cluster or account, documented compliance",
          "Cost tags alone suffice to protect sensitive data",
        ],
        answer: 2,
        explanationAr: "الامتثال يفرض الصلب.",
        explanationEn: "Compliance imposes hard isolation.",
      },
      {
        questionAr: "إظهار كلفة شهري لكل فريق أثره الأول غالبًا؟",
        questionEn: "Monthly per-team cost showback: its first effect usually?",
        optionsAr: [
          "إخفاء الاستهلاك خوفًا من عقوبات فورية قاسية",
          "زيادة هدر لأن الكلفة أصبحت مرئية للجميع فجأة",
          "إلغاء الحاجة لوسوم مالك وخدمة في الموارد",
          "فرق تطفئ بيئات منسية طوعًا بعد رؤية فاتورتها",
        ],
        optionsEn: [
          "Hiding consumption for fear of harsh immediate penalties in all cases without any exception",
          "More waste because cost suddenly became visible to all",
          "Eliminating need for owner and service tags on resources",
          "Teams voluntarily switch off forgotten environments after seeing bills",
        ],
        answer: 3,
        explanationAr: "الشفافية تغير سلوكًا قبل العقوبة.",
        explanationEn: "Transparency changes behavior before penalty.",
      },
      {
        questionAr: "سياسة شبكة افتراضها الصحيح أمنيًا؟",
        questionEn: "A network policy's correct security default?",
        optionsAr: [
          "منع افتراضي وسماح صريح ضيق باللازم فقط",
          "سماح واسع افتراضيًا وإغلاق عند وقوع حادثة فقط",
          "سماح لكل مساحات الأسماء بلا أي قيود شبكية",
          "منع كل اتصال نهائيًا حتى داخل الخدمة نفسها",
        ],
        optionsEn: [
          "Default deny with explicit narrow allow of only what's needed",
          "Wide default allow, closing only when an incident occurs in all cases without any exception",
          "Allow all namespaces with no network restrictions at all",
          "Deny all communication permanently even inside the service",
        ],
        answer: 0,
        explanationAr: "المنع الافتراضي أصل أمن الشبكة.",
        explanationEn: "Default deny is network security's foundation.",
      },
    ],
  },
  {
    slug: "adoption-metrics-dora-space",
    titleAr: "التبني وقياسات المنصة: DORA وSPACE (Adoption & Metrics)",
    titleEn: "Adoption and Platform Metrics: DORA and SPACE",
    summaryAr:
      "قياس نجاح منصة بلا خداع: مؤشرات DORA الأربعة لتسليم البرمجيات، إطار SPACE لتجربة مطور متعددة الأبعاد، تبنٍّ (Adoption) طوعي ورضا، وتحذير قانون غودهارت حين يصبح المؤشر هدفًا فيفسد.",
    summaryEn:
      "Measuring platform success without self-deception: DORA's four software delivery metrics, the SPACE framework for multi-dimensional developer experience, voluntary adoption and satisfaction, and Goodhart's law warning when a measure becomes a target and corrupts.",
    duration: "80 دقيقة",
    source: "https://dora.dev/guides/dora-metrics/",
    prerequisitesAr: [
      "DevEx ومنصة كمنتج وقياسات SLI.",
      "نشر وترويج وكناري كمفاهيم.",
    ],
    prerequisitesEn: [
      "DevEx, platform as product, and SLI measurement.",
      "Deployment, promotion, and canary as concepts.",
    ],
    objectivesAr: [
      "تسمية مؤشرات DORA الأربعة وتفسيرها معًا.",
      "شرح أبعاد SPACE الخمسة وسبب تعددها.",
      "قياس تبنٍّ ورضا بلا إجبار مضلل.",
      "تجنب قانون غودهارت بتصميم مؤشرات متوازنة.",
    ],
    objectivesEn: [
      "Name DORA's four metrics and interpret them together.",
      "Explain SPACE's five dimensions and why they are multiple.",
      "Measure adoption and satisfaction without misleading coercion.",
      "Avoid Goodhart's law by designing balanced metrics.",
    ],
    explanationAr: [
      "كيف تعرف أن منصتك تنجح لا أنها مشغولة؟ مؤشرات DORA الأربعة من أبحاث تسليم البرمجيات: تكرار النشر (Deployment Frequency) كم مرة تصل تغييرات للإنتاج، زمن التغيير (Lead Time for Changes) من التزام كود حتى إنتاج، نسبة فشل التغيير (Change Failure Rate) كم نشرًا يسبب حادثة، وزمن الاسترداد (Time to Restore) كم تستغرق عودة خدمة بعد عطل. سرعة واستقرار معًا؛ سرعة بلا استقرار تهور واستقرار بلا سرعة جمود.",
      "إطار SPACE يكمل الصورة بخمسة أبعاد لتجربة مطور: رضا ورفاه (Satisfaction)، أداء (Performance) نتائج لا نشاط، نشاط (Activity) أعمال منجزة، تواصل وتعاون (Communication)، كفاءة وتدفق (Efficiency and Flow) بلا مقاطعات وانتظار. رسالته: لا رقم واحد يلخص إنسانًا وفريقًا؛ نشاط مرتفع ورضا منهار فريق يحترق لا فريق منتج، وقياس الأسطر والالتزامات وحده يصنع مسرحية إنتاجية.",
      "تبني المنصة (Adoption) نسبة خدمات أو فرق على المسارات الذهبية طوعًا، ورضا مطورين باستبيان دوري، يقيسان المنتج لا الفرض. وقانون غودهارت (Goodhart's Law) يحذر: حين يصبح المؤشر هدفًا يكف عن كونه مؤشرًا جيدًا؛ هدف تكرار نشر وحده يصنع نشرات تافهة، وهدف تبنٍّ بالإجبار يصنع امتثالًا شكليًا. مؤشرات متوازنة سرعة واستقرار ورضا وتبنٍّ تحرس بعضها بعضًا.",
      "طبّق هذا على لوحة DORA وSPACE وتبنٍّ لربع منصة: لو غيّرت هدف تبني المسار الذهبي دون قياس، قد تظهر النتيجة في زمن تغيير من التزام حتى إنتاج متأخرة بعد أن يتأثر مستخدمون حقيقيون، بينما التغيير الصغير المراجع مع قياس قبل وبعد يكشف الأثر مبكرًا ويجعل التراجع قرارًا هادئًا لا ذعرًا. والفشل الذي يجب أن تتذكره دائمًا هو هدف نشر وحده يصنع نشرات تافهة بلا قيمة؛ تصميمك الجيد يجعل هذا الفشل صعبًا أو مرئيًا فورًا أو قابلًا للعكس بلا خسارة، لا مستحيلًا بالتمني.",
    ],
    explanationEn: [
      "How do you know your platform succeeds, not merely stays busy? DORA's four metrics from software delivery research: deployment frequency (how often changes reach production), lead time for changes (commit to production), change failure rate (how many deployments cause incidents), and time to restore (how long service recovery takes after failure). Speed and stability together; speed without stability is recklessness, stability without speed is stagnation.",
      "The SPACE framework completes the picture with five developer-experience dimensions: satisfaction and well-being, performance (outcomes, not activity), activity (work done), communication and collaboration, and efficiency and flow (without interruptions and waiting). Its message: no single number summarizes a human and team; high activity with collapsed satisfaction is a burning team, not a productive one, and measuring lines and commits alone manufactures productivity theater.",
      "Platform adoption — share of services or teams voluntarily on golden paths — and developer satisfaction by periodic survey measure the product, not coercion. Goodhart's law warns: when a measure becomes a target it ceases to be a good measure; a deployment-frequency target alone manufactures trivial deployments, and mandated adoption manufactures formal compliance. Balanced metrics of speed, stability, satisfaction, and adoption guard each other.",
      "Apply this to a platform quarter's DORA, SPACE, and adoption board: changing the golden-path adoption target without measurement may surface in lead time from commit to production late, after real users are affected, while a small reviewed change with before-and-after measurement reveals impact early and makes rollback a calm decision, not panic. The failure to always remember is a deployment target alone manufacturing trivial valueless releases; good design makes it hard, immediately visible, or losslessly reversible — never impossible by wishing.",
    ],
    sections: [
      {
        title: {
          ar: "لوحة قياسات متوازنة موثقة",
          en: "A balanced metrics board, documented",
        },
        paragraphs: {
          ar: [
            "الوصف التالي لوحة ربع منصة بأرقام DORA وتبنٍّ ورضا معًا. اقرأها كقصة: نشر يومي وزمن تغيير ساعات وفشل منخفض واسترداد سريع وتبنٍّ صاعد ورضا جيد يعني منصة تسرع بأمان ويحبها مستخدموها. أي رقم وحده قد يكذب؛ القصة مجتمعة أصعب تزويرًا.",
            "قارن باتجاهك عبر أرباع لا بشركات عملاقة مختلفة السياق. هدفك تحسن مستدام في سرعتك واستقرارك ورضا فرقك، لا مطاردة رقم منشور في تقرير لا يشبه حجمك ومخاطرك.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — هدف تبني المسار الذهبي — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "The descriptor below is a platform quarter board with DORA, adoption, and satisfaction numbers together. Read it as a story: daily deployment, lead time in hours, low failure, fast restore, rising adoption, and good satisfaction mean a platform accelerating safely and loved by users. Any single number may lie; the combined story is harder to fake.",
            "Compare against your own trend across quarters, not giant companies in different contexts. Your goal is sustainable improvement in your speed, stability, and team satisfaction, not chasing a published number from a report unlike your size and risk.",
            "Try it yourself now: change one value in the example above — the golden-path adoption target — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# لوحة قياسات منصة ربع سنوية متوازنة\nquarter: 2026-Q1\ndora:\n  deployment_frequency: daily        # نشر يومي\n  lead_time_hours: 6                 # التزام حتى إنتاج\n  change_failure_rate_pct: 4         # نشرات تسبب حادثة\n  time_to_restore_minutes: 35        # استرداد بعد عطل\nplatform:\n  golden_path_adoption_pct: 78       # تبنٍّ طوعي\n  developer_satisfaction_5: 4.1      # رضا من خمسة\n  exceptions_open: 9                 # استثناءات موثقة مفتوحة",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "quarter=2026-Q1 adoption=78% satisfaction=4.1/5 (تحقق YAML محلي؛ أرقام موثقة كمثال)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "مؤشر وحده هدفًا يفسد",
            en: "A lone metric as target corrupts",
          },
          body: {
            ar: "قانون غودهارت: وازن سرعة واستقرارًا ورضا وتبنيًا.",
            en: "Goodhart's law: balance speed, stability, satisfaction, and adoption.",
          },
        },
      },
      {
        title: {
          ar: "حساب مؤشرات DORA من أرقام خام",
          en: "Computing DORA metrics from raw numbers",
        },
        paragraphs: {
          ar: [
            "المحاكاة التالية تحسب نسبة فشل تغيير وزمن استرداد متوسط من أرقام خام شهر. لاحظ أن التعريفات قبل الحساب: ما النشر؟ ما الحادثة المرتبطة بتغيير؟ فرق تعرف تعريفات مختلفة لا تقارن أرقامها بصدق. وثق تعريفاتك في لوحة القياسات نفسها.",
            "راجع الأرقام مع فرق التطبيق لا فوق رؤوسها؛ قياس يفرض من منصة بلا حوار يتحول مراقبة عقابية فيقاوم ويزور. قياس لتحسين نظام يشارك فيه من يقاسون.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — هدف تبني المسار الذهبي — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "The simulation below computes change failure rate and mean restore time from a month's raw numbers. Note definitions precede computation: what is a deployment? What is a change-caused incident? Teams with different definitions cannot honestly compare numbers. Document your definitions in the metrics board itself.",
            "Review numbers with application teams, not over their heads; measurement imposed by a platform without dialogue becomes punitive surveillance, resisted and gamed. Measurement to improve a system includes those measured.",
            "Try it yourself now: change one value in the example above — the golden-path adoption target — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مؤشرا DORA من أرقام شهر خام\ndeployments, failed = 120, 6\nrestore_minutes = [20, 45, 30, 60, 25, 30]\nprint(f"change_failure={failed/deployments:.1%}")\nprint(f"restore_mean={sum(restore_minutes)/len(restore_minutes):.0f}m")',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput: "change_failure=5.0%\nrestore_mean=35m",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تعريفات قبل حسابات",
            en: "Definitions before computations",
          },
          body: {
            ar: "ما النشر وما الحادثة؟ بلا تعريف لا مقارنة صادقة.",
            en: "What is a deployment and what is an incident? Without definitions, no honest comparison.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: مؤشرات متوازنة لا وحيدة",
          en: "Decision table: balanced metrics, never lone",
        },
        headers: {
          ar: ["سؤال", "مؤشر", "يحرسه مؤشر"],
          en: ["Question", "Metric", "Guarded by"],
        },
        rows: [
          {
            cellsAr: ["هل نسرع؟", "تكرار نشر وزمن تغيير", "نسبة فشل تغيير"],
            cellsEn: [
              "Are we faster?",
              "Deployment frequency and lead time",
              "Change failure rate",
            ],
          },
          {
            cellsAr: [
              "هل نستقر؟",
              "فشل تغيير وزمن استرداد",
              "تكرار نشر لا جمود",
            ],
            cellsEn: [
              "Are we stable?",
              "Change failure and restore time",
              "Deployment frequency, not stagnation",
            ],
          },
          {
            cellsAr: [
              "هل يحبنا المطورون؟",
              "رضا وتبنٍّ طوعي",
              "أداء نتائج لا نشاط فقط",
            ],
            cellsEn: [
              "Do developers love us?",
              "Satisfaction and voluntary adoption",
              "Outcome performance, not activity only",
            ],
          },
          {
            cellsAr: [
              "هل نحترق؟",
              "رضا وتدفق بلا مقاطعات",
              "نشاط مرتفع وحده لا يكفي",
            ],
            cellsEn: [
              "Are we burning out?",
              "Satisfaction and uninterrupted flow",
              "High activity alone never suffices",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس نشاط بدل نتائج",
          en: "Mistake: measuring activity instead of outcomes",
        },
        body: {
          ar: "التزامات وأسطر كثيرة قد تعني فوضى؛ نتائج مستخدم ورضا وسرعة آمنة أصدق.",
          en: "Many commits and lines may mean chaos; user outcomes, satisfaction, and safe speed are truer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تبنٍّ بالإجبار يسمى نجاحًا",
          en: "Mistake: mandated adoption called success",
        },
        body: {
          ar: "امتثال شكلي يخفي ألمًا؛ تبنٍّ طوعي ورضا يقيسان المنتج.",
          en: "Formal compliance hides pain; voluntary adoption and satisfaction measure the product.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة بشركات عملاقة",
          en: "Mistake: comparing with giant companies",
        },
        body: {
          ar: "سياق مختلف يصنع يأسًا أو غرورًا؛ قارن باتجاهك عبر أرباع.",
          en: "Different context manufactures despair or arrogance; compare with your trend across quarters.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب DORA شهرًا",
          en: "Exercise: compute a month's DORA",
        },
        prompt: {
          ar: "شهر فيه 80 نشرًا و4 فاشلة، زمن تغيير متوسط يومين، استردادات 30 و50 و40 دقيقة. احسب نسبة فشل ومتوسط استرداد وفسر السرعة والاستقرار معًا بسطرين.",
          en: "A month with 80 deployments, 4 failed, mean lead time two days, restores 30, 50, 40 minutes. Compute failure rate and mean restore, and interpret speed and stability together in two lines.",
        },
        requirements: {
          ar: ["أرقام صحيحة", "تفسير متوازن لا رقم وحيد"],
          en: ["Correct numbers", "Balanced interpretation, not a lone number"],
        },
        hint: {
          ar: "الفشل نسبة والاسترداد متوسط.",
          en: "Failure is a ratio, restore is a mean.",
        },
        solution: {
          language: "python",
          code: '# DORA شهر: فشل واسترداد\nprint(f"failure={4/80:.1%} restore_mean={(30+50+40)/3:.0f}m")',
          explanation: {
            ar: "فشل 5% واسترداد 40 دقيقة مع زمن تغيير يومين: استقرار جيد وسرعة تتحسن.",
            en: "5% failure and 40-minute restore with two-day lead time: good stability, speed to improve.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكشف غودهارت",
          en: "Exercise: spot Goodhart",
        },
        prompt: {
          ar: "إدارة هدفها 20 نشرًا يوميًا لكل فريق فبدأت نشرات تافهة مجزأة ورضا منهار. اشرح قانون غودهارت هنا وصمم لوحة متوازنة بأربعة مؤشرات تحرس بعضها.",
          en: "Management targets 20 deployments daily per team; trivial fragmented releases began and satisfaction collapsed. Explain Goodhart's law here and design a balanced board of four mutually guarding metrics.",
        },
        requirements: {
          ar: ["شرح آلية الإفساد", "أربعة مؤشرات متوازنة"],
          en: ["Explain the corruption mechanism", "Four balanced metrics"],
        },
        hint: {
          ar: "سرعة واستقرار ورضا وتبنٍّ معًا.",
          en: "Speed, stability, satisfaction, and adoption together.",
        },
        solution: {
          language: "text",
          code: "المؤشر صار هدفًا فصنع نشرات تافهة لا قيمة مستخدم\nلوحة: زمن تغيير، نسبة فشل، رضا مطورين، تبنٍّ طوعي\nكل مؤشر يحرس إفساد جاره",
          explanation: {
            ar: "توازن المؤشرات يمنع تحسين رقم بتدمير نظام.",
            en: "Metric balance prevents improving a number by destroying a system.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DORA سرعة واستقرار معًا بأربعة مؤشرات.",
      "SPACE خمسة أبعاد لا رقم إنسان واحد.",
      "تبنٍّ طوعي ورضا يقيسان منتج المنصة.",
      "قانون غودهارت: مؤشر وحده هدفًا يفسد.",
      "قارن باتجاهك وتعريفات موثقة وحوار فرق.",
    ],
    takeawaysEn: [
      "DORA is speed and stability together in four metrics.",
      "SPACE is five dimensions, not one human number.",
      "Voluntary adoption and satisfaction measure the platform product.",
      "Goodhart's law: a lone metric as target corrupts.",
      "Compare with your trend, documented definitions, and team dialogue.",
    ],
    glossary: [
      {
        term: "تكرار النشر (Deployment Frequency)",
        definition: {
          ar: "كم مرة تصل تغييرات للإنتاج في فترة.",
          en: "How often changes reach production in a period.",
        },
      },
      {
        term: "زمن التغيير (Lead Time for Changes)",
        definition: {
          ar: "من التزام كود حتى عمله في الإنتاج.",
          en: "From code commit to running in production.",
        },
      },
      {
        term: "نسبة فشل التغيير (Change Failure Rate)",
        definition: {
          ar: "حصة نشرات تسبب حادثة أو تراجعًا.",
          en: "Share of deployments causing an incident or rollback.",
        },
      },
      {
        term: "زمن الاسترداد (Time to Restore)",
        definition: {
          ar: "مدة عودة خدمة بعد عطل مرتبط بتغيير.",
          en: "Duration to restore service after a change-related failure.",
        },
      },
      {
        term: "قانون غودهارت (Goodhart's Law)",
        definition: {
          ar: "مؤشر يصبح هدفًا فيكف عن الصدق.",
          en: "A measure becoming a target ceases to be truthful.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# لوحة منصة موجزة\nprint("deploy=daily lead=6h failure=4% adoption=78%")',
    quiz: [
      {
        questionAr: "نشر سريع جدًا وفشل تغيير مرتفع جدًا. قراءة DORA؟",
        questionEn:
          "Very fast deployment and very high change failure. DORA reading?",
        optionsAr: [
          "نجاح كامل لأن السرعة وحدها تكفي للحكم دائمًا",
          "استقرار ممتاز لأن الفشل يثبت كثرة المحاولات",
          "سرعة بلا استقرار تهور؛ المؤشران يقرآن معًا",
          "لا علاقة بين مؤشرات DORA الأربعة إطلاقًا أبدًا",
        ],
        optionsEn: [
          "Complete success because speed alone always suffices for judgment",
          "Excellent stability because failure proves many attempts",
          "Speed without stability is recklessness; metrics read together",
          "No relation between DORA's four metrics at all ever",
        ],
        answer: 2,
        explanationAr: "سرعة واستقرار معًا أو لا حكم.",
        explanationEn: "Speed and stability together or no verdict.",
      },
      {
        questionAr: "نشاط التزامات مرتفع ورضا منهار في SPACE. تفسير؟",
        questionEn:
          "High commit activity and collapsed satisfaction in SPACE. Interpretation?",
        optionsAr: [
          "فريق منتج مثالي يجب الاحتفال به وتعميمه فورًا",
          "رضا منخفض لا يهم ما دام النشاط مرتفعًا جدًا",
          "أبعاد SPACE الخمسة متطابقة دائمًا في كل فريق",
          "احتراق محتمل؛ نشاط بلا رضا وتدفق مسرحية",
        ],
        optionsEn: [
          "An ideal productive team to celebrate and generalize immediately in all cases without any exception",
          "Low satisfaction does not matter while activity is very high",
          "SPACE's five dimensions are always identical in every team",
          "Possible burnout; activity without satisfaction and flow is theater",
        ],
        answer: 3,
        explanationAr: "لا رقم واحد يلخص إنسانًا.",
        explanationEn: "No single number summarizes a human.",
      },
      {
        questionAr: "هدف تبنٍّ بالإجبار وصل 100%. نجاح منتج؟",
        questionEn: "Mandated adoption target reached 100%. Product success?",
        optionsAr: [
          "امتثال شكلي قد يخفي ألمًا؛ الطوعي والرضا أصدق",
          "نعم كامل لأن الرقم بلغ حده الأقصى الممكن دائمًا",
          "لا قياس آخر يلزم بعد بلوغ مئة بالمئة أبدًا",
          "دليل أن المسار الذهبي محبوب من كل المطورين",
        ],
        optionsEn: [
          "Formal compliance may hide pain; voluntary and satisfaction are truer",
          "Yes complete because the number reached its maximum possible in all cases without any exception",
          "No other measurement needed after reaching one hundred percent",
          "Proof the golden path is loved by all developers",
        ],
        answer: 0,
        explanationAr: "الفرض يزور مؤشر التبني.",
        explanationEn: "Mandates game the adoption metric.",
      },
      {
        questionAr: "هدف 20 نشرًا يوميًا صنع نشرات تافهة. القانون؟",
        questionEn:
          "A 20-deployments-daily target manufactured trivial releases. The law?",
        optionsAr: [
          "قانون مور لتضاعف قدرة المعالجات عبر السنين",
          "غودهارت: مؤشر صار هدفًا فكف عن الصدق",
          "قانون بروكس لإضافة بشر لمشروع متأخر أصلًا",
          "مبدأ باريتو لتوزيع النتائج على أسباب قليلة",
        ],
        optionsEn: [
          "Moore's law of doubling processor power across years",
          "Goodhart: a measure became a target and ceased truth",
          "Brooks's law of adding people to an already late project",
          "Pareto principle distributing outcomes over few causes",
        ],
        answer: 1,
        explanationAr: "توازن المؤشرات يحرس الإفساد.",
        explanationEn: "Balanced metrics guard corruption.",
      },
    ],
  },
  {
    slug: "platform-team-operating-model-roadmap",
    titleAr:
      "نموذج تشغيل فريق المنصة وخارطة الطريق (Operating Model & Roadmap)",
    titleEn: "Platform Team Operating Model and Roadmap",
    summaryAr:
      "كيف يعمل فريق منصة بلا أن يصبح عنق زجاجة: أدوار ومسؤوليات وخدمات مدعومة بمستويات دعم، تمويل ومناوبة، خارطة طريق من آلام وقياسات، هجرة تدريجية من أنظمة قديمة وإيقاف أدوات بلا ألم.",
    summaryEn:
      "How a platform team works without becoming a bottleneck: roles, responsibilities, and supported services with support tiers, funding and on-call, a roadmap from pains and metrics, gradual migration from legacy systems, and painless tool deprecation.",
    duration: "80 دقيقة",
    source: "https://teamtopologies.com/key-concepts",
    prerequisitesAr: [
      "منصة كمنتج وDevEx وقياسات تبنٍّ.",
      "مسارات ذهبية وبوابات هروب.",
    ],
    prerequisitesEn: [
      "Platform as product, DevEx, and adoption metrics.",
      "Golden paths and escape hatches.",
    ],
    objectivesAr: [
      "رسم أدوار فريق منصة وحدود مسؤولياته.",
      "تصميم مستويات دعم وخدمات مدعومة معلنة.",
      "بناء خارطة طريق من آلام مقاسة لا طلبات صاخبة.",
      "خطة هجرة تدريجية وإيقاف أدوات بلا كسر فرق.",
    ],
    objectivesEn: [
      "Draw platform team roles and responsibility boundaries.",
      "Design announced support tiers and supported services.",
      "Build a roadmap from measured pains, not loud requests.",
      "Plan gradual migration and tool deprecation without breaking teams.",
    ],
    explanationAr: [
      "فريق منصة ناجح ليس مكتب تذاكر بنية ولا شرطة معايير، بل فريق منتج (Product Team) بمهندسين ومسؤول منتج وربما مصمم تجربة مطور، يملك مسارات ذهبية وخدمات مدعومة معلنة بمستويات دعم (Support Tiers): ما يدعم بمناوبة وهدف استجابة، وما تجريبي بلا وعد، وما متقاعد بتاريخ إيقاف. وضوح الوعد يحمي الفريق من طلبات لا نهائية ويحمي الفرق من مفاجآت دعم وهمي.",
      "تمويل المنصة ومناوبتها (On-Call) قرارات قيادية لا تفاصيل: منصة بلا مناوبة تعني عطل نشر لكل الشركة ينتظر صباحًا، وفريق صغير مثقل بكل شيء يحترق ويهرب بخبرته. نموذج تشغيل ناضج يحدد حجم فريق متناسبًا مع فرق مخدومة، وتناوب مناوبة عادلًا بتعويض وراحة، ووقتًا محميًا لسداد دين تقني وتحسين مسارات لا طلبات عاجلة فقط.",
      "خارطة الطريق (Roadmap) تولد من آلام مقاسة وقياسات تبنٍّ ورضا واستثناءات متكررة، مرتبة بأثر وكلفة، معلنة للفرق بقنوات تغذية راجعة. والهجرة من أنظمة قديمة تدريجية بخنق تدريجي (Strangler): مسار جديد بجانب قديم، فرق صديقة أولًا، أدوات ترحيل آلية، ثم إيقاف قديم بتاريخ معلن ودعم هجرة. إيقاف مفاجئ لأداة تعتمد عليها فرق يكسر ثقة لا تصلحها خارطة جميلة.",
      "في مثال خارطة طريق ربع من آلام وتبنٍّ واستثناءات اسأل ثلاثة أسئلة قبل أي قرار: من المستفيد، وما زمن استجابة دعم منصة حسب مستوى الخدمة الذي سيتحرك، وما أسوأ فشل محتمل مثل فريق منصة مكتب تذاكر يصبح عنق زجاجة الشركة؟ إن لم تستطع الإجابة بأرقام وأسماء، فالقرار رأي لم ينضج بعد. جرّب تغيير مستوى دعم خدمة منصة معلنة في بيئة آمنة أولًا، وقارن النتيجة بخط أساس موثق، ووثق ما تعلمته حيث يجده زميلك القادم لا في ذاكرتك وحدها.",
    ],
    explanationEn: [
      "A successful platform team is neither an infrastructure ticket desk nor standards police, but a product team with engineers, a product owner, and perhaps a developer-experience designer, owning golden paths and announced supported services with support tiers: what is supported with on-call and response objectives, what is experimental with no promise, and what is deprecated with a shutdown date. A clear promise protects the team from endless requests and teams from illusory support surprises.",
      "Platform funding and on-call are leadership decisions, not details: a platform without on-call means a deployment outage for the whole company waiting until morning, and a small team overloaded with everything burns out and leaves with its expertise. A mature operating model sizes the team proportionally to served teams, rotates on-call fairly with compensation and rest, and protects time for technical-debt repayment and path improvement, not only urgent requests.",
      "The roadmap is born from measured pains, adoption and satisfaction metrics, and repeated exceptions, ordered by impact and cost, announced to teams with feedback channels. Migration from legacy systems is gradual strangling: a new path beside the old, friendly teams first, automated migration tools, then old shutdown with an announced date and migration support. Sudden shutdown of a tool teams depend on breaks trust no beautiful roadmap repairs.",
      "In the example of a quarterly roadmap from pains, adoption, and exceptions, ask three questions before any decision: who benefits, which platform support response time by service tier will move, and what is the worst plausible failure such as a platform team as ticket desk becoming the company's bottleneck? If you cannot answer with numbers and names, the decision is an unripe opinion. Try changing a platform service's announced support tier in a safe environment first, compare with a documented baseline, and record what you learned where your next colleague finds it, not only in your memory.",
    ],
    sections: [
      {
        title: {
          ar: "خدمات مدعومة بمستويات معلنة",
          en: "Supported services with announced tiers",
        },
        paragraphs: {
          ar: [
            "الوصف التالي يعلن خدمات منصة ومستويات دعمها كعقد واضح مع الفرق: مسار ويب ذهبي مدعوم بمناوبة وهدف استجابة، قالب عامل تجريبي بلا وعد، أداة نشر قديمة متقاعدة بتاريخ إيقاف وبديل. الوضوح يمنع خيبة «ظننا أنه مدعوم» ويحمي فريقًا صغيرًا من وعود ضمنية لا نهائية.",
            "راجع المستويات ربعيًا مع قياسات استخدام ورضا؛ خدمة تجريبية تبناها الجميع تستحق ترقية دعم وتمويل، ومدعومة هجرها الجميع تستحق تقاعدًا معلنًا يوفر طاقة لما ينفع فعلًا.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — مستوى دعم خدمة منصة معلنة — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "The descriptor below announces platform services and support tiers as a clear contract with teams: a golden web path supported with on-call and response objective, an experimental worker template with no promise, and a legacy deployment tool deprecated with shutdown date and alternative. Clarity prevents 'we thought it was supported' disappointment and protects a small team from endless implicit promises.",
            "Review tiers quarterly with usage and satisfaction metrics; an experimental service everyone adopted deserves support and funding promotion, and a supported one everyone abandoned deserves announced retirement freeing energy for what truly helps.",
            "Try it yourself now: change one value in the example above — a platform service's announced support tier — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# خدمات منصة ومستويات دعم معلنة\nservices:\n  - name: web-service-golden-path\n    tier: supported            # مدعوم بمناوبة\n    response_objective: 1h     # هدف استجابة دعم\n    owner: platform-team\n  - name: worker-template\n    tier: experimental         # تجريبي بلا وعد دعم\n    owner: platform-team\n  - name: legacy-deployer\n    tier: deprecated           # متقاعد بتاريخ وبديل\n    shutdown_date: "2026-09-01"\n    replacement: web-service-golden-path',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "services=3 supported=1 experimental=1 deprecated=1 (تحقق YAML محلي؛ موثق كتحليل)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "وعد واضح يحمي الطرفين",
            en: "A clear promise protects both sides",
          },
          body: {
            ar: "مستوى دعم معلن يمنع خيبة ووعودًا ضمنية لا نهائية.",
            en: "An announced support tier prevents disappointment and endless implicit promises.",
          },
        },
      },
      {
        title: {
          ar: "خارطة طريق من ألم مقاس",
          en: "A roadmap from measured pain",
        },
        paragraphs: {
          ar: [
            "بند خارطة جيد يذكر ألمًا مقاسًا وأثرًا متوقعًا وكلفة وقياس نجاح: استثناءات قاعدة كبيرة 30% فخيار قاعدة كبيرة في مسار، زمن توفيق p95 عشرون دقيقة فأتمتة تخفضه لعشر. بند بلا ألم مقاس أمنية أداة؛ بند بلا قياس نجاح لا يعرف اكتماله أبدًا.",
            "المحاكاة التالية ترتب بنودًا بأثر على كلفة بسيطة. الأرقام بداية حوار لا بديل عنه؛ أثر على رضا وثقة لا يقاس كله برقم، وحكم منتج بشري يبقى جزءًا من الترتيب.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — مستوى دعم خدمة منصة معلنة — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "A good roadmap item names a measured pain, expected impact, cost, and success metric: large-database exceptions at 30%, so a large-database path option; provisioning p95 at twenty minutes, so automation halving it. An item without measured pain is a tool wish; without a success metric its completion is never known.",
            "The simulation below ranks items by impact over cost simply. Numbers start a conversation, not replace it; impact on satisfaction and trust is not all numeric, and human product judgment remains part of ordering.",
            "Try it yourself now: change one value in the example above — a platform service's announced support tier — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ترتيب بنود خارطة بأثر على كلفة\nitems = [("large-db-option", 9, 3), ("provision-speed", 7, 2), ("new-ui-theme", 2, 4)]\nfor name, impact, cost in sorted(items, key=lambda x: x[1]/x[2], reverse=True):\n    print(f"{name} score={impact/cost:.1f}")',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "provision-speed score=3.5\nlarge-db-option score=3.0\nnew-ui-theme score=0.5",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "بند بلا ألم مقاس أمنية",
            en: "An item without measured pain is a wish",
          },
          body: {
            ar: "استثناءات وقياسات ورضا تولد خارطة لا ضجيج طلبات.",
            en: "Exceptions, metrics, and satisfaction birth a roadmap, not request noise.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: مستويات دعم منصة",
          en: "Decision table: platform support tiers",
        },
        headers: {
          ar: ["المستوى", "الوعد", "يناسب"],
          en: ["Tier", "Promise", "Fits"],
        },
        rows: [
          {
            cellsAr: [
              "مدعوم",
              "مناوبة وهدف استجابة وترقيات",
              "مسارات ذهبية أساسية",
            ],
            cellsEn: [
              "Supported",
              "On-call, response objective, upgrades",
              "Core golden paths",
            ],
          },
          {
            cellsAr: ["تجريبي", "أفضل جهد بلا وعد", "قوالب جديدة تختبر تبنيًا"],
            cellsEn: [
              "Experimental",
              "Best effort, no promise",
              "New templates testing adoption",
            ],
          },
          {
            cellsAr: [
              "متقاعد",
              "تاريخ إيقاف وبديل ودعم هجرة",
              "أدوات قديمة تستبدل تدريجيًا",
            ],
            cellsEn: [
              "Deprecated",
              "Shutdown date, alternative, migration support",
              "Legacy tools being replaced gradually",
            ],
          },
          {
            cellsAr: [
              "غير مدعوم",
              "استخدم على مسؤوليتك موثقًا",
              "حلول فرق خاصة خارج المسار",
            ],
            cellsEn: [
              "Unsupported",
              "Use at your documented responsibility",
              "Team-specific solutions off the path",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فريق منصة مكتب تذاكر",
          en: "Mistake: platform team as ticket desk",
        },
        body: {
          ar: "تذاكر يدوية عنق زجاجة؛ خدمة ذاتية ومسارات هي المنتج.",
          en: "Manual tickets are a bottleneck; self-service and paths are the product.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مناوبة بلا تعويض وراحة",
          en: "Mistake: on-call without compensation and rest",
        },
        body: {
          ar: "احتراق وهروب خبرة؛ تناوب عادل ووقت محمي للتحسين.",
          en: "Burnout and expertise flight; fair rotation and protected improvement time.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إيقاف أداة مفاجئ",
          en: "Mistake: sudden tool shutdown",
        },
        body: {
          ar: "يكسر فرقًا وثقة؛ تاريخ معلن وبديل ودعم هجرة تدريجي.",
          en: "Breaks teams and trust; announced date, alternative, and gradual migration support.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مستويات دعم لثلاث خدمات",
          en: "Exercise: support tiers for three services",
        },
        prompt: {
          ar: "صنف بمستويات معلنة: مسار نشر ذهبي يستخدمه 80%، قالب ذكاء اصطناعي تجريبي جديد، أداة بناء قديمة بقي فريقان عليها. اذكر وعد كل مستوى وتاريخ مراجعة.",
          en: "Classify with announced tiers: a golden deployment path used by 80%, a new experimental AI template, and a legacy build tool two teams remain on. State each tier's promise and a review date.",
        },
        requirements: {
          ar: ["تصنيف ووعد لكل خدمة", "تاريخ مراجعة أو إيقاف"],
          en: [
            "Classification and promise per service",
            "Review or shutdown date",
          ],
        },
        hint: {
          ar: "التبني والمخاطرة يحددان المستوى.",
          en: "Adoption and risk set the tier.",
        },
        solution: {
          language: "text",
          code: "مسار نشر: مدعوم بمناوبة واستجابة ساعة\nقالب ذكاء: تجريبي أفضل جهد ومراجعة بعد ربع\nأداة قديمة: متقاعدة إيقاف بعد 3 أشهر ودعم هجرة للفريقين",
          explanation: {
            ar: "وعود واضحة بمستويات متناسبة مع تبنٍّ ومخاطرة.",
            en: "Clear promises with tiers proportional to adoption and risk.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بند خارطة مقاس",
          en: "Exercise: a measured roadmap item",
        },
        prompt: {
          ar: "اكتب بند خارطة لخفض زمن توفيق قاعدة بيانات p95 من 25 إلى 10 دقائق: ألم مقاس، أثر، كلفة تقريبية، قياس نجاح، وفرق مستفيدة.",
          en: "Write a roadmap item to cut database provisioning p95 from 25 to 10 minutes: measured pain, impact, rough cost, success metric, and benefiting teams.",
        },
        requirements: {
          ar: ["ألم وقياس نجاح رقميان", "أثر وكلفة وفرق مذكورة"],
          en: [
            "Numeric pain and success metric",
            "Impact, cost, and teams named",
          ],
        },
        hint: {
          ar: "بند يكتمل بقياس لا بانطباع.",
          en: "An item completes by measurement, not impression.",
        },
        solution: {
          language: "text",
          code: "الألم: توفيق p95 يساوي 25 دقيقة يعطل تجارب فرق\nالأثر: بدء خدمة أسرع ورضا أعلى؛ الكلفة: أسبوعا مهندس\nالنجاح: p95 أقل من 10 دقائق لشهر كامل\nالمستفيد: كل فرق تنشئ قواعد بيانات ذاتيًا",
          explanation: {
            ar: "بند كامل الألم والأثر والكلفة وقياس الاكتمال.",
            en: "An item complete with pain, impact, cost, and completion metric.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فريق منصة منتج لا مكتب تذاكر ولا شرطة.",
      "مستويات دعم معلنة عقد واضح مع الفرق.",
      "مناوبة عادلة وتمويل متناسب يحميان الخبرة.",
      "خارطة من آلام مقاسة وقياسات نجاح معلنة.",
      "هجرة وإيقاف تدريجيان بتاريخ وبديل ودعم.",
    ],
    takeawaysEn: [
      "A platform team is a product team, not a ticket desk or police.",
      "Announced support tiers are a clear contract with teams.",
      "Fair on-call and proportional funding protect expertise.",
      "A roadmap from measured pains with announced success metrics.",
      "Gradual migration and shutdown with date, alternative, and support.",
    ],
    glossary: [
      {
        term: "نموذج التشغيل (Operating Model)",
        definition: {
          ar: "أدوار ومسؤوليات وتمويل ودعم فريق منصة.",
          en: "A platform team's roles, responsibilities, funding, and support.",
        },
      },
      {
        term: "مستوى الدعم (Support Tier)",
        definition: {
          ar: "وعد دعم معلن من مدعوم لتجريبي لمتقاعد.",
          en: "An announced support promise from supported to experimental to deprecated.",
        },
      },
      {
        term: "المناوبة (On-Call)",
        definition: {
          ar: "تناوب استجابة حوادث خارج ساعات العمل.",
          en: "Rotating incident response outside working hours.",
        },
      },
      {
        term: "الخنق التدريجي (Strangler Migration)",
        definition: {
          ar: "استبدال قديم بجديد تدريجيًا بجانبه حتى إيقافه.",
          en: "Gradually replacing legacy with new beside it until shutdown.",
        },
      },
      {
        term: "التقاعد (Deprecation)",
        definition: {
          ar: "إعلان إيقاف أداة بتاريخ وبديل ودعم هجرة.",
          en: "Announcing a tool shutdown with date, alternative, and migration support.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# خدمات منصة بمستويات دعم\nfor name, tier in [("golden-path", "supported"), ("ai-template", "experimental")]:\n    print(f"{name}: {tier}")',
    quiz: [
      {
        questionAr: "فريق منصة يقضي يومه تذاكر يدوية متكررة. التشخيص؟",
        questionEn:
          "A platform team spends its day on repeated manual tickets. Diagnosis?",
        optionsAr: [
          "نموذج تشغيل مثالي يجب تعميمه على كل الفرق",
          "دليل تبنٍّ طوعي مرتفع ورضا مطورين كامل",
          "حاجة لاجتماعات تذاكر أكثر لتنظيم الانتظار فقط",
          "عنق زجاجة؛ المنتج خدمة ذاتية ومسارات لا تذاكر",
        ],
        optionsEn: [
          "An ideal operating model to generalize to all teams",
          "Proof of high voluntary adoption and complete developer satisfaction",
          "Need for more ticket meetings only to organize waiting",
          "A bottleneck; the product is self-service and paths, not tickets",
        ],
        answer: 3,
        explanationAr: "التكرار اليدوي مسار ذهبي مفقود.",
        explanationEn: "Manual repetition is a missing golden path.",
      },
      {
        questionAr: "خدمة تجريبية تبناها الجميع فجأة. قرار دعم؟",
        questionEn:
          "An experimental service everyone suddenly adopted. Support decision?",
        optionsAr: [
          "ترقية لمستوى مدعوم بمناوبة وتمويل متناسب",
          "إبقاؤها تجريبية بلا وعد رغم اعتماد الشركة عليها",
          "إيقافها مفاجئًا قبل أن تكبر أكثر من اللازم",
          "إخفاؤها من الكتالوج حتى ينساها المستخدمون",
        ],
        optionsEn: [
          "Promote to supported tier with on-call and proportional funding",
          "Keep it experimental with no promise despite company dependence",
          "Shut it down suddenly before it grows too large",
          "Hide it from the catalog until users forget it",
        ],
        answer: 0,
        explanationAr: "التبني والمخاطرة يرفعان مستوى الدعم.",
        explanationEn: "Adoption and risk raise the support tier.",
      },
      {
        questionAr: "بند خارطة بلا ألم مقاس ولا قياس نجاح. وصفه؟",
        questionEn:
          "A roadmap item with no measured pain or success metric. Description?",
        optionsAr: [
          "بند ناضج يثق بحدس الفريق وخبرته الطويلة دائمًا",
          "أمنية أداة لا يعرف اكتمالها ولا أثرها الحقيقي",
          "أولوية قصوى لأن غياب القياس يعني مرونة كاملة",
          "دليل أن القياسات لا تنفع في خارطات الطريق",
        ],
        optionsEn: [
          "A mature item trusting team intuition and long experience always",
          "A tool wish whose completion and real impact are unknown",
          "Top priority because no measurement means complete flexibility",
          "Proof metrics do not help in roadmaps at all",
        ],
        answer: 1,
        explanationAr: "ألم وقياس شرطا بند حقيقي.",
        explanationEn: "Pain and metric are conditions of a real item.",
      },
      {
        questionAr: "إيقاف أداة قديمة تعتمد عليها فرق. الطريق الصحيح؟",
        questionEn:
          "Shutting down a legacy tool teams depend on. Correct path?",
        optionsAr: [
          "إيقاف مفاجئ ليلة جمعة لإجبار هجرة سريعة حاسمة",
          "إخفاء الأداة من وثائق دون إشعار أي فريق معتمد",
          "تاريخ معلن وبديل ودعم هجرة تدريجي موثق",
          "رفع كلفتها سرًا حتى تهجرها الفرق بنفسها",
        ],
        optionsEn: [
          "Sudden Friday-night shutdown to force decisive fast migration in all cases without any exception",
          "Hide the tool from docs without notifying any dependent team",
          "Announced date, alternative, and documented gradual migration support",
          "Secretly raise its cost until teams abandon it themselves",
        ],
        answer: 2,
        explanationAr: "التدريج والوضوح يحفظان الثقة.",
        explanationEn: "Gradual clarity preserves trust.",
      },
    ],
  },
  {
    slug: "capstone-idp-gitops-design",
    titleAr: "المشروع الختامي: تصميم IDP وGitOps لشركة خيالية (Capstone)",
    titleEn: "Capstone: Designing an IDP and GitOps for a Fictional Company",
    summaryAr:
      "مشروع ختامي شامل: صمم منصة مطور داخلية ومسارات ذهبية وتخطيط مستودعات GitOps لشركة تجارة خيالية بفرق وخدمات وقيود معلنة، مع أسرار وسياسات وقياسات وخارطة تبنٍّ، بمعايير تقييم 100 نقطة.",
    summaryEn:
      "A comprehensive capstone: design an internal developer platform, golden paths, and GitOps repository layout for a fictional commerce company with stated teams, services, and constraints, including secrets, policies, metrics, and an adoption roadmap, scored by a 100-point rubric.",
    duration: "150 دقيقة",
    source: "https://platformengineering.org/blog/what-is-platform-engineering",
    prerequisitesAr: [
      "كل دروس الكورس من المنصة حتى القياسات والتشغيل.",
      "وقت تصميم وكتابة وثائق وملفات مثال.",
    ],
    prerequisitesEn: [
      "All course lessons from platform to metrics and operations.",
      "Time for design, documentation, and example files.",
    ],
    objectivesAr: [
      "تصميم IDP كامل لسياق شركة خيالية بقيود واقعية.",
      "رسم تخطيط مستودعات GitOps وبيئات وترويج.",
      "دمج أسرار وسياسات وكناري وملاحظة وكلفة.",
      "خارطة تبنٍّ مرحلية وقياسات نجاح ومعايير 100.",
    ],
    objectivesEn: [
      "Design a complete IDP for a fictional company context with realistic constraints.",
      "Draw a GitOps repository layout with environments and promotion.",
      "Integrate secrets, policies, canary, observability, and cost.",
      "Phase an adoption roadmap with success metrics and a 100-point rubric.",
    ],
    explanationAr: [
      "شركة «نور للتجارة» خيالية تمامًا: 120 مهندسًا في 14 فريقًا، 60 خدمة ويب وعامل خلفي، عنقود Kubernetes واحد سحابي وطموح عنقود ثانٍ لمنطقة أخرى، نشر يدوي متفرق وحوادث إصدار متكررة وفرق تشتكي انتظار بنية أيامًا. مهمتك تصميم منصة مطور داخلية وGitOps يناسب هذا الحجم والقيود، لا نسخ معمارية شركة عملاقة بعشرة آلاف مهندس. كل قرار معلل بسياق نور: حجمها وآلامها وميزانيتها المحدودة.",
      "تسليمك وثيقة تصميم وملفات مثال: مسارات ذهبية ثلاثة كحد أقصى بداية، كتالوج وقوالب، تخطيط مستودعات GitOps بمجلدات بيئات وترويج نفس قطعة، اختيار Argo CD أو Flux معلل، تغليف Helm أو Kustomize لكل فئة، أسرار بمرجع خزنة وشهادات آلية، سياسات ضوابط بتدرج، كناري للخدمات الحرجة، مؤشرات منصة وDORA وSPACE وتبنٍّ، وعزل مستأجرين وكلفة بميزانيات فرق.",
      "خارطة تبنٍّ مرحلية قلب التصميم الواقعي: ربع أول مسار ويب وفريقان صديقان، ربع ثانٍ أسرار وسياسات وترويج، ربع ثالث بنية ذاتية وكناري، مع قياسات قبل وبعد لكل مرحلة وبوابات قرار استمرار أو تعديل. معايير التقييم 100 نقطة في الدرس؛ صمم كأنك ستعرض على إدارة نور وتدافع عن كل كلفة وقرار أمام مهندسيها.",
      "الخلاصة العملية من تصميم منصة نور للتجارة الخيالية بثلاثة مسارات أن اختيار أداة GitOps معلل بسياق الشركة ليس تفصيلًا تقنيًا بل قرار منتج وتشغيل معًا: يؤثر في زمن إنشاء خدمة وتبنٍّ مسار ذهبي عبر أرباع وفي ثقة الفرق وفي كلفة الحوادث. احذر نسخ معمارية عملاقة لا تناسب حجم شركة متوسطة بتصميم يجعله مرئيًا بقياس أو ممنوعًا بضابط أو قابلًا للتراجع بخطوة موثقة، وراجع قرارك دوريًا لأن حجم الفرق والحركة والمخاطر يتغير فتتغير الإجابة الصحيحة معه. بلا مراجعة دورية يتحول قرار صائب اليوم إلى عادة ضارة غدًا.",
    ],
    explanationEn: [
      "'Noor Commerce' is an entirely fictional company: 120 engineers in 14 teams, 60 web and worker services, one cloud Kubernetes cluster with ambition for a second region, scattered manual deployment, repeated release incidents, and teams complaining of days waiting for infrastructure. Your task is designing an IDP and GitOps fitting this size and constraints, not copying a ten-thousand-engineer giant's architecture. Every decision is justified by Noor's context: its size, pains, and limited budget.",
      "Your delivery is a design document and example files: at most three initial golden paths, catalog and templates, a GitOps repository layout with environment folders and same-artifact promotion, a justified Argo CD or Flux choice, Helm or Kustomize packaging per category, vault-referenced secrets and automated certificates, guardrail policies with rollout, canary for critical services, platform, DORA, SPACE, and adoption metrics, and tenant isolation with team cost budgets.",
      "A phased adoption roadmap is realistic design's heart: quarter one a web path and two friendly teams, quarter two secrets, policies, and promotion, quarter three self-service infrastructure and canary, with before-and-after metrics per phase and continue-or-adjust decision gates. The 100-point rubric is in the lesson; design as if presenting to Noor's management and defending every cost and decision before its engineers.",
      "The practical summary from Noor Commerce's fictional platform design with three paths is that the GitOps tool choice justified by company context is not a technical detail but a product and operations decision together: it affects service creation time and golden-path adoption across quarters, team trust, and incident cost. Guard against copying a giant architecture unfit for a mid-size company with a design making it visible by measurement, prevented by a guardrail, or reversible by a documented step, and review your decision periodically because team size, traffic, and risk change, and the right answer changes with them. Without periodic review, today's correct decision becomes tomorrow's harmful habit.",
    ],
    sections: [
      {
        title: {
          ar: "تخطيط مستودعات GitOps لشركة نور",
          en: "GitOps repository layout for Noor Commerce",
        },
        paragraphs: {
          ar: [
            "الوصف التالي هيكل مستودع GitOps واحد بفرع رئيس ومجلدات تطبيقات وبيئات ومنصة، يناسب 60 خدمة و14 فريقًا بمراجعة مالكين لكل مجلد. مستودع واحد يرى فروق بيئات وخدمات جنبًا لجنب؛ إن كبرت الشركة لاحقًا يقسم بحدود فرق وصلاحيات موثقة لا بفوضى نسخ.",
            "لاحظ مجلد platform لسياسات وأسرار مرجعية وشهادات وتركيبات بنية، منفصلًا عن تطبيقات الفرق بمالكية فريق المنصة. حدود المجلدات حدود مسؤولية ومراجعة؛ من يعدل ماذا واضح من الهيكل وحده.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — اختيار أداة GitOps معلل بسياق الشركة — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "The descriptor below is one GitOps repository structure with a main branch and application, environment, and platform folders, fitting 60 services and 14 teams with owner review per folder. One repository sees environment and service differences side by side; if the company grows later it splits by documented team and permission boundaries, not copy chaos.",
            "Notice a platform folder for policies, secret references, certificates, and infrastructure compositions, separate from team applications under platform-team ownership. Folder boundaries are responsibility and review boundaries; who edits what is clear from structure alone.",
            "Try it yourself now: change one value in the example above — the GitOps tool choice justified by company context — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# تخطيط مستودع GitOps لشركة نور الخيالية\nrepository: noor-gitops\nbranch: main\nlayout:\n  apps:                    # تطبيقات فرق ببيئات مجلدات\n    payments: [dev, staging, production]\n    search: [dev, staging, production]\n    notifications: [dev, staging, production]\n  platform:                # ملكية فريق المنصة\n    policies: [require-limits, require-owner]\n    secrets-refs: [payments-db, search-api]\n    certificates: [payments-tls]\n    compositions: [postgres, queue]\n  catalog:\n    templates: [web-service, worker, scheduled-job]\nowners:\n  apps: فرق التطبيق بمراجعة مجلداتها\n  platform: platform-team",
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput:
            "repo=noor-gitops apps=3 platform=4 areas (تحقق YAML محلي؛ تصميم موثق)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "حدود مجلدات حدود مسؤولية",
            en: "Folder boundaries are responsibility boundaries",
          },
          body: {
            ar: "من يعدل ماذا واضح من هيكل المستودع وحده.",
            en: "Who edits what is clear from the repository structure alone.",
          },
        },
      },
      {
        title: {
          ar: "معايير تقييم المشروع الختامي 100 نقطة",
          en: "Capstone rubric, 100 points",
        },
        paragraphs: {
          ar: [
            "قيّم تصميمك: سياق ومسارات ذهبية وكتالوج 20 نقطة؛ GitOps وترويج وتغليف معلل 25؛ أسرار وسياسات وكناري وعزل وكلفة 25؛ ملاحظة وقياسات DORA وSPACE وتبنٍّ 15؛ خارطة تبنٍّ مرحلية وتشغيل ودعم 15. المجموع 100. قرار بلا تعليل سياق يخسر نصف بند؛ سر صريح في ملف مثال يصفر جزء الأسرار.",
            "الكود التالي يحسب درجة مثال ويطبع حكم جاهزية عرض للإدارة. اكتب أضعف بندين وخطتي تحسين قبل التسليم؛ مصمم يعرف ضعف تصميمه أثق ممن يدعي كمالًا.",
            "جرّب بنفسك الآن: غيّر قيمة واحدة في المثال السابق — اختيار أداة GitOps معلل بسياق الشركة — وتوقع النتيجة كتابة قبل أي تنفيذ، ثم قارن توقعك بالمخرجات الموثقة أو المحسوبة. التوقع المكتوب قبل الرؤية هو ما يحول القراءة إلى تعلم، ويكشف فجوات فهمك بدقة بدل إحساس عام بالألفة. وإن خالف الواقع توقعك، فتلك أثمن لحظة في الدرس: اسأل لماذا، وعدّل نموذجك الذهني، ووثق الفرق بجملة واحدة.",
          ],
          en: [
            "Score your design: context, golden paths, and catalog 20 points; justified GitOps, promotion, and packaging 25; secrets, policies, canary, isolation, and cost 25; observability and DORA, SPACE, and adoption metrics 15; phased adoption roadmap, operations, and support 15. Total 100. A decision without context justification loses half its item; a plain secret in an example file zeroes the secrets part.",
            "The code below totals an example score and prints a management-presentation readiness verdict. Write your two weakest items and improvement plans before delivery; a designer knowing their design's weakness is more trustworthy than one claiming perfection.",
            "Try it yourself now: change one value in the example above — the GitOps tool choice justified by company context — and write your predicted result before any execution, then compare with the documented or computed output. A prediction written before seeing is what turns reading into learning and exposes understanding gaps precisely instead of a general feeling of familiarity. If reality contradicts your prediction, that is the lesson's most valuable moment: ask why, update your mental model, and document the difference in one sentence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقييم مشروع ختامي من 100 نقطة\nscores = {"context_paths": 18, "gitops": 22, "security": 23, "metrics": 13, "roadmap": 14}\ntotal = sum(scores.values())\nprint(f"total={total}/100 verdict={\'present\' if total >= 85 else \'improve\'}")',
          explanation: {
            ar: "اقرأ الكود سطرًا سطرًا مع التعليقات العربية، وقارن المخرجات المتوقعة بما تراه فعلًا عند التجربة أو التحقق.",
            en: "Read the code line by line with its comments, and compare the expected output with what you actually see when trying or validating it.",
          },
          expectedOutput: "total=90/100 verdict=present",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "علل كل قرار بسياق نور",
            en: "Justify every decision by Noor's context",
          },
          body: {
            ar: "حجم وآلام وميزانية شركة خيالية معلنة تحكم التصميم.",
            en: "Justify by a stated fictional company's size, pains, and budget governing the design.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: مراحل تبنٍّ نور",
          en: "Decision table: Noor adoption phases",
        },
        headers: {
          ar: ["الربع", "التركيز", "قياس بوابة استمرار"],
          en: ["Quarter", "Focus", "Continue-gate metric"],
        },
        rows: [
          {
            cellsAr: [
              "الأول",
              "مسار ويب وكتالوج وفريقان صديقان",
              "إنشاء خدمة من أيام لساعات",
            ],
            cellsEn: [
              "First",
              "Web path, catalog, two friendly teams",
              "Service creation from days to hours",
            ],
          },
          {
            cellsAr: [
              "الثاني",
              "أسرار وسياسات وترويج بيئات",
              "لا أسرار في Git وفشل تغيير ينخفض",
            ],
            cellsEn: [
              "Second",
              "Secrets, policies, environment promotion",
              "No secrets in Git, change failure falls",
            ],
          },
          {
            cellsAr: [
              "الثالث",
              "بنية ذاتية وكناري حرج",
              "توفيق دقائق وتراجع آلي مجرب",
            ],
            cellsEn: [
              "Third",
              "Self-service infrastructure, critical canary",
              "Provisioning in minutes, rehearsed auto-rollback",
            ],
          },
          {
            cellsAr: [
              "الرابع",
              "توسيع تبنٍّ وعزل وكلفة",
              "تبنٍّ طوعي ورضا وميزانيات فرق",
            ],
            cellsEn: [
              "Fourth",
              "Adoption expansion, isolation, cost",
              "Voluntary adoption, satisfaction, team budgets",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معمارية عملاقة لشركة متوسطة",
          en: "Mistake: giant architecture for a mid-size company",
        },
        body: {
          ar: "تعقيد بلا حجم يبرره دين تشغيل؛ صمم لسياق نور المعلن.",
          en: "Complexity without justifying size is operational debt; design for Noor's stated context.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل شيء في الربع الأول",
          en: "Mistake: everything in quarter one",
        },
        body: {
          ar: "انفجار نطاق يقتل تبنيًا؛ مراحل ببوابات قياس استمرار.",
          en: "Scope explosion kills adoption; phases with measurement continue-gates.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصميم بلا كلفة وتشغيل",
          en: "Mistake: design without cost and operations",
        },
        body: {
          ar: "مناوبة وتمويل ودعم وكلفة سحابة جزء من التصميم لا ملحق.",
          en: "On-call, funding, support, and cloud cost are part of design, not an appendix.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين المشروع الختامي الأساسي",
          en: "Core capstone exercise",
        },
        prompt: {
          ar: "سلّم وثيقة تصميم IDP وGitOps لشركة نور الخيالية وملفات مثال: ثلاثة مسارات، تخطيط مستودع، اختيار أدوات معلل، أسرار وسياسات وكناري، قياسات، وخارطة أربعة أرباع. أرفق تقييمك من 100 وأضعف بندين.",
          en: "Deliver an IDP and GitOps design document and example files for fictional Noor Commerce: three paths, repository layout, justified tool choices, secrets, policies, canary, metrics, and a four-quarter roadmap. Attach your score out of 100 and two weakest items.",
        },
        requirements: {
          ar: [
            "قرارات معللة بسياق نور",
            "ملفات مثال متسقة بلا سر صريح",
            "خارطة مرحلية بقياسات بوابات",
          ],
          en: [
            "Decisions justified by Noor's context",
            "Consistent example files, no plain secret",
            "Phased roadmap with gate metrics",
          ],
        },
        hint: {
          ar: "ابدأ بآلام نور وحجمها لا بقائمة أدوات.",
          en: "Start with Noor's pains and size, not a tool list.",
        },
        solution: {
          language: "yaml",
          code: "# ملخص تصميم نور: قرارات معللة بسياق\ncompany: Noor Commerce (fictional)\nengineers: 120\nteams: 14\nservices: 60\ngolden_paths: [web-service, worker, scheduled-job]\ngitops_tool: Argo CD  # واجهة لفرق كثيرة قليلة خبرة عنقود\npackaging: {own: kustomize, third_party: helm}\nsecrets: external-secrets-vault-refs\ncanary: critical-services-only",
          explanation: {
            ar: "قرارات مضغوطة معللة بحجم وخبرة شركة خيالية معلنة.",
            en: "Compressed decisions justified by a stated fictional company's size and expertise.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: دفاع أمام إدارة",
          en: "Exercise: defense before management",
        },
        prompt: {
          ar: "اكتب فقرة دفاع عن كلفة فريق منصة ثلاثة مهندسين لنور: ألم حالي بأرقام، وفورات زمن متوقعة، مخاطر بلا منصة، وقياس نجاح بعد ربعين يبرر الاستمرار أو الإيقاف.",
          en: "Write a defense paragraph for a three-engineer platform team at Noor: current pain in numbers, expected time savings, risks without a platform, and a two-quarter success metric justifying continuation or shutdown.",
        },
        requirements: {
          ar: ["ألم ووفورات بأرقام", "قياس استمرار أو إيقاف واضح"],
          en: [
            "Pain and savings in numbers",
            "Clear continue-or-shutdown metric",
          ],
        },
        hint: {
          ar: "إدارة تقتنع بأرقام وبوابة قرار لا بحماس أدوات.",
          en: "Management is persuaded by numbers and a decision gate, not tool enthusiasm.",
        },
        solution: {
          language: "text",
          code: "اليوم إنشاء خدمة أسبوع وانتظار بنية ثلاثة أيام وحوادث إصدار شهرية\nفريق منصة ثلاثة يبني مسارًا يخفض إنشاء خدمة لساعات وتوفيقًا لدقائق\nبعد ربعين: تبنٍّ طوعي 50% ورضا 4 من 5 أو نعيد تقييم الاستثمار\nبلا منصة تتضاعف آلام 14 فريقًا مع كل خدمة جديدة",
          explanation: {
            ar: "دفاع بألم رقمي ووفورات وبوابة قرار قابلة للقياس.",
            en: "A defense with numeric pain, savings, and a measurable decision gate.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تصميم يناسب سياق شركة خيالية معلن لا عملاقًا منسوخًا.",
      "ثلاثة مسارات بداية وتخطيط مستودع بحدود مسؤولية.",
      "أدوات معللة وأسرار مرجعية وسياسات وكناري حرج.",
      "قياسات متوازنة وخارطة تبنٍّ ببوابات استمرار.",
      "معايير 100 وأضعف بندين معروفان قبل العرض.",
    ],
    takeawaysEn: [
      "Design fits a stated fictional company context, not a copied giant.",
      "Three initial paths and a repository layout with responsibility boundaries.",
      "Justified tools, referenced secrets, policies, and critical canary.",
      "Balanced metrics and an adoption roadmap with continue-gates.",
      "A 100-point rubric and two known weakest items before presenting.",
    ],
    glossary: [
      {
        term: "المشروع الختامي (Capstone)",
        definition: {
          ar: "تصميم شامل يجمع مهارات كورس كامل في سياق واحد.",
          en: "A comprehensive design combining a whole course's skills in one context.",
        },
      },
      {
        term: "بوابة قرار (Decision Gate)",
        definition: {
          ar: "قياس مرحلة يبرر استمرارًا أو تعديلًا أو إيقافًا.",
          en: "A phase metric justifying continuation, adjustment, or shutdown.",
        },
      },
      {
        term: "تعليل السياق (Context Justification)",
        definition: {
          ar: "ربط قرار بحجم وآلام وقيود شركة محددة.",
          en: "Binding a decision to a specific company's size, pains, and constraints.",
        },
      },
      {
        term: "فريق صديق (Friendly Team)",
        definition: {
          ar: "فريق مبكر يجرب مسارًا ويعطي تغذية راجعة صريحة.",
          en: "An early team piloting a path and giving honest feedback.",
        },
      },
      {
        term: "انفجار النطاق (Scope Explosion)",
        definition: {
          ar: "توسع مشروع بلا مراحل حتى ينهار تبنيه.",
          en: "Project expansion without phases until adoption collapses.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# درجات مشروع ختامي مثال\nparts = [18, 22, 23, 13, 14]\nprint(f"total={sum(parts)}/100")',
    quiz: [
      {
        questionAr: "تصميم نور نسخ معمارية شركة عشرة آلاف مهندس. الحكم؟",
        questionEn:
          "Noor's design copied a ten-thousand-engineer company's architecture. Verdict?",
        optionsAr: [
          "تعقيد بلا حجم يبرره؛ صمم لسياق معلن محدد",
          "نضج مبكر يوفر إعادة تصميم مستقبلية مكلفة حتمًا",
          "طموح مشروع يجب الاحتفال به دون أي تحفظ عملي",
          "دليل أن الأدوات الكثيرة تعني منصة ناجحة دائمًا",
        ],
        optionsEn: [
          "Complexity without justifying size; design for a stated specific context",
          "Early maturity saving costly future redesign necessarily in all cases without any exception",
          "A legitimate ambition to celebrate with no practical reservation",
          "Proof many tools always mean a successful platform",
        ],
        answer: 0,
        explanationAr: "السياق يحكم التصميم.",
        explanationEn: "Context governs design.",
      },
      {
        questionAr: "خارطة تبنٍّ كل شيء في ربع واحد. الخطر الأبرز؟",
        questionEn:
          "An adoption roadmap with everything in one quarter. Biggest risk?",
        optionsAr: [
          "سرعة مفرطة تربك المنافسين في السوق المحلي فقط",
          "انفجار نطاق يقتل تبنيًا وثقة قبل أول نجاح",
          "قياسات كثيرة جدًا تخفي تقدم الفرق الحقيقي",
          "وثائق طويلة لا يقرأها مديرو الشركة المشغولون",
        ],
        optionsEn: [
          "Excessive speed confusing local-market competitors only in all cases without any exception",
          "Scope explosion killing adoption and trust before first success",
          "Too many metrics hiding teams' real progress",
          "Long documentation busy company managers never read",
        ],
        answer: 1,
        explanationAr: "مراحل ببوابات قياس تحمي التبني.",
        explanationEn: "Phases with measurement gates protect adoption.",
      },
      {
        questionAr: "قرار أداة GitOps في تصميم نور يحتاج؟",
        questionEn: "A GitOps tool decision in Noor's design needs?",
        optionsAr: [
          "اسم الأداة الأشهر في السوق دون أي سياق محلي",
          "عدد نجوم مستودع الأداة وشكل شعارها الرسمي",
          "تعليلًا بحجم فرق وخبرة عنقود وحدود دعم",
          "وعدًا بأن الأداة تلغي كل حوادث الإصدار نهائيًا",
        ],
        optionsEn: [
          "The most famous market tool name with no local context in all cases without any exception",
          "Tool repository star count and shape of its official logo",
          "Justification by team size, cluster expertise, and support boundaries",
          "A promise the tool eliminates all release incidents permanently",
        ],
        answer: 2,
        explanationAr: "تعليل سياق لا شهرة.",
        explanationEn: "Context justification, not fame.",
      },
      {
        questionAr: "بوابة استمرار بعد ربعين في تصميم ناضج تعني؟",
        questionEn:
          "A continue-gate after two quarters in a mature design means?",
        optionsAr: [
          "إيقافًا تلقائيًا للمنصة مهما كانت النتائج المحققة",
          "اجتماعًا احتفاليًا بلا أرقام ولا قرارات ملزمة",
          "نقل فريق المنصة كله لمهام أخرى فورًا حتمًا",
          "قياس تبنٍّ ورضا يبرر استمرارًا أو تعديلًا أو إيقافًا",
        ],
        optionsEn: [
          "Automatic platform shutdown whatever results were achieved in all cases without any exception",
          "A celebratory meeting with no numbers or binding decisions",
          "Moving the whole platform team to other tasks immediately necessarily",
          "Adoption and satisfaction measurement justifying continue, adjust, or stop",
        ],
        answer: 3,
        explanationAr: "قياس يحكم استثمارًا.",
        explanationEn: "Measurement governs investment.",
      },
    ],
  },
];
