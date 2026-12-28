import type { CourseLesson } from "@/data/course-types";

export const awsUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "iam-advanced-federation-boundaries",
    titleAr:
      "IAM متقدم: تقييم السياسات والحدود والاتحاد والتدقيق (Advanced IAM: Evaluation, Boundaries, Federation & Audit)",
    titleEn:
      "Advanced IAM: policy evaluation, boundaries, federation, and audit",
    summaryAr:
      "تعمق في محرك قرار IAM: كيف تتفاعل سياسات الهوية والمورد وحدود الصلاحيات (Permissions Boundaries) وسياسات الجلسة وSCPs، واتحاد الهوية (Federation) بـOIDC وSAML للوصول دون مفاتيح، وعلاقات الثقة (Trust Policies) بين الحسابات، وأدوات التدقيق: Access Analyzer وCredential Report ومحاكي السياسات، حتى تصمم وصولا آمنا قابلا للتفويض دون انفجار صلاحيات.",
    summaryEn:
      "Deepen into IAM's decision engine: how identity policies, resource policies, permissions boundaries, session policies, and SCPs interact; identity federation with OIDC and SAML for keyless access; cross-account trust policies; and audit tools—Access Analyzer, credential reports, policy simulator—so you design delegable access without permission explosion.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html",
    prerequisitesAr: [
      "إتمام درس الهوية والصلاحيات IAM.",
      "فهم سياسة JSON بعناصرها الأربعة.",
    ],
    prerequisitesEn: [
      "Completed the IAM identities lesson.",
      "Understanding JSON policy elements.",
    ],
    objectivesAr: [
      "تتبع منطق تقييم طلب عبر كل طبقات السياسات.",
      "استخدام حدود الصلاحيات لتفويض إنشاء أدوار بأمان.",
      "شرح اتحاد OIDC لخطوط CI دون مفاتيح ثابتة.",
      "تصميم وصول عابر للحسابات بعلاقة ثقة ومعرف خارجي (External ID).",
      "تدقيق الصلاحيات بـAccess Analyzer وتقارير الاعتماد.",
    ],
    objectivesEn: [
      "Trace request evaluation across all policy layers.",
      "Use permissions boundaries to delegate role creation safely.",
      "Explain OIDC federation for CI pipelines without static keys.",
      "Design cross-account access with trust policy and external ID.",
      "Audit permissions with Access Analyzer and credential reports.",
    ],
    explanationAr: [
      "قرار IAM ليس سياسة واحدة بل تقاطع طبقات: SCP المنظمة سقف أول، وحدود الصلاحيات (Permissions Boundary) سقف للهوية، وسياسة الهوية تمنح، وسياسة المورد تمنح أو تمنع من جهة المورد، وسياسة الجلسة تضيق الجلسة الحالية. السماح الفعلي تقاطع كل الطبقات، وأي منع صريح في أي طبقة ينهي النقاش بالرفض.",
      "حدود الصلاحيات تحل معضلة التفويض: تريد أن ينشئ قادة الفرق أدوارا لخدماتهم دون أن يمنحوا أنفسهم صلاحيات مدير. تفرض حدا أقصى على كل دور ينشئونه، فيستطيعون الإنشاء بحرية داخل السقف ولا يتجاوزونه أبدا، ولو كتبوا سياسة بنجمة كاملة بقي الفعلي مقصوصا عند الحد.",
      "اتحاد الهوية (Federation) يلغي المفاتيح الثابتة من الأنظمة الخارجية: خط CI في GitHub يثبت هويته برمز OIDC موقّع، فيتبادله مع AWS عبر STS مقابل بيانات اعتماد مؤقتة لدور محدد بشروط مستودع وفرع. لا سر مخزن يسرب، وكل نشر بهوية قصيرة العمر مقيدة السياق.",
      "الوصول عابر الحسابات (Cross-Account Access) دور في حساب الهدف تثق سياسة ثقته (Trust Policy) بحساب أو هوية المصدر، مع معرف خارجي (External ID) يمنع مشكلة الوكيل المرتبك (Confused Deputy) حين يخدم طرف ثالث عملاء كثيرين. الثقة قرار صريح موثق، لا باب خلفي.",
    ],
    explanationEn: [
      "An IAM decision is not one policy but intersecting layers: the organization SCP is a first ceiling, a permissions boundary caps the identity, identity policy grants, resource policy grants or denies from the resource side, and session policy narrows the current session. Effective permission is the intersection of all layers, and any explicit deny anywhere ends the debate with refusal.",
      "Permissions boundaries solve the delegation dilemma: team leads should create roles for their services without granting themselves admin. You impose a maximum boundary on every role they create; they create freely inside the ceiling and never exceed it—even a full-star policy stays clipped at the boundary.",
      "Identity federation removes static keys from external systems: a GitHub CI pipeline proves itself with a signed OIDC token, exchanges it via STS for temporary credentials of a role scoped by repository and branch conditions. No stored secret to leak, and every deployment carries a short-lived, context-bound identity.",
      "Cross-account access is a role in the target account whose trust policy trusts the source account or identity, with an external ID preventing the confused-deputy problem when a third party serves many customers. Trust is an explicit documented decision, not a back door.",
    ],
    sections: [
      {
        title: {
          ar: "منطق التقييم خطوة بخطوة (Evaluation Logic)",
          en: "Evaluation logic step by step",
        },
        paragraphs: {
          ar: [
            "تتبع طلب حذف حاوية: SCP تسمح ضمن سقفها، وحدود الصلاحيات لا تشمل الحذف، فينتهي الطلب ممنوعا ولو منحت سياسة الهوية كل شيء. فهم التقاطع يفسر ألغاز «أنا مدير لكن ممنوع» التي تحير المبتدئين: طبقة أعلى قصت الصلاحية بصمت.",
            "عند تشخيص رفض، افحص الطبقات من الأعلى: SCP ثم حدود ثم سياسة هوية ومورد وشروطها، واستخدم محاكي السياسات وCloudTrail لرسالة الخطأ الدقيقة بدل التخمين.",
          ],
          en: [
            "Trace a bucket-delete request: the SCP allows within its ceiling, but the permissions boundary excludes deletion, so the request ends denied even if the identity policy grants everything. Understanding intersection explains the beginner's puzzle: I am admin but denied—a higher layer silently clipped the permission.",
            "When diagnosing a denial, inspect layers top-down: SCP, boundary, identity and resource policies and their conditions, using the policy simulator and CloudTrail's exact error instead of guessing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "aws iam simulate-principal-policy \\\n  --policy-source-arn arn:aws:iam::111122223333:role/app \\\n  --action-names s3:DeleteObject \\\n  --resource-arns arn:aws:s3:::sanad-reports/*",
          explanation: {
            ar: "محاكاة قرار صلاحية قبل التطبيق الفعلي.",
            en: "Simulate a permission decision before real application.",
          },
          expectedOutput: "implicitDeny",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المدير ليس فوق الحواجز",
            en: "Note: admin is not above guardrails",
          },
          body: {
            ar: "AdministratorAccess داخل سقف SCP وحدود صلاحيات؛ الحواجز صممت لتقيد الأقوياء تحديدا.",
            en: "AdministratorAccess lives inside SCP and boundary ceilings; guardrails exist precisely to constrain the powerful.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي طبقة تحل مشكلتك؟ (Decision Guide)",
            en: "Decision: which layer solves your problem?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "SCP منظمة",
                "سقف لكل حسابات وحدة تنظيم",
                "لا تمنح صلاحيات",
              ],
              cellsEn: [
                "Organization SCP",
                "Ceiling for all accounts in an OU",
                "Grants no permissions",
              ],
            },
            {
              cellsAr: [
                "حدود صلاحيات",
                "تفويض إنشاء أدوار بأمان داخل حساب",
                "تحتاج فرضها عند الإنشاء",
              ],
              cellsEn: [
                "Permissions boundary",
                "Safe delegated role creation in an account",
                "Must be enforced at creation",
              ],
            },
            {
              cellsAr: [
                "سياسة مورد",
                "منح حسابات أخرى وصولا لمورد محدد",
                "تشتت إن كثرت الموارد",
              ],
              cellsEn: [
                "Resource policy",
                "Grant other accounts access to a resource",
                "Scatters across many resources",
              ],
            },
            {
              cellsAr: [
                "اتحاد OIDC",
                "أنظمة خارجية بلا مفاتيح ثابتة",
                "شرط ثقة يجب تضييقه بدقة",
              ],
              cellsEn: [
                "OIDC federation",
                "External systems without static keys",
                "Trust condition must be precise",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "اتحاد OIDC لخطوط النشر (OIDC Federation for CI)",
          en: "OIDC federation for deployment pipelines",
        },
        paragraphs: {
          ar: [
            "بدل تخزين مفتاح AWS في إعدادات GitHub، سجل مزود هوية OIDC واربط دورا بشرط أن يكون المستودع والفرع محددين. كل تشغيل خط يطلب رمزا موقعا من GitHub ويبادله ببيانات مؤقتة لدقائق، فيختفي السر الدائم من المعادلة ويصبح التسريب بلا قيمة بعد انتهاء الجلسة.",
            "ضيّق شرط الثقة بالمستودع والفرع أو البيئة؛ شرط واسع يعني أي مستودع عام قد يتخذ دورك. هذا هو خطأ الاتحاد الأشهر والأخطر.",
          ],
          en: [
            "Instead of storing an AWS key in GitHub settings, register an OIDC identity provider and bind a role conditioned on specific repository and branch. Each pipeline run requests a signed token from GitHub and exchanges it for minutes-long temporary credentials, removing the permanent secret and making leaks worthless after the session.",
            "Narrow the trust condition to repository and branch or environment; a broad condition means any public repository might assume your role—the most famous and dangerous federation mistake.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "Version": "2012-10-17",\n  "Statement": [{\n    "Effect": "Allow",\n    "Principal": {"Federated": "arn:aws:iam::111122223333:oidc-provider/token.actions.githubusercontent.com"},\n    "Action": "sts:AssumeRoleWithWebIdentity",\n    "Condition": {"StringEquals": {\n      "token.actions.githubusercontent.com:sub": "repo:sanad/app:ref:refs/heads/main"\n    }}\n  }]\n}',
          explanation: {
            ar: "سياسة ثقة OIDC مقيدة بمستودع وفرع محددين.",
            en: "OIDC trust policy scoped to a specific repository and branch.",
          },
          expectedOutput: "AssumeRoleWithWebIdentity allowed for main",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: ضيّق شرط الاتحاد",
            en: "Security: narrow the federation condition",
          },
          body: {
            ar: "شرط موضوع (sub) دقيق بالمستودع والفرع؛ النجمة هنا باب مفتوح للعالم.",
            en: "A precise subject condition by repository and branch; a star here is a door open to the world.",
          },
        },
      },
      {
        title: {
          ar: "تدقيق مستمر للصلاحيات (Continuous Access Audit)",
          en: "Continuous access audit",
        },
        paragraphs: {
          ar: [
            "الصلاحيات تنمو كالأعشاب إن لم تُراجع: Access Analyzer يكشف الموارد المشاركة خارج حسابك ويقترح سياسات مبنية على الاستخدام الفعلي، وتقرير بيانات الاعتماد (Credential Report) يفضح مفاتيح قديمة ومستخدمين بلا MFA، ومراجعة ربع سنوية تلغي ما لم يُستخدم. الأمن عملية دورية لا حدث تأسيسي.",
            "اجعل نتائج التدقيق مهام بأصحاب ومواعيد، لا تقارير تُقرأ وتُنسى؛ كل صلاحية زائدة باقية هي دين أمني بفائدة مركبة.",
          ],
          en: [
            "Permissions grow like weeds unreviewed: Access Analyzer reveals resources shared outside your account and suggests policies from actual use, the credential report exposes old keys and users without MFA, and quarterly review removes the unused. Security is a periodic process, not a founding event.",
            "Turn audit findings into owned, dated tasks, not reports read and forgotten; every lingering excess permission is security debt with compound interest.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws accessanalyzer list-findings --analyzer-arn \\\n  arn:aws:access-analyzer:eu-west-1:111122223333:analyzer/main \\\n  --query "findings[].{Type:findingType,Resource:resource}"',
          explanation: {
            ar: "عرض نتائج محلل الوصول لموارد مشاركة خارجيا.",
            en: "Show Access Analyzer findings for externally shared resources.",
          },
          expectedOutput: "[]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابن السياسة من الاستخدام",
            en: "Tip: build policy from usage",
          },
          body: {
            ar: "سجل الاستخدام الفعلي أسابيع ثم ولّد سياسة ضيقة منه؛ تخمين الصلاحيات يوسعها دائما.",
            en: "Log actual use for weeks, then generate a narrow policy from it; guessing permissions always widens them.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: شرط اتحاد واسع بنجمة",
          en: "Mistake: broad federation condition with a star",
        },
        body: {
          ar: "أي مستودع أو هوية خارجية قد تتخذ دورك؛ قيّد بالموضوع والفرع والبيئة.",
          en: "Any external repository or identity might assume your role; scope by subject, branch, and environment.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفويض إنشاء أدوار بلا حدود صلاحيات",
          en: "Mistake: delegating role creation without boundaries",
        },
        body: {
          ar: "من ينشئ دورا بلا سقف يمنح نفسه المدير؛ الحدود شرط التفويض الآمن.",
          en: "Whoever creates a role without a ceiling grants themselves admin; boundaries make delegation safe.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثقة عابرة حسابات بلا معرف خارجي",
          en: "Mistake: cross-account trust without external ID",
        },
        body: {
          ar: "طرف ثالث يخدم عملاء كثيرين قد يُخدع لاستخدام دورك لغيرك؛ المعرف الخارجي يربط الطلب بك.",
          en: "A third party serving many customers can be tricked into using your role for another; external ID binds the request to you.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شخّص رفض مدير (Exercise: diagnose an admin denial)",
          en: "Exercise: diagnose an admin denial",
        },
        prompt: {
          ar: "مدير بـAdministratorAccess يُمنع من إيقاف CloudTrail في حساب إنتاج: تتبع الطبقات وحدد المانع الأرجح وخطوات التحقق.",
          en: "An admin with AdministratorAccess is denied disabling CloudTrail in production: trace layers, name the likely blocker and verification steps.",
        },
        requirements: {
          ar: ["تتبع طبقات من SCP للأسفل.", "خطوات تحقق بأدوات محددة."],
          en: [
            "Layer trace from SCP downward.",
            "Verification steps with named tools.",
          ],
        },
        hint: {
          ar: "الحواجز العليا تقص الصلاحية بصمت؛ ابدأ من الأعلى.",
          en: "Upper guardrails clip silently; start from the top.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nLikely: SCP on Production OU denies cloudtrail:StopLogging\nVerify: organizations list-policies-for-target; iam simulate-principal-policy; CloudTrail error event\nFix path: change request to org admins, not local workaround\nEOF",
          explanation: {
            ar: "تشخيص منهجي لرفض رغم صلاحية مدير.",
            en: "Methodical diagnosis of denial despite admin rights.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم نشر CI بلا مفاتيح (Exercise: keyless CI deployment)",
          en: "Exercise: keyless CI deployment design",
        },
        prompt: {
          ar: "صمم ثقة OIDC بين GitHub ودور نشر يرفع لبيئة تجريبية من فرع main فقط، مع صلاحيات نشر ضيقة.",
          en: "Design OIDC trust between GitHub and a deploy role publishing to staging from main only, with narrow deploy permissions.",
        },
        requirements: {
          ar: ["شرط موضوع مقيد بمستودع وفرع.", "صلاحيات نشر بأضيق حد."],
          en: [
            "Subject condition scoped to repo and branch.",
            "Narrowest deploy permissions.",
          ],
        },
        hint: {
          ar: "لا سر مخزن، وبيانات مؤقتة، وسياق مقيد.",
          en: "No stored secret, temporary credentials, scoped context.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nTrust: OIDC provider token.actions.githubusercontent.com\nCondition: sub = repo:sanad/app:ref:refs/heads/main, aud = sts.amazonaws.com\nRole policy: s3:PutObject on staging bucket + cloudfront:CreateInvalidation only\nEOF",
          explanation: {
            ar: "تصميم نشر بلا مفاتيح ثابتة وصلاحيات ضيقة.",
            en: "Keyless deployment design with narrow permissions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الصلاحية الفعلية تقاطع كل طبقات السياسات.",
      "حدود الصلاحيات تجعل التفويض آمنا بسقف لا يُتجاوز.",
      "اتحاد OIDC يلغي المفاتيح الثابتة من خطوط CI.",
      "معرف خارجي يحمي الثقة عابرة الحسابات.",
      "تدقيق دوري يقلّم نمو الصلاحيات كالأعشاب.",
    ],
    takeawaysEn: [
      "Effective permission is the intersection of all policy layers.",
      "Boundaries make delegation safe with an unbreakable ceiling.",
      "OIDC federation removes static keys from CI pipelines.",
      "External ID protects cross-account trust.",
      "Periodic audit prunes permission growth like weeds.",
    ],
    glossary: [
      {
        term: "حدود صلاحيات (Permissions Boundary)",
        definition: {
          ar: "سقف أقصى لصلاحيات هوية مهما منحت سياساتها.",
          en: "A maximum ceiling for an identity whatever its policies grant.",
        },
      },
      {
        term: "اتحاد هوية (Federation)",
        definition: {
          ar: "ثقة بمزود هوية خارجي لتبادل رموز ببيانات مؤقتة.",
          en: "Trusting an external IdP to exchange tokens for temporary credentials.",
        },
      },
      {
        term: "سياسة ثقة (Trust Policy)",
        definition: {
          ar: "مستند يحدد من يستطيع اتخاذ دور معين.",
          en: "A document defining who may assume a given role.",
        },
      },
      {
        term: "معرف خارجي (External ID)",
        definition: {
          ar: "سر مشترك يربط طلب طرف ثالث بعميل محدد.",
          en: "A shared secret binding a third-party request to a specific customer.",
        },
      },
      {
        term: "وكيل مرتبك (Confused Deputy)",
        definition: {
          ar: "خداع وسيط لاستخدام صلاحياته لصالح غير صاحبها.",
          en: "Tricking an intermediary into using its permissions for another.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# AWS CLI: simulate and audit permissions\naws iam simulate-principal-policy --policy-source-arn arn:aws:iam::111122223333:role/app --action-names s3:GetObject\naws iam generate-credential-report",
    quiz: [
      {
        questionAr:
          "قائد فريق ينشئ أدوارا ويريد ألا يتجاوز أحد سقف صلاحيات محددا. الأداة؟",
        questionEn:
          "A team lead creates roles and nobody must exceed a set permission ceiling. The tool?",
        optionsAr: [
          "كلمة مرور أقوى",
          "مجموعة IAM أكبر",
          "منطقة منفصلة",
          "حدود صلاحيات مفروضة على كل دور يُنشأ",
        ],
        optionsEn: [
          "A stronger password",
          "A bigger IAM group",
          "A separate Region",
          "Permissions boundaries enforced on every created role",
        ],
        answer: 3,
        explanationAr: "الحدود تقص أي سياسة عند السقف مهما اتسعت.",
        explanationEn:
          "Boundaries clip any policy at the ceiling however broad.",
      },
      {
        questionAr: "خط GitHub ينشر بمفتاح AWS مخزن في الأسرار. البديل الحديث؟",
        questionEn:
          "A GitHub pipeline deploys with a stored AWS key. Modern alternative?",
        optionsAr: [
          "اتحاد OIDC ببيانات مؤقتة مقيدة بالمستودع والفرع",
          "مفتاح أطول وتدوير سنوي",
          "مفتاح الجذر في الأسرار",
          "حاوية عامة للنشر",
        ],
        optionsEn: [
          "OIDC federation with temporary credentials scoped to repo and branch",
          "A longer key rotated yearly",
          "Root key in secrets",
          "Public bucket for deployment",
        ],
        answer: 0,
        explanationAr: "الاتحاد يلغي السر الدائم ويقيد السياق والمدة.",
        explanationEn:
          "Federation removes the permanent secret and scopes context and duration.",
      },
      {
        questionAr:
          "شركة مراقبة خارجية تصل حسابات عملاء كثيرين بدور في كل حساب. حماية ضد الوكيل المرتبك؟",
        questionEn:
          "An external monitoring company reaches many customer accounts via a role in each. Confused-deputy protection?",
        optionsAr: [
          "اسم دور أطول",
          "معرف خارجي فريد لكل عميل في سياسة الثقة",
          "منطقة واحدة للجميع",
          "إلغاء MFA",
        ],
        optionsEn: [
          "A longer role name",
          "A unique external ID per customer in the trust policy",
          "One Region for everyone",
          "Removing MFA",
        ],
        answer: 1,
        explanationAr: "المعرف الخارجي يثبت أن الطلب لصالح العميل الصحيح.",
        explanationEn:
          "External ID proves the request is for the right customer.",
      },
      {
        questionAr:
          "مدير كامل الصلاحية ممنوع من فعل في حساب إنتاج. أول طبقة تفحصها؟",
        questionEn:
          "A full admin is denied an action in production. First layer to check?",
        optionsAr: [
          "لون وحدة التحكم",
          "سرعة الإنترنت",
          "SCP وحدة التنظيم وحدود الصلاحيات فوق سياسة الهوية",
          "اسم المستخدم",
        ],
        optionsEn: [
          "Console color",
          "Internet speed",
          "The OU SCP and permissions boundary above the identity policy",
          "The username",
        ],
        answer: 2,
        explanationAr: "الحواجز العليا تقص صلاحية المدير بصمت.",
        explanationEn: "Upper guardrails silently clip admin permission.",
      },
    ],
  },
  {
    slug: "ec2-compute-fundamentals",
    titleAr:
      "الحوسبة EC2: خوادم افتراضية وأنواع وصور وتهيئة (EC2 Compute Fundamentals)",
    titleEn:
      "EC2 compute: virtual servers, instance types, AMIs, and configuration",
    summaryAr:
      "خدمة الحوسبة الأساسية: خوادم افتراضية (Instances) بأنواع (Instance Types) تناسب أحمالا مختلفة، وصور آلات (AMI) قوالب نظام وتطبيق، وبيانات مستخدم (User Data) للتهيئة عند الإقلاع، ومجموعات أمن (Security Groups) جدران نارية، وأزواج مفاتيح وSSM Session Manager للوصول الآمن، ودورة حياة الخادم من الإطلاق للإيقاف والإنهاء مع فهم ما يبقى وما يضيع.",
    summaryEn:
      "The core compute service: virtual instances with types for different workloads, AMIs as OS/app templates, user data for boot configuration, security groups as firewalls, key pairs and SSM Session Manager for safe access, and the instance lifecycle from launch to stop and terminate—knowing what persists and what is lost.",
    duration: "60 دقيقة",
    source: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html",
    prerequisitesAr: [
      "إتمام دروس الهوية IAM.",
      "أساسيات Linux وسطر أوامر وSSH.",
    ],
    prerequisitesEn: [
      "Completed IAM lessons.",
      "Linux, command line, and SSH basics.",
    ],
    objectivesAr: [
      "اختيار نوع خادم (Instance Type) بحسب معالج وذاكرة وشبكة وحمل.",
      "شرح AMI ودورها في إطلاق خوادم متماثلة قابلة للتكرار.",
      "تهيئة خادم ببيانات مستخدم (User Data) عند الإقلاع الأول.",
      "تأمين الوصول بمجموعات أمن (Security Groups) وSSM دون منافذ مفتوحة.",
      "التمييز بين إيقاف (Stop) وإنهاء (Terminate) وأثرهما على البيانات والكلفة.",
    ],
    objectivesEn: [
      "Choose an instance type by CPU, memory, network, and workload.",
      "Explain AMIs and launching identical repeatable servers.",
      "Configure a server with user data at first boot.",
      "Secure access with security groups and SSM without open ports.",
      "Distinguish stop vs terminate and their data/cost effects.",
    ],
    explanationAr: [
      "EC2 تأجير خوادم افتراضية (Instances) بالدقيقة أو الثانية بحسب النوع، داخل منطقة توافر تختارها، بنظام تشغيل تختاره من صورة AMI. أنت تدير نظام التشغيل وما فوقه لأنها IaaS: تحديثات وتحصين ونسخ مسؤوليتك، مقابل تحكم كامل يناسب أحمالا خاصة أو ترحيل أنظمة قائمة.",
      "أنواع الخوادم (Instance Types) عائلات: عامة الغرض (t وm) لتوازن معالج وذاكرة، ومحسنة حساب (c) لمعالجة كثيفة، ومحسنة ذاكرة (r) لقواعد وذاكرة مؤقتة، ومسرعات (g وp) لوحدات رسومية وتعلم آلة، ومحسنة تخزين (i) لأقراص محلية سريعة. الحرف عائلة والرقم جيل والحجم قدرة؛ ابدأ صغيرا وقس ثم كبّر بالأدلة.",
      "صورة الآلة (AMI) قالب قرص إقلاع بنظام وبرمجيات وتهيئة، تطلق منه خوادم متماثلة في دقائق. بيانات المستخدم (User Data) سكربت يعمل عند الإقلاع الأول لتثبيت حزم وتهيئة تطبيق، فيجعل الخادم قابلا لإعادة البناء من الصفر: مبدأ الخوادم القابلة للاستبدال (Immutable Servers) بدل خوادم مدللة تُصلح يدويا وتخاف لمسها.",
      "مجموعة الأمن (Security Group) جدار ناري افتراضي حول الخادم بقواعد سماح فقط وحالة اتصال متتبعة (Stateful): تفتح 443 للعالم و22 لعنوانك فقط أو لا تفتحه أصلا مع SSM Session Manager الذي يمنح صدفة عبر IAM دون منفذ وارد. كل منفذ مفتوح للعالم سطح هجوم يمسح آليا خلال دقائق.",
    ],
    explanationEn: [
      "EC2 rents virtual instances by the minute or second depending on type, in an AZ you choose, with an OS from an AMI you pick. You manage the OS upward because it is IaaS: patching, hardening, and backups are yours, in exchange for full control suited to special workloads or migrating existing systems.",
      "Instance types are families: general purpose (t, m) balancing CPU/memory, compute optimized (c) for heavy processing, memory optimized (r) for databases and caches, accelerated (g, p) for GPU/ML, storage optimized (i) for fast local disks. Letter is family, number generation, size capacity; start small, measure, then grow on evidence.",
      "An AMI is a boot-disk template with OS, software, and configuration, launching identical servers in minutes. User data is a script running at first boot to install packages and configure the app, making the server rebuildable from scratch: immutable servers instead of pampered pets you repair by hand and fear touching.",
      "A security group is a virtual firewall around the instance with allow-only, stateful rules: open 443 to the world and 22 to your address only—or not at all with SSM Session Manager granting a shell via IAM with no inbound port. Every world-open port is attack surface scanned automatically within minutes.",
    ],
    sections: [
      {
        title: {
          ar: "إطلاق خادم ويب مهيأ تلقائيا (Launching a Configured Web Server)",
          en: "Launching an auto-configured web server",
        },
        paragraphs: {
          ar: [
            "خادم ويب جيد يولد جاهزا: AMI حديثة، بيانات مستخدم تثبت خادم الويب وتنشر الصفحة وتفعل التحديثات، دور IAM بأقل صلاحية، مجموعة أمن تفتح 443 فقط، ووسوم مالك ومشروع. إن مات الخادم أطلقت بديله بنفس الوصفة في دقائق دون ذاكرة بشرية.",
            "اختبر وصفة الإقلاع دوريا بإطلاق خادم تجريبي؛ وصفة لا تُختبر تتعفن بصمت حتى يوم الكارثة الذي تحتاجها فيه.",
          ],
          en: [
            "A good web server is born ready: current AMI, user data installing the web server, publishing the page, enabling updates, a least-privilege IAM role, a security group opening only 443, and owner/project tags. If it dies, you launch its replacement from the same recipe in minutes without human memory.",
            "Test the boot recipe periodically by launching a trial server; an untested recipe rots silently until the disaster day you need it.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "aws ec2 run-instances --image-id ami-0123456789abcdef0 \\\n  --instance-type t3.micro --count 1 \\\n  --security-group-ids sg-0123456789abcdef0 \\\n  --tag-specifications 'ResourceType=instance,Tags=[{Key=Project,Value=sanad},{Key=Owner,Value=team-web}]'",
          explanation: {
            ar: "إطلاق خادم صغير موسوم بمجموعة أمن محددة.",
            en: "Launch a small tagged instance with a specific security group.",
          },
          expectedOutput: "i-0123456789abcdef0 pending",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الخادم قابل للاستبدال",
            en: "Tip: servers are replaceable",
          },
          body: {
            ar: "عامل الخادم كرقم في أسطول لا كحيوان أليف باسم؛ القيمة في الوصفة والبيانات لا في الجهاز.",
            en: "Treat a server as a fleet number, not a named pet; value lives in recipe and data, not the machine.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي عائلة خادم لحملك؟ (Decision Guide)",
            en: "Decision: which instance family for your workload?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "عامة t/m",
                "ويب وتطبيقات متوازنة",
                "t قد تخنق عند استنفاد رصيد معالج",
              ],
              cellsEn: [
                "General t/m",
                "Balanced web and apps",
                "t can throttle when CPU credits exhaust",
              ],
            },
            {
              cellsAr: [
                "حساب c",
                "ترميز فيديو وحسابات كثيفة",
                "ذاكرة أقل لكل معالج",
              ],
              cellsEn: [
                "Compute c",
                "Video encoding, heavy compute",
                "Less memory per CPU",
              ],
            },
            {
              cellsAr: [
                "ذاكرة r",
                "قواعد بيانات وذاكرة مؤقتة كبيرة",
                "كلفة أعلى",
              ],
              cellsEn: ["Memory r", "Databases, large caches", "Higher cost"],
            },
            {
              cellsAr: ["مسرعات g/p", "تعلم آلة ورسوميات", "كلفة وندرة توافر"],
              cellsEn: [
                "Accelerated g/p",
                "ML and graphics",
                "Cost and scarcity",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الوصول الآمن دون منافذ مفتوحة (Secure Access with SSM)",
          en: "Secure access without open ports",
        },
        paragraphs: {
          ar: [
            "SSH بمفتاح ومنفذ 22 مفتوح لعنوانك مقبول، لكن SSM Session Manager أفضل: صدفة عبر واجهة AWS بهوية IAM ومصادقة متعددة العوامل وتسجيل جلسات، دون أي منفذ وارد ودون مفاتيح توزع وتتسرب. الوصول يصبح صلاحية IAM قابلة للإلغاء والتدقيق لا سرا متنقلا بين الأجهزة.",
            "أغلق 22 للعالم دائما؛ مسح الإنترنت يجد المنفذ المفتوح ويجرب كلمات مرور ومفاتيح مسربة بلا توقف.",
          ],
          en: [
            "SSH with a key and port 22 open to your address is acceptable, but SSM Session Manager is better: a shell through AWS APIs with IAM identity, MFA, and session logging, with no inbound port and no keys to distribute and leak. Access becomes revocable, auditable IAM permission, not a secret wandering between devices.",
            "Always close 22 to the world; internet scanning finds open ports and tries passwords and leaked keys nonstop.",
          ],
        },
        code: {
          language: "bash",
          snippet: "aws ssm start-session --target i-0123456789abcdef0",
          explanation: {
            ar: "فتح جلسة صدفة آمنة عبر SSM دون منفذ SSH.",
            en: "Open a secure shell session via SSM without an SSH port.",
          },
          expectedOutput: "Starting session with SessionId: team-web-0abc",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا SSH مفتوح للعالم",
            en: "Security: no world-open SSH",
          },
          body: {
            ar: "منفذ 22 على 0.0.0.0/0 دعوة هجوم؛ قيّده بعنوانك أو استبدله بـSSM.",
            en: "Port 22 on 0.0.0.0/0 is an attack invitation; scope it to your address or replace with SSM.",
          },
        },
      },
      {
        title: {
          ar: "دورة الحياة والكلفة (Lifecycle & Cost)",
          en: "Lifecycle and cost",
        },
        paragraphs: {
          ar: [
            "إيقاف (Stop) الخادم يطفئ الحوسبة ويوقف فوترتها مع بقاء قرص EBS مكلفا قليلا، وإعادة التشغيل قد تغير عنوان IP العام ما لم يكن مرنا (Elastic IP). إنهاء (Terminate) يدمر الخادم وأقراصه المؤقتة نهائيا. خوادم التجريب المنسية تعمل ليلا ونهارا هي أشهر هدر؛ جدول إيقافها أو أتمته.",
            "قبل الإنهاء اسأل: أين البيانات؟ وما النسخة الاحتياطية المجربة؟ زر الإنهاء لا يعرف الندم.",
          ],
          en: [
            "Stopping an instance halts compute billing while its EBS disk still costs a little, and restarting may change the public IP unless it is Elastic. Terminating destroys the instance and its ephemeral disks permanently. Forgotten sandbox servers running day and night are the classic waste; schedule or automate their stopping.",
            "Before terminating ask: where is the data, and what is the tested backup? The terminate button knows no regret.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws ec2 stop-instances --instance-ids i-0123456789abcdef0\naws ec2 describe-instances --instance-ids i-0123456789abcdef0 \\\n  --query "Reservations[].Instances[].State.Name"',
          explanation: {
            ar: "إيقاف خادم تجريبي والتحقق من حالته.",
            en: "Stop a sandbox instance and verify its state.",
          },
          expectedOutput: "stopping",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الإنهاء لا يُتراجع عنه",
            en: "Warning: termination is irreversible",
          },
          body: {
            ar: "تحقق من المعرف والبيانات والنسخ قبل أي إنهاء، وفعل حماية الإنهاء للإنتاج.",
            en: "Verify ID, data, and backups before any termination; enable termination protection for production.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خادم ضخم واحد لكل شيء",
          en: "Mistake: one huge server for everything",
        },
        body: {
          ar: "نقطة فشل واحدة وكلفة دائمة؛ وزع على خوادم أصغر عبر مناطق توافر.",
          en: "A single failure point at permanent cost; spread smaller servers across AZs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منفذ SSH مفتوح للعالم",
          en: "Mistake: SSH open to the world",
        },
        body: {
          ar: "مسح آلي وهجمات مفاتيح بلا توقف؛ قيّد العنوان أو استخدم SSM.",
          en: "Automated scanning and key attacks nonstop; scope the address or use SSM.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تهيئة يدوية لا وصفة إقلاع",
          en: "Mistake: manual configuration, no boot recipe",
        },
        body: {
          ar: "خادم يموت فيموت معه سر تهيئته؛ بيانات مستخدم وAMI تجعلانه قابلا لإعادة البناء.",
          en: "A server dies and its configuration secret dies with it; user data and AMIs make it rebuildable.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر خادما لثلاثة أحمال (Exercise: choose instances)",
          en: "Exercise: choose instances for three workloads",
        },
        prompt: {
          ar: "مدونة صغيرة، وترميز فيديو ليلي، وقاعدة ذاكرة مؤقتة ضخمة: اختر عائلة وحجما مبدئيا لكل حمل وبرر واذكر ما تقيسه للتحقق.",
          en: "A small blog, nightly video encoding, and a huge in-memory cache: choose family and starting size for each, justify, and name what you measure to verify.",
        },
        requirements: {
          ar: ["ثلاثة أحمال مبررة بالعائلة.", "مقياس تحقق لكل اختيار."],
          en: [
            "Three workloads justified by family.",
            "A verification metric per choice.",
          ],
        },
        hint: {
          ar: "ابدأ صغيرا وقس؛ التخمين الضخم هدر والضيق انهيار.",
          en: "Start small and measure; oversized guessing wastes, undersized crashes.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nBlog -> t3.small (burstable, cheap); measure CPU credits + latency\nEncoding -> c7i.xlarge spot at night; measure encode minutes per dollar\nCache -> r7g.large (memory); measure hit ratio + memory headroom\nEOF",
          explanation: {
            ar: "اختيارات عائلات بمقاييس تحقق واضحة.",
            en: "Family choices with clear verification metrics.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وصفة إقلاع خادم ويب (Exercise: web server boot recipe)",
          en: "Exercise: web server boot recipe",
        },
        prompt: {
          ar: "اكتب بيانات مستخدم تثبت nginx وتنشر صفحة وتفعل جدار نظام، واذكر مجموعة الأمن والدور المرافقين.",
          en: "Write user data installing nginx, publishing a page, enabling host firewall, and name the accompanying security group and role.",
        },
        requirements: {
          ar: [
            "سكربت إقلاع قابل لإعادة التشغيل بأمان.",
            "مجموعة أمن بلا SSH عالمي.",
          ],
          en: ["Idempotent boot script.", "Security group with no global SSH."],
        },
        hint: {
          ar: "الوصفة الجيدة تعمل مرتين دون ضرر.",
          en: "A good recipe runs twice without harm.",
        },
        solution: {
          language: "bash",
          code: "#!/bin/bash\nset -euo pipefail\ndnf install -y nginx\nsystemctl enable --now nginx\necho '<h1>Sanad Academy</h1>' > /usr/share/nginx/html/index.html\n# SG: 443 from 0.0.0.0/0 only; access via SSM role, no port 22",
          explanation: {
            ar: "بيانات مستخدم تبني خادم ويب جاهزا عند الإقلاع.",
            en: "User data building a ready web server at boot.",
          },
        },
      },
    ],
    takeawaysAr: [
      "EC2 تحكم كامل مقابل مسؤولية نظام التشغيل كاملة.",
      "عائلة الخادم تتبع عنق زجاجة الحمل: معالج أو ذاكرة أو تخزين.",
      "AMI وبيانات مستخدم تجعلان الخادم قابلا لإعادة البناء.",
      "SSM يلغي منفذ SSH المفتوح ومفاتيحه المتسربة.",
      "إيقاف يوقف فوترة الحوسبة، وإنهاء يدمر نهائيا.",
    ],
    takeawaysEn: [
      "EC2 is full control for full OS responsibility.",
      "Instance family follows the workload bottleneck: CPU, memory, or storage.",
      "AMI plus user data make servers rebuildable.",
      "SSM removes open SSH ports and leaking keys.",
      "Stop halts compute billing; terminate destroys permanently.",
    ],
    glossary: [
      {
        term: "خادم افتراضي (Instance)",
        definition: {
          ar: "جهاز افتراضي مستأجر بقدرات محددة داخل منطقة توافر.",
          en: "A rented virtual machine with defined capacity in an AZ.",
        },
      },
      {
        term: "صورة آلة (AMI)",
        definition: {
          ar: "قالب قرص إقلاع بنظام وبرمجيات لإطلاق خوادم متماثلة.",
          en: "A boot-disk template with OS/software for identical servers.",
        },
      },
      {
        term: "بيانات مستخدم (User Data)",
        definition: {
          ar: "سكربت يعمل عند إقلاع الخادم الأول للتهيئة.",
          en: "A script running at first boot for configuration.",
        },
      },
      {
        term: "مجموعة أمن (Security Group)",
        definition: {
          ar: "جدار ناري افتراضي بقواعد سماح متتبعة للحالة حول مورد.",
          en: "A stateful allow-only virtual firewall around a resource.",
        },
      },
      {
        term: "عنوان مرن (Elastic IP)",
        definition: {
          ar: "عنوان IPv4 عام ثابت يرتبط بحسابك وينقل بين الخوادم.",
          en: "A static public IPv4 address owned by your account, movable between instances.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# AWS CLI: launch and inspect an instance\naws ec2 run-instances --image-id ami-0123456789abcdef0 --instance-type t3.micro\naws ec2 describe-instances --query "Reservations[].Instances[].State.Name"',
    quiz: [
      {
        questionAr: "تطبيق ويب متوازن صغير بذروات قصيرة. عائلة البداية الأنسب؟",
        questionEn:
          "A small balanced web app with short bursts. Best starting family?",
        optionsAr: [
          "عامة الغرض قابلة للانفجار مثل t3 بحجم صغير وقياس",
          "مسرعات رسومية p",
          "ذاكرة ضخمة r بأكبر حجم",
          "تخزين محلي i دائما",
        ],
        optionsEn: [
          "Burstable general purpose such as t3, small size with measurement",
          "GPU accelerated p",
          "Largest memory r",
          "Local storage i always",
        ],
        answer: 0,
        explanationAr: "ابدأ بعائلة الحمل الصحيحة وحجم صغير ثم قس وكبّر.",
        explanationEn:
          "Start with the right family and small size, then measure and grow.",
      },
      {
        questionAr:
          "خادم مهيأ يدويا مات وقرصه تلف، ولا أحد يعرف خطوات بنائه. الدرس المعماري؟",
        questionEn:
          "A manually configured server died with its disk; nobody knows its build steps. Architectural lesson?",
        optionsAr: [
          "خادم أكبر لا يموت",
          "وصفات إقلاع وAMI تجعل الخوادم قابلة لإعادة البناء والاستبدال",
          "كلمة مرور أطول",
          "نسخة ورقية من الإعدادات",
        ],
        optionsEn: [
          "A bigger server never dies",
          "Boot recipes and AMIs make servers rebuildable and replaceable",
          "A longer password",
          "A paper copy of settings",
        ],
        answer: 1,
        explanationAr: "القيمة في الوصفة القابلة للتكرار لا في جهاز مدلل.",
        explanationEn:
          "Value is in the repeatable recipe, not a pampered machine.",
      },
      {
        questionAr: "فريق يفتح SSH للعالم لسهولة الوصول. البديل الآمن؟",
        questionEn:
          "A team opens SSH to the world for easy access. Safe alternative?",
        optionsAr: [
          "منفذ SSH مختلف فقط",
          "كلمة مرور مشتركة للفريق",
          "SSM Session Manager بهوية IAM دون منفذ وارد",
          "إخفاء عنوان الخادم",
        ],
        optionsEn: [
          "Just a different SSH port",
          "A shared team password",
          "SSM Session Manager with IAM identity and no inbound port",
          "Hiding the server address",
        ],
        answer: 2,
        explanationAr: "SSM ينقل الوصول لصلاحية IAM مراقبة بلا سطح هجوم وارد.",
        explanationEn:
          "SSM moves access to monitored IAM permission with no inbound attack surface.",
      },
      {
        questionAr:
          "خادم تجريبي سيتوقف أسبوعا ثم يعود بنفس قرصه. الإجراء الموفر؟",
        questionEn:
          "A sandbox server pauses a week then returns with its disk. Cost-saving action?",
        optionsAr: [
          "إنهاء Terminate ثم ندم",
          "تركه يعمل خاملا",
          "تكبير حجمه",
          "إيقاف Stop: تنتهي فوترة الحوسبة ويبقى قرص EBS",
        ],
        optionsEn: [
          "Terminate then regret",
          "Leave it running idle",
          "Enlarge its size",
          "Stop: compute billing ends, EBS disk remains",
        ],
        answer: 3,
        explanationAr: "الإيقاف يحفظ القرص ويوقف كلفة الحوسبة.",
        explanationEn: "Stop preserves the disk and halts compute cost.",
      },
    ],
  },
  {
    slug: "elastic-load-balancing-auto-scaling",
    titleAr:
      "موازنة الحمل والتوسع التلقائي (Elastic Load Balancing & Auto Scaling)",
    titleEn: "Elastic load balancing and Auto Scaling",
    summaryAr:
      "من خادم واحد هش إلى أسطول مرن: موازنات حمل التطبيقات (ALB) والشبكة (NLB)، ومجموعات هدف (Target Groups) وفحوص صحة (Health Checks)، وقوالب إطلاق (Launch Templates) ومجموعات توسع تلقائي (Auto Scaling Groups) عبر مناطق توافر، وسياسات توسع بمتتبع هدف (Target Tracking)، حتى يمتص نظامك الذروة ويتجاوز الأعطال وحده.",
    summaryEn:
      "From one fragile server to an elastic fleet: Application and Network Load Balancers, target groups and health checks, launch templates and Auto Scaling Groups across AZs, and target-tracking scaling policies, so your system absorbs peaks and bypasses failures by itself.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html",
    prerequisitesAr: [
      "إتمام درس EC2 والخوادم الافتراضية.",
      "فهم HTTP ومناطق التوافر.",
    ],
    prerequisitesEn: [
      "Completed the EC2 lesson.",
      "Understanding HTTP and AZs.",
    ],
    objectivesAr: [
      "التمييز بين ALB وNLB ومتى تختار كل موازن.",
      "تصميم فحوص صحة تكشف خادما مريضا دون إسقاط السليم.",
      "بناء مجموعة توسع تلقائي عبر منطقتي توافر بقالب إطلاق.",
      "ضبط سياسة توسع بمتتبع هدف وحدود دنيا وقصوى آمنة.",
      "تشخيص تذبذب التوسع (Flapping) وبرودة الإقلاع (Warm-up).",
    ],
    objectivesEn: [
      "Distinguish ALB vs NLB and when to choose each.",
      "Design health checks catching sick servers without dropping healthy ones.",
      "Build an Auto Scaling Group across two AZs with a launch template.",
      "Tune target-tracking scaling with safe min/max bounds.",
      "Diagnose scaling flapping and warm-up effects.",
    ],
    explanationAr: [
      "موازن الحمل (Load Balancer) نقطة دخول واحدة توزع الطلبات على أسطول خوادم سليمة وتخفي موتها وولادتها عن المستخدمين. موازن التطبيقات (ALB) يفهم HTTP فيوجه بمسار ونطاق وترويسة، وموازن الشبكة (NLB) يعمل بطبقة نقل فائقة السرعة لاتصالات TCP/UDP وعناوين ثابتة. اختيار الطبقة يتبع بروتوكول حملك وذكاء التوجيه المطلوب.",
      "مجموعة الهدف (Target Group) قائمة الخوادم خلف الموازن، وفحص الصحة (Health Check) نبض دوري لصفحة خفيفة مثل /healthz ترد 200 فقط حين التطبيق جاهز فعلا لا حين العملية حية فقط. خادم يفشل فحوصا متتالية يخرج من الخدمة، ويعود حين ينجح، فيصبح العطل حدثا عاديا لا أزمة.",
      "مجموعة التوسع التلقائي (Auto Scaling Group) تحافظ على عدد مرغوب من الخوادم عبر مناطق توافر بقالب إطلاق (Launch Template) يصف الصورة والنوع والتهيئة. مات خادم أو منطقة توافر، عوضته المجموعة تلقائيا؛ ارتفع الحمل، أضافت خوادم؛ هدأ، أنقصت ووفرت. هذا هو قلب التوافر والمرونة معا.",
      "سياسة متتبع الهدف (Target Tracking) تقول: حافظ على معالج الأسطول حول 50% مثلا، فيحسب النظام الإضافة والإنقاص وحده. حدود دنيا تضمن توافرا عند الصفر حمل، وقصوى تمنع فاتورة انفجارية أو إغراق قاعدة بيانات باتصالات. وفترة إحماء (Warm-up) تمنع الحكم على خادم وليد قبل جاهزيته فلا يتذبذب الأسطول.",
    ],
    explanationEn: [
      "A load balancer is a single entry distributing requests across a fleet of healthy servers, hiding their deaths and births from users. The Application Load Balancer understands HTTP, routing by path, host, and header; the Network Load Balancer works at transport layer with extreme speed for TCP/UDP and static addresses. Layer choice follows your protocol and routing intelligence needs.",
      "A target group lists servers behind the balancer, and a health check is a periodic pulse to a light page like /healthz returning 200 only when the app is truly ready, not merely when the process lives. A server failing consecutive checks leaves service and returns when passing, making failure a routine event, not a crisis.",
      "An Auto Scaling Group maintains a desired server count across AZs from a launch template describing image, type, and configuration. A server or AZ dies and the group replaces it automatically; load rises and it adds servers; calm returns and it removes them, saving money. This is the heart of availability and elasticity together.",
      "A target-tracking policy says keep fleet CPU around 50%, and the system computes additions and removals itself. A minimum guarantees availability at zero load; a maximum prevents bill explosions or flooding a database with connections. A warm-up period avoids judging a newborn server before readiness, preventing fleet flapping.",
    ],
    sections: [
      {
        title: {
          ar: "تصميم أسطول ويب مرن (Elastic Web Fleet Design)",
          en: "Designing an elastic web fleet",
        },
        paragraphs: {
          ar: [
            "الوصفة: ALB عام في شبكات فرعية عامة عبر منطقتي توافر، خوادم في شبكات خاصة لا تصلها الإنترنت مباشرة، قالب إطلاق ببيانات مستخدم ودور IAM، مجموعة توسع بحد أدنى 2 ومرغوب 2 وأقصى 10، وفحص صحة /healthz. كل طبقة تعوض فشل التي تحتها.",
            "اجعل الخوادم عديمة حالة: جلسات في ذاكرة مشتركة وملفات في S3، فأي خادم يخدم أي طلب وموت خادم لا يفقد مستخدما جلسته.",
          ],
          en: [
            "The recipe: a public ALB in public subnets across two AZs, servers in private subnets unreachable directly from the internet, a launch template with user data and IAM role, an ASG with min 2, desired 2, max 10, and a /healthz check. Each layer compensates failure below it.",
            "Make servers stateless: sessions in shared cache, files in S3, so any server serves any request and a death loses no user's session.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws autoscaling describe-auto-scaling-groups \\\n  --query "AutoScalingGroups[].{Name:AutoScalingGroupName,Min:MinSize,Desired:DesiredCapacity,Max:MaxSize,AZs:AvailabilityZones}"',
          explanation: {
            ar: "عرض مجموعات التوسع وحدودها ومناطقها.",
            en: "Show Auto Scaling Groups, bounds, and AZs.",
          },
          expectedOutput: "web-asg Min 2 Desired 2 Max 10",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عديم الحالة شرط المرونة",
            en: "Tip: statelessness enables elasticity",
          },
          body: {
            ar: "حالة محلية على قرص خادم تقيد المستخدم به وتمنع التوسع والاستبدال الحر.",
            en: "Local state on a server disk pins users to it and blocks free scaling and replacement.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي موازن وأي مقياس توسع؟ (Decision Guide)",
            en: "Decision: which balancer, which scaling metric?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "ALB",
                "HTTP بتوجيه مسار ونطاق وترويسة",
                "طبقة تطبيق أبطأ قليلا من NLB",
              ],
              cellsEn: [
                "ALB",
                "HTTP routing by path/host/header",
                "Slightly slower layer than NLB",
              ],
            },
            {
              cellsAr: [
                "NLB",
                "TCP/UDP سريع وعنوان ثابت",
                "لا فهم HTTP ولا توجيه مسار",
              ],
              cellsEn: [
                "NLB",
                "Fast TCP/UDP, static address",
                "No HTTP understanding or path routing",
              ],
            },
            {
              cellsAr: [
                "متتبع معالج 50%",
                "حمل حسابي منتظم",
                "يخدع إن كان الانتظار شبكيا",
              ],
              cellsEn: [
                "CPU target 50%",
                "Regular compute load",
                "Misleads when waiting is network-bound",
              ],
            },
            {
              cellsAr: [
                "طلبات لكل هدف",
                "ويب بطلبات متجانسة الكلفة",
                "طلبات ثقيلة تخفي التفاوت",
              ],
              cellsEn: [
                "Requests per target",
                "Web with uniform-cost requests",
                "Heavy requests hide variance",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فحص صحة صادق (Honest Health Checks)",
          en: "Honest health checks",
        },
        paragraphs: {
          ar: [
            "فحص يرد 200 دائما كذبة خطيرة: خادم قاعدة بياناته مقطوعة يستقبل طلبات ويفشلها. فحص صادق يختبر التبعيات الحرجة بخفة وسرعة، ويميز بين جاهزية استقبال حركة وحيوية عملية تحتاج إعادة تشغيل. فحص ثقيل بطيء يصبح هو الحمل الذي يسقط الأسطول.",
            "اضبط عتبات نجاح وفشل وفواصل زمنية توازن سرعة اكتشاف العطل ضد إخراج سليم بسبب هزة عابرة.",
          ],
          en: [
            "A check always returning 200 is a dangerous lie: a server with a cut database receives requests and fails them. An honest check lightly and quickly tests critical dependencies, distinguishing readiness to receive traffic from liveness needing restart. A heavy slow check becomes the load that drops the fleet.",
            "Tune success/failure thresholds and intervals balancing fast fault detection against ejecting healthy servers over a transient hiccup.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws elbv2 describe-target-health \\\n  --target-group-arn arn:aws:elasticloadbalancing:eu-west-1:111122223333:targetgroup/web/abc \\\n  --query "TargetHealthDescriptions[].{Id:Target.Id,State:TargetHealth.State}"',
          explanation: {
            ar: "عرض صحة كل هدف خلف الموازن.",
            en: "Show health of each target behind the balancer.",
          },
          expectedOutput: "i-0abc healthy",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فحص كاذب أخطر من لا فحص",
            en: "Warning: a lying check is worse than none",
          },
          body: {
            ar: "يخفي المرض ويوجه حركة لخادم عاجز؛ اجعل /healthz يختبر ما يهم فعلا.",
            en: "It hides sickness and routes traffic to a helpless server; make /healthz test what truly matters.",
          },
        },
      },
      {
        title: {
          ar: "سياسات توسع بلا تذبذب (Scaling Without Flapping)",
          en: "Scaling without flapping",
        },
        paragraphs: {
          ar: [
            "تذبذب (Flapping) إضافة خادم ثم إزالته ثم إضافته يهدر ويزعج؛ أسبابه مقياس صاخب وفترة إحماء قصيرة وحدود ضيقة. عالجه بمتتبع هدف على مقياس ذي معنى كطلبات لكل هدف، وإحماء يغطي زمن إقلاع حقيقيا، وتهدئة إنقاص أبطأ من الإضافة لأن ذروة عائدة أخطر من خادم زائد دقائق.",
            "راقب أحداث التوسع أسبوعيا؛ أسطول يتذبذب يخبرك أن مقياسك أو تطبيقك يحتاج إصلاحا لا حدودا أوسع فقط.",
          ],
          en: [
            "Flapping—adding a server, removing it, re-adding—wastes and disturbs; causes are a noisy metric, short warm-up, and tight bounds. Treat it with target tracking on a meaningful metric like requests per target, warm-up covering real boot time, and scale-in slower than scale-out because a returning peak is riskier than a spare server for minutes.",
            "Review scaling events weekly; a flapping fleet tells you your metric or app needs fixing, not just wider bounds.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws autoscaling describe-policies --auto-scaling-group-name web-asg \\\n  --query "ScalingPolicies[].{Name:PolicyName,Type:PolicyType}"',
          explanation: {
            ar: "عرض سياسات توسع مجموعة الويب.",
            en: "Show scaling policies of the web group.",
          },
          expectedOutput: "cpu-target-tracking TargetTrackingScaling",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التوسع ليس علاج تطبيق بطيء",
            en: "Note: scaling is not a cure for a slow app",
          },
          body: {
            ar: "استعلام قاعدة بطيء يتضاعف مع الخوادم؛ صلح عنق الزجاجة ثم وسّع.",
            en: "A slow database query multiplies with servers; fix the bottleneck, then scale.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسطول في منطقة توافر واحدة",
          en: "Mistake: fleet in a single AZ",
        },
        body: {
          ar: "عطل المنطقة يسقط الأسطول كله رغم تعدد خوادمه؛ التعدد بلا توزيع وهم توافر.",
          en: "An AZ failure drops the whole fleet despite many servers; multiplicity without distribution is availability illusion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص صحة يرد 200 دائما",
          en: "Mistake: health check always returning 200",
        },
        body: {
          ar: "خوادم مريضة تستقبل حركة وتفشلها؛ اختبر التبعيات الحرجة بخفة.",
          en: "Sick servers receive and fail traffic; lightly test critical dependencies.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حد أقصى مفتوح بلا سقف",
          en: "Mistake: unbounded maximum size",
        },
        body: {
          ar: "ذروة أو هجوم يضخم الأسطول والفاتورة وقاعدة البيانات معا؛ ضع سقفا مدروسا.",
          en: "A peak or attack inflates fleet, bill, and database together; set a considered ceiling.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم أسطولا لمتجر ذروة موسمية (Exercise: seasonal store fleet)",
          en: "Exercise: fleet for a seasonal-peak store",
        },
        prompt: {
          ar: "متجر حمل عادي خادمان وذروة تخفيضات عشرة أضعاف: صمم حدودا وسياسة وفحص صحة وتوزيع مناطق، واذكر حماية قاعدة البيانات.",
          en: "A store normally needs two servers, sale peak ten times: design bounds, policy, health check, AZ spread, and database protection.",
        },
        requirements: {
          ar: ["حدود دنيا ومرغوبة وقصوى مبررة.", "حماية قاعدة من فيض اتصالات."],
          en: [
            "Justified min/desired/max.",
            "Database protection from connection flood.",
          ],
        },
        hint: {
          ar: "التوسع السريع بلا سقف ينقل الانهيار للقاعدة.",
          en: "Fast scaling without a ceiling moves the crash to the database.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nALB across 2 AZs; ASG min 2 desired 2 max 20; target tracking requests/target\nHealth: /healthz checks app + DB ping, 30s interval, 2 fails out\nDB: connection pool cap + RDS Proxy; pre-warm fleet before sale hour\nEOF",
          explanation: {
            ar: "تصميم أسطول موسمي بسقف وحماية قاعدة.",
            en: "Seasonal fleet design with ceiling and database protection.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص تذبذب أسطول (Exercise: diagnose flapping)",
          en: "Exercise: diagnose fleet flapping",
        },
        prompt: {
          ar: "أسطول يضيف ويزيل خادما كل عشر دقائق: اذكر ثلاثة أسباب محتملة وفحصا لكل سبب وإصلاحه.",
          en: "A fleet adds and removes a server every ten minutes: name three likely causes, a check for each, and its fix.",
        },
        requirements: {
          ar: ["ثلاثة أسباب بفحوص.", "إصلاح لكل سبب."],
          en: ["Three causes with checks.", "A fix per cause."],
        },
        hint: {
          ar: "انظر للمقياس والإحماء وزمن الإقلاع الحقيقي.",
          en: "Look at metric, warm-up, and real boot time.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nCause: warm-up 60s < boot 4min -> raise warm-up, bake AMI\nCause: noisy CPU metric -> requests/target with longer window\nCause: scale-in too eager -> slower scale-in, wider target band\nEOF",
          explanation: {
            ar: "تشخيص تذبذب بأسباب وفحوص وإصلاحات.",
            en: "Flapping diagnosis with causes, checks, and fixes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الموازن يخفي موت الخوادم وولادتها عن المستخدم.",
      "فحص صحة صادق يختبر الجاهزية لا الحياة فقط.",
      "مجموعة توسع عبر منطقتي توافر قلب التوافر والمرونة.",
      "متتبع هدف بحدود آمنة يوازن كلفة وذروة.",
      "عديم الحالة شرط توسع واستبدال حر.",
    ],
    takeawaysEn: [
      "The balancer hides server death and birth from users.",
      "An honest health check tests readiness, not just liveness.",
      "An ASG across two AZs is the heart of availability and elasticity.",
      "Target tracking with safe bounds balances cost and peak.",
      "Statelessness is the condition for free scaling and replacement.",
    ],
    glossary: [
      {
        term: "موازن حمل تطبيقات (ALB)",
        definition: {
          ar: "موازن طبقة HTTP يوجه بمسار ونطاق وترويسة.",
          en: "An HTTP-layer balancer routing by path, host, and header.",
        },
      },
      {
        term: "مجموعة هدف (Target Group)",
        definition: {
          ar: "قائمة خوادم خلف موازن تخضع لفحص صحة.",
          en: "Servers behind a balancer subject to health checks.",
        },
      },
      {
        term: "قالب إطلاق (Launch Template)",
        definition: {
          ar: "وصفة صورة ونوع وتهيئة لخوادم أسطول.",
          en: "A recipe of image, type, and configuration for fleet servers.",
        },
      },
      {
        term: "مجموعة توسع تلقائي (ASG)",
        definition: {
          ar: "تحافظ على عدد خوادم مرغوب وتعوض العاطل وتتوسع بالحمل.",
          en: "Maintains desired server count, replaces failures, scales with load.",
        },
      },
      {
        term: "متتبع هدف (Target Tracking)",
        definition: {
          ar: "سياسة تحافظ على مقياس حول قيمة مستهدفة تلقائيا.",
          en: "A policy keeping a metric around a target automatically.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# AWS CLI: inspect load balancer targets and ASG\naws elbv2 describe-target-health --target-group-arn arn:aws:elasticloadbalancing:eu-west-1:111122223333:targetgroup/web/abc\naws autoscaling describe-auto-scaling-groups",
    quiz: [
      {
        questionAr:
          "متجر يحتاج توجيه /api لخدمة و/ لخدمة أخرى على نفس النطاق. الموازن؟",
        questionEn:
          "A store must route /api to one service and / to another on the same domain. Balancer?",
        optionsAr: [
          "NLB بطبقة نقل فقط",
          "ALB بتوجيه مسار HTTP",
          "خادم واحد كبير",
          "DNS وحده بلا موازن",
        ],
        optionsEn: [
          "NLB transport layer only",
          "ALB with HTTP path routing",
          "One big server",
          "DNS alone without a balancer",
        ],
        answer: 1,
        explanationAr: "توجيه المسار فهم HTTP يملكه ALB.",
        explanationEn: "Path routing is HTTP understanding that ALB has.",
      },
      {
        questionAr:
          "خادم عمليته حية لكن قاعدة بياناته مقطوعة ويرد فحصه 200. المشكلة؟",
        questionEn:
          "A server's process lives but its database is cut and its check returns 200. The problem?",
        optionsAr: [
          "الموازن سريع أكثر من اللازم",
          "مناطق توافر كثيرة",
          "فحص صحة كاذب يختبر الحياة لا الجاهزية",
          "حجم خادم صغير",
        ],
        optionsEn: [
          "Balancer too fast",
          "Too many AZs",
          "A lying health check testing liveness, not readiness",
          "Server size too small",
        ],
        answer: 2,
        explanationAr: "الجاهزية تشمل التبعيات الحرجة لا نبض العملية فقط.",
        explanationEn:
          "Readiness includes critical dependencies, not just process pulse.",
      },
      {
        questionAr:
          "منطقة توافر كاملة سقطت وأسطولك موزع على منطقتين بمجموعة توسع. المتوقع؟",
        questionEn:
          "A whole AZ fell; your fleet spans two AZs in an ASG. Expected?",
        optionsAr: [
          "توقف كامل حتى عودة المنطقة",
          "فقدان كل البيانات حتما",
          "فاتورة مضاعفة دائمة",
          "الموازن يتجاوز العاطلة والمجموعة تعوض العدد في السليمة",
        ],
        optionsEn: [
          "Full stop until the AZ returns",
          "Certain loss of all data",
          "Permanently doubled bill",
          "Balancer bypasses the failed AZ and the group replaces capacity in the healthy one",
        ],
        answer: 3,
        explanationAr: "هذا بالضبط ما صمم له التوزيع والتوسع التلقائي.",
        explanationEn:
          "Exactly what distribution plus Auto Scaling are designed for.",
      },
      {
        questionAr:
          "أسطول يتذبذب إضافة وإزالة كل دقائق وإقلاع الخادم أربع دقائق وإحماؤه دقيقة. إصلاح أول؟",
        questionEn:
          "A fleet flaps every minutes; boot takes four minutes, warm-up one. First fix?",
        optionsAr: [
          "رفع فترة الإحماء لتغطي زمن الإقلاع الحقيقي",
          "إلغاء فحوص الصحة",
          "حد أقصى لا نهائي",
          "منطقة توافر واحدة",
        ],
        optionsEn: [
          "Raise warm-up to cover real boot time",
          "Remove health checks",
          "Infinite maximum",
          "Single AZ",
        ],
        answer: 0,
        explanationAr: "الحكم على وليد قبل جاهزيته يصنع التذبذب.",
        explanationEn: "Judging a newborn before readiness creates flapping.",
      },
    ],
  },
];
