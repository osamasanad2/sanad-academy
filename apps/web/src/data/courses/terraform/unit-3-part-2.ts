import type { CourseLesson } from "@/data/course-types";

export const terraformUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "multi-environment-architecture",
    titleAr:
      "معمارية متعددة البيئات: حدود ونصف قطر انفجار وكلفة (Multi-environment architecture)",
    titleEn:
      "Multi-environment architecture: boundaries, blast radius, and cost",
    summaryAr:
      "تصميم بنية تنمو بلا فوضى: تقسيم حالة بحدود مسؤولية ونصف قطر انفجار (Blast Radius)، وحسابات وبيئات منفصلة، وتخطيط مجلدات ووحدات منصة، وحوكمة تسمية ووسوم وكلفة، وأدوات تنسيق مثل Terragrunt وStacks ومتى تحتاجها فعلًا.",
    summaryEn:
      "Designing infrastructure that grows without chaos: state partitioning by responsibility boundary and blast radius, separate accounts and environments, folder and module platform layout, naming, tagging, and cost governance, and orchestration tools like Terragrunt and Stacks and when you truly need them.",
    duration: "65 دقيقة",
    source:
      "https://developer.hashicorp.com/terraform/language/modules/develop/composition",
    prerequisitesAr: [
      "CI/CD بترقية بيئات وكشف انحراف مجدول.",
      "وحدات منصة آمنة افتراضيًا وعقود مستقرة.",
      "حالة بعيدة مقفلة وحسابات منفصلة للإنتاج.",
    ],
    prerequisitesEn: [
      "CI/CD with environment promotion and scheduled drift detection.",
      "Secure-by-default platform modules with stable contracts.",
      "Locked remote state and separate production accounts.",
    ],
    objectivesAr: [
      "تقسيم حالة بحدود مسؤولية وتغير وتيرة.",
      "تقدير نصف قطر انفجار تغيير أو حادث.",
      "تخطيط مجلدات بيئات ووحدات بلا تكرار كود.",
      "حوكمة تسمية ووسوم وكلفة قابلة للتدقيق.",
      "الحكم على أدوات تنسيق إضافية بلا تعقيد مبكر.",
    ],
    objectivesEn: [
      "Partition state by responsibility and change-frequency boundaries.",
      "Estimate blast radius of a change or incident.",
      "Lay out environment folders and modules without code repetition.",
      "Govern naming, tagging, and cost auditably.",
      "Judge extra orchestration tools without premature complexity.",
    ],
    explanationAr: [
      "حالة واحدة عملاقة لكل شيء تعني خطة بطيئة ونصف قطر انفجار (Blast Radius) هائل: خطأ شبكة يهدد قواعد وخدمات وDNS معًا، ومهندسان يتصارعان على قفل واحد، ومراجعة خطة مستحيلة الحجم. تقسيم الحالة بحدود مسؤولية وتيرة تغيير: شبكة أساسية نادرًا ما تتغير، وخدمات تتغير أسبوعيًا، وبيانات بحماية قصوى. كل حالة أصغر خطة أسرع ومراجعة أوضح وضرر محصور.",
      "حدود تقسيم جيدة تتبع ملكية فرق ودورة حياة: منصة تملك شبكة وهوية، وفريق منتج يملك خدمته، وبيانات بمالك وصلاحيات خاصة. تواصل الحالات بمخرجات منشورة تقرأ كمصادر بيانات بعيدة أو قيم تمرر بوعي، لا بمراجع خفية تعيد ربط كل شيء. اقتران صريح قليل خير من رسم عملاق واحد يتحرك كله معًا أو لا يتحرك.",
      "تخطيط مجلدات ناضج: وحدات منصة مشتركة بإصدارات، ومجلدات بيئات رفيعة تستدعي وحدات بمدخلات وخلفية واعتماد منفصل، وملفات متغيرات معلنة الفروق. لا نسخ كود بين بيئات ولا فروع طويلة لكل بيئة؛ نفس وحدات مثبتة وبيانات مختلفة. مجلد بيئة يتجاوز مئات الأسطر علامة منطق يجب أن يصعد وحدة منصة أو ينقسم حالة.",
      "حوكمة تسمية ووسوم وكلفة من اليوم الأول: بادئة مشروع وبيئة ومالك ومركز كلفة على كل مورد، وسياسات ترفض بلا وسوم، وتقارير كلفة بوسوم تكشف هدرًا وموارد يتيمة. أدوات تنسيق كـTerragrunt تقلل تكرار إعداد خلفية واعتماديات بين حالات كثيرة، وStacks في HCP تنسق مكونات مترابطة؛ قيمتها عند عشرات الحالات، وعبؤها تعقيد مبكر عند ثلاث. قس ألمك قبل شراء طبقة تجريد جديدة.",
    ],
    explanationEn: [
      "One giant state for everything means slow plans and a huge blast radius: a network error threatens databases, services, and DNS together, two engineers fight over one lock, and plan review is impossibly large. Partition state by responsibility and change-frequency boundaries: core network rarely changing, services changing weekly, data with maximum protection. Each smaller state means faster plans, clearer review, and contained damage.",
      "Good partition boundaries follow team ownership and lifecycle: platform owns network and identity, a product team owns its service, data has its owner and special permissions. States communicate through published outputs read as remote data sources or consciously passed values, not hidden references rebinding everything. Little explicit coupling beats one giant graph moving all together or not at all.",
      "A mature folder layout: shared platform modules with versions, thin environment folders calling modules with separate inputs, backend, and credentials, and declared difference variable files. No code copying between environments and no long branches per environment; same pinned modules, different data. An environment folder exceeding hundreds of lines signals logic that should rise into a platform module or split into its own state.",
      "Naming, tagging, and cost governance from day one: project, environment, owner, and cost-centre prefix on every resource, policies rejecting untagged resources, and tag-based cost reports exposing waste and orphans. Orchestration tools like Terragrunt reduce backend-configuration repetition and dependencies across many states, and HCP Stacks coordinate interrelated components; their value appears at dozens of states, their burden is premature complexity at three. Measure your pain before buying a new abstraction layer.",
    ],
    sections: [
      {
        title: {
          ar: "تقسيم حالة بحدود مسؤولية (State partitioning by responsibility)",
          en: "State partitioning by responsibility",
        },
        paragraphs: {
          ar: [
            "ثلاث حالات بملاك وتيرتين: شبكة وهوية منصة تتغير نادرًا بحماية عالية، وخدمات منتج تتغير أسبوعيًا بسرعة، وبيانات بصلاحيات ونسخ وحماية قصوى. خطأ خدمة لا يهدد شبكة، وتغيير شبكة يراجع ببطء مقصود، وقفل كل حالة مستقل فيعمل فريقان بلا تصارع. نصف قطر انفجار كل تغيير معروف قبل تنفيذه.",
            "تواصل بين الحالات بمخرجات منشورة: خدمة تقرأ معرفات شبكة من حالة منصة كمصدر بيانات بعيد بصلاحية قراءة محدودة. عقد منشور مستقر لا مرجع داخلي هش؛ تغيير داخل حالة منصة لا يكسر خدمة ما دام العقد ثابتًا. حدود صريحة قليلة خير من اقتران خفي واسع.",
          ],
          en: [
            "Three states with owners and tempos: platform network and identity changing rarely with high protection, product services changing weekly at speed, and data with maximum permissions, backups, and protection. A service error does not threaten the network, a network change reviews with deliberate slowness, and each state's lock is independent so two teams work without contention. Every change's blast radius is known before execution.",
            "States communicate through published outputs: a service reads network IDs from platform state as a remote data source with limited read permission. A stable published contract, not a fragile internal reference; interior platform change does not break the service while the contract holds. Few explicit boundaries beat wide hidden coupling.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Partitioned states, separate locks, owners, tempos:\n#   platform/  network + identity   (rare change, high protection)\n#   services/  app + balancer       (weekly change, product team)\n#   data/      database + backups   (maximum protection, data owner)\n# Services read platform outputs via remote state data source (read-only).\n# A service mistake cannot plan against network or database state.",
          explanation: {
            ar: "حالات مقسمة بملاك وتيرة وحماية ونصف قطر انفجار محصور.",
            en: "Partitioned states by owner, tempo, protection, and contained blast radius.",
          },
          expectedOutput: "3 states, 3 locks, blast radius known per change",
        },
        table: {
          title: {
            ar: "جدول إرشاد: أين يرسم حد حالة؟ (Decision guide: where to draw a state boundary?)",
            en: "Decision guide: where to draw a state boundary?",
          },
          headers: {
            ar: ["العامل", "حد أقوى عند", "مثال"],
            en: ["Factor", "Stronger boundary when", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "تيرة تغيير مختلفة جذريًا",
                "فصل حالات",
                "شبكة نادرة وخدمة أسبوعية",
              ],
              cellsEn: [
                "Radically different change tempo",
                "Separate states",
                "Rare network, weekly service",
              ],
            },
            {
              cellsAr: [
                "مالك فريق مختلف",
                "فصل حالات وصلاحيات",
                "منصة ومنتج وبيانات",
              ],
              cellsEn: [
                "Different team owner",
                "Separate states and permissions",
                "Platform, product, data",
              ],
            },
            {
              cellsAr: [
                "حماية وامتثال خاص",
                "فصل حساب وحالة",
                "بيانات إنتاج حساسة",
              ],
              cellsEn: [
                "Special protection and compliance",
                "Separate account and state",
                "Sensitive production data",
              ],
            },
            {
              cellsAr: [
                "تغير معًا دائمًا بمالك واحد",
                "حالة واحدة",
                "خدمة وموازنها وسجلاتها",
              ],
              cellsEn: [
                "Always change together, one owner",
                "One state",
                "Service, its balancer, its logs",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حدود ملكية لا حدود تقنية فقط (Tip: ownership boundaries, not only technical)",
            en: "Tip: ownership boundaries, not only technical",
          },
          body: {
            ar: "حالة بلا مالك واضح تتعفن؛ كل تقسيم يجيب من يراجع ومن يناوب ومن يدفع كلفة.",
            en: "A state with no clear owner rots; every partition answers who reviews, who is on call, and who pays cost.",
          },
        },
      },
      {
        title: {
          ar: "تخطيط مجلدات رفيعة ووحدات منصة (Thin folders and platform modules)",
          en: "Thin folders and platform modules",
        },
        paragraphs: {
          ar: [
            "مجلد بيئة رفيع يستدعي وحدات منصة مثبتة الإصدار بمدخلات بيئة وخلفية واعتماد منفصلين، فتتطابق بيئات بنية وتختلف أحجامًا وحدودًا. منطق متكرر يصعد وحدة، وفروق تبقى بيانات معلنة. مراجعة بيئة جديدة قراءة مدخلات لا مطاردة كود منسوخ انحرف عبر سنوات.",
            "إصدار وحدة منصة يرقى عبر بيئات بترتيب: تطوير يختبر، واختبار يؤكد، وإنتاج يعتمد بعد خطة مراجعة. ترقية كل البيئات دفعة واحدة بلا مرحلة اختبار تلغي قيمة الفصل. سجل ترقيات وحدة وملاحظات كسر عقد يجعل منصة داخلية منتجًا موثوقًا لفرق منتج لا صندوقًا غامضًا.",
          ],
          en: [
            "A thin environment folder calls version-pinned platform modules with separate environment inputs, backend, and credentials, so environments match in structure and differ in sizes and boundaries. Repeated logic rises into a module; differences stay declared data. Reviewing a new environment is reading inputs, not chasing copied code drifted over years.",
            "A platform module version promotes across environments in order: development tests, staging confirms, production adopts after a reviewed plan. Upgrading all environments at once with no test stage cancels separation value. A module upgrade record and contract-break notes make the internal platform a trusted product for product teams, not a mysterious box.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "repo/\n  modules/            # platform modules, versioned, tested, README contracts\n    network/  service/  data/  secure-bucket/\n  envs/\n    dev/      main.tf (thin)  dev.tfvars      backend: dev account\n    staging/  main.tf (thin)  staging.tfvars  backend: staging account\n    prod/     main.tf (thin)  prod.tfvars     backend: prod account\n# Same pinned modules everywhere; differences are declared data only.",
          explanation: {
            ar: "مجلدات بيئة رفيعة ووحدات منصة مثبتة بلا نسخ كود منحرِف.",
            en: "Thin environment folders and pinned platform modules with no drifting copied code.",
          },
          expectedOutput:
            "3 environments, same modules, separate accounts and states",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مجلد بيئة ضخم علامة تحذير (Note: a huge environment folder is a warning sign)",
            en: "Note: a huge environment folder is a warning sign",
          },
          body: {
            ar: "منطق مئات الأسطر في بيئة واحدة يعني وحدة منصة ناقصة أو حالة يجب تقسيمها بحد مسؤولية.",
            en: "Hundreds of lines of logic in one environment mean a missing platform module or a state to partition by responsibility.",
          },
        },
      },
      {
        title: {
          ar: "كلفة ووسوم وتنسيق بلا إفراط (Cost, tags, and orchestration without excess)",
          en: "Cost, tags, and orchestration without excess",
        },
        paragraphs: {
          ar: [
            "وسوم مالك وبيئة ومركز كلفة على كل مورد وسياسة ترفض بلا وسوم تجعل تقارير كلفة صادقة: خدمة تلتهم ميزانية، وبيئة تدريب منسية تعمل ليلًا، وموارد يتيمة بلا مالك. كلفة بنية كود تراجع في طلب سحب بتقدير تغيير قبل تطبيق، لا فاتورة مفاجئة آخر شهر. مهندس يرى كلفة قراره يصمم بوعي اقتصادي.",
            "أدوات تنسيق حالات كثيرة كـTerragrunt تولّد إعدادات خلفية ومزود متكررة وتدير اعتماديات ترتيب بين حالات، وStacks تنسق مكونات بإصدارات وترقية. عند ثلاث حالات هي تعقيد يتعلم ويصان بلا ألم يقابله؛ عند ثلاثين حالة بلا تنسيق هي فوضى يدوية. قرار أداة يقاس بعدد حالات وألم تكرار فعلي لا بريق تقنية.",
          ],
          en: [
            "Owner, environment, and cost-centre tags on every resource and a policy rejecting untagged resources make cost reports truthful: a service devouring budget, a forgotten training environment running nightly, orphan resources with no owner. Infrastructure-as-code cost reviews in the pull request with change estimates before apply, not a surprise month-end bill. An engineer seeing decision cost designs with economic awareness.",
            "Many-state orchestration tools like Terragrunt generate repeated backend and provider configuration and manage ordering dependencies across states, and Stacks coordinate components with versions and promotion. At three states they are complexity learned and maintained with no matching pain; at thirty uncoordinated states they prevent manual chaos. A tool decision is measured by state count and actual repetition pain, not technology shine.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Cost governance shape:\n# tags on everything: Project, Environment, Owner, CostCenter, ManagedBy\n# policy: reject plan with untagged resources (educational message)\n# PR comment: estimated monthly cost change (+$42) before merge\n# monthly report by Owner/CostCenter; orphans without owner investigated\n# Orchestration decision: count states + repetition pain, then choose.",
          explanation: {
            ar: "وسوم وكلفة مراجعة قبل دمج وتنسيق يقاس بالألم الفعلي.",
            en: "Tags and cost reviewed before merge; orchestration measured by actual pain.",
          },
          expectedOutput:
            "Estimated cost change: +$42/month (reviewed before merge)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: طبقة تجريد قبل ألم حقيقي (Warning: an abstraction layer before real pain)",
            en: "Warning: an abstraction layer before real pain",
          },
          body: {
            ar: "أداة تنسيق لثلاث حالات تعقيد يصان بلا مقابل؛ قس عدد حالات وتكرارًا فعليًا قبل اعتمادها.",
            en: "An orchestration tool for three states is maintained complexity with no return; measure state count and actual repetition before adopting.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة عملاقة لكل شيء (Mistake: one giant state for everything)",
          en: "Mistake: one giant state for everything",
        },
        body: {
          ar: "خطة بطيئة وقفل متصارع ونصف قطر انفجار هائل ومراجعة مستحيلة؛ قسّم بمسؤولية وتيرة ومالك.",
          en: "Slow plans, contended lock, huge blast radius, impossible review; partition by responsibility, tempo, and owner.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ كود بين بيئات (Mistake: copying code between environments)",
          en: "Mistake: copying code between environments",
        },
        body: {
          ar: "نسخ تنحرف بصمت حتى لا تشبه بيئة اختبار إنتاجًا؛ وحدات مثبتة وفروق بيانات معلنة.",
          en: "Copies drift silently until staging no longer resembles production; pinned modules and declared data differences.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: موارد بلا وسوم مالك وكلفة (Mistake: resources without owner and cost tags)",
          en: "Mistake: resources without owner and cost tags",
        },
        body: {
          ar: "يتامى وفواتير غامضة وهدر صامت؛ سياسة وسوم إلزامية من اليوم الأول بلا استثناء صامت.",
          en: "Orphans, mysterious bills, silent waste; mandatory tagging policy from day one with no silent exception.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رسم حدود حالات (Exercise: draw state boundaries)",
          en: "Exercise: draw state boundaries",
        },
        prompt: {
          ar: "منصة فيها شبكة وهوية وخدمتان وقاعدة بيانات وDNS: اقترح تقسيم حالات بملاك وتيرة وحماية وعقود مخرجات.",
          en: "A platform with network, identity, two services, database, and DNS: propose state partitioning by owner, tempo, protection, and output contracts.",
        },
        requirements: {
          ar: [
            "مبرر كل حد بمالك أو تيرة أو حماية.",
            "عقود مخرجات بين حالات صريحة قليلة.",
          ],
          en: [
            "Every boundary justified by owner, tempo, or protection.",
            "Few explicit output contracts between states.",
          ],
        },
        hint: {
          ar: "ما يتغير معًا بمالك واحد يبقى معًا غالبًا.",
          en: "What changes together under one owner usually stays together.",
        },
        solution: {
          language: "bash",
          code: "# platform state: network + identity + DNS (rare, platform team)\n# service-a state / service-b state: weekly, product teams, read platform outputs\n# data state: database + backups (data owner, max protection, separate account)\n# Contracts: platform publishes vpc_id/subnets; data publishes endpoint (sensitive).",
          explanation: {
            ar: "تقسيم بمسؤولية وتيرة وحماية وعقود منشورة قليلة.",
            en: "Partitioning by responsibility, tempo, protection, and few published contracts.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق كلفة ووسوم (Exercise: cost and tagging audit)",
          en: "Exercise: cost and tagging audit",
        },
        prompt: {
          ar: "صمم سياسة وسوم إلزامية وتقرير كلفة شهري بمالك ومركز كلفة وإجراء موارد يتيمة بمهلة.",
          en: "Design a mandatory tagging policy, monthly cost report by owner and cost centre, and an orphan-resource procedure with deadline.",
        },
        requirements: {
          ar: [
            "سياسة ترفض بلا وسوم برسالة تعليمية.",
            "إجراء يتامى بمالك ومهلة وحذف مقصود.",
          ],
          en: [
            "Policy rejecting untagged with educational message.",
            "Orphan procedure with owner, deadline, and deliberate deletion.",
          ],
        },
        hint: {
          ar: "كلفة تراجع قبل دمج لا فاتورة مفاجئة آخر شهر.",
          en: "Cost reviewed before merge, not a surprise month-end bill.",
        },
        solution: {
          language: "bash",
          code: "# Policy: deny plan resources missing Owner/Environment/CostCenter tags.\n# PR comment: estimated monthly delta before merge.\n# Monthly: cost by Owner + CostCenter; untagged/orphan list to owners,\n# 14-day deadline to adopt with tags or delete deliberately.",
          explanation: {
            ar: "حوكمة وسوم وكلفة بسياسة وتقرير وإجراء يتامى موقوت.",
            en: "Tagging and cost governance with policy, report, and timed orphan procedure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تقسيم حالة بمسؤولية وتيرة ومالك وحماية.",
      "نصف قطر انفجار معروف قبل كل تغيير.",
      "مجلدات بيئة رفيعة ووحدات منصة مثبتة.",
      "وسوم وكلفة حوكمة من اليوم الأول.",
      "تنسيق إضافي يقاس بألم فعلي لا بريق.",
    ],
    takeawaysEn: [
      "Partition state by responsibility, tempo, owner, protection.",
      "Blast radius known before every change.",
      "Thin environment folders and pinned platform modules.",
      "Tagging and cost governance from day one.",
      "Extra orchestration measured by actual pain, not shine.",
    ],
    glossary: [
      {
        term: "نصف قطر انفجار (Blast Radius)",
        definition: {
          ar: "نصف قطر انفجار: مدى ضرر تغيير أو حادث محتمل.",
          en: "Scope of damage from a change or incident.",
        },
      },
      {
        term: "تقسيم حالة (State Partitioning)",
        definition: {
          ar: "تقسيم حالة: حالات أصغر بحدود مسؤولية وملاك.",
          en: "Smaller states with responsibility and owner boundaries.",
        },
      },
      {
        term: "وحدة منصة (Platform Module)",
        definition: {
          ar: "وحدة منصة: نمط آمن موحد تستهلكه فرق منتج.",
          en: "A unified safe pattern product teams consume.",
        },
      },
      {
        term: "مركز كلفة (Cost Centre)",
        definition: {
          ar: "مركز كلفة: وسم محاسبي يربط موردًا بميزانية مالك.",
          en: "An accounting tag linking a resource to an owner budget.",
        },
      },
      {
        term: "تنسيق حالات (State Orchestration)",
        definition: {
          ar: "تنسيق حالات: ترتيب وإعداد حالات كثيرة مترابطة آليًا.",
          en: "Automated ordering and configuration of many interrelated states.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform demo: architecture shape\n# platform state | service states | data state (separate locks/owners)\n# thin env folders -> pinned platform modules -> declared data differences\nlocals { boundaries = ["platform", "services", "data"] }\noutput "boundaries" { value = local.boundaries }',
    quiz: [
      {
        questionAr:
          "حالة واحدة عملاقة خطتها بطيئة ومهندسان يتصارعان على قفلها وخطأ خدمة يهدد قاعدة. العلاج؟",
        questionEn:
          "One giant state with slow plans, two engineers fighting its lock, and a service error threatening the database. Cure?",
        optionsAr: [
          "قفل أسرع فقط",
          "خادم CI أكبر",
          "تجاهل التصارع",
          "تقسيم حالة بمسؤولية وتيرة ومالك وحماية ونصف قطر انفجار محصور",
        ],
        optionsEn: [
          "Only a faster lock",
          "Bigger CI server",
          "Ignore contention",
          "Partition state by responsibility, tempo, owner, and protection with contained blast radius",
        ],
        answer: 3,
        explanationAr: "الحدود تصغر خطة ومراجعة وضررًا وقفلًا معًا.",
        explanationEn:
          "Boundaries shrink plan, review, damage, and locking together.",
      },
      {
        questionAr:
          "بيئة اختبار لا تشبه إنتاجًا بعد سنوات نسخ كود. الجذر والعلاج؟",
        questionEn:
          "Staging no longer resembles production after years of copied code. Root and cure?",
        optionsAr: [
          "انحراف نسخ؛ وحدات منصة مثبتة وفروق بيانات معلنة فقط",
          "نسخ أحدث من إنتاج",
          "فروع أطول عمرًا",
          "حذف اختبار",
        ],
        optionsEn: [
          "Copy drift; pinned platform modules and declared data differences only",
          "Fresher copies from production",
          "Longer-lived branches",
          "Delete staging",
        ],
        answer: 0,
        explanationAr: "نفس وحدات ببيانات مختلفة تطابق بنية بلا انحراف صامت.",
        explanationEn:
          "Same modules with different data match structure with no silent drift.",
      },
      {
        questionAr: "موارد يتيمة مكلفة بلا مالك معروف. حوكمة تمنع تكرارها؟",
        questionEn:
          "Costly orphan resources with no known owner. Governance preventing recurrence?",
        optionsAr: [
          "حذف عشوائي فوري",
          "وسوم مالك وبيئة ومركز كلفة إلزامية بسياسة وتقرير وإجراء مهلة",
          "تجاهل فواتير",
          "وسوم اختيارية",
        ],
        optionsEn: [
          "Immediate random deletion",
          "Mandatory owner, environment, and cost-centre tags with policy, report, and deadline procedure",
          "Ignore bills",
          "Optional tags",
        ],
        answer: 1,
        explanationAr:
          "ملكية معلنة على كل مورد تجعل كلفة وهدرًا قابلين للمساءلة.",
        explanationEn:
          "Declared ownership on every resource makes cost and waste accountable.",
      },
      {
        questionAr:
          "ثلاث حالات فقط وفريق يقترح طبقة تنسيق معقدة. الحكم المهني؟",
        questionEn:
          "Only three states and a team proposes a complex orchestration layer. Professional verdict?",
        optionsAr: [
          "اعتماد فوري لبريقها",
          "منع أي أداة مستقبلًا",
          "تعقيد مبكر؛ قس ألم تكرار فعلي وعدد حالات قبل شراء طبقة تجريد",
          "نسخ كود أكثر",
        ],
        optionsEn: [
          "Adopt immediately for its shine",
          "Ban any future tool",
          "Premature complexity; measure actual repetition pain and state count before buying an abstraction layer",
          "Copy more code",
        ],
        answer: 2,
        explanationAr: "أداة بلا ألم يقابلها دين صيانة وتعلم صافٍ.",
        explanationEn:
          "A tool with no matching pain is pure maintenance and learning debt.",
      },
    ],
  },
  {
    slug: "operations-troubleshooting",
    titleAr:
      "العمليات وتشخيص الأعطال: تطبيق فاشل وترقية آمنة (Operations and troubleshooting)",
    titleEn: "Operations and troubleshooting: failed applies and safe upgrades",
    summaryAr:
      "إدارة بنية حية يومًا بيوم: قراءة أخطاء مزود وحدود معدلات، وتطبيق جزئي واستئناف، وقفل عالق، وترقية Terraform ومزودات بأمان، وسجلات TF_LOG وتشخيص رسم بطيء، ودفاتر تشغيل (Runbooks) ومراجعة ما بعد حادث بلا لوم.",
    summaryEn:
      "Running live infrastructure day to day: reading provider errors and rate limits, partial apply and resume, stuck locks, safe Terraform and provider upgrades, TF_LOG records and slow-graph diagnosis, and runbooks with blameless post-incident review.",
    duration: "65 دقيقة",
    source: "https://developer.hashicorp.com/terraform/cli/commands",
    prerequisitesAr: [
      "معمارية حالات مقسمة وحدود ونصف قطر انفجار.",
      "خط نشر ببوابات وخطة منشورة وكشف انحراف.",
      "حالة وجراحتها وقفلها ونسخها الاحتياطي.",
    ],
    prerequisitesEn: [
      "Partitioned-state architecture, boundaries, and blast radius.",
      "Pipeline with gates, published plan, and drift detection.",
      "State, its surgery, locking, and backup.",
    ],
    objectivesAr: [
      "تشخيص تطبيق فاشل من رسالة خطأ وحالة جزئية.",
      "استئناف آمن بعد إصلاح سبب بلا تكرار موارد.",
      "التعامل مع قفل عالق وحدود معدلات واجهات.",
      "ترقية أداة ومزودات بمراحل وخطط تحقق.",
      "كتابة دفتر تشغيل ومراجعة حادث بلا لوم.",
    ],
    objectivesEn: [
      "Diagnose a failed apply from error message and partial state.",
      "Resume safely after fixing cause with no duplicate resources.",
      "Handle stuck locks and API rate limits.",
      "Upgrade tool and providers in stages with verification plans.",
      "Write a runbook and blameless incident review.",
    ],
    explanationAr: [
      "تطبيق فاشل ليس نهاية عالم بل حالة جزئية مسجلة بدقة: موارد نجحت في الحالة، وتابعو الفاشل لم يبدأوا، والمستقل اكتمل. اقرأ رسالة الخطأ كاملة بعنوان مورد وسبب مزود، وافحص حالة وخطة جديدة لترى المتبقي فقط. إصلاح السبب ثم إعادة تطبيق تستأنف من الرسم لا تعيد إنشاء الناجح؛ ذاكرة الحالة تجعل الاستئناف آمنًا إن لم تعبث بها يدويًا أثناء الذعر.",
      "أخطاء شائعة بأنماط معروفة: حد معدلات واجهة يعالج بانتظار وتقليل توازٍ وإعادة محاولة، وصلاحية ناقصة تصلح بدور محدود موثق لا نجمة واسعة، واسم فريد متعارض يكشف موردًا يتيمًا أو انحرافًا، وحصة موارد تطلب رفعًا مجدولًا، وقفل عالق بعد انهيار يفك بعد تأكد موت عملية. كل نمط دفتر تشغيل بخطوات تحقق وتصعيد ومهلة.",
      "ترقية Terraform ومزودات عملية مجدولة لا مفاجأة init: اقرأ ملاحظات إصدار وكسر توافق، ورقِّ في تطوير بخطة تحقق صفرية أو مفهومة، ثم اختبار فإنتاج بمراحل، وحدث ملف قفل وقيود إصدارات في طلب مراجع منفصل عن تغيير بنية. ترقية كبرى مع تغيير موارد في طلب واحد تخلط سبب أي فرق خطة غريب.",
      "تشخيص بطء خطة بسجلات TF_LOG وقياس مراحل تحديث ومزودات، وغالبًا سببه حالة عملاقة أو مصادر بيانات كثيرة أو توازٍ مصطدم بحدود. دفاتر تشغيل (Runbooks) تحول خبرة حادث إلى خطوات قابلة لتنفيذ مناوب جديد: أعراض وفحوص وقرارات وتصعيد وتراجع. مراجعة ما بعد حادث بلا لوم تسأل ما سمح النظام به لا من أخطأ، وتنتج إصلاحات بوابات وحدود تمنع تكرار فئة كاملة.",
    ],
    explanationEn: [
      "A failed apply is not the end of the world but precisely recorded partial state: succeeded resources are in state, the failed one's dependents never started, and the independent completed. Read the full error with resource address and provider cause, and inspect state and a fresh plan to see only what remains. Fixing the cause and re-applying resumes from the graph without recreating successes; state memory makes resume safe if you do not hand-tamper during panic.",
      "Common errors have known patterns: API rate limit treated by waiting, reducing parallelism, and retrying; missing permission fixed with a documented limited role, not a broad star; unique-name conflict exposing an orphan or drift; resource quota requiring a scheduled increase request; stuck lock after crash released after confirming process death. Each pattern is a runbook with verification steps, escalation, and deadline.",
      "Upgrading Terraform and providers is a scheduled operation, not an init surprise: read release and breaking-change notes, upgrade in development with a zero or understood verification plan, then staging and production in stages, updating lock file and version constraints in a reviewed request separate from infrastructure change. A major upgrade mixed with resource change in one request confuses the cause of any strange plan diff.",
      "Diagnose slow plans with TF_LOG records and measuring refresh and provider stages; causes are usually giant state, many data sources, or parallelism hitting limits. Runbooks turn incident experience into steps a new on-call engineer can execute: symptoms, checks, decisions, escalation, and rollback. Blameless post-incident review asks what the system allowed, not who erred, producing gate and boundary fixes preventing a whole recurrence class.",
    ],
    sections: [
      {
        title: {
          ar: "تطبيق جزئي واستئناف آمن (Partial apply and safe resume)",
          en: "Partial apply and safe resume",
        },
        paragraphs: {
          ar: [
            "فشل إنشاء قاعدة لحصة موارد بينما نجحت شبكة وخدمة: حالة تسجل الناجح، وخطة جديدة تعرض المتبقي فقط، وإصلاح حصة أو حجم ثم إعادة تطبيق تكمل الناقص دون لمس الناجح. ذعر حذف حالة أو إعادة إنشاء شامل يحول فشلًا جزئيًا قابلًا للاستئناف إلى كارثة يتامى ومكررات.",
            "وثق أثناء الحادث: وقت وخطأ وعنوان مورد وما نجح وما تبقى وقرار إصلاح أو تراجع. تراجع تطبيق جزئي قد يعني حذف ما أنشئ حديثًا بخطة مراجعة، أو إكمال إصلاح للأمام؛ قرار يعتمد على أثر مستخدمين وبيانات لا على رغبة عودة نفسية لنقطة صفر.",
          ],
          en: [
            "Database creation fails on resource quota while network and service succeed: state records successes, a fresh plan shows only what remains, and fixing quota or size then re-applying completes the missing without touching successes. Panic-deleting state or wholesale recreation turns a resumable partial failure into an orphan and duplicate disaster.",
            "Document during the incident: time, error, resource address, what succeeded, what remains, and fix-or-rollback decision. Rolling back a partial apply may mean deleting newly created resources by reviewed plan, or fixing forward; the decision depends on user and data impact, not a psychological desire to return to zero.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "terraform apply        # fails: quota exceeded on aws_db_instance.app\nterraform state list   # network + service recorded as succeeded\nterraform plan         # shows ONLY remaining database work\n# fix quota/size through reviewed change, then:\nterraform apply        # resumes graph; successes untouched, no duplicates",
          explanation: {
            ar: "استئناف من حالة جزئية دقيقة بلا تكرار ناجح أو حذف ذعر.",
            en: "Resuming from precise partial state with no success duplication or panic deletion.",
          },
          expectedOutput:
            "Apply complete! Resources: 1 added, 0 changed, 0 destroyed.",
        },
        table: {
          title: {
            ar: "جدول إرشاد: نمط خطأ وعلاج أول (Decision guide: error pattern and first cure)",
            en: "Decision guide: error pattern and first cure",
          },
          headers: {
            ar: ["النمط", "السبب المرجح", "علاج أول"],
            en: ["Pattern", "Likely cause", "First cure"],
          },
          rows: [
            {
              cellsAr: [
                "حد معدلات واجهة",
                "توازٍ عالٍ أو طلبات كثيفة",
                "انتظار وتقليل توازٍ وإعادة",
              ],
              cellsEn: [
                "API rate limit",
                "High parallelism or dense requests",
                "Wait, reduce parallelism, retry",
              ],
            },
            {
              cellsAr: [
                "صلاحية مرفوضة",
                "دور ناقص صلاحية مهمة",
                "إضافة محدودة موثقة لا نجمة",
              ],
              cellsEn: [
                "Permission denied",
                "Role missing task permission",
                "Documented limited addition, no star",
              ],
            },
            {
              cellsAr: [
                "اسم فريد متعارض",
                "يتيم أو انحراف أو حالة مفقودة",
                "تحقيق مالك واستيراد أو إعادة تسمية",
              ],
              cellsEn: [
                "Unique name conflict",
                "Orphan, drift, or missing state",
                "Investigate owner; import or rename",
              ],
            },
            {
              cellsAr: [
                "قفل عالق",
                "عملية منهارة لم تحرر قفلًا",
                "تأكد موت عملية ثم force-unlock",
              ],
              cellsEn: [
                "Stuck lock",
                "Crashed process never released lock",
                "Confirm process death, then force-unlock",
              ],
            },
            {
              cellsAr: [
                "حصة موارد",
                "حد حساب أو منطقة",
                "طلب رفع مجدول أو حجم بديل",
              ],
              cellsEn: [
                "Resource quota",
                "Account or region limit",
                "Scheduled increase request or alternate size",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تعبث بالحالة أثناء ذعر (Warning: do not tamper with state during panic)",
            en: "Warning: do not tamper with state during panic",
          },
          body: {
            ar: "حالة جزئية دقيقة أصل استئناف؛ تحرير يدوي أو حذف يحول فشلًا قابلًا للإصلاح إلى يتامى ومكررات.",
            en: "Precise partial state is a resume asset; hand-editing or deleting turns a fixable failure into orphans and duplicates.",
          },
        },
      },
      {
        title: {
          ar: "ترقية أداة ومزودات بمراحل (Staged tool and provider upgrades)",
          en: "Staged tool and provider upgrades",
        },
        paragraphs: {
          ar: [
            "ترقية مزود رئيسية قد تغير سلوك موارد وخصائص افتراضية وخططًا بلا تغيير كودك. اقرأ ملاحظات كسر، ورقِّ قفلًا وقيودًا في طلب منفصل، وخطة تحقق في تطوير يجب أن تكون صفرية أو فروقًا مفهومة موثقة، ثم اختبار وإنتاج بمراحل وموافقات. فرق خطة غريب بعد ترقية يحقق كتغيير سلوك مزود لا انحراف بنية.",
            "ثبت إصدارات أداة ومزودات دائمًا وجدول ترقيات صغيرة دورية بدل قفزة سنوات مرعبة. إصدار قديم جدًا يفقد إصلاحات أمنية ودعم موارد جديدة ويجعل ترقية اضطرارية أثناء حادث أخطر. صيانة إصدارات عادة مجدولة بمالك وتقويم كأي تبعية برمجية حساسة.",
          ],
          en: [
            "A major provider upgrade can change resource behaviour, default attributes, and plans with no code change of yours. Read breaking notes, upgrade lock and constraints in a separate request, and a development verification plan must be zero or documented understood diffs, then staging and production in stages with approvals. A strange plan diff after upgrade is investigated as provider behaviour change, not infrastructure drift.",
            "Always pin tool and provider versions and schedule small periodic upgrades instead of a frightening multi-year jump. A very old version loses security fixes and new-resource support and makes emergency upgrade during an incident more dangerous. Version maintenance is a scheduled habit with owner and calendar like any sensitive software dependency.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Upgrade as its own reviewed change, no resource edits mixed in:\n# 1 read release + breaking notes for target versions\nterraform init -upgrade   # updates lock file; review its diff\nterraform plan            # dev: zero or documented understood diffs only\n# 2 promote staging -> prod in stages with approvals\n# 3 update required_version / provider constraints in same request",
          explanation: {
            ar: "ترقية منفصلة بملاحظات كسر وخطة تحقق ومراحل بيئات.",
            en: "Separate upgrade with breaking notes, verification plan, and environment stages.",
          },
          expectedOutput:
            "Plan: 0 to add, 0 to change, 0 to destroy. (upgrade verified)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ترقيات صغيرة مجدولة (Tip: small scheduled upgrades)",
            en: "Tip: small scheduled upgrades",
          },
          body: {
            ar: "قفزة إصدارات سنوات أثناء حادث أخطر صيانة؛ دورية صغيرة بمالك وتقويم تبقي المخاطر مفهومة.",
            en: "A multi-year version jump during an incident is the most dangerous maintenance; small periodicity with owner and calendar keeps risk understood.",
          },
        },
      },
      {
        title: {
          ar: "دفاتر تشغيل ومراجعة بلا لوم (Runbooks and blameless review)",
          en: "Runbooks and blameless review",
        },
        paragraphs: {
          ar: [
            "دفتر تشغيل جيد يبدأ بأعراض يراها مناوب جديد، وفحوص مرتبة بأوامر قراءة آمنة، وقرارات بمعايير واضحة، وتصعيد بجهات ومهل، وتراجع مجرب. اكتبه من حادث حقيقي واختبره بمحاكاة؛ دفتر لم يجرب خيال مطمئن. اربط تنبيهات انحراف وقفل وفشل تطبيق بدفاترها مباشرة في رسالة التنبيه.",
            "مراجعة ما بعد حادث بلا لوم تنتج إصلاحات نظام: بوابة تمسك فئة خطأ، وحد صلاحية يصغر ضررًا، ودفتر يختصر زمن استجابة، واختبار يمنع تكرارًا. سؤال من أخطأ ينتج خوفًا وإخفاء؛ سؤال ما سمح به النظام ينتج بنية أصلب وفريقًا أصدق في الإبلاغ المبكر.",
          ],
          en: [
            "A good runbook starts with symptoms a new on-call engineer sees, ordered checks with safe read commands, decisions with clear criteria, escalation with contacts and deadlines, and a tested rollback. Write it from a real incident and test it by simulation; an untested runbook is comforting fiction. Link drift, lock, and apply-failure alerts directly to their runbooks in the alert message.",
            "Blameless post-incident review produces system fixes: a gate catching an error class, a permission boundary shrinking damage, a runbook shortening response time, and a test preventing recurrence. Asking who erred produces fear and hiding; asking what the system allowed produces stronger infrastructure and a team honester in early reporting.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Runbook shape: apply failure / stuck lock / drift alert\n# Symptoms -> safe read checks (state list, plan, lock info)\n# Decision criteria -> fix forward vs rollback, with approver\n# Escalation -> owner, deadline, security page conditions\n# Verification -> empty plan + health checks + incident note\n# Review -> system fixes: gate, boundary, test, runbook update",
          explanation: {
            ar: "دفتر تشغيل بأعراض وفحوص وقرار وتصعيد وتحقق ومراجعة نظام.",
            en: "A runbook with symptoms, checks, decision, escalation, verification, and system review.",
          },
          expectedOutput:
            "Incident closed. 3 system fixes tracked with owners and deadlines.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: دفتر لم يجرب خيال (Note: an untested runbook is fiction)",
            en: "Note: an untested runbook is fiction",
          },
          body: {
            ar: "محاكاة حادث دورية تختبر دفاتر وصلاحيات وتنبيهات قبل أن يختبرها حادث حقيقي بضغط مستخدمين.",
            en: "Periodic incident simulation tests runbooks, permissions, and alerts before a real incident tests them under user pressure.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف حالة بعد تطبيق فاشل (Mistake: deleting state after a failed apply)",
          en: "Mistake: deleting state after a failed apply",
        },
        body: {
          ar: "يمحو ذاكرة ناجح جزئي فيخلق يتامى ومكررات؛ اقرأ خطأ واستأنف من خطة متبقٍ فقط.",
          en: "It erases partial-success memory creating orphans and duplicates; read the error and resume from a remaining-only plan.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترقية كبرى مع تغيير موارد (Mistake: major upgrade mixed with resource change)",
          en: "Mistake: major upgrade mixed with resource change",
        },
        body: {
          ar: "سبب أي فرق خطة غريب يختلط؛ ترقية منفصلة بخطة تحقق ثم تغيير بنية مستقل.",
          en: "Cause of any strange plan diff confuses; separate upgrade with verification plan, then independent infrastructure change.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: مراجعة حادث بلوم فرد (Mistake: incident review blaming an individual)",
          en: "Mistake: incident review blaming an individual",
        },
        body: {
          ar: "ينتج خوفًا وإخفاء وتكرارًا؛ اسأل ما سمح به النظام وأصلح بوابات وحدودًا واختبارات.",
          en: "It produces fear, hiding, and recurrence; ask what the system allowed and fix gates, boundaries, and tests.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تشخيص تطبيق جزئي (Exercise: diagnose a partial apply)",
          en: "Exercise: diagnose a partial apply",
        },
        prompt: {
          ar: "تطبيق فشل عند قاعدة لحصة ونجحت شبكة وخدمة: اكتب خطوات فحص واستئناف وتوثيق دون عبث حالة.",
          en: "An apply failed at the database on quota while network and service succeeded: write check, resume, and documentation steps with no state tampering.",
        },
        requirements: {
          ar: [
            "قراءة خطأ وعنوان مورد وحالة ناجح.",
            "خطة متبقٍ فقط قبل إعادة تطبيق.",
          ],
          en: [
            "Read error, resource address, and succeeded state.",
            "Remaining-only plan before re-applying.",
          ],
        },
        hint: {
          ar: "الحالة الجزئية أصل استئناف لا عدو يجب محوه.",
          en: "Partial state is a resume asset, not an enemy to erase.",
        },
        solution: {
          language: "bash",
          code: "# 1 read full error: quota on aws_db_instance.app, time, run link\nterraform state list   # network + service succeeded and recorded\nterraform plan         # remaining: database only\n# 2 fix quota/size via reviewed change; document decision\nterraform apply        # resume; successes untouched\nterraform plan         # empty = converged; close incident note",
          explanation: {
            ar: "تشخيص واستئناف موثق من حالة جزئية دقيقة.",
            en: "Documented diagnosis and resume from precise partial state.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: دفتر قفل عالق (Exercise: stuck-lock runbook)",
          en: "Exercise: stuck-lock runbook",
        },
        prompt: {
          ar: "اكتب دفتر تشغيل قفل عالق بأعراض وفحص مالك وتأكد موت عملية وكسر آمن وتحقق وتصعيد.",
          en: "Write a stuck-lock runbook with symptoms, owner check, process-death confirmation, safe breaking, verification, and escalation.",
        },
        requirements: {
          ar: ["لا كسر قبل تأكد موت عملية.", "خطة تحقق بعد كسر قفل."],
          en: [
            "No breaking before confirming process death.",
            "Verification plan after lock breaking.",
          ],
        },
        hint: {
          ar: "قفل يحمي ذاكرة؛ كسره تحقيق لا اختصار.",
          en: "A lock protects memory; breaking it is investigation, not a shortcut.",
        },
        solution: {
          language: "bash",
          code: "# Symptoms: apply fails acquiring lock, owner + created time shown\n# Check: is owner run/process alive? CI run status, engineer contact\n# If alive: wait. If confirmed dead + approver noted:\nterraform force-unlock <LOCK_ID>\nterraform plan   # verify memory consistency before any apply\n# Escalate to platform owner if ownership unclear after 30 minutes.",
          explanation: {
            ar: "دفتر قفل بفحص مالك وكسر مشروط وتحقق وتصعيد.",
            en: "Lock runbook with owner check, conditional breaking, verification, and escalation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تطبيق فاشل حالة جزئية دقيقة قابلة للاستئناف.",
      "أنماط خطأ معروفة بدفاتر تشغيل مجربة.",
      "ترقية منفصلة مجدولة بخطة تحقق صفرية.",
      "سجلات وقياس يشخصان بطء رسم وحالة.",
      "مراجعة بلا لوم تصلح نظامًا لا تلوم فردًا.",
    ],
    takeawaysEn: [
      "A failed apply is precise partial state, resumable.",
      "Known error patterns with tested runbooks.",
      "Separate scheduled upgrades with zero verification plans.",
      "Logs and measurement diagnose graph and state slowness.",
      "Blameless review fixes systems, not blame individuals.",
    ],
    glossary: [
      {
        term: "تطبيق جزئي (Partial Apply)",
        definition: {
          ar: "تطبيق جزئي: ناجح مسجل ومتبقٍ معروف بعد فشل.",
          en: "Recorded successes and known remainder after failure.",
        },
      },
      {
        term: "استئناف (Resume)",
        definition: {
          ar: "استئناف: إكمال ناقص من رسم دون تكرار ناجح.",
          en: "Completing the missing from the graph without duplicating successes.",
        },
      },
      {
        term: "دفتر تشغيل (Runbook)",
        definition: {
          ar: "دفتر تشغيل: أعراض وفحوص وقرار وتصعيد مجربة.",
          en: "Tested symptoms, checks, decision, and escalation.",
        },
      },
      {
        term: "حد معدلات (Rate Limit)",
        definition: {
          ar: "حد معدلات: سقف طلبات واجهة يعالج بانتظار وتقليل توازٍ.",
          en: "An API request ceiling treated by waiting and reducing parallelism.",
        },
      },
      {
        term: "مراجعة بلا لوم (Blameless Review)",
        definition: {
          ar: "مراجعة بلا لوم: إصلاح نظام سمح بالحادث لا محاكمة فرد.",
          en: "Fixing the system that allowed the incident, not trying an individual.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform demo: operations shape\n# failed apply -> read error -> state list -> remaining plan -> fix -> resume\n# upgrade -> separate request -> verification plan -> staged promotion\nlocals { ops = ["diagnose", "resume", "upgrade", "runbook", "review"] }\noutput "ops" { value = local.ops }',
    quiz: [
      {
        questionAr:
          "تطبيق فشل عند قاعدة ونجحت شبكة وخدمة، ومهندس يقترح حذف الحالة والبدء من صفر. الحكم؟",
        questionEn:
          "Apply failed at the database while network and service succeeded; an engineer proposes deleting state and starting from zero. Verdict?",
        optionsAr: [
          "رفض؛ حالة جزئية دقيقة تستأنف بخطة متبقٍ فقط بعد إصلاح السبب",
          "موافقة فورية",
          "حذف موارد ناجحة يدويًا",
          "تجاهل خطأ",
        ],
        optionsEn: [
          "Reject; precise partial state resumes with a remaining-only plan after fixing the cause",
          "Immediate approval",
          "Hand-delete succeeded resources",
          "Ignore the error",
        ],
        answer: 0,
        explanationAr: "حذف ذاكرة ناجح يخلق يتامى ومكررات من فشل قابل للإصلاح.",
        explanationEn:
          "Deleting success memory creates orphans and duplicates from a fixable failure.",
      },
      {
        questionAr:
          "ترقية مزود رئيسية مع تغيير شبكة في طلب واحد وفرق خطة غريب. المشكلة المنهجية؟",
        questionEn:
          "Major provider upgrade with a network change in one request and a strange plan diff. Methodological problem?",
        optionsAr: [
          "لا مشكلة إطلاقًا",
          "خلط سببين؛ ترقية منفصلة بخطة تحقق صفرية ثم تغيير بنية مستقل",
          "بطء مراجعة فقط",
          "وسوم ناقصة",
        ],
        optionsEn: [
          "No problem at all",
          "Two causes mixed; separate upgrade with zero verification plan, then independent infrastructure change",
          "Only slow review",
          "Missing tags",
        ],
        answer: 1,
        explanationAr: "فصل الترقية عن التغيير يجعل سبب أي فرق قابلًا للعزل.",
        explanationEn:
          "Separating upgrade from change makes any diff's cause isolable.",
      },
      {
        questionAr: "قفل عالق ومالكه تشغيل CI ما يزال حيًا. التصرف؟",
        questionEn: "A stuck lock whose owner CI run is still alive. Action?",
        optionsAr: [
          "force-unlock فورًا",
          "حذف مخزن حالة",
          "انتظار اكتماله؛ كسر قفل عملية حية يفتح كتابة متزامنة مدمرة",
          "تطبيق بهدف جزئي",
        ],
        optionsEn: [
          "Force-unlock immediately",
          "Delete state store",
          "Wait for completion; breaking a live process lock opens destructive concurrent writing",
          "Apply with partial target",
        ],
        answer: 2,
        explanationAr: "القفل يحمي ذاكرة من سباق كتابات؛ حياته تعني انتظاره.",
        explanationEn:
          "The lock protects memory from write races; its life means waiting.",
      },
      {
        questionAr:
          "مراجعة حادث انتهت بلوم مهندس وتوبيخه دون إصلاح نظام. النتيجة المتوقعة؟",
        questionEn:
          "Incident review ended blaming and scolding an engineer with no system fix. Expected result?",
        optionsAr: [
          "تحسن دائم مضمون",
          "سرعة إبلاغ أكبر",
          "لا أثر",
          "خوف وإخفاء وتكرار فئة الحادث؛ مراجعة بلا لوم تصلح بوابات وحدودًا",
        ],
        optionsEn: [
          "Guaranteed lasting improvement",
          "Faster reporting",
          "No effect",
          "Fear, hiding, and recurrence of the incident class; blameless review fixes gates and boundaries",
        ],
        answer: 3,
        explanationAr: "نظام سمح بالحادث سيعيد إنتاجه بمهندس آخر.",
        explanationEn:
          "A system that allowed the incident will reproduce it with another engineer.",
      },
    ],
  },
  {
    slug: "capstone-production-platform",
    titleAr:
      "المشروع الختامي: منصة إنتاج كاملة ككود (Capstone: a complete production platform as code)",
    titleEn: "Capstone: a complete production platform as code",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: منصة ويب متعددة بيئات بشبكة وخدمة حاويات وقاعدة بيانات وتخزين وDNS وشهادات، بوحدات منصة وحالات مقسمة وخلفيات بعيدة مقفلة، وخط CI/CD ببوابات وسياسات وهوية OIDC، وكشف انحراف ودفاتر تشغيل، مقيمًا بروبرك 100 نقطة.",
    summaryEn:
      "A capstone integrating the whole course: a multi-environment web platform with network, container service, database, storage, DNS, and certificates, using platform modules, partitioned states, and locked remote backends, a CI/CD pipeline with gates, policies, and OIDC identity, drift detection and runbooks, assessed by a 100-point rubric.",
    duration: "180 دقيقة",
    source: "https://developer.hashicorp.com/terraform/intro",
    prerequisitesAr: [
      "إتمام وحدات الكورس الثلاث ببواباتها واختباراتها.",
      "حساب تدريب معزول أو محاكاة كاملة بلا إنتاج حقيقي.",
      "قدرة كتابة وحدات وخط نشر وسياسات ودفاتر تشغيل.",
    ],
    prerequisitesEn: [
      "All three course units with their gates and tests.",
      "An isolated training account or full simulation, no real production.",
      "Ability to write modules, pipeline, policies, and runbooks.",
    ],
    objectivesAr: [
      "تصميم معمارية منصة بحدود حالات وحسابات وبيئات.",
      "بناء وحدات شبكة وخدمة وبيانات بعقود واختبارات.",
      "تأمين هوية وأسرار وشبكة وتخزين افتراضيًا.",
      "خط نشر ببوابات وخطة منشورة وترقية وموافقات.",
      "تشغيل بانحراف مجدول ودفاتر ومراجعة كلفة.",
    ],
    objectivesEn: [
      "Design platform architecture with state, account, and environment boundaries.",
      "Build network, service, and data modules with contracts and tests.",
      "Secure identity, secrets, network, and storage by default.",
      "Pipeline with gates, published plan, promotion, and approvals.",
      "Operate with scheduled drift, runbooks, and cost review.",
    ],
    explanationAr: [
      "المشروع منصة ويب إنتاجية الشكل في حساب تدريب معزول أو محاكاة موثقة: شبكة بفرعيات عامة وخاصة عبر منطقتي توفر، وخدمة حاويات خلف موازن بفحوص صحة وسجلات وتنبيهات، وقاعدة بيانات خاصة بنسخ وتشفير وحماية حذف، وتخزين خاص مشفر، وDNS وشهادة TLS، ووسوم مالك وبيئة ومركز كلفة على كل مورد. بيئتان على الأقل بنفس وحدات مثبتة ومدخلات وحالات وحسابات أو حدود منفصلة.",
      "البنية مقسمة حالات بمسؤولية: منصة شبكة وهوية، وخدمة منتج، وبيانات محمية، لكل خلفية بعيدة مقفلة مشفرة بإصدارات وصلاحيات أقل امتياز. وحدات منصة بعقود مدخلات ومخرجات واختبارات محاكاة وأمثلة تشغيل وREADME. لا أسرار في كود ولا مفاتيح دائمة؛ هوية OIDC بأدوار خطة قراءة وتطبيق محدود، وأسرار من مدير أسرار أو قيم عابرة حيث تدعم.",
      "خط نشر كامل: بوابات fmt وvalidate وtflint واختبارات وفحص أمني وسياسات وسوم ومناطق وفتح، وخطة منشورة في طلب سحب تراجع كأثر تشغيلي، وتطبيق بعد دمج وترقية بيئات بموافقات متصاعدة وتحقق انزلاق. كشف انحراف مجدول بتنبيه مالك ومهلة قرار، ودفاتر تشغيل فشل تطبيق وقفل عالق وانحراف أمني مجربة بمحاكاة.",
      "التقييم بروبرك 100 نقطة في جدول هذا الدرس: معمارية وحدود، ووحدات وعقود واختبارات، وأمن وهوية وأسرار، وخط نشر وسياسات، وتشغيل وانحراف ودفاتر، وتوثيق وكلفة. مشروع يبني موارد كثيرة بلا حدود أو بوابات أو توثيق لا يجتاز مهما عملت خدمته؛ الاحتراف منظومة تغيير آمن قابل للتدقيق والاستئناف، لا لقطة موارد تعمل اليوم.",
    ],
    explanationEn: [
      "The project is a production-shaped web platform in an isolated training account or documented simulation: network with public and private subnets across two availability zones, container service behind a balancer with health checks, logs, and alerts, private database with backups, encryption, and deletion protection, private encrypted storage, DNS and TLS certificate, and owner, environment, and cost-centre tags on every resource. At least two environments with the same pinned modules and separate inputs, states, and accounts or boundaries.",
      "Infrastructure is partitioned into states by responsibility: platform network and identity, product service, and protected data, each with a locked encrypted versioned remote backend and least-privilege permissions. Platform modules have input/output contracts, mock tests, runnable examples, and READMEs. No secrets in code and no permanent keys; OIDC identity with read plan and limited apply roles, and secrets from a secrets manager or ephemeral values where supported.",
      "A complete pipeline: fmt, validate, tflint, tests, security scanning, and tag, region, and opening policies; a published pull-request plan reviewed as operational effect; apply after merge and environment promotion with escalating approvals and staleness verification. Scheduled drift detection with owner alert and decision deadline, and runbooks for apply failure, stuck lock, and security drift tested by simulation.",
      "Assessment uses the 100-point rubric in this lesson's table: architecture and boundaries, modules, contracts, and tests, security, identity, and secrets, pipeline and policies, operations, drift, and runbooks, and documentation and cost. A project building many resources with no boundaries, gates, or documentation does not pass however well its service runs; professionalism is a safe, auditable, resumable change system, not a snapshot of resources working today.",
    ],
    sections: [
      {
        title: {
          ar: "مخطط المنصة وحدودها (Platform blueprint and boundaries)",
          en: "Platform blueprint and boundaries",
        },
        paragraphs: {
          ar: [
            "ابدأ بمخطط معمارية وجدول حدود قبل كود: حالات وملاك وتيرة تغيير وحسابات وبيئات وعقود مخرجات بين حالات. قرارات حدود موثقة بمبررات نصف قطر انفجار وحماية وكلفة. مخطط يراجع قبل بناء أرخص من إعادة هيكلة منصة كاملة بعد اكتشاف اقتران خاطئ.",
            "روبرك التقييم أدناه عقد المشروع كاملًا؛ اقرأه قبل البناء وصمم أدلة كل بند: كود وحدات واختبارات وخطط منشورة وسجلات تشغيل ودفاتر وتقارير كلفة. مشروع بلا أدلة قابلة لفحص مقيم خارجي ادعاء لا إنجاز مهني.",
          ],
          en: [
            "Start with an architecture diagram and boundary table before code: states, owners, change tempos, accounts, environments, and output contracts between states. Boundary decisions documented with blast-radius, protection, and cost justifications. A diagram reviewed before building is cheaper than restructuring a whole platform after discovering wrong coupling.",
            "The assessment rubric below is the whole project contract; read it before building and design evidence for every item: module code, tests, published plans, run records, runbooks, and cost reports. A project with no externally inspectable evidence is a claim, not a professional achievement.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Platform blueprint (shape):\n# accounts/envs: dev | staging | prod (separate credentials + states)\n# states: platform(network+identity) | service(app) | data(db+backups)\n# modules: network, container-service, data, secure-bucket (pinned, tested)\n# pipeline: gates -> published plan -> review -> promote -> approved apply\n# operate: nightly drift + owner alert, runbooks, cost by tags",
          explanation: {
            ar: "مخطط حدود وحالات ووحدات وخط وتشغيل قبل كتابة كود.",
            en: "Boundary, state, module, pipeline, and operations blueprint before writing code.",
          },
          expectedOutput: "Blueprint reviewed. Blast radius known per state.",
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي 100 نقطة (Capstone rubric: 100 points)",
            en: "Capstone rubric: 100 points",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل النجاح"],
            en: ["Item", "Points", "Success evidence"],
          },
          rows: [
            {
              cellsAr: [
                "معمارية وحدود حالات وحسابات وبيئات",
                "20",
                "مخطط وجدول حدود ونصف قطر انفجار مبرر",
              ],
              cellsEn: [
                "Architecture and state, account, environment boundaries",
                "20",
                "Diagram, boundary table, justified blast radius",
              ],
            },
            {
              cellsAr: [
                "وحدات وعقود واختبارات وأمثلة",
                "20",
                "وحدات مثبتة بعقود واختبارات محاكاة خضراء",
              ],
              cellsEn: [
                "Modules, contracts, tests, and examples",
                "20",
                "Pinned modules with contracts and green mock tests",
              ],
            },
            {
              cellsAr: [
                "أمن وهوية وأسرار وشبكة وتخزين",
                "20",
                "OIDC وأدوار محدودة ولا أسرار كود وفتح مقيد",
              ],
              cellsEn: [
                "Security, identity, secrets, network, storage",
                "20",
                "OIDC, limited roles, no code secrets, restricted opening",
              ],
            },
            {
              cellsAr: [
                "خط نشر وبوابات وسياسات وترقية",
                "15",
                "خطة منشورة وموافقات وسياسات رفض تعليمية",
              ],
              cellsEn: [
                "Pipeline, gates, policies, and promotion",
                "15",
                "Published plan, approvals, educational rejecting policies",
              ],
            },
            {
              cellsAr: [
                "تشغيل وانحراف ودفاتر واستئناف",
                "15",
                "رادار انحراف ودفاتر مجربة ومراجعة حادث",
              ],
              cellsEn: [
                "Operations, drift, runbooks, and resume",
                "15",
                "Drift radar, tested runbooks, incident review",
              ],
            },
            {
              cellsAr: [
                "توثيق وكلفة ووسوم وقرارات",
                "10",
                "README وقرارات معمارية وتقرير كلفة بوسوم",
              ],
              cellsEn: [
                "Documentation, cost, tags, and decisions",
                "10",
                "README, architecture decisions, tag cost report",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صمم أدلة الروبرك قبل البناء (Tip: design rubric evidence before building)",
            en: "Tip: design rubric evidence before building",
          },
          body: {
            ar: "كل بند تقييم يحتاج دليلًا يفحص: كود وخطة وسجل ودفتر وتقرير؛ اجمعها أثناء العمل لا بعده.",
            en: "Every rubric item needs inspectable evidence: code, plan, record, runbook, report; collect during work, not after.",
          },
        },
      },
      {
        title: {
          ar: "بناء بمراحل وخطة صفرية بينها (Build in stages with zero plans between)",
          en: "Build in stages with zero plans between",
        },
        paragraphs: {
          ar: [
            "ابنِ بمراحل قابلة لمراجعة: إقلاع خلفيات وحسابات، ثم وحدة شبكة واختباراتها، ثم خدمة وبيانات، ثم خط نشر وسياسات، ثم تشغيل وانحراف ودفاتر. بعد كل مرحلة خطة نظيفة في بيئة تدريب وأدلة روبرك محدثة. بناء كل شيء دفعة واحدة ينتج خطة عملاقة وأخطاء متشابكة لا تعزل أسبابها.",
            "أعد هيكلة أثناء البناء بمنهجية خطة صفرية عند نقل موارد لوحدات أو تقسيم حالات؛ لا تؤجل تنظيمًا تعرف حاجته حتى نهاية مشروع. كل مرحلة تدمج بطلب سحب وخطة منشورة كما في إنتاج حقيقي؛ المشروع تدريب على منظومة عمل لا سباق موارد.",
          ],
          en: [
            "Build in reviewable stages: backend and account bootstrap, then network module and its tests, then service and data, then pipeline and policies, then operations, drift, and runbooks. After each stage, a clean plan in the training environment and updated rubric evidence. Building everything at once produces a giant plan and entangled errors whose causes cannot be isolated.",
            "Refactor during building with zero-plan methodology when moving resources into modules or partitioning states; do not postpone organization you know is needed until project end. Each stage merges by pull request with published plan as in real production; the project trains a work system, not a resource race.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Staged build, each stage merged with published plan:\n# 1 bootstrap backends/accounts -> clean plan + evidence\n# 2 network module + mock tests -> dev apply -> zero plan\n# 3 service + data modules -> staging promotion -> zero plan\n# 4 pipeline gates/policies/OIDC -> prod-shaped approval flow\n# 5 drift radar + runbooks + cost report -> simulated incident drill",
          explanation: {
            ar: "مراحل مراجعة بخطط نظيفة وأدلة روبرك محدثة بعد كل مرحلة.",
            en: "Reviewable stages with clean plans and rubric evidence updated after each stage.",
          },
          expectedOutput: "Stage complete. Zero plan. Evidence filed.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حساب تدريب معزول فقط (Note: isolated training account only)",
            en: "Note: isolated training account only",
          },
          body: {
            ar: "مشروع ختامي يتعلم بأخطاء مقصودة ومحاكاة حوادث؛ لا تجرب حدودًا جديدة على إنتاج حقيقي أبدًا.",
            en: "A capstone learns by deliberate errors and incident simulation; never experiment with new boundaries on real production.",
          },
        },
      },
      {
        title: {
          ar: "عرض وتدقيق ومراجعة ذاتية (Presentation, audit, and self-review)",
          en: "Presentation, audit, and self-review",
        },
        paragraphs: {
          ar: [
            "اعرض مشروعك كمهندس منصة: مشكلة ومعمارية وحدود وقرارات أمن وخط نشر وتشغيل وكلفة، مع خطة حية وانحراف محاكى ودفتر يستجيب. أجب أسئلة مقيم عن نصف قطر انفجار واستبدال متسلسل وقفل عالق وتسرب سر بثقة أدلة لا شعارات. عرض يكشف فهم منظومة لا حفظ أوامر.",
            "راجع ذاتيًا بروبرك صارم قبل تسليم: كل بند دليل يفحص، وكل استثناء سياسة موثق بمالك ومهلة، وكل سر خارج كود، وكل بيئة خطة نظيفة. فجوة تعرفها وتوثق خطة إغلاقها أقوى مهنيًا من كمال مدعى ينهار عند أول سؤال تدقيق.",
          ],
          en: [
            "Present your project as a platform engineer: problem, architecture, boundaries, security decisions, pipeline, operations, and cost, with a live plan, simulated drift, and a responding runbook. Answer assessor questions on blast radius, cascading replacement, stuck lock, and secret leak with evidence confidence, not slogans. A presentation revealing system understanding, not command memorization.",
            "Self-review with a strict rubric before submission: every item inspectable evidence, every policy exception documented with owner and deadline, every secret outside code, and every environment a clean plan. A gap you know and document a closure plan for is professionally stronger than claimed perfection collapsing at the first audit question.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Final audit checklist:\nterraform plan        # every environment: clean or explained diff only\nterraform test        # module contract tests green\n# gates: fmt/validate/tflint/scan/policy green in CI\n# evidence: blueprint, published plans, run records, runbooks, cost report\n# secrets scan: no keys/passwords in repo history; OIDC roles reviewed",
          explanation: {
            ar: "تدقيق ختامي بخطط نظيفة واختبارات وبوابات وأدلة روبرك كاملة.",
            en: "Final audit with clean plans, tests, gates, and complete rubric evidence.",
          },
          expectedOutput:
            "Audit complete. Rubric evidence ready for external review.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: موارد تعمل بلا منظومة لا تجتاز (Warning: working resources without a system do not pass)",
            en: "Warning: working resources without a system do not pass",
          },
          body: {
            ar: "خدمة تعمل بلا حدود وبوابات وتوثيق لقطة هشة؛ روبرك يقيم تغييرًا آمنًا قابلًا للتدقيق والاستئناف.",
            en: "A running service with no boundaries, gates, or documentation is a fragile snapshot; the rubric assesses safe auditable resumable change.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بناء كل شيء دفعة واحدة (Mistake: building everything at once)",
          en: "Mistake: building everything at once",
        },
        body: {
          ar: "خطة عملاقة وأخطاء متشابكة بلا عزل سبب؛ مراحل مراجعة بخطط نظيفة وأدلة محدثة.",
          en: "Giant plan and entangled errors with no cause isolation; reviewable stages with clean plans and updated evidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجربة حدود جديدة على إنتاج حقيقي (Mistake: experimenting with new boundaries on real production)",
          en: "Mistake: experimenting with new boundaries on real production",
        },
        body: {
          ar: "مشروع تعلم بمحاكاة حوادث مكانه حساب تدريب معزول بحدود صلاحيات وكلفة صارمة.",
          en: "A learning project with incident simulation belongs in an isolated training account with strict permission and cost bounds.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: أدلة تجمع بعد انتهاء بناء (Mistake: evidence collected after building ends)",
          en: "Mistake: evidence collected after building ends",
        },
        body: {
          ar: "خطط وسجلات وقرارات تضيع؛ صمم أدلة روبرك قبل بناء واجمعها أثناء كل مرحلة.",
          en: "Plans, records, and decisions vanish; design rubric evidence before building and collect it during each stage.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مخطط حدود قبل كود (Exercise: boundary blueprint before code)",
          en: "Exercise: boundary blueprint before code",
        },
        prompt: {
          ar: "ارسم مخطط منصة وجدول حالات وملاك وتيرة وحسابات وعقود مخرجات، وبرر كل حد بنصف قطر انفجار.",
          en: "Draw a platform diagram and table of states, owners, tempos, accounts, and output contracts, justifying each boundary by blast radius.",
        },
        requirements: {
          ar: [
            "كل حالة بمالك وتيرة وحماية.",
            "عقود مخرجات قليلة صريحة بين حالات.",
          ],
          en: [
            "Every state with owner, tempo, and protection.",
            "Few explicit output contracts between states.",
          ],
        },
        hint: {
          ar: "مخطط مراجع قبل بناء أرخص من إعادة هيكلة منصة.",
          en: "A reviewed diagram before building is cheaper than restructuring a platform.",
        },
        solution: {
          language: "bash",
          code: "# platform: network+identity (platform team, rare, prod account boundary)\n# service: app+balancer (product team, weekly, reads platform outputs)\n# data: db+backups (data owner, max protection, separate account)\n# contracts: vpc_id, private_subnet_ids, db_endpoint (sensitive)",
          explanation: {
            ar: "مخطط حدود مبرر بنصف قطر انفجار وملكية وتيرة.",
            en: "Boundary blueprint justified by blast radius, ownership, and tempo.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكاة حادث ختامية (Exercise: final incident simulation)",
          en: "Exercise: final incident simulation",
        },
        prompt: {
          ar: "حاكِ انحرافًا أمنيًا وفشل تطبيق جزئي في بيئة تدريب، واستجب بدفاتر موثقة وقرارات ومراجعة بلا لوم.",
          en: "Simulate security drift and partial apply failure in the training environment, responding with documented runbooks, decisions, and blameless review.",
        },
        requirements: {
          ar: [
            "تحقيق انحراف قبل إلغاء أو اعتماد.",
            "استئناف جزئي بلا عبث حالة ومكررات.",
          ],
          en: [
            "Drift investigation before revert or adopt.",
            "Partial resume with no state tampering or duplicates.",
          ],
        },
        hint: {
          ar: "حادث محاكى يكشف فجوات دفاتر بلا ضغط مستخدمين حقيقيين.",
          en: "A simulated incident exposes runbook gaps with no real user pressure.",
        },
        solution: {
          language: "bash",
          code: "# Drill 1: open SSH manually -> nightly drift alert -> investigate -> revert\n# Drill 2: quota-fail database apply -> remaining plan -> fix -> resume\n# Close: blameless review -> gate/boundary/test fixes with owners+deadlines",
          explanation: {
            ar: "محاكاة حادثين بدفاتر وقرارات ومراجعة نظام بلا لوم.",
            en: "Two-incident simulation with runbooks, decisions, and blameless system review.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منصة بحدود حالات وحسابات وبيئات مبررة.",
      "وحدات بعقود واختبارات وأمن افتراضي.",
      "خط نشر ببوابات وخطة منشورة وترقية موافقات.",
      "انحراف ودفاتر واستئناف تشغيل ناضج.",
      "روبرك 100 بأدلة تفحص لا ادعاءات.",
    ],
    takeawaysEn: [
      "A platform with justified state, account, and environment boundaries.",
      "Modules with contracts, tests, and default security.",
      "Pipeline with gates, published plan, and approval promotion.",
      "Drift, runbooks, and mature operational resume.",
      "A 100-point rubric with inspectable evidence, not claims.",
    ],
    glossary: [
      {
        term: "منصة (Platform)",
        definition: {
          ar: "منصة: وحدات وحدود وخطوط تخدم فرق منتج بأمان.",
          en: "Modules, boundaries, and pipelines serving product teams safely.",
        },
      },
      {
        term: "روبرك (Rubric)",
        definition: {
          ar: "روبرك: معايير تقييم بنقاط وأدلة نجاح معلنة.",
          en: "Assessment criteria with points and declared success evidence.",
        },
      },
      {
        term: "قرار معماري (Architecture Decision)",
        definition: {
          ar: "قرار معماري: اختيار حدود موثق بمبررات وبدائل.",
          en: "A boundary choice documented with justifications and alternatives.",
        },
      },
      {
        term: "محاكاة حادث (Incident Simulation)",
        definition: {
          ar: "محاكاة حادث: تدريب استجابة آمن قبل حادث حقيقي.",
          en: "Safe response training before a real incident.",
        },
      },
      {
        term: "تدقيق ختامي (Final Audit)",
        definition: {
          ar: "تدقيق ختامي: فحص أدلة وخطط وبوابات وأسرار قبل تسليم.",
          en: "Inspecting evidence, plans, gates, and secrets before submission.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform capstone shape\n# blueprint -> modules+tests -> pipeline+policies -> drift+runbooks\n# rubric: architecture 20, modules 20, security 20, pipeline 15,\n#         operations 15, documentation/cost 10  = 100\nlocals { capstone_total = 20 + 20 + 20 + 15 + 15 + 10 }\noutput "rubric_total" { value = local.capstone_total }',
    quiz: [
      {
        questionAr:
          "مشروع موارد كثيرة تعمل لكن بلا حدود حالات ولا بوابات ولا توثيق. تقييم روبرك مهني؟",
        questionEn:
          "A project with many working resources but no state boundaries, gates, or documentation. Professional rubric assessment?",
        optionsAr: [
          "علامة كاملة لعمل الخدمة",
          "لا يجتاز؛ الاحتراف منظومة تغيير آمن مدقق قابل للاستئناف لا لقطة موارد",
          "ينقصه وسم فقط",
          "يجتاز إن كان سريعًا",
        ],
        optionsEn: [
          "Full marks for the service running",
          "It does not pass; professionalism is a safe auditable resumable change system, not a resource snapshot",
          "Only missing a tag",
          "Passes if fast",
        ],
        answer: 1,
        explanationAr: "روبرك يوزع نقاطه على حدود وأمن وخط وتشغيل وتوثيق معًا.",
        explanationEn:
          "The rubric distributes points across boundaries, security, pipeline, operations, and documentation together.",
      },
      {
        questionAr: "أفضل بداية مشروع ختامي قبل أي كود؟",
        questionEn: "Best capstone start before any code?",
        optionsAr: [
          "إنشاء أكبر عدد موارد",
          "نسخ مشروع جاهز",
          "مخطط معمارية وجدول حدود وأدلة روبرك مصممة لكل بند",
          "تطبيق إنتاج مباشر",
        ],
        optionsEn: [
          "Create the most resources",
          "Copy a ready project",
          "Architecture diagram, boundary table, and rubric evidence designed per item",
          "Direct production apply",
        ],
        answer: 2,
        explanationAr:
          "حدود وأدلة مصممة مبكرًا تمنع إعادة هيكلة منصة كاملة لاحقًا.",
        explanationEn:
          "Boundaries and evidence designed early prevent restructuring a whole platform later.",
      },
      {
        questionAr: "بيئتان تتطابقان بنية وتختلفان حجمًا بلا نسخ كود. الآلية؟",
        questionEn:
          "Two environments matching in structure and differing in size with no code copying. Mechanism?",
        optionsAr: [
          "فروع كود طويلة لكل بيئة",
          "نسخ مجلدات وتحريرها",
          "مساحات عمل فقط",
          "وحدات منصة مثبتة نفسها بمدخلات وحالات وحسابات منفصلة",
        ],
        optionsEn: [
          "Long code branches per environment",
          "Copy folders and edit them",
          "Workspaces only",
          "The same pinned platform modules with separate inputs, states, and accounts",
        ],
        answer: 3,
        explanationAr: "نفس وحدات ببيانات مختلفة تطابق بلا انحراف نسخ.",
        explanationEn:
          "Same modules with different data match with no copy drift.",
      },
      {
        questionAr:
          "محاكاة حادث كشفت دفترًا لا يعمل وصلاحية ناقصة. قيمة ذلك قبل تسليم؟",
        questionEn:
          "Incident simulation exposed a broken runbook and missing permission. Its value before submission?",
        optionsAr: [
          "فجوات اكتشفت بلا ضغط حقيقي وتصلح ببوابات وحدود ودفتر مجرب",
          "فشل يجب إخفاؤه",
          "لا قيمة تدريبية",
          "سبب حذف دفاتر",
        ],
        optionsEn: [
          "Gaps discovered with no real pressure, fixed by gates, boundaries, and a tested runbook",
          "Failure to hide",
          "No training value",
          "Reason to delete runbooks",
        ],
        answer: 0,
        explanationAr:
          "محاكاة آمنة تحول حادثًا مستقبليًا مكلفًا إلى إصلاح نظام رخيص الآن.",
        explanationEn:
          "Safe simulation turns a costly future incident into a cheap system fix now.",
      },
    ],
  },
];
