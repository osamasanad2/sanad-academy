import type { CourseLesson } from "@/data/course-types";

export const iamUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "iam-identity-authentication-authorization",
    titleAr:
      "مفاهيم الهوية والمصادقة والتفويض (Identity, Authentication & Authorization): من أنت؟ وماذا يحق لك؟",
    titleEn:
      "Identity, authentication, and authorization: who are you, and what may you do?",
    summaryAr:
      "الدرس الأول في إدارة الهوية والوصول ضمن عائلة الأمن السيبراني: تفرّق بين الهوية والمصادقة والتفويض والمحاسبة، وتتبّع تسجيل دخول تجريبيًا واحدًا من الاسم حتى قرار السماح، وتفهم أين يعيش كل قرار في أي نظام.",
    summaryEn:
      "First lesson of Identity and Access Management in the cybersecurity family: distinguish identity, authentication, authorization, and accounting, trace one test sign-in from name to allow decision, and see where each decision lives in any system.",
    duration: "85 دقيقة",
    source: "https://pages.nist.gov/800-63-3/sp800-63-3.html",
    prerequisitesAr: [
      "متطلب سابق: مدخل إلى الأمن السيبراني مفيد لكن الكورس يبدأ من الصفر",
      "موضع الكورس: عائلة الأمن السيبراني بعد مدخل الأمن وقبل أمن السحابة المتقدم",
    ],
    prerequisitesEn: [
      "Prerequisite: Introduction to Cybersecurity helps but the course starts from zero",
      "placement: cybersecurity family after the foundations course",
    ],
    objectivesAr: [
      "التمييز بين الهوية والمصادقة والتفويض والمحاسبة بأمثلة",
      "تتبّع تدفق تسجيل دخول خطوة خطوة وتسمية كل مرحلة",
      "شرح دور مزوّد الهوية والتطبيق والدليل",
      "تطبيق مبدأ أقل امتياز على حساب تجريبي",
      "تشخيص فشل دخول: مصادقة أم تفويض؟",
    ],
    objectivesEn: [
      "Distinguish identity, authentication, authorization, and accounting with examples",
      "trace a sign-in flow step by step naming each stage",
      "explain the roles of identity provider, application, and directory",
      "apply least privilege to a test account",
      "diagnose a failed sign-in as authentication or authorization",
    ],
    explanationAr: [
      "الهوية (Identity) هي من أو ما يطلب الوصول: شخص أو جهاز أو خدمة، ويمثلها حساب (Account) بمعرّف فريد. المصادقة (Authentication) إثبات أن الطالب هو صاحب الهوية فعلًا، بكلمة مرور أو مفتاح أو بصمة. التفويض (Authorization) قرار ما يحق له فعله بعد إثباته: قراءة تقرير أم اعتماد دفعة؟",
      "المحاسبة (Accounting/Auditing) تسجيل من فعل ماذا ومتى، وهي ما يجعل التحقيق ممكنًا بعد حادثة. خلط المصادقة بالتفويض خطأ كلاسيكي: موظف سجّل دخوله بنجاح (مصادقة صحيحة) لكنه لا يحق له فتح رواتب الآخرين (تفويض مرفوض)، وكلا القرارين صحيح.",
      "مزوّد الهوية (Identity Provider, IdP) مثل Microsoft Entra ID أو Keycloak يتحقق من المستخدم مرة واحدة ويصدر إثباتًا تثق به التطبيقات. الدليل (Directory) مخزن الحسابات والمجموعات وسماتها. التطبيق يفرض التفويض على موارده حتى لو وثق بالمصادقة القادمة من المزوّد.",
      "مبدأ أقل امتياز (Least Privilege): كل هوية تأخذ الحد الأدنى اللازم لعملها فقط، وللمدة اللازمة فقط. كل صلاحية زائدة سطح هجوم زائد: حساب مخترق بصلاحيات قليلة ضرره محدود، وبصلاحيات مدير عام كارثة.",
    ],
    explanationEn: [
      "Identity is who or what requests access—a person, device, or service—represented by an account with a unique identifier. Authentication proves the requester really owns that identity, with a password, key, or fingerprint. Authorization decides what they may do after proving it: read a report, or approve a payment?",
      "Accounting (auditing) records who did what and when, making post-incident investigation possible. Confusing authentication with authorization is classic: an employee signed in successfully (valid authentication) but may not open other people's payroll (denied authorization), and both decisions are correct.",
      "An identity provider (IdP) such as Microsoft Entra ID or Keycloak verifies the user once and issues proof applications trust. The directory stores accounts, groups, and attributes. The application still enforces authorization on its own resources even when it trusts the provider's authentication.",
      "Least privilege: every identity gets only the minimum needed for its job, only for as long as needed. Every extra permission is extra attack surface: a compromised low-privilege account causes limited damage, a compromised global admin is a disaster.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر بلا خلفية 1: ما إدارة الهوية والوصول؟",
          en: "From zero, no background 1: what is identity and access management?",
        },
        paragraphs: {
          ar: [
            "تخيّل مبنى شركة: بطاقة الموظف تثبت من هو، والبوابة تقرر أي طابق يدخل، والسجل يكتب كل دخول. إدارة الهوية والوصول (Identity and Access Management, IAM) هي هذا النظام رقميًا: حسابات تثبت الهوية، وصلاحيات تقرر الوصول، وسجلات تدقق كل شيء.",
            "هذا الكورس يبدأ من الصفر: كل مصطلح جديد يُشرح بالعربية مع اسمه الإنجليزي عند أول ظهور، وكل بروتوكول يبدأ بسيناريو سهل صغير بتدفق حرفي قبل تفاصيله. المختبرات كلها مصرحة: حسابات تجريبية وبيئات تملكها أو لديك تصريح صريح بها فقط.",
          ],
          en: [
            "Picture an office building: an employee badge proves who you are, the gate decides which floor you may enter, and a log records every entry. Identity and Access Management (IAM) is that system digitally: accounts prove identity, permissions decide access, and logs audit everything.",
            "This course starts from zero: every new term is explained in Arabic with its English name at first use, and every protocol starts with a small easy scenario with a literal flow before its details. All labs are authorized only: test accounts and environments you own or are explicitly permitted to use.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 2: تجهيز مختبر الهوية",
          en: "From zero 2: set up your identity lab",
        },
        paragraphs: {
          ar: [
            "تحتاج متصفحًا ومحررًا مثل VS Code وطرفية (Terminal). أنشئ حسابات تجريبية بأسماء واضحة مثل sara.lab في بيئة تدريب تملكها (مستأجر تجريبي أو تطبيق محلي)، ولا تستخدم حسابات عمل حقيقية ولا كلمات مرور حقيقية في أي تمرين.",
            "سنستخدم أدوات حقيقية بأسمائها: Microsoft Entra ID وActive Directory وKeycloak كمزوّد هوية مفتوح المصدر للتدريب المحلي، وldapsearch وklist في دروس الدليل وKerberos، ومدير كلمات مرور ومفتاح أمان أو passkey على هاتفك للتجربة الشخصية الآمنة.",
          ],
          en: [
            "You need a browser, an editor such as VS Code, and a terminal. Create clearly named test accounts such as sara.lab in a training environment you own (a trial tenant or a local app), and never use real work accounts or real passwords in any exercise.",
            "We use real named tools: Microsoft Entra ID and Active Directory, Keycloak as an open-source identity provider for local practice, ldapsearch and klist in the directory and Kerberos lessons, plus a password manager and a security key or passkey on your phone for safe personal practice.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 3: أول نجاح عملي وخريطة الكورس",
          en: "From zero 3: first practical success and course map",
        },
        paragraphs: {
          ar: [
            "أول نجاح اليوم: تسجيل دخول تجريبي واحد تتبّعه بنفسك من إدخال الاسم حتى قرار السماح أو الرفض، وتسمّي كل خطوة باسمها الصحيح. الترتيب بعدها منطقي: مصادقة قوية أولًا، ثم بروتوكولات الاتحاد بين الأنظمة، ثم الحوكمة والثقة المعدومة، ومشروع تصميم ختامي لشركة كاملة.",
          ],
          en: [
            "Today's first success: one test sign-in you trace yourself from entering the name to the allow-or-deny decision, naming each step correctly. The order after that is logical: strong authentication first, then federation protocols between systems, then governance and zero trust, and a capstone design for a whole company.",
          ],
        },
      },
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — سارة تدخل بوابة الشركة التجريبية",
          en: "Start here: easy scenario — Sara enters the test company portal",
        },
        paragraphs: {
          ar: [
            "(1) تفتح سارة portal.lab.example وتكتب sara.lab فتُعرف الهوية المدّعاة فقط، لا شيء مثبت بعد.",
            "(2) يحوّلها التطبيق إلى مزوّد الهوية الذي يطلب كلمة المرور ثم رمز تطبيق المصادقة: هنا تحدث المصادقة بعاملين.",
            "(3) يتحقق المزوّد من الدليل: الحساب مفعّل وليس مقفلًا، فيصدر جلسة (Session) موقعة باسم سارة ووقت المصادقة وطريقتها.",
            "(4) تعود سارة إلى البوابة التي تقرأ الجلسة وتسأل التفويض: دورها موظفة مبيعات، فتُعرض طلباتها وتُخفى صفحة الرواتب.",
            "(5) يُسجَّل في سجل التدقيق: sara.lab دخلت بنجاح بعاملين من جهاز معروف، ورُفض وصولها إلى /payroll. ثلاث قرارات منفصلة في ثوانٍ.",
          ],
          en: [
            "(1) Sara opens portal.lab.example and types sara.lab: only a claimed identity, nothing proven yet.",
            "(2) The app redirects her to the identity provider, which asks for her password then an authenticator code: authentication with two factors happens here.",
            "(3) The provider checks the directory: account enabled, not locked, and issues a signed session naming Sara, the time, and the method.",
            "(4) Back at the portal, it reads the session and asks authorization: her role is sales employee, so her orders show and the payroll page is hidden.",
            "(5) The audit log records: sara.lab signed in with two factors from a known device, and was denied /payroll. Three separate decisions in seconds.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "GET /orders  -> 302 redirect to idp.lab.example/login\nPOST /login  user=sara.lab  password=********  otp=482913\nIdP: account enabled, MFA ok -> session issued (amr=pwd+otp)\nGET /orders  -> 200 OK (role: sales)\nGET /payroll -> 403 Forbidden (role sales lacks payroll.read)",
          explanation: {
            ar: "تدفق حرفي: تحويل للمزوّد، مصادقة بعاملين، ثم قرارا تفويض مختلفان لنفس الجلسة.",
            en: "Literal flow: redirect to the provider, two-factor authentication, then two different authorization decisions for the same session.",
          },
          expectedOutput:
            "200 OK for /orders · 403 Forbidden for /payroll · audit event written",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "أين يعيش كل قرار؟ ونماذج الثقة",
          en: "Where does each decision live? Trust models",
        },
        paragraphs: {
          ar: [
            "المصادقة مركزية عند المزوّد لتتوحد السياسات: كلمة مرور وMFA وقفل حساب في مكان واحد. التفويض يبقى عند كل تطبيق لأنه يعرف موارده: البوابة تعرف معنى payroll.read والمزوّد لا يعرفه. إخفاء زر في الواجهة ليس تفويضًا؛ يجب أن يرفض الخادم الطلب نفسه، لأن المهاجم يرسل الطلب مباشرة دون واجهة.",
            "الهويات ليست بشرًا فقط: خادم يطلب قاعدة بيانات، وخط نشر يرفع إصدارًا، وجهاز يتصل بشبكة. كلها هويات بلا كلمات مرور بشرية، وسنخصص لها درس هوية الآلات. القاعدة الجامعة: كل طلب وصول يُسأل ثلاثة أسئلة: من أنت؟ كيف أثبتّ؟ ماذا يحق لك؟ ثم يُسجَّل الجواب.",
          ],
          en: [
            "Authentication is centralized at the provider so policy is uniform: password, MFA, and lockout in one place. Authorization stays with each application because it knows its resources: the portal knows what payroll.read means, the provider does not. Hiding a button is not authorization; the server must reject the request itself, because an attacker sends requests directly without a UI.",
            "Identities are not only humans: a server querying a database, a pipeline deploying a release, a device joining a network. All are identities without human passwords, covered in the machine-identity lesson. The unifying rule: every access request answers three questions—who are you, how did you prove it, what may you do—then the answer is logged.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أي مشكلة هذه؟",
            en: "Decision table: which problem is this?",
          },
          headers: {
            ar: ["العَرَض", "التشخيص", "الإصلاح"],
            en: ["Symptom", "Diagnosis", "Fix"],
          },
          rows: [
            {
              cellsAr: [
                "كلمة مرور صحيحة لكن الدخول مرفوض والحساب مقفل",
                "مصادقة: حالة الحساب",
                "فك القفل بعد التحقق من السبب",
              ],
              cellsEn: [
                "Correct password but sign-in denied, account locked",
                "Authentication: account state",
                "Unlock after checking the cause",
              ],
            },
            {
              cellsAr: [
                "دخل بنجاح وصفحة الرواتب 403",
                "تفويض: لا صلاحية",
                "منح الدور المناسب بطلب معتمد",
              ],
              cellsEn: [
                "Signed in, payroll page returns 403",
                "Authorization: no permission",
                "Grant the right role via approved request",
              ],
            },
            {
              cellsAr: [
                "زر محذوف من الواجهة لكن الطلب المباشر ينجح",
                "تفويض ناقص في الخادم",
                "فرض الفحص في الخادم لا الواجهة",
              ],
              cellsEn: [
                "Button hidden but direct request succeeds",
                "Missing server-side authorization",
                "Enforce the check on the server, not the UI",
              ],
            },
            {
              cellsAr: [
                "لا أحد يعرف من حذف السجل أمس",
                "محاسبة غائبة",
                "سجل تدقيق مركزي محمي من التعديل",
              ],
              cellsEn: [
                "Nobody knows who deleted yesterday's record",
                "Missing accounting",
                "Central tamper-protected audit log",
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
          ar: "خطأ: إخفاء الزر = حماية",
          en: "Pitfall: hiding a button equals protection",
        },
        body: {
          ar: "الواجهة عرض فقط؛ التفويض الحقيقي رفض الخادم للطلب غير المصرح مهما جاء.",
          en: "The UI is only a view; real authorization is the server rejecting unauthorized requests however they arrive.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حساب مدير للاستخدام اليومي",
          en: "Pitfall: admin account for daily use",
        },
        body: {
          ar: "تصفح وبريد بحساب مدير يجعل أي اختراق اختراقًا كاملًا؛ حساب يومي محدود ومدير منفصل عند الحاجة.",
          en: "Browsing and mail as admin makes any compromise total; use a limited daily account and a separate admin only when needed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حساب مشترك للفريق",
          en: "Pitfall: shared team account",
        },
        body: {
          ar: "حساب واحد لخمسة أشخاص يدمر المحاسبة: لا تعرف من فعل ماذا؛ حساب لكل شخص وصلاحيات بمجموعات.",
          en: "One account for five people destroys accounting: you cannot tell who did what; one account per person, permissions via groups.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صنّف القرارات",
          en: "Exercise 1: classify the decisions",
        },
        prompt: {
          ar: "عشرة أحداث دخول في مختبرك: صنّف كلًا مصادقة أو تفويضًا أو محاسبة، واذكر الدليل.",
          en: "Ten sign-in events in your lab: classify each as authentication, authorization, or accounting, citing the evidence.",
        },
        requirements: {
          ar: [
            "جدول بثلاثة أعمدة",
            "حدثان على الأقل لكل نوع",
            "سطر دليل لكل حدث",
          ],
          en: [
            "Three-column table",
            "at least two events per type",
            "one evidence line each",
          ],
        },
        hint: {
          ar: "اسأل: هل السؤال من أنت، أم ماذا يحق لك، أم ماذا حدث؟",
          en: "Ask: is the question who are you, what may you do, or what happened?",
        },
        solution: {
          language: "text",
          code: "otp rejected -> authentication failure\nGET /admin 403 -> authorization denial\naudit: sara.lab exported report 09:14 -> accounting",
          explanation: {
            ar: "التصنيف بالسؤال الذي يجيب عنه الحدث لا بمكانه.",
            en: "Classify by the question the event answers, not where it occurred.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أقل امتياز عملي",
          en: "Exercise 2: least privilege in practice",
        },
        prompt: {
          ar: "أنشئ حسابًا تجريبيًا ثانيًا بدور قارئ فقط، وتحقق أن الكتابة مرفوضة من الخادم لا مخفية فقط.",
          en: "Create a second test account with a read-only role and verify writes are rejected by the server, not merely hidden.",
        },
        requirements: {
          ar: ["حساب تجريبي جديد", "محاولة كتابة مباشرة", "توثيق رمز الرفض"],
          en: [
            "New test account",
            "direct write attempt",
            "document the rejection code",
          ],
        },
        hint: {
          ar: "جرّب الطلب المباشر دون واجهة كما يفعل المهاجم.",
          en: "Try the direct request without the UI, as an attacker would.",
        },
        solution: {
          language: "text",
          code: "POST /orders as reader.lab -> 403 Forbidden\nGET /orders as reader.lab -> 200 OK",
          explanation: {
            ar: "رفض الخادم هو التفويض الحقيقي؛ إخفاء الزر وحده لا يكفي.",
            en: "Server rejection is real authorization; hiding the button alone is not enough.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الهوية ادعاء والمصادقة إثبات والتفويض قرار والمحاسبة سجل",
      "المصادقة مركزية والتفويض عند التطبيق",
      "أقل امتياز يحدّ ضرر الاختراق",
      "حساب لكل شخص لا حسابات مشتركة",
    ],
    takeawaysEn: [
      "Identity claims, authentication proves, authorization decides, accounting records",
      "authentication centralizes, authorization lives in the app",
      "least privilege limits breach damage",
      "one account per person, never shared",
    ],
    glossary: [
      {
        term: "Identity Provider (IdP)",
        termAr: "مزوّد الهوية",
        definition: {
          ar: "خدمة تتحقق من المستخدم وتصدر إثباتًا تثق به التطبيقات.",
          en: "Service that verifies users and issues proof applications trust.",
        },
      },
      {
        term: "Least Privilege",
        termAr: "أقل امتياز",
        definition: {
          ar: "منح الحد الأدنى اللازم من الصلاحيات للمدة اللازمة فقط.",
          en: "Granting only the minimum permissions needed, only as long as needed.",
        },
      },
      {
        term: "Session",
        termAr: "الجلسة",
        definition: {
          ar: "إثبات مؤقت بعد المصادقة يحمله المتصفح أو التطبيق.",
          en: "Temporary proof after authentication carried by browser or app.",
        },
      },
      {
        term: "Audit Log",
        termAr: "سجل التدقيق",
        definition: {
          ar: "سجل من فعل ماذا ومتى لأغراض التحقيق والامتثال.",
          en: "Record of who did what and when, for investigation and compliance.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "GET /orders  -> 302 redirect to idp.lab.example/login\nPOST /login  user=sara.lab  password=********  otp=482913\nIdP: account enabled, MFA ok -> session issued (amr=pwd+otp)\nGET /orders  -> 200 OK (role: sales)\nGET /payroll -> 403 Forbidden (role sales lacks payroll.read)",
    quiz: [
      {
        questionAr: "موظف دخل بنجاح لكن صفحة الرواتب أعادت 403. ما نوع القرار؟",
        questionEn:
          "An employee signed in but payroll returned 403. Which decision is this?",
        optionsAr: [
          "تفويض: مصادقته صحيحة وصلاحيته ناقصة",
          "مصادقة فاشلة",
          "حسابه مقفل",
          "خطأ شبكة",
        ],
        optionsEn: [
          "Authorization: authentication valid, permission missing",
          "Failed authentication",
          "locked account",
          "network error",
        ],
        answer: 0,
        explanationAr: "الدخول نجح فالمصادقة سليمة، والرفض على المورد تفويض.",
        explanationEn:
          "Sign-in succeeded so authentication is fine; resource denial is authorization.",
      },
      {
        questionAr: "لماذا إخفاء زر الحذف لا يكفي حماية؟",
        questionEn: "Why is hiding the delete button not enough?",
        optionsAr: [
          "لأن الزر قد يظهر في متصفح آخر",
          "المهاجم يرسل الطلب مباشرة للخادم دون واجهة",
          "لأن الحذف سريع",
          "لأن المستخدم قد ينسى",
        ],
        optionsEn: [
          "It may show in another browser",
          "An attacker sends the request directly to the server without a UI",
          "deletion is fast",
          "users may forget",
        ],
        answer: 1,
        explanationAr: "التفويض يجب أن يفرضه الخادم على كل طلب.",
        explanationEn:
          "Authorization must be enforced by the server on every request.",
      },
      {
        questionAr: "حساب فريق مشترك لخمسة أشخاص يضر أساسًا بـ:",
        questionEn: "A shared team account for five people mainly harms:",
        optionsAr: [
          "سرعة الدخول",
          "جودة كلمة المرور",
          "المحاسبة: لا تعرف من فعل ماذا",
          "حجم السجلات",
        ],
        optionsEn: [
          "Sign-in speed",
          "password quality",
          "Accounting: you cannot tell who did what",
          "log size",
        ],
        answer: 2,
        explanationAr: "بلا هوية فردية ينهار التدقيق والتحقيق.",
        explanationEn:
          "Without individual identity, audit and investigation collapse.",
      },
      {
        questionAr: "أي هوية ليست بشرية وتحتاج IAM؟",
        questionEn: "Which non-human identity needs IAM?",
        optionsAr: [
          "زائر يقرأ صفحة عامة",
          "طابعة بلا شبكة",
          "ملف نصي",
          "خط نشر يرفع إصدارًا إلى الإنتاج",
        ],
        optionsEn: [
          "Visitor reading a public page",
          "offline printer",
          "text file",
          "A deployment pipeline releasing to production",
        ],
        answer: 3,
        explanationAr: "الخدمات والآلات هويات بصلاحيات وسجلات مثل البشر.",
        explanationEn:
          "Services and machines are identities with permissions and logs like humans.",
      },
    ],
  },
  {
    slug: "iam-passwords-policy-usability",
    titleAr:
      "كلمات المرور وسياساتها (Passwords & Policy): طول وقوائم حظر بلا تعذيب للمستخدم",
    titleEn:
      "Passwords and policy: length and blocklists without torturing users",
    summaryAr:
      "سياسة كلمات مرور حديثة وفق NIST: الطول أولًا، لا انتهاء دوري قسري، لا قواعد تركيب معقدة، حظر كلمات مسربة وشائعة، مدير كلمات مرور، وحدّ محاولات ضد التخمين، مع تجربة مستخدم لا تدفع للالتفاف.",
    summaryEn:
      "Modern password policy per NIST: length first, no forced periodic expiry, no complex composition rules, block breached and common passwords, password managers, and rate limiting against guessing—with usability that does not push users to workarounds.",
    duration: "85 دقيقة",
    source: "https://pages.nist.gov/800-63-3/sp800-63b.html",
    prerequisitesAr: [
      "متطلب سابق: درس مفاهيم الهوية والمصادقة",
      "بيئة تجريبية فقط",
    ],
    prerequisitesEn: [
      "Prerequisite: identity concepts lesson",
      "test environment only",
    ],
    objectivesAr: [
      "شرح لماذا الطول أهم من التعقيد",
      "تطبيق سياسة NIST الحديثة بلا انتهاء دوري",
      "حظر كلمات المرور المسربة والشائعة",
      "ضبط حد محاولات وقفل تدريجي",
      "إرشاد المستخدمين لمدير كلمات مرور وعبارات مرور",
    ],
    objectivesEn: [
      "Explain why length beats complexity",
      "apply modern NIST policy without periodic expiry",
      "block breached and common passwords",
      "configure rate limiting and progressive lockout",
      "guide users to password managers and passphrases",
    ],
    explanationAr: [
      "كلمة المرور سرّ مشترك: يعرفه المستخدم ويتحقق منه النظام. قوتها من عشوائيتها وطولها لا من رموز مجبرة؛ عبارة مرور طويلة من كلمات عشوائية أقوى وأسهل حفظًا من P@ssw0rd! المتوقعة. السياسات القديمة (انتهاء كل 90 يومًا وتركيب معقد) دفعت الناس لزيادات متسلسلة وملصقات على الشاشة.",
      "إرشاد NIST SP 800-63B الحديث: حد أدنى 8 ويفضل أطول، السماح باللصق ومديري كلمات المرور، لا أسئلة أمان، لا تلميحات، حظر الكلمات المسربة والشائعة واسم الخدمة، ولا انتهاء دوري إلا عند اشتباه اختراق.",
      "الدفاع ضد التخمين طبقي: حد محاولات (Rate Limiting) وقفل تدريجي وتأخير متزايد، وكشف حشو الاعتماد (Credential Stuffing) حيث يجرب المهاجم كلمات مسربة من مواقع أخرى. كلمة فريدة لكل موقع عبر مدير كلمات مرور تقتل الحشو من جذوره.",
      "تجربة المستخدم جزء من الأمن: إظهار الكلمة أثناء الكتابة، مقياس قوة صادق، ورسالة خطأ لا تكشف هل الحساب موجود. سياسة تعذّب الناس تُنتج التفافًا أخطر من المشكلة.",
    ],
    explanationEn: [
      "A password is a shared secret: the user knows it, the system verifies it. Strength comes from randomness and length, not forced symbols; a long passphrase of random words beats predictable P@ssw0rd!. Legacy policies (90-day expiry, complex composition) pushed people to sequential increments and sticky notes.",
      "Modern NIST SP 800-63B guidance: minimum 8, longer preferred, allow paste and password managers, no security questions, no hints, block breached, common, and service-name passwords, and no periodic expiry unless compromise is suspected.",
      "Anti-guessing defense is layered: rate limiting, progressive lockout and growing delays, and detecting credential stuffing—trying passwords leaked from other sites. A unique password per site via a password manager kills stuffing at the root.",
      "Usability is part of security: show-while-typing, an honest strength meter, and error messages that do not reveal whether an account exists. A policy that tortures people produces workarounds worse than the problem.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — سارة تختار كلمة مرور جديدة",
          en: "Start here: easy scenario — Sara chooses a new password",
        },
        paragraphs: {
          ar: [
            "(1) تفتح سارة إعدادات حسابها التجريبي فيطلب النظام 12 حرفًا على الأقل ويسمح بالمسافات واللصق.",
            "(2) تقترح مدير كلمات المرور كلمة عشوائية طويلة فريدة لهذا الموقع وحده، فتلصقها سارة دون حفظها.",
            "(3) يجرب النظام الكلمة ضد قائمة كلمات مسربة وشائعة: ليست فيها، فيقبلها ويعرض قوة ممتازة.",
            "(4) لو كتبت سارة Summer2026! لرفضها النظام لأنها نمط شائع متوقع رغم الرمز والرقم.",
            "(5) عند الدخول لاحقًا، خمس محاولات فاشلة تُبطئ المحاولات التالية تدريجيًا وتنبّه سارة، دون قفل دائم يعاقب صاحب الحساب.",
          ],
          en: [
            "(1) Sara opens her test account settings; the system requires at least 12 characters and allows spaces and paste.",
            "(2) Her password manager proposes a long random password unique to this site; she pastes it without memorizing.",
            "(3) The system checks it against breached and common password lists: not present, accepted, strength excellent.",
            "(4) Had she typed Summer2026! the system would reject it as a predictable common pattern despite symbol and digit.",
            "(5) Later at sign-in, five failures progressively slow further attempts and alert Sara, without a permanent lockout punishing the owner.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "policy: min_length=12 allow_paste=true blocklist=breached+common\ncandidate 'Summer2026!' -> REJECTED (common pattern)\ncandidate 'vQ7!maze-cactus-river-42' -> ACCEPTED\nlogin attempts: 5 failures -> delay 30s, owner notified",
          explanation: {
            ar: "سياسة حديثة: طول وحظر أنماط شائعة وحد محاولات تدريجي.",
            en: "Modern policy: length, common-pattern blocking, progressive rate limiting.",
          },
          expectedOutput:
            "1 rejected · 1 accepted · throttling active after 5 failures",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "هجمات كلمات المرور والدفاع عنها",
          en: "Password attacks and defenses",
        },
        paragraphs: {
          ar: [
            "الرشّ (Password Spraying) تجربة كلمات شائعة قليلة على حسابات كثيرة لتفادي القفل، والحشو تجربة أزواج مسربة، والتخمين المركز على حساب واحد. الدفاع: حظر الشائع، حد محاولات على الحساب وعنوان الشبكة معًا، كشف أنماط غير معتادة، وMFA يجعل كلمة مسروقة وحدها غير كافية.",
            "استعادة الحساب أضعف حلقة غالبًا: أسئلة أمان إجاباتها قابلة للبحث، وروابط إعادة تعيين طويلة العمر. البديل: رابط قصير العمر أحادي الاستخدام لقناة موثقة، وإشعار صاحب الحساب، وإبطال الجلسات بعد التغيير. من يملك الاستعادة يملك الحساب.",
          ],
          en: [
            "Password spraying tries few common passwords across many accounts to dodge lockout; stuffing tries leaked pairs; focused guessing targets one account. Defense: block common passwords, rate-limit per account and network address together, detect unusual patterns, and MFA so a stolen password alone is insufficient.",
            "Account recovery is often the weakest link: security questions with searchable answers, long-lived reset links. Instead: short-lived single-use links to a verified channel, owner notification, and session revocation after change. Whoever owns recovery owns the account.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: سياسة قديمة أم حديثة؟",
            en: "Decision table: legacy or modern policy?",
          },
          headers: {
            ar: ["القاعدة", "قديمًا", "حديثًا ولماذا"],
            en: ["Rule", "Legacy", "Modern and why"],
          },
          rows: [
            {
              cellsAr: [
                "الانتهاء الدوري",
                "كل 90 يومًا",
                "لا انتهاء إلا عند اشتباه اختراق",
              ],
              cellsEn: [
                "Periodic expiry",
                "Every 90 days",
                "None unless compromise suspected",
              ],
            },
            {
              cellsAr: [
                "التركيب",
                "حرف كبير ورقم ورمز إجباري",
                "طول أولًا ومسافات مسموحة",
              ],
              cellsEn: [
                "Composition",
                "Forced upper, digit, symbol",
                "Length first, spaces allowed",
              ],
            },
            {
              cellsAr: ["اللصق والمدير", "محظور أحيانًا", "مسموح ومشجع صراحة"],
              cellsEn: [
                "Paste and managers",
                "Sometimes blocked",
                "Allowed and explicitly encouraged",
              ],
            },
            {
              cellsAr: [
                "الكلمات الشائعة",
                "مقبولة إن عُقدت",
                "محظورة بقوائم تسريب وشيوع",
              ],
              cellsEn: [
                "Common passwords",
                "Accepted if complex",
                "Blocked via breach and common lists",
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
          ar: "خطأ: انتهاء قسري كل 90 يومًا",
          en: "Pitfall: forced 90-day expiry",
        },
        body: {
          ar: "ينتج زيادات متوقعة مثل كلمة ثم رقم أعلى، ولا يوقف مهاجمًا يستخدم المسروقة فورًا.",
          en: "Produces predictable increments and does not stop an attacker using a stolen password immediately.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منع اللصق",
          en: "Pitfall: blocking paste",
        },
        body: {
          ar: "يعاقب مديري كلمات المرور ويدفع لكلمات قصيرة محفوظة؛ اسمح باللصق دائمًا.",
          en: "Punishes password managers and pushes short memorized passwords; always allow paste.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رسالة تكشف وجود الحساب",
          en: "Pitfall: error revealing account existence",
        },
        body: {
          ar: "قول لا يوجد حساب بهذا البريد يسهّل تعداد الحسابات؛ رسالة موحدة غامضة دائمًا.",
          en: "Saying no account for this email enables enumeration; always use one vague message.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اكتب سياسة حديثة",
          en: "Exercise 1: write a modern policy",
        },
        prompt: {
          ar: "صغ سياسة كلمات مرور لشركة تجريبية من 50 شخصًا وفق NIST، مع تبرير كل بند.",
          en: "Draft a NIST-aligned password policy for a 50-person test company, justifying each clause.",
        },
        requirements: {
          ar: [
            "طول أدنى",
            "حظر قوائم",
            "لا انتهاء دوري",
            "حد محاولات",
            "استعادة آمنة",
          ],
          en: [
            "Minimum length",
            "blocklists",
            "no periodic expiry",
            "rate limiting",
            "safe recovery",
          ],
        },
        hint: {
          ar: "كل بند يجب أن يرد على هجوم محدد أو التفاف مستخدم.",
          en: "Each clause should answer a specific attack or user workaround.",
        },
        solution: {
          language: "text",
          code: "min 12, block breached/common, no expiry,\nthrottle after 5, reset link 15min single-use",
          explanation: {
            ar: "سياسة قصيرة قابلة للتطبيق خير من عشر صفحات تُتجاهل.",
            en: "A short enforceable policy beats ten ignored pages.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختبر الحظر",
          en: "Exercise 2: test the blocklist",
        },
        prompt: {
          ar: "في حسابك التجريبي جرّب كلمات شائعة معروفة ووثّق الرفض، ثم كلمة مدير عشوائية ووثّق القبول.",
          en: "On your test account try known common passwords and document rejection, then a manager-generated random one and document acceptance.",
        },
        requirements: {
          ar: [
            "ثلاث كلمات شائعة مرفوضة",
            "كلمة عشوائية مقبولة",
            "لقطات أو سجل",
          ],
          en: [
            "Three common passwords rejected",
            "random accepted",
            "screenshots or log",
          ],
        },
        hint: {
          ar: "استخدم كلمات شائعة منشورة للاختبار فقط على حسابك.",
          en: "Use published common passwords for testing only on your own account.",
        },
        solution: {
          language: "text",
          code: "'Password123!' -> rejected (common)\nrandom 20 chars -> accepted",
          explanation: {
            ar: "التعقيد الشكلي لا ينقذ كلمة شائعة.",
            en: "Formal complexity does not save a common password.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الطول والعشوائية قبل الرموز",
      "لا انتهاء دوري ولا منع لصق",
      "حظر المسرب والشائع",
      "حد محاولات تدريجي وMFA",
      "الاستعادة أضعف حلقة فاحمها",
    ],
    takeawaysEn: [
      "Length and randomness before symbols",
      "no periodic expiry, no paste blocking",
      "block breached and common",
      "progressive throttling plus MFA",
      "recovery is the weakest link—protect it",
    ],
    glossary: [
      {
        term: "Passphrase",
        termAr: "عبارة المرور",
        definition: {
          ar: "كلمات عشوائية متعددة تصنع سرًا طويلًا سهل الحفظ نسبيًا.",
          en: "Several random words making a long, relatively memorable secret.",
        },
      },
      {
        term: "Credential Stuffing",
        termAr: "حشو الاعتماد",
        definition: {
          ar: "تجربة أزواج بريد وكلمة مسربة من مواقع أخرى.",
          en: "Trying email-password pairs leaked from other sites.",
        },
      },
      {
        term: "Password Spraying",
        termAr: "رش كلمات المرور",
        definition: {
          ar: "كلمات شائعة قليلة على حسابات كثيرة لتفادي القفل.",
          en: "Few common passwords across many accounts to dodge lockout.",
        },
      },
      {
        term: "Rate Limiting",
        termAr: "حد المحاولات",
        definition: {
          ar: "إبطاء أو منع المحاولات بعد حد معين زمنيًا.",
          en: "Slowing or blocking attempts beyond a time-based limit.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "policy: min_length=12 allow_paste=true blocklist=breached+common\ncandidate 'Summer2026!' -> REJECTED (common pattern)\ncandidate 'vQ7!maze-cactus-river-42' -> ACCEPTED\nlogin attempts: 5 failures -> delay 30s, owner notified",
    quiz: [
      {
        questionAr: "أي كلمة أقوى عمليًا؟",
        questionEn: "Which password is practically stronger?",
        optionsAr: [
          "عبارة عشوائية طويلة من أربع كلمات",
          "P@ssw0rd! القصيرة",
          "Summer2026!",
          "اسم الشركة مع سنة",
        ],
        optionsEn: [
          "Long random four-word passphrase",
          "Short P@ssw0rd!",
          "Summer2026!",
          "company name plus year",
        ],
        answer: 0,
        explanationAr: "الطول والعشوائية يهزمان التعقيد المتوقع.",
        explanationEn: "Length and randomness beat predictable complexity.",
      },
      {
        questionAr: "لماذا ألغى NIST الانتهاء الدوري؟",
        questionEn: "Why did NIST drop periodic expiry?",
        optionsAr: [
          "لأن كلمات المرور لا تُسرق",
          "ينتج زيادات متوقعة ولا يوقف سرقة فورية",
          "لتوفير التخزين",
          "لأن MFA إلزامي قانونًا",
        ],
        optionsEn: [
          "Passwords are never stolen",
          "It produces predictable increments and does not stop immediate misuse",
          "to save storage",
          "MFA is legally mandatory",
        ],
        answer: 1,
        explanationAr: "الانتهاء عند اشتباه الاختراق فقط هو التوجيه الحديث.",
        explanationEn:
          "Expiry only on suspected compromise is the modern guidance.",
      },
      {
        questionAr: "هجوم الرشّ يتميز بأنه:",
        questionEn: "Password spraying is characterized by:",
        optionsAr: [
          "ملايين المحاولات على حساب واحد",
          "سرقة قاعدة البيانات",
          "كلمات شائعة قليلة على حسابات كثيرة",
          "تصيد بالبريد",
        ],
        optionsEn: [
          "Millions of tries on one account",
          "database theft",
          "Few common passwords across many accounts",
          "email phishing",
        ],
        answer: 2,
        explanationAr: "توزيع المحاولات يتفادى قفل الحساب الواحد.",
        explanationEn: "Spreading attempts dodges single-account lockout.",
      },
      {
        questionAr: "أفضل دفاع جذري ضد حشو الاعتماد للمستخدم:",
        questionEn: "Best root defense against credential stuffing for users:",
        optionsAr: [
          "تغيير الكلمة شهريًا",
          "كلمة أطول معاد استخدامها",
          "إخفاء البريد",
          "كلمة فريدة لكل موقع بمدير كلمات مرور",
        ],
        optionsEn: [
          "Monthly changes",
          "longer reused password",
          "hiding email",
          "Unique password per site via a password manager",
        ],
        answer: 3,
        explanationAr: "لا زوج مسرب يصلح لموقع آخر إن كانت فريدة.",
        explanationEn: "No leaked pair works elsewhere if each is unique.",
      },
    ],
  },
  {
    slug: "iam-password-storage-hashing",
    titleAr:
      "التخزين الآمن لكلمات المرور (Secure Password Storage): تجزئة بطيئة وملح وفلفل",
    titleEn: "Secure password storage: slow hashing, salt, and pepper",
    summaryAr:
      "كيف يخزن النظام كلمات المرور دون معرفتها: تجزئة بطيئة قابلة للضبط Argon2id وbcrypt وscrypt، ملح فريد لكل مستخدم، فلفل خارج القاعدة، ترقية عند الدخول، وماذا تفعل عند تسرب القاعدة.",
    summaryEn:
      "How systems store passwords without knowing them: tunable slow hashing with Argon2id, bcrypt, and scrypt, unique salt per user, pepper outside the database, upgrade on login, and what to do when the database leaks.",
    duration: "85 دقيقة",
    source:
      "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
    prerequisitesAr: [
      "متطلب سابق: درس سياسات كلمات المرور",
      "أساسيات تجزئة مفيدة",
    ],
    prerequisitesEn: [
      "Prerequisite: password policy lesson",
      "basic hashing helps",
    ],
    objectivesAr: [
      "شرح لماذا لا تُخزن كلمات المرور نصًا ولا مشفرة قابلة للفك",
      "اختيار Argon2id أو bcrypt بمعاملات مناسبة",
      "شرح الملح والفلفل وفرقهما",
      "تنفيذ تحقق وترقية تجزئة عند الدخول",
      "خطة استجابة لتسرب قاعدة كلمات المرور",
    ],
    objectivesEn: [
      "Explain why passwords are never stored plaintext or reversibly encrypted",
      "choose Argon2id or bcrypt with sound parameters",
      "explain salt versus pepper",
      "implement verify and hash upgrade on login",
      "plan response to a password database leak",
    ],
    explanationAr: [
      "النظام لا يحتاج معرفة كلمتك، بل التحقق أن ما أدخلته يطابق ما سجلته. لذلك يخزن بصمة تجزئة (Hash) أحادية الاتجاه: عند الدخول يجزئ المدخل ويقارن. التشفير القابل للفك بمفتاح خطأ هنا؛ من يسرق القاعدة والمفتاح يفك الكل.",
      "التجزئة السريعة مثل SHA-256 مصممة للسرعة، وهذا ضدنا: المهاجم يجرب مليارات التخمينات ببطاقات رسومية. دوال اشتقاق كلمات المرور (Password Hashing) بطيئة عمدًا ومكلفة ذاكرة: Argon2id الخيار الأول حديثًا، ثم scrypt وbcrypt، بمعاملات تُضبط لتستغرق نحو ربع إلى نصف ثانية على خادمك.",
      "الملح (Salt) قيمة عشوائية فريدة لكل مستخدم تُخزن مع البصمة، فيختلف ناتج الكلمة نفسها بين مستخدمين وتنهار جداول قوس قزح المعدة مسبقًا. الفلفل (Pepper) سر إضافي خارج قاعدة البيانات في خزنة أسرار أو HSM، فتسرب القاعدة وحدها لا يكفي للكسر.",
      "عند تسرب القاعدة: افترض الكسر قادمًا خاصة للضعيفة، أجبر إعادة تعيين، أبطل الجلسات، نبّه المستخدمين لإعادة الاستخدام في مواقع أخرى، ورقِّ المعاملات. التجزئة القوية تشتري وقتًا لا حصانة أبدية.",
    ],
    explanationEn: [
      "The system need not know your password, only verify what you typed matches what you set. So it stores a one-way hash: at login it hashes the input and compares. Reversible encryption is wrong here; whoever steals database and key decrypts everything.",
      "Fast hashing like SHA-256 is built for speed, which works against us: attackers try billions of guesses on GPUs. Password hashing functions are deliberately slow and memory-hard: Argon2id is the modern first choice, then scrypt and bcrypt, tuned to about a quarter to half a second on your server.",
      "Salt is a unique random value per user stored with the hash, so the same password yields different outputs and precomputed rainbow tables collapse. Pepper is an extra secret outside the database in a secrets vault or HSM, so a database leak alone is not enough to crack.",
      "On database leak: assume cracking is coming, especially for weak passwords; force resets, revoke sessions, warn users about reuse elsewhere, and raise parameters. Strong hashing buys time, not eternal immunity.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — تسجيل سارة ودخولها الثاني",
          en: "Start here: easy scenario — Sara registers and signs in again",
        },
        paragraphs: {
          ar: [
            "(1) تسجل سارة بكلمة مرور فيولّد النظام ملحًا عشوائيًا 16 بايت خاصًا بها.",
            "(2) يحسب Argon2id بصمة بطيئة من الكلمة والملح ويخزن سلسلة واحدة فيها الخوارزمية والمعاملات والملح والبصمة، لا الكلمة نفسها.",
            "(3) عند الدخول يدخل ما كتبته في الدالة نفسها بالملح المخزن ويقارن الناتج بمقارنة ثابتة الزمن.",
            "(4) تطابق: دخول ناجح. اختلاف حرف واحد: بصمة مختلفة كليًا ورفض دون كشف أي حرف خطأ.",
            "(5) لو سرق مهاجم القاعدة وجد بصمات بطيئة مملحة: كل تخمين يكلفه زمنًا وذاكرة، وكلمة سارة العشوائية الطويلة عمليًا لا تُكسر.",
          ],
          en: [
            "(1) Sara registers; the system generates a random 16-byte salt just for her.",
            "(2) Argon2id computes a slow hash from password plus salt and stores one string with algorithm, parameters, salt, and hash—never the password.",
            "(3) At sign-in, her input runs through the same function with the stored salt and compares in constant time.",
            "(4) Match: success. One character different: a wholly different hash and rejection without revealing which character was wrong.",
            "(5) If an attacker steals the database they find slow salted hashes: each guess costs time and memory, and Sara's long random password is practically uncrackable.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from argon2 import PasswordHasher\nph = PasswordHasher(time_cost=3, memory_cost=65536, parallelism=4)\nstored = ph.hash('correct horse battery staple')\nprint(stored[:31])\nprint(ph.verify(stored, 'correct horse battery staple'))",
          explanation: {
            ar: "Argon2id بمعاملات OWASP تقريبية؛ الملح والبصمة داخل السلسلة المخزنة.",
            en: "Argon2id with roughly OWASP parameters; salt and hash live inside the stored string.",
          },
          expectedOutput: "$argon2id$v=19$m=65536,t=3,p=4$...\nTrue",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "المعاملات والترقية والفلفل عمليًا",
          en: "Parameters, upgrades, and pepper in practice",
        },
        paragraphs: {
          ar: [
            "اضبط المعاملات على عتادك: الهدف تأخير محسوس للمهاجم دون إبطاء دخول شرعي أو فتح باب إغراق خدمة بطلبات دخول مكلفة؛ حدّ المحاولات يحمي الطرفين. عند رفع المعاملات مستقبلًا، رقِّ بصمة كل مستخدم عند دخوله الناجح التالي حين تتوفر كلمته لحظيًا، دون إجبار الجميع على إعادة تعيين.",
            "الفلفل يُطبق قبل التجزئة أو بعدها بمفتاح في خزنة منفصلة مع تدوير مخطط وإصدارات مفاتيح، وإلا صار عبئًا تشغيليًا يمنع الاستعادة. بديل مؤسسي: خدمة تحقق مركزية أو HSM. وفي كل حال: لا تسجل كلمات المرور في سجلات أبدًا، حتى عند الخطأ.",
          ],
          en: [
            "Tune parameters on your hardware: noticeable delay for attackers without slowing legitimate sign-in or enabling denial of service via expensive login requests; rate limiting protects both sides. When raising parameters later, upgrade each user's hash at their next successful login when the password is momentarily available, without forcing everyone to reset.",
            "Pepper applies before or after hashing with a key in a separate vault, with planned rotation and key versions, or it becomes an operational burden blocking recovery. Enterprise alternative: a central verification service or HSM. Always: never log passwords, even on errors.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أي تخزين؟",
            en: "Decision table: which storage?",
          },
          headers: {
            ar: ["الخيار", "الحكم", "لماذا"],
            en: ["Option", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نص صريح أو تشفير قابل للفك",
                "ممنوع",
                "سرقة واحدة تكشف الكل",
              ],
              cellsEn: [
                "Plaintext or reversible encryption",
                "Forbidden",
                "One theft reveals everything",
              ],
            },
            {
              cellsAr: [
                "SHA-256 سريع بملح",
                "غير كافٍ",
                "مليارات التخمينات بالبطاقات الرسومية",
              ],
              cellsEn: [
                "Fast salted SHA-256",
                "Insufficient",
                "Billions of GPU guesses",
              ],
            },
            {
              cellsAr: [
                "Argon2id بمعاملات مضبوطة",
                "الخيار الأول",
                "بطيء ومكلف ذاكرة وقابل للضبط",
              ],
              cellsEn: [
                "Tuned Argon2id",
                "First choice",
                "Slow, memory-hard, tunable",
              ],
            },
            {
              cellsAr: [
                "bcrypt بكلفة 12+",
                "مقبول عند تعذر Argon2id",
                "مجرّب واسع الدعم وحد 72 بايت",
              ],
              cellsEn: [
                "bcrypt cost 12+",
                "Acceptable fallback",
                "Battle-tested, wide support, 72-byte limit",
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
          ar: "خطأ: تجزئة سريعة لأنها حديثة",
          en: "Pitfall: fast hash because it is modern",
        },
        body: {
          ar: "SHA-256 ممتاز لسلامة ملفات وكارثي لكلمات مرور؛ السرعة هنا عدو.",
          en: "SHA-256 is great for file integrity and disastrous for passwords; speed is the enemy here.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ملح واحد لكل المستخدمين",
          en: "Pitfall: one salt for all users",
        },
        body: {
          ar: "يلغي فائدة الملح؛ الكلمات المتماثلة تظهر متماثلة والجداول تعود.",
          en: "Defeats salting; identical passwords look identical and tables return.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسجيل كلمة المرور عند فشل الدخول",
          en: "Pitfall: logging passwords on failed login",
        },
        body: {
          ar: "السجلات تتسرب وتُقرأ؛ سجل الحدث والسبب دون السر أبدًا.",
          en: "Logs leak and get read; log the event and reason, never the secret.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: جزئ وتحقق",
          en: "Exercise 1: hash and verify",
        },
        prompt: {
          ar: "بمكتبة Argon2 في بيئتك التجريبية جزئ كلمة تجريبية وتحقق صحيحة وخاطئة وقس الزمن.",
          en: "With an Argon2 library in your test environment, hash a test password, verify right and wrong, and time it.",
        },
        requirements: {
          ar: ["بصمة مخزنة معروضة", "تحقق ناجح وفاشل", "زمن تقريبي"],
          en: [
            "Stored hash shown",
            "successful and failed verify",
            "approximate time",
          ],
        },
        hint: {
          ar: "لاحظ أن الملح داخل السلسلة المخزنة نفسها.",
          en: "Notice the salt lives inside the stored string itself.",
        },
        solution: {
          language: "python",
          code: "stored = ph.hash('lab-only-password')\nph.verify(stored, 'lab-only-password')  # True\n# wrong password raises VerifyMismatchError",
          explanation: {
            ar: "التحقق إعادة حساب ومقارنة، لا فك تشفير.",
            en: "Verification is recompute and compare, never decryption.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خطة تسرب",
          en: "Exercise 2: leak plan",
        },
        prompt: {
          ar: "اكتب خطة استجابة من صفحة لتسرب قاعدة بصمات: احتواء وإعادة تعيين وإبطال جلسات وإشعار وترقية معاملات.",
          en: "Write a one-page response plan for a hash database leak: containment, resets, session revocation, notification, parameter upgrade.",
        },
        requirements: {
          ar: ["تسلسل زمني", "مسؤول لكل خطوة", "نص إشعار مستخدم"],
          en: ["Timeline", "owner per step", "user notification text"],
        },
        hint: {
          ar: "افترض أن الكلمات الضعيفة ستُكسر وتصرّف على هذا الأساس.",
          en: "Assume weak passwords will be cracked and act on that basis.",
        },
        solution: {
          language: "text",
          code: "T+0 contain, T+1h force reset + revoke sessions,\nnotify reuse risk, raise Argon2 parameters",
          explanation: {
            ar: "التجزئة القوية تشتري وقتًا للاستجابة لا بديلًا عنها.",
            en: "Strong hashing buys response time, not a substitute for it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا نص ولا تشفير قابل للفك",
      "Argon2id بطيء مضبوط المعاملات",
      "ملح فريد لكل مستخدم وفلفل خارج القاعدة",
      "ترقية عند الدخول",
      "التسرب يستدعي إعادة تعيين وإبطال جلسات",
    ],
    takeawaysEn: [
      "No plaintext, no reversible encryption",
      "tuned slow Argon2id",
      "unique salt per user, pepper outside the database",
      "upgrade on login",
      "leaks demand resets and session revocation",
    ],
    glossary: [
      {
        term: "Salt",
        termAr: "الملح",
        definition: {
          ar: "عشوائية فريدة لكل مستخدم تخلط قبل التجزئة وتخزن معها.",
          en: "Unique per-user randomness mixed before hashing and stored with it.",
        },
      },
      {
        term: "Pepper",
        termAr: "الفلفل",
        definition: {
          ar: "سر إضافي خارج قاعدة البيانات في خزنة أو HSM.",
          en: "Extra secret outside the database in a vault or HSM.",
        },
      },
      {
        term: "Argon2id",
        termAr: "أرغون2",
        definition: {
          ar: "دالة تجزئة كلمات مرور بطيئة ومكلفة ذاكرة، الخيار الحديث الأول.",
          en: "Slow memory-hard password hashing function, modern first choice.",
        },
      },
      {
        term: "Rainbow Table",
        termAr: "جدول قوس قزح",
        definition: {
          ar: "جدول بصمات معد مسبقًا ينهار أمام ملح فريد لكل مستخدم.",
          en: "Precomputed hash table defeated by unique per-user salt.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "from argon2 import PasswordHasher\nph = PasswordHasher(time_cost=3, memory_cost=65536, parallelism=4)\nstored = ph.hash('correct horse battery staple')\nprint(stored[:31])\nprint(ph.verify(stored, 'correct horse battery staple'))",
    quiz: [
      {
        questionAr: "لماذا SHA-256 غير مناسب لكلمات المرور؟",
        questionEn: "Why is SHA-256 unsuitable for passwords?",
        optionsAr: [
          "سريع جدًا فيسمح بمليارات التخمينات",
          "لأنه قديم",
          "لأنه بلا ملح مدمج فقط",
          "لأنه قصير الناتج",
        ],
        optionsEn: [
          "Far too fast, allowing billions of guesses",
          "It is old",
          "only lacks built-in salt",
          "output too short",
        ],
        answer: 0,
        explanationAr: "نحتاج بطئًا وكلفة ذاكرة عمدًا.",
        explanationEn: "We need deliberate slowness and memory cost.",
      },
      {
        questionAr: "وظيفة الملح الفريد:",
        questionEn: "The unique salt's job:",
        optionsAr: [
          "إخفاء الكلمة عن المستخدم",
          "جعل بصمة الكلمة نفسها مختلفة لكل مستخدم",
          "تسريع الدخول",
          "استبدال MFA",
        ],
        optionsEn: [
          "Hide password from user",
          "Make the same password hash differently per user",
          "speed sign-in",
          "replace MFA",
        ],
        answer: 1,
        explanationAr: "يقتل الجداول المعدة ويخفي التماثل.",
        explanationEn: "It kills precomputed tables and hides sameness.",
      },
      {
        questionAr: "الفلفل يختلف عن الملح بأنه:",
        questionEn: "Pepper differs from salt because it:",
        optionsAr: [
          "أطول دائمًا",
          "علني",
          "سر خارج قاعدة البيانات لا يخزن مع البصمة",
          "يستخدم مرة واحدة",
        ],
        optionsEn: [
          "Always longer",
          "public",
          "Is a secret outside the database, not stored with the hash",
          "single-use",
        ],
        answer: 2,
        explanationAr: "تسرب القاعدة وحدها لا يكفي معه.",
        explanationEn: "Database leak alone is insufficient with pepper.",
      },
      {
        questionAr: "عند رفع معاملات التجزئة، ترقية البصمات القديمة تتم:",
        questionEn: "When raising hash parameters, old hashes upgrade:",
        optionsAr: [
          "بفكها وإعادة تجزئتها",
          "لا يمكن أبدًا",
          "بحذف الحسابات",
          "عند دخول كل مستخدم الناجح التالي",
        ],
        optionsEn: [
          "By decrypting and rehashing",
          "never possible",
          "by deleting accounts",
          "At each user's next successful login",
        ],
        answer: 3,
        explanationAr: "الكلمة تتوفر لحظيًا عند الدخول فقط.",
        explanationEn: "The password is available only momentarily at login.",
      },
    ],
  },
  {
    slug: "iam-mfa-types-recovery",
    titleAr:
      "المصادقة متعددة العوامل (Multi-Factor Authentication): أنواعها واستعادتها دون ثغرات",
    titleEn: "Multi-factor authentication: types and recovery without holes",
    summaryAr:
      "عوامل المعرفة والامتلاك والذات، مقارنة SMS وTOTP وإشعارات الدفع ومفاتيح الأمان، إرهاق MFA ودفاعه، وتسجيل العوامل واستعادتها بأمان دون تحويل الدعم إلى باب خلفي.",
    summaryEn:
      "Knowledge, possession, and inherence factors; comparing SMS, TOTP, push notifications, and security keys; MFA fatigue and its defense; enrolling and recovering factors safely without turning support into a backdoor.",
    duration: "85 دقيقة",
    source: "https://pages.nist.gov/800-63-3/sp800-63b.html",
    prerequisitesAr: [
      "متطلب سابق: درسا كلمات المرور وتخزينها",
      "هاتف لتجربة تطبيق مصادقة على حسابك التجريبي",
    ],
    prerequisitesEn: [
      "Prerequisite: password and storage lessons",
      "a phone to try an authenticator app on your test account",
    ],
    objectivesAr: [
      "تصنيف العوامل الثلاثة وأمثلتها",
      "مقارنة SMS وTOTP والدفع ومفاتيح الأمان أمنيًا",
      "شرح إرهاق MFA ودفاع مطابقة الرقم",
      "تسجيل عامل ثانٍ ونسخ استعادة آمنة",
      "تصميم استعادة لا تفتح بابًا خلفيًا",
    ],
    objectivesEn: [
      "Classify the three factor types with examples",
      "compare SMS, TOTP, push, and security keys for security",
      "explain MFA fatigue and number matching defense",
      "enroll a second factor with safe recovery codes",
      "design recovery that opens no backdoor",
    ],
    explanationAr: [
      "العامل (Factor) نوع دليل مستقل: شيء تعرفه (كلمة مرور)، شيء تملكه (هاتف أو مفتاح أمان)، شيء أنت عليه (بصمة أو وجه). عاملان من النوع نفسه ليسا تعددًا حقيقيًا؛ كلمة مرور وسؤال أمان كلاهما معرفة. الاستقلال هو جوهر الحماية: سرقة واحد لا تكفي.",
      "SMS أضعف العوامل الشائعة: تبديل شريحة (SIM Swap) واعتراض وتحويل، لكنه أفضل من لا شيء. TOTP رموز زمنية من تطبيق مصادقة بسر مشترك، أقوى ولا يحتاج شبكة، لكنه قابل للتصيد الفوري. إشعارات الدفع مريحة لكنها عرضة لإرهاق MFA: إغراق المستخدم بطلبات حتى يوافق. مطابقة الرقم (Number Matching) وإظهار السياق يعالجان ذلك.",
      "مفاتيح الأمان وpasskeys الأقوى لأنها مرتبطة بالموقع تشفيريًا ولا تُصاد، ودرسها التالي. البصمة والوجه يفتحان الجهاز محليًا غالبًا ولا يغادرانه؛ هما بوابة للعامل المملوك لا سر يرسل للخادم.",
      "الاستعادة تصمم قبل الحاجة: رموز استعادة أحادية تحفظ خارج الجهاز، عامل ثانٍ مسجل مسبقًا، وفترة انتظار وإشعار عند تغيير العوامل. مكتب دعم يعيد تعيين MFA بمكالمة مقنعة يلغي كل الحماية؛ التحقق الصارم من الهوية قبل أي إعادة تعيين.",
    ],
    explanationEn: [
      "A factor is an independent evidence type: something you know (password), something you have (phone or security key), something you are (fingerprint or face). Two of the same type is not real multiplicity; password plus security question are both knowledge. Independence is the essence: stealing one is not enough.",
      "SMS is the weakest common factor: SIM swap, interception, forwarding—yet better than nothing. TOTP time codes from an authenticator app with a shared secret are stronger, need no network, but can be phished in real time. Push notifications are convenient but prone to MFA fatigue: flooding the user until they approve. Number matching and showing context fix that.",
      "Security keys and passkeys are strongest because they are cryptographically bound to the site and cannot be phished; next lesson. Fingerprint and face usually unlock the device locally and never leave it; they gate the possession factor rather than being a secret sent to the server.",
      "Recovery is designed before it is needed: single-use recovery codes stored off-device, a second pre-registered factor, waiting periods and notifications on factor changes. A help desk resetting MFA after a persuasive call cancels all protection; strict identity proofing before any reset.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — سارة تفعّل TOTP على حسابها التجريبي",
          en: "Start here: easy scenario — Sara enables TOTP on her test account",
        },
        paragraphs: {
          ar: [
            "(1) من إعدادات الأمان تختار سارة تطبيق مصادقة فيعرض النظام رمز QR فيه سر مشترك.",
            "(2) تمسح الرمز بتطبيقها فيبدأ توليد رمز 6 أرقام يتغير كل 30 ثانية من السر والوقت.",
            "(3) تدخل الرمز الحالي تأكيدًا للتسجيل، فيحفظ النظام السر مشفرًا ويفعّل العامل الثاني.",
            "(4) يعرض النظام رموز استعادة أحادية فتحفظها سارة في مدير كلمات المرور وورقة في مكان آمن، لا لقطة شاشة في معرض الهاتف.",
            "(5) عند الدخول التالي: كلمة مرور ثم رمز التطبيق؛ لو سُرقت كلمتها وحدها لا يدخل المهاجم دون هاتفها.",
          ],
          en: [
            "(1) In security settings Sara picks an authenticator app; the system shows a QR code containing a shared secret.",
            "(2) She scans it and the app starts generating a 6-digit code changing every 30 seconds from secret plus time.",
            "(3) She enters the current code to confirm enrollment; the system stores the secret encrypted and enables the second factor.",
            "(4) The system shows single-use recovery codes; Sara saves them in her password manager and on paper somewhere safe, not as a phone-gallery screenshot.",
            "(5) Next sign-in: password then app code; if her password alone is stolen, the attacker cannot enter without her phone.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "enroll TOTP: secret issued via QR, code verified -> MFA on\nlogin: password ok -> prompt TOTP 6 digits / 30s\npush fatigue defense: number matching (type 42 shown on screen)",
          explanation: {
            ar: "تسجيل TOTP ودخول بعاملين ودفاع مطابقة الرقم ضد الإرهاق.",
            en: "TOTP enrollment, two-factor sign-in, and number-matching fatigue defense.",
          },
          expectedOutput:
            "MFA enabled · recovery codes issued · login requires 2 factors",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مختبر مصرح فقط",
            en: "Authorized lab only",
          },
          body: {
            ar: "نفّذ هذا السيناريو على حسابات وبيئات تجريبية تملكها أو لديك تصريح صريح بها، ولا تجرّب أي خطوة على حسابات أو أنظمة الآخرين.",
            en: "Run this scenario only on test accounts and environments you own or are explicitly authorized to use; never try any step on other people's accounts or systems.",
          },
        },
      },
      {
        title: {
          ar: "اختيار العامل بحسب المخاطر والجمهور",
          en: "Choosing factors by risk and audience",
        },
        paragraphs: {
          ar: [
            "للمديرين والحسابات المميزة: مفاتيح أمان أو passkeys إلزامية، لا SMS. لعموم الموظفين: دفع بمطابقة رقم أو TOTP. للعملاء: خيارات متدرجة مع دفع نحو الأقوى دون إقصاء من لا يملك هاتفًا ذكيًا؛ مفاتيح USB بديل. سياسة واحدة للجميع إما ضعيفة للخطرين أو خانقة للبقية.",
            "تذكّر الجهاز (Remember Device) يقلل الاحتكاك لكنه يطيل نافذة سرقة الجلسة؛ قيّده بمدة وجهاز معروف وسياق شبكة، وألغه عند تغيير كلمة المرور أو العوامل. وكل تغيير عامل حدث أمني يستحق إشعارًا فوريًا لصاحب الحساب عبر قناة قديمة.",
          ],
          en: [
            "For admins and privileged accounts: security keys or passkeys mandatory, no SMS. For general staff: push with number matching or TOTP. For customers: graduated options nudging toward stronger without excluding those without smartphones; USB keys are an alternative. One policy for everyone is either weak for the risky or suffocating for the rest.",
            "Remember-device reduces friction but extends the session-theft window; bound it by duration, known device, and network context, and revoke it on password or factor changes. Every factor change is a security event deserving immediate notification to the owner via an old channel.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أي عامل ثانٍ؟",
            en: "Decision table: which second factor?",
          },
          headers: {
            ar: ["العامل", "القوة", "الضعف الرئيسي"],
            en: ["Factor", "Strength", "Main weakness"],
          },
          rows: [
            {
              cellsAr: ["SMS", "أضعف مقبول", "تبديل شريحة واعتراض"],
              cellsEn: [
                "SMS",
                "Weakest acceptable",
                "SIM swap and interception",
              ],
            },
            {
              cellsAr: ["TOTP تطبيق", "متوسط قوي", "تصيد فوري بنقل الرمز"],
              cellsEn: [
                "Authenticator TOTP",
                "Medium-strong",
                "Real-time phishing relaying the code",
              ],
            },
            {
              cellsAr: [
                "دفع بمطابقة رقم",
                "قوي ومريح",
                "يعتمد على انتباه المستخدم",
              ],
              cellsEn: [
                "Push with number matching",
                "Strong, convenient",
                "Depends on user attention",
              ],
            },
            {
              cellsAr: [
                "مفتاح أمان / passkey",
                "الأقوى",
                "كلفة وفقدان الجهاز يحتاج استعادة",
              ],
              cellsEn: [
                "Security key / passkey",
                "Strongest",
                "Cost and device loss need recovery",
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
          ar: "خطأ: كلمة مرور وسؤال أمان = عاملان",
          en: "Pitfall: password plus security question equals two factors",
        },
        body: {
          ar: "كلاهما معرفة؛ استقلال الأنواع هو الشرط.",
          en: "Both are knowledge; type independence is the requirement.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دفع بلا سياق",
          en: "Pitfall: context-free push",
        },
        body: {
          ar: "موافقة/رفض فقط تدعو للإرهاق والخطأ؛ مطابقة رقم وموقع وجهاز.",
          en: "Approve/deny alone invites fatigue and mistakes; add number matching, location, device.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دعم يعيد تعيين MFA بمكالمة",
          en: "Pitfall: help desk resets MFA by phone call",
        },
        body: {
          ar: "الهندسة الاجتماعية تلغي MFA كله؛ تحقق هوية صارم وفترة انتظار وإشعار.",
          en: "Social engineering cancels all MFA; strict proofing, waiting period, notification.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: فعّل عاملين",
          en: "Exercise 1: enable two factors",
        },
        prompt: {
          ar: "على حسابك التجريبي فعّل TOTP واحفظ رموز الاستعادة بأمان واختبر دخولًا كاملًا.",
          en: "On your test account enable TOTP, store recovery codes safely, and test a full sign-in.",
        },
        requirements: {
          ar: ["تسجيل موثق", "رموز محفوظة خارج الهاتف", "دخول ناجح بعاملين"],
          en: [
            "Documented enrollment",
            "codes stored off-phone",
            "successful two-factor sign-in",
          ],
        },
        hint: {
          ar: "لا تصوّر رمز QR ولا رموز الاستعادة في معرض الصور.",
          en: "Do not screenshot the QR or recovery codes into the photo gallery.",
        },
        solution: {
          language: "text",
          code: "TOTP enrolled, 8 recovery codes stored in manager,\nlogin: password + code -> success",
          explanation: {
            ar: "الاستعادة المصممة مسبقًا تمنع القفل والباب الخلفي معًا.",
            en: "Pre-designed recovery prevents both lockout and backdoors.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: سياسة عوامل متدرجة",
          en: "Exercise 2: tiered factor policy",
        },
        prompt: {
          ar: "اكتب سياسة عوامل لمديرين وموظفين وعملاء مع مبرر مخاطر لكل فئة.",
          en: "Write a factor policy for admins, staff, and customers with risk justification per group.",
        },
        requirements: {
          ar: ["ثلاث فئات", "عامل إلزامي وممنوع لكل", "بديل لمن بلا هاتف ذكي"],
          en: [
            "Three groups",
            "required and forbidden factor each",
            "alternative without smartphone",
          ],
        },
        hint: {
          ar: "الخطر يحدد القوة لا الراحة وحدها.",
          en: "Risk sets strength, not convenience alone.",
        },
        solution: {
          language: "text",
          code: "admins: security key only, SMS forbidden\nstaff: push+number match or TOTP\ncustomers: passkey preferred, TOTP/SMS fallback",
          explanation: {
            ar: "تدرج السياسة يوازن الأمن والقابلية.",
            en: "Tiered policy balances security and usability.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاستقلال بين أنواع العوامل هو الجوهر",
      "SMS أضعف ومفاتيح الأمان أقوى",
      "مطابقة الرقم ضد إرهاق الدفع",
      "الاستعادة تصمم مسبقًا",
      "الدعم لا يعيد تعيين بلا تحقق صارم",
    ],
    takeawaysEn: [
      "Factor-type independence is the essence",
      "SMS weakest, security keys strongest",
      "number matching against push fatigue",
      "recovery designed in advance",
      "support never resets without strict proofing",
    ],
    glossary: [
      {
        term: "TOTP",
        termAr: "رمز زمني لمرة واحدة",
        definition: {
          ar: "رمز قصير يولد من سر مشترك والوقت ويتغير كل 30 ثانية غالبًا.",
          en: "Short code generated from a shared secret and time, usually every 30 seconds.",
        },
      },
      {
        term: "MFA Fatigue",
        termAr: "إرهاق المصادقة",
        definition: {
          ar: "إغراق المستخدم بطلبات دفع حتى يوافق على طلب المهاجم.",
          en: "Flooding a user with push requests until they approve the attacker's.",
        },
      },
      {
        term: "Number Matching",
        termAr: "مطابقة الرقم",
        definition: {
          ar: "كتابة رقم معروض على شاشة الدخول داخل تطبيق المصادقة.",
          en: "Typing a number shown on the sign-in screen into the authenticator app.",
        },
      },
      {
        term: "SIM Swap",
        termAr: "تبديل الشريحة",
        definition: {
          ar: "نقل رقم الضحية لشريحة مهاجم لاعتراض رموز SMS.",
          en: "Moving a victim's number to an attacker's SIM to intercept SMS codes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "enroll TOTP: secret issued via QR, code verified -> MFA on\nlogin: password ok -> prompt TOTP 6 digits / 30s\npush fatigue defense: number matching (type 42 shown on screen)",
    quiz: [
      {
        questionAr: "أي زوج عاملان مستقلان حقًا؟",
        questionEn: "Which pair is truly two independent factors?",
        optionsAr: [
          "كلمة مرور ومفتاح أمان USB",
          "كلمة مرور وسؤال أمان",
          "رقما PIN",
          "كلمتا مرور",
        ],
        optionsEn: [
          "Password and USB security key",
          "Password and security question",
          "two PINs",
          "two passwords",
        ],
        answer: 0,
        explanationAr: "معرفة وامتلاك نوعان مستقلان.",
        explanationEn: "Knowledge and possession are independent types.",
      },
      {
        questionAr: "ضعف SMS الرئيسي:",
        questionEn: "SMS main weakness:",
        optionsAr: [
          "بطء الوصول دائمًا",
          "تبديل الشريحة واعتراض الرسائل",
          "كلفته العالية",
          "لا يعمل دوليًا",
        ],
        optionsEn: [
          "Always slow",
          "SIM swap and message interception",
          "high cost",
          "no international use",
        ],
        answer: 1,
        explanationAr: "من يسيطر على الرقم يستلم الرمز.",
        explanationEn: "Whoever controls the number receives the code.",
      },
      {
        questionAr: "دفاع إرهاق MFA الأفضل:",
        questionEn: "Best MFA fatigue defense:",
        optionsAr: [
          "طلبات دفع أكثر",
          "إلغاء MFA",
          "مطابقة رقم وسياق جهاز وموقع",
          "رمز أطول بالبريد",
        ],
        optionsEn: [
          "More push requests",
          "removing MFA",
          "Number matching with device and location context",
          "longer email code",
        ],
        answer: 2,
        explanationAr: "يربط الموافقة بجلسة الدخول الحقيقية.",
        explanationEn: "It binds approval to the real sign-in session.",
      },
      {
        questionAr: "رموز الاستعادة تحفظ:",
        questionEn: "Recovery codes should be stored:",
        optionsAr: [
          "لقطة في معرض الهاتف",
          "بجانب كلمة المرور في ملاحظة",
          "لا حاجة لحفظها",
          "خارج الجهاز في مدير كلمات مرور أو ورقة آمنة",
        ],
        optionsEn: [
          "Screenshot in phone gallery",
          "note beside password",
          "no need to store",
          "Off-device in a password manager or safe paper",
        ],
        answer: 3,
        explanationAr: "فقدان الهاتف يجب ألا يفقد الاستعادة معه.",
        explanationEn: "Losing the phone must not lose recovery with it.",
      },
    ],
  },
];
