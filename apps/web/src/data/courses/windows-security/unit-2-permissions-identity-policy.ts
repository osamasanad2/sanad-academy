import type { CourseLesson } from "@/data/course-types";

export const windowsUnit2Lessons: CourseLesson[] = [
  {
    slug: "ntfs-permissions-acl",
    titleAr:
      "صلاحيات NTFS وقوائم التحكم بالوصول (ACL): من يستطيع ماذا على أي ملف",
    titleEn: "NTFS permissions and ACLs: who can do what to which file",
    summaryAr:
      "الصلاحيات الأساسية والمتقدمة، الوراثة (Inheritance)، أولوية الرفض، الفرق بين مشاركة الشبكة وNTFS، وقراءة ACL بـGet-Acl وicacls دون كسر وصول شرعي.",
    summaryEn:
      "Basic and advanced permissions, inheritance, deny precedence, share vs NTFS, and reading ACLs with Get-Acl and icacls without breaking legitimate access.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows-server/storage/file-server/ntfs-permissions",
    prerequisitesAr: [
      "أساسيات استخدام Windows وفتح PowerShell؛ يُشرح كل مصطلح جديد عند أول ظهوره.",
      "تدريب في مختبر معزول تملكه أو لديك تصريح صريح به فقط؛ لا تجارب على أنظمة حقيقية أو حسابات غيرك.",
      "نسخ تقييمية أو مرخصة بشروط Microsoft الحالية للمختبر، لا للإنتاج.",
    ],
    prerequisitesEn: [
      "Basic Windows use and opening PowerShell; every new term is explained at first use.",
      "Training only in an isolated lab you own or are explicitly authorized for; no experiments on real systems or others' accounts.",
      "Evaluation or licensed editions under current Microsoft terms for the lab, not production.",
    ],
    objectivesAr: [
      "تمييز صلاحيات القراءة والكتابة والتعديل والتحكم الكامل",
      "شرح الوراثة وكسرها ومتى يكون كل منهما صحيحًا",
      "تطبيق قاعدة الرفض الصريح والأكثر تقييدًا عند الجمع",
      "الفرق بين صلاحية المشاركة وNTFS والنتيجة الفعلية",
      "تدقيق ACL مجلد حساس وتوثيق قبل أي تغيير",
    ],
    objectivesEn: [
      "Distinguish Read, Write, Modify, and Full Control",
      "Explain inheritance and breaking it, and when each is right",
      "Apply explicit-deny and most-restrictive combination rules",
      "Share vs NTFS permissions and the effective result",
      "Audit a sensitive folder ACL and document before changing",
    ],
    explanationAr: [
      "كل ملف ومجلد على NTFS يحمل قائمة تحكم بالوصول (ACL) فيها إدخالات (ACE): هوية وصلاحيات وسماح أو رفض ومصدر وراثة. الصلاحيات الأساسية تجميعات: قراءة، قراءة وتنفيذ، كتابة، تعديل (Modify: قراءة وكتابة وحذف دون تغيير الصلاحيات)، تحكم كامل (Full Control: كل شيء بما فيه منح الصلاحيات وأخذ الملكية). منح Full Control لغير المديرين خطأ كلاسيكي؛ Modify تكفي أغلب أعمال الملفات.",
      "الوراثة (Inheritance) تمرر صلاحيات المجلد الأب إلى الأبناء، وهي ما يجعل الإدارة ممكنة. كسرها استثناء موثق لحالة خاصة، لا عادة؛ مجلد مكسور الوراثة ينسى تحديثات الأب فيصبح ثقبًا صامتًا أو قفلًا على الشرعيين. الرفض الصريح (Explicit Deny) يغلب السماح عادة، ويُستخدم جراحيًا لا بالجملة لأنه يصعّب التشخيص.",
      "عند الوصول عبر الشبكة تجتمع صلاحية المشاركة (Share) وNTFS وتسري الأكثر تقييدًا. التصميم الحديث: مشاركة واسعة نسبيًا لمستخدمين موثقين، والتحكم الحقيقي الدقيق في NTFS، فلا تتقاتل طبقتان. والوصول الفعلي (Effective Access) يُفحص بأدوات النظام لا بالتخمين من قائمة طويلة.",
    ],
    explanationEn: [
      "Every NTFS file and folder carries an ACL of entries (ACEs): identity, rights, allow or deny, inheritance source. Basic permissions are bundles: Read, Read & Execute, Write, Modify (read/write/delete without changing permissions), Full Control (everything including granting rights and taking ownership). Granting Full Control to non-admins is a classic error; Modify covers most file work.",
      "Inheritance flows parent permissions to children and makes administration possible. Breaking it is a documented exception, not a habit; a broken-inheritance folder misses parent updates and becomes a silent hole or a lockout. Explicit Deny usually beats Allow and is used surgically, not wholesale, because it complicates diagnosis.",
      "Over the network, share and NTFS permissions combine and the most restrictive wins. Modern design: a relatively broad share for authenticated users, real fine control in NTFS, so the two layers do not fight. Effective Access is checked with system tools, not guessed from a long list.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: مجلد تقارير مختبر يجب أن يقرأه فريقك ولا يعدّله. قبل تغيير أي شيء، اقرأ ACL الحالي كما هو ووثّقه.",
            "(1) icacls يعرض ACL بصيغة مضغوطة: (OI)(CI) وراثة للملفات والمجلدات، (F) تحكم كامل، (RX) قراءة وتنفيذ. (2) Get-Acl يعرض الكائنات نفسها بخصائص مقروءة ومنها IsInherited. لاحظ غياب Users وEveryone — هذا هو الشكل الصحي لمجلد حساس.",
          ],
          en: [
            "Easy scenario first: a lab reports folder your team should read, not modify. Before changing anything, read the current ACL and document it.",
            "(1) icacls shows the ACL compactly: (OI)(CI) inherit to files/folders, (F) Full, (RX) Read & Execute. (2) Get-Acl shows the same as readable objects including IsInherited. Note no Users or Everyone — the healthy shape for a sensitive folder.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "icacls C:\\Lab\\Reports\n(Get-Acl C:\\Lab\\Reports).Access | Select-Object IdentityReference, FileSystemRights, AccessControlType, IsInherited",
          expectedOutput:
            "C:\\Lab\\Reports BUILTIN\\Administrators:(OI)(CI)(F)\n                LAB-PC\\ReportsReaders:(OI)(CI)(RX)\n                NT AUTHORITY\\SYSTEM:(OI)(CI)(F)\nSuccessfully processed 1 files; Failed processing 0 files\n\nIdentityReference        FileSystemRights AccessControlType IsInherited\n-----------------        ---------------- ----------------- -----------\nBUILTIN\\Administrators         FullControl             Allow       False\nLAB-PC\\ReportsReaders  ReadAndExecute             Allow       False",
          explanation: {
            ar: "(1) icacls يعرض ACL بصيغة مضغوطة: (OI)(CI) وراثة للملفات والمجلدات، (F) تحكم كامل، (RX) قراءة وتنفيذ. (2) Get-Acl يعرض الكائنات نفسها بخصائص مقروءة ومنها IsInherited. لاحظ غياب Users وEveryone — هذا هو الشكل الصحي لمجلد حساس.",
            en: "(1) icacls shows the ACL compactly: (OI)(CI) inherit to files/folders, (F) Full, (RX) Read & Execute. (2) Get-Acl shows the same as readable objects including IsInherited. Note no Users or Everyone — the healthy shape for a sensitive folder.",
          },
        },
      },
      {
        title: {
          ar: "تعمق: ما وراء السيناريو السهل",
          en: "Going deeper: beyond the easy scenario",
        },
        paragraphs: {
          ar: [
            "مجموعات واسعة خطرة في ACL: Everyone وAuthenticated Users وUsers على مجلدات حساسة تعني عمليًا كل من سجل دخولًا. التصميم الصحيح: مجموعات دورية (Role Groups) كـReportsReaders تمنح الصلاحية، والأشخاص يدخلون المجموعة ويخرجون منها، فلا تُلمس ACL عند كل توظيف أو مغادرة.",
            "الملكية (Ownership) قوة خفية: المالك يستطيع تغيير الصلاحيات حتى لو رُفض وصوله. مجلدات يملكها مستخدمون غادروا، أو ملفات تنفيذية في مجلدات يكتبها مستخدمون عاديون وتشغلها خدمة قوية، من أخطر تركيبات تصعيد الصلاحية المحلي — افحص المالك مع ACL دائمًا.",
          ],
          en: [
            "Dangerous broad groups in ACLs: Everyone, Authenticated Users, and Users on sensitive folders practically mean anyone who logged on. Correct design: role groups like ReportsReaders hold the permission; people join and leave the group, so ACLs are untouched at every hire or departure.",
            "Ownership is hidden power: the owner can change permissions even if denied access. Folders owned by departed users, or executables in user-writable folders run by a powerful service, are among the most dangerous local privilege-escalation combinations — always check owner alongside ACL.",
          ],
        },
      },
      {
        title: {
          ar: "جدول قرار: ماذا تفعل في كل حالة؟",
          en: "Decision table: what to do in each case",
        },
        paragraphs: {
          ar: [
            "استخدم الجدول قرارًا أوليًا ثم تحقق بالسياق والدليل قبل التنفيذ في مختبرك المعزول.",
          ],
          en: [
            "Use the table as a first decision, then verify with context and evidence before acting in your isolated lab.",
          ],
        },
        table: {
          title: { ar: "قرارات الدرس", en: "Lesson decisions" },
          headers: {
            ar: ["الحالة", "القرار الدفاعي"],
            en: ["Situation", "Defensive decision"],
          },
          rows: [
            {
              cellsAr: [
                "فريق يقرأ تقارير فقط",
                "مجموعة دورية بـReadAndExecute ووراثة سليمة",
              ],
              cellsEn: [
                "Team reads reports only",
                "Role group with ReadAndExecute, inheritance intact",
              ],
            },
            {
              cellsAr: [
                "مستخدم يحتاج حذف ملفات عمله",
                "Modify لا Full Control",
              ],
              cellsEn: [
                "User must delete own work files",
                "Modify, not Full Control",
              ],
            },
            {
              cellsAr: [
                "مجلد استثنائي شديد الحساسية",
                "كسر وراثة موثق بمالك ومراجعة دورية",
              ],
              cellsEn: [
                "Exceptionally sensitive folder",
                "Documented inheritance break with owner and periodic review",
              ],
            },
          ],
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: من يستطيع فتح مجلد الرواتب؟ قراءة قائمة التحكم بالوصول",
          "en": "Hands-on: who can open the payroll folder? Reading an access control list"
        },
        "paragraphs": {
          "ar": [
            "قائمة التحكم بالوصول (ACL) قائمة ملحقة بكل ملف ومجلد في نظام NTFS تقول من يُسمح له بماذا: قراءة، كتابة، تعديل، تحكم كامل. تخيّل مجلد رواتب في شركة: قسم الموارد البشرية يقرأ ويعدّل، والمدير يقرأ فقط، وبقية الموظفين لا يرون حتى وجوده عمليًا. الأمر icacls يعرض هذه القائمة ويعدّلها من سطر الأوامر.",
            "اقرأ المخرجات سطرًا سطرًا: كل سطر اسم مجموعة ثم بين قوسين نوع الوراثة ثم الصلاحية. ‎(OI)(CI)‎ تعني أن الصلاحية تورث للملفات والمجلدات الفرعية. ‎(M)‎ تعديل، و‎(R)‎ قراءة فقط. غياب مجموعة «الموظفون» من القائمة يعني لا وصول لها أصلًا، وهذا هو مبدأ الرفض الافتراضي. وتذكّر أن منعًا صريحًا (Deny) يغلب أي سماح، فاستعمله بحذر شديد لأنه قد يقفل الباب على المدير نفسه. راجع قوائم مجلداتك الحساسة دوريًا؛ الصلاحيات تتسع مع الزمن إن لم تُراجع."
          ],
          "en": [
            "An access control list (ACL) is a list attached to every NTFS file and folder saying who may do what: read, write, modify, full control. Imagine a company payroll folder: human resources reads and modifies, the manager reads only, and other employees effectively do not even see it. The icacls command displays and edits this list from the command line.",
            "Read the output line by line: each line is a group name, then inheritance flags in parentheses, then the permission. (OI)(CI) means the permission inherits to files and subfolders. (M) is modify and (R) is read only. The absence of an 'Employees' group means it has no access at all: the default-deny principle. Remember an explicit Deny overrides any Allow, so use it very carefully because it can lock out the manager himself. Review sensitive folders' lists periodically; permissions widen over time if unreviewed."
          ]
        },
        "code": {
          "language": "powershell",
          "snippet": "# عرض صلاحيات مجلد الرواتب\nicacls C:\\Company\\Payroll\n\n# منح الموارد البشرية تعديلًا يورث للملفات والمجلدات\nicacls C:\\Company\\Payroll /grant \"HR:(OI)(CI)M\"\n\n# منح المدير قراءة فقط\nicacls C:\\Company\\Payroll /grant \"Manager:(OI)(CI)R\"",
          "explanation": {
            "ar": "صلاحيات بأسماء مجموعات لا أفراد، ووراثة معلنة، وغياب أي مجموعة يعني رفضًا افتراضيًا.",
            "en": "Permissions by group names, not individuals, with declared inheritance; an absent group means default deny."
          },
          "expectedOutput": "C:\\Company\\Payroll  HR:(OI)(CI)(M)\n                    Manager:(OI)(CI)(R)\n                    Administrators:(OI)(CI)(F)"
        },
        "table": {
          "title": {
            "ar": "جدول: رموز صلاحيات NTFS الشائعة",
            "en": "Table: common NTFS permission codes"
          },
          "headers": {
            "ar": [
              "الرمز",
              "المعنى",
              "متى تمنحه"
            ],
            "en": [
              "Code",
              "Meaning",
              "When to grant it"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "(R)",
                "قراءة فقط",
                "من يحتاج الاطلاع دون تغيير"
              ],
              "cellsEn": [
                "(R)",
                "Read only",
                "Who needs to view without changing"
              ]
            },
            {
              "cellsAr": [
                "(M)",
                "تعديل: قراءة وكتابة وحذف ملفات",
                "من يعمل على المحتوى يوميًا"
              ],
              "cellsEn": [
                "(M)",
                "Modify: read, write, delete files",
                "Who works on the content daily"
              ]
            },
            {
              "cellsAr": [
                "(F)",
                "تحكم كامل شامل تغيير الصلاحيات",
                "المسؤولون فقط"
              ],
              "cellsEn": [
                "(F)",
                "Full control including changing permissions",
                "Administrators only"
              ]
            }
          ]
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "خطأ شائع 1", en: "Common mistake 1" },
        body: {
          ar: "منح Full Control لأن Modify لم تعمل فورًا دون تشخيص الوراثة أو القفل.",
          en: "Granting Full Control because Modify did not work instantly, without diagnosing inheritance or locks.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "صلاحيات لأفراد بأسمائهم بدل مجموعات دورية.",
          en: "Permissions for named individuals instead of role groups.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "كسر الوراثة ونسيان المجلد حتى يصبح ثقبًا أو قفلًا.",
          en: "Breaking inheritance and forgetting the folder until it is a hole or lockout.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1 في مختبرك المعزول",
          en: "Exercise 1 in your isolated lab",
        },
        prompt: {
          ar: "أنشئ مجلد مختبر واعرض ACL ومالكه، وحدد أي مجموعة واسعة فيه.",
          en: "Create a lab folder, show its ACL and owner, and identify any broad group.",
        },
        requirements: {
          ar: [
            "نفّذ في مختبر معزول فقط ووثّق المخرجات الحرفية.",
            "فسّر النتيجة بجملة واحدة قبل الانتقال للحل.",
          ],
          en: [
            "Run only in an isolated lab and document literal output.",
            "Interpret the result in one sentence before reading the solution.",
          ],
        },
        solution: {
          language: "powershell",
          code: "New-Item -ItemType Directory C:\\Lab\\AclTest -Force | Out-Null\nGet-Acl C:\\Lab\\AclTest | Select-Object Owner, AccessToString",
          explanation: {
            ar: "AccessToString ملخص نصي سريع؛ المالك يظهر منفصلًا عن إدخالات الوصول.",
            en: "AccessToString is a quick text summary; owner appears separately from access entries.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "احسب الوصول الفعلي لمستخدم مختبر على مجلد دون تغيير شيء.",
          en: "Evaluate a lab user's effective access to a folder without changing anything.",
        },
        requirements: {
          ar: [
            "نفّذ في مختبر معزول فقط ووثّق المخرجات الحرفية.",
            "فسّر النتيجة بجملة واحدة قبل الانتقال للحل.",
          ],
          en: [
            "Run only in an isolated lab and document literal output.",
            "Interpret the result in one sentence before reading the solution.",
          ],
        },
        solution: {
          language: "powershell",
          code: "# In Explorer: folder Properties > Security > Advanced > Effective Access\n# Or read-only audit:\n(Get-Acl C:\\Lab\\Reports).Access | Where-Object IdentityReference -match 'ReportsReaders'",
          explanation: {
            ar: "الوصول الفعلي يجمع المجموعات والرفض والوراثة؛ الواجهة أصدق من التخمين اليدوي.",
            en: "Effective access combines groups, denies, and inheritance; the UI beats manual guessing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تمييز صلاحيات القراءة والكتابة والتعديل والتحكم الكامل",
      "تطبيق قاعدة الرفض الصريح والأكثر تقييدًا عند الجمع",
      "تدقيق ACL مجلد حساس وتوثيق قبل أي تغيير",
    ],
    takeawaysEn: [
      "Distinguish Read, Write, Modify, and Full Control",
      "Apply explicit-deny and most-restrictive combination rules",
      "Audit a sensitive folder ACL and document before changing",
    ],
    glossary: [
      {
        term: "ACL",
        definition: {
          ar: "قائمة تحكم بالوصول على ملف أو مجلد أو مفتاح سجل.",
          en: "The access control list on a file, folder, or registry key.",
        },
      },
      {
        term: "Inheritance",
        definition: {
          ar: "وراثة صلاحيات الأب إلى الأبناء تلقائيًا.",
          en: "Automatic flow of parent permissions to children.",
        },
      },
      {
        term: "Modify",
        definition: {
          ar: "تعديل: قراءة وكتابة وحذف دون تغيير الصلاحيات.",
          en: "Read, write, delete without changing permissions.",
        },
      },
      {
        term: "Effective Access",
        definition: {
          ar: "الوصول الفعلي النهائي بعد جمع كل القواعد.",
          en: "Final access after combining all rules.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "icacls C:\\Lab\\Reports\n(Get-Acl C:\\Lab\\Reports).Access | Select-Object IdentityReference, FileSystemRights, AccessControlType, IsInherited",
    quiz: [
      {
        questionAr:
          "مستخدم يحتاج تحرير ملفات فريق وحذفها. أقل صلاحية كافية غالبًا؟",
        questionEn:
          "User edits and deletes team files. Least sufficient permission usually?",
        optionsAr: ["Full Control", "Read", "Modify", "Deny"],
        optionsEn: ["Full Control", "Read", "Modify", "Deny"],
        answer: 2,
        explanationAr: "Modify دون منح صلاحيات أو ملكية.",
        explanationEn: "Modify without granting rights or ownership.",
      },
      {
        questionAr: "مشاركة تسمح بالكتابة وNTFS قراءة فقط. النتيجة شبكيًا؟",
        questionEn: "Share allows write, NTFS read-only. Network result?",
        optionsAr: [
          "كتابة كاملة",
          "لا وصول أبدًا",
          "بحسب الأسرع",
          "قراءة فقط: الأكثر تقييدًا يسري",
        ],
        optionsEn: [
          "Full write",
          "No access ever",
          "Whichever is faster",
          "Read-only: most restrictive wins",
        ],
        answer: 3,
        explanationAr: "الطبقتان تجتمعان بالأكثر تقييدًا.",
        explanationEn: "Layers combine most-restrictively.",
      },
      {
        questionAr: "Everyone على مجلد رواتب تعني؟",
        questionEn: "Everyone on a payroll folder means?",
        optionsAr: [
          "تعرض واسع يجب إزالته بمجموعة دورية",
          "طبيعي وآمن",
          "قراءة للمدير فقط",
          "تشفير تلقائي",
        ],
        optionsEn: [
          "Broad exposure; replace with a role group",
          "Normal and safe",
          "Admin read only",
          "Auto-encryption",
        ],
        answer: 0,
        explanationAr: "مجموعات واسعة على حساس ثقب.",
        explanationEn: "Broad groups on sensitive data are a hole.",
      },
      {
        questionAr: "مالك مجلد رُفض وصوله صراحة. قوته الخفية؟",
        questionEn: "Folder owner explicitly denied. Hidden power?",
        optionsAr: [
          "لا شيء أبدًا",
          "يستطيع تغيير الصلاحيات بصفته مالكًا",
          "يحذف النظام",
          "يتجاوز التشفير",
        ],
        optionsEn: [
          "Nothing ever",
          "Can change permissions as owner",
          "Deletes the system",
          "Bypasses encryption",
        ],
        answer: 1,
        explanationAr: "الملكية سلطة على ACL نفسه.",
        explanationEn: "Ownership is authority over the ACL itself.",
      },
    ],
  },
  {
    slug: "local-users-groups",
    titleAr:
      "المستخدمون والمجموعات المحلية: الحسابات والمدير المحلي وأقل صلاحية",
    titleEn:
      "Local users and groups: accounts, local admin, and least privilege",
    summaryAr:
      "حسابات محلية ومجموعات مدمجة، خطر المدير المحلي اليومي، حسابات الخدمات والمدمجة المعطلة، وإدارة كل ذلك بـPowerShell قراءة وتعديلًا موثقًا.",
    summaryEn:
      "Local accounts and built-in groups, the daily local-admin danger, disabled built-in and service accounts, and managing it all with documented PowerShell.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-security-groups",
    prerequisitesAr: [
      "أساسيات استخدام Windows وفتح PowerShell؛ يُشرح كل مصطلح جديد عند أول ظهوره.",
      "تدريب في مختبر معزول تملكه أو لديك تصريح صريح به فقط؛ لا تجارب على أنظمة حقيقية أو حسابات غيرك.",
      "نسخ تقييمية أو مرخصة بشروط Microsoft الحالية للمختبر، لا للإنتاج.",
    ],
    prerequisitesEn: [
      "Basic Windows use and opening PowerShell; every new term is explained at first use.",
      "Training only in an isolated lab you own or are explicitly authorized for; no experiments on real systems or others' accounts.",
      "Evaluation or licensed editions under current Microsoft terms for the lab, not production.",
    ],
    objectivesAr: [
      "جرد المستخدمين والمجموعات المحلية وحالة كل حساب",
      "تمييز Administrators وUsers وGuests وRemote Desktop Users",
      "شرح لماذا العمل اليومي كمدير يضخم كل اختراق",
      "التحقق من الحسابات المدمجة والمعطلة وكلمات مرورها",
      "تطبيق أقل صلاحية: حساب عادي يومي ومدير منفصل عند الحاجة",
    ],
    objectivesEn: [
      "Inventory local users and groups and each account state",
      "Distinguish Administrators, Users, Guests, Remote Desktop Users",
      "Explain why daily admin work amplifies every compromise",
      "Verify built-in and disabled accounts and their passwords",
      "Apply least privilege: daily standard account, separate admin when needed",
    ],
    explanationAr: [
      "كل جهاز Windows له قاعدة حسابات محلية (SAM) حتى بلا مجال: مستخدمون ومجموعات مدمجة أشهرها Administrators بلا حدود محلية، وUsers للعمل اليومي، وGuests الضيف المعطل افتراضيًا عادة، وRemote Desktop Users لمن يدخل بعيدًا. العضوية في مجموعة هي منح صلاحية؛ جرد أعضاء Administrators على كل جهاز سؤال تدقيق أول.",
      "العمل اليومي بحساب مدير محلي يعني أن كل بريد خبيث وموقع مخترق وملف مرفق يعمل بصلاحياتك الكاملة: تثبيت خدمات، إطفاء حماية، سرقة اعتماد كل من سجل على الجهاز. التحكم بحساب المستخدم (UAC) يخفف ولا يلغي؛ النقر على «نعم» عادة. النموذج الصحي: حساب عادي يوميًا، وحساب مدير منفصل بكلمة مرور قوية فريدة لكل جهاز (LAPS لاحقًا) يُستخدم عند الحاجة فقط.",
      "الحسابات المدمجة Administrator وGuest: إعادة تسمية الأول وتعطيله أو كلمة مرور عشوائية طويلة، وبقاء الثاني معطلًا. حسابات خدمات محلية بكلمات مرور لا تنتهي ولا تُراجع دين صامت؛ gMSA في المجال أو حسابات افتراضية أفضل حيث أمكن.",
    ],
    explanationEn: [
      "Every Windows machine has a local account database (SAM) even without a domain: users and built-in groups — Administrators with unlimited local power, Users for daily work, Guests usually disabled by default, Remote Desktop Users for remote logon. Group membership is a permission grant; inventorying Administrators on every machine is a first audit question.",
      "Daily work as local admin means every malicious mail, compromised site, and attachment runs with your full rights: installing services, disabling protection, stealing credentials of everyone who logged on. User Account Control (UAC) mitigates, not eliminates; clicking Yes becomes habit. Healthy model: standard account daily, separate admin account with a strong unique password per machine (LAPS later) used only when needed.",
      "Built-in Administrator and Guest: rename and disable the former or give it a long random password; keep the latter disabled. Local service accounts with never-expiring unreviewed passwords are silent debt; domain gMSA or virtual accounts are better where possible.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: من هم مديرو جهاز مختبرك فعلًا؟ جرد قراءة فقط قبل أي حكم أو تغيير.",
            "(1) Get-LocalGroupMember Administrators يجرد أعضاء أخطر مجموعة؛ كل اسم هنا يجب أن يكون معروفًا ومبررًا. (2) Get-LocalUser يعرض الحسابات وحالة تفعيلها وآخر دخول؛ Administrator وGuest معطلان كما يجب، وstudent حسابك اليومي العادي ليس في المديرين.",
          ],
          en: [
            "Easy scenario first: who are your lab PC's admins really? Read-only inventory before any judgement or change.",
            "(1) Get-LocalGroupMember Administrators inventories the most dangerous group; every name must be known and justified. (2) Get-LocalUser shows accounts, enabled state, last logon; Administrator and Guest disabled as they should be, and student, your daily account, is not an admin.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "Get-LocalGroupMember Administrators | Select-Object Name, ObjectClass, PrincipalSource\nGet-LocalUser | Select-Object Name, Enabled, PasswordRequired, LastLogon",
          expectedOutput:
            "Name                ObjectClass PrincipalSource\n----                ----------- ---------------\nLAB-PC\\Administrator User               Local\nLAB-PC\\labadmin      User               Local\n\nName          Enabled PasswordRequired LastLogon\n----          ------- ---------------- ---------\nAdministrator   False             True\nGuest           False            False\nlabadmin         True             True 27/12/2026 18:02:11\nstudent         True             True 28/12/2026 09:14:02",
          explanation: {
            ar: "(1) Get-LocalGroupMember Administrators يجرد أعضاء أخطر مجموعة؛ كل اسم هنا يجب أن يكون معروفًا ومبررًا. (2) Get-LocalUser يعرض الحسابات وحالة تفعيلها وآخر دخول؛ Administrator وGuest معطلان كما يجب، وstudent حسابك اليومي العادي ليس في المديرين.",
            en: "(1) Get-LocalGroupMember Administrators inventories the most dangerous group; every name must be known and justified. (2) Get-LocalUser shows accounts, enabled state, last logon; Administrator and Guest disabled as they should be, and student, your daily account, is not an admin.",
          },
        },
      },
      {
        title: {
          ar: "تعمق: ما وراء السيناريو السهل",
          en: "Going deeper: beyond the easy scenario",
        },
        paragraphs: {
          ar: [
            "كلمة مرور مدير محلي واحدة على كل الأجهزة تعني اختراق جهاز واحد يفتح الأسطول كله بالتمرير (Pass-the-Hash لاحقًا بمدخل دفاعي). التفرد لكل جهاز مع LAPS أو حل مكافئ يكسر هذه السلسلة، وهو من أعلى إجراءات التحصين عائدًا.",
            "سياسات كلمات مرور محلية ومجالية: طول أهم من تعقيد مسرحي، وحظر كلمات شائعة ومسربة، وقفل حساب بعد محاولات فاشلة بتوازن ضد إزعاج الخدمة، وMFA حيث أمكن للدخول البعيد والحساس. كلمة مرور لا تنتهي لحساب بشري قرار يحتاج تبريرًا ومراقبة لا افتراضًا.",
          ],
          en: [
            "One local admin password across all machines means one compromised PC opens the whole fleet by relay (pass-the-hash, defensive intro later). Per-machine uniqueness via LAPS or equivalent breaks that chain — among the highest-return hardening steps.",
            "Local and domain password policies: length beats theatrical complexity, ban common and breached passwords, account lockout balanced against denial-of-service annoyance, MFA where possible for remote and sensitive logon. A never-expiring human password needs justification and monitoring, not defaulting.",
          ],
        },
      },
      {
        title: {
          ar: "جدول قرار: ماذا تفعل في كل حالة؟",
          en: "Decision table: what to do in each case",
        },
        paragraphs: {
          ar: [
            "استخدم الجدول قرارًا أوليًا ثم تحقق بالسياق والدليل قبل التنفيذ في مختبرك المعزول.",
          ],
          en: [
            "Use the table as a first decision, then verify with context and evidence before acting in your isolated lab.",
          ],
        },
        table: {
          title: { ar: "قرارات الدرس", en: "Lesson decisions" },
          headers: {
            ar: ["الحالة", "القرار الدفاعي"],
            en: ["Situation", "Defensive decision"],
          },
          rows: [
            {
              cellsAr: [
                "مستخدم يحتاج تثبيت برنامج مرة",
                "حساب مدير منفصل عند الحاجة لا عضوية دائمة",
              ],
              cellsEn: [
                "User installs software once",
                "Separate admin account on demand, not permanent membership",
              ],
            },
            {
              cellsAr: [
                "حساب خدمة محلي قديم",
                "راجع مالكه وبدّله بـgMSA/افتراضي أو عطّله",
              ],
              cellsEn: [
                "Old local service account",
                "Review owner; replace with gMSA/virtual or disable",
              ],
            },
            {
              cellsAr: ["ضيف Guest مفعّل", "عطّله ما لم توثق حاجة نادرة"],
              cellsEn: [
                "Guest enabled",
                "Disable unless a rare need is documented",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "خطأ شائع 1", en: "Common mistake 1" },
        body: {
          ar: "جعل كل الموظفين مديرين محليين لتقليل تذاكر الدعم.",
          en: "Making all staff local admins to reduce support tickets.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "كلمة مرور مدير محلي موحدة على الأسطول.",
          en: "One local admin password across the fleet.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "حسابات لأشخاص غادروا ما تزال مفعّلة بلا مالك.",
          en: "Departed people's accounts still enabled with no owner.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن: حساب مسؤول يومي واحد يفتح الباب كله",
          "en": "Security: one daily admin account opens the whole door"
        },
        "body": {
          "ar": "العمل اليومي بحساب له صلاحيات مسؤول يعني أن أي برنامج خبيث يصيب جلستك يرث صلاحياتك كاملة. الصواب حسابان: عادي للعمل اليومي والبريد والتصفح، ومسؤول منفصل يُستخدم عند الحاجة فقط وبكلمة مرور مختلفة. وراجع عضوية مجموعة المسؤولين المحليين دوريًا؛ كل اسم زائد فيها سطح هجوم زائد.",
          "en": "Daily work with an administrator account means any malware hitting your session inherits your full privileges. The right way is two accounts: an ordinary one for daily work, mail, and browsing, and a separate admin used only when needed with a different password. Review local Administrators group membership periodically; every extra name there is extra attack surface."
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1 في مختبرك المعزول",
          en: "Exercise 1 in your isolated lab",
        },
        prompt: {
          ar: "اعرض أعضاء Remote Desktop Users على مختبرك واحكم على كل عضو.",
          en: "List Remote Desktop Users on your lab and judge each member.",
        },
        requirements: {
          ar: [
            "نفّذ في مختبر معزول فقط ووثّق المخرجات الحرفية.",
            "فسّر النتيجة بجملة واحدة قبل الانتقال للحل.",
          ],
          en: [
            "Run only in an isolated lab and document literal output.",
            "Interpret the result in one sentence before reading the solution.",
          ],
        },
        solution: {
          language: "powershell",
          code: "Get-LocalGroupMember 'Remote Desktop Users' -ErrorAction SilentlyContinue | Select-Object Name, ObjectClass",
          explanation: {
            ar: "مجموعة فارغة أو غير موجودة نتيجة صحية لجهاز لا يحتاج دخولًا بعيدًا.",
            en: "Empty or missing is healthy for a machine needing no remote logon.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "ابحث عن حسابات محلية مفعّلة بلا كلمة مرور مطلوبة.",
          en: "Find enabled local accounts with no password required.",
        },
        requirements: {
          ar: [
            "نفّذ في مختبر معزول فقط ووثّق المخرجات الحرفية.",
            "فسّر النتيجة بجملة واحدة قبل الانتقال للحل.",
          ],
          en: [
            "Run only in an isolated lab and document literal output.",
            "Interpret the result in one sentence before reading the solution.",
          ],
        },
        solution: {
          language: "powershell",
          code: "Get-LocalUser | Where-Object { $_.Enabled -and -not $_.PasswordRequired } | Select-Object Name",
          explanation: {
            ar: "أي نتيجة هنا إصلاح فوري موثق أو تعطيل.",
            en: "Any result here is an immediate documented fix or disable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جرد المستخدمين والمجموعات المحلية وحالة كل حساب",
      "شرح لماذا العمل اليومي كمدير يضخم كل اختراق",
      "تطبيق أقل صلاحية: حساب عادي يومي ومدير منفصل عند الحاجة",
    ],
    takeawaysEn: [
      "Inventory local users and groups and each account state",
      "Explain why daily admin work amplifies every compromise",
      "Apply least privilege: daily standard account, separate admin when needed",
    ],
    glossary: [
      {
        term: "SAM",
        definition: {
          ar: "قاعدة الحسابات المحلية على الجهاز.",
          en: "The local account database on the machine.",
        },
      },
      {
        term: "UAC",
        definition: {
          ar: "التحكم بحساب المستخدم: رفع صلاحية بموافقة صريحة.",
          en: "User Account Control: elevation with explicit consent.",
        },
      },
      {
        term: "Least Privilege",
        definition: {
          ar: "أقل صلاحية: لا أكثر مما تتطلبه المهمة.",
          en: "No more rights than the task requires.",
        },
      },
      {
        term: "LAPS",
        definition: {
          ar: "حل يدير كلمة مرور مدير محلي فريدة لكل جهاز ويدورها.",
          en: "Manages a unique rotating local admin password per machine.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Get-LocalGroupMember Administrators | Select-Object Name, ObjectClass, PrincipalSource\nGet-LocalUser | Select-Object Name, Enabled, PasswordRequired, LastLogon",
    quiz: [
      {
        questionAr: "العمل اليومي كمدير محلي خطره الأساسي؟",
        questionEn: "Main danger of daily local-admin work?",
        optionsAr: [
          "بطء الجهاز",
          "امتلاء القرص",
          "تغير الخلفية",
          "كل محتوى خبيث يعمل بصلاحيات كاملة",
        ],
        optionsEn: [
          "Slow machine",
          "Disk fills",
          "Wallpaper changes",
          "All malicious content runs with full rights",
        ],
        answer: 3,
        explanationAr: "الاختراق يرث صلاحياتك.",
        explanationEn: "Compromise inherits your rights.",
      },
      {
        questionAr: "أول جرد تدقيق على جهاز؟",
        questionEn: "First audit inventory on a machine?",
        optionsAr: [
          "أعضاء Administrators والحسابات المفعّلة",
          "الخلفية",
          "الطابعات",
          "المتصفح الافتراضي",
        ],
        optionsEn: [
          "Administrators members and enabled accounts",
          "Wallpaper",
          "Printers",
          "Default browser",
        ],
        answer: 0,
        explanationAr: "من يملك الجهاز سؤال أول.",
        explanationEn: "Who owns the machine is question one.",
      },
      {
        questionAr: "كلمة مدير محلي موحدة على الأسطول تعني؟",
        questionEn: "One local admin password fleet-wide means?",
        optionsAr: [
          "إدارة أسهل بلا خطر",
          "جهاز مخترق قد يفتح البقية",
          "تشفير أقوى",
          "لا أثر",
        ],
        optionsEn: [
          "Easier admin, no risk",
          "One compromised PC may open the rest",
          "Stronger encryption",
          "No effect",
        ],
        answer: 1,
        explanationAr: "التفرد لكل جهاز يكسر السلسلة.",
        explanationEn: "Per-machine uniqueness breaks the chain.",
      },
      {
        questionAr: "Guest المفعّل بلا حاجة؟",
        questionEn: "Guest enabled without need?",
        optionsAr: ["يُمنح مديرًا", "يُترك دائمًا", "يُعطَّل", "يُخفى فقط"],
        optionsEn: [
          "Make it admin",
          "Always leave it",
          "Disable it",
          "Just hide it",
        ],
        answer: 2,
        explanationAr: "حساب بلا مالك باب بلا حارس.",
        explanationEn: "Ownerless account, unguarded door.",
      },
    ],
  },
  {
    slug: "group-policy-application",
    titleAr:
      "سياسات المجموعة (Group Policy): البنية والتطبيق والتشخيص بـgpresult",
    titleEn:
      "Group Policy: structure, application, and diagnosis with gpresult",
    summaryAr:
      "كيف تفرض المنظمة إعدادات موحدة: كائنات GPO وروابطها بالوحدات التنظيمية، ترتيب LSDOU، التصفية الأمنية وWMI، وتشخيص لماذا لم تصل سياسة بـgpresult وrsop.",
    summaryEn:
      "How organizations enforce uniform settings: GPOs and OU links, LSDOU order, security and WMI filtering, and diagnosing why a policy did not arrive with gpresult and RSOP.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-overview",
    prerequisitesAr: [
      "أساسيات استخدام Windows وفتح PowerShell؛ يُشرح كل مصطلح جديد عند أول ظهوره.",
      "تدريب في مختبر معزول تملكه أو لديك تصريح صريح به فقط؛ لا تجارب على أنظمة حقيقية أو حسابات غيرك.",
      "نسخ تقييمية أو مرخصة بشروط Microsoft الحالية للمختبر، لا للإنتاج.",
    ],
    prerequisitesEn: [
      "Basic Windows use and opening PowerShell; every new term is explained at first use.",
      "Training only in an isolated lab you own or are explicitly authorized for; no experiments on real systems or others' accounts.",
      "Evaluation or licensed editions under current Microsoft terms for the lab, not production.",
    ],
    objectivesAr: [
      "شرح GPO ورابطها وهدفها مستخدمًا أو جهازًا",
      "تطبيق ترتيب LSDOU وحسم التعارض بين سياستين",
      "تمييز التصفية الأمنية وفلتر WMI وحلقة الرجوع Loopback",
      "تشخيص سياسة مفقودة بـgpresult وgpupdate",
      "تصميم سياسة تحصين صغيرة قابلة للرجوع والقياس",
    ],
    objectivesEn: [
      "Explain a GPO, its link, and user vs computer target",
      "Apply LSDOU order and resolve policy conflicts",
      "Distinguish security filtering, WMI filters, and loopback",
      "Diagnose a missing policy with gpresult and gpupdate",
      "Design a small reversible, measurable hardening policy",
    ],
    explanationAr: [
      "كائن سياسة المجموعة (Group Policy Object - GPO) حزمة إعدادات تُربط (Link) بموقع أو مجال أو وحدة تنظيمية (OU)، وتسري على المستخدمين أو الأجهزة تحتها. إعدادات جهاز تطبق عند الإقلاع ودوريًا، وإعدادات مستخدم عند الدخول ودوريًا. هكذا تفرض منظمة جدارًا وتدقيقًا وقيود USB على آلاف الأجهزة من مكان واحد.",
      "ترتيب التطبيق LSDOU: محلي، موقع، مجال، وحدة تنظيمية — والأقرب للهدف يغلب عند التعارض عادة، مع استثناءات كالفرض (Enforced) وحظر الوراثة (Block Inheritance) التي إن كثرت صارت السياسة لغزًا. التصفية الأمنية (Security Filtering) تقصر GPO على مجموعة، وفلتر WMI على خصائص جهاز، وحلقة الرجوع (Loopback) تطبق إعدادات مستخدم بحسب الجهاز كأكشاك وخوادم جلسات.",
      "التشخيص يبدأ من العميل: gpresult يعرض ما طُبق فعلًا وما رُفض وسببه، وgpupdate /force يطلب تحديثًا فوريًا بحدود أن بعض الإعدادات تحتاج دخولًا أو إقلاعًا. «عدّلت GPO ولم يتغير شيء» غالبًا رابط خاطئ أو OU خاطئة أو تصفية أو انتظار دورة تحديث — لا سحر.",
    ],
    explanationEn: [
      "A Group Policy Object (GPO) is a settings bundle linked to a site, domain, or organizational unit (OU), applying to users or computers beneath it. Computer settings apply at boot and periodically; user settings at logon and periodically. This is how an organization enforces firewall, auditing, and USB restrictions on thousands of machines from one place.",
      "Application order is LSDOU: Local, Site, Domain, OU — closest to the target usually wins conflicts, with exceptions like Enforced and Block Inheritance that turn policy into a riddle when overused. Security Filtering scopes a GPO to a group, WMI filters to device properties, and Loopback applies user settings by computer, for kiosks and session hosts.",
      "Diagnosis starts at the client: gpresult shows what actually applied and what was denied and why; gpupdate /force requests immediate refresh, though some settings need logon or reboot. 'I edited the GPO and nothing changed' is usually a wrong link, wrong OU, filtering, or waiting for the refresh cycle — not magic.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: سياسة قفل شاشة يجب أن تصل جهاز مختبرك ولم تصل. اسأل العميل ما الذي طُبق عليه فعلًا قبل لوم الخادم.",
            "(1) gpresult /r /scope:user يلخص سياسات المستخدم المطبقة والمرفوضة وسبب الرفض؛ هنا Lab-Kiosk-Lockdown رُفضت بالتصفية الأمنية لأن حسابك ليس في مجموعتها — سلوك صحيح لا عطل. (2) gpupdate /target:user /force يجبر تحديث سياسات المستخدم الآن. جرّب /scope:computer ولاحظ الفرق.",
          ],
          en: [
            "Easy scenario first: a screen-lock policy should reach your lab PC and has not. Ask the client what actually applied before blaming the server.",
            "(1) gpresult /r /scope:user summarizes applied and denied user policies with reasons; Lab-Kiosk-Lockdown was security-filtered because your account is not in its group — correct behavior, not a fault. (2) gpupdate /target:user /force forces user policy refresh now. Try /scope:computer and compare.",
          ],
        },
        code: {
          language: "powershell",
          snippet: "gpresult /r /scope:user\ngpupdate /target:user /force",
          expectedOutput:
            "Applied Group Policy Objects\n-----------------------------\n    Default Domain Policy\n    Lab-Baseline-Users\n\nThe following GPOs were not applied because they were filtered out\n-------------------------------------------------------------------\n    Lab-Kiosk-Lockdown\n        Filtering:  Denied (Security)\n\nUpdating policy...\nUser Policy update has completed successfully.",
          explanation: {
            ar: "(1) gpresult /r /scope:user يلخص سياسات المستخدم المطبقة والمرفوضة وسبب الرفض؛ هنا Lab-Kiosk-Lockdown رُفضت بالتصفية الأمنية لأن حسابك ليس في مجموعتها — سلوك صحيح لا عطل. (2) gpupdate /target:user /force يجبر تحديث سياسات المستخدم الآن. جرّب /scope:computer ولاحظ الفرق.",
            en: "(1) gpresult /r /scope:user summarizes applied and denied user policies with reasons; Lab-Kiosk-Lockdown was security-filtered because your account is not in its group — correct behavior, not a fault. (2) gpupdate /target:user /force forces user policy refresh now. Try /scope:computer and compare.",
          },
        },
      },
      {
        title: {
          ar: "تعمق: ما وراء السيناريو السهل",
          en: "Going deeper: beyond the easy scenario",
        },
        paragraphs: {
          ar: [
            "سياسات تحصين عالية القيمة عبر GPO: تفعيل تدقيق أحداث أساسي، تسجيل كتل PowerShell، قواعد ASR، جدار بملفاته، قيود تثبيت برامج، قفل شاشة، وحظر بروتوكولات قديمة. كل سياسة تُختبر على OU تجريبية بأجهزة قليلة وقياس أثر ورجوع موثق قبل التعميم.",
            "تفضيلات سياسة المجموعة (GPP) قد تخزن كلمات مرور مشفرة تشفيرًا قابلًا للفك تاريخيًا في SYSVOL — لا تضع أسرارًا في GPO أبدًا. وSYSVOL نفسه يحتاج صلاحيات سليمة؛ من يكتب GPO يملك كل جهاز تسري عليه.",
          ],
          en: [
            "High-value hardening via GPO: baseline event auditing, PowerShell script-block logging, ASR rules, firewall profiles, software-install restrictions, screen lock, legacy protocol blocks. Each policy is tested on a pilot OU with few machines, impact measurement, and documented rollback before broad rollout.",
            "Group Policy Preferences historically stored reversibly-encrypted passwords in SYSVOL — never put secrets in a GPO. SYSVOL itself needs sound permissions; whoever writes a GPO owns every machine it applies to.",
          ],
        },
      },
      {
        title: {
          ar: "جدول قرار: ماذا تفعل في كل حالة؟",
          en: "Decision table: what to do in each case",
        },
        paragraphs: {
          ar: [
            "استخدم الجدول قرارًا أوليًا ثم تحقق بالسياق والدليل قبل التنفيذ في مختبرك المعزول.",
          ],
          en: [
            "Use the table as a first decision, then verify with context and evidence before acting in your isolated lab.",
          ],
        },
        table: {
          title: { ar: "قرارات الدرس", en: "Lesson decisions" },
          headers: {
            ar: ["الحالة", "القرار الدفاعي"],
            en: ["Situation", "Defensive decision"],
          },
          rows: [
            {
              cellsAr: [
                "إعداد لكل أجهزة قسم",
                "GPO مربوطة بـOU القسم، قسم جهاز",
              ],
              cellsEn: [
                "Setting for a department's PCs",
                "GPO linked to department OU, computer side",
              ],
            },
            {
              cellsAr: ["إعداد لفئة مستخدمين فقط", "تصفية أمنية بمجموعة دورية"],
              cellsEn: [
                "Setting for one user class",
                "Security filtering by role group",
              ],
            },
            {
              cellsAr: [
                "سياسة لم تصل",
                "gpresult أولًا: رابط/OU/تصفية/دورة تحديث",
              ],
              cellsEn: [
                "Policy did not arrive",
                "gpresult first: link/OU/filter/refresh cycle",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "خطأ شائع 1", en: "Common mistake 1" },
        body: {
          ar: "تعديل Default Domain Policy بكل شيء حتى تصبح غير قابلة للتشخيص.",
          en: "Stuffing everything into Default Domain Policy until undiagnosable.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "أسرار وكلمات مرور داخل GPO أو GPP.",
          en: "Secrets and passwords inside GPO/GPP.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "تعميم سياسة حظر دون OU تجريبية وقياس.",
          en: "Rolling out a blocking policy with no pilot OU or measurement.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1 في مختبرك المعزول",
          en: "Exercise 1 in your isolated lab",
        },
        prompt: {
          ar: "اعرض سياسات جهاز مختبرك المطبقة والمرفوضة وأسبابها.",
          en: "Show your lab PC's applied and denied computer policies with reasons.",
        },
        requirements: {
          ar: [
            "نفّذ في مختبر معزول فقط ووثّق المخرجات الحرفية.",
            "فسّر النتيجة بجملة واحدة قبل الانتقال للحل.",
          ],
          en: [
            "Run only in an isolated lab and document literal output.",
            "Interpret the result in one sentence before reading the solution.",
          ],
        },
        solution: {
          language: "powershell",
          code: "gpresult /r /scope:computer",
          explanation: {
            ar: "اقرأ قسم المرفوضات أولًا؛ السبب مكتوب غالبًا: تصفية أو رابط أو WMI.",
            en: "Read the denied section first; the reason is usually written: filtering, link, or WMI.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "صدّر تقرير RSOP HTML لمختبرك وافتح ملخصه.",
          en: "Export an RSOP HTML report for your lab and open its summary.",
        },
        requirements: {
          ar: [
            "نفّذ في مختبر معزول فقط ووثّق المخرجات الحرفية.",
            "فسّر النتيجة بجملة واحدة قبل الانتقال للحل.",
          ],
          en: [
            "Run only in an isolated lab and document literal output.",
            "Interpret the result in one sentence before reading the solution.",
          ],
        },
        solution: {
          language: "powershell",
          code: 'gpresult /h "$env:USERPROFILE\\rsop.html" /f\nStart-Process "$env:USERPROFILE\\rsop.html"',
          explanation: {
            ar: "التقرير يعرض النتيجة الفعلية لكل إعداد ومصدره الفائز عند التعارض.",
            en: "The report shows each setting's effective result and winning source in conflicts.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شرح GPO ورابطها وهدفها مستخدمًا أو جهازًا",
      "تمييز التصفية الأمنية وفلتر WMI وحلقة الرجوع Loopback",
      "تصميم سياسة تحصين صغيرة قابلة للرجوع والقياس",
    ],
    takeawaysEn: [
      "Explain a GPO, its link, and user vs computer target",
      "Distinguish security filtering, WMI filters, and loopback",
      "Design a small reversible, measurable hardening policy",
    ],
    glossary: [
      {
        term: "GPO",
        definition: {
          ar: "كائن سياسة مجموعة: حزمة إعدادات تربط بوحدة تنظيمية.",
          en: "A settings bundle linked to an OU.",
        },
      },
      {
        term: "OU",
        definition: {
          ar: "وحدة تنظيمية: حاوية إدارية للمستخدمين والأجهزة.",
          en: "An administrative container for users and computers.",
        },
      },
      {
        term: "LSDOU",
        definition: {
          ar: "ترتيب تطبيق السياسات: محلي موقع مجال وحدة.",
          en: "Policy order: Local, Site, Domain, OU.",
        },
      },
      {
        term: "Security Filtering",
        definition: {
          ar: "قصر GPO على مجموعة أمنية محددة.",
          en: "Scoping a GPO to a specific security group.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "gpresult /r /scope:user\ngpupdate /target:user /force",
    quiz: [
      {
        questionAr:
          "سياستان متعارضتان، واحدة على المجال وأخرى على OU الجهاز. الغالب؟",
        questionEn:
          "Conflicting policies, one on domain, one on the PC's OU. Winner usually?",
        optionsAr: [
          "سياسة OU الأقرب للهدف",
          "سياسة المجال دائمًا",
          "الأقدم إنشاء",
          "الأبجدية أولًا",
        ],
        optionsEn: [
          "The OU policy closest to target",
          "Domain always",
          "Oldest created",
          "Alphabetically first",
        ],
        answer: 0,
        explanationAr: "LSDOU: الأقرب يغلب عادة.",
        explanationEn: "LSDOU: closest usually wins.",
      },
      {
        questionAr: "gpresult أظهر GPO مرفوضة بالتصفية الأمنية. المعنى؟",
        questionEn:
          "gpresult shows a GPO denied by security filtering. Meaning?",
        optionsAr: [
          "الخادم معطل حتمًا",
          "الحساب/الجهاز خارج مجموعة التصفية",
          "السياسة محذوفة",
          "الجدار يمنعها",
        ],
        optionsEn: [
          "Server certainly down",
          "Account/computer outside the filter group",
          "Policy deleted",
          "Firewall blocks it",
        ],
        answer: 1,
        explanationAr: "سلوك مقصود غالبًا لا عطل.",
        explanationEn: "Usually intended behavior, not a fault.",
      },
      {
        questionAr: "أين لا توضع الأسرار أبدًا؟",
        questionEn: "Where must secrets never go?",
        optionsAr: [
          "خزنة أسرار مخصصة",
          "مدير كلمات مرور",
          "داخل GPO/GPP في SYSVOL",
          "HSM",
        ],
        optionsEn: [
          "Dedicated secrets vault",
          "Password manager",
          "Inside GPO/GPP in SYSVOL",
          "HSM",
        ],
        answer: 2,
        explanationAr: "SYSVOL مقروء على نطاق واسع تاريخيًا.",
        explanationEn: "SYSVOL is broadly readable historically.",
      },
      {
        questionAr: "قبل تعميم سياسة حظر؟",
        questionEn: "Before broad blocking-policy rollout?",
        optionsAr: [
          "تعميم فوري ليلًا",
          "حذف السياسات القديمة",
          "إطفاء التدقيق",
          "OU تجريبية وقياس ورجوع موثق",
        ],
        optionsEn: [
          "Immediate night rollout",
          "Delete old policies",
          "Disable auditing",
          "Pilot OU, measurement, documented rollback",
        ],
        answer: 3,
        explanationAr: "التجريب قبل التعميم.",
        explanationEn: "Pilot before production.",
      },
    ],
  },
  {
    slug: "active-directory-domains-ous",
    titleAr:
      "Active Directory: المجالات والغابات والوحدات التنظيمية ومتحكمات المجال",
    titleEn: "Active Directory: domains, forests, OUs, and domain controllers",
    summaryAr:
      "دليل الهوية المركزي في بيئات Windows: غابة ومجال وشجرة، متحكم مجال ونسخ متعدد، وحدات تنظيمية للتصميم الإداري، وثقة بين المجالات وحدودها الأمنية الحقيقية.",
    summaryEn:
      "The central identity directory in Windows environments: forest, domain, tree, domain controllers and replication, OUs for administrative design, and trusts with their real security boundaries.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview",
    prerequisitesAr: [
      "أساسيات استخدام Windows وفتح PowerShell؛ يُشرح كل مصطلح جديد عند أول ظهوره.",
      "تدريب في مختبر معزول تملكه أو لديك تصريح صريح به فقط؛ لا تجارب على أنظمة حقيقية أو حسابات غيرك.",
      "نسخ تقييمية أو مرخصة بشروط Microsoft الحالية للمختبر، لا للإنتاج.",
    ],
    prerequisitesEn: [
      "Basic Windows use and opening PowerShell; every new term is explained at first use.",
      "Training only in an isolated lab you own or are explicitly authorized for; no experiments on real systems or others' accounts.",
      "Evaluation or licensed editions under current Microsoft terms for the lab, not production.",
    ],
    objectivesAr: [
      "تمييز غابة ومجال ووحدة تنظيمية وحد كل منها",
      "شرح دور متحكم المجال والنسخ بين المتحكمات",
      "تصميم OUs بحسب الإدارة والسياسة لا الهيكل الورقي فقط",
      "فهم الثقة بين المجالات واتجاهها وحدود الأمان",
      "جرد كائنات AD أساسية بـPowerShell قراءة فقط",
    ],
    objectivesEn: [
      "Distinguish forest, domain, OU, and each boundary",
      "Explain domain controller role and replication",
      "Design OUs by administration and policy, not org chart alone",
      "Understand trusts, direction, and security boundaries",
      "Inventory basic AD objects with read-only PowerShell",
    ],
    explanationAr: [
      "Active Directory Domain Services (AD DS) دليل مركزي: حسابات وأجهزة ومجموعات وسياسات في قاعدة تُنسخ بين متحكمات المجال (Domain Controllers). الغابة (Forest) حد الأمان الأعلى وتضم مجالًا أو أكثر بثقة تلقائية بينها؛ المجال (Domain) حد إداري ونسخ؛ الوحدة التنظيمية (OU) حاوية داخل المجال لتفويض الإدارة وربط السياسات. الخلط بين OU ومجموعة خطأ شائع: OU مكان الكائن، والمجموعة عضوية تمنح صلاحية.",
      "متحكم المجال قلب الهوية: يصادق Kerberos، يخدم LDAP، يستضيف DNS غالبًا، وينسخ التغييرات لزملائه. اختراق متحكم مجال يعني اختراق المجال كله عمليًا؛ لهذا يعزل ويحصن ويراقب كأعلى أصل، ولا يُستخدم لتصفح أو بريد أو تطبيقات جانبية.",
      "تصميم OU جيد يتبع من يدير ماذا وأي سياسة تسري: أجهزة عمل وخوادم وحسابات خدمة ومديرون في حاويات منفصلة بسياسات مختلفة، وحسابات مميزة في OU محمية بتفويض ضيق. هيكل يعكس مخطط الشركة فقط وينسى السياسة والأمان يصنع GPOs متشابكة وتفويضًا واسعًا.",
    ],
    explanationEn: [
      "Active Directory Domain Services (AD DS) is a central directory: accounts, computers, groups, and policies in a database replicated between domain controllers. The forest is the top security boundary containing one or more domains with automatic trusts; a domain is an administrative and replication boundary; an OU is a container inside a domain for delegating administration and linking policy. Confusing OU with group is common: an OU is where an object lives; a group is membership granting rights.",
      "A domain controller is the identity heart: it authenticates Kerberos, serves LDAP, often hosts DNS, and replicates changes to peers. Compromising a DC practically means compromising the domain; hence it is isolated, hardened, and monitored as a top asset, never used for browsing, mail, or side applications.",
      "Good OU design follows who manages what and which policy applies: workstations, servers, service accounts, and admins in separate containers with different policies, privileged accounts in a protected OU with narrow delegation. A structure mirroring only the org chart, forgetting policy and security, creates tangled GPOs and broad delegation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: انضم جهاز مختبرك إلى مجال lab.local. اسأله: من متحكم مجالك؟ وما مجالك؟ بلا تغيير أي شيء.",
            "(1) Get-ADDomainController -Discover يكتشف متحكم المجال الأساسي وموقعه؛ يحتاج وحدة ActiveDirectory على جهاز منضم عادة. (2) USERDNSDOMAIN يعرض مجال DNS، وwhoami /fqdn يعرض اسمك المميز الكامل (DN) فيكشف OU التي تعيش فيها. لاحظ DC=lab,DC=local ترجمة lab.local إلى مكونات مجال.",
          ],
          en: [
            "Easy scenario first: your lab PC joined lab.local. Ask it: who is your domain controller, what is your domain? Changing nothing.",
            "(1) Get-ADDomainController -Discover finds the primary DC and site; needs the ActiveDirectory module on a joined machine usually. (2) USERDNSDOMAIN shows the DNS domain; whoami /fqdn shows your distinguished name, revealing your OU. Note DC=lab,DC=local translating lab.local into domain components.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "Get-ADDomainController -Discover -Service PrimaryDC | Select-Object Name, Domain, Site\n$env:USERDNSDOMAIN; whoami /fqdn",
          expectedOutput:
            "Name      Domain    Site\n----      ------    ----\nDC01      lab.local Default-First-Site-Name\n\nLAB.LOCAL\nCN=student,OU=Students,OU=Lab,DC=lab,DC=local",
          explanation: {
            ar: "(1) Get-ADDomainController -Discover يكتشف متحكم المجال الأساسي وموقعه؛ يحتاج وحدة ActiveDirectory على جهاز منضم عادة. (2) USERDNSDOMAIN يعرض مجال DNS، وwhoami /fqdn يعرض اسمك المميز الكامل (DN) فيكشف OU التي تعيش فيها. لاحظ DC=lab,DC=local ترجمة lab.local إلى مكونات مجال.",
            en: "(1) Get-ADDomainController -Discover finds the primary DC and site; needs the ActiveDirectory module on a joined machine usually. (2) USERDNSDOMAIN shows the DNS domain; whoami /fqdn shows your distinguished name, revealing your OU. Note DC=lab,DC=local translating lab.local into domain components.",
          },
        },
      },
      {
        title: {
          ar: "تعمق: ما وراء السيناريو السهل",
          en: "Going deeper: beyond the easy scenario",
        },
        paragraphs: {
          ar: [
            "النسخ (Replication) متعدد الاتجاهات: تغيير على أي متحكم ينتشر للبقية، مع أدوار FSMO أحادية لمهام خاصة كتسمية المجالات وبنية المخطط. نسخ مكسور يعني حسابات وسياسات غير متسقة ومصادقة غامضة؛ صحة النسخ بند مراقبة أساسي بـrepadmin في المختبر.",
            "الثقة (Trust) تسمح لمستخدمي مجال بالوصول لموارد مجال آخر باتجاه محدد؛ ثقة غابات خارجية قرار أمني كبير لأن حد الأمان الحقيقي الغابة. تصفية SID وانتقائية المصادقة أدوات تقليل خطر عند ثقة لا بد منها.",
          ],
          en: [
            "Replication is multi-master: a change on any DC spreads to the rest, with single-master FSMO roles for special tasks like domain naming and schema. Broken replication means inconsistent accounts, policies, and mysterious authentication; replication health via repadmin is a core lab monitoring item.",
            "A trust lets one domain's users reach another's resources in a defined direction; external forest trusts are a major security decision because the real boundary is the forest. SID filtering and selective authentication reduce risk when a trust is unavoidable.",
          ],
        },
      },
      {
        title: {
          ar: "جدول قرار: ماذا تفعل في كل حالة؟",
          en: "Decision table: what to do in each case",
        },
        paragraphs: {
          ar: [
            "استخدم الجدول قرارًا أوليًا ثم تحقق بالسياق والدليل قبل التنفيذ في مختبرك المعزول.",
          ],
          en: [
            "Use the table as a first decision, then verify with context and evidence before acting in your isolated lab.",
          ],
        },
        table: {
          title: { ar: "قرارات الدرس", en: "Lesson decisions" },
          headers: {
            ar: ["الحالة", "القرار الدفاعي"],
            en: ["Situation", "Defensive decision"],
          },
          rows: [
            {
              cellsAr: ["تفويض إدارة أجهزة قسم", "OU قسم بتفويض ضيق وGPO خاصة"],
              cellsEn: [
                "Delegate department PC admin",
                "Department OU, narrow delegation, own GPO",
              ],
            },
            {
              cellsAr: ["حسابات مديرين مميزة", "OU محمية وسياسة صارمة ومراقبة"],
              cellsEn: [
                "Privileged admin accounts",
                "Protected OU, strict policy, monitoring",
              ],
            },
            {
              cellsAr: [
                "ثقة مع شركة شريكة",
                "انتقائية مصادقة وتصفية SID ومراجعة",
              ],
              cellsEn: [
                "Trust with a partner company",
                "Selective authentication, SID filtering, review",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "خطأ شائع 1", en: "Common mistake 1" },
        body: {
          ar: "استخدام متحكم المجال خادم ملفات وتصفح وبريد.",
          en: "Using a DC as file server, browser, and mail client.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "OU بحسب مخطط الشركة فقط دون سياسة وتفويض.",
          en: "OUs by org chart only, ignoring policy and delegation.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "منح Domain Admins لحسابات خدمة وتطبيقات لراحة التثبيت.",
          en: "Granting Domain Admins to service/app accounts for install ease.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1 في مختبرك المعزول",
          en: "Exercise 1 in your isolated lab",
        },
        prompt: {
          ar: "اجرد وحدات مختبرك التنظيمية العليا قراءة فقط.",
          en: "Inventory your lab's top-level OUs read-only.",
        },
        requirements: {
          ar: [
            "نفّذ في مختبر معزول فقط ووثّق المخرجات الحرفية.",
            "فسّر النتيجة بجملة واحدة قبل الانتقال للحل.",
          ],
          en: [
            "Run only in an isolated lab and document literal output.",
            "Interpret the result in one sentence before reading the solution.",
          ],
        },
        solution: {
          language: "powershell",
          code: "Get-ADOrganizationalUnit -Filter * | Select-Object Name, DistinguishedName",
          explanation: {
            ar: "DistinguishedName يكشف التسلسل الكامل؛ ابحث عن OU بلا غرض واضح أو تفويض واسع.",
            en: "DistinguishedName reveals full hierarchy; look for purposeless OUs or broad delegation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "اعرض أعضاء Domain Admins في مختبرك واحكم على كل اسم.",
          en: "List Domain Admins in your lab and judge every name.",
        },
        requirements: {
          ar: [
            "نفّذ في مختبر معزول فقط ووثّق المخرجات الحرفية.",
            "فسّر النتيجة بجملة واحدة قبل الانتقال للحل.",
          ],
          en: [
            "Run only in an isolated lab and document literal output.",
            "Interpret the result in one sentence before reading the solution.",
          ],
        },
        solution: {
          language: "powershell",
          code: "Get-ADGroupMember 'Domain Admins' | Select-Object Name, SamAccountName, ObjectClass",
          explanation: {
            ar: "كل عضو هنا يملك المجال؛ حساب خدمة أو مستخدم يومي في القائمة إصلاح فوري.",
            en: "Every member owns the domain; a service or daily account here is an immediate fix.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تمييز غابة ومجال ووحدة تنظيمية وحد كل منها",
      "تصميم OUs بحسب الإدارة والسياسة لا الهيكل الورقي فقط",
      "جرد كائنات AD أساسية بـPowerShell قراءة فقط",
    ],
    takeawaysEn: [
      "Distinguish forest, domain, OU, and each boundary",
      "Design OUs by administration and policy, not org chart alone",
      "Inventory basic AD objects with read-only PowerShell",
    ],
    glossary: [
      {
        term: "Forest",
        definition: {
          ar: "غابة: حد الأمان الأعلى يضم مجالات بثقة تلقائية.",
          en: "Top security boundary containing domains with automatic trusts.",
        },
      },
      {
        term: "Domain Controller",
        definition: {
          ar: "متحكم مجال: خادم مصادقة ودليل ونسخ.",
          en: "Authentication, directory, and replication server.",
        },
      },
      {
        term: "Distinguished Name",
        definition: {
          ar: "اسم مميز يحدد موضع الكائن الكامل في الدليل.",
          en: "Full path identifying an object's directory location.",
        },
      },
      {
        term: "Replication",
        definition: {
          ar: "نسخ تغييرات الدليل بين المتحكمات.",
          en: "Copying directory changes between DCs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Get-ADDomainController -Discover -Service PrimaryDC | Select-Object Name, Domain, Site\n$env:USERDNSDOMAIN; whoami /fqdn",
    quiz: [
      {
        questionAr: "حد الأمان الأعلى في AD؟",
        questionEn: "Top security boundary in AD?",
        optionsAr: [
          "الوحدة التنظيمية OU",
          "الغابة Forest",
          "المجموعة",
          "الموقع Site",
        ],
        optionsEn: ["The OU", "The forest", "The group", "The site"],
        answer: 1,
        explanationAr: "المجال حد إداري، الغابة حد أمان.",
        explanationEn: "Domain is administrative; forest is security.",
      },
      {
        questionAr: "الفرق بين OU ومجموعة؟",
        questionEn: "OU vs group difference?",
        optionsAr: [
          "مترادفان",
          "OU للصلاحيات فقط",
          "OU موضع الكائن، مجموعة عضوية تمنح صلاحية",
          "مجموعة لربط GPO",
        ],
        optionsEn: [
          "Synonyms",
          "OU only for permissions",
          "OU is object location; group membership grants rights",
          "Group links GPOs",
        ],
        answer: 2,
        explanationAr: "مكان مقابل عضوية.",
        explanationEn: "Location versus membership.",
      },
      {
        questionAr: "حساب خدمة في Domain Admins؟",
        questionEn: "Service account in Domain Admins?",
        optionsAr: [
          "طبيعي للتثبيت",
          "مطلوب دائمًا",
          "آمن إن كلمة مروره قوية فقط",
          "خطر يجب إزالته بأقل صلاحية",
        ],
        optionsEn: [
          "Normal for installs",
          "Always required",
          "Safe if password strong only",
          "Danger; remove with least privilege",
        ],
        answer: 3,
        explanationAr: "اختراق الخدمة يعني المجال.",
        explanationEn: "Service compromise means the domain.",
      },
      {
        questionAr: "متحكم مجال يُستخدم للتصفح والبريد؟",
        questionEn: "DC used for browsing and mail?",
        optionsAr: [
          "ممنوع عمليًا: أعلى أصل يعزل ويحصن",
          "مستحسن لتوفير خادم",
          "لا أثر",
          "يُسرع النسخ",
        ],
        optionsEn: [
          "Practically forbidden: top asset, isolate and harden",
          "Good to save a server",
          "No effect",
          "Speeds replication",
        ],
        answer: 0,
        explanationAr: "قلب الهوية لا مكتب عمل.",
        explanationEn: "Identity heart, not a workstation.",
      },
    ],
  },
  {
    slug: "kerberos-ldap-ntlm-comparison",
    titleAr:
      "Kerberos وLDAP وNTLM: كيف تثبت الهوية وتُستعلم وتُقارن البروتوكولات",
    titleEn:
      "Kerberos, LDAP, and NTLM: proving identity, querying the directory, comparing protocols",
    summaryAr:
      "مصادقة Kerberos بالتذاكر، استعلام LDAP وربطه الآمن، NTLM القديم ومخاطر الترحيل، وجدول مقارنة دفاعي يقرر ما يبقى وما يُعطَّل تدريجيًا.",
    summaryEn:
      "Ticket-based Kerberos authentication, LDAP queries and secure binding, legacy NTLM and relay risk, and a defensive comparison table deciding what stays and what is phased out.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview",
    prerequisitesAr: [
      "أساسيات استخدام Windows وفتح PowerShell؛ يُشرح كل مصطلح جديد عند أول ظهوره.",
      "تدريب في مختبر معزول تملكه أو لديك تصريح صريح به فقط؛ لا تجارب على أنظمة حقيقية أو حسابات غيرك.",
      "نسخ تقييمية أو مرخصة بشروط Microsoft الحالية للمختبر، لا للإنتاج.",
    ],
    prerequisitesEn: [
      "Basic Windows use and opening PowerShell; every new term is explained at first use.",
      "Training only in an isolated lab you own or are explicitly authorized for; no experiments on real systems or others' accounts.",
      "Evaluation or licensed editions under current Microsoft terms for the lab, not production.",
    ],
    objectivesAr: [
      "تتبع تدفق Kerberos: TGT ثم تذكرة خدمة",
      "شرح LDAP بحثًا وربطًا وفرق LDAPS والتوقيع",
      "شرح NTLM تحديًا واستجابة ولماذا يضعف أمام الترحيل",
      "مقارنة البروتوكولات الثلاثة دفاعيًا بجدول قرار",
      "فحص تذاكر جلسة مختبر بـklist دون لمس اعتماد غيرك",
    ],
    objectivesEn: [
      "Trace Kerberos flow: TGT then service ticket",
      "Explain LDAP search and bind, LDAPS and signing",
      "Explain NTLM challenge-response and relay weakness",
      "Compare the three protocols defensively in a decision table",
      "Inspect your lab session tickets with klist without touching others' credentials",
    ],
    explanationAr: [
      "Kerberos بروتوكول مصادقة بالتذاكر: تسجل دخولك مرة لمركز توزيع المفاتيح (KDC على متحكم المجال) فتحصل تذكرة منح تذاكر (TGT)، ثم تطلب بها تذاكر خدمة (Service Tickets) لكل خادم دون إرسال كلمة مرورك مجددًا. الوقت المتزامن وDNS السليم شرطاه الصامتان؛ انحراف ساعة كبير يكسر الدخول برسائل غامضة.",
      "LDAP بروتوكول استعلام الدليل وتعديله: بحث عن مستخدمين ومجموعات وخصائص، وربط (Bind) بمصادقة. LDAP صريح على 389 يكشف الاستعلامات وربطًا بسيطًا قد يكشف كلمة مرور؛ LDAPS على 636 بتشفير TLS أو توقيع LDAP وقناة موثقة هي الاتجاه الصحيح، ورفض الربط غير الموقع خطوة تحصين مخططة بتدقيق عملاء قدامى أولًا.",
      "NTLM بروتوكول تحدي واستجابة قديم: الخادم يرسل تحديًا والعميل يرد بتجزئة مشتقة من كلمة المرور دون إرسالها. ضعفه البنيوي أنه لا يصادق الخادم للعميل بقوة Kerberos، فيُرحَّل (Relay) لخادم آخر إن لم توجد حمايات كتوقيع SMB وEPA. الهدف تقليل NTLM ومراقبته لا كسر تطبيقات قديمة فجأة بلا خطة.",
    ],
    explanationEn: [
      "Kerberos is ticket authentication: log on once to the Key Distribution Center (KDC on a DC) for a Ticket Granting Ticket (TGT), then request service tickets per server without resending your password. Synchronized time and healthy DNS are its silent prerequisites; large clock skew breaks logon cryptically.",
      "LDAP queries and modifies the directory: searching users, groups, attributes, and binding with authentication. Plain LDAP on 389 exposes queries and simple binds may expose passwords; LDAPS on 636 with TLS, or LDAP signing and channel binding, is the right direction — refusing unsigned binds is a planned hardening step after auditing legacy clients.",
      "NTLM is legacy challenge-response: server sends a challenge, client replies with a password-derived hash response without sending the password. Its structural weakness is not authenticating the server to the client as Kerberos does, enabling relay to another server without protections like SMB signing and EPA. Goal: reduce and monitor NTLM, not break legacy apps suddenly without a plan.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: بعد دخولك مختبر المجال، ما التذاكر التي تحملها جلستك فعلًا؟ اعرضها قراءة فقط.",
            "(1) klist يعرض تذاكر جلستك: TGT لخدمة krbtgt وتذكرة خدمة LDAP لمتحكم المجال، بنوع تشفير AES ووقت انتهاء. (2) nltest /dsgetdc يكتشف متحكم المجال وعنوانه. لا تعرض تذاكر غيرك ولا تنسخها؛ هذه جلستك أنت في مختبرك فقط.",
          ],
          en: [
            "Easy scenario first: after logging into the lab domain, what tickets does your session actually hold? Display them read-only.",
            "(1) klist shows your session tickets: a TGT for krbtgt and an LDAP service ticket for the DC, AES encryption, expiry time. (2) nltest /dsgetdc discovers the DC and its address. Never display or copy others' tickets; this is your own lab session only.",
          ],
        },
        code: {
          language: "powershell",
          snippet: "klist\nnltest /dsgetdc:lab.local",
          expectedOutput:
            "Current LogonId is 0:0x3e7\nCached Tickets: (2)\n#0>     Client: student @ LAB.LOCAL\n        Server: krbtgt/LAB.LOCAL @ LAB.LOCAL\n        KerbTicket Encryption Type: AES-256-CTS-HMAC-SHA1-96\n        End Time: 28/12/2026 19:14:02\n#1>     Client: student @ LAB.LOCAL\n        Server: ldap/DC01.lab.local @ LAB.LOCAL\n        End Time: 28/12/2026 19:14:02\n\n           DC: \\\\DC01.lab.local\n      Address: 192.168.56.10",
          explanation: {
            ar: "(1) klist يعرض تذاكر جلستك: TGT لخدمة krbtgt وتذكرة خدمة LDAP لمتحكم المجال، بنوع تشفير AES ووقت انتهاء. (2) nltest /dsgetdc يكتشف متحكم المجال وعنوانه. لا تعرض تذاكر غيرك ولا تنسخها؛ هذه جلستك أنت في مختبرك فقط.",
            en: "(1) klist shows your session tickets: a TGT for krbtgt and an LDAP service ticket for the DC, AES encryption, expiry time. (2) nltest /dsgetdc discovers the DC and its address. Never display or copy others' tickets; this is your own lab session only.",
          },
        },
      },
      {
        title: {
          ar: "تعمق: ما وراء السيناريو السهل",
          en: "Going deeper: beyond the easy scenario",
        },
        paragraphs: {
          ar: [
            "هجمات Kerberos بمدخل دفاعي فقط: حسابات خدمة بكلمات مرور ضعيفة وتذاكر خدمة قابلة للكسر دون اتصال (Kerberoasting دفاعيًا)، وتفويض غير مقيد (Unconstrained Delegation) خطير، وحسابات بلا تشفير AES حديث. الدفاع: كلمات مرور خدمة طويلة عشوائية أو gMSA، تفويض مقيد، ومراقبة طلبات تذاكر شاذة. لا تنفيذ هجوم هنا؛ فهم سطحه لبناء الدفاع.",
            "تدقيق NTLM قبل تقليله: فعّل تدقيق استخدام NTLM على المتحكمات والخوادم، واجرد التطبيقات المعتمدة عليه، ثم قيّد تدريجيًا مع توقيع SMB وLDAP وEPA. إطفاء مفاجئ في إنتاج يكسر مصادقة تطبيقات قديمة ويعيدك للخلف تحت الضغط.",
          ],
          en: [
            "Kerberos attacks, defensive intro only: service accounts with weak passwords whose service tickets can be cracked offline (Kerberoasting, defensively), dangerous unconstrained delegation, accounts without modern AES. Defense: long random service passwords or gMSA, constrained delegation, monitoring anomalous ticket requests. No attack execution here; understand the surface to build defense.",
            "Audit NTLM before reducing it: enable NTLM usage auditing on DCs and servers, inventory dependent applications, then restrict gradually with SMB/LDAP signing and EPA. Sudden production shutdown breaks legacy authentication and forces retreat under pressure.",
          ],
        },
      },
      {
        title: {
          ar: "جدول قرار: ماذا تفعل في كل حالة؟",
          en: "Decision table: what to do in each case",
        },
        paragraphs: {
          ar: [
            "استخدم الجدول قرارًا أوليًا ثم تحقق بالسياق والدليل قبل التنفيذ في مختبرك المعزول.",
          ],
          en: [
            "Use the table as a first decision, then verify with context and evidence before acting in your isolated lab.",
          ],
        },
        table: {
          title: { ar: "قرارات الدرس", en: "Lesson decisions" },
          headers: {
            ar: ["الحالة", "القرار الدفاعي"],
            en: ["Situation", "Defensive decision"],
          },
          rows: [
            {
              cellsAr: [
                "مصادقة مجال حديثة",
                "Kerberos بتذاكر وAES ووقت متزامن",
              ],
              cellsEn: [
                "Modern domain authentication",
                "Kerberos tickets, AES, synced time",
              ],
            },
            {
              cellsAr: [
                "استعلام دليل من تطبيق",
                "LDAPS أو LDAP موقع بقناة موثقة",
              ],
              cellsEn: [
                "App directory queries",
                "LDAPS or signed LDAP with channel binding",
              ],
            },
            {
              cellsAr: [
                "تطبيق قديم يفرض NTLM",
                "عزل وتدقيق وخطة تقليل وتوقيع SMB",
              ],
              cellsEn: [
                "Legacy app forcing NTLM",
                "Isolate, audit, reduction plan, SMB signing",
              ],
            },
          ],
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: تذكرة كيربيروس في رحلة تسجيل دخول واحدة",
          "en": "Hands-on: a Kerberos ticket through one login journey"
        },
        "paragraphs": {
          "ar": [
            "كيربيروس (Kerberos) بروتوكول مصادقة الشبكات في بيئات Active Directory: بدل إرسال كلمة مرورك لكل خدمة، تثبت هويتك مرة لمركز توزيع المفاتيح (KDC) فيمنحك تذكرة منح التذاكر (TGT)، وبها تطلب تذكرة خدمة لكل خادم تزوره. كلمة المرور لا تسافر على الشبكة بعد الدخول الأول، والتذاكر قصيرة العمر فتسرّبها أقل ضررًا من تسرّب كلمة المرور.",
            "تتبّع الرحلة في الجدول: تسجيل الدخول يطلب TGT، وفتح مجلد مشترك يطلب تذكرة خدمة لذلك الخادم، والخادم يتحقق من التذكرة محليًا دون سؤال KDC كل مرة. قارن بـNTLM القديم الذي يعتمد تحديًا وردًا بتجزئة كلمة المرور في كل مرة، وهو ما يجعله عرضة لتمرير التجزئة (Pass-the-Hash). لهذا تُعطّل بيئات حديثة NTLM حيث أمكن وتفضّل كيربيروس مع تشفير AES. والأمر klist على جهازك يعرض تذاكرك الحالية ومواعيد انتهائها؛ جرّبه بعد تسجيل الدخول لترى الرحلة بعينك."
          ],
          "en": [
            "Kerberos is the network authentication protocol in Active Directory environments: instead of sending your password to every service, you prove identity once to the key distribution center (KDC), which grants a ticket-granting ticket (TGT), and with it you request a service ticket for each server you visit. The password does not travel the network after first login, and tickets are short-lived, so leaking one harms less than leaking the password.",
            "Follow the journey in the table: login requests the TGT, opening a shared folder requests a service ticket for that server, and the server verifies the ticket locally without asking the KDC each time. Compare legacy NTLM, relying on challenge-response with the password hash every time, making it vulnerable to pass-the-hash. That is why modern environments disable NTLM where possible and prefer Kerberos with AES encryption. The klist command on your machine shows your current tickets and expiry times; try it after login to see the journey yourself."
          ]
        },
        "code": {
          "language": "powershell",
          "snippet": "# عرض تذاكر كيربيروس الحالية ومواعيد انتهائها\nklist\n\n# حذف التذاكر المخزنة (لتجربة دخول نظيف في مختبرك)\nklist purge",
          "explanation": {
            "ar": "أمر واحد يعرض تذاكرك الحالية: تذكرة منح التذاكر وتذاكر الخدمات ومواعيد انتهائها.",
            "en": "One command shows your current tickets: the ticket-granting ticket, service tickets, and their expiry times."
          },
          "expectedOutput": "Cached Tickets: (2)\n#0> Client: mona @ COMPANY.LOCAL\n    Server: krbtgt/COMPANY.LOCAL\n    End Time: today 18:00\n#1> Server: cifs/fileserver.company.local"
        },
        "table": {
          "title": {
            "ar": "جدول: رحلة تذكرة كيربيروس",
            "en": "Table: the Kerberos ticket journey"
          },
          "headers": {
            "ar": [
              "الخطوة",
              "من يسأل من",
              "النتيجة"
            ],
            "en": [
              "Step",
              "Who asks whom",
              "Result"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "تسجيل الدخول",
                "جهازك يسأل KDC",
                "تذكرة منح التذاكر TGT"
              ],
              "cellsEn": [
                "Login",
                "Your machine asks the KDC",
                "Ticket-granting ticket (TGT)"
              ]
            },
            {
              "cellsAr": [
                "فتح مجلد مشترك",
                "جهازك يقدّم TGT إلى KDC",
                "تذكرة خدمة لخادم الملفات"
              ],
              "cellsEn": [
                "Opening a shared folder",
                "Your machine presents the TGT to the KDC",
                "Service ticket for the file server"
              ]
            },
            {
              "cellsAr": [
                "دخول الخادم",
                "جهازك يقدّم تذكرة الخدمة",
                "الخادم يتحقق محليًا ويسمح"
              ],
              "cellsEn": [
                "Entering the server",
                "Your machine presents the service ticket",
                "Server verifies locally and allows"
              ]
            }
          ]
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "خطأ شائع 1", en: "Common mistake 1" },
        body: {
          ar: "LDAP صريح بربط بسيط وكلمة مرور عبر الشبكة.",
          en: "Plain LDAP simple bind sending passwords over the network.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "حساب خدمة بكلمة مرور بشرية قصيرة وتذكرة Kerberos.",
          en: "Service account with a short human password and Kerberos ticket.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "إطفاء NTLM فجأة بلا تدقيق اعتماديات.",
          en: "Switching NTLM off suddenly with no dependency audit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1 في مختبرك المعزول",
          en: "Exercise 1 in your isolated lab",
        },
        prompt: {
          ar: "اعرض تذاكرك وحدد TGT وتذاكر الخدمة وأوقات انتهائها في مختبرك.",
          en: "Show your tickets and identify TGT, service tickets, and expiries in your lab.",
        },
        requirements: {
          ar: [
            "نفّذ في مختبر معزول فقط ووثّق المخرجات الحرفية.",
            "فسّر النتيجة بجملة واحدة قبل الانتقال للحل.",
          ],
          en: [
            "Run only in an isolated lab and document literal output.",
            "Interpret the result in one sentence before reading the solution.",
          ],
        },
        solution: {
          language: "powershell",
          code: "klist | Select-String 'Server:|End Time:'",
          explanation: {
            ar: "krbtgt هي TGT؛ البقية تذاكر خدمة لخوادم محددة بعمر محدود.",
            en: "krbtgt is the TGT; the rest are service tickets for specific servers with limited life.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "تحقق من انحراف وقت مختبرك عن متحكم المجال.",
          en: "Check your lab clock skew against the domain controller.",
        },
        requirements: {
          ar: [
            "نفّذ في مختبر معزول فقط ووثّق المخرجات الحرفية.",
            "فسّر النتيجة بجملة واحدة قبل الانتقال للحل.",
          ],
          en: [
            "Run only in an isolated lab and document literal output.",
            "Interpret the result in one sentence before reading the solution.",
          ],
        },
        solution: {
          language: "powershell",
          code: "w32tm query /status\nnet time \\\\DC01.lab.local",
          explanation: {
            ar: "Kerberos يتحمل عادة خمس دقائق افتراضيًا؛ NTP سليم يمنع أعطال دخول غامضة.",
            en: "Kerberos tolerates five minutes by default; healthy NTP prevents cryptic logon failures.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تتبع تدفق Kerberos: TGT ثم تذكرة خدمة",
      "شرح NTLM تحديًا واستجابة ولماذا يضعف أمام الترحيل",
      "فحص تذاكر جلسة مختبر بـklist دون لمس اعتماد غيرك",
    ],
    takeawaysEn: [
      "Trace Kerberos flow: TGT then service ticket",
      "Explain NTLM challenge-response and relay weakness",
      "Inspect your lab session tickets with klist without touching others' credentials",
    ],
    glossary: [
      {
        term: "TGT",
        definition: {
          ar: "تذكرة منح تذاكر تطلب بها تذاكر خدمة دون كلمة مرور مجددًا.",
          en: "Ticket Granting Ticket used to request service tickets.",
        },
      },
      {
        term: "KDC",
        definition: {
          ar: "مركز توزيع مفاتيح Kerberos على متحكم المجال.",
          en: "Kerberos Key Distribution Center on a DC.",
        },
      },
      {
        term: "LDAPS",
        definition: {
          ar: "LDAP مشفر بـTLS على منفذ 636 عادة.",
          en: "LDAP over TLS, usually port 636.",
        },
      },
      {
        term: "NTLM Relay",
        definition: {
          ar: "ترحيل مصادقة NTLM لخادم آخر دفاعيًا بلا حمايات توقيع.",
          en: "Relaying NTLM auth to another server absent signing protections.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "klist\nnltest /dsgetdc:lab.local",
    quiz: [
      {
        questionAr: "بعد TGT، الوصول لخادم ملفات يحتاج؟",
        questionEn: "After a TGT, reaching a file server needs?",
        optionsAr: [
          "إرسال كلمة المرور نصيًا",
          "حسابًا محليًا جديدًا",
          "تذكرة خدمة لذلك الخادم",
          "إعادة إقلاع",
        ],
        optionsEn: [
          "Sending password in clear",
          "A new local account",
          "A service ticket for that server",
          "Reboot",
        ],
        answer: 2,
        explanationAr: "تذاكر خدمة لكل خدمة.",
        explanationEn: "Service tickets per service.",
      },
      {
        questionAr: "LDAP صريح بربط بسيط خطر لأنه؟",
        questionEn: "Plain LDAP simple bind is risky because?",
        optionsAr: [
          "بطيء فقط",
          "لا يدعم البحث",
          "يحتاج Kerberos",
          "قد يكشف كلمة المرور والاستعلامات على الشبكة",
        ],
        optionsEn: [
          "Only slow",
          "No search support",
          "Needs Kerberos",
          "May expose password and queries on the network",
        ],
        answer: 3,
        explanationAr: "LDAPS أو توقيع هو الاتجاه.",
        explanationEn: "LDAPS or signing is the direction.",
      },
      {
        questionAr: "ضعف NTLM البنيوي أمام الترحيل؟",
        questionEn: "NTLM structural relay weakness?",
        optionsAr: [
          "لا يصادق الخادم للعميل بقوة Kerberos",
          "كلمة المرور ترسل نصيًا دائمًا",
          "لا يعمل على شبكة",
          "يحتاج وقتًا متزامنًا",
        ],
        optionsEn: [
          "Does not authenticate server to client like Kerberos",
          "Password always sent clear",
          "Does not work on networks",
          "Needs synced time",
        ],
        answer: 0,
        explanationAr: "توقيع SMB وEPA يخففان.",
        explanationEn: "SMB signing and EPA mitigate.",
      },
      {
        questionAr: "انحراف ساعة كبير يكسر غالبًا؟",
        questionEn: "Large clock skew usually breaks?",
        optionsAr: ["NTFS", "مصادقة Kerberos", "الجدار", "الطباعة فقط"],
        optionsEn: [
          "NTFS",
          "Kerberos authentication",
          "Firewall",
          "Printing only",
        ],
        answer: 1,
        explanationAr: "التذاكر مختومة بالوقت.",
        explanationEn: "Tickets are time-stamped.",
      },
    ],
  },
  {
    slug: "windows-hardening-laps-least-privilege",
    titleAr: "تحصين Windows وAD: LAPS وأقل صلاحية وتعطيل البروتوكولات القديمة",
    titleEn:
      "Windows and AD hardening: LAPS, least privilege, and disabling legacy protocols",
    summaryAr:
      "خط أساس تحصين عملي: كلمات مدير محلي فريدة بـWindows LAPS، طبقات إدارة (Tiering)، تعطيل SMBv1 وNTLM تدريجيًا، وحماية اعتماد LSASS، بقياس قبل وبعد.",
    summaryEn:
      "A practical hardening baseline: unique local admin passwords with Windows LAPS, admin tiering, phasing out SMBv1 and NTLM, and LSASS credential protection, measured before and after.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-overview",
    prerequisitesAr: [
      "أساسيات استخدام Windows وفتح PowerShell؛ يُشرح كل مصطلح جديد عند أول ظهوره.",
      "تدريب في مختبر معزول تملكه أو لديك تصريح صريح به فقط؛ لا تجارب على أنظمة حقيقية أو حسابات غيرك.",
      "نسخ تقييمية أو مرخصة بشروط Microsoft الحالية للمختبر، لا للإنتاج.",
    ],
    prerequisitesEn: [
      "Basic Windows use and opening PowerShell; every new term is explained at first use.",
      "Training only in an isolated lab you own or are explicitly authorized for; no experiments on real systems or others' accounts.",
      "Evaluation or licensed editions under current Microsoft terms for the lab, not production.",
    ],
    objectivesAr: [
      "شرح Windows LAPS ودورة كلمة المدير المحلي",
      "تصميم طبقات إدارة تفصل متحكمات وخوادم وأجهزة عمل",
      "جرد بروتوكولات قديمة SMBv1 وNTLM قبل تعطيلها",
      "تفعيل حماية LSASS وفهم حدودها ومتطلباتها",
      "بناء خط أساس تحصين مقاس بقائمة تحقق ورجوع",
    ],
    objectivesEn: [
      "Explain Windows LAPS and local admin password rotation",
      "Design admin tiers separating DCs, servers, workstations",
      "Inventory legacy SMBv1 and NTLM before disabling",
      "Enable LSASS protection and understand limits and prerequisites",
      "Build a measured hardening baseline with checklist and rollback",
    ],
    explanationAr: [
      "Windows LAPS يدير كلمة مرور المدير المحلي لكل جهاز: عشوائية فريدة، تُحفظ في AD أو Entra ID بصلاحيات قراءة ضيقة، وتدور دوريًا وبعد الاستخدام. بهذا ينهار سيناريو «كلمة واحدة تفتح الأسطول» ويصبح اختراق جهاز حدثًا محصورًا لا مفتاحًا عامًا. قراءة كلمات LAPS صلاحية حساسة تُدقق وتُمنح لفريق دعم محدد فقط.",
      "طبقات الإدارة (Tiering): طبقة 0 متحكمات وهوية، طبقة 1 خوادم، طبقة 2 أجهزة عمل. حساب مدير مجال لا يسجل دخولًا على جهاز عمل عادي فيترك اعتماده لسرقة؛ وحساب دعم أجهزة لا يملك خوادم. الفصل بحسابات منفصلة لكل طبقة وقيود دخول GPO ومحطات إدارة مخصصة (PAW) عند النضج.",
      "البروتوكولات القديمة تُجرد ثم تُعطل: SMBv1 بلا حمايات حديثة ويُعطل حيث لا اعتماد، وNTLM يُقلل بتدقيق، وLLMNR/NBT-NS تسميم أسماء دفاعيًا يُعطل في بيئات DNS سليمة، وWinRM/RDP يُقصران على إدارة. كل تعطيل بقياس اعتماد ورجوع، لا بحماس ليلة واحدة.",
    ],
    explanationEn: [
      "Windows LAPS manages each machine's local admin password: unique random, stored in AD or Entra ID with narrow read permissions, rotated periodically and after use. The 'one password opens the fleet' scenario collapses; one compromised PC stays contained, not a master key. Reading LAPS passwords is a sensitive, audited permission for a defined support team only.",
      "Admin tiering: Tier 0 DCs and identity, Tier 1 servers, Tier 2 workstations. A domain admin never logs onto a normal workstation leaving credentials to steal; a workstation support account owns no servers. Separation via per-tier accounts, GPO logon restrictions, and privileged access workstations (PAW) at maturity.",
      "Legacy protocols are inventoried then disabled: SMBv1 lacks modern protections and is disabled where nothing depends on it, NTLM is reduced with auditing, LLMNR/NBT-NS name poisoning is disabled defensively in healthy-DNS environments, WinRM/RDP are scoped to management. Every disable with dependency measurement and rollback, not one night's enthusiasm.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: هل SMBv1 مفعّل على مختبرك؟ وهل LSASS محمي؟ فحص قراءة فقط قبل أي تعطيل.",
            "(1) Get-SmbServerConfiguration يعرض SMBv1 معطلًا كما يجب وSMB2 مفعّلًا، لكن توقيع SMB غير مفروض — بند تحصين تالٍ بعد اختبار عملاء. (2) RunAsPPL=1 يعني LSASS يعمل عملية محمية (Protected Process Light) فيصعب عبث العمليات العادية بذاكرته. وثّق القيم قبل تغيير أي منها.",
          ],
          en: [
            "Easy scenario first: is SMBv1 enabled on your lab? Is LSASS protected? Read-only check before disabling anything.",
            "(1) Get-SmbServerConfiguration shows SMBv1 disabled as it should be, SMB2 on, but SMB signing not required — a next hardening item after client testing. (2) RunAsPPL=1 means LSASS runs as Protected Process Light, resisting tampering by normal processes. Document values before changing any.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "Get-SmbServerConfiguration | Select-Object EnableSMB1Protocol, EnableSMB2Protocol, RequireSecuritySignature\nGet-ItemProperty 'HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Lsa' -Name RunAsPPL -ErrorAction SilentlyContinue",
          expectedOutput:
            "EnableSMB1Protocol EnableSMB2Protocol RequireSecuritySignature\n------------------ ------------------ ------------------------\n             False               True                    False\n\nRunAsPPL : 1",
          explanation: {
            ar: "(1) Get-SmbServerConfiguration يعرض SMBv1 معطلًا كما يجب وSMB2 مفعّلًا، لكن توقيع SMB غير مفروض — بند تحصين تالٍ بعد اختبار عملاء. (2) RunAsPPL=1 يعني LSASS يعمل عملية محمية (Protected Process Light) فيصعب عبث العمليات العادية بذاكرته. وثّق القيم قبل تغيير أي منها.",
            en: "(1) Get-SmbServerConfiguration shows SMBv1 disabled as it should be, SMB2 on, but SMB signing not required — a next hardening item after client testing. (2) RunAsPPL=1 means LSASS runs as Protected Process Light, resisting tampering by normal processes. Document values before changing any.",
          },
        },
      },
      {
        title: {
          ar: "تعمق: ما وراء السيناريو السهل",
          en: "Going deeper: beyond the easy scenario",
        },
        paragraphs: {
          ar: [
            "حماية اعتماد إضافية: Credential Guard يعزل أسرار الدخول في بيئة افتراضية على عتاد ونسخ مدعومة، وRemote Credential Guard لدخول RDP، وحظر تخزين اعتماد نصي WDigest. كلها بمتطلبات عتاد وترخيص وإصدار يجب التحقق منها بصدق قبل وعد بها — راجع وثائق Microsoft لنسختك تحديدًا.",
            "خط أساس قابل للقياس: قائمة بنود بحالة قبل/بعد ودليل أمر لكل بند ومالك وتاريخ مراجعة، مستندة لخطوط Microsoft الأمنية أو CIS Benchmarks بترخيصها. تحصين بلا قياس رأي؛ وتحصين بلا رجوع مخاطرة تشغيل.",
          ],
          en: [
            "More credential protection: Credential Guard isolates logon secrets in a virtualized environment on supported hardware/editions, Remote Credential Guard for RDP, and blocking WDigest plaintext credential storage. All have hardware, licensing, and edition prerequisites to verify honestly before promising them — check Microsoft docs for your exact version.",
            "A measurable baseline: checklist items with before/after state, command evidence per item, owner, and review date, based on Microsoft security baselines or CIS Benchmarks under their licensing. Hardening without measurement is opinion; without rollback, operational risk.",
          ],
        },
      },
      {
        title: {
          ar: "جدول قرار: ماذا تفعل في كل حالة؟",
          en: "Decision table: what to do in each case",
        },
        paragraphs: {
          ar: [
            "استخدم الجدول قرارًا أوليًا ثم تحقق بالسياق والدليل قبل التنفيذ في مختبرك المعزول.",
          ],
          en: [
            "Use the table as a first decision, then verify with context and evidence before acting in your isolated lab.",
          ],
        },
        table: {
          title: { ar: "قرارات الدرس", en: "Lesson decisions" },
          headers: {
            ar: ["الحالة", "القرار الدفاعي"],
            en: ["Situation", "Defensive decision"],
          },
          rows: [
            {
              cellsAr: [
                "كلمة مدير محلي موحدة",
                "Windows LAPS فريدة مدوّرة بقراءة ضيقة مدققة",
              ],
              cellsEn: [
                "Shared local admin password",
                "Windows LAPS unique rotated, narrow audited read",
              ],
            },
            {
              cellsAr: [
                "مدير مجال يدخل أجهزة عمل",
                "طبقات إدارة وحسابات منفصلة وقيود دخول",
              ],
              cellsEn: [
                "Domain admin logs onto workstations",
                "Tiering, separate accounts, logon restrictions",
              ],
            },
            {
              cellsAr: [
                "SMBv1 مفعّل بلا اعتماد معروف",
                "جرد ثم تعطيل ومراقبة كسر",
              ],
              cellsEn: [
                "SMBv1 on, no known dependency",
                "Inventory, disable, watch for breakage",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "خطأ شائع 1", en: "Common mistake 1" },
        body: {
          ar: "قراءة كلمات LAPS متاحة لكل فريق الدعم بلا تدقيق.",
          en: "LAPS password read open to all support without auditing.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "تعطيل بروتوكول قديم في إنتاج بلا جرد اعتماديات.",
          en: "Disabling a legacy protocol in production with no dependency inventory.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "حساب واحد مدير مجال وخوادم وأجهزة عمل معًا.",
          en: "One account admin of domain, servers, and workstations together.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1 في مختبرك المعزول",
          en: "Exercise 1 in your isolated lab",
        },
        prompt: {
          ar: "اجرد ميزات Windows القديمة المفعّلة على مختبرك قراءة فقط.",
          en: "Inventory enabled legacy Windows features on your lab read-only.",
        },
        requirements: {
          ar: [
            "نفّذ في مختبر معزول فقط ووثّق المخرجات الحرفية.",
            "فسّر النتيجة بجملة واحدة قبل الانتقال للحل.",
          ],
          en: [
            "Run only in an isolated lab and document literal output.",
            "Interpret the result in one sentence before reading the solution.",
          ],
        },
        solution: {
          language: "powershell",
          code: "Get-WindowsOptionalFeature -Online | Where-Object { $_.State -eq 'Enabled' -and $_.FeatureName -match 'SMB1|Telnet|TFTP' } | Select-Object FeatureName, State",
          explanation: {
            ar: "لا نتائج نتيجة صحية؛ أي ميزة قديمة مفعّلة تحتاج مبررًا موثقًا أو تعطيلًا مخططًا.",
            en: "No results is healthy; any enabled legacy feature needs documented justification or planned disable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "تحقق من سياسة LAPS المطبقة على مختبرك من السجل والسياسة.",
          en: "Check LAPS policy applied to your lab via registry and policy.",
        },
        requirements: {
          ar: [
            "نفّذ في مختبر معزول فقط ووثّق المخرجات الحرفية.",
            "فسّر النتيجة بجملة واحدة قبل الانتقال للحل.",
          ],
          en: [
            "Run only in an isolated lab and document literal output.",
            "Interpret the result in one sentence before reading the solution.",
          ],
        },
        solution: {
          language: "powershell",
          code: "Get-ItemProperty 'HKLM:\\Software\\Microsoft\\Policies\\LAPS' -ErrorAction SilentlyContinue\ngpresult /r /scope:computer | Select-String -Pattern 'LAPS'",
          explanation: {
            ar: "غياب السياسة يعني LAPS غير مهيأ؛ لا تدّعِ حماية غير موجودة في تقرير تحصين.",
            en: "Missing policy means LAPS unconfigured; never claim absent protection in a hardening report.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شرح Windows LAPS ودورة كلمة المدير المحلي",
      "جرد بروتوكولات قديمة SMBv1 وNTLM قبل تعطيلها",
      "بناء خط أساس تحصين مقاس بقائمة تحقق ورجوع",
    ],
    takeawaysEn: [
      "Explain Windows LAPS and local admin password rotation",
      "Inventory legacy SMBv1 and NTLM before disabling",
      "Build a measured hardening baseline with checklist and rollback",
    ],
    glossary: [
      {
        term: "Windows LAPS",
        definition: {
          ar: "إدارة كلمة مدير محلي فريدة مدوّرة لكل جهاز.",
          en: "Unique rotating local admin password management per machine.",
        },
      },
      {
        term: "Tiering",
        definition: {
          ar: "طبقات إدارة تفصل الهوية والخوادم وأجهزة العمل.",
          en: "Admin tiers separating identity, servers, workstations.",
        },
      },
      {
        term: "RunAsPPL",
        definition: {
          ar: "تشغيل LSASS عملية محمية ضد العبث.",
          en: "Running LSASS as a protected process against tampering.",
        },
      },
      {
        term: "SMB Signing",
        definition: {
          ar: "توقيع SMB ضد الترحيل والعبث بالجلسة.",
          en: "SMB signing against relay and session tampering.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Get-SmbServerConfiguration | Select-Object EnableSMB1Protocol, EnableSMB2Protocol, RequireSecuritySignature\nGet-ItemProperty 'HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Lsa' -Name RunAsPPL -ErrorAction SilentlyContinue",
    quiz: [
      {
        questionAr: "LAPS يحل أساسًا مشكلة؟",
        questionEn: "LAPS primarily solves?",
        optionsAr: [
          "بطء الشبكة",
          "امتلاء القرص",
          "ضعف Wi-Fi",
          "كلمة مدير محلي موحدة على الأسطول",
        ],
        optionsEn: [
          "Slow network",
          "Full disk",
          "Weak Wi-Fi",
          "Shared local admin password fleet-wide",
        ],
        answer: 3,
        explanationAr: "تفرد وتدوير لكل جهاز.",
        explanationEn: "Unique and rotated per machine.",
      },
      {
        questionAr: "مدير مجال على جهاز عمل عادي خطر لأنه؟",
        questionEn: "Domain admin on a normal workstation is risky because?",
        optionsAr: [
          "يترك اعتمادًا عالي القيمة لسرقة محلية",
          "يبطئ الجهاز",
          "يغير الخلفية",
          "يكسر الطباعة",
        ],
        optionsEn: [
          "Leaves high-value credentials for local theft",
          "Slows the PC",
          "Changes wallpaper",
          "Breaks printing",
        ],
        answer: 0,
        explanationAr: "الطبقات تفصل هذا الخطر.",
        explanationEn: "Tiering separates this risk.",
      },
      {
        questionAr: "قبل تعطيل SMBv1؟",
        questionEn: "Before disabling SMBv1?",
        optionsAr: [
          "تعطيل فوري شامل",
          "جرد اعتماديات وقياس ورجوع",
          "حذف المشاركات",
          "إطفاء الجدار",
        ],
        optionsEn: [
          "Immediate everywhere",
          "Dependency inventory, measurement, rollback",
          "Delete shares",
          "Turn off firewall",
        ],
        answer: 1,
        explanationAr: "جرد ثم تعطيل مخطط.",
        explanationEn: "Inventory, then planned disable.",
      },
      {
        questionAr: "RunAsPPL=1 يعني؟",
        questionEn: "RunAsPPL=1 means?",
        optionsAr: [
          "LSASS معطل",
          "لا كلمات مرور",
          "LSASS عملية محمية ضد العبث",
          "تشفير قرص",
        ],
        optionsEn: [
          "LSASS disabled",
          "No passwords",
          "LSASS protected process against tampering",
          "Disk encryption",
        ],
        answer: 2,
        explanationAr: "حماية حارس الاعتماد.",
        explanationEn: "Guarding the credential guardian.",
      },
    ],
  },
];
