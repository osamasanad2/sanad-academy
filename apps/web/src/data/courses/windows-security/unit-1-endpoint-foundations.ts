import type { CourseLesson } from "@/data/course-types";

export const windowsUnit1Lessons: CourseLesson[] = [
  {
    slug: "windows-architecture-processes-services",
    titleAr:
      "معمارية Windows من الصفر: النواة والعمليات والخدمات (Kernel, Processes & Services)",
    titleEn: "Windows architecture from zero: kernel, processes, and services",
    summaryAr:
      "ما الذي يحدث من ضغط زر التشغيل حتى سطح المكتب؟ النواة (Kernel) ووضعا المستخدم والنواة، العمليات (Processes) والخيوط (Threads)، الخدمات (Services) وحساباتها، ولماذا هذه الخريطة هي أساس كل تحصين وكشف لاحق.",
    summaryEn:
      "What happens from power-on to desktop? The kernel, user vs kernel mode, processes and threads, services and their accounts — and why this map underpins all later hardening and detection.",
    duration: "75 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows/win32/procthread/processes-and-threads",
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
      "رسم طبقات Windows: عتاد، نواة، نظام فرعي، تطبيقات",
      "التمييز بين عملية وخيط ومقبض (Handle)",
      "قراءة العمليات والخدمات بـPowerShell وتفسير الحقول",
      "الحكم على خدمة: حسابها ونوع بدئها ومسارها التنفيذي",
      "ربط كل طبقة بسطح هجومها ودفاعها في مختبر معزول",
    ],
    objectivesEn: [
      "Draw the Windows layers: hardware, kernel, subsystem, applications",
      "Distinguish process, thread, and handle",
      "Read processes and services with PowerShell and interpret fields",
      "Judge a service: its account, start type, and binary path",
      "Map each layer to its attack surface and defense in an isolated lab",
    ],
    explanationAr: [
      "تخيل Windows مدينة: النواة (Kernel) هي البلدية التي تملك الطرق والكهرباء، والتطبيقات محلات لا تستطيع حفر الطريق بنفسها؛ تطلب من البلدية عبر واجهات رسمية (System Calls). هذا الفصل بين وضع المستخدم (User Mode) حيث تعيش التطبيقات، ووضع النواة (Kernel Mode) حيث يعمل قلب النظام وبرامج تشغيل العتاد (Drivers)، هو أول خط دفاع: عطل تطبيق لا يسقط النظام، وبرنامج خبيث في وضع المستخدم لا يملك النظام كله تلقائيًا.",
      "العملية (Process) حاوية معزولة: ذاكرة خاصة، ومقابض (Handles) لملفات ومفاتيح، ورمز وصول (Access Token) يقول من صاحبها وما صلاحياته. داخلها خيوط (Threads) تنفذ التعليمات فعليًا. الخدمة (Service) عملية خلفية بلا واجهة يديرها مدير التحكم بالخدمات (Service Control Manager - SCM)، تبدأ مع الإقلاع غالبًا وتعمل بحساب خاص مثل LocalSystem الأقوى على الجهاز — ولهذا حساب الخدمة قرار أمني لا تفصيل تقني.",
      "عند تسجيل الدخول: Winlogon يعرض شاشة الدخول، وLSASS يتحقق من بيانات الاعتماد مقابل قاعدة الحسابات المحلية (SAM) أو متحكم المجال (Domain Controller)، ثم يُبنى رمز وصول ويُفتح سطح المكتب ويُسجل حدث 4624 في سجل الأمان. كل خطوة من هذه تترك أثرًا ستقرأه في درس سجلات الأحداث، وكل مكوّن هدف محتمل ستفهم دفاعه لاحقًا.",
    ],
    explanationEn: [
      "Picture Windows as a city: the kernel is the municipality owning roads and power; applications are shops that cannot dig the road themselves — they ask via official system calls. This split between user mode (applications) and kernel mode (core OS and drivers) is the first defense line: an app crash need not fell the system, and user-mode malware does not automatically own the machine.",
      "A process is an isolated container: private memory, handles to files and keys, and an access token stating who owns it and with what rights. Threads inside it actually execute instructions. A service is a background process with no UI, managed by the Service Control Manager (SCM), usually starting at boot under a dedicated account such as LocalSystem — the most powerful local account — which makes a service account a security decision, not a technical detail.",
      "At logon: Winlogon shows the sign-in screen, LSASS verifies credentials against the local SAM database or a domain controller, an access token is built, the desktop opens, and event 4624 is written to the Security log. Each step leaves a trace you will read in the event-log lesson, and each component is a potential target whose defense you will learn later.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: جهاز مختبرك بطيء بعد الإقلاع. قبل أي أداة خارجية، اسأل النظام نفسه: ما العمليات الأكثر استهلاكًا للمعالج؟ وما حالة خدمة التحديث؟ ثلاث أوامر قراءة فقط، بلا صلاحيات مدير.",
            "(1) Get-Process يجلب كل العمليات، Sort-Object CPU -Descending يرتبها تنازليًا بزمن المعالج، Select-Object -First 3 يأخذ أول ثلاث مع الاسم والمعرف. (2) Get-Service wuauserv يسأل SCM عن خدمة Windows Update: حالتها ونوع بدئها. (3) whoami يطبع هويتك الحالية كما يراها رمز الوصول. غيّر -First 3 إلى 10 ولاحظ الفرق.",
          ],
          en: [
            "Easy scenario first: your lab PC is slow after boot. Before any external tool, ask the system itself: which processes use most CPU, and what is the update service state? Three read-only commands, no admin rights needed.",
            "(1) Get-Process lists processes, Sort-Object CPU -Descending sorts by CPU time, Select-Object -First 3 keeps the top three with name and Id. (2) Get-Service wuauserv asks the SCM about Windows Update: status and start type. (3) whoami prints your current identity as the access token sees it. Change -First 3 to 10 and observe.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "Get-Process | Sort-Object CPU -Descending | Select-Object -First 3 Name, Id, CPU\nGet-Service wuauserv | Select-Object Name, Status, StartType\nwhoami",
          expectedOutput:
            "Name     Id   CPU\n----     --   ---\nchrome 8124 145.20\nCode   6230  98.44\ndwm    1180  41.07\n\nName     Status StartType\n----     ------ ---------\nwuauserv Running Automatic\n\nlab-pc\\student",
          explanation: {
            ar: "(1) Get-Process يجلب كل العمليات، Sort-Object CPU -Descending يرتبها تنازليًا بزمن المعالج، Select-Object -First 3 يأخذ أول ثلاث مع الاسم والمعرف. (2) Get-Service wuauserv يسأل SCM عن خدمة Windows Update: حالتها ونوع بدئها. (3) whoami يطبع هويتك الحالية كما يراها رمز الوصول. غيّر -First 3 إلى 10 ولاحظ الفرق.",
            en: "(1) Get-Process lists processes, Sort-Object CPU -Descending sorts by CPU time, Select-Object -First 3 keeps the top three with name and Id. (2) Get-Service wuauserv asks the SCM about Windows Update: status and start type. (3) whoami prints your current identity as the access token sees it. Change -First 3 to 10 and observe.",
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
            "العمليات النظامية التي يجب أن تعرفها بالاسم: System وRegistry في النواة، smss.exe أول عملية مستخدم، csrss.exe وwininit.exe وservices.exe (الـSCM) وlsass.exe حارس الاعتماد، وsvchost.exe حاوية تستضيف خدمات DLL كثيرة — وجود svchost بلا أبّ صحيح أو من مسار غير System32 علامة تحقيق كلاسيكية. الأبّ (Parent Process) والمسار الكامل وسطر الأوامر أهم من الاسم وحده، لأن تسمية ملف خبيث svchost.exe سهلة.",
            "حسابات الخدمات بترتيب القوة: LocalSystem كامل على الجهاز وبهوية الجهاز على الشبكة، ثم حسابات افتراضية (Virtual Accounts) وحسابات خدمة مُدارة جماعية (gMSA) في المجال، ثم NetworkService وLocalService الأقل صلاحية. القاعدة: خدمة تعمل بـLocalSystem دون حاجة موثقة هي دين أمني.",
          ],
          en: [
            "System processes to know by name: System and Registry in the kernel, smss.exe first user process, csrss.exe, wininit.exe, services.exe (the SCM), lsass.exe the credential guardian, and svchost.exe hosting many DLL services — an svchost with a wrong parent or a path outside System32 is a classic investigation trigger. Parent, full path, and command line matter more than name alone, because naming malware svchost.exe is trivial.",
            "Service accounts by power: LocalSystem (full local, machine identity on network), then virtual accounts and group Managed Service Accounts (gMSA) in a domain, then NetworkService and LocalService (least privilege). Rule: a service running as LocalSystem without documented need is security debt.",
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
                "عملية تستهلك CPU باستمرار",
                "افحص المسار والأبّ وسطر الأوامر قبل القتل",
              ],
              cellsEn: [
                "Process hogging CPU",
                "Check path, parent, command line before killing",
              ],
            },
            {
              cellsAr: [
                "خدمة جديدة مجهولة",
                "تحقق من الناشر والمسار وحساب التشغيل وتاريخ الإنشاء",
              ],
              cellsEn: [
                "Unknown new service",
                "Verify publisher, path, run account, creation date",
              ],
            },
            {
              cellsAr: [
                "svchost من مجلد مستخدم",
                "اعزل الجهاز وحقق؛ ليس موقعه الطبيعي",
              ],
              cellsEn: [
                "svchost from a user folder",
                "Isolate and investigate; not its natural home",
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
          ar: "قتل عملية نظامية لإصلاح بطء قد يسقط الجلسة أو يخفي دليلًا؛ وثّق أولًا.",
          en: "Killing a system process to fix slowness can drop the session or hide evidence; document first.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "الثقة بالاسم وحده: الاسم يُزوَّر، المسار والتوقيع والأبّ أصعب.",
          en: "Trusting the name alone: names are faked; path, signature, parent are harder.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "تشغيل كل خدمة بـLocalSystem لراحة التثبيت.",
          en: "Running every service as LocalSystem for install convenience.",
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
          ar: "اعرض العمليات العشر الأعلى ذاكرة مع مساراتها في مختبرك.",
          en: "List the top 10 processes by memory with their paths in your lab.",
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
          code: "Get-Process | Sort-Object WorkingSet64 -Descending | Select-Object -First 10 Name, Id, Path",
          explanation: {
            ar: "WorkingSet64 هو الذاكرة المقيمة؛ Path قد يكون فارغًا لعمليات نظامية بلا صلاحية مدير، وهذا طبيعي.",
            en: "WorkingSet64 is resident memory; Path may be empty for system processes without admin rights — that is normal.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "اجلب كل الخدمات المتوقفة التي نوع بدئها Automatic وفسّر لماذا قد تكون مشكلة.",
          en: "Get stopped services whose start type is Automatic and explain why that may be a problem.",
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
          code: "Get-Service | Where-Object { $_.StartType -eq 'Automatic' -and $_.Status -ne 'Running' }",
          explanation: {
            ar: "خدمة تلقائية متوقفة تعني فشل بدء أو إيقافًا يدويًا؛ راجع سجل System قبل إعادة تشغيلها.",
            en: "An automatic service stopped means a failed start or manual stop; check the System log before restarting it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "رسم طبقات Windows: عتاد، نواة، نظام فرعي، تطبيقات",
      "قراءة العمليات والخدمات بـPowerShell وتفسير الحقول",
      "ربط كل طبقة بسطح هجومها ودفاعها في مختبر معزول",
    ],
    takeawaysEn: [
      "Draw the Windows layers: hardware, kernel, subsystem, applications",
      "Read processes and services with PowerShell and interpret fields",
      "Map each layer to its attack surface and defense in an isolated lab",
    ],
    glossary: [
      {
        term: "Kernel",
        definition: {
          ar: "نواة النظام: قلب يعمل بأعلى صلاحية ويدير العتاد والذاكرة والجدولة.",
          en: "The OS core running at highest privilege, managing hardware, memory, scheduling.",
        },
      },
      {
        term: "Access Token",
        definition: {
          ar: "رمز وصول يصف هوية العملية ومجموعاتها وصلاحياتها.",
          en: "A token describing a process identity, groups, and privileges.",
        },
      },
      {
        term: "Service Control Manager",
        definition: {
          ar: "مدير التحكم بالخدمات: يبدأ الخدمات ويوقفها ويراقبها.",
          en: "The component that starts, stops, and monitors services.",
        },
      },
      {
        term: "LSASS",
        definition: {
          ar: "عملية التحقق من الاعتماد وإصدار رموز الوصول محليًا.",
          en: "The process verifying credentials and issuing local access tokens.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Get-Process | Sort-Object CPU -Descending | Select-Object -First 3 Name, Id, CPU\nGet-Service wuauserv | Select-Object Name, Status, StartType\nwhoami",
    quiz: [
      {
        questionAr: "تطبيق انهار لكن النظام بقي يعمل. ما التفسير المعماري؟",
        questionEn:
          "An app crashed but the system kept running. Architectural explanation?",
        optionsAr: [
          "عزل وضع المستخدم عن وضع النواة",
          "قوة المعالج فقط",
          "إعادة تشغيل تلقائية خفية",
          "الذاكرة الافتراضية معطلة",
        ],
        optionsEn: [
          "User-mode isolation from kernel mode",
          "CPU power only",
          "Hidden auto-restart",
          "Virtual memory disabled",
        ],
        answer: 0,
        explanationAr: "انهيار عملية مستخدم لا يمس النواة المعزولة.",
        explanationEn:
          "A user process crash does not touch the isolated kernel.",
      },
      {
        questionAr: "وجدت svchost.exe يعمل من C:\\Users\\Public. أول حكم؟",
        questionEn: "svchost.exe runs from C:\\Users\\Public. First judgement?",
        optionsAr: [
          "طبيعي تمامًا",
          "مشبوه: موقعه الطبيعي System32، حقق واعزل",
          "أعد تسميته فقط",
          "تجاهله إن كان CPU منخفضًا",
        ],
        optionsEn: [
          "Perfectly normal",
          "Suspicious: its home is System32; investigate and isolate",
          "Just rename it",
          "Ignore if CPU is low",
        ],
        answer: 1,
        explanationAr: "المسار والأبّ أهم من الاسم القابل للتزوير.",
        explanationEn: "Path and parent outweigh the fakeable name.",
      },
      {
        questionAr: "لماذا حساب تشغيل الخدمة قرار أمني؟",
        questionEn: "Why is a service run account a security decision?",
        optionsAr: [
          "يؤثر في سرعة الإقلاع فقط",
          "يغير أيقونة الخدمة",
          "اختراق الخدمة يرث صلاحيات حسابها كاملة",
          "لا علاقة له بالأمن",
        ],
        optionsEn: [
          "It only affects boot speed",
          "It changes the service icon",
          "A compromised service inherits its account's full rights",
          "Unrelated to security",
        ],
        answer: 2,
        explanationAr: "LocalSystem مخترق يعني الجهاز كله.",
        explanationEn: "Compromised LocalSystem means the whole machine.",
      },
      {
        questionAr: "ما الذي يبنيه LSASS بعد نجاح التحقق من الدخول؟",
        questionEn:
          "What does LSASS build after successful logon verification?",
        optionsAr: [
          "نسخة احتياطية من القرص",
          "قاعدة جدار ناري",
          "مفتاح تشفير للقرص",
          "رمز وصول (Access Token) بهوية المستخدم ومجموعاته",
        ],
        optionsEn: [
          "A disk backup",
          "A firewall rule",
          "A disk encryption key",
          "An access token with the user identity and groups",
        ],
        answer: 3,
        explanationAr: "الرمز يرافق كل عملية يطلقها المستخدم.",
        explanationEn: "The token accompanies every process the user launches.",
      },
    ],
  },
  {
    slug: "windows-registry-security",
    titleAr: "سجل Windows (Registry): الخريطة والخلايا ومفاتيح الثبات والدفاع",
    titleEn:
      "The Windows Registry: hives, keys, persistence locations, and defense",
    summaryAr:
      "قاعدة إعدادات Windows المركزية: الخلايا (Hives) والمفاتيح والقيم، أين تختبئ برامج الثبات (Persistence)، وكيف تقرأ وتعدّل بأمان مع نسخة احتياطية قبل أي تغيير.",
    summaryEn:
      "Windows' central settings database: hives, keys, and values, where persistence hides, and how to read and change safely with a backup first.",
    duration: "75 دقيقة",
    source: "https://learn.microsoft.com/en-us/windows/win32/sysinfo/registry",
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
      "شرح بنية السجل: خلايا ومفاتيح وقيم وأنواع بيانات",
      "التمييز بين HKLM وHKCU ونطاق كل منهما",
      "قراءة مفاتيح التشغيل التلقائي بـPowerShell دون تعديل",
      "تصدير نسخة احتياطية قبل أي تعديل واستعادتها",
      "الحكم على قيمة ثبات: مسارها وناشرها وسياقها",
    ],
    objectivesEn: [
      "Explain registry structure: hives, keys, values, data types",
      "Distinguish HKLM from HKCU and each scope",
      "Read autostart keys with PowerShell without modifying",
      "Export a backup before any change and restore it",
      "Judge a persistence value: path, publisher, context",
    ],
    explanationAr: [
      "السجل (Registry) قاعدة بيانات هرمية لإعدادات النظام والتطبيقات: مفاتيح (Keys) كالمجلدات، وقيم (Values) كملفات صغيرة بأنواع مثل REG_SZ نص وREG_DWORD رقم وREG_EXPAND_SZ نص بمتغيرات بيئة. الخلايا (Hives) ملفات على القرص تُحمَّل عند الإقلاع والدخول: HKLM لإعدادات الجهاز كله، وHKCU لإعدادات المستخدم الحالي، وHKCR لارتباطات الملفات، وHKU لكل المستخدمين المحمّلين.",
      "لأنه يتحكم بما يعمل عند الإقلاع والدخول، السجل خريطة ثبات (Persistence) أولى للمهاجم والدفاع معًا: مفاتيح Run وRunOnce وخدمات HKLM\\SYSTEM\\CurrentControlSet\\Services ومهام مجدولة وWinlogon Shell/Userinit. المدافع لا يحفظ كل المفاتيح؛ يعرف المواضع عالية القيمة ويراقب تغيّرها ويربط كل قيمة بملف وناشر وتوقيع.",
      "قاعدة ذهبية: السجل لا سلة مهملات له. قبل أي تعديل صدّر المفتاح، ووثّق القيمة القديمة، وجرّب في مختبر أو لقطة (Snapshot)، واعرف طريق الرجوع. أغلب كوارث السجل من تعديل صحيح الفكرة خاطئ النطاق: HKCU بدل HKLM أو العكس.",
    ],
    explanationEn: [
      "The Registry is a hierarchical settings database: keys like folders, values like small typed files — REG_SZ text, REG_DWORD number, REG_EXPAND_SZ text with environment variables. Hives are disk files loaded at boot and logon: HKLM for the whole machine, HKCU for the current user, HKCR for file associations, HKU for all loaded users.",
      "Because it controls what runs at boot and logon, the registry is a prime persistence map for attacker and defender alike: Run and RunOnce keys, services under HKLM\\SYSTEM\\CurrentControlSet\\Services, scheduled tasks, Winlogon Shell/Userinit. Defenders do not memorize every key; they know high-value locations, watch them change, and tie each value to a file, publisher, and signature.",
      "Golden rule: the registry has no recycle bin. Before any change export the key, record the old value, test in a lab or snapshot, and know the way back. Most registry disasters are right idea, wrong scope: HKCU instead of HKLM or vice versa.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: برنامج مجهول يفتح مع كل دخول على جهاز مختبرك. اقرأ فقط — لا تحذف شيئًا — مفاتيح Run للمستخدم والجهاز واعرض قيمها.",
            "(1) Get-ItemProperty يقرأ قيم مفتاح Run للمستخدم الحالي: كل قيمة اسمها برنامج وقيمتها أمر تشغيله. (2) السطر نفسه لـHKLM يقرأ تشغيل كل المستخدمين ويحتاج قراءته صلاحية عادية غالبًا، أما تعديله فيحتاج مديرًا. لاحظ أن المسار داخل AppData ليس إدانة وحده؛ Teams الشرعي يعيش هناك.",
          ],
          en: [
            "Easy scenario first: an unknown program opens at every logon on your lab PC. Read only — delete nothing — the Run keys for user and machine and show their values.",
            "(1) Get-ItemProperty reads the current user's Run key values: each value name is a program, its data the launch command. (2) The same for HKLM reads all-user autostart; reading is usually allowed, modifying needs admin. Note an AppData path alone is not guilt; legitimate Teams lives there.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "Get-ItemProperty 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run'\nGet-ItemProperty 'HKLM:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run'",
          expectedOutput:
            'OneDrive        : C:\\Program Files\\Microsoft OneDrive\\OneDrive.exe /background\nTeams           : C:\\Users\\student\\AppData\\Local\\Microsoft\\Teams\\Update.exe --processStart "Teams.exe"\nPSPath          : Microsoft.PowerShell.Core\\Registry::HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Run\n\nSecurityHealth  : C:\\Windows\\system32\\SecurityHealthSystray.exe',
          explanation: {
            ar: "(1) Get-ItemProperty يقرأ قيم مفتاح Run للمستخدم الحالي: كل قيمة اسمها برنامج وقيمتها أمر تشغيله. (2) السطر نفسه لـHKLM يقرأ تشغيل كل المستخدمين ويحتاج قراءته صلاحية عادية غالبًا، أما تعديله فيحتاج مديرًا. لاحظ أن المسار داخل AppData ليس إدانة وحده؛ Teams الشرعي يعيش هناك.",
            en: "(1) Get-ItemProperty reads the current user's Run key values: each value name is a program, its data the launch command. (2) The same for HKLM reads all-user autostart; reading is usually allowed, modifying needs admin. Note an AppData path alone is not guilt; legitimate Teams lives there.",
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
            "مواضع ثبات أخرى تستحق خط أساس (Baseline): مفاتيح خدمات ImagePath، وWinlogon Shell يجب أن تكون explorer.exe عادة وUserinit مسار userinit.exe، وامتدادات AppInit_DLLs القديمة، وImage File Execution Options التي قد تخطف تشغيل برنامج. قارن دائمًا بلقطة نظيفة معروفة بدل الحكم من الذاكرة.",
            "أذونات مفاتيح السجل ACL مثل الملفات: من يستطيع الكتابة في مفتاح Run للجهاز يستطيع الثبات لكل المستخدمين. راجع Get-Acl على المفاتيح الحساسة في مختبرك، واعلم أن منح Users كتابة في HKLM خطأ تحصين شائع تزرعه بعض المثبتات.",
          ],
          en: [
            "Other persistence spots deserving a baseline: service ImagePath values, Winlogon Shell (normally explorer.exe) and Userinit (userinit.exe path), legacy AppInit_DLLs, and Image File Execution Options which can hijack a program launch. Always compare against a known-clean snapshot rather than judging from memory.",
            "Registry keys have ACLs like files: whoever can write the machine Run key can persist for all users. Review Get-Acl on sensitive keys in your lab; granting Users write in HKLM is a common hardening flaw some installers plant.",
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
                "قيمة Run بمسار Temp واسم عشوائي",
                "وثّق، افحص الملف وتوقيعه، ثم احذف القيمة بعد تصدير",
              ],
              cellsEn: [
                "Run value in Temp with random name",
                "Document, check file and signature, then remove value after export",
              ],
            },
            {
              cellsAr: [
                "قيمة Run لتطبيق معروف موقع",
                "اتركها؛ الثبات الشرعي طبيعي",
              ],
              cellsEn: [
                "Run value for a known signed app",
                "Leave it; legitimate persistence is normal",
              ],
            },
            {
              cellsAr: [
                "تعديل إعداد لكل الجهاز",
                "HKLM بصلاحية مدير مع نسخة احتياطية",
              ],
              cellsEn: [
                "Machine-wide setting change",
                "HKLM with admin rights and a backup",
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
          ar: "حذف قيمة قبل توثيقها وفحص ملفها: قد تمحو الدليل وتبقي البرنامج.",
          en: "Deleting a value before documenting and checking its file: you may erase evidence and keep the program.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "تعديل HKCU ظنًا أنه يعم الجهاز كله.",
          en: "Editing HKCU thinking it applies machine-wide.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "استيراد ملف .reg من الإنترنت دون قراءته سطرًا سطرًا.",
          en: "Importing a .reg file from the internet without reading every line.",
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
          ar: "صدّر مفتاح Run للمستخدم إلى ملف نسخة احتياطية في مختبرك واعرض أول أسطره.",
          en: "Export your user Run key to a backup file in your lab and show its first lines.",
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
          code: 'reg export "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run" "$env:USERPROFILE\\run-backup.reg" /y\nGet-Content "$env:USERPROFILE\\run-backup.reg" -TotalCount 5',
          explanation: {
            ar: "reg export يكتب ملفًا نصيًا قابلًا للاستيراد بـreg import؛ /y يوافق على الاستبدال.",
            en: "reg export writes a text file restorable with reg import; /y confirms overwrite.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "اعرض أذونات مفتاح Run للجهاز وحدد من يستطيع الكتابة فيه.",
          en: "Show ACLs of the machine Run key and identify who can write to it.",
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
          code: "(Get-Acl 'HKLM:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run').Access | Select-Object IdentityReference, RegistryRights, AccessControlType",
          explanation: {
            ar: "ابحث عن Allow بصلاحية WriteKey أو FullControl لمجموعات واسعة مثل Users.",
            en: "Look for Allow with WriteKey or FullControl granted to broad groups like Users.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شرح بنية السجل: خلايا ومفاتيح وقيم وأنواع بيانات",
      "قراءة مفاتيح التشغيل التلقائي بـPowerShell دون تعديل",
      "الحكم على قيمة ثبات: مسارها وناشرها وسياقها",
    ],
    takeawaysEn: [
      "Explain registry structure: hives, keys, values, data types",
      "Read autostart keys with PowerShell without modifying",
      "Judge a persistence value: path, publisher, context",
    ],
    glossary: [
      {
        term: "Hive",
        definition: {
          ar: "خلية: ملف قرص يحمل فرعًا من السجل ويُحمَّل عند الحاجة.",
          en: "A disk file holding a registry branch, loaded when needed.",
        },
      },
      {
        term: "Persistence",
        definition: {
          ar: "الثبات: آلية تجعل برنامجًا يعمل مجددًا بعد إعادة التشغيل أو الدخول.",
          en: "A mechanism making a program run again after reboot or logon.",
        },
      },
      {
        term: "REG_EXPAND_SZ",
        definition: {
          ar: "قيمة نصية تتوسع فيها متغيرات البيئة مثل %SystemRoot%.",
          en: "A string value where environment variables like %SystemRoot% expand.",
        },
      },
      {
        term: "Baseline",
        definition: {
          ar: "خط أساس: لقطة نظيفة معروفة تُقارن بها التغيرات.",
          en: "A known-clean snapshot that changes are compared against.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Get-ItemProperty 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run'\nGet-ItemProperty 'HKLM:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run'",
    quiz: [
      {
        questionAr: "إعداد يجب أن يسري على كل مستخدمي الجهاز. أين يُكتب غالبًا؟",
        questionEn:
          "A setting must apply to all users. Where is it usually written?",
        optionsAr: ["HKCU", "HKLM", "HKCR فقط", "ملف سطح المكتب"],
        optionsEn: ["HKCU", "HKLM", "HKCR only", "Desktop file"],
        answer: 1,
        explanationAr: "HKLM نطاق الجهاز، HKCU نطاق المستخدم الحالي.",
        explanationEn: "HKLM is machine scope; HKCU is current user.",
      },
      {
        questionAr: "قبل تعديل مفتاح حساس، أول خطوة؟",
        questionEn: "Before editing a sensitive key, first step?",
        optionsAr: [
          "حذف المفتاح كاملًا",
          "إعادة تشغيل فورية",
          "تصدير نسخة احتياطية وتوثيق القيمة القديمة",
          "تعطيل Defender",
        ],
        optionsEn: [
          "Delete the whole key",
          "Immediate reboot",
          "Export a backup and record the old value",
          "Disable Defender",
        ],
        answer: 2,
        explanationAr: "السجل بلا سلة مهملات؛ طريق الرجوع أولًا.",
        explanationEn: "No recycle bin; the way back comes first.",
      },
      {
        questionAr: "قيمة Run تشير إلى ملف في AppData. الحكم الصحيح؟",
        questionEn: "A Run value points into AppData. Correct judgement?",
        optionsAr: [
          "برمجية خبيثة مؤكدة",
          "احذف AppData كله",
          "تجاهل دائمًا",
          "ليس إدانة وحده؛ افحص الناشر والتوقيع والسياق",
        ],
        optionsEn: [
          "Confirmed malware",
          "Delete all of AppData",
          "Always ignore",
          "Not guilt alone; check publisher, signature, context",
        ],
        answer: 3,
        explanationAr: "تطبيقات شرعية كثيرة تثبت لكل مستخدم هناك.",
        explanationEn: "Many legitimate per-user apps live there.",
      },
      {
        questionAr: "ماذا تعني REG_DWORD؟",
        questionEn: "What is REG_DWORD?",
        optionsAr: [
          "قيمة رقمية 32 بت",
          "نص طويل",
          "مسار مجلد",
          "قائمة صلاحيات",
        ],
        optionsEn: [
          "A 32-bit numeric value",
          "Long text",
          "Folder path",
          "Permission list",
        ],
        answer: 0,
        explanationAr: "أعلام الإعدادات غالبًا أرقام DWORD.",
        explanationEn: "Setting flags are usually DWORD numbers.",
      },
    ],
  },
  {
    slug: "windows-event-logs-channels",
    titleAr:
      "سجلات أحداث Windows وقنواتها (Event Logs & Channels): أين يكتب النظام حقيقته",
    titleEn:
      "Windows Event Logs and channels: where the system writes its truth",
    summaryAr:
      "قنوات System وSecurity وApplication والقنوات التشغيلية، معرفات الأحداث (Event IDs) الأهم أمنيًا، والبحث بـGet-WinEvent بمرشحات دقيقة بدل التمرير اليدوي.",
    summaryEn:
      "System, Security, and Application channels plus operational channels, the most security-relevant Event IDs, and precise Get-WinEvent filtering instead of manual scrolling.",
    duration: "75 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows/win32/wes/windows-event-log",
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
      "تمييز القنوات الرئيسة وما يكتب في كل منها",
      "حفظ معنى أحداث الدخول والخدمات والعمليات الأساسية",
      "بحث Get-WinEvent بـFilterHashtable زمنيًا ومعرفيًا",
      "قراءة حقول الحدث: وقت ومزود ومعرف ورسالة وبيانات",
      "الحكم على حجم السجل وسياسة الاستبدال كقرار كشف",
    ],
    objectivesEn: [
      "Distinguish main channels and what writes to each",
      "Know core logon, service, and process event meanings",
      "Search Get-WinEvent with FilterHashtable by time and ID",
      "Read event fields: time, provider, ID, message, data",
      "Judge log size and overwrite policy as a detection decision",
    ],
    explanationAr: [
      "كل مكوّن في Windows يكتب أحداثًا في قنوات (Channels): System لأحداث النواة والخدمات وبرامج التشغيل، وSecurity لأحداث التدقيق كالدخول والوصول، وApplication للتطبيقات، ومئات القنوات التشغيلية (Operational) تحت Microsoft-Windows-* مثل PowerShell/Operational وTaskScheduler/Operational. عارض الأحداث (Event Viewer) واجهة، لكن PowerShell هو أداة التحقيق الحقيقية.",
      "أحداث يجب أن تعرفها كاسمك: 4624 دخول ناجح، 4625 دخول فاشل، 4634/4647 تسجيل خروج، 4672 دخول بصلاحيات خاصة (مدير)، 4688 إنشاء عملية إن فُعّل التدقيق، 7045 خدمة جديدة في System، 1102 مسح سجل الأمان — حدث يصرخ بذاته. الرقم وحده لا يكفي؛ نوع الدخول (Logon Type) والعنوان والحساب والجهاز سياق الحكم.",
      "السجلات ملفات .evtx بحجم أقصى وسياسة استبدال: إن امتلأ سجل الأمان في ساعات، فأنت أعمى عن الأمس. حجم السجل وسياسة الأرشفة وإعادة التوجيه المركزي قرارات كشف لا إعدادات شكلية، وسنبني عليها في درس المراقبة.",
    ],
    explanationEn: [
      "Every Windows component writes events to channels: System for kernel, services, drivers; Security for audit events like logon and access; Application for apps; and hundreds of operational channels under Microsoft-Windows-* such as PowerShell/Operational and TaskScheduler/Operational. Event Viewer is a UI; PowerShell is the real investigation tool.",
      "Events to know by heart: 4624 successful logon, 4625 failed logon, 4634/4647 logoff, 4672 special-privilege (admin) logon, 4688 process creation if audited, 7045 new service in System, 1102 security log cleared — an event that screams by itself. The ID alone is not enough; logon type, address, account, and device are the judging context.",
      "Logs are .evtx files with a maximum size and overwrite policy: if the Security log fills in hours, you are blind to yesterday. Log size, archiving, and central forwarding are detection decisions, not cosmetic settings — the monitoring lesson builds on this.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: تريد معرفة آخر دخول ناجح وفاشل على جهاز مختبرك اليوم. ابحث بمرشح معرف وزمن، لا تمرر آلاف الأسطر بعينك.",
            "(1) FilterHashtable يصفّي عند المصدر: سجل Security ومعرفا 4624 و4625 ومن بداية اليوم، فلا تُجلب آلاف الأحداث ثم تُرمى. (2) Select-Object يعرض الوقت والمعرف ويستخرج اسم الحساب من Properties[5] — موضعه ثابت في مخطط الحدث. جرّب Id=4625 وحده وعدّ النتائج بـMeasure-Object.",
          ],
          en: [
            "Easy scenario first: find today's last successful and failed logons on your lab PC. Filter by ID and time; do not scroll thousands of lines by eye.",
            "(1) FilterHashtable filters at the source: Security log, IDs 4624/4625, from start of today, so thousands of events are not fetched then discarded. (2) Select-Object shows time and ID and extracts the account from Properties[5] — a fixed position in the event schema. Try Id=4625 alone and count with Measure-Object.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "Get-WinEvent -FilterHashtable @{ LogName='Security'; Id=4624,4625; StartTime=(Get-Date).Date } -MaxEvents 5 |\n  Select-Object TimeCreated, Id, @{n='Account';e={$_.Properties[5].Value}}",
          expectedOutput:
            "TimeCreated          Id Account\n-----------          -- -------\n28/12/2026 09:14:02 4624 student\n28/12/2026 09:13:41 4625 student\n28/12/2026 08:57:10 4624 student",
          explanation: {
            ar: "(1) FilterHashtable يصفّي عند المصدر: سجل Security ومعرفا 4624 و4625 ومن بداية اليوم، فلا تُجلب آلاف الأحداث ثم تُرمى. (2) Select-Object يعرض الوقت والمعرف ويستخرج اسم الحساب من Properties[5] — موضعه ثابت في مخطط الحدث. جرّب Id=4625 وحده وعدّ النتائج بـMeasure-Object.",
            en: "(1) FilterHashtable filters at the source: Security log, IDs 4624/4625, from start of today, so thousands of events are not fetched then discarded. (2) Select-Object shows time and ID and extracts the account from Properties[5] — a fixed position in the event schema. Try Id=4625 alone and count with Measure-Object.",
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
            "أنواع الدخول (Logon Types) تغير الحكم: 2 تفاعلي على الجهاز، 3 شبكي، 7 فتح قفل، 10 سطح مكتب بعيد (RDP)، 11 مخزّن مؤقتًا. عشر محاولات 4625 بنوع 3 من عنوان غريب قصة مختلفة تمامًا عن خطأ كلمة مرور بنوع 2 من صاحب الجهاز.",
            "قنوات تشغيلية ذهبية للمدافع: Microsoft-Windows-PowerShell/Operational حدث 4104 لتسجيل كتل السكربتات (Script Block Logging) إن فُعّل، وSysmon/Operational لاحقًا، وTerminalServices-LocalSessionManager لدخول RDP. كثير منها معطّل أو صغير افتراضيًا؛ تفعيلها قرار تحصين واعٍ بكلفة الحجم والخصوصية.",
          ],
          en: [
            "Logon types change the verdict: 2 interactive at the machine, 3 network, 7 unlock, 10 Remote Desktop (RDP), 11 cached. Ten 4625 type-3 failures from a strange address is a wholly different story from a type-2 password typo by the owner.",
            "Golden operational channels: Microsoft-Windows-PowerShell/Operational event 4104 for script block logging if enabled, Sysmon/Operational later, TerminalServices-LocalSessionManager for RDP logons. Many are disabled or tiny by default; enabling them is a deliberate hardening decision with size and privacy cost.",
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
                "4625 متكرر من عنوان خارجي",
                "تحقق من التعرض للشبكة وسياسة القفل وصعّد",
              ],
              cellsEn: [
                "Repeated 4625 from external address",
                "Check network exposure and lockout policy; escalate",
              ],
            },
            {
              cellsAr: [
                "1102 مسح سجل الأمان",
                "حادثة حتى يثبت العكس؛ احفظ ما تبقى",
              ],
              cellsEn: [
                "1102 security log cleared",
                "An incident until proven otherwise; preserve what remains",
              ],
            },
            {
              cellsAr: [
                "7045 خدمة جديدة خارج نافذة تغيير",
                "طابق الناشر والمسار وتذكرة التغيير",
              ],
              cellsEn: [
                "7045 new service outside change window",
                "Match publisher, path, and change ticket",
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
          ar: "قراءة الرسالة فقط دون الحقول المهيكلة: الرسالة تتغير باللغة، الحقول ثابتة.",
          en: "Reading only the message: messages vary by language; structured fields are stable.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "افتراض أن غياب الحدث يعني غياب الفعل؛ قد لا يكون التدقيق مفعّلًا أصلًا.",
          en: "Assuming no event means no action; auditing may not be enabled at all.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "بحث بلا مرشح زمني في سجل ضخم فيتجمد الجهاز.",
          en: "Searching a huge log with no time filter and freezing the machine.",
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
          ar: "عدّ محاولات الدخول الفاشلة اليوم على مختبرك واعرض أحدث ثلاث.",
          en: "Count today's failed logons on your lab and show the latest three.",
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
          code: "$f = Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625; StartTime=(Get-Date).Date} -ErrorAction SilentlyContinue\n$f.Count; $f | Select-Object -First 3 TimeCreated",
          explanation: {
            ar: "ErrorAction SilentlyContinue لأن غياب أي حدث يرمي خطأ في Get-WinEvent رغم أنه نتيجة شرعية.",
            en: "SilentlyContinue because zero events makes Get-WinEvent throw despite being a legitimate result.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "اعرض حجم سجل الأمان الأقصى وسياسة استبداله واحكم على كفايته.",
          en: "Show the Security log maximum size and overwrite policy and judge sufficiency.",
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
          code: "Get-WinEvent -ListLog Security | Select-Object LogName, MaximumSizeInBytes, LogMode, RecordCount",
          explanation: {
            ar: "سجل 20MB على جهاز نشط قد يدور في ساعات؛ أجهزة الخوادم تحتاج أكبر بكثير أو إعادة توجيه.",
            en: "A 20MB log on a busy machine may rotate in hours; servers need far more or forwarding.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تمييز القنوات الرئيسة وما يكتب في كل منها",
      "بحث Get-WinEvent بـFilterHashtable زمنيًا ومعرفيًا",
      "الحكم على حجم السجل وسياسة الاستبدال كقرار كشف",
    ],
    takeawaysEn: [
      "Distinguish main channels and what writes to each",
      "Search Get-WinEvent with FilterHashtable by time and ID",
      "Judge log size and overwrite policy as a detection decision",
    ],
    glossary: [
      {
        term: "Channel",
        definition: {
          ar: "قناة: مجرى أحداث مسمى لمكوّن أو غرض محدد.",
          en: "A named event stream for a component or purpose.",
        },
      },
      {
        term: "Event ID",
        definition: {
          ar: "معرف الحدث: رقم يحدد نوع الحدث لدى المزود.",
          en: "A number identifying the event type for its provider.",
        },
      },
      {
        term: "Logon Type",
        definition: {
          ar: "نوع الدخول: كيف وصل المستخدم، محليًا أو شبكيًا أو بعيدًا.",
          en: "How the user arrived: locally, over network, or remotely.",
        },
      },
      {
        term: "Audit Policy",
        definition: {
          ar: "سياسة التدقيق: ما الأحداث التي تُسجل أصلًا.",
          en: "Which events get recorded in the first place.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Get-WinEvent -FilterHashtable @{ LogName='Security'; Id=4624,4625; StartTime=(Get-Date).Date } -MaxEvents 5 |\n  Select-Object TimeCreated, Id, @{n='Account';e={$_.Properties[5].Value}}",
    quiz: [
      {
        questionAr: "حدث 4625 يعني؟",
        questionEn: "Event 4625 means?",
        optionsAr: ["دخول ناجح", "خدمة جديدة", "دخول فاشل", "مسح السجل"],
        optionsEn: [
          "Successful logon",
          "New service",
          "Failed logon",
          "Log cleared",
        ],
        answer: 2,
        explanationAr: "4624 نجاح و4625 فشل.",
        explanationEn: "4624 success, 4625 failure.",
      },
      {
        questionAr: "أفضل طريقة بحث في سجل ضخم؟",
        questionEn: "Best way to search a huge log?",
        optionsAr: [
          "جلب كل شيء ثم التمرير",
          "فتح الملف بمحرر نصوص",
          "حذف القديم أولًا",
          "FilterHashtable بمعرف وزمن عند المصدر",
        ],
        optionsEn: [
          "Fetch everything then scroll",
          "Open the file in a text editor",
          "Delete old entries first",
          "FilterHashtable by ID and time at source",
        ],
        answer: 3,
        explanationAr: "التصفية عند المصدر أسرع وأخف.",
        explanationEn: "Filtering at source is faster and lighter.",
      },
      {
        questionAr: "مسح سجل الأمان 1102 يُعامل كيف؟",
        questionEn: "How is 1102 log-clear treated?",
        optionsAr: [
          "حادثة حتى يثبت العكس",
          "صيانة عادية دائمًا",
          "خطأ عرض فقط",
          "يُتجاهل",
        ],
        optionsEn: [
          "An incident until proven otherwise",
          "Always normal maintenance",
          "A display bug",
          "Ignore it",
        ],
        answer: 0,
        explanationAr: "إخفاء الأثر سلوك مهاجم كلاسيكي.",
        explanationEn: "Hiding traces is classic attacker behavior.",
      },
      {
        questionAr: "غياب حدث 4688 لإنشاء عملية يعني غالبًا؟",
        questionEn: "Missing 4688 process-creation events usually mean?",
        optionsAr: [
          "لم تعمل أي عملية",
          "تدقيق إنشاء العمليات غير مفعّل",
          "السجل تالف حتمًا",
          "الجهاز مطفأ",
        ],
        optionsEn: [
          "No process ever ran",
          "Process-creation auditing is not enabled",
          "Log certainly corrupt",
          "Machine is off",
        ],
        answer: 1,
        explanationAr: "لا تسجيل بلا سياسة تدقيق مفعّلة.",
        explanationEn: "No recording without an enabled audit policy.",
      },
    ],
  },
  {
    slug: "powershell-security-administration",
    titleAr:
      "PowerShell للأمن والإدارة: الأوامر والأنابيب وسياسة التنفيذ والتسجيل",
    titleEn:
      "PowerShell for security and administration: cmdlets, pipeline, execution policy, and logging",
    summaryAr:
      "أداة الإدارة الأولى في Windows وأداة مهاجم مفضلة في آن: بنية Verb-Noun والأنابيب (Pipeline) والكائنات، سياسة التنفيذ (Execution Policy) وحدودها، وتسجيل كتل السكربتات والوحدات دفاعيًا.",
    summaryEn:
      "Windows' primary admin tool and a favorite attacker tool at once: Verb-Noun cmdlets, pipeline and objects, execution policy and its limits, and defensive script-block and module logging.",
    duration: "75 دقيقة",
    source: "https://learn.microsoft.com/en-us/powershell/scripting/overview",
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
      "قراءة أوامر Verb-Noun وتخمين وظيفتها بأمان",
      "تمرير كائنات في الأنبوب وتصفيتها وفرزها وتصديرها",
      "شرح سياسة التنفيذ ولماذا ليست حدًا أمنيًا",
      "التحقق من تسجيل كتل السكربتات والوحدات",
      "كتابة سكربت إدارة قراءة فقط آمن وقابل للتدقيق",
    ],
    objectivesEn: [
      "Read Verb-Noun cmdlets and safely guess their function",
      "Pipe objects, filter, sort, and export them",
      "Explain execution policy and why it is not a security boundary",
      "Verify script-block and module logging",
      "Write a safe, auditable read-only admin script",
    ],
    explanationAr: [
      "PowerShell لغة إدارة مبنية على الكائنات (Objects) لا النصوص: Get-Service يعيد كائنات لها خصائص (Status وStartType) تصل إليها بالنقطة، والأنبوب (|) يمرر الكائنات نفسها للأمر التالي. أسماء الأوامر Verb-Noun: Get وSet وNew وRemove وTest — إن رأيت Remove فتوقف وفكر، وإن رأيت Get فأنت تقرأ غالبًا. Get-Help وGet-Command وGet-Member أدوات الاستكشاف الآمنة.",
      "سياسة التنفيذ (Execution Policy) تتحكم بتشغيل ملفات السكربت .ps1 على الجهاز: Restricted وRemoteSigned وAllSigned وBypass. هي حاجز ضد التشغيل العرضي لا حد أمني؛ من يستطيع تشغيل أمر يستطيع تجاوزها بطرق موثقة كثيرة. الدفاع الحقيقي: تقليل صلاحيات المدير، وAppLocker أو WDAC لقوائم السماح، والتسجيل الشامل.",
      "تسجيل كتل السكربتات (Script Block Logging) حدث 4104 يحفظ نص ما نُفذ فعلًا حتى بعد فك التشفير، وتسجيل الوحدات (Module Logging) والنسخ النصي (Transcription) يكملان الصورة. مهاجم بلا تسجيل شبح؛ ومدافع بلا تسجيل PowerShell أعمى عن نصف هجمات Windows الحديثة.",
    ],
    explanationEn: [
      "PowerShell is an object-based admin language, not text-based: Get-Service returns objects with properties (Status, StartType) accessed by dot, and the pipeline (|) passes the objects themselves onward. Cmdlet names are Verb-Noun: Get, Set, New, Remove, Test — see Remove, stop and think; see Get, you are usually reading. Get-Help, Get-Command, and Get-Member are the safe exploration tools.",
      "Execution Policy controls running .ps1 script files: Restricted, RemoteSigned, AllSigned, Bypass. It is a guard against accidental execution, not a security boundary; anyone who can run a command can bypass it in many documented ways. Real defense: fewer admins, AppLocker or WDAC allow-listing, and comprehensive logging.",
      "Script Block Logging (event 4104) records the text actually executed, even after de-obfuscation; Module Logging and Transcription complete the picture. An attacker without logging is a ghost; a defender without PowerShell logging is blind to half of modern Windows attacks.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: مديرك يسأل: كم خدمة تعمل الآن، وما سياسة التنفيذ عندنا؟ جواب بأمرين قراءة فقط.",
            "(1) Get-Service يجلب الكائنات، Where-Object يصفي العاملة، والأقواس مع .Count تعدّها. (2) Get-ExecutionPolicy -List يعرض السياسة بكل نطاق؛ الأعلى في القائمة يغلب، وMachinePolicy من GPO إن وُجدت. جرّب استبدال Running بـStopped ولاحظ العدد.",
          ],
          en: [
            "Easy scenario first: your manager asks how many services run now and what our execution policy is. Two read-only commands answer.",
            "(1) Get-Service fetches objects, Where-Object filters running ones, parentheses with .Count count them. (2) Get-ExecutionPolicy -List shows policy per scope; higher scopes win, MachinePolicy comes from GPO if set. Try Stopped instead of Running.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "(Get-Service | Where-Object Status -eq 'Running').Count\nGet-ExecutionPolicy -List",
          expectedOutput:
            "87\n\n        Scope ExecutionPolicy\n        ----- ---------------\nMachinePolicy       Undefined\n   UserPolicy       Undefined\n      Process       Undefined\n  CurrentUser    RemoteSigned\n LocalMachine    RemoteSigned",
          explanation: {
            ar: "(1) Get-Service يجلب الكائنات، Where-Object يصفي العاملة، والأقواس مع .Count تعدّها. (2) Get-ExecutionPolicy -List يعرض السياسة بكل نطاق؛ الأعلى في القائمة يغلب، وMachinePolicy من GPO إن وُجدت. جرّب استبدال Running بـStopped ولاحظ العدد.",
            en: "(1) Get-Service fetches objects, Where-Object filters running ones, parentheses with .Count count them. (2) Get-ExecutionPolicy -List shows policy per scope; higher scopes win, MachinePolicy comes from GPO if set. Try Stopped instead of Running.",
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
            "علامات PowerShell مشبوهة في السجلات: ترميز Base64 طويل مع -EncodedCommand، وتنزيل وتنفيذ في سطر واحد (IEX مع DownloadString)، وإخفاء نافذة -WindowStyle Hidden، وتجاوز سياسة -ExecutionPolicy Bypass. كل علامة وحدها قد تكون إدارة شرعية؛ اجتماعها مع مستخدم عادي وساعة غريبة وبلا تذكرة تغيير هو التحقيق.",
            "إدارة آمنة عن بُعد: PowerShell Remoting عبر WinRM بمنفذ 5985/5986 ونقاط نهاية مقيدة (JEA - Just Enough Administration) تمنح أوامر محددة فقط بدل مدير كامل. مبدأ أقل صلاحية يصل حتى إلى شكل الجلسة نفسها.",
          ],
          en: [
            "Suspicious PowerShell signs in logs: long Base64 with -EncodedCommand, download-and-execute one-liners (IEX with DownloadString), -WindowStyle Hidden, -ExecutionPolicy Bypass. Each alone may be legitimate admin; combined with a normal user, odd hour, and no change ticket, it is an investigation.",
            "Safe remote admin: PowerShell Remoting over WinRM (5985/5986) and constrained endpoints (JEA — Just Enough Administration) granting specific cmdlets instead of full admin. Least privilege reaches even the shape of the session itself.",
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
                "سكربت إدارة داخلي موقّع",
                "AllSigned أو RemoteSigned مع توقيع داخلي",
              ],
              cellsEn: [
                "Signed internal admin script",
                "AllSigned or RemoteSigned with internal signing",
              ],
            },
            {
              cellsAr: [
                "أمر مشفر طويل من مستخدم عادي",
                "حقق في 4104 والعملية الأم قبل الحكم",
              ],
              cellsEn: [
                "Long encoded command from normal user",
                "Investigate 4104 and parent process before judging",
              ],
            },
            {
              cellsAr: ["إدارة خوادم كثيرة", "Remoting مع JEA وأقل صلاحية"],
              cellsEn: [
                "Managing many servers",
                "Remoting with JEA and least privilege",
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
          ar: "اعتبار Execution Policy جدار حماية؛ هي تنبيه لا حد أمني.",
          en: "Treating Execution Policy as a firewall; it is a prompt, not a boundary.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "تشغيل سكربت من الإنترنت بصلاحية مدير دون قراءته.",
          en: "Running an internet script as admin without reading it.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "تعطيل التسجيل بحجة الأداء ثم الشكوى من غياب الأدلة.",
          en: "Disabling logging for performance, then complaining about missing evidence.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن: سياسة تنفيذ PowerShell ليست جدار حماية",
          "en": "Security: PowerShell execution policy is not a firewall"
        },
        "body": {
          "ar": "سياسة التنفيذ تمنع التشغيل العرضي لسكربتات غير موقعة، لكنها لا توقف مهاجمًا مصرًّا يستطيع تجاوزها بمعاملات بسيطة. الحماية الحقيقية طبقات: توقيع السكربتات الداخلية، وتقييد لغة PowerShell للحسابات العادية، وتسجيل كتل السكربتات لمراجعة ما نُفّذ فعلًا. عامل السياسة كحاجز أمان للمبتدئ لا كحدّ أمني.",
          "en": "Execution policy prevents accidental running of unsigned scripts, but it does not stop a determined attacker who can bypass it with simple parameters. Real protection is layered: sign internal scripts, constrain PowerShell language for ordinary accounts, and log script blocks to review what actually ran. Treat the policy as a beginner's safety rail, not a security boundary."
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
          ar: "صدّر قائمة الخدمات العاملة إلى CSV في مختبرك واعرض أول سطرين من الملف.",
          en: "Export running services to CSV in your lab and show the file's first two lines.",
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
          code: 'Get-Service | Where-Object Status -eq \'Running\' | Select-Object Name, DisplayName, StartType | Export-Csv "$env:USERPROFILE\\services.csv" -NoTypeInformation\nGet-Content "$env:USERPROFILE\\services.csv" -TotalCount 2',
          explanation: {
            ar: "Export-Csv يكتب الكائنات جدولًا؛ NoTypeInformation يحذف سطر النوع الأول المزعج.",
            en: "Export-Csv writes objects as a table; NoTypeInformation drops the noisy type line.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "تحقق هل تسجيل كتل السكربتات مفعّل على مختبرك من السجل.",
          en: "Check whether script-block logging is enabled on your lab via the registry.",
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
          code: "Get-ItemProperty 'HKLM:\\Software\\Policies\\Microsoft\\Windows\\PowerShell\\ScriptBlockLogging' -ErrorAction SilentlyContinue",
          explanation: {
            ar: "غياب المفتاح يعني غير مهيأ بالسياسة؛ EnableScriptBlockLogging=1 يعني مفعّلًا.",
            en: "A missing key means not policy-configured; EnableScriptBlockLogging=1 means on.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قراءة أوامر Verb-Noun وتخمين وظيفتها بأمان",
      "شرح سياسة التنفيذ ولماذا ليست حدًا أمنيًا",
      "كتابة سكربت إدارة قراءة فقط آمن وقابل للتدقيق",
    ],
    takeawaysEn: [
      "Read Verb-Noun cmdlets and safely guess their function",
      "Explain execution policy and why it is not a security boundary",
      "Write a safe, auditable read-only admin script",
    ],
    glossary: [
      {
        term: "Cmdlet",
        definition: {
          ar: "أمر PowerShell أصيل بصيغة فعل-اسم يعمل على كائنات.",
          en: "A native PowerShell command in Verb-Noun form working on objects.",
        },
      },
      {
        term: "Pipeline",
        definition: {
          ar: "أنبوب يمرر كائنات من أمر إلى التالي.",
          en: "A pipe passing objects from one cmdlet to the next.",
        },
      },
      {
        term: "Execution Policy",
        definition: {
          ar: "سياسة تحكم تشغيل ملفات السكربت، ليست حدًا أمنيًا.",
          en: "A policy controlling script files; not a security boundary.",
        },
      },
      {
        term: "Script Block Logging",
        definition: {
          ar: "تسجيل نص الكود المنفذ فعلًا في حدث 4104.",
          en: "Recording actually-executed code text in event 4104.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "(Get-Service | Where-Object Status -eq 'Running').Count\nGet-ExecutionPolicy -List",
    quiz: [
      {
        questionAr: "سياسة التنفيذ Bypass على جهاز مختبر تعني؟",
        questionEn: "Execution Policy Bypass on a lab machine means?",
        optionsAr: [
          "الجهاز مخترق حتمًا",
          "Defender معطل",
          "لا سكربتات تعمل",
          "السكربتات تعمل دون تحذير؛ ليست ثغرة بذاتها بل إعداد يجب تبريره",
        ],
        optionsEn: [
          "Machine certainly compromised",
          "Defender disabled",
          "No scripts run",
          "Scripts run without warning; not a breach itself but a setting needing justification",
        ],
        answer: 3,
        explanationAr: "السياسة حاجز عرضي لا حد أمني.",
        explanationEn: "Policy is an accidental-run guard, not a boundary.",
      },
      {
        questionAr: "أي حدث يحفظ نص سكربت PowerShell المنفذ؟",
        questionEn: "Which event records executed PowerShell script text?",
        optionsAr: ["4104 كتل السكربتات", "4624 دخول", "7045 خدمة", "1102 مسح"],
        optionsEn: [
          "4104 script block",
          "4624 logon",
          "7045 service",
          "1102 clear",
        ],
        answer: 0,
        explanationAr: "4104 في قناة PowerShell/Operational.",
        explanationEn: "4104 in PowerShell/Operational.",
      },
      {
        questionAr: "Get-Process | Where-Object ... الأنبوب يمرر؟",
        questionEn: "Get-Process | Where-Object ... the pipe passes?",
        optionsAr: ["نصًا خامًا فقط", "كائنات بخصائص", "صورًا", "ملفات"],
        optionsEn: [
          "Raw text only",
          "Objects with properties",
          "Images",
          "Files",
        ],
        answer: 1,
        explanationAr: "الكائنات سر قوة PowerShell.",
        explanationEn: "Objects are PowerShell's power.",
      },
      {
        questionAr: "أمر يبدأ بـRemove يستحق؟",
        questionEn: "A cmdlet starting with Remove deserves?",
        optionsAr: [
          "تنفيذًا فوريًا",
          "تجاهلًا",
          "توقفًا وتحققًا قبل التنفيذ",
          "تشغيلًا كمدير دائمًا",
        ],
        optionsEn: [
          "Immediate execution",
          "Ignoring",
          "A pause and verification before running",
          "Always run as admin",
        ],
        answer: 2,
        explanationAr: "الفعل نفسه تحذير.",
        explanationEn: "The verb itself is a warning.",
      },
    ],
  },
  {
    slug: "microsoft-defender-asr-intro",
    titleAr: "Microsoft Defender وقواعد تقليل سطح الهجوم (ASR): مدخل عملي",
    titleEn:
      "Microsoft Defender and Attack Surface Reduction (ASR): a practical introduction",
    summaryAr:
      "الحماية المدمجة في Windows: الحماية الفورية والسحابية والحماية من العبث (Tamper Protection)، وقواعد ASR التي توقف سلوكيات خطرة كتشغيل Office لعمليات ابنة، بوضعي التدقيق والحظر.",
    summaryEn:
      "Built-in Windows protection: real-time and cloud protection, Tamper Protection, and ASR rules stopping dangerous behaviors like Office spawning child processes, in audit and block modes.",
    duration: "75 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/defender-endpoint/attack-surface-reduction",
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
      "قراءة حالة Defender بـGet-MpComputerStatus وتفسيرها",
      "تمييز الحماية الفورية والسحابية والحماية من العبث",
      "شرح فكرة قواعد ASR وأمثلة سلوكيات تحظرها",
      "الفرق بين وضع التدقيق Audit والحظر Block ومتى تستخدم كلًا",
      "التحقق من الاستثناءات وخطورتها إن اتسعت",
    ],
    objectivesEn: [
      "Read Defender status with Get-MpComputerStatus and interpret it",
      "Distinguish real-time, cloud, and tamper protection",
      "Explain ASR rules and example behaviors they block",
      "Audit vs block mode and when to use each",
      "Check exclusions and their danger when broad",
    ],
    explanationAr: [
      "Microsoft Defender Antivirus حماية مدمجة في كل Windows حديث: فحص فوري عند الوصول للملفات، وحماية سحابية تسأل سحابة Microsoft عن ملفات مجهولة خلال ثوانٍ، وحماية من العبث (Tamper Protection) تمنع البرامج والمستخدمين من إطفاء الحماية أو تغيير إعداداتها الحساسة. إطفاء أي طبقة يظهر في الحالة ويجب أن ينبّه.",
      "قواعد تقليل سطح الهجوم (Attack Surface Reduction - ASR) لا تبحث عن توقيع ملف خبيث بل تحظر سلوكيات نادرًا ما تحتاجها الأعمال الشرعية: Office يطلق عملية ابنة، سكربتات تنزّل محتوى تنفيذيًا، عمليات تسرق اعتماد LSASS، ملفات تنفيذية من البريد. كل قاعدة بمعرف GUID ووضع: تدقيق (Audit) يسجل ولا يحظر، أو حظر (Block)، أو تحذير.",
      "النشر الصحيح: تدقيق أولًا على مجموعة تجريبية، قراءة أحداث الحظر المحتمل، ضبط استثناءات ضيقة بمسار أو شهادة لا بمجلد كامل، ثم حظر تدريجي. قاعدة تُفعَّل حظرًا على الشركة كلها صباح الاثنين دون تدقيق هي حادثة تشغيل من صنعك.",
    ],
    explanationEn: [
      "Microsoft Defender Antivirus is built into every modern Windows: real-time scanning on file access, cloud protection asking Microsoft's cloud about unknown files within seconds, and Tamper Protection preventing programs and users from switching protection off or changing sensitive settings. Any layer off shows in status and should alert.",
      "Attack Surface Reduction (ASR) rules do not hunt malware signatures; they block behaviors legitimate work rarely needs: Office spawning child processes, scripts downloading executable content, processes stealing LSASS credentials, executables from email. Each rule has a GUID and a mode: audit (log, do not block), block, or warn.",
      "Correct rollout: audit first on a pilot group, read would-block events, tune narrow exclusions by path or certificate — never a whole folder — then block gradually. A rule switched to block company-wide Monday morning without audit is an outage of your own making.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: قبل أي حكم على حماية جهاز مختبرك، اقرأ حالتها من فمها: هل الحماية الفورية والعبث والسحابة مفعّلة؟ ومتى آخر تحديث توقيعات؟",
            "أمر واحد قراءة فقط يعرض أربع حقائق حاسمة: مكافح الفيروسات مفعّل، الحماية الفورية مفعّلة، الحماية من العبث مفعّلة، ووقت آخر تحديث توقيعات. أي False هنا سؤال تحقيق فوري: من أطفأه ومتى وبأي تذكرة؟",
          ],
          en: [
            "Easy scenario first: before judging your lab PC's protection, read its status from its own mouth: real-time, tamper, cloud on? When were signatures last updated?",
            "One read-only command shows four decisive facts: antivirus on, real-time on, tamper protection on, and last signature update time. Any False here is an immediate investigation question: who turned it off, when, under what ticket?",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "Get-MpComputerStatus | Select-Object AntivirusEnabled, RealTimeProtectionEnabled, IsTamperProtected, AntivirusSignatureLastUpdated",
          expectedOutput:
            "AntivirusEnabled RealTimeProtectionEnabled IsTamperProtected AntivirusSignatureLastUpdated\n---------------- ------------------------- ----------------- ------------------------------\n            True                      True              True 28/12/2026 07:02:11",
          explanation: {
            ar: "أمر واحد قراءة فقط يعرض أربع حقائق حاسمة: مكافح الفيروسات مفعّل، الحماية الفورية مفعّلة، الحماية من العبث مفعّلة، ووقت آخر تحديث توقيعات. أي False هنا سؤال تحقيق فوري: من أطفأه ومتى وبأي تذكرة؟",
            en: "One read-only command shows four decisive facts: antivirus on, real-time on, tamper protection on, and last signature update time. Any False here is an immediate investigation question: who turned it off, when, under what ticket?",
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
            "أحداث ASR في قناة Microsoft-Windows-Windows Defender/Operational: 1121 حظر بقاعدة، 1122 تدقيق كان سيحظر. قراءتها أثناء التدقيق هي خريطة كسر الأعمال قبل حدوثه. قواعد ذات أولوية بداية: حظر سرقة اعتماد LSASS، وحظر عمليات Office الابنة، وحظر محتوى تنفيذي من البريد، وحظر سكربتات JavaScript/VBScript المنزّلة.",
            "الاستثناءات (Exclusions) ثقب مقصود: استثناء مجلد كامل كـC:\\ أو Downloads يلغي الحماية عمليًا. الاستثناء الجيد ضيق: ملف محدد أو عملية موقعة محددة، موثق بسبب ومالك وتاريخ مراجعة، ويُراقب كأنه ثغرة معروفة لأن المهاجم يبحث عنه أولًا.",
          ],
          en: [
            "ASR events in Microsoft-Windows-Windows Defender/Operational: 1121 blocked by rule, 1122 audit would-block. Reading them during audit is a map of breakage before it happens. Priority starter rules: block LSASS credential theft, block Office child processes, block executable content from email, block downloaded JavaScript/VBScript scripts.",
            "Exclusions are deliberate holes: excluding a whole folder like C:\\ or Downloads effectively cancels protection. A good exclusion is narrow — a specific file or signed process — documented with reason, owner, and review date, and monitored like a known vulnerability because attackers look for it first.",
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
                "قاعدة ASR جديدة",
                "تدقيق على مجموعة تجريبية ثم حظر تدريجي",
              ],
              cellsEn: [
                "New ASR rule",
                "Audit on pilot group, then gradual block",
              ],
            },
            {
              cellsAr: [
                "تطبيق شرعي ينكسر بقاعدة",
                "استثناء ضيق بعملية/شهادة موثق ومراجَع",
              ],
              cellsEn: [
                "Legit app broken by a rule",
                "Narrow documented exclusion by process/certificate",
              ],
            },
            {
              cellsAr: ["حماية فورية مطفأة", "تحقيق فوري: من ومتى وبأي تذكرة"],
              cellsEn: [
                "Real-time protection off",
                "Immediate investigation: who, when, which ticket",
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
          ar: "تفعيل حظر ASR شامل دون مرحلة تدقيق.",
          en: "Enabling ASR block everywhere with no audit phase.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "استثناء مجلدات واسعة لراحة التطوير على أجهزة إنتاج.",
          en: "Broad folder exclusions for dev convenience on production machines.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "اعتبار Defender بديلًا عن أقل صلاحية والتحديثات؛ هو طبقة لا كل الجدار.",
          en: "Treating Defender as a substitute for least privilege and patching; it is one layer.",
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
          ar: "اعرض استثناءات Defender الحالية على مختبرك واحكم على اتساعها.",
          en: "Show current Defender exclusions on your lab and judge their breadth.",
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
          code: "Get-MpPreference | Select-Object ExclusionPath, ExclusionProcess, ExclusionExtension",
          explanation: {
            ar: "قوائم فارغة هي الأصل الصحي؛ أي مسار واسع يحتاج تبريرًا مكتوبًا.",
            en: "Empty lists are the healthy default; any broad path needs written justification.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "ابحث عن أحداث ASR تدقيق أو حظر في آخر أسبوع على مختبرك.",
          en: "Search ASR audit/block events in the last week on your lab.",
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
          code: "Get-WinEvent -FilterHashtable @{LogName='Microsoft-Windows-Windows Defender/Operational'; Id=1121,1122; StartTime=(Get-Date).AddDays(-7)} -ErrorAction SilentlyContinue | Select-Object TimeCreated, Id, Message",
          explanation: {
            ar: "لا أحداث نتيجة شرعية في مختبر هادئ؛ وجود 1122 يعني قاعدة تدقيق رأت سلوكًا كان سيُحظر.",
            en: "No events is legitimate in a quiet lab; a 1122 means an audit rule saw would-block behavior.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قراءة حالة Defender بـGet-MpComputerStatus وتفسيرها",
      "شرح فكرة قواعد ASR وأمثلة سلوكيات تحظرها",
      "التحقق من الاستثناءات وخطورتها إن اتسعت",
    ],
    takeawaysEn: [
      "Read Defender status with Get-MpComputerStatus and interpret it",
      "Explain ASR rules and example behaviors they block",
      "Check exclusions and their danger when broad",
    ],
    glossary: [
      {
        term: "Tamper Protection",
        definition: {
          ar: "حماية من العبث تمنع إطفاء Defender أو تغيير إعداداته الحساسة.",
          en: "Prevents switching Defender off or changing sensitive settings.",
        },
      },
      {
        term: "ASR Rule",
        definition: {
          ar: "قاعدة تحظر سلوكًا خطرًا لا توقيع ملف محدد.",
          en: "A rule blocking dangerous behavior, not a file signature.",
        },
      },
      {
        term: "Audit Mode",
        definition: {
          ar: "وضع يسجل ما كان سيُحظر دون حظر فعلي.",
          en: "Mode logging what would be blocked without blocking.",
        },
      },
      {
        term: "Exclusion",
        definition: {
          ar: "استثناء مقصود من الفحص يجب أن يكون ضيقًا وموثقًا.",
          en: "A deliberate scan exclusion that must be narrow and documented.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Get-MpComputerStatus | Select-Object AntivirusEnabled, RealTimeProtectionEnabled, IsTamperProtected, AntivirusSignatureLastUpdated",
    quiz: [
      {
        questionAr: "قاعدة ASR تحظر أساسًا؟",
        questionEn: "ASR rules primarily block?",
        optionsAr: [
          "سلوكيات خطرة نادرًا ما تحتاجها الأعمال",
          "أسماء ملفات محددة فقط",
          "عناوين IP",
          "كلمات مرور ضعيفة",
        ],
        optionsEn: [
          "Dangerous behaviors legitimate work rarely needs",
          "Specific file names only",
          "IP addresses",
          "Weak passwords",
        ],
        answer: 0,
        explanationAr: "السلوك لا التوقيع.",
        explanationEn: "Behavior, not signature.",
      },
      {
        questionAr: "قبل حظر قاعدة ASR على الجميع؟",
        questionEn: "Before blocking an ASR rule for everyone?",
        optionsAr: [
          "إطفاء Defender",
          "تدقيق على مجموعة تجريبية وقراءة 1122",
          "حذف الاستثناءات كلها",
          "إعادة تشغيل الخوادم",
        ],
        optionsEn: [
          "Turn Defender off",
          "Audit on a pilot and read 1122 events",
          "Delete all exclusions",
          "Reboot servers",
        ],
        answer: 1,
        explanationAr: "التدقيق خريطة الكسر قبل وقوعه.",
        explanationEn: "Audit maps breakage before it happens.",
      },
      {
        questionAr: "استثناء C:\\ كاملًا يعني عمليًا؟",
        questionEn: "Excluding all of C:\\ practically means?",
        optionsAr: [
          "تسريعًا آمنًا",
          "تحصينًا إضافيًا",
          "إلغاء الحماية عن الجهاز",
          "لا أثر",
        ],
        optionsEn: [
          "Safe speedup",
          "Extra hardening",
          "Cancelling protection for the machine",
          "No effect",
        ],
        answer: 2,
        explanationAr: "ثقب بحجم الجهاز.",
        explanationEn: "A machine-sized hole.",
      },
      {
        questionAr: "الحماية من العبث تمنع؟",
        questionEn: "Tamper Protection prevents?",
        optionsAr: [
          "فتح الملفات",
          "الاتصال بالإنترنت",
          "تحديث التوقيعات",
          "إطفاء الحماية أو تغيير إعداداتها الحساسة",
        ],
        optionsEn: [
          "Opening files",
          "Internet access",
          "Signature updates",
          "Switching protection off or changing sensitive settings",
        ],
        answer: 3,
        explanationAr: "تحمي الحارس نفسه.",
        explanationEn: "It guards the guard.",
      },
    ],
  },
  {
    slug: "windows-firewall-profiles-rules",
    titleAr:
      "جدار حماية Windows (Windows Firewall): الملفات والقواعد والاتجاهات",
    titleEn: "Windows Firewall: profiles, rules, and directions",
    summaryAr:
      "الجدار المضيف المدمج: ملفات المجال والخاص والعام (Domain/Private/Public)، قواعد واردة وصادرة، ولماذا الصادر المفتوح افتراضيًا قرار يجب فهمه لا افتراضه آمنًا.",
    summaryEn:
      "The built-in host firewall: Domain, Private, and Public profiles, inbound and outbound rules, and why default-open outbound is a decision to understand, not assume safe.",
    duration: "75 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/windows-firewall-with-advanced-security",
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
      "تمييز ملفات الجدار الثلاثة ومتى ينشط كل منها",
      "قراءة حالة الملفات والقواعد المفعّلة بـPowerShell",
      "بناء قاعدة واردة ضيقة بمنفذ وبرنامج ونطاق",
      "شرح افتراضي الوارد والصادر ومتى تشدد الصادر",
      "ربط قاعدة بحدث وسجل اتصال عند التحقيق",
    ],
    objectivesEn: [
      "Distinguish the three firewall profiles and when each activates",
      "Read profile status and enabled rules with PowerShell",
      "Build a narrow inbound rule by port, program, and scope",
      "Explain inbound/outbound defaults and when to tighten outbound",
      "Tie a rule to events and connection logs when investigating",
    ],
    explanationAr: [
      "جدار Windows Defender مع الأمان المتقدم جدار مضيف (Host Firewall) يرافق الجهاز أينما ذهب، بخلاف جدار الشبكة عند البوابة. ثلاثة ملفات (Profiles): المجال (Domain) عندما يرى متحكم المجال، والخاص (Private) لشبكة موثوقة كالبيت، والعام (Public) للمقاهي والمطارات وهو الأشد افتراضيًا. تصنيف شبكة عامة كخاصة خطأ يفتح مشاركات واكتشافًا لا تريده.",
      "الافتراضي: الوارد (Inbound) محظور إلا ما سمحت به قاعدة، والصادر (Outbound) مسموح إلا ما حظرته قاعدة. هذا معقول لجهاز مستخدم، لكن خادمًا حساسًا أو جهازًا مقيدًا قد يحتاج صادرًا مقيدًا بقائمة سماح: يمنع تسريبًا وقنوات تحكم، بكلفة كسر تحديثات وتطبيقات إن لم يُبنَ بعناية وتدقيق.",
      "القاعدة الجيدة ضيقة بأربعة أبعاد: اتجاه، برنامج أو خدمة، منفذ وبروتوكول، ونطاق عناوين مصدر. قاعدة «اسمح بكل شيء لهذا البرنامج من أي مكان» ليست قاعدة بل إلغاء. وتسجيل الاتصالات المحظورة والمسموحة في ملف pfirewall.log خيار تحقيق عند الحاجة لا افتراضي دائم لحجمه وخصوصيته.",
    ],
    explanationEn: [
      "Windows Defender Firewall with Advanced Security is a host firewall travelling with the machine, unlike the network firewall at the gateway. Three profiles: Domain when it sees a domain controller, Private for trusted networks like home, Public for cafes and airports — strictest by default. Classifying a public network as Private opens sharing and discovery you do not want.",
      "Defaults: inbound blocked unless a rule allows, outbound allowed unless a rule blocks. Reasonable for a user PC, but a sensitive server or restricted device may need allow-listed outbound: it stops exfiltration and command channels, at the cost of breaking updates and apps if not built carefully with auditing.",
      "A good rule is narrow in four dimensions: direction, program or service, port and protocol, and source address scope. 'Allow everything for this program from anywhere' is not a rule but a cancellation. Logging dropped and allowed connections to pfirewall.log is an investigation option, not an always-on default, due to size and privacy.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: جهاز مختبرك على شبكة مقهى أم بيت؟ اقرأ ملف الجدار النشط وحالة كل ملف قبل أي حكم على التعرض.",
            "(1) Get-NetFirewallProfile يعرض الملفات الثلاثة وحالتها؛ NotConfigured يعني الافتراضي: وارد محظور وصادر مسموح. (2) Get-NetConnectionProfile يقول تصنيف الشبكة الحالية؛ هنا Private لأنها شبكة مختبرك. على مقهى يجب أن ترى Public، وإن رأيت Private فأعد التصنيف فورًا.",
          ],
          en: [
            "Easy scenario first: is your lab PC on a cafe or home network? Read the active firewall profile and each profile's state before judging exposure.",
            "(1) Get-NetFirewallProfile shows the three profiles; NotConfigured means defaults: inbound blocked, outbound allowed. (2) Get-NetConnectionProfile shows the current network category; here Private for your lab. On cafe Wi-Fi you must see Public — if Private, reclassify immediately.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "Get-NetFirewallProfile | Select-Object Name, Enabled, DefaultInboundAction, DefaultOutboundAction\nGet-NetConnectionProfile | Select-Object Name, NetworkCategory",
          expectedOutput:
            "Name    Enabled DefaultInboundAction DefaultOutboundAction\n----    ------- -------------------- ---------------------\nDomain     True        NotConfigured         NotConfigured\nPrivate    True        NotConfigured         NotConfigured\nPublic     True        NotConfigured         NotConfigured\n\nName    NetworkCategory\n----    ---------------\nLabNet          Private",
          explanation: {
            ar: "(1) Get-NetFirewallProfile يعرض الملفات الثلاثة وحالتها؛ NotConfigured يعني الافتراضي: وارد محظور وصادر مسموح. (2) Get-NetConnectionProfile يقول تصنيف الشبكة الحالية؛ هنا Private لأنها شبكة مختبرك. على مقهى يجب أن ترى Public، وإن رأيت Private فأعد التصنيف فورًا.",
            en: "(1) Get-NetFirewallProfile shows the three profiles; NotConfigured means defaults: inbound blocked, outbound allowed. (2) Get-NetConnectionProfile shows the current network category; here Private for your lab. On cafe Wi-Fi you must see Public — if Private, reclassify immediately.",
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
            "قواعد المشاركة وRDP وWinRM واردة حساسة: تفعيل سطح المكتب البعيد يفتح 3389؛ قصره على نطاق إدارة وعلى ملف المجال/الخاص فقط، ولا تعرضه للإنترنت أبدًا بلا VPN أو بوابة. أغلب اختراقات RDP من تعرض مباشر وكلمات مرور ضعيفة لا من ثغرة غامضة.",
            "عند التحقيق: Get-NetFirewallRule مع مرشحات الاتجاه والتفعيل، وربط القاعدة ببرنامجها عبر Get-NetFirewallApplicationFilter. قاعدة بلا مالك ولا تاريخ ولا تذكرة في خادم إنتاج دين يجب جدولته للإزالة بعد تدقيق الاستخدام.",
          ],
          en: [
            "Sharing, RDP, and WinRM inbound rules are sensitive: enabling Remote Desktop opens 3389; scope it to a management range and Domain/Private profiles only, never expose it to the internet without VPN or gateway. Most RDP breaches come from direct exposure and weak passwords, not exotic flaws.",
            "When investigating: Get-NetFirewallRule with direction/enabled filters, tied to its program via Get-NetFirewallApplicationFilter. A rule with no owner, date, or ticket on a production server is debt to schedule for removal after usage audit.",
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
              cellsAr: ["شبكة مقهى مصنفة Private", "أعد تصنيفها Public فورًا"],
              cellsEn: [
                "Cafe network classified Private",
                "Reclassify to Public immediately",
              ],
            },
            {
              cellsAr: [
                "فتح RDP للإدارة",
                "نطاق إدارة + ملف مجال/خاص + MFA عبر بوابة",
              ],
              cellsEn: [
                "Opening RDP for admin",
                "Management scope + Domain/Private + MFA via gateway",
              ],
            },
            {
              cellsAr: [
                "خادم حساس بلا حاجة صادر واسع",
                "صادر مقيد بقائمة سماح بعد تدقيق",
              ],
              cellsEn: [
                "Sensitive server, no broad outbound need",
                "Allow-listed outbound after audit",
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
          ar: "إطفاء الجدار كله لحل مشكلة تطبيق بدل قاعدة ضيقة.",
          en: "Turning the whole firewall off to fix an app instead of a narrow rule.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "قاعدة سماح من Any إلى منفذ إدارة.",
          en: "Allow-from-Any rule to a management port.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "افتراض أن الصادر المفتوح آمن لأنه افتراضي.",
          en: "Assuming open outbound is safe because it is default.",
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
          ar: "اعرض القواعد الواردة المفعّلة التي تسمح على ملف Public في مختبرك.",
          en: "List enabled inbound allow rules on the Public profile in your lab.",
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
          code: "Get-NetFirewallRule -Direction Inbound -Enabled True -Action Allow | Where-Object { $_.Profile -match 'Public|Any' } | Select-Object DisplayName, Profile -First 10",
          explanation: {
            ar: "كل قاعدة هنا سطح تعرض على شبكة غريبة؛ اسأل عن كل واحدة: هل أحتاجها في مقهى؟",
            en: "Each rule here is exposure on a strange network; ask of each: do I need this in a cafe?",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "أنشئ قاعدة واردة ضيقة تجريبية في مختبرك ثم احذفها ووثّق الخطوتين.",
          en: "Create a narrow test inbound rule in your lab, then remove it, documenting both steps.",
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
          code: "New-NetFirewallRule -DisplayName 'Lab-Test-8080' -Direction Inbound -Protocol TCP -LocalPort 8080 -RemoteAddress 192.168.56.0/24 -Action Allow -Profile Private\nRemove-NetFirewallRule -DisplayName 'Lab-Test-8080'",
          explanation: {
            ar: "النطاق 192.168.56.0/24 مثال شبكة مختبر؛ عدّله لشبكتك المعزولة، والحذف جزء من التجربة لا نسيان.",
            en: "192.168.56.0/24 is an example lab subnet; adapt to your isolated network, and removal is part of the experiment.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تمييز ملفات الجدار الثلاثة ومتى ينشط كل منها",
      "بناء قاعدة واردة ضيقة بمنفذ وبرنامج ونطاق",
      "ربط قاعدة بحدث وسجل اتصال عند التحقيق",
    ],
    takeawaysEn: [
      "Distinguish the three firewall profiles and when each activates",
      "Build a narrow inbound rule by port, program, and scope",
      "Tie a rule to events and connection logs when investigating",
    ],
    glossary: [
      {
        term: "Firewall Profile",
        definition: {
          ar: "ملف جدار: مجموعة قواعد تنشط بحسب نوع الشبكة.",
          en: "A rule set activating by network type.",
        },
      },
      {
        term: "Inbound / Outbound",
        definition: {
          ar: "وارد إلى الجهاز وصادر منه.",
          en: "Into the machine and out of it.",
        },
      },
      {
        term: "Scope",
        definition: {
          ar: "نطاق العناوين التي تسري عليها القاعدة.",
          en: "The address range a rule applies to.",
        },
      },
      {
        term: "Host Firewall",
        definition: {
          ar: "جدار يعمل على الجهاز نفسه ويرافقه أينما ذهب.",
          en: "A firewall on the machine itself, travelling with it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Get-NetFirewallProfile | Select-Object Name, Enabled, DefaultInboundAction, DefaultOutboundAction\nGet-NetConnectionProfile | Select-Object Name, NetworkCategory",
    quiz: [
      {
        questionAr: "شبكة مطار يجب أن يكون ملفها؟",
        questionEn: "Airport Wi-Fi profile should be?",
        optionsAr: ["Private", "Public", "Domain", "بلا ملف"],
        optionsEn: ["Private", "Public", "Domain", "No profile"],
        answer: 1,
        explanationAr: "العام الأشد للشبكات الغريبة.",
        explanationEn: "Public is strictest for strange networks.",
      },
      {
        questionAr: "الافتراضي في جدار Windows؟",
        questionEn: "Windows Firewall defaults?",
        optionsAr: [
          "الكل محظور",
          "الكل مسموح",
          "وارد محظور وصادر مسموح",
          "وارد مسموح وصادر محظور",
        ],
        optionsEn: [
          "All blocked",
          "All allowed",
          "Inbound blocked, outbound allowed",
          "Inbound allowed, outbound blocked",
        ],
        answer: 2,
        explanationAr: "NotConfigured تعني هذا الافتراضي.",
        explanationEn: "NotConfigured means this default.",
      },
      {
        questionAr: "قاعدة RDP آمنة نسبيًا؟",
        questionEn: "A relatively safe RDP rule?",
        optionsAr: [
          "من أي عنوان على Public",
          "بلا كلمة مرور",
          "منفذ مفتوح للإنترنت",
          "نطاق إدارة وملف خاص/مجال فقط",
        ],
        optionsEn: [
          "Any address on Public",
          "No password",
          "Open to internet",
          "Management scope, Private/Domain only",
        ],
        answer: 3,
        explanationAr: "التضييق بالأبعاد الأربعة.",
        explanationEn: "Narrow in all four dimensions.",
      },
      {
        questionAr: "تطبيق لا يعمل والجدار مشتبه. التصرف؟",
        questionEn: "App fails, firewall suspected. Action?",
        optionsAr: [
          "قاعدة ضيقة موثقة للبرنامج والمنفذ",
          "إطفاء الجدار نهائيًا",
          "حذف كل القواعد",
          "تصنيف الشبكة Private دائمًا",
        ],
        optionsEn: [
          "A narrow documented rule for program and port",
          "Turn firewall off forever",
          "Delete all rules",
          "Always classify Private",
        ],
        answer: 0,
        explanationAr: "إصلاح جراحي لا إلغاء حماية.",
        explanationEn: "Surgical fix, not cancelling protection.",
      },
    ],
  },
];
