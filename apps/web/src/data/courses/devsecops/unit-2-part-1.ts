import type { CourseLesson } from "@/data/course-types";

export const devsecopsUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "iac-scanning-checkov-tfsec",
    titleAr: "فحص البنية التحتية كشيفرة IaC: Checkov وtfsec من الصفر",
    titleEn:
      "Infrastructure as Code (IaC) Scanning: Checkov and tfsec from Zero",
    summaryAr:
      "البنية التحتية كشيفرة (Infrastructure as Code, IaC) تعني وصف خوادمك وشبكاتك بملفات مثل Terraform وKubernetes YAML. خطأ واحد فيها — مخزن مفتوح للعالم أو منفذ إدارة مكشوف — يصبح بنية حقيقية مكشوفة. تتعلم فحصها بCheckov وtfsec قبل النشر، وقراءة النتائج وإصلاحها، وقواعد مخصصة لفريقك.",
    summaryEn:
      "Infrastructure as code (IaC) describes servers and networks in files like Terraform and Kubernetes YAML. One mistake — a world-open storage bucket or exposed admin port — becomes real exposed infrastructure. You learn scanning it with Checkov and tfsec before deployment, reading and fixing findings, and custom team rules.",
    duration: "85 دقيقة",
    source: "https://www.checkov.io/",
    prerequisitesAr: [
      "فهم أن السحابة تدار بملفات إعداد قابلة للمراجعة في Git.",
      "دروس البوابات وSAST: فكرة فحص الشيفرة قبل التشغيل.",
    ],
    prerequisitesEn: [
      "Understanding cloud is managed by config files reviewable in Git.",
      "Gate and SAST lessons: scanning code before it runs.",
    ],
    objectivesAr: [
      "شرح IaC ولماذا خطأ إعداد فيها أخطر من خطأ شيفرة عادي.",
      "فحص Terraform وKubernetes YAML بCheckov وقراءة النتائج.",
      "إصلاح أشهر النتائج: تخزين عام، منافذ مكشوفة، تشفير غائب، جذري.",
      "دمج فحص IaC بوابة في طلب السحب قبل أي نشر.",
      "كتابة قاعدة مخصصة أو قمع موثق بحسب الحالة.",
    ],
    objectivesEn: [
      "Explain IaC and why a config mistake there outranks ordinary code bugs.",
      "Scan Terraform and Kubernetes YAML with Checkov and read findings.",
      "Fix classic findings: public storage, exposed ports, missing encryption, root.",
      "Gate IaC scanning in pull requests before any deployment.",
      "Write a custom rule or documented suppression as appropriate.",
    ],
    explanationAr: [
      "البنية التحتية كشيفرة (Infrastructure as Code, IaC) نقلت إدارة السحابة من نقرات في وحدة تحكم إلى ملفات نصية: Terraform يصف خوادم وشبكات ومخازن، وYAML يصف حاويات Kubernetes وخدماتها. المكسب مراجعة وتكرار وتاريخ؛ والخطر أن خطأ سطر واحد — قاعدة جدار ناري تفتح منفذ الإدارة للإنترنت كله، أو مخزن تخزين (Bucket) بصلاحية قراءة عامة — ينشر بنية مكشوفة فعلية بسرعة الأتمتة نفسها. تسريبات بيانات شهيرة كثيرة بدأت مخزنًا مفتوحًا لا ثغرة معقدة.",
      "فحص IaC هو SAST للبنية: أدوات مثل Checkov (من Bridgecrew/Palo Alto) وtfsec (اندمج لاحقًا في Trivy) تقرأ ملفات Terraform وKubernetes وDockerfile وCloudFormation وتقارنها بمئات قواعد أفضل الممارسات الأمنية: تشفير عند الراحة، سجلات تدقيق مفعلة، لا منافذ إدارة مفتوحة، حاويات غير جذرية بحدود موارد. كل نتيجة تحمل معرّف قاعدة وشرحًا وإصلاحًا مقترحًا، فتتحول مراجعة البنية من خبرة نادرة إلى بوابة آلية على كل طلب سحب.",
      "لكن القواعد العامة لا تعرف سياقك: مخزن عام مقصود لملفات موقع ثابت، أو منفذ مفتوح لخدمة عامة بطبيعتها. لذلك فرز وقمع موثق بجانب السطر بسبب وتاريخ، وقواعد مخصصة تعكس سياسات شركتك: كل مواردنا في منطقة معينة، وكل مخزن يحمل وسم مالك. الفاحص يعطيك الانضباط، والسياق البشري يعطيه الحكم.",
    ],
    explanationEn: [
      "Infrastructure as code (IaC) moved cloud management from console clicks to text files: Terraform describing servers, networks, and storage; YAML describing Kubernetes containers and services. The gain is review, repeatability, and history; the danger is that a one-line mistake — a firewall rule opening the admin port to the whole internet, or a storage bucket with public read — deploys actually-exposed infrastructure at automation speed. Many famous data leaks began as an open bucket, not a complex flaw.",
      "IaC scanning is SAST for infrastructure: tools like Checkov (Bridgecrew/Palo Alto) and tfsec (later merged into Trivy) read Terraform, Kubernetes, Dockerfile, and CloudFormation files against hundreds of security best-practice rules: encryption at rest, audit logging on, no open admin ports, non-root containers with resource limits. Each finding carries a rule ID, explanation, and suggested fix, turning infrastructure review from rare expertise into an automated gate on every pull request.",
      "But generic rules do not know your context: a deliberately public bucket for static website files, or an open port for an inherently public service. Hence triage and documented suppression beside the line with reason and date, plus custom rules encoding company policy: all resources in one region, every bucket tagged with an owner. The scanner gives discipline; human context gives judgment.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مخزن مفتوح ومنفذ مكشوف",
          en: "From zero: open bucket and exposed port",
        },
        paragraphs: {
          ar: [
            "مثال Terraform خطير بثلاثة أخطاء كلاسيكية: مخزن تخزين بقراءة عامة، قاعدة أمان تفتح منفذ SSH الإداري (22) للعالم كله ‎0.0.0.0/0‎، وغياب التشفير. اقرأه وحدد كل خطأ قبل رؤية الإصلاح: مهارة قراءة IaC بعين أمنية هي الدرس الحقيقي، والأداة تسرّعها ولا تستبدلها.",
            "ملاحظة صدق: لا Terraform ولا Checkov في بيئة الدرس؛ الأمثلة للقراءة الموجهة والمخرجات توضيحية الشكل، وستشغل الفاحص في تمرينك أو أنبوبك.",
          ],
          en: [
            "A dangerous Terraform example with three classic mistakes: a publicly readable storage bucket, a security rule opening the SSH admin port (22) to the whole world 0.0.0.0/0, and missing encryption. Read it and spot each mistake before seeing the fix: reading IaC with a security eye is the real lesson; the tool accelerates it, never replaces it.",
            "Honesty note: no Terraform or Checkov in the lesson environment; examples are for guided reading with illustrative output, and you will run the scanner in your exercise or pipeline.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            '# خطير: ثلاثة أخطاء كلاسيكية في Terraform\nresource "aws_s3_bucket" "data" {\n  bucket = "my-company-data"\n  acl    = "public-read"          # خطأ 1: قراءة عامة للعالم\n}\nresource "aws_security_group" "ssh" {\n  ingress {\n    from_port   = 22              # منفذ الإدارة SSH\n    to_port     = 22\n    cidr_blocks = ["0.0.0.0/0"]   # خطأ 2: مفتوح للإنترنت كله\n  }\n}\n# خطأ 3: لا تشفير عند الراحة ولا سجلات وصول للمخزن',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) acl عامة تجعل كل ملف في المخزن قابلًا للقراءة من أي غريب. (2) ‎0.0.0.0/0‎ تعني كل عناوين الإنترنت، فيتعرض منفذ الإدارة لمسح وهجمات تخمين دائمة. (3) غياب التشفير والسجلات يضاعف أثر أي تسرب ويعمي التحقيق.",
            en: "Line by line: (1) public ACL makes every bucket file readable by any stranger. (2) 0.0.0.0/0 means all internet addresses, exposing the admin port to constant scanning and guessing attacks. (3) missing encryption and logs multiply any leak's impact and blind investigation.",
          },
          expectedOutput:
            "# مخرجات توضيحية لCheckov (الأداة غير مثبّتة هنا):\n# CKV_AWS_20 مخزن بقراءة عامة — فشل\n# CKV_AWS_24 منفذ 22 مفتوح للعالم — فشل\n# CKV_AWS_19 تشفير غائب — فشل",
        },
        callout: {
          kind: "security",
          title: {
            ar: "المخزن العام أشهر أبواب التسريب",
            en: "The public bucket is the classic leak door",
          },
          body: {
            ar: "بيانات عملاء في مخزن مفتوح تُكتشف بمسح آلي بسيط لأسماء المخازن. اجعل الخاص هو الافتراضي، والعام قرارًا موثقًا استثنائيًا.",
            en: "Customer data in an open bucket is found by simple automated bucket-name scanning. Make private the default and public a documented exception.",
          },
        },
      },
      {
        title: {
          ar: "الإصلاح والفحص في الأنبوب",
          en: "The fix and pipeline scanning",
        },
        paragraphs: {
          ar: [
            "الإصلاح: مخزن خاص بحظر وصول عام وتشفير وسجلات، ومنفذ إدارة مقيد بعنوان مكتبك أو عبر مضيف قفز (Bastion) أو وصول بلا منافذ مفتوحة أصلًا. ثم بوابة Checkov في طلب السحب تفشل عند نتائج عالية، مع تقرير يعلق على الأسطر المخالفة فيرى المراجع الخطر في سياقه.",
            "ولKubernetes YAML قواعد موازية: حاوية جذرية، صلاحيات مفرطة، غياب حدود موارد، صورة بوسم latest. نفس الأداة ونفس البوابة تغطي ملفاتك كلها دفعة واحدة.",
          ],
          en: [
            "The fix: private bucket with public-access block, encryption, and logging; admin port restricted to your office address or via a bastion host or no-open-port access at all. Then a Checkov gate in the pull request failing on high findings, annotating offending lines so reviewers see danger in context.",
            "Kubernetes YAML has parallel rules: root containers, excessive privileges, missing resource limits, latest-tag images. The same tool and gate cover all your files at once.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# بوابة Checkov في الأنبوب على كل طلب سحب\n- name: فحص البنية التحتية كشيفرة\n  uses: bridgecrewio/checkov-action@v12\n  with:\n    directory: infra/          # مجلد ملفات البنية\n    framework: terraform,kubernetes\n    soft_fail: false           # فشل صلب = منع الدمج\n    output_format: cli",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) مجلد البنية وأطر الفحص. (2) soft_fail false يجعل النتائج مانعة لا تنبيهية. ابدأ به true أسبوعين للفرز ثم اقلبه مانعًا كما تعلمت في البوابات. لم يُشغّل هنا؛ المخرجات توضيحية.",
            en: "Line by line: (1) infrastructure directory and frameworks. (2) soft_fail false makes findings blocking, not advisory. Start true for two weeks of triage, then flip to blocking as learned in gates. Not run here; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: Passed 41, Failed 3 — الدمج ممنوع\n# كل فشل معلّق على سطره في طلب السحب مع إصلاح مقترح",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "افحص الخطة لا الملفات فقط",
            en: "Scan the plan, not only files",
          },
          body: {
            ar: "فحص خطة Terraform المنفذة (Plan) يكشف القيم النهائية بعد المتغيرات والوحدات، ما قد يخفيه فحص الملفات الخام وحده.",
            en: "Scanning the executed Terraform plan reveals final values after variables and modules, which raw-file scanning alone may hide.",
          },
        },
      },
      {
        title: {
          ar: "قمع موثق وقواعد مخصصة",
          en: "Documented suppression and custom rules",
        },
        paragraphs: {
          ar: [
            "مخزن موقع ثابت عام بقصد: قمع بجانب المورد بتعليق يحمل معرّف القاعدة وسببًا واسمًا وتاريخ مراجعة، فيراه كل قارئ ويراجعه الفاحص نفسه. قمع بلا سبب ثقب صامت؛ قمع موثق قرار هندسي قابل للتدقيق.",
            "وقاعدة مخصصة بسيطة بلغة YAML في Checkov تفرض وسم مالك على كل مخزن، فتتحول سياسة شركتك لبوابة آلية لا وثيقة منسية. ابدأ بقاعدة واحدة ذات قيمة واضحة واختبرها بمثالين كقواعد Semgrep تمامًا.",
          ],
          en: [
            "A deliberately public static-website bucket: suppression beside the resource with rule ID, reason, name, and review date, visible to every reader and the scanner itself. Suppression without reason is a silent hole; documented suppression is an auditable engineering decision.",
            "A simple custom Checkov YAML rule requiring an owner tag on every bucket turns company policy into an automated gate, not a forgotten document. Start with one clearly valuable rule and test it with two examples, exactly like Semgrep rules.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            '# قمع موثق: مخزن موقع ثابت عام بقصد ومراجعة دورية\nresource "aws_s3_bucket" "website" {\n  # checkov:skip=CKV_AWS_20:موقع ثابت عام بقصد، لا بيانات حساسة، مراجعة 2027-06\n  bucket = "my-public-website"\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق القمع بمعرّف القاعدة والسبب وتاريخ المراجعة بجانب المورد نفسه. (2) أي قارئ مستقبلي يفهم القرار وحدوده، وأي مدقق يراه. لم يُشغّل هنا؛ المخرجات توضيحية.",
            en: "Line by line: (1) suppression comment with rule ID, reason, and review date beside the resource itself. (2) any future reader understands the decision and its limits; any auditor sees it. Not run here; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: CKV_AWS_20 مُتخطاة بسبب موثق — لا فشل\n# بقية القواعد على المورد نفسه تعمل كالمعتاد",
        },
        callout: {
          kind: "note",
          title: {
            ar: "البنية المنشورة قد تنحرف عن الشيفرة",
            en: "Deployed infrastructure can drift from code",
          },
          body: {
            ar: "تعديل يدوي في وحدة التحكم يجعل الواقع مختلفًا عن ملفاتك المفحوصة. كشف الانحراف (Drift Detection) الدوري يكمل فحص الشيفرة.",
            en: "A manual console change makes reality differ from your scanned files. Periodic drift detection complements code scanning.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أشهر نتائج فحص IaC وإصلاحاتها",
          en: "Classic IaC findings and their fixes",
        },
        headers: {
          ar: ["النتيجة", "الخطر", "الإصلاح"],
          en: ["Finding", "Danger", "Fix"],
        },
        rows: [
          {
            cellsAr: [
              "مخزن تخزين عام",
              "تسريب بيانات بمسح آلي بسيط",
              "خاص + حظر وصول عام + تشفير",
            ],
            cellsEn: [
              "Public storage bucket",
              "Data leak by simple automated scanning",
              "Private + public-access block + encryption",
            ],
          },
          {
            cellsAr: [
              "منفذ إدارة مفتوح للعالم",
              "تخمين كلمات مرور ومسح دائم",
              "تقييد بعنوان أو مضيف قفز",
            ],
            cellsEn: [
              "Admin port open to world",
              "Password guessing, constant scanning",
              "Restrict by address or bastion",
            ],
          },
          {
            cellsAr: [
              "تشفير عند الراحة غائب",
              "بيانات مكشوفة عند تسرب الوسائط",
              "تفعيل تشفير مدار بالمفاتيح",
            ],
            cellsEn: [
              "No encryption at rest",
              "Data exposed if media leaks",
              "Enable managed-key encryption",
            ],
          },
          {
            cellsAr: [
              "حاوية جذرية بلا حدود موارد",
              "اختراق واسع واستنزاف موارد",
              "غير جذري + حدود معالج وذاكرة",
            ],
            cellsEn: [
              "Root container, no resource limits",
              "Broad breach, resource exhaustion",
              "Non-root + CPU/memory limits",
            ],
          },
          {
            cellsAr: [
              "سجلات تدقيق معطلة",
              "عمى عند التحقيق في حادث",
              "تفعيل سجلات وحفظ مركزي",
            ],
            cellsEn: [
              "Audit logging disabled",
              "Blind incident investigation",
              "Enable logs, central retention",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فحص بعد النشر لا قبله",
          en: "Scanning after deployment, not before",
        },
        body: {
          ar: "بنية مكشوفة منشورة ثم مفحوصة تعني نافذة تعرض حقيقية. البوابة في طلب السحب قبل أي تطبيق.",
          en: "Exposed infrastructure deployed then scanned means a real exposure window. The gate belongs in the pull request before any apply.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قمع واسع لإسكات الضجيج",
          en: "Broad suppression to silence noise",
        },
        body: {
          ar: "تعطيل قاعدة كاملة على المشروع يخفي مخازن حساسة مستقبلية. قمع بجانب المورد بسبب وتاريخ فقط.",
          en: "Disabling a whole rule project-wide hides future sensitive buckets. Suppress beside the resource with reason and date only.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تجاهل انحراف الواقع عن الشيفرة",
          en: "Ignoring drift between reality and code",
        },
        body: {
          ar: "ملفات نظيفة وبنية منشورة معدلة يدويًا بصمت أمان ورقي. كشف انحراف دوري ومقارنة بالخطة.",
          en: "Clean files with silently hand-modified deployed infrastructure is paper security. Periodic drift detection against the plan.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أصلح ملف Terraform خطيرًا",
          en: "Fix a dangerous Terraform file",
        },
        prompt: {
          ar: "أعد كتابة مثال الدرس الخطير آمنًا: مخزن خاص مشفر بسجلات، ومنفذ إدارة مقيد، وبرر كل سطر تغيير.",
          en: "Rewrite the lesson's dangerous example safely: private encrypted logged bucket, restricted admin port, justifying each changed line.",
        },
        requirements: {
          ar: [
            "مخزن خاص بتشفير وحظر عام",
            "منفذ مقيد بعنوان محدد أو بديل بلا منفذ",
            "تبرير كل تغيير",
          ],
          en: [
            "Private bucket with encryption and public block",
            "Port restricted to a specific address or portless alternative",
            "Justification per change",
          ],
        },
        hint: {
          ar: "عنوان مكتبك ‎/32‎ لمضيف واحد، أو الأفضل وصول جلسات مدار بلا منفذ مفتوح أصلًا.",
          en: "Your office /32 for a single host, or better managed session access with no open port at all.",
        },
        solution: {
          language: "hcl",
          code: 'resource "aws_s3_bucket" "data" { bucket = "my-company-data" }\nresource "aws_s3_bucket_public_access_block" "data" {\n  bucket = aws_s3_bucket.data.id\n  block_public_acls = true\n  block_public_policy = true\n}\n# منفذ SSH مقيد بعنوان المكتب فقط لا العالم\n# cidr_blocks = ["203.0.113.10/32"]  # عنوان توضيحي',
          explanation: {
            ar: "حظر الوصول العام طبقة حماية مستقلة عن إعدادات المخزن نفسه، وتقييد المنفذ بعنوان واحد يلغي المسح العالمي والتخمين الجماعي.",
            en: "Public-access block is a protection layer independent of bucket settings themselves, and restricting the port to one address eliminates global scanning and mass guessing.",
          },
        },
      },
      {
        title: {
          ar: "قاعدة مخصصة لوسم المالك",
          en: "Custom owner-tag rule",
        },
        prompt: {
          ar: "صمم قاعدة فحص تفرض وسم owner على كل مخزن تخزين، بمثالين ناجح وفاشل ورسالة تعليمية.",
          en: "Design a scan rule requiring an owner tag on every storage bucket, with passing and failing examples and a teaching message.",
        },
        requirements: {
          ar: [
            "قاعدة بصيغة أداة من اختيارك",
            "مثالان ناجح وفاشل",
            "رسالة تشرح البديل والسبب",
          ],
          en: [
            "A rule in a tool format of your choice",
            "Passing and failing examples",
            "Message explaining alternative and reason",
          ],
        },
        hint: {
          ar: "وسم المالك يجعل كل مورد مسؤولًا عنه شخص معروف عند حادث أو فاتورة غريبة.",
          en: "An owner tag makes every resource answerable to a known person at incident or strange-bill time.",
        },
        solution: {
          language: "yaml",
          code: "# قاعدة Checkov مخصصة مبسطة الشكل\nmetadata:\n  id: CUSTOM_001\n  name: كل مخزن يحتاج وسم مالك\n  category: governance\ndefinition:\n  cond_type: attribute\n  resource_types: [aws_s3_bucket]\n  attribute: tags.owner\n  operator: exists",
          explanation: {
            ar: "القاعدة تحول سياسة حوكمة مكتوبة إلى بوابة آلية تمنع موارد يتيمة لا مالك لها، وهي أخطر الموارد عند الحوادث.",
            en: "The rule turns written governance policy into an automated gate preventing orphan resources with no owner — the most dangerous resources in incidents.",
          },
        },
      },
    ],
    takeawaysAr: [
      "IaC يجعل خطأ سطر واحد بنية مكشوفة فعلية بسرعة الأتمتة.",
      "Checkov وtfsec يفحصان Terraform وKubernetes بمئات قواعد قبل النشر.",
      "أشهر الكوارث: مخزن عام ومنفذ إدارة مفتوح وتشفير غائب وحاوية جذرية.",
      "القمع بجانب المورد بسبب وتاريخ، والقواعد المخصصة تحول السياسة لبوابة.",
      "فحص الشيفرة يكمله كشف انحراف الواقع المنشور عنها دوريًا.",
    ],
    takeawaysEn: [
      "IaC turns a one-line mistake into actually exposed infrastructure at automation speed.",
      "Checkov and tfsec scan Terraform and Kubernetes with hundreds of rules before deployment.",
      "Classic disasters: public bucket, open admin port, missing encryption, root container.",
      "Suppress beside the resource with reason and date; custom rules turn policy into a gate.",
      "Code scanning is complemented by periodic drift detection of deployed reality.",
    ],
    glossary: [
      {
        term: "IaC",
        termAr: "البنية التحتية كشيفرة",
        definition: {
          ar: "وصف الخوادم والشبكات بملفات نصية قابلة للمراجعة.",
          en: "Describing servers and networks in reviewable text files.",
        },
      },
      {
        term: "Terraform",
        termAr: "تيرافورم",
        definition: {
          ar: "أداة IaC شهيرة لوصف موارد سحابية بملفات HCL.",
          en: "A popular IaC tool describing cloud resources in HCL files.",
        },
      },
      {
        term: "Bucket",
        termAr: "مخزن التخزين",
        definition: {
          ar: "حاوية ملفات سحابية كS3 قد تُفتح عامة بخطأ.",
          en: "A cloud file container like S3 that a mistake can open publicly.",
        },
      },
      {
        term: "Drift",
        termAr: "الانحراف",
        definition: {
          ar: "اختلاف البنية المنشورة فعليًا عن ملفات الشيفرة.",
          en: "Deployed infrastructure differing from the code files.",
        },
      },
      {
        term: "Bastion Host",
        termAr: "مضيف القفز",
        definition: {
          ar: "خادم وسيط مقيد للوصول الإداري بدل فتح المنافذ.",
          en: "A restricted intermediary server for admin access instead of open ports.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# محاكاة فحص IaC: قواعد على إعدادات بنية مبسطة\nresources = [\n    ("bucket data", {"public": True, "encrypted": False}),\n    ("security-group ssh", {"open_world": True}),\n    ("bucket logs", {"public": False, "encrypted": True}),\n]\nfor name, cfg in resources:\n    issues = []\n    if cfg.get("public"): issues.append("public-storage")\n    if cfg.get("encrypted") is False: issues.append("no-encryption")\n    if cfg.get("open_world"): issues.append("admin-port-open-world")\n    print(f"{name}: {\', \'.join(issues) if issues else \'ok\'}")\n# المخرجات الحرفية عند التشغيل:\n# bucket data: public-storage, no-encryption\n# security-group ssh: admin-port-open-world\n# bucket logs: ok',
    quiz: [
      {
        questionAr: "لماذا خطأ IaC أخطر من خطأ شيفرة عادي غالبًا؟",
        questionEn:
          "Why is an IaC mistake often worse than an ordinary code bug?",
        optionsAr: [
          "لأنه ينشر بنية مكشوفة فعلية بسرعة الأتمتة",
          "لأن ملفاته أطول دائمًا، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "لأن أدوات فحصه غير موجودة، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "لأنه مكتوب بلغة أجنبية، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Because it deploys actually exposed infrastructure at automation speed",
          "Because its files are always longer in all cases and contexts without any exception",
          "Because scanning tools for it do not exist whatever the system size or runtime environment",
          "Because it is written in a foreign language as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 0,
        explanationAr:
          "سطر واحد خاطئ يصبح مخزنًا عامًا أو منفذًا مفتوحًا في الواقع خلال دقائق.",
        explanationEn:
          "One wrong line becomes a public bucket or open port in reality within minutes.",
      },
      {
        questionAr: "‎0.0.0.0/0‎ على منفذ SSH تعني:",
        questionEn: "0.0.0.0/0 on the SSH port means:",
        optionsAr: [
          "ممنوع الوصول من أي مكان، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "الوصول من كل عناوين الإنترنت",
          "الوصول من شبكة الشركة فقط، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "تشفير الاتصال تلقائيًا، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Access denied from everywhere in all cases and contexts without any exception",
          "Access from every internet address",
          "Access from the company network only whatever the system size or runtime environment",
          "Automatic connection encryption as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 1,
        explanationAr:
          "كل الإنترنت يستطيع محاولة الوصول لمنفذ الإدارة ومسحه وتخمينه باستمرار.",
        explanationEn:
          "The whole internet can attempt the admin port, scanning and guessing continuously.",
      },
      {
        questionAr: "القمع الموثق الصحيح لنتيجة فحص IaC:",
        questionEn: "Correct documented suppression of an IaC finding:",
        optionsAr: [
          "تعطيل القاعدة على المشروع كله بصمت",
          "حذف ملف البنية من المستودع",
          "تعليق بجانب المورد بالمعرّف والسبب وتاريخ المراجعة",
          "تجاهل النتيجة دون أي أثر مكتوب",
        ],
        optionsEn: [
          "Silently disabling the rule project-wide",
          "Deleting the infrastructure file from the repo",
          "A comment beside the resource with ID, reason, and review date",
          "Ignoring the finding with no written trace",
        ],
        answer: 2,
        explanationAr:
          "قرار هندسي قابل للتدقيق بحدود واضحة، لا ثقب صامت يبتلع مخاطر مستقبلية.",
        explanationEn:
          "An auditable engineering decision with clear limits, not a silent hole swallowing future risks.",
      },
      {
        questionAr: "كشف الانحراف (Drift) يكمل فحص IaC لأنه:",
        questionEn: "Drift detection complements IaC scanning because:",
        optionsAr: [
          "يسرع نشر البنية الجديدة",
          "يلغي الحاجة لملفات Terraform",
          "يشفر كل الموارد تلقائيًا",
          "يعدّل يدويًا في وحدة التحكم قد يجعل الواقع مختلفًا عن الشيفرة النظيفة",
        ],
        optionsEn: [
          "It speeds new infrastructure deployment",
          "It eliminates the need for Terraform files",
          "It encrypts all resources automatically",
          "Manual console changes can make reality differ from clean code",
        ],
        answer: 3,
        explanationAr:
          "أمان الورق لا يكفي؛ يجب مطابقة المنشور فعليًا مع المفحوص دوريًا.",
        explanationEn:
          "Paper security is not enough; deployed reality must periodically match the scanned code.",
      },
    ],
  },
  {
    slug: "ci-hardening-oidc-pinned-actions",
    titleAr: "تحصين أنابيب CI: OIDC وأقل صلاحية وتثبيت الإجراءات من الصفر",
    titleEn:
      "CI Hardening: OIDC, Least Privilege, and Pinned Actions from Zero",
    summaryAr:
      "الأنبوب نفسه هدف مهاجمين: يملك أسرارًا وصلاحيات نشر ويشغّل شيفرة خارجية. تتعلم تحصين GitHub Actions: صلاحيات دنيا للرمز المؤقت، تثبيت الإجراءات بالبصمة (SHA Pinning)، مصادقة OIDC بلا مفاتيح سحابية ثابتة، حماية الأسرار من طلبات السحب الخارجية، وفصل وظائف البناء عن النشر.",
    summaryEn:
      "The pipeline itself is an attacker target: it holds secrets, deployment rights, and runs external code. You learn hardening GitHub Actions: least-privilege token permissions, pinning actions by SHA, OIDC authentication with no static cloud keys, protecting secrets from fork pull requests, and separating build from deploy jobs.",
    duration: "90 دقيقة",
    source: "https://docs.github.com/en/actions/security-for-github-actions",
    prerequisitesAr: [
      "دروس البوابات والأسرار: الأنبوب وصلاحياته وأسراره.",
      "فهم أن الأنبوب يشغّل شيفرة وينشر لبيئات حقيقية.",
    ],
    prerequisitesEn: [
      "Gate and secrets lessons: the pipeline, its permissions, and secrets.",
      "Understanding pipelines run code and deploy to real environments.",
    ],
    objectivesAr: [
      "شرح لماذا الأنبوب هدف عالي القيمة للمهاجمين.",
      "ضبط صلاحيات GITHUB_TOKEN الدنيا لكل وظيفة.",
      "تثبيت الإجراءات الخارجية ببصمة الالتزام الكاملة.",
      "مصادقة سحابية بOIDC بدل مفاتيح ثابتة طويلة العمر.",
      "حماية الأسرار والنشر من طلبات سحب الفروع الخارجية.",
    ],
    objectivesEn: [
      "Explain why the pipeline is a high-value attacker target.",
      "Set least-privilege GITHUB_TOKEN permissions per job.",
      "Pin external actions by full commit SHA.",
      "Authenticate to cloud with OIDC instead of long-lived static keys.",
      "Protect secrets and deployment from fork pull requests.",
    ],
    explanationAr: [
      "الأنبوب (Pipeline) في قلب سلسلة الإمداد: يقرأ شيفرتك، يشغّل إجراءات خارجية (Actions) كتبها غرباء، يحمل أسرار النشر، ويكتب في مستودعك وسحابتك. اختراقه يعني حقن شيفرة خبيثة في منتجك الشرعي نفسه موقعة بثقة عملائك — أخطر من اختراق خادم واحد. هجمات سلسلة إمداد شهيرة مرت عبر أنابيب بناء مخترقة، لذلك تحصين CI ليس ترفًا بل حماية لقلب المصنع.",
      "ثلاثة مبادئ تحكم التحصين. أقل صلاحية (Least Privilege): رمز GitHub المؤقت (GITHUB_TOKEN) يبدأ بلا صلاحيات تقريبًا وتمنح كل وظيفة ما تحتاجه فقط. التثبيت (Pinning): الإجراء الخارجي بوسم متحرك ‎@v4‎ قد يتغير محتواه غدًا أو يُخترق حساب صاحبه، فثبّته ببصمة التزام كاملة (Full SHA) لا تتغير. والهوية قصيرة العمر: بروتوكول الهوية المفتوح (OpenID Connect, OIDC) يمنح الأنبوب رمزًا مؤقتًا لدقائق يثبت هويته للسحابة دون مفتاح ثابت يسرق ويعيش سنوات.",
      "والحدود بين الوظائف: وظيفة بناء وفحص بلا أسرار نشر، ووظيفة نشر منفصلة ببيئة محمية (Protected Environment) وموافقة بشرية للإنتاج، ولا أسرار إطلاقًا لطلبات سحب من فروع خارجية (Forks) حيث يستطيع غريب تعديل شيفرة الأنبوب نفسها. كل حد من هذه الحدود يصغّر أثر أي اختراق جزئي.",
    ],
    explanationEn: [
      "The pipeline sits at the supply chain's heart: it reads your code, runs external actions written by strangers, carries deployment secrets, and writes to your repository and cloud. Compromising it means injecting malicious code into your legitimate product itself, signed with your customers' trust — worse than breaching one server. Famous supply-chain attacks passed through compromised build pipelines, so CI hardening is not luxury but protecting the factory's heart.",
      "Three principles govern hardening. Least privilege: the temporary GitHub token starts near-empty and each job gets only what it needs. Pinning: an external action at a moving tag @v4 can change content tomorrow or its owner account be compromised, so pin it by full commit SHA that never changes. Short-lived identity: OpenID Connect (OIDC) grants the pipeline a minutes-lived token proving its identity to the cloud with no static key to steal and live for years.",
      "And boundaries between jobs: a build-and-scan job with no deployment secrets, a separate deploy job behind a protected environment with human approval for production, and no secrets at all for fork pull requests where a stranger can modify the pipeline code itself. Each boundary shrinks any partial compromise's impact.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: أنبوب مكشوف ونسخته المحصنة",
          en: "From zero: an exposed pipeline and its hardened version",
        },
        paragraphs: {
          ar: [
            "النسخة المكشوفة: صلاحيات كتابة كاملة افتراضية، إجراءات بوسوم متحركة، مفتاح سحابة ثابت في الأسرار، ونشر تلقائي من أي طلب سحب. النسخة المحصنة تعكس كل قرار. قارن سطرًا سطرًا؛ كل سطر تغيير يقابل هجومًا معروفًا على الأنابيب.",
            "ملاحظة صدق: الإعدادات للقراءة الموجهة ولم تُشغّل هنا بلا حساب GitHub وسحابة؛ المخرجات توضيحية الشكل.",
          ],
          en: [
            "The exposed version: full default write permissions, moving-tag actions, a static cloud key in secrets, automatic deployment from any pull request. The hardened version reverses every decision. Compare line by line; each changed line maps to a known pipeline attack.",
            "Honesty note: configs are for guided reading, not run here without GitHub and cloud accounts; output is illustrative in shape.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# أنبوب محصّن: أقل صلاحية وتثبيت بالبصمة\nname: build\non: [pull_request]\npermissions: {}               # صفر صلاحيات افتراضيًا\njobs:\n  build:\n    runs-on: ubuntu-latest\n    permissions:\n      contents: read          # قراءة الشيفرة فقط لهذه الوظيفة\n    steps:\n      # تثبيت ببصمة التزام كاملة لا وسم متحرك\n      - uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) permissions فارغة تلغي الافتراضات الواسعة. (2) الوظيفة تمنح قراءة المحتوى فقط فلا كتابة ولا نشر. (3) الإجراء مثبت ببصمة كاملة مع تعليق بالإصدار للقراءة البشرية، وتحديثه طلب ترقية صريح يراجع. البصمة المعروضة مثال شكلي تحقق منه من مستودع الإجراء قبل الاستخدام.",
            en: "Line by line: (1) empty permissions cancel broad defaults. (2) the job gets content-read only, no write or deploy. (3) the action is pinned by full SHA with a version comment for humans; updating is an explicit reviewed upgrade PR. The shown SHA is a shape example — verify it from the action's repository before use.",
          },
          expectedOutput:
            "# مخرجات توضيحية: وظيفة بناء بقراءة فقط وإجراء مثبت\n# أي محاولة كتابة من خطوة مخترقة تفشل بصلاحية مرفوضة",
        },
        callout: {
          kind: "security",
          title: {
            ar: "الوسم المتحرك باب خلفي صامت",
            en: "A moving tag is a silent back door",
          },
          body: {
            ar: "إجراء خارجي بوسم ‎@v4‎ قد يستبدل محتواه غدًا بحساب مخترق فيعمل في أنبوبك بصلاحياتك. البصمة الكاملة تجعل أي تغيير مرئيًا كطلب ترقية.",
            en: "An external action at @v4 can have its content swapped tomorrow via a compromised account and run in your pipeline with your rights. Full-SHA pinning makes any change visible as an upgrade PR.",
          },
        },
      },
      {
        title: {
          ar: "OIDC: نشر سحابي بلا مفتاح ثابت",
          en: "OIDC: cloud deployment with no static key",
        },
        paragraphs: {
          ar: [
            "الطريقة القديمة: مفتاح سحابة ثابت طويل العمر مخزن في أسرار GitHub؛ تسربه يمنح وصولًا حتى يكتشف ويدوّر. طريقة OIDC: الأنبوب يطلب رمز هوية مؤقتًا من GitHub يصف المستودع والفرع والبيئة، والسحابة تثق بهذا الوصف بشروط دقيقة وتمنح صلاحيات لدقائق فقط. لا سر ثابت يسرق، وكل نشر مربوط بهوية أنبوب محددة قابلة للتدقيق.",
            "شرط الثقة الدقيق هو روح الأمان هنا: مستودعك أنت وفرعك الرئيسي وبيئة الإنتاج فقط، لا أي مستودع على GitHub. شرط واسع يحوّل OIDC لباب مفتوح أنيق الشكل.",
          ],
          en: [
            "The old way: a long-lived static cloud key stored in GitHub secrets; leaking it grants access until discovered and rotated. The OIDC way: the pipeline requests a temporary identity token from GitHub describing repository, branch, and environment; the cloud trusts that description under precise conditions and grants minutes-lived rights. No static secret to steal, and every deployment binds to a specific auditable pipeline identity.",
            "The precise trust condition is the soul of security here: your repository, your main branch, your production environment only — not any repository on GitHub. A broad condition turns OIDC into an elegantly shaped open door.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# نشر سحابي بOIDC — بلا مفتاح ثابت في الأسرار\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    environment: production        # بيئة محمية بموافقة بشرية\n    permissions:\n      id-token: write              # طلب رمز هوية OIDC المؤقت\n      contents: read\n    steps:\n      - uses: aws-actions/configure-aws-credentials@v4\n        with:\n          role-to-assume: arn:aws:iam::123456789012:role/deploy\n          aws-region: eu-west-1    # دور مقيد بمستودع وفرع محددين",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) وظيفة نشر منفصلة ببيئة إنتاج محمية. (2) صلاحية id-token لطلب رمز الهوية المؤقت فقط. (3) تولي دور سحابي بشروط ثقة دقيقة بدل مفتاح ثابت. رقم الحساب توضيحي. لم يُشغّل هنا؛ المخرجات توضيحية.",
            en: "Line by line: (1) separate deploy job behind a protected production environment. (2) id-token permission to request the temporary identity token only. (3) assume a cloud role under precise trust conditions instead of a static key. Account number illustrative. Not run here; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: رمز مؤقت لدقائق، نشر ناجح، لا مفتاح ثابت\n# سجل السحابة يربط النشر بمستودع وفرع والتزام محددين",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "افصل البناء عن النشر دائمًا",
            en: "Always separate build from deploy",
          },
          body: {
            ar: "وظيفة البناء والفحص بلا أسرار نشر إطلاقًا؛ النشر وظيفة لاحقة ببيئة محمية. اختراق خطوة فحص لا يجب أن يمنح مفاتيح الإنتاج.",
            en: "Build-and-scan jobs carry no deployment secrets at all; deployment is a later job behind a protected environment. A compromised scan step must never yield production keys.",
          },
        },
      },
      {
        title: {
          ar: "طلبات الفروع الخارجية وحقن الأنبوب",
          en: "Fork pull requests and pipeline injection",
        },
        paragraphs: {
          ar: [
            "طلب سحب من فرع خارجي (Fork) شيفرة غريب تعمل في أنبوبك: إن منحتها الأسرار أو صلاحيات الكتابة فقد سلمت مفاتيحك لمن لا تعرف. القاعدة: أنابيب الفروع الخارجية بلا أسرار وصلاحيات قراءة فقط، وأحداث خطرة مثل pull_request_target تعامل بحذر شديد لأنها تعمل بسياق المستودع الأساسي وأسراره مع شيفرة غريب.",
            "وحقن الأوامر عبر عناوين طلبات السحب وأسماء الفروع: نص يكتبه مهاجم يدرج في أمر صدفة فينفذ. مرر القيم غير الموثوقة عبر متغيرات بيئة مقتبسة لا دمجًا مباشرًا في الأوامر، كما في حقن SQL تمامًا لكن في الأنبوب.",
          ],
          en: [
            "A fork pull request is a stranger's code running in your pipeline: grant it secrets or write rights and you handed your keys to the unknown. Rule: fork pipelines get no secrets and read-only permissions, and dangerous events like pull_request_target are handled with extreme care because they run in the base repository's context and secrets with stranger code.",
            "Command injection via pull-request titles and branch names: attacker-written text interpolated into a shell command executes. Pass untrusted values through quoted environment variables, never direct interpolation into commands — exactly like SQL injection, but in the pipeline.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# آمن: عنوان طلب السحب عبر متغير بيئة لا دمج مباشر\n- name: طباعة العنوان بأمان\n  env:\n    PR_TITLE: ${{ github.event.pull_request.title }}\n  run: echo "$PR_TITLE"   # قيمة بيانات لا شيفرة صدفة\n# خطير ممنوع: run: echo "${{ github.event.pull_request.title }}"',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) العنوان غير الموثوق يمر متغير بيئة. (2) الصدفة تعامله بيانات مقتبسة فلا تنفذ رموزه الخاصة. (3) الدمج المباشر في نص الأمر يحول عنوانًا خبيثًا لشيفرة منفذة بصلاحيات الأنبوب. لم يُشغّل هنا؛ المخرجات توضيحية.",
            en: "Line by line: (1) the untrusted title passes as an environment variable. (2) the shell treats it as quoted data, never executing its special characters. (3) direct interpolation into command text turns a malicious title into executed code with pipeline rights. Not run here; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: عنوان خبيث يطبع نصًا حرفيًا ولا ينفذ\n# النسخة الخطيرة كانت ستنفذ أمر المهاجم داخل الأنبوب",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "pull_request_target حدث محمل بالأسرار",
            en: "pull_request_target is a secret-loaded event",
          },
          body: {
            ar: "هذا الحدث يعمل بأسرار مستودعك على شيفرة فرع غريب إن جلبتها. لا تستخدمه إلا بفهم كامل وبلا جلب شيفرة الطلب غير الموثوقة.",
            en: "This event runs with your repository secrets over stranger fork code if you check it out. Use it only with full understanding and without checking out untrusted PR code.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "ضوابط تحصين CI وأثر كل منها",
          en: "CI hardening controls and their impact",
        },
        headers: {
          ar: ["الضابط", "الهجوم الذي يصده", "الكلفة"],
          en: ["Control", "Attack it blocks", "Cost"],
        },
        rows: [
          {
            cellsAr: [
              "صلاحيات رمز دنيا لكل وظيفة",
              "خطوة مخترقة تكتب أو تنشر",
              "ضبط صريح لكل وظيفة",
            ],
            cellsEn: [
              "Least-privilege token per job",
              "Compromised step writing or deploying",
              "Explicit config per job",
            ],
          },
          {
            cellsAr: [
              "تثبيت إجراءات بالبصمة الكاملة",
              "استبدال محتوى إجراء بوسم متحرك",
              "طلبات ترقية مجدولة",
            ],
            cellsEn: [
              "Full-SHA action pinning",
              "Swapped action content via moving tag",
              "Scheduled upgrade PRs",
            ],
          },
          {
            cellsAr: [
              "OIDC بدل مفاتيح ثابتة",
              "سرقة مفتاح سحابة طويل العمر",
              "إعداد ثقة دقيق مرة واحدة",
            ],
            cellsEn: [
              "OIDC instead of static keys",
              "Theft of a long-lived cloud key",
              "One-time precise trust setup",
            ],
          },
          {
            cellsAr: [
              "بيئة نشر محمية بموافقة",
              "نشر إنتاج غير مقصود أو مخترق",
              "خطوة موافقة بشرية",
            ],
            cellsEn: [
              "Protected deploy environment",
              "Unintended or compromised production deploy",
              "A human approval step",
            ],
          },
          {
            cellsAr: [
              "لا أسرار لفروع خارجية",
              "غريب يستخرج أسرارك بأنبوبه",
              "فحص خارجي محدود الميزات",
            ],
            cellsEn: [
              "No secrets for forks",
              "Stranger exfiltrating secrets via pipeline",
              "Limited external checks",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "صلاحيات كتابة افتراضية واسعة",
          en: "Broad default write permissions",
        },
        body: {
          ar: "رمز بصلاحيات كاملة يجعل أي خطوة مخترقة مالكة للمستودع. ابدأ بصفر وامنح كل وظيفة حاجتها فقط.",
          en: "A fully privileged token makes any compromised step owner of the repository. Start at zero and grant each job only its need.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "شرط ثقة OIDC واسع",
          en: "Over-broad OIDC trust condition",
        },
        body: {
          ar: "ثقة بأي مستودع أو فرع تحول الهوية المؤقتة لباب مفتوح. قيد بالمستودع والفرع والبيئة بدقة.",
          en: "Trusting any repository or branch turns temporary identity into an open door. Bind precisely to repository, branch, and environment.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "دمج نصوص غير موثوقة في أوامر الأنبوب",
          en: "Interpolating untrusted text into pipeline commands",
        },
        body: {
          ar: "عنوان طلب سحب خبيث يصبح شيفرة منفذة بصلاحياتك. متغيرات بيئة مقتبسة دائمًا للقيم الخارجية.",
          en: "A malicious PR title becomes executed code with your rights. Always quoted environment variables for external values.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "حصّن أنبوبًا مكشوفًا",
          en: "Harden an exposed pipeline",
        },
        prompt: {
          ar: "أنبوب بصلاحيات افتراضية وإجراءات بوسوم ومفتاح سحابة ثابت ونشر من أي طلب سحب: أعد كتابته محصنًا وبرر كل تغيير بهجوم يصده.",
          en: "A pipeline with default permissions, tag actions, a static cloud key, and deploy from any PR: rewrite it hardened, justifying each change by the attack it blocks.",
        },
        requirements: {
          ar: [
            "صلاحيات دنيا لكل وظيفة",
            "تثبيت بالبصمة أو خطة تثبيت",
            "OIDC وبيئة محمية وفصل بناء عن نشر",
          ],
          en: [
            "Least privilege per job",
            "SHA pinning or a pinning plan",
            "OIDC, protected environment, build/deploy separation",
          ],
        },
        hint: {
          ar: "ابدأ بpermissions فارغة ثم أضف ما تحتاجه كل وظيفة فعلًا؛ ستندهش كم وظيفة تحتاج قراءة فقط.",
          en: "Start with empty permissions then add what each job truly needs; you will be surprised how many need read-only.",
        },
        solution: {
          language: "yaml",
          code: "permissions: {}\njobs:\n  build:\n    permissions: { contents: read }\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@<full-sha> # v4\n  deploy:\n    needs: build\n    environment: production\n    permissions: { id-token: write, contents: read }\n    runs-on: ubuntu-latest",
          explanation: {
            ar: "كل وظيفة بأقل صلاحية، والإجراء مثبت، والنشر منفصل ببيئة محمية وهوية مؤقتة: اختراق أي جزء لا يمنح الكل.",
            en: "Each job least-privileged, action pinned, deployment separate behind a protected environment with temporary identity: breaching any part never grants the whole.",
          },
        },
      },
      {
        title: {
          ar: "راجع شرط ثقة OIDC",
          en: "Review an OIDC trust condition",
        },
        prompt: {
          ar: "شرط ثقة يسمح لأي مستودع في منظمة كاملة بتولي دور نشر إنتاج: حدد الخطر وأعد صياغة الشرط بدقة مستودع وفرع وبيئة.",
          en: "A trust condition lets any repository in a whole organization assume a production deploy role: name the danger and rewrite the condition precisely by repository, branch, and environment.",
        },
        requirements: {
          ar: [
            "وصف سيناريو استغلال واقعي",
            "شرط مقيد بمستودع وفرع وبيئة",
            "ملاحظة تدقيق وسجلات",
          ],
          en: [
            "A realistic exploitation scenario",
            "Condition bound to repository, branch, environment",
            "Audit and logging note",
          ],
        },
        hint: {
          ar: "مستودع تجريبي مهمل في المنظمة نفسها قد يصبح طريقك للإنتاج إن كان الشرط واسعًا.",
          en: "A neglected test repository in the same organization can become your road to production if the condition is broad.",
        },
        solution: {
          language: "text",
          code: "# خطير: sub = repo:org/*  (أي مستودع في المنظمة)\n# آمن: sub = repo:org/my-app:environment:production\n# مع قيد فرع رئيسي وسجلات تدقيق لكل تولي دور",
          explanation: {
            ar: "الدقة في شرط الهوية هي الفرق بين مصادقة حديثة آمنة وباب مفتوح أنيق؛ كل نطاق أوسع من الحاجة ثغرة كامنة.",
            en: "Precision in the identity condition is the difference between modern secure authentication and an elegant open door; every scope wider than need is a latent flaw.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأنبوب قلب سلسلة الإمداد وهدف عالي القيمة: أسرار ونشر وشيفرة خارجية.",
      "صلاحيات رمز دنيا لكل وظيفة تبدأ من صفر وتمنح الحاجة فقط.",
      "ثبّت الإجراءات الخارجية ببصمة التزام كاملة لا بوسم متحرك.",
      "OIDC هوية مؤقتة بشرط ثقة دقيق تلغي مفاتيح السحابة الثابتة.",
      "لا أسرار لفروع خارجية، ولا دمج نصوص غير موثوقة في أوامر الأنبوب.",
    ],
    takeawaysEn: [
      "The pipeline is the supply chain's heart and a high-value target: secrets, deployment, external code.",
      "Least-privilege token permissions per job, starting from zero, granting only need.",
      "Pin external actions by full commit SHA, not moving tags.",
      "OIDC temporary identity with precise trust conditions eliminates static cloud keys.",
      "No secrets for forks, and never interpolate untrusted text into pipeline commands.",
    ],
    glossary: [
      {
        term: "OIDC",
        termAr: "بروتوكول الهوية المفتوح",
        definition: {
          ar: "مصادقة بهوية مؤقتة موقعة بدل أسرار ثابتة طويلة العمر.",
          en: "Authentication via signed temporary identity instead of long-lived static secrets.",
        },
      },
      {
        term: "SHA Pinning",
        termAr: "التثبيت بالبصمة",
        definition: {
          ar: "ربط إجراء خارجي ببصمة التزام كاملة لا تتغير.",
          en: "Binding an external action to an unchanging full commit SHA.",
        },
      },
      {
        term: "GITHUB_TOKEN",
        termAr: "رمز GitHub المؤقت",
        definition: {
          ar: "رمز صلاحيات الأنبوب المؤقت داخل GitHub Actions.",
          en: "The pipeline's temporary permission token in GitHub Actions.",
        },
      },
      {
        term: "Protected Environment",
        termAr: "البيئة المحمية",
        definition: {
          ar: "بيئة نشر تشترط موافقة وقواعد قبل الوصول لأسرارها.",
          en: "A deployment environment requiring approval and rules before secret access.",
        },
      },
      {
        term: "Fork",
        termAr: "الفرع الخارجي",
        definition: {
          ar: "نسخة مستودع بحساب غريب ترسل طلبات سحب للأصل.",
          en: "A repository copy under a stranger's account sending PRs to the original.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# محاكاة صلاحيات أنبوب: أقل صلاحية لكل وظيفة\njobs = {\n    "build": {"contents": "read"},\n    "scan": {"contents": "read", "security-events": "write"},\n    "deploy": {"id-token": "write", "contents": "read"},\n}\nfor job, perms in jobs.items():\n    write = [k for k, v in perms.items() if v == "write"]\n    print(f"{job}: write={write if write else \'none\'}")\nprint("fork PR: secrets=none permissions=read-only")\n# المخرجات الحرفية عند التشغيل:\n# build: write=none\n# scan: write=[\'security-events\']\n# deploy: write=[\'id-token\']\n# fork PR: secrets=none permissions=read-only',
    quiz: [
      {
        questionAr: "لماذا الأنبوب هدف مهاجمين عالي القيمة؟",
        questionEn: "Why is the pipeline a high-value attacker target?",
        optionsAr: [
          "لأنه يحمل أسرارًا وصلاحيات نشر ويشغّل شيفرة خارجية في منتجك الشرعي",
          "لأنه يعمل ليلًا فقط",
          "لأن ملفاته بصيغة YAML سهلة القراءة",
          "لأنه أبطأ جزء في التطوير",
        ],
        optionsEn: [
          "Because it carries secrets and deployment rights and runs external code into your legitimate product",
          "Because it only runs at night",
          "Because its YAML files are easy to read",
          "Because it is the slowest part of development",
        ],
        answer: 0,
        explanationAr:
          "اختراقه يحقن خبثًا في منتج موثوق بعملائك، أخطر من اختراق خادم منفرد.",
        explanationEn:
          "Compromising it injects malice into a customer-trusted product, worse than breaching a lone server.",
      },
      {
        questionAr: "تثبيت إجراء خارجي ببصمة كاملة يصد:",
        questionEn: "Pinning an external action by full SHA blocks:",
        optionsAr: [
          "بطء تحميل الإجراء، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "استبدال محتوى الإجراء صامتًا عبر وسم متحرك أو حساب مخترق",
          "حاجة الإجراء للإنترنت، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "كتابة الإجراء بلغة أخرى، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Slow action downloads in all cases and contexts without any exception",
          "Silent swapping of action content via moving tag or compromised account",
          "The action needing internet whatever the system size or runtime environment",
          "The action being written in another language as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 1,
        explanationAr:
          "البصمة لا تتغير، فأي محتوى جديد يظهر طلب ترقية صريحًا يراجع ويفحص.",
        explanationEn:
          "The SHA never changes, so any new content appears as an explicit reviewed upgrade PR.",
      },
      {
        questionAr: "ميزة OIDC الجوهرية على مفتاح سحابة ثابت:",
        questionEn: "OIDC's core advantage over a static cloud key:",
        optionsAr: [
          "أسرع في النشر دائمًا، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "لا يحتاج أي إعداد ثقة، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "هوية مؤقتة لدقائق بشرط دقيق فلا سر طويل يسرق ويعيش",
          "يعمل دون إنترنت إطلاقًا، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Always faster deployment in all cases and contexts without any exception",
          "Needs no trust setup at all whatever the system size or runtime environment",
          "Minutes-lived identity under precise conditions, so no long-lived secret to steal",
          "Works with no internet at all as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 2,
        explanationAr:
          "سر لا يوجد لا يتسرب؛ الرمز المؤقت يموت بعد دقائق ويرتبط بهوية أنبوب محددة.",
        explanationEn:
          "A secret that does not exist cannot leak; the temporary token dies in minutes bound to a specific pipeline identity.",
      },
      {
        questionAr: "طلب سحب من فرع خارجي يجب أن يحصل على:",
        questionEn: "A fork pull request should receive:",
        optionsAr: [
          "كل أسرار الإنتاج للفحص الكامل، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "صلاحيات كتابة لتسريع الدمج، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "مفتاح سحابة مؤقت بصلاحيات كاملة، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
          "لا أسرار وصلاحيات قراءة فقط",
        ],
        optionsEn: [
          "All production secrets for full scanning in all cases and contexts without any exception",
          "Write permissions to speed merging whatever the system size or runtime environment",
          "A temporary cloud key with full rights as an absolute rule allowing no tuning, graduation, or review",
          "No secrets and read-only permissions",
        ],
        answer: 3,
        explanationAr:
          "شيفرة غريب تعمل في أنبوبك؛ منحها الأسرار تسليم مفاتيح لمن لا تعرف.",
        explanationEn:
          "Stranger code runs in your pipeline; granting secrets hands keys to the unknown.",
      },
    ],
  },
];
