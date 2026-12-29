import type { CourseLesson } from "@/data/course-types";

export const terraformUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "testing-validation-policy",
    titleAr:
      "الاختبار والتحقق والسياسات: بوابات قبل السحابة (Testing, validation, and policy)",
    titleEn: "Testing, validation, and policy: gates before the cloud",
    summaryAr:
      "طبقات دفاع قبل أي تطبيق: fmt وvalidate وtflint، واختبارات Terraform ‏(terraform test) بوحدات ومحاكاة مزودات (Mock Providers)، وفحص أمني Checkov وtfsec، وسياسات OPA/Conftest وSentinel، وخطافات pre-commit تجعل الجودة عادة آلية لا بطولة فردية.",
    summaryEn:
      "Defence layers before any apply: fmt, validate, and tflint; Terraform tests with units and mock providers; security scanning with Checkov and tfsec; OPA/Conftest and Sentinel policies; and pre-commit hooks making quality an automated habit, not individual heroism.",
    duration: "65 دقيقة",
    source: "https://developer.hashicorp.com/terraform/language/tests",
    prerequisitesAr: [
      "إعادة هيكلة آمنة وقواعد دورة حياة ضيقة.",
      "متغيرات بتحقق ووحدات بعقود مستقرة.",
      "طلبات سحب ومراجعات كعادة فريق.",
    ],
    prerequisitesEn: [
      "Safe refactoring and narrow lifecycle rules.",
      "Variables with validation and modules with stable contracts.",
      "Pull requests and reviews as team habit.",
    ],
    objectivesAr: [
      "ترتيب بوابات فحص من الأسرع إلى الأعمق.",
      "كتابة اختبارات وحدة بلا سحابة بمزودات محاكاة.",
      "فحص أمني آلي يكشف فتحًا وتشفيرًا وصلاحيات.",
      "سياسات ترفض خططًا مخالفة قبل التطبيق.",
      "ربط البوابات بخطافات وCI بلا إبطاء مفرط.",
    ],
    objectivesEn: [
      "Order check gates from fastest to deepest.",
      "Write unit tests without cloud using mock providers.",
      "Automated security scanning exposing opening, encryption, permissions.",
      "Policies rejecting violating plans before apply.",
      "Wire gates into hooks and CI without excessive slowing.",
    ],
    explanationAr: [
      "بوابات الجودة طبقات بسرعات مختلفة: fmt وvalidate في ثوانٍ عند كل حفظ، وtflint يكشف ممارسات مهملة كإصدارات غير مثبتة ومتغيرات غير مستخدمة وقواعد مزود خاصة، وفحص أمني يقرأ الكود والخطة بحثًا عن منافذ مفتوحة وتخزين غير مشفر وصلاحيات واسعة. كل طبقة تمسك فئة أخطاء أرخص من اكتشافها في إنتاج، وترتيبها من الأسرع يجعل الفشل مبكرًا واضحًا.",
      "اختبارات Terraform بملفات .tftest.hcl تؤكد سلوك وحدات ومشاريع: مدخلات معينة تنتج مخرجات وخصائص متوقعة، وقيم خاطئة ترفض بالتحقق. مزودات المحاكاة (Mock Providers) تولّد قيمًا وهمية بلا حساب سحابي ولا كلفة ولا بطء، فتعمل اختبارات وحدة في CI لكل طلب سحب. اختبارات تكامل حقيقية بحساب تدريب معزول تتحقق دوريًا من أن المحاكاة لم تكذب عن الواقع.",
      "السياسات (Policy as Code) قواعد مؤسسية ترفض خططًا مخالفة آليًا: لا تخزين عام، لا منفذ إداري للعالم، وسوم إلزامية، مناطق مسموحة، أحجام معتمدة. OPA مع Conftest يفحص خطة JSON بقواعد Rego، وSentinel داخل HCP Terraform يفرض قبل التطبيق. سياسة جيدة رسالتها تعليمية تخبر المهندس بالإصلاح، واستثناءاتها موثقة بمهلة ومالك لا ثقوب صامتة.",
      "خطافات pre-commit تشغّل البوابات السريعة قبل الالتزام، وCI يعيدها كاملة قبل الدمج، فلا يعتمد الانضباط على ذاكرة فرد. احذر بوابات بطيئة أو مزعجة بأخطاء كاذبة كثيرة؛ فريق يتجاوزها عادة أسوأ من بوابات أقل موثوقة. قس زمن البوابات ودقة إنذاراتها وحسّنها كمنتج داخلي له مستخدمون هم مهندسوك.",
    ],
    explanationEn: [
      "Quality gates are layers at different speeds: fmt and validate in seconds at every save, tflint exposing neglected practices like unpinned versions, unused variables, and provider-specific rules, and security scanning reading code and plan for open ports, unencrypted storage, and broad permissions. Each layer catches an error class cheaper than discovering it in production, and ordering fastest-first makes failure early and clear.",
      "Terraform tests in .tftest.hcl files assert module and project behaviour: given inputs produce expected outputs and attributes, and wrong values are rejected by validation. Mock providers generate fake values with no cloud account, cost, or slowness, so unit tests run in CI on every pull request. Real integration tests in an isolated training account periodically verify the mock did not lie about reality.",
      "Policy as code is institutional rules automatically rejecting violating plans: no public storage, no admin port to the world, mandatory tags, allowed regions, approved sizes. OPA with Conftest checks plan JSON with Rego rules, and Sentinel inside HCP Terraform enforces before apply. A good policy message is educational, telling the engineer the fix, and its exceptions are documented with deadline and owner, not silent holes.",
      "Pre-commit hooks run fast gates before committing, and CI reruns them fully before merge, so discipline does not depend on individual memory. Beware slow gates or noisy false positives; a team habitually bypassing them is worse than fewer trusted gates. Measure gate time and alert precision and improve them as an internal product whose users are your engineers.",
    ],
    sections: [
      {
        title: {
          ar: "اختبار وحدة بمحاكاة مزود (Unit test with a mock provider)",
          en: "Unit test with a mock provider",
        },
        paragraphs: {
          ar: [
            "اختبار وحدة شبكة بمزود محاكاة يؤكد أن مدخلات بيئة إنتاج تنتج فرعيات خاصة ووسومًا إلزامية ونطاقات محسوبة صحيحة، دون أي اتصال سحابي. اختبار ثانٍ يؤكد رفض بيئة غير مسموحة بالتحقق. هذه اختبارات عقد سريعة تعمل في ثوانٍ وتمسك كسر واجهة قبل أن يصل مستهلكين.",
            "قيم محاكاة افتراضية قد تخفي افتراضات صيغة معرفات أو حدود مزود حقيقية؛ لذلك اختبارات تكامل دورية بحساب تدريب معزول تنشئ موارد حقيقية صغيرة وتدمرها، تتحقق أن الوحدة تعمل في الواقع لا في المحاكاة فقط. الطبقتان معًا سرعة يومية وصدق دوري.",
          ],
          en: [
            "A network module test with a mock provider asserts production environment inputs produce private subnets, mandatory tags, and correctly computed ranges, with no cloud contact. A second test asserts an unallowed environment is rejected by validation. These fast contract tests run in seconds and catch interface breakage before it reaches consumers.",
            "Default mock values can hide assumptions about ID formats or real provider limits; therefore periodic integration tests in an isolated training account create small real resources and destroy them, verifying the module works in reality, not only simulation. The two layers together give daily speed and periodic truth.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            '# tests/network.tftest.hcl\nmock_provider "aws" {}\n\nvariables {\n  environment = "prod"\n  cidr_block  = "10.0.0.0/16"\n  azs         = ["eu-west-1a", "eu-west-1b"]\n}\n\nrun "private_subnets_and_tags" {\n  command = plan\n  assert {\n    condition     = length(module.network.private_subnet_ids) == 2\n    error_message = "Expected one private subnet per AZ."\n  }\n}\n\nrun "rejects_bad_environment" {\n  command = plan\n  variables { environment = "production" }\n  expect_failures = [var.environment]\n}',
          explanation: {
            ar: "اختبارا عقد وتحقق بمحاكاة مزود بلا سحابة ولا كلفة.",
            en: "Contract and validation tests with a mock provider, no cloud or cost.",
          },
          expectedOutput: "Success! 2 passed, 0 failed.",
        },
        table: {
          title: {
            ar: "جدول إرشاد: أي بوابة لأي خطأ؟ (Decision guide: which gate for which error?)",
            en: "Decision guide: which gate for which error?",
          },
          headers: {
            ar: ["الخطأ", "البوابة", "السرعة"],
            en: ["Error", "Gate", "Speed"],
          },
          rows: [
            {
              cellsAr: [
                "أسلوب وبنية ومراجع",
                "fmt + validate",
                "ثوانٍ عند الحفظ",
              ],
              cellsEn: [
                "Style, structure, references",
                "fmt + validate",
                "Seconds at save",
              ],
            },
            {
              cellsAr: ["ممارسات مهملة وإصدارات", "tflint", "ثوانٍ في خطاف وCI"],
              cellsEn: [
                "Neglected practices and versions",
                "tflint",
                "Seconds in hook and CI",
              ],
            },
            {
              cellsAr: [
                "سلوك وحدة وعقدها",
                "terraform test بمحاكاة",
                "ثوانٍ لكل طلب سحب",
              ],
              cellsEn: [
                "Module behaviour and contract",
                "terraform test with mocks",
                "Seconds per pull request",
              ],
            },
            {
              cellsAr: [
                "فتح وتشفير وصلاحيات",
                "Checkov / tfsec",
                "دقائق في CI",
              ],
              cellsEn: [
                "Opening, encryption, permissions",
                "Checkov / tfsec",
                "Minutes in CI",
              ],
            },
            {
              cellsAr: [
                "قواعد مؤسسية على خطة",
                "OPA/Conftest أو Sentinel",
                "قبل تطبيق، رفض آلي",
              ],
              cellsEn: [
                "Institutional rules on plan",
                "OPA/Conftest or Sentinel",
                "Before apply, automatic rejection",
              ],
            },
            {
              cellsAr: [
                "صدق واقع مزود",
                "اختبار تكامل حساب تدريب",
                "دوري مجدول",
              ],
              cellsEn: [
                "Real provider truth",
                "Training-account integration test",
                "Periodic scheduled",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر العقد لا التفاصيل (Tip: test the contract, not details)",
            en: "Tip: test the contract, not details",
          },
          body: {
            ar: "تأكيدات على مخرجات وخصائص معلنة تصمد أمام إعادة هيكلة داخلية؛ تأكيد تفاصيل داخلية يكسر كل تحسين.",
            en: "Assertions on declared outputs and attributes survive internal refactoring; asserting internals breaks every improvement.",
          },
        },
      },
      {
        title: {
          ar: "فحص أمني وسياسات رفض (Security scanning and rejecting policies)",
          en: "Security scanning and rejecting policies",
        },
        paragraphs: {
          ar: [
            "ماسح أمني يقرأ كودك وخطة JSON فيعلم على مخزن عام ومنفذ إداري مفتوح وتخزين بلا تشفير وصلاحية نجمة واسعة، مع مرجع قاعدة وإصلاح مقترح. تعامل مع نتائجه كمراجعة أمنية آلية: أصلح الحقيقي، ووثق استثناءً بمالك ومهلة لما هو مقصود ومبرر، ولا تعطل الماسح كله لضجيج قاعدة واحدة.",
            "سياسة مؤسسية ترفض خطة بلا وسوم مالك وبيئة أو بمنطقة غير مسموحة قبل التطبيق، برسالة تعليمية. السياسة كود يراجع ويختبر كأي كود، وتغييرها قرار أمني موثق. بوابة ترفض بلا تفسير تولّد تجاوزات؛ بوابة تشرح الإصلاح تبني عادة صحيحة.",
          ],
          en: [
            "A security scanner reads your code and plan JSON, flagging a public bucket, open admin port, unencrypted storage, and broad star permission, with rule reference and suggested fix. Treat results as automated security review: fix the real, document an exception with owner and deadline for the deliberate and justified, and never disable the whole scanner for one rule's noise.",
            "An institutional policy rejects a plan without owner and environment tags or in an unallowed region before apply, with an educational message. Policy is code reviewed and tested like any code, and changing it is a documented security decision. A gate rejecting without explanation breeds bypasses; a gate explaining the fix builds correct habit.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "terraform plan -out=tfplan\nterraform show -json tfplan > plan.json\ncheckov -f plan.json            # security scan of the actual plan\nconftest test plan.json -p policy/   # institutional rules on the plan\n# FAIL: bucket sanad-logs is public (CKV_AWS_20) -> block public access\n# FAIL: missing Owner tag (policy/tags.rego) -> add local.common_tags",
          explanation: {
            ar: "فحص وسياسة على الخطة الفعلية لا الكود وحده برسائل إصلاح.",
            en: "Scanning and policy on the actual plan, not code alone, with fix messages.",
          },
          expectedOutput: "2 checks failed, 41 passed. Fix before apply.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: افحص الخطة لا الكود فقط (Security: scan the plan, not only code)",
            en: "Security: scan the plan, not only code",
          },
          body: {
            ar: "قيم متغيرات ووحدات قد تفتح ما يبدو مغلقًا في الكود؛ خطة JSON هي الحقيقة التي ستطبق.",
            en: "Variable and module values can open what looks closed in code; plan JSON is the truth that will apply.",
          },
        },
      },
      {
        title: {
          ar: "خطافات وCI بلا إزعاج (Hooks and CI without annoyance)",
          en: "Hooks and CI without annoyance",
        },
        paragraphs: {
          ar: [
            "pre-commit يشغّل fmt وvalidate وtflint واختبارات سريعة قبل الالتزام فيمسك الخطأ عند كاتبه بسياقه الكامل. CI يعيد كل شيء مضافًا إليه فحص وسياسة وخطة، وينشر الخطة تعليقًا على طلب السحب للمراجعة. بوابة أخيرة قبل الدمج لا تعتمد على جهاز فرد أو ذاكرته.",
            "حافظ على سرعة ودقة البوابات: زمن خطاف يتجاوز دقيقة يدفع لتجاوزه، وإنذارات كاذبة متكررة تعلم الفريق التجاهل. قس وحسّن ووثق استثناءات بمهل. جودة بواباتك تحدد جودة بنيتك؛ عاملها كمنتج داخلي بمالك ومقاييس لا سكربتات منسية.",
          ],
          en: [
            "Pre-commit runs fmt, validate, tflint, and fast tests before committing, catching error at its author with full context. CI reruns everything plus scanning, policy, and plan, publishing the plan as a pull-request comment for review. A final gate before merge depending on no individual's machine or memory.",
            "Keep gates fast and precise: a hook over a minute pushes bypassing, and repeated false alarms teach the team to ignore. Measure, improve, and document exceptions with deadlines. Your gates' quality determines your infrastructure quality; treat them as an internal product with owner and metrics, not forgotten scripts.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# .pre-commit-config.yaml (shape)\n# - terraform_fmt, terraform_validate, terraform_tflint\n# - terraform test (mock providers, seconds)\n# CI on pull request:\n# - init + validate + tflint + test + checkov + conftest\n# - plan published as PR comment for human review\n# Merge blocked until every gate is green.",
          explanation: {
            ar: "بوابات سريعة محليًا وكاملة في CI قبل دمج أي تغيير.",
            en: "Fast gates locally and complete gates in CI before merging any change.",
          },
          expectedOutput: "All checks passed. Plan comment posted for review.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بوابة مزعجة تُتجاوز عادة (Warning: an annoying gate gets habitually bypassed)",
            en: "Warning: an annoying gate gets habitually bypassed",
          },
          body: {
            ar: "بطء وإنذارات كاذبة يعلمان التجاوز؛ بوابات أقل سريعة دقيقة خير من جدار ضجيج يتسلقه الجميع.",
            en: "Slowness and false alarms teach bypassing; fewer fast precise gates beat a noise wall everyone climbs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار بمحاكاة فقط بلا صدق واقع (Mistake: mock-only testing with no reality truth)",
          en: "Mistake: mock-only testing with no reality truth",
        },
        body: {
          ar: "قيم وهمية تخفي حدود مزود حقيقية؛ تكامل دوري بحساب تدريب معزول يكمل الصورة.",
          en: "Fake values hide real provider limits; periodic integration in an isolated training account completes the picture.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعطيل ماسح لضجيج قاعدة (Mistake: disabling a scanner for one rule's noise)",
          en: "Mistake: disabling a scanner for one rule's noise",
        },
        body: {
          ar: "تخسر كل حمايته لعيب واحد؛ وثق استثناءً ضيقًا بمالك ومهلة وأبقِ الباقي حارسًا.",
          en: "You lose all its protection for one flaw; document a narrow exception with owner and deadline and keep the rest guarding.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: سياسة ترفض بلا تفسير (Mistake: policy rejecting without explanation)",
          en: "Mistake: policy rejecting without explanation",
        },
        body: {
          ar: "مهندس لا يعرف الإصلاح يتجاوز أو ييأس؛ رسالة تعليمية بمرجع وإصلاح مقترح دائمًا.",
          en: "An engineer not knowing the fix bypasses or despairs; educational message with reference and suggested fix, always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختبارا عقد ورفض (Exercise: contract and rejection tests)",
          en: "Exercise: contract and rejection tests",
        },
        prompt: {
          ar: "اكتب اختبار محاكاة يؤكد مخرجات وحدة مخزن آمن، واختبار رفض لاسم مخزن غير صالح بالتحقق.",
          en: "Write a mock test asserting a secure bucket module's outputs, and a rejection test for an invalid bucket name by validation.",
        },
        requirements: {
          ar: [
            "تأكيد على عقد معلن لا تفاصيل داخلية.",
            "expect_failures لقيمة خاطئة.",
          ],
          en: [
            "Assertion on declared contract, not internals.",
            "expect_failures for a wrong value.",
          ],
        },
        hint: {
          ar: "محاكاة مزود تجعل الاختبار بلا سحابة ولا كلفة.",
          en: "A mock provider makes the test cloudless and costless.",
        },
        solution: {
          language: "hcl",
          code: 'mock_provider "aws" {}\nrun "secure_outputs" {\n  command = plan\n  variables { name = "sanad-logs-prod" }\n  assert {\n    condition     = output.bucket_id != ""\n    error_message = "Bucket ID output must be published."\n  }\n}\nrun "rejects_bad_name" {\n  command = plan\n  variables { name = "Invalid_Name!" }\n  expect_failures = [var.name]\n}',
          explanation: {
            ar: "عقد ورفض مختبَران بمحاكاة سريعة في CI.",
            en: "Contract and rejection tested by fast mock in CI.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة وسوم إلزامية (Exercise: mandatory tags policy)",
          en: "Exercise: mandatory tags policy",
        },
        prompt: {
          ar: "اكتب قاعدة سياسة ترفض خطة بموارد بلا وسمي مالك وبيئة، برسالة تعليمية تخبر بالإصلاح.",
          en: "Write a policy rule rejecting a plan with resources missing owner and environment tags, with an educational fix message.",
        },
        requirements: {
          ar: ["رفض آلي قبل تطبيق.", "رسالة تخبر المهندس بالإصلاح بالضبط."],
          en: [
            "Automatic rejection before apply.",
            "A message telling the engineer the exact fix.",
          ],
        },
        hint: {
          ar: "افحص خطة JSON لأنها الحقيقة التي ستطبق.",
          en: "Check plan JSON because it is the truth that will apply.",
        },
        solution: {
          language: "bash",
          code: '# policy/tags.rego (shape)\n# deny[msg] {\n#   resource := input.resource_changes[_]\n#   not resource.change.after.tags.Owner\n#   msg := sprintf("%s missing Owner tag; merge local.common_tags", [resource.address])\n# }\nconftest test plan.json -p policy/',
          explanation: {
            ar: "سياسة وسوم ترفض برسالة إصلاح تعليمية قبل التطبيق.",
            en: "A tags policy rejecting with an educational fix message before apply.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بوابات طبقات من الأسرع إلى الأعمق.",
      "اختبارات محاكاة عقد سريعة بلا سحابة.",
      "تكامل دوري يتحقق من صدق المحاكاة.",
      "فحص وسياسة على خطة JSON الفعلية.",
      "خطافات وCI عادة آلية لا بطولة فردية.",
    ],
    takeawaysEn: [
      "Gates are layers from fastest to deepest.",
      "Mock contract tests are fast and cloudless.",
      "Periodic integration verifies mock truth.",
      "Scanning and policy on actual plan JSON.",
      "Hooks and CI make automated habit, not individual heroism.",
    ],
    glossary: [
      {
        term: "مزود محاكاة (Mock Provider)",
        definition: {
          ar: "مزود محاكاة: قيم وهمية لاختبار بلا سحابة.",
          en: "Fake values for cloudless testing.",
        },
      },
      {
        term: "سياسة ككود (Policy as Code)",
        definition: {
          ar: "سياسة ككود: قواعد مؤسسية ترفض خططًا مخالفة آليًا.",
          en: "Institutional rules automatically rejecting violating plans.",
        },
      },
      {
        term: "فحص أمني (Security Scanning)",
        definition: {
          ar: "فحص أمني: كشف فتح وتشفير وصلاحيات آليًا.",
          en: "Automated exposure of opening, encryption, permissions.",
        },
      },
      {
        term: "خطاف قبل التزام (Pre-commit Hook)",
        definition: {
          ar: "خطاف: بوابات سريعة قبل الالتزام محليًا.",
          en: "Fast gates before committing locally.",
        },
      },
      {
        term: "اختبار تكامل (Integration Test)",
        definition: {
          ar: "اختبار تكامل: موارد حقيقية صغيرة بحساب تدريب معزول.",
          en: "Small real resources in an isolated training account.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform demo: test shape\n# mock_provider "aws" {}\n# run "contract" { command = plan\n#   assert { condition = output.bucket_id != ""\n#            error_message = "contract output required" } }\nlocals { gates = ["fmt", "validate", "tflint", "test", "scan", "policy"] }\noutput "gates" { value = local.gates }',
    quiz: [
      {
        questionAr:
          "وحدة شبكة يجب أن تنتج فرعيات خاصة وترفض بيئة خاطئة، بلا سحابة في CI. الأداة؟",
        questionEn:
          "A network module must produce private subnets and reject a wrong environment, cloudless in CI. The tool?",
        optionsAr: [
          "terraform test بمزود محاكاة وتأكيدات عقد وexpect_failures",
          "تطبيق إنتاج تجريبي",
          "فحص بصري للكود",
          "حذف التحقق",
        ],
        optionsEn: [
          "terraform test with a mock provider, contract assertions, and expect_failures",
          "Experimental production apply",
          "Visual code inspection",
          "Delete validation",
        ],
        answer: 0,
        explanationAr: "المحاكاة تختبر العقد والرفض بسرعة بلا حساب ولا كلفة.",
        explanationEn:
          "Mocks test contract and rejection fast with no account or cost.",
      },
      {
        questionAr:
          "كود يبدو مغلقًا لكن قيم متغيرات تفتح مخزنًا عامًا في الخطة. بوابة تمسكه؟",
        questionEn:
          "Code looks closed but variable values open a public bucket in the plan. Gate catching it?",
        optionsAr: [
          "fmt وحده",
          "فحص أمني وسياسة على خطة JSON الفعلية قبل التطبيق",
          "validate وحده",
          "تنسيق أسماء",
        ],
        optionsEn: [
          "fmt alone",
          "Security scanning and policy on actual plan JSON before apply",
          "validate alone",
          "Name formatting",
        ],
        answer: 1,
        explanationAr: "الخطة حقيقة ما سيطبق بقيمه الفعلية لا نوايا الكود.",
        explanationEn:
          "The plan is the truth of what will apply with actual values, not code intentions.",
      },
      {
        questionAr:
          "ماسح أمني يزعج بقاعدة كاذبة متكررة والفريق يعطله كله. العلاج المهني؟",
        questionEn:
          "A security scanner annoys with a repeated false rule and the team disables it entirely. Professional cure?",
        optionsAr: [
          "تعطيل دائم كامل",
          "تجاهل كل النتائج",
          "استثناء ضيق موثق بمالك ومهلة لتلك القاعدة وإبقاء باقي الحماية",
          "حذف الماسح من CI",
        ],
        optionsEn: [
          "Permanent full disable",
          "Ignore all results",
          "A narrow documented exception with owner and deadline for that rule, keeping the rest of protection",
          "Remove scanner from CI",
        ],
        answer: 2,
        explanationAr: "عيب قاعدة لا يبرر خسارة جدار حماية كامل.",
        explanationEn:
          "One rule's flaw does not justify losing a whole protection wall.",
      },
      {
        questionAr:
          "اختبارات محاكاة خضراء لكن وحدة تفشل في سحابة حقيقية لحد مزود. الفجوة؟",
        questionEn:
          "Mock tests green but a module fails in real cloud on a provider limit. The gap?",
        optionsAr: [
          "fmt ناقص",
          "وسوم ناقصة",
          "قفل حالة",
          "غياب اختبار تكامل دوري بحساب تدريب معزول يتحقق من صدق المحاكاة",
        ],
        optionsEn: [
          "Missing fmt",
          "Missing tags",
          "State lock",
          "Missing periodic integration test in an isolated training account verifying mock truth",
        ],
        answer: 3,
        explanationAr: "المحاكاة سرعة يومية والتكامل صدق دوري؛ طبقتان معًا.",
        explanationEn:
          "Mocks are daily speed and integration periodic truth; two layers together.",
      },
    ],
  },
  {
    slug: "security-secrets-iam",
    titleAr:
      "الأمن والأسرار والهوية: أقل امتياز بلا مفاتيح دائمة (Security, secrets, and identity)",
    titleEn:
      "Security, secrets, and identity: least privilege without permanent keys",
    summaryAr:
      "تأمين دورة Terraform كاملة: هوية قصيرة العمر بـOIDC في CI بدل مفاتيح دائمة، وأقل امتياز (Least Privilege) لأدوار التطبيق والقراءة، وأسرار من مدير أسرار وقيم عابرة (Ephemeral) لا تستقر في الحالة، وتشفير حالة وتدقيق وصول ومسح تسرب.",
    summaryEn:
      "Securing the whole Terraform cycle: short-lived OIDC identity in CI instead of permanent keys, least privilege for apply and read roles, secrets from a secrets manager and ephemeral values not settling in state, plus state encryption, access auditing, and leak scanning.",
    duration: "65 دقيقة",
    source:
      "https://developer.hashicorp.com/terraform/language/values/variables",
    prerequisitesAr: [
      "بوابات اختبار وفحص وسياسات قبل السحابة.",
      "حالة سر وخلفية بعيدة مقفلة مشفرة.",
      "افتراض أدوار محدودة قابلة للتدقيق.",
    ],
    prerequisitesEn: [
      "Test, scan, and policy gates before cloud.",
      "State as secret and locked encrypted remote backend.",
      "Assuming limited auditable roles.",
    ],
    objectivesAr: [
      "استبدال مفاتيح دائمة بهوية OIDC قصيرة في CI.",
      "فصل دور خطة قراءة فقط عن دور تطبيق محدود.",
      "إدارة أسرار بلا التزام كود ولا استقرار حالة زائد.",
      "تقييد شبكة وتشفير وصلاحيات موارد منشأة.",
      "تدقيق وصول وكشف تسرب وتدوير عند حادث.",
    ],
    objectivesEn: [
      "Replace permanent keys with short OIDC identity in CI.",
      "Separate a read-only plan role from a limited apply role.",
      "Manage secrets with no code commit and no excess state settling.",
      "Restrict network, encryption, and permissions of created resources.",
      "Audit access, detect leaks, and rotate on incident.",
    ],
    explanationAr: [
      "مفتاح سحابي دائم في أسرار CI قنبلة موقوتة: تسربه يعني صلاحيات كاملة حتى يكتشف ويدور يدويًا. هوية OIDC تربط CI بمزود السحابة بثقة موقعة: كل تشغيل يحصل على اعتماد مؤقت بدقائق، مقيد بمستودع وفرع وبيئة محددة. لا سر طويل يعيش ولا يدور؛ الثقة بمعرفات تشغيل موقعة قابلة للتدقيق والإلغاء الفوري بقطع علاقة الثقة.",
      "أقل امتياز (Least Privilege) فصل أدوار: دور خطة يقرأ فقط في طلبات السحب فيعرض فرقًا دون قدرة تغيير، ودور تطبيق محدود بنطاق مشروع وبيئة يعمل بعد دمج وموافقة فقط. صلاحيات نجمة إدارية لدور تطبيق تعني أن أي كود مدمج يملك السحابة كلها؛ حدود دور بموارد ووسوم ومناطق تجعل ضرر خطأ أو اختراق محصورًا قابلًا للاحتواء.",
      "الأسرار لا تعيش في كود ولا tfvars ملتزم ولا متغيرات عادية؛ تأتي من مدير أسرار كمصدر بيانات حساس أو متغير بيئة CI، وتدور دوريًا وبعد أي اشتباه. قيم عابرة (Ephemeral) في Terraform الحديث تتيح تمرير أسرار لعمليات دون حفظها في الحالة أو الخطة حيث يدعم المزود، فتقل أسطح التسرب. وما استقر في الحالة رغم ذلك يحمى بتشفير مخزن ووصول مقيد وسجل تدقيق.",
      "أمن الموارد المنشأة مسؤولية كودك: تخزين خاص مشفر، شبكات بلا فتح إداري للعالم، قواعد بيانات بلا عمومية، سجلات تدفق وتدقيق مفعلة، وصلاحيات خدمة محدودة بمهمتها. ماسحات وسياسات الدرس السابق تحرس هذه القرارات آليًا، وتدقيق وصول دوري يكشف صلاحيات متراكمة لم تعد لازمة. الأمن طبقات هوية وسر وشبكة وتدقيق لا إعداد واحد.",
    ],
    explanationEn: [
      "A permanent cloud key in CI secrets is a timed bomb: leaking it means full permissions until discovered and manually rotated. OIDC identity links CI to the cloud provider with signed trust: each run receives temporary credentials lasting minutes, bound to a specific repository, branch, and environment. No long secret lives or rotates; trust rests on signed run identities, auditable and instantly revocable by cutting the trust relationship.",
      "Least privilege separates roles: a plan role reads only in pull requests, showing diffs with no change power, and an apply role limited to project and environment scope runs only after merge and approval. Administrative star permissions for an apply role mean any merged code owns the whole cloud; role boundaries by resources, tags, and regions make error or compromise damage containable.",
      "Secrets never live in code, committed tfvars, or ordinary variables; they come from a secrets manager as sensitive data sources or CI environment variables, rotating periodically and after any suspicion. Ephemeral values in modern Terraform pass secrets to operations without storing them in state or plan where the provider supports it, shrinking leak surfaces. What still settles in state is protected by store encryption, restricted access, and audit logging.",
      "Security of created resources is your code's responsibility: private encrypted storage, networks with no admin opening to the world, databases with no publicness, flow and audit logs enabled, and service permissions limited to their task. Prior-lesson scanners and policies guard these decisions automatically, and periodic access auditing exposes accumulated permissions no longer needed. Security is layers of identity, secret, network, and audit, not one setting.",
    ],
    sections: [
      {
        title: {
          ar: "هوية OIDC قصيرة بدل مفاتيح دائمة (Short OIDC identity instead of permanent keys)",
          en: "Short OIDC identity instead of permanent keys",
        },
        paragraphs: {
          ar: [
            "علاقة ثقة بين CI والسحابة بشروط دقيقة: مستودع محدد وفرع رئيسي أو بيئة إنتاج وموافقة بشرية. كل تشغيل يقدم رمز هوية موقعًا فيحصل على اعتماد مؤقت بدقائق لدور محدود. تسرب سجل تشغيل لا يمنح مفتاحًا دائمًا، وإلغاء الثقة يوقف كل شيء فورًا. هذا هو المعيار الحديث لأي خط نشر جاد.",
            "شروط ثقة واسعة تلغي الفائدة: أي مستودع أو أي فرع يفترض دور إنتاج يعني أن طلب سحب من فرع تجريبي قد يصل لصلاحيات خطرة. قيد بالمستودع والبيئة والفرع، وافصل دور خطة قراءة لطلبات السحب عن دور تطبيق لا يعمل إلا بعد دمج وموافقة بيئة محمية.",
          ],
          en: [
            "A trust relationship between CI and cloud with precise conditions: specific repository, main branch or production environment, and human approval. Each run presents a signed identity token receiving temporary minutes-long credentials for a limited role. A leaked run log grants no permanent key, and revoking trust stops everything instantly. This is the modern standard for any serious deployment pipeline.",
            "Broad trust conditions cancel the benefit: any repository or branch assuming a production role means a pull request from an experimental branch may reach dangerous permissions. Bind by repository, environment, and branch, and separate a read-only plan role for pull requests from an apply role running only after merge and protected-environment approval.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# CI identity shape (no permanent keys anywhere):\n# trust: repo=sanad/platform  environment=prod  branch=main\n# plan role:  ReadOnly + state read        (pull requests)\n# apply role: project-scoped write         (merge + approval only)\n# credentials: temporary, minutes, auditable per run\n# leak response: revoke trust relationship -> instant stop",
          explanation: {
            ar: "هوية مؤقتة مقيدة بمستودع وبيئة وفرع وأدوار منفصلة.",
            en: "Temporary identity bound by repository, environment, branch, with separate roles.",
          },
          expectedOutput:
            "Assumed role sanad-apply-prod (expires in 15 minutes)",
        },
        table: {
          title: {
            ar: "جدول إرشاد: أي هوية لأي مرحلة؟ (Decision guide: which identity for which stage?)",
            en: "Decision guide: which identity for which stage?",
          },
          headers: {
            ar: ["المرحلة", "الهوية", "الصلاحية"],
            en: ["Stage", "Identity", "Permission"],
          },
          rows: [
            {
              cellsAr: [
                "خطة طلب سحب",
                "دور قراءة OIDC",
                "قراءة بنية وحالة فقط",
              ],
              cellsEn: [
                "Pull-request plan",
                "OIDC read role",
                "Read infrastructure and state only",
              ],
            },
            {
              cellsAr: [
                "تطبيق بعد دمج وموافقة",
                "دور تطبيق OIDC محدود",
                "كتابة نطاق مشروع وبيئة",
              ],
              cellsEn: [
                "Apply after merge and approval",
                "Limited OIDC apply role",
                "Write project and environment scope",
              ],
            },
            {
              cellsAr: [
                "تشغيل محلي مهندس",
                "دور شخصي مؤقت مدقق",
                "نطاق تطوير لا إنتاج مباشر",
              ],
              cellsEn: [
                "Engineer local run",
                "Audited temporary personal role",
                "Development scope, no direct production",
              ],
            },
            {
              cellsAr: [
                "خدمة تعمل في سحابة",
                "هوية خدمة بمهمة واحدة",
                "أقل صلاحيات مهمتها فقط",
              ],
              cellsEn: [
                "Service running in cloud",
                "Single-task service identity",
                "Least permissions for its task only",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: شروط ثقة ضيقة أو لا فائدة (Security: narrow trust conditions or no benefit)",
            en: "Security: narrow trust conditions or no benefit",
          },
          body: {
            ar: "ثقة بأي مستودع وفرع تفتح دور إنتاج لطلبات تجريبية؛ قيد بمستودع وبيئة وفرع وموافقة.",
            en: "Trusting any repository and branch opens a production role to experimental requests; bind repository, environment, branch, and approval.",
          },
        },
      },
      {
        title: {
          ar: "أسرار بلا استقرار زائد (Secrets without excess settling)",
          en: "Secrets without excess settling",
        },
        paragraphs: {
          ar: [
            "سر قاعدة بيانات يولد ويدور في مدير أسرار، ويقرأ كمصدر بيانات حساس عند الحاجة، أو يمرر قيمة عابرة لعملية لا تحفظه حالة ولا خطة حيث يدعم المزود. كل نسخة إضافية من سر سطح تسرب إضافي: كود وtfvars وسجلات وخطط وحالة ونسخ احتياطية. قلّل النسخ وعمر كل نسخة وعدد من يقرأها.",
            "تدوير سر مخطط أرخص من تدوير حادث: دورية مجدولة تثبت أن التدوير يعمل قبل أن يفرضه تسرب. عند اشتباه تسرب: دور فورًا، وراجع سجلات وصول، وابحث في تاريخ Git والخطط والسجلات عن انتشار، ووثق درسًا يمنع التكرار. حذف سر من ملف لا يمحوه من تاريخ ولا ذاكرة من قرأه.",
          ],
          en: [
            "A database secret is generated and rotated in a secrets manager, read as a sensitive data source when needed, or passed as an ephemeral value to an operation storing it in neither state nor plan where the provider supports it. Every extra copy of a secret is an extra leak surface: code, tfvars, logs, plans, state, backups. Minimize copies, each copy's lifetime, and who can read it.",
            "Planned secret rotation is cheaper than incident rotation: scheduled periodicity proves rotation works before a leak forces it. On suspected leak: rotate immediately, review access logs, search Git history, plans, and logs for spread, and document a lesson preventing recurrence. Deleting a secret from a file erases it from neither history nor readers' memory.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'data "aws_secretsmanager_secret_version" "db" {\n  secret_id = "sanad/prod/db-password"\n}\n\nresource "aws_db_instance" "app" {\n  # ... engine, class, storage, private subnets ...\n  password = data.aws_secretsmanager_secret_version.db.secret_string\n  # sensitive by provider schema; still in state -> protect state store.\n  # Prefer ephemeral/write-only arguments where the provider supports them.\n}',
          explanation: {
            ar: "سر من مدير أسرار لا من كود، مع حماية حالة تستقر فيها قيم.",
            en: "Secret from a secrets manager, not code, with state protection where values settle.",
          },
          expectedOutput: "password = (sensitive value)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حذف سر من Git لا يمحو تسربه (Warning: deleting a secret from Git does not erase its leak)",
            en: "Warning: deleting a secret from Git does not erase its leak",
          },
          body: {
            ar: "يبقى في التاريخ والنسخ وذاكرة القراء؛ التدوير الفوري والتحقيق هما العلاج لا الحذف الشكلي.",
            en: "It remains in history, copies, and readers' memory; immediate rotation and investigation are the cure, not cosmetic deletion.",
          },
        },
      },
      {
        title: {
          ar: "موارد منشأة آمنة افتراضيًا (Created resources secure by default)",
          en: "Created resources secure by default",
        },
        paragraphs: {
          ar: [
            "وحدات منصة آمنة افتراضيًا تجعل الطريق الصحيح أسهل طريق: مخزن خاص مشفر بإصدارات وسجلات، قاعدة خاصة بنسخ وتشفير وحماية حذف، شبكة بسجلات تدفق وبلا فتح إداري، خدمة بهوية مهمة محدودة. مهندس يستدعي الوحدة يحصل على أمن مدمج دون أن يكون خبير أمن، وسياسات ترفض تجاوز الافتراضات الآمنة بلا استثناء موثق.",
            "تدقيق وصول دوري يراجع أدوارًا وصلاحيات متراكمة: دور تطبيق كبرت صلاحياته عبر سنوات، هوية خدمة لم تعد تعمل، استثناء سياسة انتهت مهلته. الأمن يتآكل بالتراكم الصامت؛ مراجعة مجدولة بأدوات تحليل وصول تعيد الحدود إلى قصدها الأول.",
          ],
          en: [
            "Secure-by-default platform modules make the right path the easiest path: private encrypted bucket with versioning and logs, private database with backups, encryption, and deletion protection, network with flow logs and no admin opening, service with limited task identity. An engineer calling the module gets built-in security without being a security expert, and policies reject bypassing safe defaults without documented exception.",
            "Periodic access auditing reviews accumulated roles and permissions: an apply role whose permissions grew over years, a service identity no longer running, a policy exception past its deadline. Security erodes by silent accumulation; scheduled review with access-analysis tools returns boundaries to their original intent.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            'module "secure_bucket" {\n  source = "./modules/secure-bucket"\n  name   = "sanad-logs-${var.environment}"\n  # Inside, fixed by platform policy:\n  # private + encryption + versioning + access logs + public block\n}\n# Policy gate rejects any bucket bypassing the module without\n# a documented exception: owner, reason, expiry date.',
          explanation: {
            ar: "أمن افتراضي بوحدة منصة وسياسة ترفض التجاوز الصامت.",
            en: "Default security by platform module and policy rejecting silent bypass.",
          },
          expectedOutput: "Plan: secure bucket, public access blocked",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الطريق الآمن أسهل طريق (Tip: the safe path is the easiest path)",
            en: "Tip: the safe path is the easiest path",
          },
          body: {
            ar: "وحدات آمنة افتراضيًا تنشر الأمن بالراحة لا بالمحاضرات؛ تجاوزها يحتاج استثناءً موثقًا مقصودًا.",
            en: "Secure-by-default modules spread security by convenience, not lectures; bypassing needs a deliberate documented exception.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفاتيح دائمة في أسرار CI (Mistake: permanent keys in CI secrets)",
          en: "Mistake: permanent keys in CI secrets",
        },
        body: {
          ar: "تسربها صلاحيات كاملة حتى تدوير يدوي؛ هوية OIDC مؤقتة مقيدة هي المعيار الحديث.",
          en: "Their leak means full permissions until manual rotation; bound temporary OIDC identity is the modern standard.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دور تطبيق بصلاحيات إدارية نجمة (Mistake: apply role with star admin permissions)",
          en: "Mistake: apply role with star admin permissions",
        },
        body: {
          ar: "أي كود مدمج يملك السحابة كلها؛ حدود مشروع وبيئة وموارد تجعل الضرر محصورًا.",
          en: "Any merged code owns the whole cloud; project, environment, and resource boundaries contain damage.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: أسرار في tfvars ملتزم (Mistake: secrets in committed tfvars)",
          en: "Mistake: secrets in committed tfvars",
        },
        body: {
          ar: "تاريخ Git ذاكرة لا تنسى؛ مدير أسرار وهوية مؤقتة وتدوير مجدول هي المنظومة.",
          en: "Git history is unforgiving memory; secrets manager, temporary identity, and scheduled rotation are the system.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فصل أدوار خطة وتطبيق (Exercise: separate plan and apply roles)",
          en: "Exercise: separate plan and apply roles",
        },
        prompt: {
          ar: "صمم دوري OIDC لطلبات سحب ودمج إنتاج بشروط ثقة وصلاحيات وحدود نطاق، ووثق سبب كل قيد.",
          en: "Design OIDC roles for pull requests and production merge with trust conditions, permissions, and scope boundaries, documenting each constraint's reason.",
        },
        requirements: {
          ar: ["قراءة فقط لطلبات السحب.", "تطبيق محدود بعد دمج وموافقة بيئة."],
          en: [
            "Read-only for pull requests.",
            "Limited apply after merge and environment approval.",
          ],
        },
        hint: {
          ar: "من يخطط لا يحتاج قدرة تغيير؛ الفصل يقلل سطح الخطر.",
          en: "Whoever plans needs no change power; separation shrinks danger surface.",
        },
        solution: {
          language: "bash",
          code: "# plan role:  trust repo=sanad/platform, event=pull_request\n#             permissions: ReadOnly + state read, no write anywhere\n# apply role: trust repo=sanad/platform, environment=prod, branch=main\n#             permissions: write scoped to project tags + prod account\n#             requires protected-environment approval before assuming",
          explanation: {
            ar: "هويتان منفصلتان بثقة وصلاحيات على قدر المرحلة.",
            en: "Two separate identities with trust and permissions sized to the stage.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تدوير سر مسرب (Exercise: leaked secret rotation plan)",
          en: "Exercise: leaked secret rotation plan",
        },
        prompt: {
          ar: "سر قاعدة ظهر في سجل CI: اكتب خطوات احتواء وتدوير وتحقيق ووقاية بترتيب زمني ومسؤوليات.",
          en: "A database secret appeared in a CI log: write containment, rotation, investigation, and prevention steps in time order with responsibilities.",
        },
        requirements: {
          ar: [
            "تدوير فوري قبل تحليل طويل.",
            "بحث انتشار في تاريخ وسجلات وخطط.",
          ],
          en: [
            "Immediate rotation before long analysis.",
            "Spread search across history, logs, and plans.",
          ],
        },
        hint: {
          ar: "السر المسرب يفترض مستخدمًا حتى يثبت العكس.",
          en: "A leaked secret is assumed used until proven otherwise.",
        },
        solution: {
          language: "bash",
          code: "# 1 rotate now in secrets manager + update consumers (owner: on-call)\n# 2 revoke old secret version; check DB access logs for misuse\n# 3 search Git history, CI logs, plans for spread; purge where possible\n# 4 fix log masking + add secret scanning gate (owner: platform)\n# 5 post-incident note: cause, blast radius, prevention, deadline",
          explanation: {
            ar: "احتواء وتدوير وتحقيق ووقاية بمسؤوليات وترتيب زمني.",
            en: "Containment, rotation, investigation, and prevention with responsibilities and time order.",
          },
        },
      },
    ],
    takeawaysAr: [
      "هوية OIDC مؤقتة بدل مفاتيح دائمة.",
      "دور خطة قراءة ودور تطبيق محدود منفصلان.",
      "أسرار من مدير وقيم عابرة تقلل الاستقرار.",
      "موارد آمنة افتراضيًا بوحدات منصة وسياسات.",
      "تدقيق وصول وتدوير مجدول يمنعان التآكل الصامت.",
    ],
    takeawaysEn: [
      "Temporary OIDC identity instead of permanent keys.",
      "Separate read plan role and limited apply role.",
      "Secrets from a manager; ephemeral values reduce settling.",
      "Secure-by-default resources via platform modules and policies.",
      "Access auditing and scheduled rotation prevent silent erosion.",
    ],
    glossary: [
      {
        term: "هوية مؤقتة (OIDC Identity)",
        definition: {
          ar: "هوية مؤقتة: اعتماد دقائق بثقة موقعة مقيدة.",
          en: "Minutes-long credentials by bound signed trust.",
        },
      },
      {
        term: "أقل امتياز (Least Privilege)",
        definition: {
          ar: "أقل امتياز: صلاحيات على قدر المهمة والنطاق فقط.",
          en: "Permissions sized to task and scope only.",
        },
      },
      {
        term: "قيمة عابرة (Ephemeral Value)",
        definition: {
          ar: "قيمة عابرة: سر يمر لعملية دون حفظ حالة أو خطة.",
          en: "A secret passing to an operation stored in neither state nor plan.",
        },
      },
      {
        term: "مدير أسرار (Secrets Manager)",
        definition: {
          ar: "مدير أسرار: توليد وتدوير وتدقيق وصول للأسرار.",
          en: "Secret generation, rotation, and access auditing.",
        },
      },
      {
        term: "سطح تسرب (Leak Surface)",
        definition: {
          ar: "سطح تسرب: كل نسخة ومكان قد يهرب منه سر.",
          en: "Every copy and place a secret could escape from.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform demo: identity shape, no permanent keys\n# CI -> OIDC trust (repo + environment + branch) -> temporary role\n# plan role: read-only | apply role: scoped write after approval\nlocals {\n  identity_rule = "temporary, bound, least privilege, auditable"\n}\noutput "rule" { value = local.identity_rule }',
    quiz: [
      {
        questionAr:
          "مفاتيح سحابية دائمة في أسرار CI تسربت في سجل. العلاج الجذري بعد التدوير؟",
        questionEn:
          "Permanent cloud keys in CI secrets leaked in a log. Root cure after rotation?",
        optionsAr: [
          "مفاتيح أطول",
          "هوية OIDC مؤقتة مقيدة بمستودع وبيئة وفرع بلا مفاتيح دائمة",
          "إخفاء السجلات فقط",
          "تدوير سنوي",
        ],
        optionsEn: [
          "Longer keys",
          "Temporary OIDC identity bound by repository, environment, and branch with no permanent keys",
          "Only hide logs",
          "Annual rotation",
        ],
        answer: 1,
        explanationAr: "إلغاء السر الدائم يلغي فئة التسرب كلها لا حادثًا واحدًا.",
        explanationEn:
          "Eliminating the permanent secret eliminates the whole leak class, not one incident.",
      },
      {
        questionAr: "طلب سحب من فرع تجريبي حصل على دور تطبيق إنتاج. الخلل؟",
        questionEn:
          "A pull request from an experimental branch obtained the production apply role. The flaw?",
        optionsAr: [
          "قفل حالة",
          "تنسيق كود",
          "شروط ثقة واسعة؛ قيد بمستودع وبيئة وفرع وموافقة ودور خطة قراءة منفصل",
          "وسوم ناقصة",
        ],
        optionsEn: [
          "State lock",
          "Code formatting",
          "Broad trust conditions; bind repository, environment, branch, approval, with a separate read plan role",
          "Missing tags",
        ],
        answer: 2,
        explanationAr: "الثقة الواسعة تلغي فائدة الهوية المؤقتة كاملة.",
        explanationEn:
          "Broad trust cancels the whole benefit of temporary identity.",
      },
      {
        questionAr: "سر حذف من ملف ملتزم فاطمأن الفريق. التقييم؟",
        questionEn:
          "A secret was deleted from a committed file and the team relaxed. Assessment?",
        optionsAr: [
          "انتهى الخطر تمامًا",
          "يكفي تغيير اسم الملف",
          "الحذف يمحو التاريخ",
          "ما يزال في التاريخ والنسخ؛ تدوير فوري وتحقيق انتشار واجبان",
        ],
        optionsEn: [
          "Danger fully ended",
          "Renaming the file suffices",
          "Deletion erases history",
          "It remains in history and copies; immediate rotation and spread investigation are mandatory",
        ],
        answer: 3,
        explanationAr: "Git ذاكرة موزعة؛ الحذف الشكلي لا يعالج تسربًا.",
        explanationEn:
          "Git is distributed memory; cosmetic deletion does not treat a leak.",
      },
      {
        questionAr:
          "دور تطبيق بصلاحيات إدارية كاملة على كل الحساب. الخطر البنيوي؟",
        questionEn:
          "An apply role with full admin permissions on the whole account. Structural danger?",
        optionsAr: [
          "أي كود مدمج أو اختراق يملك السحابة كلها بلا حدود احتواء",
          "بطء خطة فقط",
          "كلفة أعلى دائمًا",
          "لا خطر مع مراجعة",
        ],
        optionsEn: [
          "Any merged code or compromise owns the whole cloud with no containment boundary",
          "Only slower plans",
          "Always higher cost",
          "No danger with review",
        ],
        answer: 0,
        explanationAr: "أقل امتياز يجعل الضرر محصورًا قابلًا للاحتواء والتدقيق.",
        explanationEn:
          "Least privilege makes damage bounded, containable, and auditable.",
      },
    ],
  },
  {
    slug: "cicd-terraform",
    titleAr:
      "CI/CD لTerraform: خطة في طلب السحب وتطبيق بعد الدمج (CI/CD for Terraform)",
    titleEn: "CI/CD for Terraform: plan in the pull request, apply after merge",
    summaryAr:
      "خط نشر بنية ناضج: بوابات فحص وخطة منشورة في طلب السحب (Pull Request)، وتطبيق تلقائي أو بموافقة بعد الدمج، وترقية بيئات (Promotion) بنفس الكود، وكشف انحراف مجدول، وتزامن آمن يمنع تطبيقات متصارعة، وأدوات مثل GitHub Actions وAtlantis وHCP Terraform.",
    summaryEn:
      "A mature infrastructure pipeline: check gates and a published plan in the pull request, automatic or approved apply after merge, environment promotion with the same code, scheduled drift detection, safe concurrency preventing conflicting applies, and tools like GitHub Actions, Atlantis, and HCP Terraform.",
    duration: "65 دقيقة",
    source:
      "https://developer.hashicorp.com/terraform/automation/automate-terraform",
    prerequisitesAr: [
      "أمن وهوية مؤقتة وأدوار خطة وتطبيق منفصلة.",
      "بوابات اختبار وفحص وسياسات على خطة.",
      "حالة بعيدة مقفلة وفصل بيئات حقيقي.",
    ],
    prerequisitesEn: [
      "Security, temporary identity, and separate plan/apply roles.",
      "Test, scan, and policy gates on the plan.",
      "Locked remote state and real environment separation.",
    ],
    objectivesAr: [
      "بناء خط طلب سحب ببوابات وخطة منشورة للمراجعة.",
      "تطبيق بعد دمج بموافقة بيئة وحفظ خطة مطبقة.",
      "ترقية نفس الكود عبر بيئات بمدخلات مختلفة.",
      "جدولة كشف انحراف وتنبيه فريق بلا تطبيق صامت.",
      "منع تزامن تطبيقات متصارعة بقفل وطابور.",
    ],
    objectivesEn: [
      "Build a pull-request pipeline with gates and a published review plan.",
      "Apply after merge with environment approval and saved applied plan.",
      "Promote the same code across environments with different inputs.",
      "Schedule drift detection and team alerting with no silent apply.",
      "Prevent conflicting concurrent applies with locking and queueing.",
    ],
    explanationAr: [
      "خط بنية ناضج يجعل طلب السحب وحدة تغيير كاملة: بوابات fmt وvalidate واختبار وفحص وسياسة، ثم خطة بدور قراءة تنشر تعليقًا مقروءًا يراجعه بشر بعلامات إنشاء وتعديل واستبدال وحذف. المراجع يوافق على أثر تشغيلي معروض لا على كود مجرد. خطة بلا مراجعة بشرية في إنتاج أتمتة عمياء مهما خضرت بواباتها.",
      "بعد الدمج يعمل تطبيق بدور محدود وموافقة بيئة محمية لإنتاج، مطبقًا خطة محفوظة أو مولدًا خطة جديدة تتحقق من غياب انزلاق منذ المراجعة. حفظ سجل تشغيل وخطة مطبقة وحالة قبل وبعد يجعل كل تغيير قابلًا للتدقيق والتراجع المدروس. تطبيق يدوي من لابتوب بعد وجود خط نشر استثناء حادث موثق لا عادة تتجاوز البوابات.",
      "ترقية البيئات (Promotion) نفس الكود والوحدات بإصدارات مثبتة تمر من تطوير إلى اختبار إلى إنتاج بملفات متغيرات وخلفية مختلفة وموافقات متصاعدة. ما اختبر في اختبار هو ما يطبق في إنتاج عدا المدخلات والحدود؛ كود خاص ببيئة متناثر في شروط يهدم معنى الترقية. فروق بيئات بيانات معلنة لا فروع كود منسية.",
      "كشف انحراف مجدول يشغّل خطة دورية بلا تطبيق وينبه عند فرق غير فارغ: تعديل يدوي أو تغيير خارجي أو مورد مات. وتزامن آمن بطابور تشغيل لكل بيئة وقفل حالة يمنع تطبيقين متصارعين وخطة قديمة تطبق فوق واقع جديد. أدوات التنفيذ متعددة: GitHub Actions بخطوات معلنة، وAtlantis بخطط تعليقات طلبات، وHCP Terraform بتشغيل بعيد وسياسات؛ المبدأ واحد مهما اختلفت الأداة.",
    ],
    explanationEn: [
      "A mature infrastructure pipeline makes the pull request the complete change unit: fmt, validate, test, scan, and policy gates, then a plan with a read role published as a readable comment humans review with create, update, replace, and destroy markers. The reviewer approves a displayed operational effect, not abstract code. A plan with no human review in production is blind automation however green its gates.",
      "After merge, apply runs with a limited role and protected-environment approval for production, applying a saved plan or generating a fresh plan verifying no drift since review. Saving run record, applied plan, and before/after state makes every change auditable and thoughtfully reversible. Manual laptop apply after a pipeline exists is a documented incident exception, not a habit bypassing gates.",
      "Environment promotion is the same code and pinned modules passing from development to staging to production with different variable and backend files and escalating approvals. What was tested in staging is what applies in production except inputs and boundaries; environment-specific code scattered in conditionals destroys promotion meaning. Environment differences are declared data, not forgotten code branches.",
      "Scheduled drift detection runs a periodic plan with no apply and alerts on non-empty diff: manual edit, external change, or dead resource. Safe concurrency with a per-environment run queue and state locking prevents conflicting applies and stale plans applying over new reality. Execution tools vary: GitHub Actions with declared steps, Atlantis with pull-request comment plans, HCP Terraform with remote runs and policies; the principle is one whatever the tool.",
    ],
    sections: [
      {
        title: {
          ar: "طلب سحب بخطة منشورة (Pull request with a published plan)",
          en: "Pull request with a published plan",
        },
        paragraphs: {
          ar: [
            "تعليق خطة مقروء يلخص الإنشاء والتعديل والاستبدال والحذف ويربط التفاصيل الكاملة، مع نتائج بوابات أمن وسياسة وكلفة تقديرية إن توفرت. مراجع يرى حذف قاعدة أو فتح منفذ قبل الدمج لا بعده. خطة ضخمة غير مقروءة علامة تغيير يجب تقسيمه؛ مراجعة مستحيلة ليست مراجعة.",
            "دور خطة قراءة فقط يمنع طلب سحب خبيث أو مخطئ من تغيير واقع أثناء المعاينة. أسرار لا تظهر في تعليق خطة: قيم حساسة مخفية وخطط محفوظة بوصول مقيد. نشر خطة بلا حماية أسرارها تسريب خريطة بنية لفريق أوسع من الحاجة.",
          ],
          en: [
            "A readable plan comment summarizes create, update, replace, and destroy and links full detail, with security, policy, and estimated cost results where available. A reviewer sees a database deletion or port opening before merge, not after. A giant unreadable plan signals a change to split; impossible review is not review.",
            "A read-only plan role prevents a malicious or mistaken pull request from changing reality during preview. Secrets never appear in plan comments: sensitive values hidden and saved plans access-restricted. Publishing a plan without protecting its secrets leaks an infrastructure map wider than needed.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Pull request pipeline (shape):\n# 1 fmt + validate + tflint + terraform test (mock)\n# 2 checkov + conftest on plan JSON\n# 3 plan with READ-ONLY role -> publish summary comment:\n#   Plan: 3 to add, 1 to change, 1 to replace, 0 to destroy\n#   WARNING replace: aws_instance.web (image change)\n# 4 human review approves operational effect, not just code",
          explanation: {
            ar: "خطة منشورة مقروءة ببوابات قبل دمج أي تغيير بنية.",
            en: "A readable published plan with gates before merging any infrastructure change.",
          },
          expectedOutput:
            "Plan comment posted. All gates green. Awaiting review.",
        },
        table: {
          title: {
            ar: "جدول إرشاد: أي أداة خط نشر؟ (Decision guide: which pipeline tool?)",
            en: "Decision guide: which pipeline tool?",
          },
          headers: {
            ar: ["الأداة", "تناسب", "ملاحظة"],
            en: ["Tool", "Fits", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "GitHub Actions",
                "فرق GitHub تريد خطوات معلنة",
                "هوية OIDC وبيئات محمية مدمجة",
              ],
              cellsEn: [
                "GitHub Actions",
                "GitHub teams wanting declared steps",
                "OIDC identity and protected environments built in",
              ],
            },
            {
              cellsAr: [
                "Atlantis",
                "خطط تعليقات طلبات ذاتية الاستضافة",
                "تحكم كامل وبنية تشغيل تملكها",
              ],
              cellsEn: [
                "Atlantis",
                "Self-hosted pull-request comment plans",
                "Full control and run infrastructure you own",
              ],
            },
            {
              cellsAr: [
                "HCP Terraform",
                "تشغيل بعيد وسياسات مدارة",
                "حالة وسياسات وواجهة فريق جاهزة",
              ],
              cellsEn: [
                "HCP Terraform",
                "Managed remote runs and policies",
                "State, policies, and team UI ready",
              ],
            },
            {
              cellsAr: [
                "تطبيق لابتوب يدوي",
                "تعلم وحادث موثق فقط",
                "يتجاوز بوابات ومراجعة وسجلًا",
              ],
              cellsEn: [
                "Manual laptop apply",
                "Learning and documented incident only",
                "Bypasses gates, review, and record",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خطة ضخمة غير مقروءة (Warning: a giant unreadable plan)",
            en: "Warning: a giant unreadable plan",
          },
          body: {
            ar: "مراجعة مستحيلة ليست مراجعة؛ قسّم التغيير حتى يستطيع بشر فهم أثره التشغيلي كاملًا.",
            en: "Impossible review is not review; split the change until a human can understand its full operational effect.",
          },
        },
      },
      {
        title: {
          ar: "تطبيق بعد دمج وترقية بيئات (Apply after merge and environment promotion)",
          en: "Apply after merge and environment promotion",
        },
        paragraphs: {
          ar: [
            "دمج إلى فرع رئيسي يشغّل تطبيق تطوير تلقائيًا، وترقية لاختبار بموافقة خفيفة، وإنتاج بموافقة بيئة محمية ومراجعين مطلوبين. نفس الالتزام والوحدات المثبتة تمر بكل مرحلة؛ فشل مرحلة يوقف الترقية ويحقق قبل تقدم. سجل كل تشغيل يربط التزامًا وخطة وحالة وموافقين في سلسلة تدقيق واحدة.",
            "انزلاق بين خطة مراجعة وتطبيقها خطر: واقع تغير بعد طلب السحب فيطبق أثر لم يراجع. علاجات: خطة محفوظة تطبق كما هي إن لم يتقادم أساسها، أو خطة جديدة قبل التطبيق تقارن بالمراجعة وتوقف عند فرق جوهري. أتمتة تطبق ماضيًا على حاضر متغير بلا تحقق مقامرة زمنية.",
          ],
          en: [
            "Merging to main runs development apply automatically, promotion to staging with light approval, and production with protected-environment approval and required reviewers. The same commit and pinned modules pass each stage; a stage failure stops promotion and investigates before advancing. Each run record links commit, plan, state, and approvers in one audit chain.",
            "Drift between reviewed plan and its apply is a danger: reality changed after the pull request, so an unreviewed effect applies. Remedies: a saved plan applied as-is if its base has not staled, or a fresh pre-apply plan compared with the reviewed one, stopping on material difference. Automation applying past onto changed present without verification is a time gamble.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Promotion of ONE commit through environments:\n# merge -> apply dev (auto) -> plan staging -> approve -> apply staging\n#       -> plan prod -> protected approval -> apply prod (saved plan)\n# Each stage: same code + pinned modules, different vars/backend/role.\n# Fresh pre-apply plan compared with reviewed plan; material drift stops.",
          explanation: {
            ar: "ترقية التزام واحد بموافقات متصاعدة وتحقق انزلاق قبل تطبيق.",
            en: "Promoting one commit with escalating approvals and drift verification before apply.",
          },
          expectedOutput:
            "prod apply complete. Audit chain: commit -> plan -> approval -> state.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نفس الالتزام عبر البيئات (Tip: same commit across environments)",
            en: "Tip: same commit across environments",
          },
          body: {
            ar: "ما اختبر في اختبار يجب أن يكون ما يطبق في إنتاج عدا مدخلات وحدود معلنة.",
            en: "What was tested in staging must be what applies in production except declared inputs and boundaries.",
          },
        },
      },
      {
        title: {
          ar: "انحراف مجدول وتزامن آمن (Scheduled drift and safe concurrency)",
          en: "Scheduled drift and safe concurrency",
        },
        paragraphs: {
          ar: [
            "خطة ليلية لكل بيئة بلا تطبيق تنبه فريقًا عند فرق: تعديل يدوي أمني أو مورد حذف خارجيًا أو خاصية غيرتها خدمة. تنبيه بلا مالك ومهلة استجابة ضجيج؛ اربط الانحراف بتذكرة ومسؤول وقرار اعتماد أو إلغاء موثق. انحراف صامت أسابيع يتحول مفاجأة خطة تغيير عاجل في أسوأ توقيت.",
            "طابور تشغيل لكل بيئة يرتب التطبيقات تسلسليًا، وقفل حالة يمنع كتابة متزامنة، وإلغاء تشغيلات خطة قديمة عند وصول أحدث يوفر موارد ويمنع مراجعة ماضي. تزامن خطط قراءة آمن غالبًا؛ تزامن تطبيقات على حالة واحدة خطر دائمًا. صمم التزامن بوعي بيئة وحالة لا بافتراض أداة.",
          ],
          en: [
            "A nightly plan per environment with no apply alerts the team on diff: manual security edit, externally deleted resource, or an attribute a service changed. An alert with no owner and response deadline is noise; tie drift to a ticket, responsible person, and documented adopt-or-revert decision. Weeks of silent drift become a surprise in an urgent change plan at the worst time.",
            "A per-environment run queue serializes applies, state locking prevents concurrent writing, and cancelling stale plan runs when newer arrive saves resources and prevents reviewing the past. Concurrent read plans are usually safe; concurrent applies on one state are always dangerous. Design concurrency with environment and state awareness, not tool defaults.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Nightly drift detection (no apply, alert only):\nterraform plan -detailed-exitcode\n# exit 0 = no drift | exit 2 = drift found -> ticket + owner + decision\n# Concurrency: one apply queue per environment; state lock as backstop;\n# stale plan runs cancelled when a newer commit arrives.",
          explanation: {
            ar: "كشف انحراف مجدول بتنبيه مالك وتزامن تطبيقات مرتب بأمان.",
            en: "Scheduled drift detection with owner alerting and safely serialized applies.",
          },
          expectedOutput:
            "Drift detected in prod: 1 resource changed outside code. Ticket created.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: انحراف مجدول رادار اختراق (Security: scheduled drift is a compromise radar)",
            en: "Security: scheduled drift is a compromise radar",
          },
          body: {
            ar: "فتح منفذ أو صلاحية جديدة خارج كود قد يكون اختراقًا؛ تنبيه سريع بمالك وتحقيق لا تقرير منسي.",
            en: "A port opening or new permission outside code may be compromise; fast alert with owner and investigation, not a forgotten report.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تطبيق تلقائي إنتاج بلا مراجعة خطة (Mistake: automatic production apply with no plan review)",
          en: "Mistake: automatic production apply with no plan review",
        },
        body: {
          ar: "بوابات خضراء لا ترى قصدًا تشغيليًا خاطئًا؛ بشر يراجع أثرًا معروضًا قبل إنتاج.",
          en: "Green gates do not see wrong operational intent; a human reviews displayed effect before production.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تطبيق خطة قديمة على واقع متغير (Mistake: applying a stale plan onto changed reality)",
          en: "Mistake: applying a stale plan onto changed reality",
        },
        body: {
          ar: "انزلاق منذ المراجعة يعني أثرًا لم يراجع؛ تحقق بخطة جديدة أو أساس محفوظ صالح.",
          en: "Drift since review means an unreviewed effect; verify with a fresh plan or valid saved base.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: كود خاص ببيئة متناثر (Mistake: scattered environment-specific code)",
          en: "Mistake: scattered environment-specific code",
        },
        body: {
          ar: "شروط بيئات في كل مكان تهدم معنى ترقية نفس الكود؛ فروق بيانات معلنة في ملفات بيئة.",
          en: "Environment conditionals everywhere destroy same-code promotion meaning; differences are declared data in environment files.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط طلب سحب كامل (Exercise: complete pull-request pipeline)",
          en: "Exercise: complete pull-request pipeline",
        },
        prompt: {
          ar: "صمم مراحل خط طلب سحب من بوابات سريعة إلى خطة منشورة بدور قراءة، مع شروط دمج وموافقات.",
          en: "Design pull-request pipeline stages from fast gates to a published plan with read role, with merge conditions and approvals.",
        },
        requirements: {
          ar: [
            "دور قراءة فقط للخطة.",
            "خطة مقروءة بعلامات استبدال وحذف بارزة.",
          ],
          en: [
            "Read-only role for the plan.",
            "Readable plan with prominent replace and destroy markers.",
          ],
        },
        hint: {
          ar: "المراجع يوافق على أثر تشغيلي معروض لا كود مجرد.",
          en: "The reviewer approves displayed operational effect, not abstract code.",
        },
        solution: {
          language: "bash",
          code: "# PR: fmt/validate/tflint/test -> checkov/conftest on plan JSON\n#     -> plan (read-only OIDC role) -> summary comment with warnings\n# Merge requires: gates green + plan reviewed + 1 approval\n#     (2 approvals + protected environment for prod promotion)",
          explanation: {
            ar: "خط طلب سحب ببوابات وخطة مراجعة ودمج مشروط.",
            en: "Pull-request pipeline with gates, reviewed plan, and conditioned merge.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تنبيه انحراف بمالك (Exercise: drift alert with owner)",
          en: "Exercise: drift alert with owner",
        },
        prompt: {
          ar: "صمم كشف انحراف ليلي لثلاث بيئات بتنبيه وتذكرة ومهلة قرار اعتماد أو إلغاء وتصعيد أمني.",
          en: "Design nightly drift detection for three environments with alert, ticket, adopt-or-revert decision deadline, and security escalation.",
        },
        requirements: {
          ar: ["خطة بلا تطبيق صامت أبدًا.", "مالك ومهلة وتصعيد أمني صريحون."],
          en: [
            "Plan with never a silent apply.",
            "Explicit owner, deadline, and security escalation.",
          ],
        },
        hint: {
          ar: "انحراف أمني تحقيق عاجل لا تقرير دوري منسي.",
          en: "Security drift is urgent investigation, not a forgotten periodic report.",
        },
        solution: {
          language: "bash",
          code: "# Nightly per env: terraform plan -detailed-exitcode (read role)\n# exit 2 -> ticket(owner=platform on-call, SLA=1 business day)\n# security drift (ports/IAM/public) -> immediate page + investigation\n# decision recorded: adopt into code OR revert by apply. Never ignore.",
          explanation: {
            ar: "رادار انحراف بمالك ومهلة وتصعيد أمني فوري.",
            en: "Drift radar with owner, deadline, and immediate security escalation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طلب سحب بوابات وخطة منشورة للمراجعة.",
      "تطبيق بعد دمج بموافقة ودور محدود وسجل.",
      "ترقية نفس التزام عبر بيئات بمدخلات معلنة.",
      "انحراف مجدول بتنبيه مالك بلا تطبيق صامت.",
      "طابور بيئة وقفل حالة يمنعان تصارع تطبيقات.",
    ],
    takeawaysEn: [
      "Pull request gates and a published plan for review.",
      "Apply after merge with approval, limited role, and record.",
      "Promote the same commit across environments with declared inputs.",
      "Scheduled drift with owner alerting, no silent apply.",
      "Environment queue and state lock prevent apply conflicts.",
    ],
    glossary: [
      {
        term: "خطة منشورة (Published Plan)",
        definition: {
          ar: "خطة منشورة: أثر تشغيلي معروض لمراجعة بشرية.",
          en: "Operational effect displayed for human review.",
        },
      },
      {
        term: "ترقية بيئات (Promotion)",
        definition: {
          ar: "ترقية: نفس كود يمر بيئات بموافقات متصاعدة.",
          en: "Same code passing environments with escalating approvals.",
        },
      },
      {
        term: "كشف انحراف (Drift Detection)",
        definition: {
          ar: "كشف انحراف: خطة مجدولة تنبه عند فرق واقع.",
          en: "Scheduled plan alerting on reality difference.",
        },
      },
      {
        term: "بيئة محمية (Protected Environment)",
        definition: {
          ar: "بيئة محمية: تطبيق بموافقة مراجعين مطلوبين.",
          en: "Apply requiring reviewer approval.",
        },
      },
      {
        term: "انزلاق خطة (Plan Staleness)",
        definition: {
          ar: "انزلاق خطة: واقع تغير منذ مراجعة الخطة.",
          en: "Reality changed since plan review.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Terraform demo: pipeline shape\n# PR: gates -> plan (read role) -> published review\n# merge -> apply dev -> promote staging -> approve -> apply prod\n# nightly: drift plan + alert, never silent apply\nlocals { pipeline = ["gates", "plan", "review", "apply", "drift-watch"] }\noutput "pipeline" { value = local.pipeline }',
    quiz: [
      {
        questionAr:
          "بوابات خضراء وتطبيق إنتاج تلقائي بلا مراجعة بشرية لخطة. الخلل؟",
        questionEn:
          "Green gates and automatic production apply with no human plan review. The flaw?",
        optionsAr: [
          "لا خلل إطلاقًا",
          "بطء فقط",
          "بوابات لا ترى قصدًا تشغيليًا خاطئًا؛ أثر معروض يحتاج موافقة بشرية",
          "كلفة بوابات",
        ],
        optionsEn: [
          "No flaw at all",
          "Only slowness",
          "Gates do not see wrong operational intent; displayed effect needs human approval",
          "Gate cost",
        ],
        answer: 2,
        explanationAr:
          "حذف قاعدة مقصود بالخطأ يمر بوابات كثيرة؛ المراجع يمسك القصد.",
        explanationEn:
          "An accidentally intended database deletion passes many gates; the reviewer catches intent.",
      },
      {
        questionAr:
          "خطة راجعت الاثنين وطبقت الجمعة بعد تغييرات واقع كثيرة. الخطر والعلاج؟",
        questionEn:
          "A plan reviewed Monday applied Friday after much reality change. Danger and cure?",
        optionsAr: [
          "لا خطر، الخطة محفوظة",
          "حذف الحالة",
          "تطبيق أسرع",
          "انزلاق خطة؛ تحقق بخطة جديدة ومقارنة جوهرية قبل التطبيق",
        ],
        optionsEn: [
          "No danger, plan is saved",
          "Delete state",
          "Apply faster",
          "Plan staleness; verify with a fresh plan and material comparison before apply",
        ],
        answer: 3,
        explanationAr: "أثر لم يراجع على واقع متغير مقامرة زمنية.",
        explanationEn:
          "An unreviewed effect on changed reality is a time gamble.",
      },
      {
        questionAr:
          "كود إنتاج يختلف بفروع وشروط متناثرة عن كود اختبار. ما الذي انكسر؟",
        questionEn:
          "Production code differs by scattered branches and conditionals from staging code. What broke?",
        optionsAr: [
          "معنى الترقية؛ ما اختبر ليس ما يطبق وفروق يجب أن تكون بيانات معلنة",
          "التنسيق فقط",
          "القفل فقط",
          "الوسوم فقط",
        ],
        optionsEn: [
          "Promotion meaning; what was tested is not what applies, and differences must be declared data",
          "Only formatting",
          "Only locking",
          "Only tags",
        ],
        answer: 0,
        explanationAr: "نفس التزام بمدخلات مختلفة أساس ثقة الترقية.",
        explanationEn:
          "Same commit with different inputs is promotion trust's foundation.",
      },
      {
        questionAr:
          "خطة ليلية كشفت منفذًا مفتوحًا خارج كود منذ أسبوعين بلا تنبيه مالك. الفجوة؟",
        questionEn:
          "A nightly plan found a port open outside code for two weeks with no owner alert. The gap?",
        optionsAr: [
          "غياب fmt",
          "كشف بلا مالك ومهلة وتصعيد أمني ضجيج؛ انحراف أمني تحقيق عاجل",
          "غياب وحدة",
          "غياب مساحة عمل",
        ],
        optionsEn: [
          "Missing fmt",
          "Detection with no owner, deadline, and security escalation is noise; security drift is urgent investigation",
          "Missing module",
          "Missing workspace",
        ],
        answer: 1,
        explanationAr:
          "رادار بلا مستجيب لا يحمي؛ مالك ومهلة وتصعيد يكملون الكشف.",
        explanationEn:
          "Radar with no responder does not protect; owner, deadline, and escalation complete detection.",
      },
    ],
  },
];
