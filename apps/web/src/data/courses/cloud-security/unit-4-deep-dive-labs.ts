import type { CourseLesson } from "@/data/course-types";

/**
 * Unit 4 — applied deep-dive labs appended after the published 21 lessons
 * (order of lessons 1–21 is unchanged). Closes the documented gaps:
 * confused deputy, permission boundaries, Object Lock / MFA Delete,
 * literal Azure/GCP CLI examples, cloud forensics, and kubectl examples.
 * Every lab is authorized-only (your own sandbox account/project/cluster),
 * with cost warnings and resource teardown at the end of each lab.
 */
export const cloudSecurityUnit4Lessons: CourseLesson[] = [
  {
    slug: "cloud-iam-confused-deputy-permission-boundaries",
    titleAr:
      "النائب المرتبك وحدود الصلاحيات (Confused Deputy & Permission Boundaries): من يفوّض من؟",
    titleEn:
      "Confused deputy and permission boundaries: who is delegating to whom?",
    summaryAr:
      "وحدة تعمّق تطبيقية بعد دروس الكورس الأساسية. مشكلة النائب المرتبك (Confused Deputy) تحدث حين تملك خدمة أو طرف ثالث صلاحية واسعة، فيخدعها مهاجم لاستخدام صلاحيتها لصالحه. نتعلم الدفاع بمعرّف خارجي (External ID) وشروط المصدر (aws:SourceArn وaws:SourceAccount)، ثم حدود الصلاحيات (Permission Boundaries) التي ترسم سقفًا لا تتجاوزه هوية مهما منحت سياساتها، بمحاكاة سياسة حرفية المخرجات في مختبرك المصرح فقط.",
    summaryEn:
      "An applied deep-dive unit after the core lessons. The confused deputy problem happens when a service or third party holds broad permission and an attacker tricks it into using that permission for them. We learn the defenses—External ID and source conditions (aws:SourceArn, aws:SourceAccount)—then permission boundaries, a ceiling no identity policy can exceed, with literal policy-simulation output in your authorized lab only.",
    duration: "70 دقيقة",
    source:
      "https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html",
    prerequisitesAr: [
      "أكملت درس الهوية وأقل امتياز (IAM) ودرس المنظمات والحواجز؛ نفترض فهم الأدوار (Roles) وسياسات الثقة (Trust Policies).",
      "مختبر مصرح فقط: حساب AWS تجريبي تملكه أنت، بلا بيانات حقيقية، وتنبيه ميزانية (Budget Alert) مفعّل قبل أي تجربة.",
      "أداة AWS CLI مثبّتة ومُهيأة بهوية مختبر قصيرة العمر؛ لا تستخدم مفاتيح جذر (Root Keys) أبدًا.",
    ],
    prerequisitesEn: [
      "You finished the IAM least-privilege and organizations/guardrails lessons; roles and trust policies are assumed.",
      "Authorized lab only: an AWS sandbox account you own, no real data, with a budget alert enabled before any experiment.",
      "AWS CLI installed and configured with a short-lived lab identity; never use root keys.",
    ],
    objectivesAr: [
      "شرح مشكلة النائب المرتبك بمثال طرف ثالث يقرأ حاوية (Bucket) لا يملكها المهاجم.",
      "تطبيق دفاع المعرّف الخارجي (External ID) في سياسة ثقة دور عبر الحسابات (Cross-Account Role).",
      "تقييد وصول الخدمات بشروط aws:SourceArn وaws:SourceAccount ضد الخداع بين العملاء.",
      "حساب تقاطع حد الصلاحيات (Permission Boundary) مع سياسة الهوية يدويًا والتحقق بمحاكاة حرفية.",
      "إنهاء المختبر بحذف الأدوار والسياسات التجريبية والتحقق من عدم بقاء موارد.",
    ],
    objectivesEn: [
      "Explain the confused deputy problem with a third party reading a bucket the attacker does not own.",
      "Apply the External ID defense in a cross-account role trust policy.",
      "Restrict service access with aws:SourceArn and aws:SourceAccount conditions against cross-customer trickery.",
      "Compute the intersection of a permission boundary with an identity policy by hand and verify with literal simulation.",
      "End the lab by deleting the experimental roles and policies and verifying nothing remains.",
    ],
    explanationAr: [
      "النائب (Deputy) هو من يتصرف نيابة عن غيره بصلاحيته هو. تخيّل شركة تحليلات تطلب من كل عميل إنشاء دور (Role) في حسابه يسمح لها بقراءة سجلاته؛ الشركة نائب موثوق. إذا عرف مهاجم معرّف حساب ضحية وادّعى للشركة أنه صاحبه، قد تستخدم الشركة دور الضحية وتسلّم بياناتها للمهاجم. الشركة لم تُخترق؛ خُدعت لاستخدام صلاحية شرعية في غير موضعها، وهذا هو الارتباك.",
      "الدفاع الأول هو المعرّف الخارجي (External ID): سرّ يولّده الطرف الثالث لكل عميل على حدة ويقدّمه عند افتراض الدور (AssumeRole)، وتشترطه سياسة الثقة. مهاجم يعرف معرّف حسابك فقط لا يعرف معرّفك الخارجي، فيفشل افتراض الدور. الدفاع الثاني لخدمات AWS نفسها: شروط aws:SourceAccount وaws:SourceArn في سياسات الموارد، بحيث لا تقبل الحاوية كتابة من خدمة إلا إذا كان مصدرها موردًا في حسابك أنت.",
      "حد الصلاحيات (Permission Boundary) سياسة مُدارة تُلصق بهوية فترسم سقفها الأقصى: الصلاحية الفعلية هي تقاطع سياسة الهوية مع الحد، فأي فعل خارج الحد ممنوع ولو منحته سياسة الهوية صراحة. هذا يمكّنك من تفويض فرق لإنشاء أدوار لتطبيقاتها بأمان: تفرض حدًا على كل دور يُنشأ، فلا يستطيع فريق تصعيد صلاحياته فوق السقف حتى لو أخطأ أو تعمّد.",
      "الفرق الجوهري: سياسة الهوية تقول «ماذا أستطيع أن أفعل»، والحد يقول «ما أقصى ما يمكن أن أفعله أبدًا»، وحواجز المنظمة (SCP) تقول ذلك لحساب كامل. الطبقات الثلاث تتقاطع، وأي رفض صريح (Explicit Deny) في أي طبقة يغلب كل سماح. في هذا الدرس نثبت ذلك بمحاكاة حرفية: نمنح فعلًا في السياسة ونحجبه بالحد ونرى النتيجة.",
    ],
    explanationEn: [
      "A deputy acts on behalf of someone else using its own permission. Imagine an analytics company asking each customer to create a role in their account so it can read their logs; the company is a trusted deputy. If an attacker learns a victim's account ID and claims to the company that it is theirs, the company may use the victim's role and hand the data to the attacker. The company was not breached; it was tricked into using legitimate permission in the wrong place—that is the confusion.",
      "The first defense is the External ID: a secret the third party generates per customer and presents when assuming the role, required by the trust policy. An attacker who knows only your account ID does not know your external ID, so AssumeRole fails. The second defense covers AWS services themselves: aws:SourceAccount and aws:SourceArn conditions in resource policies, so a bucket accepts writes from a service only when the source is a resource in your own account.",
      "A permission boundary is a managed policy attached to an identity that draws its maximum ceiling: effective permission is the intersection of the identity policy and the boundary, so any action outside the boundary is denied even if the identity policy explicitly allows it. This lets you safely delegate role creation to teams: you force a boundary on every created role, so no team can escalate above the ceiling even by mistake or intent.",
      "The core distinction: an identity policy says 'what I can do', a boundary says 'the most I can ever do', and an organization SCP says that for a whole account. The three layers intersect, and an explicit deny in any layer beats every allow. In this lesson we prove it with literal simulation: allow an action in the policy, block it with the boundary, and watch the result.",
    ],
    sections: [
      {
        title: {
          ar: "سيناريو الخداع خطوة بخطوة: أين ينهار النائب؟",
          en: "The trickery scenario step by step: where does the deputy break?",
        },
        paragraphs: {
          ar: [
            "الخطوة 1: شركة تحليلات «نائب» تخدم مئات العملاء، ولكل عميل دور في حسابه تثق سياسته بحساب الشركة. الخطوة 2: مهاجم عميل شرعي عند الشركة نفسها، يعرف معرّف حساب ضحية من تسريب أو تخمين. الخطوة 3: يخبر المهاجم الشركة أن حساب الضحية حسابه. الخطوة 4: الشركة — بحسن نية — تفترض دور الضحية وتقرأ سجلاتها وتعرضها للمهاجم في لوحته.",
            "لاحظ أن كل خطوة «شرعية» تقنيًا: الدور موجود، والثقة موجودة، والقراءة مسموحة. الخلل غياب ربط بين «من طلب» و«لمن الدور». أي تصميم يفوّض صلاحية لوسيط يخدم كثيرين يحتاج هذا الربط: معرّف خارجي فريد لكل عميل لا يُشارك ولا يُخمّن.",
          ],
          en: [
            "Step 1: an analytics company—the deputy—serves hundreds of customers; each customer has a role in their account whose trust policy trusts the company's account. Step 2: the attacker is a legitimate customer of the same company and learns a victim's account ID from a leak or guessing. Step 3: the attacker tells the company the victim's account is theirs. Step 4: the company, in good faith, assumes the victim's role, reads its logs, and shows them in the attacker's dashboard.",
            "Notice every step is technically 'legitimate': the role exists, the trust exists, the read is allowed. The flaw is the missing binding between 'who asked' and 'whose role this is'. Any design delegating permission to an intermediary serving many customers needs that binding: a unique, unguessable external ID per customer.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة: معرّف الحساب ليس سرًا",
            en: "Rule: an account ID is not a secret",
          },
          body: {
            ar: "معرّفات الحسابات تظهر في روابط وسجلات ورسائل خطأ؛ أي دفاع يعتمد على إخفائها وهمي. الدفاع الحقيقي سرّ لكل عميل (External ID) أو شرط مصدر يتحقق منه المزوّد نفسه.",
            en: "Account IDs appear in links, logs, and error messages; any defense relying on hiding them is imaginary. The real defense is a per-customer secret (External ID) or a source condition the provider itself verifies.",
          },
        },
      },
      {
        title: {
          ar: "الدفاع عمليًا: سياسة ثقة بمعرّف خارجي سطرًا سطرًا",
          en: "The defense in practice: a trust policy with External ID, line by line",
        },
        paragraphs: {
          ar: [
            "في مختبرك المصرح، أنشئ ملف سياسة الثقة التالي واقرأ كل سطر: Principal هو حساب الشركة النائبة (استبدل الرقم بحساب مختبر ثانٍ تملكه)، وAction هو افتراض الدور فقط، وCondition يشترط تطابق المعرّف الخارجي حرفيًا. بدون هذا الشرط يكفي أن يعرف أي عميل عند الشركة معرّف حسابك ليخدعها؛ معه يحتاج سرّك الفريد.",
            "بعد إنشاء الدور، جرّب افتراضه من حساب المختبر الثاني بمعرّف خارجي خاطئ ثم صحيح، وقارن المخرجات الحرفية أدناه: رفض صريح عند الخطأ، واعتماديات مؤقتة عند الصواب. لا تشارك المعرّف الخارجي في كود عام ولا في تذاكر دعم مكشوفة.",
          ],
          en: [
            "In your authorized lab, create the trust policy file below and read each line: Principal is the deputy company's account (replace the number with a second lab account you own), Action is only AssumeRole, and Condition requires the external ID to match exactly. Without this condition, any customer of the company who knows your account ID can trick it; with it, they need your unique secret.",
            "After creating the role, try assuming it from the second lab account with a wrong external ID, then the right one, and compare the literal output below: explicit refusal on error, temporary credentials on success. Never share the external ID in public code or exposed support tickets.",
          ],
        },
        code: {
          language: "bash",
          snippet: `cat > trust-policy.json <<'EOF'
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": { "AWS": "arn:aws:iam::222222222222:root" },
      "Action": "sts:AssumeRole",
      "Condition": {
        "StringEquals": { "sts:ExternalId": "sanad-lab-9f27c1-unique-per-customer" }
      }
    }
  ]
}
EOF
aws iam create-role --role-name sanad-lab-deputy-role \\
  --assume-role-policy-document file://trust-policy.json \\
  --query 'Role.Arn' --output text
# من حساب المختبر الثاني: محاولة بمعرّف خاطئ (محاكاة خداع)
aws sts assume-role --role-arn arn:aws:iam::111111111111:role/sanad-lab-deputy-role \\
  --role-session-name attacker-sim --external-id wrong-guess`,
          explanation: {
            ar: "سياسة ثقة تشترط معرّفًا خارجيًا فريدًا؛ المحاولة بمعرّف خاطئ تُرفض رغم معرفة معرّف الحساب واسم الدور.",
            en: "A trust policy requiring a unique external ID; the wrong-ID attempt is refused despite knowing the account ID and role name.",
          },
          expectedOutput: `arn:aws:iam::111111111111:role/sanad-lab-deputy-role

An error occurred (AccessDenied) when calling the AssumeRole operation:
User: arn:aws:iam::222222222222:user/lab-operator is not authorized to
perform: sts:AssumeRole on resource:
arn:aws:iam::111111111111:role/sanad-lab-deputy-role`,
        },
      },
      {
        title: {
          ar: "خداع الخدمات نفسها: شروط المصدر في سياسات الموارد",
          en: "Tricking the services themselves: source conditions in resource policies",
        },
        paragraphs: {
          ar: [
            "النائب قد يكون خدمة سحابية: خدمة سجلات تكتب في حاويتك نيابة عنك، فإذا أنشأ مهاجم موردًا في حسابه يوجّه الخدمة للكتابة في حاويتك، قد تصل بياناته أو تُستبدل ملفاتك. الدفاع شرط مصدر في سياسة الحاوية: لا تقبل كتابة الخدمة إلا إذا كان aws:SourceAccount حسابك وaws:SourceArn موردك المحدد.",
            "اقرأ السياسة سطرًا سطرًا: Principal هو خدمة التسجيل، وAction كتابة فقط، وResource حاوية سجلاتك، وCondition يربط الكتابة بحسابك وموردك. احذف الشرط ذهنيًا وسترى الثغرة: أي حساب في العالم يستطيع توجيه الخدمة نحو حاويتك.",
          ],
          en: [
            "The deputy can be a cloud service itself: a logging service writes into your bucket on your behalf, so if an attacker creates a resource in their account pointing the service at your bucket, their data may land in it or overwrite your files. The defense is a source condition in the bucket policy: accept the service's writes only when aws:SourceAccount is your account and aws:SourceArn is your specific resource.",
            "Read the policy line by line: Principal is the logging service, Action is write-only, Resource is your log bucket, and Condition binds writes to your account and resource. Mentally delete the condition and you see the hole: any account on Earth could point the service at your bucket.",
          ],
        },
        code: {
          language: "json",
          snippet: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowLogDeliveryFromMyAccountOnly",
      "Effect": "Allow",
      "Principal": { "Service": "logging.s3.amazonaws.com" },
      "Action": "s3:PutObject",
      "Resource": "arn:aws:s3:::sanad-lab-logs/*",
      "Condition": {
        "StringEquals": { "aws:SourceAccount": "111111111111" },
        "ArnLike": {
          "aws:SourceArn": "arn:aws:s3:::sanad-lab-app-bucket"
        }
      }
    }
  ]
}`,
          explanation: {
            ar: "شرطا المصدر يربطان كتابة الخدمة بحسابك وموردك؛ كتابة موجّهة من حساب مهاجم تُرفض ولو صحّ اسم الحاوية.",
            en: "The two source conditions bind the service's writes to your account and resource; a write steered from an attacker's account is refused even with the correct bucket name.",
          },
          expectedOutput:
            "PutBucketPolicy: OK — delivery from own account succeeds;\ndelivery steered from another account: AccessDenied (source condition mismatch)",
        },
      },
      {
        title: {
          ar: "حدود الصلاحيات: سقف لا تتجاوزه سياسة هوية",
          en: "Permission boundaries: a ceiling no identity policy can exceed",
        },
        paragraphs: {
          ar: [
            "أنشئ حدًا يسمح فقط بقراءة حاويات المختبر وكتابتها، ثم دورًا سياسته تسمح بكل شيء (s3:*) مع إلصاق الحد به. الصلاحية الفعلية تقاطع الاثنين: قراءة وكتابة الحاويات نعم، حذف الحاوية نفسها أو تغيير سياستها لا، ولو قالت سياسة الدور نعم صراحة.",
            "المحاكاة أدناه حرفية: simulate-principal-policy تسأل محرك التقييم نفسه قبل التنفيذ. لاحظ أن حذف كائن داخل الحاوية مسموح لأنه داخل الحد، بينما حذف الحاوية مرفوض رفضًا ضمنيًا من الحد. هذه أداتك للتحقق قبل النشر لا بعده.",
          ],
          en: [
            "Create a boundary allowing only reading and writing lab buckets, then a role whose policy allows everything (s3:*) with the boundary attached. Effective permission is the intersection: reading and writing buckets yes; deleting the bucket itself or changing its policy no, even though the role policy explicitly says yes.",
            "The simulation below is literal: simulate-principal-policy asks the evaluation engine itself before execution. Note deleting an object inside the bucket is allowed because it is inside the boundary, while deleting the bucket is implicitly denied by the boundary. This is your verify-before-deploy tool.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# حد صلاحيات: قراءة وكتابة كائنات فقط، لا إدارة حاويات
cat > boundary.json <<'EOF'
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject", "s3:PutObject", "s3:DeleteObject", "s3:ListBucket"],
    "Resource": ["arn:aws:s3:::sanad-lab-*", "arn:aws:s3:::sanad-lab-*/*"]
  }]
}
EOF
aws iam create-policy --policy-name sanad-lab-boundary \\
  --policy-document file://boundary.json --query 'Policy.Arn' --output text
# دور بسياسة واسعة لكن بسقف الحد
aws iam create-role --role-name sanad-lab-app-role \\
  --assume-role-policy-document file://trust-policy.json \\
  --permissions-boundary arn:aws:iam::111111111111:policy/sanad-lab-boundary
aws iam attach-role-policy --role-name sanad-lab-app-role \\
  --policy-arn arn:aws:iam::aws:policy/AmazonS3FullAccess
# محاكاة حرفية قبل أي تنفيذ حقيقي
aws iam simulate-principal-policy \\
  --policy-source-arn arn:aws:iam::111111111111:role/sanad-lab-app-role \\
  --action-names s3:GetObject s3:DeleteBucket s3:PutBucketPolicy \\
  --resource-arns arn:aws:s3:::sanad-lab-data/report.csv \\
                  arn:aws:s3:::sanad-lab-data arn:aws:s3:::sanad-lab-data \\
  --query 'EvaluationResults[].{Action:EvalActionName,Decision:EvalDecision}' \\
  --output table`,
          explanation: {
            ar: "سياسة الدور واسعة (AmazonS3FullAccess) لكن الحد يقطعها؛ المحاكاة تثبت التقاطع قبل التنفيذ.",
            en: "The role policy is broad (AmazonS3FullAccess) but the boundary cuts it; simulation proves the intersection before execution.",
          },
          expectedOutput: `----------------------------------------------------------
|                SimulatePrincipalPolicy                 |
+--------------------+-------------------+
|       Action       |     Decision      |
+--------------------+-------------------+
|  s3:GetObject      |  allowed          |
|  s3:DeleteBucket   |  implicitDeny     |
|  s3:PutBucketPolicy|  implicitDeny     |
+--------------------+-------------------+`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تفويض آمن: افرض الحد عند الإنشاء",
            en: "Safe delegation: force the boundary at creation",
          },
          body: {
            ar: "اسمح لفرقك بإنشاء أدوار بشرط إلصاق حد معتمد (شرط iam:PermissionsBoundary في سياستهم)؛ فيبنون بسرعة دون قدرة على تجاوز السقف، وتصبح مراجعتك للحد لا لكل دور.",
            en: "Let teams create roles only with an approved boundary attached (iam:PermissionsBoundary condition in their policy); they build fast without exceeding the ceiling, and you review the boundary, not every role.",
          },
        },
      },
      {
        title: {
          ar: "مقارنة الطبقات الثلاث وحذف موارد المختبر",
          en: "Comparing the three layers and tearing down the lab",
        },
        paragraphs: {
          ar: [
            "لخّص لنفسك: سياسة الهوية تمنح، والحد يسقّف هوية واحدة، وحاجز المنظمة (SCP) يسقّف حسابًا كاملًا، وسياسة المورد تحرس المورد نفسه من الخارج. تصميم ناضج يستخدمها معًا: SCP يمنع إيقاف السجلات، وحد يمنع تصعيد أدوار التطبيقات، ومعرّف خارجي يمنع خداع النواب، وشروط مصدر تمنع خداع الخدمات.",
            "أنهِ المختبر الآن: افصل السياسات، احذف الدورين وسياسة الحد، ثم تحقق بقائمة الأدوار أن أسماء sanad-lab اختفت. الأدوار والسياسات مجانية عادة، لكن عادة الحذف والتحقق هي ما يحميك حين تكون الموارد مدفوعة في دروس لاحقة.",
          ],
          en: [
            "Summarize for yourself: identity policy grants, a boundary caps one identity, an organization SCP caps a whole account, and a resource policy guards the resource from outside. A mature design uses them together: SCP prevents disabling logs, boundaries prevent app-role escalation, external IDs prevent deputy trickery, and source conditions prevent service trickery.",
            "End the lab now: detach policies, delete both roles and the boundary policy, then verify with a role listing that the sanad-lab names are gone. Roles and policies are usually free, but the delete-and-verify habit is what protects you when resources are paid in later lessons.",
          ],
        },
        code: {
          language: "bash",
          snippet: `aws iam detach-role-policy --role-name sanad-lab-app-role \\
  --policy-arn arn:aws:iam::aws:policy/AmazonS3FullAccess
aws iam delete-role --role-name sanad-lab-app-role
aws iam delete-role --role-name sanad-lab-deputy-role
aws iam delete-policy \\
  --policy-arn arn:aws:iam::111111111111:policy/sanad-lab-boundary
aws iam list-roles --query "Roles[?starts_with(RoleName,'sanad-lab')].RoleName"`,
          explanation: {
            ar: "حذف كامل ثم تحقق؛ قائمة فارغة تعني مختبرًا نظيفًا بلا بقايا صلاحيات.",
            en: "Full deletion then verification; an empty list means a clean lab with no permission leftovers.",
          },
          expectedOutput: "[]",
        },
        table: {
          title: {
            ar: "طبقات تقييد الصلاحية: أين يعمل كلٌّ منها؟",
            en: "Permission-restriction layers: where does each act?",
          },
          headers: {
            ar: ["الطبقة", "نطاقها", "تمنح أم تسقّف؟", "مثال"],
            en: ["Layer", "Scope", "Grants or caps?", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "سياسة هوية",
                "مستخدم أو دور",
                "تمنح",
                "قراءة حاوية تقارير",
              ],
              cellsEn: [
                "Identity policy",
                "User or role",
                "Grants",
                "Read the reports bucket",
              ],
            },
            {
              cellsAr: [
                "حد صلاحيات",
                "هوية واحدة",
                "يسقّف",
                "لا إدارة حاويات أبدًا",
              ],
              cellsEn: [
                "Permission boundary",
                "One identity",
                "Caps",
                "Never manage buckets",
              ],
            },
            {
              cellsAr: [
                "حاجز منظمة SCP",
                "حساب كامل",
                "يسقّف",
                "لا إيقاف سجلات تدقيق",
              ],
              cellsEn: [
                "Organization SCP",
                "Whole account",
                "Caps",
                "Never disable audit logs",
              ],
            },
            {
              cellsAr: [
                "سياسة مورد + شرط مصدر",
                "المورد نفسه",
                "تحرس وتقيّد",
                "كتابة خدمة من حسابي فقط",
              ],
              cellsEn: [
                "Resource policy + source condition",
                "The resource itself",
                "Guards and restricts",
                "Service writes from my account only",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: معرّف خارجي واحد لكل العملاء",
          en: "Mistake: one external ID for all customers",
        },
        body: {
          ar: "معرّف مشترك يلغي الربط بين الطالب وصاحب الدور؛ يجب أن يكون فريدًا لكل عميل ويولّده النائب لا العميل.",
          en: "A shared ID destroys the binding between requester and role owner; it must be unique per customer and generated by the deputy, not the customer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن أن الحد يمنح صلاحية",
          en: "Mistake: thinking a boundary grants permission",
        },
        body: {
          ar: "الحد سقف فقط؛ فعل داخل الحد لكن بلا منح في سياسة الهوية يبقى مرفوضًا. التقاطع يحتاج الاثنين.",
          en: "A boundary is only a ceiling; an action inside it but ungranted by the identity policy stays denied. Intersection needs both.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان حذف أدوار المختبر",
          en: "Mistake: forgetting to delete lab roles",
        },
        body: {
          ar: "دور منسي بسياسة ثقة خارجية باب مفتوح بلا صاحب؛ احذف وتحقق بقائمة فارغة في نهاية كل مختبر.",
          en: "A forgotten role with external trust is an ownerless open door; delete and verify an empty list at the end of every lab.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب التقاطع يدويًا ثم حاكِه",
          en: "Exercise: compute the intersection by hand, then simulate",
        },
        prompt: {
          ar: "سياسة هوية تسمح بـ s3:* وec2:StartInstances، وحد يسمح بـ s3:GetObject وs3:ListBucket فقط. ما القرار لأفعال: GetObject، DeleteObject، StartInstances؟ اكتب توقعك ثم تحقق بالمحاكاة في مختبرك.",
          en: "An identity policy allows s3:* and ec2:StartInstances; a boundary allows only s3:GetObject and s3:ListBucket. What is the decision for GetObject, DeleteObject, StartInstances? Write your prediction, then verify by simulation in your lab.",
        },
        requirements: {
          ar: [
            "توقع مكتوب قبل المحاكاة.",
            "حذف موارد التمرين والتحقق من قائمة فارغة.",
          ],
          en: [
            "Written prediction before simulating.",
            "Delete exercise resources and verify an empty list.",
          ],
        },
        hint: {
          ar: "الفعل المسموح فعليًا يجب أن يكون داخل السياسة وداخل الحد معًا.",
          en: "An effectively allowed action must be inside both the policy and the boundary.",
        },
        solution: {
          language: "bash",
          code: `echo "GetObject: allowed (in policy and boundary)"
echo "DeleteObject: implicitDeny (in policy, outside boundary)"
echo "StartInstances: implicitDeny (in policy, outside boundary)"
# تحقق حرفيًا بـ simulate-principal-policy كما في الدرس، ثم احذف الدور والحد`,
          explanation: {
            ar: "واحد فقط ينجو من التقاطع؛ الباقي رفض ضمني من الحد رغم منح السياسة.",
            en: "Only one survives the intersection; the rest are implicit denies from the boundary despite the policy grant.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: راجع سياسة ثقة نائب",
          en: "Exercise: review a deputy trust policy",
        },
        prompt: {
          ar: "شركة نسخ احتياطي تطلب دورًا بسياسة ثقة تثق بحسابها دون أي شرط. اكتب ردك الأمني: ما الخطر، وما الشرط الذي تفرضه، وكيف تتحقق أن المعرّف فريد لك؟",
          en: "A backup company requests a role whose trust policy trusts its account with no condition. Write your security reply: what is the risk, what condition do you impose, and how do you verify the ID is unique to you?",
        },
        requirements: {
          ar: [
            "تسمية الخطر: نائب مرتبك بين العملاء.",
            "شرط External ID فريد مولّد من الشركة.",
          ],
          en: [
            "Name the risk: cross-customer confused deputy.",
            "A unique External ID condition generated by the company.",
          ],
        },
        hint: {
          ar: "معرّف حسابك ليس سرًا؛ فما الذي يربط طلبهم بك أنت؟",
          en: "Your account ID is not a secret; what binds their request to you?",
        },
        solution: {
          language: "bash",
          code: `cat <<'EOF'
Risk: confused deputy - any of your customers who learns my
account ID could steer you to assume my role and read my backups.
Requirement: sts:ExternalId condition with a value you generate
uniquely for my account, shown in my console, never shared.
Verify: assume-role with a wrong external ID must fail with
AccessDenied before we go live; we re-test quarterly.
EOF`,
          explanation: {
            ar: "رد مهني يسمي الخطر ويفرض الشرط ويطلب إثبات رفض قبل الإطلاق.",
            en: "A professional reply naming the risk, imposing the condition, and demanding proof of refusal before go-live.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النائب المرتبك يُخدع لا يُخترق: صلاحية شرعية تُستخدم لغير صاحبها لغياب ربط الطالب بالمالك.",
      "المعرّف الخارجي الفريد لكل عميل وشروط aws:SourceAccount/SourceArn هي الربط المطلوب.",
      "حد الصلاحيات سقف يتقاطع مع سياسة الهوية؛ المحاكاة الحرفية تثبت القرار قبل التنفيذ.",
      "كل مختبر مصرح ينتهي بحذف موارده والتحقق من قائمة فارغة.",
    ],
    takeawaysEn: [
      "A confused deputy is tricked, not breached: legitimate permission used for the wrong owner because requester-to-owner binding is missing.",
      "A unique per-customer External ID and aws:SourceAccount/SourceArn conditions are that binding.",
      "A permission boundary is a ceiling intersecting the identity policy; literal simulation proves the decision before execution.",
      "Every authorized lab ends by deleting its resources and verifying an empty list.",
    ],
    glossary: [
      {
        term: "Confused Deputy",
        termAr: "النائب المرتبك",
        definition: {
          ar: "وسيط ذو صلاحية يُخدع لاستخدامها لصالح مهاجم بدل صاحبها الشرعي.",
          en: "A privileged intermediary tricked into using its permission for an attacker instead of the rightful owner.",
        },
      },
      {
        term: "External ID",
        termAr: "المعرّف الخارجي",
        definition: {
          ar: "سر فريد لكل عميل يشترطه دور عبر الحسابات عند افتراضه لمنع خداع النائب.",
          en: "A per-customer unique secret a cross-account role requires at assumption to prevent deputy trickery.",
        },
      },
      {
        term: "Permission Boundary",
        termAr: "حد الصلاحيات",
        definition: {
          ar: "سياسة تسقّف أقصى صلاحية هوية؛ الفعلية تقاطعها مع سياسة الهوية.",
          en: "A policy capping an identity's maximum permission; effective permission is its intersection with the identity policy.",
        },
      },
    ],
    code: `aws iam simulate-principal-policy \\
  --policy-source-arn arn:aws:iam::111111111111:role/sanad-lab-app-role \\
  --action-names s3:GetObject s3:DeleteBucket \\
  --resource-arns arn:aws:s3:::sanad-lab-data/report.csv \\
                  arn:aws:s3:::sanad-lab-data \\
  --query 'EvaluationResults[].{Action:EvalActionName,Decision:EvalDecision}' \\
  --output table`,
    quiz: [
      {
        questionAr:
          "شركة تحليلات تثق بها حسابات عملائها بأدوار بلا معرّف خارجي. مهاجم عميل عندها يعرف معرّف حساب ضحية. الخطر؟",
        questionEn:
          "An analytics company is trusted by customer roles with no external ID. An attacker customer knows a victim's account ID. The risk?",
        optionsAr: [
          "نائب مرتبك: تخدع الشركة لافتراض دور الضحية وتسليم بياناتها للمهاجم",
          "لا خطر؛ معرّف الحساب سر كافٍ",
          "خطر فقط إن عرف كلمة مرور الضحية",
          "الشركة تُخترق حتمًا من الداخل",
        ],
        optionsEn: [
          "Confused deputy: the company is tricked into assuming the victim's role and handing data to the attacker",
          "No risk; the account ID is secret enough",
          "Risk only if they know the victim's password",
          "The company is inevitably breached from inside",
        ],
        answer: 0,
        explanationAr: "غياب ربط الطالب بالمالك هو جوهر النائب المرتبك.",
        explanationEn:
          "Missing requester-to-owner binding is the essence of the confused deputy.",
      },
      {
        questionAr:
          "سياسة دور تسمح بـ s3:* وحد صلاحياته يسمح بقراءة الكائنات فقط. قرار s3:DeleteBucket؟",
        questionEn:
          "A role policy allows s3:* and its boundary allows only reading objects. Decision for s3:DeleteBucket?",
        optionsAr: [
          "مسموح لأن السياسة صريحة",
          "رفض ضمني؛ الفعل خارج سقف الحد",
          "مسموح مرة واحدة ثم يُراجع",
          "يعتمد على اسم الحاوية",
        ],
        optionsEn: [
          "Allowed because the policy is explicit",
          "Implicit deny; the action is outside the boundary ceiling",
          "Allowed once, then reviewed",
          "Depends on the bucket name",
        ],
        answer: 1,
        explanationAr: "الصلاحية الفعلية تقاطع السياسة والحد.",
        explanationEn:
          "Effective permission is the intersection of policy and boundary.",
      },
      {
        questionAr:
          "حاوية سجلات تقبل كتابة خدمة تسجيل من أي حساب. الإصلاح الأقوى؟",
        questionEn:
          "A log bucket accepts logging-service writes from any account. The strongest fix?",
        optionsAr: [
          "إخفاء اسم الحاوية",
          "تشفير الكائنات فقط",
          "شرطا aws:SourceAccount وaws:SourceArn يربطان الكتابة بحسابك وموردك",
          "حذف الحاوية أسبوعيًا",
        ],
        optionsEn: [
          "Hide the bucket name",
          "Encrypt objects only",
          "aws:SourceAccount and aws:SourceArn conditions binding writes to your account and resource",
          "Delete the bucket weekly",
        ],
        answer: 2,
        explanationAr: "شروط المصدر تمنع توجيه الخدمة من حساب مهاجم.",
        explanationEn:
          "Source conditions prevent steering the service from an attacker's account.",
      },
      {
        questionAr: "فعل داخل حد الصلاحيات لكن سياسة الهوية لا تمنحه. القرار؟",
        questionEn:
          "An action inside the permission boundary but not granted by the identity policy. Decision?",
        optionsAr: [
          "مسموح؛ الحد يمنح",
          "مسموح إن كان قراءة فقط",
          "يُسأل المسؤول لحظيًا",
          "مرفوض؛ الحد سقف لا منح، والتقاطع يحتاج الاثنين",
        ],
        optionsEn: [
          "Allowed; the boundary grants",
          "Allowed if read-only",
          "An admin is asked in real time",
          "Denied; a boundary caps, it does not grant, and intersection needs both",
        ],
        answer: 3,
        explanationAr: "الحد لا يمنح شيئًا وحده أبدًا.",
        explanationEn: "A boundary alone never grants anything.",
      },
    ],
  },
  {
    slug: "cloud-storage-object-lock-mfa-delete",
    titleAr:
      "قفل الكائنات وحذف MFA (Object Lock & MFA Delete): نسخ لا تمحوها الفدية ولا المسؤول",
    titleEn:
      "Object Lock and MFA Delete: backups neither ransomware nor an admin can erase",
    summaryAr:
      "الفدية الحديثة تحذف النسخ الاحتياطية أولًا ثم تشفّر الإنتاج. قفل الكائنات (Object Lock) يجعل نسخة الكائن غير قابلة للحذف أو الاستبدال مدة محددة بنمطي حوكمة (Governance) وامتثال (Compliance)، وحذف MFA (MFA Delete) يشترط رمز مصادقة متعددة العوامل لحذف إصدار أو إيقاف الإصدارات. نطبق حرفيًا في مختبر مصرح، مع تحذير كلفة صريح: كائنات مقفلة بنمط امتثال لا تُحذف قبل انتهاء مدتها ولو طلب الجذر، فتُدفع كلفتها حتى النهاية.",
    summaryEn:
      "Modern ransomware deletes backups first, then encrypts production. Object Lock makes an object version undeletable and unreplaceable for a set period in Governance or Compliance mode, and MFA Delete requires a multi-factor code to delete a version or suspend versioning. We apply both literally in an authorized lab, with an explicit cost warning: compliance-locked objects cannot be deleted before their period ends even by root, so you pay for them until the end.",
    duration: "65 دقيقة",
    source:
      "https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html",
    prerequisitesAr: [
      "أكملت درس حماية البيانات والتشفير ودرس قواعد البيانات والتخزين والمرونة؛ نفترض فهم إصدارات الكائنات (Versioning).",
      "مختبر مصرح فقط: حساب تجريبي تملكه، بيانات وهمية صغيرة الحجم، وتنبيه ميزانية مفعّل.",
      "تحذير كلفة قبل البدء: استخدم مدة قفل قصيرة (يوم واحد) وحجمًا صغيرًا؛ قفل الامتثال لا يُلغى ولا تُسترد كلفته.",
    ],
    prerequisitesEn: [
      "You finished data protection/encryption and databases/storage resilience; object versioning is assumed.",
      "Authorized lab only: a sandbox account you own, small fake data, budget alert enabled.",
      "Cost warning before starting: use a short lock period (one day) and tiny size; a compliance lock cannot be undone or refunded.",
    ],
    objectivesAr: [
      "التمييز بين نمط الحوكمة (Governance) ونمط الامتثال (Compliance) ومن يستطيع تجاوز كلٍّ منهما.",
      "إنشاء حاوية بقفل كائنات وإصدارات، ورفع كائن بقفل واحتفاظ (Retention) وحجز قانوني (Legal Hold).",
      "إثبات رفض الحذف حرفيًا ثم فهم متى وكيف ينتهي القفل بأمان.",
      "تفعيل MFA Delete وفهم أنه لا يُفعّل إلا بجذر الحساب وبجهاز MFA، وحدوده.",
      "مقارنة مكافئات Azure وGoogle Cloud، وحذف موارد المختبر بعد انتهاء القفل والتحقق.",
    ],
    objectivesEn: [
      "Distinguish Governance from Compliance mode and who can bypass each.",
      "Create a bucket with Object Lock and versioning, and upload an object with retention and legal hold.",
      "Prove delete refusal literally, then understand when and how a lock safely ends.",
      "Enable MFA Delete and understand it needs the account root with an MFA device, plus its limits.",
      "Compare Azure and Google Cloud equivalents, delete lab resources after lock expiry, and verify.",
    ],
    explanationAr: [
      "إصدارات الكائنات (Versioning) تحفظ كل نسخة، لكن مهاجمًا بصلاحية حذف إصدارات يستطيع محوها كلها. قفل الكائنات يضيف طبقة فوق الإصدارات: نسخة مقفلة لا تُحذف ولا تُستبدل حتى تاريخ احتفاظها، مهما امتلك الطالب من صلاحيات عادية. هذا هو الفرق بين نسخة احتياطية موجودة ونسخة احتياطية مضمونة البقاء وقت الفدية.",
      "نمطان: الحوكمة (Governance) يحمي من الحذف العادي لكن هوية بصلاحية خاصة s3:BypassGovernanceRetention تستطيع التجاوز، فيناسب الحماية من الخطأ والفدية بمفاتيح مسربة محدودة. الامتثال (Compliance) لا يتجاوزه أحد، ولا حتى جذر الحساب، قبل انتهاء المدة؛ يناسب متطلبات قانونية صارمة، وثمنه أن خطأ في المدة أو الحجم يتحول لكلفة تخزين لا تُسترد.",
      "الحجز القانوني (Legal Hold) قفل بلا تاريخ: يبقى حتى يزيله من يملك صلاحية إزالته، ويُستخدم عند نزاع أو تحقيق. أما MFA Delete فحارس مختلف: يشترط رمز MFA لحذف إصدار كائن أو تغيير حالة الإصدارات، ولا يُفعَّل إلا بهوية جذر الحساب؛ يحمي من مفاتيح مسربة لا تملك جهاز MFA، لكنه لا يمنع حذفًا بصلاحية مع رمز مسروق أو جلسة جذر مفتوحة.",
      "التصميم الناضج يجمع: حاوية نسخ منفصلة في حساب أمني، إصدارات وقفل امتثال بمدة مدروسة، MFA Delete، تشفير KMS، وسياسة تمنع الحذف إلا من دور استعادة مخصص. واختبر الاستعادة فعلًا؛ قفل بلا اختبار استعادة قد يحفظ نسخًا تالفة بأمانة تامة.",
    ],
    explanationEn: [
      "Object versioning keeps every version, but an attacker with version-delete permission can erase them all. Object Lock adds a layer above versioning: a locked version cannot be deleted or replaced until its retention date, whatever ordinary permissions the requester holds. That is the difference between a backup that exists and a backup guaranteed to survive ransomware time.",
      "Two modes: Governance protects against ordinary deletion, but an identity with the special s3:BypassGovernanceRetention permission can bypass it—fitting protection against mistakes and ransomware with limited leaked keys. Compliance can be bypassed by no one, not even the account root, before the period ends; it fits strict legal requirements, and its price is that a mistake in period or size becomes unrecoverable storage cost.",
      "A legal hold is a lock with no date: it stays until someone with permission removes it, used during disputes or investigations. MFA Delete is a different guard: it requires an MFA code to delete an object version or change versioning state, and can only be enabled by the account root; it protects against leaked keys without the MFA device, but not against deletion with a stolen code or an open root session.",
      "A mature design combines: a separate backup bucket in a security account, versioning plus compliance lock with a considered period, MFA Delete, KMS encryption, and a policy denying deletion except from a dedicated restore role. And actually test restores; a lock without restore tests may faithfully preserve corrupted backups.",
    ],
    sections: [
      {
        title: {
          ar: "إنشاء حاوية مقفلة: القفل يولد مع الحاوية",
          en: "Creating a locked bucket: the lock is born with the bucket",
        },
        paragraphs: {
          ar: [
            "نقطة حاسمة: قفل الكائنات يُفعَّل عند إنشاء الحاوية ولا يُضاف لحاوية قائمة بلا قفل إلا بمسار دعم خاص؛ خطط من البداية. الأمر أدناه سطرًا سطرًا: create-bucket باسم فريد عالميًا، و--object-lock-enabled-for-bucket يفعّل القفل ويشغّل الإصدارات تلقائيًا معه.",
            "ثم ضع قاعدة احتفاظ افتراضية قصيرة للمختبر: نمط حوكمة ويوم واحد، حتى لا تعلق بكلفة. في الإنتاج تُدرس المدة قانونيًا وتشغيليًا: مدة أطول من زمن اكتشاف الفدية المتوقع، لا أطول ما يمكن.",
          ],
          en: [
            "A decisive point: Object Lock is enabled at bucket creation and cannot simply be added to an existing unlocked bucket except through a special support path; plan from the start. The command below, line by line: create-bucket with a globally unique name, and --object-lock-enabled-for-bucket enables the lock and turns versioning on with it automatically.",
            "Then set a short default retention rule for the lab: governance mode, one day, so you are not stuck with cost. In production the period is studied legally and operationally: longer than expected ransomware detection time, not as long as possible.",
          ],
        },
        code: {
          language: "bash",
          snippet: `aws s3api create-bucket --bucket sanad-lab-locked-backups-111111111111 \\
  --object-lock-enabled-for-bucket
aws s3api put-object-lock-configuration \\
  --bucket sanad-lab-locked-backups-111111111111 \\
  --object-lock-configuration '{
    "ObjectLockEnabled": "Enabled",
    "Rule": { "DefaultRetention": { "Mode": "GOVERNANCE", "Days": 1 } }
  }'
aws s3api get-object-lock-configuration \\
  --bucket sanad-lab-locked-backups-111111111111`,
          explanation: {
            ar: "قفل يُفعَّل عند الإنشاء مع الإصدارات، وقاعدة افتراضية قصيرة للمختبر تحمي من كلفة عالقة.",
            en: "Lock enabled at creation together with versioning, and a short lab default rule protecting against stuck cost.",
          },
          expectedOutput: `{
    "Location": "/sanad-lab-locked-backups-111111111111"
}
{
    "ObjectLockConfiguration": {
        "ObjectLockEnabled": "Enabled",
        "Rule": {
            "DefaultRetention": { "Mode": "GOVERNANCE", "Days": 1 }
        }
    }
}`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير كلفة: قفل الامتثال لا يُلغى",
            en: "Cost warning: a compliance lock cannot be undone",
          },
          body: {
            ar: "كائن بقفل امتثال لسنوات وحجم كبير يعني فاتورة تخزين لسنوات ولو حذفت الحساب من خططك. ابدأ المختبر بحوكمة ويوم واحد وحجم صغير، ولا تستخدم الامتثال إلا بقرار موثق ومدة مدروسة.",
            en: "An object compliance-locked for years at large size means a storage bill for years even if you abandon the account. Start the lab with governance, one day, tiny size, and use compliance only with a documented decision and studied period.",
          },
        },
      },
      {
        title: {
          ar: "رفع نسخة ومحاولة حذفها: الرفض الحرفي هو الدرس",
          en: "Upload a backup and try to delete it: the literal refusal is the lesson",
        },
        paragraphs: {
          ar: [
            "ارفع ملف نسخة وهميًا صغيرًا، ولاحظ VersionId في المخرجات: القفل يلتصق بنسخة محددة لا بالاسم. ثم حاول حذف تلك النسخة تحديدًا كما يفعل مهاجم فدية بمفاتيح مسربة، واقرأ الرفض حرفيًا: AccessDenied لأن النسخة محمية بقفل كائنات.",
            "جرّب أيضًا الكتابة فوق الاسم نفسه: تنشأ نسخة جديدة، وتبقى النسخة المقفلة كما هي قابلة للاستعادة. هذا هو جوهر الحماية: المهاجم يستطيع إضافة قمامة، لا محو التاريخ.",
          ],
          en: [
            "Upload a small fake backup file and note the VersionId in the output: the lock attaches to a specific version, not the name. Then try deleting that exact version as ransomware with leaked keys would, and read the refusal literally: AccessDenied because the version is protected by Object Lock.",
            "Also try overwriting the same name: a new version is created, and the locked version remains intact and restorable. That is the essence of the protection: the attacker can add garbage, not erase history.",
          ],
        },
        code: {
          language: "bash",
          snippet: `echo "fake backup - lab only" > backup.txt
aws s3api put-object --bucket sanad-lab-locked-backups-111111111111 \\
  --key backup.txt --body backup.txt
# محاولة حذف النسخة المقفلة (محاكاة فدية بمفاتيح مسربة)
aws s3api delete-object --bucket sanad-lab-locked-backups-111111111111 \\
  --key backup.txt --version-id <VersionId-from-upload>`,
          explanation: {
            ar: "الحذف المستهدف للنسخة المقفلة يُرفض؛ الكتابة فوق الاسم تنشئ نسخة جديدة ولا تمس المقفلة.",
            en: "Targeted deletion of the locked version is refused; overwriting the name creates a new version and never touches the locked one.",
          },
          expectedOutput: `{
    "ETag": "\\"9b7c2f...\\"",
    "VersionId": "3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrH"
}

An error occurred (AccessDenied) when calling the DeleteObject operation:
Access Denied because object protected by object lock.`,
        },
      },
      {
        title: {
          ar: "الحجز القانوني وتجاوز الحوكمة: صلاحيات تُمنح بحذر",
          en: "Legal hold and governance bypass: permissions granted carefully",
        },
        paragraphs: {
          ar: [
            "الحجز القانوني يُفعَّل على نسخة عند تحقيق أو نزاع ويبقى بلا تاريخ حتى إزالته بصلاحية مخصصة. أما تجاوز الحوكمة فقدرة إدارية مشروعة لتصحيح خطأ، لكنها إن مُنحت لأدوار التطبيقات ألغت الحماية؛ اجعلها لدور كسر زجاج (Break-Glass) مراقب بتنبيه فوري عند كل استخدام.",
            "الأوامر أدناه: تفعيل حجز قانوني على النسخة، قراءة حالته، ثم إزالته. لاحظ أن إزالة الحجز لا تحذف الكائن؛ تعيده لقواعد الاحتفاظ العادية فقط.",
          ],
          en: [
            "A legal hold is enabled on a version during an investigation or dispute and stays dateless until removed with a dedicated permission. Governance bypass is a legitimate administrative ability to correct mistakes, but granting it to application roles cancels the protection; reserve it for a break-glass role alarmed on every use.",
            "The commands below: enable a legal hold on the version, read its state, then remove it. Note removing the hold does not delete the object; it only returns it to ordinary retention rules.",
          ],
        },
        code: {
          language: "bash",
          snippet: `aws s3api put-object-legal-hold \\
  --bucket sanad-lab-locked-backups-111111111111 \\
  --key backup.txt --version-id <VersionId> \\
  --legal-hold Status=ON
aws s3api get-object-legal-hold \\
  --bucket sanad-lab-locked-backups-111111111111 \\
  --key backup.txt --version-id <VersionId>
# بعد انتهاء التحقيق فقط، وبصلاحية مخصصة:
aws s3api put-object-legal-hold \\
  --bucket sanad-lab-locked-backups-111111111111 \\
  --key backup.txt --version-id <VersionId> \\
  --legal-hold Status=OFF`,
          explanation: {
            ar: "حجز قانوني بلا تاريخ يُفعَّل ويُزال بصلاحية مخصصة، دون حذف الكائن نفسه.",
            en: "A dateless legal hold enabled and removed with a dedicated permission, without deleting the object itself.",
          },
          expectedOutput: `{
    "LegalHold": { "Status": "ON" }
}`,
        },
      },
      {
        title: {
          ar: "MFA Delete: حارس ثانٍ بحدود واضحة",
          en: "MFA Delete: a second guard with clear limits",
        },
        paragraphs: {
          ar: [
            "MFA Delete يشترط رمز مصادقة متعددة العوامل لحذف إصدار كائن أو إيقاف الإصدارات، ولا يُفعَّل ولا يُعطَّل إلا بجذر الحساب مع جهاز MFA. قيمته ضد مفاتيح مسربة: المهاجم يملك المفتاح لا الجهاز. حدوده: لا يحمي من جلسة جذر مفتوحة أو رمز MFA مسروق، ولا يمنع الكتابة فوق الكائنات بنسخ جديدة.",
            "لا تفعّله في مختبرك إلا إن كنت تملك جذر الحساب وجهاز MFA وتفهم خطوات التراجع؛ كثير من الفرق تفضّل قفل كائنات وسياسات منع حذف لأن إدارة MFA Delete بجذر الحساب عملية حساسة. الدرس أن تعرف متى تستخدمه لا أن تفعّله دائمًا.",
          ],
          en: [
            "MFA Delete requires a multi-factor code to delete an object version or suspend versioning, and can only be enabled or disabled by the account root with an MFA device. Its value is against leaked keys: the attacker holds the key, not the device. Its limits: it does not protect against an open root session or a stolen MFA code, and does not prevent overwriting objects with new versions.",
            "Do not enable it in your lab unless you own the account root and MFA device and understand rollback; many teams prefer Object Lock plus delete-deny policies because managing MFA Delete with root is a sensitive operation. The lesson is knowing when to use it, not always enabling it.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# يُنفَّذ بجذر الحساب فقط مع جهاز MFA — اقرأ قبل التنفيذ
aws s3api put-bucket-versioning \\
  --bucket sanad-lab-locked-backups-111111111111 \\
  --versioning-configuration Status=Enabled,MFADelete=Enabled \\
  --mfa "arn:aws:iam::111111111111:mfa/root-account-mfa-device 123456"
aws s3api get-bucket-versioning \\
  --bucket sanad-lab-locked-backups-111111111111`,
          explanation: {
            ar: "تفعيل MFA Delete بجذر الحساب ورمز لحظي؛ التحقق يظهر MfaDelete مفعّلًا مع الإصدارات.",
            en: "Enabling MFA Delete with account root and a one-time code; verification shows MfaDelete enabled with versioning.",
          },
          expectedOutput: `{
    "Status": "Enabled",
    "MfaDelete": "Enabled"
}`,
        },
      },
      {
        title: {
          ar: "مكافئات Azure وGoogle Cloud وإنهاء المختبر بأمان",
          en: "Azure and Google Cloud equivalents and safe lab teardown",
        },
        paragraphs: {
          ar: [
            "المفهوم واحد والأسماء تختلف: في Azure سياسات عدم قابلية تغيير (Immutable Blob Policies) بنمطي قفل زمني وحجز قانوني على حاويات تخزين، وفي Google Cloud قفل احتفاظ الحاوية (Bucket Lock) وسياسات احتفاظ تمنع الحذف قبل الأجل. عند الانتقال بين السحابات انقل التصميم: نسخ منفصلة، قفل مدروس المدة، حذف مقيد، واستعادة مختبرة.",
            "إنهاء المختبر: انتظر انتهاء يوم الاحتفاظ (أو تجاوز الحوكمة بصلاحيتك الإدارية في مختبرك)، احذف كل النسخ، ثم الحاوية، ثم تحقق بقائمة حاويات فارغة من اسم المختبر. لا تترك حاوية مقفلة منسية تتراكم كلفتها بصمت.",
          ],
          en: [
            "One concept, different names: in Azure, immutable blob policies with time-based retention and legal hold on storage containers; in Google Cloud, bucket lock and retention policies preventing deletion before term. Moving between clouds, carry the design: separate backups, a studied lock period, restricted deletion, and tested restores.",
            "Lab teardown: wait for the one-day retention to end (or bypass governance with your admin permission in your lab), delete all versions, then the bucket, then verify a bucket list empty of the lab name. Never leave a forgotten locked bucket silently accumulating cost.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# بعد انتهاء الاحتفاظ فقط: حذف النسخ ثم الحاوية ثم التحقق
aws s3api list-object-versions \\
  --bucket sanad-lab-locked-backups-111111111111 \\
  --query 'Versions[].{Key:Key,VersionId:VersionId}'
# احذف كل نسخة بـ delete-object --version-id، ثم:
aws s3api delete-bucket --bucket sanad-lab-locked-backups-111111111111
aws s3api list-buckets \\
  --query "Buckets[?starts_with(Name,'sanad-lab')].Name"`,
          explanation: {
            ar: "حذف مرتب بعد انتهاء القفل: نسخ، حاوية، تحقق بقائمة فارغة.",
            en: "Ordered deletion after lock expiry: versions, bucket, verify with an empty list.",
          },
          expectedOutput: "[]",
        },
        table: {
          title: {
            ar: "قفل النسخ عبر السحابات الثلاث",
            en: "Backup locking across the three clouds",
          },
          headers: {
            ar: ["السحابة", "الآلية", "تجاوز ممكن؟", "حارس إضافي"],
            en: ["Cloud", "Mechanism", "Bypass possible?", "Extra guard"],
          },
          rows: [
            {
              cellsAr: [
                "AWS",
                "Object Lock: حوكمة/امتثال + حجز قانوني",
                "حوكمة بصلاحية خاصة؛ امتثال لا أحد",
                "MFA Delete بجذر الحساب",
              ],
              cellsEn: [
                "AWS",
                "Object Lock: governance/compliance + legal hold",
                "Governance with special permission; compliance by no one",
                "MFA Delete via account root",
              ],
            },
            {
              cellsAr: [
                "Azure",
                "Immutable Blob Policies + حجز قانوني",
                "سياسة مقفلة لا تُعدّل ولا تُحذف قبل الأجل",
                "قفل مورد وحذف مقيد بـ RBAC",
              ],
              cellsEn: [
                "Azure",
                "Immutable blob policies + legal hold",
                "Locked policy cannot be modified or deleted before term",
                "Resource locks and RBAC-restricted deletion",
              ],
            },
            {
              cellsAr: [
                "Google Cloud",
                "Bucket Lock + سياسة احتفاظ",
                "سياسة مقفلة لا تُقصّر مدتها",
                "IAM ضيق ونسخ لحساب منفصل",
              ],
              cellsEn: [
                "Google Cloud",
                "Bucket lock + retention policy",
                "Locked policy period cannot be shortened",
                "Narrow IAM and copies to a separate account",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قفل امتثال طويل على بيانات ضخمة بلا دراسة",
          en: "Mistake: long compliance lock on huge data without study",
        },
        body: {
          ar: "لا إلغاء ولا استرداد؛ المدة والحجم قرار مالي وقانوني موثق قبل التفعيل لا بعده.",
          en: "No undo and no refund; period and size are a documented financial and legal decision before enabling, not after.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: منح تجاوز الحوكمة لأدوار التطبيقات",
          en: "Mistake: granting governance bypass to application roles",
        },
        body: {
          ar: "مفتاح تطبيق مسرب عندها يمحو النسخ المقفلة؛ التجاوز لدور كسر زجاج مراقب فقط.",
          en: "A leaked app key can then erase locked backups; bypass belongs only to a monitored break-glass role.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قفل بلا اختبار استعادة",
          en: "Mistake: locking without restore tests",
        },
        body: {
          ar: "قد تحفظ نسخًا تالفة بأمانة؛ اختبر الاستعادة دوريًا ووثّق زمنها.",
          en: "You may faithfully preserve corrupted backups; test restores periodically and document their time.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر النمط والمدة وبرّر",
          en: "Exercise: choose mode and period, and justify",
        },
        prompt: {
          ar: "شركة تحتفظ بنسخ مالية سبع سنوات قانونيًا، ونسخ تشغيلية 35 يومًا. أي نمط ومدة لكلٍّ؟ وما خطر توحيدهما في حاوية واحدة؟",
          en: "A company keeps financial backups seven years legally, and operational backups 35 days. Which mode and period for each? What is the risk of unifying them in one bucket?",
        },
        requirements: {
          ar: ["تمييز حوكمة وامتثال بتبرير.", "حساب أثر الكلفة عند خطأ المدة."],
          en: [
            "Governance vs compliance distinguished with justification.",
            "Cost impact of a period mistake considered.",
          ],
        },
        hint: {
          ar: "القانوني الصارم غير التشغيلي المرن؛ افصل الحاويات والحسابات.",
          en: "Strict legal differs from flexible operational; separate buckets and accounts.",
        },
        solution: {
          language: "bash",
          code: `cat <<'EOF'
Financial 7y: compliance lock, dedicated bucket in security
account, documented legal decision, restore tests quarterly.
Operational 35d: governance lock, bypass only via break-glass
role with instant alert; period > detection time, not maximum.
Unifying them forces 7y cost on operational data and mixes
legal scope with daily operations - separate always.
EOF`,
          explanation: {
            ar: "فصل النمطين والحاويتين يحمي القانوني دون تضخيم كلفة التشغيلي.",
            en: "Separating modes and buckets protects the legal set without inflating operational cost.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكاة فدية آمنة في مختبرك",
          en: "Exercise: safe ransomware simulation in your lab",
        },
        prompt: {
          ar: "في مختبرك المصرح وبيانات وهمية: ارفع نسخة مقفلة حوكمة ليوم، حاول حذف نسختها والكتابة فوق اسمها، وثّق المخرجات، ثم استعد النسخة المقفلة وتحقق من محتواها، وأنهِ بحذف الموارد بعد انتهاء القفل.",
          en: "In your authorized lab with fake data: upload a governance-locked backup for one day, try deleting its version and overwriting its name, document outputs, then restore the locked version and verify its content, ending by deleting resources after lock expiry.",
        },
        requirements: {
          ar: [
            "رفض حذف موثق حرفيًا.",
            "استعادة ناجحة بمحتوى مطابق.",
            "قائمة موارد فارغة في النهاية.",
          ],
          en: [
            "Literal delete refusal documented.",
            "Successful restore with matching content.",
            "Empty resource list at the end.",
          ],
        },
        hint: {
          ar: "الاستعادة تنزيل نسخة محددة بـ VersionId لا أحدث نسخة بالاسم.",
          en: "Restore downloads a specific version by VersionId, not the latest by name.",
        },
        solution: {
          language: "bash",
          code: `aws s3api get-object --bucket sanad-lab-locked-backups-111111111111 \\
  --key backup.txt --version-id <locked-VersionId> restored.txt
cat restored.txt
# متوقع: fake backup - lab only
# ثم بعد انتهاء اليوم: حذف النسخ والحاوية والتحقق بقائمة فارغة`,
          explanation: {
            ar: "استعادة نسخة مقفلة محددة تثبت أن التاريخ نجا من محاولة المحو.",
            en: "Restoring a specific locked version proves history survived the erasure attempt.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قفل الكائنات يجعل النسخة غير قابلة للمحو مدة الاحتفاظ؛ الحوكمة تُتجاوز بصلاحية خاصة والامتثال لا يتجاوزه أحد.",
      "الحجز القانوني قفل بلا تاريخ للتحقيقات، وMFA Delete حارس بجذر الحساب ضد مفاتيح مسربة بحدود واضحة.",
      "كلفة قفل الامتثال قرار موثق قبل التفعيل؛ مختبرات قصيرة المدة صغيرة الحجم دائمًا.",
      "قفل بلا اختبار استعادة وحذف منظم بعد انتهاء المدة حماية ناقصة.",
    ],
    takeawaysEn: [
      "Object Lock makes a version unerasable for its retention; governance is bypassable with special permission, compliance by no one.",
      "Legal hold is a dateless lock for investigations, and MFA Delete is a root-managed guard against leaked keys with clear limits.",
      "Compliance-lock cost is a documented decision before enabling; labs are always short-period and tiny.",
      "A lock without restore tests and orderly post-expiry deletion is incomplete protection.",
    ],
    glossary: [
      {
        term: "Object Lock",
        termAr: "قفل الكائنات",
        definition: {
          ar: "حماية تجعل نسخة كائن غير قابلة للحذف أو الاستبدال مدة احتفاظ محددة.",
          en: "Protection making an object version undeletable and unreplaceable for a set retention period.",
        },
      },
      {
        term: "Legal Hold",
        termAr: "الحجز القانوني",
        definition: {
          ar: "قفل بلا تاريخ يبقى حتى إزالته بصلاحية مخصصة، للتحقيقات والنزاعات.",
          en: "A dateless lock staying until removed with dedicated permission, for investigations and disputes.",
        },
      },
      {
        term: "MFA Delete",
        termAr: "حذف MFA",
        definition: {
          ar: "اشتراط رمز مصادقة متعددة العوامل لحذف إصدار كائن، يُدار بجذر الحساب.",
          en: "Requiring a multi-factor code to delete an object version, managed by the account root.",
        },
      },
    ],
    code: `aws s3api put-object --bucket sanad-lab-locked-backups-111111111111 \\
  --key backup.txt --body backup.txt
aws s3api delete-object --bucket sanad-lab-locked-backups-111111111111 \\
  --key backup.txt --version-id <VersionId-from-upload>
# AccessDenied: object protected by object lock`,
    quiz: [
      {
        questionAr:
          "نسخة بقفل امتثال تبقّى لها سنتان، وطلب جذر الحساب حذفها لتوفير الكلفة. القرار؟",
        questionEn:
          "A compliance-locked version has two years left; account root requests deletion to save cost. Decision?",
        optionsAr: [
          "يُحذف؛ الجذر فوق كل شيء",
          "يُرفض؛ لا أحد يتجاوز قفل الامتثال قبل انتهاء مدته",
          "يُحذف بعد موافقة الدعم فورًا",
          "يُستبدل بنسخة فارغة",
        ],
        optionsEn: [
          "Deleted; root is above everything",
          "Refused; no one bypasses a compliance lock before its period ends",
          "Deleted immediately after support approval",
          "Replaced with an empty version",
        ],
        answer: 1,
        explanationAr: "قفل الامتثال مطلق حتى انتهاء المدة، وكلفته قرار مسبق.",
        explanationEn:
          "A compliance lock is absolute until expiry, and its cost is a prior decision.",
      },
      {
        questionAr:
          "مهاجم بمفتاح تطبيق مسرب يحاول حذف نسخ مقفلة حوكمة، ودور التطبيق بلا صلاحية تجاوز. النتيجة؟",
        questionEn:
          "An attacker with a leaked app key tries deleting governance-locked backups; the app role has no bypass permission. Result?",
        optionsAr: [
          "تنجح لأن المفتاح صالح",
          "تنجح جزئيًا للنسخ القديمة",
          "تُرفض؛ التجاوز يحتاج صلاحية خاصة غير ممنوحة للتطبيق",
          "تُحذف الحاوية كلها",
        ],
        optionsEn: [
          "Succeeds because the key is valid",
          "Partially succeeds for old versions",
          "Refused; bypass needs a special permission not granted to the app",
          "The whole bucket is deleted",
        ],
        answer: 2,
        explanationAr: "فصل صلاحية التجاوز عن أدوار التطبيقات جوهر الحماية.",
        explanationEn:
          "Separating bypass permission from application roles is the core protection.",
      },
      {
        questionAr: "ما الذي لا يحمي منه MFA Delete؟",
        questionEn: "What does MFA Delete not protect against?",
        optionsAr: [
          "مفتاح مسرب بلا جهاز MFA يحذف إصدارًا",
          "إيقاف الإصدارات بلا رمز",
          "حذف إصدار بلا رمز",
          "جلسة جذر مفتوحة أو رمز MFA مسروق",
        ],
        optionsEn: [
          "A leaked key without the MFA device deleting a version",
          "Suspending versioning without a code",
          "Deleting a version without a code",
          "An open root session or a stolen MFA code",
        ],
        answer: 3,
        explanationAr: "حارس ضد مفتاح وحده، لا ضد جذر أو رمز مسروق.",
        explanationEn:
          "A guard against a key alone, not against root or a stolen code.",
      },
      {
        questionAr: "لماذا مدة قفل أطول من زمن اكتشاف الفدية لا أطول ما يمكن؟",
        questionEn:
          "Why a lock period longer than ransomware detection time, not as long as possible?",
        optionsAr: [
          "توازن حماية وكلفة؛ قفل مفرط يعني فاتورة وبيانات عالقة بلا حاجة",
          "المدة الطويلة تضعف التشفير",
          "المزوّد يرفض المدد الطويلة دائمًا",
          "لا فرق إطلاقًا",
        ],
        optionsEn: [
          "Balance of protection and cost; excessive locking means bills and stuck data without need",
          "Long periods weaken encryption",
          "Providers always refuse long periods",
          "No difference at all",
        ],
        answer: 0,
        explanationAr: "المدة قرار حماية وكلفة وقانون معًا.",
        explanationEn:
          "The period is a protection, cost, and legal decision together.",
      },
    ],
  },
  {
    slug: "cloud-azure-gcp-cli-security-labs",
    titleAr:
      "مختبرا Azure وGoogle Cloud حرفيًا (Azure & GCP CLI Labs): أوامر حقيقية بمخرجات حقيقية",
    titleEn:
      "Azure and Google Cloud labs literally: real commands with real output",
    summaryAr:
      "المفاهيم تنتقل والأسماء تتغير، لكن المهارة تُبنى بأوامر حرفية. في هذا الدرس نشغّل Azure CLI (az) وGoogle Cloud CLI (gcloud) سطرًا سطرًا في اشتراك ومشروع مختبر مصرحين تملكهما: فحص تعيينات الأدوار (Role Assignments)، حظر التخزين العام، قراءة سياسة IAM في GCP، والتحقق من إعدادات حاوية. كل مختبر ينتهي بحذف مجموعة الموارد أو المشروع والتحقق، مع تحذيرات كلفة قبل أي إنشاء.",
    summaryEn:
      "Concepts transfer and names change, but skill is built with literal commands. In this lesson we run Azure CLI (az) and Google Cloud CLI (gcloud) line by line in an authorized subscription and project you own: inspecting role assignments, blocking public storage, reading a GCP IAM policy, and verifying bucket settings. Every lab ends by deleting the resource group or project and verifying, with cost warnings before any creation.",
    duration: "75 دقيقة",
    source: "https://learn.microsoft.com/en-us/cli/azure/",
    prerequisitesAr: [
      "أكملت دروس الهوية والشبكة وحماية البيانات؛ المفاهيم نفسها هنا بأسماء Azure وGCP.",
      "مختبر مصرح فقط: اشتراك Azure تجريبي ومشروع GCP تجريبي تملكهما، بلا بيانات حقيقية.",
      "تنبيهات ميزانية مفعّلة في المنصتين قبل الإنشاء؛ أغلب أوامر الفحص مجانية، والتخزين الصغير شبه مجاني إن حُذف في اليوم نفسه.",
    ],
    prerequisitesEn: [
      "You finished identity, network, and data-protection lessons; the same concepts appear here with Azure and GCP names.",
      "Authorized lab only: a trial Azure subscription and trial GCP project you own, no real data.",
      "Budget alerts enabled on both platforms before creating anything; most inspection commands are free, and tiny storage is near-free if deleted the same day.",
    ],
    objectivesAr: [
      "ترجمة مفاهيم IAM إلى Azure RBAC وGCP IAM دون خلط النطاقات (Scopes).",
      "فحص تعيينات أدوار Azure حرفيًا واكتشاف تعيين واسع على نطاق اشتراك.",
      "إنشاء حساب تخزين Azure بحظر وصول عام والتحقق من إعداده بمخرجات حرفية.",
      "قراءة سياسة IAM مشروع GCP واكتشاف منح عام خطير وإزالته.",
      "حذف مجموعة موارد Azure ومشروع GCP والتحقق من الإغلاق والكلفة.",
    ],
    objectivesEn: [
      "Translate IAM concepts into Azure RBAC and GCP IAM without confusing scopes.",
      "Inspect Azure role assignments literally and spot an over-broad subscription-scope assignment.",
      "Create an Azure storage account with public access blocked and verify its setting with literal output.",
      "Read a GCP project IAM policy, spot a dangerous public grant, and remove it.",
      "Delete the Azure resource group and GCP project and verify closure and cost.",
    ],
    explanationAr: [
      "في Azure، الهوية من Microsoft Entra ID، والصلاحية تعيين دور (Role Assignment) يربط هوية بدور على نطاق (Scope): مجموعة إدارة، اشتراك، مجموعة موارد، أو مورد واحد. كلما صعد النطاق اتسع الخطر؛ دور مالك (Owner) على اشتراك كامل غيره على مجموعة موارد مختبر. في GCP، السياسة (IAM Policy) على مشروع أو مجلد أو منظمة تربط أعضاء بأدوار، والوراثة تنزل من الأعلى للأسفل.",
      "الخطأ الأشهر عبر السحابات واحد: منح واسع على نطاق واسع لهوية واسعة، كتعيين مساهم (Contributor) على اشتراك كامل لفريق، أو منح allUsers دور قارئ على مشروع GCP. الفحص الحرفي بالأوامر يكشف ما تخفيه وحدة تحكم مزدحمة، ويُؤتمت في مراجعات دورية.",
      "التخزين العام ثاني أشهر باب: حساب تخزين Azure بوصول عام للحاويات، أو حاوية GCP بوصول موحد معطّل ومنح عام. الدفاع إعداد صريح عند الإنشاء وفحص حرفي بعده، لا افتراض أن الافتراضي آمن؛ الافتراضيات تتغير بين المنصات والسنوات.",
      "انضباط المختبر نفسه في المنصتين: مجموعة موارد أو مشروع مخصص للمختبر، وسوم (Tags/Labels) باسم ومالك وتاريخ حذف، تنبيه ميزانية، وحذف كامل في النهاية مع تحقق. من يتعلم الحذف مع الإنشاء لا تصدمه فاتورة آخر الشهر.",
    ],
    explanationEn: [
      "In Azure, identity comes from Microsoft Entra ID, and permission is a role assignment binding an identity to a role at a scope: management group, subscription, resource group, or single resource. The higher the scope, the wider the risk; Owner on a whole subscription differs from Owner on a lab resource group. In GCP, an IAM policy on a project, folder, or organization binds members to roles, and inheritance flows downward.",
      "The most common cross-cloud mistake is one: a broad grant at a broad scope to a broad identity, like Contributor on a whole subscription for a team, or granting allUsers a viewer role on a GCP project. Literal command inspection reveals what a crowded console hides, and automates into periodic reviews.",
      "Public storage is the second most famous door: an Azure storage account allowing public container access, or a GCP bucket with uniform access disabled and a public grant. The defense is an explicit setting at creation and literal verification after, never assuming defaults are safe; defaults change across platforms and years.",
      "The same lab discipline on both platforms: a dedicated resource group or project, tags/labels with name, owner, and delete date, a budget alert, and full deletion at the end with verification. Whoever learns deletion alongside creation is never shocked by the month-end bill.",
    ],
    sections: [
      {
        title: {
          ar: "Azure أولًا: من أنت وما نطاقك؟",
          en: "Azure first: who are you and what is your scope?",
        },
        paragraphs: {
          ar: [
            "قبل أي إنشاء، اعرف هويتك واشتراكك الحاليين حرفيًا: az account show يعرض الاشتراك النشط والمستخدم. كثير من حوادث المختبرات سببها العمل في اشتراك إنتاج ظنًا أنه تجريبي؛ هذا الأمر سطر واحد يمنع كارثة.",
            "ثم أنشئ مجموعة موارد مختبر موسومة بتاريخ حذف. مجموعة الموارد (Resource Group) حاوية إدارية: حذفها يحذف كل ما فيها، وهي وحدة الحذف والكلفة في مختبرنا.",
          ],
          en: [
            "Before creating anything, know your identity and current subscription literally: az account show displays the active subscription and user. Many lab incidents come from working in a production subscription thinking it is a trial; this one line prevents disaster.",
            "Then create a tagged lab resource group with a delete date. A resource group is a management container: deleting it deletes everything inside, and it is our lab's unit of deletion and cost.",
          ],
        },
        code: {
          language: "bash",
          snippet: `az account show --query '{name:name, id:id, user:user.name}' --output table
az group create --name sanad-lab-rg --location westeurope \\
  --tags owner=sanad-lab delete-after=2026-12-30 purpose=cloud-security-lab \\
  --query '{name:name, location:location, state:properties.provisioningState}'`,
          explanation: {
            ar: "تحقق من الاشتراك قبل العمل، ومجموعة موارد موسومة بمالك وتاريخ حذف منذ الإنشاء.",
            en: "Verify the subscription before working, and a resource group tagged with owner and delete date from creation.",
          },
          expectedOutput: `Name              Id                                    User
----------------  ------------------------------------  ---------------------
Sanad Lab Trial   00000000-1111-2222-3333-444444444444  lab@sanad.example

{
  "location": "westeurope",
  "name": "sanad-lab-rg",
  "state": "Succeeded"
}`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير كلفة: المنطقة والخدمة يحددان الفاتورة",
            en: "Cost warning: region and service decide the bill",
          },
          body: {
            ar: "مجموعة موارد فارغة مجانية، لكن ما داخلها قد لا يكون. اختر أرخص منطقة قريبة، وخدمات صغيرة، واحذف المجموعة كاملة في نهاية اليوم نفسه.",
            en: "An empty resource group is free, but its contents may not be. Choose the cheapest nearby region and small services, and delete the whole group at the end of the same day.",
          },
        },
      },
      {
        title: {
          ar: "فحص تعيينات أدوار Azure: ابحث عن الواسع على الواسع",
          en: "Inspecting Azure role assignments: hunt broad-on-broad",
        },
        paragraphs: {
          ar: [
            "الأمر أدناه يسرد تعيينات الأدوار على مجموعة موارد المختبر: من (Principal)، وبأي دور، وعلى أي نطاق. اقرأ المخرجات سطرًا سطرًا وابحث عن أسماء أدوار خطيرة (Owner وContributor وUser Access Administrator) وعن نطاقات أوسع من حاجتها.",
            "وسّع الفحص للاشتراك كاملًا بلا --resource-group عند مراجعة حقيقية، وصدّر النتيجة لملف مراجعة دورية. تعيين واسع منسي من مشروع قديم هو الباب الذي يدخل منه المهاجم بمفتاح مسرب واحد.",
          ],
          en: [
            "The command below lists role assignments on the lab resource group: who (principal), with which role, at which scope. Read the output line by line and hunt for dangerous role names (Owner, Contributor, User Access Administrator) and scopes wider than needed.",
            "Widen the inspection to the whole subscription by dropping --resource-group in a real review, and export results to a periodic review file. A forgotten broad assignment from an old project is the door an attacker enters with one leaked key.",
          ],
        },
        code: {
          language: "bash",
          snippet: `az role assignment list --resource-group sanad-lab-rg \\
  --query '[].{principal:principalName, role:roleDefinitionName, scope:scope}' \\
  --output table`,
          explanation: {
            ar: "تعيينات أدوار المختبر حرفيًا: هوية ودور ونطاق؛ أي Owner واسع النطاق علامة حمراء.",
            en: "Lab role assignments literally: identity, role, and scope; any broad-scope Owner is a red flag.",
          },
          expectedOutput: `Principal            Role    Scope
-------------------  ------  ---------------------------------------------------------------
lab@sanad.example    Owner   /subscriptions/00000000-.../resourceGroups/sanad-lab-rg`,
        },
      },
      {
        title: {
          ar: "تخزين Azure بلا وصول عام: إعداد صريح وفحص حرفي",
          en: "Azure storage with no public access: explicit setting, literal check",
        },
        paragraphs: {
          ar: [
            "أنشئ حساب تخزين صغيرًا مع --allow-blob-public-access false صراحة، ولا تعتمد على افتراضي. ثم افحص الإعداد بأمر show واقرأ allowBlobPublicAccess في المخرجات: false هي الإجابة الوحيدة المقبولة لبيانات غير عامة.",
            "لاحظ أن حظر الوصول العام لا يعني تشفيرًا ولا نسخًا احتياطيًا؛ طبقات منفصلة تُفحص كلٌّ بأمرها. عادة الفحص الحرفي بعد كل إنشاء هي ما يحوّل نية حسنة إلى ضابط مثبت.",
          ],
          en: [
            "Create a small storage account with --allow-blob-public-access false explicitly, never relying on a default. Then inspect the setting with show and read allowBlobPublicAccess in the output: false is the only acceptable answer for non-public data.",
            "Note blocking public access is neither encryption nor backup; separate layers each checked with its own command. The habit of literal verification after every creation is what turns good intention into a proven control.",
          ],
        },
        code: {
          language: "bash",
          snippet: `az storage account create --name sanadlabstorage1111 \\
  --resource-group sanad-lab-rg --location westeurope \\
  --sku Standard_LRS --allow-blob-public-access false \\
  --min-tls-version TLS1_2 \\
  --query '{name:name, publicAccess:allowBlobPublicAccess, tls:minimumTlsVersion}'
az storage account show --name sanadlabstorage1111 \\
  --resource-group sanad-lab-rg \\
  --query '{name:name, publicAccess:allowBlobPublicAccess, httpsOnly:enableHttpsTrafficOnly}'`,
          explanation: {
            ar: "إنشاء بحظر عام صريح وTLS حديث، ثم فحص حرفي مستقل يثبت الإعداد.",
            en: "Creation with explicit public block and modern TLS, then an independent literal check proving the setting.",
          },
          expectedOutput: `{
  "name": "sanadlabstorage1111",
  "publicAccess": false,
  "tls": "TLS1_2"
}
{
  "httpsOnly": true,
  "name": "sanadlabstorage1111",
  "publicAccess": false
}`,
        },
      },
      {
        title: {
          ar: "GCP: سياسة IAM المشروع وقراءة المنح الخطير",
          en: "GCP: project IAM policy and reading a dangerous grant",
        },
        paragraphs: {
          ar: [
            "في GCP، ابدأ كما في Azure: اعرف مشروعك النشط حرفيًا قبل أي عمل. ثم اقرأ سياسة IAM المشروع: روابط (Bindings) تربط أدوارًا بأعضاء. ابحث عن allUsers أو allAuthenticatedUsers؛ وجودهما على مشروع يعني بيانات أو صلاحيات للعالم أو لكل حامل حساب Google.",
            "المخرجات أدناه تعرض سياسة نظيفة لمختبر: مالك واحد هو أنت. في تمرينك، أضف منحًا عامًا مؤقتًا على مشروع مختبر فارغ، اكتشفه بالأمر نفسه، ثم أزله وتحقق؛ تعلّم شكل الخطر في بيئة آمنة قبل رؤيته في إنتاج.",
          ],
          en: [
            "In GCP, start as in Azure: know your active project literally before any work. Then read the project IAM policy: bindings link roles to members. Hunt for allUsers or allAuthenticatedUsers; their presence on a project means data or permission for the world or every Google account holder.",
            "The output below shows a clean lab policy: one owner, you. In your exercise, add a temporary public grant on an empty lab project, detect it with the same command, then remove it and verify; learn the shape of danger in a safe place before seeing it in production.",
          ],
        },
        code: {
          language: "bash",
          snippet: `gcloud config get-value project
gcloud projects get-iam-policy sanad-lab-project-1111 \\
  --format='table(bindings.role, bindings.members)'`,
          explanation: {
            ar: "مشروع نشط مؤكد ثم سياسة IAM حرفية؛ أي allUsers علامة خطر فورية.",
            en: "Confirmed active project, then literal IAM policy; any allUsers is an instant danger sign.",
          },
          expectedOutput: `sanad-lab-project-1111
ROLE            MEMBERS
roles/owner     user:lab@sanad.example`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "allAuthenticatedUsers ليس «داخليًا»",
            en: "allAuthenticatedUsers is not 'internal'",
          },
          body: {
            ar: "يعني أي شخص في العالم يملك حساب Google، لا موظفي شركتك. المنح الداخلي الحقيقي مجموعة (Group) أو نطاق منظمتك فقط.",
            en: "It means anyone on Earth with a Google account, not your company's staff. Real internal grants use a group or your organization domain only.",
          },
        },
      },
      {
        title: {
          ar: "حاوية GCP بوصول موحد وحذف المختبرين والتحقق",
          en: "A GCP bucket with uniform access, deleting both labs, and verifying",
        },
        paragraphs: {
          ar: [
            "أنشئ حاوية GCP بوصول موحد على مستوى الحاوية (Uniform Bucket-Level Access) وحظر وصول عام (Public Access Prevention) صريحين، ثم افحصها حرفيًا. الوصول الموحد يلغي صلاحيات كل كائن على حدة القديمة، فيصبح فحص السياسة مكانًا واحدًا لا آلاف الكائنات.",
            "أنهِ المختبرين: احذف مجموعة موارد Azure كاملة، واحذف حاوية GCP ثم المشروع إن كان للمختبر وحده، وتحقق بقوائم فارغة. حذف مشروع GCP يدخل فترة سماح قبل الإزالة النهائية؛ وثّق موعد الإغلاق وراجع فاتورة اليوم التالي.",
          ],
          en: [
            "Create a GCP bucket with uniform bucket-level access and public access prevention explicitly, then inspect it literally. Uniform access abolishes legacy per-object permissions, making policy review one place instead of thousands of objects.",
            "End both labs: delete the whole Azure resource group, delete the GCP bucket then the project if it was lab-only, and verify with empty lists. GCP project deletion enters a grace period before final removal; document the closure date and review the next day's bill.",
          ],
        },
        code: {
          language: "bash",
          snippet: `gcloud storage buckets create gs://sanad-lab-bucket-1111 \\
  --project=sanad-lab-project-1111 --location=EU \\
  --uniform-bucket-level-access --public-access-prevention
gcloud storage buckets describe gs://sanad-lab-bucket-1111 \\
  --format='yaml(name,iamConfiguration)'
# إنهاء المختبرين والتحقق
az group delete --name sanad-lab-rg --yes --no-wait
gcloud storage buckets delete gs://sanad-lab-bucket-1111
az group list --query "[?name=='sanad-lab-rg'].name"
gcloud storage buckets list --project=sanad-lab-project-1111`,
          explanation: {
            ar: "حاوية محصنة بإعدادين صريحين وفحص حرفي، ثم حذف المختبرين وتحقق بقوائم فارغة.",
            en: "A bucket hardened with two explicit settings and literal inspection, then both labs deleted and verified with empty lists.",
          },
          expectedOutput: `Creating gs://sanad-lab-bucket-1111/...
name: sanad-lab-bucket-1111
iamConfiguration:
  publicAccessPrevention: enforced
  uniformBucketLevelAccess:
    enabled: true
[]
Listed 0 items.`,
        },
        table: {
          title: {
            ar: "ترجمة المفاهيم بين AWS وAzure وGCP",
            en: "Translating concepts across AWS, Azure, and GCP",
          },
          headers: {
            ar: ["المفهوم", "AWS", "Azure", "GCP"],
            en: ["Concept", "AWS", "Azure", "GCP"],
          },
          rows: [
            {
              cellsAr: [
                "حاوية إدارية للحذف والكلفة",
                "حساب",
                "مجموعة موارد",
                "مشروع",
              ],
              cellsEn: [
                "Management container for deletion and cost",
                "Account",
                "Resource group",
                "Project",
              ],
            },
            {
              cellsAr: [
                "منح صلاحية",
                "سياسة هوية/دور",
                "تعيين دور على نطاق",
                "رابطة IAM: دور وأعضاء",
              ],
              cellsEn: [
                "Granting permission",
                "Identity policy/role",
                "Role assignment at a scope",
                "IAM binding: role and members",
              ],
            },
            {
              cellsAr: [
                "سقف صلاحية",
                "حد صلاحيات وSCP",
                "Azure Policy وRBAC ضيق",
                "سياسات منظمة وقيود",
              ],
              cellsEn: [
                "Permission ceiling",
                "Permission boundary and SCP",
                "Azure Policy and narrow RBAC",
                "Organization policies and constraints",
              ],
            },
            {
              cellsAr: [
                "حظر تخزين عام",
                "Block Public Access",
                "allowBlobPublicAccess=false",
                "Public Access Prevention",
              ],
              cellsEn: [
                "Blocking public storage",
                "Block Public Access",
                "allowBlobPublicAccess=false",
                "Public Access Prevention",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: العمل في اشتراك أو مشروع غير مؤكد",
          en: "Mistake: working in an unconfirmed subscription or project",
        },
        body: {
          ar: "أول أمر في أي جلسة إظهار السياق النشط؛ مختبر في إنتاج كارثة لا تمرين.",
          en: "The first command of any session shows active context; a lab in production is a disaster, not an exercise.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: دور واسع على نطاق واسع بحجة السرعة",
          en: "Mistake: broad role at broad scope for speed",
        },
        body: {
          ar: "Owner على اشتراك أو allUsers على مشروع يحوّل أي تسريب لاختراق كامل؛ ضيّق الدور والنطاق معًا.",
          en: "Owner on a subscription or allUsers on a project turns any leak into full compromise; narrow role and scope together.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إنشاء بلا وسوم حذف وميزانية",
          en: "Mistake: creating without delete tags and budget",
        },
        body: {
          ar: "موارد بلا مالك وتاريخ حذف تُنسى وتُفوتر؛ الوسم والتنبيه عند الإنشاء لا عند الفاتورة.",
          en: "Resources without owner and delete date get forgotten and billed; tag and alert at creation, not at invoice time.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اكتشف المنح العام وأزله في GCP",
          en: "Exercise: detect and remove a public grant in GCP",
        },
        prompt: {
          ar: "على مشروع مختبر فارغ تملكه: أضف رابطة allUsers بدور قارئ، اكتشفها بأمر قراءة السياسة، أزلها، وتحقق من اختفائها. وثّق المخرجات الثلاث.",
          en: "On an empty lab project you own: add an allUsers viewer binding, detect it with the policy-read command, remove it, and verify it is gone. Document all three outputs.",
        },
        requirements: {
          ar: ["مشروع مختبر فارغ فقط.", "تحقق حرفي بعد الإزالة."],
          en: [
            "Empty lab project only.",
            "Literal verification after removal.",
          ],
        },
        hint: {
          ar: "add-iam-policy-binding للإضافة وremove-iam-policy-binding للإزالة، والعضو allUsers.",
          en: "add-iam-policy-binding to add and remove-iam-policy-binding to remove, member allUsers.",
        },
        solution: {
          language: "bash",
          code: `gcloud projects add-iam-policy-binding sanad-lab-project-1111 \\
  --member=allUsers --role=roles/viewer
gcloud projects get-iam-policy sanad-lab-project-1111 \\
  --format='table(bindings.role, bindings.members)'
# تظهر roles/viewer مع allUsers: الخطر مكتشف
gcloud projects remove-iam-policy-binding sanad-lab-project-1111 \\
  --member=allUsers --role=roles/viewer
gcloud projects get-iam-policy sanad-lab-project-1111 \\
  --format='table(bindings.role, bindings.members)'
# متوقع: مالكك فقط، لا allUsers`,
          explanation: {
            ar: "إضافة واكتشاف وإزالة وتحقق: دورة كاملة لشكل خطر شائع في بيئة آمنة.",
            en: "Add, detect, remove, verify: a full cycle of a common danger shape in a safe place.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة تعيينات Azure وتصنيفها",
          en: "Exercise: review and classify Azure assignments",
        },
        prompt: {
          ar: "اسرد تعيينات أدوار اشتراك مختبرك، وصنّف كل تعيين: مقبول، واسع الدور، واسع النطاق، أو مجهول المالك. اقترح تضييقًا لكل غير مقبول دون تنفيذ على إنتاج.",
          en: "List your lab subscription's role assignments and classify each: acceptable, over-broad role, over-broad scope, or unknown owner. Propose narrowing for each unacceptable one without executing on production.",
        },
        requirements: {
          ar: ["تصنيف مكتوب لكل تعيين.", "اقتراح تضييق دور أو نطاق محدد."],
          en: [
            "Written classification per assignment.",
            "Specific role or scope narrowing proposed.",
          ],
        },
        hint: {
          ar: "اسأل عن كل تعيين: من، وبأي دور، وعلى أي نطاق، ولماذا؟",
          en: "Ask of each assignment: who, with which role, at which scope, and why?",
        },
        solution: {
          language: "bash",
          code: `az role assignment list --all \\
  --query '[].{principal:principalName, role:roleDefinitionName, scope:scope}' \\
  --output table > azure-review.txt
cat azure-review.txt
# صنّف كل سطر، ووثّق مالكًا وتاريخ مراجعة تالية لكل تعيين باقٍ`,
          explanation: {
            ar: "قائمة حرفية كاملة أساس تصنيف ومراجعة دورية موثقة.",
            en: "A complete literal list as the basis for classification and documented periodic review.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Azure: تعيين دور على نطاق؛ GCP: رابطة دور وأعضاء على مشروع؛ والخطر واحد: واسع على واسع.",
      "أول أمر دائمًا إظهار السياق النشط، وكل إنشاء بإعداد أمني صريح وفحص حرفي بعده.",
      "حظر التخزين العام إعداد صريح في المنصتين، لا افتراضي يُفترض.",
      "مجموعة موارد ومشروع مختبر موسومان بميزانية وتاريخ حذف، ويُحذفان ويُتحقق منهما في النهاية.",
    ],
    takeawaysEn: [
      "Azure: role assignment at a scope; GCP: role-and-members binding on a project; the danger is one: broad on broad.",
      "The first command always shows active context, and every creation carries an explicit security setting with literal verification after.",
      "Blocking public storage is an explicit setting on both platforms, never an assumed default.",
      "Lab resource group and project are tagged with budget and delete date, then deleted and verified at the end.",
    ],
    glossary: [
      {
        term: "Role Assignment",
        termAr: "تعيين الدور",
        definition: {
          ar: "ربط هوية بدور على نطاق محدد في Azure RBAC.",
          en: "Binding an identity to a role at a specific scope in Azure RBAC.",
        },
      },
      {
        term: "Scope",
        termAr: "النطاق",
        definition: {
          ar: "مستوى سريان الصلاحية: اشتراك أو مجموعة موارد أو مورد واحد.",
          en: "The level where permission applies: subscription, resource group, or single resource.",
        },
      },
      {
        term: "Uniform Bucket-Level Access",
        termAr: "الوصول الموحد على مستوى الحاوية",
        definition: {
          ar: "إعداد GCP يلغي صلاحيات الكائنات الفردية ويجعل سياسة الحاوية المرجع الوحيد.",
          en: "A GCP setting abolishing per-object permissions and making bucket policy the single reference.",
        },
      },
    ],
    code: `az account show --query '{name:name, user:user.name}' --output table
az role assignment list --resource-group sanad-lab-rg --output table
gcloud config get-value project
gcloud projects get-iam-policy sanad-lab-project-1111 \\
  --format='table(bindings.role, bindings.members)'`,
    quiz: [
      {
        questionAr:
          "تعيين Contributor على اشتراك كامل لفريق تطبيق يحتاج مجموعة موارد واحدة. التصنيف والإصلاح؟",
        questionEn:
          "Contributor on a whole subscription for an app team needing one resource group. Classification and fix?",
        optionsAr: [
          "مقبول للسرعة",
          "واسع النطاق؛ يُنقل التعيين لمجموعة الموارد ويُضيّق الدور لحاجته الفعلية",
          "يُرقّى إلى Owner",
          "يُخفى من القائمة",
        ],
        optionsEn: [
          "Acceptable for speed",
          "Over-broad scope; move the assignment to the resource group and narrow the role to actual need",
          "Upgrade to Owner",
          "Hide it from the list",
        ],
        answer: 1,
        explanationAr: "تضييق النطاق والدور معًا هو أقل امتياز عمليًا.",
        explanationEn:
          "Narrowing scope and role together is least privilege in practice.",
      },
      {
        questionAr:
          "رابطة allAuthenticatedUsers بدور قارئ على مشروع GCP. معناها؟",
        questionEn:
          "An allAuthenticatedUsers viewer binding on a GCP project. Its meaning?",
        optionsAr: [
          "موظفو الشركة فقط",
          "مسؤولو المشروع فقط",
          "أي شخص في العالم يملك حساب Google",
          "لا أحد فعليًا",
        ],
        optionsEn: [
          "Company staff only",
          "Project admins only",
          "Anyone on Earth with a Google account",
          "Effectively no one",
        ],
        answer: 2,
        explanationAr: "ليست منحًا داخليًا إطلاقًا.",
        explanationEn: "It is not an internal grant at all.",
      },
      {
        questionAr: "أول أمر في جلسة مختبر سحابي ولماذا؟",
        questionEn: "The first command in a cloud lab session, and why?",
        optionsAr: [
          "إنشاء أغلى خدمة للتجربة",
          "حذف كل شيء احتياطًا",
          "تغيير كلمة المرور",
          "إظهار السياق النشط (اشتراك/مشروع وهوية) لمنع العمل في إنتاج ظنًا أنه مختبر",
        ],
        optionsEn: [
          "Create the most expensive service to try",
          "Delete everything as a precaution",
          "Change the password",
          "Show active context (subscription/project and identity) to avoid working in production thinking it is a lab",
        ],
        answer: 3,
        explanationAr: "تأكيد السياق يمنع أخطر أخطاء المختبرات.",
        explanationEn:
          "Confirming context prevents the most dangerous lab mistakes.",
      },
      {
        questionAr:
          "حساب تخزين Azure أُنشئ دون ذكر allow-blob-public-access. الموقف الصحيح؟",
        questionEn:
          "An Azure storage account was created without mentioning allow-blob-public-access. Correct stance?",
        optionsAr: [
          "فحص حرفي فوري وضبط false صراحة؛ الافتراضيات لا تُفترض آمنة",
          "افتراض أنه محظور دائمًا",
          "تجاهله إن كان الاسم صعبًا",
          "حذف الحساب فورًا دون فحص",
        ],
        optionsEn: [
          "Immediate literal check and set false explicitly; defaults are never assumed safe",
          "Assume it is always blocked",
          "Ignore it if the name is hard to guess",
          "Delete the account immediately without checking",
        ],
        answer: 0,
        explanationAr: "إعداد صريح وفحص حرفي بعد كل إنشاء.",
        explanationEn:
          "Explicit setting and literal verification after every creation.",
      },
    ],
  },
  {
    slug: "cloud-forensics-kubectl-investigation",
    titleAr:
      "الجنائيات السحابية وتحقيق Kubernetes (Cloud Forensics & kubectl): أدلة بلا تدمير مسرح الحادث",
    titleEn:
      "Cloud forensics and Kubernetes investigation: evidence without destroying the scene",
    summaryAr:
      "عند حادث سحابي، أول خطأ قاتل هو «الإصلاح» قبل الحفظ: إعادة تشغيل تمحو الذاكرة، وحذف يمحو السجلات. الجنائيات السحابية (Cloud Forensics) منهجية حفظ ونسخ وبصمات وسلسلة حيازة (Chain of Custody) في بيئة لا تملك أقراصها. نطبق حرفيًا: استعلام سجلات تدقيق، لقطة قرص (Snapshot) محفوظة، ثم تحقيق عنقود Kubernetes بأوامر kubectl حرفية المخرجات في عنقود مختبر مصرح، وننهي بحذف موارد التحقيق والتحقق من الكلفة.",
    summaryEn:
      "In a cloud incident, the first fatal mistake is 'fixing' before preserving: a reboot erases memory, a deletion erases logs. Cloud forensics is a methodology of preservation, imaging, hashing, and chain of custody in an environment whose disks you do not own. We apply it literally: audit-log queries, a preserved disk snapshot, then Kubernetes cluster investigation with literal kubectl output in an authorized lab cluster, ending by deleting investigation resources and verifying cost.",
    duration: "80 دقيقة",
    source:
      "https://docs.aws.amazon.com/prescriptive-guidance/latest/security-incident-response-guide/welcome.html",
    prerequisitesAr: [
      "أكملت درسي سجلات التدقيق والاستجابة للحوادث السحابية ودرس حاويات Kubernetes.",
      "مختبر مصرح فقط: حساب سحابي وعنقود Kubernetes تجريبيان تملكهما (kind أو Minikube محليًا يكفي)، بلا بيانات حقيقية.",
      "لا تحقق أبدًا في حساب أو عنقود لا تملكه أو بلا نطاق مكتوب مصرح؛ الجنائيات بلا تفويض انتهاك لا مهارة.",
    ],
    prerequisitesEn: [
      "You finished audit logging, cloud incident response, and Kubernetes containers lessons.",
      "Authorized lab only: a sandbox cloud account and trial Kubernetes cluster you own (local kind or Minikube suffices), no real data.",
      "Never investigate an account or cluster you do not own or without a written authorized scope; forensics without authorization is a violation, not a skill.",
    ],
    objectivesAr: [
      "ترتيب أولويات الحفظ: سجلات وذاكرة ولقطات قبل أي إصلاح أو إعادة تشغيل.",
      "استعلام سجلات تدقيق سحابية حرفيًا لبناء خط زمني لهوية مشبوهة.",
      "أخذ لقطة قرص وحساب بصمة تحقق وتوثيق سلسلة حيازة بسيطة.",
      "تحقيق عنقود Kubernetes بـ kubectl: صلاحياتي، الحاويات الشاذة، السجلات، والأحداث.",
      "إنهاء التحقيق بحذف موارد المختبر والتحقق، مع تقرير يفصل حقائق عن استنتاجات.",
    ],
    objectivesEn: [
      "Order preservation priorities: logs, memory, and snapshots before any fix or reboot.",
      "Query cloud audit logs literally to build a timeline for a suspicious identity.",
      "Take a disk snapshot, compute a verification hash, and document a simple chain of custody.",
      "Investigate a Kubernetes cluster with kubectl: my permissions, anomalous pods, logs, and events.",
      "End the investigation by deleting lab resources and verifying, with a report separating facts from conclusions.",
    ],
    explanationAr: [
      "في الجنائيات التقليدية تصوّر المسرح قبل لمسه. في السحابة المسرح سريع الزوال: حاويات تعيش دقائق، وعناوين تتغير، وسجلات تُدوَّر. لذلك أول قراراتك حفظية: جمّد التغييرات غير الضرورية، صدّر سجلات التدقيق لحساب أمني منفصل، والتقط لقطات أقراص قبل إعادة التشغيل أو الاستبدال، ووثّق كل خطوة بوقتها ومنفذها.",
      "سجلات التدقيق (CloudTrail وأمثالها) هي شاهدك الأول: من فعل ماذا ومتى ومن أي عنوان وبأي هوية. خط زمني مبني من سجلات محفوظة في حساب لا يصله المهاجم أقوى من ذاكرة فريق مرهق. اسأل السجلات أسئلة ضيقة: هوية واحدة، نافذة زمنية، أفعال حساسة (إنشاء مفاتيح، تغيير سياسات، قراءة جماعية).",
      "اللقطة (Snapshot) نسخة قرص لحظية تُحلَّل في حساب تحقيق معزول، لا على الأصل. بصمة التجزئة (Hash) تثبت أن النسخة لم تتغير بين الأخذ والتحليل، وسلسلة الحيازة سجل من لمس الدليل ومتى ولماذا. بلا هذه الثلاثة قد يكون تحليلك صحيحًا وغير مقبول قانونيًا أو إداريًا.",
      "في Kubernetes، التحقيق يبدأ بسؤالين: ما صلاحياتي أنا (kubectl auth can-i)، وما الشاذ في العنقود (حاويات بصلاحيات مفرطة، صور غريبة، أحداث إعادة تشغيل). تجنّب kubectl exec داخل حاوية مشبوهة قبل حفظ سجلاتها ووصفها؛ الدخول يغيّر المسرح وقد ينبّه المهاجم. اقرأ من الخارج أولًا: get وdescribe وlogs وevents.",
    ],
    explanationEn: [
      "In traditional forensics you photograph the scene before touching it. In the cloud the scene is volatile: containers live minutes, addresses change, logs rotate. So your first decisions are preservational: freeze unnecessary changes, export audit logs to a separate security account, snapshot disks before reboot or replacement, and document every step with its time and actor.",
      "Audit logs (CloudTrail and equivalents) are your first witness: who did what, when, from which address, with which identity. A timeline built from logs preserved in an account the attacker cannot reach is stronger than a tired team's memory. Ask logs narrow questions: one identity, one time window, sensitive actions (key creation, policy changes, bulk reads).",
      "A snapshot is a point-in-time disk copy analyzed in an isolated investigation account, never on the original. A hash fingerprint proves the copy did not change between capture and analysis, and chain of custody records who touched evidence, when, and why. Without these three, your analysis may be correct yet legally or administratively inadmissible.",
      "In Kubernetes, investigation starts with two questions: what are my own permissions (kubectl auth can-i), and what is anomalous in the cluster (over-privileged pods, strange images, restart events). Avoid kubectl exec into a suspicious container before preserving its logs and description; entering changes the scene and may alert the attacker. Read from outside first: get, describe, logs, events.",
    ],
    sections: [
      {
        title: {
          ar: "الحفظ قبل الإصلاح: ترتيب لا يقبل المساومة",
          en: "Preserve before fixing: a non-negotiable order",
        },
        paragraphs: {
          ar: [
            "عند اشتباه حادث: 1) وثّق الوقت ومن بلّغ وماذا لوحظ. 2) صدّر سجلات التدقيق والشبكة لحساب أمني. 3) التقط لقطات أقراص الموارد المشبوهة. 4) اعزل شبكيًا دون إطفاء إن أمكن، لأن الإطفاء يمحو الذاكرة والاتصالات الحية. 5) بعد الحفظ فقط: احتوِ واستأصل واستعد.",
            "استثناء وحيد: ضرر جارٍ يفوق قيمة الدليل، كتسريب نشط ضخم؛ عندها الاحتواء أولًا مع توثيق قرارك وسببه. الجنائيات حكم مهني موثق، لا طقس جامد.",
          ],
          en: [
            "On suspected incident: 1) document time, reporter, and observations. 2) Export audit and network logs to a security account. 3) Snapshot disks of suspicious resources. 4) Isolate network-wise without powering off if possible, because power-off erases memory and live connections. 5) Only after preservation: contain, eradicate, recover.",
            "One exception: ongoing harm outweighing evidence value, like massive active exfiltration; then containment first, documenting your decision and reason. Forensics is documented professional judgment, not rigid ritual.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "لا إعادة تشغيل قبل الحفظ",
            en: "No reboot before preservation",
          },
          body: {
            ar: "إعادة التشغيل تمحو ذاكرة وعمليات واتصالات قد تكون دليلك الوحيد على آلية الهجوم. اعزل، احفظ، ثم أصلح.",
            en: "A reboot erases memory, processes, and connections that may be your only evidence of attack mechanism. Isolate, preserve, then fix.",
          },
        },
      },
      {
        title: {
          ar: "استعلام سجلات التدقيق: خط زمني لهوية مشبوهة حرفيًا",
          en: "Querying audit logs: a literal timeline for a suspicious identity",
        },
        paragraphs: {
          ar: [
            "الأمر أدناه يبحث في أحداث CloudTrail عن أفعال هوية مختبر خلال نافذة، ويعرض وقتًا وفعلًا ومصدرًا. في مختبرك، نفّذ بنفسك أفعالًا حساسة آمنة (إنشاء مفتاح ثم حذفه) ثم ابحث عنها؛ رؤية أثرك في السجل تعلّمك شكل أثر المهاجم.",
            "اقرأ المخرجات كقصة: دخول، إنشاء مفتاح، تغيير سياسة، قراءات واسعة. كل سطر حقيقة مسجلة؛ تفسيرها استنتاج تكتبه منفصلًا في تقريرك لا تخلطه بالحقائق.",
          ],
          en: [
            "The command below searches CloudTrail events for a lab identity's actions in a window, showing time, action, and source. In your lab, perform safe sensitive actions yourself (create a key, then delete it), then search for them; seeing your own trace in the log teaches you the shape of an attacker's trace.",
            "Read the output as a story: sign-in, key creation, policy change, broad reads. Each line is a recorded fact; its interpretation is a conclusion you write separately in your report, never mixed with facts.",
          ],
        },
        code: {
          language: "bash",
          snippet: `aws cloudtrail lookup-events \\
  --lookup-attributes AttributeKey=Username,AttributeValue=sanad-lab-operator \\
  --start-time 2026-12-29T00:00:00Z --end-time 2026-12-29T06:00:00Z \\
  --query 'Events[].{time:EventTime, action:EventName, source:EventSource}' \\
  --output table`,
          explanation: {
            ar: "بحث ضيق بهوية ونافذة زمنية يبني خطًا زمنيًا من حقائق مسجلة لا ذاكرة.",
            en: "A narrow search by identity and time window builds a timeline from recorded facts, not memory.",
          },
          expectedOutput: `---------------------------------------------------------------------
|                           LookupEvents                            |
+---------------------------+-------------------------+-------------------+
|           time            |         action          |      source       |
+---------------------------+-------------------------+-------------------+
|  2026-12-29T01:12:04Z     |  ConsoleLogin           |  signin.amazonaws |
|  2026-12-29T01:15:41Z     |  CreateAccessKey        |  iam.amazonaws    |
|  2026-12-29T01:17:09Z     |  AttachUserPolicy       |  iam.amazonaws    |
|  2026-12-29T01:19:52Z     |  GetObject              |  s3.amazonaws     |
+---------------------------+-------------------------+-------------------+`,
        },
      },
      {
        title: {
          ar: "لقطة وبصمة وسلسلة حيازة: دليل يصمد أمام سؤال",
          en: "Snapshot, hash, and chain of custody: evidence that withstands questioning",
        },
        paragraphs: {
          ar: [
            "التقط لقطة قرص المورد المشبوه ووسمها برقم حادث وتاريخ، وانسخها لحساب تحقيق معزول عند الحاجة. عند تصدير أي ملف دليل، احسب بصمته SHA-256 فورًا وسجّلها؛ إعادة الحساب لاحقًا بنتيجة مطابقة تثبت عدم التغيير.",
            "سلسلة الحيازة جدول بسيط: الدليل، بصمته، من أخذه، متى، أين حُفظ، من لمسه بعدها ولماذا. اكتبه أثناء العمل لا من الذاكرة بعده؛ فجوة واحدة في السلسلة تُضعف دليلًا سليمًا تقنيًا.",
          ],
          en: [
            "Snapshot the suspicious resource's disk, tag it with incident number and date, and copy it to an isolated investigation account when needed. When exporting any evidence file, compute its SHA-256 hash immediately and record it; recomputing later with a matching result proves no change.",
            "Chain of custody is a simple table: evidence, its hash, who captured it, when, where stored, who touched it afterward and why. Write it during the work, not from memory after; one gap in the chain weakens technically sound evidence.",
          ],
        },
        code: {
          language: "bash",
          snippet: `aws ec2 create-snapshot --volume-id vol-0lab1111example \\
  --description "INC-2026-001 preserved before containment" \\
  --tag-specifications 'ResourceType=snapshot,Tags=[{Key=incident,Value=INC-2026-001},{Key=delete-after,Value=2026-01-15}]' \\
  --query '{id:SnapshotId, state:State}'
sha256sum cloudtrail-export.json
cat >> chain-of-custody.txt <<'EOF'
INC-2026-001 | cloudtrail-export.json | sha256 recorded above
captured: 2026-12-29T02:00Z by lab-operator, stored: security account
accessed: 2026-12-29T03:10Z analysis copy only, original untouched
EOF
cat chain-of-custody.txt`,
          explanation: {
            ar: "لقطة موسومة برقم حادث وتاريخ حذف، وبصمة فورية، وسلسلة حيازة مكتوبة أثناء العمل.",
            en: "A snapshot tagged with incident number and delete date, an immediate hash, and chain of custody written during the work.",
          },
          expectedOutput: `{
    "id": "snap-0lab1111example",
    "state": "pending"
}
9f27c1a4b8e0d3f5a6c7b9e1d2f4a8c0b3e5d7f9a1c2b4e6d8f0a3c5b7e9d1f2a4  cloudtrail-export.json`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير كلفة: اللقطات تُفوتر حتى الحذف",
            en: "Cost warning: snapshots bill until deleted",
          },
          body: {
            ar: "لقطة قرص كبير محفوظة أشهرًا فاتورة صامتة. وسم كل لقطة بتاريخ حذف ومراجعة، واحذفها بقرار موثق بعد إغلاق الحادث والاحتفاظ القانوني.",
            en: "A large disk snapshot kept for months is a silent bill. Tag every snapshot with a delete/review date, and delete it by documented decision after incident closure and legal retention.",
          },
        },
      },
      {
        title: {
          ar: "تحقيق Kubernetes بـ kubectl: اقرأ من الخارج أولًا",
          en: "Kubernetes investigation with kubectl: read from outside first",
        },
        paragraphs: {
          ar: [
            "ابدأ بصلاحياتك أنت: kubectl auth can-i يخبرك ما تستطيع فعله قبل أن تخطئ في عنقود حساس. ثم سرد الحاويات في كل النطاقات (Namespaces) وابحث عن أسماء وصور لا تعرفها وإعادات تشغيل كثيرة، وافحص أحداث النطاق المشبوه وسجلات الحاوية دون دخولها.",
            "الأوامر أدناه حرفية على عنقود مختبر محلي؛ مخرجاتها شكل ما ستراه. حاوية باسم غريب وصورة من سجل مجهول وإعادات تشغيل متكررة قصة تستحق حفظ وصفها وسجلاتها قبل حذفها.",
          ],
          en: [
            "Start with your own permissions: kubectl auth can-i tells you what you can do before you err in a sensitive cluster. Then list pods across all namespaces and hunt for names and images you do not recognize and many restarts, and inspect the suspicious namespace's events and the pod's logs without entering it.",
            "The commands below are literal on a local lab cluster; their output is the shape you will see. A pod with a strange name, an image from an unknown registry, and repeated restarts is a story worth preserving its description and logs before deleting it.",
          ],
        },
        code: {
          language: "bash",
          snippet: `kubectl auth can-i get pods --all-namespaces
kubectl auth can-i delete pods --all-namespaces
kubectl get pods --all-namespaces \\
  -o custom-columns='NS:.metadata.namespace,NAME:.metadata.name,IMAGE:.spec.containers[0].image,RESTARTS:.status.containerStatuses[0].restartCount'
kubectl get events -n sanad-lab --sort-by=.lastTimestamp | tail -5
kubectl logs -n sanad-lab suspicious-pod --tail=20 > pod-logs-preserved.txt
sha256sum pod-logs-preserved.txt`,
          explanation: {
            ar: "صلاحياتي أولًا، ثم شذوذ العنقود، ثم حفظ سجلات وبصمتها دون دخول الحاوية المشبوهة.",
            en: "My permissions first, then cluster anomalies, then preserving logs and their hash without entering the suspicious pod.",
          },
          expectedOutput: `yes
no
NS          NAME             IMAGE                              RESTARTS
kube-system coredns-7db6d8   registry.k8s.io/coredns:v1.11.1    0
sanad-lab   web-6f9c4        sanad/web:1.4.0                    1
sanad-lab   suspicious-pod   unknown-registry.example/x:latest  14
LAST SEEN   TYPE      REASON     OBJECT              MESSAGE
2m          Warning   BackOff    pod/suspicious-pod  Back-off restarting failed container`,
        },
      },
      {
        title: {
          ar: "حاويات مفرطة الصلاحية وتقرير وحذف موارد التحقيق",
          en: "Over-privileged pods, reporting, and deleting investigation resources",
        },
        paragraphs: {
          ar: [
            "افحص الحاويات ذات الصلاحيات المفرطة (Privileged) أو مشاركة شبكة المضيف؛ هي جسور هروب من الحاوية للمضيف. أمر الاستعلام أدناه يسردها حرفيًا في مختبرك، وفي إنتاج حقيقي وجودها غير المبرر حادث بحد ذاته يستحق حفظًا وتحقيقًا.",
            "اختم بتقرير يفصل: حقائق مسجلة بمصادرها وبصماتها، استنتاجات بدرجة ثقة، قرارات احتواء وسببها، وفجوات أدلة صريحة. ثم احذف موارد مختبر التحقيق (نطاق Kubernetes ولقطات وملفات مؤقتة بعد أرشفة الأدلة) وتحقق بقوائم فارغة ومراجعة كلفة.",
          ],
          en: [
            "Inspect privileged pods or those sharing the host network; they are escape bridges from container to host. The query below lists them literally in your lab, and in real production their unjustified presence is itself an incident deserving preservation and investigation.",
            "Close with a report separating: recorded facts with sources and hashes, conclusions with confidence levels, containment decisions and reasons, and explicit evidence gaps. Then delete investigation lab resources (Kubernetes namespace, snapshots, and temporary files after archiving evidence) and verify with empty lists and a cost review.",
          ],
        },
        code: {
          language: "bash",
          snippet: `kubectl get pods --all-namespaces -o jsonpath='{range .items[?(@.spec.containers[0].securityContext.privileged==true)]}{.metadata.namespace}/{.metadata.name}{"\\n"}{end}'
kubectl describe pod -n sanad-lab suspicious-pod > pod-describe-preserved.txt
sha256sum pod-describe-preserved.txt pod-logs-preserved.txt
# بعد أرشفة الأدلة وبصماتها فقط: حذف مختبر التحقيق والتحقق
kubectl delete namespace sanad-lab
kubectl get pods -n sanad-lab
aws ec2 delete-snapshot --snapshot-id snap-0lab1111example`,
          explanation: {
            ar: "كشف حاويات مفرطة الصلاحية، حفظ وصف وبصمات، ثم حذف منظم بعد الأرشفة وتحقق.",
            en: "Detecting over-privileged pods, preserving description and hashes, then orderly deletion after archiving and verification.",
          },
          expectedOutput: `sanad-lab/suspicious-pod
namespace "sanad-lab" deleted
No resources found in sanad-lab namespace.`,
        },
        table: {
          title: {
            ar: "مصادر أدلة سحابية: ماذا تحفظ وأين؟",
            en: "Cloud evidence sources: what to preserve and where?",
          },
          headers: {
            ar: ["المصدر", "يجيب عن", "يُحفظ في", "خطر فقدانه"],
            en: ["Source", "Answers", "Preserved in", "Loss risk"],
          },
          rows: [
            {
              cellsAr: [
                "سجلات تدقيق API",
                "من فعل ماذا ومتى",
                "حساب أمني منفصل",
                "تدوير أو حذف مهاجم بصلاحية",
              ],
              cellsEn: [
                "API audit logs",
                "Who did what and when",
                "Separate security account",
                "Rotation or attacker deletion with permission",
              ],
            },
            {
              cellsAr: [
                "لقطة قرص",
                "ملفات وبرمجيات خبيثة وآثار",
                "حساب تحقيق معزول",
                "حذف مورد أو استبداله",
              ],
              cellsEn: [
                "Disk snapshot",
                "Files, malware, artifacts",
                "Isolated investigation account",
                "Resource deletion or replacement",
              ],
            },
            {
              cellsAr: [
                "سجلات ووصف حاوية",
                "سلوك عبء عمل مشبوه",
                "ملف مبصوم خارج العنقود",
                "موت الحاوية خلال دقائق",
              ],
              cellsEn: [
                "Pod logs and description",
                "Suspicious workload behavior",
                "Hashed file outside the cluster",
                "Pod death within minutes",
              ],
            },
            {
              cellsAr: [
                "سجلات شبكة وتدفق",
                "اتصالات وتسريب محتمل",
                "حساب أمني منفصل",
                "انتهاء احتفاظ قصير",
              ],
              cellsEn: [
                "Network/flow logs",
                "Connections and possible exfiltration",
                "Separate security account",
                "Short retention expiry",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: إصلاح أو إعادة تشغيل قبل الحفظ",
          en: "Mistake: fixing or rebooting before preservation",
        },
        body: {
          ar: "يمحو ذاكرة واتصالات وأدلة لا تُستعاد؛ اعزل واحفظ ثم أصلح، إلا ضررًا جاريًا موثق القرار.",
          en: "It erases memory, connections, and unrecoverable evidence; isolate and preserve, then fix, except documented ongoing harm.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: kubectl exec في حاوية مشبوهة أولًا",
          en: "Mistake: kubectl exec into a suspicious pod first",
        },
        body: {
          ar: "الدخول يغيّر المسرح وقد ينبّه المهاجم؛ اقرأ get وdescribe وlogs وevents من الخارج واحفظها مبصومة أولًا.",
          en: "Entering changes the scene and may alert the attacker; read get, describe, logs, and events from outside and preserve them hashed first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط حقائق باستنتاجات في التقرير",
          en: "Mistake: mixing facts with conclusions in the report",
        },
        body: {
          ar: "سطر سجل حقيقة، وتفسيره استنتاج بدرجة ثقة؛ خلطهما يُضعف التقرير أمام إدارة أو جهة قانونية.",
          en: "A log line is a fact; its interpretation is a conclusion with confidence; mixing them weakens the report before management or legal bodies.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط زمني من أثرك أنت",
          en: "Exercise: a timeline from your own trace",
        },
        prompt: {
          ar: "في حساب مختبرك: نفّذ ثلاثة أفعال آمنة موثقة الوقت (إنشاء مفتاح، قراءة كائن، حذف المفتاح)، ثم استعلم سجلات التدقيق وابنِ خطًا زمنيًا، وافصل حقائق عن استنتاجات في فقرة تقرير.",
          en: "In your lab account: perform three safe time-documented actions (create a key, read an object, delete the key), then query audit logs and build a timeline, separating facts from conclusions in a report paragraph.",
        },
        requirements: {
          ar: [
            "أفعال آمنة في مختبر مصرح فقط.",
            "خط زمني بمصادر وبصمة ملف تصدير.",
          ],
          en: [
            "Safe actions in an authorized lab only.",
            "Timeline with sources and export-file hash.",
          ],
        },
        hint: {
          ar: "سجلات التدقيق قد تتأخر دقائق؛ انتظر ثم ابحث بنافذة أوسع.",
          en: "Audit logs may lag minutes; wait, then search a wider window.",
        },
        solution: {
          language: "bash",
          code: `aws cloudtrail lookup-events \\
  --lookup-attributes AttributeKey=Username,AttributeValue=sanad-lab-operator \\
  --query 'Events[].{time:EventTime, action:EventName}' --output table \\
  > timeline.txt
sha256sum timeline.txt
cat <<'EOF'
Facts: CreateAccessKey 01:15Z, GetObject 01:19Z, DeleteAccessKey 01:22Z
(source: CloudTrail export, hash above).
Conclusion (high confidence): planned lab exercise, no policy
change or bulk read observed. Gap: network logs not reviewed.
EOF`,
          explanation: {
            ar: "خط زمني مبصوم المصدر وفقرة تفصل حقيقة عن استنتاج وفجوة.",
            en: "A timeline with hashed source and a paragraph separating fact, conclusion, and gap.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تحقيق عنقود مختبر محلي",
          en: "Exercise: investigate a local lab cluster",
        },
        prompt: {
          ar: "على عنقود kind أو Minikube تملكه: انشر حاوية عادية وحاوية مفرطة الصلاحية موسومة للمختبر، اكتشف الثانية بأمر الاستعلام، احفظ وصفها وسجلاتها مبصومة، ثم احذف النطاق وتحقق.",
          en: "On a kind or Minikube cluster you own: deploy a normal pod and a lab-tagged privileged pod, detect the second with the query command, preserve its description and logs hashed, then delete the namespace and verify.",
        },
        requirements: {
          ar: [
            "عنقود محلي أو مختبر مصرح فقط.",
            "حفظ مبصوم قبل الحذف وقائمة فارغة بعده.",
          ],
          en: [
            "Local or authorized lab cluster only.",
            "Hashed preservation before deletion and empty list after.",
          ],
        },
        hint: {
          ar: "securityContext.privileged=true في تعريف حاوية المختبر الثانية.",
          en: "securityContext.privileged=true in the second lab pod's definition.",
        },
        solution: {
          language: "bash",
          code: `kubectl get pods --all-namespaces -o jsonpath='{range .items[?(@.spec.containers[0].securityContext.privileged==true)]}{.metadata.namespace}/{.metadata.name}{"\\n"}{end}'
kubectl describe pod -n sanad-lab privileged-lab > preserved.txt
sha256sum preserved.txt
kubectl delete namespace sanad-lab
kubectl get pods -n sanad-lab
# متوقع: No resources found`,
          explanation: {
            ar: "اكتشاف وحفظ مبصوم وحذف متحقق: دورة تحقيق مصغرة كاملة.",
            en: "Detection, hashed preservation, verified deletion: a complete miniature investigation cycle.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحفظ قبل الإصلاح: سجلات ولقطات وعزل بلا إطفاء، إلا ضررًا جاريًا بقرار موثق.",
      "سجلات التدقيق المحفوظة بحساب أمني تبني خطًا زمنيًا من حقائق لا ذاكرة.",
      "لقطة وبصمة SHA-256 وسلسلة حيازة تجعل الدليل يصمد أمام سؤال إداري أو قانوني.",
      "تحقيق Kubernetes من الخارج أولًا بـ kubectl، وحذف موارد التحقيق بعد الأرشفة والتحقق من الكلفة.",
    ],
    takeawaysEn: [
      "Preserve before fixing: logs, snapshots, and isolation without power-off, except ongoing harm by documented decision.",
      "Audit logs preserved in a security account build a timeline from facts, not memory.",
      "Snapshot, SHA-256 hash, and chain of custody make evidence withstand administrative or legal questioning.",
      "Investigate Kubernetes from outside first with kubectl, and delete investigation resources after archiving and cost verification.",
    ],
    glossary: [
      {
        term: "Cloud Forensics",
        termAr: "الجنائيات السحابية",
        definition: {
          ar: "منهجية حفظ أدلة بيئة سحابية ونسخها وتحليلها ببصمات وسلسلة حيازة.",
          en: "Methodology for preserving, imaging, and analyzing cloud evidence with hashes and chain of custody.",
        },
      },
      {
        term: "Chain of Custody",
        termAr: "سلسلة الحيازة",
        definition: {
          ar: "سجل من أخذ الدليل ولمسه ومتى ولماذا وأين حُفظ، بلا فجوات.",
          en: "A gapless record of who captured and touched evidence, when, why, and where it was stored.",
        },
      },
      {
        term: "Snapshot",
        termAr: "اللقطة",
        definition: {
          ar: "نسخة قرص لحظية تُحلَّل في حساب معزول دون لمس الأصل.",
          en: "A point-in-time disk copy analyzed in an isolated account without touching the original.",
        },
      },
    ],
    code: `kubectl auth can-i get pods --all-namespaces
kubectl get pods --all-namespaces
kubectl get events -n sanad-lab --sort-by=.lastTimestamp | tail -5
kubectl logs -n sanad-lab suspicious-pod --tail=20 > pod-logs-preserved.txt
sha256sum pod-logs-preserved.txt`,
    quiz: [
      {
        questionAr: "حاوية مشبوهة تعمل الآن ولا تسريب نشط. أول إجراء؟",
        questionEn:
          "A suspicious pod is running now with no active exfiltration. First action?",
        optionsAr: [
          "حذفها فورًا",
          "دخولها بـ exec واستكشافها",
          "حفظ وصفها وسجلاتها وأحداثها مبصومة وعزلها شبكيًا قبل أي حذف أو دخول",
          "إعادة تشغيل العنقود",
        ],
        optionsEn: [
          "Delete it immediately",
          "Enter it with exec and explore",
          "Preserve its description, logs, and events hashed and isolate it network-wise before any deletion or entry",
          "Restart the cluster",
        ],
        answer: 2,
        explanationAr: "الحفظ من الخارج قبل تغيير المسرح.",
        explanationEn: "Preserve from outside before changing the scene.",
      },
      {
        questionAr: "لماذا بصمة SHA-256 لملف دليل عند أخذه؟",
        questionEn: "Why hash an evidence file with SHA-256 at capture?",
        optionsAr: [
          "لتشفيره",
          "لضغطه",
          "لتسريع التحليل",
          "لإثبات عدم تغيّره بين الأخذ والتحليل عند إعادة الحساب",
        ],
        optionsEn: [
          "To encrypt it",
          "To compress it",
          "To speed analysis",
          "To prove it did not change between capture and analysis when recomputed",
        ],
        answer: 3,
        explanationAr: "البصمة سلامة لا سرية.",
        explanationEn: "A hash is integrity, not secrecy.",
      },
      {
        questionAr: "تسريب ضخم نشط الآن من مورد مشبوه. القرار المهني؟",
        questionEn:
          "Massive active exfiltration is happening now from a suspicious resource. Professional decision?",
        optionsAr: [
          "احتواء فوري يوقف التسريب مع توثيق القرار وسببه، ثم حفظ ما تبقى من أدلة",
          "انتظار اكتمال لقطات مثالية مهما تسرب",
          "تجاهل حتى نهاية الدوام",
          "حذف كل السجلات",
        ],
        optionsEn: [
          "Immediate containment stopping exfiltration with documented decision and reason, then preserve remaining evidence",
          "Wait for perfect snapshots however much leaks",
          "Ignore until end of shift",
          "Delete all logs",
        ],
        answer: 0,
        explanationAr: "ضرر جارٍ يفوق قيمة دليل مثالي، بقرار موثق.",
        explanationEn:
          "Ongoing harm outweighs perfect evidence, by documented decision.",
      },
      {
        questionAr:
          "سطر سجل يقول CreateAccessKey في 01:15. كتابته في التقرير الصحيحة؟",
        questionEn:
          "A log line says CreateAccessKey at 01:15. Correct report writing?",
        optionsAr: [
          "«المهاجم سرق بياناتنا في 01:15» كحقيقة",
          "حقيقة: أُنشئ مفتاح في 01:15 بمصدر سجل محفوظ؛ استنتاج منفصل بدرجة ثقة عن فاعله وهدفه",
          "حذفه لأنه مخيف",
          "دمجه بلا مصدر في ملخص تنفيذي",
        ],
        optionsEn: [
          "'The attacker stole our data at 01:15' as fact",
          "Fact: a key was created at 01:15 from a preserved log source; separate conclusion with confidence about actor and purpose",
          "Delete it because it is frightening",
          "Merge it sourceless into an executive summary",
        ],
        answer: 1,
        explanationAr: "فصل حقيقة موثقة عن استنتاج مقدّر الثقة.",
        explanationEn:
          "Separate documented fact from confidence-rated conclusion.",
      },
    ],
  },
];
