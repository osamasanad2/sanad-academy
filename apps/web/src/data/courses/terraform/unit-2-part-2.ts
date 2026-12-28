import type { CourseLesson } from "@/data/course-types";

export const terraformUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "modules-design",
    titleAr:
      "الوحدات: تركيب قابل لإعادة الاستخدام بلا تجريد زائد (Modules: reusable composition without over-abstraction)",
    titleEn: "Modules: reusable composition without over-abstraction",
    summaryAr:
      "تصميم وحدات (Modules) محلية ومن سجل (Registry) وGit بإصدارات مثبتة: مدخلات ومخرجات كعقود، وتركيب وحدات صغيرة في منصات، وبنية مجلد قياسية وأمثلة واختبارات، ومتى يكون التجريد دينًا يجب تجنبه لا إنجازًا يحتفي به.",
    summaryEn:
      "Designing local, registry, and Git modules with pinned versions: inputs and outputs as contracts, composing small modules into platforms, standard folder structure with examples and tests, and when abstraction is debt to avoid, not an achievement to celebrate.",
    duration: "65 دقيقة",
    source: "https://developer.hashicorp.com/terraform/language/modules",
    prerequisitesAr: [
      "خلفيات بعيدة وقفل وفصل بيئات حقيقي.",
      "متغيرات ومخرجات ومحليات كواجهات مشروع.",
      "تكرار for_each بعناوين مستقرة.",
    ],
    prerequisitesEn: [
      "Remote backends, locking, and real environment separation.",
      "Variables, outputs, and locals as project interfaces.",
      "for_each repetition with stable addresses.",
    ],
    objectivesAr: [
      "استخراج وحدة من نمط متكرر فعلًا لا متخيل.",
      "تصميم مدخلات قليلة ومخرجات مستقرة كعقود.",
      "تركيب وحدات شبكة وحوسبة وبيانات في منصة.",
      "استهلاك وحدات سجل وGit بإصدارات مثبتة ومراجعة.",
      "الحكم على تجريد: قيمة إعادة استخدام أم دين صيانة.",
    ],
    objectivesEn: [
      "Extract a module from a truly repeated pattern, not an imagined one.",
      "Design few inputs and stable outputs as contracts.",
      "Compose network, compute, and data modules into a platform.",
      "Consume registry and Git modules with pinned, reviewed versions.",
      "Judge abstraction: reuse value or maintenance debt.",
    ],
    explanationAr: [
      "الوحدة (Module) مجموعة موارد بواجهة: مدخلات تضبطها ومخرجات تعلنها وداخل يخفى. كل مجلد Terraform وحدة بذاته؛ المشروع الجذري وحدة تستدعي وحدات فرعية. قيمة الوحدة إعادة استخدام نمط مجرّب باتساق: شبكة قياسية بفرعيات ووسوم وسياسات، خدمة حاويات بموازن وسجلات وتنبيهات. كل بيئة تستدعي نفس الوحدة بمدخلات مختلفة فتتطابق البنية وتختلف الأحجام.",
      "واجهة الوحدة عقد: مدخلات قليلة بأنواع وتحقق وافتراضيات آمنة، ومخرجات مستقرة موثقة يعتمد عليها المستهلكون. كسر العقد بتغيير اسم مدخل أو مخرج تغيير كاسر يستحق إصدارًا رئيسيًا جديدًا وملاحظات هجرة. داخل الوحدة حرية إعادة هيكلة ما دام العقد ثابتًا وخطة المستهلك صفرية؛ هذه هي قيمة التغليف الحقيقية.",
      "مصادر الوحدات: محلية بمسار نسبي لتطوير فريق واحد، وسجل Terraform لوحدات مجتمع ناضجة كوحدات VPC وEKS الشهيرة، وGit بوسم إصدار لمشاركة داخلية بين فرق. في كل مصدر ثبّت الإصدار دائمًا وراجع تغييراته كتبعية برمجية؛ وحدة بلا تثبيت قد تتغير تحتك في init قادم فتظهر خطة غريبة بلا تغيير في كودك. وافحص أمنيًا ما تستورده: وحدة خارجية تنشئ موارد بصلاحياتك.",
      "التجريد الزائد دين: وحدة بخمسين مدخلًا تلف موردًا واحدًا، أو طبقات وحدات تستدعي وحدات بلا قيمة مضافة، أو تعميم لنمط استخدم مرة واحدة. قاعدة الاستخراج: النمط تكرر ثلاث مرات أو يحمل سياسة أمنية يجب توحيدها. ابدأ بموارد صريحة، واستخرج عند التكرار الحقيقي، واجعل كل وحدة قابلة للفهم من README وأمثلة تشغيل قبل قراءة داخلها.",
    ],
    explanationEn: [
      "A module is a resource group with an interface: inputs you tune, outputs it publishes, and a hidden interior. Every Terraform directory is a module itself; the root project is a module calling child modules. A module's value is reusing a proven pattern consistently: a standard network with subnets, tags, and policies; a container service with balancer, logs, and alerts. Each environment calls the same module with different inputs, so structure matches while sizes differ.",
      "A module interface is a contract: few inputs with types, validation, and safe defaults, and stable documented outputs consumers depend on. Breaking the contract by renaming an input or output is a breaking change deserving a new major version and migration notes. Inside the module, refactoring is free as long as the contract holds and the consumer plan stays zero; that is encapsulation's real value.",
      "Module sources: local relative paths for one team's development, the Terraform Registry for mature community modules like the famous VPC and EKS modules, and Git with a version tag for internal sharing across teams. In every source pin the version always and review changes like a software dependency; an unpinned module may change beneath you at next init, producing a strange plan with no change in your code. Security-review what you import: an external module creates resources with your permissions.",
      "Over-abstraction is debt: a module with fifty inputs wrapping one resource, layers of modules calling modules with no added value, or generalizing a pattern used once. The extraction rule: the pattern repeated three times, or it carries a security policy that must be unified. Start with explicit resources, extract on real repetition, and make every module understandable from its README and runnable examples before reading its interior.",
    ],
    sections: [
      {
        title: {
          ar: "وحدة شبكة قياسية بواجهة عقد (A standard network module with a contract interface)",
          en: "A standard network module with a contract interface",
        },
        paragraphs: {
          ar: [
            "وحدة شبكة تأخذ نطاقًا وبيئة وقائمة مناطق، وتنشئ شبكة وفرعيات عامة وخاصة وبوابات ووسومًا موحدة، وتعلن معرفات الشبكة والفرعيات مخرجات. مستهلكها لا يعرف تفاصيل التوجيه ولا يحتاج؛ يعرف العقد. تحسين داخل الوحدة كإضافة سجلات تدفق يسري على كل البيئات بتحديث إصدار مراجع وخطة لكل بيئة.",
            "لاحظ قلة المدخلات: ما يختلف فعلًا بين بيئات فقط. النطاقات الفرعية تحسب داخل الوحدة من النطاق الأب، والوسوم تبنى من البيئة، والسياسات ثابتة كقرار منصة. كل مدخل إضافي سؤال: هل يحتاج مستهلك ضبطه فعلًا أم هو قرار منصة يجب توحيده؟ الواجهة الصغيرة وحدة قوية.",
          ],
          en: [
            "A network module takes a range, environment, and zone list, creates a network with public and private subnets, gateways, and unified tags, and publishes network and subnet IDs as outputs. Its consumer does not know routing details and need not; they know the contract. An interior improvement like flow logs reaches every environment through a reviewed version update and a plan per environment.",
            "Notice the few inputs: only what truly differs across environments. Subnets compute inside the module from the parent range, tags build from environment, and policies are fixed as platform decisions. Every extra input asks: does a consumer truly need to tune this, or is it a platform decision to unify? A small interface is a strong module.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'module "network" {\n  source = "./modules/network"\n\n  environment = var.environment\n  cidr_block  = "10.0.0.0/16"\n  azs         = ["eu-west-1a", "eu-west-1b"]\n}\n\nmodule "service" {\n  source = "./modules/container-service"\n\n  environment       = var.environment\n  vpc_id            = module.network.vpc_id            # output -> input\n  private_subnet_ids = module.network.private_subnet_ids\n  image             = var.app_image\n}\n# Composition: small contract modules wired by outputs and inputs.',
          explanation: {
            ar: "تركيب وحدات صغيرة تتواصل بمخرجات ومدخلات معلنة فقط.",
            en: "Composing small modules communicating only through declared outputs and inputs.",
          },
          expectedOutput: "Plan: 14 to add, 0 to change, 0 to destroy.",
        },
        table: {
          title: {
            ar: "جدول إرشاد: أي مصدر وحدة؟ (Decision guide: which module source?)",
            en: "Decision guide: which module source?",
          },
          headers: {
            ar: ["المصدر", "يناسب", "ضابط"],
            en: ["Source", "Fits", "Control"],
          },
          rows: [
            {
              cellsAr: [
                "محلي بمسار",
                "فريق واحد يطوّر ويستهلك",
                "مراجعة كود عادية في نفس المستودع",
              ],
              cellsEn: [
                "Local path",
                "One team develops and consumes",
                "Normal code review in the same repository",
              ],
            },
            {
              cellsAr: [
                "سجل Terraform",
                "أنماط ناضجة معقدة كـVPC وEKS",
                "تثبيت إصدار وفحص أمني ومراجعة تغييرات",
              ],
              cellsEn: [
                "Terraform Registry",
                "Mature complex patterns like VPC and EKS",
                "Pin version, security review, change review",
              ],
            },
            {
              cellsAr: [
                "Git بوسم إصدار",
                "مشاركة داخلية بين فرق",
                "وسم ثابت لا فرع متحرك أبدًا",
              ],
              cellsEn: [
                "Git with version tag",
                "Internal sharing across teams",
                "Fixed tag, never a moving branch",
              ],
            },
            {
              cellsAr: [
                "نسخ ولصق",
                "لا يناسب أبدًا",
                "تكرار ينحرف بصمت بين البيئات",
              ],
              cellsEn: [
                "Copy and paste",
                "Never fits",
                "Repetition drifting silently across environments",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مخرجات مستقرة عقود لا تفاصيل (Tip: stable outputs are contracts, not details)",
            en: "Tip: stable outputs are contracts, not details",
          },
          body: {
            ar: "اعلن ما يحتاجه المستهلكون فعلًا؛ كل مخرج إضافي التزام صيانة وتوافق مستقبلي.",
            en: "Publish what consumers truly need; every extra output is a maintenance and compatibility commitment.",
          },
        },
      },
      {
        title: {
          ar: "بنية وحدة قابلة للصيانة والاختبار (Maintainable, testable module structure)",
          en: "Maintainable, testable module structure",
        },
        paragraphs: {
          ar: [
            "وحدة ناضجة مجلدها واضح: main للموارد، وvariables للعقد المدخل، وoutputs للعقد المخرج، وversions لقيود Terraform والمزودات، وREADME بعقد وأمثلة، ومجلد examples بأمثلة تشغيل حقيقية، واختبارات تتحقق من سلوكها. مثال تشغيل يعمل فعلًا أصدق توثيق؛ مثال ميت في README يكذب على أول مستهلك.",
            "قيود إصدارات داخل الوحدة: حد أدنى لإصدار Terraform وقيود مزودات واسعة بما يكفي ليتشاركها المستهلكون دون صراع، لكن لا مفتوحة على كاسر مستقبلي. الوحدة لا تعرّف provider بنفسها عادة بل تستقبل إعدادات المزود من الجذر؛ استثناء وحدات تحتاج مناطق متعددة تمرر لها إعدادات بديلة صراحة كما في درس المزودات التالي.",
          ],
          en: [
            "A mature module folder is clear: main for resources, variables for the input contract, outputs for the output contract, versions for Terraform and provider constraints, a README with contract and examples, an examples folder with truly runnable examples, and tests verifying behaviour. A runnable example is the truest documentation; a dead README example lies to the first consumer.",
            "Version constraints inside the module: a minimum Terraform version and provider constraints wide enough for consumers to share without conflict, but not open to a future breaker. A module usually does not define provider itself but receives provider configurations from the root; the exception is modules needing multiple regions, passed alternate configurations explicitly as in the next providers lesson.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "modules/network/\n  main.tf        # resources\n  variables.tf   # input contract: types, validation, defaults\n  outputs.tf     # output contract: stable, documented\n  versions.tf    # required_version + provider constraints\n  README.md      # contract, usage, migration notes\n  examples/basic/main.tf   # runnable example, tested in CI\n  tests/network.tftest.hcl # behaviour tests (testing lesson)",
          explanation: {
            ar: "بنية قياسية تجعل الوحدة مفهومة ومختبرة وقابلة للصيانة.",
            en: "Standard structure making the module understandable, tested, and maintainable.",
          },
          expectedOutput: "example plan: clean, module contract honoured",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الوحدة لا تملك خلفية (Note: a module owns no backend)",
            en: "Note: a module owns no backend",
          },
          body: {
            ar: "الحالة والخلفية للجذر المستدعي فقط؛ الوحدة الفرعية موارد وواجهة بلا ذاكرة مستقلة.",
            en: "State and backend belong to the calling root only; a child module is resources and interface with no independent memory.",
          },
        },
      },
      {
        title: {
          ar: "متى لا تستخرج وحدة؟ (When not to extract a module?)",
          en: "When not to extract a module?",
        },
        paragraphs: {
          ar: [
            "نمط استخدم مرة، أو موارد تختلف أكثر مما تتشابه، أو فريق لا يملك صيانة واجهة وإصدارات: كلها حالات موارد صريحة أصدق من تجريد متكلف. الوحدة التزام صيانة واختبار وتوافق؛ إن لم تكن قيمة التكرار أو توحيد سياسة أمنية أكبر من كلفة الالتزام، فلا وحدة. التجريد المبكر يعقّد التغيير الأول الحقيقي حين تكتشف أن النمط المتخيل لا يشبه الواقع.",
            "علامات دين تجريد قائم: مدخلات كثيرة لا يستخدم معظمها أحد، وشروط داخلية متشعبة لكل مستهلك، وتغيير بسيط يتطلب لمس طبقات وحدات متعددة. العلاج تفكيك شجاع إلى موارد صريحة أو وحدات أصغر بحدود مسؤولية حقيقية، مع moved تحفظ الموارد الحية أثناء التفكيك.",
          ],
          en: [
            "A pattern used once, resources differing more than they resemble, or a team unable to maintain an interface and versions: all cases where explicit resources are truer than forced abstraction. A module is a maintenance, testing, and compatibility commitment; if repetition value or security-policy unification is not greater than commitment cost, no module. Premature abstraction complicates the first real change when the imagined pattern proves unlike reality.",
            "Signs of existing abstraction debt: many inputs nobody mostly uses, branching internal conditionals per consumer, and a simple change requiring touching multiple module layers. The cure is brave decomposition into explicit resources or smaller modules with real responsibility boundaries, with moved preserving live resources during decomposition.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            '# Debt smell: 40 inputs wrapping one bucket, used once.\n# Cure: explicit resource until the pattern truly repeats.\nresource "aws_s3_bucket" "logs" {\n  bucket = "sanad-logs-${var.environment}"\n  tags   = local.common_tags\n}\n# Extract later when 3+ buckets share policy: encryption, versioning,\n# lifecycle, access logging -- then the module earns its interface.',
          explanation: {
            ar: "مورد صريح صادق حتى يثبت التكرار قيمة التجريد.",
            en: "An honest explicit resource until repetition proves abstraction value.",
          },
          expectedOutput: "Plan: 1 to add, 0 to change, 0 to destroy.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: وحدة خارجية بصلاحياتك (Warning: an external module with your permissions)",
            en: "Warning: an external module with your permissions",
          },
          body: {
            ar: "افحص كود الوحدة وسياساتها قبل اعتمادها؛ ما تنشئه بصلاحيات إنتاجك مسؤوليتك كأنه كودك.",
            en: "Review a module's code and policies before adopting; what it creates with your production permissions is your responsibility as if your code.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: وحدة بلا تثبيت إصدار (Mistake: an unpinned module version)",
          en: "Mistake: an unpinned module version",
        },
        body: {
          ar: "تتغير تحتك عند init قادم فتظهر خطة غريبة بلا تغيير كود؛ ثبّت وراجع الترقية كتبعية.",
          en: "It changes beneath you at next init producing a strange plan with no code change; pin and review upgrades as dependencies.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجريد نمط استخدم مرة (Mistake: abstracting a once-used pattern)",
          en: "Mistake: abstracting a once-used pattern",
        },
        body: {
          ar: "واجهة وصيانة وتوافق بلا قيمة تكرار؛ موارد صريحة حتى يتكرر النمط فعلًا.",
          en: "Interface, maintenance, and compatibility with no repetition value; explicit resources until the pattern truly repeats.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: كسر عقد بلا إصدار رئيسي (Mistake: breaking a contract without a major version)",
          en: "Mistake: breaking a contract without a major version",
        },
        body: {
          ar: "تغيير اسم مدخل أو مخرج يكسر المستهلكين صامتًا؛ إصدار رئيسي وملاحظات هجرة واجبة.",
          en: "Renaming an input or output breaks consumers silently; a major version and migration notes are mandatory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: استخراج وحدة مخزن آمن (Exercise: extract a safe bucket module)",
          en: "Exercise: extract a safe bucket module",
        },
        prompt: {
          ar: "ثلاثة مخازن تتشابه بتشفير وإصدارات وسجلات وصول: صمم وحدة بمدخلات قليلة ومخرجات مستقرة ومثال تشغيل.",
          en: "Three buckets share encryption, versioning, and access logging: design a module with few inputs, stable outputs, and a runnable example.",
        },
        requirements: {
          ar: [
            "عقد مدخلات ومخرجات موثق.",
            "سياسة أمنية موحدة داخل الوحدة لا مدخلات.",
          ],
          en: [
            "Documented input and output contract.",
            "Unified security policy inside the module, not inputs.",
          ],
        },
        hint: {
          ar: "ما يختلف بين المخازن مدخل؛ ما يجب توحيده سياسة داخلية.",
          en: "What differs across buckets is input; what must unify is internal policy.",
        },
        solution: {
          language: "hcl",
          code: 'module "logs_bucket" {\n  source = "./modules/secure-bucket"\n  name        = "sanad-logs-${var.environment}"\n  environment = var.environment\n}\n# Inside: encryption + versioning + public block + access logging fixed.\n# Outputs: bucket_id, bucket_arn (stable contract).',
          explanation: {
            ar: "وحدة سياسة موحدة بواجهة صغيرة وعقد مستقر.",
            en: "A unified-policy module with a small interface and stable contract.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق تجريد زائد (Exercise: audit over-abstraction)",
          en: "Exercise: audit over-abstraction",
        },
        prompt: {
          ar: "وحدة بخمسة وثلاثين مدخلًا تلف موردًا واحدًا وتستخدم مرة: اكتب حكمك وخطة تفكيك آمنة بـmoved.",
          en: "A module with thirty-five inputs wrapping one resource used once: write your verdict and a safe decomposition plan with moved.",
        },
        requirements: {
          ar: [
            "حكم مبرر بكلفة صيانة مقابل قيمة.",
            "نقل عناوين بلا إعادة إنشاء.",
          ],
          en: [
            "A verdict justified by maintenance cost versus value.",
            "Address moves with no recreation.",
          ],
        },
        hint: {
          ar: "قارن كلفة الواجهة بقيمة تكرار غير موجود.",
          en: "Compare interface cost with nonexistent repetition value.",
        },
        solution: {
          language: "hcl",
          code: '# Verdict: decompose. One use, 35 inputs, no policy unification.\nmoved {\n  from = module.bucket.aws_s3_bucket.this\n  to   = aws_s3_bucket.logs\n}\nresource "aws_s3_bucket" "logs" {\n  bucket = "sanad-logs-${var.environment}"\n  tags   = local.common_tags\n}\n# Plan must be zero destroy/create from decomposition alone.',
          explanation: {
            ar: "تفكيك شجاع يحفظ المورد الحي ويزيل دين التجريد.",
            en: "Brave decomposition preserving the live resource and removing abstraction debt.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوحدة موارد بواجهة عقد مدخلات ومخرجات.",
      "استخرج عند تكرار حقيقي أو سياسة توحيد.",
      "ثبّت إصدار كل وحدة خارجية وراجعها أمنيًا.",
      "واجهة صغيرة ومخرجات مستقرة وحدة قوية.",
      "تجريد زائد دين يفكك بشجاعة وmoved آمن.",
    ],
    takeawaysEn: [
      "A module is resources with an input/output contract interface.",
      "Extract on real repetition or policy unification.",
      "Pin every external module version and security-review it.",
      "Small interface and stable outputs make a strong module.",
      "Over-abstraction is debt, bravely decomposed with safe moved.",
    ],
    glossary: [
      {
        term: "وحدة (Module)",
        definition: {
          ar: "وحدة: موارد مغلفة بواجهة مدخلات ومخرجات.",
          en: "Resources wrapped in an input/output interface.",
        },
      },
      {
        term: "عقد واجهة (Interface Contract)",
        definition: {
          ar: "عقد واجهة: مدخلات ومخرجات مستقرة يعتمد عليها مستهلكون.",
          en: "Stable inputs and outputs consumers depend on.",
        },
      },
      {
        term: "سجل وحدات (Registry)",
        definition: {
          ar: "سجل وحدات: مكتبة وحدات مجتمع بإصدارات.",
          en: "A community module library with versions.",
        },
      },
      {
        term: "تركيب (Composition)",
        definition: {
          ar: "تركيب: وصل وحدات صغيرة بمخرجات ومدخلات.",
          en: "Wiring small modules by outputs and inputs.",
        },
      },
      {
        term: "تجريد زائد (Over-abstraction)",
        definition: {
          ar: "تجريد زائد: واجهة كلفة بلا قيمة تكرار.",
          en: "Interface cost with no repetition value.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform demo: module composition shape\n# module "network" { source = "./modules/network" ... }\n# module "service" { vpc_id = module.network.vpc_id ... }\nlocals {\n  module_rule = "extract on real repetition or policy unification"\n}\noutput "rule" { value = local.module_rule }',
    quiz: [
      {
        questionAr:
          "نمط شبكة تكرر في ثلاث بيئات بسياسات أمنية يجب توحيدها. القرار؟",
        questionEn:
          "A network pattern repeated in three environments with security policies to unify. Decision?",
        optionsAr: [
          "نسخ ولصق لكل بيئة",
          "استخراج وحدة بواجهة صغيرة وعقد مستقر",
          "متغيرات أكثر في كل نسخة",
          "تجاهل التوحيد",
        ],
        optionsEn: [
          "Copy and paste per environment",
          "Extract a module with a small interface and stable contract",
          "More variables in each copy",
          "Ignore unification",
        ],
        answer: 1,
        explanationAr: "تكرار حقيقي وسياسة توحيد هما مبررا الوحدة الكلاسيكيان.",
        explanationEn:
          "Real repetition and policy unification are the classic module justifications.",
      },
      {
        questionAr:
          "خطة غريبة ظهرت بعد init دون تغيير كودك، ووحدة سجل بلا تثبيت. السبب المرجح؟",
        questionEn:
          "A strange plan appeared after init with no code change, and a registry module is unpinned. Likely cause?",
        optionsAr: [
          "انحراف شبكة",
          "انتهاء حالة",
          "الوحدة ترقّت صامتًا إلى إصدار جديد غيّر مواردها",
          "خطأ تنسيق",
        ],
        optionsEn: [
          "Network drift",
          "State expiry",
          "The module silently upgraded to a new version changing its resources",
          "Formatting error",
        ],
        answer: 2,
        explanationAr:
          "بلا تثبيت إصدار تتحرك التبعية تحتك؛ ثبّت وراجع الترقيات.",
        explanationEn:
          "Without version pinning the dependency moves beneath you; pin and review upgrades.",
      },
      {
        questionAr: "وحدة بخمسين مدخلًا تلف موردًا واحدًا وتستخدم مرة. الحكم؟",
        questionEn:
          "A module with fifty inputs wraps one resource and is used once. Verdict?",
        optionsAr: [
          "تصميم مثالي مرن",
          "يحتاج مدخلات أكثر",
          "يجب تعميمه أكثر",
          "تجريد زائد دين؛ موارد صريحة حتى يتكرر النمط فعلًا",
        ],
        optionsEn: [
          "Perfect flexible design",
          "Needs more inputs",
          "Generalize it further",
          "Over-abstraction debt; explicit resources until the pattern truly repeats",
        ],
        answer: 3,
        explanationAr: "كلفة واجهة وصيانة بلا قيمة تكرار أو توحيد سياسة.",
        explanationEn:
          "Interface and maintenance cost with no repetition or policy value.",
      },
      {
        questionAr:
          "غيّرت اسم مخرج وحدة يعتمد عليه مستهلكون في تحديث صغير. الخطر؟",
        questionEn:
          "You renamed a module output consumers depend on in a minor update. Danger?",
        optionsAr: [
          "كسر عقد صامت يفشل خطط المستهلكين؛ يستحق إصدارًا رئيسيًا وهجرة موثقة",
          "لا خطر، الأسماء تجميلية",
          "يُصلح تلقائيًا",
          "يؤثر على التنسيق فقط",
        ],
        optionsEn: [
          "Silent contract break failing consumer plans; deserves a major version and documented migration",
          "No danger, names are cosmetic",
          "Auto-fixed",
          "Affects formatting only",
        ],
        answer: 0,
        explanationAr:
          "المخرجات عقد عام؛ كسره تغيير كاسر بكل معايير البرمجيات.",
        explanationEn:
          "Outputs are a public contract; breaking them is a breaking change by every software standard.",
      },
    ],
  },
  {
    slug: "data-sources-providers",
    titleAr:
      "مصادر البيانات والمزودات المتعددة: قراءة الواقع وتوجيهه (Data sources and multiple providers)",
    titleEn:
      "Data sources and multiple providers: reading reality and routing it",
    summaryAr:
      "قراءة موجود دون إدارته بمصادر بيانات (Data Sources): صور أنظمة وشبكات قائمة وأسرار وهويات، وإعدادات مزود بديلة (Provider Aliases) لمناطق وحسابات متعددة، وتمرير المزودات إلى الوحدات، وافتراض أدوار (Assume Role) بحدود صلاحيات واضحة.",
    summaryEn:
      "Reading existing things without managing them via data sources: OS images, existing networks, secrets, and identities; alternate provider configurations (aliases) for multiple regions and accounts; passing providers into modules; and assume-role with clear permission boundaries.",
    duration: "60 دقيقة",
    source: "https://developer.hashicorp.com/terraform/language/data-sources",
    prerequisitesAr: [
      "وحدات بعقود مدخلات ومخرجات وتركيب منصة.",
      "مراجع تربط الموارد وتصنع اعتماديات.",
      "فصل بيئات بحسابات وحالات منفصلة.",
    ],
    prerequisitesEn: [
      "Modules with input/output contracts and platform composition.",
      "References linking resources and creating dependencies.",
      "Environment separation by accounts and states.",
    ],
    objectivesAr: [
      "قراءة موجود بمصادر بيانات دون ملكية أو حذف.",
      "اختيار أحدث صورة نظام بمرشحات آمنة ومثبتة عند الحاجة.",
      "توجيه موارد لمناطق وحسابات بأسماء مستعارة للمزود.",
      "تمرير إعدادات مزود بديلة إلى وحدات تحتاجها.",
      "افتراض أدوار بصلاحيات محدودة قابلة للتدقيق.",
    ],
    objectivesEn: [
      "Read existing things with data sources without ownership or deletion.",
      "Select the latest OS image with safe filters, pinned when needed.",
      "Route resources to regions and accounts with provider aliases.",
      "Pass alternate provider configurations into modules needing them.",
      "Assume roles with limited, auditable permissions.",
    ],
    explanationAr: [
      "مصدر البيانات (Data Source) قراءة معلنة لواقع موجود: أحدث صورة نظام من ناشر موثوق، شبكة بنتها منصة أخرى، منطقة توفر متاحة، هوية المتصل الحالية، سر من مدير أسرار. يقرأ عند الخطة غالبًا ويعرّض خصائص للمراجع، لكنه لا يملك ولا يحذف؛ إزالته من الكود لا تمس الواقع. هو جسر بين بنيتك المدارة وعالم أوسع يديره غيرك.",
      "أخطر مصدر بيانات شائع أحدث صورة نظام بلا تثبيت: صورة جديدة تنشر فتتغير الخطة وتستبدل خوادم في توقيت لم تختره. مرشحات دقيقة بمالك موثوق واسم ونمط معمارية تقلل المفاجأة، وتثبيت معرف صورة محدد في إنتاج يجعل الترقية قرارًا مراجعًا مجدولًا. القاعدة: حداثة تلقائية في تطوير مقبولة، وفي إنتاج ترقية مقصودة مختبرة.",
      "إعدادات المزود البديلة (Provider Aliases) نسخ مسماة من مزود واحد بمناطق أو حسابات أو أدوار مختلفة: aws بمنطقة رئيسية وaws.replica بمنطقة نسخ احتياطي. المورد يختار إعداده ببيانات provider الوصفية. بهذا تدير بنية متعددة المناطق من مشروع واحد برسمة اعتماد واحدة، كنسخ تخزين عبر مناطق وDNS عالمي وشهادات بمنطقة خاصة.",
      "الوحدات التي تحتاج مزودات بديلة تعلنها في required_providers بأسماء مستعارة متوقعة، والجذر يمرر إعداداته الفعلية في كتلة module. وافتراض الدور (Assume Role) يجعل المزود يعمل بصلاحيات دور محدود مؤقت بدل مفاتيح شخصية واسعة، مع سجل تدقيق يربط كل عمل بهوية ودور. حدود الصلاحيات تصميم أمني يظهر في إعداد المزود نفسه لا وثيقة جانبية.",
    ],
    explanationEn: [
      "A data source is a declared read of existing reality: latest OS image from a trusted publisher, a network another platform built, available zones, current caller identity, a secret from a secrets manager. It usually reads at plan time and exposes attributes for references, but owns and deletes nothing; removing it from code does not touch reality. It is a bridge between your managed infrastructure and a wider world others manage.",
      "The most dangerous common data source is latest OS image unpinned: a new image publishes, the plan changes, and servers replace at a time you did not choose. Precise filters by trusted owner, name, and architecture pattern reduce surprise, and pinning a specific image ID in production makes upgrade a reviewed, scheduled decision. The rule: automatic freshness acceptable in development; in production, deliberate tested upgrade.",
      "Provider aliases are named copies of one provider with different regions, accounts, or roles: aws in a primary region and aws.replica in a backup region. A resource chooses its configuration with the provider meta-argument. Thus you manage multi-region infrastructure from one project with one dependency graph, like cross-region storage replication, global DNS, and certificates in a special region.",
      "Modules needing alternate providers declare them in required_providers as expected aliases, and the root passes its actual configurations in the module block. Assume role makes the provider work with limited temporary role permissions instead of broad personal keys, with an audit trail tying every action to identity and role. Permission boundaries are security design visible in provider configuration itself, not a side document.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة آمنة لصورة نظام وشبكة قائمة (Safe reading of an OS image and existing network)",
          en: "Safe reading of an OS image and existing network",
        },
        paragraphs: {
          ar: [
            "مرشحات صورة بمالك رسمي ونمط اسم ومعمارية تمنع التقاط صورة غريبة أو غير متوافقة. ومع ذلك في إنتاج ثبّت المعرف بعد اختبار، وجدول ترقيات صورة دورية بخطة استبدال مقصودة ونوافذ صيانة. مصدر البيانات يقرأ؛ قرار التوقيت لك لا لناشر الصورة.",
            "شبكة قائمة من منصة مركزية تقرأ بوسوم أو معرف معروف، وتستهلك فرعياتها بمراجع. ملكية واضحة: المنصة تدير الشبكة وفريقك يدير ما فوقها، ومصدر البيانات عقد قراءة بينهما. إن تغيرت الشبكة المركزية ظهر الأثر في خطتك قبل أن ينكسر تطبيقك.",
          ],
          en: [
            "Image filters by official owner, name pattern, and architecture prevent picking a foreign or incompatible image. Still, in production pin the ID after testing, and schedule periodic image upgrades with deliberate replacement plans and maintenance windows. The data source reads; timing decisions are yours, not the image publisher's.",
            "An existing network from a central platform is read by tags or known ID, and its subnets consumed by reference. Clear ownership: the platform manages the network, your team manages what runs above it, and the data source is a read contract between you. If the central network changes, impact appears in your plan before your app breaks.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'data "aws_ami" "ubuntu" {\n  most_recent = true\n  owners      = ["099720109477"]  # Canonical, official publisher only\n  filter {\n    name   = "name"\n    values = ["ubuntu/images/hvm-ssd/ubuntu-jammy-22.04-amd64-server-*"]\n  }\n  filter {\n    name   = "architecture"\n    values = ["x86_64"]\n  }\n}\n# Production discipline: pin the tested ID in a variable after validation;\n# upgrade images on a schedule, not when a publisher surprises you.',
          explanation: {
            ar: "مرشحات مالك ونمط ومعمارية لقراءة صورة موثوقة فقط.",
            en: "Owner, pattern, and architecture filters reading only a trusted image.",
          },
          expectedOutput: "data.aws_ami.ubuntu.id = ami-0123456789abcdef0",
        },
        table: {
          title: {
            ar: "جدول إرشاد: مصدر بيانات أم مورد أم متغير؟ (Decision guide: data source, resource, or variable?)",
            en: "Decision guide: data source, resource, or variable?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "الملكية"],
            en: ["Case", "Tool", "Ownership"],
          },
          rows: [
            {
              cellsAr: [
                "موجود يديره غيرك وتقرأه",
                "data source",
                "قراءة بلا ملكية ولا حذف",
              ],
              cellsEn: [
                "Existing, managed by others, you read",
                "data source",
                "Read with no ownership or deletion",
              ],
            },
            {
              cellsAr: [
                "تنشئه وتدير دورة حياته",
                "resource",
                "ملكية كاملة في حالتك",
              ],
              cellsEn: [
                "You create and manage its lifecycle",
                "resource",
                "Full ownership in your state",
              ],
            },
            {
              cellsAr: [
                "قيمة يمررها المستدعي صراحة",
                "variable",
                "عقد إدخال موثق",
              ],
              cellsEn: [
                "Value the caller passes explicitly",
                "variable",
                "Documented input contract",
              ],
            },
            {
              cellsAr: [
                "سر من مدير أسرار",
                "data source حساس",
                "قراءة لحظية بلا التزام في كود",
              ],
              cellsEn: [
                "Secret from a secrets manager",
                "Sensitive data source",
                "Momentary read, never committed in code",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أحدث صورة بلا تثبيت في إنتاج (Warning: latest image unpinned in production)",
            en: "Warning: latest image unpinned in production",
          },
          body: {
            ar: "نشر صورة جديدة قد يستبدل خوادمك في خطة لم تختر توقيتها؛ ثبّت ورقِّ بجدولة مختبرة.",
            en: "A new image publish can replace your servers in a plan whose timing you did not choose; pin and upgrade on a tested schedule.",
          },
        },
      },
      {
        title: {
          ar: "مناطق متعددة بأسماء مستعارة (Multiple regions with aliases)",
          en: "Multiple regions with aliases",
        },
        paragraphs: {
          ar: [
            "مخزن رئيسي ومنسوخ لمنطقة احتياطية وشهادة بمنطقة خاصة لخدمة عالمية: ثلاثة إعدادات مزود بأسماء مستعارة في مشروع واحد. كل مورد يعلن إعداده ببيانات provider، والمراجع بين المناطق تربط النسخ بمصدره في رسم واحد. خطأ منطقة واحدة لا يخفي حالة مناطق أخرى لأن الذاكرة والخطة موحدتان.",
            "تسمية الأسماء المستعارة بمعنى لا برقم: replica وglobal وdr أوضح من aws2. ووثق في README خريطة المناطق وسبب كل إعداد؛ مزود بديل بلا سبب موثق يربك أول مهندس مناوب في حادث ليلي. المناطق قرارات توفر وامتثال وكلفة، لا تفاصيل إعداد عابرة.",
          ],
          en: [
            "A primary bucket replicated to a backup region and a certificate in a special region for a global service: three provider configurations with aliases in one project. Each resource declares its configuration with the provider meta-argument, and cross-region references link replica to source in one graph. One region's error does not hide other regions' state because memory and plan are unified.",
            "Name aliases by meaning, not number: replica, global, dr are clearer than aws2. Document the region map and each configuration's reason in the README; an alternate provider with no documented reason confuses the first on-call engineer in a night incident. Regions are availability, compliance, and cost decisions, not passing configuration details.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'provider "aws" {\n  region = "eu-west-1"          # primary\n}\n\nprovider "aws" {\n  alias  = "replica"\n  region = "eu-central-1"       # backup region\n}\n\nresource "aws_s3_bucket" "logs" {\n  bucket = "sanad-logs-prod"\n}\n\nresource "aws_s3_bucket" "logs_replica" {\n  provider = aws.replica        # meta-argument routes this resource\n  bucket   = "sanad-logs-prod-replica"\n}',
          explanation: {
            ar: "إعدادا مزود بمنطقتين وتوجيه مورد النسخ باسم مستعار معنوي.",
            en: "Two provider configurations in two regions, routing the replica by meaningful alias.",
          },
          expectedOutput:
            "Plan: 2 to add (one per region), 0 to change, 0 to destroy.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أسماء مستعارة بمعنى تشغيلي (Tip: aliases with operational meaning)",
            en: "Tip: aliases with operational meaning",
          },
          body: {
            ar: "replica وdr وglobal تخبر المناوب بالقصد فورًا؛ أرقام مجردة تجبره على التخمين تحت الضغط.",
            en: "Replica, dr, and global tell the on-call engineer intent instantly; bare numbers force guessing under pressure.",
          },
        },
      },
      {
        title: {
          ar: "تمرير المزودات وأدوار محدودة (Passing providers and limited roles)",
          en: "Passing providers and limited roles",
        },
        paragraphs: {
          ar: [
            "وحدة نسخ عبر مناطق تعلن حاجتها لمزودين: رئيسي ونسخة، والجذر يمرر إعداداته الفعلية. بهذا تبقى الوحدة قابلة لإعادة الاستخدام في حسابات ومناطق مختلفة دون أن تفرض إعداداتها، وتبقى حدود الصلاحيات بيد الجذر المالك للحالة والاعتماد. عقد مزودات الوحدة جزء من واجهتها كمدخلاتها تمامًا.",
            "افتراض دور بصلاحيات مهمة محددة وجلسة مؤقتة يجعل كل تطبيق قابلًا للتدقيق: من افترض أي دور متى ولأي مشروع. مفاتيح شخصية واسعة طويلة العمر في إعداد مزود دين أمني؛ أدوار قصيرة بحدود مشروع وبيئة هي المعيار، وCI يفترضها بهوية موقعة قصيرة كما في درس الأمن وOIDC.",
          ],
          en: [
            "A cross-region replication module declares it needs two providers: primary and replica, and the root passes its actual configurations. Thus the module stays reusable across accounts and regions without imposing its settings, and permission boundaries remain with the root owning state and credentials. A module's provider contract is part of its interface exactly like its inputs.",
            "Assuming a role with task-specific permissions and a temporary session makes every apply auditable: who assumed which role, when, for which project. Broad long-lived personal keys in provider configuration are security debt; short roles bounded by project and environment are the standard, and CI assumes them with short signed identity as in the security and OIDC lesson.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'module "replication" {\n  source = "./modules/replication"\n\n  providers = {\n    aws         = aws           # primary configuration from root\n    aws.replica = aws.replica   # alternate configuration from root\n  }\n\n  bucket_name = "sanad-logs-prod"\n}\n\nprovider "aws" {\n  region = "eu-west-1"\n  assume_role {\n    role_arn     = "arn:aws:iam::123456789012:role/sanad-platform-prod"\n    session_name = "terraform-platform"\n  }\n}',
          explanation: {
            ar: "تمرير مزودات لعقد وحدة وافتراض دور محدود قابل للتدقيق.",
            en: "Passing providers to a module contract and assuming a limited auditable role.",
          },
          expectedOutput: "Plan: replication module resources in two regions",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: دور محدود لا مفاتيح واسعة (Security: limited role, not broad keys)",
            en: "Security: limited role, not broad keys",
          },
          body: {
            ar: "صلاحيات مهمة مؤقتة بسجل تدقيق خير من مفاتيح شخصية واسعة طويلة العمر في أي إعداد.",
            en: "Temporary task permissions with an audit trail beat broad long-lived personal keys in any configuration.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أحدث صورة إنتاج بلا تثبيت (Mistake: latest production image unpinned)",
          en: "Mistake: latest production image unpinned",
        },
        body: {
          ar: "توقيت ترقية خوادمك بيد ناشر الصورة؛ ثبّت معرفًا مختبرًا ورقِّ بجدولة مقصودة.",
          en: "Your server upgrade timing sits in the image publisher's hands; pin a tested ID and upgrade on a deliberate schedule.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مزود داخل وحدة فرعية (Mistake: provider defined inside a child module)",
          en: "Mistake: provider defined inside a child module",
        },
        body: {
          ar: "يفرض مناطق واعتمادًا على كل مستهلك ويكسر إعادة الاستخدام؛ الجذر يمرر الإعدادات.",
          en: "It imposes regions and credentials on every consumer and breaks reuse; the root passes configurations.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: مصدر بيانات لما تملكه (Mistake: data source for what you own)",
          en: "Mistake: data source for what you own",
        },
        body: {
          ar: "قراءة موردك المدارة كمصدر بيانات تخفي الاعتماد وتكسر الرسم؛ استخدم مرجع المورد مباشرة.",
          en: "Reading your managed resource as a data source hides dependency and breaks the graph; reference the resource directly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صورة موثوقة مثبتة (Exercise: trusted pinned image)",
          en: "Exercise: trusted pinned image",
        },
        prompt: {
          ar: "اكتب مصدر بيانات صورة بمرشحات مالك ونمط ومعمارية، ومتغير تثبيت إنتاج يتجاوزه عند تعيينه.",
          en: "Write an image data source with owner, pattern, and architecture filters, and a production pin variable overriding it when set.",
        },
        requirements: {
          ar: [
            "مالك رسمي فقط في المرشحات.",
            "تثبيت إنتاج صريح يتقدم على الأحدث.",
          ],
          en: [
            "Official owner only in filters.",
            "Explicit production pin taking precedence over latest.",
          ],
        },
        hint: {
          ar: "شرط ثلاثي يختار المثبت إن وجد وإلا الأحدث.",
          en: "A ternary chooses the pin if present, else latest.",
        },
        solution: {
          language: "hcl",
          code: 'variable "pinned_ami" {\n  type    = string\n  default = ""   # set in prod.tfvars after testing\n}\ndata "aws_ami" "ubuntu" {\n  most_recent = true\n  owners      = ["099720109477"]\n  filter {\n    name   = "name"\n    values = ["ubuntu/images/hvm-ssd/ubuntu-jammy-22.04-amd64-server-*"]\n  }\n}\nlocals {\n  ami_id = var.pinned_ami != "" ? var.pinned_ami : data.aws_ami.ubuntu.id\n}',
          explanation: {
            ar: "حداثة في تطوير وتثبيت مقصود في إنتاج بمتغير واحد.",
            en: "Freshness in development and deliberate pinning in production with one variable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نسخ عبر منطقتين (Exercise: cross-region replication shape)",
          en: "Exercise: cross-region replication shape",
        },
        prompt: {
          ar: "عرّف مزودين بأسماء مستعارة معنوية ومخزنين رئيسي ومنسوخ، ووثق سبب كل منطقة في تعليق تشغيلي.",
          en: "Define two providers with meaningful aliases and primary and replica buckets, documenting each region's reason in an operational comment.",
        },
        requirements: {
          ar: ["أسماء مستعارة بمعنى لا أرقام.", "توجيه صريح بمزود لكل مورد."],
          en: [
            "Aliases with meaning, not numbers.",
            "Explicit provider routing per resource.",
          ],
        },
        hint: {
          ar: "المنطقة قرار توفر وامتثال يوثق سببه.",
          en: "A region is an availability and compliance decision whose reason is documented.",
        },
        solution: {
          language: "hcl",
          code: 'provider "aws" { region = "eu-west-1" }              # primary: users + compliance\nprovider "aws" {\n  alias  = "dr"\n  region = "eu-central-1"                            # disaster recovery copy\n}\nresource "aws_s3_bucket" "logs" { bucket = "sanad-logs-prod" }\nresource "aws_s3_bucket" "logs_dr" {\n  provider = aws.dr\n  bucket   = "sanad-logs-prod-dr"\n}',
          explanation: {
            ar: "منطقتان بقصد موثق وتوجيه موارد صريح.",
            en: "Two regions with documented intent and explicit resource routing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مصدر البيانات قراءة بلا ملكية ولا حذف.",
      "صورة إنتاج مثبتة وترقيتها مجدولة مختبرة.",
      "أسماء مستعارة توجه موارد لمناطق وحسابات.",
      "الجذر يمرر المزودات والوحدة تعلن عقدها.",
      "أدوار محدودة مؤقتة قابلة للتدقيق دائمًا.",
    ],
    takeawaysEn: [
      "A data source reads with no ownership or deletion.",
      "Production images are pinned; upgrades scheduled and tested.",
      "Aliases route resources to regions and accounts.",
      "The root passes providers; the module declares its contract.",
      "Limited temporary roles, always auditable.",
    ],
    glossary: [
      {
        term: "مصدر بيانات (Data Source)",
        definition: {
          ar: "مصدر بيانات: قراءة معلنة لواقع موجود.",
          en: "A declared read of existing reality.",
        },
      },
      {
        term: "اسم مستعار للمزود (Provider Alias)",
        definition: {
          ar: "اسم مستعار: إعداد مزود بديل مسمى بمنطقة أو حساب.",
          en: "A named alternate provider configuration by region or account.",
        },
      },
      {
        term: "افتراض دور (Assume Role)",
        definition: {
          ar: "افتراض دور: صلاحيات مؤقتة محدودة بهوية مدققة.",
          en: "Temporary limited permissions with audited identity.",
        },
      },
      {
        term: "تثبيت صورة (Image Pinning)",
        definition: {
          ar: "تثبيت صورة: معرف محدد مختبر بدل الأحدث تلقائيًا.",
          en: "A specific tested ID instead of automatic latest.",
        },
      },
      {
        term: "عقد مزودات (Provider Contract)",
        definition: {
          ar: "عقد مزودات: إعدادات تعلن وحدة حاجتها إليها.",
          en: "Configurations a module declares it needs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform demo: data source shape\ndata "aws_caller_identity" "current" {}\ndata "aws_region" "current" {}\noutput "account" { value = data.aws_caller_identity.current.account_id }\noutput "region" { value = data.aws_region.current.region }',
    quiz: [
      {
        questionAr:
          "شبكة بنتها منصة مركزية وتحتاج فرعياتها دون إدارتها. الأداة؟",
        questionEn:
          "A network built by a central platform; you need its subnets without managing it. The tool?",
        optionsAr: [
          "مورد شبكة جديد مكرر",
          "حذف الشبكة المركزية",
          "مصدر بيانات يقرأ الشبكة وفرعياتها بلا ملكية",
          "نسخ معرفات يدويًا بلا عقد",
        ],
        optionsEn: [
          "A duplicate new network resource",
          "Delete the central network",
          "A data source reading the network and subnets with no ownership",
          "Hand-copy IDs with no contract",
        ],
        answer: 2,
        explanationAr: "القراءة المعلنة عقد بين مالكين دون نقل ملكية.",
        explanationEn:
          "Declared reading is a contract between owners without transferring ownership.",
      },
      {
        questionAr:
          "خوادم إنتاج استبدلت فجأة بعد نشر صورة نظام جديدة. السبب والعلاج؟",
        questionEn:
          "Production servers suddenly replaced after a new OS image publish. Cause and cure?",
        optionsAr: [
          "انحراف حالة؛ احذفها",
          "قفل عالق؛ اكسره",
          "تنسيق خاطئ؛ fmt",
          "مصدر أحدث صورة بلا تثبيت؛ ثبّت معرفًا مختبرًا ورقِّ بجدولة",
        ],
        optionsEn: [
          "State drift; delete it",
          "Stuck lock; break it",
          "Bad formatting; fmt",
          "Unpinned latest-image data source; pin a tested ID and upgrade on schedule",
        ],
        answer: 3,
        explanationAr: "توقيت الترقية يجب أن يكون قرارك المجدول لا حدث ناشر.",
        explanationEn:
          "Upgrade timing must be your scheduled decision, not a publisher event.",
      },
      {
        questionAr: "مخزن منسوخ لمنطقة احتياطية من نفس المشروع. الآلية؟",
        questionEn:
          "A bucket replicated to a backup region from the same project. Mechanism?",
        optionsAr: [
          "إعداد مزود باسم مستعار للمنطقة وتوجيه مورد النسخ إليه",
          "مشروع منفصل بلا رابط",
          "متغير منطقة واحد لكل شيء",
          "depends_on بين المنطقتين",
        ],
        optionsEn: [
          "A provider configuration aliased for the region, routing the replica resource to it",
          "A separate unlinked project",
          "One region variable for everything",
          "depends_on between regions",
        ],
        answer: 0,
        explanationAr: "الأسماء المستعارة تعدد إعدادات المزود في رسم واحد.",
        explanationEn: "Aliases multiply provider configurations in one graph.",
      },
      {
        questionAr: "وحدة تحتاج مزودين رئيسي ونسخة. من يعرّف الإعدادات الفعلية؟",
        questionEn:
          "A module needs primary and replica providers. Who defines actual configurations?",
        optionsAr: [
          "الوحدة تعرّف اعتمادها بنفسها",
          "الجذر يعرّف ويمرر؛ الوحدة تعلن عقد حاجتها فقط",
          "كل مستهلك يحرر داخل الوحدة",
          "لا حاجة لتعريف",
        ],
        optionsEn: [
          "The module defines its own credentials",
          "The root defines and passes; the module only declares its need contract",
          "Each consumer edits inside the module",
          "No definition needed",
        ],
        answer: 1,
        explanationAr:
          "حدود الصلاحيات والمناطق بيد مالك الحالة والاعتماد: الجذر.",
        explanationEn:
          "Permission and region boundaries belong to the state and credential owner: the root.",
      },
    ],
  },
  {
    slug: "refactoring-lifecycle",
    titleAr:
      "إعادة الهيكلة ودورة الحياة: تغيير آمن لبنية حية (Refactoring and lifecycle)",
    titleEn: "Refactoring and lifecycle: safe change to live infrastructure",
    summaryAr:
      "تغيير بنية تعمل دون كسرها: كتل moved وimport وremoved وcheck، واستبدال مقصود بـ-replace، وقواعد lifecycle من prevent_destroy وcreate_before_destroy وignore_changes وreplace_triggered_by، ومنهجية خطة صفرية لكل إعادة هيكلة نقية.",
    summaryEn:
      "Changing running infrastructure without breaking it: moved, import, removed, and check blocks; deliberate replacement with -replace; lifecycle rules prevent_destroy, create_before_destroy, ignore_changes, and replace_triggered_by; and a zero-plan methodology for every pure refactor.",
    duration: "65 دقيقة",
    source:
      "https://developer.hashicorp.com/terraform/language/resources/behavior",
    prerequisitesAr: [
      "وحدات ومصادر بيانات ومزودات متعددة.",
      "حالة وجراحتها الآمنة وانحرافها.",
      "استبدال متسلسل وقراءة موجاته في الخطة.",
    ],
    prerequisitesEn: [
      "Modules, data sources, and multiple providers.",
      "State, its safe surgery, and drift.",
      "Cascading replacement and reading its waves in plans.",
    ],
    objectivesAr: [
      "إعادة تسمية ونقل موارد بوحدات دون إعادة إنشاء.",
      "ضم موجود وإخراج من إدارة بكتل معلنة مراجعة.",
      "استبدال مورد مقصودًا بأمان وتوقيت مختار.",
      "ضبط قواعد دورة حياة بحدود ضيقة موثقة.",
      "تطبيق منهجية خطة صفرية لفصل الهيكلة عن التغيير.",
    ],
    objectivesEn: [
      "Rename and move resources into modules without recreation.",
      "Adopt existing and remove from management with declared reviewed blocks.",
      "Deliberately replace a resource safely at a chosen time.",
      "Set lifecycle rules with narrow documented bounds.",
      "Apply zero-plan methodology separating refactoring from change.",
    ],
    explanationAr: [
      "إعادة الهيكلة النقية تغيّر تنظيم الكود لا الواقع: إعادة تسمية، نقل لوحدة، تقسيم ملفات، تحويل count إلى for_each. معيار نجاحها خطة صفرية عدا إعلانات النقل؛ أي إنشاء أو حذف فيها خطأ عنوان يجب إصلاحه قبل الدمج. فصل الهيكلة عن تغيير السلوك في طلبات سحب منفصلة يجعل مراجعة كل منهما ممكنة؛ خلطهما يخفي تغييرًا خطرًا داخل ضجيج نقل كبير.",
      "أربع كتل معلنة تدير حدود الإدارة: moved ينقل عنوانًا، وimport يضم موجودًا، وremoved يخرج من الإدارة مع بقاء الواقع أو حذفه بقرار صريح، وcheck يؤكد افتراضات عن البنية بعد التطبيق كشهادة صالحة أو نقطة نهاية تستجيب. هذه الكتل كود يراجع ويختبر ويبقى سجلًا، خير من أوامر حالة عابرة لا أثر لها في Git.",
      "الاستبدال المقصود بـterraform apply -replace=address يعيد إنشاء مورد عالق أو ملوث بتوقيت تختاره وخطة تراها، بديلًا عن taint القديم المهمل. استخدمه لخادم بحالة داخلية فاسدة لا يصلحها تعديل، مع فهم أن تابعيه قد يتأثرون بمعرفه الجديد. استبدال بلا فهم موجة كاستبدال عشوائي؛ اقرأ الخطة كاملة وعدّ التابعين.",
      "قواعد lifecycle مفاتيح دقيقة بحدود ضيقة: prevent_destroy يرفض أي خطة تحذف موردًا حرجًا كقاعدة بيانات إنتاج، وcreate_before_destroy يبني البديل قبل حذف الأصيل لتقليل توقف حيث يسمح المزود، وignore_changes يتجاهل خصائص يديرها نظام آخر بتوثيق سبب، وreplace_triggered_by يستبدل موردًا عند تغير مورد مرتبط كشهادة تجدد. كل قاعدة استثناء موثق؛ تعميمها يخفي انحرافًا ويعطل تغييرًا مشروعًا.",
    ],
    explanationEn: [
      "Pure refactoring changes code organization, not reality: renaming, moving into a module, splitting files, converting count to for_each. Its success criterion is a zero plan except move declarations; any create or destroy in it is an address error to fix before merge. Separating refactoring from behaviour change into distinct pull requests makes reviewing each possible; mixing them hides a dangerous change inside large move noise.",
      "Four declared blocks manage management boundaries: moved relocates an address, import adopts existing, removed exits management with reality kept or deleted by explicit decision, and check asserts infrastructure assumptions after apply, like a valid certificate or responding endpoint. These blocks are reviewed, tested code remaining as record, better than transient state commands leaving no Git trace.",
      "Deliberate replacement with terraform apply -replace=address recreates a stuck or tainted resource at a time you choose with a plan you see, replacing the deprecated taint. Use it for a server with corrupt internal state no update fixes, understanding dependents may be affected by its new ID. Replacement without wave understanding is random replacement; read the full plan and count dependents.",
      "Lifecycle rules are precise switches with narrow bounds: prevent_destroy refuses any plan deleting a critical resource like a production database, create_before_destroy builds the replacement before deleting the original to reduce downtime where the provider allows, ignore_changes ignores attributes another system manages with documented reason, and replace_triggered_by replaces a resource when a linked one changes, like a renewed certificate. Every rule is a documented exception; generalizing them hides drift and blocks legitimate change.",
    ],
    sections: [
      {
        title: {
          ar: "منهجية الخطة الصفرية (Zero-plan methodology)",
          en: "Zero-plan methodology",
        },
        paragraphs: {
          ar: [
            "قبل إعادة هيكلة: خطة نظيفة تثبت نقطة بداية مستقرة. أثناءها: كتل moved لكل عنوان تغير. بعدها: خطة صفرية عدا النقل تثبت أن الواقع لم يمس. ثم طلب سحب هيكلة نقي يراجع بسرعة لأنه بلا أثر تشغيلي، يعقبه طلب تغيير سلوك منفصل بخطته الحقيقية. هذه المنهجية تحوّل إعادة هيكلة مخيفة إلى عملية روتينية آمنة متكررة.",
            "إن ظهر إنشاء أو حذف في خطة هيكلة فتوقف: عنوان منسي أو مرجع انكسر أو قيمة افتراضية تغيرت. إصلاحه في نفس الطلب واجب؛ دمجه على أمل إصلاح لاحق يعني إعادة إنشاء موارد حية بلا قرار. الخطة الصفرية ليست كمالًا شكليًا بل برهان سلامة.",
          ],
          en: [
            "Before refactoring: a clean plan proving a stable starting point. During it: moved blocks for every changed address. After it: a zero plan except moves proving reality untouched. Then a pure refactoring pull request reviewed quickly because it has no operational effect, followed by a separate behaviour-change request with its real plan. This methodology turns frightening refactoring into a safe repeatable routine.",
            "If create or destroy appears in a refactoring plan, stop: a forgotten address, broken reference, or changed default. Fixing it in the same request is mandatory; merging hoping for later repair means recreating live resources with no decision. The zero plan is not formal perfectionism but proof of safety.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "terraform plan   # BEFORE: clean baseline required\n# ... rename / move into module / count -> for_each + moved blocks ...\nterraform plan   # AFTER: moves only, 0 add / 0 change / 0 destroy\n# Merge pure refactor. Behaviour change goes in a SEPARATE pull request.",
          explanation: {
            ar: "خط أساس نظيف وخطة صفرية بعد النقل برهان سلامة الهيكلة.",
            en: "Clean baseline and zero plan after moves prove refactoring safety.",
          },
          expectedOutput:
            "Plan: 0 to add, 0 to change, 0 to destroy. (moves only)",
        },
        table: {
          title: {
            ar: "جدول إرشاد: أي كتلة حدود إدارة؟ (Decision guide: which management-boundary block?)",
            en: "Decision guide: which management-boundary block?",
          },
          headers: {
            ar: ["المهمة", "الكتلة", "أثر الواقع"],
            en: ["Task", "Block", "Reality effect"],
          },
          rows: [
            {
              cellsAr: [
                "عنوان تغير والمورد نفسه",
                "moved",
                "صفر مساس، نقل حالة فقط",
              ],
              cellsEn: [
                "Address changed, same resource",
                "moved",
                "Zero touch, state move only",
              ],
            },
            {
              cellsAr: [
                "موجود يدخل الإدارة",
                "import",
                "يُدار من الآن، صفر إعادة إنشاء",
              ],
              cellsEn: [
                "Existing enters management",
                "import",
                "Managed from now, zero recreation",
              ],
            },
            {
              cellsAr: [
                "يخرج من الإدارة ويبقى",
                "removed مع destroy=false",
                "يبقى حقيقيًا غير مدار",
              ],
              cellsEn: [
                "Exits management and stays",
                "removed with destroy=false",
                "Stays real, unmanaged",
              ],
            },
            {
              cellsAr: [
                "افتراض صحة بعد تطبيق",
                "check",
                "تأكيد وتنبيه بلا تغيير",
              ],
              cellsEn: [
                "Health assumption after apply",
                "check",
                "Assertion and alert, no change",
              ],
            },
            {
              cellsAr: [
                "مورد عالق يعاد إنشاؤه",
                "-replace",
                "حذف وإنشاء مقصودان بخطة",
              ],
              cellsEn: [
                "Stuck resource recreated",
                "-replace",
                "Deliberate destroy and create by plan",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: هيكلة وتغيير في طلبين (Tip: refactor and change in two requests)",
            en: "Tip: refactor and change in two requests",
          },
          body: {
            ar: "طلب هيكلة صفري يراجع بدقائق؛ خلطه بتغيير سلوك يخفي الخطر داخل ضجيج النقل.",
            en: "A zero refactoring request reviews in minutes; mixing behaviour change hides danger inside move noise.",
          },
        },
      },
      {
        title: {
          ar: "قواعد دورة حياة بحدود ضيقة (Lifecycle rules with narrow bounds)",
          en: "Lifecycle rules with narrow bounds",
        },
        paragraphs: {
          ar: [
            "قاعدة بيانات إنتاج بـprevent_destroy: أي خطة تحذفها تفشل بصوت عالٍ قبل التنفيذ، فيتحول حذف كارثي محتمل إلى نقاش مقصود عن إزالة الحماية أولًا. خدمة بلا توقف بـcreate_before_destroy حيث تسمح الأسماء والقيود الفريدة. خاصية توسع تلقائي بـignore_changes موثقة بمالكها الخارجي. كل قاعدة تعليق يشرح سببها ومتى تراجع.",
            "إساءة القواعد شائعة: ignore_changes على كل شيء يخفي انحرافًا أمنيًا، وprevent_destroy على موارد مؤقتة يعطل تفكيك بيئات، وcreate_before_destroy مع اسم فريد ثابت يفشل تعارضًا. القاعدة استثناء جراحي لمورد وخاصية وسبب، لا إعداد افتراضي ينسخ لكل كتلة. راجع قواعد دورة الحياة في كل تدقيق بنية.",
          ],
          en: [
            "A production database with prevent_destroy: any plan deleting it fails loudly before execution, turning a possible catastrophic deletion into a deliberate discussion about removing protection first. A zero-downtime service with create_before_destroy where names and unique constraints allow. An autoscaling attribute with ignore_changes documented by its external owner. Every rule carries a comment explaining its reason and when to revisit.",
            "Rule abuse is common: ignore_changes on everything hides security drift, prevent_destroy on temporary resources blocks environment teardown, and create_before_destroy with a fixed unique name fails on conflict. A rule is a surgical exception for a resource, attribute, and reason, not a default copied to every block. Review lifecycle rules in every infrastructure audit.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'resource "aws_db_instance" "app" {\n  # ... engine, class, storage ...\n  deletion_protection = true\n\n  lifecycle {\n    prevent_destroy = true   # any deleting plan fails loudly, by design\n    ignore_changes  = [password]  # rotated by secrets manager, documented owner\n  }\n}\n\nresource "aws_launch_template" "app" {\n  # ... image, type ...\n  lifecycle {\n    create_before_destroy = true  # new template ready before old removed\n  }\n}',
          explanation: {
            ar: "حماية حذف وتجاهل ضيق موثق وبناء قبل حذف لتقليل توقف.",
            en: "Destroy protection, narrow documented ignore, and create-before-destroy reducing downtime.",
          },
          expectedOutput:
            "Error: Instance cannot be destroyed (prevent_destroy)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ignore_changes واسع يخفي انحرافًا (Warning: broad ignore_changes hides drift)",
            en: "Warning: broad ignore_changes hides drift",
          },
          body: {
            ar: "تجاهل كل الخصائص يعمي خطتك عن تعديلات يدوية خطرة؛ خاصية واحدة وسبب موثق ومالك خارجي.",
            en: "Ignoring all attributes blinds your plan to dangerous manual edits; one attribute, documented reason, external owner.",
          },
        },
      },
      {
        title: {
          ar: "فحوص check: افتراضات بعد التطبيق (Check blocks: post-apply assumptions)",
          en: "Check blocks: post-apply assumptions",
        },
        paragraphs: {
          ar: [
            "كتل check تؤكد افتراضات لا تتحقق إلا بعد وجود البنية: شهادة صالحة لأكثر من ثلاثين يومًا، نقطة نهاية صحية تستجيب، نسخة احتياطية حديثة موجودة. فشل الفحص ينبه في مخرجات الخطة والتطبيق دون أن يبني أو يحذف شيئًا؛ هو رادار صحة مدمج في دورة Terraform بدل افتراضات صامتة في رؤوس المناوبين.",
            "فحص جيد محدد وقابل للتنفيذ: شرط واضح ورسالة خطأ تخبر المناوب بما يفعله. فحوص غامضة كثيرة ضجيج يتجاهل؛ فحوص قليلة حرجة كشهادة تنتهي ونسخة غائبة تنقذ حوادث قبل وقوعها. اربط فشل الفحص بتنبيه فريق في CI مجدول لا باكتشاف صدفة عند تطبيق تالٍ.",
          ],
          en: [
            "Check blocks assert assumptions only verifiable after infrastructure exists: a certificate valid for over thirty days, a health endpoint responding, a recent backup present. A failed check alerts in plan and apply output without building or deleting anything; it is a health radar built into the Terraform cycle instead of silent assumptions in on-call heads.",
            "A good check is specific and actionable: a clear condition and an error message telling the on-call engineer what to do. Many vague checks are ignored noise; few critical checks like an expiring certificate and missing backup prevent incidents before they happen. Tie check failure to a team alert in scheduled CI, not chance discovery at a later apply.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'check "certificate_health" {\n  data "aws_acm_certificate" "app" {\n    domain = "app.example.com"\n  }\n  assert {\n    condition     = data.aws_acm_certificate.app.status == "ISSUED"\n    error_message = "App certificate is not ISSUED; investigate renewal before expiry."\n  }\n}\n# Failed checks warn loudly in plan/apply; they never build or delete.',
          explanation: {
            ar: "فحص شهادة حرج برسالة تنفيذية للمناوب.",
            en: "A critical certificate check with an actionable on-call message.",
          },
          expectedOutput:
            "Check block assertion failed: certificate not ISSUED",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: فحص فاشل تنبيه لا إصلاح (Note: a failed check alerts, not repairs)",
            en: "Note: a failed check alerts, not repairs",
          },
          body: {
            ar: "check يكشف افتراضًا منكسرًا ولا يصلحه؛ اربطه بتنبيه ومسؤول ومهلة استجابة.",
            en: "Check exposes a broken assumption and does not fix it; tie it to an alert, an owner, and a response deadline.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط هيكلة بتغيير سلوك (Mistake: mixing refactoring with behaviour change)",
          en: "Mistake: mixing refactoring with behaviour change",
        },
        body: {
          ar: "خطر حقيقي يختبئ داخل ضجيج نقل كبير؛ طلب هيكلة صفري ثم طلب تغيير منفصل دائمًا.",
          en: "Real danger hides inside large move noise; zero refactoring request, then separate change request, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دمج خطة هيكلة فيها حذف وإنشاء (Mistake: merging a refactoring plan with destroy/create)",
          en: "Mistake: merging a refactoring plan with destroy/create",
        },
        body: {
          ar: "عنوان منسي يعيد إنشاء مورد حي بلا قرار؛ توقف وأصلح حتى تصبح الخطة صفرية.",
          en: "A forgotten address recreates a live resource with no decision; stop and fix until the plan is zero.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: قواعد دورة حياة منسوخة لكل مورد (Mistake: lifecycle rules copied to every resource)",
          en: "Mistake: lifecycle rules copied to every resource",
        },
        body: {
          ar: "حماية وتجاهل بلا سبب يعطلان تغييرًا مشروعًا ويخفيان انحرافًا؛ استثناء جراحي موثق فقط.",
          en: "Protection and ignoring without reason block legitimate change and hide drift; documented surgical exception only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نقل لوحدة بخطة صفرية (Exercise: move into a module with zero plan)",
          en: "Exercise: move into a module with zero plan",
        },
        prompt: {
          ar: "انقل مخزنًا ومجموعة أمان إلى وحدة محلية بكتل moved، ووثق خط أساس نظيف وخطة صفرية بعد النقل.",
          en: "Move a bucket and security group into a local module with moved blocks, documenting a clean baseline and zero plan after the move.",
        },
        requirements: {
          ar: ["moved لكل عنوان تغير.", "صفر إنشاء وحذف بسبب النقل."],
          en: [
            "A moved block for every changed address.",
            "Zero create and destroy from the move.",
          ],
        },
        hint: {
          ar: "عناوين الوحدة تبدأ بـmodule. ثم اسمها.",
          en: "Module addresses start with module. then its name.",
        },
        solution: {
          language: "hcl",
          code: "moved {\n  from = aws_s3_bucket.logs\n  to   = module.storage.aws_s3_bucket.logs\n}\nmoved {\n  from = aws_security_group.web\n  to   = module.storage.aws_security_group.web\n}\n# Baseline plan clean -> refactor -> plan: moves only, 0/0/0.",
          explanation: {
            ar: "نقل وحدة آمن برهان خطة صفرية عدا إعلانات النقل.",
            en: "Safe module move proven by a zero plan except move declarations.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حماية قاعدة إنتاج (Exercise: protect a production database)",
          en: "Exercise: protect a production database",
        },
        prompt: {
          ar: "أضف حماية حذف وتجاهل كلمة مرور مدارة خارجيًا لقاعدة إنتاج، مع تعليقات سبب ومراجعة، واختبر فشل خطة حذف.",
          en: "Add destroy protection and externally managed password ignoring to a production database, with reason and review comments, and test a deleting plan failing.",
        },
        requirements: {
          ar: [
            "قواعد ضيقة موثقة السبب والمالك.",
            "خطة حذف تفشل بصوت عالٍ قبل تنفيذ.",
          ],
          en: [
            "Narrow rules with documented reason and owner.",
            "A deleting plan failing loudly before execution.",
          ],
        },
        hint: {
          ar: "الحماية تجعل الكارثة نقاشًا مقصودًا لا حادثًا صامتًا.",
          en: "Protection turns catastrophe into a deliberate discussion, not a silent accident.",
        },
        solution: {
          language: "hcl",
          code: 'resource "aws_db_instance" "app" {\n  deletion_protection = true\n  lifecycle {\n    prevent_destroy = true\n    # Password rotated by secrets manager (owner: security team).\n    # Review this ignore quarterly; never widen it.\n    ignore_changes = [password]\n  }\n}',
          explanation: {
            ar: "حماية جراحية موثقة لقاعدة لا تقبل حذفًا صامتًا.",
            en: "Documented surgical protection for a database accepting no silent deletion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "هيكلة نقية خطتها صفرية عدا النقل.",
      "moved وimport وremoved وcheck حدود معلنة.",
      "استبدال مقصود بتوقيت وخطة وموجة مفهومة.",
      "قواعد دورة حياة استثناءات ضيقة موثقة.",
      "فصل الهيكلة عن التغيير في طلبين دائمًا.",
    ],
    takeawaysEn: [
      "Pure refactoring has a zero plan except moves.",
      "Moved, import, removed, and check are declared boundaries.",
      "Deliberate replacement with timing, plan, and understood wave.",
      "Lifecycle rules are narrow documented exceptions.",
      "Separate refactoring from change into two requests, always.",
    ],
    glossary: [
      {
        term: "إعادة هيكلة (Refactoring)",
        definition: {
          ar: "إعادة هيكلة: تنظيم كود بلا تغيير واقع.",
          en: "Code organization with no reality change.",
        },
      },
      {
        term: "خطة صفرية (Zero Plan)",
        definition: {
          ar: "خطة صفرية: صفر إنشاء وتعديل وحذف برهان سلامة.",
          en: "Zero create, update, destroy as safety proof.",
        },
      },
      {
        term: "منع حذف (Prevent Destroy)",
        definition: {
          ar: "منع حذف: رفض أي خطة تحذف موردًا حرجًا.",
          en: "Refusing any plan deleting a critical resource.",
        },
      },
      {
        term: "بناء قبل حذف (Create Before Destroy)",
        definition: {
          ar: "بناء قبل حذف: بديل جاهز قبل إزالة أصيل.",
          en: "Replacement ready before original removal.",
        },
      },
      {
        term: "فحص (Check Block)",
        definition: {
          ar: "فحص: تأكيد افتراض صحة بعد التطبيق.",
          en: "Asserting a health assumption after apply.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform demo: lifecycle protection shape\nresource "local_file" "critical" {\n  filename = "${path.module}/critical.txt"\n  content  = "protected from silent deletion"\n  lifecycle {\n    prevent_destroy = true\n  }\n}',
    quiz: [
      {
        questionAr: "طلب إعادة هيكلة خطته تعرض حذف قاعدة وإنشاءها. الحكم؟",
        questionEn:
          "A refactoring request plan shows destroying and recreating a database. Verdict?",
        optionsAr: [
          "دمج فوري فهو نقل فقط",
          "حذف الحالة",
          "تجاهل الخطة",
          "توقف؛ عنوان منسي يجب إصلاحه حتى تصبح الخطة صفرية عدا النقل",
        ],
        optionsEn: [
          "Merge immediately, it is only a move",
          "Delete state",
          "Ignore the plan",
          "Stop; a forgotten address must be fixed until the plan is zero except moves",
        ],
        answer: 3,
        explanationAr: "هيكلة نقية لا تمس الواقع؛ حذف وإنشاء يعني خطأ عنوان.",
        explanationEn:
          "Pure refactoring never touches reality; destroy/create means an address error.",
      },
      {
        questionAr: "خادم بحالة داخلية فاسدة لا يصلحها تعديل. الأداة المقصودة؟",
        questionEn:
          "A server with corrupt internal state no update fixes. The deliberate tool?",
        optionsAr: [
          "apply -replace بعنوانه بعد قراءة خطة الموجة كاملة",
          "حذف الحالة",
          "depends_on إضافي",
          "تنسيق fmt",
        ],
        optionsEn: [
          "apply -replace with its address after reading the full wave plan",
          "Delete state",
          "Extra depends_on",
          "fmt formatting",
        ],
        answer: 0,
        explanationAr: "استبدال مقصود بتوقيتك وخطة تراها بديل taint المهمل.",
        explanationEn:
          "Deliberate replacement at your timing with a seen plan replaces deprecated taint.",
      },
      {
        questionAr:
          "خاصية عدد نسخ يديرها توسع تلقائي وتتصارع مع كل خطة. الحل الضيق؟",
        questionEn:
          "An instance-count attribute managed by autoscaling fights every plan. Narrow cure?",
        optionsAr: [
          "ignore_changes لكل شيء",
          "ignore_changes لتلك الخاصية وحدها بتوثيق مالكها الخارجي",
          "حذف التوسع التلقائي",
          "prevent_destroy للخدمة",
        ],
        optionsEn: [
          "ignore_changes for everything",
          "ignore_changes for that attribute alone, documenting its external owner",
          "Delete autoscaling",
          "prevent_destroy on the service",
        ],
        answer: 1,
        explanationAr: "ملكية خارجية لخاصية واحدة استثناء جراحي موثق.",
        explanationEn:
          "External ownership of one attribute is a documented surgical exception.",
      },
      {
        questionAr: "شهادة تنتهي بعد أسبوع ولا أحد يعلم. آلية مدمجة تكشفها؟",
        questionEn:
          "A certificate expires in a week and nobody knows. Built-in mechanism exposing it?",
        optionsAr: [
          "moved block",
          "count شرطي",
          "كتلة check تؤكد حالة الشهادة وتربط فشلها بتنبيه مجدول",
          "حالة محلية",
        ],
        optionsEn: [
          "A moved block",
          "Conditional count",
          "A check block asserting certificate status, tying failure to a scheduled alert",
          "Local state",
        ],
        answer: 2,
        explanationAr: "فحوص الصحة افتراضات معلنة تنبه قبل الحادث.",
        explanationEn:
          "Health checks are declared assumptions alerting before the incident.",
      },
    ],
  },
];
