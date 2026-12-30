import type { CourseLesson } from "@/data/course-types";

export const devsecopsUnit1Part3Lessons: CourseLesson[] = [
  {
    slug: "secrets-management-gitleaks",
    titleAr: "إدارة الأسرار ومنع التسرب: gitleaks والتدوير من الصفر",
    titleEn:
      "Secrets Management and Leak Prevention: gitleaks and Rotation from Zero",
    summaryAr:
      "مفتاح واجهة برمجة واحد مسرب في Git قد يفتح حسابك السحابي كله للمهاجمين خلال دقائق. تتعلم ما السر (Secret)، ولماذا حذف السطر لا يكفي، وكيف يفحص gitleaks المستودع وتاريخه، وأين تعيش الأسرار فعلًا: متغيرات بيئة ومديرو أسرار وهويات قصيرة العمر، وخطة تدوير عند التسرب.",
    summaryEn:
      "One leaked API key in Git can open your whole cloud account to attackers within minutes. You learn what a secret is, why deleting the line is not enough, how gitleaks scans the repository and its history, where secrets truly belong — environment variables, secret managers, short-lived identities — and a rotation plan when a leak happens.",
    duration: "80 دقيقة",
    source: "https://github.com/gitleaks/gitleaks",
    prerequisitesAr: [
      "أساسيات Git: الالتزام (Commit) والتاريخ والدفع للمستودع.",
      "درس البوابة الأمنية في GitHub Actions.",
    ],
    prerequisitesEn: [
      "Git basics: commits, history, and pushing to a repository.",
      "The security-gate lesson in GitHub Actions.",
    ],
    objectivesAr: [
      "تمييز الأسرار عن الإعدادات العادية وأمثلة كل منهما.",
      "شرح لماذا يبقى السر المسرب في تاريخ Git بعد حذف السطر.",
      "تشغيل فحص gitleaks على المستودع والتاريخ وقراءة النتيجة.",
      "حفظ الأسرار في مدير أسرار وحقنها وقت التشغيل بأقل صلاحية.",
      "تنفيذ خطة تدوير كاملة عند اكتشاف تسرب.",
    ],
    objectivesEn: [
      "Distinguish secrets from ordinary configuration with examples.",
      "Explain why a leaked secret stays in Git history after deleting the line.",
      "Run gitleaks over repository and history and read results.",
      "Store secrets in a secret manager and inject at runtime with least privilege.",
      "Execute a complete rotation plan when a leak is discovered.",
    ],
    explanationAr: [
      "السر (Secret) أي قيمة يمنح امتلاكها وصولًا: مفتاح واجهة برمجة (API Key)، كلمة مرور قاعدة بيانات، رمز وصول (Access Token)، مفتاح توقيع خاص. أما الإعدادات العادية كاسم البيئة أو عنوان خدمة عام فليست أسرارًا. الخلط بينهما يولد كارثتين متقابلتين: أسرار مكشوفة في الشيفرة، أو إعدادات تافهة مخفية تعقد التشغيل بلا فائدة. القاعدة: إن كان نشره يمنح غريبًا قدرة، فهو سر ويعامل كذلك من لحظة إنشائه.",
      "لماذا Git مكان قاتل للأسرار؟ لأن تاريخه (History) يحتفظ بكل التزام سابق: حذف السطر في التزام جديد يبقي السر في الالتزامات القديمة، وكل نسخة مستنسخة من المستودع تحملها. وبوتات آلية تمسح المستودعات العامة باستمرار فتلتقط المفاتيح خلال دقائق من دفعها وتستغلها في تعدين عملات أو سرقة بيانات. لذلك التسرب لا يعالج بالحذف بل بالتدوير (Rotation): إلغاء السر القديم وإصدار جديد، فتصبح النسخة المسربة عديمة القيمة أينما بقيت.",
      "الدفاع طبقات: منع قبل الالتزام بخطافات (Pre-commit Hooks) وفحص gitleaks في الأنبوب وعلى التاريخ كاملًا، وحفظ الأسرار في مدير أسرار (Secret Manager) مثل HashiCorp Vault أو مديري السحابات يحقنها وقت التشغيل ويؤرخ الوصول إليها، والأفضل إلغاء الأسرار الطويلة أصلًا بهويات قصيرة العمر (Short-lived Credentials) كOIDC الذي سنفصله في درس تحصين CI. سر لا يوجد لا يتسرب.",
    ],
    explanationEn: [
      "A secret is any value whose possession grants access: an API key, database password, access token, private signing key. Ordinary configuration like an environment name or public service URL is not secret. Confusing them breeds opposite disasters: secrets exposed in code, or trivial config hidden complicating operations for nothing. Rule: if publishing it gives a stranger a capability, it is a secret and treated as one from creation.",
      "Why is Git a lethal place for secrets? Its history keeps every prior commit: deleting the line in a new commit leaves the secret in old commits, and every clone carries it. Automated bots continuously scan public repositories, harvesting keys within minutes of a push and abusing them for crypto-mining or data theft. So a leak is not fixed by deletion but by rotation: revoke the old secret and issue a new one, making the leaked copy worthless wherever it remains.",
      "Defense is layered: prevention before commit via pre-commit hooks and gitleaks scanning in the pipeline and over full history; storing secrets in a secret manager like HashiCorp Vault or cloud managers that inject at runtime and audit access; and best, eliminating long-lived secrets entirely with short-lived credentials like OIDC, detailed in the CI-hardening lesson. A secret that does not exist cannot leak.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: كيف يرى الفاحص السر؟",
          en: "From zero: how does a scanner see a secret?",
        },
        paragraphs: {
          ar: [
            "gitleaks يجمع طريقتين: أنماط معروفة لصيغ المفاتيح (مفاتيح AWS تبدأ AKIA، رموز GitHub تبدأ ghp_) وقياس العشوائية (Entropy): سلسلة طويلة عشوائية المظهر في سياق حساس. المثال التالي محاكاة مبسّطة بالتعبيرات النمطية (Regular Expressions) لترى الفكرة بيدك قبل الأداة الحقيقية. لاحظ أنه ينبه على الصيغة لا على القيمة الحقيقية، فالمثال المزيف من وثائق AWS ينبه أيضًا — وهذا مرغوب في التدريب ومصدر إيجابيات كاذبة موثقة في الإنتاج.",
            "ملاحظة صدق: المحاكاة التالية مشغّلة فعليًا بمخرجات حرفية، أما gitleaks نفسه فغير مثبّت في بيئة الدرس ومخرجاته المعروضة لاحقًا توضيحية الشكل.",
          ],
          en: [
            "gitleaks combines two methods: known key-format patterns (AWS keys start AKIA, GitHub tokens ghp_) and entropy measurement: a long random-looking string in a sensitive context. The example is a miniature regex simulation so you see the idea by hand before the real tool. It flags format, not real value, so the fake AWS documentation example alerts too — desired in training, a source of documented false positives in production.",
            "Honesty note: the simulation below actually ran with literal output, while gitleaks itself is not installed in the lesson environment and its later output is illustrative in shape.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# محاكاة مبسّطة لفحص أسرار بالأنماط — قيم مزيفة للتعليم فقط\nimport re\nlines = [\n    \'aws_key = "AKIAIOSFODNN7EXAMPLE"\',\n    \'region = "eu-west-1"\',\n    \'token = "ghp_1234567890abcdefghij"\',\n]\npatterns = {"aws-key": r"AKIA[0-9A-Z]{16}", "github-token": r"ghp_[A-Za-z0-9]{20,}"}\nfor i, line in enumerate(lines, 1):\n    hits = [name for name, pat in patterns.items() if re.search(pat, line)]\n    print(f"line {i}: {\'LEAK \' + \',\'.join(hits) if hits else \'ok\'}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) ثلاثة أسطر: مفتاح بصيغة AWS، إعداد عادي، رمز بصيغة GitHub — كلها مزيفة. (2) نمطان لصيغ معروفة. (3) فحص كل سطر وطباعة النتيجة. لاحظ صمت الفاحص عن المنطقة لأنها إعداد لا سر، ودقته في التقاط الصيغتين.",
            en: "Line by line: (1) three lines: AWS-format key, ordinary config, GitHub-format token — all fake. (2) two patterns for known formats. (3) scan each line and print. Note silence on the region because it is config, not secret, and precision catching both formats.",
          },
          expectedOutput:
            "line 1: LEAK aws-key\nline 2: ok\nline 3: LEAK github-token",
        },
        callout: {
          kind: "security",
          title: {
            ar: "لا تختبر بمفاتيح حقيقية أبدًا",
            en: "Never test with real keys",
          },
          body: {
            ar: "كل تجارب هذا الدرس بقيم مزيفة من وثائق رسمية. مفتاح حقيقي في تجربة أو لقطة شاشة أو محادثة تسرب كامل يجب تدويره فورًا.",
            en: "All experiments here use fake values from official docs. A real key in a test, screenshot, or chat is a full leak requiring immediate rotation.",
          },
        },
      },
      {
        title: {
          ar: "gitleaks على المستودع والتاريخ والأنبوب",
          en: "gitleaks on repository, history, and pipeline",
        },
        paragraphs: {
          ar: [
            "تشغيل gitleaks محليًا أمر واحد يفحص التاريخ كاملًا افتراضيًا، وفي الأنبوب خطوة تفشل عند أي تسرب جديد. الأهم من الأداة سياسة التعامل مع النتائج القديمة: كل سر ظهر في التاريخ يُدوَّر أولًا ثم ينظف التاريخ إن لزم، لا العكس؛ تنظيف التاريخ دون تدوير يترك سرًا حيًا في نسخ الآخرين.",
            "وقائمة السماح (Allowlist) للنتائج الكاذبة الموثقة — أمثلة وثائق وقيم اختبار مزيفة — بمسارات محددة ضيقة لا تعطيل شامل لقاعدة كاملة، حتى لا تتحول القائمة ثقبًا يمر منه تسرب حقيقي.",
          ],
          en: [
            "Running gitleaks locally is one command scanning full history by default; in the pipeline it is a step failing on any new leak. More important than the tool is policy for old findings: every secret that appeared in history is rotated first, then history cleaned if needed, never the reverse; cleaning history without rotation leaves a live secret in others' clones.",
            "An allowlist for documented false positives — documentation examples and fake test values — scoped to narrow specific paths, never disabling a whole rule, lest the list become a hole a real leak slips through.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# خطوة gitleaks في الأنبوب + إعداد قائمة سماح ضيقة\n- name: فحص الأسرار\n  uses: gitleaks/gitleaks-action@v2\n  env:\n    GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}\n# .gitleaks.toml — سماح لمسار أمثلة الوثائق فقط\n# [allowlist]\n# paths = ["docs/examples/.*"]  # قيم مزيفة موثقة هنا فقط',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) خطوة الأنبوب تفشل عند تسرب في طلب السحب. (2) قائمة السماح مقيدة بمسار أمثلة الوثائق حيث القيم المزيفة مقصودة. لم يُشغّل هنا لغياب الأداة؛ المخرجات توضيحية الشكل.",
            en: "Line by line: (1) the pipeline step fails on a leak in the pull request. (2) the allowlist is confined to the docs-examples path where fake values are intentional. Not run here without the tool; output illustrative in shape.",
          },
          expectedOutput:
            "# مخرجات توضيحية: Finding: AKIA... في config.py:4 قاعدة aws-access-token\n# النتيجة: فشل الأنبوب — دوّر السر أولًا ثم أزله",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "الحذف ليس علاجًا",
            en: "Deletion is not the cure",
          },
          body: {
            ar: "سر دُفع لأي مستودع — حتى الخاص — يعامل كمسرب: دوّره فورًا. الحذف وتنظيف التاريخ تجميل لاحق لا حماية.",
            en: "A secret pushed to any repository — even private — is treated as leaked: rotate immediately. Deletion and history cleaning are later cosmetics, not protection.",
          },
        },
      },
      {
        title: {
          ar: "أين تعيش الأسرار فعلًا؟",
          en: "Where do secrets actually live?",
        },
        paragraphs: {
          ar: [
            "التدرج من الأسوأ للأفضل: شيفرة مصدرية (كارثة)، ملف ‎.env‎ ملتزم في Git (كارثة متنكرة)، متغيرات بيئة (Environment Variables) في منصة النشر (مقبول للبداية)، مدير أسرار متخصص بحقن وقت التشغيل وتدقيق وتدوير آلي (جيد)، وهويات قصيرة العمر بلا سر ثابت أصلًا (الأفضل حيث أمكن). ملف ‎.env.example‎ بقيم وهمية موثقة في المستودع، والفعلي ‎.env‎ في ‎.gitignore‎ دائمًا.",
            "وأقل صلاحية (Least Privilege) لكل سر: مفتاح قراءة فقط لخدمة تقرأ، وسر منفصل لكل بيئة حتى لا يفتح تسرب بيئة الاختبار باب الإنتاج، وتدوير مجدول دوري لا عند الكوارث فقط.",
          ],
          en: [
            "The ladder from worst to best: source code (disaster), a .env file committed to Git (disguised disaster), environment variables on the deployment platform (acceptable start), a dedicated secret manager with runtime injection, auditing, and automated rotation (good), and short-lived identities with no static secret at all (best where possible). A .env.example with dummy values documented in the repo, the real .env always in .gitignore.",
            "Least privilege for every secret: a read-only key for a reading service, separate secrets per environment so a test-environment leak never opens production, and scheduled routine rotation, not only at disasters.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تجهيز آمن لمشروع: مثال وهمي في المستودع وفعلي خارجه\n# .gitignore\n.env\n*.pem\n# .env.example — قيم وهمية توضح الشكل فقط\nDATABASE_URL=postgres://user:CHANGE_ME@localhost:5432/app\nAPI_KEY=ضع-مفتاحك-هنا-محليًا-فقط",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) ‎.gitignore‎ يمنع التزام ملف الأسرار الفعلي وملفات المفاتيح. (2) ‎.env.example‎ يوثق أسماء المتغيرات وشكلها بقيم وهمية صريحة فيتعلم الفريق دون أي سر حقيقي. لم يُشغّل هنا؛ المخرجات توضيحية.",
            en: "Line by line: (1) .gitignore prevents committing the real secrets file and key files. (2) .env.example documents variable names and shape with explicitly dummy values so the team learns with no real secret. Not run here; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: git status لا يعرض .env إطلاقًا\n# والمطور الجديد ينسخ .env.example ويملأ قيمه محليًا",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "دوّر بانتظام حتى بلا تسرب",
            en: "Rotate routinely even without a leak",
          },
          body: {
            ar: "تدوير مجدول كل 90 يومًا مثلًا يجعل أي تسرب صامت قصير العمر، ويكشف مبكرًا أين الأسرار مضمّنة بصلابة في الشيفرة.",
            en: "Scheduled rotation every 90 days, say, makes any silent leak short-lived and reveals early where secrets are hard-coded.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أماكن حفظ الأسرار مرتبة من الأسوأ للأفضل",
          en: "Secret storage ranked worst to best",
        },
        headers: {
          ar: ["المكان", "الحكم", "متى يقبل"],
          en: ["Location", "Verdict", "When acceptable"],
        },
        rows: [
          {
            cellsAr: ["الشيفرة المصدرية", "كارثة — تسرب مؤكد بالتاريخ", "أبدًا"],
            cellsEn: [
              "Source code",
              "Disaster — guaranteed history leak",
              "Never",
            ],
          },
          {
            cellsAr: [
              "ملف .env في Git",
              "كارثة متنكرة",
              "أبدًا؛ المثال الوهمي فقط",
            ],
            cellsEn: [
              ".env file in Git",
              "Disguised disaster",
              "Never; dummy example only",
            ],
          },
          {
            cellsAr: [
              "متغيرات بيئة المنصة",
              "مقبول للبداية",
              "مشاريع صغيرة بصلاحيات مقيدة",
            ],
            cellsEn: [
              "Platform environment variables",
              "Acceptable start",
              "Small projects, restricted access",
            ],
          },
          {
            cellsAr: [
              "مدير أسرار متخصص",
              "جيد: حقن وتدقيق وتدوير",
              "أنظمة إنتاج متعددة الخدمات",
            ],
            cellsEn: [
              "Dedicated secret manager",
              "Good: injection, audit, rotation",
              "Multi-service production systems",
            ],
          },
          {
            cellsAr: [
              "هويات قصيرة العمر OIDC",
              "الأفضل: لا سر ثابت",
              "حيث تدعمها المنصة والخدمة",
            ],
            cellsEn: [
              "Short-lived OIDC identities",
              "Best: no static secret",
              "Where platform and service support it",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حذف السطر واعتبار الأمر منتهيًا",
          en: "Deleting the line and calling it done",
        },
        body: {
          ar: "السر باقٍ في التاريخ والنسخ المستنسخة. التدوير أولًا دائمًا، والتنظيف بعده تجميل.",
          en: "The secret remains in history and clones. Rotation first, always; cleanup after is cosmetic.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "سر واحد لكل البيئات والخدمات",
          en: "One secret for all environments and services",
        },
        body: {
          ar: "تسرب بيئة اختبار يفتح الإنتاج، ولا تعرف من استخدم السر. سر منفصل لكل بيئة وخدمة بأقل صلاحية.",
          en: "A test-environment leak opens production, and you cannot tell who used the secret. Separate secrets per environment and service, least privilege.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "قائمة سماح واسعة في الفاحص",
          en: "An over-broad scanner allowlist",
        },
        body: {
          ar: "تعطيل قاعدة كاملة لإسكات ضجيج يفتح ثقبًا لتسرب حقيقي. السماح بمسارات ضيقة موثقة فقط.",
          en: "Disabling a whole rule to silence noise opens a hole for a real leak. Allowlist narrow documented paths only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "خطة تدوير عند تسرب مكتشف",
          en: "Rotation plan for a discovered leak",
        },
        prompt: {
          ar: "اكتشفت مفتاح سحابة حقيقيًا في تاريخ مستودع عام منذ أسبوع. اكتب خطة تدوير مرتبة بالدقائق والساعات مع فحص آثار الاستغلال.",
          en: "You found a real cloud key in a public repo's history from a week ago. Write a rotation plan ordered by minutes and hours, including checking for exploitation traces.",
        },
        requirements: {
          ar: [
            "إلغاء فوري وإصدار بديل",
            "فحص سجلات الاستخدام والفوترة",
            "تنظيف التاريخ بعد التدوير",
            "درس مستفاد ومنع تكرار",
          ],
          en: [
            "Immediate revocation and replacement",
            "Check usage and billing logs",
            "History cleanup after rotation",
            "Lessons learned and recurrence prevention",
          ],
        },
        hint: {
          ar: "الترتيب حاسم: الإلغاء قبل التنظيف، وفحص الفوترة يكشف تعدين العملات الخفي بسرعة.",
          en: "Order is decisive: revoke before cleanup, and billing checks reveal hidden crypto-mining fast.",
        },
        solution: {
          language: "text",
          code: "# 0-15 دقيقة: إلغاء المفتاح المسرب وإصدار بديل وحقنه في الإنتاج\n# 15-60: فحص سجلات الاستخدام والفوترة وموارد غريبة أُنشئت\n# اليوم نفسه: تنظيف التاريخ، فحص شامل بgitleaks، إبلاغ الفريق\n# الأسبوع: خطاف منع قبل الالتزام وبوابة أنبوب وقائمة سماح ضيقة",
          explanation: {
            ar: "كل دقيقة تأخير في الإلغاء نافذة استغلال مفتوحة لبوتات تمسح المستودعات باستمرار؛ التنظيف الجمالي ينتظر ولا العكس.",
            en: "Every minute of revocation delay is an open exploitation window for bots scanning repos continuously; cosmetic cleanup waits, not the reverse.",
          },
        },
      },
      {
        title: {
          ar: "صمم حفظ أسرار لتطبيق بثلاث بيئات",
          en: "Design secret storage for three environments",
        },
        prompt: {
          ar: "تطبيق ببيئات تطوير واختبار وإنتاج وخدمتين: صمم خطة أسرار كاملة: أين تحفظ، من يصل، التدوير، وأقل صلاحية لكل سر.",
          en: "An app with dev, test, and production environments and two services: design a complete secrets plan — storage, access, rotation, least privilege per secret.",
        },
        requirements: {
          ar: [
            "سر منفصل لكل بيئة وخدمة",
            "مكان حفظ وطريقة حقن",
            "جدول تدوير ومالك لكل سر",
          ],
          en: [
            "Separate secret per environment and service",
            "Storage location and injection method",
            "Rotation schedule and owner per secret",
          ],
        },
        hint: {
          ar: "ابدأ بمدير أسرار واحد ومساحات منفصلة لكل بيئة، وصلاحيات قراءة مقيدة بهوية كل خدمة.",
          en: "Start with one secret manager, separate namespaces per environment, read access bound to each service's identity.",
        },
        solution: {
          language: "text",
          code: "# مدير أسرار واحد، مسار لكل بيئة وخدمة: prod/api/db-password\n# كل خدمة تقرأ مسارها فقط بهويتها، تدوير 90 يومًا آليًا\n# تطوير محلي: .env خارج Git بقيم منفصلة منخفضة الصلاحية",
          explanation: {
            ar: "الفصل بالمسار والهوية يجعل تسرب سر واحد محدود الأثر ومعروف المصدر، والتدوير الآلي يمنع الأسرار المنسية الأبدية.",
            en: "Separation by path and identity limits any single leak's blast radius and source, and automated rotation prevents forgotten eternal secrets.",
          },
        },
      },
    ],
    takeawaysAr: [
      "السر قيمة يمنح امتلاكها وصولًا؛ عامله كذلك من لحظة إنشائه.",
      "حذف سطر السر لا يعالج شيئًا: التاريخ والنسخ تحتفظ به، والتدوير هو العلاج.",
      "gitleaks في خطاف قبل الالتزام وبوابة الأنبوب وعلى التاريخ كاملًا.",
      "الأسرار في مدير أسرار بحقن وقت تشغيل، والأفضل هويات قصيرة بلا سر ثابت.",
      "سر منفصل لكل بيئة وخدمة بأقل صلاحية وتدوير مجدول دوري.",
    ],
    takeawaysEn: [
      "A secret is a value whose possession grants access; treat it so from creation.",
      "Deleting the secret line fixes nothing: history and clones keep it; rotation is the cure.",
      "gitleaks in pre-commit hooks, the pipeline gate, and over full history.",
      "Secrets in a secret manager with runtime injection; best, short-lived identities with no static secret.",
      "Separate secrets per environment and service, least privilege, scheduled rotation.",
    ],
    glossary: [
      {
        term: "Secret",
        termAr: "السر",
        definition: {
          ar: "قيمة يمنح امتلاكها وصولًا كمفتاح أو رمز أو كلمة مرور.",
          en: "A value whose possession grants access, like a key, token, or password.",
        },
      },
      {
        term: "Rotation",
        termAr: "التدوير",
        definition: {
          ar: "إلغاء سر قديم وإصدار جديد فيصبح المسرب عديم القيمة.",
          en: "Revoking an old secret and issuing a new one, voiding the leaked copy.",
        },
      },
      {
        term: "Secret Manager",
        termAr: "مدير الأسرار",
        definition: {
          ar: "نظام حفظ وحقن وتدقيق وتدوير للأسرار وقت التشغيل.",
          en: "A system storing, injecting, auditing, and rotating secrets at runtime.",
        },
      },
      {
        term: "Entropy",
        termAr: "العشوائية (الإنتروبيا)",
        definition: {
          ar: "قياس عشوائية سلسلة يساعد كشف أسرار مجهولة الصيغة.",
          en: "Randomness measure helping detect secrets of unknown format.",
        },
      },
      {
        term: "Least Privilege",
        termAr: "أقل صلاحية",
        definition: {
          ar: "منح كل هوية وسر الحد الأدنى اللازم لعمله فقط.",
          en: "Granting each identity and secret only the minimum needed.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# فحص أسرار مبسّط بالأنماط — قيم مزيفة فقط\nimport re\nlines = [\'aws_key = "AKIAIOSFODNN7EXAMPLE"\', \'region = "eu-west-1"\', \'token = "ghp_1234567890abcdefghij"\']\npatterns = {"aws-key": r"AKIA[0-9A-Z]{16}", "github-token": r"ghp_[A-Za-z0-9]{20,}"}\nfor i, line in enumerate(lines, 1):\n    hits = [n for n, p in patterns.items() if re.search(p, line)]\n    print(f"line {i}: {\'LEAK \' + \',\'.join(hits) if hits else \'ok\'}")\n# المخرجات الحرفية عند التشغيل:\n# line 1: LEAK aws-key\n# line 2: ok\n# line 3: LEAK github-token',
    quiz: [
      {
        questionAr: "اكتشفت مفتاحًا حقيقيًا في تاريخ Git؛ أول إجراء:",
        questionEn: "You found a real key in Git history; first action:",
        optionsAr: [
          "إلغاء المفتاح وتدويره فورًا ثم فحص آثار الاستغلال",
          "حذف السطر في التزام جديد والاطمئنان، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "إعادة تسمية المستودع حتى لا يجده أحد، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "انتظار نهاية الأسبوع لمراجعة الأمر بهدوء، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Revoke and rotate the key immediately, then check exploitation traces",
          "Delete the line in a new commit and relax in all cases and contexts without any exception",
          "Rename the repository so nobody finds it whatever the system size or runtime environment",
          "Wait for the weekend to review calmly as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 0,
        explanationAr:
          "البوتات تستغل المفاتيح المسربة خلال دقائق؛ الإلغاء يسبق كل تنظيف تجميلي.",
        explanationEn:
          "Bots exploit leaked keys within minutes; revocation precedes all cosmetic cleanup.",
      },
      {
        questionAr: "أي مما يلي ليس سرًا؟",
        questionEn: "Which of these is not a secret?",
        optionsAr: [
          "كلمة مرور قاعدة بيانات الإنتاج، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "اسم منطقة سحابية عام مثل eu-west-1",
          "مفتاح توقيع خاص، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "رمز وصول لمنصة دفع، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Production database password in all cases and contexts without any exception",
          "A public cloud region name like eu-west-1",
          "A private signing key whatever the system size or runtime environment",
          "A payment platform access token as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 1,
        explanationAr:
          "المنطقة إعداد عادي لا يمنح امتلاكها أي وصول؛ الباقي يمنح قدرات مباشرة.",
        explanationEn:
          "The region is ordinary config granting no access; the rest grant direct capabilities.",
      },
      {
        questionAr: "أفضل مكان لسر إنتاج متعدد الخدمات:",
        questionEn: "The best home for a multi-service production secret:",
        optionsAr: [
          "ملف نصي على حاسوب مطور واحد، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "تعليق داخل الشيفرة المصدرية، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "مدير أسرار بحقن وقت تشغيل وتدقيق وتدوير",
          "رسالة مثبتة في قناة محادثة الفريق، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "A text file on one developer's machine in all cases and contexts without any exception",
          "A comment inside the source code whatever the system size or runtime environment",
          "A secret manager with runtime injection, audit, and rotation",
          "A pinned message in the team chat channel as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 2,
        explanationAr:
          "مدير الأسرار يجمع الحفظ الآمن والحقن والتدقيق والتدوير في مكان محكوم.",
        explanationEn:
          "A secret manager combines secure storage, injection, audit, and rotation under governance.",
      },
      {
        questionAr: "لماذا سر منفصل لكل بيئة؟",
        questionEn: "Why separate secrets per environment?",
        optionsAr: [
          "لزيادة عدد الملفات في المشروع، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "لأن المنصات تفرض ذلك قانونيًا دائمًا، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "لجعل التدوير أبطأ وأصعب عمدًا، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
          "حتى لا يفتح تسرب بيئة اختبار باب الإنتاج",
        ],
        optionsEn: [
          "To increase file count in the project in all cases and contexts without any exception",
          "Because platforms always legally require it whatever the system size or runtime environment",
          "To deliberately make rotation slower and harder as an absolute rule allowing no tuning, graduation, or review",
          "So a test-environment leak cannot open production",
        ],
        answer: 3,
        explanationAr:
          "الفصل يحد أثر أي تسرب واحد ويكشف مصدره من هوية السر نفسه.",
        explanationEn:
          "Separation limits any single leak's impact and reveals its source from the secret's identity.",
      },
    ],
  },
  {
    slug: "container-image-security-trivy",
    titleAr: "أمن صور الحاويات: Trivy والصور الأساسية النحيفة من الصفر",
    titleEn: "Container Image Security: Trivy and Slim Base Images from Zero",
    summaryAr:
      "صورة الحاوية (Container Image) تحمل نظام تشغيل ومكتبات كاملة قد تخفي مئات الثغرات. تتعلم تشريح الصورة وطبقاتها، وفحصها بTrivy، واختيار صورة أساسية (Base Image) نحيفة ومحدثة، والبناء متعدد المراحل (Multi-stage Build)، والتشغيل كمستخدم غير جذري، وتثبيت الصور بالبصمة (Digest).",
    summaryEn:
      "A container image carries a full operating system and libraries that may hide hundreds of vulnerabilities. You learn image anatomy and layers, scanning with Trivy, choosing a slim updated base image, multi-stage builds, running as a non-root user, and pinning images by digest.",
    duration: "85 دقيقة",
    source: "https://aquasecurity.github.io/trivy/",
    prerequisitesAr: [
      "فهم أساسي للحاويات وDocker أو استعداد لتعلمه من هذا الدرس.",
      "درس التبعيات SCA: الثغرات المعروفة ودرجات الخطورة.",
    ],
    prerequisitesEn: [
      "Basic containers/Docker understanding or readiness to learn it here.",
      "The SCA lesson: known vulnerabilities and severity scores.",
    ],
    objectivesAr: [
      "شرح طبقات الصورة ولماذا كل طبقة سطح ثغرات محتمل.",
      "فحص صورة بTrivy وقراءة التقرير وفرز النتائج.",
      "اختيار صورة أساسية نحيفة ومحدثة وتثبيتها بالبصمة.",
      "كتابة Dockerfile متعدد المراحل بمستخدم غير جذري.",
      "دمج فحص الصورة بوابة في الأنبوب قبل النشر.",
    ],
    objectivesEn: [
      "Explain image layers and why each is a potential vulnerability surface.",
      "Scan an image with Trivy, read the report, and triage findings.",
      "Choose a slim updated base image and pin it by digest.",
      "Write a multi-stage Dockerfile with a non-root user.",
      "Gate image scanning in the pipeline before release.",
    ],
    explanationAr: [
      "الحاوية (Container) عملية معزولة تشغل تطبيقك مع بيئته، والصورة (Image) قالبها الجاهز: طبقات (Layers) متراكبة تبدأ بصورة أساسية (Base Image) فيها نظام تشغيل مبسّط ومكتبات، ثم طبقات تبعياتك وشيفرتك. كل طبقة ملفات حقيقية قد تحمل ثغرات معروفة: مكتبة تشفير قديمة في الأساس، حزمة نظام لم تحدث منذ سنة. صورة ضخمة بأدوات بناء وصدفة كاملة سطح هجوم أوسع وفرصة أكبر لمهاجم اخترق التطبيق أن يستخدم أدواتك ضده.",
      "فحص الصور امتداد طبيعي لSCA: Trivy يجرد حزم نظام التشغيل والمكتبات داخل الصورة ويقارنها بقواعد الثغرات، ويفحص أيضًا أسرارًا مضمّنة وإعدادات Dockerfile خطرة. النتيجة النموذجية لصورة قديمة: مئات النتائج معظمها في الأساس لا في شيفرتك، وعلاجها الأسرع غالبًا ترقية الصورة الأساسية لا مطاردة كل حزمة. لهذا اختيار الأساس وتحديثه المنتظم قرار أمني من الدرجة الأولى.",
      "الوصفة العملية: أساس نحيف (Slim أو Alpine أو distroless بلا صدفة أصلًا)، بناء متعدد المراحل (Multi-stage) يبقي أدوات البناء خارج الصورة النهائية، مستخدم غير جذري (Non-root) حتى لا يكون اختراق التطبيق اختراقًا كاملًا، تثبيت الأساس بالبصمة (Digest) لا بوسم متحرك، وإعادة بناء مجدولة دورية تلتقط إصلاحات الأساس حتى بلا تغيير شيفرة. صورة صغيرة محدثة مفحوصة: هذا هو الهدف القابل للقياس.",
    ],
    explanationEn: [
      "A container is an isolated process running your app with its environment; the image is its ready template: stacked layers starting from a base image with a mini operating system and libraries, then your dependency and code layers. Every layer is real files that may carry known flaws: an old crypto library in the base, a system package unupdated for a year. A bloated image with build tools and a full shell is wider attack surface and more tools for an attacker who breached the app to use against you.",
      "Image scanning is SCA's natural extension: Trivy inventories OS packages and libraries inside the image against vulnerability databases, and also checks embedded secrets and dangerous Dockerfile settings. The typical result for an old image: hundreds of findings, mostly in the base not your code, and the fastest cure is usually upgrading the base image, not chasing each package. Hence base choice and regular updates are first-class security decisions.",
      "The practical recipe: a slim base (slim, Alpine, or distroless with no shell at all), multi-stage builds keeping build tools out of the final image, a non-root user so app compromise is not total compromise, pinning the base by digest not a moving tag, and scheduled periodic rebuilds picking up base fixes even without code changes. A small, updated, scanned image: that is the measurable goal.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: Dockerfile خطير وآمن",
          en: "From zero: dangerous and safe Dockerfiles",
        },
        paragraphs: {
          ar: [
            "النسخة الخطرة: أساس كامل بوسم latest المتحرك، تشغيل كجذر، نسخ كل شيء بما فيه ملف الأسرار المحتمل. النسخة الآمنة: بناء متعدد المراحل، أساس نحيف مثبت، مستخدم غير جذري، و‎.dockerignore‎ يستبعد الأسرار وملفات التطوير. قارن سطرًا سطرًا ولاحظ أن الأمان هنا قرارات بناء لا أدوات إضافية.",
            "ملاحظة صدق: لا Docker في بيئة الدرس فلم تُبنَ الصور هنا؛ المخرجات توضيحية الشكل وستبنيها في تمرينك إن توفر Docker لديك أو تراجعها قراءة موجهة.",
          ],
          en: [
            "The dangerous version: full base with moving latest tag, running as root, copying everything including a possible secrets file. The safe version: multi-stage build, pinned slim base, non-root user, and .dockerignore excluding secrets and dev files. Compare line by line; security here is build decisions, not extra tools.",
            "Honesty note: no Docker in the lesson environment, so images were not built here; output is illustrative in shape and you will build in the exercise if Docker is available, or review guided.",
          ],
        },
        code: {
          language: "dockerfile",
          snippet:
            '# آمن: بناء متعدد المراحل وأساس نحيف ومستخدم غير جذري\nFROM python:3.12-slim AS build        # مرحلة بناء بأدواتها\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\n\nFROM python:3.12-slim                  # صورة نهائية نحيفة\nWORKDIR /app\nCOPY --from=build /usr/local/lib/python3.12/site-packages /usr/local/lib/python3.12/site-packages\nCOPY app.py .\nRUN useradd --create-home appuser      # مستخدم غير جذري\nUSER appuser                           # التشغيل بلا صلاحيات جذر\nCMD ["python", "app.py"]',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) مرحلة بناء تثبت التبعيات. (2) صورة نهائية جديدة تنسخ الناتج فقط فتبقى أدوات البناء خارجها. (3) إنشاء مستخدم عادي والتحول إليه قبل التشغيل. (4) أمر تشغيل بصيغة قائمة بلا صدفة وسيطة.",
            en: "Line by line: (1) build stage installs dependencies. (2) a fresh final image copies only the result, leaving build tools out. (3) create a normal user and switch to it before running. (4) exec-form command with no intermediate shell.",
          },
          expectedOutput:
            "# مخرجات توضيحية: صورة نهائية أصغر بكثير من نسخة مرحلة واحدة\n# وفحص Trivy: نتائج أقل لأن سطح الحزم أضيق",
        },
        callout: {
          kind: "security",
          title: {
            ar: "الجذر داخل الحاوية خطر مضاعف",
            en: "Root inside the container is doubled risk",
          },
          body: {
            ar: "تطبيق يعمل كجذر (Root) داخل حاوية مخترقة يمنح المهاجم صلاحيات واسعة وطريقًا أقصر للهروب للنواة المضيفة. USER غير جذري سطر واحد يغير المعادلة.",
            en: "An app running as root in a breached container gives the attacker broad powers and a shorter path to escaping to the host kernel. One non-root USER line changes the equation.",
          },
        },
      },
      {
        title: {
          ar: "افحص بTrivy وافرز بذكاء",
          en: "Scan with Trivy and triage smartly",
        },
        paragraphs: {
          ar: [
            "أمر واحد يفحص صورة: trivy image اسمها:وسمها. التقرير يجمع بالحزمة والثغرة والخطورة والإصدار المُصلح. فرز عملي: رقِّ الأساس أولًا فقد يزيل معظم النتائج دفعة، ثم عالج ما بقي في تبعياتك، ووثق ما لا إصلاح له مع مراقبته. ومقارنة صورتين قبل الترقية وبعدها بعدد النتائج عالية الخطورة مقياس تقدم صادق تعرضه للفريق.",
            "وفي الأنبوب: ابنِ الصورة، افحصها بعتبة عالية، ولا تدفعها لسجل الصور (Registry) إلا ناجحة. صورة لم تفحص لا تنشر — قاعدة بسيطة تحسم جدالات كثيرة.",
          ],
          en: [
            "One command scans an image: trivy image name:tag. The report groups by package, vulnerability, severity, and fixed version. Practical triage: upgrade the base first — it may remove most findings at once — then handle what remains in your dependencies, documenting unfixed ones under watch. Comparing high-severity counts before and after upgrade is an honest progress metric to show the team.",
            "In the pipeline: build the image, scan it at a high threshold, and push to the registry only if it passes. An unscanned image does not ship — a simple rule settling many arguments.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# بوابة فحص صورة في الأنبوب قبل الدفع للسجل\n- name: بناء الصورة\n  run: docker build -t myapp:${{ github.sha }} .\n- name: فحص الصورة بTrivy\n  uses: aquasecurity/trivy-action@0.24.0\n  with:\n    image-ref: myapp:${{ github.sha }}\n    severity: HIGH,CRITICAL\n    ignore-unfixed: true\n    exit-code: '1'                      # فشل = لا دفع للسجل",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) بناء بوسم هو بصمة الالتزام فيرتبط كل إصدار بشيفرته بدقة. (2) فحص الصورة المبنية نفسها لا صورة أخرى. (3) عتبة مانعة قبل أي دفع. لم يُشغّل هنا لغياب Docker والأداة؛ المخرجات توضيحية.",
            en: "Line by line: (1) build tagged with the commit SHA so each release binds exactly to its code. (2) scan the very image just built, not another. (3) blocking threshold before any push. Not run here without Docker and the tool; output illustrative.",
          },
          expectedOutput:
            "# مخرجات توضيحية: Total: 3 (HIGH: 2, CRITICAL: 1) في حزمة أساس قديمة\n# القرار: ترقية الأساس وإعادة البناء والفحص",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "أعد البناء دوريًا بلا تغيير شيفرة",
            en: "Rebuild periodically with no code change",
          },
          body: {
            ar: "إصلاحات أمنية في الأساس لا تصلك إن لم تعيد البناء. إعادة بناء أسبوعية مجدولة وفحصها ونشرها إن نجحت تبقي الصورة حية آمنة.",
            en: "Base security fixes never reach you without rebuilding. A scheduled weekly rebuild, scan, and release-if-green keeps the image alive and safe.",
          },
        },
      },
      {
        title: {
          ar: "الوسم المتحرك مقابل البصمة الثابتة",
          en: "Moving tag versus fixed digest",
        },
        paragraphs: {
          ar: [
            "وسم مثل latest أو 3.12 يشير اليوم لصورة وغدًا لأخرى، فبناءان من الشيفرة نفسها قد ينتجان صورتين مختلفتين دون أن يدري أحد — كابوس قابلية إعادة الإنتاج (Reproducibility) والتحقيق عند حادث. البصمة (Digest) بصمة محتوى تشفيرية ‎sha256:...‎ تثبت الصورة بعينها. الممارسة الناضجة: ثبّت الأساس بالبصمة، وحدّثها بطلبات ترقية آلية مجدولة تراجع وتفحص، فتجمع الثبات والتحديث معًا.",
            "وأدوات مثل Dependabot وRenovate تدعم تحديث بصمات Docker آليًا، فيصلك طلب ترقية أساس أسبوعي بفحص مرفق بدل مفاجآت صامتة.",
          ],
          en: [
            "A tag like latest or 3.12 points to one image today and another tomorrow, so two builds of the same code can produce different images unnoticed — a reproducibility and incident-investigation nightmare. A digest is a cryptographic content hash, sha256:..., pinning the exact image. Mature practice: pin the base by digest and update it via scheduled automated upgrade PRs that get reviewed and scanned, combining stability with freshness.",
            "Tools like Dependabot and Renovate support automated Docker digest updates, so a weekly base-upgrade PR arrives with scan results instead of silent surprises.",
          ],
        },
        code: {
          language: "dockerfile",
          snippet:
            "# تثبيت الأساس بالبصمة — الصورة بعينها لا وسم متحرك\nFROM python:3.12-slim@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef\n# البصمة أعلاه توضيحية الشكل؛ خذ الحقيقية من سجل الصور\n# وحدّثها بطلبات ترقية آلية مجدولة مفحوصة",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) الوسم للقراءة البشرية والبصمة للحسم الآلي. (2) البصمة المعروضة مثال شكلي لا صورة حقيقية — لا تنسخها كما هي. (3) التحديث بطلبات آلية يحفظ الثبات دون تجميد أمني.",
            en: "Line by line: (1) tag for human reading, digest for machine certainty. (2) the shown digest is a shape example, not a real image — do not copy it as-is. (3) automated update PRs preserve stability without security freezing.",
          },
          expectedOutput:
            "# مخرجات توضيحية: بناءان متتاليان ينتجان البصمة نفسها\n# وأي تغيير في الأساس يظهر طلب ترقية صريحًا قابلًا للمراجعة",
        },
        callout: {
          kind: "note",
          title: {
            ar: "distroless أقصى النحافة",
            en: "Distroless: maximum slimness",
          },
          body: {
            ar: "صور distroless من Google بلا صدفة ولا مدير حزم: سطح هجوم أدنى لكن تصحيح الأخطاء أصعب. اخترها للخدمات الناضجة المستقرة.",
            en: "Google's distroless images have no shell or package manager: minimal attack surface but harder debugging. Choose them for mature stable services.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرارات صورة آمنة وأثر كل منها",
          en: "Secure image decisions and their impact",
        },
        headers: {
          ar: ["القرار", "الأثر الأمني", "الكلفة"],
          en: ["Decision", "Security impact", "Cost"],
        },
        rows: [
          {
            cellsAr: [
              "أساس نحيف أو distroless",
              "حزم أقل فثغرات معروفة أقل",
              "تصحيح أخطاء أصعب قليلًا",
            ],
            cellsEn: [
              "Slim or distroless base",
              "Fewer packages, fewer known flaws",
              "Slightly harder debugging",
            ],
          },
          {
            cellsAr: [
              "بناء متعدد المراحل",
              "أدوات البناء خارج الصورة النهائية",
              "Dockerfile أطول قليلًا",
            ],
            cellsEn: [
              "Multi-stage build",
              "Build tools out of final image",
              "Slightly longer Dockerfile",
            ],
          },
          {
            cellsAr: [
              "مستخدم غير جذري",
              "اختراق التطبيق لا يعني سيطرة كاملة",
              "ضبط صلاحيات ملفات بعناية",
            ],
            cellsEn: [
              "Non-root user",
              "App breach is not total control",
              "Careful file-permission setup",
            ],
          },
          {
            cellsAr: [
              "تثبيت بالبصمة",
              "بناء قابل لإعادة الإنتاج والتحقيق",
              "طلبات تحديث مجدولة",
            ],
            cellsEn: [
              "Digest pinning",
              "Reproducible, investigable builds",
              "Scheduled update PRs",
            ],
          },
          {
            cellsAr: [
              "إعادة بناء دورية مفحوصة",
              "إصلاحات الأساس تصلك باستمرار",
              "أنبوب مجدول واختبارات",
            ],
            cellsEn: [
              "Periodic scanned rebuilds",
              "Base fixes reach you continuously",
              "Scheduled pipeline and tests",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وسم latest في الإنتاج",
          en: "latest tag in production",
        },
        body: {
          ar: "لا تعرف ما شُحن ولا تستطيع الرجوع بدقة عند حادث. وسم ببصمة الالتزام وثبّت الأساس بالبصمة.",
          en: "You do not know what shipped and cannot roll back precisely in an incident. Tag with commit SHA and pin the base by digest.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسخ كل شيء إلى الصورة",
          en: "Copying everything into the image",
        },
        body: {
          ar: "COPY . قد يضمّن ‎.env‎ ومفاتيح وملفات تطوير داخل طبقات الصورة للأبد. ‎.dockerignore‎ صارم ونسخ محدد الملفات.",
          en: "COPY . may embed .env, keys, and dev files in image layers forever. Strict .dockerignore and explicit file copies.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فحص الصورة مرة عند إنشائها فقط",
          en: "Scanning the image only at creation",
        },
        body: {
          ar: "قواعد الثغرات تتحدث يوميًا فتصبح صورة نظيفة مكشوفة بصمت. فحص مجدول للصور المنشورة وإعادة بناء دورية.",
          en: "Vulnerability databases update daily, silently exposing a once-clean image. Scheduled scans of published images and periodic rebuilds.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "حوّل Dockerfile خطيرًا لآمن",
          en: "Convert a dangerous Dockerfile to safe",
        },
        prompt: {
          ar: "Dockerfile بأساس latest وتشغيل جذري وCOPY . — أعد كتابته بأساس نحيف وبناء متعدد المراحل ومستخدم غير جذري و.dockerignore، وبرر كل تغيير بسطر.",
          en: "A Dockerfile with latest base, root execution, and COPY . — rewrite it with slim base, multi-stage build, non-root user, and .dockerignore, justifying each change in a line.",
        },
        requirements: {
          ar: [
            "Dockerfile آمن كامل",
            ".dockerignore يستبعد الأسرار",
            "تبرير كل تغيير",
          ],
          en: [
            "Complete safe Dockerfile",
            ".dockerignore excluding secrets",
            "Justification per change",
          ],
        },
        hint: {
          ar: "ابدأ من مثال الدرس وعدّل لغة مشروعك؛ كل سطر تغيير يقابل خطرًا سمّيته في الدرس.",
          en: "Start from the lesson example adapted to your language; each changed line maps to a named danger.",
        },
        solution: {
          language: "dockerfile",
          code: 'FROM node:20-slim AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nFROM node:20-slim\nWORKDIR /app\nCOPY --from=build /app/node_modules ./node_modules\nCOPY src ./src\nUSER node\nCMD ["node", "src/index.js"]\n# .dockerignore: .env, .git, node_modules, *.pem',
          explanation: {
            ar: "الأساس النحيف يقلل الحزم، والمرحلتان تبقيان أدوات البناء خارجًا، وUSER node يلغي الجذر، و.dockerignore يمنع تسرب الأسرار للطبقات.",
            en: "Slim base cuts packages, two stages keep build tools out, USER node removes root, and .dockerignore prevents secrets leaking into layers.",
          },
        },
      },
      {
        title: {
          ar: "خطة ترقية أساس مثقل بالثغرات",
          en: "Upgrade plan for a vulnerability-heavy base",
        },
        prompt: {
          ar: "فحص صورة أظهر 180 نتيجة عالية معظمها في أساس قديم. اكتب خطة ترقية وقياس قبل/بعد ونشر آمن مع رجوع.",
          en: "An image scan showed 180 high findings, mostly in an old base. Write an upgrade plan with before/after measurement and safe release with rollback.",
        },
        requirements: {
          ar: [
            "قياس قبل الترقية بعدد النتائج",
            "ترقية أساس وإعادة فحص",
            "نشر تدريجي وخطة رجوع بالبصمة السابقة",
          ],
          en: [
            "Before measurement by finding count",
            "Base upgrade and rescan",
            "Gradual release and rollback by previous digest",
          ],
        },
        hint: {
          ar: "رقِّ الأساس وحده أولًا وقِس؛ تغييرات متزامنة كثيرة تخفي سبب أي كسر.",
          en: "Upgrade the base alone first and measure; many simultaneous changes hide the cause of any breakage.",
        },
        solution: {
          language: "text",
          code: "# قبل: 180 HIGH/CRITICAL — توثيق التقرير\n# ترقية الأساس لإصدار مدعوم حديث، إعادة بناء وفحص: الهدف هبوط جذري\n# نشر تدريجي بمراقبة، والرجوع للبصمة السابقة جاهز فورًا عند أي كسر",
          explanation: {
            ar: "القياس قبل/بعد يحول الترقية من انطباع إلى دليل، والرجوع بالبصمة الدقيقة يجعل النشر قابلًا للعكس بثقة.",
            en: "Before/after measurement turns the upgrade from impression into evidence, and rollback by exact digest makes release confidently reversible.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل طبقة في الصورة ملفات حقيقية قد تحمل ثغرات؛ الأساس أكبرها أثرًا.",
      "Trivy يجرد حزم الصورة ويقارنها بقواعد الثغرات، وبوابته قبل الدفع للسجل.",
      "أساس نحيف وبناء متعدد المراحل ومستخدم غير جذري وصفة الصورة الآمنة.",
      "ثبّت بالبصمة لا بوسم متحرك، وحدّث بطلبات آلية مجدولة مفحوصة.",
      "إعادة بناء وفحص دوريان لأن قواعد الثغرات تتحدث يوميًا.",
    ],
    takeawaysEn: [
      "Every image layer is real files that may carry flaws; the base matters most.",
      "Trivy inventories image packages against vulnerability databases; its gate precedes registry push.",
      "Slim base, multi-stage build, non-root user: the secure image recipe.",
      "Pin by digest, not moving tags; update via scheduled scanned automated PRs.",
      "Periodic rebuild and rescan because vulnerability databases update daily.",
    ],
    glossary: [
      {
        term: "Container Image",
        termAr: "صورة الحاوية",
        definition: {
          ar: "قالب طبقي جاهز لتشغيل تطبيق مع بيئته.",
          en: "A layered template for running an app with its environment.",
        },
      },
      {
        term: "Base Image",
        termAr: "الصورة الأساسية",
        definition: {
          ar: "طبقة البداية بنظام مبسّط ومكتبات أساسية.",
          en: "The starting layer with a mini OS and core libraries.",
        },
      },
      {
        term: "Multi-stage Build",
        termAr: "البناء متعدد المراحل",
        definition: {
          ar: "بناء بأدوات كاملة ثم نسخ الناتج لصورة نهائية نحيفة.",
          en: "Building with full tools then copying output to a slim final image.",
        },
      },
      {
        term: "Digest",
        termAr: "البصمة",
        definition: {
          ar: "بصمة محتوى تشفيرية تثبت صورة بعينها.",
          en: "A cryptographic content hash pinning an exact image.",
        },
      },
      {
        term: "Registry",
        termAr: "سجل الصور",
        definition: {
          ar: "مستودع حفظ وتوزيع صور الحاويات.",
          en: "A repository storing and distributing container images.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# محاكاة فرز فحص صورة: نتائج بحسب الطبقة والخطورة\nfindings = [("base", "critical", 4), ("base", "high", 61), ("deps", "high", 7), ("deps", "medium", 12), ("app", "high", 1)]\nblocking = sum(c for layer, sev, c in findings if sev in ("high", "critical"))\nbase_share = sum(c for layer, sev, c in findings if layer == "base")\ntotal = sum(c for _, _, c in findings)\nprint(f"total={total} blocking={blocking}")\nprint(f"base layer share={base_share/total:.0%} -> upgrade base first")\n# المخرجات الحرفية عند التشغيل:\n# total=85 blocking=73\n# base layer share=76% -> upgrade base first',
    quiz: [
      {
        questionAr: "معظم نتائج فحص صورة قديمة عادة في:",
        questionEn: "Most findings in an old image scan usually sit in:",
        optionsAr: [
          "الصورة الأساسية وحزم نظامها القديمة",
          "شيفرة التطبيق نفسها فقط",
          "اسم الصورة ووسمها النصي",
          "سجل الصور الذي حفظها",
        ],
        optionsEn: [
          "The base image and its old system packages",
          "The application code itself only",
          "The image name and its text tag",
          "The registry that stored it",
        ],
        answer: 0,
        explanationAr:
          "الأساس يحمل نظامًا ومكتبات كاملة تشيخ بسرعة إن لم تحدث وتعد بناؤها.",
        explanationEn:
          "The base carries a full system and libraries aging fast without updates and rebuilds.",
      },
      {
        questionAr: "فائدة البناء متعدد المراحل أمنيًا:",
        questionEn: "The security benefit of multi-stage builds:",
        optionsAr: [
          "تسريع الإنترنت للمستخدمين النهائيين",
          "إبقاء أدوات البناء خارج الصورة النهائية فتضيق سطح الهجوم",
          "تشفير الصورة تلقائيًا بمفتاح قوي",
          "إلغاء الحاجة لفحص الثغرات نهائيًا",
        ],
        optionsEn: [
          "Speeding the internet for end users",
          "Keeping build tools out of the final image, narrowing attack surface",
          "Automatically encrypting the image with a strong key",
          "Eliminating the need for vulnerability scanning entirely",
        ],
        answer: 1,
        explanationAr:
          "أدوات أقل في الصورة تعني ثغرات معروفة أقل وأدوات أقل بيد مهاجم مخترق.",
        explanationEn:
          "Fewer tools in the image means fewer known flaws and fewer tools for a breaching attacker.",
      },
      {
        questionAr: "لماذا التثبيت بالبصمة بدل وسم latest؟",
        questionEn: "Why pin by digest instead of the latest tag?",
        optionsAr: [
          "البصمة أقصر وأسهل حفظًا للبشر",
          "الوسم ممنوع قانونيًا في كل الدول",
          "الوسم متحرك فيتغير المحتوى بصمت، والبصمة تثبت صورة بعينها",
          "البصمة تسرع تشغيل الحاوية دائمًا",
        ],
        optionsEn: [
          "Digests are shorter and easier for humans to memorize",
          "Tags are legally banned in every country",
          "Tags move so content changes silently; digests pin an exact image",
          "Digests always speed container startup",
        ],
        answer: 2,
        explanationAr:
          "الثبات شرط إعادة الإنتاج والتحقيق والرجوع الدقيق عند الحوادث.",
        explanationEn:
          "Stability is the condition for reproducibility, investigation, and precise rollback.",
      },
      {
        questionAr: "تشغيل التطبيق كمستخدم غير جذري يفيد لأنه:",
        questionEn: "Running the app as non-root helps because:",
        optionsAr: [
          "يجعل الصورة أصغر حجمًا تلقائيًا، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "يلغي كل ثغرات المكتبات المعروفة، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "يسرع بناء الصورة في الأنبوب، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
          "يحد أثر اختراق التطبيق فلا يمنح سيطرة كاملة",
        ],
        optionsEn: [
          "It automatically makes the image smaller in all cases and contexts without any exception",
          "It eliminates all known library vulnerabilities whatever the system size or runtime environment",
          "It speeds image builds in the pipeline as an absolute rule allowing no tuning, graduation, or review",
          "It limits app-breach impact instead of granting total control",
        ],
        answer: 3,
        explanationAr:
          "أقل صلاحية داخل الحاوية كما خارجها: اختراق محدود لا سيطرة شاملة.",
        explanationEn:
          "Least privilege inside the container as outside: a limited breach, not total control.",
      },
    ],
  },
];
