import type { CourseLesson } from "@/data/course-types";

export const iamUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "iam-ldap-directory-services",
    titleAr:
      "LDAP وخدمات الدليل (LDAP & Directory Services): شجرة هوية وبحث وربط آمن",
    titleEn:
      "LDAP and directory services: identity tree, search, and secure bind",
    summaryAr:
      "بنية الدليل الشجرية وDN وسمات وفئات، عمليات بحث وربط، LDAPS وStartTLS، حقن LDAP ودفاعه، ومزامنة هويات من دليل إلى تطبيقات سحابية.",
    summaryEn:
      "Directory tree structure, DNs, attributes and classes, search and bind operations, LDAPS and StartTLS, LDAP injection and defense, and syncing identities from a directory to cloud apps.",
    duration: "85 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc4511",
    prerequisitesAr: [
      "متطلب سابق: دروس الهوية وSSO",
      "طرفية لاستخدام ldapsearch في مختبرك",
    ],
    prerequisitesEn: [
      "Prerequisite: identity and SSO lessons",
      "terminal for ldapsearch in your lab",
    ],
    objectivesAr: [
      "قراءة DN وشجرة دليل وسمات مدخل",
      "تنفيذ بحث LDAP بمرشحات آمنة",
      "التمييز بين ربط بسيط وSASL وLDAPS",
      "صد حقن LDAP بتهريب المدخلات",
      "تصميم مزامنة دليل لتطبيقات دون كلمات مرور زائدة",
    ],
    objectivesEn: [
      "Read DNs, directory tree, and entry attributes",
      "run LDAP searches with safe filters",
      "distinguish simple bind, SASL, and LDAPS",
      "block LDAP injection by escaping input",
      "design directory sync to apps without extra passwords",
    ],
    explanationAr: [
      "الدليل (Directory) قاعدة هوية محسنة للقراءة والبحث: شجرة مداخل (Entries) لكل مستخدم ومجموعة وجهاز، لكل مدخل اسم مميز (Distinguished Name, DN) يحدد موضعه كمسار ملف، وسمات (Attributes) كالبريد والقسم وعضويات المجموعات، وفئات كائنات تحدد سمات مسموحة.",
      "LDAP بروتوكول الوصول للدليل: ربط (Bind) للمصادقة، بحث (Search) بأساس ونطاق ومرشح، وتعديلات إدارية. تطبيقات كثيرة تتحقق من دخولك بربط باسمك أو بحث عنك ثم ربط بكلمتك، وهي ممارسة قديمة يجب أن تكون عبر قناة مشفرة دائمًا.",
      "LDAPS تشفير TLS من أول اتصال على منفذ 636، وStartTLS ترقية اتصال عادي لتشفير. ربط بسيط بكلمة مرور على قناة غير مشفرة يكشفها لكل متنصت؛ لا استثناء في شبكة داخلية يفترض أنها آمنة.",
      "حقن LDAP شقيق حقن SQL: مدخل مستخدم غير مهرب في مرشح بحث يغير منطق الاستعلام ويتجاوز مصادقة أو يكشف مداخل. الدفاع تهريب أحرف خاصة بمكتبة موثوقة وربط معاملات حيث توفر، وحساب خدمة بحث بأقل صلاحية قراءة لا مدير دليل.",
    ],
    explanationEn: [
      "A directory is an identity database optimized for reading and search: a tree of entries for each user, group, and device, each with a distinguished name (DN) locating it like a file path, attributes such as email, department, and group memberships, and object classes defining allowed attributes.",
      "LDAP is the directory access protocol: bind to authenticate, search with base, scope, and filter, and administrative modifications. Many apps verify your login by binding as you, or searching for you then binding with your password—an old practice that must always run over an encrypted channel.",
      "LDAPS is TLS from the first byte on port 636; StartTLS upgrades a plain connection to encryption. Simple bind with a password on an unencrypted channel exposes it to any eavesdropper; no exception for supposedly safe internal networks.",
      "LDAP injection is SQL injection's sibling: unescaped user input in a search filter changes query logic, bypassing authentication or revealing entries. Defense is escaping special characters with a trusted library and parameterized filters where available, plus a least-privilege read-only search service account, never a directory admin.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — البحث عن سارة في دليل المختبر",
          en: "Start here: easy scenario — finding Sara in the lab directory",
        },
        paragraphs: {
          ar: [
            "(1) يتصل مسؤول المختبر بخادم الدليل عبر LDAPS مشفر ويتحقق من شهادته.",
            "(2) يربط بحساب خدمة قراءة فقط مخصص للبحث، لا حسابه الشخصي ولا مدير الدليل.",
            "(3) يبحث بأساس dc=lab,dc=example ومرشح uid=sara.lab فيعود مدخل واحد.",
            "(4) يقرأ سماتها: الاسم والبريد والقسم وعضوية مجموعة المحاسبين، دون أي كلمة مرور معروضة.",
            "(5) عند دخول سارة لتطبيق قديم يربط التطبيق باسمها عبر LDAPS للتحقق، أو الأفضل يحوّلها لمزوّد هوية حديث ويلغي ربط كلمات المرور تدريجيًا.",
          ],
          en: [
            "(1) The lab admin connects to the directory server over encrypted LDAPS and verifies its certificate.",
            "(2) They bind with a read-only search service account, not their personal account or directory admin.",
            "(3) They search base dc=lab,dc=example with filter uid=sara.lab and get one entry back.",
            "(4) They read her attributes: name, email, department, accountants group membership—no password shown.",
            "(5) When Sara signs into a legacy app it binds as her over LDAPS to verify, or better redirects her to a modern identity provider, phasing out password binds.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ldapsearch -H ldaps://directory.lab.example -x \\\n  -D 'cn=search-svc,dc=lab,dc=example' -W \\\n  -b 'dc=lab,dc=example' '(uid=sara.lab)' cn mail department memberOf",
          explanation: {
            ar: "بحث LDAPS مشفر بحساب خدمة قراءة ومرشح محدد وسمات مطلوبة فقط.",
            en: "Encrypted LDAPS search with read-only service account, specific filter, only needed attributes.",
          },
          expectedOutput:
            "dn: uid=sara.lab,ou=people,dc=lab,dc=example\ncn: Sara Ahmed\nmail: sara@lab.example\ndepartment: Finance\nmemberOf: cn=accountants,ou=groups,dc=lab,dc=example",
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
          ar: "مزامنة الهويات وحدود الدليل الحديث",
          en: "Identity sync and modern directory limits",
        },
        paragraphs: {
          ar: [
            "الدليل غالبًا مصدر حقيقة للموظفين يزامن إلى مزوّد سحابي وتطبيقات: إنشاء وتحديث وتعطيل تلقائي عند مغادرة. المزامنة أحادية الاتجاه موثقة بمطابقة معرف ثابت، وأخطاؤها تراقب؛ تعطيل لم يصل لتطبيق واحد باب مفتوح لموظف غادر.",
            "LDAP ممتاز دليلًا وضعيف واجهة دخول حديثة: لا MFA ولا passkey في ربط بسيط. النمط الحديث: الدليل يغذي مزوّد هوية يدعم OIDC وSAML وMFA، والتطبيقات تتكلم مع المزوّد، ويبقى LDAP خلف الستار للقديم فقط بخطة إيقاف.",
          ],
          en: [
            "The directory is often the employee source of truth syncing to a cloud provider and apps: automatic create, update, and disable on departure. One-way sync documented with stable ID matching, errors monitored; a disable that never reaches one app is an open door for a departed employee.",
            "LDAP is excellent as a directory and weak as a modern login interface: no MFA or passkeys in simple bind. The modern pattern: the directory feeds an identity provider supporting OIDC, SAML, and MFA; apps talk to the provider; LDAP stays behind the curtain for legacy only, with a retirement plan.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: كيف يتحقق تطبيق من مستخدم؟",
            en: "Decision table: how should an app verify a user?",
          },
          headers: {
            ar: ["الحالة", "الطريقة", "ملاحظة"],
            en: ["Situation", "Method", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "تطبيق جديد",
                "OIDC عند مزوّد هوية",
                "MFA وpasskey وسياسة مركزية",
              ],
              cellsEn: [
                "New app",
                "OIDC at identity provider",
                "MFA, passkeys, central policy",
              ],
            },
            {
              cellsAr: [
                "تطبيق مؤسسي قائم",
                "SAML عند مزوّد هوية",
                "اتحاد معياري بسمات",
              ],
              cellsEn: [
                "Existing enterprise app",
                "SAML at identity provider",
                "Standard federation with attributes",
              ],
            },
            {
              cellsAr: [
                "تطبيق قديم لا يدعم إلا LDAP",
                "ربط LDAPS مؤقتًا",
                "خطة ترحيل ومراقبة وحساب بحث مقيد",
              ],
              cellsEn: [
                "Legacy app supporting only LDAP",
                "LDAPS bind temporarily",
                "Migration plan, monitoring, restricted search account",
              ],
            },
            {
              cellsAr: [
                "بحث سمات ومجموعات",
                "LDAP قراءة بحساب خدمة",
                "أقل صلاحية وسمات مطلوبة فقط",
              ],
              cellsEn: [
                "Attribute and group lookup",
                "LDAP read via service account",
                "Least privilege, only needed attributes",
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
          ar: "خطأ: ربط بسيط غير مشفر داخليًا",
          en: "Pitfall: unencrypted simple bind internally",
        },
        body: {
          ar: "كلمات المرور مكشوفة لأي متنصت داخلي؛ LDAPS أو StartTLS دائمًا.",
          en: "Passwords exposed to any internal eavesdropper; LDAPS or StartTLS always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حساب مدير دليل للبحث التطبيقي",
          en: "Pitfall: directory admin for app searches",
        },
        body: {
          ar: "اختراق التطبيق يصبح اختراق دليل؛ حساب قراءة مقيد بنطاق وسمات.",
          en: "App compromise becomes directory compromise; restricted read account by scope and attributes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مرشح بحث بمدخل خام",
          en: "Pitfall: search filter with raw input",
        },
        body: {
          ar: "حقن LDAP يغير منطق الاستعلام؛ هرّب بمكتبة موثوقة دائمًا.",
          en: "LDAP injection changes query logic; always escape with a trusted library.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: ابحث في مختبرك",
          en: "Exercise 1: search your lab",
        },
        prompt: {
          ar: "على دليل تجريبي نفذ بحث ldapsearch مشفرًا ووثق DN وسمات مدخل واحد.",
          en: "On a test directory run an encrypted ldapsearch and document one entry's DN and attributes.",
        },
        requirements: {
          ar: ["اتصال LDAPS", "مرشح محدد", "سمات موثقة دون أسرار"],
          en: [
            "LDAPS connection",
            "specific filter",
            "attributes documented without secrets",
          ],
        },
        hint: {
          ar: "اطلب سمات تحتاجها فقط لا كل المدخل.",
          en: "Request only attributes you need, not the whole entry.",
        },
        solution: {
          language: "bash",
          code: "ldapsearch -H ldaps://directory.lab.example -x -W \\\n  -b 'dc=lab,dc=example' '(uid=sara.lab)' cn mail",
          explanation: {
            ar: "البحث المقيد عادة تشغيلية آمنة.",
            en: "Restricted search is a safe operational habit.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خطة ترحيل ربط",
          en: "Exercise 2: bind migration plan",
        },
        prompt: {
          ar: "صمم خطة نقل ثلاثة تطبيقات ربط LDAP إلى OIDC أو SAML بترتيب مخاطر.",
          en: "Design a plan moving three LDAP-bind apps to OIDC or SAML in risk order.",
        },
        requirements: {
          ar: ["جرد تطبيقات", "بديل لكل", "جدول ومراقبة ربط متبقٍّ"],
          en: [
            "App inventory",
            "replacement each",
            "schedule and remaining-bind monitoring",
          ],
        },
        hint: {
          ar: "الأكثر حساسية والأكثر مستخدمين أولًا.",
          en: "Most sensitive and most used first.",
        },
        solution: {
          language: "text",
          code: "payroll -> SAML now, wiki -> OIDC next,\nlegacy tool -> LDAPS restricted + retirement date",
          explanation: {
            ar: "القديم يدار بخطة إيقاف لا قبول أبدي.",
            en: "Legacy is managed with a retirement plan, not eternal acceptance.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الدليل شجرة مداخل بـDN وسمات",
      "ربط وبحث عبر LDAPS دائمًا",
      "حقن LDAP يصد بالتهريب وحساب بحث مقيد",
      "الدليل مصدر حقيقة يزامن ويعطل تلقائيًا",
      "الدخول الحديث عند مزوّد لا ربط كلمة مرور",
    ],
    takeawaysEn: [
      "Directory is a tree of entries with DNs and attributes",
      "bind and search always over LDAPS",
      "LDAP injection blocked by escaping and restricted search accounts",
      "directory as source of truth syncing and auto-disabling",
      "modern login at a provider, not password bind",
    ],
    glossary: [
      {
        term: "Distinguished Name (DN)",
        termAr: "الاسم المميز",
        definition: {
          ar: "مسار مدخل فريد في شجرة الدليل يحدد موضعه.",
          en: "Unique entry path in the directory tree locating it.",
        },
      },
      {
        term: "Bind",
        termAr: "الربط",
        definition: {
          ar: "مصادقة اتصال LDAP بهوية وكلمة مرور أو شهادة.",
          en: "Authenticating an LDAP connection with identity and password or certificate.",
        },
      },
      {
        term: "LDAPS",
        termAr: "LDAP المشفر",
        definition: {
          ar: "LDAP داخل TLS من أول اتصال غالبًا على منفذ 636.",
          en: "LDAP inside TLS from the first byte, usually port 636.",
        },
      },
      {
        term: "LDAP Injection",
        termAr: "حقن LDAP",
        definition: {
          ar: "تغيير منطق مرشح بحث بمدخل غير مهرب.",
          en: "Changing search filter logic with unescaped input.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "ldapsearch -H ldaps://directory.lab.example -x \\\n  -D 'cn=search-svc,dc=lab,dc=example' -W \\\n  -b 'dc=lab,dc=example' '(uid=sara.lab)' cn mail department memberOf",
    quiz: [
      {
        questionAr: "DN يحدد:",
        questionEn: "A DN identifies:",
        optionsAr: [
          "موضع مدخل فريدًا في شجرة الدليل",
          "كلمة مرور المستخدم",
          "عنوان خادم",
          "نطاق OAuth",
        ],
        optionsEn: [
          "An entry's unique place in the directory tree",
          "User password",
          "server address",
          "OAuth scope",
        ],
        answer: 0,
        explanationAr: "كمسار ملف داخل الشجرة.",
        explanationEn: "Like a file path in the tree.",
      },
      {
        questionAr: "ربط بسيط يجب أن يكون:",
        questionEn: "Simple bind must be:",
        optionsAr: [
          "داخليًا بلا تشفير",
          "عبر LDAPS أو StartTLS مشفر دائمًا",
          "بلا كلمة مرور",
          "بحساب مدير",
        ],
        optionsEn: [
          "Unencrypted internally",
          "Always over encrypted LDAPS or StartTLS",
          "without password",
          "as admin",
        ],
        answer: 1,
        explanationAr: "الكلمة تعبر القناة في الربط البسيط.",
        explanationEn: "The password crosses the channel in simple bind.",
      },
      {
        questionAr: "حساب بحث تطبيق في الدليل يكون:",
        questionEn: "An app's directory search account should be:",
        optionsAr: [
          "مدير دليل كامل",
          "حساب موظف شخصي",
          "قراءة مقيدة بنطاق وسمات مطلوبة",
          "بلا كلمة مرور",
        ],
        optionsEn: [
          "Full directory admin",
          "personal employee account",
          "Restricted read by scope and needed attributes",
          "passwordless",
        ],
        answer: 2,
        explanationAr: "اختراق التطبيق لا يصبح اختراق دليل.",
        explanationEn: "App compromise must not become directory compromise.",
      },
      {
        questionAr: "حقن LDAP يصد أساسًا بـ:",
        questionEn: "LDAP injection is mainly blocked by:",
        optionsAr: [
          "تشفير القرص",
          "MFA",
          "عنوان إعادة توجيه",
          "تهريب مدخلات المرشح بمكتبة موثوقة",
        ],
        optionsEn: [
          "Disk encryption",
          "MFA",
          "redirect URI",
          "Escaping filter input with a trusted library",
        ],
        answer: 3,
        explanationAr: "المدخل بيانات لا منطق استعلام.",
        explanationEn: "Input is data, not query logic.",
      },
    ],
  },
  {
    slug: "iam-kerberos-tickets",
    titleAr:
      "Kerberos في سياق الهوية (Kerberos): تذاكر ومفاتيح ودخول شبكي دون كلمات مرور متجولة",
    titleEn:
      "Kerberos in identity context: tickets, keys, and network sign-in without roaming passwords",
    summaryAr:
      "مركز توزيع مفاتيح وتذكرة منح تذاكر وتذاكر خدمة، تدفق دخول ويندوز شبكي، أسماء خدمة SPN، هجمات تذاكر دفاعيًا بلا تنفيذ، وتحصين تشفير وتوقيت وحسابات خدمة.",
    summaryEn:
      "Key distribution center, ticket-granting tickets and service tickets, Windows network sign-in flow, SPNs, ticket attacks defensively without execution, and hardening encryption, time, and service accounts.",
    duration: "85 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc4120",
    prerequisitesAr: [
      "متطلب سابق: درس LDAP والدليل",
      "أساسيات تشفير متماثل مفيدة",
    ],
    prerequisitesEn: [
      "Prerequisite: LDAP directory lesson",
      "symmetric encryption basics help",
    ],
    objectivesAr: [
      "تسمية أطراف Kerberos وتذاكره",
      "تتبع دخول شبكي من TGT إلى تذكرة خدمة",
      "شرح SPN وحسابات خدمة",
      "فهم هجمات تذاكر دفاعيًا وكشفها",
      "تحصين تشفير AES وتزامن وقت وعمر تذاكر",
    ],
    objectivesEn: [
      "Name Kerberos parties and tickets",
      "trace network sign-in from TGT to service ticket",
      "explain SPNs and service accounts",
      "understand ticket attacks defensively and their detection",
      "harden AES encryption, time sync, and ticket lifetimes",
    ],
    explanationAr: [
      "Kerberos بروتوكول مصادقة شبكي قديم موثوق ما زال قلب دخول Windows وActive Directory: بدل إرسال كلمة مرورك لكل خدمة، يثبت مركز توزيع المفاتيح (KDC) هويتك مرة ويصدر تذاكر مشفرة تقدمها للخدمات. كلمة المرور لا تتجول في الشبكة.",
      "عند الدخول تحصل على تذكرة منح تذاكر (TGT) مشفرة بمفتاح مشتق من كلمتك بعد تحقق، صالحة ساعات. عند فتح خدمة تقدم TGT لخدمة منح التذاكر فتحصل تذكرة خدمة (Service Ticket) مشفرة بمفتاح حساب الخدمة، تقدمها للخدمة فتفكها وتثق بهويتك دون اتصال بالمركز كل مرة.",
      "اسم رئيسي للخدمة (SPN) يربط خدمة بحسابها في الدليل، مثل خدمة ملفات على خادم. حساب خدمة بكلمة ضعيفة وتشفير قديم هدف كلاسيكي: تذكرة خدمته قد تُكسر دون اتصال إن كانت كلمته ضعيفة، لذا كلمات خدمة طويلة عشوائية مُدارة وتشفير AES حديث.",
      "دفاعيًا تعرف أسماء هجمات التذاكر لتكشفها لا لتنفذها: سرقة تذاكر وإعادة استخدام، تزوير تذكرة ذهبية بمفتاح حساب krbtgt، وكسر تذاكر خدمة ضعيفة. دفاعها حماية متحكمات نطاق ومفاتيح krbtgt وتدويرها مرتين عند اشتباه، وكشف تذاكر شاذة العمر أو التشفير، وأقل امتياز. التنفيذ خارج مختبر مصرح محظور تمامًا.",
    ],
    explanationEn: [
      "Kerberos is a venerable trusted network authentication protocol still at the heart of Windows and Active Directory sign-in: instead of sending your password to every service, a key distribution center (KDC) proves your identity once and issues encrypted tickets you present to services. The password never roams the network.",
      "At sign-in you receive a ticket-granting ticket (TGT) encrypted with a key derived from your password after verification, valid for hours. Opening a service, you present the TGT to the ticket-granting service and receive a service ticket encrypted with the service account's key; the service decrypts it and trusts your identity without contacting the center each time.",
      "A service principal name (SPN) binds a service to its directory account, such as a file service on a server. A service account with a weak password and legacy encryption is a classic target: its service ticket may be cracked offline if the password is weak, hence long random managed service passwords and modern AES encryption.",
      "Defensively, know ticket attack names to detect, not execute: ticket theft and reuse, golden ticket forgery with the krbtgt account key, and cracking weak service tickets. Defense is protecting domain controllers and krbtgt keys, rotating them twice on suspicion, detecting anomalous ticket lifetimes or encryption, and least privilege. Execution outside an authorized lab is strictly forbidden.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — سارة تدخل محطة عملها وتفتح ملفات الشبكة",
          en: "Start here: easy scenario — Sara signs into her workstation and opens network files",
        },
        paragraphs: {
          ar: [
            "(1) تدخل سارة كلمة مرورها على محطة منضمة لنطاق المختبر فتطلب من KDC تذكرة منح تذاكر.",
            "(2) يتحقق المركز ويعيد TGT مشفرة لا تفتح إلا بمفتاح مشتق من كلمتها، فتفكها محطتها وتحتفظ بها بذاكرة آمنة.",
            "(3) تفتح مشاركة ملفات فتقدم المحطة TGT وتطلب تذكرة لخدمة الملفات باسمها الرئيسي SPN.",
            "(4) يعيد المركز تذكرة خدمة مشفرة بمفتاح حساب خدمة الملفات، تقدمها المحطة للخادم.",
            "(5) يفك الخادم التذكرة بمفتاحه فيثق أنها سارة ويفحص صلاحيات ملفاتها؛ لم ترسل كلمتها لأي خدمة.",
          ],
          en: [
            "(1) Sara enters her password on a lab-domain workstation, which requests a ticket-granting ticket from the KDC.",
            "(2) The center verifies and returns a TGT encrypted so only a key derived from her password opens it; her workstation decrypts and holds it in protected memory.",
            "(3) She opens a file share; the workstation presents the TGT and requests a ticket for the file service by its SPN.",
            "(4) The center returns a service ticket encrypted with the file service account's key; the workstation presents it to the server.",
            "(5) The server decrypts with its key, trusts she is Sara, and checks her file permissions; her password was sent to no service.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "klist\n# Cached Tickets: (2)\n#  Server: krbtgt/LAB.EXAMPLE @ LAB.EXAMPLE\n#  KerbTicket Encryption Type: AES-256-CTS-HMAC-SHA1-96\n#  Server: cifs/files.lab.example @ LAB.EXAMPLE\n#  KerbTicket Encryption Type: AES-256-CTS-HMAC-SHA1-96",
          explanation: {
            ar: "عرض تذاكر مخزنة على محطة مختبر: TGT وتذكرة خدمة ملفات بتشفير AES.",
            en: "Listing cached tickets on a lab workstation: TGT and file service ticket with AES encryption.",
          },
          expectedOutput:
            "2 cached tickets · AES-256 · krbtgt + cifs/files.lab.example",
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
          ar: "تحصين Kerberos تشغيليًا",
          en: "Hardening Kerberos operationally",
        },
        paragraphs: {
          ar: [
            "الوقت المتزامن شرط: تذاكر بصلاحيات زمنية وانحراف ساعة يفشل الدخول ويشوش الكشف؛ مزامنة وقت موثوقة لكل متحكم ومحطة. عمر TGT ساعات معقولة لا أيام، وتجديد مضبوط، وتشفير AES فقط وإيقاف قديم ضعيف حيث أمكن بعد جرد توافق.",
            "حسابات خدمة مُدارة جماعيًا (gMSA) بكلمات طويلة تدور تلقائيًا تلغي كلمات خدمة بشرية ضعيفة. حماية متحكمات النطاق كأصول تاجية: لا تصفح ولا بريد عليها، وصول إداري مقيد ومراقب، ونسخ احتياطي مجرب. من يملك متحكم نطاق يملك الهوية كلها.",
          ],
          en: [
            "Synchronized time is mandatory: tickets carry validity windows and clock skew breaks sign-in and confuses detection; trusted time sync for every controller and workstation. TGT lifetime of reasonable hours, not days, controlled renewal, AES-only encryption retiring weak legacy where compatibility inventory allows.",
            "Group managed service accounts (gMSA) with long auto-rotating passwords eliminate weak human-set service passwords. Protect domain controllers as crown jewels: no browsing or mail on them, restricted monitored admin access, tested backups. Whoever owns a domain controller owns all identity.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: تحصين Kerberos بالأولوية",
            en: "Decision table: Kerberos hardening by priority",
          },
          headers: {
            ar: ["الإجراء", "يعالج", "ملاحظة"],
            en: ["Action", "Addresses", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "حسابات خدمة مُدارة gMSA",
                "كلمات خدمة ضعيفة قابلة للكسر",
                "تدوير تلقائي طويل عشوائي",
              ],
              cellsEn: [
                "Managed service accounts gMSA",
                "Weak crackable service passwords",
                "Long random auto-rotation",
              ],
            },
            {
              cellsAr: [
                "AES فقط وإيقاف تشفير قديم",
                "كسر أسرع وتوافق خطر",
                "جرد توافق قبل الإيقاف",
              ],
              cellsEn: [
                "AES only, retire legacy encryption",
                "Faster cracking, risky compatibility",
                "Inventory compatibility first",
              ],
            },
            {
              cellsAr: [
                "عمر TGT ساعات لا أيام",
                "سرقة تذكرة طويلة الأثر",
                "موازنة راحة ومخاطر",
              ],
              cellsEn: [
                "TGT lifetime hours not days",
                "Long-impact ticket theft",
                "Balance convenience and risk",
              ],
            },
            {
              cellsAr: [
                "حماية متحكمات ومفتاح krbtgt",
                "تزوير تذاكر شامل",
                "تدوير مرتين عند اشتباه اختراق",
              ],
              cellsEn: [
                "Protect controllers and krbtgt key",
                "Wholesale ticket forgery",
                "Rotate twice on suspected compromise",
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
          ar: "خطأ: كلمة حساب خدمة بشرية قصيرة",
          en: "Pitfall: short human-set service account password",
        },
        body: {
          ar: "تذكرة خدمتها قد تكسر دون اتصال؛ gMSA أو كلمة عشوائية طويلة مدارة.",
          en: "Its service ticket may crack offline; use gMSA or long managed random password.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشفير قديم مفعّل بلا جرد",
          en: "Pitfall: legacy encryption enabled without inventory",
        },
        body: {
          ar: "يبقي سطح كسر أسرع؛ اجرُد التوافق ثم أوقف تدريجيًا.",
          en: "Keeps faster-cracking surface; inventory compatibility then retire gradually.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متحكم نطاق يستخدم كمحطة يومية",
          en: "Pitfall: domain controller used as daily workstation",
        },
        body: {
          ar: "اختراقه اختراق هوية شامل؛ عزل ووصول مقيد مراقب.",
          en: "Its compromise is total identity compromise; isolate with restricted monitored access.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اعرض تذاكرك التجريبية",
          en: "Exercise 1: list your test tickets",
        },
        prompt: {
          ar: "على محطة مختبر منضمة لنطاق تجريبي اعرض klist ووثق TGT وتذكرة خدمة وتشفيرهما.",
          en: "On a lab workstation joined to a test domain, run klist and document the TGT, a service ticket, and their encryption.",
        },
        requirements: {
          ar: ["مخرجات موثقة", "تمييز TGT عن خدمة", "نوع تشفير محدد"],
          en: [
            "Output documented",
            "TGT distinguished from service ticket",
            "encryption type identified",
          ],
        },
        hint: {
          ar: "لا تعرض تذاكر بيئة عمل حقيقية في تمرين.",
          en: "Never expose real work environment tickets in an exercise.",
        },
        solution: {
          language: "powershell",
          code: "klist\n# identify krbtgt ticket and one service ticket",
          explanation: {
            ar: "رؤية التذاكر تجعل البروتوكول ملموسًا.",
            en: "Seeing tickets makes the protocol tangible.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: جرد حسابات خدمة",
          en: "Exercise 2: service account inventory",
        },
        prompt: {
          ar: "صمم جدول جرد حسابات خدمة مختبر: SPN وعمر كلمة وتشفير وخطة gMSA.",
          en: "Design a lab service-account inventory table: SPN, password age, encryption, gMSA plan.",
        },
        requirements: {
          ar: ["أعمدة كاملة", "أولوية ترحيل", "مالك لكل حساب"],
          en: ["Complete columns", "migration priority", "owner per account"],
        },
        hint: {
          ar: "الأقدم كلمة والأضعف تشفيرًا أولًا.",
          en: "Oldest password and weakest encryption first.",
        },
        solution: {
          language: "text",
          code: "svc-files | cifs/files | pwd 900d | AES | migrate gMSA Q1",
          explanation: {
            ar: "الجرد قبل التحصين دائمًا.",
            en: "Inventory before hardening, always.",
          },
        },
      },
    ],
    takeawaysAr: [
      "KDC يصدر TGT ثم تذاكر خدمة دون تجول كلمة المرور",
      "SPN يربط خدمة بحسابها",
      "حسابات خدمة مدارة وتشفير AES",
      "وقت متزامن وعمر تذاكر معقول",
      "متحكمات النطاق أصول تاجية",
    ],
    takeawaysEn: [
      "KDC issues TGT then service tickets without password roaming",
      "SPN binds service to account",
      "managed service accounts and AES encryption",
      "synchronized time and sane ticket lifetimes",
      "domain controllers are crown jewels",
    ],
    glossary: [
      {
        term: "KDC",
        termAr: "مركز توزيع المفاتيح",
        definition: {
          ar: "خادم Kerberos يصادق ويصدر تذاكر مشفرة.",
          en: "Kerberos server authenticating and issuing encrypted tickets.",
        },
      },
      {
        term: "TGT",
        termAr: "تذكرة منح التذاكر",
        definition: {
          ar: "تذكرة دخول أولى تقدم لطلب تذاكر خدمة دون كلمة مرور.",
          en: "Initial sign-in ticket presented to request service tickets without password.",
        },
      },
      {
        term: "SPN",
        termAr: "الاسم الرئيسي للخدمة",
        definition: {
          ar: "معرف يربط خدمة شبكية بحسابها في الدليل.",
          en: "Identifier binding a network service to its directory account.",
        },
      },
      {
        term: "gMSA",
        termAr: "حساب خدمة مُدار جماعيًا",
        definition: {
          ar: "حساب خدمة بكلمة طويلة تدور تلقائيًا بإدارة النظام.",
          en: "Service account with long automatically rotated password managed by the system.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "klist\n# Cached Tickets: (2)\n#  Server: krbtgt/LAB.EXAMPLE @ LAB.EXAMPLE\n#  KerbTicket Encryption Type: AES-256-CTS-HMAC-SHA1-96\n#  Server: cifs/files.lab.example @ LAB.EXAMPLE\n#  KerbTicket Encryption Type: AES-256-CTS-HMAC-SHA1-96",
    quiz: [
      {
        questionAr: "TGT تستخدم لطلب:",
        questionEn: "The TGT is used to request:",
        optionsAr: [
          "تذاكر خدمة دون إعادة كلمة المرور",
          "كلمة مرور جديدة",
          "شهادة TLS",
          "عنوان IP",
        ],
        optionsEn: [
          "Service tickets without re-entering the password",
          "New password",
          "TLS certificate",
          "IP address",
        ],
        answer: 0,
        explanationAr: "هي إثبات الدخول الأول عند المركز.",
        explanationEn: "It is proof of initial sign-in at the center.",
      },
      {
        questionAr: "تذكرة خدمة مشفرة بمفتاح:",
        questionEn: "A service ticket is encrypted with the key of:",
        optionsAr: [
          "المستخدم وحده",
          "حساب الخدمة المقصودة",
          "المتصفح",
          "أي خادم",
        ],
        optionsEn: [
          "User alone",
          "The target service account",
          "browser",
          "any server",
        ],
        answer: 1,
        explanationAr: "الخدمة تفكها بمفتاحها فتثق بالهوية.",
        explanationEn:
          "The service decrypts with its key and trusts the identity.",
      },
      {
        questionAr: "حساب خدمة ضعيف الكلمة خطر لأن:",
        questionEn: "Weak service account password is dangerous because:",
        optionsAr: [
          "يبطئ الدخول",
          "يغير SPN",
          "تذكرة خدمته قد تكسر دون اتصال",
          "يلغي الوقت",
        ],
        optionsEn: [
          "Slows sign-in",
          "changes SPN",
          "Its service ticket may be cracked offline",
          "cancels time",
        ],
        answer: 2,
        explanationAr: "كلمة طويلة مدارة أو gMSA هو الدفاع.",
        explanationEn: "Long managed password or gMSA is the defense.",
      },
      {
        questionAr: "انحراف ساعة محطة عن المركز يسبب:",
        questionEn: "Workstation clock skew from the center causes:",
        optionsAr: [
          "تشفيرًا أقوى",
          "تذاكر أطول",
          "إلغاء MFA",
          "فشل تحقق تذاكر زمنية الصلاحية",
        ],
        optionsEn: [
          "Stronger encryption",
          "longer tickets",
          "MFA removal",
          "Failure validating time-bound tickets",
        ],
        answer: 3,
        explanationAr: "الوقت جزء من أمن Kerberos.",
        explanationEn: "Time is part of Kerberos security.",
      },
    ],
  },
  {
    slug: "iam-active-directory-entra-id",
    titleAr:
      "أمن Active Directory وMicrosoft Entra ID: مدخل عملي للهوية المؤسسية الحديثة",
    titleEn:
      "Active Directory and Microsoft Entra ID security: a practical intro to modern enterprise identity",
    summaryAr:
      "مدخل مؤسسي: غابة ونطاق ووحدات تنظيمية ومجموعات وسياسات مجموعة في AD، ومستأجر Entra ID وأدوار ووصول مشروط ومزامنة هجينة، وأخطاء امتياز قاتلة وتحصين طبقي.",
    summaryEn:
      "Enterprise intro: forest, domain, organizational units, groups, and group policy in AD; Entra ID tenant, roles, conditional access, and hybrid sync; fatal privilege mistakes and tiered hardening.",
    duration: "85 دقيقة",
    source: "https://learn.microsoft.com/en-us/entra/identity/",
    prerequisitesAr: [
      "متطلب سابق: درسا LDAP وKerberos",
      "هذا مدخل لا بديل عن كورس Windows وAD المتخصص",
    ],
    prerequisitesEn: [
      "Prerequisite: LDAP and Kerberos lessons",
      "this is an intro, not a substitute for a specialized Windows and AD course",
    ],
    objectivesAr: [
      "رسم بنية غابة ونطاق ووحدات ومجموعات AD",
      "شرح سياسات مجموعة وترتيب تطبيقها",
      "وصف مستأجر Entra ID وأدواره ووصوله المشروط",
      "تصميم مزامنة هجينة آمنة",
      "تجنب أخطاء امتياز وتحصين بطبقات إدارية",
    ],
    objectivesEn: [
      "Map AD forest, domain, units, and groups",
      "explain group policy and application order",
      "describe an Entra ID tenant, roles, and conditional access",
      "design secure hybrid sync",
      "avoid privilege mistakes and harden with administrative tiers",
    ],
    explanationAr: [
      "Active Directory خدمة دليل Microsoft داخل الشبكات: غابة (Forest) حد ثقة أعلى، نطاقات (Domains) داخلها، وحدات تنظيمية (OUs) ترتب الحسابات والأجهزة، مجموعات تمنح صلاحيات، ومتحكمات نطاق تصادق بـKerberos وتخزن الدليل. سياسات مجموعة (Group Policy) تفرض إعدادات أمان على أجهزة ومستخدمين بحسب موضعهم وربط السياسات.",
      "Microsoft Entra ID هوية سحابية بمستأجر (Tenant) خاص بالمنظمة: مستخدمون ومجموعات وأدوار إدارية وتطبيقات مسجلة ووصول مشروط يقرر بحسب جهاز وموقع وخطر، وMFA وpasskeys وحوكمة ومراجعات. كثير من المنظمات هجينة: AD محلي يزامن هويات إلى Entra ID فيدخل الموظف مرة واحدة للسحابة والمحلي.",
      "أخطاء امتياز قاتلة: مدير نطاق يستخدم بريده اليومي بحسابه المميز، حسابات خدمة بصلاحيات مدير، مجموعات واسعة بلا مالك، وحسابات قديمة لم تغادر. التحصين الطبقي يفصل إدارة الهوية عن الخوادم عن محطات العمل، وحسابات إدارية منفصلة بأقل امتياز ووصول عند الحاجة مؤقتًا.",
      "المزامنة الهجينة قناة ثقة حساسة: خادم مزامنة مخترق جسر بين عالمين. حمايته كمتحكم نطاق، وحساب مزامنة مقيد، ومراقبة تغييرات، وخطة قطع وفصل عند حادثة. الهوية الحديثة لا تلغي القديمة فورًا بل تحكمها وتنقلها تدريجيًا.",
    ],
    explanationEn: [
      "Active Directory is Microsoft's on-network directory service: a forest is the top trust boundary, domains inside it, organizational units arranging accounts and devices, groups granting permissions, and domain controllers authenticating with Kerberos and storing the directory. Group Policy enforces security settings on devices and users by their placement and policy links.",
      "Microsoft Entra ID is cloud identity with an organization tenant: users, groups, administrative roles, registered applications, conditional access deciding by device, location, and risk, plus MFA, passkeys, governance, and reviews. Many organizations are hybrid: on-premises AD syncs identities to Entra ID so employees sign in once to cloud and local.",
      "Fatal privilege mistakes: a domain admin reading daily mail with the privileged account, service accounts with admin rights, ownerless broad groups, and stale accounts of departed staff. Tiered hardening separates identity administration from servers from workstations, with separate admin accounts, least privilege, and just-in-time temporary access.",
      "Hybrid sync is a sensitive trust channel: a compromised sync server bridges two worlds. Protect it like a domain controller, restrict the sync account, monitor changes, and plan cut-off and separation during an incident. Modern identity does not instantly erase legacy; it governs and gradually migrates it.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل — موظفة جديدة من AD إلى السحابة",
          en: "Start here: easy scenario — a new employee from AD to cloud",
        },
        paragraphs: {
          ar: [
            "(1) تنشئ الموارد البشرية حساب سارة في وحدة تنظيمية للمالية داخل نطاق المختبر، وتضيفها لمجموعة محاسبين.",
            "(2) تطبق سياسات مجموعة على محطتها: قفل شاشة وتشفير قرص وحظر USB غير مدار.",
            "(3) تزامن المزامنة الهجينة حسابها إلى مستأجر Entra ID بمعرف ثابت ومجموعاتها.",
            "(4) تدخل سارة بريدًا سحابيًا بpasskey ووصول مشروط يتحقق من جهازها المدارة وموقعها.",
            "(5) عند مغادرتها يعطل حسابها في المصدر فينتقل التعطيل للمزامنة والتطبيقات، وتراجع عضوياتها في مراجعة وصول دورية.",
          ],
          en: [
            "(1) HR creates Sara's account in a finance organizational unit in the lab domain and adds her to the accountants group.",
            "(2) Group policies apply to her workstation: screen lock, disk encryption, unmanaged USB blocked.",
            "(3) Hybrid sync carries her account to the Entra ID tenant with stable ID and groups.",
            "(4) Sara signs into cloud mail with a passkey while conditional access checks her managed device and location.",
            "(5) When she leaves, disabling her account at the source propagates through sync to apps, and her memberships are checked in periodic access reviews.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "Get-ADUser sara.lab -Properties Department, MemberOf\n# Department : Finance\n# MemberOf   : CN=accountants,OU=Groups,DC=lab,DC=example\nGet-ADGroupMember accountants | Select-Object Name\n# Sara Ahmed",
          explanation: {
            ar: "استعلام دليل مختبر عن مستخدم ومجموعته بأدوات AD الرسمية.",
            en: "Querying a lab directory user and group with official AD tools.",
          },
          expectedOutput: "sara.lab · Finance · member of accountants",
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
          ar: "طبقات إدارية ووصول عند الحاجة",
          en: "Administrative tiers and just-in-time access",
        },
        paragraphs: {
          ar: [
            "النموذج الطبقي: طبقة هوية (متحكمات ومزامنة) لا تدخل من محطات عادية، طبقة خوادم تدير خوادم فقط، طبقة محطات تدير أجهزة مستخدمين. حساب إداري مسروق من طبقة دنيا لا يصعد تلقائيًا لطبقة الهوية. محطات إدارة مخصصة مقيدة تقلل سرقة بيانات اعتماد مميزة.",
            "الوصول عند الحاجة (Just-In-Time) يمنح دورًا مميزًا لساعات بطلب وموافقة وسبب، ثم ينتهي تلقائيًا. في Entra ID تديره إدارة هوية مميزة PIM. امتياز دائم صامت هو الهدف المفضل للمهاجم؛ امتياز مؤقت موثق يصغر النافذة ويرفع الكشف.",
          ],
          en: [
            "Tiered model: identity tier (controllers and sync) never administered from ordinary workstations, server tier managing servers only, workstation tier managing user devices. An admin account stolen from a lower tier does not automatically climb to the identity tier. Dedicated restricted admin workstations reduce privileged credential theft.",
            "Just-in-time access grants a privileged role for hours with request, approval, and reason, then expires automatically. In Entra ID, Privileged Identity Management (PIM) runs it. Silent permanent privilege is the attacker's favorite target; temporary documented privilege shrinks the window and raises detection.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: AD أم Entra ID أم هجين؟",
            en: "Decision table: AD, Entra ID, or hybrid?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "ملاحظة"],
            en: ["Situation", "Choice", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "شركة سحابية جديدة بلا خوادم محلية",
                "Entra ID فقط",
                "أبسط تشغيل ووصول مشروط كامل",
              ],
              cellsEn: [
                "New cloud company, no local servers",
                "Entra ID only",
                "Simplest operations, full conditional access",
              ],
            },
            {
              cellsAr: [
                "مصنع وتطبيقات محلية قديمة",
                "هجين مزامنة",
                "AD محلي يغذي سحابة بخطة نقل",
              ],
              cellsEn: [
                "Factory and legacy local apps",
                "Hybrid sync",
                "Local AD feeds cloud with migration plan",
              ],
            },
            {
              cellsAr: [
                "أجهزة محلية وسياسات مجموعة عميقة",
                "AD مع مزامنة",
                "GPO تبقى محلية والهوية سحابية",
              ],
              cellsEn: [
                "Local devices, deep group policy",
                "AD with sync",
                "GPO stays local, identity goes cloud",
              ],
            },
            {
              cellsAr: [
                "حسابات مميزة بأي نموذج",
                "PIM وطبقات وحسابات منفصلة",
                "امتياز مؤقت موثق لا دائم",
              ],
              cellsEn: [
                "Privileged accounts in any model",
                "PIM, tiers, separate accounts",
                "Temporary documented privilege, never permanent",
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
          ar: "خطأ: مدير نطاق للبريد اليومي",
          en: "Pitfall: domain admin for daily mail",
        },
        body: {
          ar: "تصيد واحد يسرق مملكة الهوية؛ حساب يومي وآخر إداري منفصلان تمامًا.",
          en: "One phish steals the identity kingdom; daily and admin accounts fully separate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خادم مزامنة بلا حماية متحكم",
          en: "Pitfall: sync server without controller-grade protection",
        },
        body: {
          ar: "جسر ثقة بين محلي وسحابة؛ حماية ومراقبة كمتحكم نطاق.",
          en: "Trust bridge between local and cloud; protect and monitor like a domain controller.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مجموعات واسعة بلا مالك",
          en: "Pitfall: broad ownerless groups",
        },
        body: {
          ar: "عضويات تتراكم ولا تراجع؛ مالك ومراجعة دورية وانتهاء عضوية.",
          en: "Memberships accumulate unreviewed; owner, periodic review, membership expiry.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: ارسم بنية مختبر",
          en: "Exercise 1: map a lab structure",
        },
        prompt: {
          ar: "ارسم غابة ونطاقًا ووحدات ومجموعات لشركة تجريبية 100 موظف وحدد موضع سياسات الأمان.",
          en: "Draw forest, domain, units, and groups for a 100-employee test company and place security policies.",
        },
        requirements: {
          ar: ["رسم أو جدول بنية", "مجموعات بمالكين", "سياستان أمان بموضع ربط"],
          en: [
            "Structure diagram or table",
            "groups with owners",
            "two security policies with link placement",
          ],
        },
        hint: {
          ar: "الوحدة التنظيمية للإدارة والسياسة والمجموعة للصلاحية.",
          en: "Units are for management and policy, groups for permission.",
        },
        solution: {
          language: "text",
          code: "OU=Finance -> GPO screen-lock\nGroup accountants -> payroll read",
          explanation: {
            ar: "فصل التنظيم عن الصلاحية يمنع فوضى لاحقة.",
            en: "Separating organization from permission prevents later chaos.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خطة امتياز مؤقت",
          en: "Exercise 2: temporary privilege plan",
        },
        prompt: {
          ar: "صمم وصولًا عند الحاجة لمديري Entra ID: طلب وموافقة ومدة وتنبيه ومراجعة.",
          en: "Design just-in-time access for Entra ID admins: request, approval, duration, alerting, review.",
        },
        requirements: {
          ar: [
            "أدوار مؤهلة لا دائمة",
            "مدة قصوى",
            "موافق ثانٍ للأخطر",
            "سجل تدقيق",
          ],
          en: [
            "Eligible not permanent roles",
            "maximum duration",
            "second approver for riskiest",
            "audit log",
          ],
        },
        hint: {
          ar: "الامتياز الدائم استثناء مبرر لا قاعدة.",
          en: "Permanent privilege is a justified exception, not the rule.",
        },
        solution: {
          language: "text",
          code: "eligible Global Admin, activate 4h with ticket+approval,\nalert security team, monthly review",
          explanation: {
            ar: "نافذة امتياز صغيرة موثقة أأمن بكثير.",
            en: "A small documented privilege window is far safer.",
          },
        },
      },
    ],
    takeawaysAr: [
      "AD دليل محلي بغابة ووحدات ومجموعات وسياسات",
      "Entra ID هوية سحابية بوصول مشروط وحوكمة",
      "الهجين مزامنة حساسة تحمى كمتحكم",
      "طبقات إدارية وحسابات منفصلة",
      "امتياز عند الحاجة مؤقت موثق",
    ],
    takeawaysEn: [
      "AD is local directory with forest, units, groups, policies",
      "Entra ID is cloud identity with conditional access and governance",
      "hybrid sync is sensitive, protected like a controller",
      "administrative tiers and separate accounts",
      "just-in-time documented privilege",
    ],
    glossary: [
      {
        term: "Forest",
        termAr: "الغابة",
        definition: {
          ar: "حد ثقة أعلى في Active Directory يضم نطاقات.",
          en: "Top trust boundary in Active Directory containing domains.",
        },
      },
      {
        term: "Organizational Unit",
        termAr: "الوحدة التنظيمية",
        definition: {
          ar: "حاوية ترتيب وإدارة وسياسات داخل نطاق AD.",
          en: "Container for organization, management, and policy inside an AD domain.",
        },
      },
      {
        term: "Tenant",
        termAr: "المستأجر",
        definition: {
          ar: "مساحة منظمة معزولة في Entra ID بهوياتها وتطبيقاتها.",
          en: "Isolated organization space in Entra ID with its identities and apps.",
        },
      },
      {
        term: "PIM",
        termAr: "إدارة الهوية المميزة",
        definition: {
          ar: "تفعيل أدوار مميزة مؤقتًا بطلب وموافقة في Entra ID.",
          en: "Temporary privileged role activation with request and approval in Entra ID.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Get-ADUser sara.lab -Properties Department, MemberOf\n# Department : Finance\n# MemberOf   : CN=accountants,OU=Groups,DC=lab,DC=example\nGet-ADGroupMember accountants | Select-Object Name\n# Sara Ahmed",
    quiz: [
      {
        questionAr: "الوحدة التنظيمية في AD تستخدم أساسًا لـ:",
        questionEn: "An organizational unit in AD is mainly for:",
        optionsAr: [
          "ترتيب الحسابات وتطبيق سياسات مجموعة",
          "منح صلاحية ملف مباشرة",
          "تشفير تذاكر",
          "مزامنة سحابة",
        ],
        optionsEn: [
          "Organizing accounts and applying group policy",
          "Granting file permission directly",
          "encrypting tickets",
          "cloud sync",
        ],
        answer: 0,
        explanationAr: "المجموعات للصلاحيات والوحدات للإدارة والسياسة.",
        explanationEn:
          "Groups grant permissions; units organize and apply policy.",
      },
      {
        questionAr: "خادم مزامنة هجينة يحمى كمتحكم نطاق لأنه:",
        questionEn:
          "Hybrid sync server is protected like a domain controller because:",
        optionsAr: [
          "يخزن بريدًا",
          "جسر ثقة بين هوية محلية وسحابية",
          "يوزع تحديثات",
          "يشغل طابعات",
        ],
        optionsEn: [
          "Stores mail",
          "It is a trust bridge between local and cloud identity",
          "distributes updates",
          "runs printers",
        ],
        answer: 1,
        explanationAr: "اختراقه يعبر بالمهاجم بين العالمين.",
        explanationEn: "Its compromise carries attackers between worlds.",
      },
      {
        questionAr: "امتياز عند الحاجة يعني:",
        questionEn: "Just-in-time privilege means:",
        optionsAr: [
          "مدير دائم احتياطًا",
          "كلمة أطول",
          "دور مميز مؤقت بطلب وموافقة وانتهاء تلقائي",
          "حساب مشترك",
        ],
        optionsEn: [
          "Permanent admin just in case",
          "longer password",
          "Temporary privileged role with request, approval, auto-expiry",
          "shared account",
        ],
        answer: 2,
        explanationAr: "نافذة صغيرة موثقة بدل امتياز صامت دائم.",
        explanationEn:
          "Small documented window instead of silent permanent privilege.",
      },
      {
        questionAr: "مدير نطاق يقرأ بريده اليومي بحسابه المميز:",
        questionEn:
          "Domain admin reading daily mail with privileged account is:",
        optionsAr: [
          "ممارسة مقبولة",
          "مطلوب للسرعة",
          "آمن مع MFA فقط",
          "خطأ قاتل يعرض مملكة الهوية لتصيد واحد",
        ],
        optionsEn: [
          "Acceptable practice",
          "needed for speed",
          "safe with MFA alone",
          "Fatal mistake exposing the identity kingdom to one phish",
        ],
        answer: 3,
        explanationAr: "حسابات يومية وإدارية منفصلة تمامًا.",
        explanationEn: "Daily and admin accounts fully separate.",
      },
    ],
  },
];
