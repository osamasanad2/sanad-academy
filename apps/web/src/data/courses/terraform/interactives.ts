import type { LessonInteractive } from "@/data/lesson-interactives";

/** Per-lesson simulations for the Terraform course, keyed by course/lesson slug. */
export const terraformLessonInteractives: Record<string, LessonInteractive> = {
  "terraform/iac-mental-model": {
    title: {
      ar: "محاكاة: من النقرات إلى التقارب (Simulation: from clicks to convergence)",
      en: "Simulation: from clicks to convergence",
    },
    intro: {
      ar: "شغّل الرحلة: بنية يدوية مجهولة، ثم كود تصريحي، ثم خطة، ثم تطبيق، ثم خطة فارغة تثبت التقارب.",
      en: "Play the journey: unknown manual infrastructure, then declarative code, a plan, an apply, and an empty plan proving convergence.",
    },
    layout: "flow",
    nodes: [
      {
        id: "manual",
        label: {
          ar: "بنية يدوية (Manual Infrastructure)",
          en: "Manual Infrastructure",
        },
        role: {
          ar: "نقرات بلا سجل",
          en: "Clicks with no record",
        },
        detail: {
          ar: "موارد أُنشئت في اللوحة عبر سنوات: لا مراجعة ولا إعادة ولا معرفة بسبب كل إعداد.",
          en: "Resources created in the console over years: no review, no reproduction, no reason recorded for each setting.",
        },
        examples: ["Console", "Unknown drift"],
        hue: 265,
      },
      {
        id: "code",
        label: {
          ar: "الكود التصريحي (Declarative Code)",
          en: "Declarative Code",
        },
        role: {
          ar: "الحالة المرغوبة في Git",
          en: "Desired state in Git",
        },
        detail: {
          ar: "ملفات HCL تصف ما يجب أن يوجد، تراجع في طلبات سحب وتُختبر قبل التنفيذ.",
          en: "HCL files describe what must exist, reviewed in pull requests and tested before execution.",
        },
        examples: ["main.tf", "Git review"],
        hue: 230,
      },
      {
        id: "plan",
        label: {
          ar: "الخطة (Plan)",
          en: "Plan",
        },
        role: {
          ar: "الفرق قبل التنفيذ",
          en: "The diff before execution",
        },
        detail: {
          ar: "Terraform يقارن الكود بالحالة والواقع ويعرض الإنشاء والتعديل والاستبدال والحذف بدقة.",
          en: "Terraform compares code with state and reality and shows create, update, replace, and destroy precisely.",
        },
        examples: ["+ create", "~ update", "- destroy"],
        hue: 200,
      },
      {
        id: "apply",
        label: {
          ar: "التطبيق (Apply)",
          en: "Apply",
        },
        role: {
          ar: "تنفيذ الخطة المراجعة",
          en: "Executing the reviewed plan",
        },
        detail: {
          ar: "المزودات تنفذ عبر واجهات السحابة وتُحدَّث الحالة بالمعرفات الحقيقية للموارد.",
          en: "Providers execute through cloud APIs and state is updated with real resource IDs.",
        },
        examples: ["Cloud APIs", "State updated"],
        hue: 170,
      },
      {
        id: "converged",
        label: {
          ar: "التقارب (Convergence)",
          en: "Convergence",
        },
        role: {
          ar: "واقع يطابق الكود",
          en: "Reality matches code",
        },
        detail: {
          ar: "خطة جديدة فارغة تثبت عدم التكرار المؤذي؛ أي انحراف لاحق سيظهر فورًا في خطة دورية.",
          en: "A new empty plan proves idempotency; any later drift shows immediately in a scheduled plan.",
        },
        examples: ["No changes", "Drift detection"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · فوضى النقرات",
          en: "1 · Click chaos",
        },
        body: {
          ar: "لا أحد يعرف لماذا فُتح هذا المنفذ ولا كيف تُعاد البيئة.",
          en: "Nobody knows why this port is open or how to rebuild the environment.",
        },
        nodeIndex: 0,
        payload: "unknown",
      },
      {
        title: {
          ar: "2 · كتابة المرغوب",
          en: "2 · Writing the desired",
        },
        body: {
          ar: "تصف الشبكة والخادم وقاعدة البيانات في HCL وترفعها للمراجعة.",
          en: "You describe network, server, and database in HCL and raise it for review.",
        },
        nodeIndex: 1,
        payload: "main.tf",
      },
      {
        title: {
          ar: "3 · معاينة الفرق",
          en: "3 · Previewing the diff",
        },
        body: {
          ar: "الخطة تعرض ثلاثة موارد تُنشأ ولا حذف؛ القرار أصبح آمنًا وموثقًا.",
          en: "The plan shows three creates and no destroys; the decision is now safe and documented.",
        },
        nodeIndex: 2,
        payload: "Plan: 3 to add",
      },
      {
        title: {
          ar: "4 · التنفيذ",
          en: "4 · Execution",
        },
        body: {
          ar: "التطبيق ينشئ الموارد عبر واجهات السحابة ويحفظ معرفاتها في الحالة.",
          en: "Apply creates resources through cloud APIs and stores their IDs in state.",
        },
        nodeIndex: 3,
        payload: "apply ✓",
      },
      {
        title: {
          ar: "5 · إثبات التقارب",
          en: "5 · Proving convergence",
        },
        body: {
          ar: "خطة ثانية فارغة: الواقع يطابق الكود، وأي تعديل يدوي لاحق انحراف مكشوف.",
          en: "A second empty plan: reality matches code, and any later manual edit is exposed drift.",
        },
        nodeIndex: 4,
        payload: "No changes ✓",
      },
    ],
  },
  "terraform/setup-first-resource": {
    title: {
      ar: "محاكاة: رحلة أول تطبيق (Simulation: journey of a first apply)",
      en: "Simulation: journey of a first apply",
    },
    intro: {
      ar: "من مجلد فارغ إلى موارد حقيقية محلية: تهيئة وتنزيل مزودات وفحص وخطة وتطبيق وحالة محفوظة.",
      en: "From an empty folder to real local resources: init, provider download, checks, plan, apply, and saved state.",
    },
    layout: "flow",
    nodes: [
      {
        id: "dir",
        label: {
          ar: "مجلد العمل (Working Directory)",
          en: "Working Directory",
        },
        role: {
          ar: "ملفات .tf فقط",
          en: "Only .tf files",
        },
        detail: {
          ar: "تبدأ بملفات نصية تصف المرغوب ولا شيء منفذ بعد.",
          en: "You start with text files describing the desired state and nothing executed yet.",
        },
        examples: ["main.tf"],
        hue: 230,
      },
      {
        id: "init",
        label: {
          ar: "التهيئة (Init)",
          en: "Init",
        },
        role: {
          ar: "مزودات وقفل وخلفية",
          en: "Providers, lock, backend",
        },
        detail: {
          ar: "ينزّل init المزودات المعلنة ويكتب ملف القفل بالإصدارات والبصمات الدقيقة.",
          en: "Init downloads declared providers and writes the lock file with exact versions and hashes.",
        },
        examples: [".terraform/", ".terraform.lock.hcl"],
        hue: 200,
      },
      {
        id: "check",
        label: {
          ar: "الفحص (fmt + validate)",
          en: "fmt + validate",
        },
        role: {
          ar: "أسلوب وبنية سليمة",
          en: "Sound style and structure",
        },
        detail: {
          ar: "التنسيق يوحد الأسلوب والتحقق يفحص المراجع داخليًا قبل أي اتصال خارجي.",
          en: "Formatting unifies style and validation checks references internally before any external contact.",
        },
        examples: ["fmt", "validate"],
        hue: 170,
      },
      {
        id: "plan",
        label: {
          ar: "الخطة (Plan)",
          en: "Plan",
        },
        role: {
          ar: "موردان للإنشاء",
          en: "Two resources to create",
        },
        detail: {
          ar: "الخطة تعرض الإنشاءات وقيمًا معروفة بعد التطبيق لأن العشوائي لم يولد بعد.",
          en: "The plan shows creates and values known after apply because the random value is not born yet.",
        },
        examples: ["2 to add"],
        hue: 140,
      },
      {
        id: "state",
        label: {
          ar: "الحالة (State)",
          en: "State",
        },
        role: {
          ar: "ذاكرة الربط بالواقع",
          en: "Memory mapping to reality",
        },
        detail: {
          ar: "بعد التطبيق تحفظ الحالة المعرفات والخصائص لتعرف الخطة التالية ما يوجد فعلًا.",
          en: "After apply, state stores IDs and attributes so the next plan knows what truly exists.",
        },
        examples: ["terraform.tfstate", "serial +1"],
        hue: 110,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · كتابة الملفات",
          en: "1 · Writing files",
        },
        body: {
          ar: "تصف اسمًا عشوائيًا وملفًا يستخدمه بمرجع يخلق اعتمادًا ضمنيًا.",
          en: "You describe a random name and a file using it via a reference creating an implicit dependency.",
        },
        nodeIndex: 0,
        payload: "main.tf",
      },
      {
        title: {
          ar: "2 · التهيئة",
          en: "2 · Init",
        },
        body: {
          ar: "تنزل المزودات المحلية ويُكتب ملف القفل ليلتزم في Git.",
          en: "Local providers download and the lock file is written to commit to Git.",
        },
        nodeIndex: 1,
        payload: "init ✓",
      },
      {
        title: {
          ar: "3 · الفحص",
          en: "3 · Checks",
        },
        body: {
          ar: "fmt يوحد الأسلوب وvalidate يؤكد سلامة البنية والمراجع.",
          en: "fmt unifies style and validate confirms structure and references.",
        },
        nodeIndex: 2,
        payload: "valid ✓",
      },
      {
        title: {
          ar: "4 · الخطة",
          en: "4 · Plan",
        },
        body: {
          ar: "موردان للإنشاء ولا حذف؛ تراجع وتوافق بوعي كامل.",
          en: "Two creates, no destroys; you review and approve with full awareness.",
        },
        nodeIndex: 3,
        payload: "Plan: 2 to add",
      },
      {
        title: {
          ar: "5 · التطبيق والحالة",
          en: "5 · Apply and state",
        },
        body: {
          ar: "يُنشأ الملف وتُحفظ المعرفات في الحالة؛ خطة جديدة ستكون فارغة.",
          en: "The file is created and IDs saved in state; a new plan will be empty.",
        },
        nodeIndex: 4,
        payload: "Apply complete ✓",
      },
    ],
  },
  "terraform/hcl-syntax-blocks": {
    title: {
      ar: "محاكاة: تشريح كتلة HCL (Simulation: anatomy of an HCL block)",
      en: "Simulation: anatomy of an HCL block",
    },
    intro: {
      ar: "فكك كتلة مورد طبقة طبقة: نوع ووسوم ووسائط وكتل متداخلة وبيانات وصفية حتى العنوان في الحالة.",
      en: "Decompose a resource block layer by layer: type, labels, arguments, nested blocks, meta-arguments, through to the state address.",
    },
    layout: "tree",
    nodes: [
      {
        id: "block",
        label: {
          ar: "الكتلة (Block)",
          en: "Block",
        },
        role: {
          ar: "نوع ووسوم وجسم",
          en: "Type, labels, body",
        },
        detail: {
          ar: "كل إعداد HCL كتل: نوع يحدد الدور ووسوم تحدد الهوية وجسم يحمل التفاصيل.",
          en: "Every HCL configuration is blocks: a type defining role, labels defining identity, a body holding detail.",
        },
        examples: ["resource", "data", "module"],
        hue: 200,
      },
      {
        id: "labels",
        label: {
          ar: "الوسوم (Labels)",
          en: "Labels",
        },
        role: {
          ar: "نوع المورد واسمه المحلي",
          en: "Resource type and local name",
        },
        detail: {
          ar: "الوسمان يصنعان العنوان aws_instance.web الذي تعرفه الحالة والخطط والمراجع.",
          en: "The two labels form the address aws_instance.web known to state, plans, and references.",
        },
        examples: ["aws_instance.web"],
        hue: 170,
      },
      {
        id: "args",
        label: {
          ar: "الوسائط (Arguments)",
          en: "Arguments",
        },
        role: {
          ar: "اسم = قيمة",
          en: "Name = value",
        },
        detail: {
          ar: "خصائص المورد عند المزود: حجم وصورة ووسوم؛ أخطاؤها يرفضها المزود أو التحقق.",
          en: "The resource's provider attributes: size, image, tags; errors are rejected by provider or validation.",
        },
        examples: ["instance_type", "tags"],
        hue: 140,
      },
      {
        id: "nested",
        label: {
          ar: "كتل متداخلة (Nested Blocks)",
          en: "Nested Blocks",
        },
        role: {
          ar: "أجزاء فرعية بلا يساوي",
          en: "Sub-parts without equals",
        },
        detail: {
          ar: "أقراص وقواعد شبكة وإعدادات فرعية تصف ككتل داخل الكتلة الأم.",
          en: "Disks, network rules, and sub-settings described as blocks inside the parent block.",
        },
        examples: ["ebs_block_device"],
        hue: 110,
      },
      {
        id: "meta",
        label: {
          ar: "بيانات وصفية (Meta-arguments)",
          en: "Meta-arguments",
        },
        role: {
          ar: "مفاتيح الأداة نفسها",
          en: "The tool's own switches",
        },
        detail: {
          ar: "count وdepends_on وlifecycle تغيّر سلوك Terraform مع أي مورد مهما كان مزوده.",
          en: "count, depends_on, and lifecycle change Terraform's behaviour with any resource whatever its provider.",
        },
        examples: ["lifecycle", "depends_on"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نوع الكتلة",
          en: "1 · Block type",
        },
        body: {
          ar: "resource تعني إنشاء وإدارة؛ data تعني قراءة فقط.",
          en: "resource means create and manage; data means read only.",
        },
        nodeIndex: 0,
        payload: "resource",
      },
      {
        title: {
          ar: "2 · الوسوم والعنوان",
          en: "2 · Labels and address",
        },
        body: {
          ar: "aws_instance.web هوية ثابتة في الحالة والخطط والمراجع.",
          en: "aws_instance.web is a stable identity in state, plans, and references.",
        },
        nodeIndex: 1,
        payload: "aws_instance.web",
      },
      {
        title: {
          ar: "3 · الوسائط",
          en: "3 · Arguments",
        },
        body: {
          ar: "خصائص تذهب إلى واجهة السحابة عبر المزود.",
          en: "Attributes that travel to the cloud API through the provider.",
        },
        nodeIndex: 2,
        payload: "t3.micro",
      },
      {
        title: {
          ar: "4 · التداخل",
          en: "4 · Nesting",
        },
        body: {
          ar: "كتل فرعية بلا علامة يساوي تصف أجزاء المورد.",
          en: "Sub-blocks without equals signs describe parts of the resource.",
        },
        nodeIndex: 3,
        payload: "ebs_block_device",
      },
      {
        title: {
          ar: "5 · مفاتيح الأداة",
          en: "5 · Tool switches",
        },
        body: {
          ar: "lifecycle يحمي من الحذف بصرف النظر عن المزود.",
          en: "lifecycle protects from deletion regardless of provider.",
        },
        nodeIndex: 4,
        payload: "prevent_destroy ✓",
      },
    ],
  },
  "terraform/variables-outputs-locals": {
    title: {
      ar: "محاكاة: رحلة قيمة متغير (Simulation: journey of a variable value)",
      en: "Simulation: journey of a variable value",
    },
    intro: {
      ar: "من مصادر متنافسة إلى قيمة فعلية واحدة: افتراضي وبيئة وملفات وسطر أوامر، ثم تحقق ومحليات ومخرجات.",
      en: "From competing sources to one effective value: default, environment, files, command line, then validation, locals, and outputs.",
    },
    layout: "flow",
    nodes: [
      {
        id: "default",
        label: {
          ar: "الافتراضي (Default)",
          en: "Default",
        },
        role: {
          ar: "أضعف المصادر",
          en: "Weakest source",
        },
        detail: {
          ar: "قيمة آمنة داخل كتلة المتغير تعمل عند غياب أي مصدر آخر.",
          en: "A safe value inside the variable block used when no other source speaks.",
        },
        examples: ["default = t3.micro"],
        hue: 170,
      },
      {
        id: "env",
        label: {
          ar: "البيئة (Environment)",
          en: "Environment",
        },
        role: {
          ar: "TF_VAR_ من CI والأسرار",
          en: "TF_VAR_ from CI and secrets",
        },
        detail: {
          ar: "متغيرات بيئة تحمل أسرارًا وقيم تشغيل دون ملفات ملتزمة.",
          en: "Environment variables carry secrets and runtime values without committed files.",
        },
        examples: ["TF_VAR_environment"],
        hue: 140,
      },
      {
        id: "files",
        label: {
          ar: "الملفات (tfvars)",
          en: "tfvars Files",
        },
        role: {
          ar: "قيم بيئات موثقة",
          en: "Documented environment values",
        },
        detail: {
          ar: "ملفات tfvars للبيئات تراجع في Git بقيم آمنة فقط لا أسرار.",
          en: "Per-environment tfvars reviewed in Git with safe values only, never secrets.",
        },
        examples: ["prod.tfvars"],
        hue: 110,
      },
      {
        id: "cli",
        label: {
          ar: "سطر الأوامر (CLI)",
          en: "CLI",
        },
        role: {
          ar: "أقوى المصادر",
          en: "Strongest source",
        },
        detail: {
          ar: "قيم -var و-var-file تطغى على كل ما قبلها؛ قوية وخطرة إن نُسيت.",
          en: "-var and -var-file values override everything before them; powerful and dangerous if forgotten.",
        },
        examples: ["-var-file=prod.tfvars"],
        hue: 265,
      },
      {
        id: "validate",
        label: {
          ar: "التحقق والمحليات (Validation & Locals)",
          en: "Validation & Locals",
        },
        role: {
          ar: "قيمة مقبولة وحساب موحد",
          en: "Accepted value, unified computation",
        },
        detail: {
          ar: "التحقق يرفض غير المقبول، والمحليات تحسب الأسماء والوسوم من القيمة الفائزة.",
          en: "Validation rejects the unacceptable, and locals compute names and tags from the winning value.",
        },
        examples: ["validation", "locals"],
        hue: 230,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · افتراضي آمن",
          en: "1 · Safe default",
        },
        body: {
          ar: "حجم صغير افتراضيًا يمنع كلفة مفاجئة عند غياب الضبط.",
          en: "A small default size prevents surprise cost when nothing is tuned.",
        },
        nodeIndex: 0,
        payload: "t3.micro",
      },
      {
        title: {
          ar: "2 · سر من البيئة",
          en: "2 · Secret from environment",
        },
        body: {
          ar: "كلمة المرور تصل عبر TF_VAR_ من مدير أسرار لا من ملف.",
          en: "The password arrives via TF_VAR_ from a secrets manager, not a file.",
        },
        nodeIndex: 1,
        payload: "TF_VAR_db_password",
      },
      {
        title: {
          ar: "3 · ملف بيئة",
          en: "3 · Environment file",
        },
        body: {
          ar: "prod.tfvars يضبط البيئة والحجم بقيم مراجعة في Git.",
          en: "prod.tfvars sets environment and size with Git-reviewed values.",
        },
        nodeIndex: 2,
        payload: "prod.tfvars",
      },
      {
        title: {
          ar: "4 · تجاوز صريح",
          en: "4 · Explicit override",
        },
        body: {
          ar: "قيمة سطر أوامر لاختبار مؤقت تطغى على الملفات كلها.",
          en: "A command-line value for a temporary test overrides all files.",
        },
        nodeIndex: 3,
        payload: "-var",
      },
      {
        title: {
          ar: "5 · قبول وحساب",
          en: "5 · Acceptance and computation",
        },
        body: {
          ar: "التحقق يقبل القيمة والمحليات تبني الاسم والوسوم الموحدة.",
          en: "Validation accepts the value and locals build the unified name and tags.",
        },
        nodeIndex: 4,
        payload: "sanad-prod ✓",
      },
    ],
  },
  "terraform/expressions-functions": {
    title: {
      ar: "محاكاة: من البيانات إلى الموارد (Simulation: from data to resources)",
      en: "Simulation: from data to resources",
    },
    intro: {
      ar: "خريطة خدمات واحدة تتحول بتعبيرات إلى قواعد وقوائم ونطاقات، والمراجع ترتب التنفيذ وتوازيه بأمان.",
      en: "One service map transforms through expressions into rules, lists, and ranges, while references order execution and parallelize it safely.",
    },
    layout: "flow",
    nodes: [
      {
        id: "data",
        label: {
          ar: "البيانات (Data)",
          en: "Data",
        },
        role: {
          ar: "خريطة خدمات مصدر واحد",
          en: "One source service map",
        },
        detail: {
          ar: "خدمات بمنافذها وعموميتها في مكان واحد يراجع كجدول قرار.",
          en: "Services with ports and public flags in one place, reviewed as a decision table.",
        },
        examples: ["services map"],
        hue: 140,
      },
      {
        id: "for",
        label: {
          ar: "تعبير for (For Expression)",
          en: "For Expression",
        },
        role: {
          ar: "تحويل وتصفية وتجميع",
          en: "Transform, filter, group",
        },
        detail: {
          ar: "يولّد قوائم منافذ عامة وخرائط قواعد من البيانات دون نسخ كتل.",
          en: "Generates public port lists and rule maps from data without copying blocks.",
        },
        examples: ["[for ... if public]"],
        hue: 110,
      },
      {
        id: "funcs",
        label: {
          ar: "الدوال (Functions)",
          en: "Functions",
        },
        role: {
          ar: "شبكات وترميز ودمج",
          en: "Networks, encoding, merging",
        },
        detail: {
          ar: "cidrsubnet يحسب النطاقات وjsonencode يبني السياسات وmerge يوحد الوسوم.",
          en: "cidrsubnet computes ranges, jsonencode builds policies, merge unifies tags.",
        },
        examples: ["cidrsubnet", "jsonencode"],
        hue: 265,
      },
      {
        id: "refs",
        label: {
          ar: "المراجع (References)",
          en: "References",
        },
        role: {
          ar: "قيم واعتماديات معًا",
          en: "Values and dependencies together",
        },
        detail: {
          ar: "كل مرجع حافة في رسم يرتب الإنشاء ويوازي المستقل بأمان.",
          en: "Every reference is an edge in a graph ordering creation and safely parallelizing the independent.",
        },
        examples: ["aws_vpc.main.id"],
        hue: 230,
      },
      {
        id: "graph",
        label: {
          ar: "الرسم البياني (Graph)",
          en: "Graph",
        },
        role: {
          ar: "ترتيب مستنتج لا مكتوب",
          en: "Inferred order, not written",
        },
        detail: {
          ar: "التنفيذ يسير طبقات: شبكة ثم فرعيات وأمان بالتوازي ثم خوادم.",
          en: "Execution flows in layers: network, then subnets and security in parallel, then servers.",
        },
        examples: ["parallel apply"],
        hue: 200,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بيانات الخدمات",
          en: "1 · Service data",
        },
        body: {
          ar: "ثلاث خدمات بمنافذها وعموميتها في خريطة واحدة مراجعة.",
          en: "Three services with ports and public flags in one reviewed map.",
        },
        nodeIndex: 0,
        payload: "services",
      },
      {
        title: {
          ar: "2 · التصفية",
          en: "2 · Filtering",
        },
        body: {
          ar: "تعبير for يبقي المنفذ العام وحده ويخفي SSH والتطبيق.",
          en: "A for expression keeps only the public port, hiding SSH and app.",
        },
        nodeIndex: 1,
        payload: "[443]",
      },
      {
        title: {
          ar: "3 · الحساب والترميز",
          en: "3 · Compute and encode",
        },
        body: {
          ar: "نطاقات فرعية محسوبة وسياسة مبنية كبيانات مرمزة.",
          en: "Computed subnets and a policy built as encoded data.",
        },
        nodeIndex: 2,
        payload: "10.0.1.0/24",
      },
      {
        title: {
          ar: "4 · الربط بالمراجع",
          en: "4 · Linking by references",
        },
        body: {
          ar: "الخوادم تشير للفرعيات والأمان فتتولد الاعتماديات تلقائيًا.",
          en: "Servers reference subnets and security, generating dependencies automatically.",
        },
        nodeIndex: 3,
        payload: "references",
      },
      {
        title: {
          ar: "5 · تنفيذ متوازٍ آمن",
          en: "5 · Safe parallel execution",
        },
        body: {
          ar: "المستقل يعمل معًا والمعتمد ينتظر مصدره دون خطوات مكتوبة.",
          en: "Independent work runs together and dependents wait for sources, with no written steps.",
        },
        nodeIndex: 4,
        payload: "graph ✓",
      },
    ],
  },
  "terraform/resources-dependencies-graph": {
    title: {
      ar: "محاكاة: مشي الرسم طبقات (Simulation: walking the graph in layers)",
      en: "Simulation: walking the graph in layers",
    },
    intro: {
      ar: "من مراجع مكتوبة إلى تنفيذ مرتب متوازٍ: شبكة ثم فرعيات وأمان ثم خوادم، وحذف يعكس الطبقات.",
      en: "From written references to ordered parallel execution: network, then subnets and security, then servers, with destruction reversing layers.",
    },
    layout: "flow",
    nodes: [
      {
        id: "refs",
        label: {
          ar: "المراجع (References)",
          en: "References",
        },
        role: {
          ar: "قيم تتدفق بين الموارد",
          en: "Values flowing between resources",
        },
        detail: {
          ar: "كل مرجع يعلن اعتمادًا دون كتابة خطوات ترتيب صريحة.",
          en: "Every reference declares a dependency without writing explicit ordering steps.",
        },
        examples: ["vpc_id = aws_vpc.main.id"],
        hue: 110,
      },
      {
        id: "graph",
        label: {
          ar: "بناء الرسم (Graph Building)",
          en: "Graph Building",
        },
        role: {
          ar: "عقد وحواف موجهة",
          en: "Nodes and directed edges",
        },
        detail: {
          ar: "Terraform يجمع الموارد والحواف ويتحقق من غياب الدورات المستحيلة.",
          en: "Terraform collects resources and edges and verifies there are no impossible cycles.",
        },
        examples: ["terraform graph"],
        hue: 265,
      },
      {
        id: "layers",
        label: {
          ar: "الطبقات (Layers)",
          en: "Layers",
        },
        role: {
          ar: "مستقل معًا ومعتمد لاحقًا",
          en: "Independent together, dependent later",
        },
        detail: {
          ar: "الطبقة صفر شبكة، والأولى فرعيات وأمان بالتوازي، والثانية خوادم وقاعدة.",
          en: "Layer zero network, layer one subnets and security in parallel, layer two servers and database.",
        },
        examples: ["parallel x10"],
        hue: 230,
      },
      {
        id: "apply",
        label: {
          ar: "التطبيق (Apply)",
          en: "Apply",
        },
        role: {
          ar: "استئناف عند الفشل",
          en: "Resumable on failure",
        },
        detail: {
          ar: "فشل مورد يوقف تابعيه ويكمل المستقل، وإعادة التشغيل تستأنف من الرسم.",
          en: "A failed resource stops its dependents and completes the independent; rerunning resumes from the graph.",
        },
        examples: ["partial apply"],
        hue: 200,
      },
      {
        id: "destroy",
        label: {
          ar: "الحذف العكسي (Reverse Destroy)",
          en: "Reverse Destroy",
        },
        role: {
          ar: "مستهلك قبل منتج",
          en: "Consumer before producer",
        },
        detail: {
          ar: "الحذف يمشي الطبقات عكسيًا فلا يبقى مرجع معلق على مورد محذوف.",
          en: "Destruction walks layers in reverse so no reference dangles over a deleted resource.",
        },
        examples: ["reverse order"],
        hue: 170,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · كتابة المراجع",
          en: "1 · Writing references",
        },
        body: {
          ar: "خوادم تشير لفرعيات وأمان؛ لا خطوات ترتيب مكتوبة.",
          en: "Servers reference subnets and security; no ordering steps written.",
        },
        nodeIndex: 0,
        payload: "references",
      },
      {
        title: {
          ar: "2 · استنتاج الرسم",
          en: "2 · Inferring the graph",
        },
        body: {
          ar: "حواف اعتماد تتولد ويُفحص غياب الدورات.",
          en: "Dependency edges generate and cycle absence is verified.",
        },
        nodeIndex: 1,
        payload: "graph",
      },
      {
        title: {
          ar: "3 · طبقات متوازية",
          en: "3 · Parallel layers",
        },
        body: {
          ar: "فرعيات وأمان معًا بعد الشبكة وقبل الخوادم.",
          en: "Subnets and security together after the network, before servers.",
        },
        nodeIndex: 2,
        payload: "L1 parallel",
      },
      {
        title: {
          ar: "4 · تنفيذ قابل للاستئناف",
          en: "4 · Resumable execution",
        },
        body: {
          ar: "فشل جزئي يسجل بدقة وإعادة التشغيل تكمل الناقص فقط.",
          en: "Partial failure records precisely and rerunning completes only the missing.",
        },
        nodeIndex: 3,
        payload: "resume",
      },
      {
        title: {
          ar: "5 · حذف عكسي آمن",
          en: "5 · Safe reverse destroy",
        },
        body: {
          ar: "مستهلكون يزالون قبل منتجيهم فلا مراجع معلقة.",
          en: "Consumers are removed before producers, leaving no dangling references.",
        },
        nodeIndex: 4,
        payload: "destroy ✓",
      },
    ],
  },
  "terraform/count-for-each-dynamic": {
    title: {
      ar: "محاكاة: هوية فهرس مقابل مفتاح (Simulation: index identity versus key identity)",
      en: "Simulation: index identity versus key identity",
    },
    intro: {
      ar: "احذف عنصرًا أوسط في عالمين: فهارس تنزاح فتعيد إنشاء جيران، ومفاتيح مستقرة تحذف نسختها وحدها.",
      en: "Delete a middle element in two worlds: indexes shift recreating neighbours, stable keys delete only their own instance.",
    },
    layout: "flow",
    nodes: [
      {
        id: "list",
        label: {
          ar: "قائمة count (Count List)",
          en: "Count List",
        },
        role: {
          ar: "هويات فهرسية هشة",
          en: "Fragile index identities",
        },
        detail: {
          ar: "خوادم بعناوين رقمية؛ معنى كل فهرس موقعه في القائمة لا اسمه.",
          en: "Servers with numeric addresses; each index means its list position, not its name.",
        },
        examples: ["web[0]", "web[1]", "web[2]"],
        hue: 265,
      },
      {
        id: "shift",
        label: {
          ar: "إزاحة الفهارس (Index Shift)",
          en: "Index Shift",
        },
        role: {
          ar: "حذف أوسط يحرّك الجيران",
          en: "Middle deletion moves neighbours",
        },
        detail: {
          ar: "حذف العنصر الأوسط ينقل الثالث إلى فهرس الثاني فتتغير هويته.",
          en: "Deleting the middle element moves the third into the second's index, changing its identity.",
        },
        examples: ["web[2] -> web[1]"],
        hue: 230,
      },
      {
        id: "recreate",
        label: {
          ar: "إعادة إنشاء بريئة (Innocent Recreation)",
          en: "Innocent Recreation",
        },
        role: {
          ar: "مورد لم يتغير يموت ويولد",
          en: "An unchanged resource dies and is born",
        },
        detail: {
          ar: "الخطة تستبدل جارًا سليمًا لمجرد تغير موقعه في قائمة.",
          en: "The plan replaces a healthy neighbour merely for changing list position.",
        },
        examples: ["-/+ replace"],
        hue: 200,
      },
      {
        id: "map",
        label: {
          ar: "خريطة for_each (For Each Map)",
          en: "For Each Map",
        },
        role: {
          ar: "مفاتيح معنوية مستقرة",
          en: "Stable meaningful keys",
        },
        detail: {
          ar: "خوادم بعناوين اسماء؛ حذف مفتاح يمس نسخته وحدها.",
          en: "Servers with name addresses; deleting a key touches only its instance.",
        },
        examples: ["web[app]", "web[api]"],
        hue: 170,
      },
      {
        id: "stable",
        label: {
          ar: "استقرار الجيران (Neighbour Stability)",
          en: "Neighbour Stability",
        },
        role: {
          ar: "عضوية تتغير وهويات ثابتة",
          en: "Membership changes, identities hold",
        },
        detail: {
          ar: "إضافة وحذف أعضاء لا يمس عناوين الباقين ولا يعيد إنشاءهم.",
          en: "Adding and removing members never touches others' addresses or recreates them.",
        },
        examples: ["0 neighbour changes"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قائمة فهرسية",
          en: "1 · Indexed list",
        },
        body: {
          ar: "ثلاثة خوادم بعناوين رقمية من قائمة أسماء.",
          en: "Three servers with numeric addresses from a name list.",
        },
        nodeIndex: 0,
        payload: "[0][1][2]",
      },
      {
        title: {
          ar: "2 · حذف أوسط",
          en: "2 · Middle deletion",
        },
        body: {
          ar: "إزالة الاسم الأوسط تزيح الثالث إلى فهرس الثاني.",
          en: "Removing the middle name shifts the third into the second's index.",
        },
        nodeIndex: 1,
        payload: "shift",
      },
      {
        title: {
          ar: "3 · موجة بريئة",
          en: "3 · Innocent wave",
        },
        body: {
          ar: "خادم سليم يستبدل لمجرد تغير موقعه لا حقيقته.",
          en: "A healthy server is replaced merely for position change, not reality.",
        },
        nodeIndex: 2,
        payload: "-/+",
      },
      {
        title: {
          ar: "4 · خريطة مفاتيح",
          en: "4 · Key map",
        },
        body: {
          ar: "نفس الخوادم بعناوين أسماء مستقرة من خريطة كائنات.",
          en: "The same servers with stable name addresses from an object map.",
        },
        nodeIndex: 3,
        payload: "[app][api][job]",
      },
      {
        title: {
          ar: "5 · حذف جراحي",
          en: "5 · Surgical deletion",
        },
        body: {
          ar: "حذف مفتاح يزيل نسخته وحدها والجيران بلا مساس.",
          en: "Deleting a key removes only its instance; neighbours untouched.",
        },
        nodeIndex: 4,
        payload: "stable ✓",
      },
    ],
  },
  "terraform/state-deep-dive": {
    title: {
      ar: "محاكاة: المقارنة الثلاثية (Simulation: the three-way comparison)",
      en: "Simulation: the three-way comparison",
    },
    intro: {
      ar: "كود وحالة وواقع يلتقون في خطة: انحراف أمني مكشوف، وتحقيق، وقرار، وعودة للتقارب الموثق.",
      en: "Code, state, and reality meet in a plan: security drift exposed, investigation, decision, and documented return to convergence.",
    },
    layout: "flow",
    nodes: [
      {
        id: "code",
        label: {
          ar: "الكود (Code)",
          en: "Code",
        },
        role: {
          ar: "المرغوب المراجع في Git",
          en: "Desired, reviewed in Git",
        },
        detail: {
          ar: "SSH مقيد بنطاق إداري بقرار مراجع موثق في طلب سحب.",
          en: "SSH restricted to an admin range by a reviewed, documented pull-request decision.",
        },
        examples: ["10.0.0.0/8"],
        hue: 230,
      },
      {
        id: "state",
        label: {
          ar: "الحالة (State)",
          en: "State",
        },
        role: {
          ar: "المسجل بعد آخر تطبيق",
          en: "Recorded after last apply",
        },
        detail: {
          ar: "ذاكرة تقول إن التقييد كان مطبقًا بمعرفات وخصائص كاملة.",
          en: "Memory saying the restriction was applied, with full IDs and attributes.",
        },
        examples: ["serial 42"],
        hue: 200,
      },
      {
        id: "reality",
        label: {
          ar: "الواقع (Reality)",
          en: "Reality",
        },
        role: {
          ar: "مقروء الآن من السحابة",
          en: "Read now from the cloud",
        },
        detail: {
          ar: "التحديث يكشف منفذًا مفتوحًا للعالم بتعديل يدوي خارج الكود.",
          en: "Refresh reveals a port open to the world by a manual edit outside code.",
        },
        examples: ["0.0.0.0/0 drift"],
        hue: 170,
      },
      {
        id: "plan",
        label: {
          ar: "الخطة (Plan)",
          en: "Plan",
        },
        role: {
          ar: "انحراف معروض وقرار مطلوب",
          en: "Drift shown, decision required",
        },
        detail: {
          ar: "الخطة تقترح إعادة التقييد لكن التحقيق في السبب يسبق التنفيذ.",
          en: "The plan proposes re-restricting, but investigating the cause precedes execution.",
        },
        examples: ["1 to change"],
        hue: 140,
      },
      {
        id: "converged",
        label: {
          ar: "تقارب موثق (Documented Convergence)",
          en: "Documented Convergence",
        },
        role: {
          ar: "واقع يطابق كودًا مبررًا",
          en: "Reality matching justified code",
        },
        detail: {
          ar: "بعد التحقيق والقرار تعود الخطة فارغة والانحراف درس موثق لا مفاجأة متكررة.",
          en: "After investigation and decision the plan is empty again and drift is a documented lesson, not a recurring surprise.",
        },
        examples: ["No changes"],
        hue: 110,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مرغوب مراجع",
          en: "1 · Reviewed desired",
        },
        body: {
          ar: "الكود يقيد SSH بنطاق إداري بقرار موثق.",
          en: "Code restricts SSH to an admin range by documented decision.",
        },
        nodeIndex: 0,
        payload: "restricted",
      },
      {
        title: {
          ar: "2 · ذاكرة الحالة",
          en: "2 · State memory",
        },
        body: {
          ar: "الحالة تؤكد أن التقييد طُبق وسُجل بتسلسل معروف.",
          en: "State confirms the restriction was applied and recorded at a known serial.",
        },
        nodeIndex: 1,
        payload: "serial 42",
      },
      {
        title: {
          ar: "3 · واقع منحرِف",
          en: "3 · Drifted reality",
        },
        body: {
          ar: "التحديث يكشف فتحًا يدويًا للعالم خارج أي مراجعة.",
          en: "Refresh exposes a manual opening to the world outside any review.",
        },
        nodeIndex: 2,
        payload: "drift!",
      },
      {
        title: {
          ar: "4 · تحقيق وقرار",
          en: "4 · Investigate and decide",
        },
        body: {
          ar: "من فتحه ولماذا؟ إصلاح عاجل يوثق أو اختراق يستجاب له.",
          en: "Who opened it and why? An urgent fix to document or a compromise to respond to.",
        },
        nodeIndex: 3,
        payload: "investigate",
      },
      {
        title: {
          ar: "5 · عودة للتقارب",
          en: "5 · Return to convergence",
        },
        body: {
          ar: "تطبيق يعيد التقييد وخطة فارغة تثبت الحقيقة الثلاثية.",
          en: "Apply re-restricts and an empty plan proves three-way truth.",
        },
        nodeIndex: 4,
        payload: "No changes ✓",
      },
    ],
  },
  "terraform/remote-backends-locking": {
    title: {
      ar: "محاكاة: قفل يحمي الذاكرة (Simulation: a lock protecting memory)",
      en: "Simulation: a lock protecting memory",
    },
    intro: {
      ar: "مهندسان وCI يتسابقون على حالة واحدة: قفل حصري يرتب الكتابة ويمنع ضياع موارد من الذاكرة.",
      en: "Two engineers and CI race on one state: an exclusive lock orders writing and prevents resources vanishing from memory.",
    },
    layout: "flow",
    nodes: [
      {
        id: "remote",
        label: {
          ar: "حالة بعيدة (Remote State)",
          en: "Remote State",
        },
        role: {
          ar: "ذاكرة فريق مشفرة",
          en: "Encrypted team memory",
        },
        detail: {
          ar: "مخزن مشترك بإصدارات وتشفير وصلاحيات أقل امتياز وسجل وصول.",
          en: "Shared store with versioning, encryption, least-privilege permissions, and access logging.",
        },
        examples: ["S3 + versioning"],
        hue: 200,
      },
      {
        id: "lock",
        label: {
          ar: "القفل الحصري (Exclusive Lock)",
          en: "Exclusive Lock",
        },
        role: {
          ar: "كاتب واحد في كل مرة",
          en: "One writer at a time",
        },
        detail: {
          ar: "أول عملية تمسك القفل؛ الباقي ينتظر أو يفشل برسالة بمالك ووقت.",
          en: "The first operation holds the lock; others wait or fail with owner and time in the message.",
        },
        examples: ["lock owner", "created at"],
        hue: 170,
      },
      {
        id: "apply",
        label: {
          ar: "تطبيق آمن (Safe Apply)",
          en: "Safe Apply",
        },
        role: {
          ar: "كتابة حالة متسقة",
          en: "Consistent state write",
        },
        detail: {
          ar: "التطبيق يكتب حالة تعرف كل الموارد دون سباق كتابات متصارعة.",
          en: "Apply writes state knowing every resource with no conflicting write race.",
        },
        examples: ["serial +1"],
        hue: 140,
      },
      {
        id: "release",
        label: {
          ar: "تحرير القفل (Lock Release)",
          en: "Lock Release",
        },
        role: {
          ar: "الدور للتالي بذاكرة حديثة",
          en: "Next turn with fresh memory",
        },
        detail: {
          ar: "بعد التحرير يقرأ التالي أحدث حالة فيخطط على حقيقة لا على ماضٍ.",
          en: "After release the next reads the newest state, planning on truth not past.",
        },
        examples: ["fresh plan"],
        hue: 110,
      },
      {
        id: "recover",
        label: {
          ar: "استعادة عند الحاجة (Recovery)",
          en: "Recovery",
        },
        role: {
          ar: "إصدارات تعيد نقطة سليمة",
          en: "Versions restore a sound point",
        },
        detail: {
          ar: "كتابة خاطئة أو جراحة فاشلة تعود بإصدار سابق مختبر الاستعادة.",
          en: "A bad write or failed surgery returns via a prior version with tested restore.",
        },
        examples: ["version restore"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ذاكرة مشتركة",
          en: "1 · Shared memory",
        },
        body: {
          ar: "فريق وCI على حالة بعيدة واحدة مشفرة منسوخة بالإصدارات.",
          en: "Team and CI on one encrypted remote state versioned by the store.",
        },
        nodeIndex: 0,
        payload: "remote state",
      },
      {
        title: {
          ar: "2 · سباق على القفل",
          en: "2 · Race for the lock",
        },
        body: {
          ar: "تطبيق CI يمسك القفل ومهندس ينتظر برسالة واضحة.",
          en: "A CI apply holds the lock and an engineer waits with a clear message.",
        },
        nodeIndex: 1,
        payload: "locked",
      },
      {
        title: {
          ar: "3 · كتابة متسقة",
          en: "3 · Consistent write",
        },
        body: {
          ar: "الحالة تتحدث بتسلسل جديد يعرف كل الموارد.",
          en: "State updates at a new serial knowing every resource.",
        },
        nodeIndex: 2,
        payload: "serial +1",
      },
      {
        title: {
          ar: "4 · دور التالي",
          en: "4 · Next turn",
        },
        body: {
          ar: "المهندس يخطط على أحدث ذاكرة فلا مفاجآت سباق.",
          en: "The engineer plans on the newest memory with no race surprises.",
        },
        nodeIndex: 3,
        payload: "fresh plan",
      },
      {
        title: {
          ar: "5 · شبكة أمان",
          en: "5 · Safety net",
        },
        body: {
          ar: "إصدارات المخزن جاهزة لاستعادة مختبرة عند أي كتابة خاطئة.",
          en: "Store versions stand ready for tested restore after any bad write.",
        },
        nodeIndex: 4,
        payload: "restore ✓",
      },
    ],
  },
  "terraform/modules-design": {
    title: {
      ar: "محاكاة: تركيب منصة من وحدات (Simulation: composing a platform from modules)",
      en: "Simulation: composing a platform from modules",
    },
    intro: {
      ar: "وحدات شبكة وخدمة وبيانات تتواصل بعقود مخرجات ومدخلات، وبيئات تتطابق بنية وتختلف أحجامًا.",
      en: "Network, service, and data modules communicating through output/input contracts, environments matching in structure and differing in size.",
    },
    layout: "tree",
    nodes: [
      {
        id: "root",
        label: {
          ar: "الجذر (Root Module)",
          en: "Root Module",
        },
        role: {
          ar: "يركّب ولا يفصّل",
          en: "Composes, does not detail",
        },
        detail: {
          ar: "المشروع الجذري يملك الحالة والخلفية ويركّب الوحدات بمدخلات بيئة.",
          en: "The root project owns state and backend and composes modules with environment inputs.",
        },
        examples: ["main.tf", "backend"],
        hue: 170,
      },
      {
        id: "network",
        label: {
          ar: "وحدة شبكة (Network Module)",
          en: "Network Module",
        },
        role: {
          ar: "فرعيات ووسوم وسياسات موحدة",
          en: "Unified subnets, tags, policies",
        },
        detail: {
          ar: "عقد صغير: نطاق وبيئة ومناطق مدخلات، ومعرفات شبكة وفرعيات مخرجات.",
          en: "Small contract: range, environment, zones in; network and subnet IDs out.",
        },
        examples: ["vpc_id output"],
        hue: 140,
      },
      {
        id: "service",
        label: {
          ar: "وحدة خدمة (Service Module)",
          en: "Service Module",
        },
        role: {
          ar: "حاويات وموازن وسجلات",
          en: "Containers, balancer, logs",
        },
        detail: {
          ar: "تستهلك مخرجات الشبكة مدخلات وتنشر خدمة بسياسات تشغيل موحدة.",
          en: "Consumes network outputs as inputs and deploys a service with unified operating policies.",
        },
        examples: ["image input"],
        hue: 110,
      },
      {
        id: "data",
        label: {
          ar: "وحدة بيانات (Data Module)",
          en: "Data Module",
        },
        role: {
          ar: "قاعدة ونسخ وتشفير",
          en: "Database, backups, encryption",
        },
        detail: {
          ar: "سياسة حماية بيانات موحدة لا يعيد كل مستهلك اختراعها أو نسيانها.",
          en: "Unified data-protection policy no consumer reinvents or forgets.",
        },
        examples: ["endpoint output"],
        hue: 265,
      },
      {
        id: "envs",
        label: {
          ar: "بيئات متطابقة (Matching Environments)",
          en: "Matching Environments",
        },
        role: {
          ar: "نفس التركيب أحجام مختلفة",
          en: "Same composition, different sizes",
        },
        detail: {
          ar: "تطوير وإنتاج نفس الوحدات بمدخلات مختلفة وحالات وحسابات منفصلة.",
          en: "Dev and prod use the same modules with different inputs and separate states and accounts.",
        },
        examples: ["dev", "staging", "prod"],
        hue: 230,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · جذر يركّب",
          en: "1 · Root composes",
        },
        body: {
          ar: "الجذر يعلن الوحدات ومدخلات البيئة فقط.",
          en: "The root declares modules and environment inputs only.",
        },
        nodeIndex: 0,
        payload: "composition",
      },
      {
        title: {
          ar: "2 · شبكة بعقد",
          en: "2 · Network by contract",
        },
        body: {
          ar: "وحدة الشبكة تبني الفرعيات والسياسات وتعلن المعرفات.",
          en: "The network module builds subnets and policies and publishes IDs.",
        },
        nodeIndex: 1,
        payload: "vpc_id",
      },
      {
        title: {
          ar: "3 · خدمة تستهلك",
          en: "3 · Service consumes",
        },
        body: {
          ar: "مخرجات الشبكة تصبح مدخلات خدمة بلا معرفة تفاصيل داخلية.",
          en: "Network outputs become service inputs with no interior knowledge.",
        },
        nodeIndex: 2,
        payload: "subnet_ids",
      },
      {
        title: {
          ar: "4 · بيانات محمية",
          en: "4 · Protected data",
        },
        body: {
          ar: "وحدة البيانات توحد التشفير والنسخ والاحتفاظ لكل بيئة.",
          en: "The data module unifies encryption, backups, and retention per environment.",
        },
        nodeIndex: 3,
        payload: "endpoint",
      },
      {
        title: {
          ar: "5 · بيئات تتطابق",
          en: "5 · Environments match",
        },
        body: {
          ar: "نفس التركيب بأحجام مختلفة وفصل حسابات وحالات حقيقي.",
          en: "Same composition, different sizes, real account and state separation.",
        },
        nodeIndex: 4,
        payload: "prod ✓",
      },
    ],
  },
  "terraform/data-sources-providers": {
    title: {
      ar: "محاكاة: قراءة واقع وتوجيه مناطق (Simulation: reading reality and routing regions)",
      en: "Simulation: reading reality and routing regions",
    },
    intro: {
      ar: "مصادر بيانات تقرأ صورة وشبكة قائمة، وأسماء مستعارة توجه نسخًا لمنطقة احتياطية بدور محدود مدقق.",
      en: "Data sources read an image and existing network, aliases route a replica to a backup region under a limited audited role.",
    },
    layout: "flow",
    nodes: [
      {
        id: "read",
        label: {
          ar: "قراءة واقع (Reading Reality)",
          en: "Reading Reality",
        },
        role: {
          ar: "صورة وشبكة بلا ملكية",
          en: "Image and network, no ownership",
        },
        detail: {
          ar: "مصادر بيانات بمرشحات موثوقة تقرأ موجودًا يديره غيرك دون مساس به.",
          en: "Data sources with trusted filters read existing things others manage without touching them.",
        },
        examples: ["aws_ami", "aws_vpc data"],
        hue: 140,
      },
      {
        id: "pin",
        label: {
          ar: "تثبيت مقصود (Deliberate Pin)",
          en: "Deliberate Pin",
        },
        role: {
          ar: "ترقية مجدولة مختبرة",
          en: "Scheduled tested upgrade",
        },
        detail: {
          ar: "معرف صورة مثبت في إنتاج يجعل الترقية قرارًا بتوقيتك لا حدث ناشر.",
          en: "A pinned image ID in production makes upgrade your timed decision, not a publisher event.",
        },
        examples: ["pinned_ami"],
        hue: 110,
      },
      {
        id: "alias",
        label: {
          ar: "أسماء مستعارة (Aliases)",
          en: "Aliases",
        },
        role: {
          ar: "مناطق بقصد موثق",
          en: "Regions with documented intent",
        },
        detail: {
          ar: "إعدادات مزود مسماة بمعنى توجه موارد لمناطق توفر وامتثال ونسخ.",
          en: "Meaningfully named provider configurations route resources to availability, compliance, and replica regions.",
        },
        examples: ["aws.replica", "aws.dr"],
        hue: 265,
      },
      {
        id: "role",
        label: {
          ar: "دور محدود (Limited Role)",
          en: "Limited Role",
        },
        role: {
          ar: "صلاحيات مؤقتة مدققة",
          en: "Temporary audited permissions",
        },
        detail: {
          ar: "افتراض دور بمهمة محددة يربط كل عمل بهوية ووقت ومشروع.",
          en: "Assuming a task-scoped role ties every action to identity, time, and project.",
        },
        examples: ["assume_role"],
        hue: 230,
      },
      {
        id: "graph",
        label: {
          ar: "رسم موحد (Unified Graph)",
          en: "Unified Graph",
        },
        role: {
          ar: "قراءة وإنشاء ونسخ بخطة واحدة",
          en: "Read, create, replicate in one plan",
        },
        detail: {
          ar: "خطة واحدة تعرض القراءات والإنشاءات والنسخ عبر المناطق بترتيب مستنتج.",
          en: "One plan shows reads, creates, and cross-region replication in inferred order.",
        },
        examples: ["one plan"],
        hue: 200,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قراءة موثوقة",
          en: "1 · Trusted reading",
        },
        body: {
          ar: "صورة بمالك رسمي وشبكة مركزية تقرآن بلا ملكية.",
          en: "An official-owner image and central network read with no ownership.",
        },
        nodeIndex: 0,
        payload: "data sources",
      },
      {
        title: {
          ar: "2 · تثبيت إنتاج",
          en: "2 · Production pin",
        },
        body: {
          ar: "معرف صورة مثبت يمنع استبدالًا بتوقيت ناشر.",
          en: "A pinned image ID prevents publisher-timed replacement.",
        },
        nodeIndex: 1,
        payload: "pinned",
      },
      {
        title: {
          ar: "3 · توجيه مناطق",
          en: "3 · Routing regions",
        },
        body: {
          ar: "اسم مستعار يوجه مخزن النسخ لمنطقة احتياطية موثقة القصد.",
          en: "An alias routes the replica bucket to a documented-intent backup region.",
        },
        nodeIndex: 2,
        payload: "aws.dr",
      },
      {
        title: {
          ar: "4 · دور مدقق",
          en: "4 · Audited role",
        },
        body: {
          ar: "صلاحيات مؤقتة محدودة بسجل هوية ووقت ومشروع.",
          en: "Temporary limited permissions with identity, time, and project trail.",
        },
        nodeIndex: 3,
        payload: "assume_role",
      },
      {
        title: {
          ar: "5 · خطة موحدة",
          en: "5 · Unified plan",
        },
        body: {
          ar: "قراءة وإنشاء ونسخ عبر مناطق في خطة واحدة مراجعة.",
          en: "Reading, creation, and cross-region replication in one reviewed plan.",
        },
        nodeIndex: 4,
        payload: "one plan ✓",
      },
    ],
  },
  "terraform/refactoring-lifecycle": {
    title: {
      ar: "محاكاة: هيكلة صفرية آمنة (Simulation: safe zero refactoring)",
      en: "Simulation: safe zero refactoring",
    },
    intro: {
      ar: "نقل موارد حية إلى وحدة: خط أساس نظيف، وكتل moved، وخطة صفرية تثبت أن الواقع لم يمس.",
      en: "Moving live resources into a module: clean baseline, moved blocks, and a zero plan proving reality untouched.",
    },
    layout: "flow",
    nodes: [
      {
        id: "baseline",
        label: {
          ar: "خط أساس نظيف (Clean Baseline)",
          en: "Clean Baseline",
        },
        role: {
          ar: "خطة فارغة قبل البدء",
          en: "Empty plan before starting",
        },
        detail: {
          ar: "نقطة بداية مستقرة تثبت أن أي فرق لاحق سببه هيكلتك وحدها.",
          en: "A stable starting point proving any later diff is caused by your refactoring alone.",
        },
        examples: ["No changes"],
        hue: 110,
      },
      {
        id: "move",
        label: {
          ar: "نقل معلن (Declared Move)",
          en: "Declared Move",
        },
        role: {
          ar: "moved لكل عنوان تغير",
          en: "Moved for every changed address",
        },
        detail: {
          ar: "كل عنوان قديم يعلن وجهته الجديدة في كود يراجع ويبقى سجلًا.",
          en: "Every old address declares its new destination in reviewed code remaining as record.",
        },
        examples: ["moved blocks"],
        hue: 265,
      },
      {
        id: "zero",
        label: {
          ar: "خطة صفرية (Zero Plan)",
          en: "Zero Plan",
        },
        role: {
          ar: "صفر إنشاء وتعديل وحذف",
          en: "Zero create, update, destroy",
        },
        detail: {
          ar: "برهان أن إعادة التنظيم لم تمس موردًا حيًا واحدًا.",
          en: "Proof that reorganization touched not one live resource.",
        },
        examples: ["0/0/0"],
        hue: 230,
      },
      {
        id: "merge",
        label: {
          ar: "دمج نقي (Pure Merge)",
          en: "Pure Merge",
        },
        role: {
          ar: "مراجعة دقائق بلا أثر تشغيلي",
          en: "Minutes review, no operational effect",
        },
        detail: {
          ar: "طلب هيكلة صفري يدمج بثقة لأنه بلا تغيير واقع.",
          en: "A zero refactoring request merges confidently because it changes no reality.",
        },
        examples: ["pure refactor"],
        hue: 200,
      },
      {
        id: "change",
        label: {
          ar: "تغيير منفصل (Separate Change)",
          en: "Separate Change",
        },
        role: {
          ar: "سلوك جديد بخطة حقيقية",
          en: "New behaviour with a real plan",
        },
        detail: {
          ar: "التحسين التالي طلب مستقل خطته الحقيقية تراجع على أساس نظيف.",
          en: "The next improvement is an independent request whose real plan reviews on a clean base.",
        },
        examples: ["behaviour PR"],
        hue: 170,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · أساس نظيف",
          en: "1 · Clean baseline",
        },
        body: {
          ar: "خطة فارغة تثبت استقرار نقطة البداية.",
          en: "An empty plan proves the starting point is stable.",
        },
        nodeIndex: 0,
        payload: "No changes",
      },
      {
        title: {
          ar: "2 · إعلان النقل",
          en: "2 · Declaring moves",
        },
        body: {
          ar: "كتل moved لكل عنوان انتقل إلى الوحدة.",
          en: "Moved blocks for every address relocated into the module.",
        },
        nodeIndex: 1,
        payload: "moved",
      },
      {
        title: {
          ar: "3 · برهان الصفر",
          en: "3 · Zero proof",
        },
        body: {
          ar: "خطة صفرية عدا النقل: الواقع لم يمس.",
          en: "Zero plan except moves: reality untouched.",
        },
        nodeIndex: 2,
        payload: "0/0/0",
      },
      {
        title: {
          ar: "4 · دمج واثق",
          en: "4 · Confident merge",
        },
        body: {
          ar: "هيكلة نقية تراجع وتدمج بلا نافذة صيانة.",
          en: "Pure refactoring reviews and merges with no maintenance window.",
        },
        nodeIndex: 3,
        payload: "merged",
      },
      {
        title: {
          ar: "5 · تغيير لاحق منفصل",
          en: "5 · Later separate change",
        },
        body: {
          ar: "سلوك جديد بخطة حقيقية على أساس منظم نظيف.",
          en: "New behaviour with a real plan on a clean organized base.",
        },
        nodeIndex: 4,
        payload: "change PR ✓",
      },
    ],
  },
  "terraform/testing-validation-policy": {
    title: {
      ar: "محاكاة: بوابات قبل السحابة (Simulation: gates before the cloud)",
      en: "Simulation: gates before the cloud",
    },
    intro: {
      ar: "تغيير يمر بطبقات فحص متسارعة: أسلوب وبنية واختبار عقد وفحص أمني وسياسة، قبل أن يلمس سحابة.",
      en: "A change passes accelerating check layers: style, structure, contract test, security scan, and policy, before touching cloud.",
    },
    layout: "flow",
    nodes: [
      {
        id: "fmt",
        label: {
          ar: "أسلوب وبنية (Style & Structure)",
          en: "Style & Structure",
        },
        role: {
          ar: "fmt وvalidate وtflint بثوانٍ",
          en: "fmt, validate, tflint in seconds",
        },
        detail: {
          ar: "بوابات سريعة تمسك أسلوبًا وبنية وممارسات مهملة عند الكاتب مباشرة.",
          en: "Fast gates catch style, structure, and neglected practices at the author directly.",
        },
        examples: ["fmt", "validate", "tflint"],
        hue: 265,
      },
      {
        id: "test",
        label: {
          ar: "اختبار عقد (Contract Test)",
          en: "Contract Test",
        },
        role: {
          ar: "محاكاة بلا سحابة",
          en: "Mock with no cloud",
        },
        detail: {
          ar: "اختبارات تؤكد مخرجات معلنة ورفض قيم خاطئة في ثوانٍ لكل طلب سحب.",
          en: "Tests assert declared outputs and wrong-value rejection in seconds per pull request.",
        },
        examples: ["mock_provider"],
        hue: 230,
      },
      {
        id: "scan",
        label: {
          ar: "فحص أمني (Security Scan)",
          en: "Security Scan",
        },
        role: {
          ar: "خطة JSON حقيقية",
          en: "Actual plan JSON",
        },
        detail: {
          ar: "ماسح يكشف فتحًا وتشفيرًا وصلاحيات بقيم الخطة الفعلية لا نوايا الكود.",
          en: "A scanner exposes opening, encryption, and permissions by actual plan values, not code intentions.",
        },
        examples: ["Checkov"],
        hue: 200,
      },
      {
        id: "policy",
        label: {
          ar: "سياسة مؤسسية (Institutional Policy)",
          en: "Institutional Policy",
        },
        role: {
          ar: "رفض آلي برسالة تعليمية",
          en: "Automatic rejection, educational message",
        },
        detail: {
          ar: "قواعد وسوم ومناطق وأحجام ترفض مخالفة قبل تطبيق وتخبر بالإصلاح.",
          en: "Tag, region, and size rules reject violations before apply and explain the fix.",
        },
        examples: ["OPA", "Sentinel"],
        hue: 170,
      },
      {
        id: "apply",
        label: {
          ar: "تطبيق واثق (Confident Apply)",
          en: "Confident Apply",
        },
        role: {
          ar: "سحابة تلمس أخيرًا",
          en: "Cloud touched last",
        },
        detail: {
          ar: "بعد بوابات خضراء وخطة مراجعة يصبح التطبيق تنفيذ قرار مختبر لا مقامرة.",
          en: "After green gates and a reviewed plan, apply executes a tested decision, not a gamble.",
        },
        examples: ["green gates"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · فحص سريع",
          en: "1 · Fast checks",
        },
        body: {
          ar: "أسلوب وبنية وممارسات تمسك في ثوانٍ عند الالتزام.",
          en: "Style, structure, and practices caught in seconds at commit.",
        },
        nodeIndex: 0,
        payload: "fmt ✓",
      },
      {
        title: {
          ar: "2 · عقد مختبر",
          en: "2 · Tested contract",
        },
        body: {
          ar: "محاكاة تؤكد مخرجات ورفض قيم خاطئة بلا سحابة.",
          en: "Mocks assert outputs and wrong-value rejection cloudlessly.",
        },
        nodeIndex: 1,
        payload: "2 passed",
      },
      {
        title: {
          ar: "3 · أمن الخطة",
          en: "3 · Plan security",
        },
        body: {
          ar: "ماسح يقرأ خطة JSON فيكشف فتحًا بقيم فعلية.",
          en: "A scanner reads plan JSON exposing opening by actual values.",
        },
        nodeIndex: 2,
        payload: "scan",
      },
      {
        title: {
          ar: "4 · سياسة ترفض وتعلّم",
          en: "4 · Policy rejects and teaches",
        },
        body: {
          ar: "قاعدة وسوم ترفض برسالة تخبر بالإصلاح بالضبط.",
          en: "A tags rule rejects with a message explaining the exact fix.",
        },
        nodeIndex: 3,
        payload: "policy",
      },
      {
        title: {
          ar: "5 · تطبيق بعد بوابات",
          en: "5 · Apply after gates",
        },
        body: {
          ar: "سحابة تلمس أخيرًا بقرار مختبر مراجع موثق.",
          en: "Cloud touched last by a tested, reviewed, documented decision.",
        },
        nodeIndex: 4,
        payload: "apply ✓",
      },
    ],
  },
  "terraform/security-secrets-iam": {
    title: {
      ar: "محاكاة: هوية مؤقتة محدودة (Simulation: temporary limited identity)",
      en: "Simulation: temporary limited identity",
    },
    intro: {
      ar: "تشغيل CI يقدم هوية موقعة فيحصل على اعتماد دقائق بدور محدود، وينتهي بلا سر دائم يتسرب.",
      en: "A CI run presents signed identity, receives minutes-long credentials in a limited role, and ends with no permanent secret to leak.",
    },
    layout: "flow",
    nodes: [
      {
        id: "ci",
        label: {
          ar: "تشغيل CI (CI Run)",
          en: "CI Run",
        },
        role: {
          ar: "مستودع وفرع وبيئة معلنة",
          en: "Declared repository, branch, environment",
        },
        detail: {
          ar: "التشغيل يحمل هوية موقعة تثبت مصدره وسياقه دون سر مشترك دائم.",
          en: "The run carries signed identity proving source and context with no permanent shared secret.",
        },
        examples: ["OIDC token"],
        hue: 230,
      },
      {
        id: "trust",
        label: {
          ar: "ثقة مقيدة (Bound Trust)",
          en: "Bound Trust",
        },
        role: {
          ar: "شروط دقيقة لا أي مصدر",
          en: "Precise conditions, not any source",
        },
        detail: {
          ar: "السحابة تتحقق من مستودع وبيئة وفرع وموافقة قبل منح أي اعتماد.",
          en: "The cloud verifies repository, environment, branch, and approval before granting any credential.",
        },
        examples: ["repo+env+branch"],
        hue: 200,
      },
      {
        id: "role",
        label: {
          ar: "دور محدود (Limited Role)",
          en: "Limited Role",
        },
        role: {
          ar: "صلاحيات مشروع وبيئة فقط",
          en: "Project and environment permissions only",
        },
        detail: {
          ar: "اعتماد مؤقت بدقائق ونطاق ضيق يجعل ضرر أي تسرب محصورًا وقصيرًا.",
          en: "Temporary minutes-long credentials with narrow scope make any leak damage bounded and brief.",
        },
        examples: ["15 minutes"],
        hue: 170,
      },
      {
        id: "apply",
        label: {
          ar: "تطبيق مدقق (Audited Apply)",
          en: "Audited Apply",
        },
        role: {
          ar: "كل عمل بهوية ووقت وتشغيل",
          en: "Every action with identity, time, run",
        },
        detail: {
          ar: "سجل تدقيق يربط التغيير بتشغيل ومراجعة وموافقة قابلة للتتبع.",
          en: "Audit trail ties change to run, review, and approval, fully traceable.",
        },
        examples: ["audit log"],
        hue: 140,
      },
      {
        id: "expire",
        label: {
          ar: "انتهاء بلا أثر (Expiry Without Trace)",
          en: "Expiry Without Trace",
        },
        role: {
          ar: "لا مفتاح يعيش بعد التشغيل",
          en: "No key lives after the run",
        },
        detail: {
          ar: "ينتهي الاعتماد بانتهاء المهمة فلا سر دائم يدور أو يتسرب لاحقًا.",
          en: "Credentials end with the task, so no permanent secret rotates or leaks later.",
        },
        examples: ["expired ✓"],
        hue: 110,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · هوية موقعة",
          en: "1 · Signed identity",
        },
        body: {
          ar: "تشغيل CI يقدم رمز هوية بمصدر وسياق مثبتين.",
          en: "A CI run presents an identity token with proven source and context.",
        },
        nodeIndex: 0,
        payload: "OIDC",
      },
      {
        title: {
          ar: "2 · تحقق ثقة",
          en: "2 · Trust verification",
        },
        body: {
          ar: "مستودع وبيئة وفرع وموافقة تفحص قبل المنح.",
          en: "Repository, environment, branch, and approval checked before granting.",
        },
        nodeIndex: 1,
        payload: "trust ✓",
      },
      {
        title: {
          ar: "3 · اعتماد دقائق",
          en: "3 · Minutes credentials",
        },
        body: {
          ar: "دور محدود بنطاق مشروع وبيئة وعمر قصير.",
          en: "Limited role with project and environment scope and short life.",
        },
        nodeIndex: 2,
        payload: "15 min",
      },
      {
        title: {
          ar: "4 · تطبيق مدقق",
          en: "4 · Audited apply",
        },
        body: {
          ar: "كل تغيير مربوط بتشغيل ومراجعة وموافقة.",
          en: "Every change tied to run, review, and approval.",
        },
        nodeIndex: 3,
        payload: "audit",
      },
      {
        title: {
          ar: "5 · انتهاء نظيف",
          en: "5 · Clean expiry",
        },
        body: {
          ar: "لا مفتاح دائم يبقى ليتسرب أو يدور لاحقًا.",
          en: "No permanent key remains to leak or rotate later.",
        },
        nodeIndex: 4,
        payload: "expired ✓",
      },
    ],
  },
  "terraform/cicd-terraform": {
    title: {
      ar: "محاكاة: من طلب سحب إلى إنتاج (Simulation: from pull request to production)",
      en: "Simulation: from pull request to production",
    },
    intro: {
      ar: "تغيير يمر ببوابات وخطة منشورة ومراجعة وترقية بيئات وموافقة إنتاج، ثم رادار انحراف ليلي يحرسه.",
      en: "A change passes gates, published plan, review, environment promotion, and production approval, then a nightly drift radar guards it.",
    },
    layout: "flow",
    nodes: [
      {
        id: "pr",
        label: {
          ar: "طلب سحب (Pull Request)",
          en: "Pull Request",
        },
        role: {
          ar: "بوابات وخطة منشورة",
          en: "Gates and published plan",
        },
        detail: {
          ar: "فحص واختبار وأمن وسياسة ثم خطة بدور قراءة تعرض أثرًا تشغيليًا للمراجعة.",
          en: "Checks, tests, security, and policy, then a read-role plan displaying operational effect for review.",
        },
        examples: ["plan comment"],
        hue: 200,
      },
      {
        id: "review",
        label: {
          ar: "مراجعة بشرية (Human Review)",
          en: "Human Review",
        },
        role: {
          ar: "موافقة على أثر لا كود مجرد",
          en: "Approval of effect, not abstract code",
        },
        detail: {
          ar: "مراجع يرى استبدالًا وحذفًا وفتحًا قبل دمج فيمسك قصدًا خاطئًا بوابات لا تراه.",
          en: "A reviewer sees replacement, deletion, and opening before merge, catching wrong intent gates cannot see.",
        },
        examples: ["approve effect"],
        hue: 170,
      },
      {
        id: "promote",
        label: {
          ar: "ترقية بيئات (Promotion)",
          en: "Promotion",
        },
        role: {
          ar: "نفس التزام موافقات متصاعدة",
          en: "Same commit, escalating approvals",
        },
        detail: {
          ar: "تطوير ثم اختبار ثم إنتاج بمدخلات معلنة وحدود منفصلة وسجل تدقيق واحد.",
          en: "Development, staging, then production with declared inputs, separate boundaries, and one audit record.",
        },
        examples: ["dev", "staging", "prod"],
        hue: 140,
      },
      {
        id: "apply",
        label: {
          ar: "تطبيق إنتاج (Production Apply)",
          en: "Production Apply",
        },
        role: {
          ar: "دور محدود وخطة متحقق منها",
          en: "Limited role, verified plan",
        },
        detail: {
          ar: "موافقة بيئة محمية وخطة بلا انزلاق جوهري وسجل قبل وبعد كامل.",
          en: "Protected-environment approval, a plan with no material staleness, and complete before/after record.",
        },
        examples: ["approved apply"],
        hue: 110,
      },
      {
        id: "watch",
        label: {
          ar: "رادار انحراف (Drift Watch)",
          en: "Drift Watch",
        },
        role: {
          ar: "خطة ليلية بتنبيه مالك",
          en: "Nightly plan with owner alert",
        },
        detail: {
          ar: "انحراف لاحق يكشف وينبه مالكًا بمهلة قرار بدل مفاجأة تغيير عاجل.",
          en: "Later drift is detected and alerts an owner with a decision deadline instead of surprising an urgent change.",
        },
        examples: ["nightly plan"],
        hue: 265,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بوابات وخطة",
          en: "1 · Gates and plan",
        },
        body: {
          ar: "فحص واختبار وأمن ثم خطة منشورة بدور قراءة.",
          en: "Checks, tests, and security, then a published read-role plan.",
        },
        nodeIndex: 0,
        payload: "plan comment",
      },
      {
        title: {
          ar: "2 · مراجعة أثر",
          en: "2 · Effect review",
        },
        body: {
          ar: "بشر يوافق على استبدال وحذف معروضين قبل دمج.",
          en: "A human approves displayed replacement and deletion before merge.",
        },
        nodeIndex: 1,
        payload: "reviewed",
      },
      {
        title: {
          ar: "3 · ترقية التزام",
          en: "3 · Commit promotion",
        },
        body: {
          ar: "نفس كود يمر بيئات بموافقات متصاعدة وحدود منفصلة.",
          en: "Same code passes environments with escalating approvals and separate boundaries.",
        },
        nodeIndex: 2,
        payload: "promote",
      },
      {
        title: {
          ar: "4 · تطبيق موثق",
          en: "4 · Documented apply",
        },
        body: {
          ar: "إنتاج بدور محدود وخطة متحقق من انزلاقها وسجل كامل.",
          en: "Production with limited role, staleness-verified plan, and complete record.",
        },
        nodeIndex: 3,
        payload: "apply ✓",
      },
      {
        title: {
          ar: "5 · حراسة ليلية",
          en: "5 · Nightly guard",
        },
        body: {
          ar: "رادار انحراف ينبه مالكًا عند أي تعديل خارج كود.",
          en: "Drift radar alerts an owner on any edit outside code.",
        },
        nodeIndex: 4,
        payload: "watch ✓",
      },
    ],
  },
  "terraform/multi-environment-architecture": {
    title: {
      ar: "محاكاة: حدود تحصر الضرر (Simulation: boundaries containing damage)",
      en: "Simulation: boundaries containing damage",
    },
    intro: {
      ar: "خطأ خدمة داخل حالة مقسمة يبقى محصورًا: شبكة وبيانات بمنأى، وخطة صغيرة تراجع بسرعة وتصلح بثقة.",
      en: "A service error inside partitioned state stays contained: network and data are safe, and a small plan reviews fast and fixes confidently.",
    },
    layout: "flow",
    nodes: [
      {
        id: "platform",
        label: {
          ar: "حالة منصة (Platform State)",
          en: "Platform State",
        },
        role: {
          ar: "شبكة وهوية نادرة التغير",
          en: "Rarely changing network and identity",
        },
        detail: {
          ar: "حدود حماية عالية وتيرة بطيئة مقصودة بمالك منصة ومراجعة صارمة.",
          en: "High-protection boundary with deliberately slow tempo, platform owner, and strict review.",
        },
        examples: ["network", "identity"],
        hue: 170,
      },
      {
        id: "service",
        label: {
          ar: "حالة خدمة (Service State)",
          en: "Service State",
        },
        role: {
          ar: "تغير أسبوعي سريع محصور",
          en: "Fast weekly change, contained",
        },
        detail: {
          ar: "فريق منتج يغير خدمته بخطط صغيرة سريعة دون تهديد شبكة أو بيانات.",
          en: "A product team changes its service with small fast plans without threatening network or data.",
        },
        examples: ["weekly deploys"],
        hue: 140,
      },
      {
        id: "data",
        label: {
          ar: "حالة بيانات (Data State)",
          en: "Data State",
        },
        role: {
          ar: "حماية قصوى ومالك خاص",
          en: "Maximum protection, dedicated owner",
        },
        detail: {
          ar: "قاعدة ونسخ بصلاحيات خاصة وحساب منفصل وحماية حذف وتدقيق مشدد.",
          en: "Database and backups with special permissions, separate account, deletion protection, and strict audit.",
        },
        examples: ["backups", "encryption"],
        hue: 110,
      },
      {
        id: "contracts",
        label: {
          ar: "عقود مخرجات (Output Contracts)",
          en: "Output Contracts",
        },
        role: {
          ar: "تواصل صريح قليل مستقر",
          en: "Little stable explicit communication",
        },
        detail: {
          ar: "خدمات تقرأ مخرجات منشورة بصلاحية قراءة؛ داخل كل حالة حرية إعادة هيكلة.",
          en: "Services read published outputs with read permission; inside each state, refactoring freedom.",
        },
        examples: ["vpc_id", "endpoint"],
        hue: 265,
      },
      {
        id: "contained",
        label: {
          ar: "ضرر محصور (Contained Damage)",
          en: "Contained Damage",
        },
        role: {
          ar: "خطأ خدمة لا يصبح حادث منصة",
          en: "Service error never becomes platform incident",
        },
        detail: {
          ar: "نصف قطر انفجار معروف يجعل إصلاحًا سريعًا واثقًا بدل تجميد تغيير شامل.",
          en: "Known blast radius makes fast confident fixing instead of freezing all change.",
        },
        examples: ["small plan", "fast fix"],
        hue: 230,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حدود مرسومة",
          en: "1 · Boundaries drawn",
        },
        body: {
          ar: "منصة وخدمات وبيانات بحالات وملاك وتيرة منفصلة.",
          en: "Platform, services, and data with separate states, owners, and tempos.",
        },
        nodeIndex: 0,
        payload: "3 states",
      },
      {
        title: {
          ar: "2 · خدمة تتغير بسرعة",
          en: "2 · Service changes fast",
        },
        body: {
          ar: "خطة صغيرة أسبوعية تراجع بدقائق بلا قفل متصارع.",
          en: "A small weekly plan reviews in minutes with no contended lock.",
        },
        nodeIndex: 1,
        payload: "small plan",
      },
      {
        title: {
          ar: "3 · بيانات محمية",
          en: "3 · Data protected",
        },
        body: {
          ar: "قاعدة بمنأى عن خطأ خدمة بحدود حساب وصلاحيات.",
          en: "Database safe from service error by account and permission boundaries.",
        },
        nodeIndex: 2,
        payload: "protected",
      },
      {
        title: {
          ar: "4 · عقود مستقرة",
          en: "4 · Stable contracts",
        },
        body: {
          ar: "مخرجات منشورة قليلة تصل الحالات دون اقتران خفي.",
          en: "Few published outputs connect states without hidden coupling.",
        },
        nodeIndex: 3,
        payload: "contracts",
      },
      {
        title: {
          ar: "5 · إصلاح محصور",
          en: "5 · Contained fix",
        },
        body: {
          ar: "خطأ يصلح داخل حدوده بثقة دون تجميد منصة كاملة.",
          en: "An error fixes inside its boundary confidently without freezing the whole platform.",
        },
        nodeIndex: 4,
        payload: "contained ✓",
      },
    ],
  },
  "terraform/operations-troubleshooting": {
    title: {
      ar: "محاكاة: استئناف بعد فشل جزئي (Simulation: resume after partial failure)",
      en: "Simulation: resume after partial failure",
    },
    intro: {
      ar: "تطبيق يفشل عند قاعدة لحصة، وحالة تسجل ناجحًا، وخطة متبقٍ ترشد إصلاحًا واستئنافًا بلا مكررات.",
      en: "An apply fails at the database on quota, state records successes, and a remaining plan guides fix and resume with no duplicates.",
    },
    layout: "flow",
    nodes: [
      {
        id: "fail",
        label: {
          ar: "فشل محدد (Specific Failure)",
          en: "Specific Failure",
        },
        role: {
          ar: "حصة عند عنوان قاعدة",
          en: "Quota at a database address",
        },
        detail: {
          ar: "رسالة خطأ كاملة بعنوان وسبب تميز فشل مورد عن انهيار شامل.",
          en: "A full error with address and cause distinguishes one resource failure from total collapse.",
        },
        examples: ["quota exceeded"],
        hue: 140,
      },
      {
        id: "record",
        label: {
          ar: "ناجح مسجل (Recorded Success)",
          en: "Recorded Success",
        },
        role: {
          ar: "شبكة وخدمة في حالة دقيقة",
          en: "Network and service in precise state",
        },
        detail: {
          ar: "ذاكرة تعرف ما اكتمل بمعرفات حقيقية فلا يعاد إنشاؤه عند الاستئناف.",
          en: "Memory knows what completed with real IDs, so resume never recreates it.",
        },
        examples: ["state list"],
        hue: 110,
      },
      {
        id: "remaining",
        label: {
          ar: "خطة متبقٍ (Remaining Plan)",
          en: "Remaining Plan",
        },
        role: {
          ar: "قاعدة فقط لا كل شيء",
          en: "Database only, not everything",
        },
        detail: {
          ar: "خطة جديدة تعرض الناقص وحده فيراجع إصلاح مركز بلا ضجيج ناجح.",
          en: "A fresh plan shows only the missing, so a focused fix reviews without success noise.",
        },
        examples: ["1 to add"],
        hue: 265,
      },
      {
        id: "fix",
        label: {
          ar: "إصلاح سبب (Cause Fix)",
          en: "Cause Fix",
        },
        role: {
          ar: "حصة أو حجم بقرار مراجع",
          en: "Quota or size by reviewed decision",
        },
        detail: {
          ar: "سبب جذري يعالج بطلب تغيير موثق لا تجاوز ذعر أو صلاحية واسعة.",
          en: "Root cause treated by documented change request, not panic bypass or broad permission.",
        },
        examples: ["reviewed fix"],
        hue: 230,
      },
      {
        id: "resume",
        label: {
          ar: "استئناف متقارب (Converged Resume)",
          en: "Converged Resume",
        },
        role: {
          ar: "إكمال ناقص وخطة فارغة",
          en: "Missing completed, empty plan",
        },
        detail: {
          ar: "تطبيق يكمل الرسم وخطة فارغة ودفتر محدث يغلقان الحادث بدرس نظام.",
          en: "Apply completes the graph, an empty plan and updated runbook close the incident with a system lesson.",
        },
        examples: ["No changes"],
        hue: 200,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · فشل بعنوان",
          en: "1 · Failure with address",
        },
        body: {
          ar: "حصة توقف قاعدة وحدها ورسالة تحدد سببًا وموردًا.",
          en: "Quota stops the database alone; the message names cause and resource.",
        },
        nodeIndex: 0,
        payload: "quota",
      },
      {
        title: {
          ar: "2 · ذاكرة ناجح",
          en: "2 · Success memory",
        },
        body: {
          ar: "حالة تسجل شبكة وخدمة بمعرفات حقيقية دقيقة.",
          en: "State records network and service with precise real IDs.",
        },
        nodeIndex: 1,
        payload: "recorded",
      },
      {
        title: {
          ar: "3 · متبقٍ واضح",
          en: "3 · Clear remainder",
        },
        body: {
          ar: "خطة جديدة تعرض قاعدة فقط بلا ضجيج مكرر.",
          en: "A fresh plan shows database only with no duplicate noise.",
        },
        nodeIndex: 2,
        payload: "1 to add",
      },
      {
        title: {
          ar: "4 · إصلاح مراجع",
          en: "4 · Reviewed fix",
        },
        body: {
          ar: "حصة ترفع أو حجم يعدل بقرار موثق وموافقة.",
          en: "Quota raised or size changed by documented decision and approval.",
        },
        nodeIndex: 3,
        payload: "fix",
      },
      {
        title: {
          ar: "5 · تقارب موثق",
          en: "5 · Documented convergence",
        },
        body: {
          ar: "استئناف يكمل وخطة فارغة ودفتر يحدث بدرس نظام.",
          en: "Resume completes, empty plan, runbook updated with a system lesson.",
        },
        nodeIndex: 4,
        payload: "No changes ✓",
      },
    ],
  },
  "terraform/capstone-production-platform": {
    title: {
      ar: "محاكاة: رحلة منصة كاملة (Simulation: complete platform journey)",
      en: "Simulation: complete platform journey",
    },
    intro: {
      ar: "من مخطط حدود إلى منصة عاملة محروسة: وحدات وخط نشر وترقية وانحراف ودفاتر وروبرك بأدلة.",
      en: "From boundary blueprint to a guarded working platform: modules, pipeline, promotion, drift, runbooks, and an evidence rubric.",
    },
    layout: "flow",
    nodes: [
      {
        id: "blueprint",
        label: {
          ar: "مخطط حدود (Boundary Blueprint)",
          en: "Boundary Blueprint",
        },
        role: {
          ar: "حالات وحسابات وعقود قبل كود",
          en: "States, accounts, contracts before code",
        },
        detail: {
          ar: "قرارات حدود مبررة بنصف قطر انفجار وملكية وتيرة وحماية وكلفة.",
          en: "Boundary decisions justified by blast radius, ownership, tempo, protection, and cost.",
        },
        examples: ["architecture"],
        hue: 110,
      },
      {
        id: "modules",
        label: {
          ar: "وحدات منصة (Platform Modules)",
          en: "Platform Modules",
        },
        role: {
          ar: "عقود واختبارات وأمن افتراضي",
          en: "Contracts, tests, default security",
        },
        detail: {
          ar: "شبكة وخدمة وبيانات بواجهات صغيرة واختبارات محاكاة وأمثلة تشغيل.",
          en: "Network, service, and data with small interfaces, mock tests, and runnable examples.",
        },
        examples: ["pinned versions"],
        hue: 265,
      },
      {
        id: "pipeline",
        label: {
          ar: "خط نشر (Pipeline)",
          en: "Pipeline",
        },
        role: {
          ar: "بوابات وخطة منشورة وترقية",
          en: "Gates, published plan, promotion",
        },
        detail: {
          ar: "تغيير يراجع كأثر تشغيلي ويمر بيئات بموافقات وهوية مؤقتة محدودة.",
          en: "Change reviewed as operational effect, passing environments with approvals and limited temporary identity.",
        },
        examples: ["OIDC", "policy"],
        hue: 230,
      },
      {
        id: "operate",
        label: {
          ar: "تشغيل محروس (Guarded Operations)",
          en: "Guarded Operations",
        },
        role: {
          ar: "انحراف ودفاتر واستئناف",
          en: "Drift, runbooks, resume",
        },
        detail: {
          ar: "رادار ليلي ودفاتر مجربة ومراجعة بلا لوم تحرس منصة حية وتتعلم.",
          en: "Nightly radar, tested runbooks, and blameless review guard the live platform and learn.",
        },
        examples: ["drift watch"],
        hue: 200,
      },
      {
        id: "rubric",
        label: {
          ar: "روبرك بأدلة (Evidence Rubric)",
          en: "Evidence Rubric",
        },
        role: {
          ar: "100 نقطة تفحص لا تدعى",
          en: "100 points inspected, not claimed",
        },
        detail: {
          ar: "معمارية ووحدات وأمن وخط وتشغيل وتوثيق بأدلة قابلة لفحص خارجي.",
          en: "Architecture, modules, security, pipeline, operations, and documentation with externally inspectable evidence.",
        },
        examples: ["100 points"],
        hue: 170,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مخطط قبل كود",
          en: "1 · Blueprint before code",
        },
        body: {
          ar: "حدود حالات وحسابات وعقود مبررة قبل بناء.",
          en: "State, account, and contract boundaries justified before building.",
        },
        nodeIndex: 0,
        payload: "blueprint",
      },
      {
        title: {
          ar: "2 · وحدات مختبرة",
          en: "2 · Tested modules",
        },
        body: {
          ar: "عقود واختبارات محاكاة وأمن افتراضي بلا أسرار كود.",
          en: "Contracts, mock tests, and default security with no code secrets.",
        },
        nodeIndex: 1,
        payload: "modules ✓",
      },
      {
        title: {
          ar: "3 · خط وترقية",
          en: "3 · Pipeline and promotion",
        },
        body: {
          ar: "خطة منشورة وموافقات وهوية مؤقتة عبر بيئات.",
          en: "Published plan, approvals, and temporary identity across environments.",
        },
        nodeIndex: 2,
        payload: "promote",
      },
      {
        title: {
          ar: "4 · تشغيل يتعلم",
          en: "4 · Operations that learn",
        },
        body: {
          ar: "انحراف ودفاتر مجربة ومراجعة نظام بلا لوم.",
          en: "Drift, tested runbooks, and blameless system review.",
        },
        nodeIndex: 3,
        payload: "operate",
      },
      {
        title: {
          ar: "5 · تقييم بأدلة",
          en: "5 · Evidence assessment",
        },
        body: {
          ar: "روبرك 100 يفحص أدلة منظومة تغيير آمن كاملة.",
          en: "A 100-point rubric inspects evidence of a complete safe change system.",
        },
        nodeIndex: 4,
        payload: "100 ✓",
      },
    ],
  },
};
