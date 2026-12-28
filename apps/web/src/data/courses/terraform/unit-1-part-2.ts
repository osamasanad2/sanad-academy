import type { CourseLesson } from "@/data/course-types";

export const terraformUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "variables-outputs-locals",
    titleAr:
      "المتغيرات والمخرجات والمحليات: واجهة مشروعك (Variables, outputs, and locals)",
    titleEn: "Variables, outputs, and locals: your project's interface",
    summaryAr:
      "تصميم واجهة نظيفة لأي مشروع أو وحدة: متغيرات (Variables) بأنواع وقيم افتراضية وقواعد تحقق (Validation) وحساسية (Sensitive)، وملفات tfvars وأسبقية القيم، ومخرجات (Outputs) معلنة، وقيم محلية (Locals) للحسابات الداخلية والتسمية والوسوم الموحدة.",
    summaryEn:
      "Designing a clean interface for any project or module: variables with types, defaults, validation rules, and sensitivity; tfvars files and value precedence; declared outputs; and locals for internal computation, naming, and unified tags.",
    duration: "60 دقيقة",
    source:
      "https://developer.hashicorp.com/terraform/language/values/variables",
    prerequisitesAr: [
      "فهم كتل HCL وأنواعها الأساسية والبيانات الوصفية.",
      "مشروع محلي يعمل بالحلقة الكاملة.",
      "فكرة عامة عن أنواع البيانات في أي لغة برمجة.",
    ],
    prerequisitesEn: [
      "HCL blocks, core types, and meta-arguments understood.",
      "A local project running the full loop.",
      "A general idea of data types from any programming language.",
    ],
    objectivesAr: [
      "تعريف متغيرات بأنواع دقيقة ووصف وقيم افتراضية آمنة.",
      "كتابة قواعد تحقق ترفض القيم الخاطئة قبل أي خطة.",
      "شرح أسبقية مصادر القيم من البيئة إلى سطر الأوامر.",
      "استخدام locals للتسمية والوسوم والحسابات المشتركة.",
      "إعلان مخرجات مفيدة وحماية الحساسة منها.",
    ],
    objectivesEn: [
      "Define variables with precise types, descriptions, and safe defaults.",
      "Write validation rules rejecting wrong values before any plan.",
      "Explain value-source precedence from environment to command line.",
      "Use locals for naming, tags, and shared computation.",
      "Declare useful outputs and protect sensitive ones.",
    ],
    explanationAr: [
      "المتغيرات (Variables) هي واجهة مشروعك للعالم: ما يستطيع المستدعي ضبطه دون تحرير الكود الداخلي. متغير جيد له نوع دقيق ووصف يشرح معناه وقيوده، وقيمة افتراضية آمنة إن وجدت، أو بلا افتراضي فيصبح مطلوبًا صراحة. الأنواع من البسيط string وnumber وbool إلى المركب list وmap وset وobject وtuple، والنوع الدقيق يمسك الأخطاء مبكرًا: تمرير نص مكان عدد يفشل عند التحقق لا عند منتصف تطبيق إنتاج.",
      "قواعد التحقق (Validation) داخل المتغير ترفض القيم غير المقبولة برسالة واضحة قبل أي اتصال بالسحابة: بيئة من قائمة مسموحة، نطاق شبكة بصيغة CIDR صحيحة، حجم خادم من أحجام معتمدة. هذا هو الفرق بين خطأ يكتشفه مهندس في طلب سحب وخطأ يكتشفه عميل في الإنتاج. أضف sensitive = true للقيم السرية فتُخفى من مخرجات الخطة والتطبيق، مع تذكّر أنها ما تزال في الحالة نصًا واضحًا لمن يملك الوصول إليها.",
      "قيم المتغيرات تأتي من مصادر متعددة بأسبقية محددة من الأضعف إلى الأقوى: القيمة الافتراضية، ثم متغيرات البيئة TF_VAR_، ثم terraform.tfvars، ثم ملفات *.auto.tfvars أبجديًا، ثم -var و-var-file في سطر الأوامر. معرفة الأسبقية تشخّص لغز «غيّرت القيمة ولم تتغير الخطة» الشهير: غالبًا مصدر أقوى يطغى على ما حررته. ملفات tfvars لكل بيئة (prod.tfvars وstaging.tfvars) نمط شائع مع إبقاء الأسرار خارجها تمامًا.",
      "القيم المحلية (Locals) حسابات داخلية لا يضبطها المستدعي: اسم مركب من البيئة والمشروع، وسوم مشتركة تدمج في كل مورد، قائمة منافذ محسوبة. والمخرجات (Outputs) ما يعلنه المشروع للخارج: عناوين ومعرفات تحتاجها أنظمة أخرى أو مهندسون، مع وصف وحساسية عند الحاجة. قاعدة التصميم: متغيرات قليلة مدروسة، ومحليات للحساب، ومخرجات قليلة مفيدة؛ واجهة واسعة بلا ضابط دين مستقبلي.",
    ],
    explanationEn: [
      "Variables are your project's interface to the world: what a caller may tune without editing internals. A good variable has a precise type, a description explaining meaning and constraints, and a safe default if any — or no default, making it explicitly required. Types range from simple string, number, bool to compound list, map, set, object, tuple, and precise types catch errors early: passing text where a number belongs fails at validation, not mid-production-apply.",
      "Validation rules inside a variable reject unacceptable values with a clear message before any cloud contact: environment from an allowlist, a network range in valid CIDR form, a server size from approved sizes. That is the difference between an error an engineer finds in a pull request and one a customer finds in production. Add sensitive = true for secret values so they are hidden from plan and apply output, remembering they still sit in state as plain text for whoever can access it.",
      "Variable values come from several sources with defined precedence, weakest to strongest: the default, TF_VAR_ environment variables, terraform.tfvars, *.auto.tfvars files alphabetically, then -var and -var-file on the command line. Knowing precedence diagnoses the famous changed-the-value-but-plan-did-not mystery: usually a stronger source overrides what you edited. Per-environment tfvars files (prod.tfvars, staging.tfvars) are a common pattern, with secrets kept entirely out of them.",
      "Locals are internal computations the caller does not tune: a name composed from environment and project, shared tags merged into every resource, a computed port list. Outputs are what the project publishes outward: addresses and IDs other systems or engineers need, with description and sensitivity where required. The design rule: few deliberate variables, locals for computation, few useful outputs; a wide uncontrolled interface is future debt.",
    ],
    sections: [
      {
        title: {
          ar: "متغيرات بأنواع وتحقق وحساسية (Variables with types, validation, and sensitivity)",
          en: "Variables with types, validation, and sensitivity",
        },
        paragraphs: {
          ar: [
            "صمم كل متغير كعقد: نوع يمنع الفئات الخاطئة، وصف يشرح القيد، تحقق يرفض القيم الخطرة، وافتراضي آمن أو طلب صريح. لاحظ في المثال أن environment بلا افتراضي فيُطلب دائمًا، وأن instance_type مقيد بقائمة معتمدة تمنع أحجامًا مكلفة بالخطأ، وأن كلمة المرور حساسة ومطلوبة وتأتي من مدير أسرار لا من ملف ملتزم.",
            "أنواع الكائنات (Object) تجمع إعدادات مترابطة في متغير واحد موثق: إعدادات قاعدة بيانات بحقولها بدل خمسة متغيرات متناثرة. مع optional وحقول افتراضية داخل النوع تصبح الواجهة مرنة دون فوضى. كلما كبرت الواجهة اسأل: هل هذا ضبط حقيقي يحتاجه مستدعٍ، أم تفصيل داخلي مكانه locals؟",
          ],
          en: [
            "Design each variable as a contract: a type preventing wrong categories, a description explaining the constraint, validation rejecting dangerous values, and a safe default or explicit requirement. Notice environment has no default so it is always required, instance_type is restricted to an approved list preventing costly sizes by mistake, and the password is sensitive, required, and sourced from a secrets manager, never a committed file.",
            "Object types group related settings into one documented variable: database settings with their fields instead of five scattered variables. With optional fields and in-type defaults the interface stays flexible without chaos. As the interface grows ask: is this real tuning a caller needs, or an internal detail belonging in locals?",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'variable "environment" {\n  type        = string\n  description = "Deployment environment name."\n  validation {\n    condition     = contains(["dev", "staging", "prod"], var.environment)\n    error_message = "environment must be dev, staging, or prod."\n  }\n}\n\nvariable "instance_type" {\n  type    = string\n  default = "t3.micro"\n  validation {\n    condition     = contains(["t3.micro", "t3.small", "t3.medium"], var.instance_type)\n    error_message = "Only approved small sizes are allowed in this project."\n  }\n}\n\nvariable "db_password" {\n  type      = string\n  sensitive = true   # hidden in CLI output; still present in state\n}',
          explanation: {
            ar: "عقود متغيرات: نوع ووصف وتحقق وحساسية وافتراضي آمن.",
            en: "Variable contracts: type, description, validation, sensitivity, safe default.",
          },
          expectedOutput: "Error: environment must be dev, staging, or prod.",
        },
        table: {
          title: {
            ar: "جدول إرشاد: متغير أم محلي أم ثابت؟ (Decision guide: variable, local, or constant?)",
            en: "Decision guide: variable, local, or constant?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "مثال"],
            en: ["Case", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "يختلف بين البيئات أو المستدعين",
                "variable",
                "اسم البيئة، حجم الخادم",
              ],
              cellsEn: [
                "Differs across environments or callers",
                "variable",
                "Environment name, server size",
              ],
            },
            {
              cellsAr: ["يُحسب من قيم أخرى", "locals", "اسم مركب، وسوم مدمجة"],
              cellsEn: [
                "Computed from other values",
                "locals",
                "Composed name, merged tags",
              ],
            },
            {
              cellsAr: [
                "ثابت لا يتغير أبدًا",
                "قيمة مباشرة في الكود",
                "منفذ HTTPS ‏443",
              ],
              cellsEn: [
                "Constant that never changes",
                "Literal in code",
                "HTTPS port 443",
              ],
            },
            {
              cellsAr: [
                "سر يأتي من الخارج",
                "variable حساس من مدير أسرار",
                "كلمة مرور قاعدة بيانات",
              ],
              cellsEn: [
                "Secret from outside",
                "Sensitive variable from a secrets manager",
                "Database password",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: حساس لا يعني مشفرًا في الحالة (Security: sensitive does not mean encrypted in state)",
            en: "Security: sensitive does not mean encrypted in state",
          },
          body: {
            ar: "sensitive يخفي القيمة من الشاشة والسجلات فقط؛ الحالة تحفظها نصًا واضحًا، فاحمِ الحالة نفسها كسر.",
            en: "Sensitive only hides the value from screen and logs; state stores it in plain text, so protect state itself as a secret.",
          },
        },
      },
      {
        title: {
          ar: "أسبقية القيم وملفات البيئات (Value precedence and environment files)",
          en: "Value precedence and environment files",
        },
        paragraphs: {
          ar: [
            "عندما تتعارض المصادر يفوز الأقوى: سطر الأوامر فوق auto.tfvars فوق terraform.tfvars فوق البيئة فوق الافتراضي. عمليًا: قيم مشتركة آمنة في terraform.tfvars ملتزم، وفروق بيئات في ملفات منفصلة تمرر بـ-var-file عند الحاجة، وأسرار عبر TF_VAR_ من مدير أسرار في CI لا من ملفات أبدًا. وثّق في README المشروع من أين تأتي كل قيمة.",
            "خطأ تشخيصي شهير: تحرر terraform.tfvars ولا تتغير الخطة لأن ملفًا auto.tfvars أو متغير بيئة في جلستك يطغى. الحل المنهجي: terraform console واكتب var.name لترى القيمة الفعلية، ثم تتبع المصادر بالأسبقية. معرفة السلسلة تحوّل لغزًا محبطًا إلى فحص دقيقتين.",
          ],
          en: [
            "When sources conflict the strongest wins: command line over auto.tfvars over terraform.tfvars over environment over default. In practice: safe shared values in a committed terraform.tfvars, environment differences in separate files passed with -var-file when needed, and secrets via TF_VAR_ from a secrets manager in CI, never files. Document in the project README where each value comes from.",
            "A famous diagnostic trap: you edit terraform.tfvars and the plan does not change because an auto.tfvars file or a session environment variable overrides it. The methodical fix: terraform console, type var.name to see the effective value, then trace sources by precedence. Knowing the chain turns a frustrating mystery into a two-minute check.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Weakest -> strongest\n# 1 default in variable block\n# 2 TF_VAR_environment=staging        (environment)\n# 3 terraform.tfvars                  (committed, safe values only)\n# 4 prod.auto.tfvars                  (alphabetical order)\n# 5 terraform plan -var-file=prod.tfvars -var=\"instance_type=t3.small\"\nterraform console <<< 'var.environment'   # effective value right now",
          explanation: {
            ar: "سلسلة الأسبقية كاملة وطريقة فحص القيمة الفعلية.",
            en: "The full precedence chain and how to check the effective value.",
          },
          expectedOutput: '"staging"',
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أسرار في tfvars ملتزم (Warning: secrets in committed tfvars)",
            en: "Warning: secrets in committed tfvars",
          },
          body: {
            ar: "أي سر دخل Git يبقى في تاريخه حتى بعد حذفه؛ الأسرار من مدير أسرار أو بيئة CI فقط، وتدوير فوري عند التسرب.",
            en: "Any secret entering Git stays in its history even after deletion; secrets come from a secrets manager or CI environment only, with immediate rotation on leak.",
          },
        },
      },
      {
        title: {
          ar: "المحليات والمخرجات: تسمية ووسوم موحدة (Locals and outputs: unified naming and tags)",
          en: "Locals and outputs: unified naming and tags",
        },
        paragraphs: {
          ar: [
            "أكبر مصدر فوضى تشغيلية أسماء ووسوم غير متسقة: لا تعرف مالك مورد ولا بيئته ولا كلفته. locals واحد يعرّف بادئة الاسم والوسوم المشتركة، وكل مورد يدمجها مع وسومه الخاصة بـmerge. النتيجة بحث وفرز وتقارير كلفة موثوقة، وتغيير سياسة الوسوم في مكان واحد يسري على المشروع كله بخطة واحدة مراجعة.",
            "المخرجات واجهة للخارج لا سلة قيم: أعلن ما تحتاجه أنظمة أو فرق أخرى فعلًا مع وصف واضح، واجعل الحساسة منها sensitive. مخرجات الوحدات تصبح مدخلات وحدات أخرى في التركيب، فصممها كعقد مستقر؛ تغيير اسم مخرج كسرٌ لمستهلكيه كتغيير واجهة برمجية عامة.",
          ],
          en: [
            "The biggest source of operational chaos is inconsistent names and tags: you cannot tell a resource's owner, environment, or cost. One locals block defines the name prefix and shared tags, and every resource merges them with its own tags via merge. The result is trustworthy search, filtering, and cost reporting, and a tagging-policy change in one place applies project-wide in one reviewed plan.",
            "Outputs are an outward interface, not a value basket: publish what other systems or teams truly need with clear descriptions, marking sensitive ones sensitive. Module outputs become other modules' inputs in composition, so design them as a stable contract; renaming an output breaks consumers like changing a public API.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'locals {\n  name_prefix = "sanad-${var.environment}"\n  common_tags = {\n    Project     = "sanad"\n    Environment = var.environment\n    ManagedBy   = "terraform"\n    Owner       = "platform-team"\n  }\n}\n\nresource "aws_vpc" "main" {\n  cidr_block = "10.0.0.0/16"\n  tags = merge(local.common_tags, { Name = "${local.name_prefix}-vpc" })\n}\n\noutput "vpc_id" {\n  description = "ID of the main VPC for downstream modules."\n  value       = aws_vpc.main.id\n}',
          explanation: {
            ar: "تسمية ووسوم من مصدر واحد ومخرج موثق كعقد.",
            en: "Naming and tags from one source and a documented output contract.",
          },
          expectedOutput: 'vpc_id = "vpc-0123456789abcdef0"',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وسوم إلزامية من اليوم الأول (Tip: mandatory tags from day one)",
            en: "Tip: mandatory tags from day one",
          },
          body: {
            ar: "بيئة ومالك ومشروع وإدارة على كل مورد؛ إضافتها لاحقًا على مئات الموارد مشروع بحد ذاته.",
            en: "Environment, owner, project, and management on every resource; adding them later across hundreds of resources is a project of its own.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: متغير لكل شيء (Mistake: a variable for everything)",
          en: "Mistake: a variable for everything",
        },
        body: {
          ar: "واجهة بخمسين متغيرًا لا يستخدم معظمها أحد دين صيانة واختبار؛ ما لا يختلف فعلًا مكانه locals أو ثابت.",
          en: "A fifty-variable interface nobody mostly uses is maintenance and testing debt; what never truly varies belongs in locals or as a constant.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراضي خطير صامت (Mistake: a silently dangerous default)",
          en: "Mistake: a silently dangerous default",
        },
        body: {
          ar: "افتراضي يفتح منفذًا للعالم أو حجم مكلف ينتشر بصمت؛ الافتراضي الآمن أو الطلب الصريح دائمًا.",
          en: "A default opening a port to the world or an expensive size spreads silently; always a safe default or explicit requirement.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: نوع any هربًا من التفكير (Mistake: type any to avoid thinking)",
          en: "Mistake: type any to avoid thinking",
        },
        body: {
          ar: "any يلغي فحص الأنواع فيمر الخطأ إلى منتصف التطبيق؛ النوع الدقيق توثيق وفحص معًا.",
          en: "Any disables type checking so errors pass to mid-apply; a precise type is documentation and checking together.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عقد متغير شبكة (Exercise: a network variable contract)",
          en: "Exercise: a network variable contract",
        },
        prompt: {
          ar: "عرّف متغير نطاق شبكة CIDR بتحقق صيغة ونطاق خاص، ومتغير قائمة مناطق فرعية، ومخرجًا يعرض النطاق الفعلي.",
          en: "Define a CIDR network variable with format and private-range validation, a subnet list variable, and an output showing the effective range.",
        },
        requirements: {
          ar: [
            "تحقق يرفض صيغة خاطئة ونطاقًا عامًا.",
            "وصف واضح لكل متغير ومخرج.",
          ],
          en: [
            "Validation rejecting bad format and public ranges.",
            "Clear description for each variable and output.",
          ],
        },
        hint: {
          ar: "دالة can مع cidrhost تتحقق من صيغة CIDR بأناقة.",
          en: "can with cidrhost elegantly validates CIDR format.",
        },
        solution: {
          language: "hcl",
          code: 'variable "vpc_cidr" {\n  type        = string\n  description = "Private CIDR range for the VPC, e.g. 10.0.0.0/16."\n  default     = "10.0.0.0/16"\n  validation {\n    condition     = can(cidrhost(var.vpc_cidr, 0)) && startswith(var.vpc_cidr, "10.")\n    error_message = "vpc_cidr must be a valid private 10.x CIDR range."\n  }\n}\nvariable "azs" {\n  type    = list(string)\n  default = ["eu-west-1a", "eu-west-1b"]\n}\noutput "vpc_cidr" { value = var.vpc_cidr }',
          explanation: {
            ar: "عقد شبكة يرفض الخطأ قبل أي خطة سحابية.",
            en: "A network contract rejecting errors before any cloud plan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تشخيص أسبقية (Exercise: precedence diagnosis)",
          en: "Exercise: precedence diagnosis",
        },
        prompt: {
          ar: "قيمة بيئة في tfvars تقول dev لكن الخطة تتصرف كـstaging. اكتب خطوات تشخيص منهجية حتى المصدر الطاغي.",
          en: "A tfvars environment value says dev but the plan behaves as staging. Write methodical diagnosis steps to the overriding source.",
        },
        requirements: {
          ar: [
            "فحص القيمة الفعلية أولًا.",
            "تتبع المصادر من الأقوى إلى الأضعف.",
          ],
          en: [
            "Check the effective value first.",
            "Trace sources from strongest to weakest.",
          ],
        },
        hint: {
          ar: "ابدأ من الكونسول لا من التخمين.",
          en: "Start from console, not guessing.",
        },
        solution: {
          language: "bash",
          code: "terraform console <<< 'var.environment'   # effective value: \"staging\"\nenv | grep TF_VAR_                        # TF_VAR_environment=staging  <- culprit\nls *.auto.tfvars                          # check auto-loaded files too\nunset TF_VAR_environment                  # remove the override\nterraform plan                            # now dev as tfvars says",
          explanation: {
            ar: "تشخيص بالأدلة: قيمة فعلية ثم مصادر بالأسبقية.",
            en: "Evidence-based diagnosis: effective value, then sources by precedence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المتغير عقد: نوع ووصف وتحقق وافتراضي آمن.",
      "التحقق يرفض الخطأ قبل السحابة لا داخلها.",
      "حساس يخفي من الشاشة لا من الحالة.",
      "الأسبقية: افتراضي فبيئة فملفات فسطر أوامر.",
      "محليات للتسمية والوسوم ومخرجات كعقود مستقرة.",
    ],
    takeawaysEn: [
      "A variable is a contract: type, description, validation, safe default.",
      "Validation rejects errors before the cloud, not inside it.",
      "Sensitive hides from screen, not from state.",
      "Precedence: default, environment, files, command line.",
      "Locals for naming and tags; outputs as stable contracts.",
    ],
    glossary: [
      {
        term: "متغير (Variable)",
        definition: {
          ar: "متغير: مدخل قابل للضبط من المستدعي.",
          en: "A caller-tunable input.",
        },
      },
      {
        term: "تحقق (Validation)",
        definition: {
          ar: "تحقق: قاعدة ترفض قيمًا غير مقبولة مبكرًا.",
          en: "A rule rejecting unacceptable values early.",
        },
      },
      {
        term: "حساس (Sensitive)",
        definition: {
          ar: "حساس: قيمة مخفية من مخرجات الأداة.",
          en: "A value hidden from tool output.",
        },
      },
      {
        term: "محليات (Locals)",
        definition: {
          ar: "محليات: قيم محسوبة داخليًا لا تُضبط خارجيًا.",
          en: "Internally computed values, not externally tuned.",
        },
      },
      {
        term: "أسبقية (Precedence)",
        definition: {
          ar: "أسبقية: ترتيب فوز مصادر القيم عند التعارض.",
          en: "Order in which value sources win on conflict.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform demo: variables, locals, outputs\nvariable "environment" {\n  type = string\n  validation {\n    condition     = contains(["dev", "staging", "prod"], var.environment)\n    error_message = "environment must be dev, staging, or prod."\n  }\n}\nlocals { name = "sanad-${var.environment}" }\noutput "name" { value = local.name }',
    quiz: [
      {
        questionAr:
          "متغير بيئة قبل قيمة production فأنشأ موارد بوسم خاطئ. ما الحماية الناقصة؟",
        questionEn:
          "An environment variable accepted production and created wrongly tagged resources. Missing protection?",
        optionsAr: [
          "قيمة افتراضية أكبر",
          "مخرج إضافي",
          "تنسيق fmt",
          "قاعدة تحقق تقيد القيم بقائمة مسموحة",
        ],
        optionsEn: [
          "A bigger default",
          "An extra output",
          "fmt formatting",
          "A validation rule restricting values to an allowlist",
        ],
        answer: 3,
        explanationAr: "التحقق يرفض القيمة غير المعتمدة قبل أي خطة.",
        explanationEn:
          "Validation rejects the unapproved value before any plan.",
      },
      {
        questionAr:
          "كلمة مرور sensitive ظهرت في ملف الحالة نصًا واضحًا. التفسير الصحيح؟",
        questionEn:
          "A sensitive password appeared in plain text in state. Correct interpretation?",
        optionsAr: [
          "طبيعي ومتوقع؛ sensitive يخفي من المخرجات فقط والحالة يجب حمايتها كسر",
          "عطل في Terraform يجب تجاهله",
          "يعني أن sensitive لا يعمل إطلاقًا",
          "يجب حذف الحالة فورًا",
        ],
        optionsEn: [
          "Normal and expected; sensitive only hides from output and state must be protected as a secret",
          "A Terraform bug to ignore",
          "Sensitive does not work at all",
          "Delete state immediately",
        ],
        answer: 0,
        explanationAr:
          "الحالة ذاكرة كاملة بطبيعتها؛ الحماية بتشفيرها وتقييد الوصول إليها.",
        explanationEn:
          "State is complete memory by nature; protection is encrypting it and restricting access.",
      },
      {
        questionAr: "حررت terraform.tfvars ولم تتغير الخطة. أول فحص منهجي؟",
        questionEn:
          "You edited terraform.tfvars and the plan did not change. First methodical check?",
        optionsAr: [
          "حذف مجلد .terraform",
          "القيمة الفعلية في الكونسول ثم مصادر أقوى كالبيئة وauto.tfvars",
          "إعادة تثبيت المزود",
          "تغيير اسم المتغير",
        ],
        optionsEn: [
          "Delete the .terraform directory",
          "The effective value in console, then stronger sources like environment and auto.tfvars",
          "Reinstall the provider",
          "Rename the variable",
        ],
        answer: 1,
        explanationAr:
          "الأسبقية تعني مصدرًا أقوى يطغى؛ القيمة الفعلية تكشف الحقيقة.",
        explanationEn:
          "Precedence means a stronger source overrides; the effective value reveals truth.",
      },
      {
        questionAr:
          "قيمة اسم مركب من البيئة والمشروع تستخدم في عشرين موردًا. مكانها؟",
        questionEn:
          "A name composed from environment and project used in twenty resources. Its home?",
        optionsAr: [
          "متغير يضبطه كل مستدعٍ يدويًا",
          "نسخ النص في كل مورد",
          "locals واحد يعاد استخدامه باتساق",
          "مخرج فقط",
        ],
        optionsEn: [
          "A variable each caller sets manually",
          "Copy the text into every resource",
          "One locals value reused consistently",
          "An output only",
        ],
        answer: 2,
        explanationAr: "الحساب الداخلي المشترك مكانه locals لا واجهة المستدعي.",
        explanationEn:
          "Shared internal computation belongs in locals, not the caller interface.",
      },
    ],
  },
  {
    slug: "expressions-functions",
    titleAr:
      "التعبيرات والدوال: حسابات HCL بلا فوضى (Expressions and functions)",
    titleEn: "Expressions and functions: HCL computation without chaos",
    summaryAr:
      "مراجع (References) تربط الموارد، وقوالب نصية، وشروط ثلاثية، وتعبيرات for لبناء القوائم والخرائط، وتعبير النجمة (Splat)، ودوال أساسية للنصوص والمجموعات والشبكات والترميز، مع قاعدة ذهبية: تعبير مقروء في locals خير من عبقرية مضغوطة في سطر.",
    summaryEn:
      "References linking resources, string templates, ternary conditionals, for expressions building lists and maps, splat expressions, and core functions for strings, collections, networks, and encoding — with a golden rule: a readable expression in locals beats compressed genius in one line.",
    duration: "60 دقيقة",
    source: "https://developer.hashicorp.com/terraform/language/expressions",
    prerequisitesAr: [
      "متغيرات ومحليات ومخرجات بأنواعها وتحققها.",
      "استخدام الكونسول لتقييم تعبيرات بسيطة.",
      "فهم القوائم والخرائط كقيم HCL أساسية.",
    ],
    prerequisitesEn: [
      "Variables, locals, and outputs with types and validation.",
      "Console use for evaluating simple expressions.",
      "Lists and maps as core HCL values.",
    ],
    objectivesAr: [
      "ربط الموارد بمراجع تصنع اعتماديات ضمنية صحيحة.",
      "بناء نصوص بقوالب وتوجيهات شرطية وتكرارية.",
      "تحويل المجموعات بتعبيرات for مع تصفية وتجميع.",
      "استخدام دوال النصوص والمجموعات والشبكات بثقة.",
      "الحكم على تعبير: مقروء وقابل للاختبار أم مضغوط هش.",
    ],
    objectivesEn: [
      "Link resources with references creating correct implicit dependencies.",
      "Build strings with templates and conditional and loop directives.",
      "Transform collections with for expressions, filtering, and grouping.",
      "Use string, collection, and network functions confidently.",
      "Judge an expression: readable and testable, or compressed and fragile.",
    ],
    explanationAr: [
      "المرجع (Reference) هو غراء Terraform: كتابة aws_vpc.main.id داخل مورد آخر تعني قيمة واعتمادًا معًا، فيعرف الرسم البياني أن الشبكة قبل ما يستخدمها، ويعرف أن تغيير معرفها يمس مستهلكيها. المراجع تشمل متغيرات var. ومحليات local. ومخرجات وحدات module. وخصائص موارد ومصادر بيانات. كل مرجع صحيح يغني عن depends_on ويجعل الخطة أذكى وأسرع بالتوازي الآمن.",
      "القوالب النصية تدمج قيمًا داخل نصوص بـ${}، وتوجيهات %{ if } و%{ for } لبناء نصوص شرطية ومتكررة كملفات إعداد وبيانات مستخدم (User Data). دالة templatefile تقرأ قالبًا من ملف منفصل فيبقى النص الطويل خارج HCL مقروءًا ومختبَرًا. احذر حقن قيم غير موثوقة في سكربتات إقلاع؛ القالب قوة تنفيذية كاملة على الخادم.",
      "تعبير for يحوّل مجموعة إلى أخرى: قائمة أسماء من خريطة خوادم، خريطة منافذ مصفاة بشرط، تجميع بمفتاح. صيغته [for x in xs : expr if cond] للقوائم و{for k, v in m : k => v} للخرائط. وتعبير النجمة (Splat) مثل aws_instance.web[*].id يجمع خاصية من كل النسخ باختصار. هذه الأدوات تلغي نسخ الكتل يدويًا وتجعل الإعداد يقاد بالبيانات.",
      "مكتبة الدوال واسعة: نصوص upper وlower وformat وreplace وsplit وjoin، ومجموعات merge وlookup وtry وcan وlength وconcat وflatten وdistinct، وشبكات cidrsubnet وcidrhost لحساب نطاقات فرعية بلا أخطاء يدوية، وترميز jsonencode وyamlencode لبناء سياسات وإعدادات صحيحة البنية. دالتا try وcan درعك عند قيم قد تغيب. القاعدة الذهبية: تعبير يحتاج تعليقًا ليفهم مكانه locals باسم واضح وخطوات مسماة.",
    ],
    explanationEn: [
      "A reference is Terraform's glue: writing aws_vpc.main.id inside another resource means a value and a dependency together, so the graph knows the network comes before its consumers, and knows changing its ID touches them. References cover var. variables, local. locals, module. outputs, resource attributes, and data sources. Every correct reference replaces depends_on and makes plans smarter and safely parallel.",
      "String templates embed values with ${}, and %{ if } and %{ for } directives build conditional and repeated text such as config files and user data. templatefile reads a template from a separate file so long text stays outside HCL, readable and testable. Beware injecting untrusted values into boot scripts; a template is full execution power on the server.",
      "The for expression transforms one collection into another: a name list from a server map, a filtered port map, grouping by key. Its forms are [for x in xs : expr if cond] for lists and {for k, v in m : k => v} for maps. The splat expression, like aws_instance.web[*].id, collects an attribute from all instances concisely. These tools eliminate hand-copied blocks and make configuration data-driven.",
      "The function library is wide: strings upper, lower, format, replace, split, join; collections merge, lookup, try, can, length, concat, flatten, distinct; networks cidrsubnet and cidrhost computing subnets without manual errors; encoding jsonencode and yamlencode building structurally correct policies and configs. try and can are your shield for possibly-absent values. The golden rule: an expression needing a comment to understand belongs in locals with a clear name and named steps.",
    ],
    sections: [
      {
        title: {
          ar: "مراجع تصنع الترتيب والتوازي (References create order and parallelism)",
          en: "References create order and parallelism",
        },
        paragraphs: {
          ar: [
            "عندما يشير خادم إلى شبكة فرعية ومجموعة أمان بمراجع، يبني Terraform رسمًا بيانيًا: الشبكة أولًا، ثم الفرعية والأمان بالتوازي، ثم الخادم. لا خطوات مكتوبة ولا انتظار مصطنع؛ الترتيب نتيجة منطقية للبيانات. هذا الرسم هو سر سرعة التطبيق وأمانه معًا، وكل مرجع تحذفه وتستبدله بقيمة منسوخة يدويًا تكسر فيه حلقة ذكاء.",
            "القيم المنسوخة يدويًا كمعرف شبكة مكتوب نصًا تعمل اليوم وتنكسر صامتة عند إعادة إنشاء الشبكة بمعرف جديد. المرجع يتتبع التغيير ويعرض أثره في الخطة على كل مستهلك. قاعدة عملية: أي قيمة أنتجها مورد آخر تُستهلك بمرجع لا بنسخ، إلا حدودًا خارجية مقصودة عبر متغيرات موثقة.",
          ],
          en: [
            "When a server references a subnet and a security group, Terraform builds a graph: network first, then subnet and security in parallel, then the server. No written steps, no artificial waiting; order is a logical result of data. This graph is the secret of apply speed and safety together, and every reference you delete and replace with a hand-copied value breaks a link of intelligence.",
            "Hand-copied values like a network ID written as text work today and break silently when the network is recreated with a new ID. A reference tracks the change and shows its effect on every consumer in the plan. Practical rule: any value produced by another resource is consumed by reference, not copying, except deliberate external boundaries through documented variables.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'resource "aws_vpc" "main" {\n  cidr_block = "10.0.0.0/16"\n}\n\nresource "aws_subnet" "app" {\n  vpc_id     = aws_vpc.main.id            # reference = value + dependency\n  cidr_block = cidrsubnet(aws_vpc.main.cidr_block, 8, 1)  # 10.0.1.0/24\n}\n\nresource "aws_instance" "web" {\n  subnet_id     = aws_subnet.app.id       # graph: vpc -> subnet -> instance\n  instance_type = var.instance_type\n  tags = merge(local.common_tags, { Name = "${local.name_prefix}-web" })\n}',
          explanation: {
            ar: "مراجع متسلسلة تبني رسم اعتماديات وحساب نطاق فرعي آليًا.",
            en: "Chained references building a dependency graph and automatic subnet calculation.",
          },
          expectedOutput: "Plan: 3 to add, 0 to change, 0 to destroy.",
        },
        table: {
          title: {
            ar: "جدول إرشاد: أي أداة تعبير لمهمتك؟ (Decision guide: which expression tool for your task?)",
            en: "Decision guide: which expression tool for your task?",
          },
          headers: {
            ar: ["المهمة", "الأداة", "مثال"],
            en: ["Task", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: ["قيمة من مورد آخر", "مرجع مباشر", "aws_vpc.main.id"],
              cellsEn: [
                "Value from another resource",
                "Direct reference",
                "aws_vpc.main.id",
              ],
            },
            {
              cellsAr: [
                "اختيار بين قيمتين بشرط",
                "شرط ثلاثي",
                "prod ? كبير : صغير",
              ],
              cellsEn: [
                "Choose between two values",
                "Ternary conditional",
                "prod ? large : small",
              ],
            },
            {
              cellsAr: [
                "تحويل أو تصفية مجموعة",
                "تعبير for",
                "أسماء خوادم مفعلة فقط",
              ],
              cellsEn: [
                "Transform or filter a collection",
                "for expression",
                "Enabled server names only",
              ],
            },
            {
              cellsAr: [
                "خاصية من كل النسخ",
                "تعبير نجمة",
                "aws_instance.web[*].id",
              ],
              cellsEn: [
                "Attribute from all instances",
                "Splat expression",
                "aws_instance.web[*].id",
              ],
            },
            {
              cellsAr: ["قيمة قد تغيب", "try / can", "try(map[key], افتراضي)"],
              cellsEn: [
                "Possibly absent value",
                "try / can",
                "try(map[key], default)",
              ],
            },
            {
              cellsAr: [
                "نص طويل بقيم مدمجة",
                "templatefile",
                "بيانات مستخدم من قالب",
              ],
              cellsEn: [
                "Long text with embedded values",
                "templatefile",
                "User data from a template",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: cidrsubnet لا حساب يدوي (Tip: cidrsubnet, never manual math)",
            en: "Tip: cidrsubnet, never manual math",
          },
          body: {
            ar: "حساب النطاقات الفرعية يدويًا مصدر تداخلات صامتة؛ الدالة تحسب من النطاق الأب برقم شبكة واضح.",
            en: "Manual subnet math is a source of silent overlaps; the function computes from the parent range by clear network number.",
          },
        },
      },
      {
        title: {
          ar: "تعبيرات for: إعداد يقاد بالبيانات (For expressions: data-driven configuration)",
          en: "For expressions: data-driven configuration",
        },
        paragraphs: {
          ar: [
            "بدل كتابة قاعدة جدار ناري لكل منفذ يدويًا، عرّف خريطة خدمات بمنافذها وولّد القواعد بتعبير for. إضافة خدمة تصبح سطر بيانات واحدًا يراجع بسهولة، وحذفها يحذف قاعدتها تلقائيًا في الخطة. هذا هو الانتقال من نسخ الكتل إلى تصميم البيانات، وهو ما يجعل الوحدات لاحقًا قوية ومختصرة.",
            "التصفية بشرط if والتجميع بـ... بعد القيمة أدوات دقيقة: خوادم مفعلة فقط، منافذ مجمعة حسب البروتوكول. احذر الإفراط: تعبير for متداخل ثلاث طبقات داخل وسيط مورد لا يقرأه أحد؛ فككه في locals بخطوات مسماة واختبر كل خطوة في الكونسول. المقروئية ميزة أمنية لأن المراجع يرى الخطر.",
          ],
          en: [
            "Instead of hand-writing a firewall rule per port, define a service map with ports and generate rules with a for expression. Adding a service becomes one easily reviewed data line, and removing it deletes its rule automatically in the plan. This is the shift from copying blocks to designing data, what later makes modules powerful and concise.",
            "Filtering with if and grouping with ... after the value are precise tools: enabled servers only, ports grouped by protocol. Beware excess: a three-level nested for inside a resource argument is unreadable; decompose it in locals with named steps and test each in console. Readability is a security feature because the reviewer sees the danger.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'variable "services" {\n  type = map(object({ port = number, public = bool }))\n  default = {\n    https = { port = 443, public = true }\n    ssh   = { port = 22,  public = false }\n    app   = { port = 8080, public = false }\n  }\n}\n\nlocals {\n  public_ports  = [for name, s in var.services : s.port if s.public]\n  service_names = keys(var.services)\n  port_by_name  = { for name, s in var.services : name => s.port }\n}\n# local.public_ports == [443]  -- ssh and app stay private by data design',
          explanation: {
            ar: "بيانات خدمات واحدة تولّد قوائم وخرائط مصفاة بأمان.",
            en: "One service dataset generating safely filtered lists and maps.",
          },
          expectedOutput: "public_ports = [443]",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: التصفية بالبيانات تمنع فتحًا بالخطأ (Security: data filtering prevents accidental opening)",
            en: "Security: data filtering prevents accidental opening",
          },
          body: {
            ar: "عندما يقرر حقل public ما يُفتح للعالم، مراجعة البيانات وحدها تكشف سطح الهجوم كاملًا.",
            en: "When a public field decides what opens to the world, reviewing the data alone reveals the whole attack surface.",
          },
        },
      },
      {
        title: {
          ar: "دوال تحميك: try وcan وmerge وjsonencode (Protective functions: try, can, merge, jsonencode)",
          en: "Protective functions: try, can, merge, jsonencode",
        },
        paragraphs: {
          ar: [
            "دالة try تجرب تعبيرات بالترتيب وتأخذ أول ناجح، فتتعامل مع خرائط اختيارية الحقول دون انهيار الخطة. وcan تختبر إمكان تعبير كتحقق صيغة. وmerge تدمج خرائط الوسوم بأسبقية واضحة للأخير. وjsonencode تبني سياسات IAM كبيانات منظمة يتحقق منها HCL بدل نص JSON يدوي مليء بفواصل منسية وأقواس هاربة.",
            "سياسة مكتوبة ككائن HCL ثم jsonencode تُراجع كبيانات، وتُختبر، وتُعاد استخدامها بمتغيرات، بينما نص JSON ملصق يخفي الأخطاء حتى ترفضه السحابة في منتصف التطبيق. نفس المنطق مع yamlencode لملفات إعداد Kubernetes وغيرها. ابنِ البنية كبيانات ودع الترميز للدالة.",
          ],
          en: [
            "try evaluates expressions in order taking the first success, handling optional-field maps without plan collapse. can tests whether an expression is possible, like format validation. merge combines tag maps with clear last-wins precedence. jsonencode builds IAM policies as structured data HCL checks, instead of hand-written JSON text full of forgotten commas and escaped braces.",
            "A policy written as an HCL object then jsonencode is reviewed as data, tested, and reused with variables, while pasted JSON text hides errors until the cloud rejects it mid-apply. Same logic with yamlencode for Kubernetes and other configs. Build structure as data and leave encoding to the function.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'locals {\n  policy = jsonencode({\n    Version = "2012-10-17"\n    Statement = [{\n      Effect   = "Allow"\n      Action   = ["s3:GetObject"]\n      Resource = "${aws_s3_bucket.logs.arn}/*"\n    }]\n  })\n  # Optional field with a safe fallback:\n  retention = try(var.settings.retention_days, 30)\n}',
          explanation: {
            ar: "سياسة كبيانات منظمة وقيمة اختيارية ببديل آمن.",
            en: "A policy as structured data and an optional value with safe fallback.",
          },
          expectedOutput: "retention = 30",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: try يخفي الأخطاء الحقيقية (Warning: try hides real errors)",
            en: "Warning: try hides real errors",
          },
          body: {
            ar: "بديل صامت لكل شيء يحوّل خطأ إعداد إلى سلوك غامض؛ استخدم try لحقول اختيارية مقصودة فقط.",
            en: "A silent fallback for everything turns a configuration error into mysterious behaviour; use try only for deliberately optional fields.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ معرفات يدويًا بدل المراجع (Mistake: hand-copying IDs instead of references)",
          en: "Mistake: hand-copying IDs instead of references",
        },
        body: {
          ar: "المعرف المنسوخ ينكسر صامتًا عند إعادة إنشاء مصدره؛ المرجع يتتبع ويعرض الأثر في الخطة.",
          en: "A copied ID breaks silently when its source is recreated; a reference tracks and shows impact in the plan.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعبير عبقري مضغوط (Mistake: compressed genius expressions)",
          en: "Mistake: compressed genius expressions",
        },
        body: {
          ar: "سطر واحد بثلاث طبقات for وشروط لا يراجعه أحد بأمان؛ فككه في locals مسماة الخطوات.",
          en: "One line with three for layers and conditionals nobody reviews safely; decompose it in locals with named steps.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: حساب نطاقات يدوي (Mistake: manual subnet math)",
          en: "Mistake: manual subnet math",
        },
        body: {
          ar: "تداخل نطاقات فرعية خطأ صامت يظهر عند التوسع؛ cidrsubnet من النطاق الأب دائمًا.",
          en: "Overlapping subnets are a silent error appearing at scale-up; always cidrsubnet from the parent range.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شبكات فرعية محسوبة (Exercise: computed subnets)",
          en: "Exercise: computed subnets",
        },
        prompt: {
          ar: "من نطاق 10.0.0.0/16 ولّد أربعة نطاقات فرعية /24 مرقمة، وقائمة أسمائها، بخريطة واحدة وتعبير for.",
          en: "From 10.0.0.0/16 generate four numbered /24 subnets and their name list, with one map and a for expression.",
        },
        requirements: {
          ar: ["لا نطاق مكتوب يدويًا كاملًا.", "أسماء مشتقة من مفاتيح الخريطة."],
          en: [
            "No fully hand-written subnet range.",
            "Names derived from map keys.",
          ],
        },
        hint: {
          ar: "cidrsubnet بأرقام شبكة 1 إلى 4.",
          en: "cidrsubnet with network numbers 1 to 4.",
        },
        solution: {
          language: "hcl",
          code: 'locals {\n  subnet_numbers = { app-a = 1, app-b = 2, data-a = 3, data-b = 4 }\n  subnets = { for name, n in local.subnet_numbers :\n    name => cidrsubnet("10.0.0.0/16", 8, n) }\n  subnet_names = keys(local.subnets)\n}\n# subnets = { app-a = "10.0.1.0/24", app-b = "10.0.2.0/24", ... }',
          explanation: {
            ar: "بيانات أرقام تولّد نطاقات صحيحة بلا حساب يدوي.",
            en: "Number data generating correct ranges with no manual math.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة كبيانات (Exercise: policy as data)",
          en: "Exercise: policy as data",
        },
        prompt: {
          ar: "اكتب سياسة قراءة فقط لمخزن واحد ككائن HCL مع jsonencode، ومتغير احتفاظ اختياري بـtry.",
          en: "Write a read-only policy for one bucket as an HCL object with jsonencode, and an optional retention variable with try.",
        },
        requirements: {
          ar: ["لا نص JSON يدوي.", "بديل آمن موثق للحقل الاختياري."],
          en: [
            "No hand-written JSON text.",
            "A documented safe fallback for the optional field.",
          ],
        },
        hint: {
          ar: "ابنِ الكائن أولًا ثم رمّزه دالة واحدة.",
          en: "Build the object first, then encode with one function.",
        },
        solution: {
          language: "hcl",
          code: 'locals {\n  read_policy = jsonencode({\n    Version = "2012-10-17"\n    Statement = [{\n      Effect   = "Allow"\n      Action   = ["s3:GetObject", "s3:ListBucket"]\n      Resource = [aws_s3_bucket.logs.arn, "${aws_s3_bucket.logs.arn}/*"]\n    }]\n  })\n  retention_days = try(var.settings.retention_days, 30)\n}',
          explanation: {
            ar: "سياسة مراجعة كبيانات واحتفاظ اختياري آمن.",
            en: "A policy reviewed as data and safe optional retention.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المرجع قيمة واعتماد معًا يبني رسم الترتيب.",
      "القوالب وtemplatefile لنصوص مولدة من بيانات.",
      "تعبير for يحوّل ويصفي ويجمع المجموعات.",
      "النجمة تجمع خاصية من كل النسخ باختصار.",
      "المقروئية في locals خير من عبقرية مضغوطة.",
    ],
    takeawaysEn: [
      "A reference is value plus dependency building the order graph.",
      "Templates and templatefile for data-generated text.",
      "For expressions transform, filter, and group collections.",
      "Splat collects an attribute from all instances concisely.",
      "Readability in locals beats compressed genius.",
    ],
    glossary: [
      {
        term: "مرجع (Reference)",
        definition: {
          ar: "مرجع: قيمة من مكان آخر واعتماد عليه.",
          en: "A value from elsewhere and a dependency on it.",
        },
      },
      {
        term: "تعبير for (For Expression)",
        definition: {
          ar: "تعبير for: تحويل مجموعة إلى أخرى بشرط.",
          en: "Transforming one collection into another with a condition.",
        },
      },
      {
        term: "نجمة (Splat)",
        definition: {
          ar: "نجمة: خاصية من كل نسخ مورد مكرر.",
          en: "An attribute from every instance of a repeated resource.",
        },
      },
      {
        term: "قالب (Template)",
        definition: {
          ar: "قالب: نص بقيم وتوجيهات مدمجة.",
          en: "Text with embedded values and directives.",
        },
      },
      {
        term: "رسم اعتماديات (Dependency Graph)",
        definition: {
          ar: "رسم اعتماديات: ترتيب وتوازي مستنتجان من المراجع.",
          en: "Order and parallelism inferred from references.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform demo: expressions\nlocals {\n  services = { https = 443, ssh = 22, app = 8080 }\n  public   = [for name, port in local.services : port if name == "https"]\n  subnets  = [for n in range(1, 4) : cidrsubnet("10.0.0.0/16", 8, n)]\n}\noutput "public_ports" { value = local.public }\noutput "subnets" { value = local.subnets }',
    quiz: [
      {
        questionAr:
          "خادم يشير إلى شبكة فرعية بمرجع. ماذا يستنتج Terraform تلقائيًا؟",
        questionEn:
          "A server references a subnet. What does Terraform infer automatically?",
        optionsAr: [
          "اعتماد ترتيب: الشبكة الفرعية تُنشأ قبل الخادم",
          "لا شيء، الترتيب عشوائي",
          "يجب كتابة depends_on دائمًا",
          "الخادم يُنشأ أولًا",
        ],
        optionsEn: [
          "An ordering dependency: the subnet is created before the server",
          "Nothing, order is random",
          "depends_on must always be written",
          "The server is created first",
        ],
        answer: 0,
        explanationAr: "المرجع قيمة واعتماد معًا يبني حافة في الرسم البياني.",
        explanationEn:
          "A reference is value plus dependency, building a graph edge.",
      },
      {
        questionAr:
          "تريد قائمة منافذ الخدمات العامة فقط من خريطة خدمات. الأداة الأنسب؟",
        questionEn:
          "You want only public service ports from a service map. Best tool?",
        optionsAr: [
          "نسخ القائمة يدويًا",
          "تعبير for بشرط تصفية على حقل العمومية",
          "depends_on",
          "كتلة lifecycle",
        ],
        optionsEn: [
          "Hand-copy the list",
          "A for expression filtering on the public field",
          "depends_on",
          "A lifecycle block",
        ],
        answer: 1,
        explanationAr: "التصفية بالبيانات تجعل سطح الفتح مراجعًا من مصدر واحد.",
        explanationEn:
          "Data filtering makes the opening surface reviewable from one source.",
      },
      {
        questionAr:
          "معرف شبكة منسوخ نصًا في خادم، ثم أُعيد إنشاء الشبكة. النتيجة؟",
        questionEn:
          "A network ID copied as text into a server, then the network is recreated. Result?",
        optionsAr: [
          "يُحدَّث تلقائيًا",
          "Terraform يصلحه صامتًا",
          "الخادم يشير لمعرف ميت وينكسر دون تحذير في الخطة",
          "لا أثر إطلاقًا",
        ],
        optionsEn: [
          "It updates automatically",
          "Terraform fixes it silently",
          "The server points at a dead ID and breaks with no plan warning",
          "No effect at all",
        ],
        answer: 2,
        explanationAr: "النص المنسوخ لا يتتبع مصدره؛ المرجع وحده يعرض الأثر.",
        explanationEn:
          "Copied text does not track its source; only a reference shows impact.",
      },
      {
        questionAr:
          "سياسة IAM كنص JSON ملصق رفضتها السحابة منتصف التطبيق لفاصلة. البديل المهني؟",
        questionEn:
          "An IAM policy as pasted JSON text was rejected mid-apply for a comma. Professional alternative?",
        optionsAr: [
          "لصق أطول وأدق",
          "حذف السياسة",
          "تطبيق أعمى متكرر",
          "بناء السياسة ككائن HCL وترميزها بـjsonencode",
        ],
        optionsEn: [
          "Longer, more careful pasting",
          "Delete the policy",
          "Repeated blind applies",
          "Build the policy as an HCL object and encode with jsonencode",
        ],
        answer: 3,
        explanationAr: "البنية كبيانات يفحصها HCL مبكرًا؛ الترميز للدالة.",
        explanationEn:
          "Structure as data is checked early by HCL; encoding belongs to the function.",
      },
    ],
  },
  {
    slug: "resources-dependencies-graph",
    titleAr:
      "الموارد ورسم الاعتماديات: ترتيب وتوازٍ واستبدال (Resources and the dependency graph)",
    titleEn:
      "Resources and the dependency graph: order, parallelism, and replacement",
    summaryAr:
      "كيف يحوّل Terraform مراجعك إلى رسم بياني (Graph) يرتب الإنشاء والتعديل والحذف ويوازي المستقل، ومتى تحتاج depends_on فعلًا، وكيف تقرأ خطة فيها استبدال متسلسل، وأدوات تشخيص الرسم مثل terraform graph و-target ولماذا الأخير ملاذ أخير.",
    summaryEn:
      "How Terraform turns your references into a graph ordering creation, update, and destruction while parallelizing the independent; when depends_on is truly needed; how to read a plan with cascading replacement; and graph diagnostics like terraform graph and -target, and why the latter is a last resort.",
    duration: "60 دقيقة",
    source: "https://developer.hashicorp.com/terraform/language/resources",
    prerequisitesAr: [
      "مراجع وتعبيرات تربط الموارد ببعضها.",
      "قراءة خطة أساسية بعلامات الإنشاء والتعديل والحذف.",
      "فهم أن العنوان هوية المورد في الحالة.",
    ],
    prerequisitesEn: [
      "References and expressions linking resources together.",
      "Reading a basic plan with create, update, and destroy markers.",
      "Understanding the address as resource identity in state.",
    ],
    objectivesAr: [
      "شرح بناء الرسم من المراجع والبيانات الوصفية.",
      "توقع ترتيب الإنشاء والحذف وتوازي المستقل.",
      "تحديد حالات depends_on المشروعة وغير المشروعة.",
      "قراءة استبدال متسلسل وتقدير أثره التشغيلي.",
      "استخدام graph و-target بوعي وحدود صارمة.",
    ],
    objectivesEn: [
      "Explain graph construction from references and meta-arguments.",
      "Predict creation and destruction order and independent parallelism.",
      "Identify legitimate and illegitimate depends_on cases.",
      "Read cascading replacement and estimate operational impact.",
      "Use graph and -target with awareness and strict limits.",
    ],
    explanationAr: [
      "كل مرجع بين موردين حافة اعتماد في رسم بياني موجه: المستهلك يعتمد على المنتج. عند التطبيق يمشي Terraform الرسم طبقات: ما لا اعتماد له أولًا، ثم ما اكتملت اعتمادياته، وبالتوازي حتى حد افتراضي عشر عمليات متزامنة. عند الحذف يعكس الترتيب: المستهلك يزال قبل منتجه حتى لا يبقى مرجع معلق. هذا الاستنتاج التلقائي هو قلب قيمة الأداة مقارنة بسكربتات متسلسلة هشة.",
      "الاعتماد الضمني بالمراجع هو الأصل؛ depends_on الصريح استثناء لحالات لا مرجع فيها لكن الترتيب مهم: سياسة IAM يجب أن تسري قبل خادم يستخدمها دون أن يشير إليها، أو تطبيق يحتاج خدمة خارجية جاهزة. كل depends_on زائد يضيّق التوازي ويعقّد الرسم ويخفي علاقة كان يجب أن تكون مرجعًا صريحًا بالبيانات. اسأل دائمًا: هل توجد قيمة تتدفق؟ إذن مرجع لا depends_on.",
      "الاستبدال المتسلسل (Cascading Replacement) أخطر ما في الخطط: تغيير خاصية جوهرية في شبكة يعيد إنشاءها بمعرف جديد، فيستبدل كل مستهلك لمعرفها، وهكذا تتسلسل الموجة عبر الرسم. خطة تعرض استبدال مورد أساسي واحد قد تخفي عشرات الاستبدالات التابعة. قراءة الخطة كاملة وعدّ علامات -/+ وتتبع سلاسلها مهارة إنقاذ إنتاج، وحلولها في درس إعادة الهيكلة: moved وlifecycle وتصميم يقلل الاقتران.",
      "أدوات التشخيص: terraform graph يطبع الرسم بصيغة DOT لتصويره عند تعقيد الاعتماديات، وterraform plan -target=address يقصر الخطة على مورد واعتمادياته. الثاني ملاذ أخير لاسترداد جزئي أو تشخيص، لا عادة يومية؛ لأنه يبني واقعًا جزئيًا قد يفاجئك في الخطة الكاملة التالية ويخفي انحرافًا خارج الهدف. من يستخدم -target روتينيًا يدير بنية لا يفهم رسمها.",
    ],
    explanationEn: [
      "Every reference between two resources is a dependency edge in a directed graph: the consumer depends on the producer. On apply, Terraform walks the graph in layers: what has no dependencies first, then what whose dependencies completed, in parallel up to a default of ten concurrent operations. On destroy it reverses order: the consumer is removed before its producer so no dangling reference remains. This automatic inference is the core of the tool's value versus fragile sequential scripts.",
      "Implicit dependency by reference is the norm; explicit depends_on is the exception for cases with no reference but where order matters: an IAM policy must take effect before a server using it without referencing it, or an app needs an external service ready. Every excess depends_on narrows parallelism, tangles the graph, and hides a relationship that should be an explicit data reference. Always ask: does a value flow? Then reference, not depends_on.",
      "Cascading replacement is the most dangerous thing in plans: changing a core attribute in a network recreates it with a new ID, replacing every consumer of that ID, and the wave cascades through the graph. A plan showing one core replacement may hide dozens of dependent replacements. Reading the full plan, counting -/+ markers, and tracing their chains is a production-saving skill; its remedies live in the refactoring lesson: moved, lifecycle, and low-coupling design.",
      "Diagnostic tools: terraform graph prints the graph in DOT format to visualize when dependencies get complex, and terraform plan -target=address restricts the plan to one resource and its dependencies. The latter is a last resort for partial recovery or diagnosis, not a daily habit; it builds partial reality that can surprise you in the next full plan and hides drift outside the target. Whoever uses -target routinely manages infrastructure whose graph they do not understand.",
    ],
    sections: [
      {
        title: {
          ar: "مشي الرسم طبقات وتوازيًا (Walking the graph in layers and parallel)",
          en: "Walking the graph in layers and parallel",
        },
        paragraphs: {
          ar: [
            "شبكة وفرعيات ومجموعات أمان وخوادم وقاعدة بيانات: الرسم يرتبها طبقات طبيعية، وداخل الطبقة يعمل المستقل معًا فيختصر زمن التطبيق من مجموع أزمنة الموارد إلى طول أطول سلسلة اعتماد. فهم الطبقات يفسر لماذا تطبيق كبير ينتهي في دقائق رغم مئات الموارد، ولماذا سلسلة اعتماد طويلة واحدة عنق زجاجة لا يعالجه رفع التوازي.",
            "عند فشل مورد في طبقة، يكمل Terraform ما لا يعتمد عليه ويوقف تابعيه، فتكون النتيجة تطبيقًا جزئيًا مسجلًا في الحالة بدقة. إعادة التشغيل بعد إصلاح السبب تستأنف من حيث توقف الرسم لا من الصفر؛ هذه قابلية الاستئناف ثمرة الحالة والرسم معًا، وسنبني عليها في درس العمليات وتشخيص الأعطال.",
          ],
          en: [
            "Network, subnets, security groups, servers, database: the graph orders them in natural layers, and within a layer the independent runs together, cutting apply time from the sum of resource times to the longest dependency chain. Understanding layers explains why a large apply finishes in minutes despite hundreds of resources, and why one long dependency chain is a bottleneck parallelism cannot fix.",
            "When a resource fails in a layer, Terraform completes what does not depend on it and stops its dependents, yielding a partial apply recorded precisely in state. Rerunning after fixing the cause resumes where the graph stopped, not from zero; this resumability is the fruit of state and graph together, and we build on it in the operations and troubleshooting lesson.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "terraform graph > graph.dot   # DOT format; render with Graphviz if needed\nterraform plan                # full plan: the only trustworthy picture\n# Layer view of a typical stack:\n#   L0: aws_vpc.main\n#   L1: aws_subnet.app  aws_security_group.web   (parallel)\n#   L2: aws_instance.web  aws_db_instance.app    (parallel)\n#   destroy walks the same layers in reverse",
          explanation: {
            ar: "رسم طبقات يفسر الترتيب والتوازي والحذف العكسي.",
            en: "A layer graph explaining order, parallelism, and reverse destruction.",
          },
          expectedOutput: "Plan: 5 to add, 0 to change, 0 to destroy.",
        },
        table: {
          title: {
            ar: "جدول إرشاد: مرجع أم depends_on أم لا شيء؟ (Decision guide: reference, depends_on, or nothing?)",
            en: "Decision guide: reference, depends_on, or nothing?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "السبب"],
            en: ["Case", "Tool", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "قيمة تتدفق من منتج لمستهلك",
                "مرجع مباشر",
                "قيمة واعتماد معًا تلقائيًا",
              ],
              cellsEn: [
                "A value flows producer to consumer",
                "Direct reference",
                "Value and dependency together automatically",
              ],
            },
            {
              cellsAr: [
                "ترتيب مهم بلا قيمة متدفقة",
                "depends_on",
                "أثر خفي كسياسة IAM سارية",
              ],
              cellsEn: [
                "Order matters, no value flows",
                "depends_on",
                "Hidden effect like an effective IAM policy",
              ],
            },
            {
              cellsAr: [
                "لا علاقة بين الموردين",
                "لا شيء",
                "التوازي الحر أسرع وأبسط",
              ],
              cellsEn: [
                "No relation between resources",
                "Nothing",
                "Free parallelism is faster and simpler",
              ],
            },
            {
              cellsAr: [
                "خوف عام من الترتيب",
                "لا شيء واقرأ الخطة",
                "الخوف ليس اعتمادًا هندسيًا",
              ],
              cellsEn: [
                "General fear about order",
                "Nothing; read the plan",
                "Fear is not an engineering dependency",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التوازي حد لا هدف (Note: parallelism is a limit, not a goal)",
            en: "Note: parallelism is a limit, not a goal",
          },
          body: {
            ar: "رفع -parallelism فوق الافتراضي قد يصطدم بحدود معدلات واجهات السحابة فيفشل أكثر مما يسرّع.",
            en: "Raising -parallelism above default can hit cloud API rate limits and fail more than it speeds.",
          },
        },
      },
      {
        title: {
          ar: "استبدال متسلسل: قراءة الموجة قبل الغرق (Cascading replacement: read the wave before drowning)",
          en: "Cascading replacement: read the wave before drowning",
        },
        paragraphs: {
          ar: [
            "غيّر نطاق شبكة أساسية وسترى الخطة تستبدل الشبكة ثم الفرعيات ثم الخوادم وقاعدة البيانات المرتبطة بها. كل استبدال تابع سببه معرف جديد يتدفق بمرجع. المهارة: ابدأ من أول -/+ في الخطة واسأل ما الذي يعتمد على معرفه، وتتبع الموجة حتى نهايتها قبل الموافقة. أحيانًا يكون الحل شبكة جديدة بجانب القديمة وهجرة مرحلية لا استبدالًا في المكان.",
            "تصميم يقلل الموجات: حدود وحدات واضحة، ومراجع عبر مخرجات مستقرة، وتجنب ربط كل شيء بمورد واحد متقلب. وlifecycle بقاعدة create_before_destroy يبني البديل قبل حذف الأصيل حيث يسمح المزود، فيقل التوقف. هذه قرارات تصميم تظهر قيمتها يوم أول تغيير كبير لا يوم الإنشاء الأول.",
          ],
          en: [
            "Change a core network range and the plan replaces the network, then subnets, then servers and the database attached to them. Each dependent replacement is caused by a new ID flowing through a reference. The skill: start at the first -/+ in the plan, ask what depends on its ID, and trace the wave to its end before approving. Sometimes the answer is a new network beside the old with staged migration, not in-place replacement.",
            "Design that shrinks waves: clear module boundaries, references through stable outputs, and avoiding binding everything to one volatile resource. Lifecycle create_before_destroy builds the replacement before deleting the original where the provider allows, reducing downtime. These design decisions prove their value on the first big change day, not the first creation day.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "$ terraform plan\n# aws_vpc.main must be replaced        <- cidr_block changed (forces replacement)\n# aws_subnet.app must be replaced      <- vpc_id will change\n# aws_instance.web must be replaced    <- subnet_id will change\n# aws_db_instance.app must be replaced <- subnet group will change\n# Plan: 4 to add, 0 to change, 4 to destroy.\n# STOP: this is a migration project, not a routine apply.",
          explanation: {
            ar: "موجة استبدال متسلسلة من تغيير واحد في مورد أساسي.",
            en: "A cascading replacement wave from one change in a core resource.",
          },
          expectedOutput: "Plan: 4 to add, 0 to change, 4 to destroy.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أول -/+ ليس كل القصة (Warning: the first -/+ is not the whole story)",
            en: "Warning: the first -/+ is not the whole story",
          },
          body: {
            ar: "عدّ كل الاستبدالات وتتبع سلاسلها؛ موجة على قاعدة بيانات إنتاج قرار هجرة لا تطبيق روتيني.",
            en: "Count every replacement and trace its chains; a wave over a production database is a migration decision, not a routine apply.",
          },
        },
      },
      {
        title: {
          ar: "هدف جزئي: ملاذ أخير بحدود (Partial target: a last resort with limits)",
          en: "Partial target: a last resort with limits",
        },
        paragraphs: {
          ar: [
            "استخدام -target مشروع في استرداد: مورد عالق يمنع خطة كاملة، أو إصلاح عاجل ضيق النطاق موثق. لكنه يبني واقعًا جزئيًا: موارد خارج الهدف قد تنحرف أو تتقادم، والخطة الكاملة التالية تحمل مفاجآت مؤجلة. كل استخدام إنتاجي يستحق توثيق سبب وخطة عودة للخطة الكاملة فورًا بعدها.",
            "بديل أنضج غالبًا: تقسيم المشروع إلى حالات أصغر بحدود مسؤولية واضحة، فيصبح النطاق الضيق طبيعيًا لا استثناءً قسريًا. درس المعمارية متعددة البيئات يفصّل تقسيم الحالة لتقليل نصف قطر الانفجار. الهدف الجزئي المتكرر عرَض تصميم لا أداة إدارة.",
          ],
          en: [
            "Using -target is legitimate in recovery: a stuck resource blocking the full plan, or a narrow documented urgent fix. But it builds partial reality: resources outside the target may drift or stale, and the next full plan carries deferred surprises. Every production use deserves a documented reason and an immediate return to the full plan afterwards.",
            "A more mature alternative is usually splitting the project into smaller states with clear responsibility boundaries, making narrow scope natural rather than forced exception. The multi-environment architecture lesson details state partitioning to shrink blast radius. Repeated partial targeting is a design symptom, not a management tool.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Recovery only, documented, then back to full plans:\nterraform plan -target=aws_instance.web\nterraform apply -target=aws_instance.web\nterraform plan   # full plan immediately after: face deferred surprises now",
          explanation: {
            ar: "هدف جزئي موثق يعقبه خطة كاملة فورًا لا لاحقًا منسيًا.",
            en: "A documented partial target followed immediately by a full plan, not a forgotten later.",
          },
          expectedOutput: "No changes. (full plan clean after recovery)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قسّم الحالة بدل استهداف متكرر (Tip: split state instead of repeated targeting)",
            en: "Tip: split state instead of repeated targeting",
          },
          body: {
            ar: "نطاق ضيق طبيعي بحدود مسؤولية خير من استثناءات -target تتراكم حتى تفقد الصورة الكاملة.",
            en: "Natural narrow scope with responsibility boundaries beats accumulating -target exceptions until you lose the whole picture.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: depends_on في كل مكان خوفًا (Mistake: depends_on everywhere out of fear)",
          en: "Mistake: depends_on everywhere out of fear",
        },
        body: {
          ar: "يضيّق التوازي ويعقّد الرسم ويخفي علاقات بيانات كان يجب أن تكون مراجع صريحة.",
          en: "It narrows parallelism, tangles the graph, and hides data relationships that should be explicit references.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: موافقة على خطة استبدال من عنوانها (Mistake: approving a replacement plan by its headline)",
          en: "Mistake: approving a replacement plan by its headline",
        },
        body: {
          ar: "الموجة المتسلسلة تختبئ في التفاصيل؛ عدّ -/+ وتتبع السلاسل حتى النهاية دائمًا.",
          en: "The cascading wave hides in details; always count -/+ and trace chains to the end.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: -target عادة يومية (Mistake: -target as a daily habit)",
          en: "Mistake: -target as a daily habit",
        },
        body: {
          ar: "واقع جزئي مؤجل المفاجآت؛ الخطة الكاملة وحدها صورة موثوقة للبنية.",
          en: "Partial reality with deferred surprises; only the full plan is a trustworthy picture.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: توقع الطبقات (Exercise: predict the layers)",
          en: "Exercise: predict the layers",
        },
        prompt: {
          ar: "شبكة وفرعيتان ومجموعة أمان وخادمان وقاعدة بيانات بمراجع طبيعية: ارسم طبقات الإنشاء والحذف وتوقع التوازي.",
          en: "A network, two subnets, a security group, two servers, and a database with natural references: draw creation and destruction layers and predict parallelism.",
        },
        requirements: {
          ar: ["طبقات إنشاء مرتبة مع توازٍ مبرر.", "ترتيب حذف عكسي مبرر."],
          en: [
            "Ordered creation layers with justified parallelism.",
            "Justified reverse destruction order.",
          ],
        },
        hint: {
          ar: "ابدأ بما لا يعتمد على شيء ثم اصعد.",
          en: "Start with what depends on nothing, then climb.",
        },
        solution: {
          language: "bash",
          code: "# Create:  L0 vpc\n#          L1 subnet-a, subnet-b, security-group   (parallel)\n#          L2 server-a, server-b, database         (parallel)\n# Destroy: exact reverse layers; consumers before producers.\nterraform graph | head -n 50   # compare with your drawing",
          explanation: {
            ar: "توقع مكتوب يقارن بالرسم الفعلي من الأداة.",
            en: "A written prediction compared with the tool's actual graph.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تشخيص موجة استبدال (Exercise: diagnose a replacement wave)",
          en: "Exercise: diagnose a replacement wave",
        },
        prompt: {
          ar: "خطة تستبدل شبكة وكل تابعيها بعد تغيير نطاقها. اكتب قرارك: تطبيق أم هجرة مرحلية، مع مبررات تشغيلية.",
          en: "A plan replaces a network and all dependents after its range changed. Write your decision: apply or staged migration, with operational justification.",
        },
        requirements: {
          ar: ["عدّ الاستبدالات وتتبع سلسلتها.", "أثر توقف وبيانات مقدّر صراحة."],
          en: [
            "Replacements counted and chains traced.",
            "Downtime and data impact explicitly estimated.",
          ],
        },
        hint: {
          ar: "قاعدة بيانات في الموجة تغيّر طبيعة القرار كليًا.",
          en: "A database in the wave changes the decision's nature entirely.",
        },
        solution: {
          language: "bash",
          code: '# Decision: STAGED MIGRATION, not routine apply.\n# Wave reaches the database: replacement = downtime + data risk.\n# Plan: new VPC beside old -> replicate data -> cut over DNS -> destroy old.\nterraform plan | grep -c "must be replaced"   # count the wave first',
          explanation: {
            ar: "قرار هجرة مرحلية مبرر بعدّ الموجة وأثرها.",
            en: "A staged-migration decision justified by counting the wave and its impact.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل مرجع حافة اعتماد ترتب وتوازي تلقائيًا.",
      "depends_on استثناء لترتيب بلا قيمة متدفقة.",
      "الاستبدال يتسلسل عبر المعرفات المتدفقة بالمراجع.",
      "الحذف يعكس طبقات الإنشاء دائمًا.",
      "الهدف الجزئي ملاذ أخير موثق لا عادة.",
    ],
    takeawaysEn: [
      "Every reference is a dependency edge ordering and parallelizing automatically.",
      "depends_on is the exception for order with no flowing value.",
      "Replacement cascades through IDs flowing via references.",
      "Destruction always reverses creation layers.",
      "Partial targeting is a documented last resort, not a habit.",
    ],
    glossary: [
      {
        term: "رسم اعتماديات (Dependency Graph)",
        definition: {
          ar: "رسم اعتماديات: عقد موارد وحواف ترتيب مستنتجة.",
          en: "Resource nodes and inferred ordering edges.",
        },
      },
      {
        term: "اعتماد ضمني (Implicit Dependency)",
        definition: {
          ar: "اعتماد ضمني: ترتيب ناتج من مرجع قيمة.",
          en: "Order resulting from a value reference.",
        },
      },
      {
        term: "استبدال متسلسل (Cascading Replacement)",
        definition: {
          ar: "استبدال متسلسل: موجة إعادة إنشاء عبر التابعين.",
          en: "A recreation wave through dependents.",
        },
      },
      {
        term: "توازٍ (Parallelism)",
        definition: {
          ar: "توازٍ: تنفيذ مستقل متزامن حتى حد مضبوط.",
          en: "Concurrent independent execution up to a set limit.",
        },
      },
      {
        term: "هدف جزئي (Target)",
        definition: {
          ar: "هدف جزئي: قصر الخطة على مورد واعتمادياته.",
          en: "Restricting a plan to one resource and its dependencies.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform demo: graph layers\nresource "random_pet" "network" {}\nresource "random_string" "subnet" {\n  length = 4\n  keepers = { network = random_pet.network.id }\n}\nresource "local_file" "server" {\n  filename = "${path.module}/server.txt"\n  content  = "net=${random_pet.network.id} subnet=${random_string.subnet.result}"\n}',
    quiz: [
      {
        questionAr:
          "خادم يشير بمرجع إلى فرعية ومجموعة أمان. ترتيب الإنشاء المستنتج؟",
        questionEn:
          "A server references a subnet and security group. Inferred creation order?",
        optionsAr: [
          "الخادم أولًا دائمًا",
          "الفرعية والأمان قبل الخادم، ويمكن أن يعملا بالتوازي",
          "ترتيب أبجدي بالأسماء",
          "لا ترتيب ممكن دون depends_on",
        ],
        optionsEn: [
          "Server always first",
          "Subnet and security before the server, and they may run in parallel",
          "Alphabetical by name",
          "No order possible without depends_on",
        ],
        answer: 1,
        explanationAr: "المراجع حواف اعتماد؛ المستقل في طبقة واحدة يتوازى.",
        explanationEn:
          "References are dependency edges; independents in one layer parallelize.",
      },
      {
        questionAr: "متى يكون depends_on مشروعًا فعلًا؟",
        questionEn: "When is depends_on truly legitimate?",
        optionsAr: [
          "عند كل مورد خوفًا",
          "بديلًا عن كل مرجع",
          "ترتيب مهم بلا قيمة متدفقة كسياسة IAM يجب أن تسري أولًا",
          "لتسريع التوازي",
        ],
        optionsEn: [
          "On every resource out of fear",
          "As a replacement for every reference",
          "Order matters with no flowing value, like an IAM policy that must take effect first",
          "To speed parallelism",
        ],
        answer: 2,
        explanationAr:
          "الأثر الخفي بلا مرجع هو حالة depends_on الوحيدة السليمة.",
        explanationEn:
          "Hidden effect with no reference is depends_on's one sound case.",
      },
      {
        questionAr:
          "تغيير نطاق شبكة أساسية عرض استبدالها وكل تابعيها. التصرف المهني؟",
        questionEn:
          "Changing a core network range showed replacement of it and all dependents. Professional action?",
        optionsAr: [
          "تطبيق فوري فهو تغيير واحد",
          "حذف الحالة",
          "استخدام -target لإخفاء الموجة",
          "إيقاف وتقييم الموجة كمشروع هجرة قبل أي تطبيق",
        ],
        optionsEn: [
          "Apply immediately, it is one change",
          "Delete state",
          "Use -target to hide the wave",
          "Stop and evaluate the wave as a migration project before any apply",
        ],
        answer: 3,
        explanationAr: "المعرف الجديد يتسلسل عبر المراجع إلى كل مستهلك.",
        explanationEn:
          "The new ID cascades through references to every consumer.",
      },
      {
        questionAr: "زميل يستخدم -target يوميًا لتجنب خطط كبيرة. الخطر الجوهري؟",
        questionEn:
          "A teammate uses -target daily to avoid large plans. Core danger?",
        optionsAr: [
          "واقع جزئي وانحراف مخفي ومفاجآت مؤجلة في الخطة الكاملة",
          "بطء التنفيذ فقط",
          "لا خطر إطلاقًا",
          "استهلاك ذاكرة",
        ],
        optionsEn: [
          "Partial reality, hidden drift, and deferred surprises in the full plan",
          "Only slower execution",
          "No danger at all",
          "Memory consumption",
        ],
        answer: 0,
        explanationAr:
          "الخطة الكاملة وحدها صورة موثوقة؛ الجزئية تؤجل المواجهة.",
        explanationEn:
          "Only the full plan is a trustworthy picture; partial defers the reckoning.",
      },
    ],
  },
];
