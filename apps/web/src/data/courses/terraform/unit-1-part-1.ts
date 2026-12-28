import type { CourseLesson } from "@/data/course-types";

export const terraformUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "iac-mental-model",
    titleAr:
      "ما البنية التحتية ككود؟ العقلية التصريحية وTerraform (What is Infrastructure as Code?)",
    titleEn:
      "What is Infrastructure as Code? The declarative mindset and Terraform",
    summaryAr:
      "لماذا تنهار البنية المبنية بالنقرات اليدوية عند أول توسع أو تدقيق، وكيف تحوّل البنية التحتية ككود (Infrastructure as Code - IaC) الخوادم والشبكات وقواعد البيانات إلى ملفات نصية تُراجَع وتُختبر وتُعاد. ستتعلم الفرق بين التصريحي (Declarative) والأمري (Imperative)، والانحراف (Drift)، وعدم التكرار المؤذي (Idempotency)، ودورة عمل Terraform من التهيئة إلى التطبيق.",
    summaryEn:
      "Why click-built infrastructure collapses at the first scale-up or audit, and how Infrastructure as Code (IaC) turns servers, networks, and databases into text files that are reviewed, tested, and reproduced. You will learn declarative versus imperative, drift, idempotency, and the Terraform workflow from init to apply.",
    duration: "60 دقيقة",
    source: "https://developer.hashicorp.com/terraform/intro",
    prerequisitesAr: [
      "خبرة أساسية بسطر الأوامر وGit: تفرع والتزام ومراجعة طلب سحب.",
      "فهم عام للحوسبة السحابية: خادم وشبكة وتخزين كخدمات.",
      "لا خبرة Terraform مطلوبة؛ نبدأ من المشكلة لا من الأداة.",
    ],
    prerequisitesEn: [
      "Basic command line and Git: branching, committing, reviewing a pull request.",
      "A general cloud picture: server, network, and storage as services.",
      "No Terraform experience required; we start from the problem, not the tool.",
    ],
    objectivesAr: [
      "شرح مشكلات البنية اليدوية: لا أثر، لا إعادة، انحراف صامت.",
      "التمييز بين الأسلوب التصريحي والأمري وأثره على التخطيط.",
      "تعريف الانحراف وعدم التكرار المؤذي والتقارب نحو الحالة المرغوبة.",
      "وصف دورة عمل Terraform: كتابة، تهيئة، خطة، تطبيق، حالة.",
      "مقارنة Terraform ببدائل: قوالب سحابية أصلية وأدوات إعداد وأطر برمجية.",
    ],
    objectivesEn: [
      "Explain manual infrastructure failures: no trace, no reproduction, silent drift.",
      "Distinguish declarative from imperative style and its effect on planning.",
      "Define drift, idempotency, and convergence to the desired state.",
      "Describe the Terraform workflow: write, init, plan, apply, state.",
      "Compare Terraform with native cloud templates, configuration tools, and programming frameworks.",
    ],
    explanationAr: [
      "تخيل فريقًا بنى بيئة إنتاج بالنقر في لوحة تحكم سحابية على مدى سنة: شبكات فرعية وقواعد جدار ناري وقواعد بيانات وصلاحيات. لا أحد يعرف لماذا فُتح منفذ معين، ولا تستطيع إعادة بناء البيئة في منطقة أخرى أو بعد كارثة، وبيئة الاختبار تختلف عن الإنتاج بطرق مجهولة فتظهر الأعطال عند النشر فقط. البنية التحتية ككود (Infrastructure as Code) تعالج هذا بجعل البنية ملفات نصية في Git: كل تغيير مراجعة واختبار وسجل، وكل بيئة نسخة قابلة لإعادة الإنتاج من نفس المصدر.",
      "Terraform أداة IaC من HashiCorp تصف فيها الحالة المرغوبة (Desired State) بلغة HCL: «أريد شبكة بهذا النطاق وخادمًا بهذا الحجم»، لا خطوات الوصول إليها. هذا الأسلوب التصريحي (Declarative) يعني أن الأداة تقارن المرغوب بالواقع وتحسب الفرق بنفسها، فتستطيع عرض خطة (Plan) قبل التنفيذ: ما سيُنشأ ويُعدَّل ويُحذف. الأسلوب الأمري (Imperative) في سكربتات الشل يصف خطوات؛ إن توقف في المنتصف أو أعدت تشغيله حصلت على فوضى أو تكرار.",
      "مفهومان يحكمان كل شيء لاحقًا: الانحراف (Drift) هو أي اختلاف بين الكود والواقع بسبب تعديل يدوي أو تغيير خارجي، واكتشافه المبكر بخطة دورية يمنع المفاجآت. وعدم التكرار المؤذي (Idempotency) يعني أن تطبيق نفس الكود مرتين يعطي نفس النتيجة دون إنشاء نسخ مكررة؛ فالتقارب (Convergence) نحو المرغوب هو الهدف، لا تنفيذ خطوات عمياء. لهذا تكون الخطة الفارغة «لا تغييرات» علامة صحة لا علامة عطل.",
      "دورة العمل ثابتة في كل دروس الكورس: تكتب ملفات .tf، ثم terraform init لتنزيل المزودات (Providers) وهي إضافات تتكلم مع كل سحابة، ثم terraform plan لمعاينة الفرق، ثم terraform apply للتنفيذ بعد مراجعة الخطة، وتُحفظ النتيجة في ملف الحالة (State) الذي يربط الكود بالموارد الحقيقية. كل ما يأتي لاحقًا — وحدات وحالة بعيدة واختبارات وCI/CD — توسعة منضبطة لهذه الحلقة البسيطة.",
    ],
    explanationEn: [
      "Imagine a team that built production by clicking in a cloud console for a year: subnets, firewall rules, databases, permissions. Nobody knows why a port was opened, the environment cannot be rebuilt in another region or after a disaster, and staging differs from production in unknown ways so failures appear only at deploy time. Infrastructure as Code (IaC) fixes this by making infrastructure text files in Git: every change is reviewed, tested, and recorded, and every environment is reproducible from the same source.",
      "Terraform, HashiCorp's IaC tool, lets you describe the desired state in HCL: a network with this range, a server of this size — not the steps to get there. This declarative style means the tool compares desired with reality and computes the difference itself, so it can show a plan before acting: what will be created, changed, and destroyed. The imperative style of shell scripts describes steps; stop midway or rerun and you get chaos or duplicates.",
      "Two concepts govern everything later: drift is any gap between code and reality caused by manual edits or external change, and detecting it early with scheduled plans prevents surprises. Idempotency means applying the same code twice yields the same result without duplicates; convergence to the desired state is the goal, not blind step execution. That is why an empty plan, no changes, is a sign of health, not failure.",
      "The workflow is constant across the course: write .tf files, run terraform init to download providers — plugins that speak to each cloud — then terraform plan to preview the difference, then terraform apply to execute after reviewing the plan, with results recorded in the state file that maps code to real resources. Everything later — modules, remote state, tests, CI/CD — is a disciplined expansion of this simple loop.",
    ],
    sections: [
      {
        title: {
          ar: "من النقرات إلى الكود: ماذا يتغير فعليًا؟ (From clicks to code: what actually changes?)",
          en: "From clicks to code: what actually changes?",
        },
        paragraphs: {
          ar: [
            "عندما تصبح البنية كودًا تكتسب أربع قدرات دفعة واحدة: المراجعة قبل التنفيذ كأي طلب سحب، والسجل الكامل لمن غيّر ماذا ومتى ولماذا، وإعادة الإنتاج لبيئات متطابقة بمتغيرات مختلفة، والاختبار الآلي للسياسات والأمن قبل أن يصل أي مورد إلى السحابة. هذه ليست رفاهية؛ هي الفرق بين بنية يعرفها شخص واحد وبنية يعرفها الفريق كله.",
            "المقابل التزام صارم: لا تعديل يدوي بعد اليوم. أي إصلاح عاجل في اللوحة يجب أن يعود إلى الكود فورًا وإلا أصبح انحرافًا سيمسحه التطبيق التالي أو يفاجئك في خطة لاحقة. الفرق الناجحة تعامل اللوحة للقراءة والتشخيص، والكود وحده للكتابة.",
          ],
          en: [
            "When infrastructure becomes code you gain four abilities at once: review before execution like any pull request, a complete record of who changed what, when, and why, reproduction of identical environments with different variables, and automated policy and security testing before any resource reaches the cloud. This is not luxury; it is the difference between infrastructure one person knows and infrastructure the whole team knows.",
            "The price is strict discipline: no manual edits from now on. Any urgent console fix must return to code immediately, or it becomes drift that the next apply erases or that surprises you in a later plan. Successful teams treat the console as read-and-diagnose only, and code as the sole writer.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            '# Desired state: what should exist, not how to build it\nresource "aws_vpc" "main" {\n  cidr_block           = "10.0.0.0/16"\n  enable_dns_hostnames = true\n\n  tags = {\n    Name        = "sanad-main"\n    Environment = "prod"\n    ManagedBy   = "terraform"\n  }\n}',
          explanation: {
            ar: "كتلة مورد تصف شبكة مرغوبة؛ Terraform يحسب خطوات إنشائها أو تعديلها.",
            en: "A resource block describing a desired network; Terraform computes the steps to create or change it.",
          },
          expectedOutput: "Plan: 1 to add, 0 to change, 0 to destroy.",
        },
        table: {
          title: {
            ar: "جدول إرشاد: أي أداة بنية ككود تناسبك؟ (Decision guide: which IaC tool fits?)",
            en: "Decision guide: which IaC tool fits?",
          },
          headers: {
            ar: ["الأداة", "الأسلوب", "متى تختارها"],
            en: ["Tool", "Style", "When to choose it"],
          },
          rows: [
            {
              cellsAr: [
                "Terraform / OpenTofu",
                "تصريحي HCL، متعدد السحابات",
                "بنية عبر أكثر من مزود أو فريق يريد خطة موحدة",
              ],
              cellsEn: [
                "Terraform / OpenTofu",
                "Declarative HCL, multi-cloud",
                "Infrastructure across providers or a team wanting one plan",
              ],
            },
            {
              cellsAr: [
                "CloudFormation / Bicep / ARM",
                "تصريحي أصلي لمزود واحد",
                "التزام كامل بسحابة واحدة وخدماتها الأصلية",
              ],
              cellsEn: [
                "CloudFormation / Bicep / ARM",
                "Native declarative, one provider",
                "Full commitment to one cloud and its native services",
              ],
            },
            {
              cellsAr: [
                "Pulumi / AWS CDK",
                "لغة برمجة عامة",
                "فريق يفضّل TypeScript أو Python واختباراتها",
              ],
              cellsEn: [
                "Pulumi / AWS CDK",
                "General-purpose language",
                "A team preferring TypeScript or Python and their tests",
              ],
            },
            {
              cellsAr: [
                "Ansible / Chef / Puppet",
                "إعداد داخل الخادم غالبًا",
                "تهيئة نظام تشغيل وبرمجيات بعد إنشاء الخادم",
              ],
              cellsEn: [
                "Ansible / Chef / Puppet",
                "Mostly in-server configuration",
                "Configuring OS and software after servers exist",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الكود مصدر الحقيقة (Note: code is the source of truth)",
            en: "Note: code is the source of truth",
          },
          body: {
            ar: "إذا اختلف الكود والواقع فأحدهما خطأ يجب إصلاحه صراحة، لا تجاهله حتى ينفجر في نشر لاحق.",
            en: "If code and reality differ, one of them is wrong and must be fixed explicitly, not ignored until it explodes in a later deploy.",
          },
        },
      },
      {
        title: {
          ar: "الخطة قبل التطبيق: قلب الأمان التشغيلي (Plan before apply: the heart of operational safety)",
          en: "Plan before apply: the heart of operational safety",
        },
        paragraphs: {
          ar: [
            "أخطر لحظة في إدارة البنية هي تغيير لا تعرف أثره. خطة Terraform تعرض بدقة: موارد تُنشأ (+) وتُعدَّل (~) وتُستبدل (-/+) وتُحذف (-)، مع القيم قبل وبعد. مراجعة الخطة في طلب السحب تجعل تغيير قاعدة بيانات إنتاج قرارًا جماعيًا موثقًا لا مغامرة فردية في منتصف الليل.",
            "الاستبدال (Replacement) يستحق انتباهًا خاصًا: بعض التعديلات لا تتم في مكانها فيُحذف المورد ويُعاد إنشاؤه، وقد يعني ذلك توقفًا أو فقدان بيانات إن لم تُصمم الهجرة. تعلّم قراءة الخطة سطرًا سطرًا مهارة أساسية سنمارسها في كل درس، لا خطوة شكلية قبل الضغط على نعم.",
          ],
          en: [
            "The most dangerous moment in infrastructure work is a change whose impact you do not know. A Terraform plan shows precisely: resources created (+), updated (~), replaced (-/+), and destroyed (-), with before and after values. Reviewing the plan in a pull request makes a production database change a documented team decision, not a solo midnight gamble.",
            "Replacement deserves special attention: some changes cannot happen in place, so the resource is destroyed and recreated, which can mean downtime or data loss if migration is not designed. Reading the plan line by line is a core skill we practise in every lesson, not a formality before pressing yes.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'terraform init    # download providers, prepare the working directory\nterraform plan    # preview: + create  ~ update  -/+ replace  - destroy\nterraform apply   # execute the reviewed plan, then update state\nterraform plan    # again: "No changes" proves convergence',
          explanation: {
            ar: "الحلقة الأساسية: تهيئة ثم معاينة ثم تنفيذ ثم تحقق من التقارب.",
            en: "The core loop: init, preview, execute, then verify convergence.",
          },
          expectedOutput:
            "No changes. Your infrastructure matches the configuration.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تطبيق بلا قراءة خطة (Warning: never apply an unread plan)",
            en: "Warning: never apply an unread plan",
          },
          body: {
            ar: "خاصة علامات الحذف والاستبدال على قواعد البيانات والتخزين؛ الخطة التي لم تقرأها قد تحذف ما لا يعود.",
            en: "Especially destroy and replace markers on databases and storage; an unread plan can delete what never returns.",
          },
        },
      },
      {
        title: {
          ar: "أين ينتهي Terraform وأين يبدأ غيره؟ (Where does Terraform end and other tools begin?)",
          en: "Where does Terraform end and other tools begin?",
        },
        paragraphs: {
          ar: [
            "Terraform ممتاز في إنشاء البنية وتعديلها: شبكات وخوادم وقواعد بيانات وصلاحيات وDNS. لكنه ليس أداة نشر تطبيقات ولا إعداد داخل خادم ولا إدارة أسرار بذاتها؛ تلك مهام خطوط CI/CD وأدوات إعداد ومديري أسرار تتكامل معه. رسم الحدود بوضوح يمنع تحويل ملفات .tf إلى سكربتات عملاقة هشة عبر موفّرات (Provisioners) سنحذر منها لاحقًا.",
            "كذلك لا يجعل Terraform البنية رخيصة أو آمنة تلقائيًا: كود سيئ يبني بنية سيئة بسرعة وقابلية إعادة. القيمة تأتي من المراجعة والاختبار والسياسات وحدود الصلاحيات حول الأداة، وهي موضوعات النصف الثاني من الكورس. الأداة تضخّم ممارستك؛ اجعل الممارسة جيدة أولًا.",
          ],
          en: [
            "Terraform excels at creating and changing infrastructure: networks, servers, databases, permissions, DNS. But it is not an application deployer, an in-server configurator, or a secrets manager by itself; those belong to CI/CD pipelines, configuration tools, and secret managers that integrate with it. Clear boundaries prevent .tf files from becoming giant fragile scripts through provisioners, which we will warn against later.",
            "Nor does Terraform make infrastructure cheap or secure automatically: bad code builds bad infrastructure quickly and reproducibly. Value comes from review, testing, policies, and permission boundaries around the tool — the second half of this course. The tool amplifies your practice; make the practice good first.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            '# Terraform builds the stage; other tools run the show\n#   Terraform  -> VPC, cluster, database, IAM, DNS\n#   CI/CD      -> build, test, deploy the application image\n#   Ansible    -> configure packages inside a VM (when needed)\n#   Vault/KMS  -> store and rotate secrets\noutput "cluster_endpoint" {\n  value = "https://cluster.example.internal"\n}',
          explanation: {
            ar: "حدود مسؤولية واضحة بين إنشاء البنية وتشغيل التطبيق فوقها.",
            en: "Clear responsibility boundaries between building infrastructure and running the app on it.",
          },
          expectedOutput: "cluster_endpoint = https://cluster.example.internal",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ صغيرًا ووسّع بالوحدات (Tip: start small, grow with modules)",
            en: "Tip: start small, grow with modules",
          },
          body: {
            ar: "أول مشروع شبكة وخادم واحد؛ الأنماط المتكررة تصبح وحدات لاحقًا عندما تتكرر فعلًا لا تخمينًا.",
            en: "First project: one network and one server; repeated patterns become modules later when they truly repeat, not by guessing.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل يدوي سريع دون تحديث الكود (Mistake: a quick manual fix without updating code)",
          en: "Mistake: a quick manual fix without updating code",
        },
        body: {
          ar: "يصبح انحرافًا: إما يمسحه التطبيق التالي فيعود العطل، أو يظهر في خطة زميلك فيربك مراجعة لا علاقة لها به.",
          en: "It becomes drift: either the next apply erases it and the fault returns, or it appears in a teammate's plan and confuses an unrelated review.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار الخطة الفارغة عطلًا (Mistake: treating an empty plan as failure)",
          en: "Mistake: treating an empty plan as failure",
        },
        body: {
          ar: "«لا تغييرات» تعني أن الواقع يطابق الكود تمامًا؛ هذا هو التقارب المطلوب ودليل الانضباط.",
          en: "No changes means reality matches code exactly; that is the desired convergence and proof of discipline.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: سكربتات أمرية متنكرة كـIaC (Mistake: imperative scripts disguised as IaC)",
          en: "Mistake: imperative scripts disguised as IaC",
        },
        body: {
          ar: "سكربت ينشئ موارد بأوامر متسلسلة بلا حالة ولا خطة يعيد إنتاج مشكلات النقرات بصيغة نصية فقط.",
          en: "A script creating resources with sequential commands, no state and no plan, reproduces click problems in text form only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جرد انحراف افتراضي (Exercise: inventory hypothetical drift)",
          en: "Exercise: inventory hypothetical drift",
        },
        prompt: {
          ar: "بيئة فيها منفذ 22 مفتوح للعالم يدويًا، وخادم إضافي بلا وسم، وقاعدة بيانات كبرت يدويًا. صنّف كل حالة: انحراف يُعتمد في الكود أم يُلغى، ولماذا؟",
          en: "An environment has port 22 opened to the world manually, an extra untagged server, and a database enlarged by hand. Classify each: drift to adopt into code or to revert, and why?",
        },
        requirements: {
          ar: [
            "قرار مبرر لكل حالة من الثلاث.",
            "ذكر أثر القرار على الخطة التالية.",
          ],
          en: [
            "A justified decision for each of the three cases.",
            "The effect of each decision on the next plan.",
          ],
        },
        hint: {
          ar: "الأمن أولًا: ما يفتح بابًا للعالم لا يُعتمد صامتًا أبدًا.",
          en: "Security first: what opens a door to the world is never adopted silently.",
        },
        solution: {
          language: "bash",
          code: "# Classify, then encode the decision\n# 1) SSH open to 0.0.0.0/0  -> REVERT in code (security), use bastion/VPN\n# 2) Untagged extra server  -> INVESTIGATE owner, then import or destroy\n# 3) DB enlarged for load   -> ADOPT: update instance class in code + review cost\nterraform plan   # must show exactly the decisions above, nothing else",
          explanation: {
            ar: "كل انحراف قرار صريح: اعتماد موثق أو إلغاء مقصود.",
            en: "Every drift is an explicit decision: documented adoption or deliberate revert.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم حالتك المرغوبة الأولى (Exercise: design your first desired state)",
          en: "Exercise: design your first desired state",
        },
        prompt: {
          ar: "اكتب وصفًا تصريحيًا لبيئة تدريب: شبكة، خادم ويب، قاعدة بيانات خاصة، ووسوم إلزامية. لا خطوات، فقط ما يجب أن يوجد.",
          en: "Write a declarative description of a training environment: network, web server, private database, mandatory tags. No steps, only what must exist.",
        },
        requirements: {
          ar: [
            "أربعة موارد على الأقل بخصائصها الأساسية.",
            "وسوم بيئة ومالك وإدارة على كل مورد.",
          ],
          en: [
            "At least four resources with their core properties.",
            "Environment, owner, and management tags on every resource.",
          ],
        },
        hint: {
          ar: "اسأل «ماذا أريد أن يوجد؟» لا «ما أول أمر أنفذه؟».",
          en: "Ask what should exist, not what command runs first.",
        },
        solution: {
          language: "hcl",
          code: 'resource "aws_vpc" "training" {\n  cidr_block = "10.10.0.0/16"\n  tags = { Environment = "training", Owner = "platform", ManagedBy = "terraform" }\n}\nresource "aws_instance" "web" {\n  ami           = "ami-0123456789abcdef0"\n  instance_type = "t3.micro"\n  tags = { Environment = "training", Owner = "platform", ManagedBy = "terraform" }\n}\nresource "aws_db_instance" "app" {\n  engine              = "postgres"\n  instance_class      = "db.t3.micro"\n  publicly_accessible = false\n  tags = { Environment = "training", Owner = "platform", ManagedBy = "terraform" }\n}',
          explanation: {
            ar: "حالة مرغوبة موصوفة لا خطوات منفذة؛ الأداة تحسب الفرق.",
            en: "A described desired state, not executed steps; the tool computes the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البنية ككود تجعل البنية مراجعة وسجلًا وقابلية إعادة.",
      "التصريحي يصف المرغوب والأداة تحسب الفرق والخطة.",
      "الانحراف اختلاف كود وواقع يجب حسمه صراحة.",
      "عدم التكرار المؤذي: تطبيق ثانٍ بلا تغييرات جديدة.",
      "الحلقة: كتابة ثم init ثم plan ثم apply ثم حالة.",
    ],
    takeawaysEn: [
      "IaC makes infrastructure reviewable, recorded, and reproducible.",
      "Declarative describes the desired; the tool computes diff and plan.",
      "Drift is a code-versus-reality gap to resolve explicitly.",
      "Idempotency: a second apply with no new changes.",
      "The loop: write, init, plan, apply, state.",
    ],
    glossary: [
      {
        term: "بنية تحتية ككود (Infrastructure as Code)",
        definition: {
          ar: "بنية تحتية ككود: إدارة البنية بملفات نصية مراجعة.",
          en: "Managing infrastructure through reviewed text files.",
        },
      },
      {
        term: "حالة مرغوبة (Desired State)",
        definition: {
          ar: "حالة مرغوبة: ما يجب أن يوجد في النهاية.",
          en: "What must exist in the end.",
        },
      },
      {
        term: "انحراف (Drift)",
        definition: {
          ar: "انحراف: اختلاف الواقع عن الكود.",
          en: "Reality differing from code.",
        },
      },
      {
        term: "عدم تكرار مؤذٍ (Idempotency)",
        definition: {
          ar: "عدم تكرار مؤذٍ: إعادة التطبيق بلا أثر إضافي.",
          en: "Re-applying with no extra effect.",
        },
      },
      {
        term: "مزود (Provider)",
        definition: {
          ar: "مزود: إضافة تتكلم مع سحابة أو خدمة.",
          en: "A plugin that talks to a cloud or service.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform demo: desired state, not steps\nterraform {\n  required_version = ">= 1.5"\n}\nresource "local_file" "hello" {\n  filename = "${path.module}/hello.txt"\n  content  = "Infrastructure as code: describe, plan, apply."\n}\noutput "file" { value = local_file.hello.filename }',
    quiz: [
      {
        questionAr:
          "فريق لا يستطيع إعادة بناء بيئة الإنتاج بعد حذفها خطأً، ولا يعرف إعداداتها. ما الجذر؟",
        questionEn:
          "A team cannot rebuild production after accidental deletion and does not know its settings. Root cause?",
        optionsAr: [
          "بنية يدوية بلا كود ولا سجل ولا قابلية إعادة",
          "الخادم ضعيف المواصفات",
          "الشبكة بطيئة",
          "عدد المهندسين قليل",
        ],
        optionsEn: [
          "Manual infrastructure with no code, record, or reproducibility",
          "Weak server specs",
          "Slow network",
          "Too few engineers",
        ],
        answer: 0,
        explanationAr:
          "غياب مصدر حقيقة نصي يجعل المعرفة في رؤوس ونقرات لا تُستعاد.",
        explanationEn:
          "Without a textual source of truth, knowledge lives in heads and clicks that cannot be restored.",
      },
      {
        questionAr:
          "طبّقت نفس الكود مرتين فلم يُنشأ أي مورد جديد في الثانية. هذه خاصية؟",
        questionEn:
          "You applied the same code twice and nothing new was created the second time. This property is?",
        optionsAr: [
          "الانحراف",
          "عدم التكرار المؤذي والتقارب نحو المرغوب",
          "الاستبدال",
          "التخزين المؤقت",
        ],
        optionsEn: [
          "Drift",
          "Idempotency and convergence to the desired state",
          "Replacement",
          "Caching",
        ],
        answer: 1,
        explanationAr:
          "التطبيق الثاني يجد الواقع مطابقًا للمرغوب فلا يفعل شيئًا.",
        explanationEn:
          "The second apply finds reality matching the desired state and does nothing.",
      },
      {
        questionAr:
          "زميل فتح منفذًا في اللوحة لإصلاح عاجل ولم يحدّث الكود. ماذا سيحدث غالبًا؟",
        questionEn:
          "A teammate opened a port in the console for an urgent fix and did not update code. What likely happens?",
        optionsAr: [
          "يُحفظ تلقائيًا في Git",
          "يختفي من الواقع فورًا",
          "يظهر انحرافًا في الخطة التالية وقد يُلغى بالتطبيق",
          "لا أثر له أبدًا",
        ],
        optionsEn: [
          "It is saved to Git automatically",
          "It vanishes from reality instantly",
          "It appears as drift in the next plan and may be reverted by apply",
          "It never has any effect",
        ],
        answer: 2,
        explanationAr:
          "الكود لا يعرف التعديل اليدوي؛ المقارنة التالية تكشفه انحرافًا.",
        explanationEn:
          "Code does not know the manual edit; the next comparison exposes it as drift.",
      },
      {
        questionAr: "خطة تعرض -/+ على قاعدة بيانات إنتاج. ما التصرف المهني؟",
        questionEn:
          "A plan shows -/+ on a production database. The professional action?",
        optionsAr: [
          "التطبيق فورًا فالاستبدال روتيني",
          "حذف ملف الحالة",
          "تجاهل الخطة إن كان الوقت متأخرًا",
          "إيقاف ومراجعة سبب الاستبدال وخطة هجرة البيانات قبل أي تطبيق",
        ],
        optionsEn: [
          "Apply immediately, replacement is routine",
          "Delete the state file",
          "Ignore the plan if it is late",
          "Stop, review why replacement happens and the data migration plan before any apply",
        ],
        answer: 3,
        explanationAr:
          "الاستبدال حذف وإعادة إنشاء؛ على قاعدة بيانات قد يعني فقدانًا وتوقفًا.",
        explanationEn:
          "Replacement is destroy and recreate; on a database it can mean loss and downtime.",
      },
    ],
  },
  {
    slug: "setup-first-resource",
    titleAr:
      "التثبيت وأول مورد: init وplan وapply وdestroy بأمان (Setup and your first resource)",
    titleEn:
      "Setup and your first resource: init, plan, apply, and destroy safely",
    summaryAr:
      "تثبيت Terraform وضبط إصداره، وإنشاء أول مشروع بمزودات محلية آمنة بلا كلفة سحابية، وفهم ما تفعله أوامر init وfmt وvalidate وplan وapply وdestroy وملف قفل المزودات (.terraform.lock.hcl) الذي يثبّت الإصدارات للفريق كله.",
    summaryEn:
      "Install Terraform with a pinned version, create a first project with safe local providers at zero cloud cost, and understand init, fmt, validate, plan, apply, destroy, and the provider lock file (.terraform.lock.hcl) that pins versions for the whole team.",
    duration: "55 دقيقة",
    source: "https://developer.hashicorp.com/terraform/cli/commands",
    prerequisitesAr: [
      "إتمام درس العقلية التصريحية وفهم الحلقة الأساسية.",
      "طرفية تعمل وصلاحية تثبيت أدوات على جهازك أو بيئة تدريب.",
      "لا حساب سحابي مطلوب في هذا الدرس إطلاقًا.",
    ],
    prerequisitesEn: [
      "The declarative mindset lesson and the core loop.",
      "A working terminal and permission to install tools, or a training environment.",
      "No cloud account required in this lesson at all.",
    ],
    objectivesAr: [
      "تثبيت Terraform والتحقق من إصداره وتثبيته للمشروع.",
      "إنشاء مشروع بمزودين محليين وإنشاء موارد حقيقية بلا كلفة.",
      "شرح ما يفعله init: مزودات ووحدات وخلفية وقفل إصدارات.",
      "استخدام fmt وvalidate وplan وapply وdestroy بالترتيب الصحيح.",
      "قراءة ملف الحالة الأول وفهم لماذا لا يُحرَّر يدويًا.",
    ],
    objectivesEn: [
      "Install Terraform, verify its version, and pin it for the project.",
      "Create a project with local providers and real resources at zero cost.",
      "Explain what init does: providers, modules, backend, version locking.",
      "Use fmt, validate, plan, apply, and destroy in the right order.",
      "Read the first state file and why it is never hand-edited.",
    ],
    explanationAr: [
      "التثبيت من المصدر الرسمي فقط: مدير حزم نظامك أو صفحة إصدارات HashiCorp، ثم terraform version للتحقق. الأهم من التثبيت تثبيت الإصدار داخل المشروع بكتلة required_version، لأن سلوك Terraform يتطور وإصدارًا مختلفًا على جهاز زميلك قد ينتج خطة مختلفة أو يرفض حالة كتبها إصدار أحدث. أدوات مثل tfenv أو mise تدير إصدارات متعددة لكل مشروع بهدوء.",
      "نبدأ بمزودين محليين آمنين: local لإنشاء ملفات، وrandom لتوليد قيم عشوائية ثابتة في الحالة. بهما تمارس الحلقة كاملة — خطة وتطبيق وتعديل وحذف — دون حساب سحابي أو فاتورة أو خطر. كل مفاهيم الدروس التالية تعمل بنفس الطريقة تمامًا عندما تستبدل المزود المحلي بمزود AWS أو Azure أو Google؛ الذي يتغير هو نوع المورد لا عقلية العمل.",
      "أمر terraform init يجهّز مجلد العمل: ينزّل المزودات المعلنة في required_providers إلى مجلد .terraform، ويجلب الوحدات الخارجية، ويهيئ الخلفية (Backend) حيث ستعيش الحالة. وينشئ أو يحدّث ملف القفل .terraform.lock.hcl الذي يسجل إصدارات المزودات وبصماتها بدقة؛ هذا الملف يُلتزم في Git ليعمل الفريق كله بنفس الإصدارات، بينما مجلد .terraform لا يُلتزم أبدًا.",
      "قبل أي خطة: terraform fmt لتنسيق موحد ينهي جدل الأسلوب، وterraform validate لفحص البنية والمراجع داخليًا دون اتصال بالسحابة. ثم plan للمعاينة وapply للتنفيذ وdestroy لحذف كل ما يديره المشروع عند انتهاء التجربة. ملف الحالة terraform.tfstate الذي يظهر بعد أول تطبيق هو ذاكرة Terraform: يربط كل مورد في الكود بمعرفه الحقيقي وخصائصه؛ تحريره يدويًا أو حذفه وهو يدير موارد حقيقية كارثة سنفصّلها في درس الحالة.",
    ],
    explanationEn: [
      "Install only from official sources: your system package manager or HashiCorp releases, then terraform version to verify. More important than installing is pinning the version inside the project with required_version, because Terraform evolves and a different version on a teammate's machine may produce a different plan or refuse state written by a newer release. Tools like tfenv or mise manage per-project versions quietly.",
      "We start with two safe local providers: local for files and random for stable random values stored in state. With them you practise the full loop — plan, apply, change, destroy — with no cloud account, bill, or risk. Every later concept works identically when you swap the local provider for AWS, Azure, or Google; what changes is the resource type, not the mindset.",
      "terraform init prepares the working directory: it downloads providers declared in required_providers into .terraform, fetches external modules, and initializes the backend where state will live. It creates or updates the lock file .terraform.lock.hcl recording exact provider versions and hashes; commit this file to Git so the whole team uses identical versions, while the .terraform directory is never committed.",
      "Before any plan: terraform fmt for uniform formatting that ends style debates, and terraform validate to check structure and references internally with no cloud contact. Then plan to preview, apply to execute, and destroy to remove everything the project manages when the experiment ends. The terraform.tfstate file appearing after first apply is Terraform's memory: it maps each resource in code to its real ID and attributes; hand-editing or deleting it while it manages real resources is a disaster we detail in the state lesson.",
    ],
    sections: [
      {
        title: {
          ar: "أول مشروع آمن بلا سحابة (First safe project without cloud)",
          en: "First safe project without cloud",
        },
        paragraphs: {
          ar: [
            "أنشئ مجلدًا وملف main.tf يعلن إصدار Terraform والمزودين، ومورد ملف محلي محتواه يتضمن اسمًا عشوائيًا من مزود random. لاحظ أن مرجع random_pet.app.id داخل محتوى الملف يخلق اعتمادًا ضمنيًا: Terraform سينشئ الاسم أولًا ثم الملف، دون أن تأمره بترتيب. هذه هي قوة الرسم البياني للاعتماديات منذ أول مثال.",
            "شغّل init ثم plan واقرأ الخطة كاملة قبل apply: موردان للإنشاء وقيم بعضها «معروفة بعد التطبيق» لأن العشوائي لا يوجد بعد. بعد التطبيق افتح الملف المنشأ وملف الحالة وقارن المعرفات. ثم غيّر المحتوى وأعد الخطة لترى تعديلًا في مكانه، واحذف موردًا من الكود لترى خطة حذف، قبل destroy النهائي.",
          ],
          en: [
            "Create a directory and main.tf declaring the Terraform version and providers, plus a local file resource whose content embeds a random name from the random provider. Notice the reference random_pet.app.id inside the file content creates an implicit dependency: Terraform creates the name first, then the file, without you ordering steps. That is the dependency graph's power from the first example.",
            "Run init then plan and read the whole plan before apply: two resources to create, some values known after apply because the random value does not exist yet. After applying, open the created file and the state file and compare IDs. Then change the content and re-plan to see an in-place update, and remove a resource from code to see a destroy plan, before the final destroy.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'terraform {\n  required_version = ">= 1.5, < 2.0"\n  required_providers {\n    local  = { source = "hashicorp/local",  version = "~> 2.5" }\n    random = { source = "hashicorp/random", version = "~> 3.6" }\n  }\n}\n\nresource "random_pet" "app" {\n  length = 2\n}\n\nresource "local_file" "welcome" {\n  filename = "${path.module}/welcome.txt"\n  content  = "Welcome to ${random_pet.app.id} — built by Terraform."\n}\n\noutput "app_name" { value = random_pet.app.id }',
          explanation: {
            ar: "مشروع كامل آمن: مزودان محليان واعتماد ضمني ومخرج.",
            en: "A complete safe project: two local providers, an implicit dependency, and an output.",
          },
          expectedOutput: "Plan: 2 to add, 0 to change, 0 to destroy.",
        },
        table: {
          title: {
            ar: "جدول إرشاد: أي أمر ومتى؟ (Decision guide: which command when?)",
            en: "Decision guide: which command when?",
          },
          headers: {
            ar: ["الأمر", "ماذا يفعل", "متى"],
            en: ["Command", "What it does", "When"],
          },
          rows: [
            {
              cellsAr: [
                "terraform fmt",
                "تنسيق موحد للملفات",
                "قبل كل التزام، وآليًا في CI",
              ],
              cellsEn: [
                "terraform fmt",
                "Uniform file formatting",
                "Before every commit, automated in CI",
              ],
            },
            {
              cellsAr: [
                "terraform validate",
                "فحص بنية ومراجع داخلي",
                "بعد كل تعديل وقبل الخطة",
              ],
              cellsEn: [
                "terraform validate",
                "Internal structure and reference check",
                "After each edit, before planning",
              ],
            },
            {
              cellsAr: [
                "terraform plan",
                "معاينة الفرق دون تنفيذ",
                "قبل أي تطبيق، وفي طلبات السحب",
              ],
              cellsEn: [
                "terraform plan",
                "Preview the diff without executing",
                "Before any apply, and in pull requests",
              ],
            },
            {
              cellsAr: [
                "terraform apply",
                "تنفيذ الخطة وتحديث الحالة",
                "بعد مراجعة خطة مقروءة فقط",
              ],
              cellsEn: [
                "terraform apply",
                "Execute the plan and update state",
                "Only after reviewing a read plan",
              ],
            },
            {
              cellsAr: [
                "terraform destroy",
                "حذف كل ما يديره المشروع",
                "بيئات تجريبية منتهية فقط",
              ],
              cellsEn: [
                "terraform destroy",
                "Delete everything the project manages",
                "Finished experiment environments only",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قيود إصدار متشائمة (Tip: pessimistic version constraints)",
            en: "Tip: pessimistic version constraints",
          },
          body: {
            ar: "القيد ~> 3.6 يسمح بإصلاحات 3.x ولا يقفز إلى 4.0 كاسر؛ الترقية الكبرى قرار مراجع لا مفاجأة.",
            en: "The constraint ~> 3.6 allows 3.x fixes and never jumps to breaking 4.0; major upgrades are reviewed decisions, not surprises.",
          },
        },
      },
      {
        title: {
          ar: "ماذا يفعل init فعلًا ومتى تعيده؟ (What init really does and when to rerun it)",
          en: "What init really does and when to rerun it",
        },
        paragraphs: {
          ar: [
            "init ليس خطوة مرة واحدة: تعيده كلما أضفت مزودًا أو وحدة أو غيّرت الخلفية أو إصدارًا. هو آمن وقابل للتكرار، ويحدّث ملف القفل عند الحاجة. خطأ شائع: تعديل required_providers ثم تشغيل plan مباشرة فيشتكي Terraform أن المزود غير مثبت؛ الحل init لا حذف ملفات.",
            "ملف القفل يستحق احترامًا: يسجل بصمات تشفيرية للحزم المنزلة فيتحقق أن ما نزل على جهازك هو ما اعتمده الفريق، لا نسخة ملوثة. عند ترقية مزود عمدًا شغّل terraform init -upgrade وراجع فرق ملف القفل في طلب السحب كأي تغيير تبعية في أي لغة برمجة.",
          ],
          en: [
            "Init is not a one-time step: rerun it whenever you add a provider or module, or change backend or versions. It is safe and repeatable, updating the lock file as needed. A common error: editing required_providers then running plan directly, and Terraform complains the provider is not installed; the fix is init, not deleting files.",
            "The lock file deserves respect: it records cryptographic hashes of downloaded packages, verifying what landed on your machine is what the team approved, not a tampered copy. When upgrading a provider deliberately, run terraform init -upgrade and review the lock file diff in the pull request like any dependency change in any language.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "terraform init            # providers + modules + backend + lock file\nterraform fmt -recursive  # uniform style everywhere\nterraform validate        # structure OK? (no cloud contact)\nterraform plan -out=tfplan\nterraform apply tfplan    # apply exactly the reviewed plan file\ngit add .terraform.lock.hcl   # commit the lock, never .terraform/",
          explanation: {
            ar: "حفظ الخطة في ملف وتطبيقها كما هي يمنع انزلاق ما راجعته عما نُفذ.",
            en: "Saving the plan to a file and applying it as-is prevents drift between what you reviewed and what ran.",
          },
          expectedOutput:
            "Apply complete! Resources: 2 added, 0 changed, 0 destroyed.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تلتزم .terraform ولا الحالة المحلية (Warning: never commit .terraform or local state)",
            en: "Warning: never commit .terraform or local state",
          },
          body: {
            ar: "مجلد .terraform ضخم وقابل لإعادة التنزيل، والحالة قد تحوي أسرارًا؛ كلاهما في .gitignore دائمًا.",
            en: "The .terraform directory is huge and re-downloadable, and state may contain secrets; both belong in .gitignore always.",
          },
        },
      },
      {
        title: {
          ar: "قراءة أول حالة دون لمسها (Reading your first state without touching it)",
          en: "Reading your first state without touching it",
        },
        paragraphs: {
          ar: [
            "افتح terraform.tfstate كنص JSON ولاحظ: إصدار الحالة، ورقم تسلسل يزداد مع كل كتابة، ومعرف نسب (Lineage) يميز هذه الحالة عن غيرها، ولكل مورد عنوانه ومعرفه الحقيقي وخصائصه كاملة. لهذا تستطيع الخطة أن تقارن ثلاثيًا: الكود المرغوب، والحالة المسجلة، والواقع بعد التحديث من السحابة.",
            "القاعدة الذهبية منذ الآن: الحالة تُقرأ للفهم وتُدار بأوامر Terraform فقط، لا بمحرر نصوص. تعديل يدوي واحد قد يجعل Terraform ينسى موردًا حقيقيًا فيتركه يتيمًا يكلف مالًا، أو يعتقد أن موردًا موجود وهو محذوف. في درس الحالة نتعلم الأوامر الآمنة للجراحة عند الضرورة.",
          ],
          en: [
            "Open terraform.tfstate as JSON text and notice: the state version, a serial number increasing with every write, a lineage ID distinguishing this state from others, and for each resource its address, real ID, and full attributes. That is how a plan compares three ways: desired code, recorded state, and reality after refreshing from the cloud.",
            "The golden rule from now: state is read for understanding and managed only through Terraform commands, never a text editor. One manual edit can make Terraform forget a real resource, leaving an orphan that costs money, or believe a deleted resource exists. In the state lesson we learn the safe surgical commands for when they are truly needed.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "terraform state list                 # addresses Terraform manages\nterraform state show random_pet.app  # recorded attributes of one resource\nterraform output                     # declared outputs and their values\nterraform show                       # full state in human-readable form",
          explanation: {
            ar: "أوامر قراءة آمنة للحالة بدل فتح الملف وتحريره.",
            en: "Safe read commands for state instead of opening and editing the file.",
          },
          expectedOutput: "random_pet.app\nlocal_file.welcome",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: معروف بعد التطبيق (Note: known after apply)",
            en: "Note: known after apply",
          },
          body: {
            ar: "قيم يولّدها المزود كالمعرفات والعشوائي تظهر في الخطة كغير معروفة بعد؛ هذا طبيعي لا نقص معلومات.",
            en: "Provider-generated values like IDs and randoms appear in plans as unknown yet; that is normal, not missing information.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: apply دون plan محفوظ في بيئة مشتركة (Mistake: apply without a saved plan in shared environments)",
          en: "Mistake: apply without a saved plan in shared environments",
        },
        body: {
          ar: "بين مراجعتك وتنفيذك قد يتغير الواقع؛ ملف الخطة يثبّت ما راجعته بالضبط.",
          en: "Between your review and execution reality may change; a plan file pins exactly what you reviewed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف ملف الحالة لبدء نظيف (Mistake: deleting state for a clean start)",
          en: "Mistake: deleting state for a clean start",
        },
        body: {
          ar: "الموارد الحقيقية لا تختفي بحذف ذاكرة Terraform؛ تصبح يتيمة غير مدارة وتُنشأ نسخ مكررة فوقها.",
          en: "Real resources do not vanish when you delete Terraform's memory; they become unmanaged orphans and duplicates get created above them.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: إصدارات حرة بلا قيود (Mistake: unconstrained versions)",
          en: "Mistake: unconstrained versions",
        },
        body: {
          ar: "بلا required_version وقيود مزودات وملف قفل، كل جهاز يبني بعالم مختلف وتظهر فروق غامضة.",
          en: "Without required_version, provider constraints, and a lock file, every machine builds in a different world and mysterious diffs appear.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دورة حياة كاملة (Exercise: a full lifecycle)",
          en: "Exercise: a full lifecycle",
        },
        prompt: {
          ar: "أنشئ المشروع المحلي، طبّقه، غيّر طول الاسم العشوائي، لاحظ الاستبدال في الخطة، ثم دمّر كل شيء وتحقق من اختفاء الملف.",
          en: "Create the local project, apply it, change the random name length, observe replacement in the plan, then destroy everything and verify the file is gone.",
        },
        requirements: {
          ar: [
            "خطة مقروءة قبل كل تطبيق.",
            "تفسير لماذا استُبدل الاسم ولم يُعدَّل في مكانه.",
          ],
          en: [
            "A read plan before every apply.",
            "An explanation of why the name was replaced, not updated in place.",
          ],
        },
        hint: {
          ar: "بعض الخصائص لا تتغير في مكانها فتفرض إعادة إنشاء المورد.",
          en: "Some attributes cannot change in place and force resource recreation.",
        },
        solution: {
          language: "bash",
          code: "terraform init && terraform plan && terraform apply\n# edit: length = 3  in random_pet.app\nterraform plan    # -/+ replace: a new name must be generated\nterraform apply\nterraform destroy # removes file + name; welcome.txt disappears",
          explanation: {
            ar: "دورة كاملة: إنشاء واستبدال وحذف بمزودات آمنة.",
            en: "A full cycle: create, replace, destroy with safe providers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: .gitignore صحيح من اليوم الأول (Exercise: a correct .gitignore from day one)",
          en: "Exercise: a correct .gitignore from day one",
        },
        prompt: {
          ar: "اكتب .gitignore لمشروع Terraform يمنع تسرب الحالة والأسرار والخطط، ويبقي ملف القفل ملتزمًا.",
          en: "Write a .gitignore for a Terraform project preventing state, secret, and plan leaks, while keeping the lock file committed.",
        },
        requirements: {
          ar: [
            "استبعاد .terraform والحالة وملفات tfvars الحساسة.",
            "عدم استبعاد .terraform.lock.hcl.",
          ],
          en: [
            "Exclude .terraform, state, and sensitive tfvars files.",
            "Do not exclude .terraform.lock.hcl.",
          ],
        },
        hint: {
          ar: "ملف القفل تبعية فريق؛ الحالة ذاكرة حساسة.",
          en: "The lock file is a team dependency; state is sensitive memory.",
        },
        solution: {
          language: "bash",
          code: ".terraform/\n*.tfstate\n*.tfstate.*\n*.tfplan\ncrash.log\n*.auto.tfvars\n# keep: .terraform.lock.hcl  (committed on purpose)",
          explanation: {
            ar: "قواعد تمنع أخطر تسربين: حالة فيها أسرار وخطط فيها قيم.",
            en: "Rules preventing the two worst leaks: state with secrets and plans with values.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ثبّت إصدار Terraform والمزودات وملف القفل للفريق.",
      "المزودات المحلية تتيح ممارسة كاملة بلا كلفة أو خطر.",
      "init يجهز المزودات والوحدات والخلفية ويعاد عند التغيير.",
      "fmt وvalidate قبل plan، وخطة محفوظة قبل apply.",
      "الحالة ذاكرة تُقرأ ولا تُحرَّر يدويًا أبدًا.",
    ],
    takeawaysEn: [
      "Pin Terraform, providers, and the lock file for the team.",
      "Local providers allow full practice with no cost or risk.",
      "Init prepares providers, modules, backend; rerun on change.",
      "fmt and validate before plan; a saved plan before apply.",
      "State is memory to read, never to hand-edit.",
    ],
    glossary: [
      {
        term: "ملف القفل (Lock File)",
        definition: {
          ar: "ملف القفل: إصدارات مزودات وبصماتها الدقيقة.",
          en: "Exact provider versions and their hashes.",
        },
      },
      {
        term: "خلفية (Backend)",
        definition: {
          ar: "خلفية: مكان تخزين الحالة وطريقة قفلها.",
          en: "Where state is stored and how it locks.",
        },
      },
      {
        term: "تنسيق (fmt)",
        definition: {
          ar: "تنسيق: أسلوب موحد آلي لملفات HCL.",
          en: "Automated uniform style for HCL files.",
        },
      },
      {
        term: "تحقق (Validate)",
        definition: {
          ar: "تحقق: فحص بنية ومراجع دون تنفيذ.",
          en: "Structure and reference check without execution.",
        },
      },
      {
        term: "حذف شامل (Destroy)",
        definition: {
          ar: "حذف شامل: إزالة كل ما يديره المشروع.",
          en: "Removing everything the project manages.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform demo: safe local providers\nterraform {\n  required_providers {\n    random = { source = "hashicorp/random", version = "~> 3.6" }\n    local  = { source = "hashicorp/local",  version = "~> 2.5" }\n  }\n}\nresource "random_pet" "app" { length = 2 }\nresource "local_file" "welcome" {\n  filename = "${path.module}/welcome.txt"\n  content  = "Welcome to ${random_pet.app.id}"\n}',
    quiz: [
      {
        questionAr:
          "أضفت مزودًا جديدًا ثم شغّلت plan فاشتكى أن المزود غير مثبت. الحل؟",
        questionEn:
          "You added a provider then ran plan and it complained the provider is not installed. The fix?",
        optionsAr: [
          "حذف ملف الحالة",
          "تشغيل terraform init لتنزيل المزود وتحديث القفل",
          "حذف ملف القفل",
          "إعادة تثبيت Terraform",
        ],
        optionsEn: [
          "Delete the state file",
          "Run terraform init to download the provider and update the lock",
          "Delete the lock file",
          "Reinstall Terraform",
        ],
        answer: 1,
        explanationAr: "init هو من يجلب المزودات المعلنة إلى مجلد العمل.",
        explanationEn:
          "Init is what fetches declared providers into the working directory.",
      },
      {
        questionAr:
          "أي ملف يجب التزامه في Git ليعمل الفريق بنفس إصدارات المزودات؟",
        questionEn:
          "Which file must be committed so the team uses identical provider versions?",
        optionsAr: [
          "terraform.tfstate",
          "مجلد .terraform كاملًا",
          ".terraform.lock.hcl",
          "ملف الخطة tfplan",
        ],
        optionsEn: [
          "terraform.tfstate",
          "The whole .terraform directory",
          ".terraform.lock.hcl",
          "The tfplan file",
        ],
        answer: 2,
        explanationAr:
          "ملف القفل يسجل الإصدارات والبصمات؛ الحالة والخطط حساسة ومحلية.",
        explanationEn:
          "The lock file records versions and hashes; state and plans are sensitive and local.",
      },
      {
        questionAr: "لماذا تحفظ الخطة في ملف قبل التطبيق في بيئة مشتركة؟",
        questionEn:
          "Why save the plan to a file before applying in a shared environment?",
        optionsAr: [
          "لتسريع التنفيذ",
          "لإخفاء الخطة عن الفريق",
          "لأن apply لا يعمل دون ملف",
          "لتطبيق ما راجعته بالضبط دون انزلاق بسبب تغير الواقع",
        ],
        optionsEn: [
          "To speed execution",
          "To hide the plan from the team",
          "Because apply cannot work without a file",
          "To apply exactly what you reviewed with no drift from changing reality",
        ],
        answer: 3,
        explanationAr: "ملف الخطة يثبّت القرار المراجع ويمنع تنفيذ فرق لم تره.",
        explanationEn:
          "A plan file pins the reviewed decision and prevents executing an unseen diff.",
      },
      {
        questionAr: "غيّرت خاصية لا تتغير في مكانها فعرضت الخطة -/+. ماذا يعني؟",
        questionEn:
          "You changed an attribute that cannot change in place and the plan shows -/+. Meaning?",
        optionsAr: [
          "استبدال: حذف المورد وإعادة إنشائه بقيمة جديدة",
          "تعديل بسيط في المكان",
          "خطأ في Terraform",
          "حذف نهائي بلا إعادة",
        ],
        optionsEn: [
          "Replacement: destroy the resource and recreate it with the new value",
          "A simple in-place update",
          "A Terraform bug",
          "Permanent deletion with no recreation",
        ],
        answer: 0,
        explanationAr: "بعض الخصائص جوهرية لهوية المورد فتفرض إعادة إنشاء.",
        explanationEn:
          "Some attributes are core to resource identity and force recreation.",
      },
    ],
  },
  {
    slug: "hcl-syntax-blocks",
    titleAr:
      "لغة HCL: الكتل والوسائط والبيانات الوصفية (HCL: blocks, arguments, and meta-arguments)",
    titleEn: "HCL: blocks, arguments, and meta-arguments",
    summaryAr:
      "تشريح لغة إعداد HashiCorp ‏(HCL): الكتل (Blocks) بأنواعها ووسومها، والوسائط (Arguments) والتعبيرات، والكتل المتداخلة، والبيانات الوصفية (Meta-arguments) المشتركة مثل count وfor_each وdepends_on وlifecycle، مع أدوات fmt وvalidate وconsole لاستكشاف اللغة تفاعليًا.",
    summaryEn:
      "Anatomy of HashiCorp Configuration Language (HCL): blocks with their types and labels, arguments and expressions, nested blocks, and shared meta-arguments such as count, for_each, depends_on, and lifecycle, with fmt, validate, and console to explore the language interactively.",
    duration: "55 دقيقة",
    source:
      "https://developer.hashicorp.com/terraform/language/syntax/configuration",
    prerequisitesAr: [
      "إنشاء أول مشروع وتشغيل الحلقة الأساسية بنجاح.",
      "راحة مع JSON أو YAML كصيغ إعداد منظمة.",
      "فهم أن المورد وحدة البناء الأساسية في Terraform.",
    ],
    prerequisitesEn: [
      "A first project created and the core loop run successfully.",
      "Comfort with JSON or YAML as structured configuration formats.",
      "Understanding that the resource is Terraform's basic building block.",
    ],
    objectivesAr: [
      "تفكيك أي كتلة HCL إلى نوع ووسوم وجسم ووسائط.",
      "التمييز بين الأنواع الأساسية: terraform وprovider وresource وdata وvariable وoutput وlocals وmodule.",
      "قراءة الكتل المتداخلة وتمييزها عن وسائط القوائم والخرائط.",
      "تعريف البيانات الوصفية المشتركة وأين يجوز استخدامها.",
      "استخدام console لتقييم التعبيرات واستكشاف القيم.",
    ],
    objectivesEn: [
      "Decompose any HCL block into type, labels, body, and arguments.",
      "Distinguish core block types: terraform, provider, resource, data, variable, output, locals, module.",
      "Read nested blocks and distinguish them from list and map arguments.",
      "Define shared meta-arguments and where each may be used.",
      "Use console to evaluate expressions and explore values.",
    ],
    explanationAr: [
      "لغة HCL مصممة لتُقرأ كإعداد لا كبرنامج: كتل (Blocks) لها نوع ووسوم اختيارية وجسم بين قوسين، وداخل الجسم وسائط (Arguments) بصيغة اسم = قيمة، وكتل متداخلة تصف أجزاء فرعية. مثال resource aws_instance web: النوع resource، والوسمان نوع المورد واسمه المحلي، والجسم خصائصه. العنوان الكامل aws_instance.web هو هوية المورد داخل المشروع والحالة.",
      "الأنواع الأساسية ثمانية تحفظها عن ظهر قلب: terraform لإعدادات الأداة والإصدارات والخلفية، وprovider لضبط الاتصال بسحابة، وresource لإنشاء وإدارة شيء، وdata لقراءة شيء موجود دون إدارته، وvariable لمدخلات قابلة للضبط، وoutput لمخرجات معلنة، وlocals لقيم محسوبة داخلية، وmodule لاستدعاء مجموعة موارد جاهزة. كل درس لاحق تعمق في واحد منها.",
      "البيانات الوصفية (Meta-arguments) وسائط خاصة يفهمها Terraform نفسه لا المزود، وتعمل مع أي مورد: count وfor_each لتكرار المورد، وdepends_on لفرض ترتيب صريح، وprovider لاختيار نسخة مزود بديلة، وlifecycle لقواعد الحذف والاستبدال والتجاهل. تمييزها عن وسائط المزود مهم: خطأ إملائي في وسيط مزود قد يُرفض، أما البيانات الوصفية فتغيّر سلوك الأداة ذاتها.",
      "القيم في HCL غنية الأنواع: نصوص بقوالب ${}، وأعداد، وقيم منطقية، وقوائم [ ]، وخرائط { }، ومجموعات وكائنات بأنواع مركبة سنفصلها مع المتغيرات. التعليقات بـ# أو //، والملفات كلها في المجلد تُقرأ كإعداد واحد مهما توزعت، فتنظيم الملفات للبشر لا للأداة: main.tf وvariables.tf وoutputs.tf وproviders.tf عرف شائع لا قانون.",
    ],
    explanationEn: [
      "HCL is designed to read as configuration, not a program: blocks have a type, optional labels, and a body in braces; inside the body are arguments as name = value, and nested blocks describing sub-parts. In resource aws_instance web: the type is resource, the labels are the resource type and its local name, and the body holds its attributes. The full address aws_instance.web is the resource's identity in project and state.",
      "Eight core types to know by heart: terraform for tool settings, versions, and backend; provider to configure a cloud connection; resource to create and manage something; data to read something existing without managing it; variable for tunable inputs; output for declared results; locals for internal computed values; and module to call a ready-made resource group. Each later lesson deepens one of them.",
      "Meta-arguments are special arguments Terraform itself understands, not the provider, working with any resource: count and for_each to repeat a resource, depends_on to force explicit order, provider to choose an alternate provider configuration, and lifecycle for destroy, replacement, and ignore rules. Distinguishing them from provider arguments matters: a typo in a provider argument may be rejected, while meta-arguments change the tool's own behaviour.",
      "HCL values are richly typed: strings with ${} templates, numbers, booleans, lists [ ], maps { }, and sets and objects with compound types we detail with variables. Comments use # or //, and all files in a directory are read as one configuration however they are split, so file organization serves humans, not the tool: main.tf, variables.tf, outputs.tf, providers.tf is common convention, not law.",
    ],
    sections: [
      {
        title: {
          ar: "تشريح كتلة مورد كاملة (Anatomy of a complete resource block)",
          en: "Anatomy of a complete resource block",
        },
        paragraphs: {
          ar: [
            "اقرأ المثال طبقة طبقة: كتلة resource بوسمين، وسائط بسيطة، وكتلة متداخلة ebs_block_device، ووسيط خريطة tags، وبيانات وصفية lifecycle. لاحظ أن الكتل المتداخلة بلا علامة يساوي بينما الوسائط بها؛ هذا الفرق البصري الصغير يمنع أخطاء كثيرة عند قراءة إعدادات الآخرين أو توليدها من الوثائق.",
            "وثائق كل مزود تعرض لكل مورد: الوسائط المطلوبة والاختيارية، والكتل المتداخلة، والخصائص المحسوبة التي يرجعها المزود بعد الإنشاء كالمعرف والعنوان. مهارة قراءة صفحة مورد في الوثائق وتحويلها إلى كتلة صحيحة هي المهارة اليومية الأولى لمهندس Terraform، أكثر من حفظ أي خاصية.",
          ],
          en: [
            "Read the example layer by layer: a resource block with two labels, simple arguments, a nested ebs_block_device block, a tags map argument, and lifecycle meta-arguments. Notice nested blocks have no equals sign while arguments do; this small visual difference prevents many errors when reading others' configurations or generating from documentation.",
            "Each provider's documentation shows for every resource: required and optional arguments, nested blocks, and computed attributes the provider returns after creation such as ID and address. Reading a resource page and turning it into a correct block is a Terraform engineer's first daily skill, more than memorizing any attribute.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'resource "aws_instance" "web" {          # type + labels = address aws_instance.web\n  ami           = "ami-0123456789abcdef0" # argument (name = value)\n  instance_type = "t3.micro"\n  monitoring    = true\n\n  ebs_block_device {                      # nested block (no equals sign)\n    volume_size = 20\n    encrypted   = true\n  }\n\n  tags = { Name = "web", Environment = "prod" }  # map argument\n\n  lifecycle {                             # meta-argument block\n    prevent_destroy = true\n  }\n}',
          explanation: {
            ar: "كتلة واحدة تجمع الوسائط والتداخل والخرائط والبيانات الوصفية.",
            en: "One block combining arguments, nesting, maps, and a meta-argument.",
          },
          expectedOutput: "aws_instance.web will be created",
        },
        table: {
          title: {
            ar: "جدول إرشاد: أي نوع كتلة لمهمتك؟ (Decision guide: which block type for your task?)",
            en: "Decision guide: which block type for your task?",
          },
          headers: {
            ar: ["المهمة", "الكتلة", "مثال"],
            en: ["Task", "Block", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "إنشاء وإدارة شيء",
                "resource",
                "خادم، شبكة، قاعدة بيانات",
              ],
              cellsEn: [
                "Create and manage something",
                "resource",
                "Server, network, database",
              ],
            },
            {
              cellsAr: [
                "قراءة موجود دون إدارته",
                "data",
                "أحدث صورة نظام، شبكة قائمة",
              ],
              cellsEn: [
                "Read existing without managing",
                "data",
                "Latest OS image, existing network",
              ],
            },
            {
              cellsAr: [
                "قيمة يضبطها المستدعي",
                "variable",
                "حجم الخادم، اسم البيئة",
              ],
              cellsEn: [
                "A caller-tuned value",
                "variable",
                "Server size, environment name",
              ],
            },
            {
              cellsAr: [
                "قيمة محسوبة داخليًا",
                "locals",
                "اسم مركب، وسوم مشتركة",
              ],
              cellsEn: [
                "An internally computed value",
                "locals",
                "Composed name, shared tags",
              ],
            },
            {
              cellsAr: [
                "نتيجة تعلنها للخارج",
                "output",
                "عنوان الخدمة، معرف الشبكة",
              ],
              cellsEn: [
                "A result you publish outward",
                "output",
                "Service address, network ID",
              ],
            },
            {
              cellsAr: [
                "مجموعة موارد قابلة لإعادة الاستخدام",
                "module",
                "وحدة شبكة قياسية للفريق",
              ],
              cellsEn: [
                "A reusable resource group",
                "module",
                "The team's standard network module",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: العنوان هوية لا اسم عرض (Note: the address is identity, not a display name)",
            en: "Note: the address is identity, not a display name",
          },
          body: {
            ar: "تغيير الوسم المحلي web إلى api يجعل Terraform يرى موردًا جديدًا وآخر للحذف ما لم تستخدم كتلة moved.",
            en: "Renaming the local label web to api makes Terraform see a new resource and one to destroy unless you use a moved block.",
          },
        },
      },
      {
        title: {
          ar: "البيانات الوصفية: مفاتيح الأداة نفسها (Meta-arguments: the tool's own switches)",
          en: "Meta-arguments: the tool's own switches",
        },
        paragraphs: {
          ar: [
            "خمسة مفاتيح تحكم سلوك Terraform مع أي مورد مهما كان مزوده. count وfor_each يحوّلان كتلة واحدة إلى نسخ متعددة بعناوين مفهرسة أو مفتاحية. depends_on يضيف حافة اعتماد صريحة عندما لا يوجد مرجع طبيعي. provider يوجّه المورد إلى إعداد مزود بديل كمنطقة أخرى. lifecycle يضبط قواعد الاستبدال والحذف والتجاهل.",
            "لأنها مفاتيح أداة، أخطاؤها خطيرة بصمت: depends_on زائد يبطئ ويعقّد الرسم، وignore_changes واسع يخفي انحرافًا حقيقيًا، وprevent_destroy يمنع الحذف حتى المشروع عند تفكيك بيئة. كل مفتاح له درس أو قسم لاحق؛ هنا يكفي أن تميزها بصريًا وتعرف أنها ليست خصائص سحابية.",
          ],
          en: [
            "Five switches control Terraform's behaviour with any resource whatever its provider. count and for_each turn one block into many instances with indexed or keyed addresses. depends_on adds an explicit dependency edge when no natural reference exists. provider routes a resource to an alternate provider configuration such as another region. lifecycle sets replacement, destroy, and ignore rules.",
            "Because they are tool switches, their misuse is quietly dangerous: excess depends_on slows and tangles the graph, broad ignore_changes hides real drift, and prevent_destroy blocks even legitimate teardown. Each switch gets a later lesson or section; here it suffices to recognize them visually and know they are not cloud attributes.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'resource "aws_s3_bucket" "logs" {\n  bucket = "sanad-logs-prod"\n\n  lifecycle {\n    prevent_destroy = true        # refuse any plan that deletes this\n    ignore_changes  = [tags]      # tags managed elsewhere; do not fight\n  }\n}\n\nresource "aws_instance" "app" {\n  # ... attributes ...\n  depends_on = [aws_s3_bucket.logs]  # explicit order, no natural reference\n}',
          explanation: {
            ar: "بيانات وصفية تحمي موردًا حساسًا وتفرض ترتيبًا صريحًا.",
            en: "Meta-arguments protecting a sensitive resource and forcing explicit order.",
          },
          expectedOutput:
            "Error: Instance cannot be destroyed (prevent_destroy)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: depends_on آخر الحلول (Warning: depends_on is a last resort)",
            en: "Warning: depends_on is a last resort",
          },
          body: {
            ar: "المراجع الطبيعية بين الموارد تبني الترتيب تلقائيًا؛ depends_on لما لا مرجع له فقط كسياسات IAM الخفية الأثر.",
            en: "Natural references between resources build order automatically; depends_on is only for what has no reference, like IAM policies with hidden effect.",
          },
        },
      },
      {
        title: {
          ar: "الكونسول: مختبر اللغة التفاعلي (Console: the interactive language lab)",
          en: "Console: the interactive language lab",
        },
        paragraphs: {
          ar: [
            "أمر terraform console يفتح جلسة تقييم تعبيرات داخل سياق مشروعك: جرّب دوال، وافحص قيم متغيرات ومخرجات وخصائص موارد من الحالة، قبل كتابتها في ملفات. هو أسرع طريقة لتعلم دالة جديدة أو تشخيص تعبير معقد دون دورة plan كاملة، خاصة مع دوال النصوص والخرائط والشبكات.",
            "استخدمه أيضًا لاستكشاف ما يعرفه Terraform عن مورد منشأ: اكتب عنوانه لترى كل خصائصه المسجلة. لكن تذكر أنه يقرأ الحالة الحالية؛ قيم موارد لم تُنشأ بعد غير موجودة فيه. الكونسول للاستكشاف والتعلم، لا لتعديل أي شيء؛ لا أوامر كتابة فيه أصلًا.",
          ],
          en: [
            "terraform console opens an expression-evaluation session inside your project context: try functions and inspect variable values, outputs, and resource attributes from state before writing them into files. It is the fastest way to learn a new function or debug a complex expression without a full plan cycle, especially string, map, and network functions.",
            "Use it also to explore what Terraform knows about a created resource: type its address to see all recorded attributes. But remember it reads current state; values of not-yet-created resources do not exist there. Console is for exploration and learning, never modification; it has no write commands at all.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '$ terraform console\n> upper("sanad")\n"SANAD"\n> cidrsubnet("10.0.0.0/16", 8, 3)\n"10.0.3.0/24"\n> merge({a=1}, {b=2})\n{ "a" = 1, "b" = 2 }\n> random_pet.app.id\n"happy-otter"',
          explanation: {
            ar: "تقييم فوري للدوال والقيم داخل سياق المشروع.",
            en: "Instant evaluation of functions and values inside project context.",
          },
          expectedOutput: '"10.0.3.0/24"',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: جرّب في الكونسول قبل الملف (Tip: try in console before the file)",
            en: "Tip: try in console before the file",
          },
          body: {
            ar: "دقيقتان في الكونسول توفران دورات خطة فاشلة كثيرة عند تعلم دالة أو تعبير جديد.",
            en: "Two minutes in console save many failed plan cycles when learning a new function or expression.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: علامة يساوي قبل كتلة متداخلة (Mistake: equals sign before a nested block)",
          en: "Mistake: equals sign before a nested block",
        },
        body: {
          ar: "الكتل المتداخلة بلا يساوي والوسائط بها؛ الخلط بينهما أشهر خطأ بنية عند المبتدئين وتكشفه validate فورًا.",
          en: "Nested blocks have no equals and arguments do; confusing them is the most common beginner syntax error and validate catches it instantly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة تسمية وسم بلا moved (Mistake: renaming a label without moved)",
          en: "Mistake: renaming a label without moved",
        },
        body: {
          ar: "العنوان هوية في الحالة؛ إعادة التسمية الصامتة خطة حذف وإنشاء قد تدمر مورد إنتاج.",
          en: "The address is identity in state; a silent rename is a destroy-and-create plan that can kill a production resource.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: ملف واحد عملاق لكل شيء (Mistake: one giant file for everything)",
          en: "Mistake: one giant file for everything",
        },
        body: {
          ar: "الأداة لا تهتم لكن البشر يهتمون: قسّم بالموضوع والمسؤولية لمراجعة أسرع وصراعات دمج أقل.",
          en: "The tool does not care but humans do: split by topic and responsibility for faster review and fewer merge conflicts.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فكك كتلة غريبة (Exercise: decompose a foreign block)",
          en: "Exercise: decompose a foreign block",
        },
        prompt: {
          ar: "خذ أي مثال مورد من وثائق مزود وحدد: النوع والوسوم والوسائط والكتل المتداخلة والبيانات الوصفية والخصائص المحسوبة المتوقعة.",
          en: "Take any resource example from provider docs and identify: type, labels, arguments, nested blocks, meta-arguments, and expected computed attributes.",
        },
        requirements: {
          ar: [
            "تصنيف كل سطر في المثال.",
            "عنوان المورد الكامل كما سيظهر في الحالة.",
          ],
          en: [
            "Every line of the example classified.",
            "The full resource address as it will appear in state.",
          ],
        },
        hint: {
          ar: "ابحث عن علامات يساوي أولًا لتفصل الوسائط عن الكتل.",
          en: "Find equals signs first to separate arguments from blocks.",
        },
        solution: {
          language: "hcl",
          code: '# resource "aws_db_instance" "app"  -> type=resource labels=aws_db_instance, app\n#   engine = "postgres"            -> argument\n#   backup_window { ... }          -> nested block (illustrative)\n#   lifecycle { prevent_destroy }  -> meta-argument\n# address in state: aws_db_instance.app',
          explanation: {
            ar: "تفكيك منهجي لأي كتلة قبل نسخها إلى مشروعك.",
            en: "Methodical decomposition of any block before copying it into your project.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استكشف بالكونسول (Exercise: explore with console)",
          en: "Exercise: explore with console",
        },
        prompt: {
          ar: "في مشروعك المحلي قيّم خمسة تعبيرات: دالة نصية، دالة شبكة، دمج خريطتين، خاصية مورد منشأ، وتعبير شرطي.",
          en: "In your local project evaluate five expressions: a string function, a network function, a map merge, a created resource attribute, and a conditional.",
        },
        requirements: {
          ar: ["نتائج موثقة لكل تعبير.", "تفسير سطر واحد لما فعلته كل دالة."],
          en: [
            "Recorded results for each expression.",
            "A one-line explanation of what each function did.",
          ],
        },
        hint: {
          ar: "ابدأ بـhelp داخل الكونسول لترى ما هو متاح.",
          en: "Start with help inside console to see what is available.",
        },
        solution: {
          language: "bash",
          code: '$ terraform console\n> lower("PROD")                 # "prod"\n> cidrhost("10.0.1.0/24", 5)    # "10.0.1.5"\n> merge({env="prod"}, {team="platform"})\n> local_file.welcome.filename\n> true ? "yes" : "no"           # "yes"',
          explanation: {
            ar: "خمسة تعبيرات تغطي النص والشبكة والخرائط والحالة والشرط.",
            en: "Five expressions covering strings, networks, maps, state, and conditionals.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الكتلة نوع ووسوم وجسم؛ العنوان هوية في الحالة.",
      "ثمانية أنواع أساسية تغطي كل إعداد Terraform.",
      "البيانات الوصفية مفاتيح أداة لا خصائص سحابية.",
      "الكتل المتداخلة بلا يساوي والوسائط بها.",
      "الكونسول مختبر تعبيرات آمن للاستكشاف.",
    ],
    takeawaysEn: [
      "A block is type, labels, body; the address is state identity.",
      "Eight core types cover every Terraform configuration.",
      "Meta-arguments are tool switches, not cloud attributes.",
      "Nested blocks have no equals; arguments do.",
      "Console is a safe expression lab for exploration.",
    ],
    glossary: [
      {
        term: "كتلة (Block)",
        definition: {
          ar: "كتلة: وحدة إعداد بنوع ووسوم وجسم.",
          en: "A configuration unit with type, labels, and body.",
        },
      },
      {
        term: "وسيط (Argument)",
        definition: {
          ar: "وسيط: اسم = قيمة داخل كتلة.",
          en: "Name = value inside a block.",
        },
      },
      {
        term: "بيانات وصفية (Meta-argument)",
        definition: {
          ar: "بيانات وصفية: مفتاح يفهمه Terraform نفسه.",
          en: "A switch Terraform itself understands.",
        },
      },
      {
        term: "عنوان مورد (Resource Address)",
        definition: {
          ar: "عنوان مورد: هوية المورد في المشروع والحالة.",
          en: "A resource's identity in project and state.",
        },
      },
      {
        term: "خاصية محسوبة (Computed Attribute)",
        definition: {
          ar: "خاصية محسوبة: قيمة يرجعها المزود بعد الإنشاء.",
          en: "A value the provider returns after creation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform demo: block anatomy\nresource "random_string" "suffix" {\n  length  = 6\n  special = false\n  upper   = false\n}\nlocals {\n  bucket_name = "sanad-${random_string.suffix.result}"\n}\noutput "bucket_name" { value = local.bucket_name }',
    quiz: [
      {
        questionAr:
          "في resource aws_instance web ما العنوان الذي سيظهر في الحالة؟",
        questionEn:
          "In resource aws_instance web, what address appears in state?",
        optionsAr: [
          "web.aws_instance",
          "resource.web",
          "aws_instance.web",
          "aws_instance",
        ],
        optionsEn: [
          "web.aws_instance",
          "resource.web",
          "aws_instance.web",
          "aws_instance",
        ],
        answer: 2,
        explanationAr: "العنوان نوع المورد ثم اسمه المحلي مفصولين بنقطة.",
        explanationEn:
          "The address is resource type then local name separated by a dot.",
      },
      {
        questionAr: "أي مما يلي بيانات وصفية يفهمها Terraform نفسه لا المزود؟",
        questionEn:
          "Which of these is a meta-argument Terraform itself understands, not the provider?",
        optionsAr: [
          "instance_type",
          "ami",
          "tags",
          "lifecycle مع prevent_destroy",
        ],
        optionsEn: [
          "instance_type",
          "ami",
          "tags",
          "lifecycle with prevent_destroy",
        ],
        answer: 3,
        explanationAr:
          "lifecycle مفتاح أداة يعمل مع أي مورد؛ الباقي خصائص مزود.",
        explanationEn:
          "Lifecycle is a tool switch working with any resource; the rest are provider attributes.",
      },
      {
        questionAr:
          "تريد قراءة أحدث صورة نظام موجودة دون إدارتها أو حذفها. أي كتلة؟",
        questionEn:
          "You want to read the latest existing OS image without managing or deleting it. Which block?",
        optionsAr: ["data", "resource", "output", "locals"],
        optionsEn: ["data", "resource", "output", "locals"],
        answer: 0,
        explanationAr: "كتلة data تقرأ الموجود وتعرّض خصائصه دون ملكية.",
        explanationEn:
          "A data block reads existing things and exposes attributes without ownership.",
      },
      {
        questionAr:
          "أعدت تسمية وسم مورد إنتاج من web إلى api وطبّقت فورًا. الخطر؟",
        questionEn:
          "You renamed a production resource label from web to api and applied immediately. The danger?",
        optionsAr: [
          "لا خطر إطلاقًا",
          "خطة حذف للمورد القديم وإنشاء جديد بدل إعادة تسمية آمنة",
          "يتغير الاسم في السحابة فقط",
          "تتوقف الحالة عن العمل",
        ],
        optionsEn: [
          "No danger at all",
          "A destroy plan for the old resource and create for the new, instead of a safe rename",
          "Only the cloud name changes",
          "State stops working",
        ],
        answer: 1,
        explanationAr: "العنوان هوية؛ بلا moved يرى Terraform موردين مختلفين.",
        explanationEn:
          "The address is identity; without moved, Terraform sees two different resources.",
      },
    ],
  },
];
